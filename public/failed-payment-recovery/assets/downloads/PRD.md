# PRD: Obligation Recovery Console

**Project:** Recovering revenue lost to failed/declined payments for small merchants and freelancers  
**Owner:** Aryan Gahlot  
**Version:** 1.0 — 2026-12-17 (Asia/Kolkata)  
**Status:** Evidence-backed product hypothesis; baselines and performance targets remain TBD  
**Evidence notation:** `V001`–`V118` are public accounts (VoC) in [`voc/corpus.csv`](voc/corpus.csv); bracketed IDs such as `[PAY-08]` resolve in [`sources.md`](sources.md).

## 1. TL;DR

**Finding:** Across 118 public accounts (VoC), state ambiguity appears in **51 of 118**, manual reconciliation/support in **57 of 118**, and concrete economic or relationship harm in **109 of 118**.  
**Problem:** For incoming recurring collection, small operators often know that money did not arrive, but cannot reliably identify the true obligation state or a safe next action; they reconstruct timelines, chase customers, and absorb delay or duplication risk.  
**Proposal:** Define a discovery-grade, single-processor workflow for recurring collection: show the true state, choose only a processor-approved action, hand customer correction back to the customer, reconcile idempotently, and report net recovery plus harm.  
**Decision requested:** Approve this PRD and a **read-only prototype specification** only; do not approve live customer exposure until the pilot cell, processor contract, baseline, legal review, and real validation calls are complete.  
**Evidence and risk:** VoC themes are Medium confidence; adjacent research supports mechanisms but supplies no target prevalence, baseline, or willingness to pay, while cross-processor fragmentation, timing, and net-metric demand remain inconclusive.

## 2. Background and problem statement

### 2.1 The recovery lifecycle

A payment attempt is not the same as a payment obligation. An order, invoice, subscription renewal, event ticket, or scheduled collection can remain open after authorization, capture, settlement, payout, or customer action have reached different states. A failed attempt may be retried, reconciled, paid by another method, manually completed, refunded, disputed, or written off. **[High][MET-03][PAY-04][PAY-08][PAY-09]**

The product problem is therefore not “payments fail.” It is the gap between a processor event and the operator’s safe next action:

1. the operator cannot reliably distinguish decline, pending/unknown, risk block, no attempt, processing error, payout delay, or dispute;
2. the operator cannot preserve one obligation-level trail across attempts, customer actions, support requests, and eventual settlement;
3. the customer may receive an inaccurate or repetitive request for action; and
4. the operator cannot readily distinguish gross recovery from net value after duplicates, refunds, disputes, fees, or support effort. **[High][PAY-03][PAY-04][MET-03][MET-07][MET-09]**

### 2.2 Why this matters

The VoC corpus shows the same operational pattern across distinct contexts:

- an India small merchant saw successful UPI indicators and a UTR but received no credit (**V001**, 1 of 118 coded accounts);
- a recurring-revenue operator could not tell whether retries worked or whether subscriptions had disappeared (**V096**, 1 of 118);
- an international freelancer described weeks of income being held with no release timeline (**V029**, 1 of 118);
- an event organizer described ticket proceeds held until three days after the event (**V111**, 1 of 118). **[Medium][V001][V029][V096][V111]**

These are not prevalence estimates. They demonstrate that the recovery work exists in the corpus and differs by failure locus.

International payout exceptions, ordinary receivables/client nonpayment, disputes, compliance/account restoration, and UPI reconciliation also appear in the corpus, but they are **separate discovery branches**, not evidence for this incoming recurring-collection product hypothesis. **[Medium][V004][V014][V017][V029][V111]**

### 2.3 Product boundary

The first product hypothesis is an **Obligation Recovery Console** for one merchant segment, one geography, one processor with complete status events, and one recurring collection method. This PRD is **discovery-grade**: validation must select the exact pilot cell before any live exposure. It must:

- classify the true state before recommending an action;
- preserve one logical obligation and attempt lineage;
- use processor-approved eligibility;
- offer a secure customer-controlled remediation where eligible;
- suppress all money movement while state is unknown;
- record eventual settlement and later leakage; and
- make customer harm and operator effort visible. **[High][MET-03][MET-04][MET-06][MET-07][PAY-03][PAY-04][PAY-10]**

This boundary deliberately excludes a second processor, outbound payout exceptions, dispute recovery, compliance/account restoration, raw card-data storage, and universal retry logic.

## 3. Evidence

### 3.1 Market and domain evidence

| Finding | Population and denominator | What it supports | What it does not support | Source |
|---|---|---|---|---|
| Average false-decline value was **1.51% of annual e-commerce sales**; nearly **60%** of **200** US/UK merchants reported approval rates above **90%** | US/UK mid-size and large merchants with at least USD 100M annual sales; annual sales value | False declines can be materially costly; acceptance must be measured | A small-merchant/freelancer rate or project baseline | **[Medium][SIZE-01]** |
| Payment controls wrongly rejected **2%–5% of legitimate transactions** | Nearly **500** merchants with USD 50M–10B revenue | Acceptance and fraud controls must be balanced | Target-segment prevalence or causal improvement | **[Medium][SIZE-17]** |
| Cross-border-focused merchants reported an **11%** average failure rate; **82%** struggled to diagnose causes | **300** payment/fraud executives | Cross-border failure and diagnosis difficulty can be material | Freelancer inbound payout prevalence | **[Medium][SIZE-02]** |
| Recovery was **53%** after failed monthly payments versus about **23%** after failed annual renewals | Recurly: **2,200** businesses and **76M** subscribers | Cadence is a segmentation variable | A project target or one-off invoice behavior | **[Medium][SIZE-04]** |
| Median attempted recovery was **29.4%**; **52%** of eventual recoveries occurred within three days and **90%** within two weeks | Baremetrics Q3 2026: **203,756** attempted failures and **34,252** recoveries | Recovery can be front-loaded; obligation cohorts and mature windows matter | Target-segment baseline or target | **[High for Baremetrics’ sample][SIZE-18]** |
| UPI processed **24.715B** transactions worth INR **31,12,916.56 crore** in November 2026; RBI reported **13,300 crore (133B)** transactions worth INR **173 lakh crore** in H1 CY2026 | NPCI November 2026 and RBI H1 CY2026 official volume statistics | UPI scale and operating importance | A merchant UPI failure rate | **[High][SIZE-09][SIZE-13]** |
| No comparable public international-freelancer payout failure rate was found | Corpus of reviewed public primary sources | Payout failure must remain a separate discovery branch | A global payout-failure or recovery rate | **[High][SIZE-06][PAY-16][PAY-17][COMP-14]** |
| Checkout abandonment averages **70.22%** across **50** studies, but **42%** of **1,083** surveyed shoppers abandoned because they were “just browsing” | Baymard synthesis and survey | Abandonment is not synonymous with failed-payment recovery | A failed-payment market size | **[Medium][SIZE-15]** |

**Market-evidence conclusion:** failed-payment recovery can be material and cadence-sensitive in adjacent populations, but no external rate can become this project’s baseline or target. **[Medium][SIZE-01][SIZE-04]; [High for Baremetrics’ own sample][SIZE-18]**

### 3.2 Public accounts (VoC) evidence

The corpus contains **118** coded public accounts: `UPI` **27 of 118**, `INTL` **43 of 118**, `SAAS` **36 of 118**, `TREAS` **11 of 118**, and `OTHER` **1 of 118**. Platform families are Reddit **112 of 118**, G2 **3 of 118**, Capterra **2 of 118**, and Indie Hackers **1 of 118**. These are corpus counts, not population percentages.

#### Theme counts

| Theme | `UPI` (N=27) | `INTL` (N=43) | `SAAS` (N=36) | `TREAS` (N=11) | `OTHER` (N=1) | Overall | Platforms | Strength |
|---|---:|---:|---:|---:|---:|---:|---|---|
| T1 — State opacity/uncertain status | 9/27 | 26/43 | 13/36 | 3/11 | 0/1 | **51 of 118** | 3 | Medium |
| T2 — Reconciliation and support escalation | 14/27 | 28/43 | 9/36 | 6/11 | 0/1 | **57 of 118** | 2 | Medium |
| T3 — Customer-controlled remediation | 4/27 | 9/43 | 7/36 | 4/11 | 1/1 | **25 of 118** | 3 | Medium |
| T4 — Payout/settlement/access hold | 21/27 | 42/43 | 4/36 | 10/11 | 0/1 | **77 of 118** | 3 | Medium |
| T5 — Subscription/involuntary churn/service loss | 3/27 | 4/43 | 33/36 | 2/11 | 0/1 | **42 of 118** | 4 | Medium |
| T6 — Retry/duplicate/second-attempt risk | 1/27 | 2/43 | 16/36 | 0/11 | 0/1 | **19 of 118** | 3 | Medium |
| T7 — Chasing/reminder burden/fatigue | 8/27 | 17/43 | 9/36 | 7/11 | 1/1 | **42 of 118** | 4 | Medium |
| T8 — Concrete economic or relationship harm | 22/27 | 43/43 | 34/36 | 9/11 | 1/1 | **109 of 118** | 4 | Medium |

