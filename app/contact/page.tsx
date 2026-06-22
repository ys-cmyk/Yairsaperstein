import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { LINKS, SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Yair Saperstein about clinical AI, AI consulting for your team, or music for your event.",
};

const direct = [
  { label: "Email", value: SITE.email, href: LINKS.email },
  { label: "LinkedIn", value: "in/yair-saperstein", href: LINKS.linkedin },
  { label: "Avo", value: "avomd.io", href: LINKS.avomd },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk"
        summary="Clinical AI, an engagement for your team, or music for a celebration — start here."
      />

      <section className="mx-auto mt-10 grid max-w-4xl gap-12 px-5 sm:px-8 md:grid-cols-[1fr_280px]">
        <div className="rounded-3xl border border-[var(--line)] bg-[var(--panel)]/40 p-7 sm:p-9">
          <ContactForm />
        </div>

        <aside className="md:pt-2">
          <h2 className="font-display text-xl text-[var(--text)]">Reach me directly</h2>
          <ul className="mt-6 space-y-5">
            {direct.map((d) => (
              <li key={d.label}>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--faint)]">
                  {d.label}
                </p>
                <a
                  href={d.href}
                  target={d.href.startsWith("http") ? "_blank" : undefined}
                  rel={d.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="mt-1 inline-block text-[var(--text)] link-underline hover:text-[var(--accent)]"
                >
                  {d.value}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </>
  );
}
