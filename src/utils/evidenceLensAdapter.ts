import { ACADEMIC_REFERENCES_DATA } from '../data/referencesData';
import { OFFICIAL_GUIDELINES_REGISTRY } from '../data/officialGuidelinesRegistry';
import { RESEARCH_STUDIES_DATA } from '../data/researchHubData';
import { ACADEMIC_REFERENCES_DATA_EN, OFFICIAL_GUIDELINES_REGISTRY_EN } from '../i18n/enOfficialRegistryAndRefs';
import type { VerifiedRegulatoryUpdate } from '../data/prescribingEvidenceAdapter';
import { extractVerifiedAcademicLinks } from './verifiedAcademicLinks';
import { formatDoiHref, formatPmidHref } from '../components/AcademicCitationBadge';
import type { AcademicReference, SourceVerificationStatus } from '../types';

export type EvidencePublicationType =
  | 'clinical_guideline'
  | 'systematic_review_meta'
  | 'rct'
  | 'observational'
  | 'textbook_consensus'
  | 'regulatory_source'
  | 'unclassified_reference';

export type EvidenceVerificationState =
  | 'bibliographic_verified'
  | 'pending_full_text_review'
  | 'pending_verification'
  | 'bibliographic_match_only';

export interface EvidenceLensItem {
  id: string;
  sourceTitle: string;
  rawCitation?: string;
  publicationType: EvidencePublicationType;
  organizationOrAuthors?: string;
  publicationYear?: string;
  doi?: string;
  pmid?: string;
  isbn?: string;
  officialUrl?: string;
  guidelineIdentifier?: string;
  /**
   * Populated ONLY when explicitly documented on the clinical guideline or study;
   * NEVER inferred automatically from publicationType.
   */
  evidenceClassification?: string;
  /**
   * Populated ONLY when explicitly documented on the clinical guideline or study;
   * NEVER inferred automatically from publicationType.
   */
  recommendationStrength?: string;
  verificationStatus: EvidenceVerificationState;
  verificationScopeNoteTr: string;
  verificationScopeNoteEn: string;
  constellationNodeId?: string;
}

export interface EvidenceLensInput {
  references?: string[];
  refIds?: string[];
  guidelineIds?: string[];
  studyIds?: string[];
  regulatoryUpdates?: VerifiedRegulatoryUpdate[];
  explicitEvidenceCertainty?: string;
  explicitRecommendationStrength?: string;
  explicitGuidelineIdLabel?: string;
  isEn?: boolean;
}

export const PUBLICATION_TYPE_LABELS: Record<
  EvidencePublicationType,
  { tr: string; en: string }
> = {
  clinical_guideline: { tr: 'Klinik Uygulama Kılavuzu', en: 'Clinical Practice Guideline' },
  systematic_review_meta: { tr: 'Sistematik Derleme / Meta-Analiz', en: 'Systematic Review / Meta-Analysis' },
  rct: { tr: 'Randomize Kontrollü Çalışma (RKÇ)', en: 'Randomized Controlled Trial (RCT)' },
  observational: { tr: 'Gözlemsel Çalışma', en: 'Observational Study' },
  textbook_consensus: { tr: 'Ders Kitabı / Uzlaşı Metni', en: 'Textbook / Expert Consensus' },
  regulatory_source: { tr: 'Düzenleyici / Farmakovijilans Kaynağı', en: 'Regulatory Source' },
  unclassified_reference: { tr: 'Belirtilmemiş Akademik Atıf', en: 'Unclassified Academic Citation' }
};

export const VERIFICATION_STATE_LABELS: Record<
  EvidenceVerificationState,
  { tr: string; en: string; detailTr: string; detailEn: string }
