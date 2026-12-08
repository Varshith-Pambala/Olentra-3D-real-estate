import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { createBookingsRoutes, type BookingRouteOptions } from "./routes/bookings";
import { loadSmtpConfig } from "./services/mailer";

export function parseAllowedOrigins(frontendUrl?: string): string[] {
  const defaults = ["http://localhost:3000", "http://127.0.0.1:3000"];
  if (!frontendUrl) return defaults;

  const configured = frontendUrl
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean);

  return Array.from(new Set([...configured, ...defaults]));
}

export function buildApp(options: BookingRouteOptions = {}) {
  const env = options.env ?? process.env;
  const allowedOrigins = parseAllowedOrigins(env.FRONTEND_URL);

  return new Elysia()
    .use(
      cors({
        origin: (request) => {
          const origin = request.headers.get("origin");
          if (!origin) return true;
          const normalized = origin.replace(/\/+$/, "");
          return allowedOrigins.includes(normalized);
        },
        methods: ["GET", "POST", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Accept"],
      })
    )
    .get("/", () => ({
      service: "Olentra 3D Real Estate API",
      status: "ok",
    }))
    .get("/health", () => {
      const smtp = loadSmtpConfig(env);
      return {
        status: "ok",
        runtime: "bun",
        smtpConfigured: smtp.missing.length === 0,
      };
    })
    .use(createBookingsRoutes(options));
}

if (import.meta.main) {
  const port = Number(process.env.PORT || 4000);
  const app = buildApp();
  app.listen(port);
  console.log(`Olentra 3D Real Estate API listening on http://localhost:${port}`);
}
