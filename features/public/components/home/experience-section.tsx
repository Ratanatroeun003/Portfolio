
import { experiences } from '@/config/site';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Briefcase,
  Calendar,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';

import { SectionHeader } from './section-header';
import { Reveal } from './reveal';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="w-full scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-4xl">
        <SectionHeader
          eyebrow="My Journey"
          title="Education & Experience"
          description="My academic background and hands-on experience building software through personal projects."
        />

        <ol className="relative ml-3 space-y-8 border-l border-border/70 sm:ml-32 sm:space-y-10">
          {experiences.map((item) => {
            const isEducation = item.type === 'education';

            const organization = isEducation
              ? item.institution
              : item.company;

            return (
              <li
                key={`${item.type}-${item.role}-${item.period}`}
                className="group relative pl-7 sm:pl-8"
              >
                {/* Timeline Icon */}
                <span className="absolute -left-3.5 top-6 flex size-7 items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-sm transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  {isEducation ? (
                    <GraduationCap className="size-3.5" />
                  ) : (
                    <Briefcase className="size-3.5" />
                  )}
                </span>

                {/* Desktop Date */}
                <span className="absolute -left-32 top-7 hidden w-24 text-right text-xs font-medium text-muted-foreground sm:block">
                  {item.period}
                </span>

                <Reveal>
                  <Card className="rounded-2xl border border-border/60 bg-card/50 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl sm:p-6">
                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Badge
                        variant="outline"
                        className="rounded-md px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
                      >
                        {isEducation ? 'Education' : 'Personal Experience'}
                      </Badge>

                      {item.current && (
                        <span className="flex items-center gap-1.5 text-xs font-medium text-primary">
                          <span className="size-1.5 animate-pulse rounded-full bg-primary" />
                          Present
                        </span>
                      )}
                    </div>

                    {/* Role */}
                    <h3 className="mt-4 text-lg font-bold tracking-tight transition-colors group-hover:text-primary sm:text-xl">
                      {item.role}
                    </h3>

                    {/* Organization */}
                    <p className="mt-1 font-semibold text-foreground/80">
                      {organization}
                    </p>

                    {/* Metadata */}
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="size-3.5" />
                        {item.period}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <MapPin className="size-3.5" />
                        {item.location}
                      </span>
                    </div>

                    {/* Description */}
                    <p className="mt-4 text-pretty text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>

                    {/* Highlights */}
                    {item.highlights.length > 0 && (
                      <div className="mt-5 border-t border-border/60 pt-4">
                        <p className="mb-3 flex items-center gap-2 text-xs font-semibold text-foreground">
                          <Sparkles className="size-3.5 text-primary" />
                          Key Highlights
                        </p>

                        <ul className="flex flex-wrap gap-2">
                          {item.highlights.map((highlight) => (
                            <li key={highlight}>
                              <Badge
                                variant="secondary"
                                className="rounded-md border border-border/50 bg-background/60 px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
                              >
                                {highlight}
                              </Badge>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </Card>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
