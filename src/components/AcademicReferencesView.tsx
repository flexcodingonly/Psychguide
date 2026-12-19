import React, { useEffect, useMemo, useState } from 'react';
import {
  Copy,
  Check,
  Search,
  Compass,
  BookOpen,
  Scale,
  FlaskConical,
  ShieldAlert,
  History,
  ChevronDown,
  ChevronUp,
  Network,
  ShieldCheck
} from 'lucide-react';
import { ACADEMIC_REFERENCES_DATA } from '../data/referencesData';
import { OFFICIAL_GUIDELINES_REGISTRY, OfficialDiseaseGuideline } from '../data/officialGuidelinesRegistry';
import {
  SCIENTIFIC_EVIDENCE_DESCRIPTORS,
  GRADE_CERTAINTY_LEVELS,
  RECOMMENDATION_STRENGTH_LABELS,
  EVIDENCE_METHODOLOGY_SAFEGUARDS
} from '../data/evidenceClassification';
import {
  AcademicReference,
  AcademicSourceType,
  NavSection,
  SourcePublicationStatus,
  SourceVerificationStatus,
  UserPortalMode
} from '../types';
import { OfficialGuidelinesMatrix } from './OfficialGuidelinesMatrix';
import { ResearchMethodologyPanel } from './ResearchMethodologyPanel';
import { AcademicCitationLinks, SourceStatusBadges } from './AcademicCitationBadge';
import { EvidenceHierarchySvg } from './ScientificVisuals';
import { copyToClipboard } from '../utils/clipboard';
import { useLanguage } from '../i18n/LanguageContext';
import { getConstellationSnapshot } from '../data/evidenceConstellationData';
import { getRoutePath } from '../utils/routeCore';
import {
  ACADEMIC_REFERENCES_DATA_EN,
  OFFICIAL_GUIDELINES_REGISTRY_EN,
  REFERENCE_CATEGORY_EN
} from '../i18n/enOfficialRegistryAndRefs';
import {
  ACADEMIX_AUDIT_STATE_META,
  getAcademixAuditSummary,
  type AcademixAuditState
} from '../utils/academixAudit';

const EN_REF_CATEGORIES: Record<string, string> = {
  Hepsi: 'All',
  ...REFERENCE_CATEGORY_EN
};

export type AcademicReferencesViewMode =
  | 'guidelines_matrix'
  | 'textbooks'
  | 'regulatory'
  | 'evidence_classification'
  | 'methodology'
  | 'source_versions';

interface AcademicReferencesViewProps {
  initialViewMode?: AcademicReferencesViewMode;
  onNavigatePortal?: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenConstellation?: (nodeId?: string) => void;
}

const SOURCE_TYPE_LABELS: Record<'ALL' | AcademicSourceType, { tr: string; en: string }> = {
  ALL: { tr: 'Tüm Türler', en: 'All Types' },
  textbook: { tr: 'Psikiyatri Ders Kitabı', en: 'Psychiatry Textbook' },
  psychopharmacology: { tr: 'Psikofarmakoloji', en: 'Psychopharmacology' },
  psychology: { tr: 'Psikoloji', en: 'Psychology' },
  psychotherapy: { tr: 'Psikoterapi', en: 'Psychotherapy' },
  medical_science: { tr: 'Tıp Bilimleri', en: 'Medical Sciences' },
  guideline: { tr: 'Klinik Kılavuz', en: 'Clinical Guideline' },
  landmark_trial: { tr: 'Dönüm Noktası Çalışma', en: 'Landmark Trial' },
  meta_analysis: { tr: 'Meta-Analiz', en: 'Meta-Analysis' },
  regulatory_database: { tr: 'Düzenleyici Veritabanı', en: 'Regulatory Database' }
};

const REGULATORY_REF_IDS = new Set([
  'fda_clozapine_2025',
  'ema_mhra_valproate_2024',
  'nih_lactmed',
  'bnf_prescribing',
  'cpic_guidelines',
  'agnp_tdm_consensus'
]);

function isRegulatoryRef(ref: AcademicReference): boolean {
  return ref.sourceType === 'regulatory_database' || REGULATORY_REF_IDS.has(ref.id);
}

function cleanRefInitialLetter(title: string, isEn: boolean): string {
  const stripped = title
    .trim()
    .replace(/^[^A-Za-zÇĞİÖŞÜçğıöşü]+/, '')
    .charAt(0);
  if (!stripped) return '#';
  const upper = stripped.toLocaleUpperCase(isEn ? 'en-US' : 'tr-TR');
  return /^[A-ZÇĞİÖŞÜ]$/.test(upper) ? upper : '#';
}

function inferRefSourceType(ref: AcademicReference): AcademicSourceType {
  if (ref.sourceType) return ref.sourceType;
  if (REGULATORY_REF_IDS.has(ref.id)) return 'regulatory_database';
  if (ref.category === 'Temel Kitap') return 'textbook';
  if (ref.category === 'Dönüm Noktası Klinik Çalışma (RCT)') return 'landmark_trial';
  if (ref.category === 'Meta-Analiz') return 'meta_analysis';
  return 'guideline';
}

function resolveGuidelineVerificationStatus(item: OfficialDiseaseGuideline): SourceVerificationStatus {
  if (item.verificationStatus) return item.verificationStatus;
  if (item.doi || item.pmid) return 'pending_full_text_review';
  return 'pending_verification';
}

