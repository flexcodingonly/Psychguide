import React, { useMemo, useState } from 'react';
import {
  Baby,
  BookOpen,
  ClipboardCheck,
  ShieldAlert,
  Stethoscope,
  Users,
  ArrowRight,
  ExternalLink,
  AlertTriangle,
  Info,
  Home,
  ChevronRight
} from 'lucide-react';
import { DISORDERS_DATA } from '../data/disordersData';
import { useLanguage } from '../i18n/LanguageContext';
import { getRoutePath } from '../utils/routeCore';
import { NavSection, UserPortalMode } from '../types';

interface ChildPsychiatryViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClinicalDisorder: (disorderId: string) => void;
  onOpenPatientGuide: (conditionKey: string) => void;
  onOpenSpecialAreaChild: () => void;
}

type AudienceMode = 'parents' | 'clinicians';

interface DirectoryItem {
  disorderId: string;
  trLabel: string;
  enLabel: string;
  pediatricSpecific: boolean;
  patientGuideKey?: string;
}

interface DirectoryCategory {
  id: string;
  trTitle: string;
  enTitle: string;
  items: DirectoryItem[];
}

const CLINICAL_TOPIC_DIRECTORY: DirectoryCategory[] = [
  {
    id: 'neurodevelopmental',
    trTitle: 'Nörogelişimsel Bozukluklar',
    enTitle: 'Neurodevelopmental Disorders',
    items: [
      { disorderId: 'childhood_adhd', trLabel: 'Çocuklarda DEHB', enLabel: 'Childhood ADHD', pediatricSpecific: true, patientGuideKey: 'childhood_adhd' },
      { disorderId: 'autism_spectrum', trLabel: 'Otizm Spektrum Bozukluğu', enLabel: 'Autism Spectrum Disorder', pediatricSpecific: true, patientGuideKey: 'autism' },
      { disorderId: 'intellectual_disability', trLabel: 'Entelektüel Gelişimsel Bozukluk', enLabel: 'Intellectual Developmental Disorder', pediatricSpecific: true },
      { disorderId: 'specific_learning', trLabel: 'Özgül Öğrenme Bozukluğu', enLabel: 'Specific Learning Disorder', pediatricSpecific: true },
      { disorderId: 'dcd_coordination', trLabel: 'Gelişimsel Koordinasyon Bozukluğu', enLabel: 'Developmental Coordination Disorder', pediatricSpecific: true },
      { disorderId: 'stereotypic_movement', trLabel: 'Stereotipik Hareket Bozukluğu', enLabel: 'Stereotypic Movement Disorder', pediatricSpecific: true },
      { disorderId: 'tourette_tic', trLabel: 'Tourette ve Tik Bozuklukları', enLabel: 'Tourette and Tic Disorders', pediatricSpecific: true, patientGuideKey: 'tourette_tic' }
    ]
  },
  {
    id: 'behavioural',
    trTitle: 'Davranış Bozuklukları',
    enTitle: 'Behavioural Disorders',
    items: [
      { disorderId: 'odd_oppositional', trLabel: 'Karşıt Olma Karşı Gelme Bozukluğu', enLabel: 'Oppositional Defiant Disorder', pediatricSpecific: true },
      { disorderId: 'conduct_disorder', trLabel: 'Davranım Bozukluğu', enLabel: 'Conduct Disorder', pediatricSpecific: true },
      { disorderId: 'dmdd_dysregulation', trLabel: 'Yıkıcı Duygudurum Düzenleyememe Bozukluğu', enLabel: 'Disruptive Mood Dysregulation Disorder', pediatricSpecific: true }
    ]
  },
  {
    id: 'communication',
    trTitle: 'İletişim ve Dil',
    enTitle: 'Communication Disorders',
    items: [
      { disorderId: 'language_disorder', trLabel: 'Dil Bozukluğu', enLabel: 'Language Disorder', pediatricSpecific: true },
      { disorderId: 'speech_sound', trLabel: 'Konuşma Sesi Bozukluğu', enLabel: 'Speech Sound Disorder', pediatricSpecific: true },
      { disorderId: 'childhood_fluency', trLabel: 'Kekemelik', enLabel: 'Childhood-Onset Fluency Disorder', pediatricSpecific: true },
      { disorderId: 'social_communication', trLabel: 'Sosyal Pragmatik İletişim Bozukluğu', enLabel: 'Social Pragmatic Communication Disorder', pediatricSpecific: true },
      { disorderId: 'selective_mutism', trLabel: 'Selektif Mutizm', enLabel: 'Selective Mutism', pediatricSpecific: true }
    ]
  },
  {
    id: 'mood_anxiety',
    trTitle: 'Duygudurum ve Anksiyete',
    enTitle: 'Mood and Anxiety',
    items: [
      { disorderId: 'mdd', trLabel: 'Çocukluk ve Ergenlik Depresyonu', enLabel: 'Childhood and Adolescent Depression', pediatricSpecific: false },
      { disorderId: 'separation_anxiety', trLabel: 'Ayrılma Anksiyetesi', enLabel: 'Separation Anxiety', pediatricSpecific: true },
      { disorderId: 'social_anxiety', trLabel: 'Sosyal Anksiyete', enLabel: 'Social Anxiety', pediatricSpecific: false, patientGuideKey: 'social_anxiety' },
      { disorderId: 'specific_phobia', trLabel: 'Özgül Fobiler', enLabel: 'Specific Phobias', pediatricSpecific: false, patientGuideKey: 'specific_phobia' },
      { disorderId: 'ocd', trLabel: 'Pediatrik OKB', enLabel: 'Pediatric OCD', pediatricSpecific: false, patientGuideKey: 'ocd' },
      { disorderId: 'bipolar', trLabel: 'Bipolar Bozukluk', enLabel: 'Bipolar Disorder', pediatricSpecific: false, patientGuideKey: 'bipolar' }
    ]
  },
  {
    id: 'trauma_attachment',
    trTitle: 'Travma ve Bağlanma',
    enTitle: 'Trauma and Attachment',
    items: [
      { disorderId: 'rad_attachment', trLabel: 'Tepkisel Bağlanma Bozukluğu', enLabel: 'Reactive Attachment Disorder', pediatricSpecific: true },
      { disorderId: 'dsed_social_engagement', trLabel: 'Sınırsız Toplumsal Katılım Bozukluğu', enLabel: 'Disinhibited Social Engagement Disorder', pediatricSpecific: true },
      { disorderId: 'ptsd', trLabel: 'Travma Sonrası Stres Bozukluğu', enLabel: 'PTSD', pediatricSpecific: false, patientGuideKey: 'ptsd' }
    ]
  },
  {
    id: 'eating_sleep_elimination',
    trTitle: 'Yeme, Uyku ve Boşaltım',
    enTitle: 'Eating, Sleep and Elimination',
    items: [
      { disorderId: 'arfid', trLabel: 'ARFID', enLabel: 'ARFID', pediatricSpecific: true },
      { disorderId: 'pica', trLabel: 'Pika', enLabel: 'Pica', pediatricSpecific: true },
      { disorderId: 'anorexia', trLabel: 'Anoreksiya Nervoza', enLabel: 'Anorexia Nervosa', pediatricSpecific: true, patientGuideKey: 'eating_disorders' },
      { disorderId: 'bulimia', trLabel: 'Bulimiya Nervoza', enLabel: 'Bulimia Nervosa', pediatricSpecific: true, patientGuideKey: 'eating_disorders' },
      { disorderId: 'enuresis', trLabel: 'Enürezis', enLabel: 'Enuresis', pediatricSpecific: true },
      { disorderId: 'encopresis', trLabel: 'Enkoprezis', enLabel: 'Encopresis', pediatricSpecific: true },
      { disorderId: 'insomnia', trLabel: 'Uyku Bozuklukları', enLabel: 'Sleep Disorders', pediatricSpecific: false, patientGuideKey: 'insomnia' }
    ]
  }
];

