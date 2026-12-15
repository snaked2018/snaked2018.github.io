"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";
import { ArrowUpRight } from "./icons";

const FEATURED = ["Remix CRM", "Sunnies Studios", "Remix Ragnarok Online", "Bliss Oral Care"];
const items = FEATURED.map((t) => projects.find((p) => p.title === t)).filter(Boolean);
const DURATION = 5000;

// Rotating "featured work" card for the hero: real screenshots, a progress
// bar per project, pause on hover/focus, no auto-advance for reduced motion.
export default function Showcase() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = (e) => setReduced(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % items.length), DURATION);
    return () => clearTimeout(t);
  }, [index, paused, reduced]);

  const current = items[index];
  const external = current.href.startsWith("http");
  const LinkTag = external ? "a" : Link;

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {items.map((p, i) => (
        <Image
          key={p.title}
          src={p.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 640px, 100vw"
          className={`object-cover object-top transition-[opacity,transform] duration-700 ${
            i === index ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
          }`}
          priority={i === 0}
        />
      ))}
      <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/90 via-black/45 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent" />

      {/* Progress */}
      <div className="absolute left-5 right-[150px] top-5 flex gap-1.5 sm:right-[190px]">
        {items.map((p, i) => (
          <button
            key={p.title}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show ${p.title}`}
            aria-current={i === index}
            className="group flex h-6 flex-1 items-center"
          >
            <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-white/30 group-hover:bg-white/50">
              <span
                key={i === index ? `${index}-on` : `${i}-off`}
                className={`absolute inset-y-0 left-0 rounded-full bg-white ${
                  i < index ? "w-full" : i === index ? (reduced ? "w-full" : "rr-progress") : "w-0"
                }`}
                style={i === index && !reduced ? { animationDuration: `${DURATION}ms`, animationPlayState: paused ? "paused" : "running" } : undefined}
              />
            </span>
          </button>
        ))}
      </div>

      {/* Caption */}
      <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white">
        <div className="min-w-0" aria-live="polite">
          <p className="font-mono text-[11px] tracking-[0.08em] text-white/70">
            FEATURED WORK · {String(index + 1).padStart(2, "0")}/{String(items.length).padStart(2, "0")}
          </p>
          <p className="mt-1.5 truncate text-[clamp(22px,2.2vw,30px)] font-medium leading-tight tracking-[-0.03em]">{current.title}</p>
          <p className="truncate text-sm text-white/75">{current.meta}</p>
        </div>
        <LinkTag
          href={current.href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          aria-label={`Open ${current.title} ${external ? "live site" : "case study"}`}
          className="flex h-12 w-12 flex-none items-center justify-center rounded-full bg-rr-accent text-rr-on-accent transition-transform hover:rotate-45"
        >
          <ArrowUpRight />
        </LinkTag>
      </div>
    </div>
  );
}
