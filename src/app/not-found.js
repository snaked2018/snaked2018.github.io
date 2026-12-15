import Link from "next/link";
import PageShell from "@/components/home/PageShell";
import { ArrowUpRight } from "@/components/home/icons";

export const metadata = { title: "Page not found", robots: { index: false, follow: true }, alternates: { canonical: null } };

export default function NotFound() {
  return (
    <PageShell>
      <section className="flex min-h-[60vh] flex-col items-start justify-center gap-7 px-5 py-24 md:px-8">
        <p className="flex items-center gap-2.5 font-mono text-xs tracking-[0.08em]">
          <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-rr-violet" />
          ERROR 404
        </p>
        <h1 className="max-w-[900px] text-[clamp(48px,7vw,104px)] font-normal leading-[0.98] tracking-[-0.05em]">This page took a wrong turn.</h1>
        <p className="max-w-[520px] text-lg text-rr-muted">The link may be old, or the page has moved. Everything else is right where you left it.</p>
        <Link href="/" className="group inline-flex items-center gap-1.5">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rr-accent text-rr-on-accent transition-transform group-hover:rotate-45">
            <ArrowUpRight />
          </span>
          <span className="inline-flex h-12 items-center rounded-full bg-rr-accent px-6 font-medium text-rr-on-accent">Back to home</span>
        </Link>
      </section>
    </PageShell>
  );
}
