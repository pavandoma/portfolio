import { ImageResponse } from "next/og";
import { postBySlug, posts } from "@/content/blog";
import { displayName } from "@/content/site";

// Static export: one share card per post, rendered at build.
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export const alt = "Blog post by Pavan Srinivas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * A post's share card, in the same look as the site's: the project as a
 * label, the title large, and the story's key number in green.
 */
export default async function PostImage({ params }: { params: Promise<{ slug: string }> }) {
  const post = postBySlug((await params).slug)!;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#000000",
          color: "#eaeef4",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            color: "#34d399",
          }}
        >
          {post.project}
        </div>

        <div
          style={{
            display: "flex",
            fontSize: post.title.length > 60 ? 64 : 76,
            letterSpacing: "-0.03em",
            lineHeight: 1.08,
            maxWidth: 1040,
          }}
        >
          {post.title}
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <div style={{ display: "flex", fontSize: 64, color: "#34d399" }}>{post.figure.value}</div>
            <div style={{ display: "flex", marginLeft: 20, fontSize: 26, color: "#8a8f98" }}>
              {post.figure.label}
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#8a8f98" }}>{displayName} · voiyu.com</div>
        </div>
      </div>
    ),
    size,
  );
}
