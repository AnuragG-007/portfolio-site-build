import type { Metadata } from "next";
import ProjectCaseStudy from "@/components/project-case-study";
import { getProject } from "@/lib/projects";

const project = getProject("sportvision-ai");

export const metadata: Metadata = { title: "SportVision AI", description: project.description };

export default function ProjectPage() {
  return <ProjectCaseStudy project={project} />;
}
