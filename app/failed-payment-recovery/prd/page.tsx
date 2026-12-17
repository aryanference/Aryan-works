import type { Metadata } from "next";
import { SITE_URL } from "@/data/links";
import "./prd.css";

const PAGE_URL = `${SITE_URL}/failed-payment-recovery/prd`;

export const metadata: Metadata = {
  title: "PRD — Obligation Recovery Console",
  description:
    "Full product requirements document for recovering revenue lost to failed and declined payments for small merchants and freelancers. Built on 118 coded public user accounts (VoC) and 149 registered market-research sources. No interviews were conducted.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "article",
    title: "PRD — Obligation Recovery Console",
    description:
      "A 15-section PRD for recovering revenue lost to failed and declined payments for small merchants and freelancers, built on 118 coded public user accounts and 149 registered market-research sources.",
    url: PAGE_URL,
  },
};

const SECTIONS: { id: string; title: string }[] = [
  { id: "tldr", title: "1 · TL;DR" },
  { id: "background", title: "2 · Background and problem" },
  { id: "evidence", title: "3 · Evidence" },
  { id: "limitations", title: "4 · Evidence limitations" },
  { id: "personas", title: "5 · Provisional personas and JTBD" },
  { id: "goals", title: "6 · Goals and non-goals" },
  { id: "opportunities", title: "7 · Opportunity tree" },
  { id: "requirements", title: "8 · Requirements" },
  { id: "flows", title: "9 · Flows and key screens" },
  { id: "metrics", title: "10 · Success metrics" },
  { id: "risks", title: "11 · Risks and open questions" },
  { id: "rollout", title: "12 · Rollout plan" },
  { id: "validation", title: "13 · Validation plan" },
  { id: "applicability", title: "14 · How this applies to real products" },
  { id: "appendix", title: "15 · Appendix" },
];

const THEMES: [string, string, string][] = [
  ["T1 — State opacity / uncertain status", "51 of 118", "3 platform families"],
  ["T2 — Reconciliation and support escalation", "57 of 118", "2 platform families"],
  ["T3 — Customer-controlled remediation", "25 of 118", "3 platform families"],
  ["T4 — Payout / settlement / access hold", "77 of 118", "3 platform families"],
  ["T5 — Subscription / involuntary churn / service loss", "42 of 118", "4 platform families"],
  ["T6 — Retry / duplicate / second-attempt risk", "19 of 118", "3 platform families"],
  ["T7 — Chasing / reminder burden / fatigue", "42 of 118", "4 platform families"],
  ["T8 — Concrete economic or relationship harm", "109 of 118", "4 platform families"],
];

const MUST_HAVES: [string, string, string][] = [
  ["M1", "Separate obligation, attempt, and later-event state. Never collapse pending or unknown into failed.", "State ambiguity 51 of 118; reconciliation 57 of 118"],
  ["M2", "Processor-approved eligibility and policy gates. Hard declines, risk blocks, holds, disputes, and unknown states route elsewhere.", "Retry / duplicate risk 19 of 118"],
  ["M3", "Unknown-state suppression, attempt lineage, and transport idempotency. No second debit while an outcome is unknown.", "Retry / duplicate risk 19 of 118"],
  ["M4", "Customer-controlled secure remediation for buyer-correctable cases only. No raw card data enters the product.", "Customer-controlled remediation 25 of 118"],
  ["M5", "One controlled communication action, one channel and frequency policy. Delivery, open, click, action, and settlement stay separate events.", "Chasing / reminder burden 42 of 118"],
  ["M6", "Outcome ledger linking first failure, attempt, customer action, support, refund, dispute, and eventual settlement.", "Economic / relationship harm 109 of 118"],
  ["M7", "Non-compensable safety guardrails: hard-decline or risk retry, duplicate settled charge, unknown-state second debit, privacy violation.", "Retry / duplicate risk 19 of 118"],
  ["M8", "Net recovery measurement after duplicate, refund, dispute, fee, and support-cost effects. Attempts remain diagnostics.", "Economic / relationship harm 109 of 118"],
  ["M9", "Audit trail and rollback: source, reason code, policy version, actor, action, consent state, outcome, and a disable flag.", "Reconciliation 57 of 118"],
];

const SHOULD_HAVES: [string, string][] = [
  ["S1", "Chasing-burden view — recovery contacts, messages, and operator actions per obligation cohort."],
  ["S2", "Separate payment churn from voluntary churn and service loss."],
  ["S3", "Policy-controlled grace period. Retry count never implicitly changes service access."],
  ["S4", "Privacy-minimized support packet with the obligation timeline and processor references."],
  ["S5", "Read-only UPI reconciliation in a later track, with no second debit."],
  ["S6", "Experiment instrumentation for assignment, eligibility, action, outcome, guardrail, and deviation records."],
];

const LATER: [string, string, string][] = [
  ["L1", "Cross-processor obligation connector and one trail", "H3 inconclusive — do not build until same-obligation fragmentation is validated"],
  ["L2", "Outbound international payout-exception recovery", "No comparable public rate; corridor-by-corridor validation required"],
  ["L3", "UPI merchant action or alternate initiation", "H7 supported at Low confidence; validate method-specific states before any debit"],
  ["L4", "Multi-channel recovery escalation", "Comparative channel effect unvalidated; start with one channel"],
  ["L5", "Merchant-controlled false-positive / risk tuning", "Target false-positive prevalence and risk ownership unknown"],
];

const EXCERPTS: [string, string, string][] = [
  ["V001", "“Later, I checked my bank account and found the money was never credited.”", "https://www.reddit.com/r/StartUpIndia/comments/1qdi9m1/upi_successful_payment_but_no_settlement_is_this"],
  ["V019", "“Meanwhile, a client order is stuck because I can’t use the advance, and the client is getting understandably frustrated.”", "https://www.reddit.com/r/indianstartups/comments/1xifsxl/razorpay_settlements_on_hold_for_25_days_despite"],
  ["V029", "“No withdrawal. No access. No transfer. No timeline.”", "https://www.reddit.com/r/buhaydigital/comments/1qom0h1/my_bad_experience_with_payoneer_a_real_warning"],
  ["V074", "“My recovery rate jumped from ~18% to over 40%.”", "https://www.reddit.com/r/SaaS/comments/1r3yx2h/i_was_losing_25_of_my_saas_revenue_to_expired"],
  ["V103", "“losing $200-$400 a month in failed charges”", "https://www.reddit.com/r/stripe/comments/1xor0rh/how_to_better_prevent_failed_payments"],
  ["V111", "“i feel like i’m basically giving these massive tech companies an interest-free loan while i scramble to pay production costs.”", "https://www.reddit.com/r/EventPlanners/comments/1qh3tce/sick_of_ticketing_platforms_holding_my_cash_until"],
];

