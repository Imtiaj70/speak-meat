import { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';
import { buildApiUrl } from '../services/apiClient';
import { getAiAccessStatus, markAiTrialStarted, AiAccessStatus } from '../services/aiTrialService';

export interface DialogueMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  time: string;
}

interface UseAIVoiceBuddyOptions {
  roomTopic?: string;
  roomName?: string;
  userName?: string;
  userIdentifier?: string | null;
  isAdmin?: boolean;
  onRequireVip?: () => void;
}

export function useAIVoiceBuddy({
  roomTopic = 'Daily Life & English Conversation',
  roomName,
  userName = 'Learner',
  userIdentifier,
  isAdmin = false,
  onRequireVip,
}: UseAIVoiceBuddyOptions = {}) {
  const [isActive, setIsActive] = useState(false);
  const [isAiSpeaking, setIsAiSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isVoiceMuted, setIsVoiceMuted] = useState(false);
  const [topic, setTopic] = useState<string>(roomTopic);
  const [aiTranscript, setAiTranscript] = useState<string>('');
  const [userTranscript, setUserTranscript] = useState<string>('');
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [messages, setMessages] = useState<DialogueMessage[]>([]);
  const [status, setStatus] = useState<AiAccessStatus>(() =>
    getAiAccessStatus(userIdentifier, isAdmin)
  );

  const recognitionRef = useRef<any>(null);
  const synthesisRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Refresh status on VIP events or mount
  useEffect(() => {
    const updateStatus = () => {
      setStatus(getAiAccessStatus(userIdentifier, isAdmin));
    };
    window.addEventListener('vip_updated', updateStatus);
    return () => window.removeEventListener('vip_updated', updateStatus);
  }, [userIdentifier, isAdmin]);

  // Voice synthesis helper
  const speakText = useCallback(
    (text: string) => {
      if (!('speechSynthesis' in window) || isVoiceMuted) {
        setAiTranscript(text);
        return;
      }

      try {
        window.speechSynthesis.cancel();
        setAiTranscript(text);
        setIsAiSpeaking(true);

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-US';
        utterance.rate = 1.0;
        utterance.pitch = 1.05;

        // Pick a natural English voice if available
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice =
          voices.find(
            (v) =>
              v.lang.startsWith('en') &&
              (v.name.includes('Samantha') ||
                v.name.includes('Google US English') ||
                v.name.includes('Natural') ||
                v.name.includes('Zira') ||
                v.name.includes('Karen'))
          ) || voices.find((v) => v.lang.startsWith('en'));

        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }

        utterance.onend = () => {
          setIsAiSpeaking(false);
        };

        utterance.onerror = () => {
          setIsAiSpeaking(false);
        };

        synthesisRef.current = utterance;
        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.warn('Speech synthesis error:', e);
        setIsAiSpeaking(false);
      }
    },
    [isVoiceMuted]
  );

  // Send message to backend Gemini API
  const sendToAI = useCallback(
    async (text: string) => {
      const cleanText = text?.trim();
      if (!cleanText) return;

      const currentStatus = getAiAccessStatus(userIdentifier, isAdmin);
      if (!currentStatus.hasAccess) {
        setIsActive(false);
        onRequireVip?.();
        return;
      }

      setSpeechError(null);
      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const userMsg: DialogueMessage = {
        id: `user-${Date.now()}`,
        sender: 'user',
        text: cleanText,
        time: now,
      };

      setMessages((prev) => [...prev, userMsg]);
      setUserTranscript('');
      setIsThinking(true);

      try {
        const res = await axios.post(buildApiUrl('/ai/chat'), {
          message: cleanText,
          topic,
          roomName,
          history: [...messages, userMsg],
        });

        const reply = res.data?.reply || "I heard you! That's a great thought. What else would you like to discuss?";
        setIsThinking(false);

        const aiMsg: DialogueMessage = {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: reply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, aiMsg]);
        speakText(reply);
      } catch (err: any) {
        console.warn('AI chat request fallback:', err);
        setIsThinking(false);
        const fallback = `I heard you say: "${cleanText}". Practicing regularly makes such a big difference! What else do you enjoy doing?`;
        const aiMsg: DialogueMessage = {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: fallback,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages((prev) => [...prev, aiMsg]);
        speakText(fallback);
      }
    },
    [topic, roomName, userIdentifier, isAdmin, messages, onRequireVip, speakText]
  );

  // Initialize Speech Recognition
  const startListening = useCallback(() => {
    setSpeechError(null);

    // Stop TTS if speaking so mic doesn't catch Emma's own voice
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsAiSpeaking(false);
    }

    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechError('Speech recognition is not supported in this browser. Please use the text input below.');
      return;
    }

    try {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {}
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setUserTranscript('');
      };

      recognition.onresult = (event: any) => {
        let interim = '';
        let final = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const res = event.results[i];
          if (res.isFinal) {
            final += res[0]?.transcript || '';
          } else {
            interim += res[0]?.transcript || '';
          }
        }

        if (interim) {
          setUserTranscript(interim);
        }

        if (final.trim()) {
          setUserTranscript(final.trim());
          sendToAI(final.trim());
        }
      };

      recognition.onerror = (event: any) => {
        console.warn('Speech recognition error event:', event?.error);
        setIsListening(false);
        if (event?.error === 'not-allowed') {
          setSpeechError('Microphone access was denied. Please allow microphone permission in your browser or type below.');
        } else if (event?.error === 'no-speech') {
          setSpeechError('No speech was detected. Please speak closer to your microphone or click speak again.');
        } else if (event?.error !== 'aborted') {
          setSpeechError(`Microphone notice: ${event?.error || 'Could not recognize voice'}. You can also type your message!`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err: any) {
      console.warn('Speech recognition start failed:', err);
      setIsListening(false);
      setSpeechError('Could not start microphone. Please check permissions or type below.');
    }
  }, [sendToAI]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
      setIsListening(false);
    }
  }, []);

  // Toggle or start AI Voice Partner
  const startAiPartner = useCallback(
    (customGreeting?: string, initialTopic?: string) => {
      const currentStatus = getAiAccessStatus(userIdentifier, isAdmin);
      if (!currentStatus.hasAccess) {
        onRequireVip?.();
        return;
      }

      if (initialTopic) {
        setTopic(initialTopic);
      }

      // Mark trial as activated on first usage
      markAiTrialStarted();
      setStatus(getAiAccessStatus(userIdentifier, isAdmin));

      setIsActive(true);

      // Initial greeting
      const greeting =
        customGreeting ||
        `Hi ${userName}! Welcome to your 1-on-1 English speaking session. I'm Emma! What would you like to talk about today?`;

      const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setMessages([
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: greeting,
          time: now,
        },
      ]);

      speakText(greeting);
    },
    [userIdentifier, userName, isAdmin, onRequireVip, speakText]
  );

  const stopAiPartner = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {}
    }
    setIsActive(false);
    setIsAiSpeaking(false);
    setIsListening(false);
    setIsThinking(false);
  }, []);

  const clearConversation = useCallback(() => {
    setMessages([]);
    setAiTranscript('');
    setUserTranscript('');
    setSpeechError(null);
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {}
      }
    };
  }, []);

  return {
    isActive,
    isAiSpeaking,
    isListening,
    isThinking,
    isVoiceMuted,
    setIsVoiceMuted,
    topic,
    setTopic,
    aiTranscript,
    userTranscript,
    speechError,
    messages,
    status,
    startAiPartner,
    stopAiPartner,
    startListening,
    stopListening,
    sendToAI,
    speakText,
    clearConversation,
  };
}
