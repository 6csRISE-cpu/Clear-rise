# MailerLite Setup (built by Claude, Dec 2, 2026)

**Account:** the owner's MailerLite account (connected to Claude via the MailerLite connector). **Sender:** currently the owner's personal address (to be replaced). **Official sender: unghostedhq@gmail.com**, added Dec 2, 2026, *awaiting verification*; the switch of all 26 emails waits for owner approval (`ops/EMAIL-SETUP.md`). Sender name "Unghosted".
**Status:** all automations are **drafts and switched OFF**. Nothing is sent to anyone until they're enabled.

## Groups (lists)
| Group | ID | Who goes in |
|---|---|---|
| Unghosted - Free guide | 205704153146590532 | Free-guide downloaders |
| Unghosted - Kit buyers | 205704154185729239 | Ghost-Proof Kit buyers |
| Unghosted - System buyers | 205704155110573939 | Unghosted System buyers |
| Unghosted - Pro buyers | 205704156074214888 | Pro Bundle buyers |
| Unghosted - Ghost Club members | 205704157281126094 | Ghost Club members |

## Automations (all OFF)
| Automation | Emails | Trigger | Link |
|---|---|---|---|
| A · Free guide welcome series | 7 over 14 days; skips existing buyers; stops sales emails for anyone who buys the System/Pro | Joins "Free guide" | https://dashboard.mailerlite.com/automations/205704213918909948 |
| B1 · Ghost-Proof Kit onboarding | Setup, test check, upgrade offer (UPGRADE27), day-21 feedback, credit reminder (skipped if upgraded) | Joins "Kit buyers" | https://dashboard.mailerlite.com/automations/205704317618882449 |
| B2 · Unghosted System onboarding | Weekly rollout (4), Pro/Club offer (PRO67; skipped for Pro buyers), day-21 feedback | Joins "System buyers" | https://dashboard.mailerlite.com/automations/205704320172164260 |
| B3 · Pro Bundle onboarding | Start here, call flow, day-21 feedback, Ghost Club offer (skipped for members) | Joins "Pro buyers" | https://dashboard.mailerlite.com/automations/205704323174237916 |
| D1 · Ghost Club welcome | 1 | Joins "Ghost Club members" | https://dashboard.mailerlite.com/automations/205704275567839051 |

Not in MailerLite: **abandoned cart** (turn it on in Payhip) and the **monthly Ghost Club pack email** (a campaign sent on the 1st, to be scheduled each month).

## Before switching anything ON (checklist)
1. **Company details in MailerLite** (Account settings → Company): the footer currently reads "Unghostme, 113 East Cornhill Street, Cameron, United States of America", with **no state or ZIP**. Correct it to 113 E Cornhill, Cameron, MO 64429, with a name matching the legal pages. A valid postal address is required in every marketing email (CAN-SPAM).
2. **Connect Payhip → MailerLite** (Payhip: Settings → Integrations → MailerLite), and make each product add buyers to its group above. If Payhip only offers one group for all customers, use one free Zapier zap per product ("New Payhip sale → add subscriber to group").
3. **Coupons exist in Payhip:** `UPGRADE27` ($27 off the System) and `PRO67` ($67 off Pro). The emails mention them.
4. **Ghost Club link confirmed** as the public join page (B2, B3 and D1 link to it).
5. **Run E2E tests A1–A6 and B1–B4** (`ops/E2E-TEST-PLAN.md`) with test email addresses.
6. **Sender = unghostedhq@gmail.com** on every email (verified sender). MailerLite rewrites free-address senders to a `@send.mailerlite.eu` address automatically; it still recommends your own domain for deliverability (see `ops/EMAIL-SETUP.md` §7).

Then enable each automation in MailerLite (toggle ON), or ask Claude to.
