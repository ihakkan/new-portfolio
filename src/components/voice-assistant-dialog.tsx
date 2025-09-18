'use client';
// @ts-nocheck

import { useState, useRef, useEffect, useCallback } from 'react';
import { Mic, LoaderCircle, BrainCircuit, User, Send, MessageSquare, Voicemail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { voiceAssistant } from '@/ai/flows/voice-command-navigation';
import type { VoiceAssistantInput, VoiceAssistantOutput } from '@/ai/types/voice-assistant';
import { textToSpeech } from '@/ai/flows/text-to-speech';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import AnimatedBotAvatar from './animated-bot-avatar';
import { AnimatePresence, motion } from 'framer-motion';

type Status = 'idle' | 'listening' | 'processing' | 'speaking' | 'error';
type ChatMode = 'voice' | 'text';
type ConversationTurn = {
  speaker: 'user' | 'assistant';
  text: string;
};

const GREETING = "Hi! What do you want to know about Hakkan? Just ask me.";

const splitIntoSentences = (text) => {
    if (!text) return [];
    // Split by sentences, keeping the delimiter.
    return text.match(/[^.!?]+[.!?]*/g) || [text];
};

const SUGGESTED_QUESTIONS = [
  "What are Hakkan's main skills?",
  "Tell me about his projects.",
  "What is his educational background?",
  "How can I contact him?",
];

export default function VoiceAssistantDialog({ setOpen }) {
  const [status, setStatus] = useState<Status>('idle');
  const [conversation, setConversation] = useState<ConversationTurn[]>([]);
  const [textInput, setTextInput] = useState('');
  const [chatMode, setChatMode] = useState<ChatMode>('voice');
  const [currentSpokenText, setCurrentSpokenText] = useState('');
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const savedConversation = localStorage.getItem('hakkanOS-conversation');
      if (savedConversation && JSON.parse(savedConversation).length > 0) {
        setConversation(JSON.parse(savedConversation));
        setCurrentSpokenText(GREETING);
      } else {
        const initialConversation = [{ speaker: 'assistant', text: GREETING }];
        setConversation(initialConversation);
        setCurrentSpokenText(GREETING);
      }
    } catch (error) {
      console.error('Failed to load conversation from localStorage', error);
      const initialConversation = [{ speaker: 'assistant', text: GREETING }];
      setConversation(initialConversation);
      setCurrentSpokenText(GREETING);
    }
  }, []);

  useEffect(() => {
    if (conversation.length > 0) {
      localStorage.setItem('hakkanOS-conversation', JSON.stringify(conversation));
    }
  }, [conversation]);


  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('div[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  };

  useEffect(() => {
    if (chatMode === 'text') {
      scrollToBottom();
    }
  }, [conversation, status, chatMode]);

  const stopSpeaking = useCallback(() => {
     if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (status === 'speaking') {
      setStatus('idle');
      setCurrentSpokenText('');
    }
  }, [status]);
  
  const handleModeChange = (isTextMode: boolean) => {
    const newMode = isTextMode ? 'text' : 'voice';
    if (chatMode !== newMode) {
        setChatMode(newMode);
        stopSpeaking();
        if (newMode === 'voice') {
          setCurrentSpokenText(conversation[conversation.length - 1]?.text || GREETING);
        }
    }
  };

  const speak = useCallback(async (text: string, onEnd?: () => void) => {
    setCurrentSpokenText(status === 'processing' ? 'Thinking...' : text);
    if (!text || chatMode !== 'voice') {
      setStatus('idle');
      if (onEnd) onEnd();
      return;
    };
    try {
      setStatus('speaking');
      const ttsResult = await textToSpeech({ text });
      
      if (ttsResult.error) {
        toast({ title: 'Speech Error', description: ttsResult.error, variant: 'destructive' });
        setStatus('error');
        setCurrentSpokenText(ttsResult.error);
        if (onEnd) onEnd();
        return;
      }

      if (ttsResult && ttsResult.audioDataUri && audioRef.current) {
        if (onEnd) {
          const onAudioEnd = () => {
            onEnd();
            audioRef.current?.removeEventListener('ended', onAudioEnd);
          };
          audioRef.current.addEventListener('ended', onAudioEnd);
        }
        audioRef.current.src = ttsResult.audioDataUri;
        audioRef.current.play();
      } else {
         setStatus('idle');
         setCurrentSpokenText('');
         if (onEnd) onEnd();
      }
    } catch (error) {
      console.error('TTS error:', error);
      const errorMsg = 'Could not play audio.';
      toast({ title: 'Speech Error', description: errorMsg, variant: 'destructive' });
      setStatus('error');
      setCurrentSpokenText(errorMsg);
      if (onEnd) onEnd();
    }
  }, [toast, chatMode, status]);

  const handleAssistantResponse = useCallback(async (input: VoiceAssistantInput) => {
      if (status === 'processing' || !input.question.trim()) {
        setStatus('idle');
        return; 
      }
      
      setConversation((prev) => [...prev, { speaker: 'user', text: input.question }]);
      setStatus('processing');
      setCurrentSpokenText('Thinking...');
      try {
        const result: VoiceAssistantOutput = await voiceAssistant(input);
        const { answer, targetSection } = result;

        setConversation(prev => [...prev, { speaker: 'assistant', text: answer }]);

        const onSpeakingEnd = () => {
            if (targetSection) {
              const element = document.getElementById(targetSection);
              if (element) {
                setTimeout(() => {
                  element.scrollIntoView({ behavior: 'smooth' });
                  setOpen(false);
                }, 100);
              }
            }
        };

        await speak(answer, onSpeakingEnd);

      } catch (error) {
        console.error('Assistant error:', error);
        const errorMsg = 'Could not process your command.';
        setConversation(prev => [...prev, { speaker: 'assistant', text: errorMsg }]);
        toast({ title: 'Error', description: errorMsg, variant: 'destructive' });
        await speak(errorMsg);
      }
  }, [speak, toast, setOpen, status]);
  
  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim() || (status !== 'idle' && status !== 'error')) return;
    handleAssistantResponse({ question: textInput });
    setTextInput('');
  };

  useEffect(() => {
    const isFirstTime = !localStorage.getItem('hakkanOS-conversation');
    if (isFirstTime) {
      speak(GREETING);
    } else {
      setCurrentSpokenText(GREETING);
    }
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'en-US';
      recognition.interimResults = false;

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          handleAssistantResponse({ question: transcript });
        }
      };

      recognition.onerror = (event) => {
        if (event.error === 'no-speech') {
          // User didn't speak, just return to idle
        } else if (event.error !== 'aborted') {
          console.error('Speech recognition error:', event.error);
          toast({ title: 'Recognition Error', description: 'Could not hear you. Please try again.', variant: 'destructive' });
          setStatus('error');
        }
        // In any error case, transition back to idle
        setStatus('idle');
      };
      
      recognition.onend = () => {
        // Recognition ends, so we should be idle unless we're already processing.
        if (status === 'listening') {
            setStatus('idle');
        }
      };

      recognitionRef.current = recognition;
    }
    
    const audio = new Audio();
    audio.onended = () => {
        setStatus('idle');
        setCurrentSpokenText('');
    };
    audioRef.current = audio;

    return () => {
      recognitionRef.current?.abort();
      if(audioRef.current) {
        audioRef.current.pause();
      }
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
    } else if (status === 'speaking') {
      stopSpeaking();
      setTimeout(() => {
        recognitionRef.current?.start();
        setStatus('listening');
      }, 150); // Small delay to prevent immediate re-trigger
    } else if (status === 'idle' || status === 'error') {
      recognitionRef.current.start();
      setStatus('listening');
    }
  };
  
  const SpokenTextDisplay = ({ text, status }) => {
    const [sentences, setSentences] = useState([]);
    const [currentSentenceIndex, setCurrentSentenceIndex] = useState(0);

    useEffect(() => {
        if (status === 'speaking' && text) {
            const split = splitIntoSentences(text);
            setSentences(split);
            setCurrentSentenceIndex(0);
        }
    }, [text, status]);

    useEffect(() => {
        if (status === 'speaking' && sentences.length > 0 && currentSentenceIndex < sentences.length -1) {
            // Estimate duration based on text length. Adjust multiplier as needed.
            const duration = sentences[currentSentenceIndex].length * 60;
            const timer = setTimeout(() => {
                setCurrentSentenceIndex(i => i + 1);
            }, duration);
            return () => clearTimeout(timer);
        }
    }, [currentSentenceIndex, sentences, status]);

    const displayedText = status === 'speaking'
        ? sentences[currentSentenceIndex]
        : text;

    return (
        <div className="mt-4 text-muted-foreground max-w-sm text-center min-h-[4rem] flex flex-col items-center justify-center px-4">
            <AnimatePresence mode="wait">
                <motion.p
                    key={status === 'speaking' ? currentSentenceIndex : text}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                >
                    {displayedText}
                </motion.p>
            </AnimatePresence>
            {status === 'idle' && (
                 <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    className="text-xs text-accent glow-sm mt-2 font-code"
                >
                    Tap the robot to speak
                </motion.p>
            )}
        </div>
    );
};

  const isChatEmpty = conversation.length <= 1;

  return (
    <div className="flex flex-col h-[70vh] sm:h-[60vh] max-h-[600px] sm:max-h-[500px]">
      <div className="flex items-center justify-center gap-4 pb-4 border-b border-border/50">
          <Label htmlFor="chat-mode" className={cn('flex items-center gap-2 cursor-pointer text-sm sm:text-base', chatMode === 'voice' ? 'text-accent' : 'text-muted-foreground')}>
              <Voicemail className="w-5 h-5"/> Voice
          </Label>
          <Switch
            id="chat-mode"
            checked={chatMode === 'text'}
            onCheckedChange={handleModeChange}
            aria-label="Toggle chat mode"
          />
          <Label htmlFor="chat-mode" className={cn('flex items-center gap-2 cursor-pointer text-sm sm:text-base', chatMode === 'text' ? 'text-accent' : 'text-muted-foreground')}>
              <MessageSquare className="w-5 h-5"/> Text
          </Label>
      </div>

      <div className="flex-grow flex flex-col py-4 min-h-0">
        {chatMode === 'voice' ? (
          <div className="flex flex-col items-center justify-center flex-grow text-center">
            <div 
              onClick={toggleListening}
              className="cursor-pointer"
              role="button"
              aria-label="Activate voice assistant"
            >
              <AnimatedBotAvatar status={status} />
            </div>
             <SpokenTextDisplay
                text={status === 'processing' ? 'Thinking...' : currentSpokenText}
                status={status}
            />
          </div>
        ) : (
          <>
            <ScrollArea className="flex-grow p-4 -mx-4 h-0" ref={scrollAreaRef}>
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
            {isChatEmpty && (
              <div className="pt-4 px-2">
                <p className="text-xs text-muted-foreground mb-2 text-center">Or try a suggestion:</p>
                <div className="grid grid-cols-2 gap-2">
                  {SUGGESTED_QUESTIONS.map(q => (
                    <Button 
                      key={q}
                      variant="outline"
                      size="sm"
                      className="text-xs h-auto py-1.5 text-accent border-accent/30 hover:bg-accent/10 hover:text-accent"
                      onClick={() => handleAssistantResponse({ question: q })}
                      disabled={status !== 'idle'}
                    >
                      {q}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
        
        {chatMode === 'text' && (
          <div className="mt-auto pt-4 border-t border-border/50">
            <form onSubmit={handleTextSubmit} className="flex items-center gap-2">
                <Input 
                    value={textInput}
                    onChange={(e) => setTextInput(e.target.value)}
                    placeholder="Type your message..."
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
        )}
      </div>
    </div>
  );
}
