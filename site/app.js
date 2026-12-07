/* Local, synthetic UI state only. No network calls or persistence. */
const projects = [
  { id: 'hafen', name: 'Hafenbogen · Bauteil B', place: 'Hamburg · HafenCity', no: 'DEMO-001', client: 'Muster-Auftraggeber A' },
  { id: 'allee', name: 'Allee 17 · Innenausbau', place: 'Hamburg · Altona', no: 'DEMO-002', client: 'Muster-Auftraggeber B' },
  { id: 'quartier', name: 'Quartier West · Haus 3', place: 'Norderstedt', no: 'DEMO-003', client: 'Muster-Auftraggeber C' },
  /* the project of the planner example and of the Leistungsverzeichnis, so that days can be recorded for it (Projekt-Pult) */
  { id: 'p7001', name: '7001 Muster A (fiktiv)', place: 'Beispielort', no: '7001', client: 'Muster-Auftraggeber D' }
];
const state = { view:'dashboard' };
const $ = (s, root=document) => root.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const project = id => projects.find(p=>p.id===id) || projects[0];
const dateText = value => new Intl.DateTimeFormat('de-DE',{day:'2-digit',month:'long',year:'numeric'}).format(new Date(`${value}T12:00:00`));
/*
 * Unsaved-changes protection for "Baustellentag erfassen" (AC-01). Source of truth for "dirty" is AC01Workday.isDirty():
 * the serialized business data compared with the last load/save. Nothing here saves or discards anything.
 * - Leaving the editor inside the app asks once (in-page dialog, no native confirm); the draft stays in the editor.
 * - Closing/reloading the tab uses the browser's own beforeunload prompt (its text cannot be customised).
 * - Mission Control and Stundenzettel show a notice while a draft exists; both only ever read saved days.
 */
const editorDirty = () => typeof AC01Workday !== 'undefined' && AC01Workday.isDirty();
const draftLabel = () => { const k = AC01Workday.draftKey(); return k.projectId && k.date ? `${project(k.projectId).name} · ${dateText(k.date)}` : 'noch ohne Projekt/Datum'; };
const leaveDialog = $('#leave-dialog');
let leaveTarget = null;
function askToLeaveEditor(view) {
  if (leaveDialog.open) return;                              // one dialog at a time: repeated clicks do not stack
  leaveTarget = view;
  const saved = AC01Workday.currentKey();
  $('#leave-text').textContent = `${saved ? `Der gespeicherte Tag ${project(saved.projectId).name} · ${dateText(saved.date)} wird bearbeitet.` : `Der Tag ${draftLabel()} ist noch nicht gespeichert.`} Mission Control und Stundenzettel zeigen nur den zuletzt gespeicherten Stand, Ihre Änderungen sind dort nicht enthalten. Wenn Sie jetzt wechseln, bleibt Ihr Entwurf im Baustellentag erhalten, ist aber weiterhin nicht gespeichert.`;
  leaveDialog.showModal();
  $('#leave-stay').focus();
}
$('#leave-stay').addEventListener('click', () => { leaveTarget = null; leaveDialog.close(); });
$('#leave-go').addEventListener('click', () => { const view = leaveTarget; leaveTarget = null; leaveDialog.close(); if (view) switchView(view, { confirmed: true }); });
leaveDialog.addEventListener('cancel', () => { leaveTarget = null; });   // Esc = stay
window.addEventListener('beforeunload', e => { if (editorDirty()) { e.preventDefault(); e.returnValue = ''; } });

// Shown while the editor holds changes that are not in the saved day. relevant = the draft is the saved day this view works from.
function renderDraftNotices() {
  const dirty = editorDirty();
  document.body.toggleAttribute('data-draft-dirty', dirty);
  const back = '<button class="outline" type="button" data-view="ac01">Zum Entwurf im Baustellentag →</button>';
  const box = text => `<span class="draft-notice-text">${text}</span>${back}`;
  const dash = $('#draft-notice'), ts = $('#ts-draft-notice');
  dash.hidden = !dirty || state.view !== 'dashboard';
  if (!dash.hidden) dash.innerHTML = box(`<strong>Ungespeicherter Entwurf im Baustellentag (${esc(draftLabel())}).</strong> Mission Control und Stundenzettel zeigen nur gespeicherte Tage; der Entwurf ist darin nicht enthalten.`);
  ts.hidden = !dirty || state.view !== 'timesheet';
  if (!ts.hidden) {
    const src = TimesheetView.currentKey(), saved = AC01Workday.currentKey();
    const same = Boolean(src && saved && src.projectId === saved.projectId && src.date === saved.date);
    ts.innerHTML = box(same
      ? `<strong>Ungespeicherte Änderungen im Baustellentag.</strong> Dieser Stundenzettel verwendet den zuletzt gespeicherten Stand von ${esc(project(src.projectId).name)} · ${esc(dateText(src.date))}. Ihre aktuellen Änderungen sind darin nicht enthalten.`
      : saved
        ? `<strong>Ungespeicherte Änderungen im Baustellentag (${esc(draftLabel())}).</strong> Ein Stundenzettel verwendet den zuletzt gespeicherten Stand eines Tages; die Änderungen sind darin nicht enthalten.`
        : `<strong>Ungespeicherter Entwurf im Baustellentag (${esc(draftLabel())}).</strong> Ein Stundenzettel entsteht nur aus gespeicherten Tagen; der Entwurf ist darin nicht enthalten.`);
  }
}
document.addEventListener('ac01-dirtychange', renderDraftNotices);
document.addEventListener('ac01-dirtychange', renderEditorTitle);

