import React, { useState } from 'react';
import {
  ShieldAlert,
  ShieldCheck,
  PhoneCall,
  Printer,
  Copy,
  Check,
  AlertTriangle,
  RefreshCw,
  UserCheck,
  Home,
  Brain,
  Trash2
} from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';

const LEGACY_STORAGE_KEY = 'psychds_safety_plan';

const cloneDefaultPlan = (): SafetyPlanData => structuredClone(DEFAULT_PLAN);

function isValidSafetyPlanData(value: unknown): value is SafetyPlanData {
  if (!value || typeof value !== 'object') return false;
  const record = value as Record<string, unknown>;
  const keys: (keyof SafetyPlanData)[] = [
    'warningSigns',
    'internalCoping',
    'distractionPlacesPeople',
    'supportPeople',
    'professionalsAgencies',
    'safeEnvironment'
  ];
  return keys.every(
    key => Array.isArray(record[key]) && (record[key] as unknown[]).every(item => typeof item === 'string')
  );
}

export interface SafetyPlanData {
  warningSigns: string[];
  internalCoping: string[];
  distractionPlacesPeople: string[];
  supportPeople: string[];
  professionalsAgencies: string[];
  safeEnvironment: string[];
}

const DEFAULT_PLAN: SafetyPlanData = {
  warningSigns: [
    'İçimde aniden yükselen yoğun sıkıntı, göğüste baskı hissi',
    'Zihnimde "hiçbir şey düzelmeyecek" veya "herkese yük oluyorum" düşünceleri',
    'Kendimi odama kapatma, kimseyle konuşmak istememe',
    'Uykunun tamamen bozulması veya geceleri yoğun ajitasyon'
  ],
  internalCoping: [
    '5-4-3-2-1 Grounding tekniğiyle etrafımdaki 5 nesneye odaklanmak',
    '4-6 ritmik nefes almak (4 sn rahatça al, 6 sn yavaşça ver — nefes tutmadan)',
    'El ve yüzü serin suyla yıkamak (kardiyak/soğuk duyarlılık yoksa)',
    'Sakinleştirici enstrümantal bir müzik açıp 15 dakika dinlenmek'
  ],
  distractionPlacesPeople: [
    'Hemen evden çıkıp kalabalık bir parkta veya caddede yürümek',
    'En yakın kahve dükkanına gidip insan sesleri arasında oturmak',
    'Kardeşimi veya arkadaşımı arayıp havadan sudan konuşmak'
  ],
  supportPeople: [
    'Annem / Babam (05xx xxx xx xx)',
    'En yakın arkadaşım (05xx xxx xx xx)',
    'Eşim / Partnerim (05xx xxx xx xx)'
  ],
  professionalsAgencies: [
    '112 Acil Çağrı Merkezi (7/24 Ücretsiz Ambulans & Hayati Aciller)',
    '182 MHRS (Merkezi Hekim Randevu Sistemi)',
    '115 YEDAM (Yeşilay Bağımlılık Danışma Hattı — hayati krizlerde 112)',
    'Doktorum / Psikiyatristim (Telefon veya Hastane Kliniği)'
  ],
  safeEnvironment: [
    'Evdeki ilaçları güvenilir bir aile bireyine teslim etmek ve güvenli biçimde saklamak',
    'Zor anlarda yalnız kalmamak, güvendiğim birinin yanına gitmek',
    'Yoğun kriz anında araç veya tehlikeli alet kullanmaktan kaçınmak'
  ]
};

