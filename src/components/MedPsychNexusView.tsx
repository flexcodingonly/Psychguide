import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  ChevronRight,
  ClipboardList,
  FlaskConical,
  GitBranch,
  Info,
  Pill,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { NavSection, UserPortalMode } from '../types';
import {
  MEDPSYCH_CATEGORIES,
  MEDPSYCH_META_ITEMS
} from '../data/medPsychNexusMeta';
import type {
  EvidenceRelationshipClass,
  MedPsychCategoryId,
  MedPsychMetaItem
} from '../data/medPsychNexusTypes';
import { MEDPSYCH_BY_ID, MEDPSYCH_ITEMS } from '../data/medPsychNexusData';
import {
  getConnectionHref,
  getConnectionLabel,
  type ClinicalConnectionLink
} from '../data/clinicalConnections';
import { normalizeSearchText } from '../utils/searchNormalization';
import { isFavorite, toggleFavorite } from '../utils/userPreferences';

interface MedPsychNexusViewProps {
  initialTargetSlug?: string;
  onSyncTarget?: (slug?: string) => void;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClinicalTool: (toolId: string) => void;
  onOpenPrescribingMedication?: (medId?: string) => void;
}

function resolveMedPsychIdFromSlug(slug?: string): string {
  if (!slug) return MEDPSYCH_META_ITEMS[0]?.id || 'hypothyroidism';
  const clean = slug.trim().toLowerCase();
  const match = MEDPSYCH_META_ITEMS.find(
    (item) =>
      item.id.toLowerCase() === clean ||
      item.trSlug.toLowerCase() === clean ||
      item.enSlug.toLowerCase() === clean
  );
  return match?.id || MEDPSYCH_META_ITEMS[0]?.id || 'hypothyroidism';
}

const EVIDENCE_BADGES: Record<
  EvidenceRelationshipClass,
  { tr: string; en: string }
> = {
  direct_causal_organic: {
    tr: 'Doğrudan Organik / Nedensel İlişki',
    en: 'Direct Organic / Causal Relationship'
  },
  bidirectional_clinical: {
    tr: 'Çift Yönlü Klinik Etkileşim',
    en: 'Bidirectional Clinical Interaction'
  },
  iatrogenic_and_systemic: {
    tr: 'Farmakolojik / İyatrojenik & Sistemik Risk',
    en: 'Pharmacological / Iatrogenic & Systemic Risk'
  },
  observational_multifactorial: {
    tr: 'Gözlemsel / Çok Etkenli (Sınırlı Nedensellik)',
    en: 'Observational / Multifactorial (Bounded Causality)'
  }
};

