import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  Boxes,
  Network,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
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
  Layers,
  ExternalLink
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { ErrorBoundary } from './ErrorBoundary';
import { updateRouteUrl, syncSeoMetadata } from '../utils/navigation';
import { useLanguage } from '../i18n/LanguageContext';
import { EN_EXP_BY_KEY } from '../i18n/enContentMap';
import { ACADEMIC_REFERENCES_DATA } from '../data/referencesData';
import { ACADEMIC_REFERENCES_DATA_EN } from '../i18n/enOfficialRegistryAndRefs';
import { CLINICAL_GUIDELINES_DATA } from '../data/guidelinesData';
import { RESEARCH_STUDIES_DATA } from '../data/researchHubData';
import { COMMON_SYMPTOMS_DATA } from '../data/commonSymptomsData';
import { EXPANDED_AZ_ROUTE_META_LIST } from '../data/psychiatryAZ/expandedAZRouteIndex';
import { VERIFIED_REGULATORY_UPDATES } from '../data/prescribingEvidenceAdapter';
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
    <div className="space-y-8 text-[#F5F7FA]">
      {surfaceMode === 'hub' ? (
        <>
          {/* PART 1: ACADEMIX HUB HERO & ASYMMETRIC BENTO ARCHITECTURE */}
          <section className="relative overflow-hidden rounded-2xl border border-[#303640] bg-[#111318] academix-grid-bg p-6 sm:p-8 lg:p-10 space-y-7">
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-[#303640] pb-6">
              <div className="space-y-2.5 max-w-2xl">
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#AABDD1]">
                  TRPSYCH LABS / ACADEMIC DIVISION
                </div>
                <h1 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[42px] text-[#F5F7FA] tracking-[-0.015em] leading-[1.12]">
                  Academix Hub
                </h1>
                <p className="text-sm sm:text-base text-[#B5BEC9] leading-relaxed">
                  {isEn
                    ? 'Explore the science behind clinical psychiatry.'
                    : 'Klinik psikiyatrinin bilimsel temellerini keşfedin.'}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 shrink-0">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tabular-nums text-[#8995A5]">
                  <span>
                    <strong className="text-[#F5F7FA]">{CLINICAL_GUIDELINES_DATA.length}</strong>{' '}
                    {isEn ? 'guidelines' : 'kılavuz'}
                  </span>
                  <span className="text-[#303640]" aria-hidden="true">·</span>
                  <span>
                    <strong className="text-[#F5F7FA]">{RESEARCH_STUDIES_DATA.length}</strong>{' '}
                    {isEn ? 'studies' : 'çalışma'}
                  </span>
                  <span className="text-[#303640]" aria-hidden="true">·</span>
                  <span>
                    <strong className="text-[#F5F7FA]">
                      {COMMON_SYMPTOMS_DATA.length + EXPANDED_AZ_ROUTE_META_LIST.length}
                    </strong>{' '}
                    {isEn ? 'atlas entries' : 'atlas maddesi'}
                  </span>
                  <span className="text-[#303640]" aria-hidden="true">·</span>
                  <span>
                    <strong className="text-[#F5F7FA]">10</strong>{' '}
                    {isEn ? '3D models' : '3D model'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
                  <button
                    type="button"
                    onClick={() => onNavigatePortal('evidence_constellation')}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#111C33] hover:bg-[#172542] border border-[#29354B] hover:border-[#22D3EE] text-[#22D3EE] text-xs font-medium rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] cursor-pointer"
                  >
                    <Network className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isEn ? 'Evidence Constellation' : 'Kanıt Ağı'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigatePortal('home')}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#171C23] hover:bg-[#1B222C] border border-[#303640] hover:border-[#394758] text-[#B5BEC9] hover:text-[#F5F7FA] text-xs font-medium rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AABDD1] cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-[#AABDD1]" />
                    <span>{isEn ? 'Platform Home' : 'Ana Sayfa'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Asymmetric Bento Grid: Featured 01 Evidence Hub + Equal 02 Visual Atlas & 03 Experimental Lab */}
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* 01 Featured Card — Evidence Hub */}
              <button
                type="button"
                onClick={() => onNavigatePortal('evidence_hub')}
                className="lg:col-span-12 group relative overflow-hidden text-left p-6 sm:p-7 rounded-2xl bg-[#171C23] hover:bg-[#1B222C] border border-[#303640] hover:border-[#394758] transition-all duration-200 hover:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AABDD1] cursor-pointer flex flex-col justify-between gap-5"
              >
                {/* Restrained document grid SVG motif */}
                <svg
                  viewBox="0 0 220 140"
                  className="pointer-events-none absolute right-4 bottom-2 w-48 h-32 opacity-20 hidden sm:block"
                  aria-hidden="true"
                >
                  <g fill="none" stroke="#7893AD" strokeWidth="1">
                    <rect x="16" y="16" width="84" height="44" rx="6" />
                    <rect x="112" y="16" width="92" height="44" rx="6" strokeDasharray="3 3" />
                    <rect x="16" y="70" width="124" height="52" rx="6" />
                    <line x1="28" y1="32" x2="72" y2="32" stroke="#AABDD1" />
                    <line x1="28" y1="44" x2="86" y2="44" />
                    <line x1="28" y1="88" x2="112" y2="88" stroke="#AABDD1" />
                    <line x1="28" y1="102" x2="96" y2="102" />
                    <circle cx="176" cy="96" r="18" stroke="#AABDD1" />
                  </g>
                </svg>

                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="space-y-2 max-w-3xl">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#AABDD1]">
                      <BookOpen className="w-4 h-4 text-[#AABDD1]" />
                      <span>01 / EVIDENCE INTELLIGENCE</span>
                    </div>
                    <h2 className="font-serif font-semibold text-2xl sm:text-[26px] text-[#F5F7FA] tracking-[-0.01em] leading-snug">
                      {isEn ? 'Evidence Hub' : 'Evidence Hub — Bilimsel Kanıt Merkezi'}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#B5BEC9] leading-relaxed max-w-2xl">
                      {isEn
                        ? 'Treatment guidelines, APA/CANMAT/NICE/TPD comparisons, landmark clinical trials, verified regulatory updates, and structured evidence summaries.'
                        : 'Tedavi kılavuzları, APA/CANMAT/NICE/TPD karşılaştırmaları, dönüm noktası klinik araştırmalar, düzenleyici otorite kararları ve kanıt özetleri.'}
                    </p>
                  </div>
                  <span className="w-9 h-9 rounded-xl bg-[#111318] border border-[#303640] group-hover:border-[#394758] flex items-center justify-center shrink-0 transition-colors duration-200">
                    <ArrowUpRight className="w-4 h-4 text-[#AABDD1] group-hover:text-[#F5F7FA]" />
                  </span>
                </div>

                <div className="relative z-10 pt-3.5 border-t border-[#303640] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-mono tabular-nums text-[#8995A5]">
                    <span>
                      <strong className="text-[#F5F7FA]">{CLINICAL_GUIDELINES_DATA.length}</strong>{' '}
                      {isEn ? 'treatment algorithms' : 'tedavi algoritması'}
                    </span>
                    <span className="text-[#303640]">·</span>
                    <span>
                      <strong className="text-[#F5F7FA]">{RESEARCH_STUDIES_DATA.length}</strong>{' '}
                      {isEn ? 'landmark & emerging trials' : 'klinik araştırma'}
                    </span>
                    <span className="text-[#303640]">·</span>
                    <span>
                      <strong className="text-[#F5F7FA]">{VERIFIED_REGULATORY_UPDATES.length}</strong>{' '}
                      {isEn ? 'regulatory records' : 'düzenleyici karar'}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#AABDD1] group-hover:text-[#F5F7FA]">
                    <span>{isEn ? 'Open Evidence Hub' : 'Kanıt Merkezini Aç'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </button>

              {/* 02 Secondary Card — Visual Atlas */}
              <button
                type="button"
                onClick={() => onNavigatePortal('patient', undefined, isEn ? 'symptoms' : 'belirtiler')}
                className="lg:col-span-6 group relative overflow-hidden text-left p-5 sm:p-6 rounded-2xl bg-[#171C23] hover:bg-[#1B222C] border border-[#303640] hover:border-[#394758] transition-all duration-200 hover:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AABDD1] cursor-pointer flex flex-col justify-between gap-4"
              >
                {/* Lightweight SVG connected neural network motif */}
                <svg
                  viewBox="0 0 180 120"
                  className="pointer-events-none absolute right-3 bottom-2 w-36 h-24 opacity-25"
                  aria-hidden="true"
                >
                  <g fill="none" stroke="#7893AD" strokeWidth="1">
                    <line x1="28" y1="68" x2="78" y2="34" />
                    <line x1="28" y1="68" x2="88" y2="86" />
                    <line x1="78" y1="34" x2="140" y2="46" />
                    <line x1="88" y1="86" x2="140" y2="46" />
                    <line x1="78" y1="34" x2="88" y2="86" strokeDasharray="2 3" />
                    <circle cx="28" cy="68" r="5" fill="#111318" stroke="#AABDD1" />
                    <circle cx="78" cy="34" r="6" fill="#111318" stroke="#AABDD1" />
                    <circle cx="88" cy="86" r="5" fill="#111318" stroke="#7893AD" />
                    <circle cx="140" cy="46" r="7" fill="#111318" stroke="#AABDD1" />
                  </g>
                </svg>

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#AABDD1]">
                      <Layers className="w-4 h-4 text-[#AABDD1]" />
                      <span>02 / VISUAL SCIENCE</span>
                    </div>
                    <h2 className="font-serif font-semibold text-xl text-[#F5F7FA]">
                      {isEn ? 'Visual Atlas' : 'Görsel Atlas · Psikiyatri A–Z'}
                    </h2>
                    <p className="text-xs text-[#B5BEC9] leading-relaxed max-w-md">
                      {isEn
                        ? 'Psychopathology concepts, symptom phenomenology, defense mechanisms, and bilingual neuropsychiatric terminology.'
                        : 'Psikopatoloji kavramları, belirti fenomenolojisi, savunma düzenekleri ve iki dilli kavram dizini.'}
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-xl bg-[#111318] border border-[#303640] group-hover:border-[#394758] flex items-center justify-center shrink-0 transition-colors duration-200">
                    <ArrowUpRight className="w-4 h-4 text-[#AABDD1] group-hover:text-[#F5F7FA]" />
                  </span>
                </div>

                <div className="relative z-10 pt-3 border-t border-[#303640] flex items-center justify-between gap-3 text-[11px] font-mono tabular-nums">
                  <span className="text-[#8995A5]">
                    <strong className="text-[#F5F7FA]">
                      {COMMON_SYMPTOMS_DATA.length + EXPANDED_AZ_ROUTE_META_LIST.length}
                    </strong>{' '}
                    {isEn ? 'encyclopedia entries' : 'kavram kaydı'}
                  </span>
                  <span className="font-sans text-xs font-medium text-[#AABDD1] group-hover:text-[#F5F7FA]">
                    {isEn ? 'Open Atlas' : 'Atlası Aç'}
                  </span>
                </div>
              </button>

              {/* 03 Secondary Card — Experimental Lab */}
              <button
                type="button"
                onClick={() => galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                className="lg:col-span-6 group relative overflow-hidden text-left p-5 sm:p-6 rounded-2xl bg-[#171C23] hover:bg-[#1B222C] border border-[#303640] hover:border-[#394758] transition-all duration-200 hover:-translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AABDD1] cursor-pointer flex flex-col justify-between gap-4"
              >
                {/* Lightweight SVG orbital/molecular wireframe */}
                <svg
                  viewBox="0 0 180 120"
                  className="pointer-events-none absolute right-3 bottom-2 w-36 h-24 opacity-25"
                  aria-hidden="true"
                >
                  <g fill="none" stroke="#7893AD" strokeWidth="1">
                    <ellipse cx="105" cy="60" rx="52" ry="20" transform="rotate(-20 105 60)" />
                    <ellipse cx="105" cy="60" rx="52" ry="20" transform="rotate(25 105 60)" strokeDasharray="3 3" />
                    <circle cx="105" cy="60" r="10" stroke="#AABDD1" />
                    <circle cx="58" cy="76" r="3.5" fill="#111318" stroke="#AABDD1" />
                    <circle cx="150" cy="44" r="3.5" fill="#111318" stroke="#AABDD1" />
                  </g>
                </svg>

                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#AABDD1]">
                      <Boxes className="w-4 h-4 text-[#AABDD1]" />
                      <span>03 / SIMULATION</span>
                    </div>
                    <h2 className="font-serif font-semibold text-xl text-[#F5F7FA]">
                      {isEn ? 'Experimental Lab' : 'Experimental Lab · 3D Nörobilim'}
                    </h2>
                    <p className="text-xs text-[#B5BEC9] leading-relaxed max-w-md">
                      {isEn
                        ? 'Interactive 3D synaptic receptor pharmacology, CYP450 interaction network, pharmacokinetics, sleep hypnogram, and brain circuits.'
                        : 'Etkileşimli 3D sinaptik reseptör farmakolojisi, CYP450 etkileşim ağı, farmakokinetik, uyku mimarisi ve beyin devreleri.'}
                    </p>
                  </div>
                  <span className="w-8 h-8 rounded-xl bg-[#111318] border border-[#303640] group-hover:border-[#394758] flex items-center justify-center shrink-0 transition-colors duration-200">
                    <ArrowUpRight className="w-4 h-4 text-[#AABDD1] group-hover:text-[#F5F7FA]" />
                  </span>
                </div>

                <div className="relative z-10 pt-3 border-t border-[#303640] flex items-center justify-between gap-3 text-[11px] font-mono tabular-nums">
                  <span className="text-[#8995A5]">
                    <strong className="text-[#F5F7FA]">10</strong>{' '}
                    {isEn ? 'interactive WebGL models' : 'interaktif 3D simülasyon'}
                  </span>
                  <span className="font-sans text-xs font-medium text-[#AABDD1] group-hover:text-[#F5F7FA]">
                    {isEn ? 'Explore 3D Models' : 'Modelleri İncele'}
                  </span>
                </div>
              </button>
            </div>

            {/* Compact Interconnected Links & Editorial Signature */}
            <div className="relative z-10 pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#303640]">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigatePortal('research')}
                  className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C23] hover:bg-[#1B222C] border border-[#303640] hover:border-[#394758] text-xs font-medium text-[#B5BEC9] hover:text-[#F5F7FA] transition-colors cursor-pointer"
                >
                  <FlaskConical className="w-3.5 h-3.5 text-[#AABDD1]" />
                  <span>{isEn ? 'Research Hub' : 'Araştırma Merkezi'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePortal('research', undefined, 'methodology')}
                  className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#171C23] hover:bg-[#1B222C] border border-[#303640] hover:border-[#394758] text-xs font-medium text-[#B5BEC9] hover:text-[#F5F7FA] transition-colors cursor-pointer"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-[#AABDD1]" />
                  <span>{isEn ? 'Methodology & Biostatistics' : 'Metodoloji & Biyoistatistik'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectScene(activeScene)}
                  className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#AABDD1] hover:bg-[#F5F7FA] text-[#0C0E12] text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Boxes className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Launch 3D Cockpit' : '3D Kokpiti Aç'}</span>
                </button>
              </div>

              <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#8995A5]">
                SCIENTIFIC KNOWLEDGE · CLINICAL APPLICATION
              </div>
            </div>
          </section>

          {/* PART 2: LABORATORY GALLERY (3 SCIENTIFIC GROUPS + BENTO SCHEMATICS) */}
          <section ref={galleryRef} className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#303640] pb-4">
              <div className="space-y-1">
                <div className="text-[11px] font-mono tracking-[0.06em] text-[#AABDD1]">
                  {isEn ? 'Laboratory Gallery · 10 Interactive Models' : 'Laboratuvar Galerisi · 10 İnteraktif Model'}
                </div>
                <h2 className="font-serif font-semibold text-2xl text-[#F5F7FA]">
                  {isEn ? 'Select a Simulation Environment' : 'Bilimsel Simülasyon Ortamı Seçin'}
                </h2>
              </div>

              {/* Compact Category Filter Strip */}
              <div
                role="group"
                aria-label={isEn ? 'Filter simulations by system' : 'Simülasyonları sisteme göre filtrele'}
                className="inline-flex flex-wrap p-1 bg-[#111318] border border-[#303640] rounded-xl gap-1"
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
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AABDD1] ${
                      categoryFilter === cat.id
                        ? 'bg-[#AABDD1] text-[#0C0E12] font-semibold'
                        : 'text-[#B5BEC9] hover:text-[#F5F7FA] hover:bg-[#171C23]'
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
                      <h3 className="font-serif font-semibold text-lg text-[#F5F7FA]">
                        {isEn ? groupInfo.titleEn : groupInfo.titleTr}
                      </h3>
                      <p className="text-xs text-[#8995A5]">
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
                            className={`group text-left p-4 rounded-xl border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AABDD1] cursor-pointer flex flex-col justify-between gap-3.5 ${spanClass} ${
                              isSelected
                                ? 'bg-[#1B222C] border-[#AABDD1]'
                                : 'bg-[#171C23] border-[#303640] hover:bg-[#1B222C] hover:border-[#394758]'
                            }`}
                          >
                            <div className="space-y-3">
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2 text-[11px] font-mono tabular-nums text-[#B5BEC9]">
                                  <span className="text-[#AABDD1] font-semibold">{exp.number}</span>
                                  <span className="text-[#8995A5]" aria-hidden="true">·</span>
                                  <span>{exp.badge}</span>
                                </div>
                                {exp.icon}
                              </div>

                              <LabSchematicPreview sceneId={exp.id} active={isSelected} />

                              <div className="space-y-1">
                                <h4 className="font-serif font-semibold text-base text-[#F5F7FA] leading-snug">
                                  {exp.label}
                                </h4>
                                <p className="text-xs text-[#B5BEC9] leading-relaxed line-clamp-2">
                                  {exp.caption}
                                </p>
                              </div>
                            </div>

                            <div className="pt-2 border-t border-[#303640] flex items-center justify-between text-[11px] font-medium">
                              <span className={isSelected ? 'text-[#AABDD1]' : 'text-[#B5BEC9] group-hover:text-[#F5F7FA]'}>
                                {isSelected
                                  ? isEn
                                    ? 'Selected Model · Open Cockpit'
                                    : 'Seçili Model · Kokpiti Aç'
                                  : isEn
                                  ? 'Launch 3D Simulation'
                                  : '3D Simülasyonu Aç'}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5 text-[#AABDD1]" />
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-[#B5BEC9] bg-[#111318] border border-[#303640] rounded-xl px-4 py-3 leading-relaxed">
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
              className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none pb-0.5"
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