// Breadcrumbs = WHERE am I: the canonical containment path of what is open (Mission Control > Projekt > Tag; Stundenzettel hangs under its Projekt).
// Derived from the open view and keys, never stored. The causal chain of one event (Planvorgang ... Fortdauer) is NOT a path: it lives on the
// event card in the planner ("Fallkette"). A Projekt is not a page of its own: its crumb leads to its group on Mission Control.
function crumbTrail() {
  const key = which => (typeof which !== 'undefined' && which.currentKey ? which.currentKey() : null);
  return AC01Core.breadcrumbTrail({ view: state.view, workday: key(window.AC01Workday), timesheet: key(window.TimesheetView), projectName: id => project(id).name, dateText });
}
function renderCrumbs() {
  const trail = crumbTrail();
  $('#crumbs ol').innerHTML = trail.map((c, i) => i === trail.length - 1
    ? `<li aria-current="page"><strong id="top-title">${esc(c.label)}</strong></li>`
    : `<li><button class="crumb-link" type="button" data-crumb="${esc(c.go)}" title="${esc(c.label)}">${esc(c.label)}</button></li>`).join('');
}
document.addEventListener('click', async e => {
  const crumb = e.target.closest('[data-crumb]'); if (!crumb) return;
  const go = crumb.dataset.crumb;
  switchView('dashboard');                                   // asks first when the editor holds unsaved changes (then the view stays)
  if (state.view !== 'dashboard' || !go.startsWith('project:')) return;
  await renderDashboard();
  document.querySelector(`#wd-list .wd-project[data-project="${CSS.escape(go.slice(8))}"]`)?.scrollIntoView({ block: 'start' });
});
// A Stundenzettel can switch to another day without leaving its view: keep the path in step.
new MutationObserver(() => { if (state.view === 'timesheet') renderCrumbs(); }).observe(document.querySelector('#timesheet-view'), { childList: true, subtree: true });

