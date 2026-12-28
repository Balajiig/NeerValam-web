import type { Metadata } from "next";
import { ChoicesProvider } from "@/components/Choices";
import { Footer, Header } from "@/components/Chrome";
import DonateForm from "@/components/DonateForm";
import PledgeForm from "@/components/PledgeForm";
import { payMode, taxOpen } from "@/lib/config";
import { amountFromLink, site } from "@/lib/content";

const pay = payMode !== "off";

export const metadata: Metadata = {
  title: `${pay ? "Donate" : "Pledge"} | ${site.name}`,
  description: "Help Neer Valam Foundation restore ponds, lakes, tanks and streams.",
};

/** Shows the pledge form until online payments are connected. */
export default async function DonatePage({ searchParams }: PageProps<"/donate">) {
  const { amount } = await searchParams;
  return (
    <>
      <Header />
      <main>
        <ChoicesProvider amount={amountFromLink(amount)}>{pay ? <DonateForm tax={taxOpen()} /> : <PledgeForm />}</ChoicesProvider>
      </main>
      <Footer />
    </>
  );
}
