import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  AlertCircle,
  Search
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import heroWarmStudyWebp from '../assets/images/hero_warm_study_1794669477320.webp';
import heroWarmStudy800 from '../assets/images/hero_warm_study_1794669477320-800w.webp';
import { DisorderClinicalGlyph } from './ClinicalVisuals';
import { useLanguage } from '../i18n/LanguageContext';
import { getUiStrings } from '../i18n/uiStrings';
import { PsychopediaDisplay } from './PsychopediaDisplay';

interface HomePortalViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClinicalTool?: (toolId: string) => void;
  onSearchWithQuery?: (query: string) => void;
}

const FEATURED_DISORDERS_TR: {
  id: string;
  title: string;
  category: string;
  summary: string;
}[] = [
  {
    id: 'depresyon',
    title: 'Depresyon',
    category: 'Duygudurum',
    summary: 'Süreğen çökkünlük, keyif alamama (anhedoni), enerji düşüklüğü ve uyku-iştah değişimleri.'
  },
  {
    id: 'anksiyete',
    title: 'Yaygın Anksiyete (Kaygı)',
    category: 'Kaygı Bozuklukları',
    summary: 'Kontrol edilmesi güç endişe döngüsü, bedensel gerginlik, çarpıntı ve odaklanma güçlüğü.'
  },
  {
    id: 'panik-atak',
    title: 'Panik Atak & Panik Bozukluk',
    category: 'Kaygı Bozuklukları',
    summary: 'Aniden yükselen yoğun korku nöbeti, nefes darlığı, göğüs sıkışması ve beklenti kaygısı.'
  },
  {
    id: 'bipolar',
    title: 'Bipolar Bozukluk',
    category: 'Duygudurum',
    summary: 'Depresif dönemler ile azalmış uyku ihtiyacı, aşırı enerji ve taşkınlık atakları.'
  },
  {
    id: 'okb',
    title: 'Obsesif Kompulsif Bozukluk (OKB)',
    category: 'Takıntı ve Zorlantılar',
    summary: 'İstemsiz yineleyici düşünceler (obsesyon) ve rahatlamak için yapılan tekrarlayıcı davranışlar.'
  },
  {
    id: 'dehb',
    title: 'DEHB (Dikkat Eksikliği)',
    category: 'Nörogelişimsel',
    summary: 'Odaklanmayı sürdürme güçlüğü, unutkanlık, zaman yönetimi sorunları ve dürtüsellik.'
  }
];

const FEATURED_DISORDERS_EN: {
  id: string;
  title: string;
  category: string;
  summary: string;
}[] = [
  {
    id: 'depression',
    title: 'Depression',
    category: 'Mood Disorders',
    summary: 'Persistent low mood, loss of pleasure (anhedonia), depleted energy, and sleep or appetite shifts.'
  },
  {
    id: 'anxiety',
    title: 'Generalized Anxiety (GAD)',
    category: 'Anxiety Disorders',
    summary: 'Hard-to-control worry loops, muscle tension, heart palpitations, and poor concentration.'
  },
  {
    id: 'panic',
    title: 'Panic Attacks & Panic Disorder',
    category: 'Anxiety Disorders',
    summary: 'Sudden waves of intense fear, breathlessness, chest pressure, and anticipatory worry.'
  },
  {
    id: 'bipolar',
    title: 'Bipolar Disorder',
    category: 'Mood Disorders',
    summary: 'Cycles alternating between depressive slowing and elevated manic or hypomanic energy.'
  },
  {
    id: 'ocd',
    title: 'Obsessive-Compulsive Disorder (OCD)',
    category: 'Obsessions & Compulsions',
    summary: 'Intrusive, distressing thoughts (obsessions) paired with repetitive anxiety-relieving rituals.'
  },
  {
    id: 'adhd',
    title: 'Adult ADHD',
    category: 'Neurodevelopmental',
    summary: 'Chronic difficulty sustaining focus, time blindness, disorganization, and restlessness.'
  }
];

