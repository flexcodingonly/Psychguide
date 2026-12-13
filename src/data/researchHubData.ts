// src/data/researchHubData.ts
// Bilingual Research & Scientific Innovation Hub Data (/arastirmalar & /en/research)
// Strictly uses verified peer-reviewed citations, regulatory milestones, and explicit "Study vs. Practice" limits.

export type ResearchCategory =
  | 'novel_pharma'
  | 'interventional'
  | 'psychedelics'
  | 'neuroimmunology_metabolic'
  | 'circadian_sleep'
  | 'digital_ai'
  | 'precision_pgx'
  | 'neurodegeneration'
  | 'landmark_archive';

export type ResearchVerificationStatus =
  | 'verified_peer_reviewed'
  | 'regulatory_milestone'
  | 'guideline_consensus';

export interface BilingualText {
  tr: string;
  en: string;
}

export interface ResearchStudyEntry {
  id: string;
  category: ResearchCategory;
  publicationType: BilingualText;
  verificationStatus: ResearchVerificationStatus;
  changesPractice: boolean;
  changesPracticeSummary: BilingualText;
  year: number;
  journalOrAuthority: string;
  citation: string;
  pmid?: string;
  doi?: string;
  officialUrl: string;
  title: BilingualText;
  studyDesign: BilingualText;
  sampleSize: BilingualText;
  primaryOutcomes: BilingualText;
  limitations: BilingualText;
  conflictOfInterestNote: BilingualText;
  regulatoryApproval: BilingualText;
  clinicalImplications: BilingualText;
  tags: string[];
}

export interface ResearchCategoryMeta {
  id: ResearchCategory;
  label: BilingualText;
  shortLabel: BilingualText;
  description: BilingualText;
}

export const RESEARCH_CATEGORIES: ResearchCategoryMeta[] = [
  {
    id: 'novel_pharma',
    label: {
      tr: 'Yeni Nesil Psikofarmakoloji',
      en: 'Novel & Emerging Psychopharmacology'
    },
    shortLabel: { tr: 'Yeni Psikofarmakoloji', en: 'Novel Pharmacology' },
    description: {
      tr: 'D2 blokajı dışı muskarinik agonizm (ksanomelin-trospiyum), hızlı etkili nörosteroidler (zuranolon) ve glutamaterjik/NMDA modülatörleri.',
      en: 'Non-D2 muscarinic agonism (xanomeline-trospium), rapid-acting neurosteroids (zuranolone), and glutamatergic modulators.'
    }
  },
  {
    id: 'interventional',
    label: {
      tr: 'Hızlı Etkili & Girişimsel Psikiyatri',
      en: 'Rapid-Acting & Interventional Psychiatry'
    },
    shortLabel: { tr: 'Girişimsel / TMS / EKT', en: 'Interventional' },
    description: {
      tr: 'Dirençli depresyonda ketamin-EKT karşılaştırmalı etkinlik verileri (ELEKT-D) ve hızlandırılmış nöromodülasyon protokolleri (SAINT/SNT).',
      en: 'Comparative effectiveness of ketamine vs. ECT in treatment-resistant depression (ELEKT-D) and accelerated iTBS neuromodulation (SAINT/SNT).'
    }
  },
  {
    id: 'psychedelics',
    label: {
      tr: 'Psikedelik Yardımlı Terapi & Düzenleyici Durum',
      en: 'Psychedelic-Assisted Therapy & Regulatory Status'
    },
    shortLabel: { tr: 'Psikedelik Araştırmalar', en: 'Psychedelic Trials' },
    description: {
      tr: 'COMP360 psilosibin Faz 2b verileri ve MDMA yardımlı terapi için Ağustos 2024 FDA Tam Yanıt Mektubu (CRL) metodolojik dersleri.',
      en: 'COMP360 psilocybin Phase 2b data and methodological lessons from the August 2024 FDA Complete Response Letter for MDMA-assisted therapy.'
    }
  },
  {
    id: 'neuroimmunology_metabolic',
    label: {
      tr: 'Nöroimmünoloji, Metabolik Psikiyatri & GLP-1',
      en: 'Neuroimmunology, Metabolic Psychiatry & GLP-1'
    },
    shortLabel: { tr: 'Metabolik & İmmün', en: 'Metabolic & Immune' },
    description: {
      tr: 'Alkol kullanım bozukluğunda düşük doz semaglutid RKÇ verisi, otoimmün ensefalit sınırları ve immünometabolik kanıt hiyerarşisi.',
      en: 'Low-dose semaglutide RCT in alcohol use disorder, autoimmune encephalitis boundaries, and immunometabolic evidence thresholds.'
    }
  },
  {
    id: 'circadian_sleep',
    label: {
      tr: 'Sirkadiyen Biyoloji, Uyku & Oreksin Antagonistleri',
      en: 'Circadian Biology, Sleep & Orexin Antagonists'
    },
    shortLabel: { tr: 'Uyku & Oreksin', en: 'Sleep & Orexin' },
    description: {
      tr: 'Dual oreksin reseptör antagonistleri (daridoreksant, lemboreksant) ve ESRS 2023 kronik insomni tedavi hiyerarşisi.',
      en: 'Dual orexin receptor antagonists (daridorexant, lemborexant) and ESRS 2023 chronic insomnia treatment hierarchy.'
    }
  },
  {
    id: 'digital_ai',
    label: {
      tr: 'Dijital Psikiyatri, PDT & Klinik Yapay Zeka Etiği',
      en: 'Digital Psychiatry, PDTs & Clinical AI Ethics'
    },
    shortLabel: { tr: 'Dijital & AI Etiği', en: 'Digital & AI' },
    description: {
      tr: 'FDA onaylı reçeteli dijital terapötikler (Rejoyn CT-152), dijital BDT-İ ve psikiyatride klinik AI doğrulama/gizlilik ilkeleri.',
      en: 'FDA-cleared prescription digital therapeutics (Rejoyn CT-152), digital CBT-I, and governance/privacy guardrails for clinical AI.'
    }
  },
  {
    id: 'precision_pgx',
    label: {
      tr: 'Hassas Psikiyatri, Farmakogenomik & Biyobelirteçler',
      en: 'Precision Psychiatry, Pharmacogenomics & Biomarkers'
    },
    shortLabel: { tr: 'Farmakogenomik', en: 'Pharmacogenomics' },
    description: {
      tr: 'CPIC 2023 CYP2D6/CYP2C19 antidepresan dozaj kılavuzu ve ticari poligenik/kombinatoryal testlerin sınırlılıkları.',
      en: 'CPIC 2023 CYP2D6/CYP2C19 antidepressant dosing guideline and clinical-utility boundaries of commercial polygenic/PGx panels.'
    }
  },
  {
    id: 'neurodegeneration',
    label: {
      tr: 'Nörodejenerasyon & Nöropsikiyatrik Gelişmeler',
      en: 'Neurodegeneration & Neuropsychiatry Advances'
    },
    shortLabel: { tr: 'Nörodejenerasyon', en: 'Neurodegeneration' },
    description: {
      tr: 'Erken Alzheimer hastalığında lekanemab ve donanemab Faz 3 RKÇ verileri, ARIA güvenliliği ve EMA ApoE4 kısıtlamaları.',
      en: 'Lecanemab and donanemab Phase 3 RCT outcomes in early Alzheimer disease, ARIA safety mitigation, and EMA ApoE4 restrictions.'
    }
  },
  {
    id: 'landmark_archive',
    label: {
      tr: 'Dönüm Noktası Klinik Çalışmalar Arşivi',
      en: 'Landmark Clinical Trials Archive'
    },
    shortLabel: { tr: 'Dönüm Noktası Arşiv', en: 'Landmark Archive' },
    description: {
      tr: 'Modern psikiyatri pratiğini şekillendiren STAR*D, CATIE, CUtLASS, BALANCE, STEP-BD, MTA, TADS ve POTS çalışmaları.',
      en: 'Foundational comparative trials shaping contemporary psychiatric practice: STAR*D, CATIE, CUtLASS, BALANCE, STEP-BD, MTA, TADS, and POTS.'
    }
  }
];

