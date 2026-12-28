# Before production

Run `npm run build && npm run check:launch` for the live list of placeholders.

## Company details (src/config/site.ts)
- [ ] Exact legal name, matching the Meta business verification documents (e.g. whether it includes "Pvt. Ltd.")
- [ ] Registered address, registration number, phone
- [ ] Support email and legal/privacy email, ideally on the website's own domain
- [ ] Grievance / privacy officer
- [ ] Social media links
- [ ] Final domain (VITE_SITE_URL, default https://vardhio.com)

## Legal (src/content/legal.ts), approved by Mandasa Technologies
- [ ] Effective date, governing law, liability cap
- [ ] Deletion acknowledgement and completion times, backup and log retention
- [ ] Sub-processors, hosting regions, payment provider
- [ ] AI providers: training and retention terms confirmed
- [ ] Billing cycle, currency, refunds, credit expiry and rollover
- [ ] Set legalApproved: true to remove the draft notice

## Product accuracy
- [ ] app.vardhio.com runs well in mobile Chrome and Safari; swap the illustrated phone screens for real app screens once they exist
- [ ] Every feature listed on the site works in the product, or is removed from the site until it does
- [ ] Data practices in the Privacy Policy match what the app actually does
- [ ] Token revocation on disconnect and 7-business-day Google unlinking are implemented
- [ ] Plan limits and pricing confirmed (src/data/content.ts)

## Technical
- [ ] VITE_CONTACT_ENDPOINT and VITE_DELETION_ENDPOINT set, with server-side validation, spam limits and CORS
- [ ] A test submission of each form arrives
- [ ] HTTPS on, www/non-www redirected to one address
- [ ] No firewall or bot protection blocking facebookexternalhit, meta-externalagent or Googlebot

## Meta App Dashboard
- Privacy Policy URL: /privacy-policy
- Terms of Service URL: /terms-and-conditions
- User data deletion, instructions URL: /data-deletion
(A website alone does not guarantee app review or Tech Provider approval.)
