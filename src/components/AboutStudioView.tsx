import React from 'react';
import {
  ArrowRight,
  Globe,
  Stethoscope,
  BookOpen,
  ShieldCheck,
  Brain,
  ExternalLink,
  Mail,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';

interface AboutStudioViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onNavigateHome?: () => void;
}

const TRPSYCH_LOGO_SRC = '/assets/aistudio/16FE1B8A-1D3C-4E8C-94F1-E2B8C0A100A4_84b5423c.png';

const STUDIO_DOMAINS = [
  {
    domain: 'psikiyatri.io',
    url: 'https://psikiyatri.io/',
    role: 'Ana Bilgi & Klinik Karar Destek Platformu',
    desc: 'Hekimler için klinik hesaplayıcılar (QTc, CrCl, CYP450), 41 ölçek, DSM-5-TR/ICD-11 tanılar ve 3D nörobiyoloji laboratuvarının ana yayın adresi.'
  },
  {
    domain: 'trpsikiyatri.com',
    url: 'https://trpsikiyatri.com/',
    role: 'Herkes İçin Psikiyatri & Hasta-Aile Rehberi',
    desc: 'Toplum, hastalar ve aileler için anlaşılır ruh sağlığı kılavuzları, psikoterapiler, ilaç SSS ve Psikiyatri A–Z ansiklopedisi erişim adresi.'
  },
  {
    domain: 'trpsikiyatri.org',
    url: 'https://trpsikiyatri.org/',
    role: 'Bilimsel Kaynaklar & Akademik Arşiv',
    desc: 'Uluslararası psikiyatri kılavuz matrisleri, psikodinamik okumalar ve kanıta dayalı literatür dizinini barındıran proje alan adı.'
  },
  {
    domain: 'trpsikiyatri.online',
    url: 'https://trpsikiyatri.online/',
    role: 'Dijital Psikiyatri & Çevrimiçi Ekosistem',
    desc: 'TRPsych Labs çatısı altındaki etkileşimli öğrenme modülleri, 3D laboratuvarlar ve dijital ruh sağlığı bilgilendirme kapısı.'
  }
];

