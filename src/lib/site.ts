/**
 * Canonical origin for absolute URLs in metadata, the sitemap, robots, and
 * structured data.
 *
 * Set NEXT_PUBLIC_SITE_URL at build time (see .env.example). The fallback is
 * the main domain, where the site replaced the old WordPress install.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://voiyu.com"
).replace(/\/+$/, "");

/**
 * The blog's RSS feed, for <link rel="alternate">. A page that sets its own
 * `alternates` replaces the layout's, so each page spreads this in.
 */
export const rssAlternate = {
  types: { "application/rss+xml": [{ url: "/feed.xml", title: "Blog" }] },
};
