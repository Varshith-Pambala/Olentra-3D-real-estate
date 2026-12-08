"use client";

import { useMemo, useState } from "react";
import { AlertCircle, Calendar, CheckCircle2, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { submitBooking } from "@/lib/api";
import type { Apartment } from "@/types";

interface BookingSectionProps {
  selectedApartment: Apartment;
  selectedFloor: number;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  preferredDate: string;
  message: string;
  website: string; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d][\d\s\-().]{6,22}$/;

export function BookingSection({
  selectedApartment,
  selectedFloor,
}: BookingSectionProps) {
  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const [form, setForm] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    preferredDate: "",
    message: "",
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState<{
    message: string;
    referenceId?: string;
    visitorConfirmationSent?: boolean;
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const floorLabel = `Level ${String(selectedFloor).padStart(2, "0")}`;

  const validateClient = (): boolean => {
    const errors: Record<string, string> = {};

    if (form.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name (at least 2 characters).";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    const digitCount = form.phone.replace(/\D/g, "").length;
    if (!PHONE_REGEX.test(form.phone.trim()) || digitCount < 7 || digitCount > 15) {
      errors.phone = "Please enter a valid phone number (7–15 digits).";
    }
    if (!form.preferredDate) {
      errors.preferredDate = "Please select your preferred viewing date.";
    } else if (form.preferredDate < todayIso) {
      errors.preferredDate = "Preferred viewing date cannot be in the past.";
    }
    if (form.message.trim().length < 10) {
      errors.message = "Please enter a brief message (at least 10 characters).";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitSuccess(null);
    setSubmitError(null);

    if (!validateClient()) return;

    setIsSubmitting(true);
    try {
      const result = await submitBooking({
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        preferredDate: form.preferredDate,
        message: form.message.trim(),
        apartmentCode: selectedApartment.code,
        floorLabel,
        website: form.website,
      });

      setSubmitSuccess({
        message: result.message,
        referenceId: result.referenceId,
        visitorConfirmationSent: result.visitorConfirmationSent,
      });
      setFieldErrors({});
      setForm({
        fullName: "",
        email: "",
        phone: "",
        preferredDate: "",
        message: "",
        website: "",
      });
    } catch (err) {
      const apiErr = err as Error & { fieldErrors?: Record<string, string> };
      if (apiErr.fieldErrors) {
        setFieldErrors(apiErr.fieldErrors);
      }
      setSubmitError(
        apiErr.message || "Unable to submit your viewing request. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-champagne/20 bg-ivory py-20 text-charcoal sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Concierge Info */}
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.3em] text-forest uppercase">
              Private Sales Gallery
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-tight text-charcoal sm:text-5xl">
              Book a Private Viewing
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-charcoal/80 sm:text-base">
              Arrange an architectural walkthrough for Olentra 3D Real Estate with our senior
              residential advisor, review custom pre-construction finish boards, and reserve your
              preferred residence.
            </p>

            {/* Selected Residence Summary Card */}
            <div className="mt-8 border border-champagne bg-ivory-muted p-5">
              <span className="text-[10px] font-semibold tracking-[0.24em] text-forest uppercase">
                Selected Residence Inquiry
              </span>
              <div className="mt-1.5 font-serif text-2xl text-charcoal">
                Apartment {selectedApartment.code} · {floorLabel}
              </div>
              <p className="mt-1 text-xs text-charcoal/75">
                {selectedApartment.type} · {selectedApartment.areaSqFt.toLocaleString()} sq. ft. ·{" "}
                {selectedApartment.status}
              </p>
            </div>

            <div className="mt-8 space-y-4 text-sm text-charcoal/80">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-champagne" />
                <span>880 Olentra Boulevard, Botanical District</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-champagne" />
                <span>+1 (212) 555-0188 · Private Concierge Desk</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-champagne" />
                <span>concierge@olentra-3d-real-estate.example</span>
              </div>
            </div>
          </div>

          {/* Right Booking Form */}
          <div className="border border-charcoal/15 bg-white p-6 shadow-sm sm:p-10 lg:col-span-7">
            {submitSuccess && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 border border-forest/40 bg-forest/10 p-4 text-charcoal"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-forest" />
                <div>
                  <p className="font-semibold text-forest">Viewing Request Confirmed</p>
                  <p className="mt-1 text-sm text-charcoal/85">{submitSuccess.message}</p>
                  {submitSuccess.referenceId && (
                    <p className="mt-1.5 text-xs font-medium tracking-wider text-charcoal/70 uppercase">
                      Reference ID: {submitSuccess.referenceId}
                    </p>
                  )}
                </div>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="mb-6 flex items-start gap-3 border border-rose-500/40 bg-rose-50 p-4 text-rose-900"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                <div>
                  <p className="font-semibold">Unable to Complete Request</p>
                  <p className="mt-1 text-sm">{submitError}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Honeypot field hidden from human visitors */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => updateField("website", e.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
                  >
                    Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    disabled={isSubmitting}
                    value={form.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    placeholder="Elena Vance"
                    className="mt-2 w-full border border-charcoal/25 bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-champagne focus:bg-white focus:outline-none disabled:opacity-60"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs text-rose-600">{fieldErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
                  >
                    Email Address <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="elena@example.com"
                    className="mt-2 w-full border border-charcoal/25 bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-champagne focus:bg-white focus:outline-none disabled:opacity-60"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-600">{fieldErrors.email}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
                  >
                    Phone Number <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    disabled={isSubmitting}
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="+1 (212) 555-0194"
                    className="mt-2 w-full border border-charcoal/25 bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-champagne focus:bg-white focus:outline-none disabled:opacity-60"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs text-rose-600">{fieldErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="preferredDate"
                    className="block text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
                  >
                    Preferred Viewing Date <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="preferredDate"
                    name="preferredDate"
                    type="date"
                    min={todayIso}
                    required
                    disabled={isSubmitting}
                    value={form.preferredDate}
                    onChange={(e) => updateField("preferredDate", e.target.value)}
                    className="mt-2 w-full border border-charcoal/25 bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-champagne focus:bg-white focus:outline-none disabled:opacity-60"
                  />
                  {fieldErrors.preferredDate && (
                    <p className="mt-1.5 text-xs text-rose-600">{fieldErrors.preferredDate}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold tracking-[0.16em] text-charcoal uppercase"
                >
                  Message <span className="text-rose-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  disabled={isSubmitting}
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  placeholder={`I would like to schedule a private viewing for Apartment ${selectedApartment.code} on ${floorLabel}.`}
                  className="mt-2 w-full border border-charcoal/25 bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-champagne focus:bg-white focus:outline-none disabled:opacity-60"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-rose-600">{fieldErrors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 border border-charcoal bg-charcoal px-6 py-4 text-xs font-semibold tracking-[0.22em] text-ivory uppercase transition-colors hover:bg-forest disabled:cursor-not-allowed disabled:opacity-65"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin text-champagne" />
                    Dispatching Request...
                  </>
                ) : (
                  <>
                    <Calendar className="h-4 w-4 text-champagne" />
                    Submit Viewing Request
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
