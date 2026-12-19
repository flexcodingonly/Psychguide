import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  FileText,
  FlaskConical,
  ListTree,
  Network,
  Scale,
  Search,
  X
} from 'lucide-react';
import { AppLanguage, NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { CLINICAL_GUIDELINES_DATA } from '../data/guidelinesData';
import { CLINICAL_GUIDELINES_DATA_EN } from '../i18n/enGuidelinesData';
import { OFFICIAL_GUIDELINES_REGISTRY } from '../data/officialGuidelinesRegistry';
import { OFFICIAL_GUIDELINES_REGISTRY_EN } from '../i18n/enOfficialRegistryAndRefs';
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

export type AcademixPrimarySection = 'guidelines' | 'research_library' | 'evidence' | 'az_index';

interface UnifiedSearchHit {
  id: string;
  kindLabel: string;
  title: string;
  meta: string;
  targetModule: EvidenceHubModuleId;
  targetId?: string;
  subMode?: AcademicReferencesViewMode;
  openConstellationNode?: string;
}

interface EvidenceHubViewProps {
  initialModule?: EvidenceHubModuleId;
  initialTargetId?: string;
  onSyncState?: (state: { module: EvidenceHubModuleId; id?: string }) => void;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenPrescribingMedication: (medId?: string) => void;
  onOpenConstellation?: (nodeId?: string) => void;
}

function mapModuleToPrimary(mod: EvidenceHubModuleId): AcademixPrimarySection {
  if (mod === 'guidelines' || mod === 'guideline_compare') return 'guidelines';
  if (mod === 'evidence_summaries') return 'evidence';
  return 'research_library';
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

  const resolvedInitialModule: EvidenceHubModuleId = initialModule || 'guidelines';
  const [activeModule, setActiveModule] = useState<EvidenceHubModuleId>(resolvedInitialModule);
  const [primarySection, setPrimarySection] = useState<AcademixPrimarySection>(() =>
    mapModuleToPrimary(resolvedInitialModule)
  );
  const [evidenceSubView, setEvidenceSubView] = useState<'constellation' | 'summaries'>(() =>
    resolvedInitialModule === 'evidence_summaries' ? 'summaries' : 'constellation'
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

  const [unifiedSearch, setUnifiedSearch] = useState('');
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
      setPrimarySection(mapModuleToPrimary(initialModule));
      if (initialModule === 'evidence_summaries') {
        setEvidenceSubView('summaries');
      }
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
    setPrimarySection(mapModuleToPrimary(modId));
    if (modId === 'evidence_summaries') {
      setEvidenceSubView('summaries');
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

  const unifiedResults = useMemo<UnifiedSearchHit[]>(() => {
    const q = normalizeSearchText(unifiedSearch);
    if (!q || q.length < 2) return [];

    const hits: UnifiedSearchHit[] = [];

    const guidelinesList = isEn ? CLINICAL_GUIDELINES_DATA_EN : CLINICAL_GUIDELINES_DATA;
    for (const g of guidelinesList) {
      const hay = normalizeSearchText(`${g.title} ${g.shortTitle} ${g.category} ${g.sourceReference}`);
      if (hay.includes(q)) {
        hits.push({
          id: `alg-${g.id}`,
          kindLabel: isEn ? 'Guideline' : 'Kılavuz',
          title: g.shortTitle || g.title,
          meta: `${g.sourceReference} · ${g.lastUpdated}`,
          targetModule: 'guidelines',
          targetId: g.id
        });
      }
    }

    const officialList = isEn ? OFFICIAL_GUIDELINES_REGISTRY_EN : OFFICIAL_GUIDELINES_REGISTRY;
    for (const og of officialList) {
      const hay = normalizeSearchText(
        `${og.guidelineName} ${og.organizationAcronym} ${og.category} ${og.doi || ''}`
      );
      if (hay.includes(q)) {
        hits.push({
          id: `og-${og.id}`,
          kindLabel: isEn ? 'Official Registry' : 'Resmî Kılavuz',
          title: og.guidelineName,
          meta: `${og.organizationAcronym} · ${og.year}`,
          targetModule: 'guideline_compare',
          targetId: og.id
        });
      }
    }

    for (const st of RESEARCH_STUDIES_DATA) {
      const title = isEn ? st.title.en : st.title.tr;
      const hay = normalizeSearchText(
        `${st.title.tr} ${st.title.en} ${st.journalOrAuthority} ${st.pmid || ''} ${st.doi || ''} ${st.tags.join(' ')}`
      );
      if (hay.includes(q)) {
        hits.push({
          id: `st-${st.id}`,
          kindLabel: isEn ? 'Study' : 'Araştırma',
          title,
          meta: `${st.journalOrAuthority.split('(')[0].trim()} · ${st.year}`,
          targetModule: 'research_library',
          targetId: st.id
        });
      }
    }

    for (const reg of VERIFIED_REGULATORY_UPDATES) {
      const title = isEn ? reg.affectedMedication.en : reg.affectedMedication.tr;
      const hay = normalizeSearchText(
        `${reg.affectedMedication.tr} ${reg.affectedMedication.en} ${reg.authorities.join(' ')} ${reg.clinicalRelevance.tr}`
      );
      if (hay.includes(q)) {
        hits.push({
          id: `reg-${reg.id}`,
          kindLabel: isEn ? 'Regulatory' : 'Düzenleyici Karar',
          title,
          meta: `${reg.authorities.join('/')} · ${isEn ? reg.decisionDate.en : reg.decisionDate.tr}`,
          targetModule: 'regulatory_updates',
          targetId: reg.id
        });
      }
    }

    for (const card of EVIDENCE_SUMMARY_CARDS) {
      const title = isEn ? card.clinicalQuestion.en : card.clinicalQuestion.tr;
      const hay = normalizeSearchText(
        `${card.topicTag.tr} ${card.topicTag.en} ${card.clinicalQuestion.tr} ${card.clinicalQuestion.en}`
      );
      if (hay.includes(q)) {
        hits.push({
          id: `sum-${card.id}`,
          kindLabel: isEn ? 'Evidence' : 'Kanıt Özeti',
          title,
          meta: isEn ? card.topicTag.en : card.topicTag.tr,
          targetModule: 'evidence_summaries',
          targetId: card.id
        });
      }
    }

    for (const ref of ACADEMIC_REFERENCES_DATA) {
      const hay = normalizeSearchText(`${ref.title} ${ref.authors} ${ref.journalOrPublisher} ${ref.year}`);
      if (hay.includes(q)) {
        hits.push({
          id: `ref-${ref.id}`,
          kindLabel: isEn ? 'Reference' : 'Kaynak',
          title: ref.title,
          meta: `${ref.authors} · ${ref.year}`,
          targetModule: 'reference_library',
          subMode: 'textbooks'
        });
      }
    }

    return hits.slice(0, 8);
  }, [unifiedSearch, isEn]);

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

  const pick = (b: { tr: string; en: string }, language: AppLanguage) =>
    language === 'en' ? b.en : b.tr;

  const primaryChoices: {
    id: 'guidelines' | 'research_library' | 'evidence';
    number: string;
    title: string;
    desc: string;
    count: string;
    icon: React.ReactNode;
    onSelect: () => void;
  }[] = [
    {
      id: 'guidelines',
      number: '01',
      title: isEn ? 'Guidelines' : 'Kılavuzlar',
      desc: isEn
        ? 'Clinical treatment algorithms & CANMAT/APA/NICE/TPD comparisons'
        : 'Tedavi algoritmaları ve CANMAT/APA/NICE/TPD karşılaştırmaları',
      count: `${CLINICAL_GUIDELINES_DATA.length + OFFICIAL_GUIDELINES_REGISTRY.length}`,
      icon: <Compass className="w-4 h-4 text-[#AABDD1]" aria-hidden="true" />,
      onSelect: () => {
        setPrimarySection('guidelines');
        if (activeModule !== 'guidelines' && activeModule !== 'guideline_compare') {
          selectModule('guidelines');
        }
      }
    },
    {
      id: 'research_library',
      number: '02',
      title: isEn ? 'Research Library' : 'Araştırma Kütüphanesi',
      desc: isEn
        ? 'Trials, regulatory decisions, reference sources & methodology'
        : 'Klinik çalışmalar, ruhsat kararları, kaynaklar ve metodoloji',
      count: `${RESEARCH_STUDIES_DATA.length + ACADEMIC_REFERENCES_DATA.length}`,
      icon: <FlaskConical className="w-4 h-4 text-[#AABDD1]" aria-hidden="true" />,
      onSelect: () => {
        setPrimarySection('research_library');
        if (
          activeModule !== 'research_library' &&
          activeModule !== 'regulatory_updates' &&
          activeModule !== 'reference_library'
        ) {
          selectModule('research_library');
        }
      }
    },
    {
      id: 'evidence',
      number: '03',
      title: isEn ? 'Evidence' : 'Kanıt',
      desc: isEn
        ? 'Evidence Constellation network, summaries & GRADE classification'
        : 'Kanıt Ağı haritası, kanıt özetleri ve sınıflandırma ilkeleri',
      count: `${EVIDENCE_SUMMARY_CARDS.length}`,
      icon: <Network className="w-4 h-4 text-[#AABDD1]" aria-hidden="true" />,
      onSelect: () => {
        setPrimarySection('evidence');
        if (evidenceSubView === 'summaries') {
          selectModule('evidence_summaries');
        }
      }
    }
  ];

  const handleSelectUnifiedHit = (hit: UnifiedSearchHit) => {
    if (hit.subMode) {
      setReferenceSubMode(hit.subMode);
    }
    if (hit.targetModule === 'guidelines' && hit.targetId) {
      setSelectedGuidelineId(hit.targetId);
    } else if (hit.targetModule === 'research_library' && hit.targetId) {
      setSelectedStudyId(hit.targetId);
    } else if (hit.targetModule === 'regulatory_updates' && hit.targetId) {
      setSelectedRegulatoryId(hit.targetId);
    } else if (hit.targetModule === 'evidence_summaries' && hit.targetId) {
      setSelectedSummaryId(hit.targetId);
    }
    selectModule(hit.targetModule, hit.targetId);
    setUnifiedSearch('');
  };

  return (
    <div className="w-full bg-[#0C0E12] text-[#F5F7FA] border-b border-[#303640]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-12 space-y-6">
        {/* Compact Breadcrumb */}
        <nav
          aria-label={isEn ? 'Breadcrumb' : 'Sayfa Yolu'}
          className="flex items-center gap-2 text-xs text-[#B5BEC9] border-b border-[#303640] pb-3"
        >
          <button
            type="button"
            onClick={() => onNavigatePortal('home')}
            className="min-h-[36px] inline-flex items-center gap-1.5 text-[#AABDD1] hover:text-[#F5F7FA] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{isEn ? 'Home' : 'Ana Sayfa'}</span>
          </button>
          <span className="text-[#303640]" aria-hidden="true">/</span>
          <span className="text-[#F5F7FA] font-medium">
            {isEn ? 'Academix — Evidence Hub' : 'Academix — Kanıt Merkezi'}
          </span>
        </nav>

        {/* Simplified Academix Entry Header: Identity + 1 Unified Search + 3 Primary Choices + Subtle A-Z Link */}
        <section className="rounded-2xl bg-[#111318] border border-[#303640] p-5 sm:p-6 space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div className="space-y-1 max-w-2xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#AABDD1]">
                TRPSYCH LABS · ACADEMIX
              </div>
              <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-[#F5F7FA] tracking-[-0.015em] leading-tight">
                {isEn ? 'Evidence Hub' : 'Evidence Hub — Bilimsel Kanıt Merkezi'}
              </h1>
              <p className="text-xs sm:text-sm text-[#B5BEC9] leading-relaxed">
                {isEn
                  ? 'Clinical guidelines, peer-reviewed research, and connected scientific evidence.'
                  : 'Klinik kılavuzlar, hakemli araştırmalar ve kanıt ilişkileri tek merkezde.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono text-[#8995A5] tabular-nums shrink-0">
              <span>{CLINICAL_GUIDELINES_DATA.length + OFFICIAL_GUIDELINES_REGISTRY.length} {isEn ? 'guidelines' : 'kılavuz'}</span>
              <span className="text-[#303640]">·</span>
              <span>{RESEARCH_STUDIES_DATA.length} {isEn ? 'studies' : 'çalışma'}</span>
              <span className="text-[#303640]">·</span>
              <span>{ACADEMIC_REFERENCES_DATA.length} {isEn ? 'sources' : 'kaynak'}</span>
            </div>
          </div>

          {/* 1. Prominent Unified Search Field */}
          <div className="space-y-2">
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#AABDD1] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={unifiedSearch}
                onChange={(e) => setUnifiedSearch(e.target.value)}
                aria-label={
                  isEn
                    ? 'Unified Academix search across guidelines, studies, regulatory records, and references'
                    : 'Kılavuzlar, çalışmalar, düzenleyici kararlar ve kaynaklarda birleşik arama'
                }
                placeholder={
                  isEn
                    ? 'Search guidelines, trials, regulatory decisions, PMID, DOI, or reference...'
                    : 'Kılavuz, çalışma, düzenleyici karar, PMID, DOI veya kaynak ara...'
                }
                className="w-full min-h-[46px] pl-10 pr-10 rounded-xl bg-[#0C0E12] border border-[#394758] focus:border-[#AABDD1] text-sm text-[#F5F7FA] placeholder:text-[#8995A5] outline-none transition-colors"
              />
              {unifiedSearch && (
                <button
                  type="button"
                  onClick={() => setUnifiedSearch('')}
                  aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
                  className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 text-[#8995A5] hover:text-[#F5F7FA] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {unifiedSearch.trim().length >= 2 && (
              <div className="rounded-xl bg-[#0C0E12] border border-[#303640] divide-y divide-[#303640]/80">
                {unifiedResults.length === 0 ? (
                  <div className="px-4 py-3 text-xs text-[#8995A5]">
                    {isEn
                      ? 'No Academix records matched that query.'
                      : 'Aramanızla eşleşen Academix kaydı bulunamadı.'}
                  </div>
                ) : (
                  unifiedResults.map((hit) => (
                    <button
                      key={hit.id}
                      type="button"
                      onClick={() => handleSelectUnifiedHit(hit)}
                      className="w-full text-left px-4 py-2.5 hover:bg-[#171C23] flex items-center justify-between gap-3 transition-colors cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-[10.5px] font-mono text-[#AABDD1]">
                          <span>{hit.kindLabel}</span>
                          <span className="text-[#394758]">·</span>
                          <span className="text-[#8995A5] truncate">{hit.meta}</span>
                        </div>
                        <div className="text-xs sm:text-sm font-medium text-[#F5F7FA] truncate mt-0.5">
                          {hit.title}
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#AABDD1] shrink-0" aria-hidden="true" />
                    </button>
                  ))
                )}
              </div>
            )}
          </div>

          {/* 2. Exactly Three Primary Navigation Choices */}
          <nav
            aria-label={isEn ? 'Academix primary destinations' : 'Academix ana bölümleri'}
            className="grid grid-cols-1 md:grid-cols-3 gap-3"
          >
            {primaryChoices.map((choice) => {
              const isActive = primarySection === choice.id;
              return (
                <button
                  key={choice.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={choice.onSelect}
                  className={`text-left p-4 rounded-xl border transition-colors cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AABDD1] ${
                    isActive
                      ? 'bg-[#1B222C] border-[#7893AD] ring-1 ring-[#AABDD1]/30'
                      : 'bg-[#171C23] border-[#303640] hover:bg-[#1B222C] hover:border-[#394758]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-[#AABDD1]">
                      {choice.number}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-[#8995A5] tabular-nums">
                        {choice.count}
                      </span>
                      {choice.icon}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-serif font-semibold text-base sm:text-lg text-[#F5F7FA] leading-snug">
                      {choice.title}
                    </h2>
                    <p className="text-xs text-[#B5BEC9] leading-relaxed line-clamp-2">
                      {choice.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* 3. Subtle Secondary A-Z Directory & Pharmacology Crosslink */}
          <div className="pt-2 border-t border-[#303640]/80 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setPrimarySection('az_index')}
                aria-pressed={primarySection === 'az_index'}
                className={`min-h-[38px] inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer ${
                  primarySection === 'az_index'
                    ? 'bg-[#1B222C] border border-[#7893AD] text-[#F5F7FA] font-medium'
                    : 'text-[#AABDD1] hover:text-[#F5F7FA] hover:underline underline-offset-4'
                }`}
              >
                <ListTree className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEn ? 'A–Z Academic Index' : 'A–Z Akademik Dizin'}</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigatePortal('medications_hub')}
                className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-[#AABDD1] hover:text-[#F5F7FA] hover:underline underline-offset-4 transition-colors cursor-pointer"
              >
                <span>
                  {isEn
                    ? 'Clinical Pharmacology & Pharmacovigilance →'
                    : 'Klinik Farmakoloji & Farmakovijilans →'}
                </span>
              </button>
            </div>
            <VerifiedFreshnessTag portal="evidence_hub" tone="dark" />
          </div>
        </section>

        {/* DESTINATION 1: GUIDELINES (Treatment Guidelines + Official Registry Compare) */}
        {primarySection === 'guidelines' && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label={isEn ? 'Guideline views' : 'Kılavuz görünümleri'}
                className="inline-flex flex-wrap items-center gap-1.5 bg-[#111318] border border-[#303640] p-1 rounded-xl"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeModule === 'guidelines'}
                  onClick={() => selectModule('guidelines')}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    activeModule === 'guidelines'
                      ? 'bg-[#1B222C] text-[#F5F7FA] border border-[#7893AD]'
                      : 'text-[#B5BEC9] hover:text-[#F5F7FA]'
                  }`}
                >
                  {isEn
                    ? `Treatment Guidelines (${CLINICAL_GUIDELINES_DATA.length})`
                    : `Tedavi Kılavuzları (${CLINICAL_GUIDELINES_DATA.length})`}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeModule === 'guideline_compare'}
                  onClick={() => selectModule('guideline_compare')}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    activeModule === 'guideline_compare'
                      ? 'bg-[#1B222C] text-[#F5F7FA] border border-[#7893AD]'
                      : 'text-[#B5BEC9] hover:text-[#F5F7FA]'
                  }`}
                >
                  {isEn
                    ? `Official Guidelines & Compare (${OFFICIAL_GUIDELINES_REGISTRY.length})`
                    : `Resmî Kılavuzlar & Karşılaştırma (${OFFICIAL_GUIDELINES_REGISTRY.length})`}
                </button>
              </div>
            </div>

            {activeModule === 'guideline_compare' ? (
              <div className="rounded-2xl bg-[#111318] border border-[#303640] p-3 sm:p-5 academix-dark-scope">
                <OfficialGuidelinesMatrix onOpenConstellation={openConstellation} />
              </div>
            ) : (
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
          </section>
        )}

        {/* DESTINATION 2: RESEARCH LIBRARY (Studies + Regulatory Updates + References + Methodology) */}
        {primarySection === 'research_library' && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label={isEn ? 'Research library modules' : 'Araştırma kütüphanesi alt bölümleri'}
                className="inline-flex flex-wrap items-center gap-1.5 bg-[#111318] border border-[#303640] p-1 rounded-xl"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeModule === 'research_library'}
                  onClick={() => selectModule('research_library')}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    activeModule === 'research_library'
                      ? 'bg-[#1B222C] text-[#F5F7FA] border border-[#7893AD]'
                      : 'text-[#B5BEC9] hover:text-[#F5F7FA]'
                  }`}
                >
                  {isEn
                    ? `Studies & Trials (${RESEARCH_STUDIES_DATA.length})`
                    : `Çalışmalar & RKÇ (${RESEARCH_STUDIES_DATA.length})`}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeModule === 'regulatory_updates'}
                  onClick={() => selectModule('regulatory_updates')}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    activeModule === 'regulatory_updates'
                      ? 'bg-[#1B222C] text-[#F5F7FA] border border-[#7893AD]'
                      : 'text-[#B5BEC9] hover:text-[#F5F7FA]'
                  }`}
                >
                  {isEn
                    ? `Regulatory Updates (${VERIFIED_REGULATORY_UPDATES.length})`
                    : `Düzenleyici Kararlar (${VERIFIED_REGULATORY_UPDATES.length})`}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={
                    activeModule === 'reference_library' && referenceSubMode !== 'methodology'
                  }
                  onClick={() => {
                    setReferenceSubMode('textbooks');
                    selectModule('reference_library');
                  }}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    activeModule === 'reference_library' && referenceSubMode !== 'methodology'
                      ? 'bg-[#1B222C] text-[#F5F7FA] border border-[#7893AD]'
                      : 'text-[#B5BEC9] hover:text-[#F5F7FA]'
                  }`}
                >
                  {isEn
                    ? `Reference Library (${ACADEMIC_REFERENCES_DATA.length})`
                    : `Kaynak Kütüphanesi (${ACADEMIC_REFERENCES_DATA.length})`}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={
                    activeModule === 'reference_library' && referenceSubMode === 'methodology'
                  }
                  onClick={() => {
                    setReferenceSubMode('methodology');
                    selectModule('reference_library');
                  }}
                  className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    activeModule === 'reference_library' && referenceSubMode === 'methodology'
                      ? 'bg-[#1B222C] text-[#F5F7FA] border border-[#7893AD]'
                      : 'text-[#B5BEC9] hover:text-[#F5F7FA]'
                  }`}
                >
                  {isEn
                    ? `Methodology (${RESEARCH_METHODOLOGY_DATA.length})`
                    : `Metodoloji (${RESEARCH_METHODOLOGY_DATA.length})`}
                </button>
              </div>
            </div>

            {activeModule === 'regulatory_updates' ? (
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
                          className={`min-h-[36px] px-3 py-1 rounded-lg font-mono text-xs transition-colors cursor-pointer ${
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
                      className="w-full min-h-[40px] pl-9 pr-3 rounded-xl bg-[#0C0E12] border border-[#303640] focus:border-[#AABDD1] text-xs text-[#F5F7FA] placeholder:text-[#8995A5] outline-none"
                    />
                  </div>
                </div>

                <div className="rounded-xl bg-[#111318] border border-[#303640] px-4 py-3 text-xs text-[#B5BEC9] leading-relaxed">
                  {isEn
                    ? 'Static curated record compiled from verified repository monographs and official agency announcements. Always confirm current national SmPC / TİTCK / FDA package inserts.'
                    : 'Mevcut platform monografları ve doğrulanmış resmi kurum duyurularından derlenen kronolojik arşivdir. Reçeteleme öncesi güncel TİTCK KÜB, EMA SmPC ve FDA etiketlerini doğrulayınız.'}
                </div>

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
            ) : activeModule === 'reference_library' ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-1.5 px-1 text-[11px]">
                  {(
                    [
                      {
                        mode: 'textbooks' as const,
                        tr: 'Temel Kitaplar & Kaynaklar',
                        en: 'Core Textbooks & Sources'
                      },
                      {
                        mode: 'evidence_classification' as const,
                        tr: `Kanıt Sınıflandırması (${SCIENTIFIC_EVIDENCE_DESCRIPTORS.length})`,
                        en: `Evidence Classification (${SCIENTIFIC_EVIDENCE_DESCRIPTORS.length})`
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
                      },
                      {
                        mode: 'methodology' as const,
                        tr: `Araştırma Metodolojisi (${RESEARCH_METHODOLOGY_DATA.length})`,
                        en: `Research Methodology (${RESEARCH_METHODOLOGY_DATA.length})`
                      }
                    ] as const
                  ).map((sub) => (
                    <button
                      key={sub.mode}
                      type="button"
                      onClick={() => setReferenceSubMode(sub.mode)}
                      className={`min-h-[34px] px-2.5 py-1 rounded-lg border font-mono text-[11px] transition-colors cursor-pointer ${
                        referenceSubMode === sub.mode
                          ? 'bg-[#AABDD1] text-[#0C0E12] border-[#AABDD1] font-semibold'
                          : 'bg-[#171C23] text-[#B5BEC9] border-[#303640] hover:bg-[#1B222C] hover:text-[#F5F7FA]'
                      }`}
                    >
                      {isEn ? sub.en : sub.tr}
                    </button>
                  ))}
                </div>
                <div className="rounded-2xl bg-[#111318] border border-[#303640] p-3 sm:p-5 academix-dark-scope">
                  <AcademicReferencesView
                    initialViewMode={referenceSubMode}
                    onNavigatePortal={onNavigatePortal}
                    onOpenConstellation={openConstellation}
                  />
                </div>
              </div>
            ) : (
              <div className="rounded-2xl bg-[#111318] border border-[#303640] p-3 sm:p-5 academix-dark-scope">
                <ResearchHubView
                  initialTargetId={selectedStudyId}
                  embedded
                  onNavigatePortal={onNavigatePortal}
                  onOpenConstellation={openConstellation}
                />
              </div>
            )}
          </section>
        )}

        {/* DESTINATION 3: EVIDENCE (Evidence Constellation List/Graph + Evidence Summaries & Classification) */}
        {primarySection === 'evidence' && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                role="tablist"
                aria-label={isEn ? 'Evidence workspaces' : 'Kanıt görünümleri'}
                className="inline-flex flex-wrap items-center gap-1.5 bg-[#111318] border border-[#303640] p-1 rounded-xl"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={evidenceSubView === 'constellation'}
                  onClick={() => {
                    setEvidenceSubView('constellation');
                  }}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    evidenceSubView === 'constellation'
                      ? 'bg-[#1B222C] text-[#F5F7FA] border border-[#7893AD]'
                      : 'text-[#B5BEC9] hover:text-[#F5F7FA]'
                  }`}
                >
                  {isEn ? 'Evidence Constellation' : 'Kanıt Ağı'}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={evidenceSubView === 'summaries'}
                  onClick={() => {
                    setEvidenceSubView('summaries');
                    selectModule('evidence_summaries');
                  }}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    evidenceSubView === 'summaries'
                      ? 'bg-[#1B222C] text-[#F5F7FA] border border-[#7893AD]'
                      : 'text-[#B5BEC9] hover:text-[#F5F7FA]'
                  }`}
                >
                  {isEn
                    ? `Evidence Summaries & Evidence Classification (${EVIDENCE_SUMMARY_CARDS.length})`
                    : `Kanıt Özetleri & Kanıt Sınıflandırması (${EVIDENCE_SUMMARY_CARDS.length})`}
                </button>
              </div>

              {evidenceSubView === 'constellation' && (
                <button
                  type="button"
                  onClick={() => openConstellation(constellationPreviewNode)}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#172542] border border-[#22D3EE] text-xs font-medium text-[#22D3EE] hover:bg-[#1E3156] transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Network className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {isEn ? 'Open Full Constellation View' : 'Tam Kanıt Ağı Sayfasını Aç'}
                  </span>
                </button>
              )}
            </div>

            {evidenceSubView === 'constellation' ? (
              <EvidenceConstellationView
                embedded
                initialNodeId={constellationPreviewNode}
                onSyncNodeId={setConstellationPreviewNode}
                onNavigatePortal={onNavigatePortal}
              />
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#111318] border border-[#303640] p-4 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-xs text-[#B5BEC9]">
                      {isEn
                        ? 'Structured clinical question appraisals synthesized from verified landmark trials and official guidelines. Findings are strictly separated from limitations.'
                        : 'Doğrulanmış klinik araştırmalar ve resmi kılavuzlardan derlenen yapılandırılmış kanıt özetleri. Bulgular ve metodolojik sınırlılıklar birbirinden ayrılmıştır.'}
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
                              <p className="text-[#B5BEC9]">
                                {pick(card.importantLimitations, lang)}
                              </p>
                            </div>

                            <div className="py-3 space-y-1">
                              <div className="font-mono text-[10px] uppercase tracking-wider text-[#AABDD1]">
                                {isEn ? 'Clinical Interpretation' : 'Klinik Yorum & Çıkarım'}
                              </div>
                              <p className="text-[#F5F7FA]">
                                {pick(card.clinicalImplications, lang)}
                              </p>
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
                                  {isEn
                                    ? 'Review in Prescribing Assistant'
                                    : 'Reçeteleme Asistanında İncele'}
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
                              guidelineIds={
                                card.linkedGuidelineId ? [card.linkedGuidelineId] : undefined
                              }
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
          </section>
        )}

        {/* SECONDARY DESTINATION: A-Z ACADEMIC DIRECTORY */}
        {primarySection === 'az_index' && (
          <section className="rounded-2xl bg-[#111318] border border-[#303640] p-4 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#303640] pb-3">
              <div>
                <h2 className="font-serif font-semibold text-xl text-[#F5F7FA]">
                  {isEn ? 'A–Z Academic Index' : 'A–Z Akademik Dizin'}
                </h2>
                <p className="text-xs text-[#B5BEC9]">
                  {isEn
                    ? 'Alphabetical navigator across disorders, medications, A–Z concepts, neuropsychiatry, and academic references.'
                    : 'Bozukluklar, ilaçlar, A–Z kavramlar, nöropsikiyatri ve akademik kaynaklar için alfabetik dizin.'}
                </p>
              </div>
            </div>
            <AcademixAZIndex
              onNavigatePortal={onNavigatePortal}
              onOpenConstellation={(nodeId) => openConstellation(nodeId)}
            />
          </section>
        )}

        {/* Restrained Academix Editorial Footer Signature */}
        <div className="pt-4 border-t border-[#303640] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-[#8995A5]">
          <span className="uppercase tracking-[0.14em]">
            SCIENTIFIC KNOWLEDGE · CLINICAL APPLICATION
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenPrescribingMedication()}
              className="text-[#AABDD1] hover:text-[#F5F7FA] hover:underline underline-offset-4 cursor-pointer"
            >
              {isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı'}
            </button>
            <span className="text-[#303640]">·</span>
            <button
              type="button"
              onClick={() => onNavigatePortal('professional', undefined)}
              className="text-[#AABDD1] hover:text-[#F5F7FA] hover:underline underline-offset-4 cursor-pointer"
            >
              {isEn ? 'Clinical Workspace' : 'Klinik Çalışma Alanı'}
            </button>
            <span className="text-[#303640]">·</span>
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