// Gesamtansicht (design 2026-11-29, layout B): Baustelle, Leistungsbestand and Planer of ONE project at the same time.
// Only on a wide screen with a mouse (the entry is hidden elsewhere, see styles.css). The two modules are the same instances as in their own
// views, switched to a dense mode; what counts and what matches comes from the core (pultSignale, positionZuLvRef).
const OVERVIEW_QUERY = '(min-width: 1280px) and (pointer: fine)';
const PULT = { kommission: '7001', projectId: 'p7001', praefix: '7001 ' };
const PULT_IDS = ['overview-view', 'pult-baustelle-view', 'planner-view', 'lv-view'];
let pultTimer = 0, pultToken = 0, pultObserved = false;
/** Split of the Gesamtansicht: 'planer' (large planner with Kolonnen) or 'lv'. Kept until reload, never stored. */
let pultTeilung = 'planer';
/** What the last refresh read: used to match a position with its Vorgänge without waiting. */
let pultDaten = { tasks: [], positionen: [], signale: [] };
window.matchMedia(OVERVIEW_QUERY).addEventListener('change', e => { if (!e.matches && state.view === 'overview') switchView('dashboard'); });
function switchView(view, { confirmed = false } = {}) {
  if (view === 'overview' && !window.matchMedia(OVERVIEW_QUERY).matches) view = 'dashboard';
  if(state.view==='ac01' && view!=='ac01' && !confirmed && editorDirty()){ askToLeaveEditor(view); return; }
  if(view!=='dashboard'){ $('#save-confirmation').hidden=true; $('#open-notice').hidden=true; }
  state.view = view;
  document.querySelectorAll('.view').forEach(el => el.hidden = view === 'overview' ? !PULT_IDS.includes(el.id) : el.id !== `${view}-view`);
  if (view === 'overview') document.body.dataset.layout = 'overview'; else delete document.body.dataset.layout;
  document.querySelectorAll('[data-view]').forEach(el => { const on = el.dataset.view===view; el.classList.toggle('active',on); if(el.matches('.nav-item,.mobile-nav button')){ if(on) el.setAttribute('aria-current','page'); else el.removeAttribute('aria-current'); } });
  renderCrumbs();
  if(view==='dashboard') renderDashboard();
  if(view==='timesheet') TimesheetView.render();
  if(view==='planner' || view==='overview') renderPlanner();
  if(view==='lv' || view==='overview') renderLv();
  if (view === 'overview') { renderPult(); requestAnimationFrame(platziereGriffe); } else pultVerlassen();
  renderDraftNotices();
  renderEditorTitle();
  const route =view === 'ac01' ? '#ac01' : window.location.href.split('#')[0];
  if (view === 'ac01' ? window.location.hash !== '#ac01' : Boolean(window.location.hash)) {
    window.history.replaceState(null, '', route);
  }
  window.scrollTo({top:0,behavior:'instant'});
  $('#main').focus({preventScroll:true});
}
// Planner (Pilot 02): generated bundle vendor/planner.bundle.js, mounted once in a shadow root so its styles and the shell's stay apart.
// It keeps its own plan while the page lives (memory only, fictional demo plan) and is not connected to the saved Baustellentage.
let plannerApi = null;
let plannerMount = null;
let plannerCaseKey = 'demo';
let clearArmed = 0;
// The planner offers examples (the original demo plan and the invented disruption case in three stages). Each example keeps its
// own state in this browser's local storage on this device (nothing is sent anywhere); "Beispiel zurücksetzen" and "Alle
// gespeicherten Pläne löschen" forget it. Without usable browser storage the plan lives in memory only and the note says so.
function mountPlannerCase(key, lead) {
  const PA = window.PlannerApp;
  if (plannerApi) plannerApi.destroy();
  const chosen = PA.planCase(key);
  plannerCaseKey = chosen.key;
  const opts = PA.plannerCaseOptions(chosen.key, { persist: true });
  opts.onAuswahl = taskId => waehleVorgang(taskId);
  opts.tagZiel = name => (name.startsWith(PULT.praefix) ? project(PULT.projectId).name : null);
  opts.onTagUebernehmen = tag => uebernimmTag(tag);
  plannerApi = PA.mountPlanner(plannerMount, Object.assign({ scheme: 'light' }, opts));
  if (state.view === 'overview') plannerApi.setKompakt(true, { objektPraefix: PULT.praefix });
  for (const b of document.querySelectorAll('#planner-case button')) b.setAttribute('aria-pressed', String(b.dataset.case === chosen.key));
  const keeps = opts.persistent
    ? ' Dieses Beispiel merkt sich seinen Stand in diesem Browser; „Beispiel zurücksetzen“ stellt den Ausgangsstand wieder her. Bitte nur erfundene Daten eingeben.'
    : ' Der Browser-Speicher ist nicht verfügbar: nach dem Neuladen der Seite ist alles weg.';
  $('#planner-case-note').textContent = (lead ? lead + ' ' : '') + chosen.note + keeps;
}
function disarmClear() {
  clearArmed = 0;
  const b = $('#planner-clear'); b.textContent = 'Alle gespeicherten Pläne löschen'; b.classList.remove('armed');
}
function renderPlanner() {
  const host = $('#planner-host');
  if (!window.PlannerApp) { host.innerHTML = '<div class="panel"><div class="empty">Der Planer-Baustein fehlt (vendor/planner.bundle.js).</div></div>'; return; }
  if (plannerApi) return;
  const sr = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style'); style.textContent = window.PlannerApp.css;
  plannerMount = document.createElement('div');
  sr.append(style, plannerMount);
  const chooser = $('#planner-case');
  for (const c of window.PlannerApp.PLAN_CASES) {
    const b = document.createElement('button'); b.type = 'button'; b.dataset.case = c.key; b.textContent = c.label;
    b.onclick = () => { disarmClear(); if (b.getAttribute('aria-pressed') !== 'true') mountPlannerCase(c.key); };
    chooser.append(b);
  }
  $('#planner-reset').onclick = () => { disarmClear(); window.PlannerApp.resetPlanCase(plannerCaseKey); mountPlannerCase(plannerCaseKey, 'Beispiel zurückgesetzt.'); };
  // Two steps: the first click asks, the second one deletes; the question lapses after a few seconds or on any other choice.
  $('#planner-clear').onclick = () => {
    const b = $('#planner-clear');
    if (!clearArmed) {
      clearArmed = window.setTimeout(disarmClear, 6000);
      b.textContent = 'Wirklich alle löschen? Nochmal klicken'; b.classList.add('armed');
      return;
    }
    window.clearTimeout(clearArmed); disarmClear();
    const n = window.PlannerApp.clearSavedPlans();
    mountPlannerCase(plannerCaseKey, n === 1 ? '1 gespeicherter Plan gelöscht.' : `${n} gespeicherte Pläne gelöscht.`);
  };
  mountPlannerCase('demo');
}
// Planner day -> Baustellentag (first step). The rules are in the core (tagBericht). A saved day is only opened, never changed,
// and an unsaved draft is replaced only after the question in #plan-dialog.
const planDialog = $('#plan-dialog');
let planTag = null;
async function uebernimmTag(tag, { verwerfen = false } = {}) {
  const gespeichert = await WorkdayStore.store.loadForEdit({ projectId: PULT.projectId, date: tag.date });
  const schritt = AC01Core.planUebernahme({ draftDirty: editorDirty(), hasSaved: Boolean(gespeichert), discardConfirmed: verwerfen });
  if (schritt.ask) {
    planTag = tag;                                             // the question says what will really happen: a saved day is only opened
    $('#plan-text').textContent = `Im Baustellentag liegt ein ungespeicherter Entwurf (${draftLabel()}).` + (gespeichert ? ' Für den gewählten Tag gibt es schon einen gespeicherten Stand: Er würde geöffnet, aus dem Planer wird nichts übernommen.' : '');
    $('#plan-replace').textContent = gespeichert ? 'Entwurf verwerfen und gespeicherten Tag öffnen' : 'Entwurf verwerfen und übernehmen';
    planDialog.showModal(); $('#plan-keep').focus();
    return;
  }
  if (schritt.action === 'open-saved') {
    AC01Workday.open(gespeichert.report, { version: gespeichert.version });
    AC01Workday.notice('Für diesen Tag gibt es schon einen gespeicherten Stand. Er wurde geöffnet; aus dem Planer wurde nichts übernommen.');
  } else {
    const { report, prefill } = AC01Core.tagBericht(tag, PULT.projectId);
    AC01Workday.openPlan(report, prefill, tag.hinweise);
  }
  switchView('ac01', { confirmed: true });
}
const behalteEntwurf = () => { planTag = null; planDialog.close(); switchView('ac01', { confirmed: true }); };
$('#plan-keep').addEventListener('click', behalteEntwurf);
planDialog.addEventListener('cancel', () => { planTag = null; });   // Esc closes only the question: the draft is kept and the screen stays
$('#plan-replace').addEventListener('click', () => { const tag = planTag; planTag = null; planDialog.close(); if (tag) uebernimmTag(tag, { verwerfen: true }); });
// Leistungsverzeichnis (first slice): generated bundle vendor/lv.bundle.js, mounted once in a shadow root. Its invented LV and the entered
// Leistungsstand are kept in this browser on this device (key intrend-mc-demo:lv:v1:7001, nothing is sent); the view offers a two-step reset.
let lvApi = null;
function renderLv() {
  const host = $('#lv-host');
  if (!window.LvApp) { host.innerHTML = '<div class="panel"><div class="empty">Der Leistungsverzeichnis-Baustein fehlt (vendor/lv.bundle.js).</div></div>'; return; }
  if (lvApi) return;
  const sr = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style'); style.textContent = window.LvApp.css;
  const mount = document.createElement('div');
  sr.append(style, mount);
  lvApi = window.LvApp.mountLv(mount, { scheme: 'light', persist: true, onAuswahl: id => waehlePosition(id) });
}
// Title and lead of the editor follow the saved day it holds: "erfassen" for a new day, "bearbeiten" for a saved day.
function renderEditorTitle() {
  const key = typeof AC01Workday !== 'undefined' ? AC01Workday.currentKey() : null;
  const leadDefault = 'Mitarbeitende, Zeiten, Arbeiten und Ereignisse eines Tages eintragen und speichern.';
  $('#ac01-title').innerHTML = key ? 'Baustellentag <em>bearbeiten.</em>' : 'Baustellentag <em>erfassen.</em>';
  $('#ac01-lead').textContent = key ? `Gespeicherter Tag: ${project(key.projectId).name} · ${dateText(key.date)}. Änderungen gelten erst nach dem Speichern.` : leadDefault;
  $('#ac01-view').dataset.mode = key ? 'edit' : 'new';
  if (state.view === 'ac01') renderCrumbs();
}
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-view]');
  if (!btn) return;
  // Only the "＋ Baustellentag erfassen" buttons outside the navigation start a new day; nav entries only switch.
  if (btn.hasAttribute('data-new-day') && typeof AC01Workday !== 'undefined') AC01Workday.startNew();
  switchView(btn.dataset.view);
});

