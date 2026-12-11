import React, { useState } from 'react';
import {
  Scale,
  Info,
  TrendingDown,
  Activity,
  Heart,
  Moon,
  Weight,
  ShieldAlert,
  Sparkles
} from 'lucide-react';

interface DrugProfile {
  id: string;
  name: string;
  class: string;
  weightEffect: { level: 'Kilo Kaybı' | 'Nötr' | 'Hafif Artış' | 'Yüksek Artış'; note: string };
  sedationEffect: { level: 'Uykusuzluk / Uyarıcı' | 'Nötr' | 'Hafif Sedasyon' | 'Ağır Sedasyon'; note: string };
  sexualDysfunction: { level: 'Çok Düşük' | 'Düşük-Orta' | 'Yüksek (Sık)'; note: string };
  qtcRisk: { level: 'Düşük' | 'Orta (Doza Bağlı)' | 'Yüksek'; note: string };
  withdrawalRisk: { level: 'Düşük (Uzun Yarı Ömür)' | 'Orta' | 'Yüksek (Kısa Yarı Ömür)'; note: string };
  taperingNote: string;
}

const COMPARISON_DRUGS: DrugProfile[] = [
  {
    id: 'escitalopram',
    name: 'Essitalopram',
    class: 'SSRI',
    weightEffect: { level: 'Nötr', note: 'Kısa dönemde genellikle nötrdür; uzun süreli tedavide bireysel kilo artışı gözlenebilir.' },
    sedationEffect: { level: 'Nötr', note: 'Çoğunlukla iyi tolere edilir; bazı hastalarda ilk haftalarda hafif uyku hali veya uyarılma yapabilir.' },
    sexualDysfunction: { level: 'Yüksek (Sık)', note: 'Libido azalması, erektil güçlük ve anorgazmi sık bildirilen sınıf etkileridir.' },
    qtcRisk: { level: 'Orta (Doza Bağlı)', note: 'Doza bağımlı QTc uzaması riski nedeniyle ruhsatlı üst doz (genellikle 20 mg/gün; yaşlı/CYP2C19 yavaş metabolize edicide 10 mg) aşılmamalıdır.' },
    withdrawalRisk: { level: 'Orta', note: 'Uzun süreli kullanımda hızlı kesilirse baş dönmesi ve parestezi görülebilir; kademeli azaltım önerilir.' },
    taperingNote: 'Örn. her 2–4 haftada mevcut dozun %10–25 oranında azaltılması; özellikle son miligramlarda (5 mg altı) daha küçük/hiperbolik adımlar gerekebilir.'
  },
  {
    id: 'sertraline',
    name: 'Sertralin',
    class: 'SSRI',
    weightEffect: { level: 'Nötr', note: 'Genellikle kilo nötr profil gösterir.' },
    sedationEffect: { level: 'Nötr', note: 'Bazı hastalarda hafif aktive edici veya GİS yan etkili, bazılarında hafif sedatif olabilir.' },
    sexualDysfunction: { level: 'Yüksek (Sık)', note: 'Ejakülasyon gecikmesi ve libido azalması sıktır.' },
    qtcRisk: { level: 'Düşük', note: 'Yakın tarihli MI sonrası güvenlik verileri bulunan (SADHART) iyi çalışılmış seçeneklerden biridir; ancak bireysel kardiyak değerlendirme gerektirir.' },
    withdrawalRisk: { level: 'Orta', note: 'Klinik toleransa ve kullanım süresine bağlı kademeli azaltım gerekir.' },
    taperingNote: 'Uzun süreli kullanımda haftalar-aylar içinde basamaklı azaltım; kesilme belirtisi olursa bir önceki basamakta stabilizasyon.'
  },
  {
    id: 'bupropion',
    name: 'Bupropion XL',
    class: 'NDRI',
    weightEffect: { level: 'Kilo Kaybı', note: 'İştah azaltıcı etki sık görülür; kilo artışına eğilimli hastalarda avantaj sağlayabilir.' },
    sedationEffect: { level: 'Uykusuzluk / Uyarıcı', note: 'Aktive edici özelliktedir, akşam dozlarında uykusuzluk yapabilir; yeme bozukluğu ve nöbet öyküsünde kontrendikedir.' },
    sexualDysfunction: { level: 'Çok Düşük', note: 'Serotonerjik cinsel yan etki riski düşüktür.' },
    qtcRisk: { level: 'Düşük', note: 'Klasik QTc uzaması beklentisi düşüktür; ancak doza bağlı nöbet ve kan basıncı artışı riski vardır.' },
    withdrawalRisk: { level: 'Düşük (Uzun Yarı Ömür)', note: 'SSRI kesilme sendromu görülmez; yine de hekim kontrolünde azaltılması uygundur.' },
    taperingNote: 'Klinik duruma göre 300 mg -> 150 mg basamağı üzerinden hekim izlemiyle sonlandırma değerlendirilir.'
  },
  {
    id: 'mirtazapine',
    name: 'Mirtazapin',
    class: 'NaSSA',
    weightEffect: { level: 'Yüksek Artış', note: 'H1 ve 5-HT2C antagonizması ile iştah artışı ve kilo alımı sık görülür.' },
    sedationEffect: { level: 'Ağır Sedasyon', note: 'Güçlü H1 antihistaminik etkisiyle belirgin sedasyon yapabilir. Düşük dozlarda sedasyonun her zaman daha fazla olduğu yönündeki farmakolojik hipotez tüm klinik çalışmalarda evrensel olarak doğrulanmamıştır.' },
    sexualDysfunction: { level: 'Çok Düşük', note: '5-HT2 antagonizması sayesinde cinsel yan etki oranı SSRI\'lara kıyasla düşüktür.' },
    qtcRisk: { level: 'Düşük', note: 'Yüksek dozlarda ve riskli kombinasyonlarda EKG takibi gerekebilir.' },
    withdrawalRisk: { level: 'Orta', note: 'Hızlı kesilmede rebound uykusuzluk, iştahsızlık, anksiyete ve bulantı görülebilir.' },
    taperingNote: 'Özellikle düşük dozlarda rebound uykusuzluk nedeniyle kademeli azaltım (gerektiğinde küçük bölmelerle) önerilir.'
  },
  {
    id: 'venlafaxine',
    name: 'Venlafaksin XR',
    class: 'SNRI',
    weightEffect: { level: 'Nötr', note: 'Genellikle kilo açısından nötrdür.' },
    sedationEffect: { level: 'Uykusuzluk / Uyarıcı', note: 'Özellikle yüksek dozlarda noradrenerjik aktivasyon ve kan basıncı yükselmesi görülebilir.' },
    sexualDysfunction: { level: 'Yüksek (Sık)', note: 'Cinsel işlev bozukluğu sık görülür.' },
    qtcRisk: { level: 'Düşük', note: 'Doza bağımlı hipertansiyon izlemi gerektirir; aşırı dozda kardiyotoksiktir.' },
    withdrawalRisk: { level: 'Yüksek (Kısa Yarı Ömür)', note: 'Kısa yarı ömür nedeniyle tek doz atlamada bile baş dönmesi, parestezi ("brain zaps"), bulantı ve anksiyete başlayabilir.' },
    taperingNote: 'Uzun süreli kullanımda çok yavaş ve küçük (gerektiğinde hiperbolik) adımlar gerekebilir; kapsül içeriğinin hekim dışı bölünmesi yalnızca formülasyon uygunluğu doğrulanırsa hekim rehberliğinde yapılmalıdır.'
  },
  {
    id: 'vortioxetine',
    name: 'Vortioksetin',
    class: 'Multimodal',
    weightEffect: { level: 'Nötr', note: 'Kilo üzerine etkisi genellikle minimaldir; başlangıçta bulantı sıktır.' },
    sedationEffect: { level: 'Nötr', note: 'Genellikle belirgin sedasyon yapmaz.' },
    sexualDysfunction: { level: 'Düşük-Orta', note: 'Çalışmalarda yüksek dozlarda (20 mg) plaseboya göre daha sık cinsel yan etki bildirilmiştir; yine de birçok SSRI\'ya göre daha iyi tolere edilebilir.' },
    qtcRisk: { level: 'Düşük', note: 'Terapötik dozlarda anlamlı QTc uzaması beklenmez.' },
    withdrawalRisk: { level: 'Düşük (Uzun Yarı Ömür)', note: '~66 saatlik uzun yarı ömrü nedeniyle kesilme belirtileri daha hafiftir; yine de hekim izlemi önerilir.' },
    taperingNote: 'Kısa süreli veya düşük doz tedavilerde dahi semptom takibiyle basamaklı sonlandırma tercih edilir.'
  }
];

