"use client";

import { donorTypes, purposes, site } from "@/lib/content";
import { AmountChips, useChoices } from "./Choices";
import { useForm } from "./useForm";

export default function PledgeForm() {
  const { amount, setAmount } = useChoices();
  const form = useForm("/api/pledge", "Thank you. Your pledge has reached us, and we will send payment details.", () => setAmount("2000"));

  return (
    <section className="band fu" id="fund">
      <div className="in two">
        <div>
          <h2>Pledge to a water body</h2>
          <p className="lead">Your pledge tells us which work we can plan. We will contact you with payment details.</p>
          <ul className="tick">
            <li>No money is taken on this page</li>
            <li>You choose what it pays for</li>
            <li>You can change your mind before paying</li>
          </ul>
        </div>
        <form onSubmit={form.submit} noValidate>
          <fieldset className="w">
            <legend>Pledge amount</legend>
            <AmountChips name="amount" other />
          </fieldset>
          {amount === "Other" && (
            <label className="w">
              Amount in rupees
              <input name="other_amount" type="number" inputMode="numeric" min={100} step={1} required />
            </label>
          )}
          <label>
            Use it for
            <select name="purpose">
              {purposes.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
          <label>
            I am giving as
            <select name="donor_type">
              {donorTypes.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </label>
          <label>
            Full name
            <input name="name" autoComplete="name" required maxLength={100} />
          </label>
          <label>
            Mobile number
            <input name="mobile" type="tel" autoComplete="tel" required pattern="[+0-9 \-]{10,16}" maxLength={16} />
          </label>
          <label className="w">
            Email
            <input name="email" type="email" autoComplete="email" required maxLength={120} />
          </label>
          <label className="w chk">
            <input type="checkbox" name="consent" required />
            <span>I am 18 or older, and I agree that Neer Valam Foundation may store these details and contact me about this pledge.</span>
          </label>
          <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="w row2" style={{ justifyContent: "flex-start" }}>
            <button className="btn" disabled={form.sending}>
              Send my pledge
            </button>
            {site.paymentUrl.startsWith("https://") && (
              <a className="btn alt" href={site.paymentUrl}>
                Pay online now
              </a>
            )}
          </div>
          <p className={form.className} role="status">
            {form.message}
          </p>
        </form>
      </div>
    </section>
  );
}
