import React, { Suspense, useEffect, useMemo, useState } from 'react';
import {
  Boxes,
  Network,
  Sparkles,
  ArrowLeft,
  GitBranch,
  Brain,
  Activity,
  Moon,
  Flame,
  HeartPulse,
  Zap,
  Shield
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { ErrorBoundary } from './ErrorBoundary';
import { updateRouteUrl, syncSeoMetadata } from '../utils/navigation';
import { useLanguage } from '../i18n/LanguageContext';
import { EN_EXP_BY_KEY } from '../i18n/enContentMap';

const DrugInteraction3DScene = React.lazy(() =>
  import('./experimental/DrugInteraction3DScene').then((m) => ({ default: m.DrugInteraction3DScene }))
);
const MindMap3DScene = React.lazy(() =>
  import('./experimental/MindMap3DScene').then((m) => ({ default: m.MindMap3DScene }))
);
const Synapse3DScene = React.lazy(() =>
  import('./experimental/Synapse3DScene').then((m) => ({ default: m.Synapse3DScene }))
);
const BrainCircuits3DScene = React.lazy(() =>
  import('./experimental/BrainCircuits3DScene').then((m) => ({ default: m.BrainCircuits3DScene }))
);
const Pharmacokinetics3DScene = React.lazy(() =>
  import('./experimental/Pharmacokinetics3DScene').then((m) => ({ default: m.Pharmacokinetics3DScene }))
);
const SleepCircadian3DScene = React.lazy(() =>
  import('./experimental/SleepCircadian3DScene').then((m) => ({ default: m.SleepCircadian3DScene }))
);
const HpaStress3DScene = React.lazy(() =>
  import('./experimental/HpaStress3DScene').then((m) => ({ default: m.HpaStress3DScene }))
);
const AutonomicVagal3DScene = React.lazy(() =>
  import('./experimental/AutonomicVagal3DScene').then((m) => ({ default: m.AutonomicVagal3DScene }))
);
const Neuromodulation3DScene = React.lazy(() =>
  import('./experimental/Neuromodulation3DScene').then((m) => ({ default: m.Neuromodulation3DScene }))
);
const PsychodynamicDefense3DScene = React.lazy(() =>
  import('./experimental/PsychodynamicDefense3DScene').then((m) => ({ default: m.PsychodynamicDefense3DScene }))
);

export type ExperimentalSceneKey =
  | 'interactions'
  | 'synapse'
  | 'pk'
  | 'circuits'
  | 'sleep'
  | 'hpa'
  | 'autonomic'
  | 'neuromodulation'
  | 'mindmap'
  | 'defense';

type SceneCategory = 'all' | 'pharma' | 'neuro' | 'psyche';

interface ExperimentalLabViewProps {
  initialScene?: string;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClassicInteractions: () => void;
}

function resolveInitialScene(raw?: string): ExperimentalSceneKey {
  const s = (raw || '').toLowerCase();
  if (s.includes('zihin') || s.includes('mind')) return 'mindmap';
  if (s.includes('sinaps') || s.includes('synapse') || s.includes('reseptor')) return 'synapse';
  if (s.includes('farmakokinetik') || s.includes('pk') || s.includes('kararli')) return 'pk';
  if (s.includes('beyin') || s.includes('devre') || s.includes('limbik') || s.includes('circuit') || s.includes('dopamine')) return 'circuits';
  if (s.includes('uyku') || s.includes('sirkadiyen') || s.includes('sleep') || s.includes('circadian')) return 'sleep';
  if (s.includes('hpa') || s.includes('kortizol') || s.includes('stres') || s.includes('fear')) return 'hpa';
  if (s.includes('otonom') || s.includes('vagus') || s.includes('panik')) return 'autonomic';
  if (s.includes('noromodulasyon') || s.includes('rtms') || s.includes('ekt') || s.includes('tdcs') || s.includes('plasticity')) return 'neuromodulation';
  if (s.includes('savunma') || s.includes('ego') || s.includes('defense')) return 'defense';
  return 'interactions';
}

function sceneToSlug(scene: ExperimentalSceneKey): string {
  switch (scene) {
    case 'mindmap':
      return 'zihin-haritasi';
    case 'synapse':
      return 'sinaps';
    case 'pk':
      return 'farmakokinetik';
    case 'circuits':
      return 'beyin-devreleri';
    case 'sleep':
      return 'uyku-mimarisi';
    case 'hpa':
      return 'hpa-stres';
    case 'autonomic':
      return 'otonom-vagus';
    case 'neuromodulation':
      return 'noromodulasyon';
    case 'defense':
      return 'savunma-mekanizmalari';
    case 'interactions':
    default:
      return 'ilac-etkilesimi';
  }
}

interface LabTab {
  id: ExperimentalSceneKey;
  category: Exclude<SceneCategory, 'all'>;
  label: string;
  badge: string;
  caption: string;
  icon: React.ReactNode;
}

const LAB_TABS: LabTab[] = [
  {
    id: 'interactions',
    category: 'pharma',
    label: 'İlaç Etkileşim Ağı',
    badge: 'Farmakoloji',
    caption: 'CYP450, Lityum ve QTc ağını 3 boyutlu döndürerek moleküller arası kritik bağlantıları adım adım anlatımla inceleyin.',
    icon: <Network className="w-4 h-4" />
  },
  {
    id: 'synapse',
    category: 'pharma',
    label: 'Sinaptik Reseptör Lab',
    badge: 'Farmakoloji',
    caption: 'SERT, 5-HT2A, D2 ve GABA-A reseptörleri üzerindeki farmakolojik etki mekanizmalarını yoğunluk ve kesit ayarlarıyla izleyin.',
    icon: <Boxes className="w-4 h-4" />
  },
  {
    id: 'pk',
    category: 'pharma',
    label: 'Farmakokinetik & Kararlı Durum',
    badge: 'Farmakoloji',
    caption: 'Doz, yarı ömür ve CYP/renal klirensin plazma düzeyleri ile terapötik/toksik pencereye etkisini 3D zaman sütunlarında görün.',
    icon: <Activity className="w-4 h-4" />
  },
  {
    id: 'circuits',
    category: 'neuro',
    label: 'Beyin Devreleri & Limbik Atlas',
    badge: 'Nörobiyoloji',
    caption: 'Prefrontal korteks, amigdala, hipokampus ve CSTC döngülerinin depresyon, anksiyete ve OKB’deki değişimini X-Ray kesitlerle keşfedin.',
    icon: <Brain className="w-4 h-4" />
  },
  {
    id: 'sleep',
    category: 'neuro',
    label: 'Uyku Mimarisi & Sirkadiyen Ritim',
    badge: 'Nörofizyoloji',
    caption: 'Gece boyunca REM/N3 evrelerini, SCN sirkadiyen saatini, EEG bantlarını ve ekran ışığı/kafein yükünün etkisini simüle edin.',
    icon: <Moon className="w-4 h-4" />
  },
  {
    id: 'hpa',
    category: 'neuro',
    label: 'HPA Ekseni & Kortizol Döngüsü',
    badge: 'Nöroendokrin',
    caption: 'Hipotalamus (CRH) – Hipofiz (ACTH) – Adrenal (Kortizol) aksı ile negatif geri bildirim bozulmalarını 3D katmanlarda inceleyin.',
    icon: <Flame className="w-4 h-4" />
  },
  {
    id: 'autonomic',
    category: 'neuro',
    label: 'Otonom Sinir Sistemi & Vagus',
    badge: 'Fizyoloji',
    caption: 'Sempatik alarm yanıtı ile vagal fren (HRV) arasındaki dengeyi kalp hızı, diyafram solunumu ve sinir iletimiyle gözlemleyin.',
    icon: <HeartPulse className="w-4 h-4" />
  },
  {
    id: 'neuromodulation',
    category: 'neuro',
    label: 'rTMS, tDCS & EKT Laboratuvarı',
    badge: 'Girişimsel',
    caption: 'Manyetik bobin alanları, doğru akım elektrotları ve nöromodülasyonun DLPFC–singulat korteks üzerindeki etkisini deneyimleyin.',
    icon: <Zap className="w-4 h-4" />
  },
  {
    id: 'mindmap',
    category: 'psyche',
    label: 'Zihin & Tanı Haritası',
    badge: 'Bütüncül Ağ',
    caption: 'Klinik belirtiler, nörobiyoloji/psikodinamik çekirdek ve terapiler arasındaki 3 katmanlı kavramsal ağı keşfedin.',
    icon: <GitBranch className="w-4 h-4" />
  },
  {
    id: 'defense',
    category: 'psyche',
    label: 'Savunma Mekanizmaları & Benlik',
    badge: 'Psikodinamik',
    caption: 'İd dürtü çekirdeği, süperego baskısı ve 8 ego savunma kalkanının (İlkel, Nevrotik, Olgun) kaygı karşısındaki katmanlaşmasını izleyin.',
    icon: <Shield className="w-4 h-4" />
  }
];

export const ExperimentalLabView: React.FC<ExperimentalLabViewProps> = ({
  initialScene,
  onNavigatePortal,
  onOpenClassicInteractions
}) => {
  const { lang, isEn } = useLanguage();
  const [activeScene, setActiveScene] = useState<ExperimentalSceneKey>(() =>
    resolveInitialScene(initialScene)
  );
  const [categoryFilter, setCategoryFilter] = useState<SceneCategory>('all');

  useEffect(() => {
    if (initialScene) {
      setActiveScene(resolveInitialScene(initialScene));
    }
  }, [initialScene]);

  const handleSelectScene = (scene: ExperimentalSceneKey) => {
    setActiveScene(scene);
    const route = { portal: 'experimental' as const, targetId: sceneToSlug(scene), lang };
    updateRouteUrl(route);
    syncSeoMetadata(route);
  };

  const localizedTabs = useMemo(() => {
    return LAB_TABS.map((tab) => {
      if (!isEn) return tab;
      const enMeta = EN_EXP_BY_KEY[tab.id];
      if (!enMeta) return tab;
      return {
        ...tab,
        label: enMeta.label,
        badge: enMeta.badge,
        caption: enMeta.caption
      };
    });
  }, [isEn]);

  const visibleTabs = useMemo(() => {
    if (categoryFilter === 'all') return localizedTabs;
    return localizedTabs.filter((t) => t.category === categoryFilter);
  }, [categoryFilter, localizedTabs]);

  const currentTab = localizedTabs.find((t) => t.id === activeScene) || localizedTabs[0];

  return (
    <div className="space-y-5 pb-10">
      {/* Editorial Header & Exhibit Selector */}
      <section className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D5DEE7] pb-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isEn ? 'EXPERIMENTAL (3D LAB)' : 'DENEYSEL (EXPERIMENTAL)'}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#566A77]">
                {isEn ? '10 INTERACTIVE 3D LABORATORIES' : '10 İNTERAKTİF 3D LABORATUVAR'}
              </span>
            </div>
            <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E] leading-tight [text-wrap:balance]">
              {currentTab.label}
            </h1>
            <p className="text-sm text-[#4E616E] max-w-2xl leading-relaxed">
              {currentTab.caption}
            </p>
            <p className="text-xs text-[#566A77] bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg px-3 py-1.5 max-w-2xl">
              {isEn
                ? 'The 3D scenes in this section are conceptual educational models; they do not represent individual biological measurements, serum levels, or clinical responses.'
                : 'Bu bölümdeki 3 boyutlu sahneler eğitim amaçlı kavramsal modellerdir; bireysel biyolojik ölçümü, farmakokinetik düzeyi veya klinik yanıtı temsil etmez.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigatePortal('home')}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] text-xs font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-end"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isEn ? 'Back to Home' : 'Ana Sayfaya Dön'}</span>
          </button>
        </div>

        {/* Category Filter Strip + Clean Grid Selector */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap p-1 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl gap-1">
              {(
                [
                  { id: 'all', label: isEn ? 'All (10)' : 'Tümü (10)' },
                  { id: 'pharma', label: isEn ? 'Pharmacology & Lab (3)' : 'Farmakoloji & Lab (3)' },
                  { id: 'neuro', label: isEn ? 'Brain & Physiology (5)' : 'Beyin & Fizyoloji (5)' },
                  { id: 'psyche', label: isEn ? 'Mind & Psychodynamics (2)' : 'Zihin & Psikodinamik (2)' }
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    categoryFilter === cat.id
                      ? 'bg-[#1B2A41] text-white'
                      : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="text-xs text-[#566A77] hidden lg:block">
              {isEn
                ? 'Left card: 3D Guided Steps · Bottom panel: Clinical Parameters & Scene Controls'
                : 'Sol kart: 3D Anlatım adımları · Alt panel: Klinik Parametreler ve Sahne Ayarları'}
            </div>
          </div>

          {/* Interactive 10-Module Exhibit Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {visibleTabs.map((tab) => {
              const active = activeScene === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectScene(tab.id)}
                  className={`text-left p-3 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between gap-1.5 min-h-[74px] ${
                    active
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-[#F7F8F6] text-[#0F1C2E] border-[#D5DEE7] hover:bg-[#E9EEF3] hover:border-[#AAB7C4]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={active ? 'text-white' : 'text-[#1B2A41]'}>{tab.icon}</span>
                    <span
                      className={`text-[10px] font-medium uppercase tracking-[0.06em] ${
                        active ? 'text-[#D5DEE7]' : 'text-[#566A77]'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  </div>
                  <div className="text-xs font-semibold leading-snug">{tab.label}</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active 3D Interactive Scene */}
      <section aria-label={currentTab.label}>
        <ErrorBoundary
          resetKey={activeScene}
          lang={lang}
          compact
          onReturnHome={() => onNavigatePortal('home')}
        >
          <Suspense
            fallback={
              <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center space-y-2">
                <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#566A77]">
                  {isEn ? '3D SIMULATION' : '3D SİMÜLASYON'}
                </div>
                <p className="text-sm font-medium text-[#0F1C2E]">
                  {isEn ? 'Loading interactive 3D module...' : 'İnteraktif 3D sahne yükleniyor...'}
                </p>
              </div>
            }
          >
            {activeScene === 'interactions' && (
              <DrugInteraction3DScene onOpenClassicInteractions={onOpenClassicInteractions} />
            )}
            {activeScene === 'synapse' && <Synapse3DScene />}
            {activeScene === 'pk' && <Pharmacokinetics3DScene />}
            {activeScene === 'circuits' && <BrainCircuits3DScene />}
            {activeScene === 'sleep' && <SleepCircadian3DScene />}
            {activeScene === 'hpa' && <HpaStress3DScene />}
            {activeScene === 'autonomic' && <AutonomicVagal3DScene />}
            {activeScene === 'neuromodulation' && <Neuromodulation3DScene />}
            {activeScene === 'mindmap' && (
              <MindMap3DScene onNavigatePortal={onNavigatePortal} />
            )}
            {activeScene === 'defense' && <PsychodynamicDefense3DScene />}
          </Suspense>
        </ErrorBoundary>
      </section>
    </div>
  );
};
