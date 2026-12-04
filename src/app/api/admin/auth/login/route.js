import { NextResponse } from "next/server";
import { connectToDatabase } from "../../../../../lib/mongodb";
import AdminUser from "../../../../../models/AdminUser";
import {
  signToken,
  COOKIE_NAME,
  ensureDefaultAdmin,
  findFallbackAdminUserByEmail,
  getFallbackPassword,
} from "../../../../../lib/auth";

export async function POST(req) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "Email and password are required" },
        { status: 400 }
      );
    }

    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    // 1. Try Database authentication first
    let user = null;
    let isDbConnected = false;

    try {
      await connectToDatabase();
      await ensureDefaultAdmin();
      user = await AdminUser.findOne({ email: cleanEmail });
      isDbConnected = true;
    } catch (dbErr) {
      console.warn("[Login] MongoDB connection offline, checking fallback credentials:", dbErr.message);
    }

    if (isDbConnected && user) {
      if (user.status === "disabled") {
        return NextResponse.json(
          { success: false, message: "This account has been disabled. Contact a Super Admin." },
          { status: 403 }
        );
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return NextResponse.json(
          { success: false, message: "Invalid email or password" },
          { status: 401 }
        );
      }

      if (user.status === "invited") {
        user.status = "active";
      }
      user.lastLoginAt = new Date();
      await user.save().catch(() => {});

      const token = signToken({
        userId: user._id.toString(),
        email: user.email,
        role: user.role,
      });

      const response = NextResponse.json({
        success: true,
        message: "Login successful",
        user: {
          id: user._id,
          name: user.name || "",
          email: user.email,
          role: user.role,
          status: user.status || "active",
        },
      });

      response.cookies.set({
        name: COOKIE_NAME,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60,
        path: "/",
      });

      return response;
    }

    // 2. Fallback check (when DB is offline)
    const fallbackUser = findFallbackAdminUserByEmail(cleanEmail);
    if (fallbackUser) {
      if (fallbackUser.status === "disabled") {
        return NextResponse.json(
          { success: false, message: "This account has been disabled. Contact a Super Admin." },
          { status: 403 }
        );
      }

      const validPass = getFallbackPassword(cleanEmail);
      if (!validPass || password !== validPass) {
        return NextResponse.json(
          { success: false, message: "Invalid email or password" },
          { status: 401 }
        );
      }

      if (fallbackUser.status === "invited") {
        fallbackUser.status = "active";
      }
      fallbackUser.lastLoginAt = new Date().toISOString();

      const token = signToken({
        userId: fallbackUser._id,
        email: fallbackUser.email,
        role: fallbackUser.role,
      });

      const response = NextResponse.json({
        success: true,
        message: "Login successful",
        user: {
          id: fallbackUser._id,
          name: fallbackUser.name || "",
          email: fallbackUser.email,
          role: fallbackUser.role,
          status: fallbackUser.status || "active",
        },
      });

      response.cookies.set({
        name: COOKIE_NAME,
        value: token,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60,
        path: "/",
      });

      return response;
    }

    return NextResponse.json(
      { success: false, message: "Invalid email or password" },
      { status: 401 }
    );
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Invalid email or password",
      },
      { status: 401 }
    );
  }
}
