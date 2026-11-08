import React, { useEffect } from 'react';
import { 
  Heart, 
  Stethoscope, 
  ArrowRight, 
  Brain,
  X
} from 'lucide-react';
import { UserPortalMode } from '../types';
import { MedicalBrandLogo } from './MedicalThemeDecorations';

interface PortalSelectModalProps {
  isOpen: boolean;
  onSelectMode: (mode: UserPortalMode) => void;
  onClose?: () => void;
  canDismiss?: boolean;
}

export const PortalSelectModal: React.FC<PortalSelectModalProps> = ({
  isOpen,
  onSelectMode,
  onClose,
  canDismiss = true
}) => {
  // Close on Escape if dismissable
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && canDismiss && onClose) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, canDismiss, onClose]);

  if (!isOpen) return null;

  const portals: {
    mode: UserPortalMode;
    name: string;
    badge: string;
    desc: string;
    icon: React.ReactNode;
    colorClasses: {
      icon: string;
      badge: string;
      borderHover: string;
      btnHover: string;
    };
  }[] = [
    {
      mode: 'patient',
      name: 'Bireysel Portal',
      badge: 'Hasta & Aile Rehberi',
      desc: 'Danışanlar, bireyler ve hasta yakınları için bilimsel tanı ölçütleri, 50 kritik gerçek ve güvenilir danışma rehberi.',
      icon: <Heart className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      colorClasses: {
        icon: 'text-blue-600 dark:text-blue-400',
        badge: 'text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-900 bg-blue-50/60 dark:bg-blue-950/40',
        borderHover: 'hover:border-blue-500/80 dark:hover:border-blue-400/80',
        btnHover: 'group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600'
      }
    },
    {
      mode: 'professional',
      name: 'Klinik Portal',
      badge: 'Sağlık Profesyoneli',
      desc: 'Hekimler ve sağlık profesyonelleri için kanıta dayalı tanı, ölçek, ilaç ve dozaj araçları.',
      icon: <Stethoscope className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />,
      colorClasses: {
        icon: 'text-emerald-600 dark:text-emerald-400',
        badge: 'text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/40',
        borderHover: 'hover:border-emerald-500/80 dark:hover:border-emerald-400/80',
        btnHover: 'group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600'
      }
    },
    {
      mode: 'psychodynamic',
      name: 'Psikodinamik Portal',
      badge: 'Kuram & Vaka Yaklaşımı',
      desc: 'Kuramsal derinlik, ego savunmaları, bilinçdışı dinamikler ve vaka yaklaşımları.',
      icon: <Brain className="w-5 h-5 text-purple-600 dark:text-purple-400" />,
      colorClasses: {
        icon: 'text-purple-600 dark:text-purple-400',
        badge: 'text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-900 bg-purple-50/60 dark:bg-purple-950/40',
        borderHover: 'hover:border-purple-500/80 dark:hover:border-purple-400/80',
        btnHover: 'group-hover:bg-purple-600 group-hover:text-white group-hover:border-purple-600'
      }
    }
  ];

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto"
      onClick={() => {
        if (canDismiss && onClose) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="portal-select-title"
    >
      <div 
        className="relative w-full max-w-4xl bg-white dark:bg-[#111215] border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 shadow-2xl rounded-2xl max-h-[92vh] overflow-y-auto p-5 sm:p-7 space-y-6 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Dismiss Button if applicable */}
        {canDismiss && onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Pencereyi Kapat"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* Header */}
        <div className="text-center space-y-1.5 max-w-xl mx-auto pt-1">
          <div className="flex justify-center mb-1">
            <MedicalBrandLogo size="md" showText={false} />
          </div>
          <h2 id="portal-select-title" className="text-xl sm:text-2xl font-bold text-neutral-900 dark:text-white font-display tracking-tight">
            PSYCHDS Portallarına Hoş Geldiniz
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed font-normal">
            Devam etmek istediğiniz portalı seçiniz. Portalınızı dilediğiniz zaman üst çubuktan ve menüden değiştirebilirsiniz.
          </p>
        </div>

        {/* Portals: Stacked on Mobile, 3 Columns on Tablet/Desktop */}
        <div className="flex flex-col md:grid md:grid-cols-3 gap-3 sm:gap-4">
          {portals.map((p) => (
            <div
              key={p.mode}
              onClick={() => onSelectMode(p.mode)}
              className={`p-4 sm:p-5 bg-neutral-50/70 dark:bg-neutral-900/50 hover:bg-white dark:hover:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 ${p.colorClasses.borderHover} transition-all cursor-pointer rounded-xl flex flex-col justify-between group space-y-3.5 shadow-2xs hover:shadow-md min-h-[160px]`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-9 h-9 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center shadow-2xs shrink-0 group-hover:scale-105 transition-transform">
                    {p.icon}
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 border rounded font-medium ${p.colorClasses.badge}`}>
                    {p.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-semibold text-neutral-900 dark:text-white font-display">
                    {p.name}
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 leading-relaxed font-normal">
                    {p.desc}
                  </p>
                </div>
              </div>

              <button
                type="button"
                className={`w-full min-h-[44px] py-2 px-3 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white font-semibold text-xs border border-neutral-300 dark:border-neutral-700 ${p.colorClasses.btnHover} transition-all rounded-lg flex items-center justify-center gap-2 shadow-2xs`}
              >
                <span>{p.name}'a Gir</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
