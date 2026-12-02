# Business Email Setup: unghostedhq@gmail.com

*Prepared December 2, 2026. Official business email: **unghostedhq@gmail.com** (free Gmail, created by the owner).*
*Goal: run the business at $0/month for email. No Google Workspace or other paid email service.*
*Rule: Claude changes no live account setting, sends nothing and publishes nothing without the owner's approval. Items marked **Approval** wait for a "yes".*

## 1. What has changed so far

| Item | Status | Evidence |
|---|---|---|
| Business Gmail created | ✅ Done by owner | Address provided Dec 2, 2026 |
| Added as a **sender** in MailerLite | 🟡 **Unverified.** MailerLite emailed a verification link to the business inbox | MailerLite sender list: `unghostedhq@gmail.com`, verified = false. Done just before the approval rule arrived. It changes nothing customers see. It can be removed on request |
| Repo documentation updated | ✅ | This file plus `OWNER-SETUP.md`, `MAILERLITE-SETUP.md`, `E2E-TEST-PLAN.md`, `PAYHIP-LISTINGS.md`, `SUPPORT-MACROS.md`, `EXECUTIVE-AUDIT.md` |
| Owner approved items 1–4 (Dec 2, 2026) | ✅ Forms, alerts and website done (below). ⏸ MailerLite switch waits for the sender verification click | Tally publish results; Netlify deploy `6b0fbc33d98498ab00099c0d` ready; live pages checked |

## 2. Every place the business email matters

Legend: 🔴 must fix before launch · 🟠 should fix · ⚪ optional (private, customers never see it).

### Email marketing (MailerLite)
| # | Location | Now | Change needed | Who | Approval |
|---|---|---|---|---|---|
| M1 | Sender verification | Business address added, unverified | Open the MailerLite email in the business inbox and click **verify** | Owner | Your click is the approval |
| M2 | Default sender | Personal iCloud address | Switch to the business address, sender name "Unghosted" | Claude (connector) | **Approval** |
| M3 | From and reply-to on all 26 automation emails | Personal iCloud address (checked on email A1; all 26 were built when it was the only sender) | Switch each to the business address and check each one afterwards | Claude (26 edits) | **Approval** |
| M4 | 🔴 Footer address block in the emails | Reads "**Unghostme**, 113 East Cornhill Street, Cameron, United States of America": **no state or ZIP**, and the name doesn't match the legal pages | MailerLite → Account settings → Company: name **Unghosted** (or match the legal pages), address **113 E Cornhill, Cameron, MO 64429**. Then Claude checks whether the emails updated, and edits them if the block is fixed text | Owner, then Claude | **Approval** |
| M5 | ⚪ MailerLite login email | Unknown / personal | Optional | Owner | — |

**Verified finding (MailerLite help center, updated Nov 24, 2026):** when you send from a free address like Gmail without your own domain, MailerLite automatically rewrites the From address, for example `john@yahoo.com` becomes `john.yahoo.com@send.mailerlite.eu`. That means:
- **If the emails had gone out from the iCloud sender, your personal address would have appeared inside that rewritten From.** Switching to the business address before launch (M2, M3) removes that exposure.
- Subscribers will see a sender like `unghostedhq.gmail.com@send.mailerlite.eu`. The reply-to *should* stay unghostedhq@gmail.com; test A3 will confirm it.
- MailerLite "strongly recommends" your own domain for deliverability. It's fine at launch volumes. See §7 for a $0/month upgrade path.

