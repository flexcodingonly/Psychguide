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
  extraLinks?: {
    label: string;
    url: string;
    kind?: 'doi' | 'pmid' | 'publisher';
    sourceKind?: 'guideline' | 'textbook' | 'trial_review' | 'regulatory_portal' | 'portal';
  }[];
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

  const specificExtras = (extraLinks || []).filter(
    (lnk) => lnk.sourceKind !== 'portal' && lnk.sourceKind !== 'regulatory_portal'
  );
  const portalExtras = (extraLinks || []).filter(
    (lnk) => lnk.sourceKind === 'portal' || lnk.sourceKind === 'regulatory_portal'
  );

  const hasExplicitLinks = Boolean(
    doiHref || pmidHref || normalizedUrl || specificExtras.length > 0 || portalExtras.length > 0 || isbn
  );

  if (!hasExplicitLinks) {
    return (
      <span className="text-[11px] text-[#566A77]">
        {isEn ? 'Official Publication Record' : 'Resmî Yayın Kaydı'}
      </span>
    );
  }

  return (
    <div className="space-y-1.5 text-[11px]">
      {(doiHref || pmidHref || (normalizedUrl && normalizedUrl !== doiHref) || specificExtras.length > 0 || isbn) && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          {doiHref && (
            <a
              href={doiHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-md bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] font-mono transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A41]/60"
            >
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>DOI{doi && !/^https?:/i.test(doi) ? `: ${doi}` : ''}</span>
            </a>
          )}

          {pmidHref && pmid && (
            <a
              href={pmidHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[36px] px-2.5 py-1 rounded-md bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] font-mono transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A41]/60"
            >
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>PMID: {pmid.replace(/[^0-9]/g, '')}</span>
            </a>
          )}

          {normalizedUrl && normalizedUrl !== doiHref && (
            <a
              href={normalizedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[36px] text-[#1B2A41] hover:underline underline-offset-4 font-medium transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A41]/60 rounded"
            >
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>
                {urlLabel ||
                  (isEn ? 'Open Publisher / Official Source' : 'Resmî Yayıncı / Kurum Kaynağı')}
              </span>
            </a>
          )}

          {specificExtras.map((lnk) => (
            <a
              key={`${lnk.label}-${lnk.url}`}
              href={lnk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[36px] text-[#1B2A41] hover:underline underline-offset-4 font-medium transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A41]/60 rounded"
            >
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{lnk.label}</span>
            </a>
          ))}

          {isbn && (
            <span className="text-[#3B4E5C] font-mono">
              ISBN: {isbn}
            </span>
          )}
        </div>
      )}

      {portalExtras.length > 0 && (
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#566A77]">
          <span className="font-mono uppercase tracking-wider text-[10px] text-[#566A77]">
            {isEn ? 'Official Portals:' : 'Resmî Portallar:'}
          </span>
          {portalExtras.map((lnk) => (
            <a
              key={`${lnk.label}-${lnk.url}`}
              href={lnk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[36px] text-[#3B4E5C] hover:text-[#1B2A41] hover:underline underline-offset-4 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A41]/60 rounded"
            >
              <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
              <span>{lnk.label}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
};

export const SourceStatusBadges: React.FC<{
  verificationStatus?: SourceVerificationStatus;
  publicationStatus?: SourcePublicationStatus;
}> = ({ verificationStatus = 'pending_verification', publicationStatus = 'active' }) => {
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
        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border font-medium ${verificationStyle}`}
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
        <span className="inline-flex items-center px-2 py-0.5 rounded border border-[#e7d8b5] bg-[#fdf8ee] text-[#6d4b0f] font-medium">
          {pubLabel}
        </span>
      )}
    </div>
  );
};
