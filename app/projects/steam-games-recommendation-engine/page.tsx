import type { Metadata } from "next";
import ProjectCaseStudy from "@/components/project-case-study";
import { getProject } from "@/lib/projects";

const project = getProject("steam-games-recommendation-engine");

export const metadata: Metadata = { title: "Steam GameFinder", description: project.description };

export default function ProjectPage() {
  return <ProjectCaseStudy project={project} />;
}
