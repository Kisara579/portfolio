import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailPage from "../../../components/Projects/ProjectDetailPage";
import { projects } from "../../../data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.flatMap((project) =>
    project.slug ? [{ slug: project.slug }] : [],
  );
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  const url = `/projects/${project.slug}`;
  const title = `${project.title} | Kisara Beddawala`;

  return {
    title: { absolute: title },
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title,
      description: project.description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: project.description,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return <ProjectDetailPage project={project} />;
}
