"use client";

import { useState } from "react";

type State = { kind: "idle" | "sending" | "error" | "done"; message: string };

export type Reply = { ok: boolean; message?: string; next?: string };

/** Checks a form in the browser, sends it to our own server route and reports what happened. */
export function useForm(path: string, thanks: string, onDone?: (reply: Reply) => void, keep = false) {
  const [state, setState] = useState<State>({ kind: "idle", message: "" });

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const bad = [...form.elements].find(
      (el): el is HTMLInputElement => "checkValidity" in el && !(el as HTMLInputElement).checkValidity(),
    );
    if (bad) {
      const label = bad.type === "checkbox" ? "the tick boxes" : bad.closest("label")?.firstChild?.textContent?.trim().toLowerCase();
      setState({ kind: "error", message: `Please ${bad.validity.valueMissing ? "complete" : "check"} ${label}.` });
      bad.focus();
      return;
    }
    setState({ kind: "sending", message: "Sending…" });
    try {
      const res = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const reply: Reply = await res.json();
      if (!reply.ok) return setState({ kind: "error", message: reply.message ?? "Please check the form." });
      if (!reply.next && !keep) form.reset();
      onDone?.(reply);
      setState({ kind: thanks || reply.message ? "done" : "idle", message: reply.message ?? thanks });
    } catch {
      setState({ kind: "error", message: "We could not send this. Your details are still here, so please try again in a minute." });
    }
  }

  const className = `msg w ${state.kind === "error" ? "bad" : state.kind === "done" ? "done" : ""}`;
  return { submit, message: state.message, className, sending: state.kind === "sending" };
}
