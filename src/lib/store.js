// ---------------------------------------------------------------------------
// store.js — lightweight localStorage-backed application store.
//
// This is the NO-DATABASE phase data layer. State is persisted to this
// browser's localStorage ONLY — it is NOT globally visible to every visitor.
// The public UI reads through data.js which merges static config with these
// overrides. A future backend can replace this module behind the same API
// (getState / update / subscribe) without rewriting the UI.
// ---------------------------------------------------------------------------

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "uaedeals:store:v1";

const defaultState = {
  version: 1,
  // Admin-editable settings overrides (merged over config defaults)
  settings: {},
  // Group overrides
  groups: { added: [], updated: {}, hidden: [], order: [] },
  // Category overrides
  categories: { added: [], updated: {}, hidden: [] },
  // Real-estate overrides
  realEstate: { added: [], updated: {}, hidden: [] },
  // Package overrides
  packages: { updated: {} },
  // Emirate overrides (Network Builder)
  emirates: { added: [], updated: {}, hidden: [], order: [] },
  // User requests awaiting admin review (community / employer)
    businesses: [],
    requests: [],
  // Company / employer access records
  companies: [],
  // Ad submissions (local demo only)
  submissions: [],
  // Support tickets (help & support form submissions)
  supportTickets: [],
  // Package purchases / payments awaiting or past verification (local demo only)
  purchases: [],
  // Local analytics events (demo only, replaced by a real provider later)
  events: [],
  // Admin session (dev gate)
  adminSession: { authed: false, at: null },
};

let state = load();

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultState };
    const parsed = JSON.parse(raw);
    return { ...defaultState, ...parsed, version: 1 };
  } catch {
    return { ...defaultState };
  }
}

function persist(next) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage full or unavailable — keep state in memory only.
  }
}

const listeners = new Set();

function emit() {
  listeners.forEach((l) => l());
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      const fresh = load();
      if (JSON.stringify(fresh) !== JSON.stringify(state)) {
        state = fresh;
        emit();
      }
    }
  });
}

export const store = {
  getState: () => state,
  subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  update(fn) {
    const next = typeof fn === "function" ? fn(state) : fn;
    state = { ...state, ...next };
    persist(state);
    emit();
  },
  reset() {
    state = { ...defaultState };
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* noop */
    }
    emit();
  },
};

export function useStore() {
  // Third arg (getServerSnapshot) keeps server-side rendering of store-backed
  // components from crashing on the missing-snapshot guard.
  return useSyncExternalStore(store.subscribe, store.getState, store.getState);
}

// Convenience setters -------------------------------------------------------

export function updateSettings(patch) {
  store.update((s) => ({
    settings: { ...s.settings, ...patch },
  }));
}

export function setAdminSession(authed) {
  store.update((s) => ({
    adminSession: { authed: Boolean(authed), at: Date.now() },
  }));
}

export function upsertGroup(group) {
  store.update((s) => {
    const added = [...s.groups.added];
    const updated = { ...s.groups.updated };
    if (added.some((g) => g.id === group.id)) {
      const idx = added.findIndex((g) => g.id === group.id);
      added[idx] = group;
    } else if (updated[group.id]) {
      updated[group.id] = group;
    } else if (isDefaultGroupId(group.id)) {
      updated[group.id] = group;
    } else {
      added.push(group);
    }
    return { groups: { ...s.groups, added, updated } };
  });
}

export function upsertCategory(category) {
  store.update((s) => {
    const added = [...s.categories.added];
    const updated = { ...s.categories.updated };
    if (added.some((c) => c.id === category.id)) {
      const idx = added.findIndex((c) => c.id === category.id);
      added[idx] = category;
    } else if (updated[category.id]) {
      updated[category.id] = category;
    } else if (isDefaultGroupId(category.id)) {
      updated[category.id] = category;
    } else {
      added.push(category);
    }
    return { categories: { ...s.categories, added, updated } };
  });
}

