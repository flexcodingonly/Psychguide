import { ACADEMIC_REFERENCES_DATA } from '../data/referencesData';
import { CLINICAL_GUIDELINES_DATA } from '../data/guidelinesData';
import { OFFICIAL_GUIDELINES_REGISTRY, type OfficialDiseaseGuideline } from '../data/officialGuidelinesRegistry';
import { RESEARCH_STUDIES_DATA } from '../data/researchHubData';
import { ACADEMIC_REFERENCES_DATA_EN, OFFICIAL_GUIDELINES_REGISTRY_EN } from '../i18n/enOfficialRegistryAndRefs';

type ResearchStudy = (typeof RESEARCH_STUDIES_DATA)[number];
import type { AcademicReference, SourcePublicationStatus, SourceVerificationStatus } from '../types';

export type AcademixAuditState =
  | 'verified_primary_source'
  | 'verified_secondary_source'
  | 'source_listed_not_verified'
  | 'outdated_or_superseded'
  | 'inaccessible'
  | 'needs_editorial_review';

export interface AcademixAuditItem {
  id: string;
  collection: 'official_guideline' | 'academic_reference' | 'research_study' | 'clinical_guideline';
  title: string;
  organization: string;
  year: string;
  verificationStatus: SourceVerificationStatus | 'unclassified';
  publicationStatus: SourcePublicationStatus | 'unclassified';
  auditState: AcademixAuditState;
  hasExplicitIdentifier: boolean;
}

export interface AcademixAuditSummary {
  totalRecords: number;
  unclassifiedCount: number;
  byAuditState: Record<AcademixAuditState, number>;
  byCollection: {
    officialGuidelines: number;
    academicReferences: number;
    researchStudies: number;
    clinicalGuidelines: number;
  };
  guidelinesDecisionCompleteness: {
    total: number;
    withEvidenceCertainty: number;
    withRecommendationStrength: number;
    withRegionalDifferences: number;
  };
  items: AcademixAuditItem[];
}

export const ACADEMIX_AUDIT_STATE_META: Record<
  AcademixAuditState,
  { labelTr: string; labelEn: string; descriptionTr: string; descriptionEn: string }
> = {
  verified_primary_source: {
    labelTr: 'Doğrulanmış Birincil Kaynak',
    labelEn: 'Verified Primary Source',
    descriptionTr: 'Doğrudan DOI/PMID/resmi kılavuz veya düzenleyici bağlantısı doğrulanmış güncel birincil kaynak.',
    descriptionEn: 'Active primary guideline, landmark trial, or regulatory record with verified DOI/PMID or direct official URL.'
  },
  verified_secondary_source: {
    labelTr: 'Doğrulanmış İkincil Kaynak',
    labelEn: 'Verified Secondary Source',
    descriptionTr: 'Bibliyografik künyesi ve resmi yayıncı/DOI bağlantısı doğrulanmış derleme, meta-analiz veya referans eser.',
    descriptionEn: 'Active review, meta-analysis, or secondary synthesis with verified bibliographic record.'
  },
  needs_editorial_review: {
    labelTr: 'Hekim / Editöryal İnceleme Bekliyor',
    labelEn: 'Needs Editorial Review',
    descriptionTr: 'Resmi künye/yayıncı kayıtlıdır; bölüm bazlı tam metin veya karar-algoritma denetimi henüz açıktır.',
    descriptionEn: 'Bibliographic metadata or identifier is cataloged, while section-level full-text clinical audit remains open.'
  },
  source_listed_not_verified: {
    labelTr: 'Kaynak Listelenmiş (Doğrulanmadı)',
    labelEn: 'Source Listed (Not Verified)',
    descriptionTr: 'Genel kurum portalı veya ham atıf kayıtlıdır; özgül DOI/PMID/tam metin bağlantısı henüz doğrulanmamıştır.',
    descriptionEn: 'General association portal or citation listed without a verified persistent DOI/PMID or specific document link.'
  },
  outdated_or_superseded: {
    labelTr: 'Eski Sürüm / Tarihsel Arşiv',
    labelEn: 'Outdated or Superseded',
    descriptionTr: 'Daha yeni kılavuzlarla güncellenmiş; yalnızca tarihsel veya kavramsal bağlam amacıyla saklanan kayıt.',
    descriptionEn: 'Superseded by newer guidelines or retained explicitly for historical clinical context.'
  },
  inaccessible: {
    labelTr: 'Erişilemeyen / Kırık Bağlantı',
    labelEn: 'Inaccessible',
    descriptionTr: 'Erişim engeli veya ulaşılamayan bağlantı saptanan kayıtlar.',
    descriptionEn: 'Records flagged with unavailable or unreachable primary URLs.'
  }
};

function classifyGuidelineAuditState(g: OfficialDiseaseGuideline): AcademixAuditState {
  if (g.publicationStatus === 'historical_archive' || g.publicationStatus === 'superseded') {
    return 'outdated_or_superseded';
  }
  if (g.verificationStatus === 'bibliographic_verified') {
    return 'verified_primary_source';
  }
  if (g.verificationStatus === 'pending_full_text_review') {
    return 'needs_editorial_review';
  }
  return 'source_listed_not_verified';
}

