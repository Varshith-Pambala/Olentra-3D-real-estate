import type { BookingApiResponse, BookingPayload } from "@/types";

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
).replace(/\/+$/, "");

export async function submitBooking(
  payload: BookingPayload
): Promise<BookingApiResponse> {
  const response = await fetch(`${API_BASE_URL}/api/bookings`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  let data: BookingApiResponse;
  try {
    data = (await response.json()) as BookingApiResponse;
  } catch {
    throw new Error("Unexpected response from booking server.");
  }

  if (!response.ok || !data.success) {
    const err = new Error(
      data.message || "Unable to complete your viewing request."
    ) as Error & { fieldErrors?: Record<string, string>; status?: number };
    err.fieldErrors = data.errors;
    err.status = response.status;
    throw err;
  }

  return data;
}
