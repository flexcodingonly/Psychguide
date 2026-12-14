import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Beaker,
  Bookmark,
  BookOpen,
  ChevronRight,
  Clock,
  FlaskConical,
  Info,
  Microscope,
  Search,
  ShieldCheck,
  Sparkles,
  Target
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { NavSection, UserPortalMode } from '../types';
import {
  LAB_ATLAS_CATEGORIES,
  LAB_ATLAS_META_ITEMS
} from '../data/labAtlasMeta';
import type { LabAtlasCategoryId, LabAtlasMetaItem } from '../data/labAtlasTypes';
import { LAB_ATLAS_BY_ID, LAB_ATLAS_ITEMS } from '../data/labAtlasData';
import {
  getConnectionHref,
  getConnectionLabel,
  type ClinicalConnectionLink
} from '../data/clinicalConnections';
import { normalizeSearchText } from '../utils/searchNormalization';
import { isFavorite, toggleFavorite } from '../utils/userPreferences';

interface LabAtlasViewProps {
  initialTargetSlug?: string;
  onSyncTarget?: (slug?: string) => void;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClinicalTool: (toolId: string) => void;
  onOpenPrescribingMedication?: (medId?: string) => void;
}

function resolveLabIdFromSlug(slug?: string): string {
  if (!slug) return LAB_ATLAS_META_ITEMS[0]?.id || 'hemoglobin';
  const clean = slug.trim().toLowerCase();
  const match = LAB_ATLAS_META_ITEMS.find(
    (item) =>
      item.id.toLowerCase() === clean ||
      item.trSlug.toLowerCase() === clean ||
      item.enSlug.toLowerCase() === clean
  );
  return match?.id || LAB_ATLAS_META_ITEMS[0]?.id || 'hemoglobin';
}

