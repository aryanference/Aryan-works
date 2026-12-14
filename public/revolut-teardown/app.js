// Verified dataset serialized from data/processed/*.csv and data/research/sources.csv
const THEME_DATA = {
  negative_1_2: [
    { label: "KYC / verification", globalCount: 82, globalDenom: 423, globalPct: 19.4, indiaCount: 66, indiaDenom: 171, indiaPct: 38.6, diffPp: 19.2, pVal: "<0.001", supported: true },
    { label: "India localisation", globalCount: 1, globalDenom: 423, globalPct: 0.2, indiaCount: 34, indiaDenom: 171, indiaPct: 19.9, diffPp: 19.6, pVal: "<0.001", supported: true },
    { label: "Onboarding / activation", globalCount: 28, globalDenom: 423, globalPct: 6.6, indiaCount: 28, indiaDenom: 171, indiaPct: 16.4, diffPp: 9.8, pVal: "0.0002", supported: true },
    { label: "Payments / cards / transfers", globalCount: 131, globalDenom: 423, globalPct: 31.0, indiaCount: 34, indiaDenom: 171, indiaPct: 19.9, diffPp: -11.1, pVal: "0.0063", supported: true },
    { label: "Technical reliability", globalCount: 73, globalDenom: 423, globalPct: 17.3, indiaCount: 28, indiaDenom: 171, indiaPct: 16.4, diffPp: -0.9, pVal: "0.795", supported: false },
    { label: "Support / resolution", globalCount: 71, globalDenom: 423, globalPct: 16.8, indiaCount: 15, indiaDenom: 171, indiaPct: 8.8, diffPp: -8.0, pVal: "0.012", supported: false },
    { label: "Access / freezes", globalCount: 56, globalDenom: 423, globalPct: 13.2, indiaCount: 7, indiaDenom: 171, indiaPct: 4.1, diffPp: -9.1, pVal: "0.0010", supported: true },
    { label: "Fees / FX / pricing", globalCount: 49, globalDenom: 423, globalPct: 11.6, indiaCount: 4, indiaDenom: 171, indiaPct: 2.3, diffPp: -9.2, pVal: "0.0003", supported: true },
    { label: "Trust / fraud / security", globalCount: 34, globalDenom: 423, globalPct: 8.0, indiaCount: 2, indiaDenom: 171, indiaPct: 1.2, diffPp: -6.9, pVal: "0.0015", supported: true },
    { label: "Feature gaps / requests", globalCount: 7, globalDenom: 423, globalPct: 1.7, indiaCount: 5, indiaDenom: 171, indiaPct: 2.9, diffPp: 1.3, pVal: "0.320", supported: false },
    { label: "Product value", globalCount: 30, globalDenom: 423, globalPct: 7.1, indiaCount: 3, indiaDenom: 171, indiaPct: 1.8, diffPp: -5.3, pVal: "0.010", supported: false },
    { label: "Other", globalCount: 79, globalDenom: 423, globalPct: 18.7, indiaCount: 26, indiaDenom: 171, indiaPct: 15.2, diffPp: -3.5, pVal: "0.315", supported: false }
  ],
  all: [
    { label: "India localisation", globalCount: 8, globalDenom: 1282, globalPct: 0.6, indiaCount: 91, indiaDenom: 581, indiaPct: 15.7, diffPp: 15.0, pVal: "<0.001", supported: true },
    { label: "Payments / cards / transfers", globalCount: 344, globalDenom: 1282, globalPct: 26.8, indiaCount: 226, indiaDenom: 581, indiaPct: 38.9, diffPp: 12.1, pVal: "<0.001", supported: true },
    { label: "KYC / verification", globalCount: 95, globalDenom: 1282, globalPct: 7.4, indiaCount: 83, indiaDenom: 581, indiaPct: 14.3, diffPp: 6.9, pVal: "<0.001", supported: true },
    { label: "Onboarding / activation", globalCount: 33, globalDenom: 1282, globalPct: 2.6, indiaCount: 34, indiaDenom: 581, indiaPct: 5.9, diffPp: 3.3, pVal: "0.0004", supported: true },
    { label: "Technical reliability", globalCount: 162, globalDenom: 1282, globalPct: 12.6, indiaCount: 82, indiaDenom: 581, indiaPct: 14.1, diffPp: 1.5, pVal: "0.381", supported: false },
    { label: "Fees / FX / pricing", globalCount: 110, globalDenom: 1282, globalPct: 8.6, indiaCount: 58, indiaDenom: 581, indiaPct: 10.0, diffPp: 1.4, pVal: "0.328", supported: false },
    { label: "Feature gaps / requests", globalCount: 23, globalDenom: 1282, globalPct: 1.8, indiaCount: 10, indiaDenom: 581, indiaPct: 1.7, diffPp: -0.1, pVal: "0.912", supported: false },
    { label: "Access / freezes", globalCount: 69, globalDenom: 1282, globalPct: 5.4, indiaCount: 18, indiaDenom: 581, indiaPct: 3.1, diffPp: -2.3, pVal: "0.030", supported: false },
    { label: "Trust / fraud / security", globalCount: 45, globalDenom: 1282, globalPct: 3.5, indiaCount: 4, indiaDenom: 581, indiaPct: 0.7, diffPp: -2.8, pVal: "0.0004", supported: true },
    { label: "Support / resolution", globalCount: 120, globalDenom: 1282, globalPct: 9.4, indiaCount: 20, indiaDenom: 581, indiaPct: 3.4, diffPp: -5.9, pVal: "<0.001", supported: true },
    { label: "Other", globalCount: 246, globalDenom: 1282, globalPct: 19.2, indiaCount: 81, indiaDenom: 581, indiaPct: 13.9, diffPp: -5.2, pVal: "0.0058", supported: true },
    { label: "Product value", globalCount: 527, globalDenom: 1282, globalPct: 41.1, indiaCount: 155, indiaDenom: 581, indiaPct: 26.7, diffPp: -14.4, pVal: "<0.001", supported: true }
  ],
  positive_4_5: [
    { label: "Payments / cards / transfers", globalCount: 192, globalDenom: 806, globalPct: 23.8, indiaCount: 187, indiaDenom: 396, indiaPct: 47.2, diffPp: 23.4, pVal: "<0.001", supported: true },
    { label: "India localisation", globalCount: 4, globalDenom: 806, globalPct: 0.5, indiaCount: 55, indiaDenom: 396, indiaPct: 13.9, diffPp: 13.4, pVal: "<0.001", supported: true },
    { label: "Fees / FX / pricing", globalCount: 53, globalDenom: 806, globalPct: 6.6, indiaCount: 54, indiaDenom: 396, indiaPct: 13.6, diffPp: 7.1, pVal: "<0.001", supported: true },
    { label: "Technical reliability", globalCount: 76, globalDenom: 806, globalPct: 9.4, indiaCount: 49, indiaDenom: 396, indiaPct: 12.4, diffPp: 2.9, pVal: "0.116", supported: false },
    { label: "KYC / verification", globalCount: 10, globalDenom: 806, globalPct: 1.2, indiaCount: 13, indiaDenom: 396, indiaPct: 3.3, diffPp: 2.0, pVal: "0.015", supported: false },
    { label: "Access / freezes", globalCount: 11, globalDenom: 806, globalPct: 1.4, indiaCount: 11, indiaDenom: 396, indiaPct: 2.8, diffPp: 1.4, pVal: "0.086", supported: false },
    { label: "Onboarding / activation", globalCount: 4, globalDenom: 806, globalPct: 0.5, indiaCount: 4, indiaDenom: 396, indiaPct: 1.0, diffPp: 0.5, pVal: "0.303", supported: false },
    { label: "Feature gaps / requests", globalCount: 13, globalDenom: 806, globalPct: 1.6, indiaCount: 5, indiaDenom: 396, indiaPct: 1.3, diffPp: -0.4, pVal: "0.638", supported: false },
    { label: "Trust / fraud / security", globalCount: 8, globalDenom: 806, globalPct: 1.0, indiaCount: 2, indiaDenom: 396, indiaPct: 0.5, diffPp: -0.5, pVal: "0.382", supported: false },
    { label: "Support / resolution", globalCount: 46, globalDenom: 806, globalPct: 5.7, indiaCount: 4, indiaDenom: 396, indiaPct: 1.0, diffPp: -4.7, pVal: "0.0001", supported: true },
    { label: "Other", globalCount: 156, globalDenom: 806, globalPct: 19.4, indiaCount: 54, indiaDenom: 396, indiaPct: 13.6, diffPp: -5.7, pVal: "0.014", supported: false },
    { label: "Product value", globalCount: 487, globalDenom: 806, globalPct: 60.4, indiaCount: 152, indiaDenom: 396, indiaPct: 38.4, diffPp: -22.0, pVal: "<0.001", supported: true }
  ]
};

