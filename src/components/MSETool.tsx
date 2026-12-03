import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  Copy, 
  Check, 
  RotateCcw, 
  FileText, 
  CheckSquare, 
  Square, 
  AlertTriangle, 
  Scale, 
  BookOpen, 
  GitCompare, 
  Search,
  ShieldAlert,
  Layers
} from 'lucide-react';
import { 
  MSE_DATA, 
  TURKISH_MEDICOLEGAL_DATA, 
  DIAGNOSTIC_TENSION_POINTS_DATA, 
  MSE_DOCUMENTATION_ERRORS_DATA, 
  MSE_CASE_EXAMPLES_DATA, 
  MSE_RED_FLAGS_DATA
} from '../data/mseData';

type MSETutorialTab = 'generator' | 'tension_points' | 'red_flags' | 'medicolegal' | 'case_examples' | 'glossary';

export const MSETool: React.FC = () => {
  const [activeTab, setActiveTab] = useState<MSETutorialTab>('generator');
  const [mseScopeMode, setMseScopeMode] = useState<'quick' | 'detailed'>('detailed');
  const [copied, setCopied] = useState(false);
  const [copiedCaseId, setCopiedCaseId] = useState<string | null>(null);
  const [glossarySearch, setGlossarySearch] = useState('');
  const [tensionSearch, setTensionSearch] = useState('');

  // Store selected terms per category: { [groupId: string]: string[] }
  const [selections, setSelections] = useState<Record<string, string[]>>({
    consciousness_attention: ['Alert / Tam Uyanık / Çevresel farkındalık tam (Puan 0)'],
    appearance: ['Görünür yaş kronolojik yaşla uyumlu / Genel beden durumu iyi (Puan 0)', 'Göz teması doğal ve sürdürülebilir (Puan 0)'],
    psychomotor_catatonia: ['Psikomotor aktivite olağan / Doğal devinim (Puan 0)'],
    speech_language: ['Doğal hız, miktar, ses tonu ve akıcılıkta (Puan 0)'],
    mood_affect: ['Duygudurum Ötimik (Dengeli / Olağan) (Puan 0)', 'Duygulanım: Tam Aralık ve Reaktif (Puan 0)'],
    thought_process: ['Lineer ve Hedefe Yönelik (Goal-directed) (Puan 0)'],
    thought_content_delusions: ['Sanrısal içerik saptanmadı / Gerçeklik testi tam (Puan 0)'],
    perception: ['Algısal bozukluk tariflemiyor / İllüzyon-Varsanı yok (Puan 0)'],
    cognition_neuropsychiatry: ['Yönelim 4 alanda tam (Kişi, Yer, Zaman, Durum) (Puan 0)', 'Anlık Kayıt Tam (3/3 Kelime) (Puan 0)'],
    insight_judgment_legal: ['İçgörü Tam (Bilişsel ve Duygusal Kabul - Derece 6) (Puan 0)', 'Yargılama Sağlam (Gerçek Yaşam ve Hipotetik) (Puan 0)']
  });

  const [customNote, setCustomNote] = useState<string>('');
  const [isCustomEdited, setIsCustomEdited] = useState<boolean>(false);

  const toggleOption = (groupId: string, term: string) => {
    const current = selections[groupId] || [];
    if (current.includes(term)) {
      setSelections({
        ...selections,
        [groupId]: current.filter(t => t !== term)
      });
    } else {
      setSelections({
        ...selections,
        [groupId]: [...current, term]
      });
    }
  };

  const handleSetNormalBaseline = () => {
    setSelections({
      consciousness_attention: ['Alert / Tam Uyanık / Çevresel farkındalık tam (Puan 0)'],
      appearance: ['Görünür yaş kronolojik yaşla uyumlu / Genel beden durumu iyi (Puan 0)', 'Göz teması doğal ve sürdürülebilir (Puan 0)'],
      psychomotor_catatonia: ['Psikomotor aktivite olağan / Doğal devinim (Puan 0)'],
      speech_language: ['Doğal hız, miktar, ses tonu ve akıcılıkta (Puan 0)'],
      mood_affect: ['Duygudurum Ötimik (Dengeli / Olağan) (Puan 0)', 'Duygulanım: Tam Aralık ve Reaktif (Puan 0)'],
      thought_process: ['Lineer ve Hedefe Yönelik (Goal-directed) (Puan 0)'],
      thought_content_delusions: ['Sanrısal içerik saptanmadı / Gerçeklik testi tam (Puan 0)'],
      perception: ['Algısal bozukluk tariflemiyor / İllüzyon-Varsanı yok (Puan 0)'],
      cognition_neuropsychiatry: ['Yönelim 4 alanda tam (Kişi, Yer, Zaman, Durum) (Puan 0)', 'Anlık Kayıt Tam (3/3 Kelime) (Puan 0)'],
      insight_judgment_legal: ['İçgörü Tam (Bilişsel ve Duygusal Kabul - Derece 6) (Puan 0)', 'Yargılama Sağlam (Gerçek Yaşam ve Hipotetik) (Puan 0)']
    });
  };

  const handleSetManiaProfile = () => {
    setSelections({
      consciousness_attention: ['Alert / Tam Uyanık / Çevresel farkındalık tam (Puan 0)', 'Dikkat: Kolay Çeldirilebilirlik (Distractibility) (Puan 2)'],
      appearance: ['Aşırı gösterişli / Flamboyant / Manik giyim (Puan 2)', 'Göz teması delici / Aşırı sabit / İntrüzif (Puan 2)', 'Aşırı aşinalık / Overfamiliarity / İntrüzivite (Puan 2)'],
      psychomotor_catatonia: ['Psikomotor ajitasyon / Pacing (Puan 2-3)'],
      speech_language: ['Basınçlı Konuşma (Pressure of speech / Logore) (Puan 2)', 'Kelimeler Arası Ses Uyumları (Clang Association) (Puan 2)'],
      mood_affect: ['Duygudurum Öforik / Taşkın / Elate (Puan 2)', 'Duygulanım: Labil / Oynak (Puan 2)'],
      thought_process: ['Fikir Uçuşması (Flight of Ideas) (Puan 2)', 'Teğetsellik (Tangentiality) (Puan 2)'],
      thought_content_delusions: ['Grandiyöz (Büyüklük) Sanrısı (Puan 2)', 'Referans Fikirleri / Referans Sanrısı (Puan 2)'],
      perception: ['Algısal bozukluk tariflemiyor / İllüzyon-Varsanı yok (Puan 0)'],
      cognition_neuropsychiatry: ['Yönelim 4 alanda tam (Kişi, Yer, Zaman, Durum) (Puan 0)', 'Çalışma Belleği / Seri İşlemler Bozuk (Puan 2)'],
      insight_judgment_legal: ['İçgörü Yok / İnkar (Derece 1) (Puan 3)', 'Yargılama Belirgin Bozulmuş (Gerçek Yaşam Hataları) (Puan 3)', 'TMK 405 Alarmı (Akıl Hastalığı Nedeniyle Kısıtlama İhtiyacı) (Puan 3)']
    });
  };

  const handleSetDeliriumProfile = () => {
    setSelections({
      consciousness_attention: ['Somnolans (Uyuşukluk / Uykuya eğilim) (Puan 2)', 'Akut Fluktuasyon (Dalgalanma - Delirium Alarmı!) (Puan 3)', 'Bilinçte Bulanıklık / Clouding of Consciousness (Puan 2)', 'Dikkat: Sürdürülen dikkat bozuk (Sustained Attention Deficit) (Puan 2)'],
      appearance: ['Olduğundan yaşlı / Kaşektik / Frajil görünüm (Puan 2)', 'Göz teması kısıtlı / Kaçınan (Puan 1-2)'],
      psychomotor_catatonia: ['Psikomotor ajitasyon / Pacing (Puan 2-3)'],
      speech_language: ['Yanıt Latansı Belirgin Uzamış (Puan 2)', 'Dizartrik / Peltek Artikülasyon (Puan 2)'],
      mood_affect: ['Duygudurum Disforik / İçsel Huzursuzluk (Puan 2)', 'Duygulanım: Labil / Oynak (Puan 2)'],
      thought_process: ['Çağrışım Gevşemesi (Loose Associations / Derailment) (Puan 2-3)', 'İnkoherans / Kelime Salatası (Word Salad) (Puan 3)'],
      thought_content_delusions: ['Persekütuar (Kötülük Görme) Sanrısı (Puan 2-3)'],
      perception: ['Görsel Varsanı (Formed / İnsan-Hayvan Figürleri) (Puan 2-3)', 'İllüzyon (Yanılsama) (Puan 1)'],
      cognition_neuropsychiatry: ['Zaman Yönelimi Bozuk (Puan 2)', 'Yer ve Mekan Yönelimi Bozuk (Puan 2)', 'Gecikmeli Geri Çağırma Bozuk (5 Dakika Sonra Recall) (Puan 2)'],
      insight_judgment_legal: ['İçgörü Yok / İnkar (Derece 1) (Puan 3)', 'Karar Verme Kapasitesi Kısıtlı (Decision-specific) (Puan 2-3)']
    });
  };

  const handleSetCatatoniaProfile = () => {
    setSelections({
      consciousness_attention: ['Alert / Tam Uyanık / Çevresel farkındalık tam (Puan 0)'],
      appearance: ['Öz bakım belirgin bozulmuş / Hijyen ihmali (Puan 2)', 'Boş / Vacant bakış (Puan 2)', 'Yüz ifadesi hipomimik / amimik (Puan 2)'],
      psychomotor_catatonia: ['Katatoni: Mutizm ve Staring (BFCRS Pozitif) (Puan 3)', 'Katatoni: Balmumu Esnekliği (Waxy Flexibility) / Katalepsi (Puan 3)', 'Katatoni: Negativizm / Gegenhalten (Karşı Koyma) (Puan 3)'],
      speech_language: ['Konuşma Miktarı Yoksul (Poverty of Speech / Aloji) (Puan 2)'],
      mood_affect: ['Duygulanım: Düzleşmiş (Flat Affect) (Puan 3)', 'Non-reaktif Duygulanım (Puan 2)'],
      thought_process: ['Düşünce Yavaşlaması / Düşünce Yoksulluğu (Puan 2)'],
      thought_content_delusions: ['Nihilistik Sanrı / Cotard Sendromu (Puan 3)'],
      perception: ['Algısal bozukluk tariflemiyor / İllüzyon-Varsanı yok (Puan 0)'],
      cognition_neuropsychiatry: ['Yönelim 4 alanda tam (Kişi, Yer, Zaman, Durum) (Puan 0)'],
      insight_judgment_legal: ['Karar Verme Kapasitesi Kısıtlı (Decision-specific) (Puan 2-3)']
    });
  };

  const handleClearAll = () => {
    const empty: Record<string, string[]> = {};
    MSE_DATA.forEach(g => {
      empty[g.id] = [];
    });
    setSelections(empty);
  };

  const generateFormattedNote = () => {
    const lines: string[] = [
      'RUHSAL DURUM MUAYENESİ (MENTAL STATUS EXAMINATION - MSE)',
      'Düzenlenme Tarihi: ' + new Date().toLocaleDateString('tr-TR') + ' ' + new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      'Klinik Standart: Türk Psikiyatri Derneği, Sağlık Bakanlığı Demans Protokolü, DSM-5-TR, ICD-11',
      'Derecelendirme Çıpası: 0 (Normal/Korunmuş), 1 (Hafif sapma), 2 (Belirgin sapma), 3 (Ağır/Acil sapma)',
      '--------------------------------------------------------------------------------'
    ];

    let hasAnySelection = false;

    MSE_DATA.forEach(group => {
      const selected = selections[group.id] || [];
      if (selected.length > 0) {
        hasAnySelection = true;
        lines.push(`[${group.title.toUpperCase()}]`);
        selected.forEach(term => {
          const opt = group.options.find(o => o.term === term);
          lines.push(` • ${term}`);
          if (opt?.sampleSentence) {
            lines.push(`   Epikriz Cümlesi: "${opt.sampleSentence}"`);
          }
        });
        lines.push('');
      }
    });

    if (!hasAnySelection) {
      lines.push('Herhangi bir kategori işaretlenmedi. Lütfen sol panelden klinik bulguları seçin.');
    }

    lines.push('--------------------------------------------------------------------------------');
    lines.push('MEDİKOLEGAL & DİNAMİK FORMÜLASYON NOTU:');
    lines.push('Klinik izlenim, risk boyutu, karar verme yeterliği ve TMK/TCK ilgili maddeleri bağlamında değerlendirilmiştir.');
    lines.push('Kaynak: PSİKİYATRİ Klinik Başvuru Rehberi');

    return lines.join('\n');
  };

  const handleCopyNote = () => {
    navigator.clipboard.writeText(generateFormattedNote());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyCase = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCaseId(id);
    setTimeout(() => setCopiedCaseId(null), 2000);
  };

  const allGlossaryTerms = MSE_DATA.flatMap(g => 
    g.options.map(opt => ({
      ...opt,
      categoryTitle: g.title
    }))
  ).filter(item => 
    item.term.toLowerCase().includes(glossarySearch.toLowerCase()) ||
    item.definition.toLowerCase().includes(glossarySearch.toLowerCase()) ||
    (item.sampleSentence && item.sampleSentence.toLowerCase().includes(glossarySearch.toLowerCase()))
  );

  const filteredTensionPoints = DIAGNOSTIC_TENSION_POINTS_DATA.filter(tp =>
    tp.issue.toLowerCase().includes(tensionSearch.toLowerCase()) ||
    tp.patternA.toLowerCase().includes(tensionSearch.toLowerCase()) ||
    tp.patternB.toLowerCase().includes(tensionSearch.toLowerCase()) ||
    tp.highYieldDistinction.toLowerCase().includes(tensionSearch.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="border border-[#D5DEE7] bg-[#E9EEF3] p-5 sm:p-6 text-[#0F1C2E] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 rounded-2xl">
        <div>
          <div className="flex items-center gap-2 text-[#1B2A41] font-semibold text-xs font-mono uppercase tracking-wider">
            <ClipboardCheck className="w-4 h-4 text-[#1B2A41]" />
            <span>Deskriptif Psikopatoloji & MSE Atlası</span>
            <span className="text-[#566A77]">·</span>
            <span className="text-[#566A77]">Fish & Jaspers Standartları</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-[#0F1C2E] mt-1.5 tracking-tight font-serif">
            Ruhsal Durum Muayenesi (MSE) & Dinamik Epikriz Atlası
          </h1>
          <p className="text-xs sm:text-sm text-[#3B4E5C] mt-1 max-w-3xl leading-relaxed">
            Bilinç, görünüm, psikomotor, duygulanım, düşünce süreci/içeriği, algı, kognisyon, içgörü ve medikolegal yargılama parametreleri.
          </p>
        </div>

        {/* 4-Step Anchor Badge */}
        <div className="bg-white border border-[#D5DEE7] p-3 rounded-xl flex items-center gap-3 shrink-0">
          <div className="text-right border-r border-[#D5DEE7] pr-3 font-mono text-[11px]">
            <span className="text-[#566A77] block text-[10px]">Derecelendirme</span>
            <span className="text-[#1B2A41] font-bold">Klinik Skala</span>
          </div>
          <div className="flex items-center gap-1.5 font-mono text-xs tabular-nums">
            <span className="px-2 py-0.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#3B4E5C] font-semibold rounded text-[11px]" title="0: Olağan / Korunmuş">0</span>
            <span className="px-2 py-0.5 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] font-semibold rounded text-[11px]" title="1: Hafif sapma">1</span>
            <span className="px-2 py-0.5 bg-[#f6ecd6] border border-[#e6d5ad] text-[#724e10] font-semibold rounded text-[11px]" title="2: Belirgin bozulma">2</span>
            <span className="px-2 py-0.5 bg-[#1B2A41] text-white font-bold rounded text-[11px]" title="3: Ağır / Acil durum">3</span>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap gap-1.5 bg-[#F7F8F6] border border-[#D5DEE7] p-1.5 rounded-xl">
        {[
          { id: 'generator', label: 'İnteraktif Not Oluşturucu', icon: <FileText className="w-3.5 h-3.5" /> },
          { id: 'tension_points', label: 'İnce Ayırıcılar (Diagnostic Tension)', icon: <GitCompare className="w-3.5 h-3.5" /> },
          { id: 'red_flags', label: 'Kritik Bayraklar & Acil Akışlar', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
          { id: 'medicolegal', label: 'Türk Hukuku (TMK & TCK)', icon: <Scale className="w-3.5 h-3.5" /> },
          { id: 'case_examples', label: 'Örnek Olgular (Tam Formlar)', icon: <Layers className="w-3.5 h-3.5" /> },
          { id: 'glossary', label: 'Semiyoloji Atlası & Sözlük', icon: <BookOpen className="w-3.5 h-3.5" /> }
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id as MSETutorialTab)}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold transition-colors cursor-pointer border rounded-lg ${
              activeTab === tab.id
                ? 'bg-[#1B2A41] border-[#1B2A41] text-white'
                : 'bg-transparent border-transparent text-[#3B4E5C] hover:text-[#1B2A41] hover:bg-white/75'
            }`}
          >
            {tab.icon}
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: GENERATOR */}
      {activeTab === 'generator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Interactive Checkboxes */}
          <div className="lg:col-span-7 space-y-4">
            {/* Scope Mode & Quick Profile Header */}
            <div className="p-4 bg-white border border-[#D5DEE7] space-y-3.5 rounded-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-3 border-b border-[#D5DEE7]">
                <div className="flex items-center gap-1.5 bg-[#F7F8F6] p-1 rounded-xl text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setMseScopeMode('quick')}
                    className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                      mseScopeMode === 'quick'
                        ? 'bg-[#1B2A41] text-white font-bold'
                        : 'text-[#3B4E5C] hover:text-[#1B2A41]'
                    }`}
                  >
                    Hızlı MSE (5 Çekirdek Alan)
                  </button>
                  <button
                    type="button"
                    onClick={() => setMseScopeMode('detailed')}
                    className={`px-3 py-1.5 rounded-lg cursor-pointer transition-colors ${
                      mseScopeMode === 'detailed'
                        ? 'bg-[#1B2A41] text-white font-bold'
                        : 'text-[#3B4E5C] hover:text-[#1B2A41]'
                    }`}
                  >
                    Ayrıntılı MSE (10 Alan)
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleClearAll}
                  className="flex items-center gap-1 text-xs font-mono text-[#566A77] hover:text-[#1B2A41] transition-colors cursor-pointer self-start sm:self-auto"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Tümünü Sıfırla</span>
                </button>
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase text-[#566A77] font-bold block mb-2">
                  Hazır Klinik Profiller (Tek Tıkla Uygula):
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={handleSetNormalBaseline}
                    className="px-3 py-2 text-xs font-semibold text-[#0F1C2E] bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] hover:border-[#D5DEE7] transition-colors cursor-pointer text-center rounded-xl"
                  >
                    Ötimik / Normal
                  </button>
                  <button
                    type="button"
                    onClick={handleSetManiaProfile}
                    className="px-3 py-2 text-xs font-semibold text-[#0F1C2E] bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] hover:border-[#D5DEE7] transition-colors cursor-pointer text-center rounded-xl"
                  >
                    Akut Mani
                  </button>
                  <button
                    type="button"
                    onClick={handleSetDeliriumProfile}
                    className="px-3 py-2 text-xs font-semibold text-[#0F1C2E] bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] hover:border-[#D5DEE7] transition-colors cursor-pointer text-center rounded-xl"
                  >
                    Delirium
                  </button>
                  <button
                    type="button"
                    onClick={handleSetCatatoniaProfile}
                    className="px-3 py-2 text-xs font-semibold text-[#0F1C2E] bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] hover:border-[#D5DEE7] transition-colors cursor-pointer text-center rounded-xl"
                  >
                    Katatoni
                  </button>
                </div>
              </div>
            </div>

            {/* Rendered Category Cards */}
            <div className="space-y-4">
              {MSE_DATA
                .filter(group => {
                  if (mseScopeMode === 'quick') {
                    return [
                      'appearance',
                      'psychomotor_catatonia',
                      'mood_affect',
                      'thought_content_delusions',
                      'insight_judgment_legal'
                    ].includes(group.id);
                  }
                  return true;
                })
                .map((group) => {
                const groupSelected = selections[group.id] || [];
                return (
                  <div key={group.id} className="bg-white border border-[#D5DEE7] p-4 sm:p-5 space-y-3 rounded-2xl">
                    <div className="flex items-start justify-between gap-2 border-b border-[#D5DEE7] pb-2.5">
                      <div>
                        <h3 className="font-bold text-sm sm:text-base text-[#0F1C2E] font-serif">
                          {group.title}
                        </h3>
                        <p className="text-xs text-[#566A77] mt-0.5 leading-relaxed">{group.description}</p>
                      </div>
                      <span className="font-mono tabular-nums text-[11px] text-[#1B2A41] bg-[#E9EEF3] border border-[#D5DEE7] px-2.5 py-0.5 shrink-0 rounded-md font-semibold">
                        {groupSelected.length} seçildi
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-2 pt-1">
                      {group.options.map((option, idx) => {
                        const isChecked = groupSelected.includes(option.term);
                        return (
                          <div
                            key={idx}
                            onClick={() => toggleOption(group.id, option.term)}
                            className={`p-3 border transition-colors cursor-pointer flex items-start gap-3 select-none rounded-xl ${
                              isChecked
                                ? 'bg-[#E9EEF3] border-[#1B2A41] text-[#0F1C2E]'
                                : 'bg-[#F7F8F6] border-[#D5DEE7] text-[#3B4E5C] hover:border-[#D5DEE7]'
                            }`}
                          >
                            <button
                              type="button"
                              className="mt-0.5 shrink-0 text-[#1B2A41]"
                            >
                              {isChecked ? <CheckSquare className="w-4 h-4 text-[#1B2A41]" /> : <Square className="w-4 h-4 text-[#5E6E7E]" />}
                            </button>

                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className={`text-xs ${isChecked ? 'text-[#1B2A41] font-bold' : 'text-[#0F1C2E] font-semibold'}`}>
                                  {option.term}
                                </span>
                                {option.anchorScore !== undefined && (
                                  <span className={`font-mono tabular-nums text-[10px] px-2 py-0.5 border rounded shrink-0 ${
                                    option.anchorScore === 3 ? 'bg-[#8c2d29] text-white border-[#8c2d29] font-bold' :
                                    option.anchorScore === 2 ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold' :
                                    option.anchorScore === 1 ? 'bg-[#f6ecd6] text-[#724e10] border-[#e6d5ad]' :
                                    'bg-[#F7F8F6] text-[#566A77] border-[#D5DEE7]'
                                  }`}>
                                    Çıpa: {option.anchorScore}
                                  </span>
                                )}
                              </div>
                              <p className="text-[11px] text-[#566A77] mt-1 leading-relaxed">
                                {option.definition}
                              </p>
                              {option.sampleSentence && (
                                <p className="text-[11px] text-[#0F1C2E] font-mono italic mt-2 bg-white p-2.5 border border-[#D5DEE7] rounded-lg">
                                  "{option.sampleSentence}"
                                </p>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Real-time Live Generated & Editable Professional Note */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
            <div className="p-5 bg-white border border-[#D5DEE7] space-y-3.5 rounded-2xl">
              <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#1B2A41]" />
                  <h3 className="font-bold text-xs text-[#0F1C2E] font-mono uppercase tracking-wider">
                    Canlı Epikriz Metni
                  </h3>
                </div>

                <div className="flex items-center gap-1.5">
                  {isCustomEdited && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsCustomEdited(false);
                        setCustomNote(generateFormattedNote());
                      }}
                      className="text-[11px] font-mono text-[#566A77] hover:text-[#1B2A41] px-2 py-1 rounded cursor-pointer"
                      title="Seçilen şablon kutucuklarına geri dön"
                    >
                      Şablondan Yenile
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const textToCopy = isCustomEdited ? customNote : generateFormattedNote();
                      navigator.clipboard.writeText(textToCopy);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-white bg-[#1B2A41] hover:bg-[#0F1C2E] transition-colors cursor-pointer rounded-xl"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5 text-white" />}
                    <span>{copied ? 'Kopyalandı!' : 'Metni Kopyala'}</span>
                  </button>
                </div>
              </div>

              {/* Editable Textarea with live character & word stats */}
              <div className="space-y-1.5">
                <textarea
                  value={isCustomEdited ? customNote : generateFormattedNote()}
                  onChange={(e) => {
                    setCustomNote(e.target.value);
                    setIsCustomEdited(true);
                  }}
                  rows={20}
                  className="w-full bg-[#F7F8F6] border border-[#d6dedb] p-3.5 font-mono text-[11px] text-[#0F1C2E] leading-relaxed focus:bg-white focus:outline-none focus:border-[#1B2A41] resize-y rounded-xl"
                  placeholder="MSE klinik notunu düzenleyin..."
                />

                <div className="flex items-center justify-between text-[10px] font-mono text-[#566A77] px-1">
                  <span>
                    {(isCustomEdited ? customNote : generateFormattedNote()).trim().split(/\s+/).filter(Boolean).length} kelime · {(isCustomEdited ? customNote : generateFormattedNote()).length} karakter
                  </span>
                  <span>{isCustomEdited ? 'Düzenlendi (Özel Metin)' : 'Hazır Şablon'}</span>
                </div>
              </div>

              <div className="p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] text-xs text-[#3B4E5C] space-y-1 rounded-xl">
                <span className="font-bold text-[#1B2A41] block">Klinik Not Yazım İlkesi:</span>
                <p className="leading-relaxed">
                  İyi bir MSE notunda fenomenler operasyonelleştirilir: "Affekt uygunsuz" yerine neye göre uygunsuz olduğu; "içgörü yok" yerine hangi boyutta farkındalığın bozulduğu somut gözlemle yazılır.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: DIAGNOSTIC TENSION POINTS */}
      {activeTab === 'tension_points' && (
        <div className="space-y-6">
          <div className="p-5 sm:p-6 bg-white border border-[#D5DEE7] space-y-3 rounded-2xl">
            <div className="flex items-center gap-2 text-[#1B2A41]">
              <ShieldAlert className="w-5 h-5 text-[#1B2A41]" />
              <h3 className="font-bold text-lg text-[#0F1C2E] font-serif">
                Sık Yapılan Belgeleme Hataları vs. Klinik Referans Yazımı
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed">
              Türk klinik ve adli pratiğinde en sık karşılaşılan belgeleme yetersizlikleri ve bunları standart, savunulabilir hale getiren doğru yazım kalıpları.
            </p>

            <div className="overflow-x-auto border border-[#D5DEE7] mt-3 rounded-xl">
              <table className="min-w-full text-xs text-left divide-y divide-[#D5DEE7] font-sans">
                <thead className="bg-[#E9EEF3] text-[#0F1C2E] font-mono font-bold uppercase text-[11px]">
                  <tr>
                    <th className="px-4 py-3 w-1/4">Sık Hata (Yetersiz)</th>
                    <th className="px-4 py-3 w-1/3">Neden Sorun?</th>
                    <th className="px-4 py-3">Doğru Klinik Yazım (Örnek)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5DEE7] text-[#3B4E5C] bg-white">
                  {MSE_DOCUMENTATION_ERRORS_DATA.map((err, idx) => (
                    <tr key={idx} className="hover:bg-[#F7F8F6]">
                      <td className="px-4 py-3 font-mono font-bold text-[#8c2d29] bg-[#fdf3f2]/50">{err.commonError}</td>
                      <td className="px-4 py-3 text-[#566A77] leading-relaxed">{err.whyProblematic}</td>
                      <td className="px-4 py-3 text-[#0F1C2E] font-medium font-mono text-[11px] leading-relaxed bg-[#E9EEF3]/40">
                        {err.betterPractice}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Diagnostic Tension Points Filter List */}
          <div className="p-5 sm:p-6 bg-white border border-[#D5DEE7] space-y-4 rounded-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-[#1B2A41]">
                <GitCompare className="w-5 h-5 text-[#1B2A41]" />
                <h3 className="font-bold text-lg text-[#0F1C2E] font-serif">
                  Tanısal Gerilim Noktaları (Diagnostic Tension Points)
                </h3>
              </div>
              <div className="relative w-full sm:w-72">
                <Search className="w-3.5 h-3.5 text-[#566A77] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Gerilim konusu ara..."
                  value={tensionSearch}
                  onChange={(e) => setTensionSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 text-xs bg-[#F7F8F6] border border-[#d6dedb] text-[#0F1C2E] placeholder-[#5E6E7E] focus:outline-none focus:border-[#1B2A41] rounded-xl"
                />
              </div>
            </div>

            <div className="overflow-x-auto border border-[#D5DEE7] rounded-xl">
              <table className="min-w-full text-xs text-left divide-y divide-[#D5DEE7]">
                <thead className="bg-[#E9EEF3] text-[#0F1C2E] font-mono font-bold uppercase text-[11px]">
                  <tr>
                    <th className="px-4 py-3">Klinik İkilem</th>
                    <th className="px-4 py-3">Örüntü A</th>
                    <th className="px-4 py-3">Örüntü B</th>
                    <th className="px-4 py-3">MSE'de Yüksek Getirili Ayrım</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5DEE7] text-[#3B4E5C] bg-white">
                  {filteredTensionPoints.map((tp, idx) => (
                    <tr key={idx} className="hover:bg-[#F7F8F6]">
                      <td className="px-4 py-3 font-bold text-[#0F1C2E] font-serif">{tp.issue}</td>
                      <td className="px-4 py-3 text-[#566A77]">{tp.patternA}</td>
                      <td className="px-4 py-3 text-[#566A77]">{tp.patternB}</td>
                      <td className="px-4 py-3 text-[#0F1C2E] font-medium bg-[#E9EEF3]/35 leading-relaxed">{tp.highYieldDistinction}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: RED FLAGS & ACUTE WORKFLOWS */}
      {activeTab === 'red_flags' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc8] text-xs sm:text-sm text-[#6b221e] rounded-2xl flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#8c2d29] shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-[#8c2d29] font-serif text-base">Acil Kırmızı Bayraklar ve Eylemler</h4>
              <p className="text-xs sm:text-sm text-[#6b221e] mt-1 leading-relaxed">
                Ruhsal durum muayenesinde aşağıdaki bulgular saptandığında rutin poliklinik akışı durdurulmalı; acil organik dışlama veya güvenlik protokolü devreye sokulmalıdır.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {MSE_RED_FLAGS_DATA.map((rf, idx) => (
              <div key={idx} className="p-5 bg-white border border-[#D5DEE7] space-y-3 rounded-2xl">
                <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-2.5">
                  <span className="font-serif text-sm font-bold text-[#8c2d29]">
                    {rf.title}
                  </span>
                  <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 bg-[#fdf3f2] text-[#8c2d29] border border-[#ebcbc8] rounded">
                    Acil
                  </span>
                </div>
                <div className="text-xs space-y-2.5">
                  <div>
                    <strong className="text-[#566A77] block mb-0.5 font-mono text-[10px] uppercase">Şüphelenilecek Durum / Risk:</strong>
                    <p className="text-[#0F1C2E] font-bold">{rf.suspectedSyndrome}</p>
                  </div>
                  <div>
                    <strong className="text-[#1B2A41] block mb-1 font-mono text-[10px] uppercase">Acil Müdahale Adımı:</strong>
                    <p className="text-[#0F1C2E] font-medium bg-[#F7F8F6] p-3 border border-[#D5DEE7] rounded-xl leading-relaxed">
                      {rf.immediateAction}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: TURKISH MEDICOLEGAL FRAMEWORK */}
      {activeTab === 'medicolegal' && (
        <div className="space-y-6">
          <div className="p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl">
            <h4 className="font-bold text-[#0F1C2E] font-serif text-lg">Türk Medeni Kanunu (TMK) ve Türk Ceza Kanunu (TCK) Bağlamında MSE</h4>
            <p className="text-xs sm:text-sm text-[#3B4E5C] mt-1 leading-relaxed">
              Mahkemeler ve adli merciler önünde hekimin düzenlediği MSE notu, vesayet, kısıtlama, hukuki ehliyet ve cezai sorumluluk değerlendirmesinde temel delildir.
            </p>
          </div>

          <div className="space-y-4">
            {TURKISH_MEDICOLEGAL_DATA.map((ml, idx) => (
              <div key={idx} className="p-5 sm:p-6 bg-white border border-[#D5DEE7] space-y-3.5 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D5DEE7] pb-2.5 gap-1">
                  <span className="font-mono font-bold text-sm text-[#1B2A41] bg-[#E9EEF3] px-3 py-1 border border-[#D5DEE7] rounded-lg">
                    {ml.norm}
                  </span>
                  <span className="text-xs text-[#566A77]">Yasal Norm & Kapsam</span>
                </div>
                <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed">{ml.situation}</p>
                <div className="bg-[#F7F8F6] p-3.5 border border-[#D5DEE7] space-y-1 rounded-xl">
                  <span className="font-mono font-bold text-[10px] text-[#1B2A41] uppercase block">
                    Kritik Belgeleme Kuralı:
                  </span>
                  <p className="text-[#0F1C2E] font-mono text-[11px] leading-relaxed">
                    {ml.mseDocumentation}
                  </p>
                </div>
                <div className="bg-[#F7F8F6] p-3.5 border border-[#D5DEE7] rounded-xl">
                  <span className="font-mono font-bold text-[10px] text-[#1B2A41] uppercase block mb-0.5">Önerilen Rapor Dili:</span>
                  <p className="text-xs text-[#0F1C2E] italic leading-relaxed">{ml.recommendedReportLanguage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: CASE EXAMPLES */}
      {activeTab === 'case_examples' && (
        <div className="space-y-6">
          <div className="space-y-4">
            {MSE_CASE_EXAMPLES_DATA.map((c) => (
              <div key={c.id} className="p-5 sm:p-6 bg-white border border-[#D5DEE7] space-y-4 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#D5DEE7] pb-3.5 gap-2">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase text-[#566A77]">{c.clinicalImpression}</span>
                    <h4 className="text-base sm:text-lg font-bold text-[#0F1C2E] font-serif mt-0.5">{c.title}</h4>
                    <p className="text-xs text-[#3B4E5C] mt-0.5">{c.vignette}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyCase(c.id, c.fullMSE)}
                    className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-white bg-[#1B2A41] hover:bg-[#0F1C2E] transition-colors cursor-pointer rounded-xl self-start sm:self-auto shrink-0"
                  >
                    {copiedCaseId === c.id ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5 text-white" />}
                    <span>{copiedCaseId === c.id ? 'Kopyalandı' : 'Örnek Notu Kopyala'}</span>
                  </button>
                </div>

                <div className="bg-[#F7F8F6] p-4 border border-[#D5DEE7] rounded-xl font-mono text-xs text-[#0F1C2E] whitespace-pre-wrap leading-relaxed">
                  {c.fullMSE}
                </div>

                <div className="bg-[#E9EEF3] p-3.5 border border-[#D5DEE7] rounded-xl">
                  <span className="font-mono font-bold text-[10px] text-[#1B2A41] uppercase block mb-1">
                    Akut Klinik Eylem & Yönetim:
                  </span>
                  <p className="text-[#0F1C2E] text-xs leading-relaxed">{c.acuteAction}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: GLOSSARY */}
      {activeTab === 'glossary' && (
        <div className="space-y-4">
          <div className="p-4 sm:p-5 bg-[#E9EEF3] border border-[#D5DEE7] flex flex-col sm:flex-row items-center justify-between gap-3 rounded-2xl">
            <div>
              <h4 className="font-bold text-base text-[#0F1C2E] font-serif">Deskriptif Psikopatoloji Sözlüğü</h4>
              <p className="text-xs text-[#3B4E5C]">Tüm MSE terimleri ve klinik karşılıkları</p>
            </div>
            <div className="relative w-full sm:w-80">
              <Search className="w-3.5 h-3.5 text-[#566A77] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Terim veya tanım ara..."
                value={glossarySearch}
                onChange={(e) => setGlossarySearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs bg-white border border-[#d6dedb] text-[#0F1C2E] placeholder-[#5E6E7E] focus:outline-none focus:border-[#1B2A41] rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {allGlossaryTerms.map((item, idx) => (
              <div key={idx} className="p-4 sm:p-5 bg-white border border-[#D5DEE7] hover:border-[#D5DEE7] transition-colors space-y-2.5 rounded-2xl">
                <div className="flex items-center justify-between gap-2">
                  <h5 className="font-bold text-sm text-[#0F1C2E] font-serif">
                    {item.term}
                  </h5>
                  {item.anchorScore !== undefined && (
                    <span className={`font-mono tabular-nums text-[10px] px-2 py-0.5 border rounded-md shrink-0 ${
                      item.anchorScore === 3 ? 'bg-[#8c2d29] text-white border-[#8c2d29] font-bold' :
                      item.anchorScore === 2 ? 'bg-[#1B2A41] text-white border-[#1B2A41]' :
                      'bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7]'
                    }`}>
                      Çıpa: {item.anchorScore}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#3B4E5C] leading-relaxed">{item.definition}</p>
                {item.sampleSentence && (
                  <div className="bg-[#F7F8F6] p-2.5 border border-[#D5DEE7] text-[11px] font-mono text-[#0F1C2E] rounded-lg">
                    "{item.sampleSentence}"
                  </div>
                )}
                <div className="pt-1 text-[10px] font-mono text-[#566A77]">
                  Kategori: {item.categoryTitle}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
