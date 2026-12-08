export interface BookingRequestInput {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  message: string;
  apartmentCode?: string;
  floorLabel?: string;
  website?: string; // Honeypot field for bot detection
}

export interface SanitizedBooking {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  message: string;
  apartmentCode?: string;
  floorLabel?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
  data?: SanitizedBooking;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s\-().]{6,22}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Strips control characters, collapses excessive internal whitespace,
 * and limits string length to protect downstream SMTP headers and HTML.
 */
export function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

/**
 * Sanitizes multi-line text while preserving explicit newlines safely.
 */
export function sanitizeMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, maxLength);
}

export function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Validates and sanitizes an incoming booking request payload.
 */
export function validateBookingInput(
  raw: unknown,
  todayOverride?: string
): ValidationResult {
  if (!raw || typeof raw !== "object") {
    return {
      valid: false,
      errors: { form: "Invalid request payload." },
    };
  }

  const input = raw as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const fullName = sanitizeText(input.fullName, 120);
  const email = sanitizeText(input.email, 160).toLowerCase();
  const phone = sanitizeText(input.phone, 32);
  const preferredDate = sanitizeText(input.preferredDate, 20);
  const message = sanitizeMultiline(input.message, 1500);
  const apartmentCode = sanitizeText(input.apartmentCode, 40) || undefined;
  const floorLabel = sanitizeText(input.floorLabel, 40) || undefined;

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name (at least 2 characters).";
  }

  if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please provide a valid email address.";
  }

  const digitCount = phone.replace(/\D/g, "").length;
  if (!PHONE_REGEX.test(phone) || digitCount < 7 || digitCount > 15) {
    errors.phone = "Please provide a valid phone number (7–15 digits).";
  }

  if (!DATE_REGEX.test(preferredDate)) {
    errors.preferredDate = "Please select a valid preferred viewing date.";
  } else {
    const parsed = new Date(`${preferredDate}T00:00:00Z`);
    const todayIso = todayOverride ?? new Date().toISOString().slice(0, 10);
    if (Number.isNaN(parsed.getTime())) {
      errors.preferredDate = "Please select a valid calendar date.";
    } else if (preferredDate < todayIso) {
      errors.preferredDate = "Preferred viewing date cannot be in the past.";
    }
  }

  if (message.length < 10) {
    errors.message =
      "Please share a brief message about your viewing preferences (at least 10 characters).";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      fullName,
      email,
      phone,
      preferredDate,
      message,
      apartmentCode,
      floorLabel,
    },
  };
}
