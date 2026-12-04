import nodemailer from "nodemailer";

function resolveConfiguredEmail(value, fallback) {
  const candidate = typeof value === "string" ? value.trim().toLowerCase() : "";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(candidate) ? candidate : fallback;
}

export const CONTACT_RECIPIENT_EMAIL = resolveConfiguredEmail(
  process.env.CONTACT_RECIPIENT_EMAIL,
  "ideas@digitallatte.in"
);

export const CAREER_RECIPIENT_EMAIL = resolveConfiguredEmail(
  process.env.CAREER_RECIPIENT_EMAIL,
  "careers@digitallatte.in"
);

function createSmtpTransporter({ user, pass, options = {} }) {
  const host = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
  const port = parseInt(process.env.SMTP_PORT || "465", 10);
  const cleanUser = (user || "").trim();
  const cleanPass = (pass || "").replace(/\s+/g, "").trim();

  if (!cleanUser || !cleanPass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
    auth: {
      user: cleanUser,
      pass: cleanPass,
    },
    ...options,
  });
}

export function getTransporter(options = {}) {
  return createSmtpTransporter({
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    options,
  });
}

export function getCareerTransporter(options = {}) {
  const careerUser = (process.env.CAREER_SMTP_USER || "").trim();
  const careerPass = (process.env.CAREER_SMTP_PASS || "").replace(/\s+/g, "").trim();

  if (careerUser && careerPass) {
    return createSmtpTransporter({
      user: careerUser,
      pass: careerPass,
      options,
    });
  }

  return getTransporter(options);
}

// 1. Password Reset Email
export async function sendPasswordResetEmail(recipientEmail, resetUrl) {
  const transporter = getTransporter();

  const recipientName = recipientEmail.split("@")[0] || "Admin";
  const formattedName = recipientName.charAt(0).toUpperCase() + recipientName.slice(1);

  const htmlContent = `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 40px 20px; color: #1e293b; }
        .container { max-width: 540px; margin: 0 auto; background: #ffffff; border-radius: 12px; padding: 40px; border: 1px solid #e2e8f0; }
        .logo-title { font-size: 22px; font-weight: 800; color: #0f172a; text-align: center; margin-bottom: 32px; letter-spacing: -0.5px; }
        .greeting { font-size: 16px; font-weight: 700; color: #0f172a; margin-bottom: 16px; }
        .text { font-size: 14px; line-height: 24px; color: #475569; margin-bottom: 24px; }
        .btn-container { text-align: center; margin: 30px 0; }
        .btn { display: inline-block; background-color: #0f172a; color: #ffffff !important; text-decoration: none; padding: 12px 28px; font-size: 14px; font-weight: 600; border-radius: 8px; }
        .notice { font-size: 13px; color: #64748b; line-height: 20px; margin-bottom: 12px; }
        .divider { border-top: 1px solid #f1f5f9; margin: 28px 0; }
        .subtext { font-size: 12px; color: #94a3b8; line-height: 18px; word-break: break-all; }
        .link { color: #0f172a; text-decoration: underline; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="logo-title">Digital Latte</div>
        <div class="greeting">Hello ${formattedName},</div>
        <div class="text">
          You are receiving this email because we received a password reset request for your admin account.
        </div>
        <div class="btn-container">
          <a href="${resetUrl}" target="_blank" class="btn">Reset Password</a>
        </div>
        <div class="notice">This password reset link will expire in 60 minutes.</div>
        <div class="notice">If you did not request a password reset, no further action is required.</div>
        <div class="notice" style="margin-top: 20px;">Regards,<br><strong>Digital Latte Team</strong></div>
        
        <div class="divider"></div>
        <div class="subtext">
          If you're having trouble clicking the "Reset Password" button, copy and paste the URL below into your web browser:
          <br><br>
          <a href="${resetUrl}" class="link">${resetUrl}</a>
        </div>
      </div>
    </body>
  </html>
  `;

  if (!transporter) {
    console.warn(`[Email] SMTP not configured. Reset URL: ${resetUrl}`);
    return { success: true, simulated: true };
  }

  const from = process.env.SMTP_FROM || `"Digital Latte" <${process.env.SMTP_USER || CONTACT_RECIPIENT_EMAIL}>`;

  return await transporter.sendMail({
    from,
    to: recipientEmail,
    subject: "Reset Your Admin Password — Digital Latte",
    html: htmlContent,
  });
}

