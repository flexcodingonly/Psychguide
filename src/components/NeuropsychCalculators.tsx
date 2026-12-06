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

const parseNum = (raw: string): number | null => {
  if (raw.trim() === '') return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
};

export const NeuropsychCalculators: React.FC = () => {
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
      ? 'WBC (lökosit) değeri 0.1–100 x10³/µL aralığında olmalıdır.'
      : neutrophils === null || neutrophils < 0 || neutrophils > 100
      ? 'Parçalı nötrofil yüzdesi %0–100 aralığında olmalıdır.'
      : bands === null || bands < 0 || bands > 100
      ? 'Çomak/bant yüzdesi %0–100 aralığında olmalıdır.'
      : neutrophils + bands > 100
      ? `Nötrofil (%${neutrophils}) + Çomak (%${bands}) toplamı %100'ü aşamaz!`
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
        ancSeverityText = 'Normal ANC (>= 1500 /µL)';
        ancAction =
          'Mevcut protokol izlemi altında tedavi sürdürülebilir. Türkiye/EMA izlem şemasında ilk 18 hafta haftalık, ardından 4 haftada bir tam kan sayımı (CBC); ABD FDA (13 Haziran 2025 REMS kaldırılması sonrası da klinik izlem sürer) ilk 26 hafta haftalık CBC önermektedir.';
      } else if (calculatedAnc >= 1000) {
        ancCategory = 'mild';
        ancSeverityText = 'Hafif Nötropeni (1000–1499 /µL)';
        ancAction =
          'Yakın hematolojik izlem (haftada 3 kez CBC) ve ateş/boğaz ağrısı/enfeksiyon sorgulaması ile hekim gözetiminde değerlendirme gerekir (yerel KÜB/EMA eşiklerinde 3000–3500 WBC / 1500–2000 ANC uyarı bantları ayrıca kontrol edilmelidir).';
      } else if (calculatedAnc >= 500) {
        ancCategory = 'moderate';
        ancSeverityText = 'Orta Derecede Nötropeni (500–999 /µL)';
        ancAction =
          'Klozapin tedavisine ara verilmesi / kesilmesi, günlük CBC takibi, enfeksiyon araştırması ve hematoloji konsültasyonu gereklidir.';
      } else {
        ancCategory = 'severe';
        ancSeverityText = 'Ağır Nötropeni / AGRANÜLOSİTOZ (< 500 /µL)';
        ancAction =
          'ACİL HEMATOLOJİK DURUM: Klozapin derhal durdurulmalı, acil hematoloji/enfeksiyon yönetimi ve günlük CBC sağlanmalıdır. Yeniden başlama standart olarak kontrendikedir (istisnai olgular yalnızca tersiyer merkez hematoloji işbirliği ile değerlendirilir).';
      }
    } else {
      if (calculatedAnc >= 1000) {
        ancCategory = 'normal';
        ancSeverityText = 'BEN / Duffy-null İçin Hedef Aralık (>= 1000 /µL)';
        ancAction = 'Belgelenmiş BEN / Duffy-null fenotipinde düzenli CBC izlemi altında tedavi sürdürülür.';
      } else if (calculatedAnc >= 500) {
        ancCategory = 'mild';
        ancSeverityText = 'BEN / Duffy-null Hafif Nötropeni (500–999 /µL)';
        ancAction = 'Haftada 3 kez CBC, enfeksiyon izlemi ve hematoloji doğrulaması gerekir.';
      } else {
        ancCategory = 'severe';
        ancSeverityText = 'BEN Ağır Nötropeni / Agranülositoz (< 500 /µL)';
        ancAction = 'ACİL DURUM: Klozapin derhal durdurulmalı ve acil hematolojik değerlendirme yapılmalıdır.';
      }
    }
  }

  // ==========================================
  // 2. ANTICHOLINERGIC BURDEN (Boustani ACB 2008/2012 Scale)
  // ==========================================
  const ACB_DRUGS: { name: string; score: 1 | 2 | 3; category: string }[] = [
    // Score 3 (Boustani et al. 2008 ACB Scale)
    { name: 'Amitriptilin', score: 3, category: 'TCA' },
    { name: 'Klomipramin', score: 3, category: 'TCA' },
    { name: 'Doksepin', score: 3, category: 'TCA' },
    { name: 'Paroksetin', score: 3, category: 'SSRI (ACB=3)' },
    { name: 'Olanzapin', score: 3, category: 'Atipik Antipsikotik (ACB=3)' },
    { name: 'Klozapin', score: 3, category: 'Atipik Antipsikotik (ACB=3)' },
    { name: 'Ketiapin', score: 3, category: 'Atipik Antipsikotik (ACB=3)' },
    { name: 'Klorpromazin', score: 3, category: 'Tipik Antipsikotik' },
    { name: 'Hidroksizin', score: 3, category: 'Antihistaminik' },
    { name: 'Difenhidramin', score: 3, category: 'Antihistaminik' },
    { name: 'Oksibutinin', score: 3, category: 'Ürolojik Antispazmodik' },
    { name: 'Solifenasin', score: 3, category: 'Ürolojik Antispazmodik' },
    { name: 'Triheksifenidil / Biperiden*', score: 3, category: 'Antikolinerjik Antiparkinson' },
    // Score 2
    { name: 'Karbamazepin', score: 2, category: 'Antiepileptik / Mizaç Dengeleyici' },
    { name: 'Okskarbazepin', score: 2, category: 'Antiepileptik' },
    { name: 'Pimozid', score: 2, category: 'Tipik Antipsikotik' },
    { name: 'Siproheptadin', score: 2, category: 'Antihistaminik / 5-HT2A' },
    // Score 1
    { name: 'Haloperidol', score: 1, category: 'Tipik Antipsikotik' },
    { name: 'Risperidon', score: 1, category: 'Atipik Antipsikotik' },
    { name: 'Aripiprazol', score: 1, category: 'Atipik Antipsikotik' },
    { name: 'Paliperidon', score: 1, category: 'Atipik Antipsikotik' },
    { name: 'Fluvoksamin', score: 1, category: 'SSRI' },
    { name: 'Trazodon', score: 1, category: 'Antidepresan' },
    { name: 'Diazepam', score: 1, category: 'Benzodiazepin' },
    { name: 'Alprazolam', score: 1, category: 'Benzodiazepin' },
    { name: 'Furosemid', score: 1, category: 'Diüretik' }
  ];

  const [selectedAcbDrugs, setSelectedAcbDrugs] = useState<string[]>(['Ketiapin']);

  const totalAcbScore = selectedAcbDrugs.reduce((sum, drugName) => {
    const item = ACB_DRUGS.find(d => d.name === drugName);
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
      ? 'Serum sodyum 85–170 mEq/L aralığında olmalıdır.'
      : serumGlucose === null || serumGlucose < 20 || serumGlucose > 1500
      ? 'Serum glukoz 20–1500 mg/dL aralığında olmalıdır.'
      : patientWeight === null || patientWeight < 25 || patientWeight > 250
      ? 'Vücut ağırlığı 25–250 kg aralığında olmalıdır.'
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
  const AIMS_MOTOR_ITEMS = [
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
    mocaInput === null || mocaInput < 0 || mocaInput > 30
      ? 'MoCA puanı 0–30 aralığında bir tam sayı olmalıdır.'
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
          <strong className="text-[#0F1C2E]">Nöropsikiyatri Hesaplama Araçları Uyarısı:</strong> Bu modüldeki araçlar klinik değerlendirmeye yardımcı referans hesaplamaları sunar; tek başına tanı koydurmaz, ilaç veya sıvı reçetesi oluşturmaz. Akut toksisite ve elektrolit krizleri hastane ortamında uzman ekipçe yönetilir.
        </p>
      </div>

      {/* Header */}
      <div className="p-5 bg-[#E9EEF3] border border-[#D5DEE7] text-[#0F1C2E] rounded-2xl">
        <div className="flex items-center gap-2 text-[#1B2A41] font-mono text-xs uppercase tracking-wider font-semibold">
          <Brain className="w-4 h-4 text-[#1B2A41]" />
          <span>İleri Düzey Nöropsikiyatri &amp; Psikofarmakoloji Hesaplayıcıları</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-semibold font-serif mt-1.5 text-[#0F1C2E]">
          Nöropsikiyatrik Hesaplama &amp; Güvenlik Araçları
        </h2>
        <p className="text-xs sm:text-sm text-[#3B4E5C] mt-1 max-w-3xl leading-relaxed">
          Klozapin ANC (FDA Haziran 2025 REMS güncellemesi ile), Boustani ACB yükü, Hunter &amp; Levenson ayırıcı tanısı, Hiponatremi düzeltme güvenliği, AIMS 7 motor alanı ve istatistiksel MoCA–MMSE kestirimi.
        </p>

        <div className="flex flex-wrap items-center gap-1.5 mt-4 pt-3 border-t border-[#D5DEE7]">
          {[
            { id: 'clozapine', label: '1. Klozapin ANC', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
            { id: 'acb', label: '2. Antikolinerjik (ACB)', icon: <Layers className="w-3.5 h-3.5" /> },
            { id: 'nms_hunter', label: '3. NMS vs Serotonin', icon: <Zap className="w-3.5 h-3.5" /> },
            { id: 'hyponatremia', label: '4. Hiponatremi / SIADH', icon: <Droplets className="w-3.5 h-3.5" /> },
            { id: 'aims', label: '5. AIMS (7 Motor Alan)', icon: <Activity className="w-3.5 h-3.5" /> },
            { id: 'moca_mmse', label: '6. MoCA Tahmini Eşdeğer', icon: <Brain className="w-3.5 h-3.5" /> }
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
                <span>Klozapin Mutlak Nötrofil Sayısı (ANC) Hesaplayıcı</span>
              </h3>
              <p className="text-xs text-[#566A77] mt-0.5">
                Formül: ANC (/µL) = WBC (x10³/µL) × 1000 × (% Nötrofil + % Çomak) ÷ 100
              </p>
            </div>
            <button
              type="button"
              disabled={!!ancError || calculatedAnc === null}
              onClick={() => {
                if (calculatedAnc === null) return;
                const report =
                  `=== KLOZAPİN ANC ANALİZ NOTU ===\n` +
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
              <span>{copiedId === 'clozapine' ? 'Kopyalandı' : 'Notu Kopyala'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 bg-[#F7F8F6] p-4 border border-[#D5DEE7] rounded-xl">
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">WBC (x10³/µL)</label>
              <input type="number" step="0.1" value={wbcRaw} onChange={(e) => setWbcRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg" />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">% Parçalı Nötrofil</label>
              <input type="number" value={neutrophilsRaw} onChange={(e) => setNeutrophilsRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg" />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">% Çomak (Bant)</label>
              <input type="number" value={bandsRaw} onChange={(e) => setBandsRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg" />
            </div>
            <div className="flex flex-col justify-end">
              <label className="flex items-center gap-2 p-2 bg-white border border-[#D5DEE7] rounded-lg cursor-pointer select-none">
                <input type="checkbox" checked={isBen} onChange={(e) => setIsBen(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
                <div className="text-[11px] leading-tight">
                  <span className="font-bold text-[#0F1C2E] block">BEN / Duffy-null</span>
                  <span className="text-[#566A77] text-[10px]">Belgelenmiş düşük bazal</span>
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
                <span className="text-xs font-mono font-bold text-[#566A77] uppercase">Hesaplanan ANC</span>
                <div className="text-4xl font-bold font-mono tabular-nums text-[#0F1C2E]">
                  {calculatedAnc} <span className="text-sm font-normal text-[#566A77]">/µL</span>
                </div>
                <span className="text-xs font-bold text-[#0F1C2E]">{ancSeverityText}</span>
              </div>

              <div className="md:col-span-8 p-4 bg-white border border-[#D5DEE7] rounded-xl space-y-2 text-xs">
                <span className="font-mono font-bold text-[#1B2A41] uppercase block">İzlem ve Düzenleyici Çerçeve:</span>
                <p className="leading-relaxed bg-[#F7F8F6] p-3 border border-[#D5DEE7] rounded-lg text-[#0F1C2E]">{ancAction}</p>
                <div className="text-[11px] text-[#566A77] flex items-start gap-2 pt-1">
                  <Info className="w-3.5 h-3.5 text-[#1B2A41] shrink-0 mt-0.5" />
                  <span>
                    ABD FDA, 13 Haziran 2025 tarihinde merkezi Clozapine REMS programını kaldırmıştır; ancak ciddi nötropeni riski nedeniyle düzenli ANC (tam kan sayımı) takibi ve reçeteleyen hekim izlemi klinik gerekliliğini sürdürmektedir.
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
                <span>Antikolinerjik Bilişsel Yük Ölçeği (ACB Scale — Boustani ve ark. 2008/2012 Uyarlaması)</span>
              </h3>
              <p className="text-xs text-[#566A77] mt-0.5">
                Farklı antikolinerjik yük ölçekleri (ACB, ARS, DBI) bazı ilaçları farklı puanlayabilir; yüksek toplam yük yaşlılarda bilişsel yan etki, düşme ve deliryum riskiyle ilişkilidir.
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-[#566A77] block">Toplam ACB Puanı:</span>
              <span className="text-2xl font-bold font-mono tabular-nums text-[#0F1C2E]">{totalAcbScore} Puan</span>
            </div>
          </div>

          <div className={`p-4 border text-xs rounded-xl ${
            totalAcbScore >= 3 ? 'bg-[#fdf3f2] border-[#ebcbc8] text-[#8c2d29]' : totalAcbScore >= 1 ? 'bg-[#f6ecd6] border-[#e6d5ad] text-[#724e10]' : 'bg-[#E9EEF3] border-[#D5DEE7] text-[#1B2A41]'
          }`}>
            <span className="font-mono uppercase font-bold block">
              {totalAcbScore >= 3 ? 'YÜKSEK ANTİKOLİNERJİK YÜK (Skor >= 3)' : totalAcbScore >= 1 ? 'DÜŞÜK-ORTA ANTİKOLİNERJİK YÜK (Skor 1–2)' : 'MİNİMAL / SEÇİLEN İLAÇ YOK'}
            </span>
            <p className="text-[11px] mt-1">
              {totalAcbScore >= 3
                ? 'Kümülatif ACB >= 3 özellikle yaşlı ve kırılgan hastalarda konfüzyon, deliryum, ağız kuruluğu, kabızlık, idrar retansiyonu ve düşme riskini artırır. İlaçların psikiyatrik endikasyonu ve risk-fayda dengesi hekim tarafından gözden geçirilmelidir; antipsikotik veya diğer ilaçlar aniden kendiliğinden kesilmemelidir.'
                : totalAcbScore >= 1
                ? 'Hafif-orta antikolinerjik yük; ek antikolinerjik ajan eklenirken dikkatli olunmalıdır.'
                : 'Seçilen ajanlarda belirgin ACB yükü görülmedi.'}
            </p>
          </div>

          {[3, 2, 1].map((scoreVal) => (
            <div key={scoreVal}>
              <span className="text-xs font-mono font-bold text-[#1B2A41] uppercase block mb-2">
                {scoreVal} Puanlık İlaçlar:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ACB_DRUGS.filter(d => d.score === scoreVal).map(drug => {
                  const isSelected = selectedAcbDrugs.includes(drug.name);
                  return (
                    <button
                      key={drug.name}
                      type="button"
                      onClick={() => toggleAcbDrug(drug.name)}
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
          <p className="text-[11px] text-[#566A77]">*Antikolinerjik antiparkinson ajanlar klasik yüksek potent muskarinik blokörler olup ACB=3 grubuna karşılık gelir; bazı listelerde ARS üzerinden de 3 puan alır.</p>
        </div>
      )}

      {/* 3. NMS VS SEROTONIN */}
      {activeSubCalc === 'nms_hunter' && (
        <div className="bg-white border border-[#D5DEE7] p-5 space-y-5 rounded-2xl">
          <div className="border-b border-[#D5DEE7] pb-3.5">
            <h3 className="text-base sm:text-lg font-semibold text-[#0F1C2E] font-serif flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#1B2A41]" />
              <span>NMS (Levenson) vs Serotonin Toksisitesi (Hunter Kriterleri)</span>
            </h3>
            <p className="text-xs text-[#566A77] mt-0.5">
              Her iki tablo da hayatı tehdit eden tıbbi acillerdir; ölçek kriterleri tanıyı tek başına dışlamaz ve malign katatoni, MSS enfeksiyonu, sepsis, antikolinerjik sendrom veya madde toksisiteleriyle ayırıcı tanı gerektirir.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Hunter */}
            <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-3">
              <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-2">
                <span className="text-xs font-mono font-bold text-[#1B2A41] uppercase">Hunter Serotonin Toksisitesi</span>
                <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded border ${
                  isHunterPositive ? 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc8]' : 'bg-white text-[#566A77] border-[#D5DEE7]'
                }`}>
                  {!serotonergicExposure ? 'Ön Koşul Bekleniyor' : isHunterPositive ? 'KRİTER POZİTİF' : 'Kriter Karşılanmadı'}
                </span>
              </div>

              <label className="flex items-center gap-2 p-2.5 bg-[#f6ecd6] border border-[#e6d5ad] rounded-lg cursor-pointer select-none text-xs">
                <input type="checkbox" checked={serotonergicExposure} onChange={(e) => setSerotonergicExposure(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
                <span className="text-[#0F1C2E] font-bold">Zorunlu Ön Koşul: Bilinen serotonerjik ilaç/ajan maruziyeti mevcut</span>
              </label>

              <div className="space-y-2 text-xs">
                {[
                  { label: 'Spontan klonus', val: spontaneousClonus, set: setSpontaneousClonus },
                  { label: 'İndüklenebilir klonus', val: inducibleClonus, set: setInducibleClonus },
                  { label: 'Oküler klonus', val: ocularClonus, set: setOcularClonus },
                  { label: 'Ajitasyon veya diaforez (aşırı terleme)', val: agitationOrDiaphoresis, set: setAgitationOrDiaphoresis },
                  { label: 'Tremor + hiperrefleksi', val: tremorPlusHyperreflexia, set: setTremorPlusHyperreflexia },
                  { label: 'Hipertoni + ateş > 38°C', val: hypertoniaPlusFever, set: setHypertoniaPlusFever }
                ].map((item, idx) => (
                  <label key={idx} className="flex items-center gap-2 p-2.5 bg-white border border-[#D5DEE7] rounded-lg cursor-pointer select-none">
                    <input type="checkbox" checked={item.val} onChange={(e) => item.set(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
                    <span className="text-[#0F1C2E]">{item.label}</span>
                  </label>
                ))}
              </div>

              {isHunterPositive && (
                <div className="p-3.5 bg-[#fdf3f2] border border-[#ebcbc8] text-xs text-[#8c2d29] rounded-xl space-y-1">
                  <strong className="block font-mono">ACİL HASTANE / TOKSİKOLOJİ YÖNETİMİ GEREKTİRİR:</strong>
                  <p>1. Şüpheli serotonerjik ajanların kesilmesi ve acil tıbbi destek (soğutma, hidrasyon, hava yolu).</p>
                  <p>2. Benzodiazepin veya ağır olgularda siproheptadin gibi farmakolojik tedaviler yalnızca acil/yoğun bakım hekimi tarafından uygulanır.</p>
                </div>
              )}
            </div>

            {/* Levenson NMS */}
            <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-3">
              <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-2">
                <span className="text-xs font-mono font-bold text-[#1B2A41] uppercase">Levenson NMS Kriterleri</span>
                <span className={`text-[11px] font-mono font-bold px-2.5 py-0.5 rounded border ${
                  isNmsProbable ? 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc8]' : 'bg-white text-[#566A77] border-[#D5DEE7]'
                }`}>
                  {isNmsProbable ? 'OLASI NMS' : 'Negatif (Dışlamaz!)'}
                </span>
              </div>

              <div className="space-y-2 text-xs">
                <span className="text-[10px] font-mono text-[#566A77] uppercase font-bold block">Majör Kriterler (3 Majör veya 2 Majör + 2 Minör):</span>
                {[
                  { label: 'Kurşun boru rijiditesi', val: leadPipeRigidity, set: setLeadPipeRigidity },
                  { label: 'Ateş (> 38.5°C)', val: highFever, set: setHighFever },
                  { label: 'Serum CK yüksekliği', val: elevatedCpk, set: setElevatedCpk }
                ].map((item, idx) => (
                  <label key={idx} className="flex items-center gap-2 p-2.5 bg-white border border-[#D5DEE7] rounded-lg cursor-pointer select-none">
                    <input type="checkbox" checked={item.val} onChange={(e) => item.set(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
                    <span className="text-[#0F1C2E] font-medium">{item.label}</span>
                  </label>
                ))}

                <span className="text-[10px] font-mono text-[#566A77] uppercase font-bold block pt-1">Minör Kriterler:</span>
                {[
                  { label: 'Otonomik instabilite (taşikardi, labil KB, terleme)', val: autonomicInstability, set: setAutonomicInstability },
                  { label: 'Bilinç değişikliği / konfüzyon', val: alteredMentalState, set: setAlteredMentalState },
                  { label: 'Lökositoz', val: leukocytosis, set: setLeukocytosis }
                ].map((item, idx) => (
                  <label key={idx} className="flex items-center gap-2 p-2.5 bg-white border border-[#D5DEE7] rounded-lg cursor-pointer select-none">
                    <input type="checkbox" checked={item.val} onChange={(e) => item.set(e.target.checked)} className="w-4 h-4 accent-[#1B2A41]" />
                    <span className="text-[#3B4E5C]">{item.label}</span>
                  </label>
                ))}
              </div>

              <div className="p-3 bg-white border border-[#D5DEE7] rounded-xl text-[11px] text-[#3B4E5C] leading-relaxed">
                <strong>Önemli Klinik Not:</strong> Negatif Levenson skoru NMS&apos;yi kesinlikle dışlamaz (özellikle ikinci kuşak antipsikotiklerde atipik/afebril formlar görülebilir). Şüphede dopamin blokerleri bekletilip acil hastane değerlendirmesi ve CK/renal/enfeksiyon ayırıcı tanısı yapılmalıdır.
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
              <span>Psikotrop İlişkili Hiponatremi — Glukoz Düzeltmesi ve ODS Güvenlik Sınırları</span>
            </h3>
            <p className="text-xs text-[#566A77] mt-0.5">
              Akut ciddi nörolojik acil (nöbet, koma) ile kronik/süresi belirsiz hiponatremi farklı hız kurallarına tabidir. Serum potasyumu, hacim durumu (övolemik/hipovolemik/hipervolemik), idrar osmolalitesi ve idrar sodyumu değerlendirilmeden otomatik sıvı/salin orderi verilemez.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 bg-[#F7F8F6] p-4 border border-[#D5DEE7] rounded-xl">
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">Ölçülen Na (mEq/L)</label>
              <input type="number" value={serumSodiumRaw} onChange={(e) => setSerumSodiumRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg" />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">Glukoz (mg/dL)</label>
              <input type="number" value={serumGlucoseRaw} onChange={(e) => setSerumGlucoseRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg" />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">Ağırlık (kg)</label>
              <input type="number" value={patientWeightRaw} onChange={(e) => setPatientWeightRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-xs rounded-lg" />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-[#566A77] uppercase font-bold mb-1">Klinik Senaryo</label>
              <select value={hyponatremiaTiming} onChange={(e) => setHyponatremiaTiming(e.target.value as any)} className="w-full px-2.5 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] text-xs font-semibold rounded-lg">
                <option value="chronic_unknown">Kronik / Süresi Belirsiz (&gt;48s)</option>
                <option value="acute_severe">Akut Ağır Semptomatik Acil (Nöbet/Koma)</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 text-xs">
            <select value={patientSex} onChange={(e) => setPatientSex(e.target.value as any)} className="px-3 py-1.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg">
              <option value="male">Erkek (TBW)</option>
              <option value="female">Kadın (TBW)</option>
            </select>
            <select value={patientAgeGroup} onChange={(e) => setPatientAgeGroup(e.target.value as any)} className="px-3 py-1.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg">
              <option value="elderly">Yaşlı (&gt;=65)</option>
              <option value="adult">Erişkin (&lt;65)</option>
            </select>
          </div>

          {hypoError || correctedNaKatz === null ? (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">{hypoError}</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl space-y-1">
                <span className="text-xs font-mono font-bold text-[#566A77] uppercase">Glukoza Göre Düzeltilmiş Na</span>
                <div className="text-2xl font-bold font-mono text-[#0F1C2E]">
                  Katz (1.6): {correctedNaKatz} mEq/L
                </div>
                {serumGlucose !== null && serumGlucose > 400 && (
                  <div className="text-xs font-mono font-bold text-[#724e10]">
                    Hillier (2.4; &gt;400 mg/dL): {correctedNaHillier} mEq/L
                  </div>
                )}
                <p className="text-[11px] text-[#3B4E5C]">Tahmini TBW: {totalBodyWater} L</p>
              </div>

              <div className="md:col-span-2 p-4 bg-[#f6ecd6] border border-[#e6d5ad] text-[#724e10] rounded-xl space-y-1.5 text-xs">
                <strong className="font-mono uppercase block text-[#0F1C2E]">
                  {hyponatremiaTiming === 'acute_severe'
                    ? 'Akut Şiddetli Nörolojik Semptomatik Hiponatremi:'
                    : 'Kronik / Süresi Belirsiz Hiponatremi — ODS Koruma Sınırı:'}
                </strong>
                {hyponatremiaTiming === 'acute_severe' ? (
                  <p className="leading-relaxed">
                    Nöbet, bilinç kapanması veya ciddi nörolojik bulgu varsa hastane acil/yoğun bakım ekibi tarafından erken dönemde 4–6 mEq/L hedefleyen kontrollü acil müdahale protokolü gerekebilir; yine de toplam 24 saatlik artış sınırı aşılıp ODS riski oluşturulmamalıdır.
                  </p>
                ) : (
                  <p className="leading-relaxed">
                    Kronik veya başlangıç zamanı bilinmeyen hiponatremide 24 saatte genellikle <strong>4–6 mEq/L hedef (genel üst sınır &lt;= 8 mEq/L; alkol/malnütrisyon/hipokalemi/ileri karaciğer hastalığı varsa &lt;= 6 mEq/L)</strong> uygulanır. İlaç ve sıvı tedavisi hacim durumu ve potasyum düzeyine göre hastane/hekimce düzenlenir.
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
                <span>AIMS Tardif Diskinezi Tarama — Yalnızca İlk 7 Motor Madde (1–7)</span>
              </h3>
              <p className="text-xs text-[#566A77] mt-0.5">
                Not: Tam 12 maddelik AIMS ölçeğinin Madde 8–10 (global/sıkıntı) ve Madde 11–12 (diş/protez durumu) bu araçta yer almaz; yalnızca ilk 7 vücut bölgesi motor puanı hesaplanır.
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono text-[#566A77] block">Motor Toplam (1–7):</span>
              <span className="text-2xl font-bold font-mono tabular-nums text-[#0F1C2E]">{totalAimsMotorScore} / 28</span>
            </div>
          </div>

          <div className={`p-3.5 border rounded-xl text-xs space-y-1 ${
            isAimsMovementCriteriaMet ? 'bg-[#fdf3f2] border-[#ebcbc8] text-[#8c2d29]' : 'bg-[#E9EEF3] border-[#D5DEE7] text-[#1B2A41]'
          }`}>
            <span className="font-bold block">
              {isAimsMovementCriteriaMet
                ? 'Schooler-Kane Hareket Şiddeti Eşiği Karşılandı (>=2 alanda >=2 VEYA >=1 alanda >=3)'
                : 'Schooler-Kane Hareket Şiddeti Eşiği Karşılanmadı'}
            </span>
            <span className="text-[11px] block leading-relaxed">
              Kesin Tardif Diskinezi tanısı için en az 3 ay (yaşlılarda 1 ay) dopamin reseptör blokörü maruziyeti, kalıcılık ve Huntington, Wilson, akatizi veya diş/protez sorunlarının klinik dışlanması şarttır; tedavi değişikliği yalnızca hekimce kararlaştırılır.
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
              <span>MoCA → Tahmini MMSE İstatistiksel Dönüşüm Kestirimi</span>
            </h3>
            <p className="text-xs text-[#566A77] mt-0.5">
              İstatistiksel regresyon tahmini olup gerçek uygulanmış bir MMSE puanının yerine geçmez; dönüşüm tabloları popülasyona ve eğitim düzeyine göre farklılık gösterir.
            </p>
          </div>

          {mocaError || estimatedMmse === null ? (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] rounded-xl text-xs text-[#8c2d29]">{mocaError}</div>
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 items-stretch">
            <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-2">
              <label className="block text-xs font-mono text-[#566A77] uppercase font-bold">MoCA Puanı (0–30)</label>
              <input type="number" value={mocaRaw} onChange={(e) => setMocaRaw(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#D5DEE7] text-[#0F1C2E] font-mono text-lg font-bold rounded-lg" />
              <span className="text-[11px] text-[#566A77] block">Resmi MoCA uygulamasında &lt;=12 yıl eğitimde +1 puan eklenir (maks 30).</span>
            </div>

            <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl text-center flex flex-col justify-center space-y-1">
              <span className="text-xs font-mono font-bold text-[#566A77] uppercase">Tahmini İstatistiksel MMSE</span>
              <div className="text-4xl font-bold font-mono tabular-nums text-[#1B2A41]">
                ≈ {estimatedMmse ?? '—'} <span className="text-sm font-normal text-[#566A77]">/ 30</span>
              </div>
              <span className="text-[11px] text-[#566A77] font-mono">Gerçek uygulanmış test değildir</span>
            </div>

            <div className="p-4 bg-white border border-[#D5DEE7] rounded-xl space-y-1.5 flex flex-col justify-center">
              <span className="text-xs font-mono font-bold text-[#1B2A41] uppercase block">Klinik Yorum Notu:</span>
              <p className="text-xs text-[#3B4E5C] leading-relaxed">
                MoCA görsel-mekansal ve yürütücü işlevleri daha ayrıntılı taradığı için hafif bilişsel bozuklukta MMSE&apos;ye göre daha erken düşüş gösterebilir. Demans evrelemesi tek başına test puanıyla değil günlük yaşam işlevselliği ve uzman nöropsikiyatrik değerlendirmeyle yapılır.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
