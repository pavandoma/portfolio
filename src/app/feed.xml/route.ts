import { posts } from "@/content/blog";
import { profile } from "@/content/profile";
import { SITE_URL } from "@/lib/site";

// Static export: written once at build to /feed.xml.
export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** RSS 2.0 feed of the blog, newest first, so readers can follow new posts. */
export function GET() {
  const items = [...posts]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((p) => {
      const url = `${SITE_URL}/blog/${p.slug}/`;
      const body = p.body
        .map((para) => (para.startsWith("## ") ? `<h2>${esc(para.slice(3))}</h2>` : `<p>${esc(para)}</p>`))
        .join("");
      return `    <item>
      <title>${esc(p.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${p.date}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${esc(p.excerpt)}</description>
      <content:encoded><![CDATA[${body}]]></content:encoded>
${p.tags.map((t) => `      <category>${esc(t)}</category>`).join("\n")}
    </item>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${esc(profile.name)} — Blog</title>
    <link>${SITE_URL}/#blogs</link>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>The stories behind the projects, and what each one taught me.</description>
    <language>en-us</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
