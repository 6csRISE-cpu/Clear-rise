/*
 * Unghosted site settings: the ONLY file the owner (or Claude) needs to edit to go live.
 * Paste each link from Payhip after creating the product. Empty links show "Opening soon".
 */
window.UNGHOSTED = {
  // Paid buttons stay "Opening soon" until this is true. Turn on ONLY after the E2E tests pass
  // and the owner approves (hosting: Netlify Free, commercial use allowed).
  sellingEnabled: false,
  links: {
    free:    "https://payhip.com/b/9QTX8",  // Payhip $0 product: "5 Texts That Win Back Missed Calls" (added Nov 23, 2026)
    starter: "https://payhip.com/b/6D8Lo",  // Payhip product: Ghost-Proof Kit, $27 (added Nov 23, 2026)
    system:  "https://payhip.com/b/Sj7qd",  // Payhip product: Unghosted System, $67 (added Nov 23, 2026)
    pro:     "https://payhip.com/b/7Dl5m",  // Payhip product: Pro Bundle, $127 (added Nov 23, 2026)
    club:    "https://payhip.com/Unghostme/b-account/membership/Joq5n",  // Payhip membership: Ghost Club (added Nov 23, 2026). VERIFY: may be the member-area URL, not the public join page
    clubYear:"",  // Payhip membership: Ghost Club annual, $159/yr
    support: "https://tally.so/r/db9DvD",  // Tally support form (live)
    affiliates: "", // Payhip affiliate sign-up link (sent to approved partners)
    partnerApply: "https://tally.so/r/KpVJZX", // Tally partner application (live)
    partnerLicense: "", // Payhip Partner License product ($297)
    feedback: "https://tally.so/r/Yj4Mkz" // Tally feedback survey (live), used in email E
  },
  supportEmail: "unghostedhq@gmail.com",  // official business email (Dec 2, 2026). Contact links show it, plus the support form as an alternative; empty = form only
  legalName: "Clear Rise",
  mailingAddress: "113 E Cornhill, Cameron, MO 64429",
  governingState: "Missouri",
  analyticsToken: "" // Cloudflare Web Analytics token (free). Leave empty to disable.
};

(function () {
  const c = window.UNGHOSTED;
  document.addEventListener("DOMContentLoaded", function () {
    const PAID = ["starter", "system", "pro", "club", "clubYear", "partnerLicense"];
    document.querySelectorAll("[data-link]").forEach(function (a) {
      const key = a.dataset.link;
      const url = (PAID.indexOf(key) > -1 && !c.sellingEnabled) ? "" : c.links[key];
      if (url) { a.href = url; }
      else { a.removeAttribute("href"); a.classList.add("soon"); a.setAttribute("aria-disabled", "true"); a.title = "Opening soon"; if (a.dataset.soon) a.textContent = a.dataset.soon; }
    });
    document.querySelectorAll("[data-cfg]").forEach(function (el) { el.textContent = c[el.dataset.cfg] || ""; });
    document.querySelectorAll("[data-mail]").forEach(function (a) {
      if (c.supportEmail) {
        a.href = "mailto:" + c.supportEmail; a.textContent = c.supportEmail;
        // Also offer the support form, unless the sentence already links to it (data-noform)
        if (!a.hasAttribute("data-noform") && c.links.support) {
          const f = document.createElement("a"); f.href = c.links.support; f.textContent = "our support form";
          f.target = "_blank"; f.rel = "noopener"; f.setAttribute("data-form-alt", "");
          a.after(" (or use ", f, ")");
        }
      }
      else { a.href = c.links.support; a.textContent = "our support form"; a.target = "_blank"; a.rel = "noopener"; }
    });
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    if (c.analyticsToken) {
      const s = document.createElement("script");
      s.defer = true; s.src = "https://static.cloudflareinsights.com/beacon.min.js";
      s.setAttribute("data-cf-beacon", JSON.stringify({ token: c.analyticsToken }));
      document.head.appendChild(s);
    }
  });
})();
