import React from 'react';
import { ArrowRight, BookOpen, Brain, Sparkles } from 'lucide-react';
import type { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getRoutePath } from '../utils/navigation';
import { PsychopediaWidget, PsychopediaWidgetVariant } from './PsychopediaWidget';
import { PsychopediaQuickNav, PsychopediaQuickNavDestination } from './PsychopediaQuickNav';

export type PsychopediaDisplayMode = 'full' | 'compact' | 'minimal';

export type PsychopediaDisplayContext =
  | 'homepage'
  | 'clinical_hub'
  | 'psychopedia_portal'
  | 'az_directory'
  | 'merak_discovery'
  | 'merak_archive'
  | 'phenomena_directory'
  | 'patient_disorder_detail'
  | 'az_term_detail'
  | 'merak_concept_detail'
  | 'clinical_disorder_detail'
  | 'clinical_medication_detail'
  | 'research_detail';

const DISPLAY_POLICY_MAP: Record<PsychopediaDisplayContext, PsychopediaDisplayMode> = {
  homepage: 'full',
  clinical_hub: 'full',
  psychopedia_portal: 'full',
  az_directory: 'compact',
  merak_discovery: 'compact',
  merak_archive: 'compact',
  phenomena_directory: 'compact',
  patient_disorder_detail: 'minimal',
  az_term_detail: 'minimal',
  merak_concept_detail: 'minimal',
  clinical_disorder_detail: 'minimal',
  clinical_medication_detail: 'minimal',
  research_detail: 'minimal'
};

export function getPsychopediaDisplayMode(
  context: PsychopediaDisplayContext
): PsychopediaDisplayMode {
  return DISPLAY_POLICY_MAP[context];
}

interface PsychopediaDisplayProps {
  context: PsychopediaDisplayContext;
  active?: PsychopediaQuickNavDestination;
  variant?: PsychopediaWidgetVariant;
  tone?: 'light' | 'dark';
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  className?: string;
}

export const PsychopediaDisplay: React.FC<PsychopediaDisplayProps> = ({
  context,
  active = 'hub',
  variant,
  tone = 'light',
  onNavigatePortal,
  className = ''
}) => {
  const { lang, isEn } = useLanguage();
  const mode = getPsychopediaDisplayMode(context);

  const azTarget = isEn ? 'symptoms' : 'belirtiler';
  const psychopediaHref = getRoutePath('psychopedia', undefined, undefined, lang);
  const azHref = getRoutePath('patient', undefined, azTarget, lang);
  const merakHref = getRoutePath('merak', undefined, undefined, lang);
  const phenomenaHref = getRoutePath('phenomena', undefined, undefined, lang);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    portal: UserPortalMode,
    targetId?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigatePortal(portal, undefined, targetId);
  };

  if (mode === 'full') {
    const resolvedVariant: PsychopediaWidgetVariant =
      variant || (context === 'clinical_hub' ? 'clinical' : 'homepage');
    return (
      <PsychopediaWidget
        variant={resolvedVariant}
        onNavigatePortal={onNavigatePortal}
        className={className}
      />
    );
  }

  if (mode === 'compact') {
    return (
      <PsychopediaQuickNav
        active={active}
        onNavigatePortal={onNavigatePortal}
        className={className}
      />
    );
  }

  // Minimal: unobtrusive single-row reference footer for detail views
  const isDark = tone === 'dark';

  return (
    <aside
      aria-label={isEn ? 'Related Psychopedia reference' : 'İlgili Psychopedia bağlantısı'}
      data-psychopedia-mode="minimal"
      className={`rounded-xl border px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs ${
        isDark
          ? 'bg-[#101C2D]/70 border-[#34465C] text-[#A9BBD1]'
          : 'bg-[#F7F8F6] border-[#D5DEE7] text-[#3B4E5C]'
      } ${className}`}
    >
      <a
        href={psychopediaHref}
        onClick={(e) => handleLinkClick(e, 'psychopedia')}
        className={`inline-flex items-center gap-1.5 font-medium transition-colors min-h-[36px] ${
          isDark
            ? 'text-[#F3F1EA] hover:text-[#D4AF63]'
            : 'text-[#1B2A41] hover:text-[#0F1C2E]'
        }`}
      >
        <BookOpen className="w-3.5 h-3.5 shrink-0" />
        <span className="font-serif font-semibold">Psychopedia</span>
        <span className={isDark ? 'text-[#9FB1C7]' : 'text-[#4E616E]'}>
          · {isEn ? 'Related knowledge paths' : 'İlgili kavram dizinleri'}
        </span>
      </a>

      <div className="flex flex-wrap items-center gap-2">
        {active !== 'az' && (
          <a
            href={azHref}
            onClick={(e) => handleLinkClick(e, 'patient', azTarget)}
            className={`min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-colors ${
              isDark
                ? 'bg-[#20344D] border-[#526F91]/60 text-[#E3EAF3] hover:bg-[#273F5D]'
                : 'bg-white border-[#D5DEE7] text-[#1B2A41] hover:bg-[#E9EEF3]'
            }`}
          >
            <span className="font-serif font-semibold text-[11px]">A–Z</span>
            <span>{isEn ? 'A–Z Terms' : 'A–Z Terimler'}</span>
            <ArrowRight className="w-3 h-3 opacity-75" />
          </a>
        )}
        {active !== 'merak' && (
          <a
            href={merakHref}
            onClick={(e) => handleLinkClick(e, 'merak')}
            className={`min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-colors ${
              isDark
                ? 'bg-[#2A1C37] border-[#49305B] text-[#E8DCEF] hover:bg-[#372448]'
                : 'bg-white border-[#D5DEE7] text-[#1B2A41] hover:bg-[#E9EEF3]'
            }`}
          >
            <Sparkles className={`w-3 h-3 ${isDark ? 'text-[#D4AF63]' : 'text-[#6d4b0f]'}`} />
            <span>Merak</span>
            <ArrowRight className="w-3 h-3 opacity-75" />
          </a>
        )}
        {active !== 'phenomena' && (
          <a
            href={phenomenaHref}
            onClick={(e) => handleLinkClick(e, 'phenomena')}
            className={`min-h-[36px] inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-colors ${
              isDark
                ? 'bg-[#183B3D] border-[#305354] text-[#D5E9E3] hover:bg-[#204B4D]'
                : 'bg-white border-[#D5DEE7] text-[#1B2A41] hover:bg-[#E9EEF3]'
            }`}
          >
            <Brain className={`w-3 h-3 ${isDark ? 'text-[#A3C9C1]' : 'text-[#1B2A41]'}`} />
            <span>Phenomena</span>
            <ArrowRight className="w-3 h-3 opacity-75" />
          </a>
        )}
      </div>
    </aside>
  );
};
