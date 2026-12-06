import React, { useState } from 'react';
import {
  AlertTriangle,
  Copy,
  Check,
  Calendar,
  Sparkles,
  Info,
  ShieldAlert
} from 'lucide-react';
import { copyToClipboard } from '../utils/clipboard';

interface SwitchDrug {
  id: string;
  name: string;
  class: 'SSRI' | 'SNRI' | 'NDRI' | 'NaSSA' | 'Multimodal' | 'RIMA' | 'IRREVERSIBLE_MAOI' | 'Antipsikotik';
  halfLife: string;
  cypMajor: string;
  defaultDoses: number[];
  unit: string;
}

const SWITCH_DRUGS: SwitchDrug[] = [
  { id: 'escitalopram', name: 'Essitalopram', class: 'SSRI', halfLife: '27–32 saat', cypMajor: 'CYP2C19, CYP3A4', defaultDoses: [5, 10, 15, 20], unit: 'mg' },
  { id: 'sertraline', name: 'Sertralin', class: 'SSRI', halfLife: '~26 saat', cypMajor: 'CYP2B6, CYP2C19', defaultDoses: [25, 50, 100, 150, 200], unit: 'mg' },
  { id: 'fluoxetine', name: 'Fluoksetin', class: 'SSRI', halfLife: 'Norfluoksetin ile 7–15 gün (Çok Uzun)', cypMajor: 'Güçlü CYP2D6 inhibitörü', defaultDoses: [20, 40, 60], unit: 'mg' },
  { id: 'paroxetine', name: 'Paroksetin', class: 'SSRI', halfLife: '~21 saat (Yüksek kesilme riski)', cypMajor: 'Güçlü CYP2D6 inhibitörü', defaultDoses: [10, 20, 30, 40], unit: 'mg' },
  { id: 'citalopram', name: 'Sitalopram', class: 'SSRI', halfLife: '~36 saat', cypMajor: 'CYP2C19 (Doza bağlı QTc)', defaultDoses: [10, 20, 40], unit: 'mg' },
  { id: 'venlafaxine', name: 'Venlafaksin XR', class: 'SNRI', halfLife: 'ODV ile ~11 saat (Yüksek kesilme riski)', cypMajor: 'CYP2D6', defaultDoses: [37.5, 75, 150, 225], unit: 'mg' },
  { id: 'duloxetine', name: 'Duloksetin', class: 'SNRI', halfLife: '~12 saat', cypMajor: 'CYP1A2, CYP2D6', defaultDoses: [30, 60, 90, 120], unit: 'mg' },
  { id: 'vortioxetine', name: 'Vortioksetin', class: 'Multimodal', halfLife: '~66 saat', cypMajor: 'CYP2D6', defaultDoses: [5, 10, 15, 20], unit: 'mg' },
  { id: 'bupropion', name: 'Bupropion XL', class: 'NDRI', halfLife: '~21 saat', cypMajor: 'CYP2B6 (Güçlü CYP2D6 inh.)', defaultDoses: [150, 300], unit: 'mg' },
  { id: 'mirtazapine', name: 'Mirtazapin', class: 'NaSSA', halfLife: '20–40 saat', cypMajor: 'CYP2D6, CYP3A4, CYP1A2', defaultDoses: [15, 30, 45], unit: 'mg' },
  { id: 'moclobemide', name: 'Moklobemid (RIMA)', class: 'RIMA', halfLife: '1–2 saat (Reversibl MAO-A)', cypMajor: 'CYP2C19', defaultDoses: [150, 300, 600], unit: 'mg' },
  { id: 'irreversible_maoi', name: 'İrreversibl MAOI (Fenelzin / Tranilsipromin)', class: 'IRREVERSIBLE_MAOI', halfLife: 'Enzim yenilenmesi ~14 gün', cypMajor: 'İrreversibl MAO-A/B', defaultDoses: [30, 45, 60], unit: 'mg' },
  { id: 'aripiprazole', name: 'Aripiprazol', class: 'Antipsikotik', halfLife: '~75 saat (Parsiyel Agonist)', cypMajor: 'CYP2D6, CYP3A4', defaultDoses: [5, 10, 15, 20, 30], unit: 'mg' },
  { id: 'olanzapine', name: 'Olanzapin', class: 'Antipsikotik', halfLife: '~30 saat', cypMajor: 'CYP1A2', defaultDoses: [5, 10, 15, 20], unit: 'mg' },
  { id: 'quetiapine', name: 'Ketiapin', class: 'Antipsikotik', halfLife: '~7 saat', cypMajor: 'CYP3A4', defaultDoses: [50, 100, 200, 300, 600], unit: 'mg' },
  { id: 'risperidone', name: 'Risperidon', class: 'Antipsikotik', halfLife: '~24 saat (9-OH ile)', cypMajor: 'CYP2D6', defaultDoses: [1, 2, 3, 4, 6], unit: 'mg' },
  { id: 'clozapine', name: 'Klozapin', class: 'Antipsikotik', halfLife: '~12 saat (Rebound riski)', cypMajor: 'CYP1A2', defaultDoses: [100, 200, 300, 450], unit: 'mg' }
];

