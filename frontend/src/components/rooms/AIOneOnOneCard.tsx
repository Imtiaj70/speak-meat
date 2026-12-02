import React from 'react';
import {
  Mic,
  Crown,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { Button } from '../common/Button';
import { AiAccessStatus } from '../../services/aiTrialService';

interface AIOneOnOneCardProps {
  status: AiAccessStatus;
  isAdmin?: boolean;
  onOpen1v1: () => void;
  onOpenVipModal: () => void;
}

export const AIOneOnOneCard: React.FC<AIOneOnOneCardProps> = ({
  status,
  isAdmin = false,
  onOpen1v1,
  onOpenVipModal,
}) => {
  const isUserAdmin = isAdmin || status.isAdmin;

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-indigo-500/40 dark:border-indigo-500/30 bg-gradient-to-r from-indigo-900/95 via-purple-900/90 to-slate-900 text-white p-4 sm:p-5 shadow-xl shadow-indigo-900/20">
      {/* Decorative gradient glow */}
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-44 h-44 rounded-full bg-indigo-500/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 -mb-10 w-40 h-40 rounded-full bg-pink-500/15 blur-2xl pointer-events-none" />

      <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Left Side: Avatar & Description */}
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="relative shrink-0">
            <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr from-indigo-400 via-purple-400 to-pink-400 p-0.5 shadow-lg shadow-indigo-500/30">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=140&auto=format&fit=crop&q=80"
                alt="Emma AI Voice Tutor"
                className="w-full h-full rounded-[14px] object-cover"
              />
            </div>
            <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 ring-2 ring-slate-900 flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            </span>
            <span className="absolute -top-1.5 -left-1.5 px-1.5 py-0.2 rounded-full bg-indigo-600 text-[9px] font-black tracking-tight border border-white">
              1v1
            </span>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-sm sm:text-base text-white tracking-tight">
                  1v1 AI Voice Speaking Lounge
                </span>
                <span className="text-xs">🇬🇧</span>
              </div>

              {/* Status Badge */}
              {isUserAdmin ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black bg-gradient-to-r from-amber-400/40 via-yellow-400/30 to-amber-400/40 text-amber-200 border border-amber-300/50 shadow-xs">
                  <Crown className="w-3 h-3 fill-amber-300 text-amber-300" />
                  <span>👑 Admin VIP · 100% Free Lifetime</span>
                </span>
              ) : status.isVip ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-gradient-to-r from-amber-400/30 to-yellow-400/20 text-amber-300 border border-amber-400/40">
                  <Crown className="w-3 h-3 fill-amber-300" />
                  <span>{status.tier?.toUpperCase()} VIP Active</span>
                </span>
              ) : status.isExpired ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  <span>🔒 3-Day Free Trial Ended</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                  <Sparkles className="w-3 h-3 text-emerald-400" />
                  <span>🎁 3-Day Free Trial ({status.hoursRemaining || 72}h left)</span>
                </span>
              )}
            </div>

            <p className="text-xs text-indigo-200/90 max-w-xl leading-relaxed">
              {isUserAdmin
                ? 'Admin privileges active! You have 100% free unlimited access to 1v1 spoken English practice with Emma anytime.'
                : 'Kew kota bolar jonno na thakle? Practice English 1-on-1 with Emma anytime! Speaks natural English aloud, listens to your mic, and helps you speak fluently.'}
            </p>

            <div className="flex items-center gap-3 pt-0.5 text-[11px] text-indigo-300">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Real-time Speech
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" /> IELTS & Interviews
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" /> 24/7 Available
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Action CTA Buttons */}
        <div className="flex items-center gap-2.5 shrink-0 flex-wrap sm:flex-nowrap">
          {status.isExpired && !isUserAdmin ? (
            <Button
              variant="primary"
              size="md"
              onClick={onOpenVipModal}
              className="bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-black shadow-lg shadow-amber-500/25 cursor-pointer text-xs sm:text-sm"
              leftIcon={<Crown className="w-4 h-4 fill-slate-950" />}
            >
              Unlock VIP to Speak 1v1
            </Button>
          ) : (
            <Button
              variant="primary"
              size="md"
              onClick={onOpen1v1}
              className="bg-indigo-500 hover:bg-indigo-400 active:scale-95 text-white font-extrabold shadow-lg shadow-indigo-500/30 cursor-pointer text-xs sm:text-sm"
              leftIcon={<Mic className="w-4 h-4" />}
            >
              {isUserAdmin ? 'Start 1v1 Chat (Free)' : 'Start 1v1 Voice Chat'}
            </Button>
          )}

          {!isUserAdmin && (
            <button
              type="button"
              onClick={onOpenVipModal}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-bold text-amber-300 border border-amber-300/30 transition-all cursor-pointer"
              title="VIP Supporter tiers: Silver 15 days, Gold 1 month, Diamond 1 year"
            >
              <Crown className="w-3.5 h-3.5 fill-amber-300" />
              <span>VIP Plans</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
