import type { Metadata } from "next";
import Link from "next/link";
import { EyeCard } from "@/components/site/eye-card";
import { SiteShell } from "@/components/site/shell";
import { formatDate, posts } from "@/content/blog";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

/**
 * The 404 page (written to /404.html at build). The eyes from the home page
 * look around for the missing page; the way out is one click away.
 */
export default function NotFound() {
  return (
    <SiteShell base="/" current="">
      <main id="main" tabIndex={-1} className="relative px-4 pb-16 pt-28 outline-none md:px-6">
        <div className="mx-auto grid max-w-5xl items-center gap-12 rounded-[2rem] border border-white/10 bg-gray-950/80 px-6 py-14 md:grid-cols-[1.2fr_1fr] md:px-12 md:py-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">Error 404</p>
            <h1 className="mt-4 text-4xl leading-[1.1] tracking-[-0.02em] text-white md:text-5xl">
              This page wandered off.
            </h1>
            <p className="mt-5 max-w-md leading-relaxed text-gray-400">
              The address may have changed when this site moved, or it may never have existed. The
              home page has everything that used to be here.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-medium text-black transition-[translate,scale,background-color] duration-300 motion-safe:hover:-translate-y-0.5 hover:bg-emerald-400 active:scale-[0.97] motion-reduce:translate-none"
              >
                Go to the home page
              </Link>
              <Link
                href="/#blogs"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-6 py-3 text-sm text-white transition-[translate,scale,border-color,color] duration-300 motion-safe:hover:-translate-y-0.5 hover:border-emerald-400/60 hover:text-emerald-300 active:scale-[0.97] motion-reduce:translate-none"
              >
                Read the blog
              </Link>
            </div>
          </div>
          <EyeCard status="Looking for that page" />
        </div>

        <section aria-label="Latest stories" className="mx-auto mt-10 max-w-5xl">
          <h2 className="mb-5 px-2 text-lg text-white">Latest stories</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {posts.map((p) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}/`}
                className="rounded-2xl border border-white/5 bg-gray-900/70 p-6 transition-[translate,border-color,scale] duration-300 motion-safe:hover:-translate-y-1 hover:border-emerald-400/30 active:scale-[0.99] motion-reduce:translate-none"
              >
                <p className="font-mono text-xs text-gray-400">{formatDate(p.date)}</p>
                <h3 className="mt-3 leading-snug text-white">{p.title}</h3>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