export const SafetyPlanBuilder: React.FC = () => {
  const [plan, setPlan] = useState<SafetyPlanData>(() => cloneDefaultPlan());

  const [hasLegacyStoredPlan, setHasLegacyStoredPlan] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && window.localStorage.getItem(LEGACY_STORAGE_KEY) !== null;
    } catch {
      return false;
    }
  });
  const [legacyStatusMessage, setLegacyStatusMessage] = useState<string | null>(null);
  const [confirmingReset, setConfirmingReset] = useState<boolean>(false);

  const [activeStep, setActiveStep] = useState<number>(0);
  const [copiedPlan, setCopiedPlan] = useState(false);

  // New item inputs
  const [newWarning, setNewWarning] = useState('');
  const [newCoping, setNewCoping] = useState('');
  const [newDistraction, setNewDistraction] = useState('');
  const [newSupport, setNewSupport] = useState('');
  const [newProfessional, setNewProfessional] = useState('');
  const [newSafeEnv, setNewSafeEnv] = useState('');

  const handleLoadLegacyPlan = () => {
    try {
      const raw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!raw) {
        setHasLegacyStoredPlan(false);
        return;
      }
      const parsed: unknown = JSON.parse(raw);
      if (isValidSafetyPlanData(parsed)) {
        setPlan(parsed);
        setLegacyStatusMessage('Önceki yerel kayıt geçici olarak belleğe yüklendi.');
      } else {
        setLegacyStatusMessage('Kayıtlı veri biçimi geçersiz; varsayılan şablon korundu.');
      }
    } catch {
      setLegacyStatusMessage('Yerel kayıt okunamadı.');
    }
  };

  const handleExportLegacyPlan = async () => {
    try {
      const raw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
      if (!raw) {
        setHasLegacyStoredPlan(false);
        return;
      }
      await copyToClipboard(raw);
      setLegacyStatusMessage('Eski yerel kayıt JSON olarak panoya kopyalandı.');
    } catch {
      setLegacyStatusMessage('Eski yerel kayıt dışa aktarılamadı.');
    }
  };

  const handleDeleteLegacyPlan = () => {
    try {
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
      setHasLegacyStoredPlan(false);
      setLegacyStatusMessage('Önceki tarayıcı yerel kaydı kalıcı olarak silindi.');
    } catch {
      setLegacyStatusMessage('Yerel kayıt silinemedi.');
    }
  };

  const handleAddItem = (section: keyof SafetyPlanData, text: string, clearFn: (s: string) => void) => {
    if (!text.trim()) return;
    setPlan(prev => ({
      ...prev,
      [section]: [...prev[section], text.trim()]
    }));
    clearFn('');
  };

  const handleRemoveItem = (section: keyof SafetyPlanData, index: number) => {
    setPlan(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const handleConfirmResetToDefault = () => {
    setPlan(cloneDefaultPlan());
    setConfirmingReset(false);
  };

  const handleCopyFormattedPlan = async () => {
    const text = `STANLEY-BROWN KİŞİSEL KRİZ & GÜVENLİK PLANI ŞABLONU
(Öz-Yardım Planlama Aracı — Profesyonel Değerlendirme Yerine Geçmez)

1. BENİM ERKEN UYARI İŞARETLERİM:
${plan.warningSigns.map((w, i) => `  ${i + 1}. ${w}`).join('\n')}

2. KENDİ BAŞIMA YAPABİLECEĞİM İÇSEL BAŞ ETME & GROUNDING:
${plan.internalCoping.map((c, i) => `  ${i + 1}. ${c}`).join('\n')}

3. ZİHNİMİ DAĞITACAK GÜVENLİ ORTAMLAR & SOSYAL KİŞİLER:
${plan.distractionPlacesPeople.map((d, i) => `  ${i + 1}. ${d}`).join('\n')}

4. ZOR DURUMDA DESTEK İSTEYEBİLECEĞİM GÜVENDİĞİM YAKINLARIM:
${plan.supportPeople.map((s, i) => `  ${i + 1}. ${s}`).join('\n')}

5. ARAYABİLECEĞİM RESMİ HATLAR:
${plan.professionalsAgencies.map((p, i) => `  ${i + 1}. ${p}`).join('\n')}

6. ORTAMI GÜVENLİ HALE GETİRME ADIMLARI:
${plan.safeEnvironment.map((se, i) => `  ${i + 1}. ${se}`).join('\n')}

*Uyarı: Bu plan klinik bir tanı veya acil müdahale yerine geçmez. Kendinize zarar verme riski varsa vakit kaybetmeden 112'yi arayınız veya en yakın acil servise başvurunuz.`;

    await copyToClipboard(text);
    setCopiedPlan(true);
    setTimeout(() => setCopiedPlan(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const stepsMeta = [
    { id: 'warningSigns', label: '1. Erken Uyarı İşaretleri', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
    { id: 'internalCoping', label: '2. İçsel Baş Etme Yolları', icon: <Brain className="w-3.5 h-3.5" /> },
    { id: 'distractionPlacesPeople', label: '3. Güvenli Ortamlar', icon: <Home className="w-3.5 h-3.5" /> },
    { id: 'supportPeople', label: '4. Destek Yakınlarım', icon: <UserCheck className="w-3.5 h-3.5" /> },
    { id: 'professionalsAgencies', label: '5. Profesyonel Acil Hatlar', icon: <PhoneCall className="w-3.5 h-3.5" /> },
    { id: 'safeEnvironment', label: '6. Çevre Güvenliği', icon: <ShieldAlert className="w-3.5 h-3.5" /> }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white border border-neutral-200 p-5 rounded-xl shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
              <ShieldCheck className="w-4 h-4 text-[#1B2A41]" />
              <span>Kriz Müdahale • Stanley-Brown Güvenlik & Eylem Planı</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-neutral-900 mt-1">
              Kişisel Acil Güvenlik & Baş Etme Planı Oluşturucu
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 max-w-3xl leading-relaxed">
              Dünya Sağlık Örgütü ve APA tarafından uluslararası kriz müdahale standardı kabul edilen Stanley-Brown Güvenlik Planı. 
              Zorlandığınız anlarda ne yapacağınızı önceden adım adım belirleyin; cihazınıza kaydedin, yazdırın veya cebinizde taşıyın.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2 shrink-0 self-start md:self-auto">
            <button
              type="button"
              onClick={handleCopyFormattedPlan}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-neutral-900 text-white hover:bg-black text-xs font-bold rounded-lg transition-colors cursor-pointer shadow-xs"
            >
              {copiedPlan ? <Check className="w-3.5 h-3.5 text-[#AAB7C4]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedPlan ? 'Kopyalandı!' : 'Planı Kopyala'}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Yazdır</span>
            </button>

            {confirmingReset ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleConfirmResetToDefault}
                  className="px-2.5 py-1.5 bg-rose-700 hover:bg-rose-800 text-white text-xs font-bold rounded-lg cursor-pointer"
                >
                  Sıfırla
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmingReset(false)}
                  className="px-2 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-medium rounded-lg cursor-pointer"
                >
                  Vazgeç
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="p-1.5 text-neutral-500 hover:text-neutral-900 rounded-md cursor-pointer"
                title="Varsayılana Sıfırla"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Shared-device privacy & legacy localStorage cleanup notice */}
        {(hasLegacyStoredPlan || legacyStatusMessage) && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-950 space-y-2">
            {hasLegacyStoredPlan ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p>
                  Bu tarayıcıda daha önceki bir oturumdan kalma düz metin yerel güvenlik planı kaydı tespit edildi. Gizlilik nedeniyle otomatik yüklenmedi.
                </p>
                <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleLoadLegacyPlan}
                    className="px-2.5 py-1 bg-white border border-amber-300 hover:bg-amber-100 rounded-md font-semibold cursor-pointer"
                  >
                    Yükle
                  </button>
                  <button
                    type="button"
                    onClick={handleExportLegacyPlan}
                    className="px-2.5 py-1 bg-white border border-amber-300 hover:bg-amber-100 rounded-md font-semibold cursor-pointer"
                  >
                    Dışa Aktar
                  </button>
                  <button
                    type="button"
                    onClick={handleDeleteLegacyPlan}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-rose-700 hover:bg-rose-800 text-white rounded-md font-semibold cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>Kalıcı Sil</span>
                  </button>
                </div>
              </div>
            ) : null}
            {legacyStatusMessage && (
              <p className="font-medium text-amber-900">{legacyStatusMessage}</p>
            )}
          </div>
        )}

        {/* 6 Step Navigation Tabs (Compact & Wrapped) */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-neutral-100">
          {stepsMeta.map((step, idx) => (
            <button
              key={step.id}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md border transition-all cursor-pointer whitespace-nowrap select-none shadow-2xs ${
                activeStep === idx
                  ? 'bg-neutral-900 text-white border-neutral-900 shadow-xs'
                  : 'bg-neutral-50 hover:bg-neutral-900 text-neutral-700 hover:text-white border-neutral-200 hover:border-neutral-900'
              }`}
            >
              {step.icon}
              <span>{step.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Active Step Content Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Step Editor (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* STEP 1: Warning Signs */}
          {activeStep === 0 && (
            <div className="bg-white border border-neutral-200 p-5 rounded-xl shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-700 font-mono uppercase">
                <AlertTriangle className="w-4 h-4 text-amber-600" />
                <span>Adım 1: Benim Erken Uyarı İşaretlerim</span>
              </div>
              <p className="text-xs text-neutral-600">
                Kriz anı aniden patlamaz; önceden bedeninizde ve düşüncelerinizde uyarı sinyalleri verir. Sizi zorlayan tipik düşünce ve hisler nelerdir?
              </p>

              <div className="space-y-2">
                {plan.warningSigns.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-xs">
                    <span className="text-neutral-800">{item}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem('warningSigns', idx)}
                      className="text-neutral-400 hover:text-rose-600 font-bold ml-2 cursor-pointer text-sm"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              {/* Add Input */}
              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={newWarning}
                  onChange={(e) => setNewWarning(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddItem('warningSigns', newWarning, setNewWarning)}
                  placeholder="Yeni bir erken uyarı sinyali ekleyin..."
                  className="flex-1 p-2 bg-neutral-50 border border-neutral-300 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-neutral-900"
                />
                <button
                  type="button"
                  onClick={() => handleAddItem('warningSigns', newWarning, setNewWarning)}
                  className="px-3 py-2 bg-neutral-900 text-white text-xs font-bold rounded-lg hover:bg-black cursor-pointer"
                >
                  Ekle
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Internal Coping */}
          {activeStep === 1 && (
            <div className="bg-white border border-neutral-200 p-5 rounded-xl shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 font-mono uppercase">
                <Brain className="w-4 h-4 text-neutral-800" />
                <span>Adım 2: Kendi Başıma Yapabileceğim Baş Etme & Grounding</span>
              </div>
              <p className="text-xs text-neutral-600">
                Kimseye ihtiyaç duymadan, kendi başınıza yapabileceğiniz ve bedeninizi yatıştıran somut fiziksel/zihinsel egzersizler.
              </p>

              <div className="space-y-2">
                {plan.internalCoping.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-xs">
                    <span className="text-neutral-800">{item}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem('internalCoping', idx)}
                      className="text-neutral-400 hover:text-rose-600 font-bold ml-2 cursor-pointer text-sm"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={newCoping}
                  onChange={(e) => setNewCoping(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddItem('internalCoping', newCoping, setNewCoping)}
                  placeholder="Yeni bir sakinleşme/grounding yolu ekleyin..."
                  className="flex-1 p-2 bg-neutral-50 border border-neutral-300 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-neutral-900"
                />
                <button
                  type="button"
                  onClick={() => handleAddItem('internalCoping', newCoping, setNewCoping)}
                  className="px-3 py-2 bg-neutral-900 text-white text-xs font-bold rounded-lg hover:bg-black cursor-pointer"
                >
                  Ekle
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Distraction Places & People */}
          {activeStep === 2 && (
            <div className="bg-white border border-neutral-200 p-5 rounded-xl shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 font-mono uppercase">
                <Home className="w-4 h-4 text-neutral-800" />
                <span>Adım 3: Zihnimi Dağıtacak Güvenli Ortamlar & Sosyal Alanlar</span>
              </div>
              <p className="text-xs text-neutral-600">
                Krizi konuşmak zorunda olmadan, sadece varlığıyla zihninizi dağıtacak mekanlar (park, kütüphane, kafe) ve kişiler.
              </p>

              <div className="space-y-2">
                {plan.distractionPlacesPeople.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-xs">
                    <span className="text-neutral-800">{item}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem('distractionPlacesPeople', idx)}
                      className="text-neutral-400 hover:text-rose-600 font-bold ml-2 cursor-pointer text-sm"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={newDistraction}
                  onChange={(e) => setNewDistraction(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddItem('distractionPlacesPeople', newDistraction, setNewDistraction)}
                  placeholder="Gidebileceğiniz bir yer veya arayabileceğiniz birini ekleyin..."
                  className="flex-1 p-2 bg-neutral-50 border border-neutral-300 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-neutral-900"
                />
                <button
                  type="button"
                  onClick={() => handleAddItem('distractionPlacesPeople', newDistraction, setNewDistraction)}
                  className="px-3 py-2 bg-neutral-900 text-white text-xs font-bold rounded-lg hover:bg-black cursor-pointer"
                >
                  Ekle
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Support People */}
          {activeStep === 3 && (
            <div className="bg-white border border-neutral-200 p-5 rounded-xl shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 font-mono uppercase">
                <UserCheck className="w-4 h-4 text-neutral-800" />
                <span>Adım 4: Açıkça Yardım İsteyebileceğim Güvendiğim Yakınlarım</span>
              </div>
              <p className="text-xs text-neutral-600">
                Kriz anında "Şu an çok zorlanıyorum, desteğe ihtiyacım var" diyebileceğiniz ve sizi yargılamadan dinleyecek kişiler ve numaraları.
              </p>

              <div className="space-y-2">
                {plan.supportPeople.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-xs">
                    <span className="text-neutral-800">{item}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem('supportPeople', idx)}
                      className="text-neutral-400 hover:text-rose-600 font-bold ml-2 cursor-pointer text-sm"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={newSupport}
                  onChange={(e) => setNewSupport(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddItem('supportPeople', newSupport, setNewSupport)}
                  placeholder="İsim ve telefon numarası ekleyin (Örn: Abim - 0532...)..."
                  className="flex-1 p-2 bg-neutral-50 border border-neutral-300 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-neutral-900"
                />
                <button
                  type="button"
                  onClick={() => handleAddItem('supportPeople', newSupport, setNewSupport)}
                  className="px-3 py-2 bg-neutral-900 text-white text-xs font-bold rounded-lg hover:bg-black cursor-pointer"
                >
                  Ekle
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: Professional Agencies */}
          {activeStep === 4 && (
            <div className="bg-white border border-neutral-200 p-5 rounded-xl shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-rose-700 font-mono uppercase">
                <PhoneCall className="w-4 h-4 text-rose-600" />
                <span>Adım 5: Başvurabileceğim Profesyonel ve Resmi Hatlar</span>
              </div>
              <p className="text-xs text-neutral-600">
                Hayati tehlikede 112 7/24 acil hattır; bağımlılık danışmanlığı için 115 YEDAM (çalışma saatleri teyit edilmelidir) ve randevu için 182 MHRS kullanılabilir.
              </p>

              <div className="space-y-2">
                {plan.professionalsAgencies.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-xs">
                    <span className="text-neutral-800">{item}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem('professionalsAgencies', idx)}
                      className="text-neutral-400 hover:text-rose-600 font-bold ml-2 cursor-pointer text-sm"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={newProfessional}
                  onChange={(e) => setNewProfessional(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddItem('professionalsAgencies', newProfessional, setNewProfessional)}
                  placeholder="Kurum adı veya klinik telefon ekleyin..."
                  className="flex-1 p-2 bg-neutral-50 border border-neutral-300 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-neutral-900"
                />
                <button
                  type="button"
                  onClick={() => handleAddItem('professionalsAgencies', newProfessional, setNewProfessional)}
                  className="px-3 py-2 bg-neutral-900 text-white text-xs font-bold rounded-lg hover:bg-black cursor-pointer"
                >
                  Ekle
                </button>
              </div>
            </div>
          )}

          {/* STEP 6: Safe Environment */}
          {activeStep === 5 && (
            <div className="bg-white border border-neutral-200 p-5 rounded-xl shadow-xs space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 font-mono uppercase">
                <ShieldAlert className="w-4 h-4 text-neutral-800" />
                <span>Adım 6: Ortamı ve Çevremi Güvenli Hale Getirme</span>
              </div>
              <p className="text-xs text-neutral-600">
                Kriz anında kendine zarar verme riskini azaltmak için fiziksel ortamı emniyete alma adımları (tam koruma sağlamaz, profesyonel yardım ile birlikte uygulanmalıdır).
              </p>

              <div className="space-y-2">
                {plan.safeEnvironment.map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 bg-neutral-50 border border-neutral-200 rounded-lg text-xs">
                    <span className="text-neutral-800">{item}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveItem('safeEnvironment', idx)}
                      className="text-neutral-400 hover:text-rose-600 font-bold ml-2 cursor-pointer text-sm"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 pt-2">
                <input
                  type="text"
                  value={newSafeEnv}
                  onChange={(e) => setNewSafeEnv(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAddItem('safeEnvironment', newSafeEnv, setNewSafeEnv)}
                  placeholder="Güvenlik adımı ekleyin (Örn: İlaçları kilit altına almak)..."
                  className="flex-1 p-2 bg-neutral-50 border border-neutral-300 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-neutral-900"
                />
                <button
                  type="button"
                  onClick={() => handleAddItem('safeEnvironment', newSafeEnv, setNewSafeEnv)}
                  className="px-3 py-2 bg-neutral-900 text-white text-xs font-bold rounded-lg hover:bg-black cursor-pointer"
                >
                  Ekle
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Live Formatted Wallet / Pocket Card Preview (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-[#0F1C2E] text-white p-5 rounded-xl border border-[#1B2A41] space-y-4 print:bg-white print:text-black">
            <div className="flex items-center justify-between border-b border-[#1B2A41] pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#AAB7C4]" />
                <span className="font-bold text-xs uppercase font-mono tracking-wider">
                  Cepte Taşıma Kartı Önizleme
                </span>
              </div>
              <span className="text-[10px] text-neutral-400 font-mono">
                Yalnızca Geçici Oturum Belleği
              </span>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <span className="text-[10px] font-bold font-mono text-amber-400 uppercase block">
                  1. Uyarı Sinyallerim:
                </span>
                <p className="text-neutral-300 line-clamp-2 mt-0.5">
                  {plan.warningSigns.join(' • ') || 'Belirtilmedi'}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold font-mono text-[#AAB7C4] uppercase block">
                  2. Kendi Başıma Baş Etme:
                </span>
                <p className="text-neutral-300 line-clamp-2 mt-0.5">
                  {plan.internalCoping.join(' • ') || 'Belirtilmedi'}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold font-mono text-blue-400 uppercase block">
                  3. Güvenli Yerler:
                </span>
                <p className="text-neutral-300 line-clamp-2 mt-0.5">
                  {plan.distractionPlacesPeople.join(' • ') || 'Belirtilmedi'}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold font-mono text-purple-400 uppercase block">
                  4. Destek Yakınlarım:
                </span>
                <p className="text-neutral-300 line-clamp-2 mt-0.5">
                  {plan.supportPeople.join(' • ') || 'Belirtilmedi'}
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold font-mono text-rose-400 uppercase block">
                  5. Resmi Hatlar:
                </span>
                <p className="text-neutral-300 font-bold mt-0.5">
                  112 Acil (7/24) • 182 MHRS • 115 YEDAM (Bağımlılık)
                </p>
              </div>

              <div>
                <span className="text-[10px] font-bold font-mono text-neutral-400 uppercase block">
                  6. Ortam Güvenliği:
                </span>
                <p className="text-neutral-300 line-clamp-2 mt-0.5">
                  {plan.safeEnvironment.join(' • ') || 'Belirtilmedi'}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-neutral-800 text-[10px] text-neutral-400 leading-tight">
              Not: Gizliliğiniz için bu araç girdilerinizi tarayıcı deposuna otomatik kaydetmez; ortak cihazlarda panoya kopyalama ve yazdırma işlemlerinde dikkatli olunuz. Tıbbi müdahale yerine geçmez; acil riskte 112&apos;yi arayınız.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
