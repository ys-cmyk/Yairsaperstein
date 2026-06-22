"use client";

import { useState } from "react";
import { SITE } from "@/lib/content";

const TOPICS = [
  "Clinical AI / health tech",
  "AI consulting for my team",
  "Music for an event",
  "Something else",
] as const;

const field =
  "w-full rounded-xl border border-[var(--line)] bg-[var(--panel)]/50 px-4 py-3 text-[var(--text)] placeholder:text-[var(--faint)] focus:border-[var(--accent)] focus:outline-none";

export function ContactForm() {
  const [topic, setTopic] = useState<string>(TOPICS[0]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = `Website inquiry — ${topic}`;
    const body = [message, "", name ? `— ${name}` : ""].join("\n");
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 text-left">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm text-[var(--muted)]">
          Your name
        </label>
        <input id="name" name="name" type="text" autoComplete="name" className={field} />
      </div>

      <div>
        <label htmlFor="topic" className="mb-2 block text-sm text-[var(--muted)]">
          What&rsquo;s this about?
        </label>
        <select
          id="topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className={field}
        >
          {TOPICS.map((t) => (
            <option key={t} value={t} className="bg-[var(--ground-2)]">
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm text-[var(--muted)]">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="A few lines about what you have in mind…"
          className={`${field} resize-y`}
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-medium text-[var(--ground)] transition-colors hover:bg-[var(--accent-bright)]"
      >
        Open email draft
      </button>
      <p className="text-center text-xs text-[var(--faint)]">
        This opens a pre-filled email in your mail app — nothing is sent until you hit send.
      </p>
    </form>
  );
}
