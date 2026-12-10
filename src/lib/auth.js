import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { connectToDatabase } from "./mongodb";
import AdminUser from "../models/AdminUser";
import { hasPermission } from "./adminRoles";

const IS_PRODUCTION = process.env.NODE_ENV === "production";
const COOKIE_NAME = "admin_token";

function getJwtSecret() {
  const secret = (process.env.JWT_SECRET || "").trim();
  if (secret) return secret;
  if (!IS_PRODUCTION) return "digitallatte_dev_jwt_secret";
  throw new Error("JWT_SECRET environment variable must be set in production.");
}

export const DEFAULT_ADMIN_EMAIL = (process.env.ADMIN_EMAIL || "ideas@digitallatte.in").trim().toLowerCase();
export const DEFAULT_ADMIN_PASS =
  (process.env.ADMIN_INITIAL_PASSWORD || "").trim() || (IS_PRODUCTION ? "" : "Iamdagad@365");

// Global fallback state for offline / initial development mode only
if (!global._fallbackAdminPass) {
  global._fallbackAdminPass = DEFAULT_ADMIN_PASS;
}
if (!global._fallbackResetTokens) {
  global._fallbackResetTokens = new Map();
}
if (!global._fallbackAdminUsers) {
  global._fallbackAdminUsers = IS_PRODUCTION
    ? []
    : [
        {
          _id: "admin_master",
          name: "Master Account",
          email: DEFAULT_ADMIN_EMAIL,
          password: DEFAULT_ADMIN_PASS,
          role: "superadmin",
          status: "active",
          invitedBy: "system",
          createdAt: new Date().toISOString(),
          lastLoginAt: null,
        },
      ];
}

export function getFallbackAdminUsers() {
  return global._fallbackAdminUsers;
}

export function findFallbackAdminUserByEmail(email) {
  const clean = (email || "").trim().toLowerCase();
  return global._fallbackAdminUsers.find((u) => u.email.toLowerCase() === clean) || null;
}

export function findFallbackAdminUserById(id) {
  return global._fallbackAdminUsers.find((u) => String(u._id) === String(id)) || null;
}

export function getFallbackPassword(email = DEFAULT_ADMIN_EMAIL) {
  const user = findFallbackAdminUserByEmail(email);
  return user?.password || global._fallbackAdminPass || DEFAULT_ADMIN_PASS;
}

export function setFallbackPassword(newPass, email = DEFAULT_ADMIN_EMAIL) {
  const user = findFallbackAdminUserByEmail(email);
  if (user) {
    user.password = newPass;
    if (user.status === "invited") {
      user.status = "active";
    }
  }
  if ((email || "").trim().toLowerCase() === DEFAULT_ADMIN_EMAIL.toLowerCase()) {
    global._fallbackAdminPass = newPass;
  }
}

export function storeFallbackResetToken(token, email, ttlMs = 60 * 60 * 1000) {
  global._fallbackResetTokens.set(token, {
    email: email.toLowerCase(),
    expires: Date.now() + ttlMs,
  });
}

export function validateFallbackResetToken(token) {
  const record = global._fallbackResetTokens.get(token);
  if (!record) return null;
  if (record.expires < Date.now()) {
    global._fallbackResetTokens.delete(token);
    return null;
  }
  return record;
}

export function deleteFallbackResetToken(token) {
  global._fallbackResetTokens.delete(token);
}

// Sign a JWT token
export function signToken(payload) {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: "7d" });
}

// Verify a JWT token
export function verifyToken(token) {
  try {
    return jwt.verify(token, getJwtSecret());
  } catch {
    return null;
  }
}

// Hash password
export async function hashPassword(password) {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
}

// Ensure default admin exists in MongoDB and migrate any legacy seeded account
export async function ensureDefaultAdmin() {
  try {
    await connectToDatabase();

    // Remove or migrate legacy personal email record if previously seeded in MongoDB
    const legacyEmail = ["sachin", "digitallatte.in"].join("@");
    const legacyAdmin = await AdminUser.findOne({ email: legacyEmail });
    if (legacyAdmin) {
      const currentAdmin = await AdminUser.findOne({ email: DEFAULT_ADMIN_EMAIL });
      if (currentAdmin) {
        await AdminUser.deleteOne({ _id: legacyAdmin._id });
      } else {
        legacyAdmin.email = DEFAULT_ADMIN_EMAIL;
        await legacyAdmin.save();
      }
    }

    const count = await AdminUser.countDocuments();
    if (count === 0) {
      const currentPass = getFallbackPassword(DEFAULT_ADMIN_EMAIL);
      if (!currentPass) {
        console.warn("[Auth] No admin users in DB and ADMIN_INITIAL_PASSWORD is not set.");
        return;
      }
      const hashedPassword = await hashPassword(currentPass);
      await AdminUser.create({
        name: "Master Account",
        email: DEFAULT_ADMIN_EMAIL,
        password: hashedPassword,
        role: "superadmin",
        status: "active",
        invitedBy: "system",
      });
      console.log("[Auth] Default admin seeded in database:", DEFAULT_ADMIN_EMAIL);
    }
  } catch (err) {
    console.warn("[Auth] Database not available for seed, using fallback auth:", err.message);
  }
}

// Helper to authenticate request from cookies
export async function getAuthenticatedAdmin() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(COOKIE_NAME)?.value;

    if (!token) return null;

    const decoded = verifyToken(token);
    if (!decoded || !decoded.userId) return null;

    try {
      await connectToDatabase();
      const admin = await AdminUser.findById(decoded.userId).select("-password");
      if (admin) {
        if (admin.status === "disabled") return null;
        return admin;
      }
    } catch {
      // Fallback if DB is offline but token is valid
    }

    const fallbackUser = findFallbackAdminUserById(decoded.userId) || findFallbackAdminUserByEmail(decoded.email);
    if (fallbackUser) {
      if (fallbackUser.status === "disabled") return null;
      return {
        _id: fallbackUser._id,
        name: fallbackUser.name || "",
        email: fallbackUser.email,
        role: fallbackUser.role,
        status: fallbackUser.status || "active",
      };
    }

    // Legacy token fallback
    if (decoded.email === DEFAULT_ADMIN_EMAIL || decoded.role) {
      return {
        _id: decoded.userId,
        name: "",
        email: decoded.email,
        role: decoded.role || "superadmin",
        status: "active",
      };
    }

    return null;
  } catch (error) {
    console.error("Auth verification error:", error);
    return null;
  }
}

// Enforce authentication + permission scope in Admin API routes
export async function requireAdminPermission(permission) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return {
      response: NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 }),
    };
  }

  if (permission && !hasPermission(admin.role, permission)) {
    return {
      response: NextResponse.json(
        { success: false, message: "Forbidden: You do not have permission for this section." },
        { status: 403 }
      ),
    };
  }

  return { admin };
}

export { COOKIE_NAME };
