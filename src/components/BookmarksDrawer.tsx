import React, { useState, useEffect } from 'react';
import {
  X,
  BookmarkCheck,
  Trash2,
  ArrowRight,
  Clock,
  Heart,
  Brain,
  Stethoscope,
  AlertTriangle,
  Compass
} from 'lucide-react';
import { DISORDERS_DATA } from '../data/disordersData';
import { CLINICAL_GUIDELINES_DATA } from '../data/guidelinesData';
import { NavSection, UserPortalMode } from '../types';
import {
  getFavorites,
  getRecentlyViewed,
  removeFavorite,
  clearAllFavorites,
  UserSavedItem
} from '../utils/userPreferences';
import { getRoutePath, resolveRouteFromPath } from '../utils/routeCore';
import { useLanguage } from '../i18n/LanguageContext';
import { ENGLISH_DISORDER_NAMES } from '../i18n/enContentMap';

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedIds?: string[];
  onRemoveBookmark?: (id: string) => void;
  onNavigate: (section: NavSection, targetId?: string) => void;
  onNavigatePortal?: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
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
  const { isEn } = useLanguage();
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
    const safeSection = item.portal === 'professional' ? (item.section as NavSection | undefined) : undefined;
    const candidatePath = getRoutePath(item.portal, safeSection, item.targetId, 'tr');
    const resolved = resolveRouteFromPath(candidatePath);

    if (onNavigatePortal) {
      if (item.portal === 'prescribing_assistant' || item.portal === 'evidence_hub') {
        onNavigatePortal(item.portal, undefined, item.targetId);
      } else if (!resolved.isNotFound) {
        onNavigatePortal(resolved.portal, resolved.section, resolved.targetId);
      } else {
        onNavigatePortal(item.portal, safeSection, undefined);
      }
    } else if (safeSection) {
      onNavigatePortal?.(item.portal, safeSection, item.targetId);
      onNavigate(safeSection, resolved.isNotFound ? undefined : item.targetId);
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
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#0F1C2E]/30 backdrop-blur-xs flex justify-end">
      <div
        className="w-full max-w-md bg-[#F7F8F6] h-full flex flex-col border-l border-[#D5DEE7] text-[#0F1C2E]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-[#D5DEE7] flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-[#E9EEF3] text-[#1B2A41] flex items-center justify-center rounded-xl border border-[#D5DEE7]">
              <BookmarkCheck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm font-serif text-[#0F1C2E]">
                {isEn ? 'Saved & Quick Access' : 'Sabitler & Hızlı Erişim'}
              </h3>
              <p className="text-[11px] text-[#566A77]">
                {isEn
                  ? 'Your quick reference list during rounds, call shifts, or study'
                  : 'Vizit, nöbet ve çalışma esnasında başvuru listeniz'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {favoritesList.length > 0 && activeTab === 'favorites' && (
              <button
                type="button"
                onClick={() => setShowClearConfirm(true)}
                className="text-xs text-[#566A77] hover:text-[#8c2d29] p-2 rounded-lg cursor-pointer transition-colors"
                title={isEn ? 'Clear All Saved' : 'Tüm Sabitleri Temizle'}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-[#566A77] hover:text-[#1B2A41] hover:bg-[#E9EEF3] rounded-xl cursor-pointer transition-colors"
              aria-label={isEn ? 'Close' : 'Kapat'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Switcher: Favorites vs Recently Viewed */}
        <div className="px-4 pt-3 pb-3 border-b border-[#D5DEE7] bg-[#F7F8F6] flex items-center gap-2 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('favorites')}
            className={`flex-1 py-2 px-3 rounded-xl border transition-colors cursor-pointer text-center ${
              activeTab === 'favorites'
                ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-bold'
                : 'bg-white/70 text-[#3B4E5C] border-[#D5DEE7] hover:text-[#1B2A41] hover:bg-white'
            }`}
          >
            {isEn ? 'Saved & Favorites' : 'Sabitler & Favoriler'} ({favoritesList.length || (legacyDisorders.length + legacyGuidelines.length)})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('recent')}
            className={`flex-1 py-2 px-3 rounded-xl border transition-colors cursor-pointer text-center ${
              activeTab === 'recent'
                ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-bold'
                : 'bg-white/70 text-[#3B4E5C] border-[#D5DEE7] hover:text-[#1B2A41] hover:bg-white'
            }`}
          >
            {isEn ? 'Recently Viewed' : 'Son Görüntülenenler'} ({recentList.length})
          </button>
        </div>

        {/* Drawer Content Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* TAB 1: FAVORITES */}
          {activeTab === 'favorites' && (
            <div className="space-y-3">
              {favoritesList.length === 0 && legacyDisorders.length === 0 && legacyGuidelines.length === 0 ? (
                <div className="p-8 text-center border border-dashed border-[#D5DEE7] bg-[#F7F8F6]/60 rounded-2xl space-y-2">
                  <BookmarkCheck className="w-8 h-8 text-[#5E6E7E] mx-auto" />
                  <p className="text-xs font-semibold text-[#0F1C2E]">
                    {isEn ? 'No saved items yet.' : 'Henüz sabitlenmiş bir içerik bulunmuyor.'}
                  </p>
                  <p className="text-[11px] text-[#566A77] max-w-xs mx-auto leading-relaxed">
                    {isEn
                      ? 'Click the bookmark icon on diagnostic guides, guidelines, or psychodynamic readings to save them here.'
                      : 'Tanı kriterleri, kılavuzlar veya psikodinamik içgörülerdeki yer imi simgesine tıklayarak buraya ekleyebilirsiniz.'}
                  </p>
                </div>
              ) : (
                <>
                  {/* Modern Favorites from Storage */}
                  {favoritesList.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleItemClick(item)}
                      className="p-3.5 bg-white border border-[#D5DEE7] hover:border-[#1B2A41]/40 hover:bg-[#E9EEF3]/50 rounded-xl transition-colors cursor-pointer flex items-center justify-between group"
                    >
                      <div className="min-w-0 flex-1 pr-2">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          {item.portal === 'patient' && <Heart className="w-3 h-3 text-[#1B2A41] shrink-0" />}
                          {item.portal === 'professional' && <Stethoscope className="w-3 h-3 text-[#1B2A41] shrink-0" />}
                          {item.portal === 'psychodynamic' && <Brain className="w-3 h-3 text-[#3B4E5C] shrink-0" />}
                          {item.portal !== 'patient' && item.portal !== 'professional' && item.portal !== 'psychodynamic' && (
                            <Compass className="w-3 h-3 text-[#52677F] shrink-0" />
                          )}
                          <span className="text-[10px] font-mono text-[#566A77] uppercase">
                            {item.category}
                          </span>
                        </div>
                        <span className="text-xs font-bold text-[#0F1C2E] font-serif block truncate">
                          {item.title}
                        </span>
                        {item.subtitle && (
                          <span className="text-[11px] text-[#566A77] truncate block">
                            {item.subtitle}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={(e) => handleRemove(item.id, e)}
                        className="text-[#566A77] hover:text-[#8c2d29] p-1.5 cursor-pointer rounded-lg transition-colors"
                        title={isEn ? 'Remove from Saved' : 'Sabitlerden Kaldır'}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}

                  {/* Legacy Bookmarks fallback if any */}
                  {favoritesList.length === 0 && legacyDisorders.map((disorder) => {
                    const enDis = ENGLISH_DISORDER_NAMES[disorder.id];
                    return (
                      <div
                        key={disorder.id}
                        onClick={() => {
                          onNavigate('disorders', disorder.id);
                          onClose();
                        }}
                        className="p-3.5 bg-white border border-[#D5DEE7] hover:border-[#1B2A41]/40 hover:bg-[#E9EEF3]/50 rounded-xl transition-colors cursor-pointer flex items-center justify-between group"
                      >
                        <div className="min-w-0 flex-1 pr-2">
                          <span className="text-xs font-bold text-[#0F1C2E] font-serif block truncate">
                            {isEn && enDis ? enDis.name : disorder.name}
                          </span>
                          <span className="text-[10px] text-[#566A77] font-mono">
                            {isEn && enDis ? enDis.category : disorder.category}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (onRemoveBookmark) onRemoveBookmark(disorder.id);
                          }}
                          className="text-[#566A77] hover:text-[#8c2d29] p-1.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
          )}

          {/* TAB 2: RECENTLY VIEWED */}
          {activeTab === 'recent' && (
            <div className="space-y-2.5">
              {recentList.length === 0 ? (
                <div className="p-8 text-center border border-dashed border-[#D5DEE7] bg-[#F7F8F6]/60 rounded-2xl space-y-2">
                  <Clock className="w-8 h-8 text-[#5E6E7E] mx-auto" />
                  <p className="text-xs font-semibold text-[#0F1C2E]">
                    {isEn ? 'No recently viewed items yet.' : 'Henüz son gezilen bir sayfa bulunmuyor.'}
                  </p>
                  <p className="text-[11px] text-[#566A77]">
                    {isEn
                      ? 'Guides, scales, and clinical tools you open will appear here automatically.'
                      : 'Sitede dolaştıkça son incelediğiniz kılavuz ve hesaplayıcılar burada listelenir.'}
                  </p>
                </div>
              ) : (
                recentList.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleItemClick(item)}
                    className="p-3.5 bg-white border border-[#D5DEE7] hover:border-[#1B2A41]/40 hover:bg-[#E9EEF3]/50 rounded-xl transition-colors cursor-pointer flex items-center justify-between group"
                  >
                    <div className="min-w-0 flex-1 pr-2">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[10px] font-mono text-[#566A77] uppercase">
                          {item.category}
                        </span>
                      </div>
                      <span className="text-xs font-bold text-[#0F1C2E] font-serif block truncate">
                        {item.title}
                      </span>
                    </div>

                    <ArrowRight className="w-4 h-4 text-[#566A77] group-hover:translate-x-0.5 transition-transform" />
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-[#D5DEE7] bg-[#F7F8F6] text-[11px] text-[#566A77] flex items-center justify-between">
          <span>{isEn ? 'Local Browser Storage (Privacy-First)' : 'Yerel Cihaz Hafızası (Gizlilik Dostu)'}</span>
          <span className="font-mono text-[10px] font-semibold text-[#1B2A41]">
            {isEn ? 'PSYCHIATRY' : 'PSİKİYATRİ'}
          </span>
        </div>

        {/* Clear All Confirmation Modal */}
        {showClearConfirm && (
          <div className="absolute inset-0 bg-[#0F1C2E]/40 backdrop-blur-xs flex items-center justify-center p-4 z-50">
            <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-3 max-w-xs w-full">
              <div className="flex items-center gap-2 text-[#8c2d29] font-bold text-sm font-serif">
                <AlertTriangle className="w-4 h-4" />
                <span>{isEn ? 'Clear All Saved Items' : 'Tüm Sabitleri Temizle'}</span>
              </div>
              <p className="text-xs text-[#3B4E5C] leading-relaxed">
                {isEn
                  ? 'All saved bookmarks will be removed from local browser storage. Continue?'
                  : 'Kaydettiğiniz tüm favori ve sabit başlıklar yerel hafızadan silinecektir. Devam edilsin mi?'}
              </p>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowClearConfirm(false)}
                  className="px-3 py-1.5 text-xs text-[#566A77] hover:text-[#0F1C2E] cursor-pointer"
                >
                  {isEn ? 'Cancel' : 'İptal'}
                </button>
                <button
                  type="button"
                  onClick={handleConfirmClear}
                  className="px-3.5 py-1.5 text-xs font-bold bg-[#8c2d29] hover:bg-[#6b221e] text-white rounded-lg cursor-pointer transition-colors"
                >
                  {isEn ? 'Yes, Clear All' : 'Evet, Temizle'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
