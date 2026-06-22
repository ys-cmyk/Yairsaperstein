import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CTABand } from "@/components/CTABand";
import { Ornament } from "@/components/Ornament";
import { PERSONAS } from "@/lib/content";

const persona = PERSONAS.find((p) => p.slug === "music")!;

export const metadata: Metadata = {
  title: "Vocalist & Musician",
  description: persona.summary,
};

const occasions = [
  {
    title: "Weddings",
    body: "Setting the tone for the most important day — from the ceremony to the last dance.",
  },
  {
    title: "Shabbat",
    body: "Warm, soulful music to lead and lift a Shabbat table or service.",
  },
  {
    title: "Destination holidays",
    body: "Bringing the sound of the season to getaways and holiday programs, wherever they are.",
  },
];

const instruments = ["Vocals", "Keyboard", "Guitar"];

export default function MusicPage() {
  return (
    <>
      <PageHeader eyebrow={persona.eyebrow} title={persona.title} summary={persona.summary} />

      {/* Instruments */}
      <section className="mx-auto mt-10 max-w-3xl px-5 text-center sm:px-8">
        <ul className="flex flex-wrap items-center justify-center gap-3">
          {instruments.map((inst) => (
            <li
              key={inst}
              className="rounded-full border border-[var(--line)] px-5 py-2 text-sm tracking-wide text-[var(--text)]"
            >
              {inst}
            </li>
          ))}
        </ul>
      </section>

      {/* Occasions */}
      <section className="mx-auto mt-16 max-w-5xl px-5 sm:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {occasions.map((o) => (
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

      <div className="mx-auto mt-20 max-w-5xl px-5 sm:px-8">
        <Ornament />
      </div>

      {/* Cantor of the Bahamas — the signature line */}
      <section className="mx-auto mt-16 max-w-3xl px-5 text-center sm:px-8">
        <p className="kicker">A title I&rsquo;m proud of</p>
        <p className="mt-5 font-display text-4xl leading-tight text-[var(--text)] sm:text-5xl">
          Cantor of the <span className="gold">Bahamas</span>
        </p>
        <p className="mx-auto mt-5 max-w-md leading-relaxed text-[var(--muted)]">
          Leading prayer and song for community and celebration — island and abroad.
        </p>
      </section>

      <CTABand
        heading="Planning something special?"
        body="Tell me about your celebration — the date, the place, the feeling you want in the room — and let's make the music fit."
        primaryLabel="Check availability"
      />
    </>
  );
}