const MARKET_EVIDENCE: [string, string, string, string][] = [
  ["SIZE-01", "False-decline value averaged 1.51% of annual e-commerce sales; nearly 60% of 200 US/UK merchants reported approval rates above 90%.", "US/UK mid-size and large merchants, USD 100M+ annual sales", "Not a small-merchant or freelancer rate, and not a project baseline"],
  ["SIZE-02", "11% average cross-border failure rate; 82% struggled to diagnose causes.", "300 payment/fraud executives", "Not freelancer inbound-payout prevalence"],
  ["SIZE-04", "Recovery of 53% after failed monthly payments versus about 23% after failed annual renewals.", "Recurly: 2,200 businesses and 76M subscribers", "Not a project target, and not one-off invoice behaviour"],
  ["SIZE-18", "Median 29.4% attempted recovery; 52% of eventual recoveries within three days; 90% within two weeks.", "Baremetrics Q3 2026: 203,756 attempted failures and 34,252 recoveries", "Not a target-segment baseline"],
  ["SIZE-15", "Checkout abandonment averages 70.22% across 50 studies, but 42% of 1,083 surveyed shoppers abandoned because they were “just browsing”.", "Baymard synthesis and survey", "Abandonment is not synonymous with failed-payment recovery"],
];

const HYPOTHESES: [string, string, string, string, string][] = [
  ["H1", "State opacity creates diagnostic work", "Supported", "Medium", "T1 51 of 118; T2 57 of 118"],
  ["H2", "Recurring cadence changes pain and recoverability", "Inconclusive", "Medium", "T5 42 of 118, including 33 of 36 SAAS; no comparable monthly/annual/one-off denominator"],
  ["H3", "Tool fragmentation is a real job", "Inconclusive", "Medium", "Reconciliation burden repeats, but same-obligation cross-processor fragmentation is not isolated"],
  ["H4", "Customer-controlled remediation for buyer-correctable cases", "Supported for buyer-correctable cases only", "Medium (need); Low–Medium (comparative efficacy)", "T3 25 of 118 across 3 platform families"],
  ["H5", "Most recoverable value arrives early", "Inconclusive", "Medium", "Adjacent sample supports front-loading; no recovered-value cohort denominator"],
  ["H6", "Net recovery and customer harm matter more than attempt volume", "Inconclusive", "Medium", "Outcome-visibility examples exist; the full net metric is not validated"],
  ["H7", "UPI requires reconciliation-first handling", "Supported", "Low", "UPI segment 27 of 118; 11 of 27 method-coded UPI-failure rows"],
  ["H8", "The economic trigger is cash-flow / support cost", "Supported", "Medium", "T8 109 of 118 across 4 platform families; prevalence and willingness to pay remain unknown"],
];

const SCREENS: [string, string, string][] = [
  ["Recovery Queue", "Find one logical obligation that needs a confirmed, safe next action — not a raw event log.", "M1, M2, M3, M7"],
  ["Obligation Detail", "Reconstruct one obligation without hiding uncertainty: timeline, gates, lineage, audit.", "M1, M3, M6, M7, M9"],
  ["Action Composer", "Choose only an allowlisted safe action; prohibited actions stay visible but disabled.", "M2, M3, M4, M5, M7, M9"],
  ["Customer Secure Update", "One customer-controlled correction with no raw card data in the console.", "M2, M4, M5, M7"],
  ["Outcome and Harm", "Obligation-level recovery status, merchant and customer effort, and guardrails.", "M6, M7, M8, S1, S2"],
];

const ROLLOUT: [string, string, string][] = [
  ["0 — Contract and baseline", "No customer exposure; freeze event mapping, policy version, denominator, window, metric plan, legal review, and stop authority.", "Can every relevant event map to one obligation and state?"],
  ["1 — Shadow", "Classification and proposed action only. No debit, no customer message.", "Does the selector match processor semantics and avoid unknown/hard/risk cases?"],
  ["2 — Dogfood", "Sandbox and simulated fixtures across decline, pending, hard, risk, duplicate, refund, dispute, and provider failure.", "Do state, idempotency, messaging, and rollback behave safely?"],
  ["3 — Limited live canary", "Small capped merchant set; only pre-approved buyer-correctable customer action.", "Does live settlement, duplicate prevention, messaging, and rollback behave safely?"],
  ["4 — Randomized pilot", "Persistently assign eligible merchants to current native workflow versus proposed workflow.", "Does proposed recovery improve net value without harm?"],
  ["5 — Canary expansion", "Expand only after the pilot gate; preserve concurrent control and feature flag.", "Is the result stable by segment, cadence, reason, and maturity?"],
  ["6 — Broad release or stop", "Document scale, cleanup, support, legal, and measurement ownership.", "DRI decision: scale, narrow, or stop"],
];

const KILLS: [string, string, string][] = [
  ["Duplicate or unknown-state second debit", "Any confirmed duplicate or policy violation", "Stop money movement; disable flag; preserve evidence; notify DRI, risk, support"],
  ["Hard / risk-block retry", "Any automatic attempt in a prohibited state", "Stop variant; fix policy; review all affected obligations"],
  ["Net recovery", "Primary rule fails or materially deteriorates versus control", "Pause; revert if safety or value case is no longer credible"],
  ["Dispute / refund / complaint", "Any non-compensable harm breach or credible severe-theme spike", "Disable variant; route cases; preserve mature-cohort evidence"],
  ["Message fatigue / opt-out", "Frequency-cap, suppression, or complaint guardrail fails", "Stop sends; honour opt-out; review template and channel"],
  ["Data integrity", "Missing or duplicate event lineage, or sample-ratio mismatch", "Stop analysis and exposure; repair instrumentation before continuing"],
];

const COMPANIES: [string, string, string][] = [
  ["Stripe", "Processor-native retries, decline classification, customer emails and update actions, recovery analytics, risk controls, idempotency, dispute metrics.", "Use as the benchmark contract. Do not recreate Smart Retries as a generic button; prove incremental value against native recovery."],
  ["Toast", "A declined or errored card cannot be reprocessed — the operator must collect another form of payment. Deposits have their own decision tree.", "Apply as a state-first and support-packet benchmark: name the state, preserve the obligation, collect another method, prepare the evidence support requests."],
  ["Affirm", "The `onFail` callback combines shopper exit, cancellation, and decline, so it is a recovery trigger rather than a retryability decision.", "Separate shopper intent from processor outcome, and never present a duplicate application while the prior state is processing."],
  ["Sardine", "Approve, step-up, hold, decline, route, review, and payout controls with structured reason codes and audit trails.", "Treat risk as a non-compensable guardrail. Never offer a merchant override that bypasses risk policy."],
  ["Twilio", "Message states, opt-out and suppression, delivery and engagement events, and duplicate-aware delivery. It does not decide payment retryability.", "Keep communication retry and payment retry as separate loops; link message state, customer action, and payment outcome back to one obligation."],
  ["Instacart", "Terms authorize retry or backup-method charging for amounts that may include adjustments, replacements, and tips, with the shopper liable.", "Apply as an obligation-graph and customer-control benchmark, not as evidence that a small merchant needs a universal layer."],
];

