"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Forward } from "lucide-react";
import { FLAGSHIPS, type Project } from "@/data/projects";
import { GithubIcon, ProductIcon } from "@/components/icons";
import { MENU_BAR_HEIGHT, useDesktopStore } from "@/store/desktop";

function CardIcon({ slug }: { slug: string }) {
  return <ProductIcon slug={slug} size="md" />;
}

const SIM_STEPS = [
  {
    step: 0,
    query: "How long does the battery last?",
    sourceTitle: "Trailhead GPS manual — Battery",
    sourceSnippet: "The Trailhead GPS runs for 36 hours on a full charge. A 15-minute fast charge adds about 6 hours.",
    answer: null,
    receipt: null,
    handoff: false,
  },
  {
    step: 1,
    query: "How long does the battery last?",
    sourceTitle: "Trailhead GPS manual — Battery",
    sourceSnippet: "The Trailhead GPS runs for 36 hours on a full charge. A 15-minute fast charge adds about 6 hours.",
    answer: null,
    receipt: null,
    handoff: false,
  },
  {
    step: 2,
    query: "How long does the battery last?",
    sourceTitle: "Trailhead GPS manual — Battery",
    sourceSnippet: "The Trailhead GPS runs for 36 hours on a full charge. A 15-minute fast charge adds about 6 hours.",
    answer: "Up to 36 hours on a full charge (+6 hrs with a 15-min fast charge).",
    receipt: "Receipt: Battery · 1 credit",
    handoff: false,
  },
  {
    step: 3,
    query: "Do you ship spare GPS mounts to Leh?",
    sourceTitle: "No matching passage above threshold",
    sourceSnippet: "Shipping policy covers standard regional carriers; custom mount stock isn't listed.",
    answer: "Not covered in docs — routed to support team.",
    receipt: "Handoff · 0 credits",
    handoff: true,
  },
] as const;

