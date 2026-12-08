import { NextResponse } from "next/server";
import { requireAdminPermission } from "../../../../lib/auth";
import { connectToDatabase } from "../../../../lib/mongodb";
import ContactSubmission from "../../../../models/ContactSubmission";
import CareerSubmission from "../../../../models/CareerSubmission";
import BlogComment from "../../../../models/BlogComment";

export async function GET() {
  try {
    const { response } = await requireAdminPermission("dashboard");
    if (response) return response;

    let stats = null;
    let recentContacts = [];
    let recentCareers = [];
    let recentResumes = [];
    let recentComments = [];
    let isDb = false;

    try {
      await connectToDatabase();
      const [
        totalContacts,
        newContacts,
        totalJobCareers,
        newJobCareers,
        totalResumesCount,
        newResumesCount,
        totalComments,
        pendingComments,
        rContacts,
        rJobCareers,
        rResumes,
        rComments,
      ] = await Promise.all([
        ContactSubmission.countDocuments(),
        ContactSubmission.countDocuments({ status: "New" }),
        CareerSubmission.countDocuments({ jobId: { $ne: "0" } }),
        CareerSubmission.countDocuments({ jobId: { $ne: "0" }, status: "New" }),
        CareerSubmission.countDocuments({ jobId: "0" }),
        CareerSubmission.countDocuments({ jobId: "0", status: "New" }),
        BlogComment.countDocuments(),
        BlogComment.countDocuments({ status: "Pending" }),
        ContactSubmission.find().sort({ createdAt: -1 }).limit(5),
        CareerSubmission.find({ jobId: { $ne: "0" } }).sort({ createdAt: -1 }).limit(5),
        CareerSubmission.find({ jobId: "0" }).sort({ createdAt: -1 }).limit(5),
        BlogComment.find().sort({ createdAt: -1 }).limit(5),
      ]);

      stats = {
        totalContacts,
        newContacts,
        totalCareers: totalJobCareers,
        newCareers: newJobCareers,
        totalResumes: totalResumesCount,
        newResumes: newResumesCount,
        totalComments,
        pendingComments,
        totalLeads: totalContacts + totalJobCareers + totalResumesCount + totalComments,
      };
      recentContacts = rContacts;
      recentCareers = rJobCareers;
      recentResumes = rResumes;
      recentComments = rComments;
      isDb = true;
    } catch {
      // Fallback
    }

    if (!isDb) {
      const contacts = (global._fallbackContacts || []).filter(
        (item) => !String(item._id || "").startsWith("lead_")
      );
      const allSubmissions = (global._fallbackCareers || []).filter(
        (item) => !String(item._id || "").startsWith("lead_")
      );
      const careers = allSubmissions.filter((c) => c.jobId !== "0");
      const resumes = allSubmissions.filter((c) => c.jobId === "0");
      const comments = (global._fallbackComments || []).filter(
        (item) => !String(item._id || "").startsWith("lead_")
      );

      const newContacts = contacts.filter((c) => c.status === "New").length;
      const newCareers = careers.filter((c) => c.status === "New").length;
      const newResumes = resumes.filter((c) => c.status === "New").length;
      const pendingComments = comments.filter((c) => c.status === "Pending").length;

      stats = {
        totalContacts: contacts.length,
        newContacts,
        totalCareers: careers.length,
        newCareers,
        totalResumes: resumes.length,
        newResumes,
        totalComments: comments.length,
        pendingComments,
        totalLeads: contacts.length + careers.length + resumes.length + comments.length,
      };

      recentContacts = contacts.slice(0, 5);
      recentCareers = careers.slice(0, 5);
      recentResumes = resumes.slice(0, 5);
      recentComments = comments.slice(0, 5);
    }

    return NextResponse.json({
      success: true,
      stats,
      recentContacts,
      recentCareers,
      recentResumes,
      recentComments,
    });
  } catch (error) {
    console.error("Fetch stats error:", error);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
