import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const createTransporter = () => {
  const port = Number(process.env.SMTP_PORT || 587);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const buildOwnerEmailHtml = ({ name, email, phone, service, message, source }) => `
  <div style="background:#16182e;padding:28px;font-family:Arial,sans-serif;color:#e6e6f0;">
    <div style="max-width:600px;margin:0 auto;background:#1c1e36;border:1px solid rgba(255,56,56,0.35);border-radius:16px;overflow:hidden;">
      <div style="height:4px;background:linear-gradient(90deg,#ff3838,#6366f1,#ff4d6d);"></div>
      <div style="padding:24px 28px;">
        <h2 style="margin:0 0 6px;color:#ffffff;font-size:20px;">New Portfolio Enquiry</h2>
        <p style="margin:0 0 20px;color:#fda4af;font-size:13px;">Triggered from: ${escapeHtml(source || "Website")}</p>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:8px 0;color:#94a3b8;width:130px;">Full Name</td><td style="padding:8px 0;color:#ffffff;font-weight:600;">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:8px 0;color:#94a3b8;">Email</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(email)}</td></tr>
          <tr><td style="padding:8px 0;color:#94a3b8;">Phone</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(phone || "Not provided")}</td></tr>
          <tr><td style="padding:8px 0;color:#94a3b8;">Service</td><td style="padding:8px 0;color:#ffffff;">${escapeHtml(service || "General Enquiry")}</td></tr>
        </table>
        <div style="margin-top:18px;padding:14px 16px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
          <div style="font-size:12px;color:#94a3b8;margin-bottom:6px;text-transform:uppercase;">Message</div>
          <div style="color:#f1f5f9;line-height:1.6;white-space:pre-wrap;">${escapeHtml(message)}</div>
        </div>
      </div>
    </div>
  </div>
`;

const buildVisitorAckHtml = ({ name, email, phone, service, message }) => `
  <div style="background:#16182e;padding:28px;font-family:Arial,sans-serif;color:#e6e6f0;">
    <div style="max-width:560px;margin:0 auto;background:#1c1e36;border:1px solid rgba(255,255,255,0.12);border-radius:16px;overflow:hidden;">
      <div style="height:4px;background:linear-gradient(90deg,#ff3838,#6366f1);"></div>
      <div style="padding:24px 28px;">
        <h2 style="margin:0 0 10px;color:#ffffff;font-size:20px;">Thanks for reaching out, ${escapeHtml(name)}!</h2>
        <p style="margin:0 0 16px;color:#cbd5e1;line-height:1.6;font-size:14px;">
          I have received your enquiry regarding <strong style="color:#ffffff;">${escapeHtml(service || "your project")}</strong> and will get back to you shortly.
        </p>
        <div style="margin:0 0 18px;padding:14px 16px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:12px;">
          <div style="font-size:11px;color:#94a3b8;margin-bottom:8px;text-transform:uppercase;letter-spacing:0.8px;">Your Submitted Details</div>
          <table style="width:100%;border-collapse:collapse;font-size:13px;">
            <tr><td style="padding:4px 0;color:#94a3b8;width:95px;">Name</td><td style="padding:4px 0;color:#ffffff;">${escapeHtml(name)}</td></tr>
            <tr><td style="padding:4px 0;color:#94a3b8;">Email</td><td style="padding:4px 0;color:#ffffff;">${escapeHtml(email)}</td></tr>
            <tr><td style="padding:4px 0;color:#94a3b8;">Phone</td><td style="padding:4px 0;color:#ffffff;">${escapeHtml(phone || "Not provided")}</td></tr>
            <tr><td style="padding:4px 0;color:#94a3b8;">Service</td><td style="padding:4px 0;color:#ffffff;">${escapeHtml(service || "General Enquiry")}</td></tr>
          </table>
          <div style="margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.08);color:#e2e8f0;font-size:13px;line-height:1.55;white-space:pre-wrap;">${escapeHtml(message)}</div>
        </div>
        <p style="margin:0;color:#94a3b8;font-size:13px;">
          Best regards,<br/>
          <strong style="color:#ff3838;">Gokulnath T</strong> · Software Engineer (Full-Stack &amp; AI-Assisted Development)
        </p>
      </div>
    </div>
  </div>
`;

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const phone = String(body?.phone || "").trim();
    const service = String(body?.service || "General Enquiry").trim();
    const message = String(body?.message || "").trim();
    const source = String(body?.source || "Portfolio Modal").trim();

    if (name.length < 2) {
      return NextResponse.json({ error: "Please enter your full name." }, { status: 400 });
    }
    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }
    if (message.length < 5) {
      return NextResponse.json(
        { error: "Please enter a brief message about your enquiry." },
        { status: 400 }
      );
    }

    if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
      return NextResponse.json(
        { error: "SMTP mail settings are not configured on the server." },
        { status: 500 }
      );
    }

    const fromName = process.env.FROM_NAME || "Gokul";
    const fromEmail = process.env.SMTP_FROM || process.env.SMTP_USER;
    const transporter = createTransporter();

    await transporter.sendMail({
      from: `"${fromName}" <${fromEmail}>`,
      to: process.env.SMTP_TO || process.env.SMTP_USER,
      replyTo: email,
      subject: `Portfolio Enquiry: ${service} — ${name}`,
      html: buildOwnerEmailHtml({ name, email, phone, service, message, source }),
    });

    try {
      await transporter.sendMail({
        from: `"${fromName}" <${fromEmail}>`,
        to: email,
        subject: "Thank you for contacting Gokulnath T",
        html: buildVisitorAckHtml({ name, email, phone, service, message }),
      });
    } catch (ackError) {
      console.warn("Visitor confirmation email failed:", ackError?.message);
    }

    return NextResponse.json({
      success: true,
      message: "Enquiry sent successfully! I will reach out soon.",
    });
  } catch (error) {
    console.error("Failed to send enquiry email:", error);
    return NextResponse.json(
      { error: "Unable to send email right now. Please try again or contact via email/WhatsApp." },
      { status: 500 }
    );
  }
}