function resolveReferenceVerificationStatus(ref: AcademicReference): SourceVerificationStatus {
  if (ref.verificationStatus) return ref.verificationStatus;
  if (ref.doi || ref.pmid || (ref.doiOrLink && /doi\.org\//i.test(ref.doiOrLink))) {
    return 'pending_full_text_review';
  }
  return 'pending_verification';
}

function inferGuidelineStatus(item: OfficialDiseaseGuideline): {
  verificationStatus: SourceVerificationStatus;
  publicationStatus: SourcePublicationStatus;
} {
  const verificationStatus: SourceVerificationStatus = resolveGuidelineVerificationStatus(item);
  const publicationStatus: SourcePublicationStatus =
    item.publicationStatus ||
    (item.year.includes('Arşiv') ||
    item.year.includes('Archive') ||
    item.keyNotes.includes('TARİHSEL') ||
    item.keyNotes.includes('HISTORICAL')
      ? 'historical_archive'
      : 'active');
  return { verificationStatus, publicationStatus };
}

export const AcademicReferencesView: React.FC<AcademicReferencesViewProps> = ({
  initialViewMode = 'guidelines_matrix',
  onNavigatePortal,
  onOpenConstellation
}) => {
  const { lang, isEn } = useLanguage();
  const references = isEn ? ACADEMIC_REFERENCES_DATA_EN : ACADEMIC_REFERENCES_DATA;
  const guidelinesRegistry = isEn ? OFFICIAL_GUIDELINES_REGISTRY_EN : OFFICIAL_GUIDELINES_REGISTRY;
  const constellationSnapshot = useMemo(() => getConstellationSnapshot(), []);

  const [viewMode, setViewMode] = useState<AcademicReferencesViewMode>(initialViewMode);

  useEffect(() => {
    setViewMode(initialViewMode);
  }, [initialViewMode]);
  const [categoryFilter, setCategoryFilter] = useState<string>('Hepsi');
  const [sourceTypeFilter, setSourceTypeFilter] = useState<'ALL' | AcademicSourceType>('ALL');
  const [verificationFilter, setVerificationFilter] = useState<'ALL' | SourceVerificationStatus>('ALL');
  const [letterFilter, setLetterFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedRefIds, setExpandedRefIds] = useState<Record<string, boolean>>({});

  // Source Versions audit filters
  const [versionScope, setVersionScope] = useState<'ALL' | 'guidelines' | 'literature' | 'regulatory'>('ALL');
  const [versionStatusFilter, setVersionStatusFilter] = useState<'ALL' | SourceVerificationStatus | 'historical_archive'>('ALL');
  const [versionSearch, setVersionSearch] = useState('');

  const isRegulatoryTab = viewMode === 'regulatory';

  const baseReferences = useMemo(() => {
    if (isRegulatoryTab) {
      return references.filter(isRegulatoryRef);
    }
    return references;
  }, [references, isRegulatoryTab]);

  const categories = useMemo(
    () => ['Hepsi', ...Array.from(new Set(baseReferences.map((r) => r.category)))],
    [baseReferences]
  );

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    baseReferences.forEach((r) => {
      const l = cleanRefInitialLetter(r.title, isEn);
      if (l !== '#') set.add(l);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, isEn ? 'en-US' : 'tr-TR'));
  }, [baseReferences, isEn]);

  const filteredReferences = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return baseReferences.filter((ref) => {
      const matchesCategory = categoryFilter === 'Hepsi' || ref.category === categoryFilter;
      const inferredType = inferRefSourceType(ref);
      const matchesType = sourceTypeFilter === 'ALL' || inferredType === sourceTypeFilter;
      const verStatus: SourceVerificationStatus = resolveReferenceVerificationStatus(ref);
      const matchesVerification = verificationFilter === 'ALL' || verStatus === verificationFilter;
      const letter = cleanRefInitialLetter(ref.title, isEn);
      const matchesLetter = letterFilter === 'ALL' || letter === letterFilter;
      const matchesSearch =
        !q ||
        ref.title.toLowerCase().includes(q) ||
        ref.authors.toLowerCase().includes(q) ||
        ref.journalOrPublisher.toLowerCase().includes(q) ||
        (ref.organization && ref.organization.toLowerCase().includes(q)) ||
        (ref.specialty && ref.specialty.toLowerCase().includes(q)) ||
        (ref.editionOrVersion && ref.editionOrVersion.toLowerCase().includes(q)) ||
        (ref.doi && ref.doi.toLowerCase().includes(q)) ||
        (ref.isbn && ref.isbn.toLowerCase().includes(q)) ||
        ref.summary.toLowerCase().includes(q) ||
        ref.relevance.toLowerCase().includes(q);
      return matchesCategory && matchesType && matchesVerification && matchesLetter && matchesSearch;
    });
  }, [baseReferences, categoryFilter, sourceTypeFilter, verificationFilter, letterFilter, searchQuery, isEn]);

  const versionAuditItems = useMemo(() => {
    const glItems = guidelinesRegistry.map((g) => {
      const st = inferGuidelineStatus(g);
      return {
        id: `gl-${g.id}`,
        group: 'guidelines' as const,
        title: g.guidelineName,
        organization: g.organizationAcronym,
        year: g.year,
        editionOrVersion: g.editionOrVersion || g.year,
        specialty: g.specialty || g.category,
        doi: g.doi,
        pmid: g.pmid,
        isbn: undefined as string | undefined,
        url: g.websiteUrl,
        verificationStatus: st.verificationStatus,
        publicationStatus: st.publicationStatus
      };
    });

    const refItems = references.map((r) => {
      const st = inferRefSourceType(r);
      const group = st === 'regulatory_database' ? ('regulatory' as const) : ('literature' as const);
      return {
        id: `ref-${r.id}`,
        group,
        title: r.title,
        organization: r.organization || r.journalOrPublisher,
        year: String(r.year),
        editionOrVersion: r.editionOrVersion || String(r.year),
        specialty: r.specialty || r.category,
        doi: r.doi,
        pmid: r.pmid,
        isbn: r.isbn,
        url: r.publisherUrl || r.doiOrLink,
        verificationStatus: resolveReferenceVerificationStatus(r),
        publicationStatus: (r.publicationStatus || 'active') as SourcePublicationStatus
      };
    });

    return [...glItems, ...refItems];
  }, [guidelinesRegistry, references]);

  const fullAuditSummary = useMemo(() => getAcademixAuditSummary(isEn), [isEn]);

  const auditCounts = useMemo(() => {
    let verified = 0;
    let pendingFullText = 0;
    let pendingVerification = 0;
    let historical = 0;
    versionAuditItems.forEach((item) => {
      if (item.verificationStatus === 'bibliographic_verified') verified += 1;
      else if (item.verificationStatus === 'pending_full_text_review') pendingFullText += 1;
      else pendingVerification += 1;
      if (item.publicationStatus === 'historical_archive' || item.publicationStatus === 'superseded') historical += 1;
    });
    return {
      total: versionAuditItems.length,
      guidelines: guidelinesRegistry.length,
      references: references.length,
      verified,
      pendingFullText,
      pendingVerification,
      historical
    };
  }, [versionAuditItems, guidelinesRegistry.length, references.length]);

  const filteredAuditItems = useMemo(() => {
    const q = versionSearch.toLowerCase().trim();
    return versionAuditItems.filter((item) => {
      const matchGroup = versionScope === 'ALL' || item.group === versionScope;
      const matchStatus =
        versionStatusFilter === 'ALL' ||
        (versionStatusFilter === 'historical_archive'
          ? item.publicationStatus === 'historical_archive' || item.publicationStatus === 'superseded'
          : item.verificationStatus === versionStatusFilter);
      const matchSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.organization.toLowerCase().includes(q) ||
        item.editionOrVersion.toLowerCase().includes(q) ||
        item.specialty.toLowerCase().includes(q);
      return matchGroup && matchStatus && matchSearch;
    });
  }, [versionAuditItems, versionScope, versionStatusFilter, versionSearch]);

  const switchMode = (nextMode: AcademicReferencesViewMode) => {
    setViewMode(nextMode);
    if (nextMode === 'regulatory' || nextMode === 'textbooks') {
      setCategoryFilter('Hepsi');
      setSourceTypeFilter('ALL');
      setLetterFilter('ALL');
    }
  };

  const toggleExpandRef = (id: string) => {
    setExpandedRefIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyCitation = async (ref: AcademicReference) => {
    const note = isEn
      ? 'Note: Verify primary publications and latest revisions via official publisher/DOI links.'
      : 'Not: Birincil yayın ve güncel revizyonlar resmi yayıncı/DOI bağlantısından doğrulanmalıdır.';
    const identifiers = [
      ref.doi ? `DOI: ${ref.doi}` : '',
      ref.pmid ? `PMID: ${ref.pmid}` : '',
      ref.isbn ? `ISBN: ${ref.isbn}` : '',
      ref.publisherUrl || ref.doiOrLink || ''
    ]
      .filter(Boolean)
      .join(' · ');
    const citation = `${ref.authors} (${ref.year}). ${ref.title}. ${ref.editionOrVersion ? ref.editionOrVersion + '. ' : ''}${ref.journalOrPublisher}. ${identifiers}\n${note}`;
    await copyToClipboard(citation);
    setCopiedId(ref.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const regulatoryCount = useMemo(
    () => references.filter(isRegulatoryRef).length,
    [references]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-5">
      {/* Primary 6-Tab Academix Navigation Selector */}
      <div className="bg-white p-1.5 rounded-xl border border-[#D5DEE7] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5">
        <button
          type="button"
          onClick={() => switchMode('guidelines_matrix')}
          className={`min-h-[42px] flex items-center justify-between gap-2 py-2 px-3.5 rounded-lg text-xs transition-colors cursor-pointer ${
            viewMode === 'guidelines_matrix'
              ? 'bg-[#1B2A41] text-white font-semibold'
              : 'text-[#3B4E5C] font-medium hover:text-[#0F1C2E] hover:bg-[#F7F8F6]'
          }`}
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <Compass className="w-4 h-4 shrink-0" />
            <span className="truncate">{isEn ? '1. Guideline Library' : '1. Kılavuz Kütüphanesi'}</span>
          </span>
          <span className={`font-mono text-[11px] tabular-nums shrink-0 ${viewMode === 'guidelines_matrix' ? 'text-white/80' : 'text-[#566A77]'}`}>
            {guidelinesRegistry.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => switchMode('textbooks')}
          className={`min-h-[42px] flex items-center justify-between gap-2 py-2 px-3.5 rounded-lg text-xs transition-colors cursor-pointer ${
            viewMode === 'textbooks'
              ? 'bg-[#1B2A41] text-white font-semibold'
              : 'text-[#3B4E5C] font-medium hover:text-[#0F1C2E] hover:bg-[#F7F8F6]'
          }`}
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <BookOpen className="w-4 h-4 shrink-0" />
            <span className="truncate">{isEn ? '2. Textbook & Literature Library' : '2. Ders Kitapları & Literatür'}</span>
          </span>
          <span className={`font-mono text-[11px] tabular-nums shrink-0 ${viewMode === 'textbooks' ? 'text-white/80' : 'text-[#566A77]'}`}>
            {references.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => switchMode('regulatory')}
          className={`min-h-[42px] flex items-center justify-between gap-2 py-2 px-3.5 rounded-lg text-xs transition-colors cursor-pointer ${
            viewMode === 'regulatory'
              ? 'bg-[#1B2A41] text-white font-semibold'
              : 'text-[#3B4E5C] font-medium hover:text-[#0F1C2E] hover:bg-[#F7F8F6]'
          }`}
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <span className="truncate">{isEn ? '3. Regulatory References' : '3. Düzenleyici Kaynaklar'}</span>
          </span>
          <span className={`font-mono text-[11px] tabular-nums shrink-0 ${viewMode === 'regulatory' ? 'text-white/80' : 'text-[#566A77]'}`}>
            {regulatoryCount}
          </span>
        </button>

        <button
          type="button"
          onClick={() => switchMode('evidence_classification')}
          className={`min-h-[42px] flex items-center justify-between gap-2 py-2 px-3.5 rounded-lg text-xs transition-colors cursor-pointer ${
            viewMode === 'evidence_classification'
              ? 'bg-[#1B2A41] text-white font-semibold'
              : 'text-[#3B4E5C] font-medium hover:text-[#0F1C2E] hover:bg-[#F7F8F6]'
          }`}
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <Scale className="w-4 h-4 shrink-0" />
            <span className="truncate">{isEn ? '4. Evidence Classification' : '4. Kanıt Sınıflandırması'}</span>
          </span>
          <span className={`font-mono text-[11px] tabular-nums shrink-0 ${viewMode === 'evidence_classification' ? 'text-white/80' : 'text-[#566A77]'}`}>
            {SCIENTIFIC_EVIDENCE_DESCRIPTORS.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => switchMode('methodology')}
          className={`min-h-[42px] flex items-center justify-between gap-2 py-2 px-3.5 rounded-lg text-xs transition-colors cursor-pointer ${
            viewMode === 'methodology'
              ? 'bg-[#1B2A41] text-white font-semibold'
              : 'text-[#3B4E5C] font-medium hover:text-[#0F1C2E] hover:bg-[#F7F8F6]'
          }`}
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <FlaskConical className="w-4 h-4 shrink-0" />
            <span className="truncate">{isEn ? '5. Research Methodology' : '5. Araştırma Metodolojisi'}</span>
          </span>
          <span className={`font-mono text-[11px] tabular-nums shrink-0 ${viewMode === 'methodology' ? 'text-white/80' : 'text-[#566A77]'}`}>
            GRADE / RoB 2
          </span>
        </button>

        <button
          type="button"
          onClick={() => switchMode('source_versions')}
          className={`min-h-[42px] flex items-center justify-between gap-2 py-2 px-3.5 rounded-lg text-xs transition-colors cursor-pointer ${
            viewMode === 'source_versions'
              ? 'bg-[#1B2A41] text-white font-semibold'
              : 'text-[#3B4E5C] font-medium hover:text-[#0F1C2E] hover:bg-[#F7F8F6]'
          }`}
        >
          <span className="inline-flex items-center gap-2 min-w-0">
            <History className="w-4 h-4 shrink-0" />
            <span className="truncate">{isEn ? '6. Source Versions & Audit' : '6. Sürüm & Doğrulama'}</span>
          </span>
          <span className={`font-mono text-[11px] tabular-nums shrink-0 ${viewMode === 'source_versions' ? 'text-white/80' : 'text-[#566A77]'}`}>
            {auditCounts.total}
          </span>
        </button>
      </div>

      {/* View 1: Official International Guidelines Matrix */}
      {viewMode === 'guidelines_matrix' && (
        <OfficialGuidelinesMatrix onOpenConstellation={onOpenConstellation} />
      )}

      {/* View 2 & 3: Textbooks / Literature / Regulatory Library */}
      {(viewMode === 'textbooks' || viewMode === 'regulatory') && (
        <div className="space-y-5">
          <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl px-4 py-3 text-xs text-[#3B4E5C] leading-relaxed">
            <strong className="text-[#0F1C2E]">
              {isRegulatoryTab
                ? isEn
                  ? 'Regulatory & Pharmacovigilance Directory Notice:'
                  : 'Düzenleyici Kurum & Farmakovijilans Dizini Notu:'
                : isEn
                  ? 'Academic Source Verification Notice:'
                  : 'Akademik Kaynak Doğrulama Notu:'}
            </strong>{' '}
            {isEn
              ? 'Bibliographic verification is strictly distinguished from full-text clinical review. Pending editions or identifiers are explicitly marked rather than estimated.'
              : 'Bibliyografik doğrulama ile tam metin klinik inceleme ayrı izlenir; doğrulanmamış baskı, DOI veya ISBN bilgileri tahmin edilmez ve beklemede olarak işaretlenir.'}
          </div>

          {/* Search, Category, Specialty/SourceType, Verification & A-Z Filter Bar */}
          <div className="bg-white p-4 border border-[#D5DEE7] rounded-2xl space-y-3">
            <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
              <div className="relative w-full lg:w-96">
                <Search className="w-4 h-4 text-[#AAB7C4] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isEn
                      ? 'Search author, book, DOI, ISBN (Kaplan, Stahl, Maudsley, FDA)...'
                      : 'Yazar, kitap, DOI, ISBN veya kurum ara (Kaplan, Stahl, Maudsley, TİTCK)...'
                  }
                  className="w-full min-h-[40px] pl-10 pr-3.5 py-2 text-xs sm:text-sm bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] placeholder-[#687887] focus:outline-none focus:bg-white focus:border-[#1B2A41] transition-colors rounded-lg"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#566A77]" />
                {([
                  { id: 'ALL', tr: 'Tüm Doğrulama', en: 'All Statuses' },
                  { id: 'bibliographic_verified', tr: 'Bibliyografik Doğrulanmış', en: 'Bibliographic Verified' },
                  { id: 'pending_full_text_review', tr: 'Tam Metin Bekleyen', en: 'Pending Full-Text' },
                  { id: 'pending_verification', tr: 'Doğrulama Beklemede', en: 'Pending Verification' }
                ] as const).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setVerificationFilter(st.id)}
                    className={`min-h-[34px] px-2.5 py-1 text-[11px] rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      verificationFilter === st.id
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                        : 'bg-[#F7F8F6] text-[#3B4E5C] font-medium border-[#D5DEE7] hover:bg-[#E9EEF3]'
                    }`}
                  >
                    {isEn ? st.en : st.tr}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-2 border-t border-[#D5DEE7]">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`min-h-[34px] px-3 py-1 text-xs whitespace-nowrap transition-colors border cursor-pointer rounded-lg ${
                    categoryFilter === cat
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                      : 'bg-[#F7F8F6] text-[#3B4E5C] font-medium hover:text-[#0F1C2E] hover:bg-[#E9EEF3] border-[#D5DEE7]'
                  }`}
                >
                  {isEn ? EN_REF_CATEGORIES[cat] || cat : cat}
                </button>
              ))}
            </div>

            {/* Source Type / Specialty Filters (in Textbook & Literature view) */}
            {!isRegulatoryTab && (
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-2 border-t border-[#D5DEE7]/70">
                {(Object.keys(SOURCE_TYPE_LABELS) as ('ALL' | AcademicSourceType)[]).map((stKey) => (
                  <button
                    key={stKey}
                    type="button"
                    onClick={() => setSourceTypeFilter(stKey)}
                    className={`min-h-[32px] px-2.5 py-1 text-[11px] whitespace-nowrap transition-colors border cursor-pointer rounded-lg ${
                      sourceTypeFilter === stKey
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                        : 'bg-white text-[#4E616E] font-medium hover:text-[#0F1C2E] hover:bg-[#F7F8F6] border-[#D5DEE7]'
                    }`}
                  >
                    {isEn ? SOURCE_TYPE_LABELS[stKey].en : SOURCE_TYPE_LABELS[stKey].tr}
                  </button>
                ))}
              </div>
            )}

            {/* Compact A-Z Letter Filter */}
            <div className="flex flex-wrap items-center gap-1 pt-2 border-t border-[#D5DEE7]/70">
              <span className="text-[11px] font-mono text-[#566A77] mr-1">A–Z:</span>
              <button
                type="button"
                onClick={() => setLetterFilter('ALL')}
                className={`min-h-[28px] px-2 py-0.5 text-[11px] font-mono rounded border cursor-pointer transition-colors ${
                  letterFilter === 'ALL'
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                    : 'bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7] hover:bg-[#E9EEF3]'
                }`}
              >
                {isEn ? 'ALL' : 'TÜMÜ'}
              </button>
              {availableLetters.map((ltr) => (
                <button
                  key={ltr}
                  type="button"
                  onClick={() => setLetterFilter(ltr)}
                  className={`min-h-[28px] min-w-[28px] px-1.5 py-0.5 text-[11px] font-mono rounded border cursor-pointer transition-colors ${
                    letterFilter === ltr
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                      : 'bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7] hover:bg-[#E9EEF3]'
                  }`}
                >
                  {ltr}
                </button>
              ))}
            </div>

            <div className="text-[11px] font-mono text-[#566A77] tabular-nums">
              {isEn
                ? `Showing ${filteredReferences.length} of ${baseReferences.length} records`
                : `${baseReferences.length} kayıttan ${filteredReferences.length} tanesi gösteriliyor`}
            </div>
          </div>

          {/* Academic Bibliography List */}
          <div className="bg-white border border-[#D5DEE7]/80 rounded-2xl divide-y divide-[#E9EEF3]">
            {filteredReferences.length === 0 && (
              <div className="p-8 text-center text-sm text-[#566A77]">
                {isEn
                  ? 'No reference records match the selected filters.'
                  : 'Seçilen filtrelere uygun akademik kaynak kaydı bulunamadı.'}
              </div>
            )}

            {filteredReferences.map((ref, idx) => {
              const verStatus: SourceVerificationStatus = resolveReferenceVerificationStatus(ref);
              const pubStatus: SourcePublicationStatus = ref.publicationStatus || 'active';
              const isExpanded = Boolean(expandedRefIds[ref.id]);

              return (
                <article
                  key={ref.id}
                  className="p-6 sm:p-8 space-y-3 hover:bg-[#F7F8F6]/50 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#566A77]">
                    <div className="flex flex-wrap items-center gap-2 font-medium">
                      <span className="font-mono tabular-nums text-[#1B2A41]">
                        [{String(idx + 1).padStart(2, '0')}]
                      </span>
                      <span aria-hidden="true" className="text-[#AAB7C4]">·</span>
                      <span className="text-[#1B2A41] uppercase tracking-wider text-[11px]">
                        {isEn ? EN_REF_CATEGORIES[ref.category] || ref.category : ref.category}
                      </span>
                      <span aria-hidden="true" className="text-[#AAB7C4]">·</span>
                      <span className="text-[#4E616E]">
                        {isEn
                          ? SOURCE_TYPE_LABELS[inferRefSourceType(ref)].en
                          : SOURCE_TYPE_LABELS[inferRefSourceType(ref)].tr}
                      </span>
                      {ref.specialty && (
                        <>
                          <span aria-hidden="true" className="text-[#AAB7C4]">·</span>
                          <span className="text-[#566A77]">{ref.specialty}</span>
                        </>
                      )}
                      <span aria-hidden="true" className="text-[#AAB7C4]">·</span>
                      <span className="font-mono tabular-nums">{ref.year}</span>
                      {ref.editionOrVersion && (
                        <>
                          <span aria-hidden="true" className="text-[#AAB7C4]">·</span>
                          <span className="font-mono text-[11px] text-[#4E616E]">{ref.editionOrVersion}</span>
                        </>
                      )}
                    </div>

                    <SourceStatusBadges
                      verificationStatus={verStatus}
                      publicationStatus={pubStatus}
                    />
                  </div>

                  <h3 className="font-serif font-semibold text-[#0F1C2E] text-lg leading-snug max-w-3xl">
                    {ref.title}
                  </h3>

                  <div className="text-xs sm:text-[13px] text-[#4E616E]">
                    <span>{ref.authors}</span>
                    <span className="mx-1.5 text-[#AAB7C4]">·</span>
                    <span className="italic">{ref.journalOrPublisher}</span>
                    {ref.organization && ref.organization !== ref.journalOrPublisher && (
                      <>
                        <span className="mx-1.5 text-[#AAB7C4]">·</span>
                        <span>{ref.organization}</span>
                      </>
                    )}
                  </div>

                  <p className="text-sm text-[#3B4E5C] leading-[1.7] max-w-[68ch]">
                    {ref.summary}
                  </p>

                  <div className="pt-2 text-xs sm:text-[13px] text-[#0F1C2E] leading-relaxed max-w-[68ch] border-l-2 border-[#D5DEE7] pl-3.5">
                    <span className="font-medium text-[#1B2A41]">
                      {isEn ? 'Clinical Relevance: ' : 'Klinik Uygulamadaki Yeri: '}
                    </span>
                    <span className="text-[#3B4E5C]">{ref.relevance}</span>
                  </div>

                  {/* Expandable Version & Bibliographic Audit */}
                  <div>
                    <button
                      type="button"
                      onClick={() => toggleExpandRef(ref.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-mono text-[#566A77] hover:text-[#1B2A41] cursor-pointer"
                    >
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      <span>{isEn ? 'Bibliographic & Version Metadata' : 'Sürüm & Bibliyografik Künye Detayı'}</span>
                    </button>

                    {isExpanded && (
                      <div className="mt-2 p-3.5 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] text-xs text-[#3B4E5C] grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div>
                          <strong className="text-[#0F1C2E]">{isEn ? 'Specialty: ' : 'Alan: '}</strong>
                          <span>{ref.specialty || (isEn ? EN_REF_CATEGORIES[ref.category] || ref.category : ref.category)}</span>
                        </div>
                        <div>
                          <strong className="text-[#0F1C2E]">{isEn ? 'Edition / Version: ' : 'Baskı / Sürüm: '}</strong>
                          <span>{ref.editionOrVersion || String(ref.year)}</span>
                        </div>
                        <div>
                          <strong className="text-[#0F1C2E]">{isEn ? 'Organization / Publisher: ' : 'Kurum / Yayıncı: '}</strong>
                          <span>{ref.organization || ref.journalOrPublisher}</span>
                        </div>
                        <div>
                          <strong className="text-[#0F1C2E]">{isEn ? 'Source Classification: ' : 'Kaynak Sınıfı: '}</strong>
                          <span>
                            {isEn
                              ? SOURCE_TYPE_LABELS[inferRefSourceType(ref)].en
                              : SOURCE_TYPE_LABELS[inferRefSourceType(ref)].tr}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Related Clinical Content from Evidence Constellation */}
                  {(() => {
                    const relNeighbors = (
                      constellationSnapshot.adjacency.get(`reference:${ref.id}`) || []
                    )
                      .filter((n) => n.node.group !== 'reference')
                      .slice(0, 4);
                    if (relNeighbors.length === 0 && !onOpenConstellation) return null;
                    return (
                      <div className="pt-2 flex flex-wrap items-center gap-2 text-[11.5px]">
                        {relNeighbors.length > 0 && (
                          <>
                            <span className="font-mono uppercase tracking-wider text-[10.5px] text-[#566A77]">
                              {isEn ? 'Related Clinical Content:' : 'İlişkili Klinik İçerik:'}
                            </span>
                            {relNeighbors.map(({ node }) => {
                              const href = getRoutePath(
                                node.portal,
                                node.section,
                                node.targetId,
                                lang
                              );
                              return (
                                <a
                                  key={node.id}
                                  href={href}
                                  onClick={(e) => {
                                    if (onNavigatePortal) {
                                      e.preventDefault();
                                      onNavigatePortal(
                                        node.portal,
                                        node.section,
                                        node.targetId
                                      );
                                    }
                                  }}
                                  className="inline-flex items-center px-2 py-0.5 rounded bg-[#F7F8F6] border border-[#D5DEE7] text-[#1B2A41] hover:bg-[#E9EEF3] transition-colors motion-reduce:transition-none"
                                >
                                  {isEn ? node.labelEn : node.labelTr}
                                </a>
                              );
                            })}
                          </>
                        )}
                      </div>
                    );
                  })()}

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <AcademicCitationLinks
                      doi={ref.doi}
                      pmid={ref.pmid}
                      isbn={ref.isbn}
                      url={ref.publisherUrl || ref.doiOrLink}
                      urlLabel={isEn ? 'Open Academic Source' : 'Akademik Kaynağa Git'}
                    />

                    <div className="flex flex-wrap items-center gap-2">
                      {onOpenConstellation && (
                        <button
                          type="button"
                          onClick={() => onOpenConstellation(`reference:${ref.id}`)}
                          className="min-h-[36px] flex items-center gap-1.5 px-3 py-1.5 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] text-[11.5px] font-medium rounded-lg transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A41]"
                        >
                          <Network className="w-3.5 h-3.5 text-[#1B2A41]" aria-hidden="true" />
                          <span>{isEn ? 'Constellation' : 'Kanıt Ağı'}</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleCopyCitation(ref)}
                        className="min-h-[36px] flex items-center gap-1.5 px-3 py-1.5 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border border-[#D5DEE7] text-[11.5px] font-medium rounded-lg transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B2A41]"
                        title={isEn ? 'Copy Citation' : 'Alıntıyı Kopyala'}
                      >
                        {copiedId === ref.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1B2A41]" />
                            <span className="text-[#1B2A41] font-semibold">
                              {isEn ? 'Copied' : 'Kopyalandı'}
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#566A77]" />
                            <span>{isEn ? 'Copy Citation' : 'Atfı Kopyala'}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* View 4: Scientific Evidence Classification */}
      {viewMode === 'evidence_classification' && (
        <div className="space-y-6">
          <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl px-4 py-3 text-xs text-[#3B4E5C] leading-relaxed">
            <strong className="text-[#0F1C2E]">
              {isEn ? 'Evidence Appraisal Architecture:' : 'Kanıt Değerlendirme Mimarisi:'}
            </strong>{' '}
            {isEn
              ? 'Evidence descriptor, GRADE certainty, recommendation strength, research design, and clinical applicability are kept strictly independent. GRADE certainty is never inferred automatically from publication format, and original guideline scales (CANMAT Level 1–4, WFSBP A–F) are preserved.'
              : 'Kanıt tanımlayıcısı, GRADE kesinlik düzeyi, öneri gücü, araştırma tasarımı ve klinik uygulanabilirlik birbirinden kesin biçimde ayrılır. Yayın türünden otomatik GRADE ataması yapılmaz; özgün kılavuz skalaları korunur.'}
          </div>

          <EvidenceHierarchySvg compact />

          {/* 9 Bilingual Descriptors */}
          <div className="space-y-3">
            <h2 className="font-serif font-semibold text-lg text-[#0F1C2E]">
              {isEn ? 'Scientific Evidence Descriptors (9 Categories)' : 'Bilimsel Kanıt Tanımlayıcıları (9 Kategori)'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SCIENTIFIC_EVIDENCE_DESCRIPTORS.map((desc) => (
                <article
                  key={desc.id}
                  className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-2.5 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] uppercase tracking-wider text-[#566A77]">
                        {isEn ? desc.shortBadge.en : desc.shortBadge.tr}
                      </span>
                    </div>
                    <h3 className="font-serif font-semibold text-base text-[#0F1C2E]">
                      {isEn ? desc.label.en : desc.label.tr}
                    </h3>
                    <p className="text-xs text-[#3B4E5C] leading-relaxed">
                      {isEn ? desc.definition.en : desc.definition.tr}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#D5DEE7]/70 space-y-1.5 text-[11.5px]">
                    <p className="text-[#0F1C2E]">
                      <strong className="text-[#1B2A41]">{isEn ? 'Boundary: ' : 'Sınır: '}</strong>
                      {isEn ? desc.clinicalBoundary.en : desc.clinicalBoundary.tr}
                    </p>
                    <p className="text-[#566A77]">
                      <strong>{isEn ? 'Examples: ' : 'Örnekler: '}</strong>
                      {isEn ? desc.examples.en : desc.examples.tr}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Separate GRADE Certainty vs Recommendation Strength */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-3">
              <h3 className="font-serif font-semibold text-base text-[#0F1C2E]">
                {isEn ? 'GRADE Certainty of Evidence (Separate Axis)' : 'GRADE Kanıt Kesinliği (Ayrı Eksen)'}
              </h3>
              <div className="divide-y divide-[#E9EEF3]">
                {GRADE_CERTAINTY_LEVELS.map((lvl) => (
                  <div key={lvl.id} className="py-2.5 space-y-1">
                    <div className="text-xs font-semibold text-[#1B2A41]">
                      {isEn ? lvl.label.en : lvl.label.tr}
                    </div>
                    <p className="text-xs text-[#3B4E5C]">{isEn ? lvl.definition.en : lvl.definition.tr}</p>
                    <p className="text-[11px] text-[#566A77]">
                      {isEn ? lvl.upgradeOrDowngradeNotes.en : lvl.upgradeOrDowngradeNotes.tr}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-3">
              <h3 className="font-serif font-semibold text-base text-[#0F1C2E]">
                {isEn ? 'Recommendation Strength & Direction (Separate Axis)' : 'Öneri Gücü ve Yönü (Ayrı Eksen)'}
              </h3>
              <div className="divide-y divide-[#E9EEF3]">
                {RECOMMENDATION_STRENGTH_LABELS.map((rec) => (
                  <div key={rec.id} className="py-2.5 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#1B2A41]">
                        {isEn ? rec.label.en : rec.label.tr}
                      </span>
                      <span className="font-mono text-[10px] uppercase text-[#566A77]">{rec.direction}</span>
                    </div>
                    <p className="text-xs text-[#3B4E5C]">{isEn ? rec.definition.en : rec.definition.tr}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Methodological Safeguards */}
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-3">
            <h3 className="font-serif font-semibold text-base text-[#0F1C2E]">
              {isEn ? 'Non-Negotiable Scientific Safeguards' : 'Temel Bilimsel Koruma İlkeleri'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {EVIDENCE_METHODOLOGY_SAFEGUARDS.map((sg) => (
                <div key={sg.id} className="p-3.5 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] space-y-1">
                  <div className="text-xs font-semibold text-[#0F1C2E]">
                    {isEn ? sg.title.en : sg.title.tr}
                  </div>
                  <p className="text-xs text-[#3B4E5C] leading-relaxed">
                    {isEn ? sg.rule.en : sg.rule.tr}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* View 5: Research Methodology Panel */}
      {viewMode === 'methodology' && <ResearchMethodologyPanel />}

      {/* View 6: Source Versions & Verification Status Audit */}
      {viewMode === 'source_versions' && (
        <div className="space-y-5">
          {/* Summary Totals */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white border border-[#D5DEE7] rounded-2xl p-4">
              <div className="text-[11px] font-mono uppercase text-[#566A77]">
                {isEn ? 'Total Records' : 'Toplam Kayıt'}
              </div>
              <div className="text-2xl font-serif font-semibold text-[#0F1C2E] tabular-nums mt-1">
                {auditCounts.total}
              </div>
              <div className="text-[11px] text-[#566A77]">
                {auditCounts.guidelines} {isEn ? 'guidelines' : 'kılavuz'} · {auditCounts.references}{' '}
                {isEn ? 'references' : 'referans'}
              </div>
            </div>

            <div className="bg-white border border-[#D5DEE7] rounded-2xl p-4">
              <div className="text-[11px] font-mono uppercase text-[#566A77]">
                {isEn ? 'Bibliographic Verified' : 'Bibliyografik Doğrulandı'}
              </div>
              <div className="text-2xl font-serif font-semibold text-[#1f5737] tabular-nums mt-1">
                {auditCounts.verified}
              </div>
              <div className="text-[11px] text-[#566A77]">
                {isEn ? 'Publisher / DOI / URL verified' : 'Yayıncı / DOI / URL doğrulandı'}
              </div>
            </div>

            <div className="bg-white border border-[#D5DEE7] rounded-2xl p-4">
              <div className="text-[11px] font-mono uppercase text-[#566A77]">
                {isEn ? 'Pending Full-Text Review' : 'Tam Metin İnceleme Bekliyor'}
              </div>
              <div className="text-2xl font-serif font-semibold text-[#1B2A41] tabular-nums mt-1">
                {auditCounts.pendingFullText}
              </div>
              <div className="text-[11px] text-[#566A77]">
                {isEn ? 'Cataloged, section audit pending' : 'Künyeli, tam metin denetimi açık'}
              </div>
            </div>

            <div className="bg-white border border-[#D5DEE7] rounded-2xl p-4">
              <div className="text-[11px] font-mono uppercase text-[#566A77]">
                {isEn ? 'Historical / Superseded' : 'Tarihsel Arşiv / Eski Sürüm'}
              </div>
              <div className="text-2xl font-serif font-semibold text-[#6d4b0f] tabular-nums mt-1">
                {auditCounts.historical}
              </div>
              <div className="text-[11px] text-[#566A77]">
                {isEn ? 'Retained for historical context' : 'Tarihsel bağlam için korunur'}
              </div>
            </div>
          </div>

          {/* Separated 6-State Academic Integrity Breakdown across all Academix collections */}
          <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#0F1C2E]">
                {isEn
                  ? `Separated Academic Audit (${fullAuditSummary.totalRecords} records across Guidelines, Registry, Literature & Studies)`
                  : `Ayrıştırılmış Akademik Denetim (${fullAuditSummary.totalRecords} kayıt · Kılavuzlar, Dizin, Literatür ve Çalışmalar)`}
              </span>
              <span className="font-mono text-[11px] text-[#566A77]">
                {isEn ? `Unclassified: ${fullAuditSummary.unclassifiedCount}` : `Sınıflandırılmamış: ${fullAuditSummary.unclassifiedCount}`}
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
              {(Object.keys(ACADEMIX_AUDIT_STATE_META) as AcademixAuditState[]).map((stateKey) => {
                const meta = ACADEMIX_AUDIT_STATE_META[stateKey];
                return (
                  <div key={stateKey} className="bg-white border border-[#D5DEE7] rounded-xl p-2.5">
                    <div className="text-[10.5px] font-medium text-[#3B4E5C] leading-snug">
                      {isEn ? meta.labelEn : meta.labelTr}
                    </div>
                    <div className="text-lg font-serif font-semibold text-[#0F1C2E] tabular-nums mt-0.5">
                      {fullAuditSummary.byAuditState[stateKey]}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Audit Filters */}
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-4 space-y-3">
            <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-[#AAB7C4] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={versionSearch}
                  onChange={(e) => setVersionSearch(e.target.value)}
                  placeholder={isEn ? 'Filter versions, organizations, editions...' : 'Sürüm, kurum veya baskı ara...'}
                  className="w-full min-h-[38px] pl-10 pr-3.5 py-1.5 text-xs bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] rounded-lg focus:outline-none focus:bg-white focus:border-[#1B2A41]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {([
                  { id: 'ALL', tr: 'Tümü', en: 'All' },
                  { id: 'guidelines', tr: 'Kılavuzlar', en: 'Guidelines' },
                  { id: 'literature', tr: 'Kitap & Literatür', en: 'Books & Literature' },
                  { id: 'regulatory', tr: 'Düzenleyici', en: 'Regulatory' }
                ] as const).map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setVersionScope(sc.id)}
                    className={`min-h-[32px] px-2.5 py-1 text-[11px] rounded-lg border cursor-pointer ${
                      versionScope === sc.id
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                        : 'bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7] hover:bg-[#E9EEF3]'
                    }`}
                  >
                    {isEn ? sc.en : sc.tr}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#D5DEE7]">
              {([
                { id: 'ALL', tr: 'Tüm Durumlar', en: 'All Statuses' },
                { id: 'bibliographic_verified', tr: 'Bibliyografik Doğrulanmış', en: 'Bibliographic Verified' },
                { id: 'pending_full_text_review', tr: 'Tam Metin Bekleyen', en: 'Pending Full-Text Review' },
                { id: 'pending_verification', tr: 'Doğrulama Beklemede', en: 'Pending Verification' },
                { id: 'historical_archive', tr: 'Tarihsel Arşiv', en: 'Historical Archive' }
              ] as const).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setVersionStatusFilter(st.id)}
                  className={`min-h-[32px] px-2.5 py-1 text-[11px] rounded-lg border cursor-pointer ${
                    versionStatusFilter === st.id
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                      : 'bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7] hover:bg-[#E9EEF3]'
                  }`}
                >
                  {isEn ? st.en : st.tr}
                </button>
              ))}
            </div>
          </div>

          {/* Audit Records */}
          <div className="bg-white border border-[#D5DEE7] rounded-2xl divide-y divide-[#E9EEF3]">
            {filteredAuditItems.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#566A77]">
                    <span className="font-semibold text-[#0F1C2E]">{item.organization}</span>
                    <span>·</span>
                    <span>{item.editionOrVersion}</span>
                    <span>·</span>
                    <span>{item.year}</span>
                  </div>
                  <div className="font-serif font-semibold text-sm text-[#0F1C2E]">
                    {item.title}
                  </div>
                  <div className="pt-1">
                    <SourceStatusBadges
                      verificationStatus={item.verificationStatus}
                      publicationStatus={item.publicationStatus}
                    />
                  </div>
                </div>

                <div className="shrink-0">
                  <AcademicCitationLinks
                    doi={item.doi}
                    pmid={item.pmid}
                    isbn={item.isbn}
                    url={item.url}
                    urlLabel={isEn ? 'Source' : 'Kaynak'}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

