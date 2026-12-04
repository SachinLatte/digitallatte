import { NextResponse } from "next/server";
import {
  getAuthenticatedAdmin,
  hashPassword,
  findFallbackAdminUserByEmail,
  findFallbackAdminUserById,
  setFallbackPassword,
} from "../../../../../lib/auth";
import { connectToDatabase } from "../../../../../lib/mongodb";
import AdminUser from "../../../../../models/AdminUser";

export async function POST(req) {
  try {
    const admin = await getAuthenticatedAdmin();
    if (!admin) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const { currentPassword, newPassword } = await req.json();

    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { success: false, message: "Current and new password are required" },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { success: false, message: "New password must be at least 6 characters" },
        { status: 400 }
      );
    }

    let handled = false;
    try {
      await connectToDatabase();
      const user = await AdminUser.findById(admin._id);
      if (user) {
        const isMatch = await user.comparePassword(currentPassword);
        if (!isMatch) {
          return NextResponse.json(
            { success: false, message: "Incorrect current password" },
            { status: 400 }
          );
        }
        user.password = await hashPassword(newPassword);
        await user.save();
        handled = true;
      }
    } catch {
      // Fallback when MongoDB is offline
    }

    if (!handled) {
      const fallbackUser =
        findFallbackAdminUserById(admin._id) || findFallbackAdminUserByEmail(admin.email);
      if (!fallbackUser || fallbackUser.password !== currentPassword) {
        return NextResponse.json(
          { success: false, message: "Incorrect current password" },
          { status: 400 }
        );
      }
      setFallbackPassword(newPassword, fallbackUser.email);
    }

    return NextResponse.json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    console.error("Change password error:", error);
    return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
  }
}
