import Link from "next/link";
import { LINKS } from "@/lib/content";

export function CTABand({
  heading,
  body,
  primaryLabel = "Get in touch",
}: {
  heading: string;
  body: string;
  primaryLabel?: string;
}) {
  return (
    <section className="mx-auto mt-20 max-w-3xl px-5 text-center sm:px-8">
      <h2 className="font-display text-3xl text-[var(--text)] sm:text-4xl">{heading}</h2>
      <p className="mx-auto mt-4 max-w-lg leading-relaxed text-[var(--muted)]">{body}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/contact"
          className="rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-medium text-[var(--ground)] transition-colors hover:bg-[var(--accent-bright)]"
        >
          {primaryLabel}
        </Link>
        <a
          href={LINKS.email}
          className="rounded-full border border-[var(--line)] px-7 py-3 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          Email me
        </a>
      </div>
    </section>
  );
}
