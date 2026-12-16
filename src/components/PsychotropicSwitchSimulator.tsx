import React, { useState, useMemo } from 'react';
import {
  Repeat,
  AlertTriangle,
  Calculator,
  TrendingDown,
  Pill,
  ShieldAlert
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID } from '../data/clinicalTablesData';

interface AntidepressantSwitchRule {
  fromId: string;
  toId: string;
  blocked: boolean;
  strategy: 'direct' | 'cross_taper' | 'washout' | 'blocked';
  strategyTitle: string;
  washoutDays: number;
  steps: {
    period: string;
    actionFrom: string;
    actionTo: string;
    notes?: string;
  }[];
  clinicalCaveats: string[];
  withdrawalRisk: 'low' | 'moderate' | 'high' | 'critical';
  sourceRef: string;
}

interface AntipsychoticEquivalent {
  id: string;
  name: string;
  genericName: string;
  ratioToCpz: number; // Yaklaşık konsensüs oranı (100 mg CPZ = 100 * ratioToCpz mg ilaç)
  standardDoseRange: string;
  sedationLevel: 'Yüksek' | 'Orta' | 'Düşük';
  epsRisk: 'Yüksek' | 'Orta' | 'Düşük' | 'Çok Düşük';
  metabolicRisk: 'Yüksek' | 'Orta' | 'Düşük' | 'Çok Düşük';
  switchCaution: string;
}

export const ANTIPSYCHOTIC_EQUIVALENTS: AntipsychoticEquivalent[] = [
  {
    id: 'cpz',
    name: 'Klorpromazin (Referans)',
    genericName: 'Klorpromazin',
    ratioToCpz: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.cpz / 100,
    standardDoseRange: '200–600 mg/gün',
    sedationLevel: 'Yüksek',
    epsRisk: 'Orta',
    metabolicRisk: 'Orta',
    switchCaution: 'Güçlü alfa-1 blokajı ve antikolinerjik etki nedeniyle ani kesilmede kolinerjik rebound görülebilir.'
  },
  {
    id: 'haloperidol',
    name: 'Haloperidol',
    genericName: 'Haloperidol',
    ratioToCpz: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.haloperidol / 100,
    standardDoseRange: '2–10 mg/gün (Endikasyona göre değişir)',
    sedationLevel: 'Düşük',
    epsRisk: 'Yüksek',
    metabolicRisk: 'Çok Düşük',
    switchCaution: 'Yüksek D2 blokajı; parsiyel agonistlere geçişte ani kesilirse rebound psikoz ve akatizi tetiklenebilir.'
  },
  {
    id: 'olanzapine',
    name: 'Olanzapin',
    genericName: 'Olanzapin',
    ratioToCpz: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.olanzapine / 100,
    standardDoseRange: '10–20 mg/gün',
    sedationLevel: 'Yüksek',
    epsRisk: 'Çok Düşük',
    metabolicRisk: 'Yüksek',
    switchCaution: 'Antikolinerjik ve histaminerjik blokaj belirgindir; kademeli azaltılmadığında rebound uykusuzluk ve kolinerjik belirtiler gelişebilir.'
  },
  {
    id: 'risperidone',
    name: 'Risperidon',
    genericName: 'Risperidon',
    ratioToCpz: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.risperidone / 100,
    standardDoseRange: '2–6 mg/gün',
    sedationLevel: 'Düşük',
    epsRisk: 'Orta',
    metabolicRisk: 'Orta',
    switchCaution: 'Aktif metaboliti 9-OH risperidon (paliperidon) renal atılımlıdır; böbrek yetmezliğinde birikim riski vardır.'
  },
  {
    id: 'quetiapine',
    name: 'Ketiapin',
    genericName: 'Ketiapin',
    ratioToCpz: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.quetiapine / 100,
    standardDoseRange: '300–800 mg/gün (Endikasyona göre)',
    sedationLevel: 'Yüksek',
    epsRisk: 'Çok Düşük',
    metabolicRisk: 'Orta',
    switchCaution: 'Eşdeğerlik yöntemleri arasında en geniş değişkenliği gösterir; düşük doz sedatif etki psikoz için eşdeğer değildir.'
  },
  {
    id: 'aripiprazole',
    name: 'Aripiprazol',
    genericName: 'Aripiprazol',
    ratioToCpz: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.aripiprazole / 100,
    standardDoseRange: '10–30 mg/gün',
    sedationLevel: 'Düşük',
    epsRisk: 'Düşük',
    metabolicRisk: 'Düşük',
    switchCaution: 'Yüksek afiniteli D2 parsiyel agonisti ve uzun yarı ömür (~75 saat); önceki tam antagonist erken kesilirse ajitasyon/psikoz alevlenmesi olabilir.'
  },
  {
    id: 'clozapine',
    name: 'Klozapin (Tedaviye Dirençli)',
    genericName: 'Klozapin',
    ratioToCpz: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.clozapine / 100,
    standardDoseRange: '200–600 mg/gün (TDM ve yanıt odaklı)',
    sedationLevel: 'Yüksek',
    epsRisk: 'Çok Düşük',
    metabolicRisk: 'Yüksek',
    switchCaution: 'Kesilmede şiddetli kolinerjik ve psikotik rebound riski yüksektir; yalnızca acil toksisite/agranülositoz/miyokardit dışı durumlarda çok yavaş kesilir. >=48 saat ara verilirse baştan titre edilir.'
  },
  {
    id: 'amisulpride',
    name: 'Amisülprid',
    genericName: 'Amisülprid',
    ratioToCpz: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.amisulpride / 100,
    standardDoseRange: '400–800 mg/gün (Negatif semptom dozu farklıdır)',
    sedationLevel: 'Düşük',
    epsRisk: 'Düşük',
    metabolicRisk: 'Düşük',
    switchCaution: 'Büyük ölçüde renal atılımlıdır; prolaktin yükselmesi ve doz bağımlı QTc uzaması açısından izlenmelidir.'
  }
];

interface AntidepressantOption {
  id: string;
  name: string;
  halfLife: string;
  class: 'SSRI' | 'SNRI' | 'Multimodal' | 'NaSSA' | 'NDRI' | 'RIMA' | 'IRREVERSIBLE_MAOI';
  typicalRange: string;
  highDoseThresholdMg: number;
}

const ANTIDEPRESSANTS: AntidepressantOption[] = [
  { id: 'sertraline', name: 'Sertralin', halfLife: '~26 saat', class: 'SSRI', typicalRange: '50–200 mg/gün', highDoseThresholdMg: 150 },
  { id: 'escitalopram', name: 'Essitalopram', halfLife: '~27–32 saat', class: 'SSRI', typicalRange: '10–20 mg/gün', highDoseThresholdMg: 20 },
  { id: 'citalopram', name: 'Sitalopram', halfLife: '~36 saat', class: 'SSRI', typicalRange: '20–40 mg/gün (Yaşlı/CYP2C19: maks 20 mg)', highDoseThresholdMg: 40 },
  { id: 'fluoxetine', name: 'Fluoksetin', halfLife: 'Ana madde 4–6 gün · Norfluoksetin 7–15 gün', class: 'SSRI', typicalRange: '20–60 mg/gün', highDoseThresholdMg: 40 },
  { id: 'paroxetine', name: 'Paroksetin', halfLife: '~21 saat (Kısa / Güçlü CYP2D6 inh.)', class: 'SSRI', typicalRange: '20–50 mg/gün', highDoseThresholdMg: 40 },
  { id: 'venlafaxine', name: 'Venlafaksin XR', halfLife: 'ODV metaboliti ~11 saat (Kısa)', class: 'SNRI', typicalRange: '75–225 mg/gün (Bazı kılavuzlarda maks 375 mg)', highDoseThresholdMg: 150 },
  { id: 'duloxetine', name: 'Duloksetin', halfLife: '~12 saat', class: 'SNRI', typicalRange: '60–120 mg/gün', highDoseThresholdMg: 90 },
  { id: 'vortioxetine', name: 'Vortioksetin', halfLife: '~66 saat (Uzun)', class: 'Multimodal', typicalRange: '10–20 mg/gün (CYP2D6 inh. ile maks 10 mg)', highDoseThresholdMg: 20 },
  { id: 'mirtazapine', name: 'Mirtazapin', halfLife: '20–40 saat', class: 'NaSSA', typicalRange: '15–45 mg/gün', highDoseThresholdMg: 45 },
  { id: 'bupropion', name: 'Bupropion XL', halfLife: '~21 saat (Aktif metabolitlerle)', class: 'NDRI', typicalRange: '150–300 mg/gün', highDoseThresholdMg: 300 },
  { id: 'moclobemide', name: 'Moklobemid (RIMA)', halfLife: '1–2 saat (Reversibl MAO-A inh.)', class: 'RIMA', typicalRange: '300–600 mg/gün', highDoseThresholdMg: 450 },
  { id: 'irreversible_maoi', name: 'İrreversibl MAOI (Fenelzin / Tranilsipromin)', halfLife: 'Geri dönüşsüz enzim inhibisyonu (~14 gün yenilenme)', class: 'IRREVERSIBLE_MAOI', typicalRange: 'Uzman protokolü (TR rutin dışı)', highDoseThresholdMg: 60 }
];

const EN_ANTIPSYCHOTIC_FIELDS: Record<
  string,
  {
    name: string;
    genericName: string;
    standardDoseRange: string;
    sedationLevel: string;
    epsRisk: string;
    metabolicRisk: string;
    switchCaution: string;
  }
