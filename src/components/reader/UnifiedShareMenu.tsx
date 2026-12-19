import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Link2,
  Quote,
  Share2,
  X
} from 'lucide-react';
import {
  ShareActionResult,
  buildQuoteWithSource,
  copySharePayload,
  getPublicArticleUrl,
  getPublicPageTitle,
  getShortPageDescription,
  invokeNativeShare,
  isWebShareSupported
} from '../../utils/shareUtils';

interface UnifiedShareMenuProps {
  isOpen: boolean;
  isEn: boolean;
  activeSectionId?: string;
  activeSectionTitle?: string;
  selectedText?: string;
  onClose: () => void;
}

export const UnifiedShareMenu: React.FC<UnifiedShareMenuProps> = ({
  isOpen,
  isEn,
  activeSectionId,
  activeSectionTitle,
  selectedText = '',
  onClose
}) => {
  const [feedback, setFeedback] = useState<{ kind: 'success' | 'info' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setFeedback(null);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const canNativeShare = isWebShareSupported();
  const hasSelection = selectedText.trim().length > 0;
  const hasSection = Boolean(activeSectionId);
  const pageTitle = getPublicPageTitle();
  const pageUrl = getPublicArticleUrl();
  const sectionUrl = hasSection ? getPublicArticleUrl(activeSectionId) : '';
  const description = getShortPageDescription();

  const handleFeedback = (res: ShareActionResult, successMsg: string, fallbackCopy?: string) => {
    if (res.status === 'shared' || res.status === 'copied') {
      setFeedback({ kind: 'success', text: successMsg });
      return;
    }
    if (res.status === 'cancelled') {
      setFeedback({
        kind: 'info',
        text: isEn ? 'Sharing cancelled.' : 'Paylaşım iptal edildi.'
      });
      return;
    }
    setFeedback({
      kind: 'error',
      text:
        fallbackCopy ||
        (isEn
          ? 'Could not access clipboard or share sheet. You can copy from the address bar.'
          : 'Pano veya paylaşım penceresine erişilemedi. Adres çubuğundan kopyalayabilirsiniz.')
    });
  };

  const handleNativeSharePage = async () => {
    const res = await invokeNativeShare({
      title: pageTitle,
      text: description || pageTitle,
      url: pageUrl
    });
    if (res.status === 'unsupported') {
      const copyRes = await copySharePayload(pageUrl);
      handleFeedback(copyRes, isEn ? 'Link copied to clipboard.' : 'Sayfa bağlantısı kopyalandı.');
      return;
    }
    handleFeedback(res, isEn ? 'Shared via device.' : 'Cihaz üzerinden paylaşıldı.');
  };

  const handleCopyPageLink = async () => {
    const res = await copySharePayload(pageUrl);
    handleFeedback(res, isEn ? 'Page link copied.' : 'Sayfa bağlantısı kopyalandı.');
  };

  const handleCopySectionLink = async () => {
    if (!sectionUrl) return;
    const res = await copySharePayload(sectionUrl);
    handleFeedback(res, isEn ? 'Section link copied.' : 'Bölüm bağlantısı kopyalandı.');
  };

  const handleCopySelection = async () => {
    if (!hasSelection) return;
    const res = await copySharePayload(selectedText.trim());
    handleFeedback(res, isEn ? 'Selected text copied.' : 'Seçili metin kopyalandı.');
  };

  const handleCopySelectionWithSource = async () => {
    if (!hasSelection) return;
    const formatted = buildQuoteWithSource({
      text: selectedText,
      title: pageTitle,
      url: sectionUrl || pageUrl
    });
    const res = await copySharePayload(formatted);
    handleFeedback(res, isEn ? 'Quote with source copied.' : 'Kaynaklı alıntı kopyalandı.');
  };

  const handleNativeShareSelection = async () => {
    if (!hasSelection) return;
    const formatted = buildQuoteWithSource({
      text: selectedText,
      title: pageTitle,
      url: sectionUrl || pageUrl
    });
    const res = await invokeNativeShare({
      title: pageTitle,
      text: formatted,
      url: sectionUrl || pageUrl
    });
    if (res.status === 'unsupported') {
      const copyRes = await copySharePayload(formatted);
      handleFeedback(copyRes, isEn ? 'Quote with source copied.' : 'Kaynaklı alıntı kopyalandı.');
      return;
    }
    handleFeedback(res, isEn ? 'Excerpt shared.' : 'Alıntı paylaşıldı.');
  };

  return (
    <div
      data-reader-ui="true"
      className="fixed inset-0 z-50 sm:relative sm:inset-auto"
      role="dialog"
      aria-modal="false"
      aria-label={isEn ? 'Unified Share Menu' : 'Paylaşım Menüsü'}
    >
      <div
        className="fixed inset-0 bg-[#0F1C2E]/35 sm:bg-transparent"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-x-0 bottom-0 sm:absolute sm:inset-x-auto sm:right-0 sm:top-2 sm:bottom-auto w-full sm:w-[320px] bg-white text-[#0F1C2E] border-t sm:border border-[#D5DEE7] rounded-t-2xl sm:rounded-2xl shadow-xl p-4 space-y-3 z-10 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] sm:pb-4">
        <div className="flex items-center justify-between gap-2 border-b border-[#E9EEF3] pb-2">
          <span className="text-xs font-semibold uppercase tracking-wider font-mono text-[#1B2A41]">
            {isEn ? 'Share & Cite' : 'Paylaş & Kaynak Göster'}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEn ? 'Close share menu' : 'Paylaşım menüsünü kapat'}
            className="p-1.5 rounded-lg text-[#4E616E] hover:text-[#0F1C2E] hover:bg-[#F7F8F6] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-1.5">
          {canNativeShare && (
            <button
              type="button"
              onClick={handleNativeSharePage}
              className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-semibold flex items-center gap-2.5 transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Share via device' : 'Cihazla paylaş'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopyPageLink}
            className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#0F1C2E] text-xs font-medium flex items-center gap-2.5 transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
            <span>{isEn ? 'Copy page link' : 'Sayfa bağlantısını kopyala'}</span>
          </button>

          {hasSection && (
            <button
              type="button"
              onClick={handleCopySectionLink}
              className="w-full min-h-[40px] px-3 py-2 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#0F1C2E] text-xs font-medium flex items-center gap-2.5 transition-colors cursor-pointer text-left"
            >
              <Link2 className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
              <span className="truncate">
                {isEn
                  ? `Copy section link${activeSectionTitle ? `: ${activeSectionTitle}` : ''}`
                  : `Bölüm bağlantısını kopyala${activeSectionTitle ? `: ${activeSectionTitle}` : ''}`}
              </span>
            </button>
          )}

          {hasSelection && (
            <div className="pt-2 mt-2 border-t border-[#E9EEF3] space-y-1.5">
              <div className="text-[10px] font-mono uppercase tracking-wider text-[#566A77] px-1">
                {isEn ? 'Selected Passage' : 'Seçili Metin'}
              </div>
              <button
                type="button"
                onClick={handleCopySelection}
                className="w-full min-h-[38px] px-3 py-1.5 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#0F1C2E] text-xs font-medium flex items-center gap-2.5 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
                <span>{isEn ? 'Copy selected text' : 'Seçili metni kopyala'}</span>
              </button>
              <button
                type="button"
                onClick={handleCopySelectionWithSource}
                className="w-full min-h-[38px] px-3 py-1.5 rounded-xl bg-[#FAF8F3] hover:bg-[#F2ECE0] border border-[#E3D9C6] text-[#0F1C2E] text-xs font-medium flex items-center gap-2.5 cursor-pointer"
              >
                <Quote className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
                <span>{isEn ? 'Copy with source' : 'Kaynakla kopyala'}</span>
              </button>
              {canNativeShare && (
                <button
                  type="button"
                  onClick={handleNativeShareSelection}
                  className="w-full min-h-[38px] px-3 py-1.5 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#0F1C2E] text-xs font-medium flex items-center gap-2.5 cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
                  <span>{isEn ? 'Share selected text' : 'Seçili metni paylaş'}</span>
                </button>
              )}
            </div>
          )}
        </div>

        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`px-3 py-2 rounded-xl text-xs flex items-center gap-2 ${
              feedback.kind === 'success'
                ? 'bg-[#eff7f2] border border-[#bfd9c8] text-[#1f5737]'
                : feedback.kind === 'error'
                  ? 'bg-[#fdf3f2] border border-[#ebcbc8] text-[#8c2d29]'
                  : 'bg-[#F7F8F6] border border-[#D5DEE7] text-[#4E616E]'
            }`}
          >
            {feedback.kind === 'success' && <Check className="w-3.5 h-3.5 shrink-0" />}
            <span>{feedback.text}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default UnifiedShareMenu;
