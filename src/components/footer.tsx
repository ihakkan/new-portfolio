import Link from 'next/link';
import { SOCIAL_LINKS } from '@/lib/data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full mt-24 z-10 relative">
      <div className="section-container border-t border-border/50 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-center sm:text-left">
            <p className="font-headline text-lg glow-sm text-accent">Thank you for visiting</p>
            <p className="text-sm text-muted-foreground">
              &copy; {currentYear} Hakkan Parbej Shah. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-4">
            {SOCIAL_LINKS.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-muted-foreground transition-colors hover:text-accent"
              >
                <social.icon className="h-6 w-6" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