/**
 * Citation groups render as individually-wrapping tokens so a long group can
 * break across lines on narrow viewports instead of forcing horizontal scroll.
 */
function Cites({ group }: { group: string }) {
  return (
    <span className="prd-cites">
      {group.split(/(?=\[)/).map((token, index) => (
        <span className="prd-cites-item" key={`${token}-${index}`}>
          {token}
        </span>
      ))}
    </span>
  );
}

export default function PrdPage() {
  return (
    <main className="prd-shell">
      <header className="prd-topbar">
        <div className="prd-topbar-inner">
          <a href="/" className="prd-back">
            &larr; Portfolio
          </a>
          <span className="prd-brand">PRD — Obligation Recovery Console</span>
          <a href="/failed-payment-recovery" className="prd-back">
            Case study
          </a>
        </div>
      </header>

      <div className="prd-layout">
        <aside className="prd-toc" aria-label="PRD sections">
          <p className="prd-toc-title">Contents</p>
          <ol>
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ol>
          <div className="prd-toc-meta">
            <p>
              <strong>Owner</strong> Aryan Gahlot
            </p>
            <p>
              <strong>Version</strong> 1.0 — 17 Dec 2026
            </p>
            <p>
              <strong>Status</strong> Evidence-backed product hypothesis. Baselines and performance targets remain TBD.
            </p>
            <p>
              <strong>External artifacts</strong>{" "}
              <a href="https://app.notion.com/p/43939c37ea8381d39316f648d5f8f6b3?pvs=204" target="_blank" rel="noopener noreferrer">
                Notion PRD
              </a>
              {" · "}
              <a href="https://www.figma.com/board/zccj0u1McI88k1f4D8yuG2" target="_blank" rel="noopener noreferrer">
                FigJam Flows
              </a>
              {" · "}
              <a href="https://www.figma.com/design/5iGgzQw76dgytjW7DTM8mw" target="_blank" rel="noopener noreferrer">
                Figma Prototype
              </a>
            </p>
          </div>
        </aside>

        <article className="prd-body">
          <section id="tldr">
            <p className="prd-kicker">Section 1</p>
            <h1>TL;DR</h1>
            <p className="prd-lede">
              <strong>Finding:</strong> Across 118 coded public accounts (VoC), state ambiguity appears in{" "}
              <strong>51 of 118</strong>, manual reconciliation or support escalation in{" "}
              <strong>57 of 118</strong>, and concrete economic or relationship harm in{" "}
              <strong>109 of 118</strong>.
            </p>
            <p>
              <strong>Problem:</strong> For incoming recurring collection, small operators often know that money did not arrive,
              but cannot reliably identify the true obligation state or a safe next action; they reconstruct timelines, chase
              customers, and absorb delay or duplication risk.
            </p>
            <p>
              <strong>Proposal:</strong> Define a discovery-grade, single-processor workflow for recurring collection: show the
              true state, choose only a processor-approved action, hand customer correction back to the customer, reconcile
              idempotently, and report net recovery plus harm.
            </p>
            <p>
              <strong>Decision requested:</strong> approve this PRD and a read-only prototype specification only; do not approve
              live customer exposure until the pilot cell, processor contract, baseline, legal review, and real validation calls
              are complete.
            </p>
            <p className="prd-note">
              <strong>Evidence and risk:</strong> VoC themes are Medium confidence. Adjacent research supports mechanisms but supplies
              no target prevalence, baseline, or willingness to pay, while cross-processor fragmentation, timing, and net-metric
              demand remain inconclusive.
            </p>
          </section>

          <section id="background">
            <p className="prd-kicker">Section 2</p>
            <h2>Background and problem statement</h2>
            <h3>2.1 The recovery lifecycle</h3>
            <p>
              A payment attempt is not the same as a payment obligation. An order, invoice, subscription renewal, event ticket,
              or scheduled collection can remain open after authorization, capture, settlement, payout, or customer action have
              reached different states. A failed attempt may be retried, reconciled, paid by another method, manually completed,
              refunded, disputed, or written off. <Cites group="[PAY-04][PAY-08][PAY-09][MET-03]" />
            </p>
            <p>The product problem is the gap between a processor event and the operator&rsquo;s safe next action:</p>
            <ol>
              <li>
                the operator cannot reliably distinguish decline, pending/unknown, risk block, no attempt, processing error,
                payout delay, or dispute;
              </li>
              <li>
                the operator cannot preserve one obligation-level trail across attempts, customer actions, support requests, and
                eventual settlement;
              </li>
              <li>the customer may receive an inaccurate or repetitive request for action; and</li>
              <li>
                the operator cannot readily distinguish gross recovery from net value after duplicates, refunds, disputes, fees,
                or support effort. <Cites group="[PAY-03][MET-03][MET-07][MET-09]" />
              </li>
            </ol>
            <h3>2.2 Why this matters</h3>
            <p>
              The VoC corpus shows the same operational pattern across distinct contexts: an India small merchant saw successful
              UPI indicators and a UTR but received no credit (V001); a recurring-revenue operator could not tell whether retries
              worked or whether subscriptions had disappeared (V096); an international freelancer described weeks of income being
              held with no release timeline (V029); an event organizer described ticket proceeds held until three days after the
              event (V111). <Cites group="[Medium][V001][V029][V096][V111]" />
            </p>
            <p className="prd-note">
              These are not prevalence estimates. They demonstrate that the recovery work exists in the corpus and differs by
              failure locus. International payout exceptions, ordinary receivables, disputes, compliance restoration, and UPI
              reconciliation are separate discovery branches, not evidence for this incoming recurring-collection hypothesis.
            </p>
            <h3>2.3 Product boundary</h3>
            <p>
              The first product hypothesis is an <strong>Obligation Recovery Console</strong> for one merchant segment, one
              geography, one processor with complete status events, and one recurring collection method. It must classify the true
              state before recommending an action, preserve one logical obligation and attempt lineage, use processor-approved
              eligibility, offer a secure customer-controlled remediation where eligible, suppress all money movement while state is
              unknown, record eventual settlement and later leakage, and make customer harm and operator effort visible.
              <Cites group="[MET-03][MET-04][MET-06][MET-07][PAY-03][PAY-04][PAY-10]" />
            </p>
            <p>
              This boundary deliberately excludes a second processor, outbound payout exceptions, dispute recovery,
              compliance/account restoration, raw card-data storage, and universal retry logic.
            </p>
          </section>

          <section id="evidence">
            <p className="prd-kicker">Section 3</p>
            <h2>Evidence</h2>
            <h3>3.1 Market and domain evidence</h3>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Finding</th>
                    <th>Population and denominator</th>
                    <th>What it does not support</th>
                    <th>Source</th>
                  </tr>
                </thead>
                <tbody>
                  {MARKET_EVIDENCE.map((row) => (
                    <tr key={row[0]}>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                      <td>{row[3]}</td>
                      <td>
                        <span className="prd-cite">{row[0]}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="prd-note">
              <strong>Market-evidence conclusion:</strong> failed-payment recovery can be material and cadence-sensitive in adjacent
              populations, but no external rate can become this project&rsquo;s baseline or target. No comparable public
              international-freelancer payout failure rate was found at all.
            </p>

            <h3>3.2 Public accounts (VoC) evidence</h3>
            <p>
              The corpus contains <strong>118</strong> coded public accounts: <code>UPI</code>{" "}
              <strong>27 of 118</strong>, <code>INTL</code> <strong>43 of 118</strong>, <code>SAAS</code>{" "}
              <strong>36 of 118</strong>, <code>TREAS</code> <strong>11 of 118</strong>, and <code>OTHER</code>{" "}
              <strong>1 of 118</strong>. Platform families are Reddit <strong>112 of 118</strong>, G2 <strong>3 of 118</strong>,
              Capterra <strong>2 of 118</strong>, and Indie Hackers <strong>1 of 118</strong>. These are corpus counts, not
              population percentages.
            </p>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Theme</th>
                    <th className="prd-num">Coded accounts</th>
                    <th className="prd-num">Platform families</th>
                    <th>Strength</th>
                  </tr>
                </thead>
                <tbody>
                  {THEMES.map((row) => (
                    <tr key={row[0]}>
                      <td>{row[0]}</td>
                      <td className="prd-num">
                        <strong>{row[1]}</strong>
                      </td>
                      <td className="prd-num">{row[2]}</td>
                      <td>Medium</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="prd-note">
              Theme thresholds are pre-declared: Medium requires at least 5 accounts across at least 2 platform families; High
              requires at least 10 across at least 3 plus supporting primary quantitative research. No theme earns High for the
              target segment because the quantitative sources are adjacent and the corpus is complaint-biased.
            </p>

            <h3>3.3 Verified excerpts</h3>
            <p>Every excerpt below was checked against its retrieved public source and is shorter than 25 words.</p>
            <ul className="prd-quotes">
              {EXCERPTS.map((row) => (
                <li key={row[0]}>
                  <blockquote>{row[1]}</blockquote>
                  <p>
                    <span className="prd-vid">{row[0]}</span>{" "}
                    <a href={row[2]} target="_blank" rel="noreferrer noopener">
                      Public source
                    </a>
                  </p>
                </li>
              ))}
            </ul>
            <p className="prd-note">
              V074 and V103 are single public accounts, not benchmarks. V074 reports one operator&rsquo;s recovery changing after a
              switch from email sequences to immediate SMS with a direct card-update link; V103 reports one operator&rsquo;s monthly
              loss. Neither establishes an effect size.
            </p>

            <h3>3.4 Hypothesis judgments</h3>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Hypothesis</th>
                    <th>Judgment</th>
                    <th>Confidence</th>
                    <th>Evidence basis</th>
                  </tr>
                </thead>
                <tbody>
                  {HYPOTHESES.map((row) => (
                    <tr key={row[0]}>
                      <td>
                        <strong>{row[0]}</strong> — {row[1]}
                      </td>
                      <td>{row[2]}</td>
                      <td>{row[3]}</td>
                      <td>{row[4]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="prd-note">
              <strong>Evidence boundary:</strong> market evidence and public-account evidence are separate types. VoC counts are not
              market percentages, incidence rates, causal estimates, baselines, targets, pricing evidence, or willingness-to-pay
              evidence.
            </p>
          </section>

          <section id="limitations">
            <p className="prd-kicker">Section 4</p>
            <h2>Evidence limitations</h2>
            <div className="prd-two-col">
              <div className="prd-panel">
                <h3>4.1 What the evidence can support</h3>
                <ul>
                  <li>How public accounts described diagnosis, workarounds, cost, emotion, and desired outcomes.</li>
                  <li>Repeated themes, when they meet the pre-declared account/platform threshold.</li>
                  <li>Mechanisms, incumbent behaviour, regulatory constraints, and metric definitions.</li>
                  <li>
                    The documented behaviour of a named processor product — not independent effectiveness of that product.
                  </li>
                </ul>
              </div>
              <div className="prd-panel">
                <h3>4.2 What the evidence cannot support</h3>
                <ul>
                  <li>Prevalence, incidence, or market share in the target segment.</li>
                  <li>Revenue at risk, TAM, or a defensible project baseline.</li>
                  <li>Causal uplift from retries, card updates, messages, alternate methods, or support.</li>
                  <li>Technical truth about a decline without processor or bank records.</li>
                  <li>Willingness to pay, pricing, or purchase behaviour.</li>
                  <li>
                    Generalization to offline, cash-heavy, non-English, or under-represented merchant workflows.
                  </li>
                </ul>
              </div>
            </div>
            <h3>4.3 Known biases</h3>
            <ul>
              <li>Complaint self-selection overweights unresolved or emotionally salient incidents.</li>
              <li>Reddit accounts are 112 of 118; community diversity is not platform-family diversity.</li>
              <li>Offline Indian merchants, cash, handwritten ledgers, agents, and relationship-based repayment are under-represented.</li>
              <li>Review content may be coordinated, incentivized, copied, or strategically selected.</li>
              <li>Recent threads may have incomplete outcomes; older or deleted material can disappear.</li>
              <li>Public accounts may omit cause, final state, amount, or resolution.</li>
              <li>Exact URL dedupe removes direct copies but not every paraphrased repost.</li>
              <li>Coder confidence describes row clarity, not market certainty.</li>
            </ul>
          </section>

          <section id="personas">
            <p className="prd-kicker">Section 5</p>
            <h2>Provisional personas and jobs-to-be-done</h2>
            <p className="prd-note">
              <strong>Persona status:</strong> every persona below is <strong>evidence-informed, pending validation</strong>. It is a
              behavioural context inferred from coded public accounts (VoC), not a validated individual, demographic, or market
              segment. Names, photos, biographies, and invented quotes are intentionally omitted.
            </p>
            <div className="prd-persona">
              <h3>Persona A — Recurring-revenue operator <span className="prd-tag">pilot context</span></h3>
              <p>
                <strong>Evidence context:</strong> 26 of 36 <code>SAAS</code> accounts describe incoming recurring renewals.
                <Cites group="[V073–V079, V081–V083, V086–V088, V090–V093, V095–V098, V100–V102, V104, V105]" />
              </p>
              <p>
                <strong>Job-to-be-done:</strong> when a recurring renewal fails, I want to know the true payment state and give the
                customer one safe way to correct the method, so I can preserve a subscription that still has value without turning
                recovery into repeated manual work.
              </p>
              <dl className="prd-kv">
                <dt>Functional</dt>
                <dd>Accurate state, eligible action, attempt lineage, and eventual settlement.</dd>
                <dt>Emotional</dt>
                <dd>Confidence that a silent failure will not disappear into churn.</dd>
                <dt>Social</dt>
                <dd>Remain a reliable service provider without blaming the customer.</dd>
                <dt>Push / Pull</dt>
                <dd>Expired cards, insufficient funds, generic declines, silent retries &rarr; one actionable state, one secure correction path, measurable recovery.</dd>
                <dt>Anxieties</dt>
                <dd>Duplicate charge, customer surprise, privacy, false recovery claims.</dd>
                <dt>Current habits</dt>
                <dd>Processor retry, automated email, daily billing-data check, manual follow-up. <Cites group="[V079][V082][V091][V095][V097]" /></dd>
              </dl>
            </div>
            <div className="prd-persona">
              <h3>
                Persona B — India small-merchant reconciliation lead{" "}
                <span className="prd-tag prd-tag-alt">secondary discovery persona</span>
              </h3>
              <p>
                <strong>Evidence context:</strong> the <code>UPI</code> segment contains 27 of 118 accounts, but only 11 of 27 are
                method-coded UPI-failure rows. This persona is a discovery context, not the pilot persona.
              </p>
              <p>
                <strong>Job-to-be-done:</strong> when an incoming payment or settlement looks incomplete, I want to distinguish
                pending, failed, credited, and held money and route only confirmed cases, so I can keep taking payments and close the
                day without a second debit or customer conflict.
              </p>
            </div>
            <div className="prd-persona">
              <h3>
                Persona C — Cross-border payment operator{" "}
                <span className="prd-tag prd-tag-alt">secondary discovery persona, not pilot scope</span>
              </h3>
              <p>
                <strong>Evidence context:</strong> the <code>INTL</code> segment contains 43 of 118 accounts, with payout/settlement
                holds in 42 of 43 and state opacity in 26 of 43 — but the segment mixes provider holds, client nonpayment, disputes,
                and account restrictions.
              </p>
              <p>
                <strong>Job-to-be-done:</strong> when international client money is delayed, held, or unclear, I want to know who owns
                the exception and whether the funds can still move, so I can meet my own commitments without paying repeated fees or
                weakening client privacy.
              </p>
            </div>
          </section>

          <section id="goals">
            <p className="prd-kicker">Section 6</p>
            <h2>Goals, non-goals, and why I am not building X</h2>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Goal</th>
                    <th>Success behaviour</th>
                    <th>Evidence</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>G1</strong> — Make the true state visible
                    </td>
                    <td>The operator sees one reconciled state and safe next action for an eligible obligation.</td>
                    <td>H1; T1 51 of 118; T2 57 of 118</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>G2</strong> — Recover through an eligible action
                    </td>
                    <td>Buyer-correctable cases use customer correction; processor-approved transient cases may use a bounded retry.</td>
                    <td>H4; T3 25 of 118</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>G3</strong> — Prevent duplicate or misleading collection
                    </td>
                    <td>No second debit while a prior outcome is unknown; no hard/risk-block retry; one idempotent obligation trail.</td>
                    <td>T6 19 of 118</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>G4</strong> — Prove net merchant value and operator burden
                    </td>
                    <td>Report eventual net recovery, time, customer effort, support effort, and mature leakage separately.</td>
                    <td>H6 inconclusive; T7 42 of 118</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>G5</strong> — Learn one segment deeply
                    </td>
                    <td>Validate cadence, native-workflow counterfactual, timing, and net metric in the pilot cohort.</td>
                    <td>H2 / H3 / H5 / H6 inconclusive</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h3>6.2 Non-goals</h3>
            <div className="prd-two-col">
              <div className="prd-panel">
                <ul>
                  <li>
                    <strong>A new payment gateway or card-on-file store</strong> — existing processors own rails, tokenization,
                    mandates, and settlement.
                  </li>
                  <li>
                    <strong>A universal retry button</strong> — processor reason semantics, consent, risk, and mandate rules differ;
                    pending is not failure.
                  </li>
                  <li>
                    <strong>A cross-processor control plane</strong> — H3 is inconclusive; processor-native tools already own much of
                    the workflow.
                  </li>
                  <li>
                    <strong>An outbound international-payout recovery engine</strong> — no comparable public rate exists.
                  </li>
                </ul>
              </div>
              <div className="prd-panel">
                <ul>
                  <li>
                    <strong>A dispute / chargeback workflow</strong> — a dispute reverses settled money and belongs to evidence and
                    representment.
                  </li>
                  <li>
                    <strong>A false-positive or fraud-threshold tuner</strong> — target false-positive prevalence is unknown; risk
                    owners retain loss appetite.
                  </li>
                  <li>
                    <strong>A generic invoice-reminder tool</strong> — reminders do not reconcile a failed charge or prevent a
                    duplicate debit.
                  </li>
                  <li>
                    <strong>A multi-channel message ladder</strong> — comparative channel effectiveness is unvalidated.
                  </li>
                </ul>
              </div>
            </div>
            <p className="prd-note">
              <strong>Why I am not building X:</strong> the strongest recurring public-account demand is understand, act, and measure
              safely, not maximum automation. V074, V078, and V102 show that processor-native recovery can work; V016 and V019 show
              that evidence assembly can unblock a hold without another debit; V007 and V011 show that an alternate UPI initiation
              route can work. <Cites group="[V007][V011][V016][V019][V074][V078][V102]" />
            </p>
          </section>

          <section id="opportunities">
            <p className="prd-kicker">Section 7</p>
            <h2>Opportunity tree and prioritization</h2>
            <p>
              Desired outcome: <em>net recovered eligible obligation value, without duplicate debits, disputes, complaints, fatigue,
              or unsafe risk overrides.</em> The first three opportunities form one closed loop — state determines the action, the
              action produces a measurable customer/payment outcome, and mature outcomes feed the next decision.
            </p>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Opportunity</th>
                    <th>VoC evidence and corpus readiness</th>
                    <th>Mechanism evidence</th>
                    <th>Target-demand judgment</th>
                    <th>Pilot decision</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>O1</strong> — State, eligibility, and next action
                    </td>
                    <td>T1 51 of 118 across 3 platform families; T2 57 of 118 across 2 &rarr; 3/3</td>
                    <td>Strong primary processor documentation</td>
                    <td>H1 supported / Medium</td>
                    <td>Core candidate; select exact processor and cell</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>O2</strong> — Customer-controlled remediation
                    </td>
                    <td>T3 25 of 118 across 3 platform families &rarr; 3/3</td>
                    <td>Strong first-party customer-remediation behaviour</td>
                    <td>H4 supported for buyer-correctable cases / Medium</td>
                    <td>Core candidate, eligible states only</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>O3</strong> — Chasing burden and outcome visibility
                    </td>
                    <td>T7 42 of 118 across 4 &rarr; burden 3/3; outcome subset 7 of 118 across 2 &rarr; net metric 2/3</td>
                    <td>Outcome definitions documented; target reporting need is not</td>
                    <td>Burden supported / Medium; net metric inconclusive / Medium</td>
                    <td>Instrument burden; validate net metric</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>O4</strong> — Support-ready evidence packet
                    </td>
                    <td>Narrow packet subset 3 of 118 &rarr; 1/3</td>
                    <td>Toast documents a detailed support packet</td>
                    <td>Unresolved</td>
                    <td>Should; validate artifact use</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>O5</strong> — UPI reconciliation-first
                    </td>
                    <td>UPI reconciliation 14 of 27; state opacity 9 of 27; one platform family &rarr; 1/3</td>
                    <td>Strong RBI/NPCI and processor constraints</td>
                    <td>H7 supported / Low</td>
                    <td>Read-only later track; validate first</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>O6</strong> — Cross-processor trail
                    </td>
                    <td>H3 inconclusive; no isolated same-obligation count &rarr; 0/3</td>
                    <td>Boundary documented, demand not established</td>
                    <td>H3 inconclusive / Medium</td>
                    <td>Defer</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="prd-note">
              <strong>This is not RICE.</strong> Reach, market impact, and effort remain unmeasured, so a fake RICE score would be
              misleading. A corpus-readiness score is not a prevalence score, target, or priority by itself.
            </p>
          </section>

          <section id="requirements">
            <p className="prd-kicker">Section 8</p>
            <h2>Requirements</h2>
            <h3>8.1 Must-have requirements for the pilot</h3>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Requirement and acceptance behaviour</th>
                    <th>VoC evidence</th>
                  </tr>
                </thead>
                <tbody>
                  {MUST_HAVES.map((row) => (
                    <tr key={row[0]}>
                      <td>
                        <strong>{row[0]}</strong>
                      </td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3>8.2 Should-have requirements</h3>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Requirement</th>
                  </tr>
                </thead>
                <tbody>
                  {SHOULD_HAVES.map((row) => (
                    <tr key={row[0]}>
                      <td>
                        <strong>{row[0]}</strong>
                      </td>
                      <td>{row[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3>8.3 Later hypotheses</h3>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Later capability</th>
                    <th>Evidence status and gate</th>
                  </tr>
                </thead>
                <tbody>
                  {LATER.map((row) => (
                    <tr key={row[0]}>
                      <td>
                        <strong>{row[0]}</strong>
                      </td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="prd-note">
              <strong>Requirement quality gate:</strong> this PRD defines product behaviour, not the selected processor&rsquo;s event
              contract. Before implementation, every must and should requirement must have a processor mapping, a data-contract
              owner, an acceptance test, a metric/guardrail mapping, and a rollback behaviour. If a requirement cannot identify the
              confirmed state it acts on, the obligation it updates, and how duplicate processing is prevented, it is not ready to
              build.
            </p>
          </section>

          <section id="flows">
            <p className="prd-kicker">Section 9</p>
            <h2>User flows and key screens</h2>
            <p>
              The merchant flow is: processor event &rarr; reconcile status and reason &rarr; if unknown or pending, record unknown
              and suppress money movement; if processor-approved eligible, evaluate and record eligibility, then either hand a
              customer-controlled correction back to the customer or take a processor-approved bounded retry; then link the outcome
              to the original obligation and report recovered, unresolved, or a distinct disposition. Customer flow states are
              failure received &rarr; consent checked &rarr; suppressed or notice prepared &rarr; link opened &rarr; action completed,
              abandoned, or declined &rarr; processing &rarr; recovered, duplicate-suspected, or unresolved.
            </p>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Screen</th>
                    <th>Purpose</th>
                    <th>Requirements</th>
                  </tr>
                </thead>
                <tbody>
                  {SCREENS.map((row) => (
                    <tr key={row[0]}>
                      <td>
                        <strong>{row[0]}</strong>
                      </td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="prd-note">
              The five screens are specified and traceable; the click-through build and usability test are the next step. The current
              simulation is a local-state walkthrough of the written specification, with all usability results marked PENDING.
            </p>
          </section>

          <section id="metrics">
            <p className="prd-kicker">Section 10</p>
            <h2>Success metrics</h2>
            <h3>10.1 North star hypothesis</h3>
            <p className="prd-lede">
              <strong>Net recovered eligible-obligation value rate</strong> = net settled value recovered from eligible failed
              obligations inside the declared recovery window &divide; original value of eligible failed obligations in the
              first-failure cohort.
            </p>
            <p>
              The unit is the logical payment obligation, never a raw attempt. Report both amount and obligation rates. The
              formula follows Stripe&rsquo;s obligation-based recovery analytics and the project measurement model; it is a hypothesis,
              not an approved benchmark. <Cites group="[MET-03][PAY-04][SIZE-18]" />
            </p>
            <p>
              <strong>Baseline:</strong> the concurrent randomized control is the causal baseline. A pre-period is used only for
              variance, instrumentation validation, and context. The eligibility rule and both denominators are frozen before
              treatment assignment. <strong>Target range: TBD / PLACEHOLDER</strong> until a representative baseline, variance,
              recovery window, and minimum detectable effect exist.
            </p>
            <p>
              Report two linked views: (a) all processor-confirmed first failures for overall recovery and coverage, and (b) the
              pre-treatment eligible subset for treatment effect. Eligibility may not be selected or reinterpreted after treatment.
            </p>
            <h3>10.2 Input and diagnostic metrics</h3>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Definition</th>
                    <th>Decision use</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Eligibility rate</td>
                    <td>Eligible failed obligations &divide; processor-confirmed failed obligations in the first-failure cohort</td>
                    <td>Tests whether the product sees actionable cases only</td>
                  </tr>
                  <tr>
                    <td>Action execution rate</td>
                    <td>Eligible obligations with an executed eligible action &divide; eligible obligations</td>
                    <td>Separates selection from execution</td>
                  </tr>
                  <tr>
                    <td>Customer action completion</td>
                    <td>Customer-completed method update or alternate-path action &divide; eligible customer-action cases</td>
                    <td>Measures customer effort</td>
                  </tr>
                  <tr>
                    <td>Time to first safe action</td>
                    <td>Time from first failure to eligible action or customer request</td>
                    <td>Tests the H5 timing hypothesis</td>
                  </tr>
                  <tr>
                    <td>Time to recovery</td>
                    <td>Time from first failure to linked settlement</td>
                    <td>Diagnostic and segment variable</td>
                  </tr>
                  <tr>
                    <td>Reconciliation / support burden</td>
                    <td>Merchant recovery contacts and operator actions per eligible obligation</td>
                    <td>Measures T7 burden</td>
                  </tr>
                  <tr>
                    <td>In-recovery share</td>
                    <td>Eligible obligations not yet terminal &divide; eligible obligations</td>
                    <td>Separates immature from mature cohorts</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <h3>10.3 Guardrails</h3>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Guardrail</th>
                    <th>Target range or constraint</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Duplicate settled charges</td>
                    <td>No increase versus concurrent control; any confirmed duplicate triggers investigation</td>
                  </tr>
                  <tr>
                    <td>Hard-decline / risk-block retry attempts</td>
                    <td>
                      <strong>0 permitted by policy</strong>
                    </td>
                  </tr>
                  <tr>
                    <td>Unknown-state second debits</td>
                    <td>
                      <strong>0 permitted by policy</strong>
                    </td>
                  </tr>
                  <tr>
                    <td>Disputes / refunds after recovery</td>
                    <td>No increase versus control; report mature cohorts</td>
                  </tr>
                  <tr>
                    <td>Complaint / contact rate</td>
                    <td>No increase versus control</td>
                  </tr>
                  <tr>
                    <td>Customer fatigue</td>
                    <td>No increase versus control; opt-out suppression must hold</td>
                  </tr>
                  <tr>
                    <td>Processing error / latency</td>
                    <td>No material deterioration versus control</td>
                  </tr>
                  <tr>
                    <td>Privacy violations</td>
                    <td>
                      <strong>0 permitted by policy</strong>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="prd-note">
              For every non-zero guardrail, the pilot must freeze a numeric tolerance, numerator, denominator, maturity window,
              confidence-bound rule, and owner before exposure; the current &ldquo;no increase&rdquo; wording is not yet a numeric
              decision rule. Absolute-zero guardrails stop immediately on any confirmed breach.
            </p>
          </section>

          <section id="risks">
            <p className="prd-kicker">Section 11</p>
            <h2>Risks, assumptions, dependencies, and open questions</h2>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Risk</th>
                    <th>Severity / confidence</th>
                    <th>Mitigation and stop condition</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Duplicate debit or collection while a prior outcome is pending</td>
                    <td>Critical / High</td>
                    <td>Unknown-state suppression, one idempotency key, attempt lineage; stop money movement on any confirmed duplicate</td>
                  </tr>
                  <tr>
                    <td>Unsafe retry of a hard decline, risk block, or held case</td>
                    <td>Critical / High</td>
                    <td>Processor allowlist only; hard/risk/held states never enter generic retry</td>
                  </tr>
                  <tr>
                    <td>Inaccurate customer message harms trust or triggers a second charge</td>
                    <td>High / Medium</td>
                    <td>One accurate processor-hosted action; suppression; message/customer outcome linked separately from payment state</td>
                  </tr>
                  <tr>
                    <td>Merchant overestimates recovery or ignores mature leakage</td>
                    <td>High / Medium</td>
                    <td>Mature-cohort reporting; mature disputes and refunds as non-compensable guardrails</td>
                  </tr>
                  <tr>
                    <td>Cross-processor scope raises contract and engineering risk without validated demand</td>
                    <td>High / Medium</td>
                    <td>One processor for pilot; require L1 evidence gate before expansion</td>
                  </tr>
                  <tr>
                    <td>UPI state timing or PSP/bank rules are treated as universal</td>
                    <td>High / Low</td>
                    <td>Read-only reconciliation first; exact PSP/bank path; no generic debit or timing</td>
                  </tr>
                  <tr>
                    <td>Communications consent, opt-out, quiet hours, or sender rules are incomplete</td>
                    <td>High / Medium</td>
                    <td>Launch-market legal review; suppression-first scheduler; one channel and template</td>
                  </tr>
                  <tr>
                    <td>Complaint corpus overstates prevalence and severity</td>
                    <td>Medium / High</td>
                    <td>Keep VoC and market evidence separate; validate with real calls and survey; never infer incidence</td>
                  </tr>
                  <tr>
                    <td>Practitioner-native recovery is sufficient</td>
                    <td>Medium / Medium</td>
                    <td>Pilot must compare against current native behaviour; stop if there is no incremental net value</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="prd-note">
              <strong>Risk ownership:</strong> the Product DRI owns value and scope; Payments Engineering owns state and idempotency;
              Risk owns fraud, dispute, and false-positive policy; Legal/Compliance owns mandate, communications, privacy, and launch
              configuration; Support owns customer-harm escalation; Analytics owns metric cards and experiment integrity. Safety
              stops do not require efficacy evidence.
            </p>
            <h3>11.4 Open questions</h3>
            <ul>
              <li>Which first segment and recurring collection method have a repeatable, comparable failure job?</li>
              <li>Which processor and account configuration provide complete status and attempt events?</li>
              <li>What does the processor already do, and where did its native path fail?</li>
              <li>Is the operator&rsquo;s primary failure at collection, settlement, payout, or service access?</li>
              <li>Which customer action and channel are least burdensome in the chosen segment?</li>
              <li>What counts as net recovery, and which costs are non-compensable?</li>
              <li>Which recovery window and maturity period are appropriate by cadence?</li>
              <li>Which legal and communications controls apply to the launch configuration?</li>
              <li>Is cross-processor fragmentation present in the same obligation episode?</li>
            </ul>
          </section>

          <section id="rollout">
            <p className="prd-kicker">Section 12</p>
            <h2>Rollout plan</h2>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Stage</th>
                    <th>Audience and behaviour</th>
                    <th>Exit gate</th>
                  </tr>
                </thead>
                <tbody>
                  {ROLLOUT.map((row) => (
                    <tr key={row[0]}>
                      <td>
                        <strong>{row[0]}</strong>
                      </td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h3>12.3 Kill and rollback criteria</h3>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Signal</th>
                    <th>Precommitted trigger</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {KILLS.map((row) => (
                    <tr key={row[0]}>
                      <td>{row[0]}</td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="prd-note">
              On kill: disable the feature flag, stop retries and messages, preserve logs, notify the DRI, risk, and support owners,
              reconcile affected obligations, and state whether a restart is allowed. A restart requires root-cause correction,
              regression and contract tests, metric-card review, and written approval; efficacy evidence is not required for a safety
              restart.
            </p>
          </section>

          <section id="validation">
            <p className="prd-kicker">Section 13</p>
            <h2>Validation plan</h2>
            <p>
              This validation layer targets the weakest hypotheses: H2 cadence, H3 tool fragmentation, H5 timing, and H6 net
              outcome/harm. It also verifies H1&rsquo;s state boundary and H8&rsquo;s economic trigger. The allocation below is a
              <strong> planning target, not evidence</strong>.
            </p>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Planned allocation</th>
                    <th>Context</th>
                    <th>Primary hypotheses</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>3</td>
                    <td>Recurring-revenue operators with a recent failed renewal</td>
                    <td>H2, H5, H6, H8</td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>Monthly subscription operator with a recovered event</td>
                    <td>H5</td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>Annual or one-off invoice operator</td>
                    <td>H2</td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>India UPI small merchant</td>
                    <td>H1, H7</td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>International freelancer with a provider hold</td>
                    <td>H3, H8</td>
                  </tr>
                  <tr>
                    <td>1</td>
                    <td>Recurring operator using a second tool for billing or support</td>
                    <td>H3, H6</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              <strong>Plan status:</strong> 8 behaviour-focused validation calls are planned within the approved 5&ndash;8 range.{" "}
              <strong>No call has occurred and no call contributes evidence to this PRD.</strong> The call kit contributes zero current
              counts, themes, quotes, or findings.
            </p>
            <p>
              <strong>Pre-registered decision rules:</strong> H2 becomes supported only if at least 3 calls document a repeatable
              cadence difference; H3 only if at least 2 calls document the same obligation crossing at least 2 tools with measurable
              cost; H5 only if at least 3 recovered events expose comparable time-to-recovery data; and H6 only if at least 3
              operators use or explicitly calculate a net recovery/harm measure. Otherwise the hypothesis remains inconclusive.
              These are project decision rules, not empirical claims.
            </p>
            <h3>13.3 Behaviour-based survey</h3>
            <p>
              The survey tests whether the recurring behaviour found in public accounts and real calls appears beyond recruited
              cases. It asks about recent behaviour, not feature enthusiasm or hypothetical intent: what the system said and what the
              respondent believed it meant; what they checked, in what order, and where the information disagreed; what they asked the
              customer to do and what happened next; approximately how much money and time were affected; how many contacts or repeated
              attempts were needed; and what workaround they used and what remained unresolved.
            </p>
            <p>
              <strong>Analysis:</strong> publish counts with the number of eligible responses as denominator; stratify by segment,
              cadence, method, and failure locus; keep &ldquo;resolved quickly / no harm&rdquo; cases; do not calculate population
              prevalence. Sample size and distribution target are <strong>TBD</strong> after a response-rate pilot and before
              distribution.
            </p>
          </section>

          <section id="applicability">
            <p className="prd-kicker">Section 14</p>
            <h2>How this applies to real products</h2>
            <p>
              Each company below is a constraint and a benchmark, not a template. The point of the PRD is not to rebuild any of these
              products; it is to show what a small-operator recovery workflow would have to do <em>around</em> them.
            </p>
            <div className="prd-table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Company</th>
                    <th>Documented behaviour today</th>
                    <th>Product implication</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPANIES.map((row) => (
                    <tr key={row[0]}>
                      <td>
                        <strong>{row[0]}</strong>
                      </td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="appendix">
            <p className="prd-kicker">Section 15</p>
            <h2>Appendix</h2>
            <h3>15.1 Sampling plan and coding method</h3>
            <ul>
              <li>
                <strong>Corpus:</strong> 118 public accounts from a target of 80&ndash;120; required segment minimums met.
              </li>
              <li>
                <strong>Screening:</strong> 1,274 detailed units screened; 118 included; 1,156 excluded.
              </li>
              <li>
                <strong>Segments:</strong> <code>UPI</code> 27, <code>INTL</code> 43, <code>SAAS</code> 36,{" "}
                <code>TREAS</code> 11, <code>OTHER</code> 1.
              </li>
              <li>
                <strong>Platform families:</strong> Reddit 112, G2 3, Capterra 2, Indie Hackers 1.
              </li>
              <li>
                <strong>Eligibility window:</strong> public source posted or materially updated from 2024-12-16 through 2026-12-16;
                observed corpus dates run from 2025-01-10 through 2026-12-11.
              </li>
              <li>
                <strong>Identity:</strong> no names, handles, profile links, avatars, private messages, or copied body text are
                committed.
              </li>
              <li>
                <strong>Quotes:</strong> one short excerpt per account only after exact source checking; otherwise an
                evidence-bounded paraphrase.
              </li>
            </ul>
            <h3>15.3 Requirement-to-evidence trace</h3>
            <p>
              Every build requirement maps to a product decision, a metric or guardrail, and the supporting public-account IDs. The
              processor mapping, event-version table, data owner, acceptance test, and rollback test remain pre-implementation gates,
              because no processor has been selected.
            </p>
            <h3>15.5 Open product decision</h3>
            <p className="prd-note">
              This PRD is a <strong>narrow, reversible product hypothesis</strong>. It may proceed to prototype only after the selected
              processor, recurring method, merchant cohort, event contract, and baseline are named. It may not claim market
              prevalence, a universal cross-processor need, pricing, or a performance target from the current evidence.
            </p>
            <p className="prd-note">
              <strong>Register:</strong> <code>sources.md</code> holds 148 research citation entries (152 URL references, 149 unique
              canonical URLs). <code>voc/source-register.md</code> holds one canonical public URL per coded account.{" "}
              <code>voc/synthesis.md</code> holds the themes, verified excerpts, contradictions, and H1&ndash;H8 judgments.{" "}
              <code>voc/bias-and-limits.md</code> holds the full inferential limits of the corpus.{" "}
              <code>prototype/traceability.md</code> maps every prototype screen to requirement IDs, exact-denominator themes, and
              source IDs.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
