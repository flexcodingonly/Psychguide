import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  Boxes,
  Network,
  ArrowLeft,
  ArrowRight,
  GitBranch,
  Brain,
  Activity,
  Moon,
  Flame,
  HeartPulse,
  Zap,
  Shield,
  FlaskConical,
  BookOpen,
  BarChart3,
  LayoutGrid,
  ExternalLink
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { ErrorBoundary } from './ErrorBoundary';
import { updateRouteUrl, syncSeoMetadata } from '../utils/navigation';
import { useLanguage } from '../i18n/LanguageContext';
import { EN_EXP_BY_KEY } from '../i18n/enContentMap';
import { ACADEMIC_REFERENCES_DATA } from '../data/referencesData';
import { ACADEMIC_REFERENCES_DATA_EN } from '../i18n/enOfficialRegistryAndRefs';
import { LabSchematicPreview } from './experimental/LabSchematics';
import { LAB_RESEARCH_NOTES } from './experimental/labResearchNotes';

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
  import('./experimental/PsychodynamicDefense3DScene').then((m) => ({
    default: m.PsychodynamicDefense3DScene
  }))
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

type SystemGroup = 'molecular' | 'neural' | 'psychological';
type CategoryFilter = 'all' | SystemGroup;
type LabSurfaceMode = 'hub' | 'cockpit';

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

interface LabExperimentMeta {
  id: ExperimentalSceneKey;
  number: string;
  group: SystemGroup;
  label: string;
  badge: string;
  caption: string;
  featuredSpan?: boolean;
  icon: React.ReactNode;
}

const LAB_EXPERIMENTS: LabExperimentMeta[] = [
  {
    id: 'interactions',
    number: '01',
    group: 'molecular',
    label: 'İlaç Etkileşim Ağı',
    badge: 'CYP450 · QTc · Lityum',
    caption:
      'CYP450, Lityum ve QTc ağını 3 boyutlu döndürerek moleküller arası kritik bağlantıları adım adım anlatımla inceleyin.',
    featuredSpan: true,
    icon: <Network className="w-4 h-4 text-[#9AB4CE]" />
  },
  {
    id: 'synapse',
    number: '02',
    group: 'molecular',
    label: 'Sinaptik Reseptör Lab',
    badge: 'SERT · 5-HT2A · D2',
    caption:
      'SERT, 5-HT2A, D2 ve GABA-A reseptörleri üzerindeki farmakolojik etki mekanizmalarını yoğunluk ve kesit ayarlarıyla izleyin.',
    icon: <Boxes className="w-4 h-4 text-[#9AB4CE]" />
  },
  {
    id: 'pk',
    number: '03',
    group: 'molecular',
    label: 'Farmakokinetik & Kararlı Durum',
    badge: 'Cmax · Css · t1/2',
    caption:
      'Doz, yarı ömür ve CYP/renal klirensin plazma düzeyleri ile terapötik/toksik pencereye etkisini 3D zaman sütunlarında görün.',
    icon: <Activity className="w-4 h-4 text-[#9AB4CE]" />
  },
  {
    id: 'circuits',
    number: '04',
    group: 'neural',
    label: 'Beyin Devreleri & Limbik Atlas',
    badge: 'dlPFC · Amigdala · CSTC',
    caption:
      'Prefrontal korteks, amigdala, hipokampus ve CSTC döngülerinin depresyon, anksiyete ve OKB’deki değişimini X-Ray kesitlerle keşfedin.',
    featuredSpan: true,
    icon: <Brain className="w-4 h-4 text-[#9AB4CE]" />
  },
  {
    id: 'sleep',
    number: '05',
    group: 'neural',
    label: 'Uyku Mimarisi & Sirkadiyen Ritim',
    badge: 'REM · N3 · SCN',
    caption:
      'Gece boyunca REM/N3 evrelerini, SCN sirkadiyen saatini, EEG bantlarını ve ekran ışığı/kafein yükünün etkisini simüle edin.',
    icon: <Moon className="w-4 h-4 text-[#9AB4CE]" />
  },
  {
    id: 'hpa',
    number: '06',
    group: 'neural',
    label: 'HPA Ekseni & Kortizol Döngüsü',
    badge: 'CRH · ACTH · Kortizol',
    caption:
      'Hipotalamus (CRH) – Hipofiz (ACTH) – Adrenal (Kortizol) aksı ile negatif geri bildirim bozulmalarını 3D katmanlarda inceleyin.',
    icon: <Flame className="w-4 h-4 text-[#9AB4CE]" />
  },
  {
    id: 'autonomic',
    number: '07',
    group: 'neural',
    label: 'Otonom Sinir Sistemi & Vagus',
    badge: 'HRV · Sempatik / Vagal',
    caption:
      'Sempatik alarm yanıtı ile vagal fren (HRV) arasındaki dengeyi kalp hızı, diyafram solunumu ve sinir iletimiyle gözlemleyin.',
    icon: <HeartPulse className="w-4 h-4 text-[#9AB4CE]" />
  },
  {
    id: 'neuromodulation',
    number: '08',
    group: 'neural',
    label: 'rTMS, tDCS & EKT Laboratuvarı',
    badge: 'dlPFC · Bobin · Eşik',
    caption:
      'Manyetik bobin alanları, doğru akım elektrotları ve nöromodülasyonun DLPFC–singulat korteks üzerindeki etkisini deneyimleyin.',
    icon: <Zap className="w-4 h-4 text-[#9AB4CE]" />
  },
  {
    id: 'mindmap',
    number: '09',
    group: 'psychological',
    label: 'Zihin & Tanı Haritası',
    badge: 'Biyopsikososyal Ağ',
    caption:
      'Klinik belirtiler, nörobiyoloji/psikodinamik çekirdek ve terapiler arasındaki 3 katmanlı kavramsal ağı keşfedin.',
    icon: <GitBranch className="w-4 h-4 text-[#9AB4CE]" />
  },
  {
    id: 'defense',
    number: '10',
    group: 'psychological',
    label: 'Savunma Mekanizmaları & Benlik',
    badge: 'İlkel · Nevrotik · Olgun',
    caption:
      'İd dürtü çekirdeği, süperego baskısı ve 8 ego savunma kalkanının (İlkel, Nevrotik, Olgun) kaygı karşısındaki katmanlaşmasını izleyin.',
    icon: <Shield className="w-4 h-4 text-[#9AB4CE]" />
  }
];

