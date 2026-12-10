import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Eye,
  BookOpen,
  Minimize2,
  Maximize2
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export interface NarrationStep {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  clinicalNote: string;
}

export interface SharedSceneSettings {
  showLabels: boolean;
  autoRotate: boolean;
  simSpeed: number;
  isPaused: boolean;
}

interface ExperimentalHudProps {
  /** Current narration steps for the 3D story tour */
  steps: NarrationStep[];
  activeStepIndex: number;
  onSelectStep: (index: number) => void;
  autoTour: boolean;
  onToggleAutoTour: () => void;
  /** Optional override info when user clicks a 3D node directly */
  selectedInspection?: {
    eyebrow: string;
    title: string;
    description: string;
    highlightNote?: string;
    onClear?: () => void;
  } | null;
  /** Shared visual & playback settings */
  settings: SharedSceneSettings;
  onUpdateSettings: (patch: Partial<SharedSceneSettings>) => void;
  onResetCamera: () => void;
  /** Scene-specific interactive parameter controls rendered inside "Parameters" tab */
  parameterControls: React.ReactNode;
  /** Optional extra view sliders (e.g. X-Ray transparency, Exploded layer) */
  extraVisualControls?: React.ReactNode;
  /** Optional extra action link (e.g. jump to clinical module) */
  footerAction?: React.ReactNode;
}

