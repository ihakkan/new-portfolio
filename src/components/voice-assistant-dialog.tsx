'use client';
// @ts-nocheck

import { useState, useRef, useEffect, useCallback } from 'react';
import { Mic, LoaderCircle, BrainCircuit, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { voiceAssistant, VoiceAssistantInput, VoiceAssistantOutput } from '@/ai/flows/voice-command-navigation';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';

type Status = 'idle' | 'listening' | 'processing' | 'speaking' | 'error';
type ConversationTurn = {
  speaker: 'user' | 'assistant';
  text: string;
};

const GREETING = "Hi! What do you want to know about Hakkan? Just ask me.";

export default function VoiceAssistantDialog() {
  const [status, setStatus] = useState<Status>('idle');
  const [conversation, setConversation] = useState<ConversationTurn[]>([]);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  const speak = useCallback(async (text: string) => {
    if (!text) return;
    try {
      setStatus('speaking');
      const ttsResult = await textToSpeech({ text });
      if (ttsResult && ttsResult.audioDataUri && audioRef.current) {
        audioRef.current.src = ttsResult.audioDataUri;
        audioRef.current.play();
      } else {
        throw new Error('Text-to-speech conversion failed.');
      }
    } catch (error) {
      console.error('TTS error:', error);
      toast({ title: 'Speech Error', description: 'Could not play audio.', variant: 'destructive' });
      setStatus('idle');
    }
  }, [toast]);

  const handleAssistantResponse = useCallback(async (input: VoiceAssistantInput) => {
      setConversation((prev) => [...prev, { speaker: 'user', text: input.question }]);
      setStatus('processing');
      try {
        const result: VoiceAssistantOutput = await voiceAssistant(input);
        const { answer, targetSection } = result;

        if (targetSection) {
          const element = document.getElementById(targetSection);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
          setConversation(prev => [...prev, { speaker: 'assistant', text: answer }]);
          setStatus('idle');
        } else if (answer) {
          setConversation(prev => [...prev, { speaker: 'assistant', text: answer }]);
          await speak(answer);
        } else {
            const fallback = "Sorry, I didn't understand that. Please try again.";
            setConversation(prev => [...prev, { speaker: 'assistant', text: fallback }]);
            await speak(fallback);
        }
      } catch (error) {
        console.error('Assistant error:', error);
        setStatus('error');
        const errorMsg = 'Could not process your command.';
        setConversation(prev => [...prev, { speaker: 'assistant', text: errorMsg }]);
        toast({ title: 'Error', description: errorMsg, variant: 'destructive' });
      }
  }, [speak, toast]);

  useEffect(() => {
    // Greet the user when the component mounts
    const greetUser = async () => {
        setConversation([{ speaker: 'assistant', text: GREETING }]);
        await speak(GREETING);
    };
    greetUser();

    // Setup Speech Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'en-US';
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        const command = event.results[0][0].transcript;
        if (command.trim()) {
            handleAssistantResponse({ question: command });
        } else {
            setStatus('idle');
        }
      };

      recognition.onerror = (event) => {
        if (event.error !== 'aborted') {
          console.error('Speech recognition error:', event.error);
          toast({ title: 'Recognition Error', description: 'Could not hear you. Please try again.', variant: 'destructive' });
          setStatus('error');
        }
      };
      
      recognition.onend = () => {
        if (status === 'listening') setStatus('idle');
      };

      recognitionRef.current = recognition;
    }
    
    // Setup Audio element
    const audio = new Audio();
    audio.onended = () => setStatus('idle');
    audioRef.current = audio;

    return () => {
      recognitionRef.current?.abort();
      audioRef.current?.pause();
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
    } else if (status === 'idle' || status === 'error') {
      recognitionRef.current.start();
      setStatus('listening');
    }
  };

  const getMicIcon = () => {
    switch (status) {
      case 'listening':
        return <Mic className="w-8 h-8 text-destructive animate-pulse" />;
      case 'processing':
        return <LoaderCircle className="w-8 h-8 animate-spin" />;
      default:
        return <Mic className="w-8 h-8" />;
    }
  };

  return (
    <div className="flex flex-col h-[60vh] max-h-[500px]">
      <ScrollArea className="flex-grow p-4 -mx-4">
        <div className="space-y-6">
          {conversation.map((turn, index) => (
            <div
              key={index}
              className={cn(
                'flex items-start gap-3',
                turn.speaker === 'user' ? 'justify-end' : 'justify-start'
              )}
            >
              {turn.speaker === 'assistant' && (
                <Avatar className="w-8 h-8 border-2 border-accent">
                    <AvatarFallback className="bg-accent/20">
                        <BrainCircuit className="w-5 h-5 text-accent"/>
                    </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-[80%] rounded-xl px-4 py-2.5 text-sm',
                  turn.speaker === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-secondary-foreground'
                )}
              >
                <p>{turn.text}</p>
              </div>
               {turn.speaker === 'user' && (
                <Avatar className="w-8 h-8 border-2 border-primary">
                    <AvatarFallback className="bg-primary/20">
                        <User className="w-5 h-5 text-primary"/>
                    </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="flex justify-center items-center pt-4 border-t border-border/50">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleListening}
          className="w-16 h-16 rounded-full bg-secondary hover:bg-accent/20 text-muted-foreground hover:text-accent disabled:opacity-50"
          disabled={status === 'processing' || status === 'speaking'}
        >
          {getMicIcon()}
        </Button>
      </div>
    </div>
  );
}
