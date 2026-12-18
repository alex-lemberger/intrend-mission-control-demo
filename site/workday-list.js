/*
 * The saved working days ("Erfasste Tage"): list, opening and copying a day, confirmation after a save, deleting the browser days.
 * Works inside `scope` (the page in the demo, a shadow root in the web part host); what differs between the hosts comes in
 * through `deps`: { store, project(id), dateText(iso), editor, switchView(view), features: { behinderung, clear },
 * notes: { footer(persistent), saved(persistent), detail(persistent)? } }. Moved from app.js without changing behaviour.
 */
(function (root) {
'use strict';
function create(scope, deps) {
const { store, project, dateText, editor, switchView, features, notes } = deps;
const $ = selector => scope.querySelector(selector);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const listeners = [];
const on = (type, fn) => { scope.addEventListener(type, fn); listeners.push([type, fn]); };

// Erfasste Tage: the values of the opened detail row start exactly where the "Mitarbeitende" column starts (the labels fill the space before it). Measured per table
// (offsetLeft is in the table's own pixels, so it also holds under the zoom of the Gesamtansicht); in the stacked layout of a narrow field nothing is set.
function alignDetailColumns() {
  for (let pass = 0; pass < 2; pass++) alignDetailColumnsOnce();   // the first width can move the column a little (the opened row takes part in the table layout); the second one settles it
}
function alignDetailColumnsOnce() {
  scope.querySelectorAll('#wd-list .wd-table').forEach(table => {
    const th = table.querySelector('thead th:nth-child(3)'), body = table.querySelector('.wd-detail-body'), row = body?.querySelector('.wd-preview > div');
    if (!th || !body || !row || getComputedStyle(th).display !== 'table-cell') { table.style.removeProperty('--wd-label-w'); return; }
    // Where the header TEXT starts (the column can be wider than its right-aligned text): measured with a range, converted to the table's own pixels.
    const range = document.createRange(); range.selectNodeContents(th);
    const tableBox = table.getBoundingClientRect(), scale = tableBox.width ? table.offsetWidth / tableBox.width : 1;
    const valuesX = (range.getBoundingClientRect().left - tableBox.left) * scale;
    const label = valuesX - parseFloat(getComputedStyle(body.parentElement).paddingLeft) - parseFloat(getComputedStyle(body).paddingLeft) - (parseFloat(getComputedStyle(row).columnGap) || 0);   // the cell's own padding counts too
    table.style.setProperty('--wd-label-w', `${Math.max(110, Math.round(label))}px`);
  });
}
let resizeObserver = null;
{ const list = $('#wd-list'); if (list && 'ResizeObserver' in window) { resizeObserver = new ResizeObserver(() => alignDetailColumns()); resizeObserver.observe(list); } }

/*
 * Mission Control shows the working days saved from "Baustellentag erfassen" (WorkdayStore, the single shared store).
 */
const hm = m => `${String(Math.floor(m/60)).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
const reasonShort = {'Baubehinderung':'Behinderung','Nachtrag / Nachtragsposition':'Nachtrag'};
const empLabel = (e,i) => e.name.trim() || `Mitarbeiter ${i+1} (ohne Namen)`;
// Two-step check of a day: the rules live in the core (reviewOf, markFertig, freigeben, zurueckgeben); here only words and buttons.
const reviewLabel = r => { const v = AC01Core.reviewOf(r); return v.status === 'freigegeben' ? 'Freigegeben' : v.status === 'fertig' ? 'Fertig · wartet auf Freigabe' : v.rueckgabeAm ? 'Zurückgegeben · ungeprüft' : 'Gespeichert · ungeprüft'; };
const stamp = (label, by, at) => at ? `${label}: ${new Intl.DateTimeFormat('de-DE',{dateStyle:'short',timeStyle:'short'}).format(new Date(at))}${by?` · ${by}`:''}` : '';
const reviewButton = (step, label) => `<button class="outline wd-review" type="button" data-wd-review="${step}">${label}</button>`;
function reviewCell(r){
  const v = AC01Core.reviewOf(r);
  const who = [stamp('Fertig gemeldet',v.fertigVon,v.fertigAm), stamp('Freigegeben',v.freigabeVon,v.freigabeAm), stamp('Zurückgegeben',v.rueckgabeVon,v.rueckgabeAm), v.rueckgabeGrund?`Grund: ${v.rueckgabeGrund}`:''].filter(Boolean);
  const action = v.status === 'entwurf' ? reviewButton('fertig','Fertig melden (Vorarbeiter)') : v.status === 'fertig' ? reviewButton('freigabe','Freigeben (Bauleiter)') : '';
  return `<span class="badge" title="${v.status==='entwurf'?'Gespeichert heißt nur: so erfasst. Nicht geprüft oder freigegeben.':'Stand der Prüfung. Keine Rechte- oder Rollenprüfung.'}">${reviewLabel(r)}</span>${who.length?`<small class="wd-pruefung">${who.map(esc).join('<br>')}</small>`:''}${action}`;
}
const reviewReturn = r => AC01Core.reviewOf(r).status === 'entwurf' ? '' : `<div class="wd-return"><label>Grund (freiwillig) <input type="text" data-wd-reason maxlength="200"></label>${reviewButton('zurueck','Zurückgeben')}</div>`;
// One step on the STORED day, saved against the version just read: a day changed meanwhile is not overwritten.
async function reviewStep(button){
  const holder = button.closest('[data-project]'), key = { projectId: holder.dataset.project, date: holder.dataset.date };
  const step = button.dataset.wdReview, reason = holder.querySelector('[data-wd-reason]')?.value ?? '';
  const by = deps.userName ?? '', at = new Date().toISOString(), notice = $('#open-notice');
  const shown = button.closest('tbody').querySelector('.badge').textContent;
  button.disabled = true; notice.hidden = true;
  let message = '';
  try {
    const stored = await store.loadForEdit(key);
    if (!stored || reviewLabel(stored.report) !== shown) message = 'Der Tag wurde inzwischen geändert. Bitte erneut prüfen.';
    else await store.save(step === 'fertig' ? AC01Core.markFertig(stored.report, by, at) : step === 'freigabe' ? AC01Core.freigeben(stored.report, by, at) : AC01Core.zurueckgeben(stored.report, reason, by, at), stored.version);
  } catch (error) {
    console.warn('Erfasste Tage: check step failed', error);
    message = error.name === 'SaveConflictError' ? 'Der Tag wurde inzwischen geändert. Bitte erneut prüfen.' : 'Der Status konnte nicht gespeichert werden. Bitte erneut versuchen.';
  }
  await renderDashboard();
  if (message) { notice.hidden = false; notice.textContent = message; }
}

// Where saved days live right now, said in the footers; the clear button only exists while there is something stored in the browser.
// Two steps: the first click only asks (and names how many days); the question lapses by itself on Escape, on leaving the button
// and after 8 seconds, so a second click much later can never delete by accident. The result is announced and the focus moves on.
let wdClearArmed = false, wdClearTimer = 0, wdStoredCount = 0;
function wdDisarmClear(){
  wdClearArmed = false; clearTimeout(wdClearTimer);
  const button = $('#wd-clear'); if (!button) return;
  button.classList.remove('armed'); button.textContent = 'Gespeicherte Tage löschen';
  $('#wd-clear-hint').textContent = '';
}
function wdArmClear(){
  wdClearArmed = true;
  const button = $('#wd-clear');
  button.classList.add('armed');
  button.textContent = `Ja, ${wdStoredCount} ${wdStoredCount===1?'Tag':'Tage'} löschen`;
  $('#wd-clear-hint').textContent = 'Löscht alle gespeicherten Tage aus diesem Browser. Escape oder ein Klick woanders bricht ab.';
  clearTimeout(wdClearTimer); wdClearTimer = setTimeout(wdDisarmClear, 8000);
}
function renderStorageNotes(count){
  const persistent = store.isPersistent();
  const note = notes.footer(persistent);
  scope.querySelectorAll('.storage-note').forEach(el => { el.textContent = note; });
  const detail = notes.detail?.(persistent); if (detail) scope.querySelectorAll('.storage-detail').forEach(el => { el.textContent = detail; });
  wdStoredCount = count;
  const button = $('#wd-clear'); if (!button) return;
  button.hidden = !(features.clear && persistent && count > 0);
  wdDisarmClear();
}
on('click', async e => {
  const button = e.target.closest('#wd-clear');
  if (!button) { if (wdClearArmed) wdDisarmClear(); return; }   // a click anywhere else cancels the question
  if (!wdClearArmed) { wdArmClear(); return; }
  wdDisarmClear();
  await store.clear();
  $('#save-confirmation').hidden = true;
  await renderDashboard();
  const notice = $('#open-notice'); notice.hidden = false;
  notice.textContent = 'Alle gespeicherten Tage wurden aus diesem Browser gelöscht.';
  $('#dashboard-primary').focus();                         // the button that was pressed is gone: keep the keyboard focus on the page
});
on('keydown', e => { if (e.key === 'Escape' && wdClearArmed) wdDisarmClear(); });
on('focusout', e => { if (wdClearArmed && e.target.id === 'wd-clear') wdDisarmClear(); });
let dashboardToken = 0;
const openDetails = new Set();   // saved days whose details are expanded (view setting only, never stored)
let detailSeq = 0;
async function renderDashboard(){
  const token = ++dashboardToken;
  if (store.remote && !$('#wd-list').querySelector('tbody.wd-day')) $('#wd-list').innerHTML = '<div class="empty">Gespeicherte Tage werden geladen …</div>';
  let days, broken = [];
  try {
    if (store.listDays) ({ reports: days, broken } = await store.listDays()); else days = await store.list();
  } catch (error) {
    if(token !== dashboardToken) return;
    console.warn('Erfasste Tage: load failed', error);
    $('#wd-list').innerHTML = '<div class="empty">Die gespeicherten Tage konnten nicht geladen werden.<div class="empty-action"><button class="outline" type="button" data-wd-retry>Erneut versuchen</button></div></div>';
    return;
  }
  if(token !== dashboardToken) return;                       // a newer render superseded this one
  const rows = days.map(report => ({report, summary: AC01Demo.summarize({employees:report.employees, events:report.events})}));
  const sum = pick => rows.reduce((n,row)=>n+pick(row.summary),0);
  const unnamed = sum(x=>x.unnamed);
  $('#metrics').className = `metrics wd-metrics${rows.length ? '' : ' is-empty'}`;   // no row of zeros before the first saved day
  $('#metrics').innerHTML = [
    ['Erfasste Tage', rows.length, 'aus Baustellentag erfassen'],
    ['Mitarbeitende', `${sum(x=>x.named)}${unnamed?` <em>+${unnamed} ohne Namen</em>`:''}`, 'benannt, je Tag einmal'],
    ['Arbeitszeilen', sum(x=>x.assignmentCount), 'keine Stundensumme (Regel offen)'],
    ['Ereignisse', sum(x=>x.eventCount), 'ohne Zeitangabe'],
    ['Noch zu klären', sum(x=>x.missing.length), 'fehlende oder zu prüfende Angaben']
  ].map(([label,value,sub])=>`<div class="metric"><small>${label}</small><strong>${value}</strong><span>${sub}</span></div>`).join('');
  $('#wd-count').textContent = `${rows.length} ${rows.length===1?'Tag':'Tage'}`;
  renderStorageNotes(rows.length);
  // Compact card per saved day: figures, status and a short preview. Everything else is one click away: the day opens in AC-01.
  const top = (items,max) => items.length>max ? `${items.slice(0,max).join(', ')} <em>und ${items.length-max} weitere</em>` : items.join(', ');
  const card = ({report:r,summary:x}) => {
    const rowKey = `${r.projectId}|${r.date}`, detailId = `wd-detail-${++detailSeq}`, isOpen = openDetails.has(rowKey);
    const dayName = `${project(r.projectId).name}, ${dateText(r.date)}`;
    // Behinderung events of this day: one document-draft action each (position n = place of the event in the day)
    const bhEvents = features.behinderung ? AC01Core.behinderungEvents(r.events) : [];
    const time = x.earliest===null && x.latest===null ? '–' : `${x.earliest===null?'?':hm(x.earliest)}–${x.latest===null?'?':hm(x.latest)}`;
    const reasons = Object.entries(x.reasonCounts).map(([k,n])=>`<span class="badge orange">${esc(reasonShort[k]||k)} ${n}</span>`).join('');
    const rowsAll = r.employees.flatMap(e=>e.assignments);
    const people = r.employees.map((e,i)=>esc(empLabel(e,i)));
    const work = AC01Core.workCounts(rowsAll).map(({work:k,lines:n})=>`${k===null?'ohne Tätigkeit':esc(k)}: ${n} ${n===1?'Zeile':'Zeilen'}`);
    const places = AC01Core.dayPlaces(rowsAll).map(esc);
    const filled = [['Geräte',r.extras.equipment],['Material',r.extras.material],['Kontakte / Anordnungen',r.extras.contacts]].filter(([,v])=>v.trim()).map(([k])=>k);
    const dd = (cls,label,value) => `<div><dt>${label}</dt><dd class="${cls}">${value}</dd></div>`;
    // Next action from known validation results only (no new state, no gate): open items -> editing is the primary action,
    // otherwise the Stundenzettel. A Stundenzettel stays available either way; its own hints show what is missing there.
    const open = x.missing.length, conflicts = x.conflicts.length, complete = AC01Core.nextDayStep(x) === 'timesheet';
    const clarify = open ? `<span class="badge orange">Noch zu klären: ${open} ${open===1?'Angabe':'Angaben'}</span>${conflicts?`<span class="badge red">${conflicts} ${conflicts===1?'Widerspruch':'Widersprüche'} prüfen</span>`:''}` : '<span class="badge">Keine fehlenden Angaben erkannt</span>';
    // "Angaben ergänzen" (the primary action of an incomplete day) keeps its words; the plain edit action is the pencil alone (name in aria-label / title).
    const edit = (primary) => open&&primary
      ? `<button class="primary wd-open" type="button" data-wd-open aria-label="Angaben ergänzen, ${esc(dayName)}"><i class="ic-wrap" data-icon="pencil"></i>Angaben ergänzen</button>`
      : `<button class="outline wd-open wd-icon-btn" type="button" data-wd-open aria-label="Baustellentag bearbeiten, ${esc(dayName)}" title="Baustellentag bearbeiten"><i class="ic-wrap" data-icon="pencil"></i></button>`;
    const sheet = (primary) => `<button class="${primary?'primary':'outline'} wd-timesheet" type="button" data-ts-open aria-label="Stundenzettel erstellen, ${esc(dayName)}"><i class="ic-wrap" data-icon="file-text"></i>Stundenzettel</button>`;
    const unnamedNote = x.unnamed ? ` <em>+${x.unnamed} ohne Namen</em>` : '';
    const copyBtn = `<button class="outline wd-copy" type="button" data-wd-copy aria-label="Baustellentag kopieren, ${esc(dayName)}" title="Als neuen Tag kopieren"><i class="ic-wrap" data-icon="copy"></i></button>`;
    const docBtns = bhEvents.map(({ event: v, index: i }) => { const label = bhEvents.length > 1 ? `Behinderungsanzeige-Entwurf öffnen, Ereignis ${i + 1}` : 'Behinderungsanzeige-Entwurf öffnen'; return `<button class="outline wd-doc wd-doc-icon" type="button" data-bh-open data-project="${esc(r.projectId)}" data-date="${esc(r.date)}" data-event="${esc(v.id)}" aria-label="${label}" title="${label}"><i class="ic-wrap" data-icon="triangle-alert"></i></button>`; }).join('');
    return `<tbody class="wd-day" role="rowgroup" data-project="${esc(r.projectId)}" data-date="${esc(r.date)}"><tr class="wd-main" role="row"><td class="wd-c-toggle" role="cell"><button class="wd-toggle" type="button" data-wd-toggle aria-expanded="${isOpen}" aria-controls="${detailId}" aria-label="Details zu ${esc(dayName)}"><i class="ic-wrap" data-icon="chevron-down"></i></button></td><th scope="row" role="rowheader" class="wd-c-date"><span class="wd-day-date">${esc(dateText(r.date))}</span><span class="wd-c-time"><span class="sr-only">Zeit: </span>${time}</span></th><td role="cell" class="wd-c-people wd-num" data-label="Mitarbeitende">${x.named}${unnamedNote}</td><td role="cell" class="wd-c-lines wd-num" data-label="Arbeitszeilen">${x.assignmentCount}</td><td role="cell" class="wd-c-events wd-num" data-label="Ereignisse">${x.eventCount}</td><td role="cell" class="wd-status" data-label="Status">${reviewCell(r)}${clarify}</td><td role="cell" class="wd-c-actions"><div class="wd-open-row">${complete ? sheet(true)+edit(false) : edit(true)+sheet(false)}${copyBtn}${docBtns}</div></td></tr><tr class="wd-detail" role="row" id="${detailId}"${isOpen?'':' hidden'}><td role="cell" colspan="7"><div class="wd-detail-body">${reviewReturn(r)}${reasons?`<div class="item-meta">${reasons}</div>`:''}<dl class="wd-preview">${dd('wd-preview-people','Mitarbeitende',people.length?top(people,5):'noch keine')}${dd('wd-preview-work','Tätigkeiten',work.length?top(work,4):'noch keine')}${dd('wd-preview-places','Orte / Bauteile',places.length?top(places,4):'keine')}${dd('wd-preview-extras','Weitere Tagesangaben',filled.length?filled.join(', ')+' erfasst':'keine')}</dl></div></td></tr></tbody>`;
  };
  // Stable partition: WorkdayStore order stays visible both between projects and inside each project.
  const projects = [];
  const projectRows = new Map();
  rows.forEach(row => {
    if (!projectRows.has(row.report.projectId)) { projectRows.set(row.report.projectId, []); projects.push(row.report.projectId); }
    projectRows.get(row.report.projectId).push(row);
  });
  $('#wd-list').innerHTML = projects.map(projectId => {
    const days = projectRows.get(projectId), first = days[0].report;
    const eventCount = days.reduce((n, row) => n + row.summary.eventCount, 0);
    return `<div class="wd-project" data-project="${esc(projectId)}" data-date="${esc(first.date)}"><div><h3>${esc(project(projectId).name)}</h3><span class="wd-project-sub">${days.length} ${days.length===1?'Tag':'Tage'} · ${eventCount} ${eventCount===1?'Ereignis':'Ereignisse'}</span></div></div><div class="wd-table-wrap"><table class="wd-table" role="table"><caption class="sr-only">Erfasste Tage: ${esc(project(projectId).name)}</caption><thead role="rowgroup"><tr role="row"><th scope="col" role="columnheader"><span class="sr-only">Details</span></th><th scope="col" role="columnheader">Tag und Zeit</th><th scope="col" role="columnheader" class="wd-num">Mitarbeitende</th><th scope="col" role="columnheader" class="wd-num">Arbeitszeilen</th><th scope="col" role="columnheader" class="wd-num">Ereignisse</th><th scope="col" role="columnheader">Status</th><th scope="col" role="columnheader">Aktionen</th></tr></thead>${days.map(card).join('')}</table></div>`;
  }).join('') || '<div class="empty">Noch kein Tag gespeichert. In „Baustellentag erfassen“ einen Tag eintragen und „Speichern → Mission Control“ wählen.<div class="empty-action"><button class="primary" type="button" data-view="ac01" data-new-day><i class="ic-wrap" data-icon="plus"></i>Baustellentag erfassen</button></div></div>';
  if (broken.length) $('#wd-list').insertAdjacentHTML('afterbegin', `<div class="empty" role="alert">Unvollständig gespeichert und deshalb nicht angezeigt: ${broken.map(k => esc(`${project(k.projectId).name} · ${dateText(k.date)}`)).join(', ')}.</div>`);
  alignDetailColumns();
  const evAll = rows.flatMap(({report:r}) => r.events.map(v=>({v,r})));
  $('#wd-event-count').textContent = `${evAll.length} ${evAll.length===1?'Ereignis':'Ereignisse'}`;
  $('#wd-events').innerHTML = evAll.map(({v,r})=>`<div class="wd-event-row"><button class="list-item wd-event" type="button" data-wd-open data-project="${esc(r.projectId)}" data-date="${esc(r.date)}"><div class="item-top"><strong>${esc(v.description.trim().slice(0,62)||'Beschreibung fehlt')}</strong><span class="item-arrow" aria-hidden="true">↗</span></div><div class="item-sub">${esc(project(r.projectId).name)} · ${esc(dateText(r.date))} · Ort: ${esc(v.location.trim()||'fehlt')}</div><div class="item-meta">${v.reasons.map(k=>`<span class="badge ${k==='Baubehinderung'?'red':'orange'}">${esc(reasonShort[k]||(globalThis.DisruptionCatalog?globalThis.DisruptionCatalog.label(k):k))}</span>`).join('')||'<span class="badge">Grund fehlt</span>'}<span class="badge">${reviewLabel(r)}</span></div></button>${features.behinderung && AC01Core.isBehinderung(v)?`<div class="wd-doc-row"><button class="outline wd-doc" type="button" title="Behinderungsanzeige als Entwurf" aria-label="Behinderungsanzeige als Entwurf" data-bh-open data-project="${esc(r.projectId)}" data-date="${esc(r.date)}" data-event="${esc(v.id)}"><i class="ic-wrap" data-icon="triangle-alert"></i>Behinderungsanzeige-Entwurf</button></div>`:''}</div>`).join('') || '<div class="empty">Keine besonderen Ereignisse erfasst.</div>';

}

// Called by AC-01 after a successful save: confirmation first, then Mission Control shows the stored record.
function showSaved(report, summary, replaced){
  $('#open-notice').hidden=true;
  $('#save-confirmation').hidden=false;
  const MEMNOTE=notes.saved(store.isPersistent());
  const text=`✓ Baustellentag für ${project(report.projectId).name} am ${dateText(report.date)} ${replaced?'aktualisiert':'gespeichert'} · ${summary.named} Mitarbeitende · ${summary.assignmentCount} Arbeitszeilen · ${summary.eventCount} ${summary.eventCount===1?'Ereignis':'Ereignisse'}. ${summary.missing.length?`Noch zu klären: ${summary.missing.length}.`:`Mögliche nächste Schritte stehen an der Tageskarte: Stundenzettel${features.behinderung && AC01Core.behinderungEvents(report.events).length ? ' · Behinderungsanzeige-Entwurf' : ''}.`}${MEMNOTE}`;
  const bh = features.behinderung ? AC01Core.behinderungEvents(report.events) : [];
  const at = `data-project="${esc(report.projectId)}" data-date="${esc(report.date)}"`;
  $('#save-confirmation').innerHTML = `<span class="sc-text">${esc(text.replace(MEMNOTE,''))}<span class="sc-mem">${esc(MEMNOTE)}</span></span><span class="sc-actions" ${at}><button class="outline" type="button" data-wd-open><i class="ic-wrap" data-icon="pencil"></i>Weiter bearbeiten</button><button class="outline" type="button" data-ts-open><i class="ic-wrap" data-icon="file-text"></i><span class="sc-long">Stundenzettel für dieses Projekt</span><span class="sc-short">Stundenzettel</span></button>${bh.map(x=>`<button class="outline" type="button" data-bh-open ${at} data-event="${esc(x.event.id)}"><i class="ic-wrap" data-icon="triangle-alert"></i><span class="sc-long">Behinderungsanzeige-Entwurf</span><span class="sc-short">Behinderung</span>${bh.length>1?` (Ereignis ${x.index+1})`:''}</button>`).join('')}</span>`;
  switchView('dashboard');
}
// Reopening replaces the day in AC-01; unsaved changes there need a second, explicit click.
// A copy starts on today's date, or the next day that is still free for this project (the key is project + date).
async function copyTargetDate(projectId){
  const taken = (await store.list()).filter(day => day.projectId === projectId).map(day => day.date);
  const t = new Date();
  const today = `${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;   // the clock stays in the UI; the rule is in the core
  return AC01Core.nextFreeDate(taken, today);
}
let openSeq = 0;      // the LAST click on a day wins: a slow answer to an earlier click must not open its day after a later one
async function openWorkday(key, force=false, copy=false){
  const mine = ++openSeq, notice = $('#open-notice');
  const label = `${project(key.projectId).name} · ${dateText(key.date)}`;
  notice.hidden = false; notice.textContent = `Der Tag ${label} wird geöffnet …`;
  let stored;
  try { stored = await store.loadForEdit(key); } catch (error) {
    if (mine !== openSeq) return;
    console.warn('Erfasste Tage: open failed', error);
    notice.textContent = `Der Tag ${label} konnte nicht geöffnet werden. Bitte erneut versuchen.`;
    return;
  }
  if (mine !== openSeq) return;
  if(!stored){ notice.hidden = true; return; }
  const report = stored.report;
  if(!force && editor.isDirty()){
    notice.hidden=false;
    notice.innerHTML=`In „Baustellentag erfassen“ gibt es ungespeicherte Änderungen. Beim ${copy?'Kopieren':'Bearbeiten'} von ${esc(project(key.projectId).name)} (${esc(dateText(key.date))}) gehen sie verloren. <button class="outline" type="button" data-wd-force ${copy?'data-copy="1" ':''}data-project="${esc(key.projectId)}" data-date="${esc(key.date)}">Verwerfen und ${copy?'kopieren':'bearbeiten'}</button>`;
    notice.scrollIntoView({block:'nearest'});
    return;
  }
  notice.hidden=true;
  if(copy){ const date = await copyTargetDate(key.projectId); if (mine !== openSeq) return; editor.openCopy(report, date, label); }
  else editor.open(report, { version: stored.version });
  switchView('ac01');
}
on('click', e => {
  if (e.target.closest('[data-wd-retry]')) { renderDashboard(); return; }
  const toggle = e.target.closest('[data-wd-toggle]');
  if (toggle) {
    const body = toggle.closest('tbody.wd-day'), row = body.querySelector('.wd-detail'), key = `${body.dataset.project}|${body.dataset.date}`;
    const expand = row.hidden;
    row.hidden = !expand; toggle.setAttribute('aria-expanded', String(expand));
    expand ? openDetails.add(key) : openDetails.delete(key);
    alignDetailColumns();
    return;
  }
  const review = e.target.closest('[data-wd-review]');
  if (review) { reviewStep(review); return; }
  const open=e.target.closest('[data-wd-open],[data-wd-copy]'), force=e.target.closest('[data-wd-force]');
  const src=open||force; if(!src) return;
  const holder=src.closest('[data-project]')||src;
  openWorkday({projectId:holder.dataset.project,date:holder.dataset.date}, Boolean(force), src.hasAttribute('data-wd-copy')||src.dataset.copy==='1');
});

function destroy() { listeners.forEach(([type, fn]) => scope.removeEventListener(type, fn)); resizeObserver?.disconnect(); clearTimeout(wdClearTimer); }
return { render: renderDashboard, open: openWorkday, showSaved, destroy };
}
root.WorkdayList = { create };
})(globalThis);