const FUNNEL_SCORES = [
  { stage: "Waitlist / install", themes: "onboarding_activation", mentions: "28/171", freq: 0.3733333333, sev: 0.8235294118, rec: 1.0, gap: 0.4877441832, reg: "Eligibility limited to Indian residents 18+; staged rollout." },
  { stage: "Sign-up", themes: "onboarding_activation", mentions: "28/171", freq: 0.3733333333, sev: 0.8235294118, rec: 1.0, gap: 0.4877441832, reg: "RBI KYC framework applies; identity evidence validated." },
  { stage: "KYC submitted", themes: "kyc_verification", mentions: "66/171", freq: 0.88, sev: 0.7951807229, rec: 0.3318112633, gap: 0.9605574219, reg: "V-CIP or OVD-based KYC permitted for full-KYC PPIs." },
  { stage: "KYC approved", themes: "kyc_verification; customer_support", mentions: "75/171", freq: 1.0, sev: 0.78125, rec: 0.0, gap: 0.5735971134, reg: "Full-KYC enables UPI interoperability and higher PPI limits." },
  { stage: "Account / card activated", themes: "account_access_freeze; onboarding_activation", mentions: "34/171", freq: 0.4533333333, sev: 0.6666666667, rec: 1.0, gap: 0.0130645763, reg: "PPI issuers must provide clear limit communication & controls." },
  { stage: "First top-up", themes: "payments_cards_transfers; fees_fx_pricing", mentions: "36/171", freq: 0.48, sev: 0.1417322835, rec: 0.0, gap: 0.0, reg: "Small-PPI caps (₹10k/mo, ₹120k/yr); full-KYC cap ₹200,000." },
  { stage: "First transaction", themes: "payments_cards_transfers; app_performance", mentions: "59/171", freq: 0.7866666667, sev: 0.2137681159, rec: 1.0, gap: 0.0, reg: "Full-KYC PPI interoperability via UPI & authorised card networks." },
  { stage: "30-day repeat use", themes: "customer_support; product_value; feature_gaps", mentions: "23/171", freq: 0.3066666667, sev: 0.1256830601, rec: 0.0, gap: 0.0, reg: "Ongoing monitoring & customer grievance handling apply." }
];

