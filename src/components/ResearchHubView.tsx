import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  FlaskConical,
  ExternalLink,
  Copy,
  Check,
  AlertTriangle,
  Scale,
  BookOpen,
  ShieldCheck,
  Home,
  ChevronRight,
  Landmark,
  FileCheck2
} from 'lucide-react';
import {
  RESEARCH_CATEGORIES,
  RESEARCH_STUDIES_DATA,
  ResearchCategory,
  ResearchStudyEntry,
  ResearchVerificationStatus
} from '../data/researchHubData';
import { useLanguage } from '../i18n/LanguageContext';
import { NavSection, UserPortalMode } from '../types';
import { copyToClipboard } from '../utils/clipboard';
import { normalizeSearchText } from '../utils/searchNormalization';
import { OrbitalGeometryOrnament } from './MedicalThemeDecorations';
import { VerifiedFreshnessTag } from './VerifiedFreshnessTag';
import { AcademicCitationLinks } from './AcademicCitationBadge';
import { EvidenceLensDrawer } from './EvidenceLensDrawer';

const ResearchMethodologyPanel = React.lazy(() =>
  import('./ResearchMethodologyPanel').then((m) => ({ default: m.ResearchMethodologyPanel }))
);

interface ResearchHubViewProps {
  initialTargetId?: string;
  embedded?: boolean;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenConstellation?: (nodeId?: string) => void;
}

type PracticeFilter = 'all' | 'changes_practice' | 'not_yet';
type StudyTypeFilter = 'all' | 'rct' | 'landmark' | 'guideline_consensus' | 'regulatory';
type ResearchHubSection = 'studies' | 'methodology';

function normalizeSourceAuthority(raw: string): string {
  const s = raw.toLowerCase();
  if (s.includes('nejm') || s.includes('new england journal')) return 'NEJM';
  if (s.includes('lancet neurology')) return 'The Lancet Neurology';
  if (s.includes('lancet psychiatry')) return 'Lancet Psychiatry';
  if (s.includes('the lancet')) return 'The Lancet';
  if (s.includes('jama psychiatry') || s.includes('archives of general psychiatry')) return 'JAMA Psychiatry';
  if (s.includes('jama network open')) return 'JAMA Network Open';
  if (s.startsWith('jama')) return 'JAMA';
  if (s.includes('american journal of psychiatry')) return 'American Journal of Psychiatry';
  if (s.includes('journal of clinical psychiatry')) return 'Journal of Clinical Psychiatry';
  if (s.includes('fda')) return 'U.S. FDA';
  if (s.includes('who') || s.includes('world health organization')) return 'WHO';
  if (s.includes('cpic')) return 'CPIC';
  return raw.split('(')[0].trim();
}

function classifyStudyType(study: ResearchStudyEntry): Exclude<StudyTypeFilter, 'all'> {
  if (study.verificationStatus === 'regulatory_milestone') return 'regulatory';
  if (study.verificationStatus === 'guideline_consensus') return 'guideline_consensus';
  const pubEn = study.publicationType.en.toLowerCase();
  if (pubEn.includes('landmark') || study.category === 'landmark_archive') return 'landmark';
  if (pubEn.includes('regulatory') || pubEn.includes('cleared')) return 'regulatory';
  return 'rct';
}

