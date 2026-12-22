import { posts } from "@/content/blog";
import { profile } from "@/content/profile";
import { agentProfile, mcpUrl } from "@/content/site";
import { SITE_URL } from "@/lib/site";

// Static export: written once at build to /llms.txt.
export const dynamic = "force-static";

/**
 * A plain-text map of the site for AI agents and LLM crawlers
 * (https://llmstxt.org): who this is, what the work is, and where to read
 * more, including the MCP endpoint that answers structured questions.
 */
export function GET() {
  const a = agentProfile();
  const lines = [
    `# ${a.name}`,
    "",
    `> ${a.title}. ${profile.tagline}`,
    "",
    a.summary,
    "",
    "## Ask with MCP",
    "",
    `- [MCP server](${mcpUrl}): Streamable HTTP, read-only. Tools: get_profile, get_projects, get_experience, get_skills, get_contact.`,
    `- [Profile as JSON](${SITE_URL}/api/agent-profile.json): everything the MCP server serves.`,
    "",
    "## Projects",
    "",
    ...a.projects.map((p) => `- [${p.title}](${p.link}): ${p.summary} ${p.headline}.`),
    "",
    "## Blog",
    "",
    ...posts.map((p) => `- [${p.title}](${SITE_URL}/blog/${p.slug}/): ${p.excerpt}`),
    "",
    "## Experience",
    "",
    ...a.experience.map((e) => `- ${e.role}, ${e.company} (${e.period})`),
    "",
    "## Education",
    "",
    ...a.education.map((e) => `- ${e.degree}, ${e.institution} (${e.completed})`),
    "",
    "## Certifications",
    "",
    ...a.certifications.map((c) => `- ${c.title} (${c.date})`),
    "",
    "## Contact",
    "",
    `- Email: ${a.contact.email}`,
    `- [LinkedIn](${a.contact.linkedin})`,
    `- [GitHub](${a.contact.github})`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
