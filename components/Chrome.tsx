import Image from "next/image";
import { nav, site } from "@/lib/content";

// The parts around the page: header, footer and the phone button bar.
export const Logo = () => (
  <a className="home" href="/">
    <Image src="/logo.png" alt={site.name} width={945} height={372} preload />
  </a>
);

export function Header({ pay }: { pay: boolean }) {
  return (
    <header>
      <div className="in">
        <Logo />
        <nav className="pill">
          {nav.map((n) => (
            <a key={n.href} className="nl" href={n.href}>
              {n.label}
            </a>
          ))}
          <a className="nl j" href="#join">
            Join
          </a>
          <a className="btn" href="#fund">
            {pay ? "Donate" : "Pledge"}
          </a>
        </nav>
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
        {[...nav, { label: "Join", href: "#join" }, { label: "Give", href: "#fund" }].map((n) => (
          <a key={n.href} href={n.href}>
            {n.label}
          </a>
        ))}
        {contact && <span className="contact">{contact}</span>}
      </div>
    </footer>
  );
}

export function PhoneBar({ pay }: { pay: boolean }) {
  return (
    <div className="bar">
      <a className="btn alt" href="#join">
        Join us
      </a>
      <a className="btn" href="#fund">
        {pay ? "Donate" : "Pledge"}
      </a>
    </div>
  );
}