// The Pult: switch both modules to the dense mode, then keep signals and days current while a module changes.
function renderPult() {
  renderPlanner(); renderLv();                                   // the LV repository exists only once the module is mounted
  if (plannerCaseKey !== 'demo') mountPlannerCase('demo');       // the example that holds project 7001
  teile(pultTeilung);
  lvApi?.setKompakt(true);
  pultMarkNeu = true;                                           // leaving cleared the marks; an unfolded day marks again once data is read
  if (!pultObserved) {
    pultObserved = true;
    const observer = new MutationObserver(() => { clearTimeout(pultTimer); pultTimer = setTimeout(refreshPult, 120); });
    for (const target of [$('#lv-host').shadowRoot, $('#planner-host').shadowRoot]) if (target) observer.observe(target, { subtree: true, childList: true, characterData: true });
  }
  refreshPult();
}
function pultVerlassen() { delete document.body.dataset.pult; plannerApi?.setKompakt(false); lvApi?.setKompakt(false); }
function teile(teilung) {
  pultTeilung = teilung;
  document.body.dataset.pult = teilung;
  document.querySelectorAll('[data-teilung]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.teilung === teilung)));
  plannerApi?.setKompakt(true, { objektPraefix: PULT.praefix, ressourcen: teilung === 'planer' });
  griffeZuruecksetzen(false);
}
document.addEventListener('click', e => { const b = e.target.closest('[data-teilung]'); if (b && state.view === 'overview') teile(b.dataset.teilung); });
/* Drag handles of the Gesamtansicht: the width of the Baustelle column and the height split between Leistungsbestand and Planer.
   Mouse, arrow keys (16 px) and double click to reset. Sizes are CSS variables on <main>; kept until reload, never stored. */
const GRIFF_GAP = 8;
const griffe = {};
function griffeZuruecksetzen(auchSpalte = true) {
  const m = $('#main');
  for (const v of ['--pult-plan-h', '--pult-lv-h', ...(auchSpalte ? ['--pult-col'] : [])]) m.style.removeProperty(v);
  m.classList.remove('pult-fest');
  platziereGriffe();
}
function griffGeometrie() {
  const m = $('#main'), r = m.getBoundingClientRect(), box = id => $(id).getBoundingClientRect();
  return { m, r, tage: box('#pult-baustelle-view'), lv: box('#lv-view'), plan: box('#planner-view'), planer: document.body.dataset.pult === 'planer' };
}
function platziereGriffe() {
  if (state.view !== 'overview' || !griffe.spalte) return;
  const { r, tage, lv, plan } = griffGeometrie();
  Object.assign(griffe.spalte.style, { left: `${tage.right - r.left + GRIFF_GAP / 2 - 4}px`, top: `${tage.top - r.top}px`, height: `${tage.height}px` });
  const links = Math.min(lv.left, plan.left), rechts = Math.max(lv.right, plan.right);
  Object.assign(griffe.zeile.style, { left: `${links - r.left}px`, width: `${rechts - links}px`, top: `${(lv.bottom + plan.top) / 2 - r.top - 4}px` });
}
/** Applies a wanted size in px for the handle (clamped) and returns nothing; the grid does the rest. */
function griffSetze(art, wert) {
  const { m, r, tage, lv, planer } = griffGeometrie();
  if (art === 'spalte') {
    m.style.setProperty('--pult-col', `${Math.round(Math.max(160, Math.min(wert, r.width - 16 - GRIFF_GAP - 420)))}px`);
  } else if (planer) {
    // Upwards the handle goes until 105 px are left (head of the Leistungsbestand and the whole button beside it), even if
    // that leaves room below the planner; downwards the planner keeps at least 200 px (or its content).
    const natur = Math.round($('#planner-host').getBoundingClientRect().height) + 2, oben = lv.top - r.top;
    const frei = r.height - 8 - oben - GRIFF_GAP;                         // room for Leistungsbestand + planner together
    const klein = 105, gross = frei - Math.min(200, natur);
    m.classList.add('pult-fest');
    m.style.setProperty('--pult-lv-h', `${Math.round(Math.max(klein, Math.min(wert, gross)))}px`);
  } else {
    const natur = Math.round($('#planner-host').getBoundingClientRect().height) + 2;   // no empty band below the planner
    m.style.setProperty('--pult-plan-h', `${Math.round(Math.max(Math.min(120, natur), Math.min(wert, natur, r.height - 8 - 60 - 2 * GRIFF_GAP - 120)))}px`);
  }
  platziereGriffe();
}
function griffAktuell(art) {
  const g = griffGeometrie();
  return art === 'spalte' ? g.tage.width : g.planer ? g.lv.height : g.plan.height;
}
function initGriffe() {
  const m = $('#main');
  const defs = [['spalte', 'vertical', 'Breite der Spalte Baustelle ändern'], ['zeile', 'horizontal', 'Höhe zwischen Leistungsbestand und Planer ändern']];
  for (const [art, ausr, name] of defs) {
    const h = document.createElement('div');
    h.className = 'pult-griff'; h.dataset.griff = art; h.tabIndex = 0;
    h.setAttribute('role', 'separator'); h.setAttribute('aria-orientation', ausr); h.setAttribute('aria-label', name);
    h.title = `${name.replace(' ändern', '')}: ziehen, Pfeiltasten oder Doppelklick zum Zurücksetzen`;
    griffe[art] = h; m.appendChild(h);
    h.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      e.preventDefault(); h.setPointerCapture(e.pointerId); h.classList.add('zieht'); document.body.classList.add('pult-zieht');
      const g = griffGeometrie(), start = art === 'spalte' ? e.clientX : e.clientY, ist = griffAktuell(art);
      const bewege = ev => {
        const d = (art === 'spalte' ? ev.clientX : ev.clientY) - start;
        // Planer in the lower row grows when the handle moves up; every other size grows when it moves right/down.
        griffSetze(art, art === 'zeile' && !g.planer ? ist - d : ist + d);
      };
      const ende = () => { h.classList.remove('zieht'); document.body.classList.remove('pult-zieht'); h.removeEventListener('pointermove', bewege); h.removeEventListener('pointerup', ende); h.removeEventListener('pointercancel', ende); };
      h.addEventListener('pointermove', bewege); h.addEventListener('pointerup', ende); h.addEventListener('pointercancel', ende);
    });
    h.addEventListener('keydown', e => {
      const pfeil = art === 'spalte' ? { ArrowLeft: -16, ArrowRight: 16 } : { ArrowUp: -16, ArrowDown: 16 };
      if (e.key in pfeil) {
        e.preventDefault();
        const d = pfeil[e.key];
        griffSetze(art, art === 'zeile' && !griffGeometrie().planer ? griffAktuell(art) - d : griffAktuell(art) + d);
      } else if (e.key === 'Enter' || e.key === 'Home') { e.preventDefault(); griffeZuruecksetzen(art === 'spalte'); }
    });
    h.addEventListener('dblclick', () => art === 'spalte' ? ($('#main').style.removeProperty('--pult-col'), platziereGriffe()) : (['--pult-plan-h', '--pult-lv-h'].forEach(v => $('#main').style.removeProperty(v)), $('#main').classList.remove('pult-fest'), platziereGriffe()));
  }
  new ResizeObserver(() => platziereGriffe()).observe(m);
  window.addEventListener('resize', platziereGriffe);
}
initGriffe();
const mehr = (n, eins, viele) => `${n} ${n === 1 ? eins : viele}`;
const kurzDatum = iso => `${iso.slice(8, 10)}.${iso.slice(5, 7)}.${iso.slice(0, 4)}`;
const SIGNAL = {
  'ereignis': ['bad', n => mehr(n, 'Ereignis', 'Ereignisse')],
  'doppelbelegung': ['warn', n => mehr(n, 'Doppelbelegung', 'Doppelbelegungen')],
  'unterbesetzung': ['warn', n => mehr(n, 'Unterbesetzung', 'Unterbesetzungen')],
  'nachtrag-entwurf': ['warn', n => `Nachtrag: ${n} Entwurf`],
  'nachtrag-versendet': ['ok', n => `Nachtrag: ${n} versendet`],
  'offen': ['warn', n => `${n} zu klären`],
};
/** Writes only when something changed, so a button that has the focus is not replaced under the user. */
function setzeHtml(el, html) { if (el.dataset.html !== html) { el.innerHTML = html; el.dataset.html = html; } }
async function refreshPult() {
  if (state.view !== 'overview') return;
  const token = ++pultToken;
  const plan = plannerApi ? plannerApi.plan() : null;           // the instance on the screen: a fresh example has new ids on every load
  const repo = lvApi ? lvApi.repository() : null;
  const bestand = repo ? await repo.ladeBestand(PULT.kommission) : null;
  const nachtraege = repo && bestand ? await repo.ladeNachtragspositionen(PULT.kommission) : [];
  const tage = (await WorkdayStore.store.list()).filter(r => r.projectId === PULT.projectId).map(r => AC01Core.pultTag(r)).sort((a, b) => b.date.localeCompare(a.date));
  if (token !== pultToken || state.view !== 'overview') return;
  if (!bestand || (window.PlannerApp && !plan)) pultTimer = setTimeout(refreshPult, 150);      // a module is still loading
  const planOderLeer = plan || { objekte: [], tasks: [], resources: [], assignments: [], events: [], dependencies: [] };
  const objekte = new Set(planOderLeer.objekte.filter(o => o.name.startsWith(PULT.praefix)).map(o => o.id));
  pultDaten = {
    tasks: planOderLeer.tasks.filter(t => objekte.has(t.objektId)),
    positionen: (bestand?.knoten ?? []).filter(k => k.typ === 'position').map(k => ({ id: k.id, oz: k.oz })),
    tage,
    signale: AC01Core.pultSignale({ kommission: PULT.kommission, plan: planOderLeer, tage, bestand, nachtraege }),
  };
  setzeHtml($('#pult-signale'), pultDaten.signale.length
    ? pultDaten.signale.map((s, i) => `<button type="button" class="pult-signal ${SIGNAL[s.art][0]}" data-signal="${i}">${esc(SIGNAL[s.art][1](s.anzahl))}</button>`).join('')
    : '<span class="pult-ruhig">Nichts Auffälliges</span>');
  setzeHtml($('#pult-tage'), tage.length
    ? `<ul class="pult-tagliste">${tage.map(t => `<li><button type="button" class="pult-tag" aria-expanded="false" aria-controls="pult-info-${esc(t.date)}" data-date="${esc(t.date)}"><span class="pult-chevron" aria-hidden="true"><i class="ic-wrap" data-icon="chevron-down"></i></span><strong>${kurzDatum(t.date)}</strong><span>${mehr(t.personen, 'Person', 'Personen')} · ${mehr(t.ereignisse, 'Ereignis', 'Ereignisse')}</span>${t.offen ? `<span class="pult-offen">${t.offen} zu klären</span>` : ''}</button>${tagInfo(t)}</li>`).join('')}</ul>`
    : '<div class="pult-leer"><p>Noch kein Tag zu diesem Projekt.</p><button type="button" class="btn-secondary" data-view="ac01" data-new-day>Baustellentag erfassen</button></div>');
  zeigeOffeneTage();
  if (pultMarkNeu && bestand && (plan || !window.PlannerApp)) { pultMarkNeu = false; if (pultOffen.has(pultMarkTag)) markiereTag(pultMarkTag); }
}
/* A saved day is looked at in place (one screen); the editor opens only through „Bearbeiten“. Shows the stored entries as they are,
 * computes nothing. Which days are unfolded is a view setting until reload, never stored. */
