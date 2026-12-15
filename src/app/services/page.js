import Link from "next/link";
import PageShell from "@/components/home/PageShell";
import ContactCta from "@/components/home/ContactCta";
import { ArrowUpRight, Check } from "@/components/home/icons";

export const metadata = {
  title: "Services — Full-Stack, MERN & Shopify Development",
  description:
    "Full-stack MERN web apps, Shopify and Shopify Plus builds, UX/UI design and technical SEO — from a developer in the Philippines.",
  alternates: { canonical: "/services/" },
};

const services = [
  {
    title: "Full-Stack Web Apps",
    chip: "bg-rr-accent",
    glyph: "</>",
    text: "MERN-stack apps built end to end — from the MongoDB schema and Node APIs to a React interface your users enjoy.",
    includes: ["React & Remix front ends", "Node & Express REST APIs", "MongoDB & Firebase data", "Dashboards, CRMs & internal tools"],
    proof: { label: "Remix CRM", href: "/crm/" },
  },
  {
    title: "Shopify Development",
    chip: "bg-[#B9A3FF]",
    glyph: "S",
    text: "Custom themes, Shopify Plus builds and the integrations behind them — built to convert and easy for your team to run.",
    includes: ["Custom Liquid themes", "Shopify Plus & checkout extensions", "App & API integrations", "Speed & performance tuning"],
    proof: { label: "Sunnies Studios", href: "/sunnies/" },
  },
  {
    title: "UX/UI Design",
    chip: "bg-[#7CC4FF]",
    glyph: "Ux",
    text: "Interfaces designed in Figma with conversion in mind, then built exactly as designed.",
    includes: ["Figma design & prototypes", "Conversion-focused layouts", "Mobile-first, responsive UI", "Reusable design systems"],
  },
  {
    title: "SEO Optimization",
    chip: "bg-[#FFC56B]",
    glyph: "Se",
    text: "Technical SEO that helps search engines — and customers — find your store and stay on it.",
    includes: ["Technical SEO audits", "Core Web Vitals", "Structured data", "Metadata & site structure"],
  },
];

const steps = [
  { title: "Discover", text: "We agree on goals, scope and what success looks like." },
  { title: "Design", text: "Wireframes and Figma designs you can click through before any code." },
  { title: "Build", text: "Clean, tested code with regular previews so you see progress." },
  { title: "Launch & support", text: "A smooth launch, a handover your team understands, and help after." },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <section className="flex flex-col gap-7 px-5 pb-20 pt-14 md:px-8 md:pb-24 md:pt-20">
        <p className="flex items-center gap-2.5 font-mono text-xs tracking-[0.08em]">
          <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-rr-violet" />
          SERVICES
        </p>
        <h1 className="max-w-[1100px] text-[clamp(48px,7vw,104px)] font-normal leading-[0.98] tracking-[-0.05em]">
          Full-stack development, from idea to <span className="text-rr-accent-text">launch</span>.
        </h1>
        <p className="max-w-[620px] text-lg text-rr-muted md:text-xl">
          Web apps, APIs and online stores from one developer — MERN for products, Shopify for commerce. Fewer handoffs, faster launches.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <a href="#contact" className="group inline-flex items-center gap-1.5">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rr-accent text-rr-on-accent transition-transform group-hover:rotate-45">
              <ArrowUpRight />
            </span>
            <span className="inline-flex h-12 items-center rounded-full bg-rr-accent px-6 font-medium text-rr-on-accent">Start a project</span>
          </a>
          <Link href="/#work" className="inline-flex min-h-12 items-center rounded-full border border-rr-line bg-rr-card px-6 font-medium transition-colors hover:border-rr-line-strong">
            See my work
          </Link>
        </div>
      </section>

      <section aria-label="Services" className="border-t border-rr-line px-5 md:px-8">
        <ol>
          {services.map((s, i) => (
            <li key={s.title} className="flex flex-wrap gap-x-12 gap-y-6 border-b border-rr-line py-12 last:border-b-0 md:py-16">
              <div className="flex flex-[1_1_300px] items-start gap-5">
                <span className={`flex h-14 w-14 flex-none items-center justify-center rounded-2xl font-mono text-[15px] font-medium text-[#04130A] ${s.chip}`}>{s.glyph}</span>
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-xs text-rr-faint">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="text-[clamp(28px,3vw,40px)] font-normal leading-tight tracking-[-0.035em]">{s.title}</h2>
                </div>
              </div>
              <div className="flex min-w-0 flex-[999_1_560px] flex-wrap gap-x-12 gap-y-6">
                <div className="flex flex-[1_1_280px] flex-col gap-5">
                  <p className="text-[17px] text-rr-muted">{s.text}</p>
                  {s.proof && (
                    <Link href={s.proof.href} className="inline-flex min-h-11 w-fit items-center gap-2 font-medium hover:underline">
                      Case study: {s.proof.label} <ArrowUpRight size={16} />
                    </Link>
                  )}
                </div>
                <ul className="flex flex-[1_1_260px] flex-col gap-3">
                  {s.includes.map((x) => (
                    <li key={x} className="flex items-center gap-3 text-[15px]">
                      <span className="flex h-[22px] w-[22px] flex-none items-center justify-center rounded-full border border-rr-line text-rr-accent-text">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-11 border-t border-rr-line px-5 py-24 md:px-8 md:py-28">
        <div className="flex flex-col gap-3.5">
          <p className="font-mono text-xs tracking-[0.08em] text-rr-faint">(02) PROCESS</p>
          <h2 className="text-[clamp(40px,5vw,72px)] font-normal leading-none tracking-[-0.045em]">How we’ll work.</h2>
        </div>
        <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-5">
          {steps.map((st, i) => (
            <li key={st.title} className="flex flex-col gap-12 rounded-[22px] border border-rr-line bg-rr-card p-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-rr-line font-mono text-sm">{i + 1}</span>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-medium tracking-[-0.02em]">{st.title}</h3>
                <p className="text-[15px] text-rr-muted">{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <ContactCta index="03" title="Let’s build what’s next." />
    </PageShell>
  );
}
