import Image from "next/image";
import { payMode } from "@/lib/config";
import { nav, site } from "@/lib/content";
import PhoneMenu from "./PhoneMenu";

// The parts around every page: header, footer and the phone button bar.
const give = { label: payMode === "off" ? "Pledge" : "Donate", href: "/donate" };

const Logo = () => (
  <a className="home" href="/">
    <Image src="/logo.png" alt={site.name} width={945} height={372} preload />
  </a>
);

export function Header() {
  return (
    <header>
      <div className="in">
        <Logo />
        <nav className="pill" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} className="nl" href={n.href}>
              {n.label}
            </a>
          ))}
          <a className="btn" href={give.href}>
            {give.label}
          </a>
        </nav>
        <PhoneMenu links={nav} give={give} />
      </div>
    </header>
  );
}

export function Footer() {
  const contact = [site.registration, site.address, site.phone, site.email].filter(Boolean).join(" · ");
  return (
    <footer>
      <div className="in">
        <Logo />
        {[...nav, give].map((n) => (
          <a key={n.href} href={n.href}>
            {n.label}
          </a>
        ))}
        {contact && <span className="contact">{contact}</span>}
      </div>
    </footer>
  );
}

/** Not used on /membership and /donate, where the form is already open. */
export function PhoneBar() {
  return (
    <div className="bar">
      <a className="btn alt" href="/membership">
        Join
      </a>
      <a className="btn" href={give.href}>
        {give.label}
      </a>
    </div>
  );
}
