import React, { useState } from 'react';
import { 
  GitCompare, 
  MapPin, 
  Compass, 
  CheckCircle2, 
  AlertCircle, 
  Globe, 
  BookOpen, 
  ShieldCheck, 
  Sparkles,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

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
      year: '2016',
      firstLine: 'SSRI, SNRI, Vortioksetin, Bupropion XL, Mirtazapin monoterapisi.',
      psychotherapy: 'BDT, Kişilerarası Terapi (IPT), Davranışsal Aktivasyon.',
      augmentation: 'Aripiprazol (Düzey 1), Ketiyapin, Risperidon veya Lityum.',
      specialHighlight: 'Bilişsel şikayetlerde Vortioksetin; ağrılı durumlarda Duloksetin/Venlafaksin önceliklidir.'
    },
    apa: {
      year: '2010',
      firstLine: 'SSRI, SNRI, Bupropion, Mirtazapin; hafif olgularda tek başına psikoterapi.',
      psychotherapy: 'BDT, Psikodinamik Terapi, IPT.',
      augmentation: 'Lityum, Tiroid hormonu (T3), ikinci kuşak antipsikotik.',
      specialHighlight: 'Akut (6-12 hf), sürdürüm (4-9 ay) ve rekürran olgularda yıllarca süren idame fazı.'
    },
    nice: {
      year: '2019/2022',
      firstLine: 'Hafif: Düşük yoğunluklu BDT, grup egzersizi. Orta-Ağır: Jenerik SSRI + BDT.',
      psychotherapy: 'Bireysel BDT, IPT, Davranışsal Aktivasyon.',
      augmentation: 'Lityum veya antipsikotik ekleme (uzman psikiyatrist gözetiminde).',
      specialHighlight: 'Hafif depresyonda ilk seçenek ilaç DEĞİLDİR; hiperbolik kademeli ilaç bırakma vurgulanır.'
    },
    ranzcp: {
      year: '2020',
      firstLine: 'Biyopsikososyal yaklaşım + SSRI/SNRI + yaşam tarzı (uyku, beslenme).',
      psychotherapy: 'BDT, Kabul ve Kararlılık Terapisi (ACT), Psikodinamik Terapi.',
      augmentation: 'Lityum veya SGA (Aripiprazol, Ketiyapin, Olanzapin).',
      specialHighlight: 'Unipolar-bipolar ayrımı ve sirkadiyen ritim/ışık terapisi entegrasyonu.'
    },
    consensusSummary: 'Tüm kılavuzlar orta ve ağır depresyonda SSRI/SNRI + BDT kombinasyonunu altın standart kabul eder.',
    keyDifferences: 'NICE hafif vakalarda ilacı ertelerken, APA ve CANMAT hekim-hasta ortak kararıyla erken farmakoterapiye izin verir. CANMAT atipik antipsikotik augmentasyonunu Lityumun önüne koyarken, APA geleneksel olarak Lityumu ilk sırada tutar.'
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
      year: '2014/2020',
      firstLine: 'Mani: Haloperidol, Olanzapin, Risperidon veya Ketiyapin. İdame: Lityum.',
      psychotherapy: 'Bireysel veya grup psikoeğitimi, nüks erken uyarı işaretleri eğitimi.',
      augmentation: 'Lityum tolere edilemezse Valproat veya Olanzapin.',
      specialHighlight: 'Doğurganlık çağındaki kadınlarda Valproat teratojenite nedeniyle KONTRENDİKEDİR.'
    },
    ranzcp: {
      year: '2020',
      firstLine: 'Akut mani: Antipsikotik veya Lityum. İdame: Lityum temel koruyucu.',
      psychotherapy: 'Uyku-uyanıklık stabilizasyonu, kriz önleme planı.',
      augmentation: 'Kombinasyon terapisi (Lityum + Valproat veya Lityum + SGA).',
      specialHighlight: 'Bipolar II depresyonunda Lamotrijin ve Ketiyapinin monoterapi gücü vurgulanır.'
    },
    consensusSummary: 'Lityum, tüm dünyada bipolar idame tedavisinde nüksü ve intiharı önleyen TARTIŞMASIZ ilk seçenektir.',
    keyDifferences: 'NICE akut manide doğrudan antipsikotikleri ilk sıraya koyarken, CANMAT ve APA Lityum ve Divalproex\'i antipsikotiklerle eşdeğer ilk basamak kabul eder.'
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
    consensusSummary: 'Tedaviye dirençli olgularda (en az iki farklı antipsikotiğe yanıtsızlık) KLOZAPİN dünya çapında tek kanıtlanmış altın standarttır.',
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
      specialHighlight: 'Tiamin desteği glukoz infüzyonundan ÖNCE yapılmalıdır.'
    },
    consensusSummary: 'Naltrekson (aşermeyi azaltma) ve Akamprosat (ayıklığı sürdürme) dünya genelinde en yüksek kanıtlı birinci basamak idame ilaçlarıdır.',
    keyDifferences: 'NICE ve RANZCP akut çekilmede CIWA-Ar temelli protokolleri sıkı şartlara bağlarken; Kanada ve APA kılavuzları ayaktan Naltrekson kullanımını birinci basamak hekimlerinin de rahatça başlamasını tavsiye eder.'
  }
];

