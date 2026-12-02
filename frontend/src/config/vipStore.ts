export interface VipSupporter {
  userId?: string;
  username: string;
  tier: 'silver' | 'gold' | 'diamond';
  activatedAt: string;
  expiresAt?: string;
  txId?: string;
}

const VIP_STORAGE_KEY = 'speakmate_vip_users';

export function calculateVipExpiry(tier: 'silver' | 'gold' | 'diamond', fromDate = new Date()): string {
  const time = fromDate.getTime();
  if (tier === 'silver') {
    // 15 days access
    return new Date(time + 15 * 24 * 60 * 60 * 1000).toISOString();
  }
  if (tier === 'gold') {
    // 1 month (30 days) access
    return new Date(time + 30 * 24 * 60 * 60 * 1000).toISOString();
  }
  // diamond: 1 year (365 days) access
  return new Date(time + 365 * 24 * 60 * 60 * 1000).toISOString();
}

export function getVipUsers(): Record<string, VipSupporter> {
  try {
    const raw = localStorage.getItem(VIP_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    // fallback
  }
  // Default sample VIPs (Owner / Host is Lifetime Diamond)
  return {
    'imtiajuddinsohag99@gmail.com': {
      username: 'Sohag (Host)',
      tier: 'diamond',
      activatedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    },
    'sohag': {
      username: 'Sohag (Host)',
      tier: 'diamond',
      activatedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    },
    'seed-host-bn': {
      username: 'Sohag (Host)',
      tier: 'diamond',
      activatedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
    },
  };
}

export function getVipUser(
  usernameOrEmailOrId?: string | null,
  isAdmin?: boolean
): VipSupporter | null {
  if (isAdmin) {
    return {
      username: 'Admin',
      tier: 'diamond',
      activatedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 100 * 365 * 24 * 60 * 60 * 1000).toISOString(),
    };
  }

  if (!usernameOrEmailOrId) return null;
  const key = usernameOrEmailOrId.toLowerCase().trim();

  // Admin account is always lifetime Diamond VIP
  if (key === 'imtiajuddinsohag99@gmail.com' || key === 'admin' || key.includes('admin')) {
    return {
      username: 'Admin',
      tier: 'diamond',
      activatedAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 100 * 365 * 24 * 60 * 60 * 1000).toISOString(),
    };
  }

  const list = getVipUsers();
  const direct = list[key];
  if (direct) {
    if (direct.expiresAt && new Date(direct.expiresAt) < new Date()) {
      return null; // Expired
    }
    return direct;
  }
  const match = Object.values(list).find(
    (v) => (v.username && v.username.toLowerCase() === key) || v.userId === key
  );
  if (match) {
    if (match.expiresAt && new Date(match.expiresAt) < new Date()) {
      return null; // Expired
    }
    return match;
  }
  return null;
}

export function isUserVip(usernameOrEmailOrId?: string | null, isAdmin?: boolean): boolean {
  return !!getVipUser(usernameOrEmailOrId, isAdmin);
}

export function activateVip(supporter: VipSupporter): void {
  try {
    const list = getVipUsers();
    const key = (supporter.username || supporter.userId || 'guest_user').toLowerCase().trim();
    if (!supporter.expiresAt) {
      supporter.expiresAt = calculateVipExpiry(supporter.tier);
    }
    list[key] = supporter;
    localStorage.setItem(VIP_STORAGE_KEY, JSON.stringify(list));
    window.dispatchEvent(new Event('vip_updated'));
  } catch (e) {
    // fallback
  }
}
