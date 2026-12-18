import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  HelpCircle
} from 'lucide-react';
import type { AppLanguage, NavSection, UserPortalMode } from '../types';
import { isFavorite, toggleFavorite } from '../utils/userPreferences';
import { VerifiedFreshnessTag } from './VerifiedFreshnessTag';

export interface PremiumTermFaqItem {
  question: string;
  answer: string;
}

export interface PremiumTermCrossLink {
  label: string;
  href: string;
  portal: UserPortalMode;
  section?: NavSection;
  targetId?: string;
}

export interface PremiumTermReference {
  label: string;
  url: string;
}

export interface PremiumTermAdjacentLink {
  label: string;
  href: string;
  onNavigate: () => void;
}

export interface PremiumTermPageProps {
  lang: AppLanguage;
  collectionLabel: string;
  domainLabel: string;
  classificationLabel: string;
  reviewStatusLabel: string;
  indexCode?: string;
  title: string;
  counterpartTitle?: string;
  aliases?: readonly string[];
  summaryParagraphs: readonly string[];
  framingHeading: string;
  framingBody: string;
  addendum?: {
    heading: string;
    badge: string;
    query?: string;
    body: string;
  };
  faqs?: readonly PremiumTermFaqItem[];
  crossLinks?: readonly PremiumTermCrossLink[];
  references?: readonly PremiumTermReference[];
  emptyReferencesNote?: string;
  editorialNotice: string;
  routePath: string;
  bookmarkConfig: {
    id: string;
    title: string;
    subtitle: string;
    portal: UserPortalMode;
    targetId?: string;
  };
  breadcrumbs: ReadonlyArray<{
    label: string;
    href: string;
    onNavigate: () => void;
  }>;
  prevLink?: PremiumTermAdjacentLink;
  nextLink?: PremiumTermAdjacentLink;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
}

function isPlainLeftClick(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0;
}

