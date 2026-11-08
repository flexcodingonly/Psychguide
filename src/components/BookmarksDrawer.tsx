import React, { useState, useEffect } from 'react';
import { 
  X, 
  BookmarkCheck, 
  BookOpen, 
  Compass, 
  Trash2, 
  ArrowRight,
  Clock,
  Heart,
  Brain,
  Stethoscope,
  Sparkles,
  AlertTriangle
} from 'lucide-react';
import { DISORDERS_DATA } from '../data/disordersData';
import { CLINICAL_GUIDELINES_DATA } from '../data/guidelinesData';
import { NavSection } from '../types';
import { 
  getFavorites, 
  getRecentlyViewed, 
  removeFavorite, 
  clearAllFavorites, 
  UserSavedItem 
} from '../utils/userPreferences';

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedIds?: string[];
  onRemoveBookmark?: (id: string) => void;
  onNavigate: (section: NavSection, targetId?: string) => void;
  onNavigatePortal?: (portal: 'patient' | 'professional' | 'psychodynamic', section?: NavSection, targetId?: string) => void;
  onClearAll?: () => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  onClose,
  bookmarkedIds = [],
  onRemoveBookmark,
  onNavigate,
  onNavigatePortal,
  onClearAll
}) => {
  const [activeTab, setActiveTab] = useState<'favorites' | 'recent'>('favorites');
  const [favoritesList, setFavoritesList] = useState<UserSavedItem[]>([]);
  const [recentList, setRecentList] = useState<UserSavedItem[]>([]);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Sync favorites and recent items
  useEffect(() => {
    if (isOpen) {
      setFavoritesList(getFavorites());
      setRecentList(getRecentlyViewed());
    }
  }, [isOpen]);

  useEffect(() => {
    const handleUpdate = () => {
      setFavoritesList(getFavorites());
      setRecentList(getRecentlyViewed());
    };
    window.addEventListener('psychds_favorites_updated', handleUpdate);
    window.addEventListener('psychds_recently_viewed_updated', handleUpdate);
    return () => {
      window.removeEventListener('psychds_favorites_updated', handleUpdate);
      window.removeEventListener('psychds_recently_viewed_updated', handleUpdate);
    };
  }, []);

  // Escape key dismiss
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Fallback items from legacy bookmarkedIds
  const legacyDisorders = DISORDERS_DATA.filter(d => bookmarkedIds.includes(d.id));
  const legacyGuidelines = CLINICAL_GUIDELINES_DATA.filter(g => bookmarkedIds.includes(g.id));

  const handleItemClick = (item: UserSavedItem) => {
    if (onNavigatePortal) {
      onNavigatePortal(item.portal, (item.section as NavSection) || 'tables', item.targetId);
    } else if (item.section) {
      onNavigate(item.section as NavSection, item.targetId);
    }
    onClose();
  };

  const handleRemove = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    removeFavorite(id);
    if (onRemoveBookmark) {
      onRemoveBookmark(id);
    }
  };

  const handleConfirmClear = () => {
    clearAllFavorites();
    if (onClearAll) onClearAll();
    setShowClearConfirm(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs flex justify-end animate-in fade-in duration-150">
      <div 
        className="w-full max-w-md bg-white dark:bg-[#111215] h-full shadow-2xl flex flex-col border-l border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white transition-colors"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between bg-white dark:bg-[#111215]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 flex items-center justify-center rounded-xl shadow-2xs">
              <BookmarkCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm font-display text-neutral-900 dark:text-white">
                Sabitler & Hızlı Erişim
              </h3>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                Vizit, nöbet ve çalışma esnasında başvuru listeniz
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {favoritesList.length > 0 && activeTab === 'favorites' && (
              <button
                type="button"
                onClick={() => setShowClearConfirm(true)}
                className="text-xs text-neutral-400 hover:text-red-600 dark:hover:text-red-400 p-2 rounded-lg cursor-pointer transition-colors"
                title="Tüm Sabitleri Temizle"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-neutral-400 hover:text-black dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-xl cursor-pointer transition-colors"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Switcher: Favorites vs Recently Viewed */}
        <div className="px-4 pt-3 pb-2 border-b border-neutral-100 dark:border-neutral-800 flex items-center gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('favorites')}
            className={`flex-1 py-1.5 px-3 rounded-xl border transition-all cursor-pointer text-center ${
              activeTab === 'favorites'
                ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 border-neutral-900 dark:border-white shadow-2xs font-bold'
                : 'bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:text-black dark:hover:text-white'
            }`}
          >
            Sabitler & Favoriler ({favoritesList.length || (legacyDisorders.length + legacyGuidelines.length)})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('recent')}
            className={`flex-1 py-1.5 px-3 rounded-xl border transition-all cursor-pointer text-center ${
              activeTab === 'recent'
                ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 border-neutral-900 dark:border-white shadow-2xs font-bold'
                : 'bg-neutral-50 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:text-black dark:hover:text-white'
            }`}
          >
            Son Görüntülenenler ({recentList.length})
          </button>
        </div>

        {/* Drawer Content Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* TAB 1: FAVORITES */}
          {activeTab === 'favorites' && (
            <div className="space-y-3">
              {favoritesList.length === 0 && legacyDisorders.length === 0 && legacyGuidelines.length === 0 ? (
                <div className="p-8 text-center border border-dashed border-neutral-200 dark:border-neutral-800 rounded-2xl space-y-2">
                  <BookmarkCheck className="w-8 h-8 text-neutral-300 dark:text-neutral-600 mx-auto" />
                  <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">
                    Henüz sabitlenmiş bir içerik bulunmuyor.
                  </p>
                  <p className="text-[11px] text-neutral-400 dark:text-neutral-500 max-w-xs mx-auto">
                    Tanı kriterleri, kılavuzlar veya psikodinamik içgörülerdeki yer imi simgesine tıklayarak buraya ekleyebilirsiniz.
                  </p>
                </div>
              ) : (
                <>
                  {/* Modern Favorites from Storage */}
                  {favoritesList.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleItemClick(item)}
                      className="p-3 bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-700 rounded-xl transition-all cursor-pointer flex items-center justify-between group shadow-2xs"
                    >
                      <div className="min-w-0 flex-1 pr-2">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          {item.portal === 'patient' && <Heart className="w-3 h-3 text-blue-500 shrink-0" />}
                          {item.portal === 'professional' && <Stethoscope className="w-3 h-3 text-emerald-500 shrink-0" />}
                          {item.portal === 'psychodynamic' && <Brain className="w-3 h-3 text-purple-500 shrink-0" />}
                          <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 uppercase">
                            {item.category}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-neutral-900 dark:text-white font-display block truncate">
                          {item.title}
                        </span>
                        {item.subtitle && (
                          <span className="text-[11px] text-neutral-500 dark:text-neutral-400 truncate block">
                            {item.subtitle}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleRemove(item.id, e)}
                        className="text-neutral-400 hover:text-red-600 dark:hover:text-red-400 p-1.5 cursor-pointer rounded-lg transition-colors"
                        title="Sabitlerden Kaldır"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}

                  {/* Legacy Bookmarks fallback if any */}
                  {favoritesList.length === 0 && legacyDisorders.map((disorder) => (
                    <div
                      key={disorder.id}
                      onClick={() => {
                        onNavigate('disorders', disorder.id);
                        onClose();
                      }}
                      className="p-3 bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 rounded-xl transition-all cursor-pointer flex items-center justify-between group"
                    >
                      <div className="min-w-0 flex-1 pr-2">
                        <span className="text-xs font-bold text-neutral-900 dark:text-white block truncate">
                          {disorder.name}
                        </span>
                        <span className="text-[10px] text-neutral-500 font-mono">
                          {disorder.category}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onRemoveBookmark) onRemoveBookmark(disorder.id);
                        }}
                        className="text-neutral-400 hover:text-black p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </>
              )}
            </div>
          )}

          {/* TAB 2: RECENTLY VIEWED */}
          {activeTab === 'recent' && (
            <div className="space-y-2.5">
              {recentList.length === 0 ? (
                <div className="p-8 text-center border border-dashed border-neutral-200 dark:border-neutral-800 rounded-2xl space-y-2">
                  <Clock className="w-8 h-8 text-neutral-300 dark:text-neutral-600 mx-auto" />
                  <p className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">
                    Henüz son gezilen bir sayfa bulunmuyor.
                  </p>
                  <p className="text-[11px] text-neutral-400 dark:text-neutral-500">
                    Sitede dolaştıkça son incelediğiniz kılavuz ve hesaplayıcılar burada listelenir.
                  </p>
                </div>
              ) : (
                recentList.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleItemClick(item)}
                    className="p-3 bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-700 rounded-xl transition-all cursor-pointer flex items-center justify-between group shadow-2xs"
                  >
                    <div className="min-w-0 flex-1 pr-2">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[10px] font-mono text-neutral-400 dark:text-neutral-500 uppercase">
                          {item.category}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-neutral-900 dark:text-white font-display block truncate">
                        {item.title}
                      </span>
                    </div>

                    <ArrowRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-[11px] text-neutral-500 dark:text-neutral-400 flex items-center justify-between">
          <span>Yerel Cihaz Hafızası (Gizlilik Dostu)</span>
          <span className="font-mono text-[10px]">PSYCHDS v2.4</span>
        </div>

        {/* Clear All Confirmation Modal */}
        {showClearConfirm && (
          <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-[#111215] border border-neutral-200 dark:border-neutral-800 rounded-2xl p-5 space-y-3 max-w-xs w-full shadow-2xl">
              <div className="flex items-center gap-2 text-rose-600 dark:text-rose-400 font-bold text-sm">
                <AlertTriangle className="w-4 h-4" />
                <span>Tüm Sabitleri Temizle</span>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-300">
                Kaydettiğiniz tüm favori ve sabit başlıklar yerel hafızadan silinecektir. Devam edilsin mi?
              </p>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowClearConfirm(false)}
                  className="px-3 py-1.5 text-xs text-neutral-600 dark:text-neutral-400 cursor-pointer"
                >
                  İptal
                </button>
                <button
                  type="button"
                  onClick={handleConfirmClear}
                  className="px-3 py-1.5 text-xs font-bold bg-rose-600 text-white rounded-lg cursor-pointer"
                >
                  Evet, Temizle
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
