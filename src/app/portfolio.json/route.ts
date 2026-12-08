import { experience, profile, projects, stackLayers } from "@/data/portfolio";

export function GET() {
  return Response.json({
    profile,
    stackLayers,
    experience,
    projects,
  });
}
