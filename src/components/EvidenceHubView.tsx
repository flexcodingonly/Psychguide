import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Boxes,
  Compass,
  ExternalLink,
  FileText,
  FlaskConical,
  GitCompare,
  Layers,
  Pill,
  Scale,
  Search,
  ShieldAlert,
  Stethoscope
} from 'lucide-react';
import { AppLanguage, NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { CLINICAL_GUIDELINES_DATA } from '../data/guidelinesData';
import { OFFICIAL_GUIDELINES_REGISTRY } from '../data/officialGuidelinesRegistry';
import { RESEARCH_STUDIES_DATA } from '../data/researchHubData';
import { ACADEMIC_REFERENCES_DATA } from '../data/referencesData';
import {
  EVIDENCE_SUMMARY_CARDS,
  VERIFIED_REGULATORY_UPDATES
} from '../data/prescribingEvidenceAdapter';
import { GuidelinesView } from './GuidelinesView';
import { OfficialGuidelinesMatrix } from './OfficialGuidelinesMatrix';
import { ResearchHubView } from './ResearchHubView';
import { AcademicReferencesView } from './AcademicReferencesView';
import { normalizeSearchText } from '../utils/searchNormalization';

export type EvidenceHubModuleId =
  | 'guidelines'
  | 'guideline_compare'
  | 'research_library'
  | 'regulatory_updates'
  | 'evidence_summaries'
  | 'reference_library';

interface EvidenceHubViewProps {
  initialModule?: EvidenceHubModuleId;
  initialTargetId?: string;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenPrescribingMedication: (medId?: string) => void;
}

export const EvidenceHubView: React.FC<EvidenceHubViewProps> = ({
  initialModule,
  initialTargetId,
  onNavigatePortal,
  onOpenPrescribingMedication
}) => {
  const { lang, isEn } = useLanguage();
  const [activeModule, setActiveModule] = useState<EvidenceHubModuleId>(
    initialModule || 'guidelines'
  );
  const [selectedGuidelineId, setSelectedGuidelineId] = useState<string | undefined>(
    initialModule === 'guidelines' ? initialTargetId : undefined
  );
  const [selectedStudyId, setSelectedStudyId] = useState<string | undefined>(
    initialModule === 'research_library' ? initialTargetId : undefined
  );
  const [authorityFilter, setAuthorityFilter] = useState<'ALL' | 'FDA' | 'EMA' | 'MHRA' | 'TİTCK'>('ALL');
  const [regulatorySearch, setRegulatorySearch] = useState('');
  const [summarySearch, setSummarySearch] = useState('');

  React.useEffect(() => {
    if (initialModule) {
      setActiveModule(initialModule);
      if (initialModule === 'guidelines' && initialTargetId) {
        setSelectedGuidelineId(initialTargetId);
      }
      if (initialModule === 'research_library' && initialTargetId) {
        setSelectedStudyId(initialTargetId);
      }
    }
  }, [initialModule, initialTargetId]);

  const modules = useMemo(
    () => [
      {
        id: 'guidelines' as const,
        number: '01',
        title: isEn ? 'Treatment Guidelines' : 'Tedavi Kılavuzları',
        subtitle: isEn
          ? 'Stepwise algorithms, pharmacotherapy, psychotherapy, resistance & monitoring'
          : 'Tedavi algoritmaları, farmakoterapi, psikoterapi, direnç ve izlem',
        count: CLINICAL_GUIDELINES_DATA.length,
        countLabel: isEn ? 'algorithms' : 'algoritma',
        icon: <Compass className="w-4 h-4 text-[#AABDD1]" />
      },
      {
        id: 'guideline_compare' as const,
        number: '02',
        title: isEn ? 'Guideline Compare' : 'Kılavuz Karşılaştırmaları',
        subtitle: isEn
          ? 'APA, CANMAT, NICE, WFSBP & TPD consensus, conflicts and regional scope'
          : 'APA, CANMAT, NICE, WFSBP ve TPD uzlaşıları, farklılıkları ve yayın yılları',
        count: OFFICIAL_GUIDELINES_REGISTRY.length,
        countLabel: isEn ? 'guidelines' : 'kılavuz',
        icon: <GitCompare className="w-4 h-4 text-[#AABDD1]" />
      },
      {
        id: 'research_library' as const,
        number: '03',
        title: isEn ? 'Research Library' : 'Araştırma Kütüphanesi',
        subtitle: isEn
          ? 'Landmark trials, emerging RCTs, outcomes, limitations & practice impact'
          : 'Dönüm noktası RKÇ’ler, yeni çalışmalar, sınırlılıklar ve klinik yansıma',
        count: RESEARCH_STUDIES_DATA.length,
        countLabel: isEn ? 'studies' : 'çalışma',
        icon: <FlaskConical className="w-4 h-4 text-[#AABDD1]" />
      },
      {
        id: 'regulatory_updates' as const,
        number: '04',
        title: isEn ? 'Regulatory Updates' : 'Düzenleyici Güncellemeler',
        subtitle: isEn
          ? 'Curated FDA, EMA, MHRA & TİTCK label decisions and safety communications'
          : 'Doğrulanmış FDA, EMA, MHRA ve TİTCK karar tarihleri ve klinik etkileri',
        count: VERIFIED_REGULATORY_UPDATES.length,
        countLabel: isEn ? 'decisions' : 'karar',
        icon: <ShieldAlert className="w-4 h-4 text-[#AABDD1]" />
      },
      {
        id: 'evidence_summaries' as const,
        number: '05',
        title: isEn ? 'Evidence Summaries' : 'Bilimsel Kanıt Özetleri',
        subtitle: isEn
          ? 'Clinical questions, trial findings, key limitations & clinical implications'
          : 'Klinik sorular, mevcut bulgular, temel kısıtlılıklar ve pratik çıkarımlar',
        count: EVIDENCE_SUMMARY_CARDS.length,
        countLabel: isEn ? 'summaries' : 'özet',
        icon: <Scale className="w-4 h-4 text-[#AABDD1]" />
      },
      {
        id: 'reference_library' as const,
        number: '06',
        title: isEn ? 'Reference Library' : 'Kaynak Kütüphanesi',
        subtitle: isEn
          ? 'Core textbooks, official guideline registry & peer-reviewed citations'
          : 'Temel başvuru kitapları, resmi kılavuz dizini ve birincil kaynaklar',
        count: ACADEMIC_REFERENCES_DATA.length,
        countLabel: isEn ? 'sources' : 'kaynak',
        icon: <BookOpen className="w-4 h-4 text-[#AABDD1]" />
      }
    ],
    [isEn]
  );

  const filteredRegulatory = useMemo(() => {
    const q = normalizeSearchText(regulatorySearch);
    return VERIFIED_REGULATORY_UPDATES.filter((item) => {
      const matchAuth =
        authorityFilter === 'ALL' || item.authorities.includes(authorityFilter);
      if (!matchAuth) return false;
      if (!q) return true;
      const blob = normalizeSearchText(
        `${item.affectedMedication.tr} ${item.affectedMedication.en} ${item.clinicalRelevance.tr} ${item.clinicalRelevance.en} ${item.source.label}`
      );
      return blob.includes(q);
    });
  }, [authorityFilter, regulatorySearch]);

  const filteredSummaries = useMemo(() => {
    const q = normalizeSearchText(summarySearch);
    if (!q) return EVIDENCE_SUMMARY_CARDS;
    return EVIDENCE_SUMMARY_CARDS.filter((card) => {
      const blob = normalizeSearchText(
        `${card.topicTag.tr} ${card.topicTag.en} ${card.clinicalQuestion.tr} ${card.clinicalQuestion.en} ${card.availableFindings.tr} ${card.availableFindings.en}`
      );
      return blob.includes(q);
    });
  }, [summarySearch]);

  const activeMeta = modules.find((m) => m.id === activeModule) || modules[0];

  const pick = (b: { tr: string; en: string }, language: AppLanguage) =>
    language === 'en' ? b.en : b.tr;

  return (
    <div className="w-full bg-[#111318] text-[#F5F7FA] border-b border-[#343B45]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 space-y-6">
        {/* Breadcrumb + Interconnected Workspaces Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[#343B45] pb-4">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#B5BEC9]">
            <button
              type="button"
              onClick={() => onNavigatePortal('home')}
              className="inline-flex items-center gap-1.5 text-[#AABDD1] hover:text-[#F5F7FA] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isEn ? 'Home' : 'Ana Sayfa'}</span>
            </button>
            <span className="text-[#343B45]">/</span>
            <span className="font-mono uppercase tracking-[0.08em] text-[#AABDD1]">
              Academix Hub
            </span>
            <span className="text-[#343B45]">/</span>
            <span className="text-[#F5F7FA] font-medium">
              {isEn ? 'Evidence Hub' : 'Kanıt Merkezi'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenPrescribingMedication()}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1B1F26] hover:bg-[#242830] border border-[#343B45] hover:border-[#AABDD1] text-xs font-medium text-[#F5F7FA] transition-colors cursor-pointer"
            >
              <Pill className="w-3.5 h-3.5 text-[#AABDD1]" />
              <span>{isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigatePortal('professional', undefined)}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1B1F26] hover:bg-[#242830] border border-[#343B45] hover:border-[#AABDD1] text-xs font-medium text-[#B5BEC9] hover:text-[#F5F7FA] transition-colors cursor-pointer"
            >
              <Stethoscope className="w-3.5 h-3.5 text-[#AABDD1]" />
              <span>{isEn ? 'Clinical Workspace' : 'Klinik Çalışma Alanı'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, isEn ? 'symptoms' : 'belirtiler')}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1B1F26] hover:bg-[#242830] border border-[#343B45] hover:border-[#AABDD1] text-xs font-medium text-[#B5BEC9] hover:text-[#F5F7FA] transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-[#AABDD1]" />
              <span>{isEn ? 'Visual Atlas' : 'Görsel Atlas'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigatePortal('experimental')}
              className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1B1F26] hover:bg-[#242830] border border-[#343B45] hover:border-[#AABDD1] text-xs font-medium text-[#B5BEC9] hover:text-[#F5F7FA] transition-colors cursor-pointer"
            >
              <Boxes className="w-3.5 h-3.5 text-[#AABDD1]" />
              <span>{isEn ? 'Experimental Lab' : 'Deneysel 3D Lab'}</span>
            </button>
          </div>
        </div>

        {/* Header Hero */}
        <section className="rounded-2xl bg-[#1B1F26] border border-[#343B45] p-6 sm:p-8 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#AABDD1]">
                ACADEMIX HUB / EVIDENCE INTELLIGENCE
              </div>
              <h1 className="font-serif font-semibold text-2xl sm:text-4xl text-[#F5F7FA] tracking-tight leading-tight">
                Evidence Hub — Bilimsel Kanıt Merkezi
              </h1>
              <p className="text-sm sm:text-base text-[#B5BEC9] leading-relaxed">
                From clinical research to clinical practice.{' '}
                {isEn
                  ? 'Unified access to international treatment guidelines, guideline comparisons, landmark studies, verified regulatory decisions, and reference literature.'
                  : 'Uluslararası tedavi kılavuzları, kılavuz karşılaştırmaları, klinik araştırmalar, doğrulanmış düzenleyici kararlar ve akademik kaynaklar tek merkezde.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#B5BEC9] tabular-nums shrink-0 border-t lg:border-t-0 border-[#343B45] pt-3 lg:pt-0">
              <span>
                <strong className="text-[#F5F7FA]">{CLINICAL_GUIDELINES_DATA.length}</strong>{' '}
                {isEn ? 'algorithms' : 'algoritma'}
              </span>
              <span className="text-[#343B45]">·</span>
              <span>
                <strong className="text-[#F5F7FA]">{OFFICIAL_GUIDELINES_REGISTRY.length}</strong>{' '}
                {isEn ? 'guidelines' : 'kılavuz'}
              </span>
              <span className="text-[#343B45]">·</span>
              <span>
                <strong className="text-[#F5F7FA]">{RESEARCH_STUDIES_DATA.length}</strong>{' '}
                {isEn ? 'studies' : 'çalışma'}
              </span>
              <span className="text-[#343B45]">·</span>
              <span>
                <strong className="text-[#F5F7FA]">{ACADEMIC_REFERENCES_DATA.length}</strong>{' '}
                {isEn ? 'sources' : 'kaynak'}
              </span>
            </div>
          </div>

          {/* 6-Card Bento Module Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
            {modules.map((mod) => {
              const isActive = activeModule === mod.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModule(mod.id)}
                  className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-2.5 ${
                    isActive
                      ? 'bg-[#242830] border-[#AABDD1] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)]'
                      : 'bg-[#1B1F26] border-[#343B45] hover:bg-[#242830] hover:border-[#AABDD1]/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs tabular-nums text-[#AABDD1]">
                      {mod.number}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] text-[#B5BEC9] tabular-nums">
                        {mod.count} {mod.countLabel}
                      </span>
                      {mod.icon}
                    </div>
                  </div>
                  <div className="space-y-1">
                    <h2 className="font-serif font-semibold text-base text-[#F5F7FA] leading-snug">
                      {mod.title}
                    </h2>
                    <p className="text-xs text-[#B5BEC9] leading-relaxed line-clamp-2">
                      {mod.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Module Workspace */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs text-[#AABDD1]">{activeMeta.number}</span>
              <span className="text-[#343B45]">—</span>
              <h2 className="font-serif font-semibold text-xl text-[#F5F7FA]">
                {activeMeta.title}
              </h2>
            </div>
            <span className="font-mono text-xs text-[#B5BEC9] tabular-nums">
              {activeMeta.count} {activeMeta.countLabel}
            </span>
          </div>

          {/* 01 — Treatment Guidelines */}
          {activeModule === 'guidelines' && (
            <div className="bg-[#F7F8F6] text-[#0F1C2E] rounded-2xl border border-[#343B45] p-3 sm:p-5">
              <GuidelinesView selectedGuidelineId={selectedGuidelineId} />
            </div>
          )}

          {/* 02 — Guideline Compare */}
          {activeModule === 'guideline_compare' && (
            <div className="bg-[#F7F8F6] text-[#0F1C2E] rounded-2xl border border-[#343B45] p-3 sm:p-5">
              <OfficialGuidelinesMatrix />
            </div>
          )}

          {/* 03 — Research Library */}
          {activeModule === 'research_library' && (
            <div className="bg-[#F7F8F6] text-[#0F1C2E] rounded-2xl border border-[#343B45] p-3 sm:p-5">
              <ResearchHubView
                initialTargetId={selectedStudyId}
                onNavigatePortal={onNavigatePortal}
              />
            </div>
          )}

          {/* 04 — Regulatory Updates */}
          {activeModule === 'regulatory_updates' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#1B1F26] border border-[#343B45] p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(['ALL', 'FDA', 'EMA', 'MHRA', 'TİTCK'] as const).map((auth) => {
                    const active = authorityFilter === auth;
                    return (
                      <button
                        key={auth}
                        type="button"
                        onClick={() => setAuthorityFilter(auth)}
                        className={`min-h-[34px] px-3 py-1 rounded-lg font-mono text-xs transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#AABDD1] text-[#111318] font-semibold'
                            : 'bg-[#242830] text-[#B5BEC9] border border-[#343B45] hover:text-[#F5F7FA]'
                        }`}
                      >
                        {auth === 'ALL' ? (isEn ? 'All Authorities' : 'Tüm Kurumlar') : auth}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 text-[#B5BEC9] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={regulatorySearch}
                    onChange={(e) => setRegulatorySearch(e.target.value)}
                    placeholder={
                      isEn ? 'Filter medication or agency...' : 'İlaç veya düzenleyici ara...'
                    }
                    className="w-full min-h-[38px] pl-9 pr-3 rounded-xl bg-[#111318] border border-[#343B45] focus:border-[#AABDD1] text-xs text-[#F5F7FA] placeholder:text-[#B5BEC9]/70 outline-none"
                  />
                </div>
              </div>

              <div className="rounded-xl bg-[#1B1F26] border border-[#343B45] px-4 py-3 text-xs text-[#B5BEC9]">
                {isEn
                  ? 'Static curated record compiled exclusively from verified repository monographs and trial milestones (not a real-time regulatory feed). Always confirm current national SmPC / TİTCK / FDA package inserts.'
                  : 'Yalnızca mevcut platform monografları ve doğrulanmış çalışma kayıtlarından derlenen statik arşivdir (canlı düzenleyici akış değildir). Reçeteleme öncesi güncel TİTCK KÜB, EMA SmPC ve FDA etiketlerini doğrulayınız.'}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {filteredRegulatory.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-[#242830] border border-[#343B45] p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#AABDD1]">
                        <span>{item.authorities.join(' · ')}</span>
                        <span className="text-[#B5BEC9]">{pick(item.decisionDate, lang)}</span>
                      </div>

                      <h3 className="font-serif font-semibold text-lg text-[#F5F7FA] leading-snug">
                        {pick(item.affectedMedication, lang)}
                      </h3>

                      <p className="text-xs sm:text-[13px] text-[#B5BEC9] leading-relaxed">
                        {pick(item.clinicalRelevance, lang)}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#343B45] flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#B5BEC9] min-w-0">
                        <FileText className="w-3.5 h-3.5 text-[#AABDD1] shrink-0" />
                        <span className="truncate">{item.source.label}</span>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        {item.medicationId && (
                          <button
                            type="button"
                            onClick={() => onOpenPrescribingMedication(item.medicationId)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#AABDD1] hover:text-[#F5F7FA] hover:underline underline-offset-4 cursor-pointer"
                          >
                            <span>{isEn ? 'Prescribing Check' : 'Reçeteleme Kontrolü'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {item.source.url && (
                          <a
                            href={item.source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F7FA] hover:text-[#AABDD1]"
                          >
                            <span>{isEn ? 'Source' : 'Kaynak'}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 05 — Evidence Summaries */}
          {activeModule === 'evidence_summaries' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#1B1F26] border border-[#343B45] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs text-[#B5BEC9]">
                  {isEn
                    ? 'Structured clinical question appraisals synthesized from verified landmark trials and official guidelines in the repository.'
                    : 'Mevcut dönüm noktası klinik araştırmalar ve uluslararası kılavuzlardan derlenen yapılandırılmış kanıt özetleri.'}
                </p>
                <div className="relative w-full sm:w-72 shrink-0">
                  <Search className="w-4 h-4 text-[#B5BEC9] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={summarySearch}
                    onChange={(e) => setSummarySearch(e.target.value)}
                    placeholder={
                      isEn ? 'Search clinical question...' : 'Klinik soru veya ilaç ara...'
                    }
                    className="w-full min-h-[38px] pl-9 pr-3 rounded-xl bg-[#111318] border border-[#343B45] focus:border-[#AABDD1] text-xs text-[#F5F7FA] placeholder:text-[#B5BEC9]/70 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filteredSummaries.map((card) => (
                  <article
                    key={card.id}
                    className="rounded-2xl bg-[#242830] border border-[#343B45] p-5 sm:p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-[#AABDD1]">{pick(card.topicTag, lang)}</span>
                        <span className="text-[#B5BEC9]">{pick(card.evidenceType, lang)}</span>
                      </div>

                      <div className="space-y-1">
                        <div className="text-[11px] font-mono uppercase tracking-[0.06em] text-[#AABDD1]">
                          {isEn ? 'Clinical Question' : 'Klinik Soru'}
                        </div>
                        <h3 className="font-serif font-semibold text-base sm:text-lg text-[#F5F7FA] leading-snug">
                          {pick(card.clinicalQuestion, lang)}
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 text-xs leading-relaxed">
                        <div className="rounded-xl bg-[#1B1F26] border border-[#343B45] p-3 space-y-1">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[#AABDD1]">
                            {isEn ? 'Available Findings' : 'Mevcut Bulgular'}
                          </div>
                          <p className="text-[#F5F7FA]">{pick(card.availableFindings, lang)}</p>
                        </div>

                        <div className="rounded-xl bg-[#1B1F26] border border-[#343B45] p-3 space-y-1">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[#AABDD1]">
                            {isEn ? 'Important Limitations' : 'Önemli Sınırlılıklar'}
                          </div>
                          <p className="text-[#B5BEC9]">{pick(card.importantLimitations, lang)}</p>
                        </div>

                        <div className="rounded-xl bg-[#1B1F26] border border-[#343B45] p-3 space-y-1">
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[#AABDD1]">
                            {isEn ? 'Clinical Implications' : 'Klinik Çıkarımlar'}
                          </div>
                          <p className="text-[#F5F7FA]">{pick(card.clinicalImplications, lang)}</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#343B45] space-y-2.5">
                      <div className="text-[11px] font-mono text-[#B5BEC9]">
                        <span className="text-[#AABDD1]">
                          {isEn ? 'References: ' : 'Kaynaklar: '}
                        </span>
                        {card.references.join(' · ')}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        {card.linkedStudyId && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedStudyId(card.linkedStudyId);
                              setActiveModule('research_library');
                            }}
                            className="inline-flex items-center gap-1 text-[#AABDD1] hover:text-[#F5F7FA] hover:underline underline-offset-4 cursor-pointer"
                          >
                            <span>{isEn ? 'Open Trial Record' : 'Çalışma Kaydını Aç'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {card.linkedGuidelineId && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedGuidelineId(card.linkedGuidelineId);
                              setActiveModule('guidelines');
                            }}
                            className="inline-flex items-center gap-1 text-[#AABDD1] hover:text-[#F5F7FA] hover:underline underline-offset-4 cursor-pointer"
                          >
                            <span>{isEn ? 'Open Guideline' : 'Kılavuzu Aç'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {card.linkedMedicationIds && card.linkedMedicationIds[0] && (
                          <button
                            type="button"
                            onClick={() =>
                              onOpenPrescribingMedication(card.linkedMedicationIds![0])
                            }
                            className="inline-flex items-center gap-1 text-[#F5F7FA] hover:text-[#AABDD1] hover:underline underline-offset-4 cursor-pointer"
                          >
                            <span>
                              {isEn ? 'Review in Prescribing Assistant' : 'Reçeteleme Asistanında İncele'}
                            </span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 06 — Reference Library */}
          {activeModule === 'reference_library' && (
            <div className="bg-[#F7F8F6] text-[#0F1C2E] rounded-2xl border border-[#343B45] p-3 sm:p-5">
              <AcademicReferencesView />
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
