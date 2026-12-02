import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Send,
  Loader2,
  Sparkles,
  Crown,
  RotateCcw,
  Languages,
  BookOpen,
  Briefcase,
  Plane,
  Coffee,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { Button } from '../common/Button';
import { useAIVoiceBuddy } from '../../hooks/useAIVoiceBuddy';
import { useAuth } from '../../context/AuthContext';
import { AiAccessStatus } from '../../services/aiTrialService';

const PRACTICE_TOPICS = [
  { id: 'daily', title: 'Daily Life & Chit-Chat', icon: Coffee },
  { id: 'interview', title: 'Job Interview Practice', icon: Briefcase },
  { id: 'ielts', title: 'IELTS Speaking (Band 7+)', icon: BookOpen },
  { id: 'travel', title: 'Travel & Ordering Food', icon: Plane },
  { id: 'fluency', title: 'Pronunciation & Fluency', icon: Languages },
];

const QUICK_PROMPTS = [
  "Hi Emma, what are we talking about today?",
  "Could you give me an example sentence?",
  "How can I sound more natural in English?",
  "Ask me a practice question!",
  "What is your favourite hobby?",
];

interface AIOneOnOneModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenVipModal: () => void;
  status: AiAccessStatus;
  isAdmin?: boolean;
}

