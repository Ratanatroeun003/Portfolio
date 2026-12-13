import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { EditProjectForm } from '@/features/admin/components/projects/edit-project-form';

interface EditProjectPageProps {
  params: Promise<{
    id: string;
  }>;
}
export default async function EditProjectPage({
  params,
}: EditProjectPageProps) {
  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { id },
    select: {
      id: true,
      title: true,
      description: true,
      imageUrl: true,
      githubUrl: true,
      demoUrl: true,
      technologies: true,
      featured: true,
    },
  });
  if (!project) {
    notFound();
  }
  return <EditProjectForm project={project} />;
}
