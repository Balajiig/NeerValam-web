# How the journey works

## Joining
1. A visitor fills in the member form. The server checks it.
2. The Google Sheet gives the next number, such as NV-2026-00001. One mobile number can join once.
3. The visitor goes straight to a private page with their ID card. If they gave an email, the link is sent there too.
4. They can download the card. Scanning its code shows only whether the card is valid, never the name.
5. To stop a card, change `active` to `stopped` in the sheet.

## Donating
1. The donor fills in the form. An order is created and saved as `started`.
2. Razorpay takes the payment. Card and UPI details never touch this website.
3. The server checks Razorpay's signature and asks Razorpay for the true status and amount.
4. The donation becomes `paid`, gets a receipt number such as NVF/2026-27/00001, and the receipt opens and is emailed.
5. If the donor closes the browser, Razorpay's webhook does step 4 anyway. Doing it twice changes nothing.
6. Any refund marks the receipt as no longer valid. After a partial refund, contact the donor yourself.

## Tax
- A donation gets a receipt, not an invoice.
- The PAN question appears only when every field of `legal` in `lib/content.ts` is filled in and the approval is in date.
- The receipt is not the tax certificate. After 31 March, the Foundation files Form 113 on the income tax portal from the Donations sheet. The portal then makes Form 114 for each donor. Both are due by 31 May. These forms were called 10BD and 10BE before April 2026.
- The donor's deduction is under section 133 of the Income-tax Act, 2025 (earlier 80G). It applies only in the old tax regime and within the Act's limits.
- Have your CA check the receipt wording before the first real donation.
- Foreign donations need FCRA registration. The form asks donors to confirm they are Indian and paying from India. Keep international payments off in Razorpay.

## Going live
1. Google Sheet: follow `docs/google-sheet.gs`. Put the values in the hosting settings.
2. Razorpay: finish their KYC. In the dashboard turn on automatic capture and add a webhook to `https://YOUR-SITE/api/razorpay/webhook` for `payment.captured` and `refund.processed`.
3. Set `SITE_URL` to the real address, then rebuild.
4. Test everything with `rzp_test` keys. Test receipts are numbered TEST/ and stamped.
5. Publish privacy, terms and refund pages. Payment companies usually ask for them.
6. Change to live keys, donate ₹100 yourself, check the receipt and the sheet, then refund it.
7. Google limits how many emails a script may send in a day. Move to an email service when you grow.