> = {
  bibliographic_verified: {
    tr: 'Bibliyografik Kayıt Doğrulandı (Klinik İnceleme Ayrı)',
    en: 'Bibliographic Record Verified (Clinical Review Separate)',
    detailTr: 'Yayın künyesi ve resmi yayıncı/DOI bağlantısı doğrulanmıştır; klinik kanıt gücü içerik düzeyinde ayrıca değerlendirilir.',
    detailEn: 'Bibliographic citation and official publisher/DOI link verified; clinical evidence certainty is appraised separately.'
  },
  pending_full_text_review: {
    tr: 'Bibliyografik Künyeli · Tam Metin İncelemesi Bekliyor',
    en: 'Cataloged Identifier · Pending Full-Text Review',
    detailTr: 'Resmi tanımlayıcı/künye kayıtlıdır; bölüm bazlı tam metin klinik incelemesi henüz tamamlanmamıştır.',
    detailEn: 'Official identifier/metadata cataloged; granular section-by-section clinical review is pending.'
  },
  bibliographic_match_only: {
    tr: 'Bibliyografik Eşleşme (Klinik Doğrulama Değildir)',
    en: 'Bibliographic Match Only (Not Clinical Verification)',
    detailTr: 'Kaynak metnindeki başlık veya tanımlayıcı eşleştirilmiştir; otomatik kanıt derecesi veya klinik onay üretilmez.',
    detailEn: 'Citation string matched bibliographically to an external reference; does not imply clinical evidence verification.'
  },
  pending_verification: {
    tr: 'Doğrulama Beklemede / Bağımsız Kontrol Gerekli',
    en: 'Pending Verification / Confirm Primary Source',
    detailTr: 'Bu kaynak için kalıcı DOI/PMID veya tam bibliyografik doğrulama tamamlanmamıştır.',
    detailEn: 'Persistent DOI/PMID or full bibliographic verification is not yet completed for this citation.'
  }
};

function mapRefType(ref: AcademicReference): EvidencePublicationType {
  if (ref.sourceType === 'regulatory_database' || ['fda_clozapine_2025', 'ema_mhra_valproate_2024', 'nih_lactmed', 'nih_livertox', 'crediblemeds_qt', 'bnf_prescribing'].includes(ref.id)) {
    return 'regulatory_source';
  }
  if (ref.sourceType === 'meta_analysis' || ref.category === 'Meta-Analiz') {
    return 'systematic_review_meta';
  }
  if (ref.sourceType === 'landmark_trial' || ref.category === 'Dönüm Noktası Klinik Çalışma (RCT)') {
    return 'rct';
  }
  if (ref.sourceType === 'textbook' || ref.sourceType === 'psychopharmacology' || ref.sourceType === 'psychology' || ref.sourceType === 'psychotherapy' || ref.sourceType === 'medical_science' || ref.category === 'Temel Kitap') {
    return 'textbook_consensus';
  }
  if (ref.sourceType === 'guideline' || ref.category === 'Kılavuz') {
    return 'clinical_guideline';
  }
  return 'textbook_consensus';
}

function inferPublicationTypeFromText(text: string): EvidencePublicationType {
  if (/\b(?:FDA|EMA|MHRA|TİTCK|TITCK|KÜB|SmPC|LactMed|LiverTox|CredibleMeds)\b/i.test(text)) {
    return 'regulatory_source';
  }
  if (/\b(?:Cochrane|Meta-Anal|Metaanaliz|Systematic Review|Sistematik Derleme)\b/i.test(text)) {
    return 'systematic_review_meta';
  }
  if (/\b(?:RCT|RKÇ|Randomized|Randomize|STAR\*D|CATIE|BALANCE)\b/i.test(text)) {
    return 'rct';
  }
  if (/\b(?:Cohort|Kohort|Observational|Gözlemsel|Case-Control|Registry|Vaka-Kontrol)\b/i.test(text)) {
    return 'observational';
  }
  if (/\b(?:NG\d+|CG\d+|CANMAT|NICE|APA Practice|WFSBP|VA\/DoD|ASAM|ACOG|AASM|BAP|EXTRIP|KDIGO|Guideline|Kılavuz|ICD-11)\b/i.test(text)) {
    return 'clinical_guideline';
  }
  if (/\b(?:DSM-5|Maudsley|Stahl|Kaplan|Sadock|Oxford Textbook|Kandel|Sims|Fish|Gabbard|Consensus|Uzlaşı|Textbook)\b/i.test(text)) {
    return 'textbook_consensus';
  }
  return 'unclassified_reference';
}

