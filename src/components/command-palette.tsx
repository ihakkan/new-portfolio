'use client';

import { useState, useEffect, useCallback } from 'react';
import { Search, Hash } from 'lucide-react';
import {
  Dialog,
  DialogContent,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { NAV_LINKS } from '@/lib/data';

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || e.key === '/') {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const handleSelect = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setOpen(false);
  };
  
  const filteredLinks = NAV_LINKS.filter(link => 
    link.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="p-0 overflow-hidden border-accent/50 bg-background/80 backdrop-blur-md top-1/4">
        <div className="flex items-center px-4 border-b">
          <Search className="w-5 h-5 mr-2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search..."
            className="text-base border-0 shadow-none h-14 bg-transparent focus-visible:ring-0"
          />
        </div>
        <div className="p-2">
            {filteredLinks.length > 0 ? (
                <ul className="space-y-1">
                    {filteredLinks.map(link => (
                        <li key={link.href}>
                            <button
                                onClick={() => handleSelect(link.href)}
                                className="flex items-center w-full p-3 text-left rounded-md hover:bg-accent hover:text-accent-foreground focus:outline-none focus:bg-accent focus:text-accent-foreground"
                            >
                                <Hash className="w-4 h-4 mr-3 text-muted-foreground" />
                                <span>{link.name}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            ) : (
                <p className="p-4 text-center text-muted-foreground">No results found.</p>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
