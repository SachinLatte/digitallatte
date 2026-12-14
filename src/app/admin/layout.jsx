"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  FaChartPie,
  FaAddressBook,
  FaBriefcase,
  FaFileLines,
  FaComments,
  FaGear,
  FaArrowRightFromBracket,
  FaGlobe,
  FaBars,
  FaXmark,
  FaPenNib,
  FaFolderOpen,
  FaWrench,
  FaBuilding,
  FaSliders,
  FaUsersGear,
  FaSitemap,
} from "react-icons/fa6";
import { getAssetPath } from "@/utils/assetPath";
import { canAccessAdminPath, getDefaultAdminRoute, getRoleMeta, hasPermission } from "@/lib/adminRoles";

const NAV_SECTIONS = [
  {
    title: "Website CMS",
    items: [
      { name: "Blogs & Articles", href: "/admin/blogs", icon: FaPenNib, permission: "cms" },
      { name: "Case Studies", href: "/admin/case-studies", icon: FaFolderOpen, permission: "cms" },
      { name: "Services & Expertise", href: "/admin/services", icon: FaWrench, permission: "cms" },
      { name: "Clientele & Logos", href: "/admin/clientele", icon: FaBuilding, permission: "cms" },
      { name: "Navigation & Footer", href: "/admin/navigation", icon: FaSitemap, permission: "cms" },
    ],
  },
  {
    title: "Leads & CRM",
    items: [
      { name: "Dashboard Overview", href: "/admin", icon: FaChartPie, exact: true, permission: "dashboard" },
      { name: "Contact Leads", href: "/admin/contacts", icon: FaAddressBook, permission: "leads" },
      { name: "Job Applications", href: "/admin/careers", icon: FaBriefcase, permission: "leads" },
      { name: "Resume Submissions", href: "/admin/resumes", icon: FaFileLines, permission: "leads" },
      { name: "Blog Comments", href: "/admin/comments", icon: FaComments, permission: "leads" },
    ],
  },
  {
    title: "System & Settings",
    items: [
      { name: "Global Site & SEO", href: "/admin/site-settings", icon: FaSliders, permission: "site_settings" },
      { name: "User Management", href: "/admin/users", icon: FaUsersGear, permission: "users" },
      { name: "Settings & Password", href: "/admin/settings", icon: FaGear, permission: "settings" },
    ],
  },
];

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if current route is an auth page (login/forgot-password/reset-password)
  const isAuthPage =
    pathname.startsWith("/admin/login") ||
    pathname.startsWith("/admin/forgot-password") ||
    pathname.startsWith("/admin/reset-password");

  useEffect(() => {
    if (isAuthPage) return;

    let isMounted = true;

    async function checkAuth() {
      try {
        const res = await fetch(getAssetPath("/api/admin/auth/me/"));
        if (!res.ok) {
          if (isMounted) {
            setUser(null);
            setLoading(true);
          }
          router.replace("/admin/login");
          return;
        }
        const data = await res.json();
        if (data && data.success && data.user) {
          if (isMounted) {
            setUser(data.user);
            setLoading(false);
          }
        } else {
          if (isMounted) {
            setUser(null);
            setLoading(true);
          }
          router.replace("/admin/login");
        }
      } catch (err) {
        if (isMounted) {
          setUser(null);
          setLoading(true);
        }
        router.replace("/admin/login");
      }
    }

    checkAuth();

    return () => {
      isMounted = false;
    };
  }, [pathname, isAuthPage, router]);

  const handleLogout = async () => {
    try {
      setUser(null);
      setLoading(true);
      await fetch(getAssetPath("/api/admin/auth/logout/"), { method: "POST" });
      router.replace("/admin/login");
    } catch (e) {
      console.error(e);
      router.replace("/admin/login");
    }
  };

  if (isAuthPage) {
    return <>{children}</>;
  }

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-[#0c0a09] text-white flex items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-3 border-[#ff7b00]/30 border-t-[#ff7b00] rounded-full animate-spin" />
          <p className="text-gray-400 text-sm font-medium">Verifying authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0c0a09] text-white flex flex-col md:flex-row font-sans">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-[#140f0d] border-b border-white/10 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full border-2 border-white bg-[#121212] p-1 flex items-center justify-center overflow-hidden">
            <Image
              src={getAssetPath("/img/white-logo.svg")}
              alt="Digital Latte"
              width={28}
              height={28}
              className="w-full h-full object-contain rounded-full"
            />
          </div>
          <div>
            <span className="font-bold text-white tracking-wide text-sm block">Digital Latte</span>
            <span className="text-[10px] text-gray-400 font-mono block uppercase tracking-wider">Admin Portal</span>
          </div>
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition"
          aria-label="Toggle Menu"
        >
          {sidebarOpen ? <FaXmark className="text-xl" /> : <FaBars className="text-xl" />}
        </button>
      </div>

      {/* Sidebar Backdrop for Mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 w-72 bg-[#140f0d] border-r border-white/10 flex flex-col z-50 transition-transform duration-300 md:translate-x-0 shadow-2xl ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand / Logo */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-white bg-[#121212] p-1 flex items-center justify-center overflow-hidden shrink-0">
              <Image
                src={getAssetPath("/img/white-logo.svg")}
                alt="Digital Latte"
                width={32}
                height={32}
                className="w-full h-full object-contain rounded-full"
              />
            </div>
            <div>
              <span className="font-bold text-white tracking-wide text-base block font-sans">
                Digital Latte
              </span>
              <span className="text-xs text-neutral-400 font-mono block">Control Panel</span>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-gray-400 hover:text-white p-1"
          >
            <FaXmark className="text-lg" />
          </button>
        </div>

        {/* User Badge */}
        {user && (
          <div className="px-5 py-2.5 border-b border-white/5 bg-white/[0.02] shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#ff7b00]/20 border border-[#ff7b00]/40 flex items-center justify-center text-[#ff7b00] font-bold text-xs uppercase shrink-0">
                {user.email ? user.email.substring(0, 2) : "AD"}
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-semibold text-gray-200 truncate">{user.email}</p>
                <span className="text-[10px] text-[#ff7b00] uppercase font-mono tracking-wider font-bold">
                  {getRoleMeta(user.role).label}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Sections */}
        <nav className="flex-1 px-4 py-3 space-y-3.5 overflow-y-auto [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.15)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/15 [&::-webkit-scrollbar-track]:bg-transparent">
          {NAV_SECTIONS.map((section, sIdx) => {
            const visibleItems = section.items.filter((item) => hasPermission(user?.role, item.permission));
            if (visibleItems.length === 0) return null;

            return (
              <div key={sIdx} className="space-y-0.5">
                <div className="px-3 pb-1 flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 font-bold">
                    {section.title}
                  </span>
                </div>

                <div className="space-y-0.5">
                  {visibleItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = item.exact
                      ? pathname === item.href
                      : pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));

                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={`flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium transition-all ${
                          isActive
                            ? "bg-[#ff7b00] text-white shadow-lg shadow-[#ff7b00]/25 font-semibold"
                            : "text-gray-400 hover:text-white hover:bg-white/[0.05]"
                        }`}
                      >
                        <Icon className={`text-sm shrink-0 ${isActive ? "text-white" : "text-gray-400"}`} />
                        <span>{item.name}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        {/* Quick External Links & Logout */}
        <div className="p-3 border-t border-white/10 space-y-1 bg-black/20 shrink-0">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3.5 py-1.5 rounded-xl text-xs font-medium text-gray-400 hover:text-white hover:bg-white/[0.05] transition"
          >
            <FaGlobe className="text-xs text-gray-400" />
            <span>Visit Live Website</span>
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3.5 py-1.5 rounded-xl text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition cursor-pointer"
          >
            <FaArrowRightFromBracket className="text-xs text-red-400" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 md:pl-72 overflow-x-clip">
        <div className="flex-1 p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto w-full">
          {canAccessAdminPath(user?.role, pathname) ? (
            children
          ) : (
            <div className="max-w-lg mx-auto mt-16 p-8 rounded-2xl bg-[#140f0d] border border-white/10 text-center space-y-4">
              <p className="text-xs font-mono uppercase tracking-widest text-[#ff7b00] font-bold">
                Access Restricted
              </p>
              <h2 className="text-xl font-bold text-white">You do not have permission to view this section.</h2>
              <p className="text-sm text-gray-400">
                Your current role ({getRoleMeta(user?.role).label}) is scoped to:{" "}
                <span className="text-gray-200">{getRoleMeta(user?.role).accessScope}</span>.
              </p>
              <Link
                href={getDefaultAdminRoute(user?.role)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ff7b00] hover:bg-[#e06d00] text-white text-xs font-semibold transition"
              >
                Go to Allowed Section
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
