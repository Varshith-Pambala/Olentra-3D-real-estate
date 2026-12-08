import { describe, expect, it, beforeEach } from "bun:test";
import type { Transporter } from "nodemailer";
import { buildApp } from "../src/index";
import { validateBookingInput } from "../src/schemas/booking";
import { SlidingWindowRateLimiter } from "../src/utils/rateLimiter";

const validEnv: Record<string, string> = {
  FRONTEND_URL: "https://olentra-3d-real-estate.vercel.app",
  SMTP_HOST: "smtp.example.com",
  SMTP_PORT: "587",
  SMTP_USER: "concierge@olentra-3d-real-estate.test",
  SMTP_PASS: "app-password-secret",
  BOOKING_RECEIVER_EMAIL: "sales@olentra-3d-real-estate.test",
};

describe("Booking validation", () => {
  it("accepts and sanitizes valid booking data", () => {
    const result = validateBookingInput(
      {
        fullName: "  Elena   Vance  ",
        email: "ELENA@Example.COM ",
        phone: "+1 (415) 555-0192",
        preferredDate: "2099-05-15",
        message: "Interested in scheduling a private tour of A-1001.",
        apartmentCode: "A-1001",
        floorLabel: "Level 10",
      },
      "2026-01-01"
    );

    expect(result.valid).toBe(true);
    expect(result.data?.fullName).toBe("Elena Vance");
    expect(result.data?.email).toBe("elena@example.com");
    expect(result.data?.apartmentCode).toBe("A-1001");
  });

  it("rejects past dates, invalid email, short phone, and empty message", () => {
    const result = validateBookingInput(
      {
        fullName: "A",
        email: "not-an-email",
        phone: "123",
        preferredDate: "2020-01-01",
        message: "hi",
      },
      "2026-01-01"
    );

    expect(result.valid).toBe(false);
    expect(result.errors.fullName).toBeDefined();
    expect(result.errors.email).toBeDefined();
    expect(result.errors.phone).toBeDefined();
    expect(result.errors.preferredDate).toBeDefined();
    expect(result.errors.message).toBeDefined();
  });
});

describe("POST /api/bookings & CORS", () => {
  let sentMails: Array<{ to: string; subject: string; replyTo?: string }> = [];
  let rateLimiter: SlidingWindowRateLimiter;

  beforeEach(() => {
    sentMails = [];
    rateLimiter = new SlidingWindowRateLimiter(3, 60_000);
  });

  const mockTransporter = {
    sendMail: async (mail: { to: string; subject: string; replyTo?: string }) => {
      sentMails.push(mail);
      return { messageId: "mock-msg-id-123" };
    },
  } as unknown as Transporter;

  it("returns 201 and sends admin + visitor emails via configured receiver", async () => {
    const app = buildApp({
      env: validEnv,
      rateLimiter,
      transporter: mockTransporter,
    });

    const response = await app.handle(
      new Request("http://localhost/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Origin: "https://olentra-3d-real-estate.vercel.app",
        },
        body: JSON.stringify({
          fullName: "Marcus Sterling",
          email: "marcus@example.com",
          phone: "+1 212 555 0144",
          preferredDate: "2099-06-20",
          message: "Please arrange a private tour for Penthouse Residence A-1501.",
          apartmentCode: "A-1501",
          floorLabel: "Level 15",
        }),
      })
    );

    const payload = await response.json();
    expect(response.status).toBe(201);
    expect(payload.success).toBe(true);
    expect(payload.referenceId).toMatch(/^OLT-/);
    expect(response.headers.get("access-control-allow-origin")).toBe(
      "https://olentra-3d-real-estate.vercel.app"
    );

    // Must never send admin email to a client-controlled receiver
    expect(sentMails.length).toBe(2);
    expect(sentMails[0]?.to).toBe("sales@olentra-3d-real-estate.test");
    expect(sentMails[0]?.replyTo).toBe("marcus@example.com");
    expect(sentMails[1]?.to).toBe("marcus@example.com");
  });

  it("rejects invalid booking payload with 422", async () => {
    const app = buildApp({
      env: validEnv,
      rateLimiter,
      transporter: mockTransporter,
    });

    const response = await app.handle(
      new Request("http://localhost/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: "",
          email: "invalid",
          phone: "12",
          preferredDate: "invalid-date",
          message: "short",
        }),
      })
    );

    const payload = await response.json();
    expect(response.status).toBe(422);
    expect(payload.success).toBe(false);
    expect(sentMails.length).toBe(0);
  });

  it("returns 503 and never claims delivery if SMTP config is missing", async () => {
    const app = buildApp({
      env: { FRONTEND_URL: "http://localhost:3000" },
      rateLimiter,
    });

    const response = await app.handle(
      new Request("http://localhost/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: "Aria Lin",
          email: "aria@example.com",
          phone: "+1 310 555 0177",
          preferredDate: "2099-07-01",
          message: "Looking to view a three-bedroom corner residence.",
        }),
      })
    );

    const payload = await response.json();
    expect(response.status).toBe(503);
    expect(payload.success).toBe(false);
  });

  it("returns 502 when SMTP transporter throws an error", async () => {
    const failingTransporter = {
      sendMail: async () => {
        throw new Error("SMTP authentication failed");
      },
    } as unknown as Transporter;

    const app = buildApp({
      env: validEnv,
      rateLimiter,
      transporter: failingTransporter,
    });

    const response = await app.handle(
      new Request("http://localhost/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: "Aria Lin",
          email: "aria@example.com",
          phone: "+1 310 555 0177",
          preferredDate: "2099-07-01",
          message: "Looking to view a three-bedroom corner residence.",
        }),
      })
    );

    const payload = await response.json();
    expect(response.status).toBe(502);
    expect(payload.success).toBe(false);
  });

  it("enforces rate limiting with 429", async () => {
    const app = buildApp({
      env: validEnv,
      rateLimiter: new SlidingWindowRateLimiter(2, 60_000),
      transporter: mockTransporter,
    });

    const makeReq = () =>
      app.handle(
        new Request("http://localhost/api/bookings", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-forwarded-for": "203.0.113.42",
          },
          body: JSON.stringify({
            fullName: "Aria Lin",
            email: "aria@example.com",
            phone: "+1 310 555 0177",
            preferredDate: "2099-07-01",
            message: "Looking to view a three-bedroom corner residence.",
          }),
        })
      );

    expect((await makeReq()).status).toBe(201);
    expect((await makeReq()).status).toBe(201);
    expect((await makeReq()).status).toBe(429);
  });
});
