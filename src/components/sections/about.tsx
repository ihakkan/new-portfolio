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
              I'm a B.Tech CSE student who loves building web applications that are not only creative but also scalable and secure. I have a solid understanding of Data Structures, Algorithms, and Object-Oriented Programming, and I enjoy working on both frontend and backend development using technologies like HTML, CSS, JavaScript, React.js, Next.js, Node.js, and Python.
              </p>
              <p>
              I've also worked with databases such as MongoDB and Redis, and I'm comfortable working in Agile environments where I take part in analysis, coding, testing, and deployment. My projects show my skills in AI/ML integration, UI/UX design, and performance optimization. I enjoy solving problems, leading teams when needed, and learning new technologies to create impactful user experiences.
              </p>
            </div>
             <Button asChild variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground group">
                <a href="/Hakkan_Parbej_Shah_Resume.pdf" download>
                  Download Resume <DownloadCloud className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </a>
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