export function deleteCategory(id) {
  store.update((s) => ({
    categories: {
      ...s.categories,
      added: s.categories.added.filter((c) => c.id !== id),
      updated: omit(s.categories.updated, id),
      hidden: s.categories.hidden.filter((x) => x !== id),
    },
  }));
}

export function hideCategory(id, hidden) {
  store.update((s) => {
    const set = new Set(s.categories.hidden);
    if (hidden) set.add(id);
    else set.delete(id);
    return { categories: { ...s.categories, hidden: [...set] } };
  });
}

export function upsertPackage(pkg) {
  store.update((s) => ({
    packages: {
      updated: { ...s.packages.updated, [pkg.id]: { ...(s.packages.updated[pkg.id] || {}), ...pkg } },
    },
  }));
}

export function upsertRealEstatePackage(pkg) {
  store.update((s) => ({
    packages: {
      ...s.packages,
      realEstateUpdated: {
        ...(s.packages.realEstateUpdated || {}),
        [pkg.id]: { ...(s.packages.realEstateUpdated?.[pkg.id] || {}), ...pkg },
      },
    },
  }));
}

// --- Emirate overrides (Network Builder) -------------------------------

export function upsertEmirate(emirate) {
  store.update((s) => {
    const added = [...s.emirates.added];
    const updated = { ...s.emirates.updated };
    if (added.some((e) => e.id === emirate.id)) {
      const idx = added.findIndex((e) => e.id === emirate.id);
      added[idx] = emirate;
    } else if (updated[emirate.id]) {
      updated[emirate.id] = emirate;
    } else if (emirate.id.startsWith("cfg-")) {
      updated[emirate.id] = emirate;
    } else {
      added.push(emirate);
    }
    return { emirates: { ...s.emirates, added, updated } };
  });
}

export function deleteEmirate(id) {
  store.update((s) => ({
    emirates: {
      ...s.emirates,
      added: s.emirates.added.filter((e) => e.id !== id),
      updated: omit(s.emirates.updated, id),
      hidden: s.emirates.hidden.filter((x) => x !== id),
      order: s.emirates.order.filter((x) => x !== id),
    },
  }));
}

export function hideEmirate(id, hidden) {
  store.update((s) => {
    const set = new Set(s.emirates.hidden);
    if (hidden) set.add(id);
    else set.delete(id);
    return { emirates: { ...s.emirates, hidden: [...set] } };
  });
}

export function setEmirateOrder(ids) {
  store.update((s) => ({ emirates: { ...s.emirates, order: ids } }));
}

// --- Requests (community / employer) -------------------------

export function addRequest(request) {
  store.update((s) => ({
    requests: [request, ...s.requests].slice(0, 500),
  }));
}

export function updateRequest(id, patch) {
  store.update((s) => ({
    requests: s.requests.map((r) =>
      r.id === id ? { ...r, ...patch, updatedAt: Date.now() } : r
    ),
  }));
}

export function deleteRequest(id) {
  store.update((s) => ({ requests: s.requests.filter((r) => r.id !== id) }));
}

// --- Company / employer access records ----------------------------------

export function upsertCompany(company) {
  store.update((s) => {
    const list = [...s.companies];
    const idx = list.findIndex((c) => c.id === company.id);
    if (idx >= 0) list[idx] = { ...list[idx], ...company, updatedAt: Date.now() };
    else list.unshift({ ...company, createdAt: Date.now() });
    return { companies: list.slice(0, 300) };
  });
}

export function deleteCompany(id) {
  store.update((s) => ({ companies: s.companies.filter((c) => c.id !== id) }));
}

