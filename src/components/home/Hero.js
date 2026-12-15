import Image from "next/image";
import siteData from "@/data/siteData.json";
import { RESUME_URL } from "./SiteNav";
import { ArrowUpRight, LinkedIn, Code, Briefcase, Download, Globe, Check } from "./icons";

const brands = [
  { src: "/logos/sunnies-studios.png", alt: "Sunnies Studios", h: "h-[14px]" },
  { src: "/logos/gnn.png", alt: "Goodnight Natural", h: "h-9" },
  { src: "/logos/boc.png", alt: "Bliss Oral Care", h: "h-7" },
  { src: "/logos/lemonjelly.png", alt: "Lemon Jelly", h: "h-4" },
  { src: "/logos/podvapes.png", alt: "PodVapes", h: "h-6" },
  { src: "/logos/safetydirect.png", alt: "Safety Direct", h: "h-9" },
  { src: "/logos/umbra.png", alt: "Umbra Digital", h: "h-5" },
];

export default function Hero() {
  const { personal } = siteData;
  const years = Math.floor((Date.now() - new Date(personal.startDate)) / (365.25 * 24 * 3600 * 1000));

  const socials = [
    { label: "LinkedIn", href: personal.socialLinks.linkedin, Icon: LinkedIn },
    { label: "GitHub", href: personal.socialLinks.github, Icon: Code },
    { label: "Upwork", href: personal.socialLinks.upwork, Icon: Briefcase },
  ];

  return (
    <section id="home" className="flex flex-wrap gap-5 p-3 md:p-5">
      {/* Portrait card */}
      <div className="relative min-h-[560px] min-w-0 flex-[1_1_360px] overflow-hidden rounded-[22px] border border-rr-line bg-[#141416] md:min-h-[660px]">
        <Image
          src="/New.png"
          alt={`${personal.name} portrait`}
          fill
          priority
          sizes="(min-width: 1024px) 420px, 100vw"
          className="object-cover object-[50%_20%] grayscale-[35%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-[rgba(10,10,11,0.97)] from-30% to-transparent" />

        <div className="absolute right-5 top-5 flex flex-col gap-2.5">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/30 text-[#F4F4F2] backdrop-blur-sm transition-colors hover:bg-white/15"
            >
              <Icon />
            </a>
          ))}
        </div>

        <div className="absolute left-0 top-24 flex md:top-[42%] flex-col items-center gap-2.5 rounded-r-[14px] border border-l-0 border-white/10 bg-[rgba(20,20,22,0.9)] px-2.5 py-4">
          <span className="rotate-180 text-[13px] tracking-wide text-[#E6E6E3] [writing-mode:vertical-rl]">Available for work</span>
          <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-rr-accent" />
        </div>

        <div className="absolute inset-x-6 bottom-6 flex flex-col gap-3.5 text-[#F4F4F2] md:inset-x-8 md:bottom-7">
          <p className="text-[40px] font-medium leading-none tracking-[-0.03em]">Hey, I’m Ron</p>
          <p className="max-w-[400px] text-base text-[#BDBDC2]">
            I help brands sell more with fast, custom Shopify storefronts — built from the Philippines, shipped worldwide.
          </p>
          <div className="my-1.5 h-px bg-white/15" />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href="#contact" className="group inline-flex items-center gap-1.5">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rr-accent text-rr-on-accent transition-transform group-hover:rotate-45">
                <ArrowUpRight />
              </span>
              <span className="inline-flex h-12 items-center rounded-full bg-rr-accent px-6 font-medium text-rr-on-accent">Let’s talk</span>
            </a>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 font-medium hover:underline">
              <Download /> Download CV
            </a>
          </div>
        </div>
      </div>

      {/* Intro */}
      <div className="flex min-w-0 flex-[999_1_600px] flex-col gap-10 px-3 pb-4 pt-6 md:px-7 md:pt-9">
        <div className="flex items-center gap-3.5">
          <div className="relative h-14 w-14 overflow-hidden rounded-full border border-rr-line">
            <Image src="/New.png" alt="" fill sizes="56px" className="object-cover object-[50%_25%]" />
          </div>
          <div>
            <p className="text-[17px] font-medium">{personal.name}</p>
            <p className="text-[15px] text-rr-muted">Shopify &amp; Full-stack Developer</p>
          </div>
        </div>

        <h1 className="text-[clamp(44px,6.2vw,92px)] font-normal leading-[1.02] tracking-[-0.045em]">
          Building Shopify stores that{" "}
          <span className="inline-block rounded-[0.5em] border border-rr-line bg-rr-card px-[0.22em] pb-[0.06em] font-medium text-rr-accent-text">
            sell
          </span>{" "}
          and scale.
        </h1>

        <div className="flex flex-1 flex-wrap items-stretch gap-8">
          <div className="flex flex-[1_1_200px] flex-col justify-center gap-8">
            <div>
              <p className="text-[64px] font-normal leading-none tracking-[-0.05em]">{years}+</p>
              <p className="text-[15px] text-rr-muted">Years building for the web</p>
            </div>
            <div>
              <p className="text-[64px] font-normal leading-none tracking-[-0.05em]">60+</p>
              <p className="text-[15px] text-rr-muted">Stores scaled on one platform</p>
            </div>
          </div>

          {/* Storefront illustration */}
          <div aria-hidden="true" className="relative min-h-[400px] min-w-0 flex-[999_1_340px] overflow-hidden rounded-[22px] border border-rr-line bg-rr-card">
            <div className="absolute left-9 top-11 w-[54%] min-w-[220px] -rotate-[4deg] overflow-hidden rounded-2xl border border-rr-line bg-rr-surface shadow-[0_30px_60px_var(--rr-shadow)]">
              <div className="flex gap-1.5 border-b border-rr-line px-3 py-2.5">
                <span className="h-2 w-2 rounded-full bg-rr-line" />
                <span className="h-2 w-2 rounded-full bg-rr-line" />
                <span className="h-2 w-2 rounded-full bg-rr-line" />
              </div>
              <div className="grid grid-cols-2 gap-2.5 p-3.5">
                <div className="aspect-square rounded-[10px] bg-rr-accent" />
                <div className="aspect-square rounded-[10px] bg-rr-violet" />
                <div className="h-2 rounded bg-rr-line" />
                <div className="h-2 rounded bg-rr-line" />
              </div>
              <div className="mx-3.5 mb-3.5 rounded-[10px] bg-rr-ink py-2.5 text-center font-mono text-[11px] tracking-[0.06em] text-rr-surface">
                ADD TO CART
              </div>
            </div>

            <div className="absolute bottom-7 right-6 flex items-center gap-2.5 rounded-full border border-rr-line bg-rr-surface py-2.5 pl-2.5 pr-4 text-sm font-medium shadow-[0_16px_40px_var(--rr-shadow)]">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-rr-accent text-rr-on-accent">
                <Check />
              </span>
              Checkout complete
            </div>

            <svg width="150" height="150" viewBox="0 0 150 150" className="absolute right-[14px] top-[14px] h-[108px] w-[108px] sm:right-[18px] sm:top-[18px] sm:h-[150px] sm:w-[150px]">
              <defs>
                <path id="rr-ring" d="M75,75 m-52,0 a52,52 0 1,1 104,0 a52,52 0 1,1 -104,0" />
              </defs>
              <circle cx="75" cy="75" r="72" className="fill-rr-ink" />
              <g className="rr-spin">
                <text fontFamily="var(--font-geist-mono), monospace" fontSize="11.5" letterSpacing="2.6" className="fill-rr-surface">
                  <textPath href="#rr-ring">CERTIFIED SHOPIFY DEV • SINCE 2018 •</textPath>
                </text>
              </g>
              <circle cx="75" cy="75" r="26" className="fill-rr-accent" />
              <path d="M66 75l6 6 12-13" fill="none" stroke="#04130A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-rr-line pt-6">
          <p className="flex items-center gap-2.5 text-sm text-rr-muted">
            <Globe /> Brands I’ve built for (2018–{String(new Date().getFullYear()).slice(2)})
          </p>
          <ul className="flex flex-wrap items-center gap-x-10 gap-y-5">
            {brands.map((b) => (
              <li key={b.alt}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={b.src} alt={b.alt} className={`rr-logo w-auto ${b.h}`} loading="lazy" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