export const LabAtlasView: React.FC<LabAtlasViewProps> = ({
  initialTargetSlug,
  onSyncTarget,
  onNavigatePortal,
  onOpenClinicalTool,
  onOpenPrescribingMedication
}) => {
  const { lang, isEn } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | LabAtlasCategoryId>('all');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');
  const [activeLabId, setActiveLabId] = useState<string>(() =>
    resolveLabIdFromSlug(initialTargetSlug)
  );
  const [favTick, setFavTick] = useState(0);

  useEffect(() => {
    if (initialTargetSlug) {
      setActiveLabId(resolveLabIdFromSlug(initialTargetSlug));
    }
  }, [initialTargetSlug]);

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    LAB_ATLAS_META_ITEMS.forEach((item) => {
      const label = (isEn ? item.nameEn : item.nameTr).trim();
      const first = label.charAt(0).toUpperCase();
      if (first) set.add(first);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b, isEn ? 'en' : 'tr'));
  }, [isEn]);

  const filteredItems = useMemo(() => {
    const normQuery = normalizeSearchText(searchQuery);
    return LAB_ATLAS_META_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (selectedLetter !== 'ALL') {
        const first = (isEn ? item.nameEn : item.nameTr).trim().charAt(0).toUpperCase();
        if (first !== selectedLetter) return false;
      }
      if (!normQuery) return true;
      const hay = normalizeSearchText(
        [
          item.abbreviation,
          item.nameTr,
          item.nameEn,
          item.shortSummaryTr,
          item.shortSummaryEn,
          ...item.aliasesTr,
          ...item.aliasesEn
        ].join(' ')
      );
      return hay.includes(normQuery);
    });
  }, [searchQuery, selectedCategory, selectedLetter, isEn]);

  const activeEntry = LAB_ATLAS_BY_ID[activeLabId] || LAB_ATLAS_ITEMS[0];
  const activeCategoryMeta = LAB_ATLAS_CATEGORIES.find((c) => c.id === activeEntry.category);

  const selectLab = (item: LabAtlasMetaItem) => {
    setActiveLabId(item.id);
    onSyncTarget?.(isEn ? item.enSlug : item.trSlug);
  };

  const handleConnectionClick = (e: React.MouseEvent, link: ClinicalConnectionLink) => {
    e.preventDefault();
    if (link.module === 'medcalc') {
      if (link.portal === 'medcalc_hub' && link.targetId) {
        onNavigatePortal('medcalc_hub', undefined, link.targetId);
        return;
      }
      onOpenClinicalTool(link.id);
      return;
    }
    if (link.module === 'lab' && link.targetId) {
      const found = LAB_ATLAS_META_ITEMS.find(
        (m) => m.id === link.id || m.trSlug === link.targetId || m.enSlug === link.targetId
      );
      if (found) {
        selectLab(found);
        return;
      }
    }
    if (link.module === 'prescribing' && onOpenPrescribingMedication) {
      onOpenPrescribingMedication(link.targetId);
      return;
    }
    onNavigatePortal(link.portal, link.section, link.targetId);
  };

  const favId = `labatlas-${activeEntry.id}`;
  const isFav = useMemo(() => isFavorite(favId), [favId, favTick]);

  const handleToggleFav = () => {
    toggleFavorite({
      id: favId,
      title: isEn ? activeEntry.nameEn : activeEntry.nameTr,
      subtitle: `LabAtlas · ${activeEntry.abbreviation}`,
      category: 'clinical',
      portal: 'lab_atlas',
      targetId: isEn ? activeEntry.enSlug : activeEntry.trSlug
    });
    setFavTick((v) => v + 1);
  };

  return (
    <div className="space-y-6 text-[#0F1C2E]">
      {/* Header Banner */}
      <section className="bg-gradient-to-br from-[#0F1C2E] to-[#17283C] border border-[#1E334D] rounded-2xl p-6 sm:p-8 text-white shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#AABDD1]">
              TRPSYCH LABS · LABORATORY MEDICINE
            </div>
            <h1 className="font-serif font-semibold text-2xl sm:text-3xl tracking-tight text-white">
              {isEn
                ? 'LabAtlas — 50 Laboratory Parameters'
                : 'LabAtlas — 50 Klinik Laboratuvar Parametresi'}
            </h1>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              {isEn
                ? '50 essential laboratory parameters across 9 clinical domains with explicit separation of reference intervals, diagnostic thresholds, therapeutic targets, critical alerts, and psychopharmacology interactions.'
                : '9 klinik alanda 50 temel laboratuvar parametresi; referans aralıkları, tanısal eşikler, terapötik hedefler, kritik değerler ve psikofarmakoloji etkileşimlerinin net ayrımıyla.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={isEn ? '/en/clinical/medcalc' : '/klinik/hesaplayicilar'}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePortal('medcalc_hub');
              }}
              className="px-3.5 py-2 rounded-xl border border-[#344B67] bg-[#1D314A] hover:bg-[#263E5C] text-xs font-semibold text-white inline-flex items-center gap-1.5 transition-colors"
            >
              MedCalc Hub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={isEn ? '/en/prescribing-assistant' : '/receteleme-asistani'}
              onClick={(e) => {
                e.preventDefault();
                if (onOpenPrescribingMedication) {
                  onOpenPrescribingMedication();
                } else {
                  onNavigatePortal('prescribing_assistant');
                }
              }}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#F2F3F5] text-[#0F1C2E] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              {isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı'}{' '}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Quick-Access Featured Laboratory Parameters */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {[
            { id: 'ferritin', label: 'Ferritin', subEn: 'Iron metabolism', subTr: 'Demir deposu' },
            { id: 'tsh', label: 'TSH', subEn: 'Endocrinology', subTr: 'Endokrinoloji' },
            { id: 'anc', label: 'ANC', subEn: 'Hematology', subTr: 'Hematoloji' },
            { id: 'lithium', label: isEn ? 'Lithium' : 'Lityum', subEn: 'Therapeutic TDM', subTr: 'Terapötik izlem' },
            { id: 'hba1c', label: 'HbA1c', subEn: 'Metabolic', subTr: 'Metabolik' },
            { id: 'creatinine', label: isEn ? 'Creatinine' : 'Kreatinin', subEn: 'Renal', subTr: 'Böbrek' }
          ].map((tile) => {
            const active = activeEntry.id === tile.id;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => {
                  const found = LAB_ATLAS_META_ITEMS.find((m) => m.id === tile.id);
                  if (found) {
                    setSelectedCategory('all');
                    setSelectedLetter('ALL');
                    setSearchQuery('');
                    selectLab(found);
                  }
                }}
                className={`text-left rounded-xl px-3.5 py-2.5 border transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#0F1C2E] border-white shadow-sm'
                    : 'bg-[#122134] hover:bg-[#192D46] text-white border-[#29405C]'
                }`}
              >
                <div className="text-sm font-bold tracking-tight">{tile.label}</div>
                <div className={`text-[11px] mt-0.5 ${active ? 'text-[#52677F]' : 'text-[#AABDD1]'}`}>
                  {isEn ? tile.subEn : tile.subTr}
                </div>
              </button>
            );
          })}
        </div>

        {/* Assay Methodology Notice */}
        <div className="mt-4 pt-3.5 border-t border-[#263C56] flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#AABDD1]" />
            {isEn
              ? 'Always interpret values against your local laboratory assay method, unit system, and age/sex reference range.'
              : 'Sonuçları daima ilgili laboratuvarın analiz yöntemi, birim sistemi ve yaş/cinsiyet referans aralığıyla birlikte yorumlayın.'}
          </span>
          <span className="font-mono text-[11px] text-[#AABDD1]">
            {isEn ? 'Reference intervals · Clinical pearls · Psychopharmacology' : 'Referans aralıkları · Klinik notlar · Psikofarmakoloji'}
          </span>
        </div>
      </section>

      {/* Search, Category Filter & A-Z Jump Bar */}
      <section className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#52677F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Search laboratory parameters (e.g., ferritin, TSH, ANC, HbA1c, lithium, clozapine)...'
                  : 'Laboratuvar parametresi ara (örn. ferritin, TSH, ANC, HbA1c, lityum, klozapin)...'
              }
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D5DEE7] rounded-xl text-sm text-[#0F1C2E] placeholder:text-[#52677F] focus:outline-none focus:border-[#1B2A41]"
            />
          </div>
          <div className="text-xs font-mono text-[#52677F] px-3 py-2 bg-white border border-[#D5DEE7] rounded-xl self-start sm:self-auto">
            {filteredItems.length} / {LAB_ATLAS_ITEMS.length} {isEn ? 'parameters' : 'parametre'}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-white text-[#1B2A41] border-[#D5DEE7] hover:bg-[#F7F8F6]'
            }`}
          >
            {isEn ? 'All Domains' : 'Tüm Alanlar'}
          </button>
          {LAB_ATLAS_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                  : 'bg-white text-[#1B2A41] border-[#D5DEE7] hover:bg-[#F7F8F6]'
              }`}
            >
              {isEn ? cat.titleEn : cat.titleTr}
            </button>
          ))}
        </div>

        {/* A-Z Alphabetical Filter */}
        <div className="flex flex-wrap items-center gap-1 bg-white border border-[#D5DEE7] rounded-xl p-2">
          <span className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#52677F] px-2">
            A–Z
          </span>
          <button
            type="button"
            onClick={() => setSelectedLetter('ALL')}
            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold cursor-pointer ${
              selectedLetter === 'ALL'
                ? 'bg-[#0F1C2E] text-white'
                : 'text-[#52677F] hover:bg-[#F7F8F6] hover:text-[#0F1C2E]'
            }`}
          >
            {isEn ? 'ALL' : 'TÜMÜ'}
          </button>
          {availableLetters.map((letter) => (
            <button
              key={letter}
              type="button"
              onClick={() => setSelectedLetter(letter)}
              className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold cursor-pointer ${
                selectedLetter === letter
                  ? 'bg-[#0F1C2E] text-white'
                  : 'text-[#52677F] hover:bg-[#F7F8F6] hover:text-[#0F1C2E]'
              }`}
            >
              {letter}
            </button>
          ))}
        </div>
      </section>

      {/* Main Split Directory & Monograph Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar Parameter List */}
        <aside className="lg:col-span-4 space-y-2 max-h-[760px] overflow-y-auto pr-1">
          {filteredItems.length === 0 ? (
            <div className="p-5 bg-white border border-[#D5DEE7] rounded-2xl text-xs text-[#52677F] text-center space-y-2">
              <p>
                {isEn
                  ? 'No laboratory parameters matched the current filter.'
                  : 'Mevcut filtreyle eşleşen laboratuvar parametresi bulunamadı.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setSelectedLetter('ALL');
                }}
                className="px-3 py-1.5 rounded-lg border border-[#D5DEE7] bg-[#F7F8F6] text-[#1B2A41] font-semibold cursor-pointer"
              >
                {isEn ? 'Clear filters' : 'Filtreleri temizle'}
              </button>
            </div>
          ) : (
            filteredItems.map((item) => {
              const active = item.id === activeEntry.id;
              const href = isEn
                ? `/en/clinical/laboratory/${item.enSlug}`
                : `/klinik/laboratuvar/${item.trSlug}`;
              return (
                <a
                  key={item.id}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    selectLab(item);
                  }}
                  className={`block p-3.5 rounded-2xl border transition-colors ${
                    active
                      ? 'bg-[#0F1C2E] text-white border-[#0F1C2E]'
                      : 'bg-white text-[#0F1C2E] border-[#D5DEE7] hover:border-[#52677F]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span
                        className={`inline-block text-[10px] font-mono uppercase tracking-[0.08em] px-1.5 py-0.5 rounded mb-1 ${
                          active
                            ? 'bg-[#1B2A41] text-[#CBD5E1]'
                            : 'bg-[#F7F8F6] text-[#52677F] border border-[#D5DEE7]'
                        }`}
                      >
                        {item.abbreviation}
                      </span>
                      <div className="font-semibold text-sm leading-snug">
                        {isEn ? item.nameEn : item.nameTr}
                      </div>
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 mt-1 ${
                        active ? 'text-[#AABDD1]' : 'text-[#52677F]'
                      }`}
                    />
                  </div>
                  <p
                    className={`mt-1 text-xs leading-relaxed ${
                      active ? 'text-[#CBD5E1]' : 'text-[#52677F]'
                    }`}
                  >
                    {isEn ? item.shortSummaryEn : item.shortSummaryTr}
                  </p>
                </a>
              );
            })
          )}
        </aside>

        {/* Right Detailed 17-Point Parameter Monograph */}
        <article className="lg:col-span-8 bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-7 space-y-6">
          {/* 1-4: Parameter Identity, Aliases, Specimen, Units */}
          <div className="border-b border-[#D5DEE7] pb-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-[#52677F]">
                  <FlaskConical className="w-3.5 h-3.5" />
                  {activeCategoryMeta
                    ? isEn
                      ? activeCategoryMeta.titleEn
                      : activeCategoryMeta.titleTr
                    : activeEntry.category}
                  <span>·</span>
                  <span className="text-[#0F1C2E] font-semibold">{activeEntry.abbreviation}</span>
                </div>
                <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
                  {isEn ? activeEntry.nameEn : activeEntry.nameTr}
                </h2>
                <p className="text-sm text-[#52677F] leading-relaxed">
                  {isEn ? activeEntry.shortSummaryEn : activeEntry.shortSummaryTr}
                </p>
              </div>
              <button
                type="button"
                onClick={handleToggleFav}
                aria-label={isEn ? 'Bookmark parameter' : 'Parametreyi yer imlerine ekle'}
                className={`p-2.5 rounded-xl border transition-colors cursor-pointer shrink-0 ${
                  isFav
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-[#F7F8F6] text-[#52677F] border-[#D5DEE7] hover:text-[#0F1C2E]'
                }`}
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7]">
                <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#52677F]">
                  {isEn ? 'Synonyms / Aliases' : 'Eş Anlamlılar / Kısaltmalar'}
                </div>
                <div className="mt-1 text-xs font-medium text-[#0F1C2E]">
                  {(isEn ? activeEntry.aliasesEn : activeEntry.aliasesTr).join(' · ')}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7]">
                <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#52677F]">
                  {isEn ? 'Sample Specimen' : 'Örnek / Numune Tipi'}
                </div>
                <div className="mt-1 text-xs font-medium text-[#0F1C2E]">
                  {isEn ? activeEntry.sampleSpecimenEn : activeEntry.sampleSpecimenTr}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7]">
                <div className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#52677F]">
                  {isEn ? 'Units & Conversion' : 'Birimler & Dönüşüm'}
                </div>
                <div className="mt-1 text-xs font-mono text-[#0F1C2E]">
                  {isEn ? activeEntry.unitsAndConversionEn : activeEntry.unitsAndConversionTr}
                </div>
              </div>
            </div>
          </div>

          {/* 5-6: Explicitly Separated Threshold Architecture */}
          <div className="space-y-2.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#52677F]">
              {isEn
                ? 'Intervals vs Thresholds vs Targets vs Critical Alerts'
                : 'Referans Aralığı · Tanısal Eşik · Terapötik Hedef · Kritik Değer Ayrımı'}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-[#F7F8F6] space-y-1.5">
                <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[#52677F]" />
                  {isEn ? 'Reference Intervals' : 'Referans Aralıkları'}
                </div>
                <p className="text-xs text-[#1B2A41] leading-relaxed">
                  {isEn ? activeEntry.referenceIntervalsEn : activeEntry.referenceIntervalsTr}
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-white space-y-1.5">
                <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                  <Microscope className="w-3.5 h-3.5 text-[#52677F]" />
                  {isEn ? 'Diagnostic Thresholds' : 'Tanısal Eşikler'}
                </div>
                <p className="text-xs text-[#1B2A41] leading-relaxed">
                  {isEn ? activeEntry.diagnosticThresholdsEn : activeEntry.diagnosticThresholdsTr}
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-white space-y-1.5">
                <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-[#1B2A41]" />
                  {isEn ? 'Therapeutic Targets' : 'Terapötik Hedefler'}
                </div>
                <p className="text-xs text-[#1B2A41] leading-relaxed">
                  {isEn ? activeEntry.therapeuticTargetsEn : activeEntry.therapeuticTargetsTr}
                </p>
              </div>

              <div className="p-4 rounded-2xl border border-[#8C2D29]/30 bg-[#FFF8F7] space-y-1.5">
                <div className="text-xs font-semibold text-[#8C2D29] flex items-center gap-1.5">
                  <AlertOctagon className="w-3.5 h-3.5 text-[#8C2D29]" />
                  {isEn ? 'Critical / Panic Values' : 'Kritik / Panik Değerler'}
                </div>
                <p className="text-xs text-[#0F1C2E] leading-relaxed">
                  {isEn ? activeEntry.criticalValuesEn : activeEntry.criticalValuesTr}
                </p>
              </div>
            </div>
          </div>

          {/* Dedicated TDM Timing & Formulation Rule Banner (when applicable) */}
          {(activeEntry.tdmTimingAndFormulationTr || activeEntry.tdmTimingAndFormulationEn) && (
            <div className="p-4 rounded-2xl bg-[#0F1C2E] text-white space-y-1.5">
              <div className="text-xs font-mono uppercase tracking-[0.1em] text-[#AABDD1] flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {isEn
                  ? 'TDM Sampling Timing & Formulation Rules'
                  : 'TDM Örnekleme Zamanlaması & Formülasyon Kuralları'}
              </div>
              <p className="text-xs text-[#F5F7FA] leading-relaxed">
                {isEn
                  ? activeEntry.tdmTimingAndFormulationEn
                  : activeEntry.tdmTimingAndFormulationTr}
              </p>
            </div>
          )}

          {/* 7-8: High vs Low Differential Causes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-white space-y-2">
              <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                <ArrowUpRight className="w-4 h-4 text-[#8C2D29]" />
                {isEn ? 'Causes of Elevated Values' : 'Yükseklik Nedenleri'}
              </div>
              <ul className="space-y-1.5 text-xs text-[#1B2A41] list-disc list-inside">
                {(isEn ? activeEntry.highCausesEn : activeEntry.highCausesTr).map((cause, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {cause}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-white space-y-2">
              <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                <ArrowDownRight className="w-4 h-4 text-[#1B2A41]" />
                {isEn ? 'Causes of Decreased Values' : 'Düşüklük Nedenleri'}
              </div>
              <ul className="space-y-1.5 text-xs text-[#1B2A41] list-disc list-inside">
                {(isEn ? activeEntry.lowCausesEn : activeEntry.lowCausesTr).map((cause, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {cause}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 9-10: Psychiatric Manifestations & Psychopharmacology Impact */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-[#F7F8F6] space-y-2">
              <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-[#1B2A41]" />
                {isEn ? 'Psychiatric Manifestations' : 'Psikiyatrik Yansımalar'}
              </div>
              <p className="text-xs text-[#1B2A41] leading-relaxed">
                {isEn
                  ? activeEntry.psychiatricManifestationsEn
                  : activeEntry.psychiatricManifestationsTr}
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-[#F7F8F6] space-y-2">
              <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                <Beaker className="w-4 h-4 text-[#1B2A41]" />
                {isEn ? 'Psychopharmacology Impact' : 'Psikofarmakoloji Etkisi'}
              </div>
              <p className="text-xs text-[#1B2A41] leading-relaxed">
                {isEn
                  ? activeEntry.psychopharmacologyImpactEn
                  : activeEntry.psychopharmacologyImpactTr}
              </p>
            </div>
          </div>

          {/* 11, 13, 14: Pre-analytical Factors, Monitoring Frequency, Next Steps */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-white space-y-2">
              <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-[#52677F]" />
                {isEn ? 'Pre-Analytical & Assay Pitfalls' : 'Preanalitik Etkenler & Hata Kaynakları'}
              </div>
              <ul className="space-y-1 text-xs text-[#52677F] list-disc list-inside">
                {(isEn
                  ? activeEntry.preanalyticalFactorsEn
                  : activeEntry.preanalyticalFactorsTr
                ).map((factor, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {factor}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-white space-y-2.5">
              <div>
                <div className="text-xs font-semibold text-[#0F1C2E]">
                  {isEn ? 'Monitoring Frequency' : 'İzlem Sıklığı'}
                </div>
                <p className="mt-1 text-xs text-[#1B2A41] leading-relaxed">
                  {isEn ? activeEntry.monitoringFrequencyEn : activeEntry.monitoringFrequencyTr}
                </p>
              </div>
              <div className="pt-2 border-t border-[#D5DEE7]">
                <div className="text-xs font-semibold text-[#0F1C2E]">
                  {isEn ? 'Next Clinical Steps' : 'Sonraki Klinik Adımlar'}
                </div>
                <ul className="mt-1 space-y-1 text-xs text-[#1B2A41] list-disc list-inside">
                  {(isEn ? activeEntry.nextClinicalStepsEn : activeEntry.nextClinicalStepsTr).map(
                    (step, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {step}
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          </div>

          {/* 15: Clinical Pearls */}
          <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-[#F7F8F6] space-y-2">
            <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#1B2A41]" />
              {isEn ? 'Clinical Pearls' : 'Klinik İnciler (Clinical Pearls)'}
            </div>
            <ul className="space-y-1.5 text-xs text-[#1B2A41] list-disc list-inside">
              {(isEn ? activeEntry.clinicalPearlsEn : activeEntry.clinicalPearlsTr).map(
                (pearl, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {pearl}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* 16: Related Clinical Modules */}
          {activeEntry.connections.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.1em] text-[#52677F]">
                {isEn ? 'Cross-Module Connections' : 'İlişkili Klinik Modüller'}
              </div>
              <div className="flex flex-wrap gap-2">
                {activeEntry.connections.map((conn) => (
                  <a
                    key={`${conn.module}-${conn.id}`}
                    href={getConnectionHref(conn, lang)}
                    onClick={(e) => handleConnectionClick(e, conn)}
                    className="px-3 py-1.5 rounded-xl border border-[#D5DEE7] bg-white hover:bg-[#F7F8F6] text-xs font-semibold text-[#1B2A41] inline-flex items-center gap-1.5 transition-colors"
                  >
                    {getConnectionLabel(conn, lang)}
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#52677F]" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* 17: Verified References */}
          <div className="pt-3 border-t border-[#D5DEE7] space-y-1.5">
            <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-[#52677F]" />
              {isEn ? 'Verified Clinical References' : 'Doğrulanmış Klinik Kaynaklar'}
            </div>
            <ul className="space-y-1 text-[11px] text-[#52677F]">
              {activeEntry.references.map((ref, idx) => (
                <li key={idx}>• {ref}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </div>
  );
};
