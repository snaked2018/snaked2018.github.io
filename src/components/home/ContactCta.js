import siteData from "@/data/siteData.json";
import { ArrowUpRight } from "./icons";

export default function ContactCta({ index = "05", title = "Got a store that should sell more?" }) {
  const { personal } = siteData;
  return (
      <section id="contact" className="scroll-mt-24 p-3 md:p-5">
        <div className="flex flex-wrap items-end justify-between gap-10 rounded-[22px] bg-rr-accent p-[clamp(32px,6vw,80px)] text-[#04130A]">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-5">
            <p className="font-mono text-xs tracking-[0.08em]">({index}) LET’S WORK TOGETHER</p>
            <h2 className="text-[clamp(44px,6.4vw,104px)] font-normal leading-[0.98] tracking-[-0.05em]">{title}</h2>
          </div>
          <div className="flex flex-[1_1_280px] flex-col gap-3">
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex min-h-[60px] items-center justify-between gap-3 rounded-[14px] bg-[#04130A] px-[22px] font-medium text-[#F4F4F2] transition-opacity hover:opacity-90"
            >
              Start a project <ArrowUpRight />
            </a>
            <a
              href={personal.socialLinks.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[60px] items-center justify-between gap-3 rounded-[14px] border-[1.5px] border-[#04130A] px-[22px] font-medium transition-colors hover:bg-[#04130A]/10"
            >
              Hire me on Upwork <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

  );
}