Theme thresholds are pre-declared: Medium requires at least **5** accounts across at least **2** platform families; High requires at least **10** across at least **3** plus supporting primary quantitative research. No theme earns High for the target segment because the quantitative sources are adjacent and the corpus is complaint-biased. **[Medium][SIZE-01][SIZE-04][SIZE-18]**

#### Verified excerpts

Every excerpt below was checked against its retrieved public source and is shorter than **25** words.

| Account | Segment | Verified excerpt | Implication |
|---|---|---|---|
| V001 | `UPI` | “Later, I checked my bank account and found the money was never credited.” | A successful indicator is not proof of merchant credit. **[V001]** |
| V019 | `UPI` | “Meanwhile, a client order is stuck because I can’t use the advance, and the client is getting understandably frustrated.” | State delay becomes a customer-relationship cost. **[V019]** |
| V029 | `INTL` | “No withdrawal. No access. No transfer. No timeline.” | “Held” without ownership or timing is an operational failure. **[V029]** |
| V074 | `SAAS` | “My recovery rate jumped from ~18% to over 40%.” | Customer-controlled remediation can outperform passive email dunning; this is one public account, not a benchmark. **[V074][MET-06]** |
| V103 | `SAAS` | “losing $200-$400 a month in failed charges” | A small operator can have a material recurring leak. **[V103]** |
| V111 | `TREAS` | “i feel like i'm basically giving these massive tech companies an interest-free loan while i scramble to pay production costs.” | Delayed payout can disrupt the operator’s own obligations. **[V111]** |

#### Contradictions and boundary cases

- Native recovery can work. V074, V078, and V102 describe card updates, smarter retries, dunning, grace periods, or consolidated billing improving recovery. A separate layer is not automatically necessary. **[Medium][V074][V078][V102][MET-04][MET-06]**
- Some holds clear quickly. V005, V016, and V034 describe same-day settlement release or support resolution without a new recovery product. **[Medium][V005][V016][V034][TOAST-03]**
- UPI can work through another route. V007 and V011 report manual QR working when intent/deep-link initiation was blocked. **[Medium][V007][V011][COMP-17][COMP-21]**
- Customer action is not always available. International accounts include silent clients, clients who withheld payment despite completed work, and legal/write-off paths. **[Medium][V047][V059][V060]**
- Disputes are a separate lifecycle. V017, V049, V063, and V070 describe reversals after payment rather than failed collection. **[Medium][V017][V049][V063][V070][PAY-06][MET-09]**

#### Hypothesis judgment

| Hypothesis | Current judgment | Evidence basis | Confidence |
|---|---|---|---|
| H1 — State opacity creates diagnostic work | **Supported** | T1 **51 of 118**; T2 **57 of 118** | Medium **[PAY-03][MET-03]** |
| H2 — Recurring cadence changes pain and recoverability | **Inconclusive** | T5 **42 of 118**, including **33 of 36** `SAAS`; no comparable monthly/annual/one-off denominator | Medium confidence in the judgment, not target-segment effect **[SIZE-04][SIZE-18]** |
| H3 — Tool fragmentation is a real job | **Inconclusive** | Reconciliation burden is repeated, but same-obligation cross-processor fragmentation is not isolated | Medium **[COMP-01][COMP-06][COMP-25]** |
| H4 — Customer-controlled remediation for buyer-correctable cases | **Supported for buyer-correctable cases only**; comparative safety/effectiveness remains unvalidated | T3 **25 of 118** across 3 platform families | Medium for scoped need; Low–Medium for comparative efficacy **[MET-06][AFFIRM-04][INSTACART-01]** |
| H5 — Most recoverable value arrives early | **Inconclusive** | Adjacent sample shows front-loading, but the corpus has no recovered-value cohort denominator | Medium confidence in the judgment, not prevalence or effect **[SIZE-18]** |
| H6 — Net recovery and customer harm matter more than attempt volume | **Inconclusive** | Specific outcome-visibility examples exist, but full net-harm metric demand is not established | Medium **[MET-03][MET-09][SARDINE-02]** |
| H7 — UPI requires reconciliation-first handling | **Supported** | `UPI` segment **27 of 118**; method-coded UPI-failure rows **11 of 27**; regulatory constraint is strong | Low **[PAY-08][PAY-09][COMP-17][COMP-21]** |
| H8 — The economic trigger is cash-flow/support cost | **Supported** | T8 **109 of 118** across 4 platform families; prevalence and willingness to pay remain unknown | Medium confidence in the judgment, not prevalence **[SIZE-01][SIZE-04][SIZE-18]** |

### 3.3 Evidence boundary

Market evidence and public accounts (VoC) are separate evidence types. VoC counts are not market percentages, incidence rates, causal estimates, baselines, targets, pricing evidence, or willingness-to-pay evidence. **[High][SIZE-01][SIZE-04][SIZE-18]**

## 4. Evidence limitations

### 4.1 What the evidence can support

- The corpus can show how public accounts described diagnosis, workarounds, cost, emotion, and desired outcomes. **[High]**
- Repeated themes can be identified when they meet the pre-declared account/platform threshold. **[High]**
- Market research can establish mechanisms, adjacent rates, incumbent behavior, regulatory constraints, and metric definitions. **[High]**
- Processor documentation can establish the documented behavior of the named product, not independent effectiveness. **[High][MET-04][COMP-07]**

### 4.2 What the evidence cannot support

- Prevalence, incidence, or market share in the target segment. **[High][SIZE-01][SIZE-04][SIZE-18]**
- Revenue at risk, TAM, or a defensible project baseline. **[High][SIZE-01][SIZE-18]**
- Causal uplift from retries, card updates, messages, alternate methods, or support. **[High][MET-03][SIZE-18]**
- Technical truth about a decline without processor/bank records. **[High][PAY-03][MET-05]**
- Willingness to pay, pricing, or purchase behavior. **[High][SIZE-01][SIZE-18]**
- Generalization to offline, cash-heavy, non-English, or underrepresented merchant workflows: under-representation is **High confidence**; transferability is **Unknown**. **[High]**
- Full offline/low-tech behavior, language-specific experience, and long-term harm: the gap is **High confidence**; the unseen behavior is **Unknown**. **[High]**

### 4.3 Known biases

- Complaint self-selection overweights unresolved or emotionally salient incidents. **[Medium]**
- Reddit dominates at **112 of 118** accounts; community diversity is not platform-family diversity. **[High]**
- Offline Indian merchants, cash, handwritten ledgers, agents, and relationship-based repayment are under-represented. **[Medium]**
- Review content may be coordinated, incentivized, copied, or strategically selected. **[Medium]**
- Recent threads may have incomplete outcomes; older or deleted material can disappear. **[Medium]**
- Public accounts may omit cause, final state, amount, or resolution. **[High]**
- Exact URL dedupe removes direct copies but not every paraphrased repost. **[Medium]**
- Coder confidence describes row clarity, not market certainty. **[High]**

The complete limits are maintained in [`voc/bias-and-limits.md`](voc/bias-and-limits.md).

## 5. Provisional personas and jobs-to-be-done

> **Persona status:** Every persona below is **evidence-informed, pending validation**. It is a behavioral context inferred from coded public accounts (VoC), not a validated individual, demographic, or market segment. Names, photos, biographies, and invented quotes are intentionally omitted.

### Persona A — Recurring-revenue operator

**Evidence context:** **26 of 36** `SAAS` accounts describe incoming recurring renewals rather than trials, disputes, refunds, or other loci: V073–V079, V081–V083, V086–V088, V090–V093, V095–V098, V100–V102, V104, and V105.  
**Observed context:** Operates recurring subscriptions; failures may be silent; separates failed-payment churn from voluntary churn in some accounts; checks billing data manually in some accounts; wants active users identified before cancellation. **[Medium][V074][V076][V079][V083][V087][V088][V091][V096][V097][MET-03]**

**Job-to-be-done:** When a recurring renewal fails, I want to know the true payment state and give the customer one safe way to correct the method, so I can preserve a subscription that still has value without turning recovery into repeated manual work.

- **Functional:** accurate state, eligible action, attempt lineage, and eventual settlement.
- **Emotional:** confidence that a silent failure will not disappear into churn.
- **Social:** remain a reliable service provider without blaming the customer.
- **Push:** expired cards, insufficient funds, generic declines, silent retries.
- **Pull:** one actionable state, one secure correction path, measurable recovery.
- **Anxieties:** duplicate charge, customer surprise, privacy, false recovery claims.
- **Current habits:** processor retry, automated email, daily billing-data check, and manual follow-up. **[Medium][V079][V082][V091][V095][V097]**

### Persona B — India small-merchant reconciliation lead (secondary discovery persona)

**Evidence context:** The `UPI` segment contains **27 of 118** accounts, but only **11 of 27** are method-coded UPI-failure rows: V001, V002, V003, V006, V007, V008, V009, V011, V012, V014, and V025. This persona is a discovery context, not the pilot persona.  
**Observed context:** Needs merchant credit, settlement, refund, or UPI-intent status to become visible and actionable; may use bank statements, UTRs, screenshots, spreadsheets, nodal contacts, or repeated support chats; under-represents offline counter workflows. **[Medium][V001][V003][V016][V019][V020][V025][PAY-08][PAY-09]**

