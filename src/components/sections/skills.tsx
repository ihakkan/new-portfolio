'use client';
import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { SKILL_CATEGORIES } from '@/lib/data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';

const categoryVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      ease: 'easeOut',
    },
  }),
};

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);
  const [openItem, setOpenItem] = useState('item-0');

  return (
    <section id="skills" className="py-24 sm:py-32">
      <div
        ref={ref}
        className={cn(
          'section-container transition-opacity duration-700 ease-in-out',
          isVisible ? 'opacity-100' : 'opacity-0'
        )}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-headline font-bold">
            <span className="text-accent glow-sm">03.</span> Skills Matrix
          </h2>
          <p className="max-w-2xl mx-auto text-muted-foreground mt-4">
            A breakdown of my technical and professional abilities.
          </p>
        </div>

        <Accordion
          type="single"
          className="w-full max-w-4xl mx-auto"
          value={openItem}
          onValueChange={setOpenItem}
        >
          {SKILL_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.title}
              custom={index}
              initial="hidden"
              animate={isVisible ? 'visible' : 'hidden'}
              variants={categoryVariants}
            >
              <AccordionItem value={`item-${index}`} className="border-b-border/50">
                <AccordionTrigger
                  onMouseEnter={() => setOpenItem(`item-${index}`)}
                  className="text-lg font-headline text-foreground hover:no-underline hover:text-accent transition-colors py-6"
                >
                  <div className="flex items-center gap-4">
                    <category.icon className="w-6 h-6 text-accent" />
                    {category.title}
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-wrap gap-3 p-4">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill.name}
                        variant="outline"
                        className="flex items-center gap-2 text-base font-code border-primary/50 text-primary-foreground bg-primary/20 px-4 py-2"
                      >
                        <skill.icon className="h-4 w-4" />
                        {skill.name}
                      </Badge>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
