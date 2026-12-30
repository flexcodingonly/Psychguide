import React, { useState, useMemo } from 'react';
import { 
  BookOpen, 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  Sparkles, 
  Bookmark, 
  BookmarkCheck,
  Copy,
  Check,
  ArrowRight,
  Layers,
  List
} from 'lucide-react';
import { DISORDERS_DATA } from '../data/disordersData';
import { Disorder } from '../types';
import { copyToClipboard } from '../utils/clipboard';
import { normalizeSearchText } from '../utils/searchNormalization';
import { CoordinateGridOrnament } from './MedicalThemeDecorations';
import { DisorderClinicalGlyph } from './ClinicalVisuals';
import { ClinicalDecisionPathwaySvg } from './ScientificVisuals';
import { useLanguage } from '../i18n/LanguageContext';
import { ENGLISH_DISORDER_NAMES } from '../i18n/enContentMap';
import { getLocalizedDisorder } from '../i18n/enClinicalData';
import { VerifiedFreshnessTag } from './VerifiedFreshnessTag';
import { AcademicCitationLinks } from './AcademicCitationBadge';
import { EvidenceLensDrawer } from './EvidenceLensDrawer';
import { extractVerifiedAcademicLinks } from '../utils/verifiedAcademicLinks';
import { getContextualRelatedLinksForDisorder } from '../data/clinicalConnections';
import { resolveRouteFromPath } from '../utils/routeCore';
import type { NavSection, UserPortalMode } from '../types';

const EN_DISORDER_CATEGORIES: Record<string, string> = {
  Tümü: 'All',
  'Duygudurum Bozuklukları': 'Mood Disorders',
  'Psikotik Bozukluklar': 'Psychotic Spectrum',
  'Anksiyete Bozuklukları': 'Anxiety Disorders',
  'OKB ve İlişkili Bozukluklar': 'OCD & Related',
  'Obsesif-Kompulsif ve İlişkili Bozukluklar': 'OCD & Related',
  'Travma ve Stresör İlişkili': 'Trauma & Stressor',
  'Travma ve Stresörle İlişkili Bozukluklar': 'Trauma & Stressor',
  'Anksiyete & Travma': 'Anxiety & Trauma',
  'Dissosiyatif Bozukluklar': 'Dissociative Disorders',
  'Kişilik Bozuklukları': 'Personality Disorders',
  'Kişilik Bozuklukları (Küme B)': 'Personality Disorders (Cluster B)',
  'Dürtü Kontrol ve Davranım Bozuklukları': 'Impulse-Control & Conduct',
  'Beslenme ve Yeme Bozuklukları': 'Feeding & Eating Disorders',
  'Yeme Bozuklukları': 'Feeding & Eating Disorders',
  'Bedensel Belirti Bozuklukları': 'Somatic Symptom',
  'Somatoform & İlişkili': 'Somatic Symptom & Related',
  'Madde Kullanım ve Bağımlılık': 'Substance Use & Addictions',
  'Bağımlılık & Toksikoloji': 'Addiction & Toxicology',
  'Nörobilişsel Bozukluklar': 'Neurocognitive Disorders',
  'Nörogelişimsel Bozukluklar': 'Neurodevelopmental',
  'Uyku-Uyanıklık Bozuklukları': 'Sleep-Wake Disorders',
  'Cinsel Sağlık ve Perinatal Psikiyatri': 'Sexual Health & Perinatal',
  'Özel Klinik Sendromlar': 'Special Clinical Syndromes',
  'Özel Klinik Tablolar / Sendromlar': 'Special Clinical Syndromes'
};

interface DisordersViewProps {
  selectedDisorderId?: string;
  bookmarkedIds?: string[];
  onToggleBookmark?: (id: string, type: 'disorder' | 'medication' | 'guideline') => void;
  onOpenConstellation?: (nodeId?: string) => void;
  onNavigatePortal?: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
}

