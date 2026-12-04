import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminPermission } from "@/lib/auth";
import { getSiteNavigation, resetSiteNavigation, saveSiteNavigation } from "@/lib/navigation";

export async function GET() {
  const { response } = await requireAdminPermission("cms");
  if (response) return response;

  try {
    const data = await getSiteNavigation();
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("GET /api/admin/navigation error:", error);
    return NextResponse.json({ success: false, message: "Failed to fetch navigation" }, { status: 500 });
  }
}

export async function PUT(req) {
  const { admin, response } = await requireAdminPermission("cms");
  if (response) return response;

  try {
    const body = await req.json();
    const updated = await saveSiteNavigation(body, admin.email);
    try {
      revalidatePath("/", "layout");
    } catch {
      // Ignore revalidation error outside request lifecycle
    }
    return NextResponse.json({
      success: true,
      message: "Header & Footer navigation saved successfully!",
      data: updated,
    });
  } catch (error) {
    console.error("PUT /api/admin/navigation error:", error);
    return NextResponse.json({ success: false, message: "Failed to save navigation" }, { status: 500 });
  }
}

export async function POST(req) {
  const { admin, response } = await requireAdminPermission("cms");
  if (response) return response;

  try {
    const body = await req.json().catch(() => ({}));
    if (body.action !== "reset") {
      return NextResponse.json({ success: false, message: "Unsupported action" }, { status: 400 });
    }
    const resetData = await resetSiteNavigation(admin.email);
    try {
      revalidatePath("/", "layout");
    } catch {
      // Ignore
    }
    return NextResponse.json({
      success: true,
      message: "Navigation & Footer restored to defaults.",
      data: resetData,
    });
  } catch (error) {
    console.error("POST /api/admin/navigation error:", error);
    return NextResponse.json({ success: false, message: "Failed to reset navigation" }, { status: 500 });
  }
}
