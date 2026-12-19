// src/utils/userPreferences.ts
// Privacy-first local storage for user favorites and recently viewed items
// No patient data or clinical examination notes are ever stored here.

export interface UserSavedItem {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  portal: 'patient' | 'professional' | 'medications_hub' | 'prescribing_assistant' | 'evidence_hub' | 'evidence_constellation' | 'medcalc_hub' | 'lab_atlas' | 'medpsych_nexus' | 'adverse_effects' | 'merak' | 'psychopedia' | 'phenomena' | 'psychodynamic' | 'sexual_health' | 'neuropsychiatry' | 'child_psychiatry' | 'resources' | 'experimental' | 'research' | 'explore';
  section?: string;
  targetId?: string;
  timestamp: number;
}

const FAVORITES_STORAGE_KEY = 'psychds_user_favorites';
const RECENTLY_VIEWED_STORAGE_KEY = 'psychds_recently_viewed';
const MAX_RECENT_ITEMS = 10;
const MAX_FAVORITE_ITEMS = 100;
const ALLOWED_PORTALS = new Set<UserSavedItem['portal']>([
  'patient',
  'professional',
  'medications_hub',
  'prescribing_assistant',
  'evidence_hub',
  'evidence_constellation',
  'medcalc_hub',
  'lab_atlas',
  'medpsych_nexus',
  'adverse_effects',
  'merak',
  'psychopedia',
  'phenomena',
  'psychodynamic',
  'sexual_health',
  'neuropsychiatry',
  'child_psychiatry',
  'resources',
  'experimental',
  'research',
  'explore'
]);

export function sanitizeSavedItems(rawValue: unknown, maxItems = MAX_FAVORITE_ITEMS): UserSavedItem[] {
  if (!Array.isArray(rawValue)) return [];
  const validItems: UserSavedItem[] = [];
  const seenIds = new Set<string>();

  for (const entry of rawValue) {
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) continue;
    const record = entry as Record<string, unknown>;

    const id = typeof record.id === 'string' ? record.id.trim() : '';
    const title = typeof record.title === 'string' ? record.title.trim() : '';
    const category = typeof record.category === 'string' ? record.category.trim() : '';
    const portal = record.portal as UserSavedItem['portal'];

    if (!id || id.length > 200 || !title || title.length > 300 || !category || category.length > 100) {
      continue;
    }
    if (!ALLOWED_PORTALS.has(portal)) {
      continue;
    }
    if (seenIds.has(id)) {
      continue;
    }
    seenIds.add(id);

    const sanitized: UserSavedItem = {
      id,
      title,
      category,
      portal,
      timestamp: typeof record.timestamp === 'number' && Number.isFinite(record.timestamp) ? record.timestamp : Date.now()
    };

    if (typeof record.subtitle === 'string' && record.subtitle.trim()) {
      sanitized.subtitle = record.subtitle.trim().slice(0, 300);
    }
    if (typeof record.section === 'string' && record.section.trim()) {
      sanitized.section = record.section.trim().slice(0, 64);
    }
    if (typeof record.targetId === 'string' && record.targetId.trim()) {
      sanitized.targetId = record.targetId.trim().slice(0, 200);
    }

    validItems.push(sanitized);
    if (validItems.length >= maxItems) break;
  }

  return validItems;
}

/**
 * Get all bookmarked favorites from localStorage
 */
export function getFavorites(): UserSavedItem[] {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return sanitizeSavedItems(parsed, MAX_FAVORITE_ITEMS);
  } catch {
    return [];
  }
}

/**
 * Check if an item is currently favorited
 */
export function isFavorite(id: string): boolean {
  const favs = getFavorites();
  return favs.some(item => item.id === id);
}

/**
 * Toggle favorite status
 */
export function toggleFavorite(item: Omit<UserSavedItem, 'timestamp'>): boolean {
  try {
    const favs = getFavorites();
    const exists = favs.some(f => f.id === item.id);
    let updated: UserSavedItem[];

    if (exists) {
      updated = favs.filter(f => f.id !== item.id);
    } else {
      updated = sanitizeSavedItems([{ ...item, timestamp: Date.now() }, ...favs], MAX_FAVORITE_ITEMS);
    }

    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('psychds_favorites_updated'));
    return !exists;
  } catch {
    return false;
  }
}

/**
 * Remove a specific favorite
 */
export function removeFavorite(id: string): void {
  try {
    const favs = getFavorites();
    const updated = favs.filter(f => f.id !== id);
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('psychds_favorites_updated'));
  } catch {
    // ignore
  }
}

/**
 * Clear all favorites
 */
export function clearAllFavorites(): void {
  try {
    localStorage.removeItem(FAVORITES_STORAGE_KEY);
    window.dispatchEvent(new Event('psychds_favorites_updated'));
  } catch {
    // ignore
  }
}

/**
 * Get recently viewed items
 */
export function getRecentlyViewed(): UserSavedItem[] {
  try {
    const raw = localStorage.getItem(RECENTLY_VIEWED_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return sanitizeSavedItems(parsed, MAX_RECENT_ITEMS);
  } catch {
    return [];
  }
}

/**
 * Add an item to recently viewed list
 */
export function addRecentlyViewed(item: Omit<UserSavedItem, 'timestamp'>): void {
  try {
    const recent = getRecentlyViewed().filter(r => r.id !== item.id);
    const updated = sanitizeSavedItems([{ ...item, timestamp: Date.now() }, ...recent], MAX_RECENT_ITEMS);
    localStorage.setItem(RECENTLY_VIEWED_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('psychds_recently_viewed_updated'));
  } catch {
    // ignore
  }
}