function mapSourceVerStatus(status?: SourceVerificationStatus, hasIdentifier?: boolean): EvidenceVerificationState {
  if (status === 'bibliographic_verified') return 'bibliographic_verified';
  if (status === 'pending_full_text_review') return 'pending_full_text_review';
  if (hasIdentifier) return 'pending_full_text_review';
  return 'pending_verification';
}

function extractGuidelineCode(text: string): string | undefined {
  const m = text.match(/\b(?:NICE\s+)?(?:NG|CG)\d{2,3}\b|\bCANMAT(?:\/ISBD)?(?:\s+\d{4})?\b|\bACOG\s+(?:CPG|Guideline)?\s*No\.\s*\d+\b|\bICD-11\b|\bDSM-5-TR\b/i);
  return m ? m[0].trim() : undefined;
}

function extractYear(text: string): string | undefined {
  const m = text.match(/\b(19\d{2}|20[0-2]\d)\b/);
  return m ? m[1] : undefined;
}

export function classifyStudyPublicationType(designText: string): EvidencePublicationType {
  if (!designText || !designText.trim()) return 'unclassified_reference';
  if (/meta[- ]?anal|systematic\s+review/i.test(designText)) {
    return 'systematic_review_meta';
  }
  if (/\bguideline\b|pharmacogenomics\s+guideline/i.test(designText)) {
    return 'clinical_guideline';
  }
  if (/\brct\b|randomized|double-blind|sham-controlled|placebo-controlled|effectiveness\s+trial/i.test(designText)) {
    return 'rct';
  }
  if (/\bcohort\b|\bobservational\b|\bregistry\b|\bcase-control\b/i.test(designText)) {
    return 'observational';
  }
  if (/\bregulatory\b|methodological\s+appraisal|ethics\s+guidance/i.test(designText)) {
    return 'regulatory_source';
  }
  if (/\bconsensus\b|\bsynthesis\b|\btextbook\b/i.test(designText)) {
    return 'textbook_consensus';
  }
  return 'unclassified_reference';
}

