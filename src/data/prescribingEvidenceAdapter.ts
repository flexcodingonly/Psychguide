// src/data/prescribingEvidenceAdapter.ts
// Lightweight verified-evidence adapter uniting Phase 02A (Evidence Hub),
// Phase 02B (Prescribing Assistant), and Phase 02C (Drug Compare & Safety Filters).
// Strict scientific honesty: never infers dosing from metabolism alone, never interchanges
// CrCl and eGFR automatically, never invents CredibleMeds scores or regulatory dates.

import { AppLanguage, Medication } from '../types';
import { MEDICATIONS_DATA } from './medicationsData';
import { CLINICAL_GUIDELINES_DATA } from './guidelinesData';
import { RESEARCH_STUDIES_DATA } from './researchHubData';
import { ACADEMIC_REFERENCES_DATA } from './referencesData';
import { DRUG_INTERACTIONS_DATA } from './interactionsData';
import { ENGLISH_DRUG_CLASS, ENGLISH_GENERIC_MED_NAMES } from '../i18n/enContentMap';
import { CLINICAL_GUIDELINES_DATA_EN } from '../i18n/enGuidelinesData';
import { ACADEMIC_REFERENCES_DATA_EN } from '../i18n/enOfficialRegistryAndRefs';
import { normalizeSearchText } from '../utils/searchNormalization';
import {
  buildCandidateValidationTable04,
  type CandidateDisposition,
  type CandidateValidationRow,
  type CandidateValidationSummary04
} from './organCandidatesValidation04';

export type PrescribingOrganTab = 'renal' | 'hepatic' | 'cardiac';

export type SafetyFilterId =
  | 'all'
  | 'dose_adjustment'
  | 'enhanced_monitoring'
  | 'contraindicated_restricted'
  | 'organ_data_available';

export type OrganVerificationStatus =
  | 'organ_info_available'
  | 'source_listed'
  | 'primary_source_verified'
  | 'clinical_review_pending'
  | 'info_unavailable';

export interface SourceMetadata {
  title: string;
  sourceType: 'regulatory_label' | 'guideline' | 'monograph' | 'clinical_table' | 'peer_reviewed';
  jurisdiction?: string;
  date?: string;
  url?: string;
  limitation?: BilingualString;
}

export interface BilingualString {
  tr: string;
  en: string;
}

export const UNVERIFIED_ORGAN_NOTICE: BilingualString = {
  tr: 'Bu ilaç için ayrıntılı organ fonksiyonu verisi henüz doğrulanmamıştır.',
  en: 'Detailed organ-specific prescribing information has not yet been verified for this medication.'
};

export const NOT_VERIFIED_CELL_LABEL: BilingualString = {
  tr: 'Doğrulanmadı',
  en: 'Not verified'
};

export interface OrganVerificationMeta {
  dataAvailable: boolean;
  bibliographicMatched: boolean;
  primarySourceReviewed: boolean;
  clinicianSignoff: boolean;
  genericReferenceOnly: boolean;
}

export interface RenalOrganData {
  /** Legacy availability alias kept equal to hasOrganData; never indicates primary-source or clinician signoff. */
  hasVerifiedData: boolean;
  hasOrganData: boolean;
  verificationMeta: OrganVerificationMeta;
  renalElimination?: BilingualString;
  renalDoseConsiderations?: BilingualString;
  crclEgfrRequirements?: BilingualString;
  activeMetaboliteAccumulation?: BilingualString;
  dialysisConsiderations?: BilingualString;
  nephrotoxicity?: BilingualString;
  tdm?: BilingualString;
  labMonitoring?: BilingualString;
  relevantInteractions?: BilingualString;
  clinicalReferences?: string[];
  flags: {
    doseAdjustment: boolean;
    enhancedMonitoring: boolean;
    contraindicatedOrRestricted: boolean;
  };
}

export interface HepaticOrganData {
  /** Legacy availability alias kept equal to hasOrganData; never indicates primary-source or clinician signoff. */
  hasVerifiedData: boolean;
  hasOrganData: boolean;
  verificationMeta: OrganVerificationMeta;
  hepaticMetabolism?: BilingualString;
  cypPathways?: BilingualString;
  activeMetabolites?: BilingualString;
  childPughConsiderations?: BilingualString;
  hepaticDoseRestrictions?: BilingualString;
  hepatotoxicity?: BilingualString;
  encephalopathyAndSedation?: BilingualString;
  liverFunctionMonitoring?: BilingualString;
  contraindications?: BilingualString;
  clinicalReferences?: string[];
  flags: {
    doseAdjustment: boolean;
    enhancedMonitoring: boolean;
    contraindicatedOrRestricted: boolean;
  };
}

export interface CardiacOrganData {
  /** Legacy availability alias kept equal to hasOrganData; never indicates primary-source or clinician signoff. */
  hasVerifiedData: boolean;
  hasOrganData: boolean;
  verificationMeta: OrganVerificationMeta;
  qtcProlongation?: BilingualString;
  tdpRisk?: BilingualString;
  prQrsConductionEffects?: BilingualString;
  heartRateEffects?: BilingualString;
  bpAndOrthostaticEffects?: BilingualString;
  myocarditisCardiomyopathyWarnings?: BilingualString;
  cardiacInteractions?: BilingualString;
  ecgAndElectrolyteMonitoring?: BilingualString;
  clinicalReferences?: string[];
  flags: {
    doseAdjustment: boolean;
    enhancedMonitoring: boolean;
    contraindicatedOrRestricted: boolean;
  };
}

export interface VerifiedMedicationOrganProfile {
  renal?: Omit<RenalOrganData, 'hasVerifiedData' | 'hasOrganData' | 'verificationMeta'>;
  hepatic?: Omit<HepaticOrganData, 'hasVerifiedData' | 'hasOrganData' | 'verificationMeta'>;
  cardiac?: Omit<CardiacOrganData, 'hasVerifiedData' | 'hasOrganData' | 'verificationMeta'>;
}

const b = (tr: string, en: string): BilingualString => ({ tr, en });