const WEIGHT_PRESETS = {
  baseline: { freq: 35, sev: 25, rec: 20, gap: 20 },
  severity_led: { freq: 25, sev: 40, rec: 20, gap: 15 },
  recency_led: { freq: 30, sev: 20, rec: 35, gap: 15 },
  equal: { freq: 25, sev: 25, rec: 25, gap: 25 }
};

const EXPERIMENT_MATRIX = [
  { baseline: 0.3, mde: 0.03, rel: "10.0%", nArm: 3762, totalN: 7524 },
  { baseline: 0.3, mde: 0.05, rel: "16.7%", nArm: 1376, totalN: 2752 },
  { baseline: 0.3, mde: 0.10, rel: "33.3%", nArm: 356, totalN: 712 },
  { baseline: 0.4, mde: 0.03, rel: "7.5%", nArm: 4234, totalN: 8468 },
  { baseline: 0.4, mde: 0.05, rel: "12.5%", nArm: 1534, totalN: 3068 },
  { baseline: 0.4, mde: 0.10, rel: "25.0%", nArm: 388, totalN: 776 },
  { baseline: 0.5, mde: 0.03, rel: "6.0%", nArm: 4356, totalN: 8712 },
  { baseline: 0.5, mde: 0.05, rel: "10.0%", nArm: 1565, totalN: 3130, isBase: true },
  { baseline: 0.5, mde: 0.10, rel: "20.0%", nArm: 388, totalN: 776 }
];

