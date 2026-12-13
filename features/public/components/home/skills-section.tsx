import { techCategories } from '@/config/site';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SectionHeader } from './section-header';
import { Reveal } from './reveal';

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="w-full scroll-mt-20 px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="mx-auto w-full max-w-7xl">
        <SectionHeader
          eyebrow="Capabilities"
          title="Tech Stack & Tools"
          description="The core technologies and frameworks I leverage to build robust web and mobile applications."
        />

        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {techCategories.map((category, i) => (
            <li key={category.title}>
              <Reveal delay={i * 0.05} className="h-full">
                <Card className="group h-full rounded-2xl border border-border/60 bg-card/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl">
                  <h3 className="text-lg font-bold tracking-tight transition-colors group-hover:text-primary">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const Icon = skill.icon;
                      return (
                        <li key={skill.name}>
                          <Badge
                            variant="secondary"
                            className="flex items-center gap-1.5 rounded-lg border border-border/60 bg-background/60 px-3 py-1.5 text-xs font-medium transition-colors hover:border-primary/30"
                          >
                            <Icon className={`size-4 ${skill.color}`} />
                            <span>{skill.name}</span>
                          </Badge>
                        </li>
                      );
                    })}
                  </ul>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
