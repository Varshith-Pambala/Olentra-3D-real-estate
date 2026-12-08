import nodemailer from "nodemailer";
import type { Transporter } from "nodemailer";
import { escapeHtml, type SanitizedBooking } from "../schemas/booking";

export interface SmtpConfig {
  host: string;
  port: number;
  user: string;
  pass: string;
  receiverEmail: string;
}

export interface DeliveryResult {
  delivered: boolean;
  messageId?: string;
  visitorConfirmationSent?: boolean;
  error?: string;
}

export function loadSmtpConfig(env: Record<string, string | undefined> = process.env): {
  config?: SmtpConfig;
  missing: string[];
} {
  const requiredKeys = [
    "SMTP_HOST",
    "SMTP_PORT",
    "SMTP_USER",
    "SMTP_PASS",
    "BOOKING_RECEIVER_EMAIL",
  ] as const;

  const missing = requiredKeys.filter((key) => !env[key] || env[key]!.trim() === "");
  if (missing.length > 0) {
    return { missing: [...missing] };
  }

  const parsedPort = Number(env.SMTP_PORT);
  if (!Number.isInteger(parsedPort) || parsedPort <= 0 || parsedPort > 65535) {
    return { missing: ["SMTP_PORT (invalid port number)"] };
  }

  return {
    missing: [],
    config: {
      host: env.SMTP_HOST!.trim(),
      port: parsedPort,
      user: env.SMTP_USER!.trim(),
      pass: env.SMTP_PASS!,
      receiverEmail: env.BOOKING_RECEIVER_EMAIL!.trim(),
    },
  };
}

export function createSmtpTransporter(config: SmtpConfig): Transporter {
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.port === 465,
    auth: {
      user: config.user,
      pass: config.pass,
    },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
}

function buildAdminEmailHtml(booking: SanitizedBooking, referenceId: string): string {
  const residenceLine = booking.apartmentCode
    ? `${escapeHtml(booking.apartmentCode)}${booking.floorLabel ? ` (${escapeHtml(booking.floorLabel)})` : ""}`
    : "General Residence Inquiry";

  return `
    <div style="font-family: Georgia, serif; background-color: #171A19; color: #F5F1E9; padding: 32px;">
      <div style="max-width: 620px; margin: 0 auto; border: 1px solid #C5A46D; background-color: #1E2220; padding: 32px;">
        <p style="letter-spacing: 0.22em; text-transform: uppercase; color: #C5A46D; font-size: 11px; margin: 0 0 8px;">
          OLENTRA 3D REAL ESTATE · PRIVATE VIEWING REQUEST
        </p>
        <h1 style="font-weight: 400; font-size: 24px; margin: 0 0 24px; color: #F5F1E9;">
          New Property Viewing Inquiry
        </h1>
        <table style="width: 100%; border-collapse: collapse; font-family: Arial, sans-serif; font-size: 14px; color: #F5F1E9;">
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2); color: #B8B6B0; width: 170px;">Reference ID</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2);">${escapeHtml(referenceId)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2); color: #B8B6B0;">Project</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2);">Olentra 3D Real Estate</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2); color: #B8B6B0;">Residence Interest</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2);">${residenceLine}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2); color: #B8B6B0;">Visitor Name</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2);">${escapeHtml(booking.fullName)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2); color: #B8B6B0;">Email</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2);">${escapeHtml(booking.email)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2); color: #B8B6B0;">Phone</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2);">${escapeHtml(booking.phone)}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2); color: #B8B6B0;">Preferred Date</td>
            <td style="padding: 10px 0; border-bottom: 1px solid rgba(197,164,109,0.2);">${escapeHtml(booking.preferredDate)}</td>
          </tr>
        </table>
        <div style="margin-top: 24px; font-family: Arial, sans-serif;">
          <p style="color: #C5A46D; font-size: 12px; text-transform: uppercase; letter-spacing: 0.14em; margin: 0 0 8px;">Message</p>
          <p style="margin: 0; line-height: 1.6; color: #F5F1E9; white-space: pre-wrap;">${escapeHtml(booking.message)}</p>
        </div>
      </div>
    </div>
  `;
}