const SOURCES = [
  ["S01", "Revolut", "Primary", "2026-03-24", "FY2025 revenue ($6.0bn), 68.3m customers, $2.3bn PBT, $1.7tn volume", "https://www.revolut.com/news/revolut_reports_record_profit_of_2_3bn_for_2025_as_revenue_surges_to_6bn/"],
  ["S03", "Revolut", "Primary", "2025-10-08", "India target (20m by 2030), 350k+ waitlist, UPI & Visa partnership", "https://www.revolut.com/news/revolut_eyes_20_million_customers_in_india_by_2030/"],
  ["S04", "Revolut", "Primary", "Undated", "India proposition: INR wallet, UPI, domestic & multi-currency Visa", "https://www.revolut.com/en-IN/"],
  ["S05", "Revolut", "Primary", "2026-11-04", "80m+ retail-customer claim and $115bn valuation", "https://www.revolut.com/news/revolut_completes_fundraising_process_establishing_115_billion_valuation/"],
  ["S09", "Apple", "Primary", "2026-12-10", "India beta Apple ID (6444370755), 296 ratings & store metadata", "https://itunes.apple.com/lookup?id=6444370755&country=in"],
  ["S13", "Google Play", "Primary", "2026-12-10", "India beta listing: 50,000+ install band, 742 ratings, 432 written reviews", "https://play.google.com/store/apps/details?id=com.revolut.retail.india&hl=en_IN&gl=IN"],
  ["S14", "Reserve Bank of India", "Primary", "2026-09-30", "PPI Master Direction: small-PPI & full-KYC limits, UPI/card interoperability", "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=12156"],
  ["S15", "Reserve Bank of India", "Primary", "Undated", "Underlying KYC Master Direction referenced by PPI rules", "https://www.rbi.org.in/Scripts/BS_ViewMasDirections.aspx?id=11261"],
  ["S16", "Google Play", "Primary", "2026-12-12", "PhonePe India install band (1B+) and rating count", "https://play.google.com/store/apps/details?id=com.phonepe.app&hl=en_IN&gl=IN"],
  ["S17", "Google Play", "Primary", "2026-12-12", "Google Pay India install band (1B+) and rating count", "https://play.google.com/store/apps/details?id=com.google.android.apps.nbu.paisa.user&hl=en_IN&gl=IN"],
  ["S18", "Google Play", "Primary", "2026-12-12", "CRED India install band (50M+) and rating count", "https://play.google.com/store/apps/details?id=com.dreamplug.androidapp&hl=en_IN&gl=IN"],
  ["S19", "Reddit", "Blocked", "2026-12-12", "HTTP 403; no Reddit content quantified or quoted", "https://www.reddit.com/r/Revolut/"],
  ["S20", "Trustpilot", "Blocked", "2026-12-12", "HTTP 403; no Trustpilot content quantified or quoted", "https://www.trustpilot.com/review/revolut.com"],
  ["S21", "NPCI", "Blocked", "2026-12-12", "HTTP 403; RBI Master Direction used instead", "https://www.npci.org.in/what-we-do/upi/product-overview"],
  ["S22", "Apple", "Primary", "2026-12-11", "India beta public customer-review RSS feed", "https://itunes.apple.com/in/rss/customerreviews/id=6444370755/sortBy=mostRecent/json/page=1/json"],
  ["S23", "Google Play", "Primary", "2026-12-12", "India beta public customer-review feed", "https://play.google.com/store/apps/details?id=com.revolut.retail.india"],
  ["S24", "Apple", "Primary", "2026-12-12", "Global app public customer-review RSS feed", "https://itunes.apple.com/us/rss/customerreviews/id=932493382/sortBy=mostRecent/json/page=1/json"],
  ["S25", "Revolut", "Primary", "Undated", "India account-opening and plan information", "https://help.revolut.com/en-IN/help/profile-and-plan/question-getting-started-with-revolut/"]
];

const PAGE_CAPTIONS = [
  "Page 1 — Executive Summary & Key Findings",
  "Page 2 — Company Context, India Proposition & RBI Constraints",
  "Page 3 — Methodology, Corpus Cleaning & 10% Manual Audit",
  "Page 4 — Theme Prevalence & Statistical Comparison (Global vs India Beta)",
  "Page 5 — Eight-Stage India Onboarding Funnel & Evidence Mapping",
  "Page 6 — Drop-Off Scoring & Weight Sensitivity Analysis",
  "Page 7 — North Star Metric Tree & Persistent KYC-Status Experiment",
  "Page 8 — Limitations, Guardrails & Primary Source Registry"
];

