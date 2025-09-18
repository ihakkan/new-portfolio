'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { NAV_LINKS } from '@/lib/data';
import { cn } from '@/lib/utils';
import VoiceCommandButton from './voice-command';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
  SheetHeader,
} from "@/components/ui/sheet"

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      
      const sections = NAV_LINKS.map(link => document.querySelector(link.href));
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      let currentSection = '';
      for (const section of sections) {
        if (section && section.offsetTop <= scrollPosition && section.offsetTop + section.clientHeight > scrollPosition) {
          currentSection = `#${section.id}`;
          break;
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  }

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-200',
        scrolled ? 'py-2 bg-background/80 backdrop-blur-lg border-b border-border/50' : 'py-6'
      )}
    >
      <div className="section-container flex justify-between items-center">
        <Link href="/" className="font-logo text-2xl tracking-widest text-accent glow-sm transition-transform hover:scale-105">
          Hakkan
        </Link>
        <nav className="hidden md:flex items-center gap-1 bg-secondary/50 border border-border p-1 rounded-full">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={cn(
                'px-4 py-1.5 rounded-full text-sm font-medium transition-colors duration-200',
                activeSection === link.href
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <VoiceCommandButton />
          <Link
            href="/Hakkan_Parbej_Shah_Resume.pdf"
            download
            className="hidden sm:inline-block bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-medium transition-transform hover:scale-105 hover:bg-primary/90"
          >
            Download Resume
          </Link>
           <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden text-muted-foreground">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background/90 backdrop-blur-lg border-l-border/50 w-[250px] sm:w-[300px]">
               <SheetHeader>
                  <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
               </SheetHeader>
               <nav className="flex flex-col items-center justify-center h-full gap-8">
                {NAV_LINKS.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className={cn(
                        'text-2xl font-headline transition-colors',
                        activeSection === link.href
                          ? 'text-accent glow-sm'
                          : 'text-muted-foreground hover:text-accent'
                      )}
                    >
                      {link.name}
                    </Link>
                   </SheetClose>
                ))}
                 <SheetClose asChild>
                    <Link
                      href="#contact"
                      onClick={(e) => handleLinkClick(e, '#contact')}
                      className="mt-8 bg-primary text-primary-foreground px-6 py-3 rounded-md text-lg font-medium transition-transform hover:scale-105 hover:bg-primary/90"
                    >
                      Get In Touch
                    </Link>
                  </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