> = {
  cpz: {
    name: 'Chlorpromazine (Reference)',
    genericName: 'Chlorpromazine',
    standardDoseRange: '200–600 mg/day',
    sedationLevel: 'High',
    epsRisk: 'Moderate',
    metabolicRisk: 'Moderate',
    switchCaution: 'Abrupt discontinuation can trigger cholinergic rebound due to potent alpha-1 and anticholinergic blockade.'
  },
  haloperidol: {
    name: 'Haloperidol',
    genericName: 'Haloperidol',
    standardDoseRange: '2–10 mg/day (Varies by indication)',
    sedationLevel: 'Low',
    epsRisk: 'High',
    metabolicRisk: 'Very Low',
    switchCaution: 'High D2 blockade; abrupt discontinuation when switching to partial agonists can precipitate rebound psychosis and akathisia.'
  },
  olanzapine: {
    name: 'Olanzapine',
    genericName: 'Olanzapine',
    standardDoseRange: '10–20 mg/day',
    sedationLevel: 'High',
    epsRisk: 'Very Low',
    metabolicRisk: 'High',
    switchCaution: 'Prominent anticholinergic and histaminergic blockade; rebound insomnia and cholinergic symptoms can occur if not tapered gradually.'
  },
  risperidone: {
    name: 'Risperidone',
    genericName: 'Risperidone',
    standardDoseRange: '2–6 mg/day',
    sedationLevel: 'Low',
    epsRisk: 'Moderate',
    metabolicRisk: 'Moderate',
    switchCaution: 'Its active metabolite 9-OH risperidone (paliperidone) is renally cleared; risk of accumulation in renal impairment.'
  },
  quetiapine: {
    name: 'Quetiapine',
    genericName: 'Quetiapine',
    standardDoseRange: '300–800 mg/day (Varies by indication)',
    sedationLevel: 'High',
    epsRisk: 'Very Low',
    metabolicRisk: 'Moderate',
    switchCaution: 'Shows the widest variability across equivalence methods; low-dose sedative use is not equivalent for psychosis.'
  },
  aripiprazole: {
    name: 'Aripiprazole',
    genericName: 'Aripiprazole',
    standardDoseRange: '10–30 mg/day',
    sedationLevel: 'Low',
    epsRisk: 'Low',
    metabolicRisk: 'Low',
    switchCaution: 'High-affinity D2 partial agonist with a long half-life (~75h); stopping the prior full antagonist too early can worsen agitation/psychosis.'
  },
  clozapine: {
    name: 'Clozapine (Treatment-Resistant)',
    genericName: 'Clozapine',
    standardDoseRange: '200–600 mg/day (TDM and response-guided)',
    sedationLevel: 'High',
    epsRisk: 'Very Low',
    metabolicRisk: 'High',
    switchCaution: 'High risk of severe cholinergic and psychotic rebound on withdrawal; taper very slowly except in emergency toxicity/agranulocytosis/myocarditis. Retitrate from start if interrupted >=48 hours.'
  },
  amisulpride: {
    name: 'Amisulpride',
    genericName: 'Amisulpride',
    standardDoseRange: '400–800 mg/day (Negative symptom dose differs)',
    sedationLevel: 'Low',
    epsRisk: 'Low',
    metabolicRisk: 'Low',
    switchCaution: 'Largely renally excreted; monitor for hyperprolactinemia and dose-dependent QTc prolongation.'
  }
};

const EN_ANTIDEPRESSANT_FIELDS: Record<
  string,
  { name: string; halfLife: string; typicalRange: string }
> = {
  sertraline: { name: 'Sertraline', halfLife: '~26 hours', typicalRange: '50–200 mg/day' },
  escitalopram: { name: 'Escitalopram', halfLife: '~27–32 hours', typicalRange: '10–20 mg/day' },
  citalopram: { name: 'Citalopram', halfLife: '~36 hours', typicalRange: '20–40 mg/day (Elderly/CYP2C19: max 20 mg)' },
  fluoxetine: { name: 'Fluoxetine', halfLife: 'Parent 4–6 days · Norfluoxetine 7–15 days', typicalRange: '20–60 mg/day' },
  paroxetine: { name: 'Paroxetine', halfLife: '~21 hours (Short / Strong CYP2D6 inh.)', typicalRange: '20–50 mg/day' },
  venlafaxine: { name: 'Venlafaxine XR', halfLife: 'ODV metabolite ~11 hours (Short)', typicalRange: '75–225 mg/day (Max 375 mg in some guidelines)' },
  duloxetine: { name: 'Duloxetine', halfLife: '~12 hours', typicalRange: '60–120 mg/day' },
  vortioxetine: { name: 'Vortioxetine', halfLife: '~66 hours (Long)', typicalRange: '10–20 mg/day (Max 10 mg with CYP2D6 inh.)' },
  mirtazapine: { name: 'Mirtazapine', halfLife: '20–40 hours', typicalRange: '15–45 mg/day' },
  bupropion: { name: 'Bupropion XL', halfLife: '~21 hours (with active metabolites)', typicalRange: '150–300 mg/day' },
  moclobemide: { name: 'Moclobemide (RIMA)', halfLife: '1–2 hours (Reversible MAO-A inh.)', typicalRange: '300–600 mg/day' },
  irreversible_maoi: {
    name: 'Irreversible MAOI (Phenelzine / Tranylcypromine)',
    halfLife: 'Irreversible enzyme inhibition (~14 days regeneration)',
    typicalRange: 'Specialist protocol (non-routine)'
  }
};

