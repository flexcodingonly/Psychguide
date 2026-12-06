import { ClinicalScale } from '../../types';

export const ADDICTION_SCALES: ClinicalScale[] = [
  {
    id: 'audit',
    code: 'AUDIT',
    name: 'Alkol Kullanım Bozuklukları Tanıma Testi (AUDIT)',
    officialName: 'Alcohol Use Disorders Identification Test (AUDIT)',
    officialVersion: '10 Maddelik DSÖ Tarama Ölçeği (0–40 Puan; 1–8. Madde 0–4, 9–10. Madde 0/2/4)',
    officialItemCount: 10,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Erişkin bireylerde tehlikeli ve zararlı alkol kullanım taraması',
    ageRange: '18+ yaş',
    category: 'Bağımlılık Ölçekleri',
    targetCondition: 'Tehlikeli/Zararlı Alkol Kullanımı Taraması',
    description:
      'Orijinal DSÖ AUDIT ölçeği 10 maddeden (0–40 puan) oluşur. Arayüzde son 3 madde (hafıza kaybı/blackout, yaralanma ve çevre endişesi) yer almadığı için puanlama devre dışıdır.',
    timeframe: 'Son 1 yıl',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Saatçioğlu Ö, Evren C, Çakmak D. Alkol Kullanım Bozuklukları Tanıma Testi (AUDIT)\'nin Türkçe geçerlik ve güvenirliği. Türkiye\'de Psikiyatri. 2002;4(2):107-113 (birincil yayın detayları doğrulanmalıdır).',
    licenseNote: 'DSÖ açık erişimli aracıdır; ancak 7/10 eksik madde seti üzerinden kesme puanı hesaplamak geçersiz olduğundan puanlama kapalıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal AUDIT 10 maddeden (0–40 puan) oluşur; burada 7 madde yer aldığı için puanlama ve risk sınıflandırması devre dışıdır.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (7/10) nedeniyle puanlama kapalıdır.',
    limitations: [
      'Standart içki tanımı ülkelere göre gram alkol açısından farklılık gösterebilir (DSÖ genel referansı 10 g saf alkol; ABD NIAAA 14 g).',
      'AUDIT tarama aracıdır; alkol yoksunluğu şiddetini ölçmez ve yoksunlukta tıbbi değerlendirme gerektirir.'
    ],
    questions: [
      { id: 1, text: '10 Madde Yapısı: Tüketim (1–3. madde: sıklık, miktar, 6+ içki), Bağımlılık belirtileri (4–6. madde), Zarar/sorunlar (7–10. madde)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 40, severity: 'Orijinal 10 Maddelik AUDIT Referansı (0–40 Puan)', actionAdvice: 'Tam 10 maddelik DSÖ ölçeğinde 0–7 düşük risk, 8–15 tehlikeli kullanım, 16–19 zararlı kullanım, >=20 olası bağımlılık / ileri değerlendirme eşiği olarak kullanılır.' }
    ],
    reference: 'Babor TF, Higgins-Biddle JC, Saunders JB, Monteiro MG. AUDIT: The Alcohol Use Disorders Identification Test. 2nd ed. WHO; 2001.',
    references: [
      'Babor TF, et al. WHO AUDIT Guidelines for Use in Primary Care. 2nd ed. World Health Organization; 2001.'
    ]
  },
  {
    id: 'ciwa',
    code: 'CIWA-Ar',
    name: 'CIWA-Ar Alkol Yoksunluğu Değerlendirme Ölçeği',
    officialName: 'Clinical Institute Withdrawal Assessment for Alcohol, Revised (CIWA-Ar)',
    officialVersion: '10 Maddelik Klinisyen Gözlem + Hasta Bildirimi Ölçeği (0–67 Puan)',
    officialItemCount: 10,
    administrationType: 'Klinisyen Derecelendirmeli',
    targetPopulation: 'Alkol yoksunluğu şüphesi olan hastalar',
    ageRange: '18+ yaş',
    category: 'Bağımlılık Ölçekleri',
    targetCondition: 'Akut Alkol Yoksunluk Şiddeti İzlemi',
    description:
      'Orijinal CIWA-Ar 10 maddeden (0–67 puan; ilk 9 madde 0–7 arası tüm tam sayılar, oryantasyon 0–4) oluşur. Arayüzde yalnızca 7 özet madde yer aldığı ve ara puanlar eksik olduğu için puanlama devre dışıdır.',
    timeframe: 'Muayene anı (seri takip)',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'CIWA-Ar Türkçe standardizasyonu/yayın referansı birincil kaynak üzerinden doğrulanmalıdır.',
    licenseNote: 'Klinik pratikte yaygın kullanılan açık ölçektir; ancak 7/10 eksik madde ve eksik ara puanlarla semptom tetiklemeli benzodiazepin dozu hesaplamak klinik güvenlik riski taşıdığından puanlama kapatılmıştır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal CIWA-Ar 10 maddeden (0–67 puan) oluşur (işitsel/görsel halüsinasyon ve baş ağrısı eksik, ara puanlar eksik); otomatik benzodiazepin önerisi güvenlik riski nedeniyle kapatılmıştır.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (7/10) ve klinik güvenlik kısıtı nedeniyle puanlama kapalıdır.',
    limitations: [
      'CIWA-Ar hastanın sözel katılımına ve öz-bildirimine dayanır; deliryum, koma, ağır ajitasyon, dil bariyeri veya komorbid tıbbi akut hastalık durumunda güvenilir değildir ve kullanılmamalıdır (ASAM Alcohol Withdrawal Management Guideline).',
      'ASAM kılavuzuna göre tam 10 maddelik CIWA-Ar\'da <=9 hafif/yok, 10–18 orta, >=19 şiddetli alkol yoksunluğu olarak sınıflandırılır.'
    ],
    questions: [
      { id: 1, text: '10 Madde: Bulantı/kusma, tremor, paroksismal terleme, anksiyete, ajitasyon, dokunsal/işitsel/görsel algı bozuklukları, baş ağrısı/dolgunluk, oryantasyon (0–67 puan)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 67, severity: 'Orijinal 10 Maddelik CIWA-Ar Referansı (0–67 Puan)', actionAdvice: 'ASAM kılavuzu uyarınca >=19 şiddetli yoksunluk, 10–18 orta yoksunluktur; tedavi kararı vitaller, nöbet/DT öyküsü ve yüz yüze acil/yataklı birim değerlendirmesi ile verilir.' }
    ],
    reference: 'Sullivan JT, Sykora K, Schneiderman J, Naranjo CA, Sellers EM. Br J Addict. 1989;84(11):1353-1357; ASAM Clinical Practice Guideline on Alcohol Withdrawal Management.',
    references: [
      'Sullivan JT, et al. Br J Addict. 1989;84(11):1353-1357.',
      'The ASAM Clinical Practice Guideline on Alcohol Withdrawal Management. J Addict Med. 2020;14(3S Suppl 1):1-72.'
    ]
  },
  {
    id: 'dast10',
    code: 'DAST-10',
    name: 'Madde Kötüye Kullanımı Tarama Testi (DAST-10)',
    officialName: 'Drug Abuse Screening Test (DAST-10)',
    officialVersion: '10 Maddelik Evet/Hayır Öz-Bildirim Ölçeği (0–10 Puan)',
    officialItemCount: 10,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Alkol dışı reçetesiz veya reçeteli ilaç/madde kötüye kullanımı taraması yapılan erişkinler',
    ageRange: '18+ yaş',
    category: 'Bağımlılık Ölçekleri',
    targetCondition: 'Madde Kullanım Problemi Taraması',
    description:
      'Orijinal DAST-10 10 maddeden (0–10 puan) oluşur ve 3. madde ters puanlanır. Arayüzde yalnızca 8 madde yer aldığı ve 3. madde yönergesi/puanlaması orijinalle uyumsuz olduğu için puanlama devre dışıdır.',
    timeframe: 'Son 12 ay',
    turkishFormStatus: 'Kısmi/özet madde örneği (tam form değil)',
    turkishValidationRef: 'Evren C, Ögel K, Demirci AC, Evren B, Yavuz BG, Bozkurt M. Psychometric properties of the Turkish version of the Drug Abuse Screening Test (DAST-10) in probationers / madde kullanıcıları (birincil yayın detayları doğrulanmalıdır).',
    licenseNote: 'Skinner HA / CAMH telif ve kullanım koşullarına tabidir; 8/10 eksik madde nedeniyle puanlama kapatılmıştır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal DAST-10 10 maddeden oluşur (3. madde ters puanlıdır); burada 8 madde yer aldığı için puanlama kapalıdır.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (8/10) nedeniyle puanlama kapalıdır.',
    limitations: [
      'DAST-10 alkol ve tütünü kapsamaz; yalnızca diğer psikoaktif maddeleri ve reçeteli ilaçların kötüye kullanımını tarar.'
    ],
    questions: [
      { id: 1, text: '10 Evet/Hayır Maddesi (Alkol dışı madde kullanımı, çoklu madde, bırakabilme [ters madde], blackout, suçluluk, aile şikayeti, ihmal/yasa dışı davranış, yoksunluk, tıbbi sorun)', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 10, severity: 'Orijinal 10 Maddelik DAST-10 Referansı (0–10 Puan)', actionAdvice: 'Tam 10 maddelik formda 0 bildirim yok, 1–2 düşük, 3–5 orta (ek değerlendirme), 6–8 ciddi, 9–10 ağır düzey olarak sınıflandırılır.' }
    ],
    reference: 'Skinner HA. The Drug Abuse Screening Test. Addict Behav. 1982;7(4):363-371.',
    references: [
      'Skinner HA. Addict Behav. 1982;7(4):363-371.'
    ]
  },
  {
    id: 'fnbt',
    code: 'FNBT',
    name: 'Fagerström Nikotin Bağımlılık Testi (FNBT)',
    officialName: 'Fagerström Test for Nicotine Dependence (FTND / Fagerström Test for Cigarette Dependence)',
    officialVersion: '6 Maddelik Tam Öz-Bildirim Ölçeği (0–10 Puan)',
    officialItemCount: 6,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Sigara kullanan erişkin bireyler',
    ageRange: '18+ yaş (tütün kullanımı olan bireyler)',
    category: 'Bağımlılık Ölçekleri',
    targetCondition: 'Fiziksel Nikotin / Sigara Bağımlılığı Düzeyi',
    description:
      'Günün ilk sigarasını yakma süresi ve günlük sigara miktarı ağırlıklı olmak üzere sigaraya bağlı fiziksel bağımlılık düzeyini 6 maddede (0–10 puan) ölçen tam ve geçerli açık ölçek formudur.',
    timeframe: 'Mevcut günlük sigara kullanım alışkanlığı',
    turkishFormStatus: 'Tam ve geçerli açık form',
    turkishValidationRef: 'Uysal MA, Kadakal F, Karşıdağ C, Bayram NG, Uysal O, Yılmaz V. Fagerstrom test for nicotine dependence: reliability in a Turkish sample and factor analysis. Tuberk Toraks. 2004;52(2):115-121.',
    licenseNote: 'Heatherton et al. (1991) / Fagerström KO; klinik ve akademik değerlendirmede açık atıfla serbestçe kullanılabilir.',
    scoringEnabled: true,
    validationStatus: 'active',
    scoringMode: 'sum',
    missingItemRule: 'Toplam puan ve bağımlılık düzeyi için 6 maddenin tamamı yanıtlanmalıdır.',
    limitations: [
      'Sadece konvansiyonel sigara kullanımına göre geliştirilmiştir; elektronik sigara/ısıtılmış tütün veya nargile için doğrudan doğrulanmamıştır.',
      'Farmakolojik sigara bırakma tedavisi (nikotin replasmanı, vareniklin, bupropion) kontrendikasyonlar ve tıbbi öykü değerlendirilerek hekim tarafından düzenlenir.'
    ],
    questions: [
      { id: 1, text: 'Günün ilk sigarasını uyandıktan ne kadar sonra içersiniz?', options: [{ label: '60 dakikadan sonra (0)', value: 0 }, { label: '31–60 dakika içinde (1)', value: 1 }, { label: '6–30 dakika içinde (2)', value: 2 }, { label: 'İlk 5 dakika içinde (3)', value: 3 }] },
      { id: 2, text: 'Sigara içmenin yasak olduğu yerlerde (kütüphane, hastane, sinema vb.) içmemek için zorlanır mısınız?', options: [{ label: 'Hayır (0)', value: 0 }, { label: 'Evet (1)', value: 1 }] },
      { id: 3, text: 'Vazgeçmekte en çok zorlandığınız sigara hangisidir?', options: [{ label: 'Diğer herhangi biri (0)', value: 0 }, { label: 'Sabah ilk sigara (1)', value: 1 }] },
      { id: 4, text: 'Günde kaç adet sigara içiyorsunuz?', options: [{ label: '10 veya daha az (0)', value: 0 }, { label: '11–20 adet (1)', value: 1 }, { label: '21–30 adet (2)', value: 2 }, { label: '31 veya daha fazla (3)', value: 3 }] },
      { id: 5, text: 'Sabahları günün diğer saatlerine göre daha sık mı sigara içersiniz?', options: [{ label: 'Hayır (0)', value: 0 }, { label: 'Evet (1)', value: 1 }] },
      { id: 6, text: 'Günün çoğunu yatakta geçirecek kadar hasta olduğunuzda bile sigara içer misiniz?', options: [{ label: 'Hayır (0)', value: 0 }, { label: 'Evet (1)', value: 1 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 2, severity: 'Çok Düşük Fiziksel Bağımlılık', actionAdvice: 'Fiziksel nikotin bağımlılığı çok düşüktür. Davranışsal danışmanlık ve bırakma planı desteği önceliklidir.' },
      { minScore: 3, maxScore: 4, severity: 'Düşük Fiziksel Bağımlılık', actionAdvice: 'Düşük düzeyde fiziksel bağımlılık. Davranışsal destek ile birlikte gerekirse sigara bırakma polikliniği değerlendirmesi uygundur.' },
      { minScore: 5, maxScore: 5, severity: 'Orta Düzey Fiziksel Bağımlılık', actionAdvice: 'Orta düzey bağımlılık. Davranışsal danışmanlık ve hekim değerlendirmesiyle uygun bırakma tedavisi seçenekleri ele alınmalıdır.' },
      { minScore: 6, maxScore: 7, severity: 'Yüksek Fiziksel Bağımlılık', actionAdvice: 'Yüksek fiziksel bağımlılık. Yapılandırılmış tütün bırakma desteği ve kontrendikasyon yoksa hekim gözetiminde farmakoterapi değerlendirilir.' },
      { minScore: 8, maxScore: 10, severity: 'Çok Yüksek Fiziksel Bağımlılık', actionAdvice: 'Çok yüksek biyolojik nikotin bağımlılığı. Sigara bırakma polikliniğinde yoğun davranışsal takip ve hekim kontrolünde farmakoterapi planlanması önerilir.' }
    ],
    reference: 'Heatherton TF, Kozlowski LT, Frecker RC, Fagerström KO. Br J Addict. 1991;86(9):1119-1127; Uysal MA, et al. Tuberk Toraks. 2004.',
    references: [
      'Heatherton TF, Kozlowski LT, Frecker RC, Fagerström KO. Br J Addict. 1991;86(9):1119-1127.',
      'Uysal MA, et al. Tuberk Toraks. 2004;52(2):115-121.'
    ]
  }
];
