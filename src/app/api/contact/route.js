import { after, NextResponse } from "next/server.js";
import { connectToDatabase } from "../../../lib/mongodb.js";
import ContactSubmission from "../../../models/ContactSubmission.js";
import { sendContactAutoReply, sendContactAdminNotification } from "../../../lib/email.js";

global._fallbackContacts = (global._fallbackContacts || []).filter(
  (item) => !String(item._id || "").startsWith("lead_")
);

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, contact, email, message, sourcePage } = body;

    // Strict Validations
    if (!name || !name.trim()) {
      return NextResponse.json({ success: false, message: "Name is required" }, { status: 400 });
    }
    if (/[0-9]/.test(name) || !/^[a-zA-Z\s.-]{2,50}$/.test(name.trim())) {
      return NextResponse.json(
        { success: false, message: "Numbers are not allowed in name (letters only)" },
        { status: 400 }
      );
    }

    if (!contact || !contact.trim()) {
      return NextResponse.json({ success: false, message: "Contact number is required" }, { status: 400 });
    }
    const cleanContact = contact.trim().replace(/\D/g, "");
    if (cleanContact.length !== 10) {
      return NextResponse.json(
        { success: false, message: "Mobile number must be exactly 10 digits" },
        { status: 400 }
      );
    }

    const trimmedEmail = typeof email === "string" ? email.trim().toLowerCase() : "";
    if (!trimmedEmail || trimmedEmail.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      return NextResponse.json({ success: false, message: "A valid email is required" }, { status: 400 });
    }
    if (!message || !message.trim()) {
      return NextResponse.json({ success: false, message: "Message is required" }, { status: 400 });
    }

    const contactPayload = {
      name: name.trim(),
      contact: cleanContact,
      email: trimmedEmail,
      message: message.trim(),
      sourcePage: sourcePage || "Contact Us",
      status: "New",
    };

    let savedContact = null;
    try {
      await connectToDatabase();
      savedContact = await ContactSubmission.create(contactPayload);
    } catch {
      // Fallback
    }

    const contactData = savedContact
      ? savedContact.toObject()
      : {
          _id: `contact_${Date.now()}`,
          ...contactPayload,
          createdAt: new Date().toISOString(),
        };

    if (!savedContact) {
      if (!global._fallbackContacts) {
        global._fallbackContacts = [];
      }
      global._fallbackContacts.unshift(contactData);
    }

    after(async () => {
      // Dispatch auto-reply email to submitter
      try {
        await sendContactAutoReply(contactData.name, contactData.email);
      } catch (err) {
        console.error("[Contact Auto-Reply Error]:", err?.code || err?.message || err);
      }

      // Dispatch notification email to Digital Latte Admin
      try {
        await sendContactAdminNotification(contactData);
      } catch (err) {
        console.error("[Contact Admin Notification Error]:", err?.code || err?.message || err);
      }
    });

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your message has been received.",
        data: contactData,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to submit form. Please check your connection and try again.",
        error: process.env.NODE_ENV === "development" ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}
