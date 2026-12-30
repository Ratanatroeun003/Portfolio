'use client';

import { Languages } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/components/language-provider';

export function LanguageToggle() {
  const { locale, toggleLocale } = useLanguage();

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      onClick={toggleLocale}
      aria-label={
        locale === 'en' ? 'Switch language to Khmer' : 'Switch language to English'
      }
      className="h-9 gap-1.5 rounded-full px-3 text-xs font-semibold"
    >
      <Languages className="size-3.5" />
      <span>{locale === 'en' ? 'ខ្មែរ' : 'EN'}</span>
    </Button>
  );
}
