// src/utils/userPreferences.ts
// Privacy-first local storage for user favorites and recently viewed items
// No patient data or clinical examination notes are ever stored here.

export interface UserSavedItem {
  id: string;
  title: string;
  subtitle?: string;
  category: string;
  portal: 'patient' | 'professional' | 'psychodynamic';
  section?: string;
  targetId?: string;
  timestamp: number;
}

const FAVORITES_STORAGE_KEY = 'psychds_user_favorites';
const RECENTLY_VIEWED_STORAGE_KEY = 'psychds_recently_viewed';
const MAX_RECENT_ITEMS = 10;

/**
 * Get all bookmarked favorites from localStorage
 */
export function getFavorites(): UserSavedItem[] {
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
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
      updated = [{ ...item, timestamp: Date.now() }, ...favs];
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
    return JSON.parse(raw);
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
    const updated = [{ ...item, timestamp: Date.now() }, ...recent].slice(0, MAX_RECENT_ITEMS);
    localStorage.setItem(RECENTLY_VIEWED_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('psychds_recently_viewed_updated'));
  } catch {
    // ignore
  }
}