export const AboutStudioView: React.FC<AboutStudioViewProps> = ({
  onNavigatePortal,
  onNavigateHome
}) => {
  return (
    <div className="w-full space-y-8 pb-10">
      {/* Breadcrumb */}
      <nav aria-label="Sayfa Yolu" className="flex items-center gap-1.5 text-xs text-[#4E616E]">
        <button
          type="button"
          onClick={() => (onNavigateHome ? onNavigateHome() : onNavigatePortal('home'))}
          className="hover:text-[#1B2A41] transition-colors cursor-pointer"
        >
          Ana Sayfa
        </button>
        <span className="text-[#AAB7C4]">›</span>
        <span className="font-medium text-[#0F1C2E]">Hakkında · TRPsych Labs</span>
      </nav>

      {/* PART 1: TRPSYCH LABS STUDIO SHOWCASE (HERO + LOGO) */}
      <section className="rounded-3xl overflow-hidden border border-[#1B2A41] bg-[#0B0D11] text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Logo Panel on matched dark ground */}
          <div className="lg:col-span-5 bg-black p-8 sm:p-10 lg:p-12 flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-white/10">
            <img
              src={TRPSYCH_LOGO_SRC}
              alt="TRPsych Labs resmi logosu"
              className="w-full max-w-[320px] h-auto object-contain select-none"
            />
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px] text-white/70 font-mono">
              <span>psikiyatri.io</span>
              <span>·</span>
              <span>trpsikiyatri.com</span>
              <span>·</span>
              <span>trpsikiyatri.org</span>
              <span>·</span>
              <span>trpsikiyatri.online</span>
            </div>
          </div>

          {/* Studio Manifesto */}
          <div className="lg:col-span-7 p-6 sm:p-9 lg:p-10 space-y-5">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#AAB7C4]">
              <Sparkles className="w-3.5 h-3.5 text-white/80" />
              <span>BİLİMSEL DİJİTAL PSİKİYATRİ STÜDYOSU</span>
            </div>

            <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[34px] text-white leading-tight [text-wrap:balance]">
              TRPsych Labs: Psikiyatri Bilgisi ve Klinik Karar Desteği Tek Çatıda
            </h1>

            <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-[64ch]">
              <strong className="text-white font-semibold">TRPsych Labs</strong>; klinik psikiyatri, psikofarmakoloji, psikodinamik kuram ve halk sağlığı eğitimini modern dijital araçlarla buluşturan bağımsız bilimsel yayın ve yazılım stüdyosudur. Platformumuz; hastalar, aileler ve ruh sağlığı profesyonelleri için güvenilir, sade ve güncel kılavuzlara dayalı başvuru kaynakları üretir.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigatePortal('patient', undefined, 'hastaliklar')}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-[#E9EEF3] text-[#0F1C2E] text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                <span>Herkes İçin Psikiyatri</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePortal('professional', undefined)}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer"
              >
                <span>Hekimler İçin Klinik Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePortal('contact')}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 bg-transparent hover:bg-white/10 text-white/90 border border-white/20 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>İletişim</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PART 1B: 4 UNIFIED DOMAINS UNDER TRPSYCH LABS */}
      <section className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#D5DEE7] pb-4">
          <div className="space-y-1">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              TEK PROJE · 4 RESMİ ALAN ADI
            </span>
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              TRPsych Labs Yayın Ekosistemi
            </h2>
          </div>
          <span className="text-xs text-[#4E616E]">
            Tüm alan adları aynı bilimsel içerik ve güncelleme omurgasını paylaşır
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {STUDIO_DOMAINS.map((item) => (
            <a
              key={item.domain}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-5 rounded-2xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] hover:border-[#1B2A41]/40 transition-colors flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-base font-serif font-semibold text-[#0F1C2E] group-hover:text-[#1B2A41]">
                    <Globe className="w-4 h-4 text-[#1B2A41] shrink-0" />
                    <span>{item.domain}</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-[#566A77] group-hover:text-[#1B2A41] shrink-0" />
                </div>
                <div className="text-xs font-medium text-[#1B2A41]">
                  {item.role}
                </div>
                <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* PART 2: ABOUT DR. MEHMET DOĞUŞ SÖNMEZ (PSYCHIATRIST & PSYCHOTHERAPIST) */}
      <section className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-9 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#D5DEE7] pb-5">
          <div className="space-y-1.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              KURUCU &amp; BİLİMSEL EDİTÖR
            </span>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
              Psikiyatrist &amp; Psikoterapist Dr. Mehmet Doğuş Sönmez
            </h2>
            <p className="text-xs sm:text-sm text-[#4E616E]">
              Ruh Sağlığı ve Hastalıkları Uzmanı · TRPsych Labs Kurucusu
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#1B2A41] shrink-0">
            <Stethoscope className="w-4 h-4" />
            <span>Klinik Psikiyatri &amp; Psikoterapi</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-4 text-sm sm:text-[15px] text-[#2D3E4A] leading-[1.75]">
            <p>
              <strong className="text-[#0F1C2E] font-semibold">Dr. Mehmet Doğuş Sönmez</strong>, psikiyatri ve psikoterapi pratiğinde kanıta dayalı tıbbı, bütüncül psikofarmakolojiyi ve psikodinamik/bilişsel psikoterapi perspektiflerini bir arada ele alan bir psikiyatri uzmanı ve psikoterapisttir.
            </p>
            <p>
              <strong className="text-[#0F1C2E] font-semibold">TRPsych Labs</strong> ve bünyesindeki 4 alan adı (<em>psikiyatri.io, trpsikiyatri.com, trpsikiyatri.org, trpsikiyatri.online</em>); Türkçe konuşan toplumun internette karşılaştığı bilgi kirliliğini ve damgalamayı azaltmak, hasta ve ailelerin tıbbi gerçeklere yalın bir dille ulaşmasını sağlamak ve meslektaşlara günlük pratikte hızlı klinik başvuru araçları sunmak amacıyla Dr. Sönmez’in bilimsel editörlüğünde geliştirilmiştir.
            </p>
            <p>
              İçerik üretiminde tanı ölçütleri ile halk dilindeki belirtilerin net biçimde ayrıştırılması, ilaç tedavilerinde etki-yan etki şeffaflığı (TİTCK/FDA/EMA ayrımı dahil) ve acil durumlarda doğru tıbbi yönlendirme temel ilke olarak benimsenir.
            </p>
          </div>

          <div className="lg:col-span-5 space-y-3">
            <div className="p-4 sm:p-5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1B2A41] flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5" />
                <span>İlgi ve Çalışma Odakları</span>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-[#2D3E4A]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
                  <span>Duygudurum bozuklukları (Depresyon, Bipolar spektrum) ve anksiyete/OKB tedavileri</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
                  <span>Psikoterapi yaklaşımları (Bilişsel Davranışçı Terapi, Psikodinamik Psikoterapi ve destekleyici yöntemler)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
                  <span>Klinik psikofarmakoloji, ilaç etkileşim güvenliği ve akılcı ilaç kullanımı</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
                  <span>Toplum ruh sağlığı okuryazarlığı, aile psikoeğitimi ve dijital klinik karar destek sistemleri</span>
                </li>
              </ul>
            </div>

            <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl space-y-1.5 text-xs text-[#2D3E4A]">
              <div className="font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                <Brain className="w-3.5 h-3.5 text-[#1B2A41]" />
                <span>Referans Standartları</span>
              </div>
              <p className="leading-relaxed">
                DSM-5-TR (APA), ICD-11 (WHO), Maudsley Prescribing Guidelines, Stahl’s Essential Psychopharmacology, CANMAT, NICE ve Türkiye Psikiyatri Derneği (TPD) kılavuzları.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PART 3: EDITORIAL TRANSPARENCY & MEDICAL DISCLAIMER */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8c2d29]">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Tıbbi Sorumluluk &amp; Acil Durum Notu</span>
          </div>
          <p className="text-xs sm:text-sm text-[#4a2b2a] leading-relaxed">
            Bu platformdaki hiçbir yazı, ölçek veya hesaplayıcı yüz yüze hekim muayenesinin, tıbbi tanının veya reçetenin yerini tutmaz. Acil ruhsal kriz veya hayati tehlike durumlarında vakit kaybetmeden <strong>112 Acil Çağrı Merkezi</strong>&apos;ne veya en yakın acil servise başvurunuz.
          </p>
        </div>

        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Editöryal Geri Bildirim &amp; İletişim</span>
            </div>
            <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed">
              Bilimsel kaynak önerileri, içerik düzeltme bildirimleri, teknik geri bildirimler veya TRPsych Labs proje iş birlikleri için iletişim bölümünü kullanabilirsiniz.
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigatePortal('contact')}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-medium rounded-xl transition-colors cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>İletişim Bölümüne Git</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
