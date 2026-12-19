import React, { useEffect, useState } from 'react';
import { Check, ChevronDown, ChevronUp, Link2, List } from 'lucide-react';
import { ReaderHeadingItem } from '../../utils/readerHeadings';
import { copySharePayload, getPublicArticleUrl } from '../../utils/shareUtils';

interface SmartTableOfContentsProps {
  headings: ReaderHeadingItem[];
  activeId: string;
  isEn: boolean;
  isDarkPortal: boolean;
  onSelectHeading: (id: string) => void;
}

export const SmartTableOfContents: React.FC<SmartTableOfContentsProps> = ({
  headings,
  activeId,
  isEn,
  isDarkPortal,
  onSelectHeading
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedAnchorId, setCopiedAnchorId] = useState<string | null>(null);

  useEffect(() => {
    setIsOpen(false);
  }, [headings.length]);

  if (headings.length < 3) return null;

  const activeHeading = headings.find((h) => h.id === activeId) || headings[0];

  const handleCopySectionLink = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const url = getPublicArticleUrl(id);
    const res = await copySharePayload(url);
    if (res.status === 'copied') {
      setCopiedAnchorId(id);
      setTimeout(() => setCopiedAnchorId(null), 1500);
    }
  };

  return (
    <nav
      data-reader-ui="true"
      aria-label={isEn ? 'Table of contents' : 'İçindekiler'}
      className={`rounded-xl border transition-colors ${
        isDarkPortal
          ? 'bg-white/5 border-white/15 text-white'
          : 'bg-white border-[#D5DEE7] text-[#0F1C2E]'
      }`}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full min-h-[42px] px-3.5 py-2 flex items-center justify-between gap-3 text-left cursor-pointer"
      >
        <div className="flex items-center gap-2 min-w-0">
          <List className={`w-3.5 h-3.5 shrink-0 ${isDarkPortal ? 'text-[#D4AF63]' : 'text-[#1B2A41]'}`} />
          <span className={`text-[11px] font-mono uppercase tracking-wider shrink-0 ${isDarkPortal ? 'text-white/75' : 'text-[#566A77]'}`}>
            {isEn ? 'Contents' : 'İçindekiler'}
          </span>
          {activeHeading && (
            <span className={`text-xs font-medium truncate ${isDarkPortal ? 'text-white' : 'text-[#0F1C2E]'}`}>
              · {activeHeading.text}
            </span>
          )}
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 shrink-0 opacity-75" />
        ) : (
          <ChevronDown className="w-4 h-4 shrink-0 opacity-75" />
        )}
      </button>

      {isOpen && (
        <div
          className={`px-2.5 pb-2.5 pt-1 border-t max-h-64 overflow-y-auto space-y-0.5 ${
            isDarkPortal ? 'border-white/10' : 'border-[#E9EEF3]'
          }`}
        >
          {headings.map((h) => {
            const isActive = h.id === activeId;
            return (
              <div
                key={h.id}
                className={`flex items-center justify-between gap-1 rounded-lg px-2 py-1 ${
                  isActive
                    ? isDarkPortal
                      ? 'bg-white/12 text-white font-semibold'
                      : 'bg-[#E9EEF3] text-[#1B2A41] font-semibold'
                    : isDarkPortal
                      ? 'text-white/80 hover:bg-white/8'
                      : 'text-[#3B4E5C] hover:bg-[#F7F8F6]'
                } ${h.level === 3 ? 'pl-5' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => {
                    onSelectHeading(h.id);
                    setIsOpen(false);
                  }}
                  className="flex-1 text-left text-xs leading-snug py-1 cursor-pointer truncate"
                >
                  {h.text}
                </button>
                <button
                  type="button"
                  onClick={(e) => handleCopySectionLink(e, h.id)}
                  aria-label={
                    isEn ? `Copy link to section: ${h.text}` : `Bölüm bağlantısını kopyala: ${h.text}`
                  }
                  title={isEn ? 'Copy section link' : 'Bölüm bağlantısını kopyala'}
                  className="p-1.5 rounded hover:bg-black/10 shrink-0 cursor-pointer"
                >
                  {copiedAnchorId === h.id ? (
                    <Check className="w-3.5 h-3.5 text-[#22c55e]" />
                  ) : (
                    <Link2 className="w-3.5 h-3.5 opacity-70" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </nav>
  );
};

export default SmartTableOfContents;