export const ResearchHubView: React.FC<ResearchHubViewProps> = ({
  initialTargetId,
  embedded = false,
  onNavigatePortal,
  onOpenConstellation
}) => {
  const { lang, isEn } = useLanguage();
  const [hubTab, setHubTab] = useState<ResearchHubSection>(() =>
    initialTargetId === 'methodology' || initialTargetId === 'metodoloji' ? 'methodology' : 'studies'
  );
  const [selectedCategory, setSelectedCategory] = useState<'all' | ResearchCategory>('all');
  const [selectedStudyType, setSelectedStudyType] = useState<StudyTypeFilter>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedSource, setSelectedSource] = useState<string>('all');
  const [practiceFilter, setPracticeFilter] = useState<PracticeFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudyId, setSelectedStudyId] = useState<string>(
    initialTargetId && RESEARCH_STUDIES_DATA.some((s) => s.id === initialTargetId)
      ? initialTargetId
      : RESEARCH_STUDIES_DATA[0].id
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const applyTarget = (target?: string) => {
      if (!target) return;
      if (target === 'methodology' || target === 'metodoloji') {
        setHubTab('methodology');
      } else if (RESEARCH_STUDIES_DATA.some((s) => s.id === target)) {
        setHubTab('studies');
        setSelectedCategory('all');
        setPracticeFilter('all');
        setSearchQuery('');
        setSelectedStudyId(target);
      }
    };
    applyTarget(initialTargetId);
    const handleEvent = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      applyTarget(detail);
    };
    window.addEventListener('trp:research-target', handleEvent);
    return () => window.removeEventListener('trp:research-target', handleEvent);
  }, [initialTargetId]);

  const availableYears = useMemo(
    () => Array.from(new Set(RESEARCH_STUDIES_DATA.map((s) => s.year))).sort((a, b) => b - a),
    []
  );

  const availableSources = useMemo(
    () =>
      Array.from(
        new Set(RESEARCH_STUDIES_DATA.map((s) => normalizeSourceAuthority(s.journalOrAuthority)))
      ).sort((a, b) => a.localeCompare(b, 'en')),
    []
  );

  const filteredStudies = useMemo(() => {
    const q = normalizeSearchText(searchQuery);
    return RESEARCH_STUDIES_DATA.filter((study) => {
      if (selectedCategory !== 'all' && study.category !== selectedCategory) return false;
      if (selectedStudyType !== 'all' && classifyStudyType(study) !== selectedStudyType) return false;
      if (selectedYear !== 'all' && String(study.year) !== selectedYear) return false;
      if (
        selectedSource !== 'all' &&
        normalizeSourceAuthority(study.journalOrAuthority) !== selectedSource
      ) {
        return false;
      }
      if (practiceFilter === 'changes_practice' && !study.changesPractice) return false;
      if (practiceFilter === 'not_yet' && study.changesPractice) return false;
      if (!q) return true;
      const haystack = normalizeSearchText(
        [
          study.title.tr,
          study.title.en,
          study.citation,
          study.journalOrAuthority,
          study.publicationType.tr,
          study.publicationType.en,
          study.pmid || '',
          study.doi || '',
          study.primaryOutcomes.tr,
          study.primaryOutcomes.en,
          study.clinicalImplications.tr,
          study.clinicalImplications.en,
          ...study.tags
        ].join(' ')
      );
      return haystack.includes(q);
    });
  }, [
    selectedCategory,
    selectedStudyType,
    selectedYear,
    selectedSource,
    practiceFilter,
    searchQuery
  ]);

  const activeStudy: ResearchStudyEntry =
    filteredStudies.find((s) => s.id === selectedStudyId) ||
    filteredStudies[0] ||
    RESEARCH_STUDIES_DATA[0];

  const practiceChangingCount = useMemo(
    () => RESEARCH_STUDIES_DATA.filter((s) => s.changesPractice).length,
    []
  );
  const landmarkCount = useMemo(
    () => RESEARCH_STUDIES_DATA.filter((s) => s.category === 'landmark_archive').length,
    []
  );

  const getVerificationMeta = (status: ResearchVerificationStatus) => {
    if (status === 'regulatory_milestone') {
      return {
        label: isEn ? 'Regulatory Milestone' : 'Düzenleyici Otorite Kararı',
        cls: 'bg-[#fdf8ee] border-[#e7d8b5] text-[#6d4b0f]'
      };
    }
    if (status === 'guideline_consensus') {
      return {
        label: isEn ? 'Guideline / Consensus' : 'Kılavuz / Uzlaşı',
        cls: 'bg-[#eef4f8] border-[#c5d7e5] text-[#1B2A41]'
      };
    }
    return {
      label: isEn ? 'Peer-Reviewed Trial' : 'Hakemli Klinik Çalışma',
      cls: 'bg-[#eff7f2] border-[#bfd9c8] text-[#1f5737]'
    };
  };

  const handleCopyCitation = (study: ResearchStudyEntry) => {
    const text = [
      isEn ? study.title.en : study.title.tr,
      `${isEn ? 'Citation' : 'Kaynak'}: ${study.citation}`,
      study.pmid ? `PMID: ${study.pmid}` : '',
      study.doi ? `DOI: ${study.doi}` : '',
      `${isEn ? 'Does This Change Practice Today?' : 'Bugün Klinik Pratiği Değiştirir mi?'}: ${
        isEn ? study.changesPracticeSummary.en : study.changesPracticeSummary.tr
      }`,
      `${isEn ? 'Limitations' : 'Sınırlılıklar'}: ${isEn ? study.limitations.en : study.limitations.tr}`,
      `${isEn ? 'Regulatory Status' : 'Ruhsat Durumu'}: ${
        isEn ? study.regulatoryApproval.en : study.regulatoryApproval.tr
      }`,
      `URL: ${study.officialUrl}`
    ]
      .filter(Boolean)
      .join('\n');
    void copyToClipboard(text).then((ok) => {
      if (!ok) return;
      setCopiedId(study.id);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId(null);
        copyTimerRef.current = null;
      }, 2000);
    });
  };

  const activeCategoryMeta = RESEARCH_CATEGORIES.find((c) => c.id === activeStudy.category);
  const verMeta = getVerificationMeta(activeStudy.verificationStatus);

  return (
    <div className={embedded ? 'space-y-6' : 'space-y-6 pb-8'}>
      {/* Breadcrumb */}
      {!embedded && (
        <nav
          aria-label={isEn ? 'Breadcrumb' : 'İçerik Yolu'}
          className="flex items-center gap-1.5 text-xs text-[#4E616E] flex-wrap"
        >
          <button
            type="button"
            onClick={() => onNavigatePortal('home')}
            className="inline-flex items-center gap-1 hover:text-[#1B2A41] transition-colors cursor-pointer"
            aria-label={isEn ? 'Home' : 'Ana Sayfa'}
          >
            <Home className="w-3.5 h-3.5" />
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#AAB7C4]" />
          <span className="font-semibold text-[#0F1C2E]">
            {isEn ? 'Research & Scientific Innovation' : 'Araştırmalar & Bilimsel Yenilikler'}
          </span>
        </nav>
      )}

      {/* Compact Header & Unified Search + 4 Filters */}
      <section className="relative overflow-hidden bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-6 space-y-4">
        {!embedded && (
          <OrbitalGeometryOrnament className="hidden sm:block absolute -right-8 -top-8 w-44 h-44 text-[#1B2A41]/[0.06]" />
        )}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-[0.11em] text-[#1B2A41]">
                <FlaskConical className="w-4 h-4" />
                <span>
                  {isEn ? 'RESEARCH LIBRARY · CRITICAL APPRAISAL' : 'ARAŞTIRMA KÜTÜPHANESİ · ELEŞTİREL DEĞERLENDİRME'}
                </span>
              </div>
              <VerifiedFreshnessTag portal="research" />
            </div>
            <h1 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E] leading-tight">
              {isEn
                ? 'Psychiatry Research Library: Trials, Regulatory Decisions & Landmarks'
                : 'Psikiyatri Araştırma Kütüphanesi: Klinik Çalışmalar, Ruhsatlar ve Klasik Arşiv'}
            </h1>
            {!embedded && (
              <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed">
                {isEn
                  ? 'Verified PMID/DOI identifiers, methodological limitations, conflict-of-interest disclosures, and practical clinical implications.'
                  : 'Doğrulanmış PMID/DOI numaraları, metodolojik sınırlılıklar, çıkar çatışması beyanları ve güncel klinik pratik yansımaları.'}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#566A77] tabular-nums shrink-0">
            <span><strong className="text-[#0F1C2E]">{RESEARCH_STUDIES_DATA.length}</strong> {isEn ? 'studies' : 'çalışma'}</span>
            <span>·</span>
            <span><strong className="text-[#1f5737]">{practiceChangingCount}</strong> {isEn ? 'practice-changing' : 'pratiği değiştiren'}</span>
            <span>·</span>
            <span><strong className="text-[#1B2A41]">{landmarkCount}</strong> {isEn ? 'landmark' : 'klasik'}</span>
          </div>
        </div>

        {/* Hub Section Switcher: Studies vs Methodology */}
        <div className="pt-3 border-t border-[#E9EEF3] flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setHubTab('studies')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                hubTab === 'studies'
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                  : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]'
              }`}
            >
              {isEn
                ? `Clinical Studies & Guidelines (${RESEARCH_STUDIES_DATA.length})`
                : `Araştırmalar & Kanıtlar (${RESEARCH_STUDIES_DATA.length})`}
            </button>
            <button
              type="button"
              onClick={() => setHubTab('methodology')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                hubTab === 'methodology'
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                  : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]'
              }`}
            >
              {isEn
                ? 'Research Methodology & Biostatistics (34)'
                : 'Araştırma Metodolojisi & İstatistik (34)'}
            </button>
          </div>

          {hubTab === 'studies' &&
            (selectedCategory !== 'all' ||
              selectedStudyType !== 'all' ||
              selectedYear !== 'all' ||
              selectedSource !== 'all' ||
              practiceFilter !== 'all' ||
              searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedStudyType('all');
                  setSelectedYear('all');
                  setSelectedSource('all');
                  setPracticeFilter('all');
                  setSearchQuery('');
                }}
                className="min-h-[34px] px-2.5 py-1 text-xs font-medium text-[#1B2A41] hover:underline cursor-pointer"
              >
                {isEn ? 'Reset Filters' : 'Filtreleri Sıfırla'}
              </button>
            )}
        </div>

        {/* Unified Search & 4 Compact Filters (Study Type, Publication Year, Clinical Area, Source) */}
        {hubTab === 'studies' && (
          <div className="pt-3 border-t border-[#E9EEF3] space-y-3">
            <div className="flex flex-col md:flex-row gap-2.5">
              <div className="flex-1 flex items-center bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl px-3 focus-within:border-[#1B2A41] transition-colors">
                <Search className="w-4 h-4 text-[#687887] shrink-0" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isEn
                      ? 'Search trial, molecule, PMID, DOI, journal...'
                      : 'Çalışma, molekül, PMID, DOI veya dergi ara...'
                  }
                  aria-label={isEn ? 'Search research entries' : 'Araştırma kayıtlarında ara'}
                  className="w-full min-h-[40px] px-2.5 bg-transparent text-sm text-[#0F1C2E] placeholder-[#687887] focus:outline-none"
                />
              </div>

              <div
                role="group"
                aria-label={isEn ? 'Practice impact filter' : 'Klinik pratik etkisi filtresi'}
                className="inline-flex items-center bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl p-1 gap-1 shrink-0 overflow-x-auto scrollbar-none"
              >
                {(
                  [
                    { id: 'all', tr: 'Tümü', en: 'All' },
                    { id: 'changes_practice', tr: 'Pratiği Değiştirenler', en: 'Changes Practice Today' },
                    { id: 'not_yet', tr: 'Araştırma / Red', en: 'Investigational / CRL' }
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setPracticeFilter(tab.id)}
                    className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      practiceFilter === tab.id
                        ? 'bg-[#1B2A41] text-white font-semibold'
                        : 'text-[#3B4E5C] hover:text-[#0F1C2E]'
                    }`}
                  >
                    {lang === 'en' ? tab.en : tab.tr}
                  </button>
                ))}
              </div>
            </div>

            {/* 4 Compact Filter Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <label className="block space-y-1">
                <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#566A77]">
                  {isEn ? 'Study Type' : 'Çalışma Türü'}
                </span>
                <select
                  value={selectedStudyType}
                  onChange={(e) => setSelectedStudyType(e.target.value as StudyTypeFilter)}
                  aria-label={isEn ? 'Filter by study type' : 'Çalışma türüne göre filtrele'}
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] text-xs text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]"
                >
                  <option value="all">{isEn ? 'All Study Types' : 'Tüm Çalışma Türleri'}</option>
                  <option value="rct">{isEn ? 'Randomized Controlled Trials (RCT)' : 'Randomize Kontrollü Çalışma (RKÇ)'}</option>
                  <option value="landmark">{isEn ? 'Landmark Effectiveness Trials' : 'Dönüm Noktası Klinik Çalışmalar'}</option>
                  <option value="guideline_consensus">{isEn ? 'Guidelines & Consensus' : 'Kılavuz & Uzlaşılar'}</option>
                  <option value="regulatory">{isEn ? 'Regulatory Decisions (FDA/EMA)' : 'Düzenleyici Kurum Kararları'}</option>
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#566A77]">
                  {isEn ? 'Publication Year' : 'Yayın Yılı'}
                </span>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  aria-label={isEn ? 'Filter by publication year' : 'Yayın yılına göre filtrele'}
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] text-xs text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]"
                >
                  <option value="all">{isEn ? 'All Years' : 'Tüm Yıllar'}</option>
                  {availableYears.map((yr) => (
                    <option key={yr} value={String(yr)}>
                      {yr}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#566A77]">
                  {isEn ? 'Clinical Area' : 'Klinik Alan'}
                </span>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as 'all' | ResearchCategory)}
                  aria-label={isEn ? 'Filter by clinical area' : 'Klinik alana göre filtrele'}
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] text-xs text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]"
                >
                  <option value="all">
                    {isEn ? `All Clinical Areas (${RESEARCH_STUDIES_DATA.length})` : `Tüm Klinik Alanlar (${RESEARCH_STUDIES_DATA.length})`}
                  </option>
                  {RESEARCH_CATEGORIES.map((cat) => {
                    const count = RESEARCH_STUDIES_DATA.filter((s) => s.category === cat.id).length;
                    return (
                      <option key={cat.id} value={cat.id}>
                        {lang === 'en' ? cat.shortLabel.en : cat.shortLabel.tr} ({count})
                      </option>
                    );
                  })}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-[10.5px] font-mono uppercase tracking-wider text-[#566A77]">
                  {isEn ? 'Source' : 'Kaynak / Dergi'}
                </span>
                <select
                  value={selectedSource}
                  onChange={(e) => setSelectedSource(e.target.value)}
                  aria-label={isEn ? 'Filter by source or journal' : 'Kaynak veya dergiye göre filtrele'}
                  className="w-full min-h-[40px] px-3 py-1.5 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] text-xs text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]"
                >
                  <option value="all">{isEn ? 'All Sources & Journals' : 'Tüm Kaynaklar & Dergiler'}</option>
                  {availableSources.map((src) => (
                    <option key={src} value={src}>
                      {src}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>
        )}
      </section>

      {hubTab === 'methodology' ? (
        <Suspense
          fallback={
            <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center text-xs text-[#4E616E]">
              {isEn ? 'Loading Research Methodology Toolkit...' : 'Araştırma Metodolojisi Modülü yükleniyor...'}
            </div>
          }
        >
          <ResearchMethodologyPanel />
        </Suspense>
      ) : filteredStudies.length === 0 ? (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-10 text-center space-y-2">
          <p className="font-serif font-semibold text-lg text-[#0F1C2E]">
            {isEn ? 'No Matching Research Entries' : 'Eşleşen Araştırma Kaydı Bulunamadı'}
          </p>
          <p className="text-sm text-[#4E616E]">
            {isEn
              ? 'Try clearing filters or searching another trial acronym, molecule, or PMID.'
              : 'Filtreleri temizlemeyi veya başka bir çalışma adı, molekül ya da PMID aramayı deneyin.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Mobile Quick Study Switcher */}
          <div className="lg:hidden order-1 bg-white border border-[#D5DEE7] rounded-xl p-3 flex items-center gap-2">
            <label htmlFor="mobile-research-select" className="text-[11px] font-mono uppercase text-[#566A77] shrink-0">
              {isEn ? 'Study:' : 'Çalışma:'}
            </label>
            <select
              id="mobile-research-select"
              value={activeStudy.id}
              onChange={(e) => setSelectedStudyId(e.target.value)}
              className="w-full min-h-[40px] px-2.5 py-1.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg text-xs font-medium text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]"
            >
              {filteredStudies.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.year} · {lang === 'en' ? s.title.en : s.title.tr}
                </option>
              ))}
            </select>
          </div>

          {/* Left Index List */}
          <aside className="lg:col-span-4 order-3 lg:order-1 space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#566A77] px-1">
              {isEn
                ? `${filteredStudies.length} studies displayed`
                : `${filteredStudies.length} çalışma listeleniyor`}
            </div>
            <div className="space-y-2 max-h-[75vh] overflow-y-auto pr-1">
              {filteredStudies.map((study) => {
                const isSelected = study.id === activeStudy.id;
                const cat = RESEARCH_CATEGORIES.find((c) => c.id === study.category);
                return (
                  <button
                    key={study.id}
                    type="button"
                    onClick={() => setSelectedStudyId(study.id)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer space-y-2 ${
                      isSelected
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                        : 'bg-white text-[#0F1C2E] border-[#D5DEE7] hover:border-[#AAB7C4]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                      <span className={isSelected ? 'text-[#D5DEE7]' : 'text-[#566A77]'}>
                        {study.year} · {study.journalOrAuthority.split('(')[0].trim()}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold ${
                          isSelected
                            ? 'border-white/25 bg-white/10 text-white'
                            : study.changesPractice
                              ? 'border-[#bfd9c8] bg-[#eff7f2] text-[#1f5737]'
                              : 'border-[#e6c8c5] bg-[#fdf3f2] text-[#8c2d29]'
                        }`}
                      >
                        {study.changesPractice
                          ? isEn
                            ? 'Changes Practice'
                            : 'Pratiği Değiştirir'
                          : isEn
                            ? 'Not Routine Yet'
                            : 'Henüz Rutin Dışı'}
                      </span>
                    </div>
                    <div className="font-serif font-semibold text-[15px] leading-snug">
                      {lang === 'en' ? study.title.en : study.title.tr}
                    </div>
                    <div
                      className={`text-[11.5px] ${
                        isSelected ? 'text-[#D5DEE7]' : 'text-[#4E616E]'
                      }`}
                    >
                      {cat ? (lang === 'en' ? cat.shortLabel.en : cat.shortLabel.tr) : ''}
                      {study.pmid ? ` · PMID ${study.pmid}` : ''}
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Detailed Appraisal Panel */}
          <article className="lg:col-span-8 order-2 lg:order-2 bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-8 space-y-6">
            {/* Top Meta & Actions */}
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E9EEF3] pb-5">
              <div className="space-y-2 flex-1 min-w-[260px]">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                  <span className={`px-2 py-0.5 rounded border font-semibold ${verMeta.cls}`}>
                    {verMeta.label}
                  </span>
                  {activeCategoryMeta && (
                    <span className="px-2 py-0.5 rounded border border-[#D5DEE7] bg-[#F7F8F6] text-[#1B2A41]">
                      {lang === 'en' ? activeCategoryMeta.label.en : activeCategoryMeta.label.tr}
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded border border-[#D5DEE7] bg-white text-[#4E616E]">
                    {activeStudy.year} · {lang === 'en' ? activeStudy.publicationType.en : activeStudy.publicationType.tr}
                  </span>
                </div>
                <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E] leading-snug">
                  {lang === 'en' ? activeStudy.title.en : activeStudy.title.tr}
                </h2>
                <div className="text-xs font-mono text-[#4E616E] flex flex-wrap gap-x-4 gap-y-1">
                  <span>{activeStudy.journalOrAuthority}</span>
                  {activeStudy.pmid && <span>PMID: {activeStudy.pmid}</span>}
                  {activeStudy.doi && <span>DOI: {activeStudy.doi}</span>}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopyCitation(activeStudy)}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] rounded-lg text-xs font-medium text-[#0F1C2E] cursor-pointer transition-colors"
                >
                  {copiedId === activeStudy.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1f5737]" />
                      <span>{isEn ? 'Copied' : 'Kopyalandı'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>{isEn ? 'Copy Summary' : 'Özeti Kopyala'}</span>
                    </>
                  )}
                </button>
                <a
                  href={activeStudy.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#1B2A41] hover:bg-[#0F1C2E] rounded-lg text-xs font-semibold text-white transition-colors"
                >
                  <span>{isEn ? 'Primary Source' : 'Birincil Kaynak'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Study vs. Practice Verdict Box */}
            <div
              className={`rounded-xl border p-4 space-y-1.5 ${
                activeStudy.changesPractice
                  ? 'bg-[#eff7f2] border-[#bfd9c8]'
                  : 'bg-[#fdf3f2] border-[#ebcbc7]'
              }`}
            >
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider">
                {activeStudy.changesPractice ? (
                  <ShieldCheck className="w-4 h-4 text-[#1f5737]" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-[#8c2d29]" />
                )}
                <span className={activeStudy.changesPractice ? 'text-[#1f5737]' : 'text-[#8c2d29]'}>
                  {isEn ? 'Does This Change Practice Today?' : 'Bugün Klinik Pratiği Değiştirir mi?'}
                </span>
              </div>
              <p className="text-sm text-[#0F1C2E] leading-relaxed">
                {lang === 'en' ? activeStudy.changesPracticeSummary.en : activeStudy.changesPracticeSummary.tr}
              </p>
            </div>

            {/* Design & Sample Metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-4 border-t border-[#E9EEF3]">
              <div className="space-y-1 pl-3.5 border-l-2 border-[#D5DEE7]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#566A77]">
                  {isEn ? 'Study Design' : 'Çalışma Tasarımı'}
                </div>
                <p className="text-sm text-[#0F1C2E] leading-relaxed">
                  {lang === 'en' ? activeStudy.studyDesign.en : activeStudy.studyDesign.tr}
                </p>
              </div>
              <div className="space-y-1 pl-3.5 border-l-2 border-[#D5DEE7]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#566A77]">
                  {isEn ? 'Sample / Cohort' : 'Örneklem / Popülasyon'}
                </div>
                <p className="text-sm text-[#0F1C2E] leading-relaxed">
                  {lang === 'en' ? activeStudy.sampleSize.en : activeStudy.sampleSize.tr}
                </p>
              </div>
            </div>

            {/* Primary Outcomes */}
            <div className="space-y-1.5 pt-4 border-t border-[#E9EEF3]">
              <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1B2A41] flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4" />
                <span>{isEn ? 'Primary Quantitative Outcomes' : 'Birincil Sonuçlar ve Etki Büyüklüğü'}</span>
              </h3>
              <p className="text-sm text-[#3B4E5C] leading-relaxed">
                {lang === 'en' ? activeStudy.primaryOutcomes.en : activeStudy.primaryOutcomes.tr}
              </p>
            </div>

            {/* Limitations & Conflict of Interest */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#E9EEF3]">
              <div className="pl-3.5 border-l-2 border-[#C89D54] space-y-1.5">
                <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#6d4b0f] flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Methodological Limitations' : 'Metodolojik Sınırlılıklar'}</span>
                </div>
                <p className="text-xs sm:text-[13px] text-[#3B4E5C] leading-relaxed">
                  {lang === 'en' ? activeStudy.limitations.en : activeStudy.limitations.tr}
                </p>
              </div>

              <div className="pl-3.5 border-l-2 border-[#D5DEE7] space-y-1.5">
                <div className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1B2A41] flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Funding & Conflict of Interest' : 'Finansman & Çıkar Çatışması'}</span>
                </div>
                <p className="text-xs sm:text-[13px] text-[#3B4E5C] leading-relaxed">
                  {lang === 'en' ? activeStudy.conflictOfInterestNote.en : activeStudy.conflictOfInterestNote.tr}
                </p>
              </div>
            </div>

            {/* Regulatory Status & Clinical Implications */}
            <div className="space-y-4 pt-4 border-t border-[#E9EEF3]">
              <div className="space-y-1">
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#1B2A41] flex items-center gap-1.5">
                  <Landmark className="w-4 h-4" />
                  <span>{isEn ? 'Regulatory Status (FDA / EMA / TITCK)' : 'Ruhsat ve Düzenleyici Durum (FDA / EMA / TİTCK)'}</span>
                </div>
                <p className="text-sm text-[#3B4E5C] leading-relaxed">
                  {lang === 'en' ? activeStudy.regulatoryApproval.en : activeStudy.regulatoryApproval.tr}
                </p>
              </div>

              <div className="pl-3.5 border-l-2 border-[#1B2A41]/40 space-y-1.5 pt-1">
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#0F1C2E] flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" />
                  <span>{isEn ? 'Clinical Practice Takeaway' : 'Klinik Pratik Çıkarımı'}</span>
                </div>
                <p className="text-sm text-[#0F1C2E] leading-relaxed">
                  {lang === 'en' ? activeStudy.clinicalImplications.en : activeStudy.clinicalImplications.tr}
                </p>
              </div>

              <div className="text-xs font-mono text-[#4E616E] pt-3 border-t border-[#E9EEF3] leading-relaxed space-y-2">
                <div>
                  <strong className="text-[#0F1C2E]">{isEn ? 'Full Citation:' : 'Tam Kaynak:'}</strong>{' '}
                  {activeStudy.citation}
                </div>
                <AcademicCitationLinks
                  doi={activeStudy.doi}
                  pmid={activeStudy.pmid}
                  url={activeStudy.officialUrl}
                />
                <div className="pt-1 font-sans">
                  <EvidenceLensDrawer
                    compactLabel
                    contextTitle={lang === 'en' ? activeStudy.title.en : activeStudy.title.tr}
                    studyIds={[activeStudy.id]}
                    references={[activeStudy.citation]}
                    constellationNodeId={`reference:${activeStudy.id}`}
                    onOpenConstellation={onOpenConstellation}
                  />
                </div>
              </div>
            </div>

            {/* Cross-Links */}
            <div className="pt-3 border-t border-[#E9EEF3] flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onNavigatePortal('professional', 'references')}
                className="min-h-[38px] px-3.5 py-1.5 bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] rounded-lg text-xs font-medium text-[#1B2A41] cursor-pointer transition-colors"
              >
                {isEn ? 'Clinical Guidelines (25) →' : 'Klinik Kılavuzlar (25) →'}
              </button>
              <button
                type="button"
                onClick={() => onNavigatePortal('professional', 'treatments')}
                className="min-h-[38px] px-3.5 py-1.5 bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] rounded-lg text-xs font-medium text-[#1B2A41] cursor-pointer transition-colors"
              >
                {isEn ? 'Psychotropic Monographs (159) →' : 'İlaç Monografları (159) →'}
              </button>
            </div>
          </article>
        </div>
      )}
    </div>
  );
};
