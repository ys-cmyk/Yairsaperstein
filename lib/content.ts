export const SITE = {
  name: "Yair Saperstein",
  shortName: "Yair Saperstein",
  email: "ys@avomd.io",
  tagline: "Physician & Entrepreneur · AI Consultant · Vocalist & Musician",
  url: "https://yairsaperstein.com",
} as const;

export const LINKS = {
  email: `mailto:${SITE.email}`,
  linkedin: "https://www.linkedin.com/in/yair-saperstein/",
  avomd: "https://www.avomd.io",
} as const;

export type Persona = {
  slug: "physician" | "ai" | "music";
  eyebrow: string;
  title: string;
  /** Short line used on the home cards. */
  blurb: string;
  /** What this landing page is for, used in metadata + page hero. */
  summary: string;
};

export const PERSONAS: Persona[] = [
  {
    slug: "physician",
    eyebrow: "Physician & Entrepreneur",
    title: "Medicine, built for better decisions",
    blurb:
      "Internal medicine and clinical informatics physician. Co-founder & CEO of Avo, bringing AI to the point of care.",
    summary:
      "Board-certified in internal medicine and clinical informatics, and the co-founder and CEO of Avo — on a mission to improve clinical care decisions.",
  },
  {
    slug: "ai",
    eyebrow: "AI Consultant",
    title: "Put AI to work — and keep what you build",
    blurb:
      "I help teams use Claude and Codex to cut costs, move faster, and hit their aims. The IP stays yours.",
    summary:
      "I help businesses harness AI for real cost reductions, efficiency, and outcomes — teaching your team to build with Claude and Codex so the capability, and the IP, stays in-house.",
  },
  {
    slug: "music",
    eyebrow: "Vocalist & Musician",
    title: "A voice for the moments that matter",
    blurb:
      "Wedding singer, keyboardist, and guitarist. Shabbat and destination holidays. Cantor of the Bahamas.",
    summary:
      "Wedding singer, keyboardist, and guitarist for weddings, Shabbat, and destination holidays — and Cantor of the Bahamas.",
  },
];

export const NAV = [
  { href: "/physician", label: "Physician & Founder" },
  { href: "/ai", label: "AI Consulting" },
  { href: "/music", label: "Music" },
  { href: "/contact", label: "Contact" },
] as const;
