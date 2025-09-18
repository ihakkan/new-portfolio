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
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

type Project = typeof PROJECTS[0];

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    }
  },
};

const ProjectCard = ({ project, onViewDetails, custom }: { project: Project, onViewDetails: (project: Project) => void; custom: number; }) => {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    ["12deg", "-12deg"]
  );
  const rotateY = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    ["-12deg", "12deg"]
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;

    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const mouseX = e.clientX - left;
    const mouseY = e.clientY - top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const isVisible = useOnScreen(ref);

  return (
    <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
            rotateY,
            rotateX,
            transformStyle: "preserve-3d",
        }}
        className="relative h-full"
        custom={custom}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        variants={cardVariants}
    >
      <Card
        className="bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden transition-all duration-300 h-full flex flex-col relative w-full"
        style={{
            transform: "translateZ(75px)",
            transformStyle: "preserve-3d",
        }}
      >
        <div className="absolute inset-0 border-2 border-transparent group-hover:border-accent/50 rounded-lg transition-all duration-300 pointer-events-none -z-10 group-hover:shadow-2xl group-hover:shadow-accent/20"></div>
        <CardHeader className="p-0">
          <div className="relative h-48 w-full overflow-hidden" style={{ transform: "translateZ(50px)" }}>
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
        <CardContent className="p-6 space-y-3 flex-grow" style={{ transform: "translateZ(50px)" }}>
          <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
          <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
        </CardContent>
        <CardFooter className="p-6 pt-0 flex flex-col items-start gap-4" style={{ transform: "translateZ(50px)" }}>
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 4).map((tag) => (
              <Badge key={tag} variant="secondary" className="bg-secondary/50 text-accent font-code text-xs">
                {tag}
              </Badge>
            ))}
          </div>
            <Button variant="outline" className="w-full border-accent/50 text-accent hover:bg-accent hover:text-accent-foreground" onClick={() => onViewDetails(project)}>
            <Eye className="mr-2 h-4 w-4" />
            View Details
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
};


export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <>
      <section id="projects" className="py-24 sm:py-32 bg-background/50">
        <motion.div
          ref={ref}
          className={'section-container'}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          variants={containerVariants}
        >
          <motion.div variants={cardVariants} className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-headline font-bold">
              <span className="text-accent glow-sm">02.</span> My Projects
            </h2>
            <p className="max-w-2xl mx-auto text-muted-foreground mt-4">
              A selection of projects where I've turned complex ideas into reality.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: "1000px"}}>
            {PROJECTS.map((project, index) => (
                <ProjectCard key={index} project={project} onViewDetails={setSelectedProject} custom={index} />
            ))}
          </div>
        </motion.div>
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
