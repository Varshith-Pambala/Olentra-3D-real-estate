# OLENTRA 3D REAL ESTATE — Interactive Property Experience

**Tagline:** *Explore Every Floor. Experience Every Detail.*

An interactive 3D pre-construction luxury residential property showcase built for the **Olentra Technologies Software Engineer Intern** technical assignment.

---

## 1. Project Overview

**Olentra 3D Real Estate** is a full-stack luxury residential development website that enables prospective buyers to explore twin 15-story architectural towers in real-time 3D, select and highlight individual floors, inspect interactive floor plates, examine detailed SVG apartment floor plans, step inside two genuine 360-degree panoramic room tours, and submit private property viewing requests delivered via real SMTP email.

## 2. Project Objectives

- Deliver a cohesive, high-craft luxury real-estate buying journey with zero disconnected screens.
- Render an interactive, responsive 3D architectural model using Three.js and React Three Fiber.
- Synchronize 3D floor selection directly with floor-level apartment exploration, detailed floor plans, 360-degree interior tours, and booking context.
- Implement a dedicated Bun + Elysia backend API with strict server-side validation, sanitization, rate limiting, CORS, and real Nodemailer SMTP dispatch.
- Maintain strict security hygiene with server-only SMTP credentials and zero secrets committed to Git.

## 3. Feature List

1. **Full-Screen Interactive 3D Hero (`OlentraTowers`)**
   - Twin 15-story residential towers (`West Tower` and `East Tower`), arrival podium, cantilevered balconies, glass glazing, landscaped plaza, reflecting pool, driveway, garden paths, and perimeter trees.
   - Smooth orbit, rotation, zoom, touch controls, WebGL fallback, loading overlay, and **Day / Sunset / Night** lighting switcher.
2. **Interactive Floor Picker (`Level 01` – `Level 15`)**
   - Selecting a floor in the vertical picker (or clicking directly on a floor on the 3D building) illuminates that exact floor level on both 3D towers, smoothly frames the camera, updates tier metadata, and connects directly to `View Floor Plan`.
3. **Interactive Floor View**
   - Interactive twin-wing architectural floor plate showing 4 residences per level (`Available`, `Reserved`, `Sold`).
   - Desktop hover/click and mobile tap highlight each residence and display Apartment Number, Type, Total Area (sq. ft.), Bedrooms, Bathrooms, Balconies, Exposure, and Valuation.
4. **Detailed Apartment Floor Plan**
   - Clean architectural SVG blueprint tailored to each residence layout, labeling **Living Room**, **Dining Area**, **Kitchen**, **Master Bedroom**, **Bedroom 2**, **Bedroom 3** (on 3-bedroom residences), **Bathroom**, and **Balcony** with room dimensions and scale bar.
   - Includes `Back to Floor`, `Explore 360° Tour`, and `Book a Viewing`.
5. **Interactive 360-Degree Room Tour**
   - Genuine Three.js inward-facing equirectangular sphere panorama viewer with mouse drag and mobile touch look controls, Reset View, loading state, and WebGL fallback.
   - Tab switching between **Living Room + Kitchen** and **Master Bedroom**.
6. **Connected Viewing Request & Real SMTP Backend**
   - Client- and server-validated booking form (`Full Name`, `Email Address`, `Phone Number`, `Preferred Viewing Date`, `Message`, plus active apartment context).
   - Duplicate submission protection, honeypot spam guard, IP sliding-window rate limiting, and real SMTP delivery via Nodemailer (`POST /api/bookings`).

## 4. Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide Icons |
| **3D & 360° Engine** | Three.js, React Three Fiber (`@react-three/fiber`), `@react-three/drei` |
| **Backend** | Bun runtime (`1.4+`), Elysia framework, `@elysiajs/cors`, TypeScript |
| **Email Dispatch** | Nodemailer over SMTP (Gmail App Password or compatible SMTP provider) |
| **Deployment** | Vercel (Frontend), Render or Railway (Bun + Elysia Backend via Docker/Bun) |

## 5. Architecture