export const MedicationComparisonTapering: React.FC = () => {
  const [drugAId, setDrugAId] = useState<string>('escitalopram');
  const [drugBId, setDrugBId] = useState<string>('bupropion');
  const [drugCId, setDrugCId] = useState<string>('mirtazapine');

  const drugA = COMPARISON_DRUGS.find((d) => d.id === drugAId) || COMPARISON_DRUGS[0];
  const drugB = COMPARISON_DRUGS.find((d) => d.id === drugBId) || COMPARISON_DRUGS[2];
  const drugC = COMPARISON_DRUGS.find((d) => d.id === drugCId) || COMPARISON_DRUGS[3];

  const getBadgeStyle = (level: string) => {
    if (level.includes('Kayıp') || level.includes('Çok Düşük') || level === 'Düşük') {
      return 'bg-[#E9EEF3] text-[#0F1C2E] border-[#AAB7C4] font-bold';
    }
    if (level.includes('Nötr') || level.includes('Düşük')) {
      return 'bg-neutral-100 text-neutral-800 border-neutral-300';
    }
    if (level.includes('Orta') || level.includes('Hafif')) {
      return 'bg-amber-50 text-amber-900 border-amber-300';
    }
    return 'bg-red-50 text-red-900 border-red-300 font-bold';
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="p-5 bg-[#0F1C2E] text-white rounded-xl border border-[#1B2A41]">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-neutral-800 border border-neutral-600 text-[10px] font-mono font-bold uppercase rounded text-neutral-300">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>Klinisyen &amp; Ortak Karar Referansı</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black font-display tracking-tight text-white">
            İlaç Yan Etki Profili &amp; Kademeli Bırakma (Tapering) İlkeleri
          </h2>
          <p className="text-xs text-neutral-300 max-w-3xl">
            Kilo, sedasyon, cinsel yan etki, QTc ve kesilme riski profillerini yan yana inceleyin. Kesilme riskini azaltmak için NICE NG222 ve hiperbolik azaltım literatürüne dayalı genel ilkeler sunulmuştur.
          </p>
        </div>
      </div>

      {/* Section 18 Switching Disclaimer */}
      <div className="p-3.5 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl flex items-start gap-2.5 text-xs text-[#724e10]">
        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#724e10]" />
        <p className="leading-relaxed">
          İlaç geçişleri ve doz azaltımı bireyselleştirilmiş hekim gözetimi gerektirir. Bu içerik kendi kendine ilaç değiştirmek veya kesmek için kullanılmamalıdır.
        </p>
      </div>

      {/* Selectors for 3 Drugs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { label: '1. İlaç', val: drugAId, set: setDrugAId },
          { label: '2. İlaç', val: drugBId, set: setDrugBId },
          { label: '3. İlaç', val: drugCId, set: setDrugCId }
        ].map((item, idx) => (
          <div key={idx} className="p-3 bg-white border border-neutral-200 rounded-xl space-y-1 shadow-xs">
            <label className="text-[11px] font-mono uppercase font-bold text-neutral-500 block">{item.label}</label>
            <select
              value={item.val}
              onChange={(e) => item.set(e.target.value)}
              className="w-full p-2 text-xs bg-neutral-50 border border-neutral-300 rounded-lg text-neutral-900 font-bold"
            >
              {COMPARISON_DRUGS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name} [{d.class}]
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* Comparison Matrix Table */}
      <div className="border border-[#D5DEE7] bg-white rounded-xl overflow-hidden">
        <div className="p-3.5 bg-[#F7F8F6] border-b border-[#D5DEE7] flex items-center justify-between">
          <h3 className="text-xs font-bold font-mono tracking-[0.05em] uppercase text-[#0F1C2E] flex items-center gap-2">
            <Scale className="w-4 h-4 text-[#1B2A41]" />
            <span>Klinik Yan Etki &amp; Güvenlik Profili Karşılaştırması</span>
          </h3>
          <span className="text-[11px] text-[#566A77] font-mono">Bireysel Yanıt Değişkendir</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-[#D5DEE7] bg-[#E9EEF3]/70">
                <th className="p-3.5 font-mono uppercase tracking-[0.06em] text-[11px] text-[#1B2A41] w-1/4">Klinik Boyut</th>
                <th className="p-3.5 font-bold text-[#0F1C2E] w-1/4 border-l border-[#E9EEF3]">{drugA.name}</th>
                <th className="p-3.5 font-bold text-[#0F1C2E] w-1/4 border-l border-[#E9EEF3]">{drugB.name}</th>
                <th className="p-3.5 font-bold text-[#0F1C2E] w-1/4 border-l border-[#E9EEF3]">{drugC.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E9EEF3]">
              <tr className="align-top">
                <td className="p-3.5 font-semibold text-[#0F1C2E] bg-[#F7F8F6]/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Weight className="w-4 h-4 text-[#1B2A41] shrink-0" />
                    <span>Kilo Değişimi</span>
                  </span>
                </td>
                {[drugA, drugB, drugC].map((d, i) => (
                  <td key={i} className="p-3.5 border-l border-[#E9EEF3] tabular-nums">
                    <span className={`px-2 py-0.5 rounded text-[11px] border block w-fit mb-1 ${getBadgeStyle(d.weightEffect.level)}`}>
                      {d.weightEffect.level}
                    </span>
                    <p className="text-[11px] text-[#4E616E] leading-tight">{d.weightEffect.note}</p>
                  </td>
                ))}
              </tr>

              <tr className="align-top">
                <td className="p-3.5 font-semibold text-[#0F1C2E] bg-[#F7F8F6]/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Moon className="w-4 h-4 text-[#1B2A41] shrink-0" />
                    <span>Sedasyon / Aktivasyon</span>
                  </span>
                </td>
                {[drugA, drugB, drugC].map((d, i) => (
                  <td key={i} className="p-3.5 border-l border-[#E9EEF3] tabular-nums">
                    <span className={`px-2 py-0.5 rounded text-[11px] border block w-fit mb-1 ${getBadgeStyle(d.sedationEffect.level)}`}>
                      {d.sedationEffect.level}
                    </span>
                    <p className="text-[11px] text-[#4E616E] leading-tight">{d.sedationEffect.note}</p>
                  </td>
                ))}
              </tr>

              <tr className="align-top">
                <td className="p-3.5 font-semibold text-[#0F1C2E] bg-[#F7F8F6]/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Heart className="w-4 h-4 text-[#1B2A41] shrink-0" />
                    <span>Cinsel Yan Etki</span>
                  </span>
                </td>
                {[drugA, drugB, drugC].map((d, i) => (
                  <td key={i} className="p-3.5 border-l border-[#E9EEF3] tabular-nums">
                    <span className={`px-2 py-0.5 rounded text-[11px] border block w-fit mb-1 ${getBadgeStyle(d.sexualDysfunction.level)}`}>
                      {d.sexualDysfunction.level}
                    </span>
                    <p className="text-[11px] text-[#4E616E] leading-tight">{d.sexualDysfunction.note}</p>
                  </td>
                ))}
              </tr>

              <tr className="align-top">
                <td className="p-3.5 font-semibold text-[#0F1C2E] bg-[#F7F8F6]/70">
                  <span className="inline-flex items-center gap-1.5">
                    <TrendingDown className="w-4 h-4 text-[#1B2A41] shrink-0" />
                    <span>Kesilme (FINISH) Riski</span>
                  </span>
                </td>
                {[drugA, drugB, drugC].map((d, i) => (
                  <td key={i} className="p-3.5 border-l border-[#E9EEF3] tabular-nums">
                    <span className={`px-2 py-0.5 rounded text-[11px] border block w-fit mb-1 ${getBadgeStyle(d.withdrawalRisk.level)}`}>
                      {d.withdrawalRisk.level}
                    </span>
                    <p className="text-[11px] text-[#4E616E] leading-tight">{d.withdrawalRisk.note}</p>
                  </td>
                ))}
              </tr>

              <tr className="align-top">
                <td className="p-3.5 font-semibold text-[#0F1C2E] bg-[#F7F8F6]/70">
                  <span className="inline-flex items-center gap-1.5">
                    <Activity className="w-4 h-4 text-[#1B2A41] shrink-0" />
                    <span>Azaltım (Taper) Yaklaşımı</span>
                  </span>
                </td>
                {[drugA, drugB, drugC].map((d, i) => (
                  <td key={i} className="p-3.5 border-l border-[#E9EEF3] text-[11px] text-[#0F1C2E] bg-[#F7F8F6]/40 leading-relaxed">
                    {d.taperingNote}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Hyperbolic Tapering Principles */}
      <div className="p-5 bg-white border border-neutral-200 rounded-xl space-y-3 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-bold font-mono uppercase text-neutral-900">
          <Info className="w-4 h-4 text-neutral-800" />
          <span>Hiperbolik Doz Azaltma Kavramı (Horowitz &amp; Taylor, Lancet Psychiatry 2019 · NICE NG222)</span>
        </div>
        <p className="text-xs text-neutral-700 leading-relaxed">
          PET görüntüleme çalışmaları, SSRI&apos;larda serotonin taşıyıcısı (SERT) doluluk eğrisinin doğrusal değil hiperbolik olduğunu göstermiştir: düşük dozlarda küçük miligram değişiklikleri doluluk oranında daha büyük düşüşlere yol açabilir. Bu nedenle tek tip sabit haftalık takvim yerine, hastanın kullanım süresi ve kesilme belirtilerine göre oransal ve aşamalı azaltım yaklaşımları önerilmektedir.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
          <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg">
            <strong className="text-neutral-900 block mb-1">1. Oransal Adımlar:</strong>
            Azaltım miktarı genellikle başlangıç dozunun değil, o anki mevcut dozun belirli bir oranı (%10–25 vb.) üzerinden bireyselleştirilir.
          </div>
          <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg">
            <strong className="text-neutral-900 block mb-1">2. Klinik İzlem Aralığı:</strong>
            Her basamakta uyum ve belirtiler gözlenmeli; kesilme bulgusu belirginse adım aralığı uzatılmalı veya doz geçici olarak sabitlenmelidir.
          </div>
          <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg">
            <strong className="text-neutral-900 block mb-1">3. Kesilme vs Nüks Ayrımı:</strong>
            Kesilme belirtileri sıklıkla doz düşüşünden sonraki günlerde hızlı başlar (baş dönmesi, elektrik çarpması hissi, uyku bozukluğu); hızlı tanı ve hekim değerlendirmesi gerektirir.
          </div>
        </div>
      </div>
    </div>
  );
};
