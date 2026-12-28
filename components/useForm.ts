"use client";

import { useState } from "react";

type State = { kind: "idle" | "sending" | "error" | "done"; message: string; errors: Record<string, string> };
type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export type Reply = { ok: boolean; message?: string; next?: string; field?: string };
/** What to say beside each field: [when it is empty, when it looks wrong]. */
export type Hints = Record<string, [missing: string, wrong?: string]>;

const OFFLINE = "We could not send this. Your details are still here, so please try again in a minute.";

/**
 * Checks a form in the browser, sends it to our own server route and reports what happened.
 * With hints, every problem is shown beside its own field. Without them, one message sits under the button.
 */
export function useForm(path: string, thanks: string, onDone?: (reply: Reply) => void, keep = false, hints?: Hints) {
  const [state, setState] = useState<State>({ kind: "idle", message: "", errors: {} });
  const say = (kind: State["kind"], message = "", errors: State["errors"] = {}) => setState({ kind, message, errors });

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const find = (name: string) => [...form.elements].find((el) => (el as Field).name === name) as Field | undefined;
    // Waits a moment so a screen reader finds the error text already in place.
    const show = (message: string, errors: State["errors"], first?: Field) => {
      say("error", message, errors);
      setTimeout(() => first?.focus());
    };

    const errors: State["errors"] = {};
    let first: Field | undefined;
    let summary = "";
    for (const el of form.elements as unknown as Iterable<Field>) {
      if (!el.name || errors[el.name] || !("checkValidity" in el)) continue;
      const missing = el.validity.valueMissing || (el.required && !el.value.trim());
      if (!missing && el.checkValidity()) continue;
      const label = el.type === "checkbox" ? "the tick boxes" : el.closest("label")?.firstChild?.textContent?.trim().toLowerCase();
      const plain = `Please ${missing ? "complete" : "check"} ${label}.`;
      const [empty, wrong] = hints?.[el.name] ?? [plain];
      errors[el.name] = missing ? empty : (wrong ?? empty);
      first ??= el;
      summary ||= plain;
    }
    if (first) return show(hints ? "" : summary, errors, first);

    say("sending", "Sending…");
    try {
      const res = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const reply: Reply = await res.json();
      if (!reply.ok) {
        const message = reply.message ?? "Please check the form.";
        const field = hints && reply.field ? find(reply.field) : undefined;
        return field ? show("", { [field.name]: message }, field) : show(message, {});
      }
      onDone?.(reply);
      if (reply.next) return say("sending", thanks); // stays busy while the next page opens
      if (!keep) form.reset();
      say(thanks || reply.message ? "done" : "idle", reply.message ?? thanks);
    } catch {
      say("error", OFFLINE);
    }
  }

  /** Give this to the form's onChange: an error goes away once its field is changed. */
  function changed(event: React.FormEvent<HTMLFormElement>) {
    const { name } = event.target as unknown as Field;
    if (state.errors[name]) setState((s) => ({ ...s, errors: { ...s.errors, [name]: "" } }));
  }

  const className = `msg w ${state.kind === "error" ? "bad" : state.kind === "done" ? "done" : ""}`;
  return { submit, changed, errors: state.errors, message: state.message, className, sending: state.kind === "sending" };
}
