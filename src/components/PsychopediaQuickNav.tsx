import React from 'react';
import { BookOpen, Brain, LayoutGrid, Sparkles } from 'lucide-react';
import type { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getRoutePath } from '../utils/navigation';

export type PsychopediaQuickNavDestination = 'hub' | 'az' | 'merak' | 'phenomena';

interface PsychopediaQuickNavProps {
  active: PsychopediaQuickNavDestination;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  className?: string;
}

export const PsychopediaQuickNav: React.FC<PsychopediaQuickNavProps> = ({
  active,
  onNavigatePortal,
  className = ''
}) => {
  const { lang, isEn } = useLanguage();

  const psychopediaHref = getRoutePath('psychopedia', undefined, undefined, lang);
  const azTarget = isEn ? 'symptoms' : 'belirtiler';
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

  const tabs: {
    id: Exclude<PsychopediaQuickNavDestination, 'hub'>;
    label: string;
    href: string;
    portal: UserPortalMode;
    targetId?: string;
    activeClass: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'az',
      label: isEn ? 'A–Z Terms' : 'A–Z Terimler',
      href: azHref,
      portal: 'patient',
      targetId: azTarget,
      activeClass: 'bg-[#20344D] border-[#526F91] text-[#E3EAF3]',
      icon: (
        <span
          className={`font-serif font-semibold text-[11px] leading-none tracking-tight ${
            active === 'az' ? 'text-[#D8E6F6]' : 'text-[#8394A9]'
          }`}
          aria-hidden="true"
        >
          A–Z
        </span>
      )
    },
    {
      id: 'merak',
      label: 'Merak',
      href: merakHref,
      portal: 'merak',
      activeClass: 'bg-[#2A1C37] border-[#D4AF63]/65 text-[#E8DCEF]',
      icon: (
        <Sparkles
          className={`w-3.5 h-3.5 ${active === 'merak' ? 'text-[#D4AF63]' : 'text-[#8394A9]'}`}
        />
      )
    },
    {
      id: 'phenomena',
      label: 'Phenomena',
      href: phenomenaHref,
      portal: 'phenomena',
      activeClass: 'bg-[#183B3D] border-[#305354] text-[#D5E9E3]',
      icon: (
        <Brain
          className={`w-3.5 h-3.5 ${
            active === 'phenomena' ? 'text-[#A3C9C1]' : 'text-[#8394A9]'
          }`}
        />
      )
    }
  ];

  return (
    <nav
      aria-label={isEn ? 'Psychopedia navigation' : 'Psychopedia gezinti çubuğu'}
      className={`bg-[#101C2D] border border-[#34465C] rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2.5 ${className}`}
    >
      <div className="flex items-center gap-2 min-w-0">
        <a
          href={psychopediaHref}
          onClick={(e) => handleLinkClick(e, 'psychopedia')}
          className="min-h-[40px] inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#F3F1EA] hover:bg-[#17283F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9BBD1]"
        >
          <BookOpen className="w-4 h-4 text-[#A9BBD1] shrink-0" />
          <span className="font-serif font-semibold text-sm tracking-tight">Psychopedia</span>
        </a>

        <a
          href={psychopediaHref}
          onClick={(e) => handleLinkClick(e, 'psychopedia')}
          aria-label={isEn ? 'Open Psychopedia portal' : 'Psychopedia portalını aç'}
          title={isEn ? 'Open Psychopedia portal' : 'Psychopedia portalını aç'}
          className={`min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9BBD1] ${
            active === 'hub'
              ? 'bg-[#20344D] border-[#526F91] text-[#F3F1EA]'
              : 'border-[#34465C] text-[#A9BBD1] hover:text-[#F3F1EA] hover:border-[#526F91]'
          }`}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none max-w-full">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <a
              key={tab.id}
              href={tab.href}
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, tab.portal, tab.targetId)}
              className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A9BBD1] ${
                isActive
                  ? `${tab.activeClass} font-semibold`
                  : 'bg-transparent border-transparent text-[#A9BBD1] hover:text-[#F3F1EA] hover:bg-[#17283F]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};
