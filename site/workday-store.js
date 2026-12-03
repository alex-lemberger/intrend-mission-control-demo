/*
 * One authoritative in-memory store for recorded working days (synthetic demo, no persistence).
 *
 * It mirrors the contract of the TypeScript core (output/mission-control-spfx/src/repository/day-report-repository.ts):
 *   - a DayReport is { projectId, date, employees: EmployeeData[], events: EventRow[], extras } and holds business data only;
 *     UI-only row state (collapsed, selected, prefill) is never stored (see src/state/day-report.ts, splitEmployees);
 *   - the key is project + date; save(report, basedOn) replaces the whole report stored for that key, but only if the stored
 *     day is still the one basedOn names (null = no such day yet), otherwise AC01Core.SaveConflictError; it returns the new version.
 *     loadForEdit() gives the report with its version (here: its content as text); load() returns null when unknown;
 *   - callers and the store never share mutable state: save() and load() copy.
 * list() is an addition the contract deliberately leaves undefined; Mission Control needs it to show the saved days.
 * Not a domain model, a storage schema or an approved business rule.
 *
 * Two flavours with the same contract:
 *   createWorkdayStore()        in memory only; everything is lost when the page reloads (used by the contract tests);
 *   createStoredWorkdayStore()  keeps the days in this browser's localStorage on this device (nothing is sent anywhere),
 *                               key 'intrend-mc-demo:workdays:v1'; without usable storage it silently stays in memory and
 *                               isPersistent() says so. Content it cannot read (broken or another version) is never overwritten:
 *                               it stays untouched and this page view works in memory. Local convenience for the private prototype with synthetic data:
 *                               NOT a database, no sharing between devices or users, no backup, no merging.
 *                               Also used by the public demo (owner's decision of 2026-11-21): the public workflow allows browser
 *                               storage only in this file and in the planner bundle, only under this demo's own key (see
 *                               STORAGE_KEY below),
 *                               and only with the warning to enter invented data only.
 */
(function (root) {
  'use strict';

  // JSON-encoded tuple: no separator character can make two different keys collide.
  const keyOf = ({ projectId, date }) => JSON.stringify([projectId, date]);

  // Strips UI-only row state (same split as the TypeScript splitEmployees) and copies everything.
  function toDayReport({ projectId, date, employees, events, extras }) {
    return structuredClone({
      projectId,
      date,
      employees: employees.map(({ collapsed, selected, prefill, ...data }) => data),
      events,
      extras: { equipment: extras.equipment, material: extras.material, contacts: extras.contacts }
    });
  }

  const versionOf = report => (report ? JSON.stringify(report) : null);
  // A save is only allowed on the version it is based on. The error class comes from the core, which loads first.
  function checkVersion(stored, basedOn, key) {
    if (versionOf(stored) !== basedOn) throw new root.AC01Core.SaveConflictError(`${key} is not the version this save is based on`);
  }

  function createWorkdayStore() {
    const reports = new Map();
    return {
      async load(key) {
        const stored = reports.get(keyOf(key));
        return stored ? structuredClone(stored) : null;
      },
      async loadForEdit(key) {
        const stored = reports.get(keyOf(key));
        return stored ? { report: structuredClone(stored), version: versionOf(stored) } : null;
      },
      async save(report, basedOn) {
        checkVersion(reports.get(keyOf(report)), basedOn, keyOf(report));
        reports.set(keyOf(report), structuredClone(report));
        return versionOf(report);
      },
      // Newest date first; equal dates keep the order in which their project was first saved.
      async list() {
        return [...reports.values()].map(report => structuredClone(report)).sort((a, b) => b.date.localeCompare(a.date));
      },
      async clear() { reports.clear(); },
      isPersistent() { return false; }
    };
  }

  const STORAGE_KEY = 'intrend-mc-demo:workdays:v1';
  // The shape check of what comes back from the browser lives in the core (core.isStoredDayReport): anything that would break the screens is
  // dropped, not repaired. Only WHERE the days are kept (this file) stays outside the core.
  const core = root.AC01Core;
  if (!core) throw new Error('AC01Core missing: load vendor/ac01-core.bundle.js before workday-store.js');
  const { isIsoDate, isStoredDayReport } = core;

  // options.isValidDate: only the shared repository contract tests pass a looser rule (they use arbitrary key strings).
  function createStoredWorkdayStore(getStorage = () => globalThis.localStorage, { isValidDate = isIsoDate } = {}) {
    const memory = createWorkdayStore();
    let inMemory = false;               // sticky: once storage fails, this page view works from memory (stored days were copied over)
    const storage = () => { try { const s = getStorage(); return s && typeof s.getItem === 'function' ? s : null; } catch { return null; } };
    // null = storage unusable, or its content is not readable (it is then left untouched, never overwritten); [] = nothing stored
    const readDays = () => {
      const s = storage(); if (!s) return null;
      try {
        const raw = s.getItem(STORAGE_KEY); if (raw === null) return [];
        const data = JSON.parse(raw);
        return data && data.version === 1 && Array.isArray(data.days) ? data.days.filter(day => isStoredDayReport(day, isValidDate)) : null;
      } catch { return null; }
    };
    const writeDays = days => { const s = storage(); if (!s) return false; try { s.setItem(STORAGE_KEY, JSON.stringify({ version: 1, days })); return true; } catch { return false; } };
    const toMemory = async days => { for (const day of days || []) await memory.save(day, versionOf(await memory.load(day))); inMemory = true; };
    // Same order rules as the in-memory Map: a replaced day keeps its place, a new day goes last.
    const withReport = (days, report) => { const at = days.findIndex(day => keyOf(day) === keyOf(report)); const copy = days.slice(); if (at >= 0) copy[at] = report; else copy.push(report); return copy; };
    const load = async key => {
      if (!inMemory) { const days = readDays(); if (days) { const hit = days.find(day => keyOf(day) === keyOf(key)); return hit ? structuredClone(hit) : null; } await toMemory(null); }
      return memory.load(key);
    };
    return {
      load,
      async loadForEdit(key) {
        const report = await load(key);
        return report ? { report, version: versionOf(report) } : null;
      },
      async save(report, basedOn) {
        const copy = structuredClone(report);
        if (!inMemory) {
          const days = readDays();
          if (days) {                                        // compare and write with no await in between (another tab shares the storage)
            checkVersion(days.find(day => keyOf(day) === keyOf(copy)), basedOn, keyOf(copy));
            if (writeDays(withReport(days, copy))) return versionOf(copy);
          }
          await toMemory(days);                              // storage unusable or full: keep what was stored, continue in memory
        }
        return memory.save(copy, basedOn);
      },
      async list() {
        if (!inMemory) { const days = readDays(); if (days) return days.map(day => structuredClone(day)).sort((a, b) => b.date.localeCompare(a.date)); await toMemory(null); }
        return memory.list();
      },
      async clear() { await memory.clear(); const s = storage(); if (s) { try { s.removeItem(STORAGE_KEY); } catch { /* nothing to do */ } } },
      isPersistent() { return !inMemory && readDays() !== null; }
    };
  }

  root.WorkdayStore = { toDayReport, createWorkdayStore, createStoredWorkdayStore, STORAGE_KEY, store: createStoredWorkdayStore() };
})(globalThis);
