import { Elysia } from "elysia";
import type { Transporter } from "nodemailer";
import { validateBookingInput } from "../schemas/booking";
import { sendBookingEmails } from "../services/mailer";
import { SlidingWindowRateLimiter } from "../utils/rateLimiter";

export interface BookingRouteOptions {
  rateLimiter?: SlidingWindowRateLimiter;
  transporter?: Transporter;
  env?: Record<string, string | undefined>;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "local";
}

export function createBookingsRoutes(options: BookingRouteOptions = {}) {
  const rateLimiter = options.rateLimiter ?? new SlidingWindowRateLimiter(5, 10 * 60 * 1000);

  return new Elysia({ prefix: "/api" }).post("/bookings", async ({ body, request, set }) => {
    const rawBody = body as Record<string, unknown> | undefined;

    // Silent drop if honeypot field is filled by automated spam bots.
    if (rawBody && typeof rawBody.website === "string" && rawBody.website.trim().length > 0) {
      set.status = 400;
      return {
        success: false,
        message: "Unable to process booking request.",
      };
    }

    const clientIp = getClientIp(request);
    const rate = rateLimiter.check(clientIp);
    if (!rate.allowed) {
      set.status = 429;
      set.headers["Retry-After"] = String(rate.retryAfterSec);
      return {
        success: false,
        message: `Too many viewing requests. Please try again in ${rate.retryAfterSec} seconds.`,
      };
    }

    const validation = validateBookingInput(body);
    if (!validation.valid || !validation.data) {
      set.status = 422;
      return {
        success: false,
        message: "Please correct the highlighted booking fields.",
        errors: validation.errors,
      };
    }

    const referenceId = `OLT-${Date.now().toString(36).toUpperCase()}`;

    try {
      const delivery = await sendBookingEmails(
        validation.data,
        referenceId,
        options.transporter,
        options.env
      );

      if (!delivery.delivered) {
        console.error(`[booking:${referenceId}] SMTP delivery unavailable: ${delivery.error}`);
        set.status = 503;
        return {
          success: false,
          message:
            "Our email dispatch service is temporarily unavailable. Please try again later or contact our concierge directly.",
        };
      }

      console.info(
        `[booking:${referenceId}] Viewing inquiry dispatched (residence=${validation.data.apartmentCode ?? "general"}, date=${validation.data.preferredDate})`
      );

      set.status = 201;
      return {
        success: true,
        referenceId,
        visitorConfirmationSent: delivery.visitorConfirmationSent ?? false,
        message:
          "Your private viewing request has been received and dispatched to our residential concierge.",
      };
    } catch (err) {
      const errMsg = err instanceof Error ? err.message : "Unknown SMTP error";
      console.error(`[booking:${referenceId}] SMTP send failure: ${errMsg}`);
      set.status = 502;
      return {
        success: false,
        message:
          "We could not deliver your booking email at this moment. Please verify your details or try again shortly.",
      };
    }
  });
}
