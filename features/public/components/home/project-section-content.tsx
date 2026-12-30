'use client';

import { FolderCode } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';
import { ProjectCard } from './project-card';
import { SectionHeader } from './section-header';

export type ProjectItem = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  technologies: string;
  featured: boolean;
  demoUrl: string | null;
  githubUrl: string | null;
};

export function ProjectSectionContent({
  projects,
  total,
}: {
  projects: ProjectItem[];
  total: number;
}) {
  const { t } = useLanguage();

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
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.description}
        />

        {/* Project Count */}
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{t.projects.explore}</p>

          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              {String(total).padStart(2, '0')}
            </span>{' '}
            {total === 1 ? t.projects.singular : t.projects.plural}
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

            <h3 className="text-lg font-semibold">{t.projects.emptyTitle}</h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
              {t.projects.emptyDescription}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