export const PsychotropicSwitchSimulator: React.FC = () => {
  const { isEn } = useLanguage();
  const [activeSubTab, setActiveSubTab] = useState<'antidepressant' | 'antipsychotic' | 'benzo'>('antidepressant');

  // Antidepressant switch states + mandatory context
  const [fromDrugId, setFromDrugId] = useState('sertraline');
  const [toDrugId, setToDrugId] = useState('venlafaxine');
  const [currentDoseRaw, setCurrentDoseRaw] = useState<string>('100');
  const [treatmentDuration, setTreatmentDuration] = useState<'short' | 'long' | 'unknown'>('long');
  const [highRiskContext, setHighRiskContext] = useState<boolean>(false);

  // Antipsychotic equivalence states (validated string input)
  const [sourceAntipsychoticId, setSourceAntipsychoticId] = useState('olanzapine');
  const [sourceDoseRaw, setSourceDoseRaw] = useState<string>('10');
  const [isLaiInvolved, setIsLaiInvolved] = useState<boolean>(false);

  // Benzodiazepine ASAM 2025 / Ashton equivalence states
  const [benzoDoseRaw, setBenzoDoseRaw] = useState<string>('1');
  const [benzoType, setBenzoType] = useState<'alprazolam' | 'lorazepam' | 'clonazepam' | 'diazepam'>('alprazolam');

  const localizedAdList = useMemo(() => {
    if (!isEn) return ANTIDEPRESSANTS;
    return ANTIDEPRESSANTS.map((a) => ({
      ...a,
      ...EN_ANTIDEPRESSANT_FIELDS[a.id]
    }));
  }, [isEn]);

  const fromDrug = localizedAdList.find((a) => a.id === fromDrugId)!;
  const toDrug = localizedAdList.find((a) => a.id === toDrugId)!;

  const parsedAdDose = useMemo(() => {
    const trimmed = currentDoseRaw.trim();
    if (!trimmed) return null;
    const num = Number(trimmed);
    return Number.isFinite(num) && num > 0 && num <= 1000 ? num : null;
  }, [currentDoseRaw]);

  const switchGuidance = useMemo<AntidepressantSwitchRule>(() => {
    // Blocker 1: same drug
    if (fromDrugId === toDrugId) {
      return {
        fromId: fromDrugId,
        toId: toDrugId,
        blocked: true,
        strategy: 'blocked',
        strategyTitle: isEn ? 'No Switch Plan Generated — Same Medication Selected' : 'Geçiş Planı Oluşturulmadı — Aynı İlaç Seçildi',
        washoutDays: 0,
        steps: [],
        clinicalCaveats: [isEn ? 'Please select a different target antidepressant.' : 'Farklı bir hedef antidepresan seçiniz.'],
        withdrawalRisk: 'low',
        sourceRef: 'NHS SPS Switching Antidepressants'
      };
    }

    // Blocker 2: Missing/invalid dose, unknown duration, extreme high dose, irreversible MAOI, or complex high-risk context
    const isIrreversibleMaoi = fromDrug.class === 'IRREVERSIBLE_MAOI' || toDrug.class === 'IRREVERSIBLE_MAOI';
    if (
      parsedAdDose === null ||
      treatmentDuration === 'unknown' ||
      highRiskContext ||
      parsedAdDose > fromDrug.highDoseThresholdMg * 1.5
    ) {
      return {
        fromId: fromDrugId,
        toId: toDrugId,
        blocked: true,
        strategy: 'blocked',
        strategyTitle: isEn ? 'Individualized clinical assessment required' : 'Kişiselleştirilmiş klinik değerlendirme gereklidir',
        washoutDays: 0,
        steps: [],
        clinicalCaveats: isEn
          ? [
              'Automated schedule generation is disabled for safety due to missing/invalid dose, unknown treatment duration, high-dose exposure, or complex clinical risk profile.',
              'Source drug half-life, formulation, concomitant CYP inhibitors/inducers, pregnancy/lactation, suicide/relapse risk, and cardiac status must be individually evaluated by a physician.',
              isIrreversibleMaoi
                ? 'Strict washout is mandatory for switches involving irreversible MAOIs (>=5–6 weeks after fluoxetine; >=2 weeks after other serotonergic agents; >=2 weeks after stopping an MAOI).'
                : 'For short-acting SSRIs/SNRIs (paroxetine, venlafaxine), high discontinuation risk may require gradual/hyperbolic tapering over weeks to months.'
            ]
          : [
              'Eksik/geçersiz doz, bilinmeyen tedavi süresi, yüksek doz maruziyeti veya karmaşık klinik risk profili nedeniyle otomatik doz takvimi üretimi güvenlik amacıyla devre dışı bırakılmıştır.',
              'Kaynak ilacın yarı ömrü, formülasyonu, eş zamanlı CYP inhibitör/indükleyici ilaçlar, gebelik/emzirme, intihar/nüks riski ve kardiyak durum hekim tarafından bireysel değerlendirilmelidir.',
              isIrreversibleMaoi
                ? 'İrreversibl MAOI içeren geçişlerde katı washout zorunludur (Fluoksetin sonrası >=5–6 hafta; diğer serotonerjiklerden >=2 hafta; MAOI kesimi sonrası >=2 hafta).'
                : 'Kısa etkili SSRI/SNRI kesilmesinde (paroksetin, venlafaksin) yüksek kesilme belirtisi riski nedeniyle haftalar-aylar süren yavaş/hiperbolik azaltım gerekebilir.'
            ],
        withdrawalRisk: 'critical',
        sourceRef: 'NHS SPS Antidepressant Switching & Maudsley Prescribing Guidelines'
      };
    }

    // Rule A: Irreversible MAOI safety rules (if user did not trigger highRiskContext)
    if (fromDrug.class === 'IRREVERSIBLE_MAOI' || toDrug.class === 'IRREVERSIBLE_MAOI') {
      if (fromDrug.id === 'fluoxetine' && toDrug.class === 'IRREVERSIBLE_MAOI') {
        return {
          fromId: fromDrugId,
          toId: toDrugId,
          blocked: false,
          strategy: 'washout',
          strategyTitle: isEn
            ? 'Mandatory Extended Washout: At Least 5–6 Weeks (Fluoxetine -> Irreversible MAOI)'
            : 'Zorunlu Uzun Yıkama (Washout): En Az 5–6 Hafta (Fluoksetin -> İrreversibl MAOI)',
          washoutDays: 35,
          steps: isEn
            ? [
                {
                  period: 'Phase 1 (Discontinuation)',
                  actionFrom: 'Stop fluoxetine gradually or per clinical plan.',
                  actionTo: 'Do NOT start (0 mg).',
                  notes: 'Because the active metabolite norfluoxetine has a 7–15 day half-life, plasma clearance takes weeks.'
                },
                {
                  period: 'Phase 2 (At least 5–6 weeks washout)',
                  actionFrom: 'Off fluoxetine.',
                  actionTo: 'Strictly do NOT start.',
                  notes: 'Early initiation can cause life-threatening Serotonin Syndrome.'
                },
                {
                  period: 'Phase 3 (After specialist evaluation)',
                  actionFrom: 'Washout period completed.',
                  actionTo: 'Initiate low-dose MAOI under specialist supervision with dietary and interaction precautions.',
                  notes: 'Irreversible MAOIs require strict tyramine dietary restrictions and specialist monitoring.'
                }
              ]
            : [
                {
                  period: '1. Faz (Kesim)',
                  actionFrom: 'Fluoksetin kademeli veya klinik plana göre durdurulur.',
                  actionTo: 'Başlanmaz (0 mg).',
                  notes: 'Norfluoksetin aktif metabolitinin yarı ömrü 7–15 gün olduğundan plazmadan temizlenmesi haftalar sürer.'
                },
                {
                  period: '2. Faz (En az 5–6 hafta arınma)',
                  actionFrom: 'Fluoksetin alınmıyor.',
                  actionTo: 'Kesinlikle başlanmaz.',
                  notes: 'Erken başlangıç yaşamı tehdit eden Serotonin Sendromuna yol açar.'
                },
                {
                  period: '3. Faz (Uzman değerlendirmesi sonrası)',
                  actionFrom: 'Temizlenme dönemi tamamlanır.',
                  actionTo: 'Uzman hekim değerlendirmesiyle düşük doz MAOI ve diyet/etkileşim önlemleri altında başlanır.',
                  notes: 'İrreversibl MAOI Türkiye\'de rutin ruhsatlı değildir; yalnızca özel/uzman protokolüyle uygulanır.'
                }
              ],
          clinicalCaveats: isEn
            ? [
                'Per NHS SPS and prescribing information, at least 5 weeks washout (longer after high doses) is mandatory when switching from fluoxetine to an irreversible MAOI.',
                'Cross-tapering must NEVER be performed.'
              ]
            : [
                'NHS SPS ve ürün bilgilerine göre fluoksetinden irreversibl MAOI\'ye geçerken en az 5 hafta (yüksek dozlarda daha uzun) washout zorunludur.',
                'Kesinlikle çapraz titrasyon yapılmaz.'
              ],
          withdrawalRisk: 'critical',
          sourceRef: 'NHS SPS & Maudsley Prescribing Guidelines'
        };
      }

      if (toDrug.class === 'IRREVERSIBLE_MAOI') {
        const minDays = fromDrug.id === 'vortioxetine' ? 14 : 14;
        return {
          fromId: fromDrugId,
          toId: toDrugId,
          blocked: false,
          strategy: 'washout',
          strategyTitle: isEn
            ? `Mandatory Washout: Taper + At Least ${minDays} Days After Stopping (Serotonergic -> Irreversible MAOI)`
            : `Zorunlu Yıkama (Washout): Taper + Kesim Sonrası En Az ${minDays} Gün (Serotonerjik -> İrreversibl MAOI)`,
          washoutDays: minDays,
          steps: isEn
            ? [
                {
                  period: 'Phase 1 (Taper & Stop)',
                  actionFrom: `Taper ${fromDrug.name} at a pace appropriate for discontinuation risk and stop completely.`,
                  actionTo: 'Do NOT start.',
                  notes: 'Do not start the MAOI until the serotonergic agent is fully cleared.'
                },
                {
                  period: `Phase 2 (At least ${minDays} days full washout)`,
                  actionFrom: 'Off medication.',
                  actionTo: 'Do NOT start.',
                  notes: 'For long half-life agents (e.g., vortioxetine), SmPC and NHS SPS follow >=14–21 day intervals.'
                },
                {
                  period: 'Phase 3 (Specialist-supervised initiation)',
                  actionFrom: 'Completely discontinued.',
                  actionTo: 'Initiate irreversible MAOI at a low dose; review tyramine and drug interaction precautions.'
                }
              ]
            : [
                {
                  period: '1. Faz (Azaltarak Kesim)',
                  actionFrom: `${fromDrug.name} kesilme sendromu riskine uygun hızda azaltılarak tamamen kesilir.`,
                  actionTo: 'Başlanmaz.',
                  notes: 'Serotonerjik ajan tamamen temizlenene dek MAOI başlanmaz.'
                },
                {
                  period: `2. Faz (En az ${minDays} gün tam washout)`,
                  actionFrom: 'Alınmıyor.',
                  actionTo: 'Başlanmaz.',
                  notes: 'Uzun yarı ömürlü ajanlarda (örn. vortioksetin) ürün bilgisi ve NHS SPS >=14–21 gün aralığını izler.'
                },
                {
                  period: '3. Faz (Uzman gözetiminde başlangıç)',
                  actionFrom: 'Tamamen kesilmiş durumda.',
                  actionTo: 'İrreversibl MAOI düşük dozda başlanır; tiramin ve etkileşim listesi gözden geçirilir.'
                }
              ],
          clinicalCaveats: isEn
            ? [
                'Concurrent use of a serotonergic agent with an irreversible MAOI is contraindicated.',
                'The washout interval requires close clinical monitoring for relapse risk and withdrawal symptoms.'
              ]
            : [
                'Serotonerjik ilaç ile irreversibl MAOI birlikte kullanımı kontrendikedir.',
                'Yıkama süresi hastanın nüks riski ve kesilme belirtileri açısından yakın klinik izlem gerektirir.'
              ],
          withdrawalRisk: 'critical',
          sourceRef: 'NHS SPS Switching Antidepressants & DailyMed MAOI SmPC'
        };
      }

      // From irreversible MAOI -> any antidepressant
      return {
        fromId: fromDrugId,
        toId: toDrugId,
        blocked: false,
        strategy: 'washout',
        strategyTitle: isEn
          ? 'Mandatory Washout: At Least 14 Days (Irreversible MAOI -> Antidepressant)'
          : 'Zorunlu Yıkama (Washout): En Az 14 Gün (İrreversibl MAOI -> Antidepresan)',
        washoutDays: 14,
        steps: isEn
          ? [
              {
                period: 'Phase 1 (MAOI Discontinuation)',
                actionFrom: 'Taper and discontinue irreversible MAOI per physician plan.',
                actionTo: 'Do NOT start.'
              },
              {
                period: 'Phase 2 (At least 14 days washout)',
                actionFrom: 'Off medication.',
                actionTo: 'Do NOT start.',
                notes: 'At least 2 weeks are required after stopping to synthesize new MAO enzyme.'
              },
              {
                period: 'Phase 3 (Low-Dose Initiation)',
                actionFrom: 'After enzyme regeneration completes',
                actionTo: `Cautiously initiate ${toDrug.name} at a low starting dose.`
              }
            ]
          : [
              {
                period: '1. Faz (MAOI Kesimi)',
                actionFrom: 'İrreversibl MAOI hekim planıyla azaltılarak kesilir.',
                actionTo: 'Başlanmaz.'
              },
              {
                period: '2. Faz (En az 14 gün washout)',
                actionFrom: 'Alınmıyor.',
                actionTo: 'Başlanmaz.',
                notes: 'Yeni MAO enziminin sentezlenmesi için kesim sonrası en az 2 hafta gerekir.'
              },
              {
                period: '3. Faz (Düşük Doz Başlangıç)',
                actionFrom: 'Enzim yenilenmesi tamamlandıktan sonra',
                actionTo: `${toDrug.name} düşük başlangıç dozunda dikkatle başlanır.`
              }
            ],
        clinicalCaveats: isEn
          ? [
              'Initiating serotonergic or sympathomimetic agents before 14 days can trigger fatal serotonin toxicity or hypertensive crisis.'
            ]
          : [
              '14 gün dolmadan serotonerjik veya sempatomimetik ajan başlanması ölümcül serotonin toksisitesi veya hipertansif kriz doğurabilir.'
            ],
        withdrawalRisk: 'critical',
        sourceRef: 'NHS SPS & Maudsley Prescribing Guidelines'
      };
    }

    // Rule B: RIMA (Moclobemide) — DISTINCT from Irreversible MAOIs
    if (fromDrug.class === 'RIMA' || toDrug.class === 'RIMA') {
      if (fromDrug.class === 'RIMA') {
        return {
          fromId: fromDrugId,
          toId: toDrugId,
          blocked: false,
          strategy: 'washout',
          strategyTitle: isEn
            ? 'Short Washout Period: 24–48 Hours (Moclobemide [RIMA] -> Other Antidepressant)'
            : 'Kısa Yıkama Süresi: 24–48 Saat (Moklobemid [RIMA] -> Diğer Antidepresan)',
          washoutDays: 2,
          steps: isEn
            ? [
                {
                  period: 'Day 1',
                  actionFrom: 'Stop moclobemide.',
                  actionTo: 'Do NOT start.',
                  notes: 'Moclobemide is a reversible MAO-A inhibitor (half-life 1–2h); the 14-day washout of irreversible MAOIs is not required.'
                },
                {
                  period: 'After 24–48 Hours',
                  actionFrom: 'Off medication.',
                  actionTo: `Start ${toDrug.name} at a low initial dose and titrate based on clinical response.`
                }
              ]
            : [
                {
                  period: '1. Gün',
                  actionFrom: 'Moklobemid kesilir.',
                  actionTo: 'Başlanmaz.',
                  notes: 'Moklobemid reversibl MAO-A inhibitörüdür (yarı ömrü 1–2 saat); irreversibl MAOI\'lerdeki 14 günlük arınma gerekmez.'
                },
                {
                  period: '24–48 Saat Sonra',
                  actionFrom: 'Alınmıyor.',
                  actionTo: `${toDrug.name} düşük başlangıç dozu ile başlanır ve klinik yanıta göre titre edilir.`
                }
              ],
          clinicalCaveats: isEn
            ? [
                'RIMA washout intervals differ from irreversible MAOIs; 24–48 hours is generally sufficient after moclobemide.',
                'Monitor for agitation and serotonergic symptoms during the first days.'
              ]
            : [
                'RIMA ile irreversibl MAOI washout süreleri farklıdır; moklobemidden sonra genellikle 24–48 saatlik arınma yeterlidir.',
                'İlk günlerde ajitasyon ve serotonerjik belirtiler izlenir.'
              ],
          withdrawalRisk: 'moderate',
          sourceRef: isEn ? 'NHS SPS & Moclobemide SmPC' : 'NHS SPS & Moklobemid KÜB/SmPC'
        };
      }

      // Other antidepressant -> Moclobemide
      const washoutDesc = isEn
        ? fromDrug.id === 'fluoxetine'
          ? 'At least 5 weeks'
          : fromDrug.id === 'vortioxetine'
          ? 'At least 2 weeks (long half-life)'
          : '4–7 days (5 half-lives; 1–2 weeks for long half-life)'
        : fromDrug.id === 'fluoxetine'
        ? 'En az 5 hafta'
        : fromDrug.id === 'vortioxetine'
        ? 'En az 2 hafta (uzun yarı ömür)'
        : '4–7 gün (5 yarı ömür; uzun yarı ömürde 1–2 hafta)';
      const washoutDays = fromDrug.id === 'fluoxetine' ? 35 : fromDrug.id === 'vortioxetine' ? 14 : 7;

      return {
        fromId: fromDrugId,
        toId: toDrugId,
        blocked: false,
        strategy: 'washout',
        strategyTitle: isEn
          ? `Taper, Stop & Start Moclobemide After ${washoutDesc} Washout`
          : `Azalt, Kes ve ${washoutDesc} Washout Sonrası Moklobemid Başla`,
        washoutDays,
        steps: isEn
          ? [
              {
                period: 'Phase 1 (Taper & Stop)',
                actionFrom: `Taper and discontinue ${fromDrug.name} at a pace that avoids withdrawal symptoms (except fluoxetine).`,
                actionTo: 'Do NOT start moclobemide.'
              },
              {
                period: `Phase 2 (${washoutDesc} Washout)`,
                actionFrom: 'Completely discontinued.',
                actionTo: 'Wait (Do NOT cross-taper).',
                notes: 'Per NHS SPS principles, allow roughly 5 half-lives for source drug clearance before starting moclobemide.'
              },
              {
                period: 'Phase 3 (Initiation)',
                actionFrom: 'Washout completed.',
                actionTo: 'Start moclobemide at standard initial dose.'
              }
            ]
          : [
              {
                period: '1. Faz (Taper & Kesim)',
                actionFrom: `${fromDrug.name} kesilme semptomlarından kaçınacak hızda azaltılıp kesilir (Fluoksetin hariç).`,
                actionTo: 'Moklobemid başlanmaz.'
              },
              {
                period: `2. Faz (${washoutDesc} Arınma)`,
                actionFrom: 'Tamamen kesilmiş durumda.',
                actionTo: 'Beklenir (Çapraz titrasyon yapılmaz).',
                notes: 'NHS SPS ilkelerine göre moklobemide geçerken kaynak ilacın yaklaşık 5 yarı ömrü kadar temizlenmesi beklenir.'
              },
              {
                period: '3. Faz (Başlangıç)',
                actionFrom: 'Arınma tamamlandı.',
                actionTo: 'Moklobemid standart başlangıç dozunda başlanır.'
              }
            ],
        clinicalCaveats: isEn
          ? [
              'Starting moclobemide earlier than 5 weeks after fluoxetine is contraindicated.',
              'Serotonergic cross-tapering is not recommended with RIMA agents.'
            ]
          : [
              'Fluoksetin sonrası 5 haftadan önce moklobemid başlanması kontrendikedir.',
              'Serotonerjik çapraz titrasyon RIMA ajanlarında önerilmez.'
            ],
        withdrawalRisk: fromDrug.id === 'paroxetine' || fromDrug.id === 'venlafaxine' ? 'high' : 'moderate',
        sourceRef: 'NHS SPS Switching Antidepressants'
      };
    }

    // Rule C: From Fluoxetine -> other antidepressants
    if (fromDrug.id === 'fluoxetine') {
      const hasStrongCyp2d6Issue =
        toDrug.id === 'vortioxetine' || toDrug.id === 'duloxetine' || toDrug.id === 'venlafaxine';
      return {
        fromId: fromDrugId,
        toId: toDrugId,
        blocked: false,
        strategy: 'washout',
        strategyTitle: isEn
          ? 'Stop Fluoxetine, Wait 4–7 Days & Start Low Dose (NHS SPS)'
          : 'Fluoksetini Kes, 4–7 Gün Bekle ve Düşük Dozla Başla (NHS SPS)',
        washoutDays: 7,
        steps: isEn
          ? [
              {
                period: 'Day 1 (Stop Fluoxetine)',
                actionFrom: `Discontinue fluoxetine (${parsedAdDose} mg/day).`,
                actionTo: 'Do NOT start (avoid full standard dose the same or next day).',
                notes: 'Long half-life of fluoxetine/norfluoxetine provides natural self-tapering; monitor closely if prior dose was high.'
              },
              {
                period: 'After 4–7 Days (Cautious Start)',
                actionFrom: 'Off fluoxetine (active metabolite and CYP2D6 inhibition remain present in plasma).',
                actionTo: `Initiate ${toDrug.name} at a LOW starting dose.`,
                notes: 'NHS SPS advice: Norfluoxetine and CYP2D6 inhibition persist up to 5 weeks, so do not rush to full doses.'
              },
              {
                period: 'Following Weeks (Slow Titration)',
                actionFrom: 'Active metabolite slowly clears (up to 5–6 weeks).',
                actionTo: 'Carefully titrate over weeks while monitoring side effects and serotonergic signs.',
                notes: hasStrongCyp2d6Issue
                  ? 'CAUTION: Fluoxetine is a strong CYP2D6 inhibitor! Halve vortioxetine starting/ceiling dose (max 10 mg/day); venlafaxine/duloxetine levels may rise.'
                  : 'Account for drug interactions and serotonergic burden for up to 5 weeks.'
              }
            ]
          : [
              {
                period: '1. Gün (Fluoksetin Kesimi)',
                actionFrom: `Fluoksetin (${parsedAdDose} mg/gün) kesilir.`,
                actionTo: 'Başlanmaz (aynı gün veya ertesi gün standart tam doz başlanmaz).',
                notes: 'Fluoksetin ve norfluoksetinin uzun yarı ömrü nedeniyle doğal bir kademeli düşüş olur; ancak yüksek dozlarda kısa geçiş dönemi hekimce izlenebilir.'
              },
              {
                period: '4–7 Gün Sonra (Temkinli Başlangıç)',
                actionFrom: 'Fluoksetin alınmıyor (plazmada aktif metabolit ve CYP2D6 inhibisyonu halen mevcuttur).',
                actionTo: `${toDrug.name} DÜŞÜK başlangıç dozunda başlanır.`,
                notes: 'NHS SPS önerisi: Norfluoksetin ve CYP2D6 inhibisyonu 5 haftaya kadar sürdüğünden tam başlangıç dozuna acele edilmez.'
              },
              {
                period: 'İlerleyen Haftalar (Yavaş Titrasyon)',
                actionFrom: 'Aktif metabolit düzeyleri yavaşça temizlenir (5–6 haftaya dek).',
                actionTo: 'Yan etki ve serotonerjik belirtiler izlenerek haftalar içinde dikkatli doz titrasyonu yapılır.',
                notes: hasStrongCyp2d6Issue
                  ? 'DİKKAT: Fluoksetin güçlü CYP2D6 inhibitörüdür! Vortioksetin başlanacaksa başlangıç/tavan doz yarıya indirilmelidir (maks 10 mg/gün); venlafaksin/duloksetin kan düzeyleri artabilir.'
                  : 'İlaç etkileşimi ve serotonerjik yük 5 hafta boyunca dikkate alınmalıdır.'
              }
            ],
        clinicalCaveats: isEn
          ? [
              'Because active metabolite (norfluoxetine) and potent CYP2D6 blockade persist for weeks after stopping fluoxetine, start the new agent low.',
              'Monitor seizure threshold when switching to bupropion, and serotonergic load/activation when switching to mirtazapine/SSRI/SNRI.'
            ]
          : [
              'Fluoksetin kesildikten sonraki ilk haftalarda vücutta aktif metabolit (norfluoksetin) ve güçlü CYP2D6 blokajı devam ettiği için yeni ilaca düşük dozla başlanmalıdır.',
              'Bupropion geçişinde nöbet eşiği, mirtazapin/SSRI/SNRI geçişinde serotonerjik aşırı yük ve uyarılma belirtileri takip edilir.'
            ],
        withdrawalRisk: 'low',
        sourceRef: isEn ? 'NHS SPS Switching from Fluoxetine · Vortioxetine FDA/SmPC' : 'NHS SPS Switching from Fluoxetine · Vortioxetine KÜB/FDA'
      };
    }

    // Rule D: High discontinuation-risk agents (Paroxetine, Venlafaxine)
    if (fromDrug.id === 'paroxetine' || fromDrug.id === 'venlafaxine') {
      const sameSerotonergicSwitch = toDrug.class === 'SSRI' || toDrug.class === 'SNRI';
      return {
        fromId: fromDrugId,
        toId: toDrugId,
        blocked: false,
        strategy: 'cross_taper',
        strategyTitle: isEn
          ? `Individualized Slow Cross-Taper — High Discontinuation Risk (${fromDrug.name})`
          : `Bireyselleştirilmiş Yavaş Çapraz Titrasyon — Yüksek Kesilme Riski (${fromDrug.name})`,
        washoutDays: 0,
        steps: isEn
          ? [
              {
                period: 'Phase 1 (Initiate Gradual Taper)',
                actionFrom: `Begin tapering ${fromDrug.name} (${parsedAdDose} mg/day) at a tolerated pace (no rigid fixed-day rule).`,
                actionTo: `Add ${toDrug.name} at its lowest starting dose.`,
                notes: 'Paroxetine is a strong CYP2D6 inhibitor; keep target drugs (e.g., duloxetine, venlafaxine, vortioxetine) low initially due to interaction.'
              },
              {
                period: 'Phase 2 (Symptom- & Tolerance-Guided Taper)',
                actionFrom: 'If no FINISH/discontinuation symptoms occur, step down gradually (e.g., 20–25% or patient-tolerated hyperbolic steps).',
                actionTo: 'Carefully uptitrate target drug while monitoring serotonergic symptoms.',
                notes: 'Short half-life means a fixed 12–14 day schedule is often inadequate; long-term users may need weeks to months.'
              },
              {
                period: 'Phase 3 (Completion & Monitoring)',
                actionFrom: 'Discontinue final low dose; if discontinuation symptoms emerge, consider briefly stepping back to prior tolerated dose.',
                actionTo: sameSerotonergicSwitch
                  ? `Titrate ${toDrug.name} to target therapeutic range per response and tolerability.`
                  : `Continue ${toDrug.name} as monotherapy.`
              }
            ]
          : [
              {
                period: 'Faz 1 (Kademeli Azaltma Başlangıcı)',
                actionFrom: `${fromDrug.name} (${parsedAdDose} mg/gün) tolere edilen hızda kademeli azaltılmaya başlanır (tek tip sabit gün zorunluluğu yoktur).`,
                actionTo: `${toDrug.name} en düşük başlangıç dozunda eklenir.`,
                notes: 'Paroksetin güçlü CYP2D6 inhibitörüdür; hedef ilaç (örn. duloksetin, venlafaksin, vortioksetin) başlangıçta etkileşim nedeniyle düşük tutulur.'
              },
              {
                period: 'Faz 2 (Semptom ve Tolerans Rehberliğinde Azaltım)',
                actionFrom: 'FINISH / kesilme belirtileri yoksa doz basamaklı (örneğin %20–25 veya hastanın tolere ettiği hiperbolik basamaklarla) azaltılır.',
                actionTo: 'Hedef ilacın dozu serotonerjik belirtiler izlenerek dikkatle artırılır.',
                notes: 'Kısa yarı ömür nedeniyle sabit 12–14 günlük şema her hastada yeterli değildir; uzun süreli kullanımda haftalar veya aylar süren azaltım gerekebilir.'
              },
              {
                period: 'Faz 3 (Tamamlama ve İzlem)',
                actionFrom: 'Son düşük doz kesilir; kesilme belirtisi gelişirse bir önceki tolere edilen basamağa geçici dönüş değerlendirilir.',
                actionTo: sameSerotonergicSwitch
                  ? `${toDrug.name} klinik yanıt ve tolerabiliteye göre hedef aralığa çıkarılır.`
                  : `${toDrug.name} tekli tedavi olarak sürdürülür.`
              }
            ],
        clinicalCaveats: isEn
          ? [
              `${fromDrug.name} carries one of the highest antidepressant discontinuation risks; abrupt cessation or rigid rapid schedules are not recommended.`,
              'When switching paroxetine -> vortioxetine, keep vortioxetine dose low (max 10 mg/day) until strong CYP2D6 inhibition clears.'
            ]
          : [
              `${fromDrug.name} en yüksek antidepresan kesilme sendromu riskine sahip ajanlardandır; ani kesme veya katı hızlı takvim önerilmez.`,
              'Paroksetin -> vortioksetin geçişinde güçlü CYP2D6 inhibisyonu arınıncaya kadar vortioksetin dozu düşük tutulmalıdır (maks 10 mg/gün).'
            ],
        withdrawalRisk: 'high',
        sourceRef: 'NHS SPS · NICE NG222 · Maudsley Deprescribing Guidelines'
      };
    }

    // Rule E: Same-class SSRI <-> SSRI
    if (fromDrug.class === 'SSRI' && toDrug.class === 'SSRI') {
      const citalopramQtcWarning =
        fromDrug.id === 'citalopram' || toDrug.id === 'citalopram' || toDrug.id === 'escitalopram';
      return {
        fromId: fromDrugId,
        toId: toDrugId,
        blocked: false,
        strategy: 'cross_taper',
        strategyTitle: isEn
          ? 'Direct Switch (Low–Moderate Dose) or Brief Cross-Taper (High Dose)'
          : 'Doğrudan Değişim (Düşük-Orta Doz) veya Kısa Çapraz Titrasyon (Yüksek Doz)',
        washoutDays: 0,
        steps: isEn
          ? [
              {
                period: 'Approach Selection (Dose & Duration Dependent)',
                actionFrom:
                  parsedAdDose <= fromDrug.highDoseThresholdMg / 2 && treatmentDuration === 'short'
                    ? `Stop ${fromDrug.name} (${parsedAdDose} mg).`
                    : `Taper ${fromDrug.name} (${parsedAdDose} mg) over 1–2 weeks.`,
                actionTo:
                  parsedAdDose <= fromDrug.highDoseThresholdMg / 2 && treatmentDuration === 'short'
                    ? `Start ${toDrug.name} next day at low-to-standard equivalent dose.`
                    : `Start ${toDrug.name} at low dose and gradually increase.`,
                notes: 'NHS SPS: Direct switch or brief cross-taper can be used within SSRIs; cross-tapering is safer at higher doses or in sensitive patients.'
              },
              {
                period: 'Monitoring Period (First 2–4 Weeks)',
                actionFrom: 'Completely discontinued.',
                actionTo: 'Monitor serotonergic signs, discontinuation symptoms, and tolerability.'
              }
            ]
          : [
              {
                period: 'Yaklaşım Seçimi (Doza ve Süreye Bağlı)',
                actionFrom:
                  parsedAdDose <= fromDrug.highDoseThresholdMg / 2 && treatmentDuration === 'short'
                    ? `${fromDrug.name} (${parsedAdDose} mg) kesilir.`
                    : `${fromDrug.name} (${parsedAdDose} mg) 1–2 hafta içinde kademeli azaltılır.`,
                actionTo:
                  parsedAdDose <= fromDrug.highDoseThresholdMg / 2 && treatmentDuration === 'short'
                    ? `Ertesi gün ${toDrug.name} düşük-standart eşdeğer dozda doğrudan başlanır.`
                    : `${toDrug.name} düşük başlangıç dozunda başlanıp kademeli artırılır.`,
                notes: 'NHS SPS: SSRI içi geçişte doğrudan değişim veya kısa çapraz titrasyon uygulanabilir; yüksek dozlarda ve duyarlı hastalarda çapraz titrasyon daha güvenlidir.'
              },
              {
                period: 'İzlem Dönemi (İlk 2–4 Hafta)',
                actionFrom: 'Tamamen kesilmiş durumda.',
                actionTo: 'Serotonerjik belirtiler, kesilme semptomları ve tolerans izlenir.'
              }
            ],
        clinicalCaveats: [
          citalopramQtcWarning
            ? isEn
              ? 'Account for cumulative QTc burden and concurrent CYP2C19 inhibitors during overlap in citalopram/escitalopram switches.'
              : 'Sitalopram/Essitalopram geçişlerinde çakışma döneminde toplam QTc yükü ve eş zamanlı CYP2C19 inhibitörleri dikkate alınmalıdır.'
            : isEn
            ? 'Slow down the taper if discontinuation symptoms emerge despite switching within the same class.'
            : 'Aynı sınıfta olmalarına rağmen kesilme belirtisi gelişirse hız yavaşlatılmalıdır.'
        ],
        withdrawalRisk: 'moderate',
        sourceRef: 'NHS SPS Switching SSRIs'
      };
    }

    // Rule F: Mapped Cross-taper across SSRI/SNRI/Multimodal/NaSSA/NDRI
    const toBupropionWarning =
      toDrug.id === 'bupropion'
        ? isEn
          ? 'Bupropion is NOT serotonergic and will NOT mask SSRI/SNRI withdrawal — taper the source drug slowly enough to prevent discontinuation syndrome!'
          : 'Bupropion serotonerjik değildir; kaynak SSRI/SNRI kesilmesini MASKELİYOR OLMAZ — bu nedenle kaynak ilaç kesilme riskini önleyecek şekilde yeterince yavaş azaltılmalıdır!'
        : '';

    return {
      fromId: fromDrugId,
      toId: toDrugId,
      blocked: false,
      strategy: 'cross_taper',
      strategyTitle: isEn
        ? `Agent-Specific Gradual Cross-Taper (${fromDrug.name} -> ${toDrug.name})`
        : `Ajanlara Özgü Kademeli Çapraz Titrasyon (${fromDrug.name} -> ${toDrug.name})`,
      washoutDays: 0,
      steps: isEn
        ? [
            {
              period: 'Phase 1 (Taper + Low-Dose Start)',
              actionFrom: `Begin tapering ${fromDrug.name} (${parsedAdDose} mg/day) at a tolerable rate.`,
              actionTo: `Add ${toDrug.name} at lowest starting dose.`,
              notes: 'Monitor serotonergic signs, blood pressure/sedation, and CYP interactions during cross-overlap.'
            },
            {
              period: 'Phase 2 (Symptom- & Tolerability-Guided Switch)',
              actionFrom: 'Taper off over typically 1–3+ week steps per patient tolerance.',
              actionTo: 'Gradually titrate target medication based on clinical response and safety.'
            },
            {
              period: 'Phase 3 (Monotherapy Transition & Review)',
              actionFrom: 'Previous drug discontinued.',
              actionTo: `Maintain ${toDrug.name} with 4–8 week efficacy and tolerability follow-up.`
            }
          ]
        : [
            {
              period: 'Faz 1 (Azaltma + Düşük Doz Başlangıç)',
              actionFrom: `${fromDrug.name} (${parsedAdDose} mg/gün) tolere edilebilir hızda azaltılmaya başlanır.`,
              actionTo: `${toDrug.name} en düşük başlangıç dozunda eklenir.`,
              notes: 'Çapraz yüklenme sırasında serotonerjik semptomlar, tansiyon/sedasyon ve CYP etkileşimleri izlenir.'
            },
            {
              period: 'Faz 2 (Semptom ve Yan Etki Odaklı Geçiş)',
              actionFrom: 'Hasta toleransına göre genellikle 1–3+ haftalık adımlarla azaltılıp kesilir.',
              actionTo: 'Hedef ilacın dozu klinik yanıta ve güvenliğe göre kademeli titre edilir.'
            },
            {
              period: 'Faz 3 (Monoterapiye Geçiş ve Değerlendirme)',
              actionFrom: 'Eski ilaç kesilmiştir.',
              actionTo: `${toDrug.name} ile idame ve 4–8 haftalık etkinlik/tolerabilite izlemi.`
            }
          ],
      clinicalCaveats: isEn
        ? [
            toBupropionWarning ||
              'Cross-taper speed is not fixed; pause or slow down if discontinuation symptoms or serotonergic adverse effects arise.',
            toDrug.id === 'bupropion'
              ? 'Bupropion is a strong CYP2D6 inhibitor and may lower seizure threshold; screen for seizure risk factors.'
              : 'Allow adequate dose and duration before declaring non-response to the new agent.'
          ]
        : [
            toBupropionWarning || 'Çapraz titrasyon hızı sabit değildir; kesilme belirtisi veya serotonerjik yan etki ortaya çıkarsa hekim tarafından duraklatılır veya yavaşlatılır.',
            toDrug.id === 'bupropion'
              ? 'Bupropion güçlü CYP2D6 inhibitörüdür ve nöbet eşiğine etki edebilir; risk faktörleri sorgulanmalıdır.'
              : 'Yeni ilaca yanıtsızlık kararı verilmeden önce yeterli doz ve süre beklenmelidir.'
          ],
      withdrawalRisk: 'moderate',
      sourceRef: 'NHS SPS Switching Antidepressants & NICE NG222'
    };
  }, [fromDrugId, toDrugId, fromDrug, toDrug, parsedAdDose, treatmentDuration, highRiskContext, isEn]);

  // Antipsychotic equivalence calculation with strict input validation
  const apParseResult = useMemo(() => {
    const trimmed = sourceDoseRaw.trim();
    if (!trimmed) {
      return {
        valid: false as const,
        error: isEn ? 'Daily antipsychotic dose is required.' : 'Günlük antipsikotik dozu girilmelidir.'
      };
    }
    const val = Number(trimmed);
    if (!Number.isFinite(val) || val <= 0 || val > 3000) {
      return {
        valid: false as const,
        error: isEn ? 'Enter a valid positive dose (>0 mg/day).' : 'Geçerli bir pozitif doz giriniz (>0 mg/gün).'
      };
    }
    return { valid: true as const, value: val };
  }, [sourceDoseRaw, isEn]);

  const localizedApList = useMemo(() => {
    if (!isEn) return ANTIPSYCHOTIC_EQUIVALENTS;
    return ANTIPSYCHOTIC_EQUIVALENTS.map((item) => ({
      ...item,
      ...(EN_ANTIPSYCHOTIC_FIELDS[item.id] as any)
    }));
  }, [isEn]);

  const calculatedEquivalents = useMemo(() => {
    if (!apParseResult.valid || isLaiInvolved) return [];
    const sourceObj = localizedApList.find((a) => a.id === sourceAntipsychoticId);
    if (!sourceObj) return [];
    const cpzEquivalent = apParseResult.value / sourceObj.ratioToCpz;

    return localizedApList.map((target) => ({
      ...target,
      calculatedDose: Math.round(cpzEquivalent * target.ratioToCpz * 10) / 10,
      isSource: target.id === sourceAntipsychoticId
    }));
  }, [sourceAntipsychoticId, apParseResult, isLaiInvolved, localizedApList]);

  // Benzodiazepine harmonized ASAM 2025 equivalences
  const benzoFactors = useMemo(
    () =>
      ({
        alprazolam: {
          factor: 20,
          label: isEn
            ? '0.5 mg Alprazolam ≈ 10 mg Diazepam (Ashton: 20x; some clinical tables: 10–20x)'
            : '0.5 mg Alprazolam ≈ 10 mg Diazepam (Ashton: 20x; bazı klinik tablolar: 10–20x)'
        },
        clonazepam: {
          factor: 20,
          label: isEn
            ? '0.5 mg Clonazepam ≈ 10 mg Diazepam (Ashton: 20x; clinical range: 10–20x)'
            : '0.5 mg Klonazepam ≈ 10 mg Diazepam (Ashton: 20x; klinik aralık: 10–20x)'
        },
        lorazepam: {
          factor: 10,
          label: isEn
            ? '1 mg Lorazepam ≈ 10 mg Diazepam (Ashton: 10x; some references: 5–10x)'
            : '1 mg Lorazepam ≈ 10 mg Diazepam (Ashton: 10x; bazı kaynaklarda 5–10x)'
        },
        diazepam: {
          factor: 1,
          label: isEn ? 'Reference Molecule (1:1)' : 'Referans Molekül (1:1)'
        }
      }) as const,
    [isEn]
  );

  const parsedBenzoDose = useMemo(() => {
    const trimmed = benzoDoseRaw.trim();
    if (!trimmed) return null;
    const val = Number(trimmed);
    return Number.isFinite(val) && val > 0 && val <= 200 ? val : null;
  }, [benzoDoseRaw]);

  const diazepamEquivalent = useMemo(() => {
    if (parsedBenzoDose === null) return null;
    return Math.round(parsedBenzoDose * benzoFactors[benzoType].factor * 10) / 10;
  }, [benzoType, parsedBenzoDose, benzoFactors]);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-[#E9EEF3] border border-[#D5DEE7] p-5 rounded-2xl space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#1B2A41]">
          <Repeat className="w-4 h-4 text-[#1B2A41]" />
          <span>{isEn ? 'Switching Principles, Approximate Equivalence & ASAM 2025' : 'İlaç Geçiş İlkeleri, Yaklaşık Eşdeğerlik & ASAM 2025'}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-semibold text-[#0F1C2E] font-serif mt-1">
          {isEn ? 'Psychotropic Switching & Approximate Dose Equivalence' : 'Psikotrop İlaç Geçişi & Yaklaşık Doz Eşdeğerliği'}
        </h2>
        <p className="text-xs sm:text-sm text-[#3B4E5C] max-w-3xl leading-relaxed">
          {isEn
            ? 'Agent-specific switching framework, approximate antipsychotic dose equivalence reference, and benzodiazepine tapering principles based on NHS SPS, Maudsley, NICE, and ASAM (2025).'
            : 'NHS SPS, Maudsley, NICE ve ASAM (2025) ilkelerine dayalı ajana özgü geçiş çerçevesi, antipsikotik yaklaşık eşdeğerlik referansı ve benzodiazepin azaltma ilkeleri.'}
        </p>

        {/* Sub-Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#D5DEE7]">
          {[
            { id: 'antidepressant', label: isEn ? '1. Antidepressant Switching' : '1. Antidepresan Geçiş Çerçevesi', icon: <Repeat className="w-3.5 h-3.5" /> },
            { id: 'antipsychotic', label: isEn ? '2. Antipsychotic Equivalence' : '2. Antipsikotik Yaklaşık Eşdeğerlik', icon: <Calculator className="w-3.5 h-3.5" /> },
            { id: 'benzo', label: isEn ? '3. Benzodiazepines (ASAM 2025)' : '3. Benzodiazepin (ASAM 2025)', icon: <TrendingDown className="w-3.5 h-3.5" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap select-none ${
                activeSubTab === tab.id
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                  : 'bg-white hover:bg-[#F7F8F6] text-[#3B4E5C] hover:text-[#1B2A41] border-[#D5DEE7]'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Section 18 Mandatory Switching Disclaimer */}
      <div className="p-3.5 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl flex items-start gap-2.5 text-xs text-[#724e10]">
        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#724e10]" />
        <p className="leading-relaxed">
          {isEn
            ? 'Medication switches and tapering require individualized physician supervision. This content must not be used to self-adjust or switch medications.'
            : 'İlaç geçişleri ve doz azaltımı bireyselleştirilmiş hekim gözetimi gerektirir. Bu içerik kendi kendine ilaç değiştirmek için kullanılmamalıdır.'}
        </p>
      </div>

      {/* ========================================================
          1. ANTIDEPRESSANT SWITCHING TAB
          ======================================================== */}
      {activeSubTab === 'antidepressant' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#D5DEE7] p-5 rounded-2xl space-y-4">
            <h3 className="text-sm font-semibold text-[#0F1C2E] font-serif flex items-center gap-1.5">
              <Pill className="w-4 h-4 text-[#1B2A41]" />
              <span>{isEn ? 'Select Source, Target Medication & Clinical Context:' : 'Kaynak, Hedef İlaç ve Klinik Bağlamı Seçiniz:'}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* FROM Drug */}
              <div className="p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-2">
                <span className="text-[11px] font-bold uppercase font-mono text-[#566A77] block">
                  {isEn ? 'DRUG A: Current / Discontinuing Agent' : 'A İLACI: Mevcut / Kesilecek İlaç'}
                </span>
                <select
                  value={fromDrugId}
                  onChange={(e) => setFromDrugId(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#D5DEE7] rounded-lg text-xs font-semibold text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]"
                >
                  {localizedAdList.map((ad) => (
                    <option key={ad.id} value={ad.id}>
                      {ad.name} ({ad.class})
                    </option>
                  ))}
                </select>
                <div className="text-[11px] text-[#566A77] space-y-0.5">
                  <div>{isEn ? `Half-Life: ${fromDrug.halfLife}` : `Yarı Ömür: ${fromDrug.halfLife}`}</div>
                  <div>{isEn ? `Usual Range: ${fromDrug.typicalRange}` : `Olağan Aralık: ${fromDrug.typicalRange}`}</div>
                </div>
              </div>

              {/* TO Drug */}
              <div className="p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-2">
                <span className="text-[11px] font-bold uppercase font-mono text-[#566A77] block">
                  {isEn ? 'DRUG B: Target Agent to Start' : 'B İLACI: Başlanacak Hedef İlaç'}
                </span>
                <select
                  value={toDrugId}
                  onChange={(e) => setToDrugId(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#D5DEE7] rounded-lg text-xs font-semibold text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]"
                >
                  {localizedAdList.map((ad) => (
                    <option key={ad.id} value={ad.id}>
                      {ad.name} ({ad.class})
                    </option>
                  ))}
                </select>
                <div className="text-[11px] text-[#566A77] space-y-0.5">
                  <div>{isEn ? `Half-Life: ${toDrug.halfLife}` : `Yarı Ömür: ${toDrug.halfLife}`}</div>
                  <div>{isEn ? `Usual Range: ${toDrug.typicalRange}` : `Olağan Aralık: ${toDrug.typicalRange}`}</div>
                </div>
              </div>
            </div>

            {/* Context Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-[#D5DEE7]">
              <div>
                <label className="text-[11px] font-bold text-[#3B4E5C] block mb-1">
                  {isEn ? 'Current Daily Dose (mg/day)' : 'Mevcut Günlük Doz (mg/gün)'}
                </label>
                <input
                  type="number"
                  min="1"
                  step="5"
                  value={currentDoseRaw}
                  onChange={(e) => setCurrentDoseRaw(e.target.value)}
                  className="w-full p-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg text-xs font-mono font-bold text-[#0F1C2E]"
                  placeholder={isEn ? 'e.g., 50' : 'Örn: 50'}
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[#3B4E5C] block mb-1">
                  {isEn ? 'Duration of Use' : 'Kullanım Süresi'}
                </label>
                <select
                  value={treatmentDuration}
                  onChange={(e) => setTreatmentDuration(e.target.value as any)}
                  className="w-full p-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg text-xs font-semibold text-[#0F1C2E]"
                >
                  <option value="short">{isEn ? '< 4 weeks (Short-term)' : '< 4 hafta (Kısa süreli)'}</option>
                  <option value="long">{isEn ? '>= 4 weeks (Long-term / maintenance)' : '>= 4 hafta (Uzun süreli / idame)'}</option>
                  <option value="unknown">{isEn ? 'Unknown / Uncertain' : 'Bilinmiyor / Belirsiz'}</option>
                </select>
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 p-2 w-full bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg cursor-pointer text-xs text-[#0F1C2E]">
                  <input
                    type="checkbox"
                    checked={highRiskContext}
                    onChange={(e) => setHighRiskContext(e.target.checked)}
                    className="w-4 h-4 accent-[#1B2A41]"
                  />
                  <span>{isEn ? 'Pregnancy, severe relapse, CYP co-drug, or high risk' : 'Gebelik, ağır nüks, ek CYP ilacı veya çoklu risk'}</span>
                </label>
              </div>
            </div>
          </div>

          {/* Output Card or Blocker */}
          <div className="bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#1B2A41] text-white flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-mono text-white/75 uppercase tracking-wider block">
                  {switchGuidance.sourceRef}
                </span>
                <h4 className="text-base font-semibold font-serif text-white flex items-center gap-2 mt-0.5">
                  <Repeat className="w-4 h-4 text-[#c6ded0]" />
                  <span>{switchGuidance.strategyTitle}</span>
                </h4>
              </div>

              <span
                className={`px-2.5 py-1 text-xs font-mono font-bold rounded border ${
                  switchGuidance.withdrawalRisk === 'critical' || switchGuidance.withdrawalRisk === 'high'
                    ? 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc8]'
                    : switchGuidance.withdrawalRisk === 'moderate'
                    ? 'bg-[#f6ecd6] text-[#724e10] border-[#e6d5ad]'
                    : 'bg-[#E9EEF3] text-[#1B2A41] border-[#c6ded0]'
                }`}
              >
                {switchGuidance.blocked
                  ? isEn
                    ? 'AUTOMATED SCHEDULE BLOCKED'
                    : 'OTOMATİK TAKVİM ENGELLENDİ'
                  : `${isEn ? 'Discontinuation/Toxicity Risk' : 'Kesilme/Toksisite Riski'}: ${
                      isEn
                        ? switchGuidance.withdrawalRisk === 'critical'
                          ? 'CRITICAL'
                          : switchGuidance.withdrawalRisk === 'high'
                          ? 'HIGH'
                          : switchGuidance.withdrawalRisk === 'moderate'
                          ? 'MODERATE'
                          : 'LOW'
                        : switchGuidance.withdrawalRisk === 'critical'
                        ? 'KRİTİK'
                        : switchGuidance.withdrawalRisk === 'high'
                        ? 'YÜKSEK'
                        : switchGuidance.withdrawalRisk === 'moderate'
                        ? 'ORTA'
                        : 'DÜŞÜK'
                    }`}
              </span>
            </div>

            <div className="p-5 space-y-4">
              {switchGuidance.blocked ? (
                <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29] space-y-2">
                  <p className="font-bold text-sm">
                    {isEn ? 'Individualized clinical assessment required' : 'Kişiselleştirilmiş klinik değerlendirme gereklidir'}
                  </p>
                  <ul className="list-disc list-inside space-y-1">
                    {switchGuidance.clinicalCaveats.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1B2A41] font-mono block">
                    {isEn
                      ? 'Clinical Phases (Guideline Framework — Individual Pace Set by Physician)'
                      : 'Klinik Fazlar (Kılavuz Çerçevesi — Bireysel Hız Hekimce Ayarlanır)'}
                  </span>

                  <div className="space-y-3">
                    {switchGuidance.steps.map((step, idx) => (
                      <div key={idx} className="border border-[#D5DEE7] rounded-xl p-3.5 bg-[#F7F8F6] space-y-2">
                        <span className="px-2.5 py-0.5 bg-[#1B2A41] text-white text-[11px] font-mono font-bold rounded inline-block">
                          {step.period}
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                          <div className="p-2.5 bg-[#fdf3f2] border border-[#ebcbc8] rounded-lg">
                            <span className="text-[10px] font-bold uppercase text-[#8c2d29] font-mono block">
                              {isEn ? `Prior Agent (${fromDrug.name}):` : `Eski İlaç (${fromDrug.name}):`}
                            </span>
                            <p className="text-[#8c2d29] font-medium mt-0.5">{step.actionFrom}</p>
                          </div>
                          <div className="p-2.5 bg-[#E9EEF3] border border-[#c6ded0] rounded-lg">
                            <span className="text-[10px] font-bold uppercase text-[#1B2A41] font-mono block">
                              {isEn ? `New Agent (${toDrug.name}):` : `Yeni İlaç (${toDrug.name}):`}
                            </span>
                            <p className="text-[#1B2A41] font-medium mt-0.5">{step.actionTo}</p>
                          </div>
                        </div>
                        {step.notes && (
                          <p className="text-[11px] text-[#566A77]">
                            {isEn ? `Clinical note: ${step.notes}` : `Klinik not: ${step.notes}`}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#724e10] font-mono uppercase">
                      <AlertTriangle className="w-4 h-4 text-[#724e10]" />
                      <span>{isEn ? 'Clinical Safety Notes:' : 'Klinik Güvenlik Notları:'}</span>
                    </div>
                    <ul className="list-disc list-inside text-xs text-[#724e10] space-y-1 leading-relaxed">
                      {switchGuidance.clinicalCaveats.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          2. ANTIPSYCHOTIC APPROXIMATE EQUIVALENCE TAB
          ======================================================== */}
      {activeSubTab === 'antipsychotic' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#D5DEE7] p-5 rounded-2xl space-y-4">
            <h3 className="text-sm font-semibold text-[#0F1C2E] font-serif flex items-center gap-1.5">
              <Calculator className="w-4 h-4 text-[#1B2A41]" />
              <span>{isEn ? 'Oral Antipsychotic Dose Entry & Approximate Equivalence Reference:' : 'Antipsikotik Oral Doz Girişi & Yaklaşık Eşdeğerlik Referansı:'}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-[#3B4E5C] block mb-1">
                  {isEn ? 'Current Antipsychotic:' : 'Mevcut Antipsikotik İlaç:'}
                </label>
                <select
                  value={sourceAntipsychoticId}
                  onChange={(e) => setSourceAntipsychoticId(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg text-xs font-semibold text-[#0F1C2E]"
                >
                  {localizedApList.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-[#3B4E5C] block mb-1">
                  {isEn ? 'Daily Oral Dose (mg/day):' : 'Günlük Oral Doz (mg/gün):'}
                </label>
                <input
                  type="number"
                  min="0.5"
                  step="0.5"
                  value={sourceDoseRaw}
                  onChange={(e) => setSourceDoseRaw(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg text-xs font-bold font-mono tabular-nums text-[#0F1C2E]"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 p-3 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-xs text-[#0F1C2E] cursor-pointer">
              <input
                type="checkbox"
                checked={isLaiInvolved}
                onChange={(e) => setIsLaiInvolved(e.target.checked)}
                className="w-4 h-4 accent-[#1B2A41]"
              />
              <span>
                {isEn
                  ? 'Long-acting injectable (LAI / depot) antipsychotic switch is involved.'
                  : 'Uzun etkili enjektabl (LAI / depo) antipsikotik geçişi söz konusudur.'}
              </span>
            </label>
          </div>

          {isLaiInvolved ? (
            <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc8] rounded-2xl text-xs text-[#8c2d29] space-y-2">
              <p className="font-bold text-sm">
                {isEn
                  ? 'Individualized clinical assessment required (LAI / Depot Switch)'
                  : 'Kişiselleştirilmiş klinik değerlendirme gereklidir (LAI / Depo Geçişi)'}
              </p>
              <p>
                {isEn
                  ? 'Long-acting injectable (LAI) antipsychotics exhibit pharmacokinetic tails lasting weeks to months and require agent-specific oral loading/overlap protocols (e.g., paliperidone palmitate, aripiprazole LAI, haloperidol decanoate). Simple oral CPZ equivalence ratios cannot be applied directly to LAI switches.'
                  : 'Uzun etkili enjektabl (LAI) antipsikotikler haftalar-aylar süren farmakokinetik kuyruk etkisine sahip olup ajana özgü oral yükleme/çakışma kuralları (ör. paliperidon palmitat, aripiprazol LAI, haloperidol dekanoat) gerektirir. Basit oral CPZ eşdeğerlik oranları LAI geçişlerinde doğrudan kullanılamaz.'}
              </p>
            </div>
          ) : !apParseResult.valid ? (
            <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc8] rounded-2xl text-xs text-[#8c2d29]">
              <strong>{isEn ? 'Calculation Blocked:' : 'Hesaplama Engellendi:'}</strong> {apParseResult.error}{' '}
              {isEn ? 'Individualized clinical assessment required.' : 'Kişiselleştirilmiş klinik değerlendirme gereklidir.'}
            </div>
          ) : (
            <>
              <div className="bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden">
                <div className="px-5 py-3 bg-[#1B2A41] text-white flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold font-mono">
                    {isEn
                      ? 'Approximate Consensus Dose Equivalents (CPZ 100 mg Reference — Not an Exact Conversion)'
                      : 'Yaklaşık Konsensüs Doz Eşdeğerleri (CPZ 100 mg Referansı — Kesin Dönüşüm Değildir)'}
                  </span>
                  <span className="text-[11px] text-white/80 font-mono">
                    {isEn ? 'Source: Andreasen / Gardner / Woods Methods' : 'Kaynak: Andreasen / Gardner / Woods Yaklaşımları'}
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#E9EEF3] text-[#0F1C2E] border-b border-[#D5DEE7] font-mono text-[11px]">
                      <tr>
                        <th className="p-3">{isEn ? 'Antipsychotic' : 'Antipsikotik İlaç'}</th>
                        <th className="p-3 text-right">{isEn ? 'Approx. Equivalent' : 'Yaklaşık Eşdeğer'}</th>
                        <th className="p-3">{isEn ? 'Clinical Dose Range' : 'Klinik Doz Aralığı'}</th>
                        <th className="p-3 text-center">EPS</th>
                        <th className="p-3 text-center">{isEn ? 'Metabolic' : 'Metabolik'}</th>
                        <th className="p-3">{isEn ? 'Switching Caution' : 'Geçiş Uyarısı'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D5DEE7]">
                      {calculatedEquivalents.map((item) => (
                        <tr key={item.id} className={item.isSource ? 'bg-[#f6ecd6]/60 font-semibold' : 'hover:bg-[#E9EEF3]'}>
                          <td className="p-3 font-bold text-[#0F1C2E]">{item.name}</td>
                          <td className="p-3 text-right font-mono font-bold text-[#1B2A41] tabular-nums">
                            ≈ {item.calculatedDose} {isEn ? 'mg/day' : 'mg/gün'}
                          </td>
                          <td className="p-3 text-[#3B4E5C] font-mono text-[11px]">{item.standardDoseRange}</td>
                          <td className="p-3 text-center">{item.epsRisk}</td>
                          <td className="p-3 text-center">{item.metabolicRisk}</td>
                          <td className="p-3 text-[11px] text-[#3B4E5C] max-w-xs">{item.switchCaution}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="p-4 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl text-xs text-[#724e10] space-y-1">
                <p className="font-bold">
                  {isEn ? 'Antipsychotic Switching Safety Principles (Maudsley & NICE CG178):' : 'Antipsikotik Geçiş Güvenlik İlkeleri (Maudsley & NICE CG178):'}
                </p>
                <p>
                  {isEn
                    ? 'Equivalence values above use the Woods (2003) / Gardner et al. (2010) 100 mg chlorpromazine consensus (e.g., 100 mg CPZ ≈ 5 mg olanzapine); WHO DDD / Leucht (2016) olanzapine-5 mg methods may yield slightly different ratios and never capture individual CYP, smoking, or age factors. Switches involving clozapine, D2 partial agonists (aripiprazole), or QTc-prolonging combinations require close ECG and symptom monitoring during overlap.'
                    : 'Yukarıdaki değerler Woods (2003) / Gardner ve ark. (2010) 100 mg klorpromazin konsensüsünü temel alır (ör. 100 mg CPZ ≈ 5 mg olanzapin); DSÖ DDD / Leucht (2016) olanzapin-5 mg yöntemleri farklı oranlar verebilir ve bireysel CYP/sigara/yaş faktörlerini kapsamaz. Klozapin, D2 parsiyel agonistleri (aripiprazol) ve QTc uzatan kombinasyonlarda çakışma dönemi yakın EKG ve semptom izlemi gerektirir.'}
                </p>
              </div>
            </>
          )}
        </div>
      )}

      {/* ========================================================
          3. BENZODIAZEPINE ASAM 2025 TAB
          ======================================================== */}
      {activeSubTab === 'benzo' && (
        <div className="space-y-6">
          <div className="bg-white border border-[#D5DEE7] p-5 rounded-2xl space-y-4">
            <h3 className="text-sm font-semibold text-[#0F1C2E] font-serif flex items-center gap-1.5">
              <TrendingDown className="w-4 h-4 text-[#1B2A41]" />
              <span>
                {isEn
                  ? 'Benzodiazepine Approximate Equivalence & ASAM 2025 Tapering Principles'
                  : 'Benzodiazepin Yaklaşık Eşdeğerlik & ASAM 2025 Azaltma İlkeleri'}
              </span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-[#3B4E5C] block mb-1">
                  {isEn ? 'Current Benzodiazepine:' : 'Kullanılan Benzodiazepin:'}
                </label>
                <select
                  value={benzoType}
                  onChange={(e) => setBenzoType(e.target.value as any)}
                  className="w-full p-2.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg text-xs font-semibold text-[#0F1C2E]"
                >
                  <option value="alprazolam">{isEn ? 'Alprazolam (0.5 mg ≈ 10 mg Diazepam [Ashton])' : 'Alprazolam (0.5 mg ≈ 10 mg Diazepam [Ashton])'}</option>
                  <option value="clonazepam">{isEn ? 'Clonazepam (0.5 mg ≈ 10 mg Diazepam [Ashton])' : 'Klonazepam (0.5 mg ≈ 10 mg Diazepam [Ashton])'}</option>
                  <option value="lorazepam">Lorazepam (1 mg ≈ 10 mg Diazepam [Ashton])</option>
                  <option value="diazepam">{isEn ? 'Diazepam (Reference)' : 'Diazepam (Referans)'}</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-[#3B4E5C] block mb-1">
                  {isEn ? 'Total Daily Dose (mg/day):' : 'Günlük Toplam Doz (mg/gün):'}
                </label>
                <input
                  type="number"
                  min="0.1"
                  step="0.25"
                  value={benzoDoseRaw}
                  onChange={(e) => setBenzoDoseRaw(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg text-xs font-bold font-mono tabular-nums text-[#0F1C2E]"
                />
              </div>
            </div>

            {diazepamEquivalent === null ? (
              <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">
                <strong>{isEn ? 'Invalid Dose:' : 'Geçersiz Doz:'}</strong>{' '}
                {isEn
                  ? 'Individualized clinical assessment required. Enter a positive daily dose.'
                  : 'Kişiselleştirilmiş klinik değerlendirme gereklidir. Pozitif bir günlük doz giriniz.'}
              </div>
            ) : (
              <>
                <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] text-[#1B2A41] rounded-xl space-y-1.5">
                  <span className="text-[10px] font-mono text-[#566A77] uppercase tracking-wider block">
                    {isEn
                      ? 'APPROXIMATE DIAZEPAM EQUIVALENT (METHOD-DEPENDENT ESTIMATE — NOT AN EXACT CONVERSION)'
                      : 'YAKLAŞIK DİAZEPAM EŞDEĞERİ (YÖNTEME BAĞLI TAHMİN — KESİN DÖNÜŞÜM DEĞİLDİR)'}
                  </span>
                  <div className="text-2xl font-bold font-mono tabular-nums text-[#0F1C2E]">
                    {parsedBenzoDose} mg {benzoType.toUpperCase()} ≈ {diazepamEquivalent} {isEn ? 'mg/day Diazepam' : 'mg/gün Diazepam'}
                  </div>
                  <p className="text-xs text-[#3B4E5C]">{benzoFactors[benzoType].label}</p>
                </div>

                <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-xs text-[#3B4E5C] space-y-2 leading-relaxed">
                  <div className="font-bold text-[#0F1C2E] uppercase font-mono">
                    {isEn ? 'ASAM 2025 Benzodiazepine Tapering Guideline Principles:' : 'ASAM 2025 Benzodiazepin Azaltma Kılavuzu İlkeleri:'}
                  </div>
                  {isEn ? (
                    <ul className="list-disc list-inside space-y-1">
                      <li>Initial reductions of <strong>5–10% of the total daily dose every 2–4 weeks</strong> are generally advised; most patients should not exceed <strong>25% every 2 weeks</strong>.</li>
                      <li>In long-term use or physical dependence, <strong>abrupt discontinuation is contraindicated</strong> (risk of seizures, delirium, and severe withdrawal).</li>
                      <li>Switching to diazepam is not mandatory for every patient; direct tapering of the current agent or gradual cross-over to a long-acting equivalent is individualized by the physician.</li>
                      <li>If significant withdrawal symptoms emerge, pause reductions and slow the pace; specialist supervision is mandatory with co-occurring opioid use or high-dose dependence.</li>
                    </ul>
                  ) : (
                    <ul className="list-disc list-inside space-y-1">
                      <li>Başlangıçta genellikle <strong>her 2–4 haftada toplam günlük dozun %5–10&apos;u</strong> oranında azaltım önerilir; çoğu hastada <strong>2 haftada %25&apos;in üzerine çıkılmamalıdır</strong>.</li>
                      <li>Uzun süreli kullanımda veya fiziksel bağımlılık riskinde <strong>ani kesme kontrendikedir</strong> (nöbet, deliryum ve şiddetli yoksunluk riski).</li>
                      <li>Her hastada zorunlu olarak diazepama geçmek şart değildir; mevcut ajanın doğrudan azaltımı veya uygun olgularda uzun etkili eşdeğere kademeli geçiş hekimce bireyselleştirilir.</li>
                      <li>Belirgin yoksunluk belirtisi gelişirse doz düşüşü duraklatılır ve hız yavaşlatılır; eşlik eden opioid kullanımı veya yüksek doz bağımlılıkta uzman gözetimi şarttır.</li>
                    </ul>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
