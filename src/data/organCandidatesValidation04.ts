import { MEDICATIONS_DATA } from './medicationsData';
import { ENGLISH_GENERIC_MED_NAMES } from '../i18n/enContentMap';
import { candidateEvidence } from './organCandidates01b';

export type CandidateDisposition =
  | 'accepted_as_source_supported_candidate'
  | 'needs_review'
  | 'conflicts_with_existing'
  | 'source_unavailable'
  | 'duplicate'
  | 'rejected';

export interface BilingualCandidateText {
  tr: string;
  en: string;
}

export interface CandidateValidationRow {
  profileId: string;
  medicationId: string;
  genericNameTr: string;
  genericNameEn: string;
  organ: 'renal' | 'hepatic' | 'cardiac';
  formulation: string;
  sourceId: string;
  sourceTitle: string;
  sourceUrl: string;
  section: string;
  jurisdiction: 'US';
  publisher: 'DailyMed';
  sourceType: 'regulatory_label';
  disposition: CandidateDisposition;
  editorialReviewStatus: 'pending_physician_review';
  verificationStatus: 'source_supported_candidate';
  autoDosing: false;
  overlapsExistingCuratedOrgan: boolean;
  unitPrecision: 'CrCl_mL_min' | 'eGFR_mL_min_173m2' | 'GFR_mL_min' | 'urinary_CrCl' | 'Child_Pugh' | 'ECG_QTc_BP' | 'not_threshold_based';
  trLabelEquivalenceNote: BilingualCandidateText;
  structuredSummary: {
    mainConsideration: BilingualCandidateText;
    doseAdjustmentOrRestriction: BilingualCandidateText;
    monitoringAndPrecautions: BilingualCandidateText;
    sourceAndJurisdiction: BilingualCandidateText;
    reviewState: BilingualCandidateText;
  };
}

// Formulations and TR/EMA regulatory separation notes derived conservatively
// without inferring TR KÜB approval or extrapolating oral <-> LAI <-> combination <-> spray.
const US_ONLY_OR_DISTINCT_AVAILABILITY_IDS = new Set<string>([
  'dextromethorphan_bupropion',
  'gepirone',
  'lemborexant',
  'lumateperone',
  'olanzapine_samidorphan',
  'pimavanserin',
  'suvorexant',
  'valbenazine'
]);

const EMA_LIMITED_TR_CHECK_IDS = new Set<string>([
  'daridorexant',
  'esketamine',
  'pitolisant',
  'solriamfetol',
  'zuranolone'
]);

function inferUnitPrecision(
  organ: 'renal' | 'hepatic' | 'cardiac',
  enText: string
): CandidateValidationRow['unitPrecision'] {
  if (organ === 'hepatic') {
    return /Child-Pugh/i.test(enText) ? 'Child_Pugh' : 'not_threshold_based';
  }
  if (organ === 'cardiac') {
    return /QTc|QT|PR |blood pressure|heart rate|AV block|syncope/i.test(enText)
      ? 'ECG_QTc_BP'
      : 'not_threshold_based';
  }
  if (/urinary creatinine clearance/i.test(enText)) return 'urinary_CrCl';
  if (/mL\/min\/1\.73\s*m|eGFR/i.test(enText)) return 'eGFR_mL_min_173m2';
  if (/Cockcroft|CrCl|creatinine clearance/i.test(enText)) return 'CrCl_mL_min';
  if (/\bGFR\b/i.test(enText)) return 'GFR_mL_min';
  return 'not_threshold_based';
}

