"use client";

import { useEffect, useRef } from "react";

/**
 * A hairline under the header that fills as the story is read. It tracks
 * the article itself, not the whole page, so it is full at the last line.
 * Purely visual, so it is hidden from assistive tech.
 */
export function ReadingProgress({ target }: { target: string }) {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = document.querySelector<HTMLElement>(target);
    if (!el || !bar.current) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span <= 0 ? 1 : Math.min(1, Math.max(0, -r.top / span));
      bar.current!.style.scale = `${p} 1`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [target]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[3px]" aria-hidden="true">
      <div ref={bar} className="h-full origin-left bg-emerald-400" style={{ scale: "0 1" }} />
    </div>
  );
}
