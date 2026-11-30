/* GENERATED FILE - do not edit. Source: mission-control-spfx, content sha256:2fabe33a8773b706, preview/lv-app.js, src/core/ids.js, src/lv/leistungsstand.js, src/lv/use-cases.js, src/lv/nachtrag.js, src/lv/positions-kern.js, src/lv/demo-lv.js, src/lv/stored-lv-repository.js, src/lv/lv-repository.js, src/lv/gaeb-export-import.js, src/lv/reimport-abgleich.js, src/lv/in-memory-lv-repository.js.
 * Rebuild: node mission-control-spfx/scripts/build-classic-bundle.mjs --entry lv <this file>
 * Synthetic prototype. Templates, hours and checks are drafts, not approved rules. */
(function () {
  'use strict';
  const defs = {
"preview/lv-app.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEMO_HEUTE = exports.DEMO_PROJEKT = exports.DEMO_KOMMISSION = exports.createStoredDemoLvRepository = exports.createDemoLvRepository = void 0;
exports.mountLv = mountLv;
const ids_ts_1 = require("../src/core/ids.js");
const leistungsstand_ts_1 = require("../src/lv/leistungsstand.js");
const use_cases_ts_1 = require("../src/lv/use-cases.js");
const nachtrag_ts_1 = require("../src/lv/nachtrag.js");
const positions_kern_ts_1 = require("../src/lv/positions-kern.js");
const demo_lv_ts_1 = require("../src/lv/demo-lv.js");
Object.defineProperty(exports, "createDemoLvRepository", { enumerable: true, get: function () { return demo_lv_ts_1.createDemoLvRepository; } });
Object.defineProperty(exports, "createStoredDemoLvRepository", { enumerable: true, get: function () { return demo_lv_ts_1.createStoredDemoLvRepository; } });
Object.defineProperty(exports, "DEMO_HEUTE", { enumerable: true, get: function () { return demo_lv_ts_1.DEMO_HEUTE; } });
Object.defineProperty(exports, "DEMO_KOMMISSION", { enumerable: true, get: function () { return demo_lv_ts_1.DEMO_KOMMISSION; } });
Object.defineProperty(exports, "DEMO_PROJEKT", { enumerable: true, get: function () { return demo_lv_ts_1.DEMO_PROJEKT; } });
const stored_lv_repository_ts_1 = require("../src/lv/stored-lv-repository.js");
const lv_repository_ts_1 = require("../src/lv/lv-repository.js");
const FREIGABE_DURCH = 'Demo-Geschäftsführung';
const STATUS_TEXT = { ENTWURF: 'Entwurf', VERSENDET: 'Versendet' };
const vertragPos = (k) => ({ id: k.id, art: 'vertrag', nr: k.oz, kennung: k.oz, kurztext: k.kurztext, langtext: k.langtext, einheit: k.position.einheit, menge: k.position.vertragsmenge, ep: k.position.ep, eventual: k.position.positionsart === 'Eventual', status: null, nachtragNr: null, gesperrt: false });
const nachtragPos = (p) => ({ id: p.id, art: 'nachtrag', nr: String(p.positionNr), kennung: `Nachtrag ${p.nachtragNr}, Position ${p.positionNr}`, kurztext: p.kurztext, langtext: p.langtext, einheit: p.einheit, menge: p.angebotsmenge, ep: p.ep ?? null, eventual: false, status: STATUS_TEXT[p.status] ?? p.status, nachtragNr: p.nachtragNr, gesperrt: p.status === 'VERSENDET' });
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const num = (n) => n.toLocaleString('de-DE', { maximumFractionDigits: 3 });
const eur = (n) => n.toLocaleString('de-DE', { style: 'currency', currency: 'EUR' });
const pct = (n) => `${(Math.round(n * 10) / 10).toLocaleString('de-DE')} %`;
const day = (iso) => (/^\d{4}-\d{2}-\d{2}/.test(iso) ? `${iso.slice(8, 10)}.${iso.slice(5, 7)}.${iso.slice(0, 4)}` : iso);
const parseMenge = (s) => (/^\s*\d+([.,]\d+)?\s*$/.test(s) ? Number(s.replace(',', '.')) : NaN);
const parseNtMenge = (s) => (/^\s*-?\d+([.,]\d+)?\s*$/.test(s) ? Number(s.replace(',', '.')) : NaN);
const ICON_PATHS = {
    pencil: '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    'clipboard-plus': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11v6M9 14h6"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-right': '<path d="m9 6 6 6-6 6"/>',
    sliders: '<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4"/>',
    'list-ordered': '<path d="M10 6h11M10 12h11M10 18h11M4 6h1v4M4 10h2M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',
    'mail-check': '<path d="M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8"/><path d="m22 7-9 5.7a2 2 0 0 1-2 0L2 7"/><path d="m16 19 2 2 4-4"/>',
    undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
    unfold: '<path d="m7 15 5 5 5-5"/><path d="m7 9 5-5 5 5"/>',
    fold: '<path d="m7 20 5-5 5 5"/><path d="m7 4 5 5 5-5"/>',
    reset: '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>',
};
const icon = (name) => `<svg class="lv-ico" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATHS[name]}</svg>`;
function mountLv(root, options = {}) {
    root.classList.add('lv-app');
    root.classList.toggle('standalone', Boolean(options.heading));
    root.dataset.scheme = options.scheme ?? 'light';
    const kommission = options.kommission ?? demo_lv_ts_1.DEMO_KOMMISSION;
    const projekt = options.projekt ?? demo_lv_ts_1.DEMO_PROJEKT;
    const heute = options.heute ?? demo_lv_ts_1.DEMO_HEUTE;
    let repo = options.repository ?? null;
    let bestand = null;
    let loadError = '';
    let filter = 'alle';
    const collapsed = new Set();
    let kompakt = false;
    let markiert = null;
    const istMarkiert = (positionId) => markiert !== null && ('positionIds' in markiert ? markiert.positionIds.has(positionId) : 'positionId' in markiert && markiert.positionId === positionId);
    let panel = null;
    const defaultAuthor = options.erfasstDurch ?? 'Demo-Vorarbeiter';
    let draft = { stichtag: heute, menge: '', quelle: '', erfasstDurch: defaultAuthor, bemerkung: '' };
    const author = () => draft.erfasstDurch.trim() || defaultAuthor;
    let initial = { ...draft };
    let confirmDiscard = false;
    let panelEnter = false;
    let formError = '';
    let saved = '';
    let focusSel = '';
    let returnFocus = '';
    let destroyed = false;
    let nachtraege = [];
    let nPanel = false;
    let nEdit = null;
    let armedKey = '', armedTimer = 0;
    const letzterOffener = () => (0, nachtrag_ts_1.gruppiereNachtraege)(nachtraege).filter(g => !(0, nachtrag_ts_1.istVersendet)(nachtraege, g.nachtragNr)).at(-1)?.nachtragNr ?? null;
    const hatLeistungsstand = (id) => (bestand?.eintraege ?? []).some(e => e.positionId === id);
    const nEmpty = () => ({ gruppe: String(letzterOffener() ?? 'neu'), kurztext: '', langtext: '', einheit: '', menge: '', ep: '', durch: defaultAuthor });
    let nDraft = { gruppe: 'neu', kurztext: '', langtext: '', einheit: '', menge: '', ep: '', durch: defaultAuthor };
    let nInitial = { ...nDraft };
    let nConfirmDiscard = false;
    let nFormError = '';
    const nachtragOk = () => repo !== null && (0, lv_repository_ts_1.istNachtragRepository)(repo);
    let persistent = null;
    let resetArmed = 0;
    const live = document.createElement('div');
    live.className = 'lv-live';
    live.setAttribute('role', 'status');
    live.setAttribute('aria-live', 'polite');
    let flip = false;
    const announce = (t) => { flip = !flip; live.textContent = t + (flip ? ' ' : ''); };
    const children = (parentId) => (bestand?.knoten ?? []).filter(k => k.parentId === parentId).sort((a, b) => a.reihenfolge - b.reihenfolge);
    const positions = () => [...(bestand?.knoten ?? []).filter(k => k.typ === 'position').map(vertragPos), ...nachtraege.map(nachtragPos)];
    const find = (id) => positions().find(p => p.id === id);
    const info = (p) => (0, leistungsstand_ts_1.leistungsstandAnzeige)({ id: p.id, einheit: p.einheit, vertragsmenge: p.menge }, bestand.eintraege);
    const matches = (p) => {
        const a = info(p);
        return filter === 'alle' || (filter === 'mit' && a.menge !== null) || (filter === 'ohne' && a.menge === null);
    };
    async function load() {
        try {
            if (!repo) {
                if (options.persist) {
                    const stored = await (0, demo_lv_ts_1.createStoredDemoLvRepository)();
                    persistent = stored.persistent;
                    repo = stored;
                }
                else
                    repo = await (0, demo_lv_ts_1.createDemoLvRepository)();
            }
            bestand = await repo.ladeBestand(kommission);
            loadError = bestand ? '' : `Für ${kommission} wurde noch kein Leistungsverzeichnis importiert.`;
            nachtraege = bestand && repo && (0, lv_repository_ts_1.istNachtragRepository)(repo) ? await repo.ladeNachtragspositionen(kommission) : [];
        }
        catch (e) {
            loadError = `Das Leistungsverzeichnis konnte nicht geladen werden: ${e.message}`;
        }
    }
    function groupRow(id, cls, oz, title, below, extra = '') {
        const open = !collapsed.has(id);
        const done = below.filter(p => info(p).menge !== null).length;
        const mark = markiert !== null && 'nachtragNr' in markiert && id === `nachtrag-${markiert.nachtragNr}`;
        return `<tr class="lv-group ${cls}${mark ? ' markiert' : ''}"${mark ? ' aria-current="true"' : ''}${extra}><th scope="row" colspan="5"><button type="button" class="lv-toggle" data-toggle="${esc(id)}" aria-expanded="${open}"><span class="lv-chev">${icon(open ? 'chevron-down' : 'chevron-right')}</span>${oz ? `<span class="lv-oz">${esc(oz)}</span> ` : ''}${esc(title)}</button></th><td colspan="3" class="lv-groupinfo">${pluralize(below.length, 'Position', 'Positionen')} · ${done} mit Leistungsstand</td></tr>`;
    }
    function posRow(p) {
        const a = info(p);
        const bar = a.prozent === null ? '' : `<span class="lv-bar" aria-hidden="true"><span style="width:${Math.min(100, a.prozent)}%"></span></span>`;
        const stand = a.menge === null
            ? '<span class="lv-none">nicht erfasst</span>'
            : `<strong>${num(a.menge)}</strong> ${esc(a.einheit)}<small>Stand ${day(a.stichtag)}</small>`;
        const chips = `${p.eventual ? '<span class="lv-chip">Eventual</span>' : ''}${p.status ? `<span class="lv-chip">${esc(p.status)}</span>` : ''}`;
        const gp = (0, positions_kern_ts_1.gesamtpreis)(p.menge, p.ep);
        const kein = '<span class="lv-none" title="kein Preis erfasst">–</span>';
        const label = `Leistungsstand ${a.menge === null ? 'erfassen' : 'bearbeiten'}, ${p.art === 'vertrag' ? 'Position ' : ''}${p.kennung} ${p.kurztext}`;
        const mark = istMarkiert(p.id);
        return `<tr class="lv-pos${panel?.positionId === p.id ? ' open' : ''}${mark ? ' markiert' : ''}"${mark ? ' aria-current="true"' : ''} data-pos="${esc(p.id)}" data-art="${p.art}"><th scope="row" class="lv-oz">${esc(p.nr)}</th>
      <td class="lv-text"><span class="lv-name">${esc(p.kurztext)}</span>${chips}<span class="lv-sub">${p.art === 'vertrag' ? 'Vertrag' : 'Angebot'}: ${num(p.menge)} ${esc(p.einheit)}${a.prozent === null ? '' : ` · ${pct(a.prozent)}`}</span></td>
      <td class="lv-menge">${num(p.menge)} ${esc(p.einheit)}</td>
      <td class="lv-ep">${p.ep === null ? kein : eur(p.ep)}</td>
      <td class="lv-gp">${gp === null ? kein : eur(gp)}</td>
      <td class="lv-stand"${kompakt && a.menge !== null ? ` title="Stand ${day(a.stichtag)}"` : ''}>${stand}</td>
      <td class="lv-anz">${a.prozent === null ? '' : `${bar}<span class="lv-pct">${pct(a.prozent)}</span>`}</td>
      <td class="lv-act"><button type="button" class="lv-edit" data-open="${esc(p.id)}" data-tip="${a.menge === null ? 'Leistungsstand erfassen' : 'Leistungsstand bearbeiten'}" aria-label="${esc(label)}">${icon(a.menge === null ? 'clipboard-plus' : 'pencil')}</button>${p.art === 'nachtrag' && !p.gesperrt ? `<button type="button" class="lv-edit lv-edit-pos" data-nt-edit="${esc(p.id)}" data-tip="Position ändern oder löschen" aria-label="${esc(`Nachtragsposition ändern: ${p.kennung} ${p.kurztext}`)}">${icon('sliders')}</button>` : ''}</td></tr>`;
    }
    function rowsFor(parentId, depth) {
        return children(parentId).map(k => {
            if (k.typ === 'vorbemerkung' || k.typ === 'hinweistext') {
                const text = k.langtext ? `${k.kurztext}: ${k.langtext}` : k.kurztext;
                return `<tr class="lv-note"><td></td><td colspan="7"><span class="sr-only">${k.typ === 'vorbemerkung' ? 'Vorbemerkung' : 'Hinweis'}: </span>${esc(text)}</td></tr>`;
            }
            if (k.typ === 'bereich' || k.typ === 'abschnitt') {
                const below = descendants(k).filter(p => p.typ === 'position').map(vertragPos);
                if (filter !== 'alle' && !below.some(matches))
                    return '';
                return `${groupRow(k.id, `l${k.typ === 'bereich' ? 1 : 2}`, k.oz, k.kurztext, below)}${collapsed.has(k.id) ? '' : rowsFor(k.id, depth + 1)}`;
            }
            if (k.typ === 'position') {
                const p = vertragPos(k);
                return matches(p) ? posRow(p) : '';
            }
            return '';
        }).join('');
    }
    function bestandRows() {
        const vertrag = (bestand?.knoten ?? []).filter(k => k.typ === 'position').map(vertragPos);
        const out = [];
        if (filter === 'alle' || vertrag.some(matches))
            out.push(`${groupRow('vertrag', 'l0', '', 'Ursprünglicher Vertrag', vertrag)}${collapsed.has('vertrag') ? '' : rowsFor(children(null)[0]?.id ?? null, 0)}`);
        if (nachtragOk())
            for (const g of (0, nachtrag_ts_1.gruppiereNachtraege)(nachtraege)) {
                const below = g.positionen.map(nachtragPos);
                if (filter !== 'alle' && !below.some(matches))
                    continue;
                const id = `nachtrag-${g.nachtragNr}`;
                out.push(`${groupRow(id, 'l0 nt', '', `Nachtrag ${g.nachtragNr}`, below, ` data-nachtrag="${g.nachtragNr}"`)}${collapsed.has(id) ? '' : `${below.filter(matches).map(posRow).join('')}${nachtragAktionen(g.nachtragNr, g.positionen)}`}`);
            }
        return out.join('');
    }
    function nachtragAktionen(nr, positionen) {
        if (positionen.some(p => p.status === 'VERSENDET')) {
            const p = positionen[0];
            const back = armedKey === `reopen-${nr}`;
            return `<tr class="lv-nt-bar" data-nt-bar="${nr}"><td></td><td colspan="7"><span class="lv-nt-actions-row"><span class="lv-nt-sent"><span class="lv-chip ok">Versendet</span> <small>markiert am ${day(p.versendetAm ?? '')} von ${esc(p.versendetDurch ?? '')}; die Positionen ändern sich nicht mehr</small></span><button type="button" class="lv-btn${back ? ' armed' : ''}" data-nt-reopen="${nr}" title="Nur wenn der Nachtrag irrtümlich als versendet markiert wurde; Freigabe der Geschäftsführung">${icon('undo')}${back ? 'Wirklich zurücknehmen? Nochmal klicken' : 'Versand zurücknehmen'}</button></span></td></tr>`;
        }
        const z = positionen.find(p => p.versandZurueckAm);
        const zurueck = z ? `<span class="lv-nt-sent"><small>Versand zurückgenommen am ${day(z.versandZurueckAm ?? '')} von ${esc(z.versandZurueckDurch ?? '')}</small></span>` : '';
        const sendKey = `send-${nr}`, armed = armedKey === sendKey;
        return `<tr class="lv-nt-bar" data-nt-bar="${nr}"><td></td><td colspan="7"><span class="lv-nt-actions-row">${zurueck}<button type="button" class="lv-btn" data-nt-renum="${nr}" title="Schließt Lücken in den Positionsnummern; die Reihenfolge bleibt">${icon('list-ordered')}Neu nummerieren</button><button type="button" class="lv-btn${armed ? ' armed' : ''}" data-nt-send="${nr}" title="Markiert den Nachtrag als an den Auftraggeber gesendet; es wird nichts gesendet">${icon('mail-check')}${armed ? 'Wirklich als versendet markieren? Nochmal klicken' : 'Als versendet markieren'}</button></span></td></tr>`;
    }
    function nachtragHtml() {
        if (!bestand || !nachtragOk())
            return '';
        const n = (0, nachtrag_ts_1.gruppiereNachtraege)(nachtraege).length;
        return `<section class="lv-nachtrag" aria-label="Nachtragsposition anlegen"><div class="lv-nt-actions"><button type="button" class="lv-btn" data-nt-example title="Fügt eine erfundene Position in den letzten Nachtrag ein">Beispiel einfügen</button><button type="button" class="lv-primary" data-nt-add>Nachtragsposition hinzufügen</button></div>
      <p class="lv-nt-hint">${n === 0 ? 'Noch kein Nachtrag. Die erste Position legt Nachtrag 1 an. ' : 'Nachträge stehen als eigene Gruppen im Bestand, jede Position wie eine Vertragsposition, je Nachtrag mit 1 beginnend. '}Solange ein Nachtrag nicht als versendet markiert ist, lassen sich seine Positionen ändern, in einen anderen Nachtrag verschieben, löschen und neu nummerieren; danach ändern sie sich nicht mehr. Ein irrtümlicher Versand lässt sich zurücknehmen. Versenden und Zurücknehmen nur mit Freigabe der Geschäftsführung (in diesem Beispiel nicht geprüft). Die Markierung sendet nichts, ein Nachtrag löst nichts aus: keine Rechnung, keine Meldung. Der ursprüngliche Vertrag bleibt unverändert.</p></section>`;
    }
    function nachtragPanelHtml() {
        if (!nPanel)
            return '';
        const alle = (0, nachtrag_ts_1.gruppiereNachtraege)(nachtraege);
        const groups = alle.filter(g => !(0, nachtrag_ts_1.istVersendet)(nachtraege, g.nachtragNr));
        const next = (alle.at(-1)?.nachtragNr ?? 0) + 1;
        const edit = nEdit === null ? null : nachtraege.find(p => p.id === nEdit) ?? null;
        const units = [...new Set(positions().map(p => p.einheit))];
        const opt = (v, t) => `<option value="${esc(v)}"${nDraft.gruppe === v ? ' selected' : ''}>${esc(t)}</option>`;
        return `<div class="lv-panel-wrap"><div class="lv-scrim" data-nt-close="1"></div><aside class="lv-panel${panelEnter ? ' enter' : ''}" role="dialog" aria-modal="true" aria-labelledby="lv-nt-ptitle" id="lv-nt-panel">
      <div class="lv-phead"><h2 id="lv-nt-ptitle">${edit ? 'Nachtragsposition ändern' : 'Nachtragsposition hinzufügen'}</h2><button type="button" class="lv-btn lv-closebtn" data-nt-close="1">${icon('x')}Schließen</button></div>
      ${nConfirmDiscard ? '<div class="lv-confirm" role="alert"><span>Die Eingaben gehen verloren. Verwerfen?</span><button type="button" class="lv-primary" data-nt-discard="yes">Verwerfen</button><button type="button" class="lv-btn" data-nt-discard="no">Weiter bearbeiten</button></div>' : ''}
      <p class="lv-note-p">${edit ? `Nachtrag ${edit.nachtragNr}, Position ${edit.positionNr}: Die Position bleibt ein Entwurf, bis der Nachtrag als versendet markiert wird. Die Nummer bleibt beim Ändern; beim Verschieben bekommt die Position die nächste Nummer im Ziel.` : `Die Position bleibt ein Entwurf und gehört zur Kommission ${esc(kommission)}.`} Sie ändert den ursprünglichen Vertrag nicht und löst nichts aus.</p>
      <form id="lv-nt-form" novalidate>
        <label>${edit ? 'In welchem Nachtrag' : 'Zu welchem Nachtrag'}<select id="lv-nt-gruppe">${groups.map(g => opt(String(g.nachtragNr), `Nachtrag ${g.nachtragNr}`)).join('')}${opt('neu', `Neuer Nachtrag (Nachtrag ${next})`)}</select></label>
        <label>Kurztext<input type="text" id="lv-nt-kurztext" value="${esc(nDraft.kurztext)}" autocomplete="off" required></label>
        <label>Langtext<textarea id="lv-nt-langtext" rows="4">${esc(nDraft.langtext)}</textarea><small>Die Beschreibung der Leistung. Kann leer bleiben.</small></label>
        <label>Einheit<input type="text" id="lv-nt-einheit" list="lv-nt-einheiten" value="${esc(nDraft.einheit)}" autocomplete="off" required><datalist id="lv-nt-einheiten">${units.map(u => `<option value="${esc(u)}">`).join('')}</datalist></label>
        <label>Menge (Angebot)<input type="text" inputmode="decimal" id="lv-nt-menge" value="${esc(nDraft.menge)}" autocomplete="off" required><small>Die angebotene Menge in der Einheit oben.</small></label>
        <label>Einzelpreis (EP) in Euro<input type="text" inputmode="decimal" id="lv-nt-ep" value="${esc(nDraft.ep)}" autocomplete="off"><small>Optional. Der Gesamtpreis wird aus Menge und EP berechnet.</small></label>
        ${edit ? '' : `<label>Angelegt durch<input type="text" id="lv-nt-durch" value="${esc(nDraft.durch)}" autocomplete="off" required></label>`}
        ${nFormError ? `<p class="lv-error" role="alert">${esc(nFormError)}</p>` : ''}
        <div class="lv-pbtn"><button type="submit" class="lv-primary">${edit ? 'Änderungen speichern' : 'Position speichern'}</button><button type="button" class="lv-btn" data-nt-close="1">Abbrechen</button></div>
      </form>
      ${edit ? (hatLeistungsstand(edit.id)
            ? '<p class="lv-note-p">Diese Position hat einen Leistungsstand und wird deshalb nicht gelöscht. Ändern und Verschieben sind möglich; der Leistungsstand bleibt an der Position.</p>'
            : `<div class="lv-pbtn"><button type="button" class="lv-link danger${armedKey === 'del' ? ' armed' : ''}" data-nt-del="1">${armedKey === 'del' ? 'Wirklich löschen? Nochmal klicken' : 'Position löschen'}</button></div>`) : ''}
    </aside></div>`;
    }
    const nIsDirty = () => Object.keys(nDraft).some(k => nDraft[k] !== nInitial[k]);
    function nRequestClose() {
        if (nIsDirty() && !nConfirmDiscard) {
            nConfirmDiscard = true;
            focusSel = '[data-nt-discard="no"]';
            render();
            return;
        }
        nClose();
    }
    function nClose() { nPanel = false; nEdit = null; disarm(); nConfirmDiscard = false; nFormError = ''; focusSel = returnFocus; render(); }
    const focusInside = () => { const a = root.getRootNode().activeElement; return a !== null && root.contains(a); };
    const armedSelector = (key) => (key === 'del' ? '[data-nt-del]' : key.startsWith('send-') ? `[data-nt-send="${key.slice(5)}"]` : key.startsWith('reopen-') ? `[data-nt-reopen="${key.slice(7)}"]` : '[data-reset]');
    function disarm() { if (armedTimer)
        window.clearTimeout(armedTimer); armedTimer = 0; armedKey = ''; }
    function arm(key, frage) {
        if (armedKey === key) {
            disarm();
            return true;
        }
        disarm();
        armedKey = key;
        armedTimer = window.setTimeout(() => {
            armedTimer = 0;
            armedKey = '';
            if (focusInside())
                focusSel = armedSelector(key);
            announce('Bestätigung abgelaufen, es wurde nichts geändert.');
            render();
        }, 6000);
        announce(`${frage} Zum Bestätigen nochmal klicken, sonst läuft die Frage nach einigen Sekunden ab.`);
        return false;
    }
    async function nachtragAendern(a, ok, fokus) {
        if (!repo || !nachtragOk())
            return false;
        try {
            nachtraege = await (0, use_cases_ts_1.aendereNachtrag)(repo, kommission, a);
            saved = ok;
            announce(saved);
            focusSel = fokus;
            render();
            return true;
        }
        catch (err) {
            const msg = err instanceof nachtrag_ts_1.NachtragError ? err.fehler.join('; ') : `Nicht möglich: ${err.message}`;
            if (nPanel) {
                nFormError = msg;
                focusSel = '#lv-nt-kurztext';
            }
            else {
                saved = msg;
                announce(msg);
                focusSel = fokus;
            }
            render();
            return false;
        }
    }
    function persistNote() {
        if (persistent === null)
            return '';
        return persistent
            ? '<p class="lv-foot">Der Stand dieses Beispiels wird nur in diesem Browser auf diesem Gerät gemerkt, es wird nichts gesendet. Bitte nur erfundene Daten eingeben.</p>'
            : '<p class="lv-foot">Der Browser-Speicher ist nicht verfügbar: nach dem Neuladen der Seite ist alles weg. Bitte nur erfundene Daten eingeben.</p>';
    }
    function disarmReset() { if (resetArmed)
        window.clearTimeout(resetArmed); resetArmed = 0; }
    function descendants(k) { return children(k.id).flatMap(c => [c, ...descendants(c)]); }
    const pluralize = (n, one, many) => `${n} ${n === 1 ? one : many}`;
    function panelHtml() {
        if (!panel)
            return '';
        const pos = find(panel.positionId);
        if (!pos)
            return '';
        const a = info(pos);
        const history = [...(bestand.eintraege.filter(e => e.positionId === pos.id))].sort((x, y) => (x.stichtag === y.stichtag ? y.erfasstAm.localeCompare(x.erfasstAm) : y.stichtag.localeCompare(x.stichtag)));
        const effective = new Set((0, leistungsstand_ts_1.wirksameEintraege)(bestand.eintraege, pos.id).map(e => e.id));
        const current = (0, leistungsstand_ts_1.aktuellerLeistungsstand)(bestand.eintraege, pos.id);
        const byId = new Map(bestand.eintraege.map(e => [e.id, e]));
        const checks = currentChecks(pos);
        const hist = history.length === 0 ? '<p class="lv-note-p">Noch kein Eintrag. Der erste Eintrag legt den Verlauf an.</p>' : `<ol class="lv-hist">${history.map(e => {
            const superseded = !effective.has(e.id);
            const by = history.find(x => x.korrigiertEintragId === e.id);
            return `<li class="${superseded ? 'old' : ''}"><div><strong>${num(e.menge)} ${esc(pos.einheit)}</strong> <span>Stichtag ${day(e.stichtag)}</span>
        ${current?.id === e.id ? '<span class="lv-chip ok">aktuell</span>' : ''}${superseded ? `<span class="lv-chip">korrigiert${by ? ` durch den Eintrag vom ${day(by.erfasstAm)}` : ''}</span>` : ''}${e.korrigiertEintragId ? `<span class="lv-chip">Korrektur${byId.get(e.korrigiertEintragId) ? ` zu ${num(byId.get(e.korrigiertEintragId).menge)}` : ''}</span>` : ''}</div>
        <small>${esc(e.erfasstDurch)}, ${day(e.erfasstAm)} · ${esc(e.quelle || 'ohne Quelle')}${e.bemerkung ? ` · ${esc(e.bemerkung)}` : ''}</small>
        ${superseded ? '' : `<button type="button" class="lv-link" data-correct="${esc(e.id)}">Korrigieren</button>`}</li>`;
        }).join('')}</ol>`;
        return `<div class="lv-panel-wrap"><div class="lv-scrim" data-close="1"></div><aside class="lv-panel${panelEnter ? ' enter' : ''}" role="dialog" aria-modal="true" aria-labelledby="lv-ptitle" id="lv-panel">
      <div class="lv-phead"><h2 id="lv-ptitle">${panel.korrigiert ? 'Eintrag korrigieren' : a.menge === null ? 'Leistungsstand erfassen' : 'Leistungsstand bearbeiten'}</h2><button type="button" class="lv-btn lv-closebtn" data-close="1">${icon('x')}Schließen</button></div>
      ${confirmDiscard ? '<div class="lv-confirm" role="alert"><span>Die Eingaben gehen verloren. Verwerfen?</span><button type="button" class="lv-primary" data-discard="yes">Verwerfen</button><button type="button" class="lv-btn" data-discard="no">Weiter bearbeiten</button></div>' : ''}
      <p class="lv-pos-title"><span class="lv-oz">${esc(pos.kennung)}</span> ${esc(pos.kurztext)}</p>
      <dl class="lv-facts"><div><dt>${pos.art === 'vertrag' ? 'Vertragsmenge' : 'Angebotsmenge'}</dt><dd>${num(pos.menge)} ${esc(pos.einheit)}</dd></div>
        <div><dt>Aktuell</dt><dd>${a.menge === null ? 'nicht erfasst' : `${num(a.menge)} ${esc(pos.einheit)} (${day(a.stichtag)})`}</dd></div>
        ${pos.ep === null ? '' : `<div><dt>EP</dt><dd>${eur(pos.ep)}</dd></div><div><dt>GP</dt><dd>${eur((0, positions_kern_ts_1.gesamtpreis)(pos.menge, pos.ep))}</dd></div>`}
        ${pos.langtext ? `<div class="lv-facts-wide"><dt>Langtext</dt><dd>${esc(pos.langtext)}</dd></div>` : ''}</dl>
      ${panel.korrigiert ? `<p class="lv-note-p">Der Eintrag vom ${day(panel.korrigiert.stichtag)} (${num(panel.korrigiert.menge)} ${esc(pos.einheit)}) bleibt im Verlauf sichtbar. Die Korrektur ersetzt ihn nur als aktuellen Wert.</p>` : ''}
      <form id="lv-form" novalidate>
        <label>Stichtag<input type="date" id="lv-stichtag" value="${esc(draft.stichtag)}" required></label>
        <label>Menge ausgeführt, kumuliert (${esc(pos.einheit)})<input type="text" inputmode="decimal" id="lv-menge" value="${esc(draft.menge)}" autocomplete="off" required aria-describedby="lv-checks">
          <small>Bis zum Stichtag insgesamt ausgeführt, in ${esc(pos.einheit)}. Keine Prozentzahl.</small></label>
        <label>Quelle<input type="text" id="lv-quelle" list="lv-quellen" value="${esc(draft.quelle)}" autocomplete="off"><datalist id="lv-quellen"><option value="Baustellenrundgang"><option value="Aufmaß"><option value="Vorarbeiter"></datalist></label>
        <label>Erfasst durch<input type="text" id="lv-durch" value="${esc(draft.erfasstDurch)}" autocomplete="off" required></label>
        <label>Bemerkung<textarea id="lv-bem" rows="2">${esc(draft.bemerkung)}</textarea></label>
        <div id="lv-checks" class="lv-checks" aria-live="polite">${checks}</div>
        ${formError ? `<p class="lv-error" role="alert">${esc(formError)}</p>` : ''}
        <div class="lv-pbtn"><button type="submit" class="lv-primary">${panel.korrigiert ? 'Korrektur speichern' : 'Eintrag speichern'}</button><button type="button" class="lv-btn" data-close="1">Abbrechen</button></div>
      </form>
      <h3>Verlauf</h3>${hist}
      <p class="lv-note-p">Einträge werden nur ergänzt, nie überschrieben. Ein Leistungsstand löst nichts aus: keine Rechnung, keinen Nachtrag. Er hängt nicht vom Status der Position ab.</p>
    </aside></div>`;
    }
    function currentChecks(pos) {
        if (!panel || !bestand)
            return '';
        const menge = parseMenge(draft.menge);
        if (draft.menge.trim() === '')
            return '';
        if (Number.isNaN(menge))
            return '<p class="lv-error">Menge: bitte eine Zahl eingeben, z. B. 12,5.</p>';
        const { fehler, warnungen } = (0, leistungsstand_ts_1.pruefeEintrag)({ id: pos.id, einheit: pos.einheit, vertragsmenge: pos.menge }, entwurf(pos.id, menge), bestand.eintraege, heute);
        return [...fehler.map(f => `<p class="lv-error">${esc(f)}.</p>`), ...warnungen.map(w => `<p class="lv-warn">Hinweis: ${esc(w.message)}. Das Speichern ist trotzdem möglich.</p>`)].join('');
    }
    const entwurf = (positionId, menge) => ({
        positionId, stichtag: draft.stichtag, menge, erfasstDurch: draft.erfasstDurch, erfasstAm: new Date().toISOString(), quelle: draft.quelle.trim(), bemerkung: draft.bemerkung.trim(),
        korrigiertEintragId: panel?.korrigiert?.id ?? null,
    });
    function render() {
        if (destroyed)
            return;
        root.classList.toggle('kompakt', kompakt);
        const total = positions().length;
        const mit = bestand ? positions().filter(p => info(p).menge !== null).length : 0;
        const imp = bestand?.imports.find(i => i.id === bestand.aktuellerImportId);
        const chip = (f, label, n) => `<button type="button" class="lv-seg" data-filter="${f}" aria-pressed="${filter === f}">${label} <span class="lv-count">${n}</span></button>`;
        root.innerHTML = `${options.heading ? `<h1>Projekt Planungs- und Leistungsbestand</h1>` : ''}
      <p class="lv-lead">${esc(projekt)}. ${options.heading ? 'Das Original-LV bleibt unverändert; neben jeder Position steht, wie viel davon ausgeführt ist. ' : ''}Beispiel mit erfundenen Daten.</p>
      ${loadError ? `<p class="lv-error" role="alert">${esc(loadError)}</p>` : ''}
      ${bestand ? `<div class="lv-bar-tools"><div class="lv-segs" role="group" aria-label="Positionen filtern">${chip('alle', 'Alle', total)}${chip('mit', 'Mit Leistungsstand', mit)}${chip('ohne', 'Ohne', total - mit)}</div>
        ${kompakt && saved ? `<p class="lv-saved" role="status">${esc(saved)}</p>` : ''}<div class="lv-all"><button type="button" class="lv-btn" data-all="open">${icon('unfold')}Alles aufklappen</button><button type="button" class="lv-btn" data-all="close">${icon('fold')}Alles zuklappen</button>${persistent !== null && persistent ? `<button type="button" class="lv-btn${resetArmed ? ' armed' : ''}" data-reset="1">${icon('reset')}${resetArmed ? 'Wirklich zurücksetzen? Nochmal klicken' : 'Beispiel zurücksetzen'}</button>` : ''}</div></div>
      ${saved && !kompakt ? `<p class="lv-saved" role="status">${esc(saved)}</p>` : ''}
      <div class="lv-layout"><div class="lv-scroll"><table class="lv-table"><caption class="sr-only">Projekt Planungs- und Leistungsbestand: ursprünglicher Vertrag und Nachträge mit Menge, Einzelpreis, Gesamtpreis und ausgeführter Menge je Position</caption>
        <thead><tr><th scope="col">OZ / Pos.</th><th scope="col">Leistung</th><th scope="col">Menge</th><th scope="col">EP</th><th scope="col">GP</th><th scope="col"><span class="lv-long">Leistungsstand</span><span class="lv-short" aria-hidden="true">Stand</span><span class="sr-only lv-sr-narrow">Leistungsstand</span></th><th scope="col">Anteil</th><th scope="col"><span class="sr-only">Aktion</span></th></tr></thead>
        <tbody>${bestandRows() || '<tr><td colspan="8" class="lv-empty">Keine Position entspricht dem Filter.</td></tr>'}</tbody></table></div></div>
      ${nachtragHtml()}
      <p class="lv-legend" aria-hidden="true"><span>${icon('clipboard-plus')} Leistungsstand erfassen</span><span>${icon('pencil')} Leistungsstand bearbeiten</span><span>${icon('sliders')} Nachtragsposition ändern oder löschen</span></p>
      <p class="lv-foot">Quelle: ${esc(imp?.quelleDatei ?? '')}, ${imp ? `${imp.anzahlKnoten} Gliederungselemente, ${imp.anzahlPositionen} Positionen` : ''}. Erster Schnitt: Projekt Planungs- und Leistungsbestand (PLS) aus ursprünglichem Vertrag und Nachträgen, Leistungsstand als Menge. Kein Aufmaß, keine Abrechnung; alle Preise sind erfunden.</p>${persistNote()}${panelHtml()}${nachtragPanelHtml()}` : ''}`;
        root.append(live);
        markiereGeschlossene();
        for (const c of Array.from(root.children))
            c.inert = Boolean(panel || nPanel) && !c.classList.contains('lv-panel-wrap') && c !== live;
        panelEnter = false;
        if (focusSel) {
            root.querySelector(focusSel)?.focus();
            focusSel = '';
        }
    }
    const waehle = (t) => {
        const id = t?.closest?.('tr.lv-pos')?.dataset.pos;
        if (kompakt && id)
            options.onAuswahl?.(id);
    };
    const onFocusIn = (e) => waehle(e.target);
    const onPointerOver = (e) => {
        const td = e.target?.closest?.('td.lv-text');
        if (!td)
            return;
        if (kompakt && td.scrollWidth > td.clientWidth)
            td.title = td.querySelector('.lv-name')?.textContent ?? '';
        else
            td.removeAttribute('title');
    };
    const onClick = async (e) => {
        const t = e.target;
        waehle(t);
        const ntEdit = t.closest('[data-nt-edit]');
        if (ntEdit) {
            const p = nachtraege.find(x => x.id === ntEdit.dataset.ntEdit);
            if (!p || p.status === 'VERSENDET')
                return;
            nEdit = p.id;
            disarm();
            nDraft = { gruppe: String(p.nachtragNr), kurztext: p.kurztext, langtext: p.langtext, einheit: p.einheit, menge: String(p.angebotsmenge).replace('.', ','), ep: p.ep === null || p.ep === undefined ? '' : String(p.ep).replace('.', ','), durch: defaultAuthor };
            nInitial = { ...nDraft };
            nConfirmDiscard = false;
            nFormError = '';
            panelEnter = true;
            saved = '';
            nPanel = true;
            returnFocus = `[data-nt-edit="${p.id}"]`;
            focusSel = '#lv-nt-kurztext';
            render();
            announce(`Fenster geöffnet: Nachtrag ${p.nachtragNr}, Position ${p.positionNr} ändern`);
            return;
        }
        const ntDel = t.closest('[data-nt-del]');
        if (ntDel && nEdit) {
            const p = nachtraege.find(x => x.id === nEdit);
            if (!p)
                return;
            if (!arm('del', 'Position löschen?')) {
                focusSel = '[data-nt-del]';
                render();
                return;
            }
            const done = await nachtragAendern({ art: 'entfernen', id: p.id }, `Nachtrag ${p.nachtragNr}, Position ${p.positionNr} gelöscht. Die übrigen Positionen behalten ihre Nummern; „Neu nummerieren“ schließt die Lücke.`, '[data-nt-add]');
            if (done) {
                nPanel = false;
                nEdit = null;
                nConfirmDiscard = false;
                nFormError = '';
                render();
            }
            return;
        }
        const ntRenum = t.closest('[data-nt-renum]');
        if (ntRenum) {
            const nr = Number(ntRenum.dataset.ntRenum);
            await nachtragAendern({ art: 'neu-nummerieren', nachtragNr: nr }, `Nachtrag ${nr} neu nummeriert: 1 bis ${nachtraege.filter(p => p.nachtragNr === nr).length}.`, `[data-nt-renum="${nr}"]`);
            return;
        }
        const ntSend = t.closest('[data-nt-send]');
        if (ntSend) {
            const nr = Number(ntSend.dataset.ntSend);
            if (!arm(`send-${nr}`, `Nachtrag ${nr} als versendet markieren?`)) {
                focusSel = `[data-nt-send="${nr}"]`;
                render();
                return;
            }
            await nachtragAendern({ art: 'versenden', nachtragNr: nr, durch: FREIGABE_DURCH, am: new Date().toISOString() }, `Nachtrag ${nr} als versendet markiert. Es wurde nichts gesendet; die Positionen ändern sich nicht mehr.`, '[data-nt-add]');
            return;
        }
        const ntReopen = t.closest('[data-nt-reopen]');
        if (ntReopen) {
            const nr = Number(ntReopen.dataset.ntReopen);
            if (!arm(`reopen-${nr}`, `Versand von Nachtrag ${nr} zurücknehmen?`)) {
                focusSel = `[data-nt-reopen="${nr}"]`;
                render();
                return;
            }
            await nachtragAendern({ art: 'versand-zuruecknehmen', nachtragNr: nr, durch: FREIGABE_DURCH, am: new Date().toISOString() }, `Versand von Nachtrag ${nr} zurückgenommen. Die Positionen lassen sich wieder ändern.`, `[data-nt-send="${nr}"]`);
            return;
        }
        if (t.closest('[data-nt-add]')) {
            nEdit = null;
            disarm();
            nDraft = nEmpty();
            nInitial = { ...nDraft };
            nConfirmDiscard = false;
            nFormError = '';
            panelEnter = true;
            saved = '';
            nPanel = true;
            returnFocus = '[data-nt-add]';
            focusSel = '#lv-nt-kurztext';
            render();
            announce('Fenster geöffnet: Nachtragsposition hinzufügen');
            return;
        }
        if (t.closest('[data-nt-example]')) {
            if (!repo || !nachtragOk())
                return;
            try {
                const letzte = letzterOffener() ?? undefined;
                const p = await (0, use_cases_ts_1.legeNachtragspositionAn)(repo, { kommission, nachtrag: letzte ?? 'neu', ...(0, demo_lv_ts_1.nachtragBeispiel)(nachtraege.length), angelegtDurch: defaultAuthor, angelegtAm: new Date().toISOString() });
                nachtraege = await repo.ladeNachtragspositionen(kommission);
                saved = `Beispielposition eingefügt: Nachtrag ${p.nachtragNr}, Position ${p.positionNr}.`;
            }
            catch (err) {
                saved = `Beispiel einfügen nicht möglich: ${err.message}`;
            }
            announce(saved);
            focusSel = '[data-nt-example]';
            render();
            return;
        }
        const nDiscard = t.closest('[data-nt-discard]');
        if (nDiscard) {
            if (nDiscard.dataset.ntDiscard === 'yes')
                nClose();
            else {
                nConfirmDiscard = false;
                focusSel = '#lv-nt-kurztext';
                render();
            }
            return;
        }
        if (t.closest('[data-nt-close]')) {
            nRequestClose();
            return;
        }
        const toggle = t.closest('[data-toggle]');
        if (toggle) {
            const id = toggle.dataset.toggle;
            collapsed.has(id) ? collapsed.delete(id) : collapsed.add(id);
            focusSel = `[data-toggle="${id}"]`;
            render();
            return;
        }
        const all = t.closest('[data-all]');
        if (all) {
            collapsed.clear();
            if (all.dataset.all === 'close') {
                for (const k of bestand?.knoten ?? [])
                    if (k.typ === 'bereich' || k.typ === 'abschnitt')
                        collapsed.add(k.id);
                for (const g of (0, nachtrag_ts_1.gruppiereNachtraege)(nachtraege))
                    collapsed.add(`nachtrag-${g.nachtragNr}`);
            }
            render();
            return;
        }
        if (t.closest('[data-reset]')) {
            if (!resetArmed) {
                resetArmed = window.setTimeout(() => { resetArmed = 0; if (focusInside())
                    focusSel = '[data-reset]'; announce('Zurücksetzen abgebrochen, es wurde nichts geändert.'); render(); }, 6000);
                announce('Beispiel zurücksetzen? Zum Bestätigen nochmal klicken, sonst läuft die Frage nach einigen Sekunden ab.');
                focusSel = '[data-reset]';
                render();
                return;
            }
            disarmReset();
            (0, stored_lv_repository_ts_1.resetStoredLv)(kommission, (0, stored_lv_repository_ts_1.browserLvStore)());
            const fresh = await (0, demo_lv_ts_1.createStoredDemoLvRepository)();
            repo = fresh;
            persistent = fresh.persistent;
            bestand = await fresh.ladeBestand(kommission);
            nachtraege = await fresh.ladeNachtragspositionen(kommission);
            nPanel = false;
            nEdit = null;
            disarm();
            nConfirmDiscard = false;
            panel = null;
            confirmDiscard = false;
            filter = 'alle';
            collapsed.clear();
            saved = 'Beispiel zurückgesetzt.';
            announce(saved);
            focusSel = '[data-reset]';
            render();
            return;
        }
        const f = t.closest('[data-filter]');
        if (f) {
            filter = f.dataset.filter;
            focusSel = `[data-filter="${filter}"]`;
            render();
            return;
        }
        const open = t.closest('[data-open]');
        if (open) {
            const pos = find(open.dataset.open);
            const cur = (0, leistungsstand_ts_1.aktuellerLeistungsstand)(bestand.eintraege, pos.id);
            panel = { positionId: pos.id, korrigiert: null };
            draft = { stichtag: heute, menge: cur ? String(cur.menge).replace('.', ',') : '', quelle: '', erfasstDurch: author(), bemerkung: '' };
            initial = { ...draft };
            confirmDiscard = false;
            panelEnter = true;
            formError = '';
            saved = '';
            returnFocus = `[data-open="${pos.id}"]`;
            focusSel = '#lv-menge';
            render();
            announce(`Fenster geöffnet: ${pos.kennung}`);
            return;
        }
        const corr = t.closest('[data-correct]');
        if (corr && panel) {
            const old = bestand.eintraege.find(x => x.id === corr.dataset.correct);
            panel = { positionId: panel.positionId, korrigiert: old };
            draft = { stichtag: old.stichtag, menge: String(old.menge).replace('.', ','), quelle: old.quelle, erfasstDurch: author(), bemerkung: '' };
            initial = { ...draft };
            confirmDiscard = false;
            formError = '';
            focusSel = '#lv-menge';
            render();
            return;
        }
        const discard = t.closest('[data-discard]');
        if (discard) {
            if (discard.dataset.discard === 'yes')
                closePanel();
            else {
                confirmDiscard = false;
                focusSel = '#lv-menge';
                render();
            }
            return;
        }
        if (t.closest('[data-close]')) {
            requestClose();
            return;
        }
    };
    const isDirty = () => Object.keys(draft).some(k => draft[k] !== initial[k]);
    function requestClose() {
        if (isDirty() && !confirmDiscard) {
            confirmDiscard = true;
            focusSel = '[data-discard="no"]';
            render();
            return;
        }
        closePanel();
    }
    function closePanel() { panel = null; confirmDiscard = false; formError = ''; focusSel = returnFocus; render(); }
    const onInput = (e) => {
        if (nPanel) {
            const t = e.target;
            const nmap = { 'lv-nt-gruppe': 'gruppe', 'lv-nt-kurztext': 'kurztext', 'lv-nt-langtext': 'langtext', 'lv-nt-einheit': 'einheit', 'lv-nt-menge': 'menge', 'lv-nt-ep': 'ep', 'lv-nt-durch': 'durch' };
            const nkey = nmap[t.id];
            if (nkey) {
                nDraft[nkey] = t.value;
                nFormError = '';
                nConfirmDiscard = false;
            }
            return;
        }
        if (!panel)
            return;
        const t = e.target;
        const map = { 'lv-stichtag': 'stichtag', 'lv-menge': 'menge', 'lv-quelle': 'quelle', 'lv-durch': 'erfasstDurch', 'lv-bem': 'bemerkung' };
        const key = map[t.id];
        if (!key)
            return;
        draft[key] = t.value;
        formError = '';
        confirmDiscard = false;
        const pos = find(panel.positionId);
        if (pos) {
            const box = root.querySelector('#lv-checks');
            if (box)
                box.innerHTML = currentChecks(pos);
        }
    };
    const onNachtragSubmit = async (e) => {
        if (!nPanel || !repo || !nachtragOk())
            return;
        e.preventDefault();
        const menge = parseNtMenge(nDraft.menge);
        if (Number.isNaN(menge)) {
            nFormError = 'Bitte eine Menge als Zahl eingeben, z. B. 12,5.';
            focusSel = '#lv-nt-menge';
            render();
            return;
        }
        const ep = nDraft.ep.trim() === '' ? null : parseNtMenge(nDraft.ep);
        if (ep !== null && Number.isNaN(ep)) {
            nFormError = 'Bitte den Einzelpreis als Zahl eingeben, z. B. 42,50, oder leer lassen.';
            focusSel = '#lv-nt-ep';
            render();
            return;
        }
        if (nEdit) {
            const p = nachtraege.find(x => x.id === nEdit);
            if (!p)
                return;
            const ziel = nDraft.gruppe === 'neu' ? 'neu' : Number(nDraft.gruppe);
            const verschoben = ziel !== p.nachtragNr;
            const fokus = `[data-nt-edit="${p.id}"]`;
            const ok = await nachtragAendern({ art: 'bearbeiten', id: p.id, felder: { kurztext: nDraft.kurztext, langtext: nDraft.langtext, einheit: nDraft.einheit, angebotsmenge: menge, ep }, ziel }, verschoben ? 'Nachtragsposition geändert und verschoben.' : `Nachtrag ${p.nachtragNr}, Position ${p.positionNr} geändert.`, verschoben ? '[data-nt-add]' : fokus);
            if (ok) {
                nPanel = false;
                nEdit = null;
                nConfirmDiscard = false;
                nFormError = '';
                render();
            }
            return;
        }
        try {
            const p = await (0, use_cases_ts_1.legeNachtragspositionAn)(repo, {
                kommission, nachtrag: nDraft.gruppe === 'neu' ? 'neu' : Number(nDraft.gruppe), kurztext: nDraft.kurztext, langtext: nDraft.langtext, einheit: nDraft.einheit,
                angebotsmenge: menge, ep, angelegtDurch: nDraft.durch, angelegtAm: new Date().toISOString(),
            });
            nachtraege = await repo.ladeNachtragspositionen(kommission);
            saved = `Nachtragsposition angelegt: Nachtrag ${p.nachtragNr}, Position ${p.positionNr}.`;
            announce(saved);
            nPanel = false;
            nConfirmDiscard = false;
            nFormError = '';
            focusSel = returnFocus;
            render();
        }
        catch (err) {
            nFormError = err instanceof nachtrag_ts_1.NachtragError ? err.fehler.join('; ') : `Speichern nicht möglich: ${err.message}`;
            focusSel = '#lv-nt-kurztext';
            render();
        }
    };
    const onSubmit = async (e) => {
        if (e.target.id === 'lv-nt-form') {
            await onNachtragSubmit(e);
            return;
        }
        if (e.target.id !== 'lv-form' || !panel || !repo || !bestand)
            return;
        e.preventDefault();
        const pos = find(panel.positionId);
        const menge = parseMenge(draft.menge);
        if (Number.isNaN(menge)) {
            formError = 'Bitte eine Menge als Zahl eingeben, z. B. 12,5.';
            focusSel = '#lv-menge';
            render();
            return;
        }
        try {
            const r = await (0, use_cases_ts_1.erfasseLeistungsstand)(repo, kommission, { id: (0, ids_ts_1.nextId)('ls'), ...entwurf(pos.id, menge) }, heute);
            bestand = await repo.ladeBestand(kommission);
            saved = `Gespeichert: ${num(menge)} ${pos.einheit} für ${pos.kennung}${r.warnungen.length ? ` (${r.warnungen.map(w => w.code === 'ruecklaeufig' ? 'Stand sinkt' : 'Stichtag in der Zukunft').join(', ')})` : ''}.`;
            announce(saved);
            panel = null;
            confirmDiscard = false;
            formError = '';
            focusSel = returnFocus;
            render();
        }
        catch (err) {
            formError = err instanceof leistungsstand_ts_1.LeistungsstandError ? err.fehler.join('; ') : `Speichern nicht möglich: ${err.message}`;
            focusSel = '#lv-menge';
            render();
        }
    };
    const onKey = (e) => {
        if (e.key === 'Escape' && nPanel) {
            e.preventDefault();
            nRequestClose();
        }
        else if (e.key === 'Escape' && panel) {
            e.preventDefault();
            requestClose();
        }
    };
    root.addEventListener('click', onClick);
    root.addEventListener('input', onInput);
    root.addEventListener('submit', onSubmit);
    root.addEventListener('keydown', onKey);
    root.addEventListener('focusin', onFocusIn);
    root.addEventListener('pointerover', onPointerOver);
    root.innerHTML = '<p class="lv-lead">Leistungsverzeichnis wird geladen…</p>';
    void load().then(render);
    function setKompakt(on) {
        if (on === kompakt)
            return;
        kompakt = on;
        if (!on)
            markiert = null;
        root.classList.toggle('kompakt', on);
        if (bestand)
            render();
    }
    function markiere(positionen) {
        const ids = new Set(positionen === null ? [] : typeof positionen === 'string' ? [positionen] : positionen);
        markiert = ids.size ? { positionIds: ids } : null;
        for (const r of Array.from(root.querySelectorAll('tr.lv-pos, tr.lv-group'))) {
            const on = ids.has(r.dataset.pos ?? '');
            r.classList.toggle('markiert', on);
            if (on)
                r.setAttribute('aria-current', 'true');
            else
                r.removeAttribute('aria-current');
        }
        markiereGeschlossene();
    }
    function markiereGeschlossene() {
        const groups = Array.from(root.querySelectorAll('tr.lv-group'));
        for (const g of groups)
            g.classList.remove('enthaelt-markiert');
        if (!bestand || !markiert || 'nachtragNr' in markiert)
            return;
        for (const id of 'positionIds' in markiert ? markiert.positionIds : [markiert.positionId]) {
            if (root.querySelector(`tr.lv-pos[data-pos="${CSS.escape(id)}"]`))
                continue;
            const nt = nachtraege.find(p => p.id === id);
            const kette = nt ? [`nachtrag-${nt.nachtragNr}`] : ['vertrag'];
            for (let k = bestand.knoten.find(x => x.id === id); !nt && k?.parentId; k = bestand.knoten.find(x => x.id === k.parentId))
                kette.push(k.parentId);
            const sichtbar = [...kette.slice(1), kette[0]].map(g => groups.find(r => r.querySelector('[data-toggle]')?.dataset.toggle === g)).find(Boolean);
            sichtbar?.classList.add('enthaelt-markiert');
        }
    }
    function zeige(ziel) {
        if (!bestand)
            return;
        filter = 'alle';
        if ('nachtragNr' in ziel)
            collapsed.delete(`nachtrag-${ziel.nachtragNr}`);
        else {
            const nt = nachtraege.find(p => p.id === ziel.positionId);
            if (nt)
                collapsed.delete(`nachtrag-${nt.nachtragNr}`);
            else {
                collapsed.delete('vertrag');
                for (let k = bestand.knoten.find(x => x.id === ziel.positionId); k?.parentId; k = bestand.knoten.find(x => x.id === k.parentId))
                    collapsed.delete(k.parentId);
            }
        }
        markiert = ziel;
        render();
        const row = root.querySelector('tr.markiert');
        row?.scrollIntoView({ block: 'center' });
        row?.querySelector('button')?.focus({ preventScroll: true });
    }
    return {
        repository: () => repo,
        setKompakt, zeige, markiere,
        destroy() { destroyed = true; disarmReset(); disarm(); root.removeEventListener('focusin', onFocusIn); root.removeEventListener('pointerover', onPointerOver); root.removeEventListener('click', onClick); root.removeEventListener('input', onInput); root.removeEventListener('submit', onSubmit); root.removeEventListener('keydown', onKey); root.innerHTML = ''; },
    };
}

},
"src/core/ids.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nextId = void 0;
const uuid = () => {
    const c = globalThis.crypto;
    if (typeof c?.randomUUID === 'function')
        return c.randomUUID();
    const b = c.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
};
const nextId = (prefix) => `${prefix}-${uuid()}`;
exports.nextId = nextId;

},
"src/lv/leistungsstand.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LeistungsstandError = void 0;
exports.istIsoTag = istIsoTag;
exports.wirksameEintraege = wirksameEintraege;
exports.aktuellerLeistungsstand = aktuellerLeistungsstand;
exports.pruefeEintrag = pruefeEintrag;
exports.haengeEintragAn = haengeEintragAn;
exports.leistungsstandAnzeige = leistungsstandAnzeige;
const zahl = (n) => n.toLocaleString('de-DE', { maximumFractionDigits: 3 });
function mengenPosition(position) {
    if (!('typ' in position))
        return position;
    return position.typ === 'position' && position.position ? { id: position.id, einheit: position.position.einheit, vertragsmenge: position.position.vertragsmenge } : null;
}
class LeistungsstandError extends Error {
    fehler;
    constructor(fehler) { super(`Leistungsstand abgelehnt: ${fehler.join('; ')}`); this.name = 'LeistungsstandError'; this.fehler = fehler; }
}
exports.LeistungsstandError = LeistungsstandError;
function istIsoTag(s) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (!m)
        return false;
    const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
    const date = new Date(Date.UTC(y, mo - 1, d));
    return date.getUTCFullYear() === y && date.getUTCMonth() === mo - 1 && date.getUTCDate() === d;
}
function wirksameEintraege(eintraege, positionId) {
    const own = eintraege.filter(e => e.positionId === positionId);
    const korrigiert = new Set(own.flatMap(e => (e.korrigiertEintragId ? [e.korrigiertEintragId] : [])));
    return own.filter(e => !korrigiert.has(e.id));
}
const compare = (a, b) => (a.stichtag < b.stichtag ? -1 : a.stichtag > b.stichtag ? 1 : a.erfasstAm < b.erfasstAm ? -1 : a.erfasstAm > b.erfasstAm ? 1 : 0);
function aktuellerLeistungsstand(eintraege, positionId) {
    let best = null;
    for (const e of wirksameEintraege(eintraege, positionId))
        if (best === null || compare(e, best) >= 0)
            best = e;
    return best;
}
function pruefeEintrag(knoten, neu, vorhanden, heute) {
    const fehler = [], warnungen = [];
    const position = mengenPosition(knoten);
    if (!position) {
        fehler.push('Ein Leistungsstand gehört nur zu einer Position');
        return { fehler, warnungen };
    }
    if (neu.positionId !== position.id)
        fehler.push('Der Eintrag verweist auf eine andere Position');
    if (!istIsoTag(neu.stichtag))
        fehler.push('Stichtag ist kein gültiges Datum (JJJJ-MM-TT)');
    if (typeof neu.menge !== 'number' || !Number.isFinite(neu.menge) || neu.menge < 0)
        fehler.push('Menge muss eine Zahl von 0 an sein');
    if (neu.erfasstDurch.trim() === '')
        fehler.push('Es fehlt, wer den Stand erfasst hat');
    if (Number.isNaN(Date.parse(neu.erfasstAm)))
        fehler.push('Zeitpunkt der Erfassung ist ungültig');
    if (neu.korrigiertEintragId !== null && !vorhanden.some(e => e.id === neu.korrigiertEintragId && e.positionId === position.id)) {
        fehler.push('Der korrigierte Eintrag gehört nicht zu dieser Position oder ist unbekannt');
    }
    if (fehler.length)
        return { fehler, warnungen };
    const einheit = position.einheit;
    if (istIsoTag(heute) && neu.stichtag > heute)
        warnungen.push({ code: 'stichtag-in-zukunft', message: `Stichtag ${neu.stichtag} liegt nach heute (${heute})` });
    const davor = wirksameEintraege(vorhanden, position.id)
        .filter(e => e.id !== neu.korrigiertEintragId && e.stichtag <= neu.stichtag)
        .sort(compare).at(-1);
    if (davor && neu.menge < davor.menge) {
        warnungen.push({ code: 'ruecklaeufig', message: `Der kumulierte Stand sinkt von ${zahl(davor.menge)} (${davor.stichtag}) auf ${zahl(neu.menge)} ${einheit}` });
    }
    return { fehler, warnungen };
}
function haengeEintragAn(position, vorhanden, eintrag, heute) {
    if (vorhanden.some(e => e.id === eintrag.id))
        throw new LeistungsstandError(['Die Eintrag-ID gibt es schon']);
    const { id: _id, ...entwurf } = eintrag;
    const { fehler, warnungen } = pruefeEintrag(position, entwurf, vorhanden, heute);
    if (fehler.length)
        throw new LeistungsstandError(fehler);
    return { eintraege: [...vorhanden, { ...eintrag }], warnungen };
}
function leistungsstandAnzeige(knoten, eintraege) {
    const position = mengenPosition(knoten);
    if (!position)
        throw new RangeError('Nur eine Position hat einen Leistungsstand');
    const aktuell = aktuellerLeistungsstand(eintraege, position.id);
    const vm = position.vertragsmenge;
    return {
        menge: aktuell?.menge ?? null, stichtag: aktuell?.stichtag ?? null, einheit: position.einheit, vertragsmenge: vm,
        prozent: aktuell && vm > 0 ? (aktuell.menge / vm) * 100 : null,
    };
}

},
"src/lv/use-cases.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importiereLv = importiereLv;
exports.erfasseLeistungsstand = erfasseLeistungsstand;
exports.legeNachtragspositionAn = legeNachtragspositionAn;
exports.aendereNachtrag = aendereNachtrag;
const ids_ts_1 = require("../core/ids.js");
const gaeb_export_import_ts_1 = require("./gaeb-export-import.js");
const reimport_abgleich_ts_1 = require("./reimport-abgleich.js");
const leistungsstand_ts_1 = require("./leistungsstand.js");
const lv_repository_ts_1 = require("./lv-repository.js");
const positions_kern_ts_1 = require("./positions-kern.js");
const nachtrag_ts_1 = require("./nachtrag.js");
const key = (k) => `${k.typ}:${k.oz}`;
async function importiereLv(repo, a) {
    const nein = (grund, issues = [], meldungen = []) => ({ gespeichert: false, grund, issues, meldungen });
    if (!(0, lv_repository_ts_1.istKommission)(a.kommission))
        throw new lv_repository_ts_1.LvRepositoryError('kommission-ungueltig', `"${a.kommission}" ist keine vierstellige KOM-Nr.`);
    const newId = a.newId ?? (() => (0, ids_ts_1.nextId)('lk'));
    const imp = (0, gaeb_export_import_ts_1.importGaebExport)(a.rows, { newId });
    if (imp.issues.some(i => i.severity === 'error'))
        return nein('fehler', imp.issues);
    const bestand = await repo.ladeBestand(a.kommission);
    let knoten = imp.knoten;
    let meldungen = [];
    if (bestand) {
        const aktuell = new Set(bestand.knoten.map(key));
        const alt = [...bestand.knoten, ...bestand.entfallene.filter(k => !aktuell.has(key(k)))];
        const schonEntfallen = new Set(bestand.entfallene.filter(k => !aktuell.has(key(k))).map(key));
        const r = (0, reimport_abgleich_ts_1.gleicheReimportAb)(alt, imp.knoten, { newId, bestaetigteUmnummerierungen: a.bestaetigteUmnummerierungen });
        knoten = r.knoten;
        meldungen = r.meldungen.filter(m => !((m.code === 'position-entfallen' && schonEntfallen.has(`position:${m.oz}`)) ||
            (m.code === 'knoten-entfallen' && (schonEntfallen.has(`bereich:${m.oz}`) || schonEntfallen.has(`abschnitt:${m.oz}`)))));
    }
    if (meldungen.some(m => m.severity === 'error'))
        return nein('fehler', imp.issues, meldungen);
    if ((imp.issues.length > 0 || meldungen.length > 0) && !a.warnungenAkzeptiert)
        return nein('warnungen', imp.issues, meldungen);
    const meta = {
        id: (a.newImportId ?? (() => (0, ids_ts_1.nextId)('li')))(), kommission: a.kommission, quelleDatei: a.quelleDatei, sha256: a.sha256, importiertAm: a.jetzt,
        art: imp.stats.positionenMitEp > 0 ? 'mit-preis' : 'ohne-preis', anzahlKnoten: knoten.length, anzahlPositionen: imp.stats.byTyp.position,
    };
    try {
        await repo.speichereImport(meta, knoten, bestand?.aktuellerImportId ?? null);
    }
    catch (e) {
        if (e instanceof lv_repository_ts_1.LvRepositoryError && (e.code === 'import-doppelt' || e.code === 'vorgaenger-geaendert'))
            return nein(e.code, imp.issues, meldungen);
        throw e;
    }
    return { gespeichert: true, importId: meta.id, issues: imp.issues, meldungen };
}
async function erfasseLeistungsstand(repo, kommission, eintrag, heute) {
    const bestand = await repo.ladeBestand(kommission);
    if (!bestand)
        throw new lv_repository_ts_1.LvRepositoryError('kommission-unbekannt', `Für ${kommission} gibt es noch keinen Import`);
    const knoten = bestand.knoten.find(k => k.id === eintrag.positionId);
    const nachtrag = knoten || !(0, lv_repository_ts_1.istNachtragRepository)(repo) ? undefined : (await repo.ladeNachtragspositionen(kommission)).find(p => p.id === eintrag.positionId);
    const position = knoten ?? (nachtrag ? (0, positions_kern_ts_1.nachtragspositionAlsMengenPosition)(nachtrag) : undefined);
    if (!position) {
        const gone = bestand.entfallene.some(k => k.id === eintrag.positionId);
        throw new leistungsstand_ts_1.LeistungsstandError([gone ? 'Die Position kommt im aktuellen Import nicht mehr vor' : 'Die Position ist unbekannt']);
    }
    const { id: _id, ...entwurf } = eintrag;
    const { fehler, warnungen } = (0, leistungsstand_ts_1.pruefeEintrag)(position, entwurf, bestand.eintraege, heute);
    if (fehler.length)
        throw new leistungsstand_ts_1.LeistungsstandError(fehler);
    await repo.haengeLeistungsstandAn(kommission, eintrag);
    return { warnungen };
}
async function legeNachtragspositionAn(repo, a) {
    const bestand = await repo.ladeBestand(a.kommission);
    if (!bestand)
        throw new lv_repository_ts_1.LvRepositoryError('kommission-unbekannt', `Für ${a.kommission} gibt es noch keinen Import`);
    const vorhandene = await repo.ladeNachtragspositionen(a.kommission);
    const position = (0, nachtrag_ts_1.erzeugeNachtragsposition)(a.kommission, vorhandene, a, (a.newId ?? (() => (0, ids_ts_1.nextId)('np')))());
    await repo.haengeNachtragspositionAn(a.kommission, position);
    return position;
}
async function aendereNachtrag(repo, kommission, a) {
    const bestand = await repo.ladeBestand(kommission);
    if (!bestand)
        throw new lv_repository_ts_1.LvRepositoryError('kommission-unbekannt', `Für ${kommission} gibt es noch keinen Import`);
    const alle = await repo.ladeNachtragspositionen(kommission);
    const neu = a.art === 'bearbeiten' ? (0, nachtrag_ts_1.bearbeiteNachtragsposition)(alle, a.id, a.felder, a.ziel)
        : a.art === 'entfernen' ? (0, nachtrag_ts_1.entferneNachtragsposition)(alle, a.id, new Set(bestand.eintraege.map(e => e.positionId)))
            : a.art === 'neu-nummerieren' ? (0, nachtrag_ts_1.nummeriereNachtragNeu)(alle, a.nachtragNr)
                : a.art === 'versenden' ? (0, nachtrag_ts_1.versendeNachtrag)(alle, a.nachtragNr, a.durch, a.am)
                    : (0, nachtrag_ts_1.nimmVersandZurueck)(alle, a.nachtragNr, a.durch, a.am);
    await repo.ersetzeNachtragspositionen(kommission, neu);
    return repo.ladeNachtragspositionen(kommission);
}

},
"src/lv/nachtrag.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.istVersendet = exports.NachtragError = void 0;
exports.pruefeNachtragEingabe = pruefeNachtragEingabe;
exports.erzeugeNachtragsposition = erzeugeNachtragsposition;
exports.gruppiereNachtraege = gruppiereNachtraege;
exports.bearbeiteNachtragsposition = bearbeiteNachtragsposition;
exports.entferneNachtragsposition = entferneNachtragsposition;
exports.nummeriereNachtragNeu = nummeriereNachtragNeu;
exports.versendeNachtrag = versendeNachtrag;
exports.nimmVersandZurueck = nimmVersandZurueck;
exports.pruefeNachtragAenderung = pruefeNachtragAenderung;
class NachtragError extends Error {
    fehler;
    constructor(fehler) { super(`Nachtragsposition abgelehnt: ${fehler.join('; ')}`); this.name = 'NachtragError'; this.fehler = fehler; }
}
exports.NachtragError = NachtragError;
const hoechsterNachtrag = (vorhandene) => vorhandene.reduce((m, p) => Math.max(m, p.nachtragNr), 0);
const istVersendet = (vorhandene, nachtragNr) => vorhandene.some(p => p.nachtragNr === nachtragNr && p.status === 'VERSENDET');
exports.istVersendet = istVersendet;
function pruefeNachtragEingabe(vorhandene, e) {
    const out = [];
    if (e.nachtrag !== 'neu') {
        const max = hoechsterNachtrag(vorhandene);
        if (!Number.isInteger(e.nachtrag) || e.nachtrag < 1 || e.nachtrag > max)
            out.push(`Nachtrag ${String(e.nachtrag)} gibt es nicht (vorhanden: ${max === 0 ? 'keiner' : `1 bis ${max}`})`);
        else if ((0, exports.istVersendet)(vorhandene, e.nachtrag))
            out.push(`Nachtrag ${e.nachtrag} ist versendet; neue Positionen kommen in einen neuen Nachtrag`);
    }
    if (e.kurztext.trim() === '')
        out.push('Der Kurztext fehlt');
    if (e.einheit.trim() === '')
        out.push('Die Einheit fehlt');
    if (e.angelegtDurch.trim() === '')
        out.push('Es fehlt, wer die Position anlegt');
    if (!Number.isFinite(e.angebotsmenge) || e.angebotsmenge < 0)
        out.push('Die Menge muss eine Zahl von 0 oder größer sein');
    if (e.ep !== undefined && e.ep !== null && (!Number.isFinite(e.ep) || e.ep < 0))
        out.push('Der Einzelpreis muss eine Zahl von 0 oder größer sein');
    return out;
}
function erzeugeNachtragsposition(kommission, vorhandene, e, id) {
    const fehler = pruefeNachtragEingabe(vorhandene, e);
    if (fehler.length)
        throw new NachtragError(fehler);
    const nachtragNr = e.nachtrag === 'neu' ? hoechsterNachtrag(vorhandene) + 1 : e.nachtrag;
    const positionNr = vorhandene.filter(p => p.nachtragNr === nachtragNr).reduce((m, p) => Math.max(m, p.positionNr), 0) + 1;
    return {
        id, kommission, nachtragNr, positionNr, kurztext: e.kurztext.trim(), langtext: e.langtext.trim(), einheit: e.einheit.trim(),
        angebotsmenge: e.angebotsmenge, ep: e.ep ?? null, status: 'ENTWURF', angelegtAm: e.angelegtAm, angelegtDurch: e.angelegtDurch.trim(),
    };
}
function gruppiereNachtraege(vorhandene) {
    const nummern = [...new Set(vorhandene.map(p => p.nachtragNr))].sort((a, b) => a - b);
    return nummern.map(nachtragNr => ({ nachtragNr, positionen: vorhandene.filter(p => p.nachtragNr === nachtragNr).sort((a, b) => a.positionNr - b.positionNr) }));
}
const VERSAND = ['versendetAm', 'versendetDurch'];
const ZURUECK = ['versandZurueckAm', 'versandZurueckDurch'];
const ohne = (p, felder) => Object.fromEntries(Object.entries(p).filter(([k]) => !felder.includes(k)));
const wirf = (...fehler) => { throw new NachtragError(fehler); };
const finde = (alle, id) => alle.find(p => p.id === id) ?? wirf('Die Position gibt es nicht');
const sperre = (alle, p) => { if ((0, exports.istVersendet)(alle, p.nachtragNr))
    wirf(`Nachtrag ${p.nachtragNr} ist versendet; seine Positionen ändern sich nicht mehr`); };
