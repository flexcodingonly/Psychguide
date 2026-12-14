import React from 'react';
import { ExternalLink, ShieldCheck, Clock, AlertCircle } from 'lucide-react';
import type {
  SourcePublicationStatus,
  SourceVerificationStatus
} from '../types';
import { useLanguage } from '../i18n/LanguageContext';

export interface AcademicCitationLinksProps {
  doi?: string;
  pmid?: string;
  isbn?: string;
  url?: string;
  urlLabel?: string;
  extraLinks?: { label: string; url: string; kind?: 'doi' | 'pmid' | 'publisher' }[];
}

export function formatDoiHref(doiOrUrl: string): string {
  const trimmed = doiOrUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://doi.org/${trimmed.replace(/^doi:\s*/i, '')}`;
}

export function formatPmidHref(pmid: string): string {
  const clean = pmid.replace(/[^0-9]/g, '');
  return `https://pubmed.ncbi.nlm.nih.gov/${clean}/`;
}

export const AcademicCitationLinks: React.FC<AcademicCitationLinksProps> = ({
  doi,
  pmid,
  isbn,
  url,
  urlLabel,
  extraLinks
}) => {
  const { isEn } = useLanguage();
  const normalizedUrl = url?.trim();
  const doiHref = doi ? formatDoiHref(doi) : undefined;
  const pmidHref = pmid ? formatPmidHref(pmid) : undefined;

  const hasExplicitLinks = Boolean(
    doiHref || pmidHref || normalizedUrl || (extraLinks && extraLinks.length > 0) || isbn
  );

  if (!hasExplicitLinks) {
    return (
      <span className="text-[11px] text-[#566A77]">
        {isEn ? 'Official Publication Record' : 'Resmi Yayın Kaydı'}
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-2 text-[11px]">
      {doiHref && (
        <a
          href={doiHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] font-mono transition-colors"
        >
          <ExternalLink className="w-3 h-3 shrink-0" />
          <span>DOI{doi && !/^https?:/i.test(doi) ? `: ${doi}` : ''}</span>
        </a>
      )}

      {pmidHref && pmid && (
        <a
          href={pmidHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] font-mono transition-colors"
        >
          <ExternalLink className="w-3 h-3 shrink-0" />
          <span>PMID: {pmid.replace(/[^0-9]/g, '')}</span>
        </a>
      )}

      {normalizedUrl && normalizedUrl !== doiHref && (
        <a
          href={normalizedUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-[#1B2A41] hover:underline underline-offset-4 font-medium transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          <span>
            {urlLabel ||
              (isEn ? 'Open Publisher / Official Source' : 'Resmi Yayıncı / Kurum Kaynağı')}
          </span>
        </a>
      )}

      {extraLinks?.map((lnk) => (
        <a
          key={`${lnk.label}-${lnk.url}`}
          href={lnk.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] font-medium transition-colors"
        >
          <ExternalLink className="w-3 h-3 shrink-0" />
          <span>{lnk.label}</span>
        </a>
      ))}

      {isbn && (
        <span className="px-2 py-0.5 rounded bg-[#E9EEF3] text-[#3B4E5C] font-mono">
          ISBN: {isbn}
        </span>
      )}
    </div>
  );
};

export const SourceStatusBadges: React.FC<{
  verificationStatus?: SourceVerificationStatus;
  publicationStatus?: SourcePublicationStatus;
}> = ({ verificationStatus = 'bibliographic_verified', publicationStatus = 'active' }) => {
  const { isEn } = useLanguage();

  const verificationLabel =
    verificationStatus === 'bibliographic_verified'
      ? isEn
        ? 'Bibliographic Verified'
        : 'Bibliyografik Doğrulandı'
      : verificationStatus === 'pending_full_text_review'
      ? isEn
        ? 'Bibliographic · Pending Full-Text Review'
        : 'Bibliyografik · Tam Metin İnceleme Bekliyor'
      : isEn
      ? 'Pending Verification'
      : 'Doğrulama Beklemede';

  const verificationStyle =
    verificationStatus === 'bibliographic_verified'
      ? 'bg-[#eff7f2] text-[#1f5737] border-[#bfd9c8]'
      : verificationStatus === 'pending_full_text_review'
      ? 'bg-[#eef4f8] text-[#1B2A41] border-[#c5d7e5]'
      : 'bg-[#fdf8ee] text-[#6d4b0f] border-[#e7d8b5]';

  const pubLabel =
    publicationStatus === 'historical_archive'
      ? isEn
        ? 'Historical Archive'
        : 'Tarihsel Arşiv'
      : publicationStatus === 'superseded'
      ? isEn
        ? 'Superseded'
        : 'Yerini Güncel Sürüm Aldı'
      : null;

  return (
    <div className="flex flex-wrap items-center gap-1.5 text-[10.5px]">
      <span
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-medium ${verificationStyle}`}
      >
        {verificationStatus === 'bibliographic_verified' ? (
          <ShieldCheck className="w-3 h-3 shrink-0" />
        ) : verificationStatus === 'pending_full_text_review' ? (
          <Clock className="w-3 h-3 shrink-0" />
        ) : (
          <AlertCircle className="w-3 h-3 shrink-0" />
        )}
        <span>{verificationLabel}</span>
      </span>

      {pubLabel && (
        <span className="inline-flex items-center px-2 py-0.5 rounded-md border border-[#e7d8b5] bg-[#fdf8ee] text-[#6d4b0f] font-medium">
          {pubLabel}
        </span>
      )}
    </div>
  );
};
