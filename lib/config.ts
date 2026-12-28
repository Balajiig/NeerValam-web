import "server-only";
import { legal } from "./content";

const env = process.env;
const dev = env.NODE_ENV !== "production";

/** Where records go. "demo" writes to .data/demo.json and exists only while developing. */
export const storeMode: "google" | "demo" | "off" = env.GOOGLE_SCRIPT_URL && env.GOOGLE_SCRIPT_SECRET ? "google" : dev ? "demo" : "off";

const razorpay = Boolean(env.RAZORPAY_KEY_ID && env.RAZORPAY_KEY_SECRET);
/** How donations are taken. "demo" moves no money. "off" shows the pledge form instead. */
export const payMode: "razorpay" | "demo" | "off" = storeMode === "off" ? "off" : razorpay ? "razorpay" : dev ? "demo" : "off";

/** True when a payment is not real money: demo mode or a Razorpay test key. */
export const isTest = payMode === "demo" || Boolean(env.RAZORPAY_KEY_ID?.startsWith("rzp_test"));

export const siteUrl = (env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");

/** Card codes, emails and receipts all carry this address, so the live site must not go out with a wrong one. */
function siteUrlProblem() {
  if (dev || (storeMode !== "google" && !razorpay)) return "";
  if (!env.SITE_URL) return "SITE_URL is missing";
  if (!URL.canParse(env.SITE_URL)) return "SITE_URL is not a web address";
  const url = new URL(env.SITE_URL);
  if (/^(localhost|.*\.localhost|127\..*|0\.0\.0\.0|\[::1?\])$/.test(url.hostname)) return "SITE_URL points to this computer (localhost)";
  return url.protocol === "https:" ? "" : "SITE_URL does not start with https://";
}
const problem = siteUrlProblem();
if (problem) {
  const message = `${problem}. The Google Sheet or Razorpay is connected, so set SITE_URL to the real address, such as https://example.org, and build again.`;
  if (env.NEXT_PHASE === "phase-production-build") throw new Error(message); // stops the build
  console.error(message);
}

const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
const complete = Object.values(legal).every(Boolean);

/** Can donors ask for the tax certificate today? Shown with sample details in demo mode only. */
export const taxOpen = () => payMode === "demo" || (complete && legal.taxApprovalFrom <= today() && today() <= legal.taxApprovalTo);