### Store and payments
| # | Location | Now | Change needed | Who | Approval |
|---|---|---|---|---|---|
| P1 | 🔴 Payhip store support/contact email (what buyers see and reply to) | Unknown (Payhip has no connector) | Set it to the business Gmail in Payhip settings | Owner | Owner action |
| P2 | 🔴 PayPal: seller email on the buyer's receipt | **Likely your PayPal login email** (unverified) | In the $27 test purchase, look at the buyer's receipt. If it shows a personal address: PayPal → Settings → add the business Gmail, confirm it, then make it primary (on a business account, set the customer service email instead). Making it primary also changes your PayPal login | Owner | Owner action (account setting) |
| P3 | 🟠 Payhip product descriptions ("Just email us") | Generic | Doc now says "Just email unghostedhq@gmail.com". Paste into Payhip next time you edit listings | Owner | Optional |
| P4 | 🟠 Payhip abandoned-cart and affiliate emails | Sent by Payhip | Check that replies go to the business address (follows P1) | Owner | — |
| P5 | ⚪ Sale and payout notifications to you | Your Payhip/PayPal login emails | Fine to keep private. Move only if you want everything in one inbox | Owner | — |

### Customer support (Tally forms)
| # | Location | Now | Change needed | Who | Approval |
|---|---|---|---|---|---|
| T1 | ✅ **Fixed and published Dec 2** · Support form intro link | Points to **unghosted.vercel.app/support.html**, the Vercel project that was deleted | Change to https://unghostedhq.netlify.app/support.html and publish the form | Claude | **Approval** |
| T2 | ✅ **Fixed and published Dec 2** · Partner form "Read the Partner & Affiliate Terms" link | Points to **unghostedhq.vercel.app/legal/affiliates.html** (old address). Partners tick "I agree" to terms they can't open | Change to https://unghostedhq.netlify.app/legal/affiliates.html and publish | Claude | **Approval** |
| T3 | 🟡 **Alerts turned ON Dec 2** for the support and partner forms (Tally now reports `hasSelfEmailNotifications: true`; it was off). They go to the Tally login email until you change it · Support request alerts | All 3 forms show default settings: likely **no email alert** when someone asks for help. On Tally's free plan, alerts go to the Tally login email; changing the recipient needs Tally Pro ([Tally: self email notifications](https://tally.so/help/self-email-notifications)) | $0 fix: change the Tally login email to the business Gmail, then turn on **Self email notifications** on the support and partner forms | Owner (login), then Claude or owner (toggle) | **Approval** |
| T4 | Feedback form thank-you ("just reply to any Unghosted email") | OK | None. Works once M3 is done | — | — |

### Website
| # | Location | Now | Change needed | Who | Approval |
|---|---|---|---|---|---|
| W1 | ✅ **Live Dec 2 (Option B):** pages show unghostedhq@gmail.com plus "or use our support form"; 278/278 site checks; live pages verified · Contact links on Support, Privacy, Terms, Refunds and Partner Terms pages (`supportEmail` in `site/config.js`) | Go to the support form | Option A (one-line change): show the email instead of the form. **Option B (recommended):** show both, with the form as primary and the email as a backup. Privacy requests by email are standard | Claude | **Approval** to publish |
| W2 | Website footer | No contact email | Add with W1 if you want it | Claude | **Approval** |

### Product files, outreach and operations
| # | Location | Status |
|---|---|---|
| F1 | PDFs and ZIPs | ✅ No change needed. They link to the website/support form, contain no email address, and have 0 old Vercel links (checked all 7 ZIPs) |
| O1 | Support macros | ✅ Signature added (`SUPPORT-MACROS.md`). Reply to customers from the business Gmail only |
| O2 | Partner outreach (15 emails/week) | Send from the business Gmail, with the signature below |
| O3 | Accounts that customers never see (Netlify, GitHub, Tally, MailerLite logins) | ⚪ Optional. Use the business Gmail for new business accounts from now on |
| O4 | Gmail security | Turn on 2-step verification. Use your **personal** email only as the private recovery address; it's never shown to anyone |

## 3. Existing customer communications that need the address
**None have been sent.** Verified: 0 sales, all 5 automations off, 0 emails sent. So there's nothing to correct after the fact. Everything customers will receive is listed above: M2–M4 (emails), P1–P4 (receipts and listings), T1–T4 (forms) and W1 (website). All of them must point to the business address **before** the store opens.

## 4. Email signature

