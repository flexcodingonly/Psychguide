import React, { useState } from 'react';
import {
  Search,
  ChevronRight,
  ClipboardCheck,
  Pill,
  BookOpen,
  Layers
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import heroWarmStudyWebp from '../assets/images/hero_warm_study_1794669477320.webp';
import heroWarmStudy800 from '../assets/images/hero_warm_study_1794669477320-800w.webp';
import cardOpenBookWebp from '../assets/images/card_open_book_1794669478620.webp';
import cardOpenBook600 from '../assets/images/card_open_book_1794669478620-600w.webp';
import { VerifiedFreshnessTag } from './VerifiedFreshnessTag';

interface ResourcesPortalViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onSearchWithQuery: (query: string) => void;
}

export const ResourcesPortalView: React.FC<ResourcesPortalViewProps> = ({
  onNavigatePortal,
  onSearchWithQuery
}) => {
  const { isEn } = useLanguage();
  const [searchInput, setSearchInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchWithQuery(searchInput.trim());
  };

  return (
    <div className="space-y-10 sm:space-y-12 pb-8">
      {/* 1. HERO WITH INTEGRATED SEARCH */}
      <section className="relative overflow-hidden rounded-2xl border border-[#D5DEE7] bg-[#E9EEF3]">
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 right-0 w-[56%] pointer-events-none select-none"
        >
          <picture className="block w-full h-full">
            <source
              type="image/webp"
              srcSet={`${heroWarmStudy800} 800w, ${heroWarmStudyWebp} 1376w`}
              sizes="(min-width: 1280px) 720px, 56vw"
            />
            <img
              src={heroWarmStudyWebp}
              alt={isEn ? 'Clinical resources study backdrop' : 'Klinik kaynaklar kitaplık arka planı'}
              width={1376}
              height={768}
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center opacity-90"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-r from-[#E9EEF3] via-[#E9EEF3]/90 via-35% to-transparent" />
        </div>

        <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-10 sm:py-12 max-w-2xl space-y-5">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
                {isEn ? 'PROFESSIONAL RESOURCE CENTER' : 'PROFESYONEL KAYNAK MERKEZİ'}
              </span>
              <VerifiedFreshnessTag portal="resources" />
            </div>
            <h1 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-[#0F1C2E]">
              {isEn ? 'Clinical Resources' : 'Klinik Kaynaklar'}
            </h1>
            <p className="text-sm sm:text-base text-[#3B4E5C] leading-relaxed">
              {isEn
                ? 'Curated, current, and practical clinical tools supporting psychiatric evaluation and evidence-based care.'
                : 'Güncel, güvenilir ve pratik kaynaklarla psikiyatri pratiğinizi destekleyen seçilmiş içerikler.'}
            </p>
          </div>

          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center bg-white border border-[#D5DEE7] rounded-xl p-1.5 max-w-lg focus-within:border-[#1B2A41] transition-colors"
          >
            <Search className="w-4 h-4 text-[#AAB7C4] ml-3 shrink-0" />
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder={
                isEn
                  ? 'Search resources (e.g. CBT, sertraline, depression guideline)...'
                  : 'Kaynaklarda ara (örn. BDT, sertralin, depresyon kılavuzu)...'
              }
              className="flex-1 min-h-[40px] bg-transparent px-3 py-1.5 text-sm text-[#0F1C2E] placeholder-[#687887] focus:outline-none min-w-0"
            />
            <button
              type="submit"
              className="min-h-[40px] px-5 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer shrink-0"
            >
              {isEn ? 'Search' : 'Ara'}
            </button>
          </form>
        </div>
      </section>

      {/* 2. QUICK ACCESS STRIP */}
      <section>
        <div className="bg-white border border-[#D5DEE7] rounded-2xl px-5 sm:px-7 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="lg:max-w-[210px] shrink-0 lg:border-r lg:border-[#D5DEE7] lg:pr-6 space-y-1">
            <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
              {isEn ? 'Quick Access' : 'Hızlı Erişim'}
            </h2>
            <p className="text-xs text-[#4E616E] leading-relaxed">
              {isEn
                ? 'Jump directly to the most frequently consulted point-of-care references.'
                : 'Klinik pratikte en çok ihtiyaç duyulan kaynaklara hızlıca ulaşın.'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 flex-1">
            <button
              type="button"
              onClick={() => onNavigatePortal('professional', 'scales')}
              className="min-h-[44px] px-3 py-2.5 rounded-xl hover:bg-[#E9EEF3] text-left flex items-center gap-2.5 transition-colors cursor-pointer"
            >
              <ClipboardCheck className="w-4 h-4 text-[#1B2A41] shrink-0" />
              <span className="text-sm font-medium text-[#0F1C2E]">
                {isEn ? 'Diagnostic Scales' : 'Tanı Ölçekleri'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigatePortal('professional', 'treatments')}
              className="min-h-[44px] px-3 py-2.5 rounded-xl hover:bg-[#E9EEF3] text-left flex items-center gap-2.5 transition-colors cursor-pointer"
            >
              <Pill className="w-4 h-4 text-[#1B2A41] shrink-0" />
              <span className="text-sm font-medium text-[#0F1C2E]">
                {isEn ? 'Medication Guides' : 'İlaç Bilgileri'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigatePortal('professional', 'references')}
              className="min-h-[44px] px-3 py-2.5 rounded-xl hover:bg-[#E9EEF3] text-left flex items-center gap-2.5 transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[#1B2A41] shrink-0" />
              <span className="text-sm font-medium text-[#0F1C2E]">
                {isEn ? 'Clinical Guidelines' : 'Klinik Kılavuzlar'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, isEn ? 'therapies' : 'terapiler')}
              className="min-h-[44px] px-3 py-2.5 rounded-xl hover:bg-[#E9EEF3] text-left flex items-center gap-2.5 transition-colors cursor-pointer"
            >
              <Layers className="w-4 h-4 text-[#1B2A41] shrink-0" />
              <span className="text-sm font-medium text-[#0F1C2E]">
                {isEn ? 'Therapy Modalities' : 'Terapötik Yaklaşımlar'}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. TWO-COLUMN DIRECTORY CARDS */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: DIAGNOSIS & ASSESSMENT */}
          <div className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
                {isEn ? 'DIAGNOSIS & ASSESSMENT' : 'TANI VE DEĞERLENDİRME'}
              </span>
              <h3 className="font-serif font-semibold text-2xl text-[#0F1C2E]">
                {isEn ? 'Diagnosis & Assessment' : 'Tanı ve Değerlendirme'}
              </h3>
              <p className="text-sm text-[#3B4E5C] leading-relaxed">
                {isEn
                  ? 'Validated tools supporting diagnostic framing, symptom severity scoring, and longitudinal monitoring.'
                  : 'Tanı koyma, belirti şiddetini ölçme ve klinik izlemi destekleyen geçerli araçlar.'}
              </p>
            </div>

            <div className="divide-y divide-[#D5DEE7] border-t border-[#D5DEE7]">
              <button
                type="button"
                onClick={() => onNavigatePortal('professional', 'scales')}
                className="w-full min-h-[44px] py-3.5 text-left flex items-center justify-between gap-3 text-sm font-medium text-[#0F1C2E] hover:text-[#1B2A41] transition-colors cursor-pointer"
              >
                <span>
                  {isEn
                    ? 'Diagnostic Scales & Clinical Assessment Instruments'
                    : 'Tanı Ölçekleri ve Klinik Değerlendirme Araçları'}
                </span>
                <ChevronRight className="w-4 h-4 text-[#AAB7C4] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onNavigatePortal('professional', 'assessment')}
                className="w-full min-h-[44px] py-3.5 text-left flex items-center justify-between gap-3 text-sm font-medium text-[#0F1C2E] hover:text-[#1B2A41] transition-colors cursor-pointer"
              >
                <span>
                  {isEn
                    ? 'Cognitive & Neuropsychiatric Screening (MSE & Workup)'
                    : 'Bilişsel ve Nöropsikolojik Testler (MSE & Tarama)'}
                </span>
                <ChevronRight className="w-4 h-4 text-[#AAB7C4] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onNavigatePortal('professional', 'emergency')}
                className="w-full min-h-[44px] py-3.5 text-left flex items-center justify-between gap-3 text-sm font-medium text-[#0F1C2E] hover:text-[#1B2A41] transition-colors cursor-pointer"
              >
                <span>
                  {isEn
                    ? 'Risk Assessment & Emergency Crisis Protocols'
                    : 'Risk Değerlendirme ve Acil Kriz Araçları'}
                </span>
                <ChevronRight className="w-4 h-4 text-[#AAB7C4] shrink-0" />
              </button>
            </div>
          </div>

          {/* Right: MEDICATIONS & SAFETY */}
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 space-y-5">
            <div className="space-y-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
                {isEn ? 'MEDICATIONS & SAFETY' : 'İLAÇLAR VE GÜVENLİLİK'}
              </span>
              <h3 className="font-serif font-semibold text-2xl text-[#0F1C2E]">
                {isEn ? 'Medications & Safety' : 'İlaçlar ve Güvenlilik'}
              </h3>
              <p className="text-sm text-[#3B4E5C] leading-relaxed">
                {isEn
                  ? 'Current, reliable, and actionable pharmacology references for psychotropic medications.'
                  : 'Psikotrop ilaçlara ilişkin güncel, güvenilir ve pratik klinik bilgiler.'}
              </p>
            </div>

            <div className="divide-y divide-[#D5DEE7] border-t border-[#D5DEE7]">
              <button
                type="button"
                onClick={() => onNavigatePortal('professional', 'treatments')}
                className="w-full min-h-[44px] py-3.5 text-left flex items-center justify-between gap-3 text-sm font-medium text-[#0F1C2E] hover:text-[#1B2A41] transition-colors cursor-pointer"
              >
                <span>
                  {isEn
                    ? 'Psychotropic Medication Reference & Monographs'
                    : 'Psikiyatri İlaçları Bilgi Rehberi & Monograflar'}
                </span>
                <ChevronRight className="w-4 h-4 text-[#AAB7C4] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onNavigatePortal('professional', 'tables')}
                className="w-full min-h-[44px] py-3.5 text-left flex items-center justify-between gap-3 text-sm font-medium text-[#0F1C2E] hover:text-[#1B2A41] transition-colors cursor-pointer"
              >
                <span>
                  {isEn
                    ? 'Drug Interactions, CYP450 & Contraindications'
                    : 'İlaç Etkileşimleri, CYP450 ve Kontrendikasyonlar'}
                </span>
                <ChevronRight className="w-4 h-4 text-[#AAB7C4] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => onNavigatePortal('professional', 'special_areas')}
                className="w-full min-h-[44px] py-3.5 text-left flex items-center justify-between gap-3 text-sm font-medium text-[#0F1C2E] hover:text-[#1B2A41] transition-colors cursor-pointer"
              >
                <div>
                  <div>{isEn ? 'Prescribing in Special Populations' : 'Özel Durumlarda İlaç Kullanımı'}</div>
                  <div className="text-xs font-normal text-[#566A77] mt-0.5">
                    {isEn
                      ? '(pregnancy, lactation, older adults, renal/hepatic comorbidity)'
                      : '(gebelik, emzirme, ileri yaş, böbrek/karaciğer komorbidite)'}
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#AAB7C4] shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BOTTOM GUIDELINES BANNER */}
      <section>
        <div className="relative overflow-hidden bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center gap-6">
          <div className="lg:w-[240px] shrink-0 space-y-2 lg:border-r lg:border-[#D5DEE7] lg:pr-6">
            <h3 className="font-serif font-semibold text-2xl text-[#0F1C2E]">
              {isEn ? 'Guidelines' : 'Kılavuzlar'}
            </h3>
            <p className="text-xs sm:text-sm text-[#4E616E] leading-relaxed">
              {isEn
                ? 'Current evidence-based clinical practice guidelines informing diagnosis, treatment, and follow-up.'
                : 'Tanı, tedavi ve izlem süreçlerinde klinisyenlere yol gösteren güncel kılavuzlar.'}
            </p>
          </div>

          <div className="flex-1 lg:max-w-lg divide-y divide-[#D5DEE7]">
            <button
              type="button"
              onClick={() => onNavigatePortal('professional', 'references')}
              className="w-full min-h-[44px] py-3 text-left flex items-center justify-between gap-3 text-sm font-medium text-[#0F1C2E] hover:text-[#1B2A41] transition-colors cursor-pointer"
            >
              <span>
                {isEn
                  ? 'National Psychiatric Practice Guidelines (TPD)'
                  : 'Ulusal Psikiyatri Uygulama Kılavuzları (TPD)'}
              </span>
              <ChevronRight className="w-4 h-4 text-[#AAB7C4] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigatePortal('professional', 'references')}
              className="w-full min-h-[44px] py-3 text-left flex items-center justify-between gap-3 text-sm font-medium text-[#0F1C2E] hover:text-[#1B2A41] transition-colors cursor-pointer"
            >
              <span>
                {isEn ? 'International Clinical Guidelines ' : 'Uluslararası Klinik Kılavuzlar '}
                <span className="font-normal text-[#566A77]">(APA, NICE, CANMAT, Maudsley)</span>
              </span>
              <ChevronRight className="w-4 h-4 text-[#AAB7C4] shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigatePortal('professional', 'disorders')}
              className="w-full min-h-[44px] py-3 text-left flex items-center justify-between gap-3 text-sm font-medium text-[#0F1C2E] hover:text-[#1B2A41] transition-colors cursor-pointer"
            >
              <span>
                {isEn
                  ? 'Diagnostic Criteria & Core Clinical Takeaways'
                  : 'Tanı Kriterleri ve Klinik Ana Mesajlar'}
              </span>
              <ChevronRight className="w-4 h-4 text-[#AAB7C4] shrink-0" />
            </button>
          </div>

          <div
            aria-hidden="true"
            className="hidden xl:block absolute right-0 inset-y-0 w-72 pointer-events-none select-none"
          >
            <picture className="block w-full h-full">
              <source
                type="image/webp"
                srcSet={`${cardOpenBook600} 600w, ${cardOpenBookWebp} 1200w`}
                sizes="288px"
              />
              <img
                src={cardOpenBookWebp}
                alt={isEn ? 'Clinical reference textbook' : 'Klinik referans kitabı'}
                width={1200}
                height={896}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-90"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/60 to-transparent" />
          </div>
        </div>
      </section>
    </div>
  );
};
