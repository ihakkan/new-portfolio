'use client';
// @ts-nocheck
import { useState, useEffect } from 'react';
import { Mic, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import VoiceAssistantDialog from './voice-assistant-dialog';

export default function VoiceCommandButton() {
  const [open, setOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
     return (
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground"
              aria-label="Use voice command"
              disabled
            >
              <Mic className="w-5 h-5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>
            <p>Loading...</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger asChild>
            <DialogTrigger asChild>
               <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-accent hover:bg-accent/10 relative group"
                aria-label="Use voice command"
              >
                <Mic className="w-5 h-5 transition-transform group-hover:scale-110" />
                <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-accent animate-ping group-hover:animate-none"></span>
                 <span className="absolute top-0 right-0 block h-2.5 w-2.5 rounded-full bg-accent"></span>
              </Button>
            </DialogTrigger>
          </TooltipTrigger>
          <TooltipContent>
            <p>Ask a question</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <DialogContent className="sm:max-w-md bg-background/80 backdrop-blur-lg border-accent/30">
        <DialogHeader>
          <DialogTitle className="text-xl font-headline text-accent glow-sm flex items-center gap-3">
            <Bot className="w-6 h-6" /> Hakkan's Assistant
          </DialogTitle>
        </DialogHeader>
        {open && <VoiceAssistantDialog setOpen={setOpen} />}
      </DialogContent>
    </Dialog>
  );
}
