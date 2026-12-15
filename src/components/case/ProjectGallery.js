"use client";
import { useCallback, useEffect, useRef, useState } from "react";

const ALL = -1;

function Media({ item, className, controls = false, autoPlay = false, style }) {
  if (item.video) {
    return (
      <video
        src={controls ? item.src : `${item.src}#t=0.1`}
        className={className}
        style={style}
        muted={!controls}
        playsInline
        loop
        controls={controls}
        autoPlay={autoPlay}
        preload="metadata"
        aria-label={item.alt}
      />
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={item.src} alt={item.alt} className={className} style={style} loading="lazy" />;
}

export default function ProjectGallery({ features, gallery, index = "03" }) {
  const [filter, setFilter] = useState(ALL);
  const [open, setOpen] = useState(null); // index into `items`
  const [rotation, setRotation] = useState(0);
  const touchX = useRef(null);
  const closeRef = useRef(null);
  const lastTrigger = useRef(null);

  const items = filter === ALL ? gallery : gallery.filter((g) => g.feature === filter);
  const counts = features.map((_, i) => gallery.filter((g) => g.feature === i).length);

  const close = useCallback(() => {
    setOpen(null);
    setRotation(0);
    lastTrigger.current?.focus();
  }, []);

  const step = useCallback(
    (dir) => {
      setRotation(0);
      setOpen((i) => (i === null ? i : (i + dir + items.length) % items.length));
    },
    [items.length]
  );

  useEffect(() => {
    if (open === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : items[open];

  const chip = (active) =>
    `inline-flex min-h-10 items-center gap-2 rounded-full border px-4 font-mono text-xs tracking-[0.04em] transition-colors ${
      active ? "border-rr-ink bg-rr-ink text-rr-surface" : "border-rr-line text-rr-muted hover:border-rr-line-strong hover:text-rr-ink"
    }`;

  return (
    <section id="gallery" className="scroll-mt-24 border-t border-rr-line px-5 py-24 md:px-8 md:py-28">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div className="flex flex-col gap-3.5">
          <p className="font-mono text-xs tracking-[0.08em] text-rr-faint">({index}) GALLERY</p>
          <h2 className="text-[clamp(40px,5vw,72px)] font-normal leading-none tracking-[-0.045em]">See it in action.</h2>
        </div>
        <div role="group" aria-label="Filter gallery by feature" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={filter === ALL} onClick={() => setFilter(ALL)} className={chip(filter === ALL)}>
            All <span className="opacity-60">{gallery.length}</span>
          </button>
          {features.map((f, i) =>
            counts[i] ? (
              <button key={f.title} type="button" aria-pressed={filter === i} onClick={() => setFilter(i)} className={chip(filter === i)}>
                {f.title} <span className="opacity-60">{counts[i]}</span>
              </button>
            ) : null
          )}
        </div>
      </div>

      <ul className="mt-11 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {items.map((item, i) => (
          <li key={item.src} className="mb-5 break-inside-avoid">
            <button
              type="button"
              onClick={(e) => {
                lastTrigger.current = e.currentTarget;
                setOpen(i);
              }}
              className="group relative block w-full overflow-hidden rounded-[18px] border border-rr-line bg-rr-card text-left transition-colors hover:border-rr-line-strong"
            >
              <Media item={item} className="block h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]" />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/75 to-transparent p-4 pt-10 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <span>{item.alt}</span>
                <span className="font-mono text-[11px] tracking-[0.06em]">{item.video ? "PLAY" : "VIEW"}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          className="fixed inset-0 z-[100] flex flex-col bg-black/92 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && close()}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 font-mono text-xs tracking-[0.06em] text-white/70 md:px-6">
            <span>
              {String(open + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setRotation((r) => (r + 90) % 360)}
                className="min-h-11 rounded-xl border border-white/15 px-4 text-white hover:bg-white/10"
              >
                ROTATE
              </button>
              <button ref={closeRef} type="button" onClick={close} className="min-h-11 rounded-xl bg-white px-4 text-black hover:bg-white/85">
                CLOSE
              </button>
            </div>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-20" onClick={(e) => e.target === e.currentTarget && close()}>
            <Media
              key={current.src}
              item={current}
              controls
              autoPlay
              className="max-h-full max-w-full rounded-xl object-contain transition-transform duration-300"
              style={{ transform: `rotate(${rotation}deg)` }}
            />
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => step(-1)}
                  className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white hover:bg-white/15 md:flex"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={() => step(1)}
                  className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/40 text-white hover:bg-white/15 md:flex"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </>
            )}
          </div>

          <p className="px-4 py-4 text-center text-sm text-white/75">{current.alt}</p>
        </div>
      )}
    </section>
  );
}
