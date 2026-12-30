import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyLayout } from "@/components/projects/case-study-layout";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/page-metadata";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function resolveProject(params: ProjectPageProps["params"]) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();
  return project;
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await resolveProject(params);
  return pageMetadata(`${project.title} | ${profile.displayName}`, project.description, `/projects/${project.slug}`);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  return <CaseStudyLayout project={await resolveProject(params)} />;
}
