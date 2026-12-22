"use client";

import { useLenis } from "./smooth-scroll";

/** Glides back to the top with Lenis; jumps there under reduced motion. */
export function BackToTop() {
  const lenis = useLenis();

  return (
    <button
      type="button"
      onClick={() => {
        if (lenis) lenis.scrollTo(0, { duration: 1.1, easing: (t) => 1 - (1 - t) ** 4 });
        else window.scrollTo({ top: 0 });
        // Send keyboard focus back to the start of the page too.
        document.querySelector<HTMLElement>("#main")?.focus({ preventScroll: true });
      }}
      className="group/top -my-2 inline-flex min-h-11 items-center gap-2 text-sm text-gray-400 transition-[color,scale] duration-200 hover:text-emerald-300 active:scale-95"
    >
      Back to top
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 transition-transform duration-300 motion-safe:group-hover/top:-translate-y-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5M6 11l6-6 6 6" />
      </svg>
    </button>
  );
}
