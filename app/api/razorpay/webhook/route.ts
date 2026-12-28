import { signedBy } from "@/lib/razorpay";
import { finishDonation, refundDonation } from "@/lib/store";

/** Razorpay calls this itself, so a donation is recorded even if the donor closes the browser. */
export async function POST(request: Request) {
  const body = await request.text();
  if (!signedBy(process.env.RAZORPAY_WEBHOOK_SECRET, body, request.headers.get("x-razorpay-signature"))) return new Response("bad signature", { status: 400 });
  try {
    const event = JSON.parse(body);
    const payment = event.payload?.payment?.entity;
    if (event.event === "payment.captured" && payment?.currency === "INR" && payment.order_id) {
      await finishDonation({ order_id: payment.order_id, payment_id: payment.id, amount: String(payment.amount / 100), method: payment.method });
    }
    if (event.event === "refund.processed" && payment) await refundDonation({ payment_id: payment.id });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Webhook not saved:", error instanceof Error ? error.message : "unknown");
    return new Response("try again", { status: 500 }); // Razorpay sends it again later
  }
}
