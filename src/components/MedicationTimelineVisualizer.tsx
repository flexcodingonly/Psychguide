import React, { useState } from 'react';
import {
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Brain,
  Heart,
  ShieldCheck,
  Info,
  Copy,
  Check,
  Sparkles
} from 'lucide-react';

interface TimelineStage {
  id: string;
  weekLabel: string;
  title: string;
  subtitle: string;
  biologicalAction: string;
  expectedSymptoms: string[];
  normalSideEffects: string[];
  goldenRule: string;
  reassurance: string;
}

const TIMELINE_STAGES: TimelineStage[] = [
  {
    id: 'week1',
    weekLabel: '1. Hafta (1 - 7. Gün)',
    title: 'İlk Adaptasyon & Tolerabilite Dönemi',
    subtitle: 'Vücut ilaca alışmaya başlar; klinik yanıtın hemen başlamaması olağandır.',
    biologicalAction:
      'İlaç ilk günden itibaren reseptör ve taşıyıcı hedeflerine etki etmeye başlar; ancak antidepresan veya duygudurum yanıtına karşılık gelen hücresel ve sinaptik uyum süreçleri zaman alır. İlk günlerde kesin klinik düzelme hissedilmemesi beklenen bir durumdur.',
    expectedSymptoms: [
      'İlk haftada belirgin ruh hali iyileşmesi henüz görülmeyebilir; bu ilacın işe yaramadığı anlamına gelmez.',
      'Kişiden kişiye değişmekle birlikte uyku ve enerji yanıtı genellikle daha sonraki haftalarda belirginleşir.'
    ],
    normalSideEffects: [
      'Hafif mide bulantısı veya hazımsızlık (mide-bağırsak kanalındaki serotonin reseptörlerinin uyarılmasına bağlı)',
      'Hafif baş ağrısı veya başta dolgunluk hissi',
      'Ağız kuruluğu, hafif uyuklama veya geçici huzursuzluk hissi'
    ],
    goldenRule:
      'Hekiminizle görüşmeden ilk haftadaki hafif ve geçici yan etkiler nedeniyle tedaviyi kendiliğinden sonlandırmayın; şiddetli veya alışılmadık bir bulgu olursa hekiminize danışın.',
    reassurance:
      'Mide hassasiyeti yaşıyorsanız ilacı hekiminizin önerdiği saatte ve uygun durumlarda tok karnına almanız rahatlatıcı olabilir.'
  },
  {
    id: 'week2_3',
    weekLabel: '2. - 3. Hafta (8 - 21. Gün)',
    title: 'Uyumun Artması & Erken Bedensel Belirtilerin Yatışması',
    subtitle: 'İlk günlere ait hafif yan etkiler çoğunlukla geriler; uyku ve işlevsellik belirtileri izlenir.',
    biologicalAction:
      'Merkezi sinir sisteminde reseptör duyarlılığı ve hücre içi sinyal yolakları yeni ilaç düzeyine uyum sağlar. Bu dönem genellikle bedensel adaptasyonun tamamlandığı ara evredir.',
    expectedSymptoms: [
      'Uyku düzeni, iştah veya sabah yorgunluğu gibi bedensel alanlarda erken toparlanma sinyalleri görülebilir.',
      'Ruh hali tam olarak düzelmemiş olsa da günlük işlevsellikte kademeli değişim başlayabilir.'
    ],
    normalSideEffects: [
      'İlk haftadaki bulantı ve hafif baş ağrısı çoğu hastada ilk 1–2 hafta içinde belirgin biçimde hafifler veya kaybolur.',
      'Canlı rüyalar veya hafif uyku ritmi değişiklikleri izlenebilir.'
    ],
    goldenRule:
      'Erken dönemde yalnızca bedensel enerjinin artıp ruh halinin henüz toparlanmadığı günlerde iç sıkıntısı veya huzursuzluk fark ederseniz kontrol muayenenizi erkene alın.',
    reassurance:
      'Düzenli uyku saatleri ve günlük hafif yürüyüş gibi yaşam alışkanlıkları genel iyilik halini destekleyebilir.'
  },
  {
    id: 'week4_6',
    weekLabel: '4. - 6. Hafta (22 - 42. Gün)',
    title: 'Klinik Yanıtın Değerlendirildiği Dönem',
    subtitle: 'Birçok antidepresan ve anksiyete tedavisinde anlamlı klinik yanıt 4–6 hafta civarında belirginleşir.',
    biologicalAction:
      'Duygu düzenleme devrelerindeki hücresel uyum ve sinaptik yeniden düzenlenme süreçleri klinik olarak ölçülebilir belirti azalmasına dönüşebilir; yanıt hızı ilaca ve kişiye göre değişir.',
    expectedSymptoms: [
      'Zihinsel meşguliyet, kaygı yoğunluğu veya çökkünlük belirtilerinde kademeli hafifleme görülebilir.',
      'Günlük aktivitelere, ilgi alanlarına ve sosyal iletişime dönüş başlayabilir.'
    ],
    normalSideEffects: [
      'Başlangıç yan etkilerinin çoğu gerilemiş olur. Devam eden cinsel yan etki, kilo değişimi veya sedasyon varsa hekim kontrolünde ele alınmalıdır.'
    ],
    goldenRule:
      '4–6. hafta civarında hekiminizle yapılacak kontrol değerlendirmesiyle doz yeterliliği, tolerabilite ve yanıt derecesi gözden geçirilir.',
    reassurance:
      'Kısmi yanıt durumunda doz optimizasyonu veya farklı seçenekler hekiminiz tarafından bireysel olarak planlanır.'
  },
  {
    id: 'month2_6',
    weekLabel: '2. - 6. Ay ve Sonrası (Sürdürüm Evresi)',
    title: 'İyileşmenin Korunması & Relaps Riskinin Azaltılması',
    subtitle: 'Belirtiler düzeldikten sonra da koruyucu sürdürüm dönemi hekim gözetiminde planlanır.',
    biologicalAction:
      'Belirtiler yatıştıktan sonraki sürdürüm tedavisi, erken nüks (relaps) riskini azaltmayı amaçlar; gerekli süre tanı, epizot sayısı ve klinik riske göre değişir.',
    expectedSymptoms: [
      'Günlük yaşam kalitesi ve işlevselliğin korunması hedeflenir.',
      'Stresörlere karşı dayanıklılık düzenli takip ve psikososyal destekle pekişir.'
    ],
    normalSideEffects: [
      'Uzun dönem kullanımda metabolik parametreler, kilo, EKG veya kan düzeyleri ilaca özgü takip planına göre izlenir.'
    ],
    goldenRule:
      'Kendinizi iyi hissetmeye başladıktan sonra ilacı hekiminizle planlamadan aniden bırakmak belirtilerin geri dönme (relaps) ve kesilme/çekilme belirtileri riskini önemli ölçüde artırır.',
    reassurance:
      'Tedaviyi sonlandırma zamanı geldiğinde hekiminiz dozu haftalar veya aylar içinde kademeli olarak azaltarak kesilme belirtilerini en aza indirmeyi hedefler.'
  }
];