**Job-to-be-done:** When an incoming payment or settlement looks incomplete, I want to distinguish pending, failed, credited, and held money and route only confirmed cases, so I can keep taking payments and close the day without a second debit or customer conflict.

- **Functional:** status/reconciliation before action; one owned escalation path.
- **Emotional:** know whether the money is coming, lost, or already present.
- **Social:** preserve trust with the customer and payment partner.
- **Push:** successful-looking but uncredited transactions, delayed settlement, unclear refunds.
- **Pull:** a plain-language state, owner, deadline, and next step.
- **Anxieties:** duplicate debit, customer visit to a bank, support loops.
- **Current habits:** bank-record comparison, spreadsheet reconciliation, screenshots/UTR, support escalation. **[Medium][V001][V003][V016][V019]**

### Persona C — Cross-border payment operator (secondary discovery persona, not pilot scope)

**Evidence context:** The `INTL` segment contains **43 of 118** accounts. Discovery evidence includes payout/settlement-access holds in **42 of 43** and state opacity in **26 of 43**, but the segment mixes provider holds, client nonpayment, disputes, and account restrictions; it is not pilot evidence.  
**Observed context:** Receives international client money through platforms, marketplaces, or cross-border services; may encounter provider holds, verification loops, delayed transfers, client nonpayment, or marketplace disputes; the segment combines different jobs. **[Medium][V029][V031][V032][V037][V040][V045][V049][SIZE-06]**

**Job-to-be-done:** When international client money is delayed, held, or unclear, I want to know who owns the exception and whether the funds can still move, so I can meet my own commitments without paying repeated fees or weakening client privacy.

- **Functional:** provider/corridor-specific status, ownership, and a safe correction path.
- **Emotional:** reduce uncertainty about cash that clients already paid.
- **Social:** preserve client trust and confidentiality while escalating.
- **Push:** account reviews, KYC requests, transfer holds, returned payments, disputes.
- **Pull:** a single exception trail with a current owner.
- **Anxieties:** funds trapped, repeated document requests, legal cost, provider account closure.
- **Current habits:** support tickets, documents, nodal contacts, legal advice, alternate providers. **[Medium][V032][V041][V045][V059]**

## 6. Goals, non-goals, and “Why I’m not building X”

### 6.1 Goals

| Goal | Success behavior | Evidence |
|---|---|---|
| G1 — Make the true state visible | The operator sees one reconciled state and safe next action for an eligible obligation | H1; T1 **51 of 118**; T2 **57 of 118**; **[PAY-03][MET-03]** |
| G2 — Recover through an eligible action | Buyer-correctable cases use customer correction; processor-approved transient cases may use a bounded retry | H4; T3 **25 of 118**; **[MET-04][MET-06][AFFIRM-04]** |
| G3 — Prevent duplicate or misleading collection | No second debit while prior outcome is unknown; no hard/risk-block retry; one idempotent obligation trail | T6 **19 of 118**; **[PAY-04][PAY-05][MET-07][MET-08][SARDINE-01]** |
| G4 — Prove net merchant value and operator burden | Report eventual net recovery, time, customer effort, support effort, and mature leakage separately | H6 inconclusive; T7 **42 of 118**; **[MET-03][MET-09][SARDINE-02]** |
| G5 — Learn one segment deeply | Validate cadence, native-workflow counterfactual, timing, and net metric in the pilot cohort | H2/H3/H5/H6 inconclusive; **[SIZE-04][SIZE-18][COMP-01][COMP-06]** |

| Goal | Requirements | Opportunity | Persona | Primary screen/metric | Guardrail | Exit gate |
|---|---|---|---|---|---|---|
| G1 | M1, M2, M9 | O1 | Persona A | Obligation Detail; state correctness | Unknown second debit **0 permitted** | Shadow/state contract sign-off **[MET-03][PAY-04]** |
| G2 | M2, M4, M5 | O2 | Persona A | Action Composer; customer-action completion | Hard/risk retry **0 permitted**; consent suppression holds | Processor mapping and legal sign-off **[MET-06][PAY-05][PAY-14]** |
| G3 | M3, M7 | O1/O3 | Persona A | Audit and Guardrails; duplicate/fraud/dispute guardrails | Duplicate/unknown/policy violation absolute-zero stop | Contract tests and live canary **[MET-07][SARDINE-01]** |
| G4 | M6, M8, S1, S2 | O3 | Persona A | Outcome Dashboard; net recovery and burden | Mature disputes/refunds/complaints do not deteriorate | Concurrent-control experiment **[MET-03][MET-09]** |
| G5 | All pilot requirements; S6 | O1/O2/O3 | Persona A | Research/validation record | Evidence gaps remain visible | Validation calls, survey, and pilot decision **[SIZE-18][EXP-01]** |

### 6.2 Non-goals

| Not building | Why |
|---|---|
| A new payment gateway or card-on-file store | Existing processors own rails, tokenization, mandates, and settlement; raw card storage expands PCI/privacy scope. **[High][COMP-01][COMP-06][PAY-11][PAY-13]** |
| A universal retry button | Processor reason semantics, consent, risk, and mandate rules differ; pending is not failure. **[High][PAY-03][PAY-05][PAY-08][PAY-10]** |
| A cross-processor control plane | H3 is inconclusive; processor-native tools already own much of the workflow. **[Medium][COMP-01][COMP-04][COMP-06][COMP-25]** |
| An outbound international-payout recovery engine | No comparable public rate exists; corridor, KYC, FX, and beneficiary rules vary. **[High][SIZE-06][PAY-16][COMP-14]** |
| A dispute/chargeback workflow | A dispute reverses settled money and belongs to evidence/representment, not collection recovery. **[High][PAY-06][MET-09]** |
| A false-positive or fraud-threshold tuner | Target false-positive prevalence is unknown; risk owners should retain loss appetite. **[High][SARDINE-01][SARDINE-02][SARDINE-03]** |
| A generic invoice-reminder tool | Reminders do not reconcile a failed charge or prevent duplicate debit. **[Medium][COMP-25][COMP-27][COMP-28]** |
| A multi-channel message ladder | Comparative channel effectiveness is unvalidated; communication and payment retry have different state and retry loops. **[Medium][TWILIO-01][TWILIO-04]** |

### 6.3 “Why I’m not building X”

The strongest recurring public-account demand is **understand, act, and measure safely**, not maximum automation. V074, V078, and V102 show that processor-native recovery can work; V016 and V019 show that evidence assembly can unblock a hold without another debit; V007 and V011 show that an alternate UPI initiation route can work. The product should therefore reduce uncertainty and harm around a safe action rather than maximize attempts. **[Medium][V007][V011][V016][V019][V074][V078][V102]**

## 7. Opportunity tree and prioritization

### 7.1 Opportunity tree

```text
Desired outcome
Net recovered eligible obligation value, without duplicate debits,
disputes, complaints, fatigue, or unsafe risk overrides
│
├── O1. “When a payment does not complete, I need to know what state it is in
│        and what safe action is available.”
│    ├── S1.1 Obligation-level state ledger
│    ├── S1.2 Processor-specific eligibility mapping
│    └── S1.3 Merchant-readable next action
│
├── O2. “When my customer needs to act, I need them to complete one clear
│        step without duplicate or confusing messages.”
│    ├── S2.1 Secure method-update / alternate-method link
│    ├── S2.2 Message and frequency policy
│    └── S2.3 Customer response and support routing
│
├── O3. “When recovery happens, I need to know the value and the burden.”
│    ├── S3.1 Net recovered amount/rate by obligation
│    ├── S3.2 Duplicate/dispute/complaint/fatigue guardrails
│    └── S3.3 Mature-cohort reporting
│
├── O4. “When support is needed, I need the evidence ready.”
│    ├── S4.1 Privacy-minimized event timeline
│    ├── S4.2 Support packet
│    └── S4.3 Processor escalation ownership
│
├── O5. “When UPI is involved, I need reconciliation before another debit.”
│    ├── S5.1 PSP/bank status and credit reconciliation
│    ├── S5.2 Unknown-state suppression
│    └── S5.3 Escalation ownership and timeline
│
└── O6. “When I work across tools, I need one trail.”
     ├── S6.1 Processor-neutral connector
     ├── S6.2 Attempt/reconciliation service
     └── S6.3 Cross-tool support packet
```

### 7.2 Evidence readiness and target demand

This is **not** RICE. Reach, market impact, and effort remain unmeasured, so a fake RICE score would be misleading. The table separates **corpus readiness**, **mechanism evidence**, and **target demand**. Primary processor/regulator documentation can establish a mechanism; it cannot establish target demand.

Corpus-readiness rubric:

- **3/3:** at least **10** public accounts across at least **3** platform families;
- **2/3:** at least **5** public accounts across at least **2** platform families;
- **1/3:** repeated but single-platform or narrow evidence;
- **0/3:** not supported by the current corpus.

