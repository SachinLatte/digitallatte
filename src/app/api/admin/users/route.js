import { NextResponse } from "next/server";
import crypto from "crypto";
import { connectToDatabase } from "../../../../lib/mongodb";
import AdminUser from "../../../../models/AdminUser";
import {
  requireAdminPermission,
  ensureDefaultAdmin,
  hashPassword,
  getFallbackAdminUsers,
  findFallbackAdminUserByEmail,
  findFallbackAdminUserById,
  storeFallbackResetToken,
} from "../../../../lib/auth";
import { getRoleMeta, normalizeRole } from "../../../../lib/adminRoles";
import { sendUserInviteEmail } from "../../../../lib/email";

function serializeUser(u) {
  return {
    _id: String(u._id),
    name: u.name || "",
    email: u.email,
    role: u.role || "editor",
    status: u.status || "active",
    invitedBy: u.invitedBy || "",
    createdAt: u.createdAt || null,
    lastLoginAt: u.lastLoginAt || null,
  };
}

function buildInviteUrl(req, resetToken) {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const origin = req.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const cleanOrigin = origin.replace(/\/$/, "");
  return `${cleanOrigin}${basePath}/admin/reset-password/?token=${resetToken}&invite=1`;
}

export async function GET() {
  const { response } = await requireAdminPermission("users");
  if (response) return response;

  try {
    await connectToDatabase();
    await ensureDefaultAdmin();
    const users = await AdminUser.find({}).select("-password -resetPasswordToken -resetPasswordExpire").sort({ createdAt: 1 }).lean();
    return NextResponse.json({
      success: true,
      data: users.map(serializeUser),
    });
  } catch {
    const users = getFallbackAdminUsers().map(serializeUser);
    return NextResponse.json({
      success: true,
      data: users,
    });
  }
}

