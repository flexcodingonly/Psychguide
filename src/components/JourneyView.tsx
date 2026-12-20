import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Columns2,
  Compass,
  Eye,
  FileText,
  ImageOff,
  Maximize2,
  MoveHorizontal,
  Pause,
  Play,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getRoutePath } from '../utils/routeCore';
import {
  ArtifactAnnotation,
  HISTORICAL_ARCHIVE_DISCLAIMER,
  JOURNEY_CLOSING,
  JOURNEY_MILESTONES,
  JOURNEY_OPENING,
  JourneyArtifact,
  JourneyMilestone,
  LIVING_PLATFORM_BENTO_TILES
} from '../data/journeyData';
import './journey.css';

interface JourneyViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onNavigateHome?: () => void;
}

const DarkWordDocumentCover: React.FC<{
  isEn: boolean;
  compact?: boolean;
  expanded?: boolean;
}> = ({ isEn, compact = false, expanded = false }) => (
  <div
    className={`w-full ${
      compact
        ? 'py-5 px-4 sm:py-6 sm:px-6'
        : 'aspect-[2160/1500] max-h-[540px] px-5 py-8 sm:px-10 sm:py-10'
    } bg-[#000000] journey-archival-grid flex items-center justify-center`}
  >
    <div
      className={`w-full ${
        compact ? 'max-w-[360px]' : expanded ? 'max-w-[500px]' : 'max-w-[440px]'
      } rounded-lg bg-[#080B10] border border-[#292E36] shadow-[0_24px_60px_rgba(0,0,0,0.8)] overflow-hidden transition-[max-width] duration-300`}
    >
      <div className="px-4 py-2.5 bg-[#0E1218] border-b border-[#292E36] flex items-center justify-between text-[10px] font-mono text-[#9AB4CE]">
        <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
          <FileText className="w-3 h-3 text-[#9AB4CE] shrink-0" />
          <span className="truncate">Clinical_Pearls_DS.docx</span>
        </span>
        <span className="text-[#B0A18A] shrink-0">.DOCX</span>
      </div>

      <div className={`${compact ? 'p-5 space-y-4' : 'p-7 sm:p-9 space-y-5'} bg-[#06080C]`}>
        <div className="flex items-center justify-between border-b border-[#292E36]/80 pb-3.5">
          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#B0A18A]">
            {isEn ? 'ARCHIVAL MANUSCRIPT' : 'ARŞİV BELGESİ'}
          </span>
          <span className="font-serif text-base text-[#9AB4CE]" aria-hidden="true">
            Ψ
          </span>
        </div>

        <div className="space-y-1.5 py-1">
          <div
            className={`font-serif ${
              compact ? 'text-xl sm:text-2xl' : 'text-2xl sm:text-[28px]'
            } font-semibold text-[#F4F4F5] tracking-tight`}
          >
            Clinical Pearls DS
          </div>
          <div className="text-xs text-[#AAB7C4] leading-relaxed">
            {isEn
              ? 'Psychiatry Reference Notes & Psychopharmacology Tables'
              : 'Psikiyatri Çalışma Notları & Psikofarmakoloji Tabloları'}
          </div>
        </div>

        {expanded && !compact ? (
          <div className="pt-2 border-t border-[#292E36]/70 space-y-2 text-[11px] font-mono text-[#AAB7C4]">
            <div className="flex items-center justify-between">
              <span className="text-[#B0A18A]">01</span>
              <span>{isEn ? 'Diagnostic criteria & differentials' : 'Tanı ölçütleri ve ayırıcı tanı'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#B0A18A]">02</span>
              <span>{isEn ? 'Medication tables & dose notes' : 'İlaç tabloları ve doz notları'}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#B0A18A]">03</span>
              <span>{isEn ? 'Short clinical bedside reminders' : 'Kısa klinik hatırlatmalar'}</span>
            </div>
          </div>
        ) : (
          <div className="space-y-2 pt-1 opacity-60" aria-hidden="true">
            <div className="h-1.5 w-3/4 rounded-sm bg-[#292E36]" />
            <div className="h-1.5 w-full rounded-sm bg-[#181D25]" />
            <div className="h-1.5 w-5/6 rounded-sm bg-[#181D25]" />
            {!compact && <div className="h-1.5 w-2/3 rounded-sm bg-[#181D25]" />}
          </div>
        )}
      </div>
    </div>
  </div>
);

const UnavailableArtifactImageState: React.FC<{
  artifact: JourneyArtifact;
  isEn: boolean;
}> = ({ artifact, isEn }) => (
  <div
    role="status"
    className="w-full aspect-[2160/1500] max-h-[620px] bg-[#040507] px-6 py-10 flex flex-col items-center justify-center text-center gap-4"
  >
    <div className="w-12 h-12 rounded-lg bg-[#101823] border border-[#292E36] flex items-center justify-center">
      <ImageOff className="w-5 h-5 text-[#B0A18A]" />
    </div>
    <div className="space-y-1.5 max-w-md">
      <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#B0A18A]">
        {isEn ? 'HISTORICAL IMAGE UNAVAILABLE' : 'TARİHSEL GÖRSEL YÜKLENEMEDİ'}
      </div>
      <div className="font-mono text-xs text-[#9AB4CE]">{artifact.versionLabel}</div>
      <p className="text-xs sm:text-sm text-[#AAB7C4] leading-relaxed">
        {isEn
          ? `The archival capture "${artifact.fileName}" (${artifact.dateTag.en}) could not be loaded.`
          : `"${artifact.fileName}" arşiv görseli (${artifact.dateTag.tr}) şu anda yüklenemedi.`}
      </p>
    </div>
  </div>
);

interface ArtifactInspectorFrameProps {
  artifact: JourneyArtifact;
  isEn: boolean;
  isFailed: boolean;
  onImageError: () => void;
  onInspect: (artifact: JourneyArtifact) => void;
  accentTone: 'steel' | 'cyan' | 'monochrome';
}

const ArtifactInspectorFrame: React.FC<ArtifactInspectorFrameProps> = ({
  artifact,
  isEn,
  isFailed,
  onImageError,
  onInspect,
  accentTone
}) => {
  const annotations = artifact.annotations || [];
  const [selectedId, setSelectedId] = useState<string | null>(annotations[0]?.id ?? null);
  const [showHotspots, setShowHotspots] = useState(true);

  const selectedAnnotation: ArtifactAnnotation | undefined = annotations.find(
    (a) => a.id === selectedId
  );

  const borderClass =
    accentTone === 'cyan'
      ? 'border-[#22D3EE]/35'
      : accentTone === 'monochrome'
        ? 'border-[#F4F4F5]/25'
        : 'border-[#292E36]';

  const headerAccentClass =
    accentTone === 'cyan'
      ? 'text-[#67E8F9]'
      : accentTone === 'monochrome'
        ? 'text-[#F4F4F5]'
        : 'text-[#9AB4CE]';

  const markerActiveClass =
    accentTone === 'cyan'
      ? 'bg-[#083344] border-[#22D3EE] text-[#ECFEFF]'
      : accentTone === 'monochrome'
        ? 'bg-[#F4F4F5] border-[#F4F4F5] text-[#000000]'
        : 'bg-[#101823] border-[#9AB4CE] text-[#F4F4F5]';

  return (
    <figure
      className={`journey-frame-reveal rounded-xl bg-[#080B10] border ${borderClass} overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.5)]`}
    >
      {/* Frame Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#0D1117] border-b border-[#292E36]">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-[10px] tracking-[0.14em] text-[#B0A18A] tabular-nums shrink-0">
            {artifact.accessionId}
          </span>
          <span className="text-[#292E36]" aria-hidden="true">
            /
          </span>
          <span className={`font-mono text-[11px] truncate ${headerAccentClass}`}>
            {artifact.versionLabel}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {annotations.length > 0 && !isFailed && (
            <button
              type="button"
              onClick={() => setShowHotspots((v) => !v)}
              aria-pressed={showHotspots}
              className="min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#080B10] hover:bg-[#101823] border border-[#292E36] text-[10px] font-mono tracking-wider text-[#AAB7C4] hover:text-[#F4F4F5] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Eye className="w-3 h-3" />
              <span>
                {showHotspots
                  ? isEn
                    ? 'Hide notes'
                    : 'Notları gizle'
                  : isEn
                    ? 'Show notes'
                    : 'Notları göster'}
              </span>
            </button>
          )}
          {artifact.src && !isFailed && (
            <button
              type="button"
              onClick={() => onInspect(artifact)}
              aria-label={
                isEn
                  ? `Inspect ${artifact.versionLabel} in full screen`
                  : `${artifact.versionLabel} görselini tam ekran incele`
              }
              className="min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#080B10] hover:bg-[#101823] border border-[#292E36] hover:border-[#9AB4CE]/60 font-mono text-[10px] tracking-wider text-[#F4F4F5] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Maximize2 className={`w-3 h-3 ${headerAccentClass}`} />
              <span>{isEn ? 'Inspect' : 'Tam ekran'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Authentic Screenshot Canvas + Optional Hotspot Overlay */}
      {!artifact.src || isFailed ? (
        <UnavailableArtifactImageState artifact={artifact} isEn={isEn} />
      ) : (
        <div className="relative w-full aspect-[2160/1500] max-h-[620px] bg-[#040507] overflow-hidden">
          <button
            type="button"
            onClick={() => onInspect(artifact)}
            className="group block w-full h-full cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#9AB4CE]"
            aria-label={isEn ? artifact.alt.en : artifact.alt.tr}
          >
            <img
              src={artifact.src}
              alt={isEn ? artifact.alt.en : artifact.alt.tr}
              width={artifact.width}
              height={artifact.height}
              loading="lazy"
              decoding="async"
              onError={onImageError}
              className="journey-zoom-img w-full h-full object-contain"
            />
          </button>

          {showHotspots &&
            annotations.map((ann) => {
              const isSelected = selectedId === ann.id;
              return (
                <button
                  key={ann.id}
                  type="button"
                  onClick={() => setSelectedId(ann.id)}
                  aria-pressed={isSelected}
                  aria-label={`${ann.code}: ${isEn ? ann.title.en : ann.title.tr}`}
                  style={{ left: `${ann.xPct}%`, top: `${ann.yPct}%` }}
                  className={`hidden sm:inline-flex absolute -translate-x-1/2 -translate-y-1/2 z-10 w-7 h-7 rounded items-center justify-center font-mono text-[10px] font-semibold tabular-nums border transition-all cursor-pointer shadow-[0_6px_18px_rgba(0,0,0,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F4F5] ${
                    isSelected
                      ? `${markerActiveClass} scale-110`
                      : 'bg-[#080B10]/90 border-[#292E36] text-[#AAB7C4] hover:text-[#F4F4F5] hover:border-[#9AB4CE]'
                  }`}
                >
                  {ann.code}
                </button>
              );
            })}
        </div>
      )}

      {/* Touch & Keyboard Friendly Annotation Tray */}
      {annotations.length > 0 && !isFailed && (
        <div className="border-t border-[#292E36] bg-[#080B10] px-4 py-3.5 space-y-3">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label={isEn ? 'Visible interface details' : 'Görünen arayüz ayrıntıları'}>
            {annotations.map((ann) => {
              const isSelected = selectedId === ann.id;
              return (
                <button
                  key={ann.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(ann.id)}
                  className={`min-h-[38px] px-3 py-1.5 rounded border font-mono text-[11px] tracking-wide transition-colors cursor-pointer inline-flex items-center gap-2 ${
                    isSelected
                      ? `${markerActiveClass}`
                      : 'bg-[#0D1117] border-[#292E36] text-[#AAB7C4] hover:text-[#F4F4F5] hover:border-[#9AB4CE]/50'
                  }`}
                >
                  <span className="tabular-nums opacity-80">{ann.code}</span>
                  <span className="text-left font-sans font-medium">
                    {isEn ? ann.title.en : ann.title.tr}
                  </span>
                </button>
              );
            })}
          </div>

          {selectedAnnotation && (
            <p className="text-xs text-[#AAB7C4] leading-relaxed">
              <span className="font-mono text-[#B0A18A] mr-2 tabular-nums">
                [{selectedAnnotation.code}]
              </span>
              {isEn ? selectedAnnotation.detail.en : selectedAnnotation.detail.tr}
            </p>
          )}
        </div>
      )}

      <figcaption className="px-4 sm:px-5 py-3 bg-[#0B0E14] border-t border-[#292E36] flex flex-wrap items-center justify-between gap-2 text-xs text-[#AAB7C4]">
        <span className="text-[#F4F4F5]/90 leading-relaxed">
          {isEn ? artifact.caption.en : artifact.caption.tr}
        </span>
        <span className="font-mono text-[10px] text-[#B0A18A]/85">{artifact.fileName}</span>
      </figcaption>
    </figure>
  );
};

interface CyanVsMonochromeComparatorProps {
  cyanArtifact: JourneyArtifact;
  monoArtifact: JourneyArtifact;
  isEn: boolean;
  cyanFailed: boolean;
  monoFailed: boolean;
  onCyanError: () => void;
  onMonoError: () => void;
  onInspect: (artifact: JourneyArtifact) => void;
}

const CyanVsMonochromeComparator: React.FC<CyanVsMonochromeComparatorProps> = ({
  cyanArtifact,
  monoArtifact,
  isEn,
  cyanFailed,
  monoFailed,
  onCyanError,
  onMonoError,
  onInspect
}) => {
  const [splitPct, setSplitPct] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const clampPct = (val: number) => Math.min(96, Math.max(4, Math.round(val)));

  const updateFromClientX = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(clampPct(rawPct));
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 15 : 5;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPct((p) => clampPct(p - step));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPct((p) => clampPct(p + step));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplitPct(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSplitPct(96);
    }
  };

  if (cyanFailed || monoFailed || !cyanArtifact.src || !monoArtifact.src) {
    return (
      <div className="space-y-4">
        <UnavailableArtifactImageState artifact={monoArtifact} isEn={isEn} />
      </div>
    );
  }

  return (
    <div className="journey-frame-reveal rounded-xl bg-[#080B10] border border-[#F4F4F5]/25 overflow-hidden shadow-[0_28px_70px_rgba(0,0,0,0.6)]">
      {/* Comparator Control Header */}
      <div className="px-4 py-3 bg-[#0D1117] border-b border-[#292E36] flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <Columns2 className="w-4 h-4 text-[#F4F4F5] shrink-0" />
          <span className="font-mono text-[11px] text-[#F4F4F5] truncate">
            {isEn
              ? 'EDITION COMPARISON · CYAN (SEP 6) VS MONOCHROME (SEP 7)'
              : 'SÜRÜM KARŞILAŞTIRMASI · CYAN (6 EYL) VS MONOKROM (7 EYL)'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSplitPct(92)}
            className="min-h-[34px] px-2.5 py-1 rounded border border-[#22D3EE]/35 bg-[#080B10] hover:bg-[#0C1D24] font-mono text-[10px] text-[#67E8F9] transition-colors whitespace-nowrap cursor-pointer"
          >
            {isEn ? 'Cyan' : 'Cyan'}
          </button>
          <button
            type="button"
            onClick={() => setSplitPct(50)}
            className="min-h-[34px] px-2.5 py-1 rounded border border-[#292E36] bg-[#080B10] hover:bg-[#101823] font-mono text-[10px] text-[#F4F4F5] inline-flex items-center gap-1 transition-colors whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="w-3 h-3 text-[#9AB4CE]" />
            <span>{isEn ? 'Reset 50%' : 'Sıfırla %50'}</span>
          </button>
          <button
            type="button"
            onClick={() => setSplitPct(8)}
            className="min-h-[34px] px-2.5 py-1 rounded border border-[#F4F4F5]/30 bg-[#080B10] hover:bg-[#17191E] font-mono text-[10px] text-[#F4F4F5] transition-colors whitespace-nowrap cursor-pointer"
          >
            {isEn ? 'Monochrome' : 'Monokrom'}
          </button>
        </div>
      </div>

      {/* Interactive Split Viewport */}
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          setIsDragging(true);
          (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
          updateFromClientX(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!isDragging) return;
          updateFromClientX(e.clientX);
        }}
        onPointerUp={() => setIsDragging(false)}
        onPointerCancel={() => setIsDragging(false)}
        className="relative w-full aspect-[2160/1500] max-h-[620px] bg-[#000000] select-none overflow-hidden touch-pan-y cursor-ew-resize"
      >
        {/* Base Layer (RIGHT): Monochrome Edition */}
        <img
          src={monoArtifact.src}
          alt={isEn ? monoArtifact.alt.en : monoArtifact.alt.tr}
          width={monoArtifact.width}
          height={monoArtifact.height}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={onMonoError}
          className="absolute inset-0 w-full h-full object-contain pointer-events-none"
        />

        {/* Clipped Overlay Layer (LEFT): Cyan Edition */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
        >
          <img
            src={cyanArtifact.src}
            alt={isEn ? cyanArtifact.alt.en : cyanArtifact.alt.tr}
            width={cyanArtifact.width}
            height={cyanArtifact.height}
            loading="lazy"
            decoding="async"
            draggable={false}
            onError={onCyanError}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Version Corner Labels */}
        <div className="absolute top-3 left-3 z-10 pointer-events-none bg-[#000000]/85 border border-[#22D3EE]/40 px-2.5 py-1 rounded text-[10px] font-mono text-[#67E8F9]">
          {isEn ? 'LEFT · CYAN · SEP 6' : 'SOL · CYAN · 6 EYL'}
        </div>
        <div className="absolute top-3 right-3 z-10 pointer-events-none bg-[#000000]/85 border border-[#F4F4F5]/35 px-2.5 py-1 rounded text-[10px] font-mono text-[#F4F4F5]">
          {isEn ? 'RIGHT · MONOCHROME · SEP 7' : 'SAĞ · MONOKROM · 7 EYL'}
        </div>

        {/* Keyboard-Accessible Vertical Divider & Drag Handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label={
            isEn
              ? 'Compare PSYCHDS Cyan Edition and Monochrome Edition'
              : 'PSYCHDS Cyan ve Monokrom sürümlerini karşılaştır'
          }
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={splitPct}
          onKeyDown={handleKeyDown}
          style={{ left: `${splitPct}%` }}
          className="absolute top-0 bottom-0 z-20 -translate-x-1/2 w-10 flex items-center justify-center touch-none focus-visible:outline-none group"
        >
          <div className="w-[2px] h-full bg-[#F4F4F5] shadow-[0_0_12px_rgba(0,0,0,0.9)]" />
          <div className="absolute w-10 h-10 rounded-lg bg-[#080B10] border border-[#F4F4F5] shadow-[0_6px_20px_rgba(0,0,0,0.85)] flex items-center justify-center text-[#F4F4F5] group-focus-visible:ring-2 group-focus-visible:ring-[#9AB4CE]">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Bottom Accessibility Slider + Standalone Lightbox Actions */}
      <div className="px-4 py-3 bg-[#0B0E14] border-t border-[#292E36] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs text-[#AAB7C4]">
          <span className="font-mono text-[11px] tabular-nums text-[#F4F4F5]">
            {splitPct}% / {100 - splitPct}%
          </span>
          <span className="text-[#292E36]" aria-hidden="true">
            ·
          </span>
          <span className="text-[11px]">
            {isEn
              ? 'Drag divider or use Left / Right arrow keys'
              : 'Ayırıcıyı sürükleyin veya Sol / Sağ ok tuşlarını kullanın'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onInspect(cyanArtifact)}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#080B10] hover:bg-[#101823] border border-[#22D3EE]/30 font-mono text-[10px] text-[#67E8F9] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Maximize2 className="w-3 h-3" />
            <span>{isEn ? 'Inspect Cyan' : 'Cyan Tam Ekran'}</span>
          </button>
          <button
            type="button"
            onClick={() => onInspect(monoArtifact)}
            className="min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#080B10] hover:bg-[#17191E] border border-[#F4F4F5]/30 font-mono text-[10px] text-[#F4F4F5] transition-colors whitespace-nowrap cursor-pointer"
          >
            <Maximize2 className="w-3 h-3" />
            <span>{isEn ? 'Inspect Monochrome' : 'Monokrom Tam Ekran'}</span>
          </button>
        </div>
      </div>

      {/* Non-Interactive / No-JS Accessible Reference Fallback */}
      <noscript>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-[#000000] border-t border-[#292E36]">
          <img src={cyanArtifact.src} alt={isEn ? cyanArtifact.alt.en : cyanArtifact.alt.tr} />
          <img src={monoArtifact.src} alt={isEn ? monoArtifact.alt.en : monoArtifact.alt.tr} />
        </div>
      </noscript>
    </div>
  );
};

export const JourneyView: React.FC<JourneyViewProps> = ({
  onNavigatePortal,
  onNavigateHome
}) => {
  const { lang, isEn } = useLanguage();
  const [activeChapterId, setActiveChapterId] = useState<string>(JOURNEY_MILESTONES[0].id);
  const [visibleChapters, setVisibleChapters] = useState<Record<string, boolean>>({});
  const [scrollProgress, setScrollProgress] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxArtifact, setLightboxArtifact] = useState<JourneyArtifact | null>(null);
  const [isLightboxZoomed, setIsLightboxZoomed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [orbitalPaused, setOrbitalPaused] = useState(false);
  const [manuscriptExpanded, setManuscriptExpanded] = useState(false);

  const chapterRefs = useRef<Record<string, HTMLElement | null>>({});
  const lightboxRef = useRef<HTMLDivElement | null>(null);
  const lightboxCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const lastFocusedElementRef = useRef<HTMLElement | null>(null);

  const l = (b: { tr: string; en: string }) => (isEn ? b.en : b.tr);

  const openLightbox = useCallback((artifact: JourneyArtifact) => {
    if (typeof document !== 'undefined') {
      lastFocusedElementRef.current = document.activeElement as HTMLElement | null;
    }
    setIsLightboxZoomed(false);
    setLightboxArtifact(artifact);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxArtifact(null);
    setIsLightboxZoomed(false);
    if (typeof window !== 'undefined') {
      window.requestAnimationFrame(() => {
        lastFocusedElementRef.current?.focus();
        lastFocusedElementRef.current = null;
      });
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let rafId = 0;

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const doc = document.documentElement;
        const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
        setScrollProgress(pct);
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      const allVisible: Record<string, boolean> = {};
      for (const m of JOURNEY_MILESTONES) allVisible[m.id] = true;
      setVisibleChapters(allVisible);
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-chapter-id');
            if (id) {
              setVisibleChapters((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );

    const activeObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          const id = visible[0].target.getAttribute('data-chapter-id');
          if (id) setActiveChapterId(id);
        }
      },
      { threshold: [0.15, 0.4, 0.65], rootMargin: '-18% 0px -30% 0px' }
    );

    const elements = Object.values(chapterRefs.current) as Array<HTMLElement | null>;
    for (const el of elements) {
      if (el) {
        revealObserver.observe(el);
        activeObserver.observe(el);
      }
    }

    return () => {
      revealObserver.disconnect();
      activeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!lightboxArtifact || typeof window === 'undefined' || typeof document === 'undefined') return;

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    window.requestAnimationFrame(() => {
      lightboxCloseBtnRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
        return;
      }

      if (e.key === 'Tab' && lightboxRef.current) {
        const focusables = Array.from(
          lightboxRef.current.querySelectorAll(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ) as HTMLElement[];
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || active === first || !lightboxRef.current.contains(active)) {
            e.preventDefault();
            last.focus();
          }
        } else if (!active || active === last || !lightboxRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [lightboxArtifact, closeLightbox]);

  const activeMilestone: JourneyMilestone =
    JOURNEY_MILESTONES.find((m) => m.id === activeChapterId) || JOURNEY_MILESTONES[0];

  const scrollToChapter = (chapterId: string) => {
    const target = chapterRefs.current[chapterId] || document.getElementById(chapterId);
    if (target) {
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    }
  };

  const spinePercentage = Math.round(
    ((activeMilestone.index + 1) / JOURNEY_MILESTONES.length) * 100
  );

  const isMotionPaused = prefersReducedMotion || orbitalPaused;

  const cyanArtifact = JOURNEY_MILESTONES[2]?.artifact;
  const monoArtifact = JOURNEY_MILESTONES[3]?.artifact;

  return (
    <div
      className={`journey-root ${
        isMotionPaused ? 'journey-motion-paused' : ''
      } w-full min-h-screen text-[#F4F4F5] relative overflow-x-hidden ${
        prefersReducedMotion ? '' : 'transition-colors duration-700'
      }`}
      style={{ backgroundColor: activeMilestone.ambientBg }}
    >
      {/* Top 2px Editorial Reading Progress Bar */}
      <div
        className="fixed top-0 left-0 right-0 z-40 h-[2px] bg-[#292E36]/40 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className={`h-full bg-[#9AB4CE] ${
            prefersReducedMotion ? '' : 'transition-[width] duration-150 ease-out'
          }`}
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* SECTION 1: CINEMATIC OPENING (#000000) */}
      <section className="relative bg-[#000000] border-b border-[#292E36] overflow-hidden">
        <div
          className="journey-ambient-aura absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 50% 40%, rgba(154, 180, 206, 0.11) 0%, rgba(176, 161, 138, 0.04) 46%, rgba(0, 0, 0, 0) 76%)'
          }}
        />

        {/* Refined Architectural Orbital Geometry */}
        <div
          className="journey-parallax-layer absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-55"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 720 720"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-[460px] h-[460px] sm:w-[680px] sm:h-[680px] lg:w-[760px] lg:h-[760px] text-[#9AB4CE]"
          >
            {/* Outer Reference Circle */}
            <circle
              cx="360"
              cy="360"
              r="318"
              stroke="currentColor"
              strokeOpacity="0.16"
              strokeWidth="0.75"
              strokeDasharray="3 9"
            />
            {/* Concentric Mid Reference Ring */}
            <circle
              cx="360"
              cy="360"
              r="228"
              stroke="currentColor"
              strokeOpacity="0.12"
              strokeWidth="0.65"
            />
            {/* Inner Concentric Reference Ring */}
            <circle
              cx="360"
              cy="360"
              r="142"
              stroke="#B0A18A"
              strokeOpacity="0.14"
              strokeWidth="0.65"
            />
            {/* Architectural Crosshair Ticks */}
            <line x1="360" y1="24" x2="360" y2="54" stroke="currentColor" strokeOpacity="0.24" strokeWidth="0.75" />
            <line x1="360" y1="666" x2="360" y2="696" stroke="currentColor" strokeOpacity="0.24" strokeWidth="0.75" />
            <line x1="24" y1="360" x2="54" y2="360" stroke="currentColor" strokeOpacity="0.24" strokeWidth="0.75" />
            <line x1="666" y1="360" x2="696" y2="360" stroke="currentColor" strokeOpacity="0.24" strokeWidth="0.75" />

            <g className="journey-orbit-slow">
              <ellipse
                cx="360"
                cy="360"
                rx="288"
                ry="104"
                transform="rotate(-22 360 360)"
                stroke="currentColor"
                strokeOpacity="0.3"
                strokeWidth="0.8"
              />
              <circle cx="627" cy="252" r="2.75" fill="#9AB4CE" fillOpacity="0.85" />
            </g>
            <g className="journey-orbit-reverse">
              <ellipse
                cx="360"
                cy="360"
                rx="288"
                ry="104"
                transform="rotate(34 360 360)"
                stroke="#B0A18A"
                strokeOpacity="0.24"
                strokeWidth="0.75"
              />
              <circle cx="121" cy="521" r="2.5" fill="#B0A18A" fillOpacity="0.8" />
            </g>
          </svg>
        </div>

        {/* Non-blocking Breadcrumb & Orbital Pause Bar */}
        <div className="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <nav
            aria-label={isEn ? 'Breadcrumb' : 'Sayfa Yolu'}
            className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#AAB7C4]"
          >
            <div className="flex items-center gap-2">
              <a
                href={getRoutePath('home', undefined, undefined, lang)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigateHome ? onNavigateHome() : onNavigatePortal('home');
                }}
                className="hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
              >
                {isEn ? 'Home' : 'Ana Sayfa'}
              </a>
              <span className="text-[#292E36]" aria-hidden="true">
                /
              </span>
              <a
                href={getRoutePath('about', undefined, undefined, lang)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigatePortal('about');
                }}
                className="inline-flex items-center gap-1 hover:text-[#F4F4F5] transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-3 h-3" />
                <span>{isEn ? 'About' : 'Hakkında'}</span>
              </a>
              <span className="text-[#292E36]" aria-hidden="true">
                /
              </span>
              <span className="text-[#9AB4CE] font-medium whitespace-nowrap">
                {isEn ? 'Our Journey' : 'Hikâyemiz'}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#B0A18A] hidden sm:inline whitespace-nowrap">
                {isEn ? '2026 — PRESENT' : '2026 — GÜNÜMÜZ'}
              </span>
              {!prefersReducedMotion && (
                <button
                  type="button"
                  onClick={() => setOrbitalPaused((prev) => !prev)}
                  aria-pressed={orbitalPaused}
                  aria-label={
                    orbitalPaused
                      ? isEn
                        ? 'Resume orbital motion'
                        : 'Yörünge hareketini başlat'
                      : isEn
                        ? 'Pause orbital motion'
                        : 'Yörünge hareketini duraklat'
                  }
                  className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1 rounded bg-[#080B10]/90 hover:bg-[#101823] border border-[#292E36] text-[11px] font-mono text-[#AAB7C4] hover:text-[#F4F4F5] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {orbitalPaused ? (
                    <Play className="w-3 h-3 text-[#9AB4CE]" />
                  ) : (
                    <Pause className="w-3 h-3 text-[#9AB4CE]" />
                  )}
                  <span>
                    {orbitalPaused
                      ? isEn
                        ? 'Resume motion'
                        : 'Hareketi başlat'
                      : isEn
                        ? 'Pause motion'
                        : 'Hareketi duraklat'}
                  </span>
                </button>
              )}
            </div>
          </nav>
        </div>

        {/* Hero Editorial Vitrine */}
        <div className="relative z-10 max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 sm:pt-16 sm:pb-12 lg:pt-20 lg:pb-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left / Center Editorial Statement */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="journey-hero-stagger-1 flex items-center gap-4">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-[#080B10] border border-[#292E36] flex items-center justify-center shrink-0 overflow-hidden">
                  <img
                    src="/trpsych-mark.png"
                    alt="TRPsych Labs Ψ"
                    width={56}
                    height={56}
                    className="w-9 h-9 sm:w-10 sm:h-10 object-contain select-none"
                  />
                </div>
                <div className="space-y-0.5 min-w-0">
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9AB4CE]">
                    {l(JOURNEY_OPENING.eyebrow)}
                  </div>
                  <div className="font-mono text-[10px] tracking-[0.12em] text-[#AAB7C4]/80">
                    {isEn ? 'Digital Software & Clinical Archive' : 'Dijital Yazılım ve Klinik Arşiv'}
                  </div>
                </div>
              </div>

              <h1 className="journey-hero-stagger-2 font-serif font-semibold text-3xl sm:text-5xl lg:text-[56px] text-[#F4F4F5] tracking-tight leading-[1.08] [text-wrap:balance] max-w-[16ch]">
                “{l(JOURNEY_OPENING.headline)}”
              </h1>

              <p className="journey-hero-stagger-3 text-sm sm:text-base lg:text-[17px] text-[#AAB7C4] leading-[1.7] max-w-[54ch]">
                {l(JOURNEY_OPENING.subtitle)}
              </p>

              <div className="journey-hero-stagger-3 pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToChapter('chapter-00')}
                  className="min-h-[44px] inline-flex items-center gap-2.5 px-5 py-2.5 rounded-lg bg-[#101823] hover:bg-[#16202F] border border-[#292E36] hover:border-[#9AB4CE]/60 text-xs font-mono uppercase tracking-[0.14em] text-[#F4F4F5] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span>{l(JOURNEY_OPENING.scrollIndicator)}</span>
                  <ChevronDown className="w-4 h-4 text-[#9AB4CE] journey-scroll-cue" />
                </button>
              </div>
            </div>

            {/* Right Column: Archival Specimen Display of Clinical_Pearls_DS.docx */}
            <div className="lg:col-span-5 journey-hero-stagger-3">
              <div className="rounded-xl bg-[#080B10] border border-[#292E36] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                <div className="px-4 py-2.5 bg-[#0D1117] border-b border-[#292E36] flex items-center justify-between text-[10px] font-mono">
                  <span className="text-[#B0A18A] tracking-[0.14em] tabular-nums">
                    {JOURNEY_OPENING.specimenIndex} · {isEn ? 'ORIGIN ARTIFACT' : 'KÖKEN BELGESİ'}
                  </span>
                  <span className="text-[#AAB7C4]/80">.DOCX</span>
                </div>

                <DarkWordDocumentCover isEn={isEn} compact />

                <dl className="px-4 py-3 bg-[#080B10] border-t border-[#292E36] space-y-1.5 text-[11px]">
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="font-mono text-[#AAB7C4]/75">
                      {isEn ? 'File' : 'Dosya'}
                    </dt>
                    <dd className="font-mono text-[#9AB4CE] truncate">Clinical_Pearls_DS.docx</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <dt className="font-mono text-[#AAB7C4]/75">
                      {isEn ? 'Type' : 'Tür'}
                    </dt>
                    <dd className="text-[#F4F4F5]/90 text-right">{l(JOURNEY_OPENING.specimenType)}</dd>
                  </div>
                  <div className="pt-1 border-t border-[#292E36]/60 text-[10px] text-[#B0A18A] leading-relaxed">
                    {l(JOURNEY_OPENING.specimenProvenance)}
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Restrained Chronology Lead Line Toward Chapter 00 */}
          <div className="mt-8 sm:mt-10 flex flex-col items-center gap-1.5" aria-hidden="true">
            <div className="w-px h-10 bg-gradient-to-b from-[#9AB4CE]/60 to-[#292E36]" />
            <div className="w-1.5 h-1.5 rotate-45 border border-[#9AB4CE]/70 journey-spine-pulse" />
          </div>
        </div>
      </section>

      {/* MOBILE STICKY CHAPTER STRIP (compact <=15% total mobile sticky height) */}
      <div className="lg:hidden sticky top-16 z-30 bg-[#040507]/95 backdrop-blur-md border-b border-[#292E36]">
        <div className="px-3 py-1.5 flex items-center gap-1.5 overflow-x-auto journey-scrollbar-hide">
          {JOURNEY_MILESTONES.map((milestone) => {
            const isActive = milestone.id === activeChapterId;
            return (
              <button
                key={milestone.id}
                type="button"
                onClick={() => scrollToChapter(milestone.id)}
                className={`min-h-[34px] shrink-0 px-2.5 py-1 rounded font-mono text-[11px] tracking-[0.04em] border transition-colors whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[#101823] border-[#9AB4CE]/65 text-[#F4F4F5]'
                    : 'bg-transparent border-[#292E36]/75 text-[#AAB7C4] hover:text-[#F4F4F5]'
                }`}
              >
                {milestone.chapterCode.replace('CHAPTER ', '')} · {l(milestone.shortName)}
              </button>
            );
          })}
        </div>
      </div>

      {/* COMPACT ARCHIVE INDEX SHELF */}
      <section
        aria-label={isEn ? 'Archive collection index' : 'Arşiv koleksiyon dizini'}
        className="border-b border-[#292E36]/75 bg-[#04060A]/80"
      >
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AB4CE]">
              {isEn ? 'ARCHIVE INDEX · 6 ARTIFACTS' : 'ARŞİV DİZİNİ · 6 KAYIT'}
            </span>
            <span className="text-[11px] text-[#AAB7C4]/80">
              {isEn
                ? 'Select any version to jump directly to its chapter'
                : 'İlgili bölüme atlamak için bir sürüm seçin'}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {JOURNEY_MILESTONES.map((m) => {
              const isActive = m.id === activeChapterId;
              const isCyan = m.accentTone === 'cyan';
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => scrollToChapter(m.id)}
                  className={`group text-left rounded-lg border p-2.5 transition-colors cursor-pointer ${
                    isActive
                      ? isCyan
                        ? 'bg-[#08151D] border-[#22D3EE]/55'
                        : 'bg-[#101823] border-[#9AB4CE]/65'
                      : 'bg-[#080B10] border-[#292E36] hover:border-[#9AB4CE]/45'
                  }`}
                >
                  <div className="w-full aspect-[2160/1500] rounded bg-[#000000] border border-[#292E36]/80 overflow-hidden mb-2 flex items-center justify-center">
                    {m.artifact?.src && !failedImages[m.artifact.id] ? (
                      <img
                        src={m.artifact.src}
                        alt=""
                        width={m.artifact.width}
                        height={m.artifact.height}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
                      />
                    ) : m.index === 0 ? (
                      <div className="px-2 py-1 text-center">
                        <div className="font-serif text-[11px] text-[#F4F4F5]">Pearls DS</div>
                        <div className="font-mono text-[9px] text-[#B0A18A]">.DOCX</div>
                      </div>
                    ) : m.index === 4 ? (
                      <div className="grid grid-cols-3 gap-1 w-4/5 h-3/5 opacity-75">
                        <div className="bg-[#101823] border border-[#9AB4CE]/35 rounded-sm col-span-2" />
                        <div className="bg-[#101823] border border-[#9AB4CE]/35 rounded-sm" />
                        <div className="bg-[#101823] border border-[#9AB4CE]/35 rounded-sm" />
                        <div className="bg-[#101823] border border-[#9AB4CE]/35 rounded-sm col-span-2" />
                      </div>
                    ) : (
                      <span className="font-serif text-sm text-[#AAB7C4]">Ψ</span>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-1 font-mono text-[9px] text-[#B0A18A] tabular-nums">
                    <span>ARC-0{m.index}</span>
                    <span className="truncate text-[#AAB7C4]/75">{l(m.dateDisplay).split('·')[0].trim()}</span>
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#F4F4F5] truncate">
                    {l(m.shortName)}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* CHRONICLE TIMELINE BODY */}
      <div className="relative max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* DESKTOP STICKY CHAPTER RAIL & ILLUMINATED TIMELINE SPINE */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24">
            <div className="rounded-xl bg-[#080B10]/95 border border-[#292E36] p-5 space-y-5">
              <div className="flex items-baseline justify-between border-b border-[#292E36] pb-3">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9AB4CE]">
                    {isEn ? 'CHRONOLOGY' : 'KRONOLOJİ'}
                  </div>
                  <div className="font-serif text-base font-medium text-[#F4F4F5] mt-0.5">
                    TRPsych Labs
                  </div>
                </div>
                <span className="font-mono text-[10px] text-[#B0A18A] tabular-nums">
                  0{activeMilestone.index} / 05
                </span>
              </div>

              <div className="relative pl-5 space-y-2.5">
                <div
                  className="absolute left-[7px] top-2 bottom-2 w-px bg-[#292E36]"
                  aria-hidden="true"
                />
                <div
                  className={`absolute left-[7px] top-2 w-px bg-[#9AB4CE] shadow-[0_0_8px_rgba(154,180,206,0.65)] ${
                    prefersReducedMotion ? '' : 'transition-all duration-500'
                  }`}
                  style={{ height: `calc(${spinePercentage}% - 16px)` }}
                  aria-hidden="true"
                />

                {JOURNEY_MILESTONES.map((milestone) => {
                  const isActive = milestone.id === activeChapterId;
                  return (
                    <button
                      key={milestone.id}
                      type="button"
                      onClick={() => scrollToChapter(milestone.id)}
                      className="group relative w-full text-left py-1.5 pl-2 transition-colors cursor-pointer"
                    >
                      <span
                        className={`absolute -left-[17px] top-3 w-2 h-2 rotate-45 border ${
                          prefersReducedMotion ? '' : 'transition-all duration-300'
                        } ${
                          isActive
                            ? 'bg-[#9AB4CE] border-[#9AB4CE] scale-110'
                            : 'bg-[#040507] border-[#292E36] group-hover:border-[#9AB4CE]/60'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.1em] uppercase">
                        <span
                          className={`tabular-nums transition-colors ${
                            isActive ? 'text-[#9AB4CE]' : 'text-[#AAB7C4]/70 group-hover:text-[#AAB7C4]'
                          }`}
                        >
                          {milestone.chapterCode.replace('CHAPTER ', '')}
                        </span>
                        <span className="text-[#292E36]" aria-hidden="true">
                          /
                        </span>
                        <span className="text-[#B0A18A]/90 truncate">
                          {l(milestone.dateDisplay)}
                        </span>
                      </div>
                      <div
                        className={`text-xs font-medium leading-snug transition-colors mt-0.5 ${
                          isActive ? 'text-[#F4F4F5]' : 'text-[#AAB7C4] group-hover:text-[#F4F4F5]'
                        }`}
                      >
                        {l(milestone.title)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* CHAPTERS COLUMN */}
          <div className="lg:col-span-9 min-w-0 space-y-20 sm:space-y-28">
            {JOURNEY_MILESTONES.map((milestone) => {
              const isVisible = prefersReducedMotion || Boolean(visibleChapters[milestone.id]);
              const artifact = milestone.artifact;
              const isImageFailed = artifact?.src ? Boolean(failedImages[artifact.id]) : false;

              /* CHAPTER 00 — THE MANUSCRIPT ROOM */
              if (milestone.id === 'chapter-00') {
                return (
                  <section
                    key={milestone.id}
                    id={milestone.id}
                    data-chapter-id={milestone.id}
                    ref={(el) => {
                      chapterRefs.current[milestone.id] = el;
                    }}
                    className={`scroll-mt-32 lg:scroll-mt-24 journey-reveal ${
                      isVisible ? 'journey-reveal-visible' : ''
                    } border-b border-[#292E36]/80 pb-16 sm:pb-24`}
                  >
                    <div className="space-y-8">
                      <header className="space-y-3">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
                          <span className="text-[#B0A18A] font-semibold">
                            {l(milestone.dateDisplay)}
                          </span>
                          <span className="text-[#292E36]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[#9AB4CE]">{l(milestone.artDirection)}</span>
                          <span className="text-[#292E36]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[#AAB7C4]/70 tabular-nums">00</span>
                        </div>

                        <h2 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[44px] text-[#F4F4F5] tracking-tight leading-[1.1] [text-wrap:balance]">
                          {l(milestone.title)}
                        </h2>
                        <p className="text-sm sm:text-base text-[#9AB4CE] font-medium">
                          {l(milestone.subtitle)}
                        </p>
                      </header>

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        <div className="lg:col-span-5 space-y-5">
                          <p className="text-sm sm:text-base text-[#F4F4F5]/90 leading-[1.8]">
                            {l(milestone.narrative)}
                          </p>
                          {milestone.secondaryNarrative && (
                            <p className="text-sm text-[#AAB7C4] leading-[1.75]">
                              {l(milestone.secondaryNarrative)}
                            </p>
                          )}

                          {artifact && (
                            <dl className="border-t border-b border-[#292E36] py-3.5 space-y-2 text-xs">
                              <div className="flex justify-between gap-3">
                                <dt className="font-mono text-[#AAB7C4]/75">
                                  {isEn ? 'Accession' : 'Arşiv No'}
                                </dt>
                                <dd className="font-mono text-[#B0A18A] tabular-nums">
                                  {artifact.accessionId}
                                </dd>
                              </div>
                              <div className="flex justify-between gap-3">
                                <dt className="font-mono text-[#AAB7C4]/75">
                                  {isEn ? 'Filename' : 'Dosya Adı'}
                                </dt>
                                <dd className="font-mono text-[#F4F4F5] truncate">
                                  {artifact.fileName}
                                </dd>
                              </div>
                              <div className="flex justify-between gap-3">
                                <dt className="font-mono text-[#AAB7C4]/75">
                                  {isEn ? 'Status' : 'Tarih Durumu'}
                                </dt>
                                <dd className="text-[#AAB7C4] text-right">
                                  {l(artifact.dateTag)}
                                </dd>
                              </div>
                            </dl>
                          )}

                          {milestone.disclaimerNote && (
                            <p className="rounded-lg bg-[#080B10] border border-[#B0A18A]/30 px-4 py-3 text-xs text-[#B0A18A] leading-relaxed">
                              {l(milestone.disclaimerNote)}
                            </p>
                          )}
                        </div>

                        {artifact && (
                          <div className="lg:col-span-7">
                            <figure className="journey-frame-reveal rounded-xl bg-[#080B10] border border-[#292E36] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.5)]">
                              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#0D1117] border-b border-[#292E36]">
                                <span className="font-mono text-[11px] text-[#9AB4CE] truncate">
                                  {artifact.versionLabel}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setManuscriptExpanded((prev) => !prev)}
                                  aria-expanded={manuscriptExpanded}
                                  className="min-h-[34px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#080B10] hover:bg-[#101823] border border-[#292E36] font-mono text-[10px] text-[#F4F4F5] transition-colors whitespace-nowrap cursor-pointer"
                                >
                                  {manuscriptExpanded ? (
                                    <ZoomOut className="w-3 h-3 text-[#B0A18A]" />
                                  ) : (
                                    <ZoomIn className="w-3 h-3 text-[#B0A18A]" />
                                  )}
                                  <span>
                                    {manuscriptExpanded
                                      ? isEn
                                        ? 'Compact view'
                                        : 'Standart görünüm'
                                      : isEn
                                        ? 'Inspect structure'
                                        : 'Yapıyı incele'}
                                  </span>
                                </button>
                              </div>

                              <DarkWordDocumentCover isEn={isEn} expanded={manuscriptExpanded} />

                              <figcaption className="px-4 sm:px-5 py-3 bg-[#0B0E14] border-t border-[#292E36] text-xs text-[#AAB7C4] leading-relaxed space-y-1">
                                <div className="text-[#F4F4F5]/90">{l(artifact.caption)}</div>
                                <div className="text-[11px] text-[#B0A18A]/85">
                                  {l(artifact.provenanceNote)}
                                </div>
                              </figcaption>
                            </figure>
                          </div>
                        )}
                      </div>
                    </div>
                  </section>
                );
              }

              /* CHAPTER 01 — THE FIRST INTERFACE (PSİKİYATRİDB) */
              if (milestone.id === 'chapter-01') {
                return (
                  <section
                    key={milestone.id}
                    id={milestone.id}
                    data-chapter-id={milestone.id}
                    ref={(el) => {
                      chapterRefs.current[milestone.id] = el;
                    }}
                    className={`scroll-mt-32 lg:scroll-mt-24 journey-reveal ${
                      isVisible ? 'journey-reveal-visible' : ''
                    } border-b border-[#292E36]/80 pb-16 sm:pb-24`}
                  >
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
                        <div className="lg:col-span-7 space-y-2.5">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
                            <span className="text-[#B0A18A] font-semibold">
                              {l(milestone.dateDisplay)}
                            </span>
                            <span className="text-[#292E36]" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#9AB4CE]">{l(milestone.artDirection)}</span>
                            <span className="text-[#292E36]" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#AAB7C4]/70 tabular-nums">01</span>
                          </div>
                          <h2 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[42px] text-[#F4F4F5] tracking-tight leading-[1.12]">
                            {l(milestone.title)}
                          </h2>
                          <p className="text-sm sm:text-base text-[#9AB4CE] font-medium">
                            {l(milestone.subtitle)}
                          </p>
                        </div>

                        <div className="lg:col-span-5">
                          <p className="text-sm text-[#AAB7C4] leading-[1.75]">
                            {l(milestone.narrative)}
                          </p>
                        </div>
                      </div>

                      {artifact && (
                        <ArtifactInspectorFrame
                          artifact={artifact}
                          isEn={isEn}
                          isFailed={isImageFailed}
                          onImageError={() =>
                            setFailedImages((prev) => ({ ...prev, [artifact.id]: true }))
                          }
                          onInspect={openLightbox}
                          accentTone="steel"
                        />
                      )}
                    </div>
                  </section>
                );
              }

              /* CHAPTER 02 — THE EXPERIMENTAL INTERFACE (PSYCHDS CYAN EDITION) */
              if (milestone.id === 'chapter-02') {
                return (
                  <section
                    key={milestone.id}
                    id={milestone.id}
                    data-chapter-id={milestone.id}
                    ref={(el) => {
                      chapterRefs.current[milestone.id] = el;
                    }}
                    className={`scroll-mt-32 lg:scroll-mt-24 journey-reveal ${
                      isVisible ? 'journey-reveal-visible' : ''
                    } border-b border-[#292E36]/80 pb-16 sm:pb-24 relative`}
                  >
                    <div className="relative rounded-2xl border border-[#22D3EE]/25 bg-[#040B12]/70 p-5 sm:p-8 space-y-6 overflow-hidden">
                      <div
                        className="journey-cyan-halo absolute inset-0 pointer-events-none"
                        aria-hidden="true"
                      />

                      <div className="relative z-10 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#22D3EE]/20">
                          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
                            <span className="text-[#67E8F9] font-semibold">
                              {l(milestone.dateDisplay)}
                            </span>
                            <span className="text-[#22D3EE]/30" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#AAB7C4]">{l(milestone.artDirection)}</span>
                            <span className="text-[#22D3EE]/30" aria-hidden="true">
                              ·
                            </span>
                            <span className="text-[#67E8F9]/75 tabular-nums">02</span>
                          </div>
                          <span className="font-mono text-[10px] tracking-[0.14em] text-[#67E8F9]/80">
                            PSYCHDS · CYAN PALETTE ARCHIVE
                          </span>
                        </div>

                        <h2 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[42px] text-[#F4F4F5] tracking-tight leading-[1.12]">
                          {l(milestone.title)}
                        </h2>
                        <p className="text-sm sm:text-base text-[#67E8F9]/90 font-medium">
                          {l(milestone.subtitle)}
                        </p>
                        <p className="text-sm sm:text-base text-[#AAB7C4] leading-[1.75] max-w-[62ch]">
                          {l(milestone.narrative)}
                        </p>
                      </div>

                      {artifact && (
                        <div className="relative z-10">
                          <ArtifactInspectorFrame
                            artifact={artifact}
                            isEn={isEn}
                            isFailed={isImageFailed}
                            onImageError={() =>
                              setFailedImages((prev) => ({ ...prev, [artifact.id]: true }))
                            }
                            onInspect={openLightbox}
                            accentTone="cyan"
                          />
                        </div>
                      )}
                    </div>
                  </section>
                );
              }

              /* CHAPTER 03 — THE DESIGN TURNING POINT (CYAN VS MONOCHROME COMPARATOR) */
              if (milestone.id === 'chapter-03') {
                return (
                  <section
                    key={milestone.id}
                    id={milestone.id}
                    data-chapter-id={milestone.id}
                    ref={(el) => {
                      chapterRefs.current[milestone.id] = el;
                    }}
                    className={`scroll-mt-32 lg:scroll-mt-24 journey-reveal ${
                      isVisible ? 'journey-reveal-visible' : ''
                    } border-b border-[#292E36]/80 pb-16 sm:pb-24`}
                  >
                    <div className="space-y-6">
                      <header className="space-y-2.5 border-b border-[#F4F4F5]/20 pb-5">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
                          <span className="text-[#F4F4F5] font-semibold">
                            {l(milestone.dateDisplay)}
                          </span>
                          <span className="text-[#292E36]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[#AAB7C4]">{l(milestone.artDirection)}</span>
                          <span className="text-[#292E36]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[#AAB7C4]/70 tabular-nums">03</span>
                        </div>

                        <h2 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[42px] text-[#FFFFFF] tracking-tight leading-[1.12]">
                          {l(milestone.title)}
                        </h2>
                        <p className="text-sm sm:text-base text-[#F4F4F5]/85 font-medium">
                          {l(milestone.subtitle)}
                        </p>
                      </header>

                      <p className="text-sm sm:text-base text-[#AAB7C4] leading-[1.8] max-w-[64ch]">
                        {l(milestone.narrative)}
                      </p>

                      {cyanArtifact && monoArtifact && (
                        <CyanVsMonochromeComparator
                          cyanArtifact={cyanArtifact}
                          monoArtifact={monoArtifact}
                          isEn={isEn}
                          cyanFailed={Boolean(failedImages[cyanArtifact.id])}
                          monoFailed={isImageFailed}
                          onCyanError={() =>
                            setFailedImages((prev) => ({ ...prev, [cyanArtifact.id]: true }))
                          }
                          onMonoError={() =>
                            setFailedImages((prev) => ({ ...prev, [monoArtifact.id]: true }))
                          }
                          onInspect={openLightbox}
                        />
                      )}

                      {milestone.secondaryNarrative && (
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-2 border-t border-[#292E36]/70">
                          <div className="md:col-span-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F4F4F5]">
                            {isEn ? 'WHAT CHANGED IN 24 HOURS' : '24 SAATTE NE DEĞİŞTİ'}
                          </div>
                          <p className="md:col-span-8 text-xs sm:text-sm text-[#AAB7C4] leading-relaxed">
                            {l(milestone.secondaryNarrative)}
                          </p>
                        </div>
                      )}

                      {artifact?.annotations && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                          {artifact.annotations.map((ann) => (
                            <div
                              key={ann.id}
                              className="rounded-lg bg-[#080B10] border border-[#292E36] p-4 space-y-1.5"
                            >
                              <div className="font-mono text-[10px] text-[#B0A18A] tabular-nums">
                                {ann.code}
                              </div>
                              <div className="text-xs font-semibold text-[#F4F4F5]">
                                {l(ann.title)}
                              </div>
                              <p className="text-xs text-[#AAB7C4] leading-relaxed">
                                {l(ann.detail)}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </section>
                );
              }

              /* CHAPTER 04 — THE LIVING PLATFORM (TRPSYCH LABS BENTO + VERIFIED METRICS) */
              if (milestone.id === 'chapter-04') {
                return (
                  <section
                    key={milestone.id}
                    id={milestone.id}
                    data-chapter-id={milestone.id}
                    ref={(el) => {
                      chapterRefs.current[milestone.id] = el;
                    }}
                    className={`scroll-mt-32 lg:scroll-mt-24 journey-reveal ${
                      isVisible ? 'journey-reveal-visible' : ''
                    } border-b border-[#292E36]/80 pb-16 sm:pb-24`}
                  >
                    <div className="space-y-8">
                      <header className="space-y-3">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
                          <span className="text-[#B0A18A] font-semibold">
                            {l(milestone.dateDisplay)}
                          </span>
                          <span className="text-[#292E36]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[#9AB4CE]">{l(milestone.artDirection)}</span>
                          <span className="text-[#292E36]" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-[#AAB7C4]/70 tabular-nums">04</span>
                        </div>

                        <h2 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[42px] text-[#F4F4F5] tracking-tight leading-[1.12]">
                          {l(milestone.title)}
                        </h2>
                        <p className="text-sm sm:text-base text-[#9AB4CE] font-medium">
                          {l(milestone.subtitle)}
                        </p>
                        <p className="text-sm sm:text-base text-[#AAB7C4] leading-[1.8] max-w-[64ch]">
                          {l(milestone.narrative)}
                        </p>
                      </header>

                      {/* Interactive 6-Tile Studio Bento Composition */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5">
                        {LIVING_PLATFORM_BENTO_TILES.map((tile, idx) => {
                          const spanClass =
                            idx === 0
                              ? 'lg:col-span-7 bg-[#101823]'
                              : idx === 1
                                ? 'lg:col-span-5 bg-[#0B111A]'
                                : idx === 2
                                  ? 'lg:col-span-4 bg-[#080B10]'
                                  : idx === 3
                                    ? 'lg:col-span-4 bg-[#080B10]'
                                    : idx === 4
                                      ? 'lg:col-span-4 bg-[#080B10]'
                                      : 'sm:col-span-2 lg:col-span-12 bg-[#0D141E]';

                          const href = getRoutePath(tile.portal, tile.section, tile.targetId, lang);

                          return (
                            <a
                              key={tile.id}
                              href={href}
                              onClick={(e) => {
                                if (
                                  e.metaKey ||
                                  e.ctrlKey ||
                                  e.shiftKey ||
                                  e.altKey ||
                                  e.button !== 0
                                ) {
                                  return;
                                }
                                e.preventDefault();
                                onNavigatePortal(tile.portal, tile.section, tile.targetId);
                              }}
                              className={`group ${spanClass} rounded-xl border border-[#292E36] hover:border-[#9AB4CE]/65 p-5 flex flex-col justify-between gap-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE]`}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="space-y-1">
                                  <div className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#B0A18A]">
                                    {tile.code} · {l(tile.category)}
                                  </div>
                                  <h3 className="font-serif text-xl sm:text-[22px] font-semibold text-[#F4F4F5] tracking-tight group-hover:text-[#FFFFFF]">
                                    {l(tile.title)}
                                  </h3>
                                </div>
                                <ArrowUpRight className="w-4 h-4 text-[#9AB4CE] shrink-0 mt-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </div>

                              <p className="text-xs sm:text-sm text-[#AAB7C4] leading-relaxed">
                                {l(tile.summary)}
                              </p>

                              <div className="pt-3 border-t border-[#292E36]/80 flex items-baseline justify-between gap-2">
                                <span className="font-mono text-lg font-semibold text-[#F4F4F5] tabular-nums">
                                  {tile.metricValue}
                                </span>
                                <span className="text-[11px] text-[#9AB4CE]">
                                  {l(tile.metricLabel)}
                                </span>
                              </div>
                            </a>
                          );
                        })}
                      </div>

                      {/* Verified Platform Metrics Strip */}
                      {milestone.verifiedStats && (
                        <div className="rounded-xl bg-[#080B10] border border-[#292E36] overflow-hidden">
                          <div className="px-4 sm:px-5 py-3 bg-[#0D1117] border-b border-[#292E36] flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#9AB4CE]">
                              {isEn
                                ? 'VERIFIED PLATFORM INVENTORY'
                                : 'DOĞRULANMIŞ PLATFORM ENVANTERİ'}
                            </span>
                            <span className="font-mono text-[10px] text-[#B0A18A]">
                              platformMetrics.generated.ts
                            </span>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 sm:divide-x divide-[#292E36]">
                            {milestone.verifiedStats.map((stat) => (
                              <div key={stat.label.en} className="p-4 space-y-1">
                                <div className="font-mono text-xl font-semibold text-[#F4F4F5] tabular-nums">
                                  {stat.value}
                                </div>
                                <div className="text-xs font-medium text-[#9AB4CE]">
                                  {l(stat.label)}
                                </div>
                                <div className="text-[11px] text-[#AAB7C4]/80">
                                  {l(stat.detail)}
                                </div>
                              </div>
                            ))}
                          </div>

                          {milestone.indexSummaryNote && (
                            <div className="px-4 sm:px-5 py-3 bg-[#0B0E14] border-t border-[#292E36] text-xs text-[#AAB7C4] flex flex-wrap items-center justify-between gap-2">
                              <span>{l(milestone.indexSummaryNote)}</span>
                              {artifact && (
                                <span className="text-[11px] text-[#B0A18A]/85">
                                  {l(artifact.provenanceNote)}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </section>
                );
              }

              /* CHAPTER 05 — THE NEXT CHAPTER (AN OPEN ENDING) */
              return (
                <section
                  key={milestone.id}
                  id={milestone.id}
                  data-chapter-id={milestone.id}
                  ref={(el) => {
                    chapterRefs.current[milestone.id] = el;
                  }}
                  className={`scroll-mt-32 lg:scroll-mt-24 journey-reveal ${
                    isVisible ? 'journey-reveal-visible' : ''
                  }`}
                >
                  <div className="space-y-8">
                    <header className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em]">
                        <span className="text-[#B0A18A] font-semibold">
                          {l(milestone.dateDisplay)}
                        </span>
                        <span className="text-[#292E36]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#9AB4CE]">{l(milestone.artDirection)}</span>
                        <span className="text-[#292E36]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#AAB7C4]/70 tabular-nums">05</span>
                      </div>

                      <h2 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[42px] text-[#F4F4F5] tracking-tight leading-[1.12]">
                        {l(milestone.title)}
                      </h2>
                      <p className="text-sm sm:text-base text-[#9AB4CE] font-medium">
                        {l(milestone.subtitle)}
                      </p>
                      <p className="text-sm sm:text-base text-[#AAB7C4] leading-[1.75] max-w-[62ch]">
                        {l(milestone.narrative)}
                      </p>
                    </header>

                    {/* Minimal Pure Black Editorial Closing Statement */}
                    <div className="rounded-xl bg-[#000000] border border-[#292E36] p-7 sm:p-10 space-y-6">
                      <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#B0A18A]">
                        TRPSYCH LABS · 2026 — {isEn ? 'PRESENT' : 'GÜNÜMÜZ'}
                      </div>
                      <h3 className="font-serif text-2xl sm:text-4xl font-semibold text-[#F4F4F5] tracking-tight leading-tight">
                        “{l(JOURNEY_CLOSING.headline)}”
                      </h3>
                      <p className="text-sm sm:text-base text-[#AAB7C4] leading-relaxed max-w-[56ch]">
                        {l(JOURNEY_CLOSING.body)}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={getRoutePath('explore', undefined, undefined, lang)}
                          onClick={(e) => {
                            if (
                              e.metaKey ||
                              e.ctrlKey ||
                              e.shiftKey ||
                              e.altKey ||
                              e.button !== 0
                            )
                              return;
                            e.preventDefault();
                            onNavigatePortal('explore');
                          }}
                          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F4F4F5] hover:bg-[#FFFFFF] text-[#000000] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                        >
                          <Compass className="w-4 h-4" />
                          <span>{isEn ? 'Explore the Platform' : 'Platformu Keşfet'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </a>

                        <a
                          href={getRoutePath('about', undefined, undefined, lang)}
                          onClick={(e) => {
                            if (
                              e.metaKey ||
                              e.ctrlKey ||
                              e.shiftKey ||
                              e.altKey ||
                              e.button !== 0
                            )
                              return;
                            e.preventDefault();
                            onNavigatePortal('about');
                          }}
                          className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#080B10] hover:bg-[#101823] border border-[#292E36] text-[#F4F4F5] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap"
                        >
                          <ArrowLeft className="w-4 h-4 text-[#9AB4CE]" />
                          <span>{isEn ? 'Back to About' : 'Hakkında Sayfasına Dön'}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </section>
              );
            })}

            {/* Understated Archival Authenticity Note */}
            <aside
              aria-label={isEn ? 'Archival authenticity note' : 'Arşiv bilgilendirme notu'}
              className="rounded-xl bg-[#080B10] border border-[#292E36] px-5 py-4 text-xs text-[#AAB7C4] leading-relaxed"
            >
              {l(HISTORICAL_ARCHIVE_DISCLAIMER)}
            </aside>
          </div>
        </div>
      </div>

      {/* ACCESSIBLE ARCHIVE IMAGE LIGHTBOX */}
      {lightboxArtifact && lightboxArtifact.src && (
        <div
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={l(lightboxArtifact.alt)}
          className="fixed inset-0 z-50 bg-[#000000]/94 backdrop-blur-md flex flex-col justify-between p-3 sm:p-6 overscroll-contain"
          onClick={closeLightbox}
        >
          <div
            className="max-w-6xl w-full mx-auto flex items-center justify-between gap-3 pb-3 border-b border-[#292E36]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <div className="font-mono text-xs text-[#9AB4CE] truncate">
                {lightboxArtifact.versionLabel}
              </div>
              <div className="text-xs text-[#AAB7C4] truncate">
                {l(lightboxArtifact.dateTag)}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsLightboxZoomed((z) => !z)}
                aria-pressed={isLightboxZoomed}
                aria-label={
                  isLightboxZoomed
                    ? isEn
                      ? 'Fit image to screen'
                      : 'Görseli ekrana sığdır'
                    : isEn
                      ? 'Zoom in to inspect image'
                      : 'Yakınlaştırarak incele'
                }
                className="min-h-[44px] min-w-[44px] px-3 rounded-lg bg-[#101823] hover:bg-[#172130] border border-[#292E36] inline-flex items-center justify-center gap-1.5 text-xs font-mono text-[#F4F4F5] transition-colors cursor-pointer"
              >
                {isLightboxZoomed ? (
                  <ZoomOut className="w-4 h-4 text-[#9AB4CE]" />
                ) : (
                  <ZoomIn className="w-4 h-4 text-[#9AB4CE]" />
                )}
                <span className="hidden sm:inline">
                  {isLightboxZoomed ? (isEn ? 'Fit' : 'Sığdır') : isEn ? 'Zoom' : 'Yakınlaştır'}
                </span>
              </button>

              <button
                ref={lightboxCloseBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label={isEn ? 'Close archive preview' : 'Arşiv önizlemesini kapat'}
                className="min-w-[44px] min-h-[44px] rounded-lg bg-[#101823] hover:bg-[#172130] border border-[#292E36] flex items-center justify-center text-[#F4F4F5] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className={`flex-1 min-h-0 py-3 sm:py-4 ${
              isLightboxZoomed
                ? 'overflow-auto touch-pan-x touch-pan-y flex items-start justify-start sm:justify-center'
                : 'flex items-center justify-center overflow-hidden'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxArtifact.src}
              alt={l(lightboxArtifact.alt)}
              width={lightboxArtifact.width}
              height={lightboxArtifact.height}
              onClick={() => setIsLightboxZoomed((z) => !z)}
              className={
                isLightboxZoomed
                  ? 'w-[180vw] sm:w-[145vw] max-w-none h-auto rounded-lg border border-[#292E36] bg-[#040507] cursor-zoom-out'
                  : 'max-w-full max-h-[68vh] sm:max-h-[75vh] w-auto h-auto object-contain rounded-lg border border-[#292E36] bg-[#040507] cursor-zoom-in'
              }
            />
          </div>

          <div
            className="max-w-4xl w-full mx-auto text-center space-y-1.5 pt-3 border-t border-[#292E36]"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs sm:text-sm text-[#F4F4F5]">{l(lightboxArtifact.caption)}</p>
            <p className="text-[11px] text-[#B0A18A]/90 leading-relaxed">
              {l(HISTORICAL_ARCHIVE_DISCLAIMER)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
