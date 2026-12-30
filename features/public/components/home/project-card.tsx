'use client';

import Image from 'next/image';
import { ArrowUpRight, Code, ExternalLink, FolderCode } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';

type Props = {
  index: number;
  project: {
    title: string;
    description: string;
    imageUrl: string | null;
    technologies: string;
    featured: boolean;
    demoUrl: string | null;
    githubUrl: string | null;
  };
};

export function ProjectCard({ project, index }: Props) {
  const { t } = useLanguage();
  const isLead = index === 0;
  const href = project.demoUrl ?? project.githubUrl;

  const techs = project.technologies
    .split(',')
    .map((tech) => tech.trim())
    .filter(Boolean);

  return (
    <article
      className={cn(
        'group relative isolate flex min-h-[380px] flex-col justify-between overflow-hidden rounded-3xl',
        'border border-border/60 bg-card',
        'transition-all duration-500 motion-reduce:transition-none',
        'hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl',
        'focus-within:ring-2 focus-within:ring-ring',
        isLead && 'min-h-[480px] sm:min-h-[520px]',
      )}
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={`${project.title} project preview`}
            fill
            sizes={isLead ? '100vw' : '(max-width: 640px) 100vw, 50vw'}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-muted">
            <FolderCode className="size-14 text-muted-foreground/30" />
          </div>
        )}

        <div className="absolute inset-0 bg-linear-to-t from-background via-background/80 to-background/10" />
      </div>

      {/* Top */}
      <div className="flex items-start justify-between p-6 sm:p-8">
        <span className="rounded-full border border-border/50 bg-background/80 px-3 py-1.5 text-xs font-medium backdrop-blur-md">
          {String(index + 1).padStart(2, '0')}
        </span>

        {project.featured && (
          <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary backdrop-blur-md">
            {t.projects.featured}
          </span>
        )}
      </div>

      {/* Bottom Content */}
      <div className="p-6 pt-0 sm:p-8 sm:pt-0">
        {techs.length > 0 && (
          <ul className="mb-4 flex flex-wrap gap-2">
            {techs.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-border/50 bg-background/80 px-3 py-1 text-[11px] font-medium backdrop-blur-md"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center justify-between gap-4">
          <h3
            className={cn(
              'text-balance font-bold tracking-tight',
              isLead ? 'text-2xl sm:text-4xl' : 'text-xl sm:text-2xl',
            )}
          >
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="outline-none after:absolute after:inset-0"
              >
                {project.title}
                <span className="sr-only"> (opens in new tab)</span>
              </a>
            ) : (
              project.title
            )}
          </h3>

          {href && (
            <span
              aria-hidden
              className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border/50 bg-background/80 transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
            >
              <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none" />
            </span>
          )}
        </div>

        <p
          className={cn(
            'mt-3 max-w-xl text-pretty text-sm leading-6 text-muted-foreground',
            isLead ? 'line-clamp-3' : 'line-clamp-2',
          )}
        >
          {project.description}
        </p>

        {(project.demoUrl || project.githubUrl) && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.demoUrl && (
              <Button
                asChild
                size="sm"
                className="relative z-10 rounded-full px-5"
              >
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="size-4" />
                  {t.projects.liveDemo}
                </a>
              </Button>
            )}

            {project.githubUrl && (
              <Button
                asChild
                size="sm"
                variant="outline"
                className="relative z-10 rounded-full bg-background/80 px-5"
              >
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Code className="size-4" />
                  {t.projects.source}
                </a>
              </Button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
