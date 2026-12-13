import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, Download, Mail, Sparkles } from 'lucide-react';

import { contacts, me } from '@/config/site';
import { Reveal } from './reveal';

export function CtaSection() {
  return (
    <section
      id="contact-cta"
      aria-labelledby="cta-title"
      className="w-full scroll-mt-20 px-4 py-24 sm:px-6 lg:px-8"
    >
      <Reveal className="mx-auto w-full max-w-6xl">
        <Card className="group relative isolate overflow-hidden rounded-[2rem] border border-border/70 bg-card p-8 shadow-2xl shadow-primary/5 sm:p-12 lg:p-16">
          {/* Background Effects */}
          <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-primary/10 via-transparent to-transparent" />

          <div className="pointer-events-none absolute -right-32 -top-32 -z-10 size-96 rounded-full bg-primary/15 blur-[100px] transition-opacity duration-700 group-hover:bg-primary/25" />

          <div className="pointer-events-none absolute -bottom-40 -left-20 -z-10 size-80 rounded-full bg-primary/10 blur-[100px]" />

          {/* Decorative Grid */}
          <div
            className="pointer-events-none absolute inset-0 -z-10 opacity-[0.035]"
            style={{
              backgroundImage:
                'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
            {/* Availability */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-xs font-medium text-primary">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-50" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              Open to Opportunities
            </div>

            {/* Heading */}
            <h2
              id="cta-title"
              className="text-balance text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
            >
              Have a project in mind?
              <span className="mt-2 block bg-linear-to-r from-primary via-primary/80 to-foreground/70 bg-clip-text text-transparent">
                Let&apos;s work together.
              </span>
            </h2>

            {/* Description */}
            <p className="mt-6 max-w-xl text-pretty text-sm leading-7 text-muted-foreground sm:text-base">
              I&apos;m interested in building modern web applications, exploring
              new technologies, and collaborating on meaningful projects.
              Let&apos;s create something great together.
            </p>

            {/* Actions */}
            <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
              <Button
                asChild
                size="lg"
                className="group/btn h-12 w-full rounded-full px-7 font-semibold shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-primary/30 sm:w-auto"
              >
                <a href={`mailto:${contacts.email}`}>
                  <Mail className="mr-2 size-4" />
                  Let&apos;s Talk
                  <ArrowUpRight className="ml-2 size-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 w-full rounded-full border-border/80 bg-background/50 px-7 font-semibold backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-secondary sm:w-auto"
              >
                <a href={me.resume} download="Troeun_Ratana_Resume.pdf">
                  <Download className="mr-2 size-4" />
                  Download Resume
                </a>
              </Button>
            </div>

            {/* Bottom Note */}
            <div className="mt-10 flex items-center gap-2 text-xs text-muted-foreground">
              <Sparkles className="size-3.5 text-primary" />
              <span>Always excited to connect and build something new.</span>
            </div>
          </div>
        </Card>
      </Reveal>
    </section>
  );
}