function pruefeFelder(f) {
    const out = [];
    if (f.kurztext.trim() === '')
        out.push('Der Kurztext fehlt');
    if (f.einheit.trim() === '')
        out.push('Die Einheit fehlt');
    if (!Number.isFinite(f.angebotsmenge) || f.angebotsmenge < 0)
        out.push('Die Menge muss eine Zahl von 0 oder größer sein');
    if (f.ep !== undefined && f.ep !== null && (!Number.isFinite(f.ep) || f.ep < 0))
        out.push('Der Einzelpreis muss eine Zahl von 0 oder größer sein');
    return out;
}
function bearbeiteNachtragsposition(alle, id, felder, ziel) {
    const p = finde(alle, id);
    sperre(alle, p);
    const fehler = pruefeFelder(felder);
    let nachtragNr = p.nachtragNr, positionNr = p.positionNr;
    if (ziel !== undefined && ziel !== p.nachtragNr) {
        const max = hoechsterNachtrag(alle);
        if (ziel === 'neu') {
            nachtragNr = max + 1;
            positionNr = 1;
        }
        else if (!Number.isInteger(ziel) || ziel < 1 || ziel > max || !alle.some(x => x.nachtragNr === ziel))
            fehler.push(`Nachtrag ${String(ziel)} gibt es nicht`);
        else if ((0, exports.istVersendet)(alle, ziel))
            fehler.push(`Nachtrag ${ziel} ist versendet; neue Positionen kommen in einen neuen Nachtrag`);
        else {
            nachtragNr = ziel;
            positionNr = alle.filter(x => x.nachtragNr === ziel).reduce((m, x) => Math.max(m, x.positionNr), 0) + 1;
        }
    }
    if (fehler.length)
        throw new NachtragError(fehler);
    return alle.map(x => (x.id !== id ? { ...x } : {
        ...(nachtragNr === x.nachtragNr ? x : ohne(x, ZURUECK)), nachtragNr, positionNr, kurztext: felder.kurztext.trim(), langtext: felder.langtext.trim(), einheit: felder.einheit.trim(), angebotsmenge: felder.angebotsmenge, ep: felder.ep ?? null,
    }));
}
function entferneNachtragsposition(alle, id, mitLeistungsstand) {
    const p = finde(alle, id);
    sperre(alle, p);
    if (mitLeistungsstand.has(id))
        wirf('Die Position hat einen Leistungsstand und wird nicht gelöscht');
    return alle.filter(x => x.id !== id).map(x => ({ ...x }));
}
function nummeriereNachtragNeu(alle, nachtragNr) {
    const inGruppe = alle.filter(p => p.nachtragNr === nachtragNr).sort((a, b) => a.positionNr - b.positionNr);
    if (inGruppe.length === 0)
        wirf(`Nachtrag ${nachtragNr} gibt es nicht`);
    sperre(alle, inGruppe[0]);
    const neu = new Map(inGruppe.map((p, i) => [p.id, i + 1]));
    return alle.map(p => ({ ...p, positionNr: neu.get(p.id) ?? p.positionNr }));
}
function versendeNachtrag(alle, nachtragNr, durch, am) {
    const inGruppe = alle.filter(p => p.nachtragNr === nachtragNr);
    if (inGruppe.length === 0)
        wirf(`Nachtrag ${nachtragNr} gibt es nicht`);
    sperre(alle, inGruppe[0]);
    if (durch.trim() === '')
        wirf('Es fehlt, wer den Nachtrag als versendet markiert');
    return alle.map(p => (p.nachtragNr === nachtragNr ? { ...ohne(p, ZURUECK), status: 'VERSENDET', versendetAm: am, versendetDurch: durch.trim() } : { ...p }));
}
function nimmVersandZurueck(alle, nachtragNr, durch, am) {
    if (!(0, exports.istVersendet)(alle, nachtragNr))
        wirf(`Nachtrag ${nachtragNr} ist nicht als versendet markiert`);
    if (durch.trim() === '')
        wirf('Es fehlt, wer den Versand zurücknimmt');
    return alle.map(p => (p.nachtragNr === nachtragNr ? { ...ohne(p, VERSAND), status: 'ENTWURF', versandZurueckAm: am, versandZurueckDurch: durch.trim() } : { ...p }));
}
const gleich = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
const inhalt = (p) => ohne({ ...p, ep: p.ep ?? null }, ['status', ...VERSAND, ...ZURUECK]);
const istRuecknahme = (a, n) => n.status === 'ENTWURF' && Boolean(n.versandZurueckAm) && Boolean(n.versandZurueckDurch?.trim()) && n.versendetAm === undefined && n.versendetDurch === undefined
    && gleich(inhalt(a), inhalt(n));
