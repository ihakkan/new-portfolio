'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useOnScreen } from '@/hooks/use-on-screen';
import { cn } from '@/lib/utils';
import { LANGUAGES } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { motion } from 'framer-motion';
import { HighlightedWord } from '@/components/highlighted-word';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
    },
  },
};

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isVisible = useOnScreen(ref);

  return (
    <section id="about" className="py-24 sm:py-32">
      <motion.div
        ref={ref}
        className="section-container"
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
        variants={containerVariants}
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <motion.div variants={itemVariants} className="relative h-64 w-64 lg:h-80 lg:w-80 mx-auto lg:mx-0">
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
          </motion.div>
          <div className="lg:col-span-2 space-y-6">
            <motion.h2 variants={itemVariants} className="text-3xl sm:text-4xl font-headline font-bold">
              <span className="text-accent glow-sm">01.</span> About Me
            </motion.h2>
            <motion.div variants={itemVariants} className="text-muted-foreground space-y-4 text-base md:text-lg">
              <p>
                Hello there! I'm a digital craftsman and{' '}
                <HighlightedWord className="text-primary">
                  full-stack developer
                </HighlightedWord>{' '}
                on a quest to build things for the web that feel like magic. My journey into code wasn't just a career choice; it was the answer to a lifelong curiosity about how the digital world works. Now, I channel that passion into building beautiful, scalable, and seriously secure applications.
              </p>
            </motion.div>
             <motion.div variants={itemVariants} className="text-muted-foreground space-y-4 text-base md:text-lg">
              <p>
                From conjuring powerful backends with Node.js and Python to painting pixel-perfect frontends with{' '}
                <HighlightedWord className="text-primary">React</HighlightedWord> and{' '}
                <HighlightedWord className="text-accent">
                  Next.js
                </HighlightedWord>
                , my happy place is in turning chaotic problems into clean, elegant code. I speak the languages of data structures, algorithms, and databases, but my real specialty is translating human ideas into intuitive, impactful digital experiences. I'm currently leveling up my skills by diving headfirst into the world of{' '}
                <HighlightedWord className="text-chart-2">
                  AI
                </HighlightedWord>
                , using tools like Gemini to build the intelligent web of tomorrow.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="font-headline text-xl text-foreground">Languages I Speak</h3>
              <div className="flex flex-wrap gap-4">
                {LANGUAGES.map((lang) => (
                  <Badge key={lang.name} variant="secondary" className="flex items-center gap-2 text-base bg-secondary/50 text-accent font-code px-4 py-2">
                     <lang.icon className="h-4 w-4" />
                     {lang.name}
                  </Badge>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
