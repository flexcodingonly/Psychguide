import { ACADEMIC_REFERENCES_DATA } from '../data/referencesData';
import { OFFICIAL_GUIDELINES_REGISTRY } from '../data/officialGuidelinesRegistry';
import { formatDoiHref, formatPmidHref } from '../components/AcademicCitationBadge';

export type AcademicLinkSourceKind =
  | 'guideline'
  | 'textbook'
  | 'trial_review'
  | 'regulatory_portal'
  | 'portal';

export interface VerifiedExternalLink {
  label: string;
  url: string;
  kind?: 'doi' | 'pmid' | 'publisher';
  sourceKind?: AcademicLinkSourceKind;
  refId?: string;
  guidelineId?: string;
  /**
   * Explicitly marks link matching as bibliographic identifier / portal resolution only;
   * never implies clinical evidence verification or certainty grading.
   */
  bibliographicOnly?: boolean;
}

const REF_BY_ID = new Map(ACADEMIC_REFERENCES_DATA.map((r) => [r.id, r]));
const GUIDELINE_BY_ID = new Map(OFFICIAL_GUIDELINES_REGISTRY.map((g) => [g.id, g]));

function normalizeTitleKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/[’'`]/g, "'")
    .replace(/[^a-z0-9çğıöşü]+/gi, ' ')
    .trim();
}

const EXACT_REF_BY_NORMALIZED_TITLE = new Map<string, (typeof ACADEMIC_REFERENCES_DATA)[number]>();
for (const ref of ACADEMIC_REFERENCES_DATA) {
  const norm = normalizeTitleKey(ref.title);
  if (norm.length >= 12) {
    EXACT_REF_BY_NORMALIZED_TITLE.set(norm, ref);
  }
}

const EXACT_GUIDELINE_BY_NORMALIZED_NAME = new Map<
  string,
  (typeof OFFICIAL_GUIDELINES_REGISTRY)[number]
>();
for (const g of OFFICIAL_GUIDELINES_REGISTRY) {
  const norm = normalizeTitleKey(g.guidelineName);
  if (norm.length >= 12) {
    EXACT_GUIDELINE_BY_NORMALIZED_NAME.set(norm, g);
  }
}

interface KeywordSourceRule {
  pattern: RegExp;
  excludePattern?: RegExp;
  family?: string;
  orgPortalHost?: string;
  orgPortalHosts?: string[];
  refId?: string;
  guidelineId?: string;
  directUrl?: string;
  labelTr: string;
  labelEn: string;
  sourceKind: AcademicLinkSourceKind;
}

/**
 * Specific publication, textbook, trial, and numbered guideline rules.
 * Never maps bare organization names or bare publication years to a single disease guideline,
 * and prevents overlapping generic vs. specific textbook/guideline matches via exclusive families.
 */
