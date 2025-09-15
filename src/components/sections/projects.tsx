'use client';

import { useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { PROJECTS } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
};

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <section id="projects" className="py-24 sm:py-32 bg-background/50">
      <div
        ref={ref}
        className={cn(
          'section-container transition-all duration-700 ease-in-out',
          isVisible ? 'opacity-100' : 'opacity-0'
        )}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-headline font-bold">
            <span className="text-accent glow-sm">03.</span> My Projects
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mt-4">
            A selection of projects where I've turned complex ideas into reality.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
             <motion.div
              key={index}
              custom={index}
              initial="hidden"
              animate={isVisible ? 'visible' : 'hidden'}
              variants={cardVariants}
            >
              <Card
                className="bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden group transition-all duration-300 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/10 hover:-translate-y-2 h-full flex flex-col"
              >
                <CardHeader className="p-0">
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={project.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>
                </CardHeader>
                <CardContent className="p-6 space-y-4 flex-grow">
                  <CardTitle className="font-headline text-xl flex justify-between items-start">
                    {project.title}
                    <Link href={project.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-5 h-5 text-muted-foreground transition-colors group-hover:text-accent" />
                    </Link>
                  </CardTitle>
                  <p className="text-muted-foreground text-sm">{project.description}</p>
                </CardContent>
                <CardFooter className="p-6 pt-0">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="bg-secondary/50 text-accent font-code">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