const SYSTEM_GROUP_META: Record<
  SystemGroup,
  { titleTr: string; titleEn: string; subtitleTr: string; subtitleEn: string }
> = {
  molecular: {
    titleTr: 'Moleküler Sistemler',
    titleEn: 'Molecular Systems',
    subtitleTr: 'CYP450 etkileşim ağı, sinaptik reseptör farmakolojisi ve kararlı durum kinetiği',
    subtitleEn: 'CYP450 interaction networks, synaptic receptor pharmacology & steady-state kinetics'
  },
  neural: {
    titleTr: 'Nöral Sistemler',
    titleEn: 'Neural Systems',
    subtitleTr: 'Kortiko-limbik devreler, sirkadiyen uyku mimarisi, HPA ekseni, vagal regülasyon ve nöromodülasyon',
    subtitleEn: 'Cortico-limbic circuits, sleep architecture, HPA axis, vagal tone & neuromodulation'
  },
  psychological: {
    titleTr: 'Psikolojik Sistemler',
    titleEn: 'Psychological Systems',
    subtitleTr: 'Çok eksenli tanı formülasyonu ve psikodinamik ego savunma hiyerarşisi',
    subtitleEn: 'Multiaxial diagnostic formulation & psychodynamic ego defense architecture'
  }
};

