# Neer Valam Foundation website

Next.js (App Router), TypeScript, plain CSS. Read this before changing anything. The step-by-step plan is in `docs/build-plan.md`.

## Where things are
- `lib/content.ts`: all words, numbers, choices, contact and legal details. Change text here, not in components.
- `components/Sections.tsx`: home page sections. `components/PondScroll.tsx`: the scroll animation.
- `components/JoinForm.tsx`, `DonateForm.tsx`, `PledgeForm.tsx`: the forms. `components/Shell.tsx`: frame for card and receipt pages.
- `lib/submit.ts`: server checks. `lib/store.ts`: every read and write. `lib/razorpay.ts`: payments. `lib/config.ts`: which mode is on.
- `docs/google-sheet.gs`: the Google side. `docs/journey.md`: how joining, donating and tax work.
- `app/globals.css`: all styling. Colours are variables at the top.

## Design rules
- Black, white and soft grey lead. Logo blue `#02b0fa` is only for water and small accents. Never large blue areas.
- Bodoni Moda for big headings, Manrope for everything else. Do not change the logo.
- Reuse the classes in `app/globals.css` (`band`, `in`, `btn`, `lead`) before writing new ones. Do not add Tailwind or a UI library.
- Every change must work at 360px wide with no sideways scrolling, and by keyboard. Respect `prefers-reduced-motion`.

## Honesty rules
- Never invent results, projects, testimonials, partner logos, team members, celebrity names or photos. Label goals as goals.
- When a fact is missing, leave a clearly marked blank and list it for the owner.
- Never fill in `legal` in `lib/content.ts` yourself. Only the owner may, from the certificates.
- Do not change the tax wording on the receipt unless the owner says their CA has approved it.

## Security rules
- Secrets live only in `.env.local`. Never print, commit or prefix them with `NEXT_PUBLIC_`.
- A donation is "paid" only after Razorpay's signature is checked on the server. Never trust the browser.
- Never collect card numbers, bank details or Aadhaar. PAN is collected only in the donation form, only when a tax certificate is wanted, and always shown masked.
- Never log names, numbers, emails, PANs or private links. Member and receipt links are secret.
- A new form field must be added in the component, `lib/submit.ts` and `docs/google-sheet.gs`.

## Before you say a task is done
Run `npm run typecheck` and `npm run build`. Both must pass. Then check the page in the browser on phone and desktop widths.
Do one step of the plan at a time, then stop and show the owner.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
