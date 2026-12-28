import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";

type Payment = { id: string; order_id: string; amount: number; currency: string; status: string; method: string };

async function api<T>(path: string, body?: object): Promise<T> {
  const auth = Buffer.from(`${process.env.RAZORPAY_KEY_ID}:${process.env.RAZORPAY_KEY_SECRET}`).toString("base64");
  const res = await fetch(`https://api.razorpay.com/v1/${path}`, {
    method: body ? "POST" : "GET",
    headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(20_000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Razorpay answered ${res.status}`);
  return res.json();
}

/** Razorpay counts in paise, so rupees are multiplied by 100. */
export const createOrder = (rupees: number, receipt: string) =>
  api<{ id: string }>("orders", { amount: rupees * 100, currency: "INR", receipt });
export const getPayment = (id: string) => api<Payment>(`payments/${encodeURIComponent(id)}`);

/** True only if Razorpay made this signature with the secret we share. */
export function signedBy(secret: string | undefined, text: string, signature: string | null | undefined) {
  if (!secret || !signature) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(text).digest("hex"));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given);
}
