import { NextResponse } from "next/server";
import { getAuthenticatedAdmin } from "../../../../../lib/auth";

export async function GET() {
  const admin = await getAuthenticatedAdmin();

  if (!admin) {
    return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    success: true,
    user: {
      id: admin._id,
      name: admin.name || "",
      email: admin.email,
      role: admin.role,
      status: admin.status || "active",
    },
  });
}