| Opportunity | VoC evidence and corpus readiness | Mechanism evidence | Target-demand judgment | Pilot decision |
|---|---|---|---|---|
| O1 — State, eligibility, and next action | T1 **51 of 118** across 3 platform families; T2 **57 of 118** across 2 → **3/3** | Strong primary processor documentation **[PAY-03][MET-03][MET-04]** | H1 **Supported / Medium** | Core candidate; select exact processor/cell |
| O2 — Customer-controlled remediation | T3 **25 of 118** across 3 platform families → **3/3** | Strong first-party customer-remediation behavior **[MET-06][AFFIRM-04][INSTACART-01]** | H4 **Supported for buyer-correctable cases / Medium** | Core candidate, eligible states only |
| O3 — Chasing burden and outcome visibility | T7 **42 of 118** across 4 platform families → burden **3/3**; outcome-specific subset **7 of 118** across 2 → net metric **2/3** | Outcome definitions are documented, target reporting need is not **[MET-03][MET-09][SARDINE-02]** | Burden **Supported / Medium**; net metric **Inconclusive / Medium** | Instrument burden; validate net metric |
| O4 — Support-ready evidence packet | Narrow packet subset **3 of 118** → **1/3** | Toast documents a detailed support packet **[TOAST-03][PAY-04][MET-08]** | Unresolved | Should; validate artifact use |
| O5 — UPI reconciliation-first | `UPI` reconciliation/support **14 of 27**; state opacity **9 of 27**; one platform family → **1/3** | Strong RBI/NPCI and processor constraints **[PAY-08][PAY-09][COMP-02][COMP-17]** | H7 **Supported / Low** | Read-only later track; validate first |
| O6 — Cross-processor trail | H3 inconclusive; no isolated same-obligation count → **0/3** | Boundary documented, demand not established **[COMP-01][COMP-04][COMP-06][COMP-25]** | H3 **Inconclusive / Medium** | Defer |

A corpus-readiness score is not a prevalence score, target, or priority by itself. Pilot priority also requires a selected failure locus, processor-native counterfactual, safety feasibility, and validation evidence.

### 7.3 Prioritization rationale

The pilot prioritizes O1, O2, and O3 because they form one closed loop: state determines the action; the action produces a measurable customer/payment outcome; mature outcomes feed the next decision. O4 is operationally useful but may be a feature rather than a standalone product. O5 is a separate rail-specific state machine. O6 carries the largest partnership and contract burden without a validated fragmentation job. **[High][PAY-04][MET-03][OPT-01][OPT-02]**

## 8. Requirements

### 8.1 Must-have requirements for the pilot

| ID | Requirement and acceptance behavior | VoC evidence | Research source |
|---|---|---|---|
| M1 | **Separate obligation, attempt, and later-event state.** Keep one logical-obligation lifecycle, one state per debit attempt, and later refund/dispute/adjustment events in separate linked records. Use processor event/version precedence and never collapse `pending`/`unknown` into `failed`. | `V071`–`V106` (36 of 118; **segment evidence base, not uniform support**); `V001`–`V027` (27 of 118; **segment evidence base, not uniform support**) | **[MET-03][PAY-03][PAY-08][TOAST-03]** |
| M2 | **Processor-approved eligibility and policy gates.** A recovery action may be proposed only when the selected processor’s current versioned decision table classifies the state as eligible, the mandate/consent is valid, RBI pre-debit notice timing is satisfied where applicable, and no processor-owned retry overlaps. Hard declines, risk blocks, step-up/hold, disputes, and unknown states route elsewhere. | `V071`–`V106` (36 of 118; **segment evidence base, not uniform support**); `V028`–`V070` (43 of 118; **segment evidence base, not uniform support**) | **[MET-04][PAY-03][PAY-05][PAY-10][SIZE-21][SARDINE-01]** |
| M3 | **Unknown-state suppression, attempt lineage, and transport idempotency.** While the prior outcome is unknown, no second debit may be created. Keep a stable obligation ID plus a unique attempt ID; reuse one idempotency key only for transport retransmission of that exact debit attempt. Deduplicate webhook delivery by event ID and define authoritative rules for out-of-order or conflicting events. | `V071`–`V106` (**16 of 36** `SAAS` retry-risk accounts); `V001`–`V027` (**1 of 27** explicit retry-risk account) | **[PAY-04][MET-07][MET-08][SIZE-20]** |
| M4 | **Customer-controlled secure remediation.** For eligible buyer-correctable cases, provide one processor-hosted method update or alternate-method/manual-pay path that preserves the obligation context. No raw card data enters the product. | `V071`–`V106` (**7 of 36** `SAAS` customer-remediation accounts); `V028`–`V070` (**9 of 43** `INTL`) | **[MET-06][AFFIRM-04][INSTACART-01][PAY-11][PAY-13]** |
| M5 | **One controlled communication action.** The pilot uses one approved channel/template and one frequency policy per action state. Delivery, open, click, method update, and eventual settlement must be separate events. Suppression/opt-out must block future sends. | V072, V073, V074, V078, V080, V104, V106, V110, V113, V114, V116 (**11 of 118** communication/customer-action cases) | **[PAY-14][PAY-15][TWILIO-01][TWILIO-02][TWILIO-03][TWILIO-05]** |
| M6 | **Outcome ledger.** Link first failure, attempt, customer action, support event, refund, dispute, and eventual settlement to the original obligation. Report immature “in recovery” separately from mature recovered/not-recovered cohorts. | `V071`–`V106` (36 of 118; **segment evidence base**); `V028`–`V070` (43 of 118; **segment evidence base**) | **[MET-03][MET-08][MET-09][SIZE-18]** |
| M7 | **Non-compensable safety guardrails.** Any hard-decline/risk-block retry, duplicate settled charge, unknown-state second debit, or privacy violation must be blocked and visible. Guardrails may not be offset by recovered revenue. | `V071`–`V106` (**16 of 36** `SAAS` retry-risk accounts); `V001`–`V027` (**11 of 27** explicit UPI-failure accounts) | **[PAY-05][PAY-08][PAY-10][SARDINE-01][SARDINE-02][MET-07]** |
| M8 | **Net recovery measurement.** The product must calculate net recovered obligation value after duplicate, refund, dispute, fee, and support-cost effects defined by the pilot. Attempts and delivered messages remain diagnostics. | `V071`–`V106` (**7 of 36** explicit outcome-visibility accounts) | **[MET-03][MET-09][SARDINE-02]** |
| M9 | **Audit trail and rollback.** Every state decision must store source, reason code, policy version, actor, action, consent/suppression state, and outcome. The recovery action must be disableable without redeploy. | `V001`–`V027` (**14 of 27** reconciliation/support accounts); `V071`–`V106` (**9 of 36**) | **[MET-08][EXP-08][EXP-10]** |

### 8.2 Should-have requirements

| ID | Requirement and acceptance behavior | VoC evidence | Research source |
|---|---|---|---|
| S1 | **Chasing-burden view.** Show recovery contacts, messages, and operator actions per obligation cohort so the cost of manual work is visible. | `V071`–`V106` (**9 of 36** `SAAS`); `V028`–`V070` (**17 of 43**) | **[MET-03][TOAST-03]** |
| S2 | **Separate payment churn from voluntary churn and service loss.** The operator can distinguish failed-payment churn, voluntary cancellation, and unresolved service access. | `V071`–`V106` (**7 of 36** outcome-visibility accounts) | **[MET-03][MET-09]** |
| S3 | **Policy-controlled grace period.** Grace period, cancellation, and service suspension are explicit merchant policies; no retry count implicitly changes access. | `V071`–`V106` (**9 of 36** `SAAS`); `V093` (**1 of 118**) | **[PAY-05][PAY-10][INSTACART-02]** |
| S4 | **Privacy-minimized support packet.** Generate the obligation timeline, source references, actions already attempted, and processor error code without copying full customer communications. | `V001`–`V027` (**14 of 27**); `V028`–`V070` (**28 of 43**) | **[TOAST-03][PAY-04][MET-08][PAY-14]** |
| S5 | **Read-only UPI reconciliation.** In a later track, show pending/completed/failed/reversed/debited-not-credited state and PSP/bank ownership without proposing a second debit. | `V001`–`V027` (**14 of 27** reconciliation/support; **9 of 27** state-opacity) | **[PAY-08][PAY-09][COMP-02][COMP-17][COMP-21]** |
| S6 | **Experiment instrumentation.** Persist merchant assignment, eligibility, action, outcome, guardrail, and deviation records so the pilot can support causal evaluation. | `V071`–`V106` (36 of 118; **segment evidence base**) | **[EXP-01][EXP-03][EXP-04]** |

### 8.3 Later hypotheses

