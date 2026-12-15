import Link from "next/link";
import siteData from "@/data/siteData.json";
import SectionHeading from "./SectionHeading";
import { ArrowUpRight } from "./icons";

const services = [
  { glyph: "</>", chip: "bg-rr-accent", title: "Full-Stack Web Apps", text: "MERN apps end to end: React front ends, Node & Express APIs, MongoDB." },
  { glyph: "S", chip: "bg-[#B9A3FF]", title: "Shopify Development", text: "Custom themes, Shopify Plus builds and app integrations." },
  { glyph: "Ux", chip: "bg-[#7CC4FF]", title: "UX/UI Design", text: "Figma to production, with conversion in mind." },
  { glyph: "Se", chip: "bg-[#FFC56B]", title: "SEO Optimization", text: "Technical SEO and Core Web Vitals that rank." },
];

export default function Services() {
  const skills = siteData.personal.profession.skillList;

  return (
    <section id="services" className="flex scroll-mt-24 flex-col gap-11 border-t border-rr-line px-5 py-24 md:px-8 md:py-28">
      <SectionHeading index="03" label="SERVICES" title="What I do best.">
        <div className="flex max-w-[420px] flex-col items-start gap-3">
          <p className="text-rr-muted">Front-end, back-end and design under one roof — so your product ships faster with fewer handoffs.</p>
          <Link href="/services/" className="inline-flex min-h-11 items-center gap-2 font-medium hover:underline">
            All services <ArrowUpRight size={16} />
          </Link>
        </div>
      </SectionHeading>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] gap-5">
        {services.map((s, i) => (
          <div key={s.title} className="flex flex-col gap-14 rounded-[22px] border border-rr-line bg-rr-card p-7">
            <div className="flex items-center justify-between">
              <span className={`flex h-12 w-12 items-center justify-center rounded-[14px] font-mono text-sm font-medium text-[#04130A] ${s.chip}`}>
                {s.glyph}
              </span>
              <span className="font-mono text-xs text-rr-faint">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="flex flex-col gap-2">
              <h3 className="text-2xl font-medium tracking-[-0.02em]">{s.title}</h3>
              <p className="text-[15px] text-rr-muted">{s.text}</p>
            </div>
          </div>
        ))}
      </div>

      <ul className="flex flex-wrap gap-2.5" aria-label="Skills">
        {skills.map((k) => (
          <li key={k} className="inline-flex min-h-[38px] items-center rounded-full border border-rr-line px-4 font-mono text-[13px] text-rr-muted">
            {k}
          </li>
        ))}
      </ul>
    </section>
  );
}
