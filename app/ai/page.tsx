import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CTABand } from "@/components/CTABand";
import { Ornament } from "@/components/Ornament";
import { PERSONAS } from "@/lib/content";

const persona = PERSONAS.find((p) => p.slug === "ai")!;

export const metadata: Metadata = {
  title: "AI Consulting",
  description: persona.summary,
};

const outcomes = [
  {
    title: "Cut costs",
    body: "Replace slow, manual work with AI that handles the repetitive parts — so the same team does far more.",
  },
  {
    title: "Move faster",
    body: "Ship in days what used to take quarters. Drafts, analysis, prototypes, and tooling, on demand.",
  },
  {
    title: "Hit your aims",
    body: "We start from your actual goals and build the workflows that get you there — not generic demos.",
  },
];

const steps = [
  {
    n: "01",
    title: "Find the leverage",
    body: "We map your workflows and pinpoint where AI saves the most time, money, and friction.",
  },
  {
    n: "02",
    title: "Build it with your team",
    body: "I teach your people to use Claude and Codex hands-on, and we set up exactly what you need together.",
  },
  {
    n: "03",
    title: "You own it",
    body: "The systems, prompts, and code stay with you. The IP is yours — and so is the capability.",
  },
];

export default function AIPage() {
  return (
    <>
      <PageHeader eyebrow={persona.eyebrow} title={persona.title} summary={persona.summary} />

      {/* Outcomes */}
      <section className="mx-auto mt-12 max-w-5xl px-5 sm:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {outcomes.map((o) => (
            <div
              key={o.title}
              className="rounded-2xl border border-[var(--line)] bg-[var(--panel)]/40 p-7"
            >
              <h3 className="font-display text-2xl text-[var(--text)]">{o.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{o.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works — a genuine engagement sequence, so the numbering means something. */}
      <section className="mx-auto mt-20 max-w-5xl px-5 sm:px-8">
        <h2 className="text-center font-display text-3xl text-[var(--text)] sm:text-4xl">
          How we work together
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n}>
              <p className="font-display text-5xl text-[var(--accent)]/40">{s.n}</p>
              <h3 className="mt-3 font-display text-xl text-[var(--text)]">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto mt-20 max-w-5xl px-5 sm:px-8">
        <Ornament />
      </div>

      {/* IP-is-yours highlight */}
      <section className="mx-auto mt-16 max-w-3xl px-5 text-center sm:px-8">
        <p className="kicker">The difference</p>
        <p className="mt-5 font-display text-2xl leading-snug text-[var(--text)] sm:text-3xl">
          I don&rsquo;t sell you a black box. I teach your team to build with the best AI
          tools available — and everything we create belongs to you.
        </p>
      </section>

      <CTABand
        heading="Ready to put AI to work?"
        body="Tell me what you're trying to achieve, and I'll show you where AI can take you there faster."
        primaryLabel="Book a conversation"
      />
    </>
  );
}
