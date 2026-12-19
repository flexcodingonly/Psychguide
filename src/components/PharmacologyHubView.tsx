import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calculator,
  ChevronRight,
  Columns3,
  Compass,
  FlaskConical,
  HelpCircle,
  Pill,
  Search,
  ShieldAlert,
  Stethoscope,
  X
} from 'lucide-react';
import type { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { MEDICATIONS_DATA } from '../data/medicationsData';
import { ENGLISH_DRUG_CLASS, ENGLISH_GENERIC_MED_NAMES } from '../i18n/enContentMap';
import {
  PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES
} from '../data/psychiatricAdverseEffectsData';
import { getRoutePath } from '../utils/routeCore';
import { normalizeSearchText } from '../utils/searchNormalization';

type SearchScope = 'all' | 'psychotropics' | 'nonpsych' | 'clinical_tools';

interface PharmacologySearchHit {
  id: string;
  scope: Exclude<SearchScope, 'all'>;
  title: string;
  subtitle: string;
  badge: string;
  href: string;
  onActivate: () => void;
}

interface PharmacologyHubViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClinicalTool: (toolId: string) => void;
  onOpenPrescribingCompare: () => void;
}

export const PharmacologyHubView: React.FC<PharmacologyHubViewProps> = ({
  onNavigatePortal,
  onOpenClinicalTool,
  onOpenPrescribingCompare
}) => {
  const { lang, isEn } = useLanguage();
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<SearchScope>('all');

  const clinicalToolsCatalog = useMemo(() => {
    return [
      {
        id: 'tool-qtc',
        title: isEn ? 'QTc Interval & Cardiac Safety Calculator' : 'QTc Aralığı & Kardiyak Güvenlik Hesaplayıcısı',
        subtitle: isEn
          ? 'Bazett, Fridericia, Framingham & Hodges QTc correction across psychotropics'
          : 'Psikotroplar için Bazett, Fridericia, Framingham ve Hodges QTc düzeltmesi',
        keywords: 'qtc qt ecg ekg cardiac arrhythmia torsades kardiyak ritim',
        href: getRoutePath('professional', 'tables', undefined, lang),
        onActivate: () => onOpenClinicalTool('qtc')
      },
      {
        id: 'tool-crcl',
        title: isEn ? 'Creatinine Clearance (CrCl / Cockcroft-Gault)' : 'Kreatinin Klerensi (CrCl / Cockcroft-Gault)',
        subtitle: isEn
          ? 'Renal dosing safety for lithium, amisulpride, paliperidone, gabapentinoids & venlafaxine'
          : 'Lityum, amisülpirid, paliperidon, gabapentinoid ve venlafaksin için böbrek doz ayarı',
        keywords: 'crcl renal kidney gfr cockcroft gault böbrek klirens doz',
        href: getRoutePath('professional', 'tables', undefined, lang),
        onActivate: () => onOpenClinicalTool('crcl')
      },
      {
        id: 'tool-cyp450',
        title: isEn ? 'CYP450 Metabolism & Interaction Matrix' : 'CYP450 Metabolizma & Etkileşim Matrisi',
        subtitle: isEn
          ? 'CYP1A2, CYP2C19, CYP2D6 & CYP3A4 substrate, inhibitor and inducer profiling'
          : 'CYP1A2, CYP2C19, CYP2D6 ve CYP3A4 substrat, inhibitör ve indükleyici profilleri',
        keywords: 'cyp450 cyp2d6 cyp3a4 cyp1a2 cyp2c19 enzyme inhibition induction enzim',
        href: getRoutePath('professional', 'tables', undefined, lang),
        onActivate: () => onOpenClinicalTool('cyp450')
      },
      {
        id: 'tool-interactions',
        title: isEn ? 'Psychotropic Drug Interaction Checker' : 'Psikotrop İlaç Etkileşim Denetleyicisi',
        subtitle: isEn
          ? 'Serotonin syndrome, QTc prolongation, anticholinergic load & pharmacokinetic pairing alerts'
          : 'Serotonin sendromu, QTc uzaması, antikolinerjik yük ve farmakokinetik etkileşim uyarıları',
        keywords: 'interaction checker drug-drug serotonin qtc etkileşim radar kontrol',
        href: getRoutePath('professional', 'tables', undefined, lang),
        onActivate: () => onOpenClinicalTool('interactions')
      },
      {
        id: 'tool-prescribing-organ',
        title: isEn
          ? 'Prescribing Assistant · Renal / Hepatic / Cardiac Profiles'
          : 'Reçeteleme Asistanı · Böbrek / Karaciğer / Kalp Profilleri',
        subtitle: isEn
          ? 'Organ-specific dosing guidance, Child-Pugh thresholds & contraindications'
          : 'Organ sistemine özgü doz rehberliği, Child-Pugh eşikleri ve kontrendikasyonlar',
        keywords: 'prescribing assistant renal hepatic cardiac child pugh reçeteleme organ',
        href: getRoutePath('prescribing_assistant', undefined, undefined, lang),
        onActivate: () => onNavigatePortal('prescribing_assistant')
      },
      {
        id: 'tool-compare',
        title: isEn ? 'Side-by-Side Medication Comparison' : 'Yan Yana İlaç Karşılaştırma',
        subtitle: isEn
          ? 'Compare 2–3 psychotropics across receptor binding, organ safety, half-life & CYP profile'
          : '2–3 psikotrop ilacı reseptör afinitesi, organ güvenliği, yarı ömür ve CYP profiliyle karşılaştırın',
        keywords: 'compare comparison side by side receptor affinity karşılaştırma',
        href: getRoutePath('prescribing_assistant', undefined, undefined, lang),
        onActivate: onOpenPrescribingCompare
      },
      {
        id: 'tool-equivalence',
        title: isEn
          ? 'Antipsychotic Equivalence & Switch Assistant'
          : 'Antipsikotik Eşdeğerlik & İlaç Geçiş Aracı',
        subtitle: isEn
          ? 'CPZ equivalent dosing, cross-tapering guidance and benzodiazepine / SSRI transitions'
          : 'Klorpromazin eşdeğer dozları, çapraz azaltma ve benzodiazepin / SSRI geçiş ilkeleri',
        keywords: 'cpz equivalence switch taper crossover eşdeğerlik geçiş doz',
        href: getRoutePath('professional', 'tables', undefined, lang),
        onActivate: () => onOpenClinicalTool('equivalence')
      }
    ];
  }, [isEn, lang, onNavigatePortal, onOpenClinicalTool, onOpenPrescribingCompare]);

  const searchHits = useMemo<PharmacologySearchHit[]>(() => {
    const q = normalizeSearchText(query);
    if (!q && scope === 'all') return [];

    const results: PharmacologySearchHit[] = [];

    if (scope === 'all' || scope === 'psychotropics') {
      for (const med of MEDICATIONS_DATA) {
        const enName = ENGLISH_GENERIC_MED_NAMES[med.genericName] || med.genericName;
        const enClass = ENGLISH_DRUG_CLASS[med.drugClass] || med.drugClass;
        const displayTitle = isEn ? enName : med.genericName;
        const displaySub = isEn
          ? `${enClass} · ${med.indications.slice(0, 2).join(', ')}`
          : `${med.drugClass}${med.brandNamesTR.length ? ` · ${med.brandNamesTR.slice(0, 3).join(', ')}` : ''}`;

        if (q) {
          const hay = normalizeSearchText(
            [
              med.genericName,
              enName,
              med.drugClass,
              enClass,
              ...(med.brandNamesTR || []),
              ...(med.indications || [])
            ].join(' ')
          );
          if (!hay.includes(q)) continue;
        }

        results.push({
          id: `med-${med.id}`,
          scope: 'psychotropics',
          title: displayTitle,
          subtitle: displaySub,
          badge: isEn ? 'Psychotropic Monograph' : 'Psikotrop Monograf',
          href: getRoutePath('professional', 'treatments', med.id, lang),
          onActivate: () => onNavigatePortal('professional', 'treatments', med.id)
        });
      }
    }

    if (scope === 'all' || scope === 'nonpsych') {
      for (const art of PSYCHIATRIC_ADVERSE_EFFECT_ARTICLES) {
        const title = isEn ? art.titleEN : art.titleTR;
        const direct = isEn ? art.directAnswerEN : art.directAnswerTR;
        const slug = isEn ? art.slugEN : art.slug;

        if (q) {
          const hay = normalizeSearchText(
            [
              art.titleTR,
              art.titleEN,
              art.directAnswerTR,
              art.directAnswerEN,
              ...(art.seoKeywordsTR || []),
              ...(art.seoKeywordsEN || [])
            ].join(' ')
          );
          if (!hay.includes(q)) continue;
        }

        results.push({
          id: `adv-${art.slug}`,
          scope: 'nonpsych',
          title,
          subtitle: direct,
          badge: isEn ? 'Non-Psychiatric Drug · Psych. Side Effect' : 'Psikiyatri Dışı İlaç · Ruhsal Yan Etki',
          href: isEn ? art.canonicalPathEN : art.canonicalPathTR,
          onActivate: () => onNavigatePortal('adverse_effects', undefined, slug)
        });
      }
    }

    if (scope === 'all' || scope === 'clinical_tools') {
      for (const tool of clinicalToolsCatalog) {
        if (q) {
          const hay = normalizeSearchText(`${tool.title} ${tool.subtitle} ${tool.keywords}`);
          if (!hay.includes(q)) continue;
        }
        results.push({
          id: tool.id,
          scope: 'clinical_tools',
          title: tool.title,
          subtitle: tool.subtitle,
          badge: isEn ? 'Clinical Tool' : 'Klinik Araç',
          href: tool.href,
          onActivate: tool.onActivate
        });
      }
    }

    return results.slice(0, 18);
  }, [clinicalToolsCatalog, isEn, lang, onNavigatePortal, query, scope]);

  const homeHref = getRoutePath('home', undefined, undefined, lang);
  const libraryHref = getRoutePath('professional', 'treatments', undefined, lang);
  const atlasHref = getRoutePath('adverse_effects', undefined, undefined, lang);
  const prescribingHref = getRoutePath('prescribing_assistant', undefined, undefined, lang);
  const toolsHref = getRoutePath('professional', 'tables', undefined, lang);
  const medPsychHref = getRoutePath('medpsych_nexus', undefined, undefined, lang);
  const evidenceHubHref = getRoutePath('evidence_hub', undefined, undefined, lang);
  const patientFaqHref = getRoutePath(
    'patient',
    undefined,
    isEn ? 'medications-faq' : 'ilaclar-sss',
    lang
  );

  const scopeOptions: { id: SearchScope; label: string }[] = [
    { id: 'all', label: isEn ? 'All' : 'Tümü' },
    { id: 'psychotropics', label: isEn ? 'Psychotropics' : 'Psikotrop İlaçlar' },
    {
      id: 'nonpsych',
      label: isEn ? 'Non-Psychiatric Drugs' : 'Psikiyatri Dışı İlaçlar'
    },
    { id: 'clinical_tools', label: isEn ? 'Clinical Tools' : 'Klinik Araçlar' }
  ];

  const secondaryTools = [
    {
      id: 'interactions',
      title: isEn ? 'Drug Interactions' : 'İlaç Etkileşimleri',
      desc: isEn
        ? 'QTc, serotonin & CYP450 checks'
        : 'QTc, serotonin ve CYP450 denetimi',
      href: toolsHref,
      icon: <Activity className="w-4 h-4 text-[#1B2A41]" />,
      onActivate: () => onOpenClinicalTool('interactions')
    },
    {
      id: 'compare',
      title: isEn ? 'Medication Comparisons' : 'İlaç Karşılaştırma',
      desc: isEn
        ? 'Side-by-side safety & receptor profile'
        : 'Yan yana güvenlik ve reseptör profili',
      href: prescribingHref,
      icon: <Columns3 className="w-4 h-4 text-[#1B2A41]" />,
      onActivate: onOpenPrescribingCompare
    },
    {
      id: 'medpsych',
      title: 'MedPsych Nexus',
      desc: isEn
        ? 'Systemic medicine & psychiatry interface'
        : 'Sistemik tıp ve psikiyatri kesişimi',
      href: medPsychHref,
      icon: <Stethoscope className="w-4 h-4 text-[#1B2A41]" />,
      onActivate: () => onNavigatePortal('medpsych_nexus')
    },
    {
      id: 'academix',
      title: isEn ? 'Scientific Evidence (Academix)' : 'Bilimsel Kanıtlar (Academix)',
      desc: isEn
        ? 'Guidelines, trials & regulatory updates'
        : 'Kılavuzlar, çalışmalar ve ruhsat kararları',
      href: evidenceHubHref,
      icon: <Compass className="w-4 h-4 text-[#1B2A41]" />,
      onActivate: () => onNavigatePortal('evidence_hub')
    }
  ];

  const isSearchActive = query.trim().length > 0 || scope !== 'all';

  return (
    <div className="space-y-7 text-[#0F1C2E]">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label={isEn ? 'Breadcrumb' : 'Sayfa Yolu'}
        className="flex items-center gap-2 text-xs text-[#4E616E]"
      >
        <a
          href={homeHref}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onNavigatePortal('home');
          }}
          className="inline-flex items-center gap-1.5 font-medium text-[#1B2A41] hover:text-[#0F1C2E] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isEn ? 'Home' : 'Ana Sayfa'}</span>
        </a>
        <span className="text-[#CBD5E1]" aria-hidden="true">/</span>
        <span className="font-semibold text-[#0F1C2E]">
          {isEn ? 'Pharmacology' : 'Farmakoloji'}
        </span>
      </nav>

      {/* Oxford Navy Editorial Hero Header */}
      <header className="bg-gradient-to-br from-[#101C2D] to-[#18283D] border border-[#34465C] rounded-2xl p-6 sm:p-8 text-[#F7F8F6] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#D4AF63]">
            TRPSYCH LABS · CLINICAL PHARMACOLOGY
          </span>
        </div>

        <div className="space-y-2.5 max-w-3xl">
          <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[34px] tracking-[-0.015em] leading-tight text-white">
            {isEn
              ? 'Clinical Pharmacology & Pharmacovigilance'
              : 'Klinik Farmakoloji & Farmakovijilans'}
          </h1>
          <p className="text-sm sm:text-base text-[#D7E2EE] leading-relaxed">
            {isEn
              ? 'Psychopharmacology, medication safety, interactions and evidence-based clinical decision support.'
              : 'Psikofarmakoloji, tedavi güvenliği, etkileşimler ve bilimsel klinik karar desteği.'}
          </p>
        </div>

        {/* Universal Pharmacology Search Bar + Scope Filters */}
        <div className="pt-2 space-y-3">
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#9FB3C8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={
                isEn
                  ? 'Search psychotropic monographs, psychiatric side effects of non-psychiatric drugs, and pharmacology tools'
                  : 'Psikotrop monograflar, psikiyatri dışı ilaçların ruhsal yan etkileri ve farmakoloji araçlarında ara'
              }
              placeholder={
                isEn
                  ? 'Search drug, brand name, psychiatric side effect, CYP450, QTc, CrCl...'
                  : 'Etken madde, ticari ad, ruhsal yan etki, CYP450, QTc veya CrCl ara...'
              }
              className="w-full min-h-[48px] pl-10 pr-10 rounded-xl bg-[#0B1522] border border-[#34465C] focus:border-[#D4AF63] text-sm text-white placeholder:text-[#8DA2B9] outline-none transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
                className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center absolute right-1.5 top-1/2 -translate-y-1/2 text-[#8DA2B9] hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label={isEn ? 'Filter pharmacology scope' : 'Farmakoloji arama kapsamı'}
            className="flex flex-wrap gap-1.5"
          >
            {scopeOptions.map((opt) => {
              const active = scope === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setScope(opt.id)}
                  aria-pressed={active}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#D4AF63] text-[#101C2D] border-[#D4AF63] font-semibold'
                      : 'bg-[#132236] text-[#D7E2EE] border-[#34465C] hover:border-[#6A82A0]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Live Universal Search Results Panel */}
      {isSearchActive && (
        <section
          aria-label={isEn ? 'Pharmacology search results' : 'Farmakoloji arama sonuçları'}
          className="rounded-2xl border border-[#D5DEE7] bg-white overflow-hidden"
        >
          <div className="px-5 py-3 border-b border-[#E6ECF2] bg-[#FAF9F6] flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-[#1B2A41]">
              {isEn
                ? `Matching Records (${searchHits.length}${searchHits.length === 18 ? '+' : ''})`
                : `Eşleşen Kayıtlar (${searchHits.length}${searchHits.length === 18 ? '+' : ''})`}
            </span>
            {(query || scope !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setScope('all');
                }}
                className="text-xs font-medium text-[#4E616E] hover:text-[#0F1C2E] cursor-pointer"
              >
                {isEn ? 'Reset filter' : 'Filtreyi sıfırla'}
              </button>
            )}
          </div>

          {searchHits.length === 0 ? (
            <div className="p-6 text-sm text-[#4E616E]">
              {isEn
                ? 'No monographs, adverse-effect reviews, or pharmacology tools matched that query.'
                : 'Aramanızla eşleşen ilaç monografı, yan etki incelemesi veya klinik araç bulunamadı.'}
            </div>
          ) : (
            <div className="divide-y divide-[#E9EEF3]">
              {searchHits.map((hit) => (
                <a
                  key={hit.id}
                  href={hit.href}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    hit.onActivate();
                  }}
                  className="px-5 py-3.5 hover:bg-[#F7F8F6] flex items-center justify-between gap-4 transition-colors"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-[#0F1C2E]">{hit.title}</span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#E9EEF3] text-[#1B2A41]">
                        {hit.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#4E616E] line-clamp-1">{hit.subtitle}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#8995A5] shrink-0" />
                </a>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Three Primary Editorial Bento Destinations */}
      <section aria-labelledby="pharmacology-primary-heading" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D5DEE7] pb-2.5">
          <h2 id="pharmacology-primary-heading" className="font-serif font-semibold text-xl text-[#0F1C2E]">
            {isEn ? 'Core Pharmacology Destinations' : 'Temel Farmakoloji Bölümleri'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* 1. Psychopharmacology Library (159 Monographs) */}
          <a
            href={libraryHref}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigatePortal('professional', 'treatments');
            }}
            className="group rounded-2xl border border-[#D5DEE7] hover:border-[#101C2D] bg-white p-6 flex flex-col justify-between gap-5 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#E9EEF3] text-[#101C2D] flex items-center justify-center">
                  <Pill className="w-4 h-4" />
                </span>
                <span className="text-xs font-mono font-semibold text-[#1B2A41]">
                  {isEn ? 'Psychotropics' : 'Psikotroplar'}
                </span>
              </div>
              <h3 className="font-serif font-semibold text-lg text-[#0F1C2E] group-hover:text-[#1B2A41] leading-snug">
                {isEn ? 'Psychopharmacology Library' : 'Psikofarmakoloji Kütüphanesi'}
              </h3>
              <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed">
                {isEn
                  ? 'Receptor profiles, pharmacokinetics, CYP450 pathways, dosing ranges, special populations, ECT/rTMS and withdrawal guidance.'
                  : 'Reseptör profilleri, farmakokinetik, CYP450 yolakları, doz aralıkları, özel popülasyonlar, EKT/rTMS ve kesme rehberliği.'}
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#E9EEF3] text-xs font-semibold text-[#101C2D]">
              <span>{isEn ? 'Browse Monographs' : 'Monografları İncele'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </a>

          {/* 2. Psychiatric Effects of Non-Psychiatric Treatments (24 Reviews) */}
          <a
            href={atlasHref}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigatePortal('adverse_effects');
            }}
            className="group rounded-2xl border border-[#D5DEE7] hover:border-[#101C2D] bg-white p-6 flex flex-col justify-between gap-5 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#E9EEF3] text-[#101C2D] flex items-center justify-center">
                  <ShieldAlert className="w-4 h-4" />
                </span>
                <span className="text-xs font-mono font-semibold text-[#1B2A41]">
                  {isEn ? 'Safety Atlas' : 'Güvenlik Atlası'}
                </span>
              </div>
              <h3 className="font-serif font-semibold text-lg text-[#0F1C2E] group-hover:text-[#1B2A41] leading-snug">
                {isEn
                  ? 'Psychiatric Effects of Non-Psychiatric Treatments'
                  : 'Psikiyatri Dışı Tedavilerin Ruhsal Etkileri'}
              </h3>
              <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed">
                {isEn
                  ? 'Outcome-specific evidence reviews across GLP-1, corticosteroids, retinoids, antimalarials, antiepileptics, cardiovascular, urologic and endocrine agents.'
                  : 'GLP-1, kortikosteroid, retinoid, antimalaryal, antinöbet, kardiyovasküler, ürolojik ve endokrin ilaçlarda sonlanıma özgü kanıt incelemeleri.'}
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#E9EEF3] text-xs font-semibold text-[#101C2D]">
              <span>{isEn ? 'Open Pharmacovigilance Atlas' : 'Güvenlik Atlasını Aç'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </a>

          {/* 3. Clinical Prescribing Assistant */}
          <a
            href={prescribingHref}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigatePortal('prescribing_assistant');
            }}
            className="group rounded-2xl border border-[#34465C] bg-[#101C2D] hover:bg-[#15243A] text-white p-6 flex flex-col justify-between gap-5 transition-colors"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="w-9 h-9 rounded-xl bg-[#18283D] border border-[#34465C] text-[#D4AF63] flex items-center justify-center">
                  <FlaskConical className="w-4 h-4" />
                </span>
                <span className="text-xs font-mono text-[#D4AF63]">
                  {isEn ? 'Renal · Hepatic · Cardiac' : 'Böbrek · Karaciğer · Kalp'}
                </span>
              </div>
              <h3 className="font-serif font-semibold text-lg text-white leading-snug">
                {isEn ? 'Clinical Prescribing Assistant' : 'Klinik Reçeteleme Asistanı'}
              </h3>
              <p className="text-xs sm:text-sm text-[#D7E2EE] leading-relaxed">
                {isEn
                  ? 'Organ-function safety tabs, CrCl/QTc integration, Child-Pugh thresholds and 2–3 medication comparison workspace.'
                  : 'Organ fonksiyonuna göre güvenlik sekmeleri, CrCl/QTc entegrasyonu, Child-Pugh eşikleri ve 2–3 ilaç karşılaştırma alanı.'}
              </p>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-[#34465C] text-xs font-semibold text-[#D4AF63]">
              <span>{isEn ? 'Launch Assistant' : 'Asistanı Başlat'}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </a>
        </div>
      </section>

      {/* Four Compact Secondary Tools Row */}
      <section aria-labelledby="pharmacology-secondary-heading" className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h2 id="pharmacology-secondary-heading" className="font-serif font-semibold text-base text-[#0F1C2E]">
            {isEn ? 'Related Pharmacology & Evidence Tools' : 'İlişkili Farmakoloji & Kanıt Araçları'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {secondaryTools.map((tool) => (
            <a
              key={tool.id}
              href={tool.href}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                tool.onActivate();
              }}
              className="group rounded-xl border border-[#D5DEE7] hover:border-[#1B2A41] bg-white p-4 flex items-start justify-between gap-3 transition-colors"
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <span className="mt-0.5 shrink-0">{tool.icon}</span>
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[#0F1C2E] group-hover:text-[#1B2A41] leading-snug">
                    {tool.title}
                  </div>
                  <div className="text-xs text-[#566A77] mt-0.5 leading-snug">{tool.desc}</div>
                </div>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#8995A5] group-hover:text-[#1B2A41] shrink-0 mt-0.5" />
            </a>
          ))}
        </div>
      </section>

      {/* Compact Public / Patient FAQ Crosslink + Clinical Calculators Strip */}
      <section className="rounded-xl border border-[#D5DEE7] bg-[#FAF9F6] p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <HelpCircle className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
          <div className="space-y-0.5">
            <div className="text-xs font-semibold text-[#0F1C2E]">
              {isEn
                ? 'Looking for patient-friendly medication information?'
                : 'Hasta ve yakınları için sadeleştirilmiş ilaç bilgisi mi arıyorsunuz?'}
            </div>
            <p className="text-xs text-[#4E616E]">
              {isEn
                ? 'Visit the Psychiatry for Everyone Medication FAQ for onset timing, safe tapering and everyday questions.'
                : 'Etki başlangıç süresi, güvenli ilaç kesimi ve günlük sorular için Hasta & Aile İlaç Rehberine geçin.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href={toolsHref}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigatePortal('professional', 'tables');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5DEE7] bg-white px-3 py-1.5 text-xs font-medium text-[#1B2A41] hover:border-[#1B2A41] transition-colors"
          >
            <Calculator className="w-3.5 h-3.5" />
            <span>{isEn ? 'QTc / CrCl / CYP450' : 'QTc / CrCl / CYP450'}</span>
          </a>
          <a
            href={patientFaqHref}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onNavigatePortal('patient', undefined, isEn ? 'medications-faq' : 'ilaclar-sss');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1B2A41] bg-[#1B2A41] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#101C2D] transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{isEn ? 'Medication FAQ' : 'İlaçlar SSS'}</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default PharmacologyHubView;
