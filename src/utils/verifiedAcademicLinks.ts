import { ACADEMIC_REFERENCES_DATA } from '../data/referencesData';
import { OFFICIAL_GUIDELINES_REGISTRY } from '../data/officialGuidelinesRegistry';
import { formatDoiHref, formatPmidHref } from '../components/AcademicCitationBadge';

export interface VerifiedExternalLink {
  label: string;
  url: string;
  kind?: 'doi' | 'pmid' | 'publisher';
}

const REF_BY_ID = new Map(ACADEMIC_REFERENCES_DATA.map((r) => [r.id, r]));

interface KeywordSourceRule {
  pattern: RegExp;
  refId: string;
  labelTr: string;
  labelEn: string;
}

const KEYWORD_SOURCE_RULES: KeywordSourceRule[] = [
  { pattern: /\bDSM-5(?:-TR)?\b/i, refId: 'dsm5tr', labelTr: 'APA DSM-5-TR (DOI)', labelEn: 'APA DSM-5-TR (DOI)' },
  { pattern: /\bICD-11\b/i, refId: 'who_icd11', labelTr: 'WHO ICD-11', labelEn: 'WHO ICD-11' },
  { pattern: /\bMaudsley\b/i, refId: 'maudsley', labelTr: 'Maudsley Guidelines', labelEn: 'Maudsley Guidelines' },
  { pattern: /\bStahl\b/i, refId: 'stahl', labelTr: "Stahl's Psychopharmacology", labelEn: "Stahl's Psychopharmacology" },
  { pattern: /\bKaplan\b/i, refId: 'kaplan_sadock', labelTr: 'Kaplan & Sadock', labelEn: 'Kaplan & Sadock' },
  { pattern: /\bOxford\b/i, refId: 'oxford_psychiatry', labelTr: 'New Oxford Textbook', labelEn: 'New Oxford Textbook' },
  { pattern: /\bTPD\b|Türkiye Psikiyatri Derneği/i, refId: 'tpd_guidelines', labelTr: 'TPD Resmî Portal', labelEn: 'TPD Official Portal' },
  { pattern: /\bCANMAT\b.*\b(MDD|Depres|2023|2024)\b|\bCANMAT\b/i, refId: 'canmat_mdd', labelTr: 'CANMAT MDD (DOI)', labelEn: 'CANMAT MDD (DOI)' },
  { pattern: /\bCANMAT\b.*\bBipolar\b|\bISBD\b/i, refId: 'canmat_isbd_bipolar', labelTr: 'CANMAT/ISBD Bipolar (DOI)', labelEn: 'CANMAT/ISBD Bipolar (DOI)' },
  { pattern: /\bNICE\b.*\bNG222\b|\bNICE\b/i, refId: 'nice_ng222', labelTr: 'NICE Guidance', labelEn: 'NICE Guidance' },
  { pattern: /\bNG225\b/i, refId: 'nice_ng225', labelTr: 'NICE NG225', labelEn: 'NICE NG225' },
  { pattern: /\bBAP\b.*\bCatatonia\b/i, refId: 'bap_catatonia_2023', labelTr: 'BAP Guidelines', labelEn: 'BAP Guidelines' },
  { pattern: /\bVA\/DoD\b/i, refId: 'va_dod_ptsd_2023', labelTr: 'VA/DoD Guidelines', labelEn: 'VA/DoD Guidelines' },
  { pattern: /\bLactMed\b/i, refId: 'nih_lactmed', labelTr: 'NIH LactMed', labelEn: 'NIH LactMed' },
  { pattern: /\bLiverTox\b/i, refId: 'nih_livertox', labelTr: 'NIH LiverTox', labelEn: 'NIH LiverTox' },
  { pattern: /\bCredibleMeds\b/i, refId: 'crediblemeds_qt', labelTr: 'CredibleMeds QT', labelEn: 'CredibleMeds QT' },
  { pattern: /\bCPIC\b/i, refId: 'cpic_guidelines', labelTr: 'CPIC Guidelines', labelEn: 'CPIC Guidelines' },
  { pattern: /\bFDA\b/i, refId: 'fda_drugs_labeling', labelTr: 'FDA Drugs@FDA', labelEn: 'FDA Drugs@FDA' },
  { pattern: /\bEMA\b/i, refId: 'ema_medicines_smpc', labelTr: 'EMA SmPC', labelEn: 'EMA SmPC' },
  { pattern: /\bTİTCK\b|\bTITCK\b|\bKÜB\b/i, refId: 'titck_kub_kt', labelTr: 'TİTCK KÜB/KT', labelEn: 'TITCK SmPC' },
  { pattern: /\bEXTRIP\b/i, refId: 'extrip_lithium', labelTr: 'EXTRIP Lithium', labelEn: 'EXTRIP Lithium' },
  { pattern: /\bASAM\b/i, refId: 'asam_bzd_tapering', labelTr: 'ASAM Tapering', labelEn: 'ASAM Tapering' }
];

