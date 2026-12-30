'use client';

import { Menu } from 'lucide-react';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../ui/sheet';
import Link from 'next/link';
import { Button } from '../ui/button';
import { navItems } from '@/config/site';
import { useLanguage } from '@/components/language-provider';

const navKeys = {
  '#skills': 'skills',
  '#projects': 'projects',
  '#experience': 'experience',
  '#contact': 'contact',
} as const;

const MobileNav = () => {
  const { t } = useLanguage();

  return (
    <div>
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="md:hidden rounded-full"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right">
          <SheetHeader>
            <SheetTitle className="text-left">
              Ratana<span className="text-primary">.dev</span>
            </SheetTitle>
          </SheetHeader>
          <nav className="mt-8 flex flex-col gap-2">
            {navItems.map((item) => {
              const key = navKeys[item.href as keyof typeof navKeys];
              return (
                <SheetClose asChild key={item.href}>
                  <Link
                    href={item.href}
                    className="rounded-md px-4 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-primary"
                  >
                    {key ? t.nav[key] : item.label}
                  </Link>
                </SheetClose>
              );
            })}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default MobileNav;