| ID | Later capability | Evidence status and gate | VoC evidence | Research source |
|---|---|---|---|---|
| L1 | Cross-processor obligation connector and one trail | H3 inconclusive; do not build until same-obligation fragmentation is validated | `V001`–`V070` (segment evidence base) | **[COMP-01][COMP-04][COMP-06][COMP-25]** |
| L2 | Outbound international payout-exception recovery | No comparable public rate; corridor-by-corridor validation required | `V028`–`V070` (43 of 118; **segment evidence base**) | **[SIZE-06][PAY-16][COMP-14]** |
| L3 | UPI merchant action or alternate initiation | H7 supported at Low confidence; validate method-specific states before any debit | `V001`–`V027` (27 of 118; **segment evidence base**) | **[PAY-08][PAY-09]** |
| L4 | Multi-channel recovery escalation | Comparative channel effect unvalidated; start with one channel | V110, V113, V114, V116 (**4 of 118** communication/customer-action cases) | **[TWILIO-01][TWILIO-04]** |
| L5 | Merchant-controlled false-positive/risk tuning | Target false-positive prevalence and risk ownership unknown | `V071`–`V106` (36 of 118; **segment evidence base**) | **[SARDINE-01][SARDINE-02][SARDINE-03]** |

### 8.4 Requirement quality gate

This PRD defines product behavior, not the selected processor’s event contract. Before implementation, every must and should requirement must have a processor mapping, a data-contract owner, an acceptance test, a metric/guardrail mapping, and a rollback behavior. If a requirement cannot identify the confirmed state it acts on, the obligation it updates, and how duplicate processing is prevented, it is not ready to build. **[High][PAY-03][PAY-04][PAY-05][MET-07][MET-08]**

## 9. User flows and key screens

### 9.1 Merchant recovery flow

```mermaid
sequenceDiagram
    actor P as Processor
    actor R as Recovery Console
    actor M as Merchant
    actor C as Customer
    actor O as Outcome Ledger

    P->>R: Failure/event for obligation
    R->>P: Reconcile status and reason
    alt State is unknown or pending
        R->>O: Record unknown — suppress money movement
        R-->>M: Awaiting reconciliation — owner and next check
    else Processor-approved eligible state
        R->>O: Record eligibility and policy version
        alt Buyer-correctable
            R-->>C: One secure method update / alternate path
            C->>P: Update method or choose alternate
        else Processor-approved transient retry
            R->>P: Retry same logical obligation with idempotency key
        end
        P->>R: Attempt/customer-action outcome
        R->>O: Link outcome to original obligation
        alt Settled within window
            R-->>M: Recovered — net outcome and guardrails
        else Not recovered / later leakage
            R-->>M: Unresolved disposition — next safe policy or support path
        end
    else Non-retryable, risk-held, disputed, or wrong locus
        R->>O: Record distinct disposition
        R-->>M: Explain safe route without generic retry
    end
```

### 9.2 Customer remediation flow

```mermaid
stateDiagram-v2
    [*] --> FailureReceived: Processor-confirmed eligible failure
    FailureReceived --> ConsentChecked: Required consent and mandate state checked
    ConsentChecked --> Suppressed: Opt-out or frequency cap
    ConsentChecked --> NoticePrepared: Consent present and action allowed
    NoticePrepared --> LinkExpired: Secure link expires
    LinkExpired --> NoticePrepared: New link after policy check
    NoticePrepared --> ActionOpened: Customer opens processor-hosted link
    ActionOpened --> CustomerAbandoned: Customer leaves without action
    ActionOpened --> MethodDeclined: Customer declines correction
    ActionOpened --> AlternateChosen: Customer chooses alternate path
    ActionOpened --> MethodUpdated: Customer corrects method
    AlternateChosen --> Processing: Processor confirms attempt
    MethodUpdated --> Processing: Processor confirms attempt
    Processing --> Recovered: Obligation settles
    Processing --> DuplicateSuspected: Conflicting or duplicate event
    Processing --> Unresolved: No settlement in window
    DuplicateSuspected --> Support: Safety stop and reconciliation
    Unresolved --> Support: Operator escalation
    CustomerAbandoned --> Support: Operator chooses escalation
    MethodDeclined --> Support: Operator chooses escalation
    Support --> Recovered: Support resolution settles obligation
    Support --> Refunded: Refund completed
    Support --> Disputed: Dispute opened
    Support --> WriteOff: No recovery path
    Suppressed --> [*]
```

This is a product-level state map, not the final technical contract. The Phase 5 prototype specification must add timeout, authorization/capture, provider-error, attempt-lineage, and requirement/test IDs.

### 9.3 Key screen descriptions

| Screen | Purpose | Primary content | Required states |
|---|---|---|---|
| **Recovery Queue** | Show obligations needing a decision without turning the product into a raw event log | Plain-language state, original obligation, amount if relevant, elapsed time, owner, safe action, confidence | Empty; all unresolved; filtered by state/segment; processor unavailable; reconciliation stale |
| **Obligation Detail** | Reconstruct one obligation without hiding uncertainty | Timeline of first failure, attempts, customer action, support, refund/dispute, eventual settlement; processor reason; policy version; duplicate-warning state | Pending; unknown; eligible; non-retryable; risk-held; recovered; unresolved; late recovery |
| **Action Composer** | Let the merchant choose only an allowed action | Eligible action, customer-visible copy, channel, frequency, grace/cancellation policy, expected support burden, preview of prohibited actions | Loading; no eligible action; consent missing; suppression; policy expired; provider error |
| **Outcome Dashboard** | Measure merchant value and harm together | Net recovered amount/rate, outstanding value, time to recovery, customer actions, support contacts, duplicates/refunds/disputes, mature versus in-recovery cohorts | No baseline; immature; mature; missing outcome; late leakage; segment heterogeneity |
| **Support Packet** | Make escalation cheaper without exposing excess data | Obligation timeline, processor references, reason code, actions already attempted, minimal transaction identifiers, exported evidence list | Generating; ready; incomplete; processor declined; privacy redaction |
| **Audit and Guardrails** | Make policy and intervention inspectable | Policy version, decision, source event, actor, message events, idempotency key, stop reason, rollback control | Policy mismatch; block; duplicate; disabled variant; access denied |

## 10. Success metrics

### 10.1 North star hypothesis

> **Net recovered eligible-obligation value rate** = net settled value recovered from eligible failed obligations inside the declared recovery window ÷ original value of eligible failed obligations in the first-failure cohort.

The unit is the **logical payment obligation**, never a raw attempt. Report both amount and obligation rates. The formula follows Stripe’s obligation-based recovery analytics and the project measurement model; it is a hypothesis, not an approved benchmark. **[Medium][MET-03][PAY-04][SIZE-18]**

**Baseline:** The concurrent randomized control is the causal baseline. A pre-period is used only for variance, instrumentation validation, and context. The eligibility rule and both denominators must be frozen before treatment assignment.  
**Target range:** TBD / PLACEHOLDER until a representative baseline, variance, recovery window, and minimum detectable effect exist. Baremetrics’ **29.4%** median, **52%** within three days, and **90%** within two weeks are adjacent anchors only. **[High for Baremetrics’ sample][SIZE-18]**

Report two linked views: **(a) all processor-confirmed first failures** for overall recovery/coverage and **(b) the pre-treatment eligible subset** for treatment effect. Eligibility may not be selected or reinterpreted after treatment. **[Medium][MET-03][EXP-01]**

### 10.2 Input and diagnostic metrics

| Metric | Definition | Decision use |
|---|---|---|
| Eligibility rate | Eligible failed obligations ÷ processor-confirmed failed obligations in the first-failure cohort | Tests whether the product sees actionable cases only **[MET-04]** |
| Action execution rate | Eligible obligations with an executed eligible action ÷ eligible obligations | Separates selection from execution **[MET-04]** |
| Customer action completion | Customer-completed method update or alternate-path action ÷ eligible customer-action cases | Measures customer effort **[MET-06][AFFIRM-04]** |
| Time to first safe action | Time from first failure to eligible action/customer request | Tests H5 timing hypothesis **[SIZE-18]** |
| Time to recovery | Time from first failure to linked settlement | Diagnostic and segment variable **[MET-03]** |
| Reconciliation/support burden | Merchant recovery contacts and operator actions per eligible obligation | Measures T7 burden **[MET-03][TOAST-03]** |
| In-recovery share | Eligible obligations not yet terminal ÷ eligible obligations | Separates immature from mature cohorts **[MET-03][MET-10]** |

### 10.3 Guardrails

| Guardrail | Target range or constraint | Measurement and source |
|---|---|---|
| Duplicate settled charges | **No increase** versus concurrent control; any confirmed duplicate triggers investigation | Distinct duplicate settlements ÷ recovery obligations; event-ID and idempotency reconciliation **[MET-07][MET-08]** |
| Hard-decline/risk-block retry attempts | **0 permitted by policy** | Policy-decision audit **[PAY-05][SARDINE-01]** |
| Unknown-state second debits | **0 permitted by policy** | State-transition audit **[PAY-04][PAY-08]** |
| Disputes/refunds after recovery | **No increase** versus control; report mature cohorts | Charge-date and dispute-date views **[MET-09]** |
| Complaint/contact rate | **No increase** versus control | Recovery contacts per eligible obligation |
| Customer fatigue | **No increase** versus control; opt-out suppression must hold | Messages/prompts per affected customer; opt-outs **[MET-06][TWILIO-02][TWILIO-05]** |
| Processing error/latency | **No material deterioration** versus control | Recovery-action errors and time-to-resolution **[EXP-09]** |
| Privacy violations | **0 permitted by policy** | Data-access and message-content audit **[PAY-11][PAY-13][PAY-14]** |

