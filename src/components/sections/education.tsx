'use client';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { EDUCATION } from '@/lib/data';
import { GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const timelineVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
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

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line for desktop */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border/50"></div>
          
          {/* Vertical line for mobile */}
          <div className="md:hidden absolute left-4 top-4 h-full w-0.5 bg-border/50"></div>

          {EDUCATION.map((edu, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              animate={isVisible ? 'visible' : 'hidden'}
              variants={timelineVariants}
              className="mb-12 flex justify-center"
            >
              <div className="relative w-full md:w-auto md:max-w-none">
                <div className={cn(
                  "flex md:items-center w-full",
                  index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
                )}>

                  {/* Desktop Content Side */}
                  <div className="hidden md:flex md:w-[20rem] lg:w-[24rem]">
                     <Card className={cn(
                      "bg-card/50 backdrop-blur-sm border-border/50 w-full",
                       index % 2 === 0 ? "md:text-right" : "md:text-left"
                    )}>
                        <CardHeader>
                            <CardTitle className="font-headline text-lg">{edu.degree}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{edu.institution}</p>
                        </CardContent>
                    </Card>
                  </div>
                  
                   {/* Mobile Content Side */}
                   <div className="w-full md:hidden pl-12">
                     <Card className="bg-card/50 backdrop-blur-sm border-border/50 w-full">
                        <CardHeader>
                             <p className="font-semibold text-primary">{edu.duration}</p>
                            <CardTitle className="font-headline text-lg">{edu.degree}</CardTitle>
                             <p className="text-sm text-muted-foreground">{edu.score}</p>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{edu.institution}</p>
                        </CardContent>
                    </Card>
                  </div>

                  {/* Icon in the middle */}
                  <div className={cn(
                    "absolute left-4 top-4 md:left-1/2 md:top-1/2 -translate-y-1/2",
                    "md:-translate-x-1/2 bg-background border-2 border-primary rounded-full p-2"
                  )}>
                    <GraduationCap className="h-6 w-6 text-primary" />
                  </div>

                  {/* Desktop Date Side */}
                  <div className={cn(
                    "hidden md:block md:w-[20rem] lg:w-[24rem]",
                    index % 2 === 0 ? "md:pr-12" : "md:pl-12",
                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                  )}>
                    <p className="font-semibold text-primary">{edu.duration}</p>
                    <p className="text-muted-foreground">{edu.score}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
