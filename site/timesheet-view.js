/*
 * Stundenzettel from a saved Baustellentag (synthetic demo, memory only).
 *
 * Source of truth: the one WorkdayStore. This view only calls load() and list(); it never saves, so a Stundenzettel can
 * never change the Baustellentag. The editor/preview is the shared Stundenzettel UI from mission-control-spfx, loaded as
 * the generated vendor/stundenzettel.bundle.js and mounted in a shadow root so its styles and the shell's styles stay apart.
 * Drafts are kept per day while the page lives; a draft is only restored if the saved day is still exactly the same.
 * Works inside a `scope` (the page in the demo, a shadow root in the web part host); deps: { store, project(id), dateText(iso),
 * switchView(view), openWorkday(key), onRendered(), print?(sheetRoot), css?, viewWidth?(sheetRoot) }. The demo wires them to the shell helpers of app.js (see the end of this file).
 */
(function (root) {
  'use strict';
  function create(scope, deps) {
  const { store, project, dateText, switchView, openWorkday, onRendered, print, css, viewWidth } = deps;
  const $ = selector => scope.querySelector(selector);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const drafts = new Map();          // day key -> { reportJson, state }
  let current = null;                // { projectId, date } of the day the Stundenzettel is made from
  let mounted = null;                // { key, reportJson, api }
  let token = 0;
  const keyOf = k => JSON.stringify([k.projectId, k.date]);
  // Running number within a project, for this page session only (core: createSequence; a proposal, lost on reload like everything else).
  const sequenceFor = AC01Core.createSequence();
  const localToday = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const lines = r => AC01Core.lineCount(r);
  const dmy = iso => { const [y, m, d] = iso.split('-'); return `${d}.${m}.${y}`; };

  function shadow() {
    const host = $('#ts-host');
    if (!host.shadowRoot) {
      const sr = host.attachShadow({ mode: 'open' });
      const style = document.createElement('style'); style.textContent = css ?? root.StundenzettelApp.css;
      const mount = document.createElement('div'); mount.className = 'ts-mount';
      sr.append(style, mount);
    }
    return host.shadowRoot;
  }
  function unmount() {
    if (!mounted) return;
    drafts.set(keyOf(mounted.key), { reportJson: mounted.reportJson, state: mounted.api.getState() });
    mounted.api.destroy(); mounted = null;
  }

  async function render() {
    const mine = ++token;
    unmount();
    const host = $('#ts-host');
    if (!root.StundenzettelApp) { host.hidden = true; $('#ts-source').innerHTML = '<div class="panel"><div class="empty">Der Stundenzettel-Baustein fehlt (vendor/stundenzettel.bundle.js).</div></div>'; return; }
    let report, days;
    try {
      report = current ? await store.load(current) : null;
      days = await store.list();
    } catch (error) {
      if (mine !== token) return;
      console.warn('Stundenzettel: load failed', error);
      host.hidden = true;
      $('#ts-source').innerHTML = '<div class="panel"><div class="empty">Die gespeicherten Tage konnten nicht geladen werden. Bitte die Ansicht erneut öffnen.</div></div>';
      return;
    }
    if (mine !== token) return;
    if (!report) { current = null; host.hidden = true; renderChooser(days); onRendered(); return; }

    // Other saved days of the same project may go into the same Stundenzettel (several worked days in one document). A change to any of them restarts the draft.
    const moreReports = AC01Core.otherDaysOfProject(report, days);
    const reportJson = JSON.stringify([report, ...moreReports]);
    const cached = drafts.get(keyOf(current));
    const restore = cached && cached.reportJson === reportJson ? cached.state : undefined;
    if (cached && !restore) drafts.delete(keyOf(current));
    const available = lines(report) + moreReports.reduce((n, d) => n + lines(d), 0);
    // One saved day: the single date as before. Several days of the project: all dates ascending, as in the document.
    const allDates = [report, ...moreReports].map(d => d.date).sort();
    const dateLine = moreReports.length === 0 ? dateText(report.date) : `${allDates.map(dmy).join(', ')} · ${allDates.length} Tage`;
    const projectCount = new Set(days.map(d => d.projectId)).size;
    $('#ts-source').innerHTML = `<section class="ts-source" data-project="${esc(report.projectId)}" data-date="${esc(report.date)}" aria-label="Quelle des Stundenzettels">
      <div class="ts-source-main"><span class="eyebrow">Bauprojekt · gespeicherte Tage</span><strong id="ts-src-project">${esc(project(report.projectId).name)}</strong><span id="ts-src-date">${esc(dateLine)}</span></div>
      <dl class="ts-figures"><div><dt>Einträge verfügbar</dt><dd id="ts-available">${available}</dd></div><div><dt>Ausgewählt</dt><dd id="ts-selected">0</dd></div></dl>
      <div class="ts-source-actions"><button class="outline" type="button" data-ts-reopen><i class="ic-wrap" data-icon="pencil"></i>Baustellentag bearbeiten</button>${projectCount > 1 ? '<button class="text-action" type="button" data-ts-choose>Anderes Projekt wählen</button>' : ''}</div>
      <p class="ts-note">${cached && !restore ? '<strong>Die gespeicherten Tage dieses Projekts haben sich geändert; der Stundenzettel beginnt neu.</strong> ' : ''}Der Baustellentag wird hier nur gelesen; Änderungen im Stundenzettel bleiben im Stundenzettel.</p></section>`;
    host.hidden = false;
    onRendered();
    const info = project(report.projectId);
    const suggestion = root.StundenzettelApp.suggestTimesheetMeta(report, { name: info.name, projectNo: info.no, client: info.client }, sequenceFor(current), localToday());
    mounted = {
      key: { ...current }, reportJson,
      api: root.StundenzettelApp.mountStundenzettel(shadow().querySelector('.ts-mount'), {
        report, moreReports, sourceName: 'Baustellentag', initialMeta: suggestion.meta, prefilled: suggestion.prefilled, restore,
        print: print && (() => print(shadow())),
        viewWidth: viewWidth && (() => viewWidth(shadow())),
        onChange: info => { const el = $('#ts-selected'); if (el) el.textContent = String(info.selected); },
      }),
    };
  }

  // One row per project. The store lists newest first, so the first listed day of a project is the anchor for data-date.
  function renderChooser(days) {
    const groups = AC01Core.groupByProject(days);
    const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
    $('#ts-source').innerHTML = days.length
      ? `<section class="panel ts-choose"><div class="panel-head"><div><h2>Für welches Bauprojekt?</h2></div><span class="count-pill">${plural(groups.length, 'Bauprojekt', 'Bauprojekte')}</span></div>${groups.map(g =>
          `<article class="list-item ts-day" data-project="${esc(g.projectId)}" data-date="${esc(g.anchor)}"><div class="item-top"><strong>${esc(project(g.projectId).name)}</strong><button class="outline" type="button" data-ts-open>Stundenzettel erstellen <span aria-hidden="true">→</span></button></div><div class="item-sub">${plural(g.days.length, 'Tag', 'Tage')} · ${plural(g.days.reduce((n, d) => n + lines(d), 0), 'Eintrag', 'Einträge')}</div></article>`).join('')}</section>`
      : `<section class="panel ts-empty"><div class="empty"><strong>Noch kein Baustellentag gespeichert.</strong><br>Ein Stundenzettel entsteht aus den Einträgen eines gespeicherten Baustellentags. Dort einmal erfassen und „Speichern → Mission Control“ wählen; Namen und Zeiten müssen dann nicht neu eingegeben werden.</div><div class="ts-empty-actions"><button class="primary" type="button" data-view="ac01" data-new-day>＋ Baustellentag erfassen</button></div></section>`;
  }

  function open(key) { current = { projectId: key.projectId, date: key.date }; switchView('timesheet'); }

  const onClick = e => {
    const holder = el => el.closest('[data-project]');
    const start = e.target.closest('[data-ts-open]');
    if (start) { const h = holder(start); open({ projectId: h.dataset.project, date: h.dataset.date }); return; }
    if (e.target.closest('[data-ts-choose]')) { current = null; render(); return; }
    const reopen = e.target.closest('[data-ts-reopen]');
    if (reopen) { const h = holder(reopen); switchView('dashboard'); openWorkday({ projectId: h.dataset.project, date: h.dataset.date }); }
  };
  scope.addEventListener('click', onClick);
  const destroy = () => { scope.removeEventListener('click', onClick); token += 1; if (mounted) { mounted.api.destroy(); mounted = null; } };
  return { render, open, currentKey: () => (current ? { ...current } : null), destroy };
  }

  root.TimesheetView = { create };
  // The demo page: one view on the document, with the helpers of app.js (loaded before this file).
  if (root.document?.getElementById('timesheet-view')) {
    Object.assign(root.TimesheetView, create(root.document, {
      store: root.WorkdayStore.store, project: id => project(id), dateText: iso => dateText(iso),
      switchView: view => switchView(view), openWorkday: key => openWorkday(key), onRendered: () => renderDraftNotices()
    }));
  }
})(globalThis);