For every non-zero guardrail, the pilot must freeze a numeric tolerance, numerator, denominator, maturity window, confidence-bound rule, and owner before exposure; the current **“no increase”** wording is not yet a numeric decision rule. Absolute-zero guardrails (hard/risk retry, unknown-state second debit, privacy violation) stop immediately on any confirmed breach. **[High][EXP-01][EXP-02][PAY-04][PAY-05]**

### 10.4 Measurement method

1. Assign the cohort by first-failure date and preserve the obligation ID across attempts and customer actions. **[High][MET-03][MET-08]**
2. Deduplicate webhook delivery by provider event ID; never infer order from event timestamps. **[High][MET-08]**
3. Use a versioned rolling recovery window; keep late recovery separate. **[High][MET-10][SIZE-18]**
4. Report immature “in recovery” separately from mature recovered/not-recovered cohorts. **[High][MET-03]**
5. Report numerator, denominator, count, value, exclusions, segment, confidence interval, and owner for every metric. **[High][MET-01][MET-03][EXP-01]**
6. Use merchant-level persistent assignment for causal evaluation and cluster spillovers. **[High][EXP-01][EXP-06]**
7. Freeze the primary metric, guardrails, sample-size calculation, horizon, and decision rule before exposure. **[High][EXP-01][EXP-02][EXP-07]**
8. Publish a versioned metric card for every metric: numerator, denominator, unit, population, exclusions, maturity window, value basis, segment, owner, and freeze deadline. Support-cost valuation must name the internal-cost rate and treatment; it remains TBD until finance approves it. **[Medium][MET-03][MET-09]**

## 11. Risks, assumptions, dependencies, and open questions

### 11.1 Risks

| Risk | Severity/confidence | Evidence | Mitigation and stop condition |
|---|---|---|---|
| Duplicate debit or collection while prior outcome is pending | Critical / High | T6 **19 of 118**; **[PAY-04][MET-07][MET-08]** | Unknown-state suppression, one idempotency key, attempt lineage; stop money movement on any confirmed duplicate **[PAY-04]** |
| Unsafe retry of hard decline, risk block, or held case | Critical / High | **[PAY-03][PAY-05][SARDINE-01]** | Processor allowlist only; hard/risk/held states never enter generic retry |
| Inaccurate customer message harms trust or triggers a second charge | High / Medium | T3 **25 of 118**; T7 **42 of 118**; **[AFFIRM-04][TWILIO-02]** | One accurate processor-hosted action; suppression; message/customer outcome linked separately from payment state |
| Merchant overestimates recovery or ignores mature leakage | High / Medium | **[MET-03][MET-09][SIZE-18]** | Mature-cohort reporting; mature disputes/refunds as non-compensable guardrails |
| Cross-processor scope increases contract and engineering risk without validated demand | High / Medium | H3 inconclusive; **[COMP-01][COMP-06][SIZE-20]** | One processor for pilot; require L1 evidence gate before expansion |
| UPI state timing or PSP/bank rules are treated as universal | High / Low | H7 Low; **[PAY-08][PAY-09][COMP-17]** | Read-only reconciliation first; exact PSP/bank path; no generic debit or timing |
| Communications consent, opt-out, quiet hours, or sender rules are incomplete | High / Medium | **[PAY-14][TWILIO-02][TWILIO-05]** | Launch-market legal review; suppression-first scheduler; one channel/template |
| Complaint corpus overstates prevalence and severity | Medium / High | [bias and limits](voc/bias-and-limits.md) | Keep VoC and market evidence separate; validate with real calls and survey; never infer incidence |
| Practitioner-native recovery is sufficient | Medium / Medium | V074, V078, V102; **[MET-04][MET-06]** | Pilot must compare against current native behavior; stop if no incremental net value |

**Risk ownership:** the Product DRI owns value and scope; Payments Engineering owns state/idempotency; Risk owns fraud, dispute, and false-positive policy; Legal/Compliance owns mandate, communications, privacy, and launch configuration; Support owns customer-harm escalation; Analytics owns metric cards and experiment integrity. Each risk is reviewed before Stage 0, before live exposure, and at every stage gate; safety stops do not require efficacy evidence. **[High][EXP-08][EXP-09][EXP-10]**

### 11.2 Assumptions

| Assumption | Status | Test |
|---|---|---|
| The selected processor exposes enough status, attempt, reason, and settlement events to reconcile the pilot cohort | Unverified | API/event mapping and sandbox test |
| A buyer-correctable customer action can recover obligations without a second blind debit | Partially supported; H4 Medium | Comparative pilot treatment and validation calls |
| Early action is useful for the selected segment | Inconclusive; H5 Medium | Recovered-event timing in pilot plus real validation calls |
| Operators can obtain net recovered value and mature leakage | Inconclusive; H6 Medium | Inspect actual reports/spreadsheets in real validation calls; survey |
| Same-obligation multi-tool fragmentation is a distinct job | Inconclusive; H3 Medium | Tool-map event sequence in validation calls |
| One processor-native workflow is sufficient to establish incremental value | Unverified | Native-workflow counterfactual before product rollout |

### 11.3 Dependencies

- processor event/API access, account configuration, sandbox fixtures, and commercial terms;
- RBI/NPCI, PCI, privacy, communications, and consumer-contract review for the exact pilot configuration;
- a messaging provider with suppression and deduplication, if customer messaging is enabled;
- merchant-side order/invoice/subscription identifiers and event history;
- an analysis owner for obligation cohorts, mature windows, and guardrails; and
- real validation calls and survey responses before pricing or market-size claims.

### 11.4 Open questions

| Question | Owner | Decision blocked |
|---|---|---|
| Which first segment and recurring collection method have a repeatable, comparable failure job? | Product/research | Persona and pilot scope |
| Which processor and account configuration provide complete status and attempt events? | Payments engineering | M1–M3, M6, M9 |
| What does the processor already do, and where did its native path fail? | Product/research | Incremental-value thesis |
| Is the operator’s primary failure at collection, settlement, payout, or service access? | Product/research | Failure-locus scope |
| Which customer action and channel are least burdensome in the chosen segment? | Product/research | M4–M5 |
| What counts as net recovery, and which costs are non-compensable? | Product/finance/risk | M8 and north star |
| What recovery window and maturity period are appropriate by cadence? | Product/analytics | H5, cohort design, targets |
| Which legal and communications controls apply to the launch configuration? | Compliance/legal | M5, M7, launch |
| Is cross-processor fragmentation present in the same obligation episode? | Product/research | H3 and L1 |

## 12. Rollout plan

### 12.1 Staged release

| Stage | Audience and behavior | Primary learning | Exit gate |
|---|---|---|---|
| **0 — Contract and baseline** | No customer exposure; freeze event mapping, policy version, denominator, window, metric plan, legal review, and stop authority | Can every relevant event map to one obligation and state? | Contract owner, risk, legal, analytics, and DRI sign off **[EXP-01][EXP-09]** |
| **1 — Shadow** | Eligible obligations receive classification and proposed action; no debit and no customer message | Does the selector match processor semantics and avoid unknown/hard/risk cases? | Zero unauthorized proposed money movement; reconciliation precision acceptable **[MET-04][PAY-04]** |
| **2 — Dogfood** | Simulated and processor sandbox fixtures across decline, pending, hard, risk, duplicate, refund, dispute, provider failure | Does state, idempotency, messaging, and rollback behave safely? | All kill-switch and duplicate scenarios pass **[EXP-10]** |
| **3 — Limited live canary** | Small, explicitly capped merchant set; only pre-approved buyer-correctable customer action; native processor retry configuration frozen and recorded | Does live settlement, duplicate prevention, messaging, and rollback behave safely? | No absolute-zero breach; frozen safety thresholds pass; on-call and stop authority confirmed **[EXP-08][EXP-09][EXP-10]** |
| **4 — Randomized pilot** | Persistently assign eligible merchants to current native workflow versus proposed workflow | Does proposed recovery improve net value without harm? | Predeclared primary and guardrail rules pass; minimum detectable effect powered **[EXP-01][EXP-02][EXP-03]** |
| **5 — Canary expansion** | Expand only after pilot gate; preserve concurrent control and feature flag | Is the result stable by segment, cadence, reason, and maturity? | No guardrail breach; no sample-ratio mismatch; no novel harm **[EXP-04][EXP-05][EXP-08]** |
| **6 — Broad release or stop** | Document scale, cleanup, support, legal, and measurement ownership | Can the product operate beyond the pilot? | DRI decision: scale, narrow, or stop |

Before Stage 3, the Product DRI, Payments Engineering, Risk, Legal/Compliance, Support, and Analytics must freeze the exposure cap, duration, native-retry configuration, safety/value thresholds, power/MDE/horizon, and named primary and backup stop authorities. A safety stop is independent of efficacy. **[High][EXP-01][EXP-02][EXP-08][EXP-09][EXP-10]**

### 12.2 Experiment design

