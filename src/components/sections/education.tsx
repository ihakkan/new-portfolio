'use client';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { EDUCATION } from '@/lib/data';
import { GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const timelineVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.8,
      ease: 'easeOut',
    },
  }),
};

export default function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <section id="education" className="py-24 sm:py-32 bg-background/50">
      <div
        ref={ref}
        className={cn(
          'section-container transition-opacity duration-700 ease-in-out',
          isVisible ? 'opacity-100' : 'opacity-0'
        )}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-headline font-bold">
            <span className="text-accent glow-sm">02.</span> Education
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mt-4">
            My academic journey and qualifications.
          </p>
        </div>

        <div className="relative max-w-2xl mx-auto">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border/50"></div>
          {EDUCATION.map((edu, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              animate={isVisible ? 'visible' : 'hidden'}
              variants={timelineVariants}
              className="mb-12 flex items-center w-full"
            >
              <div className="w-1/2 pr-8 text-right">
                <p className="font-semibold text-primary">{edu.duration}</p>
                <p className="text-muted-foreground">{edu.score}</p>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 bg-background border-2 border-primary rounded-full p-2">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <div className="w-1/2 pl-8">
                <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                    <CardHeader>
                        <CardTitle className="font-headline text-lg">{edu.degree}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{edu.institution}</p>
                    </CardContent>
                </Card>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
