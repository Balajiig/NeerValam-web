import { ChoicesProvider } from "@/components/Choices";
import { Footer, Header, PhoneBar } from "@/components/Chrome";
import JoinForm from "@/components/JoinForm";
import PledgeForm from "@/components/PledgeForm";
import { Faq, Hero, Method, Mission, Plan, Trust, Voice, WaysIn, WhyPond } from "@/components/Sections";

export default function Home() {
  return (
    <ChoicesProvider>
      <Header />
      <main id="top">
        <Hero />
        <Mission />
        <WhyPond />
        <Method />
        <WaysIn />
        <Voice />
        <Plan />
        <Trust />
        <JoinForm />
        <PledgeForm />
        <Faq />
      </main>
      <Footer />
      <PhoneBar />
    </ChoicesProvider>
  );
}
