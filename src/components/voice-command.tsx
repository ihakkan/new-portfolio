'use client';
// @ts-nocheck
import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { voiceNavigation } from '@/ai/flows/voice-command-navigation';

type Status = 'idle' | 'listening' | 'processing' | 'error';

export default function VoiceCommandButton() {
  const [status, setStatus] = useState<Status>('idle');
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = async (event) => {
        const command = event.results[0][0].transcript;
        console.log('Voice command received:', command);
        setStatus('processing');
        try {
          const result = await voiceNavigation({ voiceCommand: command });
          const sectionId = result.targetSection;
          if (sectionId) {
            const element = document.getElementById(sectionId);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' });
              toast({
                title: 'Navigating',
                description: `Moving to ${sectionId} section.`,
              });
            } else {
              throw new Error(`Section "${sectionId}" not found.`);
            }
          } else if(command) {
             toast({
                title: 'Command not recognized',
                description: 'Please try a command like "show me projects".',
                variant: 'destructive',
              });
          }
        } catch (error) {
          console.error('Navigation error:', error);
          setStatus('error');
          toast({
            title: 'Error',
            description: 'Could not process your command.',
            variant: 'destructive',
          });
        }
        setStatus('idle');
      };

      recognition.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'no-speech' || event.error === 'audio-capture') {
             toast({ title: 'No speech detected', description: 'Please try again.', variant: 'destructive' });
        } else {
            toast({ title: 'Recognition Error', description: 'Something went wrong.', variant: 'destructive' });
        }
        setStatus('error');
      };
      
      recognition.onend = () => {
        if (status === 'listening') {
          setStatus('idle');
        }
      };

      recognitionRef.current = recognition;
    }
  }, [toast, status]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      toast({ title: 'Not Supported', description: 'Voice recognition is not supported in your browser.', variant: 'destructive' });
      return;
    }

    if (status === 'listening') {
      recognitionRef.current.stop();
      setStatus('idle');
    } else {
      recognitionRef.current.start();
      setStatus('listening');
    }
  };

  const getIcon = () => {
    switch (status) {
      case 'listening':
        return <Mic className="w-5 h-5 animate-pulse text-destructive" />;
      case 'processing':
        return <LoaderCircle className="w-5 h-5 animate-spin" />;
      case 'error':
        return <MicOff className="w-5 h-5" />;
      default:
        return <Mic className="w-5 h-5" />;
    }
  };

  return (
    <TooltipProvider>
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleListening}
                    className="text-muted-foreground hover:text-accent hover:bg-accent/10"
                    aria-label="Use voice command"
                    disabled={status === 'processing'}
                >
                    {getIcon()}
                </Button>
            </TooltipTrigger>
            <TooltipContent>
                <p>{status === 'listening' ? 'Listening...' : 'Use voice command'}</p>
            </TooltipContent>
        </Tooltip>
    </TooltipProvider>
  );
}

// Dummy components for Tooltip since they are part of shadcn
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
