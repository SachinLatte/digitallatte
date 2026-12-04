"use client";

import React, { useEffect, useState } from "react";
import {
  FaSitemap,
  FaFloppyDisk,
  FaRotateLeft,
  FaPlus,
  FaTrashCan,
  FaArrowUp,
  FaArrowDown,
  FaEye,
  FaEyeSlash,
  FaXmark,
  FaCircleInfo,
  FaBars,
  FaLayerGroup,
  FaGripLines,
  FaArrowRight,
} from "react-icons/fa6";
import { getAssetPath } from "@/utils/assetPath";
import { cloneDefaultNavigation } from "@/data/defaultNavigation";

const TABS = [
  { id: "header", label: "Header Menu", icon: FaBars },
  { id: "megamenu", label: "MegaMenus & Submenus", icon: FaLayerGroup },
  { id: "footer", label: "Footer & Legal", icon: FaGripLines },
];

export default function AdminNavigationPage() {
  const [nav, setNav] = useState(cloneDefaultNavigation);
  const [activeTab, setActiveTab] = useState("header");
  const [selectedDropdownKey, setSelectedDropdownKey] = useState("nav-expertise");
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  useEffect(() => {
    let active = true;
    fetch(getAssetPath("/api/admin/navigation/"))
      .then((res) => res.json())
      .then((json) => {
        if (!active) return;
        if (json?.success && json.data) {
          setNav(json.data);
        } else if (json?.message) {
          setFeedback({ type: "error", message: json.message });
        }
      })
      .catch(() => {
        if (active) setFeedback({ type: "error", message: "Failed to load navigation configuration." });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setFeedback({ type: "", message: "" });
    try {
      const res = await fetch(getAssetPath("/api/admin/navigation/"), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nav),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setFeedback({ type: "error", message: json.message || "Failed to save navigation." });
        return;
      }
      if (json.data) setNav(json.data);
      setFeedback({ type: "success", message: json.message || "Navigation updated live!" });
    } catch {
      setFeedback({ type: "error", message: "Network error while saving navigation." });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Restore Header, MegaMenu, and Footer links back to website defaults?")) return;
    setSaving(true);
    setFeedback({ type: "", message: "" });
    try {
      const res = await fetch(getAssetPath("/api/admin/navigation/"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset" }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setFeedback({ type: "error", message: json.message || "Reset failed." });
        return;
      }
      if (json.data) setNav(json.data);
      setSelectedDropdownKey("nav-expertise");
      setActiveGroupIdx(0);
      setFeedback({ type: "success", message: json.message || "Restored defaults." });
    } catch {
      setFeedback({ type: "error", message: "Network error while resetting." });
    } finally {
      setSaving(false);
    }
  };

  // Generic list helpers (headerLinks, footerLinks, legalLinks)
  const moveListItem = (listKey, index, direction) => {
    const target = direction === "up" ? index - 1 : index + 1;
    setNav((prev) => {
      const items = [...prev[listKey]];
      if (target < 0 || target >= items.length) return prev;
      const [moved] = items.splice(index, 1);
      items.splice(target, 0, moved);
      return { ...prev, [listKey]: items };
    });
  };

  const updateListField = (listKey, index, field, value) => {
    setNav((prev) => {
      const items = [...prev[listKey]];
      items[index] = { ...items[index], [field]: value };
      return { ...prev, [listKey]: items };
    });
  };

  const addListItem = (listKey, defaultName = "New Link") => {
    setNav((prev) => ({
      ...prev,
      [listKey]: [
        ...prev[listKey],
        {
          id: `${listKey}-${Date.now()}`,
          name: defaultName,
          href: "/",
          visible: true,
          hasDropdown: false,
          newTab: false,
          dropdownGroups: [],
        },
      ],
    }));
  };

  const removeListItem = (listKey, index) => {
    setNav((prev) => ({
      ...prev,
      [listKey]: prev[listKey].filter((_, i) => i !== index),
    }));
  };

  // Determine all Header Links that have MegaMenu enabled
  const dropdownHeaderLinks = (nav.headerLinks || []).filter((link) => link.hasDropdown);
  const activeDropdownLink =
    dropdownHeaderLinks.find((l) => l.id === selectedDropdownKey) || dropdownHeaderLinks[0] || null;
  const isPrimaryExpertiseTarget =
    activeDropdownLink &&
    (activeDropdownLink.id === "nav-expertise" || activeDropdownLink.href === "/what-we-brew");

  const activeGroupsList = !activeDropdownLink
    ? []
    : isPrimaryExpertiseTarget && !(activeDropdownLink.dropdownGroups?.length > 0)
    ? nav.megaMenuGroups || []
    : activeDropdownLink.dropdownGroups || [];

  const updateActiveGroupsList = (updater) => {
    if (!activeDropdownLink) return;
    setNav((prev) => {
      if (isPrimaryExpertiseTarget) {
        const current = prev.megaMenuGroups || [];
        const next = typeof updater === "function" ? updater(current) : updater;
        return { ...prev, megaMenuGroups: next };
      }
      const nextHeaderLinks = (prev.headerLinks || []).map((link) => {
        if (link.id !== activeDropdownLink.id) return link;
        const current = link.dropdownGroups || [];
        const next = typeof updater === "function" ? updater(current) : updater;
        return { ...link, dropdownGroups: next };
      });
      return { ...prev, headerLinks: nextHeaderLinks };
    });
  };

  const addMegaColumn = () => {
    updateActiveGroupsList((groups) => {
      const nextIdx = groups.length;
      setActiveGroupIdx(nextIdx);
      return [
        ...groups,
        {
          id: `group-${Date.now()}`,
          category: `custom-column-${Date.now()}`,
          title: "NEW COLUMN",
          href: activeDropdownLink?.href || "/",
          visible: true,
          items: [
            {
              id: `mega-item-${Date.now()}`,
              title: "New Submenu Link",
              href: "/",
              visible: true,
            },
          ],
        },
      ];
    });
  };

  const deleteMegaColumn = (gIdx) => {
    if (!window.confirm("Delete this MegaMenu column and its submenu links?")) return;
    updateActiveGroupsList((groups) => groups.filter((_, i) => i !== gIdx));
    setActiveGroupIdx((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const updateGroupField = (gIdx, field, value) => {
    updateActiveGroupsList((groups) => {
      const next = [...groups];
      next[gIdx] = { ...next[gIdx], [field]: value };
      return next;
    });
  };

  const moveMegaGroup = (gIdx, direction) => {
    const target = direction === "up" ? gIdx - 1 : gIdx + 1;
    updateActiveGroupsList((groups) => {
      const next = [...groups];
      if (target < 0 || target >= next.length) return groups;
      const [moved] = next.splice(gIdx, 1);
      next.splice(target, 0, moved);
      return next;
    });
    if (activeGroupIdx === gIdx) setActiveGroupIdx(target);
  };

  const updateMegaSubItem = (gIdx, iIdx, field, value) => {
    updateActiveGroupsList((groups) => {
      const next = [...groups];
      const items = [...(next[gIdx]?.items || [])];
      items[iIdx] = { ...items[iIdx], [field]: value };
      next[gIdx] = { ...next[gIdx], items };
      return next;
    });
  };

  const moveMegaSubItem = (gIdx, iIdx, direction) => {
    const target = direction === "up" ? iIdx - 1 : iIdx + 1;
    updateActiveGroupsList((groups) => {
      const next = [...groups];
      const items = [...(next[gIdx]?.items || [])];
      if (target < 0 || target >= items.length) return groups;
      const [moved] = items.splice(iIdx, 1);
      items.splice(target, 0, moved);
      next[gIdx] = { ...next[gIdx], items };
      return next;
    });
  };

  const addMegaSubItem = (gIdx) => {
    updateActiveGroupsList((groups) => {
      const next = [...groups];
      const items = [
        ...(next[gIdx]?.items || []),
        {
          id: `mega-item-${Date.now()}`,
          title: "New Service Link",
          href: next[gIdx]?.href || "/what-we-brew",
          visible: true,
        },
      ];
      next[gIdx] = { ...next[gIdx], items };
      return next;
    });
  };

  const removeMegaSubItem = (gIdx, iIdx) => {
    updateActiveGroupsList((groups) => {
      const next = [...groups];
      next[gIdx] = {
        ...next[gIdx],
        items: (next[gIdx]?.items || []).filter((_, idx) => idx !== iIdx),
      };
      return next;
    });
  };

  const openMegaMenuEditorFor = (linkId) => {
    setSelectedDropdownKey(linkId);
    setActiveGroupIdx(0);
    setActiveTab("megamenu");
  };

  const renderLinkTable = (listKey, { allowDropdownToggle = false, addLabel = "Add Link" } = {}) => {
    const list = nav[listKey] || [];
    const visibleCount = list.filter((l) => l.visible !== false).length;

    return (
      <div className="space-y-4">
        {listKey === "headerLinks" && visibleCount > 10 && (
          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center gap-2.5">
            <FaCircleInfo className="shrink-0" />
            <span>
              Tip: Header currently has {visibleCount} visible links. Keeping 8–10 concise links prevents desktop header wrapping.
            </span>
          </div>
        )}

        <div className="space-y-3">
          {list.map((item, idx) => (
            <div
              key={item.id || idx}
              className={`p-4 rounded-xl border transition ${
                item.visible !== false
                  ? "bg-[#191412] border-white/10"
                  : "bg-[#120e0d] border-white/5 opacity-60"
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
                {/* Label */}
                <div className="lg:col-span-3">
                  <label className="block text-[10px] font-mono uppercase text-gray-500 mb-1">
                    Label
                  </label>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => updateListField(listKey, idx, "name", e.target.value)}
                    className="w-full bg-[#120e0d] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#ff7b00]"
                  />
                </div>

                {/* Target URL */}
                <div className="lg:col-span-4">
                  <label className="block text-[10px] font-mono uppercase text-gray-500 mb-1">
                    URL / Path (href)
                  </label>
                  <input
                    type="text"
                    value={item.href}
                    onChange={(e) => updateListField(listKey, idx, "href", e.target.value)}
                    placeholder="/our-expertise/digital-services"
                    className="w-full bg-[#120e0d] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-gray-200 focus:outline-none focus:border-[#ff7b00]"
                  />
                </div>

                {/* Toggles */}
                <div className="lg:col-span-3 flex flex-wrap items-center gap-3 pt-2 lg:pt-4">
                  <label className="inline-flex items-center gap-1.5 text-[11px] text-gray-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(item.newTab)}
                      onChange={(e) => updateListField(listKey, idx, "newTab", e.target.checked)}
                      className="accent-[#ff7b00]"
                    />
                    <span>New tab</span>
                  </label>
                  {allowDropdownToggle && (
                    <>
                      <label className="inline-flex items-center gap-1.5 text-[11px] text-gray-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(item.hasDropdown)}
                          onChange={(e) => updateListField(listKey, idx, "hasDropdown", e.target.checked)}
                          className="accent-[#ff7b00]"
                        />
                        <span>MegaMenu</span>
                      </label>
                      {item.hasDropdown && (
                        <button
                          type="button"
                          onClick={() => openMegaMenuEditorFor(item.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#ff7b00]/15 hover:bg-[#ff7b00]/25 border border-[#ff7b00]/40 text-[#ff9000] text-[11px] font-semibold transition cursor-pointer"
                        >
                          <span>Edit Submenu</span>
                          <FaArrowRight className="text-[9px]" />
                        </button>
                      )}
                    </>
                  )}
                </div>

                {/* Row Actions */}
                <div className="lg:col-span-2 flex items-center justify-end gap-1.5 pt-2 lg:pt-4">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveListItem(listKey, idx, "up")}
                    title="Move Up"
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <FaArrowUp className="text-[11px]" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === list.length - 1}
                    onClick={() => moveListItem(listKey, idx, "down")}
                    title="Move Down"
                    className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
                  >
                    <FaArrowDown className="text-[11px]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => updateListField(listKey, idx, "visible", item.visible === false)}
                    title={item.visible !== false ? "Hide Link" : "Show Link"}
                    className={`p-2 rounded-lg border transition cursor-pointer ${
                      item.visible !== false
                        ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                        : "bg-white/5 border-white/10 text-gray-500"
                    }`}
                  >
                    {item.visible !== false ? <FaEye className="text-[11px]" /> : <FaEyeSlash className="text-[11px]" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => removeListItem(listKey, idx)}
                    title="Delete Link"
                    className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition cursor-pointer"
                  >
                    <FaTrashCan className="text-[11px]" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => addListItem(listKey, "New Link")}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-[#ff7b00]/15 border border-white/10 hover:border-[#ff7b00]/40 text-xs font-semibold text-gray-200 hover:text-white transition cursor-pointer"
        >
          <FaPlus className="text-[#ff7b00]" />
          <span>{addLabel}</span>
        </button>
      </div>
    );
  };

  const currentMegaGroup = activeGroupsList?.[activeGroupIdx] || activeGroupsList?.[0] || null;

  return (
    <div className="space-y-8 pb-16">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#ff7b00] uppercase tracking-wider mb-1 font-bold">
            <span>Website CMS</span>
            <span>•</span>
            <span>Menus &amp; Footer</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            <FaSitemap className="text-[#ff7b00]" />
            Navigation &amp; Footer CMS
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Edit top navigation links, configure MegaMenu columns &amp; submenus, and manage Footer links.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <button
            type="button"
            disabled={saving || loading}
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 text-xs font-semibold transition cursor-pointer disabled:opacity-50"
          >
            <FaRotateLeft />
            <span>Reset Defaults</span>
          </button>
          <button
            type="button"
            disabled={saving || loading}
            onClick={handleSave}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ff7b00] hover:bg-[#e06d00] text-white text-xs font-semibold transition shadow-lg shadow-[#ff7b00]/25 cursor-pointer disabled:opacity-50"
          >
            <FaFloppyDisk />
            <span>{saving ? "Saving..." : "Save Changes"}</span>
          </button>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback.message && (
        <div
          className={`p-4 rounded-xl text-sm border flex items-center justify-between gap-3 ${
            feedback.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-red-500/10 border-red-500/30 text-red-400"
          }`}
        >
          <span>{feedback.message}</span>
          <button onClick={() => setFeedback({ type: "", message: "" })} className="text-xs cursor-pointer">
            <FaXmark />
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                isActive
                  ? "bg-[#ff7b00] text-white shadow-lg shadow-[#ff7b00]/20"
                  : "bg-[#140f0d] text-gray-400 hover:text-white border border-white/10"
              }`}
            >
              <Icon />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="p-12 rounded-2xl bg-[#140f0d] border border-white/10 text-center text-gray-400 text-sm">
          Loading navigation configuration...
        </div>
      ) : (
        <>
          {/* Tab 1: Header Links */}
          {activeTab === "header" && (
            <div className="p-6 rounded-2xl bg-[#140f0d] border border-white/10 space-y-4">
              <div>
                <h2 className="text-base font-bold text-white">Header Navigation Links</h2>
                <p className="text-xs text-gray-400 mt-0.5">
                  Tick <strong>MegaMenu</strong> on any link to attach dropdown columns and submenus, then click <strong>Edit Submenu</strong>.
                </p>
              </div>
              {renderLinkTable("headerLinks", { allowDropdownToggle: true, addLabel: "Add Header Link" })}
            </div>
          )}

          {/* Tab 2: MegaMenus & Submenus */}
          {activeTab === "megamenu" && (
            <div className="space-y-6">
              {/* Target Header Link Selector */}
              <div className="p-4 rounded-2xl bg-[#140f0d] border border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-gray-400 mr-2">
                    Editing MegaMenu For:
                  </span>
                  {dropdownHeaderLinks.length === 0 ? (
                    <span className="text-xs text-amber-400">
                      No Header Links have &ldquo;MegaMenu&rdquo; enabled yet. Enable MegaMenu on a link in Header Menu.
                    </span>
                  ) : (
                    dropdownHeaderLinks.map((hl) => {
                      const isSel = activeDropdownLink?.id === hl.id;
                      return (
                        <button
                          key={hl.id}
                          type="button"
                          onClick={() => openMegaMenuEditorFor(hl.id)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
                            isSel
                              ? "bg-[#ff7b00]/20 border-[#ff7b00] text-[#ff9000]"
                              : "bg-[#191412] border-white/10 text-gray-300 hover:border-white/25"
                          }`}
                        >
                          {hl.name}
                        </button>
                      );
                    })
                  )}
                </div>

                {activeDropdownLink && (
                  <button
                    type="button"
                    onClick={addMegaColumn}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ff7b00]/15 hover:bg-[#ff7b00]/25 border border-[#ff7b00]/40 text-[#ff9000] text-xs font-semibold transition cursor-pointer"
                  >
                    <FaPlus />
                    <span>Add Column</span>
                  </button>
                )}
              </div>

              {activeDropdownLink && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Left Column Selector */}
                  <div className="lg:col-span-4 space-y-2.5">
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="text-xs font-mono uppercase tracking-wider text-gray-400 font-bold">
                        Columns ({activeGroupsList.length})
                      </h2>
                    </div>

                    {activeGroupsList.length === 0 ? (
                      <div className="p-6 rounded-xl bg-[#140f0d] border border-dashed border-white/15 text-center space-y-3">
                        <p className="text-xs text-gray-400">
                          No MegaMenu columns added yet for <strong>{activeDropdownLink.name}</strong>.
                        </p>
                        <button
                          type="button"
                          onClick={addMegaColumn}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#ff7b00] hover:bg-[#e06d00] text-white text-xs font-semibold cursor-pointer"
                        >
                          <FaPlus />
                          <span>Create First Column</span>
                        </button>
                      </div>
                    ) : (
                      activeGroupsList.map((group, gIdx) => (
                        <div
                          key={group.id || gIdx}
                          className={`p-3.5 rounded-xl border transition flex items-center justify-between gap-2 ${
                            activeGroupIdx === gIdx
                              ? "bg-[#ff7b00]/15 border-[#ff7b00] text-white"
                              : "bg-[#140f0d] border-white/10 text-gray-300 hover:border-white/25"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setActiveGroupIdx(gIdx)}
                            className="flex-1 text-left cursor-pointer min-w-0"
                          >
                            <span className="text-xs font-bold uppercase tracking-wider block truncate">
                              {group.title}
                            </span>
                            <span className="text-[11px] text-gray-400 font-mono">
                              {group.items?.filter((i) => i.visible !== false).length || 0} active links
                            </span>
                          </button>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              disabled={gIdx === 0}
                              onClick={() => moveMegaGroup(gIdx, "up")}
                              className="p-1.5 rounded bg-white/5 text-gray-400 hover:text-white disabled:opacity-30 cursor-pointer"
                            >
                              <FaArrowUp className="text-[10px]" />
                            </button>
                            <button
                              type="button"
                              disabled={gIdx === activeGroupsList.length - 1}
                              onClick={() => moveMegaGroup(gIdx, "down")}
                              className="p-1.5 rounded bg-white/5 text-gray-400 hover:text-white disabled:opacity-30 cursor-pointer"
                            >
                              <FaArrowDown className="text-[10px]" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteMegaColumn(gIdx)}
                              title="Delete Column"
                              className="p-1.5 rounded bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 cursor-pointer"
                            >
                              <FaTrashCan className="text-[10px]" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Right Column Editor */}
                  {currentMegaGroup && (
                    <div className="lg:col-span-8 p-6 rounded-2xl bg-[#140f0d] border border-white/10 space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pb-4 border-b border-white/10 items-end">
                        <div className="sm:col-span-5">
                          <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">
                            Column Heading
                          </label>
                          <input
                            type="text"
                            value={currentMegaGroup.title}
                            onChange={(e) => updateGroupField(activeGroupIdx, "title", e.target.value)}
                            className="w-full bg-[#120e0d] border border-white/10 rounded-lg px-3 py-2 text-xs font-semibold text-white focus:outline-none focus:border-[#ff7b00]"
                          />
                        </div>
                        <div className="sm:col-span-5">
                          <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">
                            Column Landing URL
                          </label>
                          <input
                            type="text"
                            value={currentMegaGroup.href}
                            onChange={(e) => updateGroupField(activeGroupIdx, "href", e.target.value)}
                            className="w-full bg-[#120e0d] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-gray-200 focus:outline-none focus:border-[#ff7b00]"
                          />
                        </div>
                        <div className="sm:col-span-2 flex justify-end">
                          <button
                            type="button"
                            onClick={() =>
                              updateGroupField(activeGroupIdx, "visible", currentMegaGroup.visible === false)
                            }
                            className={`px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer ${
                              currentMegaGroup.visible !== false
                                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                : "bg-white/5 border-white/10 text-gray-400"
                            }`}
                          >
                            {currentMegaGroup.visible !== false ? "Visible" : "Hidden"}
                          </button>
                        </div>
                      </div>

                      <div className="space-y-3">
                        {(currentMegaGroup.items || []).map((item, iIdx) => (
                          <div
                            key={item.id || iIdx}
                            className={`p-3.5 rounded-xl border grid grid-cols-1 sm:grid-cols-12 gap-3 items-center ${
                              item.visible !== false
                                ? "bg-[#191412] border-white/10"
                                : "bg-[#120e0d] border-white/5 opacity-60"
                            }`}
                          >
                            <div className="sm:col-span-5">
                              <input
                                type="text"
                                value={item.title}
                                onChange={(e) => updateMegaSubItem(activeGroupIdx, iIdx, "title", e.target.value)}
                                className="w-full bg-[#120e0d] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#ff7b00]"
                              />
                            </div>
                            <div className="sm:col-span-5">
                              <input
                                type="text"
                                value={item.href}
                                onChange={(e) => updateMegaSubItem(activeGroupIdx, iIdx, "href", e.target.value)}
                                className="w-full bg-[#120e0d] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-gray-300 focus:outline-none focus:border-[#ff7b00]"
                              />
                            </div>
                            <div className="sm:col-span-2 flex items-center justify-end gap-1">
                              <button
                                type="button"
                                disabled={iIdx === 0}
                                onClick={() => moveMegaSubItem(activeGroupIdx, iIdx, "up")}
                                className="p-1.5 rounded bg-white/5 text-gray-300 disabled:opacity-30 cursor-pointer"
                              >
                                <FaArrowUp className="text-[10px]" />
                              </button>
                              <button
                                type="button"
                                disabled={iIdx === currentMegaGroup.items.length - 1}
                                onClick={() => moveMegaSubItem(activeGroupIdx, iIdx, "down")}
                                className="p-1.5 rounded bg-white/5 text-gray-300 disabled:opacity-30 cursor-pointer"
                              >
                                <FaArrowDown className="text-[10px]" />
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  updateMegaSubItem(activeGroupIdx, iIdx, "visible", item.visible === false)
                                }
                                className={`p-1.5 rounded border cursor-pointer ${
                                  item.visible !== false
                                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                    : "bg-white/5 border-white/10 text-gray-500"
                                }`}
                              >
                                {item.visible !== false ? <FaEye className="text-[10px]" /> : <FaEyeSlash className="text-[10px]" />}
                              </button>
                              <button
                                type="button"
                                onClick={() => removeMegaSubItem(activeGroupIdx, iIdx)}
                                className="p-1.5 rounded bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 cursor-pointer"
                              >
                                <FaTrashCan className="text-[10px]" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => addMegaSubItem(activeGroupIdx)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-[#ff7b00]/15 border border-white/10 text-xs font-semibold text-gray-200 transition cursor-pointer"
                      >
                        <FaPlus className="text-[#ff7b00]" />
                        <span>Add Submenu Link to {currentMegaGroup.title}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Tab 3: Footer & Legal */}
          {activeTab === "footer" && (
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-[#140f0d] border border-white/10 space-y-4">
                <div>
                  <h2 className="text-base font-bold text-white">Footer Primary Links</h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Service category links displayed horizontally alongside the Digital Latte footer logo.
                  </p>
                </div>
                {renderLinkTable("footerLinks", { addLabel: "Add Footer Link" })}
              </div>

              <div className="p-6 rounded-2xl bg-[#140f0d] border border-white/10 space-y-5">
                <div>
                  <h2 className="text-base font-bold text-white">Copyright Credit &amp; Bottom Links</h2>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Controls the agency credit link and bottom legal links (Privacy Policy, FAQ, etc.).
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">
                      Agency Credit Text
                    </label>
                    <input
                      type="text"
                      value={nav.copyrightAgencyText || ""}
                      onChange={(e) => setNav((prev) => ({ ...prev, copyrightAgencyText: e.target.value }))}
                      className="w-full bg-[#120e0d] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-[#ff7b00]"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-gray-400 mb-1">
                      Agency Credit URL
                    </label>
                    <input
                      type="text"
                      value={nav.copyrightAgencyUrl || ""}
                      onChange={(e) => setNav((prev) => ({ ...prev, copyrightAgencyUrl: e.target.value }))}
                      className="w-full bg-[#120e0d] border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-gray-200 focus:outline-none focus:border-[#ff7b00]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <h3 className="text-xs font-mono uppercase tracking-wider text-gray-400 font-bold mb-3">
                    Bottom Legal Links
                  </h3>
                  {renderLinkTable("legalLinks", { addLabel: "Add Bottom Link" })}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
