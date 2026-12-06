import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  X,
  BookOpen,
  Compass,
  Calculator,
  ArrowRight,
  Sparkles,
  Pill,
  Flame,
  Brain,
  Filter
} from 'lucide-react';
import { DISORDERS_DATA } from '../data/disordersData';
import { CLINICAL_GUIDELINES_DATA } from '../data/guidelinesData';
import { SCALES_DATA } from '../data/scalesData';
import { MEDICATIONS_DATA } from '../data/medicationsData';
import { EMERGENCY_TOPICS_DATA } from '../data/emergencyData';
import { COMMON_SYMPTOMS_DATA } from '../data/commonSymptomsData';
import { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ENGLISH_DISORDER_NAMES,
  ENGLISH_DRUG_CLASS,
  ENGLISH_GENERIC_MED_NAMES,
  ENGLISH_SCALE_TITLES,
  ENGLISH_EXPERIMENTAL_META,
  ENGLISH_EMERGENCY_META,
  ENGLISH_PSYCHODYNAMIC_ARTICLES,
  getEnglishSymptomView
} from '../i18n/enContentMap';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (section: NavSection, targetId?: string) => void;
  onSwitchPortal?: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  initialQuery?: string;
}

type SearchCategory =
  | 'all'
  | 'concepts'
  | 'disorders'
  | 'medications'
  | 'scales'
  | 'tools'
  | 'emergency'
  | 'guidelines'
  | 'psychodynamic';

// Turkish & English character-tolerant normalization
function normalizeTurkish(str: string): string {
  if (!str) return '';
  return str
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .trim();
}

interface SearchResultItem {
  id: string;
  category: SearchCategory;
  categoryLabel: string;
  title: string;
  subtitle: string;
  badge?: string;
  icon: React.ReactNode;
  action: () => void;
}

