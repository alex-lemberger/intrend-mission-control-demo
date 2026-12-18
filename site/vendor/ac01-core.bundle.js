/* GENERATED FILE - do not edit. Source: mission-control-spfx, content sha256:a4c4268b9213dd44, src/compat/ac01-classic.js, src/core/index.js, src/compat/ac01-demo-api.js, src/demo/demo-data.js, src/behinderung/behinderungsanzeige.js, src/state/day-copy.js, src/state/day-review.js, src/state/breadcrumbs.js, src/state/stored-day.js, src/state/projekt-pult.js, src/planner/day-plan.js, src/state/day-edit.js, src/state/day-overview.js, src/timesheet/source.js, src/repository/day-report-repository.js, src/core/types.js, src/core/ids.js, src/core/time.js, src/core/factories.js, src/core/recognizer.js, src/core/summarize.js, src/core/prefill.js, src/core/bulk.js, src/core/directory.js, src/core/disruption.js, src/core/terms.js, src/behinderung/wording.js, src/planner/plan.js, src/lv/leistungsstand.js, src/lv/nachtrag.js, src/state/day-report.js.
 * Rebuild: node mission-control-spfx/scripts/build-classic-bundle.mjs --entry ac01-core <this file>
 * Synthetic prototype. Templates, hours and checks are drafts, not approved rules. */
