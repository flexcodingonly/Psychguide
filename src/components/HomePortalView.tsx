import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  AlertCircle,
  Search
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import heroWarmStudy from '../assets/images/hero_warm_study_1794669477320.jpg';
import { DisorderClinicalGlyph } from './ClinicalVisuals';

interface HomePortalViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClinicalTool?: (toolId: string) => void;
  onSearchWithQuery?: (query: string) => void;
}

const FEATURED_DISORDERS: {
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

const OTHER_DISORDERS: { id: string; title: string; isDraft?: boolean }[] = [
  { id: 'tssb', title: 'TSSB (Travma Sonrası Stres)' },
  { id: 'sosyal-kaygi', title: 'Sosyal Kaygı Bozukluğu' },
  { id: 'uykusuzluk', title: 'Uykusuzluk (İnsomni)' },
  { id: 'bedensellestirme', title: 'Bedenselleştirme & Hastalık Kaygısı' },
  { id: 'sizofreni', title: 'Şizofreni & Psikotik Bozukluklar' },
  { id: 'yeme-bozuklugu', title: 'Yeme Bozuklukları' },
  { id: 'tukenmislik', title: 'Tükenmişlik Sendromu' },
  { id: 'bagimlilik', title: 'Alkol & Madde Bağımlılığı' },
  { id: 'yas', title: 'Uyum & Uzamış Yas Süreci' },
  { id: 'borderline', title: 'Borderline (Sınır) Kişilik Bozukluğu', isDraft: true },
  { id: 'ozgul-fobi', title: 'Özgül Fobiler', isDraft: true },
  { id: 'agorafobi', title: 'Agorafobi', isDraft: true },
  { id: 'dogum-sonrasi', title: 'Doğum Sonrası (Postpartum) Depresyon', isDraft: true },
  { id: 'pmdb', title: 'Adet Öncesi Disforik Bozukluk (PMDB)', isDraft: true },
  { id: 'dissosiyatif', title: 'Dissosiyatif Bozukluklar', isDraft: true },
  { id: 'beden-dismorfik', title: 'Beden Algısı (Dismorfik) Bozukluğu', isDraft: true },
  { id: 'trikotillomani', title: 'Saç & Deri Yolma Bozukluğu', isDraft: true },
  { id: 'demans', title: 'Demans & Bilişsel Bozukluklar', isDraft: true },
  { id: 'otizm', title: 'Otizm Spektrum Bozukluğu', isDraft: true }
];

export const HomePortalView: React.FC<HomePortalViewProps> = ({
  onNavigatePortal,
  onOpenClinicalTool,
  onSearchWithQuery
}) => {
  const [heroQuery, setHeroQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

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
      onNavigatePortal('patient', undefined, 'hastaliklar');
    }
  };

  return (
    <div className="space-y-10 sm:space-y-12 pb-8">
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden rounded-2xl border border-[#D5DEE7] bg-[#E9EEF3]">
        {!heroImgFailed && (
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-y-0 right-0 w-[56%] pointer-events-none select-none"
          >
            <img
              src={heroWarmStudy}
              alt="Doğal gün ışığı alan sakin psikiyatri çalışma alanı"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover object-center opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#E9EEF3] via-[#E9EEF3]/92 via-35% to-transparent" />
          </div>
        )}

        <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-9 sm:py-12 lg:py-14 max-w-2xl space-y-6">
          <h1 className="font-serif font-semibold text-[28px] sm:text-4xl lg:text-[44px] leading-[1.14] tracking-tight text-[#0F1C2E] [text-wrap:balance]">
            Psikiyatriye dair güvenilir, güncel ve anlaşılır bilgiler
          </h1>

          {/* Inline Search Trigger */}
          <form
            onSubmit={handleHeroSearch}
            className="flex items-center bg-white border border-[#D5DEE7] rounded-xl p-1.5 max-w-xl focus-within:border-[#1B2A41] transition-colors"
          >
            <Search className="w-4 h-4 text-[#AAB7C4] ml-3 shrink-0" />
            <input
              type="text"
              value={heroQuery}
              onChange={(e) => setHeroQuery(e.target.value)}
              placeholder="Hastalık, belirti, ilaç veya araç ara (örn. depresyon, kaygı)..."
              aria-label="Platformda ara"
              className="w-full min-h-[40px] px-3 py-1.5 bg-transparent text-sm text-[#0F1C2E] placeholder-[#687887] focus:outline-none"
            />
            <button
              type="submit"
              className="min-h-[40px] px-5 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ara
            </button>
          </form>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, 'hastaliklar')}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Hepimiz İçin Psikiyatri</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigatePortal('professional', undefined)}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] text-sm font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Hekimler için Araçlar</span>
              <ArrowRight className="w-4 h-4 text-[#1B2A41]" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. MAIN PROMINENT SECTION: HASTALIKLAR & BELİRTİLER */}
      <section aria-labelledby="home-disorders-heading" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#D5DEE7] pb-4">
          <div className="space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              HASTALIKLAR &amp; BELİRTİLER
            </span>
            <h2
              id="home-disorders-heading"
              className="font-serif font-semibold text-2xl sm:text-[28px] text-[#0F1C2E] leading-snug"
            >
              Sık Görülen Ruhsal Durumlar
            </h2>
            <p className="text-sm text-[#4E616E]">
              Belirtiler, nedenler, tedavi yolları ve hasta yakınları için anlaşılır başvuru rehberleri.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 self-start sm:self-end">
            <button
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, 'belirtiler')}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#3B4E5C] hover:text-[#0F1C2E] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <span>Belirtiler &amp; Psikiyatri A–Z</span>
              <ChevronRight className="w-4 h-4 text-[#AAB7C4]" />
            </button>
            <button
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, 'hastaliklar')}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#1B2A41] hover:text-[#0F1C2E] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <span>Tüm hastalıkları incele</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 6 Featured Core Conditions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURED_DISORDERS.map((item) => (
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
                <span>Belirtiler ve tedavi rehberi</span>
                <ChevronRight className="w-4 h-4 text-[#AAB7C4] group-hover:text-[#1B2A41] transition-colors" />
              </div>
            </button>
          ))}
        </div>

        {/* Remaining 9 Conditions Quick Directory */}
        <div className="bg-white border border-[#D5DEE7] rounded-2xl px-5 py-4 sm:px-6 sm:py-5 space-y-3">
          <div className="flex items-center justify-between gap-2 text-xs border-b border-[#D5DEE7] pb-2.5">
            <span className="font-medium text-[#0F1C2E] uppercase tracking-wider">
              Diğer Ruh Sağlığı Başlıkları
            </span>
            <span className="text-[#566A77] tabular-nums">19 konu</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-1">
            {OTHER_DISORDERS.map((item) => (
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
                  {item.isDraft && (
                    <span className="text-[11px] text-[#566A77]">Düzenleniyor</span>
                  )}
                  <ChevronRight className="w-3.5 h-3.5 text-[#AAB7C4] group-hover:text-[#1B2A41] shrink-0 transition-colors" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TWO-COLUMN TREATMENT & THERAPY CARDS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Card Left: İlaç Bilgileri */}
        <article className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              İLAÇ BİLGİLERİ
            </span>
            <h3 className="font-serif font-semibold text-2xl sm:text-[26px] text-[#0F1C2E] leading-snug">
              Psikiyatri İlaçları: Sıkça Sorulan Sorular
            </h3>
            <p className="text-sm text-[#3B4E5C] leading-relaxed">
              Antidepresanlar, duygudurum düzenleyiciler, antipsikotikler ve diğer psikiyatri ilaçlarına dair en çok merak edilen sorular ve yanıtları.
            </p>

            <ul className="divide-y divide-[#D5DEE7] pt-2 text-sm text-[#0F1C2E] border-t border-[#D5DEE7]">
              <li className="py-2.5">İlaçların etkisi ne zaman başlar?</li>
              <li className="py-2.5">İlaç kesilirken nelere dikkat edilmeli?</li>
              <li className="pt-2.5">Cinsel yan etkilerle nasıl başa çıkılır?</li>
            </ul>
          </div>

          <div>
            <button
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, 'ilaclar-sss')}
              className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-[#1B2A41] hover:text-[#0F1C2E] hover:underline underline-offset-4 cursor-pointer transition-colors"
            >
              <span>Tüm soruları incele</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>

        {/* Card Right: Psikoterapi Rehberi */}
        <article className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              PSİKOTERAPİ REHBERİ
            </span>
            <h3 className="font-serif font-semibold text-2xl sm:text-[26px] text-[#0F1C2E] leading-snug">
              Psikoterapi Yaklaşımları
            </h3>
            <p className="text-sm text-[#3B4E5C] leading-relaxed">
              Bilimsel kanıtlar ışığında, yaygın olarak kullanılan psikoterapi ekollerinin temel özellikleri, kullanım alanları ve kimler için uygun olabileceği.
            </p>

            <ul className="divide-y divide-[#D5DEE7] pt-2 text-sm text-[#0F1C2E] border-t border-[#D5DEE7]">
              <li className="py-2.5">Bilişsel Davranışçı Terapi (BDT)</li>
              <li className="py-2.5">EMDR (Göz Hareketleriyle Duyarsızlaştırma ve Yeniden İşleme)</li>
              <li className="pt-2.5">Mindfulness Temelli Bilişsel Terapi (MBCT)</li>
            </ul>
          </div>

          <div>
            <button
              type="button"
              onClick={() => onNavigatePortal('patient', undefined, 'terapiler')}
              className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-[#1B2A41] hover:text-[#0F1C2E] hover:underline underline-offset-4 cursor-pointer transition-colors"
            >
              <span>Tüm terapi yaklaşımlarını gör</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </section>

      {/* 4. KLİNİK ARAÇLAR QUICK STRIP */}
      <section>
        <div className="bg-white border border-[#D5DEE7] rounded-2xl px-5 sm:px-6 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="lg:max-w-[230px] shrink-0 lg:border-r lg:border-[#D5DEE7] lg:pr-6 space-y-1">
            <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
              Klinik Araçlar
            </h2>
            <p className="text-xs sm:text-[13px] text-[#4E616E] leading-relaxed">
              Güncel kılavuzlara dayalı pratik hesaplayıcılar ve klinik destek araçları.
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
                  QTc Hesaplayıcı
                </div>
                <div className="text-xs text-[#566A77] mt-0.5">
                  İlaç güvenliği ve risk değerlendirmesi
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
                  CYP Etkileşimleri
                </div>
                <div className="text-xs text-[#566A77] mt-0.5">
                  İlaç-ilaç etkileşimi kontrolü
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
                  Kreatinin Klerensi (CrCl)
                </div>
                <div className="text-xs text-[#566A77] mt-0.5">
                  Böbrek fonksiyonu ve doz ayarı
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
            <span>Tüm Klinik Araçlar</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 5. DISCOVERY & BRIDGE CARDS (Pure typography & hairline dividers, reduced icons) */}
      <section className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D5DEE7] bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => onNavigatePortal('patient', undefined, 'yaklasimlar-ve-bilgiler')}
          className="group text-left p-5 sm:p-6 hover:bg-[#F7F8F6] transition-colors flex items-start justify-between gap-3 cursor-pointer"
        >
          <div className="space-y-1.5">
            <div className="text-[11px] font-medium uppercase tracking-wider text-[#1B2A41]">
              Toplumsal Bilgi
            </div>
            <div className="font-serif text-lg font-semibold text-[#0F1C2E] group-hover:text-[#1B2A41] transition-colors">
              Doğru Bilinen Yanlışlar
            </div>
            <p className="text-xs text-[#4E616E] leading-relaxed">
              Toplumda yaygın 12 yanılgının kılavuz temelli yanıtları ve WHO/TPD/APA özet bilgileri.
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
              Okuma Dizisi
            </div>
            <div className="font-serif text-lg font-semibold text-[#0F1C2E] group-hover:text-[#1B2A41] transition-colors">
              Psikodinamik İçgörüler
            </div>
            <p className="text-xs text-[#4E616E] leading-relaxed">
              Ego savunmaları, aktarım ve içsel ilişkiler üzerine sadeleştirilmiş 20 okuma.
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
              Değerlendirme
            </div>
            <div className="font-serif text-lg font-semibold text-[#0F1C2E] group-hover:text-[#1B2A41] transition-colors">
              Klinik Ölçekler &amp; Skorlama
            </div>
            <p className="text-xs text-[#4E616E] leading-relaxed">
              PHQ-9 depresyon, GAD-7 kaygı, Y-BOCS ve diğer valide değerlendirme ölçekleri.
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-[#AAB7C4] group-hover:text-[#1B2A41] shrink-0 mt-1 transition-colors" />
        </button>
      </section>

      {/* 6. RESTRAINED EMERGENCY STRIP */}
      <section>
        <div
          onClick={() => onNavigatePortal('patient', undefined, 'acil-durumlar')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onNavigatePortal('patient', undefined, 'acil-durumlar');
            }
          }}
          className="bg-[#fdf3f2] hover:bg-[#fae9e7] border border-[#ebcbc7] rounded-2xl px-5 sm:px-7 py-4 flex flex-col md:flex-row md:items-center gap-3 md:gap-6 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2.5 text-[#8c2d29] font-serif font-semibold text-base sm:text-lg shrink-0 md:border-r md:border-[#ebcbc7] md:pr-6">
            <AlertCircle className="w-5 h-5 text-[#8c2d29] shrink-0" />
            <span>Acil yardım gerektiren durumlar</span>
          </div>
          <p className="text-xs sm:text-sm text-[#4a2b2a] leading-relaxed flex-1">
            Kendinize zarar verme düşüncesi, intihar planı veya ciddi bir kriz durumunda, vakit kaybetmeden{' '}
            <strong className="font-semibold text-[#8c2d29]">112 Acil Çağrı Merkezi’ni</strong> arayın veya en yakın sağlık kuruluşuna başvurun.
          </p>
          <span className="text-xs font-medium text-[#8c2d29] inline-flex items-center gap-1 shrink-0">
            <span>Destek Hatları</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </section>

      <p className="text-[11px] text-[#566A77] leading-relaxed px-1">
        Buradaki içerikler ve klinik hesaplayıcılar yalnızca eğitim ve bilgilendirme amaçlıdır; tıbbi tanı, reçeteleme veya acil müdahale yerine geçmez. Klinik kararlar mutlaka güncel kılavuzlar ve yetkili hekim değerlendirmesi ile verilmelidir.
      </p>
    </div>
  );
};
