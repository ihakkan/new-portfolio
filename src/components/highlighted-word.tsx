'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useOnScreen } from '@/hooks/use-on-screen';
import { useRef } from 'react';

interface HighlightedWordProps {
  children: React.ReactNode;
  className?: string;
}

export function HighlightedWord({ children, className }: HighlightedWordProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isVisible = useOnScreen(ref, '-100px');

  const variants = {
    hidden: { scale: 1, opacity: 1 },
    visible: {
      scale: [1, 1.5, 1.2, 2.5],
      opacity: [1, 0.8, 1, 0],
      zIndex: [0, 10, 10, 0],
      transition: {
        duration: 1.5,
        ease: "easeInOut",
        times: [0, 0.2, 0.4, 1],
        delay: 0.5,
      },
    },
  };

  return (
    <span className="relative inline-block">
      <motion.span
        ref={ref}
        className={cn(
          'absolute inset-0 font-bold',
          className
        )}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
        variants={variants}
        style={{ willChange: 'transform, opacity' }}
      >
        {children}
      </motion.span>
      <span className="font-bold text-inherit">{children}</span>
    </span>
  );
}