export const PremiumTermPage: React.FC<PremiumTermPageProps> = ({
  lang,
  collectionLabel,
  domainLabel,
  classificationLabel,
  reviewStatusLabel,
  indexCode,
  title,
  counterpartTitle,
  aliases,
  summaryParagraphs,
  framingHeading,
  framingBody,
  addendum,
  faqs = [],
  crossLinks = [],
  references = [],
  emptyReferencesNote,
  editorialNotice,
  routePath,
  bookmarkConfig,
  breadcrumbs,
  prevLink,
  nextLink,
  onNavigatePortal
}) => {
  const isEn = lang === 'en';
  const [favTick, setFavTick] = useState(0);
  const saved = favTick >= 0 && isFavorite(bookmarkConfig.id);

  const handleToggleBookmark = () => {
    toggleFavorite({
      id: bookmarkConfig.id,
      title: bookmarkConfig.title,
      subtitle: bookmarkConfig.subtitle,
      category: 'merak',
      portal: bookmarkConfig.portal,
      targetId: bookmarkConfig.targetId
    });
    setFavTick((t) => t + 1);
  };

  return (
    <div className="bg-[#101C2D] text-[#F3F1EA] rounded-xl sm:rounded-2xl border border-[#34465C] ring-1 ring-inset ring-white/[0.04] p-4 sm:p-8 lg:p-10 space-y-6 overflow-x-hidden min-w-0">
      {/* Top Bar: Breadcrumbs & Bookmark */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#34465C]">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.href + idx}>
              {idx > 0 && (
                <span className="text-[#566A82]" aria-hidden="true">
                  /
                </span>
              )}
              <a
                href={crumb.href}
                onClick={(e) => {
                  if (!isPlainLeftClick(e)) return;
                  e.preventDefault();
                  crumb.onNavigate();
                }}
                className={`min-h-[38px] inline-flex items-center gap-1.5 font-medium transition-colors ${
                  idx === 0
                    ? 'text-[#D4AF63] hover:text-[#E8CC88]'
                    : 'text-[#A9BBD1] hover:text-[#F3F1EA]'
                }`}
              >
                {idx === 0 && <ArrowLeft className="w-3.5 h-3.5" />}
                <span>{crumb.label}</span>
              </a>
            </React.Fragment>
          ))}
        </div>

        <button
          type="button"
          onClick={handleToggleBookmark}
          aria-pressed={saved}
          className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF63] ${
            saved
              ? 'bg-[#D4AF63] text-[#101C2D] border-[#D4AF63]'
              : 'bg-[#18283D] text-[#F3F1EA] border-[#34465C] hover:border-[#D4AF63]/60'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" />
          <span>{saved ? (isEn ? 'Saved' : 'Kaydedildi') : isEn ? 'Save' : 'Kaydet'}</span>
        </button>
      </div>

      {/* Main Academic Navy Article */}
      <article className="bg-[#18283D] border border-[#34465C] rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-[#A9BBD1]">
          <span className="font-mono uppercase tracking-[0.09em] text-[#D4AF63]">
            {collectionLabel}
          </span>
          {indexCode && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-[#F3F1EA]">{indexCode}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{domainLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="px-2.5 py-0.5 rounded-md bg-[#101C2D] border border-[#D4AF63]/40 text-[#E8CC88] font-medium">
            {reviewStatusLabel}
          </span>
        </div>

        <div className="space-y-1.5">
          <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-4xl leading-tight text-[#F3F1EA] [text-wrap:balance]">
            {title}
          </h1>
          {counterpartTitle && (
            <p className="text-sm text-[#A9BBD1]">
              <span>{isEn ? 'Turkish term:' : 'İngilizce karşılığı:'}</span>{' '}
              <span className="text-[#E8CC88] font-medium">{counterpartTitle}</span>
            </p>
          )}
          {aliases && aliases.length > 0 && (
            <p className="text-xs text-[#A9BBD1]">
              <span>{isEn ? 'Related terms:' : 'İlişkili terimler:'}</span>{' '}
              <span className="text-[#D8E2EE]">{aliases.join(', ')}</span>
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-[#34465C]/80 space-y-4">
          {summaryParagraphs.map((paragraph, idx) => (
            <p
              key={idx}
              className="text-base sm:text-[17px] leading-relaxed text-[#F3F1EA] max-w-3xl"
            >
              {paragraph}
            </p>
          ))}

          <div className="rounded-xl border border-[#34465C] bg-[#101C2D]/75 p-4 space-y-1.5 max-w-3xl">
            <div className="text-xs font-semibold uppercase tracking-[0.08em] text-[#D4AF63]">
              {framingHeading}
            </div>
            <p className="text-xs sm:text-sm text-[#D8E2EE] leading-relaxed">{framingBody}</p>
          </div>

          {addendum && (
            <div className="rounded-xl border border-[#D4AF63]/35 bg-[#101C2D]/75 p-4 space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="font-semibold uppercase tracking-[0.08em] text-[#D4AF63]">
                  {addendum.heading}
                </span>
                <span className="text-[#A9BBD1]">{addendum.badge}</span>
              </div>
              {addendum.query && (
                <p className="text-xs font-medium text-[#E8CC88]">{addendum.query}</p>
              )}
              <p className="text-xs sm:text-sm text-[#D8E2EE] leading-relaxed">{addendum.body}</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-[#34465C]/80 text-xs">
          <div>
            <div className="text-[#A9BBD1]">
              {isEn ? 'Conceptual Domain' : 'Kavramsal Alan'}
            </div>
            <div className="mt-0.5 font-medium text-[#F3F1EA]">{domainLabel}</div>
          </div>
          <div>
            <div className="text-[#A9BBD1]">
              {isEn ? 'Clinical Scope' : 'Klinik Çerçeve'}
            </div>
            <div className="mt-0.5 font-medium text-[#F3F1EA]">{classificationLabel}</div>
          </div>
          <div>
            <div className="text-[#A9BBD1]">
              {isEn ? 'Publication & Review' : 'Yayın ve İnceleme'}
            </div>
            <div className="mt-0.5 font-medium text-[#D4AF63]">{reviewStatusLabel}</div>
          </div>
        </div>

        <VerifiedFreshnessTag routePath={routePath} className="text-[#A9BBD1]" />
      </article>

      {/* FAQs */}
      {faqs.length > 0 && (
        <section
          aria-labelledby="premium-term-faq-heading"
          className="bg-[#18283D] border border-[#34465C] rounded-2xl p-5 sm:p-6 space-y-3"
        >
          <h2
            id="premium-term-faq-heading"
            className="font-serif text-lg font-semibold text-[#F3F1EA] flex items-center gap-2"
          >
            <HelpCircle className="w-4 h-4 text-[#D4AF63]" />
            <span>
              {isEn
                ? 'Common Questions & Clinical Clarification'
                : 'Sık Sorulanlar ve Kavramsal Netlik'}
            </span>
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#34465C]/80 bg-[#101C2D]/65 p-4 space-y-1.5"
              >
                <div className="text-sm font-medium text-[#E8CC88]">{faq.question}</div>
                <p className="text-xs sm:text-sm text-[#D8E2EE] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Cross-Links */}
      {crossLinks.length > 0 && (
        <section className="bg-[#18283D] border border-[#34465C] rounded-2xl p-5 sm:p-6 space-y-3">
          <h2 className="font-serif text-lg font-semibold text-[#F3F1EA]">
            {isEn ? 'Related Concepts Across TRPsych Labs' : 'TRPsych Labs İçinde İlgili Başlıklar'}
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {crossLinks.map((link, idx) => (
              <a
                key={`${link.href}-${idx}`}
                href={link.href}
                onClick={(e) => {
                  if (!isPlainLeftClick(e)) return;
                  e.preventDefault();
                  onNavigatePortal(link.portal, link.section, link.targetId);
                }}
                className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#101C2D] hover:bg-[#22354E] border border-[#34465C] hover:border-[#D4AF63]/60 text-xs font-medium text-[#F3F1EA] inline-flex items-center gap-2 transition-colors"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF63]" />
              </a>
            ))}
          </div>
        </section>
      )}

      {/* References or Honest Unmapped Notice */}
      <section className="bg-[#18283D] border border-[#34465C] rounded-2xl p-5 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-serif text-lg font-semibold text-[#F3F1EA]">
            {isEn ? 'Academic Context & References' : 'Akademik Çerçeve ve Kaynak Durumu'}
          </h2>
          <span className="text-xs font-mono text-[#A9BBD1]">
            {references.length > 0
              ? isEn
                ? 'Line-by-line claim verification pending'
                : 'Satır içi iddia doğrulaması bekleniyor'
              : isEn
                ? 'Under Development'
                : 'Geliştiriliyor'}
          </span>
        </div>

        {references.length > 0 ? (
          <div className="space-y-2.5">
            {references.map((ref, idx) => (
              <a
                key={`${ref.url}-${idx}`}
                href={ref.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#101C2D] border border-[#34465C] hover:border-[#D4AF63]/60 px-4 py-3 text-xs transition-colors"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="font-semibold text-[#E8CC88]">{ref.label}</div>
                  <div className="text-[11px] text-[#A9BBD1] truncate max-w-xl">{ref.url}</div>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-[#D4AF63] shrink-0" />
              </a>
            ))}
          </div>
        ) : (
          <p className="text-xs sm:text-sm text-[#A9BBD1] leading-relaxed">
            {emptyReferencesNote ||
              (isEn
                ? 'Dedicated primary source verification for this entry is currently under editorial development.'
                : 'Bu maddeye özgü birincil akademik kaynak doğrulaması ve literatür eşleştirmesi geliştirilme aşamasındadır.')}
          </p>
        )}
      </section>

      {/* Editorial Notice */}
      <div
        role="note"
        className="rounded-xl border border-[#D4AF63]/30 bg-[#18283D] px-4 py-3 text-xs leading-relaxed text-[#D8E2EE]"
      >
        <span className="font-semibold text-[#D4AF63]">
          {isEn ? 'Pending Physician Review:' : 'Hekim İncelemesi Bekliyor:'}
        </span>{' '}
        {editorialNotice}
      </div>

      {/* Previous / Next Concept Navigation */}
      {(prevLink || nextLink) && (
        <nav
          aria-label={isEn ? 'Adjacent concepts' : 'Önceki ve sonraki kavram'}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        >
          {prevLink ? (
            <a
              href={prevLink.href}
              onClick={(e) => {
                if (!isPlainLeftClick(e)) return;
                e.preventDefault();
                prevLink.onNavigate();
              }}
              className="flex items-center gap-3 p-4 rounded-xl bg-[#18283D] border border-[#34465C] hover:border-[#D4AF63]/60 transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-[#D4AF63] shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] text-[#A9BBD1]">
                  {isEn ? 'Previous Concept' : 'Önceki Kavram'}
                </div>
                <div className="text-sm font-medium text-[#F3F1EA] truncate">
                  {prevLink.label}
                </div>
              </div>
            </a>
          ) : (
            <div />
          )}

          {nextLink && (
            <a
              href={nextLink.href}
              onClick={(e) => {
                if (!isPlainLeftClick(e)) return;
                e.preventDefault();
                nextLink.onNavigate();
              }}
              className="flex items-center justify-between gap-3 p-4 rounded-xl bg-[#18283D] border border-[#34465C] hover:border-[#D4AF63]/60 transition-colors text-right"
            >
              <div className="min-w-0 flex-1">
                <div className="text-[11px] text-[#A9BBD1]">
                  {isEn ? 'Next Concept' : 'Sonraki Kavram'}
                </div>
                <div className="text-sm font-medium text-[#F3F1EA] truncate">
                  {nextLink.label}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#D4AF63] shrink-0" />
            </a>
          )}
        </nav>
      )}
    </div>
  );
};
