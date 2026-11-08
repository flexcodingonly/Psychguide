import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Search, 
  X, 
  BookOpen, 
  Compass, 
  AlertTriangle, 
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
import { DRUG_INTERACTIONS_DATA } from '../data/interactionsData';
import { MSE_DATA } from '../data/mseData';
import { SCALES_DATA } from '../data/scalesData';
import { MEDICATIONS_DATA } from '../data/medicationsData';
import { EMERGENCY_TOPICS_DATA } from '../data/emergencyData';
import { NavSection, UserPortalMode } from '../types';

interface QuickSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (section: NavSection, targetId?: string) => void;
  onSwitchPortal?: (portal: UserPortalMode) => void;
}

type SearchCategory = 
  | 'all' 
  | 'disorders' 
  | 'medications' 
  | 'scales' 
  | 'tools' 
  | 'emergency' 
  | 'guidelines'
  | 'psychodynamic';

// Turkish character-tolerant normalization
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
  onSwitchPortal
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<SearchCategory>('all');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    } else {
      setQuery('');
      setSelectedCategory('all');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  const normQuery = useMemo(() => normalizeTurkish(query), [query]);

  // Comprehensive multi-domain search results
  const allResults = useMemo<SearchResultItem[]>(() => {
    if (!normQuery) return [];

    const items: SearchResultItem[] = [];

    // 1. Tanılar (Disorders)
    DISORDERS_DATA.forEach(d => {
      const match = 
        normalizeTurkish(d.name).includes(normQuery) ||
        normalizeTurkish(d.category).includes(normQuery) ||
        normalizeTurkish(d.dsmCode).includes(normQuery) ||
        normalizeTurkish(d.summary).includes(normQuery);

      if (match) {
        items.push({
          id: `disorder-${d.id}`,
          category: 'disorders',
          categoryLabel: 'Tanı Ölçütü',
          title: d.name,
          subtitle: `${d.category} · DSM: ${d.dsmCode} · ${d.summary.slice(0, 75)}...`,
          badge: d.dsmCode,
          icon: <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />,
          action: () => {
            onNavigate('disorders', d.id);
            onClose();
          }
        });
      }
    });

    // 2. İlaçlar (Medications)
    MEDICATIONS_DATA.forEach(m => {
      const brandStr = m.brandNamesTR.join(' ');
      const match = 
        normalizeTurkish(m.genericName).includes(normQuery) ||
        normalizeTurkish(brandStr).includes(normQuery) ||
        normalizeTurkish(m.drugClass).includes(normQuery) ||
        m.indications.some(ind => normalizeTurkish(ind).includes(normQuery));

      if (match) {
        items.push({
          id: `med-${m.id}`,
          category: 'medications',
          categoryLabel: 'İlaç Monografı',
          title: `${m.genericName} (${m.brandNamesTR.slice(0, 2).join(', ')})`,
          subtitle: `${m.drugClass} · Başlangıç: ${m.startingDose} · Hedef: ${m.targetDose}`,
          badge: m.drugClass,
          icon: <Pill className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
          action: () => {
            onNavigate('treatments', m.id);
            onClose();
          }
        });
      }
    });

    // 3. Ölçekler (Scales)
    SCALES_DATA.forEach(s => {
      const match = 
        normalizeTurkish(s.code).includes(normQuery) ||
        normalizeTurkish(s.name).includes(normQuery) ||
        normalizeTurkish(s.targetCondition).includes(normQuery) ||
        normalizeTurkish(s.category).includes(normQuery);

      if (match) {
        items.push({
          id: `scale-${s.id}`,
          category: 'scales',
          categoryLabel: 'Klinik Ölçek',
          title: `[${s.code}] ${s.name}`,
          subtitle: `${s.targetCondition} · ${s.questions.length} Soru · Zaman: ${s.timeframe}`,
          badge: s.code,
          icon: <Calculator className="w-4 h-4 text-amber-600 dark:text-amber-400" />,
          action: () => {
            onNavigate('scales', s.id);
            onClose();
          }
        });
      }
    });

    // 4. Klinik Araçlar & Hesaplayıcılar
    const tools = [
      { id: 'qtc', name: 'EKG QTc Hesaplayıcı', desc: 'Fridericia, Bazett, Framingham ve Hodges formülleri ile kare sayısı analizi', section: 'tables' as NavSection },
      { id: 'crcl', name: 'Kreatinin Klerensi (CrCl)', desc: 'Cockcroft-Gault formülü ve böbrek yetmezliği doz ayarlaması', section: 'tables' as NavSection },
      { id: 'lithium', name: 'Lityum Düzey & Doz Tahmincisi', desc: 'Mevcut lityum kan konsantrasyonundan hedef doza lineer modelleme', section: 'tables' as NavSection },
      { id: 'interactions', name: 'İlaç & Besin Etkileşim Radarı', desc: 'CYP450 inhibisyonu, serotonin sendromu, QTc riski ve gıda etkileşimleri', section: 'tables' as NavSection },
      { id: 'switching', name: 'Antipsikotik CPZ Eşdeğerliği & Switch Simülatörü', desc: 'Klorpromazin eşdeğer dozu ve çapraz titrasyon planı', section: 'tables' as NavSection },
      { id: 'mse', name: 'MSE Atlası & Canlı Epikriz Oluşturucu', desc: 'Ruhsal durum muayenesi terim atlası ve otomatik adli epikriz metni', section: 'assessment' as NavSection }
    ];

    tools.forEach(t => {
      const match = 
        normalizeTurkish(t.name).includes(normQuery) ||
        normalizeTurkish(t.desc).includes(normQuery);

      if (match) {
        items.push({
          id: `tool-${t.id}`,
          category: 'tools',
          categoryLabel: 'Klinik Araç',
          title: t.name,
          subtitle: t.desc,
          badge: 'Araç',
          icon: <Calculator className="w-4 h-4 text-teal-600 dark:text-teal-400" />,
          action: () => {
            onNavigate(t.section);
            onClose();
          }
        });
      }
    });

    // 5. Acil Protokoller (Emergency)
    EMERGENCY_TOPICS_DATA.forEach(e => {
      const match = 
        normalizeTurkish(e.title).includes(normQuery) ||
        normalizeTurkish(e.category).includes(normQuery) ||
        normalizeTurkish(e.quickSummary || '').includes(normQuery);

      if (match) {
        items.push({
          id: `emergency-${e.id}`,
          category: 'emergency',
          categoryLabel: 'Acil Protokol',
          title: e.title,
          subtitle: `${e.category} · ${(e.quickSummary || '').slice(0, 80)}...`,
          badge: '112 / Acil',
          icon: <Flame className="w-4 h-4 text-rose-600 dark:text-rose-400" />,
          action: () => {
            onNavigate('emergency');
            onClose();
          }
        });
      }
    });

    // 6. Kılavuzlar (Guidelines)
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
          categoryLabel: 'Kılavuz',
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

    // 7. Psikodinamik Kavramlar (Psychodynamics)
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
      const match = 
        normalizeTurkish(p.title).includes(normQuery) ||
        normalizeTurkish(p.cat).includes(normQuery);

      if (match) {
        items.push({
          id: `psych-${p.id}`,
          category: 'psychodynamic',
          categoryLabel: 'Psikodinamik',
          title: p.title,
          subtitle: `${p.cat} · Kuramsal ve Pratik Psikanalitik İçgörü`,
          badge: 'Psikodinamik',
          icon: <Brain className="w-4 h-4 text-purple-600 dark:text-purple-400" />,
          action: () => {
            if (onSwitchPortal) onSwitchPortal('psychodynamic');
            onClose();
          }
        });
      }
    });

    return items;
  }, [normQuery, onNavigate, onSwitchPortal, onClose]);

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

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-start justify-center pt-8 sm:pt-16 px-3 sm:px-4 animate-in fade-in duration-150"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="global-search-title"
    >
      <div 
        className="w-full max-w-2xl bg-white dark:bg-[#111215] shadow-2xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 flex flex-col max-h-[85vh] rounded-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-3.5 sm:p-4 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111215] flex items-center gap-3">
          <Search className="w-5 h-5 text-neutral-500 dark:text-neutral-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            id="global-search-title"
            placeholder="Tanı, ilaç, ölçek, QTc, acil protokol veya kavram ara (örn. Lityum, PHQ-9, Panik, Sertralin)..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            className="flex-1 bg-transparent border-none text-neutral-900 dark:text-white placeholder-neutral-400 text-sm sm:text-base focus:outline-none font-sans"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1.5 text-neutral-400 hover:text-black dark:hover:text-white rounded-lg cursor-pointer min-w-[32px] min-h-[32px] flex items-center justify-center"
              aria-label="Aramayı Temizle"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded">
            ESC
          </kbd>
        </div>

        {/* Category Filters Bar */}
        <div className="px-3.5 py-2 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/70 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
          <span className="text-[10px] font-mono uppercase text-neutral-500 dark:text-neutral-400 mr-1 flex items-center gap-1 font-semibold shrink-0">
            <Filter className="w-3 h-3" />
            <span>Filtre:</span>
          </span>
          {[
            { id: 'all', label: 'Tümü' },
            { id: 'disorders', label: 'Tanılar' },
            { id: 'medications', label: 'İlaçlar' },
            { id: 'scales', label: 'Ölçekler' },
            { id: 'tools', label: 'Araçlar' },
            { id: 'emergency', label: 'Acil' },
            { id: 'guidelines', label: 'Kılavuzlar' },
            { id: 'psychodynamic', label: 'Psikodinamik' }
          ].map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id as SearchCategory);
                setSelectedIndex(0);
              }}
              className={`min-h-[32px] px-2.5 py-1 text-xs font-medium transition-all whitespace-nowrap cursor-pointer rounded-lg border shrink-0 ${
                selectedCategory === cat.id
                  ? 'bg-neutral-900 dark:bg-white border-neutral-900 dark:border-white text-white dark:text-neutral-950 shadow-2xs font-semibold'
                  : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white border-neutral-200 dark:border-neutral-700'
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
              <div className="w-10 h-10 bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 rounded-xl flex items-center justify-center mx-auto shadow-2xs">
                <Sparkles className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
              </div>
              <p className="text-sm font-semibold text-neutral-900 dark:text-white font-display">
                Akademik Psikiyatri ve Klinik Başvuru Arama Motoru
              </p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-sm mx-auto leading-relaxed">
                İlaç adları, tanı kriterleri, psikometrik ölçekler, acil kriz protokolleri veya psikodinamik kavramları hızla arayın.
              </p>
              <div className="pt-2 flex flex-wrap justify-center gap-1.5 max-w-md mx-auto">
                {['Sertralin', 'PHQ-9', 'QTc Hesaplayıcı', 'Bipolar Bozukluk', 'Serotonin Sendromu', 'Katatoni', 'Lityum Dozu', 'Bölme (Splitting)'].map(tag => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="min-h-[32px] text-xs px-2.5 py-1 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white border border-neutral-200 dark:border-neutral-700 transition-all cursor-pointer rounded-lg"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : filteredResults.length === 0 ? (
            <div className="py-12 text-center text-xs text-neutral-500 dark:text-neutral-400 space-y-1">
              <p className="font-semibold text-sm text-neutral-800 dark:text-neutral-200">Sonuç Bulunamadı</p>
              <p>&quot;{query}&quot; ile eşleşen bir tanı, ilaç, ölçek veya kılavuz bulunamadı. Yazımı kontrol ediniz.</p>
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
                      ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 border-neutral-900 dark:border-white shadow-xs'
                      : 'bg-white dark:bg-[#111215] text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 border-neutral-200/80 dark:border-neutral-800'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className={`mt-0.5 p-1.5 rounded-lg shrink-0 ${
                      isSelected 
                        ? 'bg-neutral-800 dark:bg-neutral-200 text-white dark:text-neutral-950' 
                        : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
                    }`}>
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-semibold truncate ${
                          isSelected ? 'text-white dark:text-neutral-950' : 'text-neutral-900 dark:text-white'
                        }`}>
                          {item.title}
                        </span>
                        <span className={`text-[9px] font-mono uppercase px-1.5 py-0.2 rounded border shrink-0 ${
                          isSelected
                            ? 'bg-neutral-800 dark:bg-neutral-200 border-neutral-700 dark:border-neutral-300 text-neutral-200 dark:text-neutral-900'
                            : 'bg-neutral-100 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400'
                        }`}>
                          {item.categoryLabel}
                        </span>
                      </div>
                      <p className={`text-[11px] truncate mt-0.5 ${
                        isSelected ? 'text-neutral-300 dark:text-neutral-700' : 'text-neutral-500 dark:text-neutral-400'
                      }`}>
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${
                    isSelected ? 'translate-x-0.5 text-white dark:text-neutral-950' : 'text-neutral-400'
                  }`} />
                </button>
              );
            })
          )}
        </div>

        {/* Footer info strip */}
        <div className="px-4 py-2 border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/70 flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400">
          <span>{filteredResults.length} sonuç bulundu</span>
          <div className="hidden sm:flex items-center gap-2">
            <span>Seçmek için <kbd className="font-mono bg-neutral-200 dark:bg-neutral-800 px-1 rounded">↑</kbd> <kbd className="font-mono bg-neutral-200 dark:bg-neutral-800 px-1 rounded">↓</kbd></span>
            <span>Açmak için <kbd className="font-mono bg-neutral-200 dark:bg-neutral-800 px-1 rounded">ENTER</kbd></span>
          </div>
        </div>
      </div>
    </div>
  );
};
