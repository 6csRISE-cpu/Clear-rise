# Unghosted: Executive Audit & Shortest Route to Revenue

*Audit date: December 2, 2026. Everything marked "verified" was checked directly today (live HTTP checks, connector reads, automated tests). "Owner-reported" means you told me and I couldn't check it, because Payhip has no connector and blocks automated visitors.*

## The bottom line

- **What we have:** a finished product line, a live website on hosting that allows selling, products loaded in Payhip, and a complete email system built in MailerLite (switched off).
- **What's missing:** nothing has been tested with real money, the new business email (unghostedhq@gmail.com) isn't configured yet, and the store ↔ email connection doesn't exist yet.
- **Shortest route to first revenue:** 7 steps, about **1.5 hours of your time**, then partner outreach. No spending required (§3).
- **Actual results to date:** 0 sales, $0 revenue, $0 spent.

---

## 1. Business Health Audit (inventory)

| Component | Status | Evidence / note |
|---|---|---|
| Website (14 pages) on Netlify Free, your account | ✅ COMPLETE & WORKING | All pages HTTP 200 today; deploy "ready"; 269/269 automated site checks |
| Hosting terms allow selling | ✅ COMPLETE & WORKING | Netlify states the Free plan can be used commercially; old Vercel Hobby project deleted (verified: Vercel returns "not found") |
| Product files (free guide + 6 ZIPs) | ✅ COMPLETE & WORKING | 63/63 package checks (exact file lists, PDFs render); fresh copies in your Drive |
| Legal pages (Terms, Privacy, Refunds, Partner Terms) with Clear Rise details | ✅ COMPLETE & WORKING | Live; placeholder check passes on every page |
| Support, feedback and partner forms (Tally) | ✅ COMPLETE & WORKING | All 3 return HTTP 200 today |
| GitHub repo (source of truth) | ✅ COMPLETE & WORKING | Branch up to date; nothing unpushed |
| Mobile layout | ✅ COMPLETE & WORKING | Automated check: no sideways scroll at 390px on every page |
| Payhip products: free guide, Kit, System, Pro, Ghost Club | 🟡 COMPLETE BUT UNTESTED | Owner-reported. Links saved on the site. Checkout and delivery never tested |
| PayPal connected to Payhip | 🟡 COMPLETE BUT UNTESTED | Owner-reported. No transaction yet |
| MailerLite: 5 lists + 5 automations (26 emails) | 🟡 COMPLETE BUT UNTESTED | Verified today: all 5 exist and are **off**, 0 sent |
| Free-guide button → Payhip | 🟡 COMPLETE BUT UNTESTED | Button points to your Payhip link (verified on the live site); download not tested |
| Ghost Club join link | 🟡 UNVERIFIED | The URL looks like the member-area page, not the public join page |
| **Business email address** | 🟡 CREATED, NOT YET CONFIGURED | **unghostedhq@gmail.com** (Dec 2). Added to MailerLite as an unverified sender; the rest of the configuration is in `ops/EMAIL-SETUP.md` |
| Payhip → MailerLite connection | 🔴 INCOMPLETE | Owner step in Payhip; without it, no buyer gets any email |
| Coupons UPGRADE27 / PRO67 / TEST100 | 🔴 INCOMPLETE | Not confirmed created; the emails mention the first two |
| Payhip abandoned-cart email + affiliate program | 🔴 INCOMPLETE | Owner toggles in Payhip |
| Partner License product ($297) | 🔴 INCOMPLETE | Not created. **Low priority:** no partners yet |
| Website analytics (traffic, sources) | 🔴 NOT YET IMPLEMENTED | No analytics code on the site (verified) |
| Google Search Console | 🔴 NOT YET IMPLEMENTED | Site not submitted to Google |
| Stripe (card checkout) | ⚪ NOT YET IMPLEMENTED (optional) | PayPal checkout usually also accepts cards as a guest. Add Stripe only if test buyers hit friction |
| Monthly content automation | 🔧 **WAS BROKEN, FIXED TODAY** | The Dec 1 run did the work but **couldn't push**: it had no repo permission, so the work was lost. Recreated with a mandatory "get repo access first, or stop and report" step. Deploys still need the Netlify↔GitHub link (optional owner step) or a manual "deploy" request |
| Texting-guide attorney review | 🔴 NOT STARTED | Self-imposed launch gate (see decision D2) |
| Pinterest pins, 12 video scripts, 24 queued SEO topics | ⚪ UNNECESSARY *for now* | Built, but no channel to run them and no traffic yet. Park them until partners produce sales |
| HubSpot, Shopify, Google Workspace (paid) | ⚪ UNNECESSARY | Duplicate what Payhip + MailerLite + free Gmail already do. Don't use |

## 2. Launch Readiness Scorecard

