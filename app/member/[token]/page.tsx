import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import QRCode from "qrcode";
import { DownloadCard } from "@/components/CardActions";
import Shell from "@/components/Shell";
import { payMode, siteUrl } from "@/lib/config";
import { longDate } from "@/lib/format";
import { getMember } from "@/lib/store";

export const metadata: Metadata = { title: "Your member card", robots: { index: false }, referrer: "no-referrer" };

export default async function MemberPage({ params }: { params: Promise<{ token: string }> }) {
  const member = await getMember((await params).token);
  if (!member || member.status !== "active") notFound();
  const qr = await QRCode.toDataURL(`${siteUrl}/verify/${member.member_id}`, { margin: 0, width: 300 });
  const share = `I have joined Neer Valam Foundation to help bring India's ponds and lakes back. Join me: ${siteUrl}`;

  return (
    <Shell>
      <h1>Welcome, {member.name}</h1>
      <p className="lead">You are now a member. This is your ID card.</p>
      <div className="mcard id" id="card">
        <Image src="/logo.png" alt="Neer Valam Foundation" width={945} height={372} preload unoptimized />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="qr" src={qr} alt="Code to check this card" />
        <b>{member.name}</b>
        <span>{member.role}</span>
        <dl>
          <div><dt>Member ID</dt><dd>{member.member_id}</dd></div>
          <div><dt>District</dt><dd>{member.district}</dd></div>
          <div><dt>Joined</dt><dd>{longDate(member.joined)}</dd></div>
        </dl>
      </div>
      <div className="row2 left">
        <DownloadCard id={member.member_id} />
        <a className="btn alt" href={`https://wa.me/?text=${encodeURIComponent(share)}`}>Invite a friend on WhatsApp</a>
      </div>
      <p className="cap">Save this page’s address. It is private to you and opens your card again. Scanning the code shows only that the card is valid.</p>
      <h2 className="next">What happens next</h2>
      <ol className="then">
        <li><b>We contact you</b> about work in {member.district}.</li>
        <li><b>You join a survey or site day</b> near you.</li>
        <li><b>You see the result</b> when the water body is measured.</li>
      </ol>
      <p><a href="/donate">{payMode === "off" ? "Pledge to a water body" : "Give to a water body"}</a></p>
    </Shell>
  );
}
