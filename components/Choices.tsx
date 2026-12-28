"use client";

import { createContext, useContext, useState } from "react";
import { amounts, inr } from "@/lib/content";

// Remembers the role and amount a visitor picks higher up the page, so the forms open ready.
type Choices = { role: string; setRole: (v: string) => void; amount: string; setAmount: (v: string) => void };
const Context = createContext<Choices | null>(null);

export function ChoicesProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState("");
  const [amount, setAmount] = useState("2000");
  return <Context.Provider value={{ role, setRole, amount, setAmount }}>{children}</Context.Provider>;
}

export function useChoices() {
  const value = useContext(Context);
  if (!value) throw new Error("useChoices must be used inside ChoicesProvider");
  return value;
}

/** A link to the member form that also picks the role. */
export function RoleLink({ role, className, children }: { role?: string; className?: string; children: React.ReactNode }) {
  const { setRole } = useChoices();
  return (
    <a href={role ? "#join" : "#fund"} className={className} onClick={() => role && setRole(role)}>
      {children}
    </a>
  );
}

export function AmountChips({ name, other = false }: { name: string; other?: boolean }) {
  const { amount, setAmount } = useChoices();
  return (
    <div className="chips" role="radiogroup" aria-label="Pledge amount">
      {[...amounts, ...(other ? ["Other"] : [])].map((a) => (
        <label key={a}>
          <input type="radio" name={name} value={a} checked={amount === a} onChange={() => setAmount(a)} />
          <span>{a === "Other" ? a : `₹${inr(a)}`}</span>
        </label>
      ))}
    </div>
  );
}
