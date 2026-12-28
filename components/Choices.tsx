"use client";

import { createContext, useContext, useState } from "react";
import { amounts, inr } from "@/lib/content";

// Holds the chosen role and amount. A link can choose them first, so the form opens ready.
type Choices = { role: string; setRole: (v: string) => void; amount: string; setAmount: (v: string) => void };
const Context = createContext<Choices | null>(null);

type Start = { role?: string; amount?: string; children: React.ReactNode };
export function ChoicesProvider({ role: firstRole = "", amount: firstAmount = "2000", children }: Start) {
  const [role, setRole] = useState(firstRole);
  const [amount, setAmount] = useState(firstAmount);
  return <Context.Provider value={{ role, setRole, amount, setAmount }}>{children}</Context.Provider>;
}

export function useChoices() {
  const value = useContext(Context);
  if (!value) throw new Error("useChoices must be used inside ChoicesProvider");
  return value;
}

export function AmountChips({ name, other = false }: { name: string; other?: boolean }) {
  const { amount, setAmount } = useChoices();
  return (
    <div className="chips" role="radiogroup" aria-label="Amount">
      {[...amounts, ...(other ? ["Other"] : [])].map((a) => (
        <label key={a}>
          <input type="radio" name={name} value={a} checked={amount === a} onChange={() => setAmount(a)} />
          <span>{a === "Other" ? a : `₹${inr(a)}`}</span>
        </label>
      ))}
    </div>
  );
}
