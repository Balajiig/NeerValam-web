# Neer Valam Foundation website

Next.js (App Router), TypeScript, plain CSS. One page, two forms. Read this before changing anything.

## Where things are
- `lib/content.ts`: all words, numbers, form choices, contact details. Change text here, not in components.
- `components/Sections.tsx`: the page sections. `components/PondScroll.tsx`: the scroll animation.
- `components/JoinForm.tsx`, `components/PledgeForm.tsx`: the forms.
- `lib/submit.ts`: server checks and saving to Google Sheets. `docs/google-sheet.gs`: the script on the Google side.
- `app/globals.css`: all styling. Colours are variables at the top.

## Design rules
- Black, white and soft grey lead. Logo blue `#02b0fa` is only for water and small accents. Never large blue areas.
- Bodoni Moda for big headings, Manrope for everything else. Do not change the logo.
- Every change must work at 360px wide with no sideways scrolling, and by keyboard.
- Respect `prefers-reduced-motion`.

## Honesty rules
- Never invent results, testimonials, partner logos, celebrity names or photos. Goals must be labelled as goals.
- Do not claim tax benefits (80G, 12A, CSR) until the Foundation confirms its registration.
- Pledges are not payments. Never collect card, bank, PAN or Aadhaar details in these forms.

## Security rules
- Secrets live only in `.env.local`. Never print them, commit them or prefix them with `NEXT_PUBLIC_`.
- If you add a form field, add it in the component, in `lib/submit.ts` and in `docs/google-sheet.gs`.
- Never log people's names, numbers or emails.

## Before you say a task is done
Run `npm run typecheck` and `npm run build`. Both must pass. Then check the page in the browser on phone and desktop widths.
Next.js guides for the installed version are in `node_modules/next/dist/docs/`; prefer them to memory.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
