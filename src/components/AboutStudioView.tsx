import React from 'react';
import {
  ArrowRight,
  Globe,
  Stethoscope,
  ShieldCheck,
  ExternalLink,
  Mail,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getRoutePath } from '../utils/routeCore';
import { OrbitalGeometryOrnament } from './MedicalThemeDecorations';
import { VerifiedFreshnessTag } from './VerifiedFreshnessTag';

interface AboutStudioViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onNavigateHome?: () => void;
}

const TRPSYCH_LOGO_SRC = '/assets/aistudio/16FE1B8A-1D3C-4E8C-94F1-E2B8C0A100A4_84b5423c.png';

const UNIFIED_DOMAINS = [
  'trpsikiyatri.com',
  'psikiyatri.io',
  'trpsikiyatri.org',
  'trpsikiyatri.online'
] as const;

export const AboutStudioView: React.FC<AboutStudioViewProps> = ({
  onNavigatePortal,
  onNavigateHome
}) => {
  const { lang, isEn } = useLanguage();

  return (
    <div className="w-full space-y-7 pb-12">
      {/* Breadcrumb */}
      <nav aria-label={isEn ? 'Breadcrumb' : 'Sayfa Yolu'} className="flex items-center gap-1.5 text-xs text-[#4E616E]">
        <button
          type="button"
          onClick={() => (onNavigateHome ? onNavigateHome() : onNavigatePortal('home'))}
          className="inline-flex items-center min-h-[26px] hover:text-[#1B2A41] transition-colors cursor-pointer"
        >
          {isEn ? 'Home' : 'Ana Sayfa'}
        </button>
        <span className="text-[#AAB7C4]">›</span>
        <span className="font-medium text-[#0F1C2E]">
          {isEn ? 'About · TRPsych Labs' : 'Hakkında · TRPsych Labs'}
        </span>
      </nav>

      {/* PART 1: TRPSYCH LABS STUDIO SHOWCASE (HERO + LOGO) */}
      <section className="rounded-3xl overflow-hidden border border-[#1D2836] bg-black text-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Logo Panel on matched pure black ground */}
          <div className="lg:col-span-5 bg-black p-7 sm:p-8 lg:p-10 flex flex-col items-center justify-center">
            <img
              src={TRPSYCH_LOGO_SRC}
              alt={isEn ? 'TRPsych Labs official logo' : 'TRPsych Labs resmi logosu'}
              width={2172}
              height={724}
              decoding="async"
              className="w-full max-w-[290px] h-auto object-contain select-none"
            />
          </div>

          {/* Studio Manifesto */}
          <div className="lg:col-span-7 bg-black p-6 sm:p-8 lg:p-9 space-y-4">
            <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#AAB7C4]">
              <Sparkles className="w-3.5 h-3.5 text-white/80" />
              <span>
                {isEn ? 'ABOUT THE PROJECT' : 'PROJE HAKKINDA'}
              </span>
            </div>

            <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[32px] text-white leading-tight [text-wrap:balance]">
              {isEn
                ? 'TRPsych Labs — Psychiatry Resources and Clinical Tools'
                : 'TRPsych Labs — Psikiyatri Kaynakları ve Klinik Araçlar'}
            </h1>

            <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-[64ch]">
              {isEn ? (
                <>
                  <strong className="text-white font-semibold">TRPsych Labs</strong> brings together psychiatry information, psychopharmacology resources, and practical clinical tools. It includes material for clinicians as well as plain-language information for patients and families.
                </>
              ) : (
                <>
                  <strong className="text-white font-semibold">TRPsych Labs</strong>; psikiyatri bilgilerini, psikofarmakoloji kaynaklarını ve klinik araçları bir araya getiren bağımsız bir projedir. Hekimler için pratik başvuru içerikleri, hastalar ve yakınları için de anlaşılır bilgiler sunar.
                </>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigatePortal('patient', undefined, isEn ? 'conditions' : 'hastaliklar')}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-[#E9EEF3] text-[#0F1C2E] text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                <span>{isEn ? 'Psychiatry for Everyone' : 'Herkes İçin Psikiyatri'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePortal('professional', undefined)}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer"
              >
                <span>{isEn ? 'For Clinicians Portal' : 'Hekimler İçin Klinik Portal'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePortal('contact')}
                className="min-h-[42px] inline-flex items-center gap-2 px-4 py-2 bg-transparent hover:bg-white/10 text-white/90 border border-white/20 text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>{isEn ? 'Contact' : 'İletişim'}</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* PART 1B: COMPACT UNIFIED DOMAINS STRIP */}
      <section className="bg-white border border-[#D5DEE7] rounded-2xl px-5 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-xs font-semibold text-[#0F1C2E]">
            {isEn ? 'TRPsych Labs Websites' : 'TRPsych Labs Siteleri'}
          </div>
          <p className="text-xs text-[#4E616E]">
            {isEn
              ? 'Main sites: trpsikiyatri.com and psikiyatri.io. trpsikiyatri.org and trpsikiyatri.online redirect directly to trpsikiyatri.com.'
              : 'Ana siteler: trpsikiyatri.com ve psikiyatri.io. trpsikiyatri.org ve trpsikiyatri.online doğrudan trpsikiyatri.com adresine yönlenir.'}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
          {UNIFIED_DOMAINS.map((domain) => (
            <a
              key={domain}
              href={`https://${domain}${isEn ? '/en' : '/'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] hover:border-[#1B2A41]/40 text-xs font-medium text-[#0F1C2E] transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 min-w-0">
                <Globe className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
                <span className="truncate">{domain}</span>
              </span>
              <ExternalLink className="w-3 h-3 text-[#566A77] group-hover:text-[#1B2A41] shrink-0" />
            </a>
          ))}
        </div>
      </section>

      {/* PART 2: ABOUT DR. MEHMET DOĞUŞ SÖNMEZ */}
      <section className="bg-white border border-[#D5DEE7]/85 rounded-3xl p-7 sm:p-9 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[#E9EEF3] pb-5">
          <div className="space-y-1.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn ? 'FOUNDER & SCIENTIFIC EDITOR' : 'KURUCU & BİLİMSEL EDİTÖR'}
            </span>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
              {isEn
                ? 'Dr. Mehmet Doğuş Sönmez · Medical Doctor · Psychiatry'
                : 'Dr. Mehmet Doğuş Sönmez · Psikiyatri Doktoru'}
            </h2>
            <p className="text-xs sm:text-sm text-[#4E616E]">
              {isEn
                ? 'Medical Doctor · Psychiatry · Founder of TRPsych Labs'
                : 'Psikiyatri Doktoru · TRPsych Labs Kurucusu'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <VerifiedFreshnessTag portal="about" />
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#1B2A41]">
              <Stethoscope className="w-4 h-4" />
              <span>{isEn ? 'Clinical Psychiatry' : 'Klinik Psikiyatri'}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4 text-sm sm:text-[15px] text-[#2D3E4A] leading-[1.75] max-w-[78ch]">
          {isEn ? (
            <>
              <p>
                <strong className="text-[#0F1C2E] font-semibold">Dr. Mehmet Doğuş Sönmez</strong> is a medical doctor working in psychiatry, drawing on evidence-based medicine, rational psychopharmacology, and psychodynamic as well as cognitive-behavioral perspectives in clinical education and reference work.
              </p>
              <p>
                <strong className="text-[#0F1C2E] font-semibold">TRPsych Labs</strong> (accessible via <em>trpsikiyatri.com, psikiyatri.io, trpsikiyatri.org, trpsikiyatri.online</em>) was created under Dr. Sönmez&apos;s scientific editorship to counter online health misinformation and stigma, give patients and families clear medical facts, and equip clinicians with rapid point-of-care reference tools.
              </p>
              <p>
                Our editorial standard strictly separates clinical diagnostic criteria from everyday symptom language, upholds transparency on medication benefits and risks (including regulatory nuances across FDA, EMA, NICE, and TİTCK), and emphasizes timely medical referral in emergency situations.
              </p>
            </>
          ) : (
            <>
              <p>
                <strong className="text-[#0F1C2E] font-semibold">Dr. Mehmet Doğuş Sönmez</strong>, klinik psikiyatri alanında kanıta dayalı tıbbı, rasyonel psikofarmakolojiyi ve psikodinamik/bilişsel yaklaşımları bir arada ele alan bir psikiyatri doktorudur.
              </p>
              <p>
                <strong className="text-[#0F1C2E] font-semibold">TRPsych Labs</strong> (<em>trpsikiyatri.com, psikiyatri.io, trpsikiyatri.org, trpsikiyatri.online</em>); Türkçe konuşan toplumun internette karşılaştığı bilgi kirliliğini ve damgalamayı azaltmak, hasta ve ailelerin tıbbi gerçeklere yalın bir dille ulaşmasını sağlamak ve meslektaşlara günlük pratikte hızlı klinik başvuru araçları sunmak amacıyla Dr. Sönmez’in bilimsel editörlüğünde geliştirilmiştir.
              </p>
              <p>
                İçerik üretiminde tanı ölçütleri ile halk dilindeki belirtilerin net biçimde ayrıştırılması, ilaç tedavilerinde etki-yan etki şeffaflığı (TİTCK/FDA/EMA ayrımı dahil) ve acil durumlarda doğru tıbbi yönlendirme temel ilke olarak benimsenir.
              </p>
            </>
          )}
        </div>
      </section>

      {/* PART 2B: CINEMATIC OUR JOURNEY / HİKÂYEMİZ ENTRY CARD */}
      <section aria-label={isEn ? 'Our Journey' : 'Hikâyemiz'}>
        <a
          href={getRoutePath('journey', undefined, undefined, lang)}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onNavigatePortal('journey');
          }}
          className="group relative block rounded-3xl overflow-hidden bg-black border border-[#292E36] hover:border-[#9AB4CE]/60 p-7 sm:p-9 lg:p-10 text-[#F4F4F5] transition-all duration-300"
        >
          {/* Subtle ambient radial light */}
          <div
            className="absolute inset-0 pointer-events-none select-none opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(ellipse 52% 85% at 88% 50%, rgba(154, 180, 206, 0.14) 0%, rgba(176, 161, 138, 0.04) 48%, rgba(0, 0, 0, 0) 80%)'
            }}
          />

          {/* Subtle scientific orbital geometry */}
          <div
            className="absolute -right-8 sm:right-6 top-1/2 -translate-y-1/2 pointer-events-none select-none transition-transform duration-700 group-hover:rotate-6"
            aria-hidden="true"
          >
            <OrbitalGeometryOrnament className="w-52 h-52 sm:w-64 sm:h-64 text-[#9AB4CE]/[0.16]" />
          </div>

          <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                <span className="text-[#9AB4CE]">TRPsych Labs</span>
                <span className="text-[#292E36]" aria-hidden="true">
                  /
                </span>
                <span className="text-[#B0A18A]">
                  {isEn ? '2026 — Present' : '2026 — Günümüz'}
                </span>
              </div>

              <h2 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[34px] text-[#F4F4F5] tracking-tight leading-tight">
                {isEn ? 'Our Journey' : 'Hikâyemiz'}
              </h2>

              <p className="text-sm sm:text-base text-[#AAB7C4] leading-relaxed">
                {isEn
                  ? 'How a collection of clinical notes became TRPsych Labs.'
                  : 'Klinik notlardan TRPsych Labs’e uzanan yol.'}
              </p>
            </div>

            <div className="shrink-0">
              <span className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-[#101218] group-hover:bg-[#17191E] border border-[#292E36] group-hover:border-[#9AB4CE]/60 text-xs sm:text-sm font-medium text-[#9AB4CE] group-hover:text-[#F4F4F5] transition-colors whitespace-nowrap">
                <span>{isEn ? 'Discover our story' : 'Hikâyemizi keşfet'}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </a>
      </section>

      {/* PART 3: EDITORIAL TRANSPARENCY & MEDICAL DISCLAIMER */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8c2d29]">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{isEn ? 'Medical Responsibility & Emergency Notice' : 'Tıbbi Sorumluluk & Acil Durum Notu'}</span>
          </div>
          <p className="text-xs sm:text-sm text-[#4a2b2a] leading-relaxed">
            {isEn ? (
              <>
                No article, rating scale, or calculator on this platform substitutes for an in-person clinical evaluation, medical diagnosis, or prescription. In an acute psychiatric crisis or life-threatening emergency, immediately contact{' '}
                <strong>988 (US/Canada), 112 (EU/Turkey), or 999 (UK)</strong> or visit the nearest emergency department.
              </>
            ) : (
              <>
                Bu platformdaki hiçbir yazı, ölçek veya hesaplayıcı yüz yüze hekim muayenesinin, tıbbi tanının veya reçetenin yerini tutmaz. Acil ruhsal kriz veya hayati tehlike durumlarında vakit kaybetmeden{' '}
                <strong>112 Acil Çağrı Merkezi</strong>&apos;ne veya en yakın acil servise başvurunuz.
              </>
            )}
          </p>
        </div>

        <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 flex flex-col justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{isEn ? 'Editorial Feedback & Contact' : 'Editöryal Geri Bildirim & İletişim'}</span>
            </div>
            <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed">
              {isEn
                ? 'For scientific reference suggestions, correction notices, technical feedback, or TRPsych Labs project collaborations, please use our contact section.'
                : 'Bilimsel kaynak önerileri, içerik düzeltme bildirimleri, teknik geri bildirimler veya TRPsych Labs proje iş birlikleri için iletişim bölümünü kullanabilirsiniz.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigatePortal('contact')}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-medium rounded-xl transition-colors cursor-pointer"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{isEn ? 'Go to Contact Section' : 'İletişim Bölümüne Git'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href={`${getRoutePath('contact', undefined, undefined, lang)}#open-network`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigatePortal('contact');
                if (typeof window !== 'undefined') {
                  window.setTimeout(() => {
                    document.getElementById('open-network')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 120);
                }
              }}
              className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] text-xs font-medium rounded-xl transition-colors"
            >
              <span>{isEn ? 'Official Social & Publishing Channels' : 'Resmî Sosyal Medya & Yayın Kanalları'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
