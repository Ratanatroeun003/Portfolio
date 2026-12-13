import { FolderCode } from 'lucide-react';
import { cacheTag } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { ProjectCard } from './project-card';
import { SectionHeader } from './section-header';
import { CACHE_TAGS } from '@/lib/cache-tags';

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

  const featuredProject =
    projects.find((project) => project.featured) ?? projects[0];

  const otherProjects = projects.filter(
    (project) => project.id !== featuredProject?.id,
  );
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative w-full scroll-mt-20 overflow-hidden px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <SectionHeader
          eyebrow="My Portfolio"
          title="Selected Works"
          description="A collection of projects where I turn ideas into functional, thoughtful, and meaningful digital experiences."
        />

        {/* Project Count */}
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Explore my latest work
          </p>

          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              {String(total).padStart(2, '0')}
            </span>{' '}
            {total === 1 ? 'Project' : 'Projects'}
          </p>
        </div>

        {/* Projects */}
        {projects.length > 0 ? (
          <div>
            {/* Featured Project */}
            {featuredProject && (
              <div className="mb-5">
                <ProjectCard project={featuredProject} index={0} />
              </div>
            )}

            {/* Other Projects */}
            {otherProjects.length > 0 && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {otherProjects.map((project, index) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={index + 1}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex min-h-80 flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-card/30 px-6 text-center">
            <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-muted">
              <FolderCode className="size-7 text-muted-foreground" />
            </div>

            <h3 className="text-lg font-semibold">Projects coming soon</h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
              I&apos;m currently working on new projects. Check back soon to see
              what I&apos;ve been building.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