// Curated strictly from verified repository sources:
// RENAL_HEPATIC_DATA, QTC_RISK_DATA, LITHIUM_LEVEL_PROTOCOL, CLOZAPINE_ANC_PROTOCOL,
// CYP_MATRIX_DATA, DRUG_INTERACTIONS_DATA, MEDICATIONS_DATA, and RESEARCH_STUDIES_DATA.
const VERIFIED_ORGAN_PROFILES: Record<string, VerifiedMedicationOrganProfile> = {
  lithium: {
    renal: {
      renalElimination: b(
        'Böbrekten glomerüler filtrasyonla değişmeden atılır; proksimal tübülde sodyum ile yarışmalı olarak geri emilir.',
        'Excreted unchanged primarily via renal glomerular filtration with competitive proximal tubular reabsorption alongside sodium.'
      ),
      renalDoseConsiderations: b(
        'Azalmış Cockcroft-Gault CrCl (mL/dk) veya mutlak/de-endekslenmiş eGFR durumunda belirgin birikim gelişir. Hafif-orta renal bozulmada düşük başlangıç dozu ve sık 12 saatlik vadi (trough) düzeyi izlemi gerekir.',
        'Marked accumulation occurs in reduced renal clearance (Cockcroft-Gault CrCl mL/min or de-indexed eGFR). Mild-to-moderate renal impairment requires lower starting doses and frequent 12-hour trough TDM.'
      ),
      crclEgfrRequirements: b(
        'Başlangıçta ve düzenli aralıklarla serum kreatinin ve eGFR (mL/dk/1.73 m²) izlenir; uç vücut kitlelerinde ilaç klirensi için mutlak eGFR veya CrCl (mL/dk) birimleri birbirinin yerine otomatik konmaz. Ağır/son dönem böbrek yetmezliğinde genellikle kontrendikedir (yalnızca nefrolog ortak diyaliz protokolüyle değerlendirilir).',
        'Baseline and serial serum creatinine and eGFR (mL/min/1.73 m²) required; do not interchange indexed eGFR with Cockcroft-Gault CrCl (mL/min) in extreme body sizes. Generally contraindicated in severe or end-stage renal disease unless managed with specialist nephrology dialysis protocol.'
      ),
      activeMetaboliteAccumulation: b(
        'Metabolize edilmez; ana iyon doğrudan böbrek fonksiyonuna bağımlıdır.',
        'Not metabolized; parent ion clearance depends directly on renal function.'
      ),
      dialysisConsiderations: b(
        'EXTRIP 2015 kriterleri: Serum lityum >4.0 mEq/L + böbrek bozukluğu veya düzeyden bağımsız bilinç bozukluğu/nöbet/yaşamı tehdit eden aritmi varsa acil hemodiyaliz kesin önerilir. Diyaliz sonrası doku geri dönüşü (rebound) için seri düzey izlenir.',
        'EXTRIP 2015 criteria: Urgent hemodialysis strongly recommended if serum lithium >4.0 mEq/L with renal impairment, or any level with altered mental status, seizures, or life-threatening dysrhythmias; monitor serial levels for post-dialysis rebound.'
      ),
      nephrotoxicity: b(
        'Uzun dönemde nefrojenik diabetes insipidus (poliüri/polidipsi) ve kronik interstisyel nefropati / eGFR düşüşü gelişebilir.',
        'Long-term therapy may cause nephrogenic diabetes insipidus (polyuria/polydipsia) and chronic tubulointerstitial nephropathy with declining eGFR.'
      ),
      tdm: b(
        'Son dozdan tam 12 saat sonra trough düzeyi (kararlı durum ~5 gün sonra): İdame hedefi genellikle 0.6–0.8 mEq/L (yaşlıda 0.4–0.8 mEq/L); akut mani 0.8–1.2 mEq/L; ≥1.2–1.5 mEq/L uyarı eşiği.',
        '12-hour post-dose trough at steady state (~5 days): maintenance typically 0.6–0.8 mEq/L (0.4–0.8 mEq/L in older adults); acute mania 0.8–1.2 mEq/L; ≥1.2–1.5 mEq/L warning threshold.'
      ),
      labMonitoring: b(
        'eGFR/kreatinin, elektrolitler (Na+, K+), kalsiyum/PTH, TSH ve 12 saatlik serum lityum düzeyi; dehidratasyon/ateş/kusma dönemlerinde acil kontrol.',
        'eGFR/creatinine, electrolytes (Na+, K+), calcium/PTH, TSH, and 12-hour serum lithium; urgent check during dehydration, fever, or vomiting.'
      ),
      relevantInteractions: b(
        'NSAİİ’ler, tiyazid/loop diüretikleri ve ACE inhibitörleri/ARB’ler renal lityum klirensini azaltarak toksisite riskini yükseltir; SGLT2 inhibitörleri de volüm durumu üzerinden düzeyi etkileyebilir.',
        'NSAIDs, thiazide/loop diuretics, and ACE inhibitors/ARBs reduce renal lithium clearance and elevate toxicity risk; check hydration closely.'
      ),
      clinicalReferences: [
        'FDA DailyMed: Lithium Carbonate',
        'EXTRIP Workgroup Hemodialysis Guidelines for Lithium (2015)',
        'Maudsley Prescribing Guidelines in Psychiatry'
      ],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde metabolize edilmez; hepatik enzimatik dönüşümü yoktur.',
        'Not metabolized by the liver; undergoes no hepatic enzymatic biotransformation.'
      ),
      cypPathways: b(
        'CYP450 enzimleri tarafından metabolize edilmez ve CYP indüksiyonu/inhibisyonu yapmaz.',
        'Not a CYP450 substrate, inhibitor, or inducer.'
      ),
      hepaticDoseRestrictions: b(
        'Doğrudan hepatik yetmezliğe bağlı doz kısıtlaması gerekmez; ancak sirozda asit, hiponatremi, diüretik kullanımı ve hepatorenal fonksiyon değişimleri nedeniyle dolaylı toksisite riski dikkatle izlenmelidir.',
        'No direct hepatic dose adjustment required; however, cirrhosis-related ascites, hyponatremia, diuretics, or hepatorenal changes require close electrolyte and TDM vigilance.'
      ),
      clinicalReferences: ['RENAL_HEPATIC_DATA (TRPsikiyatri)', 'FDA DailyMed: Lithium'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    cardiac: {
      prQrsConductionEffects: b(
        'Özellikle sinüs düğümü disfonksiyonu veya toksik düzeylerde T dalga düzleşmesi/inversiyonu, bradikardi ve nadiren sinoatriyal blok ya da Brugada paterni maskelenmesi bildirilmiştir.',
        'May cause benign T-wave flattening/inversion, sinus node dysfunction, bradycardia, or rarely SA block and Brugada pattern unmasking, especially at elevated levels.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Bilinen kalp hastalığı, ileri yaş veya toksisite şüphesinde bazal ve takip EKG ile serum elektrolit kontrolü önerilir.',
        'Baseline and follow-up ECG plus serum electrolytes recommended in older adults, cardiac disease, or suspected toxicity.'
      ),
      clinicalReferences: ['FDA DailyMed: Lithium Carbonate', 'Maudsley Prescribing Guidelines'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  valproate: {
    renal: {
      renalElimination: b(
        'Böbrekten ağırlıklı glukuronid konjugatları ve metabolitler halinde atılır (<%3 değişmeden).',
        'Excreted in urine mainly as glucuronide conjugates and metabolites (<3% unchanged parent drug).'
      ),
      renalDoseConsiderations: b(
        'Genellikle renal doz azaltımı gerekmez; ancak ağır böbrek yetmezliği veya hipoalbüminemide proteine bağlanma azaldığından total serum düzeyi normalken serbest (unbound) valproat düzeyi yükselerek toksisite oluşturabilir.',
        'Standard total dose reduction is usually not required, but reduced protein binding in severe renal impairment or hypoalbuminemia increases free valproate fraction; total levels may underestimate toxicity.'
      ),
      tdm: b(
        'Total serum valproat tipik referans aralığı 50–125 mcg/mL (hipoalbüminemi/renal yetmezlikte serbest düzey düşünülmelidir).',
        'Typical total serum valproate range 50–125 mcg/mL; consider unbound level in hypoalbuminemia or renal dysfunction.'
      ),
      clinicalReferences: ['RENAL_HEPATIC_DATA (TRPsikiyatri)', 'FDA DailyMed: Depakote'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    hepatic: {
      hepaticMetabolism: b(
        'Ağırlıklı olarak hepatik glukuronidasyon (UGT) ve mitokondriyal beta-oksidasyon ile metabolize edilir; CYP2C9/2C19 katkısı minördür.',
        'Extensively metabolized in the liver via UGT glucuronidation and mitochondrial beta-oxidation; minor CYP2C9/2C19 contribution.'
      ),
      cypPathways: b(
        'UGT1A4 ve epoksit hidrolaz inhibisyonu nedeniyle lamotrijin ve karbamazepin-epoksit klirensini belirgin azaltır.',
        'Inhibits UGT1A4 and epoxide hydrolase, markedly increasing lamotrigine and carbamazepine-epoxide exposure.'
      ),
      hepaticDoseRestrictions: b(
        'Akut veya kronik aktif karaciğer hastalığında ya da belirgin hepatik yetmezlikte KESİNLİKLE KONTRENDİKEDİR.',
        'CONTRAINDICATED in active acute or chronic liver disease or significant hepatic dysfunction.'
      ),
      hepatotoxicity: b(
        'FDA Kutu Uyarısı: Özellikle tedavinin ilk 6 ayında ölümcül olabilen hepatotoksisite riski taşır; POLG mitokondriyal hastalığı veya üre döngüsü bozukluğu kontrendikedir.',
        'FDA Boxed Warning: Potentially fatal hepatotoxicity (highest risk in first 6 months); contraindicated in known POLG mitochondrial disorders and urea cycle disorders.'
      ),
      encephalopathyAndSedation: b(
        'Karaciğer enzimleri normalken dahi hiperamonyemik ensefalopati (uyuklama, konfüzyon, letarji, kusma) gelişebilir; klozapin veya topiramat ile risk artabilir.',
        'Hyperammonemic encephalopathy (sedation, confusion, lethargy, vomiting) can develop even with normal transaminases; evaluate serum ammonia if alertness declines.'
      ),
      liverFunctionMonitoring: b(
        'Başlangıçta ve takipte KCFT (AST/ALT, bilirubin), tam kan sayımı (trombosit) ve klinik uyuklama/konfüzyon varsa serum amonyak düzeyi kontrol edilir.',
        'Baseline and periodic LFTs (AST/ALT, bilirubin) and CBC/platelets; check serum ammonia promptly if unexplained sedation or confusion occurs.'
      ),
      contraindications: b(
        'Karaciğer yetmezliği/aktif karaciğer hastalığı, üre döngüsü bozuklukları, POLG mutasyonları ve gebelikte migren profilaksisi (ayrıca EMA/TİTCK/MHRA gebelik önleme programı kısıtlamaları geçerlidir).',
        'Significant hepatic impairment, urea cycle disorders, POLG mutations, and pregnancy prevention program restrictions (EMA/MHRA/TİTCK/FDA).'
      ),
      clinicalReferences: [
        'FDA DailyMed: Depakote Boxed Warning',
        'EMA / TİTCK / MHRA Valproate Pregnancy Prevention & Hepatotoxicity Guidance',
        'Maudsley Prescribing Guidelines'
      ],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  paliperidone: {
    renal: {
      renalElimination: b(
        'Yaklaşık %59 oranında böbrekten değişmeden atılır; risperidona kıyasla renal klirense çok daha bağımlıdır.',
        'Approximately 59% excreted unchanged in urine; substantially more dependent on renal clearance than risperidone.'
      ),
      renalDoseConsiderations: b(
        'Oral: CrCl 50–80 mL/dk maks 6 mg/gün; CrCl 10–50 mL/dk maks 3 mg/gün; CrCl <10 mL/dk’da önerilmez. Aylık ve daha uzun aralıklı depo (LAI) enjeksiyon formları farklı renal kısıtlamalara sahiptir (örn. PP1M CrCl <50 mL/dk’da önerilmez); oral doz kuralları doğrudan uzun etkili formlara uygulanmaz.',
        'Oral: CrCl 50–80 mL/min max 6 mg/day; CrCl 10–50 mL/min max 3 mg/day; avoid if CrCl <10 mL/min. Oral, monthly injectable, and longer-interval injectable formulations carry distinct renal restrictions; never apply oral dosing rules directly to long-acting formulations.'
      ),
      crclEgfrRequirements: b(
        'Doz belirlemesi resmi ürün bilgisinde doğrudan Cockcroft-Gault CrCl eşiklerine (50–80 ve 10–50 mL/dk) göre tanımlanmıştır.',
        'Dosing thresholds in prescribing information are explicitly defined by Cockcroft-Gault CrCl tiers (50–80 and 10–50 mL/min).'
      ),
      labMonitoring: b(
        'Başlangıç ve periyodik serum kreatinin/CrCl, metabolik panel ve semptomatikte prolaktin.',
        'Baseline and periodic serum creatinine/CrCl, metabolic panel, and prolactin if symptomatic.'
      ),
      clinicalReferences: ['FDA DailyMed: Invega / Invega Sustenna', 'RENAL_HEPATIC_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde minimal metabolize olur (risperidonun aktif 9-hidroksi metabolitidir).',
        'Undergoes minimal hepatic metabolism (active 9-hydroxyrisperidone metabolite).'
      ),
      cypPathways: b(
        'CYP450 enzimleri üzerinden belirgin metabolizması yoktur; sınırlı hepatik dealkilasyon/hidroksilasyon dışında başlıca renal atılır.',
        'Minimal CYP450 involvement; eliminated predominantly unchanged by the kidneys.'
      ),
      hepaticDoseRestrictions: b(
        'Hafif-orta hepatik yetmezlikte (Child-Pugh A–B) doz ayarı gerekmez; ağır hepatik yetmezlikte veri sınırlıdır.',
        'No dose adjustment needed in mild-to-moderate hepatic impairment; limited data in severe hepatic impairment.'
      ),
      clinicalReferences: ['FDA DailyMed: Invega', 'RENAL_HEPATIC_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: false, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    },
    cardiac: {
      qtcProlongation: b(
        'Hafif-orta QTc uzaması potansiyeli taşır; bilinen QTc uzaması veya QTc uzatan diğer ilaçlarla birlikte kullanımından kaçınılmalıdır.',
        'Causes modest QTc prolongation; avoid combining with other QTc-prolonging drugs or in congenital/known QT prolongation.'
      ),
      bpAndOrthostaticEffects: b(
        'Alfa-1 adrenerjik blokaja bağlı ortostatik hipotansiyon ve senkop riski (özellikle titrasyon başlangıcında).',
        'Orthostatic hypotension and syncope risk via alpha-1 blockade, particularly during initial titration.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Kardiyak risk öyküsü veya eşzamanlı QTc uzatan ajan varlığında bazal EKG ve elektrolit değerlendirmesi önerilir.',
        'Baseline ECG and electrolytes advised when cardiac risk factors or co-prescribed QTc-prolonging medications are present.'
      ),
      clinicalReferences: ['FDA DailyMed: Invega', 'Maudsley Prescribing Guidelines'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  duloxetine: {
    renal: {
      renalElimination: b(
        'Metabolitleri başlıca böbrek yoluyla (%70 civarı idrarla) atılır.',
        'Metabolites are eliminated primarily via urine (~70%).'
      ),
      renalDoseConsiderations: b(
        'Ağır böbrek yetmezliğinde (CrCl <30 mL/dk) veya son dönem böbrek hastalığında KULLANILMAMALIDIR.',
        'Avoid use in severe renal impairment (CrCl <30 mL/min) or end-stage renal disease.'
      ),
      crclEgfrRequirements: b(
        'Başlangıç öncesi CrCl değerlendirmesi gerekir; CrCl <30 mL/dk eşiğinde kullanım önerilmez.',
        'Assess baseline renal function; avoid below Cockcroft-Gault CrCl <30 mL/min.'
      ),
      clinicalReferences: ['FDA DailyMed: Cymbalta', 'RENAL_HEPATIC_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde CYP1A2 ve CYP2D6 aracılığıyla yoğun biçimde metabolize edilir.',
        'Extensively metabolized in the liver via CYP1A2 and CYP2D6.'
      ),
      cypPathways: b(
        'CYP1A2 ve CYP2D6 substratı; orta düzey CYP2D6 inhibitörü. Güçlü CYP1A2 inhibitörleri (örn. fluvoksamin, siprofloksasin) duloksetin maruziyetini belirgin artırır.',
        'CYP1A2 and CYP2D6 substrate; moderate CYP2D6 inhibitor. Avoid co-administration with strong CYP1A2 inhibitors (e.g., fluvoxamine, ciprofloxacin).'
      ),
      hepaticDoseRestrictions: b(
        'Herhangi bir derecedeki kronik karaciğer hastalığı veya hepatik yetmezlikte KULLANILMAMALI / KONTRENDİKEDİR. Renal ve hepatik kısıtlamalar ilgili bölgesel ürün bilgisine (FDA, EMA SmPC, TİTCK KÜB) göre kontrol edilmeli; FDA kısıtlamaları EMA veya TİTCK kurallarıyla birebir özdeş varsayılmamalıdır.',
        'Avoid / contraindicated in chronic liver disease or hepatic insufficiency due to markedly increased exposure and hepatotoxicity risk. Renal and hepatic restrictions must follow the applicable regional product label (FDA, EMA SmPC, TİTCK); do not generalize FDA restrictions as identical to EMA or TİTCK.'
      ),
      hepatotoxicity: b(
        'Ağır karaciğer hasarı (transaminaz yüksekliği, kolestatik/mikst hepatit) bildirilmiştir; özellikle yoğun alkol tüketimi olanlarda risk artar.',
        'Cases of severe liver injury (elevated transaminases, cholestatic/mixed hepatitis) reported; heightened caution or avoidance in heavy alcohol use.'
      ),
      liverFunctionMonitoring: b(
        'Sarılık, sağ üst kadran ağrısı veya açıklanamayan karaciğer bulgusunda KCFT kontrolü yapılır ve klinik olarak anlamlı karaciğer hasarında kesilir.',
        'Check LFTs if jaundice, abdominal pain, or pruritus emerges; discontinue immediately if clinically significant liver injury develops.'
      ),
      contraindications: b(
        'Kronik karaciğer hastalığı / hepatik yetmezlik, CrCl <30 mL/dk, kontrolsüz dar açılı glokom ve MAOI/fluvoksamin ile eşzamanlı kullanım.',
        'Chronic liver disease / hepatic impairment, CrCl <30 mL/min, uncontrolled narrow-angle glaucoma, and concurrent MAOIs or potent CYP1A2 inhibitors.'
      ),
      clinicalReferences: ['FDA DailyMed: Cymbalta', 'CYP_MATRIX_DATA & RENAL_HEPATIC_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    cardiac: {
      heartRateEffects: b(
        'Noradrenerjik etkiye bağlı kalp hızında hafif artış görülebilir.',
        'Modest heart rate elevation may occur secondary to noradrenergic reuptake inhibition.'
      ),
      bpAndOrthostaticEffects: b(
        'Kan basıncında yükselme (sistolik/diyastolik artış) ve nadir ortostatik hipotansiyon/senkop yapabilir.',
        'May elevate blood pressure and occasionally cause orthostatic hypotension or syncope.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Başlangıçta ve periyodik kan basıncı ile nabız ölçümü önerilir.',
        'Measure blood pressure and heart rate prior to initiation and periodically during treatment.'
      ),
      clinicalReferences: ['FDA DailyMed: Cymbalta', 'TRPsikiyatri Monograph'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  gabapentin: {
    renal: {
      renalElimination: b(
        'Karaciğerde metabolize edilmez; %100 oranında böbrekten değişmeden glomerüler filtrasyonla atılır.',
        'Not metabolized; 100% excreted unchanged by the kidneys.'
      ),
      renalDoseConsiderations: b(
        'CrCl <60 mL/dk durumunda KÜB/FDA renal doz tablosuna göre kademeli doz azaltımı ve aralık uzatımı şarttır.',
        'Mandatory stepwise dose reduction and interval adjustment per label tables when CrCl <60 mL/min.'
      ),
      crclEgfrRequirements: b(
        'Cockcroft-Gault CrCl hesaplaması doz basamaklarının temelidir; böbrek fonksiyonu azaldıkça miyoklonus ve somnolans riski artar.',
        'Dosing tiers are indexed to Cockcroft-Gault CrCl; accumulation raises risk of myoclonus and excessive sedation.'
      ),
      dialysisConsiderations: b(
        'Hemodiyaliz hastalarında düşük idame dozuna ek olarak her diyaliz seansı sonrası ek doz (supplemental post-dialysis dose) gerekir.',
        'In hemodialysis patients, administer reduced maintenance dosing plus a supplemental dose following each dialysis session per label.'
      ),
      labMonitoring: b(
        'Başlangıç ve periyodik serum kreatinin/CrCl; yaşlı veya opioid/BZD kullananlarda solunum depresyonu ve miyoklonus izlemi.',
        'Baseline and periodic creatinine/CrCl; monitor sedation, myoclonus, and respiratory depression especially with opioids or benzodiazepines.'
      ),
      clinicalReferences: ['FDA DailyMed: Neurontin', 'RENAL_HEPATIC_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde metabolize edilmez; hepatik yetmezlikte farmakokinetik doz ayarı gerekmez.',
        'No hepatic metabolism; pharmacokinetic dose adjustment is not required in hepatic impairment.'
      ),
      encephalopathyAndSedation: b(
        'Metabolize olmasa da sirozlu hastalarda santral sinir sistemi sedasyonu ve baş dönmesi açısından düşük dozla başlanıp klinik yanıt izlenmelidir.',
        'Although not hepatically metabolized, monitor closely for CNS sedation and dizziness in cirrhotic patients.'
      ),
      clinicalReferences: ['FDA DailyMed: Neurontin', 'RENAL_HEPATIC_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: false, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    }
  },

  pregabalin: {
    renal: {
      renalElimination: b(
        'Karaciğerde ihmal edilebilir metabolizma (~%90–98 böbrekten değişmeden atılır).',
        'Negligible hepatic metabolism (~90–98% excreted unchanged by the kidneys).'
      ),
      renalDoseConsiderations: b(
        'CrCl <60 mL/dk altında resmi KÜB/FDA renal tablolarına göre total günlük doz yarıdan fazla düşürülerek kademeli azaltılır (CrCl 30–60, 15–30 ve <15 mL/dk basamakları).',
        'Reduce total daily dose progressively per official label when CrCl <60 mL/min (tiered across CrCl 30–60, 15–30, and <15 mL/min).'
      ),
      crclEgfrRequirements: b(
        'Doz uyarlaması doğrudan Cockcroft-Gault CrCl (mL/dk) değerine dayanır; vücut yüzey alanına endeksli eGFR (mL/dk/1.73 m²) ile otomatik olarak değiştirilmez — özellikle düşük kas kütleli veya yaşlı hastalarda CrCl hesaplanmalıdır.',
        'Renal dosing relies strictly on Cockcroft-Gault CrCl (mL/min), NOT indexed eGFR (mL/min/1.73 m²); calculate Cockcroft-Gault CrCl explicitly in older adults or reduced muscle mass before titrating.'
      ),
      dialysisConsiderations: b(
        'Hemodiyaliz hastalarında günlük düşürülmüş idame dozuna ek olarak her 4 saatlik hemodiyaliz seansının ardından ek doz uygulanır.',
        'For hemodialysis patients, give reduced daily dose plus a supplemental dose immediately after each 4-hour hemodialysis treatment.'
      ),
      labMonitoring: b(
        'CrCl/kreatinin, solunum depresyonu riski (özellikle opioid/BZD ile eşzamanlı), periferik ödem ve miyoklonus.',
        'CrCl/creatinine, respiratory depression screening (especially with concurrent opioids/CNS depressants), peripheral edema, and myoclonus.'
      ),
      clinicalReferences: ['FDA DailyMed: Lyrica', 'RENAL_HEPATIC_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde anlamlı metabolizmaya uğramaz (%98’e yakını renal yolla değişmeden atılır).',
        'Does not undergo significant hepatic metabolism; hepatically safe pharmacokinetics.'
      ),
      cypPathways: b(
        'CYP450 enzimlerini inhibe veya indüklemez.',
        'Does not inhibit or induce CYP450 enzymes.'
      ),
      hepaticDoseRestrictions: b(
        'Karaciğer yetmezliğinde doz ayarı gerekmez (ancak sedasyon ve hepatik ensefalopatiyle karışabilecek uyuklama açısından klinik gözetim önerilir).',
        'No dose adjustment required in hepatic impairment; monitor clinically for additive sedation.'
      ),
      clinicalReferences: ['FDA DailyMed: Lyrica', 'RENAL_HEPATIC_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: false, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    }
  },

  lorazepam: {
    renal: {
      renalElimination: b(
        'İnaktif lorazepam-glukuronid metaboliti böbrek yoluyla atılır; ağır böbrek yetmezliğinde inaktif metabolitin eliminasyonu uzayabilir.',
        'Inactive lorazepam-glucuronide metabolite is renally excreted; elimination of inactive glucuronide may be prolonged in severe renal impairment.'
      ),
      renalDoseConsiderations: b(
        'Düşük-orta başlangıç dozu ve sedasyon/düşme izlemi önerilir; kronik veya ağır böbrek yetmezliğinde dikkatli titre edilir.',
        'Use low-to-moderate starting doses and monitor for sedation; titrate cautiously in severe renal impairment.'
      ),
      clinicalReferences: ['RENAL_HEPATIC_DATA (TRPsikiyatri)', 'FDA DailyMed: Ativan'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    hepatic: {
      hepaticMetabolism: b(
        'CYP450 oksidasyonu yerine doğrudan hepatik UGT glukuronidasyonu ile inaktif metabolitine dönüşür ("LOT" grubu).',
        'Conjugated directly via hepatic UGT glucuronidation to an inactive metabolite rather than CYP450 oxidation ("LOT" group).'
      ),
      cypPathways: b(
        'Belirgin CYP450 substratı değildir; oksidatif CYP bağımlı benzodiazepinlere göre sirozda birikim riski daha düşüktür.',
        'Bypasses Phase I CYP450 oxidation, avoiding the marked clearance reduction seen with diazepam/chlordiazepoxide in cirrhosis.'
      ),
      activeMetabolites: b(
        'Aktif farmakolojik metaboliti yoktur.',
        'No active metabolites.'
      ),
      hepaticDoseRestrictions: b(
        'Glukuronidasyon ağırlıklı metabolizması evrensel hepatik güvenlik anlamına gelmez; ancak oksidatif benzodiazepinlere göre birikim riski daha düşüktür. Ağır hepatik yetmezlikte yarı ömür iki katına çıkabileceğinden düşük dozla başlanır.',
        'Predominant glucuronidation does not establish universal safety in hepatic impairment, though accumulation risk is lower than with oxidative benzodiazepines. Initiate at lower doses as half-life may still double in severe cirrhosis.'
      ),
      encephalopathyAndSedation: b(
        'Tüm benzodiazepinler gibi dekompanse sirozda hepatik ensefalopatiyi presipite edebilir; derin sedasyon, asteriksis ve solunum hızı izlenmelidir.',
        'Like all benzodiazepines, may precipitate hepatic encephalopathy in decompensated cirrhosis; monitor mental status and respiration closely.'
      ),
      clinicalReferences: ['Maudsley Prescribing Guidelines', 'RENAL_HEPATIC_DATA (TRPsikiyatri)', 'FDA DailyMed: Ativan'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  oxazepam: {
    renal: {
      renalElimination: b(
        'İnaktif glukuronid konjugatları böbreklerle atılır; ağır böbrek yetmezliğinde yarı ömür uzayabilir.',
        'Excreted renally as inactive glucuronide conjugates; elimination may prolong in severe renal disease.'
      ),
      renalDoseConsiderations: b(
        'Düşük-orta başlangıç dozu ve sedasyon takibi ile dikkatli kullanılır.',
        'Start with low doses and monitor closely for prolonged sedation in renal impairment.'
      ),
      clinicalReferences: ['RENAL_HEPATIC_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    hepatic: {
      hepaticMetabolism: b(
        'Direkt hepatik glukuronidasyon ("LOT" grubu) ile inaktif metabolitlere dönüşür; aktif metaboliti yoktur.',
        'Metabolized via direct hepatic glucuronidation ("LOT" group) with no active metabolites.'
      ),
      hepaticDoseRestrictions: b(
        'Karaciğer hastalığında diazepam/klordiazepoksit gibi uzun etkili oksidatif benzodiazepinlere kıyasla tercih edilir; buna karşın ağır karaciğer yetmezliğinde düşük doz ve ensefalopati izlemi gerekir.',
        'Preferred over oxidative benzodiazepines in liver disease; still requires cautious low-dose initiation in severe hepatic impairment.'
      ),
      encephalopathyAndSedation: b(
        'Sirozda hepatik ensefalopati tetiklenmesi ve solunum depresyonu açısından izlem şarttır.',
        'Monitor for sedation and hepatic encephalopathy precipitation in advanced cirrhosis.'
      ),
      clinicalReferences: ['RENAL_HEPATIC_DATA (TRPsikiyatri)', 'Maudsley Prescribing Guidelines'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  clozapine: {
    renal: {
      renalElimination: b(
        'Karaciğerde yoğun metabolizma sonrası metabolitlerin ~%50’si idrarla, ~%30’u feçesle atılır (<%1 değişmeden).',
        'Extensively metabolized in liver; ~50% excreted in urine and ~30% in feces as metabolites (<1% unchanged).'
      ),
      renalDoseConsiderations: b(
        'Ağır böbrek yetmezliğinde resmi ürün bilgisine göre KONTRENDİKEDİR; hafif-orta bozulmada düşük dozla başlanıp sedasyon/ortostaz/TDM izlenir.',
        'Contraindicated in severe renal impairment per prescribing information; use cautious low-dose titration with TDM in mild-to-moderate impairment.'
      ),
      tdm: b(
        'Terapötik referans genellikle 350–600 ng/mL (AGNP 2018); >1000 ng/mL düzeylerde nöbet ve toksisite riski keskin yükselir.',
        'Typical therapeutic reference range 350–600 ng/mL (AGNP 2018); seizure and toxicity risk rises sharply above 1000 ng/mL.'
      ),
      clinicalReferences: ['DailyMed / EMA SmPC Clozapine', 'AGNP TDM Consensus (2018)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde yoğun metabolizma; ana metabolit N-desmetilklozapin (norklozapin) aktif/parsiyel katkılıdır.',
        'Extensive hepatic metabolism yielding N-desmethylclozapine (norclozapine) and clozapine N-oxide.'
      ),
      cypPathways: b(
        'Başlıca CYP1A2 (ve CYP3A4, CYP2C19, CYP2D6). Sigara dumanı CYP1A2’yi indükler; sigaranın bırakılması klozapin düzeyini belirgin yükseltir. Fluvoksamin güçlü CYP1A2 inhibisyonuyla düzeyi katlayabilir (gerekirse ~1/3 doz ve sık TDM).',
        'Primarily CYP1A2 (plus CYP3A4, CYP2C19, CYP2D6). Tobacco smoke induces CYP1A2—smoking cessation raises levels markedly. Fluvoxamine markedly elevates levels (DailyMed: reduce clozapine to ~1/3 if co-prescribed).'
      ),
      hepaticDoseRestrictions: b(
        'Aktif karaciğer hastalığı veya ağır hepatik yetmezlikte KONTRENDİKEDİR; hafif-orta karaciğer bozulmasında başlangıç dozu düşürülür ve düzenli KCFT takibi yapılır.',
        'Contraindicated in active liver disease or severe hepatic impairment; use reduced doses and regular LFT monitoring in mild-to-moderate hepatic impairment.'
      ),
      hepatotoxicity: b(
        'Geçici asemptomatik transaminaz artışlarından nadir kolestatik/hepatosellüler hepatite kadar karaciğer hasarı bildirilmiştir.',
        'Transient asymptomatic transaminase elevations are common; rare fulminant/cholestatic hepatitis can occur.'
      ),
      liverFunctionMonitoring: b(
        'Başlangıçta ve semptom/doz artışında AST/ALT ve bilirubin takibi (sarılık, bulantı, halsizlikte derhal değerlendirme); ayrıca zorunlu ANC izlem takvimi.',
        'Baseline and periodic AST/ALT/bilirubin (prompt evaluation if jaundice/anorexia develops), alongside mandatory ANC monitoring schedules.'
      ),
      contraindications: b(
        'Aktif/ilerleyici karaciğer hastalığı, hepatik yetmezlik, kontrolsüz epilepsi, ağır böbrek/kardiyak hastalık, paralitik ileus ve karbamazepinle birlikte kullanım.',
        'Active/progressive liver disease, hepatic failure, uncontrolled epilepsy, severe cardiac/renal disease, paralytic ileus, and co-administration with carbamazepine.'
      ),
      clinicalReferences: ['DailyMed Clozapine PI', 'EMA PRAC/CHMP DHPC (Sept 2025)', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    cardiac: {
      qtcProlongation: b(
        'Hafif-orta QTc uzaması ve sinüs taşikardisi yapabilir.',
        'Can cause mild-to-moderate QTc prolongation alongside pronounced sinus tachycardia.'
      ),
      heartRateEffects: b(
        'Antikolinerjik ve alfa-1 blokaj etkileriyle erken dönemde sık sinüs taşikardisi (%25’e varan oranda); istirahat nabzı >120/dk olursa miyokardit açısından araştırılmalıdır.',
        'Frequent early sinus tachycardia; persistent resting HR >120 bpm or rise >30 bpm warrants immediate myocarditis workup.'
      ),
      bpAndOrthostaticEffects: b(
        'Belirgin ortostatik hipotansiyon, bradikardi ve senkop/kollaps riski (FDA Kutu Uyarısı — bu nedenle 12.5 mg ile çok yavaş titrasyon şarttır).',
        'FDA Boxed Warning: Orthostatic hypotension, bradycardia, and syncope/cardiovascular collapse (requires slow initiation at 12.5 mg).'
      ),
      myocarditisCardiomyopathyWarnings: b(
        'FDA KUTU UYARISI — ÖLÜMCÜL MİYOKARDİT VE KARDİYOMİYOPATİ: İlk 4–8 haftada ateş, göğüs ağrısı, açıklanamayan taşikardi, nefes darlığı gelişirse acil troponin, CRP, EKG ve EKO istenir; şüphede klozapin derhal kesilir.',
        'FDA BOXED WARNING — FATAL MYOCARDITIS & CARDIOMYOPATHY: Monitor closely during first 4–8 weeks for fever, chest pain, dyspnea, or tachycardia; obtain urgent troponin, CRP, ECG, and echocardiogram.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Başlangıç EKG ve vital bulgular; ilk 4 hafta haftalık ateş/nabız/CRP/troponin gözetimi (yaygın klinik güvenlik protokolleri uyarınca).',
        'Baseline ECG and vitals; weekly tachycardia, fever, CRP, and troponin surveillance during the first 4 weeks of titration.'
      ),
      clinicalReferences: ['FDA DailyMed: Clozaril Boxed Warnings', 'Ronaldson Clozapine Myocarditis Monitoring Protocol', 'TRPsikiyatri Monograph'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  agomelatine: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde yoğun ilk geçiş metabolizmasına uğrar; aktif olmayan metabolitlere dönüşür.',
        'Undergoes extensive first-pass hepatic metabolism into inactive metabolites.'
      ),
      cypPathways: b(
        'Başlıca CYP1A2 (%90) ve minör CYP2C9/2C19 substratıdır. Güçlü CYP1A2 inhibitörleriyle (fluvoksamin, siprofloksasin) plazma düzeyi dramatik arttığından KONTRENDİKEDİR.',
        'Primarily CYP1A2 (90%) and minor CYP2C9/2C19 substrate. Co-administration with strong CYP1A2 inhibitors (fluvoxamine, ciprofloxacin) is strictly CONTRAINDICATED.'
      ),
      hepaticDoseRestrictions: b(
        'Herhangi bir derecedeki hepatik yetmezlikte (siroz veya aktif karaciğer hastalığı) ya da bazal transaminazları >3x ULN olan hastalarda KESİNLİKLE KONTRENDİKEDİR.',
        'STRICTLY CONTRAINDICATED in any hepatic impairment (cirrhosis or active liver disease) or when baseline transaminases exceed 3× ULN.'
      ),
      hepatotoxicity: b(
        'İlaç ilişkili hepatotoksisite ve nadir karaciğer yetmezliği vakaları nedeniyle EMA ve TİTCK tarafından zorunlu karaciğer izlem programı uygulanır.',
        'Carries recognized risk of drug-induced liver injury and rare hepatic failure; subject to mandatory EMA and Turkish TİTCK liver monitoring schedules.'
      ),
      liverFunctionMonitoring: b(
        'ZORUNLU KCFT TAKVİMİ (EMA/TİTCK): Başlangıçta (0. hafta), 3., 6., 12. ve 24. haftalarda (ve her doz artışında) AST/ALT ölçümü yapılır. Transaminazlar >3x ULN ise ilaç DERHAL kesilir!',
        'MANDATORY LFT SCHEDULE (EMA/TİTCK): Measure AST/ALT at baseline, week 3, week 6, week 12, and week 24 (and after any dose escalation). Discontinue IMMEDIATELY if transaminases exceed 3× ULN.'
      ),
      contraindications: b(
        'Siroz/aktif karaciğer hastalığı, transaminaz >3x ULN, fluvoksamin veya siprofloksasin ile eşzamanlı kullanım.',
        'Cirrhosis/active liver disease, transaminases >3× ULN, and concurrent fluvoxamine or ciprofloxacin.'
      ),
      clinicalReferences: ['EMA SmPC Valdoxan', 'TİTCK KÜB', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  citalopram: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde CYP2C19, CYP3A4 ve CYP2D6 aracılığıyla metabolize edilir.',
        'Metabolized in the liver primarily by CYP2C19 and CYP3A4, with minor CYP2D6 contribution.'
      ),
      cypPathways: b(
        'CYP2C19 ve CYP3A4 substratıdır. Omeprazol, esomeprazol veya fluvoksamin gibi CYP2C19 inhibitörleri sitalopram plazma düzeyini artırır.',
        'CYP2C19 and CYP3A4 substrate. CYP2C19 inhibitors (e.g., omeprazole, esomeprazole, fluvoxamine) increase citalopram exposure.'
      ),
      hepaticDoseRestrictions: b(
        'Hepatik yetmezlikte maksimum önerilen doz 20 mg/gün ile sınırlandırılır.',
        'Maximum recommended dose in hepatic impairment is restricted to 20 mg/day.'
      ),
      clinicalReferences: ['FDA Drug Safety Communication: Celexa', 'EMA PRAC / MHRA Citalopram Guidance'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    cardiac: {
      qtcProlongation: b(
        'Doz bağımlı QTc uzaması yapar; >40 mg/gün dozlar resmi FDA/EMA/TR uyarıları ile kontrendikedir. >60 yaş, hepatik yetmezlik veya CYP2C19 yavaş metabolize edicilerde tavan doz 20 mg/gündür.',
        'Dose-dependent QTc prolongation; doses >40 mg/day are contraindicated. Ceiling is 20 mg/day in age >60 years, hepatic impairment, or CYP2C19 poor metabolizers / concurrent CYP2C19 inhibitors.'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Bilinen TdP Riski (Known Risk).',
        'QTC_RISK_DATA (TRPsikiyatri): Known Risk of Torsades de Pointes (TdP).'
      ),
      cardiacInteractions: b(
        'Diğer QTc uzatan ajanlarla (sınıf IA/III antiaritmikler, haloperidol, ziprasidon, pimozid, makrolidler vb.) birlikte kullanımı kontrendikedir; omeprazol/fluvoksamin ile QTc yükü artar.',
        'Contraindicated with other QTc-prolonging drugs; CYP2C19 inhibitors (omeprazole, fluvoxamine) elevate serum citalopram and QTc risk.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Riskli hastalarda başlangıç ve doz artışında EKG (QTc) ile serum K+ ve Mg2+ kontrolü şarttır.',
        'Baseline and post-titration ECG (QTc) plus serum K+ and Mg2+ assessment required in at-risk patients.'
      ),
      clinicalReferences: ['FDA Safety Communication (Celexa)', 'EMA / MHRA Guidance', 'QTC_RISK_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  escitalopram: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde başlıca CYP2C19 ve CYP3A4 ile metabolize edilir (CYP2D6 katkısı minör).',
        'Metabolized in liver primarily by CYP2C19 and CYP3A4 (minor CYP2D6).'
      ),
      cypPathways: b(
        'CYP2C19 substratıdır; omeprazol/esomeprazol veya fluvoksamin ile plazma düzeyi yükselir.',
        'CYP2C19 substrate; exposure increases with omeprazole, esomeprazole, or fluvoxamine.'
      ),
      hepaticDoseRestrictions: b(
        'Hafif-orta hepatik yetmezlikte EMA/TR KÜB uyarınca ilk 2 hafta 5 mg/gün ile başlanması ve maksimum 10 mg/gün tavanına uyulması önerilir.',
        'In mild-to-moderate hepatic impairment, EMA/TR labels recommend initiating at 5 mg/day for 2 weeks with a maximum ceiling of 10 mg/day.'
      ),
      clinicalReferences: ['EMA SmPC Cipralex', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    cardiac: {
      qtcProlongation: b(
        'Doz bağımlı hafif-orta QTc uzaması yapar (özellikle >20 mg/gün veya riskli grupta). >65 yaş erişkinlerde ve hepatik yetmezlikte EMA/TR tavanı 10 mg/gündür.',
        'Dose-dependent QTc prolongation (higher risk >20 mg/day). EMA/TR maximum ceiling is 10 mg/day in adults >65 years or with hepatic impairment.'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Bilinen TdP Riski (Known Risk — sitalopram/essitalopram sınıf değerlendirmesi).',
        'QTC_RISK_DATA (TRPsikiyatri): Known Risk of TdP (class/enantiomer QTc warning alongside citalopram).'
      ),
      cardiacInteractions: b(
        'Diğer QTc uzatan ajanlarla veya güçlü CYP2C19 inhibitörleriyle kombinasyondan kaçınılır; eşzamanlı omeprazol/esomeprazol QTc yükünü artırabilir.',
        'Avoid combining with other QTc-prolonging medications; check CYP2C19 inhibitors (omeprazole/fluvoxamine).'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Kardiyak risk, ileri yaş veya yüksek dozda bazal EKG (QTc) ve serum K+/Mg2+ kontrolü önerilir.',
        'Baseline ECG (QTc) and K+/Mg2+ recommended in cardiac risk factors, older age, or concurrent QTc-prolonging drugs.'
      ),
      clinicalReferences: ['MHRA / EMA Escitalopram QTc Guidance', 'QTC_RISK_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  haloperidol: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde glukuronidasyon, indirgenme ve CYP3A4 / CYP2D6 oksidasyonu ile metabolize edilir.',
        'Metabolized in liver via glucuronidation, reduction, and CYP3A4/CYP2D6 oxidation.'
      ),
      cypPathways: b(
        'CYP3A4 ve CYP2D6 substratıdır; karbamazepin düzeyini düşürebilir, güçlü CYP2D6/3A4 inhibitörleri düzeyi artırır.',
        'CYP3A4 and CYP2D6 substrate; carbamazepine reduces exposure while strong CYP2D6/3A4 inhibitors raise levels.'
      ),
      hepatotoxicity: b(
        'Nadir kolestatik sarılık veya transaminaz yüksekliği bildirilmiştir.',
        'Rare cholestatic jaundice or transaminase elevations reported.'
      ),
      clinicalReferences: ['FDA DailyMed: Haldol', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: false, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    },
    cardiac: {
      qtcProlongation: b(
        'Doz ve uygulama yoluna bağlı QTc uzaması yapar; özellikle IV yüksek dozda ciddi aritmi riski belirgin artar (IV uygulama birçok yetki alanında off-label’dır).',
        'Dose- and route-dependent QTc prolongation; high-dose IV administration carries markedly elevated arrhythmia risk (IV use is off-label in many jurisdictions).'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Bilinen TdP Riski (Known Risk — özellikle IV kullanımda).',
        'QTC_RISK_DATA (TRPsikiyatri): Known Risk of TdP (especially with IV administration).'
      ),
      bpAndOrthostaticEffects: b(
        'Özellikle IM/IV uygulamada ortostatik hipotansiyon yapabilir.',
        'May cause orthostatic hypotension, particularly following parenteral administration.'
      ),
      cardiacInteractions: b(
        'Diğer QTc uzatan ajanlarla (sınıf IA/III antiaritmikler, sitalopram, ziprasidon, metadon) aditif TdP riski.',
        'Additive TdP risk with other QTc-prolonging drugs (Class IA/III antiarrhythmics, citalopram, ziprasidone, methadone).'
      ),
      ecgAndElectrolyteMonitoring: b(
        'IV kullanım zorunluysa sürekli EKG telemetrisi şarttır; oral/IM kullanımda da riskli hastada bazal EKG ve K+/Mg2+ kontrolü önerilir.',
        'Continuous ECG telemetry required for IV administration; baseline ECG and K+/Mg2+ advised for oral/IM therapy in at-risk patients.'
      ),
      clinicalReferences: ['FDA Alert: Haloperidol IV & QTc', 'QTC_RISK_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  ziprasidone: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde aldehit oksidaz (~%66) ve CYP3A4 (~%33) yollarıyla metabolize edilir.',
        'Metabolized primarily via aldehyde oxidase (~66%) and CYP3A4 (~33%).'
      ),
      cypPathways: b(
        'CYP3A4 substratıdır; karbamazepin düzeyi düşürür, ketokonazol düzeyi artırır.',
        'CYP3A4 substrate; carbamazepine decreases exposure while strong CYP3A4 inhibitors raise levels.'
      ),
      clinicalReferences: ['FDA DailyMed: Geodon'],
      flags: { doseAdjustment: false, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    },
    cardiac: {
      qtcProlongation: b(
        'Atipik antipsikotikler arasında QTc uzatma potansiyeli en belirgin ajanlardan biridir (+15–25 ms aralığı bildirilmiştir); ≥500 ms QTc’de kesilmelidir.',
        'Notable QTc prolongation among second-generation antipsychotics (reported +15–25 ms range); discontinue if QTc ≥500 ms.'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Bilinen TdP Riski (Known Risk).',
        'QTC_RISK_DATA (TRPsikiyatri): Known Risk of TdP.'
      ),
      cardiacInteractions: b(
        'Bilinen QT uzaması öyküsü, yakın geçirilmiş akut MI, dekompanse kalp yetmezliği ve QTc uzatan diğer ilaçlarla birlikte kullanımı KESİNLİKLE KONTRENDİKEDİR.',
        'Strictly CONTRAINDICATED in known QT prolongation, recent acute MI, uncompensated heart failure, or concurrent QTc-prolonging drugs.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Tedavi öncesi bazal EKG ve K+/Mg2+ kontrolü; bradikardi/hipokalemi/hipomagnezemide yakın izlem.',
        'Baseline ECG and serum K+/Mg2+ evaluation prior to therapy; avoid hypokalemia and hypomagnesemia.'
      ),
      clinicalReferences: ['FDA DailyMed: Geodon', 'QTC_RISK_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  pimozide: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde başlıca CYP3A4 ve CYP2D6 (ayrıca CYP1A2) ile metabolize edilir.',
        'Hepatically metabolized primarily via CYP3A4 and CYP2D6 (with CYP1A2 contribution).'
      ),
      cypPathways: b(
        'Dar CYP3A4/CYP2D6 etkileşim penceresi taşır; >4 mg/gün çıkılacaksa FDA CYP2D6 genotiplemesi önerir (yavaş metabolize edicilerde tavan 4 mg/gün).',
        'Narrow CYP3A4/CYP2D6 interaction window; FDA recommends CYP2D6 genotyping above 4 mg/day (max 4 mg/day in CYP2D6 poor metabolizers).'
      ),
      contraindications: b(
        'Güçlü CYP3A4 veya CYP2D6 inhibitörleriyle (sertralin dahil bazı SSRI’lar, fluoksetin, paroksetin, makrolidler, azoller) eşzamanlı kullanım kontrendikedir.',
        'Contraindicated with strong CYP3A4 or CYP2D6 inhibitors (including fluoxetine, paroxetine, sertraline per label, macrolides, azoles).'
      ),
      clinicalReferences: ['FDA DailyMed: Orap', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    cardiac: {
      qtcProlongation: b(
        'Yüksek kardiyotoksisite ve belirgin doz bağımlı QTc uzaması riski taşır; QTc >470–500 ms’de kesilmelidir.',
        'High risk of dose-dependent QTc prolongation; discontinue if QTc exceeds label threshold (e.g., >470–500 ms).'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Bilinen TdP Riski (Known Risk).',
        'QTC_RISK_DATA (TRPsikiyatri): Known Risk of TdP.'
      ),
      cardiacInteractions: b(
        'Konjenital uzun QT, aritmi öyküsü, hipokalemi/hipomagnezemi ve QTc uzatan ya da CYP3A4/2D6’yı inhibe eden tüm ilaçlarla kontrendikedir.',
        'Contraindicated in congenital long QT, history of arrhythmias, electrolyte depletion, and any QTc-prolonging or CYP3A4/2D6-inhibiting drug.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Başlangıçta ve her doz artırımında ZORUNLU EKG ve normal K+/Mg2+ doğrulaması.',
        'MANDATORY baseline and per-titration ECG alongside normal serum K+/Mg2+ verification.'
      ),
      clinicalReferences: ['FDA DailyMed: Orap', 'QTC_RISK_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  sertindole: {
    cardiac: {
      qtcProlongation: b(
        'Belirgin QTc uzaması potansiyeli nedeniyle AB/TR’de 2. basamak kısıtlı kullanıma tabidir (erkekte bazal >450 ms veya kadında >470 ms ise kontrendike; tedavide ≥500 ms olursa derhal kesilir).',
        'Significant QTc prolongation risk subjecting it to strict second-line restriction in EMA/TR (contraindicated if baseline QTc >450 ms male / >470 ms female; stop immediately if ≥500 ms).'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Bilinen TdP Riski (Known Risk).',
        'QTC_RISK_DATA (TRPsikiyatri): Known Risk of TdP.'
      ),
      bpAndOrthostaticEffects: b(
        'Alfa-1 blokaj nedeniyle başlangıçta ortostatik hipotansiyon görülebilir.',
        'May cause orthostatic hypotension during initial titration due to alpha-1 blockade.'
      ),
      cardiacInteractions: b(
        'Güçlü CYP2D6/CYP3A4 inhibitörleri ve QTc uzatan tüm ilaçlarla eşzamanlı kullanımı kontrendikedir.',
        'Contraindicated with strong CYP2D6/CYP3A4 inhibitors and all QTc-prolonging medications.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Zorunlu bazal, kararlı durum ve periyodik EKG takvimi ile serum K+/Mg2+ düzeltilmesi şarttır.',
        'Mandatory baseline, steady-state, and periodic ECG schedule plus correction of K+ and Mg2+.'
      ),
      clinicalReferences: ['EMA SmPC Serdolect', 'QTC_RISK_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  thioridazine: {
    cardiac: {
      qtcProlongation: b(
        'Çok yüksek QTc uzaması ve ölümcül ventriküler aritmi riski nedeniyle çoğu pazarda kullanımdan çekilmiş veya ağır kısıtlanmıştır.',
        'Carries high QTc prolongation and fatal ventricular arrhythmia risk; withdrawn or severely restricted across most formularies.'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Bilinen TdP Riski (Known Risk).',
        'QTC_RISK_DATA (TRPsikiyatri): Known Risk of TdP.'
      ),
      cardiacInteractions: b(
        'CYP2D6 inhibitörleri (fluoksetin, paroksetin), propranolol, fluvoksamin ve diğer QTc uzatan ajanlarla kontrendikedir.',
        'Contraindicated with CYP2D6 inhibitors (fluoxetine, paroxetine), propranolol, fluvoxamine, and QTc-prolonging drugs.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Bazal ve seri EKG ile K+/Mg2+ kontrolü zorunludur; klinik alternatifler tercih edilir.',
        'Baseline/serial ECG and electrolyte verification mandatory where legacy use remains; safer alternatives preferred.'
      ),
      clinicalReferences: ['QTC_RISK_DATA (TRPsikiyatri)', 'Maudsley Prescribing Guidelines'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  amitriptyline: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde CYP2C19 ile aktif metabolit nortriptiline dönüşür; CYP2D6 ile hidroksillenir.',
        'Metabolized in liver via CYP2C19 to active nortriptyline and hydroxylated via CYP2D6.'
      ),
      activeMetabolites: b(
        'Nortriptilin (aktif metabolit; yarı ömrü ~18–44 saat).',
        'Nortriptyline (active metabolite; half-life ~18–44 hours).'
      ),
      clinicalReferences: ['TRPsikiyatri Monograph: Amitriptyline'],
      flags: { doseAdjustment: false, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    },
    cardiac: {
      qtcProlongation: b(
        'Klasik olarak QTc uzaması ve özellikle aşırı dozda ciddi QRS genişlemesi yapar.',
        'Prolongs QTc and markedly widens QRS complexes in overdose via fast Na+ channel blockade.'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Koşullu TdP Riski (Conditional Risk).',
        'QTC_RISK_DATA (TRPsikiyatri): Conditional Risk of TdP.'
      ),
      prQrsConductionEffects: b(
        'Hızlı Na+ kanal blokajı (Tip IA kinidin benzeri etki) nedeniyle PR/QRS uzaması ve dal bloğu riski; QRS ≥100 ms akut toksisitede IV sodyum bikarbonat endikasyonudur.',
        'Fast sodium channel blockade prolongs PR/QRS and predisposes to bundle branch block; QRS ≥100 ms in overdose warrants IV sodium bicarbonate.'
      ),
      bpAndOrthostaticEffects: b(
        'Alfa-1 blokajına bağlı ortostatik hipotansiyon (yaşlıda düşme riski).',
        'Alpha-1 blockade causes orthostatic hypotension and fall risk in older adults.'
      ),
      ecgAndElectrolyteMonitoring: b(
        '40 yaş üstü veya kardiyak riskli hastalarda mutlaka bazal ve doz artırımı sonrası EKG (QTc/QRS/PR) değerlendirmesi önerilir.',
        'Baseline and post-titration ECG (QTc/QRS/PR) recommended in adults ≥40 years or with cardiac risk.'
      ),
      clinicalReferences: ['QTC_RISK_DATA (TRPsikiyatri)', 'Maudsley Prescribing Guidelines'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  clomipramine: {
    cardiac: {
      qtcProlongation: b(
        'QTc uzaması ve hızlı Na+ kanal blokajı üzerinden QRS genişlemesi riski taşır.',
        'May prolong QTc and widen QRS complexes via fast sodium channel blockade.'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Koşullu TdP Riski (Conditional Risk).',
        'QTC_RISK_DATA (TRPsikiyatri): Conditional Risk of TdP.'
      ),
      prQrsConductionEffects: b(
        'His-Purkinje iletim gecikmesi (PR/QRS uzaması); yakın dönem MI sonrasında kontrendikedir.',
        'Delays His-Purkinje conduction (PR/QRS widening); contraindicated in recent myocardial infarction.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Bazal ve hedef dozda EKG; 40 yaş üstü veya kardiyak hastalarda sık kontrol.',
        'Baseline and target-dose ECG monitoring, particularly in older adults or cardiovascular disease.'
      ),
      clinicalReferences: ['QTC_RISK_DATA (TRPsikiyatri)', 'FDA DailyMed: Anafranil'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  imipramine: {
    cardiac: {
      qtcProlongation: b(
        'QTc uzaması ve Na+ kanal blokajına bağlı QRS genişlemesi potansiyeli taşır.',
        'Carries QTc prolongation and QRS widening risk via sodium channel blockade.'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Koşullu TdP Riski (Conditional Risk).',
        'QTC_RISK_DATA (TRPsikiyatri): Conditional Risk of TdP.'
      ),
      bpAndOrthostaticEffects: b(
        'Belirgin ortostatik hipotansiyon ve antikolinerjik taşikardi yapabilir.',
        'May cause pronounced orthostatic hypotension and anticholinergic tachycardia.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Pediyatrik kullanımda, 40 yaş üstünde ve kardiyak riskte mutlaka EKG kontrolü gerekir.',
        'ECG evaluation required prior to pediatric use, in adults >40 years, or with cardiac risk.'
      ),
      clinicalReferences: ['QTC_RISK_DATA (TRPsikiyatri)', 'TRPsikiyatri Monograph'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  quetiapine: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde CYP3A4 ile yoğun metabolize edilir; aktif metaboliti norketiapin (desalkilketiapin) NET inhibisyonu ve 5-HT1A etkisine katkı sağlar.',
        'Extensively metabolized in liver via CYP3A4; active metabolite norquetiapine contributes to NET inhibition and 5-HT1A activity.'
      ),
      cypPathways: b(
        'Başlıca CYP3A4 substratıdır; karbamazepin/fenitoin/sarı kantaron ketiapin düzeyini dramatik düşürür, güçlü CYP3A4 inhibitörleri düzeyi yükseltir.',
        'Primary CYP3A4 substrate; carbamazepine/St. John’s wort markedly lower levels while strong CYP3A4 inhibitors raise exposure.'
      ),
      hepaticDoseRestrictions: b(
        'Hepatik yetmezlikte klirens azalabileceğinden ürün bilgisine göre düşük başlangıç dozu (ör. 25 mg/gün) ile başlanıp yavaş titre edilmesi önerilir.',
        'Clearance is reduced in hepatic impairment; start at 25 mg/day and titrate slowly per prescribing information.'
      ),
      clinicalReferences: ['FDA DailyMed: Seroquel', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    cardiac: {
      qtcProlongation: b(
        'Terapötik monoterapide hafif-orta (~+5 ila +10 ms) QTc etkisi gösterir; aşırı dozda, hipokalemide veya diğer QTc uzatan ilaçlarla risk belirgin artar.',
        'Modest QTc effect (~+5 to +10 ms) in therapeutic monotherapy; risk rises substantially in overdose, hypokalemia, or co-prescribed QTc-prolonging agents.'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Olası TdP Riski (Possible Risk).',
        'QTC_RISK_DATA (TRPsikiyatri): Possible Risk of TdP.'
      ),
      bpAndOrthostaticEffects: b(
        'Alfa-1 blokajına bağlı erken dönem ortostatik hipotansiyon ve refleks taşikardi sık görülür.',
        'Common alpha-1 mediated orthostatic hypotension and reflex tachycardia during initiation.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Kardiyak risk veya QTc ilaç kombinasyonunda bazal EKG ve elektrolit kontrolü önerilir.',
        'Baseline ECG and electrolytes recommended when cardiac risk factors or co-prescribed QTc medications are present.'
      ),
      clinicalReferences: ['QTC_RISK_DATA (TRPsikiyatri)', 'FDA DailyMed: Seroquel'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  olanzapine: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde başlıca UGT1A4 direkt glukuronidasyonu ve CYP1A2 (minör CYP2D6) üzerinden metabolize edilir.',
        'Metabolized in liver primarily via UGT1A4 direct glucuronidation and CYP1A2 (minor CYP2D6).'
      ),
      cypPathways: b(
        'CYP1A2 substratıdır; sigara dumanı klirensi artırır (sigara bırakılırsa düzey yükselir), fluvoksamin/siprofloksasin düzeyi artırır.',
        'CYP1A2 substrate; smoking induces clearance (smoking cessation raises levels), while fluvoxamine elevates exposure.'
      ),
      liverFunctionMonitoring: b(
        'Başlangıç ve periyodik metabolik panel yanında nadir asemptomatik transaminaz yükselmesi açısından klinik değerlendirme.',
        'Baseline and periodic metabolic labs; evaluate LFTs if hepatic symptoms emerge given occasional asymptomatic transaminase elevations.'
      ),
      clinicalReferences: ['FDA DailyMed: Zyprexa', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    cardiac: {
      qtcProlongation: b(
        'QTC_RISK_DATA (TRPsikiyatri): Hafif-orta (~+5 ila +10 ms civarı) QTc değişimi bildirilmiştir.',
        'QTC_RISK_DATA (TRPsikiyatri): Mild-to-moderate (~+5 to +10 ms) QTc change reported.'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Olası TdP Riski (Possible Risk).',
        'QTC_RISK_DATA (TRPsikiyatri): Possible Risk of TdP.'
      ),
      bpAndOrthostaticEffects: b(
        'Özellikle IM formda ve parenteral benzodiazepinlerle birlikte kullanımda ortostatik hipotansiyon ve kardiyorespiratuvar depresyon uyarısı mevcuttur.',
        'Monitor for orthostatic hypotension; avoid simultaneous parenteral olanzapine and parenteral benzodiazepines due to cardiorespiratory depression.'
      ),
      clinicalReferences: ['QTC_RISK_DATA (TRPsikiyatri)', 'FDA DailyMed: Zyprexa'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  risperidone: {
    renal: {
      renalElimination: b(
        'Ana bileşik + aktif 9-hidroksirisperidon metabolitinin yaklaşık %70’i idrarla atılır.',
        'Approximately 70% of risperidone and its active 9-hydroxyrisperidone moiety is excreted in urine.'
      ),
      renalDoseConsiderations: b(
        'Ağır böbrek yetmezliğinde (Cockcroft-Gault CrCl <30 mL/dk) aktif fraksiyon klirensi azalır; oral formülasyonda düşük dozla (örn. 0.5 mg BID) başlanıp yavaş titre edilir. Oral doz kuralları uzun etkili enjeksiyon (LAI; Risperdal Consta vb.) formlarına doğrudan uygulanmaz.',
        'Active moiety clearance decreases in severe renal impairment (Cockcroft-Gault CrCl <30 mL/min); start oral risperidone at lower doses (e.g., 0.5 mg BID) and titrate slowly. Do not apply oral titration schedules directly to long-acting injectable (LAI) formulations.'
      ),
      activeMetaboliteAccumulation: b(
        'Aktif metabolit 9-hidroksirisperidon (paliperidon) ağırlıklı böbrekten atıldığı için renal yetmezlikte birikir.',
        'Active metabolite 9-hydroxyrisperidone (paliperidone) accumulates in renal impairment.'
      ),
      clinicalReferences: ['FDA DailyMed: Risperdal', 'TRPsikiyatri Monograph'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde CYP2D6 ile aktif 9-hidroksirisperidona dönüşür; serbest fraksiyon hepatik hastalıkta artabilir.',
        'Metabolized via hepatic CYP2D6 to active 9-hydroxyrisperidone; unbound fraction increases in liver disease.'
      ),
      cypPathways: b(
        'CYP2D6 substratıdır; fluoksetin, paroksetin ve bupropion risperidon/aktif fraksiyon düzeyini artırır.',
        'CYP2D6 substrate; fluoxetine, paroxetine, and bupropion increase risperidone/active moiety exposure.'
      ),
      hepaticDoseRestrictions: b(
        'Ağır hepatik yetmezlikte düşük başlangıç dozu (0.5 mg BID) ve yavaş titrasyon önerilir.',
        'Lower starting dose (0.5 mg BID) and slower titration advised in severe hepatic impairment.'
      ),
      clinicalReferences: ['FDA DailyMed: Risperdal', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    cardiac: {
      qtcProlongation: b(
        'Terapötik dozlarda genellikle hafif (~+5 ila +10 ms) QTc etkisi.',
        'Generally mild (~+5 to +10 ms) QTc prolongation at therapeutic doses.'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Olası TdP Riski (Possible Risk).',
        'QTC_RISK_DATA (TRPsikiyatri): Possible Risk of TdP.'
      ),
      bpAndOrthostaticEffects: b(
        'Alfa-1 adrenerjik blokaj nedeniyle başlangıç/titrasyon döneminde ortostatik hipotansiyon yapabilir.',
        'May cause orthostatic hypotension during initial dose titration via alpha-1 antagonism.'
      ),
      clinicalReferences: ['QTC_RISK_DATA (TRPsikiyatri)', 'FDA DailyMed: Risperdal'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  aripiprazole: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde CYP2D6 ve CYP3A4 ile dehidrojenasyon ve hidroksilasyona uğrar; aktif metaboliti dehidro-aripiprazoldür.',
        'Metabolized in liver via CYP2D6 and CYP3A4 to active dehydro-aripiprazole.'
      ),
      cypPathways: b(
        'CYP2D6 ve CYP3A4 substratıdır. Oral formülasyonda güçlü CYP2D6 (fluoksetin/paroksetin) veya CYP3A4 inhibitörleriyle doz ~%50 azaltılır, güçlü CYP3A4 indükleyicilerle artırılır; uzun etkili enjeksiyon (LAI) formlarında ürün bilgisine özgü ayrı kesme/aralık kuralları geçerlidir.',
        'CYP2D6 and CYP3A4 substrate. Reduce oral dose (~50%) with strong CYP2D6 or CYP3A4 inhibitors and adjust with strong CYP3A4 inducers; long-acting injectable (LAI) formulations follow separate product-specific interaction schedules.'
      ),
      clinicalReferences: ['FDA DailyMed: Abilify', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    },
    cardiac: {
      qtcProlongation: b(
        'QTC_RISK_DATA (TRPsikiyatri): Antipsikotikler arasında minimal QTc etkisi (0 ila ~+4 ms civarı).',
        'QTC_RISK_DATA (TRPsikiyatri): Minimal QTc effect among antipsychotics (approx. 0 to +4 ms).'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Koşullu TdP Riski (Conditional Risk); monoterapide QTc uzaması riski görece en düşük ajanlardandır.',
        'QTC_RISK_DATA (TRPsikiyatri): Conditional Risk; among the lowest QTc prolongation profiles in antipsychotic monotherapy.'
      ),
      bpAndOrthostaticEffects: b(
        'Alfa-1 blokajı düşüktür; ancak nadir ortostatik hipotansiyon bildirilmiştir.',
        'Low alpha-1 affinity; occasional orthostatic hypotension may still occur.'
      ),
      clinicalReferences: ['QTC_RISK_DATA (TRPsikiyatri)', 'Maudsley Prescribing Guidelines'],
      flags: { doseAdjustment: false, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    }
  },

  lurasidone: {
    renal: {
      renalDoseConsiderations: b(
        'Orta-ağır böbrek yetmezliğinde (CrCl <50 mL/dk) ürün bilgisine göre 20 mg/gün ile başlanmalı ve maksimum 80 mg/gün aşılmamalıdır.',
        'In moderate-to-severe renal impairment (CrCl <50 mL/min), initiate at 20 mg/day and do not exceed 80 mg/day per prescribing information.'
      ),
      crclEgfrRequirements: b(
        'Doz üst sınırı Cockcroft-Gault CrCl <50 mL/dk eşiğine göre kısıtlanır.',
        'Maximum daily dose ceiling applies below Cockcroft-Gault CrCl <50 mL/min.'
      ),
      clinicalReferences: ['FDA DailyMed: Latuda'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde başlıca CYP3A4 ile metabolize edilir.',
        'Metabolized primarily in the liver via CYP3A4.'
      ),
      cypPathways: b(
        'Güçlü CYP3A4 inhibitörleri (ketokonazol, klaritromisin, ritonavir) ve güçlü CYP3A4 indükleyicileri (karbamazepin, rifampisin, sarı kantaron) ile kullanımı KESİNLİKLE KONTRENDİKEDİR.',
        'Co-administration with strong CYP3A4 inhibitors (ketoconazole, clarithromycin, ritonavir) or strong CYP3A4 inducers (carbamazepine, rifampin) is STRICTLY CONTRAINDICATED.'
      ),
      hepaticDoseRestrictions: b(
        'Orta hepatik yetmezlikte (Child-Pugh B) 20 mg/gün ile başlanıp maks 80 mg/gün; ağır hepatik yetmezlikte (Child-Pugh C) 20 mg/gün ile başlanıp maks 40 mg/gün uygulanır.',
        'Initiate at 20 mg/day in moderate (Child-Pugh B, max 80 mg/day) and severe (Child-Pugh C, max 40 mg/day) hepatic impairment.'
      ),
      contraindications: b(
        'Güçlü CYP3A4 inhibitörleri ve indükleyicileri ile eşzamanlı kullanım.',
        'Concurrent strong CYP3A4 inhibitors or strong CYP3A4 inducers.'
      ),
      clinicalReferences: ['FDA DailyMed: Latuda', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    cardiac: {
      qtcProlongation: b(
        'QTC_RISK_DATA (TRPsikiyatri): Minimal QTc etkisi (0 ila ~+4 ms civarı).',
        'QTC_RISK_DATA (TRPsikiyatri): Minimal QTc effect (approx. 0 to +4 ms).'
      ),
      tdpRisk: b(
        'QTC_RISK_DATA (TRPsikiyatri): Koşullu TdP Riski (Conditional Risk); kardiyak QTc yükü düşük seçeneklerdendir.',
        'QTC_RISK_DATA (TRPsikiyatri): Conditional Risk; generally minimal QTc prolongation burden.'
      ),
      clinicalReferences: ['QTC_RISK_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: false, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    }
  },

  acamprosate: {
    renal: {
      renalElimination: b(
        'Karaciğerde metabolize edilmez; büyük ölçüde böbrekten değişmeden atılır.',
        'Does not undergo hepatic metabolism; eliminated almost exclusively unchanged via the kidneys.'
      ),
      renalDoseConsiderations: b(
        'Orta böbrek yetmezliğinde (CrCl 30–50 mL/dk) başlangıç dozu günde 3 kez 333 mg’a düşürülür; ağır böbrek yetmezliğinde (CrCl ≤30 mL/dk) KONTRENDİKEDİR.',
        'Reduce starting dose to 333 mg TID in moderate renal impairment (CrCl 30–50 mL/min); CONTRAINDICATED in severe renal impairment (CrCl ≤30 mL/min).'
      ),
      crclEgfrRequirements: b(
        'Tedavi öncesi ve periyodik serum kreatinin / CrCl ölçümü zorunludur.',
        'Baseline and periodic serum creatinine / CrCl verification required.'
      ),
      labMonitoring: b('Serum kreatinin ve CrCl takibi.', 'Serum creatinine and CrCl monitoring.'),
      clinicalReferences: ['FDA DailyMed: Campral', 'TRPsikiyatri Monograph: Acamprosate'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde metabolize OLMAZ; CYP450 etkileşimi yoktur.',
        'NOT metabolized by the liver; zero CYP450 involvement.'
      ),
      hepaticDoseRestrictions: b(
        'Siroz ve alkolik karaciğer hastalığında naltreksonun aksine karaciğer yönünden güvenle seçilebilir (Child-Pugh A–B’de doz ayarı gerekmez; ağır yetmezlikte yine böbrek fonksiyonu belirleyicidir).',
        'Preferred over naltrexone in alcoholic liver disease/cirrhosis; no hepatic dose adjustment needed (renal clearance governs dosing).'
      ),
      clinicalReferences: ['APA Alcohol Use Disorder Guideline', 'TRPsikiyatri Monograph: Acamprosate'],
      flags: { doseAdjustment: false, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    }
  },

  disulfiram: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde hızla metabolize olur; aldehit dehidrogenazı (ALDH) irreversibl inhibe eder ve CYP2E1/CYP2C9’u baskılar.',
        'Rapidly metabolized in liver; irreversibly inhibits aldehyde dehydrogenase (ALDH) and inhibits CYP2E1/CYP2C9.'
      ),
      hepaticDoseRestrictions: b(
        'Aktif hepatit, siroz veya belirgin karaciğer yetmezliğinde kullanılmamalıdır.',
        'Avoid in active hepatitis, cirrhosis, or significant hepatic dysfunction.'
      ),
      hepatotoxicity: b(
        'Ölümcül olabilen akut hepatit / fulminan hepatotoksisite riski taşır (alkol öyküsü olmayan veya hafif enzim yüksekliği olanlarda bile gelişebilir).',
        'Carries risk of severe/fatal drug-induced hepatitis; monitor transaminases closely.'
      ),
      liverFunctionMonitoring: b(
        'Başlangıçta ve tedavinin ilk 3–6 ayında düzenli AST/ALT/bilirubin izlemi zorunludur.',
        'Baseline and periodic AST/ALT/bilirubin monitoring mandatory during the first 3–6 months.'
      ),
      contraindications: b(
        'Ağır miyokard hastalığı/koroner oklüzyon, psikoz, metronidazol veya alkol içeren preparatlar ve dekompanse karaciğer hastalığı.',
        'Severe myocardial disease/coronary artery disease, psychosis, concurrent alcohol or metronidazole, and decompensated liver disease.'
      ),
      clinicalReferences: ['FDA DailyMed: Disulfiram', 'TRPsikiyatri Monograph: Disulfiram'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    cardiac: {
      bpAndOrthostaticEffects: b(
        'Alkol ile reaksiyon gelişirse şiddetli hipotansiyon, taşikardi ve kardiyovasküler kollaps oluşabilir.',
        'Disulfiram-ethanol reaction can precipitate severe hypotension, tachycardia, and cardiovascular collapse.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Ciddi koroner arter hastalığı ve miyokard hastalığında kontrendikedir; başlangıç kardiyak dışlama önerilir.',
        'Contraindicated in severe myocardial disease or coronary occlusion; screen cardiovascular status before initiation.'
      ),
      clinicalReferences: ['FDA DailyMed: Disulfiram', 'TRPsikiyatri Monograph: Disulfiram'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  naltrexone: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğer sitozolik dihidrodiol dehidrogenaz ile aktif metabolit 6-beta-naltreksola dönüşür (CYP450 kullanmaz).',
        'Metabolized by hepatic cytosolic dihydrodiol dehydrogenase to active 6-beta-naltrexol (non-CYP450).'
      ),
      activeMetabolites: b('6-beta-naltreksol.', '6-beta-naltrexol.'),
      hepaticDoseRestrictions: b(
        'Akut hepatit veya karaciğer yetmezliğinde KONTRENDİKEDİR.',
        'CONTRAINDICATED in acute hepatitis or liver failure.'
      ),
      hepatotoxicity: b(
        'Yüksek dozlarda hepatosellüler hasar potansiyeli taşır.',
        'Potential for dose-related hepatocellular injury.'
      ),
      liverFunctionMonitoring: b(
        'Başlangıçta ve düzenli AST/ALT takibi gerekir; transaminazlar belirgin yükselirse kesilir.',
        'Baseline and periodic AST/ALT monitoring required; discontinue if significant transaminase elevation occurs.'
      ),
      contraindications: b(
        'Akut hepatit, karaciğer yetmezliği ve son 7–10 gün içinde opioid kullanımı (presipite yoksunluk riski).',
        'Acute hepatitis, hepatic failure, and recent opioid use within 7–10 days.'
      ),
      clinicalReferences: ['FDA DailyMed: ReVia', 'TRPsikiyatri Monograph: Naltrexone'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  varenicline: {
    renal: {
      renalElimination: b(
        'Karaciğerde minimal metabolizma (%92’si böbrekten değişmeden atılır; CYP etkileşimi yoktur).',
        'Minimal hepatic metabolism (~92% excreted unchanged in urine; no CYP450 interactions).'
      ),
      renalDoseConsiderations: b(
        'Ağır böbrek yetmezliğinde (CrCl <30 mL/dk) başlangıç 0.5 mg/gün, maksimum 0.5 mg BID; son dönem diyaliz hastalarında maks 0.5 mg/gün önerilir.',
        'In severe renal impairment (CrCl <30 mL/min), start at 0.5 mg once daily up to max 0.5 mg BID; ESRD max 0.5 mg/day.'
      ),
      crclEgfrRequirements: b('Başlangıçta CrCl değerlendirilmelidir.', 'Evaluate Cockcroft-Gault CrCl before prescribing.'),
      relevantInteractions: b(
        'Doğrudan ilaç-ilaç CYP etkileşimi yoktur; ancak sigara bırakmaya bağlı CYP1A2 indüksiyonunun kalkmasıyla klozapin, olanzapin ve kafein düzeyleri yükselebilir.',
        'No direct CYP interactions, but smoking cessation removes CYP1A2 induction and can abruptly increase clozapine and olanzapine levels.'
      ),
      clinicalReferences: ['FDA DailyMed: Chantix', 'TRPsikiyatri Monograph: Varenicline'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  memantine: {
    renal: {
      renalElimination: b(
        'Karaciğerde minimal metabolizma (%50–80 böbrekten değişmeden atılır; alkali idrar pH’ı atılımı yavaşlatır).',
        'Minimal hepatic metabolism (50–80% excreted unchanged in urine; alkaline urine pH markedly reduces clearance).'
      ),
      renalDoseConsiderations: b(
        'Ağır böbrek yetmezliğinde (CrCl 5–29 mL/dk) maksimum hedef doz 10 mg/gün (5 mg BID) ile sınırlandırılır.',
        'In severe renal impairment (CrCl 5–29 mL/min), maximum target dose is 10 mg/day (5 mg BID).'
      ),
      crclEgfrRequirements: b('Başlangıç ve takip CrCl / eGFR değerlendirmesi gerekir.', 'Check baseline and periodic CrCl / eGFR.'),
      relevantInteractions: b(
        'İdrar pH’ını alkali yapan karbonik anhidraz inhibitörleri ve sodyum bikarbonat memantin klirensini %80’e kadar düşürebilir.',
        'Carbonic anhydrase inhibitors or sodium bicarbonate alkalinizing urine can reduce memantine clearance by up to ~80%.'
      ),
      clinicalReferences: ['FDA DailyMed: Namenda', 'TRPsikiyatri Monograph: Memantine'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  amisulpride: {
    renal: {
      renalElimination: b(
        'Karaciğerde minimal metabolize olur; büyük oranda böbrekten değişmeden atılır.',
        'Minimally metabolized in liver; excreted predominantly unchanged via the kidneys.'
      ),
      renalDoseConsiderations: b(
        'Renal yetmezlikte doz azaltımı şarttır: CrCl 30–60 mL/dk’da dozun %50’sine, CrCl 10–30 mL/dk’da %33’üne düşürülmesi SmPC’de yer alır; CrCl <10 mL/dk’da deneyim sınırlıdır.',
        'Mandatory renal dose reduction per SmPC: reduce to 50% if CrCl 30–60 mL/min and to 33% if CrCl 10–30 mL/min; limited experience if CrCl <10 mL/min.'
      ),
      clinicalReferences: ['EMA/TR SmPC Amisulpride', 'TRPsikiyatri Monograph: Amisulpride'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    cardiac: {
      qtcProlongation: b(
        'Doz bağımlı QTc uzaması ve aşırı dozda belirgin Torsades de Pointes riski taşır.',
        'Causes dose-dependent QTc prolongation with substantial TdP risk in overdose.'
      ),
      cardiacInteractions: b(
        'Konjenital uzun QT, hipokalemi, bradikardi ve sınıf IA/III antiaritmikler ile diğer QTc uzatan ilaçlarla kontrendikedir.',
        'Contraindicated in congenital long QT, hypokalemia, bradycardia, and concurrent Class IA/III antiarrhythmics or QTc-prolonging drugs.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Başlangıç EKG, K+/Mg2+ kontrolü ve riskli hastalarda tekrar EKG önerilir.',
        'Baseline ECG and serum K+/Mg2+ assessment advised, with repeat ECG in cardiac risk.'
      ),
      clinicalReferences: ['EMA/TR SmPC Amisulpride', 'TRPsikiyatri Monograph'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  sulpiride: {
    renal: {
      renalElimination: b(
        'Karaciğerde minimal metabolize olur; başlıca böbrekten değişmeden atılır.',
        'Minimal hepatic metabolism; eliminated primarily unchanged in urine.'
      ),
      renalDoseConsiderations: b(
        'Azalmış böbrek fonksiyonunda (kreatinin klirensi CrCl mL/dk düzeyine göre TR KÜB basamakları: CrCl <60 mL/dk) birikimi önlemek için doz azaltımı veya aralık uzatımı gerekir; endeksli eGFR ile karıştırılmamalıdır.',
        'Dose reduction or extended dosing intervals required in reduced renal clearance (CrCl mL/min bands per SmPC) to prevent accumulation; distinguish CrCl from indexed eGFR.'
      ),
      clinicalReferences: ['TR KÜB: Sulpirid', 'Maudsley Prescribing Guidelines'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    cardiac: {
      qtcProlongation: b(
        'QTc uzaması riski taşır; feokromositoma şüphesinde hipertansif kriz nedeniyle kontrendikedir.',
        'Carries QTc prolongation risk; contraindicated in suspected pheochromocytoma due to hypertensive crisis risk.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Kardiyak risk öyküsünde başlangıç EKG ve elektrolit kontrolü önerilir.',
        'Baseline ECG and electrolytes recommended in patients with cardiovascular risk.'
      ),
      clinicalReferences: ['TR KÜB: Sulpirid'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  methadone: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde CYP3A4, CYP2B6 ve CYP2C19 aracılığıyla metabolize edilir; ağır karaciğer yetmezliğinde klirens değişkendir ve dikkatli titrasyon gerektirir.',
        'Metabolized in liver via CYP3A4, CYP2B6, and CYP2C19; severe hepatic disease requires cautious low-dose titration.'
      ),
      cypPathways: b(
        'Çok sayıda CYP3A4/2B6/2C19 indükleyici ve inhibitörü ile etkileşir (rifampisin/karbamazepin yoksunluk tetikler; azoller/fluvoksamin toksisite yapar).',
        'Extensive CYP3A4/2B6/2C19 drug interactions (inducers precipitate withdrawal; inhibitors risk respiratory depression and QTc toxicity).'
      ),
      clinicalReferences: ['FDA DailyMed: Methadone', 'ASAM OUD Guideline (2020)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    cardiac: {
      qtcProlongation: b(
        'FDA KUTU UYARISI: Belirgin doz bağımlı QTc uzaması ve ölümcül Torsades de Pointes riski taşır (özellikle >100 mg/gün veya çoklu CYP/QTc ilaçlarla).',
        'FDA BOXED WARNING: Dose-dependent QTc prolongation and fatal Torsades de Pointes (higher risk >100 mg/day or with CYP inhibitors/QTc drugs).'
      ),
      tdpRisk: b(
        'TRPsikiyatri Monografı: CredibleMeds "Bilinen QT Riski" listesinde yer alır; sitalopram, essitalopram, haloperidol, ziprasidon ve sertindol ile kombinasyondan kaçınılır.',
        'Listed under CredibleMeds Known Risk for TdP in monograph; avoid combining with citalopram, escitalopram, haloperidol, ziprasidone, or sertindole.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Başlangıçta, 30. günde ve yılda bir (veya >100 mg/gün üzerinde daha sık) ZORUNLU EKG QTc izlemi önerilir.',
        'Mandatory baseline, day-30, and annual ECG QTc monitoring (more frequent if >100 mg/day or unexplained syncope).'
      ),
      clinicalReferences: ['FDA DailyMed: Methadone', 'ASAM OUD Guideline (2020)', 'CredibleMeds QT List'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  hydroxyzine: {
    cardiac: {
      qtcProlongation: b(
        'EMA/PRAC uyarısı: Doz bağımlı QTc uzaması ve Torsades de Pointes riski nedeniyle erişkinde maksimum 100 mg/gün tavanı uygulanır (yaşlıda 50 mg/gün); bilinen QTc uzaması olanlarda kontrendikedir.',
        'EMA/PRAC restriction: Dose-dependent QTc prolongation and TdP risk; maximum adult ceiling 100 mg/day (50 mg/day in older adults); contraindicated in known QT prolongation.'
      ),
      cardiacInteractions: b(
        'Sitalopram, essitalopram, ziprasidon, haloperidol veya diğer QTc uzatan ajanlarla birleştirilmemelidir.',
        'Do not combine with citalopram, escitalopram, ziprasidone, haloperidol, or other QTc-prolonging agents.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Bradikardi, elektrolit bozukluğu veya eşzamanlı QTc riski varsa EKG kontrolü önerilir.',
        'Check ECG if bradycardia, electrolyte abnormalities, or co-prescribed cardiac risk factors are present.'
      ),
      clinicalReferences: ['EMA PRAC Hydroxyzine Referral', 'TRPsikiyatri Monograph: Hydroxyzine'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  carbamazepine: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde CYP3A4 ile aktif metabolit karbamazepin-10,11-epokside metabolize olur; kronik kullanımda kendi yıkımını hızlandıran oto-indüksiyon geliştirir (yarı ömür 25–65 saatten 12–17 saate düşer).',
        'Metabolized via CYP3A4 to active carbamazepine-10,11-epoxide; exhibits auto-induction over 3–5 weeks (half-life drops from 25–65 h to 12–17 h).'
      ),
      cypPathways: b(
        'GÜÇLÜ CYP3A4, CYP2C9, CYP1A2 ve UGT İNDÜKLEYİCİSİDİR: klozapin, olanzapin, ketiapin, haloperidol, lurasidon, lamotrijin, oral kontraseptif ve DOAK düzeylerini belirgin düşürür.',
        'POTENT CYP3A4, CYP2C9, CYP1A2, and UGT INDUCER: markedly lowers levels of clozapine, olanzapine, quetiapine, lurasidone, lamotrigine, oral contraceptives, and DOACs.'
      ),
      activeMetabolites: b('Karbamazepin-10,11-epoksit (valproat epoksit hidrolazı inhibe ederek birikimine yol açabilir).', 'Carbamazepine-10,11-epoxide (accumulates when combined with valproate).'),
      hepaticDoseRestrictions: b(
        'Aktif karaciğer hastalığında kullanılmaz; tedavi sırasında anlamlı hepatit/transaminaz artışı gelişirse kesilir.',
        'Avoid in active liver disease; discontinue if progressive hepatotoxicity develops.'
      ),
      liverFunctionMonitoring: b(
        'Başlangıç ve periyodik KCFT, hemogram (CBC — agranülositoz/aplastik anemi kutu uyarısı!), serum Na+ (SIADH) ve gerektiğinde HLA-B*1502 taraması.',
        'Baseline and periodic LFTs, CBC (agranulocytosis/aplastic anemia boxed warning), serum Na+ (SIADH), and HLA-B*1502 screening in at-risk ancestry.'
      ),
      contraindications: b(
        'Kemik iliği depresyonu öyküsü, AV blok, MAOI kullanımı (14 gün) ve klozapin/lurasidon/nefazodon ile birlikte kullanım.',
        'History of bone marrow suppression, AV heart block, recent MAOI use, and co-administration with clozapine or lurasidone.'
      ),
      clinicalReferences: ['FDA DailyMed: Tegretol', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    cardiac: {
      prQrsConductionEffects: b(
        'AV iletim bloğu olan hastalarda kontrendikedir; bradiaritmi veya iletim gecikmesine yol açabilir.',
        'Contraindicated in atrioventricular (AV) block; may impair cardiac conduction.'
      ),
      clinicalReferences: ['FDA DailyMed: Tegretol'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  lamotrigine: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde başlıca UGT1A4 glukuronidasyonu ile inaktif metabolitlere dönüşür.',
        'Metabolized hepatically primarily via UGT1A4 glucuronidation to inactive conjugates.'
      ),
      cypPathways: b(
        'UGT1A4 üzerinden valproat yarı ömrü iki katına çıkarır (~60–70 saate uzar -> SJS/TEN riski); karbamazepin ve östrojen içeren KOK’lar yarı ömrü kısaltır.',
        'Valproate inhibits UGT1A4 and roughly doubles half-life (~60–70 h), raising SJS/TEN risk; carbamazepine and estrogen oral contraceptives accelerate clearance.'
      ),
      hepaticDoseRestrictions: b(
        'Doz önerileri hepatik yetmezlik derecesine, eşzamanlı ilaç etkileşimlerine ve güncel KÜB/FDA etiketine bağlıdır; tek bir renal veya hepatik doz kuralı tüm endikasyonlara genellenemez. Orta (Child-Pugh B) yetmezlikte ~%25, ağır (Child-Pugh C) yetmezlikte asit varsa ~%50–75 doz azaltımı uygulanır.',
        'Dose recommendations depend on hepatic impairment severity, interacting medications, and current prescribing information; do not generalize a single renal or hepatic rule to all indications. Typical label guidance reduces doses ~25% in Child-Pugh B and ~50% (up to ~75% with ascites) in Child-Pugh C.'
      ),
      liverFunctionMonitoring: b(
        'İlk 8–12 haftada deri/mukoza/ateş/lenfadenopati muayenesi (DRESS/SJS açısından) ve valproat/karbamazepin değişikliğinde doz revizyonu.',
        'Close skin/mucosal/lymphadenopathy surveillance during first 8–12 weeks (SJS/TEN/DRESS); adjust titration whenever valproate or inducers are added/stopped.'
      ),
      clinicalReferences: ['FDA DailyMed: Lamictal', 'DRUG_INTERACTIONS_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  desvenlafaxine: {
    renal: {
      renalElimination: b(
        'UGT glukuronidasyonu ve yaklaşık %45 oranında böbrekten değişmeden atılım (CYP2D6’dan bağımsızdır).',
        'UGT glucuronidation and ~45% excreted unchanged in urine (independent of CYP2D6).'
      ),
      renalDoseConsiderations: b(
        'Orta böbrek yetmezliğinde (CrCl 30–50 mL/dk) maks 50 mg/gün; ağır böbrek yetmezliğinde (CrCl <30 mL/dk) veya son dönem böbrek hastalığında maks 25 mg/gün veya gün aşırı 50 mg uygulanır.',
        'Moderate renal impairment (CrCl 30–50 mL/min): max 50 mg/day; severe renal impairment (CrCl <30 mL/min) or ESRD: max 25 mg/day or 50 mg every other day.'
      ),
      dialysisConsiderations: b('Hemodiyaliz sonrası ek doz verilmez.', 'Supplemental doses should not be given after dialysis.'),
      clinicalReferences: ['FDA DailyMed: Pristiq', 'TRPsikiyatri Monograph: Desvenlafaxine'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    cardiac: {
      bpAndOrthostaticEffects: b('Kan basıncı artışı açısından düzenli tansiyon takibi gerekir.', 'Monitor blood pressure prior to and periodically during treatment.'),
      clinicalReferences: ['FDA DailyMed: Pristiq'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  milnacipran: {
    renal: {
      renalElimination: b(
        'Karbamoyl glukuronidasyon (%20–30) ve çoğunlukla (%50–60) böbrekten değişmeden atılır; CYP450 etkileşimi minimaldir.',
        'Carbamoyl glucuronidation (20–30%) and ~50–60% excreted unchanged in urine; minimal CYP450 involvement.'
      ),
      renalDoseConsiderations: b(
        'Ağırlıklı böbrekten atıldığı için CrCl <50 mL/dk altında (özellikle ağır yetmezlikte %50 azaltım) doz ayarı şarttır.',
        'Requires dose reduction in renal impairment (particularly when CrCl <50 mL/min or severe renal dysfunction) due to predominant renal clearance.'
      ),
      clinicalReferences: ['FDA DailyMed: Savella', 'TRPsikiyatri Monograph: Milnacipran'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    cardiac: {
      heartRateEffects: b('Noradrenerjik baskınlık nedeniyle taşikardi ve kalp hızı artışı yapabilir.', 'May increase heart rate due to relatively prominent noradrenergic activity.'),
      bpAndOrthostaticEffects: b('Kan basıncı ve nabız düzenli izlenmelidir.', 'Monitor blood pressure and pulse periodically during therapy.'),
      clinicalReferences: ['TRPsikiyatri Monograph: Milnacipran'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  venlafaxine: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde CYP2D6 aracılığıyla aktif metaboliti O-desmetilvenlafaksine dönüşür.',
        'Metabolized in liver via CYP2D6 to active O-desmethylvenlafaxine.'
      ),
      activeMetabolites: b('O-desmetilvenlafaksin (yarı ömür ~11 saat).', 'O-desmethylvenlafaxine (half-life ~11 hours).'),
      hepaticDoseRestrictions: b(
        'Hafif-orta hepatik yetmezlikte total günlük doz genellikle %50 azaltılır (ağır yetmezlikte >%50 azaltım gerekebilir).',
        'Reduce total daily dose by ~50% in mild-to-moderate hepatic impairment (potentially >50% in severe impairment or cirrhosis).'
      ),
      clinicalReferences: ['FDA DailyMed: Effexor XR'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    cardiac: {
      qtcProlongation: b(
        'Yüksek dozlarda (>225–300 mg/gün) veya aşırı dozda QTc/QRS uzaması bildirilmiştir.',
        'QTc/QRS prolongation reported at higher doses (>225–300 mg/day) and in overdose.'
      ),
      bpAndOrthostaticEffects: b(
        'Özellikle ≥150–225 mg/gün dozlarda doz bağımlı diyastolik/sistolik hipertansiyon ve nabız artışı yapar.',
        'Dose-dependent blood pressure elevation and tachycardia, particularly at ≥150–225 mg/day.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Başlangıçta ve her doz artırımında kan basıncı/nabız; yüksek dozlarda EKG/QTc değerlendirmesi önerilir.',
        'Check blood pressure and pulse at baseline and every dose escalation; consider ECG/QTc at higher doses.'
      ),
      clinicalReferences: ['FDA DailyMed: Effexor XR', 'TRPsikiyatri Monograph: Venlafaxine'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  diazepam: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde CYP2C19 ve CYP3A4 aracılığıyla oksidatif N-demetilasyona uğrayarak uzun ömürlü aktif metabolitlere dönüşür.',
        'Oxidatively metabolized via hepatic CYP2C19 and CYP3A4 into long-acting active metabolites.'
      ),
      cypPathways: b('CYP2C19 ve CYP3A4 substratıdır.', 'CYP2C19 and CYP3A4 substrate.'),
      activeMetabolites: b(
        'Nordiazepam (yarı ömür 36–200 saat), temazepam ve oksazepam.',
        'Nordiazepam (desmethyldiazepam, half-life 36–200 h), temazepam, and oxazepam.'
      ),
      hepaticDoseRestrictions: b(
        'Siroz ve ağır karaciğer yetmezliğinde klirens belirgin düşer ve komayı tetikleyebilir; mümkünse "LOT" (lorazepam/oksazepam/temazepam) grubu tercih edilir.',
        'Clearance drops markedly in cirrhosis with severe accumulation risk; prefer glucuronidated "LOT" agents (lorazepam/oxazepam/temazepam).'
      ),
      encephalopathyAndSedation: b(
        'Karaciğer yetmezliğinde uzamış derin sedasyon, solunum depresyonu ve hepatik ensefalopati riski çok yüksektir.',
        'High risk of prolonged sedation, respiratory depression, and hepatic encephalopathy precipitation in liver disease.'
      ),
      clinicalReferences: ['RENAL_HEPATIC_DATA (TRPsikiyatri)', 'FDA DailyMed: Valium'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  xanomeline_trospium: {
    renal: {
      renalElimination: b(
        'Trospiyum klorür başlıca renal tübüler sekresyonla değişmeden atılır.',
        'Trospium chloride is eliminated primarily unchanged via renal tubular secretion.'
      ),
      renalDoseConsiderations: b(
        'Orta-ağır böbrek yetmezliğinde (eGFR <60 mL/dk) antimuskarinik yan etki riski nedeniyle önerilmez.',
        'Not recommended in moderate or severe renal impairment (eGFR <60 mL/min) due to elevated trospium exposure and anticholinergic risk.'
      ),
      clinicalReferences: ['FDA DailyMed: Cobenfy (Sept 2024)'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    hepatic: {
      hepaticMetabolism: b(
        'Ksanomelin karaciğerde CYP2D6 ve FMO (flavin içeren monooksijenaz) ile metabolize edilir.',
        'Xanomeline is metabolized hepatically via CYP2D6 and flavin-containing monooxygenases (FMO).'
      ),
      hepaticDoseRestrictions: b(
        'FDA etiketi uyarınca hafif hepatik yetmezlikte (Child-Pugh A) dahi önerilmez; orta ve ağır hepatik yetmezlikte (Child-Pugh B ve C) KONTRENDİKEDİR.',
        'Not recommended in mild hepatic impairment (Child-Pugh A); CONTRAINDICATED in moderate or severe hepatic impairment (Child-Pugh B/C).'
      ),
      liverFunctionMonitoring: b(
        'Başlangıçta ve düzenli aralıklarla AST/ALT/bilirubin ve biliyer semptom (sağ üst kadran ağrısı/ikter) taraması zorunludur.',
        'Mandatory baseline and periodic liver enzymes (AST/ALT/bilirubin) plus screening for biliary symptoms.'
      ),
      contraindications: b(
        'Orta-ağır hepatik yetmezlik, aktif biliyer/hepatik hastalık, üriner retansiyon, mide retansiyonu ve dar açılı glokom.',
        'Moderate-to-severe hepatic impairment, urinary retention, gastric retention, and untreated narrow-angle glaucoma.'
      ),
      clinicalReferences: ['FDA DailyMed: Cobenfy (2024)', 'EMERGENT-2 / EMERGENT-3 Trials'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    cardiac: {
      heartRateEffects: b('Muskarinik/trospiyum dengesi nedeniyle kalp hızında artış yapabilir.', 'May increase heart rate; monitor pulse during initiation and titration.'),
      bpAndOrthostaticEffects: b('Kan basıncında artış veya değişiklik açısından vital bulgu izlemi önerilir.', 'Monitor blood pressure and heart rate periodically per label.'),
      clinicalReferences: ['FDA DailyMed: Cobenfy (2024)'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  iloperidone: {
    cardiac: {
      qtcProlongation: b(
        'Orta-yüksek derecede QTc uzaması yapar (ziprasidona benzer düzeyde); EMA 2017’de QTc/yarar-risk dengesi nedeniyle onaylamamıştır.',
        'Produces clinically significant QTc prolongation (comparable to ziprasidone); EMA refused approval in 2017 citing QTc/arrhythmia concerns.'
      ),
      bpAndOrthostaticEffects: b(
        'Güçlü alfa-1 blokaj nedeniyle 1 mg BID’den yavaş titrasyon şarttır (>3 gün ara verilirse baştan titre edilir).',
        'Potent alpha-1 antagonism causes marked orthostatic hypotension; requires slow titration from 1 mg BID (retitrate if interrupted >3 days).'
      ),
      cardiacInteractions: b('QTc uzatan ilaçlarla (ziprasidon, pimozid, sotalol, amiodaron) kombinasyondan kaçınılır.', 'Avoid combining with other QTc-prolonging drugs or CYP2D6/3A4 inhibitors.'),
      ecgAndElectrolyteMonitoring: b('Başlangıçta ve doz artırımında EKG (QTc) ve ortostatik vital bulgular izlenir.', 'Baseline and titration ECG (QTc) plus orthostatic blood pressure monitoring required.'),
      clinicalReferences: ['FDA DailyMed: Fanapt', 'EMA Assessment Report (2017)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  chlorpromazine: {
    hepatic: {
      hepaticMetabolism: b('Karaciğerde CYP2D6, CYP1A2 ve CYP3A4 ile yoğun metabolize edilir.', 'Extensively metabolized in liver via CYP2D6, CYP1A2, and CYP3A4.'),
      hepatotoxicity: b('Klasik fenotiyazin kolestatik sarılık riski taşır.', 'Associated with classic phenothiazine cholestatic jaundice.'),
      liverFunctionMonitoring: b('Başlangıç ve takipte KCFT ve tam kan sayımı izlemi önerilir.', 'Monitor LFTs and CBC periodically.'),
      clinicalReferences: ['TRPsikiyatri Monograph: Chlorpromazine'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    cardiac: {
      qtcProlongation: b('Doz bağımlı QTc uzaması riski taşır.', 'Dose-dependent QTc prolongation risk.'),
      bpAndOrthostaticEffects: b('Belirgin alfa-1 blokajına bağlı şiddetli ortostatik hipotansiyon yapabilir.', 'Marked alpha-1 blockade causing prominent orthostatic hypotension.'),
      ecgAndElectrolyteMonitoring: b('Yatarak ve ayakta kan basıncı ile EKG (QTc) takibi önerilir.', 'Monitor supine/standing blood pressure and ECG (QTc).'),
      clinicalReferences: ['TRPsikiyatri Monograph: Chlorpromazine'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  donepezil: {
    cardiac: {
      prQrsConductionEffects: b(
        'Vagotonik kolinerjik etkiyle sinoatriyal/AV iletim bloğu, bradikardi ve senkop riski taşır (hasta sinüs sendromunda özel dikkat).',
        'Vagotonic cholinergic effects can cause sinus bradycardia, SA/AV conduction blocks, and syncope (caution in sick sinus syndrome).'
      ),
      heartRateEffects: b('Bradikardi riski; beta-blokörlerle aditif etki gösterebilir.', 'Monitor for bradycardia, particularly with concomitant beta-blockers or rate-limiting agents.'),
      ecgAndElectrolyteMonitoring: b('Başlangıç nabız ve iletim öyküsü; bradikardi/senkopta EKG değerlendirmesi.', 'Baseline heart rate and conduction history; ECG evaluation if bradycardia or syncope occurs.'),
      clinicalReferences: ['FDA DailyMed: Aricept', 'TRPsikiyatri Monograph: Donepezil'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  atomoxetine: {
    hepatic: {
      hepaticMetabolism: b('Karaciğerde başlıca CYP2D6 ile 4-hidroksiatomoksetine metabolize olur.', 'Metabolized in liver primarily by CYP2D6.'),
      cypPathways: b('Fluoksetin, paroksetin veya bupropion plazma düzeyini 3–5 kat yükseltir (doz azaltımı gerekir).', 'Strong CYP2D6 inhibitors (fluoxetine, paroxetine, bupropion) increase exposure 3–5-fold; reduce atomoxetine dose per label.'),
      hepaticDoseRestrictions: b('Orta (Child-Pugh B) hepatik yetmezlikte başlangıç/hedef doz %50, ağır yetmezlikte (Child-Pugh C) %25 düzeyine düşürülür.', 'Reduce initial and target doses to 50% in moderate (Child-Pugh B) and 25% in severe (Child-Pugh C) hepatic impairment.'),
      hepatotoxicity: b('Nadir ağır karaciğer hasarı/sarılık bildirilmiştir; sarılık veya koyu idrarda DERHAL kesilir.', 'Rare severe liver injury reported; discontinue permanently if jaundice or laboratory liver injury develops.'),
      clinicalReferences: ['FDA DailyMed: Strattera', 'TRPsikiyatri Monograph: Atomoxetine'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    cardiac: {
      heartRateEffects: b('Kan basıncı ve kalp hızında hafif-orta artış yapabilir; ciddi yapısal kalp hastalığı/aritmi öyküsünde kaçınılır.', 'May elevate heart rate and blood pressure; avoid in severe structural cardiac defects or serious arrhythmias.'),
      ecgAndElectrolyteMonitoring: b('Başlangıç ve periyodik kan basıncı ile nabız ölçümü.', 'Baseline and periodic blood pressure and heart rate monitoring.'),
      clinicalReferences: ['FDA DailyMed: Strattera'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  prazosin: {
    cardiac: {
      bpAndOrthostaticEffects: b(
        'İlk doz ortostatik hipotansiyonu ve senkop riski taşır (yalnızca yatarken alınmalı ve hasta hemen uzanmalıdır). PDE-5 inhibitörleriyle aditif hipotansiyon riski yüksektir.',
        'First-dose orthostatic hypotension and syncope risk (take at bedtime immediately before lying down). Marked additive hypotension with PDE-5 inhibitors.'
      ),
      ecgAndElectrolyteMonitoring: b('Her doz artışında yatarak-ayakta kan basıncı izlenir.', 'Check supine and standing blood pressure with every dose titration.'),
      clinicalReferences: ['FDA DailyMed: Minipress', 'VA/DoD PTSD Guideline (2023)'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  trazodone: {
    cardiac: {
      qtcProlongation: b('Özellikle yüksek dozlarda veya aşırı dozda QTc uzaması ve nadir Torsades de Pointes bildirilmiştir.', 'QTc prolongation and rare Torsades de Pointes reported, particularly in overdose or pre-existing cardiac disease.'),
      bpAndOrthostaticEffects: b('Alfa-1 blokajına bağlı ortostatik hipotansiyon ve senkop (yaşlıda düşme riski).', 'Orthostatic hypotension and syncope via alpha-1 blockade, particularly in older adults.'),
      ecgAndElectrolyteMonitoring: b('Kardiyak ritim bozukluğu veya koroner hastalık öyküsünde bazal EKG ve kan basıncı kontrolü.', 'Baseline ECG and orthostatic vitals in patients with arrhythmias or cardiovascular disease.'),
      clinicalReferences: ['FDA DailyMed: Desyrel / Trazodone'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  guanfacine: {
    renal: {
      renalDoseConsiderations: b('Ağır böbrek yetmezliğinde veya diyalizde düşük uçtan başlanıp yavaş titre edilmesi önerilir.', 'Initiate at the lower end of dosing and titrate cautiously in severe renal impairment.'),
      clinicalReferences: ['FDA DailyMed: Intuniv'],
      flags: { doseAdjustment: true, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    },
    hepatic: {
      hepaticMetabolism: b('Karaciğerde CYP3A4 ile metabolize edilir.', 'Metabolized hepatically via CYP3A4.'),
      cypPathways: b('Güçlü CYP3A4 inhibitörleri dozu %50 azaltmayı, indükleyiciler artırmayı gerektirebilir.', 'Strong CYP3A4 inhibitors require ~50% dose reduction per label.'),
      clinicalReferences: ['FDA DailyMed: Intuniv'],
      flags: { doseAdjustment: true, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    },
    cardiac: {
      heartRateEffects: b('Alfa-2A agonizmine bağlı bradikardi yapabilir.', 'Dose-dependent bradycardia via central alpha-2A agonism.'),
      bpAndOrthostaticEffects: b('Hipotansiyon ve senkop; ani kesilirse rebound hipertansiyon gelişeceğinden her 3–7 günde en fazla 1 mg azaltılarak kesilir.', 'Hypotension and syncope; taper by no more than 1 mg every 3–7 days to avoid rebound hypertension.'),
      clinicalReferences: ['FDA DailyMed: Intuniv'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  clonidine: {
    renal: {
      renalElimination: b('~%50 karaciğer, ~%50 böbrekten değişmeden atılır; böbrek yetmezliğinde yarı ömür uzar.', 'Approx. 50% hepatic metabolism and 50% unchanged renal excretion; half-life prolongs in renal impairment.'),
      renalDoseConsiderations: b('Böbrek yetmezliğinde düşük başlangıç dozuyla başlanır.', 'Start with lower doses in renal impairment.'),
      clinicalReferences: ['FDA DailyMed: Catapres / Kapvay'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    cardiac: {
      prQrsConductionEffects: b('Beta-blokörlerle kombinasyonda aşırı bradikardi ve AV iletim bloğu riski artar.', 'Additive bradycardia and AV conduction block risk when combined with beta-blockers.'),
      bpAndOrthostaticEffects: b('Hipotansiyon ve ani kesimde şiddetli rebound hipertansiyon riski taşır.', 'Hypotension and severe rebound hypertension upon abrupt discontinuation.'),
      clinicalReferences: ['FDA DailyMed: Kapvay'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  buprenorphine: {
    hepatic: {
      hepaticMetabolism: b('Karaciğerde CYP3A4 (aktif norbuprenorfin) ve UGT1A1/1A3 ile metabolize edilir.', 'Metabolized via CYP3A4 (to active norbuprenorphine) and UGT1A1/1A3.'),
      hepaticDoseRestrictions: b('Orta-ağır hepatik yetmezlikte nalokson komponentinin klirensi bozulduğundan sabit buprenorfin/nalokson kombinasyonu yerine uzman gözetiminde monobuprenorfin tercih edilir.', 'In moderate-to-severe hepatic impairment, naloxone clearance falls disproportionately; specialist protocols favor buprenorphine monoproduct with lower starting doses.'),
      liverFunctionMonitoring: b('Başlangıçta ve düzenli karaciğer enzimleri (LFT) izlenir.', 'Baseline and periodic liver function tests (LFTs) required.'),
      clinicalReferences: ['FDA DailyMed: Suboxone', 'ASAM OUD Guideline (2020)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  paroxetine: {
    renal: {
      renalDoseConsiderations: b('Ağır böbrek yetmezliğinde (CrCl <30 mL/dk) başlangıç 10 mg/gün, maks 40 mg/gün önerilir.', 'In severe renal impairment (CrCl <30 mL/min), start at 10 mg/day with max 40 mg/day per prescribing information.'),
      clinicalReferences: ['FDA DailyMed: Paxil'],
      flags: { doseAdjustment: true, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    },
    hepatic: {
      hepaticMetabolism: b('Karaciğerde yoğun CYP2D6 metabolizması (non-lineer farmakokinetik: yüksek dozda kendi metabolizmasını inhibe eder).', 'Extensive hepatic CYP2D6 metabolism with non-linear saturation kinetics.'),
      cypPathways: b('Çok güçlü CYP2D6 inhibitörüdür (tamoksifen kullananlarda endoksifen oluşumunu azalttığından kaçınılır; atomoksetin/risperidon düzeyini artırır).', 'Potent CYP2D6 inhibitor (avoid with tamoxifen; increases atomoxetine, risperidone, and TCA exposure).'),
      hepaticDoseRestrictions: b('Ağır hepatik yetmezlikte başlangıç 10 mg/gün, maks 40 mg/gün ile sınırlandırılır.', 'Severe hepatic impairment: initiate at 10 mg/day, max 40 mg/day per label.'),
      clinicalReferences: ['FDA DailyMed: Paxil', 'CPIC Tamoxifen Guideline (2018)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  fluoxetine: {
    hepatic: {
      hepaticMetabolism: b('Karaciğerde CYP2D6/2C19/2C9/3A4 ile uzun ömürlü aktif metabolit norfluoksetine dönüşür.', 'Hepatically metabolized to active norfluoxetine (half-life 4–16 days).'),
      cypPathways: b('Güçlü CYP2D6 ve orta CYP2C19 inhibitörüdür; yıkama (washout) süresi MAOI öncesi ≥5–6 haftadır.', 'Strong CYP2D6 and moderate CYP2C19 inhibitor; requires ≥5-week washout before MAOIs.'),
      activeMetabolites: b('Norfluoksetin (yarı ömür 4–16 gün).', 'Norfluoxetine (half-life 4–16 days).'),
      hepaticDoseRestrictions: b('Sirozda fluoksetin ve norfluoksetin yarı ömrü belirgin uzadığından daha düşük veya gün aşırı doz uygulanır.', 'Clearance decreases substantially in cirrhosis; use lower or less frequent dosing.'),
      clinicalReferences: ['FDA DailyMed: Prozac', 'NHS SPS Switching Guidance'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  sertraline: {
    hepatic: {
      hepaticMetabolism: b('Karaciğerde çoklu CYP (2B6, 2C19, 2D6, 3A4, 2C9) yollarıyla metabolize edilir.', 'Metabolized hepatically via CYP2B6, CYP2C19, CYP2D6, CYP3A4, and CYP2C9.'),
      hepaticDoseRestrictions: b('Hafif hepatik yetmezlikte daha düşük veya daha seyrek doz; orta-ağır hepatik yetmezlikte genellikle önerilmez veya dikkatle düşürülür.', 'Use lower or less frequent doses in mild hepatic impairment; generally avoid or substantially reduce in moderate-to-severe hepatic disease.'),
      clinicalReferences: ['FDA DailyMed: Zoloft'],
      flags: { doseAdjustment: true, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    }
  },

  fluvoxamine: {
    hepatic: {
      hepaticMetabolism: b('Karaciğerde CYP2D6 ve CYP1A2 ile metabolize olur.', 'Metabolized in liver via CYP2D6 and CYP1A2.'),
      cypPathways: b('Çok güçlü CYP1A2 ve güçlü CYP2C19 inhibitörüdür; klozapin/olanzapin/teofilin/agomelatin/duloksetin ile kritik etkileşimler yapar.', 'Very potent CYP1A2 and strong CYP2C19 inhibitor; critical interactions with clozapine, olanzapine, duloxetine, and agomelatine (contraindicated).'),
      hepaticDoseRestrictions: b('Hepatik yetmezlikte klirens azaldığından düşük başlangıç dozu ve yavaş titrasyon uygulanır.', 'Decreased clearance in hepatic impairment; initiate at low dose and titrate slowly.'),
      contraindications: b('Agomelatin, tizanidin, ramelteon ve alosetron ile eşzamanlı kullanımı kontrendikedir.', 'Contraindicated with agomelatine, tizanidine, ramelteon, and alosetron.'),
      clinicalReferences: ['FDA DailyMed: Luvox', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  mirtazapine: {
    renal: {
      renalDoseConsiderations: b('Orta-ağır böbrek yetmezliğinde (CrCl <40 mL/dk) klirens ~%30–50 azalabileceğinden düşük dozla yavaş titrasyon önerilir.', 'Clearance reduced ~30–50% in moderate-to-severe renal impairment (CrCl <40 mL/min); titrate cautiously.'),
      clinicalReferences: ['FDA DailyMed: Remeron'],
      flags: { doseAdjustment: true, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    },
    hepatic: {
      hepaticMetabolism: b('Karaciğerde CYP1A2, CYP2D6 ve CYP3A4 ile metabolize olur.', 'Metabolized in liver via CYP1A2, CYP2D6, and CYP3A4.'),
      hepaticDoseRestrictions: b('Hepatik yetmezlikte klirens ~%30 azaldığından düşük doz ve dikkatli titrasyon gerekir.', 'Clearance decreases ~30% in hepatic impairment; use lower starting doses and cautious titration.'),
      clinicalReferences: ['FDA DailyMed: Remeron'],
      flags: { doseAdjustment: true, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    }
  },

  bupropion: {
    renal: {
      renalDoseConsiderations: b('Böbrek yetmezliğinde aktif metabolitler (hidroksibupropion) birikebileceğinden düşük sıklık/doz ve nöbet riski izlemi önerilir.', 'Active metabolites accumulate in renal impairment; reduce dose/frequency and monitor seizure risk closely.'),
      clinicalReferences: ['FDA DailyMed: Wellbutrin XL'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    },
    hepatic: {
      hepaticMetabolism: b('Karaciğerde CYP2B6 ile aktif hidroksibupropiona dönüşür; CYP2D6’yı güçlü inhibe eder.', 'Metabolized via CYP2B6 to active hydroxybupropion; strong CYP2D6 inhibitor.'),
      cypPathways: b('CYP2B6 substratı ve güçlü CYP2D6 inhibitörü.', 'CYP2B6 substrate and strong CYP2D6 inhibitor.'),
      activeMetabolites: b('Hidroksibupropion, treohidrobupropion, eritrohidrobupropion (yarı ömür 20–37 saat).', 'Hydroxybupropion, threohydrobupropion, and erythrohydrobupropion (20–37 h half-life).'),
      hepaticDoseRestrictions: b('Ağır hepatik sirozda maksimum 150 mg gün aşırı (veya 75 mg/gün IR) ile sınırlandırılır; hafif-orta yetmezlikte doz/sıklık düşürülür.', 'In severe hepatic cirrhosis, cap at 150 mg every other day (or 75 mg/day IR); use reduced frequency/dose in mild-to-moderate hepatic impairment.'),
      clinicalReferences: ['FDA DailyMed: Wellbutrin XL', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    cardiac: {
      bpAndOrthostaticEffects: b('Başlangıç ve doz artırımında hipertansiyon gelişebileceğinden kan basıncı izlenir.', 'Monitor blood pressure at baseline and dose escalations due to potential hypertension.'),
      clinicalReferences: ['FDA DailyMed: Wellbutrin XL'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  vortioxetine: {
    hepatic: {
      hepaticMetabolism: b('Karaciğerde başlıca CYP2D6 (ayrıca CYP3A4/2C9/2C19) ve alkol dehidrogenaz ile metabolize olur.', 'Hepatically metabolized primarily via CYP2D6 (plus CYP3A4/2C9/2C19).'),
      cypPathways: b('Güçlü CYP2D6 inhibitörleri (fluoksetin, paroksetin, bupropion) ile maksimum 10 mg/gün ile sınırlandırılır; güçlü CYP indükleyicilerle mümkünse kaçınılır.', 'Cap at max 10 mg/day with strong CYP2D6 inhibitors (fluoxetine, paroxetine, bupropion); consider dose adjustment or avoidance with strong CYP inducers.'),
      clinicalReferences: ['FDA DailyMed: Trintellix', 'CYP_MATRIX_DATA (TRPsikiyatri)'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  topiramate: {
    renal: {
      renalElimination: b('Karaciğerde az metabolize olur; yaklaşık %70’i böbrekten değişmeden atılır.', 'Minimally metabolized in liver; ~70% excreted unchanged in urine.'),
      renalDoseConsiderations: b('Orta-ağır böbrek yetmezliğinde (CrCl <70 mL/dk) olağan başlangıç ve idame dozunun %50 azaltılması önerilir.', 'In moderate-to-severe renal impairment (CrCl <70 mL/min), reduce usual starting and maintenance doses by 50%.'),
      nephrotoxicity: b('Karbonik anhidraz inhibisyonuna bağlı metabolik asidoz ve nefrolitiyazis (böbrek taşı) riski taşır; bol hidrasyon gerekir.', 'Carbonic anhydrase inhibition carries risk of metabolic acidosis and nephrolithiasis; maintain adequate hydration.'),
      labMonitoring: b('Serum bikarbonat, böbrek taşı öyküsü ve renal fonksiyon takibi.', 'Monitor serum bicarbonate, kidney stone risk, and renal function.'),
      clinicalReferences: ['FDA DailyMed: Topamax', 'TRPsikiyatri Monograph: Topiramate'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  oxcarbazepine: {
    renal: {
      renalElimination: b('Aktif metabolit MHD (10-monohidroksi türevi) başlıca böbrekten atılır.', 'Active metabolite MHD (10-monohydroxy derivative) is eliminated mainly via the kidneys.'),
      renalDoseConsiderations: b('Ağır böbrek yetmezliğinde (CrCl <30 mL/dk) başlangıç dozu %50 düşürülür (300 mg/gün) ve yanıt görülene dek yavaş titre edilir.', 'In severe renal impairment (CrCl <30 mL/min), initiate at half the usual starting dose (300 mg/day) and titrate slowly.'),
      clinicalReferences: ['FDA DailyMed: Trileptal', 'TRPsikiyatri Monograph: Oxcarbazepine'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: false }
    }
  },

  cariprazine: {
    renal: {
      renalDoseConsiderations: b(
        'Hafif-orta böbrek yetmezliğinde (CrCl ≥30 mL/dk) rutin doz ayarı genellikle gerekmez; ağır böbrek yetmezliğinde (CrCl <30 mL/dk) çalışılmamış olduğundan kullanımı önerilmez / kaçınılır (TR/EMA KÜB ve FDA ürün bilgisi kontrol edilmelidir).',
        'Routine adjustment is generally not required in mild-to-moderate renal impairment (CrCl >=30 mL/min); not recommended / avoid in severe renal impairment (CrCl <30 mL/min) due to lack of pharmacokinetic evaluation.'
      ),
      crclEgfrRequirements: b(
        'Başlangıç öncesi CrCl değerlendirmesi yapılır; CrCl <30 mL/dk altında kaçınılır.',
        'Assess baseline CrCl; avoid use below CrCl <30 mL/min per prescribing information.'
      ),
      clinicalReferences: ['FDA DailyMed: Vraylar (Cariprazine)', 'EMA SmPC: Reagila', 'TRPsikiyatri Monograph: Cariprazine'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    },
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğerde başlıca CYP3A4 (minör CYP2D6) aracılığıyla aktif metabolitler desmetilkariprazin (DCAR) ve didesmetilkariprazine (DDCAR) metabolize edilir.',
        'Metabolized hepatically primarily via CYP3A4 (minor CYP2D6) to active desmethylcariprazine (DCAR) and didesmethylcariprazine (DDCAR).'
      ),
      cypPathways: b(
        'CYP3A4 ana substratıdır: Güçlü CYP3A4 inhibitörleri ile doz azaltımı/kısıtlama gerekir; güçlü CYP3A4 indükleyicileri ile birlikte kullanımı önerilmez veya kaçınılır (EMA/TR KÜB kontrol edilmelidir).',
        'Primary CYP3A4 substrate: requires dose modification or restriction with strong CYP3A4 inhibitors; avoid co-administration with strong CYP3A4 inducers per labeling.'
      ),
      activeMetabolites: b(
        'Didesmetilkariprazin (DDCAR) yarı ömrü 1–3 haftadır; yan etkiler (ör. akatizi) ve plazma değişimleri doz değişiminden haftalar sonra ortaya çıkabilir.',
        'Didesmethylcariprazine (DDCAR) has a terminal half-life of 1–3 weeks; adverse effects (e.g., akathisia) and exposure shifts may emerge weeks after dose changes.'
      ),
      hepaticDoseRestrictions: b(
        'Hafif-orta hepatik yetmezlikte (Child-Pugh A–B) rutin doz değişikliği genellikle önerilmez; ağır hepatik yetmezlikte (Child-Pugh C) çalışılmadığından kullanımı önerilmez / kaçınılır.',
        'Generally no adjustment in mild-to-moderate hepatic impairment (Child-Pugh A–B); not recommended / avoid in severe hepatic impairment (Child-Pugh C).'
      ),
      liverFunctionMonitoring: b(
        'Çok uzun DDCAR yarı ömrü nedeniyle doz değişikliği veya kesilme sonrası da birkaç hafta klinik yanıt ve akatizi/EPS izlemi sürdürülür; eşzamanlı CYP3A4 etkileşimleri denetlenir.',
        'Due to prolonged DDCAR persistence, monitor clinically for delayed akathisia/EPS for several weeks after changes; audit CYP3A4 co-medications.'
      ),
      clinicalReferences: ['FDA DailyMed: Vraylar (Cariprazine)', 'EMA SmPC: Reagila', 'TRPsikiyatri Monograph: Cariprazine'],
      flags: { doseAdjustment: true, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  },

  methylphenidate: {
    hepatic: {
      hepaticMetabolism: b(
        'Karaciğer ve dokularda başlıca karboksilesteraz 1 (CES1A1) aracılığıyla inaktif ritalinik aside hidrolize edilir; CYP450 enzimleri üzerinden anlamlı metabolizmaya uğramaz.',
        'Hydrolyzed primarily by carboxylesterase 1 (CES1A1) to inactive ritalinic acid; minimal CYP450 enzymatic involvement.'
      ),
      cypPathways: b(
        'Klasik CYP450 substratı değildir (CYP450 indüksiyonu veya inhibisyonu beklenmez); ancak alkol bazı uzatılmış salım kapsül formülasyonlarının salım profilini bozabilir.',
        'Minimal CYP450 involvement; however, ethanol can alter release kinetics of certain modified-release capsule formulations.'
      ),
      clinicalReferences: ['FDA DailyMed: Concerta / Ritalin (Methylphenidate)', 'TRPsikiyatri Monograph: Methylphenidate'],
      flags: { doseAdjustment: false, enhancedMonitoring: false, contraindicatedOrRestricted: false }
    },
    cardiac: {
      heartRateEffects: b(
        'Sempatomimetik etkiyle kalp hızında ortalama hafif-orta artış (~3–6 atım/dk veya duyarlı bireylerde daha belirgin taşikardi) yapabilir.',
        'Sympathomimetic stimulation commonly produces mild-to-moderate heart rate increases.'
      ),
      bpAndOrthostaticEffects: b(
        'Kan basıncında artış yapabilir; ağır hipertansiyon, semptomatik kardiyovasküler hastalık, ileri arteriyoskleroz, feokromositoma, hipertiroidi ve son 14 günde MAOI kullanımında KONTRENDİKEDİR.',
        'Can elevate blood pressure; CONTRAINDICATED in severe hypertension, symptomatic cardiovascular disease, hyperthyroidism, pheochromocytoma, and within 14 days of MAOI therapy.'
      ),
      myocarditisCardiomyopathyWarnings: b(
        'Yapısal kalp anomalisi, kardiyomiyopati veya ciddi ritim bozukluğu olan hastalarda ani ölüm ve ciddi kardiyak olay uyarısı nedeniyle kullanım öncesi kardiyovasküler değerlendirme şarttır.',
        'Screen for structural cardiac abnormalities, cardiomyopathy, or serious arrhythmias before prescribing due to sudden death and serious cardiovascular event warnings.'
      ),
      ecgAndElectrolyteMonitoring: b(
        'Başlangıçta ayrıntılı kardiyak öykü (ailede ani ölüm, yapısal kalp hastalığı, hipertansiyon), bazal ve periyodik kan basıncı ile nabız ölçümü; risk varsa EKG / kardiyoloji konsültasyonu.',
        'Obtain baseline cardiovascular history (including family history of sudden death or structural heart disease) and monitor blood pressure and heart rate at baseline and periodically.'
      ),
      clinicalReferences: ['FDA DailyMed: Concerta / Ritalin (Methylphenidate)', 'NICE NG87 ADHD Guideline', 'TRPsikiyatri Monograph: Methylphenidate'],
      flags: { doseAdjustment: false, enhancedMonitoring: true, contraindicatedOrRestricted: true }
    }
  }
};

// Regulatory updates extracted strictly from verified entries in researchHubData.ts,
// clinicalTablesData.ts (CLOZAPINE_ANC_PROTOCOL), and medicationsData.ts.
export interface VerifiedRegulatoryUpdate {
  id: string;
  authority: 'FDA' | 'EMA' | 'MHRA' | 'TİTCK';
  authorities: ('FDA' | 'EMA' | 'MHRA' | 'TİTCK')[];
  affectedMedication: BilingualString;
  medicationId?: string;
  decisionDate: BilingualString;
  sortDateIso?: string;
  clinicalRelevance: BilingualString;
  source: {
    label: string;
    url?: string;
  };
  supportingTrial?: {
    label: string;
    url?: string;
  };
}

export const VERIFIED_REGULATORY_UPDATES: VerifiedRegulatoryUpdate[] = [
  {
    id: 'reg-dextromethorphan-bupropion',
    authority: 'FDA',
    authorities: ['FDA'],
    affectedMedication: {
      tr: 'Dekstrometorfan / Bupropion (AXS-05)',
      en: 'Dextromethorphan / Bupropion (AXS-05)'
    },
    medicationId: 'dextromethorphan_bupropion',
    decisionDate: {
      tr: 'Nisan 2026 (Alzheimer Ajitasyonu) · 2022 (MDB FDA Onayı)',
      en: 'April 2026 (Alzheimer’s Agitation) · 2022 (MDD FDA Approval)'
    },
    sortDateIso: '2026-04',
    clinicalRelevance: {
      tr: 'NMDA antagonisti + CYP2D6 inhibitör kombinasyonu olarak ABD FDA onaylıdır; EMA ve TİTCK onayı henüz bulunmamaktadır. Nöbet öyküsü, yeme bozukluğu ve MAOI kontrendikasyonları geçerlidir.',
      en: 'FDA-approved oral NMDA antagonist + CYP2D6 inhibitor combination; currently unapproved by EMA or TİTCK. Contraindicated in seizure history, eating disorders, and recent MAOI use.'
    },
    source: {
      label: 'FDA DailyMed Prescribing Information: Auvelity'
    },
    supportingTrial: {
      label: 'GEMINI Phase 3 Trial (Iosifescu et al., 2022)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/35649167/'
    }
  },
  {
    id: 'reg-clozapine-2025',
    authority: 'FDA',
    authorities: ['FDA', 'EMA', 'MHRA', 'TİTCK'],
    affectedMedication: {
      tr: 'Klozapin — REMS ve ANC İzlem Güncellemeleri',
      en: 'Clozapine — REMS & ANC Monitoring Updates'
    },
    medicationId: 'clozapine',
    decisionDate: {
      tr: '13 Haziran 2025 (FDA) · Eylül 2025 (EMA PRAC/CHMP DHPC)',
      en: 'June 13, 2025 (FDA) · September 2025 (EMA PRAC/CHMP DHPC)'
    },
    sortDateIso: '2025-09',
    clinicalRelevance: {
      tr: 'ABD FDA merkezi REMS programını sonlandırmıştır; EMA PRAC/CHMP Eylül 2025 DHPC güncellemesi nötropeni gelişmeyen hastalarda uzun dönem ANC sıklığını azaltmıştır. Buna karşın tüm bölgelerde rutin hematolojik izlem ve TİTCK/MHRA yerel kuralları bağımsız geçerliliğini korur.',
      en: 'US FDA retired the centralized REMS registry; EMA PRAC/CHMP September 2025 DHPC reduced long-term ANC frequency in patients without prior neutropenia. Routine ANC surveillance and independent national MHRA/TİTCK schedules remain mandatory.'
    },
    source: {
      label: 'FDA Clozapine REMS Update (June 2025) · EMA PRAC/CHMP DHPC (Sept 2025)'
    }
  },
  {
    id: 'reg-lecanemab-2025',
    authority: 'FDA',
    authorities: ['FDA', 'EMA', 'MHRA'],
    affectedMedication: {
      tr: 'Lekanemab (Erken Alzheimer Hastalığı)',
      en: 'Lecanemab (Early Alzheimer’s Disease)'
    },
    medicationId: 'lecanemab',
    decisionDate: {
      tr: '28 Ağustos 2025 (FDA MRG Güvenlik Güncellemesi) · Nisan 2025 (EMA)',
      en: 'August 28, 2025 (FDA MRI Safety Update) · April 2025 (EMA)'
    },
    sortDateIso: '2025-08',
    clinicalRelevance: {
      tr: 'FDA 28 Ağustos 2025 etiketi 3. infüzyon öncesi ek MRG izlemini (ARIA-E tespiti için) zorunlu tutmuştur ve APOE4 homozigotlarına danışmanlıkla izin verir; EMA (Nisan 2025) ve MHRA ise APOE4 ≤1 kopya ile sınırlandırmıştır.',
      en: 'FDA August 28, 2025 label update added pre-3rd-infusion MRI monitoring for early ARIA-E detection while allowing APOE4 homozygotes with counseling; EMA (April 2025) and MHRA restrict indication to APOE4 ≤1 allele.'
    },
    source: {
      label: 'FDA Drug Safety Communication (Aug 28, 2025) · EMA Leqembi Assessment (Apr 2025)'
    },
    supportingTrial: {
      label: 'CLARITY AD Phase 3 Trial (van Dyck et al., NEJM 2023)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/36449413/'
    }
  },
  {
    id: 'reg-zuranolone-2025',
    authority: 'MHRA',
    authorities: ['FDA', 'MHRA', 'EMA'],
    affectedMedication: {
      tr: 'Zuranolon (Postpartum Depresyon)',
      en: 'Zuranolone (Postpartum Depression)'
    },
    medicationId: 'zuranolone',
    decisionDate: {
      tr: 'Ağustos 2025 (MHRA) · 2025 (EC/EMA) · 2023 (FDA Schedule IV)',
      en: 'August 2025 (MHRA) · 2025 (EC/EMA) · 2023 (FDA Schedule IV)'
    },
    sortDateIso: '2025-08',
    clinicalRelevance: {
      tr: '14 günlük oral GABA-A pozitif allosterik modülatör kürü olarak postpartum depresyonda onaylanmıştır (SKYLARK Faz 3). FDA tarafından genel majör depresif bozukluk için onaylanmamıştır; alım sonrası en az 12 saat araç kullanmama kutu uyarısı taşır.',
      en: 'Approved as a 14-day oral course for postpartum depression (SKYLARK Phase 3). Not approved by FDA for general MDD; carries a 12-hour driving impairment boxed warning.'
    },
    source: {
      label: 'FDA Zurzuvae PI · MHRA Public Assessment Report (Aug 2025)'
    },
    supportingTrial: {
      label: 'SKYLARK Phase 3 Trial (Deligiannidis et al., Am J Psychiatry 2023)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/37491938/'
    }
  },
  {
    id: 'reg-donanemab-2025',
    authority: 'EMA',
    authorities: ['FDA', 'MHRA', 'EMA'],
    affectedMedication: {
      tr: 'Donanemab (Erken Semptomatik Alzheimer)',
      en: 'Donanemab (Early Symptomatic Alzheimer’s)'
    },
    medicationId: 'donanemab',
    decisionDate: {
      tr: '2025 (EMA / MHRA APOE4 Kısıtlı Onay) · 2024 (FDA)',
      en: '2025 (EMA / MHRA APOE4-Restricted Approval) · 2024 (FDA)'
    },
    sortDateIso: '2025-07',
    clinicalRelevance: {
      tr: 'Amiloid plak temizliğine dayalı sınırlı süreli tedavi protokolüyle onaylanmıştır (TRAILBLAZER-ALZ 2). EMA ve MHRA etiketleri ARIA riski nedeniyle APOE4 ≤1 kopya taşıyıcılarıyla sınırlandırılmıştır.',
      en: 'Approved with limited-duration dosing upon amyloid plaque clearance (TRAILBLAZER-ALZ 2). EMA and MHRA approvals restrict use to patients with ≤1 APOE4 copy to mitigate ARIA risk.'
    },
    source: {
      label: 'FDA Kisunla PI (2024) · EMA / MHRA Assessment (2025)'
    },
    supportingTrial: {
      label: 'TRAILBLAZER-ALZ 2 Phase 3 Trial (Sims et al., JAMA 2023)',
      url: 'https://pubmed.ncbi.nlm.nih.gov/37459141/'
    }
  },
  {
    id: 'reg-brexanolone-withdrawal-2025',
    authority: 'FDA',
    authorities: ['FDA'],
    affectedMedication: {
      tr: 'Breksanolon (Zulresso IV)',
      en: 'Brexanolone (Zulresso IV)'
    },
    medicationId: 'brexanolone',
    decisionDate: {
      tr: '2025 (Ticari Kullanımdan Çekilme) · 2019 (FDA Onayı)',
      en: '2025 (Commercial Discontinuation) · 2019 (FDA Approval)'
    },
    sortDateIso: '2025-01',
    clinicalRelevance: {
      tr: 'Postpartum depresyonda 60 saatlik IV infüzyon ve REMS aşırı sedasyon izlemi gereksinimi nedeniyle yerini pratikte oral zuranolona bırakmış ve 2025’te ticari olarak pazardan çekilmiştir.',
      en: 'Required 60-hour inpatient IV infusion under REMS sedation monitoring; commercially discontinued in 2025 following transition to oral zuranolone.'
    },
    source: {
      label: 'FDA DailyMed Historical Record · TRPsikiyatri Monograph: Brexanolone'
    }
  },
  {
    id: 'reg-xanomeline-2024',
    authority: 'FDA',
    authorities: ['FDA', 'EMA', 'TİTCK'],
    affectedMedication: {
      tr: 'Ksanomelin / Trospiyum (KarXT)',
      en: 'Xanomeline / Trospium (KarXT)'
    },
    medicationId: 'xanomeline_trospium',
    decisionDate: {
      tr: 'Eylül 2024 (FDA Onayı)',
      en: 'September 2024 (FDA Approval)'
    },
    sortDateIso: '2024-09',
    clinicalRelevance: {
      tr: 'Erişkin şizofrenide D2 blokajı içermeyen ilk M1/M4 muskarinik agonist olarak FDA onayı aldı (EMERGENT-2 ve EMERGENT-3). EMA ve TİTCK ruhsat süreçleri henüz tamamlanmamıştır; hafif hepatik yetmezlikte dahi önerilmez, orta-ağırda kontrendikedir.',
      en: 'First FDA-approved non-D2 M1/M4 muscarinic agonist for adult schizophrenia (EMERGENT-2 & EMERGENT-3). Not yet approved by EMA or TİTCK; contraindicated in moderate/severe hepatic impairment and not recommended in mild hepatic impairment.'
    },
    source: {
      label: 'FDA Approval Announcement & Cobenfy PI (Sept 2024)',
      url: 'https://www.fda.gov/drugs/news-events-human-drugs/fda-approves-drug-new-mechanism-action-treat-schizophrenia'
    },
    supportingTrial: {
      label: 'EMERGENT-2 & EMERGENT-3 Phase 3 Trials (Kaul et al., 2024)'
    }
  },
  {
    id: 'reg-lykos-mdma-crl-2024',
    authority: 'FDA',
    authorities: ['FDA'],
    affectedMedication: {
      tr: 'MDMA Yardımlı Psikoterapi (TSSB Başvurusu)',
      en: 'MDMA-Assisted Psychotherapy (PTSD NDA)'
    },
    medicationId: 'mdma',
    decisionDate: {
      tr: '9 Ağustos 2024 (FDA Tam Yanıt Mektubu — CRL)',
      en: 'August 9, 2024 (FDA Complete Response Letter — CRL)'
    },
    sortDateIso: '2024-08',
    clinicalRelevance: {
      tr: 'FDA, fonksiyonel körlemenin bozulması, psikoterapi standardizasyonu, kardiyovasküler/suistimal güvenlik verileri ve bir ek Faz 3 çalışması gereksinimi nedeniyle TSSB onayını reddetmiştir; ruhsatlı bir klinik tedavi değildir.',
      en: 'FDA declined approval pending an additional Phase 3 trial, citing functional unblinding, psychotherapy standardization challenges, and cardiovascular/abuse safety gaps; remains unapproved.'
    },
    source: {
      label: 'FDA Complete Response Letter & Psychopharmacologic Drugs Advisory Committee (Aug 2024)',
      url: 'https://www.fda.gov/drugs/news-events-human-drugs/fda-advisory-committee-meetings'
    }
  },
  {
    id: 'reg-valproate-ppp',
    authority: 'EMA',
    authorities: ['EMA', 'TİTCK', 'MHRA', 'FDA'],
    affectedMedication: {
      tr: 'Valproat (Sodyum Valproat / Divalproeks)',
      en: 'Valproate (Sodium Valproate / Divalproex)'
    },
    medicationId: 'valproate',
    decisionDate: {
      tr: 'Ocak 2024 (MHRA <55 Yaş Kısıtlaması) · EMA / TİTCK Gebelik Önleme Programı',
      en: 'January 2024 (MHRA <55y Two-Specialist Rule) · EMA / TİTCK Pregnancy Prevention Program'
    },
    sortDateIso: '2024-01',
    clinicalRelevance: {
      tr: 'EMA/TİTCK doğurganlık çağındaki kadınlarda gebelik önleme programını ve erkeklerde güncel paternal risk kapsamında ≥3 ay kontrasepsiyon/sperm bağışı yasağını uygular; MHRA <55 yaş kadın ve erkek başlangıçlarında iki uzman imzası şartı arar.',
      en: 'EMA and TİTCK enforce strict pregnancy prevention in women of childbearing potential and precautionary ≥3-month male contraception guidance; MHRA requires two-specialist sign-off under age 55. Contraindicated in active hepatic disease.'
    },
    source: {
      label: 'EMA PRAC Valproate Review · MHRA Drug Safety Update (2024) · FDA Depakote Boxed Warning'
    }
  },
  {
    id: 'reg-citalopram-escitalopram-qtc',
    authority: 'EMA',
    authorities: ['FDA', 'EMA', 'MHRA', 'TİTCK'],
    affectedMedication: {
      tr: 'Sitalopram & Essitalopram — QTc Doz Tavanları',
      en: 'Citalopram & Escitalopram — QTc Dose Ceilings'
    },
    medicationId: 'citalopram',
    decisionDate: {
      tr: 'FDA/EMA/MHRA/TİTCK Yerleşik Güvenlik Kısıtlaması',
      en: 'Established FDA/EMA/MHRA/TİTCK Safety Restriction'
    },
    sortDateIso: '2011-10',
    clinicalRelevance: {
      tr: 'Sitalopram >40 mg/gün dozları kontrendikedir (>60 yaş veya CYP2C19 yavaş metabolize edici/hepatik yetmezlikte maks 20 mg/gün). Essitalopramda >65 yaş ve hepatik yetmezlik için EMA/TR tavanı 10 mg/gündür.',
      en: 'Citalopram >40 mg/day is contraindicated (max 20 mg/day in >60 years, hepatic impairment, or CYP2C19 inhibition). Escitalopram EMA/TR ceiling is 10 mg/day in >65 years or hepatic impairment.'
    },
    source: {
      label: 'FDA Celexa Safety Communication · EMA/MHRA Cipralex & Cipramil SmPC'
    }
  }
];

export interface EvidenceSummaryCard {
  id: string;
  topicTag: BilingualString;
  clinicalQuestion: BilingualString;
  availableFindings: BilingualString;
  evidenceType: BilingualString;
  importantLimitations: BilingualString;
  clinicalImplications: BilingualString;
  references: string[];
  linkedStudyId?: string;
  linkedGuidelineId?: string;
  linkedMedicationIds?: string[];
}

export const EVIDENCE_SUMMARY_CARDS: EvidenceSummaryCard[] = [
  {
    id: 'es-lithium-bipolar-maintenance',
    topicTag: { tr: 'Duygudurum · Bipolar I/II', en: 'Mood · Bipolar Maintenance' },
    clinicalQuestion: {
      tr: 'Bipolar I bozukluk idamesinde lityum monoterapisi, valproat monoterapisi ve lityum+valproat kombinasyonunun uzun dönem nüks önleme farkı nedir?',
      en: 'How do lithium monotherapy, valproate monotherapy, and lithium-plus-valproate compare for long-term relapse prevention in Bipolar I?'
    },
    availableFindings: {
      tr: 'BALANCE (330 hasta, 2 yıl açık etiketli RKÇ): Lityum + valproat kombinasyonu ve lityum monoterapisi, yeni duygudurum atağı veya hastane yatışı açısından valproat monoterapisinden üstün bulunmuştur (HR 0.59 kombinasyon vs valproat; HR 0.71 lityum vs valproat).',
      en: 'BALANCE (n=330, 24-month open-label RCT): Lithium plus valproate and lithium monotherapy both outperformed valproate monotherapy for preventing relapse or hospitalization (HR 0.59 combo vs valproate; HR 0.71 lithium vs valproate).'
    },
    evidenceType: { tr: 'Çok Merkezli Pragmatik RKÇ (BALANCE)', en: 'Multicenter Pragmatic RCT (BALANCE)' },
    importantLimitations: {
      tr: 'Açık etiketli tasarım (tedavi körlemesi yok) ve lityum ile kombinasyon arasındaki farkın küçük-orta kalması; ayrıca doğurganlık çağındaki bireylerde valproat kısıtlamaları ve lityumun renal/tiroid izlem yükü karar sürecini etkiler.',
      en: 'Open-label design without participant/clinician blinding; modest absolute difference between combination and lithium alone; renal/thyroid surveillance and teratogenic restrictions strongly govern real-world choice.'
    },
    clinicalImplications: {
      tr: 'CANMAT/ISBD ve NICE kılavuzlarında lityum altın standart idame ajanı konumunu korur; 12 saatlik trough düzeyi ve eGFR/TSH izlemi zorunludur.',
      en: 'Supports lithium as first-line maintenance anchor in CANMAT/ISBD and NICE guidelines, requiring structured 12-hour trough TDM and renal/thyroid monitoring.'
    },
    references: ['Geddes JR et al. Lancet (BALANCE, 2010)', 'CANMAT/ISBD Bipolar Guidelines', 'TRPsikiyatri: Lithium Protocol'],
    linkedStudyId: 'balance-geddes-2010',
    linkedGuidelineId: 'bipolar-disorder-guideline',
    linkedMedicationIds: ['lithium', 'valproate']
  },
  {
    id: 'es-ketamine-vs-ect-trd',
    topicTag: { tr: 'Girişimsel · Dirençli Depresyon', en: 'Interventional · TRD' },
    clinicalQuestion: {
      tr: 'Psikotik olmayan tedaviye dirençli majör depresyonda IV ketamin, EKT’ye kıyasla eşdeğer etkinlik (non-inferiority) sağlar mı?',
      en: 'Is intravenous ketamine non-inferior to electroconvulsive therapy (ECT) in non-psychotic treatment-resistant depression?'
    },
    availableFindings: {
      tr: 'ELEKT-D (403 hasta): 3 haftada IV ketamin kolunda yanıt oranı %55.4, EKT kolunda %41.2 bulunmuş ve psikotik olmayan seçilmiş ayaktan ağırlıklı örneklemde non-inferiority kriteri karşılanmıştır.',
      en: 'ELEKT-D (n=403): Three-week treatment response was 55.4% with IV ketamine vs. 41.2% with ECT, meeting non-inferiority criteria in selected non-psychotic predominantly outpatients.'
    },
    evidenceType: { tr: 'Açık Etiketli Non-Inferiority RKÇ (ELEKT-D)', en: 'Open-Label Non-Inferiority RCT (ELEKT-D)' },
    importantLimitations: {
      tr: 'Körleme yapılamaması, psikotik depresyon ve ağır akut intihar/katatoni olgularının dışlanması, başlangıçta sağ unilateral EKT ağırlığı ve uzun dönem nüks verilerinin sınırlı olması.',
      en: 'Unblinded design, exclusion of psychotic depression and severe acute suicidality/catatonia, predominance of RUL-ECT, and limited long-term durability beyond acute phase.'
    },
    clinicalImplications: {
      tr: 'EKT şiddetli/psikotik depresyon, katatoni ve acil intihar krizinde altın standarttır; psikotik olmayan dirençli ayaktan olgularda ketamin/esketamin kanıta dayalı bir alternatif oluşturabilir.',
      en: 'ECT remains irreplaceable in psychotic depression, catatonia, and acute suicidal crisis; IV ketamine offers a validated alternative in selected non-psychotic TRD.'
    },
    references: ['Anand A et al. NEJM (ELEKT-D, 2023)', 'CANMAT MDD Guidelines'],
    linkedStudyId: 'elekt-d-ketamine-vs-ect',
    linkedGuidelineId: 'mdd-guideline',
    linkedMedicationIds: ['racemic_ketamine', 'esketamine']
  },
  {
    id: 'es-karxt-schizophrenia',
    topicTag: { tr: 'Psikoz · Muskarinik Agonizm', en: 'Psychosis · Muscarinic Agonism' },
    clinicalQuestion: {
      tr: 'Ksanomelin-trospiyum (KarXT), D2 reseptör blokajı olmaksızın akut şizofreni psikozunda semptom yükünü azaltır mı?',
      en: 'Does xanomeline-trospium (KarXT) reduce acute schizophrenia symptoms without direct dopamine D2 receptor blockade?'
    },
    availableFindings: {
      tr: 'EMERGENT-2 (n=252) ve EMERGENT-3 (n=256): 5 haftalık Faz 3 çalışmalarda PANSS toplam skorunda plaseboya göre anlamlı iyileşme sağlamış (~8.4–9.6 puan fark), tipik D2 kaynaklı EPS, prolaktin artışı veya belirgin kilo alımı görülmemiştir.',
      en: 'EMERGENT-2 (n=252) and EMERGENT-3 (n=256): Significant 5-week PANSS total score reductions over placebo (~8.4–9.6 points) without D2-mediated EPS, hyperprolactinemia, or notable short-term weight gain.'
    },
    evidenceType: { tr: 'İki Çift Kör Faz 3 RKÇ (EMERGENT-2/3)', en: 'Two Double-Blind Phase 3 RCTs (EMERGENT-2/3)' },
    importantLimitations: {
      tr: 'Kısa (5 haftalık) akut faz süresi, diğer aktif antipsikotiklerle birebir karşılaştırma eksikliği, kolinerjik GI yan etkiler ve hepatik/renal kontrendikasyonlar.',
      en: 'Short 5-week acute efficacy window, lack of head-to-head active comparator trials, gastrointestinal cholinergic adverse effects, and strict hepatic/renal exclusions.'
    },
    clinicalImplications: {
      tr: 'FDA onaylı olmakla birlikte EMA/TİTCK onayı beklenmektedir; uygulanırken aç karnına alım, bazal/periyodik KCFT ve üriner retansiyon taraması gerekir.',
      en: 'FDA-approved (pending EMA/TİTCK); requires fasting administration, baseline/periodic liver enzymes, and screening for urinary or biliary contraindications.'
    },
    references: ['Kaul I et al. Lancet (2024)', 'Kaul I et al. JAMA Psychiatry (2024)', 'FDA DailyMed: Cobenfy'],
    linkedStudyId: 'emergent-2-karxt',
    linkedGuidelineId: 'schizophrenia-guideline',
    linkedMedicationIds: ['xanomeline_trospium']
  },
  {
    id: 'es-clozapine-catie-cutlass',
    topicTag: { tr: 'Psikoz · Dirençli Şizofreni', en: 'Psychosis · Treatment-Resistant Schizophrenia' },
    clinicalQuestion: {
      tr: 'İki yeterli antipsikotik denemesine yanıt vermeyen şizofrenide klozapin diğer atipik ajanlara kıyasla ne ölçüde üstündür?',
      en: 'How does clozapine compare with other atypical antipsychotics in schizophrenia after inadequate response to prior trials?'
    },
    availableFindings: {
      tr: 'CATIE Faz 2E (n=99) çalışmasında klozapine geçilen grupta herhangi bir nedenle tedaviyi bırakma süresi diğer atipiklere kıyasla belirgin daha uzun bulunmuştur (medyan 10.5 ay vs 2.7–3.3 ay). CUtLASS 1 birinci basamakta FGA/SGA maliyet-etkinliğinin benzer olduğunu göstermiştir.',
      en: 'CATIE Phase 2E (n=99) demonstrated significantly longer time to discontinuation for any cause with clozapine compared to switching to another second-generation antipsychotic (median 10.5 vs. 2.7–3.3 months).'
    },
    evidenceType: { tr: 'Pragmatik Çok Fazlı RKÇ (CATIE / CUtLASS)', en: 'Pragmatic Multi-Phase RCTs (CATIE / CUtLASS)' },
    importantLimitations: {
      tr: 'Klozapin kolunun açık etiketli olması ve agranülositoz, miyokardit, ileus, metabolik sendrom ve CYP1A2 etkileşimleri nedeniyle yoğun güvenlik izlemi gerektirmesi.',
      en: 'Open-label clozapine arm in CATIE 2E; substantial monitoring burden for agranulocytosis, myocarditis, paralytic ileus, metabolic risk, and CYP1A2 interactions.'
    },
    clinicalImplications: {
      tr: 'APA, NICE ve WFSBP kılavuzlarında tedaviye dirençli şizofrenide gecikmeden klozapin başlanması güçlü kanıtla desteklenir; ilk 4–8 haftada miyokardit ve düzenli ANC takibi zorunludur.',
      en: 'Supports timely clozapine initiation in treatment-resistant schizophrenia across APA, NICE, and WFSBP guidelines with mandatory ANC and early myocarditis surveillance.'
    },
    references: ['Lieberman JA et al. NEJM (CATIE, 2005)', 'McEvoy JP et al. Am J Psychiatry (CATIE 2E, 2006)', 'Jones PB et al. Arch Gen Psychiatry (CUtLASS, 2006)'],
    linkedStudyId: 'catie-lieberman-2005',
    linkedGuidelineId: 'schizophrenia-guideline',
    linkedMedicationIds: ['clozapine', 'olanzapine', 'risperidone', 'quetiapine']
  },
  {
    id: 'es-cpic-ssri-pgx',
    topicTag: { tr: 'Farmakogenomik · CYP2C19/CYP2D6', en: 'Pharmacogenomics · CYP2C19/2D6' },
    clinicalQuestion: {
      tr: 'CYP2C19 ve CYP2D6 genotipleri sitalopram, essitalopram, sertralin, paroksetin ve fluvoksamin dozlamasını nasıl yönlendirir?',
      en: 'How do CYP2C19 and CYP2D6 phenotypes guide dosing of citalopram, escitalopram, sertraline, paroxetine, and fluvoxamine?'
    },
    availableFindings: {
      tr: 'CPIC 2023 Güncellemesi: CYP2C19 yavaş metabolize edicilerde sitalopram/essitalopram için QTc/yan etki riski nedeniyle alternatif SSRI veya %50 başlangıç/idame doz azaltımı; ultra-hızlılarda alternatif ajan; CYP2D6 yavaş metabolize edicilerde paroksetin için alternatif veya %50 azaltım önerilir.',
      en: 'CPIC 2023 Guideline: Recommends alternative SSRIs or 50% dose reduction for citalopram/escitalopram in CYP2C19 poor metabolizers (due to QTc/exposure risk) and for paroxetine in CYP2D6 poor metabolizers.'
    },
    evidenceType: { tr: 'Uluslararası Konsensüs Kılavuzu (CPIC 2023)', en: 'International Pharmacogenomics Guideline (CPIC 2023)' },
    importantLimitations: {
      tr: 'Genotip testleri rutin tanısal zorunluluk değildir ve eşlik eden ilaç etkileşimleri (fenokopi, örn. omeprazol/bupropion/fluoksetin) klinik yanıtı genotipten bağımsız değiştirebilir.',
      en: 'Genotyping is not universally required before routine SSRI initiation; co-medications causing phenoconversion (e.g., omeprazole, bupropion) can alter phenotype clinically.'
    },
    clinicalImplications: {
      tr: 'Kardiyak QTc eşikleri, ileri yaş, hepatik yetmezlik ve CYP inhibitör etkileşimleri genotip bilgisinden bağımsız olarak mutlaka kontrol edilmelidir.',
      en: 'Clinical QTc ceilings, hepatic status, and CYP2C19/CYP2D6 drug interactions remain essential regardless of whether genotyping is available.'
    },
    references: ['Bousman CA et al. Clin Pharmacol Ther (CPIC SSRI, 2023)', 'TRPsikiyatri: CYP450 Matrix'],
    linkedStudyId: 'cpic-ssri-pgx-2023',
    linkedMedicationIds: ['citalopram', 'escitalopram', 'sertraline', 'paroxetine', 'fluvoxamine']
  },
  {
    id: 'es-ad-combined-pediatric-adolescent',
    topicTag: { tr: 'Çocuk & Ergen · Depresyon & OKB', en: 'Child & Adolescent · MDD & OCD' },
    clinicalQuestion: {
      tr: 'Ergen majör depresyonu (TADS) ve pediyatrik OKB’de (POTS) BDT + SSRI kombinasyonunun tek başına ilaç veya terapiye üstünlüğü nedir?',
      en: 'Does combined CBT plus SSRI outperform monotherapy in adolescent MDD (TADS) and pediatric OCD (POTS)?'
    },
    availableFindings: {
      tr: 'TADS (n=439, 12 hafta): Fluoksetin + BDT (%71 yanıt), tek başına fluoksetin (%60.6), tek başına BDT (%43.2) ve plaseboya (%34.8) göre en yüksek yanıtı sağlamıştır. POTS (n=112): Sertralin + BDT kombinasyonu (%53.6 remisyon) tek başına BDT (%39.3) ve tek başına sertraline (%21.4) üstün bulunmuştur.',
      en: 'TADS (n=439): Fluoxetine + CBT achieved 71.0% response vs. fluoxetine alone (60.6%), CBT alone (43.2%), and placebo (34.8%). POTS (n=112): Sertraline + CBT achieved 53.6% remission vs. CBT alone (39.3%) and sertraline alone (21.4%).'
    },
    evidenceType: { tr: 'NIMH Çok Merkezli RKÇ’ler (TADS & POTS)', en: 'NIMH Multicenter RCTs (TADS & POTS)' },
    importantLimitations: {
      tr: 'TADS akut kolunda yalnızca kombinasyon grubunun körlenememesi; SSRI’larda ≤24 yaş intihar düşüncesi artışı açısından FDA Kutu Uyarısı nedeniyle erken dönem yakın izlem zorunluluğu.',
      en: 'Combined arm in TADS was unblinded; early treatment monitoring for suicidality remains mandatory under the boxed warning for adolescents and young adults ≤24 years.'
    },
    clinicalImplications: {
      tr: 'Orta-ağır ergen depresyonu ve pediyatrik OKB’de kanıta dayalı psikoterapi (BDT/ERP) ile onaylı SSRI kombinasyonu en yüksek remisyon şansını sunar.',
      en: 'Supports pairing evidence-based CBT/ERP with approved SSRIs in moderate-to-severe pediatric depression and OCD while maintaining close safety follow-up.'
    },
    references: ['March J et al. JAMA (TADS, 2004)', 'Pediatric OCD Treatment Study Team. JAMA (POTS, 2004)'],
    linkedStudyId: 'tads-march-2004',
    linkedMedicationIds: ['fluoxetine', 'sertraline']
  },
  {
    id: 'es-semaglutide-aud-2025',
    topicTag: { tr: 'Metabolik · Bağımlılık Araştırması', en: 'Metabolic · Addiction Research' },
    clinicalQuestion: {
      tr: 'GLP-1 reseptör agonisti semaglutidin alkol kullanım bozukluğundaki güncel Faz 2 klinik kanıtı nedir ve rutinde yeri var mıdır?',
      en: 'What does current Phase 2 evidence show for semaglutide in alcohol use disorder, and is it ready for routine prescribing?'
    },
    availableFindings: {
      tr: 'Hendershot ve ark. (JAMA Psychiatry 2025, n=48, 9 haftalık Faz 2 RKÇ): Düşük doz semaglutid içme günlerinde alınan alkol miktarını ve haftalık aşermeyi plaseboya kıyasla anlamlı azaltmıştır.',
      en: 'Hendershot et al. (JAMA Psychiatry 2025, n=48, 9-week Phase 2 RCT): Low-dose semaglutide reduced drinks per drinking day and weekly alcohol craving compared with placebo.'
    },
    evidenceType: { tr: 'Küçük Ölçekli Faz 2 Çift Kör RKÇ', en: 'Small Phase 2 Double-Blind RCT' },
    importantLimitations: {
      tr: 'Küçük örneklem (n=48), kısa 9 haftalık takip, seçilmiş ayaktan gönüllü popülasyon ve alkol kullanım bozukluğu için FDA/EMA/TİTCK onayının bulunmaması.',
      en: 'Small sample size (n=48), brief 9-week duration, outpatient volunteer sample, and absence of FDA/EMA/TİTCK regulatory approval for AUD.'
    },
    clinicalImplications: {
      tr: 'Alkol kullanım bozukluğunda birinci sıra kanıta dayalı farmakoterapiler naltrekson ve akamprosattır; semaglutid şu aşamada araştırma bulgusu niteliğindedir.',
      en: 'First-line AUD pharmacotherapy remains naltrexone or acamprosate; semaglutide remains investigational rather than a standard psychiatric prescription.'
    },
    references: ['Hendershot CS et al. JAMA Psychiatry (2025)'],
    linkedStudyId: 'hendershot-semaglutide-aud-2025',
    linkedMedicationIds: ['acamprosate', 'naltrexone', 'disulfiram']
  },
  {
    id: 'es-zuranolone-ppd',
    topicTag: { tr: 'Perinatal · Nörosteroid', en: 'Perinatal · Neurosteroid' },
    clinicalQuestion: {
      tr: 'Oral zuranolon (14 günlük kür) şiddetli postpartum depresyonda hızlı remisyon sağlar mı?',
      en: 'Does a 14-day course of oral zuranolone produce rapid symptom reduction in severe postpartum depression?'
    },
    availableFindings: {
      tr: 'SKYLARK Faz 3 RKÇ (n=196): Günde 50 mg akşam yağlı öğünle 14 gün uygulanan zuranolon, 15. günde HAMD-17 skorunda plaseboya kıyasla anlamlı düşüş sağlamış (-15.6 vs -11.6) ve etki 3. günden itibaren başlamıştır.',
      en: 'SKYLARK Phase 3 RCT (n=196): Oral zuranolone 50 mg nightly with fat-containing food for 14 days reduced HAMD-17 significantly by Day 15 (-15.6 vs -11.6) with onset by Day 3.'
    },
    evidenceType: { tr: 'Faz 3 Çift Kör RKÇ (SKYLARK)', en: 'Phase 3 Double-Blind RCT (SKYLARK)' },
    importantLimitations: {
      tr: '45. gün sonrası uzun dönem nüks verilerinin sınırlılığı, günlük sedasyon ve alım sonrası en az 12 saat araç kullanma yasağı, emzirmede süt geçişi ve CYP3A4 etkileşimleri.',
      en: 'Limited follow-up beyond Day 45, somnolence and mandatory 12-hour driving restriction, limited lactation transfer data, and CYP3A4 metabolism.'
    },
    clinicalImplications: {
      tr: 'Postpartum depresyonda hızlı etki gereken seçilmiş olgularda yeni bir seçenektir; Türkiye erişim durumu doğrulanmalı ve güvenlik/araç kısıtlamaları danışılmalıdır.',
      en: 'Provides a rapid-acting option for severe postpartum depression where approved; counsel strictly on CNS sedation, 12-hour driving prohibition, and lactation.'
    },
    references: ['Deligiannidis KM et al. Am J Psychiatry (SKYLARK, 2023)', 'FDA DailyMed: Zurzuvae', 'ACOG CPG No. 5 (2023)'],
    linkedStudyId: 'skylark-zuranolone-ppd',
    linkedMedicationIds: ['zuranolone']
  }
];

const GENERIC_ORGAN_REF_TITLES = new Set<string>([
  'fda',
  'ema',
  'mhra',
  'titck',
  'ti̇tck',
  'who',
  'nice',
  'apa',
  'canmat',
  'wfsbp',
  'bap',
  'asam',
  'cpic',
  'fda dailymed',
  'dailymed',
  'ema smpc',
  'tr küb',
  'tr kub',
  'maudsley',
  'maudsley prescribing guidelines',
  'stahl',
  "stahl's prescriber's guide",
  'crediblemeds',
  'crediblemeds qt list',
  'trpsikiyatri monograph'
]);

export function isSpecificOrganCitation(ref: string): boolean {
  const clean = ref.trim();
  if (!clean) return false;
  const lower = clean.toLowerCase();
  if (GENERIC_ORGAN_REF_TITLES.has(lower)) return false;
  if (clean.length < 6) return false;
  // Requires drug/section/guideline/table specificity (colon, identifier, year, or multi-term title)
  return /[:()]|\b(?:19|20)\d{2}\b|\b(?:ng|cg)\d{2,3}\b|\bdoi\b|\bpmid\b|\bdata\b/i.test(clean);
}

export function buildOrganVerificationMeta(
  dataAvailable: boolean,
  refs?: string[]
): OrganVerificationMeta {
  const nonEmptyRefs = (refs || []).map((r) => r.trim()).filter(Boolean);
  const hasSpecificRef = nonEmptyRefs.some((r) => isSpecificOrganCitation(r));
  return {
    dataAvailable,
    bibliographicMatched: dataAvailable && hasSpecificRef,
    primarySourceReviewed: false,
    clinicianSignoff: false,
    genericReferenceOnly: dataAvailable && nonEmptyRefs.length > 0 && !hasSpecificRef
  };
}

export function getOrganPrescribingProfile(
  medId: string,
  organ: PrescribingOrganTab
): RenalOrganData | HepaticOrganData | CardiacOrganData {
  const entry = VERIFIED_ORGAN_PROFILES[medId];
  const emptyFlags = { doseAdjustment: false, enhancedMonitoring: false, contraindicatedOrRestricted: false };
  if (organ === 'renal') {
    if (!entry?.renal) {
      return {
        hasVerifiedData: false,
        hasOrganData: false,
        verificationMeta: buildOrganVerificationMeta(false),
        flags: emptyFlags
      };
    }
    const meta = buildOrganVerificationMeta(true, entry.renal.clinicalReferences);
    return { hasVerifiedData: true, hasOrganData: true, verificationMeta: meta, ...entry.renal };
  }
  if (organ === 'hepatic') {
    if (!entry?.hepatic) {
      return {
        hasVerifiedData: false,
        hasOrganData: false,
        verificationMeta: buildOrganVerificationMeta(false),
        flags: emptyFlags
      };
    }
    const meta = buildOrganVerificationMeta(true, entry.hepatic.clinicalReferences);
    return { hasVerifiedData: true, hasOrganData: true, verificationMeta: meta, ...entry.hepatic };
  }
  if (!entry?.cardiac) {
    return {
      hasVerifiedData: false,
      hasOrganData: false,
      verificationMeta: buildOrganVerificationMeta(false),
      flags: emptyFlags
    };
  }
  const meta = buildOrganVerificationMeta(true, entry.cardiac.clinicalReferences);
  return { hasVerifiedData: true, hasOrganData: true, verificationMeta: meta, ...entry.cardiac };
}

export function getMedicationSafetySummary(medId: string): {
  hasAnyOrganData: boolean;
  verifiedOrgans: PrescribingOrganTab[];
  doseAdjustment: boolean;
  enhancedMonitoring: boolean;
  contraindicatedOrRestricted: boolean;
} {
  const entry = VERIFIED_ORGAN_PROFILES[medId];
  if (!entry) {
    return {
      hasAnyOrganData: false,
      verifiedOrgans: [],
      doseAdjustment: false,
      enhancedMonitoring: false,
      contraindicatedOrRestricted: false
    };
  }
  const verifiedOrgans: PrescribingOrganTab[] = [];
  if (entry.renal) verifiedOrgans.push('renal');
  if (entry.hepatic) verifiedOrgans.push('hepatic');
  if (entry.cardiac) verifiedOrgans.push('cardiac');

  const flagsList = [entry.renal?.flags, entry.hepatic?.flags, entry.cardiac?.flags].filter(
    (f): f is NonNullable<typeof f> => Boolean(f)
  );

  return {
    hasAnyOrganData: verifiedOrgans.length > 0,
    verifiedOrgans,
    doseAdjustment: flagsList.some((f) => f.doseAdjustment),
    enhancedMonitoring: flagsList.some((f) => f.enhancedMonitoring),
    contraindicatedOrRestricted: flagsList.some((f) => f.contraindicatedOrRestricted)
  };
}

export function getMedicationOrganStatus(
  medId: string,
  organ: PrescribingOrganTab
): OrganVerificationStatus {
  const prof = getOrganPrescribingProfile(medId, organ);
  if (prof.hasOrganData) {
    if (prof.verificationMeta.primarySourceReviewed && prof.verificationMeta.clinicianSignoff) {
      return 'primary_source_verified';
    }
    // Generic regulator/guideline title alone or uncited record remains organ_info_available.
    return prof.verificationMeta.bibliographicMatched ? 'source_listed' : 'organ_info_available';
  }
  const summary = getMedicationSafetySummary(medId);
  return summary.hasAnyOrganData ? 'clinical_review_pending' : 'info_unavailable';
}

export function getMedicationAtcCode(medId: string): string | undefined {
  const med = MEDICATIONS_DATA.find((m) => m.id === medId) as (Medication & { atcCode?: string }) | undefined;
  return med?.atcCode;
}

export function getOrganSourceMetadata(
  medId: string,
  organ: PrescribingOrganTab
): SourceMetadata[] {
  const prof = getOrganPrescribingProfile(medId, organ);
  if (!prof.hasVerifiedData) return [];
  const refs = (prof as { clinicalReferences?: string[] }).clinicalReferences || [];
  return refs.map((title) => {
    const isLabel = /\b(FDA|DailyMed|EMA|SmPC|MHRA|TİTCK|TITCK|KÜB)\b/i.test(title);
    const isGuideline = /\b(Guideline|EXTRIP|CPIC|APA|NICE|CANMAT|ASAM|AGNP|Maudsley|NHS)\b/i.test(title);
    const isTable = /\b(RENAL_HEPATIC_DATA|QTC_RISK_DATA|CYP_MATRIX_DATA)\b/i.test(title);
    const sourceType: SourceMetadata['sourceType'] = isLabel
      ? 'regulatory_label'
      : isGuideline
      ? 'guideline'
      : isTable
      ? 'clinical_table'
      : 'monograph';
    const jurisdiction = /\bFDA|DailyMed\b/i.test(title)
      ? 'US'
      : /\bEMA|MHRA\b/i.test(title)
      ? 'EU/UK'
      : /\bTİTCK|TITCK|KÜB\b/i.test(title)
      ? 'TR'
      : undefined;
    return {
      title,
      sourceType,
      jurisdiction
    };
  });
}

export const CANDIDATE_VALIDATION_TABLE_04: CandidateValidationRow[] =
  buildCandidateValidationTable04((medicationId, organ) =>
    Boolean(VERIFIED_ORGAN_PROFILES[medicationId]?.[organ])
  );

export type { CandidateDisposition, CandidateValidationRow, CandidateValidationSummary04 };

export function getCandidateOrganProfile(
  medId: string,
  organ: PrescribingOrganTab
): CandidateValidationRow | undefined {
  return CANDIDATE_VALIDATION_TABLE_04.find(
    (row) =>
      row.medicationId === medId &&
      row.organ === organ &&
      row.disposition === 'accepted_as_source_supported_candidate'
  );
}

export function hasCandidateOrganData(medId: string, organ: PrescribingOrganTab): boolean {
  return Boolean(getCandidateOrganProfile(medId, organ));
}

export function getCandidateValidationSummary04(): CandidateValidationSummary04 {
  const byDisposition: Record<CandidateDisposition, number> = {
    accepted_as_source_supported_candidate: 0,
    needs_review: 0,
    conflicts_with_existing: 0,
    source_unavailable: 0,
    duplicate: 0,
    rejected: 0
  };
  const byOrgan: Record<PrescribingOrganTab, number> = {
    renal: 0,
    hepatic: 0,
    cardiac: 0
  };
  const meds = new Set<string>();
  for (const row of CANDIDATE_VALIDATION_TABLE_04) {
    byDisposition[row.disposition] += 1;
    byOrgan[row.organ] += 1;
    meds.add(row.medicationId);
  }
  return {
    totalCandidates: CANDIDATE_VALIDATION_TABLE_04.length,
    uniqueMedications: meds.size,
    byDisposition,
    byOrgan
  };
}

export function getOrganCoverageCounts(): {
  totalLibrary: number;
  anyOrganCount: number;
  renalCount: number;
  hepaticCount: number;
  cardiacCount: number;
  curatedTotalProfiles: number;
  candidateProfileCount: number;
  candidateMedicationCount: number;
  combinedAnyOrganCount: number;
  combinedRenalCount: number;
  combinedHepaticCount: number;
  combinedCardiacCount: number;
  totalStructuredProfiles: number;
} {
  let anyOrganCount = 0;
  let renalCount = 0;
  let hepaticCount = 0;
  let cardiacCount = 0;
  let combinedAnyOrganCount = 0;
  let combinedRenalCount = 0;
  let combinedHepaticCount = 0;
  let combinedCardiacCount = 0;

  for (const med of MEDICATIONS_DATA) {
    const summary = getMedicationSafetySummary(med.id);
    const hasRenal = summary.verifiedOrgans.includes('renal');
    const hasHepatic = summary.verifiedOrgans.includes('hepatic');
    const hasCardiac = summary.verifiedOrgans.includes('cardiac');
    const candRenal = hasCandidateOrganData(med.id, 'renal');
    const candHepatic = hasCandidateOrganData(med.id, 'hepatic');
    const candCardiac = hasCandidateOrganData(med.id, 'cardiac');

    if (summary.hasAnyOrganData) anyOrganCount += 1;
    if (hasRenal) renalCount += 1;
    if (hasHepatic) hepaticCount += 1;
    if (hasCardiac) cardiacCount += 1;

    if (summary.hasAnyOrganData || candRenal || candHepatic || candCardiac) combinedAnyOrganCount += 1;
    if (hasRenal || candRenal) combinedRenalCount += 1;
    if (hasHepatic || candHepatic) combinedHepaticCount += 1;
    if (hasCardiac || candCardiac) combinedCardiacCount += 1;
  }

  const candSummary = getCandidateValidationSummary04();
  const curatedTotalProfiles = renalCount + hepaticCount + cardiacCount;
  const candidateProfileCount = candSummary.byDisposition.accepted_as_source_supported_candidate;

  return {
    totalLibrary: MEDICATIONS_DATA.length,
    anyOrganCount,
    renalCount,
    hepaticCount,
    cardiacCount,
    curatedTotalProfiles,
    candidateProfileCount,
    candidateMedicationCount: candSummary.uniqueMedications,
    combinedAnyOrganCount,
    combinedRenalCount,
    combinedHepaticCount,
    combinedCardiacCount,
    totalStructuredProfiles: curatedTotalProfiles + candidateProfileCount
  };
}

export function matchesSafetyFilter(
  medId: string,
  filter: SafetyFilterId,
  organTabFilter?: PrescribingOrganTab
): boolean {
  if (filter === 'all') return true;
  if (organTabFilter) {
    const prof = getOrganPrescribingProfile(medId, organTabFilter);
    if (filter === 'organ_data_available') return prof.hasVerifiedData;
    if (!prof.hasVerifiedData) return false;
    if (filter === 'dose_adjustment') return prof.flags.doseAdjustment;
    if (filter === 'enhanced_monitoring') return prof.flags.enhancedMonitoring;
    if (filter === 'contraindicated_restricted') return prof.flags.contraindicatedOrRestricted;
    return true;
  }
  const s = getMedicationSafetySummary(medId);
  if (filter === 'organ_data_available') return s.hasAnyOrganData;
  if (filter === 'dose_adjustment') return s.doseAdjustment;
  if (filter === 'enhanced_monitoring') return s.enhancedMonitoring;
  if (filter === 'contraindicated_restricted') return s.contraindicatedOrRestricted;
  return true;
}

export function searchPrescribingMedications(
  query: string,
  filter: SafetyFilterId = 'all',
  organTabFilter?: PrescribingOrganTab
): Medication[] {
  const qNorm = normalizeSearchText(query);

  return MEDICATIONS_DATA.filter((med) => {
    if (!matchesSafetyFilter(med.id, filter, organTabFilter)) return false;

    if (!qNorm) return true;

    const enName = ENGLISH_GENERIC_MED_NAMES[med.id] || med.genericName;
    const enClass = ENGLISH_DRUG_CLASS[med.drugClass] || med.drugClass;
    const haystack = normalizeSearchText(
      [
        med.id.replace(/_/g, ' '),
        med.genericName,
        enName,
        med.drugClass,
        enClass,
        ...med.brandNamesTR
      ].join(' ')
    );

    if (haystack.includes(qNorm)) return true;

    const tokens = qNorm.split(' ').filter(Boolean);
    if (tokens.length > 1 && tokens.every((t) => haystack.includes(t))) return true;

    return false;
  });
}

export interface SharedMedicationEvidence {
  guidelines: { id: string; title: string; category: string }[];
  studies: { id: string; title: string; year: number; journalOrAuthority: string }[];
  regulatoryUpdates: VerifiedRegulatoryUpdate[];
  references: { id: string; title: string; year: number }[];
  interactionsCount: number;
}

export function getSharedEvidenceForMedication(
  medId: string,
  lang: AppLanguage
): SharedMedicationEvidence {
  const med = MEDICATIONS_DATA.find((m) => m.id === medId);
  const trNameNorm = normalizeSearchText(med?.genericName.split('(')[0] || medId);
  const enNameNorm = normalizeSearchText(
    (ENGLISH_GENERIC_MED_NAMES[medId] || med?.genericName || medId).split('(')[0]
  );

  const guidelinesSource = lang === 'en' ? CLINICAL_GUIDELINES_DATA_EN : CLINICAL_GUIDELINES_DATA;
  const matchedGuidelines = guidelinesSource
    .filter((g) => {
      const text = normalizeSearchText(
        [
          g.title,
          g.executiveSummary,
          ...g.algorithmSteps.flatMap((s) => [s.recommendation, ...s.options.map((o) => o.name)])
        ].join(' ')
      );
      return (
        (trNameNorm.length >= 4 && text.includes(trNameNorm)) ||
        (enNameNorm.length >= 4 && text.includes(enNameNorm))
      );
    })
    .slice(0, 4)
    .map((g) => ({ id: g.id, title: g.shortTitle || g.title, category: g.category }));

  const matchedStudies = RESEARCH_STUDIES_DATA.filter((s) => {
    const text = normalizeSearchText(
      [
        s.title.tr,
        s.title.en,
        s.clinicalImplications.tr,
        s.clinicalImplications.en,
        ...s.tags
      ].join(' ')
    );
    return (
      (trNameNorm.length >= 4 && text.includes(trNameNorm)) ||
      (enNameNorm.length >= 4 && text.includes(enNameNorm))
    );
  })
    .slice(0, 4)
    .map((s) => ({
      id: s.id,
      title: lang === 'en' ? s.title.en : s.title.tr,
      year: s.year,
      journalOrAuthority: s.journalOrAuthority
    }));

  const regulatoryUpdates = VERIFIED_REGULATORY_UPDATES.filter(
    (u) => u.medicationId === medId
  );

  const refsSource = lang === 'en' ? ACADEMIC_REFERENCES_DATA_EN : ACADEMIC_REFERENCES_DATA;
  const matchedRefs = refsSource
    .filter((r) => {
      const text = normalizeSearchText(`${r.title} ${r.summary} ${r.relevance}`);
      return (
        (trNameNorm.length >= 4 && text.includes(trNameNorm)) ||
        (enNameNorm.length >= 4 && text.includes(enNameNorm))
      );
    })
    .slice(0, 3)
    .map((r) => ({ id: r.id, title: r.title, year: r.year }));

  const interactionsCount = DRUG_INTERACTIONS_DATA.filter((pair) => {
    const blob = normalizeSearchText(`${pair.drugA} ${pair.drugB}`);
    return (
      (trNameNorm.length >= 4 && blob.includes(trNameNorm)) ||
      (enNameNorm.length >= 4 && blob.includes(enNameNorm))
    );
  }).length;

  return {
    guidelines: matchedGuidelines,
    studies: matchedStudies,
    regulatoryUpdates,
    references: matchedRefs,
    interactionsCount
  };
}
