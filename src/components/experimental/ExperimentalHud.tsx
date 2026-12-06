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
  /** Scene-specific interactive parameter controls rendered inside "Parametreler" tab */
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

  return (
    <>
      {/* Top-Left Editorial Narration & Inspection Card */}
      <div className="absolute top-3.5 left-3.5 z-10 max-w-[calc(100%-28px)] sm:max-w-[360px] bg-white/95 border border-[#D5DEE7] rounded-xl pointer-events-auto">
        {isNarrativeMinimized ? (
          <div className="px-3.5 py-2 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-semibold uppercase tracking-[0.06em] text-[#566A77]">
                {isEn ? `Guide ${activeStepIndex + 1}/${steps.length}` : `Anlatım ${activeStepIndex + 1}/${steps.length}`}
              </div>
              <div className="text-xs font-serif font-semibold text-[#0F1C2E] truncate">
                {selectedInspection ? selectedInspection.title : activeStep?.title}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsNarrativeMinimized(false)}
              className="p-1.5 text-[#1B2A41] hover:bg-[#E9EEF3] rounded-lg transition-colors cursor-pointer shrink-0"
              title={isEn ? 'Expand guide' : 'Anlatımı Genişlet'}
            >
              <Maximize2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <div className="p-3.5 sm:p-4 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#566A77]">
                  {selectedInspection
                    ? selectedInspection.eyebrow
                    : isEn
                    ? `3D Guide · Step ${activeStepIndex + 1} / ${steps.length}`
                    : `3D Anlatım · Adım ${activeStepIndex + 1} / ${steps.length}`}
                </div>
                <h3 className="font-serif font-semibold text-base sm:text-[17px] text-[#0F1C2E] leading-snug">
                  {selectedInspection ? selectedInspection.title : activeStep?.title}
                </h3>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {selectedInspection?.onClear && (
                  <button
                    type="button"
                    onClick={selectedInspection.onClear}
                    className="px-2 py-1 text-[10px] font-medium text-[#1B2A41] bg-[#E9EEF3] hover:bg-[#D5DEE7] rounded-md cursor-pointer transition-colors"
                  >
                    {isEn ? 'Back to Guide' : 'Anlatıma Dön'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsNarrativeMinimized(true)}
                  className="p-1 text-[#566A77] hover:text-[#0F1C2E] hover:bg-[#E9EEF3] rounded-md cursor-pointer transition-colors"
                  title={isEn ? 'Minimize card' : 'Kartı Küçült'}
                >
                  <Minimize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {selectedInspection ? (
              <>
                <p className="text-xs text-[#3B4E5C] leading-relaxed">
                  {selectedInspection.description}
                </p>
                {selectedInspection.highlightNote && (
                  <p className="text-xs text-[#0F1C2E] leading-relaxed bg-[#E9EEF3] border border-[#D5DEE7] rounded-lg p-2.5">
                    {selectedInspection.highlightNote}
                  </p>
                )}
              </>
            ) : (
              activeStep && (
                <>
                  <div className="text-[11px] font-medium text-[#1B2A41]">
                    {activeStep.subtitle}
                  </div>
                  <p className="text-xs text-[#3B4E5C] leading-relaxed">
                    {activeStep.body}
                  </p>
                  <p className="text-xs text-[#0F1C2E] leading-relaxed bg-[#E9EEF3] border border-[#D5DEE7] rounded-lg p-2.5">
                    {activeStep.clinicalNote}
                  </p>
                </>
              )
            )}

            {/* Step Navigation Bar */}
            {steps.length > 0 && (
              <div className="pt-2 border-t border-[#E9EEF3] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectStep((activeStepIndex - 1 + steps.length) % steps.length)
                    }
                    className="p-1 text-[#1B2A41] hover:bg-[#E9EEF3] border border-[#D5DEE7] rounded-md cursor-pointer transition-colors"
                    title={isEn ? 'Previous step' : 'Önceki Adım'}
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <div className="flex items-center gap-1 px-1">
                    {steps.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => onSelectStep(idx)}
                        className={`w-5 h-5 text-[10px] font-semibold rounded-md transition-colors cursor-pointer ${
                          idx === activeStepIndex
                            ? 'bg-[#1B2A41] text-white'
                            : 'bg-[#F7F8F6] text-[#4E616E] hover:bg-[#E9EEF3]'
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
                    className="p-1 text-[#1B2A41] hover:bg-[#E9EEF3] border border-[#D5DEE7] rounded-md cursor-pointer transition-colors"
                    title={isEn ? 'Next step' : 'Sonraki Adım'}
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onToggleAutoTour}
                  className={`inline-flex items-center gap-1 px-2 py-1 text-[10px] font-medium rounded-md border transition-colors cursor-pointer ${
                    autoTour
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7] hover:bg-[#E9EEF3]'
                  }`}
                >
                  <BookOpen className="w-3 h-3" />
                  <span>{autoTour ? (isEn ? 'Tour On' : 'Tur Açık') : (isEn ? 'Auto Tour' : 'Otomatik Tur')}</span>
                </button>
              </div>
            )}

            {footerAction && <div className="pt-1">{footerAction}</div>}
          </div>
        )}
      </div>

      {/* Collapsible Unified Bottom Settings & Controls Dock */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 w-[95%] max-w-[960px] flex flex-col items-center pointer-events-none">
        <button
          type="button"
          onClick={() => setIsDockOpen(!isDockOpen)}
          className="pointer-events-auto mb-1 inline-flex items-center gap-1.5 px-3 py-1 bg-white/95 border border-[#D5DEE7] hover:border-[#AAB7C4] rounded-t-lg text-[11px] font-medium text-[#1B2A41] cursor-pointer transition-colors"
        >
          {isDockOpen ? (
            <ChevronDown className="w-3.5 h-3.5" />
          ) : (
            <ChevronUp className="w-3.5 h-3.5" />
          )}
          <span>{isDockOpen ? (isEn ? 'Hide Controls' : 'Ayarları Gizle') : (isEn ? 'Settings & Controls' : 'Ayarlar & Kontroller')}</span>
        </button>

        {isDockOpen && (
          <div className="pointer-events-auto w-full bg-white/95 border border-[#D5DEE7] rounded-xl p-3 space-y-2.5">
            {/* Top Bar inside Dock: Sub-Tab Switcher + Quick Playback/Reset */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E9EEF3]">
              <div className="inline-flex items-center p-0.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg gap-1">
                <button
                  type="button"
                  onClick={() => setDockTab('params')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                    dockTab === 'params'
                      ? 'bg-[#1B2A41] text-white'
                      : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Clinical Parameters' : 'Klinik Parametreler'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDockTab('settings')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors cursor-pointer ${
                    dockTab === 'settings'
                      ? 'bg-[#1B2A41] text-white'
                      : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Scene & View Settings' : 'Sahne & Görünüm Ayarları'}</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ isPaused: !settings.isPaused })}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-[#0F1C2E] bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] rounded-lg cursor-pointer transition-colors"
                >
                  {settings.isPaused ? (
                    <Play className="w-3.5 h-3.5" />
                  ) : (
                    <Pause className="w-3.5 h-3.5" />
                  )}
                  <span>{settings.isPaused ? (isEn ? 'Play' : 'Oynat') : (isEn ? 'Pause' : 'Duraklat')}</span>
                </button>
                <button
                  type="button"
                  onClick={onResetCamera}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-medium text-[#0F1C2E] bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] rounded-lg cursor-pointer transition-colors"
                  title={isEn ? 'Reset camera and settings' : 'Kamerayı ve Ayarları Sıfırla'}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{isEn ? 'Reset' : 'Sıfırla'}</span>
                </button>
              </div>
            </div>

            {/* Active Dock Content */}
            {dockTab === 'params' ? (
              <div className="flex flex-wrap items-center justify-between gap-3">
                {parameterControls}
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSettings({ showLabels: !settings.showLabels })
                    }
                    className={`px-2.5 py-1.5 text-[11px] font-medium rounded-lg border transition-colors cursor-pointer ${
                      settings.showLabels
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                        : 'bg-[#F7F8F6] text-[#4E616E] border-[#D5DEE7]'
                    }`}
                  >
                    {isEn ? '3D Labels:' : '3D Etiketler:'} {settings.showLabels ? (isEn ? 'On' : 'Açık') : (isEn ? 'Off' : 'Kapalı')}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSettings({ autoRotate: !settings.autoRotate })
                    }
                    className={`px-2.5 py-1.5 text-[11px] font-medium rounded-lg border transition-colors cursor-pointer ${
                      settings.autoRotate
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                        : 'bg-[#F7F8F6] text-[#4E616E] border-[#D5DEE7]'
                    }`}
                  >
                    {isEn ? 'Auto Rotate:' : 'Otomatik Dönüş:'} {settings.autoRotate ? (isEn ? 'On' : 'Açık') : (isEn ? 'Off' : 'Kapalı')}
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                      {isEn ? 'Sim Speed' : 'Simülasyon Hızı'} ({settings.simSpeed.toFixed(1)}x)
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
                      className="w-24 accent-[#1B2A41] cursor-pointer"
                    />
                  </div>
                  {extraVisualControls}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
};
