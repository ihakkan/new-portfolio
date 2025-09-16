'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { DownloadCloud } from 'lucide-react';
import { LANGUAGES } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';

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
                Hello there! I'm a digital craftsman and full-stack developer on a quest to build things for the web that feel like magic. My journey into code wasn't just a career choice; it was the answer to a lifelong curiosity about how the digital world works. Now, I channel that passion into building beautiful, scalable, and seriously secure applications.
              </p>
              <p>
                From conjuring powerful backends with Node.js and Python to painting pixel-perfect frontends with React and Next.js, my happy place is in turning chaotic problems into clean, elegant code. I speak the languages of data structures, algorithms, and databases, but my real specialty is translating human ideas into intuitive, impactful digital experiences. I'm currently leveling up my skills by diving headfirst into the world of AI, using tools like Gemini to build the intelligent web of tomorrow.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-headline text-xl text-foreground">Languages I Speak</h3>
              <div className="flex flex-wrap gap-4">
                {LANGUAGES.map((lang) => (
                  <Badge key={lang.name} variant="secondary" className="flex items-center gap-2 text-base bg-secondary/50 text-accent font-code px-4 py-2">
                     <lang.icon className="h-4 w-4" />
                     {lang.name}
                  </Badge>
                ))}
              </div>
            </div>
             <Button asChild variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground group !mt-8">
                <a href="/Hakkan_Parbej_Shah_Resume.pdf" download>
                  Download Resume <DownloadCloud className="ml-2 h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                </a>
            </Button>
          </div>
          <div className="relative h-64 w-64 lg:h-80 lg:w-80 mx-auto">
            <motion.div
              className="absolute inset-0 bg-primary/20 rounded-full blur-2xl"
              animate={{
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            ></motion.div>
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-accent/50"
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            ></motion.div>
             <Image
                src="https://picsum.photos/seed/42/400/400"
                alt="Hakkan Parbej Shah"
                width={400}
                height={400}
                data-ai-hint="portrait man"
                className="rounded-full object-cover border-4 border-accent/80 p-1 relative z-10"
             />
          </div>
        </div>
      </div>
    </section>
  );
}
