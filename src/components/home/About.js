"use client";
import { useState } from "react";
import siteData from "@/data/siteData.json";
import { ArrowRight, Copy } from "./icons";

export default function About() {
  const { personal } = siteData;
  const channels = [
    { id: "mail", label: "WORK MAIL", value: personal.email, href: `mailto:${personal.email}` },
    { id: "upwork", label: "UPWORK", value: "upwork.com/freelancers/ronreciproco", href: personal.socialLinks.upwork },
  ];
  const [active, setActive] = useState("mail");
  const [copied, setCopied] = useState(false);
  const current = channels.find((c) => c.id === active);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(active === "mail" ? current.value : current.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <section id="about" className="flex scroll-mt-24 flex-col items-center gap-7 border-t border-rr-line px-5 py-24 text-center md:px-8 md:py-32">
      <p className="flex items-center gap-2.5 font-mono text-xs tracking-[0.08em]">
        <span aria-hidden="true" className="h-[7px] w-[7px] rounded-full bg-rr-violet" />
        ABOUT
      </p>
      <h2 className="max-w-[960px] text-[clamp(34px,4.4vw,60px)] font-normal leading-[1.08] tracking-[-0.035em]">
        I don’t just build storefronts — I solve the problems behind every checkout.
      </h2>
      <p className="max-w-[680px] font-mono text-[15px] leading-[1.7] text-rr-muted">
        Your customers shouldn’t have to fight your store to buy from it. I build the themes, apps and integrations that remove friction, speed things up and make every visit feel effortless.
      </p>

      <div className="mt-4 w-full max-w-[580px] rounded-2xl border border-rr-line bg-rr-card text-left">
        <div role="tablist" aria-label="Contact channel" className="flex gap-2 border-b border-rr-line px-3.5 py-3">
          {channels.map((c) => {
            const selected = c.id === active;
            return (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActive(c.id);
                  setCopied(false);
                }}
                className={`min-h-8 rounded-md border px-2.5 font-mono text-[11px] tracking-[0.06em] transition-colors ${
                  selected ? "border-rr-line-strong text-rr-ink" : "border-transparent text-rr-faint hover:text-rr-ink"
                }`}
              >
                {c.label}
              </button>
            );
          })}
        </div>
        <div className="p-3.5">
          <div className="flex min-h-[54px] items-center gap-3 rounded-[10px] border border-rr-line-strong bg-rr-surface pl-4 pr-2 font-mono text-[15px]">
            <span className="text-rr-violet">&gt;</span>
            <a href={current.href} target={active === "mail" ? undefined : "_blank"} rel="noopener noreferrer" className="min-w-0 flex-1 truncate hover:underline">
              {current.value}
            </a>
            <button
              type="button"
              onClick={copy}
              aria-label="Copy to clipboard"
              className="inline-flex h-10 min-w-11 items-center gap-1.5 rounded-lg px-2.5 font-mono text-[11px] text-rr-muted transition-colors hover:bg-rr-card hover:text-rr-ink"
            >
              <Copy />
              <span aria-live="polite">{copied ? "COPIED" : "COPY"}</span>
            </button>
          </div>
        </div>
      </div>

      <a
        href="#contact"
        className="group mt-2 inline-flex items-center gap-3 rounded-xl border border-rr-line bg-rr-card py-1.5 pl-1.5 pr-[18px] font-mono text-sm tracking-[0.06em] text-rr-ink transition-colors hover:border-rr-line-strong"
      >
        <span className="flex h-[38px] w-[38px] items-center justify-center rounded-lg bg-rr-violet text-white transition-transform group-hover:translate-x-0.5">
          <ArrowRight />
        </span>
        CONTACT ME
      </a>
    </section>
  );
}
