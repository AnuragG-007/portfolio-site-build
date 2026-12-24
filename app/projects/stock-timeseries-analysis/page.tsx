import type { Metadata } from "next";
import ProjectCaseStudy from "@/components/project-case-study";
import { getProject } from "@/lib/projects";

const project = getProject("stock-timeseries-analysis");

export const metadata: Metadata = { title: "QuantMind Alpha", description: project.description };

export default function ProjectPage() {
  return <ProjectCaseStudy project={project} />;
}
