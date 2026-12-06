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

interface ContactViewProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onNavigateHome?: () => void;
}

const INQUIRY_TOPICS = [
  'İçerik & Bilimsel Kaynakça Önerisi',
  'Hata / Düzeltme Bildirimi',
  'Akademik & Klinik İş Birliği',
  'Teknik Destek & Alan Adı İletişimi'
];

export const ContactView: React.FC<ContactViewProps> = ({
  onNavigatePortal,
  onNavigateHome
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(INQUIRY_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Lütfen adınız, e-posta adresiniz ve mesaj alanlarını doldurunuz.');
      return;
    }

    const formatted = [
      `TRPsych Labs — İletişim & Geri Bildirim Formu`,
      `Konu: ${topic}`,
      `Gönderen: ${name.trim()} (${email.trim()})`,
      `Platform: ${typeof window !== 'undefined' ? window.location.origin : 'https://psikiyatri.io'}`,
      `---`,
      message.trim()
    ].join('\n');

    setSubmittedSummary(formatted);
    await copyToClipboard(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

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
        <span className="font-medium text-[#0F1C2E]">İletişim</span>
      </nav>

      {/* Header */}
      <header className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-3xl p-6 sm:p-8 space-y-2.5">
        <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
          TRPSYCH LABS · KURUMSAL &amp; EDİTÖRYAL İLETİŞİM
        </span>
        <h1 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-4xl text-[#0F1C2E] leading-tight">
          İletişim &amp; Geri Bildirim
        </h1>
        <p className="text-sm text-[#3B4E5C] leading-relaxed max-w-[68ch]">
          Bilimsel içerik katkıları, literatür güncelleme bildirimleri, teknik geri bildirimler ve TRPsych Labs proje ekosistemine dair iletişim kanalları.
        </p>
      </header>

      {/* Emergency Notice Strip (Non-Negotiable Clinical Safety Boundary) */}
      <section className="bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8c2d29]">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Kişisel Tıbbi Konsültasyon ve Acil Durum Uyarısı</span>
          </div>
          <p className="text-xs sm:text-sm text-[#4a2b2a] leading-relaxed max-w-[74ch]">
            Bu iletişim bölümü bireysel tıbbi tanı, reçete veya acil kriz müdahalesi amacıyla kullanılmaz. Kendinize ya da bir yakınınıza yönelik acil bir risk söz konusuysa vakit kaybetmeden <strong>112 Acil Çağrı</strong> veya en yakın hastane acil servisine başvurunuz; poliklinik randevusu için <strong>182 MHRS</strong>&apos;yi arayınız.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <a
            href="tel:112"
            className="min-h-[40px] px-4 py-2 bg-[#8c2d29] hover:bg-[#73221f] text-white text-xs font-medium rounded-xl inline-flex items-center gap-1.5 transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>112 Acil</span>
          </a>
          <button
            type="button"
            onClick={() => onNavigatePortal('patient', undefined, 'acil-durumlar')}
            className="min-h-[40px] px-3.5 py-2 bg-white hover:bg-[#fae9e7] text-[#8c2d29] border border-[#ebcbc7] text-xs font-medium rounded-xl transition-colors cursor-pointer"
          >
            Tüm Destek Hatları
          </button>
        </div>
      </section>

      {/* Main Grid: Inquiry Builder Form + Ecosystem & Official Helplines */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Structured Feedback & Inquiry Form */}
        <section className="lg:col-span-7 bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="space-y-1 border-b border-[#D5DEE7] pb-4">
            <h2 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
              Editöryal &amp; Teknik Mesaj Oluşturucu
            </h2>
            <p className="text-xs sm:text-sm text-[#4E616E]">
              Mesajınızı yapılandırılmış biçimde hazırlayıp panoya kopyalayarak proje ekibine iletebilirsiniz.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-medium text-[#0F1C2E] block">
                  Adınız / Unvanınız
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Örn. Dr. Ahmet Yılmaz veya Ayşe K."
                  className="w-full min-h-[42px] px-3.5 py-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-sm text-[#0F1C2E] placeholder-[#687887] focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="text-xs font-medium text-[#0F1C2E] block">
                  E-posta Adresiniz
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ornek@alanadi.com"
                  className="w-full min-h-[42px] px-3.5 py-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-sm text-[#0F1C2E] placeholder-[#687887] focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-topic" className="text-xs font-medium text-[#0F1C2E] block">
                Konu Başlığı
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full min-h-[42px] px-3.5 py-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-sm text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
              >
                {INQUIRY_TOPICS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="text-xs font-medium text-[#0F1C2E] block">
                Mesajınız
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="İlgili sayfa/bölüm adı ile birlikte önerinizi, bilimsel kaynağınızı veya bildiriminizi yazınız (kişisel sağlık verisi paylaşmayınız)..."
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
                <span>KVKK gereği hasta mahremiyeti içeren özel veri girmeyiniz.</span>
              </span>

              <button
                type="submit"
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs sm:text-sm font-medium rounded-xl transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Mesajı Hazırla &amp; Kopyala</span>
              </button>
            </div>
          </form>

          {submittedSummary && (
            <div className="p-4 sm:p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1B2A41]">
                  <Check className="w-4 h-4" />
                  <span>{copied ? 'Mesaj panoya kopyalandı' : 'Mesajınız hazırlandı'}</span>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    await copyToClipboard(submittedSummary);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2500);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-[#D5DEE7] rounded-lg text-xs font-medium text-[#0F1C2E] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Tekrar Kopyala</span>
                </button>
              </div>
              <pre className="text-xs text-[#2D3E4A] whitespace-pre-wrap font-mono bg-white/80 p-3 rounded-xl border border-[#D5DEE7]">
                {submittedSummary}
              </pre>
            </div>
          )}
        </section>

        {/* Right: TRPsych Labs Domain Studio + Helplines */}
        <aside className="lg:col-span-5 space-y-4">
          <div className="bg-white border border-[#D5DEE7] rounded-3xl p-6 space-y-4">
            <div className="space-y-1 border-b border-[#D5DEE7] pb-3">
              <span className="text-[11px] font-medium uppercase tracking-wider text-[#1B2A41] block">
                YAYIN ÇATISI
              </span>
              <h3 className="font-serif font-semibold text-lg text-[#0F1C2E]">
                TRPsych Labs Alan Adları
              </h3>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { label: 'psikiyatri.io', href: 'https://psikiyatri.io/', note: 'Ana Klinik & Bilgi Portalı' },
                { label: 'trpsikiyatri.com', href: 'https://trpsikiyatri.com/', note: 'Herkes İçin Psikiyatri' },
                { label: 'trpsikiyatri.org', href: 'https://trpsikiyatri.org/', note: 'Bilimsel Kaynak Arşivi' },
                { label: 'trpsikiyatri.online', href: 'https://trpsikiyatri.online/', note: 'Dijital Psikiyatri Ekosistemi' }
              ].map((d) => (
                <a
                  key={d.label}
                  href={d.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Globe className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
                    <span className="font-medium text-[#0F1C2E]">{d.label}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#566A77] shrink-0">
                    <span>{d.note}</span>
                    <ExternalLink className="w-3 h-3" />
                  </div>
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigatePortal('about')}
              className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#E9EEF3] hover:bg-[#D5DEE7] text-[#1B2A41] text-xs font-medium rounded-xl transition-colors cursor-pointer"
            >
              <span>TRPsych Labs &amp; Dr. Doğuş Sönmez Hakkında</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="bg-white border border-[#D5DEE7] rounded-3xl p-6 space-y-3">
            <h3 className="font-serif font-semibold text-base text-[#0F1C2E] flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#1B2A41]" />
              <span>Resmi Sağlık &amp; Randevu Hatları (TR)</span>
            </h3>
            <div className="divide-y divide-[#E9EEF3] text-xs text-[#2D3E4A]">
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
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
