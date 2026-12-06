import React, { useState } from 'react';
import {
  GitCompare,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ENGLISH_DISORDER_NAMES } from '../i18n/enContentMap';

interface GuidelineComparisonData {
  disorderId: string;
  disorderName: string;
  category: string;
  canmat: {
    year: string;
    firstLine: string;
    psychotherapy: string;
    augmentation: string;
    specialHighlight: string;
  };
  apa: {
    year: string;
    firstLine: string;
    psychotherapy: string;
    augmentation: string;
    specialHighlight: string;
  };
  nice: {
    year: string;
    firstLine: string;
    psychotherapy: string;
    augmentation: string;
    specialHighlight: string;
  };
  ranzcp: {
    year: string;
    firstLine: string;
    psychotherapy: string;
    augmentation: string;
    specialHighlight: string;
  };
  consensusSummary: string;
  keyDifferences: string;
}

const COMPARISON_MAP_DATA: GuidelineComparisonData[] = [
  {
    disorderId: 'mdd',
    disorderName: 'Majör Depresif Bozukluk (MDD)',
    category: 'Duygudurum Bozuklukları',
    canmat: {
      year: '2023/2024 Güncellemesi',
      firstLine: 'SSRI, SNRI, Vortioksetin, Bupropion XL, Mirtazapin ve/veya BDT/KİT.',
      psychotherapy: 'BDT, Kişilerarası Terapi (KİT), Davranışsal Aktivasyon.',
      augmentation: 'Aripiprazol, Brekspiprazol, Ketiapin veya Lityum (Düzey 1/yüksek kanıt).',
      specialHighlight: '2023/2024 güncellemesi yaşam tarzı, dijital terapi ve ölçüm-temelli bakımı içerir.'
    },
    apa: {
      year: '2010',
      firstLine: 'SSRI, SNRI, Bupropion, Mirtazapin; hafif-orta olgularda tek başına psikoterapi.',
      psychotherapy: 'BDT, Psikodinamik Terapi, KİT.',
      augmentation: 'Lityum, Tiroid hormonu (T3), ikinci kuşak antipsikotik.',
      specialHighlight: 'Akut, sürdürüm ve rekürran olgularda uzun dönem idame planlaması.'
    },
    nice: {
      year: '2022 (NG222 · Erişkin)',
      firstLine: 'Daha hafif: rehberli öz-yardım, grup BDT, egzersiz. Daha ağır: BDT + SSRI veya hasta seçimi.',
      psychotherapy: 'Bireysel/grup BDT, KİT, Davranışsal Aktivasyon.',
      augmentation: 'Lityum veya antipsikotik ekleme (uzman değerlendirmesiyle).',
      specialHighlight: 'Yalnızca erişkinlere yöneliktir (gençler için NG134); ilaç bırakmada kademeli azaltım vurgulanır.'
    },
    ranzcp: {
      year: '2020',
      firstLine: 'Biyopsikososyal yaklaşım + SSRI/SNRI + yaşam tarzı (uyku, egzersiz).',
      psychotherapy: 'BDT, Kabul ve Kararlılık Terapisi (ACT), Psikodinamik Terapi.',
      augmentation: 'Lityum veya SGA (Aripiprazol, Ketiyapin, Olanzapin).',
      specialHighlight: 'Unipolar-bipolar ayrımı ve sirkadiyen ritim/ışık terapisi entegrasyonu.'
    },
    consensusSummary: 'Tüm kılavuzlar orta ve ağır erişkin depresyonda kanıta dayalı psikoterapi (BDT/KİT) ve/veya ikinci kuşak antidepresanları temel alır.',
    keyDifferences: 'NICE NG222 hafif depresyonda ilacı ertelerken CANMAT 2023/2024 ve APA ortak hekim-hasta kararıyla seçilmiş erken farmakoterapiye izin verir.'
  },
  {
    disorderId: 'bipolar',
    disorderName: 'Bipolar Bozukluk (Mani & İdame)',
    category: 'Duygudurum Bozuklukları',
    canmat: {
      year: '2018 (ISBD)',
      firstLine: 'Mani: Lityum, Divalproex, Ketiyapin, Aripiprazol. İdame: Lityum (Düzey 1).',
      psychotherapy: 'Sosyal Ritim Terapisi (IPSRT), Aile Odaklı Terapi, BDT.',
      augmentation: 'Lityum + Divalproex veya Lityum + Atipik Antipsikotik.',
      specialHighlight: 'Bipolar I depresyonda tek başına antidepresan monoterapisi KESİNLİKLE önerilmez.'
    },
    apa: {
      year: '2002/2005',
      firstLine: 'Akut mani: Lityum, Valproat veya antipsikotik; şiddetliyse kombinasyon.',
      psychotherapy: 'Psikoeğitim, Aile Terapisi, BDT.',
      augmentation: 'İki duygudurum dengeleyici kombinasyonu veya EKT.',
      specialHighlight: 'Terapötik serum lityum (0.8-1.2 mEq/L akut; 0.6-0.8 mEq/L idame) düzeyi izlemi.'
    },
    nice: {
      year: '2014/2023-2025',
      firstLine: 'Mani: Haloperidol, Olanzapin, Risperidon veya Ketiyapin. İdame: Lityum.',
      psychotherapy: 'Bireysel veya grup psikoeğitimi, nüks erken uyarı işaretleri eğitimi.',
      augmentation: 'Lityum tolere edilemezse veya yetersizse Olanzapin/Ketiyapin ya da kısıtlamalara tabi Valproat.',
      specialHighlight: 'Doğurganlık çağındaki kadınlarda PPP olmadan Valproat kullanılmaz; güncel erkek üreme uyarıları eklidir.'
    },
    ranzcp: {
      year: '2020',
      firstLine: 'Akut mani: Antipsikotik veya Lityum. İdame: Lityum temel koruyucu.',
      psychotherapy: 'Uyku-uyanıklık stabilizasyonu, kriz önleme planı.',
      augmentation: 'Kombinasyon terapisi (Lityum + Valproat veya Lityum + SGA).',
      specialHighlight: 'Bipolar II depresyonunda Lamotrijin ve Ketiyapinin monoterapi gücü vurgulanır.'
    },
    consensusSummary: 'Lityum, dünya genelinde bipolar idame tedavisinde nüksü önlemede en güçlü kanıta ve gözlemsel anti-suisidal verilere sahip temel ajandır.',
    keyDifferences: 'NICE akut manide antipsikotikleri ilk sıraya koyarken, CANMAT ve APA Lityum ve Divalproex\'i uygun hastalarda eşdeğer ilk basamak kabul eder; Bipolar II depresyonunda antidepresan monoterapisi konusunda kılavuzlar arası nüans farkları vardır.'
  },
  {
    disorderId: 'scz',
    disorderName: 'Şizofreni ve Psikotik Bozukluklar',
    category: 'Psikotik Bozukluklar',
    canmat: {
      year: '2017 (CPA)',
      firstLine: 'İkinci Kuşak (Atipik) Antipsikotikler (Aripiprazol, Risperidon vb.).',
      psychotherapy: 'CBTp (Psikoz için BDT), Bilişsel İyileştirme (Cognitive Remediation).',
      augmentation: 'Dirençli olgularda DOĞRUDAN Klozapin protokolü.',
      specialHighlight: 'İlk atakta düşük doz başlanmalı, metabolik sendrom önleme erken planlanmalıdır.'
    },
    apa: {
      year: '2021',
      firstLine: 'Antipsikotik monoterapi (hastanın geçmiş tolerabilitesine göre seçilir).',
      psychotherapy: 'Sosyal beceri eğitimi, BDT, Destekli İstihdam.',
      augmentation: '2 başarısız antipsikotik denemesinden sonra Klozapin; Tardiv Diskinezide VMAT2 inhibitörü.',
      specialHighlight: 'Tedaviye uyumsuzluk riskinde Uzun Etkili Enjektabl (LAI) depo formlar erken önerilir.'
    },
    nice: {
      year: '2014',
      firstLine: 'Oral antipsikotik ilaç + CBTp ve Aile Müdahaleleri.',
      psychotherapy: 'Psikoz BDT\'si (en az 16 seans) ve aile müdahalesi (en az 10 seans).',
      augmentation: 'Tedaviye dirençli şizofrenide (TRS) gecikmeden Klozapin.',
      specialHighlight: 'Metabolik parametrelerin (kilo, şeker, lipitler, EKG/QTc) rutin kardiyovasküler takibi.'
    },
    ranzcp: {
      year: '2016',
      firstLine: 'İkinci kuşak antipsikotikler; hasta tercihi ve yan etki profiline göre.',
      psychotherapy: 'Psikososyal rehabilitasyon, sigara bırakma, madde kullanım yönetimi.',
      augmentation: 'Dirençte Klozapin; LAI erken evrede tartışılmalı.',
      specialHighlight: 'Kenevir ve amfetamin kullanımının nüks ve alevlenme üzerindeki yıkıcı etkisi.'
    },
    consensusSummary: 'Tedaviye dirençli şizofrenide (en az iki farklı antipsikotiğin yeterli doz/süre ve uyumlu kullanımına rağmen yanıtsızlık) KLOZAPİN en güçlü kanıta sahip seçenektir.',
    keyDifferences: 'NICE tüm hastalara en az 16 seans CBTp ve aile müdahalesini şart koşarken, APA ve Kanada kılavuzları biyolojik LAI depo geçişini ve VMAT2 inhibitörlerini daha ön planda tutar.'
  },
  {
    disorderId: 'gad',
    disorderName: 'Yaygın Anksiyete Bozukluğu (GAD)',
    category: 'Anksiyete Bozuklukları',
    canmat: {
      year: '2012/2014',
      firstLine: 'SSRI (Essitalopram, Sertralin), SNRI (Venlafaksin XR, Duloksetin), Pregabalin.',
      psychotherapy: 'Bilişsel Davranışçı Terapi (özellikle belirsizliğe tahammülsüzlük modülü).',
      augmentation: 'Buspiron, Hidroksizin veya atipik antipsikotik (Ketiyapin).',
      specialHighlight: 'Pregabalin somatik gerginlik ve uyku sorunlarında hızlı başlangıçlı 1. basamaktır.'
    },
    apa: {
      year: '2009/2014',
      firstLine: 'SSRI, SNRI veya BDT; Benzodiazepinler yalnızca çok kısa süreli akut yatıştırma içindir.',
      psychotherapy: 'Gevşeme teknikleri, BDT, Farkındalık (Mindfulness).',
      augmentation: 'Buspiron veya SNRI değişimi.',
      specialHighlight: 'Kronik gidişli bir bozukluk olduğundan idame tedavisi en az 1 yıl sürdürülmelidir.'
    },
    nice: {
      year: '2011/2019',
      firstLine: 'Sertralin (maliyet-etkinlik ve güvenlik avantajıyla ilk SSRI) veya BDT.',
      psychotherapy: 'Bireysel BDT veya Uygulamalı Gevşeme (Applied Relaxation).',
      augmentation: 'Pregabalin (SSRI/SNRI tolere edilemezse).',
      specialHighlight: 'Benzodiazepinlerin uzun süreli kullanımına KESİNLİKLE izin verilmez (bağımlılık riski).'
    },
    ranzcp: {
      year: '2018',
      firstLine: 'SSRI veya SNRI + BDT; yaşam tarzı (kafein kısıtlama, düzenli aerobik egzersiz).',
      psychotherapy: 'BDT ve endişe kayıtları tutma.',
      augmentation: 'Pregabalin veya SGA augmentasyonu.',
      specialHighlight: 'Komorbid depresyon ve alkol tüketimi araştırılmalıdır.'
    },
    consensusSummary: 'SSRI/SNRI ve BDT tüm kılavuzlarda 1. basamak; Benzodiazepinlerin uzun dönem kullanımı ise oy birliğiyle zararlı kabul edilir.',
    keyDifferences: 'NICE kılavuzu farmakoterapide doğrudan Sertralin\'i 1. basamak seçerken, CANMAT Pregabalin\'i SSRI/SNRI ile aynı düzeyde 1. basamak kabul eder.'
  },
  {
    disorderId: 'panic',
    disorderName: 'Panik Bozukluk & Agorafobi',
    category: 'Anksiyete Bozuklukları',
    canmat: {
      year: '2014',
      firstLine: 'SSRI (Sertralin, Essitalopram, Sitalopram, Paroksetin), SNRI (Venlafaksin XR) veya BDT.',
      psychotherapy: 'Panik Odaklı BDT (Bedensel hislere maruz bırakma - interoceptive exposure).',
      augmentation: 'SSRI + BDT kombinasyonu veya farklı bir SSRI/SNRI değişimi.',
      specialHighlight: 'İlk doz anksiyetesi nedeniyle başlangıç dozu depresyon dozunun yarısı olmalıdır.'
    },
    apa: {
      year: '2009',
      firstLine: 'SSRI, SNRI veya Panik BDT\'si. Ağır akut panikte geçici düşük doz benzodiazepin köprüsü.',
      psychotherapy: 'Bilişsel yeniden yapılandırma ve hiperventilasyon kontrolü.',
      augmentation: 'Klomipramin veya antikonvülzan alternatifler.',
      specialHighlight: 'Beklenti kaygısının (ya yine olursa) kırılması remisyonun anahtarıdır.'
    },
    nice: {
      year: '2011/2019',
      firstLine: 'BDT (haftalık 1-2 saatlik seanslar) veya SSRI (tercihen Sertralin).',
      psychotherapy: 'Kanıta dayalı Panik BDT\'si.',
      augmentation: 'SSRI tolere edilemezse İmipramin veya Klomipramin.',
      specialHighlight: 'Benzodiazepinler panik bozuklukta önerilmez; uzun vadeli prognozu kötüleştirir.'
    },
    ranzcp: {
      year: '2018',
      firstLine: 'SSRI / SNRI + BDT; agorafobik kaçınmaların in-vivo kırılması.',
      psychotherapy: 'Kademeli maruz bırakma (graduated exposure).',
      augmentation: 'Kombine tedavi; tedavi en az 12 ay sürdürülmelidir.',
      specialHighlight: 'Acil servis başvurularında organik tetkikler temizse kardiyoloji tekrarından kaçınılmalıdır.'
    },
    consensusSummary: 'Panik atak tedavisinde BDT ve SSRI/SNRI tam kontrole ulaştırır; kaçınma davranışları kırılmadan iyileşme sağlanamaz.',
    keyDifferences: 'APA akut panik krizinde ilk 1-2 hafta geçici benzodiazepin köprüsüne izin verirken; NICE ve RANZCP benzodiazepin kullanımını baştan reddeder.'
  },
  {
    disorderId: 'ocd',
    disorderName: 'Obsesif Kompulsif Bozukluk (OKB)',
    category: 'Obsesif Kompulsif Bozukluklar',
    canmat: {
      year: '2014',
      firstLine: 'Yüksek doz SSRI (Sertralin 200 mg, Essitalopram 20-30 mg) + ERP (Maruz Bırakma ve Tepkiyi Önleme).',
      psychotherapy: 'ERP (Exposure and Response Prevention) BDT altın standardı.',
      augmentation: 'Aripiprazol (Düzey 1) veya Risperidon gibi atipik antipsikotik ekleme.',
      specialHighlight: 'OKB\'de ilaç yanıt süresi en az 8-12 hafta hedef dozda beklenmelidir.'
    },
    apa: {
      year: '2007/2013',
      firstLine: 'Bilişsel Davranışçı Terapi (ERP) ve/veya SSRI monoterapisi.',
      psychotherapy: 'Bireysel ERP; hafif olgularda tek başına yeterlidir.',
      augmentation: 'Atipik antipsikotik augmentasyonu veya Klomipramin geçişi.',
      specialHighlight: 'Dirençli olgularda derin beyin uyarımı (DBS) son çare olarak onaylanmıştır.'
    },
    nice: {
      year: '2005/2020',
      firstLine: 'Hafif: Düşük/orta yoğunluklu ERP. Orta-Ağır: BDT (ERP) + SSRI kombinasyonu.',
      psychotherapy: 'En az 10 seans yapılandırılmış ERP.',
      augmentation: 'Farklı bir SSRI veya Klomipramin; ardından antipsikotik ekleme.',
      specialHighlight: 'Çocuklarda ve ergenlerde önce mutlaka ERP denenmeli, ilaç 2. adıma bırakılmalıdır.'
    },
    ranzcp: {
      year: '2018',
      firstLine: 'Yüksek doz SSRI + ERP; tedavi süresi remisyondan sonra en az 1-2 yıl sürdürülmelidir.',
      psychotherapy: 'ERP ve bilişsel yeniden yapılandırma.',
      augmentation: 'Aripiprazol veya Risperidon augmentasyonu.',
      specialHighlight: 'Kompulsiyonların kaygıyı geçici dindirip uzun vadede pekiştirdiği hastaya öğretilmelidir.'
    },
    consensusSummary: 'Tüm kılavuzlar OKB\'de ERP\'yi (Maruz Bırakma ve Tepkiyi Önleme) en etkili psikoterapi, yüksek doz SSRI\'yı ise temel farmakoterapi olarak kabul eder.',
    keyDifferences: 'Tüm kılavuzlar antipsikotik augmentasyonunda hemfikirdir; ancak CANMAT ve RANZCP Aripiprazol\'ü metabolik avantajı nedeniyle Risperidon\'un önüne koymaktadır.'
  },
  {
    disorderId: 'aud',
    disorderName: 'Alkol Kullanım Bozukluğu (AUD)',
    category: 'Madde & Alkol',
    canmat: {
      year: '2023 (CMAJ)',
      firstLine: 'Naltrekson (50 mg/gün) veya Akamprosat; motivasyonel görüşme.',
      psychotherapy: 'Motivasyonel Görüşme (MI), BDT, 12 Adım katılımı.',
      augmentation: 'Gabapentin veya Topiramat alternatifleri.',
      specialHighlight: 'Opioid kullananlarda Naltrekson KONTRENDİKEDİR; karaciğer fonksiyon takibi gereklidir.'
    },
    apa: {
      year: '2018',
      firstLine: 'Naltrekson (oral veya aylık IM depo) ve Akamprosat birinci basamaktır.',
      psychotherapy: 'BDT, İlişki Terapisi, Nüks Önleme.',
      augmentation: 'Topiramat ve Gabapentin 2. basamak önerilerdir.',
      specialHighlight: 'Hedef tam ayıklık olabileceği gibi tüketim miktarını ve sıklığını azaltmak da olabilir.'
    },
    nice: {
      year: '2011/2020',
      firstLine: 'Akut detoks için Klordiazepoksit/Diazepam; idame fazında Akamprosat veya oral Naltrekson.',
      psychotherapy: 'Bireysel BDT ve davranışsal terapiler.',
      augmentation: 'Disülfiram (yalnızca gözetim altında içebilecek motive hastalarda).',
      specialHighlight: 'Wernicke Ensefalopatisi riskinde parenteral yüksek doz Tiamin (B1) verilmelidir.'
    },
    ranzcp: {
      year: '2019',
      firstLine: 'Akut yoksunlukta semptom tetiklemeli benzodiazepin; idame için Akamprosat veya Naltrekson.',
      psychotherapy: 'Zarar azaltma, BDT ve toplum destek grupları.',
      augmentation: 'Baklofen veya Topiramat.',
      specialHighlight: 'Glukoz infüzyonunda parenteral tiamin gecikmeden verilmelidir; ancak akut hipoglisemi tedavisi tiamin beklenerek ertelenmez.'
    },
    consensusSummary: 'Naltrekson (aşermeyi azaltma) ve Akamprosat (ayıklığı sürdürme) dünya genelinde yüksek kanıtlı birinci basamak idame ilaçlarıdır.',
    keyDifferences: 'NICE ve RANZCP akut çekilmede CIWA-Ar temelli protokolleri sıkı şartlara bağlarken; Kanada ve APA kılavuzları ayaktan Naltrekson kullanımını birinci basamak hekimlerinin de rahatça başlamasını tavsiye eder.'
  }
];