export function NeauralSimulation({ active }: { active: boolean }) {
  const reduceMotion = useReducedMotion();
  const [stepIdx, setStepIdx] = useState(2);

  useEffect(() => {
    if (reduceMotion || !active) return;
    const id = window.setInterval(() => {
      setStepIdx((s) => (s + 1) % SIM_STEPS.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [active, reduceMotion]);

  const frame = reduceMotion ? SIM_STEPS[2] : SIM_STEPS[stepIdx];
  const highlightSource = frame.step >= 1 && !frame.handoff;

  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-[#0b0d13] p-3 text-white">
      {/* Top bar inside simulation */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-white/80">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Support widget
        </div>
        <span className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white/75">
          Simulated
        </span>
      </div>

      {/* Customer query */}
      <div className="rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5">
        <div className="text-[9.5px] font-bold uppercase tracking-wider text-white/50">
          Customer
        </div>
        <div className="mt-0.5 truncate text-[11.5px] font-medium text-white">
          {frame.query}
        </div>
      </div>

      {/* Matching source passage + Cited reply / Handoff */}
      <div className="grid grid-cols-1 gap-1.5">
        <div
          className={`rounded-lg border px-2.5 py-1.5 transition-colors duration-300 ${
            frame.handoff
              ? "border-amber-400/35 bg-amber-500/10"
              : highlightSource
                ? "border-emerald-400/45 bg-emerald-500/12"
                : "border-white/10 bg-white/[0.03]"
          }`}
        >
          <div className="flex items-center justify-between gap-2 text-[9.5px] font-bold uppercase tracking-wider">
            <span className={frame.handoff ? "text-amber-300" : "text-emerald-300"}>
              {frame.sourceTitle}
            </span>
          </div>
          <p className="mt-0.5 line-clamp-1 text-[10.5px] text-white/75">
            {frame.sourceSnippet}
          </p>
        </div>

        <div className="flex min-h-[26px] items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1">
          {frame.answer ? (
            <>
              <span className="line-clamp-1 text-[10.5px] font-medium text-white/95">
                {frame.answer}
              </span>
              <span
                className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-bold ${
                  frame.handoff
                    ? "bg-amber-400/20 text-amber-200"
                    : "bg-emerald-400/20 text-emerald-200"
                }`}
              >
                {frame.handoff ? <Forward size={10} /> : <CheckCircle2 size={10} />}
                {frame.receipt}
              </span>
            </>
          ) : (
            <span className="text-[10.5px] text-white/55">
              {frame.step === 0 ? "Searching indexed passages…" : "Verifying passage match…"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

const PRODWIC_STEPS = [
  {
    step: 0,
    tag: "12 Templates",
    docTitle: "Hosted team workspace",
    docMeta: "Feature PRD · Context on",
    sectionTitle: "Context · Personas · Metrics",
    diffBefore: null,
    diffAfter: null,
    sectionBody: "Product vision & rubric loaded across 10 sections.",
    outputTitle: "Proposing sentence edit…",
    outputTag: "BYOK AI",
    ready: false,
  },
  {
    step: 1,
    tag: "Diff review",
    docTitle: "Goals & Success Metrics",
    docMeta: "Inline diff · 87% rubric",
    sectionTitle: "Proposed AI edit",
    diffBefore: "session and",
    diffAfter: "session, invite teammates",
    sectionBody: null,
    outputTitle: "Review edit in sentence",
    outputTag: "Y / N",
    ready: false,
  },
  {
    step: 2,
    tag: "Live · Ready",
    docTitle: "Hosted team workspace",
    docMeta: "Approved · v2 saved",
    sectionTitle: "Rubric score · 87%",
    diffBefore: null,
    diffAfter: null,
    sectionBody: "Diff accepted, roadmap locked & ready to export .md",
    outputTitle: "PRD & Roadmap exported",
    outputTag: "Live",
    ready: true,
  },
] as const;

export function ProdwicVisual({ active }: { active: boolean }) {
  const reduceMotion = useReducedMotion();
  const [stepIdx, setStepIdx] = useState(1);
  const [decision, setDecision] = useState<"accepted" | "rejected" | null>(null);

  useEffect(() => {
    if (reduceMotion || !active) return;
    const id = window.setInterval(() => {
      setDecision(null);
      setStepIdx((s) => (s + 1) % PRODWIC_STEPS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [active, reduceMotion]);

  const frame = reduceMotion ? PRODWIC_STEPS[1] : PRODWIC_STEPS[stepIdx];

  const handleDecision = (choice: "accepted" | "rejected") => {
    setDecision(choice);
    if (choice === "accepted") {
      setStepIdx(2);
    }
  };

  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-[#0b0d13] p-2.5 text-white">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[10px] font-semibold leading-none text-white/80">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Prodwic / PRD
        </div>
        <button
          type="button"
          onClick={() => {
            setDecision(null);
            setStepIdx((s) => (s + 1) % PRODWIC_STEPS.length);
          }}
          className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[9px] font-bold uppercase leading-none tracking-wider text-white/80 transition-colors hover:bg-white/15"
        >
          {frame.tag}
        </button>
      </div>

      <div className="rounded-lg border border-white/10 bg-white/[0.05] px-2 py-1">
        <div className="flex items-center justify-between gap-2 text-[9px] font-bold uppercase leading-tight tracking-wider text-white/50">
          <span>PRD / Feature</span>
          <span className="text-white/65">{frame.docMeta}</span>
        </div>
        <div className="truncate text-[11px] font-medium leading-tight text-white">
          {frame.docTitle}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-1">
        <div
          className={`rounded-lg border px-2 py-1 transition-colors duration-300 ${
            frame.step === 1
              ? "border-emerald-400/40 bg-emerald-500/10"
              : frame.ready
                ? "border-emerald-400/45 bg-emerald-500/12"
                : "border-white/10 bg-white/[0.03]"
          }`}
        >
          <div className="text-[9px] font-bold uppercase leading-tight tracking-wider text-emerald-300">
            {frame.sectionTitle}
          </div>
          {frame.diffBefore && frame.diffAfter ? (
            <p className="line-clamp-1 text-[10px] leading-tight text-white/85">
              Onboard in one{" "}
              <span className="rounded bg-rose-500/25 px-1 text-rose-200 line-through">
                {frame.diffBefore}
              </span>{" "}
              <span className="rounded bg-emerald-500/25 px-1 text-emerald-200">
                {frame.diffAfter}
              </span>
            </p>
          ) : (
            <p className="line-clamp-1 text-[10px] leading-tight text-white/75">
              {decision === "rejected"
                ? "Edit rejected — original wording kept."
                : frame.sectionBody}
            </p>
          )}
        </div>

        <div className="flex min-h-[22px] items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-0.5">
          <span className="line-clamp-1 text-[10px] font-medium leading-tight text-white/95">
            {decision === "rejected" ? "Kept original line" : frame.outputTitle}
          </span>
          {frame.step === 1 ? (
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => handleDecision("accepted")}
                className="rounded-full bg-emerald-400/25 px-1.5 py-0.5 text-[9px] font-bold leading-none text-emerald-200 transition-colors hover:bg-emerald-400/35"
              >
                Accept Y
              </button>
              <button
                type="button"
                onClick={() => handleDecision("rejected")}
                className="rounded-full bg-white/10 px-1.5 py-0.5 text-[9px] font-bold leading-none text-white/75 transition-colors hover:bg-white/20"
              >
                Reject N
              </button>
            </div>
          ) : (
            <span
              className={`inline-flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-bold leading-none ${
                frame.ready
                  ? "bg-emerald-400/20 text-emerald-200"
                  : "bg-white/10 text-white/75"
              }`}
            >
              {frame.ready && <CheckCircle2 size={10} />}
              {frame.outputTag}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

const REVOLUT_STEPS = [
  {
    step: 0,
    cohort: "1,863 cleaned reviews · 52/52 checks",
    findingTitle: "KYC / verification (1–2★)",
    findingBody: "38.6% India Beta (66/171) vs 19.4% Global (82/423)",
    metricText: "+19.2 pp gap · p<0.001",
    tag: "Wilson CI",
    highlight: false,
  },
  {
    step: 1,
    cohort: "8-stage RBI PPI onboarding funnel",
    findingTitle: "Top drop-off: KYC submitted",
    findingBody: "Leads baseline (0.765), severity & equal-weight scoring",
    metricText: "Score 0.765 · Rank #1",
    tag: "Funnel model",
    highlight: true,
  },
  {
    step: 2,
    cohort: "Proposed 50/50 KYC-status test",
    findingTitle: "North Star: Weekly Active Payers",
    findingBody: "1,565/arm (3,130 total) · 2.57 wks at assumed 50% base",
    metricText: "8-page PDF + XLSX live",
    tag: "Outside-in",
    highlight: true,
  },
] as const;

export function RevolutTeardownVisual({ active }: { active: boolean }) {
  const reduceMotion = useReducedMotion();
  const [stepIdx, setStepIdx] = useState(1);

  useEffect(() => {
    if (reduceMotion || !active) return;
    const id = window.setInterval(() => {
      setStepIdx((s) => (s + 1) % REVOLUT_STEPS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [active, reduceMotion]);

  const frame = reduceMotion ? REVOLUT_STEPS[1] : REVOLUT_STEPS[stepIdx];

  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-[#0b0d13] p-3 text-white">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-white/80">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
          Product teardown
        </div>
        <span className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white/75">
          {frame.tag}
        </span>
      </div>

      <div className="rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5">
        <div className="text-[9.5px] font-bold uppercase tracking-wider text-white/50">
          Evidence base
        </div>
        <div className="mt-0.5 truncate text-[11.5px] font-medium text-white">
          {frame.cohort}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-1.5">
        <div
          className={`rounded-lg border px-2.5 py-1.5 transition-colors duration-300 ${
            frame.highlight
              ? "border-blue-400/45 bg-blue-500/12"
              : "border-white/10 bg-white/[0.03]"
          }`}
        >
          <div className="text-[9.5px] font-bold uppercase tracking-wider text-blue-300">
            {frame.findingTitle}
          </div>
          <p className="mt-0.5 line-clamp-1 text-[10.5px] text-white/75">
            {frame.findingBody}
          </p>
        </div>

        <div className="flex min-h-[26px] items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1">
          <span className="line-clamp-1 text-[10.5px] font-medium text-white/95">
            {frame.metricText}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-blue-400/20 px-2 py-0.5 text-[9.5px] font-bold text-blue-200">
            <CheckCircle2 size={10} />
            52/52 checks
          </span>
        </div>
      </div>
    </div>
  );
}

const RECOVERY_STEPS = [
  {
    step: 0,
    cohort: "118 coded public accounts · 1,274 screened",
    findingTitle: "State opacity & recon burden",
    findingBody: "51/118 state ambiguity · 57/118 manual reconciliation",
    metricText: "Obligation ≠ Attempt",
    tag: "PRD · VoC",
    highlight: false,
  },
  {
    step: 1,
    cohort: "Notion PRD + FigJam Flows + Figma UI",
    findingTitle: "9 Must-have + 6 Should-have",
    findingBody: "Unknown-state & hard-decline retry: 0 permitted",
    metricText: "5-screen prototype live",
    tag: "Guardrails",
    highlight: true,
  },
  {
    step: 2,
    cohort: "Discovery-grade single-processor pilot",
    findingTitle: "Customer update -> Settlement",
    findingBody: "Method update stays In Recovery until linked settle",
    metricText: "Usability: PENDING",
    tag: "Stage 0-6",
    highlight: true,
  },
] as const;

export function PaymentRecoveryVisual({ active }: { active: boolean }) {
  const reduceMotion = useReducedMotion();
  const [stepIdx, setStepIdx] = useState(1);

  useEffect(() => {
    if (reduceMotion || !active) return;
    const id = window.setInterval(() => {
      setStepIdx((s) => (s + 1) % RECOVERY_STEPS.length);
    }, 2600);
    return () => window.clearInterval(id);
  }, [active, reduceMotion]);

  const frame = reduceMotion ? RECOVERY_STEPS[1] : RECOVERY_STEPS[stepIdx];

  return (
    <div className="relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-xl border border-white/12 bg-[#0b0d13] p-3 text-white">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-white/80">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          PRD · Failed-Payment Recovery
        </div>
        <span className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[9.5px] font-bold uppercase tracking-wider text-white/75">
          {frame.tag}
        </span>
      </div>

      <div className="rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1.5">
        <div className="text-[9.5px] font-bold uppercase tracking-wider text-white/50">
          Artifacts &amp; evidence
        </div>
        <div className="mt-0.5 truncate text-[11.5px] font-medium text-white">
          {frame.cohort}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-1.5">
        <div
          className={`rounded-lg border px-2.5 py-1.5 transition-colors duration-300 ${
            frame.highlight
              ? "border-emerald-400/45 bg-emerald-500/12"
              : "border-white/10 bg-white/[0.03]"
          }`}
        >
          <div className="text-[9.5px] font-bold uppercase tracking-wider text-emerald-300">
            {frame.findingTitle}
          </div>
          <p className="mt-0.5 line-clamp-1 text-[10.5px] text-white/75">
            {frame.findingBody}
          </p>
        </div>

        <div className="flex min-h-[26px] items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1">
          <span className="line-clamp-1 text-[10.5px] font-medium text-white/95">
            {frame.metricText}
          </span>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-400/20 px-2 py-0.5 text-[9.5px] font-bold text-emerald-200">
            <CheckCircle2 size={10} />
            15 sections
          </span>
        </div>
      </div>
    </div>
  );
}

interface CardPosition {
  x: number;
  y: number;
  w: number;
}

function defaultCardLayout(vw: number): Record<string, CardPosition> {
  if (vw >= 1440) {
    return {
      neaural: { x: 108, y: 132, w: 300 },
      prodwic: { x: 424, y: 132, w: 300 },
      "revolut-india-teardown": { x: 740, y: 132, w: 300 },
      "failed-payment-recovery": { x: 108, y: 472, w: 300 },
    };
  }
  if (vw >= 1280) {
    return {
      neaural: { x: 104, y: 132, w: 274 },
      prodwic: { x: 392, y: 132, w: 274 },
      "revolut-india-teardown": { x: 680, y: 132, w: 274 },
      "failed-payment-recovery": { x: 104, y: 466, w: 274 },
    };
  }
  if (vw >= 1080) {
    return {
      neaural: { x: 100, y: 132, w: 288 },
      prodwic: { x: 404, y: 132, w: 288 },
      "revolut-india-teardown": { x: 100, y: 464, w: 288 },
      "failed-payment-recovery": { x: 404, y: 464, w: 288 },
    };
  }
  return {
    neaural: { x: 100, y: 132, w: 292 },
    prodwic: { x: 100, y: 462, w: 292 },
    "revolut-india-teardown": { x: 408, y: 132, w: 292 },
    "failed-payment-recovery": { x: 408, y: 462, w: 292 },
  };
}

function DesktopBuildCard({
  project,
  pos,
  zIndex,
  isActive,
  onFocus,
  onHoverChange,
  onMove,
}: {
  project: Project;
  pos: CardPosition;
  zIndex: number;
  isActive: boolean;
  onFocus: () => void;
  onHoverChange: (hovered: boolean) => void;
  onMove: (x: number, y: number) => void;
}) {
  const openApp = useDesktopStore((s) => s.openApp);
  const cardRef = useRef<HTMLDivElement>(null);
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);
  const rafRef = useRef(0);
  const pendingRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setOnScreen(entry?.isIntersecting ?? true),
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const sync = () => setTabVisible(document.visibilityState === "visible");
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const flush = useCallback(() => {
    rafRef.current = 0;
    const p = pendingRef.current;
    pendingRef.current = null;
    if (p) onMove(p.x, p.y);
  }, [onMove]);

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("a, button")) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    onFocus();
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d) return;
    pendingRef.current = {
      x: d.origX + e.clientX - d.startX,
      y: d.origY + e.clientY - d.startY,
    };
    if (!rafRef.current) rafRef.current = requestAnimationFrame(flush);
  };

  const endDrag = (e: React.PointerEvent) => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    flush();
    if (dragRef.current && e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
  };

  const shouldAnimate = isActive && onScreen && tabVisible;

  return (
    <article
      ref={cardRef}
      aria-label={`${project.title} build card`}
      className="pointer-events-auto absolute left-0 top-0"
      style={{
        width: pos.w,
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        zIndex,
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onMouseEnter={() => onHoverChange(true)}
      onMouseLeave={() => onHoverChange(false)}
      onFocus={() => onFocus()}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="build-card-glass flex cursor-grab flex-col gap-3 p-3.5 active:cursor-grabbing"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <CardIcon slug={project.slug} />
            <div className="min-w-0">
              <div className="type-eyebrow flex items-center gap-1.5 text-white/75">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    project.status === "Live" ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                />
                {project.eyebrow ?? project.status}
              </div>
              <h2 className="type-headline truncate text-[17px] text-white">
                {project.title}
              </h2>
            </div>
          </div>

          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} on GitHub`}
              className="rounded-lg p-1.5 text-white/75 hover:bg-white/10 hover:text-white"
            >
              <GithubIcon size={16} />
            </a>
          )}
        </div>

        {/* 16:9 visual area */}
        {project.slug === "neaural" ? (
          <NeauralSimulation active={shouldAnimate} />
        ) : project.slug === "revolut-india-teardown" ? (
          <RevolutTeardownVisual active={shouldAnimate} />
        ) : project.slug === "failed-payment-recovery" ? (
          <PaymentRecoveryVisual active={shouldAnimate} />
        ) : (
          <ProdwicVisual active={shouldAnimate} />
        )}

        {/* One-line problem statement (hidden if unfilled) */}
        {project.problemOneLiner && (
          <p className="text-[13.5px] font-medium leading-snug text-white/85">
            {project.problemOneLiner}
          </p>
        )}

        {/* Actions */}
        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs"
            >
              Try it live <ArrowUpRight size={13} />
            </a>
          )}
          <button
            type="button"
            onClick={() => openApp("projects", { slug: project.slug })}
            className="btn-secondary-glass inline-flex flex-1 items-center justify-center rounded-lg px-3 py-2 text-xs"
          >
            Open case
          </button>
        </div>
      </motion.div>
    </article>
  );
}

export default function BuildCards() {
  const [positions, setPositions] = useState<Record<string, CardPosition>>(() =>
    defaultCardLayout(typeof window !== "undefined" ? window.innerWidth : 1280),
  );
  const [focusedSlug, setFocusedSlug] = useState<string>("neaural");
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [order, setOrder] = useState<string[]>(["prodwic", "revolut-india-teardown", "failed-payment-recovery", "neaural"]);

  useEffect(() => {
    const sync = () => setPositions(defaultCardLayout(window.innerWidth));
    sync();
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, []);

  const focusCard = useCallback((slug: string) => {
    setFocusedSlug(slug);
    setOrder((prev) => [...prev.filter((s) => s !== slug), slug]);
  }, []);

  const moveCard = useCallback((slug: string, rawX: number, rawY: number) => {
    const vw = typeof window !== "undefined" ? window.innerWidth : 1280;
    const vh = typeof window !== "undefined" ? window.innerHeight : 800;
    setPositions((prev) => {
      const cur = prev[slug];
      if (!cur) return prev;
      const x = Math.min(Math.max(rawX, 88), Math.max(88, vw - 80));
      const y = Math.min(Math.max(rawY, MENU_BAR_HEIGHT + 8), Math.max(MENU_BAR_HEIGHT + 8, vh - 80));
      return { ...prev, [slug]: { ...cur, x, y } };
    });
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-[5] hidden md:block">
      {FLAGSHIPS.map((project) => {
        const pos = positions[project.slug];
        if (!pos) return null;
        const z = 5 + Math.max(0, order.indexOf(project.slug));
        const active = focusedSlug === project.slug || hoveredSlug === project.slug;
        return (
          <DesktopBuildCard
            key={project.slug}
            project={project}
            pos={pos}
            zIndex={z}
            isActive={active}
            onFocus={() => focusCard(project.slug)}
            onHoverChange={(h) => setHoveredSlug(h ? project.slug : null)}
            onMove={(x, y) => moveCard(project.slug, x, y)}
          />
        );
      })}
    </div>
  );
}

/** Mobile swipeable build card variant. */
export function MobileBuildCard({
  project,
  compact = false,
  onOpenCase,
}: {
  project: Project;
  compact?: boolean;
  onOpenCase: () => void;
}) {
  const [onScreen, setOnScreen] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => setOnScreen(entry?.isIntersecting ?? true),
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const sync = () => setTabVisible(document.visibilityState === "visible");
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  return (
    <article
      ref={ref}
      className={`build-card-glass flex shrink-0 snap-center flex-col ${compact ? "mobile-project-card" : "w-[84vw] max-w-[330px] gap-2.5 p-3.5"}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <CardIcon slug={project.slug} />
          <div className="min-w-0">
            <div className="type-eyebrow flex items-center gap-1.5 text-white/75">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  project.status === "Live" ? "bg-emerald-400" : "bg-amber-400"
                }`}
              />
              {project.eyebrow ?? project.status}
            </div>
            <h2 className="type-headline truncate text-base text-white">
              {project.title}
            </h2>
          </div>
        </div>
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="rounded-lg p-1.5 text-white/75 hover:bg-white/10 hover:text-white"
          >
            <GithubIcon size={15} />
          </a>
        )}
      </div>

      {project.slug === "neaural" ? (
        <NeauralSimulation active={onScreen && tabVisible} />
      ) : project.slug === "revolut-india-teardown" ? (
        <RevolutTeardownVisual active={onScreen && tabVisible} />
      ) : project.slug === "failed-payment-recovery" ? (
        <PaymentRecoveryVisual active={onScreen && tabVisible} />
      ) : (
        <ProdwicVisual active={onScreen && tabVisible} />
      )}

      {project.problemOneLiner && (
        <p className={`${compact ? "line-clamp-2 text-[11px]" : "text-[13px]"} font-medium leading-snug text-white/85`}>
          {project.problemOneLiner}
        </p>
      )}

      <div className="flex items-center gap-2">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-primary inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs"
          >
            {compact ? "Live" : "Try it live"} <ArrowUpRight size={compact ? 11 : 13} />
          </a>
        )}
        <button
          type="button"
          onClick={onOpenCase}
          className="btn-secondary-glass inline-flex flex-1 items-center justify-center rounded-lg px-3 py-2 text-xs"
        >
          {compact ? "Case" : "Open case"}
        </button>
      </div>
    </article>
  );
}
