import Link from "next/link";
import type { Persona } from "@/lib/content";

export function PersonaCard({ persona, index }: { persona: Persona; index: number }) {
  return (
    <Link
      href={`/${persona.slug}`}
      className="rise group relative flex flex-col justify-between gap-8 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--panel)]/60 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--panel)]"
      style={{ ["--d" as string]: `${0.1 * index + 0.3}s` }}
    >
      {/* warm wash that blooms on hover */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(20rem_12rem_at_50%_-10%,rgba(212,175,106,0.16),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative">
        <span className="kicker">{persona.eyebrow}</span>
        <h3 className="mt-4 font-display text-2xl leading-tight text-[var(--text)] sm:text-3xl">
          {persona.title}
        </h3>
        <p className="mt-4 text-[15px] leading-relaxed text-[var(--muted)]">
          {persona.blurb}
        </p>
      </div>
      <span className="relative inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
        Enter
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}
