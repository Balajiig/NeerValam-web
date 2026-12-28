import type { Metadata } from "next";
import { ChoicesProvider } from "@/components/Choices";
import { Footer, Header } from "@/components/Chrome";
import JoinForm from "@/components/JoinForm";
import OpensSoon from "@/components/OpensSoon";
import { storeMode } from "@/lib/config";
import { joinFaqs, joinSteps, opensSoon, roleFromLink, site } from "@/lib/content";

export const metadata: Metadata = {
  title: `Membership | ${site.name}`,
  description: "Join Neer Valam Foundation and get your own member ID card.",
};

export default async function MembershipPage({ searchParams }: PageProps<"/membership">) {
  const { role } = await searchParams;
  return (
    <>
      <Header />
      <main>
        {storeMode === "off" ? (
          <OpensSoon {...opensSoon.membership} />
        ) : (
          <>
            <ChoicesProvider role={roleFromLink(role)}>
              <JoinForm />
            </ChoicesProvider>
            <section className="band">
              <div className="in">
                <h2>What happens after you join</h2>
                <ol className="after">
                  {joinSteps.map((s) => (
                    <li key={s.title}>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
            <section className="band faq joinfaq">
              <div className="in">
                <h2>Before you join</h2>
                <div>
                  {joinFaqs.map((f, i) => (
                    <details key={f.q} open={i === 0}>
                      <summary>{f.q}</summary>
                      {f.a && <p>{f.a}</p>}
                      {f.blank && <p className="blank">To be confirmed: {f.blank}</p>}
                    </details>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