| Area | Score | Why |
|---|---|---|
| Product | 9/10 | Complete and tested; compliance guide not yet attorney-reviewed |
| Website | 8/10 | Live, clear, mobile-safe; no analytics or Search Console |
| Checkout & payment | 3/10 | Built in Payhip, **zero test transactions** |
| Delivery | 5/10 | Files verified; Payhip delivery not yet observed |
| Email & onboarding | 5/10 | 26 emails built; blocked by sender address + Payhip connection |
| Support | 7/10 | Form live and FAQ written; no business inbox |
| Acquisition | 3/10 | Partner kit ready; **zero outreach sent**; no traffic |
| Measurement | 2/10 | No analytics; dashboard is manual |
| Compliance & legal | 6/10 | Strong guidance + disclosures; unreviewed; no business email |
| Owner control | 9/10 | Every account is yours; Vercel duplicate removed |
| **Overall** | **5.7/10** | **Can't take money safely yet. About 1.5 owner-hours from a tested, sellable state** |

## 3. Immediate Revenue Blockers → the shortest route to the first sale

| # | Step | Who | Time | Cost | Unblocks |
|---|---|---|---|---|---|
| 1 | ✅ Business Gmail created: unghostedhq@gmail.com (Dec 2). Remaining configuration: `ops/EMAIL-SETUP.md` §8 | You | Done | $0 | Email sender, Payhip/PayPal contact, keeps your home email private |
| 2 | I add it to MailerLite as sender; you click the verification email; I switch all 26 emails | Me + you | 2 min yours | $0 | Email launch |
| 3 | Payhip: create coupons `TEST100` (100% off, 10 uses), `UPGRADE27`, `PRO67`; set store support email to the Gmail; check the Ghost Club link in a private window | You | 15 min | $0 | Testing + upgrade path |
| 4 | Payhip → Settings → Integrations → MailerLite: connect; route each product to its "Unghosted - …" list | You | 10 min | $0 | Buyers get onboarding emails |
| 5 | Test: free guide download, Kit with TEST100, **one real $27 Kit purchase then refund** | You (I verify the MailerLite side) | 20 min | ~$1–2 in fees | Proof checkout, delivery and email work |
| 6 | I switch on automations A, B1–B3, D1 and run checks; then switch `sellingEnabled` on and deploy | Me | — | $0 | **Store is open** |
| 7 | Send the first 15 partner emails from the kit (or have me draft them personalized) | You or a VA | 45 min/week | $0 | First buyers |

**Decision D2 (yours):** the attorney review of *The Texting Rules* was set as a launch gate. Options:
- **(a)** Keep the gate. Safest, but adds an unknown cost (get a flat-fee quote) and delays.
- **(b)** Soft-launch to a small number of warm buyers while a review is scheduled.
- **(c)** Remove the gate.

I recommend **(a) or (b)**. The guidance is conservative, but it's advice other businesses act on. (b) gets real revenue signal sooner with limited exposure. Not acting means no revenue data at all.

## 4. Market Opportunity Analysis

**What competitors charge (sources below; third-party figures, verify before quoting publicly):**

| Type | Examples | Price |
|---|---|---|
| Messaging/review SaaS suites | Podium (home services) | ~$399–$599/month, annual contract, plus add-ons |
| Field-service software (includes some follow-up automation) | Jobber; Housecall Pro | ~$39–$199+/month; ~$59–$329/month |
| Done-for-you setup gigs | Fiverr/Upwork "missed-call text-back setup" (mostly GoHighLevel) | Many active listings (prices not captured) |
| Paid template packs | ContractorToolkit; Etsy contractor bundles (forms, not follow-up) | $27–$97; $89–$199 |
| Free templates | Hatch (39–66 templates), SalesMessage (25), Housecall Pro guides | $0 |

**What this tells us (evidence → conclusion):**
- The problem is real and recognized. Even Jobber's own community has a post titled "You don't have a lead problem, you have a follow-up system problem."
- Owners pay **$40–$600/month** for software that partly solves it. A **one-time $27–$127** product is a low-risk alternative or complement, which is a defensible position.
- Free templates are plentiful, so a paid product must offer what free ones don't. Ours does: a complete timed system, trade playbooks, consent labels on every template, a tracker, and import-ready CSVs.
- Paid packs cluster at **$27–$97**, so our ladder ($27 / $67 / $127) is in range, not underpriced or overpriced. **No price change recommended** until we have conversion data.
- Implementation gigs selling for missed-call setup show people **pay for done-for-you**. That supports a later setup service.

