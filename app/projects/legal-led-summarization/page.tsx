import type { Metadata } from "next";
import ProjectCaseStudy from "@/components/project-case-study";
import { getProject } from "@/lib/projects";

const project = getProject("legal-led-summarization");

export const metadata: Metadata = { title: "LegalWork.AI", description: project.description };

export default function ProjectPage() {
  return <ProjectCaseStudy project={project} />;
}