export async function POST(req) {
  const { admin, response } = await requireAdminPermission("users");
  if (response) return response;

  try {
    const { name = "", email = "", role = "editor", initialPassword = "", resend = false } = await req.json();

    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const cleanRole = normalizeRole(role);
    const cleanName = typeof name === "string" ? name.trim().slice(0, 60) : "";
    const cleanPass = typeof initialPassword === "string" ? initialPassword.trim() : "";

    if (cleanPass && cleanPass.length < 6) {
      return NextResponse.json(
        { success: false, message: "Initial password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const resetToken = crypto.randomBytes(32).toString("hex");
    const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex");
    const expireDate = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const inviteUrl = buildInviteUrl(req, resetToken);

    let savedUser = null;
    let isDb = false;

    try {
      await connectToDatabase();
      await ensureDefaultAdmin();
      isDb = true;

      const existing = await AdminUser.findOne({ email: cleanEmail });
      if (existing && !resend) {
        return NextResponse.json(
          { success: false, message: "An admin user with this email already exists." },
          { status: 409 }
        );
      }

      if (existing && resend) {
        existing.resetPasswordToken = hashedToken;
        existing.resetPasswordExpire = expireDate;
        await existing.save();
        savedUser = serializeUser(existing);
      } else {
        const tempSecret = cleanPass || crypto.randomBytes(16).toString("hex");
        const passwordHash = await hashPassword(tempSecret);
        const created = await AdminUser.create({
          name: cleanName,
          email: cleanEmail,
          password: passwordHash,
          role: cleanRole,
          status: cleanPass ? "active" : "invited",
          invitedBy: admin.email,
          resetPasswordToken: cleanPass ? null : hashedToken,
          resetPasswordExpire: cleanPass ? null : expireDate,
        });
        savedUser = serializeUser(created);
      }
    } catch {
      // Fallback store when MongoDB is offline
      isDb = false;
    }

    if (!isDb) {
      const existing = findFallbackAdminUserByEmail(cleanEmail);
      if (existing && !resend) {
        return NextResponse.json(
          { success: false, message: "An admin user with this email already exists." },
          { status: 409 }
        );
      }

      if (existing && resend) {
        storeFallbackResetToken(resetToken, cleanEmail, 24 * 60 * 60 * 1000);
        savedUser = serializeUser(existing);
      } else {
        const fallbackList = getFallbackAdminUsers();
        const newFallback = {
          _id: `admin_user_${Date.now()}`,
          name: cleanName,
          email: cleanEmail,
          password: cleanPass || null,
          role: cleanRole,
          status: cleanPass ? "active" : "invited",
          invitedBy: admin.email,
          createdAt: new Date().toISOString(),
          lastLoginAt: null,
        };
        fallbackList.push(newFallback);
        if (!cleanPass) {
          storeFallbackResetToken(resetToken, cleanEmail, 24 * 60 * 60 * 1000);
        }
        savedUser = serializeUser(newFallback);
      }
    }

    let emailResult = { simulated: true };
    let emailError = "";
    if (!cleanPass) {
      const roleMeta = getRoleMeta(savedUser.role);
      try {
        emailResult = await sendUserInviteEmail({
          email: cleanEmail,
          name: savedUser.name,
          roleLabel: roleMeta.label,
          roleScope: roleMeta.accessScope,
          setupUrl: inviteUrl,
          invitedBy: admin.email,
        });
      } catch (err) {
        console.error("[Invite Email Error]:", err.message);
        emailError = err.message;
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: cleanPass
          ? `User ${cleanEmail} created and activated.`
          : resend
          ? `Invitation link re-sent to ${cleanEmail}.`
          : `Invitation sent to ${cleanEmail}.`,
        data: savedUser,
        inviteUrl: cleanPass ? null : inviteUrl,
        emailSent: !cleanPass && !emailResult?.simulated && !emailError,
      },
      { status: resend ? 200 : 201 }
    );
  } catch (error) {
    console.error("Invite user error:", error);
    return NextResponse.json({ success: false, message: "Failed to invite user." }, { status: 500 });
  }
}

export async function PATCH(req) {
  const { admin, response } = await requireAdminPermission("users");
  if (response) return response;

  try {
    const { id, role, status, name } = await req.json();
    if (!id) {
      return NextResponse.json({ success: false, message: "User ID is required." }, { status: 400 });
    }

    let isDb = false;
    let updatedUser = null;

    try {
      await connectToDatabase();
      isDb = true;
      const target = await AdminUser.findById(id);
      if (!target) {
        return NextResponse.json({ success: false, message: "User not found." }, { status: 404 });
      }

      const isSelf = String(target._id) === String(admin._id) || target.email === admin.email;
      const nextRole = role !== undefined ? normalizeRole(role) : target.role;
      const nextStatus = status !== undefined && ["active", "disabled"].includes(status) ? status : target.status;

      if (isSelf && (nextStatus === "disabled" || nextRole !== "superadmin")) {
        return NextResponse.json(
          { success: false, message: "You cannot disable or demote your own active Super Admin account." },
          { status: 400 }
        );
      }

      if (target.role === "superadmin" && (nextRole !== "superadmin" || nextStatus === "disabled")) {
        const superCount = await AdminUser.countDocuments({ role: "superadmin", status: "active" });
        if (superCount <= 1) {
          return NextResponse.json(
            { success: false, message: "At least one active Super Admin must remain." },
            { status: 400 }
          );
        }
      }

      if (name !== undefined) target.name = String(name).trim().slice(0, 60);
      target.role = nextRole;
      target.status = nextStatus;
      await target.save();
      updatedUser = serializeUser(target);
    } catch {
      isDb = false;
    }

    if (!isDb) {
      const users = getFallbackAdminUsers();
      const target = findFallbackAdminUserById(id);
      if (!target) {
        return NextResponse.json({ success: false, message: "User not found." }, { status: 404 });
      }

      const isSelf = String(target._id) === String(admin._id) || target.email === admin.email;
      const nextRole = role !== undefined ? normalizeRole(role) : target.role;
      const nextStatus = status !== undefined && ["active", "disabled"].includes(status) ? status : target.status;

      if (isSelf && (nextStatus === "disabled" || nextRole !== "superadmin")) {
        return NextResponse.json(
          { success: false, message: "You cannot disable or demote your own active Super Admin account." },
          { status: 400 }
        );
      }

      if (target.role === "superadmin" && (nextRole !== "superadmin" || nextStatus === "disabled")) {
        const superCount = users.filter((u) => u.role === "superadmin" && u.status === "active").length;
        if (superCount <= 1) {
          return NextResponse.json(
            { success: false, message: "At least one active Super Admin must remain." },
            { status: 400 }
          );
        }
      }

      if (name !== undefined) target.name = String(name).trim().slice(0, 60);
      target.role = nextRole;
      target.status = nextStatus;
      updatedUser = serializeUser(target);
    }

    return NextResponse.json({
      success: true,
      message: "User updated successfully.",
      data: updatedUser,
    });
  } catch (error) {
    console.error("Update user error:", error);
    return NextResponse.json({ success: false, message: "Failed to update user." }, { status: 500 });
  }
}

export async function DELETE(req) {
  const { admin, response } = await requireAdminPermission("users");
  if (response) return response;

  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, message: "User ID is required." }, { status: 400 });
    }

    let isDb = false;
    try {
      await connectToDatabase();
      isDb = true;
      const target = await AdminUser.findById(id);
      if (!target) {
        return NextResponse.json({ success: false, message: "User not found." }, { status: 404 });
      }

      if (String(target._id) === String(admin._id) || target.email === admin.email) {
        return NextResponse.json(
          { success: false, message: "You cannot delete your own logged-in account." },
          { status: 400 }
        );
      }

      if (target.role === "superadmin") {
        const superCount = await AdminUser.countDocuments({ role: "superadmin" });
        if (superCount <= 1) {
          return NextResponse.json(
            { success: false, message: "At least one Super Admin account must remain." },
            { status: 400 }
          );
        }
      }

      await AdminUser.findByIdAndDelete(id);
    } catch {
      isDb = false;
    }

    if (!isDb) {
      const users = getFallbackAdminUsers();
      const idx = users.findIndex((u) => String(u._id) === String(id));
      if (idx === -1) {
        return NextResponse.json({ success: false, message: "User not found." }, { status: 404 });
      }

      const target = users[idx];
      if (String(target._id) === String(admin._id) || target.email === admin.email) {
        return NextResponse.json(
          { success: false, message: "You cannot delete your own logged-in account." },
          { status: 400 }
        );
      }

      if (target.role === "superadmin") {
        const superCount = users.filter((u) => u.role === "superadmin").length;
        if (superCount <= 1) {
          return NextResponse.json(
            { success: false, message: "At least one Super Admin account must remain." },
            { status: 400 }
          );
        }
      }

      users.splice(idx, 1);
    }

    return NextResponse.json({ success: true, message: "User removed." });
  } catch (error) {
    console.error("Delete user error:", error);
    return NextResponse.json({ success: false, message: "Failed to remove user." }, { status: 500 });
  }
}
