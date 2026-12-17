import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Boxes,
  Compass,
  ExternalLink,
  FileText,
  FlaskConical,
  GitCompare,
  Layers,
  ListTree,
  Network,
  Pill,
  Scale,
  Search,
  ShieldAlert,
  Stethoscope
} from 'lucide-react';
import { AppLanguage, NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { CLINICAL_GUIDELINES_DATA } from '../data/guidelinesData';
import { OFFICIAL_GUIDELINES_REGISTRY } from '../data/officialGuidelinesRegistry';
import { RESEARCH_STUDIES_DATA } from '../data/researchHubData';
import { ACADEMIC_REFERENCES_DATA } from '../data/referencesData';
import {
  EVIDENCE_SUMMARY_CARDS,
  VERIFIED_REGULATORY_UPDATES
} from '../data/prescribingEvidenceAdapter';
import { GuidelinesView } from './GuidelinesView';
import { OfficialGuidelinesMatrix } from './OfficialGuidelinesMatrix';
import { ResearchHubView } from './ResearchHubView';
import { AcademicReferencesView, AcademicReferencesViewMode } from './AcademicReferencesView';
import { SCIENTIFIC_EVIDENCE_DESCRIPTORS } from '../data/evidenceClassification';
import { RESEARCH_METHODOLOGY_DATA } from '../data/researchMethodologyData';
import { normalizeSearchText } from '../utils/searchNormalization';
import { VerifiedFreshnessTag } from './VerifiedFreshnessTag';
import { EvidenceLensDrawer } from './EvidenceLensDrawer';
import { AcademixAZIndex } from './AcademixAZIndex';
import { EvidenceConstellationView } from './EvidenceConstellationView';

export type EvidenceHubModuleId =
  | 'guidelines'
  | 'guideline_compare'
  | 'research_library'
  | 'regulatory_updates'
  | 'evidence_summaries'
  | 'reference_library';

export type AcademixPillarId =
  | 'hub_modules'
  | 'academic_library'
  | 'official_guidelines'
  | 'methodology'
  | 'az_index'
  | 'constellation';

interface EvidenceHubViewProps {
  initialModule?: EvidenceHubModuleId;
  initialTargetId?: string;
  onSyncState?: (state: { module: EvidenceHubModuleId; id?: string }) => void;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenPrescribingMedication: (medId?: string) => void;
  onOpenConstellation?: (nodeId?: string) => void;
}

export const EvidenceHubView: React.FC<EvidenceHubViewProps> = ({
  initialModule,
  initialTargetId,
  onSyncState,
  onNavigatePortal,
  onOpenPrescribingMedication,
  onOpenConstellation
}) => {
  const { lang, isEn } = useLanguage();
  const [academixPillar, setAcademixPillar] = useState<AcademixPillarId>('hub_modules');
  const [activeModule, setActiveModule] = useState<EvidenceHubModuleId>(
    initialModule || 'guidelines'
  );
  const [selectedGuidelineId, setSelectedGuidelineId] = useState<string | undefined>(
    initialModule === 'guidelines' ? initialTargetId : undefined
  );
  const [selectedStudyId, setSelectedStudyId] = useState<string | undefined>(
    initialModule === 'research_library' ? initialTargetId : undefined
  );
  const [selectedRegulatoryId, setSelectedRegulatoryId] = useState<string | undefined>(
    initialModule === 'regulatory_updates' ? initialTargetId : undefined
  );
  const [selectedSummaryId, setSelectedSummaryId] = useState<string | undefined>(
    initialModule === 'evidence_summaries' ? initialTargetId : undefined
  );
  const [authorityFilter, setAuthorityFilter] = useState<'ALL' | 'FDA' | 'EMA' | 'MHRA' | 'TİTCK'>('ALL');
  const [regulatorySearch, setRegulatorySearch] = useState('');
  const [summarySearch, setSummarySearch] = useState('');
  const [referenceSubMode, setReferenceSubMode] = useState<AcademicReferencesViewMode>('textbooks');
  const [showTaxonomyDrawer, setShowTaxonomyDrawer] = useState(false);
  const [constellationPreviewNode, setConstellationPreviewNode] = useState<string>('disorder:mdd');

  const openConstellation = (nodeId?: string) => {
    if (onOpenConstellation) {
      onOpenConstellation(nodeId);
    } else {
      onNavigatePortal('evidence_constellation', undefined, nodeId);
    }
  };

  useEffect(() => {
    if (initialModule) {
      setActiveModule(initialModule);
      if (initialModule === 'guidelines') {
        setSelectedGuidelineId(initialTargetId);
      } else if (initialModule === 'research_library') {
        setSelectedStudyId(initialTargetId);
      } else if (initialModule === 'regulatory_updates') {
        setSelectedRegulatoryId(initialTargetId);
      } else if (initialModule === 'evidence_summaries') {
        setSelectedSummaryId(initialTargetId);
      }
    }
  }, [initialModule, initialTargetId]);

  const selectModule = (modId: EvidenceHubModuleId, targetId?: string) => {
    setActiveModule(modId);
    if (modId === 'guideline_compare') {
      setAcademixPillar('official_guidelines');
    } else if (modId === 'reference_library') {
      setAcademixPillar(referenceSubMode === 'methodology' ? 'methodology' : 'academic_library');
    } else {
      setAcademixPillar('hub_modules');
    }
    const nextId =
      targetId !== undefined
        ? targetId
        : modId === 'guidelines'
        ? selectedGuidelineId
        : modId === 'research_library'
        ? selectedStudyId
        : modId === 'regulatory_updates'
        ? selectedRegulatoryId
        : modId === 'evidence_summaries'
        ? selectedSummaryId
        : undefined;
    onSyncState?.({ module: modId, id: nextId });
  };

  const modules = useMemo(
    () => [
      {
        id: 'guidelines' as const,
        number: '01',
        title: isEn ? 'Treatment Guidelines' : 'Tedavi Kılavuzları',
        subtitle: isEn
          ? 'Stepwise algorithms, pharmacotherapy, psychotherapy, resistance & monitoring'
          : 'Tedavi algoritmaları, farmakoterapi, psikoterapi, direnç ve izlem',
        count: CLINICAL_GUIDELINES_DATA.length,
        countLabel: isEn ? 'algorithms' : 'algoritma',
        icon: <Compass className="w-4 h-4 text-[#AABDD1]" />
      },
      {
        id: 'guideline_compare' as const,
        number: '02',
        title: isEn ? 'Guideline Compare' : 'Kılavuz Karşılaştırmaları',
        subtitle: isEn
          ? 'APA, CANMAT, NICE, WFSBP & TPD consensus, conflicts and regional scope'
          : 'APA, CANMAT, NICE, WFSBP ve TPD uzlaşıları, farklılıkları ve yayın yılları',
        count: OFFICIAL_GUIDELINES_REGISTRY.length,
        countLabel: isEn ? 'guidelines' : 'kılavuz',
        icon: <GitCompare className="w-4 h-4 text-[#AABDD1]" />
      },
      {
        id: 'research_library' as const,
        number: '03',
        title: isEn ? 'Research Library' : 'Araştırma Kütüphanesi',
        subtitle: isEn
          ? 'Landmark trials, emerging RCTs, outcomes, limitations & practice impact'
          : 'Dönüm noktası RKÇ’ler, yeni çalışmalar, sınırlılıklar ve klinik yansıma',
        count: RESEARCH_STUDIES_DATA.length,
        countLabel: isEn ? 'studies' : 'çalışma',
        icon: <FlaskConical className="w-4 h-4 text-[#AABDD1]" />
      },
      {
        id: 'regulatory_updates' as const,
        number: '04',
        title: isEn ? 'Regulatory Updates' : 'Düzenleyici Güncellemeler',
        subtitle: isEn
          ? 'Curated FDA, EMA, MHRA & TİTCK label decisions and safety communications'
          : 'Doğrulanmış FDA, EMA, MHRA ve TİTCK karar tarihleri ve klinik etkileri',
        count: VERIFIED_REGULATORY_UPDATES.length,
        countLabel: isEn ? 'decisions' : 'karar',
        icon: <ShieldAlert className="w-4 h-4 text-[#AABDD1]" />
      },
      {
        id: 'evidence_summaries' as const,
        number: '05',
        title: isEn ? 'Evidence Summaries' : 'Bilimsel Kanıt Özetleri',
        subtitle: isEn
          ? 'Clinical questions, trial findings, key limitations & clinical implications'
          : 'Klinik sorular, mevcut bulgular, temel kısıtlılıklar ve pratik çıkarımlar',
        count: EVIDENCE_SUMMARY_CARDS.length,
        countLabel: isEn ? 'summaries' : 'özet',
        icon: <Scale className="w-4 h-4 text-[#AABDD1]" />
      },
      {
        id: 'reference_library' as const,
        number: '06',
        title: isEn ? 'Reference Library' : 'Kaynak Kütüphanesi',
        subtitle: isEn
          ? 'Core textbooks, official guideline registry & peer-reviewed citations'
          : 'Temel başvuru kitapları, resmi kılavuz dizini ve birincil kaynaklar',
        count: ACADEMIC_REFERENCES_DATA.length,
        countLabel: isEn ? 'sources' : 'kaynak',
        icon: <BookOpen className="w-4 h-4 text-[#AABDD1]" />
      }
    ],
    [isEn]
  );

  const filteredRegulatory = useMemo(() => {
    const q = normalizeSearchText(regulatorySearch);
    return [...VERIFIED_REGULATORY_UPDATES]
      .sort((a, b) => (b.sortDateIso || '').localeCompare(a.sortDateIso || ''))
      .filter((item) => {
        const matchAuth =
          authorityFilter === 'ALL' || item.authorities.includes(authorityFilter);
        if (!matchAuth) return false;
        if (!q) return true;
        const blob = normalizeSearchText(
          `${item.affectedMedication.tr} ${item.affectedMedication.en} ${item.clinicalRelevance.tr} ${item.clinicalRelevance.en} ${item.source.label}`
        );
        return blob.includes(q);
      });
  }, [authorityFilter, regulatorySearch]);

  const filteredSummaries = useMemo(() => {
    const q = normalizeSearchText(summarySearch);
    if (!q) return EVIDENCE_SUMMARY_CARDS;
    return EVIDENCE_SUMMARY_CARDS.filter((card) => {
      const blob = normalizeSearchText(
        `${card.topicTag.tr} ${card.topicTag.en} ${card.clinicalQuestion.tr} ${card.clinicalQuestion.en} ${card.availableFindings.tr} ${card.availableFindings.en}`
      );
      return blob.includes(q);
    });
  }, [summarySearch]);

  const activeMeta = modules.find((m) => m.id === activeModule) || modules[0];

  const pick = (b: { tr: string; en: string }, language: AppLanguage) =>
    language === 'en' ? b.en : b.tr;

  return (
    <div className="w-full bg-[#0C0E12] text-[#F5F7FA] border-b border-[#303640]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 space-y-6">
        {/* Breadcrumb + Interconnected Workspaces Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[#303640] pb-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#B5BEC9]">
            <button
              type="button"
              onClick={() => onNavigatePortal('home')}
              className="inline-flex items-center gap-1.5 text-[#AABDD1] hover:text-[#F5F7FA] transition-colors duration-150 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isEn ? 'Home' : 'Ana Sayfa'}</span>
            </button>
            <span className="text-[#303640]">/</span>
            <button
              type="button"
              onClick={() => onNavigatePortal('experimental')}
              className="font-mono uppercase tracking-[0.08em] text-[#AABDD1] hover:text-[#F5F7FA] transition-colors duration-150 cursor-pointer"
            >
              Academix Hub
            </button>
            <span className="text-[#303640]">/</span>
            <span className="text-[#F5F7FA] font-medium">
              {isEn ? 'Evidence Hub' : 'Kanıt Merkezi'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenPrescribingMedication()}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#171C23] hover:bg-[#1B222C] border border-[#303640] hover:border-[#394758] text-xs font-medium text-[#F5F7FA] transition-colors duration-150 cursor-pointer"
            >
              <Pill className="w-3.5 h-3.5 text-[#AABDD1]" />
              <span>{isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigatePortal('professional', undefined)}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#171C23] hover:bg-[#1B222C] border border-[#303640] hover:border-[#394758] text-xs font-medium text-[#B5BEC9] hover:text-[#F5F7FA] transition-colors duration-150 cursor-pointer"
            >
              <Stethoscope className="w-3.5 h-3.5 text-[#AABDD1]" />
              <span>{isEn ? 'Clinical Workspace' : 'Klinik Çalışma Alanı'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, isEn ? 'symptoms' : 'belirtiler')}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#171C23] hover:bg-[#1B222C] border border-[#303640] hover:border-[#394758] text-xs font-medium text-[#B5BEC9] hover:text-[#F5F7FA] transition-colors duration-150 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-[#AABDD1]" />
              <span>{isEn ? 'Visual Atlas' : 'Görsel Atlas'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigatePortal('experimental')}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#171C23] hover:bg-[#1B222C] border border-[#303640] hover:border-[#394758] text-xs font-medium text-[#B5BEC9] hover:text-[#F5F7FA] transition-colors duration-150 cursor-pointer"
            >
              <Boxes className="w-3.5 h-3.5 text-[#AABDD1]" />
              <span>{isEn ? 'Experimental Lab' : 'Deneysel 3D Lab'}</span>
            </button>
          </div>
        </div>

        {/* Header Hero & Uniform 6-Card Module Selector */}
        <section className="rounded-2xl bg-[#111318] border border-[#303640] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#303640] pb-5">
            <div className="space-y-2 max-w-3xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#AABDD1]">
                ACADEMIX HUB / EVIDENCE INTELLIGENCE
              </div>
              <h1 className="font-serif font-semibold text-2xl sm:text-4xl text-[#F5F7FA] tracking-[-0.015em] leading-tight">
                Evidence Hub — Bilimsel Kanıt Merkezi
              </h1>
              <p className="text-sm sm:text-base text-[#B5BEC9] leading-relaxed">
                From clinical research to clinical practice.{' '}
                {isEn
                  ? 'Unified access to international treatment guidelines, guideline comparisons, landmark studies, verified regulatory decisions, and reference literature.'
                  : 'Uluslararası tedavi kılavuzları, kılavuz karşılaştırmaları, klinik araştırmalar, doğrulanmış düzenleyici kararlar ve akademik kaynaklar tek merkezde.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#8995A5] tabular-nums shrink-0">
              <span>
                <strong className="text-[#F5F7FA]">{CLINICAL_GUIDELINES_DATA.length}</strong>{' '}
                {isEn ? 'algorithms' : 'algoritma'}
              </span>
              <span className="text-[#303640]">·</span>
              <span>
                <strong className="text-[#F5F7FA]">{OFFICIAL_GUIDELINES_REGISTRY.length}</strong>{' '}
                {isEn ? 'guidelines' : 'kılavuz'}
              </span>
              <span className="text-[#303640]">·</span>
              <span>
                <strong className="text-[#F5F7FA]">{RESEARCH_STUDIES_DATA.length}</strong>{' '}
                {isEn ? 'studies' : 'çalışma'}
              </span>
              <span className="text-[#303640]">·</span>
              <span>
                <strong className="text-[#F5F7FA]">{ACADEMIC_REFERENCES_DATA.length}</strong>{' '}
                {isEn ? 'sources' : 'kaynak'}
              </span>
            </div>
          </div>

          {/* Academix 2.0 Compact 6-Section Switcher */}
          <nav
            aria-label={isEn ? 'Academix Hub 2.0 Sections' : 'Academix Hub 2.0 Bölümleri'}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2"
          >
            {([
              {
                id: 'hub_modules' as const,
                tr: 'Kanıt Merkezi',
                en: 'Evidence Hub',
                icon: <Scale className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
                onPick: () => {
                  setAcademixPillar('hub_modules');
                }
              },
              {
                id: 'academic_library' as const,
                tr: 'Akademik Kütüphane',
                en: 'Academic Library',
                icon: <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
                onPick: () => {
                  setAcademixPillar('academic_library');
                  setReferenceSubMode('textbooks');
                  setActiveModule('reference_library');
                }
              },
              {
                id: 'official_guidelines' as const,
                tr: 'Resmî Kılavuzlar',
                en: 'Official Guidelines',
                icon: <GitCompare className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
                onPick: () => {
                  setAcademixPillar('official_guidelines');
                  setActiveModule('guideline_compare');
                }
              },
              {
                id: 'methodology' as const,
                tr: 'Araştırma Metodolojisi',
                en: 'Research Methodology',
                icon: <FlaskConical className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
                onPick: () => {
                  setAcademixPillar('methodology');
                  setReferenceSubMode('methodology');
                  setActiveModule('reference_library');
                }
              },
              {
                id: 'az_index' as const,
                tr: 'A–Z Akademik Dizin',
                en: 'A–Z Academic Index',
                icon: <ListTree className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />,
                onPick: () => setAcademixPillar('az_index')
              },
              {
                id: 'constellation' as const,
                tr: 'Kanıt Ağı',
                en: 'Evidence Constellation',
                icon: <Network className="w-3.5 h-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />,
                onPick: () => setAcademixPillar('constellation')
              }
            ]).map((pillar) => {
              const active = academixPillar === pillar.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  aria-pressed={active}
                  onClick={pillar.onPick}
                  className={`min-h-[40px] px-3 py-2 rounded-xl border text-xs font-medium flex items-center gap-2 transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                    active
                      ? 'bg-[#172542] border-[#22D3EE] text-[#F5F7FA]'
                      : 'bg-[#171C23] border-[#303640] text-[#B5BEC9] hover:text-[#F5F7FA] hover:border-[#4B5563]'
                  }`}
                >
                  {pillar.icon}
                  <span className="truncate">{isEn ? pillar.en : pillar.tr}</span>
                </button>
              );
            })}
          </nav>

          {/* Uniform 6-Card Bento Module Selector: 3 cols desktop, 2 cols >=360px mobile, 1 col ultra-narrow */}
          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-3 gap-3">
            {modules.map((mod) => {
              const isActive = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => selectModule(mod.id)}
                  className={`text-left p-4 rounded-2xl border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AABDD1] ${
                    isActive
                      ? 'bg-[#1B222C] border-[#7893AD] ring-1 ring-[#AABDD1]/30'
                      : 'bg-[#171C23] border-[#303640] hover:bg-[#1B222C] hover:border-[#394758] hover:-translate-y-[1px]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-[#AABDD1]">
                      {mod.number}
                    </span>
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[11px] text-[#8995A5] tabular-nums truncate">
                        {mod.count} {mod.countLabel}
                      </span>
                      <span className="shrink-0">{mod.icon}</span>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-serif font-semibold text-sm sm:text-base text-[#F5F7FA] leading-snug">
                      {mod.title}
                    </h2>
                    <p className="text-[11.5px] sm:text-xs text-[#B5BEC9] leading-relaxed line-clamp-2">
                      {mod.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Direct Academix Hub Quick Access Bar */}
          <div className="pt-2 border-t border-[#303640] flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
            <span className="font-mono uppercase tracking-[0.1em] text-[#8995A5]">
              {isEn ? 'Academix Hub Reference Tools:' : 'Academix Hub Referans Araçları:'}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {([
                {
                  mode: 'evidence_classification' as const,
                  tr: `Kanıt Sınıflandırması (${SCIENTIFIC_EVIDENCE_DESCRIPTORS.length})`,
                  en: `Evidence Classification (${SCIENTIFIC_EVIDENCE_DESCRIPTORS.length})`
                },
                {
                  mode: 'methodology' as const,
                  tr: `Araştırma Metodolojisi (${RESEARCH_METHODOLOGY_DATA.length})`,
                  en: `Research Methodology (${RESEARCH_METHODOLOGY_DATA.length})`
                },
                {
                  mode: 'regulatory' as const,
                  tr: 'Düzenleyici Kaynaklar',
                  en: 'Regulatory References'
                },
                {
                  mode: 'source_versions' as const,
                  tr: 'Sürüm & Doğrulama Denetimi',
                  en: 'Source Versions & Audit'
                }
              ]).map((quick) => {
                const isQuickActive =
                  activeModule === 'reference_library' && referenceSubMode === quick.mode;
                return (
                  <button
                    key={quick.mode}
                    type="button"
                    onClick={() => {
                      setReferenceSubMode(quick.mode);
                      selectModule('reference_library');
                    }}
                    className={`min-h-[32px] px-2.5 py-1 rounded-lg border font-mono text-[11px] transition-colors cursor-pointer ${
                      isQuickActive
                        ? 'bg-[#AABDD1] text-[#0C0E12] border-[#AABDD1] font-semibold'
                        : 'bg-[#171C23] text-[#B5BEC9] border-[#303640] hover:bg-[#1B222C] hover:text-[#F5F7FA]'
                    }`}
                  >
                    {isEn ? quick.en : quick.tr}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Academix 2.0 Specialized Views (A-Z Index & Embedded Constellation) */}
        {academixPillar === 'az_index' ? (
          <section className="rounded-2xl bg-[#111318] border border-[#303640] p-4 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#303640] pb-3">
              <div>
                <h2 className="font-serif font-semibold text-xl text-[#F5F7FA]">
                  {isEn ? 'A–Z Academic Index' : 'A–Z Akademik Dizin'}
                </h2>
                <p className="text-xs text-[#B5BEC9]">
                  {isEn
                    ? 'Editorial alphabetical navigator across disorders, medications, A–Z concepts, neuropsychiatry, and academic references.'
                    : 'Bozukluklar, ilaçlar, A–Z kavramlar, nöropsikiyatri ve akademik kaynaklar için kompakt alfabetik dizin.'}
                </p>
              </div>
            </div>
            <AcademixAZIndex
              onNavigatePortal={onNavigatePortal}
              onOpenConstellation={(nodeId) => openConstellation(nodeId)}
            />
          </section>
        ) : academixPillar === 'constellation' ? (
          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <p className="text-xs text-[#B5BEC9]">
                {isEn
                  ? 'Interactive preview embedded inside Academix Hub. Open the dedicated workspace for full-screen network exploration.'
                  : 'Academix Hub içine yerleştirilmiş etkileşimli önizleme. Tam ekran ağ keşfi için müstakil sayfayı açabilirsiniz.'}
              </p>
              <button
                type="button"
                onClick={() => openConstellation(constellationPreviewNode)}
                className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-[#172542] border border-[#22D3EE] text-xs font-medium text-[#22D3EE] hover:bg-[#1E3156] transition-colors motion-reduce:transition-none cursor-pointer inline-flex items-center gap-1.5"
              >
                <Network className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {isEn
                    ? 'Open Dedicated Evidence Constellation'
                    : 'Tam Kanıt Ağı Sayfasını Aç'}
                </span>
              </button>
            </div>
            <EvidenceConstellationView
              embedded
              initialNodeId={constellationPreviewNode}
              onSyncNodeId={setConstellationPreviewNode}
              onNavigatePortal={onNavigatePortal}
            />
          </section>
        ) : (
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-[#AABDD1]">{activeMeta.number}</span>
              <span className="text-[#303640]">—</span>
              <h2 className="font-serif font-semibold text-xl text-[#F5F7FA]">
                {activeMeta.title}
              </h2>
            </div>
            <span className="font-mono text-xs text-[#8995A5] tabular-nums">
              {activeMeta.count} {activeMeta.countLabel}
            </span>
          </div>

          {/* 01 — Treatment Guidelines */}
          {activeModule === 'guidelines' && (
            <div className="rounded-2xl bg-[#111318] border border-[#303640] p-3 sm:p-5 academix-dark-scope">
              <GuidelinesView
                selectedGuidelineId={selectedGuidelineId}
                onSelectGuideline={(id) => {
                  setSelectedGuidelineId(id);
                  onSyncState?.({ module: 'guidelines', id });
                }}
                onOpenConstellation={openConstellation}
              />
            </div>
          )}

          {/* 02 — Guideline Compare */}
          {activeModule === 'guideline_compare' && (
            <div className="rounded-2xl bg-[#111318] border border-[#303640] p-3 sm:p-5 academix-dark-scope">
              <OfficialGuidelinesMatrix onOpenConstellation={openConstellation} />
            </div>
          )}

          {/* 03 — Research Library */}
          {activeModule === 'research_library' && (
            <div className="rounded-2xl bg-[#111318] border border-[#303640] p-3 sm:p-5 academix-dark-scope">
              <ResearchHubView
                initialTargetId={selectedStudyId}
                embedded
                onNavigatePortal={onNavigatePortal}
                onOpenConstellation={openConstellation}
              />
            </div>
          )}

          {/* 04 — Regulatory Updates (Chronological Timeline) */}
          {activeModule === 'regulatory_updates' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#111318] border border-[#303640] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['ALL', 'FDA', 'EMA', 'MHRA', 'TİTCK'] as const).map((auth) => {
                    const active = authorityFilter === auth;
                    return (
                      <button
                        key={auth}
                        type="button"
                        onClick={() => setAuthorityFilter(auth)}
                        className={`min-h-[34px] px-3 py-1 rounded-lg font-mono text-xs transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'bg-[#AABDD1] text-[#0C0E12] font-semibold'
                            : 'bg-[#171C23] text-[#B5BEC9] border border-[#303640] hover:bg-[#1B222C] hover:text-[#F5F7FA]'
                        }`}
                      >
                        {auth === 'ALL' ? (isEn ? 'All Agencies' : 'Tüm Kurumlar') : auth}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 text-[#8995A5] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={regulatorySearch}
                    onChange={(e) => setRegulatorySearch(e.target.value)}
                    placeholder={
                      isEn ? 'Filter medication or agency...' : 'İlaç veya düzenleyici ara...'
                    }
                    className="w-full min-h-[38px] pl-9 pr-3 rounded-xl bg-[#0C0E12] border border-[#303640] focus:border-[#AABDD1] text-xs text-[#F5F7FA] placeholder:text-[#8995A5] outline-none"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-[#111318] border border-[#303640] px-4 py-3 text-xs text-[#B5BEC9] leading-relaxed">
                {isEn
                  ? 'Static curated record compiled exclusively from verified repository monographs and official agency announcements (not a live regulatory feed). Always confirm current national SmPC / TİTCK / FDA package inserts.'
                  : 'Yalnızca mevcut platform monografları ve doğrulanmış resmi kurum duyurularından derlenen kronolojik arşivdir (canlı düzenleyici izlem akışı değildir). Reçeteleme öncesi güncel TİTCK KÜB, EMA SmPC ve FDA etiketlerini doğrulayınız.'}
              </div>

              {/* Chronological Timeline */}
              <div className="relative pl-5 sm:pl-7 border-l border-[#303640] space-y-4">
                {filteredRegulatory.map((item) => {
                  const isFocused = selectedRegulatoryId === item.id;
                  return (
                    <article
                      key={item.id}
                      onClick={() => {
                        setSelectedRegulatoryId(item.id);
                        onSyncState?.({ module: 'regulatory_updates', id: item.id });
                      }}
                      className={`relative rounded-2xl border p-5 transition-all duration-150 space-y-3.5 cursor-pointer ${
                        isFocused
                          ? 'bg-[#1B222C] border-[#7893AD]'
                          : 'bg-[#171C23] border-[#303640] hover:bg-[#1B222C] hover:border-[#394758]'
                      }`}
                    >
                      {/* Timeline Node */}
                      <span
                        aria-hidden="true"
                        className={`absolute -left-[25px] sm:-left-[33px] top-6 w-2.5 h-2.5 rounded-full border ${
                          isFocused
                            ? 'bg-[#AABDD1] border-[#F5F7FA]'
                            : 'bg-[#111318] border-[#7893AD]'
                        }`}
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {item.authorities.map((auth) => (
                            <span
                              key={auth}
                              className="px-2 py-0.5 rounded bg-[#111318] border border-[#303640] font-mono text-[10.5px] text-[#AABDD1]"
                            >
                              {auth}
                            </span>
                          ))}
                        </div>
                        <time className="font-mono text-[11px] text-[#8995A5] tabular-nums">
                          {pick(item.decisionDate, lang)}
                        </time>
                      </div>

                      <h3 className="font-serif font-semibold text-lg text-[#F5F7FA] leading-snug">
                        {pick(item.affectedMedication, lang)}
                      </h3>

                      <p className="text-xs sm:text-[13px] text-[#B5BEC9] leading-relaxed">
                        {pick(item.clinicalRelevance, lang)}
                      </p>

                      <div className="pt-3 border-t border-[#303640] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#B5BEC9] min-w-0">
                            <FileText className="w-3.5 h-3.5 text-[#AABDD1] shrink-0" />
                            <span className="truncate">
                              {isEn ? 'Official Record: ' : 'Resmi Kayıt: '}
                              {item.source.label}
                            </span>
                          </div>

                          {item.supportingTrial && (
                            <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#8995A5] min-w-0">
                              <FlaskConical className="w-3 h-3 text-[#7893AD] shrink-0" />
                              <span className="truncate">
                                {isEn ? 'Supporting Trial: ' : 'Destekleyici Çalışma: '}
                                {item.supportingTrial.url ? (
                                  <a
                                    href={item.supportingTrial.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="text-[#AABDD1] hover:text-[#F5F7FA] underline underline-offset-2"
                                  >
                                    {item.supportingTrial.label}
                                  </a>
                                ) : (
                                  item.supportingTrial.label
                                )}
                              </span>
                            </div>
                          )}
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          {item.medicationId && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenPrescribingMedication(item.medicationId);
                              }}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#AABDD1] hover:text-[#F5F7FA] hover:underline underline-offset-4 cursor-pointer"
                            >
                              <span>{isEn ? 'Prescribing Check' : 'Reçeteleme Kontrolü'}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {item.source.url && (
                            <a
                              href={item.source.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F7FA] hover:text-[#AABDD1]"
                            >
                              <span>{isEn ? 'Agency Source' : 'Kurum Kaynağı'}</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>

                      <div onClick={(e) => e.stopPropagation()}>
                        <EvidenceLensDrawer
                          theme="dark"
                          compactLabel
                          regulatoryUpdates={[item]}
                          constellationNodeId={
                            item.medicationId ? `medication:${item.medicationId}` : undefined
                          }
                          onOpenConstellation={openConstellation}
                        />
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* 05 — Evidence Summaries (Question-Based Cards with Clean Hairline Separation) */}
          {activeModule === 'evidence_summaries' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#111318] border border-[#303640] p-4 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <p className="text-xs text-[#B5BEC9]">
                    {isEn
                      ? 'Structured clinical question appraisals synthesized from verified landmark trials and official guidelines. Findings are strictly separated from limitations and interpretation (no synthetic confidence scores).'
                      : 'Doğrulanmış klinik araştırmalar ve resmi kılavuzlardan derlenen yapılandırılmış kanıt özetleri. Bulgular, metodolojik sınırlılıklar ve klinik yorum birbirinden ayrılmıştır (yapay yüzde güven skoru içermez).'}
                  </p>
                  <div className="relative w-full sm:w-72 shrink-0">
                    <Search className="w-4 h-4 text-[#8995A5] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="search"
                      value={summarySearch}
                      onChange={(e) => setSummarySearch(e.target.value)}
                      placeholder={
                        isEn ? 'Search clinical question...' : 'Klinik soru veya ilaç ara...'
                      }
                      className="w-full min-h-[38px] pl-9 pr-3 rounded-xl bg-[#0C0E12] border border-[#303640] focus:border-[#AABDD1] text-xs text-[#F5F7FA] placeholder:text-[#8995A5] outline-none"
                    />
                  </div>
                </div>

                <div className="pt-2 border-t border-[#303640] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setShowTaxonomyDrawer((v) => !v)}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#AABDD1] hover:text-[#F5F7FA] cursor-pointer"
                  >
                    <Scale className="w-3.5 h-3.5" />
                    <span>
                      {showTaxonomyDrawer
                        ? isEn
                          ? 'Hide Evidence Descriptors & GRADE Safeguards'
                          : 'Kanıt Tanımlayıcıları & GRADE Kurallarını Gizle'
                        : isEn
                          ? 'Show Evidence Descriptors (9) & GRADE Rules'
                          : 'Kanıt Tanımlayıcıları (9) & GRADE İlkelerini Göster'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setReferenceSubMode('evidence_classification');
                      selectModule('reference_library');
                    }}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-[#AABDD1] hover:text-[#F5F7FA] hover:underline underline-offset-4 cursor-pointer"
                  >
                    <span>
                      {isEn
                        ? 'Open Full Evidence Classification & Methodology'
                        : 'Tam Kanıt Sınıflandırması & Metodolojiyi Aç'}
                    </span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                {showTaxonomyDrawer && (
                  <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {SCIENTIFIC_EVIDENCE_DESCRIPTORS.map((desc) => (
                      <div
                        key={desc.id}
                        className="p-3 rounded-xl bg-[#171C23] border border-[#303640] space-y-1"
                      >
                        <div className="text-xs font-semibold text-[#F5F7FA]">
                          {isEn ? desc.label.en : desc.label.tr}
                        </div>
                        <p className="text-[11px] text-[#B5BEC9] leading-relaxed">
                          {isEn ? desc.clinicalBoundary.en : desc.clinicalBoundary.tr}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredSummaries.map((card) => {
                  const isFocused = selectedSummaryId === card.id;
                  return (
                    <article
                      key={card.id}
                      onClick={() => {
                        setSelectedSummaryId(card.id);
                        onSyncState?.({ module: 'evidence_summaries', id: card.id });
                      }}
                      className={`rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-150 cursor-pointer ${
                        isFocused
                          ? 'bg-[#1B222C] border-[#7893AD]'
                          : 'bg-[#171C23] border-[#303640] hover:bg-[#1B222C] hover:border-[#394758]'
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                          <span className="text-[#AABDD1]">{pick(card.topicTag, lang)}</span>
                          <span className="text-[#8995A5]">{pick(card.evidenceType, lang)}</span>
                        </div>

                        <div className="space-y-1.5">
                          <div className="text-[10.5px] font-mono uppercase tracking-[0.08em] text-[#7893AD]">
                            {isEn ? 'Clinical Question' : 'Klinik Soru'}
                          </div>
                          <h3 className="font-serif font-semibold text-base sm:text-lg text-[#F5F7FA] leading-snug">
                            {pick(card.clinicalQuestion, lang)}
                          </h3>
                        </div>

                        {/* Hairline-separated appraisal rows */}
                        <div className="divide-y divide-[#303640] border-t border-b border-[#303640] text-xs leading-relaxed">
                          <div className="py-3 space-y-1">
                            <div className="font-mono text-[10px] uppercase tracking-wider text-[#AABDD1]">
                              {isEn ? 'Observed Trial Findings' : 'Mevcut Çalışma Bulguları'}
                            </div>
                            <p className="text-[#F5F7FA]">{pick(card.availableFindings, lang)}</p>
                          </div>

                          <div className="py-3 space-y-1">
                            <div className="font-mono text-[10px] uppercase tracking-wider text-[#8995A5]">
                              {isEn ? 'Methodological Limitations' : 'Metodolojik Sınırlılıklar'}
                            </div>
                            <p className="text-[#B5BEC9]">{pick(card.importantLimitations, lang)}</p>
                          </div>

                          <div className="py-3 space-y-1">
                            <div className="font-mono text-[10px] uppercase tracking-wider text-[#AABDD1]">
                              {isEn ? 'Clinical Interpretation' : 'Klinik Yorum & Çıkarım'}
                            </div>
                            <p className="text-[#F5F7FA]">{pick(card.clinicalImplications, lang)}</p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2.5">
                        <div className="text-[11px] font-mono text-[#8995A5]">
                          <span className="text-[#AABDD1]">
                            {isEn ? 'Sources: ' : 'Kaynaklar: '}
                          </span>
                          {card.references.join(' · ')}
                        </div>

                        <div className="flex flex-wrap items-center gap-3 text-xs">
                          {card.linkedStudyId && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedStudyId(card.linkedStudyId);
                                selectModule('research_library', card.linkedStudyId);
                              }}
                              className="inline-flex items-center gap-1 text-[#AABDD1] hover:text-[#F5F7FA] hover:underline underline-offset-4 cursor-pointer"
                            >
                              <span>{isEn ? 'Open Trial Record' : 'Çalışma Kaydını Aç'}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {card.linkedGuidelineId && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedGuidelineId(card.linkedGuidelineId);
                                selectModule('guidelines', card.linkedGuidelineId);
                              }}
                              className="inline-flex items-center gap-1 text-[#AABDD1] hover:text-[#F5F7FA] hover:underline underline-offset-4 cursor-pointer"
                            >
                              <span>{isEn ? 'Open Guideline' : 'Kılavuzu Aç'}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {card.linkedMedicationIds && card.linkedMedicationIds[0] && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenPrescribingMedication(card.linkedMedicationIds![0]);
                              }}
                              className="inline-flex items-center gap-1 text-[#F5F7FA] hover:text-[#AABDD1] hover:underline underline-offset-4 cursor-pointer"
                            >
                              <span>
                                {isEn ? 'Review in Prescribing Assistant' : 'Reçeteleme Asistanında İncele'}
                              </span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        <div onClick={(e) => e.stopPropagation()}>
                          <EvidenceLensDrawer
                            theme="dark"
                            compactLabel
                            references={card.references}
                            studyIds={card.linkedStudyId ? [card.linkedStudyId] : undefined}
                            guidelineIds={card.linkedGuidelineId ? [card.linkedGuidelineId] : undefined}
                            explicitEvidenceCertainty={pick(card.evidenceType, lang)}
                            constellationNodeId={
                              card.linkedMedicationIds?.[0]
                                ? `medication:${card.linkedMedicationIds[0]}`
                                : card.linkedGuidelineId
                                ? `guideline:alg:${card.linkedGuidelineId}`
                                : undefined
                            }
                            onOpenConstellation={openConstellation}
                          />
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* 06 — Reference Library */}
          {activeModule === 'reference_library' && (
            <div className="rounded-2xl bg-[#111318] border border-[#303640] p-3 sm:p-5 academix-dark-scope">
              <AcademicReferencesView
                initialViewMode={referenceSubMode}
                onNavigatePortal={onNavigatePortal}
                onOpenConstellation={openConstellation}
              />
            </div>
          )}
        </section>
        )}

        {/* Restrained Academix Editorial Footer Signature */}
        <div className="pt-4 border-t border-[#303640] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-[#8995A5]">
          <span className="uppercase tracking-[0.14em]">
            SCIENTIFIC KNOWLEDGE · CLINICAL APPLICATION
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <VerifiedFreshnessTag portal="evidence_hub" tone="dark" />
            <span>
              {isEn
                ? 'TRPsych Labs · Evidence Intelligence Workspace'
                : 'TRPsych Labs · Bilimsel Kanıt Çalışma Alanı'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
