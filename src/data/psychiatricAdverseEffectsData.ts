// Auto-generated verbatim from TRPsych_DEEP_Bibliography_57 and TRPsych_DEEP_Psychiatric_Adverse_Effects_11_TR_EN
// Extended with 13 bilingual reviews and 38 references from TRPsych_2026-12-19_COMPACT_MASTER
// Date: 2026-12-19 — Do not alter clinical wording without editorial review.

import {
  ADVERSE_EFFECTS_BIBLIOGRAPHY_38_EXPANSION,
  PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES_13_EXPANSION
} from './psychiatricAdverseEffects13Expansion';

export interface AdverseEffectsBibliographyEntry {
  id: string;
  title: string;
  url: string;
  year: number;
  type: string;
  pmid: string | null;
  doi: string | null;
  notes: string | null;
  publishedDate?: string;
  journal?: string;
  authority?: string;
  verificationStatus: string;
  verifiedAt: string | null;
  bibliographyType: string;
  authorList: string[];
  noteOnMetadata: string;
}

export interface AdverseEffectSection {
  heading: string;
  body: string;
}

export interface AdverseEffectDeepSection {
  sectionId: string;
  heading: string;
  body: string;
  sourceIds: string[];
  evidenceDesign: string;
}

export interface AdverseEffectEvidenceClaim {
  key: string;
  claimTR: string;
  claimEN: string;
  evidenceLevel: string;
  confidence: string;
  limitationsTR: string;
  limitationsEN?: string;
}

export interface AdverseEffectClaimMapEntry {
  claimId: string;
  claimTR: string;
  claimEN: string;
  evidenceTier: string;
  confidence: string;
  limitationsTR: string;
  limitationsEN?: string;
  sourceIds: string[];
}

export interface AdverseEffectFaqItem {
  question: string;
  answer: string;
  sourceIds: string[];
}

export interface AdverseEffectArticle {
  slug: string;
  slugEN: string;
  titleTR: string;
  titleEN: string;
  category: string;
  canonicalPathTR: string;
  canonicalPathEN: string;
  metaTitleTR: string;
  metaTitleEN: string;
  metaDescriptionTR: string;
  metaDescriptionEN: string;
  directAnswerTR: string;
  directAnswerEN: string;
  clinicianAbstractTR: string;
  clinicianAbstractEN: string;
  sectionsTR: AdverseEffectSection[];
  sectionsEN: AdverseEffectSection[];
  deepSectionsTR: AdverseEffectDeepSection[];
  deepSectionsEN: AdverseEffectDeepSection[];
  evidenceClaims: AdverseEffectEvidenceClaim[];
  claimMap: AdverseEffectClaimMapEntry[];
  faqsTR: AdverseEffectFaqItem[];
  faqsEN: AdverseEffectFaqItem[];
  referenceIds: string[];
  seoKeywordsTR: string[];
  seoKeywordsEN: string[];
  searchIntentTR: {
    primary: string[];
    secondary: string[];
    questionKeywords: string[];
  };
  searchIntentEN: {
    primary: string[];
    secondary: string[];
    questionKeywords: string[];
  };
  relatedMedicationIds: string[];
  publication: {
    public: boolean;
    indexEligible: boolean;
    physicianSignoff: boolean;
    showEvidenceLimitations: boolean;
  };
  editorialNotes: string;
  contentVersion: string;
  clinicalSafety: {
    notMedicalAdviceTR: string;
    notMedicalAdviceEN: string;
    urgentEvaluationTR: string;
    urgentEvaluationEN: string;
    noAutomaticNoindexForReview: boolean;
    showSourceTypeSeparately: boolean;
    claimOutcomesSpecific: boolean;
  };
  structuredMetadata: {
    public: boolean;
    indexEligible: boolean;
    physicianReviewStatus: string;
    contentType: string;
    searchVolumeMeasured: boolean;
    seoTermsAreHypotheses: boolean;
    permalinkTR: string;
    permalinkEN: string;
    schemaAllowed: string[];
    doNotAdd: string[];
    editorialDate: string;
    dateModifiedRule: string;
    canonicalHost: string;
  };
  renderSequence: string[];
  legacyProposedAliasesTR?: string[];
}

export interface AdverseEffectsEvidenceMethod {
  system: string;
  formalGRADE: boolean;
  A: string;
  B: string;
  C: string;
  REGULATORY: string;
  interpretationTR: string;
  interpretationEN: string;
}

