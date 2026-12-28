import { ChoicesProvider } from "@/components/Choices";
import { Footer, Header, PhoneBar } from "@/components/Chrome";
import DonateForm from "@/components/DonateForm";
import JoinForm from "@/components/JoinForm";
import PledgeForm from "@/components/PledgeForm";
import { Faq, Hero, Method, Mission, Plan, Trust, Voice, WaysIn, WhyPond } from "@/components/Sections";
import { payMode, taxOpen } from "@/lib/config";

export const revalidate = 3600; // so the tax option closes on time when an approval ends

export default function Home() {
  const pay = payMode !== "off";
  return (
    <ChoicesProvider>
      <Header pay={pay} />
      <main id="top">
        <Hero pay={pay} />
        <Mission pay={pay} />
        <WhyPond />
        <Method />
        <WaysIn />
        <Voice />
        <Plan />
        <Trust />
        <JoinForm />
        {pay ? <DonateForm tax={taxOpen()} /> : <PledgeForm />}
        <Faq pay={pay} />
      </main>
      <Footer />
      <PhoneBar pay={pay} />
    </ChoicesProvider>
  );
}
