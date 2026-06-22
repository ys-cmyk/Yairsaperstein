import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { CTABand } from "@/components/CTABand";
import { Ornament } from "@/components/Ornament";
import { LINKS, PERSONAS } from "@/lib/content";

const persona = PERSONAS.find((p) => p.slug === "physician")!;

export const metadata: Metadata = {
  title: "Physician & Entrepreneur",
  description: persona.summary,
};

const credentials = [
  { label: "Internal Medicine", detail: "Board-certified physician" },
  { label: "Clinical Informatics", detail: "Board-certified subspecialist" },
  { label: "Mount Sinai Health System", detail: "Clinical Instructor & Attending" },
  { label: "NYC Health + Hospitals", detail: "Former Chief Resident & Informatics Liaison" },
];

const education = [
  "MD — Albert Einstein College of Medicine, with distinction in research",
  "MPH — SUNY Downstate, hospital policy & management",
  "Valedictorian — Yeshiva College",
];

export default function PhysicianPage() {
  return (
    <>
      <PageHeader eyebrow={persona.eyebrow} title={persona.title} summary={persona.summary} />

      {/* Intro with headshot */}
      <section className="mx-auto mt-12 grid max-w-5xl items-center gap-10 px-5 sm:px-8 md:grid-cols-[260px_1fr]">
        <div className="relative mx-auto w-full max-w-[260px]">
          <div className="absolute inset-0 -z-10 scale-105 rounded-3xl bg-[radial-gradient(closest-side,rgba(212,175,106,0.25),transparent)] blur-lg" />
          <Image
            src="/yair-headshot.jpg"
            alt="Yair Saperstein"
            width={520}
            height={560}
            className="w-full rounded-3xl border border-[var(--line)] object-cover"
          />
        </div>
        <div>
          <p className="text-lg leading-relaxed text-[var(--text)]">
            I&rsquo;m a physician who kept asking why good clinical decisions were so
            hard to make at the bedside — and then set out to fix it.
          </p>
          <p className="mt-4 leading-relaxed text-[var(--muted)]">
            Trained in internal medicine and clinical informatics, I served as Chief
            Resident and Informatics Liaison at NYC Health + Hospitals through the
            COVID-19 crisis, and I still see patients as an attending at Mount Sinai.
            That dual vantage — the ward and the workflow — is what drives my work.
          </p>
        </div>
      </section>

      {/* Avo — the primary highlight */}
      <section className="mx-auto mt-20 max-w-5xl px-5 sm:px-8">
        <div className="rounded-3xl border border-[var(--line)] bg-[var(--panel)]/60 p-8 sm:p-12">
          <span className="kicker">Co-founder &amp; CEO · Avo</span>
          <h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight text-[var(--text)] sm:text-4xl">
            Building Avo to improve clinical care decisions
          </h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-[var(--muted)]">
            Avo brings AI directly into Epic and other EHRs, turning sprawling clinical
            guidelines into guided, end-to-end workflows clinicians can actually use in
            the moment of care. As co-founder and CEO, I lead the company toward a single
            vision: every clinical decision, made better.
          </p>
          <a
            href={LINKS.avomd}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] link-underline"
          >
            Visit AvoMD <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* Credentials + education */}
      <section className="mx-auto mt-16 max-w-5xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="font-display text-2xl text-[var(--text)]">Practice & training</h3>
            <ul className="mt-6 space-y-5">
              {credentials.map((c) => (
                <li key={c.label} className="border-l border-[var(--line)] pl-4">
                  <p className="font-medium text-[var(--text)]">{c.label}</p>
                  <p className="text-sm text-[var(--muted)]">{c.detail}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-2xl text-[var(--text)]">Education</h3>
            <ul className="mt-6 space-y-4">
              {education.map((e) => (
                <li key={e} className="flex gap-3 text-[var(--muted)]">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span className="leading-relaxed">{e}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-20 max-w-5xl px-5 sm:px-8">
        <Ornament />
      </div>

      {/* Nonprofits */}
      <section className="mx-auto mt-16 max-w-5xl px-5 sm:px-8">
        <h3 className="text-center font-display text-2xl text-[var(--text)]">
          Beyond the clinic
        </h3>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)]/40 p-7">
            <p className="kicker">Founder</p>
            <h4 className="mt-3 font-display text-xl text-[var(--text)]">START Science</h4>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              A nonprofit that brings hands-on science programming into classrooms,
              sparking curiosity in students who might not otherwise meet it.
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--panel)]/40 p-7">
            <p className="kicker">Co-founder</p>
            <h4 className="mt-3 font-display text-xl text-[var(--text)]">TEACH4Kids</h4>
            <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
              An international nonprofit bringing playful, educational activities to
              hospitalized children — now reaching pediatric patients across 20+ hospitals.
            </p>
          </div>
        </div>
      </section>

      <CTABand
        heading="Building in clinical AI or health tech?"
        body="If you're working on better decisions at the point of care, I'd be glad to compare notes."
      />
    </>
  );
}
