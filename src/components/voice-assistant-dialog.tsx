'use client';
// @ts-nocheck

import { useState, useRef, useEffect, useCallback } from 'react';
import { Mic, LoaderCircle, BrainCircuit, User, Send, MessageSquare, Voicemail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { voiceAssistant, VoiceAssistantInput, VoiceAssistantOutput } from '@/ai/flows/voice-command-navigation';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import AnimatedBotAvatar from './animated-bot-avatar';

type Status = 'idle' | 'listening' | 'processing' | 'speaking' | 'error';
type ChatMode = 'voice' | 'text';
type ConversationTurn = {
  speaker: 'user' | 'assistant';
  text: string;
};

const GREETING = "Hi! What do you want to know about Hakkan? Just ask me.";

export default function VoiceAssistantDialog() {
  const [status, setStatus] = useState<Status>('idle');
  const [conversation, setConversation] = useState<ConversationTurn[]>([]);
  const [textInput, setTextInput] = useState('');
  const [chatMode, setChatMode] = useState<ChatMode>('voice');
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();

  const stopSpeaking = useCallback(() => {
     if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (status === 'speaking') {
      setStatus('idle');
    }
  }, [status]);
  
  const handleModeChange = (isTextMode: boolean) => {
    const newMode = isTextMode ? 'text' : 'voice';
    setChatMode(newMode);
    stopSpeaking();
  };

  const speak = useCallback(async (text: string) => {
    if (!text || chatMode !== 'voice') {
      setStatus('idle');
      return;
    };
    try {
      setStatus('speaking');
      const ttsResult = await textToSpeech({ text });
      
      if (ttsResult.error) {
        toast({ title: 'Speech Error', description: ttsResult.error, variant: 'destructive' });
        setStatus('error');
        return;
      }

      if (ttsResult && ttsResult.audioDataUri && audioRef.current) {
        audioRef.current.src = ttsResult.audioDataUri;
        audioRef.current.play();
      } else {
         setStatus('idle');
      }
    } catch (error) {
      console.error('TTS error:', error);
      toast({ title: 'Speech Error', description: 'Could not play audio.', variant: 'destructive' });
      setStatus('error');
    }
  }, [toast, chatMode]);

  const handleAssistantResponse = useCallback(async (input: VoiceAssistantInput) => {
      setConversation((prev) => [...prev, { speaker: 'user', text: input.question }]);
      setStatus('processing');
      try {
        const result: VoiceAssistantOutput = await voiceAssistant(input);
        const { answer, targetSection } = result;

        setConversation(prev => [...prev, { speaker: 'assistant', text: answer }]);

        if (targetSection) {
          const element = document.getElementById(targetSection);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }
        
        await speak(answer);

      } catch (error) {
        console.error('Assistant error:', error);
        const errorMsg = 'Could not process your command.';
        setConversation(prev => [...prev, { speaker: 'assistant', text: errorMsg }]);
        toast({ title: 'Error', description: errorMsg, variant: 'destructive' });
        await speak(errorMsg);
      }
  }, [speak, toast]);
  
  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim() || status !== 'idle') return;
    handleAssistantResponse({ question: textInput });
    setTextInput('');
  };

  useEffect(() => {
    const greetUser = async () => {
        setConversation([{ speaker: 'assistant', text: GREETING }]);
        await speak(GREETING);
    };
    greetUser();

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
    if (chatMode !== 'voice') return;
    
    if (!recognitionRef.current) {
      toast({ title: 'Not Supported', description: 'Voice recognition is not supported in your browser.', variant: 'destructive' });
      return;
    }

    if (status === 'listening') {
      recognitionRef.current.stop();
      setStatus('idle');
    } else if (status === 'speaking' && audioRef.current) {
      stopSpeaking();
    } else if (status === 'idle' || status === 'error') {
      recognitionRef.current.start();
      setStatus('listening');
    }
  };

  const getMicIcon = () => {
    switch (status) {
      case 'listening':
        return <Mic className="w-6 h-6 text-destructive animate-pulse" />;
      case 'processing':
        return <LoaderCircle className="w-6 h-6 animate-spin" />;
       case 'speaking':
        return <Voicemail className="w-6 h-6 text-accent" />;
      default:
        return <Mic className="w-6 h-6" />;
    }
  };

  const lastAssistantMessage = conversation.filter(t => t.speaker === 'assistant').pop()?.text || GREETING;

  return (
    <div className="flex flex-col h-[60vh] max-h-[500px]">
      <div className="flex items-center justify-center gap-4 pb-4 border-b border-border/50">
          <Label htmlFor="chat-mode" className={cn('flex items-center gap-2 cursor-pointer', chatMode === 'voice' ? 'text-accent' : 'text-muted-foreground')}>
              <Voicemail className="w-5 h-5"/> Voice
          </Label>
          <Switch
            id="chat-mode"
            checked={chatMode === 'text'}
            onCheckedChange={handleModeChange}
            aria-label="Toggle chat mode"
          />
          <Label htmlFor="chat-mode" className={cn('flex items-center gap-2 cursor-pointer', chatMode === 'text' ? 'text-accent' : 'text-muted-foreground')}>
              <MessageSquare className="w-5 h-5"/> Text
          </Label>
      </div>

      <div className="flex-grow flex flex-col justify-between py-4">
        {chatMode === 'voice' ? (
          <div className="flex flex-col items-center justify-center flex-grow text-center">
            <AnimatedBotAvatar status={status} />
            <p className="mt-4 text-muted-foreground max-w-sm h-10">
              {status === 'processing' ? 'Thinking...' : lastAssistantMessage}
            </p>
          </div>
        ) : (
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
               {status === 'processing' && (
                 <div className="flex items-start gap-3 justify-start">
                    <Avatar className="w-8 h-8 border-2 border-accent">
                        <AvatarFallback className="bg-accent/20">
                            <BrainCircuit className="w-5 h-5 text-accent"/>
                        </AvatarFallback>
                    </Avatar>
                    <div className="max-w-[80%] rounded-xl px-4 py-2.5 text-sm bg-secondary text-secondary-foreground">
                        <LoaderCircle className="w-5 h-5 animate-spin"/>
                    </div>
                </div>
              )}
            </div>
          </ScrollArea>
        )}
        
        <div className="pt-4 border-t border-border/50">
          <form onSubmit={handleTextSubmit} className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={toggleListening}
                className="w-10 h-10 rounded-full bg-secondary hover:bg-accent/20 text-muted-foreground hover:text-accent disabled:opacity-50 flex-shrink-0"
                disabled={status === 'processing' || chatMode === 'text'}
                aria-label={chatMode === 'voice' ? 'Use microphone' : 'Microphone disabled in text mode'}
              >
                {getMicIcon()}
              </Button>
              <Input 
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder={chatMode === 'voice' ? "Or type your message..." : "Type your message..."}
                  className="flex-grow bg-secondary focus-visible:ring-accent"
                  disabled={status !== 'idle' && status !== 'error'}
              />
              <Button 
                  type="submit" 
                  size="icon"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 flex-shrink-0"
                  disabled={(status !== 'idle' && status !== 'error') || !textInput.trim()}
                  aria-label="Send message"
              >
                  <Send className="w-5 h-5"/>
              </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