export const MedPsychNexusView: React.FC<MedPsychNexusViewProps> = ({
  initialTargetSlug,
  onSyncTarget,
  onNavigatePortal,
  onOpenClinicalTool,
  onOpenPrescribingMedication
}) => {
  const { lang, isEn } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | MedPsychCategoryId>('all');
  const [activeTopicId, setActiveTopicId] = useState<string>(() =>
    resolveMedPsychIdFromSlug(initialTargetSlug)
  );
  const [favTick, setFavTick] = useState(0);

  useEffect(() => {
    if (initialTargetSlug) {
      setActiveTopicId(resolveMedPsychIdFromSlug(initialTargetSlug));
    }
  }, [initialTargetSlug]);

  const filteredTopics = useMemo(() => {
    const normQuery = normalizeSearchText(searchQuery);
    return MEDPSYCH_META_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (!normQuery) return true;
      const hay = normalizeSearchText(
        [
          item.titleTr,
          item.titleEn,
          item.shortSummaryTr,
          item.shortSummaryEn,
          ...item.keywordsTr,
          ...item.keywordsEn
        ].join(' ')
      );
      return hay.includes(normQuery);
    });
  }, [searchQuery, selectedCategory]);

  const activeEntry = MEDPSYCH_BY_ID[activeTopicId] || MEDPSYCH_ITEMS[0];
  const activeCategoryMeta = MEDPSYCH_CATEGORIES.find((c) => c.id === activeEntry.category);
  const evidenceBadge = EVIDENCE_BADGES[activeEntry.evidenceClass];

  const selectTopic = (item: MedPsychMetaItem) => {
    setActiveTopicId(item.id);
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
    if (link.module === 'medpsych' && link.targetId) {
      const found = MEDPSYCH_META_ITEMS.find(
        (m) => m.id === link.id || m.trSlug === link.targetId || m.enSlug === link.targetId
      );
      if (found) {
        selectTopic(found);
        return;
      }
    }
    if (link.module === 'prescribing' && onOpenPrescribingMedication) {
      onOpenPrescribingMedication(link.targetId);
      return;
    }
    onNavigatePortal(link.portal, link.section, link.targetId);
  };

  const favId = `medpsych-${activeEntry.id}`;
  const isFav = useMemo(() => isFavorite(favId), [favId, favTick]);

  const handleToggleFav = () => {
    toggleFavorite({
      id: favId,
      title: isEn ? activeEntry.titleEn : activeEntry.titleTr,
      subtitle: 'MedPsych Nexus',
      category: 'clinical',
      portal: 'medpsych_nexus',
      targetId: isEn ? activeEntry.enSlug : activeEntry.trSlug
    });
    setFavTick((v) => v + 1);
  };

  return (
    <div className="space-y-6 text-[#0F1C2E]">
      {/* Header */}
      <section className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-2 max-w-3xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#52677F]">
              TRPSYCH LABS · SYSTEMIC MEDICINE & PSYCHIATRY
            </div>
            <h1 className="font-serif font-semibold text-2xl sm:text-3xl tracking-tight text-[#0F1C2E]">
              {isEn
                ? 'MedPsych Nexus — Systemic Medicine & Psychiatry Reference'
                : 'MedPsych Nexus — Sistemik Tıp & Psikiyatri Rehberi'}
            </h1>
            <p className="text-sm text-[#52677F] leading-relaxed">
              {isEn
                ? '40 structured consultation-liaison and systemic medical topics detailing organic differentials, medical red flags, psychotropic drug-disease precautions, and transparent separation of causal vs observational evidence.'
                : 'Organik ayırıcı tanılar, tıbbi kırmızı bayraklar, psikotrop ilaç-hastalık güvenlik kuralları ve nedensel/gözlemsel kanıt ayrımını şeffaf biçimde sunan 40 yapılandırılmış sistemik tıp-psikiyatri başlığı.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={isEn ? '/en/clinical/laboratory' : '/klinik/laboratuvar'}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePortal('lab_atlas');
              }}
              className="px-3.5 py-2 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] hover:bg-[#EDF2F7] text-xs font-semibold text-[#1B2A41] inline-flex items-center gap-1.5 transition-colors"
            >
              LabAtlas <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={isEn ? '/en/clinical/medcalc' : '/klinik/hesaplayicilar'}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePortal('medcalc_hub');
              }}
              className="px-3.5 py-2 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] hover:bg-[#EDF2F7] text-xs font-semibold text-[#1B2A41] inline-flex items-center gap-1.5 transition-colors"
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
              className="px-3.5 py-2 rounded-xl bg-[#0F1C2E] hover:bg-[#1B2A41] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              {isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı'}{' '}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-[#D5DEE7] flex flex-wrap items-center justify-between gap-2 text-xs text-[#52677F]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#1B2A41]" />
            {isEn
              ? 'Clinical decision support for healthcare professionals; always verify institutional protocols and patient-specific labs.'
              : 'Sağlık profesyonelleri için klinik karar desteği; hasta bazlı laboratuvar ve kurum protokollerini daima doğrulayın.'}
          </span>
          <span className="font-mono text-[11px] bg-[#F7F8F6] border border-[#D5DEE7] px-2.5 py-1 rounded-lg">
            {isEn
              ? 'Editorial status: Pending physician clinical review'
              : 'Editöryal durum: Hekim klinik incelemesi bekliyor'}
          </span>
        </div>
      </section>

      {/* Search & Category Bento Filter */}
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
                  ? 'Search systemic medicine topics (e.g., thyroid, CKD, QTc, SIADH, delirium, tamoxifen, autoimmune)...'
                  : 'Sistemik tıp başlığı ara (örn. tiroid, KBH, QTc, SIADH, deliryum, tamoksifen, otoimmün)...'
              }
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D5DEE7] rounded-xl text-sm text-[#0F1C2E] placeholder:text-[#52677F] focus:outline-none focus:border-[#1B2A41]"
            />
          </div>
          <div className="text-xs font-mono text-[#52677F] px-3 py-2 bg-white border border-[#D5DEE7] rounded-xl self-start sm:self-auto">
            {filteredTopics.length} / {MEDPSYCH_ITEMS.length} {isEn ? 'topics' : 'başlık'}
          </div>
        </div>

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
            {isEn ? 'All Specialties' : 'Tüm Sistemler'}
          </button>
          {MEDPSYCH_CATEGORIES.map((cat) => (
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
      </section>

      {/* Main Split Directory & 16-Section Topic Monograph */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 space-y-2 max-h-[780px] overflow-y-auto pr-1">
          {filteredTopics.length === 0 ? (
            <div className="p-5 bg-white border border-[#D5DEE7] rounded-2xl text-xs text-[#52677F] text-center space-y-2">
              <p>
                {isEn
                  ? 'No systemic medicine topics matched your search.'
                  : 'Aramanızla eşleşen sistemik tıp başlığı bulunamadı.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-3 py-1.5 rounded-lg border border-[#D5DEE7] bg-[#F7F8F6] text-[#1B2A41] font-semibold cursor-pointer"
              >
                {isEn ? 'Clear filters' : 'Filtreleri temizle'}
              </button>
            </div>
          ) : (
            filteredTopics.map((item) => {
              const active = item.id === activeEntry.id;
              const href = isEn
                ? `/en/clinical/systemic-medicine/${item.enSlug}`
                : `/klinik/sistemik-tip/${item.trSlug}`;
              return (
                <a
                  key={item.id}
                  href={href}
                  onClick={(e) => {
                    e.preventDefault();
                    selectTopic(item);
                  }}
                  className={`block p-3.5 rounded-2xl border transition-colors ${
                    active
                      ? 'bg-[#0F1C2E] text-white border-[#0F1C2E]'
                      : 'bg-white text-[#0F1C2E] border-[#D5DEE7] hover:border-[#52677F]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-semibold text-sm leading-snug">
                      {isEn ? item.titleEn : item.titleTr}
                    </div>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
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

        {/* Right Detailed Monograph */}
        <article className="lg:col-span-8 bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-7 space-y-6">
          {/* 1. Title, Category, Evidence Classification & Definition */}
          <div className="border-b border-[#D5DEE7] pb-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1.5">
                <div className="inline-flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-[#52677F]">
                  <Stethoscope className="w-3.5 h-3.5" />
                  {activeCategoryMeta
                    ? isEn
                      ? activeCategoryMeta.titleEn
                      : activeCategoryMeta.titleTr
                    : activeEntry.category}
                </div>
                <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
                  {isEn ? activeEntry.titleEn : activeEntry.titleTr}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleToggleFav}
                aria-label={isEn ? 'Bookmark topic' : 'Başlığı yer imlerine ekle'}
                className={`p-2.5 rounded-xl border transition-colors cursor-pointer shrink-0 ${
                  isFav
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-[#F7F8F6] text-[#52677F] border-[#D5DEE7] hover:text-[#0F1C2E]'
                }`}
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-[#1B2A41] leading-relaxed">
              {isEn ? activeEntry.definitionEn : activeEntry.definitionTr}
            </p>
          </div>

          {/* 2. Causal vs Observational Evidence & Limitations */}
          <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-[#F7F8F6] space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                <GitBranch className="w-4 h-4 text-[#1B2A41]" />
                {isEn ? 'Evidence Clarity & Scope' : 'Kanıt Düzeyi & Nedensellik Ayrımı'}
              </div>
              <span className="px-2.5 py-0.5 rounded-lg bg-[#0F1C2E] text-white text-[11px] font-mono">
                {isEn ? evidenceBadge.en : evidenceBadge.tr}
              </span>
            </div>
            <p className="text-xs text-[#1B2A41] leading-relaxed">
              {isEn ? activeEntry.evidenceSummaryEn : activeEntry.evidenceSummaryTr}
            </p>
            <div className="pt-2 border-t border-[#D5DEE7] text-[11px] text-[#52677F] flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#1B2A41]" />
              <span>
                <strong className="text-[#0F1C2E]">
                  {isEn ? 'Limitations: ' : 'Kısıtlılıklar: '}
                </strong>
                {isEn ? activeEntry.evidenceLimitationsEn : activeEntry.evidenceLimitationsTr}
              </span>
            </div>
          </div>

          {/* 3-4. Pathophysiology & Psychiatric Presentation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-white space-y-2">
              <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-[#1B2A41]" />
                {isEn ? 'Pathophysiological Mechanisms' : 'Patofizyolojik Mekanizmalar'}
              </div>
              <p className="text-xs text-[#1B2A41] leading-relaxed">
                {isEn ? activeEntry.pathophysiologyEn : activeEntry.pathophysiologyTr}
              </p>
            </div>

            <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-white space-y-2">
              <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                <ClipboardList className="w-4 h-4 text-[#1B2A41]" />
                {isEn ? 'Psychiatric & Neurobehavioral Presentation' : 'Psikiyatrik & Nörodavranışsal Tablo'}
              </div>
              <p className="text-xs text-[#1B2A41] leading-relaxed">
                {isEn ? activeEntry.psychiatricPresentationEn : activeEntry.psychiatricPresentationTr}
              </p>
            </div>
          </div>

          {/* 5-6. Organic Differentials & Urgent Red Flags */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-white space-y-2">
              <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-[#52677F]" />
                {isEn ? 'Organic Differential Diagnosis' : 'Organik Ayırıcı Tanı'}
              </div>
              <ul className="space-y-1.5 text-xs text-[#1B2A41] list-disc list-inside">
                {(isEn
                  ? activeEntry.organicDifferentialsEn
                  : activeEntry.organicDifferentialsTr
                ).map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl border border-[#8C2D29]/30 bg-[#FFF8F7] space-y-2">
              <div className="text-xs font-semibold text-[#8C2D29] flex items-center gap-1.5">
                <AlertOctagon className="w-4 h-4 text-[#8C2D29]" />
                {isEn ? 'Medical Red Flags (Urgent Escalation)' : 'Tıbbi Kırmızı Bayraklar (Acil)'}
              </div>
              <ul className="space-y-1.5 text-xs text-[#0F1C2E] list-disc list-inside">
                {(isEn ? activeEntry.redFlagsEn : activeEntry.redFlagsTr).map((flag, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {flag}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 7-8. Recommended Laboratory & Diagnostic Workup */}
          <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-[#F7F8F6] space-y-2">
            <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
              <FlaskConical className="w-4 h-4 text-[#1B2A41]" />
              {isEn
                ? 'Recommended Laboratory & Diagnostic Workup'
                : 'Önerilen Laboratuvar & Tanısal Tetkikler'}
            </div>
            <ul className="space-y-1.5 text-xs text-[#1B2A41] list-disc list-inside">
              {(isEn ? activeEntry.recommendedWorkupEn : activeEntry.recommendedWorkupTr).map(
                (w, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {w}
                  </li>
                )
              )}
            </ul>
          </div>

          {/* 9-10. Psychopharmacology Considerations & Precautions */}
          <div className="p-4 sm:p-5 rounded-2xl border border-[#1B2A41]/25 bg-white space-y-3">
            <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
              <Pill className="w-4 h-4 text-[#1B2A41]" />
              {isEn
                ? 'Psychopharmacology & Drug-Disease Management'
                : 'Psikofarmakoloji & İlaç-Hastalık Yönetimi'}
            </div>
            <p className="text-xs text-[#1B2A41] leading-relaxed">
              {isEn
                ? activeEntry.psychopharmacologyConsiderationsEn
                : activeEntry.psychopharmacologyConsiderationsTr}
            </p>
            <div className="pt-2.5 border-t border-[#D5DEE7] space-y-1.5">
              <div className="text-xs font-semibold text-[#8C2D29] flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                {isEn ? 'Precautions & Contraindications' : 'Güvenlik Önlemleri & Kontrendikasyonlar'}
              </div>
              <ul className="space-y-1 text-xs text-[#1B2A41] list-disc list-inside">
                {(isEn ? activeEntry.precautionsEn : activeEntry.precautionsTr).map((p, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 11-13. Monitoring, Referral Triggers & Special Populations */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-white space-y-2.5">
              <div>
                <div className="text-xs font-semibold text-[#0F1C2E]">
                  {isEn ? 'Monitoring & Longitudinal Follow-up' : 'İzlem & Uzun Dönem Takip'}
                </div>
                <p className="mt-1 text-xs text-[#1B2A41] leading-relaxed">
                  {isEn ? activeEntry.monitoringEn : activeEntry.monitoringTr}
                </p>
              </div>
              <div className="pt-2 border-t border-[#D5DEE7]">
                <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#52677F]" />
                  {isEn ? 'Special Populations' : 'Özel Popülasyonlar'}
                </div>
                <p className="mt-1 text-xs text-[#52677F] leading-relaxed">
                  {isEn ? activeEntry.specialPopulationsEn : activeEntry.specialPopulationsTr}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-[#D5DEE7] bg-white space-y-2">
              <div className="text-xs font-semibold text-[#0F1C2E]">
                {isEn ? 'Co-Management & Referral Triggers' : 'Multidisipliner Konsültasyon & Sevk Kriterleri'}
              </div>
              <ul className="space-y-1.5 text-xs text-[#1B2A41] list-disc list-inside">
                {(isEn ? activeEntry.referralTriggersEn : activeEntry.referralTriggersTr).map(
                  (r, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {r}
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* 14. Clinical Pearls */}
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

          {/* 15. Cross-Module Connections */}
          {activeEntry.connections.length > 0 && (
            <div className="space-y-2">
              <div className="text-xs font-mono uppercase tracking-[0.1em] text-[#52677F]">
                {isEn
                  ? 'Linked LabAtlas, MedCalc & Prescribing Modules'
                  : 'Bağlı LabAtlas, MedCalc & Reçeteleme Modülleri'}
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

          {/* 16. Verified References */}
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