export const CrossTitrationEngine: React.FC = () => {
  const [fromDrugId, setFromDrugId] = useState<string>('escitalopram');
  const [toDrugId, setToDrugId] = useState<string>('duloxetine');
  const [fromDose, setFromDose] = useState<number>(20);
  const [toDose, setToDose] = useState<number>(60);
  const [clinicalUncertainty, setClinicalUncertainty] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const fromDrug = SWITCH_DRUGS.find((d) => d.id === fromDrugId) || SWITCH_DRUGS[0];
  const toDrug = SWITCH_DRUGS.find((d) => d.id === toDrugId) || SWITCH_DRUGS[1];

  const getSwitchStrategy = () => {
    const isFromAP = fromDrug.class === 'Antipsikotik';
    const isToAP = toDrug.class === 'Antipsikotik';

    // 0. Blocker: Same drug or missing/uncertain context or cross-class AP <-> AD replacement
    if (fromDrug.id === toDrug.id) {
      return {
        blocked: true,
        method: 'Aynı Ajan Seçildi',
        riskLevel: 'Bilgi',
        danger: 'Geçiş çerçevesi oluşturmak için farklı iki etken madde seçiniz.',
        steps: []
      };
    }

    if (clinicalUncertainty || (isFromAP !== isToAP) || fromDrug.id === 'clozapine' || toDrug.id === 'clozapine') {
      return {
        blocked: true,
        method: 'Kişiselleştirilmiş klinik değerlendirme gereklidir',
        riskLevel: 'Kritik Kırmızı Alarm — Otomatik Plan Devre Dışı',
        danger:
          fromDrug.id === 'clozapine' || toDrug.id === 'clozapine'
            ? 'Klozapin geçişlerinde rebound psikoz, kolinerjik rebound, miyokardit/agranülositoz izlemi ve >=48 saat ara sonrası yeniden titrasyon zorunluluğu nedeniyle otomatik şema üretilmez. Uzman psikiyatri protokolü gerekir.'
            : isFromAP !== isToAP
            ? 'Antipsikotik ile antidepresan birbirinin doğrudan farmakolojik alternatifi değildir; otomatik çapraz titrasyon engellenmiştir. Kişiselleştirilmiş klinik değerlendirme gereklidir.'
            : 'Ek tıbbi/farmakokinetik risk veya belirsizlik işaretlendiği için otomatik doz takvimi devre dışı bırakılmıştır. Kişiselleştirilmiş klinik değerlendirme gereklidir.',
        steps: []
      };
    }

    // 1. Irreversible MAOI Rules (distinct from RIMA)
    if (fromDrug.class === 'IRREVERSIBLE_MAOI' || toDrug.class === 'IRREVERSIBLE_MAOI') {
      if (fromDrug.id === 'fluoxetine' && toDrug.class === 'IRREVERSIBLE_MAOI') {
        return {
          blocked: false,
          method: 'Zorunlu Uzun Yıkama (Wash-out >= 5–6 Hafta)',
          riskLevel: 'Kritik Kırmızı Alarm',
          danger: 'Fluoksetin aktif metaboliti (norfluoksetin) nedeniyle irreversibl MAOI başlanmadan önce EN AZ 5–6 HAFTA tam arınma zorunludur.',
          steps: [
            { period: '1. Faz', drugA: 'Fluoksetin kesilir', drugB: '0 mg (Başlanmaz)', note: 'Fluoksetin sonlandırılır.' },
            { period: 'En az 5–6 Hafta', drugA: '0 mg', drugB: '0 mg', note: 'Norfluoksetin temizlenmesi beklenir.' },
            { period: 'Uzman Onayı Sonrası', drugA: '0 mg', drugB: 'Düşük başlangıç dozu', note: 'Diyet ve etkileşim önlemleriyle başlanır.' }
          ]
        };
      }
      if (toDrug.class === 'IRREVERSIBLE_MAOI') {
        return {
          blocked: false,
          method: 'Zorunlu Taper + En Az 14 Gün Wash-out',
          riskLevel: 'Kritik Kırmızı Alarm',
          danger: 'Serotonerjik ilaç kesildikten sonra irreversibl MAOI öncesi en az 14 gün (uzun yarı ömürlü vortioksetinde 2–3 hafta) arınma gerekir.',
          steps: [
            { period: '1. Faz (Taper)', drugA: 'Kademeli azaltılıp kesilir', drugB: '0 mg', note: 'Kesilme sendromu önlenerek sonlandırılır.' },
            { period: 'En az 14 Gün', drugA: '0 mg', drugB: '0 mg', note: 'Tam wash-out beklenir.' },
            { period: 'Sonraki Faz', drugA: '0 mg', drugB: 'Düşük başlangıç dozu', note: 'Hekim gözetiminde başlanır.' }
          ]
        };
      }
      return {
        blocked: false,
        method: 'İrreversibl MAOI Kesimi + En Az 14 Gün Wash-out',
        riskLevel: 'Kritik Kırmızı Alarm',
        danger: 'İrreversibl MAOI kesildikten sonra yeni MAO enzimi sentezi için en az 14 gün beklenmeden serotonerjik ilaç başlanamaz.',
        steps: [
          { period: '1. Faz', drugA: 'MAOI kesilir', drugB: '0 mg', note: 'Hekim planıyla sonlandırılır.' },
          { period: 'En az 14 Gün', drugA: '0 mg', drugB: '0 mg', note: 'Enzim yenilenmesi beklenir.' },
          { period: '15. Gün+', drugA: '0 mg', drugB: `${toDrug.defaultDoses[0]} ${toDrug.unit}`, note: 'Düşük dozla başlanıp izlenir.' }
        ]
      };
    }

    // 2. RIMA (Moclobemide) Rules
    if (fromDrug.class === 'RIMA' || toDrug.class === 'RIMA') {
      if (fromDrug.class === 'RIMA') {
        return {
          blocked: false,
          method: 'Kısa Yıkama Süresi (24–48 Saat — RIMA)',
          riskLevel: 'Yüksek Dikkat',
          danger: 'Moklobemid reversibl MAO-A inhibitörüdür; kesildikten 24–48 saat sonra yeni ilaca düşük dozla başlanabilir (irreversibl MAOI ile karıştırılmamalıdır).',
          steps: [
            { period: '1. Gün', drugA: 'Kesilir', drugB: '0 mg', note: 'Moklobemid son dozu alınır.' },
            { period: '24–48 Saat', drugA: '0 mg', drugB: '0 mg', note: 'Kısa yıkama süresi.' },
            { period: 'Sonraki Gün+', drugA: '0 mg', drugB: `${toDrug.defaultDoses[0]} ${toDrug.unit}/gün`, note: 'Düşük dozla başlanarak toleransa göre titre edilir.' }
          ]
        };
      }
      const washoutNote = fromDrug.id === 'fluoxetine' ? 'En az 5 hafta' : fromDrug.id === 'vortioxetine' ? 'En az 2 hafta' : '4–7 gün (5 yarı ömür)';
      return {
        blocked: false,
        method: `Kes ve ${washoutNote} Wash-out Sonrası Moklobemid Başla`,
        riskLevel: 'Kritik Dikkat',
        danger: 'Serotonerjik ilaçtan moklobemide geçerken çapraz titrasyon yapılmaz; ilacın temizlenmesi için ajana özgü wash-out gerekir.',
        steps: [
          { period: '1. Faz', drugA: 'Kademeli azaltılıp kesilir', drugB: '0 mg', note: 'Fluoksetin hariç hızlı kesilme belirtileri izlenir.' },
          { period: washoutNote, drugA: '0 mg', drugB: '0 mg', note: 'NHS SPS wash-out dönemi.' },
          { period: 'Arınma Sonrası', drugA: '0 mg', drugB: '150 mg/gün ile başlangıç', note: 'Klinik yanıta göre ayarlanır.' }
        ]
      };
    }

    // 3. Fluoxetine -> other AD (NHS SPS: wait 4-7 days, start low dose)
    if (fromDrug.id === 'fluoxetine') {
      return {
        blocked: false,
        method: 'Fluoksetini Kes -> 4–7 Gün Bekle -> Düşük Doz Başla (NHS SPS)',
        riskLevel: 'Farmakokinetik & CYP2D6 İzlemi',
        danger: 'Fluoksetin ve aktif metaboliti norfluoksetin 5 haftaya kadar vücutta kalır ve CYP2D6 enzimini inhibe eder. 2. gün tam doz başlanmaz; 4–7 gün beklendikten sonra yeni ilaca düşük dozla başlanır.',
        steps: [
          { period: '1. Gün', drugA: 'Fluoksetin kesilir', drugB: '0 mg', note: 'Uzun yarı ömür nedeniyle genellikle kendi kendine azalır.' },
          { period: '4–7. Gün Sonrası', drugA: '0 mg (Aktif metabolit devam eder)', drugB: `${toDrug.defaultDoses[0]} ${toDrug.unit}/gün (Düşük başlangıç)`, note: 'Serotonerjik etki ve CYP2D6 inhibisyonu (özellikle vortioksetinde maks 10 mg!) gözetilerek başlanır.' },
          { period: '2–5. Hafta+', drugA: '0 mg', drugB: `Klinik toleransa göre <= ${toDose} ${toDrug.unit}/gün`, note: 'Yavaş titrasyon ve serotonerjik izlem yapılır.' }
        ]
      };
    }

    // 4. Paroxetine / Venlafaxine (NO rigid 12-day template)
    if (fromDrug.id === 'paroxetine' || fromDrug.id === 'venlafaxine') {
      return {
        blocked: false,
        method: 'Bireyselleştirilmiş Yavaş Çapraz Titrasyon (Sabit Süre Yok)',
        riskLevel: 'Yüksek Kesilme / Yoksunluk Riski',
        danger: `${fromDrug.name} yüksek kesilme sendromu riski taşır. Sabit 12–14 günlük şema evrensel değildir; doz azaltım hızı hastanın kesilme belirtilerine göre haftalara veya aylara yayılmalıdır.`,
        steps: [
          { period: 'Faz 1 (Başlangıç)', drugA: 'Kademeli azaltım başlatılır', drugB: `${toDrug.defaultDoses[0]} ${toDrug.unit}/gün`, note: 'Düşük başlangıç dozu eklenir (paroksetinde güçlü CYP2D6 inhibisyonu unutulmaz).' },
          { period: 'Faz 2 (İzlem Odaklı)', drugA: 'Toleransa göre basamaklı azaltım', drugB: 'Serotonerjik yan etki yoksa yavaş artış', note: 'FINISH belirtileri gelişirse azaltma hızı duraklatılır veya yavaşlatılır.' },
          { period: 'Faz 3 (Tamamlama)', drugA: '0 mg (Tam kesim)', drugB: `${toDose} ${toDrug.unit}/gün hedef aralık`, note: 'Yalnızca hedef tedaviyle devam edilir.' }
        ]
      };
    }

    // 5. Same Class SSRI -> SSRI
    if (fromDrug.class === 'SSRI' && toDrug.class === 'SSRI') {
      return {
        blocked: false,
        method: 'Doğrudan Değişim (Düşük Doz) veya Kısa Çapraz Titrasyon (Yüksek Doz)',
        riskLevel: 'Orta Dikkat',
        danger: 'Düşük-orta dozlarda ertesi gün değişim veya yüksek dozlarda 1–2 haftalık kademeli çapraz geçiş tercih edilir (NHS SPS). Sitalopram/essitalopramda QTc izlemi dikkate alınır.',
        steps: [
          { period: 'Faz 1', drugA: `~${Math.round(fromDose * 0.5)} ${fromDrug.unit}/gün veya kesim`, drugB: `${toDrug.defaultDoses[0]} ${toDrug.unit}/gün`, note: 'Hasta toleransına ve başlangıç dozuna göre seçim yapılır.' },
          { period: 'Faz 2 (1–2 Hafta)', drugA: '0 mg (Kesilir)', drugB: `${toDose} ${toDrug.unit}/gün yönünde titre edilir`, note: 'Kesilme ve serotonerjik belirtiler takip edilir.' }
        ]
      };
    }

    // 6. Antipsychotic -> Antipsychotic
    if (isFromAP && isToAP) {
      const isToPartial = toDrug.id === 'aripiprazole';
      return {
        blocked: false,
        method: isToPartial ? 'Yavaş Çapraz Titrasyon (Parsiyel Agonist Koruması)' : 'Bireyselleştirilmiş Çapraz Titrasyon',
        riskLevel: 'Orta–Yüksek Klinik Takip',
        danger: isToPartial
          ? 'Aripiprazol yüksek afiniteli D2 parsiyel agonisti olduğundan önceki antipsikotik erken kesilirse rebound psikoz, ajitasyon veya akatizi görülebilir.'
          : 'Ketiapin/olanzapin kesilirken kolinerjik ve antihistaminerjik rebound gelişebilir; çakışma sürecinde toplam QTc, sedasyon ve ortostatik hipotansiyon izlenmelidir.',
        steps: [
          { period: 'Faz 1 (Stabilizasyon)', drugA: `${fromDose} ${fromDrug.unit}/gün sürdürülür`, drugB: `${toDrug.defaultDoses[0]} ${toDrug.unit}/gün eklenir`, note: 'Yeni antipsikotik düşük dozda başlanır.' },
          { period: 'Faz 2 (Çapraz Azaltma)', drugA: 'Yanıta ve yan etkiye göre kademeli azaltılır', drugB: 'Yavaş titre edilir', note: 'Genellikle 2–4+ haftaya yayılır; nüks/EPS izlenir.' },
          { period: 'Faz 3 (Tamamlama)', drugA: '0 mg', drugB: `${toDose} ${toDrug.unit}/gün`, note: 'Semptom ve metabolik/EKG takibi yapılır.' }
        ]
      };
    }

    // 7. Mapped Mixed Antidepressant Cross-Taper (No blind fixed 9-day math)
    return {
      blocked: false,
      method: 'Bireyselleştirilmiş Kademeli Çapraz Titrasyon Çerçevesi',
      riskLevel: 'Standart Klinik İzlem',
      danger: 'Farklı sınıflar arası geçişlerde otomatik 9 günlük sabit şema kullanılmaz; geçiş süresi yarı ömür, CYP etkileşimleri (örn. bupropion CYP2D6 inh.), nöbet eşiği ve kesilme belirtilerine göre bireyselleştirilir.',
      steps: [
        { period: 'Faz 1', drugA: 'Mevcut doz kademeli azaltılmaya başlanır', drugB: `${toDrug.defaultDoses[0]} ${toDrug.unit}/gün (Düşük başlangıç)`, note: 'Tolerabilite izlenir.' },
        { period: 'Faz 2', drugA: 'Toleransa göre azaltılıp sonlandırılır', drugB: `Kademeli artış -> hedef ${toDose} ${toDrug.unit}/gün`, note: 'Serotonerjik belirti/kesilme semptomu olursa yavaşlatılır.' }
      ]
    };
  };

  const plan = getSwitchStrategy();

  const handleCopySchedule = async () => {
    if (plan.blocked) return;
    const text =
      `=== PSİKİYATRİK İLAÇ GEÇİŞ ÇERÇEVESİ (EĞİTSEL/KARAR DESTEĞİ) ===\n` +
      `Mevcut İlaç: ${fromDrug.name} (${fromDose} ${fromDrug.unit})\n` +
      `Hedef İlaç: ${toDrug.name} (${toDose} ${toDrug.unit})\n` +
      `Strateji: ${plan.method}\n` +
      `Risk: ${plan.riskLevel}\n\n` +
      `KLİNİK UYARI:\n${plan.danger}\n\n` +
      `FAZLAR:\n` +
      plan.steps.map((s) => `[${s.period}] ${fromDrug.name}: ${s.drugA} | ${toDrug.name}: ${s.drugB} (${s.note})`).join('\n') +
      `\n\nKaynak: NHS SPS / Maudsley / NICE\nNOT: İlaç geçişleri ve doz azaltımı bireyselleştirilmiş hekim gözetimi gerektirir; hekim doğrulaması olmadan uygulanmamalıdır.`;

    await copyToClipboard(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="p-5 bg-[#0F1C2E] text-white rounded-xl border border-[#1B2A41]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-neutral-800 border border-neutral-600 text-[10px] font-mono font-bold uppercase rounded text-neutral-300">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>Klinisyen Karar Desteği · NHS SPS &amp; Maudsley</span>
            </div>
            <h2 className="text-xl font-black font-display tracking-tight text-white">
              Psikotrop İlaç Geçiş &amp; Çapraz Titrasyon Çerçevesi
            </h2>
            <p className="text-xs text-neutral-300 max-w-2xl">
              Ajana özgü washout süreleri, RIMA/irreversibl MAOI ayrımı ve bireyselleştirilmiş çapraz titrasyon ilkeleri. Sabit kör protokol üretmez.
            </p>
          </div>

          <button
            type="button"
            disabled={plan.blocked}
            onClick={handleCopySchedule}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white text-black hover:bg-neutral-100 disabled:opacity-40 disabled:cursor-not-allowed font-semibold text-xs rounded-lg transition-all shrink-0 cursor-pointer shadow-xs"
          >
            {copied ? <Check className="w-4 h-4 text-[#1B2A41]" /> : <Copy className="w-4 h-4 text-neutral-800" />}
            <span>{plan.blocked ? 'Kopyalama Devre Dışı' : copied ? 'Çerçeve Kopyalandı' : 'Notu Kopyala'}</span>
          </button>
        </div>
      </div>

      {/* Section 18 Switching Disclaimer */}
      <div className="p-3.5 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl flex items-start gap-2.5 text-xs text-[#724e10]">
        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#724e10]" />
        <p className="leading-relaxed">
          İlaç geçişleri ve doz azaltımı bireyselleştirilmiş hekim gözetimi gerektirir. Bu içerik kendi kendine ilaç değiştirmek için kullanılmamalıdır.
        </p>
      </div>

      {/* Selectors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-white border border-neutral-200 rounded-xl space-y-3 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase text-red-600 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-600" />
              1. Mevcut İlaç (Kesilecek / Azaltılacak)
            </span>
            <span className="text-[10px] font-mono text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded">{fromDrug.class}</span>
          </div>

          <select
            value={fromDrugId}
            onChange={(e) => {
              const newId = e.target.value;
              setFromDrugId(newId);
              const d = SWITCH_DRUGS.find((x) => x.id === newId);
              if (d) setFromDose(d.defaultDoses[Math.floor(d.defaultDoses.length / 2)]);
            }}
            className="w-full p-2.5 text-xs bg-neutral-50 border border-neutral-300 rounded-lg font-medium text-neutral-900"
          >
            {SWITCH_DRUGS.map((d) => (
              <option key={d.id} value={d.id}>{d.name} [{d.class}]</option>
            ))}
          </select>

          <div className="flex flex-wrap gap-1.5">
            {fromDrug.defaultDoses.map((dose) => (
              <button
                key={dose}
                type="button"
                onClick={() => setFromDose(dose)}
                className={`px-2.5 py-1 text-xs font-mono font-bold border rounded cursor-pointer ${
                  fromDose === dose ? 'bg-neutral-900 text-white border-neutral-900' : 'bg-neutral-50 text-neutral-700 border-neutral-200'
                }`}
              >
                {dose} {fromDrug.unit}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-neutral-100 text-[11px] text-neutral-500 space-y-0.5">
            <div><strong className="text-neutral-700">Yarı Ömür:</strong> {fromDrug.halfLife}</div>
            <div><strong className="text-neutral-700">CYP Yolağı:</strong> {fromDrug.cypMajor}</div>
          </div>
        </div>

        <div className="p-4 bg-white border border-neutral-200 rounded-xl space-y-3 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold uppercase text-[#1B2A41] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#1B2A41]" />
              2. Hedef İlaç (Başlanacak)
            </span>
            <span className="text-[10px] font-mono text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded">{toDrug.class}</span>
          </div>

          <select
            value={toDrugId}
            onChange={(e) => {
              const newId = e.target.value;
              setToDrugId(newId);
              const d = SWITCH_DRUGS.find((x) => x.id === newId);
              if (d) setToDose(d.defaultDoses[Math.floor(d.defaultDoses.length / 2)]);
            }}
            className="w-full p-2.5 text-xs bg-neutral-50 border border-neutral-300 rounded-lg font-medium text-neutral-900"
          >
            {SWITCH_DRUGS.map((d) => (
              <option key={d.id} value={d.id}>{d.name} [{d.class}]</option>
            ))}
          </select>

          <div className="flex flex-wrap gap-1.5">
            {toDrug.defaultDoses.map((dose) => (
              <button
                key={dose}
                type="button"
                onClick={() => setToDose(dose)}
                className={`px-2.5 py-1 text-xs font-mono font-bold border rounded cursor-pointer ${
                  toDose === dose ? 'bg-neutral-900 text-white border-neutral-900' : 'bg-neutral-50 text-neutral-700 border-neutral-200'
                }`}
              >
                {dose} {toDrug.unit}
              </button>
            ))}
          </div>

          <div className="pt-2 border-t border-neutral-100 text-[11px] text-neutral-500 space-y-0.5">
            <div><strong className="text-neutral-700">Yarı Ömür:</strong> {toDrug.halfLife}</div>
            <div><strong className="text-neutral-700">CYP Yolağı:</strong> {toDrug.cypMajor}</div>
          </div>
        </div>
      </div>

      {/* Uncertainty safety guard */}
      <label className="flex items-center gap-2.5 p-3.5 bg-white border border-neutral-200 rounded-xl text-xs text-neutral-800 cursor-pointer">
        <input
          type="checkbox"
          checked={clinicalUncertainty}
          onChange={(e) => setClinicalUncertainty(e.target.checked)}
          className="w-4 h-4 accent-[#1B2A41]"
        />
        <span>Hastada gebelik/emzirme, organ yetmezliği, yüksek nüks riski, belirsiz doz öyküsü veya karmaşık çoklu ilaç etkileşimi mevcuttur.</span>
      </label>

      {/* Strategy Alert Box */}
      <div
        className={`p-4 border rounded-xl space-y-2 ${
          plan.riskLevel.includes('Kritik') || plan.riskLevel.includes('Kırmızı')
            ? 'bg-red-50 border-red-300 text-red-950'
            : plan.riskLevel.includes('Yüksek')
            ? 'bg-amber-50 border-amber-300 text-amber-950'
            : 'bg-neutral-50 border-neutral-300 text-neutral-900'
        }`}
      >
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <AlertTriangle className={`w-4 h-4 ${plan.riskLevel.includes('Kritik') ? 'text-red-700' : 'text-amber-700'}`} />
            <span className="font-bold text-xs uppercase font-mono tracking-wider">{plan.method}</span>
          </div>
          <span className="px-2 py-0.5 text-[10px] font-bold font-mono rounded bg-white/80 border border-black/10">
            {plan.riskLevel}
          </span>
        </div>
        <p className="text-xs leading-relaxed">{plan.danger}</p>
      </div>

      {!plan.blocked && plan.steps.length > 0 && (
        <div className="border border-neutral-200 bg-white rounded-xl overflow-hidden shadow-xs">
          <div className="p-3.5 bg-neutral-50 border-b border-neutral-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-neutral-800" />
              <h3 className="text-xs font-bold font-mono uppercase text-neutral-900">Klinik Uygulama Fazları</h3>
            </div>
            <span className="text-[11px] text-neutral-500 font-mono">Bireyselleştirilmiş Hız</span>
          </div>

          <div className="divide-y divide-neutral-200">
            {plan.steps.map((step, idx) => (
              <div key={idx} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="w-36 shrink-0">
                  <span className="inline-block px-2.5 py-1 bg-neutral-900 text-white font-mono text-xs font-bold rounded">
                    {step.period}
                  </span>
                </div>
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 bg-red-50/60 border border-red-200/80 rounded-lg">
                    <span className="text-[10px] font-mono text-red-700 font-bold block">{fromDrug.name}</span>
                    <span className="font-bold text-neutral-900 text-sm">{step.drugA}</span>
                  </div>
                  <div className="p-2.5 bg-[#E9EEF3]/80 border border-[#D5DEE7] rounded-lg">
                    <span className="text-[10px] font-mono text-[#1B2A41] font-bold block">{toDrug.name}</span>
                    <span className="font-bold text-neutral-900 text-sm">{step.drugB}</span>
                  </div>
                </div>
                <div className="md:w-64 shrink-0 text-xs text-neutral-600 bg-neutral-50 p-2 rounded border border-neutral-200">
                  <strong className="text-neutral-800 block text-[11px] mb-0.5">Klinik Not:</strong>
                  {step.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-xl space-y-2 text-xs text-neutral-700">
        <div className="flex items-center gap-1.5 font-bold text-neutral-900">
          <Info className="w-4 h-4 text-neutral-800" />
          <span>Temel Güvenlik İlkeleri (NHS SPS &amp; Maudsley):</span>
        </div>
        <ul className="list-disc list-inside space-y-1 text-neutral-600 pl-1">
          <li><strong>NHS SPS Fluoksetin Kuralı:</strong> Fluoksetin kesildikten sonra 4–7 gün beklenip düşük doz başlanır; aktif metabolit norfluoksetin 5 haftaya dek kalır.</li>
          <li><strong>RIMA vs İrreversibl MAOI:</strong> Moklobemid sonrası 24–48 saat arınma yeterliyken, irreversibl MAOI\'lerden önce en az 14 gün (fluoksetin sonrası &gt;=5 hafta) ve sonra 14 gün wash-out şarttır.</li>
          <li><strong>Paroksetin / Venlafaksin:</strong> Sabit kısa takvim her hasta için uygun değildir; uzun süreli kullanımda haftalar-aylar süren kademeli/hiperbolik azaltım gerekir.</li>
        </ul>
      </div>
    </div>
  );
};
