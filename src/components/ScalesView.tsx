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
  BarChart3
} from 'lucide-react';
import { SCALES_DATA, SCALE_CATEGORIES } from '../data/scalesData';
import { copyToClipboard } from '../utils/clipboard';

interface ScalesViewProps {
  selectedScaleId?: string;
}

export const ScalesView: React.FC<ScalesViewProps> = ({ selectedScaleId }) => {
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

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: SCALES_DATA.length };
    SCALES_DATA.forEach(scale => {
      counts[scale.category] = (counts[scale.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filtered scales
  const filteredScales = useMemo(() => {
    return SCALES_DATA.filter(scale => {
      const matchesCategory = selectedCategory === 'all' || scale.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      return (
        scale.code.toLowerCase().includes(q) ||
        scale.name.toLowerCase().includes(q) ||
        scale.targetCondition.toLowerCase().includes(q) ||
        scale.description.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  // Ensure active scale exists
  const activeScale = useMemo(() => {
    const found = SCALES_DATA.find(s => s.id === activeScaleId);
    if (found) return found;
    return filteredScales[0] || SCALES_DATA[0];
  }, [activeScaleId, filteredScales]);

  const scaleAnswers = answers[activeScale.id] || {};

  const handleSelectOption = (questionIndex: number, score: number) => {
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

  // Quick fill simulator (for rapid clinical testing)
  const handleSimulateCase = (level: 'min' | 'mild' | 'severe') => {
    const newAnswers: Record<number, number> = {};
    activeScale.questions.forEach((q, idx) => {
      const options = q.options;
      if (level === 'min') {
        newAnswers[idx] = options[0].value;
      } else if (level === 'mild') {
        const midIdx = Math.min(1, options.length - 1);
        newAnswers[idx] = options[midIdx].value;
      } else {
        const maxIdx = options.length - 1;
        newAnswers[idx] = options[maxIdx].value;
      }
    });
    setAnswers(prev => ({
      ...prev,
      [activeScale.id]: newAnswers
    }));
  };

  const scoreValues = Object.values(scaleAnswers) as number[];
  const totalScore = scoreValues.reduce((sum, val) => sum + val, 0);
  const answeredCount = Object.keys(scaleAnswers).length;
  const totalQuestionsCount = activeScale.questions.length;
  const completionPercentage = Math.round((answeredCount / totalQuestionsCount) * 100);
  const unansweredIndices = activeScale.questions
    .map((q, idx) => (scaleAnswers[idx] === undefined ? q.id : null))
    .filter((n): n is number => n !== null);

  const matchedRange = activeScale.interpretation.find(
    r => totalScore >= r.minScore && totalScore <= r.maxScore
  );

interface SubscaleData {
  total: number;
  count: number;
  maxPossible: number;
}

  // Subscale breakdown if present
  const subscaleScores = useMemo<Record<string, SubscaleData>>(() => {
    const subs: Record<string, SubscaleData> = {};
    activeScale.questions.forEach((q, idx) => {
      if (q.subscale) {
        if (!subs[q.subscale]) {
          subs[q.subscale] = { total: 0, count: 0, maxPossible: 0 };
        }
        const val = scaleAnswers[idx] ?? 0;
        subs[q.subscale].total += val;
        subs[q.subscale].count += 1;
        const maxOpt = Math.max(...q.options.map(o => o.value));
        subs[q.subscale].maxPossible += maxOpt;
      }
    });
    return subs;
  }, [activeScale, scaleAnswers]);

  // Special item-level alarms
  const phq9Item9Score = activeScale.id === 'phq9' ? scaleAnswers[8] : undefined;
  const edsdoItem10Score = activeScale.id === 'edsdo' ? scaleAnswers[9] : undefined;
  const bssSuicideAlert = activeScale.id === 'bss' && (scaleAnswers[3] > 0 || scaleAnswers[7] > 0);
  const bestSelfHarmAlert = activeScale.id === 'borderline_best' && (scaleAnswers[3] > 1);

  const handleCopyResult = async () => {
    let subscaleText = '';
    const subEntries: [string, SubscaleData][] = Object.entries(subscaleScores);
    if (subEntries.length > 0) {
      subscaleText = '\n--- Alt Ölçek Puanları ---\n' + 
        subEntries.map(([name, data]) => `• ${name}: ${data.total} / ${data.maxPossible}`).join('\n') + '\n';
    }

    let criticalAlerts = '';
    if (phq9Item9Score !== undefined && phq9Item9Score > 0) {
      criticalAlerts += `\n⚠️ DİKKAT: PHQ-9 9. Madde (Özkıyım düşüncesi) Puanı: ${phq9Item9Score} (Acil klinik güvenlik değerlendirmesi gerekir)\n`;
    }
    if (edsdoItem10Score !== undefined && edsdoItem10Score > 0) {
      criticalAlerts += `\n⚠️ DİKKAT: EDSDÖ 10. Madde (Kendine zarar verme düşüncesi) Puanı: ${edsdoItem10Score} (Acil perinatal güvenlik değerlendirmesi)\n`;
    }
    if (bssSuicideAlert) {
      criticalAlerts += `\n⚠️ DİKKAT: BSS İntihar Niyeti ve Eylemi pozitif bildirim (Yakın güvenlik protokolü)\n`;
    }

    const text = `=== PSİKİYATRİK KLİNİK ÖLÇEK RAPORU ===\n` +
      `Ölçek: [${activeScale.code}] ${activeScale.name}\n` +
      `Kategori: ${activeScale.category}\n` +
      `Hedef Durum: ${activeScale.targetCondition}\n` +
      `Değerlendirme Penceresi: ${activeScale.timeframe}\n` +
      `Cevaplanan Soru: ${answeredCount} / ${activeScale.questions.length}\n` +
      `Toplam Puan: ${totalScore}\n` +
      subscaleText +
      `Klinik Şiddet Düzeyi: ${matchedRange?.severity || 'Kısmi Değerlendirme'}\n` +
      `Klinik Eylem & Öneri: ${matchedRange?.actionAdvice || 'Değerlendirme sürdürülüyor'}\n` +
      criticalAlerts +
      `Tarih / Saat: ${new Date().toLocaleString('tr-TR')}\n` +
      `Literatür Kaynağı: ${activeScale.reference}`;

    await copyToClipboard(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-5 pb-24 lg:pb-8">
      {/* Quick Search Bar */}
      <div className="border border-[#D5DEE7] bg-white px-4 py-3 rounded-2xl flex items-center gap-2.5">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#566A77] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Ölçek adı, kod (örn: BFCRS, MADRS, HAM-D, PANSS, Y-BOCS, CAPS, AUDIT, MMSE), hastalık veya anahtar kelime ara..."
            className="w-full pl-9 pr-4 py-2.5 bg-[#F7F8F6] border border-[#d6dedb] text-xs sm:text-sm text-[#0F1C2E] placeholder-[#5E6E7E] rounded-xl focus:outline-none focus:border-[#1B2A41] transition-colors"
          />
        </div>
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="px-3.5 py-2.5 text-xs font-medium text-[#3B4E5C] hover:text-[#1B2A41] bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl cursor-pointer transition-colors"
          >
            Temizle
          </button>
        )}
      </div>

      {/* Category Tabs (Scrollable Bar) */}
      <div className="space-y-2">
        <div className="flex items-center gap-1.5 text-xs font-mono text-[#566A77] uppercase tracking-wider px-1">
          <Filter className="w-3.5 h-3.5 text-[#1B2A41]" />
          <span>Kategorik Filtreler</span>
        </div>

        <div className="flex space-x-1.5 overflow-x-auto bg-[#F7F8F6] p-1.5 border border-[#D5DEE7] scrollbar-none rounded-xl touch-pan-x">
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
                <span>{cat.shortLabel}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono tabular-nums ${
                  isSelected ? 'bg-white/15 text-white' : 'bg-[#D5DEE7] text-[#0F1C2E]'
                }`}>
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
            <span>Listelenen Ölçekler ({filteredScales.length})</span>
          </span>
          {searchQuery && (
            <span className="text-[#1B2A41] font-semibold text-[11px]">"{searchQuery}" için sonuçlar</span>
          )}
        </div>

        <div className="flex space-x-1.5 overflow-x-auto bg-white p-2 border border-[#D5DEE7] scrollbar-none rounded-xl touch-pan-x">
          {filteredScales.map((scale) => {
            const isActive = scale.id === activeScale.id;
            const hasAnswers = answers[scale.id] && Object.keys(answers[scale.id]).length > 0;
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
                <span className="font-mono">{scale.code}</span>
                <span className={`hidden md:inline font-normal ${isActive ? 'text-white/75' : 'text-[#566A77]'}`}>
                  ({scale.targetCondition.slice(0, 26)}...)
                </span>
                {hasAnswers && (
                  <span className={`text-[10px] font-mono ${isActive ? 'text-[#cde2da]' : 'text-[#1B2A41]'}`} title="Cevaplandı">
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
        {/* Left Column: Questions List & Interactive Questionnaire */}
        <div className="lg:col-span-8 bg-white border border-[#D5DEE7] p-5 sm:p-6 space-y-6 rounded-2xl">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between border-b border-[#D5DEE7] pb-5 gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-[#0F1C2E] font-serif">{activeScale.name}</h2>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] rounded-md">
                  {activeScale.code}
                </span>
                <span className="text-xs font-mono px-2.5 py-0.5 bg-[#F7F8F6] text-[#3B4E5C] border border-[#D5DEE7] rounded-md">
                  {activeScale.category}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#3B4E5C] mt-2 leading-relaxed">{activeScale.description}</p>
              
              <div className="flex flex-wrap items-center gap-4 mt-3 text-xs font-medium text-[#566A77]">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#1B2A41]" />
                  <span>Değerlendirme Penceresi: <strong className="text-[#0F1C2E]">{activeScale.timeframe}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <BarChart3 className="w-3.5 h-3.5 text-[#1B2A41]" />
                  <span>Hedef: <strong className="text-[#0F1C2E]">{activeScale.targetCondition}</strong></span>
                </div>
              </div>
            </div>

            {/* Quick Actions & Reset Button */}
            <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
              <div className="hidden sm:flex items-center gap-1 text-[11px] font-mono text-[#566A77] border border-[#D5DEE7] bg-[#F7F8F6] p-1 rounded-xl">
                <span className="px-1.5 text-[#566A77]">Simüle:</span>
                <button
                  type="button"
                  onClick={() => handleSimulateCase('min')}
                  className="px-2 py-1 hover:bg-white text-[#0F1C2E] rounded-lg transition-colors cursor-pointer"
                  title="Tümünü Sıfır / Normal doldur"
                >
                  Min
                </button>
                <button
                  type="button"
                  onClick={() => handleSimulateCase('mild')}
                  className="px-2 py-1 hover:bg-white text-[#0F1C2E] rounded-lg transition-colors cursor-pointer"
                  title="Orta Düzey doldur"
                >
                  Orta
                </button>
                <button
                  type="button"
                  onClick={() => handleSimulateCase('severe')}
                  className="px-2 py-1 hover:bg-white text-[#0F1C2E] rounded-lg transition-colors cursor-pointer"
                  title="Maksimal / Ağır doldur"
                >
                  Maks
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowResetModal(true)}
                className="flex items-center gap-1.5 text-xs font-medium text-[#3B4E5C] hover:text-[#1B2A41] bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#D5DEE7] px-3 py-2 rounded-xl transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Sıfırla</span>
              </button>
            </div>
          </div>

          {/* Progress Indicator & Missing Questions Bar */}
          <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-2.5">
            <div className="flex items-center justify-between text-xs font-mono tabular-nums">
              <span className="font-bold text-[#0F1C2E] flex items-center gap-1.5">
                <CheckCircle2 className={`w-4 h-4 ${completionPercentage === 100 ? 'text-[#1B2A41]' : 'text-[#566A77]'}`} />
                <span>Tamamlanma Durumu: {answeredCount} / {totalQuestionsCount} Soru (%{completionPercentage})</span>
              </span>
              <span className={`text-[11px] font-bold ${completionPercentage === 100 ? 'text-[#1B2A41]' : 'text-[#724e10]'}`}>
                {completionPercentage === 100 ? 'Tüm Sorular Yanıtlandı' : `${totalQuestionsCount - answeredCount} Soru Bekliyor`}
              </span>
            </div>

            {/* Visual Progress Bar */}
            <div className="w-full h-2 bg-[#D5DEE7] rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${
                  completionPercentage === 100 ? 'bg-[#1B2A41]' : 'bg-[#1B2A41]'
                }`}
                style={{ width: `${completionPercentage}%` }}
              />
            </div>

            {/* Unanswered Missing Questions Tags */}
            {unansweredIndices.length > 0 && answeredCount > 0 && (
              <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-[#566A77]">
                <span className="font-mono font-bold text-[#3B4E5C]">Eksik Kalan Maddeler:</span>
                {unansweredIndices.map(num => (
                  <span key={num} className="px-1.5 py-0.5 bg-[#f6ecd6] text-[#724e10] border border-[#e6d5ad] rounded font-mono font-bold">
                    #{num}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Scale Questions List */}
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

                  {/* Responsive Options with Min 44px Touch Targets */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                    {q.options.map((opt) => {
                      const isSelected = selectedValue === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => handleSelectOption(qIdx, opt.value)}
                          className={`min-h-[44px] p-3 text-xs font-medium border text-left sm:text-center transition-colors cursor-pointer rounded-xl flex sm:flex-col items-center justify-between sm:justify-center gap-1 ${
                            isSelected
                              ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-bold'
                              : 'bg-white text-[#0F1C2E] border-[#D5DEE7] hover:bg-[#F7F8F6] hover:border-[#D5DEE7]'
                          }`}
                        >
                          <span className="text-xs leading-tight">{opt.label}</span>
                          <span className={`text-[10px] font-mono tabular-nums ${
                            isSelected 
                              ? 'text-white/80 font-semibold' 
                              : 'text-[#566A77]'
                          }`}>
                            ({opt.value} puan)
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-4 text-xs text-[#566A77] border-t border-[#D5DEE7] flex items-center gap-1.5 font-mono">
            <BookOpen className="w-3.5 h-3.5 text-[#1B2A41]" />
            <span>Referans Kaynak: {activeScale.reference}</span>
          </div>
        </div>

        {/* Right Column: Dynamic Score & Interpretation (Desktop Sticky) */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
          <div className="bg-white border border-[#D5DEE7] p-5 sm:p-6 space-y-5 rounded-2xl">
            <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#1B2A41] font-mono">
                Puanlama & Klinik Yorum
              </span>
              <span className="text-xs font-mono tabular-nums px-2 py-0.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] rounded-md">
                {answeredCount}/{activeScale.questions.length} Cevaplandı
              </span>
            </div>

            {/* Total Score Display */}
            <div className="p-5 bg-[#E9EEF3] border border-[#D5DEE7] text-center space-y-1.5 rounded-2xl">
              <span className="text-xs font-mono font-bold text-[#3B4E5C] uppercase tracking-wider">Toplam Puan</span>
              <div className="text-4xl sm:text-5xl font-extrabold text-[#1B2A41] font-mono tabular-nums tracking-tight">
                {totalScore}
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#0F1C2E]">
                {matchedRange?.severity || 'Ölçek Dolduruluyor...'}
              </p>
            </div>

            {/* Subscale Breakdown (if available) */}
            {Object.keys(subscaleScores).length > 0 && (
              <div className="p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-2">
                <span className="text-[11px] font-mono font-bold text-[#1B2A41] uppercase block">
                  Alt Ölçek Dağılımı:
                </span>
                <div className="space-y-1.5">
                  {Object.entries(subscaleScores).map(([subName, data]: [string, SubscaleData]) => (
                    <div key={subName} className="flex items-center justify-between text-xs">
                      <span className="text-[#3B4E5C]">{subName}:</span>
                      <span className="font-mono tabular-nums font-bold text-[#0F1C2E]">
                        {data.total} <span className="text-[#566A77] font-normal">/ {data.maxPossible}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Suicide / Safety Alerts */}
            {phq9Item9Score !== undefined && phq9Item9Score > 0 && (
              <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] text-[#8c2d29] space-y-1.5 rounded-xl">
                <div className="flex items-center gap-1.5 font-bold text-xs text-[#8c2d29]">
                  <ShieldAlert className="w-4 h-4 text-[#8c2d29] shrink-0" />
                  <span>ÖZKIYIM RİSKİ ALARMI (9. Madde)</span>
                </div>
                <p className="text-xs leading-relaxed text-[#6b221e]">
                  Hasta kendine zarar verme veya ölüm düşünceleri bildirmiştir (Puan: {phq9Item9Score}). Acil detaylı intihar riski ve güvenlik planı değerlendirmesi zorunludur!
                </p>
              </div>
            )}

            {edsdoItem10Score !== undefined && edsdoItem10Score > 0 && (
              <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] text-[#8c2d29] space-y-1.5 rounded-xl">
                <div className="flex items-center gap-1.5 font-bold text-xs text-[#8c2d29]">
                  <ShieldAlert className="w-4 h-4 text-[#8c2d29] shrink-0" />
                  <span>PERİNATAL ACİL GÜVENLİK ALARMI (10. Madde)</span>
                </div>
                <p className="text-xs leading-relaxed text-[#6b221e]">
                  Anne kendine veya bebeğe zarar verme düşünceleri bildirmiştir. Acil psikiyatrik kriz değerlendirmesi şarttır!
                </p>
              </div>
            )}

            {bssSuicideAlert && (
              <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] text-[#8c2d29] space-y-1.5 rounded-xl">
                <div className="flex items-center gap-1.5 font-bold text-xs text-[#8c2d29]">
                  <ShieldAlert className="w-4 h-4 text-[#8c2d29] shrink-0" />
                  <span>AKTİF İNTİHAR PLANI / GİRİŞİM RİSKİ</span>
                </div>
                <p className="text-xs leading-relaxed text-[#6b221e]">
                  Hastada aktif yöntem veya hazırlık davranışı bildirilmiştir. 112 / kapalı servis yatışı ve refakat gereklidir!
                </p>
              </div>
            )}

            {bestSelfHarmAlert && (
              <div className="p-4 bg-[#fdf3f2] border border-[#ebcbc8] text-[#8c2d29] space-y-1.5 rounded-xl">
                <div className="flex items-center gap-1.5 font-bold text-xs text-[#8c2d29]">
                  <ShieldAlert className="w-4 h-4 text-[#8c2d29] shrink-0" />
                  <span>KENDİNE ZARAR VERME RİSKİ</span>
                </div>
                <p className="text-xs leading-relaxed text-[#6b221e]">
                  Kendine zarar verme davranışı yüksek puanlanmıştır; kriz güvenlik planı değerlendirilmelidir.
                </p>
              </div>
            )}

            {/* Detailed Clinical Interpretation */}
            {matchedRange && (
              <div className="space-y-3 text-xs">
                <div>
                  <span className="font-bold text-[#566A77] block mb-1 font-mono text-[10px] uppercase">Klinik Şiddet:</span>
                  <p className="text-[#0F1C2E] leading-relaxed bg-[#F7F8F6] p-3 border border-[#D5DEE7] rounded-xl">
                    {matchedRange.severity}
                  </p>
                </div>

                <div>
                  <span className="font-bold text-[#1B2A41] block mb-1 font-mono text-[10px] uppercase">Kılavuz Tedavi Önerisi:</span>
                  <p className="text-[#0F1C2E] leading-relaxed bg-[#E9EEF3] p-3.5 border border-[#D5DEE7] font-medium rounded-xl">
                    {matchedRange.actionAdvice}
                  </p>
                </div>
              </div>
            )}

            {/* Scoring Thresholds Legend */}
            <div className="border-t border-[#D5DEE7] pt-3.5">
              <span className="text-[11px] font-bold text-[#566A77] uppercase tracking-wider block mb-2 font-mono">
                Kesme Puanları & Aralıklar:
              </span>
              <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
                {activeScale.interpretation.map((range, idx) => {
                  const isCurrent = totalScore >= range.minScore && totalScore <= range.maxScore;
                  return (
                    <div
                      key={idx}
                      className={`px-3 py-1.5 text-[11px] flex items-center justify-between rounded-lg transition-colors ${
                        isCurrent
                          ? 'bg-[#1B2A41] text-white font-bold'
                          : 'text-[#3B4E5C] bg-[#F7F8F6]'
                      }`}
                    >
                      <span className="font-mono tabular-nums">{range.minScore} - {range.maxScore} Puan:</span>
                      <span className="font-medium truncate max-w-[170px]" title={range.severity}>
                        {range.severity}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Copy Button */}
            <button
              type="button"
              onClick={handleCopyResult}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold bg-[#1B2A41] hover:bg-[#0F1C2E] text-white transition-colors cursor-pointer rounded-xl"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-white" />
                  <span>Klinik Not Olarak Kopyalandı</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Sonucu Epikrize Kopyala</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE FLOATING STICKY SCORE BAR (lg:hidden) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#F7F8F6]/95 backdrop-blur-md border-t border-[#D5DEE7] p-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-bold text-[#566A77]">Puan:</span>
            <span className="text-xl font-mono tabular-nums font-black text-[#0F1C2E]">{totalScore}</span>
            <span className="text-[10px] font-mono tabular-nums text-[#566A77]">({answeredCount}/{totalQuestionsCount})</span>
          </div>
          <p className="text-[11px] font-semibold text-[#0F1C2E] truncate">
            {matchedRange?.severity || 'Dolduruluyor...'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleCopyResult}
          className="min-h-[44px] px-4 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'Kopyalandı' : 'Kopyala'}</span>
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
              <h3 className="text-base font-bold text-[#0F1C2E] font-serif">
                Ölçeği Sıfırlamak İstiyor Musunuz?
              </h3>
              <p className="text-xs text-[#3B4E5C] leading-relaxed">
                Bu ölçek için işaretlediğiniz tüm yanıtlar temizlenecek ve baştan doldurulacaktır.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#D5DEE7]">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="px-3.5 py-2 text-xs font-semibold text-[#566A77] hover:text-[#0F1C2E] cursor-pointer"
              >
                Vazgeç
              </button>
              <button
                type="button"
                onClick={() => {
                  handleResetScale();
                  setShowResetModal(false);
                }}
                className="px-4 py-2 text-xs font-bold bg-[#1B2A41] hover:bg-[#0F1C2E] text-white rounded-xl cursor-pointer transition-colors"
              >
                Evet, Sıfırla
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