const AUTO_REPLY_HEADING_FONT =
  "'Plus Jakarta Sans', 'Libre Franklin', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
const AUTO_REPLY_BODY_FONT =
  "'Libre Franklin', 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

function escapeHtml(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildAutoReplyHtml({ headerTitle, headerSubtitle, greetingName, bodyParagraphs }) {
  const safeTitle = escapeHtml(headerTitle);
  const safeSubtitle = escapeHtml(headerSubtitle);
  const safeGreeting = escapeHtml(greetingName);

  return `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8">
      <link href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@300;400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap" rel="stylesheet">
      <style>
        body { font-family: ${AUTO_REPLY_BODY_FONT}; background-color: #f1f5f9; margin: 0; padding: 40px 15px; color: #334155; }
        .wrapper { max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 14px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
        .header { background-color: #e07f2a; color: #ffffff; padding: 36px 30px; text-align: center; }
        .header h1 { margin: 0; font-family: ${AUTO_REPLY_HEADING_FONT}; font-size: 24px; font-weight: 500; letter-spacing: -0.2px; }
        .header p { margin: 8px 0 0 0; font-family: ${AUTO_REPLY_BODY_FONT}; font-size: 14px; opacity: 0.95; font-weight: 400; }
        .body-content { padding: 36px 32px; font-family: ${AUTO_REPLY_BODY_FONT}; font-size: 15px; line-height: 26px; color: #334155; }
        .body-content p { margin: 0 0 16px 0; }
        .signoff { margin-top: 28px; font-size: 14px; color: #64748b; }
        .signoff strong { color: #0f172a; font-weight: 600; }
        .footer { background: #f8fafc; padding: 20px 32px; text-align: center; font-family: ${AUTO_REPLY_BODY_FONT}; font-size: 12px; color: #94a3b8; border-top: 1px solid #f1f5f9; }
      </style>
    </head>
    <body style="font-family: ${AUTO_REPLY_BODY_FONT}; background-color: #f1f5f9; margin: 0; padding: 40px 15px; color: #334155;">
      <div class="wrapper" style="max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 14px; overflow: hidden; border: 1px solid #e2e8f0;">
        <div class="header" style="background-color: #e07f2a; color: #ffffff; padding: 36px 30px; text-align: center;">
          <h1 style="margin: 0; font-family: ${AUTO_REPLY_HEADING_FONT}; font-size: 24px; font-weight: 500; letter-spacing: -0.2px; color: #ffffff;">${safeTitle}</h1>
          <p style="margin: 8px 0 0 0; font-family: ${AUTO_REPLY_BODY_FONT}; font-size: 14px; font-weight: 400; color: #ffffff; opacity: 0.95;">${safeSubtitle}</p>
        </div>
        <div class="body-content" style="padding: 36px 32px; font-family: ${AUTO_REPLY_BODY_FONT}; font-size: 15px; line-height: 26px; color: #334155;">
          <p style="margin: 0 0 16px 0;">Hi <strong>${safeGreeting}</strong>,</p>
          ${bodyParagraphs.map((paragraph) => `<p style="margin: 0 0 16px 0;">${paragraph}</p>`).join("\n          ")}
          <div class="signoff" style="margin-top: 28px; font-size: 14px; color: #64748b;">
            Thank you,<br>
            <strong style="color: #0f172a; font-weight: 600;">Digital Latte</strong>
          </div>
        </div>
        <div class="footer" style="background: #f8fafc; padding: 20px 32px; text-align: center; font-family: ${AUTO_REPLY_BODY_FONT}; font-size: 12px; color: #94a3b8; border-top: 1px solid #f1f5f9;">
          © ${new Date().getFullYear()} Digital Latte. All rights reserved.
        </div>
      </div>
    </body>
  </html>
  `;
}

// 2. Auto-Reply for Contact Us Inquiries
export async function sendContactAutoReply(name, recipientEmail) {
  const transporter = getTransporter();
  const userName = name || "There";

  const htmlContent = buildAutoReplyHtml({
    headerTitle: "Message Received",
    headerSubtitle: "Thank you for getting in touch with Digital Latte",
    greetingName: userName,
    bodyParagraphs: [
      "Thank you for reaching out to us! We have received your inquiry.",
      "Our team will review your message and get in touch with you shortly to discuss your requirements.",
    ],
  });

  if (!transporter) {
    console.log(`[Auto-Reply Simulated] Contact confirmation sent to: ${recipientEmail}`);
    return { success: true, simulated: true };
  }

  const from = process.env.SMTP_FROM || `"Digital Latte" <${CONTACT_RECIPIENT_EMAIL}>`;

  return await transporter.sendMail({
    from,
    to: recipientEmail,
    replyTo: CONTACT_RECIPIENT_EMAIL,
    subject: "Thank You for Contacting Digital Latte",
    html: htmlContent,
  });
}

// 2b. Admin Notification for Contact Us Inquiries
export async function sendContactAdminNotification({ name, contact, email, message, sourcePage }) {
  const transporter = getTransporter({
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  if (!transporter) {
    console.warn("[Contact Notification] Notification skipped because SMTP is not configured.");
    return { success: true, simulated: true };
  }

  const adminEmail = CONTACT_RECIPIENT_EMAIL;
  const from = process.env.SMTP_FROM || `"Digital Latte Enquiries" <${adminEmail}>`;
  const cleanContact = (contact || "").toString().replace(/\D/g, "");

  const htmlContent = `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 40px 15px; color: #334155; }
        .wrapper { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 14px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
        .header { background: #16110f; color: #ffffff; padding: 30px; text-align: left; border-bottom: 3px solid #ff9000; }
        .header h1 { margin: 0; font-size: 20px; font-weight: 700; color: #ff9000; }
        .header p { margin: 6px 0 0 0; font-size: 13px; color: #cbd5e1; }
        .body-content { padding: 30px; font-size: 14px; line-height: 24px; color: #334155; }
        .info-table { width: 100%; border-collapse: collapse; margin-top: 15px; margin-bottom: 20px; }
        .info-table td { padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
        .info-table td.label { font-weight: 600; color: #64748b; width: 35%; }
        .info-table td.value { color: #0f172a; font-weight: 500; }
        .note-box { background: #f8fafc; border-left: 4px solid #ff9000; padding: 15px; border-radius: 4px; margin-top: 10px; font-style: italic; color: #475569; }
        .footer { background: #f8fafc; padding: 16px 30px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #f1f5f9; }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="header">
          <h1>New Website Enquiry Received</h1>
          <p>Source Page: <strong>${sourcePage || "Contact Us"}</strong></p>
        </div>
        <div class="body-content">
          <table class="info-table">
            <tr>
              <td class="label">Client Name:</td>
              <td class="value"><strong>${name}</strong></td>
            </tr>
            <tr>
              <td class="label">Email Address:</td>
              <td class="value"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td class="label">Contact Number:</td>
              <td class="value"><a href="tel:+91${cleanContact}">+91 ${cleanContact}</a></td>
            </tr>
            <tr>
              <td class="label">Source Page:</td>
              <td class="value">${sourcePage || "Contact Us"}</td>
            </tr>
          </table>

          <div style="margin-top: 20px;">
            <strong>Message / Project Scope:</strong>
            <div class="note-box">${(message || "").replace(/\n/g, '<br>')}</div>
          </div>
        </div>
        <div class="footer">
          Digital Latte Inquiries Portal • Received at ${new Date().toLocaleString()}
        </div>
      </div>
    </body>
  </html>
  `;

  return await transporter.sendMail({
    from,
    to: adminEmail,
    replyTo: email,
    subject: `[New Enquiry] ${name} (${sourcePage || "Contact Us"})`,
    html: htmlContent,
  });
}

// 3. Auto-Reply for Job & Career Applications
export async function sendCareerAutoReply(name, recipientEmail, jobTitle) {
  const transporter = getCareerTransporter({
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  if (!transporter) {
    console.warn("[Career Application] Confirmation email skipped because Career/SMTP credentials are not configured.");
    return { success: true, simulated: true };
  }
  const userName = name || "Applicant";
  const roleName = escapeHtml(jobTitle || "the position");

  const htmlContent = buildAutoReplyHtml({
    headerTitle: "Application Received",
    headerSubtitle: "Thank you for your interest in Digital Latte",
    greetingName: userName,
    bodyParagraphs: [
      `We have received your application for the role of <strong>${roleName}</strong>.`,
      "Our team will review your profile and get in touch if your experience matches the current requirement.",
    ],
  });

  const careerSenderEmail = resolveConfiguredEmail(process.env.CAREER_SMTP_USER, CAREER_RECIPIENT_EMAIL);
  const from = process.env.CAREER_SMTP_FROM || `"Digital Latte Careers" <${careerSenderEmail}>`;

  return await transporter.sendMail({
    from,
    to: recipientEmail,
    replyTo: CAREER_RECIPIENT_EMAIL,
    subject: `We received your application — Digital Latte`,
    html: htmlContent,
  });
}

// 4. Admin Notification for Job & Career Applications
export async function sendCareerAdminNotification({ name, email, contact, jobTitle, coverNote, resumeName, resumeData }) {
  const transporter = getCareerTransporter({
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  if (!transporter) {
    console.warn("[Career Notification] Notification skipped because Career/SMTP credentials are not configured.");
    return { success: true, simulated: true };
  }

  const adminEmail = CAREER_RECIPIENT_EMAIL;
  const careerSenderEmail = resolveConfiguredEmail(process.env.CAREER_SMTP_USER, adminEmail);
  const from = process.env.CAREER_SMTP_FROM || `"Digital Latte Careers" <${careerSenderEmail}>`;

  const htmlContent = `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 40px 15px; color: #334155; }
        .wrapper { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 14px; overflow: hidden; border: 1px solid #e2e8f0; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); }
        .header { background: #16110f; color: #ffffff; padding: 30px; text-align: left; border-bottom: 3px solid #ff9000; }
        .header h1 { margin: 0; font-size: 20px; font-weight: 700; color: #ff9000; }
        .header p { margin: 6px 0 0 0; font-size: 13px; color: #cbd5e1; }
        .body-content { padding: 30px; font-size: 14px; line-height: 24px; color: #334155; }
        .info-table { width: 100%; border-collapse: collapse; margin-top: 15px; margin-bottom: 20px; }
        .info-table td { padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
        .info-table td.label { font-weight: 600; color: #64748b; width: 35%; }
        .info-table td.value { color: #0f172a; font-weight: 500; }
        .note-box { background: #f8fafc; border-left: 4px solid #ff9000; padding: 15px; border-radius: 4px; margin-top: 10px; font-style: italic; color: #475569; }
        .footer { background: #f8fafc; padding: 16px 30px; text-align: center; font-size: 12px; color: #94a3b8; border-top: 1px solid #f1f5f9; }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="header">
          <h1>New Job Application Received</h1>
          <p>Role applied for: <strong>${jobTitle}</strong></p>
        </div>
        <div class="body-content">
          <table class="info-table">
            <tr>
              <td class="label">Candidate Name:</td>
              <td class="value"><strong>${name}</strong></td>
            </tr>
            <tr>
              <td class="label">Email Address:</td>
              <td class="value"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td class="label">Contact Number:</td>
              <td class="value"><a href="tel:${contact}">${contact}</a></td>
            </tr>
            <tr>
              <td class="label">Position:</td>
              <td class="value"><strong>${jobTitle}</strong></td>
            </tr>
            <tr>
              <td class="label">Resume Attachment:</td>
              <td class="value">${resumeName || "resume.pdf"}</td>
            </tr>
          </table>

          ${coverNote ? `
            <div style="margin-top: 20px;">
              <strong>Cover Note / Message from Candidate:</strong>
              <div class="note-box">${coverNote.replace(/\n/g, '<br>')}</div>
            </div>
          ` : ''}
        </div>
        <div class="footer">
          Digital Latte Careers Portal
        </div>
      </div>
    </body>
  </html>
  `;

  const attachments = [];
  if (resumeData && typeof resumeData === "string" && resumeData.startsWith("data:")) {
    const parts = resumeData.split(";base64,");
    if (parts.length === 2) {
      attachments.push({
        filename: resumeName || "Candidate-Resume.pdf",
        content: Buffer.from(parts[1], "base64"),
        contentType: parts[0].replace("data:", "") || "application/pdf",
      });
    }
  }

  return await transporter.sendMail({
    from,
    to: adminEmail,
    replyTo: email,
    subject: `[Career Application] ${name} - ${jobTitle}`,
    html: htmlContent,
    attachments,
  });
}

// 5. Admin Notification for Blog Comments
export async function sendBlogCommentAdminNotification({ name, email, comment, blogSlug, blogTitle }) {
  const transporter = getTransporter({
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
  if (!transporter) {
    console.warn("[Blog Comment Notification] Notification skipped because SMTP is not configured.");
    return { success: true, simulated: true };
  }

  const adminEmail = CONTACT_RECIPIENT_EMAIL;
  const from = process.env.SMTP_FROM || `"Digital Latte Blog" <${adminEmail}>`;

  const htmlContent = `
  <!DOCTYPE html>
  <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f1f5f9; margin: 0; padding: 40px 15px; color: #334155; }
        .wrapper { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 14px; overflow: hidden; border: 1px solid #e2e8f0; }
        .header { background: #16110f; color: #ffffff; padding: 30px; text-align: left; border-bottom: 3px solid #ff9000; }
        .header h1 { margin: 0; font-size: 20px; font-weight: 700; color: #ff9000; }
        .header p { margin: 6px 0 0 0; font-size: 13px; color: #cbd5e1; }
        .body-content { padding: 30px; font-size: 14px; line-height: 24px; color: #334155; }
        .info-table { width: 100%; border-collapse: collapse; margin-top: 15px; margin-bottom: 20px; }
        .info-table td { padding: 10px 12px; border-bottom: 1px solid #f1f5f9; font-size: 14px; }
        .info-table td.label { font-weight: 600; color: #64748b; width: 35%; }
        .info-table td.value { color: #0f172a; font-weight: 500; }
        .note-box { background: #f8fafc; border-left: 4px solid #ff9000; padding: 15px; border-radius: 4px; margin-top: 10px; font-style: italic; color: #475569; }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <div class="header">
          <h1>New Blog Comment Received</h1>
          <p>Post: <strong>${blogTitle || blogSlug || "Blog Post"}</strong></p>
        </div>
        <div class="body-content">
          <table class="info-table">
            <tr>
              <td class="label">Name:</td>
              <td class="value"><strong>${name}</strong></td>
            </tr>
            <tr>
              <td class="label">Email Address:</td>
              <td class="value"><a href="mailto:${email}">${email}</a></td>
            </tr>
            <tr>
              <td class="label">Blog Slug:</td>
              <td class="value">${blogSlug || "general"}</td>
            </tr>
          </table>
          <div style="margin-top: 20px;">
            <strong>Comment:</strong>
            <div class="note-box">${(comment || "").replace(/\n/g, "<br>")}</div>
          </div>
        </div>
      </div>
    </body>
  </html>
  `;

  return await transporter.sendMail({
    from,
    to: adminEmail,
    replyTo: email,
    subject: `[New Blog Comment] ${name} — ${blogTitle || blogSlug || "Blog Post"}`,
    html: htmlContent,
  });
}

// 6. Team Member Invite Email for Admin Control Panel
export async function sendUserInviteEmail({ email, name, roleLabel, roleScope, setupUrl, invitedBy }) {
  const transporter = getTransporter();
  const safeName = name || email.split("@")[0] || "Team Member";
  const safeRole = escapeHtml(roleLabel);
  const safeScope = escapeHtml(roleScope);
  const safeInviter = escapeHtml(invitedBy || "Digital Latte Admin");

  const htmlContent = buildAutoReplyHtml({
    headerTitle: "You Are Invited",
    headerSubtitle: "Digital Latte Admin & Website CMS Access",
    greetingName: safeName,
    bodyParagraphs: [
      `<strong>${safeInviter}</strong> has invited you to join the Digital Latte Control Panel as <strong>${safeRole}</strong>.`,
      `<strong>Access Scope:</strong> ${safeScope}`,
      `Click below to set your password and sign in:<br><br><a href="${escapeHtml(setupUrl)}" target="_blank" style="display:inline-block;background-color:#e07f2a;color:#ffffff;text-decoration:none;padding:12px 26px;border-radius:8px;font-weight:600;font-size:14px;">Set Password &amp; Sign In</a>`,
      `This invitation link expires in 24 hours. If the button does not work, copy this link into your browser:<br><span style="word-break:break-all;font-size:12px;color:#64748b;">${escapeHtml(setupUrl)}</span>`,
    ],
  });

  if (!transporter) {
    console.warn(`[User Invite] SMTP not configured. Invite URL for ${email}: ${setupUrl}`);
    return { success: true, simulated: true };
  }

  const from = process.env.SMTP_FROM || `"Digital Latte" <${CONTACT_RECIPIENT_EMAIL}>`;

  return await transporter.sendMail({
    from,
    to: email,
    replyTo: CONTACT_RECIPIENT_EMAIL,
    subject: `You're invited to Digital Latte Control Panel (${roleLabel})`,
    html: htmlContent,
  });
}
