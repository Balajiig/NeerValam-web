"use client";

import { useEffect, useRef, useState } from "react";

type Item = { label: string; href: string };

/** The menu button on phones and small tablets. Closes on Escape, on a tap outside, and after choosing a link. */
export default function PhoneMenu({ links, give }: { links: Item[]; give: Item }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onLeave = (e: Event) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onLeave);
    document.addEventListener("focusin", onLeave);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("focusin", onLeave);
    };
  }, [open]);

  return (
    <div className="menu" ref={box}>
      <button ref={button} type="button" aria-expanded={open} aria-controls="phone-menu" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={open ? "M5 5l14 14M19 5L5 19" : "M3 7h18M3 12h18M3 17h18"} />
        </svg>
        Menu
      </button>
      <nav id="phone-menu" aria-label="Menu" hidden={!open}>
        {links.map((n) => (
          <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
        <a className="btn" href={give.href}>
          {give.label}
        </a>
      </nav>
    </div>
  );
}
