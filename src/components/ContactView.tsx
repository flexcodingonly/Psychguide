import React, { useState } from 'react';
import {
  Mail,
  PhoneCall,
  Globe,
  AlertTriangle,
  Check,
  Copy,
  Send,
  ExternalLink,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { copyToClipboard } from '../utils/clipboard';
import { useLanguage } from '../i18n/LanguageContext';
import { SocialNetworkCard } from './SocialNetworkCard';

interface ContactViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onNavigateHome?: () => void;
}

const INQUIRY_TOPICS_TR = [
  'İçerik & Bilimsel Kaynakça Önerisi',
  'Hata / Düzeltme Bildirimi',
  'Akademik & Klinik İş Birliği',
  'Teknik Destek & Alan Adı İletişimi'
];

const INQUIRY_TOPICS_EN = [
  'Content & Scientific Citation Suggestion',
  'Error / Correction Report',
  'Academic & Clinical Collaboration',
  'Technical Support & Domain Inquiry'
];

export const ContactView: React.FC<ContactViewProps> = ({
  onNavigatePortal,
  onNavigateHome
}) => {
  const { isEn } = useLanguage();
  const topics = isEn ? INQUIRY_TOPICS_EN : INQUIRY_TOPICS_TR;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topicIndex, setTopicIndex] = useState(0);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  const selectedTopic = topics[topicIndex] || topics[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg(
        isEn
          ? 'Please complete your name, email address, and message fields.'
          : 'Lütfen adınız, e-posta adresiniz ve mesaj alanlarını doldurunuz.'
      );
      return;
    }

    const formatted = [
      isEn
        ? 'TRPsych Labs — Editorial Contact & Feedback Form'
        : 'TRPsych Labs — İletişim & Geri Bildirim Formu',
      `${isEn ? 'Topic' : 'Konu'}: ${selectedTopic}`,
      `${isEn ? 'Sender' : 'Gönderen'}: ${name.trim()} (${email.trim()})`,
      `${isEn ? 'Platform' : 'Platform'}: ${
        typeof window !== 'undefined' ? window.location.origin : 'https://psikiyatri.io'
      }`,
      `---`,
      message.trim()
    ].join('\n');

    setSubmittedSummary(formatted);
    const ok = await copyToClipboard(formatted);
    if (ok) {
      setCopyFailed(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } else {
      setCopied(false);
      setCopyFailed(true);
    }
  };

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
        <span className="font-medium text-[#0F1C2E]">{isEn ? 'Contact' : 'İletişim'}</span>
      </nav>

      {/* Header */}
      <header className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-3xl p-6 sm:p-8 space-y-2.5">
        <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
          {isEn ? 'TRPSYCH LABS · EDITORIAL & INSTITUTIONAL CONTACT' : 'TRPSYCH LABS · KURUMSAL & EDİTÖRYAL İLETİŞİM'}
        </span>
        <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-4xl text-[#0F1C2E] leading-tight">
          {isEn ? 'Contact & Feedback' : 'İletişim & Geri Bildirim'}
        </h1>
        <p className="text-sm text-[#3B4E5C] leading-relaxed max-w-[68ch]">
          {isEn
            ? 'Send a suggestion, report a mistake, or get in touch about a possible collaboration.'
            : 'Bir öneriniz mi var, bir hata mı fark ettiniz veya iş birliği için mi ulaşmak istiyorsunuz? Buradan yazabilirsiniz.'}
        </p>
      </header>

      {/* Emergency Notice Strip (Non-Negotiable Clinical Safety Boundary) */}
      <section className="bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8c2d29]">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>
              {isEn
                ? 'No Personal Medical Consultation · Emergency Notice'
                : 'Kişisel Tıbbi Konsültasyon ve Acil Durum Uyarısı'}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#4a2b2a] leading-relaxed max-w-[74ch]">
            {isEn ? (
              <>
                This contact form is not for personal medical diagnosis, prescriptions, or emergency crisis care. If you or someone close to you is in immediate danger, please call{' '}
                <strong>988 (US/Canada), 112 (EU/Turkey), or 999 (UK)</strong> or visit the nearest hospital emergency department immediately.
              </>
            ) : (
              <>
                Bu iletişim bölümü bireysel tıbbi tanı, reçete veya acil kriz müdahalesi amacıyla kullanılmaz. Kendinize ya da bir yakınınıza yönelik acil bir risk söz konusuysa vakit kaybetmeden{' '}
                <strong>112 Acil Çağrı</strong> veya en yakın hastane acil servisine başvurunuz; poliklinik randevusu için <strong>182 MHRS</strong>&apos;yi arayınız.
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="tel:112"
            className="min-h-[40px] px-4 py-2 bg-[#8c2d29] hover:bg-[#73221f] text-white text-xs font-medium rounded-xl inline-flex items-center gap-1.5 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>{isEn ? '112 Emergency (EU/TR)' : '112 Acil'}</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigatePortal('patient', undefined, isEn ? 'emergency' : 'acil-durumlar')}
            className="min-h-[40px] px-3.5 py-2 bg-white hover:bg-[#fae9e7] text-[#8c2d29] border border-[#ebcbc7] text-xs font-medium rounded-xl transition-colors cursor-pointer"
          >
            {isEn ? 'All Crisis Helplines' : 'Tüm Destek Hatları'}
          </button>
        </div>
      </section>

      {/* Main Grid: Inquiry Builder Form + Ecosystem & Official Helplines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Structured Feedback & Inquiry Form */}
        <section className="lg:col-span-7 bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="space-y-1 border-b border-[#D5DEE7] pb-4">
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              {isEn ? 'Editorial & Technical Message Builder' : 'Editöryal & Teknik Mesaj Oluşturucu'}
            </h2>
            <p className="text-xs sm:text-sm text-[#4E616E]">
              {isEn
                ? 'Prepare a structured inquiry and copy it directly to your clipboard.'
                : 'Mesajınızı yapılandırılmış biçimde hazırlayıp panoya kopyalayarak proje ekibine iletebilirsiniz.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-medium text-[#0F1C2E] block">
                  {isEn ? 'Name / Credentials' : 'Adınız / Unvanınız'}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isEn ? 'e.g. Dr. Jane Doe or Alex M.' : 'Örn. Dr. Ahmet Yılmaz veya Ayşe K.'}
                  className="w-full min-h-[42px] px-3.5 py-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-sm text-[#0F1C2E] placeholder-[#687887] focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="text-xs font-medium text-[#0F1C2E] block">
                  {isEn ? 'Email Address' : 'E-posta Adresiniz'}
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={isEn ? 'name@domain.com' : 'ornek@alanadi.com'}
                  className="w-full min-h-[42px] px-3.5 py-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-sm text-[#0F1C2E] placeholder-[#687887] focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-topic" className="text-xs font-medium text-[#0F1C2E] block">
                {isEn ? 'Inquiry Topic' : 'Konu Başlığı'}
              </label>
              <select
                id="contact-topic"
                value={topicIndex}
                onChange={(e) => setTopicIndex(Number(e.target.value))}
                className="w-full min-h-[42px] px-3.5 py-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-sm text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
              >
                {topics.map((t, idx) => (
                  <option key={idx} value={idx}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="text-xs font-medium text-[#0F1C2E] block">
                {isEn ? 'Your Message' : 'Mesajınız'}
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={
                  isEn
                    ? 'Include the relevant page/section title along with your suggestion, scientific citation, or report (do not share personal health data)...'
                    : 'İlgili sayfa/bölüm adı ile birlikte önerinizi, bilimsel kaynağınızı veya bildiriminizi yazınız (kişisel sağlık verisi paylaşmayınız)...'
                }
                className="w-full p-3.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-sm text-[#0F1C2E] placeholder-[#687887] focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors resize-y"
              />
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-[#fdf3f2] border border-[#ebcbc7] text-xs text-[#8c2d29]">
                {errorMsg}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="text-[11px] text-[#566A77] flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
                <span>
                  {isEn
                    ? 'Privacy notice: please do not include identifiable patient health information.'
                    : 'KVKK gereği hasta mahremiyeti içeren özel veri girmeyiniz.'}
                </span>
              </span>

              <button
                type="submit"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>{isEn ? 'Prepare & Copy Message' : 'Mesajı Hazırla & Kopyala'}</span>
              </button>
            </div>
          </form>

          {submittedSummary && (
            <div className="p-4 sm:p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className={`flex items-center gap-2 text-xs font-semibold ${copyFailed ? 'text-[#8c2d29]' : 'text-[#1B2A41]'}`}>
                  {copyFailed ? <AlertTriangle className="w-4 h-4 shrink-0" /> : <Check className="w-4 h-4 shrink-0" />}
                  <span>
                    {copied
                      ? isEn
                        ? 'Copied message to clipboard'
                        : 'Mesaj panoya kopyalandı'
                      : copyFailed
                        ? isEn
                          ? 'Clipboard unavailable — please copy below or open your email app'
                          : 'Pano kopyalaması engellendi — metni aşağıdan seçebilir veya e-posta istemcinizi açabilirsiniz'
                        : isEn
                          ? 'Message formatted'
                          : 'Mesajınız hazırlandı'}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await copyToClipboard(submittedSummary);
                      if (ok) {
                        setCopyFailed(false);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2500);
                      } else {
                        setCopied(false);
                        setCopyFailed(true);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#D5DEE7] rounded-lg text-xs font-medium text-[#0F1C2E] cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Copy Again' : 'Tekrar Kopyala'}</span>
                  </button>
                  <a
                    href={`mailto:dogussonmez@trpsikiyatri.com?subject=${encodeURIComponent(selectedTopic)}&body=${encodeURIComponent(submittedSummary)}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white rounded-lg text-xs font-medium transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Open Email Client' : 'E-posta ile Gönder'}</span>
                  </a>
                </div>
              </div>
              <pre className="text-xs text-[#2D3E4A] whitespace-pre-wrap font-mono bg-white/80 p-3 rounded-xl border border-[#D5DEE7]">
                {submittedSummary}
              </pre>
            </div>
          )}
        </section>

        {/* Right: Direct Email Contact + TRPsych Labs Ecosystem + Helplines */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#D5DEE7] rounded-3xl p-6 space-y-3">
            <div className="space-y-1">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#1B2A41] block">
                {isEn ? 'DIRECT EDITORIAL CONTACT' : 'DOĞRUDAN EDİTÖRYAL İLETİŞİM'}
              </span>
              <h2 className="font-serif font-semibold text-lg text-[#0F1C2E]">
                {isEn ? 'Email Only' : 'E-posta İletişimi'}
              </h2>
            </div>
            <a
              href="mailto:dogussonmez@trpsikiyatri.com"
              className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-sm font-medium text-[#1B2A41] transition-colors break-all"
            >
              <span className="inline-flex items-center gap-2 min-w-0">
                <Mail className="w-4 h-4 shrink-0 text-[#1B2A41]" />
                <span>dogussonmez@trpsikiyatri.com</span>
              </span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0 text-[#566A77]" />
            </a>
            <p className="text-xs text-[#4E616E] leading-relaxed">
              {isEn
                ? 'For editorial corrections, scientific references, and academic collaboration only. Do not send personal health records.'
                : 'Yalnızca bilimsel kaynak bildirimi, editöryal düzeltme ve akademik iş birliği içindir. Kişisel sağlık verisi göndermeyiniz.'}
            </p>
          </div>

          <div className="bg-white border border-[#D5DEE7] rounded-3xl p-6 space-y-4">
            <div className="space-y-1 border-b border-[#D5DEE7] pb-3">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#1B2A41] block">
                {isEn ? 'UNIFIED PLATFORM ACCESS' : 'ORTAK PLATFORM ERİŞİMİ'}
              </span>
              <h2 className="font-serif font-semibold text-lg text-[#0F1C2E]">
                {isEn ? 'TRPsych Labs Domains' : 'TRPsych Labs Alan Adları'}
              </h2>
              <p className="text-xs text-[#4E616E]">
                {isEn
                  ? 'Active main sites are trpsikiyatri.com and psikiyatri.io; trpsikiyatri.org and trpsikiyatri.online redirect directly to trpsikiyatri.com.'
                  : 'Ana siteler trpsikiyatri.com ve psikiyatri.io’dur; trpsikiyatri.org ve trpsikiyatri.online doğrudan trpsikiyatri.com adresine yönlenir.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {[
                'trpsikiyatri.com',
                'psikiyatri.io',
                'trpsikiyatri.org',
                'trpsikiyatri.online'
              ].map((domain) => (
                <a
                  key={domain}
                  href={`https://${domain}${isEn ? '/en' : '/'}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 p-3 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] transition-colors"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    <Globe className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
                    <span className="font-medium text-[#0F1C2E] truncate">{domain}</span>
                  </span>
                  <ExternalLink className="w-3 h-3 text-[#566A77] shrink-0" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigatePortal('about')}
              className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#E9EEF3] hover:bg-[#D5DEE7] text-[#1B2A41] text-xs font-medium rounded-xl transition-colors cursor-pointer"
            >
              <span>
                {isEn
                  ? 'About TRPsych Labs & Dr. Doğuş Sönmez'
                  : 'TRPsych Labs & Dr. Doğuş Sönmez Hakkında'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </aside>
      </div>

      {/* Secondary Row: Official Digital Platforms Hub + Crisis & Support Helplines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7">
          <SocialNetworkCard isEn={isEn} />
        </div>

        <aside className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#D5DEE7] rounded-3xl p-6 space-y-3">
            <h2 className="font-serif font-semibold text-base text-[#0F1C2E] flex items-center gap-2">
              <PhoneCall className="w-4 h-4 text-[#1B2A41]" />
              <span>
                {isEn ? 'Crisis & Official Support Helplines' : 'Resmi Sağlık & Randevu Hatları (TR)'}
              </span>
            </h2>
            <div className="divide-y divide-[#E9EEF3] text-xs text-[#2D3E4A]">
              {isEn ? (
                <>
                  <div className="py-2 flex items-center justify-between">
                    <span>988 Suicide &amp; Crisis Lifeline (US / Canada)</span>
                    <a href="tel:988" className="font-semibold text-[#8c2d29] hover:underline">Call 988</a>
                  </div>
                  <div className="py-2 flex items-center justify-between">
                    <span>112 Emergency Services (EU / Turkey)</span>
                    <a href="tel:112" className="font-semibold text-[#8c2d29] hover:underline">Call 112</a>
                  </div>
                  <div className="py-2 flex items-center justify-between">
                    <span>999 / NHS 111 Mental Health (UK)</span>
                    <a href="tel:111" className="font-semibold text-[#1B2A41] hover:underline">Call 111</a>
                  </div>
                  <div className="pt-2 flex items-center justify-between">
                    <span>115 YEDAM Addiction Helpline (TR)</span>
                    <a href="tel:115" className="font-semibold text-[#1B2A41] hover:underline">Call 115</a>
                  </div>
                </>
              ) : (
                <>
                  <div className="py-2 flex items-center justify-between">
                    <span>112 Acil Çağrı Merkezi</span>
                    <a href="tel:112" className="font-semibold text-[#8c2d29] hover:underline">112 Ara</a>
                  </div>
                  <div className="py-2 flex items-center justify-between">
                    <span>182 MHRS Hastane Randevu</span>
                    <a href="tel:182" className="font-semibold text-[#1B2A41] hover:underline">182 Ara</a>
                  </div>
                  <div className="py-2 flex items-center justify-between">
                    <span>115 YEDAM Bağımlılık Danışma</span>
                    <a href="tel:115" className="font-semibold text-[#1B2A41] hover:underline">115 Ara</a>
                  </div>
                  <div className="pt-2 flex items-center justify-between">
                    <span>ALO 183 Sosyal Destek</span>
                    <a href="tel:183" className="font-semibold text-[#1B2A41] hover:underline">183 Ara</a>
                  </div>
                </>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
