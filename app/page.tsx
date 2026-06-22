import Image from "next/image";
import Link from "next/link";
import { PERSONAS, LINKS } from "@/lib/content";
import { PersonaCard } from "@/components/PersonaCard";
import { Ornament } from "@/components/Ornament";

const FACETS = ["Physician & Entrepreneur", "AI Consultant", "Vocalist & Musician"];

export default function Home() {
  return (
    <>
      {/* Hero — the logo mark is the thesis: one monogram that already fuses
          a serif initial with a music note, exactly the range Yair spans. */}
      <section className="relative overflow-hidden px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <div className="rise relative" style={{ ["--d" as string]: "0s" }}>
            <div className="absolute inset-0 -z-10 scale-150 rounded-full bg-[radial-gradient(closest-side,rgba(212,175,106,0.22),transparent)] blur-xl" />
            <Image
              src="/logo.png"
              alt="Yair Saperstein monogram"
              width={132}
              height={132}
              className="h-28 w-28 rounded-full ring-1 ring-[var(--line)] sm:h-32 sm:w-32"
              priority
            />
          </div>

          <h1
            className="rise mt-9 font-display text-5xl font-light leading-none tracking-tight text-[var(--text)] sm:text-7xl"
            style={{ ["--d" as string]: "0.1s" }}
          >
            Yair Saperstein
          </h1>

          <ul
            className="rise mt-7 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm tracking-wide text-[var(--muted)] sm:text-base"
            style={{ ["--d" as string]: "0.2s" }}
          >
            {FACETS.map((facet, i) => (
              <li key={facet} className="flex items-center gap-x-4">
                {i > 0 ? <span className="text-[var(--accent)]/50">·</span> : null}
                <span>{facet}</span>
              </li>
            ))}
          </ul>

          <p
            className="rise mt-8 max-w-xl text-lg leading-relaxed text-[var(--muted)]"
            style={{ ["--d" as string]: "0.3s" }}
          >
            A physician building the future of clinical decisions, an advisor helping
            teams put AI to work, and a vocalist for life&rsquo;s milestones. Three
            callings, one belief: do the careful work that makes things better.
          </p>

          <div className="rise mt-10" style={{ ["--d" as string]: "0.4s" }}>
            <Ornament />
          </div>
        </div>
      </section>

      {/* The three landing pages — the home page's real job is to route you
          to the one you came for. */}
      <section className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {PERSONAS.map((persona, i) => (
            <PersonaCard key={persona.slug} persona={persona} index={i} />
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="mx-auto mt-20 max-w-3xl px-5 text-center sm:px-8">
        <h2 className="font-display text-3xl text-[var(--text)] sm:text-4xl">
          Start a conversation
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[var(--muted)]">
          Whether it&rsquo;s clinical AI, an engagement for your team, or music for a
          celebration — I&rsquo;d love to hear what you have in mind.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-medium text-[var(--ground)] transition-colors hover:bg-[var(--accent-bright)]"
          >
            Get in touch
          </Link>
          <a
            href={LINKS.email}
            className="rounded-full border border-[var(--line)] px-7 py-3 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Email me
          </a>
        </div>
      </section>
    </>
  );
}
