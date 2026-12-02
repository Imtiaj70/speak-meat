import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  Send,
  Smile,
  Crown,
  Sparkles,
  Users,
} from 'lucide-react';
import { RoomChatMessage } from '../../hooks/useRoomSocket';
import { useAuth } from '../../context/AuthContext';
import { isUserVip } from '../../config/vipStore';

interface RoomChatPanelProps {
  roomId: string;
  messages: RoomChatMessage[];
  isParticipant: boolean;
  isClosed: boolean;
  hostId?: string;
  onSendMessage: (text: string) => void;
  onJoinRoom?: () => void;
}

const QUICK_EMOJIS = ['👋', '👍', '👏', '❤️', '☕', '🔥', '🇬🇧', '✨'];

export const RoomChatPanel: React.FC<RoomChatPanelProps> = ({
  roomId,
  messages,
  isParticipant,
  isClosed,
  hostId,
  onSendMessage,
  onJoinRoom,
}) => {
  const { user } = useAuth();
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || !isParticipant || isClosed) return;
    onSendMessage(inputText.trim());
    setInputText('');
  };

  const handleQuickEmoji = (emoji: string) => {
    if (!isParticipant || isClosed) return;
    onSendMessage(emoji);
  };

  const formatTime = (isoString?: string) => {
    if (!isoString) return '';
    try {
      const d = new Date(isoString);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return '';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col h-[520px] overflow-hidden transition-colors">
      {/* Chat Header */}
      <div className="p-3.5 sm:p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-900/80 backdrop-blur-xs">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                Live Room Chat
              </h3>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <span className="text-[10px] text-slate-400 dark:text-slate-500">
              Instant messages with all speakers & listeners
            </span>
          </div>
        </div>

        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
          {messages.length} msg{messages.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* Messages Stream */}
      <div className="flex-1 overflow-y-auto p-3.5 space-y-3 scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-700">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400 space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-500 dark:text-indigo-400 flex items-center justify-center text-xl">
              💬
            </div>
            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
              No messages in this room yet
            </p>
            <p className="text-[11px] text-slate-400 max-w-[200px]">
              Say hello or write what you want to share with everyone!
            </p>
          </div>
        ) : (
          messages.map((msg) => {
            const isCurrentUser =
              user && (msg.userId === user.id || msg.userId === user.firebaseUid || msg.username === user.username);
            const isHost = hostId && (msg.userId === hostId);
            const isVip = isUserVip(msg.username || msg.userId);

            return (
              <div
                key={msg.id}
                className={`flex gap-2.5 items-start ${isCurrentUser ? 'flex-row-reverse' : ''}`}
              >
                {/* User Avatar */}
                <div className="relative shrink-0">
                  <div className="w-7 h-7 rounded-full overflow-hidden bg-gradient-to-tr from-indigo-500 to-purple-600 border border-slate-200 dark:border-slate-700">
                    <img
                      src={
                        msg.avatar ||
                        `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(msg.username)}`
                      }
                      alt={msg.username}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {isHost && (
                    <span className="absolute -top-1 -right-1 text-[9px]" title="Room Host">
                      👑
                    </span>
                  )}
                </div>

                {/* Message Content Bubble */}
                <div
                  className={`max-w-[78%] rounded-2xl px-3 py-2 text-xs leading-relaxed shadow-2xs ${
                    isCurrentUser
                      ? 'bg-indigo-600 text-white rounded-tr-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 rounded-tl-xs border border-slate-200/50 dark:border-slate-700/50'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-0.5 text-[10px]">
                    <span
                      className={`font-extrabold ${
                        isCurrentUser
                          ? 'text-indigo-100'
                          : 'text-indigo-600 dark:text-indigo-400'
                      }`}
                    >
                      {isCurrentUser ? 'You' : msg.username}
                    </span>

                    {isHost && (
                      <span className="text-[9px] px-1 rounded-sm bg-amber-400/20 text-amber-500 font-bold">
                        Host
                      </span>
                    )}

                    {isVip && (
                      <span className="text-[9px] text-amber-400" title="VIP Supporter">
                        👑
                      </span>
                    )}

                    <span
                      className={`ml-auto text-[9px] ${
                        isCurrentUser ? 'text-indigo-200' : 'text-slate-400'
                      }`}
                    >
                      {formatTime(msg.timestamp)}
                    </span>
                  </div>

                  <p className="break-words font-normal whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Emoji Bar */}
      {isParticipant && !isClosed && (
        <div className="px-3 py-1.5 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
            React:
          </span>
          {QUICK_EMOJIS.map((emoji, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleQuickEmoji(emoji)}
              className="w-7 h-7 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 flex items-center justify-center text-sm transition-transform active:scale-90 cursor-pointer shrink-0"
              title={`Send ${emoji}`}
            >
              {emoji}
            </button>
          ))}
        </div>
      )}

      {/* Input Bar */}
      <div className="p-3 border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900">
        {!isParticipant ? (
          <div className="text-center py-2 space-y-1">
            <p className="text-xs text-slate-500">
              Join this room to send messages to other participants.
            </p>
            {onJoinRoom && (
              <button
                type="button"
                onClick={onJoinRoom}
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
              >
                Join Room Now
              </button>
            )}
          </div>
        ) : isClosed ? (
          <div className="text-center py-2 text-xs text-slate-400">
            This room has ended. Chat is closed.
          </div>
        ) : (
          <form onSubmit={handleSend} className="flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Send a message to everyone..."
              maxLength={500}
              className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 text-xs sm:text-sm rounded-xl px-3.5 py-2.5 border border-slate-200 dark:border-slate-700/80 focus:outline-none focus:ring-2 focus:ring-indigo-500/25 focus:border-indigo-500 transition-all"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-bold transition-all active:scale-95 cursor-pointer shrink-0 shadow-md shadow-indigo-600/20"
              title="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
