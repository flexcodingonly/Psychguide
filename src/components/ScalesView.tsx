import React, { useState, useMemo, useEffect } from 'react';
import {
  RotateCcw,
  Copy,
  Check,
  ShieldAlert,
  Clock,
  BookOpen,
  Search,
  Layers,
  Filter,
  CheckCircle2,
  BarChart3,
  Lock,
  Info
} from 'lucide-react';
import { SCALES_DATA, SCALE_CATEGORIES } from '../data/scalesData';
import { copyToClipboard } from '../utils/clipboard';
import { normalizeSearchText } from '../utils/searchNormalization';
import { useLanguage } from '../i18n/LanguageContext';
import { ENGLISH_SCALE_TITLES } from '../i18n/enContentMap';
import { getLocalizedScale } from '../i18n/enClinicalData';

const EN_SCALE_CAT_LABELS: Record<string, string> = {
  all: 'All',
  'Çoklu Durum Ölçekleri': 'Multi-Domain',
  'Depresyon Ölçekleri': 'Depression',
  'Anksiyete Ölçekleri': 'Anxiety',
  'Psikoz Ölçekleri': 'Psychosis',
  'Obsesif Kompulsif Bozukluk (OKB) Ölçekleri': 'OCD',
  'Travma Ölçekleri': 'Trauma & Dissociation',
  'Bağımlılık Ölçekleri': 'Addiction',
  'Şema Ölçekleri': 'Schema Therapy',
  'Bilişsel Değerlendirme Ölçekleri': 'Cognitive / Thought',
  'DEHB Ölçekleri': 'ADHD',
  'Mani Ölçekleri': 'Mania / Bipolar',
  'Cinsel İşlev Ölçekleri': 'Sexual Function',
  'Kişilik Ölçekleri': 'Personality Disorders'
};

interface ScalesViewProps {
  selectedScaleId?: string;
}

const CGI_S_LABELS: Record<number, string> = {
  1: 'Normal, hiç hasta değil',
  2: 'Sınırda ruhsal rahatsızlık',
  3: 'Hafif derecede hasta',
  4: 'Orta derecede hasta',
  5: 'Belirgin derecede hasta',
  6: 'Ağır derecede hasta',
  7: 'En ağır derecede hastalar arasında'
};

const CGI_I_LABELS: Record<number, string> = {
  1: 'Çok fazla düzeldi (tedavi başlangıcına göre)',
  2: 'Belirgin düzeldi',
  3: 'Minimal düzeldi',
  4: 'Değişiklik yok',
  5: 'Minimal kötüleşti',
  6: 'Belirgin kötüleşti',
  7: 'Çok fazla kötüleşti'
};

const CGI_S_LABELS_EN: Record<number, string> = {
  1: 'Normal, not at all ill',
  2: 'Borderline mentally ill',
  3: 'Mildly ill',
  4: 'Moderately ill',
  5: 'Markedly ill',
  6: 'Severely ill',
  7: 'Among the most extremely ill patients'
};

const CGI_I_LABELS_EN: Record<number, string> = {
  1: 'Very much improved (since baseline)',
  2: 'Much improved',
  3: 'Minimally improved',
  4: 'No change',
  5: 'Minimally worse',
  6: 'Much worse',
  7: 'Very much worse'
};