export const GuidelineComparisonMap: React.FC = () => {
  const { isEn } = useLanguage();
  const [selectedDisorderId, setSelectedDisorderId] = useState<string>('mdd');

  const activeData = COMPARISON_MAP_DATA.find(d => d.disorderId === selectedDisorderId) || COMPARISON_MAP_DATA[0];
  const getTabTitle = (d: GuidelineComparisonData) => {
    if (!isEn) return d.disorderName;
    const mappedId = d.disorderId === 'scz' ? 'schizophrenia' : d.disorderId === 'aud' ? 'alcohol_use' : d.disorderId;
    return ENGLISH_DISORDER_NAMES[mappedId]?.name || d.disorderName;
  };

  return (
    <div className="space-y-5">
      {/* Top Banner */}
      <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl space-y-2.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#D5DEE7] text-[#1B2A41] flex items-center justify-center shrink-0">
              <GitCompare className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#566A77]">
                <span className="uppercase tracking-wider font-bold text-[#1B2A41]">
                  {isEn ? 'Quick Comparison Matrix' : 'Hızlı Karşılaştırma Haritası'}
                </span>
                <span className="hidden sm:inline">·</span>
                <span className="hidden sm:inline">CANMAT · APA · NICE · RANZCP</span>
              </div>
              <h2 className="text-lg sm:text-xl font-bold text-[#0F1C2E] font-serif mt-0.5">
                {isEn
                  ? 'Cross-Guideline Comparison & Consensus Map'
                  : 'Kılavuzlar Arası Karşılaştırma & Konsensüs Haritası'}
              </h2>
            </div>
          </div>

          <span className="text-xs font-mono px-3 py-1 bg-white border border-[#D5DEE7] rounded-lg text-[#1B2A41] font-semibold self-start sm:self-auto">
            {isEn ? '7 Major Clinical Domains' : '7 Ana Hastalık Alanı'}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#3B4E5C] leading-relaxed max-w-3xl">
          {isEn
            ? 'Compare first-line pharmacotherapy, psychotherapy, augmentation strategies, and subtle regional nuances across major psychiatric guidelines (Canada, USA, UK, Australia/NZ).'
            : 'Farklı ülkelerin (Kanada, ABD, Birleşik Krallık, Avustralya) önde gelen psikiyatri kılavuzlarının 1. basamak ilaç, psikoterapi, güçlendirme ve kritik nüanslarını tek ekranda karşılaştırın.'}
        </p>
      </div>

      {/* Disease Selector Buttons */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none p-1.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl">
        {COMPARISON_MAP_DATA.map((d) => (
          <button
            key={d.disorderId}
            type="button"
            onClick={() => setSelectedDisorderId(d.disorderId)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
              selectedDisorderId === d.disorderId
                ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-bold'
                : 'bg-transparent text-[#3B4E5C] border-transparent hover:bg-white/80 hover:text-[#1B2A41]'
            }`}
          >
            {getTabTitle(d)}
          </button>
        ))}
      </div>

      {/* Consensus & Key Differences Callout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 bg-[#E9EEF3] border border-[#c6ded0] rounded-2xl space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#1B2A41] font-mono uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-[#1B2A41] shrink-0" />
            <span>{isEn ? 'Global Guideline Consensus' : 'Kılavuzlar Arası Küresel Uzlaşı (Konsensüs)'}</span>
          </div>
          <p className="text-xs sm:text-sm text-[#0F1C2E] leading-relaxed">
            {activeData.consensusSummary}
          </p>
        </div>

        <div className="p-4 bg-[#f6ecd6] border border-[#e6d5ad] rounded-2xl space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#724e10] font-mono uppercase tracking-wider">
            <AlertCircle className="w-4 h-4 text-[#724e10] shrink-0" />
            <span>{isEn ? 'Key Divergences & Nuances' : 'Önemli Ayrışmalar & Nüanslar'}</span>
          </div>
          <p className="text-xs sm:text-sm text-[#0F1C2E] leading-relaxed">
            {activeData.keyDifferences}
          </p>
        </div>
      </div>

      {/* 4-Pillar Comparison Grid (CANMAT vs APA vs NICE vs RANZCP) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { code: 'CANMAT', country: isEn ? 'Canada' : 'Kanada', data: activeData.canmat },
          { code: 'APA', country: isEn ? 'USA' : 'ABD', data: activeData.apa },
          { code: 'NICE', country: isEn ? 'UK' : 'Birleşik Krallık', data: activeData.nice },
          { code: 'RANZCP', country: isEn ? 'Australia & NZ' : 'Avustralya & YZ', data: activeData.ranzcp }
        ].map((item) => (
          <div key={item.code} className="p-5 bg-white border border-[#D5DEE7] rounded-2xl space-y-3.5 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-2.5">
                <span className="font-bold text-sm text-[#1B2A41] font-mono uppercase">{item.code}</span>
                <span className="text-[11px] font-mono px-2 py-0.5 bg-[#F7F8F6] text-[#3B4E5C] border border-[#D5DEE7] rounded-md">
                  {item.country} · {item.data.year}
                </span>
              </div>

              <div className="space-y-2.5 text-xs">
                <div className="p-3 bg-[#E9EEF3] rounded-xl border border-[#D5DEE7]">
                  <span className="font-bold text-[#1B2A41] block font-mono text-[10px] uppercase mb-0.5">
                    {isEn ? '1st-Line Medication:' : '1. Basamak İlaç:'}
                  </span>
                  <span className="text-[#0F1C2E] leading-relaxed">{item.data.firstLine}</span>
                </div>

                <div className="p-3 bg-[#F7F8F6] rounded-xl border border-[#D5DEE7]">
                  <span className="font-bold text-[#1B2A41] block font-mono text-[10px] uppercase mb-0.5">
                    {isEn ? 'Psychotherapy:' : 'Psikoterapi:'}
                  </span>
                  <span className="text-[#3B4E5C] leading-relaxed">{item.data.psychotherapy}</span>
                </div>

                <div className="p-3 bg-[#F7F8F6] rounded-xl border border-[#D5DEE7]">
                  <span className="font-bold text-[#1B2A41] block font-mono text-[10px] uppercase mb-0.5">
                    {isEn ? 'Augmentation:' : 'Augmentasyon:'}
                  </span>
                  <span className="text-[#3B4E5C] leading-relaxed">{item.data.augmentation}</span>
                </div>
              </div>
            </div>

            <div className="pt-2.5 border-t border-[#D5DEE7] text-xs text-[#3B4E5C] leading-relaxed">
              <strong className="text-[#1B2A41] font-mono text-[10px] uppercase">
                {isEn ? 'Key Highlight: ' : 'Öne Çıkan: '}
              </strong>
              {item.data.specialHighlight}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