const OTHER_DISORDERS_TR: { id: string; title: string }[] = [
  { id: 'tssb', title: 'TSSB (Travma Sonrası Stres)' },
  { id: 'sosyal-kaygi', title: 'Sosyal Kaygı Bozukluğu' },
  { id: 'uykusuzluk', title: 'Uykusuzluk (İnsomni)' },
  { id: 'bedensellestirme', title: 'Bedenselleştirme & Hastalık Kaygısı' },
  { id: 'sizofreni', title: 'Şizofreni & Psikotik Bozukluklar' },
  { id: 'yeme-bozuklugu', title: 'Yeme Bozuklukları' },
  { id: 'tukenmislik', title: 'Tükenmişlik Sendromu' },
  { id: 'bagimlilik', title: 'Alkol & Madde Bağımlılığı' },
  { id: 'yas', title: 'Uyum & Uzamış Yas Süreci' },
  { id: 'borderline', title: 'Borderline (Sınır) Kişilik Bozukluğu' },
  { id: 'ozgul-fobi', title: 'Özgül Fobiler' },
  { id: 'agorafobi', title: 'Agorafobi' },
  { id: 'dogum-sonrasi', title: 'Doğum Sonrası (Postpartum) Depresyon' },
  { id: 'pmdb', title: 'Adet Öncesi Disforik Bozukluk (PMDB)' },
  { id: 'dissosiyatif', title: 'Dissosiyatif Bozukluklar' },
  { id: 'beden-dismorfik', title: 'Beden Algısı (Dismorfik) Bozukluğu' },
  { id: 'trikotillomani', title: 'Trikotillomani (Saç Yolma Bozukluğu)' },
  { id: 'demans', title: 'Demans & Bilişsel Bozukluklar' },
  { id: 'otizm', title: 'Otizm Spektrum Bozukluğu' },
  { id: 'cocuk-dehb', title: 'Çocuklarda DEHB' },
  { id: 'tourette-tik', title: 'Tourette Sendromu & Tikler' },
  { id: 'deri-yolma', title: 'Deri Yolma Bozukluğu' },
  { id: 'tikinircasina-yeme', title: 'Tıkınırcasına Yeme Bozukluğu' },
  { id: 'postpartum-psikoz', title: 'Postpartum Psikoz' }
];

const OTHER_DISORDERS_EN: { id: string; title: string }[] = [
  { id: 'ptsd', title: 'PTSD (Post-Traumatic Stress)' },
  { id: 'social_anxiety', title: 'Social Anxiety Disorder' },
  { id: 'insomnia', title: 'Chronic Insomnia' },
  { id: 'somatization', title: 'Somatization & Health Anxiety' },
  { id: 'schizophrenia', title: 'Schizophrenia & Psychotic Disorders' },
  { id: 'eating_disorders', title: 'Eating Disorders' },
  { id: 'burnout', title: 'Burnout Syndrome' },
  { id: 'addiction', title: 'Alcohol & Substance Use Disorders' },
  { id: 'grief', title: 'Prolonged Grief & Adjustment' },
  { id: 'borderline', title: 'Borderline Personality Disorder' },
  { id: 'specific_phobia', title: 'Specific Phobias' },
  { id: 'agoraphobia', title: 'Agoraphobia' },
  { id: 'postpartum', title: 'Postpartum Depression' },
  { id: 'pmdd', title: 'Premenstrual Dysphoric Disorder (PMDD)' },
  { id: 'dissociative', title: 'Dissociative Disorders' },
  { id: 'bdd', title: 'Body Dysmorphic Disorder (BDD)' },
  { id: 'trichotillomania', title: 'Trichotillomania (Hair-Pulling Disorder)' },
  { id: 'dementia', title: 'Dementia & Neurocognitive Disorders' },
  { id: 'autism', title: 'Autism Spectrum Disorder' },
  { id: 'childhood-adhd', title: 'ADHD in Children' },
  { id: 'tourette-tic', title: 'Tourette & Tic Disorders' },
  { id: 'excoriation', title: 'Excoriation (Skin-Picking) Disorder' },
  { id: 'binge-eating', title: 'Binge Eating Disorder' },
  { id: 'postpartum-psychosis', title: 'Postpartum Psychosis' }
];

