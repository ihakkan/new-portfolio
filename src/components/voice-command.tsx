'use client';
// @ts-nocheck
import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, LoaderCircle, Volume2, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { voiceAssistant } from '@/ai/flows/voice-command-navigation';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type Status = 'idle' | 'listening' | 'processing' | 'speaking' | 'error';

export default function VoiceCommandButton() {
  const [status, setStatus] = useState<Status>('idle');
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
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
        if (!command.trim()) {
            setStatus('idle');
            return;
        }
        setStatus('processing');
        try {
          // Get response from the assistant
          const result = await voiceAssistant({ question: command });
          const { answer, targetSection } = result;

          if (targetSection) {
            const element = document.getElementById(targetSection);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' });
              toast({
                title: 'Navigating',
                description: `Moving to ${targetSection} section.`,
              });
            }
             setStatus('idle');
          } else if (answer) {
             // Convert text to speech
            const ttsResult = await textToSpeech({ text: answer });
            if (ttsResult && ttsResult.audioDataUri) {
              if (audioRef.current) {
                audioRef.current.src = ttsResult.audioDataUri;
                audioRef.current.play();
                setStatus('speaking');
              }
            } else {
                 throw new Error('Text-to-speech conversion failed.');
            }
          } else {
             toast({
                title: 'Command not recognized',
                description: 'Sorry, I didn\'t understand that. Please try again.',
                variant: 'destructive',
              });
              setStatus('idle');
          }
        } catch (error) {
          console.error('Assistant error:', error);
          setStatus('error');
          toast({
            title: 'Error',
            description: 'Could not process your command.',
            variant: 'destructive',
          });
        }
      };

      recognition.onerror = (event) => {
        if (event.error !== 'aborted') {
            console.error('Speech recognition error:', event.error);
            if (event.error === 'no-speech' || event.error === 'audio-capture') {
                toast({ title: 'No speech detected', description: 'Please try again.', variant: 'destructive' });
            } else {
                toast({ title: 'Recognition Error', description: 'Something went wrong.', variant: 'destructive' });
            }
            setStatus('error');
        }
      };
      
      recognition.onend = () => {
        if (status === 'listening') {
          setStatus('idle');
        }
      };

      recognitionRef.current = recognition;
    }
    
    // Setup Audio element
    const audio = new Audio();
    audio.onended = () => setStatus('idle');
    audioRef.current = audio;

    return () => {
        if (recognitionRef.current) {
            recognitionRef.current.abort();
        }
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current = null;
        }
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
    } else if (status === 'speaking' && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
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
      case 'speaking':
        return <Volume2 className="w-5 h-5 text-accent" />;
      case 'error':
        return <MicOff className="w-5 h-5" />;
      default:
        return <Mic className="w-5 h-5" />;
    }
  };
  
    const getTooltipText = () => {
    switch (status) {
      case 'listening':
        return 'Listening...';
      case 'processing':
        return 'Thinking...';
      case 'speaking':
        return 'Speaking... Click to stop.';
      case 'error':
        return 'Error! Try again.';
      default:
        return 'Ask a question';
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
                    className="text-muted-foreground hover:text-accent hover:bg-accent/10 relative"
                    aria-label="Use voice command"
                    disabled={status === 'processing'}
                >
                    {getIcon()}
                    {status === 'speaking' && (
                        <X className="w-3 h-3 absolute bottom-0 right-0 text-muted-foreground" />
                    )}
                </Button>
            </TooltipTrigger>
            <TooltipContent>
                <p>{getTooltipText()}</p>
            </TooltipContent>
        </Tooltip>
    </TooltipProvider>
  );
}
