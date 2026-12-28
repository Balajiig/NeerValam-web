import type { Metadata } from "next";
import { ChoicesProvider } from "@/components/Choices";
import { Footer, Header } from "@/components/Chrome";
import JoinForm from "@/components/JoinForm";
import { roleFromLink, site } from "@/lib/content";

export const metadata: Metadata = {
  title: `Membership | ${site.name}`,
  description: "Join Neer Valam Foundation and get your member ID card straight away.",
};

export default async function MembershipPage({ searchParams }: PageProps<"/membership">) {
  const { role } = await searchParams;
  return (
    <>
      <Header />
      <main>
        <ChoicesProvider role={roleFromLink(role)}>
          <JoinForm />
        </ChoicesProvider>
      </main>
      <Footer />
    </>
  );
}
