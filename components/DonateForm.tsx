"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { donorTypes, inr, purposes, site } from "@/lib/content";
import { AmountChips, useChoices } from "./Choices";
import { type Reply, useForm } from "./useForm";

type Order = Reply & { token: string; orderId: string; amount: number; demo: boolean; key: string };
type Paid = { razorpay_payment_id: string; razorpay_signature: string };
declare global {
  interface Window {
    Razorpay?: new (options: object) => { open: () => void };
  }
}

function loadCheckout() {
  if (window.Razorpay) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Checkout did not load"));
    document.body.append(script);
  });
}

export default function DonateForm({ tax }: { tax: boolean }) {
  const { amount } = useChoices();
  const router = useRouter();
  const [wantsTax, setWantsTax] = useState(false);
  const [demo, setDemo] = useState<Order | null>(null);
  const [note, setNote] = useState("");

  // The receipt page shows the true state, so we go there whether or not this check gets through.
  async function finish(token: string, paid?: Paid) {
    setNote("Confirming your payment…");
    await fetch("/api/donate/verify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, paymentId: paid?.razorpay_payment_id, signature: paid?.razorpay_signature }),
    }).catch(() => undefined);
    router.push(`/receipt/${token}`);
  }

  const form = useForm("/api/donate/order", "", async (reply) => {
    const order = reply as Order;
    if (!order.token) return;
    setNote("");
    if (order.demo) return setDemo(order);
    try {
      await loadCheckout();
      new window.Razorpay!({
        key: order.key,
        order_id: order.orderId,
        amount: order.amount * 100,
        currency: "INR",
        name: site.name,
        description: "Donation",
        handler: (paid: Paid) => finish(order.token, paid),
        modal: { ondismiss: () => setNote("Payment not completed. If money has left your account, wait a few minutes and check your email for the receipt before trying again.") },
      }).open();
    } catch {
      setNote("The payment window did not open. Please check your connection and try again.");
    }
  }, true);

  return (
    <section className="band fu" id="fund">
      <div className="in two">
        <div>
          <h2>Give to a water body</h2>
          <p className="lead">Your receipt opens as soon as your payment is confirmed.</p>
          <ul className="tick">
            <li>Pay by UPI, card or net banking</li>
            <li>Get a numbered receipt by email</li>
            <li>{tax ? "Ask for a tax certificate with your PAN" : "Tax certificates are not available yet"}</li>
          </ul>
        </div>
        {demo ? (
          <div className="panel">
            <h3>Demo payment</h3>
            <p>This stands in for the Razorpay window. No money moves.</p>
            <p className="big">₹{inr(demo.amount)}</p>
            <div className="row2 left">
              <button className="btn" onClick={() => finish(demo.token)}>
                Pretend to pay
              </button>
              <button className="btn alt" onClick={() => { setDemo(null); setNote("Payment not completed. Nothing was charged."); }}>
                Cancel
              </button>
            </div>
            <p className="msg" role="status">{note}</p>
          </div>
        ) : (
          <form onSubmit={form.submit} noValidate>
            <fieldset className="w">
              <legend>Amount</legend>
              <AmountChips name="amount" other />
            </fieldset>
            {amount === "Other" && (
              <label className="w">
                Amount in rupees
                <input name="other_amount" type="number" inputMode="numeric" min={100} max={500000} step={1} required />
              </label>
            )}
            <label>
              Use it for
              <select name="purpose">{purposes.map((p) => <option key={p}>{p}</option>)}</select>
            </label>
            <label>
              I am giving as
              <select name="donor_type">{donorTypes.map((d) => <option key={d}>{d}</option>)}</select>
            </label>
            <label>
              Full name for the receipt
              <input name="name" autoComplete="name" required maxLength={100} />
            </label>
            <label>
              Mobile number
              <input name="mobile" type="tel" autoComplete="tel" required pattern="[+0-9 \-]{10,16}" maxLength={16} />
            </label>
            <label className="w">
              Email for the receipt
              <input name="email" type="email" autoComplete="email" required maxLength={120} />
            </label>
            <label className="w">
              Address with PIN code
              <textarea name="address" autoComplete="street-address" rows={2} required minLength={10} maxLength={300} />
            </label>
            {tax && (
              <label className="w chk">
                <input type="checkbox" name="wants_tax" checked={wantsTax} onChange={(e) => setWantsTax(e.target.checked)} />
                <span>I want a tax certificate. It helps only if I file under the old tax regime.</span>
              </label>
            )}
            {tax && wantsTax && (
              <label className="w">
                PAN of the donor
                <input name="pan" required maxLength={10} pattern="[A-Za-z]{5}[0-9]{4}[A-Za-z]" autoCapitalize="characters" autoComplete="off" style={{ textTransform: "uppercase" }} />
              </label>
            )}
            <label className="w chk">
              <input type="checkbox" name="indian" required />
              <span>I am an Indian citizen, or giving for an Indian organisation, and I am paying from an Indian bank account.</span>
            </label>
            <label className="w chk">
              <input type="checkbox" name="consent" required />
              <span>I am 18 or older, and I agree that Neer Valam Foundation may store these details to process this donation, send my receipt and meet its legal duties.</span>
            </label>
            <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="w">
              <button className="btn" disabled={form.sending}>Continue to payment</button>
            </div>
            <p className={form.className} role="status">{form.message || note}</p>
          </form>
        )}
      </div>
    </section>
  );
}