const pultOffen = new Set();
function tagInfo(t) {
  const r = t.report, zeile = teile => teile.filter(Boolean).join(' · ');
  // People with exactly the same lines (a Kolonne) are named together and the lines are said once (core: groupSameWork).
  const personen = AC01Core.groupSameWork(r.employees).map(g => `<li><strong>${esc(g.people.map(p => empLabel(p.employee, p.index)).join(', '))}</strong>${g.lines.map(l => `<span>${esc(l.join(' · '))}</span>`).join('')}</li>`).join('');
  const ereignisse = r.events.map(v => `<li>${esc(zeile([v.reasons.map(g => AC01Core.isDisruptionId(g) ? DisruptionCatalog.label(g) : g).join(', '), v.location, v.description]) || 'Ereignis ohne Angaben')}</li>`).join('');
  const weitere = [['Geräte', r.extras.equipment], ['Material', r.extras.material], ['Kontakte', r.extras.contacts]].filter(([, v]) => v.trim()).map(([k, v]) => `<li><strong>${k}</strong><span>${esc(v)}</span></li>`).join('');
  const fehlt = t.fehlt.length ? `<div class="pult-tag-fehlt"><p>Noch zu klären</p><ul>${t.fehlt.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : '';   // the core's own wording, nothing added
  return `<div class="pult-tag-info" id="pult-info-${esc(t.date)}" hidden>${fehlt}${personen ? `<ul>${personen}</ul>` : ''}${weitere ? `<ul>${weitere}</ul>` : ''}${ereignisse ? `<p>Ereignisse</p><ul>${ereignisse}</ul>` : ''}<button type="button" class="btn-secondary" data-wd-open data-project="${PULT.projectId}" data-date="${esc(t.date)}">Bearbeiten</button></div>`;
}
function zeigeOffeneTage() {
  for (const b of document.querySelectorAll('#pult-tage .pult-tag')) {
    const offen = pultOffen.has(b.dataset.date);
    b.setAttribute('aria-expanded', String(offen));
    b.nextElementSibling.hidden = !offen;
  }
}
document.addEventListener('click', e => {
  const b = e.target.closest('.pult-tag'); if (!b) return;
  const datum = b.dataset.date;
  if (!pultOffen.delete(datum)) { pultOffen.add(datum); pultMarkTag = datum; ansage(markiereTag(datum)); }
  else if (pultMarkTag === datum) { pultMarkTag = ''; markiereTag(''); $('#pult-ansage').textContent = 'Markierung entfernt.'; }
  zeigeOffeneTage();
});
/* The day unfolded last marks what its LV field names, in the Leistungsbestand and the Planer (core: positionenZuTag). Marking only. */
let pultMarkTag = '', pultMarkNeu = false;
function markiereTag(datum) {
  const tag = pultDaten.tage?.find(t => t.date === datum);
  const ids = tag ? AC01Core.positionenZuTag(tag.report, pultDaten.positionen) : [];
  lvApi?.markiere(ids);
  const vorgaenge = AC01Core.vorgaengeZuPositionen(ids, pultDaten.tasks, pultDaten.positionen);
  plannerApi?.markiere(vorgaenge);
  return { positionen: ids.length, vorgaenge: vorgaenge.length };
}
/* The marking is colour and outline; said in words for a screen reader, only on the user's own click. */
function ansage({ positionen, vorgaenge }) {
  $('#pult-ansage').textContent = positionen
    ? `Markiert: ${mehr(positionen, 'Position', 'Positionen')} im Leistungsverzeichnis, ${mehr(vorgaenge, 'Vorgang', 'Vorgänge')} im Planer.`
    : 'Nichts markiert: Das LV-Feld dieses Tags nennt keine eindeutige Position.';
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-signal]'); if (!b) return;
  const ziel = pultDaten.signale[Number(b.dataset.signal)]?.ziel; if (!ziel) return;
  if (ziel.bereich === 'planer') plannerApi?.zeige(ziel.taskId);
  else if (ziel.bereich === 'leistung') lvApi?.zeige({ nachtragNr: ziel.nachtragNr });
  else document.querySelector(`#pult-tage [data-date="${CSS.escape(ziel.datum)}"]`)?.focus();
});
/* Marking: only through an LV-Bezug that names exactly one OZ (core). A position or Vorgang does not mark days back. */
const positionVon = task => AC01Core.positionZuLvRef(task.lvRef, pultDaten.positionen);
function waehlePosition(positionId) {
  lvApi?.markiere(positionId);
  plannerApi?.markiere(AC01Core.vorgaengeZuPositionen([positionId], pultDaten.tasks, pultDaten.positionen));
}
function waehleVorgang(taskId) {
  const task = pultDaten.tasks.find(t => t.id === taskId); if (!task) return;
  plannerApi?.markiere([taskId]);
  lvApi?.markiere(positionVon(task));
}

