/**
 * The through-line of the whole site: a single eighth note from the YS logo,
 * flanked by gold hairlines. Appears as a section divider on every page so the
 * physician, founder, AI, and music facets read as one person.
 */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div className={`ornament ${className}`} aria-hidden="true">
      <svg
        width="16"
        height="20"
        viewBox="0 0 16 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13 1.2v11.3a3.2 3.2 0 1 1-1.6-2.78V4.3L6.4 5.9v8.2a3.2 3.2 0 1 1-1.6-2.78V3.1L13 0.4z"
          fill="currentColor"
        />
      </svg>
    </div>
  );
}