function classifyReferenceAuditState(r: AcademicReference): AcademixAuditState {
  if (r.publicationStatus === 'historical_archive' || r.publicationStatus === 'superseded') {
    return 'outdated_or_superseded';
  }
  if (r.verificationStatus === 'bibliographic_verified') {
    if (
      r.sourceType === 'meta_analysis' ||
      r.sourceType === 'textbook' ||
      r.sourceType === 'psychopharmacology' ||
      r.sourceType === 'psychology' ||
      r.sourceType === 'psychotherapy' ||
      r.sourceType === 'medical_science' ||
      r.category === 'Meta-Analiz' ||
      r.category === 'Temel Kitap'
    ) {
      return 'verified_secondary_source';
    }
    return 'verified_primary_source';
  }
  if (r.verificationStatus === 'pending_full_text_review') {
    return 'needs_editorial_review';
  }
  return 'source_listed_not_verified';
}

function classifyStudyAuditState(s: ResearchStudy): AcademixAuditState {
  const hasId = Boolean(s.doi || s.pmid);
  if (!hasId) return 'source_listed_not_verified';
  const pubTypeEn = s.publicationType.en.toLowerCase();
  if (pubTypeEn.includes('meta-analysis') || pubTypeEn.includes('systematic review') || pubTypeEn.includes('narrative')) {
    return 'verified_secondary_source';
  }
  return 'verified_primary_source';
}

export function getAcademixAuditSummary(isEn = false): AcademixAuditSummary {
  const guidelines = isEn ? OFFICIAL_GUIDELINES_REGISTRY_EN : OFFICIAL_GUIDELINES_REGISTRY;
  const refs = isEn ? ACADEMIC_REFERENCES_DATA_EN : ACADEMIC_REFERENCES_DATA;

  const items: AcademixAuditItem[] = [];
  let unclassifiedCount = 0;

  for (const g of guidelines) {
    const ver = g.verificationStatus || 'unclassified';
    const pub = g.publicationStatus || 'unclassified';
    if (ver === 'unclassified' || pub === 'unclassified') unclassifiedCount += 1;
    items.push({
      id: `official:${g.id}`,
      collection: 'official_guideline',
      title: g.guidelineName,
      organization: g.organizationAcronym,
      year: g.year,
      verificationStatus: ver,
      publicationStatus: pub,
      auditState: classifyGuidelineAuditState(g),
      hasExplicitIdentifier: Boolean(g.doi || g.pmid)
    });
  }

  for (const r of refs) {
    const ver = r.verificationStatus || 'unclassified';
    const pub = r.publicationStatus || 'unclassified';
    if (ver === 'unclassified' || pub === 'unclassified') unclassifiedCount += 1;
    items.push({
      id: `ref:${r.id}`,
      collection: 'academic_reference',
      title: r.title,
      organization: r.organization || r.journalOrPublisher,
      year: String(r.year),
      verificationStatus: ver,
      publicationStatus: pub,
      auditState: classifyReferenceAuditState(r),
      hasExplicitIdentifier: Boolean(r.doi || r.pmid || r.isbn || (r.doiOrLink && /doi\.org\//i.test(r.doiOrLink)))
    });
  }

  for (const s of RESEARCH_STUDIES_DATA) {
    const hasId = Boolean(s.doi || s.pmid);
    items.push({
      id: `study:${s.id}`,
      collection: 'research_study',
      title: isEn ? s.title.en : s.title.tr,
      organization: s.journalOrAuthority,
      year: String(s.year),
      verificationStatus: hasId ? 'bibliographic_verified' : 'pending_verification',
      publicationStatus: 'active',
      auditState: classifyStudyAuditState(s),
      hasExplicitIdentifier: hasId
    });
  }

  for (const cg of CLINICAL_GUIDELINES_DATA) {
    const hasCompleteDecisionMeta = Boolean(
      cg.evidenceCertainty && cg.recommendationStrength && cg.regionalDifferences
    );
    items.push({
      id: `alg:${cg.id}`,
      collection: 'clinical_guideline',
      title: cg.title,
      organization: cg.sourceReference,
      year: cg.lastUpdated,
      verificationStatus: hasCompleteDecisionMeta ? 'pending_full_text_review' : 'pending_verification',
      publicationStatus: 'active',
      auditState: 'needs_editorial_review',
      hasExplicitIdentifier: false
    });
  }

  const byAuditState: Record<AcademixAuditState, number> = {
    verified_primary_source: 0,
    verified_secondary_source: 0,
    source_listed_not_verified: 0,
    outdated_or_superseded: 0,
    inaccessible: 0,
    needs_editorial_review: 0
  };
  for (const it of items) {
    byAuditState[it.auditState] += 1;
  }

  return {
    totalRecords: items.length,
    unclassifiedCount,
    byAuditState,
    byCollection: {
      officialGuidelines: guidelines.length,
      academicReferences: refs.length,
      researchStudies: RESEARCH_STUDIES_DATA.length,
      clinicalGuidelines: CLINICAL_GUIDELINES_DATA.length
    },
    guidelinesDecisionCompleteness: {
      total: CLINICAL_GUIDELINES_DATA.length,
      withEvidenceCertainty: CLINICAL_GUIDELINES_DATA.filter((g) => Boolean(g.evidenceCertainty)).length,
      withRecommendationStrength: CLINICAL_GUIDELINES_DATA.filter((g) => Boolean(g.recommendationStrength)).length,
      withRegionalDifferences: CLINICAL_GUIDELINES_DATA.filter((g) => Boolean(g.regionalDifferences)).length
    },
    items
  };
}
