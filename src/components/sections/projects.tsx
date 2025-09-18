'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { PROJECTS } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { ExternalLink, Github, Eye } from 'lucide-react';
import { motion } from 'framer-motion';

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
};

type Project = typeof PROJECTS[0];

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <>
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
              <span className="text-accent glow-sm">02.</span> My Projects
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
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group h-full"
              >
                <Card
                  className="bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden transition-all duration-300 group-hover:border-accent/50 h-full flex flex-col relative"
                >
                  <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent/50 rounded-lg transition-all duration-300 pointer-events-none -z-10 group-hover:shadow-2xl group-hover:shadow-accent/20"></div>
                  <CardHeader className="p-0">
                    <div className="relative h-48 w-full overflow-hidden">
                      <Image
                        src={project.imageUrl}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        data-ai-hint={project.imageHint}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                       <div className="absolute top-4 right-4">
                        <Link href={project.demoUrl} target="_blank" rel="noopener noreferrer" aria-label="Live Demo">
                          <Badge variant="secondary" className="bg-accent/80 text-accent-foreground backdrop-blur-sm hover:bg-accent transition-colors">
                            <ExternalLink className="w-3 h-3 mr-1.5" />
                            Live
                          </Badge>
                        </Link>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 space-y-3 flex-grow">
                    <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
                    <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 flex flex-col items-start gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.slice(0, 4).map((tag) => (
                        <Badge key={tag} variant="secondary" className="bg-secondary/50 text-accent font-code text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                     <Button variant="outline" className="w-full border-accent/50 text-accent hover:bg-accent hover:text-accent-foreground" onClick={() => setSelectedProject(project)}>
                      <Eye className="mr-2 h-4 w-4" />
                      View Details
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="sm:max-w-[650px] bg-background/80 backdrop-blur-lg border-accent/30">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-headline text-accent glow-sm">{selectedProject.title}</DialogTitle>
                <DialogDescription className="text-muted-foreground pt-2">
                  {selectedProject.longDescription}
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <h3 className="font-semibold text-foreground mb-3">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-primary/20 text-primary-foreground font-code">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              <DialogFooter className="sm:justify-start gap-2">
                 <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
                    <Link href={selectedProject.demoUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4"/> View Live Demo
                    </Link>
                </Button>
                <Button asChild variant="secondary" className="text-foreground">
                    <Link href={selectedProject.repoUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4"/> Source Code
                    </Link>
                </Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
