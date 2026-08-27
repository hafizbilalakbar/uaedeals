// ---------------------------------------------------------------------------
// data.js — read layer for all configurable data.
//
// Merges static config (src/config) with admin overrides from the local
// store. Components NEVER read localStorage directly — they always go through
// this module so a future backend can swap in behind the same functions.
// ---------------------------------------------------------------------------

import { store } from "./store";
import { groups as defaultGroups } from "../config/groups";
import { categories as defaultCategories } from "../config/categories";
import { emirates as defaultEmirates } from "../config/emirates";
import { promotion as defaultPromotion } from "../config/promotion";
import { contact as defaultContact } from "../config/contact";
import { destinations as defaultDestinations } from "../config/destinations";
import { site as defaultSite } from "../config/site";
import { realEstate as defaultRealEstate } from "../config/realestate";
import { packages as defaultPackages, sellerTypes } from "../config/packages";

function applyGroupOverrides() {
  const { added, updated, hidden, order } = store.getState().groups;
  const map = new Map();
  defaultGroups.forEach((g) => map.set(g.id, { ...g, origin: "config" }));
  added.forEach((g) => map.set(g.id, { ...g, origin: "admin" }));
  Object.entries(updated).forEach(([id, g]) => {
    if (map.has(id)) map.set(id, { ...map.get(id), ...g, origin: map.get(id).origin });
    else map.set(id, { ...g, origin: "admin" });
  });

  let list = [...map.values()].filter((g) => !hidden.includes(g.id));
  if (order && order.length) {
    const pos = new Map(order.map((id, i) => [id, i]));
    list = list.sort((a, b) => {
      const pa = pos.has(a.id) ? pos.get(a.id) : 1e6;
      const pb = pos.has(b.id) ? pos.get(b.id) : 1e6;
      if (pa !== pb) return pa - pb;
      return a.order - b.order;
    });
  } else {
    list = list.sort((a, b) => a.order - b.order);
  }
  return list;
}

export const data = {
  getGroups: () => applyGroupOverrides(),
  getGroupById: (id) => applyGroupOverrides().find((g) => g.id === id),
  getVisibleGroups: () => applyGroupOverrides().filter((g) => g.visible !== false),
  getFeaturedGroups: () => applyGroupOverrides().filter((g) => g.featured && g.visible !== false),
  getGroupsByCategory: (cat) => applyGroupOverrides().filter((g) => g.category === cat),

  getCategories: () => {
    const { added, updated, hidden } = store.getState().categories;
    const map = new Map(defaultCategories.map((c) => [c.id, c]));
    added.forEach((c) => map.set(c.id, c));
    Object.entries(updated).forEach(([id, c]) => map.set(id, { ...(map.get(id) || {}), ...c }));
    return [...map.values()].filter((c) => !hidden.includes(c.id));
  },
  getCategory: (id) => data.getCategories().find((c) => c.id === id || c.filter === id),
  getCategoryFilters: () => {
    const cats = data.getCategories();
    const set = new Set(["All"]);
    cats.forEach((c) => set.add(c.filter));
    return [...set];
  },

  getPackages: () => {
    const updated = store.getState().packages.updated;
    return defaultPackages.map((p) => ({ ...p, ...(updated[p.id] || {}) }));
  },
  getPackage: (id) => data.getPackages().find((p) => p.id === id),
  getPackageById: (id) => data.getPackages().find((p) => p.id === id),
  getRealEstatePackage: (id) => data.getRealEstate().packages.find((p) => p.id === id),
  getSellerTypes: () => sellerTypes,

  getPromotion: () => ({ ...defaultPromotion, ...(store.getState().settings.promotion || {}) }),
  getContact: () => ({ ...defaultContact, ...(store.getState().settings.contact || {}) }),
  getDestinations: () => ({ ...defaultDestinations, ...(store.getState().settings.destinations || {}) }),
  getSite: () => ({ ...defaultSite, ...(store.getState().settings.site || {}) }),

  getRealEstate: () => {
    const { added, updated, hidden } = store.getState().realEstate;
    const map = new Map(defaultRealEstate.communities.map((g) => [g.id, g]));
    added.forEach((g) => map.set(g.id, g));
    Object.entries(updated).forEach(([id, g]) => map.set(id, { ...(map.get(id) || {}), ...g }));
    const communities = [...map.values()].filter((g) => !hidden.includes(g.id));
    const pkgUpdated = store.getState().packages.realEstateUpdated || {};
    const packages = defaultRealEstate.packages.map((p) => ({ ...p, ...(pkgUpdated[p.id] || {}) }));
    return { ...defaultRealEstate, communities, packages };
  },

  getSubmissions: () => store.getState().submissions,
  getSubmission: (id) => store.getState().submissions.find((s) => s.id === id),
  getPurchases: () => store.getState().purchases,
  getPurchase: (id) => store.getState().purchases.find((p) => p.id === id),
  getEvents: () => store.getState().events,

  // Emirates (Network Builder overrides applied)
  getEmirates: () => {
    const { added, updated, hidden, order } = store.getState().emirates;
    const map = new Map(defaultEmirates.map((e) => [e.id, e]));
    added.forEach((e) => map.set(e.id, e));
    Object.entries(updated).forEach(([id, e]) => map.set(id, { ...(map.get(id) || {}), ...e }));
    let list = [...map.values()].filter((e) => !hidden.includes(e.id));
    if (order && order.length) {
      const pos = new Map(order.map((id, i) => [id, i]));
      list = list.sort((a, b) => {
        const pa = pos.has(a.id) ? pos.get(a.id) : 1e6;
        const pb = pos.has(b.id) ? pos.get(b.id) : 1e6;
        if (pa !== pb) return pa - pb;
        return a.order - b.order;
      });
    } else {
      list = list.sort((a, b) => a.order - b.order);
    }
    return list;
  },
  getEmirate: (idOrSlug) => data.getEmirates().find((e) => e.id === idOrSlug || e.slug === idOrSlug),

  getCompanies: () => store.getState().companies,
  getCompany: (id) => store.getState().companies.find((c) => c.id === id),

  getRequests: () => store.getState().requests,
  getRequest: (id) => store.getState().requests.find((r) => r.id === id),
  getBusinesses: () => store.getState().businesses,
};

export { sellerTypes };