export const GuidelineComparisonMap: React.FC = () => {
  const [selectedDisorderId, setSelectedDisorderId] = useState<string>('mdd');

  const activeData = COMPARISON_MAP_DATA.find(d => d.disorderId === selectedDisorderId) || COMPARISON_MAP_DATA[0];

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <div className="p-4 sm:p-5 bg-gradient-to-r from-neutral-900 via-neutral-900 to-neutral-800 text-white rounded-2xl shadow-sm space-y-2">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center shrink-0">
              <GitCompare className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold px-2 py-0.5 bg-blue-500/20 text-blue-300 border border-blue-500/30 rounded">
                  Hızlı Karşılaştırma Haritası
                </span>
                <span className="text-xs text-neutral-400 font-mono hidden sm:inline">•</span>
                <span className="text-xs text-neutral-300 font-mono hidden sm:inline">CANMAT vs APA vs NICE vs RANZCP</span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-white font-display mt-0.5">
                Kılavuzlar Arası Karşılaştırma & Konsensüs Haritası
              </h2>
            </div>
          </div>

          <span className="text-xs font-mono px-2.5 py-1 bg-white/10 border border-white/20 rounded-lg text-neutral-300 self-start sm:self-auto">
            7 Ana Hastalık Alanı
          </span>
        </div>

        <p className="text-xs text-neutral-300 leading-relaxed max-w-3xl">
          Farklı ülkelerin (Kanada, ABD, Birleşik Krallık, Avustralya) önde gelen psikiyatri kılavuzlarının 1. basamak ilaç, psikoterapi, güçlendirme ve kritik nüanslarını tek ekranda karşılaştırın.
        </p>
      </div>

      {/* Disease Selector Buttons */}
      <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none p-1 bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-xl shadow-2xs">
        {COMPARISON_MAP_DATA.map((d) => (
          <button
            key={d.disorderId}
            onClick={() => setSelectedDisorderId(d.disorderId)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer whitespace-nowrap active:scale-[0.98] ${
              selectedDisorderId === d.disorderId
                ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 border-neutral-900 dark:border-white shadow-2xs font-bold'
                : 'bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-750'
            }`}
          >
            {d.disorderName}
          </button>
        ))}
      </div>

      {/* Consensus & Key Differences Callout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="p-3.5 bg-emerald-50/80 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/40 rounded-xl space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 dark:text-emerald-300 font-mono uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Kılavuzlar Arası Küresel Uzlaşı (Konsensüs):</span>
          </div>
          <p className="text-xs text-emerald-950 dark:text-emerald-200 leading-relaxed">
            {activeData.consensusSummary}
          </p>
        </div>

        <div className="p-3.5 bg-amber-50/80 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-xl space-y-1">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 dark:text-amber-300 font-mono uppercase tracking-wider">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>Önemli Ayrışmalar & Nüanslar:</span>
          </div>
          <p className="text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
            {activeData.keyDifferences}
          </p>
        </div>
      </div>

      {/* 4-Pillar Comparison Grid (CANMAT vs APA vs NICE vs RANZCP) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* 1. CANMAT (Canada) */}
        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-xl space-y-3 shadow-2xs flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="text-base">🇨🇦</span>
                <span className="font-bold text-xs text-neutral-900 dark:text-white font-mono uppercase">CANMAT</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded">
                Kanada • {activeData.canmat.year}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2 bg-neutral-50 dark:bg-neutral-800/60 rounded border border-neutral-200/60 dark:border-neutral-750">
                <span className="font-bold text-neutral-900 dark:text-white block font-mono text-[10px] uppercase text-blue-600 dark:text-blue-400 mb-0.5">
                  1. Basamak İlaç:
                </span>
                <span className="text-neutral-700 dark:text-neutral-300 leading-snug">{activeData.canmat.firstLine}</span>
              </div>

              <div className="p-2 bg-neutral-50 dark:bg-neutral-800/60 rounded border border-neutral-200/60 dark:border-neutral-750">
                <span className="font-bold text-neutral-900 dark:text-white block font-mono text-[10px] uppercase text-emerald-600 dark:text-emerald-400 mb-0.5">
                  Psikoterapi:
                </span>
                <span className="text-neutral-700 dark:text-neutral-300 leading-snug">{activeData.canmat.psychotherapy}</span>
              </div>

              <div className="p-2 bg-neutral-50 dark:bg-neutral-800/60 rounded border border-neutral-200/60 dark:border-neutral-750">
                <span className="font-bold text-neutral-900 dark:text-white block font-mono text-[10px] uppercase text-purple-600 dark:text-purple-400 mb-0.5">
                  Augmentasyon:
                </span>
                <span className="text-neutral-700 dark:text-neutral-300 leading-snug">{activeData.canmat.augmentation}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400 leading-tight">
            <strong className="text-neutral-900 dark:text-white font-mono">Öne Çıkan: </strong>
            {activeData.canmat.specialHighlight}
          </div>
        </div>

        {/* 2. APA (USA) */}
        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-xl space-y-3 shadow-2xs flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="text-base">🇺🇸</span>
                <span className="font-bold text-xs text-neutral-900 dark:text-white font-mono uppercase">APA</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded">
                ABD • {activeData.apa.year}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2 bg-neutral-50 dark:bg-neutral-800/60 rounded border border-neutral-200/60 dark:border-neutral-750">
                <span className="font-bold text-neutral-900 dark:text-white block font-mono text-[10px] uppercase text-blue-600 dark:text-blue-400 mb-0.5">
                  1. Basamak İlaç:
                </span>
                <span className="text-neutral-700 dark:text-neutral-300 leading-snug">{activeData.apa.firstLine}</span>
              </div>

              <div className="p-2 bg-neutral-50 dark:bg-neutral-800/60 rounded border border-neutral-200/60 dark:border-neutral-750">
                <span className="font-bold text-neutral-900 dark:text-white block font-mono text-[10px] uppercase text-emerald-600 dark:text-emerald-400 mb-0.5">
                  Psikoterapi:
                </span>
                <span className="text-neutral-700 dark:text-neutral-300 leading-snug">{activeData.apa.psychotherapy}</span>
              </div>

              <div className="p-2 bg-neutral-50 dark:bg-neutral-800/60 rounded border border-neutral-200/60 dark:border-neutral-750">
                <span className="font-bold text-neutral-900 dark:text-white block font-mono text-[10px] uppercase text-purple-600 dark:text-purple-400 mb-0.5">
                  Augmentasyon:
                </span>
                <span className="text-neutral-700 dark:text-neutral-300 leading-snug">{activeData.apa.augmentation}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400 leading-tight">
            <strong className="text-neutral-900 dark:text-white font-mono">Öne Çıkan: </strong>
            {activeData.apa.specialHighlight}
          </div>
        </div>

        {/* 3. NICE (UK) */}
        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-xl space-y-3 shadow-2xs flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="text-base">🇬🇧</span>
                <span className="font-bold text-xs text-neutral-900 dark:text-white font-mono uppercase">NICE</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded">
                Birleşik Krallık • {activeData.nice.year}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2 bg-neutral-50 dark:bg-neutral-800/60 rounded border border-neutral-200/60 dark:border-neutral-750">
                <span className="font-bold text-neutral-900 dark:text-white block font-mono text-[10px] uppercase text-blue-600 dark:text-blue-400 mb-0.5">
                  1. Basamak İlaç:
                </span>
                <span className="text-neutral-700 dark:text-neutral-300 leading-snug">{activeData.nice.firstLine}</span>
              </div>

              <div className="p-2 bg-neutral-50 dark:bg-neutral-800/60 rounded border border-neutral-200/60 dark:border-neutral-750">
                <span className="font-bold text-neutral-900 dark:text-white block font-mono text-[10px] uppercase text-emerald-600 dark:text-emerald-400 mb-0.5">
                  Psikoterapi:
                </span>
                <span className="text-neutral-700 dark:text-neutral-300 leading-snug">{activeData.nice.psychotherapy}</span>
              </div>

              <div className="p-2 bg-neutral-50 dark:bg-neutral-800/60 rounded border border-neutral-200/60 dark:border-neutral-750">
                <span className="font-bold text-neutral-900 dark:text-white block font-mono text-[10px] uppercase text-purple-600 dark:text-purple-400 mb-0.5">
                  Augmentasyon:
                </span>
                <span className="text-neutral-700 dark:text-neutral-300 leading-snug">{activeData.nice.augmentation}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400 leading-tight">
            <strong className="text-neutral-900 dark:text-white font-mono">Öne Çıkan: </strong>
            {activeData.nice.specialHighlight}
          </div>
        </div>

        {/* 4. RANZCP (AUS, NZ) */}
        <div className="p-4 bg-white dark:bg-neutral-900 border border-neutral-200/90 dark:border-neutral-800 rounded-xl space-y-3 shadow-2xs flex flex-col justify-between">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-2">
              <div className="flex items-center gap-1.5">
                <span className="text-base">🇦🇺 🇳🇿</span>
                <span className="font-bold text-xs text-neutral-900 dark:text-white font-mono uppercase">RANZCP</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded">
                Avustralya & YZ • {activeData.ranzcp.year}
              </span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="p-2 bg-neutral-50 dark:bg-neutral-800/60 rounded border border-neutral-200/60 dark:border-neutral-750">
                <span className="font-bold text-neutral-900 dark:text-white block font-mono text-[10px] uppercase text-blue-600 dark:text-blue-400 mb-0.5">
                  1. Basamak İlaç:
                </span>
                <span className="text-neutral-700 dark:text-neutral-300 leading-snug">{activeData.ranzcp.firstLine}</span>
              </div>

              <div className="p-2 bg-neutral-50 dark:bg-neutral-800/60 rounded border border-neutral-200/60 dark:border-neutral-750">
                <span className="font-bold text-neutral-900 dark:text-white block font-mono text-[10px] uppercase text-emerald-600 dark:text-emerald-400 mb-0.5">
                  Psikoterapi:
                </span>
                <span className="text-neutral-700 dark:text-neutral-300 leading-snug">{activeData.ranzcp.psychotherapy}</span>
              </div>

              <div className="p-2 bg-neutral-50 dark:bg-neutral-800/60 rounded border border-neutral-200/60 dark:border-neutral-750">
                <span className="font-bold text-neutral-900 dark:text-white block font-mono text-[10px] uppercase text-purple-600 dark:text-purple-400 mb-0.5">
                  Augmentasyon:
                </span>
                <span className="text-neutral-700 dark:text-neutral-300 leading-snug">{activeData.ranzcp.augmentation}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400 leading-tight">
            <strong className="text-neutral-900 dark:text-white font-mono">Öne Çıkan: </strong>
            {activeData.ranzcp.specialHighlight}
          </div>
        </div>
      </div>
    </div>
  );
};
