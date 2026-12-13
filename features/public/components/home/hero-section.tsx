import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';
import { me } from '@/config/site';
import { SocialLinks } from './social-links';

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="w-full px-4 py-12 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mx-auto grid w-full max-w-4xl items-center gap-8 rounded-3xl border border-border/50 bg-card/40 p-6 shadow-lg backdrop-blur-md sm:p-10 md:grid-cols-[auto_1fr]">
        <Image
          src={me.profile}
          width={288}
          height={288}
          sizes="(max-width: 640px) 112px, 144px"
          preload
          alt="Ratana's profile picture"
          className="mx-auto size-28 rounded-full object-cover ring-2 ring-primary/30 ring-offset-4 ring-offset-background sm:size-36 md:mx-0"
        />
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-3 py-1 text-xs font-medium">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Available for work
          </span>

          <h1
            id="hero-title"
            className="mt-4 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            Hello, I&apos;m{' '}
            <span className="bg-linear-to-r from-primary to-primary/50 bg-clip-text text-transparent">
              Ratana
            </span>
          </h1>

          <p className="mt-1 text-sm font-semibold text-muted-foreground sm:text-base">
            Full-Stack Web &amp; Mobile Developer
          </p>
          <p className="mt-2 max-w-md text-pretty text-xs leading-relaxed text-muted-foreground/90 sm:text-sm">
            Focused on high performance, clean UI, scalable code, and modern web
            &amp; mobile technologies.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <Button asChild className="rounded-full">
              <a href="#projects">View projects</a>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <a href={me.resume} download="Ratana_Resume.pdf">
                <Download className="size-4" />
                Resume
              </a>
            </Button>
            <SocialLinks />
          </div>
        </div>
      </div>
    </section>
  );
}