export function upsertRealEstateCommunity(community) {
  store.update((s) => {
    const added = [...s.realEstate.added];
    const updated = { ...s.realEstate.updated };
    if (added.some((c) => c.id === community.id)) {
      const idx = added.findIndex((c) => c.id === community.id);
      added[idx] = community;
    } else if (updated[community.id]) {
      updated[community.id] = community;
    } else if (isDefaultGroupId(community.id)) {
      updated[community.id] = community;
    } else {
      added.push(community);
    }
    return { realEstate: { ...s.realEstate, added, updated } };
  });
}

export function deleteRealEstateCommunity(id) {
  store.update((s) => ({
    realEstate: {
      ...s.realEstate,
      added: s.realEstate.added.filter((c) => c.id !== id),
      updated: omit(s.realEstate.updated, id),
      hidden: s.realEstate.hidden.filter((x) => x !== id),
    },
  }));
}

export function hideRealEstateCommunity(id, hidden) {
  store.update((s) => {
    const set = new Set(s.realEstate.hidden);
    if (hidden) set.add(id);
    else set.delete(id);
    return { realEstate: { ...s.realEstate, hidden: [...set] } };
  });
}

function isDefaultGroupId(id) {
  return id.startsWith("cfg-");
}

export function deleteGroup(id) {
  store.update((s) => ({
    groups: {
      ...s.groups,
      added: s.groups.added.filter((g) => g.id !== id),
      updated: omit(s.groups.updated, id),
      hidden: s.groups.hidden.filter((x) => x !== id),
      order: s.groups.order.filter((x) => x !== id),
    },
  }));
}

export function hideGroup(id, hidden) {
  store.update((s) => {
    const set = new Set(s.groups.hidden);
    if (hidden) set.add(id);
    else set.delete(id);
    return { groups: { ...s.groups, hidden: [...set] } };
  });
}

export function featureGroup(id, featured) {
  store.update((s) => ({
    groups: {
      ...s.groups,
      updated: {
        ...s.groups.updated,
        [id]: { ...(s.groups.updated[id] || {}), featured },
      },
    },
  }));
}

export function setGroupOrder(ids) {
  store.update((s) => ({ groups: { ...s.groups, order: ids } }));
}

export function addSubmission(submission) {
  store.update((s) => ({
    submissions: [submission, ...s.submissions].slice(0, 500),
  }));
}

export function updateSubmission(id, patch) {
  store.update((s) => ({
    submissions: s.submissions.map((sub) =>
      sub.id === id ? { ...sub, ...patch, updatedAt: Date.now() } : sub
    ),
  }));
}

export function deleteSubmission(id) {
  store.update((s) => ({ submissions: s.submissions.filter((x) => x.id !== id) }));
}

export function addEvent(event) {
  store.update((s) => ({
    events: [{ ts: Date.now(), ...event }, ...s.events].slice(0, 800),
  }));
}

export function addPurchase(purchase) {
  store.update((s) => ({
    purchases: [purchase, ...s.purchases].slice(0, 500),
  }));
}

export function addSupportTicket(ticket) {
  store.update((s) => ({
    supportTickets: [ticket, ...s.supportTickets].slice(0, 500),
  }));
}

export function updateSupportTicket(id, patch) {
  store.update((s) => ({
    supportTickets: s.supportTickets.map((t) =>
      t.id === id ? { ...t, ...patch, updatedAt: Date.now() } : t
    ),
  }));
}

export function updatePurchase(id, patch) {
  store.update((s) => ({
    purchases: s.purchases.map((p) =>
      p.id === id
        ? {
            ...p,
            ...patch,
            updatedAt: Date.now(),
            timeline: [
              ...(p.timeline || []),
              ...(patch.status && patch.status !== p.status
                ? [{ at: Date.now(), status: patch.status, note: patch.note || "" }]
                : []),
            ],
          }
        : p
    ),
  }));
}

export function deletePurchase(id) {
  store.update((s) => ({ purchases: s.purchases.filter((p) => p.id !== id) }));
}

function omit(obj, key) {
  const next = { ...obj };
  delete next[key];
  return next;
}