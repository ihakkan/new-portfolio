import { Button } from '@/components/ui/button';
import Link from 'next/link';
import TypingEffect from '@/components/typing-effect';
import { SOCIAL_LINKS } from '@/lib/data';
import { DownloadCloud } from 'lucide-react';

export default function Hero() {
  const roles = [
    'Full-Stack Developer',
    'UI/UX Designer',
    'AI Enthusiast',
    'Problem Solver',
    'Part Time Memer 😁',
  ];

  return (
    <section
      id="home"
      className="relative w-full h-screen flex items-center justify-center text-center overflow-hidden"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-headline font-bold mb-4">
          <span className="text-accent hover:animate-text-glitch inline-block">Hakkan</span>{' '}
          <span className="text-foreground">Parbej Shah</span>
        </h1>
        <div className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto mb-8 h-8">
          <TypingEffect texts={roles} />
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="#projects">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 transition-transform hover:scale-105 w-full sm:w-auto">
              View My Work
            </Button>
          </Link>
          <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-transform hover:scale-105 group w-full sm:w-auto">
            <a href="/Hakkan_Parbej_Shah_Resume.pdf" download>
                Download Resume <DownloadCloud className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </Button>
        </div>
        <div className="flex justify-center gap-6 mt-8">
            {SOCIAL_LINKS.map((social) => (
              <Link
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="text-muted-foreground transition-colors hover:text-accent"
              >
                <social.icon className="h-7 w-7" />
              </Link>
            ))}
          </div>
      </div>
    </section>
  );
}