const AGE_DEVELOPMENT_BANDS = [
  {
    ageTr: '0–3 yaş',
    ageEn: 'Ages 0–3',
    textTr: 'Dil, sosyal iletişim, oyun ve motor gelişimin birlikte değerlendirilmesi önemlidir. Kazanılmış becerilerin kaybı, belirgin iletişim güçlüğü veya gelişimsel gecikmeler profesyonel değerlendirme gerektirir.',
    textEn: 'Language, social communication, play and motor development should be considered together. Loss of acquired skills, significant communication difficulties or developmental delays warrant assessment.'
  },
  {
    ageTr: '3–6 yaş',
    ageEn: 'Ages 3–6',
    textTr: 'Duygu düzenleme, oyun, akran ilişkileri ve günlük rutinler gelişmeye devam eder. Davranışlar değerlendirilirken yaşa uygun beklentiler göz önünde bulundurulmalıdır.',
    textEn: 'Emotion regulation, play, peer relationships and routines continue developing. Behaviour should be interpreted in relation to developmental expectations.'
  },
  {
    ageTr: '6–12 yaş',
    ageEn: 'Ages 6–12',
    textTr: 'Dikkat, öğrenme, okul uyumu, arkadaşlıklar ve özgüven önemli değerlendirme alanlarıdır. Okul güçlükleri tek başına DEHB anlamına gelmez.',
    textEn: 'Attention, learning, school adjustment, friendships and self-esteem are important domains. Academic difficulties alone do not establish ADHD.'
  },
  {
    ageTr: '12–18 yaş',
    ageEn: 'Ages 12–18',
    textTr: 'Kimlik gelişimi, bağımsızlaşma, duygusal değişimler, beden algısı ve akran ilişkileri ön plana çıkar. Süreğen işlev kaybı, depresif belirtiler veya kendine zarar verme değerlendirilmelidir.',
    textEn: 'Identity development, autonomy, emotional changes, body image and peer relationships become increasingly important. Persistent impairment, depressive symptoms or self-harm warrant assessment.'
  }
];

