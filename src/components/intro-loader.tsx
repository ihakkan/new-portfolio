'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

const lines = [
  'Initializing Hakkan v2025...',
  'Loading core modules...',
  'Compiling skills matrix...',
  'Syncing project archives...',
  'Establishing secure connection...',
  'Access granted. Welcome, User.',
];

const TypingLine = ({
  text,
  onComplete,
}: {
  text: string;
  onComplete: () => void;
}) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i + 1));
      i++;
      if (i >= text.length) {
        clearInterval(interval);
        setTimeout(onComplete, 200);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [text, onComplete]);

  return (
    <p className="font-code text-green-400">
      <span className="text-accent glow-sm">{'>'}</span> {displayedText}
      <span className="animate-ping">_</span>
    </p>
  );
};

export default function IntroLoader({ onComplete }: { onComplete: () => void }) {
  const [currentLine, setCurrentLine] = useState(0);
  const [exiting, setExiting] = useState(false);

  const handleLineComplete = () => {
    if (currentLine < lines.length - 1) {
      setCurrentLine(currentLine + 1);
    } else {
      setTimeout(() => {
        setExiting(true);
        setTimeout(onComplete, 500);
      }, 500);
    }
  };

  return (
    <div
      className={cn(
        'fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-500',
        exiting ? 'opacity-0' : 'opacity-100'
      )}
    >
      <div className="w-full max-w-lg p-4 space-y-2">
        {lines.slice(0, currentLine).map((line, index) => (
          <p key={index} className="font-code text-green-400">
            <span className="text-accent glow-sm">{'>'}</span> {line}
          </p>
        ))}
        {currentLine < lines.length && (
            <TypingLine text={lines[currentLine]} onComplete={handleLineComplete} />
        )}
      </div>
    </div>
  );
}
