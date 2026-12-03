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
  Compass
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import heroClinicalBooks from '../assets/images/hero_clinical_books_1794669479336.jpg';

interface ClinicalHubViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClinicalTool?: (toolId: string) => void;
}

export const ClinicalHubView: React.FC<ClinicalHubViewProps> = ({
  onNavigatePortal,
  onOpenClinicalTool
}) => {
  const openTool = (toolId: string) => {
    if (onOpenClinicalTool) {
      onOpenClinicalTool(toolId);
    } else {
      onNavigatePortal('professional', 'tables');
    }
  };

  const modules: { id: NavSection; title: string; icon: React.ReactNode }[] = [
    { id: 'tables', title: '1. Klinik Araçlar & Hesaplayıcılar', icon: <Calculator className="w-4 h-4" /> },
    { id: 'assessment', title: '2. Değerlendirme & MSE', icon: <ClipboardCheck className="w-4 h-4" /> },
    { id: 'scales', title: '3. Klinik Ölçekler', icon: <Activity className="w-4 h-4" /> },
    { id: 'disorders', title: '4. Tanılar (DSM-5-TR / ICD-11)', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'treatments', title: '5. Tedaviler & İlaçlar', icon: <Pill className="w-4 h-4" /> },
    { id: 'emergency', title: '6. Acil Psikiyatri', icon: <Flame className="w-4 h-4" /> },
    { id: 'special_areas', title: '7. Özel Alanlar & CLP', icon: <Layers className="w-4 h-4" /> },
    { id: 'references', title: '8. Uluslararası Kılavuzlar', icon: <Compass className="w-4 h-4" /> }
  ];

  return (
    <div className="space-y-10 sm:space-y-12 pb-8">
      {/* 1. CLINICAL HERO */}
      <section className="relative overflow-hidden rounded-2xl border border-[#D5DEE7] bg-[#E9EEF3]">
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-y-0 right-0 w-[56%] pointer-events-none select-none"
        >
          <img
            src={heroClinicalBooks}
            alt="Psikiyatri ve psikofarmakoloji başvuru kitapları"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#E9EEF3] via-[#E9EEF3]/95 via-42% to-transparent" />
        </div>

        <div className="relative z-10 px-6 sm:px-10 lg:px-14 py-10 sm:py-14 max-w-2xl space-y-5">
          <div className="flex items-center gap-2.5">
            <span className="w-5 h-px bg-[#1B2A41]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#1B2A41]">
              PROFESYONELLER İÇİN
            </span>
          </div>

          <h1 className="font-serif font-semibold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] text-[#0F1C2E]">
            Psikiyatri pratiğiniz için güncel, güvenilir ve uygulanabilir klinik destek
          </h1>

          <p className="text-sm sm:text-base text-[#3B4E5C] leading-relaxed max-w-xl">
            Klinik karar süreçlerinizi destekleyen hesaplayıcılar, tedavi rehberleri, ilaç güvenliği araçları ve temel kaynaklar tek bir çatı altında.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigatePortal('professional', 'tables')}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-sm font-medium rounded-xl transition-colors cursor-pointer"
            >
              <span>Klinik Araçlara Git</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigatePortal('professional', 'references')}
              className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] text-sm font-medium rounded-xl transition-colors cursor-pointer"
            >
              <span>Rehberleri İncele</span>
              <ArrowRight className="w-4 h-4 text-[#1B2A41]" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. THREE PILLAR CARDS (Editorial numbering, clean white/cool surface, zero icon boxes) */}
      <section className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D5DEE7] bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden">
        {/* Pillar 1: Klinik Hesaplayıcılar */}
        <article className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-2.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              01 · Hesaplama
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-[22px] text-[#0F1C2E]">
              Klinik Hesaplayıcılar
            </h2>
            <p className="text-sm text-[#3B4E5C] leading-relaxed">
              Güncel kılavuzlara dayalı, psikiyatri pratiğinde sık kullanılan klinik hesaplamalar. Doz ayarı, risk değerlendirmesi ve izlem süreçlerinde pratik destek.
            </p>
          </div>
          <div className="pt-2 border-t border-[#D5DEE7]/80">
            <button
              type="button"
              onClick={() => onNavigatePortal('professional', 'tables')}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#1B2A41] hover:text-[#0F1C2E] hover:underline underline-offset-4 cursor-pointer transition-colors"
            >
              <span>Hesaplayıcıları İncele</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>

        {/* Pillar 2: Tedavi Rehberleri */}
        <article className="bg-[#E9EEF3]/50 p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-2.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              02 · Kılavuzlar
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-[22px] text-[#0F1C2E]">
              Tedavi Rehberleri
            </h2>
            <p className="text-sm text-[#3B4E5C] leading-relaxed">
              Sık görülen ruhsal bozukluklarda kanıta dayalı güncel tedavi yaklaşımları, ilaç seçimleri, psikoterapiler ve izlem önerileri.
            </p>
          </div>
          <div className="pt-2 border-t border-[#D5DEE7]">
            <button
              type="button"
              onClick={() => onNavigatePortal('professional', 'treatments')}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#1B2A41] hover:text-[#0F1C2E] hover:underline underline-offset-4 cursor-pointer transition-colors"
            >
              <span>Tedavi Rehberlerine Git</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>

        {/* Pillar 3: İlaç Güvenliği */}
        <article className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-2.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              03 · Güvenlilik
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-[22px] text-[#0F1C2E]">
              İlaç Güvenliği
            </h2>
            <p className="text-sm text-[#3B4E5C] leading-relaxed">
              Psikotrop ilaçlarda etkileşimler, kardiyak QTc riskleri, böbrek/karaciğer işlevine göre doz ayarları ve güvenlik protokolleri.
            </p>
          </div>
          <div className="pt-2 border-t border-[#D5DEE7]/80">
            <button
              type="button"
              onClick={() => openTool('interactions')}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-medium text-[#1B2A41] hover:text-[#0F1C2E] hover:underline underline-offset-4 cursor-pointer transition-colors"
            >
              <span>İlaç Güvenliği Araçlarını Aç</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </section>

      {/* 3. FEATURED CLINICAL TOOLS STRIP */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4 border-b border-[#D5DEE7] pb-3">
          <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
            ÖNE ÇIKAN KLİNİK ARAÇLAR
          </span>
          <button
            type="button"
            onClick={() => onNavigatePortal('professional', 'tables')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#1B2A41] hover:underline underline-offset-4 cursor-pointer"
          >
            <span>Tüm Araçları Gör</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-[#D5DEE7] bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden">
          <button
            type="button"
            onClick={() => openTool('qtc')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <HeartPulse className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">QTc Hesaplayıcı</div>
              <div className="text-xs text-[#566A77] mt-0.5">İlaç güvenliği ve risk değerlendirmesi</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => openTool('interactions')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <Dna className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">CYP Etkileşimleri</div>
              <div className="text-xs text-[#566A77] mt-0.5">İlaç-ilaç etkileşimleri kontrolü</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => openTool('crcl')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <Droplets className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">CrCl (Kreatinin Klerensi)</div>
              <div className="text-xs text-[#566A77] mt-0.5">Böbrek fonksiyonu ve doz ayarı</div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigatePortal('patient', undefined, 'terapiler')}
            className="p-4 sm:p-5 text-left hover:bg-[#F7F8F6] transition-colors flex items-start gap-3 cursor-pointer"
          >
            <Brain className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-medium text-[#0F1C2E]">Psikoterapi</div>
              <div className="text-xs text-[#566A77] mt-0.5">Etkili psikoterapi yaklaşımları ve alanları</div>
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
              <div className="text-xs text-[#566A77] mt-0.5">Tanı ölçütleri, kodlar ve klinik notlar</div>
            </div>
          </button>
        </div>
      </section>

      {/* 4. ALL 8 CLINICAL MODULES QUICK INDEX */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-2.5">
          <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
            Klinik Bölümler Dizini
          </h2>
          <span className="text-xs text-[#566A77] tabular-nums">8 Ana Modül</span>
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
        <span className="font-semibold text-[#8c2d29] shrink-0">Klinik Uyarı:</span>
        <span>
          Bu sayfadaki araçlar ve bilgiler klinik değerlendirmeye destek amacı taşır; hekim muayenesi ve bireysel tedavi kararının yerini tutmaz.
        </span>
      </section>
    </div>
  );
};