function pruefeNachtragAenderung(alt, neu, mitLeistungsstand) {
    const neuNachId = new Map(neu.map(p => [p.id, p]));
    for (const a of alt) {
        const n = neuNachId.get(a.id);
        if (!n) {
            if (a.status === 'VERSENDET')
                return `Die versendete Position ${a.nachtragNr}.${a.positionNr} darf nicht entfernt werden`;
            if (mitLeistungsstand.has(a.id))
                return `Die Position ${a.nachtragNr}.${a.positionNr} hat einen Leistungsstand und darf nicht entfernt werden`;
            continue;
        }
        if (a.status === 'VERSENDET' && !gleich(a, n) && !istRuecknahme(a, n))
            return `Die versendete Position ${a.nachtragNr}.${a.positionNr} darf nicht geändert werden`;
        if (a.status === 'ENTWURF' && n.status === 'VERSENDET' && JSON.stringify(inhalt(a)) !== JSON.stringify(inhalt(n)))
            return `Beim Versenden darf sich Position ${a.nachtragNr}.${a.positionNr} nicht ändern`;
    }
    const altIds = new Set(alt.map(p => p.id));
    for (const n of neu) {
        if (n.status === 'VERSENDET' && !altIds.has(n.id))
            return `Die Position ${n.nachtragNr}.${n.positionNr} kann nicht neu und versendet sein`;
    }
    for (const nr of new Set(alt.filter(p => p.status === 'VERSENDET').map(p => p.nachtragNr))) {
        if (!alt.some(a => a.nachtragNr === nr && neuNachId.get(a.id)?.status === 'ENTWURF'))
            continue;
        const g = neu.filter(p => p.nachtragNr === nr);
        if (g.some(p => p.status === 'VERSENDET'))
            return `Nachtrag ${nr} ist nur zum Teil versendet`;
        if (g.some(p => !altIds.has(p.id)) || g.length !== alt.filter(p => p.nachtragNr === nr).length)
            return `Beim Zurücknehmen von Nachtrag ${nr} darf keine Position dazukommen oder fehlen`;
    }
    for (const nr of new Set(neu.map(p => p.nachtragNr))) {
        const g = neu.filter(p => p.nachtragNr === nr);
        const gesendet = g.filter(p => p.status === 'VERSENDET').length;
        if (gesendet !== 0 && gesendet !== g.length)
            return `Nachtrag ${nr} ist nur zum Teil versendet`;
        if (gesendet === g.length)
            for (const p of g) {
                const a = alt.find(x => x.id === p.id);
                if (a && a.status === 'ENTWURF' && alt.some(x => x.nachtragNr === nr && x.status === 'ENTWURF' && !neuNachId.has(x.id)))
                    return `Beim Versenden von Nachtrag ${nr} fehlt eine Position`;
            }
    }
    return null;
}

},
"src/lv/positions-kern.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gesamtpreis = exports.nachtragspositionAlsMengenPosition = void 0;
const nachtragspositionAlsMengenPosition = (p) => ({ id: p.id, einheit: p.einheit, vertragsmenge: p.angebotsmenge });
exports.nachtragspositionAlsMengenPosition = nachtragspositionAlsMengenPosition;
const gesamtpreis = (menge, ep) => (typeof ep === 'number' && Number.isFinite(ep) ? menge * ep : null);
exports.gesamtpreis = gesamtpreis;

},
"src/lv/demo-lv.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NACHTRAG_BEISPIELE = exports.DEMO_HEUTE = exports.DEMO_PROJEKT = exports.DEMO_KOMMISSION = void 0;
exports.demoLvRows = demoLvRows;
exports.seedDemoLv = seedDemoLv;
exports.createDemoLvRepository = createDemoLvRepository;
exports.createStoredDemoLvRepository = createStoredDemoLvRepository;
exports.nachtragBeispiel = nachtragBeispiel;
const use_cases_ts_1 = require("./use-cases.js");
const use_cases_ts_2 = require("./use-cases.js");
const in_memory_lv_repository_ts_1 = require("./in-memory-lv-repository.js");
const stored_lv_repository_ts_1 = require("./stored-lv-repository.js");
exports.DEMO_KOMMISSION = '7001';
exports.DEMO_PROJEKT = '7001 Muster A (fiktiv)';
exports.DEMO_HEUTE = '2026-11-19';
const HEADER = ['Gliederung', 'Positionsart', 'StLb- Nr.', 'Nr.', 'Bez.', 'Langtext', 'Kommentar', 'Menge', 'Einheit', 'EP', 'Gesamtpreis', 'Nachlass', 'Nachlassart', 'GP nach Nachlass'];
const row = ([g, art, nr, bez, lang, menge, einheit, ep]) => [g, art || null, null, nr || null, bez || null, lang || null, null, menge, einheit || null, ep ?? null, null, null, null, null];
function demoLvRows() {
    const rows = [
        ['LV', '', 'MUSTER_LV_01', 'Muster-Leistungsverzeichnis Innenausbau (erfunden)', '', null, ''],
        ['Vorbemerkung', '', '', 'Vorbemerkung zu allen Leistungen (erfunden)', 'Nur ein Beispieltext. Alle Mengen und Texte sind erfunden.', null, ''],
        ['Bereich', '', '1.', 'Trockenbau', '', null, ''],
        ['Abschnitt', '', '1.1.', 'Wände', '', null, ''],
        ['Position', '', '1.1.10.', 'Metallständerwand einfach beplankt', 'Beispieltext: Ständerwand mit einlagiger Beplankung je Seite.', 120, 'm2', 42.5],
        ['Position', '', '1.1.20.', 'Metallständerwand doppelt beplankt', 'Beispieltext: Ständerwand mit zweilagiger Beplankung je Seite.', 80, 'm²', 58],
        ['Hinweistext', '', '', 'Hinweis: Anschlüsse an angrenzende Bauteile sind in den Einheitspreisen enthalten (erfunden).', '', null, ''],
        ['Position', 'Eventualposition', '1.1.30.', 'Zusätzliche Aussteifung nach Bedarf', 'Beispieltext: Nur auf Anweisung auszuführen.', 6, 'Stk.', 35],
        ['S. Abschnitt', '', '1.1.', 'Summe Wände', '', null, ''],
        ['Abschnitt', '', '1.2.', 'Decken', '', null, ''],
        ['Position', '', '1.2.10.', 'Abgehängte Decke, glatt', 'Beispieltext: Abgehängte Decke mit Gipskartonplatten.', 215.5, 'm²', 48.5],
        ['Position', '', '1.2.20.', 'Deckenrandprofil liefern und montieren', 'Beispieltext.', 96, 'lm', 9.8],
        ['S. Abschnitt', '', '1.2.', 'Summe Decken', '', null, ''],
        ['Abschnitt', '', '1.3.', 'Baustelle', '', null, ''],
        ['Position', '', '1.3.10.', 'Baustelleneinrichtung pauschal', 'Beispieltext: Einrichten, Vorhalten und Räumen.', 1, 'psch', 1850],
        ['S. Abschnitt', '', '1.3.', 'Summe Baustelle', '', null, ''],
        ['S. Bereich', '', '1.', 'Summe Trockenbau', '', null, ''],
        ['Bereich', '', '2.', 'Stundenlohn', '', null, ''],
        ['Abschnitt', '', '2.1.', 'Arbeiten nach Anweisung', '', null, ''],
        ['Position', '', '2.1.10.', 'Stundenlohn Facharbeiter', 'Beispieltext: Nach Anweisung, mit Stundennachweis.', 40, 'Std', 52],
        ['S. Abschnitt', '', '2.1.', 'Summe Arbeiten nach Anweisung', '', null, ''],
        ['S. Bereich', '', '2.', 'Summe Stundenlohn', '', null, ''],
        ['S. LV', '', 'MUSTER_LV_01', 'Summe Muster-LV', '', null, ''],
    ];
    return [HEADER, ...rows.map(row)];
}
async function seedDemoLv(repo) {
    let n = 0;
    const imp = await (0, use_cases_ts_1.importiereLv)(repo, {
        kommission: exports.DEMO_KOMMISSION, rows: demoLvRows(), quelleDatei: 'muster-lv-export.xlsx (erfunden)', sha256: 'demo'.padEnd(64, '0'), jetzt: '2026-11-02T08:00:00Z',
        newId: () => `lk-demo-${++n}`, newImportId: () => 'li-demo-1',
    });
    if (!imp.gespeichert)
        throw new Error('Das Demo-LV konnte nicht importiert werden');
    const b = (await repo.ladeBestand(exports.DEMO_KOMMISSION));
    const id = (oz) => b.knoten.find(k => k.oz === oz).id;
    const e = (nr, oz, stichtag, menge, quelle, extra = {}) => ({
        id: `ls-demo-${nr}`, positionId: id(oz), stichtag, menge, erfasstDurch: 'Demo-Vorarbeiter', erfasstAm: `${stichtag}T16:00:00Z`, quelle, bemerkung: '', korrigiertEintragId: null, ...extra,
    });
    const entries = [
        e(1, '1.1.10.', '2026-11-05', 40, 'Baustellenrundgang'),
        e(2, '1.1.10.', '2026-11-12', 95, 'Baustellenrundgang'),
        e(3, '1.1.20.', '2026-11-12', 30, 'Baustellenrundgang'),
        e(4, '1.1.20.', '2026-11-19', 86, 'Aufmaß', { bemerkung: 'Wandlänge im Flur größer als geplant.' }),
        e(5, '1.2.10.', '2026-11-12', 60, 'Baustellenrundgang'),
        e(6, '1.2.10.', '2026-11-19', 150, 'Baustellenrundgang'),
        e(7, '1.2.10.', '2026-11-19', 120.5, 'Aufmaß', { bemerkung: 'Wert nach dem Aufmaß korrigiert.', erfasstAm: '2026-11-19T17:30:00Z', korrigiertEintragId: 'ls-demo-6' }),
        e(8, '1.3.10.', '2026-11-12', 0.5, 'Baustellenrundgang'),
    ];
    for (const entry of entries)
        await (0, use_cases_ts_2.erfasseLeistungsstand)(repo, exports.DEMO_KOMMISSION, entry, exports.DEMO_HEUTE);
}
async function createDemoLvRepository() {
    const repo = new in_memory_lv_repository_ts_1.InMemoryLvRepository();
    await seedDemoLv(repo);
    return repo;
}
async function createStoredDemoLvRepository(store = (0, stored_lv_repository_ts_1.browserLvStore)()) {
    return stored_lv_repository_ts_1.StoredLvRepository.open(exports.DEMO_KOMMISSION, store, seedDemoLv);
}
exports.NACHTRAG_BEISPIELE = [
    { kurztext: 'Zusätzliche Revisionsöffnungen 60 x 60 cm', langtext: 'Beispieltext: Einbau von Revisionsklappen in der abgehängten Decke, auf Anweisung der Bauleitung.', einheit: 'Stk', angebotsmenge: 3, ep: 85 },
    { kurztext: 'Mehraufwand Anschluss Brandschutzfuge', langtext: 'Beispieltext: Anschluss an eine zusätzliche Bauteilfuge, die im Vertrag nicht vorgesehen war.', einheit: 'm', angebotsmenge: 18, ep: 64 },
    { kurztext: 'Zusätzliche Dämmung Installationsschacht', langtext: 'Beispieltext: Nachträgliche Dämmung eines Schachts nach geänderter Planung.', einheit: 'm²', angebotsmenge: 7.5, ep: 38 },
    { kurztext: 'Stundenlohnarbeiten Sonderanschlüsse', langtext: 'Beispieltext: Arbeiten nach Anweisung, mit Stundennachweis.', einheit: 'Std', angebotsmenge: 16, ep: 54 },
    { kurztext: 'Verkleidung zusätzlicher Stützen', langtext: 'Beispieltext: Beplankung von zwei Stützen, die erst nach Vertragsabschluss bekannt wurden.', einheit: 'Stk', angebotsmenge: 2, ep: 115 },
];
function nachtragBeispiel(index) {
    return { ...exports.NACHTRAG_BEISPIELE[((index % exports.NACHTRAG_BEISPIELE.length) + exports.NACHTRAG_BEISPIELE.length) % exports.NACHTRAG_BEISPIELE.length] };
}

},
"src/lv/stored-lv-repository.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.StoredLvRepository = exports.LV_STORAGE_PREFIX = exports.LV_APP_PREFIX = void 0;
exports.browserLvStore = browserLvStore;
exports.resetStoredLv = resetStoredLv;
exports.clearStoredLvs = clearStoredLvs;
const in_memory_lv_repository_ts_1 = require("./in-memory-lv-repository.js");
exports.LV_APP_PREFIX = 'intrend-mc-demo:';
exports.LV_STORAGE_PREFIX = 'intrend-mc-demo:lv:v1:';
const FORMAT = 1;
function browserLvStore() {
    try {
        const s = globalThis.localStorage;
        if (!s)
            return null;
        const probe = `${exports.LV_APP_PREFIX}probe`;
        s.setItem(probe, '1');
        s.removeItem(probe);
        return s;
    }
    catch {
        return null;
    }
}
const isObject = (v) => typeof v === 'object' && v !== null && !Array.isArray(v);
class StoredLvRepository {
    #inner = new in_memory_lv_repository_ts_1.InMemoryLvRepository();
    #log = [];
    #store;
    #kommission;
    constructor(kommission, store) { this.#kommission = kommission; this.#store = store; }
    static async open(kommission, store, seed) {
        const repo = new StoredLvRepository(kommission, store);
        const restored = store ? await repo.#restore() : false;
        if (!restored)
            await seed(repo);
        return repo;
    }
    get persistent() { return this.#store !== null; }
    get #key() { return exports.LV_STORAGE_PREFIX + this.#kommission; }
    async #restore() {
        const raw = this.#store.getItem(this.#key);
        if (raw === null)
            return false;
        try {
            const o = JSON.parse(raw);
            if (!isObject(o) || o.v !== FORMAT || !Array.isArray(o.log) || o.log.length === 0)
                throw new Error('shape');
            const log = [];
            for (const entry of o.log) {
                if (!isObject(entry))
                    throw new Error('shape');
                if (entry.op === 'import' && isObject(entry.meta) && Array.isArray(entry.knoten) && (typeof entry.erwartet === 'string' || entry.erwartet === null)) {
                    const op = entry;
                    if (op.meta.kommission !== this.#kommission)
                        throw new Error('foreign');
                    await this.#inner.speichereImport(op.meta, op.knoten, op.erwartet);
                    log.push(op);
                }
                else if (entry.op === 'eintrag' && isObject(entry.eintrag)) {
                    const op = entry;
                    await this.#inner.haengeLeistungsstandAn(this.#kommission, op.eintrag);
                    log.push(op);
                }
                else if (entry.op === 'nachtrag' && isObject(entry.position)) {
                    const op = entry;
                    await this.#inner.haengeNachtragspositionAn(this.#kommission, op.position);
                    log.push(op);
                }
                else if (entry.op === 'nachtrag-stand' && Array.isArray(entry.positionen)) {
                    const op = entry;
                    await this.#inner.ersetzeNachtragspositionen(this.#kommission, op.positionen);
                    log.push(op);
                }
                else
                    throw new Error('shape');
            }
            this.#log = log;
            return true;
        }
        catch {
            this.#inner = new in_memory_lv_repository_ts_1.InMemoryLvRepository();
            this.#log = [];
            try {
                this.#store.removeItem(this.#key);
            }
            catch { }
            return false;
        }
    }
    ladeBestand(kommission) { return this.#inner.ladeBestand(kommission); }
    async speichereImport(meta, knoten, erwartetAktuell) {
        await this.#inner.speichereImport(meta, knoten, erwartetAktuell);
        await this.#persist({ op: 'import', meta: structuredClone(meta), knoten: structuredClone([...knoten]), erwartet: erwartetAktuell });
    }
    async haengeLeistungsstandAn(kommission, eintrag) {
        await this.#inner.haengeLeistungsstandAn(kommission, eintrag);
        await this.#persist({ op: 'eintrag', eintrag: structuredClone(eintrag) });
    }
    ladeNachtragspositionen(kommission) { return this.#inner.ladeNachtragspositionen(kommission); }
    async haengeNachtragspositionAn(kommission, position) {
        await this.#inner.haengeNachtragspositionAn(kommission, position);
        await this.#persist({ op: 'nachtrag', position: structuredClone(position) });
    }
    async ersetzeNachtragspositionen(kommission, positionen) {
        await this.#inner.ersetzeNachtragspositionen(kommission, positionen);
        await this.#persist({ op: 'nachtrag-stand', positionen: structuredClone([...positionen]) });
    }
    async #persist(op) {
        const next = [...this.#log, op];
        if (this.#store) {
            try {
                this.#store.setItem(this.#key, JSON.stringify({ v: FORMAT, log: next }));
            }
            catch {
                const rebuilt = new in_memory_lv_repository_ts_1.InMemoryLvRepository();
                for (const o of this.#log) {
                    if (o.op === 'import')
                        await rebuilt.speichereImport(o.meta, o.knoten, o.erwartet);
                    else if (o.op === 'eintrag')
                        await rebuilt.haengeLeistungsstandAn(this.#kommission, o.eintrag);
                    else if (o.op === 'nachtrag')
                        await rebuilt.haengeNachtragspositionAn(this.#kommission, o.position);
                    else
                        await rebuilt.ersetzeNachtragspositionen(this.#kommission, o.positionen);
                }
                this.#inner = rebuilt;
                throw new Error('Speichern im Browser nicht möglich (Speicher voll oder gesperrt)');
            }
        }
        this.#log = next;
    }
}
exports.StoredLvRepository = StoredLvRepository;
function resetStoredLv(kommission, store) {
    try {
        store?.removeItem(exports.LV_STORAGE_PREFIX + kommission);
    }
    catch { }
}
function clearStoredLvs(store) {
    if (!store)
        return 0;
    try {
        const keys = [];
        for (let i = 0; i < store.length; i++) {
            const k = store.key(i);
            if (k !== null && k.startsWith(exports.LV_STORAGE_PREFIX))
                keys.push(k);
        }
        for (const k of keys)
            store.removeItem(k);
        return keys.length;
    }
    catch {
        return 0;
    }
}

},
"src/lv/lv-repository.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.istKommission = exports.istNachtragRepository = exports.LvRepositoryError = void 0;
exports.pruefeBaum = pruefeBaum;
exports.entfalleneKnoten = entfalleneKnoten;
exports.pruefeBestand = pruefeBestand;
exports.pruefeNachtragsposition = pruefeNachtragsposition;
class LvRepositoryError extends Error {
    code;
    constructor(code, detail) { super(`${code}: ${detail}`); this.name = 'LvRepositoryError'; this.code = code; }
}
exports.LvRepositoryError = LvRepositoryError;
const istNachtragRepository = (r) => 'ladeNachtragspositionen' in r;
exports.istNachtragRepository = istNachtragRepository;
const istKommission = (s) => /^\d{4}$/.test(s);
exports.istKommission = istKommission;
function pruefeBaum(knoten) {
    const ids = new Set();
    let wurzeln = 0;
    for (const k of knoten) {
        if (ids.has(k.id))
            return `Id ${k.id} kommt mehrfach vor`;
        ids.add(k.id);
        if (k.parentId === null)
            wurzeln++;
        if ((k.typ === 'position') !== (k.position !== null))
            return `Knoten ${k.id}: Positionsdaten passen nicht zum Typ ${k.typ}`;
    }
    if (wurzeln !== 1)
        return `Es gibt ${wurzeln} Wurzeln, erwartet genau eine`;
    for (const k of knoten)
        if (k.parentId !== null && !ids.has(k.parentId))
            return `Knoten ${k.id}: Elternknoten ${k.parentId} fehlt`;
    return null;
}
function entfalleneKnoten(snapshots, aktuell) {
    const now = new Set(aktuell.map(k => k.id));
    const gone = new Map();
    for (const snap of snapshots)
        for (const k of snap)
            if (!now.has(k.id) && (k.typ === 'position' || k.typ === 'bereich' || k.typ === 'abschnitt'))
                gone.set(k.id, k);
    return [...gone.values()];
}
function pruefeBestand(b, nachtragspositionen = []) {
    const out = [];
    const aktuell = new Set([...b.knoten.filter(k => k.typ === 'position').map(k => k.id), ...nachtragspositionen.map(p => p.id)]);
    const entfallen = new Set(b.entfallene.filter(k => k.typ === 'position').map(k => k.id));
    const ids = new Set();
    for (const e of b.eintraege) {
        if (ids.has(e.id))
            out.push({ code: 'eintrag-doppelt', severity: 'error', id: e.id, message: `Eintrag ${e.id} mehrfach vorhanden` });
        else
            ids.add(e.id);
        if (!aktuell.has(e.positionId) && !entfallen.has(e.positionId))
            out.push({ code: 'eintrag-ohne-position', severity: 'error', id: e.id, message: `Eintrag ${e.id} zeigt auf eine unbekannte Position` });
        else if (!aktuell.has(e.positionId))
            out.push({ code: 'eintrag-auf-entfallene-position', severity: 'warning', id: e.id, message: `Eintrag ${e.id} gehört zu einer Position, die im aktuellen Import fehlt` });
    }
    return out;
}
function pruefeNachtragsposition(kommission, p) {
    if (p.kommission !== kommission)
        return `Die Position gehört zu ${p.kommission}, nicht zu ${kommission}`;
    if (!Number.isInteger(p.nachtragNr) || p.nachtragNr < 1)
        return `Nachtrag-Nr. ${String(p.nachtragNr)} ist keine ganze Zahl ab 1`;
    if (!Number.isInteger(p.positionNr) || p.positionNr < 1)
        return `Positions-Nr. ${String(p.positionNr)} ist keine ganze Zahl ab 1`;
    for (const feld of ['id', 'kurztext', 'langtext', 'einheit', 'angelegtAm', 'angelegtDurch'])
        if (typeof p[feld] !== 'string')
            return `Feld ${feld} ist kein Text`;
    if (p.kurztext.trim() === '' || p.einheit.trim() === '')
        return 'Kurztext und Einheit dürfen nicht leer sein';
    if (typeof p.angebotsmenge !== 'number' || !Number.isFinite(p.angebotsmenge) || p.angebotsmenge < 0)
        return 'Die Menge muss eine Zahl von 0 oder größer sein';
    if (p.ep !== undefined && p.ep !== null && (typeof p.ep !== 'number' || !Number.isFinite(p.ep) || p.ep < 0))
        return 'Der Einzelpreis muss eine Zahl von 0 oder größer sein';
    if (p.status !== 'ENTWURF' && p.status !== 'VERSENDET')
        return `Unbekannter Status ${String(p.status)}`;
    if (p.status === 'VERSENDET' && (typeof p.versendetAm !== 'string' || typeof p.versendetDurch !== 'string' || p.versendetDurch.trim() === ''))
        return 'Eine versendete Position braucht Zeitpunkt und Person';
    for (const feld of ['versandZurueckAm', 'versandZurueckDurch'])
        if (p[feld] !== undefined && typeof p[feld] !== 'string')
            return `Feld ${feld} ist kein Text`;
    return null;
}

},
"src/lv/gaeb-export-import.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.normalizeEinheit = normalizeEinheit;
exports.importGaebExport = importGaebExport;
const ids_ts_1 = require("../core/ids.js");
const TYPEN = { LV: 'lv', Bereich: 'bereich', Abschnitt: 'abschnitt', Position: 'position', Hinweistext: 'hinweistext', Vorbemerkung: 'vorbemerkung' };
const SUMMEN = { 'S. LV': 'lv', 'S. Bereich': 'bereich', 'S. Abschnitt': 'abschnitt' };
const LEVEL = { lv: 0, bereich: 1, abschnitt: 2 };
const isSteuerzeile = (g) => /mwst/i.test(g) || /^brutto$/i.test(g) || /^netto$/i.test(g);
const REQUIRED = ['Gliederung', 'Nr.', 'Bez.', 'Menge', 'Einheit'];
const text = (v) => (v === null || v === undefined ? '' : String(v)).trim();
const isEmpty = (v) => text(v) === '';
function normalizeEinheit(raw) {
    const e = raw.trim();
    if (/^m2$/i.test(e))
        return 'm²';
    if (/^lm$/i.test(e))
        return 'm';
    if (/^stk\.?$/i.test(e))
        return 'Stk';
    return e;
}
function number(v) {
    if (typeof v === 'number')
        return Number.isFinite(v) ? v : null;
    const t = text(v);
    if (t === '')
        return null;
    const n = /^-?\d+(,\d+)?$/.test(t) ? Number(t.replace(',', '.')) : /^-?\d+(\.\d+)?$/.test(t) ? Number(t) : NaN;
    return Number.isFinite(n) ? n : null;
}
function importGaebExport(rows, options = {}) {
    const newId = options.newId ?? (() => (0, ids_ts_1.nextId)('lk'));
    const issues = [];
    const knoten = [];
    const stats = { knoten: 0, byTyp: { lv: 0, bereich: 0, abschnitt: 0, position: 0, hinweistext: 0, vorbemerkung: 0 }, eventualpositionen: 0, positionenMitEp: 0, ignoriert: { summenzeilen: 0, steuerzeilen: 0, leerzeilen: 0 } };
    const done = () => ({ knoten, issues, stats });
    const issue = (code, severity, zeile, message) => issues.push({ code, severity, zeile, message });
    const header = (rows[0] ?? []).map(text);
    const col = (name) => header.indexOf(name);
    const missing = REQUIRED.filter(n => col(n) < 0);
    if (missing.length) {
        issue('spalte-fehlt', 'error', 0, `Spalte(n) fehlen in der Kopfzeile: ${missing.join(', ')}`);
        return done();
    }
    const c = { g: col('Gliederung'), art: col('Positionsart'), nr: col('Nr.'), bez: col('Bez.'), lang: col('Langtext'), menge: col('Menge'), einheit: col('Einheit'), ep: col('EP') };
    const at = (row, i) => (i < 0 ? undefined : row[i]);
    const open = [];
    const children = new Map();
    const oz = new Map();
    const add = (k) => {
        const n = (children.get(k.parentId) ?? 0) + 1;
        children.set(k.parentId, n);
        const full = { ...k, reihenfolge: n };
        knoten.push(full);
        stats.knoten++;
        stats.byTyp[k.typ]++;
        return full;
    };
    for (let i = 1; i < rows.length; i++) {
        const row = rows[i] ?? [], zeile = i + 1;
        if (row.every(isEmpty)) {
            stats.ignoriert.leerzeilen++;
            continue;
        }
        const g = text(at(row, c.g));
        if (g === '') {
            stats.ignoriert.leerzeilen++;
            continue;
        }
        if (isSteuerzeile(g)) {
            stats.ignoriert.steuerzeilen++;
            continue;
        }
        const summe = SUMMEN[g];
        if (summe) {
            stats.ignoriert.summenzeilen++;
            const level = LEVEL[summe];
            const target = open.find(o => LEVEL[o.typ] === level);
            if (!target) {
                issue('summenzeile-passt-nicht', 'warning', zeile, `${g}: keine passende offene Ebene`);
                continue;
            }
            const nr = text(at(row, c.nr));
            if (nr !== '' && nr !== target.oz)
                issue('summenzeile-passt-nicht', 'warning', zeile, `${g} "${nr}" gehört nicht zur offenen Ebene "${target.oz}"`);
            open.length = open.indexOf(target);
            continue;
        }
        const typ = TYPEN[g];
        if (!typ) {
            issue('gliederung-unbekannt', 'error', zeile, `Unbekannter Wert in Gliederung: "${g}" (Zeile übersprungen)`);
            continue;
        }
        const base = { oz: text(at(row, c.nr)), kurztext: text(at(row, c.bez)), langtext: text(at(row, c.lang)), herkunft: 'Hauptauftrag', quelleZeile: zeile, position: null };
        if (typ === 'lv') {
            if (knoten.some(k => k.typ === 'lv')) {
                issue('zweite-wurzel', 'error', zeile, 'Eine zweite Zeile vom Typ LV (Zeile übersprungen)');
                continue;
            }
            open.length = 0;
            open.push(add({ id: newId(), parentId: null, typ, ...base }));
            continue;
        }
        if (open.length === 0) {
            issue('wurzel-fehlt', 'error', zeile, 'Vor dieser Zeile gibt es keine LV-Zeile; die Zeile hat keinen Elternknoten (Zeile übersprungen)');
            continue;
        }
        if (typ === 'bereich' || typ === 'abschnitt') {
            const level = LEVEL[typ];
            open.length = Math.min(open.length, level);
            if (typ === 'abschnitt' && open.length < 2)
                issue('abschnitt-ohne-bereich', 'warning', zeile, `Abschnitt "${base.oz}" steht ohne Bereich; er hängt am nächsten offenen Knoten`);
            const parent = open[open.length - 1];
            checkOz(parent, base.oz, typ, zeile);
            open.push(add({ id: newId(), parentId: parent.id, typ, ...base }));
            continue;
        }
        const parent = open[open.length - 1];
        if (typ === 'position') {
            if (parent.typ !== 'abschnitt')
                issue('position-ohne-abschnitt', 'warning', zeile, `Position "${base.oz}" steht nicht in einem Abschnitt; sie hängt am nächsten offenen Knoten (${parent.typ})`);
            checkOz(parent, base.oz, typ, zeile);
            const artQuelle = text(at(row, c.art));
            let art = 'Normal';
            if (/^eventual(position)?$/i.test(artQuelle))
                art = 'Eventual';
            else if (artQuelle !== '')
                issue('positionsart-unbekannt', 'error', zeile, `Positionsart "${artQuelle}" ist unbekannt; Position "${base.oz}" wird als Normal geführt, der Quelltext bleibt erhalten`);
            const menge = number(at(row, c.menge));
            if (menge === null || menge < 0)
                issue('menge-ungueltig', 'error', zeile, `Position "${base.oz}": Menge fehlt, ist keine Zahl oder negativ`);
            const einheitQuelle = text(at(row, c.einheit));
            if (einheitQuelle === '')
                issue('einheit-fehlt', 'error', zeile, `Position "${base.oz}": Einheit fehlt`);
            const epRaw = at(row, c.ep);
            const ep = isEmpty(epRaw) ? null : number(epRaw);
            if (!isEmpty(epRaw) && (ep === null || ep < 0))
                issue('ep-ungueltig', 'error', zeile, `Position "${base.oz}": EP ist keine Zahl oder negativ`);
            const key = `position:${base.oz}`;
            if (oz.has(key))
                issue('oz-doppelt', 'error', zeile, `OZ "${base.oz}" gibt es schon in Zeile ${oz.get(key)}`);
            else
                oz.set(key, zeile);
            if (art === 'Eventual')
                stats.eventualpositionen++;
            if (ep !== null)
                stats.positionenMitEp++;
            add({ id: newId(), parentId: parent.id, typ, ...base, position: { positionsart: art, positionsartQuelle: artQuelle, vertragsmenge: menge ?? 0, einheit: normalizeEinheit(einheitQuelle), einheitQuelle, ep } });
            continue;
        }
        add({ id: newId(), parentId: parent.id, typ, ...base });
    }
    if (!knoten.some(k => k.typ === 'lv') && rows.length > 1)
        issue('wurzel-fehlt', 'error', 0, 'Es gibt keine Zeile vom Typ LV');
    return done();
    function checkOz(parent, ozValue, typ, zeile) {
        if (typ !== 'position') {
            const key = `${typ}:${ozValue}`;
            if (oz.has(key))
                issue('oz-doppelt', 'error', zeile, `OZ "${ozValue}" (${typ}) gibt es schon in Zeile ${oz.get(key)}`);
            else
                oz.set(key, zeile);
        }
        if (parent.typ !== 'lv' && ozValue !== '' && parent.oz !== '' && !ozValue.startsWith(parent.oz)) {
            issue('oz-passt-nicht-zum-elternknoten', 'warning', zeile, `OZ "${ozValue}" beginnt nicht mit der OZ des Elternknotens "${parent.oz}"`);
        }
    }
}

},
"src/lv/reimport-abgleich.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gleicheReimportAb = gleicheReimportAb;
const ids_ts_1 = require("../core/ids.js");
const STRUKTUR = new Set(['bereich', 'abschnitt']);
const key = (k) => `${k.typ}:${k.oz}`;
function countBy(list) {
    const m = new Map();
    for (const k of list)
        m.set(key(k), (m.get(key(k)) ?? 0) + 1);
    return m;
}
function gleicheReimportAb(alt, neu, options = {}) {
    const newId = options.newId ?? (() => (0, ids_ts_1.nextId)('lk'));
    const meldungen = [];
    const melde = (code, severity, oz, message) => meldungen.push({ code, severity, oz, message });
    const altCount = countBy(alt.filter(k => k.typ === 'position' || STRUKTUR.has(k.typ)));
    const neuCount = countBy(neu.filter(k => k.typ === 'position' || STRUKTUR.has(k.typ)));
    const altByKey = new Map(alt.filter(k => (k.typ === 'position' || STRUKTUR.has(k.typ)) && altCount.get(key(k)) === 1).map(k => [key(k), k]));
    const umnummer = options.bestaetigteUmnummerierungen ?? {};
    const altByOz = new Map(alt.filter(k => k.typ === 'position').map(k => [k.oz, k]));
    const neuOzSet = new Set(neu.filter(k => k.typ === 'position').map(k => k.oz));
    const partner = new Map();
    const used = new Set();
    const ambiguous = new Set();
    for (const n of neu) {
        if (n.typ === 'lv') {
            const o = alt.find(k => k.typ === 'lv');
            if (o) {
                partner.set(n, o);
                used.add(o);
            }
            continue;
        }
        if (n.typ !== 'position' && !STRUKTUR.has(n.typ))
            continue;
        if ((neuCount.get(key(n)) ?? 0) > 1 || (altCount.get(key(n)) ?? 0) > 1) {
            if (!ambiguous.has(key(n))) {
                ambiguous.add(key(n));
                melde('oz-mehrdeutig', 'error', n.oz, `OZ "${n.oz}" (${n.typ}) kommt mehrfach vor (alt ${altCount.get(key(n)) ?? 0}, neu ${neuCount.get(key(n)) ?? 0}); es wird nicht zugeordnet`);
            }
            continue;
        }
        const o = altByKey.get(key(n));
        if (o) {
            partner.set(n, o);
            used.add(o);
        }
    }
    for (const [altOz, neuOz] of Object.entries(umnummer)) {
        const o = altByOz.get(altOz), n = neu.find(k => k.typ === 'position' && k.oz === neuOz);
        if (!o || !n || used.has(o) || partner.has(n)) {
            melde('umnummerierung-unbekannt', 'error', altOz, `Umnummerierung "${altOz}" → "${neuOz}" passt nicht: eine der beiden Positionen fehlt oder ist schon zugeordnet`);
            continue;
        }
        partner.set(n, o);
        used.add(o);
        melde('umnummerierung-angewendet', 'warning', neuOz, `Position "${altOz}" heißt jetzt "${neuOz}" (bestätigt); die PositionId bleibt`);
    }
    const idOf = new Map();
    const unmatchedNew = [...neu.filter(n => n.typ === 'position' && !partner.has(n))];
    const unmatchedOld = alt.filter(k => k.typ === 'position' && !used.has(k));
    const result = [];
    const hinweisKey = (n, parentId) => `${parentId}|${n.typ}|${n.reihenfolge}|${n.kurztext}|${n.langtext}`;
    const altHinweise = new Map(alt.filter(k => k.typ === 'hinweistext' || k.typ === 'vorbemerkung').map(k => [hinweisKey(k, k.parentId ?? ''), k]));
    const parentOf = new Map(neu.map(n => [n.id, n]));
    let zugeordnet = 0, geaendert = 0;
    for (const n of neu) {
        let id;
        const o = partner.get(n);
        if (o) {
            id = o.id;
            zugeordnet++;
        }
        else if (n.typ === 'hinweistext' || n.typ === 'vorbemerkung') {
            const parentNew = n.parentId ? parentOf.get(n.parentId) : undefined;
            const parentId = parentNew ? (idOf.get(parentNew) ?? '') : '';
            const same = altHinweise.get(hinweisKey(n, parentId));
            if (same && !used.has(same)) {
                used.add(same);
                id = same.id;
                zugeordnet++;
            }
            else
                id = newId();
        }
        else
            id = newId();
        idOf.set(n, id);
        const parentNew = n.parentId ? parentOf.get(n.parentId) : undefined;
        result.push({ ...n, id, parentId: parentNew ? idOf.get(parentNew) : null });
        if (!o) {
            if (n.typ === 'position') { }
            else if (STRUKTUR.has(n.typ))
                melde('knoten-neu', 'warning', n.oz, `${n.typ} "${n.oz}" ist neu`);
            continue;
        }
        if (n.typ === 'position' && o.position && n.position) {
            const diffs = [];
            if (o.kurztext !== n.kurztext)
                diffs.push('Kurztext');
            if (o.langtext !== n.langtext)
                diffs.push('Langtext');
            if (o.position.vertragsmenge !== n.position.vertragsmenge)
                diffs.push(`Vertragsmenge (${o.position.vertragsmenge} → ${n.position.vertragsmenge})`);
            if (o.position.positionsart !== n.position.positionsart)
                diffs.push('Positionsart');
            if (o.position.ep !== n.position.ep && o.position.ep !== null)
                diffs.push('EP');
            if (o.position.einheit !== n.position.einheit) {
                melde('einheit-geaendert', 'error', n.oz, `Position "${n.oz}": Einheit ${o.position.einheit} → ${n.position.einheit}; bereits erfasste Leistungsstände sind in der alten Einheit`);
            }
            if (diffs.length) {
                geaendert++;
                melde('position-geaendert', 'warning', n.oz, `Position "${n.oz}" hat sich geändert: ${diffs.join(', ')} (der Original-Import bleibt unverändert, dies ist ein neuer Import)`);
            }
            const parentWas = alt.find(k => k.id === o.parentId), parentNow = parentNew;
            if (parentWas && parentNow && parentWas.oz !== parentNow.oz)
                melde('elternknoten-geaendert', 'warning', n.oz, `Position "${n.oz}" steht jetzt unter "${parentNow.oz}" statt unter "${parentWas.oz}"`);
        }
    }
    const suggested = new Set();
    for (const n of unmatchedNew) {
        const cands = unmatchedOld.filter(o => !suggested.has(o) && o.kurztext === n.kurztext && o.position.einheit === n.position.einheit && o.position.vertragsmenge === n.position.vertragsmenge && !neuOzSet.has(o.oz));
        if (cands.length === 1) {
            suggested.add(cands[0]);
            melde('umnummerierung-moeglich', 'warning', n.oz, `Position "${n.oz}" ist neu; "${cands[0].oz}" ist entfallen und hat denselben Kurztext, dieselbe Einheit und Menge: Umnummerierung? Nicht zugeordnet, bis ein Mensch es bestätigt`);
        }
        melde('position-neu', 'warning', n.oz, `Position "${n.oz}" ist neu (neue PositionId)`);
    }
    const entfallene = alt.filter(k => !used.has(k) && (k.typ === 'position' || STRUKTUR.has(k.typ) || k.typ === 'lv'));
    for (const o of entfallene) {
        if (o.typ === 'position')
            melde('position-entfallen', 'warning', o.oz, `Position "${o.oz}" kommt im neuen Export nicht mehr vor; sie wird nicht gelöscht, ihr Leistungsstand bleibt`);
        else
            melde('knoten-entfallen', 'warning', o.oz, `${o.typ} "${o.oz}" kommt im neuen Export nicht mehr vor`);
    }
    return { knoten: result, entfallene, meldungen, stats: { zugeordnet, neu: unmatchedNew.length, entfallen: entfallene.filter(k => k.typ === 'position').length, geaendert } };
}

},
"src/lv/in-memory-lv-repository.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryLvRepository = void 0;
const nachtrag_ts_1 = require("./nachtrag.js");
const lv_repository_ts_1 = require("./lv-repository.js");
class InMemoryLvRepository {
    #lv = new Map();
    async ladeBestand(kommission) {
        const s = this.#lv.get(kommission);
        if (!s)
            return null;
        const current = s.imports.find(i => i.meta.id === s.aktuell);
        return structuredClone({
            kommission, imports: s.imports.map(i => i.meta), aktuellerImportId: s.aktuell, knoten: current.knoten,
            entfallene: (0, lv_repository_ts_1.entfalleneKnoten)(s.imports.filter(i => i.meta.id !== s.aktuell).map(i => i.knoten), current.knoten), eintraege: s.eintraege,
        });
    }
    async speichereImport(meta, knoten, erwartetAktuell) {
        if (!(0, lv_repository_ts_1.istKommission)(meta.kommission))
            throw new lv_repository_ts_1.LvRepositoryError('kommission-ungueltig', `"${meta.kommission}" ist keine vierstellige KOM-Nr.`);
        const problem = (0, lv_repository_ts_1.pruefeBaum)(knoten);
        if (problem)
            throw new lv_repository_ts_1.LvRepositoryError('knoten-ungueltig', problem);
        const s = this.#lv.get(meta.kommission);
        const aktuell = s?.aktuell ?? null;
        if (aktuell !== erwartetAktuell)
            throw new lv_repository_ts_1.LvRepositoryError('vorgaenger-geaendert', `erwartet ${erwartetAktuell ?? 'kein Import'}, aktuell ${aktuell ?? 'kein Import'}`);
        if (s?.imports.some(i => i.meta.sha256 === meta.sha256))
            throw new lv_repository_ts_1.LvRepositoryError('import-doppelt', `Die Datei (SHA-256 ${meta.sha256.slice(0, 12)}) wurde für ${meta.kommission} schon importiert`);
        if (s?.imports.some(i => i.meta.id === meta.id))
            throw new lv_repository_ts_1.LvRepositoryError('import-doppelt', `Import-ID ${meta.id} gibt es schon`);
        const entry = { meta: structuredClone(meta), knoten: structuredClone([...knoten]) };
        if (s) {
            s.imports.push(entry);
            s.aktuell = meta.id;
        }
        else
            this.#lv.set(meta.kommission, { imports: [entry], aktuell: meta.id, eintraege: [], nachtraege: [] });
    }
    async haengeLeistungsstandAn(kommission, eintrag) {
        const s = this.#lv.get(kommission);
        if (!s)
            throw new lv_repository_ts_1.LvRepositoryError('kommission-unbekannt', `Für ${kommission} gibt es noch keinen Import`);
        if (s.eintraege.some(e => e.id === eintrag.id))
            throw new lv_repository_ts_1.LvRepositoryError('eintrag-doppelt', `Eintrag ${eintrag.id} gibt es schon`);
        const known = s.imports.some(i => i.knoten.some(k => k.id === eintrag.positionId && k.typ === 'position')) || s.nachtraege.some(p => p.id === eintrag.positionId);
        if (!known)
            throw new lv_repository_ts_1.LvRepositoryError('position-unbekannt', `Position ${eintrag.positionId} gibt es weder in einem Import noch als Nachtragsposition von ${kommission}`);
        s.eintraege.push(structuredClone(eintrag));
    }
    async ladeNachtragspositionen(kommission) {
        const s = this.#lv.get(kommission);
        if (!s)
            return [];
        return structuredClone([...s.nachtraege].sort((a, b) => a.nachtragNr - b.nachtragNr || a.positionNr - b.positionNr));
    }
    async haengeNachtragspositionAn(kommission, position) {
        const s = this.#lv.get(kommission);
        if (!s)
            throw new lv_repository_ts_1.LvRepositoryError('kommission-unbekannt', `Für ${kommission} gibt es noch keinen Import`);
        const problem = (0, lv_repository_ts_1.pruefeNachtragsposition)(kommission, position);
        if (problem)
            throw new lv_repository_ts_1.LvRepositoryError('nachtragsposition-ungueltig', problem);
        if (s.nachtraege.some(p => p.id === position.id))
            throw new lv_repository_ts_1.LvRepositoryError('nachtragsposition-doppelt', `Nachtragsposition ${position.id} gibt es schon`);
        if (s.nachtraege.some(p => p.nachtragNr === position.nachtragNr && p.status === 'VERSENDET'))
            throw new lv_repository_ts_1.LvRepositoryError('nachtragsposition-gesperrt', `Nachtrag ${position.nachtragNr} ist versendet`);
        if (s.nachtraege.some(p => p.nachtragNr === position.nachtragNr && p.positionNr === position.positionNr)) {
            throw new lv_repository_ts_1.LvRepositoryError('nachtragsposition-doppelt', `Nachtrag ${position.nachtragNr}, Position ${position.positionNr} gibt es schon`);
        }
        s.nachtraege.push(structuredClone(position));
    }
    async ersetzeNachtragspositionen(kommission, positionen) {
        const s = this.#lv.get(kommission);
        if (!s)
            throw new lv_repository_ts_1.LvRepositoryError('kommission-unbekannt', `Für ${kommission} gibt es noch keinen Import`);
        const ids = new Set(), nummern = new Set();
        for (const p of positionen) {
            const problem = (0, lv_repository_ts_1.pruefeNachtragsposition)(kommission, p);
            if (problem)
                throw new lv_repository_ts_1.LvRepositoryError('nachtragsposition-ungueltig', problem);
            if (ids.has(p.id))
                throw new lv_repository_ts_1.LvRepositoryError('nachtragsposition-doppelt', `Nachtragsposition ${p.id} kommt mehrfach vor`);
            ids.add(p.id);
            const nr = `${p.nachtragNr}.${p.positionNr}`;
            if (nummern.has(nr))
                throw new lv_repository_ts_1.LvRepositoryError('nachtragsposition-doppelt', `Nachtrag ${p.nachtragNr}, Position ${p.positionNr} kommt mehrfach vor`);
            nummern.add(nr);
        }
        const mitLeistungsstand = new Set(s.eintraege.map(e => e.positionId));
        const verboten = (0, nachtrag_ts_1.pruefeNachtragAenderung)(s.nachtraege, positionen, mitLeistungsstand);
        if (verboten)
            throw new lv_repository_ts_1.LvRepositoryError('nachtragsposition-gesperrt', verboten);
        s.nachtraege = structuredClone([...positionen]);
    }
}
exports.InMemoryLvRepository = InMemoryLvRepository;

}
};
  const cache = {};
  const resolve = (from, spec) => { const parts = from.split('/').slice(0, -1); for (const p of spec.split('/')) { if (p === '..') parts.pop(); else if (p !== '.') parts.push(p); } return parts.join('/'); };
  function load(id) {
    if (cache[id]) return cache[id].exports;
    if (!defs[id]) throw new Error('StundenzettelApp: missing module ' + id);
    const module = cache[id] = { exports: {} };
    defs[id]((spec) => load(resolve(id, spec)), module.exports, module);
    return module.exports;
  }
  globalThis.LvApp = Object.freeze(Object.assign({}, load("preview/lv-app.js"), { css: ":root, :host, .pl-app, .lv-app {\n  color-scheme: light;\n  \n  --ink: #0f1f25; --muted: #2f4539;\n  --paper: #f5f7f4; --panel: #fff; --band: #eef3ef;\n  \n  --line: #c8d7cc; --line-soft: #e3ebe5; --line-strong: #5a7165;\n  \n  --card-line: var(--line);\n  \n  --teal: #08574f; --teal-d: #063f39; --lime: #d5f28a; --on-teal: #fff; --focus: #063f39;\n  \n  --ok-bg: #e5f3e9; --ok-ink: #14452d;\n  --note-bg: #fff6e8; --note-ink: #4f2c08; --note-line: #86500f;\n  --stoer: #8e2616; --stoer-soft: #f6d9d2; --on-stoer: #fff;\n  \n  --r-control: 10px; --r-card: 12px; --r-pill: 999px;\n  \n  --s1: 4px; --s2: 8px; --s3: 12px; --s4: 16px; --s5: 24px; --s6: 32px;\n  \n  --row-dense: 26px; --control-dense: 24px;\n  font-family: \"Segoe UI Variable Text\", \"Segoe UI\", system-ui, -apple-system, BlinkMacSystemFont, sans-serif;\n}\n@media (max-width: 760px) {\n  :root, :host, .pl-app, .lv-app { --card-line: #7b9487; }\n}\n.btn-primary, .primary, .lv-primary,\n.btn-secondary, .btn-outline, .outline, .lv-btn, .ac01-add, .ac01-add-event, .ac01-jump button, .ac01-photo-btn {\n  display: inline-flex; align-items: center; justify-content: center; gap: var(--s2);\n  min-height: 44px; padding: 0 18px; border: 1px solid var(--teal); border-radius: var(--r-control);\n  font-size: 14px; font-weight: 700; line-height: 1.2; text-align: center; cursor: pointer;\n  transition: background-color .15s, border-color .15s;\n}\n.btn-primary, .primary, .lv-primary { background: var(--teal); color: var(--on-teal); box-shadow: none; }\n.btn-primary:hover, .primary:hover, .lv-primary:hover { background: var(--teal-d); border-color: var(--teal-d); }\n.btn-secondary, .btn-outline, .outline, .lv-btn, .ac01-add, .ac01-add-event, .ac01-jump button, .ac01-photo-btn { background: var(--panel); color: var(--teal-d); }\n.btn-secondary:hover, .btn-outline:hover, .outline:hover, .lv-btn:hover, .ac01-add:hover, .ac01-add-event:hover, .ac01-jump button:hover, .ac01-photo-btn:hover { background: var(--ok-bg); }\n.btn-primary:disabled, .primary:disabled, .lv-primary:disabled,\n.btn-secondary:disabled, .btn-outline:disabled, .outline:disabled, .lv-btn:disabled, .ac01-add:disabled, .ac01-add-event:disabled { opacity: .55; cursor: not-allowed; }\n.btn-link, .text-action, .lv-link, .quiet, .ac01-remove, .back {\n  display: inline-flex; align-items: center; gap: var(--s1); min-height: 44px; padding: 0 var(--s2);\n  border: 0; border-radius: var(--r-control); background: transparent; color: var(--teal-d);\n  font-size: 14px; font-weight: 700; text-decoration: underline; text-underline-offset: 3px; cursor: pointer;\n}\n.btn-link:hover, .text-action:hover, .lv-link:hover, .quiet:hover, .ac01-remove:hover, .back:hover { background: var(--ok-bg); }\n.btn-link.danger, .quiet.danger, .lv-link.danger, .ac01-remove { color: var(--stoer); }\n.btn-link.danger:hover, .quiet.danger:hover, .lv-link.danger:hover, .ac01-remove:hover { background: var(--stoer-soft); }\n.btn-icon, .lv-edit {\n  display: inline-flex; align-items: center; justify-content: center; width: 44px; height: 44px; min-height: 44px; padding: 0;\n  border: 1px solid var(--teal); border-radius: var(--r-control); background: var(--panel); color: var(--teal-d); cursor: pointer;\n}\n.btn-icon:hover, .lv-edit:hover { background: var(--ok-bg); }\n.lv-segs, .seg, .case-seg, .tabs {\n  display: inline-flex; flex-wrap: wrap; border: 1px solid var(--line-strong); border-radius: var(--r-control); overflow: hidden; background: var(--panel);\n}\n.lv-seg, .segbtn, .case-seg button, .tabs button {\n  display: inline-flex; align-items: center; justify-content: center; gap: var(--s2); min-height: 44px; padding: 0 var(--s4);\n  border: 0; border-radius: 0; background: transparent; color: var(--ink); font-size: 14px; font-weight: 600; line-height: 1.2; cursor: pointer;\n}\n.lv-seg + .lv-seg, .segbtn + .segbtn, .case-seg button + button, .tabs button + button { border-left: 1px solid var(--line-strong); }\n.lv-seg:hover, .segbtn:hover, .case-seg button:hover, .tabs button:hover { background: var(--ok-bg); }\n.lv-seg[aria-pressed=\"true\"], .segbtn[aria-pressed=\"true\"], .case-seg button[aria-pressed=\"true\"], .tabs button[aria-selected=\"true\"] { background: var(--teal); color: var(--on-teal); }\n.lv-seg:focus-visible, .segbtn:focus-visible, .case-seg button:focus-visible, .tabs button:focus-visible { outline: 3px solid var(--focus); outline-offset: -3px; }\n.lv-seg:disabled, .segbtn:disabled, .case-seg button:disabled, .tabs button:disabled { opacity: .55; cursor: not-allowed; }\n.chip, .badge, .count-pill, .tag, .lv-chip, .ac01-status, .st-state, .ac01-chip {\n  display: inline-flex; align-items: center; gap: var(--s1); min-height: 24px; padding: 2px 10px;\n  border: 1px solid var(--line); border-radius: var(--r-pill); background: var(--band); color: var(--muted);\n  font-size: 12px; font-weight: 700; line-height: 1.3;\n}\n.chip.ok, .tag.ok, .lv-chip.ok, .ac01-status, .ac01-chip, .st-state[data-mode=\"saved\"] { background: var(--ok-bg); border-color: var(--ok-ink); color: var(--ok-ink); }\n.chip.warn, .badge.orange, .tag.warn, .lv-chip.warn, .ac01-status.is-incomplete, .st-state[data-mode=\"dirty\"] { background: var(--note-bg); border-color: var(--note-line); color: var(--note-ink); }\n.chip.bad, .badge.red, .tag.stoer { background: var(--stoer-soft); border-color: var(--stoer); color: var(--stoer); }\n.callout, .legacy-banner, .draft-notice, .notice, .ac01-row-note, .ac01-missing, .note, .bh-hints, .lv-warn, .lv-error, .form-message, .save-confirmation, .ac01-savebar p[data-dirty=\"true\"] {\n  padding: 10px 14px; border: 1px solid var(--line); border-radius: var(--r-control); background: var(--band); color: var(--ink); font-size: 13px; line-height: 1.5;\n}\n.callout.warn, .legacy-banner, .draft-notice, .notice, .ac01-row-note, .ac01-missing, .note, .bh-hints, .lv-warn, .ac01-savebar p[data-dirty=\"true\"] { background: var(--note-bg); border-color: var(--note-line); color: var(--note-ink); }\n.callout.ok, .save-confirmation, .note.ok, .bh-hints.bh-ok, .form-message { background: var(--ok-bg); border-color: var(--ok-ink); color: var(--ok-ink); }\n.callout.bad, .lv-error, .form-message.error { background: var(--stoer-soft); border-color: var(--stoer); color: var(--stoer); }\n.card, .panel, .metric, .detail-card, .side-card, .draft-paper, .ts-source, .ac01-block, .ac01-report-area, .pl-card, .lv-scroll {\n  background: var(--panel); border: 1px solid var(--card-line); border-radius: var(--r-card);\n}\n.inset, .ac01-employee, .ac01-event, .ac01-picker-group, .ac01-picker, .ac01-bulk, .ac01-experiment, .pl-card .list.events li, .draft-paper .content-block {\n  background: var(--band); border: 1px solid var(--card-line); border-radius: var(--r-control);\n}\n.eyebrow, .metric small, .wd-preview dt, .ts-figures dt, .ac01-stat small, .ac01-disruption-group h4 {\n  font-size: 12px; font-weight: 700; letter-spacing: 0; text-transform: none; color: var(--muted);\n}\ninput:not([type=\"checkbox\"]):not([type=\"radio\"]):not([type=\"range\"]):not([type=\"file\"]):not([type=\"color\"]), select, textarea {\n  border: 1px solid var(--line-strong); border-radius: var(--r-control); background: var(--panel); color: var(--ink); min-height: 44px; padding: var(--s2) var(--s3);\n}\ntextarea { min-height: 88px; }\n[data-tip] { position: relative; }\n[data-tip]::after {\n  content: attr(data-tip); position: absolute; z-index: 20; right: calc(100% + 8px); top: 50%; transform: translateY(-50%);\n  width: max-content; max-width: min(220px, 55vw); padding: 6px 10px; border-radius: var(--r-control, 8px); background: var(--ink); color: var(--panel);\n  font-size: 12px; font-weight: 600; line-height: 1.3; white-space: normal; text-align: left; pointer-events: none; opacity: 0; visibility: hidden;\n}\n[data-tip]:is(:hover, :focus-visible)::after { opacity: 1; visibility: visible; }\n[data-tip][data-tip-pos=\"below\"]::after { right: auto; left: 0; top: calc(100% + 8px); transform: none; }\n@media (prefers-reduced-motion: no-preference) { [data-tip]::after { transition: opacity .12s ease; } }\n@media (hover: none) { [data-tip]:hover:not(:focus-visible)::after { opacity: 0; visibility: hidden; } }\n.kompakt .btn-primary, .kompakt .primary, .kompakt .lv-primary, .kompakt .btn-secondary, .kompakt .lv-btn, .kompakt .btn-link, .kompakt .lv-link, .kompakt .quiet,\n.kompakt .segbtn, .kompakt .lv-seg { min-height: var(--control-dense); height: auto; padding: 0 var(--s2); font-size: 12px; gap: var(--s1); }\n.kompakt .btn-icon, .kompakt .lv-edit { width: var(--control-dense); height: var(--control-dense); min-height: var(--control-dense); border-radius: 6px; }\n@media (prefers-color-scheme: dark) {\n  .lv-app[data-scheme=\"auto\"] {\n    color-scheme: dark;\n    --ink: #f4faf6; --muted: #c4d4ca; --line: #6f867a; --line-soft: #53695d; --line-strong: #9bb1a5;\n    --paper: #11191a; --panel: #172123; --band: #1d2a2c;\n    --teal: #6cd0bf; --teal-d: #8fe0d1; --lime: #b5d96a; --focus: #9fe3d5; --on-teal: #0b1d1a;\n    --stoer: #f6a090; --stoer-soft: #4a2520; --note-bg: #2b2418; --note-ink: #f8e6c8; --note-line: #d29a4c; --ok-bg: #1f3a2c; --ok-ink: #d3f2e0;\n  }\n}\n* { box-sizing: border-box; }\n.lv-app { background: var(--paper); color: var(--ink); font-size: 14px; line-height: 1.45; font-variant-numeric: tabular-nums; padding-bottom: var(--s6); }\n.lv-app.standalone { min-height: 100vh; padding: var(--s5) var(--s6) var(--s6); }\n.lv-app ::selection { background: var(--lime); color: #14252c; }\n.lv-app :is(input, textarea, button, select):focus-visible { outline: 3px solid var(--focus); outline-offset: 2px; }\n.lv-app input, .lv-app textarea, .lv-app button { accent-color: var(--teal); font: inherit; }\n.lv-app h1 { font-size: 22px; letter-spacing: -.01em; margin: 0 0 var(--s1); }\n.lv-app h2 { font-size: 16px; margin: 0; }\n.lv-app h3 { font-size: 14px; margin: var(--s5) 0 var(--s2); }\n.sr-only, .lv-live { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }\n.lv-lead { margin: 0 0 var(--s3); color: var(--muted); max-width: 72ch; }\n.lv-bar-tools { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--s2) var(--s4); margin: var(--s4) 0; }\n.lv-count { font-weight: 700; margin-inline-start: var(--s1); }\n.lv-all { display: flex; flex-wrap: wrap; gap: var(--s2); }\n.lv-all .lv-btn, .lv-nt-actions-row .lv-btn { display: inline-flex; align-items: center; gap: var(--s2); }\n.lv-btn.armed, .lv-btn.armed:hover { color: var(--note-ink); background: var(--note-bg); outline: 2px solid var(--note-line); outline-offset: 0; font-weight: 700; }\n.lv-link.armed { color: var(--note-ink); background: var(--note-bg); outline: 2px solid var(--note-line); outline-offset: 0; border-radius: 4px; padding-inline: var(--s2); text-decoration: none; font-weight: 700; }\n.lv-saved { background: var(--ok-bg); color: var(--ok-ink); padding: var(--s2) var(--s3); border-radius: 6px; margin: 0 0 var(--s3); }\n.lv-layout { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--s4); align-items: start; container: lv-table / inline-size; }\n.lv-scroll {overflow-x: auto; border: 1px solid var(--line-strong); scrollbar-color: var(--line-strong) transparent;}\n.lv-table { width: 100%; border-collapse: collapse; min-width: 860px; }\n.lv-table thead th { text-align: left; font-size: 12px; color: var(--ink); font-weight: 700; padding: var(--s3) var(--s3); border-bottom: 2px solid var(--line-strong); background: var(--panel); position: sticky; top: 0; }\n.lv-table td, .lv-table tbody th { padding: var(--s2) var(--s3); border-bottom: 1px solid var(--line); vertical-align: top; text-align: left; font-weight: 400; }\n.lv-oz { font-weight: 600; color: var(--muted); white-space: nowrap; }\n.lv-table thead th:first-child { white-space: nowrap; }\n.lv-group th { background: var(--band); font-weight: 600; }\n.lv-group.l0 th, .lv-group.l0 .lv-groupinfo { background: var(--panel); }\n.lv-group.l0 th { font-size: 15px; }\n.lv-group.l0 .lv-toggle { font-weight: 800; }\n.lv-group.l1 .lv-toggle { font-weight: 700; }                \n.lv-group.l2 .lv-toggle { font-weight: 600; }                \n.lv-group.l0 { border-top: 2px solid var(--line-strong); }\n.lv-group.l0:first-child { border-top: 0; }\n.lv-group.l2 th { padding-left: var(--s5); background: var(--panel); }\n.lv-group.l2 { border-top: 1px solid var(--line); }\n.lv-group.l1 { border-top: 1px solid var(--line-strong); }\n.lv-groupinfo { color: var(--muted); font-size: 12px; text-align: right; background: var(--band); }\n.lv-group.l2 .lv-groupinfo { background: var(--panel); }\n.lv-toggle { display: inline-flex; align-items: baseline; gap: var(--s2); border: 0; background: none; color: inherit; font-weight: 600; cursor: pointer; padding: var(--s1) 0; min-height: 28px; text-align: left; }\n.lv-note td { color: var(--muted); font-style: italic; font-size: 13px; padding-top: var(--s1); padding-bottom: var(--s1); }\n.lv-pos.open td, .lv-pos.open th { background: var(--note-bg); }\n.lv-text { min-width: 20ch; }\n.lv-name { margin-right: var(--s2); }\n.lv-menge, .lv-stand, .lv-ep, .lv-gp { white-space: nowrap; }\n.lv-ep, .lv-gp { text-align: right; }\n.lv-stand small { display: block; color: var(--muted); font-size: 12px; }\n.lv-none { color: var(--muted); }\n.lv-anz { min-width: 11ch; white-space: nowrap; }\n.lv-bar { display: inline-block; width: 56px; height: 8px; border-radius: 4px; background: var(--line-soft); vertical-align: middle; margin-right: var(--s2); overflow: hidden; }\n.lv-bar > span { display: block; height: 100%; background: var(--teal); }\n.lv-pct { color: var(--muted); font-size: 13px; }\n.lv-act { text-align: right; }\n.lv-table td.lv-act { width: 1%; white-space: nowrap; }\n.lv-table .lv-group th, .lv-table .lv-group td { vertical-align: middle; }\n.lv-chip {margin-right: var(--s1); white-space: nowrap;}\n.lv-empty { color: var(--muted); padding: var(--s5); text-align: center; }\n.lv-foot { color: var(--muted); font-size: 13px; max-width: 90ch; margin: var(--s4) 0 0; }\n.lv-panel-wrap { position: fixed; inset: 0; z-index: 1000; }\n.lv-scrim { position: absolute; inset: 0; background: rgba(20, 37, 44, 0.45); }\n.lv-panel { position: absolute; top: 0; right: 0; bottom: 0; width: min(460px, 100vw); display: block; overflow: auto; overscroll-behavior: contain; scrollbar-color: var(--line-strong) transparent; background: var(--panel); color: var(--ink); border-left: 2px solid var(--line-strong); box-shadow: -12px 0 28px rgba(0, 0, 0, 0.22); padding: var(--s4); }\n.lv-panel.enter { animation: lv-slide-in 0.2s ease-out; }\n@keyframes lv-slide-in { from { transform: translateX(100%); } to { transform: translateX(0); } }\n@media (prefers-reduced-motion: reduce) { .lv-panel.enter { animation: none; } }\n.lv-closebtn { display: inline-flex; align-items: center; gap: var(--s2); }\n.lv-confirm { display: flex; align-items: center; gap: var(--s3); flex-wrap: wrap; margin: var(--s3) calc(-1 * var(--s4)) var(--s3); padding: var(--s3) var(--s4); background: var(--note-bg); color: var(--note-ink); border-block: 2px solid var(--note-line); font-weight: 600; }\n.lv-confirm span { flex: 1 1 100%; }\n.lv-ico { flex: none; }\n.lv-chev { display: inline-flex; width: 1.4em; color: var(--teal-d); align-self: center; }\n.lv-phead { display: flex; justify-content: space-between; align-items: center; gap: var(--s3); }\n.lv-pos-title { margin: var(--s2) 0 var(--s3); font-weight: 600; }\n.lv-facts { display: grid; grid-template-columns: 1fr 1fr; gap: var(--s3); margin: 0 0 var(--s3); }\n.lv-facts dt { font-size: 12px; color: var(--muted); }\n.lv-facts dd { margin: 0; font-weight: 600; }\n.lv-facts-wide { grid-column: 1 / -1; }\n.lv-facts-wide dd { font-weight: 400; overflow-wrap: anywhere; }\n.lv-note-p { color: var(--muted); font-size: 13px; margin: var(--s2) 0; }\n#lv-form, #lv-nt-form { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--s3); }\n#lv-form label, #lv-nt-form label { display: grid; gap: var(--s1); font-weight: 600; font-size: 13px; min-width: 0; }\n#lv-form label small, #lv-nt-form label small { font-weight: 400; color: var(--muted); }\n#lv-form input, #lv-form textarea, #lv-nt-form input, #lv-nt-form textarea, #lv-nt-form select {width: 100%; min-width: 0;; caret-color: var(--teal-d);; padding: var(--s2) var(--s3);; color: var(--ink);; font-weight: 400; font-size: 14px;}\n.lv-pbtn { display: flex; gap: var(--s3); flex-wrap: wrap; }\n.lv-checks p, .lv-error, .lv-warn {margin: var(--s1) 0; }\n.lv-hist { list-style: none; margin: 0; padding: 0; display: grid; gap: var(--s3); }\n.lv-hist li { border-bottom: 1px solid var(--line); padding-bottom: var(--s3); display: grid; gap: var(--s1); }\n.lv-hist li.old strong { text-decoration: line-through; color: var(--muted); }\n.lv-hist small { color: var(--muted); }\n.lv-hist .lv-link { justify-self: start; }\n@media (prefers-reduced-motion: no-preference) { .lv-bar > span { transition: width .2s ease; } }\n.lv-sub, .lv-short { display: none; }\n.lv-pos { scroll-margin-top: var(--s2); }\n@media (max-width: 640px) {\n  .lv-app.standalone { padding: var(--s4); }\n  .lv-seg {padding-inline: var(--s3);}\n}\n@container lv-table (max-width: 860px) {\n  .lv-table { min-width: 0; }\n  \n  \n  .lv-table :is(thead th:nth-child(3), thead th:nth-child(4), thead th:nth-child(5), thead th:nth-child(7), td.lv-menge, td.lv-ep, td.lv-gp, td.lv-anz) { width: 0; max-width: 0; padding: 0; border: 0; overflow: hidden; font-size: 0; line-height: 0; }\n  .lv-table :is(td.lv-menge, td.lv-ep, td.lv-gp, td.lv-anz) * { font-size: 0; }\n  .lv-sub { display: block; color: var(--muted); font-size: 12px; }\n  .lv-long { display: none; }\n  .lv-short { display: inline; }\n  .lv-table { font-size: 13px; }\n  .lv-stand, .lv-stand small { white-space: normal; }\n  .lv-oz { font-size: 12px; }\n  .lv-text { min-width: 0; }\n  .lv-name { overflow-wrap: anywhere; hyphens: auto; }\n  .lv-table td, .lv-table tbody th { padding-inline: 6px; }\n  .lv-groupinfo { font-size: 0; padding: 0; }                 \n  .lv-table td, .lv-table tbody th { padding-inline: var(--s2); }\n}\n@media (max-width: 640px), (pointer: coarse) {\n  .lv-btn, .lv-primary, .lv-seg, .lv-toggle { min-height: 44px; }\n  #lv-form input, #lv-nt-form :is(input, select) { min-height: 44px; }\n}\n.lv-nachtrag { margin-top: var(--s4); }\n.lv-nt-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: var(--s2); margin: 0 0 var(--s2); }\n.lv-nt-hint { color: var(--muted); font-size: 13px; max-width: 90ch; margin: 0 0 var(--s3); }\n.lv-nt-bar td { background: var(--panel); padding-block: var(--s3); }\n.lv-nt-actions-row { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: var(--s2) var(--s4); }\n.lv-nt-actions-row .lv-nt-sent { margin-inline-end: auto; }\n.lv-nt-sent small { color: var(--muted); font-size: 12px; }\n.lv-edit-pos { margin-inline-start: var(--s1); }\n@container lv-table (max-width: 860px) {\n  .lv-act .lv-edit { display: flex; margin-inline-start: auto; }\n  .lv-act .lv-edit-pos { margin-top: var(--s1); }\n}\n.lv-legend { display: flex; flex-wrap: wrap; gap: var(--s1) var(--s4); margin: var(--s2) 0 0; color: var(--muted); font-size: 12px; }\n.lv-legend span { display: inline-flex; align-items: center; gap: var(--s1); }\n.lv-legend .lv-ico { flex: none; }\n.lv-table tr.markiert > * { background: var(--ok-bg); }\n.lv-table tr.markiert { outline: 2px solid var(--teal); outline-offset: -2px; }\n.lv-table tr.enthaelt-markiert > * { background: var(--ok-bg); }\n.lv-table tr.enthaelt-markiert { outline: 2px dashed var(--teal); outline-offset: -2px; }\n.lv-app.kompakt { font-size: 12.5px; line-height: 1.3; padding-bottom: 0; }\n.kompakt :is(.lv-lead, .lv-foot, .lv-legend, tr.lv-note, .lv-nt-hint, [data-reset], .lv-stand small) { display: none; }\n.kompakt .lv-bar-tools { margin: 0; padding: 2px var(--s2); gap: var(--s1) var(--s3); }\n.kompakt .lv-saved { flex: 1 1 0; min-width: 0; margin: 0; padding: 2px var(--s2); font-size: 12px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }      \n.kompakt .lv-scroll { overflow: visible; border-width: 0 0 1px; }       \n.kompakt .lv-table { min-width: 0; }\n.kompakt .lv-table thead th { padding: 2px var(--s2); top: var(--lv-kopf, 0px); }        \n.kompakt .lv-table td, .kompakt .lv-table tbody th { height: var(--row-dense); padding: 0 var(--s2); vertical-align: middle; white-space: nowrap; }\n.kompakt .lv-text { width: 40%; max-width: 0; min-width: 0; overflow: hidden; text-overflow: ellipsis; }\n.kompakt .lv-toggle { min-height: var(--control-dense); padding: 0; align-items: center; }\n.kompakt .lv-group.l0 th { font-size: 13px; }\n.kompakt .lv-chip { min-height: 18px; padding: 0 6px; font-size: 11px; }\n.kompakt .lv-pct { font-size: 12px; }\n.kompakt .lv-bar { width: 36px; height: 6px; margin-right: var(--s1); }\n.kompakt .lv-anz { min-width: 0; }\n.kompakt .lv-edit-pos { margin-inline-start: var(--s1); }\n.kompakt .lv-nachtrag { margin-top: var(--s1); }\n.kompakt .lv-nt-actions { margin: 0; }\n.kompakt .lv-table .lv-nt-bar td { padding-block: 2px; white-space: normal; }" }, { build: "sha256:2fabe33a8773b706" }));
})();