- **Decision:** scale, hold, narrow, or stop.
- **Hypothesis:** for processor-confirmed eligible obligations, the proposed state-aware recovery workflow increases net recovered obligation value versus the merchant’s current native workflow without increasing duplicates, disputes, complaints, fatigue, or hard/risk-block retries.
- **Unit:** merchant, persistently randomized; analyze merchant-period outcomes and cluster spillovers. **[High][EXP-01][EXP-06]**
- **Cohort:** first-failure date, with reason, cadence, method, amount band, and prior customer history.
- **Treatment:** one version: state-aware action, one controlled customer or processor-approved retry path, idempotent reconciliation, and outcome ledger.
- **Control:** current native recovery workflow.
- **Primary metric:** net recovered eligible-obligation value rate in Section 10.
- **Guardrails:** Section 10.3.
- **Power/MDE/horizon:** TBD from the frozen baseline and variance; statistician-reviewed before exposure. **[High][EXP-01][EXP-02]**
- **Analysis:** fixed horizon; no repeated uncorrected peeking; report uncertainty and heterogeneity. **[High][EXP-01][EXP-07]**

### 12.3 Kill and rollback criteria

| Signal | Precommitted trigger | Action |
|---|---|---|
| Duplicate or unknown-state second debit | Any confirmed duplicate or policy violation | Stop money movement; disable flag; preserve evidence; notify DRI/risk/support |
| Hard/risk-block retry | Any automatic attempt in a prohibited state | Stop variant; fix policy; review all affected obligations |
| Net recovery | Primary rule fails or materially deteriorates versus control | Pause; revert if safety or value case is no longer credible |
| Dispute/refund/complaint | Any non-compensable harm breach or credible severe-theme spike | Disable variant; route cases; preserve mature-cohort evidence |
| Message fatigue/opt-out | Frequency-cap, suppression, or complaint guardrail fails | Stop sends; honor opt-out; review template and channel |
| Processing error/latency | Recovery SLO or payment-path latency guardrail fails | Reduce or disable; page on-call **[EXP-09]** |
| Data integrity | Missing/duplicate event lineage or sample-ratio mismatch | Stop analysis and exposure; repair instrumentation before continuing **[EXP-04]** |

On kill: disable the feature flag, stop retries/messages, preserve logs, notify the DRI/risk/support owners, reconcile affected obligations, and state whether a restart is allowed. A restart requires root-cause correction, regression and contract tests, metric-card review, and written approval from the DRI, Risk, and Support owners; efficacy evidence is not required for a safety restart. **[High][EXP-08][EXP-10]**

## 13. Validation plan: real calls and survey

### 13.1 Purpose

This validation layer targets the weakest hypotheses: **H2** cadence, **H3** tool fragmentation, **H5** timing, and **H6** net outcome/harm. It also verifies H1’s state boundary and H8’s economic trigger. The allocation below is a **planning target, not evidence**.

### 13.2 Real validation calls

Plan **8** behavior-focused validation calls, within Aryan’s approved **5–8** range. No call has yet occurred and no call contributes evidence to this PRD.

| Planned allocation | Context | Primary hypotheses | Required artifact/behavior |
|---:|---|---|---|
| 3 | Recurring-revenue operators with a recent failed renewal | H2, H5, H6, H8 | Billing event/report, failure-to-resolution chronology, amount bands, customer action, churn disposition |
| 1 | Monthly subscription operator with a recovered event | H5 | Exact prompt, action, retry, settlement, and late-recovery timeline |
| 1 | Annual or one-off invoice operator | H2 | Cadence, terms, chasing sequence, final disposition, cost |
| 1 | India UPI small merchant | H1, H7 | PSP/bank statement timeline, UTR/status path, whether a second debit was avoided |
| 1 | International freelancer with a provider hold | H3, H8 | Provider/corridor/tool map, ownership, document effort, outcome |
| 1 | Recurring operator using a second tool for billing/support | H3, H6 | Actual tool map, spreadsheet/dashboard, count of same-obligation switches |

**Call method:** use the behavior-first sequence in [`validation-calls/validation-guide.md`](validation-calls/validation-guide.md): last concrete event → chronology → state evidence → customer action → operator action → cost → workaround → desired outcome. Do not pitch the product. Capture disconfirming and low-harm cases. **[High][INT-01][INT-03][INT-04][INT-05]**

**Call outputs:**

1. de-identified event chronology and tool map;
2. state/causality confidence and unresolved questions;
3. amount/time/customer/support consequence;
4. actual report, spreadsheet, dashboard, or support message when consented;
5. a saturation/disconfirmation memo; and
6. updates to H2/H3/H5/H6 with supporting and contradicting IDs.

**Pre-registered decision rules:** H2 becomes supported only if at least **3** calls document a repeatable cadence difference; H3 only if at least **2** calls document the same obligation crossing at least **2** tools with measurable cost; H5 only if at least **3** recovered events expose comparable time-to-recovery data; and H6 only if at least **3** operators use or explicitly calculate a net recovery/harm measure. Otherwise the hypothesis remains inconclusive. Saturation requires the final **3** calls to add no new failure locus, workaround, or disconfirming case. These are project decision rules, not empirical claims. **[Medium][INT-03][INT-04]**

**Execution gate:** the deletion deadline, incentive, referral card, and consent-storage decision remain unresolved. Complete them before the first call; until then, the plan is authorized but execution is blocked. **[High]**

### 13.3 Survey to run next

**Purpose:** test whether the recurring behavior found in the public accounts (VoC) and real calls appears beyond the recruited cases. The survey is about recent behavior, not feature enthusiasm or hypothetical intent. **[High][INT-01][INT-03]**

**Screener:** role; segment; payment responsibility; one qualifying incident in the declared window; processor/method; outcome. Exclude respondents without a concrete incident from behavioral questions.

**Behavioral questions:**

1. “In the last incident, what did the system say and what did you believe it meant?”
2. “What did you check, in what order, and where did the information disagree?”
3. “What did you ask the customer to do, and what happened next?”
4. “Approximately how much money and time were affected?”
5. “How many contacts or repeated attempts were needed?”
6. “What workaround did you use, and what remained unresolved?”

**Outcome checks:** incident locus, cadence, amount band, elapsed time, final disposition, customer effort, support effort, duplicate/refund/dispute outcome, and whether the native processor workflow was attempted.

**Analysis:** publish counts with the number of eligible responses as denominator; stratify by segment, cadence, method, and failure locus; keep “resolved quickly/no harm” cases; do not calculate population prevalence. The sample size and distribution target are **TBD after a response-rate pilot and before distribution**; no unsourced quota is presented as a finding. **[Medium][INT-03][INT-04]**

**Decision use:**

| Finding | PRD change |
|---|---|
| Same-obligation multi-tool fragmentation is repeated and costly | Validate L1; retain one processor for the prototype until event contracts are proven |
| Recovery is consistently early and later effort adds little | Define a short, segment-specific window; keep late recovery separate |
| Operators calculate net recovery and subtract harm | Promote net outcome view and make its guardrails explicit |
| Native processor recovery already solves the recurring case | Narrow or stop; do not add a separate layer |
| Material episodes are rare or low-cost | Reject a standalone product thesis; consider support tooling only |

## 14. “How this applies” to real products

### Stripe

Stripe already connects decline classification, Smart Retries, customer emails/update actions, recovery analytics, risk controls, idempotency, and dispute metrics. **[High][MET-03][MET-04][MET-05][MET-06][MET-07][MET-08][MET-09]**  
The PRD should make Stripe the benchmark contract: a processor-approved state, a customer-controlled action, one idempotent obligation trail, and mature outcome reporting.  
It must not recreate Smart Retries as a generic button: hard declines are not retryable, and the reviewed Smart Retries product excludes India-issued cards. **[High][PAY-03][PAY-05]**  
Incremental value must therefore be proven against native recovery rather than assumed from a new dashboard. **[Medium][V074][V078][V102]**

**Product implication:** integrate or extend native primitives; do not rebuild retries, email, idempotency, or analytics unless the selected processor demonstrably lacks them.

### Toast

Toast cannot reprocess the same declined or errored card; its documented path is alternate payment collection. **[High][TOAST-01][TOAST-02]**  
Its deposit workflow distinguishes batch timing, missing submission, rejected deposit, fraud hold, capture failure, and bank delay, and warns against manual recapture. **[High][TOAST-03]**  
Apply this as a state-first and support-packet benchmark: name the state, preserve the open obligation, collect another method, and prepare the evidence processor support requests. **[Medium][TOAST-03]**

**Product implication:** reuse the alternate-collection and support-packet pattern; avoid reprocessing the same card or manual recapture.

### Affirm

Affirm’s `onFail` callback combines shopper exit, cancellation, and decline, so it is a recovery trigger rather than a retryability decision. **[High][AFFIRM-02]**  
Affirm’s shopper path includes waiting, checking pending state, updating the method, trying another method, and contacting the bank. **[High][AFFIRM-04][AFFIRM-05]**  
Apply this by separating shopper intent from processor outcome and never presenting a duplicate application while the prior state is processing. **[High][AFFIRM-01][AFFIRM-03]**

**Product implication:** avoid a generic retry for this locus; use only a supported shopper-state path.

### Sardine