```text
+-----------------------------------+        HTTPS POST /api/bookings        +-----------------------------------+
|      Next.js Frontend (Vercel)    | -------------------------------------> |   Bun + Elysia Backend (Render)   |
|  - 3D Hero & Floor Highlighting   |                                        |  - CORS Origin Allowlist          |
|  - Floor Plate & SVG Floor Plans  | <------------------------------------- |  - Rate Limiter & Sanitization    |
|  - 360° Equirectangular Viewer    |     201 Created / 422 / 429 / 502      |  - Validation & Nodemailer SMTP   |
+-----------------------------------+                                        +-----------------+-----------------+
                                                                                               |
                                                                                               v (TLS/STARTTLS)
                                                                             +-----------------------------------+
                                                                             |    SMTP Provider (e.g. Gmail)     |
                                                                             |  - Admin Viewing Notification     |
                                                                             |  - Optional Visitor Confirmation  |
                                                                             +-----------------------------------+
```

## 6. Folder Structure

```text
olentra-3d-real-estate/
├── frontend/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── OlentraTowers.tsx
│   │   │   ├── CameraRig.tsx
│   │   │   └── HeroScene.tsx
│   │   ├── apartments/
│   │   │   └── ApartmentPlanSection.tsx
│   │   ├── contact/
│   │   │   └── BookingSection.tsx
│   │   ├── floors/
│   │   │   ├── FloorPicker.tsx
│   │   │   └── InteractiveFloorView.tsx
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   ├── sections/
│   │   │   └── AboutSection.tsx
│   │   └── tours/
│   │       ├── PanoramaCanvas.tsx
│   │       └── PanoramaTourSection.tsx
│   ├── data/
│   │   └── residences.ts
│   ├── lib/
│   │   └── api.ts
│   ├── public/
│   │   └── panoramas/
│   │       ├── living-kitchen.jpg
│   │       └── master-bedroom.jpg
│   ├── types/
│   │   └── index.ts
│   ├── next.config.ts
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   └── bookings.ts
│   │   ├── schemas/
│   │   │   └── booking.ts
│   │   ├── services/
│   │   │   └── mailer.ts
│   │   ├── utils/
│   │   │   └── rateLimiter.ts
│   │   └── index.ts
│   ├── tests/
│   │   └── bookings.test.ts
│   ├── Dockerfile
│   └── package.json
├── .env.example
├── .gitignore
└── README.md
```

## 7. Local Installation

### Prerequisites
- **Node.js** `20+` and `npm`
- **Bun** `1.2+` (Install on Windows PowerShell: `powershell -c "irm bun.sh/install.ps1 | iex"`)
- **Git**

```bash
git clone https://github.com/Varshith-Pambala/olentra-3d-real-estate.git
cd olentra-3d-real-estate
```

Install dependencies for both services:

```bash
cd backend && bun install
cd ../frontend && npm install
```

## 8. Frontend Run Instructions

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Start the Next.js development server:

```bash
cd frontend
npm run dev
```

Open `http://localhost:3000`.

Production check:

```bash
npm run typecheck
npm run build
npm run start
```

## 9. Backend Run Instructions

Create `backend/.env` using the template in `.env.example`.

Start the Bun + Elysia API server:

```bash
cd backend
bun run dev
```

Run backend unit & integration tests:

```bash
cd backend
bun test
```

## 10. Environment Variable Instructions

See `.env.example` at the repository root.

### Backend (`backend/.env`)
- `PORT`: Listening port (default `4000`)
- `FRONTEND_URL`: Comma-separated allowed CORS origins (e.g. `https://your-app.vercel.app`)
- `SMTP_HOST`: SMTP server hostname (e.g. `smtp.gmail.com`)
- `SMTP_PORT`: SMTP port (`587` for STARTTLS, `465` for SSL/TLS)
- `SMTP_USER`: SMTP authentication email/username
- `SMTP_PASS`: SMTP password or 16-character Gmail App Password (**never commit**)
- `BOOKING_RECEIVER_EMAIL`: Destination inbox for viewing inquiries (server-controlled)
- `SEND_VISITOR_CONFIRMATION`: `true` or `false` (sends automatic visitor confirmation email)

### Frontend (`frontend/.env.local`)
- `NEXT_PUBLIC_API_URL`: Public URL of the deployed Bun + Elysia backend

## 11. SMTP Setup (Gmail App Password Example)

