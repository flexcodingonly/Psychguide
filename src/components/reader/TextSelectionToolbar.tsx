import React, { useEffect, useState } from 'react';
import { Check, Copy, Highlighter, Quote, Share2 } from 'lucide-react';
import { isWebShareSupported } from '../../utils/shareUtils';

interface TextSelectionToolbarProps {
  isEn: boolean;
  selectedText: string;
  selectionRect: { top: number; left: number; width: number } | null;
  onHighlight: () => void;
  onCopy: () => Promise<boolean>;
  onCopyWithSource: () => Promise<boolean>;
  onShare: () => Promise<void>;
}

export const TextSelectionToolbar: React.FC<TextSelectionToolbarProps> = ({
  isEn,
  selectedText,
  selectionRect,
  onHighlight,
  onCopy,
  onCopyWithSource,
  onShare
}) => {
  const [feedback, setFeedback] = useState<'highlighted' | 'copied' | 'quoted' | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      if (typeof window === 'undefined') return;
      const coarse =
        typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
      setIsMobileViewport(coarse || window.innerWidth < 768);
    };
    checkViewport();
    window.addEventListener('resize', checkViewport, { passive: true });
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    setFeedback(null);
  }, [selectedText]);

  if (!selectedText.trim() || !selectionRect) return null;

  const canShare = isWebShareSupported();

  // Desktop clamp near top of selection; Mobile anchored safely at bottom so iOS/Android native callout isn't covered
  const desktopStyle: React.CSSProperties | undefined = !isMobileViewport
    ? (() => {
        const vw = typeof window !== 'undefined' ? window.innerWidth : 1024;
        const centerX = selectionRect.left + selectionRect.width / 2;
        const clampedX = Math.max(175, Math.min(vw - 175, centerX));
        const top = Math.max(76, selectionRect.top - 52);
        return {
          top: `${top}px`,
          left: `${clampedX}px`,
          transform: 'translateX(-50%)'
        };
      })()
    : undefined;

  return (
    <div
      data-reader-ui="true"
      role="toolbar"
      aria-label={isEn ? 'Selection actions' : 'Seçim araçları'}
      style={desktopStyle}
      className={`fixed z-50 bg-[#101C2D] text-white border border-[#34465C] rounded-xl shadow-xl px-1.5 py-1 flex items-center gap-0.5 print:hidden ${
        isMobileViewport
          ? 'left-1/2 -translate-x-1/2 bottom-[calc(0.9rem+env(safe-area-inset-bottom,0px))] max-w-[calc(100vw-1.5rem)] overflow-x-auto scrollbar-none'
          : ''
      }`}
      onMouseDown={(e) => e.preventDefault()}
    >
      <button
        type="button"
        onClick={() => {
          onHighlight();
          setFeedback('highlighted');
        }}
        className="min-h-[34px] px-2.5 py-1 rounded-lg hover:bg-white/12 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
      >
        {feedback === 'highlighted' ? (
          <Check className="w-3.5 h-3.5 text-[#D4AF63]" />
        ) : (
          <Highlighter className="w-3.5 h-3.5 text-[#D4AF63]" />
        )}
        <span>{isEn ? 'Highlight' : 'Vurgula'}</span>
      </button>

      <span className="w-px h-4 bg-white/15" aria-hidden="true" />

      <button
        type="button"
        onClick={async () => {
          const ok = await onCopy();
          if (ok) setFeedback('copied');
        }}
        className="min-h-[34px] px-2.5 py-1 rounded-lg hover:bg-white/12 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
      >
        {feedback === 'copied' ? (
          <Check className="w-3.5 h-3.5 text-[#22c55e]" />
        ) : (
          <Copy className="w-3.5 h-3.5 text-[#CBD5E1]" />
        )}
        <span>{isEn ? 'Copy' : 'Kopyala'}</span>
      </button>

      <button
        type="button"
        onClick={async () => {
          const ok = await onCopyWithSource();
          if (ok) setFeedback('quoted');
        }}
        className="min-h-[34px] px-2.5 py-1 rounded-lg hover:bg-white/12 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
      >
        {feedback === 'quoted' ? (
          <Check className="w-3.5 h-3.5 text-[#22c55e]" />
        ) : (
          <Quote className="w-3.5 h-3.5 text-[#CBD5E1]" />
        )}
        <span>{isEn ? 'Quote with Source' : 'Kaynakla Alıntıla'}</span>
      </button>

      {canShare && (
        <button
          type="button"
          onClick={onShare}
          className="min-h-[34px] px-2.5 py-1 rounded-lg hover:bg-white/12 text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
        >
          <Share2 className="w-3.5 h-3.5 text-[#CBD5E1]" />
          <span>{isEn ? 'Share' : 'Paylaş'}</span>
        </button>
      )}
    </div>
  );
};

export default TextSelectionToolbar;