export const AIOneOnOneModal: React.FC<AIOneOnOneModalProps> = ({
  isOpen,
  onClose,
  onOpenVipModal,
  status,
  isAdmin = false,
}) => {
  const { user, isAdmin: authIsAdmin } = useAuth();
  const effectiveIsAdmin = isAdmin || authIsAdmin || status.isAdmin;
  const [selectedTopic, setSelectedTopic] = useState('Daily Life & Chit-Chat');
  const [typedMessage, setTypedMessage] = useState('');
  const chatScrollRef = useRef<HTMLDivElement>(null);

  const aiBuddy = useAIVoiceBuddy({
    roomTopic: selectedTopic,
    roomName: '1v1 AI Speaking Lounge',
    userName: user?.name || user?.username || 'Learner',
    userIdentifier: user?.username || user?.id || user?.email,
    isAdmin: effectiveIsAdmin,
    onRequireVip: onOpenVipModal,
  });

  // Automatically start Emma when opening modal if user has access
  useEffect(() => {
    if (isOpen) {
      if (status.hasAccess && !aiBuddy.isActive) {
        const greeting = `Hi ${user?.name || user?.username || 'there'}! Welcome to your 1-on-1 English speaking session. I'm Emma! Let's practice ${selectedTopic}. What would you like to share today?`;
        aiBuddy.startAiPartner(greeting, selectedTopic);
      }
    } else {
      if (aiBuddy.isActive) {
        aiBuddy.stopAiPartner();
      }
    }
  }, [isOpen]);

  // Scroll to bottom of chat when new messages arrive
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [aiBuddy.messages, aiBuddy.isThinking]);

  if (!isOpen) return null;

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;
    aiBuddy.sendToAI(typedMessage.trim());
    setTypedMessage('');
  };

  const handleTopicChange = (newTopic: string) => {
    setSelectedTopic(newTopic);
    aiBuddy.setTopic(newTopic);
    aiBuddy.sendToAI(`Let's switch our conversation topic to "${newTopic}". What questions do you have for me?`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-indigo-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Modal Top Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 border-b border-indigo-800/40 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 p-0.5 shadow-md shadow-indigo-500/20">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
                  alt="Emma"
                  className="w-full h-full rounded-[14px] object-cover"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-slate-900" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base text-white">
                  1v1 AI Speaking Lounge with Emma
                </h3>
                <span className="text-xs">🇬🇧</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-indigo-300">
                <span>Private 1-on-1 Practice</span>
                <span>•</span>
                {effectiveIsAdmin ? (
                  <span className="text-amber-300 font-extrabold flex items-center gap-1">
                    <Crown className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                    👑 Admin Lifetime VIP (100% Free)
                  </span>
                ) : status.isVip ? (
                  <span className="text-amber-400 font-bold flex items-center gap-1">
                    <Crown className="w-3 h-3 fill-amber-400" />
                    {status.tier?.toUpperCase()} VIP Supporter
                  </span>
                ) : (
                  <span className="text-emerald-400 font-medium">
                    🎁 3-Day Free Trial ({status.hoursRemaining || 72}h left)
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {!status.isVip && !effectiveIsAdmin && (
              <button
                type="button"
                onClick={onOpenVipModal}
                className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/30 hover:bg-amber-400/30 text-xs font-bold transition-all cursor-pointer"
              >
                <Crown className="w-3.5 h-3.5 fill-amber-400" />
                <span>VIP Supporter</span>
              </button>
            )}
            <button
              onClick={() => {
                aiBuddy.stopAiPartner();
                onClose();
              }}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              title="Close 1v1 Lounge"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* If Trial is Expired and No VIP (Never triggers for Admin) */}
        {status.isExpired && !effectiveIsAdmin ? (
          <div className="p-8 text-center space-y-5 my-auto">
            <div className="w-16 h-16 rounded-3xl bg-amber-500/20 text-amber-400 border border-amber-500/40 mx-auto flex items-center justify-center text-3xl shadow-xl">
              👑
            </div>
            <div className="max-w-md mx-auto space-y-2">
              <h2 className="text-xl font-extrabold text-white">
                3-Day Free Trial Finished
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                You've completed your 3-day free 1v1 trial with Emma! To keep speaking 1-on-1 anytime, become a VIP supporter:
              </p>
              <div className="grid grid-cols-3 gap-2.5 pt-3">
                <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 text-center">
                  <span className="text-lg">🥈</span>
                  <div className="font-extrabold text-xs text-white mt-1">Silver VIP</div>
                  <div className="text-[11px] text-slate-400">15 Days Access</div>
                </div>
                <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/40 text-center">
                  <span className="text-lg">🥇</span>
                  <div className="font-extrabold text-xs text-amber-300 mt-1">Gold VIP</div>
                  <div className="text-[11px] text-amber-200/80">1 Month (30 Days)</div>
                </div>
                <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/40 text-center">
                  <span className="text-lg">💎</span>
                  <div className="font-extrabold text-xs text-cyan-300 mt-1">Diamond VIP</div>
                  <div className="text-[11px] text-cyan-200/80">1 Full Year</div>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-center gap-3">
              <Button variant="outline" size="sm" onClick={onClose}>
                Browse Group Rooms
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={onOpenVipModal}
                className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 text-slate-950 font-black shadow-lg shadow-amber-500/25"
                leftIcon={<Crown className="w-4 h-4 fill-slate-950" />}
              >
                Become a VIP Supporter
              </Button>
            </div>
          </div>
        ) : (
          <>
            {/* Topic Selector Row */}
            <div className="px-5 py-2.5 bg-slate-950/60 border-b border-slate-800/80 flex items-center gap-2 overflow-x-auto scrollbar-none">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0">
                Topic:
              </span>
              {PRACTICE_TOPICS.map((item) => {
                const Icon = item.icon;
                const isSelected = selectedTopic === item.title;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleTopicChange(item.title)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold shrink-0 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700/60'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.title}</span>
                  </button>
                );
              })}
            </div>

            {/* 1v1 Interactive Visual Stage */}
            <div className="p-4 sm:p-5 grid grid-cols-2 gap-3 sm:gap-4 bg-gradient-to-b from-slate-900 to-slate-950/90 border-b border-slate-800">
              {/* Partner: Emma */}
              <div
                className={`relative rounded-2xl p-4 flex flex-col items-center justify-center text-center transition-all ${
                  aiBuddy.isAiSpeaking
                    ? 'bg-indigo-950/70 border-2 border-indigo-400 shadow-lg shadow-indigo-500/20'
                    : 'bg-slate-800/50 border border-slate-700/70'
                }`}
              >
                <div className="relative mb-2">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 shadow-md">
                    <img
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=160&auto=format&fit=crop&q=80"
                      alt="Emma"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  {aiBuddy.isAiSpeaking && (
                    <span className="absolute -inset-1.5 rounded-full border-2 border-emerald-400 animate-ping pointer-events-none" />
                  )}
                  <span className="absolute bottom-0 right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-slate-900" />
                </div>
                <div className="font-extrabold text-sm text-white flex items-center gap-1">
                  <span>Emma</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-indigo-600 text-white font-bold">
                    AI Tutor
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 mt-0.5">Native English Speaker</span>

                <div className="mt-2.5 min-h-[22px] flex items-center justify-center">
                  {aiBuddy.isAiSpeaking ? (
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      Speaking aloud...
                    </span>
                  ) : aiBuddy.isThinking ? (
                    <span className="text-xs text-amber-300 flex items-center gap-1.5">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      Thinking...
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">Listening to you</span>
                  )}
                </div>
              </div>

              {/* You (User) */}
              <div
                className={`relative rounded-2xl p-4 flex flex-col items-center justify-center text-center transition-all ${
                  aiBuddy.isListening
                    ? 'bg-emerald-950/40 border-2 border-emerald-400 shadow-lg shadow-emerald-500/20'
                    : 'bg-slate-800/50 border border-slate-700/70'
                }`}
              >
                <div className="relative mb-2">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-gradient-to-tr from-emerald-500 to-teal-500 shadow-md">
                    <img
                      src={user?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=160&auto=format&fit=crop&q=80'}
                      alt="You"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  {aiBuddy.isListening && (
                    <span className="absolute -inset-1.5 rounded-full border-2 border-emerald-400 animate-ping pointer-events-none" />
                  )}
                  <span className="absolute bottom-0 right-1 w-4 h-4 rounded-full bg-indigo-500 border-2 border-slate-900" />
                </div>
                <div className="font-extrabold text-sm text-white flex items-center gap-1">
                  <span>{user?.name || user?.username || 'You'}</span>
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-700 text-white font-bold">
                    Speaker
                  </span>
                </div>
                <span className="text-[11px] text-slate-400 mt-0.5">Learner</span>

                <div className="mt-2.5 min-h-[22px] flex items-center justify-center">
                  {aiBuddy.isListening ? (
                    <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5 animate-pulse">
                      <Mic className="w-3.5 h-3.5 text-emerald-400" />
                      Microphone active (Speak now)
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">Microphone idle</span>
                  )}
                </div>
              </div>
            </div>

            {/* Conversation Transcript Area */}
            <div
              ref={chatScrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[160px] max-h-[260px] bg-slate-950/40"
            >
              {aiBuddy.messages.length === 0 ? (
                <div className="text-center py-6 text-slate-500 text-xs">
                  Press the microphone button below or pick a prompt to start speaking!
                </div>
              ) : (
                aiBuddy.messages.map((msg) => {
                  const isAi = msg.sender === 'ai';
                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-2.5 ${isAi ? 'justify-start' : 'justify-end'}`}
                    >
                      {isAi && (
                        <div className="w-7 h-7 rounded-full bg-indigo-600 text-[10px] font-black text-white flex items-center justify-center shrink-0">
                          AI
                        </div>
                      )}
                      <div
                        className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                          isAi
                            ? 'bg-slate-800 text-slate-100 border border-slate-700/70 rounded-tl-xs'
                            : 'bg-indigo-600 text-white rounded-tr-xs'
                        }`}
                      >
                        <p>{msg.text}</p>
                        <span
                          className={`text-[9px] block text-right mt-1 ${
                            isAi ? 'text-slate-400' : 'text-indigo-200'
                          }`}
                        >
                          {msg.time}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}

              {/* Live interim user speech while microphone is active */}
              {aiBuddy.isListening && (
                <div className="flex gap-2.5 justify-end">
                  <div className="max-w-[80%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed bg-emerald-600/20 border border-emerald-500/40 text-emerald-200 animate-pulse rounded-tr-xs">
                    <span className="font-bold text-[10px] text-emerald-400 block uppercase tracking-wider">
                      🎤 Listening to your mic:
                    </span>
                    <p className="italic">{aiBuddy.userTranscript || "Speak now into your microphone..."}</p>
                  </div>
                </div>
              )}

              {aiBuddy.isThinking && (
                <div className="flex gap-2.5 items-center text-xs text-indigo-300">
                  <div className="w-7 h-7 rounded-full bg-indigo-600/50 flex items-center justify-center shrink-0">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <span>Emma is replying to what you said...</span>
                </div>
              )}
            </div>

            {/* Speech recognition error / warning notice if microphone fails */}
            {aiBuddy.speechError && (
              <div className="px-4 py-2 bg-amber-950/40 border-t border-amber-800/60 text-amber-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{aiBuddy.speechError}</span>
              </div>
            )}

            {/* Quick Prompts Chips */}
            <div className="px-4 py-2 bg-slate-900 border-t border-slate-800 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0">
                Ideas:
              </span>
              {QUICK_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => aiBuddy.sendToAI(prompt)}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 hover:text-white border border-slate-700 text-[11px] shrink-0 transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Bottom Controls Bar (Voice Mic + Input) */}
            <div className="p-3 sm:p-4 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center gap-3">
              {/* Mic Action Buttons */}
              <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-between sm:justify-start">
                <Button
                  size="md"
                  variant={aiBuddy.isListening ? 'danger' : 'primary'}
                  onClick={aiBuddy.isListening ? aiBuddy.stopListening : aiBuddy.startListening}
                  className={`flex-1 sm:flex-initial font-bold text-xs sm:text-sm ${
                    aiBuddy.isListening
                      ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                  leftIcon={aiBuddy.isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                >
                  {aiBuddy.isListening ? 'Stop Speaking' : '🎤 Speak into Mic'}
                </Button>

                {/* Voice Audio Speaker Toggle */}
                <button
                  type="button"
                  onClick={() => aiBuddy.setIsVoiceMuted(!aiBuddy.isVoiceMuted)}
                  className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
                    aiBuddy.isVoiceMuted
                      ? 'bg-slate-800 border-slate-700 text-slate-400'
                      : 'bg-indigo-600/20 border-indigo-500/40 text-indigo-300 hover:bg-indigo-600/30'
                  }`}
                  title={aiBuddy.isVoiceMuted ? 'Unmute Emma voice synthesis' : 'Mute Emma voice'}
                >
                  {aiBuddy.isVoiceMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                {/* Reset Conversation */}
                <button
                  type="button"
                  onClick={aiBuddy.clearConversation}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  title="Clear conversation history"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Text fallback input */}
              <form onSubmit={handleSendText} className="flex-1 w-full flex items-center gap-2">
                <input
                  type="text"
                  value={typedMessage}
                  onChange={(e) => setTypedMessage(e.target.value)}
                  placeholder="Or type what you want to say in English..."
                  className="flex-1 bg-slate-800 border border-slate-700 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500"
                />
                <button
                  type="submit"
                  disabled={!typedMessage.trim() || aiBuddy.isThinking}
                  className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white transition-all cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