export function extractVerifiedAcademicLinks(
  references: string[] = [],
  isEn = false,
  maxLinks = 5
): VerifiedExternalLink[] {
  const seenUrls = new Set<string>();
  const results: VerifiedExternalLink[] = [];

  const pushLink = (link: VerifiedExternalLink) => {
    if (!link.url || seenUrls.has(link.url) || results.length >= maxLinks) return;
    seenUrls.add(link.url);
    results.push(link);
  };

  for (const rawRef of references) {
    if (!rawRef) continue;

    // 1. Extract explicit DOI strings if already present in the reference text
    const doiMatches = rawRef.match(/\b10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+/g);
    if (doiMatches) {
      for (const rawDoi of doiMatches) {
        const cleanDoi = rawDoi.replace(/[.,;)]+$/, '');
        pushLink({
          label: `DOI: ${cleanDoi}`,
          url: formatDoiHref(cleanDoi),
          kind: 'doi'
        });
      }
    }

    // 2. Extract explicit PMIDs if already present in the reference text
    const pmidMatches = rawRef.match(/PMID[:\s]+(\d{6,9})/gi);
    if (pmidMatches) {
      for (const m of pmidMatches) {
        const digits = m.replace(/[^0-9]/g, '');
        if (digits) {
          pushLink({
            label: `PMID: ${digits}`,
            url: formatPmidHref(digits),
            kind: 'pmid'
          });
        }
      }
    }

    // 3. Match verified registry / reference entries strictly by explicit title/organization keywords
    for (const rule of KEYWORD_SOURCE_RULES) {
      if (results.length >= maxLinks) break;
      if (!rule.pattern.test(rawRef)) continue;
      const entry = REF_BY_ID.get(rule.refId);
      const url = entry?.doiOrLink?.trim();
      if (url && /^https?:\/\//i.test(url)) {
        pushLink({
          label: isEn ? rule.labelEn : rule.labelTr,
          url,
          kind: url.includes('doi.org/') ? 'doi' : 'publisher'
        });
      }
    }
  }

  // 4. Match verified Official Guidelines Registry acronyms (e.g. WFSBP, APA, NICE, CANMAT) if still below maxLinks
  if (results.length < maxLinks) {
    const joined = references.join(' ');
    for (const g of OFFICIAL_GUIDELINES_REGISTRY) {
      if (results.length >= maxLinks) break;
      if (!g.websiteUrl || !/^https?:\/\//i.test(g.websiteUrl)) continue;
      if (
        (g.organizationAcronym === 'WFSBP' && /\bWFSBP\b/i.test(joined)) ||
        (g.organizationAcronym === 'APA' && /\bAPA\b/i.test(joined) && /guideline|practice/i.test(joined))
      ) {
        pushLink({
          label: `${g.organizationAcronym} (${g.year.split(' ')[0]})`,
          url: g.doi ? formatDoiHref(g.doi) : g.websiteUrl,
          kind: g.doi ? 'doi' : 'publisher'
        });
      }
    }
  }

  return results;
}
