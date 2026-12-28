import "server-only";
import { randomUUID } from "node:crypto";
import { storeMode, taxOpen } from "./config";
import { amounts, donorTypes, purposes, roles, rolesWithWaterBody, states } from "./content";
import { addMember, addPledge } from "./store";

type Data = Record<string, unknown>;
type Entry = Record<string, string>;

const text = (data: Data, key: string, max: number) => (typeof data[key] === "string" ? (data[key] as string).trim().slice(0, max) : "");
const isPhone = (v: string) => /^[+0-9 -]{10,16}$/.test(v) && v.replace(/\D/g, "").length >= 10;
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/** `field` is the input the message belongs to, so the form can show it there. */
export const fail = (message: string, status = 400, field?: string) => Response.json({ ok: false, message, field }, { status });
export const TRY_AGAIN = "We could not send this. Your details are still here, so please try again in a minute.";

/** Reads a form, stops spam robots and checks consent. Gives the data, or the answer to send back. */
export async function readForm(request: Request): Promise<Data | Response> {
  let data: Data;
  try {
    data = await request.json();
    if (!data || typeof data !== "object") throw new Error("not an object");
  } catch {
    return fail("We could not read the form.");
  }
  if (data.website) return Response.json({ ok: true }); // spam trap, quietly ignored
  if (data.consent !== "on") return fail("Please tick the consent box.");
  if (storeMode === "off") return fail("This form is not connected yet, so nothing was sent.", 503);
  return data;
}

function readPerson(data: Data) {
  return { name: text(data, "name", 100), mobile: text(data, "mobile", 16), email: text(data, "email", 120) };
}

function readMember(data: Data): Entry | Response {
  const wrong = (field: string, message: string) => fail(message, 400, field);
  const e = { ...readPerson(data), role: text(data, "role", 80), state: text(data, "state", 60), district: text(data, "district", 80), water_body: text(data, "water_body", 200), note: text(data, "note", 1000) };
  if (!e.name) return wrong("name", "Please enter your full name.");
  if (!isPhone(e.mobile)) return wrong("mobile", "Please check this number. It needs at least 10 digits.");
  if (e.email && !isEmail(e.email)) return wrong("email", "Please check this email address, or leave it empty.");
  if (!states.includes(e.state)) return wrong("state", "Please choose your state or union territory.");
  if (!e.district) return wrong("district", "Please enter your district.");
  if (!(roles as readonly string[]).includes(e.role)) return wrong("role", "Please choose how you want to help.");
  if (!rolesWithWaterBody.includes(e.role)) e.water_body = "";
  else if (!e.water_body) return wrong("water_body", "Please give the name of the water body and its village.");
  return e;
}

function readGift(data: Data): Entry | string {
  const choice = text(data, "amount", 10);
  const amount = Number(choice === "Other" ? text(data, "other_amount", 12) : choice);
  const e = { ...readPerson(data), amount: String(amount), purpose: text(data, "purpose", 60), donor_type: text(data, "donor_type", 40) };
  if (!e.name) return "Please complete your name.";
  if (!isPhone(e.mobile)) return "Please check your mobile number.";
  if (!isEmail(e.email)) return "Please check your email address.";
  if ((choice !== "Other" && !amounts.includes(choice)) || !Number.isInteger(amount) || amount < 100 || amount > 500_000) return "Please check the amount. It can be from ₹100 to ₹5,00,000.";
  if (!purposes.includes(e.purpose) || !donorTypes.includes(e.donor_type)) return "Please check your choices.";
  return e;
}

export function readDonation(data: Data): Entry | string {
  const gift = readGift(data);
  if (typeof gift === "string") return gift;
  const wantsTax = data.wants_tax === "on" && taxOpen();
  const e = { ...gift, address: text(data, "address", 300), wants_tax: wantsTax ? "yes" : "", pan: wantsTax ? text(data, "pan", 10).toUpperCase() : "" };
  if (data.indian !== "on") return "Please confirm that you are giving from India as an Indian citizen or organisation.";
  if (e.address.length < 10) return "Please complete your address. It is printed on the receipt.";
  if (wantsTax && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(e.pan)) return "Please check your PAN. It looks like ABCDE1234F.";
  return e;
}

export async function join(request: Request) {
  const data = await readForm(request);
  if (data instanceof Response) return data;
  const entry = readMember(data);
  if (entry instanceof Response) return entry;
  try {
    const token = randomUUID();
    const reply = await addMember({ ...entry, token });
    // Never opens the existing card: anyone could type someone else's number.
    if (reply.duplicate) return fail(`This mobile number is already registered.${storeMode === "google" ? " If you gave an email address when you joined, check it for your card link." : ""}`, 409, "mobile");
    return Response.json({ ok: true, next: `/member/${token}` });
  } catch (error) {
    console.error("Member not saved:", error instanceof Error ? error.message : "unknown");
    return fail(TRY_AGAIN, 502);
  }
}

export async function pledge(request: Request) {
  const data = await readForm(request);
  if (data instanceof Response) return data;
  const entry = readGift(data);
  if (typeof entry === "string") return fail(entry);
  try {
    await addPledge(entry);
    return Response.json({ ok: true });
  } catch (error) {
    console.error("Pledge not saved:", error instanceof Error ? error.message : "unknown");
    return fail(TRY_AGAIN, 502);
  }
}