(function () {
  'use strict';
  const defs = {
"src/compat/ac01-classic.js": function (require, exports, module) {
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaveConflictError = exports.planUebernahme = exports.tagBericht = exports.vorgaengeZuPositionen = exports.pultTag = exports.positionenZuTag = exports.positionZuLvRef = exports.pultSignale = exports.projektPult = exports.isStoredDayReport = exports.isIsoDate = exports.breadcrumbTrail = exports.ReviewError = exports.zurueckgeben = exports.freigeben = exports.markFertig = exports.reviewOf = exports.nextFreeDate = exports.copyDayReport = exports.createDemoData = exports.createAC01Demo = void 0;
__exportStar(require("../core/index.js"), exports);
var ac01_demo_api_ts_1 = require("./ac01-demo-api.js");
Object.defineProperty(exports, "createAC01Demo", { enumerable: true, get: function () { return ac01_demo_api_ts_1.createAC01Demo; } });
var demo_data_ts_1 = require("../demo/demo-data.js");
Object.defineProperty(exports, "createDemoData", { enumerable: true, get: function () { return demo_data_ts_1.createDemoData; } });
__exportStar(require("../behinderung/behinderungsanzeige.js"), exports);
var day_copy_ts_1 = require("../state/day-copy.js");
Object.defineProperty(exports, "copyDayReport", { enumerable: true, get: function () { return day_copy_ts_1.copyDayReport; } });
Object.defineProperty(exports, "nextFreeDate", { enumerable: true, get: function () { return day_copy_ts_1.nextFreeDate; } });
var day_review_ts_1 = require("../state/day-review.js");
Object.defineProperty(exports, "reviewOf", { enumerable: true, get: function () { return day_review_ts_1.reviewOf; } });
Object.defineProperty(exports, "markFertig", { enumerable: true, get: function () { return day_review_ts_1.markFertig; } });
Object.defineProperty(exports, "freigeben", { enumerable: true, get: function () { return day_review_ts_1.freigeben; } });
Object.defineProperty(exports, "zurueckgeben", { enumerable: true, get: function () { return day_review_ts_1.zurueckgeben; } });
Object.defineProperty(exports, "ReviewError", { enumerable: true, get: function () { return day_review_ts_1.ReviewError; } });
var breadcrumbs_ts_1 = require("../state/breadcrumbs.js");
Object.defineProperty(exports, "breadcrumbTrail", { enumerable: true, get: function () { return breadcrumbs_ts_1.breadcrumbTrail; } });
var stored_day_ts_1 = require("../state/stored-day.js");
Object.defineProperty(exports, "isIsoDate", { enumerable: true, get: function () { return stored_day_ts_1.isIsoDate; } });
Object.defineProperty(exports, "isStoredDayReport", { enumerable: true, get: function () { return stored_day_ts_1.isStoredDayReport; } });
var projekt_pult_ts_1 = require("../state/projekt-pult.js");
Object.defineProperty(exports, "projektPult", { enumerable: true, get: function () { return projekt_pult_ts_1.projektPult; } });
Object.defineProperty(exports, "pultSignale", { enumerable: true, get: function () { return projekt_pult_ts_1.pultSignale; } });
Object.defineProperty(exports, "positionZuLvRef", { enumerable: true, get: function () { return projekt_pult_ts_1.positionZuLvRef; } });
Object.defineProperty(exports, "positionenZuTag", { enumerable: true, get: function () { return projekt_pult_ts_1.positionenZuTag; } });
Object.defineProperty(exports, "pultTag", { enumerable: true, get: function () { return projekt_pult_ts_1.pultTag; } });
Object.defineProperty(exports, "vorgaengeZuPositionen", { enumerable: true, get: function () { return projekt_pult_ts_1.vorgaengeZuPositionen; } });
var day_plan_ts_1 = require("../planner/day-plan.js");
Object.defineProperty(exports, "tagBericht", { enumerable: true, get: function () { return day_plan_ts_1.tagBericht; } });
Object.defineProperty(exports, "planUebernahme", { enumerable: true, get: function () { return day_plan_ts_1.planUebernahme; } });
__exportStar(require("../state/day-edit.js"), exports);
__exportStar(require("../state/day-overview.js"), exports);
__exportStar(require("../timesheet/source.js"), exports);
var day_report_repository_ts_1 = require("../repository/day-report-repository.js");
Object.defineProperty(exports, "SaveConflictError", { enumerable: true, get: function () { return day_report_repository_ts_1.SaveConflictError; } });

},
"src/core/index.js": function (require, exports, module) {
"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.addDirectoryEntry = exports.applyBulk = exports.prefillEmployees = exports.isPristine = exports.summarize = exports.parseDemonstrationText = exports.newEvent = exports.newEmployee = exports.newAssignment = exports.employeeLabel = exports.normalizeName = exports.fromMinutes = exports.toMinutes = exports.nextId = void 0;
__exportStar(require("./types.js"), exports);
var ids_ts_1 = require("./ids.js");
Object.defineProperty(exports, "nextId", { enumerable: true, get: function () { return ids_ts_1.nextId; } });
var time_ts_1 = require("./time.js");
Object.defineProperty(exports, "toMinutes", { enumerable: true, get: function () { return time_ts_1.toMinutes; } });
Object.defineProperty(exports, "fromMinutes", { enumerable: true, get: function () { return time_ts_1.fromMinutes; } });
Object.defineProperty(exports, "normalizeName", { enumerable: true, get: function () { return time_ts_1.normalizeName; } });
Object.defineProperty(exports, "employeeLabel", { enumerable: true, get: function () { return time_ts_1.employeeLabel; } });
var factories_ts_1 = require("./factories.js");
Object.defineProperty(exports, "newAssignment", { enumerable: true, get: function () { return factories_ts_1.newAssignment; } });
Object.defineProperty(exports, "newEmployee", { enumerable: true, get: function () { return factories_ts_1.newEmployee; } });
Object.defineProperty(exports, "newEvent", { enumerable: true, get: function () { return factories_ts_1.newEvent; } });
var recognizer_ts_1 = require("./recognizer.js");
Object.defineProperty(exports, "parseDemonstrationText", { enumerable: true, get: function () { return recognizer_ts_1.parseDemonstrationText; } });
var summarize_ts_1 = require("./summarize.js");
Object.defineProperty(exports, "summarize", { enumerable: true, get: function () { return summarize_ts_1.summarize; } });
var prefill_ts_1 = require("./prefill.js");
Object.defineProperty(exports, "isPristine", { enumerable: true, get: function () { return prefill_ts_1.isPristine; } });
Object.defineProperty(exports, "prefillEmployees", { enumerable: true, get: function () { return prefill_ts_1.prefillEmployees; } });
var bulk_ts_1 = require("./bulk.js");
Object.defineProperty(exports, "applyBulk", { enumerable: true, get: function () { return bulk_ts_1.applyBulk; } });
var directory_ts_1 = require("./directory.js");
Object.defineProperty(exports, "addDirectoryEntry", { enumerable: true, get: function () { return directory_ts_1.addDirectoryEntry; } });
__exportStar(require("./disruption.js"), exports);
__exportStar(require("./terms.js"), exports);

},
"src/compat/ac01-demo-api.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAC01Demo = createAC01Demo;
const index_ts_1 = require("../core/index.js");
function createAC01Demo(data) {
    const { directory, demoPeople, yesterdayEntries, eventReasons } = data;
    const listStaff = (includeOffice) => directory.filter(entry => includeOffice || entry.group !== 'office');
    return {
        parse: index_ts_1.parseDemonstrationText, eventReasons, summarize: index_ts_1.summarize, toMinutes: index_ts_1.toMinutes, newEmployee: index_ts_1.newEmployee, newAssignment: index_ts_1.newAssignment, newEvent: index_ts_1.newEvent,
        applyBulk: index_ts_1.applyBulk, prefillEmployees: index_ts_1.prefillEmployees, isPristine: index_ts_1.isPristine, demoPeople, directory, listStaff, yesterdayEntries,
    };
}

},
"src/demo/demo-data.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDemoData = createDemoData;
const pad2 = (number) => String(number).padStart(2, '0');
const DISRUPTION_CATALOG = [
    { id: 'ST-001', group: 'Planung', label: 'Plan fehlt oder ist unvollständig', frequent: true },
    { id: 'ST-002', group: 'Planung', label: 'Planänderung nach Baubeginn', frequent: true },
    { id: 'ST-003', group: 'Planung', label: 'Koordination der Bauleitung fehlt' },
    { id: 'ST-004', group: 'Vorgewerke', label: 'Vorgewerk nicht fertig', frequent: true },
    { id: 'ST-005', group: 'Vorgewerke', label: 'Fremdgewerk blockiert den Arbeitsbereich', frequent: true },
    { id: 'ST-006', group: 'Logistik', label: 'Zugang zur Arbeitsfläche nicht möglich', frequent: true },
    { id: 'ST-007', group: 'Logistik', label: 'Aufzug oder Transportweg nicht verfügbar' },
    { id: 'ST-008', group: 'Material', label: 'Material nicht oder zu spät geliefert', frequent: true },
    { id: 'ST-009', group: 'Material', label: 'Lagerfläche fehlt' },
    { id: 'ST-010', group: 'Bauablauf', label: 'Unterbrechung durch den Auftraggeber', frequent: true },
    { id: 'ST-011', group: 'Bauablauf', label: 'Verschiebung des Terminplans' },
    { id: 'ST-012', group: 'Leistungsänderung', label: 'Zusätzliche Leistung angeordnet', frequent: true },
    { id: 'ST-013', group: 'Leistungsänderung', label: 'Geänderte Leistung angeordnet' },
    { id: 'ST-014', group: 'Baustellenbedingungen', label: 'Witterung außergewöhnlich' },
    { id: 'ST-015', group: 'Baustellenbedingungen', label: 'Baustelle nicht frei von Schmutz oder Wasser' },
    { id: 'ST-016', group: 'Gerüst und Einrichtung', label: 'Gerüst nicht bereit' },
    { id: 'ST-017', group: 'Zahlung und Abnahme', label: 'Abnahme verzögert' },
    { id: 'ST-018', group: 'Zahlung und Abnahme', label: 'Vorleistung nicht abgenommen' },
];
function createDemoData() {
    const directory = [
        ...Array.from({ length: 25 }, (_, i) => ({ id: `own-${pad2(i + 1)}`, group: 'own', label: `Demo-Person ${pad2(i + 1)}`, role: i < 3 ? 'Vorarbeiter' : 'Monteur' })),
        ...[1, 2].map((i) => ({ id: `office-${pad2(i)}`, group: 'office', label: `Demo-Büro ${pad2(i)}`, role: 'Büro' })),
        ...[['Alpha', 5], ['Bravo', 4], ['Charlie', 3]].flatMap(([firm, count]) => Array.from({ length: count }, (_, i) => ({ id: `sub-${firm.toLowerCase()}-${pad2(i + 1)}`, group: 'sub', firm, label: `${firm} Monteur-${i + 1}`, role: 'Monteur' }))),
    ];
    return {
        directory,
        demoPeople: directory.filter(entry => entry.group === 'own').map(entry => entry.label),
        yesterdayEntries: directory.filter(entry => entry.group === 'own').slice(0, 22),
        eventReasons: ['Baubehinderung', 'Stundenzettel', 'Bedenken', 'Nachtrag / Nachtragsposition', 'Sonstiges'],
        disruptionCatalog: DISRUPTION_CATALOG.map(entry => ({ ...entry })),
        categoryOptions: ['Wände', 'Decken', 'Spachteln', 'Deckenunterkonstruktion'],
        locationOptions: ['Erdgeschoss', 'Zweites Obergeschoss', 'Drittes Obergeschoss', 'Treppenhaus', 'Flur'],
    };
}

},
"src/behinderung/behinderungsanzeige.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LETTER_VARIANTS = exports.PERSONAL_TEXT = exports.PERIOD_LABELS = exports.FIXED_TEXT = void 0;
exports.letterText = letterText;
exports.proposeDetails = proposeDetails;
exports.proposeReasons = proposeReasons;
exports.createBehinderungsanzeigeDraft = createBehinderungsanzeigeDraft;
exports.buildBehinderungsanzeige = buildBehinderungsanzeige;
const disruption_ts_1 = require("../core/disruption.js");
const wording_ts_1 = require("./wording.js");
Object.defineProperty(exports, "FIXED_TEXT", { enumerable: true, get: function () { return wording_ts_1.FIXED_TEXT; } });
Object.defineProperty(exports, "PERIOD_LABELS", { enumerable: true, get: function () { return wording_ts_1.PERIOD_LABELS; } });
Object.defineProperty(exports, "PERSONAL_TEXT", { enumerable: true, get: function () { return wording_ts_1.PERSONAL_TEXT; } });
exports.LETTER_VARIANTS = [
    { id: 'formal', label: 'Formell', hint: 'Sachlich und trocken, nach der Vorlage.' },
    { id: 'persoenlich', label: 'Persönlich', hint: 'Für Auftraggeber, die wir kennen; weniger trocken (Platzhaltertext).' },
];
function letterText(variant) {
    return variant === 'persoenlich' ? { variant: 'persoenlich', text: wording_ts_1.PERSONAL_TEXT } : { variant: 'formal', text: wording_ts_1.FIXED_TEXT };
}
const dateDe = (iso) => (/^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso.split('-').reverse().join('.') : iso);
function proposeDetails(report, eventId) {
    const event = report.events.find(item => item.id === eventId);
    if (!event)
        return '';
    const lines = [
        event.location.trim() && `Ort / Bauteil: ${event.location.trim()}`,
        event.description.trim() && `Sachverhalt: ${event.description.trim()}`,
        `Festgestellt am: ${dateDe(report.date)}`,
    ];
    return lines.filter(Boolean).join('\n');
}
function proposeReasons(report, eventId, catalog) {
    const event = report.events.find(item => item.id === eventId);
    if (!event)
        return '';
    return (0, disruption_ts_1.splitReasons)(event.reasons).disruptionIds.map(id => (0, disruption_ts_1.disruptionLabel)(catalog, id)).join('\n');
}
function createBehinderungsanzeigeDraft(report, eventId, project, catalog, today = '') {
    if (!report.events.some(item => item.id === eventId))
        return null;
    return {
        variant: 'formal',
        source: { projectId: report.projectId, date: report.date, eventId },
        date: today.trim(),
        project: project.name.trim(),
        projectNo: (project.projectNo ?? '').trim(),
        recipient: (project.client ?? '').trim(),
        reasons: proposeReasons(report, eventId, catalog),
        details: proposeDetails(report, eventId),
        durationDays: '', restartDays: '', relocationDays: '', newCompletion: '', confirmBy: '',
    };
}
function buildBehinderungsanzeige(draft) {
    const hints = [];
    const need = (value, text) => { if (!value.trim())
        hints.push(text); };
    need(draft.date, 'Datum fehlt');
    need(draft.project, 'Bauvorhaben fehlt');
    need(draft.recipient, 'Empfänger / Adresse fehlt');
    const reasons = draft.reasons.split('\n').map(line => line.trim()).filter(Boolean);
    if (!reasons.length)
        hints.push('Kein Grund angegeben');
    need(draft.details, 'Einzelbegründung fehlt');
    need(draft.durationDays, 'Voraussichtliche Dauer fehlt');
    need(draft.newCompletion, 'Voraussichtlicher neuer Fertigstellungstermin fehlt');
    need(draft.confirmBy, 'Bestätigungsfrist fehlt');
    const { variant, text } = letterText(draft.variant);
    return {
        variant,
        text,
        title: text.title,
        date: draft.date,
        recipient: draft.recipient,
        intro: text.intro(draft.project),
        reasons,
        details: draft.details,
        periods: wording_ts_1.PERIOD_LABELS.map(([label, unit], index) => [label, [draft.durationDays, draft.restartDays, draft.relocationDays, draft.newCompletion][index], unit]),
        confirmBy: draft.confirmBy,
        hints,
        notes: [
            'ENTWURF: nicht rechtlich geprüft, nicht versendet, keine freigegebene Vorlage. Eine dokumentierte Behinderung begründet für sich keinen Anspruch.',
            'Fristen werden nicht berechnet; sie sind frei einzutragen.',
            ...(variant === 'persoenlich' ? ['Die Formulierung der persönlichen Variante ist ein Platzhaltertext, keine geprüfte oder freigegebene Vorlage.'] : []),
        ],
    };
}

},
"src/state/day-copy.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.copyDayReport = copyDayReport;
exports.nextFreeDate = nextFreeDate;
const factories_ts_1 = require("../core/factories.js");
function copyDayReport(report, date) {
    const source = structuredClone(report);
    return {
        projectId: source.projectId,
        date,
        events: [],
        extras: source.extras,
        employees: source.employees.map(({ id: _employeeId, assignments, ...person }) => {
            const { collapsed: _c, selected: _s, prefill: _p, ...data } = (0, factories_ts_1.newEmployee)({
                ...person,
                assignments: assignments.map(({ id: _assignmentId, ...assignment }) => (0, factories_ts_1.newAssignment)({ ...assignment, photos: [], locationDraft: '' }))
            });
            return data;
        })
    };
}
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
function nextFreeDate(takenDates, todayIso) {
    const taken = new Set(takenDates);
    const [y, m, d] = todayIso.split('-').map(Number);
    let ms = Date.UTC(y, m - 1, d);
    while (taken.has(iso(ms)))
        ms += 86_400_000;
    return iso(ms);
}

},
"src/state/day-review.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.zurueckgeben = exports.freigeben = exports.markFertig = exports.reviewOf = exports.ReviewError = void 0;
class ReviewError extends Error {
    constructor(message) { super(message); this.name = 'ReviewError'; }
}
exports.ReviewError = ReviewError;
const STATUSES = ['entwurf', 'fertig', 'freigegeben'];
const reviewOf = (report) => report.review && STATUSES.includes(report.review.status) ? report.review : { status: 'entwurf' };
exports.reviewOf = reviewOf;
function step(report, from, review) {
    const { status } = (0, exports.reviewOf)(report);
    if (!from.includes(status))
        throw new ReviewError(`step to ${review.status} is not possible from ${status}`);
    return { ...structuredClone(report), review };
}
const markFertig = (report, by, at) => step(report, ['entwurf'], { status: 'fertig', fertigVon: by, fertigAm: at });
exports.markFertig = markFertig;
const freigeben = (report, by, at) => step(report, ['fertig'], { ...(0, exports.reviewOf)(report), status: 'freigegeben', freigabeVon: by, freigabeAm: at });
exports.freigeben = freigeben;
const zurueckgeben = (report, reason, by, at) => step(report, ['fertig', 'freigegeben'], { status: 'entwurf', rueckgabeVon: by, rueckgabeAm: at, ...(reason.trim() ? { rueckgabeGrund: reason.trim() } : {}) });
exports.zurueckgeben = zurueckgeben;

},
"src/state/breadcrumbs.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.breadcrumbTrail = breadcrumbTrail;
function breadcrumbTrail({ view, workday, timesheet, projectName, dateText }) {
    const root = { label: 'Mission Control', go: 'dashboard' };
    const project = (id) => ({ label: projectName(id), go: `project:${id}` });
    switch (view) {
        case 'ac01': return workday ? [root, project(workday.projectId), { label: dateText(workday.date) }] : [root, { label: 'Baustellentag erfassen' }];
        case 'timesheet': return timesheet ? [root, project(timesheet.projectId), { label: 'Stundenzettel' }] : [root, { label: 'Stundenzettel' }];
        case 'planner': return [root, { label: 'Planer' }];
        case 'lv': return [root, { label: 'Projekt-PLS' }];
        case 'overview': return [root, { label: 'Gesamtansicht' }];
        default: return [{ label: 'Mission Control' }];
    }
}

},
"src/state/stored-day.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isIsoDate = isIsoDate;
exports.isStoredDayReport = isStoredDayReport;
const isText = (value) => typeof value === 'string';
function isIsoDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value))
        return false;
    const [y, m, d] = value.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
}
function isStoredDayReport(day, isValidDate = isIsoDate) {
    return Boolean(day) && isText(day.projectId) && isText(day.date) && isValidDate(day.date)
        && Array.isArray(day.employees) && day.employees.every((employee) => employee && isText(employee.name) && Array.isArray(employee.assignments))
        && Array.isArray(day.events) && day.events.every((event) => event && Array.isArray(event.reasons))
        && Boolean(day.extras) && ['equipment', 'material', 'contacts'].every(key => isText(day.extras[key]));
}

},
"src/state/projekt-pult.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vorgaengeZuPositionen = void 0;
exports.pultTag = pultTag;
exports.projektPult = projektPult;
exports.positionZuLvRef = positionZuLvRef;
exports.positionenZuTag = positionenZuTag;
exports.pultSignale = pultSignale;
const summarize_ts_1 = require("../core/summarize.js");
const plan_ts_1 = require("../planner/plan.js");
const leistungsstand_ts_1 = require("../lv/leistungsstand.js");
const nachtrag_ts_1 = require("../lv/nachtrag.js");
function pultTag(report) {
    const x = (0, summarize_ts_1.summarize)({ employees: report.employees, events: report.events });
    return { report, fehlt: x.missing, date: report.date, personen: x.named + x.unnamed, ereignisse: x.eventCount, offen: x.missing.length };
}
function treffer(kommission, plan) {
    const objekte = new Set(plan.objekte.filter(o => o.name.startsWith(`${kommission} `)).map(o => o.id));
    const tasks = new Set(plan.tasks.filter(t => objekte.has(t.objektId)).map(t => t.id));
    const einsaetze = new Set(plan.assignments.filter(a => tasks.has(a.taskId)).map(a => a.id));
    return {
        ereignisse: plan.events.filter(e => tasks.has(e.taskId)),
        doppelbelegungen: (0, plan_ts_1.findConflicts)(plan).flatMap(c => {
            const id = c.assignmentIds.find(x => einsaetze.has(x));
            return id === undefined ? [] : [{ taskId: plan.assignments.find(a => a.id === id).taskId }];
        }),
        unterbesetzung: (0, plan_ts_1.findUnderstaffing)(plan).filter(u => tasks.has(u.taskId)),
    };
}
function planung(kommission, plan) {
    const t = treffer(kommission, plan);
    return { ereignisse: t.ereignisse.length, doppelbelegungen: t.doppelbelegungen.length, unterbesetzung: t.unterbesetzung.length };
}
function baustelle(tage) {
    const letzter = tage.reduce((l, t) => (l === null || t.date > l.date ? t : l), null);
    const summe = (f) => tage.reduce((n, t) => n + f(t), 0);
    return { tage: tage.length, letzterTag: letzter?.date ?? null, personenLetzterTag: letzter?.personen ?? 0, ereignisse: summe(t => t.ereignisse), offen: summe(t => t.offen) };
}
function nachtrag(alle) {
    const je = (versendet) => {
        const gruppen = (0, nachtrag_ts_1.gruppiereNachtraege)(alle).filter(g => (0, nachtrag_ts_1.istVersendet)(alle, g.nachtragNr) === versendet);
        const positionen = gruppen.flatMap(g => g.positionen);
        const mitEp = positionen.filter(p => p.ep !== undefined && p.ep !== null);
        return { anzahl: gruppen.length, summe: Math.round(mitEp.reduce((n, p) => n + p.angebotsmenge * p.ep, 0) * 100) / 100, ohneEp: positionen.length - mitEp.length };
    };
    return { entwurf: je(false), versendet: je(true) };
}
function projektPult(e) {
    const positionen = [
        ...(e.bestand?.knoten ?? []).filter(k => k.typ === 'position').map(k => ({ id: k.id, einheit: k.position.einheit, vertragsmenge: k.position.vertragsmenge })),
        ...e.nachtraege.map(p => ({ id: p.id, einheit: p.einheit, vertragsmenge: p.angebotsmenge })),
    ];
    return {
        planung: planung(e.kommission, e.plan),
        baustelle: baustelle(e.tage),
        leistung: { mitStand: positionen.filter(p => (0, leistungsstand_ts_1.leistungsstandAnzeige)(p, e.bestand?.eintraege ?? []).menge !== null).length, positionen: positionen.length },
        nachtrag: nachtrag(e.nachtraege),
    };
}
function positionZuLvRef(lvRef, positionen) {
    const norm = (s) => s.trim().replace(/^OZ\b/i, '').trim().replace(/\.$/, '');
    const gesucht = norm(lvRef);
    if (!gesucht)
        return null;
    const hits = positionen.filter(p => norm(p.oz) === gesucht);
    return hits.length === 1 ? hits[0].id : null;
}
function positionenZuTag(tag, positionen) {
    const ids = tag.employees.flatMap(e => e.assignments.map(a => positionZuLvRef(a.lv, positionen)));
    return [...new Set(ids.filter((id) => id !== null))];
}
function pultSignale(e) {
    const out = [];
    const t = treffer(e.kommission, e.plan);
    const planer = (art, liste) => {
        if (liste.length)
            out.push({ art, anzahl: liste.length, ziel: { bereich: 'planer', taskId: liste[0].taskId } });
    };
    planer('ereignis', t.ereignisse);
    planer('doppelbelegung', t.doppelbelegungen);
    planer('unterbesetzung', t.unterbesetzung);
    for (const versendet of [false, true]) {
        const gruppen = (0, nachtrag_ts_1.gruppiereNachtraege)(e.nachtraege).filter(g => (0, nachtrag_ts_1.istVersendet)(e.nachtraege, g.nachtragNr) === versendet);
        if (gruppen.length)
            out.push({ art: versendet ? 'nachtrag-versendet' : 'nachtrag-entwurf', anzahl: gruppen.length, ziel: { bereich: 'leistung', nachtragNr: gruppen[0].nachtragNr } });
    }
    const offen = e.tage.filter(x => x.offen > 0);
    if (offen.length)
        out.push({ art: 'offen', anzahl: offen.reduce((n, x) => n + x.offen, 0), ziel: { bereich: 'baustelle', datum: offen.map(x => x.date).sort().at(-1) } });
    return out;
}
const vorgaengeZuPositionen = (positionIds, tasks, positionen) => tasks.filter(t => { const id = positionZuLvRef(t.lvRef, positionen); return id !== null && positionIds.includes(id); }).map(t => t.id);
exports.vorgaengeZuPositionen = vorgaengeZuPositionen;

},
"src/planner/day-plan.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.tagAusPlan = void 0;
exports.tagBericht = tagBericht;
exports.planUebernahme = planUebernahme;
const factories_ts_1 = require("../core/factories.js");
const time_ts_1 = require("../core/time.js");
const day_report_ts_1 = require("../state/day-report.js");
const plan_ts_1 = require("./plan.js");
const covers = (from, to, day) => (0, plan_ts_1.diffDays)(from, day) >= 0 && (0, plan_ts_1.diffDays)(day, to) >= 0;
const missingNames = (leistungen) => {
    const kolonnen = new Map(leistungen.flatMap(l => l.ressourcen).filter(r => r.type === 'kolonne').map(r => [r.id, r]));
    return [...kolonnen.values()].filter(r => r.headcount > r.members.length)
        .map(r => { const n = r.headcount - r.members.length; return `${r.label}: ${n} ${n === 1 ? 'Person' : 'Personen'} ohne Namen`; });
};
const tagAusPlan = (s, date) => {
    const doubled = new Set((0, plan_ts_1.findConflicts)(s).filter(c => covers(c.from, c.to, date)).map(c => c.resourceId));
    const today = s.assignments.filter(a => covers(a.from, a.to, date));
    return s.objekte.flatMap(o => {
        const leistungen = s.tasks.filter(t => t.objektId === o.id).sort((a, b) => a.rowOrder - b.rowOrder).flatMap((t) => {
            const ids = new Set(today.filter(a => a.taskId === t.id).map(a => a.resourceId));
            if (!ids.size)
                return [];
            const ressourcen = s.resources.filter(r => ids.has(r.id))
                .map(r => ({ id: r.id, type: r.type, label: r.label, members: [...(r.members ?? [])], headcount: r.headcount, doppelt: doubled.has(r.id) }));
            return [{ taskId: t.id, planKey: t.planKey, title: t.title, ort: t.ort, lvRef: t.lvRef, ressourcen }];
        });
        return leistungen.length ? [{ date, objektId: o.id, objektName: o.name, leistungen, hinweise: missingNames(leistungen) }] : [];
    });
};
exports.tagAusPlan = tagAusPlan;
function tagBericht(tag, projectId) {
    const persons = new Map();
    const geraete = new Set();
    for (const l of tag.leistungen) {
        for (const r of l.ressourcen) {
            if (r.type === 'geraet') {
                geraete.add(r.label);
                continue;
            }
            for (const name of r.type === 'mitarbeiter' ? [r.label] : r.members) {
                const key = (0, time_ts_1.normalizeName)(name);
                const person = persons.get(key) ?? { name: name.trim(), work: new Map() };
                person.work.set(l.taskId, l);
                persons.set(key, person);
            }
        }
    }
    const employees = [...persons.values()].map(p => (0, factories_ts_1.newEmployee)({
        name: p.name,
        assignments: [...p.work.values()].map(l => (0, factories_ts_1.newAssignment)({ work: l.title, lv: l.lvRef, locations: l.ort ? [l.ort] : [] }))
    }));
    const report = {
        projectId, date: tag.date, employees: (0, day_report_ts_1.splitEmployees)(employees).data, events: [],
        extras: { equipment: [...geraete].join(', '), material: '', contacts: '' }
    };
    return { report, prefill: employees.map(e => e.id) };
}
function planUebernahme(input) {
    return { ask: input.draftDirty && !input.discardConfirmed, action: input.hasSaved ? 'open-saved' : 'take-over' };
}

},
"src/state/day-edit.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.presentPeople = exports.sameDayKey = exports.isEmptyDay = void 0;
exports.saveCheck = saveCheck;
exports.saveBasis = saveBasis;
exports.saveFailure = saveFailure;
exports.addLocation = addLocation;
exports.setEventKind = setEventKind;
exports.dayStatus = dayStatus;
const disruption_ts_1 = require("../core/disruption.js");
const prefill_ts_1 = require("../core/prefill.js");
const time_ts_1 = require("../core/time.js");
const day_overview_ts_1 = require("./day-overview.js");
const isEmptyDay = (day) => day.employees.every(prefill_ts_1.isPristine) && !day.events.length && !Object.values(day.extras).some(value => value.trim());
exports.isEmptyDay = isEmptyDay;
const sameDayKey = (a, b) => Boolean(a && b) && a.projectId === b.projectId && a.date === b.date;
exports.sameDayKey = sameDayKey;
function saveCheck(input) {
    if (!input.key.projectId || !input.key.date)
        return 'missing-key';
    if ((0, exports.isEmptyDay)(input.day))
        return 'empty';
    if (input.exists && !(0, exports.sameDayKey)(input.editingKey, input.key) && !input.replaceConfirmed)
        return 'confirm-replace';
    return 'save';
}
function saveBasis(input) {
    if (input.replaceConfirmed)
        return input.replaceVersion;
    return (0, exports.sameDayKey)(input.editingKey, input.key) ? input.baseVersion : null;
}
function saveFailure(error) {
    const { name, status } = (typeof error === 'object' && error !== null ? error : {});
    if (name === 'SchemaValidationError')
        return 'invalid-value';
    if (name === 'IncompleteDayError')
        return 'stored-incomplete';
    return status === 401 || status === 403 ? 'no-access' : 'unknown';
}
function addLocation(locations, value) {
    const place = value.trim();
    return !place || locations.some(known => (0, time_ts_1.normalizeName)(known) === (0, time_ts_1.normalizeName)(place)) ? [...locations] : [...locations, place];
}
function setEventKind(reasons, kind, on, kinds) {
    const split = (0, disruption_ts_1.splitReasons)(reasons);
    const next = on ? kinds.filter(known => known === kind || reasons.includes(known)) : split.kinds.filter(known => known !== kind);
    return [...next, ...((0, day_overview_ts_1.isBehinderung)({ reasons: next }) ? split.disruptionIds : [])];
}
const presentPeople = (ids, employees) => ids.filter(id => employees.some(employee => employee.id === id));
exports.presentPeople = presentPeople;
function dayStatus(summary, empty, reviewRequested) {
    const open = summary.missing.filter(text => !summary.conflicts.includes(text));
    const conflicts = summary.conflicts;
    const state = empty ? 'empty' : conflicts.length ? 'conflict' : summary.complete ? 'unchecked' : 'incomplete';
    return { state, alarm: conflicts.length > 0 || (reviewRequested && open.length > 0), open, conflicts };
}

},
"src/state/day-overview.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assignmentParts = exports.dayPlaces = exports.nextDayStep = exports.behinderungEvents = exports.isBehinderung = exports.BEHINDERUNG = void 0;
exports.workCounts = workCounts;
exports.groupSameWork = groupSameWork;
exports.BEHINDERUNG = 'Baubehinderung';
const isBehinderung = (event) => event.reasons.includes(exports.BEHINDERUNG);
exports.isBehinderung = isBehinderung;
const behinderungEvents = (events) => events.map((event, index) => ({ event, index })).filter(({ event }) => (0, exports.isBehinderung)(event));
exports.behinderungEvents = behinderungEvents;
const nextDayStep = (summary) => (summary.missing.length ? 'complete-entries' : 'timesheet');
exports.nextDayStep = nextDayStep;
function workCounts(rows) {
    const counts = new Map();
    for (const row of rows) {
        const work = row.work.trim() || row.lv.trim() || null;
        counts.set(work, (counts.get(work) ?? 0) + 1);
    }
    return [...counts].map(([work, lines]) => ({ work, lines })).sort((a, b) => b.lines - a.lines);
}
const dayPlaces = (rows) => [...new Set(rows.flatMap(row => row.locations))];
exports.dayPlaces = dayPlaces;
const assignmentParts = (a) => [a.start || a.end ? `${a.start || '?'}–${a.end || '?'}` : '', a.work, a.locations.join(', '), a.lv].filter(Boolean);
exports.assignmentParts = assignmentParts;
function groupSameWork(employees) {
    const groups = new Map();
    employees.forEach((employee, index) => {
        const lines = employee.assignments.map(exports.assignmentParts).filter(parts => parts.length);
        const key = JSON.stringify(lines.map(parts => parts.join(' · ')));
        const group = groups.get(key) ?? { people: [], lines };
        group.people.push({ employee, index });
        groups.set(key, group);
    });
    return [...groups.values()];
}

},
"src/timesheet/source.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lineCount = exports.otherDaysOfProject = void 0;
exports.groupByProject = groupByProject;
exports.createSequence = createSequence;
const otherDaysOfProject = (report, days) => days.filter(day => day.projectId === report.projectId && day.date !== report.date);
exports.otherDaysOfProject = otherDaysOfProject;
const lineCount = (report) => report.employees.reduce((n, employee) => n + employee.assignments.length, 0);
exports.lineCount = lineCount;
function groupByProject(days) {
    const groups = new Map();
    for (const day of days) {
        const group = groups.get(day.projectId) ?? { projectId: day.projectId, anchor: day.date, days: [] };
        group.days.push(day);
        groups.set(day.projectId, group);
    }
    return [...groups.values()];
}
function createSequence() {
    const projects = new Map();
    return ({ projectId, date }) => {
        const numbers = projects.get(projectId) ?? new Map();
        projects.set(projectId, numbers);
        if (!numbers.has(date))
            numbers.set(date, numbers.size + 1);
        return numbers.get(date);
    };
}

},
"src/repository/day-report-repository.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaveConflictError = void 0;
class SaveConflictError extends Error {
    constructor(message) { super(message); this.name = 'SaveConflictError'; }
}
exports.SaveConflictError = SaveConflictError;

},
"src/core/types.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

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
"src/core/time.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.employeeLabel = exports.normalizeName = exports.fromMinutes = exports.toMinutes = void 0;
const toMinutes = (value) => {
    const match = /^(\d{2}):(\d{2})$/.exec(value || '');
    if (!match)
        return null;
    const hours = Number(match[1]), minutes = Number(match[2]);
    return hours < 24 && minutes < 60 ? hours * 60 + minutes : null;
};
exports.toMinutes = toMinutes;
const fromMinutes = (total) => `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
exports.fromMinutes = fromMinutes;
const normalizeName = (name) => String(name || '').trim().replace(/\s+/g, ' ').toLowerCase();
exports.normalizeName = normalizeName;
const employeeLabel = (employee, index) => employee.name.trim() || `Mitarbeiter ${index + 1} (ohne Namen)`;
exports.employeeLabel = employeeLabel;

},
"src/core/factories.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.newEvent = exports.newEmployee = exports.newAssignment = void 0;
const ids_ts_1 = require("./ids.js");
const newAssignment = (data = {}) => ({
    id: (0, ids_ts_1.nextId)('a'), start: '', end: '', breakMin: '', work: '', lv: '', locations: [], locationDraft: '', photos: [], ...data
});
exports.newAssignment = newAssignment;
const newEmployee = (data = {}) => ({
    id: (0, ids_ts_1.nextId)('e'), name: '', collapsed: false, selected: false, prefill: '', personRef: '', pseudonym: false,
    assignments: [(0, exports.newAssignment)()], ...data
});
exports.newEmployee = newEmployee;
const newEvent = (reasons = [], data = {}) => ({
    id: (0, ids_ts_1.nextId)('v'), reasons: [].concat(reasons).filter(Boolean), location: '', description: '', people: [], photos: [], planRef: '', planMark: '', ...data
});
exports.newEvent = newEvent;

},
"src/core/recognizer.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseDemonstrationText = parseDemonstrationText;
const numberWords = { eins: 1, eine: 1, einer: 1, zwei: 2, drei: 3, vier: 4, fünf: 5, sechs: 6 };
function parseDemonstrationText(input) {
    const sentences = String(input).trim().replace(/\s+/g, ' ').split(/(?<=[.!?])\s+/).filter(Boolean);
    const countPattern = '(?<count>drei|3)';
    const first = new RegExp(`^(?:Heute )?haben ${countPattern} Mitarbeiter an den Wänden im zweiten Obergeschoss gearbeitet[.!?]?$`, 'i');
    const second = new RegExp(`^${countPattern} weitere Mitarbeiter haben die Decken im dritten Obergeschoss bearbeitet[.!?]?$`, 'i');
    if (sentences.length !== 2)
        return null;
    const firstMatch = sentences[0].match(first);
    const secondMatch = sentences[1].match(second);
    if (!firstMatch || !secondMatch)
        return null;
    const count = (word) => numberWords[word.toLowerCase()] || Number(word);
    return [
        { count: count(firstMatch.groups.count), work: 'Wände', location: 'Zweites Obergeschoss' },
        { count: count(secondMatch.groups.count), work: 'Decken', location: 'Drittes Obergeschoss' }
    ];
}

},
"src/core/summarize.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.summarize = summarize;
const disruption_ts_1 = require("./disruption.js");
const time_ts_1 = require("./time.js");
function summarize({ employees, events }) {
    const nameCounts = new Map();
    const issues = {};
    const missing = [];
    const conflicts = [];
    const conflict = (text) => { missing.push(text); conflicts.push(text); };
    const starts = [], ends = [];
    let unnamed = 0, assignmentCount = 0;
    employees.forEach((employee, employeeIndex) => {
        const label = (0, time_ts_1.employeeLabel)(employee, employeeIndex);
        const key = (0, time_ts_1.normalizeName)(employee.name);
        if (key)
            nameCounts.set(key, (nameCounts.get(key) || 0) + 1);
        else {
            unnamed += 1;
            missing.push(`${label}: Name fehlt`);
        }
        if (!employee.assignments.length)
            missing.push(`${label}: keine Arbeit erfasst`);
        const spans = [];
        employee.assignments.forEach((assignment, assignmentIndex) => {
            assignmentCount += 1;
            const where = `${label}, Arbeit ${assignmentIndex + 1}`;
            const notes = [];
            issues[assignment.id] = notes;
            const start = (0, time_ts_1.toMinutes)(assignment.start), end = (0, time_ts_1.toMinutes)(assignment.end);
            if (start === null)
                missing.push(`${where}: Beginn fehlt`);
            else
                starts.push(start);
            if (end === null)
                missing.push(`${where}: Ende fehlt`);
            else
                ends.push(end);
            if (start !== null && end !== null) {
                if (end <= start) {
                    notes.push('Das Ende liegt nicht nach dem Beginn.');
                    conflict(`${where}: Ende liegt nicht nach dem Beginn`);
                }
                else
                    spans.push({ id: assignment.id, start, end });
            }
            if (assignment.breakMin !== '') {
                const pause = Number(assignment.breakMin);
                if (!Number.isFinite(pause) || pause < 0 || pause > 480) {
                    notes.push('Die Pause muss zwischen 0 und 480 Minuten liegen.');
                    conflict(`${where}: Pause ungültig`);
                }
                else if (start !== null && end !== null && end > start && pause > end - start) {
                    notes.push('Die Pause ist länger als die Zeitspanne.');
                    conflict(`${where}: Pause länger als Zeitspanne`);
                }
            }
            if (!assignment.work.trim() && !assignment.lv.trim())
                missing.push(`${where}: Tätigkeit fehlt`);
            if (!assignment.locations.length && !assignment.locationDraft.trim())
                missing.push(`${where}: Ort fehlt`);
            if (assignment.locationDraft.trim()) {
                notes.push(`Der Ort „${assignment.locationDraft.trim()}“ ist noch nicht hinzugefügt.`);
                missing.push(`${where}: Ort noch nicht hinzugefügt`);
            }
        });
        spans.sort((a, b) => a.start - b.start);
        spans.forEach((span, index) => {
            const next = spans[index + 1];
            if (next && next.start < span.end) {
                const warning = 'Überschneidung mit einer anderen Arbeit derselben Person: Die Zeit könnte doppelt erfasst sein (Regel offen).';
                [span.id, next.id].forEach(id => { if (!issues[id].includes(warning))
                    issues[id].push(warning); });
                conflict(`${label}: sich überschneidende Arbeitszeiten`);
            }
        });
    });
    const duplicates = [...nameCounts].filter(([, count]) => count > 1).map(([name]) => name);
    duplicates.forEach(name => conflict(`${name} ist mehrfach erfasst und zählt einmal; bitte zusammenführen`));
    const reasonCounts = {};
    const disruptionCounts = {};
    events.forEach((event, index) => {
        const label = `Ereignis ${index + 1}`;
        if (!String(event.location || '').trim())
            missing.push(`${label}: Ort / Bauteil fehlt`);
        if (!String(event.description || '').trim())
            missing.push(`${label}: Beschreibung fehlt`);
        if (!(0, disruption_ts_1.splitReasons)(event.reasons || []).kinds.length)
            missing.push(`${label}: Ereignisgrund fehlt`);
        const { kinds, disruptionIds } = (0, disruption_ts_1.splitReasons)(event.reasons || []);
        kinds.forEach(reason => { reasonCounts[reason] = (reasonCounts[reason] || 0) + 1; });
        disruptionIds.forEach(id => { disruptionCounts[id] = (disruptionCounts[id] || 0) + 1; });
    });
    return {
        eventCount: events.length,
        reasonCounts,
        disruptionCounts,
        named: nameCounts.size,
        unnamed,
        duplicates,
        assignmentCount,
        earliest: starts.length ? Math.min(...starts) : null,
        latest: ends.length ? Math.max(...ends) : null,
        issues,
        missing: [...new Set(missing)],
        conflicts: [...new Set(conflicts)],
        complete: assignmentCount > 0 && missing.length === 0
    };
}

},
"src/core/prefill.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.isPristine = void 0;
exports.prefillEmployees = prefillEmployees;
const factories_ts_1 = require("./factories.js");
const time_ts_1 = require("./time.js");
const isPristine = (employee) => !employee.name.trim() && employee.assignments.length === 1
    && ['start', 'end', 'breakMin', 'work', 'lv', 'locationDraft'].every(key => !employee.assignments[0][key])
    && !employee.assignments[0].locations.length && !employee.assignments[0].photos.length;
exports.isPristine = isPristine;
function prefillEmployees(employees, entries, source) {
    const kept = employees.filter(employee => !(0, exports.isPristine)(employee));
    const knownNames = new Set(kept.map(employee => (0, time_ts_1.normalizeName)(employee.name)).filter(Boolean));
    const knownRefs = new Set(kept.map(employee => employee.personRef).filter(Boolean));
    let added = 0, skipped = 0;
    entries.forEach(entry => {
        if (typeof entry === 'string') {
            const key = (0, time_ts_1.normalizeName)(entry);
            if (knownNames.has(key)) {
                skipped += 1;
                return;
            }
            knownNames.add(key);
            kept.push((0, factories_ts_1.newEmployee)({ name: entry, collapsed: true, prefill: source }));
        }
        else {
            if (knownRefs.has(entry.id)) {
                skipped += 1;
                return;
            }
            knownRefs.add(entry.id);
            kept.push((0, factories_ts_1.newEmployee)({ name: entry.label, personRef: entry.id, pseudonym: entry.group === 'sub', collapsed: true, prefill: source }));
        }
        added += 1;
    });
    return { employees: kept, added, skipped };
}

},
"src/core/bulk.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.applyBulk = applyBulk;
const factories_ts_1 = require("./factories.js");
function applyBulk(employees, ids, patch, mode = 'fill') {
    const result = { set: 0, skipped: 0, added: 0, people: 0 };
    const fields = ['start', 'end', 'breakMin', 'work'].filter(field => String(patch[field] ?? '').trim() !== '');
    const locations = String(patch.location ?? '').split(',').map(item => item.trim()).filter(Boolean);
    if (!ids.length || (!fields.length && !locations.length))
        return result;
    employees.filter(employee => ids.includes(employee.id)).forEach(employee => {
        result.people += 1;
        if (mode === 'add') {
            const created = (0, factories_ts_1.newAssignment)({ locations: [...locations] });
            fields.forEach(field => { created[field] = String(patch[field]).trim(); });
            employee.assignments.push(created);
            result.added += 1;
            result.set += fields.length + (locations.length ? 1 : 0);
            return;
        }
        if (!employee.assignments.length)
            employee.assignments.push((0, factories_ts_1.newAssignment)());
        const target = employee.assignments[0];
        fields.forEach(field => {
            const value = String(patch[field]).trim();
            if (mode === 'overwrite' || target[field] === '') {
                if (target[field] !== value)
                    result.set += 1;
                target[field] = value;
            }
            else if (target[field] !== value)
                result.skipped += 1;
        });
        if (locations.length) {
            if (mode === 'overwrite' || (!target.locations.length && !target.locationDraft.trim())) {
                target.locations = [...locations];
                result.set += 1;
            }
            else if (target.locations.join('|') !== locations.join('|'))
                result.skipped += 1;
        }
    });
    return result;
}

},
"src/core/directory.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addDirectoryEntry = addDirectoryEntry;
const time_ts_1 = require("./time.js");
function addDirectoryEntry(directory, input) {
    const label = input.label.trim();
    if (!label)
        return { ok: false, reason: 'empty' };
    const firm = (input.firm ?? '').trim();
    if (input.group === 'sub' && !firm)
        return { ok: false, reason: 'firm-missing' };
    const same = directory.some(entry => entry.group === input.group && (entry.firm ?? '') === (input.group === 'sub' ? firm : '') && (0, time_ts_1.normalizeName)(entry.label) === (0, time_ts_1.normalizeName)(label));
    if (same)
        return { ok: false, reason: 'duplicate' };
    const prefix = input.group === 'sub' ? `sub-${(0, time_ts_1.normalizeName)(firm).replace(/\s+/g, '-')}` : 'own';
    let n = directory.length + 1;
    while (directory.some(entry => entry.id === `${prefix}-x${n}`))
        n += 1;
    const entry = { id: `${prefix}-x${n}`, group: input.group, label, role: (input.role ?? '').trim() || 'Monteur', ...(input.group === 'sub' ? { firm } : {}) };
    directory.push(entry);
    return { ok: true, entry };
}

},
"src/core/disruption.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.disruptionLabel = exports.isDisruptionId = void 0;
exports.splitReasons = splitReasons;
exports.toggleDisruptionId = toggleDisruptionId;
const CODE = /^ST-\d{3}$/;
const isDisruptionId = (value) => CODE.test(value);
exports.isDisruptionId = isDisruptionId;
function splitReasons(reasons = []) {
    return { kinds: reasons.filter(reason => !(0, exports.isDisruptionId)(reason)), disruptionIds: reasons.filter(exports.isDisruptionId) };
}
function toggleDisruptionId(reasons, id, on) {
    if (!(0, exports.isDisruptionId)(id))
        return [...reasons];
    const { kinds, disruptionIds } = splitReasons(reasons);
    const next = new Set(disruptionIds);
    if (on)
        next.add(id);
    else
        next.delete(id);
    return [...kinds, ...[...next].sort()];
}
const disruptionLabel = (catalog, id) => catalog.find(entry => entry.id === id)?.label ?? id;
exports.disruptionLabel = disruptionLabel;

},
"src/core/terms.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.suggestTermFixes = suggestTermFixes;
const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const fold = (value) => value.toLowerCase().replace(/\s+/g, ' ');
function suggestTermFixes(text, terms) {
    const byWrong = new Map();
    for (const { term, wrong } of terms)
        for (const alias of wrong)
            if (alias.trim())
                byWrong.set(fold(alias.trim()), term);
    if (!byWrong.size)
        return { text, fixes: [] };
    const pattern = [...byWrong.keys()].sort((a, b) => b.length - a.length).map(alias => escape(alias).replace(/ /g, '\\s+')).join('|');
    const found = new Map();
    const fixed = text.replace(new RegExp(`(?<![\\p{L}\\p{N}])(?:${pattern})(?![\\p{L}\\p{N}])`, 'giu'), match => {
        const term = byWrong.get(fold(match));
        if (match === term)
            return match;
        const fix = found.get(fold(match));
        if (fix)
            fix.count++;
        else
            found.set(fold(match), { wrong: match, term, count: 1 });
        return term;
    });
    return { text: fixed, fixes: [...found.values()] };
}

},
"src/behinderung/wording.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PERIOD_LABELS = exports.PERSONAL_TEXT = exports.FIXED_TEXT = void 0;
exports.FIXED_TEXT = {
    title: 'Anzeige einer Behinderung (Beispieltext)',
    salutation: 'Sehr geehrte Damen und Herren,',
    intro: (project) => `zum Bauvorhaben ${project || '________'} teilen wir mit, dass die vereinbarte Leistungsausführung derzeit behindert ist oder behindert werden kann. Als Gründe nennen wir:`,
    detailsHead: 'Nähere Erläuterung:',
    periodsIntro: 'Die genannten Gründe liegen nicht in unserem Einflussbereich. Wir gehen daher davon aus, dass sich die Ausführungsfristen um die Dauer der Behinderung verlängern. Voraussichtliche Angaben:',
    claims: 'Aus der Behinderung können sich weitere vertragliche Folgen ergeben; diese werden gesondert geprüft.',
    confirmBy: (date) => `Wir bitten um Ihre Bestätigung bis ${date || '________'}.`,
    closing: 'Mit freundlichen Grüßen',
    signature: '(Unterschrift Auftragnehmer)',
    confirmation: '(Bestätigung des Auftraggebers)',
};
exports.PERSONAL_TEXT = {
    title: 'Behinderungsanzeige',
    salutation: 'Guten Tag,',
    intro: (project) => `zum Bauvorhaben ${project || '________'} möchten wir Sie darüber informieren, dass wir bei der Ausführung unserer Leistungen behindert sind. Die Gründe im Überblick:`,
    detailsHead: 'Dazu im Einzelnen:',
    periodsIntro: 'Die Gründe liegen nicht in unserem Einflussbereich. Wir rechnen deshalb damit, dass sich die Ausführung um die Dauer der Behinderung verschiebt. Unsere bisherige Einschätzung:',
    claims: 'Welche weiteren Folgen sich daraus ergeben, besprechen wir gern gesondert mit Ihnen.',
    confirmBy: (date) => `Wir freuen uns über Ihre kurze Bestätigung bis zum ${date || '________'}.`,
    closing: 'Freundliche Grüße',
    signature: '(Unterschrift Auftragnehmer)',
    confirmation: '(Bestätigung des Auftraggebers)',
};
exports.PERIOD_LABELS = [
    ['Voraussichtliche Dauer der Behinderung', 'Arbeitstage'],
    ['Zeit bis zur Wiederaufnahme der Arbeiten', 'Arbeitstage'],
    ['Zusätzlicher Zeitbedarf durch verschobene Ausführung', 'Arbeitstage'],
    ['Voraussichtlicher neuer Fertigstellungstermin', ''],
];

},
"src/planner/plan.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.downstreamTasks = exports.checkDependency = exports.removeDependency = exports.addDependency = exports.wouldCreateCycle = exports.endEvent = exports.assessEvent = exports.createEventFromTask = exports.withEventNumbers = exports.eventNumber = exports.EVENT_NUMBER = exports.dispositionByObjekt = exports.weeklyDisposition = exports.occupancyOn = exports.findConflicts = exports.changeAssignment = exports.setAssignmentRange = exports.assignDay = exports.assign = exports.updateResource = exports.addResource = exports.suggestPlanKey = exports.removeAssignment = exports.findUnderstaffing = exports.moveSoll = exports.sollAfterDrag = exports.updateTask = exports.addTask = exports.addObjekt = exports.taskProblems = exports.emptyPlan = exports.barOnAxis = exports.buildAxis = exports.mondayOf = exports.isoWeek = exports.weekdayOf = exports.diffDays = exports.addDays = exports.isIsoDay = exports.NACHWEIS_ARTEN = exports.JA_NEIN_WERTE = exports.GENUTZT_WERTE = exports.VORHANDEN_WERTE = exports.WIRKUNGEN = exports.parseMemberNames = exports.resourceDisplayName = exports.OBJEKT_NAME = void 0;
exports.migrateLegacyPlace = migrateLegacyPlace;
const ids_ts_1 = require("../core/ids.js");
exports.OBJEKT_NAME = /^(\d{4}) (\S.*)$/;
const resourceDisplayName = (r, maxNames = 3) => {
    const names = (r.members ?? []).map(n => n.trim()).filter(Boolean);
    if (!names.length)
        return r.label;
    const shown = names.slice(0, maxNames).join(', ');
    const rest = names.length - maxNames;
    return `${r.label} (${rest > 0 ? `${shown} +${rest}` : shown})`;
};
exports.resourceDisplayName = resourceDisplayName;
const parseMemberNames = (text) => {
    const out = [];
    for (const n of text.split(/[,;\n]/).map(x => x.trim()).filter(Boolean))
        if (!out.includes(n))
            out.push(n);
    return out;
};
exports.parseMemberNames = parseMemberNames;
exports.WIRKUNGEN = ['Hemmung', 'Unterbrechung', 'Anfangsverschiebung', 'Leistungserweiterung', 'Kombination', 'noch nicht beurteilt'];
exports.VORHANDEN_WERTE = ['Ja', 'Nein', 'Teilweise', 'Unklar'];
exports.GENUTZT_WERTE = ['Ja', 'Nein', 'Teilweise'];
exports.JA_NEIN_WERTE = ['Ja', 'Nein', 'Unklar'];
exports.NACHWEIS_ARTEN = ['Foto', 'Plan', 'E-Mail', 'Bautagesbericht', 'sonstiges Dokument'];
const DAY = 86_400_000;
const ISO = /^(\d{4})-(\d{2})-(\d{2})$/;
const isIsoDay = (s) => {
    const m = ISO.exec(s);
    if (!m)
        return false;
    const t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    const d = new Date(t);
    return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
};
exports.isIsoDay = isIsoDay;
const toUtc = (s) => {
    if (!(0, exports.isIsoDay)(s))
        throw new RangeError(`not an ISO day: ${s}`);
    const m = ISO.exec(s);
    return Date.UTC(+m[1], +m[2] - 1, +m[3]);
};
const fromUtc = (t) => new Date(t).toISOString().slice(0, 10);
const addDays = (s, n) => fromUtc(toUtc(s) + n * DAY);
exports.addDays = addDays;
const diffDays = (a, b) => Math.round((toUtc(b) - toUtc(a)) / DAY);
exports.diffDays = diffDays;
const weekdayOf = (s) => (new Date(toUtc(s)).getUTCDay() + 6) % 7;
exports.weekdayOf = weekdayOf;
const isoWeek = (s) => {
    const t = toUtc(s);
    const thursday = t + (3 - (0, exports.weekdayOf)(s)) * DAY;
    const jan1 = Date.UTC(new Date(thursday).getUTCFullYear(), 0, 1);
    return Math.floor((thursday - jan1) / DAY / 7) + 1;
};
exports.isoWeek = isoWeek;
const mondayOf = (s) => (0, exports.addDays)(s, -(0, exports.weekdayOf)(s));
exports.mondayOf = mondayOf;
const buildAxis = (from, to, today = '') => {
    if ((0, exports.diffDays)(from, to) < 0)
        throw new RangeError('axis end before start');
    const out = [];
    for (let d = from; (0, exports.diffDays)(d, to) >= 0; d = (0, exports.addDays)(d, 1)) {
        const wd = (0, exports.weekdayOf)(d);
        out.push({ date: d, weekday: wd, kw: (0, exports.isoWeek)(d), weekend: wd >= 5, today: d === today });
    }
    return out;
};
exports.buildAxis = buildAxis;
const barOnAxis = (axis, start, end) => {
    if (!axis.length || !(0, exports.isIsoDay)(start) || !(0, exports.isIsoDay)(end) || (0, exports.diffDays)(start, end) < 0)
        return null;
    const first = axis[0].date, last = axis[axis.length - 1].date;
    if ((0, exports.diffDays)(end, first) > 0 || (0, exports.diffDays)(last, start) > 0)
        return null;
    const s = (0, exports.diffDays)(start, first) > 0 ? first : start;
    const e = (0, exports.diffDays)(end, last) < 0 ? last : end;
    return { col: (0, exports.diffDays)(first, s), span: (0, exports.diffDays)(s, e) + 1, clippedStart: s !== start, clippedEnd: e !== end };
};
exports.barOnAxis = barOnAxis;
const emptyPlan = () => ({ objekte: [], tasks: [], resources: [], assignments: [], events: [], dependencies: [] });
exports.emptyPlan = emptyPlan;
const taskProblems = (t) => {
    const p = [];
    if (!t.title.trim())
        p.push('Titel fehlt');
    if (!(0, exports.isIsoDay)(t.sollStart) || !(0, exports.isIsoDay)(t.sollEnd))
        p.push('Soll-Termine fehlen oder sind ungültig');
    else if ((0, exports.diffDays)(t.sollStart, t.sollEnd) < 0)
        p.push('Soll-Ende liegt vor Soll-Beginn');
    if (t.istStart && !(0, exports.isIsoDay)(t.istStart))
        p.push('Ist-Beginn ungültig');
    if (t.istEnd && !(0, exports.isIsoDay)(t.istEnd))
        p.push('Ist-Ende ungültig');
    if (t.istEnd && !t.istStart)
        p.push('Ist-Ende ohne Ist-Beginn');
    if (t.istStart && t.istEnd && (0, exports.isIsoDay)(t.istStart) && (0, exports.isIsoDay)(t.istEnd) && (0, exports.diffDays)(t.istStart, t.istEnd) < 0)
        p.push('Ist-Ende liegt vor Ist-Beginn');
    if (!(t.progress >= 0 && t.progress <= 100))
        p.push('Fortschritt außerhalb 0–100');
    if (t.requiredHeads !== undefined && !(Number.isInteger(t.requiredHeads) && t.requiredHeads >= 0))
        p.push('Soll-Besetzung: ganze Zahl ab 0');
    return p;
};
exports.taskProblems = taskProblems;
const addObjekt = (s, name) => {
    const n = name.trim();
    if (!n)
        throw new RangeError('Objekt ohne Bezeichnung');
    const m = exports.OBJEKT_NAME.exec(n);
    if (!m)
        throw new RangeError('Objekt-Name: vierstellige Kostenstelle, Leerzeichen, Kurzname (z. B. "1015 Kurzname")');
    if (s.objekte.some(o => o.kostenstelle === m[1]))
        throw new RangeError(`Objekt exists: Kostenstelle ${m[1]}`);
    if (s.objekte.some(o => o.name.toLowerCase() === n.toLowerCase()))
        throw new RangeError(`Objekt exists: ${n}`);
    return { ...s, objekte: [...s.objekte, { id: (0, ids_ts_1.nextId)('po'), name: n, kostenstelle: m[1] }] };
};
exports.addObjekt = addObjekt;
const addTask = (s, input) => {
    if (input.objektId && !s.objekte.some(o => o.id === input.objektId))
        throw new RangeError('unknown objekt');
    const task = {
        id: (0, ids_ts_1.nextId)('pt'), planKey: input.planKey, objektId: input.objektId ?? '', title: input.title, ort: input.ort ?? '', lvRef: input.lvRef ?? '',
        sollStart: input.sollStart, sollEnd: input.sollEnd, istStart: input.istStart ?? '', istEnd: input.istEnd ?? '',
        progress: input.progress ?? 0, status: input.status ?? 'geplant', rowOrder: s.tasks.length + 1, requiredHeads: input.requiredHeads ?? 0
    };
    const problems = (0, exports.taskProblems)(task);
    if (problems.length)
        throw new RangeError(problems.join('; '));
    if (s.tasks.some(t => t.planKey === task.planKey))
        throw new RangeError(`planKey exists: ${task.planKey}`);
    return { ...s, tasks: [...s.tasks, task] };
};
exports.addTask = addTask;
const updateTask = (s, taskId, patch) => {
    const t = s.tasks.find(x => x.id === taskId);
    if (!t)
        throw new RangeError('unknown task');
    if (patch.objektId && !s.objekte.some(o => o.id === patch.objektId))
        throw new RangeError('unknown objekt');
    const next = { ...t, ...patch };
    const problems = (0, exports.taskProblems)(next);
    if (problems.length)
        throw new RangeError(problems.join('; '));
    return { ...s, tasks: s.tasks.map(x => x.id === taskId ? next : x) };
};
exports.updateTask = updateTask;
function migrateLegacyPlace(s) {
    const fold = (o) => {
        const r = { ...o };
        if (!('area' in r) && !('level' in r))
            return o;
        if (typeof r.ort !== 'string') {
            r.ort = [r.level, r.area].map(v => (typeof v === 'string' ? v.trim() : '')).filter(Boolean).join(' · ');
        }
        delete r.area;
        delete r.level;
        return r;
    };
    return {
        ...s,
        tasks: s.tasks.map(fold),
        events: s.events.map(e => (e && typeof e === 'object' && e.snapshot ? { ...e, snapshot: fold(e.snapshot) } : e)),
    };
}
const sollAfterDrag = (t, mode, days) => {
    if (!Number.isInteger(days))
        throw new RangeError('whole days only');
    if (mode === 'move')
        return { sollStart: (0, exports.addDays)(t.sollStart, days), sollEnd: (0, exports.addDays)(t.sollEnd, days) };
    if (mode === 'start') {
        const s = (0, exports.addDays)(t.sollStart, days);
        return { sollStart: (0, exports.diffDays)(s, t.sollEnd) < 0 ? t.sollEnd : s, sollEnd: t.sollEnd };
    }
    const e = (0, exports.addDays)(t.sollEnd, days);
    return { sollStart: t.sollStart, sollEnd: (0, exports.diffDays)(t.sollStart, e) < 0 ? t.sollStart : e };
};
exports.sollAfterDrag = sollAfterDrag;
const moveSoll = (s, taskId, mode, days) => {
    const t = s.tasks.find(x => x.id === taskId);
    if (!t)
        throw new RangeError('unknown task');
    if (days === 0)
        return s;
    return (0, exports.updateTask)(s, taskId, (0, exports.sollAfterDrag)(t, mode, days));
};
exports.moveSoll = moveSoll;
const findUnderstaffing = (s) => {
    const out = [];
    for (const t of s.tasks) {
        if (!(t.requiredHeads > 0) || t.status === 'ausgeführt')
            continue;
        const mine = s.assignments.filter(a => a.taskId === t.id);
        let cur = null;
        for (let d = t.sollStart; (0, exports.diffDays)(d, t.sollEnd) >= 0; d = (0, exports.addDays)(d, 1)) {
            if ((0, exports.weekdayOf)(d) >= 5)
                continue;
            const heads = mine.reduce((n, a) => {
                if ((0, exports.diffDays)(a.from, d) < 0 || (0, exports.diffDays)(d, a.to) < 0)
                    return n;
                const r = s.resources.find(x => x.id === a.resourceId);
                return r && r.type !== 'geraet' ? n + r.headcount : n;
            }, 0);
            if (heads < t.requiredHeads) {
                if (cur) {
                    cur.to = d;
                    cur.days += 1;
                    cur.minAssigned = Math.min(cur.minAssigned, heads);
                }
                else
                    cur = { taskId: t.id, planKey: t.planKey, from: d, to: d, days: 1, required: t.requiredHeads, minAssigned: heads };
            }
            else if (cur) {
                out.push(cur);
                cur = null;
            }
        }
        if (cur)
            out.push(cur);
    }
    return out;
};
exports.findUnderstaffing = findUnderstaffing;
const removeAssignment = (s, assignmentId) => {
    if (!s.assignments.some(a => a.id === assignmentId))
        throw new RangeError('unknown assignment');
    return { ...s, assignments: s.assignments.filter(a => a.id !== assignmentId) };
};
exports.removeAssignment = removeAssignment;
const suggestPlanKey = (s) => {
    const max = s.tasks.reduce((m, t) => { const n = /^PV-(\d+)$/.exec(t.planKey); return n ? Math.max(m, Number(n[1])) : m; }, 0);
    return `PV-${String(max + 1).padStart(3, '0')}`;
};
exports.suggestPlanKey = suggestPlanKey;
const addResource = (s, type, label, headcount = 1, members = []) => {
    if (!label.trim())
        throw new RangeError('Ressource ohne Bezeichnung');
    const names = type === 'geraet' ? [] : members.map(n => n.trim()).filter(Boolean);
    return { ...s, resources: [...s.resources, { id: (0, ids_ts_1.nextId)('r'), type, label, headcount, ...(names.length ? { members: names } : {}) }] };
};
exports.addResource = addResource;
const updateResource = (s, id, change) => {
    const old = s.resources.find(r => r.id === id);
    if (!old)
        throw new RangeError('unknown resource');
    if (!change.label.trim())
        throw new RangeError('Ressource ohne Bezeichnung');
    const geraet = old.type === 'geraet';
    if (!geraet && !(Number.isInteger(change.headcount) && change.headcount >= 1))
        throw new RangeError('Köpfe: eine ganze Zahl ab 1');
    const names = geraet ? [] : change.members.map(n => n.trim()).filter(Boolean);
    const { members: _, ...rest } = old;
    const next = { ...rest, label: change.label, headcount: geraet ? 1 : change.headcount, ...(names.length ? { members: names } : {}) };
    return { ...s, resources: s.resources.map(r => r.id === id ? next : r) };
};
exports.updateResource = updateResource;
const assign = (s, taskId, resourceId, from, to, plannedHours = 0) => {
    if (!s.tasks.some(t => t.id === taskId))
        throw new RangeError('unknown task');
    if (!s.resources.some(r => r.id === resourceId))
        throw new RangeError('unknown resource');
    if (!(0, exports.isIsoDay)(from) || !(0, exports.isIsoDay)(to) || (0, exports.diffDays)(from, to) < 0)
        throw new RangeError('Einsatzzeitraum ungültig');
    return { ...s, assignments: [...s.assignments, { id: (0, ids_ts_1.nextId)('z'), taskId, resourceId, from, to, plannedHours, actualHours: 0 }] };
};
exports.assign = assign;
const assignDay = (s, taskId, resourceId, day) => s.assignments.some(a => a.taskId === taskId && a.resourceId === resourceId && (0, exports.diffDays)(a.from, day) >= 0 && (0, exports.diffDays)(day, a.to) >= 0) ? s : (0, exports.assign)(s, taskId, resourceId, day, day);
exports.assignDay = assignDay;
const setAssignmentRange = (s, assignmentId, from, to) => {
    if (!s.assignments.some(a => a.id === assignmentId))
        throw new RangeError('unknown assignment');
    if (!(0, exports.isIsoDay)(from) || !(0, exports.isIsoDay)(to) || (0, exports.diffDays)(from, to) < 0)
        throw new RangeError('Einsatzzeitraum ungültig');
    return { ...s, assignments: s.assignments.map(a => (a.id === assignmentId ? { ...a, from, to } : a)) };
};
exports.setAssignmentRange = setAssignmentRange;
const changeAssignment = (s, assignmentId, mode, days) => {
    const a = s.assignments.find(x => x.id === assignmentId);
    if (!a)
        throw new RangeError('unknown assignment');
    if (days === 0)
        return s;
    const n = (0, exports.sollAfterDrag)({ sollStart: a.from, sollEnd: a.to }, mode, days);
    return (0, exports.setAssignmentRange)(s, assignmentId, n.sollStart, n.sollEnd);
};
exports.changeAssignment = changeAssignment;
const findConflicts = (s) => {
    const out = [];
    for (const r of s.resources) {
        const list = s.assignments.filter(a => a.resourceId === r.id);
        const perDay = new Map();
        for (const a of list)
            for (let d = a.from; (0, exports.diffDays)(d, a.to) >= 0; d = (0, exports.addDays)(d, 1))
                perDay.set(d, [...(perDay.get(d) ?? []), a]);
        const days = [...perDay.entries()].filter(([, as]) => new Set(as.map(x => x.taskId)).size > 1).map(([d]) => d).sort();
        let cur = null;
        for (const d of days) {
            const ids = [...new Set(perDay.get(d).map(x => x.id))];
            if (cur && (0, exports.diffDays)(cur.to, d) === 1) {
                cur.to = d;
                ids.forEach(i => { if (!cur.assignmentIds.includes(i))
                    cur.assignmentIds.push(i); });
            }
            else {
                if (cur)
                    out.push(cur);
                cur = { resourceId: r.id, from: d, to: d, assignmentIds: ids };
            }
        }
        if (cur)
            out.push(cur);
    }
    return out;
};
exports.findConflicts = findConflicts;
const occupancyOn = (s, resourceId, day) => {
    const tasks = new Set(s.assignments.filter(a => a.resourceId === resourceId && (0, exports.diffDays)(a.from, day) >= 0 && (0, exports.diffDays)(day, a.to) >= 0).map(a => a.taskId));
    return tasks.size === 0 ? 'frei' : tasks.size === 1 ? 'verplant' : 'doppelt';
};
exports.occupancyOn = occupancyOn;
const weeklyDisposition = (s, weekStarts) => s.resources.map(r => ({
    resourceId: r.id,
    weeks: weekStarts.map(w => {
        const days = Array.from({ length: 7 }, (_, i) => (0, exports.addDays)(w, i));
        const occ = days.map(d => (0, exports.occupancyOn)(s, r.id, d));
        const taskIds = s.tasks
            .filter(t => s.assignments.some(a => a.resourceId === r.id && a.taskId === t.id && days.some(d => (0, exports.diffDays)(a.from, d) >= 0 && (0, exports.diffDays)(d, a.to) >= 0)))
            .map(t => t.id);
        const status = occ.includes('doppelt') ? 'doppelt' : occ.every(x => x === 'frei') ? 'frei' : 'verplant';
        return { weekStart: w, status, taskIds, freeDays: occ.slice(0, 5).filter(x => x === 'frei').length };
    })
}));
exports.weeklyDisposition = weeklyDisposition;
const dispositionByObjekt = (s, weekStarts) => {
    const personal = (0, exports.weeklyDisposition)(s, weekStarts);
    const groups = s.objekte.map(o => ({ objektId: o.id, name: o.name }));
    if (s.tasks.some(t => !t.objektId || !s.objekte.some(o => o.id === t.objektId)))
        groups.push({ objektId: '', name: 'ohne Objekt' });
    return groups.map(g => {
        const mine = new Set(s.tasks.filter(t => (g.objektId ? t.objektId === g.objektId : !s.objekte.some(o => o.id === t.objektId))).map(t => t.id));
        return {
            ...g,
            weeks: weekStarts.map((w, i) => ({
                weekStart: w,
                entries: personal.flatMap(r => {
                    const wk = r.weeks[i];
                    const taskIds = wk.taskIds.filter(id => mine.has(id));
                    return taskIds.length ? [{ resourceId: r.resourceId, taskIds, status: wk.status }] : [];
                })
            }))
        };
    });
};
exports.dispositionByObjekt = dispositionByObjekt;
exports.EVENT_NUMBER = /^EV-\d{4}-\d{8}-\d{3,}$/;
const eventNumber = (s, objektId, day) => {
    const kom = s.objekte.find(o => o.id === objektId)?.kostenstelle ?? '0000';
    const prefix = `EV-${kom}-${day.replace(/-/g, '')}-`;
    let max = 0;
    for (const e of s.events)
        if (typeof e.nummer === 'string' && e.nummer.startsWith(prefix))
            max = Math.max(max, Number.parseInt(e.nummer.slice(prefix.length), 10) || 0);
    return `${prefix}${String(max + 1).padStart(3, '0')}`;
};
exports.eventNumber = eventNumber;
const withEventNumbers = (s) => {
    if (s.events.every(e => typeof e.nummer === 'string' && e.nummer !== ''))
        return s;
    let working = { ...s, events: s.events.map(e => (typeof e.nummer === 'string' ? e : { ...e, nummer: '' })) };
    for (const e of s.events) {
        if (typeof e.nummer === 'string' && e.nummer !== '')
            continue;
        const objektId = s.tasks.find(t => t.id === e.taskId)?.objektId;
        const nummer = (0, exports.eventNumber)(working, objektId, e.from);
        working = { ...working, events: working.events.map(x => (x.id === e.id ? { ...x, nummer } : x)) };
    }
    return working;
};
exports.withEventNumbers = withEventNumbers;
const oneOf = (v, list) => list.includes(v);
const assessmentProblem = (a) => {
    if (a.wirkung !== undefined && !oneOf(a.wirkung, exports.WIRKUNGEN))
        return 'Wirkung ungültig';
    const w = a.ausweichmoeglichkeit;
    if (w && (!oneOf(w.vorhanden, exports.VORHANDEN_WERTE) || (w.genutzt !== '' && !oneOf(w.genutzt, exports.GENUTZT_WERTE))))
        return 'Ausweichmöglichkeit ungültig';
    const g = a.gegenmassnahme;
    if (g && [g.moeglich, g.durchgefuehrt, g.wirksam].some(v => v !== '' && !oneOf(v, exports.JA_NEIN_WERTE)))
        return 'Gegenmaßnahme ungültig';
    if (a.nachweise?.some(n => !oneOf(n.art, exports.NACHWEIS_ARTEN) || !n.bezeichnung.trim()))
        return 'Nachweis ungültig (Art aus der Liste, Bezeichnung nötig)';
    return null;
};
const EMPTY_AUSWEICH = { vorhanden: 'Unklar', beschreibung: '', genutzt: '' };
const EMPTY_GEGEN = { moeglich: '', beschreibung: '', durchgefuehrt: '', wirksam: '' };
const createEventFromTask = (s, taskId, input, takenOn) => {
    const t = s.tasks.find(x => x.id === taskId);
    if (!t)
        throw new RangeError('unknown task');
    if (!input.title.trim())
        throw new RangeError('Ereignis ohne Titel');
    if (!(0, exports.isIsoDay)(input.from))
        throw new RangeError('Ereignisbeginn ungültig');
    if (input.to && (!(0, exports.isIsoDay)(input.to) || (0, exports.diffDays)(input.from, input.to) < 0))
        throw new RangeError('Ereignisende ungültig');
    const problem = assessmentProblem(input);
    if (problem)
        throw new RangeError(problem);
    const resources = s.assignments.filter(a => a.taskId === taskId).map(a => {
        const r = s.resources.find(x => x.id === a.resourceId);
        return { type: r.type, label: r.label, from: a.from, to: a.to };
    });
    const snapshot = {
        taskId, planKey: t.planKey, title: t.title, ort: t.ort, lvRef: t.lvRef,
        sollStart: t.sollStart, sollEnd: t.sollEnd, resources, takenOn
    };
    const event = {
        id: (0, ids_ts_1.nextId)('pe'), nummer: (0, exports.eventNumber)(s, t.objektId, input.from), taskId, snapshot, title: input.title, from: input.from, to: input.to ?? '', istZustand: input.istZustand ?? '', ursache: input.ursache ?? '',
        wirkung: input.wirkung ?? 'noch nicht beurteilt', ausweichmoeglichkeit: { ...(input.ausweichmoeglichkeit ?? EMPTY_AUSWEICH) },
        gegenmassnahme: { ...(input.gegenmassnahme ?? EMPTY_GEGEN) }, nachweise: (input.nachweise ?? []).map(n => ({ ...n }))
    };
    return { state: { ...s, events: [...s.events, event] }, event };
};
exports.createEventFromTask = createEventFromTask;
const assessEvent = (s, eventId, a) => {
    const e = s.events.find(x => x.id === eventId);
    if (!e)
        throw new RangeError('unknown event');
    const problem = assessmentProblem(a);
    if (problem)
        throw new RangeError(problem);
    return {
        ...s,
        events: s.events.map(x => x.id !== eventId ? x : {
            ...x,
            wirkung: a.wirkung ?? x.wirkung,
            ausweichmoeglichkeit: a.ausweichmoeglichkeit ? { ...a.ausweichmoeglichkeit } : x.ausweichmoeglichkeit,
            gegenmassnahme: a.gegenmassnahme ? { ...a.gegenmassnahme } : x.gegenmassnahme,
            nachweise: a.nachweise ? a.nachweise.map(n => ({ ...n })) : x.nachweise
        })
    };
};
exports.assessEvent = assessEvent;
const endEvent = (s, eventId, to) => {
    const e = s.events.find(x => x.id === eventId);
    if (!e)
        throw new RangeError('unknown event');
    if (!(0, exports.isIsoDay)(to) || (0, exports.diffDays)(e.from, to) < 0)
        throw new RangeError('Ereignisende ungültig');
    return { ...s, events: s.events.map(x => (x.id === eventId ? { ...x, to } : x)) };
};
exports.endEvent = endEvent;
const DEP_TYPES = ['EA', 'AA', 'EE', 'AE'];
const wouldCreateCycle = (s, predecessorId, successorId) => {
    if (predecessorId === successorId)
        return true;
    const seen = new Set();
    const stack = [successorId];
    while (stack.length) {
        const cur = stack.pop();
        if (cur === predecessorId)
            return true;
        if (seen.has(cur))
            continue;
        seen.add(cur);
        for (const d of s.dependencies)
            if (d.predecessorId === cur)
                stack.push(d.successorId);
    }
    return false;
};
exports.wouldCreateCycle = wouldCreateCycle;
const addDependency = (s, predecessorId, successorId, type = 'EA', lagDays = 0) => {
    if (!s.tasks.some(t => t.id === predecessorId) || !s.tasks.some(t => t.id === successorId))
        throw new RangeError('unknown task');
    if (!DEP_TYPES.includes(type))
        throw new RangeError('Abhängigkeitstyp ungültig');
    if (!Number.isInteger(lagDays))
        throw new RangeError('Zeitversatz muss eine ganze Zahl sein');
    if (predecessorId === successorId)
        throw new RangeError('Ein Planvorgang kann nicht von sich selbst abhängen');
    if (s.dependencies.some(d => d.predecessorId === predecessorId && d.successorId === successorId))
        throw new RangeError('Abhängigkeit besteht bereits');
    if ((0, exports.wouldCreateCycle)(s, predecessorId, successorId))
        throw new RangeError('Abhängigkeit würde einen Kreis bilden');
    return { ...s, dependencies: [...s.dependencies, { id: (0, ids_ts_1.nextId)('d'), predecessorId, successorId, type, lagDays }] };
};
exports.addDependency = addDependency;
const removeDependency = (s, dependencyId) => {
    if (!s.dependencies.some(d => d.id === dependencyId))
        throw new RangeError('unknown dependency');
    return { ...s, dependencies: s.dependencies.filter(d => d.id !== dependencyId) };
};
exports.removeDependency = removeDependency;
const checkDependency = (s, dependencyId) => {
    const d = s.dependencies.find(x => x.id === dependencyId);
    if (!d)
        throw new RangeError('unknown dependency');
    const p = s.tasks.find(t => t.id === d.predecessorId);
    const q = s.tasks.find(t => t.id === d.successorId);
    const [bound, actual] = d.type === 'EA' ? [(0, exports.addDays)(p.sollEnd, 1 + d.lagDays), q.sollStart]
        : d.type === 'AA' ? [(0, exports.addDays)(p.sollStart, d.lagDays), q.sollStart]
            : d.type === 'EE' ? [(0, exports.addDays)(p.sollEnd, d.lagDays), q.sollEnd]
                : [(0, exports.addDays)(p.sollStart, d.lagDays), q.sollEnd];
    const slackDays = (0, exports.diffDays)(bound, actual);
    return { dependencyId, earliest: bound, slackDays, ok: slackDays >= 0 };
};
exports.checkDependency = checkDependency;
const downstreamTasks = (s, taskId) => {
    const out = [];
    const seen = new Set([taskId]);
    let frontier = [taskId];
    while (frontier.length) {
        const next = [];
        for (const id of frontier)
            for (const d of s.dependencies) {
                if (d.predecessorId === id && !seen.has(d.successorId)) {
                    seen.add(d.successorId);
                    next.push(d.successorId);
                }
            }
        for (const id of next)
            out.push(s.tasks.find(t => t.id === id));
        frontier = next;
    }
    return out;
};
exports.downstreamTasks = downstreamTasks;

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
"src/state/day-report.js": function (require, exports, module) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.emptyDayReport = exports.emptyExtras = exports.defaultEmployeeView = void 0;
exports.splitEmployees = splitEmployees;
exports.joinEmployees = joinEmployees;
exports.applyPrefill = applyPrefill;
const prefill_ts_1 = require("../core/prefill.js");
const defaultEmployeeView = () => ({ collapsed: false, selected: false, prefill: '' });
exports.defaultEmployeeView = defaultEmployeeView;
const emptyExtras = () => ({ equipment: '', material: '', contacts: '' });
exports.emptyExtras = emptyExtras;
const emptyDayReport = (key) => ({ ...key, employees: [], events: [], extras: (0, exports.emptyExtras)() });
exports.emptyDayReport = emptyDayReport;
function splitEmployees(employees) {
    const view = { employees: {} };
    const data = employees.map(({ collapsed, selected, prefill, ...rest }) => {
        view.employees[rest.id] = { collapsed, selected, prefill };
        return rest;
    });
    return { data, view };
}
function joinEmployees(data, view) {
    return data.map(employee => ({ ...employee, ...(0, exports.defaultEmployeeView)(), ...view.employees[employee.id] }));
}
function applyPrefill(report, view, entries, source) {
    const result = (0, prefill_ts_1.prefillEmployees)(joinEmployees(report.employees, view), entries, source);
    const { data, view: nextView } = splitEmployees(result.employees);
    return { report: { ...report, employees: data }, view: nextView, added: result.added, skipped: result.skipped };
}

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
  globalThis.AC01Core = Object.freeze(Object.assign({}, load("src/compat/ac01-classic.js"), { build: "sha256:a4c4268b9213dd44" }));
})();