function buildTrSeparationNote(medicationId: string, formulation: string): BilingualCandidateText {
  if (US_ONLY_OR_DISTINCT_AVAILABILITY_IDS.has(medicationId)) {
    return {
      tr: `Kaynak yalnızca ABD DailyMed (${formulation}) ürün bilgisidir. Türkiye TİTCK KÜB/EMA ruhsatı veya erişim durumu ayrıca doğrulanmalıdır.`,
      en: `Source reflects US DailyMed labeling (${formulation}) only. TİTCK/TR SmPC and EMA approval or formulary status require independent verification.`
    };
  }
  if (EMA_LIMITED_TR_CHECK_IDS.has(medicationId)) {
    return {
      tr: `Kaynak ABD DailyMed (${formulation}) etiketidir. EMA/Birleşik Krallık veya Türkiye TİTCK KÜB koşulları ve endikasyon sınırları farklılık gösterebilir.`,
      en: `Source reflects US DailyMed labeling (${formulation}). EMA, MHRA, and Turkish TİTCK SmPC conditions or indication scopes may differ.`
    };
  }
  return {
    tr: `Kaynak ABD DailyMed (${formulation}) ürün bilgisidir; Türkiye TİTCK KÜB ve diğer farmasötik formlar (örn. uzun etkili enjeksiyon/XR) ile doğrudan eşdeğer sayılmamalıdır.`,
    en: `Source reflects US DailyMed labeling (${formulation}) only; compare against local TİTCK SmPC and do not transfer across distinct formulations (e.g., LAI or XR).`
  };
}

function buildStructuredSummary(
  organ: 'renal' | 'hepatic' | 'cardiac',
  formulation: string,
  section: string,
  sourceTitle: string,
  fields: Record<string, { tr: string; en: string }>,
  trNote: BilingualCandidateText
): CandidateValidationRow['structuredSummary'] {
  const orderedValues = Object.values(fields);
  const firstField = orderedValues[0];
  const secondField = orderedValues[1];

  const mainConsideration: BilingualCandidateText = firstField
    ? firstField
    : {
        tr: `${formulation} formu için ABD DailyMed bölüm ${section} kaydı listelenmiştir.`,
        en: `US DailyMed section ${section} entry listed for ${formulation}.`
      };

  const doseAdjustmentOrRestriction: BilingualCandidateText = fields.renalDoseConsiderations
    ? fields.renalDoseConsiderations
    : fields.hepaticDoseRestrictions
    ? fields.hepaticDoseRestrictions
    : fields.qtcProlongation || fields.prQrsConductionEffects
    ? (fields.qtcProlongation || fields.prQrsConductionEffects)!
    : firstField || {
        tr: 'Bu bölümde otomatik doz kuralı çıkarımı yapılmaz; yalnızca etiket özeti gösterilir.',
        en: 'No automated dosing rule inferred; labeled summary shown only.'
      };

  const monitoringPartsTr: string[] = [];
  const monitoringPartsEn: string[] = [];
  if (fields.crclEgfrRequirements) {
    monitoringPartsTr.push(fields.crclEgfrRequirements.tr);
    monitoringPartsEn.push(fields.crclEgfrRequirements.en);
  }
  if (fields.dialysisConsiderations) {
    monitoringPartsTr.push(fields.dialysisConsiderations.tr);
    monitoringPartsEn.push(fields.dialysisConsiderations.en);
  }
  if (fields.tdpRisk) {
    monitoringPartsTr.push(fields.tdpRisk.tr);
    monitoringPartsEn.push(fields.tdpRisk.en);
  }
  if (secondField && secondField !== doseAdjustmentOrRestriction) {
    monitoringPartsTr.push(secondField.tr);
    monitoringPartsEn.push(secondField.en);
  }
  if (fields.scopeAndPrecautions && !monitoringPartsTr.includes(fields.scopeAndPrecautions.tr)) {
    monitoringPartsTr.push(fields.scopeAndPrecautions.tr);
    monitoringPartsEn.push(fields.scopeAndPrecautions.en);
  }
  monitoringPartsTr.push(trNote.tr);
  monitoringPartsEn.push(trNote.en);

  return {
    mainConsideration,
    doseAdjustmentOrRestriction,
    monitoringAndPrecautions: {
      tr: monitoringPartsTr.join(' '),
      en: monitoringPartsEn.join(' ')
    },
    sourceAndJurisdiction: {
      tr: `ABD (US) · DailyMed · ${sourceTitle} · Bölüm ${section} (${formulation})`,
      en: `US · DailyMed · ${sourceTitle} · Section ${section} (${formulation})`
    },
    reviewState: {
      tr: 'Kaynak destekli aday · Hekim incelemesi bekliyor · Otomatik doz hesaplama kapalı · Tam ruhsat/KÜB doğrulaması değildir',
      en: 'Source-supported candidate · Pending physician review · Automated dosing disabled · Not full SmPC/clinical sign-off'
    }
  };
}