const ASSESSMENT_DOMAINS_TR = [
  'Başvuru yakınması ve gelişimsel öykü.',
  'Gebelik, doğum ve erken gelişim öyküsü.',
  'Dil, motor, bilişsel ve sosyal gelişim.',
  'Aile ve okuldan alınan bilgiler.',
  'Yaşa uyarlanmış ruhsal durum muayenesi.',
  'Uyku, beslenme ve fiziksel sağlık.',
  'Eşlik eden öğrenme ve nörogelişimsel güçlükler.',
  'Akran zorbalığı, ihmal ve istismar açısından değerlendirme.',
  'Kendine zarar verme ve güvenlik değerlendirmesi.',
  'Çocuğun güçlü yönleri ve destek gereksinimleri.'
];

const ASSESSMENT_DOMAINS_EN = [
  'Presenting concerns and developmental history.',
  'Prenatal, birth and early developmental history.',
  'Language, motor, cognitive and social development.',
  'Information from family and educational settings.',
  'Developmentally adapted mental status examination.',
  'Sleep, nutrition and physical health.',
  'Coexisting learning and neurodevelopmental difficulties.',
  'Assessment of bullying, neglect and abuse.',
  'Self-harm and safeguarding assessment.',
  'Individual strengths and support needs.'
];

const PEDIATRIC_SOURCES = [
  { url: 'https://www.nice.org.uk/guidance/ng87', trTitle: 'NICE NG87 — DEHB', enTitle: 'NICE NG87 — ADHD' },
  { url: 'https://www.nice.org.uk/guidance/cg128', trTitle: 'NICE CG128 — Otizm Tanıma ve Tanı', enTitle: 'NICE CG128 — Autism recognition and diagnosis' },
  { url: 'https://www.nice.org.uk/guidance/cg170', trTitle: 'NICE CG170 — Otizm Destek ve Yönetim', enTitle: 'NICE CG170 — Autism support and management' },
  { url: 'https://www.nice.org.uk/guidance/cg158', trTitle: 'NICE CG158 — Davranım Bozuklukları', enTitle: 'NICE CG158 — Conduct disorders' },
  { url: 'https://www.nice.org.uk/guidance/ng134', trTitle: 'NICE NG134 — Çocukluk ve Ergenlik Depresyonu', enTitle: 'NICE NG134 — Childhood and adolescent depression' },
  { url: 'https://www.nice.org.uk/guidance/ng225', trTitle: 'NICE NG225 — Kendine Zarar Verme', enTitle: 'NICE NG225 — Self-harm' }
];

