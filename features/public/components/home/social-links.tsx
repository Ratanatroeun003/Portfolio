import { socials } from '@/config/site';

export function SocialLinks() {
  return (
    <ul className="mt-4 flex items-center gap-3">
      {socials.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="block rounded-full border border-border/60 bg-muted/50 p-2.5 text-muted-foreground transition-all duration-200 hover:scale-110 hover:border-primary/50 hover:bg-primary hover:text-primary-foreground"
          >
            <Icon className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
