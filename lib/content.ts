// All the words and numbers on the site. Edit here, not in the components.

export const site = {
  name: "Neer Valam Foundation",
  description:
    "Neer Valam Foundation restores ponds, lakes, tanks and streams across India. Become a member, nominate a water body or pledge funds.",
  // Shown in the footer when filled in.
  registration: "",
  address: "",
  phone: "",
  email: "",
};

/**
 * Legal details printed on receipts. Copy them exactly from your certificates.
 * The tax option appears for donors only when every field here is filled in and today is inside the approval dates.
 */
export const legal = {
  name: "Neer Valam Foundation",
  registrationNumber: "", // CIN or trust/society registration number
  pan: "", // the Foundation's own PAN
  address: "",
  taxApprovalNumber: "", // approval for donations: section 354 of the 2025 Act (earlier 80G)
  taxApprovalFrom: "", // YYYY-MM-DD
  taxApprovalTo: "", // YYYY-MM-DD
};

export const nav = [
  { label: "Mission", href: "/#mission" },
  { label: "Our work", href: "/#method" },
  { label: "Plan", href: "/#plan" },
  { label: "Questions", href: "/#questions" },
  { label: "Membership", href: "/membership" },
];

export const goals = [
  { value: "5,000", label: "water bodies: our goal for the first five years" },
  { value: "1.5 trillion litres", label: "of rain stored: our ten-year goal" },
  { value: "100 sites", label: "planned for 2027, our first year" },
];

export const steps = [
  { title: "Nominate", text: "A resident, panchayat or member tells us about a water body that no longer fills.", icon: "M24 43s15-14 15-25a15 15 0 0 0-30 0c0 11 15 25 15 25ZM19 18a5 5 0 1 0 10 0a5 5 0 1 0-10 0" },
  { title: "Survey", text: "We measure depth and silt, trace inflow channels, and check for sewage, encroachment and wildlife.", icon: "M10 5v38M10 11h8M10 19h5M10 27h8M10 35h5M24 30q5-5 10 0t10 0M24 39q5-5 10 0t10 0" },
  { title: "Agree", text: "The village forms a water committee, and the owning authority gives written permission.", icon: "M11 5h19l8 8v30H11ZM29 5v9h9M18 32l4 4 9-10M18 19h7" },
  { title: "Restore", text: "We remove silt without cutting the bed that holds water, then repair bunds, inlets and outlets.", icon: "M5 41h38M8 41V31h17v10M12 31v-9h8l4 9M24 27L33 11l9 13M37 22h9l-2 9h-6Z" },
  { title: "Measure", text: "We survey again and read a depth gauge after the rains, with dated photographs.", icon: "M6 40V28M16 40V21M26 40V25M36 40V12M4 43h40M28 12l8-7 8 7" },
  { title: "Hand over", text: "The committee takes charge. A site counts as restored only when they sign, and we return to check.", icon: "M10 15a6 6 0 1 0 12 0a6 6 0 1 0-12 0M28 17a5 5 0 1 0 10 0a5 5 0 1 0-10 0M4 40c0-9 5-14 12-14s12 5 12 14M31 27c8-1 13 4 13 13" },
];

export const roles = [
  "Volunteer",
  "Student or campus crew",
  "Creator, artist, athlete or public figure",
  "Engineer or surveyor",
  "Machine owner or operator",
  "Resident nominating a water body",
  "Panchayat or local body",
  "Company or CSR partner",
  "NGO or club partner",
] as const;
export type Role = (typeof roles)[number];

/** One line on what each person does, shown under each choice in the member form. */
export const roleText: Record<Role, string> = {
  Volunteer: "Lend a hand at surveys and site days.",
  "Student or campus crew": "Form a crew at your college and help run a survey day.",
  "Creator, artist, athlete or public figure": "Visit a site, tell its story and bring others along.",
  "Engineer or surveyor": "Measure depth and silt, and help plan the work.",
  "Machine owner or operator": "Bring or run the machines that move the silt.",
  "Resident nominating a water body": "Tell us about one near you that no longer fills.",
  "Panchayat or local body": "Put forward a water body in your area.",
  "Company or CSR partner": "Take on a site or a cluster of villages.",
  "NGO or club partner": "Work with us in the villages you know.",
};

/** Short names for links: /membership?role=campus opens the form with that role chosen. */
export const roleLinks: Record<string, Role> = {
  volunteer: "Volunteer",
  campus: "Student or campus crew",
  creator: "Creator, artist, athlete or public figure",
  engineer: "Engineer or surveyor",
  machines: "Machine owner or operator",
  nominate: "Resident nominating a water body",
  panchayat: "Panchayat or local body",
  company: "Company or CSR partner",
  ngo: "NGO or club partner",
};
type Param = string | string[] | undefined;
/** The role named in a link, or nothing if the name is not on the list above. */
export const roleFromLink = (v: Param) => (typeof v === "string" && Object.hasOwn(roleLinks, v) ? roleLinks[v] : undefined);

/** These roles are also asked which water body they mean. */
export const rolesWithWaterBody: string[] = ["Resident nominating a water body", "Panchayat or local body"];

export const ways: { title: string; text: string; action: string; href: string }[] = [
  { title: "Bring your campus", text: "Form a crew at your college, choose a pond nearby and help run its survey day.", action: "Start a crew", href: "/membership?role=campus" },
  { title: "Name a water body", text: "Tell us about a pond, tank, lake or stream near you that no longer holds water.", action: "Nominate one", href: "/membership?role=nominate" },
  { title: "Fund the work", text: "Give towards surveys, digging, repairs or upkeep. Any amount from ₹100.", action: "Choose an amount", href: "/donate" },
  { title: "Partner with us", text: "Companies, clubs and NGOs can take on a site or a whole cluster of villages.", action: "Start a partnership", href: "/membership?role=company" },
];

