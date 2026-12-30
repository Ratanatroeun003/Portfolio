'use client';

import type { ReactNode } from 'react';
import { Separator } from '@/components/ui/separator';
import { SocialLinks } from '@/features/public/components/home/social-links';
import { ScrollToTop } from '@/components/shared/scroll-to-top';
import { useLanguage } from '@/components/language-provider';

const Footer = ({ currentYear }: { currentYear?: ReactNode }) => {
  const { t } = useLanguage();

  return (
    <footer className="w-full border-t border-border/60 bg-card/20 backdrop-blur-md">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col space-y-3">
            <h3 className="text-xl font-extrabold tracking-tight text-foreground">
              Ratana<span className="text-primary">.dev</span>
            </h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {t.footer.bio}
            </p>
          </div>
          <div className="flex flex-col space-y-3">
            <h4 className="text-sm font-bold tracking-wider text-foreground uppercase">
              {t.footer.navigation}
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>
                <a
                  href="#projects"
                  className="transition-colors hover:text-primary"
                >
                  {t.footer.featuredProjects}
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="transition-colors hover:text-primary"
                >
                  {t.footer.techStack}
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  className="transition-colors hover:text-primary"
                >
                  {t.footer.experienceJourney}
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-primary"
                >
                  {t.footer.contactMe}
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col space-y-3">
            <h4 className="text-sm font-bold tracking-wider text-foreground uppercase">
              {t.footer.technologies}
            </h4>
            <ul className="space-y-2 text-xs text-muted-foreground">
              <li>Next.js & React</li>
              <li>TypeScript & Tailwind CSS</li>
              <li>Node.js & Prisma ORM</li>
              <li>React Native & Expo</li>
            </ul>
          </div>

          <div className="flex flex-col space-y-3">
            <h4 className="text-sm font-bold tracking-wider text-foreground uppercase">
              {t.footer.connect}
            </h4>
            <p className="text-xs text-muted-foreground">
              {t.footer.connectDescription}
            </p>
            <SocialLinks />
          </div>
        </div>

        <Separator className="my-8 bg-border/60" />

        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-center text-xs text-muted-foreground sm:text-left">
            {currentYear}{' '}
            <span className="font-semibold text-foreground">
              @troeun ratana
            </span>
            . {t.footer.rights}
          </p>

          <ScrollToTop />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
