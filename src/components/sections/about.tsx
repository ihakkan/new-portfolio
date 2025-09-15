'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { DownloadCloud } from 'lucide-react';

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <section id="about" className="py-24 sm:py-32">
      <div
        ref={ref}
        className={cn(
          'section-container transition-all duration-700 ease-in-out',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        )}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-3xl sm:text-4xl font-headline font-bold">
              <span className="text-accent glow-sm">01.</span> About Me
            </h2>
            <div className="text-muted-foreground space-y-4 text-base md:text-lg">
              <p>
                Hello! I'm Hakkan, a full-stack developer and UI/UX enthusiast with a passion for building things that live on the internet. My journey into code began with a fascination for how digital experiences are crafted, which quickly evolved into a mission to create intuitive, beautiful, and futuristic interfaces.
              </p>
              <p>
                I thrive at the intersection of design and development, translating complex problems into elegant solutions. Whether it's architecting a scalable backend or designing a pixel-perfect front-end, I'm driven by the challenge of creating software that is not only functional but also a joy to use.
              </p>
            </div>
             <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground group">
                Download Resume <DownloadCloud className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </Button>
          </div>
          <div className="relative h-64 w-64 lg:h-80 lg:w-80 mx-auto">
             <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl"></div>
             <Image
                src="https://picsum.photos/seed/42/400/400"
                alt="Hakkan Parbej Shah"
                width={400}
                height={400}
                data-ai-hint="portrait man"
                className="rounded-full object-cover border-4 border-accent/50 p-1 relative z-10"
             />
          </div>
        </div>
      </div>
    </section>
  );
}
