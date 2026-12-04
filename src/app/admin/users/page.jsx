"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  FaUsersGear,
  FaUserPlus,
  FaShieldHalved,
  FaXmark,
  FaTrashCan,
  FaCopy,
  FaCheck,
  FaPaperPlane,
  FaRotateRight,
} from "react-icons/fa6";
import { getAssetPath } from "@/utils/assetPath";
import { ASSIGNABLE_ROLES, getRoleMeta } from "@/lib/adminRoles";

async function fetchTeamData() {
  const [usersRes, meRes] = await Promise.all([
    fetch(getAssetPath("/api/admin/users/")),
    fetch(getAssetPath("/api/admin/auth/me/")),
  ]);
  const [usersJson, meJson] = await Promise.all([usersRes.json(), meRes.json()]);
  return { usersRes, meRes, usersJson, meJson };
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState({ type: "", message: "" });
  const [latestInvite, setLatestInvite] = useState(null);
  const [copiedInvite, setCopiedInvite] = useState(false);

  // Invite modal state
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("editor");
  const [useDirectPassword, setUseDirectPassword] = useState(false);
  const [initialPassword, setInitialPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [busyUserId, setBusyUserId] = useState("");

  const fetchUsers = useCallback(async (showSpinner = false) => {
    if (showSpinner) setLoading(true);
    try {
      const { usersRes, meRes, usersJson, meJson } = await fetchTeamData();
      if (meRes.ok && meJson?.success) {
        setCurrentUser(meJson.user);
      }
      if (usersRes.ok && usersJson?.success && Array.isArray(usersJson.data)) {
        setUsers(usersJson.data);
      } else if (usersJson?.message) {
        setFeedback({ type: "error", message: usersJson.message });
      }
    } catch {
      setFeedback({ type: "error", message: "Failed to load team members." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchTeamData()
      .then(({ usersRes, meRes, usersJson, meJson }) => {
        if (!active) return;
        if (meRes.ok && meJson?.success) setCurrentUser(meJson.user);
        if (usersRes.ok && usersJson?.success && Array.isArray(usersJson.data)) {
          setUsers(usersJson.data);
        } else if (usersJson?.message) {
          setFeedback({ type: "error", message: usersJson.message });
        }
      })
      .catch(() => {
        if (active) setFeedback({ type: "error", message: "Failed to load team members." });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleInviteSubmit = async (e) => {
    e.preventDefault();
    setFeedback({ type: "", message: "" });
    setLatestInvite(null);
    setIsSubmitting(true);

    try {
      const res = await fetch(getAssetPath("/api/admin/users/"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: inviteName,
          email: inviteEmail,
          role: inviteRole,
          initialPassword: useDirectPassword ? initialPassword : "",
        }),
      });
      const json = await res.json();

      if (!res.ok || !json.success) {
        setFeedback({ type: "error", message: json.message || "Failed to invite user." });
        return;
      }

      setFeedback({ type: "success", message: json.message });
      if (json.inviteUrl) {
        setLatestInvite({
          email: json.data?.email || inviteEmail,
          url: json.inviteUrl,
          emailSent: json.emailSent,
        });
      }
      setShowInviteModal(false);
      setInviteName("");
      setInviteEmail("");
      setInviteRole("editor");
      setUseDirectPassword(false);
      setInitialPassword("");
      await fetchUsers();
    } catch {
      setFeedback({ type: "error", message: "Network error while inviting user." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpdateUser = async (userId, updates) => {
    setBusyUserId(userId);
    setFeedback({ type: "", message: "" });
    try {
      const res = await fetch(getAssetPath("/api/admin/users/"), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: userId, ...updates }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setFeedback({ type: "error", message: json.message || "Update failed." });
        return;
      }
      setUsers((prev) => prev.map((u) => (u._id === userId ? json.data : u)));
      setFeedback({ type: "success", message: json.message || "Updated user access." });
    } catch {
      setFeedback({ type: "error", message: "Failed to update user." });
    } finally {
      setBusyUserId("");
    }
  };

  const handleResendInvite = async (user) => {
    setBusyUserId(user._id);
    setFeedback({ type: "", message: "" });
    try {
      const res = await fetch(getAssetPath("/api/admin/users/"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: user.name,
          email: user.email,
          role: user.role,
          resend: true,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setFeedback({ type: "error", message: json.message || "Failed to resend invite." });
        return;
      }
      setFeedback({ type: "success", message: json.message });
      if (json.inviteUrl) {
        setLatestInvite({
          email: user.email,
          url: json.inviteUrl,
          emailSent: json.emailSent,
        });
      }
    } catch {
      setFeedback({ type: "error", message: "Network error resending invite." });
    } finally {
      setBusyUserId("");
    }
  };

  const handleDeleteUser = async (user) => {
    if (!window.confirm(`Remove "${user.email}" from Digital Latte Admin?`)) return;
    setBusyUserId(user._id);
    setFeedback({ type: "", message: "" });
    try {
      const res = await fetch(getAssetPath(`/api/admin/users/?id=${encodeURIComponent(user._id)}`), {
        method: "DELETE",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setFeedback({ type: "error", message: json.message || "Failed to remove user." });
        return;
      }
      setUsers((prev) => prev.filter((u) => u._id !== user._id));
      setFeedback({ type: "success", message: `Removed ${user.email}.` });
    } catch {
      setFeedback({ type: "error", message: "Failed to remove user." });
    } finally {
      setBusyUserId("");
    }
  };

  const handleCopyInvite = async () => {
    if (!latestInvite?.url) return;
    try {
      await navigator.clipboard.writeText(latestInvite.url);
      setCopiedInvite(true);
      setTimeout(() => setCopiedInvite(false), 2000);
    } catch {
      // Clipboard blocked; URL remains selectable
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-[#ff7b00] uppercase tracking-wider mb-1 font-bold">
            <span>System & Settings</span>
            <span>•</span>
            <span>Access Control</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-3">
            <FaUsersGear className="text-[#ff7b00]" />
            User Management & Roles
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Invite team members and manage role-based access (Super Admin, CMS Editor, Lead Viewer).
          </p>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <button
            onClick={() => fetchUsers(true)}
            disabled={loading}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 transition border border-white/10 cursor-pointer"
            title="Refresh team list"
          >
            <FaRotateRight className={loading ? "animate-spin" : ""} />
          </button>
          <button
            onClick={() => {
              setFeedback({ type: "", message: "" });
              setShowInviteModal(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ff7b00] hover:bg-[#e06d00] text-white font-semibold text-sm transition-all shadow-lg shadow-[#ff7b00]/25 cursor-pointer"
          >
            <FaUserPlus className="text-xs" />
            <span>Invite New User</span>
          </button>
        </div>
      </div>

      {/* Role Permissions Legend */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ASSIGNABLE_ROLES.map((r) => (
          <div
            key={r.value}
            className="p-4 rounded-2xl bg-[#140f0d] border border-white/10 flex flex-col justify-between gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#ff7b00] uppercase tracking-wider">
                <FaShieldHalved className="text-[11px]" />
                {r.label}
              </span>
              <span className="text-[10px] font-mono text-gray-500">{r.value}</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">{r.description}</p>
          </div>
        ))}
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
          <button
            onClick={() => setFeedback({ type: "", message: "" })}
            className="text-xs opacity-70 hover:opacity-100 cursor-pointer"
          >
            <FaXmark />
          </button>
        </div>
      )}

      {/* Copyable Invite Link Banner */}
      {latestInvite && (
        <div className="p-4 rounded-xl bg-[#ff7b00]/10 border border-[#ff7b00]/30 space-y-2">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <p className="text-xs font-semibold text-[#ff9000]">
              Invite link for <span className="text-white">{latestInvite.email}</span>
              {latestInvite.emailSent ? " (Email also sent)" : " (Share this link directly)"}
            </p>
            <button
              onClick={handleCopyInvite}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ff7b00] hover:bg-[#e06d00] text-white text-xs font-semibold transition cursor-pointer"
            >
              {copiedInvite ? <FaCheck /> : <FaCopy />}
              <span>{copiedInvite ? "Copied" : "Copy Link"}</span>
            </button>
          </div>
          <p className="text-xs font-mono text-gray-300 break-all bg-black/30 p-2.5 rounded-lg border border-white/5 select-all">
            {latestInvite.url}
          </p>
        </div>
      )}

      {/* Users Table */}
      <div className="bg-[#140f0d] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <h2 className="text-base font-bold text-white">Team Members</h2>
          <span className="text-xs text-gray-400 font-mono">
            {users.length} {users.length === 1 ? "Registered User" : "Registered Users"}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="bg-[#191412] text-xs uppercase font-bold text-gray-400 border-b border-white/10">
              <tr>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Access Scope</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-sans">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-400 text-xs">
                    Loading team members...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-gray-400 text-xs">
                    No team members found.
                  </td>
                </tr>
              ) : (
                users.map((user) => {
                  const meta = getRoleMeta(user.role);
                  const isSelf =
                    currentUser &&
                    (String(user._id) === String(currentUser.id) || user.email === currentUser.email);
                  const isBusy = busyUserId === user._id;

                  return (
                    <tr key={user._id} className="hover:bg-white/[0.02] transition">
                      <td className="px-6 py-4 flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#ff7b00]/20 border border-[#ff7b00]/40 flex items-center justify-center text-[#ff7b00] font-bold text-xs uppercase shrink-0">
                          {(user.name || user.email).substring(0, 2)}
                        </div>
                        <div className="min-w-0">
                          <p className="font-semibold text-white truncate">
                            {user.email}
                            {isSelf && (
                              <span className="ml-2 text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-gray-300 font-mono">
                                You
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-gray-400 truncate">
                            {user.name || "Team Member"}
                          </p>
                        </div>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <select
                          aria-label={`Role for ${user.email}`}
                          value={meta.value}
                          disabled={isSelf || isBusy}
                          onChange={(e) => handleUpdateUser(user._id, { role: e.target.value })}
                          className="bg-[#120e0d] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-[#ff9000] focus:outline-none focus:border-[#ff7b00] disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
                        >
                          {ASSIGNABLE_ROLES.map((r) => (
                            <option key={r.value} value={r.value}>
                              {r.label}
                            </option>
                          ))}
                        </select>
                      </td>

                      <td className="px-6 py-4 text-xs text-gray-400 font-medium font-mono max-w-xs">
                        {meta.accessScope}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <button
                          type="button"
                          disabled={isSelf || isBusy || user.status === "invited"}
                          onClick={() =>
                            handleUpdateUser(user._id, {
                              status: user.status === "disabled" ? "active" : "disabled",
                            })
                          }
                          title={
                            isSelf
                              ? "Cannot disable your own account"
                              : user.status === "invited"
                              ? "Waiting for user to set password"
                              : "Click to toggle Active / Disabled"
                          }
                          className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border transition ${
                            user.status === "disabled"
                              ? "bg-red-500/10 text-red-400 border-red-500/30"
                              : user.status === "invited"
                              ? "bg-amber-500/10 text-amber-400 border-amber-500/30"
                              : "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                          } ${!isSelf && user.status !== "invited" ? "cursor-pointer hover:opacity-80" : "cursor-default"}`}
                        >
                          ● {user.status === "disabled" ? "Disabled" : user.status === "invited" ? "Invited" : "Active"}
                        </button>
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <div className="inline-flex items-center gap-2">
                          {user.status === "invited" && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleResendInvite(user)}
                              title="Resend Invite Link"
                              className="p-2 rounded-lg bg-white/5 hover:bg-[#ff7b00]/20 text-gray-300 hover:text-[#ff9000] transition cursor-pointer disabled:opacity-50"
                            >
                              <FaPaperPlane className="text-xs" />
                            </button>
                          )}
                          {!isSelf && (
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleDeleteUser(user)}
                              title="Remove User"
                              className="p-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition cursor-pointer disabled:opacity-50"
                            >
                              <FaTrashCan className="text-xs" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invite User Modal */}
      {showInviteModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Invite New Admin User"
        >
          <div className="w-full max-w-lg rounded-2xl bg-[#16110f] border border-white/10 shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <FaUserPlus className="text-[#ff7b00]" />
                  <span>Invite Team Member</span>
                </h3>
                <p className="text-xs text-gray-400 mt-1">
                  Grant scoped access to Website CMS or Leads &amp; CRM.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowInviteModal(false)}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition cursor-pointer"
                aria-label="Close invite modal"
              >
                <FaXmark />
              </button>
            </div>

            <form onSubmit={handleInviteSubmit} className="p-6 space-y-5">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder="e.g. Riya Sharma"
                  className="w-full bg-[#120e0d] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#ff7b00]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                  Work Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  placeholder="e.g. editor@digitallatte.in"
                  className="w-full bg-[#120e0d] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#ff7b00]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-2">
                  Role &amp; Access Scope *
                </label>
                <div className="space-y-2.5">
                  {ASSIGNABLE_ROLES.map((r) => (
                    <label
                      key={r.value}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                        inviteRole === r.value
                          ? "bg-[#ff7b00]/10 border-[#ff7b00]"
                          : "bg-[#120e0d] border-white/10 hover:border-white/25"
                      }`}
                    >
                      <input
                        type="radio"
                        name="inviteRole"
                        value={r.value}
                        checked={inviteRole === r.value}
                        onChange={() => setInviteRole(r.value)}
                        className="mt-1 accent-[#ff7b00]"
                      />
                      <div>
                        <span className="text-sm font-semibold text-white block">{r.label}</span>
                        <span className="text-xs text-gray-400">{r.description}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="pt-1 space-y-3">
                <label className="flex items-center gap-2.5 text-xs text-gray-300 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={useDirectPassword}
                    onChange={(e) => setUseDirectPassword(e.target.checked)}
                    className="accent-[#ff7b00]"
                  />
                  <span>Set initial password right now instead of email invite link</span>
                </label>

                {useDirectPassword && (
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={initialPassword}
                    onChange={(e) => setInitialPassword(e.target.value)}
                    placeholder="Initial password (min 6 characters)"
                    className="w-full bg-[#120e0d] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#ff7b00]"
                  />
                )}
              </div>

              <div className="flex items-center justify-end gap-3 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-semibold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#ff7b00] hover:bg-[#e06d00] text-white text-xs font-semibold transition shadow-lg shadow-[#ff7b00]/25 disabled:opacity-50 cursor-pointer"
                >
                  <FaPaperPlane />
                  <span>{isSubmitting ? "Creating..." : useDirectPassword ? "Create Active User" : "Send Invite Link"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