export function buildEvidenceLensItems(input: EvidenceLensInput): EvidenceLensItem[] {
  const isEn = Boolean(input.isEn);
  const refsSource = isEn ? ACADEMIC_REFERENCES_DATA_EN : ACADEMIC_REFERENCES_DATA;
  const guidelinesSource = isEn ? OFFICIAL_GUIDELINES_REGISTRY_EN : OFFICIAL_GUIDELINES_REGISTRY;
  const refById = new Map(refsSource.map((r) => [r.id, r]));
  const guidelineById = new Map(guidelinesSource.map((g) => [g.id, g]));
  const studyById = new Map(RESEARCH_STUDIES_DATA.map((s) => [s.id, s]));

  const items: EvidenceLensItem[] = [];
  const seenKeys = new Set<string>();

  const pushItem = (item: EvidenceLensItem) => {
    const key = `${item.sourceTitle.toLowerCase()}|${item.doi || ''}|${item.officialUrl || ''}`;
    if (seenKeys.has(key)) return;
    seenKeys.add(key);
    items.push(item);
  };

  // 1. Explicit official guideline IDs
  for (const gId of input.guidelineIds || []) {
    const g = guidelineById.get(gId);
    if (!g) continue;
    const verState = mapSourceVerStatus(g.verificationStatus, Boolean(g.doi || g.pmid));
    const stMeta = VERIFICATION_STATE_LABELS[verState];
    pushItem({
      id: `gl-${g.id}`,
      sourceTitle: g.guidelineName,
      publicationType: 'clinical_guideline',
      organizationOrAuthors: g.organizationAcronym,
      publicationYear: g.year,
      doi: g.doi,
      pmid: g.pmid,
      officialUrl: g.doi ? formatDoiHref(g.doi) : g.websiteUrl,
      guidelineIdentifier: g.editionOrVersion || extractGuidelineCode(g.guidelineName) || g.organizationAcronym,
      evidenceClassification: input.explicitEvidenceCertainty,
      recommendationStrength: input.explicitRecommendationStrength,
      verificationStatus: verState,
      verificationScopeNoteTr: stMeta.detailTr,
      verificationScopeNoteEn: stMeta.detailEn,
      constellationNodeId: `guideline:${g.id}`
    });
  }

  // 2. Explicit academic reference IDs
  for (const refId of input.refIds || []) {
    const ref = refById.get(refId);
    if (!ref) continue;
    const verState = mapSourceVerStatus(ref.verificationStatus, Boolean(ref.doi || ref.pmid || (ref.doiOrLink && /doi\.org\//i.test(ref.doiOrLink))));
    const stMeta = VERIFICATION_STATE_LABELS[verState];
    pushItem({
      id: `ref-${ref.id}`,
      sourceTitle: ref.title,
      publicationType: mapRefType(ref),
      organizationOrAuthors: ref.organization || ref.authors,
      publicationYear: String(ref.year),
      doi: ref.doi,
      pmid: ref.pmid,
      isbn: ref.isbn,
      officialUrl: ref.publisherUrl || ref.doiOrLink,
      guidelineIdentifier: extractGuidelineCode(ref.title),
      evidenceClassification: input.explicitEvidenceCertainty,
      recommendationStrength: input.explicitRecommendationStrength,
      verificationStatus: verState,
      verificationScopeNoteTr: stMeta.detailTr,
      verificationScopeNoteEn: stMeta.detailEn,
      constellationNodeId: `ref:${ref.id}`
    });
  }

  // 3. Explicit Research Hub studies
  for (const studyId of input.studyIds || []) {
    const s = studyById.get(studyId);
    if (!s) continue;
    const designText = `${s.publicationType?.en || ''} ${s.studyDesign?.en || ''} ${s.category || ''}`;
    const pubType = classifyStudyPublicationType(designText);
    const hasDoiOrPmid = Boolean(s.doi || s.pmid);
    // Identifier string alone never establishes verified bibliographic/clinical status.
    const verState: EvidenceVerificationState = hasDoiOrPmid
      ? 'pending_full_text_review'
      : 'pending_verification';
    const stMeta = VERIFICATION_STATE_LABELS[verState];
    pushItem({
      id: `study-${s.id}`,
      sourceTitle: isEn ? s.title.en : s.title.tr,
      publicationType: pubType,
      organizationOrAuthors: s.journalOrAuthority,
      publicationYear: String(s.year),
      doi: s.doi,
      pmid: s.pmid,
      officialUrl: s.doi ? formatDoiHref(s.doi) : s.pmid ? formatPmidHref(s.pmid) : s.officialUrl,
      evidenceClassification: input.explicitEvidenceCertainty,
      recommendationStrength: input.explicitRecommendationStrength,
      verificationStatus: verState,
      verificationScopeNoteTr: stMeta.detailTr,
      verificationScopeNoteEn: stMeta.detailEn,
      constellationNodeId: `reference:${s.id}`
    });
  }

  // 4. Regulatory authority updates
  for (const reg of input.regulatoryUpdates || []) {
    // URL string presence alone only yields bibliographic_match_only until primary catalog verification.
    const verState: EvidenceVerificationState = reg.source.url
      ? 'bibliographic_match_only'
      : 'pending_verification';
    const stMeta = VERIFICATION_STATE_LABELS[verState];
    pushItem({
      id: `reg-${reg.id}`,
      sourceTitle: reg.source.label,
      rawCitation: isEn ? reg.clinicalRelevance.en : reg.clinicalRelevance.tr,
      publicationType: 'regulatory_source',
      organizationOrAuthors: reg.authorities.join(' · '),
      publicationYear: extractYear(isEn ? reg.decisionDate.en : reg.decisionDate.tr),
      officialUrl: reg.source.url,
      guidelineIdentifier: reg.authorities.join(' / '),
      verificationStatus: verState,
      verificationScopeNoteTr: stMeta.detailTr,
      verificationScopeNoteEn: stMeta.detailEn
    });
  }

  // 5. Raw citation lines (resolved via hardened verifiedAcademicLinks.ts without fabricating certainty)
  (input.references || []).forEach((rawRef, idx) => {
    const trimmed = rawRef?.trim();
    if (!trimmed) return;

    const matchedLinks = extractVerifiedAcademicLinks([trimmed], isEn, 2);
    const primaryLink = matchedLinks.find((l) => l.sourceKind !== 'portal') || matchedLinks[0];
    const linkedRef = primaryLink?.refId ? refById.get(primaryLink.refId) : undefined;
    const linkedGuideline = primaryLink?.guidelineId ? guidelineById.get(primaryLink.guidelineId) : undefined;

    const doiMatch = trimmed.match(/\b(10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+)\b/);
    const pmidMatch = trimmed.match(/PMID[:\s]+(\d{6,9})/i);
    const explicitDoi = doiMatch ? doiMatch[1].replace(/[.,;)]+$/, '') : linkedRef?.doi || linkedGuideline?.doi;
    const explicitPmid = pmidMatch ? pmidMatch[1] : linkedRef?.pmid || linkedGuideline?.pmid;

    let verState: EvidenceVerificationState = 'pending_verification';
    if (linkedRef) {
      verState =
        linkedRef.verificationStatus === 'bibliographic_verified'
          ? 'bibliographic_match_only'
          : mapSourceVerStatus(linkedRef.verificationStatus, Boolean(explicitDoi || explicitPmid));
    } else if (linkedGuideline || primaryLink || explicitDoi || explicitPmid) {
      verState = 'bibliographic_match_only';
    }

    const stMeta = VERIFICATION_STATE_LABELS[verState];
    const pubType = linkedRef
      ? mapRefType(linkedRef)
      : linkedGuideline
      ? 'clinical_guideline'
      : inferPublicationTypeFromText(trimmed);

    pushItem({
      id: `raw-${idx}-${trimmed.slice(0, 24)}`,
      sourceTitle: linkedRef?.title || linkedGuideline?.guidelineName || trimmed,
      rawCitation: linkedRef || linkedGuideline ? trimmed : undefined,
      publicationType: pubType,
      organizationOrAuthors:
        linkedRef?.organization ||
        linkedRef?.authors ||
        linkedGuideline?.organizationAcronym,
      publicationYear:
        (linkedRef ? String(linkedRef.year) : linkedGuideline?.year) || extractYear(trimmed),
      doi: explicitDoi,
      pmid: explicitPmid,
      isbn: linkedRef?.isbn,
      officialUrl:
        primaryLink?.url ||
        (explicitDoi ? formatDoiHref(explicitDoi) : undefined) ||
        (explicitPmid ? formatPmidHref(explicitPmid) : undefined),
      guidelineIdentifier:
        input.explicitGuidelineIdLabel ||
        extractGuidelineCode(trimmed) ||
        linkedGuideline?.editionOrVersion,
      evidenceClassification: input.explicitEvidenceCertainty,
      recommendationStrength: input.explicitRecommendationStrength,
      verificationStatus: verState,
      verificationScopeNoteTr: stMeta.detailTr,
      verificationScopeNoteEn: stMeta.detailEn,
      constellationNodeId: linkedRef
        ? `reference:${linkedRef.id}`
        : linkedGuideline
        ? `guideline:${linkedGuideline.id}`
        : undefined
    });
  });

  return items;
}
