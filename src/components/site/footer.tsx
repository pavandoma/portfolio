import Link from "next/link";
import { profile } from "@/content/profile";
import { displayName, email, github, linkedin } from "@/content/site";
import { BackToTop } from "./back-to-top";

const linkCls =
  "inline-flex min-h-11 items-center text-sm text-gray-400 transition-colors hover:text-emerald-300 md:min-h-0 md:py-1";

/**
 * Shared footer: the logo and one line about the work, links to the page's
 * sections and to elsewhere, and a way back to the top.
 *
 * `base` prefixes the section links, so on a blog post they lead back to
 * the home page.
 */
export function SiteFooter({ base = "" }: { base?: string }) {
  const sections = [
    { href: `${base}#about`, label: "About" },
    { href: `${base}#projects`, label: "Projects" },
    { href: `${base}#blogs`, label: "Blogs" },
    { href: `${base}#contact`, label: "Contact" },
  ];
  const elsewhere = [
    { href: github, label: "GitHub", external: true },
    { href: linkedin, label: "LinkedIn", external: true },
    { href: `mailto:${email}`, label: "Email", external: false },
    { href: "/feed.xml", label: "RSS feed", external: false },
  ].filter((l) => l.href);

  return (
    <footer className="relative mt-10 border-t border-white/5 bg-black/60 px-6 pb-10 pt-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <Link
            href={base || "/"}
            className="font-mono text-sm font-medium text-white"
            aria-label={`${displayName}, home`}
          >
            <span className="text-emerald-400">&lt;</span>Pavan<span className="text-emerald-400">/&gt;</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-400">
            {profile.title} building LLM systems that earn trust. Your AI agent can read this
            site too: see{" "}
            <a href="/llms.txt" className="text-emerald-300 underline-offset-4 hover:underline">
              llms.txt
            </a>
            .
          </p>
        </div>

        <nav aria-label="Footer: sections">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gray-400">Site</p>
          <ul className="mt-3">
            {sections.map((l) => (
              <li key={l.label}>
                <a href={l.href} className={linkCls}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer: elsewhere">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-gray-400">Elsewhere</p>
          <ul className="mt-3">
            {elsewhere.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className={linkCls}
                  {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-6 text-sm text-gray-400">
        <p>
          © {new Date().getFullYear()} {displayName} · voiyu.com
        </p>
        <BackToTop />
      </div>
    </footer>
  );
}
