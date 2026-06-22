import { Ornament } from "@/components/Ornament";

export function PageHeader({
  eyebrow,
  title,
  summary,
}: {
  eyebrow: string;
  title: string;
  summary: string;
}) {
  return (
    <header className="mx-auto max-w-3xl px-5 pb-4 pt-16 text-center sm:px-8 sm:pt-24">
      <p className="kicker rise" style={{ ["--d" as string]: "0s" }}>
        {eyebrow}
      </p>
      <h1
        className="rise mt-5 font-display text-4xl font-light leading-[1.08] text-[var(--text)] sm:text-6xl"
        style={{ ["--d" as string]: "0.08s" }}
      >
        {title}
      </h1>
      <p
        className="rise mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[var(--muted)]"
        style={{ ["--d" as string]: "0.16s" }}
      >
        {summary}
      </p>
      <div className="rise mt-10" style={{ ["--d" as string]: "0.24s" }}>
        <Ornament />
      </div>
    </header>
  );
}
