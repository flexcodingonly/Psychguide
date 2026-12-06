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

interface ClinicalCalculatorsProps {
  requestedCalc?: string;
}

const parsePositiveOrNumber = (raw: string): number | null => {
  if (raw.trim() === '') return null;
  const num = Number(raw);
  return Number.isFinite(num) ? num : null;
};

export const ClinicalCalculators: React.FC<ClinicalCalculatorsProps> = ({ requestedCalc }) => {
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

  const qtError =
    effectiveQt === null || effectiveQt < 150 || effectiveQt > 900
      ? 'QT süresi 150–900 ms aralığında geçerli bir değer olmalıdır.'
      : effectiveHr === null || effectiveHr < 20 || effectiveHr > 250
      ? 'Kalp hızı 20–250 atım/dk (geçerli RR aralığı) içinde olmalıdır.'
      : null;

  const rrSeconds = !qtError && effectiveHr ? 60 / effectiveHr : 0;
  const qtcFridericia = !qtError && effectiveQt ? Math.round(effectiveQt / Math.cbrt(rrSeconds)) : null;
  const qtcBazett = !qtError && effectiveQt ? Math.round(effectiveQt / Math.sqrt(rrSeconds)) : null;
  const qtcFramingham = !qtError && effectiveQt ? Math.round(effectiveQt + 154 * (1 - rrSeconds)) : null;
  const qtcHodges = !qtError && effectiveQt && effectiveHr ? Math.round(effectiveQt + 1.75 * (effectiveHr - 60)) : null;

  const upperLimitNormal = gender === 'male' ? 430 : 450;
  const borderlineLimit = gender === 'male' ? 450 : 470;

  let qtcSeverity: 'normal' | 'borderline' | 'prolonged' | 'danger' | 'invalid' = 'invalid';
  if (qtcFridericia !== null) {
    if (qtcFridericia > 500) qtcSeverity = 'danger';
    else if (qtcFridericia > borderlineLimit) qtcSeverity = 'prolonged';
    else if (qtcFridericia > upperLimitNormal) qtcSeverity = 'borderline';
    else qtcSeverity = 'normal';
  }

  const baselineQtcNum = parsePositiveOrNumber(baselineQtcRaw);
  const baselineValid = baselineQtcNum === null || (baselineQtcNum >= 200 && baselineQtcNum <= 700);
  const deltaQtc =
    qtcFridericia !== null && baselineQtcNum !== null && baselineValid
      ? qtcFridericia - baselineQtcNum
      : null;
  const isDeltaDanger = deltaQtc !== null && deltaQtc >= 60;

  // ==========================================
  // 2. COCKCROFT-GAULT CrCl STATE
  // ==========================================
  const [cgAgeRaw, setCgAgeRaw] = useState<string>('62');
  const [cgWeightRaw, setCgWeightRaw] = useState<string>('68');
  const [cgCreatinineRaw, setCgCreatinineRaw] = useState<string>('1.1');
  const [cgGender, setCgGender] = useState<'male' | 'female'>('male');

  const cgAge = parsePositiveOrNumber(cgAgeRaw);
  const cgWeight = parsePositiveOrNumber(cgWeightRaw);
  const cgCreatinine = parsePositiveOrNumber(cgCreatinineRaw);

  const crclError =
    cgAge === null || cgAge < 18 || cgAge > 120
      ? 'Yaş 18–120 aralığında girilmelidir (pediatrik Schwartz denklemi ayrıdır).'
      : cgWeight === null || cgWeight < 25 || cgWeight > 280
      ? 'Ağırlık 25–280 kg arasında olmalıdır.'
      : cgCreatinine === null || cgCreatinine < 0.2 || cgCreatinine > 15
      ? 'Serum kreatinin 0.2–15 mg/dL aralığında olmalıdır.'
      : null;

  const crcl =
    !crclError && cgAge !== null && cgWeight !== null && cgCreatinine !== null
      ? Math.round((((140 - cgAge) * cgWeight) / (72 * cgCreatinine)) * (cgGender === 'female' ? 0.85 : 1))
      : null;

  // ==========================================
  // 3. LITHIUM DOSE PREDICTOR (WITH CLINICAL GUARDRAILS)
  // ==========================================
  const [liCurrentDoseRaw, setLiCurrentDoseRaw] = useState<string>('900');
  const [liCurrentLevelRaw, setLiCurrentLevelRaw] = useState<string>('0.55');
  const [liTargetLevel, setLiTargetLevel] = useState<number>(0.8);
  const [liSteadyStateConfirmed, setLiSteadyStateConfirmed] = useState<boolean>(true);
  const [liTroughRenalConfirmed, setLiTroughRenalConfirmed] = useState<boolean>(true);

  const liCurrentDose = parsePositiveOrNumber(liCurrentDoseRaw);
  const liCurrentLevel = parsePositiveOrNumber(liCurrentLevelRaw);

  const liInputError =
    liCurrentDose === null || liCurrentDose < 150 || liCurrentDose > 3000
      ? 'Mevcut günlük lityum dozu 150–3000 mg/gün aralığında olmalıdır.'
      : liCurrentLevel === null || liCurrentLevel < 0.05 || liCurrentLevel > 5.0
      ? 'Ölçülen serum lityum düzeyi 0.05–5.0 mEq/L aralığında olmalıdır.'
      : null;

  const liToxicityGuard = liCurrentLevel !== null && liCurrentLevel >= 1.2;
  const liGuardrailBlocked =
    !!liInputError || liToxicityGuard || !liSteadyStateConfirmed || !liTroughRenalConfirmed;

  const liRawPredicted =
    !liGuardrailBlocked && liCurrentDose && liCurrentLevel
      ? liCurrentDose * (liTargetLevel / liCurrentLevel)
      : null;
  const liPredictedRounded =
    liRawPredicted !== null ? Math.round(liRawPredicted / 150) * 150 : null;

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
      ? 'Boy 90–250 cm aralığında olmalıdır.'
      : bmiWeight === null || bmiWeight < 20 || bmiWeight > 300
      ? 'Kilo 20–300 kg aralığında olmalıdır.'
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
    alprazolam: { factor: 20, rangeNote: '0.5 mg alprazolam ≈ 10 mg diazepam (kaynaklara göre 5–10 mg aralığı bildirilir)' },
    clonazepam: { factor: 20, rangeNote: '0.5 mg klonazepam ≈ 10 mg diazepam (geniş bireysel değişkenlik)' },
    lorazepam: { factor: 10, rangeNote: '1 mg lorazepam ≈ 10 mg diazepam (bazı tablolarda 5–10 mg)' },
    diazepam: { factor: 1, rangeNote: 'Referans bileşik: 10 mg diazepam' }
  };

  const benzoDose = parsePositiveOrNumber(benzoDoseRaw);
  const benzoError =
    benzoDose === null || benzoDose <= 0 || benzoDose > 60
      ? 'Günlük doz 0\'dan büyük geçerli bir miligram değeri olmalıdır.'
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
      ? 'İçecek adetleri 0 veya pozitif tam sayı/değer olmalıdır.'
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
    phq9: { label: 'PHQ-9 Depresyon (Remisyon <= 4)', max: 27, remission: 4, activeInApp: true },
    gad7: { label: 'GAD-7 Anksiyete (Remisyon <= 4)', max: 21, remission: 4, activeInApp: true },
    madrs: { label: 'MADRS [Harici tam form skoru — Remisyon <= 10]', max: 60, remission: 10, activeInApp: false },
    hamd: { label: 'HAM-D-17 [Harici tam form skoru — Remisyon <= 7]', max: 52, remission: 7, activeInApp: false },
    ybocs: { label: 'Y-BOCS [Harici tam form skoru — Remisyon <= 12]', max: 40, remission: 12, activeInApp: false }
  };

  const currentScaleCfg = scaleConfigs[selectedScale];
  const preScore = parsePositiveOrNumber(preScoreRaw);
  const postScore = parsePositiveOrNumber(postScoreRaw);

  const responseError =
    preScore === null || preScore <= 0 || preScore > currentScaleCfg.max
      ? `Tedavi öncesi puan 1–${currentScaleCfg.max} aralığında olmalıdır.`
      : postScore === null || postScore < 0 || postScore > currentScaleCfg.max
      ? `Güncel puan 0–${currentScaleCfg.max} aralığında olmalıdır.`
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
          <strong className="text-[#0F1C2E]">Klinik Hesaplayıcılar Uyarısı:</strong> Hesaplamalar yalnızca girilen verilere dayalı eğitimsel/karar destek çıktıları üretir; örneklem zamanlaması, laboratuvar doğrulaması, böbrek/karaciğer fonksiyonları ve eşlik eden ilaçlarla birlikte mutlaka hekim tarafından yorumlanmalıdır. Eksik veya aralık dışı veri girildiğinde hesaplama durdurulur.
        </p>
      </div>

      {/* Calculator Sub-navigation Tabs */}
      <div className="bg-white border border-[#D5DEE7] rounded-2xl p-1.5 flex items-center gap-1 overflow-x-auto scrollbar-none">
        {[
          { id: 'qtc', label: '1. QTc (EKG)', icon: <Heart className="w-3.5 h-3.5" /> },
          { id: 'crcl', label: '2. CrCl (Böbrek)', icon: <Droplets className="w-3.5 h-3.5" /> },
          { id: 'lithium', label: '3. Lityum Dozu', icon: <Activity className="w-3.5 h-3.5" /> },
          { id: 'metabolic', label: '4. VKI & Metabolik', icon: <Scale className="w-3.5 h-3.5" /> },
          { id: 'benzo_taper', label: '5. Benzo (ASAM/Ashton)', icon: <Clock className="w-3.5 h-3.5" /> },
          { id: 'alcohol', label: '6. Alkol & Tiamin', icon: <Wine className="w-3.5 h-3.5" /> },
          { id: 'response', label: '7. Yanıt vs Remisyon', icon: <TrendingDown className="w-3.5 h-3.5" /> }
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
                KARDİYAK GÜVENLİLİK &amp; RİSK DEĞERLENDİRMESİ
              </span>
              <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
                QTc Hesaplayıcı
              </h2>
              <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed">
                Mutlak QTc (Fridericia öncelikli, Bazett, Framingham ve Hodges karşılaştırmalı) ve varsa ilaç öncesi bazal QTc&apos;den değişim (ΔQTc) ayrı ayrı değerlendirilir.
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
                EKG Kare Sayısından
              </button>
              <button
                type="button"
                onClick={() => setQtInputMode('ms')}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
                  qtInputMode === 'ms' ? 'bg-[#1B2A41] text-white font-semibold' : 'text-[#4E616E] hover:text-[#0F1C2E]'
                }`}
              >
                Milisaniye (ms)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-7 space-y-6">
                {qtError || !baselineValid ? (
                  <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc8] rounded-2xl flex items-start gap-3 text-xs text-[#8c2d29]">
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold">Geçersiz veya Eksik EKG Verisi</p>
                      <p className="mt-0.5">{qtError || 'Bazal QTc 200–700 ms aralığında olmalıdır.'}</p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                    <div className="space-y-1">
                      <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
                        SONUÇ · FRİDERİCİA (QTcF)
                      </span>
                      <div className="font-serif font-semibold text-4xl sm:text-[42px] leading-none text-[#0F1C2E] tabular-nums pt-0.5">
                        {qtcFridericia} <span className="text-lg font-sans font-normal text-[#4E616E]">ms</span>
                      </div>
                      <div className="text-xs text-[#4E616E] tabular-nums pt-1">
                        Ham QT: {effectiveQt} ms · Kalp Hızı: {effectiveHr} atım/dk (RR {rrSeconds.toFixed(2)} sn)
                      </div>
                      {deltaQtc !== null && (
                        <div className={`text-xs font-mono font-bold pt-1 ${isDeltaDanger ? 'text-[#8c2d29]' : 'text-[#1B2A41]'}`}>
                          Bazalden Değişim (ΔQTc): {deltaQtc >= 0 ? `+${deltaQtc}` : deltaQtc} ms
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
                            <><AlertTriangle className="w-3.5 h-3.5" /><span>QTc &gt;500 ms ve ΔQTc &gt;=60 ms</span></>
                          ) : qtcSeverity === 'danger' ? (
                            <><AlertTriangle className="w-3.5 h-3.5" /><span>Mutlak QTc &gt;500 ms</span></>
                          ) : isDeltaDanger ? (
                            <><AlertTriangle className="w-3.5 h-3.5" /><span>Bazalden Artış ΔQTc &gt;=60 ms</span></>
                          ) : qtcSeverity === 'prolonged' ? (
                            <><AlertTriangle className="w-3.5 h-3.5" /><span>Uzamış Mutlak QTc Aralığı</span></>
                          ) : qtcSeverity === 'borderline' ? (
                            <><Info className="w-3.5 h-3.5" /><span>Sınırda Mutlak QTc</span></>
                          ) : (
                            <><CheckCircle2 className="w-3.5 h-3.5" /><span>Normal Mutlak QTc</span></>
                          )}
                        </span>

                        <button
                          type="button"
                          onClick={() => {
                            const text =
                              `=== EKG QTc HESAPLAMA RAPORU ===\n` +
                              `Cinsiyet: ${gender === 'male' ? 'Erkek' : 'Kadın'}\n` +
                              `Ham QT: ${effectiveQt} ms | Kalp Hızı: ${effectiveHr} bpm (RR: ${rrSeconds.toFixed(2)} sn)\n` +
                              `Fridericia (QTcF): ${qtcFridericia} ms\n` +
                              `Bazett (QTcB): ${qtcBazett} ms\n` +
                              `Framingham (QTcLc): ${qtcFramingham} ms\n` +
                              `Hodges (QTcH): ${qtcHodges} ms\n` +
                              (deltaQtc !== null ? `Bazalden Değişim (ΔQTc): ${deltaQtc >= 0 ? '+' : ''}${deltaQtc} ms\n` : '') +
                              `Uyarı: Otomatik klinik tanı/reçete değildir; hekim doğrulaması gereklidir.`;
                            handleCopy(text, 'qtc');
                          }}
                          className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-medium rounded-lg transition-colors cursor-pointer shrink-0"
                        >
                          {copiedId === 'qtc' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copiedId === 'qtc' ? 'Kopyalandı' : 'Raporu Kopyala'}</span>
                        </button>
                      </div>

                      <p className="text-xs text-[#3B4E5C] leading-relaxed">
                        {qtcSeverity === 'danger' || isDeltaDanger
                          ? 'Mutlak QTc >500 ms veya bazalden >=60 ms artış Torsades de Pointes riskiyle ilişkilidir. Hekim tarafından acil risk-fayda değerlendirmesi, K+/Mg2+ düzeyi kontrolü, eşlik eden QTc uzatıcı ilaçların gözden geçirilmesi ve kardiyoloji değerlendirmesi planlanmalıdır.'
                          : qtcSeverity === 'prolonged'
                          ? `${gender === 'male' ? 'Erkek eşiği (>450 ms)' : 'Kadın eşiği (>470 ms)'} aşılmıştır. Doz artışı öncesi risk faktörleri, elektrolitler ve eşlik eden ilaçlar hekim tarafından değerlendirilmelidir.`
                          : qtcSeverity === 'borderline'
                          ? `${gender === 'male' ? '430–450 ms' : '450–470 ms'} arası sınırda değer; bazal EKG ve klinik bağlamla birlikte yorumlanmalıdır.`
                          : `${gender === 'male' ? '<=430 ms' : '<=450 ms'} normal aralıkta (QRS genişlemesi varsa JTc / kardiyoloji değerlendirmesi ayrıca dikkate alınmalıdır).`}
                      </p>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="border-b border-[#D5DEE7] pb-3">
                    <h3 className="font-serif font-semibold text-lg text-[#0F1C2E]">QTc Parametre Girişi</h3>
                    <p className="text-xs text-[#4E616E] mt-0.5">
                      QRS &gt;=120 ms (dal bloğu/pacing) varlığında standart QTc formülleri repolarizasyonu olduğundan yüksek gösterebilir.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Hasta Cinsiyeti</label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value as any)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl"
                      >
                        <option value="male">Erkek (Eşik: &gt;430 / 450 ms)</option>
                        <option value="female">Kadın (Eşik: &gt;450 / 470 ms)</option>
                      </select>
                    </div>

                    {qtInputMode === 'squares' ? (
                      <div>
                        <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">EKG Kağıt Hızı</label>
                        <select
                          value={paperSpeed}
                          onChange={(e) => setPaperSpeed(Number(e.target.value) as any)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl"
                        >
                          <option value={25}>Standart: 25 mm/s (1 kk = 40 ms)</option>
                          <option value={50}>Hızlı: 50 mm/s (1 kk = 20 ms)</option>
                        </select>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">İlaç Öncesi Bazal QTc (Opsiyonel)</label>
                        <input
                          type="number"
                          placeholder="örn: 410"
                          value={baselineQtcRaw}
                          onChange={(e) => setBaselineQtcRaw(e.target.value)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl tabular-nums"
                        />
                      </div>
                    )}

                    {qtInputMode === 'squares' ? (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-medium text-[#0F1C2E]">QT Aralığı (Küçük Kare)</label>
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
                        <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">QT Aralığı (ms)</label>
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
                          <label className="text-xs font-medium text-[#0F1C2E]">R-R Aralığı / Kalp Hızı</label>
                          <span className="text-xs font-mono font-semibold text-[#1B2A41] tabular-nums">
                            ={effectiveHr ?? '—'} atım/dk
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <select
                            value={rrInputType}
                            onChange={(e) => setRrInputType(e.target.value as any)}
                            className="w-2/5 min-h-[44px] px-2.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-xs font-medium text-[#0F1C2E] rounded-xl"
                          >
                            <option value="large_squares">Büyük Kare</option>
                            <option value="small_squares">Küçük Kare</option>
                            <option value="hr">Nabız (atım/dk)</option>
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
                        <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Kalp Hızı (atım/dk)</label>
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
                    <div className="flex flex-wrap items-center gap-3 bg-[#F7F8F6] p-3.5 border border-[#D5DEE7] rounded-xl text-xs">
                      <span className="text-[#3B4E5C] font-medium">İlaç Öncesi Bazal QTc (Varsa):</span>
                      <input
                        type="number"
                        placeholder="örn: 410 ms"
                        value={baselineQtcRaw}
                        onChange={(e) => setBaselineQtcRaw(e.target.value)}
                        className="w-28 min-h-[38px] px-3 py-1.5 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg tabular-nums"
                      />
                      {deltaQtc !== null && (
                        <span
                          className={`font-mono font-medium text-xs px-2.5 py-1 rounded-lg border tabular-nums ${
                            deltaQtc >= 60
                              ? 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc7]'
                              : deltaQtc >= 30
                              ? 'bg-[#f8efe0] text-[#7a4b12] border-[#e7d3ae]'
                              : 'bg-[#E9EEF3] text-[#1B2A41] border-[#D5DEE7]'
                          }`}
                        >
                          ΔQTc: {deltaQtc >= 0 ? `+${deltaQtc}` : deltaQtc} ms {deltaQtc >= 60 ? '(Kritik Artış >=60 ms)' : ''}
                        </span>
                      )}
                    </div>
                  )}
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
                <h4 className="font-serif font-semibold text-lg text-[#0F1C2E] border-b border-[#D5DEE7] pb-2">
                  Formül Seçimi &amp; Klinik Yaklaşım
                </h4>
                <ul className="space-y-2 text-xs sm:text-[13px] text-[#3B4E5C] leading-relaxed">
                  <li><strong className="font-medium text-[#0F1C2E]">Fridericia (QTcF):</strong> Taşikardi ve bradikardide Bazett&apos;e göre daha az sapma gösterir.</li>
                  <li><strong className="font-medium text-[#0F1C2E]">Mutlak &gt;500 ms veya ΔQTc &gt;=60 ms:</strong> İki ayrı yüksek risk eşiğidir; biri sağlandığında risk artar.</li>
                  <li><strong className="font-medium text-[#0F1C2E]">Sınırlılık:</strong> Manuel QT ölçümü (U dalgasını dahil etmeden teğet yöntemi) otomatik EKG okumasına tercih edilmelidir.</li>
                </ul>
              </div>
              <div className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-2 text-xs text-[#4E616E]">
                <h4 className="font-serif font-semibold text-base text-[#0F1C2E]">Kaynaklar</h4>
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
              RENAL FONKSİYON &amp; DOZ AYARLAMA
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              Kreatinin Klerensi (Cockcroft-Gault) &amp; Renal Doz Referansı
            </h2>
            <p className="text-sm text-[#4E616E]">
              Cockcroft-Gault (mL/dk) ilaç doz ayarlama çalışmalarında standart alınmıştır; laboratuvar eGFR (CKD-EPI, mL/dk/1.73 m²) ile eşdeğer değildir. Obez hastalarda gerçek vücut ağırlığı klerensi olduğundan yüksek gösterebilir (ideal/düzeltilmiş vücut ağırlığı hekimce dikkate alınır).
            </p>
          </div>

          {crclError || crcl === null ? (
            <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">
              <strong>Geçersiz Girdi:</strong> {crclError}
            </div>
          ) : (
            <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                  HESAPLANAN COCKCROFT-GAULT CrCl
                </div>
                <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                  {crcl} <span className="text-lg font-sans font-normal text-[#4E616E]">mL/dk</span>
                </div>
              </div>
              <div
                className={`px-4 py-2 border text-xs font-medium rounded-lg ${
                  crcl >= 60
                    ? 'bg-white text-[#1B2A41] border-[#D5DEE7]'
                    : crcl >= 30
                    ? 'bg-[#f8efe0] text-[#7a4b12] border-[#e7d3ae]'
                    : 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc7]'
                }`}
              >
                {crcl >= 90
                  ? 'CrCl >= 90 mL/dk (Normal aralık)'
                  : crcl >= 60
                  ? 'CrCl 60–89 mL/dk (Hafif azalma)'
                  : crcl >= 30
                  ? 'CrCl 30–59 mL/dk (Orta azalma — KÜB doz kontrolü)'
                  : 'CrCl < 30 mL/dk (Ağır azalma — Renal kontrendikasyon/kısıt kontrolü)'}
              </div>
            </div>
          )}

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Yaş (18–120)</label>
              <input type="number" value={cgAgeRaw} onChange={(e) => setCgAgeRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Ağırlık (kg)</label>
              <input type="number" value={cgWeightRaw} onChange={(e) => setCgWeightRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Kreatinin (mg/dL)</label>
              <input type="number" step="0.1" value={cgCreatinineRaw} onChange={(e) => setCgCreatinineRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Cinsiyet</label>
              <select value={cgGender} onChange={(e) => setCgGender(e.target.value as any)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium rounded-xl">
                <option value="male">Erkek</option>
                <option value="female">Kadın (× 0.85)</option>
              </select>
            </div>
          </div>

          {crcl !== null && (
            <div className="overflow-x-auto bg-white border border-[#D5DEE7] rounded-xl">
              <table className="min-w-full text-xs sm:text-[13px] text-left divide-y divide-[#D5DEE7]">
                <thead className="bg-[#E9EEF3] text-[#0F1C2E] font-medium">
                  <tr>
                    <th className="px-4 py-3 font-medium">İlaç</th>
                    <th className="px-4 py-3 font-medium">CrCl ({crcl} mL/dk) İçin Ruhsatlı Genel Yaklaşım</th>
                    <th className="px-4 py-3 font-medium">Önemli Klinik Uyarı</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5DEE7] text-[#3B4E5C]">
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#0F1C2E]">Lityum</td>
                    <td className="px-4 py-3">
                      {crcl >= 60 ? 'Standart başlangıç + serum düzeyi izlemi' : crcl >= 30 ? 'Azaltılmış doz ve sık TDM/renal izlem gerektirir' : 'Genel kullanımda kaçınılır / uzman nefroloji koordinasyonu'}
                    </td>
                    <td className="px-4 py-3 text-[#4E616E]">NSAİİ, ADEİ/ARB ve tiazidler lityum klerensini azaltır.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#0F1C2E]">Gabapentin</td>
                    <td className="px-4 py-3">
                      {crcl >= 60 ? 'Standart böbrek klerensi (900–3600 mg/gün KÜB aralığı)' : crcl >= 30 ? 'Doz azaltımı gerekir (~200–1400 mg/gün aralığı)' : 'Belirgin doz azaltımı ve gerekirse diyaliz sonrası takviye'}
                    </td>
                    <td className="px-4 py-3 text-[#4E616E]">Bireysel KÜB renal doz tablosu doğrulanmalıdır.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#0F1C2E]">Pregabalin</td>
                    <td className="px-4 py-3">
                      {crcl >= 60 ? '150–600 mg/gün KÜB aralığı' : crcl >= 30 ? 'Maksimum 300 mg/gün (doz azaltımı)' : 'Maksimum 75–150 mg/gün'}
                    </td>
                    <td className="px-4 py-3 text-[#4E616E]">Neredeyse tamamen böbrekten değişmeden atılır.</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium text-[#0F1C2E]">Paliperidon</td>
                    <td className="px-4 py-3">
                      {crcl >= 80 ? 'Standart aralık (3–12 mg/gün)' : crcl >= 50 ? 'Hafif yetmezlik: KÜB önerilen maks 6 mg/gün' : crcl >= 10 ? 'Orta-ağır: maks 3 mg/gün (kullanım kısıtlı)' : 'CrCl <10 mL/dk önerilmez'}
                    </td>
                    <td className="px-4 py-3 text-[#4E616E]">Aktif metabolit büyük oranda renal atılımlıdır; depot formülasyonlarda ayrı KÜB kuralı geçerlidir.</td>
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
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              TERAPÖTİK İLAÇ DÜZEYİ İZLEMİ (GÜVENLİK KİLİTİ AKTİF)
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              Lityum Orantısal Doz Tahmini
            </h2>
            <p className="text-sm text-[#4E616E]">
              Yalnızca kararlı duruma ulaşılmış, 12 saatlik çukur serum örneği alınmış, stabil böbrek fonksiyonlu ve toksik sınır altındaki hastalar için teorik kestirim sunar.
            </p>
          </div>

          {/* Mandatory Clinical Guardrail Confirmations */}
          <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-2.5 text-xs">
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input type="checkbox" checked={liSteadyStateConfirmed} onChange={(e) => setLiSteadyStateConfirmed(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
              <span className="text-[#0F1C2E] font-medium">Kararlı duruma ulaşıldı (son doz değişikliğinden en az 4–5 gün geçti).</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input type="checkbox" checked={liTroughRenalConfirmed} onChange={(e) => setLiTroughRenalConfirmed(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
              <span className="text-[#0F1C2E] font-medium">Kan örneği son dozdan ~12 saat sonra (çukur düzey) alındı ve böbrek fonksiyonu/hidrasyon stabildir.</span>
            </label>
          </div>

          {liToxicityGuard ? (
            <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29] space-y-1.5">
              <div className="flex items-center gap-2 font-bold text-sm">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>TOKSİK / SUPRATERAPÖTİK DÜZEY (&gt;=1.2 mEq/L) — DOZ TAHMİNİ DURDURULDU</span>
              </div>
              <p>
                Ölçülen lityum düzeyi {liCurrentLevel} mEq/L olduğundan orantısal doz hesaplaması klinik güvenlik nedeniyle devre dışıdır. Akut/kronik toksisite değerlendirmesi, ilaç kesilmesi veya bekletilmesi, hidrasyon, renal fonksiyonlar ve EXTRIP ekstrakorporeal tedavi kriterleri için acil hekim değerlendirmesi gereklidir.
              </p>
            </div>
          ) : liGuardrailBlocked ? (
            <div className="p-5 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl text-xs text-[#724e10] space-y-1">
              <p className="font-bold">Tahmin Devre Dışı:</p>
              <p>{liInputError || 'Lineer tahmin için yukarıdaki kararlı durum ve 12 saatlik çukur/renal onay kutucuklarının işaretlenmesi gerekir.'}</p>
            </div>
          ) : (
            <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                  HEDEF {liTargetLevel.toFixed(2)} mEq/L İÇİN TEORİK YENİ DOZ KESTİRİMİ
                </div>
                <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                  ≈ {liPredictedRounded} <span className="text-lg font-sans font-normal text-[#4E616E]">mg/gün</span>
                </div>
                <p className="text-xs text-[#4E616E] mt-1">
                  Ham matematiksel oran: {Math.round(liRawPredicted ?? 0)} mg/gün · Gerçek reçetede mevcut preparat dozajı ve klinik toleransa göre yalnızca hekimce uygulanır; 5–7 gün sonra düzey kontrolü gerekir.
                </p>
              </div>
              <div className="sm:text-right space-y-1 text-xs font-mono text-[#3B4E5C]">
                <div>Akut Mani Genel Hedef: <span className="font-semibold text-[#0F1C2E]">0.80 – 1.20 mEq/L</span></div>
                <div>İdame Koruma Genel Hedef: <span className="font-semibold text-[#0F1C2E]">0.60 – 0.80 mEq/L</span></div>
                <div className="text-[#8c2d29] font-medium">Güvenlik Eşiği: &gt;=1.2–1.5 mEq/L toksisite açısından incelenir</div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Mevcut Günlük Doz (mg/gün)</label>
              <input type="number" step="150" value={liCurrentDoseRaw} onChange={(e) => setLiCurrentDoseRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Ölçülen Çukur Düzeyi (mEq/L)</label>
              <input type="number" step="0.05" value={liCurrentLevelRaw} onChange={(e) => setLiCurrentLevelRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Hedef Serum Düzeyi</label>
              <select value={liTargetLevel} onChange={(e) => setLiTargetLevel(parseFloat(e.target.value))} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium rounded-xl">
                <option value={0.8}>0.80 mEq/L (Standart İdame Üst / Akut)</option>
                <option value={1.0}>1.00 mEq/L (Akut Mani — Yakın İzlemle)</option>
                <option value={0.65}>0.65 mEq/L (Uzun Dönem İdame)</option>
                <option value={0.5}>0.50 mEq/L (Geriatrik / Hassas Hasta)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* 4. METABOLIC SYNDROME & BMI */}
      {activeCalc === 'metabolic' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">KARDİYOMETABOLİK İZLEM</span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              Vücut Kitle İndeksi (VKİ) &amp; NCEP ATP III Metabolik Sendrom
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
                  METABOLİK DEĞERLENDİRME ({metabolicCriteriaCount}/5 KRİTER)
                </span>
                <p>
                  {hasMetabolicSyndrome
                    ? 'NCEP ATP III ölçütlerinden >=3 tanesi karşılanmaktadır. Metabolik risk profili yüksek ilaç kullanan hastalarda düzenli açlık glukozu/HbA1c, lipid profili, bel çevresi ve hekimle risk-fayda değerlendirmesi gerekir.'
                    : 'Mevcut girişe göre >=3 kriter karşılanmadı. Antipsikotik tedavisinde bazal ve periyodik metabolik tarama sürdürülmelidir.'}
                </p>
              </div>
              <div className="shrink-0 sm:border-l sm:border-[#D5DEE7] sm:pl-5">
                <span className="text-[11px] text-[#566A77] block">VKİ</span>
                <span className="font-serif text-2xl font-semibold text-[#0F1C2E] tabular-nums">
                  {bmiValue} <span className="text-xs font-sans font-normal text-[#4E616E]">kg/m²</span>
                </span>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="p-5 bg-[#F7F8F6] border border-[#D5DEE7] space-y-4 rounded-xl">
              <div className="font-semibold text-base text-[#0F1C2E] font-serif">1. VKİ (BMI) Hesabı</div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Boy (cm)</label>
                  <input type="number" value={bmiHeightRaw} onChange={(e) => setBmiHeightRaw(e.target.value)} className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Kilo (kg)</label>
                  <input type="number" value={bmiWeightRaw} onChange={(e) => setBmiWeightRaw(e.target.value)} className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
                </div>
              </div>
              <div className="p-3.5 bg-white border border-[#D5DEE7] flex items-center justify-between rounded-xl">
                <span className="text-xs text-[#4E616E] font-medium">Sınıflama (DSÖ Genel):</span>
                <span className="text-sm font-mono font-semibold text-[#0F1C2E]">
                  {bmiValue !== null ? `${bmiValue} kg/m² (${bmiValue >= 30 ? 'Obez' : bmiValue >= 25 ? 'Fazla Kilolu' : bmiValue >= 18.5 ? 'Normal' : 'Zayıf'})` : '—'}
                </span>
              </div>
            </div>

            <div className="p-5 bg-[#F7F8F6] border border-[#D5DEE7] space-y-3 rounded-xl">
              <div className="font-semibold text-base text-[#0F1C2E] font-serif flex items-center justify-between">
                <span>2. NCEP ATP III Kriterleri (&gt;=3 = Sendrom)</span>
                <span className="font-mono text-xs px-2.5 py-1 bg-white border border-[#D5DEE7] rounded-lg text-[#1B2A41]">{metabolicCriteriaCount} / 5</span>
              </div>
              {[
                { label: 'Bel Çevresi (>102 cm erkek, >88 cm kadın; etnik farklılıklar olabilir)', state: waistCirc, set: setWaistCirc },
                { label: 'Trigliserid >= 150 mg/dL (veya tedavi)', state: tgHigh, set: setTgHigh },
                { label: 'HDL < 40 mg/dL erkek / < 50 mg/dL kadın (veya tedavi)', state: hdlLow, set: setHdlLow },
                { label: 'Kan Basıncı >= 130/85 mmHg (veya antihipertansif)', state: bpHigh, set: setBpHigh },
                { label: 'Açlık Kan Şekeri >= 100 mg/dL (veya antidiyabetik)', state: fpgHigh, set: setFpgHigh }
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
              ASAM 2025 KLİNİK KILAVUZU &amp; ASHTON YAKLAŞIMI
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              Benzodiazepin Kademeli Azaltım Planlayıcısı
            </h2>
            <p className="text-sm text-[#4E616E]">
              ASAM (2025) kılavuzuna göre başlangıç azaltım hızı genellikle her 2–4 haftada %5–10 olup pratikte genellikle her 2 haftada %25&apos;i aşmamalıdır. Mevcut ajanın doğrudan azaltımı veya uygun olgularda uzun etkili eşdeğere geçiş hekim tarafından bireyselleştirilir.
            </p>
          </div>

          {benzoError || diazepamEquiv === null ? (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">{benzoError}</div>
          ) : (
            <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-6">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                  YAKLAŞIK DİAZEPAM EŞDEĞERİ (REHBER TAHMİNİ)
                </div>
                <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                  ≈ {diazepamEquiv} <span className="text-base font-sans font-normal text-[#4E616E]">mg/gün Diazepam</span>
                </div>
                <p className="text-[11px] text-[#4E616E] mt-1">{benzoEquivFactors[benzoDrug].rangeNote}</p>
              </div>
              <div className="sm:border-l sm:border-[#D5DEE7] sm:pl-6">
                <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                  TAHMİNİ ESNEK AZALTIM SÜRESİ (2–4 Haftada %{taperPacePct})
                </div>
                <div className="text-3xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                  ≈ {minWeeks} – {maxWeeks} Hafta
                </div>
                <p className="text-[11px] text-[#4E616E] mt-1">Adım sayısı yoksunluk toleransına göre uzatılabilir veya duraklatılabilir.</p>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Mevcut Benzodiazepin</label>
              <select value={benzoDrug} onChange={(e) => setBenzoDrug(e.target.value as any)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium rounded-xl">
                <option value="alprazolam">Alprazolam (0.5 mg ≈ 10 mg diazepam)</option>
                <option value="clonazepam">Klonazepam (0.5 mg ≈ 10 mg diazepam)</option>
                <option value="lorazepam">Lorazepam (1 mg ≈ 10 mg diazepam)</option>
                <option value="diazepam">Diazepam (Referans)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Günlük Doz (mg)</label>
              <input type="number" step="0.25" value={benzoDoseRaw} onChange={(e) => setBenzoDoseRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Adım Başına Azaltım Hızı (ASAM 2025)</label>
              <select value={taperPacePct} onChange={(e) => setTaperPacePct(Number(e.target.value) as any)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium rounded-xl">
                <option value={5}>Çok Yavaş (2–4 haftada %5 azaltım)</option>
                <option value={10}>Standart Önerilen (2–4 haftada %10 azaltım)</option>
                <option value={20}>Üst Sınır (2 haftada %20; ASAM genel üst sınır &lt;=%25/2 hf)</option>
              </select>
            </div>
          </div>

          <p className="text-xs text-[#4E616E] leading-relaxed border-t border-[#D5DEE7] pt-4">
            <span className="font-semibold text-[#0F1C2E]">Klinik Not:</span> Eşdeğerlik tabloları hastadan hastaya ciddi farklılık gösterir; doğrudan başka bir benzodiazepine tam eşdeğer geçişte dahi aşırı sedasyon veya yoksunluk açısından hekim izlemi şarttır. Uzun süreli yüksek doz kullanımda ani kesim nöbet ve deliryum riski taşır.
          </p>
        </div>
      )}

      {/* 6. ALCOHOL INTAKE */}
      {activeCalc === 'alcohol' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">ALKOL TÜKETİMİ &amp; YOKSUNLUK FARKINDALIĞI</span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              Saf Alkol (Gram) &amp; Standart İçecek Hesaplayıcı
            </h2>
            <p className="text-sm text-[#4E616E]">
              DSÖ standart içki tanımı yaklaşık 10 g saf alkoldür (ülkelere göre standart içki gramı farklılık gösterebilir, örn. ABD NIAAA 14 g).
            </p>
          </div>

          {alcoholError || totalGramsAlcohol === null ? (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">{alcoholError}</div>
          ) : (
            <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">TAHMİNİ SAF ALKOL</div>
                <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                  {totalGramsAlcohol} g <span className="text-base font-sans font-normal text-[#4E616E]">(≈ {standardDrinksWho} DSÖ Birimi)</span>
                </div>
              </div>
              <div className={`px-4 py-2 border text-xs font-medium rounded-lg ${
                totalGramsAlcohol >= 80 ? 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc7]' : totalGramsAlcohol >= 40 ? 'bg-[#f8efe0] text-[#7a4b12] border-[#e7d3ae]' : 'bg-white text-[#0F1C2E] border-[#D5DEE7]'
              }`}>
                {totalGramsAlcohol >= 80 ? 'Ağır Tüketim — Yoksunluk ve Tıbbi Risk Yüksek' : totalGramsAlcohol >= 40 ? 'Riskli Tüketim Düzeyi' : 'Düşük Miktar'}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Bira (50 cl - %5 ABV)</label>
              <input type="number" min="0" value={beerCountRaw} onChange={(e) => setBeerCountRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Şarap (150 ml - %12 ABV)</label>
              <input type="number" min="0" value={wineCountRaw} onChange={(e) => setWineCountRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Yüksek Alkollü (40 ml - %40–45)</label>
              <input type="number" min="0" value={spiritsCountRaw} onChange={(e) => setSpiritsCountRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
          </div>

          {totalGramsAlcohol !== null && totalGramsAlcohol >= 60 && (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc7] text-[#8c2d29] text-xs sm:text-[13px] rounded-xl space-y-1">
              <strong className="font-semibold">Wernicke &amp; Hipoglisemi Güvenlik Kuralı:</strong>
              <p>
                Kronik ağır alkol kullanımında Wernicke ensefalopatisini önlemek için parenteral tiamin desteği gecikmeden veya eşzamanlı olarak verilmelidir; ancak acil hipoglisemi saptandığında hayatı tehdit eden hipoglisemiyi düzeltmek için glukoz uygulaması tiamin beklentisiyle ASLA geciktirilmemelidir.
              </p>
            </div>
          )}
        </div>
      )}

      {/* 7. RESPONSE vs REMISSION */}
      {activeCalc === 'response' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">TEDAVİ İZLEMİ &amp; PSİKOMETRİ</span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              Klinik Yanıt (&gt;=%50 Azalma) vs Remisyon Eşiği Karşılaştırması
            </h2>
            <p className="text-sm text-[#4E616E]">
              Klinik yanıt (bazal puanda &gt;=%50 azalma) ile remisyon (tanısal eşik altı iyilik hali) farklı kavramlardır. Hastada %50 düşüş olsa bile güncel puan yüksek kalıyorsa tam remisyona ulaşılmamış olabilir.
            </p>
          </div>

          {!currentScaleCfg.activeInApp && (
            <div className="p-3.5 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl text-xs text-[#724e10]">
              <strong>Not:</strong> {currentScaleCfg.label.split('[')[0]} ölçeği bu uygulamanın Ölçekler sekmesinde eksik madde/telif nedeniyle kapalıdır; bu alan yalnızca dışarıda tam resmi formla uygulanmış puanları karşılaştırmak içindir.
            </div>
          )}

          {responseError || percentChange === null ? (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">{responseError}</div>
          ) : (
            <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">SEMPTOM DEĞİŞİM ORANI</div>
                <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                  {percentChange >= 0 ? `%${percentChange} Azalma` : `%${Math.abs(percentChange)} Artış`}
                </div>
              </div>
              <div className="flex flex-col sm:items-end gap-2">
                <div className="px-3.5 py-1.5 text-xs font-medium rounded-lg border bg-white text-[#1B2A41] border-[#D5DEE7]">
                  {isResponse ? 'Klinik Yanıt Eşiği Sağlandı (>= %50 Azalma)' : 'Klinik Yanıt (< %50 Azalma)'}
                </div>
                <div className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border ${
                  isRemission ? 'bg-[#1B2A41] text-white border-[#1B2A41]' : 'bg-white text-[#4E616E] border-[#D5DEE7]'
                }`}>
                  {isRemission
                    ? `Remisyon Eşiği (<= ${currentScaleCfg.remission}) Sağlandı`
                    : `Remisyon Eşiği (<= ${currentScaleCfg.remission}) Altında Değil`}
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Ölçek</label>
              <select value={selectedScale} onChange={(e) => setSelectedScale(e.target.value as any)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium rounded-xl">
                <option value="phq9">PHQ-9 (Remisyon &lt;= 4)</option>
                <option value="gad7">GAD-7 (Remisyon &lt;= 4)</option>
                <option value="madrs">MADRS Harici Tam Form (Remisyon &lt;= 10)</option>
                <option value="hamd">HAM-D-17 Harici Tam Form (Remisyon &lt;= 7)</option>
                <option value="ybocs">Y-BOCS Harici Tam Form (Remisyon &lt;= 12)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Bazal Puan (1–{currentScaleCfg.max})</label>
              <input type="number" value={preScoreRaw} onChange={(e) => setPreScoreRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Güncel Puan (0–{currentScaleCfg.max})</label>
              <input type="number" value={postScoreRaw} onChange={(e) => setPostScoreRaw(e.target.value)} className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