**Three strongest opportunities, ranked:**
1. **Partner distribution** (consultants, bookkeepers, agencies, VAs): cheapest acquisition (commission only, paid after a sale) and built-in trust. Already built; it just needs sending.
2. **Users of Jobber and Housecall Pro:** already paying for software but not using its follow-up features. Reach them in those products' communities and groups, with templates formatted for import. Low cost: content and community answers.
3. **Done-for-you setup ($149–$249):** higher ticket, proven demand for setup gigs. It needs fulfillment labor (you, a VA partner, or me drafting plus a person loading), so **test only after 10 product sales**, not before.

**What we don't know yet (no reliable data found):** conversion rates for template products in this niche, and which trades buy most. Both get answered by the first 25 sales, tracked by trade via the feedback survey.

## 5. Recommended Connector Stack (smallest practical)

| Tool | Role | Claude access | Cost | Free-tier limits / notes | Verdict |
|---|---|---|---|---|---|
| **Payhip** | Store, checkout, delivery, coupons, affiliates, abandoned cart | ❌ No connector; you click | 5% per sale | — | **Keep** |
| **PayPal** | Payments | 🟡 Connector "connect incomplete" | ~3.49% + $0.49 per checkout payment (PayPal US schedule) | — | **Keep; finish the connector** so I can verify test payments and refunds |
| Stripe | Card payments | 🟡 Connector incomplete | 2.9% + $0.30 | — | **Optional**, only if PayPal checkout loses buyers |
| **MailerLite** | All email automation | ✅ Connected (built today) | $0 to start | Free plan reportedly cut to **250 subscribers** (June 2026). Upgrade (~$10+/mo) when the list nears 250 | **Keep** |
| **Free Gmail** | Business inbox + sender | You create; I can't sign in | $0 | — | **Add now** (blocker) |
| Google Workspace | Branded inbox | — | $7–8.40/user/mo | — | **Skip** until revenue |
| **Netlify** | Hosting | ✅ Connected | $0 | Credit-based usage limits; fine for a small static site | **Keep** |
| **GitHub** | Source + history | ✅ | $0 | — | **Keep** |
| **Tally** | Forms | ✅ Connected | $0 | — | **Keep** |
| **Google Drive / Sheets** | Owner dashboard, file handoff | ✅ Connected | $0 | — | **Keep**; host the dashboard here |
| Analytics (GA4 *or* Cloudflare Web Analytics) | Traffic + sources | I can add the tracking code once you create the account | $0 | — | **Add in week 2** (your account; 5 min) |
| Google Search Console | Search visibility | I add the verification tag; you click verify | $0 | — | **Add in week 2** |
| Zapier | Route Payhip buyers to lists *if* Payhip can't | No connector here | $0 tier | Free-tier limits not verified | **Only if needed** |
| HubSpot | CRM | ✅ Connected | Free tier | Duplicates MailerLite + Payhip | **Don't use** (complexity, no benefit at 0 customers) |
| Canva | Graphics | Available | Free / Pro | — | **Optional** |

**Monthly fixed cost of the recommended stack: $0** (until ~250 subscribers, then ~$10+/month for MailerLite). A domain (~$12/year) is recommended before scaling email.

## 6. Automated Customer Journey

```mermaid
flowchart LR
  A[Partner email / community answer / search] --> B[unghostedhq.netlify.app]
  B -->|Free guide| C[Payhip $0 checkout]
  B -->|Buy Kit / System / Pro| D[Payhip checkout + PayPal]
  C --> E[Instant PDF download + Payhip receipt]
  D --> F[Instant ZIP download + receipt]
  C -->|Payhip→MailerLite| G[List: Free guide]
  D -->|Payhip→MailerLite| H[List: Kit / System / Pro buyers]
  G --> I[Automation A: 7 emails, 14 days → Kit / System offers]
  H --> J[Automations B1–B3: onboarding → upgrade offer → day-21 feedback]
  J --> K[Ghost Club offer → D1 welcome → monthly pack]
  D -. abandoned .-> L[Payhip abandoned-cart email]
  B --> M[Support form → owner inbox]
  J --> N[Feedback survey → product decisions]
```

**Every step has a next step.** **Failure handling and fallbacks:**
- Delivery failure → Payhip "resend" + the support macro.
- Email routing fails → I can add a missing buyer to the right list via the MailerLite connector.
- Payment issue → PayPal/Payhip dashboards (and the PayPal connector, once finished).
- Site down → redeploy via the Netlify connector; the repo is the backup.

## 7. Proposed Owner Dashboard

**Where:** a Google Sheet in your Drive (I can create and update it via the Drive connector), replacing the offline Excel file.

