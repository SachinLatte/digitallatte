export const ADMIN_ROLES = {
  superadmin: {
    value: "superadmin",
    label: "Super Admin",
    shortLabel: "Super Admin",
    accessScope: "Full Control (CMS + Leads + System)",
    description: "Unrestricted access to Website CMS, Leads & CRM, Team Users, and Settings.",
    permissions: ["cms", "leads", "users", "site_settings", "dashboard", "settings"],
  },
  admin: {
    value: "admin",
    label: "Admin",
    shortLabel: "Admin",
    accessScope: "Full Content & Leads (CMS + Leads)",
    description: "Access to manage Website CMS content and Leads & CRM submissions.",
    permissions: ["cms", "leads", "dashboard", "settings"],
  },
  editor: {
    value: "editor",
    label: "Editor",
    shortLabel: "CMS Editor",
    accessScope: "Website CMS Only (Blogs, Case Studies, Services, Clientele, Navigation)",
    description: "Can create, edit, upload media, and publish Website CMS content & navigation. No access to CRM leads or team settings.",
    permissions: ["cms", "settings"],
  },
  lead_viewer: {
    value: "lead_viewer",
    label: "Lead Viewer",
    shortLabel: "Lead Viewer",
    accessScope: "Leads & CRM Only (Contacts, Careers, Resumes, Comments)",
    description: "Can review and manage enquiries, career applications, resumes, and comments. No Website CMS edit access.",
    permissions: ["leads", "dashboard", "settings"],
  },
};

export const ASSIGNABLE_ROLES = [
  ADMIN_ROLES.editor,
  ADMIN_ROLES.lead_viewer,
  ADMIN_ROLES.superadmin,
];

export function normalizeRole(role) {
  const key = typeof role === "string" ? role.trim().toLowerCase() : "";
  return Object.hasOwn(ADMIN_ROLES, key) ? key : "editor";
}

export function getRoleMeta(role) {
  return ADMIN_ROLES[normalizeRole(role)];
}

export function hasPermission(role, permission) {
  if (!permission) return true;
  const meta = getRoleMeta(role);
  return meta.permissions.includes(permission);
}

export function getRequiredPermissionForPath(pathname) {
  if (!pathname) return null;
  if (
    pathname.startsWith("/admin/blogs") ||
    pathname.startsWith("/admin/case-studies") ||
    pathname.startsWith("/admin/services") ||
    pathname.startsWith("/admin/clientele") ||
    pathname.startsWith("/admin/navigation")
  ) {
    return "cms";
  }
  if (
    pathname.startsWith("/admin/contacts") ||
    pathname.startsWith("/admin/careers") ||
    pathname.startsWith("/admin/resumes") ||
    pathname.startsWith("/admin/comments")
  ) {
    return "leads";
  }
  if (pathname.startsWith("/admin/users")) {
    return "users";
  }
  if (pathname.startsWith("/admin/site-settings")) {
    return "site_settings";
  }
  if (pathname.startsWith("/admin/settings")) {
    return "settings";
  }
  if (pathname === "/admin" || pathname === "/admin/") {
    return "dashboard";
  }
  return null;
}

export function canAccessAdminPath(role, pathname) {
  const required = getRequiredPermissionForPath(pathname);
  return hasPermission(role, required);
}

export function getDefaultAdminRoute(role) {
  if (hasPermission(role, "dashboard")) return "/admin";
  if (hasPermission(role, "cms")) return "/admin/blogs";
  if (hasPermission(role, "leads")) return "/admin/contacts";
  return "/admin/settings";
}
