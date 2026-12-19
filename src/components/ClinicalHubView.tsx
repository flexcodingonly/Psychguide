import React from 'react';
import {
  ArrowRight,
  Calculator,
  BookOpen,
  Pill,
  HeartPulse,
  Dna,
  Droplets,
  Brain,
  Layers,
  ClipboardCheck,
  Activity,
  Flame,
  FlaskConical,
  Stethoscope,
  Compass
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { PsychopediaDisplay } from './PsychopediaDisplay';
import { getClinicalSectionMeta } from '../i18n/uiStrings';
import heroClinicalBooksWebp from '../assets/images/hero_clinical_books_1794669479336.webp';
import heroClinicalBooks800 from '../assets/images/hero_clinical_books_1794669479336-800w.webp';
import { VerifiedFreshnessTag } from './VerifiedFreshnessTag';

interface ClinicalHubViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClinicalTool?: (toolId: string) => void;
}

export const ClinicalHubView: React.FC<ClinicalHubViewProps> = ({
  onNavigatePortal,
  onOpenClinicalTool
}) => {
  const { lang, isEn } = useLanguage();

  const openTool = (toolId: string) => {
    if (onOpenClinicalTool) {
      onOpenClinicalTool(toolId);
    } else {
      onNavigatePortal('professional', 'tables');
    }
  };

  const modules: { id: NavSection; title: string; icon: React.ReactNode }[] = [
    { id: 'tables', title: `1. ${getClinicalSectionMeta(lang, 'tables').short}`, icon: <Calculator className="w-4 h-4" /> },
    { id: 'assessment', title: `2. ${getClinicalSectionMeta(lang, 'assessment').short}`, icon: <ClipboardCheck className="w-4 h-4" /> },
    { id: 'scales', title: `3. ${getClinicalSectionMeta(lang, 'scales').short}`, icon: <Activity className="w-4 h-4" /> },
    {
      id: 'disorders',
      title: isEn ? '4. Disorders (DSM-5-TR / ICD-11)' : '4. Tanılar (DSM-5-TR / ICD-11)',
      icon: <BookOpen className="w-4 h-4" />
    },
    { id: 'treatments', title: `5. ${getClinicalSectionMeta(lang, 'treatments').short}`, icon: <Pill className="w-4 h-4" /> },
    { id: 'emergency', title: `6. ${getClinicalSectionMeta(lang, 'emergency').short}`, icon: <Flame className="w-4 h-4" /> },
    {
      id: 'special_areas',
      title: isEn ? '7. Special Areas & CLP' : '7. Özel Alanlar & CLP',
      icon: <Layers className="w-4 h-4" />
    },
    {
      id: 'references',
      title: isEn ? '8. International Guidelines' : '8. Uluslararası Kılavuzlar',
      icon: <Compass className="w-4 h-4" />
    }
  ];

  return (
    <div className="space-y-10 sm:space-y-12 pb-8">
      {/* 1. CLINICAL HERO */}
      <section className="relative overflow-hidden rounded-2xl border border-[#D5DEE7] bg-[#E9EEF3]">
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 right-0 w-[56%] pointer-events-none select-none"
        >
          <picture className="block w-full h-full">
            <source
              type="image/webp"
              srcSet={`${heroClinicalBooks800} 800w, ${heroClinicalBooksWebp} 1376w`}
              sizes="(min-width: 1280px) 720px, 56vw"
            />
            <img
              src={heroClinicalBooksWebp}
              alt={
                isEn
                  ? 'Psychiatry and psychopharmacology clinical reference library'
                  : 'Psikiyatri ve psikofarmakoloji başvuru kitapları'
              }
              width={1376}
              height={768}
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-90"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-[#E9EEF3] via-[#E9EEF3]/95 via-42% to-transparent" />
        </div>

        <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-10 sm:py-14 max-w-2xl space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="w-5 h-px bg-[#1B2A41]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#1B2A41]">
              {isEn ? 'FOR CLINICIANS' : 'PROFESYONELLER İÇİN'}
            </span>
            <VerifiedFreshnessTag portal="professional" />
          </div>

          <h1 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-[#0F1C2E]">
            {isEn
              ? 'Current, reliable, and actionable clinical support for psychiatric practice'
              : 'Psikiyatri pratiğiniz için güncel, güvenilir ve uygulanabilir klinik destek'}
          </h1>

          <p className="text-sm sm:text-base text-[#3B4E5C] leading-relaxed max-w-xl">
            {isEn
              ? 'Evidence-based calculators, treatment guides, medication safety matrices, and core diagnostic references integrated into one workspace.'
              : 'Klinik karar süreçlerinizi destekleyen hesaplayıcılar, tedavi rehberleri, ilaç güvenliği araçları ve temel kaynaklar tek bir çatı altında.'}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigatePortal('professional', 'tables')}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-sm font-medium rounded-xl transition-colors cursor-pointer"
            >
              <span>{isEn ? 'Go to Clinical Tools' : 'Klinik Araçlara Git'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigatePortal('evidence_hub')}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] text-sm font-medium rounded-xl transition-colors cursor-pointer"
            >
              <span>{isEn ? 'Evidence Hub' : 'Bilimsel Kanıt Merkezi'}</span>
              <ArrowRight className="w-4 h-4 text-[#1B2A41]" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. THREE PILLAR CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D5DEE7] bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden">
        {/* Pillar 1: Clinical Calculators */}
        <article className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-2.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn ? '01 · Calculation' : '01 · Hesaplama'}
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-[22px] text-[#0F1C2E]">
              {isEn ? 'Clinical Calculators' : 'Klinik Hesaplayıcılar'}
            </h2>
            <p className="text-sm text-[#3B4E5C] leading-relaxed">
              {isEn
                ? 'Guideline-aligned point-of-care calculators supporting dosing adjustments, cardiac/renal risk checks, and follow-up.'
                : 'Güncel kılavuzlara dayalı, psikiyatri pratiğinde sık kullanılan klinik hesaplamalar. Doz ayarı, risk değerlendirmesi ve izlem süreçlerinde pratik destek.'}
            </p>
          </div>
          <div className="pt-2 border-t border-[#D5DEE7]/80">
            <button
              type="button"
              onClick={() => onNavigatePortal('professional', 'tables')}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#1B2A41] hover:text-[#0F1C2E] hover:underline underline-offset-4 cursor-pointer transition-colors"
            >
              <span>{isEn ? 'Open Calculators' : 'Hesaplayıcıları İncele'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>

        {/* Pillar 2: Treatment Guidelines */}
        <article className="bg-[#E9EEF3]/50 p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-2.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn ? '02 · Guidelines' : '02 · Kılavuzlar'}
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-[22px] text-[#0F1C2E]">
              {isEn ? 'Treatment Guidelines' : 'Tedavi Rehberleri'}
            </h2>
            <p className="text-sm text-[#3B4E5C] leading-relaxed">
              {isEn
                ? 'Evidence-based pharmacotherapy choices, structured psychotherapies, and monitoring pathways across major mental disorders.'
                : 'Sık görülen ruhsal bozukluklarda kanıta dayalı güncel tedavi yaklaşımları, ilaç seçimleri, psikoterapiler ve izlem önerileri.'}
            </p>
          </div>
          <div className="pt-2 border-t border-[#D5DEE7]">
            <button
              type="button"
              onClick={() => onNavigatePortal('professional', 'treatments')}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#1B2A41] hover:text-[#0F1C2E] hover:underline underline-offset-4 cursor-pointer transition-colors"
            >
              <span>{isEn ? 'Open Treatment Guides' : 'Tedavi Rehberlerine Git'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>

        {/* Pillar 3: Medication Safety */}
        <article className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-2.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn ? '03 · Safety' : '03 · Güvenlilik'}
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-[22px] text-[#0F1C2E]">
              {isEn ? 'Medication Safety' : 'İlaç Güvenliği'}
            </h2>
            <p className="text-sm text-[#3B4E5C] leading-relaxed">
              {isEn
                ? 'CYP450 drug-drug interactions, cardiac QTc prolongation profiles, hepatic/renal adjustments, and safety monitoring.'
                : 'Psikotrop ilaçlarda etkileşimler, kardiyak QTc riskleri, böbrek/karaciğer işlevine göre doz ayarları ve güvenlik protokolleri.'}
            </p>
          </div>
          <div className="pt-2 border-t border-[#D5DEE7]/80">
            <button
              type="button"
              onClick={() => openTool('interactions')}
              className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-medium text-[#1B2A41] hover:text-[#0F1C2E] hover:underline underline-offset-4 cursor-pointer transition-colors"
            >
              <span>{isEn ? 'Open Safety Tools' : 'İlaç Güvenliği Araçlarını Aç'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </section>

      {/* 3. FEATURED CLINICAL TOOLS STRIP */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4 border-b border-[#D5DEE7] pb-3">
          <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
            {isEn ? 'FEATURED CLINICAL TOOLS' : 'ÖNE ÇIKAN KLİNİK ARAÇLAR'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden [&>button]:border-b [&>button]:border-[#D5DEE7] sm:[&>button:nth-child(odd)]:border-r lg:[&>button:nth-child(odd)]:border-r-0 lg:[&>button:not(:nth-child(3n))]:border-r lg:[&>button:nth-last-child(-n+3)]:border-b-0 sm:[&>button:nth-last-child(-n+2)]:border-b-0 [&>button:last-child]:border-b-0">
          <button
            type="button"
            onClick={() => openTool('prescribing')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <Pill className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">
                {isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı'}
              </div>
              <div className="text-xs text-[#566A77] mt-0.5">
                {isEn
                  ? 'Renal, hepatic & cardiac organ safety + drug compare'
                  : 'Böbrek, karaciğer, kalp güvenliği & ilaç karşılaştırma'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => openTool('qtc')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <HeartPulse className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">
                {isEn ? 'QTc Calculator' : 'QTc Hesaplayıcı'}
              </div>
              <div className="text-xs text-[#566A77] mt-0.5">
                {isEn ? 'Cardiac medication risk check' : 'İlaç güvenliği ve risk değerlendirmesi'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => openTool('interactions')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <Dna className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">
                {isEn ? 'CYP Interactions' : 'CYP Etkileşimleri'}
              </div>
              <div className="text-xs text-[#566A77] mt-0.5">
                {isEn ? 'Drug-drug interaction matrix' : 'İlaç-ilaç etkileşimleri kontrolü'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => openTool('crcl')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <Droplets className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">
                {isEn ? 'CrCl (Creatinine Clearance)' : 'CrCl (Kreatinin Klerensi)'}
              </div>
              <div className="text-xs text-[#566A77] mt-0.5">
                {isEn ? 'Renal function & dosing' : 'Böbrek fonksiyonu ve doz ayarı'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigatePortal('patient', undefined, 'terapiler')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <Brain className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">
                {isEn ? 'Psychotherapy' : 'Psikoterapi'}
              </div>
              <div className="text-xs text-[#566A77] mt-0.5">
                {isEn ? 'Evidence-based therapy approaches' : 'Etkili psikoterapi yaklaşımları ve alanları'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigatePortal('professional', 'disorders')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <Layers className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">DSM-5-TR / ICD-11</div>
              <div className="text-xs text-[#566A77] mt-0.5">
                {isEn ? 'Diagnostic criteria, codes & clinical notes' : 'Tanı ölçütleri, kodlar ve klinik notlar'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigatePortal('medcalc_hub')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <Calculator className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">MedCalc Hub</div>
              <div className="text-xs text-[#566A77] mt-0.5">
                {isEn
                  ? '20 renal, hepatic, endocrine & electrolyte calculators'
                  : '20 renal, hepatik, endokrin & elektrolit hesaplayıcısı'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigatePortal('lab_atlas')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <FlaskConical className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">LabAtlas</div>
              <div className="text-xs text-[#566A77] mt-0.5">
                {isEn
                  ? '50 lab parameters, critical values & TDM rules'
                  : '50 laboratuvar parametresi, kritik değerler & TDM'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigatePortal('medpsych_nexus')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <Stethoscope className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">MedPsych Nexus</div>
              <div className="text-xs text-[#566A77] mt-0.5">
                {isEn
                  ? 'Systemic medicine & psychiatry differential guide'
                  : 'Sistemik tıp & psikiyatri ayırıcı tanı rehberi'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigatePortal('adverse_effects')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <FlaskConical className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">
                {isEn ? 'Psychiatric Side Effects Atlas' : 'Psikiyatrik Yan Etkiler Atlası'}
              </div>
              <div className="text-xs text-[#566A77] mt-0.5">
                {isEn
                  ? 'Psychiatric side effects of non-psychiatric medications'
                  : 'Psikiyatri dışı ilaçların psikiyatrik yan etkileri'}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigatePortal('medications_hub')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <Pill className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">
                {isEn
                  ? 'Clinical Pharmacology & Pharmacovigilance'
                  : 'Klinik Farmakoloji & Farmakovijilans'}
              </div>
              <div className="text-xs text-[#566A77] mt-0.5">
                {isEn
                  ? 'Unified hub for monographs, side effects & prescribing tools'
                  : 'Monograflar, yan etkiler ve reçeteleme için tek merkez'}
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* 3b. CLINICAL PSYCHOPEDIA MODULE (Full Clinical Hub Context) */}
      <PsychopediaDisplay context="clinical_hub" variant="clinical" onNavigatePortal={onNavigatePortal} />

      {/* 4. ALL 8 CLINICAL MODULES QUICK INDEX */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-2.5">
          <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
            {isEn ? 'Clinical Modules Directory' : 'Klinik Bölümler Dizini'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {modules.map((mod) => (
            <button
              key={mod.id}
              type="button"
              onClick={() => onNavigatePortal('professional', mod.id)}
              className="group min-h-[48px] p-4 bg-white hover:bg-[#E9EEF3]/60 border border-[#D5DEE7] hover:border-[#AAB7C4] rounded-xl text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="text-[#1B2A41] shrink-0">{mod.icon}</span>
                <span className="text-sm font-medium text-[#0F1C2E] group-hover:text-[#1B2A41] truncate transition-colors">
                  {mod.title}
                </span>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-[#AAB7C4] group-hover:text-[#1B2A41] shrink-0 transition-colors" />
            </button>
          ))}
        </div>
      </section>

      {/* 5. CLINICAL ADVISORY NOTE */}
      <section className="bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl px-5 sm:px-6 py-3.5 text-xs sm:text-sm text-[#4a2b2a] flex items-center gap-3">
        <span className="font-semibold text-[#8c2d29] shrink-0">
          {isEn ? 'Clinical Advisory:' : 'Klinik Uyarı:'}
        </span>
        <span>
          {isEn
            ? 'Tools and references on this portal support clinical assessment; they do not substitute for direct physician examination and individualized prescribing decisions.'
            : 'Bu sayfadaki araçlar ve bilgiler klinik değerlendirmeye destek amacı taşır; hekim muayenesi ve bireysel tedavi kararının yerini tutmaz.'}
        </span>
      </section>
    </div>
  );
};
