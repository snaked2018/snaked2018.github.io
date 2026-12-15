import Link from "next/link";
import Image from "next/image";
import PageShell from "@/components/home/PageShell";
import ContactCta from "@/components/home/ContactCta";
import { ArrowUpRight, Check } from "@/components/home/icons";
import { caseStudies, nextCaseStudy } from "@/data/caseStudies";
import ProjectGallery from "./ProjectGallery";

const Label = ({ children }) => <p className="font-mono text-xs tracking-[0.08em] text-rr-faint">{children}</p>;

export default function CaseStudyPage({ slug }) {
  const cs = caseStudies[slug];
  const next = nextCaseStudy(slug);

  return (
    <PageShell>
      {/* Hero */}
      <section className="flex flex-col gap-10 px-5 pb-5 pt-10 md:px-8 md:pt-14">
        <Link href="/#work" className="inline-flex min-h-11 w-fit items-center gap-2 font-mono text-xs tracking-[0.06em] text-rr-muted transition-colors hover:text-rr-ink">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
          ALL WORK
        </Link>

        <div className="flex flex-wrap items-end gap-x-16 gap-y-10">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-6">
            <p className="flex items-center gap-2.5 font-mono text-xs tracking-[0.08em]">
              <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-rr-violet" />
              {cs.kind.toUpperCase()}
            </p>
            <h1 className="text-[clamp(48px,7vw,104px)] font-normal leading-[0.98] tracking-[-0.05em]">{cs.title}</h1>
            <p className="max-w-[640px] text-lg text-rr-muted md:text-xl">{cs.summary}</p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {cs.live && (
                <a
                  href={cs.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rr-accent text-rr-on-accent transition-transform group-hover:rotate-45">
                    <ArrowUpRight />
                  </span>
                  <span className="inline-flex h-12 items-center rounded-full bg-rr-accent px-6 font-medium text-rr-on-accent">Visit live site</span>
                </a>
              )}
              <a
                href="#gallery"
                className="inline-flex min-h-12 items-center rounded-full border border-rr-line bg-rr-card px-6 font-medium transition-colors hover:border-rr-line-strong"
              >
                View gallery
              </a>
            </div>
          </div>

          <dl className="flex min-w-0 flex-[1_1_320px] flex-col rounded-[22px] border border-rr-line bg-rr-card px-6 py-2">
            {cs.meta.map((m) => (
              <div key={m.label} className="flex items-baseline justify-between gap-6 border-b border-rr-line py-4">
                <dt className="font-mono text-xs tracking-[0.06em] text-rr-faint">{m.label.toUpperCase()}</dt>
                <dd className="text-right text-[15px] font-medium">{m.value}</dd>
              </div>
            ))}
            <div className="flex flex-col gap-3 py-4">
              <dt className="font-mono text-xs tracking-[0.06em] text-rr-faint">STACK</dt>
              <dd className="flex flex-wrap gap-2">
                {cs.stack.map((s) => (
                  <span key={s} className="inline-flex min-h-8 items-center rounded-full border border-rr-line px-3 font-mono text-xs text-rr-muted">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="p-3 md:p-5">
        <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] border border-rr-line bg-rr-card sm:aspect-[16/8]">
          <Image src={cs.cover} alt={`${cs.title} cover`} fill priority sizes="(min-width: 1400px) 1360px, 100vw" className="object-cover object-top" />
        </div>
      </div>

      {/* Overview */}
      <section className="flex flex-col gap-14 border-t border-rr-line px-5 py-24 md:px-8 md:py-28">
        <div className="flex flex-wrap gap-x-12 gap-y-6">
          <div className="flex-[1_1_240px]">
            <Label>(01) OVERVIEW</Label>
          </div>
          <p className="min-w-0 flex-[999_1_640px] text-[clamp(24px,2.6vw,36px)] leading-[1.3] tracking-[-0.02em]">{cs.overview}</p>
        </div>
        {cs.stats && (
          <dl className="grid grid-cols-2 overflow-hidden rounded-[22px] border border-rr-line md:grid-cols-4">
            {cs.stats.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col gap-2 bg-rr-card p-6 md:p-8 ${i % 2 ? "border-l border-rr-line" : ""} ${i > 1 ? "border-t border-rr-line md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
              >
                <dt className="order-2 text-[15px] text-rr-muted">{s.label}</dt>
                <dd className="order-1 text-[clamp(36px,4vw,56px)] leading-none tracking-[-0.05em]">{s.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      {/* What I built */}
      <section className="flex flex-col gap-11 border-t border-rr-line px-5 py-24 md:px-8 md:py-28">
        <div className="flex flex-col gap-3.5">
          <Label>(02) WHAT I BUILT</Label>
          <h2 className="text-[clamp(40px,5vw,72px)] font-normal leading-none tracking-[-0.045em]">Key features.</h2>
        </div>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-5">
          {cs.features.map((f, i) => (
            <li key={f.title} className="flex flex-col gap-10 rounded-[22px] border border-rr-line bg-rr-card p-7">
              <span className="font-mono text-xs text-rr-accent-text">{String(i + 1).padStart(2, "0")}</span>
              <div className="flex flex-col gap-3">
                <h3 className="text-2xl font-medium tracking-[-0.02em]">{f.title}</h3>
                <p className="text-[15px] text-rr-muted">{f.description}</p>
                {f.details && (
                  <ul className="mt-2 flex flex-col gap-2">
                    {f.details.map((d) => (
                      <li key={d} className="flex items-start gap-2.5 text-[15px]">
                        <span className="mt-[3px] flex h-[18px] w-[18px] flex-none items-center justify-center rounded-full bg-rr-accent text-rr-on-accent">
                          <Check size={11} strokeWidth={3} />
                        </span>
                        {d}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <ProjectGallery features={cs.features} gallery={cs.gallery} index="03" />

      {/* Next project */}
      <section className="border-t border-rr-line p-3 md:p-5">
        <Link
          href={next.path}
          className="group flex flex-wrap items-center gap-6 rounded-[22px] border border-rr-line bg-rr-card p-4 transition-colors hover:border-rr-line-strong md:gap-10"
        >
          <div className="relative aspect-[16/10] w-full flex-none overflow-hidden rounded-[14px] sm:w-[280px]">
            <Image src={next.cover} alt="" fill sizes="280px" className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Label>(04) NEXT PROJECT</Label>
            <p className="text-[clamp(32px,4vw,56px)] leading-none tracking-[-0.045em]">{next.title}</p>
            <p className="text-[15px] text-rr-muted">{next.kind}</p>
          </div>
          <span className="flex h-14 w-14 flex-none items-center justify-center rounded-full border border-rr-line transition-colors group-hover:border-rr-accent group-hover:bg-rr-accent group-hover:text-rr-on-accent">
            <ArrowUpRight size={20} />
          </span>
        </Link>
      </section>

      <ContactCta index="05" title="Have a project like this in mind?" />
    </PageShell>
  );
}
