import { isTest, storeMode } from "@/lib/config";
import { Logo } from "./Chrome";

/** The plain frame around the member card, receipt and check pages. */
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <header>
        <div className="in">
          <Logo />
          <a className="nl show" href="/">
            Back to website
          </a>
        </div>
      </header>
      {(isTest || storeMode === "demo") && <p className="demo">Test mode. No real money moves, and nothing here is a valid receipt.</p>}
      <main className="band">
        <div className="in slim">{children}</div>
      </main>
    </div>
  );
}