**Plain text, for Gmail → Settings → General → Signature:**
```
[First name] | Unghosted
Follow-up templates for home-service businesses
unghostedhq.netlify.app · unghostedhq@gmail.com
Stop losing jobs because you didn't follow up.
```
- **Team version** (if you'd rather not use a first name): replace the first line with `The Unghosted Team`.
- **Leave out** the mailing address and any personal phone number. Marketing emails get the address automatically from MailerLite's footer, and one-to-one emails don't need it.
- **When the store opens**, optionally add the line: `Free guide: 5 Texts That Win Back Missed Calls → payhip.com/b/9QTX8`

## 5. Gmail connector
- **Status:** not connected (checked the connector registry Dec 2, 2026). Claude can't connect it. It needs your Google sign-in.
- **Steps:**
  1. Open https://claude.ai/customize/connectors and add **Gmail**.
  2. When Google asks which account, choose **unghostedhq@gmail.com**, not your personal one. The Google Drive connector is a separate connection and is unaffected.
  3. Start a new session, because connectors are loaded when a session starts.
- **Verification test Claude will run once it's connected:** search the inbox for the MailerLite verification email. Claude reads it but doesn't click it; the click is yours.
- **Drafting:** the Gmail connector can create drafts (`create_draft` is in its published tool list). Claude will prove it by creating one test draft addressed to the business inbox itself, which you can delete.

## 6. How sending approval works
1. **Claude creates drafts only.** A draft sits in Gmail → Drafts. Nothing leaves the account.
2. **You send.** Either open the draft and press Send yourself, or tell Claude explicitly "send the draft to [person]". That approval covers that one message, not future ones.
3. **Promotional email** (MailerLite automations and campaigns) is a separate, higher bar. Switching anything on needs your approval under the YELLOW rules.
4. **Hard stop available:** in claude.ai connector settings you can set each Gmail tool to require approval or turn the send and forward tools off completely. That's recommended: drafts only.

## 7. Staying at $0/month (and the upgrade path)
- **Now ($0):** Gmail for one-to-one mail, MailerLite free plan with the automatic sending subdomain, and Tally free forms. Good enough to launch and get the first sales.
- **Risk:** some emails may land in spam because a free address can't be authenticated. Watch MailerLite open rates. If opens fall below roughly 20%, that's the signal to upgrade (an industry rule of thumb, not a guarantee).
- **Upgrade path, still $0/month:** a domain (about $10–12 per year, a yearly cost rather than a monthly subscription) plus free email forwarding, for example Cloudflare Email Routing, which Cloudflare lists as free (verify when setting it up). Mail to `support@yourdomain` would forward to this Gmail, and MailerLite could then authenticate the domain. **This is a purchase, so it needs your approval.** Not recommended until after the first sales.

## 8. Remaining email setup checklist

**You (about 30 minutes total):**
- [ ] Click the MailerLite verification email in the business inbox (M1)
- [ ] Turn on 2-step verification in the business Gmail; recovery email = personal (O4)
- [ ] Add the signature (§4)
- [ ] MailerLite → Account settings → Company: fix the name and add **MO 64429** (M4)
- [ ] Payhip: set the store support/contact email to the business Gmail (P1)
- [ ] Tally: change the login email to the business Gmail (T3)
- [ ] Connect the Gmail connector using the business account, then start a new session (§5)
- [ ] During the $27 test purchase, check what email the PayPal receipt shows; fix it if it's personal (P2)

**Claude, after your "yes" (about 15 minutes):**
- [ ] Switch the MailerLite default sender and all 26 emails' from/reply-to, then verify each (M2, M3). **Approved; blocked until the sender is verified** (still unverified at last check, Dec 2)
- [ ] Check the email footer after your company-setting change; fix it in the emails if needed (M4)
- [x] Fix the two broken Tally links and publish the forms (T1, T2)
- [x] Turn on support-form email alerts (T3)
- [x] Website contact links, Option B, then test and deploy (W1)
- [ ] Gmail connector test: search for the MailerLite email and create one test draft (§5)
- [ ] E2E tests A3 (reply-to works) and H1/H2 (support reaches the business inbox)
