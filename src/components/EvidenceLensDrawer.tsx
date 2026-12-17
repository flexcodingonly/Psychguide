import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Microscope,
  Network,
  ShieldAlert,
  ShieldCheck
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import {
  buildEvidenceLensItems,
  EvidenceLensInput,
  PUBLICATION_TYPE_LABELS,
  VERIFICATION_STATE_LABELS
} from '../utils/evidenceLensAdapter';
import { formatDoiHref, formatPmidHref } from './AcademicCitationBadge';

export interface EvidenceLensDrawerProps extends Omit<EvidenceLensInput, 'isEn'> {
  contextTitle?: string;
  constellationNodeId?: string;
  onOpenConstellation?: (nodeId?: string) => void;
  theme?: 'light' | 'dark';
  defaultOpen?: boolean;
  compactLabel?: boolean;
}

export const EvidenceLensDrawer: React.FC<EvidenceLensDrawerProps> = ({
  contextTitle,
  constellationNodeId,
  onOpenConstellation,
  theme = 'light',
  defaultOpen = false,
  compactLabel = false,
  references,
  refIds,
  guidelineIds,
  studyIds,
  regulatoryUpdates,
  explicitEvidenceCertainty,
  explicitRecommendationStrength,
  explicitGuidelineIdLabel
}) => {
  const { isEn } = useLanguage();
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const items = useMemo(
    () =>
      buildEvidenceLensItems({
        references,
        refIds,
        guidelineIds,
        studyIds,
        regulatoryUpdates,
        explicitEvidenceCertainty,
        explicitRecommendationStrength,
        explicitGuidelineIdLabel,
        isEn
      }),
    [
      references,
      refIds,
      guidelineIds,
      studyIds,
      regulatoryUpdates,
      explicitEvidenceCertainty,
      explicitRecommendationStrength,
      explicitGuidelineIdLabel,
      isEn
    ]
  );

  if (items.length === 0) return null;

  const isDark = theme === 'dark';

  const wrapperCls = isDark
    ? 'rounded-xl border border-[#29354B] bg-[#0B1324]'
    : 'rounded-xl border border-[#D5DEE7] bg-[#F7F8F6]';

  const triggerCls = isDark
    ? 'w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between gap-3 text-left text-xs text-[#E2E8F0] hover:bg-[#111C33] rounded-xl transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] cursor-pointer'
    : 'w-full min-h-[44px] px-4 py-2.5 flex items-center justify-between gap-3 text-left text-xs text-[#0F1C2E] hover:bg-[#E9EEF3]/70 rounded-xl transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A41] cursor-pointer';

  const cardCls = isDark
    ? 'p-3.5 rounded-xl bg-[#111C33] border border-[#29354B] space-y-2'
    : 'p-3.5 rounded-xl bg-white border border-[#D5DEE7] space-y-2';

  const labelMuted = isDark ? 'text-[#94A3B8]' : 'text-[#566A77]';
  const titleCls = isDark ? 'text-[#F8FAFC]' : 'text-[#0F1C2E]';
  const bodyCls = isDark ? 'text-[#CBD5E1]' : 'text-[#3B4E5C]';
  const linkCls = isDark
    ? 'text-[#22D3EE] hover:text-[#67E8F9] focus-visible:ring-[#22D3EE]'
    : 'text-[#1B2A41] hover:underline focus-visible:ring-[#1B2A41]';

  return (
    <div className={wrapperCls}>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((v) => !v)}
        className={triggerCls}
      >
        <span className="inline-flex items-center gap-2 min-w-0">
          <Microscope
            className={`w-4 h-4 shrink-0 ${isDark ? 'text-[#22D3EE]' : 'text-[#1B2A41]'}`}
            aria-hidden="true"
          />
          <span className="font-semibold tracking-tight truncate">
            {isEn ? 'Evidence Lens' : 'Kanıt Merceği'}
            {!compactLabel && contextTitle ? ` · ${contextTitle}` : ''}
          </span>
        </span>

        <span className="inline-flex items-center gap-2 shrink-0 font-mono text-[11px] tabular-nums">
          <span className={labelMuted}>
            {items.length} {isEn ? (items.length === 1 ? 'source' : 'sources') : 'kaynak'}
          </span>
          {isOpen ? (
            <ChevronUp className={`w-4 h-4 ${labelMuted}`} aria-hidden="true" />
          ) : (
            <ChevronDown className={`w-4 h-4 ${labelMuted}`} aria-hidden="true" />
          )}
        </span>
      </button>

      {isOpen && (
        <div
          className={`px-4 pb-4 pt-2 space-y-3 border-t ${
            isDark ? 'border-[#29354B]' : 'border-[#D5DEE7]'
          }`}
        >
          {/* Methodological Honesty Notice & Constellation Handoff */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] leading-relaxed">
            <p className={labelMuted}>
              <strong className={titleCls}>
                {isEn ? 'Verification Boundary: ' : 'Doğrulama Sınırı: '}
              </strong>
              {isEn
                ? 'Bibliographic matching is separated from clinical review. Evidence certainty and recommendation strength are displayed only when explicitly documented.'
                : 'Bibliyografik eşleşme klinik incelemeden ayrı tutulur; kanıt kesinliği ve öneri gücü yalnızca kaynakta açıkça belgelenmişse gösterilir.'}
            </p>

            {onOpenConstellation && constellationNodeId && (
              <button
                type="button"
                onClick={() => onOpenConstellation(constellationNodeId)}
                className={`min-h-[36px] px-3 py-1.5 rounded-lg border font-medium inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 ${
                  isDark
                    ? 'bg-[#172542] border-[#334155] text-[#22D3EE] hover:border-[#22D3EE] focus-visible:ring-[#22D3EE]'
                    : 'bg-white border-[#D5DEE7] text-[#1B2A41] hover:bg-[#E9EEF3] focus-visible:ring-[#1B2A41]'
                }`}
              >
                <Network className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{isEn ? 'View in Evidence Constellation' : 'Kanıt Ağında Gör'}</span>
              </button>
            )}
          </div>

          {/* Structured Source Cards */}
          <div className="space-y-2.5">
            {items.map((item) => {
              const typeLabel = PUBLIC_TYPE_HELPER(item.publicationType, isEn);
              const verMeta = VERIFICATION_STATE_LABELS[item.verificationStatus];
              const doiHref = item.doi ? formatDoiHref(item.doi) : undefined;
              const pmidHref = item.pmid ? formatPmidHref(item.pmid) : undefined;

              return (
                <article key={item.id} className={cardCls}>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <div className={`flex flex-wrap items-center gap-1.5 font-mono ${labelMuted}`}>
                      <span className={`font-semibold ${titleCls}`}>{typeLabel}</span>
                      {item.guidelineIdentifier && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.guidelineIdentifier}</span>
                        </>
                      )}
                      {item.publicationYear && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{item.publicationYear}</span>
                        </>
                      )}
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 font-medium text-[11px] ${
                        item.verificationStatus === 'bibliographic_verified'
                          ? isDark
                            ? 'text-[#34D399]'
                            : 'text-[#1f5737]'
                          : item.verificationStatus === 'pending_full_text_review'
                          ? isDark
                            ? 'text-[#67E8F9]'
                            : 'text-[#1B2A41]'
                          : isDark
                          ? 'text-[#FCD34D]'
                          : 'text-[#6d4b0f]'
                      }`}
                    >
                      {item.verificationStatus === 'bibliographic_verified' ? (
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      ) : (
                        <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{isEn ? verMeta.en : verMeta.tr}</span>
                    </span>
                  </div>

                  <h4 className={`font-serif font-semibold text-sm leading-snug ${titleCls}`}>
                    {item.sourceTitle}
                  </h4>

                  {item.organizationOrAuthors && (
                    <div className={`text-xs ${bodyCls}`}>{item.organizationOrAuthors}</div>
                  )}

                  {item.rawCitation && item.rawCitation !== item.sourceTitle && (
                    <div className={`text-[11.5px] leading-relaxed ${labelMuted}`}>
                      {isEn ? 'Citation context: ' : 'Atıf metni: '}
                      {item.rawCitation}
                    </div>
                  )}

                  <div
                    className={`grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t text-[11px] ${
                      isDark ? 'border-[#29354B]' : 'border-[#E9EEF3]'
                    }`}
                  >
                    <div>
                      <span className={`font-mono uppercase tracking-wider text-[10px] block ${labelMuted}`}>
                        {isEn ? 'Evidence Classification' : 'Kanıt Sınıflandırması'}
                      </span>
                      <span className={item.evidenceClassification ? titleCls : labelMuted}>
                        {item.evidenceClassification ||
                          (isEn
                            ? 'Not documented (never inferred from publication type)'
                            : 'Belgelenmemiş (yayın türünden çıkarım yapılmaz)')}
                      </span>
                    </div>

                    <div>
                      <span className={`font-mono uppercase tracking-wider text-[10px] block ${labelMuted}`}>
                        {isEn ? 'Recommendation Strength' : 'Öneri Gücü'}
                      </span>
                      <span className={item.recommendationStrength ? titleCls : labelMuted}>
                        {item.recommendationStrength ||
                          (isEn
                            ? 'Not documented for this citation'
                            : 'Bu kayıt için ayrıca derecelendirilmedi')}
                      </span>
                    </div>
                  </div>

                  <p className={`text-[11px] ${labelMuted}`}>
                    {isEn ? item.verificationScopeNoteEn : item.verificationScopeNoteTr}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
                    <div className="flex flex-wrap items-center gap-3 font-mono">
                      {doiHref && (
                        <a
                          href={doiHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 min-h-[32px] underline-offset-4 focus-visible:outline-none focus-visible:ring-2 rounded ${linkCls}`}
                        >
                          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>DOI: {item.doi}</span>
                        </a>
                      )}
                      {pmidHref && item.pmid && (
                        <a
                          href={pmidHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 min-h-[32px] underline-offset-4 focus-visible:outline-none focus-visible:ring-2 rounded ${linkCls}`}
                        >
                          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>PMID: {item.pmid}</span>
                        </a>
                      )}
                      {item.officialUrl && item.officialUrl !== doiHref && item.officialUrl !== pmidHref && (
                        <a
                          href={item.officialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1 min-h-[32px] underline-offset-4 focus-visible:outline-none focus-visible:ring-2 rounded ${linkCls}`}
                        >
                          <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                          <span>{isEn ? 'Official Publisher / Source' : 'Resmî Yayıncı / Kaynak'}</span>
                        </a>
                      )}
                      {item.isbn && <span className={labelMuted}>ISBN: {item.isbn}</span>}
                    </div>

                    {onOpenConstellation && item.constellationNodeId && (
                      <button
                        type="button"
                        onClick={() => onOpenConstellation(item.constellationNodeId)}
                        className={`inline-flex items-center gap-1 min-h-[32px] font-medium cursor-pointer underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 rounded ${linkCls}`}
                      >
                        <Network className="w-3 h-3 shrink-0" aria-hidden="true" />
                        <span>{isEn ? 'Constellation' : 'Kanıt Ağı'}</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

function PUBLIC_TYPE_HELPER(
  type: keyof typeof PUBLICATION_TYPE_LABELS,
  isEn: boolean
): string {
  const entry = PUBLICATION_TYPE_LABELS[type];
  return isEn ? entry.en : entry.tr;
}