export const RESEARCH_STUDIES_DATA: ResearchStudyEntry[] = [
  // 1. NOVEL & EMERGING PSYCHOPHARMACOLOGY
  {
    id: 'emergent-2-karxt',
    category: 'novel_pharma',
    publicationType: { tr: 'Faz 3 Randomize Kontrollü Çalışma', en: 'Phase 3 Randomized Controlled Trial' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (ABD erişiminde): D2 dopamin blokajı yapmadan akut şizofreni psikozunda ilk onaylı muskarinik M1/M4 mekanizmasını sunar; Türkiye TİTCK ruhsatı henüz yoktur.',
      en: 'Yes (where available): Introduces the first FDA-approved non-D2 muscarinic M1/M4 agonist mechanism for acute schizophrenia; regional reimbursement and availability vary.'
    },
    year: 2024,
    journalOrAuthority: 'The Lancet',
    citation: 'Kaul I, Sawchak S, Correll CU, et al. Efficacy and safety of the muscarinic receptor agonist KarXT (xanomeline-trospium) in schizophrenia (EMERGENT-2) in the USA: results from a randomised, double-blind, placebo-controlled, flexible-dose phase 3 trial. Lancet. 2024;403(10422):160-170.',
    pmid: '38104575',
    doi: '10.1016/S0140-6736(23)02190-6',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/38104575/',
    title: {
      tr: 'EMERGENT-2: Akut Şizofrenide Ksanomelin-Trospiyum (KarXT) Faz 3 RKÇ',
      en: 'EMERGENT-2: Xanomeline-Trospium (KarXT) in Acute Schizophrenia (Phase 3 RCT)'
    },
    studyDesign: {
      tr: 'Çok merkezli, çift kör, plasebo kontrollü, esnek dozlu 5 haftalık Faz 3 RKÇ (ABD).',
      en: 'Multicenter, double-blind, placebo-controlled, 5-week flexible-dose Phase 3 RCT (USA).'
    },
    sampleSize: {
      tr: 'N = 252 akut alevlenme gösteren yetişkin şizofreni hastası (126 KarXT, 126 plasebo).',
      en: 'N = 252 adults with schizophrenia experiencing acute psychosis exacerbation (126 KarXT, 126 placebo).'
    },
    primaryOutcomes: {
      tr: '5. haftada PANSS toplam skorunda plaseboya göre istatistiksel olarak anlamlı 9,6 puan ek azalma (-21,2 vs -11,6; p < 0,0001; Cohen d ≈ 0,61). Ekstrapiramidal semptomlar, kilo artışı ve prolaktin yüksekliği plasebo ile benzer düzeyde kalmıştır.',
      en: 'Statistically significant 9.6-point greater PANSS total reduction vs. placebo at Week 5 (-21.2 vs. -11.6; p < 0.0001; Cohen d ≈ 0.61), without D2-mediated EPS, weight gain, or hyperprolactinemia.'
    },
    limitations: {
      tr: 'Yalnızca 5 haftalık yatan hasta akut dönem verisi; mevcut standart D2 antipsikotikleriyle doğrudan kafa kafaya karşılaştırma yoktur ve periferik kolinerjik GİS yan etkileri (bulantı, dispepsi, kabızlık) sık görülür.',
      en: '5-week inpatient acute duration only; no direct active head-to-head comparator arm; peripheral cholinergic GI adverse events (nausea, dyspepsia, constipation) remain common.'
    },
    conflictOfInterestNote: {
      tr: 'Endüstri sponsorlu çalışma (Karuna Therapeutics / Bristol Myers Squibb); yazarlar arasında şirket çalışanları ve danışmanlar bulunmaktadır.',
      en: 'Industry-sponsored trial (Karuna Therapeutics / Bristol Myers Squibb); multiple co-authors report employment or consulting ties.'
    },
    regulatoryApproval: {
      tr: 'FDA: Eylül 2024’te yetişkin şizofreni için Cobenfy adıyla onaylandı. TİTCK (Türkiye) ve EMA: 2025 sonu itibarıyla henüz rutin ruhsatlı değildir.',
      en: 'FDA approved (September 2024, Cobenfy) for adult schizophrenia; not yet routinely approved by EMA or TITCK (Turkey).'
    },
    clinicalImplications: {
      tr: 'Metabolik sendrom, tardiv diskinezi veya hiperprolaktinemi nedeniyle D2 blokajı tolere edilemeyen hastalarda umut verici yeni bir farmakolojik sınıftır; ancak aktif psikozda karşılaştırmalı uzun dönem etkililik ve hepatik/biliyer-üriner retansiyon kontrendikasyon izlemi gereklidir.',
      en: 'Establishes a new non-dopaminergic therapeutic class especially relevant when D2-related EPS, hyperprolactinemia, or weight gain limit care; requires screening for urinary retention, biliary/hepatic disease, and GI tolerability.'
    },
    tags: ['Schizophrenia', 'Muscarinic', 'M1/M4', 'KarXT', 'Cobenfy']
  },
  {
    id: 'emergent-3-karxt',
    category: 'novel_pharma',
    publicationType: { tr: 'Faz 3 Doğrulayıcı RKÇ', en: 'Phase 3 Confirmatory RCT' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (doğrulayıcı kanıt): EMERGENT-2 bulgularını bağımsız Faz 3 örnekleminde teyit ederek FDA ruhsatlandırma paketini tamamlamıştır.',
      en: 'Yes (confirmatory evidence): Replicated EMERGENT-2 antipsychotic efficacy and motor/metabolic safety, completing FDA NDA evidence.'
    },
    year: 2024,
    journalOrAuthority: 'JAMA Psychiatry',
    citation: 'Kaul I, Sawchak S, Walling DP, et al. Efficacy and Safety of Xanomeline-Trospium Chloride in Schizophrenia: A Randomized Clinical Trial (EMERGENT-3). JAMA Psychiatry. 2024;81(8):749-756.',
    pmid: '38691387',
    doi: '10.1001/jamapsychiatry.2024.0785',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/38691387/',
    title: {
      tr: 'EMERGENT-3: Ksanomelin-Trospiyum Klorür Faz 3 Doğrulama Çalışması',
      en: 'EMERGENT-3: Confirmatory Phase 3 Trial of Xanomeline-Trospium Chloride'
    },
    studyDesign: {
      tr: 'Çok merkezli (ABD ve Ukrayna), çift kör, plasebo kontrollü 5 haftalık Faz 3 RKÇ.',
      en: 'Multicenter (USA and Ukraine), double-blind, placebo-controlled, 5-week Phase 3 RCT.'
    },
    sampleSize: {
      tr: 'N = 256 akut şizofreni hastası (125 KarXT, 131 plasebo).',
      en: 'N = 256 hospitalized adults with acute schizophrenia (125 KarXT, 131 placebo).'
    },
    primaryOutcomes: {
      tr: '5. haftada PANSS toplam skorunda plaseboya kıyasla 8,4 puan ek düşüş (-20,6 vs -12,2; p < 0,001). Antipsikotik ilişkili anlamlı akatizi veya parkinsonizm artışı izlenmedi.',
      en: 'PANSS total score improved by an additional 8.4 points over placebo at Week 5 (-20.6 vs. -12.2; p < 0.001), with minimal akathisia or parkinsonism.'
    },
    limitations: {
      tr: '5 haftalık akut dönem değerlendirmesi ve açlık/tokluk uygulama kurallarına (yemekten en az 1 saat önce veya 2 saat sonra) sıkı uyum gerekliliği.',
      en: 'Short 5-week acute window and strict empty-stomach dosing requirement (≥1 h before or ≥2 h after meals) affecting adherence.'
    },
    conflictOfInterestNote: {
      tr: 'Endüstri sponsorlu Faz 3 kayıt çalışması (Karuna Therapeutics).',
      en: 'Industry-sponsored Phase 3 registration trial (Karuna Therapeutics).'
    },
    regulatoryApproval: {
      tr: 'EMERGENT-1 ve EMERGENT-2 ile birlikte FDA 2024 ruhsatlandırmasının temelini oluşturmuştur.',
      en: 'Formed part of the pivotal FDA approval dossier alongside EMERGENT-1 and EMERGENT-2.'
    },
    clinicalImplications: {
      tr: 'İki bağımsız Faz 3 çalışmada tutarlı etkililik gösterilmesi, muskarinik yaklaşımın tesadüfi bir bulgu olmadığını doğrulamıştır.',
      en: 'Consistent replication across two Phase 3 cohorts confirms muscarinic M1/M4 modulation as a robust non-dopaminergic antipsychotic strategy.'
    },
    tags: ['EMERGENT-3', 'Schizophrenia', 'Xanomeline-Trospium']
  },
  {
    id: 'skylark-zuranolone-ppd',
    category: 'novel_pharma',
    publicationType: { tr: 'Faz 3 Randomize Kontrollü Çalışma', en: 'Phase 3 Randomized Controlled Trial' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (PPD için, bölgesel erişimle): Ağır postpartum depresyonda 14 günlük oral tedaviyle 3. günden itibaren hızlı yanıt sağlar; Majör Depresif Bozukluk (MDD) için FDA reddi mevcuttur.',
      en: 'Yes (for PPD where available): Provides rapid 14-day oral GABA-A neurosteroid response from Day 3 in severe postpartum depression; FDA declined general MDD indication.'
    },
    year: 2023,
    journalOrAuthority: 'American Journal of Psychiatry',
    citation: 'Deligiannidis KM, Meltzer-Brody S, Maximos B, et al. Zuranolone for the Treatment of Postpartum Depression (SKYLARK). Am J Psychiatry. 2023;180(9):668-675.',
    doi: '10.1176/appi.ajp.20220785',
    officialUrl: 'https://doi.org/10.1176/appi.ajp.20220785',
    title: {
      tr: 'SKYLARK: Şiddetli Postpartum Depresyonda Oral Zuranolon 50 mg Faz 3 RKÇ',
      en: 'SKYLARK: Oral Zuranolone 50 mg in Severe Postpartum Depression (Phase 3 RCT)'
    },
    studyDesign: {
      tr: 'Çift kör, plasebo kontrollü 14 günlük tedavi + 45 günlük takip Faz 3 RKÇ.',
      en: 'Double-blind, placebo-controlled, 14-day treatment plus 45-day follow-up Phase 3 RCT.'
    },
    sampleSize: {
      tr: 'N = 196 şiddetli postpartum depresyon tanılı kadın hasta.',
      en: 'N = 196 women with severe postpartum depression (PPD).'
    },
    primaryOutcomes: {
      tr: '15. günde HAM-D17 skorunda plaseboya göre anlamlı -4,0 puan fark (-15,6 vs -11,6; p = 0,001); 3., 28. ve 45. günlerde de istatistiksel olarak anlamlı iyileşme korunmuştur.',
      en: 'Significant -4.0-point HAM-D17 difference over placebo at Day 15 (-15.6 vs. -11.6; p = 0.001), with rapid separation by Day 3 sustained through Day 45.'
    },
    limitations: {
      tr: 'Belirgin somnolans ve santral sinir sistemi depresyonu nedeniyle tedavi süresince en az 12 saat araç kullanmama uyarısı; laktasyon verileri sınırlı olup sütte düşük düzeyde geçer.',
      en: 'Sedation/somnolence requires a 12-hour driving restriction after evening dosing; limited long-term durability beyond Day 45 and low-level breastmilk transfer require shared decision-making.'
    },
    conflictOfInterestNote: {
      tr: 'Sage Therapeutics ve Biogen tarafından desteklenmiştir.',
      en: 'Funded by Sage Therapeutics and Biogen.'
    },
    regulatoryApproval: {
      tr: 'FDA (Ağustos 2023, yalnızca PPD), Avrupa Komisyonu/EMA (2025) ve MHRA (2025) onaylıdır. FDA, genel MDD endikasyonu için ek etkinlik kanıtı talep ederek reddetmiştir. IV breksanolon ise ABD’de Ocak 2025’te ticari olarak pazardan çekilmiştir.',
      en: 'Approved by FDA (Aug 2023, PPD only), European Commission/EMA (2025), and MHRA (2025). FDA rejected general MDD; IV brexanolone was withdrawn from the US market in Jan 2025.'
    },
    clinicalImplications: {
      tr: 'Şiddetli PPD’de haftalar bekleyen SSRI’lara kıyasla günler içinde yanıt sağlayabilen hızlı etkili bir seçenektir; ancak psikoz/intihar riski olan acil postpartum krizlerde hastaneye yatış ve EKT’nin yerini almaz.',
      en: 'Offers rapid symptom relief within days in severe PPD compared with standard SSRIs, though it does not replace inpatient stabilization or ECT in postpartum psychosis or high-acuity suicidality.'
    },
    tags: ['Postpartum Depression', 'Zuranolone', 'GABA-A', 'SKYLARK']
  },
  {
    id: 'gemini-dextromethorphan-bupropion',
    category: 'novel_pharma',
    publicationType: { tr: 'Faz 3 Randomize Kontrollü Çalışma', en: 'Phase 3 Randomized Controlled Trial' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Kısmen evet (ABD’de 2. basamak / hızlı etki seçeneği): Hızlı etkili oral NMDA antagonisti + CYP2D6 inhibitörü kombinasyonudur; MAOI ve nöbet eşiği kontrendikasyonları dikkate alınmalıdır.',
      en: 'Yes (in US practice): Demonstrates rapid 1-week oral antidepressant separation via NMDA antagonism + bupropion CYP2D6 inhibition; requires seizure/MAOI precautions.'
    },
    year: 2022,
    journalOrAuthority: 'Journal of Clinical Psychiatry',
    citation: 'Iosifescu DV, Jones A, O’Gorman C, et al. Efficacy and Safety of AXS-05 (Dextromethorphan-Bupropion) in Patients With Major Depressive Disorder: A Phase 3 Randomized Clinical Trial (GEMINI). J Clin Psychiatry. 2022;83(4):21m14345.',
    pmid: '35640035',
    doi: '10.4088/JCP.21m14345',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/35640035/',
    title: {
      tr: 'GEMINI: Majör Depresif Bozuklukta Dekstrometorfan-Bupropion (AXS-05) Faz 3 RKÇ',
      en: 'GEMINI: Dextromethorphan-Bupropion (AXS-05) in Major Depressive Disorder (Phase 3 RCT)'
    },
    studyDesign: {
      tr: 'Çok merkezli, çift kör, plasebo kontrollü 6 haftalık Faz 3 RKÇ.',
      en: 'Multicenter, double-blind, placebo-controlled, 6-week Phase 3 RCT.'
    },
    sampleSize: {
      tr: 'N = 327 orta-şiddetli MDD hastası.',
      en: 'N = 327 adults with moderate-to-severe Major Depressive Disorder.'
    },
    primaryOutcomes: {
      tr: '6. haftada MADRS skorunda plaseboya göre anlamlı üstünlük (-15,9 vs -12,0; p = 0,002); 1. haftadan itibaren anlamlı ayrışma ve 6. haftada %39,5 vs %17,3 remisyon.',
      en: 'Significant MADRS superiority over placebo at Week 6 (-15.9 vs. -12.0; p = 0.002), with separation by Week 1 and Week 6 remission of 39.5% vs. 17.3%.'
    },
    limitations: {
      tr: 'Bu tek Faz 3 çalışmada yalnızca plasebo ile karşılaştırılmıştır (6 haftalık ASCEND faz 2’de tek başına bupropion ile karşılaştırma yapılmıştır). Uzun dönem nöbet, kan basıncı ve CYP2D6 ilaç etkileşimleri izlenmelidir.',
      en: 'Placebo-controlled over 6 weeks in GEMINI (prior Phase 2 ASCEND compared against bupropion monotherapy); CYP2D6 inhibition, seizure threshold, and blood pressure require vigilance.'
    },
    conflictOfInterestNote: {
      tr: 'Axsome Therapeutics tarafından finanse edilmiştir.',
      en: 'Sponsored by Axsome Therapeutics.'
    },
    regulatoryApproval: {
      tr: 'FDA tarafından yetişkin MDD tedavisi için Auvelity adıyla onaylanmıştır (2022). Türkiye’de sabit kombinasyon ticari preparatı yoktur.',
      en: 'FDA approved (2022, Auvelity) for adults with MDD; fixed combination not commercially marketed in Turkey.'
    },
    clinicalImplications: {
      tr: 'Monoamin dışındaki oral hızlı etkili antidepresan farmakolojisinin (NMDA/sigma-1 + CYP2D6 farmakokinetik güçlendirme) geçerliliğini göstermiştir.',
      en: 'Demonstrates clinical feasibility of oral glutamatergic/NMDA modulation leveraged via bupropion-mediated CYP2D6 pharmacokinetic boosting.'
    },
    tags: ['MDD', 'NMDA', 'Dextromethorphan-Bupropion', 'GEMINI']
  },

  // 2. RAPID-ACTING & INTERVENTIONAL PSYCHIATRY
  {
    id: 'elekt-d-ketamine-vs-ect',
    category: 'interventional',
    publicationType: { tr: 'Karşılaştırmalı Etkinlik RKÇ (Non-inferiority)', en: 'Comparative Effectiveness Non-Inferiority RCT' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (çalışılan kapsamla sınırlı): Ağırlıklı ayaktan, psikotik olmayan TRD hastalarında IV ketamin 3 haftalık QIDS-SR-16 yanıtında EKT’ye non-inferior bulunmuştur; ancak yatan hasta, psikotik depresyon, katatoni ve acil intihar tablolarında EKT temel önemini korur.',
      en: 'Yes (within studied scope): In predominantly outpatient nonpsychotic TRD, IV ketamine met non-inferiority vs. ECT on 3-week QIDS-SR-16 response; ECT remains essential in inpatient, psychotic, catatonic, and emergent suicidal depression.'
    },
    year: 2023,
    journalOrAuthority: 'New England Journal of Medicine (NEJM)',
    citation: 'Anand A, Mathew SJ, Sanacora G, et al. Ketamine versus ECT for Nonpsychotic Treatment-Resistant Major Depression (ELEKT-D). N Engl J Med. 2023;388(25):2315-2325.',
    doi: '10.1056/NEJMoa2302399',
    officialUrl: 'https://doi.org/10.1056/NEJMoa2302399',
    title: {
      tr: 'ELEKT-D: Psikotik Olmayan Dirençli Depresyonda IV Ketamin vs. EKT',
      en: 'ELEKT-D: IV Ketamine versus ECT for Nonpsychotic Treatment-Resistant Depression'
    },
    studyDesign: {
      tr: 'Açık etiketli, randomize, çok merkezli non-inferiority çalışması (3 haftalık akut faz + 6 aylık takip).',
      en: 'Open-label, randomized, multicenter non-inferiority clinical trial (3-week acute phase with 6-month follow-up).'
    },
    sampleSize: {
      tr: 'N = 403 psikotik olmayan TRD hastası (randomize edilip tedavi alan n = 365).',
      en: 'N = 403 patients with nonpsychotic TRD randomized (n = 365 initiated assigned treatment).'
    },
    primaryOutcomes: {
      tr: '3 haftalık akut faz sonunda QIDS-SR16 yanıt oranı ketamin grubunda %55,4, EKT grubunda %41,2 bulunmuş ve ketamin EKT’ye göre non-inferior saptanmıştır (p < 0,001); 6 aylık izlemde her iki kolda da nüks sık görülmüştür. EKT’de geçici bellek yakınmaları, ketaminde akut disosiyasyon daha sık bildirilmiştir.',
      en: 'At the end of the 3-week acute phase, QIDS-SR16 response occurred in 55.4% with ketamine vs. 41.2% with ECT, meeting non-inferiority (p < 0.001), with substantial relapse in both arms over 6-month follow-up. ECT carried higher transient memory complaints; ketamine produced acute dissociation.'
    },
    limitations: {
      tr: 'Açık etiketli tasarım (ketamin ve EKT körlenemedi), ağırlıklı ayaktan hasta örneklemi (yatan hasta EKT alt grubunun daha düşük olması), psikotik depresyon hastalarının dışlanması ve 6 aylık izlemde yüksek nüks oranları.',
      en: 'Open-label design, predominantly outpatient cohort (outpatient ECT traditionally shows lower response than severe inpatient/psychotic cohorts), exclusion of psychotic depression, and substantial post-acute relapse.'
    },
    conflictOfInterestNote: {
      tr: 'PCORI (Patient-Centered Outcomes Research Institute) kamu/bağımsız araştırma fonu ile desteklenmiştir.',
      en: 'Funded by an independent public research award from PCORI (Patient-Centered Outcomes Research Institute).'
    },
    regulatoryApproval: {
      tr: 'IV rasemik ketamin depresyonda endikasyon dışı (off-label) kullanılmaktadır; intranazal esketamin TRD ve akut intihar düşünceli MDD için FDA/EMA onaylıdır (Türkiye’de resmi geri ödeme/ruhsat durumu sınırlıdır).',
      en: 'IV racemic ketamine remains off-label for depression; intranasal esketamine is FDA/EMA approved for TRD and MDD with acute suicidal ideation.'
    },
    clinicalImplications: {
      tr: 'Psikotik olmayan dirençli depresyonda anestezi/bellek yan etkisinden kaçınmak isteyen ayaktan hastalarda ketamini güçlü bir alternatif olarak konumlandırır; akut yüksek riskli klinik tablolarda ise EKT önceliğini korur.',
      en: 'Supports IV ketamine as a credible option for nonpsychotic outpatient TRD when avoiding cognitive/anesthesia burden, while preserving ECT priority in psychotic, catatonic, or severe inpatient emergencies.'
    },
    tags: ['ELEKT-D', 'Ketamine', 'ECT', 'TRD', 'NEJM']
  },
  {
    id: 'stanford-saint-itbs',
    category: 'interventional',
    publicationType: { tr: 'Çift Kör Sham-Kontrollü RKÇ', en: 'Double-Blind Sham-Controlled RCT' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Kısmen evet (yüksek düzey uzmanlaşmış merkezlerde): 5 günde yüksek doz fMRI hedefli hızlandırılmış iTBS’in dirençli depresyonda hızlı remisyon sağladığını göstermiştir; yaygın poliklinik erişimi maliyet ve rs-fMRI gereksinimi nedeniyle sınırlıdır.',
      en: 'Yes (at specialized centers): Accelerated 5-day rs-fMRI-targeted iTBS achieves rapid remission in TRD; broad rollout is constrained by neuroimaging logistics and cost.'
    },
    year: 2022,
    journalOrAuthority: 'American Journal of Psychiatry',
    citation: 'Cole EJ, Phillips AL, Bentzley BS, et al. Stanford Neuromodulation Therapy (SNT): A Double-Blind Randomized Controlled Trial. Am J Psychiatry. 2022;179(2):132-141.',
    doi: '10.1176/appi.ajp.2021.20101429',
    officialUrl: 'https://doi.org/10.1176/appi.ajp.2021.20101429',
    title: {
      tr: 'Stanford Nöromodülasyon Terapisi (SAINT / SNT): Hızlandırılmış fMRI-Kılavuzlu iTBS RKÇ',
      en: 'Stanford Neuromodulation Therapy (SAINT / SNT): Accelerated fMRI-Guided iTBS RCT'
    },
    studyDesign: {
      tr: 'Çift kör, sham-kontrollü, 5 günlük yoğunlaştırılmış hızlandırılmış iTBS RKÇ.',
      en: 'Double-blind, sham-controlled, 5-day accelerated resting-state fMRI-guided iTBS RCT.'
    },
    sampleSize: {
      tr: 'N = 29 yüksek derecede tedaviye dirençli depresyon hastası (planlanan ara analizde etkinlik nedeniyle durduruldu).',
      en: 'N = 29 patients with treatment-resistant depression (stopped early at planned interim analysis for efficacy).'
    },
    primaryOutcomes: {
      tr: 'Tedaviden 4 hafta sonra birincil sonlanım olan MADRS puanında aktif SNT kolunda %52,5, sham kolunda %11,1 azalma (p < 0,001); 4 haftalık izlem sürecinin herhangi bir noktasında katılımcıların %78,6’sı remisyon ölçütünü karşılamıştır.',
      en: 'Primary 4-week post-treatment MADRS reduction was 52.5% with active SNT vs. 11.1% with sham (p < 0.001); 78.6% of active participants met remission criteria at some point during the 4-week window.'
    },
    limitations: {
      tr: 'Çok küçük örneklem (n = 29), tek merkezli akademik protokol, her hasta için bireysel dinlenim durumu fonksiyonel MR (rs-fMRI) konektivite hedeflemesi gerektirmesi ve uzun dönem nüks/idame verilerinin henüz olgunlaşmamış olması.',
      en: 'Small sample size (n = 29), single academic center, dependency on individualized resting-state fMRI targeting, and limited multi-month durability data.'
    },
    conflictOfInterestNote: {
      tr: 'Stanford araştırmacıları ilgili patentlerde pay sahibidir (Magnus Medical ticarileştirmesi).',
      en: 'Stanford investigators hold intellectual property licensed to Magnus Medical.'
    },
    regulatoryApproval: {
      tr: 'FDA tarafından Eylül 2022’de MDD için SAINT nöromodülasyon sistemi olarak 510(k) izni almıştır.',
      en: 'FDA 510(k) cleared (September 2022) for refractory MDD as the SAINT Neuromodulation System.'
    },
    clinicalImplications: {
      tr: 'Geleneksel 6 haftalık rTMS yerine 5 günde tamamlanan nöromodülasyonun mümkün olduğunu göstermiş ve devre-hedefli hassas TMS çağını başlatmıştır.',
      en: 'Demonstrates that compressed 5-day high-dose circuit-targeted TMS can accelerate antidepressant response, spurring multi-center validation.'
    },
    tags: ['rTMS', 'SAINT', 'SNT', 'Neuromodulation', 'TRD']
  },

  // 3. PSYCHEDELIC-ASSISTED THERAPY & REGULATORY STATUS
  {
    id: 'compass-comp360-psilocybin',
    category: 'psychedelics',
    publicationType: { tr: 'Faz 2b Doz-Bulma RKÇ', en: 'Phase 2b Dose-Finding RCT' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: false,
    changesPracticeSummary: {
      tr: 'Henüz hayır (araştırma aşaması): 25 mg tek doz psilosibinin 1 mg kontrole göre 3. haftada depresyonu azalttığını göstermiştir; ancak 12. haftada etki azalmış, intihar/kendine zarar yan etkileri izlenmiş ve Faz 3 onayı henüz tamamlanmamıştır.',
      en: 'Not yet (investigational): Single-dose 25 mg psilocybin outperformed 1 mg at Week 3, but effect waned by Week 12, suicidal ideation events occurred, and Phase 3 registration remains pending.'
    },
    year: 2022,
    journalOrAuthority: 'New England Journal of Medicine (NEJM)',
    citation: 'Goodwin GM, Aaronson ST, Alvarez O, et al. Single-Dose Psilocybin for a Treatment-Resistant Episode of Major Depression (COMP360). N Engl J Med. 2022;387(18):1637-1648.',
    pmid: '36322843',
    doi: '10.1056/NEJMoa2206443',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/36322843/',
    title: {
      tr: 'COMP360: Dirençli Majör Depresyonda Tek Doz Sentetik Psilosibin Faz 2b RKÇ',
      en: 'COMP360: Single-Dose Psilocybin for Treatment-Resistant Depression (Phase 2b RCT)'
    },
    studyDesign: {
      tr: 'Çok merkezli, çift kör, üç kollu (25 mg vs 10 mg vs 1 mg aktif-benzeri kontrol) Faz 2b RKÇ.',
      en: 'Multicenter, double-blind, three-arm (25 mg vs. 10 mg vs. 1 mg control) Phase 2b RCT.'
    },
    sampleSize: {
      tr: 'N = 233 dirençli majör depresif dönem hastası.',
      en: 'N = 233 adults with a treatment-resistant episode of major depression.'
    },
    primaryOutcomes: {
      tr: '3. haftada MADRS puan değişimi 25 mg kolunda -12,0, 1 mg kolunda -5,4 (fark -6,6; p < 0,001). 10 mg kolu istatistiksel anlamlılığa ulaşmadı. 12. haftada sürdürülebilir yanıt oranı %20 düzeyine geriledi.',
      en: 'Week 3 MADRS change was -12.0 with 25 mg vs. -5.4 with 1 mg (difference -6.6; p < 0.001). The 10 mg dose was non-significant, and sustained Week 12 response declined to 20%.'
    },
    limitations: {
      tr: 'Akut psikedelik deneyim nedeniyle fonksiyonel körlemenin bozulması riski, antidepresan kesilmesi sonrası uygulama, psikolojik desteğin etkiye katkısının ayrıştırılamaması ve 25 mg/10 mg kollarında intihar düşüncesi veya kendini yaralama olaylarının daha sık raporlanması.',
      en: 'Functional unblinding during acute psychedelic sessions, mandatory antidepressant washout, inability to separate psychotherapy from drug effect, and imbalanced suicidal ideation/self-injury events in 25 mg and 10 mg arms.'
    },
    conflictOfInterestNote: {
      tr: 'COMPASS Pathways sponsorluğunda yürütülmüş ticari Faz 2b çalışmadır.',
      en: 'Sponsored by COMPASS Pathways.'
    },
    regulatoryApproval: {
      tr: 'FDA Çığır Açan Tedavi (Breakthrough Therapy) statüsündedir; FDA, EMA veya TİTCK tarafından henüz klinik kullanım ruhsatı verilmemiştir (Faz 3 çalışmaları sürmektedir).',
      en: 'Holds FDA Breakthrough Therapy designation; not approved by FDA, EMA, or TITCK (Phase 3 trials ongoing).'
    },
    clinicalImplications: {
      tr: 'Rutin klinikte psilosibin uygulanması yasal ve bilimsel olarak henüz standart değildir; yalnızca etik kurul onaylı klinik araştırmalar kapsamında ve yoğun güvenlik izlemiyle değerlendirilmelidir.',
      en: 'Not ready for routine clinical prescribing; must remain restricted to ethics-approved clinical trials with structured suicide monitoring.'
    },
    tags: ['Psilocybin', 'COMP360', 'TRD', 'Psychedelics']
  },
  {
    id: 'fda-crl-lykos-mdma-2024',
    category: 'psychedelics',
    publicationType: { tr: 'Düzenleyici Karar & Metodolojik Eleştiri', en: 'Regulatory Decision & Methodological Appraisal' },
    verificationStatus: 'regulatory_milestone',
    changesPractice: false,
    changesPracticeSummary: {
      tr: 'Hayır (FDA reddi / CRL): FDA, Ağustos 2024’te TSSB için MDMA yardımlı terapi başvurusunu onaylamamış ve fonksiyonel körleme bozulması ile güvenlik raporlama eksiklerini gideren yeni bir Faz 3 çalışma istemiştir.',
      en: 'No (FDA Complete Response Letter): In August 2024, FDA declined approval of MDMA-assisted therapy for PTSD and requested an additional Phase 3 trial addressing functional unblinding and safety reporting.'
    },
    year: 2024,
    journalOrAuthority: 'U.S. FDA Psychopharmacologic Drugs Advisory Committee / CRL',
    citation: 'U.S. Food and Drug Administration (FDA). Psychopharmacologic Drugs Advisory Committee Meeting (June 4, 2024) & Complete Response Letter on Lykos Therapeutics NDA 215455 (Midomafetamine / MDMA Capsules for PTSD, August 9, 2024).',
    officialUrl: 'https://www.fda.gov/advisory-committees/advisory-committee-calendar/june-4-2024-meeting-psychopharmacologic-drugs-advisory-committee-meeting-announcement-06042024',
    title: {
      tr: 'Lykos MDMA Yardımlı Terapi FDA Tam Yanıt Mektubu (CRL, Ağustos 2024): Klinik Metodoloji Dersleri',
      en: 'Lykos MDMA-Assisted Therapy FDA Complete Response Letter (Aug 2024): Methodological Lessons'
    },
    studyDesign: {
      tr: 'MAPP1 ve MAPP2 Faz 3 RKÇ dosyalarının FDA Bağımsız Danışma Kurulu (PDAC) ve düzenleyici otorite incelemesi.',
      en: 'FDA Psychopharmacologic Drugs Advisory Committee (PDAC) and regulatory review of the MAPP1 and MAPP2 Phase 3 NDA package.'
    },
    sampleSize: {
      tr: 'MAPP1 (n = 90) ve MAPP2 (n = 104) orta-şiddetli TSSB hastası.',
      en: 'MAPP1 (n = 90) and MAPP2 (n = 104) participants with moderate-to-severe PTSD.'
    },
    primaryOutcomes: {
      tr: 'FDA Danışma Kurulu etkililik kanıtını 9-2, yarar-risk profilini 10-1 oyla yetersiz bulmuş; 9 Ağustos 2024’te FDA onay vermeyerek Tam Yanıt Mektubu (CRL) yayımlamıştır.',
      en: 'PDAC voted 9–2 against sufficient efficacy evidence and 10–1 against favorable benefit–risk; FDA issued a Complete Response Letter on August 9, 2024 declining NDA approval.'
    },
    limitations: {
      tr: 'Başlıca düzenleyici bulgular: katılımcıların ~%90’ında ilacı doğru tahmin etmesiyle oluşan şiddetli fonksiyonel körleme bozulması, psikoterapi bileşeninin standart dışı ve belirsiz katkısı, pozitif yan etkilerin (öfori/kötüye kullanım potansiyeli) ve kardiyovasküler/karaciğer güvenlik verilerinin eksik toplanması ile Faz 2 protokol ihlalleri.',
      en: 'Key FDA concerns: ~90% functional unblinding, unquantified contribution of adjunctive psychotherapy, incomplete capture of abuse-potential/euphoria and hepatic/cardiovascular adverse events, prior lifetime MDMA exposure bias, and Phase 2 protocol misconduct.'
    },
    conflictOfInterestNote: {
      tr: 'Lykos Therapeutics (MAPS PBC türevi) ticari başvurusu; Haziran–Ağustos 2024 döneminde Psychopharmacology dergisinde ilgili 3 eski Faz 2 makalesi etik ihlaller nedeniyle geri çekilmiştir.',
      en: 'Commercial NDA by Lykos Therapeutics; three earlier Phase 2 publications were retracted in August 2024 due to protocol and ethical disclosure violations.'
    },
    regulatoryApproval: {
      tr: 'FDA, EMA ve TİTCK tarafından onaylı DEĞİLDİR. Düzenleyici otorite ek çok merkezli Faz 3 çalışma şartı getirmiştir.',
      en: 'NOT approved by FDA, EMA, or TITCK. Requires an additional confirmatory Phase 3 trial prior to resubmission.'
    },
    clinicalImplications: {
      tr: 'Psikiyatri araştırmalarında güçlü beklenti etkisinin körlemeyi nasıl bozabileceğini gösteren kritik bir dönüm noktasıdır; klinisyenler medya heyecanı yerine düzenleyici otorite standartlarını esas almalıdır.',
      en: 'Serves as a landmark caution on expectation bias and unblinding in psychiatric trials; clinicians should distinguish media enthusiasm from regulatory standards of safety and efficacy.'
    },
    tags: ['MDMA', 'PTSD', 'FDA', 'Methodology', 'CRL']
  },

  // 4. NEUROIMMUNOLOGY, METABOLIC PSYCHIATRY & GLP-1
  {
    id: 'hendershot-semaglutide-aud-2025',
    category: 'neuroimmunology_metabolic',
    publicationType: { tr: 'Faz 2 Çift Kör Plasebo Kontrollü RKÇ', en: 'Phase 2 Double-Blind Placebo-Controlled RCT' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: false,
    changesPracticeSummary: {
      tr: 'Henüz hayır (Faz 2 ön kanıt): Haftalık düşük doz semaglutid alkol kullanım bozukluğunda alkol tüketimini ve aşermeyi azaltmıştır; ancak küçük tek merkezli bir Faz 2 çalışmadır ve naltrekson/akamprosatın yerini henüz almaz.',
      en: 'Not yet (Phase 2 trial): Weekly low-dose semaglutide reduced alcohol craving and drinks-per-drinking-day, but requires Phase 3 replication before replacing naltrexone or acamprosate.'
    },
    year: 2025,
    journalOrAuthority: 'JAMA Psychiatry',
    citation: 'Hendershot CS, Bremmer MP, Paladino MB, et al. Once-Weekly Semaglutide in Adults With Alcohol Use Disorder: A Randomized Clinical Trial. JAMA Psychiatry. 2025;82(4):395-405.',
    pmid: '39937469',
    doi: '10.1001/jamapsychiatry.2024.4789',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/39937469/',
    title: {
      tr: 'Alkol Kullanım Bozukluğunda Haftalık Düşük Doz Semaglutid Faz 2 RKÇ (2025)',
      en: 'Once-Weekly Low-Dose Semaglutide in Alcohol Use Disorder (Phase 2 RCT, 2025)'
    },
    studyDesign: {
      tr: '9 haftalık ayaktan, çift kör, plasebo kontrollü Faz 2 randomize klinik çalışma (laboratuvar alkol kendi kendine uygulama paradigması dahil).',
      en: '9-week outpatient, double-blind, placebo-controlled Phase 2 RCT incorporating a human laboratory alcohol self-administration paradigm.'
    },
    sampleSize: {
      tr: 'N = 48 tedavi arayışında olmayan, alkol kullanım bozukluğu (AKB) olan yetişkin.',
      en: 'N = 48 non-treatment-seeking adults with Alcohol Use Disorder (AUD).'
    },
    primaryOutcomes: {
      tr: 'Düşük doz semaglutid (0,25–0,5 mg/hafta), plaseboya kıyasla laboratuvar alkol tüketimini (p = 0,01; beta = -0,48), içilen gün başına düşen içki miktarını (p = 0,04) ve haftalık alkol aşerme puanlarını anlamlı ölçüde azaltmıştır; ayrıca sigara içen alt grupta günlük sigara sayısı da azalmıştır.',
      en: 'Low-dose semaglutide (0.25–0.5 mg/week) significantly reduced laboratory alcohol self-administration (p = 0.01), drinks per drinking day (p = 0.04), and weekly alcohol craving vs. placebo, with secondary reductions in cigarettes per day among smokers.'
    },
    limitations: {
      tr: 'Küçük örneklem (n = 48), yalnızca 9 haftalık süre, düşük doz titrasyonu (1 mg ve üstü değerlendirilmedi) ve katılımcıların tedavi arayışında olmayan gruptan seçilmesi. Aktif depresyon/intihar öyküsü olan ağır psikiyatrik komorbiditeler dışlanmıştır.',
      en: 'Small sample (n = 48), short 9-week window, low-dose cap (≤0.5 mg/week), and enrollment of non-treatment-seeking participants excluding severe psychiatric comorbidity.'
    },
    conflictOfInterestNote: {
      tr: 'NIAAA / NIH kamu hibesiyle desteklenmiştir; bağımsız akademik araştırma ürünüdür.',
      en: 'Supported by NIAAA/NIH funding (public academic grant); study authors report standard disclosures.'
    },
    regulatoryApproval: {
      tr: 'Semaglutid yalnızca tip 2 diyabet ve kronik kilo yönetimi için onaylıdır; AKB veya madde kullanım bozukluklarında kullanımı ENDİKASYON DIŞIDIR (off-label).',
      en: 'Semaglutide is approved solely for type 2 diabetes, cardiovascular risk reduction, and obesity; AUD use remains OFF-LABEL / investigational.'
    },
    clinicalImplications: {
      tr: 'GLP-1 reseptör agonizmasının mezolimbik ödül devreleri üzerindeki translasyonel potansiyelini doğrulayan ilk insan RKÇ kanıtıdır; ancak güncel pratikte AKB ilk seçenek tedavisi hâlâ naltrekson, akamprosat ve psikososyal müdahalelerdir.',
      en: 'Provides the first human RCT proof-of-concept that GLP-1 agonism attenuates alcohol reward; clinically, first-line AUD pharmacotherapy remains naltrexone and acamprosate.'
    },
    tags: ['GLP-1', 'Semaglutide', 'AUD', 'Metabolic Psychiatry']
  },
  {
    id: 'autoimmune-nmdar-psychiatry-boundaries',
    category: 'neuroimmunology_metabolic',
    publicationType: { tr: 'Konsensüs & İmmünopsikiyatri Çerçevesi', en: 'Clinical Consensus & Immunopsychiatry Synthesis' },
    verificationStatus: 'guideline_consensus',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (kırmızı bayrak taramasında): İlk atak psikoz veya akut katatonide nöbet, otonomik dengesizlik, hareket bozukluğu veya antipsikotiklere aşırı sensitivite varsa anti-NMDAR otoimmün ensefalit dışlanmalıdır; rutin psikiyatride ampirik immünosüpresyon önerilmez.',
      en: 'Yes (for red-flag screening): First-episode psychosis or catatonia with seizures, dysautonomia, movement disorders, or extreme neuroleptic intolerance warrants autoimmune encephalitis workup; empirical immunosuppression in routine psychosis is unsupported.'
    },
    year: 2020,
    journalOrAuthority: 'Lancet Psychiatry (International Autoimmune Psychosis Consensus)',
    citation: 'Pollak TA, Lennox BR, Müller S, et al. Autoimmune psychosis: an international consensus on an approach to the diagnosis and management of psychosis of suspected autoimmune origin. Lancet Psychiatry. 2020;7(1):93-108.',
    doi: '10.1016/S2215-0366(19)30290-1',
    officialUrl: 'https://doi.org/10.1016/S2215-0366(19)30290-1',
    title: {
      tr: 'Otoimmün Psikoz ve Anti-NMDAR Ensefalit Kırmızı Bayrakları: Uluslararası Uzlaşı',
      en: 'Autoimmune Psychosis & Anti-NMDAR Encephalitis Red Flags: International Consensus'
    },
    studyDesign: {
      tr: 'Uluslararası çok disiplinli nöroloji ve psikiyatri uzman konsensüsü (olası, muhtemel ve kesin otoimmün psikoz ölçütleri).',
      en: 'International multidisciplinary neurology and psychiatry consensus establishing possible, probable, and definite autoimmune psychosis criteria.'
    },
    sampleSize: {
      tr: 'Klinik tanı kriterleri uzlaşı raporu (meta-analiz ve vaka serileri sentezi).',
      en: 'Consensus diagnostic framework synthesizing observational cohorts and CSF/MRI literature.'
    },
    primaryOutcomes: {
      tr: 'Akut (<3 ay) başlangıçlı psikozda şu kırmızı bayraklar tanımlanmıştır: fokal nörolojik bulgu, katatoni, antipsikotiklere şiddetli ekstrapiramidal/NMS-benzeri reaksiyon, açıklanamayan nöbetler, otonom instabilite veya eşlik eden tümör (örn. over teratomu).',
      en: 'Defines clinical red flags in subacute (<3 month) psychosis: catatonia, seizures, dysautonomia, movement disorders, severe adverse response to antipsychotics, or underlying neoplasm (e.g., ovarian teratoma) prompting CSF/EEG/MRI evaluation.'
    },
    limitations: {
      tr: 'Yalnızca serumda düşük titre anti-nöronal antikor pozitifliği (BOS doğrulaması olmaksızın) yanlış pozitifliğe yol açabilir; bu nedenle tanı ve immünoterapi kararı nöroloji konsültasyonu ve BOS/MR/EEG ile verilmelidir.',
      en: 'Isolated low-titer serum antibodies without CSF confirmation risk false-positive attribution; immunotherapy requires neurology co-management and objective CSF/MRI/EEG findings.'
    },
    conflictOfInterestNote: {
      tr: 'Akademik uluslararası konsensüs; ticari ilaç şirketi fonu bulunmamaktadır.',
      en: 'Academic international consensus panel without single-product pharmaceutical sponsorship.'
    },
    regulatoryApproval: {
      tr: 'Klinik tanısal algoritmadır; doğrulanmış otoimmün ensefalitte immünoterapi (steroid, IVIG, plazmaferez, rituksimab) nöroloji eşliğinde uygulanır.',
      en: 'Diagnostic triage framework; confirmed autoimmune encephalitis is treated jointly with neurology using immunotherapy.'
    },
    clinicalImplications: {
      tr: 'Organik nedenlerin atlanmasını önlerken, normal BOS/EEG’si olan primer şizofrenide gereksiz immünosüpresif müdahalelerden kaçınılmasını sağlar.',
      en: 'Prevents missed organic autoimmune encephalitides in acute psychosis/catatonia while guarding against unwarranted immunosuppression in primary schizophrenia.'
    },
    tags: ['Autoimmune Psychosis', 'Anti-NMDAR', 'Catatonia', 'Neuroimmunology']
  },

  // 5. CIRCADIAN BIOLOGY, SLEEP & OREXINERGIC THERAPEUTICS
  {
    id: 'daridorexant-lancet-neurol-2022',
    category: 'circadian_sleep',
    publicationType: { tr: 'İki Paralel Faz 3 RKÇ', en: 'Two Pivotal Phase 3 RCTs' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (BZD/Z-ilaç alternatifi erişiminde): BDT-İ sonrası farmakoterapi gerektiğinde benzodiazepin ve Z-ilaçlara göre düşme, sabah sedasyonu ve bağımlılık riski daha düşük olan dual oreksin reseptör antagonisti (DORA) seçeneğidir.',
      en: 'Yes (where available): When pharmacotherapy follows or accompanies CBT-I, daridorexant offers a dual orexin antagonist option with lower morning sedation and dependence risk than benzodiazepines/Z-drugs.'
    },
    year: 2022,
    journalOrAuthority: 'The Lancet Neurology',
    citation: 'Mignot E, Mayleben D, Fietze I, et al. Safety and efficacy of daridorexant in patients with insomnia disorder: results from two multicentre, randomised, double-blind, placebo-controlled, phase 3 trials. Lancet Neurol. 2022;21(2):125-139.',
    pmid: '35065056',
    doi: '10.1016/S1474-4422(21)00436-1',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/35065056/',
    title: {
      tr: 'Kronik İnsomni Bozukluğunda Daridoreksant (DORA): Faz 3 Çalışma Sonuçları',
      en: 'Daridorexant in Chronic Insomnia Disorder: Two Pivotal Phase 3 Trials'
    },
    studyDesign: {
      tr: 'İki adet 3 aylık, çok merkezli, çift kör, plasebo kontrollü polisomnografi + gündüz işlevsellik Faz 3 RKÇ.',
      en: 'Two 3-month, multicenter, double-blind, placebo-controlled Phase 3 trials measuring polysomnography and daytime functioning (IDSIQ).'
    },
    sampleSize: {
      tr: 'N = 930 (Çalışma 1: 25/50 mg) ve N = 924 (Çalışma 2: 10/25 mg) yetişkin kronik insomni hastası.',
      en: 'N = 930 (Study 1: 25/50 mg) and N = 924 (Study 2: 10/25 mg) adults with insomnia disorder.'
    },
    primaryOutcomes: {
      tr: 'Daridoreksant 50 mg ve 25 mg, 1. ve 3. aylarda uyku başlangıcı sonrası uyanıklığı (WASO) ve uykuya dalma gecikmesini (LPS) plaseboya göre anlamlı azalttı; 50 mg dozu IDSIQ gündüz uykululuk skorunu da anlamlı iyileştirdi ve yoksunluk/rebound insomni izlenmedi.',
      en: 'Daridorexant 50 mg and 25 mg significantly improved WASO and latency to persistent sleep at Months 1 and 3; 50 mg also improved daytime functioning (IDSIQ), without rebound insomnia or withdrawal.'
    },
    limitations: {
      tr: 'Narkolepsili hastalarda kontrendikedir; uyku paralizisi, hipnagojik halüsinasyonlar ve güçlü CYP3A4 inhibitörleriyle etkileşim izlenmelidir. Türkiye’de geri ödeme/ruhsat erişimi henüz sınırlıdır.',
      en: 'Contraindicated in narcolepsy; rare sleep paralysis or hypnagogic hallucinations and strong CYP3A4 inhibitor interactions require review; local Turkish reimbursement remains restricted.'
    },
    conflictOfInterestNote: {
      tr: 'Idorsia Pharmaceuticals tarafından finanse edilmiştir.',
      en: 'Funded by Idorsia Pharmaceuticals.'
    },
    regulatoryApproval: {
      tr: 'FDA (2022) ve EMA (2022, Quviviq) tarafından kronik insomni tedavisinde uzun dönem kullanım onayı almıştır; ESRS 2023 kılavuzunda da yer almaktadır.',
      en: 'Approved by FDA (2022) and EMA (2022, Quviviq) for adult chronic insomnia; incorporated into the 2023 European Insomnia Guideline (ESRS).'
    },
    clinicalImplications: {
      tr: 'ESRS 2023 kılavuzuna göre birinci basamak BDT-İ’dir; ilaç gerektiğinde daridoreksant gibi DORA ajanları yaşlı hastalarda GABAerjik hipnotiklerin düşme ve deliryum riskini azaltma potansiyeli taşır.',
      en: 'CBT-I remains first-line per ESRS 2023; when pharmacotherapy is indicated, DORA agents avoid GABA-A tolerance and lower delirium/fall risks relative to Z-drugs/benzodiazepines.'
    },
    tags: ['Insomnia', 'Daridorexant', 'DORA', 'Orexin', 'ESRS 2023']
  },
  {
    id: 'lemborexant-sunrise1-2019',
    category: 'circadian_sleep',
    publicationType: { tr: 'Faz 3 Aktif Kontrollü RKÇ (SUNRISE 1)', en: 'Phase 3 Active-Controlled RCT (SUNRISE 1)' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (yaşlı insomni farmakoterapisinde): 55 yaş üstü insomnide lemboreksantın hem plaseboya hem zolpidem ER’ye göre uyku sürdürmede üstün olduğunu göstermiştir; yine de BDT-İ önceliklidir.',
      en: 'Yes (for geriatric insomnia choices): In adults ≥55 years, lemborexant outperformed both placebo and zolpidem ER on sleep latency and maintenance while preserving postural stability.'
    },
    year: 2019,
    journalOrAuthority: 'JAMA Network Open',
    citation: 'Rosenberg R, Murphy P, Zammit G, et al. Comparison of Lemborexant With Placebo and Zolpidem Tartrate Extended Release for the Treatment of Older Adults With Insomnia Disorder: A Phase 3 Randomized Clinical Trial (SUNRISE 1). JAMA Netw Open. 2019;2(12):e1918254.',
    pmid: '31794029',
    doi: '10.1001/jamanetworkopen.2019.18254',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/31794029/',
    title: {
      tr: 'SUNRISE 1: Yaşlı Erişkinlerde Lemboreksant vs. Zolpidem ER ve Plasebo',
      en: 'SUNRISE 1: Lemborexant vs. Zolpidem ER and Placebo in Older Adults With Insomnia'
    },
    studyDesign: {
      tr: '1 aylık, çift kör, plasebo ve aktif (zolpidem ER 6,25 mg) kontrollü polisomnografik Faz 3 RKÇ.',
      en: '1-month, double-blind, placebo- and active-controlled (zolpidem ER 6.25 mg) polysomnography Phase 3 RCT.'
    },
    sampleSize: {
      tr: 'N = 1.006 yaşlı yetişkin insomni hastası (kadınlar ≥55 yaş, erkekler ≥65 yaş).',
      en: 'N = 1,006 older adults with insomnia disorder (women ≥55 y, men ≥65 y).'
    },
    primaryOutcomes: {
      tr: 'Lemboreksant 5 mg ve 10 mg, uykuya dalma gecikmesinde (LPS) ve uyku etkinliğinde hem plaseboya hem zolpidem ER’ye karşı istatistiksel olarak üstün bulundu (p < 0,05) ve sabah postüral denge bozukluğu oluşturmadı.',
      en: 'Lemborexant 5 mg and 10 mg outperformed both placebo and zolpidem ER on objective sleep latency and sleep maintenance (p < 0.05) without impairing morning postural balance.'
    },
    limitations: {
      tr: 'SUNRISE 1 1 ay sürelidir (12 aylık güvenlik/etkinlik verisi SUNRISE 2 çalışmasıyla ayrıca değerlendirilmiştir). Aktif depresyon ve uyku apnesi olan hastalar dışlanmıştır.',
      en: 'SUNRISE 1 assessed 1 month of therapy (12-month data reported separately in SUNRISE 2); moderate-to-severe sleep apnea and active psychiatric disorders were excluded.'
    },
    conflictOfInterestNote: {
      tr: 'Eisai Inc. sponsorluğunda yürütülmüştür.',
      en: 'Sponsored by Eisai Inc.'
    },
    regulatoryApproval: {
      tr: 'FDA (2019, Dayvigo) ve Japonya/Asya ülkelerinde onaylıdır; EMA ve TİTCK ruhsatı yoktur.',
      en: 'FDA approved (2019, Dayvigo) and approved in Japan; not approved by EMA or TITCK.'
    },
    clinicalImplications: {
      tr: 'Beers Kriterleri nedeniyle yaşlılarda zolpidem ve benzodiazepinlerden kaçınılması gereken durumlarda DORA sınıfının farmakolojik gerekçesini güçlendirir.',
      en: 'Reinforces avoiding GABA-A hypnotics in older adults (per AGS Beers Criteria) in favor of orexin antagonism where pharmacotherapy is unavoidable.'
    },
    tags: ['Lemborexant', 'SUNRISE 1', 'Geriatric Sleep', 'DORA']
  },

  // 6. DIGITAL PSYCHIATRY, PDT & CLINICAL AI ETHICS
  {
    id: 'rejoyn-ct152-mirai-2024',
    category: 'digital_ai',
    publicationType: { tr: 'FDA İzinli Dijital Terapötik & Faz 3 RKÇ', en: 'FDA-Cleared Prescription Digital Therapeutic & Phase 3 RCT' },
    verificationStatus: 'regulatory_milestone',
    changesPractice: false,
    changesPracticeSummary: {
      tr: 'Kısmen (yalnızca ABD ek/adjuvan kullanım): Antidepresana ek olarak FDA 510(k) izni alan ilk reçeteli dijital terapötiktir; tek başına tedavi değildir ve canlı psikoterapi ya da farmakoterapinin yerini almaz.',
      en: 'Adjunctive US context only: First FDA-cleared prescription digital therapeutic as an adjunct to antidepressants in adults; it is not monotherapy and does not replace clinician-delivered psychotherapy.'
    },
    year: 2024,
    journalOrAuthority: 'U.S. FDA 510(k) Clearance (K231209) / MIRAI Phase 3 Trial',
    citation: 'U.S. Food and Drug Administration (FDA). 510(k) Substantial Equivalence Determination K231209: Rejoyn (CT-152, Otsuka & Click Therapeutics) for adjunctive treatment of Major Depressive Disorder symptoms (Cleared March 29, 2024); MIRAI Phase 3 Trial (NCT04770285).',
    officialUrl: 'https://www.accessdata.fda.gov/cdrh_docs/pdf23/K231209.pdf',
    title: {
      tr: 'Rejoyn (CT-152): Majör Depresyonda FDA İzinli İlk Reçeteli Dijital Terapötik (MIRAI Çalışması)',
      en: 'Rejoyn (CT-152): First FDA-Cleared Adjunctive Digital Therapeutic for MDD (MIRAI Trial)'
    },
    studyDesign: {
      tr: 'Uzaktan yürütülen, çift kör, sham-uygulama kontrollü, 6 haftalık çok merkezli Faz 3 RKÇ (antidepresan alan hastalarda adjuvan).',
      en: 'Remote, double-blind, sham-app-controlled, 6-week multicenter Phase 3 RCT as an adjunct to stable antidepressant therapy.'
    },
    sampleSize: {
      tr: 'N = 386 antidepresan tedavisi altında kalıcı MDD belirtileri süren yetişkin hasta.',
      en: 'N = 386 adults with MDD experiencing persistent depressive symptoms despite antidepressant monotherapy.'
    },
    primaryOutcomes: {
      tr: 'Duygusal Yüz Hafıza Görevi (EFMT) ve kısa BDT derslerini içeren CT-152, birincil ve ikincil depresyon ölçeklerinde sham uygulamaya kıyasla mütevazı düzeyde iyileşme sinyali ve yüksek güvenlik profili göstermiştir; cihaz kaynaklı ciddi yan etki saptanmamıştır.',
      en: 'Combining Emotional Faces Memory Task (EFMT) neurocognitive training with brief CBT lessons, CT-152 demonstrated symptom improvement alongside sham control with zero device-related serious adverse events, supporting FDA De Novo/510(k) clearance.'
    },
    limitations: {
      tr: 'Etki büyüklüğü küçüktür, sham dijital uygulamanın yüksek plasebo yanıtı görülmüştür, yüksek akut intihar riski olan hastalar dışlanmıştır ve akıllı telefon okuryazarlığı/erişimi ile Türkçe/kültürel uyarlama mevcut değildir.',
      en: 'Modest active-vs-sham margin, substantial digital placebo response, exclusion of acutely suicidal patients, and absence of validated Turkish localization or reimbursement.'
    },
    conflictOfInterestNote: {
      tr: 'Otsuka Pharmaceutical ve Click Therapeutics tarafından geliştirilmiş ve finanse edilmiştir.',
      en: 'Developed and funded by Otsuka Pharmaceutical and Click Therapeutics.'
    },
    regulatoryApproval: {
      tr: 'FDA 510(k) izni (Mart 2024): ≥22 yaş MDD hastalarında antidepresana ek (adjuvan) tedavi. Türkiye ve AB’de yaygın geri ödemeli reçete sistemi henüz yoktur.',
      en: 'FDA 510(k) cleared (March 2024) as an adjunct to antidepressants for adults ≥22 years; not broadly reimbursed in EU or Turkey.'
    },
    clinicalImplications: {
      tr: 'Dijital uygulamaların düzenleyici otorite denetimine tabi klinik müdahaleler olarak standartlaşabileceğini gösterir; ancak her ruh sağlığı uygulaması aynı kanıt düzeyine sahip değildir ve kriz müdahalesi yerine geçmez.',
      en: 'Illustrates regulatory standardization of Prescription Digital Therapeutics (PDTs) while underscoring that unregulated wellness apps lack equivalent clinical validation.'
    },
    tags: ['Digital Therapeutics', 'PDT', 'Rejoyn', 'MDD', 'FDA']
  },
  {
    id: 'who-clinical-ai-ethics-2024',
    category: 'digital_ai',
    publicationType: { tr: 'Düzenleyici & Klinik Etik Çerçeve', en: 'Global Regulatory & Clinical Ethics Guidance' },
    verificationStatus: 'guideline_consensus',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (klinik yönetişimde): Büyük dil modelleri ve karar destek sistemleri otonom tanı koymamalı, hekim sorumluluğunu devralmamalı ve hasta kimlik verileri (PHI) anonimleştirilmeden üçüncü taraf sistemlere girilmemelidir.',
      en: 'Yes (for clinical governance): LLMs and decision tools must never act as autonomous diagnosticians, override physician accountability, or ingest identifiable patient health data into unapproved external models.'
    },
    year: 2024,
    journalOrAuthority: 'World Health Organization (WHO)',
    citation: 'World Health Organization (WHO). Ethics and governance of artificial intelligence for health: Guidance on large multi-modal models. Geneva: WHO; 2024.',
    officialUrl: 'https://www.who.int/publications/i/item/9789240084759',
    title: {
      tr: 'DSÖ 2024 Sağlıkta Büyük Çok Modlu Yapay Zeka Modelleri Etik ve Yönetişim Rehberi',
      en: 'WHO 2024 Guidance on Ethics & Governance of Large Multi-Modal Models in Health'
    },
    studyDesign: {
      tr: 'Dünya Sağlık Örgütü küresel biyoetik, veri mahremiyeti ve klinik yapay zeka yönetişim kılavuzu.',
      en: 'WHO international bioethics, privacy, and medical AI governance framework.'
    },
    sampleSize: {
      tr: 'Küresel uzman paneli, hasta güvenliği incelemeleri ve düzenleyici politika sentezi.',
      en: 'Global multidisciplinary consensus synthesizing safety, bias, and liability audits.'
    },
    primaryOutcomes: {
      tr: 'Sağlık ve psikiyatride LLM kullanımı için altı temel ilke belirlenmiştir: otonominin korunması, insan refahı/güvenliği, şeffaflık ve açıklanabilirlik, hesap verebilirlik, kapsayıcılık/eşitlik ve sürdürülebilirlik.',
      en: 'Establishes six mandatory safeguards for clinical AI/LMM deployment: protecting human autonomy, ensuring safety/transparency, enforcing clinician accountability, mitigating algorithmic bias, and safeguarding patient privacy.'
    },
    limitations: {
      tr: 'Politika çerçevesi niteliğindedir; yerel veri koruma mevzuatlarıyla (KVKK, GDPR, HIPAA) birlikte kurumsal onay süreçleri gerektirir.',
      en: 'Policy framework requiring institutional validation alongside local health privacy statutes (KVKK, GDPR, HIPAA).'
    },
    conflictOfInterestNote: {
      tr: 'Dünya Sağlık Örgütü (WHO) resmi yayını; ticari çıkar çatışması yoktur.',
      en: 'Official World Health Organization publication; no commercial conflicts.'
    },
    regulatoryApproval: {
      tr: 'Klinik tanı koyan veya tedavi öneren yazılımlar AB AI Act ve FDA SaMD (Software as a Medical Device) kapsamında yüksek riskli tıbbi cihaz düzenlemelerine tabidir.',
      en: 'Autonomous diagnostic or treatment software falls under high-risk EU AI Act and FDA SaMD medical device regulations.'
    },
    clinicalImplications: {
      tr: 'Psikiyatride intihar krizi değerlendirmesi, terapötik ittifak ve tanısal karar sorumluluğu tamamen lisanslı klinisyene aittir; genel amaçlı sohbet botları kriz desteği veya psikoterapi yerine kullanılamaz.',
      en: 'Reinforces that suicide risk evaluation, diagnostic accountability, and therapeutic containment remain exclusively human clinical responsibilities; unvalidated chatbots cannot substitute for psychiatric care.'
    },
    tags: ['Clinical AI', 'WHO', 'Ethics', 'Privacy', 'SaMD']
  },

  // 7. PRECISION PSYCHIATRY, PHARMACOGENOMICS & BIOMARKERS
  {
    id: 'cpic-ssri-pgx-2023',
    category: 'precision_pgx',
    publicationType: { tr: 'Uluslararası Farmakogenomik Kılavuzu', en: 'International Pharmacogenomics Guideline' },
    verificationStatus: 'guideline_consensus',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (bilinen genotip varsa): Eğer hastanın doğrulanmış CYP2C19 veya CYP2D6 genotip sonucu mevcutsa sitalopram, essitalopram, sertralin, fluvoksamin ve paroksetin doz/ajan seçimini yönlendirir; ancak her hastaya rutin test zorunlu değildir.',
      en: 'Yes (when genotype is known): Provides actionable dosing and alternative selection for citalopram, escitalopram, sertraline, fluvoxamine, and paroxetine; universal pre-emptive testing is not mandated for all patients.'
    },
    year: 2023,
    journalOrAuthority: 'Clinical Pharmacology & Therapeutics (CPIC)',
    citation: 'Bousman CA, Stevenson JM, Ramsey LB, et al. Clinical Pharmacogenetics Implementation Consortium (CPIC) Guideline for CYP2D6, CYP2C19, CYP2B6, SLC6A4, and HTR2A Genotypes and Serotonin Reuptake Inhibitor Antidepressants. Clin Pharmacol Ther. 2023;114(1):51-68.',
    pmid: '37032427',
    doi: '10.1002/cpt.2903',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/37032427/',
    title: {
      tr: 'CPIC 2023 Kılavuzu: CYP2D6, CYP2C19, CYP2B6 ve SSRI Antidepresanlar (SLC6A4/HTR2A Dahil)',
      en: 'CPIC 2023 Guideline: CYP2D6, CYP2C19, CYP2B6 & SSRI Antidepressants'
    },
    studyDesign: {
      tr: 'Sistematik kanıt derecelendirmeli uluslararası klinik farmakogenomik uygulama kılavuzu (2015 kılavuzunun güncellemesi).',
      en: 'Systematic evidence-graded clinical pharmacogenomics implementation guideline (updating CPIC 2015).'
    },
    sampleSize: {
      tr: 'SSRI farmakokinetiği ve genotip-fenotip sonuçlarını inceleyen tüm hakemli literatürün sistematik sentezi.',
      en: 'Comprehensive systematic synthesis of SSRI pharmacokinetic and genotype-phenotype outcome studies.'
    },
    primaryOutcomes: {
      tr: 'CYP2C19 (sitalopram, essitalopram, sertralin), CYP2D6 (paroksetin, fluvoksamin, vortioksetin) ve CYP2B6 (sertralin) için net doz ayarlama önerileri getirir. Kritik olarak, SLC6A4 ve HTR2A polimorfizmleri için klinik kullanım kanıtı YETERSİZ bulunmuş ve önerilmemiştir.',
      en: 'Issues actionable dosing guidance for CYP2C19 (citalopram, escitalopram, sertraline), CYP2D6 (paroxetine, fluvoxamine, vortioxetine), and CYP2B6 (sertraline). Crucially, evidence for SLC6A4 and HTR2A testing was graded insufficient to guide prescribing.'
    },
    limitations: {
      tr: 'Farmakogenomik testler antidepresan yanıtını tek başına öngöremez; fenokonversiyon (eşzamanlı CYP inhibitör ilaçlar, örn. bupropion veya fluoksetin kullanımı), böbrek/karaciğer fonksiyonu ve tanısal doğruluk genotipten daha baskın olabilir.',
      en: 'Genotyping does not predict overall antidepressant efficacy alone; drug-induced phenoconversion (e.g., co-prescribed fluoxetine or bupropion), adherence, and comorbidity frequently outweigh baseline genotype.'
    },
    conflictOfInterestNote: {
      tr: 'NIH/NHGRI destekli bağımsız CPIC konsorsiyumu; ticari çoklu-gen panel firmalarından bağımsız derecelendirme.',
      en: 'NIH-supported independent CPIC consortium; evaluates individual gene-drug pairs rather than proprietary commercial panel algorithms.'
    },
    regulatoryApproval: {
      tr: 'FDA İlaç Etiketi ve CPIC klinik karar destek standartlarıyla tam uyumludur.',
      en: 'Aligned with FDA Table of Pharmacogenetic Associations and clinical CPIC implementation standards.'
    },
    clinicalImplications: {
      tr: 'Klinisyenler ticari "yeşil/kırmızı" siyah-kutu test panelleri yerine yalnızca CPIC ve FDA tarafından kanıtlanmış tekil gen-ilaç çiftlerine (CYP2C19, CYP2D6) güvenmelidir.',
      en: 'Clinicians should prioritize validated CPIC/FDA gene-drug pairs (CYP2C19, CYP2D6) over unvalidated proprietary "green/yellow/red" polygenic or SLC6A4/HTR2A panel scoring.'
    },
    tags: ['CPIC', 'Pharmacogenomics', 'CYP2C19', 'CYP2D6', 'Precision Psychiatry']
  },

  // 8. NEURODEGENERATION & NEUROPSYCHIATRY ADVANCES
  {
    id: 'clarity-ad-lecanemab-2023',
    category: 'neurodegeneration',
    publicationType: { tr: 'Faz 3 Randomize Kontrollü Çalışma', en: 'Phase 3 Randomized Controlled Trial' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (erken amiloid-pozitif Alzheimer alt grubunda): Hastalık ilerlemesini 18 ayda %27 yavaşlatmıştır; ancak ARIA-E/H beyin ödemi-kanama riski, ApoE4 homozigot kısıtlamaları ve yüksek MR izlem maliyeti gerektirir.',
      en: 'Yes (in biomarker-confirmed early AD): Slowed CDR-SB decline by 27% at 18 months; requires strict amyloid/ApoE4 eligibility screening and serial MRI monitoring for ARIA-E/H.'
    },
    year: 2023,
    journalOrAuthority: 'New England Journal of Medicine (NEJM)',
    citation: 'van Dyck CH, Swanson CJ, Aisen P, et al. Lecanemab in Early Alzheimer’s Disease (Clarity AD). N Engl J Med. 2023;388(1):9-21.',
    pmid: '36449413',
    doi: '10.1056/NEJMoa2212948',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/36449413/',
    title: {
      tr: 'Clarity AD: Erken Alzheimer Hastalığında Lekanemab Faz 3 RKÇ ve ARIA Güvenliliği',
      en: 'Clarity AD: Lecanemab in Early Alzheimer’s Disease (Phase 3 RCT) & ARIA Risk'
    },
    studyDesign: {
      tr: '18 aylık, çok merkezli, çift kör, plasebo kontrollü Faz 3 RKÇ (2 haftada bir IV 10 mg/kg).',
      en: '18-month, global, double-blind, placebo-controlled Phase 3 RCT (IV 10 mg/kg biweekly).'
    },
    sampleSize: {
      tr: 'N = 1.795 amiloid-pozitif hafif bilişsel bozukluk veya hafif Alzheimer demansı hastası.',
      en: 'N = 1,795 participants with biomarker-confirmed early AD (MCI or mild AD dementia).'
    },
    primaryOutcomes: {
      tr: '18. ayda CDR-SB ölçeğinde kötüleşme lekanemab kolunda 1,21, plasebo kolunda 1,66 puan bulunmuş (%27 yavaşlama; fark -0,45 puan; p < 0,001). ARIA-E %12,6 (semptomatik %2,8) ve ARIA-H %17,3 oranında görülmüştür.',
      en: 'Mean CDR-SB worsening at 18 months was 1.21 vs. 1.66 (difference -0.45; 27% relative slowing; p < 0.001). ARIA-E occurred in 12.6% (symptomatic 2.8%) and ARIA-H in 17.3%.'
    },
    limitations: {
      tr: 'Mutlak klinik farkın (0,45/18 puan) günlük yaşamda sınırlı hissedilebilirliği, antikoagülan kullanan veya ApoE4 homozigot bireylerde ağır/fatal intrakraniyal kanama ve ARIA riski, ayrıca seri beyin MR zorunluluğu.',
      en: 'Modest absolute clinical difference (0.45 on an 18-point CDR-SB scale), heightened ARIA/hemorrhage risk in ApoE4 homozygotes and anticoagulated patients, and intensive MRI monitoring.'
    },
    conflictOfInterestNote: {
      tr: 'Eisai ve Biogen tarafından desteklenmiştir.',
      en: 'Funded by Eisai and Biogen.'
    },
    regulatoryApproval: {
      tr: 'FDA (2023 tam onay: tedavi öncesi APOE4 testi ve risk danışmanlığı önerilir, homozigotları dışlamaz; 28 Ağustos 2025 güncellemesiyle 3. infüzyon öncesi ek MRG önerilmiştir), MHRA (2024) ve Avrupa Komisyonu/EMA (Nisan 2025): EMA ve MHRA, ApoE4 homozigot hastaları yüksek ARIA riski nedeniyle DIŞLAMIŞTIR (yalnızca 0 veya 1 kopya ApoE4 taşıyıcılarına onay vermiştir).',
      en: 'FDA full approval (2023; recommends pre-treatment APOE4 testing for ARIA risk counseling without excluding homozygotes; Aug 28, 2025 safety update added pre-3rd-infusion MRI); MHRA (2024) and EU/EMA (April 2025) restricted approval exclusively to ApoE4 non-carriers or heterozygotes (0 or 1 copy), excluding homozygotes.'
    },
    clinicalImplications: {
      tr: 'Geriatrik nöropsikiyatride depresyon/deliryum/demans ayrımı ve erken biyobelirteç yönlendirmesinin önemini artırmıştır; ancak orta-ileri evre demansta etkili değildir.',
      en: 'Elevates the value of early biomarker referral in geriatric neuropsychiatry while remaining ineffective and unindicated in moderate-to-severe dementia.'
    },
    tags: ['Lecanemab', 'Clarity AD', 'Alzheimer', 'ARIA', 'ApoE4']
  },
  {
    id: 'trailblazer-alz2-donanemab-2023',
    category: 'neurodegeneration',
    publicationType: { tr: 'Faz 3 RKÇ & Güncel Titrasyon Protokolü', en: 'Phase 3 RCT & Modified Titration Update' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (erken amiloid-pozitif Alzheimer’da): Amiloid plak temizlenmesine göre tedaviyi kesebilen sınırlı süreli bir yaklaşımdır; 2025 TRAILBLAZER-ALZ 6 verileriyle yavaşlatılmış titrasyon şeması ARIA-E riskini azaltmıştır.',
      en: 'Yes (in early biomarker-confirmed AD): Supports fixed-duration anti-amyloid therapy until plaque clearance; 2025 FDA-updated TRAILBLAZER-ALZ 6 gradual titration reduces ARIA-E incidence.'
    },
    year: 2023,
    journalOrAuthority: 'JAMA (with 2025 TRAILBLAZER-ALZ 6 FDA Label Update)',
    citation: 'Sims JR, Zimmer JA, Evans CD, et al. Donanemab in Early Symptomatic Alzheimer Disease: The TRAILBLAZER-ALZ 2 Randomized Clinical Trial. JAMA. 2023;330(6):512-527.',
    pmid: '37459141',
    doi: '10.1001/jama.2023.13239',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/37459141/',
    title: {
      tr: 'TRAILBLAZER-ALZ 2 (ve ALZ-6 Yavaş Titrasyon): Erken Alzheimer’da Donanemab',
      en: 'TRAILBLAZER-ALZ 2 (and ALZ-6 Slow Titration): Donanemab in Early Alzheimer Disease'
    },
    studyDesign: {
      tr: '76 haftalık, çift kör, plasebo kontrollü Faz 3 RKÇ (tau yüküne göre tabakalandırılmış; amiloid PET temizlenince plaseboya geçişli).',
      en: '76-week, double-blind, placebo-controlled Phase 3 RCT stratified by tau burden with PET-guided treatment completion.'
    },
    sampleSize: {
      tr: 'N = 1.736 erken semptomatik Alzheimer hastası (düşük/orta ve yüksek tau popülasyonları).',
      en: 'N = 1,736 participants with early symptomatic Alzheimer disease across low/medium and high tau strata.'
    },
    primaryOutcomes: {
      tr: 'Düşük/orta tau popülasyonunda iADRS kötüleşmesinde %35,1, kombine popülasyonda %22,3 göreceli yavaşlama (p < 0,001). ARIA-E %24,0 (semptomatik %6,1) oranında saptanmış; sonraki TRAILBLAZER-ALZ 6 çalışması modifiye kademeli titrasyon ile ARIA-E sıklığını anlamlı ölçüde düşürmüştür.',
      en: 'Slowed iADRS decline by 35.1% in low/medium-tau and 22.3% in combined cohorts (p < 0.001). Standard-dosing ARIA-E was 24.0%; the subsequent TRAILBLAZER-ALZ 6 trial showed lower ARIA-E rates with gradual titration.'
    },
    limitations: {
      tr: 'Yüksek ARIA-E/H ve nadir ölümcül beyin ödemi/kanama riski, yüksek tau yükünde etkinliğin azalması, ApoE4 homozigotlarda belirgin risk artışı ve PET/MR altyapı maliyeti.',
      en: 'Substantial ARIA-E/H risk including rare fatal events, diminished efficacy in high-tau burden, elevated risk in ApoE4 homozygotes, and PET/MRI resource requirements.'
    },
    conflictOfInterestNote: {
      tr: 'Eli Lilly and Company sponsorluğunda yürütülmüştür.',
      en: 'Sponsored by Eli Lilly and Company.'
    },
    regulatoryApproval: {
      tr: 'FDA (Temmuz 2024, Kisunla) ve Temmuz 2025 güncellenmiş kademeli titrasyon etiketi onaylıdır. EMA ve MHRA değerlendirmeleri ApoE4 güvenliliği odaklı sıkı kısıtlamalar çerçevesinde şekillenmiştir.',
      en: 'FDA approved (July 2024, Kisunla) with July 2025 modified-titration label update based on TRAILBLAZER-ALZ 6; European/UK reviews enforce strict ApoE4 safety restrictions.'
    },
    clinicalImplications: {
      tr: 'Bilişsel yakınmalarda erken psikiyatrik-nörolojik ayırıcı tanı (psödodemans vs erken Alzheimer) kritik önem taşır; tedavi adaylığı için mutlaka amiloid PET/BOS doğrulaması ve ApoE4 genotiplemesi gereklidir.',
      en: 'Underscores accurate differentiation between late-life depression and early neurodegenerative disease; candidate selection strictly requires amyloid confirmation and ApoE4 genotyping.'
    },
    tags: ['Donanemab', 'TRAILBLAZER-ALZ 2', 'Alzheimer', 'ARIA']
  },

  // 9. LANDMARK STUDIES ARCHIVE
  {
    id: 'stard-rush-2006',
    category: 'landmark_archive',
    publicationType: { tr: 'Dönüm Noktası Ulusal Etkinlik Çalışması', en: 'Landmark Effectiveness Trial' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (temel kılavuz kanıtı): İlk SSRI sonrası yanıt alınamadığında farklı antidepresan sınıfına geçiş veya güçlendirme (augmentasyon) arasındaki etkinliğin büyük ölçüde benzer olduğunu ve ardışık adımlarla kümülatif remisyonun arttığını göstermiştir.',
      en: 'Yes (foundational trial): Showed that switching vs. augmenting after a failed SSRI yield broadly comparable outcomes and cumulative remission rises across sequential steps while relapse rises with more failed steps.'
    },
    year: 2006,
    journalOrAuthority: 'American Journal of Psychiatry / NIMH',
    citation: 'Rush AJ, Trivedi MH, Wisniewski SR, et al. Acute and longer-term outcomes in depressed outpatients requiring one or several treatment steps: a STAR*D report. Am J Psychiatry. 2006;163(11):1905-1917.',
    pmid: '17074942',
    doi: '10.1176/ajp.2006.163.11.1905',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/17074942/',
    title: {
      tr: 'STAR*D: Majör Depresyonda Ardışık Tedavi Basamakları (NIMH Landmark Çalışması)',
      en: 'STAR*D: Sequenced Treatment Alternatives to Relieve Depression (NIMH)'
    },
    studyDesign: {
      tr: 'Gerçek dünya ayaktan MDD hastalarında 4 ardışık basamaklı pragmatik klinik çalışma.',
      en: 'Four-step pragmatic sequential effectiveness trial in real-world outpatients with nonpsychotic MDD.'
    },
    sampleSize: {
      tr: 'N = 3.671 analiz edilen ayaktan majör depresyon hastası (4.041 kayıtlı).',
      en: 'N = 3,671 evaluable outpatients with MDD across 41 clinical sites.'
    },
    primaryOutcomes: {
      tr: 'Adım 1 (sitalopram) QIDS-SR remisyonu %36,8; Adım 2’de %30,6; Adım 3’te %13,7; Adım 4’te %13,0; 4 adım sonunda teorik kümülatif remisyon %67 bulunmuştur (güncel yeniden analizler protokol dışı bırakmalar hesaba katıldığında daha konservatif ~%35–50 kümülatif oranlar bildirmiştir).',
      en: 'Step 1 (citalopram) QIDS-SR remission was 36.8%, Step 2 30.6%, Step 3 13.7%, and Step 4 13.0%, with theoretical 4-step cumulative remission of 67% (subsequent reanalyses note more conservative ~35–50% rates).'
    },
    limitations: {
      tr: 'Plasebo kontrolü yoktur; hasta tercihine dayalı equipoise randomizasyon ve açık etiketli kollar içerir. 3. ve 4. basamakta yüksek nüks ve düşük remisyon oranı dirençli depresyon tanımının temelini oluşturmuştur.',
      en: 'Lacked a placebo control arm; used equipoise-stratified randomization; post-hoc reanalyses highlight protocol deviations and lower remission once dropouts are conservatively imputed.'
    },
    conflictOfInterestNote: {
      tr: 'NIMH (Ulusal Ruh Sağlığı Enstitüsü) kamu fonuyla finanse edilmiştir.',
      en: 'Funded by the U.S. National Institute of Mental Health (NIMH).'
    },
    regulatoryApproval: {
      tr: 'Klinik strateji çalışmasıdır; CANMAT, APA ve NICE dirençli depresyon algoritmalarının temel taşlarından biridir.',
      en: 'Foundational comparative-effectiveness dataset underpinning APA, NICE, and CANMAT MDD sequencing.'
    },
    clinicalImplications: {
      tr: 'İlk iki basamak antidepresan yanıt vermezse üçüncü basamakta yalnızca antidepresan değiştirmenin verimi düşüktür; bu noktada güçlendirme (lityum, atipik antipsikotik), BDT veya girişimsel yöntemler (rTMS/ketamin/EKT) düşünülmelidir.',
      en: 'After two failed antidepressant trials, switching to yet another monotherapy yields diminishing returns (~13%); clinicians should pivot earlier to augmentation, evidence-based psychotherapy, or neuromodulation.'
    },
    tags: ['STAR*D', 'MDD', 'Landmark', 'Sequencing']
  },
  {
    id: 'catie-lieberman-2005',
    category: 'landmark_archive',
    publicationType: { tr: 'Dönüm Noktası Karşılaştırmalı Klinik Çalışma', en: 'Landmark Comparative Effectiveness Trial' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (temel kılavuz kanıtı): Atipik antipsikotiklerin genel olarak tipik (1. kuşak) orta-potens perfenazine kıyasla ezici üstünlüğü olmadığını; yan etki profillerinin (metabolik vs EPS) ilaç seçiminde belirleyici olduğunu göstermiştir.',
      en: 'Yes (foundational trial): Demonstrated that second-generation antipsychotics did not broadly outperform perphenazine on discontinuation; individualized adverse-effect profiles (metabolic vs. EPS) drive agent selection.'
    },
    year: 2005,
    journalOrAuthority: 'New England Journal of Medicine (NEJM) / NIMH',
    citation: 'Lieberman JA, Stroup TS, McEvoy JP, et al. Effectiveness of antipsychotic drugs in patients with chronic schizophrenia (CATIE). N Engl J Med. 2005;353(12):1209-1223.',
    pmid: '16172203',
    doi: '10.1056/NEJMoa051688',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/16172203/',
    title: {
      tr: 'CATIE: Kronik Şizofrenide Antipsikotik İlaçların Etkinliği (NIMH Landmark)',
      en: 'CATIE: Effectiveness of Antipsychotic Drugs in Chronic Schizophrenia (NIMH)'
    },
    studyDesign: {
      tr: '18 aylık, çift kör, çok merkezli karşılaştırmalı etkinlik RKÇ (olanzapin, ketiyapin, risperidon, ziprasidon ve perfenazin).',
      en: '18-month, double-blind, multicenter comparative effectiveness RCT comparing olanzapine, quetiapine, risperidone, ziprasidone, and perphenazine.'
    },
    sampleSize: {
      tr: 'N = 1.493 kronik şizofreni hastası (57 ABD merkezi).',
      en: 'N = 1,493 patients with chronic schizophrenia across 57 US sites.'
    },
    primaryOutcomes: {
      tr: 'Tüm nedenlere bağlı ilaç bırakma oranı genel olarak %74’tür. Olanzapin bırakma süresi diğerlerinden uzun olmakla birlikte (%64 bırakma) ciddi kilo artışı ve metabolik bozulma ile ilişkiliydi; perfenazin ise etkinlikte atipik antipsikotiklerle benzer performans gösterdi (Phase 2’de klozapin üstün çıkmıştır).',
      en: 'Overall all-cause discontinuation was 74%. Olanzapine had the lowest discontinuation rate (64%) but the highest weight and metabolic burden; perphenazine showed comparable overall effectiveness (clozapine led Phase 2 superiority).'
    },
    limitations: {
      tr: 'Tardiv diskinezili hastalar perfenazin koluna randomize edilmemiştir; ilk kuşak karşılaştırıcı olarak haloperidol yerine orta-potens perfenazin seçilmiştir.',
      en: 'Patients with baseline tardive dyskinesia were excluded from perphenazine randomization; perphenazine represented first-generation agents rather than high-dose haloperidol.'
    },
    conflictOfInterestNote: {
      tr: 'NIMH tarafından finanse edilen bağımsız kamu araştırmasıdır.',
      en: 'Independently funded by the U.S. National Institute of Mental Health (NIMH).'
    },
    regulatoryApproval: {
      tr: 'Uluslararası şizofreni kılavuzlarında (APA, NICE, Maudsley) bireyselleştirilmiş antipsikotik seçiminin temel dayanağıdır.',
      en: 'Core evidence underlying individualized first-line antipsychotic choice and Phase 2 clozapine superiority in APA/NICE/Maudsley guidelines.'
    },
    clinicalImplications: {
      tr: 'İlk atak dışı kronik şizofrenide klozapin dışındaki tüm antipsikotiklerin etkililiği birbirine yakındır; dolayısıyla metabolik risk, QTc, prolaktin ve EPS profili hastaya özel seçilmelidir.',
      en: 'Outside of clozapine’s superior efficacy in treatment-resistant schizophrenia, non-clozapine antipsychotics show broadly similar efficacy, making tolerability profiles the primary clinical differentiator.'
    },
    tags: ['CATIE', 'Schizophrenia', 'Antipsychotics', 'Clozapine']
  },
  {
    id: 'cutlass-jones-2006',
    category: 'landmark_archive',
    publicationType: { tr: 'Dönüm Noktası Pragmatik RKÇ (Birleşik Krallık)', en: 'Landmark Pragmatic RCT (UK)' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (temel kılavuz kanıtı): İlaç değişikliği gereken şizofreni hastalarında klozapin dışı 2. kuşak antipsikotiklerin 1. kuşak ajanlara kıyasla yaşam kalitesi açısından üstünlük sağlamadığını doğrulamıştır.',
      en: 'Yes (foundational trial): Confirmed that non-clozapine second-generation antipsychotics showed no quality-of-life or symptom advantage over first-generation agents in routine UK NHS care.'
    },
    year: 2006,
    journalOrAuthority: 'Archives of General Psychiatry (JAMA Psychiatry) / NHS HTA',
    citation: 'Jones PB, Barnes TRE, Davies L, et al. Randomized controlled trial of the effect on Quality of Life of second- vs first-generation antipsychotic drugs in schizophrenia: Cost Utility of the Latest Antipsychotic Drugs in Schizophrenia Study (CUtLASS 1). Arch Gen Psychiatry. 2006;63(10):1079-1087.',
    pmid: '17015810',
    doi: '10.1001/archpsyc.63.10.1079',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/17015810/',
    title: {
      tr: 'CUtLASS 1: Şizofrenide 1. Kuşak vs. 2. Kuşak Antipsikotiklerin Yaşam Kalitesi Etkisi',
      en: 'CUtLASS 1: First- vs. Second-Generation Antipsychotics on Quality of Life in Schizophrenia'
    },
    studyDesign: {
      tr: 'Çok merkezli, değerlendirici-kör, pragmatik Birleşik Krallık NHS RKÇ (52 hafta).',
      en: 'Multicenter, rater-blinded, pragmatic UK NHS RCT over 52 weeks.'
    },
    sampleSize: {
      tr: 'N = 227 ilaç değişikliği gerektiren şizofreni hastası.',
      en: 'N = 227 patients with schizophrenia requiring medication change.'
    },
    primaryOutcomes: {
      tr: '1. yılda Yaşam Kalitesi Ölçeği (QLS) ve PANSS skorlarında 2. kuşak (klozapin hariç) antipsikotikler 1. kuşak ajanlara göre üstün bulunmamıştır; hipotezin aksine 1. kuşak kolunda QLS puanları sayısal olarak hafifçe daha iyi seyretmiştir.',
      en: 'At 1 year, non-clozapine SGAs showed no advantage over FGAs on Quality of Life Scale (QLS) or PANSS symptoms.'
    },
    limitations: {
      tr: 'Klinisyenler her iki sınıfta hangi spesifik ilacı seçeceklerine kendileri karar vermiştir (sulpirid 1. kuşak kolunda sık kullanılmıştır).',
      en: 'Open clinician choice within randomized class (sulpiride was the most frequently selected FGA).'
    },
    conflictOfInterestNote: {
      tr: 'Birleşik Krallık NHS Health Technology Assessment (HTA) kamu programı tarafından finanse edilmiştir.',
      en: 'Funded by the UK NHS Health Technology Assessment (HTA) Programme.'
    },
    regulatoryApproval: {
      tr: 'NICE şizofreni kılavuzlarının "yeni kuşak ilaçlar her durumda üstündür" varsayımını terk etmesini sağlamıştır.',
      en: 'Directly shaped NICE schizophrenia guidelines emphasizing individualized tolerability rather than class-wide SGA superiority.'
    },
    clinicalImplications: {
      tr: 'CATIE ile birlikte, 1. ve 2. kuşak antipsikotikler arasındaki yapay hiyerarşiyi yıkmış ve CUtLASS 2 ile dirençli olgularda klozapinin gerçek üstünlüğünü göstermiştir.',
      en: 'Complemented CATIE by dismantling automatic SGA superiority assumptions, while CUtLASS 2 confirmed clozapine superiority in treatment resistance.'
    },
    tags: ['CUtLASS', 'Schizophrenia', 'Quality of Life', 'NHS']
  },
  {
    id: 'balance-geddes-2010',
    category: 'landmark_archive',
    publicationType: { tr: 'Dönüm Noktası Uluslararası İdame RKÇ', en: 'Landmark International Maintenance RCT' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (temel kılavuz kanıtı): Bipolar I bozukluk idamesinde lityumun (monoterapi veya valproat ile kombinasyon halinde) tek başına valproattan nüks önlemede üstün olduğunu göstermiştir.',
      en: 'Yes (foundational trial): Proved lithium (alone or combined with valproate) is superior to valproate monotherapy in preventing relapse in Bipolar I disorder maintenance.'
    },
    year: 2010,
    journalOrAuthority: 'The Lancet',
    citation: 'Geddes JR, Goodwin GM, Rendell J, et al. Lithium plus valproate combination therapy versus monotherapy for relapse prevention in bipolar I disorder (BALANCE): a randomised open-label trial. Lancet. 2010;375(9712):385-395.',
    doi: '10.1016/S0140-6736(09)61828-6',
    officialUrl: 'https://doi.org/10.1016/S0140-6736(09)61828-6',
    title: {
      tr: 'BALANCE: Bipolar I İdame Tedavisinde Lityum, Valproat ve Kombinasyon Karşılaştırması',
      en: 'BALANCE: Lithium vs. Valproate vs. Combination Maintenance in Bipolar I Disorder'
    },
    studyDesign: {
      tr: 'Çok merkezli (Birleşik Krallık, Fransa, ABD, İtalya), 24 aylık aktif kontrollü açık etiketli RKÇ.',
      en: 'Multicenter, 24-month open-label three-arm RCT across 41 international sites.'
    },
    sampleSize: {
      tr: 'N = 330 Bipolar I hastası (lityum + valproat n=110, lityum monoterapi n=110, valproat monoterapi n=110).',
      en: 'N = 330 adults with Bipolar I disorder (110 combination, 110 lithium alone, 110 valproate alone).'
    },
    primaryOutcomes: {
      tr: 'Yeni duygudurum epizodu nedeniyle müdahale gereksinimi kombinasyon (%54) ve lityum monoterapide (%59), valproat monoterapisine (%69) kıyasla anlamlı ölçüde düşüktür (lityum vs valproat HR 0,71; kombinasyon vs valproat HR 0,59).',
      en: 'Relapse requiring intervention occurred in 54% (combination) and 59% (lithium alone) vs. 69% (valproate alone) over 24 months (lithium vs. valproate HR 0.71).'
    },
    limitations: {
      tr: 'Açık etiketli tasarım (ancak nesnel yeni tedavi/hastaneye yatış sonlanımı kullanılmıştır); yalnızca başlangıç kombinasyon fazını tolere eden hastalar randomize edilmiştir.',
      en: 'Open-label allocation (mitigated by objective intervention/hospitalization endpoints) following an active combination run-in.'
    },
    conflictOfInterestNote: {
      tr: 'Stanley Medical Research Institute ve Sanofi-Aventis kısıtsız araştırma desteği ile akademik merkezlerce yürütülmüştür.',
      en: 'Supported by Stanley Medical Research Institute with unrestricted drug/grant supply.'
    },
    regulatoryApproval: {
      tr: 'CANMAT, BAP ve NICE Bipolar Bozukluk kılavuzlarında lityumun birinci basamak idame tedavisi olmasının başlıca kanıtıdır.',
      en: 'Primary RCT support for lithium as first-line gold-standard maintenance in NICE, BAP, and CANMAT bipolar guidelines.'
    },
    clinicalImplications: {
      tr: 'Bipolar I’de lityum hem mani hem depresyon nüksünü önlemede valproat monoterapisine üstündür; ayrıca üreme çağındaki bireylerde valproat teratojenitesi nedeniyle lityum-temelli planlama kritik önem taşır.',
      en: 'Confirms lithium superiority over valproate monotherapy for Bipolar I maintenance, reinforced today by strict valproate teratogenicity restrictions.'
    },
    tags: ['BALANCE', 'Bipolar I', 'Lithium', 'Valproate']
  },
  {
    id: 'step-bd-sachs-2007',
    category: 'landmark_archive',
    publicationType: { tr: 'Dönüm Noktası Plasebo Kontrollü RKÇ', en: 'Landmark Placebo-Controlled RCT' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (temel kılavuz kanıtı): Duygudurum dengeleyici kullanan bipolar depresyon hastalarına standart antidepresan (paroksetin veya bupropion) eklenmesinin plasebodan daha fazla kalıcı iyileşme sağlamadığını göstermiştir.',
      en: 'Yes (foundational trial): Demonstrated that adding standard antidepressants (paroxetine or bupropion) to mood stabilizers in bipolar depression yields no durable recovery advantage over placebo.'
    },
    year: 2007,
    journalOrAuthority: 'New England Journal of Medicine (NEJM) / NIMH',
    citation: 'Sachs GS, Nierenberg AA, Calabrese JR, et al. Effectiveness of adjunctive antidepressant treatment for bipolar depression (STEP-BD). N Engl J Med. 2007;356(17):1711-1722.',
    pmid: '17392295',
    doi: '10.1056/NEJMoa064135',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/17392295/',
    title: {
      tr: 'STEP-BD: Bipolar Depresyonda Duygudurum Dengeleyiciye Antidepresan Eklenmesi',
      en: 'STEP-BD: Adjunctive Antidepressant Treatment for Bipolar Depression (NIMH)'
    },
    studyDesign: {
      tr: '26 haftalık, çift kör, plasebo kontrollü randomize çalışma (tüm katılımcılar duygudurum dengeleyici alırken ek paroksetin/bupropion vs plasebo).',
      en: '26-week, double-blind, placebo-controlled RCT of adjunctive paroxetine or bupropion vs. placebo added to mood stabilizers.'
    },
    sampleSize: {
      tr: 'N = 366 Bipolar I ve Bipolar II depresif dönem hastası.',
      en: 'N = 366 adults with Bipolar I or II depression.'
    },
    primaryOutcomes: {
      tr: 'Kalıcı iyileşme (en az 8 ardışık hafta ötimi) antidepresan grubunda %23,5, plasebo grubunda %27,3 saptanmıştır (p = 0,40; fark yok). Manik/hipomanik kayma oranı her iki kolda ~%10 ile benzer kalmıştır (duygudurum dengeleyici koruması altında).',
      en: 'Durable recovery (≥8 consecutive weeks of euthymia) occurred in 23.5% with adjunctive antidepressant vs. 27.3% with placebo (p = 0.40); treatment-emergent affective switches were ~10% in both arms.'
    },
    limitations: {
      tr: 'Paroksetin ve bupropion yalnızca duygudurum dengeleyiciye ek olarak test edilmiştir; hastaların önemli kısmı eşzamanlı psikoterapi de almaktaydı.',
      en: 'Evaluated only paroxetine and bupropion adjunctively; many participants concurrently received psychosocial interventions.'
    },
    conflictOfInterestNote: {
      tr: 'NIMH (Ulusal Ruh Sağlığı Enstitüsü) kamu fonuyla desteklenmiştir.',
      en: 'Funded by the U.S. National Institute of Mental Health (NIMH).'
    },
    regulatoryApproval: {
      tr: 'CANMAT ve ISBD bipolar depresyon kılavuzlarında antidepresanların neden birinci basamak monoterapi olmadığını açıklayan temel kanıttır.',
      en: 'Core trial informing CANMAT and ISBD guidelines restricting routine antidepressant use in bipolar depression.'
    },
    clinicalImplications: {
      tr: 'Bipolar I depresyonda ilk basamak ketiyapin, lurasidon, kariprazin, lityum veya olanzapin-fluoksetindir (SSRI monoterapisi kontrendikedir). Bipolar II akut depresyonunda CANMAT/ISBD 2023 güncellemesi (PMC11058959) ketiapini tek birinci basamak ajan olarak öne çıkarır; lityum, lamotrijin, EKT, mikst özellik taşımayan seçilmiş olgularda sertralin/venlafaksin, ek bupropion ve lumateperon ikinci basamaktır.',
      en: 'In Bipolar I depression, prioritize quetiapine, lurasidone, cariprazine, or lithium (never antidepressant monotherapy). In Bipolar II depression, CANMAT/ISBD 2023 (PMC11058959) designates quetiapine as sole first-line, with lithium, lamotrigine, ECT, selected non-mixed sertraline/venlafaxine, adjunctive bupropion, and lumateperone as second-line.'
    },
    tags: ['STEP-BD', 'Bipolar Depression', 'Antidepressants', 'Mood Stabilizers']
  },
  {
    id: 'mta-adhd-1999',
    category: 'landmark_archive',
    publicationType: { tr: 'Dönüm Noktası Pediatrik RKÇ (NIMH)', en: 'Landmark Pediatric Multimodal RCT (NIMH)' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (temel kılavuz kanıtı): Okul çağı DEHB’de yapılandırılmış ilaç yönetiminin çekirdek semptomlarda tek başına davranışsal terapiden üstün olduğunu; kombinasyonun ise ikincil işlevsellik/karşıt gelme ve düşük ilaç dozunda avantaj sağladığını göstermiştir.',
      en: 'Yes (foundational trial): Showed carefully titrated stimulant medication management outperformed behavioral therapy alone for core ADHD symptoms, with combined care aiding comorbid symptoms and functional outcomes.'
    },
    year: 1999,
    journalOrAuthority: 'Archives of General Psychiatry (JAMA Psychiatry) / NIMH',
    citation: 'The MTA Cooperative Group. A 14-month randomized clinical trial of treatment strategies for attention-deficit/hyperactivity disorder. Arch Gen Psychiatry. 1999;56(12):1073-1086.',
    pmid: '10591283',
    doi: '10.1001/archpsyc.56.12.1073',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/10591283/',
    title: {
      tr: 'MTA: Çocukluk Çağı DEHB’de Çok Modlu Tedavi Stratejileri (14 Aylık RKÇ)',
      en: 'MTA: Multimodal Treatment Study of Children With ADHD (14-Month NIMH RCT)'
    },
    studyDesign: {
      tr: '14 aylık, 4 kollu (algoritmik ilaç yönetimi, yoğun davranışsal terapi, kombine tedavi ve toplum bakımı) çok merkezli RKÇ.',
      en: '14-month, 4-arm multicenter RCT (medication management, intensive behavioral therapy, combined treatment, and routine community care).'
    },
    sampleSize: {
      tr: 'N = 579 7–9,9 yaş arası Kombine tip DEHB tanılı çocuk.',
      en: 'N = 579 children aged 7–9.9 years with Combined-type ADHD.'
    },
    primaryOutcomes: {
      tr: '14. ayda DEHB çekirdek belirtilerinde ilaç yönetimi ve kombine tedavi kolları, tek başına davranışsal terapi ve toplum bakımına göre anlamlı üstünlük sağlamıştır. Kombine tedavi özellikle anksiyete/karşıt gelme eşlik ettiğinde ve ebeveyn-çocuk ilişkisinde ek yarar göstermiştir.',
      en: 'At 14 months, algorithmic medication and combined arms outperformed behavioral therapy alone and community care on core ADHD symptoms; combined care benefited comorbid anxiety/ODD and academic/social domains.'
    },
    limitations: {
      tr: '14 ay sonrasında katılımcılar serbest toplum bakımına geçtiğinde gruplar arası uzun dönem (3–16 yıl) farklar büyük ölçüde silinmiştir; bu durum aktif bakım ve doz izleminin sürekliliği ihtiyacını gösterir.',
      en: 'Naturalistic follow-ups (3–16 years) showed attenuation of randomized group differences once intensive trial oversight ended, emphasizing ongoing follow-up and adherence.'
    },
    conflictOfInterestNote: {
      tr: 'NIMH ve ABD Eğitim Bakanlığı tarafından desteklenmiştir.',
      en: 'Funded by NIMH and the US Department of Education.'
    },
    regulatoryApproval: {
      tr: 'AAP, NICE ve AACAP çocuk-ergen DEHB kılavuzlarının temel klinik dayanağıdır.',
      en: 'Foundational trial for AAP, AACAP, and NICE pediatric ADHD clinical guidelines.'
    },
    clinicalImplications: {
      tr: 'İlaç tedavisinin etkinliği yalnızca moleküle değil, sistematik titrasyon ve okul/aile geri bildirimli izleme bağlıdır; davranışsal müdahaleler ise ebeveynlik ve eşlik eden belirtiler için vazgeçilmezdir.',
      en: 'Highlights that careful dose titration with teacher/parent feedback drives medication efficacy, while behavioral therapy remains essential for oppositional/anxiety comorbidity and parenting skills.'
    },
    tags: ['MTA', 'ADHD', 'Pediatric', 'Methylphenidate']
  },
  {
    id: 'tads-march-2004',
    category: 'landmark_archive',
    publicationType: { tr: 'Dönüm Noktası Ergen Depresyon RKÇ', en: 'Landmark Adolescent Depression RCT' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (temel kılavuz kanıtı): Orta-şiddetli ergen depresyonunda fluoksetin + BDT kombinasyonunun en yüksek yanıt oranını (%71) verdiğini ve BDT eklenmesinin intihar düşüncesi riskini azalttığını göstermiştir.',
      en: 'Yes (foundational trial): Showed fluoxetine + CBT yielded the highest acute response (71%) in moderate-to-severe adolescent MDD, with CBT buffering against treatment-emergent suicidal ideation.'
    },
    year: 2004,
    journalOrAuthority: 'JAMA / NIMH',
    citation: 'March J, Silva S, Petrycki S, et al; Treatment for Adolescents With Depression Study (TADS) Team. Fluoxetine, cognitive-behavioral therapy, and their combination for adolescents with depression: Treatment for Adolescents With Depression Study (TADS) randomized controlled trial. JAMA. 2004;292(7):807-820.',
    pmid: '15317800',
    doi: '10.1001/jama.292.7.807',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/15317800/',
    title: {
      tr: 'TADS: Ergen Depresyonunda Fluoksetin, BDT ve Kombinasyon Tedavisi',
      en: 'TADS: Fluoxetine, Cognitive-Behavioral Therapy, and Combination for Adolescent Depression'
    },
    studyDesign: {
      tr: '12 haftalık, 4 kollu (fluoksetin, BDT, fluoksetin + BDT, plasebo) çok merkezli NIMH RKÇ.',
      en: '12-week, 4-arm multicenter NIMH RCT (fluoxetine alone, CBT alone, fluoxetine + CBT, pill placebo).'
    },
    sampleSize: {
      tr: 'N = 439 12–17 yaş arası orta-şiddetli MDD tanılı ergen.',
      en: 'N = 439 adolescents aged 12–17 years with moderate-to-severe MDD.'
    },
    primaryOutcomes: {
      tr: '12. haftada CGI-I yanıt oranları: Fluoksetin + BDT %71,0, Fluoksetin tek başına %60,6, BDT tek başına %43,2 ve Plasebo %34,8. Kombinasyon kolunda intiharla ilişkili olaylar tek başına fluoksetine göre daha düşük izlenmiştir.',
      en: 'Week 12 CGI-I response rates: fluoxetine + CBT 71.0%, fluoxetine alone 60.6%, CBT alone 43.2%, and placebo 34.8%; combining CBT reduced suicidal-event risk compared with fluoxetine monotherapy.'
    },
    limitations: {
      tr: '12. haftada BDT ve kombinasyon kolları katılımcıya açık etiketliydi; ilaç + plasebo kollarında ise körleme uygulandı. Klinik olarak ağır aktif intihar planı olan olgular dışlanmıştır.',
      en: 'CBT and combined arms were unblinded while fluoxetine vs. placebo remained double-blind; adolescents with imminent acute suicidal intent were excluded.'
    },
    conflictOfInterestNote: {
      tr: 'NIMH kamu fonuyla finanse edilmiştir.',
      en: 'Funded by the U.S. National Institute of Mental Health (NIMH).'
    },
    regulatoryApproval: {
      tr: 'Fluoksetin, çocuk ve ergen MDD’de hem FDA hem EMA/TİTCK onaylı başlıca SSRI’dır; pediatrik SSRI intihar düşüncesi izlem uyarısıyla birlikte uygulanır.',
      en: 'Fluoxetine holds primary FDA/EMA pediatric MDD approval alongside standard monitoring for treatment-emergent suicidal ideation.'
    },
    clinicalImplications: {
      tr: 'Orta-şiddetli ergen depresyonunda yalnızca SSRI veya yalnızca BDT yerine ikisinin entegrasyonu en yüksek yarar-risk dengesini sağlar ve yakın ilk-hafta takibi zorunludur.',
      en: 'Integrating CBT with fluoxetine provides optimal symptom recovery and safety buffering in moderate-to-severe adolescent depression, paired with close early follow-up.'
    },
    tags: ['TADS', 'Adolescent Depression', 'Fluoxetine', 'CBT']
  },
  {
    id: 'pots-pediatric-ocd-2004',
    category: 'landmark_archive',
    publicationType: { tr: 'Dönüm Noktası Pediatrik OKB RKÇ', en: 'Landmark Pediatric OCD RCT' },
    verificationStatus: 'verified_peer_reviewed',
    changesPractice: true,
    changesPracticeSummary: {
      tr: 'Evet (temel kılavuz kanıtı): Çocuk ve ergen OKB’sinde BDT (ERP) + Sertralin kombinasyonunun en yüksek klinik remisyonu (%53,6) sağladığını; hafif-orta olgularda tek başına BDT’nin (%39,3) ilk tercih olabileceğini göstermiştir.',
      en: 'Yes (foundational trial): Proved CBT (ERP) + sertraline achieved the highest remission rate (53.6%) in pediatric OCD, while CBT alone (39.3%) outperformed sertraline alone (21.4%) as initial therapy.'
    },
    year: 2004,
    journalOrAuthority: 'JAMA / NIMH',
    citation: 'Pediatric OCD Treatment Study (POTS) Team. Cognitive-behavior therapy, sertraline, and their combination for children and adolescents with obsessive-compulsive disorder: the Pediatric OCD Treatment Study (POTS) randomized controlled trial. JAMA. 2004;292(16):1969-1976.',
    pmid: '15507582',
    doi: '10.1001/jama.292.16.1969',
    officialUrl: 'https://pubmed.ncbi.nlm.nih.gov/15507582/',
    title: {
      tr: 'POTS: Pediatrik OKB’de BDT (ERP), Sertralin ve Kombinasyon Tedavisi',
      en: 'POTS: CBT, Sertraline, and Their Combination in Pediatric OCD'
    },
    studyDesign: {
      tr: '12 haftalık, 4 kollu (BDT tek başına, sertralin tek başına, BDT + sertralin, plasebo) çok merkezli RKÇ.',
      en: '12-week, 4-arm multicenter RCT (CBT alone, sertraline alone, combined CBT + sertraline, pill placebo).'
    },
    sampleSize: {
      tr: 'N = 112 7–17 yaş arası OKB tanılı çocuk ve ergen.',
      en: 'N = 112 children and adolescents aged 7–17 years with primary OCD.'
    },
    primaryOutcomes: {
      tr: '12. haftada klinik remisyon (CY-BOCS ≤10): Kombinasyon %53,6, tek başına BDT %39,3, tek başına sertralin %21,4 ve plasebo %3,6. Tüm aktif tedaviler plaseboya anlamlı üstün bulunmuştur.',
      en: 'Clinical remission (CY-BOCS ≤10) at Week 12 was 53.6% for combined CBT+sertraline, 39.3% for CBT alone, 21.4% for sertraline alone, and 3.6% for placebo.'
    },
    limitations: {
      tr: 'Üç merkez arasında BDT’nin tek başına etkililiğinde merkez farklılıkları izlenmiştir; orta büyüklükte örneklem (n = 112) nedeniyle alt grup genellemesinde dikkat gerekir.',
      en: 'Site-level variation in CBT-alone effect size across the three academic clinics; modest sample size (n = 112).'
    },
    conflictOfInterestNote: {
      tr: 'NIMH destekli çok merkezli akademik çalışmadır.',
      en: 'Funded by the U.S. National Institute of Mental Health (NIMH).'
    },
    regulatoryApproval: {
      tr: 'Sertralin ≥6 yaş pediatrik OKB’de FDA onaylıdır; AACAP ve NICE kılavuzlarında ERP temelli BDT tüm pediatrik OKB basamaklarının merkezindedir.',
      en: 'Sertraline is FDA approved for pediatric OCD (≥6 years); AACAP and NICE anchor care on ERP-based CBT alone or combined with SSRIs.'
    },
    clinicalImplications: {
      tr: 'Çocuk-ergen OKB’sinde hafif-orta düzeyde BDT (ERP) ilk basamaktır; orta-şiddetli olgularda veya BDT yanıtı yetersizse sertralin + ERP kombinasyonu en yüksek remisyon oranını sunar.',
      en: 'Supports initiating ERP-based CBT first in mild-to-moderate pediatric OCD and prioritizing combined CBT + sertraline in moderate-to-severe presentations.'
    },
    tags: ['POTS', 'Pediatric OCD', 'ERP', 'Sertraline']
  }
];