// ---- The membership page ----
export const joinPage = {
  title: "This card has your name on it",
  lead: "Join the people bringing India’s ponds and lakes back, and get your own member ID card.",
};
/** Shown beside a field: first when it is empty, then when it looks wrong. */
export const joinHints: Record<string, [string, string?]> = {
  name: ["Please enter your full name."],
  mobile: ["Please enter your mobile number.", "Please check this number. It needs at least 10 digits."],
  email: ["Please enter your email address.", "Please check this email address, or leave it empty."],
  state: ["Please choose your state or union territory."],
  district: ["Please enter your district."],
  role: ["Please choose how you want to help."],
  water_body: ["Please give the name of the water body and its village."],
  consent: ["Please tick this box so that we may store your details."],
};
export const joinSteps = [
  { title: "Your card opens", text: "You get your member ID and a card you can download, straight away." },
  { title: "We contact you", text: "We get in touch about work in your district." },
  { title: "You join in", text: "You come to a survey or site day near you. No experience is needed." },
];
/** A "blank" is a decision only the Foundation can make. Put the answer in "a", then set "blank" to "". */
export const joinFaqs = [
  { q: "Does it cost anything?", a: "No payment is taken when you join on this page.", blank: "whether there will ever be a membership fee." },
  { q: "How much time does it take?", a: "", blank: "how often members are asked to help, and how long a survey or site day lasts." },
  { q: "Can I stop being a member?", a: "Yes. Ask us to stop your card and delete your details.", blank: "who to contact, and how soon it is done." },
  { q: "What do you do with my details?", a: "We keep them in a private Google Sheet and use them to contact you about our work. Scanning your card never shows your name.", blank: "how long we keep them, and who in the Foundation can see them." },
];
/** Shown on the live site until the Google Sheet is connected. */
export const opensSoon = {
  membership: { title: "Membership opens soon", text: "We are still setting things up, so we cannot take your details yet. Please come back." },
  donate: { title: "Giving opens soon", text: "We are still setting things up, so we cannot take donations or pledges yet. Please come back." },
};

export const plan = [
  { year: "Year 1, 2027", sites: 100, text: "Complete registrations and agreements, train survey teams, and prove the method and cost on the first sites." },
  { year: "Year 2, 2028", sites: 500, text: "Work in clusters of nearby villages with local partner NGOs, and publish the first measured results." },
  { year: "Year 3, 2029", sites: 1000, text: "Add more states and more machine and survey teams." },
  { year: "Year 4, 2030", sites: 1500, text: "Run several state programmes together, timed around each monsoon." },
  { year: "Year 5, 2031", sites: 1900, text: "Reach 5,000 in total, with committees caring for every finished site." },
];

export const promises = [
  { title: "Permission first", text: "No digging without written consent from the owning authority and the village." },
  { title: "Only finished work counts", text: "A site is counted once it is measured and handed over." },
  { title: "Costs shown per site", text: "We will publish what each restoration cost and what the money paid for." },
  { title: "Nature kept in place", text: "We keep shallow margins and native plants, and avoid breeding seasons." },
];

export const pledgeFaq = { q: "Will I be charged when I pledge?", a: "No. A pledge is a promise, not a payment. We will contact you with payment details, and you decide then." };
export const donateFaq = { q: "How do I get my receipt?", a: "It opens as soon as your payment is confirmed, and we email you a private link to it. You can print it or save it as a PDF." };
export const faqs = [
  { q: "Can I claim a tax deduction?", a: "Only when our approval number is printed on this site and on your receipt. You must give your PAN, and the deduction applies only under the old tax regime. We send the tax certificate, Form 114, after the tax year ends." },
  { q: "How do you choose which water body comes first?", a: "We look at how much storage can be regained, how many people depend on it, whether permission is in place, and whether the village will look after it." },
  { q: "What happens to the silt?", a: "Where the rules allow, it can enrich nearby farmland or strengthen the bund. Silt that may be polluted is tested first." },
  { q: "Can I nominate a pond in my village?", a: "Yes. Choose “Resident nominating a water body” in the member form and give its name and village." },
];

export const amounts = ["500", "2000", "10000", "50000"];
/** The amount in a link such as /donate?amount=2000, or nothing if it is not one of the choices. */
export const amountFromLink = (v: Param) => (v === "other" ? "Other" : typeof v === "string" && amounts.includes(v) ? v : undefined);
export const purposes = ["Where it is needed most", "Surveys", "Desilting", "Bunds and inlets", "Upkeep", "Adopting a whole water body"];
export const donorTypes = ["An individual", "A company (CSR)", "A trust, club or group"];

export const states =
  "Andaman and Nicobar Islands,Andhra Pradesh,Arunachal Pradesh,Assam,Bihar,Chandigarh,Chhattisgarh,Dadra and Nagar Haveli and Daman and Diu,Delhi,Goa,Gujarat,Haryana,Himachal Pradesh,Jammu and Kashmir,Jharkhand,Karnataka,Kerala,Ladakh,Lakshadweep,Madhya Pradesh,Maharashtra,Manipur,Meghalaya,Mizoram,Nagaland,Odisha,Puducherry,Punjab,Rajasthan,Sikkim,Tamil Nadu,Telangana,Tripura,Uttar Pradesh,Uttarakhand,West Bengal".split(",");

/** Indian number format: 50000 becomes 50,000. */
export const inr = (n: number | string) => Number(n).toLocaleString("en-IN");
