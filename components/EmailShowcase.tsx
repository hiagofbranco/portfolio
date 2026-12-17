"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

export type Shot = { src: string; title: string; lang: string };

export default function EmailShowcase({ shots }: { shots: Shot[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  const go = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const n = Math.max(0, Math.min(shots.length - 1, i));
    const card = el.children[n] as HTMLElement;
    el.scrollTo({ left: card.offsetLeft - el.offsetLeft - 2, behavior: "smooth" });
  }, [shots.length]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const kids = Array.from(el.children) as HTMLElement[];
      const x = el.scrollLeft + el.clientWidth / 2;
      let best = 0, d = Infinity;
      kids.forEach((k, i) => { const c = Math.abs(k.offsetLeft - el.offsetLeft + k.offsetWidth / 2 - x); if (c < d) { d = c; best = i; } });
      setActive(best);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open === null) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : Math.min(shots.length - 1, o + 1)));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : Math.max(0, o - 1)));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [open, shots.length]);

  return (
    <div className="showcase">
      <div className="showcase-head">
        <span>Emails I built · click to open</span>
        <div className="arrows">
          <button aria-label="Previous" onClick={() => go(active - 1)} disabled={active === 0}>←</button>
          <button aria-label="Next" onClick={() => go(active + 1)} disabled={active === shots.length - 1}>→</button>
        </div>
      </div>
      <div className="slides" ref={track}>
        {shots.map((s, i) => (
          <button key={s.src} className="slide" onClick={() => setOpen(i)} aria-label={`Open ${s.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(s.src)} alt={s.title} loading="lazy" />
            <span className="cap"><b>{s.title}</b><i>{s.lang}</i></span>
          </button>
        ))}
      </div>
      <div className="dots">
        {shots.map((s, i) => <button key={s.src} className={i === active ? "on" : ""} aria-label={`Go to ${s.title}`} onClick={() => go(i)} />)}
      </div>

      {open !== null && (
        <div className="lightbox" onClick={() => setOpen(null)} role="dialog" aria-modal="true">
          <button className="lb-close" aria-label="Close" onClick={() => setOpen(null)}>×</button>
          <button className="lb-nav prev" aria-label="Previous" disabled={open === 0} onClick={(e) => { e.stopPropagation(); setOpen(open - 1); }}>←</button>
          <div className="lb-scroll" onClick={(e) => e.stopPropagation()}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={asset(shots[open].src)} alt={shots[open].title} />
          </div>
          <button className="lb-nav next" aria-label="Next" disabled={open === shots.length - 1} onClick={(e) => { e.stopPropagation(); setOpen(open + 1); }}>→</button>
          <p className="lb-cap">{shots[open].title} · {open + 1}/{shots.length}</p>
        </div>
      )}
    </div>
  );
}