export const ExperimentalLabView: React.FC<ExperimentalLabViewProps> = ({
  initialScene,
  onNavigatePortal,
  onOpenClassicInteractions
}) => {
  const { lang, isEn } = useLanguage();
  const galleryRef = useRef<HTMLDivElement>(null);
  const cockpitRef = useRef<HTMLDivElement>(null);

  const [surfaceMode, setSurfaceMode] = useState<LabSurfaceMode>(() =>
    initialScene ? 'cockpit' : 'hub'
  );
  const [activeScene, setActiveScene] = useState<ExperimentalSceneKey>(() =>
    resolveInitialScene(initialScene)
  );
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  useEffect(() => {
    if (initialScene) {
      setActiveScene(resolveInitialScene(initialScene));
      setSurfaceMode('cockpit');
    } else {
      setSurfaceMode('hub');
    }
  }, [initialScene]);

  const handleSelectScene = (scene: ExperimentalSceneKey) => {
    setActiveScene(scene);
    setSurfaceMode('cockpit');
    const route = { portal: 'experimental' as const, targetId: sceneToSlug(scene), lang };
    updateRouteUrl(route);
    syncSeoMetadata(route);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReturnToHub = () => {
    setSurfaceMode('hub');
    const route = { portal: 'experimental' as const, lang };
    updateRouteUrl(route);
    syncSeoMetadata(route);
  };

  const localizedExperiments = useMemo(() => {
    return LAB_EXPERIMENTS.map((exp) => {
      if (!isEn) return exp;
      const enMeta = EN_EXP_BY_KEY[exp.id];
      if (!enMeta) return exp;
      return {
        ...exp,
        label: enMeta.label,
        badge: enMeta.badge,
        caption: enMeta.caption
      };
    });
  }, [isEn]);

  const currentExperiment =
    localizedExperiments.find((t) => t.id === activeScene) || localizedExperiments[0];

  const currentResearchNote = LAB_RESEARCH_NOTES[activeScene];

  const resolvedReferences = useMemo(() => {
    const source = isEn ? ACADEMIC_REFERENCES_DATA_EN : ACADEMIC_REFERENCES_DATA;
    return currentResearchNote.referenceIds
      .map((refId) => source.find((r) => r.id === refId))
      .filter((r): r is NonNullable<typeof r> => Boolean(r));
  }, [currentResearchNote, isEn]);

  const visibleGroups: SystemGroup[] =
    categoryFilter === 'all' ? ['molecular', 'neural', 'psychological'] : [categoryFilter];

  return (
    <div className="space-y-6 text-[#F4F4F5]">
      {surfaceMode === 'hub' ? (
        <>
          {/* PART 1: ACADEMIC HUB HERO (MIDNIGHT RESEARCH) */}
          <section className="relative overflow-hidden rounded-2xl border border-[#293341] bg-[#101820] midnight-research-grid p-6 sm:p-8 lg:p-10">
            {/* Restrained static scientific neural/orbital motif */}
            <svg
              viewBox="0 0 280 280"
              className="pointer-events-none absolute -right-10 -top-10 w-64 h-64 opacity-25 hidden md:block"
              aria-hidden="true"
            >
              <g fill="none" stroke="#8495AA" strokeWidth="0.9">
                <circle cx="140" cy="140" r="98" strokeDasharray="3 4" />
                <circle cx="140" cy="140" r="64" />
                <circle cx="140" cy="140" r="24" stroke="#9AB4CE" />
                <line x1="42" y1="140" x2="238" y2="140" strokeDasharray="2 4" />
                <line x1="140" y1="42" x2="140" y2="238" strokeDasharray="2 4" />
                <circle cx="204" cy="94" r="4" fill="#182331" stroke="#9AB4CE" />
                <circle cx="88" cy="192" r="4" fill="#182331" stroke="#9AB4CE" />
              </g>
            </svg>

            <div className="relative z-10 space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#293341] pb-5">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono tracking-[0.06em] text-[#9AB4CE]">
                    <span>TRPsych Labs</span>
                    <span className="text-[#8495AA]" aria-hidden="true">·</span>
                    <span>{isEn ? 'Academic Hub' : 'Akademik Merkez'}</span>
                    <span className="text-[#8495AA]" aria-hidden="true">·</span>
                    <span className="text-[#AAB7C4]">
                      {isEn ? '10 Models · Research & Literature' : '10 Model · Araştırma & Literatür'}
                    </span>
                  </div>
                  <h1 className="font-serif font-semibold text-3xl sm:text-4xl text-[#F4F4F5] leading-tight [text-wrap:balance]">
                    {isEn
                      ? 'Academic Hub & Interactive Neuroscience Laboratory'
                      : 'Akademik Merkez ve İnteraktif Nörobilim Laboratuvarı'}
                  </h1>
                  <p className="text-sm sm:text-[15px] text-[#AAB7C4] leading-relaxed">
                    {isEn
                      ? 'A unified scientific environment bringing together 3D neurobiology and psychopharmacology models, translational psychiatric trials, biostatistical appraisal tools, and international guidelines.'
                      : '3 boyutlu nörobiyoloji ve psikofarmakoloji simülasyonlarını, güncel psikiyatri araştırmalarını, biyoistatistik metodoloji araçlarını ve uluslararası klinik kılavuzları tek çatı altında buluşturan akademik çalışma ortamı.'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onNavigatePortal('evidence_hub')}
                    className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 bg-[#182331] hover:bg-[#1B2532] border border-[#343B45] hover:border-[#AABDD1] text-[#F4F4F5] text-xs font-semibold rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4 text-[#AABDD1]" />
                    <span>{isEn ? 'Open Evidence Hub' : 'Kanıt Merkezini Aç'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectScene(activeScene)}
                    className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 bg-[#9AB4CE] hover:bg-[#AAB7C4] text-[#090D13] text-xs font-semibold rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] cursor-pointer"
                  >
                    <Boxes className="w-4 h-4" />
                    <span>{isEn ? 'Launch 3D Cockpit' : '3D Laboratuvarı Başlat'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigatePortal('home')}
                    className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#182331] hover:bg-[#1B2532] border border-[#293341] hover:border-[#8495AA] text-[#F4F4F5] text-xs font-medium rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-[#9AB4CE]" />
                    <span>{isEn ? 'Platform Home' : 'Ana Sayfa'}</span>
                  </button>
                </div>
              </div>

              {/* 4 Academic Hub Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="text-left p-4 rounded-xl bg-[#182331] hover:bg-[#1B2532] border border-[#293341] hover:border-[#8495AA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-[#9AB4CE]">01</span>
                    <Boxes className="w-4 h-4 text-[#9AB4CE]" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-serif font-semibold text-base text-[#F4F4F5]">
                      {isEn ? 'Experimental Lab' : 'Deneysel 3D Lab'}
                    </h2>
                    <p className="text-xs text-[#AAB7C4] leading-relaxed">
                      {isEn
                        ? 'All 10 interactive 3D molecular, neural, and psychodynamic models.'
                        : 'Moleküler, nöral ve psikodinamik 10 etkileşimli 3 boyutlu simülasyon.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#9AB4CE]">
                    <span>{isEn ? 'Browse 10 Simulations' : '10 Simülasyonu İncele'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigatePortal('research')}
                  className="text-left p-4 rounded-xl bg-[#182331] hover:bg-[#1B2532] border border-[#293341] hover:border-[#8495AA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-[#9AB4CE]">02</span>
                    <FlaskConical className="w-4 h-4 text-[#9AB4CE]" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-serif font-semibold text-base text-[#F4F4F5]">
                      {isEn ? 'Research Hub' : 'Araştırma Merkezi'}
                    </h2>
                    <p className="text-xs text-[#AAB7C4] leading-relaxed">
                      {isEn
                        ? 'Landmark RCTs, emerging therapeutics, and FDA/EMA/TITCK updates.'
                        : 'Güncel klinik araştırmalar, dönüm noktası RKÇ’ler ve ruhsat özetleri.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#9AB4CE]">
                    <span>{isEn ? 'Open Research Hub' : 'Araştırmalara Git'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigatePortal('research', undefined, 'methodology')}
                  className="text-left p-4 rounded-xl bg-[#182331] hover:bg-[#1B2532] border border-[#293341] hover:border-[#8495AA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-[#9AB4CE]">03</span>
                    <BarChart3 className="w-4 h-4 text-[#9AB4CE]" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-serif font-semibold text-base text-[#F4F4F5]">
                      {isEn ? 'Methodology & Biostatistics' : 'Metodoloji & Biyoistatistik'}
                    </h2>
                    <p className="text-xs text-[#AAB7C4] leading-relaxed">
                      {isEn
                        ? 'Trial architectures, NNT/OR metrics, bias patterns, and GRADE frameworks.'
                        : 'Çalışma tasarımları, NNT/OR metrikleri, yanlılık ve GRADE okuma rehberi.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#9AB4CE]">
                    <span>{isEn ? 'Open Methodology' : 'Metodolojiyi Aç'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigatePortal('evidence_hub')}
                  className="text-left p-4 rounded-xl bg-[#182331] hover:bg-[#1B2532] border border-[#293341] hover:border-[#8495AA] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] cursor-pointer flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-[#9AB4CE]">04</span>
                    <BookOpen className="w-4 h-4 text-[#9AB4CE]" />
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-serif font-semibold text-base text-[#F4F4F5]">
                      {isEn ? 'Evidence Hub & Library' : 'Kanıt Merkezi & Kütüphane'}
                    </h2>
                    <p className="text-xs text-[#AAB7C4] leading-relaxed">
                      {isEn
                        ? 'Guidelines, comparisons, FDA/EMA/MHRA/TITCK updates, evidence summaries & references.'
                        : 'Tedavi kılavuzları, kılavuz karşılaştırmaları, düzenleyici güncellemeler ve kaynakça.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#9AB4CE]">
                    <span>{isEn ? 'Open Evidence Hub' : 'Kanıt Merkezini Aç'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </button>
              </div>
            </div>
          </section>

          {/* PART 2: LABORATORY GALLERY (3 SCIENTIFIC GROUPS + BENTO SCHEMATICS) */}
          <section ref={galleryRef} className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#293341] pb-4">
              <div className="space-y-1">
                <div className="text-[11px] font-mono tracking-[0.06em] text-[#9AB4CE]">
                  {isEn ? 'Laboratory Gallery · 10 Interactive Models' : 'Laboratuvar Galerisi · 10 İnteraktif Model'}
                </div>
                <h2 className="font-serif font-semibold text-2xl text-[#F4F4F5]">
                  {isEn ? 'Select a Simulation Environment' : 'Bilimsel Simülasyon Ortamı Seçin'}
                </h2>
              </div>

              {/* Compact Category Filter Strip */}
              <div
                role="group"
                aria-label={isEn ? 'Filter simulations by system' : 'Simülasyonları sisteme göre filtrele'}
                className="inline-flex flex-wrap p-1 bg-[#101820] border border-[#293341] rounded-xl gap-1"
              >
                {(
                  [
                    { id: 'all', label: isEn ? 'All Systems (10)' : 'Tüm Sistemler (10)' },
                    { id: 'molecular', label: isEn ? 'Molecular (3)' : 'Moleküler (3)' },
                    { id: 'neural', label: isEn ? 'Neural (5)' : 'Nöral (5)' },
                    { id: 'psychological', label: isEn ? 'Psychological (2)' : 'Psikolojik (2)' }
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategoryFilter(cat.id)}
                    aria-pressed={categoryFilter === cat.id}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] ${
                      categoryFilter === cat.id
                        ? 'bg-[#9AB4CE] text-[#090D13] font-semibold'
                        : 'text-[#AAB7C4] hover:text-[#F4F4F5] hover:bg-[#182331]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-8">
              {visibleGroups.map((groupKey) => {
                const groupInfo = SYSTEM_GROUP_META[groupKey];
                const items = localizedExperiments.filter((e) => e.group === groupKey);
                const gridClass =
                  groupKey === 'psychological'
                    ? 'grid-cols-1 md:grid-cols-2'
                    : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

                return (
                  <div key={groupKey} className="space-y-3.5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h3 className="font-serif font-semibold text-lg text-[#F4F4F5]">
                        {isEn ? groupInfo.titleEn : groupInfo.titleTr}
                      </h3>
                      <p className="text-xs text-[#8495AA]">
                        {isEn ? groupInfo.subtitleEn : groupInfo.subtitleTr}
                      </p>
                    </div>

                    <div className={`grid ${gridClass} gap-3.5`}>
                      {items.map((exp) => {
                        const isSelected = activeScene === exp.id;
                        const spanClass =
                          categoryFilter === 'all' && exp.featuredSpan
                            ? 'md:col-span-2 lg:col-span-2'
                            : '';

                        return (
                          <button
                            key={exp.id}
                            type="button"
                            onClick={() => handleSelectScene(exp.id)}
                            className={`group text-left p-4 rounded-xl border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] cursor-pointer flex flex-col justify-between gap-3.5 ${spanClass} ${
                              isSelected
                                ? 'bg-[#1B2532] border-[#9AB4CE]'
                                : 'bg-[#101820] border-[#293341] hover:bg-[#182331] hover:border-[#8495AA]'
                            }`}
                          >
                            <div className="space-y-3">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 text-[11px] font-mono tabular-nums text-[#AAB7C4]">
                                  <span className="text-[#9AB4CE] font-semibold">{exp.number}</span>
                                  <span className="text-[#8495AA]" aria-hidden="true">·</span>
                                  <span>{exp.badge}</span>
                                </div>
                                {exp.icon}
                              </div>

                              <LabSchematicPreview sceneId={exp.id} active={isSelected} />

                              <div className="space-y-1">
                                <h4 className="font-serif font-semibold text-base text-[#F4F4F5] leading-snug">
                                  {exp.label}
                                </h4>
                                <p className="text-xs text-[#AAB7C4] leading-relaxed line-clamp-2">
                                  {exp.caption}
                                </p>
                              </div>
                            </div>

                            <div className="pt-2 border-t border-[#293341] flex items-center justify-between text-[11px] font-medium">
                              <span className={isSelected ? 'text-[#9AB4CE]' : 'text-[#AAB7C4] group-hover:text-[#F4F4F5]'}>
                                {isSelected
                                  ? isEn
                                    ? 'Selected Model · Open Cockpit'
                                    : 'Seçili Model · Kokpiti Aç'
                                  : isEn
                                  ? 'Launch 3D Simulation'
                                  : '3D Simülasyonu Aç'}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#9AB4CE]" />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-[#AAB7C4] bg-[#101820] border border-[#293341] rounded-xl px-4 py-3 leading-relaxed">
              {isEn
                ? 'Conceptual model notice: All 3D laboratories are educational schematic simulations; they do not represent patient-specific biological measurements, plasma drug levels, neuroimaging diagnostics, or clinical predictions.'
                : 'Kavramsal model uyarısı: Tüm 3 boyutlu laboratuvarlar eğitim amaçlı şematik modellerdir; hastaya özgü biyolojik ölçümü, plazma ilaç düzeyini, tanısal nörogörüntülemeyi veya klinik yanıt tahminini temsil etmez.'}
            </p>
          </section>
        </>
      ) : (
        /* PART 3: SCIENTIFIC COCKPIT WORKSPACE */
        <div ref={cockpitRef} className="space-y-5">
          {/* Compact Experiment Header & System Switcher */}
          <section className="rounded-2xl border border-[#293341] bg-[#101820] p-4 sm:p-5 space-y-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#293341] pb-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono tabular-nums text-[#9AB4CE]">
                  <span>
                    {isEn ? `Experiment ${currentExperiment.number}` : `Deney ${currentExperiment.number}`}
                  </span>
                  <span className="text-[#8495AA]" aria-hidden="true">·</span>
                  <span>
                    {isEn
                      ? SYSTEM_GROUP_META[currentExperiment.group].titleEn
                      : SYSTEM_GROUP_META[currentExperiment.group].titleTr}
                  </span>
                  <span className="text-[#8495AA]" aria-hidden="true">·</span>
                  <span className="text-[#AAB7C4]">{currentExperiment.badge}</span>
                </div>
                <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-[#F4F4F5] leading-tight [text-wrap:balance]">
                  {currentExperiment.label}
                </h1>
                <p className="text-xs sm:text-sm text-[#AAB7C4] max-w-3xl leading-relaxed">
                  {currentExperiment.caption}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0 self-start lg:self-center">
                <button
                  type="button"
                  onClick={handleReturnToHub}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#182331] hover:bg-[#1B2532] border border-[#293341] hover:border-[#8495AA] text-[#F4F4F5] text-xs font-medium rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] whitespace-nowrap cursor-pointer"
                >
                  <LayoutGrid className="w-3.5 h-3.5 text-[#9AB4CE]" />
                  <span>{isEn ? 'Academic Hub & Gallery' : 'Akademik Merkez & Galeri'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePortal('research')}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#182331] hover:bg-[#1B2532] border border-[#293341] hover:border-[#8495AA] text-[#AAB7C4] hover:text-[#F4F4F5] text-xs font-medium rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] whitespace-nowrap cursor-pointer"
                >
                  <FlaskConical className="w-3.5 h-3.5 text-[#9AB4CE]" />
                  <span>{isEn ? 'Research Hub' : 'Araştırma Merkezi'}</span>
                </button>
              </div>
            </div>

            {/* Compact 10-Experiment Switcher Strip */}
            <nav
              aria-label={isEn ? 'Switch 3D simulation' : '3D simülasyon değiştir'}
              className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5"
            >
              {localizedExperiments.map((exp) => {
                const active = activeScene === exp.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    onClick={() => handleSelectScene(exp.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`min-h-[36px] inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] ${
                      active
                        ? 'bg-[#9AB4CE] text-[#090D13] border-[#9AB4CE] font-semibold'
                        : 'bg-[#182331] text-[#AAB7C4] border-[#293341] hover:bg-[#1B2532] hover:text-[#F4F4F5]'
                    }`}
                  >
                    <span className={`font-mono text-[10.5px] tabular-nums ${active ? 'text-[#090D13]' : 'text-[#9AB4CE]'}`}>
                      {exp.number}
                    </span>
                    <span>{exp.label}</span>
                  </button>
                );
              })}
            </nav>
          </section>

          {/* Prominent Central 3D Viewport Frame */}
          <section
            aria-label={currentExperiment.label}
            className="rounded-2xl border border-[#293341] bg-[#101820] p-2 sm:p-2.5"
          >
            <ErrorBoundary
              resetKey={activeScene}
              lang={lang}
              compact
              onReturnHome={() => onNavigatePortal('home')}
            >
              <Suspense
                fallback={
                  <div className="bg-[#090D13] border border-[#293341] rounded-xl h-[560px] flex flex-col items-center justify-center p-8 text-center space-y-2">
                    <div className="text-xs font-mono uppercase tracking-[0.09em] text-[#9AB4CE]">
                      {isEn ? `3D SIMULATION · ${currentExperiment.number}` : `3D SİMÜLASYON · ${currentExperiment.number}`}
                    </div>
                    <p className="text-sm font-medium text-[#F4F4F5]">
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

          {/* PART 4: BEHIND THE MODEL / RESEARCH NOTES */}
          <section className="rounded-2xl border border-[#293341] bg-[#101820] p-5 sm:p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#293341] pb-4">
              <div className="space-y-1">
                <div className="text-[11px] font-mono tracking-[0.06em] text-[#9AB4CE]">
                  {isEn ? 'Behind the Model · Research Notes' : 'Modelin Arka Planı · Araştırma Notları'}
                </div>
                <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#F4F4F5]">
                  {currentExperiment.label}
                </h2>
              </div>
              <p className="text-xs text-[#AAB7C4] max-w-md leading-relaxed">
                {isEn
                  ? 'Schematic educational visualization — distinct from validated clinical prediction instruments and biological assays.'
                  : 'Eğitim amaçlı şematik görselleştirme — valide edilmiş klinik ölçüm araçları ve biyolojik testlerden ayrı değerlendirilmelidir.'}
              </p>
            </div>

            {/* 4-Part Scientific Notes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#182331] border border-[#293341] space-y-1.5">
                <h3 className="text-xs font-mono tracking-[0.04em] text-[#9AB4CE]">
                  {isEn ? '01 · Scientific Background' : '01 · Bilimsel Arka Plan'}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#F4F4F5] leading-relaxed">
                  {isEn ? currentResearchNote.backgroundEn : currentResearchNote.backgroundTr}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#182331] border border-[#293341] space-y-1.5">
                <h3 className="text-xs font-mono tracking-[0.04em] text-[#9AB4CE]">
                  {isEn ? '02 · Model Assumptions' : '02 · Model Varsayımları'}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#AAB7C4] leading-relaxed">
                  {isEn ? currentResearchNote.assumptionsEn : currentResearchNote.assumptionsTr}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#182331] border border-[#293341] space-y-1.5">
                <h3 className="text-xs font-mono tracking-[0.04em] text-[#9AB4CE]">
                  {isEn ? '03 · Clinical Relevance' : '03 · Klinik Bağlam'}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#F4F4F5] leading-relaxed">
                  {isEn ? currentResearchNote.clinicalRelevanceEn : currentResearchNote.clinicalRelevanceTr}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#182331] border border-[#293341] space-y-1.5">
                <h3 className="text-xs font-mono tracking-[0.04em] text-[#9AB4CE]">
                  {isEn ? '04 · Educational Limitations' : '04 · Eğitimsel Sınırlılıklar'}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#AAB7C4] leading-relaxed">
                  {isEn ? currentResearchNote.limitationsEn : currentResearchNote.limitationsTr}
                </p>
              </div>
            </div>

            {/* Verified References & Related Platform Links */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-2 border-t border-[#293341]">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="text-xs font-mono tracking-[0.04em] text-[#9AB4CE]">
                  {isEn ? 'Scientific References (Existing Library)' : 'Bilimsel Kaynaklar (Mevcut Kütüphane)'}
                </div>
                <ul className="space-y-2">
                  {resolvedReferences.map((refItem) => (
                    <li
                      key={refItem.id}
                      className="text-xs text-[#AAB7C4] leading-relaxed flex flex-wrap items-baseline gap-x-2 gap-y-0.5"
                    >
                      <span className="font-medium text-[#F4F4F5]">{refItem.title}</span>
                      <span className="text-[#8495AA]" aria-hidden="true">·</span>
                      <span>
                        {refItem.authors} ({refItem.year})
                      </span>
                      {refItem.doiOrLink && refItem.doiOrLink.startsWith('http') && (
                        <a
                          href={refItem.doiOrLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#9AB4CE] hover:underline underline-offset-4"
                        >
                          <span>{isEn ? 'Source' : 'Kaynak'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 space-y-2.5">
                <div className="text-xs font-mono tracking-[0.04em] text-[#9AB4CE]">
                  {isEn ? 'Related Clinical Articles & Studies' : 'İlgili Klinik Modüller & Çalışmalar'}
                </div>
                <div className="flex flex-col gap-2">
                  {currentResearchNote.relatedLinks.map((linkItem) => (
                    <button
                      key={`${linkItem.portal}-${linkItem.section || ''}-${linkItem.targetId || linkItem.labelEn}`}
                      type="button"
                      onClick={() =>
                        onNavigatePortal(linkItem.portal, linkItem.section, linkItem.targetId)
                      }
                      className="min-h-[38px] w-full px-3 py-2 rounded-lg bg-[#182331] hover:bg-[#1B2532] border border-[#293341] hover:border-[#8495AA] text-left text-xs font-medium text-[#F4F4F5] flex items-center justify-between gap-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9AB4CE] cursor-pointer"
                    >
                      <span>{isEn ? linkItem.labelEn : linkItem.labelTr}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#9AB4CE] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