export const MedicationTimelineVisualizer: React.FC = () => {
  const [selectedStageIndex, setSelectedStageIndex] = useState<number>(0);
  const [copiedMemo, setCopiedMemo] = useState(false);

  const activeStage = TIMELINE_STAGES[selectedStageIndex];

  const handleCopySummary = () => {
    const text =
      `PSİKİYATRİ TEDAVİ ZAMAN ÇİZELGESİ BİLGİLENDİRME NOTU\n` +
      `${activeStage.weekLabel} - ${activeStage.title}\n` +
      `• Süreç: ${activeStage.biologicalAction}\n` +
      `• Beklenenler: ${activeStage.expectedSymptoms.join(' ')}\n` +
      `• Geçici Yan Etkiler: ${activeStage.normalSideEffects.join(' ')}\n` +
      `• Önemli Not: ${activeStage.goldenRule}\n` +
      `Uyarı: Genel bilgilendirme amaçlıdır; kişiye özel doz ve değişiklik kararları hekiminizce verilir.`;

    navigator.clipboard.writeText(text);
    setCopiedMemo(true);
    setTimeout(() => setCopiedMemo(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="p-4 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl flex items-start gap-2.5 text-xs text-[#724e10]">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-[#0F1C2E]">Bilgilendirme:</strong> Bu zaman çizelgesi özellikle SSRI/SNRI grubu antidepresanlara yönelik genel bir adaptasyon çerçevesi sunar. Farklı ilaç gruplarının (lityum, antipsikotikler, uyarıcılar, benzodiazepinler) etki başlangıcı ve izlem kuralları birbirinden farklıdır.
        </p>
      </div>

      {/* Top Banner */}
      <div className="bg-white border border-neutral-200 p-5 rounded-xl shadow-xs space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-neutral-600">
          <Calendar className="w-4 h-4 text-[#1B2A41]" />
          <span>Klinik Bilgilendirme • İlaç Uyum &amp; Takip Zaman Çizelgesi</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-neutral-900 mt-1">
          Hafta Hafta Tedavi Uyum Süreci &amp; Yan Etki Farkındalığı
        </h2>
        <p className="text-xs sm:text-sm text-neutral-600 max-w-3xl leading-relaxed">
          Tedavinin ilk haftalarındaki geçici uyum belirtileri ile yanıtın ortaya çıkış süresini genel hatlarıyla inceleyin.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-neutral-100">
          {TIMELINE_STAGES.map((stage, idx) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedStageIndex(idx)}
              className={`p-3 rounded-lg text-left transition-all border cursor-pointer select-none ${
                selectedStageIndex === idx
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                  : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border-[#D5DEE7]'
              }`}
            >
              <div className="text-[10px] font-mono font-bold uppercase opacity-80">{idx + 1}. AŞAMA</div>
              <div className="text-xs font-bold truncate mt-0.5">{stage.weekLabel}</div>
              <div className={`text-[10px] truncate mt-0.5 ${selectedStageIndex === idx ? 'text-neutral-300' : 'text-neutral-500'}`}>
                {stage.title}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Active Stage Detailed Card */}
      <div className="bg-white border border-neutral-200 rounded-xl overflow-hidden shadow-xs">
        <div className="px-5 py-4 bg-neutral-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-neutral-800 text-neutral-200 border border-neutral-700 font-mono text-[10px] font-bold rounded">
                Aşama {selectedStageIndex + 1} / 4
              </span>
              <span className="text-xs font-bold text-amber-400 font-mono">{activeStage.weekLabel}</span>
            </div>
            <h3 className="text-lg font-bold text-white mt-1">{activeStage.title}</h3>
            <p className="text-xs text-neutral-300 mt-0.5">{activeStage.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={handleCopySummary}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-neutral-900 hover:bg-neutral-100 text-xs font-bold rounded-lg transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
          >
            {copiedMemo ? <Check className="w-3.5 h-3.5 text-[#1B2A41]" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedMemo ? 'Kopyalandı!' : 'Özeti Kopyala'}</span>
          </button>
        </div>

        <div className="p-5 space-y-5">
          <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-neutral-900 font-mono uppercase">
              <Brain className="w-4 h-4 text-neutral-800" />
              <span>Biyolojik Uyum Süreci</span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">{activeStage.biologicalAction}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-[#E9EEF3]/70 border border-[#D5DEE7] rounded-xl space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0F1C2E] font-mono uppercase">
                <CheckCircle2 className="w-4 h-4 text-[#1B2A41]" />
                <span>Bu Evrede Gözlenebilecekler:</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#1B2A41]">
                {activeStage.expectedSymptoms.map((sym, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#1B2A41] font-bold mt-0.5">•</span>
                    <span>{sym}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900 font-mono uppercase">
                <AlertTriangle className="w-4 h-4 text-amber-700" />
                <span>Olası Geçici Uyum Yan Etkileri:</span>
              </div>
              <ul className="space-y-1.5 text-xs text-amber-800">
                {activeStage.normalSideEffects.map((side, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold mt-0.5">•</span>
                    <span>{side}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 bg-neutral-900 text-white rounded-xl space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-400 font-mono uppercase">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>Önemli Klinik Hatırlatma:</span>
            </div>
            <p className="text-xs sm:text-sm text-neutral-100 font-medium leading-relaxed">{activeStage.goldenRule}</p>
            <div className="pt-2 border-t border-neutral-800 text-[11px] text-neutral-400 flex items-center gap-1.5">
              <Heart className="w-3.5 h-3.5 text-rose-400" />
              <span>{activeStage.reassurance}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Side-Effect Triage */}
      <div className="bg-white border border-neutral-200 p-5 rounded-xl shadow-xs space-y-4">
        <h3 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-neutral-800" />
          <span>Yan Etki Farkındalığı: Geçici Uyum vs Acil Tıbbi Değerlendirme Gerektiren Bulgular</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F1C2E] font-mono uppercase">
              <CheckCircle2 className="w-4 h-4 text-[#1B2A41]" />
              <span>Sık Görülen Hafif &amp; Geçici Belirtiler:</span>
            </div>
            <ul className="space-y-1 text-[#1B2A41] list-disc list-inside leading-relaxed">
              <li>İlk 1–2 haftada hafif mide bulantısı veya iştah değişikliği</li>
              <li>Hafif ağız kuruluğu</li>
              <li>İlk günlerde geçici uyku ritmi değişikliği veya canlı rüyalar</li>
              <li>Pozisyon değiştirirken hafif baş dönmesi (yavaşça ayağa kalkılması önerilir)</li>
            </ul>
            <p className="text-[11px] text-[#3B4E5C] italic pt-1 border-t border-[#D5DEE7]">
              Bu belirtiler çoğu zaman geçicidir; sizi zorluyorsa kontrolünüzde hekiminize bilgi veriniz.
            </p>
          </div>

          <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-rose-900 font-mono uppercase">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Kırmızı Bayraklar (Acil Tıbbi Başvuru):</span>
            </div>
            <ul className="space-y-1 text-rose-800 list-disc list-inside leading-relaxed">
              <li>Yaygın ve hızla ilerleyen cilt döküntüsü, ateş, ağız/göz mukozasında yaralar veya nefes darlığı/yüzde şişme</li>
              <li>Yüksek ateş, kaslarda şiddetli sertlik, konfüzyon ve yoğun terleme</li>
              <li>Göğüs ağrısı, şiddetli/düzensiz çarpıntı, bayılma (senkop) veya solunum güçlüğü</li>
              <li>Ani yükselen taşkınlık/mani, yoğun saldırganlık veya kendine zarar verme / intihar düşünceleri</li>
            </ul>
            <p className="text-[11px] text-rose-700 pt-1 border-t border-rose-200 font-bold">
              Bu belirtilerden biri ortaya çıkarsa vakit kaybetmeden en yakın acil servise (112) veya hekiminize başvurunuz; ilaç dozunun kesilip kesilmeyeceği veya acil müdahale gereksinimi hekim değerlendirmesiyle yönetilmelidir.
            </p>
          </div>
        </div>

        <div className="p-3 bg-neutral-50 border border-neutral-200 rounded-lg flex items-start gap-2 text-xs text-neutral-700">
          <Info className="w-4 h-4 text-neutral-500 shrink-0 mt-0.5" />
          <div>
            <strong className="text-neutral-900">Unutulan Doz Genel Kuralı</strong>
            <p className="text-neutral-600 mt-0.5 leading-relaxed">
              İlacınızı almayı unuttuğunuzda bir sonraki doz vaktine çok az kalmamışsa hatırladığınızda alabilir, sonraki doz saati yaklaşmışsa kaçırılan dozu atlayarak olağan düzene dönebilirsiniz (kendi ilacınızın prospektüs/KÜB talimatı ve hekiminizin önerisi esastır). Asla iki dozu üst üste almayınız.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
