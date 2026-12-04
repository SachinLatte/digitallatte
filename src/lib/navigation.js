import { connectToDatabase } from "./mongodb";
import SiteNavigation from "../models/SiteNavigation";
import { cloneDefaultNavigation, DEFAULT_SITE_NAVIGATION } from "../data/defaultNavigation";

if (!global._fallbackNavigation) {
  global._fallbackNavigation = cloneDefaultNavigation();
}

function sanitizeHref(href, fallback = "/") {
  const clean = typeof href === "string" ? href.trim() : "";
  if (!clean) return fallback;
  if (/^(https?:\/\/|\/|#|mailto:|tel:)/i.test(clean)) return clean;
  return `/${clean.replace(/^\/+/, "")}`;
}

function sanitizeLinks(links, fallbackLinks) {
  if (!Array.isArray(links)) return fallbackLinks;
  return links
    .filter((item) => item && typeof item.name === "string" && item.name.trim())
    .map((item, idx) => ({
      id: typeof item.id === "string" && item.id.trim() ? item.id.trim() : `link-${Date.now()}-${idx}`,
      name: item.name.trim().slice(0, 80),
      href: sanitizeHref(item.href, "/"),
      visible: item.visible !== false,
      hasDropdown: Boolean(item.hasDropdown),
      newTab: Boolean(item.newTab),
      dropdownGroups: Array.isArray(item.dropdownGroups)
        ? sanitizeMegaMenu(item.dropdownGroups, [])
        : [],
    }));
}

function sanitizeMegaMenu(groups, fallbackGroups) {
  if (!Array.isArray(groups)) return fallbackGroups;
  return groups
    .filter((g) => g && typeof g.title === "string" && g.title.trim())
    .map((g, gIdx) => ({
      id: typeof g.id === "string" && g.id.trim() ? g.id.trim() : `group-${Date.now()}-${gIdx}`,
      category:
        typeof g.category === "string" && g.category.trim()
          ? g.category.trim()
          : `group-${gIdx + 1}`,
      title: g.title.trim().slice(0, 60),
      href: sanitizeHref(g.href, "/what-we-brew"),
      visible: g.visible !== false,
      items: Array.isArray(g.items)
        ? g.items
            .filter((it) => it && typeof it.title === "string" && it.title.trim())
            .map((it, iIdx) => ({
              id: typeof it.id === "string" && it.id.trim() ? it.id.trim() : `item-${Date.now()}-${iIdx}`,
              title: it.title.trim().slice(0, 80),
              href: sanitizeHref(it.href, "/what-we-brew"),
              visible: it.visible !== false,
            }))
        : [],
    }));
}

export function normalizeNavigationPayload(input = {}) {
  const defaults = cloneDefaultNavigation();
  return {
    headerLinks: sanitizeLinks(input.headerLinks, defaults.headerLinks),
    megaMenuGroups: sanitizeMegaMenu(input.megaMenuGroups, defaults.megaMenuGroups),
    footerLinks: sanitizeLinks(input.footerLinks, defaults.footerLinks),
    copyrightAgencyText:
      typeof input.copyrightAgencyText === "string" && input.copyrightAgencyText.trim()
        ? input.copyrightAgencyText.trim().slice(0, 120)
        : DEFAULT_SITE_NAVIGATION.copyrightAgencyText,
    copyrightAgencyUrl: sanitizeHref(input.copyrightAgencyUrl, DEFAULT_SITE_NAVIGATION.copyrightAgencyUrl),
    legalLinks: sanitizeLinks(input.legalLinks, defaults.legalLinks),
  };
}

export async function getSiteNavigation() {
  try {
    await connectToDatabase();
    let doc = await SiteNavigation.findOne({ key: "primary" }).lean();
    if (!doc) {
      const defaults = cloneDefaultNavigation();
      doc = await SiteNavigation.create({ key: "primary", ...defaults });
      doc = doc.toObject();
    }
    const normalized = normalizeNavigationPayload(doc);
    global._fallbackNavigation = normalized;
    return {
      ...normalized,
      updatedAt: doc.updatedAt || null,
      updatedBy: doc.updatedBy || "",
    };
  } catch {
    return {
      ...normalizeNavigationPayload(global._fallbackNavigation),
      updatedAt: null,
      updatedBy: "",
    };
  }
}

export async function saveSiteNavigation(payload, updatedBy = "") {
  const normalized = normalizeNavigationPayload(payload);
  global._fallbackNavigation = normalized;

  try {
    await connectToDatabase();
    const doc = await SiteNavigation.findOneAndUpdate(
      { key: "primary" },
      { $set: { key: "primary", ...normalized, updatedBy } },
      { upsert: true, new: true }
    ).lean();
    return {
      ...normalizeNavigationPayload(doc),
      updatedAt: doc?.updatedAt || new Date().toISOString(),
      updatedBy: doc?.updatedBy || updatedBy,
    };
  } catch {
    return {
      ...normalized,
      updatedAt: new Date().toISOString(),
      updatedBy,
    };
  }
}

export async function resetSiteNavigation(updatedBy = "") {
  return await saveSiteNavigation(cloneDefaultNavigation(), updatedBy);
}
