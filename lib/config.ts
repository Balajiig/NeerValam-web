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

const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
const complete = Object.values(legal).every(Boolean);

/** Can donors ask for the tax certificate today? Shown with sample details in demo mode only. */
export const taxOpen = () => payMode === "demo" || (complete && legal.taxApprovalFrom <= today() && today() <= legal.taxApprovalTo);
