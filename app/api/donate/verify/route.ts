import { payMode } from "@/lib/config";
import { getPayment, signedBy } from "@/lib/razorpay";
import { finishDonation, getDonation } from "@/lib/store";
import { fail } from "@/lib/submit";

/**
 * Step 2 of a donation: the browser says it paid. We never take its word for it. We check Razorpay's
 * signature, then ask Razorpay itself. If this step is missed, the webhook completes the donation.
 */
export async function POST(request: Request) {
  try {
    const { token, paymentId, signature } = await request.json();
    const donation = await getDonation(String(token));
    if (!donation) return fail("We could not find this donation.", 404);
    if (donation.status !== "started") return Response.json({ ok: true });

    if (payMode === "demo") {
      await finishDonation({ order_id: donation.order_id, payment_id: `demo_${Date.now()}`, amount: donation.amount, method: "demo" });
      return Response.json({ ok: true });
    }
    if (!signedBy(process.env.RAZORPAY_KEY_SECRET, `${donation.order_id}|${paymentId}`, signature)) return fail("This payment could not be confirmed.");
    const payment = await getPayment(paymentId);
    if (payment.status !== "captured" || payment.currency !== "INR" || payment.order_id !== donation.order_id) return Response.json({ ok: true, pending: true });
    await finishDonation({ order_id: payment.order_id, payment_id: payment.id, amount: String(payment.amount / 100), method: payment.method });
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Payment check failed:", error instanceof Error ? error.message : "unknown");
    return fail("We are still confirming your payment.", 502);
  }
}
