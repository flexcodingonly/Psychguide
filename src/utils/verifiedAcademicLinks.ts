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
}

const REF_BY_ID = new Map(ACADEMIC_REFERENCES_DATA.map((r) => [r.id, r]));
const GUIDELINE_BY_ID = new Map(OFFICIAL_GUIDELINES_REGISTRY.map((g) => [g.id, g]));

interface KeywordSourceRule {
  pattern: RegExp;
  refId?: string;
  guidelineId?: string;
  labelTr: string;
  labelEn: string;
  sourceKind: AcademicLinkSourceKind;
}

/**
 * Specific publication, textbook, trial, and numbered guideline rules.
 * Never maps bare organization names to a single disease guideline.
 */
const KEYWORD_SOURCE_RULES: KeywordSourceRule[] = [
  {
    pattern: /\bDSM-5(?:-TR)?\b/i,
    refId: 'dsm5tr',
    labelTr: 'APA DSM-5-TR (DOI)',
    labelEn: 'APA DSM-5-TR (DOI)',
    sourceKind: 'textbook'
  },
  {
    pattern: /\bICD-11\b/i,
    refId: 'who_icd11',
    labelTr: 'WHO ICD-11',
    labelEn: 'WHO ICD-11',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bMaudsley\b.*\bDeprescribing\b/i,
    refId: 'maudsley_deprescribing_2024',
    labelTr: 'Maudsley Deprescribing Guidelines',
    labelEn: 'Maudsley Deprescribing Guidelines',
    sourceKind: 'textbook'
  },
  {
    pattern: /\bMaudsley\b/i,
    refId: 'maudsley',
    labelTr: 'Maudsley Prescribing Guidelines',
    labelEn: 'Maudsley Prescribing Guidelines',
    sourceKind: 'textbook'
  },
  {
    pattern: /\bStahl\b.*\bPrescriber/i,
    refId: 'stahl_prescribers_guide',
    labelTr: "Stahl's Prescriber's Guide",
    labelEn: "Stahl's Prescriber's Guide",
    sourceKind: 'textbook'
  },
  {
    pattern: /\bStahl\b/i,
    refId: 'stahl',
    labelTr: "Stahl's Essential Psychopharmacology",
    labelEn: "Stahl's Essential Psychopharmacology",
    sourceKind: 'textbook'
  },
  {
    pattern: /\bKaplan\b.*\bSynopsis\b/i,
    refId: 'kaplan_sadock_synopsis',
    labelTr: 'Kaplan & Sadock Synopsis',
    labelEn: 'Kaplan & Sadock Synopsis',
    sourceKind: 'textbook'
  },
  {
    pattern: /\bKaplan\b/i,
    refId: 'kaplan_sadock',
    labelTr: 'Kaplan & Sadock Comprehensive Textbook',
    labelEn: 'Kaplan & Sadock Comprehensive Textbook',
    sourceKind: 'textbook'
  },
  {
    pattern: /\bShorter Oxford\b/i,
    refId: 'shorter_oxford_psychiatry',
    labelTr: 'Shorter Oxford Textbook of Psychiatry',
    labelEn: 'Shorter Oxford Textbook of Psychiatry',
    sourceKind: 'textbook'
  },
  {
    pattern: /\b(?:New )?Oxford Textbook of Psychiatry\b/i,
    refId: 'oxford_psychiatry',
    labelTr: 'New Oxford Textbook of Psychiatry',
    labelEn: 'New Oxford Textbook of Psychiatry',
    sourceKind: 'textbook'
  },
  {
    pattern: /\bKandel\b|\bPrinciples of Neural Science\b/i,
    refId: 'kandel_neural_science',
    labelTr: 'Kandel Principles of Neural Science',
    labelEn: 'Kandel Principles of Neural Science',
    sourceKind: 'textbook'
  },
  {
    pattern: /\bSims'? Symptoms in the Mind\b/i,
    refId: 'sims_symptoms',
    labelTr: "Sims' Symptoms in the Mind",
    labelEn: "Sims' Symptoms in the Mind",
    sourceKind: 'textbook'
  },
  {
    pattern: /\bFish'?s Clinical Psychopathology\b/i,
    refId: 'fish_psychopathology',
    labelTr: "Fish's Clinical Psychopathology",
    labelEn: "Fish's Clinical Psychopathology",
    sourceKind: 'textbook'
  },
  {
    pattern: /\bGabbard\b/i,
    refId: 'gabbard_psychodynamic',
    labelTr: "Gabbard's Psychodynamic Psychiatry",
    labelEn: "Gabbard's Psychodynamic Psychiatry",
    sourceKind: 'textbook'
  },
  {
    pattern: /\bCANMAT\b.*\b(?:MDD|Major Depressive|Depres|2023|2024)\b/i,
    refId: 'canmat_mdd',
    labelTr: 'CANMAT MDD Kılavuzu (DOI)',
    labelEn: 'CANMAT MDD Guideline (DOI)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\b(?:CANMAT|ISBD)\b.*\bBipolar\b|\bCANMAT\/ISBD\b/i,
    refId: 'canmat_isbd_bipolar',
    labelTr: 'CANMAT/ISBD Bipolar Kılavuzu (DOI)',
    labelEn: 'CANMAT/ISBD Bipolar Guideline (DOI)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bNG222\b|\bNICE\b.*\bDepression in Adults\b/i,
    refId: 'nice_ng222',
    labelTr: 'NICE NG222 (Erişkin Depresyonu)',
    labelEn: 'NICE NG222 (Depression in Adults)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bNG225\b|\bNICE\b.*\bSelf-harm\b/i,
    refId: 'nice_ng225',
    labelTr: 'NICE NG225 (Kendine Zarar Verme)',
    labelEn: 'NICE NG225 (Self-harm)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCG185\b/i,
    guidelineId: 'bip-nice-2014',
    labelTr: 'NICE CG185 (Bipolar Bozukluk)',
    labelEn: 'NICE CG185 (Bipolar Disorder)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCG178\b/i,
    guidelineId: 'scz-nice-2014',
    labelTr: 'NICE CG178 (Psikoz ve Şizofreni)',
    labelEn: 'NICE CG178 (Psychosis & Schizophrenia)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCG113\b/i,
    guidelineId: 'anx-nice-gad-panic-2011',
    labelTr: 'NICE CG113 (YAB ve Panik Bozukluk)',
    labelEn: 'NICE CG113 (GAD & Panic Disorder)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCG159\b/i,
    guidelineId: 'anx-nice-social-2013',
    labelTr: 'NICE CG159 (Sosyal Anksiyete)',
    labelEn: 'NICE CG159 (Social Anxiety Disorder)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCG31\b/i,
    guidelineId: 'ocd-nice-2005',
    labelTr: 'NICE CG31 (OKB ve BDB)',
    labelEn: 'NICE CG31 (OCD & BDD)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bNG116\b/i,
    guidelineId: 'ptsd-nice-2018',
    labelTr: 'NICE NG116 (TSSB)',
    labelEn: 'NICE NG116 (PTSD)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bCG115\b/i,
    guidelineId: 'aud-nice-2011',
    labelTr: 'NICE CG115 (Alkol Kullanım Bozukluğu)',
    labelEn: 'NICE CG115 (Alcohol-Use Disorders)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bBAP\b.*\b(?:Catatonia|Katatoni)\b/i,
    refId: 'bap_catatonia_2023',
    labelTr: 'BAP Katatoni Uzlaşı Kılavuzu (2023)',
    labelEn: 'BAP Catatonia Consensus (2023)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bVA\/DoD\b.*\b(?:PTSD|TSSB|Posttraumatic|2023)\b/i,
    refId: 'va_dod_ptsd_2023',
    labelTr: 'VA/DoD TSSB Kılavuzu (2023)',
    labelEn: 'VA/DoD PTSD Guideline (2023)',
    sourceKind: 'guideline'
  },
  {
    pattern: /\bASAM\b.*\b(?:BZD|Benzodiazepin|Tapering|Azalt)\b/i,
    refId: 'asam_bzd_tapering',
    labelTr: 'ASAM Benzodiazepin Azaltma Kılavuzu',
    labelEn: 'ASAM Benzodiazepine Tapering Guideline',
    sourceKind: 'guideline'
  },
  {
    pattern: /\b(?:ASAM|BCCSU)\b.*\b(?:OUD|Opioid)\b/i,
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
    pattern: /\bEXTRIP\b/i,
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
    refId: 'fda_clozapine_2025',
    labelTr: 'FDA Klozapin Güvenlik Güncellemesi (2025)',
    labelEn: 'FDA Clozapine Safety Update (2025)',
    sourceKind: 'regulatory_portal'
  },
  {
    pattern: /\bEMA\b.*\bValproate\b/i,
    refId: 'ema_mhra_valproate_2024',
    labelTr: 'EMA Valproat Güvenlik Değerlendirmesi',
    labelEn: 'EMA Valproate Referral',
    sourceKind: 'regulatory_portal'
  }
];

