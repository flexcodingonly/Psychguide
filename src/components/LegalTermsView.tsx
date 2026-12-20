import React from 'react';
import {
  ShieldCheck,
  Scale,
  AlertCircle,
  Lock,
  BookOpen,
  ArrowRight,
  Mail,
  FileText
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';

interface LegalTermsViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onNavigateHome?: () => void;
}

export const LegalTermsView: React.FC<LegalTermsViewProps> = ({
  onNavigatePortal,
  onNavigateHome
}) => {
  const { isEn } = useLanguage();

  return (
    <div className="w-full space-y-8 pb-10">
      {/* Breadcrumb */}
      <nav aria-label={isEn ? 'Breadcrumb' : 'Sayfa Yolu'} className="flex items-center gap-1.5 text-xs text-[#4E616E]">
        <button
          type="button"
          onClick={() => (onNavigateHome ? onNavigateHome() : onNavigatePortal('home'))}
          className="hover:text-[#1B2A41] transition-colors cursor-pointer"
        >
          {isEn ? 'Home' : 'Ana Sayfa'}
        </button>
        <span className="text-[#AAB7C4]">›</span>
        <span className="font-medium text-[#0F1C2E]">
          {isEn ? 'Terms, Privacy & Legal Notice' : 'Kullanım Koşulları, Gizlilik & Yasal Uyarı'}
        </span>
      </nav>

      {/* Header */}
      <header className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-3xl p-6 sm:p-8 space-y-2.5">
        <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
          {isEn ? 'TRPSYCH LABS · LEGAL, PRIVACY & EDITORIAL GOVERNANCE' : 'TRPSYCH LABS · HUKUKİ ÇERÇEVE, GİZLİLİK & EDİTÖRYAL İLKELER'}
        </span>
        <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-4xl text-[#0F1C2E] leading-tight">
          {isEn ? 'Terms of Use, Privacy Policy & Medical Disclaimer' : 'Kullanım Koşulları, Gizlilik Politikası ve Tıbbi Sorumluluk'}
        </h1>
        <p className="text-sm text-[#3B4E5C] leading-relaxed max-w-[70ch]">
          {isEn
            ? 'Institutional terms, clinical scope boundaries, data privacy commitment (zero personal health data collection), and intellectual property framework for TRPsikiyatri (trpsikiyatri.com · psikiyatri.io) and TRPsych Labs.'
            : 'TRPsikiyatri (trpsikiyatri.com · psikiyatri.io) ve TRPsych Labs yayın ekosistemi için kullanım koşulları, tıbbi kapsam sınırları, kişisel veri toplamama taahhüdü (KVKK/GDPR) ve bilimsel telif ilkeleri.'}
        </p>
      </header>

      {/* Core Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white border border-[#D5DEE7] rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8c2d29]">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{isEn ? '1. Medical Disclaimer & Scope' : '1. Tıbbi Sorumluluk Reddi & Kapsam'}</span>
          </div>
          <p className="text-sm text-[#2D3E4A] leading-relaxed">
            {isEn
              ? 'All psychiatric disorder summaries, medication monographs, rating scales, QTc/CrCl/CYP450 calculators, and 3D neurobiology visualizations are published strictly for medical education and clinical decision-support preparation. They do not establish a physician-patient relationship, diagnose any condition, or prescribe treatment.'
              : 'Bu platformdaki tüm psikiyatrik bozukluk özetleri, ilaç monografları, klinik ölçekler, QTc/CrCl/CYP450 hesaplayıcıları ve 3D nörobiyoloji görselleştirmeleri yalnızca bilimsel eğitim ve klinik karar destek hazırlığı amaçlıdır. Hasta-hekim ilişkisi kurmaz, tanı koymaz veya reçete yerine geçmez.'}
          </p>
          <p className="text-xs text-[#4E616E] leading-relaxed">
            {isEn
              ? 'In psychiatric emergencies, immediately call 988 (US/Canada), 112 (Turkey/EU), or 999 (UK), or visit the nearest emergency department.'
              : 'Acil psikiyatrik krizlerde vakit kaybetmeden 112 Acil Çağrı Merkezi’ni arayınız veya en yakın hastane acil servisine başvurunuz.'}
          </p>
        </section>

        <section className="bg-white border border-[#D5DEE7] rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
            <Lock className="w-4 h-4 shrink-0" />
            <span>{isEn ? '2. Privacy & Zero Health Data Collection' : '2. Gizlilik & Sağlık Verisi Toplamama (KVKK)'}</span>
          </div>
          <p className="text-sm text-[#2D3E4A] leading-relaxed">
            {isEn
              ? 'TRPsikiyatri operates without user accounts, advertising trackers, or backend storage of personal health inputs. Clinical rating scales, bookmarks, and QTc/CrCl/CYP450 calculations execute locally inside your browser session and are never transmitted to external servers. Optional read-only reference lookups via the public /mcp endpoint are processed statelessly without storing user profiles, prompt logs, or personal clinical queries.'
              : 'TRPsikiyatri kullanıcı hesabı, reklam izleyicisi veya kişisel sağlık verisi kaydı olmadan çalışır. Klinik ölçek puanlamaları, yer imleri ve QTc/CrCl/CYP450 hesaplayıcı girdileri yalnızca kendi tarayıcınızda işlenir; dış sunuculara iletilmez. Herkese açık salt okunur /mcp referans sorguları ise kullanıcı profili, sorgu günlüğü veya kişisel klinik veri saklamadan durumsuz (stateless) biçimde yanıtlanır.'}
          </p>
          <p className="text-xs text-[#4E616E] leading-relaxed">
            {isEn
              ? 'Do not enter identifiable patient names or private medical records into any browser form, search field, or agent query.'
              : 'KVKK gereği hiçbir form, arama alanı veya geri bildirim şablonuna kimlik belirleyici hasta bilgisi ya da özel sağlık verisi girmeyiniz.'}
          </p>
        </section>

        <section className="bg-white border border-[#D5DEE7] rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
            <Scale className="w-4 h-4 shrink-0" />
            <span>{isEn ? '3. Regulatory Independence & Licensing' : '3. Bağımsızlık & Telif Hakkı'}</span>
          </div>
          <p className="text-sm text-[#2D3E4A] leading-relaxed">
            {isEn
              ? 'TRPsikiyatri (TRPsych Labs) is an independent physician-led initiative curated by Dr. Mehmet Doğuş Sönmez and claims no affiliation with ministries, hospitals, universities, or pharmaceutical manufacturers. Prescribing decisions must follow official national labeling (FDA, EMA, MHRA, TİTCK).'
              : 'TRPsikiyatri (TRPsych Labs), Dr. Mehmet Doğuş Sönmez editörlüğünde yürütülen bağımsız bir bilimsel girişimdir; hiçbir kamu kurumu, hastane, üniversite veya ilaç firmasıyla bağlılık iddiası taşımaz. Reçeteleme kararlarında resmi KÜB/SmPC (TİTCK, EMA, FDA) bilgileri esastır.'}
          </p>
        </section>

        <section className="bg-white border border-[#D5DEE7] rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
            <FileText className="w-4 h-4 shrink-0" />
            <span>{isEn ? '4. Terms of Access & Citation Integrity' : '4. Kullanım Şartları & Atıf Bütünlüğü'}</span>
          </div>
          <p className="text-sm text-[#2D3E4A] leading-relaxed">
            {isEn
              ? 'Content may be consulted and cited for clinical study, teaching, and automated agent indexing with proper attribution to TRPsikiyatri (trpsikiyatri.com · psikiyatri.io) and primary guideline sources. Automated scraping that degrades service availability or redistributes content as personalized medical advice is prohibited.'
              : 'İçerikler bilimsel çalışma, eğitim ve indeksleme amacıyla TRPsikiyatri (trpsikiyatri.com · psikiyatri.io) ve birincil kılavuzlara atıf verilerek incelenebilir. Hizmet erişilebilirliğini bozan otomatik tarama veya içeriklerin bireysel tıbbi tavsiye gibi yeniden dağıtılması yasaktır.'}
          </p>
        </section>
      </div>

      {/* Institutional Links */}
      <section className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
            <ShieldCheck className="w-4 h-4" />
            <span>{isEn ? 'Governance & Inquiries' : 'Yönetişim & İletişim'}</span>
          </div>
          <p className="text-xs sm:text-sm text-[#3B4E5C]">
            {isEn
              ? 'Questions regarding editorial governance, scientific citations, or legal notices can be submitted via our institutional contact section.'
              : 'Editöryal yönetişim, bilimsel kaynak düzeltmeleri veya yasal bildirimler için iletişim ve hakkında sayfalarımıza ulaşabilirsiniz.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigatePortal('about')}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#0F1C2E] text-xs font-medium rounded-xl transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{isEn ? 'About TRPsych Labs' : 'Hakkında'}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigatePortal('contact')}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-medium rounded-xl transition-colors cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{isEn ? 'Contact' : 'İletişim'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
};