1. Enable **2-Step Verification** on your Google account.
2. Visit Google Account Security -> **App passwords** and generate an app password for "Mail".
3. Set in `backend/.env` (and in your Render/Railway dashboard):
   - `SMTP_HOST=smtp.gmail.com`
   - `SMTP_PORT=587`
   - `SMTP_USER=your-email@gmail.com`
   - `SMTP_PASS=your-16-char-app-password`
   - `BOOKING_RECEIVER_EMAIL=your-destination@gmail.com`

> Never place `SMTP_PASS` or any SMTP credentials in `frontend/` or `NEXT_PUBLIC_*` variables.

## 12. API Endpoint Documentation

### `GET /health`
Returns service health and whether SMTP configuration variables are present.

**Response (`200 OK`):**
```json
{
  "status": "ok",
  "runtime": "bun",
  "smtpConfigured": true
}
```

### `POST /api/bookings`
Validates, sanitizes, rate-limits, and dispatches a property viewing inquiry via SMTP.

**Request Body:**
```json
{
  "fullName": "Elena Vance",
  "email": "elena@example.com",
  "phone": "+1 212 555 0194",
  "preferredDate": "2026-12-20",
  "message": "Requesting a private walkthrough of Apartment A-1001.",
  "apartmentCode": "A-1001",
  "floorLabel": "Level 10"
}
```

**Responses:**
- `201 Created`: Booking validated and SMTP email delivered (`{ success: true, referenceId, message }`).
- `422 Unprocessable Entity`: Field validation errors (`{ success: false, message, errors }`).
- `429 Too Many Requests`: Sliding-window rate limit exceeded.
- `502 Bad Gateway` / `503 Service Unavailable`: SMTP unconfigured or upstream mail delivery failure.

## 13. Deployment Instructions

### A. Backend Deployment (Render or Railway)
1. Create a new Web Service pointing to this GitHub repository.
2. Set **Root Directory** to `backend`.
3. Choose **Docker** runtime (uses `backend/Dockerfile` based on `oven/bun:1-alpine`), or on Railway use Bun directly (`bun install`, `bun run src/index.ts`).
4. Add environment variables: `PORT`, `FRONTEND_URL`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `BOOKING_RECEIVER_EMAIL`, `SEND_VISITOR_CONFIRMATION`.
5. Deploy and verify `GET https://<your-backend-domain>/health`.

### B. Frontend Deployment (Vercel)
1. Import the GitHub repository into Vercel.
2. Set **Root Directory** to `frontend` and Framework Preset to **Next.js**.
3. Set Environment Variable: `NEXT_PUBLIC_API_URL=https://<your-backend-domain>`.
4. Deploy and copy the live Vercel URL into the backend's `FRONTEND_URL` environment variable for production CORS.

## 14. Asset Sources

- **Living Room + Kitchen 360° Panorama**: `frontend/public/panoramas/living-kitchen.jpg`
  - Source: [Poly Haven — Glasshouse Interior](https://polyhaven.com/a/glasshouse_interior) (tonemapped equirectangular JPEG resized to 4096×2048 for web performance).
- **Master Bedroom 360° Panorama**: `frontend/public/panoramas/master-bedroom.jpg`
  - Source: [Poly Haven — Relax Inn Seaview Suite](https://polyhaven.com/a/relax_inn_seaview_suite) (tonemapped equirectangular JPEG resized to 4096×2048 for web performance).
- **3D Architectural Towers & SVG Floor Plans**: Original procedural Three.js geometry and architectural SVG layouts authored for Olentra 3D Real Estate.

## 15. Asset Licenses

- Both Poly Haven panoramic assets (`glasshouse_interior` and `relax_inn_seaview_suite`) are published under the **CC0 1.0 Universal (Public Domain Dedication)** license (`https://polyhaven.com/license`), permitting free commercial and non-commercial use without attribution restrictions (attribution included above for transparency).

## 16. Known Limitations

- Pre-construction apartment inventory (`Available`, `Reserved`, `Sold`) is represented via structured static property data (`frontend/data/residences.ts`) rather than an external MLS database.
- Rate limiting on `POST /api/bookings` uses an in-memory per-instance sliding window, suitable for single-instance deployment (Render/Railway).
- Live SMTP email delivery requires valid SMTP credentials (`SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `BOOKING_RECEIVER_EMAIL`) configured in environment settings.