const KEYWORD_SOURCE_RULES: KeywordSourceRule[] = [
  {
    pattern: /\bDSM-5-TR\b/i,
    family: 'dsm5',
    refId: 'dsm5tr',
    labelTr: 'APA DSM-5-TR (DOI)',
    labelEn: 'APA DSM-5-TR (DOI)',
    sourceKind: 'textbook'
  },
  {
    pattern: /\bICD-11\b/i,
    family: 'icd11',
    refId: 'who_icd11',
    labelTr: 'WHO ICD-11',
    labelEn: 'WHO ICD-11',
    sourceKind: 'guideline'
  },
  // Maudsley family: specific Deprescribing before general 14th Edition Prescribing Guidelines
  {
    pattern: /\bMaudsley\b.*\bDeprescribing\b|\bDeprescribing\b.*\bMaudsley\b/i,
    family: 'maudsley',
    refId: 'maudsley_deprescribing_2024',
    labelTr: 'Maudsley Deprescribing Guidelines (2024)',
    labelEn: 'Maudsley Deprescribing Guidelines (2024)',
    sourceKind: 'textbook'
  },
  {
    pattern: /\bMaudsley\b.*\b(?:Prescribing\s+Guidelines?|Reçeteleme\s+Kılavuzu)\b.*\b(?:14th|14\.|2021)\b/i,
    excludePattern: /\bDeprescribing\b|\b(?:10th|11th|12th|13th|15th)\b/i,
    family: 'maudsley',
    refId: 'maudsley',
    labelTr: 'Maudsley Prescribing Guidelines (14th Ed.)',
    labelEn: 'Maudsley Prescribing Guidelines (14th Ed.)',
    sourceKind: 'textbook'
  },
  // Stahl family: Prescriber's Guide (7th/8th) before Essential Psychopharmacology (5th)
  {
    pattern: /\bStahl(?:'s)?\b.*\bPrescriber(?:'s)?\s+Guide\b.*\b(?:7th|8th|7\.|8\.|2024)\b/i,
    excludePattern: /\b(?:1st|2nd|3rd|4th|5th|6th|9th)\b/i,
    family: 'stahl',
    refId: 'stahl_prescribers_guide',
    labelTr: "Stahl's Prescriber's Guide",
    labelEn: "Stahl's Prescriber's Guide",
    sourceKind: 'textbook'
  },
  {
    pattern: /\bStahl(?:'s)?\b.*\b(?:Essential\s+Psychopharmacology|Temel\s+Psikofarmakoloji)\b.*\b(?:5th|5\.|2021)\b/i,
    excludePattern: /\bPrescriber\b|\b(?:1st|2nd|3rd|4th|6th)\b/i,
    family: 'stahl',
    refId: 'stahl',
    labelTr: "Stahl's Essential Psychopharmacology (5th Ed.)",
    labelEn: "Stahl's Essential Psychopharmacology (5th Ed.)",
    sourceKind: 'textbook'
  },
  // Kaplan & Sadock family: Synopsis before Comprehensive Textbook
  {
    pattern: /\bKaplan\b.*\bSynopsis\b/i,
    family: 'kaplan',
    refId: 'kaplan_sadock_synopsis',
    labelTr: "Kaplan & Sadock's Synopsis of Psychiatry",
    labelEn: "Kaplan & Sadock's Synopsis of Psychiatry",
    sourceKind: 'textbook'
  },
  {
    pattern: /\bKaplan\b/i,
    excludePattern: /\bSynopsis\b/i,
    family: 'kaplan',
    refId: 'kaplan_sadock',
    labelTr: "Kaplan & Sadock's Comprehensive Textbook",
    labelEn: "Kaplan & Sadock's Comprehensive Textbook",
    sourceKind: 'textbook'
  },
  // Oxford family: Shorter Oxford before New Oxford Textbook
  {
    pattern: /\bShorter Oxford\b/i,
    family: 'oxford',
    refId: 'shorter_oxford_psychiatry',
    labelTr: 'Shorter Oxford Textbook of Psychiatry',
    labelEn: 'Shorter Oxford Textbook of Psychiatry',
    sourceKind: 'textbook'
  },
  {
    pattern: /\b(?:New )?Oxford Textbook of Psychiatry\b/i,
    excludePattern: /\bShorter Oxford\b/i,
    family: 'oxford',
    refId: 'oxford_psychiatry',
    labelTr: 'New Oxford Textbook of Psychiatry',
    labelEn: 'New Oxford Textbook of Psychiatry',
    sourceKind: 'textbook'
  },
  {
    pattern: /\bKandel\b|\bPrinciples of Neural Science\b/i,
    family: 'kandel',
    refId: 'kandel_neural_science',
    labelTr: 'Kandel Principles of Neural Science',
    labelEn: 'Kandel Principles of Neural Science',
    sourceKind: 'textbook'
  },
  {
    pattern: /\bSims'? Symptoms in the Mind\b/i,
    family: 'sims',
    refId: 'sims_symptoms',
    labelTr: "Sims' Symptoms in the Mind",
    labelEn: "Sims' Symptoms in the Mind",
    sourceKind: 'textbook'
  },
  {
    pattern: /\bFish'?s Clinical Psychopathology\b/i,
    family: 'fish',
    refId: 'fish_psychopathology',
    labelTr: "Fish's Clinical Psychopathology",
    labelEn: "Fish's Clinical Psychopathology",
    sourceKind: 'textbook'
  },
  {
    pattern: /\bGabbard\b/i,
    family: 'gabbard',
    refId: 'gabbard_psychodynamic',
    labelTr: "Gabbard's Psychodynamic Psychiatry",
    labelEn: "Gabbard's Psychodynamic Psychiatry",
    sourceKind: 'textbook'
  },
  // CANMAT family: Bipolar / Anxiety / Perimenopausal strictly separated from MDD; NEVER match year-only 2023/2024
  {
    pattern: /\b(?:CANMAT|ISBD)\b.*\bBipolar\b|\bCANMAT\/ISBD\b/i,
    family: 'canmat_disorder',
    orgPortalHosts: ['canmat.org', 'isbd.org'],
    refId: 'canmat_isbd_bipolar',
    labelTr: 'CANMAT/ISBD Bipolar Kılavuzu (DOI)',
    labelEn: 'CANMAT/ISBD Bipolar Guideline (DOI)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCANMAT\b.*\b(?:Anxiety|Anksiyete|Panic|Social Anxiety|OCD)\b/i,
    excludePattern: /\bBipolar\b/i,
    family: 'canmat_disorder',
    orgPortalHost: 'canmat.org',
    guidelineId: 'anx-canmat-2012',
    labelTr: 'CANMAT Anksiyete Kılavuzu',
    labelEn: 'CANMAT Anxiety Guideline',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCANMAT\b.*\b(?:Perimenopaus|Perimenopozal|Women'?s Health)\b/i,
    excludePattern: /\bBipolar\b/i,
    family: 'canmat_disorder',
    orgPortalHost: 'canmat.org',
    guidelineId: 'peri-canmat-2016',
    labelTr: 'CANMAT Perimenopozal Depresyon Kılavuzu',
    labelEn: 'CANMAT Perimenopausal Depression Guideline',
    sourceKind: 'guideline'
  },
  {
    pattern:
      /\bCANMAT\b.*\b(?:MDD|Major Depressive(?: Disorder)?|Maj[öo]r Depresif(?: Bozukluk)?|Unipolar Depress|Depression Guidelines?)\b/i,
    excludePattern: /\b(?:Bipolar|Manic|Hypoman|Anxiety|Anksiyete|Perimenopaus|Perimenopozal)\b/i,
    family: 'canmat_disorder',
    orgPortalHost: 'canmat.org',
    refId: 'canmat_mdd',
    labelTr: 'CANMAT MDD Kılavuzu (DOI)',
    labelEn: 'CANMAT MDD Guideline (DOI)',
    sourceKind: 'guideline'
  },
  // NICE numbered guidelines (strict disorder/code guardrails)
  {
    pattern: /\bNG222\b|\bNICE\b.*\bDepression in Adults\b/i,
    excludePattern: /\bBipolar\b/i,
    orgPortalHost: 'nice.org.uk',
    refId: 'nice_ng222',
    labelTr: 'NICE NG222 (Erişkin Depresyonu)',
    labelEn: 'NICE NG222 (Depression in Adults)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bNG225\b|\bNICE\b.*\bSelf-harm\b/i,
    orgPortalHost: 'nice.org.uk',
    refId: 'nice_ng225',
    labelTr: 'NICE NG225 (Kendine Zarar Verme)',
    labelEn: 'NICE NG225 (Self-harm)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCG185\b|\bNICE\b.*\bBipolar\b/i,
    orgPortalHost: 'nice.org.uk',
    guidelineId: 'bip-nice-2014',
    labelTr: 'NICE CG185 (Bipolar Bozukluk)',
    labelEn: 'NICE CG185 (Bipolar Disorder)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCG178\b/i,
    orgPortalHost: 'nice.org.uk',
    guidelineId: 'scz-nice-2014',
    labelTr: 'NICE CG178 (Psikoz ve Şizofreni)',
    labelEn: 'NICE CG178 (Psychosis & Schizophrenia)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCG113\b/i,
    orgPortalHost: 'nice.org.uk',
    guidelineId: 'anx-nice-gad-panic-2011',
    labelTr: 'NICE CG113 (YAB ve Panik Bozukluk)',
    labelEn: 'NICE CG113 (GAD & Panic Disorder)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCG159\b/i,
    orgPortalHost: 'nice.org.uk',
    guidelineId: 'anx-nice-social-2013',
    labelTr: 'NICE CG159 (Sosyal Anksiyete)',
    labelEn: 'NICE CG159 (Social Anxiety Disorder)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCG31\b/i,
    orgPortalHost: 'nice.org.uk',
    guidelineId: 'ocd-nice-2005',
    labelTr: 'NICE CG31 (OKB ve BDB)',
    labelEn: 'NICE CG31 (OCD & BDD)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bNG116\b/i,
    orgPortalHost: 'nice.org.uk',
    guidelineId: 'ptsd-nice-2018',
    labelTr: 'NICE NG116 (TSSB)',
    labelEn: 'NICE NG116 (PTSD)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCG115\b/i,
    orgPortalHost: 'nice.org.uk',
    guidelineId: 'aud-nice-2011',
    labelTr: 'NICE CG115 (Alkol Kullanım Bozukluğu)',
    labelEn: 'NICE CG115 (Alcohol-Use Disorders)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bBAP\b.*\b(?:Catatonia|Katatoni)\b/i,
    orgPortalHost: 'bap.org.uk',
    refId: 'bap_catatonia_2023',
    labelTr: 'BAP Katatoni Uzlaşı Kılavuzu (2023)',
    labelEn: 'BAP Catatonia Consensus (2023)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bVA\/DoD\b.*\b(?:PTSD|TSSB|Posttraumatic)\b/i,
    orgPortalHost: 'healthquality.va.gov',
    refId: 'va_dod_ptsd_2023',
    labelTr: 'VA/DoD TSSB Kılavuzu (2023)',
    labelEn: 'VA/DoD PTSD Guideline (2023)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bASAM\b.*\b(?:BZD|Benzodiazepin|Tapering|Azalt)\b/i,
    orgPortalHost: 'asam.org',
    refId: 'asam_bzd_tapering',
    labelTr: 'ASAM Benzodiazepin Azaltma Kılavuzu',
    labelEn: 'ASAM Benzodiazepine Tapering Guideline',
    sourceKind: 'guideline'
  },
  {
    pattern: /\b(?:ASAM|BCCSU)\b.*\b(?:OUD|Opioid)\b/i,
    orgPortalHost: 'asam.org',
    guidelineId: 'oud-bccsu-asam-2020',
    labelTr: 'ASAM / BCCSU Opioid Kullanım Bozukluğu',
    labelEn: 'ASAM / BCCSU OUD Guideline',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bACOG\b.*\b(?:PMDD|Premenstrual|Premenstrüel)\b/i,
    refId: 'acog_pmdd_2023',
    labelTr: 'ACOG PMDB Kılavuzu (DOI)',
    labelEn: 'ACOG PMDD Guideline (DOI)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bACOG\b.*\b(?:Perinatal|Pregnancy|Gebelik|Postpartum)\b/i,
    refId: 'acog_perinatal_2023',
    labelTr: 'ACOG Perinatal Ruh Sağlığı Kılavuzu',
    labelEn: 'ACOG Perinatal Mental Health Guideline',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bAASM\b.*\b(?:RLS|Restless|Huzursuz Bacak)\b/i,
    refId: 'aasm_rls_2025',
    labelTr: 'AASM Huzursuz Bacak Kılavuzu (DOI)',
    labelEn: 'AASM RLS Guideline (DOI)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bEXTRIP\b.*\b(?:Lithium|Lityum)\b|\b(?:Lithium|Lityum)\b.*\bEXTRIP\b/i,
    orgPortalHost: 'extrip-workgroup.org',
    refId: 'extrip_lithium',
    labelTr: 'EXTRIP Lityum Uzlaşı Kılavuzu',
    labelEn: 'EXTRIP Lithium Workgroup',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bSTAR\*D\b/i,
    refId: 'stard_trial',
    labelTr: 'STAR*D Çalışması (DOI)',
    labelEn: 'STAR*D Trial (DOI)',
    sourceKind: 'trial_review'
  },
  {
    pattern: /\bCATIE\b/i,
    refId: 'catie_trial',
    labelTr: 'CATIE Çalışması (DOI)',
    labelEn: 'CATIE Trial (DOI)',
    sourceKind: 'trial_review'
  },
  {
    pattern: /\bBALANCE\b/i,
    refId: 'balance_trial',
    labelTr: 'BALANCE Çalışması (DOI)',
    labelEn: 'BALANCE Trial (DOI)',
    sourceKind: 'trial_review'
  },
  {
    pattern: /\bAGNP\b.*\b(?:TDM|Consensus|Terapötik)\b/i,
    refId: 'agnp_tdm_consensus',
    labelTr: 'AGNP TDM Uzlaşı Kılavuzu (DOI)',
    labelEn: 'AGNP TDM Consensus (DOI)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bKDIGO\b.*\bCKD\b/i,
    guidelineId: 'cl-kdigo-ckd-2024',
    labelTr: 'KDIGO KBH Kılavuzu',
    labelEn: 'KDIGO CKD Guideline',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bLactMed\b/i,
    refId: 'nih_lactmed',
    labelTr: 'NIH LactMed Veritabanı',
    labelEn: 'NIH LactMed Database',
    sourceKind: 'regulatory_portal'
  },
  {
    pattern: /\bLiverTox\b/i,
    refId: 'nih_livertox',
    labelTr: 'NIH LiverTox Veritabanı',
    labelEn: 'NIH LiverTox Database',
    sourceKind: 'regulatory_portal'
  },
  {
    pattern: /\bCredibleMeds\b/i,
    refId: 'crediblemeds_qt',
    labelTr: 'CredibleMeds QT Kaydı',
    labelEn: 'CredibleMeds QT Portal',
    sourceKind: 'regulatory_portal'
  },
  {
    pattern: /\bCPIC\b/i,
    refId: 'cpic_guidelines',
    labelTr: 'CPIC Farmakogenomik Kılavuzları',
    labelEn: 'CPIC Guidelines',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bFDA\b.*\bClozapine\b.*\b(?:REMS|2025)\b/i,
    orgPortalHost: 'fda.gov',
    refId: 'fda_clozapine_2025',
    labelTr: 'FDA Klozapin Güvenlik Güncellemesi (2025)',
    labelEn: 'FDA Clozapine Safety Update (2025)',
    sourceKind: 'regulatory_portal'
  },
  {
    pattern: /\bEMA\b.*\bValproate\b/i,
    orgPortalHost: 'ema.europa.eu',
    refId: 'ema_mhra_valproate_2024',
    labelTr: 'EMA Valproat Güvenlik Değerlendirmesi',
    labelEn: 'EMA Valproate Referral',
    sourceKind: 'regulatory_portal'
  },
  {
    pattern: /\bCD003277\b/i,
    directUrl: 'https://www.cochrane.org/evidence/CD003277_are-anti-seizure-medications-effective-and-safe-treatments-lennox-gastaut-syndrome',
    labelTr: 'Cochrane CD003277',
    labelEn: 'Cochrane CD003277',
    sourceKind: 'trial_review'
  }
];

interface PortalFallbackRule {
  pattern: RegExp;
  url: string;
  hostKey: string;
  labelTr: string;
  labelEn: string;
  sourceKind: 'portal' | 'regulatory_portal';
}

/**
 * Official institutional portals used ONLY as explicitly labeled portal links
 * when a citation names the organization/regulator without a specific code, title, or DOI.
 */
const PORTAL_FALLBACK_RULES: PortalFallbackRule[] = [
  {
    pattern: /\bTPD\b|Türkiye Psikiyatri Derneği/i,
    url: 'https://www.psikiyatri.org.tr',
    hostKey: 'psikiyatri.org.tr',
    labelTr: 'TPD Resmî Portalı',
    labelEn: 'TPD Official Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bNICE\b/i,
    url: 'https://www.nice.org.uk/guidance',
    hostKey: 'nice.org.uk',
    labelTr: 'NICE Kılavuz Portalı',
    labelEn: 'NICE Guidance Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bCANMAT\b/i,
    url: 'https://www.canmat.org/guidelines/',
    hostKey: 'canmat.org',
    labelTr: 'CANMAT Kılavuz Portalı',
    labelEn: 'CANMAT Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bISBD\b/i,
    url: 'https://www.isbd.org',
    hostKey: 'isbd.org',
    labelTr: 'ISBD Resmî Portalı',
    labelEn: 'ISBD Official Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bAPA\b.*\b(?:Guideline|Practice|Kılavuz|American Psychiatric Association)\b/i,
    url: 'https://psychiatryonline.org/guidelines',
    hostKey: 'psychiatryonline.org',
    labelTr: 'APA Kılavuz Portalı',
    labelEn: 'APA Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bWFSBP\b/i,
    url: 'https://www.wfsbp.org/educational-activities/wfsbp-treatment-guidelines/',
    hostKey: 'wfsbp.org',
    labelTr: 'WFSBP Kılavuz Portalı',
    labelEn: 'WFSBP Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bVA\/DoD\b/i,
    url: 'https://www.healthquality.va.gov/',
    hostKey: 'healthquality.va.gov',
    labelTr: 'VA/DoD Kılavuz Portalı',
    labelEn: 'VA/DoD Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bASAM\b/i,
    url: 'https://www.asam.org/quality-care/clinical-guidelines',
    hostKey: 'asam.org',
    labelTr: 'ASAM Kılavuz Portalı',
    labelEn: 'ASAM Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bBAP\b|British Association for Psychopharmacology/i,
    url: 'https://www.bap.org.uk/guidelines',
    hostKey: 'bap.org.uk',
    labelTr: 'BAP Kılavuz Portalı',
    labelEn: 'BAP Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bRANZCP\b/i,
    url: 'https://www.ranzcp.org/clinical-guidelines-publications/clinical-guidelines-list',
    hostKey: 'ranzcp.org',
    labelTr: 'RANZCP Kılavuz Portalı',
    labelEn: 'RANZCP Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bFDA\b/i,
    url: 'https://www.fda.gov/drugs',
    hostKey: 'fda.gov',
    labelTr: 'FDA Drugs@FDA Portalı',
    labelEn: 'FDA Drugs@FDA Portal',
    sourceKind: 'regulatory_portal'
  },
  {
    pattern: /\bEMA\b/i,
    url: 'https://www.ema.europa.eu/en/medicines',
    hostKey: 'ema.europa.eu',
    labelTr: 'EMA İlaç / KÜB Portalı',
    labelEn: 'EMA Medicines / SmPC Portal',
    sourceKind: 'regulatory_portal'
  },
  {
    pattern: /\bTİTCK\b|\bTITCK\b|\bKÜB\b/i,
    url: 'https://www.titck.gov.tr',
    hostKey: 'titck.gov.tr',
    labelTr: 'TİTCK KÜB/KT Portalı',
    labelEn: 'TITCK Regulatory Portal',
    sourceKind: 'regulatory_portal'
  },
  {
    pattern: /\bEXTRIP\b/i,
    url: 'https://www.extrip-workgroup.org',
    hostKey: 'extrip-workgroup.org',
    labelTr: 'EXTRIP Çalışma Grubu Portalı',
    labelEn: 'EXTRIP Workgroup Portal',
    sourceKind: 'portal'
  }
];

function inferRefSourceKind(category?: string, id?: string): AcademicLinkSourceKind {
  if (id === 'nih_lactmed' || id === 'nih_livertox' || id === 'crediblemeds_qt' || id === 'fda_clozapine_2025' || id === 'ema_mhra_valproate_2024') {
    return 'regulatory_portal';
  }
  if (category === 'Temel Kitap') return 'textbook';
  if (category === 'Meta-Analiz' || category === 'Dönüm Noktası Klinik Çalışma (RCT)') return 'trial_review';
  return 'guideline';
}

export function extractVerifiedAcademicLinks(
  references: string[] = [],
  isEn = false,
  maxLinks = 5
): VerifiedExternalLink[] {
  const seenUrls = new Set<string>();
  const specificResults: VerifiedExternalLink[] = [];
  const portalResults: VerifiedExternalLink[] = [];

  const pushSpecific = (link: VerifiedExternalLink) => {
    if (!link.url || seenUrls.has(link.url) || specificResults.length >= maxLinks) return;
    seenUrls.add(link.url);
    specificResults.push({ ...link, bibliographicOnly: true });
  };

  const pushPortal = (link: VerifiedExternalLink) => {
    if (!link.url || seenUrls.has(link.url)) return;
    seenUrls.add(link.url);
    portalResults.push({ ...link, bibliographicOnly: true });
  };

  for (const rawRef of references) {
    if (!rawRef) continue;
    const matchedOrgsOnLine = new Set<string>();
    const matchedFamiliesOnLine = new Set<string>();

    // 1. Prioritize explicit DOI identifiers already present in citation text
    const doiMatches = rawRef.match(/\b10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+/g);
    if (doiMatches) {
      for (const rawDoi of doiMatches) {
        const cleanDoi = rawDoi.replace(/[.,;)]+$/, '');
        pushSpecific({
          label: `DOI: ${cleanDoi}`,
          url: formatDoiHref(cleanDoi),
          kind: 'doi',
          sourceKind: 'guideline'
        });
      }
    }

    // 2. Prioritize explicit PMID identifiers already present in citation text
    const pmidMatches = rawRef.match(/PMID[:\s]+(\d{6,9})/gi);
    if (pmidMatches) {
      for (const m of pmidMatches) {
        const digits = m.replace(/[^0-9]/g, '');
        if (digits) {
          pushSpecific({
            label: `PMID: ${digits}`,
            url: formatPmidHref(digits),
            kind: 'pmid',
            sourceKind: 'trial_review'
          });
        }
      }
    }

    // 3. Exact publication title matching against repository references and official guideline names
    const normalizedLine = normalizeTitleKey(rawRef);
    let exactMatchedOnLine = false;
    if (normalizedLine.length >= 16) {
      const exactRef = EXACT_REF_BY_NORMALIZED_TITLE.get(normalizedLine);
      if (exactRef) {
        const url = (exactRef.publisherUrl || exactRef.doiOrLink || '').trim();
        if (url && /^https?:\/\//i.test(url)) {
          exactMatchedOnLine = true;
          pushSpecific({
            label: exactRef.title,
            url,
            kind: url.includes('doi.org/') ? 'doi' : 'publisher',
            sourceKind: inferRefSourceKind(exactRef.category, exactRef.id),
            refId: exactRef.id
          });
        }
      }

      const exactGuideline = EXACT_GUIDELINE_BY_NORMALIZED_NAME.get(normalizedLine);
      if (exactGuideline) {
        const url = exactGuideline.doi
          ? formatDoiHref(exactGuideline.doi)
          : exactGuideline.websiteUrl?.trim();
        if (url && /^https?:\/\//i.test(url)) {
          exactMatchedOnLine = true;
          pushSpecific({
            label: exactGuideline.guidelineName,
            url,
            kind: exactGuideline.doi ? 'doi' : 'publisher',
            sourceKind: 'guideline',
            guidelineId: exactGuideline.id
          });
        }
      }
    }

    // 4. Match specific validated publication / numbered guideline rules (ordered specific -> general, family-guarded)
    if (!exactMatchedOnLine) {
      for (const rule of KEYWORD_SOURCE_RULES) {
        if (rule.family && matchedFamiliesOnLine.has(rule.family)) continue;
        if (!rule.pattern.test(rawRef)) continue;
        if (rule.excludePattern && rule.excludePattern.test(rawRef)) continue;

        let url: string | undefined = rule.directUrl;
        if (!url && rule.refId) {
          const refRecord = REF_BY_ID.get(rule.refId);
          url = (refRecord?.publisherUrl || refRecord?.doiOrLink)?.trim();
        } else if (!url && rule.guidelineId) {
          const g = GUIDELINE_BY_ID.get(rule.guidelineId);
          url = g?.doi ? formatDoiHref(g.doi) : g?.websiteUrl?.trim();
        }

        if (url && /^https?:\/\//i.test(url)) {
          if (rule.family) matchedFamiliesOnLine.add(rule.family);
          if (rule.orgPortalHost) matchedOrgsOnLine.add(rule.orgPortalHost);
          if (rule.orgPortalHosts) {
            for (const h of rule.orgPortalHosts) matchedOrgsOnLine.add(h);
          }
          pushSpecific({
            label: isEn ? rule.labelEn : rule.labelTr,
            url,
            kind: url.includes('doi.org/') ? 'doi' : 'publisher',
            sourceKind: rule.sourceKind,
            refId: rule.refId,
            guidelineId: rule.guidelineId
          });
        }
      }
    }

    // 5. Institutional portals ONLY when citation names an organization without a specific resolved publication for that org
    for (const portal of PORTAL_FALLBACK_RULES) {
      if (matchedOrgsOnLine.has(portal.hostKey)) continue;
      if (!portal.pattern.test(rawRef)) continue;
      pushPortal({
        label: isEn ? portal.labelEn : portal.labelTr,
        url: portal.url,
        kind: 'publisher',
        sourceKind: portal.sourceKind
      });
    }
  }

  const combined = [...specificResults];
  for (const p of portalResults) {
    if (combined.length >= maxLinks) break;
    combined.push(p);
  }
  return combined.slice(0, maxLinks);
}