export const ADVERSE_EFFECTS_BIBLIOGRAPHY_57: Record<string, AdverseEffectsBibliographyEntry> = {
  "pba_star_2010": {
    "id": "pba_star_2010",
    "title": "Dextromethorphan plus ultra low-dose quinidine reduces pseudobulbar affect",
    "url": "https://pubmed.ncbi.nlm.nih.gov/20839238/",
    "year": 2010,
    "type": "randomized_trial",
    "pmid": "20839238",
    "doi": "10.1002/ana.22093",
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "pba_ms_2006": {
    "id": "pba_ms_2006",
    "title": "Randomized, controlled trial of dextromethorphan/quinidine for pseudobulbar affect in multiple sclerosis",
    "url": "https://pubmed.ncbi.nlm.nih.gov/16634036/",
    "year": 2006,
    "type": "randomized_trial",
    "pmid": "16634036",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "pba_als_2004": {
    "id": "pba_als_2004",
    "title": "Treatment of pseudobulbar affect in ALS with dextromethorphan/quinidine: a randomized trial",
    "url": "https://pubmed.ncbi.nlm.nih.gov/15505150/",
    "year": 2004,
    "type": "randomized_trial",
    "pmid": "15505150",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "selegiline_2002": {
    "id": "selegiline_2002",
    "title": "Transdermal selegiline in major depression: a double-blind, placebo-controlled, parallel-group study in outpatients",
    "url": "https://pubmed.ncbi.nlm.nih.gov/12411221/",
    "year": 2002,
    "type": "randomized_trial",
    "pmid": "12411221",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "selegiline_2006": {
    "id": "selegiline_2006",
    "title": "Selegiline transdermal system for major depressive disorder: an 8-week, double-blind placebo-controlled trial",
    "url": "https://pubmed.ncbi.nlm.nih.gov/17017821/",
    "year": 2006,
    "type": "randomized_trial",
    "pmid": "17017821",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "selegiline_2006_relapse": {
    "id": "selegiline_2006_relapse",
    "title": "Selegiline transdermal system in the prevention of relapse of major depressive disorder: a 52-week randomized trial",
    "url": "https://pubmed.ncbi.nlm.nih.gov/17110814/",
    "year": 2006,
    "type": "randomized_trial",
    "pmid": "17110814",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "thiothixene_1975": {
    "id": "thiothixene_1975",
    "title": "The assessment of thiothixene in chronic schizophrenia: a double-blind controlled trial",
    "url": "https://pubmed.ncbi.nlm.nih.gov/1102277/",
    "year": 1975,
    "type": "controlled_trial",
    "pmid": "1102277",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "thiothixene_1987": {
    "id": "thiothixene_1987",
    "title": "Comparison of efficacy of zotepine and thiothixene in schizophrenia in a double-blind study",
    "url": "https://pubmed.ncbi.nlm.nih.gov/2883680/",
    "year": 1987,
    "type": "randomized_trial",
    "pmid": "2883680",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "gepirone_2008": {
    "id": "gepirone_2008",
    "title": "Gepirone extended-release in adult outpatients with major depressive disorder: a randomized placebo-controlled study",
    "url": "https://pubmed.ncbi.nlm.nih.gov/18373383/",
    "year": 2008,
    "type": "randomized_trial",
    "pmid": "18373383",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "gepirone_2003": {
    "id": "gepirone_2003",
    "title": "Gepirone extended-release: new evidence for efficacy in major depressive disorder",
    "url": "https://pubmed.ncbi.nlm.nih.gov/12716264/",
    "year": 2003,
    "type": "randomized_trial",
    "pmid": "12716264",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "gepirone_2026_critical": {
    "id": "gepirone_2026_critical",
    "title": "Assessing Drug Efficacy After Multiple Negative Trials—Gepirone's Journey Through the FDA",
    "url": "https://pubmed.ncbi.nlm.nih.gov/42340691/",
    "year": 2026,
    "type": "critical_evidence_review",
    "pmid": "42340691",
    "doi": null,
    "notes": "Critically discusses positive and negative preregistration trials; avoid representing approval as uniformly positive evidence.",
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "clobazam_2011": {
    "id": "clobazam_2011",
    "title": "Randomized, phase III study results of clobazam in Lennox-Gastaut syndrome",
    "url": "https://pubmed.ncbi.nlm.nih.gov/21956725/",
    "year": 2011,
    "type": "randomized_trial",
    "pmid": "21956725",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "clobazam_2021_cochrane": {
    "id": "clobazam_2021_cochrane",
    "title": "Are anti-seizure medications effective and safe treatments for Lennox-Gastaut syndrome?",
    "url": "https://www.cochrane.org/evidence/CD003277_are-anti-seizure-medications-effective-and-safe-treatments-lennox-gastaut-syndrome",
    "year": 2021,
    "type": "systematic_review",
    "pmid": null,
    "doi": null,
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "clobazam_2013_extension": {
    "id": "clobazam_2013_extension",
    "title": "Long-term safety and efficacy of clobazam for Lennox-Gastaut syndrome: interim open-label extension results",
    "url": "https://pubmed.ncbi.nlm.nih.gov/23141144/",
    "year": 2012,
    "type": "open_label_extension",
    "pmid": "23141144",
    "doi": null,
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it. Pending manual PubMed crosscheck between entry ID year (2013) and citation year (2012)."
  },
  "eszopiclone_2018_cochrane": {
    "id": "eszopiclone_2018_cochrane",
    "title": "Eszopiclone for insomnia",
    "url": "https://pubmed.ncbi.nlm.nih.gov/30303519/",
    "year": 2018,
    "type": "systematic_review",
    "pmid": "30303519",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "eszopiclone_2019_meta": {
    "id": "eszopiclone_2019_meta",
    "title": "Eszopiclone for the treatment of primary insomnia: a systematic review and meta-analysis of randomized trials",
    "url": "https://pubmed.ncbi.nlm.nih.gov/31518944/",
    "year": 2019,
    "type": "meta_analysis",
    "pmid": "31518944",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "eszopiclone_2003_rct": {
    "id": "eszopiclone_2003_rct",
    "title": "Sustained efficacy of eszopiclone over 6 months of nightly treatment: randomized double-blind study",
    "url": "https://pubmed.ncbi.nlm.nih.gov/14655910/",
    "year": 2003,
    "type": "randomized_trial",
    "pmid": "14655910",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "zaleplon_2022_lancet": {
    "id": "zaleplon_2022_lancet",
    "title": "Comparative effects of pharmacological interventions for insomnia: systematic review and network meta-analysis",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35843245/",
    "year": 2022,
    "type": "network_meta_analysis",
    "pmid": "35843245",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "zaleplon_2004_older": {
    "id": "zaleplon_2004_older",
    "title": "Zaleplon, a novel nonbenzodiazepine hypnotic, effectively treats insomnia in elderly patients without causing rebound effects",
    "url": "https://pubmed.ncbi.nlm.nih.gov/15014684/",
    "year": 1999,
    "type": "randomized_trial",
    "pmid": "15014684",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "sleep_2017_aasm": {
    "id": "sleep_2017_aasm",
    "title": "Clinical Practice Guideline for the Pharmacologic Treatment of Chronic Insomnia in Adults",
    "url": "https://pubmed.ncbi.nlm.nih.gov/27998379/",
    "year": 2017,
    "type": "professional_guideline",
    "pmid": "27998379",
    "doi": "10.5664/jcsm.6470",
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "guideline",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "dexmp_2006_adult": {
    "id": "dexmp_2006_adult",
    "title": "Efficacy and safety of dexmethylphenidate extended-release capsules in adults with ADHD",
    "url": "https://pubmed.ncbi.nlm.nih.gov/17137560/",
    "year": 2006,
    "type": "randomized_trial",
    "pmid": "17137560",
    "doi": null,
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it. Pending manual PubMed crosscheck of ePub vs print publication year (2006 vs 2007)."
  },
  "dexmp_2009_child": {
    "id": "dexmp_2009_child",
    "title": "Efficacy and safety of dexmethylphenidate extended-release capsules in children with ADHD",
    "url": "https://pubmed.ncbi.nlm.nih.gov/19702487/",
    "year": 2009,
    "type": "randomized_trial",
    "pmid": "19702487",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "dexmp_2004_compare": {
    "id": "dexmp_2004_compare",
    "title": "Double-blind, placebo-controlled trial of dexmethylphenidate and racemic methylphenidate in children with ADHD",
    "url": "https://pubmed.ncbi.nlm.nih.gov/15502600/",
    "year": 2004,
    "type": "randomized_trial",
    "pmid": "15502600",
    "doi": null,
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "vilox_2022_adults": {
    "id": "vilox_2022_adults",
    "title": "Phase III randomized trial of viloxazine extended-release capsules in adults with ADHD",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35896943/",
    "year": 2022,
    "type": "randomized_trial",
    "pmid": "35896943",
    "doi": "10.1007/s40263-022-00938-w",
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "vilox_2020_children": {
    "id": "vilox_2020_children",
    "title": "Phase III randomized placebo-controlled trial of viloxazine extended-release in school-age children with ADHD",
    "url": "https://pubmed.ncbi.nlm.nih.gov/32723670/",
    "year": 2020,
    "type": "randomized_trial",
    "pmid": "32723670",
    "doi": null,
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "vilox_2023_meta": {
    "id": "vilox_2023_meta",
    "title": "Efficacy and Safety of Extended-Release Viloxazine in Children and Adolescents with ADHD: systematic review and meta-analysis",
    "url": "https://pubmed.ncbi.nlm.nih.gov/38137075/",
    "year": 2023,
    "type": "meta_analysis",
    "pmid": "38137075",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "glp_fda_2026": {
    "id": "glp_fda_2026",
    "title": "FDA requests removal of suicidal behavior and ideation warning from GLP-1 receptor agonists",
    "url": "https://www.fda.gov/drugs/drug-safety-communications/fda-requests-removal-suicidal-behavior-and-ideation-warning-glucagon-peptide-1-receptor-agonist-glp",
    "year": 2026,
    "type": "regulatory_safety_review",
    "pmid": null,
    "doi": null,
    "notes": "FDA communication 2026-01-13; meta-analysis 91 trials 107,910 persons, Sentinel cohort >2.2 million.",
    "publishedDate": "2026-01-13",
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "regulatory",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "glp_jama_2025": {
    "id": "glp_jama_2025",
    "title": "Glucagon-Like Peptide 1 Receptor Agonists and Mental Health: A Systematic Review and Meta-Analysis",
    "url": "https://pubmed.ncbi.nlm.nih.gov/40366681/",
    "year": 2025,
    "type": "meta_analysis",
    "pmid": "40366681",
    "doi": "10.1001/jamapsychiatry.2025.0679",
    "notes": null,
    "journal": "JAMA Psychiatry",
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "glp_meta_2026": {
    "id": "glp_meta_2026",
    "title": "Association of GLP-1 receptor agonist use with risk of psychiatric disorders: systematic review of randomized controlled trials",
    "url": "https://pubmed.ncbi.nlm.nih.gov/41852258/",
    "year": 2026,
    "type": "meta_analysis",
    "pmid": "41852258",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "glp_ema_2024": {
    "id": "glp_ema_2024",
    "title": "EMA PRAC April 2024: GLP-1 agonists and suicidal or self-injurious thoughts",
    "url": "https://www.ema.europa.eu/en/news/meeting-highlights-pharmacovigilance-risk-assessment-committee-prac-8-11-april-2024",
    "year": 2024,
    "type": "regulatory_safety_review",
    "pmid": null,
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "regulatory",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "sema_step_2024": {
    "id": "sema_step_2024",
    "title": "Psychiatric Safety of Semaglutide for Weight Management: Post Hoc Analysis of STEP 1, 2, 3, and 5",
    "url": "https://pubmed.ncbi.nlm.nih.gov/39226070/",
    "year": 2024,
    "type": "pooled_rct_posthoc",
    "pmid": "39226070",
    "doi": null,
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "sema_nature_2024": {
    "id": "sema_nature_2024",
    "title": "Association of semaglutide with risk of suicidal ideation in a real-world cohort",
    "url": "https://pubmed.ncbi.nlm.nih.gov/38182782/",
    "year": 2024,
    "type": "observational_cohort",
    "pmid": "38182782",
    "doi": null,
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "tirz_summit_2026": {
    "id": "tirz_summit_2026",
    "title": "Psychiatric Safety of Tirzepatide in People With Obesity and No Known Major Psychopathology: A Post Hoc Analysis of SURMOUNT.",
    "url": "https://pubmed.ncbi.nlm.nih.gov/41537305/",
    "year": 2026,
    "type": "pooled_rct_posthoc",
    "pmid": "41537305",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "tirz_sema_2026": {
    "id": "tirz_sema_2026",
    "title": "Neuropsychiatric Outcomes With Tirzepatide, Semaglutide, and Other GLP-1 Receptor Agonists",
    "url": "https://pubmed.ncbi.nlm.nih.gov/42420795/",
    "year": 2026,
    "type": "observational_cohort",
    "pmid": "42420795",
    "doi": "10.1111/dom.71088",
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "fina_ema_2025": {
    "id": "fina_ema_2025",
    "title": "EMA confirms suicidal ideation as a side effect of finasteride tablets",
    "url": "https://www.ema.europa.eu/en/news/measures-minimise-risk-suicidal-thoughts-finasteride-dutasteride-medicines",
    "year": 2025,
    "type": "regulatory_safety_review",
    "pmid": null,
    "doi": null,
    "notes": null,
    "publishedDate": "2025-05-07",
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "regulatory",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "fina_jama_2020": {
    "id": "fina_jama_2020",
    "title": "Investigation of Suicidality and Psychological Adverse Events in Patients Treated With Finasteride",
    "url": "https://jamanetwork.com/journals/jamadermatology/fullarticle/2772818",
    "year": 2020,
    "type": "pharmacovigilance_study",
    "pmid": null,
    "doi": "10.1001/jamadermatol.2020.3385",
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "fina_meta_2024": {
    "id": "fina_meta_2024",
    "title": "Association of 5α-Reductase Inhibitors with Depression and Suicide: mini systematic review and meta-analysis",
    "url": "https://pubmed.ncbi.nlm.nih.gov/38692949/",
    "year": 2024,
    "type": "meta_analysis",
    "pmid": "38692949",
    "doi": null,
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "fina_ukb_2025": {
    "id": "fina_ukb_2025",
    "title": "Finasteride Use Does Not Lead to Depression or Suicide: Large-Scale Cohort and Mendelian Randomization Analysis",
    "url": "https://pubmed.ncbi.nlm.nih.gov/41330881/",
    "year": 2025,
    "type": "observational_cohort",
    "pmid": "41330881",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "iso_jama_2024": {
    "id": "iso_jama_2024",
    "title": "Risk of Suicide and Psychiatric Disorders Among Isotretinoin Users: A Meta-Analysis",
    "url": "https://pubmed.ncbi.nlm.nih.gov/38019562/",
    "year": 2024,
    "type": "meta_analysis",
    "pmid": "38019562",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "iso_mhra_2026": {
    "id": "iso_mhra_2026",
    "title": "MHRA isotretinoin changes to prescribing guidance and additional risk-minimisation measures",
    "url": "https://www.gov.uk/drug-safety-update/isotretinoin-changes-to-prescribing-guidance-and-additional-risk-minimisation-measures",
    "year": 2026,
    "type": "regulatory_safety_review",
    "pmid": null,
    "doi": null,
    "notes": null,
    "authority": "UK MHRA",
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "regulatory",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "iso_cohort_2022": {
    "id": "iso_cohort_2022",
    "title": "Isotretinoin and the risk of psychiatric disturbances: a global population cohort",
    "url": "https://pubmed.ncbi.nlm.nih.gov/36273659/",
    "year": 2022,
    "type": "observational_cohort",
    "pmid": "36273659",
    "doi": null,
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "mont_fda_2020": {
    "id": "mont_fda_2020",
    "title": "FDA boxed warning about serious mental health side effects for montelukast",
    "url": "https://www.fda.gov/drugs/drug-safety-and-availability/fda-requires-boxed-warning-about-serious-mental-health-side-effects-asthma-and-allergy-drug",
    "year": 2020,
    "type": "regulatory_safety_review",
    "pmid": null,
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "regulatory",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "mont_jama_2022": {
    "id": "mont_jama_2022",
    "title": "Analysis of Neuropsychiatric Diagnoses After Montelukast Initiation",
    "url": "https://pubmed.ncbi.nlm.nih.gov/35608857/",
    "year": 2022,
    "type": "observational_cohort",
    "pmid": "35608857",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "mont_sys_2023": {
    "id": "mont_sys_2023",
    "title": "Neuropsychiatric events associated with montelukast in asthma: systematic review",
    "url": "https://pubmed.ncbi.nlm.nih.gov/37758273/",
    "year": 2023,
    "type": "systematic_review",
    "pmid": "37758273",
    "doi": "10.1183/16000617.0079-2023",
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "steroid_meta_2023": {
    "id": "steroid_meta_2023",
    "title": "Neuropsychiatric Adverse Effects of Synthetic Glucocorticoids: A Systematic Review and Meta-Analysis",
    "url": "https://pubmed.ncbi.nlm.nih.gov/38038629/",
    "year": 2024,
    "type": "meta_analysis",
    "pmid": "38038629",
    "doi": "10.1210/clinem/dgad701",
    "notes": null,
    "journal": "Journal of Clinical Endocrinology & Metabolism",
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "steroid_mania_2024": {
    "id": "steroid_mania_2024",
    "title": "Corticosteroids and mania: A systematic review",
    "url": "https://pubmed.ncbi.nlm.nih.gov/38363330/",
    "year": 2024,
    "type": "systematic_review",
    "pmid": "38363330",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "steroid_meta_2026": {
    "id": "steroid_meta_2026",
    "title": "Psychiatric Symptoms Associated with Corticosteroid Use: A Systematic Review and Meta-analysis",
    "url": "https://pubmed.ncbi.nlm.nih.gov/42365562/",
    "year": 2026,
    "type": "meta_analysis",
    "pmid": "42365562",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "fql_2024_cohort": {
    "id": "fql_2024_cohort",
    "title": "Association Between Oral Fluoroquinolones and Neuropsychiatric Events: Self-Controlled Case Series",
    "url": "https://pubmed.ncbi.nlm.nih.gov/39420659/",
    "year": 2024,
    "type": "observational_cohort",
    "pmid": "39420659",
    "doi": "10.1002/pds.70036",
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "fql_2026_cohort": {
    "id": "fql_2026_cohort",
    "title": "Fluoroquinolone-Associated Peripheral and Central Nervous System-Related Disorders: Large German Claims Cohort",
    "url": "https://pubmed.ncbi.nlm.nih.gov/41882981/",
    "year": 2026,
    "type": "observational_cohort",
    "pmid": "41882981",
    "doi": null,
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "fql_2018_va": {
    "id": "fql_2018_va",
    "title": "Fluoroquinolone-Related Neuropsychiatric Events in Hospitalized Veterans",
    "url": "https://pubmed.ncbi.nlm.nih.gov/29275962/",
    "year": 2018,
    "type": "observational_cohort",
    "pmid": "29275962",
    "doi": null,
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "contracep_jama_2016": {
    "id": "contracep_jama_2016",
    "title": "Association of Hormonal Contraception With Depression",
    "url": "https://pubmed.ncbi.nlm.nih.gov/27680324/",
    "year": 2016,
    "type": "observational_cohort",
    "pmid": "27680324",
    "doi": "10.1001/jamapsychiatry.2016.2387",
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "contracep_nma_2021": {
    "id": "contracep_nma_2021",
    "title": "Hormonal contraceptive use and depressive symptoms: network meta-analysis of randomized trials",
    "url": "https://pubmed.ncbi.nlm.nih.gov/34099098/",
    "year": 2021,
    "type": "network_meta_analysis",
    "pmid": "34099098",
    "doi": "10.1192/bjo.2021.64",
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "levet_jama_2019": {
    "id": "levet_jama_2019",
    "title": "Prediction Tools for Psychiatric Adverse Effects After Levetiracetam Prescription",
    "url": "https://jamanetwork.com/journals/jamaneurology/fullarticle/2720706",
    "year": 2019,
    "type": "observational_cohort",
    "pmid": null,
    "doi": "10.1001/jamaneurol.2018.4561",
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "levet_meta_2026": {
    "id": "levet_meta_2026",
    "title": "Neuropsychiatric Adverse Effects Associated with Levetiracetam in Adults: Systematic Review and Meta-Analysis",
    "url": "https://pubmed.ncbi.nlm.nih.gov/42149799/",
    "year": 2026,
    "type": "meta_analysis",
    "pmid": "42149799",
    "doi": null,
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "levet_rct_rev": {
    "id": "levet_rct_rev",
    "title": "Systematic review of behavioral effects of levetiracetam in adults during clinical trials",
    "url": "https://pubmed.ncbi.nlm.nih.gov/12697136/",
    "year": 2003,
    "type": "systematic_review",
    "pmid": "12697136",
    "doi": null,
    "notes": null,
    "verificationStatus": "existing_registry_citation_requires_identifier_crosscheck",
    "verifiedAt": null,
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "var_eagles_2016": {
    "id": "var_eagles_2016",
    "title": "Neuropsychiatric safety and efficacy of varenicline, bupropion, and nicotine patch (EAGLES)",
    "url": "https://pubmed.ncbi.nlm.nih.gov/27116918/",
    "year": 2016,
    "type": "randomized_trial",
    "pmid": "27116918",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  },
  "var_eagles_psych_2019": {
    "id": "var_eagles_psych_2019",
    "title": "Neuropsychiatric safety of varenicline in psychotic, anxiety and mood disorders in EAGLES",
    "url": "https://pubmed.ncbi.nlm.nih.gov/30811371/",
    "year": 2019,
    "type": "rct_secondary_analysis",
    "pmid": "30811371",
    "doi": null,
    "notes": null,
    "verificationStatus": "source_identity_checked_via_web",
    "verifiedAt": "2026-12-19",
    "bibliographyType": "peer_reviewed",
    "authorList": [],
    "noteOnMetadata": "Author list intentionally absent when not independently verified; never invent it."
  }
};

export const ADVERSE_EFFECTS_EVIDENCE_METHOD: AdverseEffectsEvidenceMethod = {
  "system": "TRPsych Evidence Design Tiers v1",
  "formalGRADE": false,
  "A": "Direct randomized trials or synthesis of randomized data for the specified outcome; not an assertion of high certainty in every subgroup.",
  "B": "Cohort, registry, case-control or post-hoc analyses; likely residual confounding, outcome ascertainment or indirectness concerns.",
  "C": "Case reports, signal detection, or mechanistic inference; cannot establish incidence or individual causation.",
  "REGULATORY": "Official national/international regulatory safety determination; not automatically equivalent to clinical study design tier.",
  "interpretationTR": "Kanıt düzeyi doğrudan sonlanıma özgüdür; bir kaynakta A düzeyindeki farklı bir sonlanımın tüm klinik iddiaları A yapması mümkün değildir.",
  "interpretationEN": "Evidence tiers are outcome-specific; randomized support for one outcome cannot automatically be transferred to every clinical claim."
};

export const PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES: AdverseEffectArticle[] = [
  {
    "slug": "glp-1-psikiyatrik-guvenlik",
    "titleTR": "GLP-1 İğneleri: Depresyon, Anksiyete ve İntihar Riski",
    "titleEN": "GLP-1 Medicines: Depression, Anxiety and Suicidality",
    "category": "metabolic",
    "canonicalPathTR": "/ilaclarin-psikiyatrik-yan-etkileri/glp-1-psikiyatrik-guvenlik",
    "canonicalPathEN": "/en/psychiatric-side-effects-of-medications/glp1-mental-health-suicidality",
    "metaTitleTR": "GLP-1 İğneleri: Depresyon, Anksiyete ve İntihar Riski | TRPsikiyatri",
    "metaTitleEN": "GLP-1 Medicines: Depression, Anxiety and Suicidality | TRPsikiyatri",
    "metaDescriptionTR": "2026 itibarıyla randomize çalışmaların birleşik analizi GLP-1 reseptör agonistlerinin depresyon, anksiyete veya intihar düşüncesi/davranışı riskini artırdığını göstermiyor.",
    "metaDescriptionEN": "As of 2026, pooled randomized evidence does not show an increased risk of depression, anxiety, or suicidal ideation/behavior with GLP-1 therapies.",
    "directAnswerTR": "2026 itibarıyla randomize çalışmaların birleşik analizi GLP-1 reseptör agonistlerinin depresyon, anksiyete veya intihar düşüncesi/davranışı riskini artırdığını göstermiyor. FDA Ocak 2026’da ilgili kilo kontrolü ürünlerinden intihar uyarısının kaldırılmasını istedi.",
    "directAnswerEN": "As of 2026, pooled randomized evidence does not show an increased risk of depression, anxiety, or suicidal ideation/behavior with GLP-1 therapies. In January 2026, the FDA requested removal of the suicidality warning from relevant weight-management products.",
    "sectionsTR": [
      {
        "heading": "Kanıtın kapsamı",
        "body": "2025 JAMA Psychiatry meta-analizi, plasebo kontrollü randomize çalışmalardaki ciddi ve ciddi olmayan psikiyatrik advers olayları değerlendirdi; anlamlı bir risk artışı bulmadı. FDA 2026 değerlendirmesinde 91 plasebo kontrollü çalışmada 107.910 katılımcıyı birleştirdi. Ayrıca 2,2 milyondan fazla kişiyi içeren Sentinel karşılaştırmasında kasıtlı kendine zarar verme riskinde artış gözlemedi."
      },
      {
        "heading": "Olası belirtiler ve ayırıcı etkenler",
        "body": "Tedavi döneminde uyku, kaygı, duygudurum veya yeme davranışı değişebilir; bu değişikliklerin ilaca nedensel olarak bağlanması için hipoglisemi, beslenme azalması, kilo değişimi, eşzamanlı ilaçlar ve önceden var olan ruhsal bozukluklar değerlendirilmelidir."
      },
      {
        "heading": "Klinik sınırlar",
        "body": "Bazı obezite RCT’leri ağır veya aktif psikiyatrik hastalığı olan kişileri dışlamıştır. Nadir olaylar, uzun dönem kullanım ve belirli yüksek riskli alt gruplarda belirsizlik sürer. Yeni başlayan intihar düşüncesi her durumda klinik değerlendirme gerektirir."
      },
      {
        "heading": "Resmî güncelleme",
        "body": "FDA’nın 13 Ocak 2026 kararı Saxenda (liraglutid), Wegovy (semaglutid) ve Zepbound (tirzepatid) üzerindeki belirli uyarıları hedefledi; farklı ürünlerin endikasyon ve etiketleri ayrı kontrol edilmelidir."
      }
    ],
    "sectionsEN": [
      {
        "heading": "Scope of evidence",
        "body": "The 2025 JAMA Psychiatry RCT meta-analysis found no meaningful increase in serious or non-serious psychiatric adverse events versus placebo. The FDA 2026 review pooled 91 placebo-controlled trials involving 107,910 people and assessed a Sentinel cohort of more than 2.2 million people without detecting increased intentional self-harm risk."
      },
      {
        "heading": "Symptoms and differential explanations",
        "body": "Mood, sleep, anxiety, appetite and eating behavior can change during treatment. Hypoglycemia, reduced intake, concurrent drugs, weight change and baseline psychiatric illness should be evaluated before assigning causality."
      },
      {
        "heading": "Clinical limitations",
        "body": "Several obesity trials excluded people with major or active psychiatric disorders. Uncommon events, long-term use and higher-risk groups remain less certain. New suicidal thoughts always warrant individual assessment."
      },
      {
        "heading": "Regulatory update",
        "body": "The FDA action dated January 13, 2026 targeted warning language on Saxenda, Wegovy and Zepbound; product-specific approvals and labels remain distinct."
      }
    ],
    "evidenceClaims": [
      {
        "key": "suicidality",
        "claimTR": "Toplu randomize veride artmış intihar riski gösterilmedi.",
        "claimEN": "No increased suicidality signal detected in pooled randomized evidence.",
        "evidenceLevel": "A",
        "confidence": "orta-yüksek",
        "limitationsTR": "Nadir olaylar ve ağır ruhsal hastalık alt grupları için belirsizlik."
      },
      {
        "key": "regulatory",
        "claimTR": "FDA Ocak 2026 uyarı kaldırma talebi.",
        "claimEN": "FDA requested label warning removal in January 2026.",
        "evidenceLevel": "REGULATORY",
        "confidence": "yüksek",
        "limitationsTR": "ABD’ye özgü düzenleyici kapsam."
      }
    ],
    "referenceIds": [
      "glp_ema_2024",
      "glp_fda_2026",
      "glp_jama_2025",
      "glp_meta_2026",
      "tirz_summit_2026"
    ],
    "seoKeywordsTR": [
      "GLP-1 depresyon",
      "Ozempic intihar riski",
      "Mounjaro anksiyete",
      "Wegovy psikiyatrik yan etki"
    ],
    "seoKeywordsEN": [
      "GLP-1 psychiatric effects",
      "GLP-1 suicidality FDA 2026",
      "GLP-1 depression meta-analysis"
    ],
    "relatedMedicationIds": [
      "olanzapine",
      "clozapine"
    ],
    "publication": {
      "public": true,
      "indexEligible": true,
      "physicianSignoff": false,
      "showEvidenceLimitations": true
    },
    "editorialNotes": "GLP-1 RA ve dual GIP/GLP-1 agonisti tirzepatid mekanistik olarak özdeş değildir; düzenleyici dilde ayrımı koru.",
    "slugEN": "glp1-mental-health-suicidality",
    "contentVersion": "2.0-DEEP-2026-12-19",
    "clinicianAbstractTR": "2026 itibarıyla randomize çalışmaların birleşik analizi GLP-1 reseptör agonistlerinin depresyon, anksiyete veya intihar düşüncesi/davranışı riskini artırdığını göstermiyor. FDA Ocak 2026’da ilgili kilo kontrolü ürünlerinden intihar uyarısının kaldırılmasını istedi. Değerlendirmede belirtilen çalışmanın örneklemi, sonlanımı ve düzenleyici kapsamı da göz önünde bulundurulmalıdır.",
    "clinicianAbstractEN": "As of 2026, pooled randomized evidence does not show an increased risk of depression, anxiety, or suicidal ideation/behavior with GLP-1 therapies. In January 2026, the FDA requested removal of the suicidality warning from relevant weight-management products. Interpretation requires attention to the studied population, outcome definition and regulatory jurisdiction.",
    "deepSectionsTR": [
      {
        "sectionId": "deep_1",
        "heading": "Sınıfı doğru tanımlamak",
        "body": "GLP-1 reseptör agonistleri (örneğin liraglutid ve semaglutid), glukoz bağımlı insülin yanıtını ve tokluk sinyallerini etkileyen metabolik tedavilerdir. Tirzepatid ise hem GIP hem GLP-1 reseptörlerine etki eden çift agonisttir; sonuçlarını doğrudan tüm GLP-1 agonistlerine veya tüm kilo kontrolü ilaçlarına genellemek uygun değildir. Obezite, tip 2 diyabet, beden algısı güçlükleri ve yeme davranışı değişiklikleri de ruhsal belirtilerle ilişkili olduğundan tedavi öncesi psikiyatrik başlangıç düzeyini belgelemek klinik yorumlamayı kolaylaştırır.",
        "sourceIds": [
          "glp_jama_2025",
          "glp_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "İntihar düşüncesi: neden uyarı değişti?",
        "body": "FDA’nın 13 Ocak 2026 güvenlik iletişimi, 91 plasebo kontrollü araştırmada 107.910 katılımcının bireysel düzeyde birleştirilmiş değerlendirmesini ve geniş gerçek yaşam analizlerini özetledi. İntihar düşüncesi/davranışı açısından artış saptanmaması üzerine belirli kilo yönetimi ürünlerindeki ilgili uyarının kaldırılmasını istedi. Bu, ilacın her hasta grubunda sıfır risk taşıdığı anlamına gelmez; verilerde olay nadirliği, takip süresi ve önceden ciddi psikiyatrik hastalığı bulunanların seçilimi önemlidir. Ürüne ve endikasyona özgü etiketin güncel sürümü yine kontrol edilmelidir.",
        "sourceIds": [
          "glp_fda_2026",
          "glp_jama_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Depresyon ve anksiyete bulguları",
        "body": "Randomize çalışma sentezleri, depresyon, anksiyete veya genel psikiyatrik advers olayların düzenli bir biçimde arttığını göstermemiştir. Bazı çalışmalarda mental sağlıkla ilişkili yaşam kalitesinde iyileşme görülmesi, tek başına doğrudan antidepresan etki kanıtı sayılamaz: kilo kaybı, işlevsellik, diyabet kontrolü ve öznel beden deneyimi değişebilir. Tedavi sırasında anksiyete veya duygudurum belirtileri ortaya çıkarsa zamansal ilişki, önceki epizodlar, eşzamanlı tedaviler ve somatik açıklamalar birlikte değerlendirilmelidir.",
        "sourceIds": [
          "glp_meta_2026",
          "glp_jama_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Ayırıcı tanı ve karıştırıcı değişkenler",
        "body": "Semptomları değerlendirirken bulantı ve yetersiz beslenme, dehidratasyon, glukoz düşüklüğü (özellikle insülin/sülfonilüre eşlik ediyorsa), hızlı kilo değişimi, uyku bozulması ve psikostimülan veya diğer psikotroplarla etkileşimli yaşam tarzı değişikliklerini gözden geçirin. Yeme bozukluğu öyküsü bulunanlarda kilo ve gıda üzerinde artmış kontrol duygusunun hastalığa özgü belirtileri maskeleyip maskelemediğini ayrıca değerlendirmek gerekir. Nedensellik değerlendirmesinde tek bir olgu anlatımı ya da spontan bildirim büyük kontrollü verinin yerine konmamalıdır.",
        "sourceIds": [
          "glp_jama_2025",
          "glp_ema_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "İlk değerlendirmede sorulacaklar",
        "body": "Tedavi başlamadan önce mevcut majör depresif epizod, bipolar bozukluk, yeme bozukluğu, önceki intihar girişimi veya aktif düşünce, uyku düzeni ve mevcut psikotrop ilaçları kaydedin. Depresyon izlemi gerekiyorsa aynı ölçüm aracıyla zamansal değişimi izlemek daha tutarlı sonuç verir; ancak bir tarama ölçeği, tek başına tanı veya güvenlilik kararı yerine geçmez. Yeni ağır belirtiler için bireysel risk değerlendirmesi ve ilgili disiplinler arası iletişim gerekir.",
        "sourceIds": [
          "glp_fda_2026",
          "glp_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Kanıt boşlukları ve araştırma yönü",
        "body": "Önemli açık sorular; bipolar bozukluk, psikotik bozukluk, ağır depresyon ve aktif yeme bozukluğuna sahip kişilerde uzun dönem etkiler; nadir güvenlik olayları; tedavinin bırakılması sonrası ruhsal değişiklikler ve ilaçlar arası karşılaştırmadır. Ayrıca yeni ilaçların obezite dışındaki popülasyonlara aktarılabilirliği farklıdır. Farmakovijilans sinyalleri hipotez üretir; gelecekteki çalışmalarda önceden tanımlanmış psikiyatrik sonuçlar, karşılaştırılabilir kontroller ve uzun takip tercih edilmelidir.",
        "sourceIds": [
          "glp_meta_2026",
          "glp_jama_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Klinik sonuç",
        "body": "Mevcut kontrollü kanıt, GLP-1 temelli tedavilerin genel olarak intihar, depresyon veya anksiyete riskini artırdığı iddiasını desteklemiyor. Psikiyatrik belirtileri olan kişilere tedavi otomatik olarak reddedilmemeli; buna karşılık yeni başlayan intihar düşüncesi veya belirgin davranış değişikliği ciddiyetle değerlendirilmelidir. Hasta bilgilendirmesinde korkutucu genellemeler yerine kanıtın düzeyi, kişisel öykü ve izlem planı öne çıkarılmalıdır.",
        "sourceIds": [
          "glp_fda_2026",
          "glp_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "deepSectionsEN": [
      {
        "sectionId": "deep_1",
        "heading": "Understanding the therapeutic class",
        "body": "GLP-1 receptor agonists, including liraglutide and semaglutide, are metabolic treatments that modify glucose-dependent insulin signaling and satiety pathways. Tirzepatide is instead a dual GIP/GLP-1 receptor agonist; evidence for one agent or indication should not be generalized automatically to the entire drug class. Obesity, type 2 diabetes, body-image distress and eating-behavior changes themselves affect mental health. Documenting baseline symptoms before a weight-management treatment therefore improves subsequent causal interpretation.",
        "sourceIds": [
          "glp_jama_2025",
          "glp_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "Suicidality: why the regulatory warning changed",
        "body": "The FDA communication of January 13, 2026 summarized a subject-level analysis involving 107,910 participants across 91 placebo-controlled trials, alongside large real-world assessments. Because no increased suicidal ideation or behavior signal was detected, the agency requested removal of the relevant warning from specified weight-management product labels. This is not proof of zero risk for every patient or subgroup. Rare-event power, follow-up duration and psychiatric exclusion criteria remain important, and the current label for each product and indication must still be checked.",
        "sourceIds": [
          "glp_fda_2026",
          "glp_jama_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Depression and anxiety findings",
        "body": "Randomized evidence syntheses have not demonstrated a consistent increase in depression, anxiety or overall psychiatric adverse events. Improvements in mental-health-related quality of life in some trials do not establish a direct antidepressant pharmacological effect: weight loss, diabetes control, function and body-image experience may all change. When anxiety or mood symptoms arise during treatment, evaluate temporal relationship, prior episodes, concurrent therapies and medical explanations together rather than inferring that the drug is necessarily causal.",
        "sourceIds": [
          "glp_meta_2026",
          "glp_jama_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Differential assessment and confounding",
        "body": "Review nausea with poor intake, dehydration, hypoglycemia (especially when insulin or sulfonylureas are co-prescribed), rapid weight change, sleep disruption and changes involving stimulants or other psychotropics. In people with a past eating disorder, apparent weight-control success may coexist with the recurrence of disorder-specific cognitions or restrictive behavior. A case narrative or spontaneous safety report is useful as a signal, but does not replace comparative controlled evidence when estimating causality or population-level risk.",
        "sourceIds": [
          "glp_jama_2025",
          "glp_ema_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Baseline assessment questions",
        "body": "Record current major depressive episodes, bipolar disorder, eating-disorder history, previous suicide attempts or active suicidal ideation, sleep pattern and psychotropic medications before treatment. If depression monitoring is clinically indicated, repeated use of the same instrument can make changes easier to interpret, but a screening score never substitutes for diagnosis or individual safety assessment. New severe symptoms require person-specific evaluation and communication between the treating specialties.",
        "sourceIds": [
          "glp_fda_2026",
          "glp_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Evidence gaps and research directions",
        "body": "Key unanswered questions include long-term outcomes in bipolar disorder, psychotic disorders, severe depression and active eating disorders; rare safety events; mental health after treatment discontinuation; and head-to-head differences among agents. Results from obesity trials may not extrapolate to other populations. Pharmacovigilance signals generate hypotheses; future research should prespecify psychiatric outcomes, use appropriate comparators and extend follow-up, particularly for people excluded from pivotal trials.",
        "sourceIds": [
          "glp_meta_2026",
          "glp_jama_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Clinical bottom line",
        "body": "Current controlled evidence does not support the broad claim that GLP-1-based treatments increase suicidality, depression or anxiety in the populations studied. Psychiatric symptoms alone should not produce an automatic prohibition, but emerging suicidal thoughts or marked behavioral changes always require careful assessment. Patient communication should emphasize the evidence, personal history and a monitoring plan rather than alarming generalizations.",
        "sourceIds": [
          "glp_fda_2026",
          "glp_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "faqsTR": [
      {
        "question": "GLP-1 ilaçları intihar riskini artırıyor mu?",
        "answer": "2026 FDA değerlendirmesi ve randomize çalışmaların birleşik sonuçları genel artış göstermedi; ağır psikiyatrik hastalık alt grupları ve nadir olaylarda belirsizlik devam eder.",
        "sourceIds": [
          "glp_fda_2026",
          "glp_jama_2025"
        ]
      },
      {
        "question": "Tirzepatid ile semaglutid aynı ilaç mı?",
        "answer": "Hayır. Tirzepatid GIP/GLP-1 çift agonist, semaglutid ise GLP-1 reseptör agonistidir; formülasyon ve endikasyonları da farklıdır.",
        "sourceIds": [
          "tirz_summit_2026"
        ]
      },
      {
        "question": "Yeni depresif belirti olursa ne yapılır?",
        "answer": "Belirtiler, intihar riski, beslenme, kan şekeri, uyku ve diğer ilaçlar birlikte değerlendirilmelidir; ağır belirtilerde hızlı profesyonel yardım gerekir.",
        "sourceIds": [
          "glp_fda_2026"
        ]
      }
    ],
    "faqsEN": [
      {
        "question": "Do GLP-1 medicines raise suicide risk?",
        "answer": "The 2026 FDA review and pooled randomized evidence did not detect an overall increase; uncertainty persists for rare events and some severe psychiatric subgroups.",
        "sourceIds": [
          "glp_fda_2026",
          "glp_jama_2025"
        ]
      },
      {
        "question": "Are tirzepatide and semaglutide the same drug?",
        "answer": "No. Tirzepatide is a dual GIP/GLP-1 agonist; semaglutide is a GLP-1 receptor agonist, with distinct formulations and indications.",
        "sourceIds": [
          "tirz_summit_2026"
        ]
      },
      {
        "question": "What if new depressive symptoms arise?",
        "answer": "Assess symptom severity, suicidality, intake, glycemia, sleep and co-medications; severe symptoms require prompt professional assessment.",
        "sourceIds": [
          "glp_fda_2026"
        ]
      }
    ],
    "clinicalSafety": {
      "notMedicalAdviceTR": "Bu içerik genel bilimsel bilgilendirmedir; bireysel tanı veya reçeteleme kararı yerine geçmez.",
      "notMedicalAdviceEN": "This evidence summary is educational and does not replace individualized clinical assessment or prescribing.",
      "urgentEvaluationTR": "Yeni intihar düşüncesi, ağır davranış değişikliği, akut konfüzyon veya psikotik belirtilerde gecikmeden klinik değerlendirme gerekir.",
      "urgentEvaluationEN": "New suicidal ideation, severe behavioral change, acute confusion or psychotic symptoms require timely clinical assessment.",
      "noAutomaticNoindexForReview": true,
      "showSourceTypeSeparately": true,
      "claimOutcomesSpecific": true
    },
    "structuredMetadata": {
      "public": true,
      "indexEligible": true,
      "physicianReviewStatus": "pending",
      "contentType": "clinical_evidence_review",
      "searchVolumeMeasured": false,
      "seoTermsAreHypotheses": true,
      "permalinkTR": "/ilaclarin-psikiyatrik-yan-etkileri/glp-1-psikiyatrik-guvenlik",
      "permalinkEN": "/en/psychiatric-side-effects-of-medications/glp1-mental-health-suicidality",
      "schemaAllowed": [
        "Article",
        "BreadcrumbList",
        "WebPage"
      ],
      "doNotAdd": [
        "fabricated_author_professor",
        "fake_reviewedBy",
        "FAQPage_schema_unless_eligible",
        "keyword_stuffing",
        "unverified_TITCK_approval"
      ],
      "editorialDate": "2026-12-19",
      "dateModifiedRule": "Use actual publication/content modification date, not build timestamp",
      "canonicalHost": "https://trpsikiyatri.com"
    },
    "searchIntentTR": {
      "primary": [
        "GLP-1 depresyon",
        "Ozempic intihar riski"
      ],
      "secondary": [
        "Mounjaro anksiyete",
        "Wegovy psikiyatrik yan etki"
      ],
      "questionKeywords": [
        "GLP-1 ilaçları intihar riskini artırıyor mu?",
        "Tirzepatid ile semaglutid aynı ilaç mı?",
        "Yeni depresif belirti olursa ne yapılır?"
      ]
    },
    "searchIntentEN": {
      "primary": [
        "GLP-1 psychiatric effects",
        "GLP-1 suicidality FDA 2026"
      ],
      "secondary": [
        "GLP-1 depression meta-analysis"
      ],
      "questionKeywords": [
        "Do GLP-1 medicines raise suicide risk?",
        "Are tirzepatide and semaglutide the same drug?",
        "What if new depressive symptoms arise?"
      ]
    },
    "claimMap": [
      {
        "claimId": "glp-1-psikiyatrik-guvenlik_suicidality",
        "claimTR": "Toplu randomize veride artmış intihar riski gösterilmedi.",
        "claimEN": "No increased suicidality signal detected in pooled randomized evidence.",
        "evidenceTier": "A",
        "confidence": "orta-yüksek",
        "limitationsTR": "Nadir olaylar ve ağır ruhsal hastalık alt grupları için belirsizlik.",
        "sourceIds": [
          "glp_jama_2025",
          "glp_meta_2026"
        ]
      },
      {
        "claimId": "glp-1-psikiyatrik-guvenlik_regulatory",
        "claimTR": "FDA Ocak 2026 uyarı kaldırma talebi.",
        "claimEN": "FDA requested label warning removal in January 2026.",
        "evidenceTier": "REGULATORY",
        "confidence": "yüksek",
        "limitationsTR": "ABD’ye özgü düzenleyici kapsam.",
        "sourceIds": [
          "glp_fda_2026",
          "glp_ema_2024"
        ]
      }
    ],
    "renderSequence": [
      "h1",
      "subheading",
      "directAnswer",
      "sections",
      "deepSections",
      "evidenceClaims",
      "clinicalSafety",
      "claimMap",
      "faqs",
      "sourceList",
      "relatedLinks"
    ]
  },
  {
    "slug": "semaglutid-ozempic-wegovy-ruhsal-etkiler",
    "titleTR": "Semaglutid (Ozempic/Wegovy): Psikiyatrik Etkiler",
    "titleEN": "Semaglutide (Ozempic/Wegovy): Psychiatric Effects",
    "category": "metabolic",
    "canonicalPathTR": "/ilaclarin-psikiyatrik-yan-etkileri/semaglutid-ozempic-wegovy-ruhsal-etkiler",
    "canonicalPathEN": "/en/psychiatric-side-effects-of-medications/semaglutide-ozempic-wegovy-mental-health",
    "metaTitleTR": "Semaglutid (Ozempic/Wegovy): Psikiyatrik Etkiler | TRPsikiyatri",
    "metaTitleEN": "Semaglutide (Ozempic/Wegovy): Psychiatric Effects | TRPsikiyatri",
    "metaDescriptionTR": "Semaglutidin depresyon ya da intihar düşüncesi riskini artırdığına ilişkin tutarlı bir randomize çalışma bulgusu yoktur.",
    "metaDescriptionEN": "Randomized semaglutide data do not show a consistent increase in depressive symptoms or suicidal ideation.",
    "directAnswerTR": "Semaglutidin depresyon ya da intihar düşüncesi riskini artırdığına ilişkin tutarlı bir randomize çalışma bulgusu yoktur. STEP çalışmalarının ikincil analizinde, ciddi psikiyatrik hastalığı bilinmeyen katılımcılarda plaseboya karşı artış saptanmadı.",
    "directAnswerEN": "Randomized semaglutide data do not show a consistent increase in depressive symptoms or suicidal ideation. A post hoc STEP analysis found no increase versus placebo among participants without known major psychopathology.",
    "sectionsTR": [
      {
        "heading": "STEP araştırmalarının gösterdiği",
        "body": "STEP 1, 2, 3 ve 5 çalışmalarının 2024 JAMA Internal Medicine analizi, PHQ-9 depresyon belirtileri ve C-SSRS intihar düşüncesi/davranışını değerlendirdi. Her iki kolda da intihar düşüncesi/davranışı bildirimi %1 veya daha düşük düzeydeydi; kollar arasında anlamlı fark saptanmadı."
      },
      {
        "heading": "Günlük uygulamada nelere dikkat etmeli?",
        "body": "Semaglutid kullanan kişide yeni başlayan anksiyete, uykusuzluk veya depresif belirtiler varsa önceden mevcut belirtiler, metabolik değişiklikler, hipoglisemi yapabilen eş tedaviler, besin alımı ve ilaç başlanma zamanı birlikte değerlendirilmelidir."
      },
      {
        "heading": "Genellenebilirlik sınırı",
        "body": "Bu bulgular aktif ağır depresyon, yüksek intihar riski veya bazı psikiyatrik hastalık öyküsü olan bütün hastalara doğrudan genellenemez. Düzenleyici kurumların 2026 güncellemesi, bireysel klinik izlemi ortadan kaldırmaz."
      }
    ],
    "sectionsEN": [
      {
        "heading": "STEP trial evidence",
        "body": "The JAMA Internal Medicine 2024 STEP 1/2/3/5 secondary analysis assessed PHQ-9 and C-SSRS outcomes. Suicidal ideation/behavior occurred in no more than 1% of participants in either arm, with no meaningful between-group difference."
      },
      {
        "heading": "Clinical interpretation",
        "body": "New anxiety, insomnia or depressed mood should trigger assessment of baseline symptoms, medication timing, other glucose-lowering drugs, nutritional intake and weight-related changes."
      },
      {
        "heading": "Generalizability",
        "body": "STEP trial populations were selected and did not fully represent patients with severe active psychopathology or high suicidality risk; individual monitoring remains important."
      }
    ],
    "evidenceClaims": [
      {
        "key": "sema_step",
        "claimTR": "STEP analizinde artmış depresif belirti veya intihar düşüncesi saptanmadı.",
        "claimEN": "STEP analyses found no increased depressive symptoms or suicidal ideation.",
        "evidenceLevel": "A",
        "confidence": "orta",
        "limitationsTR": "Post-hoc analiz ve seçilmiş çalışma popülasyonu."
      }
    ],
    "referenceIds": [
      "glp_ema_2024",
      "glp_fda_2026",
      "glp_jama_2025",
      "glp_meta_2026",
      "sema_step_2024"
    ],
    "seoKeywordsTR": [
      "Ozempic depresyon",
      "Wegovy anksiyete",
      "semaglutid intihar düşüncesi",
      "semaglutide mood"
    ],
    "seoKeywordsEN": [
      "Ozempic depression risk",
      "Wegovy suicidal ideation",
      "semaglutide STEP psychiatric safety"
    ],
    "relatedMedicationIds": [],
    "publication": {
      "public": true,
      "indexEligible": true,
      "physicianSignoff": false,
      "showEvidenceLimitations": true
    },
    "editorialNotes": "Use brand names as search aliases, not Türkiye market authorization claims.",
    "slugEN": "semaglutide-ozempic-wegovy-mental-health",
    "contentVersion": "2.0-DEEP-2026-12-19",
    "clinicianAbstractTR": "Semaglutidin depresyon ya da intihar düşüncesi riskini artırdığına ilişkin tutarlı bir randomize çalışma bulgusu yoktur. STEP çalışmalarının ikincil analizinde, ciddi psikiyatrik hastalığı bilinmeyen katılımcılarda plaseboya karşı artış saptanmadı. Değerlendirmede belirtilen çalışmanın örneklemi, sonlanımı ve düzenleyici kapsamı da göz önünde bulundurulmalıdır.",
    "clinicianAbstractEN": "Randomized semaglutide data do not show a consistent increase in depressive symptoms or suicidal ideation. A post hoc STEP analysis found no increase versus placebo among participants without known major psychopathology. Interpretation requires attention to the studied population, outcome definition and regulatory jurisdiction.",
    "deepSectionsTR": [
      {
        "sectionId": "deep_1",
        "heading": "Ürün ve endikasyon ayrımı",
        "body": "Semaglutid aynı etkin molekülü farklı endikasyon, formülasyon ve doz programlarıyla içeren ürünlerde bulunur. Ozempic ve Wegovy adları klinik kullanım açısından birbirinin yerine otomatik olarak geçmez. Psikiyatrik güvenlilik konuşulurken hangi ürünün, hangi endikasyonda ve ne kadar süredir kullanıldığı belirtilmelidir. Diyabetli bir kişide glisemik dalgalanmalar; obezite tedavisi gören bir kişide ise hızlı kilo kaybı ve beslenme davranışı klinik tabloyu etkileyebilir.",
        "sourceIds": [
          "sema_step_2024",
          "glp_fda_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "STEP araştırmalarının güçlü ve zayıf yönleri",
        "body": "STEP 1, 2, 3 ve 5 çalışmaları üzerinden yürütülen sonradan planlanmış psikiyatrik güvenlilik analizi, çalışma popülasyonunda semaglutid ile depresif belirtiler ya da intihar düşüncesi açısından belirgin artış sinyali bulmadı. Önceden planlanmış randomizasyon önemli bir güçtür; fakat psikiyatrik sonuçların bir kısmı post-hoc analizdir ve ağır/aktif ruhsal hastalık öyküsü olan bireyler çoğu protokolde dışlanmıştır. Dolayısıyla 'semaglutid her psikiyatrik hastada risksiz' sonucu çıkarılamaz.",
        "sourceIds": [
          "sema_step_2024",
          "glp_jama_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "İntihar ile ilgili yanlış çıkarımlar",
        "body": "Geçmiş spontan bildirim sayılarından doğrudan risk oranı hesaplamak yanlıştır; payda, medya etkisi, seçilerek bildirme ve eşzamanlı yaşam olayları bilinmez. FDA ve EMA değerlendirmeleri ile randomize verilerin bütününe bakmak gerekir. Bu değerlendirmeler artmış risk yönünde bir örüntü göstermediğinden, sırf semaglutid başlanmış olmasını intihar düşüncesinin nedeni ilan etmek doğru değildir; aynı şekilde ortaya çıkan düşüncenin aciliyeti hafife alınamaz.",
        "sourceIds": [
          "glp_fda_2026",
          "glp_ema_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Yeme davranışı ve ödül süreçleri",
        "body": "Semaglutid kullanımıyla iştah ve yeme düzeni değişebilir. Bunun duygudurum üzerindeki etkisi kimi kişide olumlu yaşam kalitesi algısı, kiminde bedenle ilgili artmış kaygı veya kısıtlayıcı davranışlar şeklinde görünür. Yeme bozukluğu riski bulunan kişilerde enerji alımı, kompulsif egzersiz, kusma, beden memnuniyetsizliği ve zihinsel meşguliyet ayrı takip edilmelidir. Bu olası klinik gözlemler, ilacın doğrudan yeme bozukluğu tedavisi olarak kanıtlandığı anlamına gelmez.",
        "sourceIds": [
          "glp_jama_2025",
          "sema_step_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Metabolik ve ilaçla ilgili ayırıcı değerlendirme",
        "body": "Tedavi sırasında sinirlilik, huzursuzluk veya konsantrasyon azalması bildirildiğinde hipoglisemi, yetersiz sıvı alımı, bulantı, uyku kaybı ve eşzamanlı ilaç değişikliklerini gözden geçirin. Antidepresan, stimülan ve antipsikotik kullanımındaki değişiklikler belirtilerin zamansal yorumunu zorlaştırabilir. Kan şekeri ve beslenme durumu gerektiğinde ilgili branşla birlikte değerlendirilmelidir; yeni yakınmalar için önceden belirlenmiş tek bir nedensellik varsayımıyla hareket etmeyin.",
        "sourceIds": [
          "sema_step_2024",
          "glp_fda_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Hasta iletişimi ve izlem",
        "body": "Başlangıç depresyon düzeyini, önceki duygudurum epizodlarını ve gerektiğinde intihar riskini kaydetmek yararlıdır. Hastaya yeni ve belirgin çökkünlük, yoğun anksiyete, kendine zarar verme düşünceleri veya yeme bozukluğu davranışlarında artış olduğunda sağlık profesyoneliyle hızla görüşmesi anlatılmalıdır. Rutin izlem sıklığı kişinin klinik öyküsüne ve tedavinin genel yan etki profiline göre belirlenir; herkese aynı psikiyatrik test dizisini dayatmak gerekmez.",
        "sourceIds": [
          "glp_fda_2026",
          "glp_jama_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Kanıt özeti",
        "body": "Randomize çalışmaların toplu bulguları genel psikiyatrik risk artışı lehine değildir. Bununla birlikte nadir olayları, psikiyatrik açıdan yüksek riskli grupları ve çok uzun izlem sürelerini incelemekte sınırlılıklar vardır. Hasta bakımında bu iki cümle birlikte söylenmelidir: 'Artmış risk kanıtlanmış değildir' ve 'yeni belirtiler değerlendirilir'. Özellikle internetteki tekil dramatik anlatılardan genelleme yapmaktan kaçının.",
        "sourceIds": [
          "sema_step_2024",
          "glp_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "deepSectionsEN": [
      {
        "sectionId": "deep_1",
        "heading": "Products and indications",
        "body": "Semaglutide appears in products with different indications, formulations and dosing schedules. Ozempic and Wegovy should not be treated as automatically interchangeable for clinical interpretation. Psychiatric safety discussions need to identify the exact product, indication and treatment exposure. Glycemic variability can affect symptoms in a patient with diabetes, while rapid weight loss and changed eating patterns may be relevant for a patient treated for obesity.",
        "sourceIds": [
          "sema_step_2024",
          "glp_fda_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "Strengths and limitations of STEP analyses",
        "body": "Post hoc psychiatric safety analyses across STEP 1, 2, 3 and 5 found no clear increase in depressive symptoms or suicidal ideation among trial participants receiving semaglutide. Randomized treatment allocation is a strength, but some psychiatric endpoints were examined post hoc, and many protocols excluded people with severe or active psychiatric illness. The results therefore do not establish that semaglutide is risk-free in every psychiatric population.",
        "sourceIds": [
          "sema_step_2024",
          "glp_jama_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Avoiding incorrect inferences about suicide",
        "body": "Spontaneous reports cannot be used to calculate an incidence rate because exposure denominators, media effects, selective reporting and concurrent life events are uncertain. The broader FDA and EMA reviews, together with randomized trial data, provide more informative context. They have not shown a consistent increased-risk pattern; semaglutide exposure alone should not be labeled the cause of suicidal ideation, while the clinical urgency of any suicidal thoughts must never be minimized.",
        "sourceIds": [
          "glp_fda_2026",
          "glp_ema_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Eating behavior and reward-related outcomes",
        "body": "Semaglutide may change appetite and eating routines. Mental health consequences can involve improved perceived quality of life for some people, while others may experience greater body-related anxiety or restrictive behaviors. Where an eating disorder is a concern, assess intake, compulsive exercise, purging, body dissatisfaction and cognitive preoccupation rather than weight alone. Such observations do not establish semaglutide as a proven treatment for an eating disorder.",
        "sourceIds": [
          "glp_jama_2025",
          "sema_step_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Metabolic and medication-related differential",
        "body": "When irritability, restlessness or poor concentration occur during treatment, examine hypoglycemia, inadequate fluid intake, nausea, sleep loss and concurrent medication changes. Adjustments to antidepressants, stimulants or antipsychotics can confound temporal attribution. Glycemia and nutritional status may warrant joint assessment with the treating specialty; do not start from a predetermined causal conclusion about the new symptom.",
        "sourceIds": [
          "sema_step_2024",
          "glp_fda_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Patient communication and follow-up",
        "body": "A baseline record of depressive symptoms, prior mood episodes and suicidality when indicated is useful. Patients should know to seek prompt assessment for substantial new low mood, severe anxiety, thoughts of self-harm or escalation of eating-disorder behaviors. Follow-up intensity should reflect clinical history and the broader treatment profile; an identical battery of psychiatric tests is not required for every person receiving semaglutide.",
        "sourceIds": [
          "glp_fda_2026",
          "glp_jama_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Interpretation of the total evidence",
        "body": "Pooled randomized evidence does not favor a general increase in psychiatric risk. Nonetheless, rare events, high-risk psychiatric populations and very long follow-up remain incompletely characterized. Both statements belong in practice: increased risk has not been demonstrated, and new symptoms still warrant assessment. Avoid generalizing from a single striking online case account to all users of semaglutide.",
        "sourceIds": [
          "sema_step_2024",
          "glp_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "faqsTR": [
      {
        "question": "Ozempic depresyon yapar mı?",
        "answer": "Mevcut randomize çalışma analizleri semaglutidle genel depresyon riski artışı göstermedi; bu bireysel değişikliklerin araştırılmayacağı anlamına gelmez.",
        "sourceIds": [
          "sema_step_2024"
        ]
      },
      {
        "question": "Wegovy ile Ozempic psikiyatrik bakımdan aynı mı?",
        "answer": "Molekül aynıdır, ancak endikasyon, doz ve çalışma popülasyonları farklı olduğundan sonuçlar dikkatle aktarılmalıdır.",
        "sourceIds": [
          "sema_step_2024"
        ]
      },
      {
        "question": "Semaglutid anksiyeteyi tedavi eder mi?",
        "answer": "Bazı yaşam kalitesi sonuçları olumludur fakat bu durum anksiyete bozukluğunda kanıtlanmış doğrudan bir tedavi endikasyonu oluşturmaz.",
        "sourceIds": [
          "glp_jama_2025"
        ]
      }
    ],
    "faqsEN": [
      {
        "question": "Does Ozempic cause depression?",
        "answer": "Randomized analyses have not detected a general increase in depression risk with semaglutide; individual symptom changes still need evaluation.",
        "sourceIds": [
          "sema_step_2024"
        ]
      },
      {
        "question": "Are Wegovy and Ozempic psychiatric evidence interchangeable?",
        "answer": "They contain the same molecule, but doses, indications and studied populations differ, so extrapolation requires care.",
        "sourceIds": [
          "sema_step_2024"
        ]
      },
      {
        "question": "Is semaglutide a treatment for anxiety?",
        "answer": "Some quality-of-life findings are favorable, but this does not establish a direct treatment indication for anxiety disorders.",
        "sourceIds": [
          "glp_jama_2025"
        ]
      }
    ],
    "clinicalSafety": {
      "notMedicalAdviceTR": "Bu içerik genel bilimsel bilgilendirmedir; bireysel tanı veya reçeteleme kararı yerine geçmez.",
      "notMedicalAdviceEN": "This evidence summary is educational and does not replace individualized clinical assessment or prescribing.",
      "urgentEvaluationTR": "Yeni intihar düşüncesi, ağır davranış değişikliği, akut konfüzyon veya psikotik belirtilerde gecikmeden klinik değerlendirme gerekir.",
      "urgentEvaluationEN": "New suicidal ideation, severe behavioral change, acute confusion or psychotic symptoms require timely clinical assessment.",
      "noAutomaticNoindexForReview": true,
      "showSourceTypeSeparately": true,
      "claimOutcomesSpecific": true
    },
    "structuredMetadata": {
      "public": true,
      "indexEligible": true,
      "physicianReviewStatus": "pending",
      "contentType": "clinical_evidence_review",
      "searchVolumeMeasured": false,
      "seoTermsAreHypotheses": true,
      "permalinkTR": "/ilaclarin-psikiyatrik-yan-etkileri/semaglutid-ozempic-wegovy-ruhsal-etkiler",
      "permalinkEN": "/en/psychiatric-side-effects-of-medications/semaglutide-ozempic-wegovy-mental-health",
      "schemaAllowed": [
        "Article",
        "BreadcrumbList",
        "WebPage"
      ],
      "doNotAdd": [
        "fabricated_author_professor",
        "fake_reviewedBy",
        "FAQPage_schema_unless_eligible",
        "keyword_stuffing",
        "unverified_TITCK_approval"
      ],
      "editorialDate": "2026-12-19",
      "dateModifiedRule": "Use actual publication/content modification date, not build timestamp",
      "canonicalHost": "https://trpsikiyatri.com"
    },
    "searchIntentTR": {
      "primary": [
        "Ozempic depresyon",
        "Wegovy anksiyete"
      ],
      "secondary": [
        "semaglutid intihar düşüncesi",
        "semaglutide mood"
      ],
      "questionKeywords": [
        "Ozempic depresyon yapar mı?",
        "Wegovy ile Ozempic psikiyatrik bakımdan aynı mı?",
        "Semaglutid anksiyeteyi tedavi eder mi?"
      ]
    },
    "searchIntentEN": {
      "primary": [
        "Ozempic depression risk",
        "Wegovy suicidal ideation"
      ],
      "secondary": [
        "semaglutide STEP psychiatric safety"
      ],
      "questionKeywords": [
        "Does Ozempic cause depression?",
        "Are Wegovy and Ozempic psychiatric evidence interchangeable?",
        "Is semaglutide a treatment for anxiety?"
      ]
    },
    "claimMap": [
      {
        "claimId": "semaglutid-ozempic-wegovy-ruhsal-etkiler_sema_step",
        "claimTR": "STEP analizinde artmış depresif belirti veya intihar düşüncesi saptanmadı.",
        "claimEN": "STEP analyses found no increased depressive symptoms or suicidal ideation.",
        "evidenceTier": "A",
        "confidence": "orta",
        "limitationsTR": "Post-hoc analiz ve seçilmiş çalışma popülasyonu.",
        "sourceIds": [
          "sema_step_2024",
          "glp_jama_2025"
        ]
      }
    ],
    "renderSequence": [
      "h1",
      "subheading",
      "directAnswer",
      "sections",
      "deepSections",
      "evidenceClaims",
      "clinicalSafety",
      "claimMap",
      "faqs",
      "sourceList",
      "relatedLinks"
    ]
  },
  {
    "slug": "tirzepatid-mounjaro-zepbound-psikiyatrik-etkiler",
    "titleTR": "Tirzepatid (Mounjaro/Zepbound): Ruhsal Yan Etkiler",
    "titleEN": "Tirzepatide (Mounjaro/Zepbound): Mental Health Outcomes",
    "category": "metabolic",
    "canonicalPathTR": "/ilaclarin-psikiyatrik-yan-etkileri/tirzepatid-mounjaro-zepbound-psikiyatrik-etkiler",
    "canonicalPathEN": "/en/psychiatric-side-effects-of-medications/tirzepatide-mounjaro-zepbound-mental-health",
    "metaTitleTR": "Tirzepatid (Mounjaro/Zepbound): Ruhsal Yan Etkiler | TRPsikiyatri",
    "metaTitleEN": "Tirzepatide (Mounjaro/Zepbound): Mental Health Outcomes | TRPsikiyatri",
    "metaDescriptionTR": "Tirzepatidin mevcut randomize çalışma alt analizleri, psikiyatrik yan etkiler veya intihar düşüncesinde belirgin bir artış göstermedi.",
    "metaDescriptionEN": "Available randomized trial secondary analyses of tirzepatide have not demonstrated a clear increase in psychiatric adverse events or suicidality, but patients with…",
    "directAnswerTR": "Tirzepatidin mevcut randomize çalışma alt analizleri, psikiyatrik yan etkiler veya intihar düşüncesinde belirgin bir artış göstermedi. Ancak ağır psikiyatrik hastalığı olan gruplar yeterince temsil edilmediğinden sonuç bütün hastalara genellenmemelidir.",
    "directAnswerEN": "Available randomized trial secondary analyses of tirzepatide have not demonstrated a clear increase in psychiatric adverse events or suicidality, but patients with substantial psychiatric illness are underrepresented.",
    "sectionsTR": [
      {
        "heading": "SURMOUNT verileri",
        "body": "SURMOUNT programından yaklaşık 4.056 kişinin değerlendirildiği 2026 ikincil analizde PHQ-9 ve C-SSRS kullanıldı. Çalışma, önceden belirgin psikopatolojisi olmayan kişilerdeki depresyon ve intihar düşüncesi güvenliğini inceliyor."
      },
      {
        "heading": "Semaglutid ile karşılaştırma",
        "body": "2026 geniş gerçek yaşam kohortunda tirzepatid ve semaglutid için birleşik psikiyatrik sonuçlar benzerdi. Gözlemsel eşleştirme, randomize doğrudan baş-başa etkinlik/güvenlik karşılaştırması değildir; alt grup farklılıkları dikkatle yorumlanmalıdır."
      },
      {
        "heading": "Psikiyatri konsültasyonunda",
        "body": "Tedavi sırasında gelişen duygu durumu veya davranış değişikliği, eşzamanlı ilaçlar, eşlik eden metabolik hastalıklar, yeme davranışı ve intihar riskinin standart klinik değerlendirmesiyle incelenmelidir."
      }
    ],
    "sectionsEN": [
      {
        "heading": "SURMOUNT evidence",
        "body": "A 2026 post hoc pooled analysis of approximately 4,056 SURMOUNT participants used PHQ-9 and C-SSRS to evaluate depression and suicidal ideation/behavior in patients without major known psychopathology."
      },
      {
        "heading": "Compared with semaglutide",
        "body": "A large 2026 real-world cohort reported similar composite psychiatric outcome rates for tirzepatide and semaglutide. Such adjusted observational comparisons cannot establish treatment-level causality or replace head-to-head randomized evidence."
      },
      {
        "heading": "Psychiatric assessment",
        "body": "Evaluate temporal association, co-prescribed drugs, glycemic changes, food intake, pre-existing psychiatric illness and standard suicide risk indicators when symptoms develop."
      }
    ],
    "evidenceClaims": [
      {
        "key": "tirz_surmount",
        "claimTR": "SURMOUNT ikincil analizinde belirgin risk artışı gösterilmedi.",
        "claimEN": "SURMOUNT post hoc analysis did not demonstrate a clear increase.",
        "evidenceLevel": "B",
        "confidence": "orta",
        "limitationsTR": "Belirgin psikopatolojisi olanlar sınırlı temsil edildi."
      },
      {
        "key": "tirz_vs_sema",
        "claimTR": "Gözlemsel kohortta tirzepatid ve semaglutid sonuçları benzerdi.",
        "claimEN": "Real-world psychiatric outcomes were similar for tirzepatide and semaglutide.",
        "evidenceLevel": "B",
        "confidence": "orta-düşük",
        "limitationsTR": "Karıştırıcı etken ve rezidüel yanlılık olasılığı."
      }
    ],
    "referenceIds": [
      "glp_fda_2026",
      "glp_meta_2026",
      "tirz_sema_2026",
      "tirz_summit_2026"
    ],
    "seoKeywordsTR": [
      "Mounjaro depresyon",
      "Zepbound intihar düşüncesi",
      "tirzepatid panik atak"
    ],
    "seoKeywordsEN": [
      "tirzepatide depression",
      "Mounjaro mental health",
      "Zepbound suicidality"
    ],
    "relatedMedicationIds": [],
    "publication": {
      "public": true,
      "indexEligible": true,
      "physicianSignoff": false,
      "showEvidenceLimitations": true
    },
    "editorialNotes": "Do not conflate GIP/GLP-1 dual agonism with GLP-1-only mechanism.",
    "slugEN": "tirzepatide-mounjaro-zepbound-mental-health",
    "contentVersion": "2.0-DEEP-2026-12-19",
    "clinicianAbstractTR": "Tirzepatidin mevcut randomize çalışma alt analizleri, psikiyatrik yan etkiler veya intihar düşüncesinde belirgin bir artış göstermedi. Ancak ağır psikiyatrik hastalığı olan gruplar yeterince temsil edilmediğinden sonuç bütün hastalara genellenmemelidir. Değerlendirmede belirtilen çalışmanın örneklemi, sonlanımı ve düzenleyici kapsamı da göz önünde bulundurulmalıdır.",
    "clinicianAbstractEN": "Available randomized trial secondary analyses of tirzepatide have not demonstrated a clear increase in psychiatric adverse events or suicidality, but patients with substantial psychiatric illness are underrepresented. Interpretation requires attention to the studied population, outcome definition and regulatory jurisdiction.",
    "deepSectionsTR": [
      {
        "sectionId": "deep_1",
        "heading": "Tirzepatidi diğer inkretinlerden ayırmak",
        "body": "Tirzepatid GIP/GLP-1 çift reseptör agonistidir. Semaglutid yalnızca GLP-1 reseptör agonizmasıyla tanımlanır; iki ajanı tek bir molekül gibi anlatmak bilimsel açıdan yanlıştır. Mounjaro ve Zepbound ürünleri de ülkeye ve endikasyona göre farklı düzenleyici durumlara sahiptir. Psikiyatrik güvenlilikte tüm sınıfın verilerini göz önüne almak mümkün olsa da tirzepatide özgü araştırmalarla genel sınıf verisi açıkça ayrılmalıdır.",
        "sourceIds": [
          "tirz_summit_2026",
          "glp_fda_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "SURMOUNT psikiyatrik güvenlilik analizi",
        "body": "SURMOUNT çalışmalarının post-hoc havuz analizinde, bilinen majör psikopatolojisi bulunmayan obeziteli katılımcılarda tirzepatid depresif belirti veya intihar düşüncesinde belirgin artışla ilişkili bulunmadı. Çalışmaların ağır ya da yakın dönemde kararsız psikiyatrik hastalığı olan bazı kişileri dışlaması sonuçların genellenebilirliğini kısıtlar. Bunun bir 'psikiyatrik kontrendikasyon yoktur, izlem gerekmez' mesajına dönüşmemesi önemlidir.",
        "sourceIds": [
          "tirz_summit_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Semaglutidle karşılaştırma",
        "body": "2026 gerçek yaşam kohort verisinde tirzepatid ve semaglutid kullanıcılarının bileşik psikiyatrik olay oranları genel olarak benzerdi. İkinci yılda anksiyete için sınırda bir sinyal bildirilmiş olsa da çoklu karşılaştırma ve kalan karıştırıcı değişkenler nedeniyle bu sonuç tek başına nedensellik kanıtı değildir. Gözlemsel karşılaştırmadan bir ilacın diğerine kesin psikiyatrik güvenlilik üstünlüğü atfetmek uygun olmaz.",
        "sourceIds": [
          "tirz_sema_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Bedensel belirtilerle psikiyatrik semptomların ayrımı",
        "body": "Belirgin bulantı, mide boşalmasında gecikme, yetersiz beslenme, dehidratasyon, uyku kaybı ve eşzamanlı hipoglisemi, anksiyete ya da halsizlik gibi belirtilerle karışabilir. Daha önce psikiyatrik tanısı olan kişide yeni belirtiyi yalnızca ilaca veya yalnızca temel bozukluğa bağlamak hatalıdır. Zaman çizelgesi; doz artırımları, diğer ilaç değişiklikleri, glukoz kontrolü ve stresörleri içermelidir.",
        "sourceIds": [
          "tirz_summit_2026",
          "glp_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Bipolar bozukluk ve ağır depresyon için kanıt boşluğu",
        "body": "Psikiyatrik açıdan ağır veya aktif durumların çalışmalarda yeterince temsil edilmemesi nedeniyle bipolar bozukluk, psikotik bozukluk ve ağır depresyon alt gruplarında uzun dönem güvenlilik hakkında daha az doğrudan kanıt vardır. Bu gruplar için 'zararlıdır' veya 'kanıtlanmış psikiyatrik tedavidir' biçimindeki kesin ifadelerin ikisi de veriyi aşar. Klinisyenler bireysel öyküyü ve yarar-zarar dengesini ilgili uzmanlıklarla değerlendirmelidir.",
        "sourceIds": [
          "tirz_summit_2026",
          "glp_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "İzlemde kullanılabilecek pratik yaklaşım",
        "body": "Başlangıçta duygudurum, uyku, yeme davranışı, intihar riski ve mevcut psikotropların dozlarını belgeleyin. Tedavi sırasında yeni davranış değişikliği, belirgin uykusuzluk veya işlev kaybı gelişirse biyolojik ve psikososyal açıklamaları birlikte araştırın. Beklenmedik ciddi belirtiler için ivedi klinik değerlendirme gerekir. Rutin uygulama önerisi, tirzepatide özel kanıtlanmış psikiyatrik test protokolü varmış gibi sunulmamalıdır.",
        "sourceIds": [
          "glp_fda_2026",
          "tirz_summit_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Sonuç ve araştırma ihtiyacı",
        "body": "Tirzepatidin mevcut araştırma popülasyonlarında genel psikiyatrik risk artışı gösterdiğine ilişkin güçlü bir kanıt yoktur. Birkaç alt grup ve nadir olay için kesinlik daha düşüktür. İleriye dönük çalışmaların ağır psikiyatrik eş tanıları açık biçimde tanımlaması, önceden belirlenmiş sonuçları ölçmesi ve ilaçlar arası karşılaştırmayı uzun döneme yayması gerekir. Mevcut veriyi korku veya kesin güvenlik iddiasıyla çarpıtmamak en doğru yaklaşımdır.",
        "sourceIds": [
          "tirz_sema_2026",
          "tirz_summit_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "deepSectionsEN": [
      {
        "sectionId": "deep_1",
        "heading": "Why tirzepatide deserves its own article",
        "body": "Tirzepatide acts as a dual GIP/GLP-1 receptor agonist, whereas semaglutide is a GLP-1 receptor agonist. The drugs should not be described as pharmacologically identical. Mounjaro and Zepbound also have jurisdiction- and indication-specific regulatory circumstances. General incretin evidence may provide context, but tirzepatide-specific research must remain distinct from class-level inference when discussing psychiatric safety.",
        "sourceIds": [
          "tirz_summit_2026",
          "glp_fda_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "SURMOUNT psychiatric safety analysis",
        "body": "The pooled post hoc SURMOUNT psychiatric safety analysis found no clear increase in depressive symptoms or suicidal ideation among participants with obesity who did not have known major psychopathology. Exclusion of certain people with severe or recently unstable psychiatric disorders restricts generalizability. The finding should not be simplified into a claim that psychiatric history is irrelevant or that monitoring can never be necessary.",
        "sourceIds": [
          "tirz_summit_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Comparison with semaglutide",
        "body": "A 2026 real-world cohort comparison found broadly similar composite psychiatric outcome hazards for tirzepatide and semaglutide. A nominal second-year anxiety signal requires caution because of multiple comparisons and residual confounding; it is not independent proof of causation. Observational comparisons should not be presented as demonstrating categorical psychiatric safety superiority for one medication.",
        "sourceIds": [
          "tirz_sema_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Separating physical effects from psychiatric symptoms",
        "body": "Nausea, delayed gastric emptying, reduced nutritional intake, dehydration, sleep loss and concurrent hypoglycemia can resemble anxiety or fatigue. In a patient with a psychiatric diagnosis, attributing a new symptom automatically either to the drug or to the primary disorder is unreliable. A medication and symptom timeline should include titration steps, other treatment changes, glucose control and psychosocial stressors.",
        "sourceIds": [
          "tirz_summit_2026",
          "glp_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Evidence gaps in bipolar disorder and severe depression",
        "body": "Limited representation of severe or active psychiatric illness means there is less direct long-term evidence in bipolar disorder, psychotic disorders and severe depression. Neither categorical harm nor a proven psychiatric therapeutic benefit can be inferred for these groups from current obesity trials. Clinicians should review individual history and benefit-risk context collaboratively with relevant treating teams.",
        "sourceIds": [
          "tirz_summit_2026",
          "glp_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "A practical assessment approach",
        "body": "At baseline, document mood, sleep, eating behavior, suicide risk where applicable and current psychotropic doses. During treatment, investigate new behavioral changes, pronounced insomnia or functional decline in both biological and psychosocial context. Serious unexpected symptoms warrant prompt clinical assessment. Routine practice should not be portrayed as if a tirzepatide-specific validated psychiatric screening protocol exists for everyone.",
        "sourceIds": [
          "glp_fda_2026",
          "tirz_summit_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Conclusion and research priority",
        "body": "Current research does not provide strong evidence for an overall rise in psychiatric risk with tirzepatide in studied populations. Certainty is lower in several subgroups and for uncommon events. Future prospective studies should define severe psychiatric comorbidity, prespecify outcomes and extend comparative follow-up. The defensible interpretation avoids both alarmist claims and declarations of absolute safety.",
        "sourceIds": [
          "tirz_sema_2026",
          "tirz_summit_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "faqsTR": [
      {
        "question": "Mounjaro depresyona yol açar mı?",
        "answer": "SURMOUNT post-hoc analizlerinde çalışılan popülasyonda belirgin artış görülmedi; ağır psikiyatrik hastalığı olanlara genelleme sınırlıdır.",
        "sourceIds": [
          "tirz_summit_2026"
        ]
      },
      {
        "question": "Zepbound ve Ozempic karşılaştırması doğrudan RCT mi?",
        "answer": "Burada aktarılan psikiyatrik karşılaştırma gözlemsel kohort verisidir; doğrudan randomize psikiyatrik üstünlük kanıtı olarak sunulamaz.",
        "sourceIds": [
          "tirz_sema_2026"
        ]
      },
      {
        "question": "Bipolar bozuklukta güvenlilik kesin mi?",
        "answer": "Hayır, ağır veya yakın dönemde aktif psikiyatrik hastalığı olan kişiler büyük kilo tedavisi araştırmalarında sınırlı temsil edilmiştir.",
        "sourceIds": [
          "tirz_summit_2026"
        ]
      }
    ],
    "faqsEN": [
      {
        "question": "Does Mounjaro cause depression?",
        "answer": "SURMOUNT post hoc analyses did not find a clear increase in studied participants; severe psychiatric populations were less well represented.",
        "sourceIds": [
          "tirz_summit_2026"
        ]
      },
      {
        "question": "Is a Zepbound–Ozempic psychiatric comparison a direct RCT?",
        "answer": "The psychiatric comparison cited here is observational cohort evidence, not a direct randomized demonstration of superiority.",
        "sourceIds": [
          "tirz_sema_2026"
        ]
      },
      {
        "question": "Is safety established in bipolar disorder?",
        "answer": "No; people with severe or recently active psychiatric illness were underrepresented in major weight-management trials.",
        "sourceIds": [
          "tirz_summit_2026"
        ]
      }
    ],
    "clinicalSafety": {
      "notMedicalAdviceTR": "Bu içerik genel bilimsel bilgilendirmedir; bireysel tanı veya reçeteleme kararı yerine geçmez.",
      "notMedicalAdviceEN": "This evidence summary is educational and does not replace individualized clinical assessment or prescribing.",
      "urgentEvaluationTR": "Yeni intihar düşüncesi, ağır davranış değişikliği, akut konfüzyon veya psikotik belirtilerde gecikmeden klinik değerlendirme gerekir.",
      "urgentEvaluationEN": "New suicidal ideation, severe behavioral change, acute confusion or psychotic symptoms require timely clinical assessment.",
      "noAutomaticNoindexForReview": true,
      "showSourceTypeSeparately": true,
      "claimOutcomesSpecific": true
    },
    "structuredMetadata": {
      "public": true,
      "indexEligible": true,
      "physicianReviewStatus": "pending",
      "contentType": "clinical_evidence_review",
      "searchVolumeMeasured": false,
      "seoTermsAreHypotheses": true,
      "permalinkTR": "/ilaclarin-psikiyatrik-yan-etkileri/tirzepatid-mounjaro-zepbound-psikiyatrik-etkiler",
      "permalinkEN": "/en/psychiatric-side-effects-of-medications/tirzepatide-mounjaro-zepbound-mental-health",
      "schemaAllowed": [
        "Article",
        "BreadcrumbList",
        "WebPage"
      ],
      "doNotAdd": [
        "fabricated_author_professor",
        "fake_reviewedBy",
        "FAQPage_schema_unless_eligible",
        "keyword_stuffing",
        "unverified_TITCK_approval"
      ],
      "editorialDate": "2026-12-19",
      "dateModifiedRule": "Use actual publication/content modification date, not build timestamp",
      "canonicalHost": "https://trpsikiyatri.com"
    },
    "searchIntentTR": {
      "primary": [
        "Mounjaro depresyon",
        "Zepbound intihar düşüncesi"
      ],
      "secondary": [
        "tirzepatid panik atak"
      ],
      "questionKeywords": [
        "Mounjaro depresyona yol açar mı?",
        "Zepbound ve Ozempic karşılaştırması doğrudan RCT mi?",
        "Bipolar bozuklukta güvenlilik kesin mi?"
      ]
    },
    "searchIntentEN": {
      "primary": [
        "tirzepatide depression",
        "Mounjaro mental health"
      ],
      "secondary": [
        "Zepbound suicidality"
      ],
      "questionKeywords": [
        "Does Mounjaro cause depression?",
        "Is a Zepbound–Ozempic psychiatric comparison a direct RCT?",
        "Is safety established in bipolar disorder?"
      ]
    },
    "claimMap": [
      {
        "claimId": "tirzepatid-mounjaro-zepbound-psikiyatrik-etkiler_tirz_surmount",
        "claimTR": "SURMOUNT ikincil analizinde belirgin risk artışı gösterilmedi.",
        "claimEN": "SURMOUNT post hoc analysis did not demonstrate a clear increase.",
        "evidenceTier": "B",
        "confidence": "orta",
        "limitationsTR": "Belirgin psikopatolojisi olanlar sınırlı temsil edildi.",
        "sourceIds": [
          "tirz_summit_2026",
          "tirz_sema_2026"
        ]
      },
      {
        "claimId": "tirzepatid-mounjaro-zepbound-psikiyatrik-etkiler_tirz_vs_sema",
        "claimTR": "Gözlemsel kohortta tirzepatid ve semaglutid sonuçları benzerdi.",
        "claimEN": "Real-world psychiatric outcomes were similar for tirzepatide and semaglutide.",
        "evidenceTier": "B",
        "confidence": "orta-düşük",
        "limitationsTR": "Karıştırıcı etken ve rezidüel yanlılık olasılığı.",
        "sourceIds": [
          "tirz_summit_2026",
          "tirz_sema_2026"
        ]
      }
    ],
    "renderSequence": [
      "h1",
      "subheading",
      "directAnswer",
      "sections",
      "deepSections",
      "evidenceClaims",
      "clinicalSafety",
      "claimMap",
      "faqs",
      "sourceList",
      "relatedLinks"
    ]
  },
  {
    "slug": "finasterid-depresyon-intihar-riski",
    "titleTR": "Finasterid: Depresyon, Anksiyete ve İntihar Düşüncesi",
    "titleEN": "Finasteride: Depression and Suicidal Ideation",
    "category": "dermatology",
    "canonicalPathTR": "/ilaclarin-psikiyatrik-yan-etkileri/finasterid-depresyon-intihar-riski",
    "canonicalPathEN": "/en/psychiatric-side-effects-of-medications/finasteride-depression-suicidal-ideation",
    "metaTitleTR": "Finasterid: Depresyon, Anksiyete ve İntihar Düşüncesi | TRPsikiyatri",
    "metaTitleEN": "Finasteride: Depression and Suicidal Ideation | TRPsikiyatri",
    "metaDescriptionTR": "EMA 2025 incelemesi, oral finasterid 1 mg ve 5 mg tabletler için intihar düşüncesini olası yan etki olarak doğruladı; sıklığı bilinmiyor.",
    "metaDescriptionEN": "In 2025, the EMA confirmed suicidal ideation as an adverse effect of oral finasteride 1 mg and 5 mg tablets, with unknown frequency.",
    "directAnswerTR": "EMA 2025 incelemesi, oral finasterid 1 mg ve 5 mg tabletler için intihar düşüncesini olası yan etki olarak doğruladı; sıklığı bilinmiyor. Bununla birlikte popülasyon çalışmalarının sonuçları tutarsız, bireysel nedensellik ve mutlak risk belirsizdir.",
    "directAnswerEN": "In 2025, the EMA confirmed suicidal ideation as an adverse effect of oral finasteride 1 mg and 5 mg tablets, with unknown frequency. Population studies remain mixed, so causality and absolute individual risk are uncertain.",
    "sectionsTR": [
      {
        "heading": "Resmî güvenlik değerlendirmesi",
        "body": "EMA PRAC, Mayıs 2025 değerlendirmesinde oral finasterid için intihar düşüncesini yan etki olarak tanımladı. Bildirimlerin çoğu saç dökülmesi için 1 mg kullanan kişilerden geliyordu; bu dağılım nedensellik veya gerçek insidans oranı olarak yorumlanmamalıdır."
      },
      {
        "heading": "Araştırmaların neden çeliştiği",
        "body": "Farmakovijilans analizleri bildirim fazlalığı gösterebilir; fakat spontan bildirimler nedensellik ve insidans kanıtı değildir. 2024 sistematik derleme/meta-analizinde depresyon ve intihar için istatistiksel olarak anlamlı toplu ilişki saptanmadı. 2025 UK Biobank/MR analizi de artış gözlemedi."
      },
      {
        "heading": "Klinik yaklaşım",
        "body": "Başlangıç psikiyatrik öykü, cinsel işlev, önceki depresyon ve eş zamanlı stresörler değerlendirilmelidir. Yeni depresif belirtiler veya intihar düşüncesinde zaman ilişkisi ve risk değerlendirmesi yapılmalı; resmi ürün bilgisine uygun uzman görüşüyle tedavi yeniden ele alınmalıdır."
      }
    ],
    "sectionsEN": [
      {
        "heading": "Regulatory safety review",
        "body": "EMA PRAC confirmed suicidal ideation as an adverse effect of oral finasteride tablets in May 2025, with unknown frequency; reports were concentrated among 1-mg alopecia users but do not establish population incidence."
      },
      {
        "heading": "Why evidence differs",
        "body": "Spontaneous reporting analyses detect signals, not causality or event rates. A 2024 observational meta-analysis and 2025 UK Biobank/Mendelian randomization analysis did not find a statistically significant overall association."
      },
      {
        "heading": "Clinical evaluation",
        "body": "Assess prior mood disorder, sexual symptoms, timing, psychosocial factors and suicide risk. New-onset depressive or suicidal symptoms require prompt individualized clinical review and reassessment of therapy."
      }
    ],
    "evidenceClaims": [
      {
        "key": "ema_confirmed",
        "claimTR": "EMA oral finasterid için intihar düşüncesini yan etki olarak doğruladı.",
        "claimEN": "EMA confirmed suicidal ideation as a label adverse effect.",
        "evidenceLevel": "REGULATORY",
        "confidence": "yüksek",
        "limitationsTR": "Sıklık bilinmiyor; farmakovijilans nedenselliği bireysel düzeyde doğrulamaz."
      },
      {
        "key": "obs_mixed",
        "claimTR": "Kohort ve meta-analiz bulguları tutarsızdır.",
        "claimEN": "Population and meta-analytic findings are mixed.",
        "evidenceLevel": "B",
        "confidence": "orta-düşük",
        "limitationsTR": "Endikasyon, yaş ve bildirime ilişkin yanlılık."
      }
    ],
    "referenceIds": [
      "fina_ema_2025",
      "fina_jama_2020",
      "fina_meta_2024",
      "fina_ukb_2025"
    ],
    "seoKeywordsTR": [
      "finasterid depresyon",
      "propecia intihar riski",
      "finasterid psikiyatrik yan etki"
    ],
    "seoKeywordsEN": [
      "finasteride depression risk",
      "finasteride suicidal ideation EMA",
      "post finasteride psychiatric symptoms"
    ],
    "relatedMedicationIds": [],
    "publication": {
      "public": true,
      "indexEligible": true,
      "physicianSignoff": false,
      "showEvidenceLimitations": true
    },
    "editorialNotes": null,
    "slugEN": "finasteride-depression-suicidal-ideation",
    "contentVersion": "2.0-DEEP-2026-12-19",
    "clinicianAbstractTR": "EMA 2025 incelemesi, oral finasterid 1 mg ve 5 mg tabletler için intihar düşüncesini olası yan etki olarak doğruladı; sıklığı bilinmiyor. Bununla birlikte popülasyon çalışmalarının sonuçları tutarsız, bireysel nedensellik ve mutlak risk belirsizdir. Değerlendirmede belirtilen çalışmanın örneklemi, sonlanımı ve düzenleyici kapsamı da göz önünde bulundurulmalıdır.",
    "clinicianAbstractEN": "In 2025, the EMA confirmed suicidal ideation as an adverse effect of oral finasteride 1 mg and 5 mg tablets, with unknown frequency. Population studies remain mixed, so causality and absolute individual risk are uncertain. Interpretation requires attention to the studied population, outcome definition and regulatory jurisdiction.",
    "deepSectionsTR": [
      {
        "sectionId": "deep_1",
        "heading": "Endikasyon ve doz ayrımı",
        "body": "Finasterid oral 1 mg androgenetik alopesi, 5 mg benign prostat hiperplazisi bağlamında kullanılır. Aynı etkin molekülün kullanıcı grupları yaş, ruhsal yük ve tedavi motivasyonu bakımından farklıdır. Saç kaybının psikososyal yükü, cinsel işlevle ilgili yakınmalar ve önceden mevcut depresyon klinik ilişkiyi karıştırabilir. Topikal uygulamayla oral uygulamayı aynı düzenleyici risk sınıfına sokmak da uygun değildir.",
        "sourceIds": [
          "fina_ema_2025",
          "fina_jama_2020"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "EMA 2025 kararı neyi doğruladı?",
        "body": "EMA güvenlilik incelemesi sonucunda intihar düşüncesi, oral finasterid 1 mg ve 5 mg tabletler için sıklığı bilinmeyen advers reaksiyon olarak doğrulandı. Bildirimlerin büyük kısmı 1 mg saç kaybı tedavisi bağlamındaydı. Bu kararı, tüm kullanıcılar için belli bir yüzdelik risk hesaplanmış ya da dutasterid için aynı nedensel bağ kurulmuş gibi sunmak yanlış olur. EMA, 1 mg kullanırken depresif duygudurum veya intihar düşüncesi ortaya çıktığında ilacın kesilip tıbbi yardım alınmasını tavsiye ediyor.",
        "sourceIds": [
          "fina_ema_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Farmakovijilans ve kohort verileri neden farklı?",
        "body": "Spontan bildirim sistemleri duyarlı güvenlik sinyali oluşturabilir fakat kullanım süresi ve kişi sayısı paydası, bildirim eğilimi ve medyanın etkisi değişkendir. Büyük gözlemsel kohortlar daha uygun karşılaştırma olanağı sağlar; buna karşın reçetelenme seçilimi, hastalık yükü ve tanı kayıtlarının eksikliği tümüyle giderilemez. Yeni kohort ve Mendel randomizasyonu analizlerinde belirgin artmış risk görülmemesi, EMA'nın incelemesindeki bireysel nedensellik sinyallerini otomatik geçersiz kılmaz. Kanıt kaynakları farklı sorulara yanıt verir.",
        "sourceIds": [
          "fina_jama_2020",
          "fina_ukb_2025",
          "fina_meta_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Cinsel yan etkiler ve psikososyal süreçler",
        "body": "Libido azalması veya erektil işlev yakınmaları, yaşam kalitesi ve ruhsal sıkıntıyla ilişkili olabilir. Ancak cinsel yakınmanın bulunduğu her kişide depresyonun doğrudan farmakolojik mekanizma sonucu geliştiği söylenemez. Süren yakınmalar için fiziksel değerlendirme, ilişkisel faktörler, beklenti ve kaygı süreçleri birlikte ele alınmalıdır. Kanıt ve düzenleyici iletişim, hastanın bildirdiği deneyimi küçümsemeden ama verinin ötesine geçen kesin nedensellik ifadelerinden kaçınarak sunulmalıdır.",
        "sourceIds": [
          "fina_ema_2025",
          "fina_jama_2020"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Risk konuşması ve bilgilendirilmiş karar",
        "body": "Tedavi başlamadan önce daha önceki depresyon, intihar düşüncesi, cinsel işlev, saç kaybına ilişkin sıkıntı ve kişinin beklentileri sorulabilir. Hekim, EMA uyarısını açıkça anlatmalı; aynı zamanda mutlak riskin mevcut verilerle güvenilir biçimde nicellenemediğini belirtmelidir. Tedavi sırasında belirgin ruhsal değişiklik ortaya çıkarsa acil risk değerlendirmesi gerekir. Doz, endikasyon ve ülkedeki güncel ürün bilgisi kararın ayrılmaz parçalarıdır.",
        "sourceIds": [
          "fina_ema_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Araştırmalar neyi yanıtlamıyor?",
        "body": "Genel popülasyondaki nadir olaylar, dozlar arasındaki gerçek farklar, cinsel belirtilerin aracılık rolü ve potansiyel duyarlı alt gruplar hâlâ yeterince açıklığa kavuşmadı. Prospektif, başlangıç ruhsal durumunu ölçen, uygun karşılaştırma grupları ve uzun süreli takip içeren çalışmalar daha anlamlı olacaktır. Bu nedenle mevcut literatürü 'kesin intihar yapar' ya da 'hiçbir psikiyatrik riski yoktur' biçiminde iki uç sloganla özetlemek bilimsel değildir.",
        "sourceIds": [
          "fina_meta_2024",
          "fina_ukb_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Hasta için kısa sonuç",
        "body": "Ağızdan alınan finasterid için EMA'nın ciddiye alınması gereken bir intihar düşüncesi uyarısı bulunuyor; olayın sıklığı bilinmiyor. Büyük araştırmaların tümü aynı yönde sonuç vermediği için bireysel risk önceden kesin olarak hesaplanamıyor. Yeni depresif belirtiler veya kendine zarar verme düşüncesi gelişirse gecikmeden değerlendirme yapılmalı; 1 mg saç dökülmesi tedavisinde EMA'nın durdurma ve tıbbi yardım tavsiyesi izlenmelidir.",
        "sourceIds": [
          "fina_ema_2025",
          "fina_ukb_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "deepSectionsEN": [
      {
        "sectionId": "deep_1",
        "heading": "Indication and dose distinction",
        "body": "Oral finasteride is used at different strengths for androgenetic alopecia and benign prostatic hyperplasia. These populations differ in age, psychosocial burden and treatment goals. Hair-loss distress, sexual symptoms and pre-existing depression may confound psychiatric outcome comparisons. Topical and oral formulations should not be collapsed into the same regulatory risk statement.",
        "sourceIds": [
          "fina_ema_2025",
          "fina_jama_2020"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "What the EMA 2025 decision established",
        "body": "Following a safety review, the EMA confirmed suicidal ideation as an adverse reaction to oral finasteride 1-mg and 5-mg tablets, with unknown frequency. Most reports involved 1-mg treatment for hair loss. This does not provide a reliable incidence percentage and does not establish the same causal conclusion for dutasteride. For people taking 1-mg finasteride who develop depressed mood or suicidal thoughts, the EMA advises stopping the medicine and seeking medical advice.",
        "sourceIds": [
          "fina_ema_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Why pharmacovigilance and cohort results differ",
        "body": "Spontaneous reporting systems may identify important safety signals but lack reliable exposure denominators and are affected by reporting behavior and media attention. Large cohort studies provide better comparative information, yet prescription selection, indication burden and incomplete diagnostic capture remain possible confounders. Negative cohort and Mendelian-randomization findings do not automatically invalidate the individualized safety signals assessed by regulators. The methods address different scientific questions.",
        "sourceIds": [
          "fina_jama_2020",
          "fina_ukb_2025",
          "fina_meta_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Sexual adverse effects and psychosocial pathways",
        "body": "Reduced libido or erectile problems may affect quality of life and psychological distress. Their presence does not demonstrate that every depressive symptom arises through a direct pharmacological pathway. Persistent concerns merit integrated evaluation of physical factors, relationships, expectation and anxiety. Evidence and regulatory communication should take patients' experiences seriously while avoiding causal claims stronger than the available data.",
        "sourceIds": [
          "fina_ema_2025",
          "fina_jama_2020"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Risk communication and informed decision-making",
        "body": "Before starting treatment, consider previous depression or suicidality, sexual function, distress related to hair loss and treatment expectations. Clinicians should explain the EMA warning clearly while noting that absolute risk cannot be reliably quantified from existing data. Meaningful mood changes during treatment require timely assessment, with urgency guided by suicide risk. Strength, indication and current local product information are integral to decision-making.",
        "sourceIds": [
          "fina_ema_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "What studies cannot yet resolve",
        "body": "Rare events in the general population, true dose-related differences, mediation by sexual symptoms and potentially susceptible subgroups remain inadequately resolved. Prospective studies with baseline mental-health measurement, appropriate comparators and long follow-up would be more informative. Reducing the literature to either “definitely causes suicide” or “carries no psychiatric risk at all” is scientifically unsound.",
        "sourceIds": [
          "fina_meta_2024",
          "fina_ukb_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Patient-facing takeaway",
        "body": "The EMA has issued an important suicidal-ideation warning for oral finasteride, but the frequency is unknown. Large studies do not all yield the same conclusions, and an individual's risk cannot be precisely calculated in advance. New depressive symptoms or thoughts of self-harm require prompt evaluation; for 1-mg hair-loss therapy, follow the EMA advice to stop and seek medical attention.",
        "sourceIds": [
          "fina_ema_2025",
          "fina_ukb_2025"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "faqsTR": [
      {
        "question": "Finasterid intihar düşüncesine neden olabilir mi?",
        "answer": "EMA 2025 incelemesinde oral 1 ve 5 mg tabletlerde sıklığı bilinmeyen bir advers reaksiyon olarak doğruladı.",
        "sourceIds": [
          "fina_ema_2025"
        ]
      },
      {
        "question": "Finasteridin risk yüzdesi biliniyor mu?",
        "answer": "Hayır; spontan bildirimlerden güvenilir insidans hesaplanamaz ve gözlemsel çalışmalar sonuç bakımından farklıdır.",
        "sourceIds": [
          "fina_ema_2025",
          "fina_ukb_2025"
        ]
      },
      {
        "question": "Topikal finasterid için de aynı karar geçerli mi?",
        "answer": "EMA, oral tabletlerle ilgili nedensel değerlendirmeyi topikal sprey için aynı biçimde doğrulamadı.",
        "sourceIds": [
          "fina_ema_2025"
        ]
      }
    ],
    "faqsEN": [
      {
        "question": "Can finasteride be linked to suicidal thoughts?",
        "answer": "The EMA confirmed suicidal ideation as an adverse reaction of oral 1-mg and 5-mg tablets, with unknown frequency.",
        "sourceIds": [
          "fina_ema_2025"
        ]
      },
      {
        "question": "Is the absolute risk percentage known?",
        "answer": "No; spontaneous reports do not yield reliable incidence, and observational studies have produced differing results.",
        "sourceIds": [
          "fina_ema_2025",
          "fina_ukb_2025"
        ]
      },
      {
        "question": "Does the same decision apply to topical finasteride?",
        "answer": "The EMA did not reach the same causal finding for topical finasteride spray as for oral tablets.",
        "sourceIds": [
          "fina_ema_2025"
        ]
      }
    ],
    "clinicalSafety": {
      "notMedicalAdviceTR": "Bu içerik genel bilimsel bilgilendirmedir; bireysel tanı veya reçeteleme kararı yerine geçmez.",
      "notMedicalAdviceEN": "This evidence summary is educational and does not replace individualized clinical assessment or prescribing.",
      "urgentEvaluationTR": "Yeni intihar düşüncesi, ağır davranış değişikliği, akut konfüzyon veya psikotik belirtilerde gecikmeden klinik değerlendirme gerekir.",
      "urgentEvaluationEN": "New suicidal ideation, severe behavioral change, acute confusion or psychotic symptoms require timely clinical assessment.",
      "noAutomaticNoindexForReview": true,
      "showSourceTypeSeparately": true,
      "claimOutcomesSpecific": true
    },
    "structuredMetadata": {
      "public": true,
      "indexEligible": true,
      "physicianReviewStatus": "pending",
      "contentType": "clinical_evidence_review",
      "searchVolumeMeasured": false,
      "seoTermsAreHypotheses": true,
      "permalinkTR": "/ilaclarin-psikiyatrik-yan-etkileri/finasterid-depresyon-intihar-riski",
      "permalinkEN": "/en/psychiatric-side-effects-of-medications/finasteride-depression-suicidal-ideation",
      "schemaAllowed": [
        "Article",
        "BreadcrumbList",
        "WebPage"
      ],
      "doNotAdd": [
        "fabricated_author_professor",
        "fake_reviewedBy",
        "FAQPage_schema_unless_eligible",
        "keyword_stuffing",
        "unverified_TITCK_approval"
      ],
      "editorialDate": "2026-12-19",
      "dateModifiedRule": "Use actual publication/content modification date, not build timestamp",
      "canonicalHost": "https://trpsikiyatri.com"
    },
    "searchIntentTR": {
      "primary": [
        "finasterid depresyon",
        "propecia intihar riski"
      ],
      "secondary": [
        "finasterid psikiyatrik yan etki"
      ],
      "questionKeywords": [
        "Finasterid intihar düşüncesine neden olabilir mi?",
        "Finasteridin risk yüzdesi biliniyor mu?",
        "Topikal finasterid için de aynı karar geçerli mi?"
      ]
    },
    "searchIntentEN": {
      "primary": [
        "finasteride depression risk",
        "finasteride suicidal ideation EMA"
      ],
      "secondary": [
        "post finasteride psychiatric symptoms"
      ],
      "questionKeywords": [
        "Can finasteride be linked to suicidal thoughts?",
        "Is the absolute risk percentage known?",
        "Does the same decision apply to topical finasteride?"
      ]
    },
    "claimMap": [
      {
        "claimId": "finasterid-depresyon-intihar-riski_ema_confirmed",
        "claimTR": "EMA oral finasterid için intihar düşüncesini yan etki olarak doğruladı.",
        "claimEN": "EMA confirmed suicidal ideation as a label adverse effect.",
        "evidenceTier": "REGULATORY",
        "confidence": "yüksek",
        "limitationsTR": "Sıklık bilinmiyor; farmakovijilans nedenselliği bireysel düzeyde doğrulamaz.",
        "sourceIds": [
          "fina_ema_2025"
        ]
      },
      {
        "claimId": "finasterid-depresyon-intihar-riski_obs_mixed",
        "claimTR": "Kohort ve meta-analiz bulguları tutarsızdır.",
        "claimEN": "Population and meta-analytic findings are mixed.",
        "evidenceTier": "B",
        "confidence": "orta-düşük",
        "limitationsTR": "Endikasyon, yaş ve bildirime ilişkin yanlılık.",
        "sourceIds": [
          "fina_meta_2024",
          "fina_ukb_2025",
          "fina_jama_2020"
        ]
      }
    ],
    "renderSequence": [
      "h1",
      "subheading",
      "directAnswer",
      "sections",
      "deepSections",
      "evidenceClaims",
      "clinicalSafety",
      "claimMap",
      "faqs",
      "sourceList",
      "relatedLinks"
    ]
  },
  {
    "slug": "izotretinoin-ruhsal-yan-etkiler",
    "titleTR": "İzotretinoin (Roaccutane): Depresyon ve İntihar Riski",
    "titleEN": "Isotretinoin: Depression and Suicide Risk",
    "category": "dermatology",
    "canonicalPathTR": "/ilaclarin-psikiyatrik-yan-etkileri/izotretinoin-ruhsal-yan-etkiler",
    "canonicalPathEN": "/en/psychiatric-side-effects-of-medications/isotretinoin-depression-suicide-risk",
    "metaTitleTR": "İzotretinoin (Roaccutane): Depresyon ve İntihar Riski | TRPsikiyatri",
    "metaTitleEN": "Isotretinoin: Depression and Suicide Risk | TRPsikiyatri",
    "metaDescriptionTR": "Büyük meta-analizlerde izotretinoin kullanımının toplum düzeyinde intihar veya psikiyatrik bozukluk riskini artırdığı gösterilmedi.",
    "metaDescriptionEN": "Large pooled analyses have not demonstrated an increased population-level risk of suicide or psychiatric disorders with isotretinoin.",
    "directAnswerTR": "Büyük meta-analizlerde izotretinoin kullanımının toplum düzeyinde intihar veya psikiyatrik bozukluk riskini artırdığı gösterilmedi. Ancak bireysel psikiyatrik belirtiler bildiriliyor ve MHRA ruh sağlığının tedavi öncesi ve sırasında değerlendirilmesini öneriyor.",
    "directAnswerEN": "Large pooled analyses have not demonstrated an increased population-level risk of suicide or psychiatric disorders with isotretinoin. Individual mental health events are nevertheless reported, and the MHRA recommends assessment and monitoring.",
    "sectionsTR": [
      {
        "heading": "Epidemiyolojik kanıt",
        "body": "JAMA Dermatology 2024 meta-analizi 24 çalışmada yaklaşık 1,63 milyon kişiyi kapsadı; toplu veride intihar veya psikiyatrik bozukluk riskinde artış göstermedi. Aknenin kendisi de depresyon ve sosyal sıkıntıyla ilişkili olduğundan endikasyon yanlılığı önemli bir güçlük oluşturur."
      },
      {
        "heading": "Düzenleyici denetim",
        "body": "MHRA 2023’ten başlayarak psikiyatrik ve cinsel yan etkilere yönelik bilgilendirme, başlangıç değerlendirmesi ve takip önlemlerini güçlendirdi. Ocak 2026’da uygulama ayrıntıları güncellenirken ruh sağlığı izlemi korunmuştur."
      },
      {
        "heading": "Pratik ayrım",
        "body": "Akne şiddeti, önceki depresyon, uyku/anksiyete belirtileri ve ilaç başlangıç zamanlaması kaydedilmelidir. Yeni şiddetli ruhsal belirtiyi yalnız ilaçtan veya yalnız akneden kaynaklanıyor diye varsaymadan değerlendirmek gerekir."
      }
    ],
    "sectionsEN": [
      {
        "heading": "Population evidence",
        "body": "A 2024 JAMA Dermatology meta-analysis of 24 studies and roughly 1.63 million participants did not find a population-level increase in suicide or psychiatric disorders. Severe acne itself may confound observed mental health outcomes."
      },
      {
        "heading": "Regulatory monitoring",
        "body": "MHRA strengthened mental health and sexual safety counselling, baseline evaluation and follow-up measures from 2023, and refined operational requirements in 2026 while maintaining mental health monitoring."
      },
      {
        "heading": "Clinical interpretation",
        "body": "Assess acne severity, mood history, symptom timing and other stressors. New severe psychiatric symptoms require evaluation without presuming either drug causation or benignity."
      }
    ],
    "evidenceClaims": [
      {
        "key": "pop_iso",
        "claimTR": "Toplu epidemiyolojik analizde nüfus düzeyinde artış gösterilmedi.",
        "claimEN": "Pooled studies show no population-level increase.",
        "evidenceLevel": "B",
        "confidence": "orta",
        "limitationsTR": "Gözlemsel yanlılık, seçilim, heterojenlik."
      },
      {
        "key": "mhra_monitor",
        "claimTR": "MHRA ruhsal değerlendirme ve izlemi sürdürür.",
        "claimEN": "MHRA maintains mental health evaluation and follow-up.",
        "evidenceLevel": "REGULATORY",
        "confidence": "yüksek",
        "limitationsTR": "Bir ülkenin reçete koşulları diğerine doğrudan taşınamaz."
      }
    ],
    "referenceIds": [
      "iso_cohort_2022",
      "iso_jama_2024",
      "iso_mhra_2026"
    ],
    "seoKeywordsTR": [
      "roaccutane depresyon",
      "izotretinoin intihar riski",
      "akne ilacı ruhsal yan etkiler"
    ],
    "seoKeywordsEN": [
      "isotretinoin depression meta-analysis",
      "Roaccutane suicide risk",
      "isotretinoin psychiatric safety"
    ],
    "relatedMedicationIds": [],
    "publication": {
      "public": true,
      "indexEligible": true,
      "physicianSignoff": false,
      "showEvidenceLimitations": true
    },
    "editorialNotes": null,
    "slugEN": "isotretinoin-depression-suicide-risk",
    "contentVersion": "2.0-DEEP-2026-12-19",
    "clinicianAbstractTR": "Büyük meta-analizlerde izotretinoin kullanımının toplum düzeyinde intihar veya psikiyatrik bozukluk riskini artırdığı gösterilmedi. Ancak bireysel psikiyatrik belirtiler bildiriliyor ve MHRA ruh sağlığının tedavi öncesi ve sırasında değerlendirilmesini öneriyor. Değerlendirmede belirtilen çalışmanın örneklemi, sonlanımı ve düzenleyici kapsamı da göz önünde bulundurulmalıdır.",
    "clinicianAbstractEN": "Large pooled analyses have not demonstrated an increased population-level risk of suicide or psychiatric disorders with isotretinoin. Individual mental health events are nevertheless reported, and the MHRA recommends assessment and monitoring. Interpretation requires attention to the studied population, outcome definition and regulatory jurisdiction.",
    "deepSectionsTR": [
      {
        "sectionId": "deep_1",
        "heading": "Akne hastalığının kendisi ve psikolojik yük",
        "body": "Şiddetli akne yalnızca deri hastalığı değildir; özgüven, sosyal yaşam, beden imgesi ve depresif belirtilerle ilişkilidir. İzotretinoin çoğu kez ağır veya dirençli aknede verildiğinden tedavi alanlarla almayanların başlangıç psikolojik yükü eşit olmayabilir. Bir tedavinin ardından duygudurumun düzelmesi de kötüleşmesi de tek başına ilaç nedenselliğini kanıtlamaz. Klinik değerlendirmede aknenin şiddeti, önceki depresyon, yaşam olayları ve eşzamanlı tedaviler birlikte ele alınmalıdır.",
        "sourceIds": [
          "iso_jama_2024",
          "iso_cohort_2022"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "Büyük meta-analizin sonucu",
        "body": "2024 JAMA Dermatology meta-analizi 24 çalışmada yaklaşık 1,63 milyon katılımcıyı bir araya getirdi; nüfus düzeyinde izotretinoin kullanımını intihar girişimi veya genel psikiyatrik bozukluk riskinde artışla ilişkili bulmadı. Bununla birlikte çalışmaların çoğu gözlemsel nitelikteydi; tedavi seçilimi ve psikiyatrik kayıtların doğruluğu belirsizlik yaratır. 'Ortalamada artış yok' sonucu duyarlı bir bireyde olay gelişmeyeceğinin garantisi değildir.",
        "sourceIds": [
          "iso_jama_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Düzenleyici yaklaşım neden daha ihtiyatlı?",
        "body": "MHRA, psikiyatrik ve cinsel yan etkiler hakkındaki güvenlik endişeleri nedeniyle izotretinoin reçetelenmesinde bilgilendirme ve izlem önlemlerini sürdürmektedir. Düzenleyici kurumun görevi yalnızca popülasyon ortalamasına bakmak değil, ciddi fakat seyrek olabilecek olayları önlemektir. Bir meta-analizin genel olarak güven verici olması, ruhsal durumun hiç sorgulanmaması gerektiği anlamına gelmez. Yerel ruhsat ve uygulama koşullarına uygun hareket edilmelidir.",
        "sourceIds": [
          "iso_mhra_2026",
          "iso_jama_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Tedavi öncesi klinik çerçeve",
        "body": "Başlangıç depresif belirtileri, bipolar bozukluk veya psikoz öyküsü, özkıyım riski, uyku ve madde kullanımı değerlendirilmelidir. Bu bilgiler bir 'zorunlu tek test' olarak değil, ileride gelişebilecek değişikliklerin klinik yorumunu güçlendiren başlangıç profili olarak kullanılabilir. Hastanın akne ile ilgili işlev kaybını, sosyal çekinmesini ve tedavi beklentilerini kaydetmek de önemlidir. Aile veya yakın gözlemi, ancak hastanın onayı ve uygun mahremiyet çerçevesinde değerlidir.",
        "sourceIds": [
          "iso_mhra_2026",
          "iso_cohort_2022"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Tedavi sırasında ortaya çıkan belirtiler",
        "body": "Yeni çökkünlük, irritabilite, ağır uykusuzluk, anksiyete, davranış değişikliği veya kendine zarar verme düşüncesi gelişirse belirtilerin şiddeti ve zamansal seyri incelenmelidir. Akne seyrinin iyileşmesi ya da kötüleşmesi, uyku ve psikososyal olaylar birlikte kaydedilmelidir. Ciddi ruhsal belirtilerde ilgili dermatoloji ve ruh sağlığı ekiplerinin gecikmeden iletişimi gerekir; ilaçla ilgili kararlar klinik risk değerlendirmesine dayanmalıdır.",
        "sourceIds": [
          "iso_mhra_2026",
          "iso_jama_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Nedenselliği anlamak neden güç?",
        "body": "İzotretinoin çalışmaları arasında akne şiddeti, tedaviye erişim, geçmiş psikiyatrik tanı, yaş ve takip süresi farklıdır. Sağlık sistemine başvuru veya tanı kodu, tam klinik görüşmeye eşdeğer değildir. Bazı kişiler tedaviyle sosyal yaşamında iyileşme bildirirken bazıları zaman içinde kötüleşebilir. Farmakovijilans olaylarını, randomize olmayan kohortları ve bireysel başvuruları aynı kanıt türüymüş gibi birleştirmeyin.",
        "sourceIds": [
          "iso_jama_2024",
          "iso_cohort_2022"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Dengeli klinik sonuç",
        "body": "Mevcut büyük ölçekli veriler izotretinoinin popülasyon genelinde intihar ve depresyon riskini artırdığını göstermiyor; buna rağmen ruhsal değişiklikleri izleme gerekliliği ortadan kalkmış değildir. Önemli olan etkin akne tedavisini gereksiz korkuyla engellemeden, klinik öyküyü ve yeni belirtileri ciddiye alan izlem sağlamaktır. Hasta için anlaşılır bir izlem ve başvuru planı oluşturmak hem dermatolojik hem psikiyatrik yarara hizmet eder.",
        "sourceIds": [
          "iso_jama_2024",
          "iso_mhra_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "deepSectionsEN": [
      {
        "sectionId": "deep_1",
        "heading": "The mental health burden of acne itself",
        "body": "Severe acne is associated with impaired self-esteem, social functioning, body image and depressive symptoms. Because isotretinoin is often used for severe or treatment-resistant disease, patients receiving it may differ psychologically from untreated comparators at baseline. Either mood improvement or mood deterioration during treatment does not independently establish drug causality. Assess acne severity, prior depression, life events and concurrent therapies together.",
        "sourceIds": [
          "iso_jama_2024",
          "iso_cohort_2022"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "What the large meta-analysis found",
        "body": "A 2024 JAMA Dermatology meta-analysis pooled 24 studies involving about 1.63 million participants and did not find a population-level increase in suicide attempts or overall psychiatric disorders among isotretinoin users. Much of the evidence was observational, so treatment selection and diagnostic recording remain limitations. A lack of average association does not guarantee that an adverse event cannot occur in a susceptible individual.",
        "sourceIds": [
          "iso_jama_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Why regulators still require caution",
        "body": "The MHRA continues risk-minimization requirements around isotretinoin in light of suspected psychiatric and sexual adverse effects. Regulators must consider potentially serious but uncommon events, not solely average population associations. A generally reassuring meta-analysis does not mean that mental health should never be assessed. Local authorization and prescribing requirements still apply.",
        "sourceIds": [
          "iso_mhra_2026",
          "iso_jama_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Pre-treatment psychiatric context",
        "body": "Assess baseline depressive symptoms, a history of bipolar disorder or psychosis, suicide risk, sleep and substance use as clinically indicated. The purpose is not to impose one universal test, but to create a meaningful baseline for interpreting subsequent changes. Document acne-related functional impairment, social withdrawal and treatment expectations as well. Family observations can be useful when consent and confidentiality are respected.",
        "sourceIds": [
          "iso_mhra_2026",
          "iso_cohort_2022"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Symptoms emerging during treatment",
        "body": "If new low mood, irritability, severe insomnia, anxiety, behavioral changes or self-harm thoughts emerge, assess severity and timing. Record the acne trajectory, sleep changes and psychosocial events together. Serious psychiatric symptoms require prompt coordination between dermatology and mental health services; treatment decisions should be guided by individual clinical risk rather than automatic attribution.",
        "sourceIds": [
          "iso_mhra_2026",
          "iso_jama_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Why causality remains difficult",
        "body": "Studies differ in acne severity, access to treatment, prior psychiatric diagnosis, age and follow-up. A recorded diagnostic code or health-care visit is not equivalent to a structured clinical interview. Some patients improve socially after acne treatment while others experience deterioration. Spontaneous reports, nonrandomized cohorts and individual clinical presentations should not be combined as though they provide identical levels of causal evidence.",
        "sourceIds": [
          "iso_jama_2024",
          "iso_cohort_2022"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Balanced clinical bottom line",
        "body": "Large-scale evidence does not show a population-wide increase in suicidality or depression attributable to isotretinoin, yet it does not remove the need to monitor meaningful mental-health changes. Effective acne treatment should not be withheld solely through alarm, nor should emerging symptoms be dismissed. An understandable monitoring and escalation plan can support both dermatological and psychiatric care.",
        "sourceIds": [
          "iso_jama_2024",
          "iso_mhra_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "faqsTR": [
      {
        "question": "İzotretinoin depresyon riskini artırır mı?",
        "answer": "Büyük gözlemsel meta-analiz popülasyon düzeyinde artış göstermedi; yeni bireysel belirtiler yine değerlendirilmelidir.",
        "sourceIds": [
          "iso_jama_2024"
        ]
      },
      {
        "question": "İzotretinoin başlanmadan psikiyatrik değerlendirme gerekir mi?",
        "answer": "Önceden ruhsal hastalık ve yeni semptomları izleme planı, MHRA güvenlik yaklaşımıyla uyumludur.",
        "sourceIds": [
          "iso_mhra_2026"
        ]
      },
      {
        "question": "Akne depresyona katkı sağlar mı?",
        "answer": "Evet, hastalık yükü ruhsal belirtilerle ilişkili olabilir ve ilaçla ilgili nedensel yorumda karıştırıcıdır.",
        "sourceIds": [
          "iso_cohort_2022"
        ]
      }
    ],
    "faqsEN": [
      {
        "question": "Does isotretinoin increase depression risk?",
        "answer": "A large meta-analysis did not find a population-level increase; new individual symptoms still warrant assessment.",
        "sourceIds": [
          "iso_jama_2024"
        ]
      },
      {
        "question": "Should mental health be reviewed before starting isotretinoin?",
        "answer": "Reviewing mental-health history and planning symptom monitoring are consistent with the MHRA safety approach.",
        "sourceIds": [
          "iso_mhra_2026"
        ]
      },
      {
        "question": "Can acne itself contribute to depression?",
        "answer": "Yes; acne burden may contribute to mental-health symptoms and confound attribution of symptoms during treatment.",
        "sourceIds": [
          "iso_cohort_2022"
        ]
      }
    ],
    "clinicalSafety": {
      "notMedicalAdviceTR": "Bu içerik genel bilimsel bilgilendirmedir; bireysel tanı veya reçeteleme kararı yerine geçmez.",
      "notMedicalAdviceEN": "This evidence summary is educational and does not replace individualized clinical assessment or prescribing.",
      "urgentEvaluationTR": "Yeni intihar düşüncesi, ağır davranış değişikliği, akut konfüzyon veya psikotik belirtilerde gecikmeden klinik değerlendirme gerekir.",
      "urgentEvaluationEN": "New suicidal ideation, severe behavioral change, acute confusion or psychotic symptoms require timely clinical assessment.",
      "noAutomaticNoindexForReview": true,
      "showSourceTypeSeparately": true,
      "claimOutcomesSpecific": true
    },
    "structuredMetadata": {
      "public": true,
      "indexEligible": true,
      "physicianReviewStatus": "pending",
      "contentType": "clinical_evidence_review",
      "searchVolumeMeasured": false,
      "seoTermsAreHypotheses": true,
      "permalinkTR": "/ilaclarin-psikiyatrik-yan-etkileri/izotretinoin-ruhsal-yan-etkiler",
      "permalinkEN": "/en/psychiatric-side-effects-of-medications/isotretinoin-depression-suicide-risk",
      "schemaAllowed": [
        "Article",
        "BreadcrumbList",
        "WebPage"
      ],
      "doNotAdd": [
        "fabricated_author_professor",
        "fake_reviewedBy",
        "FAQPage_schema_unless_eligible",
        "keyword_stuffing",
        "unverified_TITCK_approval"
      ],
      "editorialDate": "2026-12-19",
      "dateModifiedRule": "Use actual publication/content modification date, not build timestamp",
      "canonicalHost": "https://trpsikiyatri.com"
    },
    "searchIntentTR": {
      "primary": [
        "roaccutane depresyon",
        "izotretinoin intihar riski"
      ],
      "secondary": [
        "akne ilacı ruhsal yan etkiler"
      ],
      "questionKeywords": [
        "İzotretinoin depresyon riskini artırır mı?",
        "İzotretinoin başlanmadan psikiyatrik değerlendirme gerekir mi?",
        "Akne depresyona katkı sağlar mı?"
      ]
    },
    "searchIntentEN": {
      "primary": [
        "isotretinoin depression meta-analysis",
        "Roaccutane suicide risk"
      ],
      "secondary": [
        "isotretinoin psychiatric safety"
      ],
      "questionKeywords": [
        "Does isotretinoin increase depression risk?",
        "Should mental health be reviewed before starting isotretinoin?",
        "Can acne itself contribute to depression?"
      ]
    },
    "claimMap": [
      {
        "claimId": "izotretinoin-ruhsal-yan-etkiler_pop_iso",
        "claimTR": "Toplu epidemiyolojik analizde nüfus düzeyinde artış gösterilmedi.",
        "claimEN": "Pooled studies show no population-level increase.",
        "evidenceTier": "B",
        "confidence": "orta",
        "limitationsTR": "Gözlemsel yanlılık, seçilim, heterojenlik.",
        "sourceIds": [
          "iso_jama_2024",
          "iso_cohort_2022"
        ]
      },
      {
        "claimId": "izotretinoin-ruhsal-yan-etkiler_mhra_monitor",
        "claimTR": "MHRA ruhsal değerlendirme ve izlemi sürdürür.",
        "claimEN": "MHRA maintains mental health evaluation and follow-up.",
        "evidenceTier": "REGULATORY",
        "confidence": "yüksek",
        "limitationsTR": "Bir ülkenin reçete koşulları diğerine doğrudan taşınamaz.",
        "sourceIds": [
          "iso_mhra_2026"
        ]
      }
    ],
    "renderSequence": [
      "h1",
      "subheading",
      "directAnswer",
      "sections",
      "deepSections",
      "evidenceClaims",
      "clinicalSafety",
      "claimMap",
      "faqs",
      "sourceList",
      "relatedLinks"
    ]
  },
  {
    "slug": "montelukast-kabus-depresyon-anksiyete",
    "titleTR": "Montelukast (Singulair): Kabus, Anksiyete ve Duygudurum",
    "titleEN": "Montelukast: Nightmares, Anxiety and Mood Effects",
    "category": "respiratory",
    "canonicalPathTR": "/ilaclarin-psikiyatrik-yan-etkileri/montelukast-kabus-depresyon-anksiyete",
    "canonicalPathEN": "/en/psychiatric-side-effects-of-medications/montelukast-nightmares-anxiety",
    "metaTitleTR": "Montelukast (Singulair): Kabus, Anksiyete ve Duygudurum | TRPsikiyatri",
    "metaTitleEN": "Montelukast: Nightmares, Anxiety and Mood Effects | TRPsikiyatri",
    "metaDescriptionTR": "Montelukast için kabus, uykusuzluk, anksiyete, duygudurum değişikliği ve bazı ciddi psikiyatrik olay bildirimleri vardır.",
    "metaDescriptionEN": "Montelukast has been linked to reports of nightmares, insomnia, anxiety, mood changes and rare serious psychiatric events.",
    "directAnswerTR": "Montelukast için kabus, uykusuzluk, anksiyete, duygudurum değişikliği ve bazı ciddi psikiyatrik olay bildirimleri vardır. FDA 2020’de kutulu ruh sağlığı uyarısı ekledi; gözlemsel çalışmalarda bulgular yaş ve sonlanıma göre değişir.",
    "directAnswerEN": "Montelukast has been linked to reports of nightmares, insomnia, anxiety, mood changes and rare serious psychiatric events. The FDA added a boxed mental health warning in 2020; observational evidence varies by population and outcome.",
    "sectionsTR": [
      {
        "heading": "Güvenlik sinyali",
        "body": "FDA 2020 uyarısı ciddi nöropsikiyatrik belirtiler ve ilacı kestikten sonra bildirilen olayları içerir. Alerjik rinitte kullanımın alternatif tedavilere göre daha kısıtlı değerlendirilmesi önerilir."
      },
      {
        "heading": "Araştırma bulguları",
        "body": "2022 JAMA Network Open kohortu montelukast başlanan kişilerde özellikle anksiyete ve insomnia tanılarında artmış olasılık bildirdi. 2023 sistematik derleme çocuklar, erişkinler ve yaşlılar arasında tutarsız sonuçlar ve belirgin heterojenlik vurguladı."
      },
      {
        "heading": "Klinik kullanım",
        "body": "Yeni kabus, ajitasyon, kaygı veya davranış değişikliğinde başlangıç zamanı, endikasyon, birlikte kullanılan ilaçlar ve ruhsal öykü değerlendirilir. Şiddetli belirti ve intihar düşüncesi acil klinik değerlendirme gerektirir."
      }
    ],
    "sectionsEN": [
      {
        "heading": "Safety signal",
        "body": "The FDA 2020 boxed warning covers serious neuropsychiatric events including events reported after stopping montelukast, and recommends restricting allergic-rhinitis use when alternatives are suitable."
      },
      {
        "heading": "Study results",
        "body": "A 2022 matched EHR study found higher odds of anxiety and insomnia diagnoses following montelukast initiation; a 2023 systematic review highlighted differences by age and outcome and heterogeneous findings."
      },
      {
        "heading": "Clinical approach",
        "body": "Assess new nightmares, agitation or mood changes against the timing of treatment, comedications and prior psychiatric history. Severe symptoms or suicidality warrant immediate clinical evaluation."
      }
    ],
    "evidenceClaims": [
      {
        "key": "boxed",
        "claimTR": "FDA ciddi psikiyatrik olaylar için kutulu uyarı ekledi.",
        "claimEN": "FDA added a boxed mental health warning.",
        "evidenceLevel": "REGULATORY",
        "confidence": "yüksek",
        "limitationsTR": "Spontan bildirimler olay sıklığını tek başına belirlemez."
      },
      {
        "key": "cohort",
        "claimTR": "Anksiyete/insomnia için bazı kohortlarda artmış ilişki görülür.",
        "claimEN": "Some cohorts show increased anxiety/insomnia diagnoses.",
        "evidenceLevel": "B",
        "confidence": "orta",
        "limitationsTR": "Klinik tanı kodu, seçilim, endikasyon yanlılığı."
      }
    ],
    "referenceIds": [
      "mont_fda_2020",
      "mont_jama_2022",
      "mont_sys_2023"
    ],
    "seoKeywordsTR": [
      "montelukast kabus",
      "singulair depresyon",
      "astım ilacı psikolojik yan etkiler"
    ],
    "seoKeywordsEN": [
      "montelukast nightmares",
      "Singulair boxed warning psychiatric",
      "montelukast anxiety insomnia"
    ],
    "relatedMedicationIds": [],
    "publication": {
      "public": true,
      "indexEligible": true,
      "physicianSignoff": false,
      "showEvidenceLimitations": true
    },
    "editorialNotes": null,
    "slugEN": "montelukast-nightmares-anxiety",
    "contentVersion": "2.0-DEEP-2026-12-19",
    "clinicianAbstractTR": "Montelukast için kabus, uykusuzluk, anksiyete, duygudurum değişikliği ve bazı ciddi psikiyatrik olay bildirimleri vardır. FDA 2020’de kutulu ruh sağlığı uyarısı ekledi; gözlemsel çalışmalarda bulgular yaş ve sonlanıma göre değişir. Değerlendirmede belirtilen çalışmanın örneklemi, sonlanımı ve düzenleyici kapsamı da göz önünde bulundurulmalıdır.",
    "clinicianAbstractEN": "Montelukast has been linked to reports of nightmares, insomnia, anxiety, mood changes and rare serious psychiatric events. The FDA added a boxed mental health warning in 2020; observational evidence varies by population and outcome. Interpretation requires attention to the studied population, outcome definition and regulatory jurisdiction.",
    "deepSectionsTR": [
      {
        "sectionId": "deep_1",
        "heading": "Neden psikiyatriyi ilgilendiriyor?",
        "body": "Montelukast astım ve alerjik rinit bağlamında kullanılan bir lökotrien reseptör antagonistidir. Kabuslar, yoğun rüyalar, uykusuzluk, anksiyete, ajitasyon, davranış değişiklikleri ve nadiren kendine zarar verme düşünceleri nedeniyle psikiyatrik konsültasyona konu olabilir. Öyküde ilaç adının aktif olarak sorulması gerekir; hasta ve yakınları montelukastı psikiyatrik etkisi olabilecek bir ilaç olarak tanımayabilir. Belirtiler hem tedavi sırasında hem de bazı bildirimlerde tedavi sonrasında ele alınmıştır.",
        "sourceIds": [
          "mont_fda_2020",
          "mont_sys_2023"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "FDA kutulu uyarısının kapsamı",
        "body": "FDA Mart 2020'de montelukast için ciddi nöropsikiyatrik yan etkileri anlatan kutulu uyarıyı güçlendirdi. Alerjik rinitte alternatif tedaviler yeterli değilse veya tolere edilemiyorsa kullanılması önerilir; astımda klinik gereklilik ve diğer seçeneklerle birlikte yarar-zarar değerlendirmesi yapılır. Düzenleyici uyarı, her bildirilen semptomun moleküle kesin nedensel olarak bağlandığı veya her kullanıcıda yüksek mutlak risk bulunduğu anlamına gelmez.",
        "sourceIds": [
          "mont_fda_2020"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Gözlemsel ve sistematik kanıtın ayrımı",
        "body": "2022 JAMA Network Open çalışmasında tedavi başlandıktan sonra anksiyete bozukluğu ve uykusuzluk tanı kayıtlarında küçük fakat anlamlı artışlar bildirildi. 2023 sistematik derleme ise yaş, sonlanım tanımı ve araştırma tasarımına göre bulguların heterojen olduğunu gösterdi. İntihar gibi nadir sonlanımlarda net risk çıkarımı daha zordur. Dolayısıyla özellikle uyku ve anksiyete yakınmalarının klinik sorgulanması mantıklıdır; fakat bütün ruhsal bozukluklar için tek bir kesin risk oranı vermek uygun değildir.",
        "sourceIds": [
          "mont_jama_2022",
          "mont_sys_2023"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Kabus ve anksiyete ayırıcı tanısı",
        "body": "Astımın gece semptomları, uykuda solunum sorunları, alerjik hastalık yükü, yakın dönemdeki stres ve eşzamanlı ilaçlar da gece uyanmaları ya da anksiyeteye neden olabilir. Belirti başlangıcının montelukast başlanması, doz veya tedavi değişikliğiyle ilişkisini tarihsel olarak sorgulamak yararlıdır. Çocuklarda irritabilite veya davranış değişikliği anne-baba gözlemiyle izlenebilir; tek bir ölçüm ile nedensellik kesinleştirilmez.",
        "sourceIds": [
          "mont_fda_2020",
          "mont_jama_2022"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Hangi belirtilerde acil temas gerekir?",
        "body": "Yeni ajitasyon, yoğun kabus, belirgin depresif kötüleşme, davranış kontrolünde ciddi değişiklik veya kendine zarar verme düşüncesi geliştiğinde hızlı tıbbi görüşme gerekir. FDA, nöropsikiyatrik belirtiler ortaya çıktığında montelukastın bırakılıp sağlık profesyoneline derhal başvurulmasını önermektedir. Astım kontrolünün de güvenli biçimde sürmesi için alternatif tedavinin ilgili hekimle planlanması önemlidir; bir internet özeti kişiye özel tedavi yerine geçmez.",
        "sourceIds": [
          "mont_fda_2020"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Risk iletişiminde yöntem",
        "body": "Hasta ve aileye ilacın bilinen düzenleyici uyarısı anlatılmalı; buna karşılık anksiyete veya depresyon tanısı bulunan herkesin montelukastla aynı sorunu yaşayacağı söylenmemelidir. Başlangıç psikiyatrik öykü, uyku düzeni ve davranış değişikliklerini izleyebilecek kişilerin belirlenmesi yararlı olabilir. Sonrasında beklenmeyen belirtiler için ulaşılacak hekim ve alternatif solunum yolu tedavi seçenekleri açıklanmalıdır.",
        "sourceIds": [
          "mont_fda_2020",
          "mont_sys_2023"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Kanıt sınırı",
        "body": "Epidemiyolojik çalışmalar farklı yaş grupları, astım şiddeti ve karşılaştırıcı tedavilere göre değişir. Nöropsikiyatrik reaksiyonların biyolojik mekanizması ve hangi kişilerin daha duyarlı olduğu kesinleşmemiştir. Bu durum ciddi uyarının göz ardı edilmesi için gerekçe değildir; aynı zamanda popüler haberlerdeki her olgu anlatımının genellenmesi için de gerekçe değildir. Klinik karar hasta öyküsü, semptomların ciddiyeti ve ilacın endikasyonuna dayanmalıdır.",
        "sourceIds": [
          "mont_sys_2023",
          "mont_fda_2020"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "deepSectionsEN": [
      {
        "sectionId": "deep_1",
        "heading": "Why this matters to psychiatry",
        "body": "Montelukast, a leukotriene receptor antagonist used in asthma and allergic rhinitis, may enter psychiatric assessment because of nightmares, vivid dreams, insomnia, anxiety, agitation, behavior changes and reported self-harm thoughts. Asking specifically about the drug matters because patients may not think of an allergy or asthma medication as potentially relevant to mental health. Reports have described symptoms during treatment and, in some cases, after discontinuation.",
        "sourceIds": [
          "mont_fda_2020",
          "mont_sys_2023"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "Scope of the FDA boxed warning",
        "body": "In March 2020, the FDA strengthened its boxed warning regarding serious neuropsychiatric events with montelukast. For allergic rhinitis, its use should be reserved for patients with inadequate response or intolerance to alternative treatments; in asthma, benefit-risk should be considered alongside clinical need and alternatives. A regulatory warning does not mean every reported symptom is causally proven or that every treated person has a high absolute risk.",
        "sourceIds": [
          "mont_fda_2020"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Observational and systematic evidence",
        "body": "A 2022 JAMA Network Open study reported small increases in recorded anxiety diagnoses and insomnia following montelukast initiation. A 2023 systematic review found heterogeneous results across ages, definitions and designs. Rare outcomes such as suicide are especially difficult to estimate reliably. Targeted assessment of sleep and anxiety symptoms is therefore reasonable, but one uniform risk estimate across all psychiatric outcomes would be misleading.",
        "sourceIds": [
          "mont_jama_2022",
          "mont_sys_2023"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Differential diagnosis of nightmares and anxiety",
        "body": "Nocturnal asthma symptoms, sleep-disordered breathing, allergy burden, recent stress and other medicines may also produce awakenings or anxiety. Establish a timeline linking symptom onset with montelukast initiation and other treatment changes. In children, caregiver observations of irritability or changed behavior may be informative, but no single symptom score proves medication causality.",
        "sourceIds": [
          "mont_fda_2020",
          "mont_jama_2022"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "When prompt clinical contact is needed",
        "body": "New agitation, severe nightmares, substantial depressive deterioration, major behavioral changes or self-harm thoughts warrant prompt medical contact. The FDA advises stopping montelukast and contacting a health professional immediately if neuropsychiatric symptoms arise. Maintaining safe asthma control requires coordination about alternative therapy with the relevant clinician; a web article cannot substitute for an individualized treatment plan.",
        "sourceIds": [
          "mont_fda_2020"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "How to explain the risk without exaggeration",
        "body": "Patients and families should hear about the established regulatory warning without being told that everyone with anxiety or depression will inevitably develop an adverse event. Baseline psychiatric history and sleep can help contextualize changes, and identified caregivers may notice behavioral symptoms. Explain how to seek medical advice and discuss alternative respiratory treatment options when needed.",
        "sourceIds": [
          "mont_fda_2020",
          "mont_sys_2023"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Limits of causal certainty",
        "body": "Epidemiologic studies differ by age, asthma severity and comparator treatment. Biological mechanisms and individual susceptibility to neuropsychiatric reactions are not fully established. That uncertainty does not justify ignoring the serious warning, nor does it justify extrapolating every anecdote to all users. Clinical decisions should be anchored in history, symptom severity and the actual treatment indication.",
        "sourceIds": [
          "mont_sys_2023",
          "mont_fda_2020"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "faqsTR": [
      {
        "question": "Montelukast kabus yapabilir mi?",
        "answer": "Kabus ve diğer uyku/davranış değişiklikleri resmi güvenlik uyarılarında yer alır; klinik değerlendirme gerekir.",
        "sourceIds": [
          "mont_fda_2020"
        ]
      },
      {
        "question": "Alerjik rinitte neden daha sınırlı öneriliyor?",
        "answer": "FDA ciddi nöropsikiyatrik uyarı nedeniyle alternatifleri yetersiz veya tolere edilemeyen kişilerde kullanımını önerir.",
        "sourceIds": [
          "mont_fda_2020"
        ]
      },
      {
        "question": "Yeni davranış değişikliği olursa?",
        "answer": "FDA önerisine uygun olarak montelukast bırakılmalı ve hemen sağlık profesyoneline başvurulmalıdır; astım tedavisi de güvenle yeniden planlanmalıdır.",
        "sourceIds": [
          "mont_fda_2020"
        ]
      }
    ],
    "faqsEN": [
      {
        "question": "Can montelukast cause nightmares?",
        "answer": "Nightmares and other sleep or behavioral changes are recognized in regulatory safety warnings and warrant assessment.",
        "sourceIds": [
          "mont_fda_2020"
        ]
      },
      {
        "question": "Why is use more restricted for allergic rhinitis?",
        "answer": "Because of the serious neuropsychiatric warning, the FDA recommends reserving it for people who cannot use or do not respond adequately to alternatives.",
        "sourceIds": [
          "mont_fda_2020"
        ]
      },
      {
        "question": "What if behavior changes after initiation?",
        "answer": "In line with FDA advice, stop montelukast and promptly contact a health professional; asthma management also needs a safe plan.",
        "sourceIds": [
          "mont_fda_2020"
        ]
      }
    ],
    "clinicalSafety": {
      "notMedicalAdviceTR": "Bu içerik genel bilimsel bilgilendirmedir; bireysel tanı veya reçeteleme kararı yerine geçmez.",
      "notMedicalAdviceEN": "This evidence summary is educational and does not replace individualized clinical assessment or prescribing.",
      "urgentEvaluationTR": "Yeni intihar düşüncesi, ağır davranış değişikliği, akut konfüzyon veya psikotik belirtilerde gecikmeden klinik değerlendirme gerekir.",
      "urgentEvaluationEN": "New suicidal ideation, severe behavioral change, acute confusion or psychotic symptoms require timely clinical assessment.",
      "noAutomaticNoindexForReview": true,
      "showSourceTypeSeparately": true,
      "claimOutcomesSpecific": true
    },
    "structuredMetadata": {
      "public": true,
      "indexEligible": true,
      "physicianReviewStatus": "pending",
      "contentType": "clinical_evidence_review",
      "searchVolumeMeasured": false,
      "seoTermsAreHypotheses": true,
      "permalinkTR": "/ilaclarin-psikiyatrik-yan-etkileri/montelukast-kabus-depresyon-anksiyete",
      "permalinkEN": "/en/psychiatric-side-effects-of-medications/montelukast-nightmares-anxiety",
      "schemaAllowed": [
        "Article",
        "BreadcrumbList",
        "WebPage"
      ],
      "doNotAdd": [
        "fabricated_author_professor",
        "fake_reviewedBy",
        "FAQPage_schema_unless_eligible",
        "keyword_stuffing",
        "unverified_TITCK_approval"
      ],
      "editorialDate": "2026-12-19",
      "dateModifiedRule": "Use actual publication/content modification date, not build timestamp",
      "canonicalHost": "https://trpsikiyatri.com"
    },
    "searchIntentTR": {
      "primary": [
        "montelukast kabus",
        "singulair depresyon"
      ],
      "secondary": [
        "astım ilacı psikolojik yan etkiler"
      ],
      "questionKeywords": [
        "Montelukast kabus yapabilir mi?",
        "Alerjik rinitte neden daha sınırlı öneriliyor?",
        "Yeni davranış değişikliği olursa?"
      ]
    },
    "searchIntentEN": {
      "primary": [
        "montelukast nightmares",
        "Singulair boxed warning psychiatric"
      ],
      "secondary": [
        "montelukast anxiety insomnia"
      ],
      "questionKeywords": [
        "Can montelukast cause nightmares?",
        "Why is use more restricted for allergic rhinitis?",
        "What if behavior changes after initiation?"
      ]
    },
    "claimMap": [
      {
        "claimId": "montelukast-kabus-depresyon-anksiyete_boxed",
        "claimTR": "FDA ciddi psikiyatrik olaylar için kutulu uyarı ekledi.",
        "claimEN": "FDA added a boxed mental health warning.",
        "evidenceTier": "REGULATORY",
        "confidence": "yüksek",
        "limitationsTR": "Spontan bildirimler olay sıklığını tek başına belirlemez.",
        "sourceIds": [
          "mont_fda_2020"
        ]
      },
      {
        "claimId": "montelukast-kabus-depresyon-anksiyete_cohort",
        "claimTR": "Anksiyete/insomnia için bazı kohortlarda artmış ilişki görülür.",
        "claimEN": "Some cohorts show increased anxiety/insomnia diagnoses.",
        "evidenceTier": "B",
        "confidence": "orta",
        "limitationsTR": "Klinik tanı kodu, seçilim, endikasyon yanlılığı.",
        "sourceIds": [
          "mont_jama_2022",
          "mont_sys_2023"
        ]
      }
    ],
    "renderSequence": [
      "h1",
      "subheading",
      "directAnswer",
      "sections",
      "deepSections",
      "evidenceClaims",
      "clinicalSafety",
      "claimMap",
      "faqs",
      "sourceList",
      "relatedLinks"
    ]
  },
  {
    "slug": "kortikosteroid-mani-psikoz-uykusuzluk",
    "titleTR": "Kortizon ve Prednizolon: Mani, Psikoz ve Uyku Bozukluğu",
    "titleEN": "Systemic Corticosteroids: Mania, Psychosis and Insomnia",
    "category": "immunology",
    "canonicalPathTR": "/ilaclarin-psikiyatrik-yan-etkileri/kortikosteroid-mani-psikoz-uykusuzluk",
    "canonicalPathEN": "/en/psychiatric-side-effects-of-medications/corticosteroids-mania-psychosis",
    "metaTitleTR": "Kortizon ve Prednizolon: Mani, Psikoz ve Uyku Bozukluğu | TRPsikiyatri",
    "metaTitleEN": "Systemic Corticosteroids: Mania, Psychosis and Insomnia | TRPsikiyatri",
    "metaDescriptionTR": "Sistemik glukokortikoidler uykusuzluk, ajitasyon, hipomani/mani, depresif belirtiler ve daha nadiren psikotik belirtilerle ilişkili olabilir.",
    "metaDescriptionEN": "Systemic glucocorticoids may be associated with insomnia, agitation, hypomania/mania, depressed mood and, less commonly, psychotic symptoms.",
    "directAnswerTR": "Sistemik glukokortikoidler uykusuzluk, ajitasyon, hipomani/mani, depresif belirtiler ve daha nadiren psikotik belirtilerle ilişkili olabilir. Risk doz ve duyarlılıkla değişir; bu, meta-analiz ve klinik gözlemsel kanıtlarla desteklenmektedir.",
    "directAnswerEN": "Systemic glucocorticoids may be associated with insomnia, agitation, hypomania/mania, depressed mood and, less commonly, psychotic symptoms. Risk depends on dose and susceptibility, supported by systematic and observational evidence.",
    "sectionsTR": [
      {
        "heading": "Kanıtın yorumu",
        "body": "2023 ve 2026 sistematik meta-analizleri kortikosteroid kullanımında çok çeşitli psikiyatrik belirtileri bildirdi. Bu derlemelerin bir kısmı kontrolsüz çalışmalar içerdiğinden bildirilen oranlar kişisel mutlak riske veya ilaç kaynaklı nedenselliğe eşit değildir."
      },
      {
        "heading": "Doz ve zaman ilişkisi",
        "body": "Mani açısından daha yüksek prednizon eşdeğeri dozlarla ilişki bildirilse de düşük dozda da belirtiler olabilir. Tedaviden sonraki ilk günler–haftalarda uyku azalması, taşkınlık, irritabilite veya paranoid belirtiler özellikle sorgulanmalıdır."
      },
      {
        "heading": "Ayırıcı tanı",
        "body": "Steroid etkisi; hastalığa bağlı inflamasyon, enfeksiyon, metabolik bozulma, delirium ve primer bipolar/psikotik bozukluklarla karışabilir. Steroidin azaltılması/kesilmesi yalnız ilgili tedaviyi yürüten hekimle planlanmalıdır."
      }
    ],
    "sectionsEN": [
      {
        "heading": "Evidence interpretation",
        "body": "Meta-analyses published in 2023 and 2026 reported a broad range of psychiatric symptoms in systemic steroid users. Many included uncontrolled observations; pooled symptom prevalence is not equivalent to causal attributable risk."
      },
      {
        "heading": "Dose and timing",
        "body": "Higher prednisone-equivalent doses are associated with greater mania risk, but symptoms may occur at lower doses. Monitor early insomnia, increased energy, irritability, agitation and psychotic symptoms."
      },
      {
        "heading": "Differential diagnosis",
        "body": "Steroid effects can mimic or overlap with infection, metabolic causes, delirium and primary bipolar or psychotic illness. Adjustment or cessation of steroids requires coordination with the treating team."
      }
    ],
    "evidenceClaims": [
      {
        "key": "steroid_psych",
        "claimTR": "Sistemik steroid kullanımı ile mani ve diğer ruhsal belirtiler arasında ilişki vardır.",
        "claimEN": "Systemic corticosteroids are associated with manic and other psychiatric symptoms.",
        "evidenceLevel": "B",
        "confidence": "orta",
        "limitationsTR": "Meta-analizlerde çoğu veri gözlemsel ve heterojen; oranlar tedaviye atfedilebilir risk değil."
      }
    ],
    "referenceIds": [
      "steroid_mania_2024",
      "steroid_meta_2023",
      "steroid_meta_2026"
    ],
    "seoKeywordsTR": [
      "kortizon mani yapar mı",
      "prednizolon psikoz",
      "steroid uykusuzluk",
      "metilprednizolon ruh hali"
    ],
    "seoKeywordsEN": [
      "steroid induced mania",
      "prednisone psychosis",
      "corticosteroid insomnia mood disorder"
    ],
    "relatedMedicationIds": [],
    "publication": {
      "public": true,
      "indexEligible": true,
      "physicianSignoff": false,
      "showEvidenceLimitations": true
    },
    "editorialNotes": null,
    "slugEN": "corticosteroids-mania-psychosis",
    "contentVersion": "2.0-DEEP-2026-12-19",
    "clinicianAbstractTR": "Sistemik glukokortikoidler uykusuzluk, ajitasyon, hipomani/mani, depresif belirtiler ve daha nadiren psikotik belirtilerle ilişkili olabilir. Risk doz ve duyarlılıkla değişir; bu, meta-analiz ve klinik gözlemsel kanıtlarla desteklenmektedir. Değerlendirmede belirtilen çalışmanın örneklemi, sonlanımı ve düzenleyici kapsamı da göz önünde bulundurulmalıdır.",
    "clinicianAbstractEN": "Systemic glucocorticoids may be associated with insomnia, agitation, hypomania/mania, depressed mood and, less commonly, psychotic symptoms. Risk depends on dose and susceptibility, supported by systematic and observational evidence. Interpretation requires attention to the studied population, outcome definition and regulatory jurisdiction.",
    "deepSectionsTR": [
      {
        "sectionId": "deep_1",
        "heading": "Farmakolojik kapsam",
        "body": "Prednizon, prednizolon, metilprednizolon ve deksametazon gibi sistemik glukokortikoidler, çok sayıda inflamatuvar hastalık için kullanılır. Psikiyatrik belirtiler yalnızca 'steroid psikozu' etiketiyle özetlenemez; uykusuzluk, hipomani/mani, irritabilite, anksiyete, depresif belirtiler ve deliryum farklı sendromlar oluşturabilir. Sistemik tedavi, kısa yüksek doz kürler ve kronik tedavi risk profili yönünden ayrılmalı; topikal veya inhaler maruziyetten aynı risk hesapları doğrudan türetilmemelidir.",
        "sourceIds": [
          "steroid_meta_2023",
          "steroid_mania_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "Doz ilişkisi ve bireysel yatkınlık",
        "body": "Yüksek prednizon eşdeğeri dozlar, özellikle yaklaşık 40 mg/gün üzerindeki sistemik tedaviler, manik belirti bildirimiyle daha sık ilişkilendirilmektedir; ancak düşük dozda risk sıfır değildir. Yaş, önceki ruhsal hastalık, uyku kaybı, tıbbi hastalığın kendisi ve birlikte kullanılan ilaçlar riski ve tabloyu etkileyebilir. Kesin bir eşik ya da tüm hastalara uygulanacak tek olasılık yüzdesi sunmak mevcut heterojen literatürü fazla basitleştirir.",
        "sourceIds": [
          "steroid_mania_2024",
          "steroid_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Başlangıç zamanı ve klinik fenotip",
        "body": "Uykusuzluk, enerji artışı, irritabilite, düşünce hızlanması veya öznel 'fazla iyi hissetme' kısa süreli yüksek doz kullanımdan sonra erken dönemde görülebilir. Deliryumda dikkat bozukluğu ve dalgalı bilinç ön planda olabilir; mani ise epizodik duygudurum ve aktivite değişikliğiyle karakterizedir. Psikoz tek başına ya da manik belirtilerle birlikte bulunabilir. Bu ayrım değerlendirmenin aciliyetini ve tıbbi tetkik ihtiyacını etkiler.",
        "sourceIds": [
          "steroid_mania_2024",
          "steroid_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Meta-analiz sonuçlarını yorumlamak",
        "body": "Sistematik derlemelerde depresyon, anksiyete, davranış değişikliği ve manik belirtiler sık bildirilse de çalışmalarda kullanılan ölçekler, örneklemler ve karşılaştırıcı gruplar farklıdır. Örneğin glukokortikoid kullananlarda havuzlanan belirti oranları, doğrudan ilaca atfedilebilir fazla riskle aynı şey değildir. Altındaki tıbbi hastalık da duygudurum ve bilişi etkileyebilir. Sayısal bulgular aktarılırken çalışma tasarımı ve heterojenlik mutlaka görünür olmalıdır.",
        "sourceIds": [
          "steroid_meta_2023",
          "steroid_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Deliryum ve tıbbi ayırıcı tanı",
        "body": "Steroid kullanan bir kişide yeni psikiyatrik belirti geliştiğinde enfeksiyon, hipoksi, glukoz/elektrolit bozukluğu, metabolik ensefalopati, başka ilaç etkileri ve hastalığın alevlenmesi dışlanmalıdır. Özellikle hızlı bilinç değişikliği veya dezoryantasyon varlığında yalnızca 'ilaç anksiyetesi' tanımı yeterli değildir. Bu tür tabloda tıbbi değerlendirme gecikmemelidir. Önceki bipolar tanı olsa bile somatik nedenler birlikte araştırılmalıdır.",
        "sourceIds": [
          "steroid_meta_2023",
          "steroid_mania_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Tedavi yaklaşımı ve güvenlik",
        "body": "Olası glukokortikoid ilişkili mani veya psikozda steroidin endikasyonu ve güvenli azaltılıp azaltılamayacağı ilgili uzmanla birlikte değerlendirilir; uzun süreli sistemik steroidler aniden kesildiğinde adrenal baskılanma riski taşıyabilir. Ağır ajitasyon, psikotik belirtiler veya özkıyım riski için acil değerlendirme gerekir. Psikotrop destek konusunda kanıt çoğunlukla gözlemsel ve olgu temellidir; internette standart bir antipsikotik dozu reçetesi verilmemelidir.",
        "sourceIds": [
          "steroid_mania_2024",
          "steroid_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Koruyucu klinik iletişim",
        "body": "Yüksek doz steroid başlanırken hastaya ve yakınlarına uykusuzluk, belirgin enerji veya davranış artışı, irritabilite ve algı değişikliklerini izleme konusunda kısa bilgilendirme yapılabilir. Önceden bipolar bozukluğu veya ağır ruhsal epizodu olan kişilerde daha dikkatli takip uygundur; fakat bunun mutlak kontrendikasyon olduğu söylenmemelidir. Erken tanı, somatik değerlendirme ve ilgili branşlar arasında iletişim gereksiz gecikmeleri azaltabilir.",
        "sourceIds": [
          "steroid_mania_2024",
          "steroid_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "deepSectionsEN": [
      {
        "sectionId": "deep_1",
        "heading": "Which corticosteroids are covered",
        "body": "Systemic glucocorticoids such as prednisone, prednisolone, methylprednisolone and dexamethasone are used for many inflammatory conditions. Psychiatric effects extend beyond the imprecise label “steroid psychosis”: insomnia, hypomania or mania, irritability, anxiety, depression and delirium can appear as distinct syndromes. Systemic exposure, high-dose short courses and prolonged regimens should be distinguished, and estimates should not be copied directly to topical or inhaled exposure.",
        "sourceIds": [
          "steroid_meta_2023",
          "steroid_mania_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "Dose relationships and susceptibility",
        "body": "Higher systemic prednisone-equivalent doses, often above roughly 40 mg/day, have been more commonly associated with reported manic symptoms, but lower doses do not imply zero risk. Age, previous psychiatric illness, sleep loss, the underlying medical disease and co-prescribed drugs can influence both risk and presentation. A single universal threshold or exact probability for every patient would overstate the heterogeneous literature.",
        "sourceIds": [
          "steroid_mania_2024",
          "steroid_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Timing and phenotype",
        "body": "Insomnia, increased energy, irritability, racing thoughts or an unusually elevated mood can emerge early during high-dose exposure. Delirium tends to involve impaired attention and fluctuating awareness, whereas mania involves a syndrome of elevated or irritable mood with increased activity. Psychotic symptoms may occur alone or with mania. Distinguishing these phenotypes affects urgency and the need for medical investigation.",
        "sourceIds": [
          "steroid_mania_2024",
          "steroid_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Interpreting pooled symptom estimates",
        "body": "Systematic reviews report depression, anxiety, behavioral changes and manic symptoms among glucocorticoid users, but assessment instruments, populations and comparator groups differ considerably. Pooled symptom prevalence is not the same as the excess risk causally attributable to the medication. Underlying medical illness can itself alter mood and cognition. Any numerical results should be accompanied by design and heterogeneity information.",
        "sourceIds": [
          "steroid_meta_2023",
          "steroid_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Delirium and medical differential diagnosis",
        "body": "New psychiatric symptoms during steroid treatment require assessment for infection, hypoxia, glucose or electrolyte disturbance, metabolic encephalopathy, other drug effects and exacerbation of the underlying disease. Rapid changes in awareness or orientation cannot be dismissed as simple medication anxiety. Medical evaluation should not be delayed in these presentations, even when the patient already has a bipolar diagnosis.",
        "sourceIds": [
          "steroid_meta_2023",
          "steroid_mania_2024"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Treatment approach and safety",
        "body": "For possible glucocorticoid-related mania or psychosis, discuss the medical indication and whether safe reduction is possible with the prescribing specialty; abrupt withdrawal after sustained systemic therapy may cause adrenal insufficiency. Severe agitation, psychotic symptoms or suicide risk require urgent assessment. Evidence for adjunctive psychotropics is often observational or case based, so a generic online antipsychotic dosing protocol would be inappropriate.",
        "sourceIds": [
          "steroid_mania_2024",
          "steroid_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Preventive communication",
        "body": "When high-dose systemic steroids begin, patients and families can be informed to notice marked insomnia, unusually high energy or behavior change, irritability and altered perception. More careful observation is reasonable in those with prior bipolar or severe psychiatric episodes, but such history is not automatically an absolute contraindication. Early recognition, medical differential assessment and communication between specialties can reduce delay.",
        "sourceIds": [
          "steroid_mania_2024",
          "steroid_meta_2026"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "faqsTR": [
      {
        "question": "Kortizon mani yapar mı?",
        "answer": "Evet, sistemik glukokortikoidlerle manik belirtiler bildirilmiştir; risk doz ve bireysel duyarlılığa göre değişebilir.",
        "sourceIds": [
          "steroid_mania_2024"
        ]
      },
      {
        "question": "Her uykusuzluk steroid psikozu mudur?",
        "answer": "Hayır; uykusuzluk, mani, deliryum ve psikotik belirtiler farklı fenomenolojik durumlardır.",
        "sourceIds": [
          "steroid_meta_2023"
        ]
      },
      {
        "question": "Kortizon ani kesilir mi?",
        "answer": "Özellikle uzun süreli sistemik tedavide ani kesilme adrenal baskılanma nedeniyle risklidir; değişiklik ilgili hekimle planlanmalıdır.",
        "sourceIds": [
          "steroid_mania_2024"
        ]
      }
    ],
    "faqsEN": [
      {
        "question": "Can corticosteroids precipitate mania?",
        "answer": "Yes, manic symptoms are associated with systemic glucocorticoids; risk can vary by dose and susceptibility.",
        "sourceIds": [
          "steroid_mania_2024"
        ]
      },
      {
        "question": "Is all steroid-related insomnia “steroid psychosis”?",
        "answer": "No; insomnia, mania, delirium and psychotic symptoms are different clinical syndromes.",
        "sourceIds": [
          "steroid_meta_2023"
        ]
      },
      {
        "question": "Can steroids be stopped abruptly?",
        "answer": "Abrupt cessation after sustained systemic treatment can be unsafe because of adrenal suppression; changes need clinician planning.",
        "sourceIds": [
          "steroid_mania_2024"
        ]
      }
    ],
    "clinicalSafety": {
      "notMedicalAdviceTR": "Bu içerik genel bilimsel bilgilendirmedir; bireysel tanı veya reçeteleme kararı yerine geçmez.",
      "notMedicalAdviceEN": "This evidence summary is educational and does not replace individualized clinical assessment or prescribing.",
      "urgentEvaluationTR": "Yeni intihar düşüncesi, ağır davranış değişikliği, akut konfüzyon veya psikotik belirtilerde gecikmeden klinik değerlendirme gerekir.",
      "urgentEvaluationEN": "New suicidal ideation, severe behavioral change, acute confusion or psychotic symptoms require timely clinical assessment.",
      "noAutomaticNoindexForReview": true,
      "showSourceTypeSeparately": true,
      "claimOutcomesSpecific": true
    },
    "structuredMetadata": {
      "public": true,
      "indexEligible": true,
      "physicianReviewStatus": "pending",
      "contentType": "clinical_evidence_review",
      "searchVolumeMeasured": false,
      "seoTermsAreHypotheses": true,
      "permalinkTR": "/ilaclarin-psikiyatrik-yan-etkileri/kortikosteroid-mani-psikoz-uykusuzluk",
      "permalinkEN": "/en/psychiatric-side-effects-of-medications/corticosteroids-mania-psychosis",
      "schemaAllowed": [
        "Article",
        "BreadcrumbList",
        "WebPage"
      ],
      "doNotAdd": [
        "fabricated_author_professor",
        "fake_reviewedBy",
        "FAQPage_schema_unless_eligible",
        "keyword_stuffing",
        "unverified_TITCK_approval"
      ],
      "editorialDate": "2026-12-19",
      "dateModifiedRule": "Use actual publication/content modification date, not build timestamp",
      "canonicalHost": "https://trpsikiyatri.com"
    },
    "searchIntentTR": {
      "primary": [
        "kortizon mani yapar mı",
        "prednizolon psikoz"
      ],
      "secondary": [
        "steroid uykusuzluk",
        "metilprednizolon ruh hali"
      ],
      "questionKeywords": [
        "Kortizon mani yapar mı?",
        "Her uykusuzluk steroid psikozu mudur?",
        "Kortizon ani kesilir mi?"
      ]
    },
    "searchIntentEN": {
      "primary": [
        "steroid induced mania",
        "prednisone psychosis"
      ],
      "secondary": [
        "corticosteroid insomnia mood disorder"
      ],
      "questionKeywords": [
        "Can corticosteroids precipitate mania?",
        "Is all steroid-related insomnia “steroid psychosis”?",
        "Can steroids be stopped abruptly?"
      ]
    },
    "claimMap": [
      {
        "claimId": "kortikosteroid-mani-psikoz-uykusuzluk_steroid_psych",
        "claimTR": "Sistemik steroid kullanımı ile mani ve diğer ruhsal belirtiler arasında ilişki vardır.",
        "claimEN": "Systemic corticosteroids are associated with manic and other psychiatric symptoms.",
        "evidenceTier": "B",
        "confidence": "orta",
        "limitationsTR": "Meta-analizlerde çoğu veri gözlemsel ve heterojen; oranlar tedaviye atfedilebilir risk değil.",
        "sourceIds": [
          "steroid_meta_2023",
          "steroid_mania_2024",
          "steroid_meta_2026"
        ]
      }
    ],
    "renderSequence": [
      "h1",
      "subheading",
      "directAnswer",
      "sections",
      "deepSections",
      "evidenceClaims",
      "clinicalSafety",
      "claimMap",
      "faqs",
      "sourceList",
      "relatedLinks"
    ]
  },
  {
    "slug": "florokinolon-anksiyete-psikoz-deliryum",
    "titleTR": "Siprofloksasin ve Florokinolonlar: Psikiyatrik Yan Etkiler",
    "titleEN": "Fluoroquinolones: Anxiety, Delirium and Psychosis",
    "category": "antiinfective",
    "canonicalPathTR": "/ilaclarin-psikiyatrik-yan-etkileri/florokinolon-anksiyete-psikoz-deliryum",
    "canonicalPathEN": "/en/psychiatric-side-effects-of-medications/fluoroquinolones-delirium-psychosis",
    "metaTitleTR": "Siprofloksasin ve Florokinolonlar: Psikiyatrik Yan Etkiler | TRPsikiyatri",
    "metaTitleEN": "Fluoroquinolones: Anxiety, Delirium and Psychosis | TRPsikiyatri",
    "metaDescriptionTR": "Florokinolon antibiyotikler bazı hastalarda uykusuzluk, ajitasyon, anksiyete, konfüzyon, deliryum ve psikotik belirtilerle ilişkili olabilir.",
    "metaDescriptionEN": "Fluoroquinolone antibiotics can be associated with insomnia, agitation, anxiety, confusion, delirium and psychotic symptoms.",
    "directAnswerTR": "Florokinolon antibiyotikler bazı hastalarda uykusuzluk, ajitasyon, anksiyete, konfüzyon, deliryum ve psikotik belirtilerle ilişkili olabilir. Risk özellikle yaşlılarda ve nörolojik/renal duyarlılıkta değerlendirilmelidir.",
    "directAnswerEN": "Fluoroquinolone antibiotics can be associated with insomnia, agitation, anxiety, confusion, delirium and psychotic symptoms. Older age, neurological vulnerability and kidney function warrant particular attention.",
    "sectionsTR": [
      {
        "heading": "Klinik kanıt",
        "body": "2024 aktif karşılaştırmalı vaka-serisi çalışmasında florokinolon kullanım döneminde nöropsikiyatrik olay oranı başlangıç dönemine göre artmıştı; ancak amoksisilin/klavulanat karşılaştırması enfeksiyonun kendi etkisini değerlendirmeyi gerektirir. 2026 Alman geniş kohortu nörolojik ve nöropsikiyatrik olaylarda ilişki bildirdi."
      },
      {
        "heading": "Sık karşılaşılan sunum",
        "body": "İlaç başlanmasından sonra günler içinde başlayan yeni uykusuzluk, yoğun anksiyete, oryantasyon bozukluğu veya halüsinasyonlar olası ilaç reaksiyonu düşündürür. Enfeksiyon, elektrolit, renal işlev ve eşzamanlı ilaçlar mutlaka değerlendirilmelidir."
      },
      {
        "heading": "Klinik önlem",
        "body": "Şiddetli yeni nöropsikiyatrik belirti gelişirse reçeteleyen hekimin acil değerlendirmesi ve uygun antibiyotik stratejisi gerekir; hastanın ciddi enfeksiyon tedavisini kendi başına bırakması önerilmez."
      }
    ],
    "sectionsEN": [
      {
        "heading": "Clinical studies",
        "body": "An active-comparator self-controlled case-series found increased neuropsychiatric event rates during exposure, with infection-related confounding remaining important. A large 2026 German claims cohort also reported neurological and psychiatric associations."
      },
      {
        "heading": "Typical presentation",
        "body": "New insomnia, agitation, disorientation or hallucinations shortly after initiation should prompt assessment of infection severity, renal function, electrolytes and concomitant medications."
      },
      {
        "heading": "Clinical precautions",
        "body": "Severe new symptoms require prompt prescriber-led reassessment and appropriate alternative infection treatment if indicated; patients should not abandon serious infection therapy without medical assessment."
      }
    ],
    "evidenceClaims": [
      {
        "key": "fql_association",
        "claimTR": "Bazı kohortlarda florokinolon ve nöropsikiyatrik olay ilişkisi vardır.",
        "claimEN": "Several cohorts link fluoroquinolones with neuropsychiatric events.",
        "evidenceLevel": "B",
        "confidence": "orta",
        "limitationsTR": "Enfeksiyon ve antibiyotik seçimine bağlı karıştırıcılar."
      }
    ],
    "referenceIds": [
      "fql_2018_va",
      "fql_2024_cohort",
      "fql_2026_cohort"
    ],
    "seoKeywordsTR": [
      "siprofloksasin psikoz",
      "levofloksasin anksiyete",
      "antibiyotik deliryum"
    ],
    "seoKeywordsEN": [
      "ciprofloxacin psychiatric adverse effects",
      "levofloxacin delirium",
      "fluoroquinolone psychosis"
    ],
    "relatedMedicationIds": [],
    "publication": {
      "public": true,
      "indexEligible": true,
      "physicianSignoff": false,
      "showEvidenceLimitations": true
    },
    "editorialNotes": null,
    "slugEN": "fluoroquinolones-delirium-psychosis",
    "contentVersion": "2.0-DEEP-2026-12-19",
    "clinicianAbstractTR": "Florokinolon antibiyotikler bazı hastalarda uykusuzluk, ajitasyon, anksiyete, konfüzyon, deliryum ve psikotik belirtilerle ilişkili olabilir. Risk özellikle yaşlılarda ve nörolojik/renal duyarlılıkta değerlendirilmelidir. Değerlendirmede belirtilen çalışmanın örneklemi, sonlanımı ve düzenleyici kapsamı da göz önünde bulundurulmalıdır.",
    "clinicianAbstractEN": "Fluoroquinolone antibiotics can be associated with insomnia, agitation, anxiety, confusion, delirium and psychotic symptoms. Older age, neurological vulnerability and kidney function warrant particular attention. Interpretation requires attention to the studied population, outcome definition and regulatory jurisdiction.",
    "deepSectionsTR": [
      {
        "sectionId": "deep_1",
        "heading": "Hangi antibiyotikler?",
        "body": "Siprofloksasin, levofloksasin ve moksifloksasin gibi sistemik florokinolonlar, seçilmiş bakteriyel enfeksiyonlarda kullanılan antibiyotiklerdir. Nöropsikiyatrik reaksiyon başlıkları arasında ajitasyon, anksiyete, uykusuzluk, konfüzyon, deliryum, halüsinasyon ve nadiren psikoz sayılır. Moleküller arası mutlak risk farkları hakkında güvenilir veriler tüm sonuçlarda yeterli değildir. Antibiyotik seçimi enfeksiyon etkeni, direnç, tedavi alternatifi ve hasta güvenliği bağlamında yapılmalıdır.",
        "sourceIds": [
          "fql_2024_cohort",
          "fql_2018_va"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "Semptomların zamanlaması",
        "body": "Florokinolonlarla ilişkili bazı nöropsikiyatrik belirtiler tedavinin erken döneminde, kimi bildirimlerde ilk dozlardan sonra ortaya çıkmıştır. Zaman yakınlığı nedensellik lehine bir ipucu verebilir fakat ağır enfeksiyon, ateş, uyku eksikliği ve eşlik eden ilaçlar aynı klinik tabloya yol açabilir. Tedavinin başlama tarihini, semptom zamanını, böbrek fonksiyonunu ve eşzamanlı kortikosteroid ya da MSS etkili ilaç kullanımını birlikte kaydetmek yararlıdır.",
        "sourceIds": [
          "fql_2024_cohort",
          "fql_2018_va"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Gözlemsel çalışma kanıtı",
        "body": "2024'te yayımlanan aktif karşılaştırıcılı kendi kendine kontrollü olgu serisi, akut nöropsikiyatrik olaylar için sağlık hizmeti başvurusu riskini değerlendirdi. Bu tasarım bazı sabit kişisel karıştırıcıları azaltabilir; ancak enfeksiyon şiddeti, tedaviyi başlatan klinik değişimler ve olay tanımına bağlı artık karıştırıcılık devam edebilir. İlaçlar arasında kesin nedensel üstünlük veya kişisel risk yüzdesi üretmek için tek bir gözlemsel sonuç yeterli değildir.",
        "sourceIds": [
          "fql_2024_cohort"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Enfeksiyon, deliryum ve farmakolojik etki",
        "body": "Yaşlı, böbrek fonksiyonu bozulmuş veya çoklu ilaç kullanan hastada yeni konfüzyon için sepsis, hipoksi, elektrolit bozuklukları, üremi, glukoz değişiklikleri ve antikolinerjik yük mutlaka değerlendirilmelidir. Halüsinasyon görülmesi birincil psikotik bozukluk tanısı için tek başına yeterli değildir. Deliryumda dikkat ve bilinç dalgalanmasını ölçmek, başlangıç zamanı ve gece-gündüz değişimini öğrenmek klinik ayırıcı tanıya katkı verir.",
        "sourceIds": [
          "fql_2018_va",
          "fql_2024_cohort"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Resmi uyarılar nasıl kullanılmalı?",
        "body": "FDA ürün uyarıları, florokinolonlarla ilişkili MSS ve psikiyatrik advers reaksiyonların fark edilmesini destekler. Bunları araştırma meta-analiziyle aynı sınıfa koymayın: etiket uyarısı klinik önlem ve düzenleyici değerlendirmedir; insidans ve karşılaştırmalı etki tahmini için ayrıca araştırma gerekir. Ciddi yeni nöropsikiyatrik belirti geliştiğinde antibiyotiğin güvenli alternatifini değerlendirmek için tedaviyi düzenleyen hekimle hızla iletişim kurulmalıdır.",
        "sourceIds": [
          "fql_2024_cohort",
          "fql_2018_va"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Psikiyatrik konsültasyonda kayıt",
        "body": "Değerlendirmede belirtilerin başladığı gün, antibiyotiğin adı ve dozu, kreatinin/eGFR, enfeksiyon kaynağı, diğer ilaçlar ve önceki bilişsel durum kaydedilmelidir. Akatizi benzeri huzursuzluk, panik, deliryum ve psikotik tablo arasındaki fenomenoloji ayırt edilmelidir. Düzenleyici kurum önerileriyle uyumlu olarak ciddi semptomlarda zamanında klinik müdahale esastır; tek başına 'psikiyatrik ilaç başlanması' somatik nedeni gözden kaçırmamalıdır.",
        "sourceIds": [
          "fql_2024_cohort",
          "fql_2018_va"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Kanıt sınırı ve mesaj",
        "body": "Florokinolonla ilişkili nöropsikiyatrik yan etkiler klinik açıdan önemlidir; ancak bildirilen her olay ilacın kesin nedeni gösterilmiş bir etkisi değildir. Özellikle akılda tutulması gereken, önce tıbbi durumun ve deliryumun değerlendirilmesi, sonra ilaç zaman çizelgesinin analiz edilmesi ve ilgili branşla alternatif tedavinin konuşulmasıdır. Enfeksiyonu yetersiz tedavi etmek de ciddi risk oluşturabileceği için antibiyotik yönetimi disiplinler arası olmalıdır.",
        "sourceIds": [
          "fql_2024_cohort",
          "fql_2018_va"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "deepSectionsEN": [
      {
        "sectionId": "deep_1",
        "heading": "Which antibiotics are involved?",
        "body": "Systemic fluoroquinolones such as ciprofloxacin, levofloxacin and moxifloxacin treat selected bacterial infections. Reported neuropsychiatric effects include agitation, anxiety, insomnia, confusion, delirium, hallucinations and occasionally psychosis. Reliable agent-to-agent absolute-risk comparisons remain limited across outcomes. Antibiotic selection must account for infection, resistance, alternatives and the patient's broader safety profile.",
        "sourceIds": [
          "fql_2024_cohort",
          "fql_2018_va"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "Timing of possible reactions",
        "body": "Some neuropsychiatric reactions have been reported early during fluoroquinolone treatment, occasionally after initial doses. Temporal proximity can inform assessment, but severe infection, fever, sleep deprivation and co-medications can cause similar syndromes. Document antibiotic initiation, symptom onset, kidney function and any concurrent corticosteroids or centrally acting medicines in the same timeline.",
        "sourceIds": [
          "fql_2024_cohort",
          "fql_2018_va"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Evidence from comparative observational designs",
        "body": "A 2024 active-comparator self-controlled case-series study examined acute neuropsychiatric events requiring emergency or hospital care. This design can reduce some time-invariant personal confounding, yet infection severity, treatment-triggering clinical changes and outcome definitions remain possible sources of bias. A single observational estimate is not sufficient to assign definitive agent superiority or an individual risk percentage.",
        "sourceIds": [
          "fql_2024_cohort"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Infection, delirium and medication effects",
        "body": "In older patients, people with impaired kidney function or those receiving multiple medications, new confusion requires evaluation for sepsis, hypoxia, electrolyte disturbances, uremia, glycemic changes and anticholinergic burden. Hallucinations alone do not establish a primary psychotic disorder. Assessment of attention, fluctuating awareness, onset and day-night variation can help distinguish delirium from other psychiatric presentations.",
        "sourceIds": [
          "fql_2018_va",
          "fql_2024_cohort"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "How to use regulatory warnings",
        "body": "FDA labeling identifies central nervous system and psychiatric adverse reactions associated with fluoroquinolones. Regulatory warnings should not be treated as though they were comparative meta-analyses: they inform clinical precaution, while estimating incidence or comparative effects requires additional research. Serious new neuropsychiatric symptoms warrant prompt coordination with the treating clinician about appropriate antibiotic alternatives.",
        "sourceIds": [
          "fql_2024_cohort",
          "fql_2018_va"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Clinical documentation in consultation",
        "body": "Document onset date, antibiotic name and dose, renal function, infection source, co-prescriptions and baseline cognition. Distinguish subjective restlessness resembling akathisia, panic, delirium and psychotic symptoms phenomenologically. Timely action in serious presentations is central to safe care, and initiating a psychiatric medicine must not replace identifying and addressing a possible medical precipitant.",
        "sourceIds": [
          "fql_2024_cohort",
          "fql_2018_va"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Evidence limitations and key message",
        "body": "Fluoroquinolone-associated neuropsychiatric events matter clinically, but not every reported event has proven drug causation. Medical illness and delirium should be assessed first, followed by careful evaluation of the medication timeline and discussion of treatment alternatives with the relevant specialty. Undertreatment of infection is also hazardous, which makes antibiotic management inherently multidisciplinary.",
        "sourceIds": [
          "fql_2024_cohort",
          "fql_2018_va"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "faqsTR": [
      {
        "question": "Siprofloksasin anksiyete veya halüsinasyon yapabilir mi?",
        "answer": "Florokinolonlarla nöropsikiyatrik reaksiyonlar raporlanmıştır; enfeksiyon ve deliryum gibi alternatif nedenler de araştırılmalıdır.",
        "sourceIds": [
          "fql_2024_cohort"
        ]
      },
      {
        "question": "Bu belirtiler her hastada görülür mü?",
        "answer": "Hayır, bildirilen reaksiyonların tüm kullanıcılar için geçerli bir sıklığı yoktur ve risk bireysel bağlama göre değişir.",
        "sourceIds": [
          "fql_2024_cohort"
        ]
      },
      {
        "question": "Deliryumla primer psikoz nasıl ayrılır?",
        "answer": "Dikkat bozukluğu, akut başlangıç, dalgalı bilinç ve tıbbi nedenler deliryum açısından özellikle değerlendirilmelidir.",
        "sourceIds": [
          "fql_2018_va"
        ]
      }
    ],
    "faqsEN": [
      {
        "question": "Can ciprofloxacin be linked to anxiety or hallucinations?",
        "answer": "Neuropsychiatric reactions have been reported with fluoroquinolones; infection and delirium require assessment as alternative explanations.",
        "sourceIds": [
          "fql_2024_cohort"
        ]
      },
      {
        "question": "Do these symptoms occur in every patient?",
        "answer": "No; there is no uniform incidence for all users, and context influences risk.",
        "sourceIds": [
          "fql_2024_cohort"
        ]
      },
      {
        "question": "How should delirium be distinguished from primary psychosis?",
        "answer": "Impaired attention, acute onset, fluctuating awareness and medical precipitants are especially important for delirium assessment.",
        "sourceIds": [
          "fql_2018_va"
        ]
      }
    ],
    "clinicalSafety": {
      "notMedicalAdviceTR": "Bu içerik genel bilimsel bilgilendirmedir; bireysel tanı veya reçeteleme kararı yerine geçmez.",
      "notMedicalAdviceEN": "This evidence summary is educational and does not replace individualized clinical assessment or prescribing.",
      "urgentEvaluationTR": "Yeni intihar düşüncesi, ağır davranış değişikliği, akut konfüzyon veya psikotik belirtilerde gecikmeden klinik değerlendirme gerekir.",
      "urgentEvaluationEN": "New suicidal ideation, severe behavioral change, acute confusion or psychotic symptoms require timely clinical assessment.",
      "noAutomaticNoindexForReview": true,
      "showSourceTypeSeparately": true,
      "claimOutcomesSpecific": true
    },
    "structuredMetadata": {
      "public": true,
      "indexEligible": true,
      "physicianReviewStatus": "pending",
      "contentType": "clinical_evidence_review",
      "searchVolumeMeasured": false,
      "seoTermsAreHypotheses": true,
      "permalinkTR": "/ilaclarin-psikiyatrik-yan-etkileri/florokinolon-anksiyete-psikoz-deliryum",
      "permalinkEN": "/en/psychiatric-side-effects-of-medications/fluoroquinolones-delirium-psychosis",
      "schemaAllowed": [
        "Article",
        "BreadcrumbList",
        "WebPage"
      ],
      "doNotAdd": [
        "fabricated_author_professor",
        "fake_reviewedBy",
        "FAQPage_schema_unless_eligible",
        "keyword_stuffing",
        "unverified_TITCK_approval"
      ],
      "editorialDate": "2026-12-19",
      "dateModifiedRule": "Use actual publication/content modification date, not build timestamp",
      "canonicalHost": "https://trpsikiyatri.com"
    },
    "searchIntentTR": {
      "primary": [
        "siprofloksasin psikoz",
        "levofloksasin anksiyete"
      ],
      "secondary": [
        "antibiyotik deliryum"
      ],
      "questionKeywords": [
        "Siprofloksasin anksiyete veya halüsinasyon yapabilir mi?",
        "Bu belirtiler her hastada görülür mü?",
        "Deliryumla primer psikoz nasıl ayrılır?"
      ]
    },
    "searchIntentEN": {
      "primary": [
        "ciprofloxacin psychiatric adverse effects",
        "levofloxacin delirium"
      ],
      "secondary": [
        "fluoroquinolone psychosis"
      ],
      "questionKeywords": [
        "Can ciprofloxacin be linked to anxiety or hallucinations?",
        "Do these symptoms occur in every patient?",
        "How should delirium be distinguished from primary psychosis?"
      ]
    },
    "claimMap": [
      {
        "claimId": "florokinolon-anksiyete-psikoz-deliryum_fql_association",
        "claimTR": "Bazı kohortlarda florokinolon ve nöropsikiyatrik olay ilişkisi vardır.",
        "claimEN": "Several cohorts link fluoroquinolones with neuropsychiatric events.",
        "evidenceTier": "B",
        "confidence": "orta",
        "limitationsTR": "Enfeksiyon ve antibiyotik seçimine bağlı karıştırıcılar.",
        "sourceIds": [
          "fql_2024_cohort",
          "fql_2026_cohort",
          "fql_2018_va"
        ]
      }
    ],
    "renderSequence": [
      "h1",
      "subheading",
      "directAnswer",
      "sections",
      "deepSections",
      "evidenceClaims",
      "clinicalSafety",
      "claimMap",
      "faqs",
      "sourceList",
      "relatedLinks"
    ]
  },
  {
    "slug": "hormonal-kontrasepsiyon-depresyon-duygudurum",
    "titleTR": "Doğum Kontrol Hapları ve Depresyon: Kanıtlar Ne Diyor?",
    "titleEN": "Hormonal Contraception and Depression: What Evidence Shows",
    "category": "endocrinology",
    "canonicalPathTR": "/ilaclarin-psikiyatrik-yan-etkileri/hormonal-kontrasepsiyon-depresyon-duygudurum",
    "canonicalPathEN": "/en/psychiatric-side-effects-of-medications/hormonal-contraception-depression",
    "metaTitleTR": "Doğum Kontrol Hapları ve Depresyon: Kanıtlar Ne Diyor? | TRPsikiyatri",
    "metaTitleEN": "Hormonal Contraception and Depression: What Evidence Shows | TRPsikiyatri",
    "metaDescriptionTR": "Hormonal kontrasepsiyon ve depresyon arasındaki ilişki yönteme, yaşa ve çalışma tasarımına göre değişir.",
    "metaDescriptionEN": "The relationship between hormonal contraception and depression varies by formulation, age and study design.",
    "directAnswerTR": "Hormonal kontrasepsiyon ve depresyon arasındaki ilişki yönteme, yaşa ve çalışma tasarımına göre değişir. Büyük gözlemsel kohortlarda bazı risk artışları bildirilirken, randomize çalışmaların ağ meta-analizi ortalama depresif belirtilerde belirgin bir kötüleşme göstermedi.",
    "directAnswerEN": "The relationship between hormonal contraception and depression varies by formulation, age and study design. Some large cohorts report associations, whereas a randomized-trial network meta-analysis found no clear average worsening of depressive symptoms.",
    "sectionsTR": [
      {
        "heading": "Neden çalışmalar farklı?",
        "body": "2016 Danimarka kohortu özellikle ergenlerde hormonal kontrasepsiyon ile antidepresan kullanımı/yeni depresyon tanısı arasında ilişki bildirdi. 2021 randomize ağ meta-analizi ise kısa dönemde genel depresif belirti kötüleşmesi göstermedi; genç ve hassas alt gruplar hakkında belirsizlik bulunmaktadır."
      },
      {
        "heading": "Kişisel risk değerlendirmesi",
        "body": "Daha önceki ruhsal hastalıklar, premenstrüel belirtiler, doğum sonrası dönem, farklı progestinler ve eşzamanlı stresörler ayrı ele alınmalıdır. Farklı kontrasepsiyon türlerinin tek bir sınıf riskiyle anlatılması hatalı olur."
      },
      {
        "heading": "Klinik yaklaşım",
        "body": "Yeni belirti ile yöntem başlangıcı arasındaki zaman, önceki benzer deneyimler ve diğer nedenler değerlendirilerek jinekoloji ve psikiyatri birlikte karar verebilir. Ruhsal yakınması olan tüm kişilerin hormonlu yöntemlerden kategorik olarak kaçınması gerektiği sonucuna varılamaz."
      }
    ],
    "sectionsEN": [
      {
        "heading": "Why study results vary",
        "body": "A large Danish cohort reported associations, especially among adolescents, with antidepressant use and depression diagnoses. A 2021 randomized network meta-analysis found no clear average short-term increase in depressive symptoms; younger vulnerable groups remain incompletely characterized."
      },
      {
        "heading": "Individualized risk",
        "body": "Different contraceptive formulations, baseline mood disorders, premenstrual symptoms and concurrent stressors should be considered separately rather than treating all hormonal methods as one exposure."
      },
      {
        "heading": "Clinical approach",
        "body": "Evaluate timing, prior reactions and competing explanations with gynecology and mental health clinicians. Available evidence does not support blanket avoidance of hormonal contraception for all patients with mood symptoms."
      }
    ],
    "evidenceClaims": [
      {
        "key": "cohort_assoc",
        "claimTR": "Bazı kohortlarda depresyonla ilişki bildirilmiştir.",
        "claimEN": "Some cohorts show an association with depression.",
        "evidenceLevel": "B",
        "confidence": "orta",
        "limitationsTR": "Endikasyon, yaş, başvuru ve tanı kodu yanlılığı."
      },
      {
        "key": "rct_no_average",
        "claimTR": "Randomize kanıt ortalama belirti kötüleşmesini doğrulamamıştır.",
        "claimEN": "Randomized evidence does not demonstrate an average symptom increase.",
        "evidenceLevel": "A",
        "confidence": "orta",
        "limitationsTR": "Kısa takip ve ergen/duyarlı alt gruplarda temsil sınırlı."
      }
    ],
    "referenceIds": [
      "contracep_jama_2016",
      "contracep_nma_2021"
    ],
    "seoKeywordsTR": [
      "doğum kontrol hapı depresyon",
      "hormonal spiral anksiyete",
      "progesteron ruh hali"
    ],
    "seoKeywordsEN": [
      "birth control pill depression",
      "hormonal contraception mood meta-analysis"
    ],
    "relatedMedicationIds": [],
    "publication": {
      "public": true,
      "indexEligible": true,
      "physicianSignoff": false,
      "showEvidenceLimitations": true
    },
    "editorialNotes": null,
    "slugEN": "hormonal-contraception-depression",
    "contentVersion": "2.0-DEEP-2026-12-19",
    "clinicianAbstractTR": "Hormonal kontrasepsiyon ve depresyon arasındaki ilişki yönteme, yaşa ve çalışma tasarımına göre değişir. Büyük gözlemsel kohortlarda bazı risk artışları bildirilirken, randomize çalışmaların ağ meta-analizi ortalama depresif belirtilerde belirgin bir kötüleşme göstermedi. Değerlendirmede belirtilen çalışmanın örneklemi, sonlanımı ve düzenleyici kapsamı da göz önünde bulundurulmalıdır.",
    "clinicianAbstractEN": "The relationship between hormonal contraception and depression varies by formulation, age and study design. Some large cohorts report associations, whereas a randomized-trial network meta-analysis found no clear average worsening of depressive symptoms. Interpretation requires attention to the studied population, outcome definition and regulatory jurisdiction.",
    "deepSectionsTR": [
      {
        "sectionId": "deep_1",
        "heading": "Hormonal kontrasepsiyon tek bir ürün değildir",
        "body": "Kombine oral kontraseptifler, yalnız progestin içeren haplar, implantlar, enjeksiyonlar ve hormonlu rahim içi sistemler farklı hormon maruziyeti ve uygulama yollarına sahiptir. Kullanıcının yaşı, postpartum dönem, hormonal dalgalanmalar ve kontrasepsiyon seçimini etkileyen tıbbi nedenler de farklıdır. Bu heterojenliği göz ardı ederek 'doğum kontrol hapı depresyon yapar' veya 'yapmaz' biçiminde tüm yöntemleri kapsayan kesin iddialar bilimsel olarak yetersizdir.",
        "sourceIds": [
          "contracep_jama_2016",
          "contracep_nma_2021"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "Danimarka kohortundan ne öğrendik?",
        "body": "2016 JAMA Psychiatry ulusal kayıt araştırması hormonal kontrasepsiyon kullanımı ile daha sonra antidepresan kullanımı ve depresyon tanısı arasındaki ilişkileri inceledi. Bazı yaş ve ürün alt gruplarında daha yüksek ilişkili risk saptandı; özellikle ergen yaş grubu dikkat çekti. Bu, geniş örneklemli değerli bir farmakoepidemiyolojik sonuçtur fakat hormonal kontrasepsiyon seçiminin kendisi rastgele olmadığı için nedensellik kesinleşmez. Antidepresan reçetesi, yapılandırılmış depresyon tanısı yerine tam geçmez.",
        "sourceIds": [
          "contracep_jama_2016"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Randomize veriler neden farklı sonuca varabilir?",
        "body": "2021 randomize çalışma ağ meta-analizi, erişkin kadınlarda kısa dönem depresif belirti skorlarında plaseboya göre belirgin ortalama kötüleşme saptamadı. RCT tasarımı karıştırıcıları azaltır; ancak çalışmalara katılanlar, takip süresi, ergenlerin temsili ve psikiyatrik sonuçların gücü sınırlıdır. Gözlemsel çalışmalarda görülen ilişki ile randomize çalışmalardaki ortalama sıfıra yakın etki çelişki gibi görünse de farklı popülasyon ve sonuçları yansıtabilir.",
        "sourceIds": [
          "contracep_nma_2021",
          "contracep_jama_2016"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Bireysel belirtilerin değerlendirilmesi",
        "body": "Kontraseptif başlandıktan sonra yeni depresif belirti, irritabilite veya anksiyete bildirilirse başlangıç ruhsal öykü, menstrüel döngü, PMDD/PMDB, postpartum dönem, uyku ve yaşam olayları değerlendirilmelidir. Belirtilerin yalnızca takvimsel birlikteliği nedeni kanıtlamaz, fakat kişinin deneyimi de yok sayılmamalıdır. Doğurganlık planı, kontraseptif etkinlik, yan etki toleransı ve önceki tedavi deneyimleri birlikte ele alınmalıdır.",
        "sourceIds": [
          "contracep_jama_2016",
          "contracep_nma_2021"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Ergenler ve özel gruplar",
        "body": "Ergenlerde hormonal kontrasepsiyonun psikiyatrik etkileri konusunda doğrudan randomize kanıt daha sınırlıdır; gözlemsel risk sinyallerinin bu yaş grubunda farklılaşması daha iyi çalışmalar gerektirir. Önceden depresyon veya bipolar bozukluğu olan kişilerde de yöntem seçimi bireyselleştirilmelidir. Bu belirsizlik, kişiyi etkili kontrasepsiyondan mahrum bırakacak genel yasak anlamına gelmez. Risk iletişimi hem ruh sağlığı hem üreme sağlığı sonuçlarını dikkate almalıdır.",
        "sourceIds": [
          "contracep_jama_2016",
          "contracep_nma_2021"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Ortak karar süreci",
        "body": "Hekim, hastanın önceliklerine göre aynı klinik faydayı sağlayabilecek farklı yöntemlerin avantajlarını ve olası dezavantajlarını tartışabilir. Bir yöntemin değiştirilmesi düşünülüyorsa gebelikten korunma sürekliliği ve yeni yöntemin uygunluğu planlanmalıdır. Semptomların takibi için basit, tutarlı bir zaman çizelgesi yararlı olabilir. Kaynaklar psikiyatrik sonucu kesin belirleyen bireysel bir 'en iyi hormon' algoritması sunmamaktadır.",
        "sourceIds": [
          "contracep_nma_2021",
          "contracep_jama_2016"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Özet",
        "body": "Hormonal kontrasepsiyon ve depresyon ilişkisi yöntem, yaş ve araştırma tasarımına göre değişken sonuçlar gösterir. Gözlemsel sinyaller dikkate değerdir, fakat randomize erişkin verileri ortalama kısa dönem depresif belirti artışını doğrulamamaktadır. Kişisel duygudurum değişikliği görüldüğünde değerlendirme yapılmalı; kontraseptif kararlar doğrulanmamış kesin risk sloganları yerine bilgilendirilmiş tercih ve güvenli seçeneklere dayanmalıdır.",
        "sourceIds": [
          "contracep_jama_2016",
          "contracep_nma_2021"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "deepSectionsEN": [
      {
        "sectionId": "deep_1",
        "heading": "Hormonal contraception is not one exposure",
        "body": "Combined oral contraceptives, progestin-only pills, implants, injections and hormonal intrauterine systems differ in hormone exposure and delivery. Age, postpartum state, hormonal variation and medical reasons for choosing a method also vary. Ignoring this heterogeneity and asserting that all hormonal contraception either causes or cannot cause depression is scientifically inadequate.",
        "sourceIds": [
          "contracep_jama_2016",
          "contracep_nma_2021"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "What the Danish cohort showed",
        "body": "A 2016 nationwide JAMA Psychiatry registry study examined hormonal contraceptive exposure in relation to later antidepressant use and recorded depression. Associations appeared stronger in some product and age groups, notably among adolescents. This is important pharmacoepidemiology, but choice of contraception was not randomized, so causality remains uncertain. Antidepressant prescribing also cannot serve as a perfect substitute for a structured depression diagnosis.",
        "sourceIds": [
          "contracep_jama_2016"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Why randomized trials may differ",
        "body": "A 2021 network meta-analysis of randomized trials found no clear average worsening in short-term depressive symptom scores versus placebo among studied women. Randomization reduces confounding, but recruitment, follow-up duration, adolescent representation and power for psychiatric outcomes are limited. The observational associations and near-null average randomized results may reflect different populations and endpoints rather than a simple one-study-versus-another verdict.",
        "sourceIds": [
          "contracep_nma_2021",
          "contracep_jama_2016"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Assessing individual mood complaints",
        "body": "When low mood, irritability or anxiety is reported after initiating contraception, assess prior psychiatric history, menstrual timing, premenstrual dysphoric symptoms, postpartum state, sleep and life events. Temporal association alone does not prove cause, but the patient's experience should not be dismissed. Reproductive goals, contraceptive effectiveness, tolerability and previous treatment experiences must be considered jointly.",
        "sourceIds": [
          "contracep_jama_2016",
          "contracep_nma_2021"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Adolescents and special populations",
        "body": "Direct randomized evidence on psychiatric outcomes in adolescents remains more limited, while observational signals may vary by age and formulation. People with prior depression or bipolar disorder also require individualized selection. Such uncertainty is not a justification for broad denial of effective contraception. Risk communication must consider both mental health and reproductive health outcomes.",
        "sourceIds": [
          "contracep_jama_2016",
          "contracep_nma_2021"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Shared decision-making",
        "body": "Clinicians can discuss advantages and disadvantages of alternative methods in light of each patient's priorities. If changing methods is considered, contraceptive continuity and suitability of the replacement should be planned. A simple, consistent symptom timeline may help interpretation. Current evidence does not support a universal individualized “best hormone for mood” algorithm.",
        "sourceIds": [
          "contracep_nma_2021",
          "contracep_jama_2016"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Evidence-based takeaway",
        "body": "The relationship between hormonal contraception and depression varies by method, age and study design. Observational signals deserve attention, but randomized adult data do not demonstrate an average short-term increase in depressive symptom severity. Individual mood changes still warrant assessment, while contraception decisions should rest on informed preferences and safe options rather than unproven universal risk slogans.",
        "sourceIds": [
          "contracep_jama_2016",
          "contracep_nma_2021"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "faqsTR": [
      {
        "question": "Doğum kontrol hapı depresyon yapar mı?",
        "answer": "Gözlemsel çalışmalarda ilişki bildirilmiştir, ancak randomize çalışma sentezinde yetişkinlerde ortalama belirti kötüleşmesi gösterilmemiştir.",
        "sourceIds": [
          "contracep_jama_2016",
          "contracep_nma_2021"
        ]
      },
      {
        "question": "Ergenler için aynı kanıt geçerli mi?",
        "answer": "Doğrudan RCT verisi daha sınırlı olduğundan ergenlerde kesin sonuç çıkarmak güçtür.",
        "sourceIds": [
          "contracep_nma_2021"
        ]
      },
      {
        "question": "Yeni duygudurum değişikliği olursa yöntem değişmeli mi?",
        "answer": "Önce belirtiler ve diğer etkenler değerlendirilir; değişiklik kararı kontraseptif süreklilik ve kişinin tercihleriyle birlikte planlanır.",
        "sourceIds": [
          "contracep_nma_2021"
        ]
      }
    ],
    "faqsEN": [
      {
        "question": "Do contraceptive pills cause depression?",
        "answer": "Observational associations exist, but randomized evidence synthesis did not detect average symptom worsening among studied adults.",
        "sourceIds": [
          "contracep_jama_2016",
          "contracep_nma_2021"
        ]
      },
      {
        "question": "Does the evidence apply equally to adolescents?",
        "answer": "Direct randomized evidence is more limited for adolescents, so firm generalizations are difficult.",
        "sourceIds": [
          "contracep_nma_2021"
        ]
      },
      {
        "question": "Should the method be changed if mood symptoms emerge?",
        "answer": "Assess symptoms and alternative causes first; any change should consider contraceptive continuity and individual preferences.",
        "sourceIds": [
          "contracep_nma_2021"
        ]
      }
    ],
    "clinicalSafety": {
      "notMedicalAdviceTR": "Bu içerik genel bilimsel bilgilendirmedir; bireysel tanı veya reçeteleme kararı yerine geçmez.",
      "notMedicalAdviceEN": "This evidence summary is educational and does not replace individualized clinical assessment or prescribing.",
      "urgentEvaluationTR": "Yeni intihar düşüncesi, ağır davranış değişikliği, akut konfüzyon veya psikotik belirtilerde gecikmeden klinik değerlendirme gerekir.",
      "urgentEvaluationEN": "New suicidal ideation, severe behavioral change, acute confusion or psychotic symptoms require timely clinical assessment.",
      "noAutomaticNoindexForReview": true,
      "showSourceTypeSeparately": true,
      "claimOutcomesSpecific": true
    },
    "structuredMetadata": {
      "public": true,
      "indexEligible": true,
      "physicianReviewStatus": "pending",
      "contentType": "clinical_evidence_review",
      "searchVolumeMeasured": false,
      "seoTermsAreHypotheses": true,
      "permalinkTR": "/ilaclarin-psikiyatrik-yan-etkileri/hormonal-kontrasepsiyon-depresyon-duygudurum",
      "permalinkEN": "/en/psychiatric-side-effects-of-medications/hormonal-contraception-depression",
      "schemaAllowed": [
        "Article",
        "BreadcrumbList",
        "WebPage"
      ],
      "doNotAdd": [
        "fabricated_author_professor",
        "fake_reviewedBy",
        "FAQPage_schema_unless_eligible",
        "keyword_stuffing",
        "unverified_TITCK_approval"
      ],
      "editorialDate": "2026-12-19",
      "dateModifiedRule": "Use actual publication/content modification date, not build timestamp",
      "canonicalHost": "https://trpsikiyatri.com"
    },
    "searchIntentTR": {
      "primary": [
        "doğum kontrol hapı depresyon",
        "hormonal spiral anksiyete"
      ],
      "secondary": [
        "progesteron ruh hali"
      ],
      "questionKeywords": [
        "Doğum kontrol hapı depresyon yapar mı?",
        "Ergenler için aynı kanıt geçerli mi?",
        "Yeni duygudurum değişikliği olursa yöntem değişmeli mi?"
      ]
    },
    "searchIntentEN": {
      "primary": [
        "birth control pill depression",
        "hormonal contraception mood meta-analysis"
      ],
      "secondary": [],
      "questionKeywords": [
        "Do contraceptive pills cause depression?",
        "Does the evidence apply equally to adolescents?",
        "Should the method be changed if mood symptoms emerge?"
      ]
    },
    "claimMap": [
      {
        "claimId": "hormonal-kontrasepsiyon-depresyon-duygudurum_cohort_assoc",
        "claimTR": "Bazı kohortlarda depresyonla ilişki bildirilmiştir.",
        "claimEN": "Some cohorts show an association with depression.",
        "evidenceTier": "B",
        "confidence": "orta",
        "limitationsTR": "Endikasyon, yaş, başvuru ve tanı kodu yanlılığı.",
        "sourceIds": [
          "contracep_jama_2016",
          "contracep_nma_2021"
        ]
      },
      {
        "claimId": "hormonal-kontrasepsiyon-depresyon-duygudurum_rct_no_average",
        "claimTR": "Randomize kanıt ortalama belirti kötüleşmesini doğrulamamıştır.",
        "claimEN": "Randomized evidence does not demonstrate an average symptom increase.",
        "evidenceTier": "A",
        "confidence": "orta",
        "limitationsTR": "Kısa takip ve ergen/duyarlı alt gruplarda temsil sınırlı.",
        "sourceIds": [
          "contracep_jama_2016",
          "contracep_nma_2021"
        ]
      }
    ],
    "renderSequence": [
      "h1",
      "subheading",
      "directAnswer",
      "sections",
      "deepSections",
      "evidenceClaims",
      "clinicalSafety",
      "claimMap",
      "faqs",
      "sourceList",
      "relatedLinks"
    ]
  },
  {
    "slug": "levetirasetam-keppra-ofke-irritabilite",
    "titleTR": "Levetirasetam (Keppra): İrritabilite, Agresyon ve Depresyon",
    "titleEN": "Levetiracetam: Irritability, Aggression and Depression",
    "category": "neurology",
    "canonicalPathTR": "/ilaclarin-psikiyatrik-yan-etkileri/levetirasetam-keppra-ofke-irritabilite",
    "canonicalPathEN": "/en/psychiatric-side-effects-of-medications/levetiracetam-irritability-aggression",
    "metaTitleTR": "Levetirasetam (Keppra): İrritabilite, Agresyon ve Depresyon | TRPsikiyatri",
    "metaTitleEN": "Levetiracetam: Irritability, Aggression and Depression | TRPsikiyatri",
    "metaDescriptionTR": "Levetirasetam kullanımında irritabilite, ajitasyon, agresyon, duygudurum değişikliği ve bazı hastalarda depresif belirtiler görülebilir.",
    "metaDescriptionEN": "Levetiracetam can be associated with irritability, agitation, aggression, mood changes and depressive symptoms.",
    "directAnswerTR": "Levetirasetam kullanımında irritabilite, ajitasyon, agresyon, duygudurum değişikliği ve bazı hastalarda depresif belirtiler görülebilir. Önceden psikiyatrik hastalık öyküsü risk değerlendirmesinde önemlidir; nöbet kontrolü nedeniyle tedavi değişiklikleri nörolojiyle planlanmalıdır.",
    "directAnswerEN": "Levetiracetam can be associated with irritability, agitation, aggression, mood changes and depressive symptoms. Psychiatric history is relevant to risk assessment; antiseizure treatment changes require neurology coordination.",
    "sectionsTR": [
      {
        "heading": "Hangi belirtiler?",
        "body": "Eski randomize çalışma güvenlik derlemeleri epilepsi hastalarında sinirlilik, hostilite, depresif belirtiler ve emosyonel labiliteyi plaseboya göre daha fazla bildirmiştir. 2026 sistematik meta-analizi nöropsikiyatrik advers olayları yeniden incelemiştir."
      },
      {
        "heading": "Kimlerde izlem daha önemli?",
        "body": "2019 JAMA Neurology kohortunda önceki depresyon, anksiyete, intihar düşüncesi ve diğer psikiyatrik öyküler yeni advers belirti riskiyle ilişkili bulundu. Epilepsinin kendisi, nöbetler ve eşzamanlı ilaçlar önemli karıştırıcılardır."
      },
      {
        "heading": "Klinik yaklaşım",
        "body": "Yeni ortaya çıkan saldırganlık, dürtüsellik, depresif belirtiler veya davranış değişiminde zaman ilişkisi, nöbet kontrolü, diğer antiepileptikler ve intihar riski değerlendirilir. Ani ilaç kesilmesi nöbet riskini artırabilir."
      }
    ],
    "sectionsEN": [
      {
        "heading": "Recognized symptoms",
        "body": "Clinical-trial safety reviews report increased irritability, hostility, mood symptoms and emotional lability in some epilepsy cohorts, while a 2026 systematic review re-evaluated broader neuropsychiatric adverse effects."
      },
      {
        "heading": "Risk modifiers",
        "body": "A 2019 JAMA Neurology cohort identified prior mood symptoms and psychiatric diagnoses among relevant risk factors; underlying epilepsy, seizure burden and comedications complicate causal interpretation."
      },
      {
        "heading": "Clinical approach",
        "body": "Evaluate new aggression, impulsivity or depressive symptoms in relation to treatment timing and seizure control. Abrupt medication cessation can precipitate seizures and should be avoided without specialist input."
      }
    ],
    "evidenceClaims": [
      {
        "key": "levet_behavior",
        "claimTR": "Levetirasetamla davranışsal advers olay ilişkisi desteklenmiştir.",
        "claimEN": "Association with behavioral adverse events is supported.",
        "evidenceLevel": "B",
        "confidence": "orta",
        "limitationsTR": "Çalışma popülasyonu, epilepsi ve önceden psikiyatrik hastalık etkileri."
      }
    ],
    "referenceIds": [
      "levet_jama_2019",
      "levet_meta_2026",
      "levet_rct_rev"
    ],
    "seoKeywordsTR": [
      "keppra sinirlilik",
      "levetirasetam depresyon",
      "epilepsi ilacı agresyon"
    ],
    "seoKeywordsEN": [
      "Keppra rage",
      "levetiracetam irritability",
      "antiepileptic depression risk"
    ],
    "relatedMedicationIds": [],
    "publication": {
      "public": true,
      "indexEligible": true,
      "physicianSignoff": false,
      "showEvidenceLimitations": true
    },
    "editorialNotes": null,
    "slugEN": "levetiracetam-irritability-aggression",
    "contentVersion": "2.0-DEEP-2026-12-19",
    "clinicianAbstractTR": "Levetirasetam kullanımında irritabilite, ajitasyon, agresyon, duygudurum değişikliği ve bazı hastalarda depresif belirtiler görülebilir. Önceden psikiyatrik hastalık öyküsü risk değerlendirmesinde önemlidir; nöbet kontrolü nedeniyle tedavi değişiklikleri nörolojiyle planlanmalıdır. Değerlendirmede belirtilen çalışmanın örneklemi, sonlanımı ve düzenleyici kapsamı da göz önünde bulundurulmalıdır.",
    "clinicianAbstractEN": "Levetiracetam can be associated with irritability, agitation, aggression, mood changes and depressive symptoms. Psychiatric history is relevant to risk assessment; antiseizure treatment changes require neurology coordination. Interpretation requires attention to the studied population, outcome definition and regulatory jurisdiction.",
    "deepSectionsTR": [
      {
        "sectionId": "deep_1",
        "heading": "Keppra rage: popüler ifadenin klinik karşılığı",
        "body": "Levetirasetam kullanımı sırasında bazı kişiler irritabilite, ajitasyon, öfke patlamaları, saldırgan davranış, depresif belirti veya daha nadiren psikotik yakınma bildirebilir. 'Keppra rage' bir resmi tanı değil, ilaçla ilişkili davranış değişikliklerini anlatan gayriresmî ifadedir. Bu belirtiler epilepsi hastalığı, nöbet sonrası dönem, uyku kaybı ve eşzamanlı antiepileptik ya da psikotrop ilaçlarla birlikte değerlendirilmelidir. İlaca bağlılık ve psikiyatrik eş tanılar da önemlidir.",
        "sourceIds": [
          "levet_jama_2019",
          "levet_rct_rev"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "Kimin riski daha yüksek olabilir?",
        "body": "JAMA Neurology'de yayımlanan risk modelleme çalışmasında, levetirasetam başlanmadan önce depresyon veya anksiyete öyküsünün sonraki psikiyatrik yan etki bildirimiyle ilişkili olduğu görüldü. Bu, bireysel kişide olayın kaçınılmaz olduğu ya da geliştirilmiş modelin her sağlık sisteminde aynı doğrulukla çalışacağı anlamına gelmez. Hastanın önceki saldırganlık veya duygudurum öyküsü, yakın çevre gözlemi ve nöbet kontrol ihtiyacı birlikte değerlendirilmelidir.",
        "sourceIds": [
          "levet_jama_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Kanıt türleri ve bildirim yanlılığı",
        "body": "Randomize epilepsi çalışmalarının yan etki kayıtları, klinik olgu serileri ve gerçek yaşam kohortları farklı sorulara yanıt verir. Kısa RCT'ler ciddi ya da seyrek davranışsal olayları saptamakta yetersiz kalabilir; açık gözlemsel araştırmalarda ise önceki psikiyatrik durum ve ilaç seçimi karıştırıcıdır. Klinik öykü ile çalışmalardaki genel olasılık değerlendirmesi ayrı tutulmalıdır. Yan etki olduğunu düşünmek, epilepsinin kendi davranışsal komplikasyonlarını otomatik dışlamaz.",
        "sourceIds": [
          "levet_rct_rev",
          "levet_jama_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Bipolar belirtiler, akatizi ve postiktal durum",
        "body": "İrritabilite tek başına mani tanısı değildir. Belirgin enerji artışı, uyku gereksiniminde azalma, taşkın davranış ve düşünce hızlanması manik sendrom açısından değerlendirilmelidir. Huzursuzluk ve öfke, akatizi benzeri öznel motor sıkıntıyla da ilişkili olabilir. Epilepside interiktal/postiktal psikiyatrik belirtiler ayrıca önem taşır. Belirtilerin nöbetlerle, ilacın başlanması/artırılmasıyla ve diğer ilaçlarla zamansal ilişkisi kaydedilmelidir.",
        "sourceIds": [
          "levet_jama_2019",
          "levet_rct_rev"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Tedavi kararında nöbet kontrolü",
        "body": "Şiddetli irritabilite veya saldırganlık geliştiğinde nöroloji ve psikiyatri ekiplerinin birlikte değerlendirmesi gerekir. Antiepileptik ilaçların plansız kesilmesi nöbetin kötüleşmesine veya status epileptikusa yol açabilir; bu nedenle güvenli değişiklik planı ilgili hekimle yapılmalıdır. Psikiyatrik tedavinin eklenmesi düşünülüyorsa etkileşimler, sedasyon ve nöbet eşiği dikkate alınmalıdır. Veri, herkes için tek bir 'davranış düzeltici' ilaç önermeyi desteklemez.",
        "sourceIds": [
          "levet_jama_2019",
          "levet_rct_rev"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Aile ve bakıcı izlemi",
        "body": "Özellikle çocuk ve ergenlerde veya içgörü sınırlı olduğunda yakınların gözlemleri belirtilerin başlangıç zamanını belirlemekte yararlı olabilir. Öfke patlamaları, okul veya iş işlevinde bozulma, uyku düzeni ve sosyal çatışmalar mümkünse somut örneklerle kaydedilmelidir. Bu tür bilgi toplama mahremiyet ve onam kurallarına uymalıdır. Ciddi saldırganlık veya özkıyım düşüncesi söz konusuysa sıradan poliklinik kontrolünün beklenmesi uygun değildir.",
        "sourceIds": [
          "levet_jama_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Kanıta dayalı sonuç",
        "body": "Levetirasetamla ilişkili davranışsal ve duygudurum yan etkileri klinik olarak tanınması gereken bir olgudur. Başlangıç psikiyatrik öyküsü yatkınlığa işaret edebilir, ancak tek bir hasta için olay önceden kesin hesaplanamaz. Klinik yaklaşım; fenomenolojik değerlendirme, nöbetle ilişkiyi sorgulama, ilaç zaman çizelgesi ve güvenli nöroloji-psikiyatri işbirliğini birleştirmelidir.",
        "sourceIds": [
          "levet_jama_2019",
          "levet_rct_rev"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "deepSectionsEN": [
      {
        "sectionId": "deep_1",
        "heading": "“Keppra rage” as a clinical phenomenon",
        "body": "Some people receiving levetiracetam report irritability, agitation, anger outbursts, aggressive behavior, depressive symptoms or, less commonly, psychotic experiences. “Keppra rage” is an informal expression, not a formal diagnosis. Symptoms must be interpreted alongside epilepsy itself, postictal states, sleep deprivation and co-prescribed antiseizure or psychotropic medicines. Adherence and psychiatric comorbidity also matter.",
        "sourceIds": [
          "levet_jama_2019",
          "levet_rct_rev"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "Who may be more susceptible?",
        "body": "A JAMA Neurology prediction-model study found that prior depression or anxiety was associated with subsequent recorded psychiatric adverse effects following levetiracetam initiation. This does not make an event inevitable for any one patient, nor does it establish universal transportability of a prediction model across clinical settings. Prior behavioral or mood history, caregiver observations and seizure-control needs should be considered together.",
        "sourceIds": [
          "levet_jama_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Evidence types and reporting bias",
        "body": "Behavioral adverse-event reporting in randomized epilepsy trials, clinical case series and real-world cohorts answers different questions. Short trials may miss uncommon serious behavioral events, while open observational studies face confounding from psychiatric history and treatment selection. The individual's clinical course should be distinguished from population-level estimates. Suspected medication effects do not automatically exclude epilepsy-related behavioral complications.",
        "sourceIds": [
          "levet_rct_rev",
          "levet_jama_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Distinguishing syndromes",
        "body": "Irritability alone does not establish mania. Elevated energy, reduced need for sleep, expansive behavior and racing thoughts require assessment for a manic syndrome. Restlessness and anger may also coexist with akathisia-like subjective motor distress. Interictal and postictal psychiatric presentations matter in epilepsy. Record timing relative to seizures, initiation or dose escalation, and other medicines.",
        "sourceIds": [
          "levet_jama_2019",
          "levet_rct_rev"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Seizure control must remain part of the decision",
        "body": "Severe irritability or aggression warrants joint neurology and psychiatry assessment. Abrupt, unplanned discontinuation of antiseizure therapy can worsen seizures or precipitate status epilepticus, so changes require a coordinated plan. If a psychiatric treatment is considered, interactions, sedation and seizure threshold must be reviewed. Available evidence does not support a single universal medicine to “correct” behavioral symptoms.",
        "sourceIds": [
          "levet_jama_2019",
          "levet_rct_rev"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Family and caregiver observations",
        "body": "Caregiver observations can help identify onset when the person is a child, adolescent or has limited insight. Record concrete examples of anger episodes, school or occupational decline, sleep changes and social conflict when possible. Information gathering must respect consent and confidentiality. Serious aggression or suicidal ideation requires prompt assessment rather than waiting for a routine follow-up appointment.",
        "sourceIds": [
          "levet_jama_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Evidence-based conclusion",
        "body": "Behavioral and mood adverse effects associated with levetiracetam are clinically important to recognize. Baseline psychiatric history may indicate susceptibility, but an event cannot be predicted with certainty in an individual. A defensible approach combines phenomenological assessment, seizure-related differential diagnosis, a clear medication timeline and safe neurology–psychiatry collaboration.",
        "sourceIds": [
          "levet_jama_2019",
          "levet_rct_rev"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "faqsTR": [
      {
        "question": "Keppra rage bilimsel bir tanı mıdır?",
        "answer": "Hayır; levetirasetamla ilişkili öfke veya irritabiliteyi anlatan gayriresmî bir ifadedir.",
        "sourceIds": [
          "levet_jama_2019"
        ]
      },
      {
        "question": "Psikiyatrik öykü riski etkiler mi?",
        "answer": "Önceden anksiyete veya depresyon öyküsü bazı kohortlarda sonraki psikiyatrik olayla ilişkili bulunmuştur.",
        "sourceIds": [
          "levet_jama_2019"
        ]
      },
      {
        "question": "İlaç aniden kesilebilir mi?",
        "answer": "Epilepside plansız kesilme nöbet kontrolünü bozabileceğinden ilgili hekimle güvenli değişiklik planı yapılmalıdır.",
        "sourceIds": [
          "levet_jama_2019"
        ]
      }
    ],
    "faqsEN": [
      {
        "question": "Is “Keppra rage” a formal diagnosis?",
        "answer": "No; it is an informal description of anger or irritability associated with levetiracetam.",
        "sourceIds": [
          "levet_jama_2019"
        ]
      },
      {
        "question": "Does psychiatric history affect risk?",
        "answer": "Prior anxiety or depression was associated with subsequent psychiatric events in a cohort-based risk study.",
        "sourceIds": [
          "levet_jama_2019"
        ]
      },
      {
        "question": "Can levetiracetam be stopped suddenly?",
        "answer": "Unplanned discontinuation in epilepsy can compromise seizure control; coordinate any change with the treating clinician.",
        "sourceIds": [
          "levet_jama_2019"
        ]
      }
    ],
    "clinicalSafety": {
      "notMedicalAdviceTR": "Bu içerik genel bilimsel bilgilendirmedir; bireysel tanı veya reçeteleme kararı yerine geçmez.",
      "notMedicalAdviceEN": "This evidence summary is educational and does not replace individualized clinical assessment or prescribing.",
      "urgentEvaluationTR": "Yeni intihar düşüncesi, ağır davranış değişikliği, akut konfüzyon veya psikotik belirtilerde gecikmeden klinik değerlendirme gerekir.",
      "urgentEvaluationEN": "New suicidal ideation, severe behavioral change, acute confusion or psychotic symptoms require timely clinical assessment.",
      "noAutomaticNoindexForReview": true,
      "showSourceTypeSeparately": true,
      "claimOutcomesSpecific": true
    },
    "structuredMetadata": {
      "public": true,
      "indexEligible": true,
      "physicianReviewStatus": "pending",
      "contentType": "clinical_evidence_review",
      "searchVolumeMeasured": false,
      "seoTermsAreHypotheses": true,
      "permalinkTR": "/ilaclarin-psikiyatrik-yan-etkileri/levetirasetam-keppra-ofke-irritabilite",
      "permalinkEN": "/en/psychiatric-side-effects-of-medications/levetiracetam-irritability-aggression",
      "schemaAllowed": [
        "Article",
        "BreadcrumbList",
        "WebPage"
      ],
      "doNotAdd": [
        "fabricated_author_professor",
        "fake_reviewedBy",
        "FAQPage_schema_unless_eligible",
        "keyword_stuffing",
        "unverified_TITCK_approval"
      ],
      "editorialDate": "2026-12-19",
      "dateModifiedRule": "Use actual publication/content modification date, not build timestamp",
      "canonicalHost": "https://trpsikiyatri.com"
    },
    "searchIntentTR": {
      "primary": [
        "keppra sinirlilik",
        "levetirasetam depresyon"
      ],
      "secondary": [
        "epilepsi ilacı agresyon"
      ],
      "questionKeywords": [
        "Keppra rage bilimsel bir tanı mıdır?",
        "Psikiyatrik öykü riski etkiler mi?",
        "İlaç aniden kesilebilir mi?"
      ]
    },
    "searchIntentEN": {
      "primary": [
        "Keppra rage",
        "levetiracetam irritability"
      ],
      "secondary": [
        "antiepileptic depression risk"
      ],
      "questionKeywords": [
        "Is “Keppra rage” a formal diagnosis?",
        "Does psychiatric history affect risk?",
        "Can levetiracetam be stopped suddenly?"
      ]
    },
    "claimMap": [
      {
        "claimId": "levetirasetam-kepprarage-irritabilite_levet_behavior",
        "claimTR": "Levetirasetamla davranışsal advers olay ilişkisi desteklenmiştir.",
        "claimEN": "Association with behavioral adverse events is supported.",
        "evidenceTier": "B",
        "confidence": "orta",
        "limitationsTR": "Çalışma popülasyonu, epilepsi ve önceden psikiyatrik hastalık etkileri.",
        "sourceIds": [
          "levet_jama_2019",
          "levet_meta_2026",
          "levet_rct_rev"
        ]
      }
    ],
    "renderSequence": [
      "h1",
      "subheading",
      "directAnswer",
      "sections",
      "deepSections",
      "evidenceClaims",
      "clinicalSafety",
      "claimMap",
      "faqs",
      "sourceList",
      "relatedLinks"
    ],
    "legacyProposedAliasesTR": [
      "/ilaclarin-psikiyatrik-yan-etkileri/levetirasetam-kepprarage-irritabilite"
    ]
  },
  {
    "slug": "vareniklin-champix-psikiyatrik-guvenlik",
    "titleTR": "Vareniklin: Depresyon ve İntihar Riski — EAGLES Bulguları",
    "titleEN": "Varenicline: Psychiatric Safety and the EAGLES Trial",
    "category": "addiction",
    "canonicalPathTR": "/ilaclarin-psikiyatrik-yan-etkileri/vareniklin-champix-psikiyatrik-guvenlik",
    "canonicalPathEN": "/en/psychiatric-side-effects-of-medications/varenicline-eagles-psychiatric-safety",
    "metaTitleTR": "Vareniklin: Depresyon ve İntihar Riski — EAGLES Bulguları | TRPsikiyatri",
    "metaTitleEN": "Varenicline: Psychiatric Safety and the EAGLES Trial | TRPsikiyatri",
    "metaDescriptionTR": "Vareniklinle ilişkili ciddi nöropsikiyatrik risk endişeleri, EAGLES randomize çalışmasında geniş psikiyatrik ve psikiyatrik olmayan örneklemde araştırıldı.",
    "metaDescriptionEN": "The EAGLES randomized trial evaluated neuropsychiatric safety of varenicline among smokers with and without psychiatric disorders and did not detect a significant excess…",
    "directAnswerTR": "Vareniklinle ilişkili ciddi nöropsikiyatrik risk endişeleri, EAGLES randomize çalışmasında geniş psikiyatrik ve psikiyatrik olmayan örneklemde araştırıldı. Çalışma varenicline veya bupropionla plaseboya kıyasla anlamlı nöropsikiyatrik advers olay artışı göstermedi.",
    "directAnswerEN": "The EAGLES randomized trial evaluated neuropsychiatric safety of varenicline among smokers with and without psychiatric disorders and did not detect a significant excess of serious neuropsychiatric events versus placebo.",
    "sectionsTR": [
      {
        "heading": "Birincil kanıt",
        "body": "Lancet 2016 EAGLES çalışması varenicline, bupropion, nikotin bandı ve plaseboyu karşılaştırdı. Psikotik, anksiyete ve duygudurum bozukluğu alt grupları 2019 ikincil analizde ayrıntılı incelendi."
      },
      {
        "heading": "Yan etki ile yoksunluğu ayırmak",
        "body": "Sigara bırakma sürecindeki uykusuzluk, huzursuzluk ve duygudurum değişiklikleri nikotin yoksunluğundan da kaynaklanabilir. Vareniklin için bulantı ve canlı/anormal rüyalar gibi yan etkiler ayrıca sorgulanmalıdır."
      },
      {
        "heading": "Klinik değerlendirme",
        "body": "Önceden intihar düşüncesi, aktif kaygı veya ağır psikiyatrik belirtiler varsa tedavi izleminde bireysel değerlendirme gerekir; çalışma bulgusu hiç kimse için sıfır risk anlamına gelmez."
      }
    ],
    "sectionsEN": [
      {
        "heading": "Primary evidence",
        "body": "The Lancet 2016 EAGLES RCT compared varenicline, bupropion, nicotine replacement and placebo; a 2019 secondary analysis examined psychotic, anxiety and mood disorder subgroups."
      },
      {
        "heading": "Drug effects versus withdrawal",
        "body": "Sleep disturbance, restlessness and mood symptoms may arise from nicotine withdrawal itself. Nausea and abnormal or vivid dreams remain relevant medication-related symptoms."
      },
      {
        "heading": "Individual assessment",
        "body": "Baseline suicidality, anxiety and active psychiatric illness require standard monitoring; a null group-level signal never proves zero individual risk."
      }
    ],
    "evidenceClaims": [
      {
        "key": "var_eagles",
        "claimTR": "EAGLES RCT ciddi nöropsikiyatrik olaylarda anlamlı artış göstermedi.",
        "claimEN": "EAGLES RCT did not find significantly increased severe neuropsychiatric events.",
        "evidenceLevel": "A",
        "confidence": "orta-yüksek",
        "limitationsTR": "Olaylar seyrek; seçilmiş katılımcılar; sigara yoksunluğu eşlik eder."
      }
    ],
    "referenceIds": [
      "var_eagles_2016",
      "var_eagles_psych_2019"
    ],
    "seoKeywordsTR": [
      "champix depresyon",
      "vareniklin intihar riski",
      "sigara bırakma ilacı psikiyatrik yan etki"
    ],
    "seoKeywordsEN": [
      "varenicline psychiatric safety",
      "EAGLES study varenicline depression",
      "Champix suicide risk"
    ],
    "relatedMedicationIds": [
      "varenicline"
    ],
    "publication": {
      "public": true,
      "indexEligible": true,
      "physicianSignoff": false,
      "showEvidenceLimitations": true
    },
    "editorialNotes": null,
    "slugEN": "varenicline-eagles-psychiatric-safety",
    "contentVersion": "2.0-DEEP-2026-12-19",
    "clinicianAbstractTR": "Vareniklinle ilişkili ciddi nöropsikiyatrik risk endişeleri, EAGLES randomize çalışmasında geniş psikiyatrik ve psikiyatrik olmayan örneklemde araştırıldı. Çalışma varenicline veya bupropionla plaseboya kıyasla anlamlı nöropsikiyatrik advers olay artışı göstermedi. Değerlendirmede belirtilen çalışmanın örneklemi, sonlanımı ve düzenleyici kapsamı da göz önünde bulundurulmalıdır.",
    "clinicianAbstractEN": "The EAGLES randomized trial evaluated neuropsychiatric safety of varenicline among smokers with and without psychiatric disorders and did not detect a significant excess of serious neuropsychiatric events versus placebo. Interpretation requires attention to the studied population, outcome definition and regulatory jurisdiction.",
    "deepSectionsTR": [
      {
        "sectionId": "deep_1",
        "heading": "Sigara bırakmanın kendi belirtileri",
        "body": "Nikotin yoksunluğu irritabilite, anksiyete, huzursuzluk, düşük duygudurum, konsantrasyon zorluğu ve uyku değişikliği oluşturabilir. Bu belirtiler vareniklin tedavisiyle aynı döneme denk gelebilir ve yanlışlıkla doğrudan ilaca bağlanabilir. Başlangıç psikiyatrik tablo, sigara tüketimi ve bırakma tarihi birlikte kaydedilmelidir. Şiddetli yeni belirtileri sırf yoksunluk diye normalleştirmek de doğru değildir.",
        "sourceIds": [
          "var_eagles_2016",
          "var_eagles_psych_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "EAGLES çalışmasının temel bulguları",
        "body": "EAGLES, vareniklin, bupropion, nikotin bandı ve plaseboyu; psikiyatrik tanısı olan ve olmayan sigara içicilerinde karşılaştıran büyük, çift kör randomize çalışmadır. Birincil nöropsikiyatrik güvenlilik sonlanımlarında vareniklin için belirgin artmış risk gösterilmedi. Psikiyatrik kohortta orta-ağır olaylar yine gözlendi; bu, altta yatan psikiyatrik hastalık, nikotin yoksunluğu ve tedavi ortamında yakın izlemin önemini azaltmaz.",
        "sourceIds": [
          "var_eagles_2016"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Tanı gruplarına göre ikincil analiz",
        "body": "Psikotik, anksiyete ve duygudurum bozuklukları alt gruplarının ikincil analizi vareniklinin etkili sigara bırakma seçeneği olabileceğini, nöropsikiyatrik olay riskinde belirgin ilaç atfedilebilir artışın gösterilmediğini destekledi. Bununla birlikte alt gruplar daha küçük örneklemler oluşturur; ağır, kararsız veya akut kriz durumları temel çalışma popülasyonunu tam temsil etmeyebilir. Sonuçlar yeni başlayan psikiyatrik semptomların mutlaka değerlendirileceği klinik ilkesiyle birlikte yorumlanmalıdır.",
        "sourceIds": [
          "var_eagles_psych_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Sık yakınmalar ve ayırıcı tanı",
        "body": "Canlı rüyalar, bulantı ve uyku bozuklukları vareniklin kullanımında bildirilebilir. Huzursuzluk ve kötü duygudurumun geliştiği dönemde nikotin alımındaki azalma, yoksunluk, mevcut antidepresan düzeni ve yaşam stresleri önemlidir. Sigarayı bırakmak ayrıca CYP1A2 indüksiyonunun azalması nedeniyle klozapin veya olanzapin gibi ilaçların düzeyini etkileyebilir; bu değişim vareniklinin doğrudan farmakokinetik etkisiyle karıştırılmamalıdır.",
        "sourceIds": [
          "var_eagles_2016",
          "var_eagles_psych_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Ciddi belirtilerde yaklaşım",
        "body": "Yeni ağır depresif epizod, kendine zarar verme düşüncesi, psikotik belirti veya ağır ajitasyon varlığında ivedi klinik risk değerlendirmesi gerekir. Tedavi ve sigara bırakma planı, ruhsal durumu takip eden hekimle birlikte gözden geçirilmelidir. Vareniklinin büyük çalışmalardaki genel güvenlilik verisi, her bireyin deneyimini geçersiz kılmaz. Nedensellik değerlendirmesi zamansal ilişkiyi, alternatif açıklamaları ve hastanın genel klinik durumunu kapsamalıdır.",
        "sourceIds": [
          "var_eagles_2016"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Etkinlik ve güvenliliği birlikte değerlendirme",
        "body": "Sigaranın bırakılması kardiyovasküler, solunumsal ve genel sağlık açısından önemli fayda sağlar. Psikiyatrik tanısı olan kişileri etkili bırakma tedavilerinden kategorik olarak dışlamak uygun değildir. EAGLES sonuçları, hastanın öncelikleri ve klinik izlemle birlikte vareniklin kullanımını değerlendirmeye olanak verir. Uyku ve duygudurum değişikliklerini konuşmak, bırakma sürecindeki güçlükleri azaltabilecek desteklerin planlanmasına da yardım eder.",
        "sourceIds": [
          "var_eagles_2016",
          "var_eagles_psych_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Kanıtın sınırları",
        "body": "Büyük bir randomize çalışmanın olumsuz güvenlilik sinyali bulmaması sıfır risk kanıtı değildir; çok nadir olaylar, kısa ve uzun dönem alt gruplar farklı araştırmalar gerektirebilir. Ancak mevcut güçlü karşılaştırmalı kanıt vareniklinin psikiyatrik bozukluğu olan herkes için tehlikeli olduğu yönünde genel bir iddiayı desteklemiyor. Bireysel izlemle etkili sigara bırakma tedavisi sunmak dengeli bir yaklaşımdır.",
        "sourceIds": [
          "var_eagles_2016",
          "var_eagles_psych_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "deepSectionsEN": [
      {
        "sectionId": "deep_1",
        "heading": "Symptoms caused by smoking cessation itself",
        "body": "Nicotine withdrawal can cause irritability, anxiety, restlessness, low mood, impaired concentration and sleep changes. These symptoms may coincide with varenicline treatment and be misattributed to the drug. Record baseline psychiatric presentation, smoking intensity and the quit date together. Severe new symptoms should not simply be normalized as withdrawal either.",
        "sourceIds": [
          "var_eagles_2016",
          "var_eagles_psych_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_2",
        "heading": "What EAGLES actually studied",
        "body": "EAGLES was a large double-blind randomized trial comparing varenicline, bupropion, nicotine patches and placebo in smokers with and without psychiatric disorders. It did not identify a significant increased risk with varenicline for the prespecified composite neuropsychiatric safety endpoint. Moderate-to-severe events nevertheless occurred in the psychiatric cohort, emphasizing the importance of baseline illness, nicotine withdrawal and follow-up.",
        "sourceIds": [
          "var_eagles_2016"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_3",
        "heading": "Diagnostic subgroup analysis",
        "body": "Secondary EAGLES analyses across psychotic, anxiety and mood-disorder cohorts supported varenicline as an effective smoking-cessation option without demonstrating a marked drug-attributable increase in the studied neuropsychiatric endpoint. Subgroups are smaller, and severe unstable or acute psychiatric crises may not be fully represented. These findings must coexist with the clinical requirement to evaluate new psychiatric symptoms whenever they appear.",
        "sourceIds": [
          "var_eagles_psych_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_4",
        "heading": "Common complaints and differential diagnosis",
        "body": "Vivid dreams, nausea and sleep disturbance may be reported during varenicline use. When restlessness or low mood develops, consider changes in nicotine intake, withdrawal, existing antidepressants and stressors. Smoking cessation itself can also reduce CYP1A2 induction and alter concentrations of medicines such as clozapine or olanzapine; this should not be mistaken for a direct pharmacokinetic interaction of varenicline.",
        "sourceIds": [
          "var_eagles_2016",
          "var_eagles_psych_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_5",
        "heading": "Approach to serious symptoms",
        "body": "A new severe depressive episode, suicidal ideation, psychotic symptoms or marked agitation requires urgent individualized risk assessment. The cessation plan and treatment should be reviewed with the clinician managing mental health. Reassuring trial-level safety findings do not invalidate an individual's symptoms. Causality assessment should consider timing, alternative explanations and the broader clinical context.",
        "sourceIds": [
          "var_eagles_2016"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_6",
        "heading": "Balancing cessation efficacy and safety",
        "body": "Smoking cessation has substantial cardiovascular, respiratory and general health benefits. People with psychiatric diagnoses should not be categorically excluded from effective cessation treatment. EAGLES data support evaluating varenicline alongside patient priorities and clinical follow-up. Discussing sleep and mood changes also helps plan support for the challenges of quitting.",
        "sourceIds": [
          "var_eagles_2016",
          "var_eagles_psych_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      },
      {
        "sectionId": "deep_7",
        "heading": "Limits and practical takeaway",
        "body": "Failure to find an increased safety signal in a large trial is not proof of zero risk; rare events and long-term subgroups may require other designs. Nevertheless, available strong comparative evidence does not support the blanket assertion that varenicline is dangerous for everyone with psychiatric illness. Effective cessation treatment with individualized follow-up is a balanced response.",
        "sourceIds": [
          "var_eagles_2016",
          "var_eagles_psych_2019"
        ],
        "evidenceDesign": "mixed_or_outcome_specific"
      }
    ],
    "faqsTR": [
      {
        "question": "Vareniklin depresyon veya intihar riskini artırır mı?",
        "answer": "Büyük EAGLES RCT, çalışılan gruplarda önceden tanımlanmış ciddi nöropsikiyatrik olaylar için belirgin ilaç atfedilebilir artış göstermedi.",
        "sourceIds": [
          "var_eagles_2016"
        ]
      },
      {
        "question": "Bipolar veya şizofreni tanısı olanlarda kullanılır mı?",
        "answer": "Çalışılmış psikiyatrik kohortlarda kullanım verisi bulunur; bireysel klinik durum ve takip önemlidir.",
        "sourceIds": [
          "var_eagles_psych_2019"
        ]
      },
      {
        "question": "Sigarayı bırakmak ilaç düzeyini etkileyebilir mi?",
        "answer": "Evet; sigara dumanına maruziyet azalınca CYP1A2 indüksiyonu değişebilir. Özellikle klozapin ve olanzapin için izlem ayrı değerlendirilmelidir.",
        "sourceIds": [
          "var_eagles_2016"
        ]
      }
    ],
    "faqsEN": [
      {
        "question": "Does varenicline raise depression or suicide risk?",
        "answer": "The large EAGLES RCT did not demonstrate a clear drug-attributable increase in its specified neuropsychiatric safety endpoint in studied groups.",
        "sourceIds": [
          "var_eagles_2016"
        ]
      },
      {
        "question": "Can it be considered in bipolar disorder or schizophrenia?",
        "answer": "There are data from studied psychiatric cohorts; individual clinical stability and follow-up remain important.",
        "sourceIds": [
          "var_eagles_psych_2019"
        ]
      },
      {
        "question": "Can stopping smoking alter medication levels?",
        "answer": "Yes; reduced exposure to cigarette smoke can change CYP1A2 induction. Monitoring deserves separate consideration for drugs such as clozapine and olanzapine.",
        "sourceIds": [
          "var_eagles_2016"
        ]
      }
    ],
    "clinicalSafety": {
      "notMedicalAdviceTR": "Bu içerik genel bilimsel bilgilendirmedir; bireysel tanı veya reçeteleme kararı yerine geçmez.",
      "notMedicalAdviceEN": "This evidence summary is educational and does not replace individualized clinical assessment or prescribing.",
      "urgentEvaluationTR": "Yeni intihar düşüncesi, ağır davranış değişikliği, akut konfüzyon veya psikotik belirtilerde gecikmeden klinik değerlendirme gerekir.",
      "urgentEvaluationEN": "New suicidal ideation, severe behavioral change, acute confusion or psychotic symptoms require timely clinical assessment.",
      "noAutomaticNoindexForReview": true,
      "showSourceTypeSeparately": true,
      "claimOutcomesSpecific": true
    },
    "structuredMetadata": {
      "public": true,
      "indexEligible": true,
      "physicianReviewStatus": "pending",
      "contentType": "clinical_evidence_review",
      "searchVolumeMeasured": false,
      "seoTermsAreHypotheses": true,
      "permalinkTR": "/ilaclarin-psikiyatrik-yan-etkileri/vareniklin-champix-psikiyatrik-guvenlik",
      "permalinkEN": "/en/psychiatric-side-effects-of-medications/varenicline-eagles-psychiatric-safety",
      "schemaAllowed": [
        "Article",
        "BreadcrumbList",
        "WebPage"
      ],
      "doNotAdd": [
        "fabricated_author_professor",
        "fake_reviewedBy",
        "FAQPage_schema_unless_eligible",
        "keyword_stuffing",
        "unverified_TITCK_approval"
      ],
      "editorialDate": "2026-12-19",
      "dateModifiedRule": "Use actual publication/content modification date, not build timestamp",
      "canonicalHost": "https://trpsikiyatri.com"
    },
    "searchIntentTR": {
      "primary": [
        "champix depresyon",
        "vareniklin intihar riski"
      ],
      "secondary": [
        "sigara bırakma ilacı psikiyatrik yan etki"
      ],
      "questionKeywords": [
        "Vareniklin depresyon veya intihar riskini artırır mı?",
        "Bipolar veya şizofreni tanısı olanlarda kullanılır mı?",
        "Sigarayı bırakmak ilaç düzeyini etkileyebilir mi?"
      ]
    },
    "searchIntentEN": {
      "primary": [
        "varenicline psychiatric safety",
        "EAGLES study varenicline depression"
      ],
      "secondary": [
        "Champix suicide risk"
      ],
      "questionKeywords": [
        "Does varenicline raise depression or suicide risk?",
        "Can it be considered in bipolar disorder or schizophrenia?",
        "Can stopping smoking alter medication levels?"
      ]
    },
    "claimMap": [
      {
        "claimId": "vareniklin-champix-psikiyatrik-guvenlik_var_eagles",
        "claimTR": "EAGLES RCT ciddi nöropsikiyatrik olaylarda anlamlı artış göstermedi.",
        "claimEN": "EAGLES RCT did not find significantly increased severe neuropsychiatric events.",
        "evidenceTier": "A",
        "confidence": "orta-yüksek",
        "limitationsTR": "Olaylar seyrek; seçilmiş katılımcılar; sigara yoksunluğu eşlik eder.",
        "sourceIds": [
          "var_eagles_2016",
          "var_eagles_psych_2019"
        ]
      }
    ],
    "renderSequence": [
      "h1",
      "subheading",
      "directAnswer",
      "sections",
      "deepSections",
      "evidenceClaims",
      "clinicalSafety",
      "claimMap",
      "faqs",
      "sourceList",
      "relatedLinks"
    ]
  },
  ...PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES_13_EXPANSION
];

export const ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL: Record<string, AdverseEffectsBibliographyEntry> = {
  ...ADVERSE_EFFECTS_BIBLIOGRAPHY_57,
  ...ADVERSE_EFFECTS_BIBLIOGRAPHY_38_EXPANSION
};

export const ADVERSE_EFFECTS_LEGACY_SLUG_MAP: Record<string, string> = {
  'levetirasetam-kepprarage-irritabilite': 'levetirasetam-keppra-ofke-irritabilite',
};

export const ADVERSE_EFFECT_CATEGORY_LABELS: Record<string, { tr: string; en: string }> = {
  metabolic: { tr: 'Metabolik ve Endokrin Tedaviler', en: 'Metabolic & Endocrine Therapies' },
  weight_management: { tr: 'Kilo Yönetimi ve Obezite Tedavileri', en: 'Weight Management & Obesity Therapies' },
  dermatology: { tr: 'Dermatoloji ve 5α-Redüktaz / Retinoidler', en: 'Dermatology, 5α-Reductase & Retinoids' },
  respiratory: { tr: 'Solunum Sistemi İlaçları', en: 'Respiratory Medications' },
  immunology: { tr: 'İmmünoloji ve Kortikosteroidler', en: 'Immunology & Corticosteroids' },
  antiinfective: { tr: 'Antienfektifler / Florokinolonlar', en: 'Anti-Infectives & Fluoroquinolones' },
  infectious_travel: { tr: 'Enfeksiyon ve Seyahat Tıbbı (Antimalaryaller)', en: 'Infectious Disease & Travel Medicine' },
  infectious_hiv: { tr: 'HIV ve Antiretroviral Tedaviler', en: 'HIV & Antiretroviral Therapies' },
  endocrinology: { tr: 'Endokrinoloji ve Hormonal Kontrasepsiyon', en: 'Endocrinology & Hormonal Contraception' },
  endocrine: { tr: 'Tiroid ve Endokrin Tedaviler', en: 'Thyroid & Endocrine Therapies' },
  neurology: { tr: 'Nöroloji ve Antiepileptikler', en: 'Neurology & Antiepileptic Agents' },
  epilepsy_neurology: { tr: 'Nöroloji ve Antinöbet İlaçlar', en: 'Neurology & Antiseizure Medications' },
  parkinson_neurology: { tr: 'Parkinson Hastalığı ve Dopamin Agonistleri', en: 'Parkinson Disease & Dopamine Agonists' },
  antiemetic_gastrointestinal: { tr: 'Gastrointestinal ve Antiemetik İlaçlar', en: 'Gastrointestinal & Antiemetic Agents' },
  allergy_sleep_otc: { tr: 'Alerji, Uyku ve Reçetesiz Antihistaminikler', en: 'Allergy, Sleep & OTC Antihistamines' },
  urology: { tr: 'Üroloji ve Mesane Antikolinerjikleri', en: 'Urology & Bladder Anticholinergics' },
  cardiology: { tr: 'Kardiyoloji ve Vasküler Tedaviler', en: 'Cardiology & Vascular Therapies' },
  addiction: { tr: 'Bağımlılık ve Sigara Bırakma Tedavileri', en: 'Addiction & Smoking Cessation' },
};

export function findAdverseEffectArticleBySlug(rawSlug?: string | null): AdverseEffectArticle | undefined {
  if (!rawSlug) return undefined;
  const clean = rawSlug.replace(/^\/+|\/+$/g, '').toLowerCase();
  const canonicalSlug = ADVERSE_EFFECTS_LEGACY_SLUG_MAP[clean] || clean;
  return PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.find(
    (item) =>
      item.slug.toLowerCase() === canonicalSlug ||
      item.slugEN.toLowerCase() === canonicalSlug
  );
}

export function mapConfidenceLabel(confidence: string, isEn: boolean): string {
  const normalized = confidence.trim().toLowerCase();
  if (!isEn) return confidence;
  switch (normalized) {
    case 'yüksek':
      return 'high';
    case 'orta-yüksek':
      return 'moderate-high';
    case 'orta':
      return 'moderate';
    case 'orta-düşük':
      return 'moderate-low';
    case 'düşük':
      return 'low';
    default:
      return confidence;
  }
}

export function formatBibliographyReferenceString(id: string): string {
  const entry = ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL[id];
  if (!entry) {
    throw new Error(`Unknown bibliography reference ID: ${id}`);
  }
  const parts: string[] = [`${entry.title} (${entry.year})`];
  if (entry.pmid) {
    parts.push(`PMID: ${entry.pmid}`);
  }
  if (entry.doi) {
    parts.push(`DOI: ${entry.doi}`);
  }
  if (!entry.pmid && !entry.doi && entry.url.includes('CD003277')) {
    parts.push('Cochrane CD003277');
  }
  return parts.join(' · ');
}