function buildVisitorConfirmationHtml(booking: SanitizedBooking, referenceId: string): string {
  const residenceLine = booking.apartmentCode
    ? `${escapeHtml(booking.apartmentCode)}${booking.floorLabel ? ` (${escapeHtml(booking.floorLabel)})` : ""}`
    : "Private Residence Tour";

  return `
    <div style="font-family: Georgia, serif; background-color: #F5F1E9; color: #171A19; padding: 32px;">
      <div style="max-width: 600px; margin: 0 auto; border: 1px solid #C5A46D; background-color: #FFFFFF; padding: 32px;">
        <p style="letter-spacing: 0.22em; text-transform: uppercase; color: #C5A46D; font-size: 11px; margin: 0 0 8px;">
          OLENTRA 3D REAL ESTATE
        </p>
        <h1 style="font-weight: 400; font-size: 24px; margin: 0 0 16px;">
          Your Private Viewing Request Is Received
        </h1>
        <p style="font-family: Arial, sans-serif; font-size: 14px; line-height: 1.6; color: #34483C;">
          Dear ${escapeHtml(booking.fullName)},<br/><br/>
          Thank you for your interest in <strong>Olentra 3D Real Estate</strong>. Our private concierge team has received your viewing inquiry and will confirm your appointment shortly.
        </p>
        <div style="margin: 24px 0; padding: 16px; background-color: #F5F1E9; font-family: Arial, sans-serif; font-size: 13px;">
          <div><strong>Reference:</strong> ${escapeHtml(referenceId)}</div>
          <div style="margin-top: 6px;"><strong>Residence:</strong> ${residenceLine}</div>
          <div style="margin-top: 6px;"><strong>Preferred Date:</strong> ${escapeHtml(booking.preferredDate)}</div>
        </div>
        <p style="font-family: Arial, sans-serif; font-size: 12px; color: #6B6A66; margin: 0;">
          Explore Every Floor. Experience Every Detail. · Olentra 3D Real Estate
        </p>
      </div>
    </div>
  `;
}

/**
 * Sends the booking notification to the configured receiver email (never a client-supplied recipient)
 * and optionally sends a confirmation email to the visitor.
 */
export async function sendBookingEmails(
  booking: SanitizedBooking,
  referenceId: string,
  transporterOverride?: Transporter,
  env: Record<string, string | undefined> = process.env
): Promise<DeliveryResult> {
  const { config, missing } = loadSmtpConfig(env);
  if (!config) {
    return {
      delivered: false,
      error: `SMTP service is not configured (${missing.join(", ")}).`,
    };
  }

  const transporter = transporterOverride ?? createSmtpTransporter(config);

  const subjectResidence = booking.apartmentCode ? ` (${booking.apartmentCode})` : "";
  const adminInfo = await transporter.sendMail({
    from: `"Olentra 3D Real Estate Concierge" <${config.user}>`,
    to: config.receiverEmail,
    replyTo: booking.email,
    subject: `[Olentra 3D Real Estate] Viewing Request${subjectResidence} — ${booking.preferredDate}`,
    text: [
      "OLENTRA 3D REAL ESTATE — NEW VIEWING REQUEST",
      `Reference: ${referenceId}`,
      `Project: Olentra 3D Real Estate`,
      `Residence: ${booking.apartmentCode ?? "General Inquiry"} ${booking.floorLabel ?? ""}`.trim(),
      `Name: ${booking.fullName}`,
      `Email: ${booking.email}`,
      `Phone: ${booking.phone}`,
      `Preferred Date: ${booking.preferredDate}`,
      "",
      "Message:",
      booking.message,
    ].join("\n"),
    html: buildAdminEmailHtml(booking, referenceId),
  });

  let visitorConfirmationSent = false;
  if (env.SEND_VISITOR_CONFIRMATION !== "false") {
    try {
      await transporter.sendMail({
        from: `"Olentra 3D Real Estate" <${config.user}>`,
        to: booking.email,
        subject: "Olentra 3D Real Estate — Viewing Request Received",
        text: `Dear ${booking.fullName},\n\nThank you for requesting a private viewing at Olentra 3D Real Estate on ${booking.preferredDate} (Ref: ${referenceId}). Our concierge team will contact you shortly.\n\nOlentra 3D Real Estate`,
        html: buildVisitorConfirmationHtml(booking, referenceId),
      });
      visitorConfirmationSent = true;
    } catch {
      // Do not fail the primary admin booking notification if visitor auto-reply fails.
      visitorConfirmationSent = false;
    }
  }

  return {
    delivered: true,
    messageId: adminInfo.messageId,
    visitorConfirmationSent,
  };
}
