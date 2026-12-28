const zone = "Asia/Kolkata";

export const longDate = (iso: string) => new Intl.DateTimeFormat("en-IN", { dateStyle: "long", timeZone: zone }).format(new Date(iso));

/** India's tax year runs from April to March: 28 Dec 2026 is 2026-27. */
export function taxYear(iso: string) {
  const [y, m] = new Intl.DateTimeFormat("en-CA", { timeZone: zone }).format(new Date(iso)).split("-").map(Number);
  const start = m >= 4 ? y : y - 1;
  return { label: `${start}-${String(start + 1).slice(2)}`, end: start + 1 };
}

const ones = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const tens = "x x twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
function words(n: number): string {
  if (n < 20) return ones[n];
  if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? "-" + ones[n % 10] : "");
  for (const [size, name] of [[1e7, "crore"], [1e5, "lakh"], [1000, "thousand"], [100, "hundred"]] as const) {
    if (n >= size) return `${words(Math.floor(n / size))} ${name}${n % size ? " " + words(n % size) : ""}`;
  }
  return "";
}
/** 2500 becomes "Rupees two thousand five hundred only". */
export const rupeesInWords = (n: number) => `Rupees ${words(n)} only`;
export const maskPan = (pan: string) => (pan ? `${pan.slice(0, 2)}XXXXXX${pan.slice(-2)}` : "");
