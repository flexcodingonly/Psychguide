import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  ChevronRight,
  ExternalLink,
  FileText,
  FlaskConical,
  Info,
  Pill,
  Search,
  ShieldAlert
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import type { NavSection, UserPortalMode } from '../types';
import {
  ADVERSE_EFFECT_CATEGORY_LABELS,
  ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL,
  ADVERSE_EFFECTS_EVIDENCE_METHOD,
  findAdverseEffectArticleBySlug,
  mapConfidenceLabel,
  PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES,
  type AdverseEffectArticle,
  type AdverseEffectsBibliographyEntry
} from '../data/psychiatricAdverseEffectsData';
import { MEDICATIONS_DATA } from '../data/medicationsData';
import { ENGLISH_GENERIC_MED_NAMES } from '../i18n/enContentMap';
import { normalizeSearchText } from '../utils/searchNormalization';
import { isFavorite, toggleFavorite } from '../utils/userPreferences';

interface AdverseEffectsAtlasViewProps {
  initialTargetSlug?: string;
  onSyncTarget?: (slug?: string) => void;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenPrescribingMedication?: (medId?: string) => void;
}

const MEDICATION_BY_ID = new Map(MEDICATIONS_DATA.map((m) => [m.id, m]));

function formatSourceTypeLabel(type: string, isEn: boolean): string {
  const map: Record<string, { tr: string; en: string }> = {
    randomized_trial: { tr: 'Randomize Kontrollü Çalışma', en: 'Randomized Trial' },
    meta_analysis: { tr: 'Meta-Analiz', en: 'Meta-Analysis' },
    rct_meta_analysis: { tr: 'RCT Meta-Analizi', en: 'RCT Meta-Analysis' },
    network_meta_analysis: { tr: 'Ağ Meta-Analizi', en: 'Network Meta-Analysis' },
    systematic_review: { tr: 'Sistematik Derleme', en: 'Systematic Review' },
    regulatory_safety_review: { tr: 'Düzenleyici Güvenlik Değerlendirmesi', en: 'Regulatory Safety Review' },
    regulatory_label: { tr: 'Resmî İlaç Ürün Bilgisi / Uyarı', en: 'Official Regulatory Label' },
    government_guideline: { tr: 'Resmî Kamu Sağlık Kılavuzu', en: 'Government Health Guideline' },
    observational_cohort: { tr: 'Gözlemsel Kohort', en: 'Observational Cohort' },
    longitudinal_cohort: { tr: 'Longitudinal Kohort', en: 'Longitudinal Cohort' },
    prospective_cohort: { tr: 'Prospektif Kohort', en: 'Prospective Cohort' },
    nested_case_control: { tr: 'İç İçe Olgu-Kontrol', en: 'Nested Case-Control' },
    case_control: { tr: 'Olgu-Kontrol Çalışması', en: 'Case-Control Study' },
    pooled_rct_posthoc: { tr: 'Birleştirilmiş RCT Post-Hoc Analizi', en: 'Pooled RCT Post-Hoc Analysis' },
    pooled_rct_analysis: { tr: 'Birleştirilmiş RCT Analizi', en: 'Pooled RCT Analysis' },
    pooled_trial_analysis: { tr: 'Birleştirilmiş Çalışma Analizi', en: 'Pooled Trial Analysis' },
    pharmacovigilance_study: { tr: 'Farmakovijilans Çalışması', en: 'Pharmacovigilance Study' },
    rct_secondary_analysis: { tr: 'RCT İkincil Analizi', en: 'RCT Secondary Analysis' },
    trial_secondary_analysis: { tr: 'Çalışma İkincil Analizi', en: 'Trial Secondary Analysis' },
    controlled_trial: { tr: 'Kontrollü Çalışma', en: 'Controlled Trial' },
    open_label_extension: { tr: 'Açık Etiketli Uzatma Çalışması', en: 'Open-Label Extension' },
    critical_evidence_review: { tr: 'Eleştirel Kanıt İncelemesi', en: 'Critical Evidence Review' },
    critical_review: { tr: 'Eleştirel Derleme', en: 'Critical Review' },
    academic_book_chapter: { tr: 'Akademik Kitap Bölümü', en: 'Academic Book Chapter' },
    professional_guideline: { tr: 'Klinik Uygulama Kılavuzu', en: 'Clinical Practice Guideline' }
  };
  const found = map[type];
  if (found) return isEn ? found.en : found.tr;
  return type.replace(/_/g, ' ');
}