function renderThemes(filterKey) {
  const tbody = document.getElementById("theme-table-body");
  const rows = THEME_DATA[filterKey] || [];
  tbody.innerHTML = rows.map(r => {
    const sign = r.diffPp > 0 ? "+" : "";
    const diffClass = r.diffPp > 0 ? "pill-pos" : "pill-neg";
    const supportBadge = r.supported
      ? '<span class="pill pill-neg">Yes (Wilson + p&lt;0.05)</span>'
      : '<span class="pill pill-neutral">No</span>';
    return `
      <tr>
        <td><strong>${r.label}</strong></td>
        <td class="num">${r.globalCount}/${r.globalDenom} (${r.globalPct.toFixed(1)}%)</td>
        <td class="num">${r.indiaCount}/${r.indiaDenom} (${r.indiaPct.toFixed(1)}%)</td>
        <td class="num"><span class="pill ${diffClass}">${sign}${r.diffPp.toFixed(1)} pp</span></td>
        <td class="num">${r.pVal}</td>
        <td>${supportBadge}</td>
      </tr>
    `;
  }).join("");
}

function computeFunnelScores() {
  const wFreq = Number(document.getElementById("w-freq").value);
  const wSev = Number(document.getElementById("w-sev").value);
  const wRec = Number(document.getElementById("w-rec").value);
  const wGap = Number(document.getElementById("w-gap").value);
  const sum = wFreq + wSev + wRec + wGap || 1;

  document.getElementById("val-freq").textContent = `${Math.round((wFreq / sum) * 100)}%`;
  document.getElementById("val-sev").textContent = `${Math.round((wSev / sum) * 100)}%`;
  document.getElementById("val-rec").textContent = `${Math.round((wRec / sum) * 100)}%`;
  document.getElementById("val-gap").textContent = `${Math.round((wGap / sum) * 100)}%`;

  const scored = FUNNEL_SCORES.map(item => {
    const score = (
      wFreq * item.freq +
      wSev * item.sev +
      wRec * item.rec +
      wGap * item.gap
    ) / sum;
    return { ...item, score };
  });

  const sorted = [...scored].sort((a, b) => b.score - a.score);
  const rankMap = new Map();
  sorted.forEach((item, idx) => rankMap.set(item.stage, idx + 1));

  const winner = sorted[0];
  document.getElementById("funnel-winner-text").innerHTML =
    `Top priority bottleneck under current weights: <strong>${winner.stage}</strong> (score <strong>${winner.score.toFixed(3)}</strong>)`;

  const tbody = document.getElementById("funnel-table-body");
  tbody.innerHTML = scored.map(item => {
    const rank = rankMap.get(item.stage);
    const rankBadge = rank === 1
      ? '<span class="pill pill-pos">#1 Priority</span>'
      : `<span class="pill pill-neutral">#${rank}</span>`;
    return `
      <tr>
        <td><strong>${item.stage}</strong><br><span style="font-size:0.78rem;color:#475569">${item.reg}</span></td>
        <td class="num">${item.mentions}</td>
        <td class="num">${item.freq.toFixed(2)}</td>
        <td class="num">${item.sev.toFixed(2)}</td>
        <td class="num">${item.rec.toFixed(2)}</td>
        <td class="num">${item.gap.toFixed(2)}</td>
        <td class="num"><strong>${item.score.toFixed(3)}</strong></td>
        <td>${rankBadge}</td>
      </tr>
    `;
  }).join("");
}

function renderExperimentMatrix() {
  const weeklyUsers = Number(document.getElementById("weekly-users-select").value);
  const tbody = document.getElementById("experiment-table-body");
  tbody.innerHTML = EXPERIMENT_MATRIX.map(row => {
    const enrollWeeks = row.totalN / weeklyUsers;
    const totalWeeks = enrollWeeks + 1.0; // +1 week outcome maturation
    const rowHighlight = row.isBase ? ' style="background:#eff6ff;font-weight:600;"' : "";
    const tag = row.isBase ? ' <span class="badge badge-blue">Baseline Assumption</span>' : "";
    return `
      <tr${rowHighlight}>
        <td class="num">${(row.baseline * 100).toFixed(0)}%${tag}</td>
        <td class="num">+${(row.mde * 100).toFixed(0)} pp (${row.rel})</td>
        <td class="num">${row.nArm.toLocaleString()}</td>
        <td class="num">${row.totalN.toLocaleString()}</td>
        <td class="num">${enrollWeeks.toFixed(2)} wk</td>
        <td class="num"><strong>${totalWeeks.toFixed(2)} wk</strong></td>
      </tr>
    `;
  }).join("");
}

