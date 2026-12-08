import { after, NextResponse } from "next/server.js";
import { openings } from "../../../../data/careers";
import { connectToDatabase } from "../../../../lib/mongodb";
import CareerSubmission from "../../../../models/CareerSubmission";
import { sendCareerAutoReply, sendCareerAdminNotification } from "../../../../lib/email";
import { careerAttachments, getCareerAttachmentError } from "../../../../utils/careerApplication";

const generalApplication = { id: "0", title: "General Application" };

function failure(message, status = 400) {
  return NextResponse.json({ success: false, message }, { status });
}

async function readAttachment(file, dataUrl, filename, kind) {
  const rules = careerAttachments[kind];
  let bytes;

  if (file instanceof File && (file.name || file.size)) {
    const error = getCareerAttachmentError(file, rules);
    if (error) return { error };

    filename = file.name;
    bytes = Buffer.from(await file.arrayBuffer());
  } else if (dataUrl) {
    const match = typeof dataUrl === "string" && /^data:([^;,]+);base64,([a-z\d+/]+={0,2})$/i.exec(dataUrl);
    const validMimes = rules.validMimes || [rules.mime];
    if (!match || !validMimes.includes(match[1].toLowerCase())) return { error: `${rules.label} must be a valid ${rules.format} file.` };
    if (match[2].length > Math.ceil(rules.maxMB * 1024 * 1024 / 3) * 4) {
      return { error: `${rules.label} must be ${rules.maxMB} MB or smaller.` };
    }

    bytes = Buffer.from(match[2], "base64");
    const error = getCareerAttachmentError({ size: bytes.length, type: match[1], name: filename || (kind === "photo" ? "photo.jpg" : "resume.pdf") }, rules);
    if (error) return { error };
  } else {
    return {};
  }

  const hasSignature = kind === "resume"
    ? bytes.subarray(0, 5).toString("latin1") === "%PDF-"
    : bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (!hasSignature) return { error: `${rules.label} must be a valid ${rules.format} file.` };

  return {
    name: typeof filename === "string" ? filename.slice(0, 255) : "",
    data: `data:${rules.mime};base64,${bytes.toString("base64")}`,
  };
}

export async function POST(req) {
  const contentType = req.headers.get("content-type") || "";
  if (Number(req.headers.get("content-length")) > 9 * 1024 * 1024) {
    return failure("The application is too large. Check the attachment size limits.", 413);
  }

  let body;
  try {
    if (contentType.startsWith("multipart/form-data")) {
      body = Object.fromEntries(await req.formData());
    } else if (contentType.startsWith("application/json")) {
      body = await req.json();
    } else {
      return failure("Unsupported application format.", 415);
    }
  } catch {
    return failure("We couldn't read the application. Please check your uploads and try again.");
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return failure("Invalid application.");
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const note = body.coverNote ?? body.message;
  const coverNote = typeof note === "string" ? note.trim() : "";

  if (!/^[\p{L}\p{M} .’'-]{2,50}$/u.test(name) || !/\p{L}/u.test(name)) {
    return failure("Enter a name with 2 to 50 characters.");
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return failure("Enter a valid email address.");
  }
  if (!/^[\d ()-]+$/.test(contact) || contact.replace(/\D/g, "").length !== 10) {
    return failure("Enter a 10-digit mobile number.");
  }
  if (coverNote.length > 5000) {
    return failure("Keep your message to 5,000 characters or fewer.");
  }

  const isGeneral = body.jobId == null || ["", "0", "general"].includes(body.jobId);
  const job = isGeneral ? generalApplication : openings.find(({ id }) => id === body.jobId);
  if (!job) return failure("Select a current job opening.");
  if (!isGeneral && !coverNote) return failure("Enter a message for your application.");

  let photo;
  let resume;
  try {
    photo = await readAttachment(body.photo, body.photoData, null, "photo");
    resume = await readAttachment(body.resume ?? body.cv, body.resumeData, body.resumeName, "resume");
  } catch {
    return failure("We couldn't read an attachment. Please select the files again.");
  }

  if (photo.error) return failure(photo.error);
  if (resume.error) return failure(resume.error);
  if (!resume.data) return failure("Upload your CV or resume in PDF format.");
  if (!isGeneral && !photo.data) return failure("Upload a JPG photo for this application.");

  const cleanContact = contact.replace(/\D/g, "");
  const submissionPayload = {
    name,
    email,
    contact: cleanContact,
    jobId: job.id,
    jobTitle: job.title,
    coverNote,
    photoData: photo.data ?? null,
    resumeName: resume.name || "resume.pdf",
    resumeData: resume.data,
    status: "New",
  };

  let savedCareer = null;
  try {
    await connectToDatabase();
    savedCareer = await CareerSubmission.create(submissionPayload);
  } catch (error) {
    console.warn("[Career Application] DB save fallback to memory:", error.message || error.name);
  }

  if (!savedCareer) {
    if (!global._fallbackCareers) {
      global._fallbackCareers = [];
    }
    global._fallbackCareers.unshift({
      _id: `career_${Date.now()}`,
      ...submissionPayload,
      createdAt: new Date().toISOString(),
    });
  }

  after(async () => {
    // 1. Auto-reply to candidate
    try {
      await sendCareerAutoReply(name, email, job.title);
    } catch (error) {
      console.error("[Career Application] Confirmation email failed:", error.code || error.name);
    }

    // 2. Notification to HR / Digital Latte Admin
    try {
      await sendCareerAdminNotification({
        name,
        email,
        contact: cleanContact,
        jobTitle: job.title,
        coverNote,
        resumeName: resume.name || "resume.pdf",
        resumeData: resume.data,
      });
    } catch (error) {
      console.error("[Career Application] Admin notification email failed:", error.code || error.name);
    }
  });

  return NextResponse.json(
    { success: true, message: "Application submitted successfully! Our team will get back to you." },
    { status: 201 }
  );
}