export const ScalesView: React.FC<ScalesViewProps> = ({ selectedScaleId }) => {
  const { isEn, lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeScaleId, setActiveScaleId] = useState<string>(
    selectedScaleId || SCALES_DATA[0].id
  );

  useEffect(() => {
    if (selectedScaleId) {
      setActiveScaleId(selectedScaleId);
    }
  }, [selectedScaleId]);

  const [answers, setAnswers] = useState<Record<string, Record<number, number>>>({});
  const [copied, setCopied] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: SCALES_DATA.length };
    SCALES_DATA.forEach(scale => {
      counts[scale.category] = (counts[scale.category] || 0) + 1;
    });
    return counts;
  }, []);

  const filteredScales = useMemo(() => {
    const q = normalizeSearchText(searchQuery);
    return SCALES_DATA.filter(scale => {
      const matchesCategory = selectedCategory === 'all' || scale.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!q) return true;
      const enTitle = ENGLISH_SCALE_TITLES[scale.id] || '';
      return (
        normalizeSearchText(scale.code).includes(q) ||
        normalizeSearchText(scale.name).includes(q) ||
        normalizeSearchText(enTitle).includes(q) ||
        normalizeSearchText(scale.officialName).includes(q) ||
        normalizeSearchText(scale.targetCondition).includes(q) ||
        normalizeSearchText(scale.description).includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  const activeScale = useMemo(() => {
    const found = SCALES_DATA.find(s => s.id === activeScaleId) || filteredScales[0] || SCALES_DATA[0];
    return getLocalizedScale(found, lang);
  }, [activeScaleId, filteredScales, lang]);

  const getScaleTitle = (s: typeof activeScale) =>
    isEn ? (ENGLISH_SCALE_TITLES[s.id] || s.officialName || s.name) : s.name;

  const scaleAnswers = answers[activeScale.id] || {};
  const isScoringEnabled = activeScale.scoringEnabled && activeScale.scoringMode !== 'disabled';

  const handleSelectOption = (questionIndex: number, score: number) => {
    if (!isScoringEnabled) return;
    setAnswers(prev => ({
      ...prev,
      [activeScale.id]: {
        ...(prev[activeScale.id] || {}),
        [questionIndex]: score
      }
    }));
  };

  const handleResetScale = () => {
    setAnswers(prev => ({
      ...prev,
      [activeScale.id]: {}
    }));
  };

  const totalQuestionsCount = activeScale.questions.length;
  const answeredCount = isScoringEnabled ? Object.keys(scaleAnswers).length : 0;
  const completionPercentage =
    isScoringEnabled && totalQuestionsCount > 0
      ? Math.round((answeredCount / totalQuestionsCount) * 100)
      : 0;

  const isComplete =
    isScoringEnabled &&
    (activeScale.scoringMode === 'cgi_dual'
      ? answeredCount >= 1
      : answeredCount === totalQuestionsCount);

  const unansweredIndices = activeScale.questions
    .map((q, idx) => (scaleAnswers[idx] === undefined ? q.id : null))
    .filter((n): n is number => n !== null);

  // Compute validated psychometric output ONLY when scoringEnabled & rule satisfied
  const computedResult = useMemo(() => {
    if (!isScoringEnabled || !isComplete) {
      return null;
    }

    if (activeScale.scoringMode === 'sum') {
      const vals = activeScale.questions.map((_, idx) => scaleAnswers[idx] ?? 0);
      const total = vals.reduce((s, v) => s + v, 0);
      const matched = activeScale.interpretation.find(
        r => total >= r.minScore && total <= r.maxScore
      );
      return {
        primaryLabel: isEn ? 'Total Score' : 'Toplam Puan',
        primaryDisplay: `${total}`,
        numericForRange: total,
        detailLine: undefined as string | undefined,
        matchedRange: matched
      };
    }

    if (activeScale.scoringMode === 'asrs_part_a') {
      // WHO ASRS-v1.1 Part A shaded box criteria: Q1-3 >= 2, Q4-6 >= 3
      let shadedCount = 0;
      const shadedItems: number[] = [];
      activeScale.questions.forEach((q, idx) => {
        const val = scaleAnswers[idx] ?? 0;
        const threshold = q.id <= 3 ? 2 : 3;
        if (val >= threshold) {
          shadedCount += 1;
          shadedItems.push(q.id);
        }
      });
      const matched = activeScale.interpretation.find(
        r => shadedCount >= r.minScore && shadedCount <= r.maxScore
      );
      return {
        primaryLabel: isEn ? 'WHO Shaded Boxes' : 'DSÖ Gölgeli Kutu Sayısı',
        primaryDisplay: `${shadedCount} / 6`,
        numericForRange: shadedCount,
        detailLine:
          shadedItems.length > 0
            ? isEn
              ? `Items meeting threshold: #${shadedItems.join(', #')} (Q1–3 >=2; Q4–6 >=3)`
              : `Eşik üstü maddeler: #${shadedItems.join(', #')} (M1–3 >=2; M4–6 >=3)`
            : isEn
              ? 'No items met shaded threshold (Q1–3 >=2; Q4–6 >=3)'
              : 'Hiçbir maddede gölgeli eşik aşılmadı (M1–3 >=2; M4–6 >=3)',
        matchedRange: matched
      };
    }

    if (activeScale.scoringMode === 'asex_criteria') {
      // McGahuey 2000 3-way criteria: Total >= 19 OR any item >= 5 OR >=3 items >= 4
      const vals = activeScale.questions.map((_, idx) => scaleAnswers[idx] ?? 0);
      const total = vals.reduce((s, v) => s + v, 0);
      const maxItem = Math.max(...vals);
      const gte4Count = vals.filter(v => v >= 4).length;
      const isPositive = total >= 19 || maxItem >= 5 || gte4Count >= 3;
      const flagValue = isPositive ? 1 : 0;
      const matched = activeScale.interpretation.find(
        r => flagValue >= r.minScore && flagValue <= r.maxScore
      );
      return {
        primaryLabel: isEn ? 'ASEX Total (5–30)' : 'ACYÖ / ASEX Toplam (5–30)',
        primaryDisplay: `${total}`,
        numericForRange: flagValue,
        detailLine: isEn
          ? `Highest item: ${maxItem}/6 | Items >=4: ${gte4Count}/5 | Screen: ${isPositive ? 'POSITIVE' : 'NEGATIVE'}`
          : `En yüksek madde: ${maxItem}/6 | >=4 puan madde sayısı: ${gte4Count}/5 | Ölçüt: ${
              isPositive ? 'POZİTİF' : 'NEGATİF'
            }`,
        matchedRange: matched
      };
    }

    if (activeScale.scoringMode === 'cgi_dual') {
      const cgiS = scaleAnswers[0];
      const cgiI = scaleAnswers[1];
      const parts: string[] = [];
      if (cgiS !== undefined) parts.push(`CGI-S: ${cgiS}/7`);
      if (cgiI !== undefined) parts.push(`CGI-I: ${cgiI}/7`);
      const refScore = cgiS ?? cgiI ?? 1;
      const matched = activeScale.interpretation.find(
        r => refScore >= r.minScore && refScore <= r.maxScore
      );
      return {
        primaryLabel: isEn ? 'Separate Subscale Scores (Not Summed)' : 'Ayrı Alt Ölçek Puanları (Toplanmaz)',
        primaryDisplay: parts.join(' | '),
        numericForRange: refScore,
        detailLine: isEn
          ? [
              cgiS !== undefined ? `Severity (CGI-S ${cgiS}/7): ${CGI_S_LABELS_EN[cgiS]}` : 'CGI-S not scored',
              cgiI !== undefined ? `Improvement (CGI-I ${cgiI}/7): ${CGI_I_LABELS_EN[cgiI]}` : 'CGI-I not scored'
            ].join(' • ')
          : [
              cgiS !== undefined ? `Şiddet (CGI-S ${cgiS}): ${CGI_S_LABELS[cgiS]}` : 'CGI-S işaretlenmedi',
              cgiI !== undefined ? `İyileşme (CGI-I ${cgiI}): ${CGI_I_LABELS[cgiI]}` : 'CGI-I (bazale göre izlem) işaretlenmedi'
            ].join(' • '),
        matchedRange: matched
      };
    }

    return null;
  }, [activeScale, isComplete, isScoringEnabled, scaleAnswers, isEn]);

  // Immediate early safety alerts (triggered even before all items are completed)
  const triggeredSafetyAlerts = useMemo(() => {
    const alerts: { questionId: number; value: number; message: string }[] = [];
    if (isScoringEnabled && activeScale.safetyAlertQuestionIds?.length) {
      activeScale.questions.forEach((q, idx) => {
        if (activeScale.safetyAlertQuestionIds?.includes(q.id)) {
          const val = scaleAnswers[idx];
          if (val !== undefined && val > 0) {
            alerts.push({
              questionId: q.id,
              value: val,
              message:
                activeScale.safetyAlertMessage ||
                (isEn
                  ? 'Self-harm or suicidal ideation endorsed; immediate clinician-led psychosocial safety assessment is required.'
                  : 'Kendine zarar verme veya intihar düşüncesi bildirilmiştir; acil klinik güvenlik değerlendirmesi gerekir.')
            });
          }
        }
      });
    }
    return alerts;
  }, [activeScale, isScoringEnabled, scaleAnswers, isEn]);

  const handleCopyResult = async () => {
    if (!isScoringEnabled || !computedResult) return;

    let criticalAlerts = '';
    if (triggeredSafetyAlerts.length > 0) {
      criticalAlerts =
        (isEn ? '\n⚠️ SAFETY ALERT:\n' : '\n⚠️ GÜVENLİK UYARISI:\n') +
        triggeredSafetyAlerts
          .map(a => `• #${a.questionId} (${a.value}): ${a.message}`)
          .join('\n') +
        '\n';
    }

    const text = isEn
      ? `=== PSYCHIATRIC SCREENING / SCALE SUMMARY ===\n` +
        `Scale: [${activeScale.code}] ${activeScale.officialName}\n` +
        `Version: ${activeScale.officialVersion}\n` +
        `Administration: ${activeScale.administrationType} | Timeframe: ${activeScale.timeframe}\n` +
        `Items Answered: ${answeredCount} / ${activeScale.questions.length}\n` +
        `Result (${computedResult.primaryLabel}): ${computedResult.primaryDisplay}\n` +
        (computedResult.detailLine ? `Criteria Detail: ${computedResult.detailLine}\n` : '') +
        `Severity Tier: ${computedResult.matchedRange?.severity || 'Screening'}\n` +
        `Clinical Note: ${computedResult.matchedRange?.actionAdvice || ''}\n` +
        criticalAlerts +
        `Limitations: ${activeScale.limitations.join(' ')}\n` +
        `Reference: ${activeScale.reference}\n` +
        `Timestamp: ${new Date().toLocaleString('en-US')}\n` +
        `Mandatory Notice: Informational screening aid only; does not establish a diagnosis or prescribe treatment. Physician clinical verification is required.`
      : `=== PSİKİYATRİK TARAMA / ÖLÇEK DEĞERLENDİRME NOTU ===\n` +
        `Ölçek: [${activeScale.code}] ${activeScale.officialName}\n` +
        `Sürüm / Form: ${activeScale.officialVersion}\n` +
        `Uygulama Türü: ${activeScale.administrationType} | Zaman Penceresi: ${activeScale.timeframe}\n` +
        `Cevaplanan Madde: ${answeredCount} / ${activeScale.questions.length}\n` +
        `Sonuç (${computedResult.primaryLabel}): ${computedResult.primaryDisplay}\n` +
        (computedResult.detailLine ? `Ölçüt Detayı: ${computedResult.detailLine}\n` : '') +
        `Özet Yorum: ${computedResult.matchedRange?.severity || 'Değerlendirme'}\n` +
        `Klinik Not: ${computedResult.matchedRange?.actionAdvice || ''}\n` +
        criticalAlerts +
        `Kısıtlılıklar: ${activeScale.limitations.join(' ')}\n` +
        `Kaynak: ${activeScale.reference}\n` +
        `Tarih / Saat: ${new Date().toLocaleString('tr-TR')}\n` +
        `Zorunlu Uyarı: Bu çıktı yalnızca bilgilendirme ve tarama destek amaçlıdır; tek başına tanı koydurmaz, tedavi önermez. Klinik doğrulama hekim sorumluluğundadır.`;

    await copyToClipboard(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-5 pb-24 lg:pb-8">
      {/* Section 18 Mandatory Scale Governance Disclaimer */}
      <div className="p-4 bg-[#f6ecd6] border border-[#e6d5ad] rounded-2xl flex items-start gap-3 text-xs text-[#724e10]">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#724e10]" />
        <div className="space-y-1 leading-relaxed">
          <p className="font-bold text-[#0F1C2E]">
            {isEn ? 'Psychometric & Clinical Screening Notice' : 'Ölçek ve Psikometrik Değerlendirme Uyarısı'}
          </p>
          <p>
            {isEn
              ? 'These instruments support structured screening and do not establish a clinical diagnosis alone. Open-access complete forms (PHQ-9, GAD-7, EPDS, FTND, WHO ASRS Part A, CGI) are scored only when required items are completed; copyrighted or abbreviated reference instruments remain in informational mode with scoring disabled.'
              : 'Buradaki ölçekler bilgilendirme ve ön değerlendirme desteği sunar; tek başına tanı koymaz. Tam ve açık erişimli formlar (PHQ-9, GAD-7, EDSDÖ/EPDS, FNBT, WHO ASRS Bölüm A, CGI) yalnızca tüm gerekli maddeler tamamlandığında puanlanır; eksik maddeli, özetlenmiş veya telif hakkı korumalı ölçeklerde puan üretimi, kesme önerisi ve epikriz aktarımı klinik güvenlik nedeniyle kapalıdır.'}
          </p>
        </div>
      </div>

      {/* Quick Search Bar */}
      <div className="border border-[#D5DEE7] bg-white px-4 py-3 rounded-2xl flex items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#566A77] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isEn
                ? 'Search scale name or code (e.g., PHQ-9, GAD-7, ASRS, CGI, BFCRS, PANSS, ASEX)...'
                : 'Ölçek adı, kod (örn: PHQ-9, GAD-7, ASRS, CGI, BFCRS, PANSS, ASEX), hastalık veya anahtar kelime ara...'
            }
            className="w-full pl-9 pr-4 py-2.5 bg-[#F7F8F6] border border-[#d6dedb] text-xs sm:text-sm text-[#0F1C2E] placeholder-[#5E6E7E] rounded-xl focus:outline-none focus:border-[#1B2A41] transition-colors"
          />
        </div>
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="px-3.5 py-2.5 text-xs font-medium text-[#3B4E5C] hover:text-[#1B2A41] bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl cursor-pointer transition-colors"
          >
            {isEn ? 'Clear' : 'Temizle'}
          </button>
        )}
      </div>

      {/* Category Tabs */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-mono text-[#566A77] uppercase tracking-wider px-1">
          <Filter className="w-3.5 h-3.5 text-[#1B2A41]" />
          <span>{isEn ? 'Domain Filters' : 'Kategorik Filtreler'}</span>
        </div>

        <div className="flex gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap bg-[#F7F8F6] p-1.5 border border-[#D5DEE7] scrollbar-none rounded-xl touch-pan-x">
          {SCALE_CATEGORIES.map(cat => {
            const count = categoryCounts[cat.id] || 0;
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border rounded-lg shrink-0 select-none ${
                  isSelected
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-transparent border-transparent text-[#3B4E5C] hover:text-[#1B2A41] hover:bg-white/80'
                }`}
              >
                <span>{isEn ? (EN_SCALE_CAT_LABELS[cat.id] || cat.shortLabel) : cat.shortLabel}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded font-mono tabular-nums ${
                    isSelected ? 'bg-white/15 text-white' : 'bg-[#D5DEE7] text-[#0F1C2E]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scale Selector Horizontal Buttons */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-[#566A77] px-1 font-mono">
          <span className="flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#1B2A41]" />
            <span>
              {isEn
                ? `Available Scales (${filteredScales.length})`
                : `Listelenen Ölçekler (${filteredScales.length})`}
            </span>
          </span>
          {searchQuery && (
            <span className="text-[#1B2A41] font-semibold text-[11px]">
              {isEn ? `Results for "${searchQuery}"` : `"${searchQuery}" için sonuçlar`}
            </span>
          )}
        </div>

        <div className="flex gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap bg-white p-2 border border-[#D5DEE7] scrollbar-none rounded-xl touch-pan-x">
          {filteredScales.map((scale) => {
            const isActive = scale.id === activeScale.id;
            const hasAnswers =
              scale.scoringEnabled &&
              answers[scale.id] &&
              Object.keys(answers[scale.id]).length > 0;
            return (
              <button
                key={scale.id}
                type="button"
                onClick={() => setActiveScaleId(scale.id)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border rounded-lg shrink-0 select-none ${
                  isActive
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : hasAnswers
                    ? 'text-[#1B2A41] bg-[#E9EEF3] border-[#D5DEE7] font-bold'
                    : 'text-[#3B4E5C] hover:text-[#1B2A41] hover:bg-[#F7F8F6] bg-[#F7F8F6] border-[#D5DEE7]'
                }`}
              >
                {!scale.scoringEnabled && (
                  <Lock className={`w-3 h-3 ${isActive ? 'text-white/80' : 'text-[#566A77]'}`} />
                )}
                <span className="font-mono">{scale.code}</span>
                <span className={`hidden md:inline font-normal ${isActive ? 'text-white/75' : 'text-[#566A77]'}`}>
                  ({(isEn ? getScaleTitle(scale) : scale.targetCondition).slice(0, 24)}...)
                </span>
                {hasAnswers && (
                  <span
                    className={`text-[10px] font-mono ${isActive ? 'text-[#cde2da]' : 'text-[#1B2A41]'}`}
                    title={isEn ? 'Answered' : 'Cevaplandı'}
                  >
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Master Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column */}
        <div className="lg:col-span-8 bg-white border border-[#D5DEE7] p-5 sm:p-6 space-y-6 rounded-2xl">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between border-b border-[#D5DEE7] pb-5 gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {selectedScaleId ? (
                  <h1 className="text-xl sm:text-2xl font-bold text-[#0F1C2E] font-serif">{getScaleTitle(activeScale)}</h1>
                ) : (
                  <h2 className="text-xl sm:text-2xl font-bold text-[#0F1C2E] font-serif">{getScaleTitle(activeScale)}</h2>
                )}
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] rounded-md">
                  {activeScale.code}
                </span>
                <span
                  className={`text-xs font-mono font-bold px-2.5 py-0.5 border rounded-md ${
                    isScoringEnabled
                      ? 'bg-[#eef6f2] text-[#1f5c41] border-[#b7dcc8]'
                      : 'bg-[#f6ecd6] text-[#724e10] border-[#e6d5ad]'
                  }`}
                >
                  {isScoringEnabled
                    ? isEn ? 'Active Screening Form' : 'Aktif Tarama Formu'
                    : isEn ? 'Informational Mode (Scoring Disabled)' : 'Bilgilendirme Modu (Puanlama Kapalı)'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#3B4E5C] mt-2 leading-relaxed">{activeScale.description}</p>

              <div className="flex flex-wrap items-center gap-4 mt-3 text-xs font-medium text-[#566A77]">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#1B2A41]" />
                  <span>{isEn ? 'Timeframe:' : 'Pencere:'} <strong className="text-[#0F1C2E]">{activeScale.timeframe}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BarChart3 className="w-3.5 h-3.5 text-[#1B2A41]" />
                  <span>{isEn ? 'Official Items:' : 'Resmi Madde Sayısı:'} <strong className="text-[#0F1C2E]">{activeScale.officialItemCount}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span>{isEn ? 'Administration:' : 'Uygulama:'} <strong className="text-[#0F1C2E]">{activeScale.administrationType}</strong></span>
                </div>
              </div>
            </div>

            {isScoringEnabled && (
              <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setShowResetModal(true)}
                  className="flex items-center gap-1.5 text-xs font-medium text-[#3B4E5C] hover:text-[#1B2A41] bg-[#F7F8F6] border border-[#D5DEE7] px-3 py-2 rounded-xl transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Reset' : 'Sıfırla'}</span>
                </button>
              </div>
            )}
          </div>

          {/* Psychometric Metadata Box (Always Shown) */}
          <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl space-y-2 text-xs text-[#3B4E5C]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div><strong className="text-[#0F1C2E]">{isEn ? 'Original Instrument:' : 'Orijinal Ölçek:'}</strong> {activeScale.officialName}</div>
              <div><strong className="text-[#0F1C2E]">{isEn ? 'Official Version:' : 'Resmi Sürüm:'}</strong> {activeScale.officialVersion}</div>
              <div><strong className="text-[#0F1C2E]">{isEn ? 'Target Population:' : 'Hedef Popülasyon:'}</strong> {activeScale.targetPopulation}</div>
              <div><strong className="text-[#0F1C2E]">{isEn ? 'Age Range:' : 'Yaş Aralığı:'}</strong> {activeScale.ageRange}</div>
              <div><strong className="text-[#0F1C2E]">{isEn ? 'TR Form Status:' : 'Türkçe Form Durumu:'}</strong> {activeScale.turkishFormStatus}</div>
              <div><strong className="text-[#0F1C2E]">{isEn ? 'Missing-Item Rule:' : 'Eksik Madde Kuralı:'}</strong> {activeScale.missingItemRule}</div>
            </div>
            <div><strong className="text-[#0F1C2E]">{isEn ? 'Validation Reference:' : 'Türkçe Geçerlik / Güvenirlik:'}</strong> {activeScale.turkishValidationRef}</div>
            <div><strong className="text-[#0F1C2E]">{isEn ? 'Copyright / License Note:' : 'Telif / Kullanım İzni Notu:'}</strong> {activeScale.licenseNote}</div>
            {activeScale.limitations.length > 0 && (
              <div className="pt-1 border-t border-[#D5DEE7]">
                <strong className="text-[#0F1C2E] block mb-1">
                  {isEn ? 'Clinical & Psychometric Limitations:' : 'Klinik & Psikometrik Sınırlılıklar:'}
                </strong>
                <ul className="list-disc pl-4 space-y-0.5">
                  {activeScale.limitations.map((lim, i) => (
                    <li key={i}>{lim}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Early Immediate Safety Alerts (even when form is incomplete) */}
          {triggeredSafetyAlerts.map((alert) => (
            <div key={alert.questionId} className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] text-[#8c2d29] space-y-1.5 rounded-2xl">
              <div className="flex items-center gap-1.5 font-bold text-xs text-[#8c2d29]">
                <ShieldAlert className="w-4 h-4 text-[#8c2d29] shrink-0" />
                <span>
                  {isEn
                    ? `URGENT SAFETY ALERT (Item #${alert.questionId} — Score: ${alert.value})`
                    : `ACİL GÜVENLİK ALARMI (Madde #${alert.questionId} — Puan: ${alert.value})`}
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#6b221e]">{alert.message}</p>
            </div>
          ))}

          {/* Informational Safety Notice on Disabled Self-Harm/Crisis Scales */}
          {!isScoringEnabled && activeScale.safetyAlertMessage && (
            <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] text-[#8c2d29] space-y-1.5 rounded-2xl">
              <div className="flex items-center gap-1.5 font-bold text-xs text-[#8c2d29]">
                <ShieldAlert className="w-4 h-4 text-[#8c2d29] shrink-0" />
                <span>{isEn ? 'CLINICAL SAFETY NOTICE' : 'KLİNİK GÜVENLİK UYARISI'}</span>
              </div>
              <p className="text-xs leading-relaxed text-[#6b221e]">{activeScale.safetyAlertMessage}</p>
            </div>
          )}

          {isScoringEnabled ? (
            <>
              {/* Progress Indicator */}
              <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-2.5">
                <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                  <span className="font-bold text-[#0F1C2E] flex items-center gap-1.5">
                    <CheckCircle2 className={`w-4 h-4 ${isComplete ? 'text-[#1B2A41]' : 'text-[#566A77]'}`} />
                    <span>
                      {isEn
                        ? `Completion: ${answeredCount} / ${totalQuestionsCount} Items (${completionPercentage}%)`
                        : `Tamamlanma Durumu: ${answeredCount} / ${totalQuestionsCount} Madde (%${completionPercentage})`}
                    </span>
                  </span>
                  <span className={`text-[11px] font-bold ${isComplete ? 'text-[#1B2A41]' : 'text-[#724e10]'}`}>
                    {isComplete
                      ? activeScale.scoringMode === 'cgi_dual'
                        ? isEn ? 'Subscale Scored' : 'Alt Ölçek Değerlendirildi'
                        : isEn ? 'All Items Answered' : 'Tüm Maddeler Yanıtlandı'
                      : isEn ? `${totalQuestionsCount - answeredCount} Items Remaining` : `${totalQuestionsCount - answeredCount} Madde Eksik`}
                  </span>
                </div>

                <div className="w-full h-2 bg-[#D5DEE7] rounded-full overflow-hidden">
                  <div
                    className="h-full transition-all duration-300 bg-[#1B2A41]"
                    style={{ width: `${completionPercentage}%` }}
                  />
                </div>

                {unansweredIndices.length > 0 && activeScale.scoringMode !== 'cgi_dual' && (
                  <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-[#566A77]">
                    <span className="font-mono font-bold text-[#3B4E5C]">
                      {isEn ? 'Remaining items for scoring:' : 'Puanlama için kalan maddeler:'}
                    </span>
                    {unansweredIndices.map(num => (
                      <span key={num} className="px-1.5 py-0.5 bg-[#f6ecd6] text-[#724e10] border border-[#e6d5ad] rounded font-mono font-bold">
                        #{num}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Active Questions List */}
              <div className="space-y-4">
                {activeScale.questions.map((q, qIdx) => {
                  const selectedValue = scaleAnswers[qIdx];
                  return (
                    <div
                      key={q.id}
                      className={`p-4 sm:p-5 border transition-colors rounded-2xl ${
                        selectedValue !== undefined
                          ? 'bg-[#E9EEF3]/70 border-[#D5DEE7]'
                          : 'bg-white border-[#D5DEE7]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-3.5">
                        <p className="text-sm font-semibold text-[#0F1C2E] leading-snug">
                          <span className="text-[#1B2A41] font-mono font-bold mr-1.5 tabular-nums">
                            {q.id}.
                          </span>
                          {q.text}
                        </p>
                        {q.subscale && (
                          <span className="text-[11px] font-mono px-2 py-0.5 bg-[#F7F8F6] text-[#3B4E5C] border border-[#D5DEE7] shrink-0 rounded-md">
                            {q.subscale}
                          </span>
                        )}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                        {q.options.map((opt) => {
                          const isSelected = selectedValue === opt.value;
                          return (
                            <button
                              key={`${q.id}-${opt.label}-${opt.value}`}
                              type="button"
                              onClick={() => handleSelectOption(qIdx, opt.value)}
                              className={`min-h-[44px] p-3 text-xs font-medium border text-left sm:text-center transition-colors cursor-pointer rounded-xl flex sm:flex-col items-center justify-between sm:justify-center gap-1 ${
                                isSelected
                                  ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-bold'
                                  : 'bg-white text-[#0F1C2E] border-[#D5DEE7] hover:bg-[#F7F8F6]'
                              }`}
                            >
                              <span className="text-xs leading-tight">{opt.label}</span>
                              <span
                                className={`text-[10px] font-mono tabular-nums ${
                                  isSelected ? 'text-white/80 font-semibold' : 'text-[#566A77]'
                                }`}
                              >
                                ({opt.value} {isEn ? 'pts' : 'puan'})
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            /* Disabled / Informational-Only Scale View */
            <div className="space-y-4">
              <div className="p-5 bg-[#f6ecd6] border border-[#e6d5ad] rounded-2xl space-y-2 text-xs text-[#724e10]">
                <div className="flex items-center gap-2 font-bold text-[#0F1C2E] text-sm">
                  <Lock className="w-4 h-4 text-[#724e10] shrink-0" />
                  <span>
                    {isEn
                      ? 'Interactive Scoring Temporarily Disabled for This Scale'
                      : 'Bu Ölçek İçin İnteraktif Puanlama Geçici Olarak Devre Dışıdır'}
                  </span>
                </div>
                <p className="leading-relaxed text-[#3B4E5C]">
                  {activeScale.disabledReason}
                </p>
                <p className="leading-relaxed font-medium text-[#724e10]">
                  {isEn
                    ? 'Cutoff scores, automated clinical prompts, and copyable summary notes are not generated for abbreviated, unvalidated, or copyrighted forms. Official full forms and licensing clearance are required.'
                    : 'Eksik maddeli, telifli veya doğrulanmamış formlardan kesme puanı, otomatik klinik karar veya epikriz notu üretilmez. Resmi değerlendirme için onaylı Türkçe tam form ve kullanım izni gereklidir.'}
                </p>
              </div>

              <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl space-y-3">
                {selectedScaleId ? (
                  <h2 className="text-xs font-mono font-bold uppercase text-[#1B2A41]">
                    {isEn
                      ? 'Scale Structure & Domain Overview (Non-Scored Reference)'
                      : 'Ölçek Yapısı & Alan Özeti (Puanlanmaz Bilgilendirme)'}
                  </h2>
                ) : (
                  <h3 className="text-xs font-mono font-bold uppercase text-[#1B2A41]">
                    {isEn
                      ? 'Scale Structure & Domain Overview (Non-Scored Reference)'
                      : 'Ölçek Yapısı & Alan Özeti (Puanlanmaz Bilgilendirme)'}
                  </h3>
                )}
                <div className="space-y-2">
                  {activeScale.questions.map((q) => (
                    <div key={q.id} className="p-3 bg-white border border-[#D5DEE7] rounded-xl text-xs text-[#3B4E5C]">
                      <span className="font-mono font-bold text-[#1B2A41] mr-1.5">•</span>
                      <span>{q.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <div className="pt-4 text-xs text-[#566A77] border-t border-[#D5DEE7] space-y-1 font-mono">
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
              <span>{isEn ? 'Primary Reference:' : 'Birincil Kaynak:'} {activeScale.reference}</span>
            </div>
            {activeScale.references.length > 0 && (
              <ul className="pl-5 list-disc text-[11px] font-sans text-[#566A77]">
                {activeScale.references.map((ref, idx) => (
                  <li key={idx}>{ref}</li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
          <div className="bg-white border border-[#D5DEE7] p-5 sm:p-6 space-y-5 rounded-2xl">
            <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1B2A41] font-mono">
                {isScoringEnabled
                  ? isEn ? 'Scoring & Summary' : 'Puanlama & Klinik Özet'
                  : isEn ? 'Psychometric Status' : 'Psikometrik Durum'}
              </span>
              <span className="text-xs font-mono tabular-nums px-2 py-0.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] rounded-md">
                {isScoringEnabled ? `${answeredCount}/${totalQuestionsCount} ${isEn ? 'Items' : 'Madde'}` : isEn ? 'Info Only' : 'Salt Bilgi'}
              </span>
            </div>

            {isScoringEnabled ? (
              <>
                <div className="p-5 bg-[#E9EEF3] border border-[#D5DEE7] text-center space-y-1.5 rounded-2xl">
                  <span className="text-xs font-mono font-bold text-[#3B4E5C] uppercase tracking-wider">
                    {computedResult ? computedResult.primaryLabel : (isEn ? 'Awaiting Completion' : 'Tamamlanma Bekleniyor')}
                  </span>
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#1B2A41] font-mono tabular-nums tracking-tight">
                    {computedResult ? computedResult.primaryDisplay : '—'}
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-[#0F1C2E]">
                    {computedResult
                      ? computedResult.matchedRange?.severity
                      : activeScale.scoringMode === 'cgi_dual'
                      ? isEn ? 'Select CGI-S and/or CGI-I (not summed)' : 'CGI-S ve/veya CGI-I seçiniz (toplanmaz)'
                      : isEn ? `Complete ${totalQuestionsCount - answeredCount} remaining items for score` : `Sonuç için kalan ${totalQuestionsCount - answeredCount} maddeyi yanıtlayınız`}
                  </p>
                  {computedResult?.detailLine && (
                    <p className="text-[11px] text-[#3B4E5C] pt-1 leading-relaxed">
                      {computedResult.detailLine}
                    </p>
                  )}
                </div>

                {computedResult?.matchedRange && (
                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="font-bold text-[#566A77] block mb-1 font-mono text-[10px] uppercase">
                        {isEn ? 'Screening Tier:' : 'Tarama Düzeyi:'}
                      </span>
                      <p className="text-[#0F1C2E] leading-relaxed bg-[#F7F8F6] p-3 border border-[#D5DEE7] rounded-xl">
                        {computedResult.matchedRange.severity}
                      </p>
                    </div>

                    <div>
                      <span className="font-bold text-[#1B2A41] block mb-1 font-mono text-[10px] uppercase">
                        {isEn ? 'Clinical Note (Not a Diagnosis):' : 'Klinik Not (Tanı Yerine Geçmez):'}
                      </span>
                      <p className="text-[#0F1C2E] leading-relaxed bg-[#E9EEF3] p-3.5 border border-[#D5DEE7] font-medium rounded-xl">
                        {computedResult.matchedRange.actionAdvice}
                      </p>
                    </div>
                  </div>
                )}

                <div className="border-t border-[#D5DEE7] pt-3.5">
                  <span className="text-[11px] font-bold text-[#566A77] uppercase tracking-wider block mb-2 font-mono">
                    {activeScale.scoringMode === 'asrs_part_a'
                      ? isEn ? 'WHO Shaded-Box Threshold:' : 'DSÖ Gölgeli Kutu Eşiği:'
                      : activeScale.scoringMode === 'asex_criteria'
                      ? isEn ? 'McGahuey (2000) Criteria:' : 'McGahuey (2000) Ölçütleri:'
                      : activeScale.scoringMode === 'cgi_dual'
                      ? isEn ? 'CGI Subscale Guide:' : 'CGI Alt Ölçek Rehberi:'
                      : isEn ? 'Cutoff Scores & Ranges:' : 'Kesme Puanları & Aralıklar:'}
                  </span>
                  <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                    {activeScale.interpretation.map((range, idx) => {
                      const isCurrent =
                        computedResult &&
                        computedResult.numericForRange >= range.minScore &&
                        computedResult.numericForRange <= range.maxScore;
                      return (
                        <div
                          key={idx}
                          className={`px-3 py-1.5 text-[11px] flex items-center justify-between gap-2 rounded-lg transition-colors ${
                            isCurrent
                              ? 'bg-[#1B2A41] text-white font-bold'
                              : 'text-[#3B4E5C] bg-[#F7F8F6]'
                          }`}
                        >
                          <span className="font-mono tabular-nums shrink-0">
                            {activeScale.scoringMode === 'asex_criteria'
                              ? range.minScore === 1
                                ? isEn ? 'Positive:' : 'Pozitif:'
                                : isEn ? 'Negative:' : 'Negatif:'
                              : `${range.minScore}–${range.maxScore}:`}
                          </span>
                          <span className="font-medium truncate" title={range.severity}>
                            {range.severity}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyResult}
                  disabled={!computedResult}
                  className={`w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold transition-colors rounded-xl ${
                    computedResult
                      ? 'bg-[#1B2A41] hover:bg-[#0F1C2E] text-white cursor-pointer'
                      : 'bg-[#E9EEF3] text-[#566A77] cursor-not-allowed'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-white" />
                      <span>{isEn ? 'Screening Summary Copied' : 'Tarama Notu Kopyalandı'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>
                        {computedResult
                          ? isEn ? 'Copy Validated Summary' : 'Doğrulanmış Özeti Kopyala'
                          : isEn ? 'Complete All Items First' : 'Önce Tüm Maddeleri Tamamlayın'}
                      </span>
                    </>
                  )}
                </button>
              </>
            ) : (
              /* Disabled right panel */
              <div className="space-y-4">
                <div className="p-5 bg-[#F7F8F6] border border-[#D5DEE7] text-center space-y-2 rounded-2xl">
                  <Lock className="w-6 h-6 text-[#724e10] mx-auto" />
                  <p className="text-sm font-bold text-[#0F1C2E]">
                    {isEn ? 'Scoring Disabled' : 'Puanlama Devre Dışı'}
                  </p>
                  <p className="text-xs text-[#3B4E5C] leading-relaxed">
                    {isEn
                      ? 'This scale is listed for bibliographic and structural reference only. Automated scoring is disabled due to missing items or copyright restrictions.'
                      : 'Bu ölçek yalnızca kaynak/meta bilgi amacıyla listelenmektedir. Eksik madde veya telif kısıtı nedeniyle skor hesaplanmaz.'}
                  </p>
                </div>

                {activeScale.interpretation.map((refInfo, idx) => (
                  <div key={idx} className="p-3.5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl text-xs space-y-1">
                    <span className="font-bold text-[#1B2A41] block">{refInfo.severity}</span>
                    <p className="text-[#3B4E5C] leading-relaxed">{refInfo.actionAdvice}</p>
                  </div>
                ))}

                <button
                  type="button"
                  disabled
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold bg-[#E9EEF3] text-[#566A77] cursor-not-allowed rounded-xl"
                >
                  <Lock className="w-4 h-4" />
                  <span>{isEn ? 'Copy Disabled in Info Mode' : 'Bilgilendirme Modunda Kopyalama Kapalı'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE FLOATING STICKY SCORE BAR (lg:hidden) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#F7F8F6]/95 backdrop-blur-md border-t border-[#D5DEE7] p-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          {isScoringEnabled ? (
            <>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-[#566A77]">{isEn ? 'Score:' : 'Sonuç:'}</span>
                <span className="text-lg font-mono tabular-nums font-black text-[#0F1C2E]">
                  {computedResult ? computedResult.primaryDisplay : '—'}
                </span>
                <span className="text-[10px] font-mono tabular-nums text-[#566A77]">
                  ({answeredCount}/{totalQuestionsCount})
                </span>
              </div>
              <p className="text-[11px] font-semibold text-[#0F1C2E] truncate">
                {computedResult ? computedResult.matchedRange?.severity : (isEn ? 'Awaiting remaining items...' : 'Tüm maddeler bekleniyor...')}
              </p>
            </>
          ) : (
            <>
              <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F1C2E]">
                <Lock className="w-3.5 h-3.5 text-[#724e10]" />
                <span>{isEn ? 'Informational Mode' : 'Bilgilendirme Modu'}</span>
              </div>
              <p className="text-[11px] text-[#566A77] truncate">{isEn ? 'Scoring disabled' : 'Puanlama devre dışı'}</p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleCopyResult}
          disabled={!isScoringEnabled || !computedResult}
          className={`min-h-[44px] px-4 py-2 text-xs font-bold rounded-xl flex items-center gap-1.5 shrink-0 transition-colors ${
            isScoringEnabled && computedResult
              ? 'bg-[#1B2A41] hover:bg-[#0F1C2E] text-white cursor-pointer'
              : 'bg-[#E9EEF3] text-[#566A77] cursor-not-allowed'
          }`}
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? (isEn ? 'Copied' : 'Kopyalandı') : isScoringEnabled ? (isEn ? 'Copy' : 'Kopyala') : (isEn ? 'Locked' : 'Kapalı')}</span>
        </button>
      </div>

      {/* RESET CONFIRMATION MODAL */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-[#0F1C2E]/30 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#D5DEE7] rounded-2xl max-w-sm w-full p-6 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#f6ecd6] text-[#724e10] flex items-center justify-center">
              <RotateCcw className="w-5 h-5" />
            </div>

            <div className="space-y-1.5">
              {selectedScaleId ? (
                <h2 className="text-base font-bold text-[#0F1C2E] font-serif">
                  {isEn ? 'Reset Scale Responses?' : 'Ölçeği Sıfırlamak İstiyor Musunuz?'}
                </h2>
              ) : (
                <h3 className="text-base font-bold text-[#0F1C2E] font-serif">
                  {isEn ? 'Reset Scale Responses?' : 'Ölçeği Sıfırlamak İstiyor Musunuz?'}
                </h3>
              )}
              <p className="text-xs text-[#3B4E5C] leading-relaxed">
                {isEn
                  ? 'All answers selected for this scale will be cleared so you can start over.'
                  : 'Bu ölçek için işaretlediğiniz tüm yanıtlar temizlenecek ve baştan doldurulacaktır.'}
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#D5DEE7]">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="px-3.5 py-2 text-xs font-semibold text-[#566A77] hover:text-[#0F1C2E] cursor-pointer"
              >
                {isEn ? 'Cancel' : 'Vazgeç'}
              </button>
              <button
                type="button"
                onClick={() => {
                  handleResetScale();
                  setShowResetModal(false);
                }}
                className="px-4 py-2 text-xs font-bold bg-[#1B2A41] hover:bg-[#0F1C2E] text-white rounded-xl cursor-pointer transition-colors"
              >
                {isEn ? 'Yes, Reset' : 'Evet, Sıfırla'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
