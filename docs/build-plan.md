# Build the whole website with Antigravity

Paste one prompt at a time into the agent. Look at the result in the browser. When you are happy, save it:

    git add . && git commit -m "Step 1 done"

If a step goes wrong and you have not saved it, tell the agent: "Undo everything since the last commit."

## The finished site
| Page | Job | State |
|---|---|---|
| Home `/` | Make people care, then join or give | Built |
| Member card `/member/...` | ID card | Built |
| Receipt `/receipt/...` | Donation receipt | Built |
| Card check `/verify/...` | Proves a card is real | Built |
| About `/about` | Who runs it and why | Step 2 |
| Water bodies `/water-bodies` | Each site, its cost and its result | Step 3 |
| Get involved `/get-involved` | Campus crews, creators, companies, NGOs | Step 4 |
| Transparency `/transparency` | Money, documents, approvals | Step 5 |
| Contact `/contact` | Reach a person | Step 6 |
| Privacy, terms, refunds | Needed for payments and trust | Step 6 |

## Step 1: Get to know the project
> Read AGENTS.md, docs/journey.md and docs/build-plan.md. Run the site and open the home page. Go through the whole demo: join as a member, download the card, donate in demo mode with a tax certificate, and open the receipt. Tell me anything broken or confusing. Do not change any files.

## Step 2: Menu and About page
> Do step 2 only. Make the header and footer links work from every page, and add About to the menu. On phones add a simple menu button that works by keyboard. Then build /about in the existing style: why Neer Valam started, what the name means, the mission from lib/content.ts, how a site is restored, and a team section. Put all text in lib/content.ts. I have not given you team names or photos, so show the team section only when the list in lib/content.ts has people in it. Show me phone and desktop screenshots.

## Step 3: Water bodies
> Do step 3 only. Build /water-bodies and /water-bodies/[slug]. Store sites in lib/water-bodies.ts with: name, village, district, state, status (nominated, surveying, agreed, restoring, restored), dates, area, silt removed, storage gained, cost, how it was measured, and before and after photos. The list page can be filtered by state and status. The detail page has a before and after slider that also works by keyboard. The list is empty for now: design a good empty state that invites people to nominate a water body. Do not add sample sites. Count only restored sites in any total.

## Step 4: Get involved
> Do step 4 only. Build /get-involved with one section each for campus crews, volunteers, engineers and machine owners, creators and public figures, companies, and NGOs or clubs. Each says what they do, what they get, how much time it takes and what happens next. Each button opens the member form with that role already chosen, including from this page. Ask me about anything you would otherwise have to make up.

## Step 5: Transparency
> Do step 5 only. Build /transparency. Show the legal details from lib/content.ts only when filled in. Add a list of documents (registration, tax approval, annual reports, audited accounts) that reads from lib/content.ts and shows only files that exist in public/documents. Explain how a donation moves from payment to a finished site. Add a table of money received and spent by year that stays hidden until I add real figures.

## Step 6: Contact and legal pages
> Do step 6 only. Build /contact, /privacy, /terms and /refunds and link them in the footer. The privacy page must match what the code really collects: read lib/submit.ts, docs/google-sheet.gs and docs/journey.md first. Say who we share data with (Google, Razorpay, the Income Tax Department). Mark every decision I must make, such as how long data is kept and the refund period, as a clear blank. Tell me these pages need a lawyer's check.

## Step 7: Real photos and sharing
> Do step 7 only. I have put photos in public/photos. Use the best wide one in the hero in place of the drawing, keep the headline readable, and write honest alt text. Add a share image, sitemap.ts and robots.ts. Keep member, receipt and verify pages out of search engines.

## Step 8: Tamil and Hindi
> Do step 8 only. Plan first and show me the plan: add Tamil and Hindi with addresses like /ta and /hi, a language switch, and text kept beside the English in one place. Start with the home page and the member form. Mark every translation as needing a check by a native speaker.

## Step 9: Final check
> Test the whole site at 360, 768 and 1440 pixels wide, by keyboard only, and with reduced motion. Check text contrast, form errors and slow internet. Check that no secret or personal detail is in the browser code, the logs or git. Run the typecheck and build. Give me a list of problems, worst first, then fix them one by one after I say yes.

## Step 10: Go live
Follow "Going live" in docs/journey.md yourself. Enter keys and passwords with your own hands. Do not paste them into the agent's chat.
