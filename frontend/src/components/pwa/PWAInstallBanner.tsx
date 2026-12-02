import React, { useState, useEffect } from 'react';
import { Smartphone, Download, X } from 'lucide-react';
import { usePWAInstall } from '../../hooks/usePWAInstall';
import { AndroidAppModal } from './AndroidAppModal';

export const PWAInstallBanner: React.FC = () => {
  const { isInstalled, isInstallable, triggerInstall } = usePWAInstall();
  const [isDismissed, setIsDismissed] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    // Check if previously dismissed in this session
    const dismissed = sessionStorage.getItem('speakmate_pwa_dismissed');
    if (!dismissed && !isInstalled) {
      // Delay display slightly so it doesn't pop up abruptly
      const timer = setTimeout(() => {
        setIsDismissed(false);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [isInstalled]);

  if (isInstalled || isDismissed) {
    return <AndroidAppModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />;
  }

  const handleDismiss = () => {
    setIsDismissed(true);
    sessionStorage.setItem('speakmate_pwa_dismissed', 'true');
  };

  const handleAction = async () => {
    if (isInstallable) {
      const installed = await triggerInstall();
      if (installed) {
        setIsDismissed(true);
        return;
      }
    }
    setIsModalOpen(true);
  };

  return (
    <>
      <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-96 z-40 animate-in slide-in-from-bottom duration-300">
        <div className="p-3.5 sm:p-4 rounded-2xl bg-slate-900/95 dark:bg-slate-900/95 text-white border border-indigo-500/30 shadow-2xl backdrop-blur-xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0 shadow-md shadow-indigo-500/20">
              <Smartphone className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <h4 className="text-xs sm:text-sm font-bold truncate">SpeakMate অ্যান্ড্রয়েড অ্যাপ</h4>
              <p className="text-[11px] text-slate-300 truncate">ফোনে ফুলস্ক্রিন ইনস্টল করে প্র্যাকটিস করুন</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={handleAction}
              className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-colors flex items-center gap-1 shadow-sm cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>ইনস্টল</span>
            </button>
            <button
              onClick={handleDismiss}
              className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Dismiss banner"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <AndroidAppModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};