export const DisordersView: React.FC<DisordersViewProps> = ({
  selectedDisorderId,
  bookmarkedIds = [],
  onToggleBookmark = (_id: string, _type: 'disorder' | 'medication' | 'guideline') => {},
  onOpenConstellation,
  onNavigatePortal
}) => {
  const { isEn, lang } = useLanguage();
  const [activeDisorderId, setActiveDisorderId] = useState<string>(
    selectedDisorderId || DISORDERS_DATA[0]?.id || ''
  );
  const [viewMode, setViewMode] = useState<'detail' | 'index'>('detail');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tümü');
  const [activeTab, setActiveTab] = useState<'criteria' | 'differential' | 'treatment' | 'pearls'>('criteria');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const getDisorderName = (d: Disorder) =>
    isEn ? (ENGLISH_DISORDER_NAMES[d.id]?.name || d.name) : d.name;

  const getDisorderCategory = (d: Disorder) =>
    isEn ? (ENGLISH_DISORDER_NAMES[d.id]?.category || EN_DISORDER_CATEGORIES[d.category] || d.category) : d.category;

  const getCategoryLabel = (cat: string) =>
    isEn ? (EN_DISORDER_CATEGORIES[cat] || cat) : cat;

  // Sync if selectedDisorderId prop changes externally
  React.useEffect(() => {
    if (selectedDisorderId) {
      setActiveDisorderId(selectedDisorderId);
    }
  }, [selectedDisorderId]);

  // Unique categories for filter pills
  const categories = useMemo(() => {
    const cats = Array.from(new Set(DISORDERS_DATA.map((d) => d.category)));
    return ['Tümü', ...cats];
  }, []);

  const getAlphaKey = (raw: string) =>
    raw.trim().replace(/^[^A-Za-zÇĞİÖŞÜçğıöşü]+/, '').trim();

  // Available unique first letters
  const availableLetters = useMemo(() => {
    const locale = isEn ? 'en-US' : 'tr-TR';
    const letters = new Set<string>();
    DISORDERS_DATA.forEach(d => {
      const displayName = isEn ? (ENGLISH_DISORDER_NAMES[d.id]?.name || d.name) : d.name;
      const first = getAlphaKey(displayName).charAt(0).toLocaleUpperCase(locale);
      if (/^[A-ZÇĞİÖŞÜ]$/.test(first)) letters.add(first);
    });
    return ['ALL', ...Array.from(letters).sort((a, b) => a.localeCompare(b, locale))];
  }, [isEn]);

  // Filtered disorders list
  const filteredDisorders = useMemo(() => {
    const locale = isEn ? 'en-US' : 'tr-TR';
    const q = normalizeSearchText(searchQuery);
    return DISORDERS_DATA.filter((disorder) => {
      const matchesCategory =
        selectedCategory === 'Tümü' || disorder.category === selectedCategory;
      const enMeta = ENGLISH_DISORDER_NAMES[disorder.id];
      const matchesSearch =
        !q ||
        normalizeSearchText(disorder.name).includes(q) ||
        (enMeta?.name && normalizeSearchText(enMeta.name).includes(q)) ||
        (enMeta?.category && normalizeSearchText(enMeta.category).includes(q)) ||
        normalizeSearchText(disorder.dsmCode).includes(q) ||
        normalizeSearchText(disorder.icd11Code).includes(q) ||
        normalizeSearchText(disorder.summary).includes(q);
      const displayName = isEn ? (enMeta?.name || disorder.name) : disorder.name;
      const firstLetter = getAlphaKey(displayName).charAt(0).toLocaleUpperCase(locale);
      const matchesLetter = selectedLetter === 'ALL' || firstLetter === selectedLetter;
      return matchesCategory && matchesSearch && matchesLetter;
    });
  }, [searchQuery, selectedCategory, selectedLetter, isEn]);

  // Grouped by letter for the Index view
  const groupedByLetter = useMemo(() => {
    const locale = isEn ? 'en-US' : 'tr-TR';
    const sorted = [...filteredDisorders].sort((a, b) => {
      const nameA = getAlphaKey(isEn ? (ENGLISH_DISORDER_NAMES[a.id]?.name || a.name) : a.name);
      const nameB = getAlphaKey(isEn ? (ENGLISH_DISORDER_NAMES[b.id]?.name || b.name) : b.name);
      return nameA.localeCompare(nameB, locale);
    });
    const map = new Map<string, Disorder[]>();
    sorted.forEach(d => {
      const displayName = isEn ? (ENGLISH_DISORDER_NAMES[d.id]?.name || d.name) : d.name;
      const letter = getAlphaKey(displayName).charAt(0).toLocaleUpperCase(locale);
      if (!/^[A-ZÇĞİÖŞÜ]$/.test(letter)) return;
      if (!map.has(letter)) {
        map.set(letter, []);
      }
      map.get(letter)!.push(d);
    });
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0], locale));
  }, [filteredDisorders, isEn]);

  const activeDisorder = useMemo(() => {
    const found =
      DISORDERS_DATA.find((d) => d.id === activeDisorderId) ||
      filteredDisorders[0] ||
      DISORDERS_DATA[0];
    return getLocalizedDisorder(found, lang);
  }, [activeDisorderId, filteredDisorders, lang]);

  const handleCopyCriteria = async (disorder: Disorder) => {
    const title = getDisorderName(disorder);
    const text = isEn
      ? `PSYCHIATRY Clinical Diagnostic Summary (Educational Reference):
Diagnosis: ${title} (DSM-5-TR: ${disorder.dsmCode} | ICD-11: ${disorder.icd11Code})
Duration Criterion: ${disorder.durationRequired}
Summary: ${disorder.summary}

Core Assessment Elements:
${disorder.coreCriteria.map((c, i) => `${i + 1}. ${c}`).join('\n')}

Exclusions & Organic Differential:
${disorder.exclusions.map((e) => `- ${e}`).join('\n')}

References: ${(disorder.references || ['DSM-5-TR', 'ICD-11 CDDR']).join(' · ')}
Limitation Notice: Non-copyrighted educational synthesis; does not replace official DSM-5-TR/ICD-11 full texts or comprehensive physician evaluation including medical/organic exclusion.`
      : `PSİKİYATRİ Klinik Tanı Özeti (Eğitim / Referans Notu):
Tanı: ${disorder.name} (DSM-5-TR kodu: ${disorder.dsmCode} | ICD-11 kodu: ${disorder.icd11Code})
Süre Çerçevesi: ${disorder.durationRequired}
Özet: ${disorder.summary}

Klinik Değerlendirme Maddeleri:
${disorder.coreCriteria.map((c, i) => `${i + 1}. ${c}`).join('\n')}

Dışlama & Organik Ayırıcılar:
${disorder.exclusions.map((e) => `- ${e}`).join('\n')}

Kaynakça: ${(disorder.references || ['DSM-5-TR', 'ICD-11 CDDR']).join(' · ')}
Sınırlılık & Uyarı: Bu özet telifsiz klinik referans sentezidir; resmi DSM-5-TR/ICD-11 tam metninin ve tıbbi/organik dışlama dahil yüz yüze uzman hekim muayenesinin yerini almaz.`;

    await copyToClipboard(text);
    setCopiedId(disorder.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const isBookmarked = (bookmarkedIds || []).includes(activeDisorder.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-5">
      {/* View Switcher Strip */}
      <div
        data-reader-peripheral="true"
        data-reader-ignore="true"
        className="border border-[#D5DEE7] bg-white px-4 py-3 rounded-xl flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-2.5 text-sm text-[#3B4E5C]">
          <div className="w-8 h-8 rounded-lg bg-[#E9EEF3] flex items-center justify-center">
            <BookOpen className="w-4 h-4 text-[#1B2A41]" />
          </div>
          <div>
            <span className="font-serif font-semibold text-[#0F1C2E]">
              {isEn ? 'DSM-5-TR & ICD-11 Diagnostic Catalog' : 'DSM-5-TR & ICD-11 Tanı Kataloğu'}
            </span>
            <span className="hidden sm:inline text-xs text-[#566A77] ml-2">
              • {DISORDERS_DATA.length} {isEn ? 'Clinical Entities' : 'Klinik Başlık'}
            </span>
          </div>
        </div>

        {/* View Mode Toggle: Detail vs A-Z Index */}
        <div className="inline-flex p-1 bg-[#F7F8F6] rounded-lg border border-[#D5DEE7] shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('detail')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer select-none ${
              viewMode === 'detail'
                ? 'bg-[#1B2A41] text-white'
                : 'text-[#4E616E] hover:text-[#1B2A41]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{isEn ? 'Clinical Detail' : 'Klinik Detay'}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('index')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer select-none ${
              viewMode === 'index'
                ? 'bg-[#1B2A41] text-white'
                : 'text-[#4E616E] hover:text-[#1B2A41]'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>{isEn ? 'Disorder Index (A-Z)' : 'Hastalık İndeksi (A-Z)'}</span>
          </button>
        </div>
      </div>

      {/* Section 18 Diagnostic Disclaimer Banner */}
      <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl px-4 py-3 flex items-start gap-2.5 text-xs text-[#3B4E5C] leading-relaxed">
        <ShieldCheck className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
        <p>
          <strong className="text-[#0F1C2E]">
            {isEn ? 'Diagnostic Scope & Copyright Notice:' : 'Tanısal Sınırlılık & Telif Notu:'}
          </strong>{' '}
          {isEn
            ? 'This module provides a structured educational synthesis of DSM-5-TR and ICD-11 frameworks and is not a verbatim substitute for copyrighted diagnostic manuals. Definitive psychiatric diagnosis requires ruling out medical/organic etiologies and a comprehensive clinical evaluation.'
            : 'Bu bölüm DSM-5-TR ve ICD-11 sınıflandırma çerçevelerinin özet eğitim sentezidir; resmi telifli metinlerin tam karşılığı değildir. Kesin psikiyatrik tanı, tıbbi/organik nedenlerin dışlanması ve kapsamlı ruh sağlığı hekimi muayenesi gerektirir.'}
        </p>
      </div>

      {/* Filter, Search and A-Z Bar */}
      <div
        data-reader-peripheral="true"
        data-reader-ignore="true"
        className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-4 space-y-3"
      >
        <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#566A77] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Search disorder name, DSM-5-TR or ICD-11 code...'
                  : 'Tanı adı, DSM-5-TR veya ICD-11 kodu ara...'
              }
              className="w-full pl-10 pr-3.5 py-2 text-xs sm:text-sm bg-white border border-[#D5DEE7] text-[#0F1C2E] placeholder-[#566A77] focus:outline-none focus:border-[#1B2A41] rounded-lg"
            />
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap w-full md:flex-1 scrollbar-none pb-1 md:pb-0">
            <Filter className="w-3.5 h-3.5 text-[#566A77] shrink-0 hidden sm:block mr-1" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[34px] px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border rounded-lg shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                    : 'bg-white text-[#3B4E5C] hover:text-[#1B2A41] hover:bg-[#E9EEF3] border-[#D5DEE7]'
                }`}
              >
                {getCategoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>

        {/* A-Z Alphabetical Quick Jumper Bar */}
        <div className="pt-2.5 border-t border-[#D5DEE7]/75 flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none">
          <span className="text-[11px] font-mono font-semibold tracking-[0.06em] text-[#566A77] uppercase mr-1 shrink-0">
            A–Z
          </span>
          {availableLetters.map(letter => (
            <button
              key={letter}
              type="button"
              onClick={() => setSelectedLetter(letter)}
              className={`min-w-[28px] h-7 px-2 text-xs font-mono tabular-nums font-semibold rounded-md transition-colors cursor-pointer select-none shrink-0 ${
                selectedLetter === letter
                  ? 'bg-[#1B2A41] text-white'
                  : 'bg-white hover:bg-[#E9EEF3] text-[#3B4E5C] border border-[#D5DEE7]/85'
              }`}
            >
              {letter === 'ALL' ? (isEn ? 'ALL' : 'TÜMÜ') : letter}
            </button>
          ))}
        </div>
      </div>

      {/* ========================================================
          VIEW MODE 1: HASTALIK İNDEKSİ (A-Z DİZİN TABLOSU / KARTLARI)
          ======================================================== */}
      {viewMode === 'index' && (
        <div className="space-y-5">
          <div className="bg-white border border-[#D5DEE7]/85 rounded-xl px-4 py-3 flex items-center justify-between text-xs text-[#4E616E]">
            <div>
              {isEn ? 'Showing:' : 'Gösterilen Tanı:'}{' '}
              <strong className="text-[#1B2A41] font-mono tabular-nums">{filteredDisorders.length} / {DISORDERS_DATA.length}</strong>
              {selectedLetter !== 'ALL' && (
                <span className="ml-2 font-mono bg-[#E9EEF3] text-[#1B2A41] px-2 py-0.5 rounded">
                  {isEn ? 'Letter:' : 'Harf:'} {selectedLetter}
                </span>
              )}
              {selectedCategory !== 'Tümü' && (
                <span className="ml-2 font-mono bg-[#E9EEF3] text-[#1B2A41] px-2 py-0.5 rounded">
                  {getCategoryLabel(selectedCategory)}
                </span>
              )}
            </div>
            <span className="text-[11px] font-mono tracking-wide text-[#566A77] hidden sm:inline">
              DSM-5-TR &amp; ICD-11
            </span>
          </div>

          {filteredDisorders.length === 0 ? (
            <div className="p-8 text-center text-[#566A77] bg-white border border-[#D5DEE7] text-sm rounded-xl">
              {isEn ? 'No diagnoses matched your filters or search query.' : 'Filtrelerinize veya aramanıza uyan tanı bulunamadı.'}
            </div>
          ) : (
            <div className="bg-white border border-[#D5DEE7]/90 rounded-2xl px-5 sm:px-8 divide-y divide-[#D5DEE7]">
              {groupedByLetter.map(([letter, disorders]) => (
                <section
                  key={letter}
                  className="py-6 sm:py-8 flex flex-col md:flex-row md:items-start gap-3 md:gap-8"
                >
                  <div className="md:w-24 shrink-0 flex md:flex-col items-baseline md:items-start justify-between md:justify-start gap-2 md:sticky md:top-24">
                    <span
                      className="font-serif font-normal text-[48px] sm:text-[56px] md:text-[72px] leading-none tracking-tight text-[#AAB7C4] select-none"
                      aria-label={letter}
                    >
                      {letter}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-[#566A77] uppercase tracking-wider">
                      {disorders.length} {isEn ? 'Diagnoses' : 'Tanı'}
                    </span>
                  </div>

                  <div className="flex-1 min-w-0 divide-y divide-[#D5DEE7]">
                    {disorders.map((disorder) => (
                      <div
                        key={disorder.id}
                        className="py-4 first:pt-0 last:pb-0 space-y-2.5 group"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-[11px] font-medium text-[#4E616E] font-mono uppercase tracking-wider">
                            {getDisorderCategory(disorder)}
                          </span>
                          <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#4E616E]">
                            <span className="bg-[#F7F8F6] border border-[#D5DEE7] px-1.5 py-0.5 rounded">
                              DSM: {disorder.dsmCode}
                            </span>
                            <span className="bg-[#F7F8F6] border border-[#D5DEE7] px-1.5 py-0.5 rounded hidden sm:inline">
                              ICD: {disorder.icd11Code}
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                          <div className="space-y-1.5 min-w-0 flex-1">
                            <div className="flex items-center gap-2 min-w-0">
                              <DisorderClinicalGlyph id={disorder.id} category={disorder.category} size="xs" />
                              <h2 className="font-serif font-semibold text-base sm:text-lg text-[#0F1C2E] group-hover:text-[#1B2A41] transition-colors">
                                {getDisorderName(disorder)}
                              </h2>
                            </div>

                            <p className="text-xs sm:text-[13px] text-[#4E616E] line-clamp-2 leading-relaxed">
                              {disorder.summary}
                            </p>

                            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#3B4E5C] pt-0.5">
                              <span>
                                <strong className="text-[#1B2A41] font-medium">
                                  {isEn ? 'Minimum Duration:' : 'Asgari Süre:'}
                                </strong>{' '}
                                {disorder.durationRequired}
                              </span>
                              <span className="text-[11px] text-[#566A77] font-mono">
                                {disorder.coreCriteria.length} {isEn ? 'Criteria' : 'Kriter'} · {disorder.differentialDiagnosis.length} {isEn ? 'Differentials' : 'Ayırıcı Tanı'}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              setActiveDisorderId(disorder.id);
                              setViewMode('detail');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F7F8F6] hover:bg-[#1B2A41] text-[#1B2A41] hover:text-white border border-[#D5DEE7] hover:border-[#1B2A41] text-xs font-semibold rounded-lg transition-colors cursor-pointer select-none shrink-0 self-start"
                          >
                            <span>{isEn ? 'View Detail' : 'Detayı İncele'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================================
          VIEW MODE 2: KLİNİK TANI ÖLÇÜTLERİ & DETAY (MASTER-DETAIL)
          ======================================================== */}
      {viewMode === 'detail' && (
      <div className="space-y-4">
        {filteredDisorders.length > 0 && (
          <div className="lg:hidden bg-white border border-[#D5DEE7] rounded-xl p-3 flex items-center gap-2.5">
            <label
              htmlFor="mobile-disorder-select"
              className="text-xs font-medium text-[#4E616E] shrink-0"
            >
              {isEn ? 'Disorder:' : 'Tanı:'}
            </label>
            <select
              id="mobile-disorder-select"
              value={activeDisorder.id}
              onChange={(e) => setActiveDisorderId(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg text-xs font-semibold text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]"
            >
              {filteredDisorders.map((d) => (
                <option key={d.id} value={d.id}>
                  {getDisorderName(d)} ({d.dsmCode})
                </option>
              ))}
            </select>
          </div>
        )}

      <div data-reader-article-grid="true" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Disorders Sidebar List (below detail on mobile) */}
        <div
          data-reader-peripheral="true"
          className="order-2 lg:order-1 lg:col-span-4 space-y-2 max-h-[750px] overflow-y-auto pr-1"
        >
          {filteredDisorders.length === 0 ? (
            <div className="p-6 text-center text-[#566A77] bg-white border border-[#D5DEE7] text-xs rounded-xl">
              {isEn ? 'No diagnostic criteria matched your search.' : 'Aramanızla eşleşen tanı ölçütü bulunamadı.'}
            </div>
          ) : (
            filteredDisorders.map((disorder) => {
              const isSelected = activeDisorder.id === disorder.id;
              return (
                <button
                  type="button"
                  key={disorder.id}
                  onClick={() => {
                    setActiveDisorderId(disorder.id);
                    if (window.innerWidth < 1024) {
                      window.scrollTo({ top: 420, behavior: 'smooth' });
                    }
                  }}
                  className={`w-full p-3.5 border transition-colors cursor-pointer text-left rounded-xl ${
                    isSelected
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-white border-[#D5DEE7] text-[#3B4E5C] hover:border-[#AAB7C4] hover:bg-[#E9EEF3]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-semibold uppercase tracking-wider font-mono ${
                      isSelected ? 'text-[#C9D4E0]' : 'text-[#566A77]'
                    }`}>
                      {getDisorderCategory(disorder)}
                    </span>
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 border rounded ${
                      isSelected
                        ? 'bg-white/10 text-white border-white/20'
                        : 'bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7]'
                    }`}>
                      {disorder.dsmCode}
                    </span>
                  </div>
                  <span className={`block font-serif font-semibold text-[15px] mt-1 line-clamp-1 ${
                    isSelected ? 'text-white' : 'text-[#1B2A41]'
                  }`}>
                    {getDisorderName(disorder)}
                  </span>
                  <p className={`text-xs line-clamp-2 mt-1 leading-relaxed ${
                    isSelected ? 'text-[#DCE4ED]' : 'text-[#4E616E]'
                  }`}>
                    {disorder.summary}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Right Column: Full Detail Card (content-first on mobile) */}
        <div
          data-reader-article="true"
          className="order-1 lg:order-2 lg:col-span-8 bg-white border border-[#D5DEE7] overflow-hidden rounded-2xl"
        >
          {/* Header of Active Disorder */}
          <div className="relative overflow-hidden p-6 sm:p-7 border-b border-[#D5DEE7] bg-[#E9EEF3]/50">
            <CoordinateGridOrnament className="absolute -right-3 -top-3 w-36 h-36 text-[#1B2A41]/[0.07]" />
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-semibold px-2.5 py-1 bg-white text-[#1B2A41] border border-[#D5DEE7] font-mono rounded-lg">
                  DSM-5-TR: {activeDisorder.dsmCode}
                </span>
                <span className="font-semibold px-2.5 py-1 bg-white text-[#3B4E5C] border border-[#D5DEE7] font-mono rounded-lg">
                  ICD-11: {activeDisorder.icd11Code}
                </span>
                <span className="px-2.5 py-1 bg-[#F7F8F6] text-[#3B4E5C] border border-[#D5DEE7] font-medium rounded-lg">
                  {getDisorderCategory(activeDisorder)}
                </span>
                <VerifiedFreshnessTag
                  portal="professional"
                  section="disorders"
                  targetId={activeDisorder.id}
                />
                {activeDisorder.isSyndromeOrSpecifier && (
                  <span className="px-2.5 py-1 bg-[#f6ecd6] text-[#724e10] border border-[#e2cf9e] font-semibold rounded-lg">
                    {isEn
                      ? 'Clinical Syndrome / Specifier (Not a Standalone DSM Diagnosis)'
                      : 'Klinik Sendrom / Belirteç (Bağımsız DSM Tanısı Değildir)'}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleBookmark(activeDisorder.id, 'disorder')}
                  className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-white text-[#4E616E] border-[#D5DEE7] hover:text-[#1B2A41]'
                  }`}
                  title={isBookmarked ? (isEn ? 'Remove Bookmark' : 'Kayıtlardan Çıkar') : (isEn ? 'Bookmark' : 'Sabitlere Ekle')}
                >
                  {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyCriteria(activeDisorder)}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-white hover:bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] transition-colors cursor-pointer rounded-lg"
                  title={isEn ? 'Copy diagnostic summary' : 'Epikriz formatında kopyala'}
                >
                  {copiedId === activeDisorder.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1B2A41]" />
                      <span className="font-semibold">{isEn ? 'Copied' : 'Kopyalandı'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#566A77]" />
                      <span>{isEn ? 'Copy Summary' : 'Tanıyı Kopyala'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-white border border-[#D5DEE7] flex items-center justify-center shrink-0 mt-0.5">
                <DisorderClinicalGlyph id={activeDisorder.id} category={activeDisorder.category} size="md" />
              </div>
              {selectedDisorderId ? (
                <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0F1C2E] tracking-tight">
                  {getDisorderName(activeDisorder)}
                </h1>
              ) : (
                <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0F1C2E] tracking-tight">
                  {getDisorderName(activeDisorder)}
                </h2>
              )}
            </div>
            <p className="text-sm text-[#3B4E5C] mt-2 leading-relaxed">
              {activeDisorder.summary}
            </p>

            {/* Time / Duration callout */}
            <div className="mt-4 p-3.5 bg-white border border-[#D5DEE7] flex items-center gap-2.5 text-xs sm:text-[13px] text-[#0F1C2E] rounded-xl">
              <AlertCircle className="w-4 h-4 text-[#1B2A41] shrink-0" />
              <span>
                <strong className="text-[#1B2A41]">
                  {isEn ? 'Duration & Time Criterion:' : 'Zaman & Süre Kriteri:'}
                </strong>{' '}
                {activeDisorder.durationRequired}
              </span>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex border-b border-[#D5DEE7] bg-white px-4 sm:px-6 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none gap-4">
            <button
              onClick={() => setActiveTab('criteria')}
              className={`py-3.5 px-1 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'criteria'
                  ? 'border-[#1B2A41] text-[#1B2A41]'
                  : 'border-transparent text-[#566A77] hover:text-[#1B2A41]'
              }`}
            >
              {isEn ? 'Diagnostic Criteria & Specifiers' : 'Tanı Ölçütleri & Belirleyiciler'}
            </button>
            <button
              onClick={() => setActiveTab('differential')}
              className={`py-3.5 px-1 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'differential'
                  ? 'border-[#1B2A41] text-[#1B2A41]'
                  : 'border-transparent text-[#566A77] hover:text-[#1B2A41]'
              }`}
            >
              {isEn ? 'Differential Diagnosis' : 'Ayırıcı Tanı Tablosu'} ({activeDisorder.differentialDiagnosis.length})
            </button>
            <button
              onClick={() => setActiveTab('treatment')}
              className={`py-3.5 px-1 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'treatment'
                  ? 'border-[#1B2A41] text-[#1B2A41]'
                  : 'border-transparent text-[#566A77] hover:text-[#1B2A41]'
              }`}
            >
              {isEn ? 'First-Line Treatments' : 'İlk Seçenek Tedaviler'} ({activeDisorder.firstLineTreatments.length})
            </button>
            <button
              onClick={() => setActiveTab('pearls')}
              className={`py-3.5 px-1 text-xs sm:text-sm font-semibold border-b-2 whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'pearls'
                  ? 'border-[#1B2A41] text-[#1B2A41]'
                  : 'border-transparent text-[#566A77] hover:text-[#1B2A41]'
              }`}
            >
              {isEn ? 'Clinical Pearls' : 'Klinik İpuçları (Pearls)'}
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-6 sm:p-7">
            {/* Criteria Tab */}
            {activeTab === 'criteria' && (
              <div className="space-y-6">
                <div>
                  {(() => {
                    const SubHeading = selectedDisorderId ? 'h2' : 'h3';
                    return (
                      <SubHeading className="font-serif font-semibold text-lg text-[#0F1C2E] mb-3 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#1B2A41]" />
                        <span>
                          {isEn
                            ? 'Core Diagnostic Framework (DSM-5-TR & ICD-11 Synthesis)'
                            : 'Temel Klinik Tanı Çerçevesi (DSM-5-TR & ICD-11 Özeti)'}
                        </span>
                      </SubHeading>
                    );
                  })()}
                  <div className="space-y-2.5">
                    {activeDisorder.coreCriteria.map((criterion, idx) => (
                      <div key={idx} className="p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] flex items-start gap-3 text-xs sm:text-sm text-[#0F1C2E] rounded-xl">
                        <span className="w-5 h-5 bg-[#E9EEF3] text-[#1B2A41] font-semibold flex items-center justify-center text-[11px] shrink-0 mt-0.5 border border-[#D5DEE7] rounded font-mono">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{criterion}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Exclusions */}
                <div>
                  {(() => {
                    const SubHeading = selectedDisorderId ? 'h2' : 'h3';
                    return (
                      <SubHeading className="font-serif font-semibold text-lg text-[#0F1C2E] mb-2.5 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-[#8c2d29]" />
                        <span>{isEn ? 'Exclusion Criteria' : 'Dışlama Kriterleri'}</span>
                      </SubHeading>
                    );
                  })()}
                  <div className="space-y-2">
                    {activeDisorder.exclusions.map((exclusion, idx) => (
                      <div key={idx} className="p-3 bg-[#fdf3f2] border border-[#ebcbc8] text-xs sm:text-[13px] text-[#8c2d29] flex items-start gap-2 rounded-xl">
                        <span className="font-bold shrink-0">•</span>
                        <span>{exclusion}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subtypes & Specifiers */}
                {activeDisorder.subtypesOrSpecifiers && (
                  <div>
                    {(() => {
                      const SubHeading = selectedDisorderId ? 'h2' : 'h3';
                      return (
                        <SubHeading className="text-xs font-bold uppercase tracking-wider text-[#566A77] mb-2.5 font-mono">
                          {isEn ? 'Clinical Specifiers & Subtypes' : 'Klinik Belirleyiciler & Alt Tipler'}
                        </SubHeading>
                      );
                    })()}
                    <div className="flex flex-wrap gap-2">
                      {activeDisorder.subtypesOrSpecifiers.map((sub, idx) => (
                        <span key={idx} className="px-3 py-1 bg-[#F7F8F6] text-[#3B4E5C] border border-[#D5DEE7] text-xs font-medium rounded-lg">
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {(activeDisorder.dsm5TrNotes || activeDisorder.icd11Notes) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[#D5DEE7]">
                    {activeDisorder.dsm5TrNotes && (
                      <div className="p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-xs text-[#3B4E5C] leading-relaxed">
                        <strong className="text-[#1B2A41] block mb-1 font-mono uppercase text-[11px]">
                          {isEn ? 'DSM-5-TR Structural Note' : 'DSM-5-TR Yapısal Notu'}
                        </strong>
                        {activeDisorder.dsm5TrNotes}
                      </div>
                    )}
                    {activeDisorder.icd11Notes && (
                      <div className="p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-xs text-[#3B4E5C] leading-relaxed">
                        <strong className="text-[#1B2A41] block mb-1 font-mono uppercase text-[11px]">
                          {isEn ? 'ICD-11 Distinctions & Framework' : 'ICD-11 Farkları & Çerçevesi'}
                        </strong>
                        {activeDisorder.icd11Notes}
                      </div>
                    )}
                  </div>
                )}

                {activeDisorder.references && activeDisorder.references.length > 0 && (() => {
                  const verifiedLinks = extractVerifiedAcademicLinks(activeDisorder.references, isEn);
                  return (
                    <div className="p-3.5 bg-[#E9EEF3]/50 border border-[#D5DEE7] rounded-xl text-xs text-[#3B4E5C] space-y-2">
                      <div>
                        <strong className="text-[#1B2A41] font-mono uppercase text-[11px] mr-2">
                          {isEn ? 'References:' : 'Kaynaklar:'}
                        </strong>
                        <span>{activeDisorder.references.join(' · ')}</span>
                      </div>
                      {verifiedLinks.length > 0 && (
                        <AcademicCitationLinks extraLinks={verifiedLinks} />
                      )}
                      <EvidenceLensDrawer
                        compactLabel
                        contextTitle={getDisorderName(activeDisorder)}
                        references={activeDisorder.references}
                        explicitEvidenceCertainty={activeDisorder.firstLineTreatments?.[0]?.levelOfEvidence}
                        constellationNodeId={`disorder:${activeDisorder.id}`}
                        onOpenConstellation={onOpenConstellation}
                      />
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Differential Diagnosis Tab */}
            {activeTab === 'differential' && (
              <div className="space-y-4">
                <ClinicalDecisionPathwaySvg compact />
                <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl">
                  <p className="text-xs sm:text-[13px] text-[#3B4E5C] leading-relaxed">
                    {isEn
                      ? 'Commonly overlapping medical and psychiatric conditions in outpatient or consultation practice and key differentiating parameters:'
                      : 'Klinik poliklinik ve konsültasyon sürecinde en sık tanısal örtüşme gösteren tablolar ve ayırıcı tanı için kritik klinik parametreler:'}
                  </p>
                </div>
                <div className="space-y-3">
                  {activeDisorder.differentialDiagnosis.map((item, idx) => (
                    <div key={idx} className="p-4 border border-[#D5DEE7] bg-white rounded-xl">
                      {selectedDisorderId ? (
                        <h2 className="font-serif font-semibold text-base text-[#0F1C2E]">
                          {item.condition}
                        </h2>
                      ) : (
                        <h3 className="font-serif font-semibold text-base text-[#0F1C2E]">
                          {item.condition}
                        </h3>
                      )}
                      <p className="text-xs sm:text-sm text-[#3B4E5C] mt-1.5 leading-relaxed">
                        {item.distinguishingFeatures}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Treatment Tab */}
            {activeTab === 'treatment' && (
              <div className="space-y-4">
                <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl flex items-start gap-3">
                  <ShieldCheck className="w-4 h-4 text-[#1B2A41] mt-0.5 shrink-0" />
                  <div className="text-xs sm:text-[13px] text-[#3B4E5C] leading-relaxed">
                    <strong className="text-[#1B2A41] font-semibold">
                      {isEn ? 'Guideline Summary: ' : 'Kılavuz Özeti: '}
                    </strong>
                    {isEn
                      ? 'First-line treatment protocols are aligned with CANMAT, APA, NICE, and RANZCP clinical practice guidelines.'
                      : 'Birinci basamak tedavi protokolleri CANMAT, APA, NICE ve RANZCP kılavuzları esas alınarak düzenlenmiştir.'}
                  </div>
                </div>

                <div className="space-y-3">
                  {activeDisorder.firstLineTreatments.map((treatment, idx) => (
                    <div key={idx} className="p-4 border border-[#D5DEE7] bg-white space-y-2 rounded-xl">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1B2A41] bg-[#E9EEF3] px-2.5 py-0.5 border border-[#D5DEE7] rounded">
                          {treatment.category}
                        </span>
                        <span className="text-[11px] font-mono font-medium text-[#4E616E] bg-[#F7F8F6] px-2.5 py-0.5 border border-[#D5DEE7] rounded">
                          {treatment.levelOfEvidence}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#0F1C2E] leading-relaxed">
                        {treatment.recommendation}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Clinical Pearls Tab */}
            {activeTab === 'pearls' && (
              <div className="space-y-3">
                <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl">
                  {selectedDisorderId ? (
                    <h2 className="font-serif font-semibold text-base text-[#0F1C2E]">
                      {isEn ? 'Clinical Practice Pearls & Consultation Notes' : 'Klinik Pratik Notları & Konsültasyon İpuçları'}
                    </h2>
                  ) : (
                    <h3 className="font-serif font-semibold text-base text-[#0F1C2E]">
                      {isEn ? 'Clinical Practice Pearls & Consultation Notes' : 'Klinik Pratik Notları & Konsültasyon İpuçları'}
                    </h3>
                  )}
                  <p className="text-xs sm:text-[13px] text-[#4E616E] mt-0.5 leading-relaxed">
                    {isEn
                      ? 'High-yield practical points to verify during diagnostic assessment and treatment follow-up:'
                      : 'Tanı-tedavi sürecinde göz ardı edilmemesi gereken pratik klinik değerlendirme noktaları:'}
                  </p>
                </div>
                <div className="space-y-2.5">
                  {activeDisorder.clinicalPearls.map((pearl, idx) => (
                    <div key={idx} className="p-4 bg-white border border-[#D5DEE7] text-xs sm:text-sm text-[#0F1C2E] flex items-start gap-3 leading-relaxed rounded-xl">
                      <span className="text-[11px] font-mono font-bold text-[#1B2A41] shrink-0 mt-0.5 w-6 h-6 flex items-center justify-center bg-[#E9EEF3] border border-[#D5DEE7] rounded">
                        {idx + 1}
                      </span>
                      <span>{pearl}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {(() => {
              const relatedToolLinks = getContextualRelatedLinksForDisorder(activeDisorder.id, lang);
              if (relatedToolLinks.length === 0) return null;
              return (
                <div className="mt-6 pt-5 border-t border-[#D5DEE7]">
                  {selectedDisorderId ? (
                    <h2 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#566A77] mb-3">
                      {isEn ? 'Related Clinical Tools & Connections' : 'İlgili Klinik Araçlar ve Bağlantılar'}
                    </h2>
                  ) : (
                    <h3 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#566A77] mb-3">
                      {isEn ? 'Related Clinical Tools & Connections' : 'İlgili Klinik Araçlar ve Bağlantılar'}
                    </h3>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {relatedToolLinks.slice(0, 6).map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={(e) => {
                          if (onNavigatePortal && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                            const resolved = resolveRouteFromPath(item.href);
                            if (resolved) {
                              e.preventDefault();
                              onNavigatePortal(resolved.portal, resolved.section, resolved.targetId);
                            }
                          }
                        }}
                        className="group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] hover:bg-[#E9EEF3] hover:border-[#AAB7C4] text-xs font-medium text-[#1B2A41] transition-colors"
                      >
                        <span className="truncate">{item.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#566A77] group-hover:text-[#1B2A41] transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </div>
      </div>
      )}
    </div>
  );
};
