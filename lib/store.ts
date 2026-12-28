import "server-only";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { isTest, siteUrl, storeMode } from "./config";
import { taxYear } from "./format";

export type Member = { member_id: string; token: string; name: string; role: string; district: string; state: string; joined: string; status: string };
export type Donation = {
  token: string; order_id: string; payment_id: string; receipt_no: string; status: "started" | "paid" | "refunded";
  created: string; paid_at: string; amount: string; method: string; purpose: string; donor_type: string;
  name: string; email: string; address: string; pan: string; wants_tax: string; test: string;
};
type Row = Record<string, string>;
type Reply = { ok: boolean; duplicate?: boolean; row?: Row | null; error?: string };

/** Every read and write goes through here: to the Google Sheet, or to a local file in demo mode. */
async function call(action: string, data: Row): Promise<Reply> {
  if (storeMode === "off") throw new Error("not connected");
  if (storeMode === "demo") return demo(action, data);
  const res = await fetch(process.env.GOOGLE_SCRIPT_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: process.env.GOOGLE_SCRIPT_SECRET, site: siteUrl, action, data }),
    signal: AbortSignal.timeout(25_000),
    cache: "no-store",
  });
  const reply: Reply = await res.json();
  if (!reply.ok) throw new Error(`Google script: ${reply.error ?? "refused"}`);
  return reply;
}

export const addMember = (d: Row) => call("addMember", d);
export const addPledge = (d: Row) => call("addPledge", d);
export const startDonation = (d: Row) => call("startDonation", { ...d, test: isTest ? "yes" : "" });
/** Safe to call twice for one payment: the second call changes nothing. */
export const finishDonation = (d: { order_id: string; payment_id: string; amount: string; method: string }) => call("finishDonation", d);
export const refundDonation = (d: { payment_id: string }) => call("refundDonation", d);

const isToken = (t: string) => /^[0-9a-f-]{36}$/.test(t);
export const getMember = async (token: string) => (isToken(token) ? ((await call("getMember", { token })).row as Member | null) : null);
export const getDonation = async (token: string) => (isToken(token) ? ((await call("getDonation", { token })).row as Donation | null) : null);
export const checkMember = async (member_id: string) =>
  /^NV-\d{4}-\d{5}$/.test(member_id) ? ((await call("checkMember", { member_id })).row as { joined: string } | null) : null;

// ---- Demo mode: the same actions, saved to .data/demo.json on this computer ----
const file = ".data/demo.json";
function demo(action: string, d: Row): Reply {
  const db: { members: Row[]; donations: Row[]; pledges: Row[] } = existsSync(file)
    ? JSON.parse(readFileSync(file, "utf8"))
    : { members: [], donations: [], pledges: [] };
  const save = () => {
    mkdirSync(".data", { recursive: true });
    writeFileSync(file, JSON.stringify(db, null, 2));
  };
  const now = new Date().toISOString();
  const digits = (v: string) => v.replace(/\D/g, "").slice(-10);
  const number = (n: number) => String(n).padStart(5, "0");

  switch (action) {
    case "addMember": {
      if (db.members.some((m) => digits(m.mobile) === digits(d.mobile))) return { ok: true, duplicate: true };
      const row = { ...d, member_id: `NV-${now.slice(0, 4)}-${number(db.members.length + 1)}`, joined: now, status: "active" };
      db.members.push(row);
      save();
      return { ok: true, row };
    }
    case "addPledge":
      db.pledges.push({ ...d, received: now });
      save();
      return { ok: true };
    case "startDonation":
      db.donations.push({ ...d, status: "started", created: now, paid_at: "", payment_id: "", receipt_no: "", method: "" });
      save();
      return { ok: true };
    case "finishDonation": {
      const row = db.donations.find((x) => x.order_id === d.order_id);
      if (!row || Number(row.amount) !== Number(d.amount)) return { ok: true, row: null };
      if (row.status === "started") {
        const paid = db.donations.filter((x) => x.receipt_no).length + 1;
        Object.assign(row, { status: "paid", paid_at: now, payment_id: d.payment_id, method: d.method, receipt_no: `TEST/${taxYear(now).label}/${number(paid)}` });
        save();
      }
      return { ok: true, row };
    }
    case "refundDonation": {
      const row = db.donations.find((x) => x.payment_id === d.payment_id);
      if (row) row.status = "refunded";
      save();
      return { ok: true };
    }
    case "getMember":
      return { ok: true, row: db.members.find((m) => m.token === d.token) ?? null };
    case "checkMember":
      return { ok: true, row: db.members.find((m) => m.member_id === d.member_id && m.status === "active") ?? null };
    case "getDonation":
      return { ok: true, row: db.donations.find((x) => x.token === d.token) ?? null };
  }
  throw new Error("unknown action");
}
