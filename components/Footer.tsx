import Link from "next/link";
import { LINKS, NAV, SITE } from "@/lib/content";
import { Ornament } from "@/components/Ornament";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[var(--line-soft)]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <Ornament />
        <div className="mt-10 flex flex-col items-center gap-8 text-center">
          <p className="font-display text-2xl text-[var(--text)]">
            Let&rsquo;s make something worth remembering.
          </p>
          <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-[var(--muted)]">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline hover:text-[var(--accent)]">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline hover:text-[var(--accent)]"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a href={LINKS.email} className="link-underline hover:text-[var(--accent)]">
                {SITE.email}
              </a>
            </li>
          </ul>
          <p className="text-xs tracking-wide text-[var(--faint)]">
            © {new Date().getFullYear()} {SITE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
