'use client';

import Link from 'next/link';
import { ModeToggle } from '@/components/mode-toggle';
import { LanguageToggle } from '@/components/language-toggle';
import { useLanguage } from '@/components/language-provider';
import { navItems } from '@/config/site';
import MobileNav from './mobile-nav';

const navKeys = {
  '#skills': 'skills',
  '#projects': 'projects',
  '#experience': 'experience',
  '#contact': 'contact',
} as const;

export default function Header() {
  const { t } = useLanguage();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/60 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-lg font-extrabold tracking-tight text-foreground transition-opacity hover:opacity-80 sm:text-xl"
        >
          Ratana<span className="text-primary">.dev</span>
        </Link>
        <nav className="hidden items-center gap-6 text-xs font-semibold text-muted-foreground md:flex">
          {navItems.map((item) => {
            const key = navKeys[item.href as keyof typeof navKeys];
            return (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-primary"
              >
                {key ? t.nav[key] : item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ModeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
