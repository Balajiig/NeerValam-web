import { randomUUID } from "node:crypto";
import { payMode } from "@/lib/config";
import { createOrder } from "@/lib/razorpay";
import { startDonation } from "@/lib/store";
import { fail, readDonation, readForm, TRY_AGAIN } from "@/lib/submit";

/** Step 1 of a donation: check the form, create the order, save it as "started". No money has moved yet. */
export async function POST(request: Request) {
  if (payMode === "off") return fail("Online donations are not open yet.", 503);
  const data = await readForm(request);
  if (data instanceof Response) return data;
  const entry = readDonation(data);
  if (typeof entry === "string") return fail(entry);
  try {
    const token = randomUUID();
    const amount = Number(entry.amount);
    const orderId = payMode === "demo" ? `demo_${token}` : (await createOrder(amount, token)).id;
    await startDonation({ ...entry, token, order_id: orderId });
    return Response.json({ ok: true, token, orderId, amount, demo: payMode === "demo", key: payMode === "demo" ? "" : process.env.RAZORPAY_KEY_ID });
  } catch (error) {
    console.error("Order not created:", error instanceof Error ? error.message : "unknown");
    return fail(TRY_AGAIN, 502);
  }
}