export const ChildPsychiatryView: React.FC<ChildPsychiatryViewProps> = ({
  onNavigatePortal,
  onOpenClinicalDisorder,
  onOpenPatientGuide,
  onOpenSpecialAreaChild
}) => {
  const { lang, isEn } = useLanguage();
  const [audienceMode, setAudienceMode] = useState<AudienceMode>('parents');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const validDisorderIds = useMemo(() => new Set(DISORDERS_DATA.map((d) => d.id)), []);

  const visibleCategories = useMemo(() => {
    const filtered = selectedCategory === 'ALL'
      ? CLINICAL_TOPIC_DIRECTORY
      : CLINICAL_TOPIC_DIRECTORY.filter((c) => c.id === selectedCategory);
    return filtered.map((cat) => ({
      ...cat,
      items: cat.items.filter((item) => validDisorderIds.has(item.disorderId))
    }));
  }, [selectedCategory, validDisorderIds]);

  const totalMappedTopics = useMemo(
    () =>
      CLINICAL_TOPIC_DIRECTORY.reduce(
        (acc, cat) => acc + cat.items.filter((i) => validDisorderIds.has(i.disorderId)).length,
        0
      ),
    [validDisorderIds]
  );

  return (
    <div className="space-y-6 pb-10">
      {/* Compact Breadcrumb */}
      <nav
        aria-label={isEn ? 'Breadcrumb' : 'İçerik Yolu'}
        className="flex items-center gap-1.5 text-xs text-[#4E616E] flex-wrap"
      >
        <button
          type="button"
          onClick={() => onNavigatePortal('home')}
          className="inline-flex items-center gap-1 hover:text-[#1B2A41] transition-colors cursor-pointer"
          aria-label={isEn ? 'Home' : 'Ana Sayfa'}
        >
          <Home className="w-3.5 h-3.5" />
        </button>
        <ChevronRight className="w-3.5 h-3.5 text-[#AAB7C4]" />
        <span className="font-semibold text-[#0F1C2E]">
          {isEn ? 'Child & Adolescent Psychiatry' : 'Çocuk ve Ergen Psikiyatrisi'}
        </span>
      </nav>

      {/* Hero Editorial Card */}
      <section className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-8 lg:p-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
            <Baby className="w-4 h-4 text-[#1B2A41]" />
            <span>{isEn ? 'DEVELOPMENTAL & CLINICAL CENTER' : 'GELİŞİMSEL & KLİNİK BİLGİ MERKEZİ'}</span>
          </div>
          <a
            href={getRoutePath('professional', 'special_areas', 'child-adolescent', lang)}
            onClick={(e) => {
              e.preventDefault();
              onOpenSpecialAreaChild();
            }}
            className="text-xs font-medium text-[#1B2A41] hover:underline inline-flex items-center gap-1"
          >
            <span>{isEn ? 'Clinical Special Areas Reference' : 'Klinik Özel Alanlar Rehberi'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="space-y-3 max-w-[70ch]">
          <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[36px] text-[#0F1C2E] leading-tight [text-wrap:balance]">
            {isEn ? 'Child & Adolescent Psychiatry' : 'Çocuk ve Ergen Psikiyatrisi'}
          </h1>
          <p className="text-[15px] sm:text-base text-[#0F1C2E] leading-relaxed">
            {isEn
              ? 'A scientific educational center covering mental health, behavioural and neurodevelopmental difficulties during childhood and adolescence.'
              : 'Çocukluk ve ergenlik dönemindeki ruhsal, davranışsal ve nörogelişimsel güçlüklerin değerlendirilmesine yönelik bilimsel bir bilgi merkezi.'}
          </p>
          <p className="text-sm text-[#3B4E5C] leading-relaxed">
            {isEn
              ? 'Provides accessible information for parents and developmentally informed clinical resources for healthcare professionals.'
              : 'Ebeveynlere anlaşılır psikoeğitim; hekimlere gelişimsel değerlendirme, klinik tanılar ve kanıta dayalı tedavi kaynakları sunar.'}
          </p>
          <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl text-xs sm:text-sm text-[#0F1C2E] leading-relaxed flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <span>
              {isEn
                ? 'Assessment should consider age, developmental stage, family relationships, educational setting, medical factors and individual strengths.'
                : 'Çocukların ruhsal değerlendirmesi yaş, gelişim düzeyi, aile ilişkileri, okul ortamı, tıbbi durumlar ve bireysel güçlü yönler dikkate alınarak yapılmalıdır.'}
            </span>
          </div>
        </div>

        {/* Two Compact Audience Entry Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <button
            type="button"
            onClick={() => setAudienceMode('parents')}
            className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer space-y-2 ${
              audienceMode === 'parents'
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border-[#D5DEE7]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 font-serif font-semibold text-lg">
                <Users className="w-4 h-4 shrink-0" />
                <span>{isEn ? 'For Parents' : 'Ebeveynler İçin'}</span>
              </div>
              <span
                className={`text-[11px] font-medium px-2.5 py-0.5 rounded-lg ${
                  audienceMode === 'parents'
                    ? 'bg-white/15 text-white'
                    : 'bg-white text-[#3B4E5C] border border-[#D5DEE7]'
                }`}
              >
                {audienceMode === 'parents' ? (isEn ? 'Active' : 'Seçili') : isEn ? 'Select' : 'Seç'}
              </span>
            </div>
            <p className={`text-xs sm:text-sm leading-relaxed ${audienceMode === 'parents' ? 'text-white/90' : 'text-[#3B4E5C]'}`}>
              {isEn
                ? 'Understanding symptoms, developmental differences and pathways to appropriate professional support.'
                : 'Belirtileri anlamak, gelişimsel farklılıkları tanımak ve uygun profesyonel desteğe ulaşmak.'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => setAudienceMode('clinicians')}
            className={`text-left p-5 rounded-2xl border transition-colors cursor-pointer space-y-2 ${
              audienceMode === 'clinicians'
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border-[#D5DEE7]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2 font-serif font-semibold text-lg">
                <Stethoscope className="w-4 h-4 shrink-0" />
                <span>{isEn ? 'For Clinicians' : 'Hekimler İçin'}</span>
              </div>
              <span
                className={`text-[11px] font-medium px-2.5 py-0.5 rounded-lg ${
                  audienceMode === 'clinicians'
                    ? 'bg-white/15 text-white'
                    : 'bg-white text-[#3B4E5C] border border-[#D5DEE7]'
                }`}
              >
                {audienceMode === 'clinicians' ? (isEn ? 'Active' : 'Seçili') : isEn ? 'Select' : 'Seç'}
              </span>
            </div>
            <p className={`text-xs sm:text-sm leading-relaxed ${audienceMode === 'clinicians' ? 'text-white/90' : 'text-[#3B4E5C]'}`}>
              {isEn
                ? 'Developmental psychopathology, clinical assessment, diagnostic references and evidence-based treatment.'
                : 'Gelişimsel psikopatoloji, klinik değerlendirme, tanı rehberleri ve kanıta dayalı tedaviler.'}
            </p>
          </button>
        </div>
      </section>

      {/* Parent Education: Development by Age (Shown first in Parent Mode, always accessible) */}
      {audienceMode === 'parents' && (
        <section className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
              {isEn ? 'PARENT EDUCATION' : 'EBEVEYN PSİKOEĞİTİMİ'}
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              {isEn ? 'Development by Age' : 'Yaşa Göre Gelişim'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AGE_DEVELOPMENT_BANDS.map((band) => (
              <div
                key={band.ageEn}
                className="p-5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl space-y-2"
              >
                <div className="text-sm font-semibold text-[#1B2A41] font-serif">
                  {isEn ? band.ageEn : band.ageTr}
                </div>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                  {isEn ? band.textEn : band.textTr}
                </p>
              </div>
            ))}
          </div>

          {/* Dedicated Pediatric Patient Guides Quick Links */}
          <div className="pt-2 border-t border-[#D5DEE7] space-y-2.5">
            <div className="text-xs font-medium text-[#4E616E]">
              {isEn ? 'Dedicated Family Guides' : 'Aileler İçin İlgili Hasta Rehberleri'}
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'childhood_adhd', tr: 'Çocuklarda DEHB', en: 'ADHD in Children' },
                { key: 'autism', tr: 'Otizm Spektrum Bozukluğu', en: 'Autism Spectrum Disorder' },
                { key: 'tourette_tic', tr: 'Tourette ve Tik Bozuklukları', en: 'Tourette & Tic Disorders' }
              ].map((g) => (
                <a
                  key={g.key}
                  href={getRoutePath('patient', undefined, g.key, lang)}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenPatientGuide(g.key);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#E9EEF3] hover:bg-[#1B2A41] text-[#0F1C2E] hover:text-white border border-[#D5DEE7] text-xs font-medium transition-colors"
                >
                  <span>{isEn ? g.en : g.tr}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Clinician Mode Highlights: Assessment & Treatment Principles First */}
      {audienceMode === 'clinicians' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-[#1B2A41]">
              <ClipboardCheck className="w-5 h-5 shrink-0" />
              <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
                {isEn ? 'Core Domains of Child Psychiatric Assessment' : 'Çocuk Psikiyatrisi Değerlendirmesinde Temel Alanlar'}
              </h2>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
              {(isEn ? ASSESSMENT_DOMAINS_EN : ASSESSMENT_DOMAINS_TR).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#1B2A41] font-semibold shrink-0">{idx + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-7 space-y-4">
            <div className="flex items-center gap-2 text-[#1B2A41]">
              <BookOpen className="w-5 h-5 shrink-0" />
              <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
                {isEn ? 'Clinical Treatment Principles' : 'Klinik Tedavi İlkeleri'}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
              {isEn
                ? 'Treatment should be individualized according to age, developmental level, diagnosis, impairment and family circumstances. Psychoeducation, parent support, educational accommodations and developmentally appropriate psychotherapy are important in many conditions.'
                : 'Tedavi yaşa, gelişim düzeyine, tanıya, işlev kaybına ve ailenin koşullarına göre planlanmalıdır. Psikoeğitim, ebeveyn desteği, okul düzenlemeleri ve yaşa uygun psikoterapiler birçok klinik durumda önemlidir.'}
            </p>
            <div className="p-4 bg-[#fdf8ee] border border-[#e7d8b5] rounded-2xl text-xs sm:text-sm text-[#6d4b0f] leading-relaxed flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#8a6014]" />
              <span>
                {isEn
                  ? 'Medication depends on diagnosis, age, evidence and regulatory requirements. Adult doses must not be directly extrapolated to children.'
                  : 'İlaç kullanımı tanıya, yaşa, kanıt düzeyine ve ruhsat koşullarına bağlıdır. Erişkin dozları doğrudan çocuklara uygulanmamalıdır.'}
              </span>
            </div>
          </section>
        </div>
      )}

      {/* Shared Clinical Topic Directory (6 Categories Mapped to DISORDERS_DATA) */}
      <section className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D5DEE7] pb-4">
          <div className="space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
              {isEn ? `CLINICAL TOPIC DIRECTORY · ${totalMappedTopics} REFERENCES` : `KLİNİK KONU DİZİNİ · ${totalMappedTopics} BAŞLIK`}
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              {isEn ? 'Diagnostic & Developmental Reference Map' : 'Tanısal ve Gelişimsel Klinik Rehber Haritası'}
            </h2>
          </div>

          <p className="text-xs text-[#4E616E] max-w-md">
            {isEn
              ? 'Entries labeled General Clinical Reference link to existing core disorder guides; adult doses or algorithms do not automatically apply to children.'
              : '“Genel Klinik Referans” etiketi taşıyan başlıklar mevcut ana tanı rehberlerine yönlendirir; erişkin doz ve algoritmaları doğrudan çocuklara uygulanmaz.'}
          </p>
        </div>

        {/* Category Filter Strip */}
        <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap scrollbar-none pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]'
            }`}
          >
            {isEn ? 'All Categories (6)' : 'Tüm Kategoriler (6)'}
          </button>
          {CLINICAL_TOPIC_DIRECTORY.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                  : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]'
              }`}
            >
              {isEn ? cat.enTitle : cat.trTitle}
            </button>
          ))}
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleCategories.map((cat) => (
            <div
              key={cat.id}
              className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-5 space-y-3"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#D5DEE7] pb-2.5">
                <h3 className="font-serif font-semibold text-base sm:text-lg text-[#0F1C2E]">
                  {isEn ? cat.enTitle : cat.trTitle}
                </h3>
                <span className="text-[11px] font-mono text-[#566A77]">
                  {cat.items.length}
                </span>
              </div>

              <ul className="space-y-2">
                {cat.items.map((item) => (
                  <li
                    key={`${cat.id}-${item.disorderId}`}
                    className="bg-white border border-[#D5DEE7] rounded-xl p-3 flex flex-col gap-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <a
                        href={getRoutePath('professional', 'disorders', item.disorderId, lang)}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenClinicalDisorder(item.disorderId);
                        }}
                        className="text-xs sm:text-sm font-medium text-[#0F1C2E] hover:text-[#1B2A41] hover:underline leading-snug"
                      >
                        {isEn ? item.enLabel : item.trLabel}
                      </a>
                      {!item.pediatricSpecific && (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-[#E9EEF3] text-[#3B4E5C] border border-[#D5DEE7] whitespace-nowrap shrink-0">
                          {isEn ? 'General Clinical Reference' : 'Genel Klinik Referans'}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[11px]">
                      <a
                        href={getRoutePath('professional', 'disorders', item.disorderId, lang)}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenClinicalDisorder(item.disorderId);
                        }}
                        className="inline-flex items-center gap-1 font-medium text-[#1B2A41] hover:underline"
                      >
                        <span>{isEn ? 'Clinical reference' : 'Klinik tanı rehberi'}</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>

                      {item.patientGuideKey && (
                        <a
                          href={getRoutePath('patient', undefined, item.patientGuideKey, lang)}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenPatientGuide(item.patientGuideKey!);
                          }}
                          className="inline-flex items-center gap-1 font-medium text-[#3B4E5C] hover:text-[#1B2A41] hover:underline"
                        >
                          <span>{isEn ? 'Family guide' : 'Aile rehberi'}</span>
                          <ArrowRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Secondary Shared Modules (Show Age Bands if in Clinicians mode; Assessment/Treatment if in Parents mode) */}
      {audienceMode === 'parents' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-7 space-y-4">
            <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
              {isEn ? 'How Child Psychiatric Assessment Works' : 'Çocuk Psikiyatrisi Değerlendirmesinde Temel Alanlar'}
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
              {(isEn ? ASSESSMENT_DOMAINS_EN : ASSESSMENT_DOMAINS_TR).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#1B2A41] font-semibold shrink-0">{idx + 1}.</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-7 space-y-4">
            <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
              {isEn ? 'Treatment & Support Principles' : 'Tedavi ve Destek İlkeleri'}
            </h2>
            <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
              {isEn
                ? 'Treatment should be individualized according to age, developmental level, diagnosis, impairment and family circumstances. Psychoeducation, parent support, educational accommodations and developmentally appropriate psychotherapy are important in many conditions.'
                : 'Tedavi yaşa, gelişim düzeyine, tanıya, işlev kaybına ve ailenin koşullarına göre planlanmalıdır. Psikoeğitim, ebeveyn desteği, okul düzenlemeleri ve yaşa uygun psikoterapiler birçok klinik durumda önemlidir.'}
            </p>
            <div className="p-4 bg-[#fdf8ee] border border-[#e7d8b5] rounded-2xl text-xs sm:text-sm text-[#6d4b0f] leading-relaxed flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#8a6014]" />
              <span>
                {isEn
                  ? 'Medication depends on diagnosis, age, evidence and regulatory requirements. Adult doses must not be directly extrapolated to children.'
                  : 'İlaç kullanımı tanıya, yaşa, kanıt düzeyine ve ruhsat koşullarına bağlıdır. Erişkin dozları doğrudan çocuklara uygulanmamalıdır.'}
              </span>
            </div>
          </section>
        </div>
      ) : (
        <section className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-8 space-y-5">
          <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
            {isEn ? 'Developmental Expectations by Age' : 'Yaşa Göre Gelişim Çerçevesi'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {AGE_DEVELOPMENT_BANDS.map((band) => (
              <div
                key={band.ageEn}
                className="p-5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl space-y-2"
              >
                <div className="text-sm font-semibold text-[#1B2A41] font-serif">
                  {isEn ? band.ageEn : band.ageTr}
                </div>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                  {isEn ? band.textEn : band.textTr}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Safety, Emergencies & Existing Crisis Resources */}
      <section className="bg-[#fdf3f2] border border-[#ebcbc7] rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-[#8c2d29] shrink-0 mt-0.5" />
          <div className="space-y-2">
            <h2 className="font-serif font-semibold text-xl text-[#8c2d29]">
              {isEn ? 'Safety and Psychiatric Emergencies' : 'Güvenlik ve Acil Durumlar'}
            </h2>
            <p className="text-xs sm:text-sm text-[#5c201d] leading-relaxed max-w-[68ch]">
              {isEn
                ? 'Suicidal thoughts, severe self-harm, acute psychosis, significant changes in consciousness, severe food refusal or immediate safety threats may require emergency assessment.'
                : 'İntihar düşünceleri, ağır kendine zarar verme, akut psikoz, belirgin bilinç değişikliği, ciddi yeme reddi veya yakın güvenlik tehlikesi acil değerlendirme gerektirebilir.'}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={getRoutePath('patient', undefined, isEn ? 'emergency' : 'acil-durumlar', lang)}
            onClick={(e) => {
              e.preventDefault();
              onNavigatePortal('patient', undefined, isEn ? 'emergency' : 'acil-durumlar');
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#8c2d29] hover:bg-[#72221f] text-white text-xs sm:text-sm font-medium transition-colors"
          >
            <span>{isEn ? 'Verified Crisis Helplines & Emergency Guide' : 'Doğrulanmış Acil Destek Hatları & Kriz Rehberi'}</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href={getRoutePath('professional', 'special_areas', 'child-adolescent', lang)}
            onClick={(e) => {
              e.preventDefault();
              onOpenSpecialAreaChild();
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#F7F8F6] text-[#0F1C2E] border border-[#ebcbc7] text-xs sm:text-sm font-medium transition-colors"
          >
            <span>{isEn ? 'Special Areas: Child & Adolescent Clinical Protocols' : 'Özel Alanlar: Çocuk ve Ergen Klinik Protokolleri'}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Pediatric Clinical Sources */}
      <section className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="space-y-1">
          <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
            {isEn ? 'VERIFIED CLINICAL GUIDELINES' : 'DOĞRULANMIŞ KLİNİK KAYNAKLAR'}
          </span>
          <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
            {isEn ? 'Pediatric Psychiatry Reference Guidelines' : 'Çocuk ve Ergen Psikiyatrisi Kaynakları'}
          </h2>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PEDIATRIC_SOURCES.map((src) => (
            <li key={src.url}>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-2 p-3.5 rounded-2xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs sm:text-sm text-[#0F1C2E] transition-colors"
              >
                <span className="font-medium">{isEn ? src.enTitle : src.trTitle}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#566A77] shrink-0" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};
