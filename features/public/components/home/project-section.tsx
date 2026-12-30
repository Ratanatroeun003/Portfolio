import { cacheTag } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { CACHE_TAGS } from '@/lib/cache-tags';
import { ProjectSectionContent } from './project-section-content';

async function getProjects() {
  'use cache';
  cacheTag(CACHE_TAGS.home.projects);
  const [projects, total] = await Promise.all([
    prisma.project.findMany({
      orderBy: [{ featured: 'desc' }, { createdAt: 'desc' }],
      take: 6,
      select: {
        id: true,
        title: true,
        description: true,
        imageUrl: true,
        technologies: true,
        featured: true,
        demoUrl: true,
        githubUrl: true,
      },
    }),

    prisma.project.count(),
  ]);

  return { projects, total };
}

export default async function ProjectSection() {
  const { projects, total } = await getProjects();

  return <ProjectSectionContent projects={projects} total={total} />;
}