export function buildCandidateValidationTable04(
  existingPairCheck?: (medicationId: string, organ: 'renal' | 'hepatic' | 'cardiac') => boolean
): CandidateValidationRow[] {
  const medById = new Map(MEDICATIONS_DATA.map((m) => [m.id, m]));
  const seenPairs = new Set<string>();

  return candidateEvidence.profiles.map((p) => {
    const organ = p.organ as 'renal' | 'hepatic' | 'cardiac';
    const med = medById.get(p.medicationId);
    const src = candidateEvidence.sources[p.sourceId];
    const pairKey = `${p.medicationId}.${organ}`;
    const isDuplicate = seenPairs.has(pairKey);
    seenPairs.add(pairKey);

    const overlapsExisting = existingPairCheck ? existingPairCheck(p.medicationId, organ) : false;

    let validUrl = false;
    try {
      if (src?.url) {
        const host = new URL(src.url).hostname;
        validUrl = host === 'dailymed.nlm.nih.gov' || host === 'www.dailymed.nlm.nih.gov';
      }
    } catch {
      validUrl = false;
    }

    const allFieldsBilingual =
      Object.keys(p.fields).length > 0 &&
      Object.values(p.fields).every((f) => Boolean(f?.tr?.trim()) && Boolean(f?.en?.trim()));

    let disposition: CandidateDisposition = 'accepted_as_source_supported_candidate';
    if (!med) disposition = 'rejected';
    else if (isDuplicate) disposition = 'duplicate';
    else if (!src || !validUrl || !p.section?.trim()) disposition = 'source_unavailable';
    else if (overlapsExisting) disposition = 'conflicts_with_existing';
    else if (!allFieldsBilingual || p.autoDosing !== false) disposition = 'needs_review';

    const enCombined = Object.values(p.fields)
      .map((f) => f.en)
      .join(' ');
    const unitPrecision = inferUnitPrecision(organ, enCombined);
    const trLabelEquivalenceNote = buildTrSeparationNote(p.medicationId, p.formulation);
    const structuredSummary = buildStructuredSummary(
      organ,
      p.formulation,
      p.section,
      src?.title || p.sourceId,
      p.fields,
      trLabelEquivalenceNote
    );

    return {
      profileId: p.profileId,
      medicationId: p.medicationId,
      genericNameTr: med?.genericName || p.medicationId,
      genericNameEn: ENGLISH_GENERIC_MED_NAMES[p.medicationId] || med?.genericName || p.medicationId,
      organ,
      formulation: p.formulation,
      sourceId: p.sourceId,
      sourceTitle: src?.title || p.sourceId,
      sourceUrl: src?.url || '',
      section: p.section,
      jurisdiction: 'US',
      publisher: 'DailyMed',
      sourceType: 'regulatory_label',
      disposition,
      editorialReviewStatus: 'pending_physician_review',
      verificationStatus: 'source_supported_candidate',
      autoDosing: false,
      overlapsExistingCuratedOrgan: overlapsExisting,
      unitPrecision,
      trLabelEquivalenceNote,
      structuredSummary
    };
  });
}

export interface CandidateValidationSummary04 {
  totalCandidates: number;
  uniqueMedications: number;
  byDisposition: Record<CandidateDisposition, number>;
  byOrgan: Record<'renal' | 'hepatic' | 'cardiac', number>;
}
