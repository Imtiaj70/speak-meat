import React, { useState } from 'react';
import {
  Sparkles,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  X,
  Crown,
  Send,
  Loader2,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  MessageSquare,
} from 'lucide-react';
import { Button } from '../common/Button';
import { AiAccessStatus } from '../../services/aiTrialService';

interface AIVoicePartnerBannerProps {
  isActive: boolean;
  isAiSpeaking: boolean;
  isListening: boolean;
  isThinking: boolean;
  aiTranscript: string;
  userTranscript: string;
  status: AiAccessStatus;
  participantCount: number;
  onStart: () => void;
  onStop: () => void;
  onStartListening: () => void;
  onStopListening: () => void;
  onSendMessage: (text: string) => void;
  onOpenVipModal: () => void;
}

export const AIVoicePartnerBanner: React.FC<AIVoicePartnerBannerProps> = ({
  isActive,
  isAiSpeaking,
  isListening,
  isThinking,
  aiTranscript,
  userTranscript,
  status,
  participantCount,
  onStart,
  onStop,
  onStartListening,
  onStopListening,
  onSendMessage,
  onOpenVipModal,
}) => {
  const [inputText, setInputText] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  // 1. If trial has expired and AI is not active: show Upgrade prompt
  if (status.isExpired && !isActive) {
    return (
      <div className="rounded-2xl border border-amber-400/60 dark:border-amber-500/50 bg-gradient-to-r from-amber-50/90 via-amber-100/40 to-yellow-50/80 dark:from-slate-900/90 dark:via-amber-950/30 dark:to-slate-900/90 p-4 sm:p-5 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0 text-xl">
            👑
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm text-slate-900 dark:text-white">
                AI Voice Partner: 3-Day Free Trial Completed
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/30 text-amber-800 dark:text-amber-300 border border-amber-400/50">
                VIP Required
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              When no one is in a room, you can continue speaking 1-on-1 with Emma by becoming a VIP supporter: <strong>Silver (15 Days)</strong>, <strong>Gold (1 Month)</strong>, or <strong>Diamond (1 Year)</strong>!
            </p>
          </div>
        </div>

        <Button
          variant="primary"
          size="sm"
          onClick={onOpenVipModal}
          className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-black shadow-md shadow-amber-500/20 shrink-0"
          leftIcon={<Crown className="w-4 h-4 fill-slate-950" />}
        >
          Upgrade to VIP Supporter
        </Button>
      </div>
    );
  }

  // 2. If AI Partner is NOT active yet and user is alone in the room (or clicks to practice):
  if (!isActive) {
    return (
      <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-gradient-to-r from-indigo-50/90 via-purple-50/70 to-indigo-50/90 dark:from-indigo-950/40 dark:via-purple-950/30 dark:to-indigo-950/40 p-4 sm:p-5 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="relative shrink-0">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white font-black flex items-center justify-center text-lg shadow-md shadow-indigo-600/30">
              🎙️
            </div>
            <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white">
                {participantCount <= 1
                  ? "Alone in this room? Practice speaking with Emma (AI Voice Partner)"
                  : "Practice English Spoken Dialogue with AI Voice Partner"}
              </h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                <Sparkles className="w-3 h-3 text-amber-500" />
                <span>{status.isVip ? `${status.tier?.toUpperCase()} VIP Active` : `🎁 3-Day Free Trial`}</span>
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
              Emma speaks natural English aloud, listens to your microphone, and chats with you so you never have to wait alone to practice speaking!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
          <Button
            variant="primary"
            size="md"
            onClick={onStart}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold shadow-lg shadow-indigo-600/25"
            leftIcon={<Mic className="w-4 h-4" />}
          >
            Start AI Voice Practice
          </Button>
          {!status.isVip && (
            <button
              type="button"
              onClick={onOpenVipModal}
              className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline px-2 py-1 flex items-center gap-1 cursor-pointer"
            >
              <Crown className="w-3.5 h-3.5" />
              <span>VIP Plans</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // 3. When AI Voice Partner IS ACTIVE:
  return (
    <div className="rounded-2xl border-2 border-indigo-500/60 dark:border-indigo-500/50 bg-gradient-to-b from-slate-900 via-indigo-950/70 to-slate-900 text-white p-4 sm:p-5 shadow-2xl space-y-4">
      {/* Top Status Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-indigo-800/60">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 p-0.5 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
                alt="Emma - AI Speaking Partner"
                className="w-full h-full rounded-full object-cover"
              />
            </div>
            {isAiSpeaking && (
              <span className="absolute -inset-1 rounded-full border-2 border-emerald-400 animate-ping pointer-events-none" />
            )}
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-slate-900 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-extrabold text-base text-white">Emma</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                AI Voice Partner
              </span>
              <span className="text-xs">🇬🇧</span>
              {status.isVip ? (
                <span className="inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40">
                  <Crown className="w-3 h-3 fill-amber-300" />
                  <span>{status.tier?.toUpperCase()} VIP ({status.daysRemaining}d)</span>
                </span>
              ) : (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  {status.message}
                </span>
              )}
            </div>
            <p className="text-xs text-indigo-200/80">
              {isAiSpeaking
                ? '🔊 Emma is speaking aloud...'
                : isThinking
                ? '✨ Emma is thinking of a response...'
                : isListening
                ? '🎙️ Listening to your voice... Speak now!'
                : 'Ready for your reply. Tap mic or type below!'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={onStop}
            className="text-slate-300 border-slate-700 hover:bg-slate-800 text-xs py-1.5"
            leftIcon={<X className="w-3.5 h-3.5" />}
          >
            End AI Session
          </Button>
        </div>
      </div>

      {/* Transcript / Spoken Dialogue Box */}
      <div className="p-3.5 rounded-xl bg-slate-950/80 border border-indigo-900/50 space-y-2">
        <div className="text-xs text-indigo-300/90 font-semibold flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <MessageSquare className="w-3.5 h-3.5 text-indigo-400" />
            <span>Emma:</span>
          </span>
          {isAiSpeaking && (
            <div className="flex items-center gap-1 text-emerald-400 font-mono text-[10px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Speaking audio</span>
            </div>
          )}
        </div>
        <p className="text-sm font-medium text-white leading-relaxed italic">
          "{aiTranscript || "Hello! I'm ready to practice speaking English with you. What would you like to discuss today?"}"
        </p>
        {userTranscript && (
          <div className="pt-2 border-t border-slate-800 text-xs text-slate-300 flex items-start gap-1.5">
            <span className="font-semibold text-slate-400">You said:</span>
            <span>"{userTranscript}"</span>
          </div>
        )}
      </div>

      {/* Speech & Text Controls */}
      <div className="flex flex-col sm:flex-row items-center gap-2.5">
        {/* Voice Microphone Toggle */}
        <button
          type="button"
          onClick={isListening ? onStopListening : onStartListening}
          className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer w-full sm:w-auto shadow-md ${
            isListening
              ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse shadow-rose-600/30'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30 active:scale-95'
          }`}
        >
          {isListening ? (
            <>
              <MicOff className="w-4 h-4" />
              <span>Stop Listening</span>
            </>
          ) : (
            <>
              <Mic className="w-4 h-4" />
              <span>Tap to Speak Voice</span>
            </>
          )}
        </button>

        {/* Quick Text Input for users in quiet environments */}
        <form onSubmit={handleSend} className="flex-1 w-full flex items-center gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isThinking}
            placeholder="Or type an English reply here..."
            className="flex-1 bg-slate-950/70 border border-slate-700/80 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            type="submit"
            disabled={isThinking || !inputText.trim()}
            className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white cursor-pointer shadow-md"
            title="Send reply"
          >
            {isThinking ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </form>
      </div>
    </div>
  );
};
