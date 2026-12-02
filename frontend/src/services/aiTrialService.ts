import { getVipUser, isUserVip, VipSupporter } from '../config/vipStore';

const AI_TRIAL_START_KEY = 'speakmate_ai_trial_started_at';
const TRIAL_DURATION_DAYS = 3;

export interface AiAccessStatus {
  hasAccess: boolean;
  isAdmin?: boolean;
  isVip: boolean;
  isTrial: boolean;
  isExpired: boolean;
  tier?: 'silver' | 'gold' | 'diamond';
  trialDay?: number; // 1, 2, or 3
  daysRemaining: number;
  hoursRemaining?: number;
  message: string;
}

/**
 * Check AI speaking access:
 * 1. Admin gets 100% free permanent lifetime VIP access.
 * 2. Regular users get checked for VIP supporter status (Silver 15d, Gold 1mo, Diamond 1yr).
 * 3. Non-VIP users get 3-day free trial.
 * 4. After 3 days, non-VIP access expires.
 */
export function getAiAccessStatus(
  usernameOrIdOrEmail?: string | null,
  isAdmin?: boolean
): AiAccessStatus {
  const normalized = (usernameOrIdOrEmail || '').toLowerCase().trim();
  const isAdminUser =
    isAdmin === true ||
    normalized === 'imtiajuddinsohag99@gmail.com' ||
    normalized === 'admin' ||
    normalized.includes('admin');

  // 1. Admin gets 100% Free Lifetime VIP
  if (isAdminUser) {
    return {
      hasAccess: true,
      isAdmin: true,
      isVip: true,
      isTrial: false,
      isExpired: false,
      tier: 'diamond',
      daysRemaining: 9999,
      hoursRemaining: 99999,
      message: '👑 Admin Lifetime VIP · 100% Free Unlimited Access',
    };
  }

  // 2. Check VIP status
  const vip = getVipUser(usernameOrIdOrEmail, isAdmin);
  if (vip) {
    let daysRemaining = 365;
    if (vip.expiresAt) {
      const ms = new Date(vip.expiresAt).getTime() - Date.now();
      daysRemaining = Math.max(0, Math.ceil(ms / (1000 * 60 * 60 * 24)));
    }
    const tierName =
      vip.tier === 'silver'
        ? 'Silver VIP (15 Days)'
        : vip.tier === 'gold'
        ? 'Gold VIP (1 Month)'
        : 'Diamond VIP (1 Year)';
    return {
      hasAccess: true,
      isAdmin: false,
      isVip: true,
      isTrial: false,
      isExpired: false,
      tier: vip.tier,
      daysRemaining,
      hoursRemaining: daysRemaining * 24,
      message: `${tierName} Active · Unlimited AI Speaking Partner`,
    };
  }

  // 3. Check 3-Day Free Trial
  const trialStartedAtStr = localStorage.getItem(AI_TRIAL_START_KEY);
  if (!trialStartedAtStr) {
    // Has not started yet
    return {
      hasAccess: true,
      isAdmin: false,
      isVip: false,
      isTrial: true,
      isExpired: false,
      trialDay: 1,
      daysRemaining: 3,
      hoursRemaining: 72,
      message: '🎁 3-Day Free AI Trial: Day 1 of 3 Available',
    };
  }

  const startedAt = new Date(trialStartedAtStr).getTime();
  const elapsedMs = Date.now() - startedAt;
  const totalTrialMs = TRIAL_DURATION_DAYS * 24 * 60 * 60 * 1000;
  const elapsedDays = elapsedMs / (1000 * 60 * 60 * 24);

  if (elapsedDays < TRIAL_DURATION_DAYS) {
    const dayNumber = Math.min(3, Math.floor(elapsedDays) + 1);
    const msLeft = totalTrialMs - elapsedMs;
    const hoursRemaining = Math.max(1, Math.ceil(msLeft / (1000 * 60 * 60)));
    const daysRemaining = Math.max(1, Math.ceil(TRIAL_DURATION_DAYS - elapsedDays));
    return {
      hasAccess: true,
      isAdmin: false,
      isVip: false,
      isTrial: true,
      isExpired: false,
      trialDay: dayNumber,
      daysRemaining,
      hoursRemaining,
      message: `🎁 3-Day Free Trial Active (Day ${dayNumber} of 3 · ${hoursRemaining}h left)`,
    };
  }

  // 4. Trial has expired (> 3 days)
  return {
    hasAccess: false,
    isAdmin: false,
    isVip: false,
    isTrial: false,
    isExpired: true,
    daysRemaining: 0,
    hoursRemaining: 0,
    message: 'Free 3-Day Trial Ended. Upgrade to VIP to continue speaking with AI Buddy.',
  };
}

/**
 * Mark trial as started on first AI conversation
 */
export function markAiTrialStarted(): void {
  if (!localStorage.getItem(AI_TRIAL_START_KEY)) {
    localStorage.setItem(AI_TRIAL_START_KEY, new Date().toISOString());
  }
}
