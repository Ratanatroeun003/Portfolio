'use client';

import { ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ScrollToTop() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="h-8 w-8 rounded-full border-border/80 bg-background/50 backdrop-blur-md transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
    >
      <ArrowUp className="h-4 w-4" />
    </Button>
  );
}
