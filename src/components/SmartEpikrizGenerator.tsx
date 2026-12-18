import React, { useState } from 'react';
import { 
  FileText, 
  Copy, 
  Check, 
  RotateCcw, 
  Sparkles, 
  CheckCircle2, 
  Download, 
  Stethoscope, 
  ShieldAlert, 
  Calendar,
  Layers,
  Info
} from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';

type TemplateType = 'initial_visit' | 'followup' | 'emergency_safety' | 'suicide_safet' | 'consultation_clp' | 'involuntary_admission';

export const SmartEpikrizGenerator: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType>('initial_visit');
  const [patientInitials, setPatientInitials] = useState<string>('A.K.');
  const [patientAgeGender, setPatientAgeGender] = useState<string>('32 Yaşında, Kadın');
  const [diagnosis, setDiagnosis] = useState<string>('Majör Depresif Bozukluk (Tekrarlayan, Orta Şiddette, F33.1)');
  const [mseMood, setMseMood] = useState<string>('Çökkün, anhedonik, kederli');
  const [suicideRiskLevel, setSuicideRiskLevel] = useState<string>('Değerlendirilmedi (Hekim tarafından ayrıca değerlendirilmelidir)');
  const [treatmentPlan, setTreatmentPlan] = useState<string>('Essitalopram 10 mg/gün (sabah tok), Bilişsel Davranışçı Terapi (BDT) randevusu, 3 hafta sonra poliklinik kontrolü.');
  const [clinicalNotes, setClinicalNotes] = useState<string>('Hasta uykuya dalmakta güçlük, sabah erken uyanma ve enerji azlığı tarifliyor. İlaç yan etkileri (ilk hafta hafif bulantı/baş ağrısı) ve 2-4 haftalık etki başlangıcı hakkında bilgilendirildi.');
  const [copied, setCopied] = useState<boolean>(false);

  const generateReportText = () => {
    const today = new Date().toLocaleDateString('tr-TR');

    if (selectedTemplate === 'initial_visit') {
      return `=== PSİKİYATRİ POLİKLİNİK İLK MUAYENE EPİKRİZİ (TASLAK) ===
Tarih: ${today}
Protokol / Hasta Kodu (Anonim): ${patientInitials} (${patientAgeGender})

1. ŞİKAYET VE ÖYKÜ (ANAMNEZ):
Klinik Özeti: ${clinicalNotes}

2. RUHSAL DURUM MUAYENESİ (MSE):
• Genel Görünüm ve Davranış: [Muayenede değerlendirilerek hekimce doldurulmalıdır]
• Duygulanım (Affekt) ve Duygudurum (Mood): ${mseMood}.
• Konuşma ve Düşünce Süreci: [Muayenede değerlendirilerek hekimce doldurulmalıdır]
• Düşünce İçeriği: [Sanrı, obsesyon ve risk temaları muayenede değerlendirilerek hekimce doldurulmalıdır]
• Algı: [Varsanı ve illüzyon varlığı muayenede değerlendirilerek hekimce doldurulmalıdır]
• Bilişsel İşlevler: [Yönelim, dikkat ve bellek muayenede değerlendirilerek hekimce doldurulmalıdır]
• İçgörü ve Yargılama: [Hastalık içgörüsü ve yargılama muayenede değerlendirilerek hekimce doldurulmalıdır]

3. RİSK DEĞERLENDİRMESİ (SAFE-T):
• İntihar ve Kendine Zarar Riski: ${suicideRiskLevel}
• Şiddet ve Başkalarına Zarar Riski: [Hekim tarafından ayrıca değerlendirilmelidir]

4. TANI (ICD-11 / DSM-5-TR):
${diagnosis}

5. TEDAVİ PLANI VE ÖNERİLER:
• Farmakoterapi / Plan: ${treatmentPlan}
• Psiko-eğitim: [İlaç uyumu, yan etki uyarısı ve acil durumda 112/acil servis bilgilendirmesi hekimce teyit edilmelidir]
• Kontrol Planı: [Kontrol randevusu ve izlem sıklığı hekimce belirlenmelidir]

NOT: Eğitim ve dokümantasyon taslağıdır; tüm bulgu ve kararlar değerlendirmeyi yapan hekim sorumluluğundadır.
Hekim adı / Mesleki unvan / Kaşe / İmza:`;
    }

    if (selectedTemplate === 'followup') {
      return `=== PSİKİYATRİ POLİKLİNİK KONTROL & TEDAVİ YANIT EPİKRİZİ (TASLAK) ===
Tarih: ${today}
Hasta Kodu (Anonim): ${patientInitials} (${patientAgeGender})
Tanı: ${diagnosis}

1. KONTROL DEĞERLENDİRMESİ & SEMPTOM SEYRİ:
${clinicalNotes}

2. TEDAVİ YANITI VE TOLERABİLİTE:
• İlaç Uyumu: [Hekim tarafından sorgulanıp doldurulmalıdır]
• Yan Etki Sorgulaması: [QTc/kardiyak, EPS/akatizi, metabolik ve alerjik bulgular sorgulanıp doldurulmalıdır]
• MSE Özeti: Duygudurum ${mseMood}. [Diğer MSE alanları muayenede değerlendirilerek doldurulmalıdır]
• İntihar Riski: ${suicideRiskLevel}.

3. KARAR VE İDAME PLANI:
${treatmentPlan}

NOT: Eğitim ve dokümantasyon taslağıdır; tüm bulgu ve kararlar değerlendirmeyi yapan hekim sorumluluğundadır.
Hekim adı / Mesleki unvan / Kaşe / İmza:`;
    }

    if (selectedTemplate === 'suicide_safet') {
      return `=== SAFE-T İNTİHAR RİSK DEĞERLENDİRME & GÜVENLİK PROTOKOLÜ (TASLAK) ===
Tarih / Saat: ${today}
Hasta Kodu (Anonim): ${patientInitials} (${patientAgeGender})

1. BELİRLENEN RİSK FAKTÖRLERİ:
• Özkıyım Düşüncesi / Niyeti: ${suicideRiskLevel}
• Çaresizlik ve Umutsuzluk Düzeyi: [Hekim tarafından değerlendirilerek teyit edilmelidir]
• Madde / Alkol Kötüye Kullanımı: [Hekim tarafından sorgulanıp doldurulmalıdır]
• Ailede İntihar Öyküsü: [Hekim tarafından sorgulanıp doldurulmalıdır]

2. BELİRLENEN KORUYUCU FAKTÖRLER:
• Aile ve sosyal destek sistemi: [Hasta ile teyit edilerek doldurulmalıdır]
• Yaşam amaçları ve koruyucu bağlar: [Hasta ile teyit edilerek doldurulmalıdır]

3. GÜVENLİK PLANI (STANLEY-BROWN ÇERÇEVESİ):
1. Kriz anında öldürücü araçlara erişimin kısıtlanması: [Hasta ve yakını ile planlanarak teyit edilmelidir]
2. Acil kriz anında aranacak hatlar: 112 Acil Yardım ve hastane psikiyatri acil birimi.
3. Hasta ve yakınlarına refakat/acil başvuru bilgilendirmesi: [Sözlü/yazılı teyit hekimce doldurulmalıdır]
4. Tedavi ve İzlem: ${treatmentPlan}

NOT: Eğitim ve dokümantasyon taslağıdır; tüm risk ve güvenlik adımları değerlendirmeyi yapan hekim sorumluluğundadır.
Hekim adı / Mesleki unvan / Kaşe / İmza:`;
    }

    if (selectedTemplate === 'consultation_clp') {
      return `=== KONSÜLTASYON-LİYEZON PSİKİYATRİSİ (CLP) CEVAP NOTU (TASLAK) ===
Tarih: ${today}
Konsültasyon İstenen Servis: [İsteyen servis belirtilmelidir]
Hasta Kodu (Anonim): ${patientInitials} (${patientAgeGender})

1. KONSÜLTASYON NEDENİ:
[Yatan hastanın konsültasyon istem gerekçesi yazılmalıdır]

2. KLİNİK VE MSE DEĞERLENDİRMESİ:
${clinicalNotes}
MSE: Duygudurum ${mseMood}. [Bilinç, yönelim, dikkat ve diğer MSE bulguları muayenede değerlendirilerek doldurulmalıdır]

3. TANI & KANAAT:
${diagnosis}

4. İLAÇ ETKİLEŞİMİ & TEDAVİ ÖNERİLERİ:
• Mevcut primer tıbbi tedaviyle CYP etkileşimi ve QTc aralığı: [Primer hekim ve klinisyen tarafından kontrol edilerek doldurulmalıdır]
• Önerilen Psikotrop / Plan: ${treatmentPlan}
• Vital bulgular ve elektrolit (Na, K, Mg) dengesi: [İsteyen servisle eşgüdüm içinde takip edilmelidir]

NOT: Eğitim ve dokümantasyon taslağıdır; tüm bulgu ve öneriler değerlendirmeyi yapan hekim sorumluluğundadır.
Hekim adı / Mesleki unvan / Kaşe / İmza:`;
    }

    // Involuntary admission (TMK 432)
    return `=== T.C. MEDENİ KANUN 432 KAPSAMINDA TIBBİ DEĞERLENDİRME / KANAAT RAPORU (TASLAK) ===
Tarih: ${today}
Hasta Kodu (Anonim): ${patientInitials} (${patientAgeGender})

1. TIBBİ DEĞERLENDİRME:
Klinik Başvuru Özeti: ${clinicalNotes}
Ruhsal Durum Muayenesi (MSE): [Muayenede saptanan gerçeği değerlendirme, duygudurum, düşünce, algı ve içgörü bulguları hekimce açıkça yazılmalıdır]

2. TIBBİ GEREKÇE:
[Kendisine veya başkalarına yönelik somut tehlike, daha az kısıtlayıcı ayaktan seçeneklerin neden yetersiz kaldığı ve güncel tanısal kanaat hekimce belgelenmelidir]

3. TIBBİ KANAAT VE YASAL SÜREÇ NOTU:
Türk Medeni Kanunu'nun 432. maddesi kapsamında koruma amaçlı özgürlüğün kısıtlanması (yerleştirme) hukuki karar yetkisi Sulh Hukuk Mahkemesi'ne aittir. Bu taslak yalnızca hekimin/sağlık kurulunun tıbbi değerlendirme ve acil koruyucu müdahale kanaatini belgelemek amacıyla hekim kontrolünde düzenlenmelidir.

NOT: Eğitim ve dokümantasyon taslağıdır; klinik ve medikolegal sorumluluk değerlendirmeyi yapan hekime aittir.
Hekim adı / Mesleki unvan / Kaşe / İmza:`;
  };

  const handleCopy = async () => {
    const text = generateReportText();
    await copyToClipboard(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-5 bg-[#0F1C2E] text-white rounded-xl border border-[#1B2A41]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-neutral-800 border border-neutral-600 text-[10px] font-mono font-bold uppercase rounded text-neutral-300">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>Eğitim &amp; Dokümantasyon Taslağı</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white">
              Epikriz &amp; Klinik Rapor Şablonları
            </h2>
            <p className="text-xs text-neutral-300 max-w-2xl">
              Poliklinik ilk muayene, kontrol epikrizi, SAFE-T intihar güvenlik planı, CLP konsültasyon ve TMK 432 tıbbi değerlendirme taslaklarını yapılandırın. Gerçek hasta kimliği veya TCKN girmeyiniz.
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-white text-black hover:bg-neutral-100 font-bold text-xs rounded-lg transition-all shrink-0 cursor-pointer shadow-xs"
          >
            {copied ? <Check className="w-4 h-4 text-[#1B2A41]" /> : <Copy className="w-4 h-4 text-neutral-900" />}
            <span>{copied ? 'Rapor Panoya Kopyalandı' : 'Epikrizi Kopyala (Ctrl+C)'}</span>
          </button>
        </div>
      </div>

      {/* Template Type Selector */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'initial_visit', label: '1. Poliklinik İlk Muayene' },
          { id: 'followup', label: '2. Kontrol & İlaç Yanıt Epikrizi' },
          { id: 'suicide_safet', label: '3. SAFE-T İntihar Güvenlik Belgesi' },
          { id: 'consultation_clp', label: '4. CLP Konsültasyon Cevap Notu' },
          { id: 'involuntary_admission', label: '5. TMK 432 İstemsiz Yatış Raporu' }
        ].map(t => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSelectedTemplate(t.id as TemplateType)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
              selectedTemplate === t.id
                ? 'bg-neutral-900 text-white border-neutral-900 shadow-xs font-bold'
                : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Quick Input Fields */}
      <div className="p-4 bg-white border border-neutral-200 rounded-xl space-y-3 shadow-xs">
        <h3 className="text-xs font-bold font-mono uppercase text-neutral-700 flex items-center gap-1.5">
          <Stethoscope className="w-4 h-4 text-neutral-800" />
          <span>Hızlı Klinik Parametreler (KVKK: Gerçek Kişisel Veri Girmeyiniz)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Hasta Kod / Baş Harfleri</label>
            <input
              type="text"
              value={patientInitials}
              onChange={(e) => setPatientInitials(e.target.value)}
              className="w-full p-2 text-xs bg-neutral-50 border border-neutral-300 rounded-lg text-neutral-900 font-mono"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Yaş & Cinsiyet</label>
            <input
              type="text"
              value={patientAgeGender}
              onChange={(e) => setPatientAgeGender(e.target.value)}
              className="w-full p-2 text-xs bg-neutral-50 border border-neutral-300 rounded-lg text-neutral-900"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-neutral-600 block mb-1">İntihar Risk Düzeyi (SAFE-T)</label>
            <select
              value={suicideRiskLevel}
              onChange={(e) => setSuicideRiskLevel(e.target.value)}
              className="w-full p-2 text-xs bg-neutral-50 border border-neutral-300 rounded-lg text-neutral-900"
            >
              <option value="Değerlendirilmedi (Hekim tarafından ayrıca değerlendirilmelidir)">Değerlendirilmedi</option>
              <option value="Düşük (Aktif plan ve niyet yok, koruyucu faktörler güçlü)">Düşük Risk</option>
              <option value="Orta (Belirli düşünceler var, niyet belirsiz, güvenlik planı yapıldı)">Orta Risk (Güvenlik Planı)</option>
              <option value="Yüksek (Aktif intihar planı ve yöntemi mevcut, yatış değerlendirmesi)">Yüksek Risk (Acil Değerlendirme)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Tanı (DSM-5 / ICD-11)</label>
            <input
              type="text"
              value={diagnosis}
              onChange={(e) => setDiagnosis(e.target.value)}
              className="w-full p-2 text-xs bg-neutral-50 border border-neutral-300 rounded-lg text-neutral-900 font-semibold"
            />
          </div>
          <div>
            <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Duygulanım / MSE Bulgusu</label>
            <input
              type="text"
              value={mseMood}
              onChange={(e) => setMseMood(e.target.value)}
              className="w-full p-2 text-xs bg-neutral-50 border border-neutral-300 rounded-lg text-neutral-900"
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Tedavi Planı & Reçete Edilen İlaç</label>
          <input
            type="text"
            value={treatmentPlan}
            onChange={(e) => setTreatmentPlan(e.target.value)}
            className="w-full p-2 text-xs bg-neutral-50 border border-neutral-300 rounded-lg text-neutral-900"
          />
        </div>

        <div>
          <label className="text-[11px] font-semibold text-neutral-600 block mb-1">Klinik Notlar / Anamnez Detayı</label>
          <textarea
            rows={2}
            value={clinicalNotes}
            onChange={(e) => setClinicalNotes(e.target.value)}
            className="w-full p-2 text-xs bg-neutral-50 border border-neutral-300 rounded-lg text-neutral-900 resize-none"
          />
        </div>
      </div>

      {/* Generated Report Preview Area */}
      <div className="border border-neutral-200 bg-white rounded-xl overflow-hidden shadow-xs">
        <div className="p-3 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between">
          <span className="text-xs font-mono font-bold text-neutral-700 uppercase flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-neutral-900" />
            <span>Epikriz Metni (HBYS / E-Nabız Formatı)</span>
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="text-xs font-bold text-neutral-900 hover:text-black flex items-center gap-1 cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-[#1B2A41]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>Kopyala</span>
          </button>
        </div>

        <pre className="p-5 text-xs font-mono text-neutral-800 whitespace-pre-wrap leading-relaxed bg-[#fbfbfd] max-h-96 overflow-y-auto select-all">
          {generateReportText()}
        </pre>
      </div>
    </div>
  );
};