function renderSources() {
  const tbody = document.getElementById("sources-table-body");
  tbody.innerHTML = SOURCES.map(([id, pub, type, date, claims, url]) => {
    const typeClass = type === "Blocked" ? "pill-pos" : "pill-neg";
    return `
      <tr>
        <td><strong>${id}</strong></td>
        <td>${pub}</td>
        <td><span class="pill ${typeClass}">${type}</span></td>
        <td class="num">${date}</td>
        <td>${claims}</td>
        <td><a href="${url}" target="_blank" rel="noopener noreferrer">Open link</a></td>
      </tr>
    `;
  }).join("");
}

function initReader() {
  let currentPage = 1;
  const totalPages = 8;
  const img = document.getElementById("reader-image");
  const counter = document.getElementById("reader-counter");
  const caption = document.getElementById("reader-caption");
  const thumbsWrap = document.getElementById("reader-thumbs");

  for (let p = 1; p <= totalPages; p += 1) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "thumb-btn" + (p === 1 ? " active" : "");
    btn.dataset.page = String(p);
    btn.innerHTML = `<img src="assets/preview/page_${p}.png" alt="Report page ${p} thumbnail" loading="lazy">P.${p}`;
    btn.addEventListener("click", () => goToPage(p));
    thumbsWrap.appendChild(btn);
  }

  function goToPage(page) {
    currentPage = Math.max(1, Math.min(totalPages, page));
    img.src = `assets/preview/page_${currentPage}.png`;
    img.alt = PAGE_CAPTIONS[currentPage - 1];
    counter.textContent = `Page ${currentPage} of ${totalPages}`;
    caption.textContent = PAGE_CAPTIONS[currentPage - 1];
    document.querySelectorAll(".thumb-btn").forEach(btn => {
      btn.classList.toggle("active", Number(btn.dataset.page) === currentPage);
    });
  }

  document.getElementById("prev-page").addEventListener("click", () => goToPage(currentPage - 1));
  document.getElementById("next-page").addEventListener("click", () => goToPage(currentPage + 1));
}

function initLightbox() {
  const box = document.getElementById("lightbox");
  const boxImg = document.getElementById("lightbox-img");
  const boxCaption = document.getElementById("lightbox-caption");

  document.querySelectorAll(".chart-thumb").forEach(el => {
    el.addEventListener("click", () => {
      const img = el.querySelector("img");
      boxImg.src = img.src;
      boxImg.alt = img.alt;
      boxCaption.textContent = el.dataset.caption || img.alt;
      box.classList.add("open");
    });
  });

  document.getElementById("lightbox-close").addEventListener("click", () => box.classList.remove("open"));
  box.addEventListener("click", e => {
    if (e.target === box) box.classList.remove("open");
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") box.classList.remove("open");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  // Theme tabs
  renderThemes("negative_1_2");
  document.querySelectorAll("[data-theme-tab]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-theme-tab]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderThemes(btn.dataset.themeTab);
    });
  });

  // Funnel presets and sliders
  computeFunnelScores();
  ["w-freq", "w-sev", "w-rec", "w-gap"].forEach(id => {
    document.getElementById(id).addEventListener("input", () => {
      document.querySelectorAll("[data-preset]").forEach(b => b.classList.remove("active"));
      computeFunnelScores();
    });
  });

  document.querySelectorAll("[data-preset]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-preset]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const p = WEIGHT_PRESETS[btn.dataset.preset];
      document.getElementById("w-freq").value = p.freq;
      document.getElementById("w-sev").value = p.sev;
      document.getElementById("w-rec").value = p.rec;
      document.getElementById("w-gap").value = p.gap;
      computeFunnelScores();
    });
  });

  // Experiment matrix
  renderExperimentMatrix();
  document.getElementById("weekly-users-select").addEventListener("change", renderExperimentMatrix);

  // Sources, reader, lightbox
  renderSources();
  initReader();
  initLightbox();
});