export const ExperimentalHud: React.FC<ExperimentalHudProps> = ({
  steps,
  activeStepIndex,
  onSelectStep,
  autoTour,
  onToggleAutoTour,
  selectedInspection,
  settings,
  onUpdateSettings,
  onResetCamera,
  parameterControls,
  extraVisualControls,
  footerAction
}) => {
  const { isEn } = useLanguage();
  const [isDockOpen, setIsDockOpen] = useState(true);
  const [dockTab, setDockTab] = useState<'params' | 'settings'>('params');
  const [isNarrativeMinimized, setIsNarrativeMinimized] = useState(false);

  const activeStep = steps[activeStepIndex] || steps[0];
  const padStep = (n: number) => String(n).padStart(2, '0');

  return (
    <>
      {/* Top-Left Midnight Research Scientific Inspector */}
      <div className="absolute top-3 left-3 z-10 w-[calc(100%-24px)] sm:w-auto sm:max-w-[368px] bg-[#101820]/94 backdrop-blur-md border border-[#293341] rounded-xl text-[#F4F4F5] pointer-events-auto transition-colors duration-150">
        {isNarrativeMinimized ? (
          <div className="px-3.5 py-2.5 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-mono tabular-nums tracking-[0.06em] text-[#9AB4CE]">
                {selectedInspection
                  ? selectedInspection.eyebrow
                  : isEn
                  ? `Inspector · ${padStep(activeStepIndex + 1)}/${padStep(steps.length)}`
                  : `İnceleyici · ${padStep(activeStepIndex + 1)}/${padStep(steps.length)}`}
              </div>
              <div className="text-xs font-serif font-semibold text-[#F4F4F5] truncate mt-0.5">
                {selectedInspection ? selectedInspection.title : activeStep?.title}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsNarrativeMinimized(false)}
              className="min-w-[34px] min-h-[34px] flex items-center justify-center text-[#9AB4CE] hover:bg-[#1B2532] border border-[#293341] rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] cursor-pointer shrink-0"
              title={isEn ? 'Expand inspector' : 'İnceleyiciyi Genişlet'}
              aria-label={isEn ? 'Expand inspector' : 'İnceleyiciyi Genişlet'}
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="p-3.5 sm:p-4 space-y-2.5 max-h-[44vh] sm:max-h-[420px] overflow-y-auto scrollbar-none">
            <div className="flex items-start justify-between gap-2 pb-2 border-b border-[#293341]">
              <div className="min-w-0">
                <div className="text-[10.5px] font-mono tabular-nums tracking-[0.05em] text-[#9AB4CE]">
                  {selectedInspection
                    ? selectedInspection.eyebrow
                    : isEn
                    ? `Inspector · Step ${padStep(activeStepIndex + 1)} / ${padStep(steps.length)}`
                    : `İnceleyici · Adım ${padStep(activeStepIndex + 1)} / ${padStep(steps.length)}`}
                </div>
                <h3 className="font-serif font-semibold text-[15px] sm:text-base text-[#F4F4F5] leading-snug mt-0.5 [text-wrap:balance]">
                  {selectedInspection ? selectedInspection.title : activeStep?.title}
                </h3>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {selectedInspection?.onClear && (
                  <button
                    type="button"
                    onClick={selectedInspection.onClear}
                    className="px-2 py-1 text-[10.5px] font-medium text-[#9AB4CE] bg-[#182331] hover:bg-[#1B2532] border border-[#293341] rounded-md cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE]"
                  >
                    {isEn ? 'Back to Guide' : 'Anlatıma Dön'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsNarrativeMinimized(true)}
                  className="min-w-[30px] min-h-[30px] flex items-center justify-center text-[#AAB7C4] hover:text-[#F4F4F5] hover:bg-[#1B2532] rounded-md cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE]"
                  title={isEn ? 'Minimize inspector' : 'İnceleyiciyi Küçült'}
                  aria-label={isEn ? 'Minimize inspector' : 'İnceleyiciyi Küçült'}
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {selectedInspection ? (
              <div className="space-y-2">
                <p className="text-xs text-[#AAB7C4] leading-relaxed">
                  {selectedInspection.description}
                </p>
                {selectedInspection.highlightNote && (
                  <p className="text-xs text-[#F4F4F5] leading-relaxed bg-[#182331] border border-[#293341] rounded-lg p-2.5">
                    {selectedInspection.highlightNote}
                  </p>
                )}
              </div>
            ) : (
              activeStep && (
                <div className="space-y-2">
                  <div className="text-[11px] font-medium text-[#9AB4CE] leading-snug">
                    {activeStep.subtitle}
                  </div>
                  <p className="text-xs text-[#AAB7C4] leading-relaxed">
                    {activeStep.body}
                  </p>
                  <p className="text-xs text-[#F4F4F5] leading-relaxed bg-[#182331] border border-[#293341] rounded-lg p-2.5">
                    {activeStep.clinicalNote}
                  </p>
                </div>
              )
            )}

            {/* Step Navigation Bar */}
            {steps.length > 0 && (
              <div className="pt-2 border-t border-[#293341] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectStep((activeStepIndex - 1 + steps.length) % steps.length)
                    }
                    className="min-w-[28px] min-h-[28px] flex items-center justify-center text-[#AAB7C4] hover:text-[#F4F4F5] hover:bg-[#1B2532] border border-[#293341] rounded-md cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE]"
                    title={isEn ? 'Previous step' : 'Önceki Adım'}
                    aria-label={isEn ? 'Previous step' : 'Önceki Adım'}
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex items-center gap-1 px-0.5">
                    {steps.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => onSelectStep(idx)}
                        className={`w-6 h-6 text-[10px] font-mono tabular-nums font-semibold rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] ${
                          idx === activeStepIndex
                            ? 'bg-[#9AB4CE] text-[#090D13]'
                            : 'bg-[#182331] text-[#AAB7C4] hover:bg-[#1B2532] hover:text-[#F4F4F5] border border-[#293341]'
                        }`}
                        title={s.title}
                      >
                        {idx + 1}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectStep((activeStepIndex + 1) % steps.length)}
                    className="min-w-[28px] min-h-[28px] flex items-center justify-center text-[#AAB7C4] hover:text-[#F4F4F5] hover:bg-[#1B2532] border border-[#293341] rounded-md cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE]"
                    title={isEn ? 'Next step' : 'Sonraki Adım'}
                    aria-label={isEn ? 'Next step' : 'Sonraki Adım'}
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onToggleAutoTour}
                  aria-pressed={autoTour}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 text-[10.5px] font-medium rounded-md border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] ${
                    autoTour
                      ? 'bg-[#9AB4CE] text-[#090D13] border-[#9AB4CE] font-semibold'
                      : 'bg-[#182331] text-[#AAB7C4] border-[#293341] hover:bg-[#1B2532] hover:text-[#F4F4F5]'
                  }`}
                >
                  <BookOpen className="w-3 h-3" />
                  <span>{autoTour ? (isEn ? 'Tour On' : 'Tur Açık') : (isEn ? 'Auto Tour' : 'Otomatik Tur')}</span>
                </button>
              </div>
            )}

            {footerAction && (
              <div className="pt-1 midnight-hud-scope">{footerAction}</div>
            )}
          </div>
        )}
      </div>

      {/* Collapsible Unified Bottom Scientific Parameter & Viewing-Mode Dock */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 w-[calc(100%-24px)] max-w-[980px] flex flex-col items-center pointer-events-none">
        <button
          type="button"
          onClick={() => setIsDockOpen(!isDockOpen)}
          aria-expanded={isDockOpen}
          className="pointer-events-auto mb-1 inline-flex items-center gap-1.5 px-3 py-1 bg-[#101820]/95 backdrop-blur-md border border-[#293341] hover:border-[#8495AA] rounded-t-lg text-[11px] font-medium text-[#F4F4F5] cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE]"
        >
          {isDockOpen ? (
            <ChevronDown className="w-3.5 h-3.5 text-[#9AB4CE]" />
          ) : (
            <ChevronUp className="w-3.5 h-3.5 text-[#9AB4CE]" />
          )}
          <span>
            {isDockOpen
              ? isEn
                ? 'Hide Control Dock'
                : 'Kontrol Panelini Gizle'
              : isEn
              ? 'Parameters & Viewing Modes'
              : 'Parametreler & Görünüm Modları'}
          </span>
        </button>

        {isDockOpen && (
          <div className="pointer-events-auto w-full bg-[#101820]/94 backdrop-blur-md border border-[#293341] rounded-xl p-3 space-y-2.5 text-[#F4F4F5] max-h-[42vh] overflow-y-auto sm:overflow-visible">
            {/* Top Bar inside Dock: Segmented Switcher + Playback / Reset */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#293341]">
              <div className="inline-flex items-center p-0.5 bg-[#090D13] border border-[#293341] rounded-lg gap-1">
                <button
                  type="button"
                  onClick={() => setDockTab('params')}
                  className={`min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] ${
                    dockTab === 'params'
                      ? 'bg-[#9AB4CE] text-[#090D13] font-semibold'
                      : 'text-[#AAB7C4] hover:text-[#F4F4F5]'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Simulation Parameters' : 'Simülasyon Parametreleri'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDockTab('settings')}
                  className={`min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] ${
                    dockTab === 'settings'
                      ? 'bg-[#9AB4CE] text-[#090D13] font-semibold'
                      : 'text-[#AAB7C4] hover:text-[#F4F4F5]'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Viewing Modes & Layers' : 'Görünüm Modları & Katmanlar'}</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ isPaused: !settings.isPaused })}
                  aria-pressed={settings.isPaused}
                  className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium text-[#F4F4F5] bg-[#182331] hover:bg-[#1B2532] border border-[#293341] hover:border-[#8495AA] rounded-lg cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE]"
                >
                  {settings.isPaused ? (
                    <Play className="w-3.5 h-3.5 text-[#9AB4CE]" />
                  ) : (
                    <Pause className="w-3.5 h-3.5 text-[#9AB4CE]" />
                  )}
                  <span>{settings.isPaused ? (isEn ? 'Play' : 'Oynat') : (isEn ? 'Pause' : 'Duraklat')}</span>
                </button>
                <button
                  type="button"
                  onClick={onResetCamera}
                  className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-medium text-[#F4F4F5] bg-[#182331] hover:bg-[#1B2532] border border-[#293341] hover:border-[#8495AA] rounded-lg cursor-pointer transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE]"
                  title={isEn ? 'Reset camera and parameters' : 'Kamerayı ve Ayarları Sıfırla'}
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#9AB4CE]" />
                  <span className="hidden sm:inline">{isEn ? 'Reset View' : 'Görünümü Sıfırla'}</span>
                </button>
              </div>
            </div>

            {/* Active Dock Content */}
            {dockTab === 'params' ? (
              <div className="midnight-hud-scope flex flex-wrap items-center justify-between gap-3">
                {parameterControls}
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ showLabels: !settings.showLabels })}
                    aria-pressed={settings.showLabels}
                    className={`min-h-[34px] px-2.5 py-1 text-[11px] font-medium rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] ${
                      settings.showLabels
                        ? 'bg-[#9AB4CE] text-[#090D13] border-[#9AB4CE] font-semibold'
                        : 'bg-[#182331] text-[#AAB7C4] border-[#293341] hover:bg-[#1B2532] hover:text-[#F4F4F5]'
                    }`}
                  >
                    {isEn ? '3D Annotations:' : '3D Etiket Modu:'}{' '}
                    {settings.showLabels ? (isEn ? 'On' : 'Açık') : (isEn ? 'Off' : 'Kapalı')}
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ autoRotate: !settings.autoRotate })}
                    aria-pressed={settings.autoRotate}
                    className={`min-h-[34px] px-2.5 py-1 text-[11px] font-medium rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] ${
                      settings.autoRotate
                        ? 'bg-[#9AB4CE] text-[#090D13] border-[#9AB4CE] font-semibold'
                        : 'bg-[#182331] text-[#AAB7C4] border-[#293341] hover:bg-[#1B2532] hover:text-[#F4F4F5]'
                    }`}
                  >
                    {isEn ? 'Camera Orbit:' : 'Otomatik Yörünge:'}{' '}
                    {settings.autoRotate ? (isEn ? 'Auto' : 'Aktif') : (isEn ? 'Manual' : 'Manuel')}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium text-[#AAB7C4] whitespace-nowrap">
                      {isEn ? 'Time Scale' : 'Simülasyon Hızı'}{' '}
                      <span className="font-mono tabular-nums text-[#F4F4F5]">
                        ({settings.simSpeed.toFixed(1)}x)
                      </span>
                    </span>
                    <input
                      type="range"
                      min={0.4}
                      max={2.4}
                      step={0.2}
                      value={settings.simSpeed}
                      onChange={(e) =>
                        onUpdateSettings({ simSpeed: Number(e.target.value) })
                      }
                      aria-label={isEn ? 'Simulation speed' : 'Simülasyon hızı'}
                      className="w-24 accent-[#9AB4CE] cursor-pointer"
                    />
                  </div>
                  {extraVisualControls && (
                    <div className="midnight-hud-scope flex flex-wrap items-center gap-2">
                      {extraVisualControls}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};
