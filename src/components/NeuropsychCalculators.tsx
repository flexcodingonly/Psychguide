import React, { useState } from 'react';
import {
  Brain,
  ShieldAlert,
  Copy,
  Check,
  Activity,
  Zap,
  Info,
  Layers,
  Droplets,
  AlertTriangle
} from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';
import { useLanguage } from '../i18n/LanguageContext';

const parseNum = (raw: string): number | null => {
  if (raw.trim() === '') return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
};

export const NeuropsychCalculators: React.FC = () => {
  const { isEn } = useLanguage();
  const [activeSubCalc, setActiveSubCalc] = useState<
    'clozapine' | 'acb' | 'nms_hunter' | 'hyponatremia' | 'aims' | 'moca_mmse'
  >('clozapine');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (text: string, id: string) => {
    await copyToClipboard(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // ==========================================
  // 1. CLOZAPINE ANC CALCULATOR STATE
  // ==========================================
  const [wbcRaw, setWbcRaw] = useState<string>('5.8');
  const [neutrophilsRaw, setNeutrophilsRaw] = useState<string>('56');
  const [bandsRaw, setBandsRaw] = useState<string>('2');
  const [isBen, setIsBen] = useState<boolean>(false);

  const wbc = parseNum(wbcRaw);
  const neutrophils = parseNum(neutrophilsRaw);
  const bands = parseNum(bandsRaw);

  const ancError =
    wbc === null || wbc <= 0 || wbc > 100
      ? isEn
        ? 'WBC count must be between 0.1 and 100 x10³/µL.'
        : 'WBC (lökosit) değeri 0.1–100 x10³/µL aralığında olmalıdır.'
      : neutrophils === null || neutrophils < 0 || neutrophils > 100
      ? isEn
        ? 'Segmented neutrophil percentage must be between 0% and 100%.'
        : 'Parçalı nötrofil yüzdesi %0–100 aralığında olmalıdır.'
      : bands === null || bands < 0 || bands > 100
      ? isEn
        ? 'Band neutrophil percentage must be between 0% and 100%.'
        : 'Çomak/bant yüzdesi %0–100 aralığında olmalıdır.'
      : neutrophils + bands > 100
      ? isEn
        ? `Neutrophils (${neutrophils}%) + Bands (${bands}%) cannot exceed 100%!`
        : `Nötrofil (%${neutrophils}) + Çomak (%${bands}) toplamı %100'ü aşamaz!`
      : null;

  const calculatedAnc =
    !ancError && wbc !== null && neutrophils !== null && bands !== null
      ? Math.round((wbc * 1000 * (neutrophils + bands)) / 100)
      : null;

  let ancCategory: 'normal' | 'mild' | 'moderate' | 'severe' = 'normal';
  let ancAction = '';
  let ancSeverityText = '';

  if (calculatedAnc !== null) {
    if (!isBen) {
      if (calculatedAnc >= 1500) {
        ancCategory = 'normal';
        ancSeverityText = isEn ? 'Normal ANC (>= 1500 /µL)' : 'Normal ANC (>= 1500 /µL)';
        ancAction = isEn
          ? 'Treatment may continue under protocol monitoring. Turkey/EMA schedules require weekly CBC for the first 18 weeks and every 4 weeks thereafter; US FDA (clinical monitoring continues following June 13, 2025 REMS removal) recommends weekly CBC for the first 26 weeks.'
          : 'Mevcut protokol izlemi altında tedavi sürdürülebilir. Türkiye/EMA izlem şemasında ilk 18 hafta haftalık, ardından 4 haftada bir tam kan sayımı (CBC); ABD FDA (13 Haziran 2025 REMS kaldırılması sonrası da klinik izlem sürer) ilk 26 hafta haftalık CBC önermektedir.';
      } else if (calculatedAnc >= 1000) {
        ancCategory = 'mild';
        ancSeverityText = isEn ? 'Mild Neutropenia (1000–1499 /µL)' : 'Hafif Nötropeni (1000–1499 /µL)';
        ancAction = isEn
          ? 'Requires close hematologic monitoring (CBC 3x/week), screening for fever/sore throat/infection, and clinician review (local SmPC/EMA 3000–3500 WBC / 1500–2000 ANC alert bands should also be checked).'
          : 'Yakın hematolojik izlem (haftada 3 kez CBC) ve ateş/boğaz ağrısı/enfeksiyon sorgulaması ile hekim gözetiminde değerlendirme gerekir (yerel KÜB/EMA eşiklerinde 3000–3500 WBC / 1500–2000 ANC uyarı bantları ayrıca kontrol edilmelidir).';
      } else if (calculatedAnc >= 500) {
        ancCategory = 'moderate';
        ancSeverityText = isEn ? 'Moderate Neutropenia (500–999 /µL)' : 'Orta Derecede Nötropeni (500–999 /µL)';
        ancAction = isEn
          ? 'Interrupt/hold clozapine therapy, obtain daily CBC, evaluate for infection, and request hematology consultation.'
          : 'Klozapin tedavisine ara verilmesi / kesilmesi, günlük CBC takibi, enfeksiyon araştırması ve hematoloji konsültasyonu gereklidir.';
      } else {
        ancCategory = 'severe';
        ancSeverityText = isEn ? 'Severe Neutropenia / AGRANULOCYTOSIS (< 500 /µL)' : 'Ağır Nötropeni / AGRANÜLOSİTOZ (< 500 /µL)';
        ancAction = isEn
          ? 'HEMATOLOGIC EMERGENCY: Discontinue clozapine immediately, initiate urgent hematology/infectious disease management and daily CBC. Rechallenge is generally contraindicated (exceptional cases require tertiary-center hematology collaboration).'
          : 'ACİL HEMATOLOJİK DURUM: Klozapin derhal durdurulmalı, acil hematoloji/enfeksiyon yönetimi ve günlük CBC sağlanmalıdır. Yeniden başlama standart olarak kontrendikedir (istisnai olgular yalnızca tersiyer merkez hematoloji işbirliği ile değerlendirilir).';
      }
    } else {
      if (calculatedAnc >= 1000) {
        ancCategory = 'normal';
        ancSeverityText = isEn ? 'Target Range for BEN / Duffy-null (>= 1000 /µL)' : 'BEN / Duffy-null İçin Hedef Aralık (>= 1000 /µL)';
        ancAction = isEn
          ? 'Continue therapy with routine CBC monitoring under documented BEN / Duffy-null phenotype.'
          : 'Belgelenmiş BEN / Duffy-null fenotipinde düzenli CBC izlemi altında tedavi sürdürülür.';
      } else if (calculatedAnc >= 500) {
        ancCategory = 'mild';
        ancSeverityText = isEn ? 'BEN / Duffy-null Mild Neutropenia (500–999 /µL)' : 'BEN / Duffy-null Hafif Nötropeni (500–999 /µL)';
        ancAction = isEn
          ? 'Requires CBC 3x/week, infection monitoring, and hematology confirmation.'
          : 'Haftada 3 kez CBC, enfeksiyon izlemi ve hematoloji doğrulaması gerekir.';
      } else {
        ancCategory = 'severe';
        ancSeverityText = isEn ? 'BEN Severe Neutropenia / Agranulocytosis (< 500 /µL)' : 'BEN Ağır Nötropeni / Agranülositoz (< 500 /µL)';
        ancAction = isEn
          ? 'EMERGENCY: Discontinue clozapine immediately and perform urgent hematologic evaluation.'
          : 'ACİL DURUM: Klozapin derhal durdurulmalı ve acil hematolojik değerlendirme yapılmalıdır.';
      }
    }
  }

  // ==========================================
  // 2. ANTICHOLINERGIC BURDEN (Boustani ACB 2008/2012 Scale)
  // ==========================================
  const ACB_DRUGS: { id: string; name: string; trName: string; score: 1 | 2 | 3; category: string }[] = [
    // Score 3 (Boustani et al. 2008 ACB Scale)
    { id: 'amitriptyline', name: isEn ? 'Amitriptyline' : 'Amitriptilin', trName: 'Amitriptilin', score: 3, category: 'TCA' },
    { id: 'clomipramine', name: isEn ? 'Clomipramine' : 'Klomipramin', trName: 'Klomipramin', score: 3, category: 'TCA' },
    { id: 'doxepin', name: isEn ? 'Doxepin' : 'Doksepin', trName: 'Doksepin', score: 3, category: 'TCA' },
    { id: 'paroxetine', name: isEn ? 'Paroxetine' : 'Paroksetin', trName: 'Paroksetin', score: 3, category: 'SSRI (ACB=3)' },
    { id: 'olanzapine', name: isEn ? 'Olanzapine' : 'Olanzapin', trName: 'Olanzapin', score: 3, category: isEn ? 'Atypical Antipsychotic (ACB=3)' : 'Atipik Antipsikotik (ACB=3)' },
    { id: 'clozapine', name: isEn ? 'Clozapine' : 'Klozapin', trName: 'Klozapin', score: 3, category: isEn ? 'Atypical Antipsychotic (ACB=3)' : 'Atipik Antipsikotik (ACB=3)' },
    { id: 'quetiapine', name: isEn ? 'Quetiapine' : 'Ketiapin', trName: 'Ketiapin', score: 3, category: isEn ? 'Atypical Antipsychotic (ACB=3)' : 'Atipik Antipsikotik (ACB=3)' },
    { id: 'chlorpromazine', name: isEn ? 'Chlorpromazine' : 'Klorpromazin', trName: 'Klorpromazin', score: 3, category: isEn ? 'Typical Antipsychotic' : 'Tipik Antipsikotik' },
    { id: 'hydroxyzine', name: isEn ? 'Hydroxyzine' : 'Hidroksizin', trName: 'Hidroksizin', score: 3, category: isEn ? 'Antihistamine' : 'Antihistaminik' },
    { id: 'diphenhydramine', name: isEn ? 'Diphenhydramine' : 'Difenhidramin', trName: 'Difenhidramin', score: 3, category: isEn ? 'Antihistamine' : 'Antihistaminik' },
    { id: 'oxybutynin', name: isEn ? 'Oxybutynin' : 'Oksibutinin', trName: 'Oksibutinin', score: 3, category: isEn ? 'Urologic Antispasmodic' : 'Ürolojik Antispazmodik' },
    { id: 'solifenacin', name: isEn ? 'Solifenacin' : 'Solifenasin', trName: 'Solifenasin', score: 3, category: isEn ? 'Urologic Antispasmodic' : 'Ürolojik Antispazmodik' },
    { id: 'biperiden', name: isEn ? 'Trihexyphenidyl / Biperiden*' : 'Triheksifenidil / Biperiden*', trName: 'Triheksifenidil / Biperiden*', score: 3, category: isEn ? 'Anticholinergic Antiparkinson' : 'Antikolinerjik Antiparkinson' },
    // Score 2
    { id: 'carbamazepine', name: isEn ? 'Carbamazepine' : 'Karbamazepin', trName: 'Karbamazepin', score: 2, category: isEn ? 'Antiepileptic / Mood Stabilizer' : 'Antiepileptik / Mizaç Dengeleyici' },
    { id: 'oxcarbazepine', name: isEn ? 'Oxcarbazepine' : 'Okskarbazepin', trName: 'Okskarbazepin', score: 2, category: isEn ? 'Antiepileptic' : 'Antiepileptik' },
    { id: 'pimozide', name: isEn ? 'Pimozide' : 'Pimozid', trName: 'Pimozid', score: 2, category: isEn ? 'Typical Antipsychotic' : 'Tipik Antipsikotik' },
    { id: 'cyproheptadine', name: isEn ? 'Cyproheptadine' : 'Siproheptadin', trName: 'Siproheptadin', score: 2, category: isEn ? 'Antihistamine / 5-HT2A' : 'Antihistaminik / 5-HT2A' },
    // Score 1
    { id: 'haloperidol', name: isEn ? 'Haloperidol' : 'Haloperidol', trName: 'Haloperidol', score: 1, category: isEn ? 'Typical Antipsychotic' : 'Tipik Antipsikotik' },
    { id: 'risperidone', name: isEn ? 'Risperidone' : 'Risperidon', trName: 'Risperidon', score: 1, category: isEn ? 'Atypical Antipsychotic' : 'Atipik Antipsikotik' },
    { id: 'aripiprazole', name: isEn ? 'Aripiprazole' : 'Aripiprazol', trName: 'Aripiprazol', score: 1, category: isEn ? 'Atypical Antipsychotic' : 'Atipik Antipsikotik' },
    { id: 'paliperidone', name: isEn ? 'Paliperidone' : 'Paliperidon', trName: 'Paliperidon', score: 1, category: isEn ? 'Atypical Antipsychotic' : 'Atipik Antipsikotik' },
    { id: 'fluvoxamine', name: isEn ? 'Fluvoxamine' : 'Fluvoksamin', trName: 'Fluvoksamin', score: 1, category: 'SSRI' },
    { id: 'trazodone', name: isEn ? 'Trazodone' : 'Trazodon', trName: 'Trazodon', score: 1, category: isEn ? 'Antidepressant' : 'Antidepresan' },
    { id: 'diazepam', name: isEn ? 'Diazepam' : 'Diazepam', trName: 'Diazepam', score: 1, category: isEn ? 'Benzodiazepine' : 'Benzodiazepin' },
    { id: 'alprazolam', name: isEn ? 'Alprazolam' : 'Alprazolam', trName: 'Alprazolam', score: 1, category: isEn ? 'Benzodiazepine' : 'Benzodiazepin' },
    { id: 'furosemide', name: isEn ? 'Furosemide' : 'Furosemid', trName: 'Furosemid', score: 1, category: isEn ? 'Diuretic' : 'Diüretik' }
  ];

  const [selectedAcbDrugs, setSelectedAcbDrugs] = useState<string[]>(['Ketiapin']);

  const totalAcbScore = selectedAcbDrugs.reduce((sum, drugName) => {
    const item = ACB_DRUGS.find(d => d.trName === drugName);
    return sum + (item?.score || 0);
  }, 0);

  const toggleAcbDrug = (drugName: string) => {
    if (selectedAcbDrugs.includes(drugName)) {
      setSelectedAcbDrugs(selectedAcbDrugs.filter(d => d !== drugName));
    } else {
      setSelectedAcbDrugs([...selectedAcbDrugs, drugName]);
    }
  };

  // ==========================================
  // 3. NMS VS SEROTONIN SYNDROME
  // ==========================================
  const [serotonergicExposure, setSerotonergicExposure] = useState<boolean>(false);
  const [spontaneousClonus, setSpontaneousClonus] = useState<boolean>(false);
  const [inducibleClonus, setInducibleClonus] = useState<boolean>(false);
  const [ocularClonus, setOcularClonus] = useState<boolean>(false);
  const [agitationOrDiaphoresis, setAgitationOrDiaphoresis] = useState<boolean>(false);
  const [tremorPlusHyperreflexia, setTremorPlusHyperreflexia] = useState<boolean>(false);
  const [hypertoniaPlusFever, setHypertoniaPlusFever] = useState<boolean>(false);

  const [leadPipeRigidity, setLeadPipeRigidity] = useState<boolean>(false);
  const [highFever, setHighFever] = useState<boolean>(false);
  const [elevatedCpk, setElevatedCpk] = useState<boolean>(false);
  const [autonomicInstability, setAutonomicInstability] = useState<boolean>(false);
  const [alteredMentalState, setAlteredMentalState] = useState<boolean>(false);
  const [leukocytosis, setLeukocytosis] = useState<boolean>(false);

  const hunterCriteriaMatched =
    spontaneousClonus ||
    (inducibleClonus && agitationOrDiaphoresis) ||
    (ocularClonus && agitationOrDiaphoresis) ||
    tremorPlusHyperreflexia ||
    (hypertoniaPlusFever && (ocularClonus || inducibleClonus));

  // Precondition: Serotonergic agent exposure is mandatory in Hunter Toxicity Criteria
  const isHunterPositive = serotonergicExposure && hunterCriteriaMatched;

  const nmsMajorCount = [leadPipeRigidity, highFever, elevatedCpk].filter(Boolean).length;
  const nmsMinorCount = [autonomicInstability, alteredMentalState, leukocytosis].filter(Boolean).length;
  const isNmsProbable = nmsMajorCount === 3 || (nmsMajorCount >= 2 && nmsMinorCount >= 2);

  // ==========================================
  // 4. HYPONATREMIA (NO AUTO FLUID/SALINE ORDERS)
  // ==========================================
  const [serumSodiumRaw, setSerumSodiumRaw] = useState<string>('124');
  const [serumGlucoseRaw, setSerumGlucoseRaw] = useState<string>('100');
  const [patientWeightRaw, setPatientWeightRaw] = useState<string>('70');
  const [patientSex, setPatientSex] = useState<'male' | 'female'>('male');
  const [patientAgeGroup, setPatientAgeGroup] = useState<'adult' | 'elderly'>('elderly');
  const [hyponatremiaTiming, setHyponatremiaTiming] = useState<'chronic_unknown' | 'acute_severe'>('chronic_unknown');

  const serumSodium = parseNum(serumSodiumRaw);
  const serumGlucose = parseNum(serumGlucoseRaw);
  const patientWeight = parseNum(patientWeightRaw);

  const hypoError =
    serumSodium === null || serumSodium < 85 || serumSodium > 170
      ? isEn
        ? 'Serum sodium must be between 85 and 170 mEq/L.'
        : 'Serum sodyum 85–170 mEq/L aralığında olmalıdır.'
      : serumGlucose === null || serumGlucose < 20 || serumGlucose > 1500
      ? isEn
        ? 'Serum glucose must be between 20 and 1500 mg/dL.'
        : 'Serum glukoz 20–1500 mg/dL aralığında olmalıdır.'
      : patientWeight === null || patientWeight < 25 || patientWeight > 250
      ? isEn
        ? 'Body weight must be between 25 and 250 kg.'
        : 'Vücut ağırlığı 25–250 kg aralığında olmalıdır.'
      : null;

  // Katz (1.6 per 100 >100) vs Hillier (2.4 per 100 >100, especially when glucose > 400 mg/dL)
  const excessGlucose100 = !hypoError && serumGlucose !== null ? Math.max(0, serumGlucose - 100) / 100 : 0;
  const correctedNaKatz = !hypoError && serumSodium !== null ? Number((serumSodium + 1.6 * excessGlucose100).toFixed(1)) : null;
  const correctedNaHillier = !hypoError && serumSodium !== null ? Number((serumSodium + 2.4 * excessGlucose100).toFixed(1)) : null;

  let tbwFraction = 0.6;
  if (patientSex === 'male') tbwFraction = patientAgeGroup === 'elderly' ? 0.5 : 0.6;
  else tbwFraction = patientAgeGroup === 'elderly' ? 0.45 : 0.5;

  const totalBodyWater = !hypoError && patientWeight !== null ? Math.round(patientWeight * tbwFraction) : null;

  // ==========================================
  // 5. AIMS (FIRST 7 MOTOR ITEMS CLARIFICATION)
  // ==========================================
  const [aimsScores, setAimsScores] = useState<number[]>([0, 0, 0, 0, 0, 0, 0]);
  const AIMS_MOTOR_ITEMS = isEn
    ? [
        '1. Muscles of Facial Expression (forehead, eyebrows, periorbital, cheeks)',
        '2. Lips and Perioral Area (puckering, pouting, smacking)',
        '3. Jaw (biting, clenching, chewing, lateral movement)',
        '4. Tongue (rate only increases in movement inside mouth or protrusion)',
        '5. Upper Extremities (arms, wrists, hands, fingers — choreoathetoid movements, exclude tremor)',
        '6. Lower Extremities (legs, knees, ankles, toes)',
        '7. Neck, Shoulders, and Hips / Trunk Movements'
      ]
    : [
        '1. Yüz İfade Kasları (Alın, kaş, göz çevresi, yanaklar)',
        '2. Dudaklar ve Ağız Çevresi (Büzme, buruşturma, şapırdatma)',
        '3. Çene Hareketleri (Isırma, sıkma, çiğneme, lateral kayma)',
        '4. Dil Hareketleri (Ağız içinde oynatma, dışarı çıkarma — sadece gözlenen hareket)',
        '5. Üst Ekstremiteler (Kollar, bilekler, eller, parmaklar — tremor hariç koreoatetoid hareket)',
        '6. Alt Ekstremiteler (Bacaklar, dizler, ayak bilekleri, ayak parmakları)',
        '7. Boyun, Omuzlar ve Kalçalar / Gövde Hareketleri'
      ];

  const handleAimsChange = (index: number, val: number) => {
    const updated = [...aimsScores];
    updated[index] = val;
    setAimsScores(updated);
  };

  const totalAimsMotorScore = aimsScores.reduce((a, b) => a + b, 0);
  const itemsWithModerateOrSevere = aimsScores.filter(s => s >= 3).length;
  const itemsWithMild = aimsScores.filter(s => s === 2).length;
  const isAimsMovementCriteriaMet = itemsWithModerateOrSevere >= 1 || itemsWithMild >= 2;

  // ==========================================
  // 6. MOCA -> ESTIMATED MMSE REGRESSION
  // ==========================================
  const [mocaRaw, setMocaRaw] = useState<string>('22');
  const mocaInput = parseNum(mocaRaw);
  const mocaError =
    mocaInput === null || !Number.isInteger(mocaInput) || mocaInput < 0 || mocaInput > 30
      ? isEn
        ? 'MoCA score must be an integer between 0 and 30.'
        : 'MoCA puanı 0–30 aralığında bir tam sayı olmalıdır.'
      : null;

  const estimatedMmse =
    !mocaError && mocaInput !== null
      ? Math.min(30, Math.max(0, Math.round(0.78 * mocaInput + 6.8)))
      : null;

  return (
    <div className="space-y-6">
      <div className="p-4 bg-[#f6ecd6] border border-[#e6d5ad] rounded-2xl flex items-start gap-3 text-xs text-[#724e10]">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#724e10]" />
        <p className="leading-relaxed">
          <strong className="text-[#0F1C2E]">
            {isEn ? 'Neuropsychiatry Calculators Notice:' : 'Nöropsikiyatri Hesaplama Araçları Uyarısı:'}
          </strong>{' '}
          {isEn
            ? 'Tools in this module provide reference calculations to assist clinical assessment; they do not establish a standalone diagnosis or generate medication/fluid orders. Acute toxicity and electrolyte emergencies must be managed in hospital by specialist teams.'
            : 'Bu modüldeki araçlar klinik değerlendirmeye yardımcı referans hesaplamaları sunar; tek başına tanı koydurmaz, ilaç veya sıvı reçetesi oluşturmaz. Akut toksisite ve elektrolit krizleri hastane ortamında uzman ekipçe yönetilir.'}
        </p>
      </div>

      {/* Header */}
      <div className="p-5 bg-[#E9EEF3] border border-[#D5DEE7] text-[#0F1C2E] rounded-2xl">
        <div className="flex items-center gap-2 text-[#1B2A41] font-mono text-xs uppercase tracking-wider font-semibold">
          <Brain className="w-4 h-4 text-[#1B2A41]" />
          <span>{isEn ? 'Advanced Neuropsychiatry & Psychopharmacology Calculators' : 'İleri Düzey Nöropsikiyatri & Psikofarmakoloji Hesaplayıcıları'}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-semibold font-serif mt-1.5 text-[#0F1C2E]">
          {isEn ? 'Neuropsychiatric Calculation & Safety Tools' : 'Nöropsikiyatrik Hesaplama & Güvenlik Araçları'}
        </h2>
        <p className="text-xs sm:text-sm text-[#3B4E5C] mt-1 max-w-3xl leading-relaxed">
          {isEn
            ? 'Clozapine ANC (with FDA June 2025 REMS update), Boustani ACB burden, Hunter & Levenson differential diagnosis, Hyponatremia correction safety, AIMS 7 motor items, and statistical MoCA–MMSE estimation.'
            : 'Klozapin ANC (FDA Haziran 2025 REMS güncellemesi ile), Boustani ACB yükü, Hunter & Levenson ayırıcı tanısı, Hiponatremi düzeltme güvenliği, AIMS 7 motor alanı ve istatistiksel MoCA–MMSE kestirimi.'}
        </p>

        <div className="flex flex-wrap items-center gap-1.5 mt-4 pt-3 border-t border-[#D5DEE7]">
          {[
            { id: 'clozapine', label: isEn ? '1. Clozapine ANC' : '1. Klozapin ANC', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
            { id: 'acb', label: isEn ? '2. Anticholinergic (ACB)' : '2. Antikolinerjik (ACB)', icon: <Layers className="w-3.5 h-3.5" /> },
            { id: 'nms_hunter', label: isEn ? '3. NMS vs Serotonin' : '3. NMS vs Serotonin', icon: <Zap className="w-3.5 h-3.5" /> },
            { id: 'hyponatremia', label: isEn ? '4. Hyponatremia / SIADH' : '4. Hiponatremi / SIADH', icon: <Droplets className="w-3.5 h-3.5" /> },
            { id: 'aims', label: isEn ? '5. AIMS (7 Motor Items)' : '5. AIMS (7 Motor Alan)', icon: <Activity className="w-3.5 h-3.5" /> },
            { id: 'moca_mmse', label: isEn ? '6. MoCA Estimated Equiv.' : '6. MoCA Tahmini Eşdeğer', icon: <Brain className="w-3.5 h-3.5" /> }
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveSubCalc(tab.id as any)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap select-none ${
                activeSubCalc === tab.id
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

      {/* 1. CLOZAPINE ANC */}
      {activeSubCalc === 'clozapine' && (
        <div className="bg-white border border-[#D5DEE7] p-5 space-y-5 rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5DEE7] pb-3.5">
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-[#0F1C2E] font-serif flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#1B2A41]" />
                <span>{isEn ? 'Clozapine Absolute Neutrophil Count (ANC) Calculator' : 'Klozapin Mutlak Nötrofil Sayısı (ANC) Hesaplayıcı'}</span>
              </h3>
              <p className="text-xs text-[#566A77] mt-0.5">
                {isEn
                  ? 'Formula: ANC (/µL) = WBC (x10³/µL) × 1000 × (% Neutrophils + % Bands) ÷ 100'
                  : 'Formül: ANC (/µL) = WBC (x10³/µL) × 1000 × (% Nötrofil + % Çomak) ÷ 100'}
              </p>
            </div>
            <button
              type="button"
              disabled={!!ancError || calculatedAnc === null}
              onClick={() => {
                if (calculatedAnc === null) return;
                const report = isEn
                  ? `=== CLOZAPINE ANC ANALYSIS NOTE ===\n` +
                    `WBC: ${wbc} x10³/µL | Neutrophils: ${neutrophils}% | Bands: ${bands}%\n` +
                    `BEN / Duffy-null: ${isBen ? 'Yes' : 'No'}\n` +
                    `Calculated ANC: ${calculatedAnc} /µL (${ancSeverityText})\n` +
                    `Note: ${ancAction}\n` +
                    `Notice: Local approved prescribing information and clinician judgment govern.`
                  : `=== KLOZAPİN ANC ANALİZ NOTU ===\n` +
                    `WBC: ${wbc} x10³/µL | Nötrofil: %${neutrophils} | Çomak: %${bands}\n` +
                    `BEN / Duffy-null: ${isBen ? 'Evet' : 'Hayır'}\n` +
                    `Hesaplanan ANC: ${calculatedAnc} /µL (${ancSeverityText})\n` +
                    `Not: ${ancAction}\n` +
                    `Uyarı: Yerel ruhsatlı KÜB ve hekim değerlendirmesi esastır.`;
                handleCopy(report, 'clozapine');
              }}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border rounded-lg transition-colors ${
                ancError ? 'bg-[#F7F8F6] text-[#566A77] cursor-not-allowed' : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#1B2A41] border-[#D5DEE7] cursor-pointer'
              }`}
            >
              {copiedId === 'clozapine' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedId === 'clozapine' ? (isEn ? 'Copied' : 'Kopyalandı') : (isEn ? 'Copy Note' : 'Notu Kopyala')}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 bg-[#F7F8F6] p-4 border border-[#D5DEE7] rounded-xl">
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">WBC (x10³/µL)</label>
              <input type="number" step="0.1" value={wbcRaw} onChange={(e) => setWbcRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg" />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">{isEn ? '% Segmented Neutrophils' : '% Parçalı Nötrofil'}</label>
              <input type="number" value={neutrophilsRaw} onChange={(e) => setNeutrophilsRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg" />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">{isEn ? '% Bands' : '% Çomak (Bant)'}</label>
              <input type="number" value={bandsRaw} onChange={(e) => setBandsRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg" />
            </div>
            <div className="flex flex-col justify-end">
              <label className="flex items-center gap-2 p-2 bg-white border border-[#D5DEE7] rounded-lg cursor-pointer select-none">
                <input type="checkbox" checked={isBen} onChange={(e) => setIsBen(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
                <div className="text-[11px] leading-tight">
                  <span className="font-bold text-[#0F1C2E] block">BEN / Duffy-null</span>
                  <span className="text-[#566A77] text-[10px]">{isEn ? 'Documented low baseline' : 'Belgelenmiş düşük bazal'}</span>
                </div>
              </label>
            </div>
          </div>

          {ancError || calculatedAnc === null ? (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl flex items-start gap-2.5 text-xs text-[#8c2d29]">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{ancError}</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
              <div className={`md:col-span-4 p-4 border rounded-xl text-center flex flex-col justify-center space-y-1 ${
                ancCategory === 'severe' || ancCategory === 'moderate' ? 'bg-[#fdf3f2] border-[#ebcbc8]' : ancCategory === 'mild' ? 'bg-[#f6ecd6] border-[#e6d5ad]' : 'bg-[#E9EEF3] border-[#D5DEE7]'
              }`}>
                <span className="text-xs font-mono font-bold text-[#566A77] uppercase">{isEn ? 'Calculated ANC' : 'Hesaplanan ANC'}</span>
                <div className="text-4xl font-bold font-mono tabular-nums text-[#0F1C2E]">
                  {calculatedAnc} <span className="text-sm font-normal text-[#566A77]">/µL</span>
                </div>
                <span className="text-xs font-bold text-[#0F1C2E]">{ancSeverityText}</span>
              </div>

              <div className="md:col-span-8 p-4 bg-white border border-[#D5DEE7] rounded-xl space-y-2 text-xs">
                <span className="font-mono font-bold text-[#1B2A41] uppercase block">
                  {isEn ? 'Monitoring & Regulatory Framework:' : 'İzlem ve Düzenleyici Çerçeve:'}
                </span>
                <p className="leading-relaxed bg-[#F7F8F6] p-3 border border-[#D5DEE7] rounded-lg text-[#0F1C2E]">{ancAction}</p>
                <div className="text-[11px] text-[#566A77] flex items-start gap-2 pt-1">
                  <Info className="w-3.5 h-3.5 text-[#1B2A41] shrink-0 mt-0.5" />
                  <span>
                    {isEn
                      ? 'The US FDA removed the centralized Clozapine REMS program on June 13, 2025; however, regular ANC (CBC) monitoring and prescriber oversight remain clinically required due to severe neutropenia risk.'
                      : 'ABD FDA, 13 Haziran 2025 tarihinde merkezi Clozapine REMS programını kaldırmıştır; ancak ciddi nötropeni riski nedeniyle düzenli ANC (tam kan sayımı) takibi ve reçeteleyen hekim izlemi klinik gerekliliğini sürdürmektedir.'}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. ANTICHOLINERGIC BURDEN */}
      {activeSubCalc === 'acb' && (
        <div className="bg-white border border-[#D5DEE7] p-5 space-y-5 rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5DEE7] pb-3.5">
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-[#0F1C2E] font-serif flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#1B2A41]" />
                <span>
                  {isEn
                    ? 'Anticholinergic Cognitive Burden Scale (ACB — Adapted from Boustani et al. 2008/2012)'
                    : 'Antikolinerjik Bilişsel Yük Ölçeği (ACB Scale — Boustani ve ark. 2008/2012 Uyarlaması)'}
                </span>
              </h3>
              <p className="text-xs text-[#566A77] mt-0.5">
                {isEn
                  ? 'Different anticholinergic scales (ACB, ARS, DBI) may score certain drugs differently; high total burden is associated with cognitive adverse effects, falls, and delirium in older adults.'
                  : 'Farklı antikolinerjik yük ölçekleri (ACB, ARS, DBI) bazı ilaçları farklı puanlayabilir; yüksek toplam yük yaşlılarda bilişsel yan etki, düşme ve deliryum riskiyle ilişkilidir.'}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-[#566A77] block">{isEn ? 'Total ACB Score:' : 'Toplam ACB Puanı:'}</span>
              <span className="text-2xl font-bold font-mono tabular-nums text-[#0F1C2E]">
                {totalAcbScore} {isEn ? 'pts' : 'Puan'}
              </span>
            </div>
          </div>

          <div className={`p-4 border text-xs rounded-xl ${
            totalAcbScore >= 3 ? 'bg-[#fdf3f2] border-[#ebcbc8] text-[#8c2d29]' : totalAcbScore >= 1 ? 'bg-[#f6ecd6] border-[#e6d5ad] text-[#724e10]' : 'bg-[#E9EEF3] border-[#D5DEE7] text-[#1B2A41]'
          }`}>
            <span className="font-mono uppercase font-bold block">
              {totalAcbScore >= 3
                ? (isEn ? 'HIGH ANTICHOLINERGIC BURDEN (Score >= 3)' : 'YÜKSEK ANTİKOLİNERJİK YÜK (Skor >= 3)')
                : totalAcbScore >= 1
                ? (isEn ? 'LOW-MODERATE ANTICHOLINERGIC BURDEN (Score 1–2)' : 'DÜŞÜK-ORTA ANTİKOLİNERJİK YÜK (Skor 1–2)')
                : (isEn ? 'MINIMAL / NO DRUGS SELECTED' : 'MİNİMAL / SEÇİLEN İLAÇ YOK')}
            </span>
            <p className="text-[11px] mt-1">
              {totalAcbScore >= 3
                ? isEn
                  ? 'Cumulative ACB >= 3 increases confusion, delirium, dry mouth, constipation, urinary retention, and fall risk—especially in older or frail adults. Psychiatric indication and risk-benefit must be reviewed by a clinician; antipsychotics or other agents must not be abruptly discontinued.'
                  : 'Kümülatif ACB >= 3 özellikle yaşlı ve kırılgan hastalarda konfüzyon, deliryum, ağız kuruluğu, kabızlık, idrar retansiyonu ve düşme riskini artırır. İlaçların psikiyatrik endikasyonu ve risk-fayda dengesi hekim tarafından gözden geçirilmelidir; antipsikotik veya diğer ilaçlar aniden kendiliğinden kesilmemelidir.'
                : totalAcbScore >= 1
                ? isEn
                  ? 'Mild-to-moderate anticholinergic burden; exercise caution when adding further anticholinergic agents.'
                  : 'Hafif-orta antikolinerjik yük; ek antikolinerjik ajan eklenirken dikkatli olunmalıdır.'
                : isEn
                ? 'No significant ACB burden detected among selected agents.'
                : 'Seçilen ajanlarda belirgin ACB yükü görülmedi.'}
            </p>
          </div>

          {[3, 2, 1].map((scoreVal) => (
            <div key={scoreVal}>
              <span className="text-xs font-mono font-bold text-[#1B2A41] uppercase block mb-2">
                {isEn ? `${scoreVal}-Point Agents:` : `${scoreVal} Puanlık İlaçlar:`}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ACB_DRUGS.filter(d => d.score === scoreVal).map(drug => {
                  const isSelected = selectedAcbDrugs.includes(drug.trName);
                  return (
                    <button
                      key={drug.id}
                      type="button"
                      onClick={() => toggleAcbDrug(drug.trName)}
                      className={`px-2.5 py-1.5 text-xs font-semibold border rounded-lg transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#1B2A41] text-white border-[#1B2A41]' : 'bg-[#F7F8F6] border-[#D5DEE7] text-[#0F1C2E] hover:bg-[#E9EEF3]'
                      }`}
                    >
                      <span>{drug.name}</span>
                      <span className="text-[10px] ml-1 opacity-75">({drug.category})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <p className="text-[11px] text-[#566A77]">
            {isEn
              ? '*Anticholinergic antiparkinson agents are classic high-potency muscarinic blockers corresponding to ACB=3; some scales also assign 3 points on ARS.'
              : '*Antikolinerjik antiparkinson ajanlar klasik yüksek potent muskarinik blokörler olup ACB=3 grubuna karşılık gelir; bazı listelerde ARS üzerinden de 3 puan alır.'}
          </p>
        </div>
      )}

      {/* 3. NMS VS SEROTONIN */}
      {activeSubCalc === 'nms_hunter' && (
        <div className="bg-white border border-[#D5DEE7] p-5 space-y-5 rounded-2xl">
          <div className="border-b border-[#D5DEE7] pb-3.5">
            <h3 className="text-base sm:text-lg font-semibold text-[#0F1C2E] font-serif flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#1B2A41]" />
              <span>
                {isEn
                  ? 'NMS (Levenson) vs Serotonin Toxicity (Hunter Criteria)'
                  : 'NMS (Levenson) vs Serotonin Toksisitesi (Hunter Kriterleri)'}
              </span>
            </h3>
            <p className="text-xs text-[#566A77] mt-0.5">
              {isEn
                ? 'Both syndromes are life-threatening medical emergencies; scoring criteria alone cannot exclude diagnosis and require differential evaluation for malignant catatonia, CNS infection, sepsis, anticholinergic toxicity, or substance intoxications.'
                : 'Her iki tablo da hayatı tehdit eden tıbbi acillerdir; ölçek kriterleri tanıyı tek başına dışlamaz ve malign katatoni, MSS enfeksiyonu, sepsis, antikolinerjik sendrom veya madde toksisiteleriyle ayırıcı tanı gerektirir.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Hunter */}
            <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-3">
              <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-2">
                <span className="text-xs font-mono font-bold text-[#1B2A41] uppercase">
                  {isEn ? 'Hunter Serotonin Toxicity' : 'Hunter Serotonin Toksisitesi'}
                </span>
                <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded border ${
                  isHunterPositive ? 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc8]' : 'bg-white text-[#566A77] border-[#D5DEE7]'
                }`}>
                  {!serotonergicExposure
                    ? isEn ? 'Awaiting Prerequisite' : 'Ön Koşul Bekleniyor'
                    : isHunterPositive
                    ? isEn ? 'CRITERIA MET' : 'KRİTER POZİTİF'
                    : isEn ? 'Criteria Not Met' : 'Kriter Karşılanmadı'}
                </span>
              </div>

              <label className="flex items-center gap-2 p-2.5 bg-[#f6ecd6] border border-[#e6d5ad] rounded-lg cursor-pointer select-none text-xs">
                <input type="checkbox" checked={serotonergicExposure} onChange={(e) => setSerotonergicExposure(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
                <span className="text-[#0F1C2E] font-bold">
                  {isEn
                    ? 'Mandatory Prerequisite: Known exposure to a serotonergic agent'
                    : 'Zorunlu Ön Koşul: Bilinen serotonerjik ilaç/ajan maruziyeti mevcut'}
                </span>
              </label>

              <div className="space-y-2 text-xs">
                {[
                  { label: isEn ? 'Spontaneous clonus' : 'Spontan klonus', val: spontaneousClonus, set: setSpontaneousClonus },
                  { label: isEn ? 'Inducible clonus' : 'İndüklenebilir klonus', val: inducibleClonus, set: setInducibleClonus },
                  { label: isEn ? 'Ocular clonus' : 'Oküler klonus', val: ocularClonus, set: setOcularClonus },
                  { label: isEn ? 'Agitation or diaphoresis' : 'Ajitasyon veya diaforez (aşırı terleme)', val: agitationOrDiaphoresis, set: setAgitationOrDiaphoresis },
                  { label: isEn ? 'Tremor + hyperreflexia' : 'Tremor + hiperrefleksi', val: tremorPlusHyperreflexia, set: setTremorPlusHyperreflexia },
                  { label: isEn ? 'Hypertonia + temperature > 38°C' : 'Hipertoni + ateş > 38°C', val: hypertoniaPlusFever, set: setHypertoniaPlusFever }
                ].map((item, idx) => (
                  <label key={idx} className="flex items-center gap-2 p-2.5 bg-white border border-[#D5DEE7] rounded-lg cursor-pointer select-none">
                    <input type="checkbox" checked={item.val} onChange={(e) => item.set(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
                    <span className="text-[#0F1C2E]">{item.label}</span>
                  </label>
                ))}
              </div>

              {isHunterPositive && (
                <div className="p-3.5 bg-[#fdf3f2] border border-[#ebcbc8] text-xs text-[#8c2d29] rounded-xl space-y-1">
                  <strong className="block font-mono">
                    {isEn ? 'REQUIRES URGENT HOSPITAL / TOXICOLOGY MANAGEMENT:' : 'ACİL HASTANE / TOKSİKOLOJİ YÖNETİMİ GEREKTİRİR:'}
                  </strong>
                  <p>
                    {isEn
                      ? '1. Discontinue suspected serotonergic agents and provide urgent supportive care (cooling, hydration, airway).'
                      : '1. Şüpheli serotonerjik ajanların kesilmesi ve acil tıbbi destek (soğutma, hidrasyon, hava yolu).'}
                  </p>
                  <p>
                    {isEn
                      ? '2. Pharmacotherapy such as benzodiazepines or cyproheptadine in severe cases is administered strictly by emergency/ICU physicians.'
                      : '2. Benzodiazepin veya ağır olgularda siproheptadin gibi farmakolojik tedaviler yalnızca acil/yoğun bakım hekimi tarafından uygulanır.'}
                  </p>
                </div>
              )}
            </div>

            {/* Levenson NMS */}
            <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-3">
              <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-2">
                <span className="text-xs font-mono font-bold text-[#1B2A41] uppercase">
                  {isEn ? 'Levenson NMS Criteria' : 'Levenson NMS Kriterleri'}
                </span>
                <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded border ${
                  isNmsProbable ? 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc8]' : 'bg-white text-[#566A77] border-[#D5DEE7]'
                }`}>
                  {isNmsProbable
                    ? isEn ? 'PROBABLE NMS' : 'OLASI NMS'
                    : isEn ? 'Negative (Does Not Exclude!)' : 'Negatif (Dışlamaz!)'}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <span className="text-[10px] font-mono text-[#566A77] uppercase font-bold block">
                  {isEn ? 'Major Criteria (3 Major or 2 Major + 2 Minor):' : 'Majör Kriterler (3 Majör veya 2 Majör + 2 Minör):'}
                </span>
                {[
                  { label: isEn ? 'Lead-pipe rigidity' : 'Kurşun boru rijiditesi', val: leadPipeRigidity, set: setLeadPipeRigidity },
                  { label: isEn ? 'Fever (> 38.5°C)' : 'Ateş (> 38.5°C)', val: highFever, set: setHighFever },
                  { label: isEn ? 'Elevated serum CK' : 'Serum CK yüksekliği', val: elevatedCpk, set: setElevatedCpk }
                ].map((item, idx) => (
                  <label key={idx} className="flex items-center gap-2 p-2.5 bg-white border border-[#D5DEE7] rounded-lg cursor-pointer select-none">
                    <input type="checkbox" checked={item.val} onChange={(e) => item.set(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
                    <span className="text-[#0F1C2E] font-medium">{item.label}</span>
                  </label>
                ))}

                <span className="text-[10px] font-mono text-[#566A77] uppercase font-bold block pt-1">
                  {isEn ? 'Minor Criteria:' : 'Minör Kriterler:'}
                </span>
                {[
                  { label: isEn ? 'Autonomic instability (tachycardia, labile BP, diaphoresis)' : 'Otonomik instabilite (taşikardi, labil KB, terleme)', val: autonomicInstability, set: setAutonomicInstability },
                  { label: isEn ? 'Altered consciousness / confusion' : 'Bilinç değişikliği / konfüzyon', val: alteredMentalState, set: setAlteredMentalState },
                  { label: isEn ? 'Leukocytosis' : 'Lökositoz', val: leukocytosis, set: setLeukocytosis }
                ].map((item, idx) => (
                  <label key={idx} className="flex items-center gap-2 p-2.5 bg-white border border-[#D5DEE7] rounded-lg cursor-pointer select-none">
                    <input type="checkbox" checked={item.val} onChange={(e) => item.set(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
                    <span className="text-[#3B4E5C]">{item.label}</span>
                  </label>
                ))}
              </div>

              <div className="p-3 bg-white border border-[#D5DEE7] rounded-xl text-[11px] text-[#3B4E5C] leading-relaxed">
                <strong>{isEn ? 'Important Clinical Note:' : 'Önemli Klinik Not:'}</strong>{' '}
                {isEn
                  ? 'A negative Levenson score does NOT rule out NMS (atypical/afebrile presentations can occur, particularly with second-generation antipsychotics). If suspected, hold dopamine blockers and arrange urgent hospital evaluation with CK/renal/infectious workup.'
                  : "Negatif Levenson skoru NMS'yi kesinlikle dışlamaz (özellikle ikinci kuşak antipsikotiklerde atipik/afebril formlar görülebilir). Şüphede dopamin blokerleri bekletilip acil hastane değerlendirmesi ve CK/renal/enfeksiyon ayırıcı tanısı yapılmalıdır."}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. HYPONATREMIA */}
      {activeSubCalc === 'hyponatremia' && (
        <div className="bg-white border border-[#D5DEE7] p-5 space-y-5 rounded-2xl">
          <div className="border-b border-[#D5DEE7] pb-3.5">
            <h3 className="text-base sm:text-lg font-semibold text-[#0F1C2E] font-serif flex items-center gap-2">
              <Droplets className="w-4 h-4 text-[#1B2A41]" />
              <span>
                {isEn
                  ? 'Psychotropic-Associated Hyponatremia — Glucose Correction & ODS Safety Limits'
                  : 'Psikotrop İlişkili Hiponatremi — Glukoz Düzeltmesi ve ODS Güvenlik Sınırları'}
              </span>
            </h3>
            <p className="text-xs text-[#566A77] mt-0.5">
              {isEn
                ? 'Acute severe neurological emergencies (seizures, coma) follow different correction rules than chronic/unknown-duration hyponatremia. Automatic fluid/saline orders cannot be generated without assessing serum potassium, volume status, urine osmolality, and urine sodium.'
                : 'Akut ciddi nörolojik acil (nöbet, koma) ile kronik/süresi belirsiz hiponatremi farklı hız kurallarına tabidir. Serum potasyumu, hacim durumu (övolemik/hipovolemik/hipervolemik), idrar osmolalitesi ve idrar sodyumu değerlendirilmeden otomatik sıvı/salin orderi verilemez.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 bg-[#F7F8F6] p-4 border border-[#D5DEE7] rounded-xl">
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">
                {isEn ? 'Measured Na (mEq/L)' : 'Ölçülen Na (mEq/L)'}
              </label>
              <input type="number" value={serumSodiumRaw} onChange={(e) => setSerumSodiumRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg" />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">
                {isEn ? 'Glucose (mg/dL)' : 'Glukoz (mg/dL)'}
              </label>
              <input type="number" value={serumGlucoseRaw} onChange={(e) => setSerumGlucoseRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg" />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">
                {isEn ? 'Weight (kg)' : 'Ağırlık (kg)'}
              </label>
              <input type="number" value={patientWeightRaw} onChange={(e) => setPatientWeightRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg" />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">
                {isEn ? 'Clinical Scenario' : 'Klinik Senaryo'}
              </label>
              <select value={hyponatremiaTiming} onChange={(e) => setHyponatremiaTiming(e.target.value as any)} className="w-full px-2.5 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] text-xs font-semibold rounded-lg">
                <option value="chronic_unknown">{isEn ? 'Chronic / Unknown Duration (>48h)' : 'Kronik / Süresi Belirsiz (>48s)'}</option>
                <option value="acute_severe">{isEn ? 'Acute Severe Symptomatic Emergency (Seizure/Coma)' : 'Akut Ağır Semptomatik Acil (Nöbet/Koma)'}</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 text-xs">
            <select value={patientSex} onChange={(e) => setPatientSex(e.target.value as any)} className="px-3 py-1.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg">
              <option value="male">{isEn ? 'Male (TBW)' : 'Erkek (TBW)'}</option>
              <option value="female">{isEn ? 'Female (TBW)' : 'Kadın (TBW)'}</option>
            </select>
            <select value={patientAgeGroup} onChange={(e) => setPatientAgeGroup(e.target.value as any)} className="px-3 py-1.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg">
              <option value="elderly">{isEn ? 'Older Adult (>=65)' : 'Yaşlı (>=65)'}</option>
              <option value="adult">{isEn ? 'Adult (<65)' : 'Erişkin (<65)'}</option>
            </select>
          </div>

          {hypoError || correctedNaKatz === null ? (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">{hypoError}</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl space-y-1">
                <span className="text-xs font-mono font-bold text-[#566A77] uppercase">
                  {isEn ? 'Glucose-Corrected Na' : 'Glukoza Göre Düzeltilmiş Na'}
                </span>
                <div className="text-2xl font-bold font-mono text-[#0F1C2E]">
                  Katz (1.6): {correctedNaKatz} mEq/L
                </div>
                {serumGlucose !== null && serumGlucose > 400 && (
                  <div className="text-xs font-mono font-bold text-[#724e10]">
                    Hillier (2.4; &gt;400 mg/dL): {correctedNaHillier} mEq/L
                  </div>
                )}
                <p className="text-[11px] text-[#3B4E5C]">
                  {isEn ? 'Estimated TBW:' : 'Tahmini TBW:'} {totalBodyWater} L
                </p>
              </div>

              <div className="md:col-span-2 p-4 bg-[#f6ecd6] border border-[#e6d5ad] text-[#724e10] rounded-xl space-y-1.5 text-xs">
                <strong className="font-mono uppercase block text-[#0F1C2E]">
                  {hyponatremiaTiming === 'acute_severe'
                    ? isEn
                      ? 'Acute Severe Neurologically Symptomatic Hyponatremia:'
                      : 'Akut Şiddetli Nörolojik Semptomatik Hiponatremi:'
                    : isEn
                    ? 'Chronic / Unknown-Duration Hyponatremia — ODS Safety Limit:'
                    : 'Kronik / Süresi Belirsiz Hiponatremi — ODS Koruma Sınırı:'}
                </strong>
                {hyponatremiaTiming === 'acute_severe' ? (
                  <p className="leading-relaxed">
                    {isEn
                      ? 'If seizures, decreased consciousness, or severe neurologic signs are present, hospital emergency/ICU teams may initiate controlled urgent correction targeting an early 4–6 mEq/L rise; the 24-hour total limit must still not be exceeded to avoid ODS.'
                      : 'Nöbet, bilinç kapanması veya ciddi nörolojik bulgu varsa hastane acil/yoğun bakım ekibi tarafından erken dönemde 4–6 mEq/L hedefleyen kontrollü acil müdahale protokolü gerekebilir; yine de toplam 24 saatlik artış sınırı aşılıp ODS riski oluşturulmamalıdır.'}
                  </p>
                ) : (
                  <p className="leading-relaxed">
                    {isEn ? (
                      <>
                        In chronic or unknown-onset hyponatremia, a 24-hour target of{' '}
                        <strong>4–6 mEq/L (general upper limit &lt;= 8 mEq/L; &lt;= 6 mEq/L if alcohol use, malnutrition, hypokalemia, or advanced liver disease)</strong>{' '}
                        is typically applied. Medication and fluid management is tailored in hospital according to volume status and potassium.
                      </>
                    ) : (
                      <>
                        Kronik veya başlangıç zamanı bilinmeyen hiponatremide 24 saatte genellikle{' '}
                        <strong>4–6 mEq/L hedef (genel üst sınır &lt;= 8 mEq/L; alkol/malnütrisyon/hipokalemi/ileri karaciğer hastalığı varsa &lt;= 6 mEq/L)</strong>{' '}
                        uygulanır. İlaç ve sıvı tedavisi hacim durumu ve potasyum düzeyine göre hastane/hekimce düzenlenir.
                      </>
                    )}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. AIMS */}
      {activeSubCalc === 'aims' && (
        <div className="bg-white border border-[#D5DEE7] p-5 space-y-5 rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D5DEE7] pb-3.5">
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-[#0F1C2E] font-serif flex items-center gap-2">
                <Activity className="w-4 h-4 text-[#1B2A41]" />
                <span>
                  {isEn
                    ? 'AIMS Tardive Dyskinesia Screening — First 7 Motor Items Only (1–7)'
                    : 'AIMS Tardif Diskinezi Tarama — Yalnızca İlk 7 Motor Madde (1–7)'}
                </span>
              </h3>
              <p className="text-xs text-[#566A77] mt-0.5">
                {isEn
                  ? 'Note: Items 8–10 (global severity/distress) and Items 11–12 (dental status) of the full 12-item AIMS are not included here; only the first 7 body-region motor items are summed.'
                  : 'Not: Tam 12 maddelik AIMS ölçeğinin Madde 8–10 (global/sıkıntı) ve Madde 11–12 (diş/protez durumu) bu araçta yer almaz; yalnızca ilk 7 vücut bölgesi motor puanı hesaplanır.'}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-[#566A77] block">
                {isEn ? 'Motor Total (1–7):' : 'Motor Toplam (1–7):'}
              </span>
              <span className="text-2xl font-bold font-mono tabular-nums text-[#0F1C2E]">{totalAimsMotorScore} / 28</span>
            </div>
          </div>

          <div className={`p-3.5 border rounded-xl text-xs space-y-1 ${
            isAimsMovementCriteriaMet ? 'bg-[#fdf3f2] border-[#ebcbc8] text-[#8c2d29]' : 'bg-[#E9EEF3] border-[#D5DEE7] text-[#1B2A41]'
          }`}>
            <span className="font-bold block">
              {isAimsMovementCriteriaMet
                ? isEn
                  ? 'Schooler-Kane Movement Severity Threshold Met (>=2 in >=2 areas OR >=3 in >=1 area)'
                  : 'Schooler-Kane Hareket Şiddeti Eşiği Karşılandı (>=2 alanda >=2 VEYA >=1 alanda >=3)'
                : isEn
                ? 'Schooler-Kane Movement Severity Threshold Not Met'
                : 'Schooler-Kane Hareket Şiddeti Eşiği Karşılanmadı'}
            </span>
            <span className="text-[11px] block leading-relaxed">
              {isEn
                ? 'Definitive tardive dyskinesia diagnosis requires at least 3 months (1 month in older adults) of dopamine receptor blocker exposure, persistence, and clinical exclusion of Huntington disease, Wilson disease, akathisia, or dental issues; treatment changes are determined solely by a clinician.'
                : 'Kesin Tardif Diskinezi tanısı için en az 3 ay (yaşlılarda 1 ay) dopamin reseptör blokörü maruziyeti, kalıcılık ve Huntington, Wilson, akatizi veya diş/protez sorunlarının klinik dışlanması şarttır; tedavi değişikliği yalnızca hekimce kararlaştırılır.'}
            </span>
          </div>

          <div className="space-y-2.5">
            {AIMS_MOTOR_ITEMS.map((itemText, idx) => (
              <div key={idx} className="p-3 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs text-[#0F1C2E] font-medium">{itemText}</span>
                <div className="flex items-center gap-1 shrink-0">
                  {[0, 1, 2, 3, 4].map(scoreVal => (
                    <button
                      key={scoreVal}
                      type="button"
                      onClick={() => handleAimsChange(idx, scoreVal)}
                      className={`w-9 h-8 text-xs font-mono font-bold border rounded-lg transition-colors cursor-pointer ${
                        aimsScores[idx] === scoreVal ? 'bg-[#1B2A41] text-white border-[#1B2A41]' : 'bg-white border-[#D5DEE7] text-[#0F1C2E] hover:bg-[#E9EEF3]'
                      }`}
                    >
                      {scoreVal}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. MOCA -> ESTIMATED MMSE */}
      {activeSubCalc === 'moca_mmse' && (
        <div className="bg-white border border-[#D5DEE7] p-5 space-y-5 rounded-2xl">
          <div className="border-b border-[#D5DEE7] pb-3.5">
            <h3 className="text-base sm:text-lg font-semibold text-[#0F1C2E] font-serif flex items-center gap-2">
              <Brain className="w-4 h-4 text-[#1B2A41]" />
              <span>
                {isEn
                  ? 'MoCA → Estimated MMSE Statistical Conversion'
                  : 'MoCA → Tahmini MMSE İstatistiksel Dönüşüm Kestirimi'}
              </span>
            </h3>
            <p className="text-xs text-[#566A77] mt-0.5">
              {isEn
                ? 'This is a statistical regression estimate and does not replace an actually administered MMSE; conversion tables vary across populations and education levels.'
                : 'İstatistiksel regresyon tahmini olup gerçek uygulanmış bir MMSE puanının yerine geçmez; dönüşüm tabloları popülasyona ve eğitim düzeyine göre farklılık gösterir.'}
            </p>
          </div>

          {mocaError || estimatedMmse === null ? (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">{mocaError}</div>
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-stretch">
            <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-2">
              <label className="block text-xs font-mono text-[#566A77] uppercase font-bold">
                {isEn ? 'MoCA Score (0–30)' : 'MoCA Puanı (0–30)'}
              </label>
              <input type="number" value={mocaRaw} onChange={(e) => setMocaRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-lg font-bold rounded-lg" />
              <span className="text-[11px] text-[#566A77] block">
                {isEn
                  ? 'In official MoCA scoring, +1 point is added for <=12 years of education (max 30).'
                  : 'Resmi MoCA uygulamasında <=12 yıl eğitimde +1 puan eklenir (maks 30).'}
              </span>
            </div>

            <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl text-center flex flex-col justify-center space-y-1">
              <span className="text-xs font-mono font-bold text-[#566A77] uppercase">
                {isEn ? 'Estimated Statistical MMSE' : 'Tahmini İstatistiksel MMSE'}
              </span>
              <div className="text-4xl font-bold font-mono tabular-nums text-[#1B2A41]">
                ≈ {estimatedMmse ?? '—'} <span className="text-sm font-normal text-[#566A77]">/ 30</span>
              </div>
              <span className="text-[11px] text-[#566A77] font-mono">
                {isEn ? 'Not an actually administered test' : 'Gerçek uygulanmış test değildir'}
              </span>
            </div>

            <div className="p-4 bg-white border border-[#D5DEE7] rounded-xl space-y-1.5 flex flex-col justify-center">
              <span className="text-xs font-mono font-bold text-[#1B2A41] uppercase block">
                {isEn ? 'Clinical Interpretation Note:' : 'Klinik Yorum Notu:'}
              </span>
              <p className="text-xs text-[#3B4E5C] leading-relaxed">
                {isEn
                  ? "Because MoCA probes visuospatial and executive domains more deeply, it can detect decline earlier than MMSE in mild cognitive impairment. Dementia staging is determined by daily functional status and specialist neuropsychiatric evaluation rather than a score alone."
                  : "MoCA görsel-mekansal ve yürütücü işlevleri daha ayrıntılı taradığı için hafif bilişsel bozuklukta MMSE'ye göre daha erken düşüş gösterebilir. Demans evrelemesi tek başına test puanıyla değil günlük yaşam işlevselliği ve uzman nöropsikiyatrik değerlendirmeyle yapılır."}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
