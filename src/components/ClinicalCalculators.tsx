import React, { useState, useEffect } from 'react';
import {
  Heart,
  Droplets,
  Activity,
  Scale,
  Clock,
  Wine,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
  Info,
  Copy,
  Check
} from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';
import { useLanguage } from '../i18n/LanguageContext';
import { calculateLithiumDoseEstimate } from '../utils/lithiumCalculator';
import { calculateQtcMetrics, type QtcBaselineMethod } from '../utils/qtcCalculator';
import { calculateCockcroftGaultCrCl } from '../utils/crclCalculator';

interface ClinicalCalculatorsProps {
  requestedCalc?: string;
}

const parsePositiveOrNumber = (raw: string): number | null => {
  if (raw.trim() === '') return null;
  const num = Number(raw);
  return Number.isFinite(num) ? num : null;
};

export const ClinicalCalculators: React.FC<ClinicalCalculatorsProps> = ({ requestedCalc }) => {
  const { isEn } = useLanguage();
  const [activeCalc, setActiveCalc] = useState<
    'qtc' | 'crcl' | 'lithium' | 'metabolic' | 'benzo_taper' | 'alcohol' | 'response'
  >('qtc');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!requestedCalc) return;
    const base = requestedCalc.split(':')[0];
    if (
      base === 'qtc' ||
      base === 'crcl' ||
      base === 'lithium' ||
      base === 'metabolic' ||
      base === 'benzo_taper' ||
      base === 'alcohol' ||
      base === 'response'
    ) {
      setActiveCalc(base);
    }
  }, [requestedCalc]);

  // ==========================================
  // 1. QTc STATE & STRICT VALIDATION
  // ==========================================
  const [qtInputMode, setQtInputMode] = useState<'ms' | 'squares'>('squares');
  const [paperSpeed, setPaperSpeed] = useState<25 | 50>(25);
  const [gender, setGender] = useState<'male' | 'female'>('male');

  const [qtMsRaw, setQtMsRaw] = useState<string>('420');
  const [hrRaw, setHrRaw] = useState<string>('75');
  const [qtSmallSquaresRaw, setQtSmallSquaresRaw] = useState<string>('10.5');
  const [rrInputType, setRrInputType] = useState<'small_squares' | 'large_squares' | 'hr'>('large_squares');
  const [rrLargeSquaresRaw, setRrLargeSquaresRaw] = useState<string>('4');
  const [rrSmallSquaresRaw, setRrSmallSquaresRaw] = useState<string>('20');
  const [baselineQtcRaw, setBaselineQtcRaw] = useState<string>('');
  const [baselineMethod, setBaselineMethod] = useState<QtcBaselineMethod>('unknown');
  const [baselineInputType, setBaselineInputType] = useState<'qtc' | 'raw'>('qtc');
  const [baselineRawQtRaw, setBaselineRawQtRaw] = useState<string>('');
  const [baselineHrRaw, setBaselineHrRaw] = useState<string>('');
  const [qrsWideOrPaced, setQrsWideOrPaced] = useState<boolean>(false);

  const msPerSmallSquare = paperSpeed === 25 ? 40 : 20;

  const qtMsNum = parsePositiveOrNumber(qtMsRaw);
  const qtSquaresNum = parsePositiveOrNumber(qtSmallSquaresRaw);
  const effectiveQt =
    qtInputMode === 'ms'
      ? qtMsNum
      : qtSquaresNum !== null
      ? Math.round(qtSquaresNum * msPerSmallSquare)
      : null;

  const hrNum = parsePositiveOrNumber(hrRaw);
  const rrLargeNum = parsePositiveOrNumber(rrLargeSquaresRaw);
  const rrSmallNum = parsePositiveOrNumber(rrSmallSquaresRaw);

  let effectiveHr: number | null = null;
  if (qtInputMode === 'ms' || rrInputType === 'hr') {
    effectiveHr = hrNum;
  } else if (rrInputType === 'large_squares') {
    effectiveHr = rrLargeNum && rrLargeNum > 0 ? Math.round((paperSpeed === 25 ? 300 : 600) / rrLargeNum) : null;
  } else {
    effectiveHr = rrSmallNum && rrSmallNum > 0 ? Math.round((paperSpeed === 25 ? 1500 : 3000) / rrSmallNum) : null;
  }

  const baselineQtcNum = baselineInputType === 'qtc' ? parsePositiveOrNumber(baselineQtcRaw) : null;
  const baselineRawQtNum = baselineInputType === 'raw' ? parsePositiveOrNumber(baselineRawQtRaw) : null;
  const baselineHrNum = baselineInputType === 'raw' ? parsePositiveOrNumber(baselineHrRaw) : null;

  const baselineAttempted =
    baselineInputType === 'qtc'
      ? baselineQtcRaw.trim() !== ''
      : baselineRawQtRaw.trim() !== '' || baselineHrRaw.trim() !== '';

  const baselineValid =
    !baselineAttempted ||
    (baselineInputType === 'qtc'
      ? baselineQtcNum !== null && baselineQtcNum >= 200 && baselineQtcNum <= 700
      : baselineRawQtNum !== null &&
        baselineRawQtNum >= 150 &&
        baselineRawQtNum <= 900 &&
        baselineHrNum !== null &&
        baselineHrNum >= 20 &&
        baselineHrNum <= 250);

  const qtcMetrics = calculateQtcMetrics(
    effectiveQt,
    effectiveHr,
    gender,
    baselineInputType === 'qtc' ? baselineQtcNum : null,
    {},
    {
      baselineMethod,
      baselineRawQtMs: baselineInputType === 'raw' ? baselineRawQtNum : null,
      baselineHrBpm: baselineInputType === 'raw' ? baselineHrNum : null,
      qrsWideOrPaced
    }
  );

  const qtError =
    qtcMetrics.errorCode === 'invalid_qt'
      ? isEn
        ? 'QT interval must be a valid value between 150 and 900 ms.'
        : 'QT süresi 150–900 ms aralığında geçerli bir değer olmalıdır.'
      : qtcMetrics.errorCode === 'invalid_hr'
      ? isEn
        ? 'Heart rate must be between 20 and 250 bpm (valid RR interval).'
        : 'Kalp hızı 20–250 atım/dk (geçerli RR aralığı) içinde olmalıdır.'
      : null;

  const rrSeconds = qtcMetrics.rrSeconds ?? 0;
  const qtcFridericia = qtcMetrics.fridericia;
  const qtcBazett = qtcMetrics.bazett;
  const qtcFramingham = qtcMetrics.framingham;
  const qtcHodges = qtcMetrics.hodges;
  const upperLimitNormal = qtcMetrics.upperLimitNormal;
  const borderlineLimit = qtcMetrics.borderlineLimit;
  const qtcSeverity = qtcMetrics.severity;
  const deltaQtc = qtcMetrics.deltaQtc;
  const isDeltaDanger = qtcMetrics.isDeltaDanger;
  const deltaStatus = qtcMetrics.deltaStatus;
  const baselineComputedQtcF = qtcMetrics.baselineComputedQtcF;
  const qtcCautionFlags = qtcMetrics.cautionFlags;

  // ==========================================
  // 2. COCKCROFT-GAULT CrCl STATE
  // ==========================================
  const [cgAgeRaw, setCgAgeRaw] = useState<string>('62');
  const [cgWeightRaw, setCgWeightRaw] = useState<string>('68');
  const [cgCreatinineRaw, setCgCreatinineRaw] = useState<string>('1.1');
  const [cgGender, setCgGender] = useState<'male' | 'female'>('male');

  const cgResult = calculateCockcroftGaultCrCl({
    ageRaw: cgAgeRaw,
    weightRaw: cgWeightRaw,
    creatinineRaw: cgCreatinineRaw,
    sex: cgGender,
    isEn
  });
  const crclError = cgResult.errorMessage;
  const crcl = cgResult.crclMlMin;
  const rawCrcl = cgResult.rawCrclMlMin;

  // ==========================================
  // 3. LITHIUM DOSE PREDICTOR (WITH CLINICAL GUARDRAILS)
  // ==========================================
  const [liCurrentDoseRaw, setLiCurrentDoseRaw] = useState<string>('');
  const [liCurrentLevelRaw, setLiCurrentLevelRaw] = useState<string>('');
  const [liTargetLevel, setLiTargetLevel] = useState<number>(0.8);
  const [liSteadyStateConfirmed, setLiSteadyStateConfirmed] = useState<boolean>(false);
  const [liTroughRenalConfirmed, setLiTroughRenalConfirmed] = useState<boolean>(false);

  const resetLithiumConfirmations = () => {
    setLiSteadyStateConfirmed(false);
    setLiTroughRenalConfirmed(false);
  };

  const {
    currentLevel: liCurrentLevel,
    isBlank: liIsBlank,
    inputError: liInputError,
    toxicityGuard: liToxicityGuard,
    guardrailBlocked: liGuardrailBlocked
  } = calculateLithiumDoseEstimate({
    currentDoseRaw: liCurrentDoseRaw,
    currentLevelRaw: liCurrentLevelRaw,
    targetLevel: liTargetLevel,
    steadyStateConfirmed: liSteadyStateConfirmed,
    troughRenalConfirmed: liTroughRenalConfirmed,
    isEn
  });

  // ==========================================
  // 4. METABOLIC SYNDROME & BMI
  // ==========================================
  const [bmiHeightRaw, setBmiHeightRaw] = useState<string>('172');
  const [bmiWeightRaw, setBmiWeightRaw] = useState<string>('84');
  const [waistCirc, setWaistCirc] = useState<boolean>(true);
  const [tgHigh, setTgHigh] = useState<boolean>(true);
  const [hdlLow, setHdlLow] = useState<boolean>(false);
  const [bpHigh, setBpHigh] = useState<boolean>(true);
  const [fpgHigh, setFpgHigh] = useState<boolean>(false);

  const bmiHeight = parsePositiveOrNumber(bmiHeightRaw);
  const bmiWeight = parsePositiveOrNumber(bmiWeightRaw);
  const bmiError =
    bmiHeight === null || bmiHeight < 90 || bmiHeight > 250
      ? isEn
        ? 'Height must be between 90 and 250 cm.'
        : 'Boy 90–250 cm aralığında olmalıdır.'
      : bmiWeight === null || bmiWeight < 20 || bmiWeight > 300
      ? isEn
        ? 'Weight must be between 20 and 300 kg.'
        : 'Kilo 20–300 kg aralığında olmalıdır.'
      : null;

  const bmiValue =
    !bmiError && bmiHeight && bmiWeight
      ? Number((bmiWeight / ((bmiHeight / 100) * (bmiHeight / 100))).toFixed(1))
      : null;

  const metabolicCriteriaCount = [waistCirc, tgHigh, hdlLow, bpHigh, fpgHigh].filter(Boolean).length;
  const hasMetabolicSyndrome = metabolicCriteriaCount >= 3;

  // ==========================================
  // 5. BENZODIAZEPINE TAPER (ASAM 2025 + ASHTON EQUIV)
  // ==========================================
  const [benzoDrug, setBenzoDrug] = useState<'alprazolam' | 'clonazepam' | 'lorazepam' | 'diazepam'>('alprazolam');
  const [benzoDoseRaw, setBenzoDoseRaw] = useState<string>('1.5');
  const [taperPacePct, setTaperPacePct] = useState<5 | 10 | 20>(10);

  // Harmonized approximate oral equivalence (10 mg diazepam ≈ 0.5 mg alprazolam ≈ 0.5 mg clonazepam ≈ 1 mg lorazepam)
  const benzoEquivFactors: Record<string, { factor: number; rangeNote: string }> = {
    alprazolam: {
      factor: 20,
      rangeNote: isEn
        ? '0.5 mg alprazolam ≈ 10 mg diazepam (5–10 mg range reported across sources)'
        : '0.5 mg alprazolam ≈ 10 mg diazepam (kaynaklara göre 5–10 mg aralığı bildirilir)'
    },
    clonazepam: {
      factor: 20,
      rangeNote: isEn
        ? '0.5 mg clonazepam ≈ 10 mg diazepam (wide interindividual variability)'
        : '0.5 mg klonazepam ≈ 10 mg diazepam (geniş bireysel değişkenlik)'
    },
    lorazepam: {
      factor: 10,
      rangeNote: isEn
        ? '1 mg lorazepam ≈ 10 mg diazepam (5–10 mg in some references)'
        : '1 mg lorazepam ≈ 10 mg diazepam (bazı tablolarda 5–10 mg)'
    },
    diazepam: {
      factor: 1,
      rangeNote: isEn ? 'Reference compound: 10 mg diazepam' : 'Referans bileşik: 10 mg diazepam'
    }
  };

  const benzoDose = parsePositiveOrNumber(benzoDoseRaw);
  const benzoError =
    benzoDose === null || benzoDose <= 0 || benzoDose > 60
      ? isEn
        ? 'Daily dose must be a valid milligram value greater than 0.'
        : "Günlük doz 0'dan büyük geçerli bir miligram değeri olmalıdır."
      : null;

  const diazepamEquiv =
    !benzoError && benzoDose !== null
      ? Math.round(benzoDose * benzoEquivFactors[benzoDrug].factor * 10) / 10
      : null;

  // ASAM 2025 iterative step estimation (e.g. %5-10 every 2-4 weeks, <=25% every 2 weeks)
  const estimatedStepCount =
    diazepamEquiv !== null
      ? Math.max(
          4,
          Math.ceil(Math.log(0.5 / Math.max(1, diazepamEquiv)) / Math.log(1 - taperPacePct / 100))
        )
      : null;
  const minWeeks = estimatedStepCount ? estimatedStepCount * 2 : null;
  const maxWeeks = estimatedStepCount ? estimatedStepCount * 4 : null;

  // ==========================================
  // 6. ALCOHOL INTAKE
  // ==========================================
  const [beerCountRaw, setBeerCountRaw] = useState<string>('3');
  const [wineCountRaw, setWineCountRaw] = useState<string>('0');
  const [spiritsCountRaw, setSpiritsCountRaw] = useState<string>('0');

  const beerCount = parsePositiveOrNumber(beerCountRaw);
  const wineCount = parsePositiveOrNumber(wineCountRaw);
  const spiritsCount = parsePositiveOrNumber(spiritsCountRaw);

  const alcoholError =
    beerCount === null ||
    beerCount < 0 ||
    wineCount === null ||
    wineCount < 0 ||
    spiritsCount === null ||
    spiritsCount < 0
      ? isEn
        ? 'Drink counts must be 0 or a positive number.'
        : 'İçecek adetleri 0 veya pozitif tam sayı/değer olmalıdır.'
      : null;

  const totalGramsAlcohol =
    !alcoholError && beerCount !== null && wineCount !== null && spiritsCount !== null
      ? Math.round(beerCount * 20 + wineCount * 14 + spiritsCount * 16)
      : null;
  const standardDrinksWho = totalGramsAlcohol !== null ? Number((totalGramsAlcohol / 10).toFixed(1)) : null;

  // ==========================================
  // 7. RESPONSE vs REMISSION CALCULATOR
  // ==========================================
  const [selectedScale, setSelectedScale] = useState<'phq9' | 'gad7' | 'madrs' | 'hamd' | 'ybocs'>('phq9');
  const [preScoreRaw, setPreScoreRaw] = useState<string>('19');
  const [postScoreRaw, setPostScoreRaw] = useState<string>('8');

  const scaleConfigs: Record<string, { label: string; max: number; remission: number; activeInApp: boolean }> = {
    phq9: { label: isEn ? 'PHQ-9 Depression (Remission <= 4)' : 'PHQ-9 Depresyon (Remisyon <= 4)', max: 27, remission: 4, activeInApp: true },
    gad7: { label: isEn ? 'GAD-7 Anxiety (Remission <= 4)' : 'GAD-7 Anksiyete (Remisyon <= 4)', max: 21, remission: 4, activeInApp: true },
    madrs: { label: isEn ? 'MADRS [External full-form score — Remission <= 10]' : 'MADRS [Harici tam form skoru — Remisyon <= 10]', max: 60, remission: 10, activeInApp: false },
    hamd: { label: isEn ? 'HAM-D-17 [External full-form score — Remission <= 7]' : 'HAM-D-17 [Harici tam form skoru — Remisyon <= 7]', max: 52, remission: 7, activeInApp: false },
    ybocs: { label: isEn ? 'Y-BOCS [External full-form score — Remission <= 12]' : 'Y-BOCS [Harici tam form skoru — Remisyon <= 12]', max: 40, remission: 12, activeInApp: false }
  };

  const currentScaleCfg = scaleConfigs[selectedScale];
  const preScore = parsePositiveOrNumber(preScoreRaw);
  const postScore = parsePositiveOrNumber(postScoreRaw);

  const responseError =
    preScore === null || preScore <= 0 || preScore > currentScaleCfg.max
      ? isEn
        ? `Baseline score must be between 1 and ${currentScaleCfg.max}.`
        : `Tedavi öncesi puan 1–${currentScaleCfg.max} aralığında olmalıdır.`
      : postScore === null || postScore < 0 || postScore > currentScaleCfg.max
      ? isEn
        ? `Current score must be between 0 and ${currentScaleCfg.max}.`
        : `Güncel puan 0–${currentScaleCfg.max} aralığında olmalıdır.`
      : null;

  const percentChange =
    !responseError && preScore && postScore !== null
      ? Math.round(((preScore - postScore) / preScore) * 100)
      : null;
  const isResponse = percentChange !== null && percentChange >= 50;
  const isRemission = !responseError && postScore !== null && postScore <= currentScaleCfg.remission;

  const handleCopy = async (text: string, id: string) => {
    await copyToClipboard(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Section 18 Mandatory Calculator Disclaimer */}
      <div className="p-4 bg-[#f6ecd6] border border-[#e6d5ad] rounded-2xl flex items-start gap-3 text-xs text-[#724e10]">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#724e10]" />
        <p className="leading-relaxed">
          <strong className="text-[#0F1C2E]">
            {isEn ? 'Clinical Calculators Notice:' : 'Klinik Hesaplayıcılar Uyarısı:'}
          </strong>{' '}
          {isEn
            ? 'Outputs are strictly educational/decision-support estimates based solely on entered values and must be interpreted by a clinician alongside sampling timing, lab verification, renal/hepatic function, and concomitant medications. Calculation halts if inputs are missing or out of range.'
            : 'Hesaplamalar yalnızca girilen verilere dayalı eğitimsel/karar destek çıktıları üretir; örneklem zamanlaması, laboratuvar doğrulaması, böbrek/karaciğer fonksiyonları ve eşlik eden ilaçlarla birlikte mutlaka hekim tarafından yorumlanmalıdır. Eksik veya aralık dışı veri girildiğinde hesaplama durdurulur.'}
        </p>
      </div>

      {/* Calculator Sub-navigation Tabs */}
      <div className="bg-white border border-[#D5DEE7] rounded-2xl p-1.5 flex items-center gap-1 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none">
        {[
          { id: 'qtc', label: isEn ? '1. QTc (ECG)' : '1. QTc (EKG)', icon: <Heart className="w-3.5 h-3.5" /> },
          { id: 'crcl', label: isEn ? '2. CrCl (Renal)' : '2. CrCl (Böbrek)', icon: <Droplets className="w-3.5 h-3.5" /> },
          { id: 'lithium', label: isEn ? '3. Lithium Dose' : '3. Lityum Dozu', icon: <Activity className="w-3.5 h-3.5" /> },
          { id: 'metabolic', label: isEn ? '4. BMI & Metabolic' : '4. VKI & Metabolik', icon: <Scale className="w-3.5 h-3.5" /> },
          { id: 'benzo_taper', label: isEn ? '5. Benzo (ASAM/Ashton)' : '5. Benzo (ASAM/Ashton)', icon: <Clock className="w-3.5 h-3.5" /> },
          { id: 'alcohol', label: isEn ? '6. Alcohol & Thiamine' : '6. Alkol & Tiamin', icon: <Wine className="w-3.5 h-3.5" /> },
          { id: 'response', label: isEn ? '7. Response vs Remission' : '7. Yanıt vs Remisyon', icon: <TrendingDown className="w-3.5 h-3.5" /> }
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveCalc(item.id as any)}
            className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-xl border transition-colors cursor-pointer whitespace-nowrap select-none shrink-0 ${
              activeCalc === item.id
                ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] font-medium hover:text-[#0F1C2E] border-transparent'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      {/* 1. QTc CALCULATOR */}
      {activeCalc === 'qtc' && (
        <div className="space-y-6">
          <div className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
                {isEn ? 'CARDIAC SAFETY & RISK ASSESSMENT' : 'KARDİYAK GÜVENLİLİK & RİSK DEĞERLENDİRMESİ'}
              </span>
              <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
                {isEn ? 'QTc Calculator' : 'QTc Hesaplayıcı'}
              </h2>
              <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed">
                {isEn
                  ? 'Evaluates both absolute QTc (Fridericia primary, with Bazett, Framingham, and Hodges comparison) and change from baseline QTc (ΔQTc) when available.'
                  : "Mutlak QTc (Fridericia öncelikli, Bazett, Framingham ve Hodges karşılaştırmalı) ve varsa ilaç öncesi bazal QTc'den değişim (ΔQTc) ayrı ayrı değerlendirilir."}
              </p>
            </div>

            <div className="flex items-center bg-white p-1 border border-[#D5DEE7] rounded-xl self-start lg:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setQtInputMode('squares')}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
                  qtInputMode === 'squares' ? 'bg-[#1B2A41] text-white font-semibold' : 'text-[#4E616E] hover:text-[#0F1C2E]'
                }`}
              >
                {isEn ? 'From ECG Boxes' : 'EKG Kare Sayısından'}
              </button>
              <button
                type="button"
                onClick={() => setQtInputMode('ms')}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
                  qtInputMode === 'ms' ? 'bg-[#1B2A41] text-white font-semibold' : 'text-[#4E616E] hover:text-[#0F1C2E]'
                }`}
              >
                {isEn ? 'Milliseconds (ms)' : 'Milisaniye (ms)'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-7 space-y-6">
                {qtError ? (
                  <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc8] rounded-2xl flex items-start gap-3 text-xs text-[#8c2d29]">
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">{isEn ? 'Invalid or Missing ECG Data' : 'Geçersiz veya Eksik EKG Verisi'}</p>
                      <p className="mt-0.5">{qtError}</p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="space-y-1">
                      <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
                        {isEn ? 'RESULT · FRIDERICIA (QTcF)' : 'SONUÇ · FRİDERİCİA (QTcF)'}
                      </span>
                      <div className="font-serif font-semibold text-4xl sm:text-[42px] leading-none text-[#0F1C2E] tabular-nums pt-0.5">
                        {qtcFridericia} <span className="text-lg font-sans font-normal text-[#4E616E]">ms</span>
                      </div>
                      <div className="text-xs text-[#4E616E] tabular-nums pt-1">
                        {isEn
                          ? `Raw QT: ${effectiveQt} ms · Heart Rate: ${effectiveHr} bpm (RR ${rrSeconds.toFixed(2)} s)`
                          : `Ham QT: ${effectiveQt} ms · Kalp Hızı: ${effectiveHr} atım/dk (RR ${rrSeconds.toFixed(2)} sn)`}
                      </div>
                      {deltaQtc !== null && (
                        <div className={`text-xs font-mono font-bold pt-1 ${isDeltaDanger ? 'text-[#8c2d29]' : 'text-[#1B2A41]'}`}>
                          {isEn
                            ? `Validated QTcF Change (ΔQTcF): ${deltaQtc >= 0 ? `+${deltaQtc}` : deltaQtc} ms`
                            : `Doğrulanmış QTcF Değişimi (ΔQTcF): ${deltaQtc >= 0 ? `+${deltaQtc}` : deltaQtc} ms`}
                          {deltaStatus === 'recalculated_from_raw_fridericia' && baselineComputedQtcF !== null
                            ? isEn
                              ? ` (from baseline QTcF ${baselineComputedQtcF} ms)`
                              : ` (bazal QTcF ${baselineComputedQtcF} ms üzerinden)`
                            : ''}
                        </div>
                      )}
                      {(deltaStatus === 'unknown_method' || deltaStatus === 'uncomparable_method') && (
                        <div className="text-xs font-medium text-[#7a4b12] pt-1">
                          {isEn
                            ? `ΔQTc suppressed (${baselineMethod === 'unknown' ? 'baseline correction formula unspecified' : `${baselineMethod} cannot be subtracted directly from QTcF`}). Enter baseline raw QT + HR or confirm QTcF.`
                            : `ΔQTc hesaplanmadı (${baselineMethod === 'unknown' ? 'bazal QTc düzeltme yöntemi belirtilmedi' : `${baselineMethod} yöntemi doğrudan QTcF ile kıyaslanamaz`}). Bazal ham QT + KAH girin veya QTcF seçin.`}
                        </div>
                      )}
                    </div>

                    <div className="flex-1 space-y-2.5 sm:border-l sm:border-[#D5DEE7] sm:pl-6">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border ${
                            qtcSeverity === 'danger' || isDeltaDanger
                              ? 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc7]'
                              : qtcSeverity === 'prolonged' || qtcSeverity === 'borderline'
                              ? 'bg-[#f8efe0] text-[#7a4b12] border-[#e7d3ae]'
                              : 'bg-white text-[#1B2A41] border-[#D5DEE7]'
                          }`}
                        >
                          {qtcSeverity === 'danger' && isDeltaDanger ? (
                            <><AlertTriangle className="w-3.5 h-3.5" /><span>{isEn ? 'QTc ≥500 ms and ΔQTcF >=60 ms' : 'QTc ≥500 ms ve ΔQTcF >=60 ms'}</span></>
                          ) : qtcSeverity === 'danger' ? (
                            <><AlertTriangle className="w-3.5 h-3.5" /><span>{isEn ? 'Absolute QTc ≥500 ms' : 'Mutlak QTc ≥500 ms'}</span></>
                          ) : isDeltaDanger ? (
                            <><AlertTriangle className="w-3.5 h-3.5" /><span>{isEn ? 'Baseline Increase ΔQTcF >=60 ms' : 'Bazalden Artış ΔQTcF >=60 ms'}</span></>
                          ) : qtcSeverity === 'prolonged' ? (
                            <><AlertTriangle className="w-3.5 h-3.5" /><span>{isEn ? 'Prolonged Absolute QTc' : 'Uzamış Mutlak QTc Aralığı'}</span></>
                          ) : qtcSeverity === 'borderline' ? (
                            <><Info className="w-3.5 h-3.5" /><span>{isEn ? 'Borderline Absolute QTc' : 'Sınırda Mutlak QTc'}</span></>
                          ) : (
                            <><CheckCircle2 className="w-3.5 h-3.5" /><span>{isEn ? 'Normal Absolute QTc' : 'Normal Mutlak QTc'}</span></>
                          )}
                        </span>

                        <button
                          type="button"
                          onClick={() => {
                            const text = isEn
                              ? `=== ECG QTc CALCULATION REPORT ===\n` +
                                `Sex: ${gender === 'male' ? 'Male' : 'Female'}\n` +
                                `Raw QT: ${effectiveQt} ms | Heart Rate: ${effectiveHr} bpm (RR: ${rrSeconds.toFixed(2)} s)\n` +
                                `Fridericia (QTcF): ${qtcFridericia} ms\n` +
                                `Bazett (QTcB): ${qtcBazett} ms\n` +
                                `Framingham (QTcLc): ${qtcFramingham} ms\n` +
                                `Hodges (QTcH): ${qtcHodges} ms\n` +
                                (qtcCautionFlags.wideQrsOrPaced ? `Caution: QRS >=120 ms / paced rhythm flagged — standard QTc overestimates repolarization; assess JTc / cardiology review.\n` : '') +
                                (deltaQtc !== null ? `Validated QTcF Change (ΔQTcF): ${deltaQtc >= 0 ? '+' : ''}${deltaQtc} ms\n` : deltaStatus === 'unknown_method' || deltaStatus === 'uncomparable_method' ? `ΔQTc: Not computed (baseline correction method ${baselineMethod} not comparable with QTcF)\n` : '') +
                                `Notice: Not an automated clinical diagnosis or prescription; clinician verification is required.`
                              : `=== EKG QTc HESAPLAMA RAPORU ===\n` +
                                `Cinsiyet: ${gender === 'male' ? 'Erkek' : 'Kadın'}\n` +
                                `Ham QT: ${effectiveQt} ms | Kalp Hızı: ${effectiveHr} bpm (RR: ${rrSeconds.toFixed(2)} sn)\n` +
                                `Fridericia (QTcF): ${qtcFridericia} ms\n` +
                                `Bazett (QTcB): ${qtcBazett} ms\n` +
                                `Framingham (QTcLc): ${qtcFramingham} ms\n` +
                                `Hodges (QTcH): ${qtcHodges} ms\n` +
                                (qtcCautionFlags.wideQrsOrPaced ? `Uyarı: QRS >=120 ms / pacemaker ritmi işaretlendi — standart QTc repolarizasyonu yüksek gösterebilir; JTc / kardiyoloji değerlendirmesi gerekir.\n` : '') +
                                (deltaQtc !== null ? `Doğrulanmış QTcF Değişimi (ΔQTcF): ${deltaQtc >= 0 ? '+' : ''}${deltaQtc} ms\n` : deltaStatus === 'unknown_method' || deltaStatus === 'uncomparable_method' ? `ΔQTc: Hesaplanmadı (bazal yöntem "${baselineMethod}" QTcF ile doğrudan kıyaslanamaz)\n` : '') +
                                `Uyarı: Otomatik klinik tanı/reçete değildir; hekim doğrulaması gereklidir.`;
                            handleCopy(text, 'qtc');
                          }}
                          className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-medium rounded-lg transition-colors cursor-pointer shrink-0"
                        >
                          {copiedId === 'qtc' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedId === 'qtc' ? (isEn ? 'Copied' : 'Kopyalandı') : (isEn ? 'Copy Report' : 'Raporu Kopyala')}</span>
                        </button>
                      </div>

                      <p className="text-xs text-[#3B4E5C] leading-relaxed">
                        {qtcSeverity === 'danger' || isDeltaDanger
                          ? isEn
                            ? 'Absolute QTc ≥500 ms or an increase >=60 ms from baseline is associated with Torsades de Pointes risk. Urgent clinician risk-benefit review, K+/Mg2+ checks, review of concomitant QT-prolonging drugs, and cardiology evaluation are indicated.'
                            : 'Mutlak QTc ≥500 ms veya bazalden >=60 ms artış Torsades de Pointes riskiyle ilişkilidir. Hekim tarafından acil risk-fayda değerlendirmesi, K+/Mg2+ düzeyi kontrolü, eşlik eden QTc uzatıcı ilaçların gözden geçirilmesi ve kardiyoloji değerlendirmesi planlanmalıdır.'
                          : qtcSeverity === 'prolonged'
                          ? isEn
                            ? `${gender === 'male' ? 'Male threshold (>450 ms)' : 'Female threshold (>470 ms)'} exceeded. Risk factors, electrolytes, and concomitant medications must be reviewed before dose escalation.`
                            : `${gender === 'male' ? 'Erkek eşiği (>450 ms)' : 'Kadın eşiği (>470 ms)'} aşılmıştır. Doz artışı öncesi risk faktörleri, elektrolitler ve eşlik eden ilaçlar hekim tarafından değerlendirilmelidir.`
                          : qtcSeverity === 'borderline'
                          ? isEn
                            ? `Borderline range (${gender === 'male' ? '430–450 ms' : '450–470 ms'}); interpret alongside baseline ECG and clinical context.`
                            : `${gender === 'male' ? '430–450 ms' : '450–470 ms'} arası sınırda değer; bazal EKG ve klinik bağlamla birlikte yorumlanmalıdır.`
                          : isEn
                          ? `Within normal range (${gender === 'male' ? '<=430 ms' : '<=450 ms'}); if QRS is widened, consider JTc / cardiology assessment.`
                          : `${gender === 'male' ? '<=430 ms' : '<=450 ms'} normal aralıkta (QRS genişlemesi varsa JTc / kardiyoloji değerlendirmesi ayrıca dikkate alınmalıdır).`}
                      </p>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="border-b border-[#D5DEE7] pb-3">
                    <h3 className="font-serif font-semibold text-lg text-[#0F1C2E]">
                      {isEn ? 'QTc Parameter Input' : 'QTc Parametre Girişi'}
                    </h3>
                    <p className="text-xs text-[#4E616E] mt-0.5">
                      {isEn
                        ? 'In the presence of QRS >=120 ms (bundle branch block/pacing), standard QTc formulas may overestimate repolarization duration.'
                        : 'QRS >=120 ms (dal bloğu/pacing) varlığında standart QTc formülleri repolarizasyonu olduğundan yüksek gösterebilir.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Patient Sex' : 'Hasta Cinsiyeti'}</label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value as any)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl"
                      >
                        <option value="male">{isEn ? 'Male (Threshold: >430 / 450 ms)' : 'Erkek (Eşik: >430 / 450 ms)'}</option>
                        <option value="female">{isEn ? 'Female (Threshold: >450 / 470 ms)' : 'Kadın (Eşik: >450 / 470 ms)'}</option>
                      </select>
                    </div>

                    {qtInputMode === 'squares' ? (
                      <div>
                        <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'ECG Paper Speed' : 'EKG Kağıt Hızı'}</label>
                        <select
                          value={paperSpeed}
                          onChange={(e) => setPaperSpeed(Number(e.target.value) as any)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl"
                        >
                          <option value={25}>{isEn ? 'Standard: 25 mm/s (1 small box = 40 ms)' : 'Standart: 25 mm/s (1 kk = 40 ms)'}</option>
                          <option value={50}>{isEn ? 'Fast: 50 mm/s (1 small box = 20 ms)' : 'Hızlı: 50 mm/s (1 kk = 20 ms)'}</option>
                        </select>
                      </div>
                    ) : (
                      <div className="flex items-end">
                        <label className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl flex items-center gap-2.5 text-xs font-medium text-[#0F1C2E] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={qrsWideOrPaced}
                            onChange={(e) => setQrsWideOrPaced(e.target.checked)}
                            className="h-4 w-4 rounded border-[#AAB7C4]"
                          />
                          <span>{isEn ? 'QRS ≥120 ms / paced rhythm' : 'QRS ≥120 ms / pacemaker ritmi'}</span>
                        </label>
                      </div>
                    )}

                    {qtInputMode === 'squares' ? (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-medium text-[#0F1C2E]">{isEn ? 'QT Interval (Small Boxes)' : 'QT Aralığı (Küçük Kare)'}</label>
                          <span className="text-xs font-mono font-semibold text-[#1B2A41] tabular-nums">
                            ={effectiveQt ?? '—'} ms
                          </span>
                        </div>
                        <input
                          type="number"
                          step="0.5"
                          value={qtSmallSquaresRaw}
                          onChange={(e) => setQtSmallSquaresRaw(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl tabular-nums"
                        />
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'QT Interval (ms)' : 'QT Aralığı (ms)'}</label>
                        <input
                          type="number"
                          step="10"
                          value={qtMsRaw}
                          onChange={(e) => setQtMsRaw(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl tabular-nums"
                        />
                      </div>
                    )}

                    {qtInputMode === 'squares' ? (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-medium text-[#0F1C2E]">{isEn ? 'R-R Interval / Heart Rate' : 'R-R Aralığı / Kalp Hızı'}</label>
                          <span className="text-xs font-mono font-semibold text-[#1B2A41] tabular-nums">
                            ={effectiveHr ?? '—'} {isEn ? 'bpm' : 'atım/dk'}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <select
                            value={rrInputType}
                            onChange={(e) => setRrInputType(e.target.value as any)}
                            className="w-2/5 min-h-[44px] px-2.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-xs font-medium text-[#0F1C2E] rounded-xl"
                          >
                            <option value="large_squares">{isEn ? 'Large Boxes' : 'Büyük Kare'}</option>
                            <option value="small_squares">{isEn ? 'Small Boxes' : 'Küçük Kare'}</option>
                            <option value="hr">{isEn ? 'Rate (bpm)' : 'Nabız (atım/dk)'}</option>
                          </select>
                          {rrInputType === 'large_squares' && (
                            <input
                              type="number"
                              step="0.2"
                              value={rrLargeSquaresRaw}
                              onChange={(e) => setRrLargeSquaresRaw(e.target.value)}
                              className="w-3/5 min-h-[44px] px-3 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl tabular-nums"
                            />
                          )}
                          {rrInputType === 'small_squares' && (
                            <input
                              type="number"
                              step="1"
                              value={rrSmallSquaresRaw}
                              onChange={(e) => setRrSmallSquaresRaw(e.target.value)}
                              className="w-3/5 min-h-[44px] px-3 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl tabular-nums"
                            />
                          )}
                          {rrInputType === 'hr' && (
                            <input
                              type="number"
                              step="1"
                              value={hrRaw}
                              onChange={(e) => setHrRaw(e.target.value)}
                              className="w-3/5 min-h-[44px] px-3 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl tabular-nums"
                            />
                          )}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Heart Rate (bpm)' : 'Kalp Hızı (atım/dk)'}</label>
                        <input
                          type="number"
                          step="1"
                          value={hrRaw}
                          onChange={(e) => setHrRaw(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl tabular-nums"
                        />
                      </div>
                    )}
                  </div>

                  {qtInputMode === 'squares' && (
                    <label className="min-h-[40px] px-3.5 py-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl flex items-center gap-2.5 text-xs font-medium text-[#0F1C2E] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={qrsWideOrPaced}
                        onChange={(e) => setQrsWideOrPaced(e.target.checked)}
                        className="h-4 w-4 rounded border-[#AAB7C4]"
                      />
                      <span>{isEn ? 'QRS ≥120 ms / paced rhythm (bundle branch block or pacing)' : 'QRS ≥120 ms / pacemaker ritmi (dal bloğu veya pacing)'}</span>
                    </label>
                  )}

                  {(qtcCautionFlags.wideQrsOrPaced || qtcCautionFlags.hrExtreme) && (
                    <div className="p-3.5 bg-[#f8efe0] border border-[#e7d3ae] rounded-xl text-xs text-[#7a4b12] space-y-1">
                      {qtcCautionFlags.wideQrsOrPaced && (
                        <p>
                          <strong>{isEn ? 'Wide QRS / Paced Caution:' : 'Geniş QRS / Pacemaker Uyarısı:'}</strong>{' '}
                          {isEn
                            ? 'Standard QTc formulas incorporate QRS prolongation and overestimate true repolarization duration; evaluate JTc interval and seek cardiology consultation before clinical attribution.'
                            : 'Standart QTc formülleri QRS süresini içerdiğinden repolarizasyonu olduğundan yüksek gösterebilir; klinik karar öncesi JTc aralığı ve kardiyoloji değerlendirmesi dikkate alınmalıdır.'}
                        </p>
                      )}
                      {qtcCautionFlags.hrExtreme && (
                        <p>
                          <strong>{isEn ? 'Heart-Rate Boundary Caution:' : 'Kalp Hızı Sınır Uyarısı:'}</strong>{' '}
                          {isEn
                            ? `At heart rates <50 or >100 bpm (Bazett–Fridericia divergence ${qtcCautionFlags.bazettDivergenceMs ?? 0} ms), Bazett over/undercorrects markedly; interpret QT measurement alongside raw ECG morphology.`
                            : `<50 veya >100 atım/dk hızlarda (Bazett–Fridericia farkı ${qtcCautionFlags.bazettDivergenceMs ?? 0} ms) Bazett belirgin sapma gösterir; EKG traseleri uzman tarafından doğrulanmalıdır.`}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Unified Baseline QTc Comparison Panel (shown in BOTH ms and ECG-grid modes) */}
                  <div className="bg-[#F7F8F6] p-4 border border-[#D5DEE7] rounded-xl space-y-3 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[#0F1C2E] font-semibold">
                        {isEn ? 'Pre-drug Baseline Comparison (Optional · Same-Method QTcF)' : 'İlaç Öncesi Bazal Karşılaştırma (Opsiyonel · Aynı Yöntem QTcF)'}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setBaselineInputType('qtc')}
                          className={`min-h-[32px] px-2.5 py-1 rounded-lg font-medium border cursor-pointer ${
                            baselineInputType === 'qtc'
                              ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                              : 'bg-white text-[#4E616E] border-[#D5DEE7]'
                          }`}
                        >
                          {isEn ? 'Prior QTc' : 'Bazal QTc'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setBaselineInputType('raw')}
                          className={`min-h-[32px] px-2.5 py-1 rounded-lg font-medium border cursor-pointer ${
                            baselineInputType === 'raw'
                              ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                              : 'bg-white text-[#4E616E] border-[#D5DEE7]'
                          }`}
                        >
                          {isEn ? 'Prior Raw QT + HR' : 'Bazal Ham QT + KAH'}
                        </button>
                        {baselineAttempted && (
                          <button
                            type="button"
                            onClick={() => {
                              setBaselineQtcRaw('');
                              setBaselineRawQtRaw('');
                              setBaselineHrRaw('');
                              setBaselineMethod('unknown');
                            }}
                            className="min-h-[32px] px-2.5 py-1 rounded-lg font-medium bg-white text-[#8c2d29] border border-[#ebcbc7] cursor-pointer"
                          >
                            {isEn ? 'Clear' : 'Temizle'}
                          </button>
                        )}
                      </div>
                    </div>

                    {baselineInputType === 'qtc' ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="number"
                          placeholder={isEn ? 'Baseline QTc (ms), e.g. 410' : 'Bazal QTc (ms), örn: 410'}
                          value={baselineQtcRaw}
                          onChange={(e) => setBaselineQtcRaw(e.target.value)}
                          className="min-h-[40px] px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg tabular-nums"
                        />
                        <select
                          aria-label={isEn ? 'Baseline QTc correction method' : 'Bazal QTc düzeltme yöntemi'}
                          value={baselineMethod}
                          onChange={(e) => setBaselineMethod(e.target.value as QtcBaselineMethod)}
                          className="min-h-[40px] px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] text-xs font-medium rounded-lg"
                        >
                          <option value="unknown">{isEn ? 'Method Unknown (blocks numeric ΔQTc)' : 'Yöntem Bilinmiyor (sayısal ΔQTc üretmez)'}</option>
                          <option value="fridericia">{isEn ? 'Fridericia (QTcF — valid comparison)' : 'Fridericia (QTcF — geçerli kıyas)'}</option>
                          <option value="bazett">{isEn ? 'Bazett (QTcB — incompatible with QTcF)' : 'Bazett (QTcB — QTcF ile uyumsuz)'}</option>
                          <option value="framingham">{isEn ? 'Framingham (QTcLc — incompatible)' : 'Framingham (QTcLc — uyumsuz)'}</option>
                          <option value="hodges">{isEn ? 'Hodges (QTcH — incompatible)' : 'Hodges (QTcH — uyumsuz)'}</option>
                        </select>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="number"
                          placeholder={isEn ? 'Baseline Raw QT (ms), e.g. 380' : 'Bazal Ham QT (ms), örn: 380'}
                          value={baselineRawQtRaw}
                          onChange={(e) => setBaselineRawQtRaw(e.target.value)}
                          className="min-h-[40px] px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg tabular-nums"
                        />
                        <input
                          type="number"
                          placeholder={isEn ? 'Baseline Heart Rate (bpm), e.g. 70' : 'Bazal Kalp Hızı (atım/dk), örn: 70'}
                          value={baselineHrRaw}
                          onChange={(e) => setBaselineHrRaw(e.target.value)}
                          className="min-h-[40px] px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg tabular-nums"
                        />
                      </div>
                    )}

                    {!baselineValid && baselineAttempted && (
                      <p className="text-[#8c2d29] font-medium">
                        {baselineInputType === 'qtc'
                          ? isEn
                            ? 'Baseline QTc must be between 200 and 700 ms (current absolute QTcF alerts remain shown above).'
                            : 'Bazal QTc 200–700 ms arasında olmalıdır (mevcut mutlak QTcF uyarıları yukarıda gösterilmeye devam eder).'
                          : isEn
                          ? 'Provide both baseline raw QT (150–900 ms) and baseline heart rate (20–250 bpm) to compute baseline QTcF.'
                          : 'Bazal QTcF hesaplamak için hem bazal ham QT (150–900 ms) hem bazal kalp hızı (20–250 atım/dk) girilmelidir.'}
                      </p>
                    )}

                    {deltaQtc !== null && (
                      <span
                        className={`inline-block font-mono font-medium text-xs px-2.5 py-1 rounded-lg border tabular-nums ${
                          deltaQtc >= 60
                            ? 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc7]'
                            : deltaQtc >= 30
                            ? 'bg-[#f8efe0] text-[#7a4b12] border-[#e7d3ae]'
                            : 'bg-[#E9EEF3] text-[#1B2A41] border-[#D5DEE7]'
                        }`}
                      >
                        ΔQTcF: {deltaQtc >= 0 ? `+${deltaQtc}` : deltaQtc} ms {deltaQtc >= 60 ? (isEn ? '(Critical Increase >=60 ms)' : '(Kritik Artış >=60 ms)') : ''}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#D5DEE7] bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden">
                <div className="p-4 sm:p-5 space-y-1">
                  <div className="text-xs font-medium text-[#566A77]">Bazett (QT / √RR)</div>
                  <div className="font-serif font-semibold text-2xl text-[#0F1C2E] tabular-nums">
                    {qtcBazett ?? '—'} <span className="text-xs font-sans font-normal text-[#566A77]">ms</span>
                  </div>
                </div>
                <div className="p-4 sm:p-5 space-y-1">
                  <div className="text-xs font-medium text-[#566A77]">Framingham (QTcLc)</div>
                  <div className="font-serif font-semibold text-2xl text-[#0F1C2E] tabular-nums">
                    {qtcFramingham ?? '—'} <span className="text-xs font-sans font-normal text-[#566A77]">ms</span>
                  </div>
                </div>
                <div className="p-4 sm:p-5 space-y-1">
                  <div className="text-xs font-medium text-[#566A77]">Hodges (QTcH)</div>
                  <div className="font-serif font-semibold text-2xl text-[#0F1C2E] tabular-nums">
                    {qtcHodges ?? '—'} <span className="text-xs font-sans font-normal text-[#566A77]">ms</span>
                  </div>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-4">
              <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-3">
                <h3 className="font-serif font-semibold text-lg text-[#0F1C2E] border-b border-[#D5DEE7] pb-2">
                  {isEn ? 'Formula Selection & Clinical Approach' : 'Formül Seçimi & Klinik Yaklaşım'}
                </h3>
                <ul className="space-y-2 text-xs sm:text-[13px] text-[#3B4E5C] leading-relaxed">
                  <li>
                    <strong className="font-medium text-[#0F1C2E]">Fridericia (QTcF):</strong>{' '}
                    {isEn ? 'Shows less distortion than Bazett in tachycardia and bradycardia.' : "Taşikardi ve bradikardide Bazett'e göre daha az sapma gösterir."}
                  </li>
                  <li>
                    <strong className="font-medium text-[#0F1C2E]">
                      {isEn ? 'Absolute ≥500 ms or ΔQTc >=60 ms:' : 'Mutlak ≥500 ms veya ΔQTc >=60 ms:'}
                    </strong>{' '}
                    {isEn ? 'Two independent high-risk thresholds; meeting either increases risk.' : 'İki ayrı yüksek risk eşiğidir; biri sağlandığında risk artar.'}
                  </li>
                  <li>
                    <strong className="font-medium text-[#0F1C2E]">{isEn ? 'Limitation:' : 'Sınırlılık:'}</strong>{' '}
                    {isEn
                      ? 'Manual QT measurement (tangent method excluding U wave) is preferred over automated ECG reads. In wide QRS (≥120 ms) or paced rhythms, raw QT/QTc overestimates repolarization; assess JTc / cardiology consult.'
                      : 'Manuel QT ölçümü (U dalgasını dahil etmeden teğet yöntemi) otomatik EKG okumasına tercih edilmelidir. Geniş QRS (≥120 ms) veya pace ritimlerinde QTc repolarizasyonu olduğundan uzun gösterebilir; JTc ve kardiyoloji değerlendirmesi dikkate alınmalıdır.'}
                  </li>
                </ul>
              </div>
              <div className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-2 text-xs text-[#4E616E]">
                <h3 className="font-serif font-semibold text-base text-[#0F1C2E]">{isEn ? 'References' : 'Kaynaklar'}</h3>
                <div>CredibleMeds® QT Drug Lists</div>
                <div>Drew BJ, et al. Circulation. 2010;121:1047–1060.</div>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* 2. COCKCROFT-GAULT CrCl */}
      {activeCalc === 'crcl' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn ? 'RENAL FUNCTION & DOSE ADJUSTMENT' : 'RENAL FONKSİYON & DOZ AYARLAMA'}
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              {isEn
                ? 'Creatinine Clearance (Cockcroft-Gault) & Renal Dosing Reference'
                : 'Kreatinin Klerensi (Cockcroft-Gault) & Renal Doz Referansı'}
            </h2>
            <p className="text-sm text-[#4E616E]">
              {isEn
                ? 'Cockcroft-Gault (mL/min) is the historical standard in drug dosing studies and is not interchangeable with lab eGFR (CKD-EPI, mL/min/1.73 m²). In patients with obesity, actual body weight may overestimate clearance (ideal/adjusted body weight should be considered by the clinician).'
                : 'Cockcroft-Gault (mL/dk) ilaç doz ayarlama çalışmalarında standart alınmıştır; laboratuvar eGFR (CKD-EPI, mL/dk/1.73 m²) ile eşdeğer değildir. Obez hastalarda gerçek vücut ağırlığı klerensi olduğundan yüksek gösterebilir (ideal/düzeltilmiş vücut ağırlığı hekimce dikkate alınır).'}
            </p>
          </div>

          {crclError || crcl === null ? (
            <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">
              <strong>{isEn ? 'Invalid Input:' : 'Geçersiz Girdi:'}</strong> {crclError}
            </div>
          ) : (
            <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                  {isEn ? 'ESTIMATED COCKCROFT-GAULT CrCl' : 'HESAPLANAN COCKCROFT-GAULT CrCl'}
                </div>
                <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                  {crcl} <span className="text-lg font-sans font-normal text-[#4E616E]">{isEn ? 'mL/min' : 'mL/dk'}</span>
                </div>
              </div>
              <div
                className={`px-4 py-2 border text-xs font-medium rounded-lg ${
                  (rawCrcl ?? crcl) >= 60
                    ? 'bg-white text-[#1B2A41] border-[#D5DEE7]'
                    : (rawCrcl ?? crcl) >= 30
                    ? 'bg-[#f8efe0] text-[#7a4b12] border-[#e7d3ae]'
                    : 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc7]'
                }`}
              >
                {cgResult.interpretation}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Age (18–120)' : 'Yaş (18–120)'}</label>
              <input type="number" value={cgAgeRaw} onChange={(e) => setCgAgeRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Weight (kg)' : 'Ağırlık (kg)'}</label>
              <input type="number" value={cgWeightRaw} onChange={(e) => setCgWeightRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Creatinine (mg/dL)' : 'Kreatinin (mg/dL)'}</label>
              <input type="number" step="0.1" value={cgCreatinineRaw} onChange={(e) => setCgCreatinineRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Sex' : 'Cinsiyet'}</label>
              <select value={cgGender} onChange={(e) => setCgGender(e.target.value as any)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium rounded-xl">
                <option value="male">{isEn ? 'Male' : 'Erkek'}</option>
                <option value="female">{isEn ? 'Female (× 0.85)' : 'Kadın (× 0.85)'}</option>
              </select>
            </div>
          </div>

          {crcl !== null && (
            <div className="overflow-x-auto bg-white border border-[#D5DEE7] rounded-xl">
              <table className="min-w-full text-xs sm:text-[13px] text-left divide-y divide-[#D5DEE7]">
                <thead className="bg-[#E9EEF3] text-[#0F1C2E] font-medium">
                  <tr>
                    <th className="px-4 py-3 font-medium">{isEn ? 'Medication' : 'İlaç'}</th>
                    <th className="px-4 py-3 font-medium">
                      {isEn
                        ? `General Labeled Approach for CrCl (${crcl} mL/min)`
                        : `CrCl (${crcl} mL/dk) İçin Ruhsatlı Genel Yaklaşım`}
                    </th>
                    <th className="px-4 py-3 font-medium">{isEn ? 'Key Clinical Warning' : 'Önemli Klinik Uyarı'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5DEE7] text-[#3B4E5C]">
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#0F1C2E]">{isEn ? 'Lithium' : 'Lityum'}</td>
                    <td className="px-4 py-3">
                      {(rawCrcl ?? crcl) >= 60
                        ? isEn
                          ? 'Standard initiation + serum level monitoring'
                          : 'Standart başlangıç + serum düzeyi izlemi'
                        : (rawCrcl ?? crcl) >= 30
                        ? isEn
                          ? 'Requires reduced dose and frequent TDM/renal monitoring'
                          : 'Azaltılmış doz ve sık TDM/renal izlem gerektirir'
                        : isEn
                        ? 'Generally avoided / specialist nephrology coordination'
                        : 'Genel kullanımda kaçınılır / uzman nefroloji koordinasyonu'}
                    </td>
                    <td className="px-4 py-3 text-[#4E616E]">
                      {isEn
                        ? 'NSAIDs, ACEi/ARBs, and thiazides reduce lithium clearance.'
                        : 'NSAİİ, ADEİ/ARB ve tiazidler lityum klerensini azaltır.'}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#0F1C2E]">Gabapentin</td>
                    <td className="px-4 py-3">
                      {(rawCrcl ?? crcl) >= 60
                        ? isEn
                          ? 'Standard renal clearance (900–3600 mg/day labeled range)'
                          : 'Standart böbrek klerensi (900–3600 mg/gün KÜB aralığı)'
                        : (rawCrcl ?? crcl) >= 30
                        ? isEn
                          ? 'Dose reduction required (~200–1400 mg/day range)'
                          : 'Doz azaltımı gerekir (~200–1400 mg/gün aralığı)'
                        : isEn
                        ? 'Marked dose reduction and post-dialysis supplemental dosing if applicable'
                        : 'Belirgin doz azaltımı ve gerekirse diyaliz sonrası takviye'}
                    </td>
                    <td className="px-4 py-3 text-[#4E616E]">
                      {isEn
                        ? 'Verify against product-specific renal dosing tables.'
                        : 'Bireysel KÜB renal doz tablosu doğrulanmalıdır.'}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#0F1C2E]">Pregabalin</td>
                    <td className="px-4 py-3">
                      {(rawCrcl ?? crcl) >= 60
                        ? isEn
                          ? '150–600 mg/day labeled range'
                          : '150–600 mg/gün KÜB aralığı'
                        : (rawCrcl ?? crcl) >= 30
                        ? isEn
                          ? 'Maximum 300 mg/day (dose reduction)'
                          : 'Maksimum 300 mg/gün (doz azaltımı)'
                        : isEn
                        ? 'Maximum 75–150 mg/day'
                        : 'Maksimum 75–150 mg/gün'}
                    </td>
                    <td className="px-4 py-3 text-[#4E616E]">
                      {isEn
                        ? 'Excreted almost entirely unchanged by the kidneys.'
                        : 'Neredeyse tamamen böbrekten değişmeden atılır.'}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#0F1C2E]">{isEn ? 'Paliperidone' : 'Paliperidon'}</td>
                    <td className="px-4 py-3">
                      {(rawCrcl ?? crcl) >= 80
                        ? isEn
                          ? 'Standard range (3–12 mg/day)'
                          : 'Standart aralık (3–12 mg/gün)'
                        : (rawCrcl ?? crcl) >= 50
                        ? isEn
                          ? 'Mild impairment: labeled max 6 mg/day'
                          : 'Hafif yetmezlik: KÜB önerilen maks 6 mg/gün'
                        : (rawCrcl ?? crcl) >= 10
                        ? isEn
                          ? 'Moderate-severe: max 3 mg/day (restricted use)'
                          : 'Orta-ağır: maks 3 mg/gün (kullanım kısıtlı)'
                        : isEn
                        ? 'Not recommended if CrCl <10 mL/min'
                        : 'CrCl <10 mL/dk önerilmez'}
                    </td>
                    <td className="px-4 py-3 text-[#4E616E]">
                      {isEn
                        ? 'Active metabolite is largely renally excreted; separate labeling rules apply for depot formulations.'
                        : 'Aktif metabolit büyük oranda renal atılımlıdır; depot formülasyonlarda ayrı KÜB kuralı geçerlidir.'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* 3. LITHIUM PREDICTOR */}
      {activeCalc === 'lithium' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
                {isEn
                  ? 'THERAPEUTIC DRUG MONITORING (SAFETY LOCK ACTIVE)'
                  : 'TERAPÖTİK İLAÇ DÜZEYİ İZLEMİ (GÜVENLİK KİLİTİ AKTİF)'}
              </span>
              <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
                {isEn ? 'Lithium Proportional Dose Estimator' : 'Lityum Orantısal Doz Tahmini'}
              </h2>
              <p className="text-sm text-[#4E616E]">
                {isEn
                  ? 'Provides a theoretical estimate only for patients at steady state, with a 12-hour trough sample, stable renal function, and sub-toxic levels.'
                  : 'Yalnızca kararlı duruma ulaşılmış, 12 saatlik çukur serum örneği alınmış, stabil böbrek fonksiyonlu ve toksik sınır altındaki hastalar için teorik kestirim sunar.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setLiCurrentDoseRaw('900');
                setLiCurrentLevelRaw('0.55');
                setLiTargetLevel(0.8);
                resetLithiumConfirmations();
              }}
              className="shrink-0 self-start sm:self-auto px-3 py-2 text-xs font-medium bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] rounded-xl transition-colors cursor-pointer"
            >
              {isEn ? 'Load Example (900 mg -> 0.55 mEq/L)' : 'Örnek Değer Yükle (900 mg -> 0.55 mEq/L)'}
            </button>
          </div>

          {/* Mandatory Clinical Guardrail Confirmations */}
          <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-2.5 text-xs">
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input type="checkbox" checked={liSteadyStateConfirmed} onChange={(e) => setLiSteadyStateConfirmed(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
              <span className="text-[#0F1C2E] font-medium">
                {isEn
                  ? 'Steady state reached (at least 4–5 days since last dose change).'
                  : 'Kararlı duruma ulaşıldı (son doz değişikliğinden en az 4–5 gün geçti).'}
              </span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input type="checkbox" checked={liTroughRenalConfirmed} onChange={(e) => setLiTroughRenalConfirmed(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
              <span className="text-[#0F1C2E] font-medium">
                {isEn
                  ? 'Blood sample drawn ~12 hours post-dose (trough) and renal function/hydration are stable.'
                  : 'Kan örneği son dozdan ~12 saat sonra (çukur düzey) alındı ve böbrek fonksiyonu/hidrasyon stabildir.'}
              </span>
            </label>
          </div>

          {liToxicityGuard ? (
            <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-sm">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>
                  {isEn
                    ? 'TOXIC / SUPRATHERAPEUTIC LEVEL (>=1.2 mEq/L) — DOSE ESTIMATION HALTED'
                    : 'TOKSİK / SUPRATERAPÖTİK DÜZEY (>=1.2 mEq/L) — DOZ TAHMİNİ DURDURULDU'}
                </span>
              </div>
              <p>
                {isEn
                  ? `Because measured lithium is ${liCurrentLevel} mEq/L, proportional dose estimation is disabled for clinical safety. Immediate clinician evaluation is required for acute/chronic toxicity, holding or stopping lithium, hydration, renal function, and EXTRIP extracorporeal removal criteria.`
                  : `Ölçülen lityum düzeyi ${liCurrentLevel} mEq/L olduğundan orantısal doz hesaplaması klinik güvenlik nedeniyle devre dışıdır. Akut/kronik toksisite değerlendirmesi, ilaç kesilmesi veya bekletilmesi, hidrasyon, renal fonksiyonlar ve EXTRIP ekstrakorporeal tedavi kriterleri için acil hekim değerlendirmesi gereklidir.`}
              </p>
            </div>
          ) : liGuardrailBlocked ? (
            <div className="p-5 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl text-xs text-[#724e10] space-y-1">
              <p className="font-bold">{isEn ? 'Estimation Locked:' : 'Tahmin Kilitli:'}</p>
              <p>
                {liIsBlank
                  ? isEn
                    ? 'Enter current daily dose and measured serum trough level, then confirm both steady-state and 12-hour trough checks above.'
                    : 'Mevcut günlük dozu ve ölçülen çukur serum düzeyini girin; ardından yukarıdaki kararlı durum ve 12 saatlik çukur/renal onaylarını işaretleyin.'
                  : liInputError ||
                    (isEn
                      ? 'Both steady-state and 12-hour trough/renal confirmation boxes above must be checked for linear estimation.'
                      : 'Lineer tahmin için yukarıdaki kararlı durum ve 12 saatlik çukur/renal onay kutucuklarının işaretlenmesi gerekir.')}
              </p>
            </div>
          ) : (
            <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#724e10]">
                  {isEn
                    ? `CLINICAL VALIDATION HOLD · TARGET CONTEXT ${liTargetLevel.toFixed(2)} mEq/L`
                    : `KLİNİK DOĞRULAMA BEKLEMEDE · HEDEF BAĞLAM ${liTargetLevel.toFixed(2)} mEq/L`}
                </div>
                <div className="text-lg sm:text-xl font-serif font-semibold text-[#0F1C2E]">
                  {isEn
                    ? 'Automated Numeric Dose Recommendation Disabled'
                    : 'Otomatik Sayısal Doz Önerisi Devre Dışı'}
                </div>
                <p className="text-xs text-[#3B4E5C] leading-relaxed">
                  {isEn
                    ? 'Proportional mg/day lithium dose calculation has been disabled pending formal clinical validation. Individualize dosing directly with the treating psychiatrist considering renal function (eGFR/CrCl), hydration, concomitant NSAIDs/ACEi/ARBs/thiazides, pregnancy/elderly sensitivity, and repeat 12-hour trough level 5–7 days after any adjustment.'
                    : 'Orantısal mg/gün lityum doz önerisi, klinik doğrulama süreci tamamlanana kadar güvenlik amacıyla devre dışı bırakılmıştır. Doz değişikliği hekim tarafından böbrek fonksiyonları (eGFR/CrCl), hidrasyon, eşlik eden NSAİİ/ADEİ/ARB/tiazid kullanımı ve hasta toleransına göre bireysel planlanmalı; değişiklikten 5–7 gün sonra 12 saatlik çukur düzey kontrol edilmelidir.'}
                </p>
              </div>
              <div className="lg:text-right space-y-1 text-xs font-mono text-[#3B4E5C] shrink-0">
                <div>
                  {isEn ? 'Acute Mania General Target:' : 'Akut Mani Genel Hedef:'}{' '}
                  <span className="font-semibold text-[#0F1C2E]">0.80 – 1.20 mEq/L</span>
                </div>
                <div>
                  {isEn ? 'Maintenance General Target:' : 'İdame Koruma Genel Hedef:'}{' '}
                  <span className="font-semibold text-[#0F1C2E]">0.60 – 0.80 mEq/L</span>
                </div>
                <div className="text-[#8c2d29] font-medium">
                  {isEn ? 'Safety Threshold: >=1.2–1.5 mEq/L evaluated for toxicity' : 'Güvenlik Eşiği: >=1.2–1.5 mEq/L toksisite açısından incelenir'}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Current Daily Dose (mg/day)' : 'Mevcut Günlük Doz (mg/gün)'}</label>
              <input
                type="number"
                step="150"
                placeholder={isEn ? 'e.g. 900' : 'Örn. 900'}
                value={liCurrentDoseRaw}
                onChange={(e) => {
                  setLiCurrentDoseRaw(e.target.value);
                  resetLithiumConfirmations();
                }}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Measured Trough Level (mEq/L)' : 'Ölçülen Çukur Düzeyi (mEq/L)'}</label>
              <input
                type="number"
                step="0.05"
                placeholder={isEn ? 'e.g. 0.55' : 'Örn. 0.55'}
                value={liCurrentLevelRaw}
                onChange={(e) => {
                  setLiCurrentLevelRaw(e.target.value);
                  resetLithiumConfirmations();
                }}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Target Serum Level' : 'Hedef Serum Düzeyi'}</label>
              <select
                value={liTargetLevel}
                onChange={(e) => {
                  setLiTargetLevel(parseFloat(e.target.value));
                  resetLithiumConfirmations();
                }}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium rounded-xl"
              >
                <option value={0.8}>{isEn ? '0.80 mEq/L (Standard Upper Maintenance / Acute)' : '0.80 mEq/L (Standart İdame Üst / Akut)'}</option>
                <option value={1.0}>{isEn ? '1.00 mEq/L (Acute Mania — Close Monitoring)' : '1.00 mEq/L (Akut Mani — Yakın İzlemle)'}</option>
                <option value={0.65}>{isEn ? '0.65 mEq/L (Long-Term Maintenance)' : '0.65 mEq/L (Uzun Dönem İdame)'}</option>
                <option value={0.5}>{isEn ? '0.50 mEq/L (Geriatric / Sensitive Patient)' : '0.50 mEq/L (Geriatrik / Hassas Hasta)'}</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 4. METABOLIC SYNDROME & BMI */}
      {activeCalc === 'metabolic' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn ? 'CARDIOMETABOLIC MONITORING' : 'KARDİYOMETABOLİK İZLEM'}
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              {isEn ? 'Body Mass Index (BMI) & NCEP ATP III Metabolic Syndrome' : 'Vücut Kitle İndeksi (VKİ) & NCEP ATP III Metabolik Sendrom'}
            </h2>
          </div>

          {bmiError || bmiValue === null ? (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">{bmiError}</div>
          ) : (
            <div className={`p-5 border rounded-xl text-xs sm:text-[13px] leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              hasMetabolicSyndrome ? 'bg-[#fdf3f2] border-[#ebcbc7] text-[#8c2d29]' : 'bg-[#E9EEF3] border-[#D5DEE7] text-[#0F1C2E]'
            }`}>
              <div className="space-y-1">
                <span className="text-[11px] font-medium uppercase tracking-[0.09em] block opacity-85">
                  {isEn ? `METABOLIC ASSESSMENT (${metabolicCriteriaCount}/5 CRITERIA)` : `METABOLİK DEĞERLENDİRME (${metabolicCriteriaCount}/5 KRİTER)`}
                </span>
                <p>
                  {hasMetabolicSyndrome
                    ? isEn
                      ? '>=3 NCEP ATP III criteria are met. Patients receiving medications with high metabolic risk require regular fasting glucose/HbA1c, lipid profile, waist circumference checks, and clinician risk-benefit review.'
                      : 'NCEP ATP III ölçütlerinden >=3 tanesi karşılanmaktadır. Metabolik risk profili yüksek ilaç kullanan hastalarda düzenli açlık glukozu/HbA1c, lipid profili, bel çevresi ve hekimle risk-fayda değerlendirmesi gerekir.'
                    : isEn
                    ? '<3 criteria met based on current entries. Baseline and periodic metabolic screening should continue during antipsychotic therapy.'
                    : 'Mevcut girişe göre >=3 kriter karşılanmadı. Antipsikotik tedavisinde bazal ve periyodik metabolik tarama sürdürülmelidir.'}
                </p>
              </div>
              <div className="shrink-0 sm:border-l sm:border-[#D5DEE7] sm:pl-5">
                <span className="text-[11px] text-[#566A77] block">{isEn ? 'BMI' : 'VKİ'}</span>
                <span className="font-serif text-2xl font-semibold text-[#0F1C2E] tabular-nums">
                  {bmiValue} <span className="text-xs font-sans font-normal text-[#4E616E]">kg/m²</span>
                </span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-5 bg-[#F7F8F6] border border-[#D5DEE7] space-y-4 rounded-xl">
              <div className="font-semibold text-base text-[#0F1C2E] font-serif">{isEn ? '1. BMI Calculation' : '1. VKİ (BMI) Hesabı'}</div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Height (cm)' : 'Boy (cm)'}</label>
                  <input type="number" value={bmiHeightRaw} onChange={(e) => setBmiHeightRaw(e.target.value)} className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Weight (kg)' : 'Kilo (kg)'}</label>
                  <input type="number" value={bmiWeightRaw} onChange={(e) => setBmiWeightRaw(e.target.value)} className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
                </div>
              </div>
              <div className="p-3.5 bg-white border border-[#D5DEE7] flex items-center justify-between rounded-xl">
                <span className="text-xs text-[#4E616E] font-medium">{isEn ? 'Classification (WHO):' : 'Sınıflama (DSÖ Genel):'}</span>
                <span className="text-sm font-mono font-semibold text-[#0F1C2E]">
                  {bmiValue !== null
                    ? `${bmiValue} kg/m² (${
                        bmiValue >= 30
                          ? isEn ? 'Obese' : 'Obez'
                          : bmiValue >= 25
                          ? isEn ? 'Overweight' : 'Fazla Kilolu'
                          : bmiValue >= 18.5
                          ? 'Normal'
                          : isEn ? 'Underweight' : 'Zayıf'
                      })`
                    : '—'}
                </span>
              </div>
            </div>

            <div className="p-5 bg-[#F7F8F6] border border-[#D5DEE7] space-y-3 rounded-xl">
              <div className="font-semibold text-base text-[#0F1C2E] font-serif flex items-center justify-between">
                <span>{isEn ? '2. NCEP ATP III Criteria (>=3 = Syndrome)' : '2. NCEP ATP III Kriterleri (>=3 = Sendrom)'}</span>
                <span className="font-mono text-xs px-2.5 py-1 bg-white border border-[#D5DEE7] rounded-lg text-[#1B2A41]">{metabolicCriteriaCount} / 5</span>
              </div>
              {[
                {
                  label: isEn
                    ? 'Waist Circumference (>102 cm men, >88 cm women; ethnic cutoffs may vary)'
                    : 'Bel Çevresi (>102 cm erkek, >88 cm kadın; etnik farklılıklar olabilir)',
                  state: waistCirc,
                  set: setWaistCirc
                },
                { label: isEn ? 'Triglycerides >= 150 mg/dL (or on therapy)' : 'Trigliserid >= 150 mg/dL (veya tedavi)', state: tgHigh, set: setTgHigh },
                { label: isEn ? 'HDL < 40 mg/dL men / < 50 mg/dL women (or on therapy)' : 'HDL < 40 mg/dL erkek / < 50 mg/dL kadın (veya tedavi)', state: hdlLow, set: setHdlLow },
                { label: isEn ? 'Blood Pressure >= 130/85 mmHg (or antihypertensive)' : 'Kan Basıncı >= 130/85 mmHg (veya antihipertansif)', state: bpHigh, set: setBpHigh },
                { label: isEn ? 'Fasting Glucose >= 100 mg/dL (or antidiabetic)' : 'Açlık Kan Şekeri >= 100 mg/dL (veya antidiyabetik)', state: fpgHigh, set: setFpgHigh }
              ].map((crit, idx) => (
                <label key={idx} className="flex items-center gap-3 min-h-[34px] text-xs text-[#3B4E5C] cursor-pointer select-none">
                  <input type="checkbox" checked={crit.state} onChange={(e) => crit.set(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
                  <span>{crit.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 5. BENZODIAZEPINE TAPER (ASAM 2025) */}
      {activeCalc === 'benzo_taper' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn ? 'ASAM 2025 CLINICAL GUIDELINE & ASHTON APPROACH' : 'ASAM 2025 KLİNİK KILAVUZU & ASHTON YAKLAŞIMI'}
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              {isEn ? 'Benzodiazepine Taper Planner' : 'Benzodiazepin Kademeli Azaltım Planlayıcısı'}
            </h2>
            <p className="text-sm text-[#4E616E]">
              {isEn
                ? 'Per ASAM (2025), initial taper rates are typically 5–10% every 2–4 weeks and generally should not exceed 25% every 2 weeks. Direct tapering of the current agent or cross-over to a long-acting equivalent is individualized by the clinician.'
                : "ASAM (2025) kılavuzuna göre başlangıç azaltım hızı genellikle her 2–4 haftada %5–10 olup pratikte genellikle her 2 haftada %25'i aşmamalıdır. Mevcut ajanın doğrudan azaltımı veya uygun olgularda uzun etkili eşdeğere geçiş hekim tarafından bireyselleştirilir."}
            </p>
          </div>

          {benzoError || diazepamEquiv === null ? (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">{benzoError}</div>
          ) : (
            <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-6">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                  {isEn ? 'APPROXIMATE DIAZEPAM EQUIVALENT (GUIDANCE ESTIMATE)' : 'YAKLAŞIK DİAZEPAM EŞDEĞERİ (REHBER TAHMİNİ)'}
                </div>
                <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                  ≈ {diazepamEquiv} <span className="text-base font-sans font-normal text-[#4E616E]">{isEn ? 'mg/day Diazepam' : 'mg/gün Diazepam'}</span>
                </div>
                <p className="text-[11px] text-[#4E616E] mt-1">{benzoEquivFactors[benzoDrug].rangeNote}</p>
              </div>
              <div className="sm:border-l sm:border-[#D5DEE7] sm:pl-6">
                <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                  {isEn
                    ? `ESTIMATED FLEXIBLE TAPER DURATION (${taperPacePct}% every 2–4 wks)`
                    : `TAHMİNİ ESNEK AZALTIM SÜRESİ (2–4 Haftada %${taperPacePct})`}
                </div>
                <div className="text-3xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                  ≈ {minWeeks} – {maxWeeks} {isEn ? 'Weeks' : 'Hafta'}
                </div>
                <p className="text-[11px] text-[#4E616E] mt-1">
                  {isEn
                    ? 'Step count can be extended or paused according to withdrawal tolerance.'
                    : 'Adım sayısı yoksunluk toleransına göre uzatılabilir veya duraklatılabilir.'}
                </p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Current Benzodiazepine' : 'Mevcut Benzodiazepin'}</label>
              <select value={benzoDrug} onChange={(e) => setBenzoDrug(e.target.value as any)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium rounded-xl">
                <option value="alprazolam">{isEn ? 'Alprazolam (0.5 mg ≈ 10 mg diazepam)' : 'Alprazolam (0.5 mg ≈ 10 mg diazepam)'}</option>
                <option value="clonazepam">{isEn ? 'Clonazepam (0.5 mg ≈ 10 mg diazepam)' : 'Klonazepam (0.5 mg ≈ 10 mg diazepam)'}</option>
                <option value="lorazepam">{isEn ? 'Lorazepam (1 mg ≈ 10 mg diazepam)' : 'Lorazepam (1 mg ≈ 10 mg diazepam)'}</option>
                <option value="diazepam">{isEn ? 'Diazepam (Reference)' : 'Diazepam (Referans)'}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Daily Dose (mg)' : 'Günlük Doz (mg)'}</label>
              <input type="number" step="0.25" value={benzoDoseRaw} onChange={(e) => setBenzoDoseRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Reduction Pace per Step (ASAM 2025)' : 'Adım Başına Azaltım Hızı (ASAM 2025)'}</label>
              <select value={taperPacePct} onChange={(e) => setTaperPacePct(Number(e.target.value) as any)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium rounded-xl">
                <option value={5}>{isEn ? 'Very Slow (5% reduction every 2–4 weeks)' : 'Çok Yavaş (2–4 haftada %5 azaltım)'}</option>
                <option value={10}>{isEn ? 'Standard Recommended (10% every 2–4 weeks)' : 'Standart Önerilen (2–4 haftada %10 azaltım)'}</option>
                <option value={20}>{isEn ? 'Upper Pace (20% every 2 wks; ASAM cap <=25%/2 wks)' : 'Üst Sınır (2 haftada %20; ASAM genel üst sınır <=%25/2 hf)'}</option>
              </select>
            </div>
          </div>

          <p className="text-xs text-[#4E616E] leading-relaxed border-t border-[#D5DEE7] pt-4">
            <span className="font-semibold text-[#0F1C2E]">{isEn ? 'Clinical Note:' : 'Klinik Not:'}</span>{' '}
            {isEn
              ? 'Equivalency tables vary substantially across individuals; even when switching at nominally equivalent doses, clinician monitoring for oversedation or withdrawal is required. Abrupt cessation in long-term high-dose use risks seizures and delirium.'
              : 'Eşdeğerlik tabloları hastadan hastaya ciddi farklılık gösterir; doğrudan başka bir benzodiazepine tam eşdeğer geçişte dahi aşırı sedasyon veya yoksunluk açısından hekim izlemi şarttır. Uzun süreli yüksek doz kullanımda ani kesim nöbet ve deliryum riski taşır.'}
          </p>
        </div>
      )}

      {/* 6. ALCOHOL INTAKE */}
      {activeCalc === 'alcohol' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn ? 'ALCOHOL INTAKE & WITHDRAWAL AWARENESS' : 'ALKOL TÜKETİMİ & YOKSUNLUK FARKINDALIĞI'}
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              {isEn ? 'Pure Alcohol (Grams) & Standard Drink Calculator' : 'Saf Alkol (Gram) & Standart İçecek Hesaplayıcı'}
            </h2>
            <p className="text-sm text-[#4E616E]">
              {isEn
                ? 'WHO standard drink equals ~10 g of pure alcohol (definitions vary by country, e.g., US NIAAA defines 14 g).'
                : 'DSÖ standart içki tanımı yaklaşık 10 g saf alkoldür (ülkelere göre standart içki gramı farklılık gösterebilir, örn. ABD NIAAA 14 g).'}
            </p>
          </div>

          {alcoholError || totalGramsAlcohol === null ? (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">{alcoholError}</div>
          ) : (
            <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                  {isEn ? 'ESTIMATED PURE ALCOHOL' : 'TAHMİNİ SAF ALKOL'}
                </div>
                <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                  {totalGramsAlcohol} g{' '}
                  <span className="text-base font-sans font-normal text-[#4E616E]">
                    (≈ {standardDrinksWho} {isEn ? 'WHO Units' : 'DSÖ Birimi'})
                  </span>
                </div>
              </div>
              <div className={`px-4 py-2 border text-xs font-medium rounded-lg ${
                totalGramsAlcohol >= 80 ? 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc7]' : totalGramsAlcohol >= 40 ? 'bg-[#f8efe0] text-[#7a4b12] border-[#e7d3ae]' : 'bg-white text-[#0F1C2E] border-[#D5DEE7]'
              }`}>
                {totalGramsAlcohol >= 80
                  ? isEn ? 'Heavy Intake — High Withdrawal & Medical Risk' : 'Ağır Tüketim — Yoksunluk ve Tıbbi Risk Yüksek'
                  : totalGramsAlcohol >= 40
                  ? isEn ? 'At-Risk Intake Level' : 'Riskli Tüketim Düzeyi'
                  : isEn ? 'Low Amount' : 'Düşük Miktar'}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Beer (500 mL - 5% ABV)' : 'Bira (50 cl - %5 ABV)'}</label>
              <input type="number" min="0" value={beerCountRaw} onChange={(e) => setBeerCountRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Wine (150 mL - 12% ABV)' : 'Şarap (150 ml - %12 ABV)'}</label>
              <input type="number" min="0" value={wineCountRaw} onChange={(e) => setWineCountRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Spirits (40 mL - 40–45% ABV)' : 'Yüksek Alkollü (40 ml - %40–45)'}</label>
              <input type="number" min="0" value={spiritsCountRaw} onChange={(e) => setSpiritsCountRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
          </div>

          {totalGramsAlcohol !== null && totalGramsAlcohol >= 60 && (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc7] text-[#8c2d29] text-xs sm:text-[13px] rounded-xl space-y-1">
              <strong className="font-semibold">{isEn ? 'Wernicke & Hypoglycemia Safety Rule:' : 'Wernicke & Hipoglisemi Güvenlik Kuralı:'}</strong>
              <p>
                {isEn
                  ? 'In chronic heavy alcohol use, parenteral thiamine should be given promptly or concurrently to prevent Wernicke encephalopathy; however, when acute life-threatening hypoglycemia is detected, glucose administration must NEVER be delayed while waiting for thiamine.'
                  : 'Kronik ağır alkol kullanımında Wernicke ensefalopatisini önlemek için parenteral tiamin desteği gecikmeden veya eşzamanlı olarak verilmelidir; ancak acil hipoglisemi saptandığında hayatı tehdit eden hipoglisemiyi düzeltmek için glukoz uygulaması tiamin beklentisiyle ASLA geciktirilmemelidir.'}
              </p>
            </div>
          )}
        </div>
      )}

      {/* 7. RESPONSE vs REMISSION */}
      {activeCalc === 'response' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn ? 'TREATMENT MONITORING & PSYCHOMETRICS' : 'TEDAVİ İZLEMİ & PSİKOMETRİ'}
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              {isEn ? 'Clinical Response (>=50% Reduction) vs Remission Threshold' : 'Klinik Yanıt (>=%50 Azalma) vs Remisyon Eşiği Karşılaştırması'}
            </h2>
            <p className="text-sm text-[#4E616E]">
              {isEn
                ? 'Clinical response (>=50% drop from baseline) and remission (score below diagnostic threshold) are distinct concepts. Even with a 50% decrease, full remission is not reached if the current score remains elevated.'
                : 'Klinik yanıt (bazal puanda >=%50 azalma) ile remisyon (tanısal eşik altı iyilik hali) farklı kavramlardır. Hastada %50 düşüş olsa bile güncel puan yüksek kalıyorsa tam remisyona ulaşılmamış olabilir.'}
            </p>
          </div>

          {!currentScaleCfg.activeInApp && (
            <div className="p-3.5 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl text-xs text-[#724e10]">
              <strong>{isEn ? 'Note:' : 'Not:'}</strong>{' '}
              {isEn
                ? `The ${currentScaleCfg.label.split('[')[0]} scale is disabled in the Scales module due to copyright/partial item restrictions; this field is intended solely to compare externally administered full-form scores.`
                : `${currentScaleCfg.label.split('[')[0]} ölçeği bu uygulamanın Ölçekler sekmesinde eksik madde/telif nedeniyle kapalıdır; bu alan yalnızca dışarıda tam resmi formla uygulanmış puanları karşılaştırmak içindir.`}
            </div>
          )}

          {responseError || percentChange === null ? (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">{responseError}</div>
          ) : (
            <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                  {isEn ? 'SYMPTOM CHANGE RATE' : 'SEMPTOM DEĞİŞİM ORANI'}
                </div>
                <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                  {percentChange >= 0
                    ? isEn ? `${percentChange}% Reduction` : `%${percentChange} Azalma`
                    : isEn ? `${Math.abs(percentChange)}% Increase` : `%${Math.abs(percentChange)} Artış`}
                </div>
              </div>
              <div className="flex flex-col sm:items-end gap-2">
                <div className="px-3.5 py-1.5 text-xs font-medium rounded-lg border bg-white text-[#1B2A41] border-[#D5DEE7]">
                  {isResponse
                    ? isEn ? 'Clinical Response Met (>= 50% Reduction)' : 'Klinik Yanıt Eşiği Sağlandı (>= %50 Azalma)'
                    : isEn ? 'Clinical Response (< 50% Reduction)' : 'Klinik Yanıt (< %50 Azalma)'}
                </div>
                <div className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border ${
                  isRemission ? 'bg-[#1B2A41] text-white border-[#1B2A41]' : 'bg-white text-[#4E616E] border-[#D5DEE7]'
                }`}>
                  {isRemission
                    ? isEn
                      ? `Remission Threshold (<= ${currentScaleCfg.remission}) Met`
                      : `Remisyon Eşiği (<= ${currentScaleCfg.remission}) Sağlandı`
                    : isEn
                    ? `Not Below Remission Threshold (<= ${currentScaleCfg.remission})`
                    : `Remisyon Eşiği (<= ${currentScaleCfg.remission}) Altında Değil`}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">{isEn ? 'Scale' : 'Ölçek'}</label>
              <select value={selectedScale} onChange={(e) => setSelectedScale(e.target.value as any)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium rounded-xl">
                <option value="phq9">{isEn ? 'PHQ-9 (Remission <= 4)' : 'PHQ-9 (Remisyon <= 4)'}</option>
                <option value="gad7">{isEn ? 'GAD-7 (Remission <= 4)' : 'GAD-7 (Remisyon <= 4)'}</option>
                <option value="madrs">{isEn ? 'MADRS External Full Form (Remission <= 10)' : 'MADRS Harici Tam Form (Remisyon <= 10)'}</option>
                <option value="hamd">{isEn ? 'HAM-D-17 External Full Form (Remission <= 7)' : 'HAM-D-17 Harici Tam Form (Remisyon <= 7)'}</option>
                <option value="ybocs">{isEn ? 'Y-BOCS External Full Form (Remission <= 12)' : 'Y-BOCS Harici Tam Form (Remisyon <= 12)'}</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">
                {isEn ? `Baseline Score (1–${currentScaleCfg.max})` : `Bazal Puan (1–${currentScaleCfg.max})`}
              </label>
              <input type="number" value={preScoreRaw} onChange={(e) => setPreScoreRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">
                {isEn ? `Current Score (0–${currentScaleCfg.max})` : `Güncel Puan (0–${currentScaleCfg.max})`}
              </label>
              <input type="number" value={postScoreRaw} onChange={(e) => setPostScoreRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
