import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PrintButton } from "@/components/CardActions";
import Refresh from "@/components/Refresh";
import Shell from "@/components/Shell";
import { inr, legal, site } from "@/lib/content";
import { longDate, maskPan, rupeesInWords, taxYear } from "@/lib/format";
import { getDonation } from "@/lib/store";

export const metadata: Metadata = { title: "Your donation receipt", robots: { index: false }, referrer: "no-referrer" };

const methods: Record<string, string> = { upi: "UPI", card: "Card", netbanking: "Net banking", wallet: "Wallet", demo: "Demo" };

export default async function ReceiptPage({ params }: { params: Promise<{ token: string }> }) {
  const d = await getDonation((await params).token);
  if (!d) notFound();

  if (d.status === "started")
    return (
      <Shell>
        <Refresh />
        <h1>Confirming your payment</h1>
        <p className="lead">This page updates by itself, usually within a minute. If you paid, please don’t pay again. We will also email your receipt.</p>
        <p>If you did not finish paying, nothing was charged. <a href="/donate">Go back to the form</a>.</p>
      </Shell>
    );
  if (d.status === "refunded")
    return (
      <Shell>
        <h1>This donation was refunded</h1>
        <p className="lead">Receipt {d.receipt_no} is no longer valid and cannot be used for tax.</p>
      </Shell>
    );

  const test = d.test === "yes";
  const year = taxYear(d.paid_at);
  const sample = (value: string) => value || (test ? "Sample only" : "");
  const rows: [string, string][] = [
    ["Receipt number", d.receipt_no],
    ["Date", longDate(d.paid_at)],
    ["Received from", d.name],
    ["Address", d.address],
    ["PAN", maskPan(d.pan)],
    ["Given for", d.purpose],
    ["Paid by", methods[d.method] ?? d.method],
    ["Payment reference", d.payment_id],
  ];

  return (
    <Shell>
      <div className="noprint">
        <h1>Thank you, {d.name}</h1>
        <p className="lead">Your donation has been received. {d.method === "demo" ? "In demo mode no email is sent." : "We have also emailed you a link to this receipt."}</p>
        <div className="row2 left">
          <PrintButton />
          <a className="btn alt" href="/membership">Become a member</a>
        </div>
      </div>
      <article className="receipt">
        {test && <p className="stamp">TEST: not a valid receipt</p>}
        <div className="rhead">
          <Image src="/logo.png" alt={site.name} width={945} height={372} preload unoptimized />
          <h2>Donation receipt</h2>
        </div>
        <p className="amount">₹{inr(d.amount)}</p>
        <p>{rupeesInWords(Number(d.amount))}</p>
        <dl>
          {rows.filter(([, v]) => v).map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        {d.wants_tax === "yes" && (
          <section>
            <h3>For your income tax</h3>
            <p>
              Approval for donations under section 354 of the Income-tax Act, 2025 (earlier section 80G): <b>{sample(legal.taxApprovalNumber)}</b>
              {legal.taxApprovalFrom && `, valid ${longDate(legal.taxApprovalFrom)} to ${longDate(legal.taxApprovalTo)}`}.
            </p>
            <p>
              Keep this receipt, but it is not the tax certificate. We report your donation in Form 113 after 31 March {year.end}, then send you
              Form 114 by 31 May {year.end}. You need Form 114 to claim the section 133 deduction for tax year {year.label}. The deduction applies
              only under the old tax regime and within the limits in the Act.
            </p>
          </section>
        )}
        <footer>
          <p>
            <b>{legal.name}</b>
            {[legal.registrationNumber && `Registration ${legal.registrationNumber}`, legal.pan && `PAN ${legal.pan}`, legal.address].filter(Boolean).map((v) => ` · ${v}`)}
          </p>
          <p>Computer-generated receipt. No goods or services were given in return for this donation.</p>
        </footer>
      </article>
    </Shell>
  );
}
