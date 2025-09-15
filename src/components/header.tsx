'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { NAV_LINKS } from '@/lib/data';
import { cn } from '@/lib/utils';
import VoiceCommandButton from './voice-command';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      
      const sections = NAV_LINKS.map(link => document.querySelector(link.href));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      let currentSection = '';
      for (const section of sections) {
        if (section && section.offsetTop <= scrollPosition && section.offsetTop + section.clientHeight > scrollPosition) {
          currentSection = section.id;
          break;
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Set initial state
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'py-2 bg-background/80 backdrop-blur-lg border-b border-border/50' : 'py-6'
      )}
    >
      <div className="section-container flex justify-between items-center">
        <Link href="/" className="font-headline text-2xl text-accent glow-sm transition-transform hover:scale-105">
          H/OS
        </Link>
        <nav className="hidden md:flex items-center gap-1 bg-secondary/50 border border-border p-1 rounded-full">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={cn(
                'px-4 py-1.5 rounded-full text-sm font-medium transition-colors',
                activeSection === link.href.substring(1)
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <VoiceCommandButton />
          <Link
            href="#contact"
            className="hidden sm:inline-block bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium transition-transform hover:scale-105 hover:bg-primary/90"
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </header>
  );
}