function getTierDescription(tier: string, isEn: boolean): string {
  if (tier === 'A') {
    return isEn
      ? ADVERSE_EFFECTS_EVIDENCE_METHOD.A
      : 'Belirtilen sonlanım için doğrudan randomize çalışmalar veya randomize veri sentezi; her alt grupta yüksek kesinlik anlamına gelmez.';
  }
  if (tier === 'B') {
    return isEn
      ? ADVERSE_EFFECTS_EVIDENCE_METHOD.B
      : 'Kohort, kayıt, olgu-kontrol veya post-hoc analizler; kalıntı karıştırıcılar veya dolaylılık sınırlaması taşıyabilir.';
  }
  if (tier === 'C') {
    return isEn
      ? ADVERSE_EFFECTS_EVIDENCE_METHOD.C
      : 'Olgu sunumları, sinyal saptama veya mekanistik çıkarım; sıklık veya bireysel nedensellik kuramaz.';
  }
  return isEn
    ? ADVERSE_EFFECTS_EVIDENCE_METHOD.REGULATORY
    : 'Resmî ulusal/uluslararası düzenleyici güvenlik kararı; tek başına klinik çalışma tasarım basamağıyla özdeş değildir.';
}

export const AdverseEffectsAtlasView: React.FC<AdverseEffectsAtlasViewProps> = ({
  initialTargetSlug,
  onSyncTarget,
  onNavigatePortal,
  onOpenPrescribingMedication
}) => {
  const { isEn } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [favTick, setFavTick] = useState(0);

  const activeArticle: AdverseEffectArticle | undefined = useMemo(
    () => findAdverseEffectArticleBySlug(initialTargetSlug),
    [initialTargetSlug]
  );

  const categories = useMemo(() => {
    const seen = new Set<string>();
    for (const a of PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES) {
      seen.add(a.category);
    }
    return [...seen];
  }, []);

  const filteredArticles = useMemo(() => {
    const q = normalizeSearchText(searchQuery);
    return PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (!q) return true;
      const hay = normalizeSearchText(
        [
          item.titleTR,
          item.titleEN,
          item.directAnswerTR,
          item.directAnswerEN,
          ...(item.seoKeywordsTR || []),
          ...(item.seoKeywordsEN || [])
        ].join(' ')
      );
      return hay.includes(q);
    });
  }, [searchQuery, selectedCategory]);

  const favId = activeArticle ? `adverse-effect-${activeArticle.slug}` : 'adverse-effects-atlas';
  const isFav = useMemo(() => isFavorite(favId), [favId, favTick]);

  const handleToggleFavorite = () => {
    if (!activeArticle) return;
    toggleFavorite({
      id: favId,
      title: isEn ? activeArticle.titleEN : activeArticle.titleTR,
      subtitle: isEn ? 'Psychiatric Adverse Effects Atlas' : 'Psikiyatrik Yan Etkiler Atlası',
      category: 'clinical',
      portal: 'adverse_effects',
      targetId: isEn ? activeArticle.slugEN : activeArticle.slug
    });
    setFavTick((v) => v + 1);
  };

  const renderSourceBadgeLinks = (sourceIds: string[]) => {
    if (!sourceIds || sourceIds.length === 0) return null;
    return (
      <div className="mt-2.5 flex flex-wrap gap-1.5">
        {sourceIds.map((sid) => {
          const entry = ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL[sid];
          if (!entry) return null;
          return (
            <a
              key={sid}
              href={entry.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#1E3A5F] hover:border-[#0F1C2E] hover:bg-white transition-colors"
              title={entry.title}
            >
              <span>{entry.pmid ? `PMID ${entry.pmid}` : `${entry.year}`}</span>
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>
          );
        })}
      </div>
    );
  };

  // DETAIL VIEW FOR AN INDIVIDUAL ARTICLE
  if (activeArticle) {
    const title = isEn ? activeArticle.titleEN : activeArticle.titleTR;
    const clinicianAbstract = isEn
      ? activeArticle.clinicianAbstractEN
      : activeArticle.clinicianAbstractTR;
    const directAnswer = isEn ? activeArticle.directAnswerEN : activeArticle.directAnswerTR;
    const sections = isEn ? activeArticle.sectionsEN : activeArticle.sectionsTR;
    const deepSections = isEn ? activeArticle.deepSectionsEN : activeArticle.deepSectionsTR;
    const faqs = isEn ? activeArticle.faqsEN : activeArticle.faqsTR;
    const catMeta = ADVERSE_EFFECT_CATEGORY_LABELS[activeArticle.category];
    const catLabel = catMeta ? (isEn ? catMeta.en : catMeta.tr) : activeArticle.category;

    const citedSourceEntries: AdverseEffectsBibliographyEntry[] = [];
    const seenSourceIds = new Set<string>();
    const collectSourceId = (sid: string) => {
      if (seenSourceIds.has(sid)) return;
      const entry = ADVERSE_EFFECTS_BIBLIOGRAPHY_ALL[sid];
      if (entry) {
        seenSourceIds.add(sid);
        citedSourceEntries.push(entry);
      }
    };
    activeArticle.referenceIds.forEach(collectSourceId);
    deepSections.forEach((ds) => ds.sourceIds.forEach(collectSourceId));
    activeArticle.claimMap.forEach((cm) => cm.sourceIds.forEach(collectSourceId));
    faqs.forEach((fq) => fq.sourceIds.forEach(collectSourceId));

    const relatedMeds = (activeArticle.relatedMedicationIds || [])
      .map((medId) => {
        const med = MEDICATION_BY_ID.get(medId);
        if (!med) return null;
        return {
          id: med.id,
          name: isEn ? ENGLISH_GENERIC_MED_NAMES[med.genericName] || med.genericName : med.genericName,
          slugTr: `/ilac/${med.id}`,
          slugEn: `/en/medication/${med.id}`
        };
      })
      .filter(Boolean) as { id: string; name: string; slugTr: string; slugEn: string }[];

    const indexHref = isEn
      ? '/en/psychiatric-side-effects-of-medications'
      : '/ilaclarin-psikiyatrik-yan-etkileri';

    return (
      <div className="space-y-6 text-[#0F1C2E]">
        {/* Top back bar & pending review indicator */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href={indexHref}
            onClick={(e) => {
              e.preventDefault();
              onSyncTarget?.(undefined);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A5F] hover:text-[#0F1C2E] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            {isEn ? 'All Medication Psychiatric Safety Topics' : 'Tüm İlaç Psikiyatrik Güvenlik Başlıkları'}
          </a>
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-300 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-900">
              <Info className="w-3.5 h-3.5 text-amber-700" />
              {isEn
                ? 'Under Development · Pending Physician Review'
                : 'Geliştiriliyor · Hekim İncelemesi Bekliyor'}
            </span>
            <button
              type="button"
              onClick={handleToggleFavorite}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs font-medium text-[#0F1C2E] hover:border-[#0F1C2E] transition-colors"
            >
              <Bookmark className={`w-3.5 h-3.5 ${isFav ? 'fill-[#0F1C2E]' : ''}`} />
              {isFav ? (isEn ? 'Saved' : 'Kaydedildi') : isEn ? 'Save' : 'Kaydet'}
            </button>
          </div>
        </div>

        {/* 1. H1 + 2. Subheading (Clinician Abstract) */}
        <header className="bg-gradient-to-br from-[#0F1C2E] to-[#17283C] border border-[#1E334D] rounded-2xl p-6 sm:p-8 text-white shadow-sm space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#AABDD1]">
            <span>{catLabel}</span>
            <span>·</span>
            <span>{activeArticle.structuredMetadata.editorialDate}</span>
          </div>
          <h1 className="font-serif font-semibold text-2xl sm:text-3xl tracking-tight text-white">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-[#DCE6F2] leading-relaxed max-w-4xl">
            {clinicianAbstract}
          </p>
        </header>

        {/* 3. Direct Answer */}
        <section className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] p-5 space-y-1.5">
          <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#475569]">
            {isEn ? 'Evidence Summary (Direct Answer)' : 'Kanıt Özeti (Doğrudan Yanıt)'}
          </div>
          <p className="text-sm sm:text-base font-medium text-[#0F1C2E] leading-relaxed">
            {directAnswer}
          </p>
        </section>

        {/* 4. Core Overview Sections */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sections.map((sec, idx) => (
            <div
              key={`${sec.heading}-${idx}`}
              className="rounded-xl border border-[#E2E8F0] bg-white p-5 space-y-2 shadow-xs"
            >
              <h2 className="font-serif font-semibold text-base text-[#0F1C2E]">
                {sec.heading}
              </h2>
              <p className="text-sm text-[#334155] leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </section>

        {/* 5. Deep Sections with sourceIds */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2">
            <BookOpen className="w-4 h-4 text-[#1E3A5F]" />
            <h2 className="font-serif font-semibold text-lg text-[#0F1C2E]">
              {isEn
                ? 'Structured Clinical & Methodological Analysis'
                : 'Yapılandırılmış Klinik ve Metodolojik Analiz'}
            </h2>
          </div>
          <div className="space-y-3">
            {deepSections.map((ds) => (
              <article
                key={ds.sectionId}
                className="rounded-xl border border-[#E2E8F0] bg-white p-5 space-y-2"
              >
                <h3 className="font-serif font-semibold text-base text-[#0F1C2E]">
                  {ds.heading}
                </h3>
                <p className="text-sm text-[#334155] leading-relaxed">{ds.body}</p>
                {renderSourceBadgeLinks(ds.sourceIds)}
              </article>
            ))}
          </div>
        </section>

        {/* 6. Evidence Claims */}
        <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-serif font-semibold text-lg text-[#0F1C2E]">
              {isEn ? 'Outcome-Specific Evidence Claims' : 'Sonlanıma Özgü Kanıt İddiaları'}
            </h2>
            <span className="text-[11px] font-mono text-[#64748B]">
              {ADVERSE_EFFECTS_EVIDENCE_METHOD.system}
            </span>
          </div>
          <p className="text-xs text-[#475569] leading-relaxed">
            {isEn
              ? ADVERSE_EFFECTS_EVIDENCE_METHOD.interpretationEN
              : ADVERSE_EFFECTS_EVIDENCE_METHOD.interpretationTR}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeArticle.evidenceClaims.map((ec) => (
              <div
                key={ec.key}
                className="rounded-lg border border-[#E2E8F0] bg-[#FAF9F6] p-3.5 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-md border border-[#1E3A5F]/25 bg-white px-2 py-0.5 text-[11px] font-mono font-semibold text-[#1E3A5F]">
                    {isEn ? `Tier ${ec.evidenceLevel}` : `Düzey ${ec.evidenceLevel}`}
                  </span>
                  <span className="text-[11px] font-medium text-[#475569]">
                    {isEn
                      ? `Confidence: ${mapConfidenceLabel(ec.confidence, true)}`
                      : `Güven: ${ec.confidence}`}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#0F1C2E]">
                  {isEn ? ec.claimEN : ec.claimTR}
                </p>
                {isEn && ec.limitationsEN ? (
                  <p className="text-xs text-[#64748B]">
                    <strong>Limitation:</strong> {ec.limitationsEN}
                  </p>
                ) : (
                  !isEn &&
                  ec.limitationsTR && (
                    <p className="text-xs text-[#64748B]">
                      <strong>Kısıtlılık:</strong> {ec.limitationsTR}
                    </p>
                  )
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 7. Clinical Safety Notice */}
        <section className="rounded-xl border border-rose-200 bg-rose-50/70 p-5 space-y-2.5">
          <div className="flex items-center gap-2 text-rose-900">
            <ShieldAlert className="w-4 h-4 shrink-0" />
            <h2 className="font-serif font-semibold text-base">
              {isEn ? 'Clinical Safety & Urgent Evaluation Notice' : 'Klinik Güvenlik ve Acil Değerlendirme Uyarısı'}
            </h2>
          </div>
          <p className="text-sm text-rose-950 leading-relaxed">
            {isEn
              ? activeArticle.clinicalSafety.notMedicalAdviceEN
              : activeArticle.clinicalSafety.notMedicalAdviceTR}
          </p>
          <p className="text-sm font-medium text-rose-900 leading-relaxed flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>
              {isEn
                ? activeArticle.clinicalSafety.urgentEvaluationEN
                : activeArticle.clinicalSafety.urgentEvaluationTR}
            </span>
          </p>
        </section>

        {/* 8. Claim Map */}
        <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 space-y-3">
          <h2 className="font-serif font-semibold text-lg text-[#0F1C2E]">
            {isEn ? 'Source-Linked Claim Map' : 'Kaynak Bağlantılı İddia Haritası'}
          </h2>
          <div className="space-y-3">
            {activeArticle.claimMap.map((cm) => (
              <div
                key={cm.claimId}
                className="rounded-lg border border-[#E2E8F0] p-4 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center rounded-md border border-[#CBD5E1] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-mono font-semibold text-[#0F1C2E]">
                    {isEn ? `Evidence Tier ${cm.evidenceTier}` : `Kanıt Düzeyi ${cm.evidenceTier}`}
                  </span>
                  <span className="text-xs text-[#475569]">
                    {isEn
                      ? `Mapped confidence: ${mapConfidenceLabel(cm.confidence, true)}`
                      : `Güven: ${cm.confidence}`}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#0F1C2E]">
                  {isEn ? cm.claimEN : cm.claimTR}
                </p>
                <p className="text-xs text-[#475569]">
                  {getTierDescription(cm.evidenceTier, isEn)}
                </p>
                {isEn && cm.limitationsEN ? (
                  <p className="text-xs text-[#64748B]">
                    <strong>Limitation:</strong> {cm.limitationsEN}
                  </p>
                ) : (
                  !isEn &&
                  cm.limitationsTR && (
                    <p className="text-xs text-[#64748B]">
                      <strong>Kısıtlılık:</strong> {cm.limitationsTR}
                    </p>
                  )
                )}
                {renderSourceBadgeLinks(cm.sourceIds)}
              </div>
            ))}
          </div>
        </section>

        {/* 9. FAQs */}
        <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 space-y-3">
          <h2 className="font-serif font-semibold text-lg text-[#0F1C2E]">
            {isEn ? 'Frequently Asked Clinical Questions' : 'Sık Sorulan Klinik Sorular'}
          </h2>
          <div className="divide-y divide-[#E2E8F0]">
            {faqs.map((fq, idx) => (
              <div key={`${fq.question}-${idx}`} className="py-3.5 first:pt-1 last:pb-1 space-y-1.5">
                <h3 className="font-semibold text-sm text-[#0F1C2E]">{fq.question}</h3>
                <p className="text-sm text-[#334155] leading-relaxed">{fq.answer}</p>
                {renderSourceBadgeLinks(fq.sourceIds)}
              </div>
            ))}
          </div>
        </section>

        {/* 10. Source List */}
        <section className="rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] p-5 space-y-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#1E3A5F]" />
            <h2 className="font-serif font-semibold text-lg text-[#0F1C2E]">
              {isEn ? 'Cited Scientific & Regulatory Sources' : 'Atıf Yapılan Bilimsel ve Düzenleyici Kaynaklar'}
            </h2>
          </div>
          <ol className="space-y-2.5 list-decimal list-inside text-sm text-[#1E293B]">
            {citedSourceEntries.map((src) => (
              <li key={src.id} className="leading-relaxed">
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#1E3A5F] hover:text-[#0F1C2E] underline decoration-[#CBD5E1] underline-offset-2"
                >
                  {src.title}
                </a>{' '}
                <span className="text-xs text-[#475569]">
                  ({src.year} · {formatSourceTypeLabel(src.type, isEn)}
                  {src.pmid ? ` · PMID: ${src.pmid}` : ''}
                  {src.doi ? ` · DOI: ${src.doi}` : ''})
                </span>
              </li>
            ))}
          </ol>
        </section>

        {/* 11. Related Links */}
        <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 space-y-3">
          <h2 className="font-serif font-semibold text-base text-[#0F1C2E]">
            {isEn ? 'Related Clinical Modules & Monographs' : 'İlişkili Klinik Modüller ve İlaç Monografları'}
          </h2>
          <div className="flex flex-wrap gap-2">
            {relatedMeds.map((med) => (
              <a
                key={med.id}
                href={isEn ? med.slugEn : med.slugTr}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigatePortal('professional', 'treatments', med.id);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#0F1C2E] hover:border-[#0F1C2E] transition-colors"
              >
                <Pill className="w-3.5 h-3.5 text-[#1E3A5F]" />
                {med.name}
                <ChevronRight className="w-3 h-3 opacity-60" />
              </a>
            ))}
            <a
              href={isEn ? '/en/prescribing-assistant' : '/receteleme-asistani'}
              onClick={(e) => {
                e.preventDefault();
                if (onOpenPrescribingMedication) {
                  onOpenPrescribingMedication(relatedMeds[0]?.id);
                } else {
                  onNavigatePortal('prescribing_assistant');
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#1E3A5F] hover:border-[#0F1C2E] transition-colors"
            >
              <FlaskConical className="w-3.5 h-3.5" />
              {isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı'}
            </a>
            <a
              href={isEn ? '/en/clinical/medpsych-nexus' : '/klinik/medpsych-nexus'}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePortal('medpsych_nexus');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#1E3A5F] hover:border-[#0F1C2E] transition-colors"
            >
              {isEn ? 'MedPsych Nexus' : 'MedPsych Nexus'}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={isEn ? '/en/medications-hub' : '/ilaclar'}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePortal('medications_hub');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#1E3A5F] hover:border-[#0F1C2E] transition-colors"
            >
              <Pill className="w-3.5 h-3.5" />
              {isEn ? 'Clinical Pharmacology & Pharmacovigilance' : 'Klinik Farmakoloji & Farmakovijilans'}
            </a>
            <a
              href={isEn ? '/en/clinical' : '/klinik'}
              onClick={(e) => {
                e.preventDefault();
                onNavigatePortal('professional');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-medium text-[#1E3A5F] hover:border-[#0F1C2E] transition-colors"
            >
              {isEn ? 'Clinical Reference Portal' : 'Klinik Referans Portalı'}
            </a>
          </div>
        </section>
      </div>
    );
  }

  // ATLAS INDEX VIEW
  return (
    <div className="space-y-6 text-[#0F1C2E]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <a
          href={isEn ? '/en/medications-hub' : '/ilaclar'}
          onClick={(e) => {
            e.preventDefault();
            onNavigatePortal('medications_hub');
          }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A5F] hover:text-[#0F1C2E] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {isEn
            ? 'Clinical Pharmacology & Pharmacovigilance Hub'
            : 'Klinik Farmakoloji & Farmakovijilans Merkezi'}
        </a>
      </div>
      <header className="bg-gradient-to-br from-[#0F1C2E] to-[#17283C] border border-[#1E334D] rounded-2xl p-6 sm:p-8 text-white shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#AABDD1]">
            TRPSYCH LABS · PHARMACOVIGILANCE & EVIDENCE ATLAS
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-300/40 bg-amber-950/40 px-2.5 py-1 text-[11px] font-medium text-amber-200">
            <Info className="w-3.5 h-3.5" />
            {isEn
              ? 'Under Development · Pending Physician Review'
              : 'Geliştiriliyor · Hekim İncelemesi Bekliyor'}
          </span>
        </div>
        <h1 className="font-serif font-semibold text-2xl sm:text-3xl tracking-tight text-white">
          {isEn
            ? 'Psychiatric Side Effects of Non-Psychiatric & Systemic Medications'
            : 'İlaçların Psikiyatrik Yan Etkileri ve Güvenlik Kanıt Atlası'}
        </h1>
        <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-3xl">
          {isEn
            ? 'Outcome-specific bilingual evidence reviews evaluating depression, anxiety, mania, psychosis, sleep disturbance and suicidality across metabolic, dermatologic, respiratory, steroid, anti-infective, hormonal, cardiovascular, urologic and neurologic agents.'
            : 'Metabolik, dermatolojik, solunum, kortikosteroid, antienfektif, hormonal, kardiyovasküler, ürolojik ve nörolojik ilaçlarda depresyon, anksiyete, mani, psikoz, uyku bozukluğu ve intihar düşüncesi kanıtlarını sonlanım düzeyinde inceleyen güvenlik atlası.'}
        </p>
      </header>

      {/* Search & Category Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isEn
                ? 'Search agent, class or psychiatric symptom...'
                : 'Etken madde, sınıf veya psikiyatrik belirti ara...'
            }
            className="w-full rounded-xl border border-[#CBD5E1] bg-white pl-9 pr-3 py-2 text-sm text-[#0F1C2E] placeholder-[#94A3B8] focus:outline-none focus:border-[#0F1C2E]"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          aria-label={isEn ? 'Filter by specialty' : 'Uzmanlık alanına göre filtrele'}
          className="rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#0F1C2E] focus:outline-none focus:border-[#0F1C2E]"
        >
          <option value="all">
            {isEn
              ? 'All Therapeutic Areas'
              : 'Tüm Tedavi Alanları'}
          </option>
          {categories.map((cat) => {
            const label = ADVERSE_EFFECT_CATEGORY_LABELS[cat];
            return (
              <option key={cat} value={cat}>
                {label ? (isEn ? label.en : label.tr) : cat}
              </option>
            );
          })}
        </select>
      </div>

      {/* Article Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredArticles.map((art) => {
          const href = isEn ? art.canonicalPathEN : art.canonicalPathTR;
          const catMeta = ADVERSE_EFFECT_CATEGORY_LABELS[art.category];
          const catLabel = catMeta ? (isEn ? catMeta.en : catMeta.tr) : art.category;
          const slug = isEn ? art.slugEN : art.slug;
          return (
            <a
              key={art.slug}
              href={href}
              onClick={(e) => {
                e.preventDefault();
                onSyncTarget?.(slug);
              }}
              className="group rounded-xl border border-[#E2E8F0] bg-white p-5 hover:border-[#0F1C2E] transition-colors flex flex-col justify-between gap-3 shadow-xs"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.08em] text-[#475569]">
                  <span>{catLabel}</span>
                  <span>
                    {art.claimMap.length}{' '}
                    {isEn ? 'claims' : 'kanıt iddiası'}
                  </span>
                </div>
                <h2 className="font-serif font-semibold text-base sm:text-lg text-[#0F1C2E] group-hover:text-[#1E3A5F] transition-colors">
                  {isEn ? art.titleEN : art.titleTR}
                </h2>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-3">
                  {isEn ? art.directAnswerEN : art.directAnswerTR}
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] text-xs font-semibold text-[#1E3A5F]">
                <span>{isEn ? 'Read Evidence Review' : 'Kanıt İncelemesini Aç'}</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </a>
          );
        })}
      </div>

      {/* Method Footer */}
      <section className="rounded-xl border border-[#E2E8F0] bg-[#FAF9F6] p-5 space-y-2">
        <div className="text-xs font-mono uppercase tracking-[0.1em] text-[#475569]">
          {ADVERSE_EFFECTS_EVIDENCE_METHOD.system}
        </div>
        <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
          {isEn
            ? ADVERSE_EFFECTS_EVIDENCE_METHOD.interpretationEN
            : ADVERSE_EFFECTS_EVIDENCE_METHOD.interpretationTR}
        </p>
      </section>
    </div>
  );
};

export default AdverseEffectsAtlasView;
