import { experience, profile, projects, stackLayers } from "@/data/portfolio";

export function GET() {
  const lines: string[] = [
    `# ${profile.name} — ${profile.role}`,
    "",
    profile.headline,
    "",
    profile.bio,
    "",
    `- Location: ${profile.location} (${profile.timezone})`,
    `- Status: ${profile.availability.label}`,
    `- Email: ${profile.email}`,
    `- Resume: ${profile.resumeUrl}`,
    ...profile.socials.map((s) => `- ${s.label}: ${s.href}`),
    "",
    "## Core Engineering Stack",
    ...stackLayers.map(
      (layer) =>
        `- **${layer.label}**: ${layer.technologies.join(", ")} — ${layer.summary}`
    ),
    "",
    "## Featured Projects",
    ...projects.flatMap((project) => [
      `### ${project.title} (${project.status} · ${project.year})`,
      `${project.tagline}`,
      "",
      project.summary,
      `- Stack: ${project.stack.join(", ")}`,
      `- Case Study: /projects/${project.slug}`,
      ...(project.links.live ? [`- Live: ${project.links.live}`] : []),
      ...(project.links.github ? [`- Source: ${project.links.github}`] : []),
      "",
    ]),
    "## Experience & Education",
    ...experience.map(
      (item) =>
        `- **${item.role}** @ ${item.organization} (${item.period}): ${item.impact}`
    ),
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