export const HomePortalView: React.FC<HomePortalViewProps> = ({
  onNavigatePortal,
  onOpenClinicalTool,
  onSearchWithQuery
}) => {
  const { lang, isEn } = useLanguage();
  const ui = getUiStrings(lang);

  const [heroQuery, setHeroQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const featuredDisorders = isEn ? FEATURED_DISORDERS_EN : FEATURED_DISORDERS_TR;
  const otherDisorders = isEn ? OTHER_DISORDERS_EN : OTHER_DISORDERS_TR;

  const handleQuickTool = (toolId: string) => {
    if (onOpenClinicalTool) {
      onOpenClinicalTool(toolId);
    } else {
      onNavigatePortal('professional', 'tables');
    }
  };

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchWithQuery) {
      onSearchWithQuery(heroQuery.trim());
    } else {
      onNavigatePortal('patient', undefined, isEn ? 'conditions' : 'hastaliklar');
    }
  };

  return (
    <div className="space-y-8 sm:space-y-10 pb-8">
      {/* 1. COMPACT HERO BANNER */}
      <section className="relative overflow-hidden rounded-2xl border border-[#D5DEE7] bg-[#E9EEF3]">
        {!heroImgFailed && (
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
                alt={ui.home.heroAlt}
                width={1376}
                height={768}
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover object-center opacity-85"
              />
            </picture>
            <div className="absolute inset-0 bg-gradient-to-r from-[#E9EEF3] via-[#E9EEF3]/95 via-40% to-transparent" />
          </div>
        )}

        <div className="relative z-10 px-5 sm:px-8 lg:px-10 py-6 sm:py-8 lg:py-9 max-w-xl space-y-4">
          <h1 className="font-serif font-semibold text-[24px] sm:text-3xl lg:text-[36px] leading-[1.15] tracking-tight text-[#0F1C2E] [text-wrap:balance]">
            {ui.home.heroTitle}
          </h1>

          {/* Inline Search Trigger */}
          <form
            onSubmit={handleHeroSearch}
            toolname="search_psychiatry_reference"
            tooldescription={
              isEn
                ? 'Search TRPsikiyatri bilingual mental health conditions, Psychiatry A-Z terms, psychotropic medications, and clinical calculators.'
                : 'TRPsikiyatri ruh sağlığı rehberleri, Psikiyatri A-Z terimleri, ilaç monografları ve klinik araçlar içinde arama yap.'
            }
            className="flex items-center bg-white border border-[#D5DEE7] rounded-xl p-1 max-w-lg focus-within:border-[#1B2A41] transition-colors"
          >
            <Search className="w-4 h-4 text-[#AAB7C4] ml-3 shrink-0" />
            <input
              type="text"
              value={heroQuery}
              onChange={(e) => setHeroQuery(e.target.value)}
              placeholder={ui.home.searchPlaceholder}
              aria-label={isEn ? 'Search platform' : 'Platformda ara'}
              className="w-full min-h-[38px] px-2.5 py-1 bg-transparent text-sm text-[#0F1C2E] placeholder-[#687887] focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-[38px] px-4 py-1.5 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {ui.home.searchBtn}
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
            <button
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, isEn ? 'conditions' : 'hastaliklar')}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs sm:text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{ui.home.ctaEveryone}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigatePortal('professional', undefined)}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] text-xs sm:text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{ui.home.ctaClinical}</span>
              <ArrowRight className="w-4 h-4 text-[#1B2A41]" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. MAIN PROMINENT SECTION: CONDITIONS & SYMPTOMS */}
      <section aria-labelledby="home-disorders-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D5DEE7] pb-4">
          <div className="space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {ui.home.sectionKicker}
            </span>
            <h2
              id="home-disorders-heading"
              className="font-serif font-semibold text-2xl sm:text-[28px] text-[#0F1C2E] leading-snug"
            >
              {ui.home.sectionTitle}
            </h2>
            <p className="text-sm text-[#4E616E]">
              {ui.home.sectionDesc}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 self-start sm:self-end">
            <button
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, isEn ? 'symptoms' : 'belirtiler')}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#3B4E5C] hover:text-[#0F1C2E] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <span>{ui.home.symptomsBtn}</span>
              <ChevronRight className="w-4 h-4 text-[#AAB7C4]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, isEn ? 'conditions' : 'hastaliklar')}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#1B2A41] hover:text-[#0F1C2E] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <span>{ui.home.allDisordersBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 6 Featured Core Conditions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {featuredDisorders.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, item.id)}
              className="group text-left bg-white hover:bg-[#E9EEF3]/45 border border-[#D5DEE7] hover:border-[#AAB7C4] rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors duration-150 cursor-pointer"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#E9EEF3] border border-[#D5DEE7] flex items-center justify-center shrink-0">
                    <DisorderClinicalGlyph id={item.id} category={item.category} size="sm" />
                  </div>
                  <div className="text-[11.5px] font-medium text-[#566A77]">
                    {item.category}
                  </div>
                </div>
                <h3 className="font-serif font-semibold text-xl text-[#0F1C2E] leading-snug group-hover:text-[#1B2A41] transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-[#3B4E5C] leading-relaxed">
                  {item.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#D5DEE7]/80 flex items-center justify-between text-xs font-medium text-[#1B2A41]">
                <span>{ui.home.guideLinkLabel}</span>
                <ChevronRight className="w-4 h-4 text-[#AAB7C4] group-hover:text-[#1B2A41] transition-colors" />
              </div>
            </button>
          ))}
        </div>

        {/* Remaining Conditions Quick Directory */}
        <div className="bg-white border border-[#D5DEE7] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs border-b border-[#D5DEE7] pb-2.5">
            <span className="font-medium text-[#0F1C2E] uppercase tracking-wider">
              {ui.home.otherHeading}
            </span>
            <span className="text-[#566A77] tabular-nums">
              {otherDisorders.length} {isEn ? 'topics' : 'konu'}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1">
            {otherDisorders.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigatePortal('patient', undefined, item.id)}
                className="group min-h-[40px] flex items-center justify-between gap-2 py-1.5 text-left text-sm font-normal text-[#0F1C2E] hover:text-[#1B2A41] border-b border-[#D5DEE7]/60 last:border-b-0 sm:border-b-0 transition-colors cursor-pointer"
              >
                <span className="inline-flex items-center gap-2 min-w-0">
                  <DisorderClinicalGlyph id={item.id} size="xs" />
                  <span className="group-hover:underline underline-offset-4 decoration-[#AAB7C4] truncate">
                    {item.title}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 shrink-0">
                  <ChevronRight className="w-3.5 h-3.5 text-[#AAB7C4] group-hover:text-[#1B2A41] shrink-0 transition-colors" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TWO-COLUMN TREATMENT & THERAPY CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {ui.home.medsKicker}
            </span>
            <h2 className="font-serif font-semibold text-2xl sm:text-[26px] text-[#0F1C2E] leading-snug">
              {ui.home.medsTitle}
            </h2>
            <p className="text-sm text-[#3B4E5C] leading-relaxed">
              {ui.home.medsDesc}
            </p>

            <ul className="divide-y divide-[#D5DEE7] pt-2 text-sm text-[#0F1C2E] border-t border-[#D5DEE7]">
              {ui.home.medsList.map((line) => (
                <li key={line} className="py-2.5 first:pt-2.5 last:pb-0">
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, isEn ? 'medications-faq' : 'ilaclar-sss')}
              className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-[#1B2A41] hover:text-[#0F1C2E] hover:underline underline-offset-4 cursor-pointer transition-colors"
            >
              <span>{ui.home.medsBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigatePortal('medications_hub')}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-xs font-medium text-[#4E616E] hover:text-[#0F1C2E] hover:underline underline-offset-4 cursor-pointer transition-colors"
            >
              <span>{isEn ? 'Clinical Pharmacology Hub' : 'Klinik Farmakoloji Merkezi'}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </article>

        <article className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {ui.home.therapyKicker}
            </span>
            <h2 className="font-serif font-semibold text-2xl sm:text-[26px] text-[#0F1C2E] leading-snug">
              {ui.home.therapyTitle}
            </h2>
            <p className="text-sm text-[#3B4E5C] leading-relaxed">
              {ui.home.therapyDesc}
            </p>

            <ul className="divide-y divide-[#D5DEE7] pt-2 text-sm text-[#0F1C2E] border-t border-[#D5DEE7]">
              {ui.home.therapyList.map((line) => (
                <li key={line} className="py-2.5 first:pt-2.5 last:pb-0">
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <button
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, isEn ? 'therapies' : 'terapiler')}
              className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-[#1B2A41] hover:text-[#0F1C2E] hover:underline underline-offset-4 cursor-pointer transition-colors"
            >
              <span>{ui.home.therapyBtn}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </section>

      {/* 3b. SEXUALITY & PSYCHOLOGY INDEPENDENT PORTAL SHOWCASE */}
      <section aria-labelledby="home-sexual-health-heading">
        <div className="bg-[#292333] text-[#F7F5F2] border border-[#514156] rounded-2xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#B1A0AE]">
              {isEn
                ? 'PSYCHOSEXUAL HEALTH & CLINICAL SEXUAL MEDICINE'
                : 'PSİKOSEKSÜEL SAĞLIK VE CİNSEL TIP'}
            </div>
            <h2
              id="home-sexual-health-heading"
              className="font-serif font-semibold text-2xl sm:text-[26px] text-[#F7F5F2] leading-snug"
            >
              {isEn ? 'Sexuality & Psychology' : 'Cinsellik & Psikoloji'}
            </h2>
            <p className="text-sm text-[#E2D9DF] leading-relaxed">
              {isEn
                ? 'Understand sexual health, sexual difficulties, the possible effects of psychiatric medication, and available therapy approaches.'
                : 'Cinsel sağlık, cinsel işlev sorunları, psikiyatrik ilaçların olası etkileri ve terapi yaklaşımları hakkında bilgi edinin.'}
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs">
              <button
                type="button"
                onClick={() =>
                  onNavigatePortal(
                    'sexual_health',
                    undefined,
                    isEn ? 'module/sexual-dysfunctions' : 'modul/cinsel-islev-bozukluklari'
                  )
                }
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#362E42] hover:bg-[#514156] border border-[#514156] text-[#F7F5F2] transition-colors cursor-pointer"
              >
                {isEn ? 'Sexual Dysfunctions' : 'Cinsel İşlev Bozuklukları'}
              </button>
              <button
                type="button"
                onClick={() =>
                  onNavigatePortal(
                    'sexual_health',
                    undefined,
                    isEn
                      ? 'module/psychopharmacology-and-sexual-health'
                      : 'modul/psikofarmakoloji-ve-cinsel-saglik'
                  )
                }
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#362E42] hover:bg-[#514156] border border-[#514156] text-[#F7F5F2] transition-colors cursor-pointer"
              >
                {isEn ? 'Psychopharmacology & PSSD' : 'Psikofarmakoloji & PSSD'}
              </button>
              <button
                type="button"
                onClick={() =>
                  onNavigatePortal(
                    'sexual_health',
                    undefined,
                    isEn ? 'module/sex-therapy' : 'modul/cinsel-terapi'
                  )
                }
                className="min-h-[38px] px-3 py-1.5 rounded-xl bg-[#362E42] hover:bg-[#514156] border border-[#514156] text-[#F7F5F2] transition-colors cursor-pointer"
              >
                {isEn ? 'Sex Therapy' : 'Cinsel Terapi'}
              </button>
            </div>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigatePortal('sexual_health')}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#F7F5F2] hover:bg-[#E2D9DF] text-[#292333] text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{isEn ? 'Open Sexuality & Psychology' : 'Cinsellik & Psikoloji Portalını Aç'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3d. NEUROPSYCHIATRY SHOWCASE STRIP */}
      <section aria-labelledby="home-neuropsychiatry-heading">
        <div className="bg-[#34465F] border border-[#637895] rounded-2xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#E8EDF4]/85">
              {isEn ? 'TRPSYCH LABS · CLINICAL NEUROPSYCHIATRY' : 'TRPSYCH LABS · KLİNİK NÖROPSİKİYATRİ'}
            </div>
            <h2
              id="home-neuropsychiatry-heading"
              className="font-serif font-semibold text-2xl sm:text-[26px] text-[#F8F9FB] leading-snug"
            >
              {isEn ? 'Neuropsychiatry' : 'Nöropsikiyatri'}
            </h2>
            <p className="text-sm text-[#E8EDF4] leading-relaxed">
              {isEn
                ? 'Clinical sciences at the intersection of neurology and psychiatry: neurodegeneration, stroke syndromes, movement and seizure disorders, autoimmune encephalitis, FND, neuroimaging biomarkers, and CNS drug toxicity.'
                : 'Nöroloji ve psikiyatrinin kesişiminde klinik bilimler: nörodejenerasyon, inme sendromları, hareket ve nöbet bozuklukları, otoimmün ensefalit, FND, nörogörüntüleme biyobelirteçleri ve iyatrojenik SSS toksisitesi.'}
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-xs">
              <button
                type="button"
                onClick={() => onNavigatePortal('neuropsychiatry', undefined, 'cat:A')}
                className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#415673] hover:bg-[#637895] border border-[#8589A6]/50 text-[#F8F9FB] transition-colors cursor-pointer"
              >
                {isEn ? 'A · Neurodegenerative & FTD' : 'A · Nörodejeneratif & FTD'}
              </button>
              <button
                type="button"
                onClick={() => onNavigatePortal('neuropsychiatry', undefined, 'cat:F')}
                className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#415673] hover:bg-[#637895] border border-[#8589A6]/50 text-[#F8F9FB] transition-colors cursor-pointer"
              >
                {isEn ? 'F · Autoimmune & Anti-NMDAR' : 'F · Otoimmün & Anti-NMDAR'}
              </button>
              <button
                type="button"
                onClick={() => onNavigatePortal('neuropsychiatry', undefined, 'cat:K')}
                className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#415673] hover:bg-[#637895] border border-[#8589A6]/50 text-[#F8F9FB] transition-colors cursor-pointer"
              >
                {isEn ? 'K · EEG, MRI, PET & ARIA' : 'K · EEG, MRI, PET & ARIA'}
              </button>
            </div>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigatePortal('neuropsychiatry')}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#F8F9FB] hover:bg-[#E8EDF4] text-[#34465F] text-xs sm:text-sm font-semibold rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>{isEn ? 'Open Neuropsychiatry Hub' : 'Nöropsikiyatri Merkezini Aç'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 3e. PSYCHOPEDIA SIGNATURE MODULE (Full Homepage Context) */}
      <PsychopediaDisplay context="homepage" variant="homepage" onNavigatePortal={onNavigatePortal} />

      {/* 4. CLINICAL TOOLS QUICK STRIP */}
      <section>
        <div className="bg-white border border-[#D5DEE7] rounded-2xl px-5 sm:px-6 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="lg:max-w-[230px] shrink-0 lg:border-r lg:border-[#D5DEE7] lg:pr-6 space-y-1">
            <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
              {ui.home.toolsTitle}
            </h2>
            <p className="text-xs sm:text-[13px] text-[#4E616E] leading-relaxed">
              {ui.home.toolsDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 flex-1">
            <button
              type="button"
              onClick={() => handleQuickTool('qtc')}
              className="group min-h-[44px] text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F7F8F6] border border-transparent hover:border-[#D5DEE7] transition-colors flex items-center justify-between gap-2 cursor-pointer"
            >
              <div>
                <div className="text-sm font-medium text-[#0F1C2E] group-hover:text-[#1B2A41]">
                  {ui.home.qtcTitle}
                </div>
                <div className="text-xs text-[#566A77] mt-0.5">
                  {ui.home.qtcDesc}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#AAB7C4] group-hover:text-[#1B2A41] shrink-0 transition-colors" />
            </button>

            <button
              type="button"
              onClick={() => handleQuickTool('interactions')}
              className="group min-h-[44px] text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F7F8F6] border border-transparent hover:border-[#D5DEE7] transition-colors flex items-center justify-between gap-2 cursor-pointer"
            >
              <div>
                <div className="text-sm font-medium text-[#0F1C2E] group-hover:text-[#1B2A41]">
                  {ui.home.cypTitle}
                </div>
                <div className="text-xs text-[#566A77] mt-0.5">
                  {ui.home.cypDesc}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#AAB7C4] group-hover:text-[#1B2A41] shrink-0 transition-colors" />
            </button>

            <button
              type="button"
              onClick={() => handleQuickTool('crcl')}
              className="group min-h-[44px] text-left px-3.5 py-2.5 rounded-xl hover:bg-[#F7F8F6] border border-transparent hover:border-[#D5DEE7] transition-colors flex items-center justify-between gap-2 cursor-pointer"
            >
              <div>
                <div className="text-sm font-medium text-[#0F1C2E] group-hover:text-[#1B2A41]">
                  {ui.home.crclTitle}
                </div>
                <div className="text-xs text-[#566A77] mt-0.5">
                  {ui.home.crclDesc}
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#AAB7C4] group-hover:text-[#1B2A41] shrink-0 transition-colors" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigatePortal('professional', 'tables')}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#E9EEF3] hover:bg-[#D5DEE7]/60 border border-[#D5DEE7] text-[#1B2A41] text-xs sm:text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{ui.home.toolsAllBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 4b. RESEARCH & SCIENTIFIC INNOVATION STRIP */}
      <section>
        <button
          type="button"
          onClick={() => onNavigatePortal('research')}
          className="w-full text-left bg-[#E9EEF3]/70 hover:bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-colors cursor-pointer"
        >
          <div className="space-y-1">
            <div className="text-[11px] font-mono uppercase tracking-[0.09em] text-[#1B2A41]">
              {isEn ? 'RESEARCH & SCIENTIFIC INNOVATION' : 'ARAŞTIRMALAR & BİLİMSEL YENİLİKLER'}
            </div>
            <div className="font-serif font-semibold text-lg text-[#0F1C2E]">
              {isEn
                ? 'Emerging Trials, FDA/EMA Regulatory Decisions & Landmark RCT Archive'
                : 'Yeni Klinik Çalışmalar, FDA/EMA/TİTCK Ruhsat Kararları ve Dönüm Noktası Arşiv'}
            </div>
            <p className="text-xs text-[#4E616E] leading-relaxed">
              {isEn
                ? 'Critical appraisal of KarXT, zuranolone, ELEKT-D, semaglutide AUD trial, CPIC pharmacogenomics, anti-amyloid antibodies, and STAR*D/CATIE/BALANCE.'
                : 'KarXT, zuranolon, ELEKT-D, semaglutid AKB çalışması, CPIC farmakogenomik, anti-amiloid antikorlar ve STAR*D/CATIE/BALANCE eleştirel sentezi.'}
            </p>
          </div>
          <span className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 bg-white border border-[#D5DEE7] text-[#1B2A41] text-xs font-semibold rounded-xl whitespace-nowrap shrink-0">
            <span>{isEn ? 'Open Research Hub' : 'Araştırma Merkezini Aç'}</span>
            <ArrowRight className="w-4 h-4" />
          </span>
        </button>
      </section>

      {/* 5. DISCOVERY & BRIDGE CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D5DEE7] bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => onNavigatePortal('patient', undefined, isEn ? 'facts-myths' : 'yaklasimlar-ve-bilgiler')}
          className="group text-left p-5 sm:p-6 hover:bg-[#F7F8F6] transition-colors flex items-start justify-between gap-3 cursor-pointer"
        >
          <div className="space-y-1.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#1B2A41]">
              {ui.home.card1Kicker}
            </div>
            <div className="font-serif text-lg font-semibold text-[#0F1C2E] group-hover:text-[#1B2A41] transition-colors">
              {ui.home.card1Title}
            </div>
            <p className="text-xs text-[#4E616E] leading-relaxed">
              {ui.home.card1Desc}
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-[#AAB7C4] group-hover:text-[#1B2A41] shrink-0 mt-1 transition-colors" />
        </button>

        <button
          type="button"
          onClick={() => onNavigatePortal('psychodynamic')}
          className="group text-left p-5 sm:p-6 hover:bg-[#F7F8F6] transition-colors flex items-start justify-between gap-3 cursor-pointer"
        >
          <div className="space-y-1.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#1B2A41]">
              {ui.home.card2Kicker}
            </div>
            <div className="font-serif text-lg font-semibold text-[#0F1C2E] group-hover:text-[#1B2A41] transition-colors">
              {ui.home.card2Title}
            </div>
            <p className="text-xs text-[#4E616E] leading-relaxed">
              {ui.home.card2Desc}
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-[#AAB7C4] group-hover:text-[#1B2A41] shrink-0 mt-1 transition-colors" />
        </button>

        <button
          type="button"
          onClick={() => onNavigatePortal('professional', 'scales')}
          className="group text-left p-5 sm:p-6 hover:bg-[#F7F8F6] transition-colors flex items-start justify-between gap-3 cursor-pointer"
        >
          <div className="space-y-1.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#1B2A41]">
              {ui.home.card3Kicker}
            </div>
            <div className="font-serif text-lg font-semibold text-[#0F1C2E] group-hover:text-[#1B2A41] transition-colors">
              {ui.home.card3Title}
            </div>
            <p className="text-xs text-[#4E616E] leading-relaxed">
              {ui.home.card3Desc}
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-[#AAB7C4] group-hover:text-[#1B2A41] shrink-0 mt-1 transition-colors" />
        </button>
      </section>

      {/* 6. RESTRAINED EMERGENCY STRIP */}
      <section>
        <div
          onClick={() => onNavigatePortal('patient', undefined, isEn ? 'emergency' : 'acil-durumlar')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigatePortal('patient', undefined, isEn ? 'emergency' : 'acil-durumlar');
            }
          }}
          className="bg-[#fdf3f2] hover:bg-[#fae9e7] border border-[#ebcbc7] rounded-2xl px-5 sm:px-7 py-4 flex flex-col md:flex-row md:items-center gap-3 md:gap-6 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2.5 text-[#8c2d29] font-serif font-semibold text-base sm:text-lg shrink-0 md:border-r md:border-[#ebcbc7] md:pr-6">
            <AlertCircle className="w-5 h-5 text-[#8c2d29] shrink-0" />
            <span>{ui.home.emergencyTitle}</span>
          </div>
          <p className="text-xs sm:text-sm text-[#4a2b2a] leading-relaxed flex-1">
            {ui.home.emergencyLinePrefix}{' '}
            {isEn ? (
              <>
                <a
                  href="tel:112"
                  onClick={(e) => e.stopPropagation()}
                  className="font-semibold text-[#8c2d29] underline underline-offset-2 hover:text-[#661b18]"
                >
                  112 (EU/Turkey)
                </a>
                {', '}
                <a
                  href="tel:999"
                  onClick={(e) => e.stopPropagation()}
                  className="font-semibold text-[#8c2d29] underline underline-offset-2 hover:text-[#661b18]"
                >
                  999 (UK)
                </a>
                {', or '}
                <a
                  href="tel:911"
                  onClick={(e) => e.stopPropagation()}
                  className="font-semibold text-[#8c2d29] underline underline-offset-2 hover:text-[#661b18]"
                >
                  911 (US/Canada)
                </a>
                {' (US/Canada crisis line: 988) '}
              </>
            ) : (
              <>
                <a
                  href="tel:112"
                  onClick={(e) => e.stopPropagation()}
                  className="font-semibold text-[#8c2d29] underline underline-offset-2 hover:text-[#661b18]"
                >
                  {ui.home.emergencyLineStrong}
                </a>{' '}
              </>
            )}
            {ui.home.emergencyLineSuffix}
          </p>
          <span className="min-h-[44px] text-xs font-medium text-[#8c2d29] inline-flex items-center gap-1 shrink-0">
            <span>{ui.home.emergencyBtn}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </section>

      <p className="text-[11px] text-[#566A77] leading-relaxed px-1">
        {ui.home.disclaimer}
      </p>
    </div>
  );
};
