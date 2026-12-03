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
  Check,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';

interface ClinicalCalculatorsProps {
  requestedCalc?: string;
}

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
  // 1. QTc STATE & CALCULATIONS
  // ==========================================
  const [qtInputMode, setQtInputMode] = useState<'ms' | 'squares'>('squares'); // default squares as requested!
  const [paperSpeed, setPaperSpeed] = useState<25 | 50>(25); // mm/s
  const [gender, setGender] = useState<'male' | 'female'>('male');
  
  // Direct MS inputs
  const [qtMsInput, setQtMsInput] = useState<number>(420);
  const [hrInput, setHrInput] = useState<number>(75);

  // Square count inputs
  const [qtSmallSquares, setQtSmallSquares] = useState<number>(10.5); // 10.5 small squares * 40ms = 420 ms
  const [rrInputType, setRrInputType] = useState<'small_squares' | 'large_squares' | 'hr'>('large_squares');
  const [rrLargeSquares, setRrLargeSquares] = useState<number>(4.0); // 4 large squares = 75 bpm
  const [rrSmallSquares, setRrSmallSquares] = useState<number>(20);
  const [baselineQtc, setBaselineQtc] = useState<number | ''>('');

  // Square conversion factors
  const msPerSmallSquare = paperSpeed === 25 ? 40 : 20;

  // Effective QT in ms
  const effectiveQt = qtInputMode === 'ms' 
    ? (qtMsInput || 0) 
    : Math.round(qtSmallSquares * msPerSmallSquare);

  // Effective Heart Rate
  let effectiveHr = hrInput || 75;
  if (qtInputMode === 'squares') {
    if (rrInputType === 'hr') {
      effectiveHr = hrInput || 75;
    } else if (rrInputType === 'large_squares') {
      const squares = rrLargeSquares || 4;
      effectiveHr = Math.round((paperSpeed === 25 ? 300 : 600) / squares);
    } else {
      const squares = rrSmallSquares || 20;
      effectiveHr = Math.round((paperSpeed === 25 ? 1500 : 3000) / squares);
    }
  }

  // RR interval in seconds
  const rrSeconds = 60 / Math.max(20, effectiveHr);

  // QTc Bazett: QT / sqrt(RR)
  const qtcBazett = Math.round(effectiveQt / Math.sqrt(rrSeconds));
  // QTc Fridericia: QT / cbrt(RR)
  const qtcFridericia = Math.round(effectiveQt / Math.cbrt(rrSeconds));
  // Framingham: QT + 154 * (1 - RR)
  const qtcFramingham = Math.round(effectiveQt + 154 * (1 - rrSeconds));
  // Hodges: QT + 1.75 * (HR - 60)
  const qtcHodges = Math.round(effectiveQt + 1.75 * (effectiveHr - 60));

  // Primary reference is Fridericia (FDA & Cardiology recommended), secondary is Bazett
  const evaluatedQtc = qtcFridericia;
  const upperLimitNormal = gender === 'male' ? 430 : 450;
  const borderlineLimit = gender === 'male' ? 450 : 470;

  let qtcSeverity: 'normal' | 'borderline' | 'prolonged' | 'danger' = 'normal';
  if (evaluatedQtc > 500) {
    qtcSeverity = 'danger';
  } else if (evaluatedQtc > borderlineLimit) {
    qtcSeverity = 'prolonged';
  } else if (evaluatedQtc > upperLimitNormal) {
    qtcSeverity = 'borderline';
  } else {
    qtcSeverity = 'normal';
  }

  // Delta QTc calculation if baseline entered
  const deltaQtc = baselineQtc !== '' && !isNaN(Number(baselineQtc)) 
    ? evaluatedQtc - Number(baselineQtc) 
    : null;

  const isDeltaDanger = deltaQtc !== null && deltaQtc >= 60;

  // ==========================================
  // 2. COCKCROFT-GAULT CrCl STATE
  // ==========================================
  const [cgAge, setCgAge] = useState<number>(62);
  const [cgWeight, setCgWeight] = useState<number>(68);
  const [cgCreatinine, setCgCreatinine] = useState<number>(1.1);
  const [cgGender, setCgGender] = useState<'male' | 'female'>('male');

  const crclBase = ((140 - cgAge) * cgWeight) / (72 * (cgCreatinine || 1));
  const crcl = Math.round(cgGender === 'female' ? crclBase * 0.85 : crclBase);

  // ==========================================
  // 3. LITHIUM DOSE & LEVEL PREDICTOR
  // ==========================================
  const [liCurrentDose, setLiCurrentDose] = useState<number>(900); // mg/day
  const [liCurrentLevel, setLiCurrentLevel] = useState<number>(0.55); // mEq/L
  const [liTargetLevel, setLiTargetLevel] = useState<number>(0.80); // mEq/L
  
  // Linear prediction: New Dose = Current Dose * (Target Level / Current Level)
  const liPredictedDose = liCurrentLevel > 0 
    ? Math.round((liCurrentDose * (liTargetLevel / liCurrentLevel)) / 150) * 150 
    : liCurrentDose;

  // ==========================================
  // 4. METABOLIC SYNDROME & BMI
  // ==========================================
  const [bmiHeight, setBmiHeight] = useState<number>(172);
  const [bmiWeight, setBmiWeight] = useState<number>(84);
  const [waistCirc, setWaistCirc] = useState<boolean>(true); // >102cm M, >88cm F
  const [tgHigh, setTgHigh] = useState<boolean>(true); // >=150 mg/dL
  const [hdlLow, setHdlLow] = useState<boolean>(false); // <40 M, <50 F
  const [bpHigh, setBpHigh] = useState<boolean>(true); // >=130/85
  const [fpgHigh, setFpgHigh] = useState<boolean>(false); // >=100 mg/dL

  const heightM = (bmiHeight || 170) / 100;
  const bmiValue = Number(((bmiWeight || 70) / (heightM * heightM)).toFixed(1));
  const metabolicCriteriaCount = [waistCirc, tgHigh, hdlLow, bpHigh, fpgHigh].filter(Boolean).length;
  const hasMetabolicSyndrome = metabolicCriteriaCount >= 3;

  // ==========================================
  // 5. BENZODIAZEPINE ASHTON TAPER
  // ==========================================
  const [benzoDrug, setBenzoDrug] = useState<'alprazolam' | 'clonazepam' | 'lorazepam' | 'diazepam'>('alprazolam');
  const [benzoDose, setBenzoDose] = useState<number>(1.5);
  const [taperSpeed, setTaperSpeed] = useState<'standard' | 'slow'>('standard');

  const benzoEquivFactors: Record<string, number> = {
    alprazolam: 20, // 0.5 mg alprazolam = 10 mg diazepam => 1 mg = 20 mg diazepam
    clonazepam: 20, // 0.5 mg clonazepam = 10 mg diazepam => 1 mg = 20 mg diazepam
    lorazepam: 10,  // 1 mg lorazepam = 10 mg diazepam => 1 mg = 10 mg diazepam
    diazepam: 1     // 10 mg diazepam = 10 mg diazepam
  };

  const diazepamEquiv = Math.round(benzoDose * benzoEquivFactors[benzoDrug] * 10) / 10;
  const weeksToTaper = taperSpeed === 'standard' 
    ? Math.max(4, Math.ceil(diazepamEquiv / 2)) 
    : Math.max(8, Math.ceil(diazepamEquiv / 1));

  // ==========================================
  // 6. ALCOHOL INTAKE & TOXICITY
  // ==========================================
  const [beerCount, setBeerCount] = useState<number>(3); // 50cl (5% ABV) ~ 20g
  const [wineCount, setWineCount] = useState<number>(0); // 150ml (12% ABV) ~ 14g
  const [spiritsCount, setSpiritsCount] = useState<number>(0); // 50ml (40% ABV) ~ 16g

  const totalGramsAlcohol = Math.round(
    (beerCount * 20) + (wineCount * 14) + (spiritsCount * 16)
  );
  const standardDrinks = Number((totalGramsAlcohol / 10).toFixed(1)); // 1 standard drink = 10g pure alcohol

  // ==========================================
  // 7. CLINICAL SCALE RESPONSE & REMISSION
  // ==========================================
  const [selectedScale, setSelectedScale] = useState<'phq9' | 'madrs' | 'hamd' | 'ybocs'>('phq9');
  const [preScore, setPreScore] = useState<number>(19);
  const [postScore, setPostScore] = useState<number>(8);

  const percentReduction = preScore > 0 
    ? Math.round(((preScore - postScore) / preScore) * 100) 
    : 0;

  const remissionThresholds: Record<string, number> = {
    phq9: 4,
    madrs: 10,
    hamd: 7,
    ybocs: 12
  };
  const isRemission = postScore <= remissionThresholds[selectedScale];
  const isResponse = percentReduction >= 50;

  // Clipboard copy handler
  const handleCopy = async (text: string, id: string) => {
    await copyToClipboard(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Calculator Sub-navigation Tabs */}
      <div className="bg-white border border-[#D5DEE7] rounded-2xl p-1.5 flex items-center gap-1 overflow-x-auto scrollbar-none">
        {[
          { id: 'qtc', label: '1. QTc (EKG)', icon: <Heart className="w-3.5 h-3.5" /> },
          { id: 'crcl', label: '2. CrCl (Böbrek)', icon: <Droplets className="w-3.5 h-3.5" /> },
          { id: 'lithium', label: '3. Lityum Dozu', icon: <Activity className="w-3.5 h-3.5" /> },
          { id: 'metabolic', label: '4. VKI & Metabolik', icon: <Scale className="w-3.5 h-3.5" /> },
          { id: 'benzo_taper', label: '5. Benzo (Ashton)', icon: <Clock className="w-3.5 h-3.5" /> },
          { id: 'alcohol', label: '6. Alkol Riski', icon: <Wine className="w-3.5 h-3.5" /> },
          { id: 'response', label: '7. Yanıt / Remisyon', icon: <TrendingDown className="w-3.5 h-3.5" /> }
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

      {/* ========================================================
          1. QTc CALCULATOR (INPUTS & RESULT FRONT-AND-CENTER)
          ======================================================== */}
      {activeCalc === 'qtc' && (
        <div className="space-y-6">
          {/* Compact Editorial Header Strip */}
          <div className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
                KARDİYAK GÜVENLİLİK &amp; RİSK DEĞERLENDİRMESİ
              </span>
              <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
                QTc Hesaplayıcı
              </h2>
              <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed">
                İlaç güvenliliği, risk değerlendirmesi ve klinik izlemde kullanılmak üzere kalp hızına göre düzeltilmiş QT (QTc) aralığını Fridericia ve Bazett formülleriyle hesaplayın.
              </p>
            </div>

            <div className="flex items-center bg-white p-1 border border-[#D5DEE7] rounded-xl self-start lg:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setQtInputMode('squares')}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
                  qtInputMode === 'squares'
                    ? 'bg-[#1B2A41] text-white font-semibold'
                    : 'text-[#4E616E] hover:text-[#0F1C2E]'
                }`}
              >
                EKG Kare Sayısından
              </button>
              <button
                type="button"
                onClick={() => setQtInputMode('ms')}
                className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-lg cursor-pointer transition-colors ${
                  qtInputMode === 'ms'
                    ? 'bg-[#1B2A41] text-white font-semibold'
                    : 'text-[#4E616E] hover:text-[#0F1C2E]'
                }`}
              >
                Milisaniye (ms)
              </button>
            </div>
          </div>

          {/* 12-Column Editorial Calculator + Side Rail */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT 8 COLS: Prominent White Inputs + Highlighted Result */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-7 space-y-6">
                {/* Prominent Live Result Panel at top of workspace */}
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
                        {qtcSeverity === 'danger' || isDeltaDanger ? (
                          <>
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>Kritik Uzamış QTc (&gt;500 ms)</span>
                          </>
                        ) : qtcSeverity === 'prolonged' ? (
                          <>
                            <AlertTriangle className="w-3.5 h-3.5" />
                            <span>Uzamış QTc Aralığı</span>
                          </>
                        ) : qtcSeverity === 'borderline' ? (
                          <>
                            <Info className="w-3.5 h-3.5" />
                            <span>Sınırda Uzamış</span>
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Normal Fizyolojik Aralık</span>
                          </>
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
                            (deltaQtc !== null ? `Bazalden Artış (ΔQTc): +${deltaQtc} ms\n` : '') +
                            `Klinik Değerlendirme: ${qtcSeverity.toUpperCase()}\n` +
                            `Kaynak: PSİKİYATRİ`;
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
                        ? 'QTc >500 ms veya bazalden ≥60 ms artış Torsades de Pointes riskini artırır. Otomatik ilaç kesmek yerine klinik risk-fayda değerlendirmesi, elektrolit (K+, Mg2+) kontrolü ve kardiyoloji konsültasyonu planlanmalıdır.'
                        : qtcSeverity === 'prolonged'
                        ? `${gender === 'male' ? 'Erkek eşiği (>450 ms)' : 'Kadın eşiği (>470 ms)'} aşılmıştır. Doz artışı durdurulmalı, eşlik eden QTc uzatıcı ilaçlar ve serum elektrolitleri gözden geçirilmelidir.`
                        : qtcSeverity === 'borderline'
                        ? `${gender === 'male' ? 'Erkekler için 430–450 ms' : 'Kadınlar için 450–470 ms'} arası sınırda uzama olarak değerlendirilir; klinik bağlam ve eşlik eden risk faktörleri birlikte incelenmelidir.`
                        : `${gender === 'male' ? 'Erkek fizyolojik sınırları (≤430 ms)' : 'Kadın fizyolojik sınırları (≤450 ms)'} içindedir. Terapötik izlemle güvenle devam edilebilir.`}
                    </p>
                  </div>
                </div>

                {/* Parameter Inputs */}
                <div className="space-y-4">
                  <div className="border-b border-[#D5DEE7] pb-3">
                    <h3 className="font-serif font-semibold text-lg text-[#0F1C2E]">
                      QTc Parametre Girişi
                    </h3>
                    <p className="text-xs text-[#4E616E] mt-0.5">
                      Ölçülen QT aralığı, kalp hızı ve tercihe bağlı bazal QTc değerini girin.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">
                        Hasta Cinsiyeti
                      </label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value as any)}
                        className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl transition-colors"
                      >
                        <option value="male">Erkek (Eşik: &gt;430 / 450 ms)</option>
                        <option value="female">Kadın (Eşik: &gt;450 / 470 ms)</option>
                      </select>
                    </div>

                    {qtInputMode === 'squares' ? (
                      <div>
                        <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">
                          EKG Kağıt Hızı
                        </label>
                        <select
                          value={paperSpeed}
                          onChange={(e) => setPaperSpeed(Number(e.target.value) as any)}
                          className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] text-sm font-medium focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl transition-colors"
                        >
                          <option value={25}>Standart: 25 mm/s (1 kk = 40 ms)</option>
                          <option value={50}>Hızlı: 50 mm/s (1 kk = 20 ms)</option>
                        </select>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">
                          İlaç Öncesi Bazal QTc (Opsiyonel)
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            placeholder="örn: 410"
                            value={baselineQtc}
                            onChange={(e) => setBaselineQtc(e.target.value === '' ? '' : parseFloat(e.target.value))}
                            className="w-full min-h-[44px] px-3.5 py-2.5 pr-12 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl tabular-nums transition-colors"
                          />
                          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#566A77]">ms</span>
                        </div>
                      </div>
                    )}

                    {qtInputMode === 'squares' ? (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-medium text-[#0F1C2E]">
                            QT Aralığı (Küçük Kare)
                          </label>
                          <span className="text-xs font-mono font-semibold text-[#1B2A41] tabular-nums">
                            ={effectiveQt} ms
                          </span>
                        </div>
                        <input
                          type="number"
                          step="0.5"
                          min="2"
                          max="30"
                          value={qtSmallSquares}
                          onChange={(e) => setQtSmallSquares(Math.max(1, parseFloat(e.target.value) || 0))}
                          className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl tabular-nums transition-colors"
                          placeholder="örn: 10.5"
                        />
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">
                          QT Aralığı (QT)
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            step="10"
                            min="150"
                            max="900"
                            value={qtMsInput}
                            onChange={(e) => setQtMsInput(Math.max(100, parseFloat(e.target.value) || 0))}
                            className="w-full min-h-[44px] px-3.5 py-2.5 pr-12 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl tabular-nums transition-colors"
                          />
                          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#566A77]">ms</span>
                        </div>
                      </div>
                    )}

                    {qtInputMode === 'squares' ? (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-medium text-[#0F1C2E]">
                            R-R Aralığı / Kalp Hızı
                          </label>
                          <span className="text-xs font-mono font-semibold text-[#1B2A41] tabular-nums">
                            ={effectiveHr} atım/dk
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <select
                            value={rrInputType}
                            onChange={(e) => setRrInputType(e.target.value as any)}
                            className="w-2/5 min-h-[44px] px-2.5 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-xs font-medium text-[#0F1C2E] focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl transition-colors"
                          >
                            <option value="large_squares">Büyük Kare</option>
                            <option value="small_squares">Küçük Kare</option>
                            <option value="hr">Nabız (atım/dk)</option>
                          </select>
                          {rrInputType === 'large_squares' && (
                            <input
                              type="number"
                              step="0.2"
                              min="1"
                              max="15"
                              value={rrLargeSquares}
                              onChange={(e) => setRrLargeSquares(Math.max(0.5, parseFloat(e.target.value) || 0))}
                              className="w-3/5 min-h-[44px] px-3 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl tabular-nums focus:outline-none focus:bg-white focus:border-[#1B2A41] transition-colors"
                            />
                          )}
                          {rrInputType === 'small_squares' && (
                            <input
                              type="number"
                              step="1"
                              min="5"
                              max="60"
                              value={rrSmallSquares}
                              onChange={(e) => setRrSmallSquares(Math.max(3, parseFloat(e.target.value) || 0))}
                              className="w-3/5 min-h-[44px] px-3 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl tabular-nums focus:outline-none focus:bg-white focus:border-[#1B2A41] transition-colors"
                            />
                          )}
                          {rrInputType === 'hr' && (
                            <input
                              type="number"
                              step="1"
                              min="30"
                              max="220"
                              value={hrInput}
                              onChange={(e) => setHrInput(Math.max(20, parseFloat(e.target.value) || 0))}
                              className="w-3/5 min-h-[44px] px-3 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm rounded-xl tabular-nums focus:outline-none focus:bg-white focus:border-[#1B2A41] transition-colors"
                            />
                          )}
                        </div>
                      </div>
                    ) : (
                      <div>
                        <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">
                          Kalp Hızı
                        </label>
                        <div className="relative">
                          <input
                            type="number"
                            step="1"
                            min="30"
                            max="220"
                            value={hrInput}
                            onChange={(e) => setHrInput(Math.max(20, parseFloat(e.target.value) || 0))}
                            className="w-full min-h-[44px] px-3.5 py-2.5 pr-16 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-mono text-sm focus:outline-none focus:bg-white focus:border-[#1B2A41] rounded-xl tabular-nums transition-colors"
                          />
                          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-[#566A77]">atım/dk</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Baseline QTc in square mode */}
                  {qtInputMode === 'squares' && (
                    <div className="flex flex-wrap items-center gap-3 bg-[#F7F8F6] p-3.5 border border-[#D5DEE7] rounded-xl text-xs">
                      <span className="text-[#3B4E5C] font-medium">
                        İlaç Öncesi Bazal QTc (Varsa):
                      </span>
                      <input
                        type="number"
                        placeholder="örn: 410 ms"
                        value={baselineQtc}
                        onChange={(e) => setBaselineQtc(e.target.value === '' ? '' : parseFloat(e.target.value))}
                        className="w-28 min-h-[38px] px-3 py-1.5 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs focus:outline-none focus:border-[#1B2A41] rounded-lg tabular-nums"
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
                          ΔQTc Artışı: +{deltaQtc} ms {deltaQtc >= 60 ? '(Kritik Artış ≥60 ms)' : ''}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Alternative Formulas Comparison & Method */}
              <div className="space-y-4">
                <h3 className="font-serif font-semibold text-lg text-[#0F1C2E]">
                  Hesaplama Yöntemleri ve Karşılaştırma
                </h3>

                <div className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="font-serif text-lg text-[#0F1C2E] shrink-0 sm:border-r sm:border-[#D5DEE7] sm:pr-5">
                    QTcF = QT / ∛RR
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#3B4E5C] leading-relaxed">
                    <strong className="font-medium text-[#0F1C2E]">Fridericia formülü</strong> taşikardide (&gt;80 bpm) Bazett formülünün yol açtığı yapay yüksek değerleri önlediği için AHA ve FDA tarafından psikofarmakolojide önerilen standarttır.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#D5DEE7] bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden">
                  <div className="p-4 sm:p-5 space-y-1">
                    <div className="text-xs font-medium text-[#566A77]">Bazett (QT / √RR)</div>
                    <div className="font-serif font-semibold text-2xl text-[#0F1C2E] tabular-nums">
                      {qtcBazett} <span className="text-xs font-sans font-normal text-[#566A77]">ms</span>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5 space-y-1">
                    <div className="text-xs font-medium text-[#566A77]">Framingham (QTcLc)</div>
                    <div className="font-serif font-semibold text-2xl text-[#0F1C2E] tabular-nums">
                      {qtcFramingham} <span className="text-xs font-sans font-normal text-[#566A77]">ms</span>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5 space-y-1">
                    <div className="text-xs font-medium text-[#566A77]">Hodges (QTcH)</div>
                    <div className="font-serif font-semibold text-2xl text-[#0F1C2E] tabular-nums">
                      {qtcHodges} <span className="text-xs font-sans font-normal text-[#566A77]">ms</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT 4 COLS: Editorial Side Rail Cards (clean hairline divisions, zero icon boxes) */}
            <aside className="lg:col-span-4 space-y-4">
              <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-3">
                <h4 className="font-serif font-semibold text-lg text-[#0F1C2E] border-b border-[#D5DEE7] pb-2">
                  Kısa Yorum ve Klinik Yaklaşım
                </h4>
                <ul className="space-y-2 text-xs sm:text-[13px] text-[#3B4E5C] leading-relaxed">
                  <li><strong className="font-medium text-[#0F1C2E]">QTc ≤ 430/450 ms:</strong> Normal fizyolojik aralık.</li>
                  <li><strong className="font-medium text-[#0F1C2E]">QTc 450–470 ms:</strong> Sınırda uzama; risk faktörleri ve eşlik eden ilaçlar gözden geçirilmeli.</li>
                  <li><strong className="font-medium text-[#0F1C2E]">QTc &gt; 470 ms:</strong> Uzamış; doz ayarlaması veya kardiyotoksik yükü düşük alternatif düşünülmeli.</li>
                  <li><strong className="font-medium text-[#8c2d29]">QTc &gt; 500 ms veya Δ ≥ 60 ms:</strong> Torsades de Pointes riski artar; acil değerlendirme gerekir.</li>
                </ul>
              </div>

              <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-3">
                <h4 className="font-serif font-semibold text-lg text-[#0F1C2E] border-b border-[#D5DEE7] pb-2">
                  Önemli Risk Faktörleri
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#3B4E5C] leading-relaxed list-disc pl-4">
                  <li>QTc&apos;yi uzatan kombine ajanlar (bazı antipsikotikler, sitalopram/essitalopram yüksek doz, makrolidler)</li>
                  <li>Elektrolit bozuklukları (hipokalemi, hipomagnezemi, hipokalsemi)</li>
                  <li>Yapısal kalp hastalığı, bradikardi veya konjenital uzun QT sendromu</li>
                  <li>Kadın cinsiyet, ileri yaş (&gt;65) ve çoklu risk faktörü birikimi</li>
                </ul>
              </div>

              <div className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-2.5">
                <h4 className="font-serif font-semibold text-lg text-[#0F1C2E] border-b border-[#D5DEE7] pb-2">
                  İlgili Kaynaklar
                </h4>
                <div className="text-xs text-[#4E616E] space-y-1.5 leading-relaxed">
                  <div>CredibleMeds® QT Drug Lists (Güncel Sürüm)</div>
                  <div>Drew BJ, et al. <em>Circulation</em>. 2010;121:1047–1060.</div>
                  <div>AHA / ACCF Consensus on TdP Prevention in Hospital Settings.</div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* ========================================================
          2. COCKCROFT-GAULT CrCl & RENAL DRUG DOSING
          ======================================================== */}
      {activeCalc === 'crcl' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              RENAL FONKSİYON &amp; DOZ AYARLAMA
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              Kreatinin Klerensi (Cockcroft-Gault) &amp; Psikotrop Böbrek Doz Rehberi
            </h2>
            <p className="text-sm text-[#4E616E]">
              Lityum, gabapentin, pregabalin, paliperidon ve amisülprid gibi böbrekten atılan ajanlar için doz ayarlama kılavuzu.
            </p>
          </div>

          <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                HESAPLANAN KREATİNİN KLERENSİ (CrCl)
              </div>
              <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                {crcl} <span className="text-lg font-sans font-normal text-[#4E616E]">mL/dk</span>
              </div>
            </div>
            <div className={`px-4 py-2 border text-xs font-medium rounded-lg ${
              crcl >= 90 ? 'bg-white text-[#1B2A41] border-[#D5DEE7]' :
              crcl >= 60 ? 'bg-white text-[#0F1C2E] border-[#D5DEE7]' :
              crcl >= 30 ? 'bg-[#f8efe0] text-[#7a4b12] border-[#e7d3ae]' :
              'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc7]'
            }`}>
              {crcl >= 90 ? 'Evre 1: Normal Böbrek Fonksiyonu (≥90 mL/dk)' :
               crcl >= 60 ? 'Evre 2: Hafif Klerens Azalması (60-89 mL/dk)' :
               crcl >= 30 ? 'Evre 3: Orta Düzey Yetmezlik (30-59 mL/dk) — Doz Azaltımı Gerekebilir' :
               crcl >= 15 ? 'Evre 4: Ağır Böbrek Yetmezliği (15-29 mL/dk) — Yüksek Toksisite Riski' :
               'Evre 5: Son Dönem Renal Yetmezlik (<15 mL/dk)'}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Yaş (Yıl)</label>
              <input
                type="number"
                min="18"
                max="120"
                value={cgAge}
                onChange={(e) => setCgAge(parseFloat(e.target.value) || 0)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] font-mono text-sm focus:outline-none rounded-xl tabular-nums transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Ağırlık (kg)</label>
              <input
                type="number"
                min="30"
                max="250"
                value={cgWeight}
                onChange={(e) => setCgWeight(parseFloat(e.target.value) || 0)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] font-mono text-sm focus:outline-none rounded-xl tabular-nums transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Serum Kreatinin (mg/dL)</label>
              <input
                type="number"
                step="0.1"
                min="0.2"
                max="15"
                value={cgCreatinine}
                onChange={(e) => setCgCreatinine(parseFloat(e.target.value) || 0)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] font-mono text-sm focus:outline-none rounded-xl tabular-nums transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Cinsiyet</label>
              <select
                value={cgGender}
                onChange={(e) => setCgGender(e.target.value as any)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] text-sm font-medium focus:outline-none rounded-xl transition-colors"
              >
                <option value="male">Erkek</option>
                <option value="female">Kadın (× 0.85)</option>
              </select>
            </div>
          </div>

          {/* Action Table for this CrCl */}
          <div className="overflow-x-auto bg-white border border-[#D5DEE7] rounded-xl">
            <table className="min-w-full text-xs sm:text-[13px] text-left divide-y divide-[#D5DEE7]">
              <thead className="bg-[#E9EEF3] text-[#0F1C2E] font-medium">
                <tr>
                  <th className="px-4 py-3 font-medium">İlaç</th>
                  <th className="px-4 py-3 font-medium">Mevcut CrCl ({crcl} mL/dk) İçin Doz Yaklaşımı</th>
                  <th className="px-4 py-3 font-medium">Klinik Uyarı</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D5DEE7] text-[#3B4E5C]">
                <tr className="hover:bg-[#F7F8F6] transition-colors">
                  <td className="px-4 py-3 font-medium text-[#0F1C2E]">Lityum (Li2CO3)</td>
                  <td className="px-4 py-3 font-mono text-[#0F1C2E]">
                    {crcl >= 60 ? 'Tam standart doz (kan düzeyi izlemi ile)' :
                     crcl >= 30 ? '%50 - %75 Doz (örn: 600 mg yerine 300-450 mg/gün)' :
                     crcl >= 15 ? '%25 - %50 Doz (yakın kan düzeyi takibi)' :
                     'KONTRENDİKE (Diyaliz hariç verilmemelidir)'}
                  </td>
                  <td className="px-4 py-3 text-[#4E616E]">NSAİİ, ADEİ ve tiazid diüretikler lityum düzeyini toksik seviyeye yükseltebilir.</td>
                </tr>
                <tr className="hover:bg-[#F7F8F6] transition-colors">
                  <td className="px-4 py-3 font-medium text-[#0F1C2E]">Gabapentin</td>
                  <td className="px-4 py-3 font-mono text-[#0F1C2E]">
                    {crcl >= 60 ? '900 - 3600 mg/gün (3 doza bölünmüş)' :
                     crcl >= 30 ? '400 - 1400 mg/gün (2 doza bölünmüş)' :
                     crcl >= 15 ? '200 - 700 mg/gün (tek doz)' :
                     '100 - 300 mg gün aşırı (diyaliz sonrası ek 100-200 mg)'}
                  </td>
                  <td className="px-4 py-3 text-[#4E616E]">Doz azaltılmazsa miyoklonus ve ağır sedasyon gelişebilir.</td>
                </tr>
                <tr className="hover:bg-[#F7F8F6] transition-colors">
                  <td className="px-4 py-3 font-medium text-[#0F1C2E]">Pregabalin</td>
                  <td className="px-4 py-3 font-mono text-[#0F1C2E]">
                    {crcl >= 60 ? '150 - 600 mg/gün' :
                     crcl >= 30 ? '75 - 300 mg/gün (%50 azaltım)' :
                     crcl >= 15 ? '25 - 150 mg/gün (%75 azaltım)' :
                     '25 - 75 mg/gün (tek doz)'}
                  </td>
                  <td className="px-4 py-3 text-[#4E616E]">Tamamen değişmeden böbrekten atılır.</td>
                </tr>
                <tr className="hover:bg-[#F7F8F6] transition-colors">
                  <td className="px-4 py-3 font-medium text-[#0F1C2E]">Paliperidon</td>
                  <td className="px-4 py-3 font-mono text-[#0F1C2E]">
                    {crcl >= 80 ? '3 - 12 mg/gün' :
                     crcl >= 50 ? 'Maksimum 6 mg/gün' :
                     crcl >= 30 ? 'Maksimum 3 mg/gün' :
                     'Önerilmez (CrCl <30 mL/dk)'}
                  </td>
                  <td className="px-4 py-3 text-[#4E616E]">Aktif metabolit büyük ölçüde böbrekle atılır.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ========================================================
          3. LITHIUM DOSE & LEVEL PREDICTOR
          ======================================================== */}
      {activeCalc === 'lithium' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              TERAPÖTİK İLAÇ DÜZEYİ İZLEMİ
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              Lityum Lineer Farmakokinetik Hedef Doz &amp; Düzey Hesaplayıcı
            </h2>
            <p className="text-sm text-[#4E616E]">
              Lityum doğrusal (lineer) kinetik gösterir. Mevcut kararlı durum düzeyine göre hedef kan düzeyine ulaşmak için gereken yaklaşık günlük dozu öngörür.
            </p>
          </div>

          <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                HEDEFLENEN {liTargetLevel} mEq/L DÜZEYİ İÇİN TAHMİNİ YENİ DOZ
              </div>
              <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                ≈ {liPredictedDose} <span className="text-lg font-sans font-normal text-[#4E616E]">mg/gün</span>
              </div>
              <p className="text-xs text-[#4E616E] mt-1">
                (Türkiye&apos;de 300 mg kapsül/tabletler halinde bulunur: Yaklaşık {Math.round(liPredictedDose / 300)} × 300 mg/gün)
              </p>
            </div>

            <div className="sm:text-right space-y-1 text-xs font-mono text-[#3B4E5C]">
              <div>Akut Mani Hedefi: <span className="font-semibold text-[#0F1C2E]">0.80 – 1.20 mEq/L</span></div>
              <div>İdame Koruma Hedefi: <span className="font-semibold text-[#0F1C2E]">0.60 – 0.80 mEq/L</span></div>
              <div className="text-[#8c2d29] font-medium">Toksisite Başlangıcı: &gt; 1.50 mEq/L</div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">
                Mevcut Günlük Doz (mg/gün)
              </label>
              <input
                type="number"
                step="150"
                min="150"
                max="2400"
                value={liCurrentDose}
                onChange={(e) => setLiCurrentDose(parseFloat(e.target.value) || 0)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] font-mono text-sm focus:outline-none rounded-xl tabular-nums transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">
                Ölçülen Serum Düzeyi (mEq/L)
              </label>
              <input
                type="number"
                step="0.05"
                min="0.1"
                max="3.0"
                value={liCurrentLevel}
                onChange={(e) => setLiCurrentLevel(parseFloat(e.target.value) || 0)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] font-mono text-sm focus:outline-none rounded-xl tabular-nums transition-colors"
              />
              <span className="text-[11px] text-[#566A77] block mt-1.5">*Son akşam dozundan tam 12 saat sonra alınan kan</span>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">
                Hedeflenen Serum Düzeyi
              </label>
              <select
                value={liTargetLevel}
                onChange={(e) => setLiTargetLevel(parseFloat(e.target.value))}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] text-sm font-medium focus:outline-none rounded-xl transition-colors"
              >
                <option value={0.80}>0.80 mEq/L (Akut Mani / Standart İdame)</option>
                <option value={1.00}>1.00 mEq/L (Dirençli Akut Manik Dönem)</option>
                <option value={0.65}>0.65 mEq/L (Uzun Dönem İdame / Koruma)</option>
                <option value={0.50}>0.50 mEq/L (Geriatrik / Hassas Hasta)</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          4. METABOLIC SYNDROME & BMI (ATP III)
          ======================================================== */}
      {activeCalc === 'metabolic' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              KARDİYOMETABOLİK İZLEM
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              Vücut Kitle İndeksi (VKİ) &amp; Metabolik Sendrom Kriterleri (NCEP ATP III)
            </h2>
            <p className="text-sm text-[#4E616E]">
              Özellikle olanzapin ve klozapin tedavisi alan hastalarda metabolik riskin tespiti ve izlemi.
            </p>
          </div>

          <div className={`p-5 border rounded-xl text-xs sm:text-[13px] leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            hasMetabolicSyndrome ? 'bg-[#fdf3f2] border-[#ebcbc7] text-[#8c2d29]' : 'bg-[#E9EEF3] border-[#D5DEE7] text-[#0F1C2E]'
          }`}>
            <div className="space-y-1">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] block opacity-85">
                METABOLİK DEĞERLENDİRME ({metabolicCriteriaCount}/5 KRİTER)
              </span>
              <p>
                {hasMetabolicSyndrome
                  ? 'METABOLİK SENDROM MEVCUT (≥3 kriter karşılandı). Yüksek metabolik riskli ajanlar (olanzapin, klozapin) açısından dikkatli olunmalı; klinik uygunsa aripiprazol, lurasidon veya ziprasidon gibi metabolik yükü daha düşük alternatifler değerlendirilmelidir.'
                  : 'Metabolik sendrom tanı kriteri karşılanmadı (<3 kriter). Antipsikotik başlangıcında bazal ve düzenli aralıklı metabolik izlem önerilir.'}
              </p>
            </div>
            <div className="shrink-0 sm:border-l sm:border-[#D5DEE7] sm:pl-5">
              <span className="text-[11px] text-[#566A77] block">VKİ Değeri</span>
              <span className="font-serif text-2xl font-semibold text-[#0F1C2E] tabular-nums">
                {bmiValue} <span className="text-xs font-sans font-normal text-[#4E616E]">kg/m²</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* BMI Calculator */}
            <div className="p-5 bg-[#F7F8F6] border border-[#D5DEE7] space-y-4 rounded-xl">
              <div className="font-semibold text-base text-[#0F1C2E] font-serif">1. VKİ (BMI) Hesabı</div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Boy (cm)</label>
                  <input
                    type="number"
                    value={bmiHeight}
                    onChange={(e) => setBmiHeight(parseFloat(e.target.value) || 0)}
                    className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] font-mono text-sm rounded-xl focus:outline-none tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Kilo (kg)</label>
                  <input
                    type="number"
                    value={bmiWeight}
                    onChange={(e) => setBmiWeight(parseFloat(e.target.value) || 0)}
                    className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] font-mono text-sm rounded-xl focus:outline-none tabular-nums"
                  />
                </div>
              </div>
              <div className="p-3.5 bg-white border border-[#D5DEE7] flex items-center justify-between rounded-xl">
                <span className="text-xs text-[#4E616E] font-medium">Sınıflama:</span>
                <span className={`text-sm font-mono font-semibold ${
                  bmiValue >= 30 ? 'text-[#8c2d29]' : bmiValue >= 25 ? 'text-[#7a4b12]' : 'text-[#1B2A41]'
                }`}>
                  {bmiValue} kg/m² ({bmiValue >= 30 ? 'Obez' : bmiValue >= 25 ? 'Fazla Kilolu' : 'Normal'})
                </span>
              </div>
            </div>

            {/* ATP III 5 Criteria Checklist */}
            <div className="p-5 bg-[#F7F8F6] border border-[#D5DEE7] space-y-3 rounded-xl">
              <div className="font-semibold text-base text-[#0F1C2E] font-serif flex items-center justify-between">
                <span>2. ATP III Metabolik Kriterleri (≥3 = Tanı)</span>
                <span className="font-mono text-xs px-2.5 py-1 bg-white border border-[#D5DEE7] rounded-lg text-[#1B2A41] font-medium">{metabolicCriteriaCount} / 5</span>
              </div>

              {[
                { label: 'Bel Çevresi Genişliği (>102 cm erkek, >88 cm kadın)', state: waistCirc, set: setWaistCirc },
                { label: 'Trigliserid Yüksekliği (≥ 150 mg/dL veya tedavi)', state: tgHigh, set: setTgHigh },
                { label: 'HDL Düşüklüğü (< 40 mg/dL erkek, < 50 mg/dL kadın)', state: hdlLow, set: setHdlLow },
                { label: 'Kan Basıncı Yüksekliği (≥ 130/85 mmHg veya tedavi)', state: bpHigh, set: setBpHigh },
                { label: 'Açlık Kan Şekeri Yüksekliği (≥ 100 mg/dL veya tedavi)', state: fpgHigh, set: setFpgHigh }
              ].map((crit, idx) => (
                <label key={idx} className="flex items-center gap-3 min-h-[36px] text-xs sm:text-[13px] text-[#3B4E5C] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={crit.state}
                    onChange={(e) => crit.set(e.target.checked)}
                    className="w-4 h-4 rounded-sm accent-[#1B2A41]"
                  />
                  <span>{crit.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          5. BENZODIAZEPINE ASHTON TAPER CALCULATOR
          ======================================================== */}
      {activeCalc === 'benzo_taper' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              KADEMELİ AZALTIM PLANLAMASI
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              Benzodiazepin Ashton Azaltım (Tapering) Planlayıcısı
            </h2>
            <p className="text-sm text-[#4E616E]">
              Yoksunluk belirtilerini ve nöbet riskini en aza indirmek için uzun etkili diazepam eşdeğerine çevirerek kademeli azaltım çerçevesi.
            </p>
          </div>

          <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-6">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                YAKLAŞIK DİAZEPAM EŞDEĞERİ
              </div>
              <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                ≈ {diazepamEquiv} <span className="text-base font-sans font-normal text-[#4E616E]">mg/gün Diazepam</span>
              </div>
            </div>
            <div className="sm:border-l sm:border-[#D5DEE7] sm:pl-6">
              <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                TAHMİNİ KADEMELİ BIRAKMA SÜRESİ
              </div>
              <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                ≈ {weeksToTaper} Hafta <span className="text-base font-sans font-normal text-[#4E616E]">({Math.round(weeksToTaper / 4)} Ay)</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Mevcut İlaç</label>
              <select
                value={benzoDrug}
                onChange={(e) => setBenzoDrug(e.target.value as any)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] text-sm font-medium focus:outline-none rounded-xl transition-colors"
              >
                <option value="alprazolam">Alprazolam [0.5 mg ≈ 10 mg Diazepam]</option>
                <option value="clonazepam">Klonazepam [0.5 mg ≈ 10 mg Diazepam]</option>
                <option value="lorazepam">Lorazepam [1 mg ≈ 10 mg Diazepam]</option>
                <option value="diazepam">Diazepam</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Günlük Alınan Doz (mg)</label>
              <input
                type="number"
                step="0.25"
                min="0.25"
                max="20"
                value={benzoDose}
                onChange={(e) => setBenzoDose(parseFloat(e.target.value) || 0)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] font-mono text-sm focus:outline-none rounded-xl tabular-nums transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Azaltım Hızı</label>
              <select
                value={taperSpeed}
                onChange={(e) => setTaperSpeed(e.target.value as any)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] text-sm font-medium focus:outline-none rounded-xl transition-colors"
              >
                <option value="standard">Standart (haftalık %10–20)</option>
                <option value="slow">Yavaş / Hassas (haftalık %5–10)</option>
              </select>
            </div>
          </div>

          <p className="text-xs sm:text-[13px] text-[#4E616E] leading-relaxed border-t border-[#D5DEE7] pt-4">
            <span className="font-semibold text-[#0F1C2E]">Klinik Not:</span> Son 5 mg diazepam eşdeğerinin altına inildiğinde yoksunluk belirtileri artabileceğinden adımlar 0.5–1 mg&apos;lık düşüşlerle 2–3 haftada bir yapılmalıdır. Uzun süreli kullanımda ani kesimden kaçınılmalıdır (nöbet ve deliryum riski).
          </p>
        </div>
      )}

      {/* ========================================================
          6. ALCOHOL INTAKE & TOXICITY RISK
          ======================================================== */}
      {activeCalc === 'alcohol' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              ALKOL TÜKETİMİ &amp; YOKSUNLUK RİSKİ
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              Alkol Standart İçecek, Gram Alkol &amp; Toksisite Riski Hesaplayıcı
            </h2>
            <p className="text-sm text-[#4E616E]">
              Klinik öyküde tüketilen alkol miktarını gram/birim değerine çevirerek yoksunluk (CIWA-Ar) ve Wernicke-Korsakoff riskini değerlendirme.
            </p>
          </div>

          <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                TOPLAM ALINAN SAF ALKOL
              </div>
              <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                {totalGramsAlcohol} g <span className="text-base font-sans font-normal text-[#4E616E]">({standardDrinks} Standart İçki)</span>
              </div>
            </div>
            <div className={`px-4 py-2 border text-xs font-medium rounded-lg ${
              totalGramsAlcohol >= 80 ? 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc7]' :
              totalGramsAlcohol >= 40 ? 'bg-[#f8efe0] text-[#7a4b12] border-[#e7d3ae]' :
              'bg-white text-[#0F1C2E] border-[#D5DEE7]'
            }`}>
              {totalGramsAlcohol >= 80 ? 'YÜKSEK RİSK: Ağır Tüketim (Yoksunluk & Nöbet Riski)' :
               totalGramsAlcohol >= 40 ? 'RİSKLİ / AĞIR TÜKETİM DÜZEYİ' :
               'Düşük Miktar'}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">
                Bira (50 cl - %5 Alkol) Adet
              </label>
              <input
                type="number"
                min="0"
                max="30"
                value={beerCount}
                onChange={(e) => setBeerCount(parseInt(e.target.value) || 0)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] font-mono text-sm rounded-xl focus:outline-none tabular-nums transition-colors"
              />
              <span className="text-[11px] text-[#566A77] font-mono mt-1.5 block">1 şişe ≈ 20 g saf alkol</span>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">
                Şarap (1 Kadeh / 150 ml - %12) Adet
              </label>
              <input
                type="number"
                min="0"
                max="30"
                value={wineCount}
                onChange={(e) => setWineCount(parseInt(e.target.value) || 0)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] font-mono text-sm rounded-xl focus:outline-none tabular-nums transition-colors"
              />
              <span className="text-[11px] text-[#566A77] font-mono mt-1.5 block">1 kadeh ≈ 14 g saf alkol</span>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">
                Rakı / Votka / Viski (Tek / 40 ml - %40) Adet
              </label>
              <input
                type="number"
                min="0"
                max="30"
                value={spiritsCount}
                onChange={(e) => setSpiritsCount(parseInt(e.target.value) || 0)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] font-mono text-sm rounded-xl focus:outline-none tabular-nums transition-colors"
              />
              <span className="text-[11px] text-[#566A77] font-mono mt-1.5 block">1 tek ≈ 16 g saf alkol</span>
            </div>
          </div>

          {totalGramsAlcohol >= 60 && (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc7] text-[#8c2d29] text-xs sm:text-[13px] rounded-xl space-y-1">
              <strong className="font-semibold">Klinik Öneri:</strong>
              <p>Wernicke ensefalopatisini önlemek için glukoz içeren sıvı verilmeden önce parenteral tiamin (B1 vitamini) desteği klinik protokole göre planlanmalıdır.</p>
            </div>
          )}
        </div>
      )}

      {/* ========================================================
          7. RESPONSE & REMISSION CALCULATOR
          ======================================================== */}
      {activeCalc === 'response' && (
        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-[#D5DEE7] pb-4 space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              TEDAVİ İZLEMİ &amp; PSİKOMETRİ
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              Psikometrik Ölçek Tedavi Yanıtı (% Response) &amp; Remisyon Hesaplayıcı
            </h2>
            <p className="text-sm text-[#4E616E]">
              Tedavi öncesi ve sonrası ölçek puanları üzerinden klinik yanıt (en az %50 düşüş) ve remisyon durumunu değerlendirin.
            </p>
          </div>

          <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                SEMPTOM AZALMA ORANI
              </div>
              <div className="text-4xl font-serif font-semibold text-[#0F1C2E] mt-1 tabular-nums">
                %{percentReduction} <span className="text-base font-sans font-normal text-[#4E616E]">Düşüş</span>
              </div>
            </div>
            <div className="flex flex-col sm:items-end gap-2">
              <div className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border ${
                isResponse ? 'bg-white text-[#1B2A41] border-[#D5DEE7]' : 'bg-white text-[#4E616E] border-[#D5DEE7]'
              }`}>
                {isResponse ? 'Klinik Yanıt Mevcut (≥ %50 Düşüş)' : 'Yetersiz Klinik Yanıt (< %50 Düşüş)'}
              </div>
              <div className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border ${
                isRemission ? 'bg-[#1B2A41] text-white border-[#1B2A41]' : 'bg-white text-[#4E616E] border-[#D5DEE7]'
              }`}>
                {isRemission ? 'Remisyon Kriteri Karşılandı' : 'Henüz Remisyon Eşiği Altında Değil'}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Kullanılan Ölçek</label>
              <select
                value={selectedScale}
                onChange={(e) => setSelectedScale(e.target.value as any)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] text-sm font-medium focus:outline-none rounded-xl transition-colors"
              >
                <option value="phq9">PHQ-9 Depresyon (Remisyon ≤ 4)</option>
                <option value="madrs">MADRS Depresyon (Remisyon ≤ 10)</option>
                <option value="hamd">HAM-D-17 (Remisyon ≤ 7)</option>
                <option value="ybocs">Y-BOCS OKB (Remisyon ≤ 12)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Tedavi Öncesi Bazal Puan</label>
              <input
                type="number"
                min="1"
                max="60"
                value={preScore}
                onChange={(e) => setPreScore(parseFloat(e.target.value) || 0)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] font-mono text-sm focus:outline-none rounded-xl tabular-nums transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#0F1C2E] mb-1.5">Tedavi Sonrası Güncel Puan</label>
              <input
                type="number"
                min="0"
                max="60"
                value={postScore}
                onChange={(e) => setPostScore(parseFloat(e.target.value) || 0)}
                className="w-full min-h-[44px] px-3.5 py-2.5 bg-[#F7F8F6] focus:bg-white border border-[#D5DEE7] focus:border-[#1B2A41] text-[#0F1C2E] font-mono text-sm focus:outline-none rounded-xl tabular-nums transition-colors"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