| Section | Metrics | Data source | Automated? |
|---|---|---|---|
| Money | Revenue (day/week/month), refunds, Payhip 5%, PayPal fees, expenses, **net profit** | Payhip sales export; PayPal (connector once finished) | Weekly CSV export by you → I fill it; PayPal automatic once connected |
| Customers | New/total customers, average order value, upgrades, Ghost Club members, churn | Payhip export; MailerLite lists (connected) | Partly automatic |
| Marketing | Visitors, sources, free-guide signups, email opens/clicks, partner emails sent/replies/active, partner sales | Analytics (to add); MailerLite (connected); partner CSV | Partly automatic |
| Operations | Automation errors, deploy status, support tickets, delivery problems | MailerLite, Netlify, Tally (all connected) | Automatic on request |

**Rules:** empty cells say "no data yet"; estimates are labeled; nothing gets invented.

## 8. Prioritized 30-Day Plan

| Wk | Action | Priority | Benefit | Cost | Difficulty | Depends on | Approval | Success measure |
|---|---|---|---|---|---|---|---|---|
| 1 | Business Gmail → switch MailerLite sender | P0 | Email can launch; privacy | $0 | Easy | — | You create the account | Sender verified; 0 personal-email references |
| 1 | Coupons + Club link + Payhip support email + PayPal primary email | P0 | Test and upgrade path works | $0 | Easy | Gmail | You (Payhip) | 3 coupons exist |
| 1 | Payhip → MailerLite connection | P0 | Buyers get emails | $0 | Easy | Gmail | You | Test buyer lands in the right list |
| 1 | End-to-end tests (free, Kit, real $27 + refund) | P0 | Proof the money path works | ~$2 | Easy | Above | You run; I verify | All E2E steps pass with evidence |
| 1 | Decision D2 (attorney gate) | P0 | Unblocks or schedules launch | $0–quote | — | — | **You decide** | Decision recorded |
| 2 | Switch on automations + `sellingEnabled` | P0 | **Store open** | $0 | Easy | Tests pass, D2 | **You approve** (public change) | First real order |
| 2 | Analytics + Search Console | P1 | Measure traffic and sources | $0 | Easy | Your Google account | You create accounts | Visits recorded |
| 2 | Finish PayPal connector | P1 | I can verify payments and refunds | $0 | Easy | — | You connect | I can read transactions |
| 2–4 | Partner outreach: 15 personalized emails/week | P0 | First customers at lowest acquisition cost | $0 (or VA ~$) | Medium | Gmail | You send (or approve a VA) | ≥8 replies, ≥3 active partners by day 30 |
| 3 | Community answers in Jobber, Housecall Pro and trade-owner groups (value-first) | P1 | Direct buyers | $0 | Medium | — | You post (or approve drafts) | Free-guide signups from those links |
| 3 | Google Sheets dashboard live | P1 | Decide from data | $0 | Easy | Analytics | — | Updated weekly |
| 4 | Review real numbers; adjust offer/page | P1 | Improve conversion | $0 | — | ≥200 visitors or ≥5 sales | Price changes need you | Conversion rate known |
| 4 | Decide on the done-for-you setup test | P2 | Higher-ticket revenue | $0 to test | Medium | ≥10 sales | **You approve** | ≥2 setup sales in a 2-week test |
| — | Pause Pinterest, video production, extra SEO, HubSpot | — | Focus | Saves time | — | — | — | — |

## Top 5 opportunities
1. **Open the store** (steps 1–6): turns a finished product into revenue. Cost $0.
2. **Partner outreach** at 15 emails/week: lowest-cost acquisition, commission paid only after a sale.
3. **Jobber and Housecall Pro communities:** buyers who already pay for software.
4. **Upgrade path** (Kit → System → Pro → Club): 26 emails are already built to raise order value.
5. **Done-for-you setup ($149–$249)**, after 10 sales: evidence of demand from setup gigs.

## Top 5 risks
1. **No validated demand yet.** Mitigation: tested launch, then partner outreach; judge by sales at day 30.
2. **Untested money path** (checkout, delivery, email). Mitigation: E2E tests before opening.
3. **Owner bandwidth for outreach.** Mitigation: I draft everything; ~45 min/week to send, or a VA.
4. **Compliance exposure** (texting guidance unreviewed). Mitigation: decision D2, conservative guidance, disclaimers, labels on every template.
5. **Email deliverability** from a free Gmail at scale. Mitigation: fine for launch volumes; buy a domain (~$12/year) and authenticate it before larger sends.

*Sources: Podium pricing (pabau.com, eesel.ai, pricingsaas.com); Jobber vs Housecall Pro pricing (costbench.com, superdupr.com, fieldservicecost); ContractorToolkit and Etsy listings; Hatch and SalesMessage free templates; Jobber community post; MailerLite free-plan change (mailmodo.com, groupmail.io); PayPal US merchant fee schedule (paypalobjects.com, Sept/Nov 2026); Stripe pricing (stripe.com); Google Workspace pricing (support.google.com). Third-party figures can be out of date; verify before quoting publicly.*
