'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { CERTIFICATIONS } from '@/lib/data';
import { Award, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const listItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
};

export default function Certifications() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <section id="certifications" className="py-24 sm:py-32">
      <div
        ref={ref}
        className={cn(
          'section-container transition-opacity duration-700 ease-in-out',
          isVisible ? 'opacity-100' : 'opacity-0'
        )}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-headline font-bold">
            <span className="text-accent glow-sm">05.</span> Certifications
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mt-4">
            A showcase of my verified skills and achievements.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {CERTIFICATIONS.map((cert, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              animate={isVisible ? 'visible' : 'hidden'}
              variants={listItemVariants}
              className="flex items-center gap-4 p-4 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50 hover:border-accent/50 transition-colors"
            >
              <Award className="h-8 w-8 text-accent flex-shrink-0" />
              <p className="font-medium text-foreground flex-grow">{cert}</p>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
            <Button asChild variant="link" className="text-accent text-lg">
                <a href="https://drive.google.com/drive/folders/1YqcvjkGrCq1YBtoQ-JSrLucJFESs_4RF" target="_blank" rel="noopener noreferrer">
                    View All Certificates <ExternalLink className="ml-2 h-5 w-5" />
                </a>
            </Button>
        </div>
      </div>
    </section>
  );
}
