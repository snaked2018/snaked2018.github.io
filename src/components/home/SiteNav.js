import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

const links = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/services/" },
  { label: "Journey", href: "/#journey" },
];

export const RESUME_URL = "/resume/RON%20RECIPROCO.pdf";

export default function SiteNav() {
  return (
    <header className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b border-rr-line bg-rr-surface/85 px-5 py-4 backdrop-blur-md md:px-8 md:py-5">
      <Link href="/" aria-label="Ron Reciproco, home" className="flex items-center gap-2.5 text-[17px] font-semibold tracking-tight text-rr-ink">
        <span className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[10px] bg-rr-ink font-mono text-[13px] font-medium text-rr-surface">
          RR
        </span>
        RECIPROCO<span className="text-rr-accent-text">®</span>
      </Link>

      <nav aria-label="Main" className="hidden items-center gap-7 font-mono text-xs uppercase tracking-[0.06em] md:flex">
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="text-rr-muted transition-colors hover:text-rr-ink">
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-2.5">
        <ThemeToggle />
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center rounded-xl bg-rr-ink px-4 font-mono text-xs tracking-[0.06em] text-rr-surface transition-opacity hover:opacity-85"
        >
          RESUME
        </a>
        <a
          href="#contact"
          className="hidden min-h-11 items-center rounded-xl border border-rr-line bg-rr-card px-4 font-mono text-xs tracking-[0.06em] text-rr-ink transition-colors hover:border-rr-line-strong sm:inline-flex"
        >
          CONTACT ME
        </a>
      </div>
    </header>
  );
}