const empLabel = (e,i) => e.name.trim() || `Mitarbeiter ${i+1} (ohne Namen)`;
// "Erfasste Tage" lives in workday-list.js (shared with the web part host); these are the shell's wiring of it.
let tagesliste = null;
function workdayList() {
  tagesliste ??= WorkdayList.create(document, {
    store: WorkdayStore.store, project, dateText, editor: AC01Workday, switchView,
    features: { behinderung: true, clear: true },
    notes: {
      footer: persistent => persistent ? 'Gespeichert nur in diesem Browser auf diesem Gerät, nichts wird gesendet. Bitte nur erfundene Daten eingeben' : 'Nur im Arbeitsspeicher: nach dem Neuladen der Seite ist alles weg',
      saved: persistent => persistent ? ' Nur in diesem Browser gespeichert; nichts wird gesendet.' : ' Nur im Arbeitsspeicher; nach dem Neuladen der Seite weg.',
      detail: persistent => persistent ? '. Gespeicherte Tage bleiben nur in diesem Browser auf diesem Gerät erhalten; ungespeicherte Eingaben gehen beim Neuladen verloren. Bitte nur erfundene Daten eingeben.' : ' im Arbeitsspeicher; beim Neuladen gehen Eingaben verloren.'
    }
  });
  return tagesliste;
}
const renderDashboard = () => workdayList().render();
const openWorkday = (key, force, copy) => workdayList().open(key, force, copy);
function showSavedWorkday(report, summary, replaced) { workdayList().showSaved(report, summary, replaced); }
document.addEventListener('DOMContentLoaded', () => { renderCrumbs(); renderDashboard(); });
if (window.location.hash === '#ac01' || window.location.hash.startsWith('#ac01-')) switchView('ac01');
