import React from 'react';
import { Clock } from 'lucide-react';
import { AppLanguage, NavSection, UserPortalMode } from '../types';
import { SEO_VERIFIED_DATES } from '../data/seoLastmodDates.generated';
import { getRoutePath } from '../utils/seoConfig';
import { useLanguage } from '../i18n/LanguageContext';

export function getVerifiedDateForRoute(
  portal: UserPortalMode,
  section?: NavSection,
  targetId?: string,
  lang: AppLanguage = 'tr'
): string | undefined {
  const path = getRoutePath(portal, section, targetId, lang);
  const direct = SEO_VERIFIED_DATES[path];
  if (direct) return direct;
  return undefined;
}

interface VerifiedFreshnessTagProps {
  portal: UserPortalMode;
  section?: NavSection;
  targetId?: string;
  tone?: 'light' | 'dark';
  className?: string;
}

export const VerifiedFreshnessTag: React.FC<VerifiedFreshnessTagProps> = ({
  portal,
  section,
  targetId,
  tone = 'light',
  className = ''
}) => {
  const { lang, isEn } = useLanguage();
  const verifiedDate = getVerifiedDateForRoute(portal, section, targetId, lang);

  if (!verifiedDate) {
    return null;
  }

  const baseTone =
    tone === 'dark'
      ? 'bg-[#171C23] border-[#303640] text-[#B5BEC9]'
      : 'bg-white border-[#D5DEE7] text-[#4E616E]';

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-mono tabular-nums ${baseTone} ${className}`}
    >
      <Clock className="w-3 h-3 shrink-0 opacity-80" aria-hidden="true" />
      <span>{isEn ? 'Last verified update:' : 'Son doğrulanan güncelleme:'}</span>
      <time dateTime={verifiedDate} className="font-semibold">
        {verifiedDate}
      </time>
    </span>
  );
};