interface PortalFallbackRule {
  pattern: RegExp;
  url: string;
  labelTr: string;
  labelEn: string;
  sourceKind: 'portal' | 'regulatory_portal';
}

/**
 * Official institutional portals used ONLY as explicitly labeled portal links
 * when a citation names the organization/regulator without a specific code or DOI.
 */
const PORTAL_FALLBACK_RULES: PortalFallbackRule[] = [
  {
    pattern: /\bTPD\b|Türkiye Psikiyatri Derneği/i,
    url: 'https://www.psikiyatri.org.tr',
    labelTr: 'TPD Resmî Portalı',
    labelEn: 'TPD Official Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bNICE\b/i,
    url: 'https://www.nice.org.uk/guidance',
    labelTr: 'NICE Kılavuz Portalı',
    labelEn: 'NICE Guidance Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bCANMAT\b/i,
    url: 'https://www.canmat.org/guidelines/',
    labelTr: 'CANMAT Kılavuz Portalı',
    labelEn: 'CANMAT Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bAPA\b.*\b(?:Guideline|Practice|Kılavuz|American Psychiatric Association)\b/i,
    url: 'https://psychiatryonline.org/guidelines',
    labelTr: 'APA Kılavuz Portalı',
    labelEn: 'APA Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bWFSBP\b/i,
    url: 'https://www.wfsbp.org/educational-activities/wfsbp-treatment-guidelines/',
    labelTr: 'WFSBP Kılavuz Portalı',
    labelEn: 'WFSBP Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bVA\/DoD\b/i,
    url: 'https://www.healthquality.va.gov/',
    labelTr: 'VA/DoD Kılavuz Portalı',
    labelEn: 'VA/DoD Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bASAM\b/i,
    url: 'https://www.asam.org/quality-care/clinical-guidelines',
    labelTr: 'ASAM Kılavuz Portalı',
    labelEn: 'ASAM Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bBAP\b|British Association for Psychopharmacology/i,
    url: 'https://www.bap.org.uk/guidelines',
    labelTr: 'BAP Kılavuz Portalı',
    labelEn: 'BAP Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bRANZCP\b/i,
    url: 'https://www.ranzcp.org/clinical-guidelines-publications/clinical-guidelines-list',
    labelTr: 'RANZCP Kılavuz Portalı',
    labelEn: 'RANZCP Guidelines Portal',
    sourceKind: 'portal'
  },
  {
    pattern: /\bFDA\b/i,
    url: 'https://www.fda.gov/drugs',
    labelTr: 'FDA Drugs@FDA Portalı',
    labelEn: 'FDA Drugs@FDA Portal',
    sourceKind: 'regulatory_portal'
  },
  {
    pattern: /\bEMA\b/i,
    url: 'https://www.ema.europa.eu/en/medicines',
    labelTr: 'EMA İlaç / KÜB Portalı',
    labelEn: 'EMA Medicines / SmPC Portal',
    sourceKind: 'regulatory_portal'
  },
  {
    pattern: /\bTİTCK\b|\bTITCK\b|\bKÜB\b/i,
    url: 'https://www.titck.gov.tr',
    labelTr: 'TİTCK KÜB/KT Portalı',
    labelEn: 'TITCK Regulatory Portal',
    sourceKind: 'regulatory_portal'
  }
];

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
    specificResults.push(link);
  };

  const pushPortal = (link: VerifiedExternalLink) => {
    if (!link.url || seenUrls.has(link.url)) return;
    seenUrls.add(link.url);
    portalResults.push(link);
  };

  for (const rawRef of references) {
    if (!rawRef) continue;

    // 1. Extract explicit DOI strings if already present in the reference text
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

    // 2. Extract explicit PMIDs if already present in the reference text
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

    // 3. Match specific validated publication / numbered guideline rules
    let matchedSpecificRuleForText = false;
    for (const rule of KEYWORD_SOURCE_RULES) {
      if (!rule.pattern.test(rawRef)) continue;
      let url: string | undefined;
      if (rule.refId) {
        url = REF_BY_ID.get(rule.refId)?.doiOrLink?.trim();
      } else if (rule.guidelineId) {
        const g = GUIDELINE_BY_ID.get(rule.guidelineId);
        url = g?.doi ? formatDoiHref(g.doi) : g?.websiteUrl?.trim();
      }
      if (url && /^https?:\/\//i.test(url)) {
        matchedSpecificRuleForText = true;
        pushSpecific({
          label: isEn ? rule.labelEn : rule.labelTr,
          url,
          kind: url.includes('doi.org/') ? 'doi' : 'publisher',
          sourceKind: rule.sourceKind
        });
      }
    }

    // 4. Only if no specific guideline/textbook match resolved that org, map explicit organizational portals
    for (const portal of PORTAL_FALLBACK_RULES) {
      if (!portal.pattern.test(rawRef)) continue;
      // Avoid emitting generic NICE/CANMAT/ASAM/VA-DoD portal if a specific guideline for that same org already matched in this citation line
      if (
        matchedSpecificRuleForText &&
        (portal.url.includes('nice.org.uk/guidance') ||
          portal.url.includes('canmat.org') ||
          portal.url.includes('asam.org') ||
          portal.url.includes('healthquality.va.gov') ||
          portal.url.includes('bap.org.uk'))
      ) {
        continue;
      }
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
