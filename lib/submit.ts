import { amounts, donorTypes, purposes, roles, rolesWithWaterBody, states } from "./content";

type Entry = Record<string, string>;
type Result = { status: number; body: { ok: boolean; message?: string } };

const text = (data: Record<string, unknown>, key: string, max: number) =>
  typeof data[key] === "string" ? (data[key] as string).trim().slice(0, max) : "";
const isPhone = (v: string) => /^[+0-9 -]{10,16}$/.test(v) && v.replace(/\D/g, "").length >= 10;
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
const fail = (message: string, status = 400): Result => ({ status, body: { ok: false, message } });

function person(data: Record<string, unknown>) {
  return { name: text(data, "name", 100), mobile: text(data, "mobile", 16), email: text(data, "email", 120) };
}

function readMember(data: Record<string, unknown>): Entry | string {
  const e = { ...person(data), role: text(data, "role", 80), state: text(data, "state", 60), district: text(data, "district", 80), water_body: text(data, "water_body", 200), note: text(data, "note", 1000), consent: "yes" };
  if (!e.name || !e.district) return "Please complete your name and district.";
  if (!isPhone(e.mobile)) return "Please check your mobile number.";
  if (e.email && !isEmail(e.email)) return "Please check your email address.";
  if (!(roles as readonly string[]).includes(e.role) || !states.includes(e.state)) return "Please choose a role and a state.";
  if (rolesWithWaterBody.includes(e.role) && !e.water_body) return "Please name the water body and village.";
  return e;
}

function readPledge(data: Record<string, unknown>): Entry | string {
  const choice = text(data, "amount", 10);
  const amount = Number(choice === "Other" ? text(data, "other_amount", 12) : choice);
  const e = { ...person(data), amount: String(amount), purpose: text(data, "purpose", 60), donor_type: text(data, "donor_type", 40), consent: "yes" };
  if (!e.name) return "Please complete your name.";
  if (!isPhone(e.mobile)) return "Please check your mobile number.";
  if (!isEmail(e.email)) return "Please check your email address.";
  if ((choice !== "Other" && !amounts.includes(choice)) || !Number.isInteger(amount) || amount < 100) return "Please check the amount. The minimum is ₹100.";
  if (!purposes.includes(e.purpose) || !donorTypes.includes(e.donor_type)) return "Please check your choices.";
  return e;
}

/** Checks a form on the server, then saves it to the Google Sheet. */
export async function handle(request: Request, form: "Members" | "Pledges"): Promise<Response> {
  const result = await save(request, form);
  return Response.json(result.body, { status: result.status });
}

async function save(request: Request, form: "Members" | "Pledges"): Promise<Result> {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
    if (!data || typeof data !== "object") throw new Error("not an object");
  } catch {
    return fail("We could not read the form.");
  }
  if (data.website) return { status: 200, body: { ok: true } }; // spam trap, quietly ignored
  if (data.consent !== "on") return fail("Please tick the consent box.");

  const entry = form === "Members" ? readMember(data) : readPledge(data);
  if (typeof entry === "string") return fail(entry);

  const { GOOGLE_SCRIPT_URL: url, GOOGLE_SCRIPT_SECRET: secret } = process.env;
  if (!url || !secret) return fail("This form is not connected yet, so nothing was sent.", 503);

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ form, secret, ...entry }),
      signal: AbortSignal.timeout(25_000),
    });
    const reply = await res.json();
    if (!reply.ok) throw new Error("The Google script refused the entry");
    return { status: 200, body: { ok: true } };
  } catch (error) {
    console.error("Form not saved:", form, error instanceof Error ? error.message : error);
    return fail("We could not send this. Your details are still here, so please try again in a minute.", 502);
  }
}
