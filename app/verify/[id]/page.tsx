import type { Metadata } from "next";
import Shell from "@/components/Shell";
import { checkMember } from "@/lib/store";

export const metadata: Metadata = { title: "Check a member card", robots: { index: false } };

/** Opened by scanning a card. Shows no personal details, because IDs can be guessed. */
export default async function VerifyPage({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id.toUpperCase();
  const member = await checkMember(id);
  return (
    <Shell>
      <h1>{member ? "This card is valid" : "We do not recognise this card"}</h1>
      <p className="lead">
        {member
          ? `${id} is an active member of Neer Valam Foundation since ${new Date(member.joined).getFullYear()}. Check that the person’s name matches a photo ID. Membership does not allow anyone to collect cash for us.`
          : "It may be mistyped or no longer active. Please do not give money on the strength of this card."}
      </p>
    </Shell>
  );
}
