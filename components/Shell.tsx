import { isTest, storeMode } from "@/lib/config";
import { Footer, Header, PhoneBar } from "./Chrome";

/** The plain frame around the member card, receipt and check pages. */
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <Header />
      {(isTest || storeMode === "demo") && <p className="demo">Test mode. No real money moves, and nothing here is a valid receipt.</p>}
      <main className="band">
        <div className="in slim">{children}</div>
      </main>
      <Footer />
      <PhoneBar />
    </div>
  );
}