export const QuickSearchModal: React.FC<QuickSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onSwitchPortal,
  initialQuery = ''
}) => {
  const { isEn } = useLanguage();
  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<SearchCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      if (initialQuery) {
        setQuery(initialQuery);
      }
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    } else {
      setQuery('');
      setSelectedCategory('all');
      setSelectedIndex(0);
    }
  }, [isOpen, initialQuery]);

  const normQuery = useMemo(() => normalizeTurkish(query), [query]);

  // Comprehensive multi-domain bilingual search results
  const allResults = useMemo<SearchResultItem[]>(() => {
    if (!normQuery) return [];

    const items: SearchResultItem[] = [];

    // 0. Symptoms & Psychiatry A-Z (lay synonyms, medical terms, syndromes)
    COMMON_SYMPTOMS_DATA.forEach(sym => {
      const symEn = getEnglishSymptomView(sym);
      const match =
        normalizeTurkish(sym.label).includes(normQuery) ||
        normalizeTurkish(sym.medicalTerm).includes(normQuery) ||
        normalizeTurkish(sym.englishTerm).includes(normQuery) ||
        normalizeTurkish(sym.category).includes(normQuery) ||
        normalizeTurkish(symEn.label).includes(normQuery) ||
        normalizeTurkish(symEn.categoryEn).includes(normQuery) ||
        sym.laySynonyms.some(syn => normalizeTurkish(syn).includes(normQuery));

      if (match) {
        items.push({
          id: `az-${sym.slug}`,
          category: 'concepts',
          categoryLabel: isEn ? 'Psychiatry A–Z' : 'Psikiyatri A–Z',
          title: isEn
            ? `${symEn.label} (${sym.englishTerm})`
            : `${sym.label} (${sym.medicalTerm})`,
          subtitle: isEn
            ? `${symEn.categoryEn} · ${symEn.shortAnswer.slice(0, 80)}...`
            : `${sym.category} · ${sym.shortAnswer.slice(0, 75)}...`,
          badge: isEn ? symEn.categoryEn : sym.category,
          icon: <Brain className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) {
              onSwitchPortal('patient', undefined, `${isEn ? 'symptoms' : 'belirtiler'}/${sym.slug}`);
            } else {
              onNavigate('disorders');
            }
            onClose();
          }
        });
      }
    });

    // 1. Disorders
    DISORDERS_DATA.forEach(d => {
      const enMeta = ENGLISH_DISORDER_NAMES[d.id];
      const match =
        normalizeTurkish(d.name).includes(normQuery) ||
        normalizeTurkish(d.category).includes(normQuery) ||
        normalizeTurkish(d.dsmCode).includes(normQuery) ||
        normalizeTurkish(d.summary).includes(normQuery) ||
        (enMeta && (normalizeTurkish(enMeta.name).includes(normQuery) || normalizeTurkish(enMeta.category).includes(normQuery)));

      if (match) {
        items.push({
          id: `disorder-${d.id}`,
          category: 'disorders',
          categoryLabel: isEn ? 'Diagnosis' : 'Tanı Ölçütü',
          title: isEn && enMeta ? enMeta.name : d.name,
          subtitle: isEn && enMeta
            ? `${enMeta.category} · DSM: ${d.dsmCode}`
            : `${d.category} · DSM: ${d.dsmCode} · ${d.summary.slice(0, 75)}...`,
          badge: d.dsmCode,
          icon: <BookOpen className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            onNavigate('disorders', d.id);
            onClose();
          }
        });
      }
    });

    // 2. Medications
    MEDICATIONS_DATA.forEach(m => {
      const brandStr = m.brandNamesTR.join(' ');
      const enName = ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName;
      const enClass = ENGLISH_DRUG_CLASS[m.drugClass] || m.drugClass;
      const match =
        normalizeTurkish(m.genericName).includes(normQuery) ||
        normalizeTurkish(enName).includes(normQuery) ||
        normalizeTurkish(brandStr).includes(normQuery) ||
        normalizeTurkish(m.drugClass).includes(normQuery) ||
        normalizeTurkish(enClass).includes(normQuery) ||
        m.indications.some(ind => normalizeTurkish(ind).includes(normQuery));

      if (match) {
        items.push({
          id: `med-${m.id}`,
          category: 'medications',
          categoryLabel: isEn ? 'Drug Monograph' : 'İlaç Monografı',
          title: isEn
            ? `${enName} (${m.brandNamesTR.slice(0, 2).join(', ')})`
            : `${m.genericName} (${m.brandNamesTR.slice(0, 2).join(', ')})`,
          subtitle: isEn
            ? m.isDraft
              ? `${enClass} · Under editorial review`
              : `${enClass} · t1/2: ${m.halfLife} · Start: ${m.startingDose}`
            : m.isDraft
              ? `${m.drugClass} · Henüz düzenleniyor`
              : `${m.drugClass} · Başlangıç: ${m.startingDose} · Hedef: ${m.targetDose}`,
          badge: isEn ? enClass : m.drugClass,
          icon: <Pill className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            onNavigate('treatments', m.id);
            onClose();
          }
        });
      }
    });

    // 3. Scales
    SCALES_DATA.forEach(s => {
      const enTitle = ENGLISH_SCALE_TITLES[s.id] || s.officialName || s.name;
      const match =
        normalizeTurkish(s.code).includes(normQuery) ||
        normalizeTurkish(s.name).includes(normQuery) ||
        normalizeTurkish(enTitle).includes(normQuery) ||
        normalizeTurkish(s.targetCondition).includes(normQuery) ||
        normalizeTurkish(s.category).includes(normQuery);

      if (match) {
        items.push({
          id: `scale-${s.id}`,
          category: 'scales',
          categoryLabel: isEn ? 'Clinical Scale' : 'Klinik Ölçek',
          title: `[${s.code}] ${isEn ? enTitle : s.name}`,
          subtitle: isEn
            ? `${s.questions.length} Items · Clinical Severity & Cutoff Reference`
            : `${s.targetCondition} · ${s.questions.length} Soru · Zaman: ${s.timeframe}`,
          badge: s.code,
          icon: <Calculator className="w-4 h-4 text-[#724e10]" />,
          action: () => {
            onNavigate('scales', s.id);
            onClose();
          }
        });
      }
    });

    // 4. Clinical Tools & Calculators
    const tools = [
      {
        id: 'qtc',
        name: 'EKG QTc Hesaplayıcı',
        enName: 'ECG QTc Calculator',
        desc: 'Fridericia, Bazett, Framingham ve Hodges formülleri ile kare sayısı analizi',
        enDesc: 'Fridericia, Bazett, Framingham, and Hodges correction formulas',
        section: 'tables' as NavSection
      },
      {
        id: 'crcl',
        name: 'Kreatinin Klerensi (CrCl)',
        enName: 'Creatinine Clearance (CrCl)',
        desc: 'Cockcroft-Gault formülü ve böbrek yetmezliği doz ayarlaması',
        enDesc: 'Cockcroft-Gault equation and renal dose adjustment reference',
        section: 'tables' as NavSection
      },
      {
        id: 'lithium',
        name: 'Lityum Düzey & Doz Tahmincisi',
        enName: 'Lithium Level & Dose Estimator',
        desc: 'Mevcut lityum kan konsantrasyonundan hedef doza lineer modelleme',
        enDesc: 'Linear pharmacokinetic dosing estimation from serum lithium concentration',
        section: 'tables' as NavSection
      },
      {
        id: 'interactions',
        name: 'İlaç & Besin Etkileşim Radarı',
        enName: 'Drug & Food Interaction Radar',
        desc: 'CYP450 inhibisyonu, serotonin sendromu, QTc riski ve gıda etkileşimleri',
        enDesc: 'CYP450 metabolism, serotonin syndrome, QTc prolongation, and dietary risks',
        section: 'tables' as NavSection
      },
      {
        id: 'switching',
        name: 'Antipsikotik CPZ Eşdeğerliği & Switch Simülatörü',
        enName: 'Antipsychotic CPZ Equivalence & Cross-Titration',
        desc: 'Klorpromazin eşdeğer dozu ve çapraz titrasyon planı',
        enDesc: 'Chlorpromazine equivalents and antipsychotic cross-titration planner',
        section: 'tables' as NavSection
      },
      {
        id: 'mse',
        name: 'MSE Atlası & Canlı Epikriz Oluşturucu',
        enName: 'MSE Atlas & Live Note Builder',
        desc: 'Ruhsal durum muayenesi terim atlası ve otomatik adli epikriz metni',
        enDesc: 'Mental Status Examination terminology atlas and structured clinical write-up',
        section: 'assessment' as NavSection
      }
    ];

    tools.forEach(t => {
      const match =
        normalizeTurkish(t.name).includes(normQuery) ||
        normalizeTurkish(t.desc).includes(normQuery) ||
        normalizeTurkish(t.enName).includes(normQuery) ||
        normalizeTurkish(t.enDesc).includes(normQuery);

      if (match) {
        items.push({
          id: `tool-${t.id}`,
          category: 'tools',
          categoryLabel: isEn ? 'Clinical Tool' : 'Klinik Araç',
          title: isEn ? t.enName : t.name,
          subtitle: isEn ? t.enDesc : t.desc,
          badge: isEn ? 'Tool' : 'Araç',
          icon: <Calculator className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            onNavigate(t.section);
            onClose();
          }
        });
      }
    });

    // 4b. Experimental 3D Lab entries (All 10 exhibits)
    const experimentalTrMap: Record<string, { title: string; desc: string }> = {
      interactions: {
        title: 'Deneysel (3D): İlaç Etkileşim Ağı',
        desc: 'Lityum, Klozapin, CYP450 ve QTc ilaç etkileşimlerini 3D uzayda inceleyin'
      },
      synapse: {
        title: 'Deneysel (3D): Sinaptik Reseptör Laboratuvarı',
        desc: 'SERT, 5-HT2A, D2 ve GABA-A reseptör farmakolojisinin 3D simülasyonu'
      },
      pk: {
        title: 'Deneysel (3D): Farmakokinetik & Kararlı Durum',
        desc: 'Sertralin, fluoksetin, venlafaksin ve lityum kararlı durum plazma eğrileri'
      },
      circuits: {
        title: 'Deneysel (3D): Beyin Devreleri & Limbik Atlas',
        desc: 'Prefrontal korteks, amigdala, hipokampus ve OKB CSTC devrelerinin 3D modeli'
      },
      sleep: {
        title: 'Deneysel (3D): Uyku Mimarisi & Sirkadiyen Ritim',
        desc: 'REM/N3 uyku evreleri, SCN biyolojik saati ve mavi ışık/kafein simülasyonu'
      },
      hpa: {
        title: 'Deneysel (3D): HPA Ekseni & Kortizol Döngüsü',
        desc: 'Hipotalamus CRH, hipofiz ACTH ve adrenal kortizol stres aksı simülasyonu'
      },
      autonomic: {
        title: 'Deneysel (3D): Otonom Sinir Sistemi & Vagus',
        desc: 'Sempatik panik yanıtı, vagal fren, kalp hızı değişkenliği (HRV) ve nefes'
      },
      neuromodulation: {
        title: 'Deneysel (3D): rTMS, tDCS & EKT Laboratuvarı',
        desc: 'Manyetik bobin akısı, DLPFC uyarımı ve girişimsel nöromodülasyon atlası'
      },
      mindmap: {
        title: 'Deneysel (3D): Psikiyatrik Zihin & Tanı Haritası',
        desc: 'Tanılar, nörobiyoloji/psikodinamik katman ve terapiler arası 3D ağ'
      },
      defense: {
        title: 'Deneysel (3D): Savunma Mekanizmaları & Benlik',
        desc: 'İlkel, nevrotik ve olgun ego savunma kalkanlarının psikodinamik 3D modeli'
      }
    };

    ENGLISH_EXPERIMENTAL_META.forEach((exp) => {
      const trMeta = experimentalTrMap[exp.key];
      const match =
        normalizeTurkish(trMeta.title).includes(normQuery) ||
        normalizeTurkish(trMeta.desc).includes(normQuery) ||
        normalizeTurkish(exp.label).includes(normQuery) ||
        normalizeTurkish(exp.caption).includes(normQuery) ||
        (normalizeTurkish('experimental 3d deneysel zihin haritasi').includes(normQuery) &&
          normQuery.length >= 2 &&
          ('experimental'.includes(normQuery) ||
            'deneysel'.includes(normQuery) ||
            '3d'.includes(normQuery)));
      if (match) {
        items.push({
          id: `exp-${exp.key}`,
          category: 'tools',
          categoryLabel: isEn ? 'Experimental (3D)' : 'Deneysel (3D)',
          title: isEn ? `Experimental: ${exp.label}` : trMeta.title,
          subtitle: isEn ? exp.caption : trMeta.desc,
          badge: '3D Lab',
          icon: <Sparkles className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) onSwitchPortal('experimental', undefined, isEn ? exp.enSlug : exp.trSlug);
            onClose();
          }
        });
      }
    });

    // 5. Emergency Protocols
    EMERGENCY_TOPICS_DATA.forEach(e => {
      const enEm = ENGLISH_EMERGENCY_META[e.id];
      const match =
        normalizeTurkish(e.title).includes(normQuery) ||
        normalizeTurkish(e.category).includes(normQuery) ||
        normalizeTurkish(e.quickSummary || '').includes(normQuery) ||
        (enEm && (normalizeTurkish(enEm.title).includes(normQuery) || normalizeTurkish(enEm.desc).includes(normQuery)));

      if (match) {
        items.push({
          id: `emergency-${e.id}`,
          category: 'emergency',
          categoryLabel: isEn ? 'Emergency Protocol' : 'Acil Protokol',
          title: isEn && enEm ? enEm.title : e.title,
          subtitle: isEn && enEm ? enEm.desc : `${e.category} · ${(e.quickSummary || '').slice(0, 80)}...`,
          badge: isEn ? '988 / 112' : '112 / Acil',
          icon: <Flame className="w-4 h-4 text-[#8c2d29]" />,
          action: () => {
            onNavigate('emergency');
            onClose();
          }
        });
      }
    });

    // 6. Guidelines
    CLINICAL_GUIDELINES_DATA.forEach(g => {
      const match =
        normalizeTurkish(g.title).includes(normQuery) ||
        normalizeTurkish(g.category).includes(normQuery) ||
        normalizeTurkish(g.sourceReference).includes(normQuery) ||
        normalizeTurkish(g.executiveSummary).includes(normQuery);

      if (match) {
        items.push({
          id: `guideline-${g.id}`,
          category: 'guidelines',
          categoryLabel: isEn ? 'Guideline' : 'Kılavuz',
          title: g.title,
          subtitle: `${g.sourceReference} · ${g.executiveSummary.slice(0, 80)}...`,
          badge: g.shortTitle,
          icon: <Compass className="w-4 h-4 text-blue-500" />,
          action: () => {
            onNavigate('references');
            onClose();
          }
        });
      }
    });

    // 7. Psychodynamic Concepts
    const psychConcepts = [
      { id: '1', title: 'Bilinçdışı ve Buzdağı Metaforu', cat: 'İç Dünya & Ego' },
      { id: '2', title: 'Çocukluk Şablonları & Bağlanma', cat: 'Gelişim & Ebeveynlik' },
      { id: '3', title: 'Bölme (Splitting) Savunması', cat: 'Savunma Mekanizmaları' },
      { id: '4', title: 'Yansıtma (Projeksiyon)', cat: 'Savunma Mekanizmaları' },
      { id: '5', title: 'Yansıtmalı Özdeşim (Melanie Klein)', cat: 'Savunma Mekanizmaları' },
      { id: '6', title: 'Yer Değiştirme (Displacement)', cat: 'Savunma Mekanizmaları' },
      { id: '7', title: 'Yüceltme (Sublimasyon - Olgun Savunma)', cat: 'Savunma Mekanizmaları' }
    ];

    psychConcepts.forEach(p => {
      const enArticle = ENGLISH_PSYCHODYNAMIC_ARTICLES[Number(p.id)];
      const match =
        normalizeTurkish(p.title).includes(normQuery) ||
        normalizeTurkish(p.cat).includes(normQuery) ||
        (enArticle &&
          (normalizeTurkish(enArticle.title).includes(normQuery) ||
            normalizeTurkish(enArticle.concept).includes(normQuery) ||
            normalizeTurkish(enArticle.categoryLabel).includes(normQuery)));

      if (match) {
        items.push({
          id: `psych-${p.id}`,
          category: 'psychodynamic',
          categoryLabel: isEn ? 'Psychodynamic' : 'Psikodinamik',
          title: isEn && enArticle ? enArticle.title : p.title,
          subtitle: isEn && enArticle
            ? `${enArticle.categoryLabel} · ${enArticle.concept}`
            : `${p.cat} · Kuramsal ve Pratik Psikanalitik İçgörü`,
          badge: isEn ? 'Psychodynamic' : 'Psikodinamik',
          icon: <Brain className="w-4 h-4 text-[#1B2A41]" />,
          action: () => {
            if (onSwitchPortal) onSwitchPortal('psychodynamic', undefined, p.id);
            onClose();
          }
        });
      }
    });

    return items;
  }, [normQuery, onNavigate, onSwitchPortal, onClose, isEn]);

  // Filtered by selected category tab
  const filteredResults = useMemo(() => {
    if (selectedCategory === 'all') return allResults;
    return allResults.filter(r => r.category === selectedCategory);
  }, [allResults, selectedCategory]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev < filteredResults.length - 1 ? prev + 1 : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev > 0 ? prev - 1 : Math.max(0, filteredResults.length - 1)));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const active = filteredResults[selectedIndex];
        if (active) {
          active.action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredResults, selectedIndex, onClose]);

  if (!isOpen) return null;

  const filterPills: { id: SearchCategory; label: string }[] = isEn
    ? [
        { id: 'all', label: 'All' },
        { id: 'concepts', label: 'Symptoms & A–Z' },
        { id: 'disorders', label: 'Disorders' },
        { id: 'medications', label: 'Medications' },
        { id: 'scales', label: 'Scales' },
        { id: 'tools', label: 'Tools' },
        { id: 'emergency', label: 'Emergency' },
        { id: 'guidelines', label: 'Guidelines' },
        { id: 'psychodynamic', label: 'Psychodynamic' }
      ]
    : [
        { id: 'all', label: 'Tümü' },
        { id: 'concepts', label: 'Belirtiler & A–Z' },
        { id: 'disorders', label: 'Tanılar' },
        { id: 'medications', label: 'İlaçlar' },
        { id: 'scales', label: 'Ölçekler' },
        { id: 'tools', label: 'Araçlar' },
        { id: 'emergency', label: 'Acil' },
        { id: 'guidelines', label: 'Kılavuzlar' },
        { id: 'psychodynamic', label: 'Psikodinamik' }
      ];

  const suggestedTags = isEn
    ? ['Sertraline', 'PHQ-9', 'QTc Calculator', 'Bipolar Disorder', 'Serotonin Syndrome', 'Catatonia', 'Lithium', 'Splitting']
    : ['Sertralin', 'PHQ-9', 'QTc Hesaplayıcı', 'Bipolar Bozukluk', 'Serotonin Sendromu', 'Katatoni', 'Lityum Dozu', 'Bölme (Splitting)'];

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-[#0F1C2E]/40 backdrop-blur-xs flex items-start justify-center pt-8 sm:pt-16 px-3 sm:px-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="global-search-title"
    >
      <div
        className="w-full max-w-2xl bg-[#F7F8F6] shadow-xl border border-[#D5DEE7] text-[#0F1C2E] flex flex-col max-h-[85vh] rounded-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-3.5 sm:p-4 border-b border-[#D5DEE7] bg-white flex items-center gap-3">
          <Search className="w-5 h-5 text-[#1B2A41] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            id="global-search-title"
            placeholder={
              isEn
                ? 'Search disorders, medications, scales, QTc, emergency protocols, or concepts (e.g. Lithium, PHQ-9, Panic)...'
                : 'Tanı, ilaç, ölçek, QTc, acil protokol veya kavram ara (örn. Lityum, PHQ-9, Panik, Sertralin)...'
            }
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="flex-1 bg-transparent border-none text-[#0F1C2E] placeholder-[#5E6E7E] text-sm sm:text-base focus:outline-none font-sans"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1.5 text-[#566A77] hover:text-[#1B2A41] rounded-lg cursor-pointer min-w-[32px] min-h-[32px] flex items-center justify-center"
              aria-label={isEn ? 'Clear Search' : 'Aramayı Temizle'}
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-[#566A77] bg-[#F7F8F6] border border-[#D5DEE7] rounded">
            ESC
          </kbd>
        </div>

        {/* Category Filters Bar */}
        <div className="px-3.5 py-2 border-b border-[#D5DEE7] bg-[#F7F8F6] flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          <span className="text-[10px] font-mono uppercase text-[#566A77] mr-1 flex items-center gap-1 font-semibold shrink-0">
            <Filter className="w-3 h-3" />
            <span>{isEn ? 'Filter:' : 'Filtre:'}</span>
          </span>
          {filterPills.map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id);
                setSelectedIndex(0);
              }}
              className={`min-h-[32px] px-2.5 py-1 text-xs font-medium transition-all whitespace-nowrap cursor-pointer rounded-lg border shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-[#1B2A41] border-[#1B2A41] text-white font-semibold'
                  : 'bg-white text-[#4E616E] hover:text-[#1B2A41] border-[#D5DEE7]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Results Container */}
        <div
          ref={resultsContainerRef}
          className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-1.5 max-h-[60vh] scrollbar-thin"
        >
          {!query ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-10 h-10 bg-[#E9EEF3] text-[#1B2A41] rounded-xl flex items-center justify-center mx-auto">
                <Sparkles className="w-5 h-5" />
              </div>
              <p className="text-sm font-semibold text-[#0F1C2E] font-serif">
                {isEn ? 'Clinical Psychiatry Search' : 'Klinik Psikiyatri Arama'}
              </p>
              <p className="text-xs text-[#4E616E] max-w-sm mx-auto leading-relaxed">
                {isEn
                  ? 'Quickly search medications, diagnostic criteria, rating scales, emergency protocols, symptoms, or psychodynamic concepts.'
                  : 'İlaç adları, tanı kriterleri, psikometrik ölçekler, acil kriz protokolleri veya psikodinamik kavramları hızla arayın.'}
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-1.5 max-w-md mx-auto">
                {suggestedTags.map(tag => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="min-h-[32px] text-xs px-2.5 py-1 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border border-[#D5DEE7] transition-all cursor-pointer rounded-lg"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : filteredResults.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#4E616E] space-y-1">
              <p className="font-semibold text-sm text-[#0F1C2E]">
                {isEn ? 'No Results Found' : 'Sonuç Bulunamadı'}
              </p>
              <p>
                {isEn
                  ? `No diagnosis, medication, scale, or guideline matched "${query}". Please check your spelling.`
                  : `"${query}" ile eşleşen bir tanı, ilaç, ölçek veya kılavuz bulunamadı. Yazımı kontrol ediniz.`}
              </p>
            </div>
          ) : (
            filteredResults.map((item, idx) => {
              const isSelected = selectedIndex === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-left p-3 rounded-xl transition-all cursor-pointer flex items-center justify-between gap-3 border ${
                    isSelected
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-white text-[#0F1C2E] hover:bg-[#E9EEF3] border-[#D5DEE7]'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={`mt-0.5 p-1.5 rounded-lg shrink-0 ${
                      isSelected
                        ? 'bg-white/15 text-white'
                        : 'bg-[#E9EEF3] text-[#1B2A41]'
                    }`}>
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-semibold truncate ${
                          isSelected ? 'text-white' : 'text-[#0F1C2E]'
                        }`}>
                          {item.title}
                        </span>
                        <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded border shrink-0 ${
                          isSelected
                            ? 'bg-white/15 border-white/25 text-white'
                            : 'bg-[#F7F8F6] border-[#D5DEE7] text-[#4E616E]'
                        }`}>
                          {item.categoryLabel}
                        </span>
                      </div>
                      <p className={`text-[11px] truncate mt-0.5 ${
                        isSelected ? 'text-white/80' : 'text-[#4E616E]'
                      }`}>
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${
                    isSelected ? 'translate-x-0.5 text-white' : 'text-[#566A77]'
                  }`} />
                </button>
              );
            })
          )}
        </div>

        {/* Footer info strip */}
        <div className="px-4 py-2 border-t border-[#D5DEE7] bg-[#F7F8F6] flex items-center justify-between text-[11px] text-[#566A77]">
          <span>
            {filteredResults.length} {isEn ? 'results found' : 'sonuç bulundu'}
          </span>
          <div className="hidden sm:flex items-center gap-2">
            <span>
              {isEn ? 'Navigate' : 'Seçmek için'}{' '}
              <kbd className="font-mono bg-white border border-[#D5DEE7] px-1 rounded">↑</kbd>{' '}
              <kbd className="font-mono bg-white border border-[#D5DEE7] px-1 rounded">↓</kbd>
            </span>
            <span>
              {isEn ? 'Open' : 'Açmak için'}{' '}
              <kbd className="font-mono bg-white border border-[#D5DEE7] px-1 rounded">ENTER</kbd>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
