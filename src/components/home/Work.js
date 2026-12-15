import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { ArrowUpRight } from "./icons";

const projects = [
  {
    title: "Sunnies Studios",
    meta: "Shopify Plus · Virtual try-on · Prescriptions",
    image: "/showcase/sunniesstudios.jpg",
    href: "/sunnies/",
    kind: "Case study",
  },
  {
    title: "Remix CRM",
    meta: "PHP · Firebase · Tailwind CSS",
    image: "/gallery/crm/remix-crm-dash.jpg",
    href: "/crm/",
    kind: "Case study",
  },
  {
    title: "Goodnight Natural",
    meta: "Shopify · Liquid · Swiper JS",
    image: "/previews/gnnpreview.png",
    href: "https://goodnightnatural.com",
    kind: "Live site",
  },
  {
    title: "Bliss Oral Care",
    meta: "Shopify · Liquid · JavaScript",
    image: "/previews/bocpreview.webp",
    href: "https://blissoralcare.com.au",
    kind: "Live site",
  },
  {
    title: "Lemon Jelly",
    meta: "Shopify Plus · Liquid · A/B testing",
    image: "/previews/lemonjelly.webp",
    href: "https://lemonjellyusa.com",
    kind: "Live site",
  },
  {
    title: "Remix Ragnarok Online",
    meta: "C++ server · PHP · VPS",
    image: "/gallery/remixro/remixro.png",
    href: "/ragnarok/",
    kind: "Case study",
  },
];

export default function Work() {
  return (
    <section id="work" className="scroll-mt-24 border-t border-rr-line px-5 py-24 md:px-8 md:py-28">
      <SectionHeading index="02" label="SELECTED WORK" title="Stores I’ve shipped." />

      <div className="mt-11 grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] gap-5">
        {projects.map((p, i) => {
          const external = p.href.startsWith("http");
          return (
            <a
              key={p.title}
              href={p.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="group flex flex-col gap-3.5 rounded-[22px] border border-rr-line bg-rr-card p-3.5 transition-colors hover:border-rr-line-strong"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[14px] bg-rr-surface">
                <Image
                  src={p.image}
                  alt={`${p.title} preview`}
                  fill
                  sizes="(min-width: 1024px) 640px, 100vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-black/60 px-3 py-1 font-mono text-[11px] tracking-[0.06em] text-white backdrop-blur-sm">
                  {p.kind.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-4 px-1.5 pb-1.5 pt-1">
                <span className="font-mono text-xs text-rr-faint">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0 flex-1">
                  <p className="text-[22px] font-medium tracking-[-0.02em]">{p.title}</p>
                  <p className="text-sm text-rr-muted">{p.meta}</p>
                </div>
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-rr-line transition-colors group-hover:border-rr-accent group-hover:bg-rr-accent group-hover:text-rr-on-accent">
                  <ArrowUpRight size={16} />
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
