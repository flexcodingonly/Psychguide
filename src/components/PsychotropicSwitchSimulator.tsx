import React, { useState, useMemo } from 'react';
import {
  Repeat,
  AlertTriangle,
  Calculator,
  TrendingDown,
  Pill,
  ShieldAlert
} from 'lucide-react';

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

const ANTIPSYCHOTIC_EQUIVALENTS: AntipsychoticEquivalent[] = [
  {
    id: 'cpz',
    name: 'Klorpromazin (Referans)',
    genericName: 'Klorpromazin',
    ratioToCpz: 1.0,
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
    ratioToCpz: 0.02,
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
    ratioToCpz: 0.05,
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
    ratioToCpz: 0.02,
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
    ratioToCpz: 0.75,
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
    ratioToCpz: 0.075,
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
    ratioToCpz: 0.5,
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
    ratioToCpz: 0.8,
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

export const PsychotropicSwitchSimulator: React.FC = () => {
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

  const fromDrug = ANTIDEPRESSANTS.find((a) => a.id === fromDrugId)!;
  const toDrug = ANTIDEPRESSANTS.find((a) => a.id === toDrugId)!;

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
        strategyTitle: 'Geçiş Planı Oluşturulmadı — Aynı İlaç Seçildi',
        washoutDays: 0,
        steps: [],
        clinicalCaveats: ['Farklı bir hedef antidepresan seçiniz.'],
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
        strategyTitle: 'Kişiselleştirilmiş klinik değerlendirme gereklidir',
        washoutDays: 0,
        steps: [],
        clinicalCaveats: [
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
          strategyTitle: 'Zorunlu Uzun Yıkama (Washout): En Az 5–6 Hafta (Fluoksetin -> İrreversibl MAOI)',
          washoutDays: 35,
          steps: [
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
          clinicalCaveats: [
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
          strategyTitle: `Zorunlu Yıkama (Washout): Taper + Kesim Sonrası En Az ${minDays} Gün (Serotonerjik -> İrreversibl MAOI)`,
          washoutDays: minDays,
          steps: [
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
          clinicalCaveats: [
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
        strategyTitle: 'Zorunlu Yıkama (Washout): En Az 14 Gün (İrreversibl MAOI -> Antidepresan)',
        washoutDays: 14,
        steps: [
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
        clinicalCaveats: [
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
          strategyTitle: 'Kısa Yıkama Süresi: 24–48 Saat (Moklobemid [RIMA] -> Diğer Antidepresan)',
          washoutDays: 2,
          steps: [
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
          clinicalCaveats: [
            'RIMA ile irreversibl MAOI washout süreleri farklıdır; moklobemidden sonra genellikle 24–48 saatlik arınma yeterlidir.',
            'İlk günlerde ajitasyon ve serotonerjik belirtiler izlenir.'
          ],
          withdrawalRisk: 'moderate',
          sourceRef: 'NHS SPS & Moklobemid KÜB/SmPC'
        };
      }

      // Other antidepressant -> Moclobemide
      const washoutDesc =
        fromDrug.id === 'fluoxetine'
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
        strategyTitle: `Azalt, Kes ve ${washoutDesc} Washout Sonrası Moklobemid Başla`,
        washoutDays,
        steps: [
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
        clinicalCaveats: [
          'Fluoksetin sonrası 5 haftadan önce moklobemid başlanması kontrendikedir.',
          'Serotonerjik çapraz titrasyon RIMA ajanlarında önerilmez.'
        ],
        withdrawalRisk: fromDrug.id === 'paroxetine' || fromDrug.id === 'venlafaxine' ? 'high' : 'moderate',
        sourceRef: 'NHS SPS Switching Antidepressants'
      };
    }

    // Rule C: From Fluoxetine -> other antidepressants (NHS SPS: stop fluoxetine, wait 4–7 days, start low dose; beware 5-week norfluoxetine + CYP2D6 inhibition)
    if (fromDrug.id === 'fluoxetine') {
      const hasStrongCyp2d6Issue =
        toDrug.id === 'vortioxetine' || toDrug.id === 'duloxetine' || toDrug.id === 'venlafaxine';
      return {
        fromId: fromDrugId,
        toId: toDrugId,
        blocked: false,
        strategy: 'washout',
        strategyTitle: 'Fluoksetini Kes, 4–7 Gün Bekle ve Düşük Dozla Başla (NHS SPS)',
        washoutDays: 7,
        steps: [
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
        clinicalCaveats: [
          'Fluoksetin kesildikten sonraki ilk haftalarda vücutta aktif metabolit (norfluoksetin) ve güçlü CYP2D6 blokajı devam ettiği için yeni ilaca düşük dozla başlanmalıdır.',
          'Bupropion geçişinde nöbet eşiği, mirtazapin/SSRI/SNRI geçişinde serotonerjik aşırı yük ve uyarılma belirtileri takip edilir.'
        ],
        withdrawalRisk: 'low',
        sourceRef: 'NHS SPS Switching from Fluoxetine · Vortioxetine KÜB/FDA'
      };
    }

    // Rule D: High discontinuation-risk agents (Paroxetine, Venlafaxine) — NO rigid 12-14 day universal schedule!
    if (fromDrug.id === 'paroxetine' || fromDrug.id === 'venlafaxine') {
      const sameSerotonergicSwitch = toDrug.class === 'SSRI' || toDrug.class === 'SNRI';
      return {
        fromId: fromDrugId,
        toId: toDrugId,
        blocked: false,
        strategy: 'cross_taper',
        strategyTitle: `Bireyselleştirilmiş Yavaş Çapraz Titrasyon — Yüksek Kesilme Riski (${fromDrug.name})`,
        washoutDays: 0,
        steps: [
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
        clinicalCaveats: [
          `${fromDrug.name} en yüksek antidepresan kesilme sendromu riskine sahip ajanlardandır; ani kesme veya katı hızlı takvim önerilmez.`,
          'Paroksetin -> vortioksetin geçişinde güçlü CYP2D6 inhibisyonu arınıncaya kadar vortioksetin dozu düşük tutulmalıdır (maks 10 mg/gün).'
        ],
        withdrawalRisk: 'high',
        sourceRef: 'NHS SPS · NICE NG222 · Maudsley Deprescribing Guidelines'
      };
    }

    // Rule E: Same-class SSRI <-> SSRI (excluding Fluoxetine/Paroxetine from, handled above)
    if (fromDrug.class === 'SSRI' && toDrug.class === 'SSRI') {
      const citalopramQtcWarning =
        fromDrug.id === 'citalopram' || toDrug.id === 'citalopram' || toDrug.id === 'escitalopram';
      return {
        fromId: fromDrugId,
        toId: toDrugId,
        blocked: false,
        strategy: 'cross_taper',
        strategyTitle: 'Doğrudan Değişim (Düşük-Orta Doz) veya Kısa Çapraz Titrasyon (Yüksek Doz)',
        washoutDays: 0,
        steps: [
          {
            period: 'Yaklaşım Seçimi (Doza ve Süreye Bağlı)',
            actionFrom:
              parsedAdDose <= (fromDrug.highDoseThresholdMg / 2) && treatmentDuration === 'short'
                ? `${fromDrug.name} (${parsedAdDose} mg) kesilir.`
                : `${fromDrug.name} (${parsedAdDose} mg) 1–2 hafta içinde kademeli azaltılır.`,
            actionTo:
              parsedAdDose <= (fromDrug.highDoseThresholdMg / 2) && treatmentDuration === 'short'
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
            ? 'Sitalopram/Essitalopram geçişlerinde çakışma döneminde toplam QTc yükü ve eş zamanlı CYP2C19 inhibitörleri dikkate alınmalıdır.'
            : 'Aynı sınıfta olmalarına rağmen kesilme belirtisi gelişirse hız yavaşlatılmalıdır.'
        ],
        withdrawalRisk: 'moderate',
        sourceRef: 'NHS SPS Switching SSRIs'
      };
    }

    // Rule F: Mapped Cross-taper across SSRI/SNRI/Multimodal/NaSSA/NDRI
    const toBupropionWarning =
      toDrug.id === 'bupropion'
        ? 'Bupropion serotonerjik değildir; kaynak SSRI/SNRI kesilmesini MASKELİYOR OLMAZ — bu nedenle kaynak ilaç kesilme riskini önleyecek şekilde yeterince yavaş azaltılmalıdır!'
        : '';

    return {
      fromId: fromDrugId,
      toId: toDrugId,
      blocked: false,
      strategy: 'cross_taper',
      strategyTitle: `Ajanlara Özgü Kademeli Çapraz Titrasyon (${fromDrug.name} -> ${toDrug.name})`,
      washoutDays: 0,
      steps: [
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
      clinicalCaveats: [
        toBupropionWarning || 'Çapraz titrasyon hızı sabit değildir; kesilme belirtisi veya serotonerjik yan etki ortaya çıkarsa hekim tarafından duraklatılır veya yavaşlatılır.',
        toDrug.id === 'bupropion'
          ? 'Bupropion güçlü CYP2D6 inhibitörüdür ve nöbet eşiğine etki edebilir; risk faktörleri sorgulanmalıdır.'
          : 'Yeni ilaca yanıtsızlık kararı verilmeden önce yeterli doz ve süre beklenmelidir.'
      ],
      withdrawalRisk: 'moderate',
      sourceRef: 'NHS SPS Switching Antidepressants & NICE NG222'
    };
  }, [fromDrugId, toDrugId, fromDrug, toDrug, parsedAdDose, treatmentDuration, highRiskContext]);

  // Antipsychotic equivalence calculation with strict input validation
  const apParseResult = useMemo(() => {
    const trimmed = sourceDoseRaw.trim();
    if (!trimmed) return { valid: false as const, error: 'Günlük antipsikotik dozu girilmelidir.' };
    const val = Number(trimmed);
    if (!Number.isFinite(val) || val <= 0 || val > 3000) {
      return { valid: false as const, error: 'Geçerli bir pozitif doz giriniz (>0 mg/gün).' };
    }
    return { valid: true as const, value: val };
  }, [sourceDoseRaw]);

  const calculatedEquivalents = useMemo(() => {
    if (!apParseResult.valid || isLaiInvolved) return [];
    const sourceObj = ANTIPSYCHOTIC_EQUIVALENTS.find((a) => a.id === sourceAntipsychoticId);
    if (!sourceObj) return [];
    const cpzEquivalent = apParseResult.value / sourceObj.ratioToCpz;

    return ANTIPSYCHOTIC_EQUIVALENTS.map((target) => ({
      ...target,
      calculatedDose: Math.round(cpzEquivalent * target.ratioToCpz * 10) / 10,
      isSource: target.id === sourceAntipsychoticId
    }));
  }, [sourceAntipsychoticId, apParseResult, isLaiInvolved]);

  // Benzodiazepine harmonized ASAM 2025 equivalences
  const benzoFactors = {
    alprazolam: { factor: 20, label: '0.5 mg Alprazolam ≈ 10 mg Diazepam (Ashton: 20x; bazı klinik tablolar: 10–20x)' },
    clonazepam: { factor: 20, label: '0.5 mg Klonazepam ≈ 10 mg Diazepam (Ashton: 20x; klinik aralık: 10–20x)' },
    lorazepam: { factor: 10, label: '1 mg Lorazepam ≈ 10 mg Diazepam (Ashton: 10x; bazı kaynaklarda 5–10x)' },
    diazepam: { factor: 1, label: 'Referans Molekül (1:1)' }
  } as const;

  const parsedBenzoDose = useMemo(() => {
    const trimmed = benzoDoseRaw.trim();
    if (!trimmed) return null;
    const val = Number(trimmed);
    return Number.isFinite(val) && val > 0 && val <= 200 ? val : null;
  }, [benzoDoseRaw]);

  const diazepamEquivalent = useMemo(() => {
    if (parsedBenzoDose === null) return null;
    return Math.round(parsedBenzoDose * benzoFactors[benzoType].factor * 10) / 10;
  }, [benzoType, parsedBenzoDose]);

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-[#E9EEF3] border border-[#D5DEE7] p-5 rounded-2xl space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#1B2A41]">
          <Repeat className="w-4 h-4 text-[#1B2A41]" />
          <span>İlaç Geçiş İlkeleri, Yaklaşık Eşdeğerlik &amp; ASAM 2025</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-semibold text-[#0F1C2E] font-serif mt-1">
          Psikotrop İlaç Geçişi &amp; Yaklaşık Doz Eşdeğerliği
        </h2>
        <p className="text-xs sm:text-sm text-[#3B4E5C] max-w-3xl leading-relaxed">
          NHS SPS, Maudsley, NICE ve ASAM (2025) ilkelerine dayalı ajana özgü geçiş çerçevesi, antipsikotik yaklaşık eşdeğerlik referansı ve benzodiazepin azaltma ilkeleri.
        </p>

        {/* Sub-Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-[#D5DEE7]">
          {[
            { id: 'antidepressant', label: '1. Antidepresan Geçiş Çerçevesi', icon: <Repeat className="w-3.5 h-3.5" /> },
            { id: 'antipsychotic', label: '2. Antipsikotik Yaklaşık Eşdeğerlik', icon: <Calculator className="w-3.5 h-3.5" /> },
            { id: 'benzo', label: '3. Benzodiazepin (ASAM 2025)', icon: <TrendingDown className="w-3.5 h-3.5" /> }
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
          İlaç geçişleri ve doz azaltımı bireyselleştirilmiş hekim gözetimi gerektirir. Bu içerik kendi kendine ilaç değiştirmek için kullanılmamalıdır.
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
              <span>Kaynak, Hedef İlaç ve Klinik Bağlamı Seçiniz:</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* FROM Drug */}
              <div className="p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-2">
                <span className="text-[11px] font-bold uppercase font-mono text-[#566A77] block">
                  A İLACI: Mevcut / Kesilecek İlaç
                </span>
                <select
                  value={fromDrugId}
                  onChange={(e) => setFromDrugId(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#D5DEE7] rounded-lg text-xs font-semibold text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]"
                >
                  {ANTIDEPRESSANTS.map((ad) => (
                    <option key={ad.id} value={ad.id}>
                      {ad.name} ({ad.class})
                    </option>
                  ))}
                </select>
                <div className="text-[11px] text-[#566A77] space-y-0.5">
                  <div>Yarı Ömür: {fromDrug.halfLife}</div>
                  <div>Olağan Aralık: {fromDrug.typicalRange}</div>
                </div>
              </div>

              {/* TO Drug */}
              <div className="p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-2">
                <span className="text-[11px] font-bold uppercase font-mono text-[#566A77] block">
                  B İLACI: Başlanacak Hedef İlaç
                </span>
                <select
                  value={toDrugId}
                  onChange={(e) => setToDrugId(e.target.value)}
                  className="w-full p-2.5 bg-white border border-[#D5DEE7] rounded-lg text-xs font-semibold text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]"
                >
                  {ANTIDEPRESSANTS.map((ad) => (
                    <option key={ad.id} value={ad.id}>
                      {ad.name} ({ad.class})
                    </option>
                  ))}
                </select>
                <div className="text-[11px] text-[#566A77] space-y-0.5">
                  <div>Yarı Ömür: {toDrug.halfLife}</div>
                  <div>Olağan Aralık: {toDrug.typicalRange}</div>
                </div>
              </div>
            </div>

            {/* Context Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 border-t border-[#D5DEE7]">
              <div>
                <label className="text-[11px] font-bold text-[#3B4E5C] block mb-1">
                  Mevcut Günlük Doz (mg/gün)
                </label>
                <input
                  type="number"
                  min="1"
                  step="5"
                  value={currentDoseRaw}
                  onChange={(e) => setCurrentDoseRaw(e.target.value)}
                  className="w-full p-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg text-xs font-mono font-bold text-[#0F1C2E]"
                  placeholder="Örn: 50"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-[#3B4E5C] block mb-1">
                  Kullanım Süresi
                </label>
                <select
                  value={treatmentDuration}
                  onChange={(e) => setTreatmentDuration(e.target.value as any)}
                  className="w-full p-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg text-xs font-semibold text-[#0F1C2E]"
                >
                  <option value="short">&lt; 4 hafta (Kısa süreli)</option>
                  <option value="long">&gt;= 4 hafta (Uzun süreli / idame)</option>
                  <option value="unknown">Bilinmiyor / Belirsiz</option>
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
                  <span>Gebelik, ağır nüks, ek CYP ilacı veya çoklu risk</span>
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
                  ? 'OTOMATİK TAKVİM ENGELLENDİ'
                  : `Kesilme/Toksisite Riski: ${
                      switchGuidance.withdrawalRisk === 'critical'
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
                  <p className="font-bold text-sm">Kişiselleştirilmiş klinik değerlendirme gereklidir</p>
                  <ul className="list-disc list-inside space-y-1">
                    {switchGuidance.clinicalCaveats.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1B2A41] font-mono block">
                    Klinik Fazlar (Kılavuz Çerçevesi — Bireysel Hız Hekimce Ayarlanır)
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
                              Eski İlaç ({fromDrug.name}):
                            </span>
                            <p className="text-[#8c2d29] font-medium mt-0.5">{step.actionFrom}</p>
                          </div>
                          <div className="p-2.5 bg-[#E9EEF3] border border-[#c6ded0] rounded-lg">
                            <span className="text-[10px] font-bold uppercase text-[#1B2A41] font-mono block">
                              Yeni İlaç ({toDrug.name}):
                            </span>
                            <p className="text-[#1B2A41] font-medium mt-0.5">{step.actionTo}</p>
                          </div>
                        </div>
                        {step.notes && (
                          <p className="text-[11px] text-[#566A77]">Klinik not: {step.notes}</p>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="p-4 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#724e10] font-mono uppercase">
                      <AlertTriangle className="w-4 h-4 text-[#724e10]" />
                      <span>Klinik Güvenlik Notları:</span>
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
              <span>Antipsikotik Oral Doz Girişi &amp; Yaklaşık Eşdeğerlik Referansı:</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-[#3B4E5C] block mb-1">Mevcut Antipsikotik İlaç:</label>
                <select
                  value={sourceAntipsychoticId}
                  onChange={(e) => setSourceAntipsychoticId(e.target.value)}
                  className="w-full p-2.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg text-xs font-semibold text-[#0F1C2E]"
                >
                  {ANTIPSYCHOTIC_EQUIVALENTS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-[#3B4E5C] block mb-1">Günlük Oral Doz (mg/gün):</label>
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
              <span>Uzun etkili enjektabl (LAI / depo) antipsikotik geçişi söz konusudur.</span>
            </label>
          </div>

          {isLaiInvolved ? (
            <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc8] rounded-2xl text-xs text-[#8c2d29] space-y-2">
              <p className="font-bold text-sm">Kişiselleştirilmiş klinik değerlendirme gereklidir (LAI / Depo Geçişi)</p>
              <p>
                Uzun etkili enjektabl (LAI) antipsikotikler haftalar-aylar süren farmakokinetik kuyruk etkisine sahip olup ajana özgü oral yükleme/çakışma kuralları (ör. paliperidon palmitat, aripiprazol LAI, haloperidol dekanoat) gerektirir. Basit oral CPZ eşdeğerlik oranları LAI geçişlerinde doğrudan kullanılamaz.
              </p>
            </div>
          ) : !apParseResult.valid ? (
            <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc8] rounded-2xl text-xs text-[#8c2d29]">
              <strong>Hesaplama Engellendi:</strong> {apParseResult.error} Kişiselleştirilmiş klinik değerlendirme gereklidir.
            </div>
          ) : (
            <>
              <div className="bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden">
                <div className="px-5 py-3 bg-[#1B2A41] text-white flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold font-mono">
                    Yaklaşık Konsensüs Doz Eşdeğerleri (CPZ 100 mg Referansı — Kesin Dönüşüm Değildir)
                  </span>
                  <span className="text-[11px] text-white/80 font-mono">
                    Kaynak: Andreasen / Gardner / Woods Yaklaşımları
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#E9EEF3] text-[#0F1C2E] border-b border-[#D5DEE7] font-mono text-[11px]">
                      <tr>
                        <th className="p-3">Antipsikotik İlaç</th>
                        <th className="p-3 text-right">Yaklaşık Eşdeğer</th>
                        <th className="p-3">Klinik Doz Aralığı</th>
                        <th className="p-3 text-center">EPS</th>
                        <th className="p-3 text-center">Metabolik</th>
                        <th className="p-3">Geçiş Uyarısı</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D5DEE7]">
                      {calculatedEquivalents.map((item) => (
                        <tr key={item.id} className={item.isSource ? 'bg-[#f6ecd6]/60 font-semibold' : 'hover:bg-[#E9EEF3]'}>
                          <td className="p-3 font-bold text-[#0F1C2E]">{item.name}</td>
                          <td className="p-3 text-right font-mono font-bold text-[#1B2A41] tabular-nums">
                            ≈ {item.calculatedDose} mg/gün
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
                <p className="font-bold">Antipsikotik Geçiş Güvenlik İlkeleri (Maudsley &amp; NICE CG178):</p>
                <p>
                  Eşdeğerlik tabloları kullanılan yönteme (minimum etkin doz, DDDR, konsensüs) göre değişir ve bireysel CYP/sigara/yaş faktörlerini kapsamaz. Klozapin, D2 parsiyel agonistleri (aripiprazol) ve QTc uzatan kombinasyonlarda çakışma dönemi yakın EKG ve semptom izlemi gerektirir.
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
              <span>Benzodiazepin Yaklaşık Eşdeğerlik &amp; ASAM 2025 Azaltma İlkeleri</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-[#3B4E5C] block mb-1">Kullanılan Benzodiazepin:</label>
                <select
                  value={benzoType}
                  onChange={(e) => setBenzoType(e.target.value as any)}
                  className="w-full p-2.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg text-xs font-semibold text-[#0F1C2E]"
                >
                  <option value="alprazolam">Alprazolam (0.5 mg ≈ 10 mg Diazepam [Ashton])</option>
                  <option value="clonazepam">Klonazepam (0.5 mg ≈ 10 mg Diazepam [Ashton])</option>
                  <option value="lorazepam">Lorazepam (1 mg ≈ 10 mg Diazepam [Ashton])</option>
                  <option value="diazepam">Diazepam (Referans)</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-[#3B4E5C] block mb-1">Günlük Toplam Doz (mg/gün):</label>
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
                <strong>Geçersiz Doz:</strong> Kişiselleştirilmiş klinik değerlendirme gereklidir. Pozitif bir günlük doz giriniz.
              </div>
            ) : (
              <>
                <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] text-[#1B2A41] rounded-xl space-y-1.5">
                  <span className="text-[10px] font-mono text-[#566A77] uppercase tracking-wider block">
                    YAKLAŞIK DİAZEPAM EŞDEĞERİ (YÖNTEME BAĞLI TAHMİN — KESİN DÖNÜŞÜM DEĞİLDİR)
                  </span>
                  <div className="text-2xl font-bold font-mono tabular-nums text-[#0F1C2E]">
                    {parsedBenzoDose} mg {benzoType.toUpperCase()} ≈ {diazepamEquivalent} mg/gün Diazepam
                  </div>
                  <p className="text-xs text-[#3B4E5C]">{benzoFactors[benzoType].label}</p>
                </div>

                <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-xs text-[#3B4E5C] space-y-2 leading-relaxed">
                  <div className="font-bold text-[#0F1C2E] uppercase font-mono">
                    ASAM 2025 Benzodiazepin Azaltma Kılavuzu İlkeleri:
                  </div>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Başlangıçta genellikle <strong>her 2–4 haftada toplam günlük dozun %5–10&apos;u</strong> oranında azaltım önerilir; çoğu hastada <strong>2 haftada %25&apos;in üzerine çıkılmamalıdır</strong>.</li>
                    <li>Uzun süreli kullanımda veya fiziksel bağımlılık riskinde <strong>ani kesme kontrendikedir</strong> (nöbet, deliryum ve şiddetli yoksunluk riski).</li>
                    <li>Her hastada zorunlu olarak diazepama geçmek şart değildir; mevcut ajanın doğrudan azaltımı veya uygun olgularda uzun etkili eşdeğere kademeli geçiş hekimce bireyselleştirilir.</li>
                    <li>Belirgin yoksunluk belirtisi gelişirse doz düşüşü duraklatılır ve hız yavaşlatılır; eşlik eden opioid kullanımı veya yüksek doz bağımlılıkta uzman gözetimi şarttır.</li>
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
