import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProjectDetailContent from '@/app/project-detail/components/ProjectDetailContent';
import { projectDetails } from '@/data/projectDetails';

interface Props {
  params: Promise<{ projectId: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { projectId } = await params;
  const project = projectDetails[projectId];
  
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: project.title,
    description: project.subtitle,
    openGraph: {
      title: project.title,
      description: project.subtitle,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { projectId } = await params;
  const project = projectDetails[projectId];

  if (!project) {
    notFound();
  }

  return <ProjectDetailContent projectId={projectId} />;
}