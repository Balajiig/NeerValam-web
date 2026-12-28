import { Footer, Header, PhoneBar } from "@/components/Chrome";
import OldLinks from "@/components/OldLinks";
import { Faq, Hero, Method, Mission, Plan, Trust, Voice, WaysIn, WhyPond } from "@/components/Sections";
import { payMode } from "@/lib/config";

export default function Home() {
  const pay = payMode !== "off";
  return (
    <>
      <OldLinks />
      <Header />
      <main>
        <Hero pay={pay} />
        <Mission pay={pay} />
        <WhyPond />
        <Method />
        <WaysIn />
        <Voice />
        <Plan />
        <Trust />
        <Faq pay={pay} />
      </main>
      <Footer />
      <PhoneBar />
    </>
  );
}