Sardine separates approve, step-up, hold, decline, route, review, and payout controls, with reason codes and audit trails. **[High][SARDINE-01][SARDINE-04]**  
Recovery must not bypass risk decisions, loosen fraud thresholds, or retry a hold/risk block. **[High][PAY-03][PAY-05][PAY-07]**  
Apply this by treating risk as a non-compensable guardrail: report recovered value beside false positives, fraud, disputes, holds, and review workload. **[High][SARDINE-02][SARDINE-03][MET-09]**

**Product implication:** integrate structured risk states and reason codes; never provide a merchant override that bypasses risk policy.

### Twilio

Twilio supplies communication states, opt-out/suppression, delivery/engagement events, and duplicate-aware delivery; it does not decide payment retryability. **[High][TWILIO-01][TWILIO-02][TWILIO-03][TWILIO-04]**  
Communication retry and payment retry must remain separate loops, and delivery/open/click cannot substitute for eventual settlement. **[High][MET-03][TWILIO-05]**  
Apply this by starting with one channel/template and linking message state, customer action, and payment outcome back to one obligation. **[Medium][TWILIO-01][TWILIO-03]**

**Product implication:** integrate one communication channel with suppression and deduplication; never treat communication retry as payment retry.

### Instacart

Instacart authorizes retry or backup-method charging for order amounts that may include adjustments, replacements, and tips, while the shopper remains liable. **[High][INSTACART-02]**  
Its help paths emphasize payment-method correction, pending authorization checks, browser/device troubleshooting, support escalation, and alternate-channel completion. **[High][INSTACART-01]**  
Apply this as an obligation-graph and customer-control benchmark, not as evidence that a small merchant needs a universal layer. **[Medium][INSTACART-01][INSTACART-02][INSTACART-03]**

**Product implication:** reuse the obligation-graph and customer-control pattern; avoid copying platform-scale scope into the pilot.

## 15. Appendix

### 15.1 Sampling plan and coding method

The full pre-declared method is in [`voc/sampling-plan.md`](voc/sampling-plan.md).

- **Corpus:** 118 public accounts from a target of 80–120; required segment minimums met.
- **Screening:** 1,274 detailed units screened; 118 included; 1,156 excluded.
- **Segments:** `UPI` 27, `INTL` 43, `SAAS` 36, `TREAS` 11, `OTHER` 1.
- **Platforms:** Reddit 112, G2 3, Capterra 2, Indie Hackers 1.
- **Eligibility window:** public source posted or materially updated from 2024-12-16 through 2026-12-16; observed corpus dates run from 2025-01-10 through 2026-12-11.
- **Identity:** no names, handles, profile links, avatars, private messages, or copied body text are committed.
- **Quotes:** one short excerpt per account only after exact source checking; otherwise an evidence-bounded paraphrase.
- **Private material:** raw Firecrawl payloads and working codings remain under ignored `voc/private/`.

### 15.2 Coding scheme

| Code | Definition |
|---|---|
| `soft decline` | Temporary or buyer-correctable refusal that the source characterizes as recoverable |
| `hard decline` | Payment not accepted and the same method/path not immediately retryable |
| `UPI failure` | Failed, pending, reversed, or debited-not-credited UPI transaction |
| `payout hold` | Funds delayed, held, returned, or inaccessible |
| `chargeback/dispute` | Settled payment contested or reversed |
| `retry failure` | Retry/repeat attempt also failed or created uncertainty |
| `subscription dunning` | Failed renewal/membership entered a recovery/cancellation flow |

Cross-cutting themes use the fixed T1–T8 scheme summarized in Section 3.2 and specified in [`voc/sampling-plan.md`](voc/sampling-plan.md). A row can carry multiple themes. Theme strength is governed by the account/platform threshold in Section 3.2.

### 15.3 Requirement-to-evidence and implementation trace

The table maps each build requirement to its product decision and the exact supporting public-account IDs. The processor mapping, event-version table, data owner, acceptance test, and rollback test remain **pre-implementation gates**, because no processor is selected yet.

| Requirement | Goal / opportunity | Persona / screen | Metric or guardrail | Supporting VoC IDs | Pre-implementation gate |
|---|---|---|---|---|---|
| M1 | G1 / O1 | Persona A / Obligation Detail | State correctness; unknown second debit **0 permitted** | V074, V077, V079, V087, V090, V095, V096, V097, V098, V105; V001, V003, V015, V019, V020, V025 | Authoritative event/version and transition map |
| M2 | G1/G2 / O1/O2 | Persona A / Action Composer | Eligibility rate; hard/risk retry **0 permitted** | V073, V074, V077, V079, V081, V086, V087, V090, V095, V096, V097, V100, V104, V105 | Processor decision table, mandate validity, notice timing, native-retry state |
| M3 | G3 / O1/O3 | Persona A / Audit and Guardrails | Duplicate and unknown-state absolute-zero stops | V015, V075, V076, V078, V080, V083, V086, V087, V088, V090, V091, V092, V095, V096, V097, V102, V106 | Obligation/attempt IDs, event order, transport idempotency contract |
| M4 | G2 / O2 | Persona A / Customer secure update | Customer-action completion; consent suppression | V073, V074, V078, V080, V104; V029, V032, V045, V048, V051, V054, V055, V057, V069 | Processor-hosted link, method scope, consent and privacy review |
| M5 | G2 / O2 | Persona A / Action Composer | Frequency-cap, complaint, and opt-out guardrails | V072, V073, V074, V078, V080, V104, V106, V110, V113, V114, V116 | One channel/template, quiet hours, suppression, copy approval |
| M6 | G1/G4 / O1/O3 | Persona A / Obligation Detail + Outcome Dashboard | Eligible/all-first-failure cohorts; mature recovery | V074, V078, V083, V087, V088, V090, V095, V096, V097, V101, V102 | Event lineage, maturity window, reconciliation contract |
| M7 | G3 / O1/O3 | Persona A / Audit and Guardrails | Duplicate, hard/risk retry, unknown debit, privacy absolute-zero stops | V015, V075, V076, V078, V080, V083, V086, V087, V088, V090, V091, V092, V095, V096, V097, V102, V106 | Policy allowlist, risk ownership, kill-switch test |
| M8 | G4 / O3 | Persona A / Outcome Dashboard | Net recovery plus mature leakage | V076, V079, V083, V087, V088, V090, V101 | Metric card, cost valuation, dispute/refund maturity |
| M9 | G1/G3 / O1/O3 | Persona A / Audit and Guardrails | Event completeness, SRM, rollback | V001, V003, V015, V016, V019, V020, V022, V023, V024, V027; V073, V081, V091, V095, V097, V102 | Audit schema, event ownership, flag rollback |
| S1 | G4 / O3 | Persona A / Outcome Dashboard | Reconciliation/support burden | V071, V078, V079, V080, V090, V091, V095, V097, V102; V029, V031, V032, V035, V038, V039, V040, V045, V048, V050, V051, V056, V059, V061, V065, V068, V069 | Contact/action event taxonomy and cost basis |
| S2 | G4 / O3 | Persona A / Outcome Dashboard | Failed-payment vs voluntary churn/service loss | V076, V079, V083, V087, V088, V090, V101 | Cancellation and access-state mapping |
| S3 | G2/G4 / O2/O3 | Persona A / Action Composer | Service-access and customer-harm guardrails | V078, V093 | Grace/cancellation/access policy and owner |
| S4 | G1 / O4 | Persona A / Support Packet | Support burden, privacy | V016, V019, V029, V040, V067 | Minimum-field packet and processor export contract |
| S5 | G1 / O5 | Persona B / Obligation Detail | UPI unknown second debit **0 permitted** | V001, V003, V015, V016, V019, V020, V022, V023, V024, V027 | PSP/bank status and escalation ownership map |
| S6 | G5 / O1/O2/O3 | Persona A / experiment view | Assignment integrity, sample-ratio mismatch, outcome completeness | V071–V106 segment evidence base; `V074`, `V078`, `V083`, `V087`, `V090`, `V095`, `V096`, `V097`, `V102` | Persistent assignment, event specs, deviation log |

### 15.4 Source map

- **Market, company, competitive, constraint, and metric sources:** [`sources.md`](sources.md).
- **Public-account corpus and fields:** [`voc/corpus.csv`](voc/corpus.csv).
- **Per-account URL/date register:** [`voc/source-register.md`](voc/source-register.md).
- **VoC synthesis and hypothesis judgments:** [`voc/synthesis.md`](voc/synthesis.md).
- **Bias and inferential limits:** [`voc/bias-and-limits.md`](voc/bias-and-limits.md).
- **Research files:** [`research/problem-size.md`](research/problem-size.md), [`research/company-landscape.md`](research/company-landscape.md), [`research/competitors.md`](research/competitors.md), [`research/constraints.md`](research/constraints.md), [`research/white-space.md`](research/white-space.md), and [`research/hypotheses.md`](research/hypotheses.md).

### 15.5 Open product decision

This PRD is a **narrow, reversible product hypothesis**. It may proceed to prototype only after the selected processor, recurring method, merchant cohort, event contract, and baseline are named. It may not claim market prevalence, a universal cross-processor need, pricing, or a performance target from the current evidence. **[High][SIZE-01][SIZE-04][SIZE-18][COMP-01][COMP-06]**
