import React, { useState } from 'react';
import { 
  Smartphone, 
  Download, 
  CheckCircle2, 
  ExternalLink, 
  X, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  ArrowRight,
  Share2,
  MoreVertical
} from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';

interface AndroidAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AndroidAppModal: React.FC<AndroidAppModalProps> = ({ isOpen, onClose }) => {
  const { isInstallable, isInstalled, isAndroid, isIOS, triggerInstall } = usePWAInstall();
  const [activeTab, setActiveTab] = useState<'install' | 'playstore'>('install');
  const [installSuccess, setInstallSuccess] = useState(false);

  if (!isOpen) return null;

  const handleInstallClick = async () => {
    if (isInstallable) {
      const success = await triggerInstall();
      if (success) {
        setInstallSuccess(true);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div 
        className="relative w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden text-slate-800 dark:text-slate-100 transition-all max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with glowing gradient */}
        <div className="relative px-6 pt-6 pb-4 bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-white shrink-0">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shadow-inner backdrop-blur-sm">
              <Smartphone className="w-6 h-6 text-emerald-300" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 text-xs font-semibold mb-1">
                <Sparkles className="w-3 h-3" /> Android App Ready
              </div>
              <h2 className="text-xl font-bold">SpeakMate অ্যান্ড্রয়েড অ্যাপ</h2>
            </div>
          </div>
          <p className="text-sm text-indigo-100/90 leading-relaxed">
            SpeakMate ওয়েবসাইটটিকে সরাসরি আপনার অ্যান্ড্রয়েড ফোনে ফুলস্ক্রিন অ্যাপ হিসেবে ব্যবহার ও প্লে-স্টোরে পাবলিশ করা সম্ভব!
          </p>

          {/* Navigation Tabs */}
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => setActiveTab('install')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'install'
                  ? 'bg-white text-indigo-900 shadow-md'
                  : 'bg-white/10 hover:bg-white/15 text-white'
              }`}
            >
              📱 ফোনে ইনস্টল করুন
            </button>
            <button
              onClick={() => setActiveTab('playstore')}
              className={`flex-1 py-2 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'playstore'
                  ? 'bg-white text-indigo-900 shadow-md'
                  : 'bg-white/10 hover:bg-white/15 text-white'
              }`}
            >
              🏪 Play Store APK গাইড
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          {activeTab === 'install' && (
            <div className="space-y-4">
              {isInstalled || installSuccess ? (
                <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <div>
                    <h4 className="font-bold">অ্যাপটি ইনস্টল রয়েছে!</h4>
                    <p className="text-xs mt-0.5">আপনার মোবাইল হোমস্ক্রিন বা অ্যাপ ড্রয়ারে SpeakMate আইকনটি চেক করুন।</p>
                  </div>
                </div>
              ) : isInstallable ? (
                <div className="text-center p-5 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 space-y-3">
                  <p className="font-semibold text-slate-800 dark:text-slate-100">
                    আপনার ব্রাউজার সরাসরি ইনস্টলেশন সাপোর্ট করছে:
                  </p>
                  <button
                    onClick={handleInstallClick}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold text-base shadow-lg shadow-indigo-500/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    <Download className="w-5 h-5" />
                    SpeakMate অ্যাপ ইনস্টল করুন
                  </button>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    সম্পূর্ণ ফ্রি • কোনো প্লে-স্টোর লগইন ছাড়া ১ ক্লিকেই মোবাইলে ইন্সটল হবে।
                  </p>
                </div>
              ) : null}

              {/* Step-by-step instructions */}
              <div className="space-y-3">
                <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-indigo-500" />
                  মোবাইলে ইনস্টল করার নিয়ম (Chrome Browser):
                </h3>

                <div className="grid gap-2.5">
                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                    <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ১
                    </span>
                    <div>
                      <p className="font-semibold text-xs sm:text-sm">ব্রাউজারের ৩-ডট (⋮) অপশনে চাপুন</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        মোবাইল Chrome ব্রাউজারের একদম উপরে ডানে <MoreVertical className="w-3.5 h-3.5 inline text-indigo-500" /> মেনু বাটনে ট্যাপ করুন।
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                    <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ২
                    </span>
                    <div>
                      <p className="font-semibold text-xs sm:text-sm">"Install app" বা "Add to Home screen" চাপুন</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        লিস্ট থেকে <Download className="w-3.5 h-3.5 inline text-emerald-500" /> <b>Install app</b> অথবা <b>Add to Home Screen</b> এ ক্লিক করুন।
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ৩
                    </span>
                    <div>
                      <p className="font-semibold text-xs sm:text-sm">ফুলস্ক্রিন অ্যাপ হিসেবে চলবে</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        কোনো ব্রাউজার ফ্রেম বা অ্যাড্রেস বার ছাড়া ফুলস্ক্রিন নেটিভ অ্যান্ড্রয়েড অ্যাপের মতো চলবে!
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features list */}
              <div className="p-3.5 rounded-2xl bg-indigo-50/50 dark:bg-slate-800/30 border border-indigo-100 dark:border-slate-700/50">
                <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                  ✨ অ্যান্ড্রয়েড অ্যাপ হিসেবে যেসব সুবিধা পাবেন:
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> ফুলস্ক্রিন নো-ইউআরএল বার
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> ক্রিস্টাল ক্লিয়ার অডিও
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> দ্রুততম লোডিং স্পিড
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> অ্যাপ আইকন নোটিফিকেশন
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'playstore' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 border border-amber-200 dark:border-amber-800/50">
                <h3 className="font-bold text-amber-900 dark:text-amber-300 flex items-center gap-2 mb-1">
                  <Layers className="w-4 h-4" />
                  Google Play Store এ ছাড়তে চান?
                </h3>
                <p className="text-xs text-amber-800 dark:text-amber-200/90 leading-relaxed">
                  এই ওয়েবসাইটটিকে <b>PWABuilder (Microsoft / Google এর অফিশিয়াল টুল)</b> দিয়ে মাত্র ৫ মিনিটেই <b>.apk</b> এবং <b>.aab (Android App Bundle)</b> বানিয়ে প্লে-স্টোরে রিলিজ করা যায়।
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">সহজ ৩ ধাপ:</h4>

                <div className="space-y-2.5">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                    <p className="font-semibold text-xs text-indigo-600 dark:text-indigo-400">ধাপ ১: PWABuilder-এ যান</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                      ওয়েবসাইট <b>pwabuilder.com</b> এ গিয়ে আপনার SpeakMate লাইভ লিঙ্ক দিন (যেমন: https://yourdomain.com)।
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                    <p className="font-semibold text-xs text-indigo-600 dark:text-indigo-400">ধাপ ২: "Package For Android" চাপুন</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                      সিস্টেম অটোমেটিক আপনার অ্যাপের জন্য সাইনড <b>.apk</b> এবং <b>.aab</b> প্যাকেজ জেনারেট করে দেবে (কোনো কোডিং লাগবে না)।
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
                    <p className="font-semibold text-xs text-indigo-600 dark:text-indigo-400">ধাপ ৩: Google Play Console এ আপলোড</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                      গুগল প্লে ডেভেলপার একাউন্টে ($25 ওয়ান-টাইম ফি) প্যাকেজটি আপলোড করে পাবলিশ করে দিন। এরপর সারা বিশ্বের মানুষ প্লে স্টোর থেকে ডাউনলোড করতে পারবে!
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://www.pwabuilder.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100 font-semibold text-xs transition-colors"
                >
                  PWABuilder দেখতে ক্লিক করুন <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-slate-50 dark:bg-slate-900/90 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500 dark:text-slate-400">SpeakMate PWA & TWA Engine</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};
