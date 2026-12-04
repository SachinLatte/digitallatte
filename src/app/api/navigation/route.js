import { NextResponse } from "next/server";
import { getSiteNavigation } from "@/lib/navigation";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await getSiteNavigation();
    return NextResponse.json(
      { success: true, data },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("GET /api/navigation error:", error);
    return NextResponse.json({ success: false, message: "Failed to load site navigation" }, { status: 500 });
  }
}
