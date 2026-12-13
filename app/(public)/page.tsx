import { Suspense } from 'react';
import ProjectSection from '@/features/public/components/home/project-section';
import ProjectSkeleton from '@/features/public/components/home/project-skeleton';
import ContactSection from '@/features/public/components/home/contact-section';
import { HeroSection } from '@/features/public/components/home/hero-section';
import { SkillsSection } from '@/features/public/components/home/skills-section';
import { ExperienceSection } from '@/features/public/components/home/experience-section';
import { CtaSection } from '@/features/public/components/home/cta-section';

export default function Page() {
  return (
    <>
      <HeroSection />
      <Suspense fallback={<ProjectSkeleton />}>
        <ProjectSection />
      </Suspense>
      <SkillsSection />
      <ExperienceSection />
      <CtaSection />
      <ContactSection />
    </>
  );
}
