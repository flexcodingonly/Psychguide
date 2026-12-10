import { Disorder } from '../../types';

export const NEUROCOG_NEURODEV_SLEEP_SYNDROMES: Disorder[] = [
  {
    id: 'alzheimer_ncd',
    name: 'Alzheimer Hastalığına Bağlı Nörobilişsel Bozukluk (Demans)',
    category: 'Nörobilişsel Bozukluklar',
    dsmCode: '331.0 / 294.1x (G30.9 + F02.8x)',
    icd11Code: '6D80',
    summary: 'Sinsi başlangıçlı ve yavaş ilerleyici epizodik bellek (yeni bilgi öğrenme ve hatırlama) kaybıyla başlayıp zamanla dil, yürütücü işlev, görsel-mekansal beceri ve davranışsal/psikotik semptomların (BPSD) eklendiği majör nörodejeneratif bozukluk.',
    coreCriteria: [
      'Majör Nörobilişsel Bozukluk ölçütlerinin karşılanması (günlük yaşam aktivitelerinde bağımsızlığı bozan kognitif düşüş).',
      'Sinsi başlangıç ve bir veya daha fazla bilişsel alanda (özellikle öğrenme ve bellek) kademeli progresyon.',
      'Klinik bulgular, aile öyküsü veya biyobelirteçlerle (BOS Aβ42/tau, amiloid PET, tipik medial temporal/hipokampal atrofi) olası Alzheimer etyolojisi.'
    ],
    durationRequired: 'Sinsi başlangıçlı, yıllar içinde ilerleyici kronik seyir.',
    exclusions: ['Deliryum, Major Depresyon ("psödodemans"), B12/folat/TSH eksikliği, normal basınçlı hidrosefali, subdural hematom, ilaç antikolinerjik yükü'],
    differentialDiagnosis: [
      { condition: 'Deliryum', distinguishingFeatures: 'Deliryum saatler-günler içinde akut başlar, dikkat ağır dalgalanır ve bilinç berraklığı bozulur; demansa süperempoze olabilir.' },
      { condition: 'Geriatrik Depresyon (Psödodemans)', distinguishingFeatures: 'Başlangıç daha alt-akuttur, hasta unutkanlığından aşırı yakınır ("Bilmiyorum" yanıtları sıktır), Alzheimer’da ise confabulation veya inkar daha sık görülür.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'Hafif-orta evrede Kolinesteraz İnhibitörleri (donepezil, rivastigmin, galantamin); orta-ağır evrede Memantin (NMDA antagonisti) eklenmesi veya monoterapisi. Davranışsal semptomlarda (BPSD) ilk adım ilaç dışı müdahalelerdir; şiddetli psikoz/saldırganlıkta düşük doz antipsikotik ancak demanslı yaşlıda mortalite/inme uyarısı ve kısa süre gözetilerek düşünülür.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (EAN / APA / NICE NG97)' },
      { category: 'Psikoterapi', recommendation: 'Bakımveren psikoeğitimi ve desteği, yapılandırılmış günlük rutin, bilişsel uyarım ve güvenli ev düzenlemesi.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Her yeni bilişsel yıkımda geri döndürülebilir nedenler (TSH, B12, folat, VDRL, kalsiyum, kraniyal MRG, polifarmasi/antikolinerjik yük) mutlaka taranmalıdır.',
      'Demans hastalarında uyku ilacı veya antipsikotik olarak kullanılan yüksek antikolinerjik ajanlar bilişsel işlevi hızla kötüleştirir.'
    ],
    dsm5TrNotes: 'Davranışsal bozukluk eşlik edip etmediği (ajitasyon, psikoz, depresyon) kodlanır.',
    icd11Notes: 'ICD-11 (6D80) erken ve geç başlangıç ile BPSD belirteçlerini ayırır.',
    references: ['APA DSM-5-TR (2022)', 'NICE NG97 Dementia Guideline', 'EAN Dementia Management Guideline (2020)']
  },
  {
    id: 'vascular_ncd',
    name: 'Vasküler Nörobilişsel Bozukluk (Vasküler Demans)',
    category: 'Nörobilişsel Bozukluklar',
    dsmCode: '290.40 (F01.5x)',
    icd11Code: '6D81',
    summary: 'Serebrovasküler olaylar (inme, laküner infarktlar, kronik subkortikal iskemi) ile zamansal ve nörogörüntüleme ilişkili yürütücü işlev yavaşlaması ve bilişsel yıkım.',
    coreCriteria: [
      'Kognitif defisitin başlangıcının bir veya daha fazla serebrovasküler olayla zamansal olarak ilişkili olması VEYA kompleks dikkat (işlem hızı) ve yürütücü işlevlerde belirgin düşüşle birlikte fokal nörolojik bulguların varlığı.',
      'Kraniyal BT/MRG’de önemli serebrovasküler parankimal hasar kanıtı (kortikal/subkortikal infarktlar veya yaygın beyaz cevher lezyonları).'
    ],
    durationRequired: 'Genellikle basamaklı (stepwise) veya subkortikal vasküler progresyon.',
    exclusions: ['Saf Alzheimer (mikst demans çok sıktır)', 'İnme sonrası akut deliryum'],
    differentialDiagnosis: [
      { condition: 'Alzheimer Hastalığı', distinguishingFeatures: 'Alzheimer sinsi ve düzgün ilerlerken klasik multi-infarkt vasküler demansta basamaklı düşüş, yürüyüş bozukluğu ve erken idrar inkontinansı daha sıktır.' }
    ],
    firstLineTreatments: [
      { category: 'Biyolojik / Diğer', recommendation: 'Agresif vasküler risk kontrolü (hipertansiyon, diyabet, hiperlipidemi, atriyal fibrilasyon antikoagülasyonu, antiagregan tedavi, sigara bırakma) sekonder önlemede esastır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AHA/ASA)' },
      { category: 'Farmakoterapi', recommendation: 'Saf vasküler demans için kolinesteraz inhibitörleri/memantin resmi onayı sınırlıdır (off-label/mikst demans varlığında düşünülebilir); vasküler depresyonda SSRI (sertralin/essitalopram) tercih edilir, TSA’dan kaçınılır.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Geç başlangıçlı depresyonda ("Vasküler Depresyon Hipotezi") subkortikal beyaz cevher hiperintensiteleri, apati, yürütücü işlev bozukluğu ve antidepresan direnci sık birliktelik gösterir.'
    ],
    dsm5TrNotes: 'Klinik pratikte Alzheimer + Vasküler ("Mikst NCD") oldukça yaygındır.',
    icd11Notes: 'ICD-11 (6D81) vasküler etyolojiyi nörogörüntülemeyle ilişkilendirir.',
    references: ['APA DSM-5-TR (2022)', 'Gorelick PB et al. Stroke AHA/ASA', 'WHO ICD-11 CDDR (6D81)']
  },
  {
    id: 'lewy_body_ncd',
    name: 'Lewy Cisimcikli Nörobilişsel Bozukluk (DLB)',
    category: 'Nörobilişsel Bozukluklar',
    dsmCode: '331.82 / 294.1x (G31.83 + F02.8x)',
    icd11Code: '6D82',
    summary: 'Dalgalanan dikkat ve uyanıklık, erken dönem tekrarlayan ayrıntılı görsel halüsinasyonlar, REM uykusu davranış bozukluğu (RBD) ve spontan parkinsonizmle karakterize, ANTİPSİKOTİK AŞIRI DUYARLILIĞI olan demans tipi.',
    coreCriteria: [
      'Özellikle dikkat ve yürütücü işlevlerde ilerleyici bilişsel yıkım (erken dönemde epizodik bellek Alzheimer kadar belirgin bozulmayabilir).',
      'Çekirdek özellikler (olası DLB ≥2): (1) Dikkat ve uyanıklıkta belirgin dalgalanmalar, (2) Tekrarlayan iyi biçimlenmiş ayrıntılı görsel halüsinasyonlar, (3) REM uyku davranış bozukluğu (rüyaları canlı eyleme dökme), (4) Kognitif düşüş başlangıcından sonra veya eşzamanlı spontan parkinsonizm.',
      'Destekleyici özellikler: ŞİDDETLİ NÖROLEPTİK DUYARLILIK, tekrarlayan düşmeler, otonomik disfonksiyon (ortostatik hipotansiyon).'
    ],
    durationRequired: 'Kognitif yıkım motor parkinsonizmle eşzamanlı veya ondan önce (veya <1 yıl içinde) başlar (Parkinson’da >1 yıl ise PDD).',
    exclusions: ['Deliryum, Parkinson hastalığına bağlı geç demans (>1 yıl kuralı)'],
    differentialDiagnosis: [
      { condition: 'Alzheimer Hastalığı', distinguishingFeatures: 'DLB’de çok erken ve canlı görsel halüsinasyonlar (hayvanlar/küçük insanlar), uyku-uyanıklık dalgalanması ve nöroleptik hipersensitivitesi belirgindir.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'Rivastigmin veya donepezil bilişsel dalgalanmaları ve görsel halüsinasyonları azaltmada ilk tercihtir. KRİTİK GÜVENLİK: Haloperidol ve 1. kuşak antipsikotiklerden KESİNLİKLE KAÇININ (ölümcül rijidite/NMS benzeri reaksiyon riski!). Kaçınılmaz şiddetli psikozda yalnızca pimavanserin (erişim ülkeye bağlı) veya çok düşük doz ketiapin/klozapin (yüksek dikkatle). RBD için melatonin veya düşük doz klonazepam.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (DLB Consortium / NICE NG97)' },
      { category: 'Biyolojik / Diğer', recommendation: 'Ortostatik hipotansiyon önlemleri, düşme önleme ve bakımveren eğitimi.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi' }
    ],
    clinicalPearls: [
      'DLB tanılı bir hastaya acil serviste ajitasyon veya halüsinasyon nedeniyle parenteral haloperidol yapmak ağır irreversible parkinsonizm, katatoni ve mortaliteye yol açabilir!'
    ],
    dsm5TrNotes: '"1 yıl kuralı" DLB ile Parkinson Demansı arasında ayırıcı çerçevedir.',
    icd11Notes: 'ICD-11 (6D82) çekirdek ve destekleyici klinik kriterleri McKeith konsensüsüyle uyumlu tutar.',
    references: ['McKeith IG et al. Neurology (4th Consensus Report)', 'NICE NG97', 'APA DSM-5-TR (2022)']
  },
  {
    id: 'frontotemporal_ncd',
    name: 'Frontotemporal Nörobilişsel Bozukluk (FTD)',
    category: 'Nörobilişsel Bozukluklar',
    dsmCode: '331.19 / 294.1x (G31.09 + F02.8x)',
    icd11Code: '6D83',
    summary: 'Genellikle 45–65 yaş aralığında başlayan; erken dönemde belirgin kişilik-davranış değişikliği (disinhibisyon, apati, empati kaybı, hiperfaji) veya ilerleyici dil bozukluğuyla (primer progresif afazi) giden demans.',
    coreCriteria: [
      'Sinsi başlangıç ve kademeli ilerleme.',
      'Davranışsal varyant (bvFTD — ≥3): davranışsal disinhibisyon, apati/inersiya, sempati/empati kaybı, perseveratif/stereotipik davranışlar, diyet değişiklikleri (tatlı aşerme/hiperoralite) ve göreceli bellek korunmasıyla yürütücü işlev kaybı.',
      'VEYA Dil varyantı: Primer Progresif Afazi (semantik, akıcı olmayan/agramatik veya logopenik).',
      'Nörogörüntülemede frontal ve/veya anterior temporal lob atrofisi/hipometabolizması.'
    ],
    durationRequired: 'Sinsi başlangıçlı ilerleyici seyir (erken yaş demanslarının önde gelen nedenlerindendir).',
    exclusions: ['Geç başlangıçlı bipolar mani, şizofreni, antisosyal kişilik veya majör depresyon'],
    differentialDiagnosis: [
      { condition: 'Geç Başlangıçlı Primer Psikiyatrik Bozukluk (Mani/Depresyon)', distinguishingFeatures: '50 yaş üstünde ilk kez ortaya çıkan sosyal uygunsuzluk, empati yitimi, stereotipik yeme/harçama davranışı mutlaka FTD (MRG/FDG-PET) açısından taranmalıdır.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'KOLİNESTERAZ İNHİBİTÖRLERİ (Donepezil/Rivastigmin) FTD’DE ETKİLİ DEĞİLDİR VE AJİTASYONU ARTIRABİLİR! Davranışsal disinhibisyon, obsesif/stereotipik yeme ve irritabilitede SSRI’lar (sertralin, paroksetin, sitalopram) veya trazodon (semptomatik off-label) tercih edilir.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi (AAN / Maudsley)' },
      { category: 'Psikoterapi', recommendation: 'Aileye yoğun psikoeğitim (hastanın kasıtlı kabalık değil frontal lob kaybı yaşadığı), çevresel yapılandırma, finansal/sürüş güvenliği planı ve dil/konuşma terapisi.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi' }
    ],
    clinicalPearls: [
      'FTD vakalarının %30–40’ında genetik aile öyküsü (C9orf72, MAPT, GRN mutasyonları; ALS ile ortak spektrum) bulunur.'
    ],
    dsm5TrNotes: 'Davranışsal ve dil varyantları ayrı belirtilir.',
    icd11Notes: 'ICD-11 (6D83) özellikle orta yaş psikiyatri başvurularında ayırıcı tanıyı vurgular.',
    references: ['Rascovsky K et al. Brain (FTDC Criteria)', 'APA DSM-5-TR (2022)', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'mild_ncd',
    name: 'Hafif Nörobilişsel Bozukluk (Mild Cognitive Impairment — MCI)',
    category: 'Nörobilişsel Bozukluklar',
    dsmCode: '331.83 (G31.84)',
    icd11Code: '6D71',
    summary: 'Kişinin önceki performansına göre bilişsel bir alanda hafif ama nesnel olarak ölçülebilen gerileme bulunması; buna karşın temel günlük yaşam aktivitelerinde bağımsızlığın (kompansatuar çabayla da olsa) korunması.',
    coreCriteria: [
      'Bir veya daha fazla bilişsel alanda (karmaşık dikkat, yürütücü işlev, öğrenme-bellek, dil, algısal-motor veya sosyal biliş) önceki düzeyden hafif gerileme kanıtı (nöropsikolojik testlerde genellikle normların 1–2 SD altı).',
      'Bilişsel defisitlerin fatura ödeme, ilaç yönetimi gibi karmaşık enstrümantal günlük yaşam aktivitelerinde bağımsızlığı ENGELLEMEMESİ (daha fazla çaba/telafi stratejisi gerekebilir).'
    ],
    durationRequired: 'Süreğen veya dalgalı kognitif düşüş (deliryum dışında).',
    exclusions: ['Majör Nörobilişsel Bozukluk / Demans (günlük bağımsızlık bozulmuştur)', 'Deliryum veya akut depresyon'],
    differentialDiagnosis: [
      { condition: 'Normal Yaşlanma', distinguishingFeatures: 'Normal yaşlanmada işlem hızı hafif yavaşlasa da nöropsikolojik standart skorlar yaş normları içinde kalır.' },
      { condition: 'Majör Nörobilişsel Bozukluk (Demans)', distinguishingFeatures: 'Temel ayrım günlük işlevlerde bağımsızlık kaybıdır.' }
    ],
    firstLineTreatments: [
      { category: 'Biyolojik / Diğer', recommendation: 'Geri döndürülebilir metabolik/ilaç nedenlerinin düzeltilmesi, işitme/görme düzeltimi, vasküler kontrol (tansiyon/diyabet), düzenli aerobik egzersiz (FINGER modeli), Akdeniz diyeti ve bilişsel/sosyal aktivite. Rutin kolinesteraz inhibitörleri saf MCI’da genellikle önerilmez.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AAN MCI Guideline / FINGER RCT)' },
      { category: 'Psikoterapi', recommendation: 'Telafi edici bellek stratejileri (takvim, alarm, ilaç kutusu) ve eşlik eden kaygı/depresyonun tedavisi.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi' }
    ],
    clinicalPearls: [
      'Amnestik MCI olgularının önemli bir bölümü yıllar içinde Alzheimer demansına progrese olsa da bir kısmı stabil kalır veya metabolik/uyku/duygudurum düzeltilmesiyle iyileşir.'
    ],
    dsm5TrNotes: 'Etyolojik alt tipler (Alzheimer, vasküler vb.) hafif NCD’de de kodlanır.',
    icd11Notes: 'ICD-11 (6D71) fonksiyonel bağımsızlığın korunmasını temel sınır olarak tutar.',
    references: ['Petersen RC et al. Neurology (AAN MCI Update)', 'Ngandu T et al. Lancet (FINGER)', 'APA DSM-5-TR (2022)']
  },
  {
    id: 'autism_spectrum',
    name: 'Otizm Spektrum Bozukluğu (OSB)',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '299.00 (F84.0)',
    icd11Code: '6A02',
    summary: 'Erken gelişim döneminde başlayan; tüm ortamlarda toplumsal iletişim ve etkileşimde kalıcı yetersizlikler ile kısıtlı, yineleyici davranış örüntüleri, ilgi alanları veya duyusal hassasiyetlerle karakterize nörogelişimsel durum.',
    coreCriteria: [
      'A. Toplumsal iletişim ve etkileşimde kalıcı eksiklikler (3/3): (1) Toplumsal-duygusal karşılıklılıkta yetersizlik, (2) Sözel olmayan iletişim davranışlarında yetersizlik (göz teması, jest, mimik uyumu), (3) İlişkileri geliştirme, sürdürme ve anlamada yetersizlik.',
      'B. Kısıtlı, yineleyici davranış/ilgi/etkinlik örüntüleri (≥2/4): (1) Stereotipik/yineleyici motor hareketler, nesne kullanımı veya konuşma (ekolali), (2) Aynılıkta ısrar, rutinlere katı bağlılık, (3) Yoğunluk veya odak bakımından olağandışı kısıtlı sabit ilgi alanları, (4) Duyusal uyaranlara aşırı ya da az tepkisellik (ses, doku, ışık).',
      'C. Belirtiler erken gelişim döneminde başlamış olmalıdır (bazen sosyal talepler kapasiteyi aşana dek maskelenebilir).'
    ],
    durationRequired: 'Yaşam boyu nörogelişimsel yapı (erken çocukluk başlangıçlı).',
    exclusions: ['İzole dil gelişim bozukluğu, Zihinsel yetersizlik (iki tanı birlikte konabilir ancak sosyal iletişim genel gelişim yaşının altında olmalı), Şizoid/Sosyal anksiyete'],
    subtypesOrSpecifiers: ['Destek gereksinimi Düzey 1 (Destek), Düzey 2 (Önemli destek), Düzey 3 (Çok önemli destek)', 'Zihinsel eşlik durumu ve dil bozukluğu eşliği'],
    differentialDiagnosis: [
      { condition: 'Sosyal (Pragmatik) İletişim Bozukluğu', distinguishingFeatures: 'Kısıtlı/yineleyici davranış ve duyusal hassasiyet örüntüsü (B kriteri) yoktur.' },
      { condition: 'DEHB / OKB / Şizoid Kişilik', distinguishingFeatures: 'Erişkinlikte "maskeleme (camouflaging)" yapan yüksek işlevli OSB bireyleri sıklıkla yanlışlıkla sosyal fobi, OKB veya borderline olarak değerlendirilir.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Çekirdek belirtiler için tek ilaç yoktur; erken yoğun gelişimsel ve davranışsal müdahaleler (ESDM, yapılandırılmış sosyal iletişim terapileri, konuşma ve duyu bütünleme/ergoterapi) esastır. Erişkinlerde nöroçeşitlilik uyumlu BDT komorbid anksiyete/depresyona yardımcı olur.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AAP / NICE CG170 / CG142)' },
      { category: 'Farmakoterapi', recommendation: 'Çekirdek sosyal belirtileri düzelten ilaç yoktur! Ancak ağır irritabilite/saldırganlık/kendine zarar verme için Risperidon ve Aripiprazol (pediatrik onaylı; metabolik/kilo izlemiyle), eşlik eden DEHB için metilfenidat/atomoksetin düşük titre edilerek kullanılır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Hedef Semptom Odaklı)' }
    ],
    clinicalPearls: [
      'OSB’de komorbid DEHB (%30–60), anksiyete ve uyku bozukluğu çok sıktır; psikotrop başlanırken paradoksal yanıt ve yan etki hassasiyeti nedeniyle düşük doz başlanıp yavaş çıkılır.'
    ],
    dsm5TrNotes: 'Eski Asperger ve PDD-NOS tek spektrumda birleşmiştir.',
    icd11Notes: 'ICD-11 (6A02) zihinsel gelişim ve işlevsel dil düzeyine göre alt kodlar sunar.',
    references: ['APA DSM-5-TR (2022)', 'NICE CG170 & CG142 Autism Guidelines', 'AAP ASD Clinical Report (2020)']
  },
  {
    id: 'childhood_adhd',
    name: 'Çocukluk Çağı DEHB ve Gelişimsel Farklılaşma',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '314.0x (F90.0 / F90.1 / F90.2)',
    icd11Code: '6A05',
    summary: '12 yaşından önce başlayan ve en az iki farklı ortamda (ev ve okul) gelişimsel düzeye uyumsuz dikkatsizlik ve/veya hiperaktivite-dürtüsellik belirtileri; erişkin DEHB’den tanısal eşik (≥6 vs ≥5 ölçüt) ve klinik sunum farklarıyla ayrılır.',
    coreCriteria: [
      'En az 6 ay süren dikkatsizlik kümesinden ≥6 belirti VE/VEYA hiperaktivite-dürtüsellik kümesinden ≥6 belirti (17 yaş üstünde ≥5 belirti yeterlidir).',
      'Birden fazla belirtinin 12 yaşından önce mevcut olması ve en az 2 ortamda (ev, okul, arkadaş ortamı) gözlenmesi.',
      'Akademik veya toplumsal işlevselliği açıkça bozması.'
    ],
    durationRequired: '≥6 ay (ve 12 yaş öncesi başlangıç).',
    exclusions: ['Karşıt olma-karşı gelme bozukluğu tek başına, öğrenme güçlüğü (disleksi vb.), uyku apnesi/demir eksikliği, çocukluk travması'],
    subtypesOrSpecifiers: ['Bileşik görünüm (F90.2)', 'Dikkatsizliğin önde geldiği görünüm (F90.0)', 'Hiperaktif/dürtüsel görünüm (F90.1)'],
    differentialDiagnosis: [
      { condition: 'Özgül Öğrenme Bozukluğu (Disleksi)', distinguishingFeatures: 'Çocuk yalnızca okuma/yazma/matematik görevlerinde zorlandığı için kaçınır ve dalgındır; oyun/diğer alanlarda dikkat normaldir.' },
      { condition: 'Çocukluk Depresyonu / Anksiyetesi / Travma', distinguishingFeatures: 'Süregen üzüntü veya hipervijilans çocukta konsantrasyon kaybı ve motor huzursuzluk yaratıp DEHB’yi taklit edebilir.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Okul öncesi (4–5 yaş): Ebeveyn davranış yönetimi eğitimi (parent training) 1. sıradır. 6 yaş ve üstü: Ebeveyn/okul davranışsal düzenlemeleri + farmakoterapi kombinasyonu.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AAP ADHD Guideline 2019 / NICE NG87)' },
      { category: 'Farmakoterapi', recommendation: '6 yaş+ birinci basamak stimülanlar (metilfenidat; hızlı/uzun salımlı formlar) ve lisdeksamfetamin; ikinci sıra veya tik/anksiyete/uyku eşliğinde non-stimülanlar (atomoksetin, guanfasin XR, klonidin XR). Boy/kilo eğrisi ve nabız/TA düzenli izlenir.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Kız çocuklarında "Dikkatsizliğin Önde Geldiği" alt tip sessiz hayal kurma ve içe dönük mükemmeliyetçilikle seyrettiği için sıklıkla ergenlik/erişkinliğe kadar tanı almaz!',
      'Başlangıçta mutlaka kardiyak aile öyküsü (ani ölüm, aritmi) ve büyüme persantilleri değerlendirilmelidir.'
    ],
    dsm5TrNotes: 'Çocuklarda ≥6/9, 17 yaş ve üzerinde ≥5/9 belirti gerekir.',
    icd11Notes: 'ICD-11 (6A05) erişkin-çocuk ayrımı yerine yaşam boyu gelişimsel çerçeve kullanır.',
    references: ['AAP ADHD Clinical Practice Guideline (2019)', 'NICE NG87', 'ÇOGEPDER / APA DSM-5-TR']
  },
  {
    id: 'tourette_tic',
    name: 'Tourette Bozukluğu ve Kronik Tik Bozuklukları',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '307.23 (F95.2) / 307.22 (F95.1)',
    icd11Code: '8A05.00 (ICD-11 Hareket Bozuklukları altında)',
    summary: '18 yaşından önce başlayan ve en az 1 yıl süren çoklu motor tikler ile en az bir vokal (ses) tikin eşlik ettiği nörogelişimsel bozukluk (Tourette); yalnızca motor veya yalnızca vokal tikler varsa Kalıcı (Kronik) Tik Bozukluğu adlandırılır.',
    coreCriteria: [
      'Tourette Bozukluğu: Hastalık seyrinde birden çok motor tik (göz kırpma, omuz silkme, yüz buruşturma) VE en az bir vokal tik (boğaz temizleme, homurdanma, nadiren koprolali) — aynı anda bulunmaları şart değildir.',
      'Tiklerin sıklık bakımından artıp azalabilmesi (waxing and waning), ancak ilk tik başlangıcından itibaren 1 yıldan uzun sürmesi.',
      'Başlangıcın 18 yaşından önce olması ve tik öncesi "uyarıcı dürtü (premonitory urge)" hissinin sık görülmesi.'
    ],
    durationRequired: '>1 yıl (≥1 yıl sürmezse Geçici Tik Bozukluğu, F95.0); başlangıç <18 yaş.',
    exclusions: ['OKB kompulsiyonları, kore/distoni/myoklonus, Wilson hastalığı, Sydenham koresi, tardif diskinezi, stimülan tetikli geçici tik'],
    differentialDiagnosis: [
      { condition: 'OKB Kompulsiyonları', distinguishingFeatures: 'Tikler kısa, ani ve bilişsel bir tehlike/obsesyon düşüncesinden ziyade bedensel gerilimi (premonitory urge) boşaltmaya yöneliktir.' },
      { condition: 'Fonksiyonel Tik Benzeri Davranışlar', distinguishingFeatures: 'Ergenlikte ani/patlayıcı başlangıç, kompleks cümleler ve sosyal medya maruziyeti ile ilişkili olabilir; uyarıcı dürtü klasik Tourette’ten farklıdır.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Tikler İçin Kapsamlı Davranışsal Müdahale (CBIT — Alışkanlığı Tersine Çevirme Eğitimi + gevşeme) AAN tarafından 1. basamak tedavi olarak önerilir.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AAN Tourette Guideline)' },
      { category: 'Farmakoterapi', recommendation: 'Hafif tiklerde eğitim yeterlidir. İşlevselliği bozan orta-şiddetli tiklerde ilk sıra alfa-2 agonistler (klonidin, guanfasin — özellikle DEHB eşliğinde!); dirençli/ağır tiklerde düşük doz antipsikotikler (aripiprazol, risperidon, haloperidol, pimozid).', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AAN 2019)' }
    ],
    clinicalPearls: [
      'Koprolali (istemsiz küfür) Tourette’te yalnızca yaklaşık %10–15 olguda görülür; tanı şartı değildir!',
      'Eşlik eden DEHB ve OKB tiklerin kendisinden daha fazla işlev kaybı yaratabilir.'
    ],
    dsm5TrNotes: 'Nörogelişimsel bozukluklar içindedir.',
    icd11Notes: 'ICD-11 (8A05) Tourette ve tik bozukluklarını Sinir Sistemi Hastalıkları altında listeler.',
    references: ['Pringsheim T et al. Neurology (AAN 2019)', 'APA DSM-5-TR (2022)', 'ESSTS European Tourette Guidelines']
  },
  {
    id: 'hypersomnolence',
    name: 'Hipersomnolans Bozukluğu',
    category: 'Uyku-Uyanıklık Bozuklukları',
    dsmCode: '307.44 (F51.11)',
    icd11Code: '7A21 (İdiyopatik Hipersomni)',
    summary: 'En az 7 saatlik gece uykusuna rağmen aşırı gündüz uykululuğu, uzun ve dinlendirici olmayan gündüz şekerlemeleri ile uyanmakta ağır güçlük ("uyku sarhoşluğu").',
    coreCriteria: [
      'En az 7 saatlik ana uyku dönemine karşın tekrarlayan uyku atakları, ≥9 saat süren ve dinlendirici olmayan uzun ana uyku veya ani uyandırıldıktan sonra tam uyanıklık sağlayamama (sleep inertia).',
      'En az 3 ay boyunca haftada ≥3 kez ortaya çıkması ve işlevselliği bozması.'
    ],
    durationRequired: '≥3 ay, haftada ≥3 kez.',
    exclusions: ['Narkolepsi (katapleksi/REM-SOREMP yok!), Uyku apnesi (OSA), Yetersiz uyku sendromu, Atipik depresyon, sedatif ilaçlar, hipotiroidi/anemi'],
    differentialDiagnosis: [
      { condition: 'Obstrüktif Uyku Apnesi (OSA)', distinguishingFeatures: 'Horlama, tanıklı apne ve gece desatürasyonu polisomnografide (PSG) saptanır; gündüz uykululuğun en sık organik nedenidir.' },
      { condition: 'Narkolepsi', distinguishingFeatures: 'MSLTest’te ≤8 dk uyku latansı yanında ≥2 uykuya başlangıçlı REM (SOREMP) veya hipokretin düşüklüğü/katapleksi bulunur.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'PSG + MSLT ile uyku apnesi ve narkolepsi dışlandıktan sonra uyanıklığı artırıcı ajanlar: Modafinil / Armodafinil (1. sıra; Türkiye’de narkolepsi/uyku apnesi vs. idiyopatik hipersomni SGK/endikasyon kuralları teyit edilmelidir) veya metilfenidat/pitolisant/solriamfetol.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi (AASM Central Hypersomnolence 2021)' },
      { category: 'Psikoterapi', recommendation: 'Davranışsal uyku planlaması, sabit uyuma-uyanma penceresi ve uyarıcı olmayan stratejiler.', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Psikiyatri kliniğinde "çok uyuyor" şikayeti atipik depresyondan önce mutlaka OSAS ve ilaç sedasyonu açısından değerlendirilmelidir.'
    ],
    dsm5TrNotes: '≥3 ay ve haftada ≥3 gece şartı vardır.',
    icd11Notes: 'ICD-11 (7A21) İdiyopatik Hipersomni ile uyumlu sınıflama kullanır.',
    references: ['Maski K et al. J Clin Sleep Med (AASM 2021)', 'APA DSM-5-TR (2022)']
  },
  {
    id: 'narcolepsy',
    name: 'Narkolepsi (Tip 1 ve Tip 2)',
    category: 'Uyku-Uyanıklık Bozuklukları',
    dsmCode: '347.0x (G47.41x)',
    icd11Code: '7A20',
    summary: 'Gündüz karşı konulamaz uyku atakları ile birlikte katapleksi (güçlü duygularla tetiklenen ani kas tonusu kaybı), uyku paralizisi, hipnagojik halüsinasyonlar ve BOS hipokretin-1 düşüklüğü (Tip 1).',
    coreCriteria: [
      'En az 3 ay boyunca haftada ≥3 kez aynı gün içinde tekrarlayan uyuma ihtiyacı veya uykuya dalma nöbetleri.',
      'Şunlardan ≥1’inin bulunması: (1) Katapleksi epizodları (gülme/şakalaşmayla ani iki taraflı kas tonusu kaybı — bilinç açıktır!), (2) BOS hipokretin-1 (oreksin) düşüklüğü (≤110 pg/mL), (3) Gece PSG’de REM uyku latansı ≤15 dk veya MSLT’de ortalama uyku latansı ≤8 dk ve ≥2 SOREMP.'
    ],
    durationRequired: '≥3 ay (Tip 1 hipokretin eksikliği otoimmün ilişkili kronik tablodur).',
    exclusions: ['İlaç kesilme REM reboundu, ağır uyku yoksunluğu, obstrüktif uyku apnesi'],
    differentialDiagnosis: [
      { condition: 'Epilepsi / Senkop', distinguishingFeatures: 'Katapleksi sırasında hasta bilincini kaybetmez, duygusal tetikleyiciyle saniyeler–2 dk kas gücü düşer.' },
      { condition: 'Şizofreni', distinguishingFeatures: 'Hipnagojik/hipnopompik halüsinasyonlar yalnızca uyku-uyanıklık geçişinde görülür ve uyanıkken içgörü korunur.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'Gündüz uykululuğu için Modafinil, Pitolisant, Solriamfetol veya Sodyum Oksibat (hem uykululuğu hem katapleksiyi tedavi eder). Katapleksi için Venlafaksin, Fluoksetin, Klomipramin (REM baskılayıcılar — katapleksiyi azaltır; Türkiye’deki erişim durumuna göre seçilir).', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AASM 2021 / EAN Narcolepsy Guideline)' },
      { category: 'Biyolojik / Diğer', recommendation: 'Planlı 15–20 dakikalık kısa gündüz şekerlemeleri ve güvenli sürüş kısıtlamaları.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      'Genç bir hastada uyku paralizisi ve uykuya dalarken canlı görsel halüsinasyonlar varsa narkolepsi dışlanmadan hemen şizofreni tanısı konulmamalıdır!'
    ],
    dsm5TrNotes: 'Tip 1 (katapleksi/hipokretin düşük) ve Tip 2 (katapleksi yok) alt tiplendirmesi.',
    icd11Notes: 'ICD-11 (7A20.0 / 7A20.1) aynı Tip 1 ve Tip 2 ayrımını izler.',
    references: ['AASM Central Disorders of Hypersomnolence Guideline (2021)', 'EAN/ESRS European Narcolepsy Guideline (2021)', 'APA DSM-5-TR']
  },
  {
    id: 'parasomnias',
    name: 'Parasomniler (NREM Uyanma Bozuklukları & REM Uyku Davranış Bozukluğu)',
    category: 'Uyku-Uyanıklık Bozuklukları',
    dsmCode: '307.46 (F51.3 / F51.4) & 327.42 (G47.52)',
    icd11Code: '7B00 / 7B01',
    summary: 'Uyku sırasında ortaya çıkan istenmeyen fiziksel davranış ve yaşantılar: NREM uyurgezerlik/uyku terörü (genellikle gecenin ilk üçte birinde, amnezili) ve REM uyku davranış bozukluğu — RBD (genellikle sabaha karşı, rüyayı eyleme dökme).',
    coreCriteria: [
      'NREM Uyku Uyanma Bozukluğu: Derin N3 uykusundan tam uyanamama atakları — Uyurgezerlik (yataktan kalkıp yürüme, boş bakış) VEYA Uyku Terörü (panik çığlığı ve yoğun otonom uyarılma), rüya hatırlanmaz ve tam amnezi vardır.',
      'REM Uyku Davranış Bozukluğu (RBD): REM uykusu sırasında fizyolojik kas atonisinin kaybı nedeniyle uyanma anında hatırlanan rüyalara karşılık gelen ses çıkarma ve karmaşık/şiddetli motor davranışlar (yumruk, tekme).'
    ],
    durationRequired: 'Yineleyici klinik ataklar.',
    exclusions: ['Nokturnal frontal lob epilepsisi (kısa stereotipik ataklar), Kabus bozukluğu (kas atonisinin korunduğu korkulu rüya), SSRI/SNRI tetikli RBD'],
    differentialDiagnosis: [
      { condition: 'NREM Uyku Terörü vs Kabus Bozukluğu', distinguishingFeatures: 'Uyku terörü gecenin ilk yarısında görülür, kişi zor uyanır ve sabah hiçbir rüya hatırlamaz. Kabus ise REM’de sabaha karşı görülür, kişi kolay uyanır ve rüyayı ayrıntılı anlatır.' }
    ],
    firstLineTreatments: [
      { category: 'Biyolojik / Diğer', recommendation: 'Yatak odası güvenliği (keskin eşya, pencere kilidi, alçak yatak); SSRI/venlafaksin/mirtazapin kaynaklı sekonder RBD şüphesinde ilaç gözden geçirilmesi. İdiyopatik RBD’de düşük doz Melatonin veya Klonazepam.', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi (AASM RBD Guideline 2023)' },
      { category: 'Psikoterapi', recommendation: 'NREM parasomnilerde uyku hijyeni, uyku yoksunluğundan kaçınma ve sık ataklarda planlı uyandırma (scheduled awakenings).', levelOfEvidence: 'Klinik Çalışmalar / Kılavuz Önerisi' }
    ],
    clinicalPearls: [
      '50 yaş üstü erkeklerde idiyopatik REM Uyku Davranış Bozukluğu (RBD), yıllar sonra gelişebilecek alfa-sinükleinopatilerin (Parkinson hastalığı, Lewy cisimcikli demans, MSA) en güçlü prodromal belirtecidir!'
    ],
    dsm5TrNotes: 'NREM bozuklukları ve RBD ayrı kodlanır.',
    icd11Notes: 'ICD-11 (7B00 NREM / 7B01 REM) ayırıcı çerçeveyi netleştirir.',
    references: ['Howell M et al. J Clin Sleep Med (AASM RBD 2023)', 'APA DSM-5-TR (2022)']
  },
  {
    id: 'restless_legs',
    name: 'Huzursuz Bacak Sendromu (Willis-Ekbom Hastalığı)',
    category: 'Uyku-Uyanıklık Bozuklukları',
    dsmCode: '333.94 (G25.81)',
    icd11Code: '7A80',
    summary: 'Özellikle akşam saatlerinde ve dinlenme halinde ortaya çıkan, bacaklarda tarif edilmesi güç rahatsız edici hislere eşlik eden karşı konulamaz bacak hareket ettirme dürtüsü; hareket etmekle geçici olarak hafifler.',
    coreCriteria: [
      'Genellikle rahatsız edici bacak duyularına (karıncalanma, yanma, çekilme) eşlik eden bacakları hareket ettirme dürtüsü (≥3 kez/hafta, ≥3 ay).',
      'Belirtilerin dinlenme/oturma/uzanma sırasında başlaması veya kötüleşmesi; yürüme/germe gibi hareketle kısmen ya da tamamen hafiflemesi; akşam/gece belirgin kötüleşmesi.'
    ],
    durationRequired: '≥3 gece/hafta ve ≥3 ay.',
    exclusions: ['ANTİPSİKOTİK KAYNAKLI AKATİZİ (gün boyu sürebilen içsel huzursuzluk, sirkadiyen akşam kötüleşmesi olmaz!), periferik nöropati, venöz yetmezlik, nokturnal bacak krampları'],
    differentialDiagnosis: [
      { condition: 'İlaç İlişkili Akatizi', distinguishingFeatures: 'Akatizide belirli bir akşam/gece sirkadiyen artışı veya uykuya geçerken dinlenme zorlaması yoktur; antipsikotik veya SSRI başlaması/doz artışıyla ilişkilidir.' },
      { condition: 'Periferik Nöropati', distinguishingFeatures: 'Hareket etmekle tamamen geçmez ve duyu muayenesi/EMG anormalliği gösterir.' }
    ],
    firstLineTreatments: [
      { category: 'Biyolojik / Diğer', recommendation: 'Anemi olmasa dahi klinik olarak anlamlı tüm HBS hastalarında sabah açlık SERUM FERRİTİN ve TRANSFERRİN SATÜRASYONU (TSAT) bakılmalıdır! Erişkinlerde AASM kılavuzuna göre Ferritin ≤75 ng/mL VEYA TSAT <%20 ise oral veya IV demir; Ferritin 75–100 ng/mL aralığında ise oral emilim yetersiz kaldığından YALNIZCA IV DEMİR (ör. ferrik karboksimaltoz) önerilir. Kafein, alkol ve tetikleyici ilaçlar (mirtazapin, antihistaminikler, SSRI/SNRI, dopamin blokörleri) kesilir.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AASM RLS Guideline, Winkelman et al., JCSM Jan 2025)' },
      { category: 'Farmakoterapi', recommendation: 'AASM 2024/2025 kılavuzu yüksek "augmentation" (belirti şiddetlenmesi ve öne kayması) riski nedeniyle artık dopamin agonistlerinin (pramipeksol, ropinirol, rotigotin) standart 1. sıra kullanımını önermemekte; bunun yerine alfa-2-delta ligandlarını (gabapentin, gabapentin enakarbil, pregabalin — güçlü öneri, orta düzey kanıt) birinci basamak farmakoterapi olarak önermektedir.', levelOfEvidence: 'Güçlü Öneri / Orta Kanıt Kesinliği (AASM 2024/2025)' }
    ],
    clinicalPearls: [
      'Mirtazapin ve SSRI’lar (özellikle mirtazapin güçlü biçimde) HBS’yi tetikleyebilir veya alevlendirebilir; uykusuzluk nedeniyle başlanan mirtazapin sonrası akşam bacak huzursuzluğu başlarsa ilaç yan etkisi akla gelmelidir.',
      'Ferritin 75–100 ng/mL aralığında oral demir bağırsak hepsidin engeli nedeniyle yeterince emilemez; bu pencerede IV demir tercih edilmelidir.'
    ],
    dsm5TrNotes: '≥3 gece/hafta ve ≥3 ay klinik eşik.',
    icd11Notes: 'ICD-11 (7A80) uykuyla ilişkili hareket bozuklukları içindedir.',
    references: ['Winkelman JW et al. Treatment of restless legs syndrome and periodic limb movement disorder: AASM Clinical Practice Guideline (J Clin Sleep Med, Jan 2025)', 'IRLSSG Consensus Criteria']
  },
  // ÖZEL KLİNİK TABLOLAR / SENDROMLAR (Bağımsız DSM tanısı olmayan, belirteç veya sendrom düzeyindeki tablolar)
  {
    id: 'postpartum_psychosis',
    name: 'Postpartum Psikoz (Doğum Sonrası Psikotik Sendrom)',
    category: 'Özel Klinik Tablolar / Sendromlar',
    dsmCode: 'Bağımsız DSM-5-TR tanısı değildir (Bipolar I/Kısa Psikotik Bozukluk + "Peripartum Başlangıç" belirteci)',
    icd11Code: '6E21 (Gebelik, Doğum veya Lohusalıkla İlişkili Psikotik Özellikli Ruhsal Bozukluk)',
    isSyndromeOrSpecifier: true,
    summary: 'Doğumdan sonraki ilk 2–4 hafta (sıklıkla ilk 3–14 gün) içinde hızla gelişen; deliryum benzeri şaşkınlık, hızlı duygu değişimleri, sanrılar, varsanılar, uykusuzluk ve anne-bebek açısından acil güvenlik riski taşıyan psikiyatrik acil klinik sendrom.',
    coreCriteria: [
      'NOT: DSM-5-TR’de bağımsız bir hastalık kategorisi değildir; çoğunlukla altta yatan Bipolar Spektrum, Psikotik Depresyon veya Kısa Psikotik Bozukluğun "peripartum başlangıçlı" akut prezantasyonudur.',
      'Doğumdan hemen sonraki günlerde hızlı başlangıç: şiddetli uykusuzluk, ajitasyon, paranoid/bebekle ilgili sanrılar, varsanılar, dezorganize davranış ve dalgalanan konfüzyon.',
      'Kendi canına kıyma ve bebeğe zarar verme (infanticide) riskleri acilen değerlendirilmelidir.'
    ],
    durationRequired: 'Tipik olarak doğum sonrası ilk 4 hafta içinde ani başlangıç (çoğunluğu ilk 2 hafta).',
    exclusions: ['Postpartum tiroidit, eklampsi/PRES, serebral venöz sinüs trombozu, enfeksiyon/sepsis, otoimmün ensefalit mutlaka acilen dışlanmalıdır!'],
    differentialDiagnosis: [
      { condition: 'Postpartum "Baby Blues"', distinguishingFeatures: 'Doğumdan sonraki 3–10. günlerde hafif ağlamaklılık ve duygusallık olup psikoz, sanrı, uykusuz taşkınlık veya bebek güvenliği riski yoktur.' },
      { condition: 'Postpartum Organik Deliryum', distinguishingFeatures: 'Ateş, enfeksiyon, kanama, serebral venöz tromboz veya preeklampsi dışlanmalıdır.' }
    ],
    firstLineTreatments: [
      { category: 'Biyolojik / Diğer', recommendation: 'PSİKİYATRİK ACİLDİR: Genellikle yatış (mümkünse anne-bebek ünitesi veya bebeğin güvenli refakat gözetimi), organik tetkik (TSH, hemogram, elektrolit, gerekirse kraniyal MRG) ve yüksek riskte/ilaç yanıtı yetersizse EKT son derece hızlı ve etkilidir.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (CANMAT / NICE CG192 / Maudsley)' },
      { category: 'Farmakoterapi', recommendation: 'Antipsikotikler (olanzapin, risperidon, ketiapin, haloperidol) ve duygudurum stabilizasyonu (lityum — emzirme kararı lityum düzeyi/pediatri konsültasyonu ile bireysel değerlendirilir; çoğu kılavuzda lityum sırasında emzirme yakın izlem veya mama alternatifi tartışılır).', levelOfEvidence: 'Kılavuz / Kontrollü Çalışma Önerisi' }
    ],
    clinicalPearls: [
      'Bipolar I bozukluğu olan kadınlarda postpartum psikoz ve nüks riski son derece yüksektir; doğum öncesi gebelikte koruyucu profilaksi planlaması hayat kurtarıcıdır.',
      'Bağımsız DSM tanısı gibi kodlamak yerine altta yatan Bipolar/Psikotik bozukluk + peripartum belirteci olarak kaydedilir.'
    ],
    dsm5TrNotes: 'DSM-5-TR "Peripartum başlangıçlı (gebelikte veya doğumdan sonraki 4 hafta içinde)" belirtecini kullanır; bağımsız tanı başlığı açmaz.',
    icd11Notes: 'ICD-11 (6E21) doğumla ilişkili psikotik sendromlar için ayrı ikincil kod sunar.',
    references: ['NICE CG192 Antenatal and Postnatal Mental Health', 'Bergink V et al. Am J Psychiatry (Postpartum Psychosis)', 'APA DSM-5-TR (2022)']
  },
  {
    id: 'catatonia_syndrome',
    name: 'Katatoni (Klinik Sendrom & Belirteç)',
    category: 'Özel Klinik Tablolar / Sendromlar',
    dsmCode: '293.89 (F06.1 — başka bozukluğa eşlik eden belirteç / genel tıbbi durum)',
    icd11Code: '6A40 (Katatoni — ICD-11’de bağımsız sendrom grubu olarak yükselmiştir)',
    isSyndromeOrSpecifier: true,
    summary: 'Stupor, mutizm, postür alma, balmumu esnekliği, negativizm, ekolali veya amaçsız aşırı eksitasyon gibi ≥3 psikomotor belirtinin kümelendiği; duygudurum bozuklukları, şizofreni ve otoimmün/nörolojik hastalıklara eşlik edebilen kritik sendrom.',
    coreCriteria: [
      'NOT: DSM-5-TR’de bağımsız bir birincil hastalık değil, duygudurum bozuklukları, psikotik bozukluklar, OSB veya genel tıbbi durumlara eşlik eden bir psikomotor sendrom/belirteçtir (ICD-11 6A40’ta ayrı sendrom bölümü vardır).',
      'Şu 12 belirtiden ≥3’ünün varlığı: Stupor (psikomotor aktivite yokluğu), Katalepsi (yerçekimine karşı pasif postür), Balmumu Esnekliği (waxy flexibility), Mutizm, Negativizm, Postür alma, Mannerizm, Stereotipi, Ajitasyon, Yüz buruşturma (grimacing), Ekolali, Ekopraksi.'
    ],
    durationRequired: 'Akut, alt-akut veya kronik prezantasyon (Malign Katatonide saatler içinde hayati risk!).',
    exclusions: ['Nöroleptik Malign Sendrom (NMS — antipsikotikle tetiklenen ateş, kas rijiditesi ve yüksek CK; malign katatoni ile klinik spektrumdadır)', 'Kilitli kalma (locked-in) sendromu, non-konvülzif status epileptikus'],
    differentialDiagnosis: [
      { condition: 'Malign Katatoni / NMS', distinguishingFeatures: 'Ateş (>38°C), taşikardi, labil tansiyon ve terleme eklendiğinde hayati tehlike (otonomik instabilite) vardır ve acil yoğun bakım/EKT gerekir.' },
      { condition: 'Anti-NMDA Reseptör Ensefaliti', distinguishingFeatures: 'Genç hastalarda yeni başlayan psikoz + katatoni + diskinezi/otonomik dengesizlikte otoimmün ensefalit mutlaka dışlanmalıdır.' }
    ],
    firstLineTreatments: [
      { category: 'Farmakoterapi', recommendation: 'LORAZEPAM TESTİ VE TEDAVİSİ: IV/IM/PO lorazepam (1–2 mg test dozu; yanıt varsa günde bölünmüş 6–12 mg ve üstü titre edilebilir) vakaların büyük çoğunluğunda dramatiktir! Antipsikotikler (özellikle güçlü D2 blokörleri) katatoni çözülmeden başlanırsa tabloyu MALİGN KATATONİ/NMS’e çevirebilir!', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (BAP Catatonia Guidelines 2023 / Maudsley)' },
      { category: 'Biyolojik / Diğer', recommendation: 'ELEKTROKONVÜLZİF TERAPİ (EKT): Benzodiazepine yanıtsız tüm katatonilerde ve MALİGN KATATONİDE yüksek etkinlikli temel birinci sıra tedavidir; DVT/pulmoner emboli profilaksisi ve sıvı-beslenme desteği eşzamanlı yürütülür.', levelOfEvidence: 'BAP Catatonia Guidelines 2023' }
    ],
    clinicalPearls: [
      'Katatoninin en sık nedeni şizofreni DEĞİL, duygudurum bozukluklarıdır (özellikle ağır depresyon ve bipolar mani/karma dönem)!',
      'Katatonik hastada immobilite nedeniyle derin ven trombozu (DVT), rabdomiyoliz ve aspirasyon riski çok yüksektir.'
    ],
    dsm5TrNotes: 'DSM-5-TR yalnızca altta yatan tanıya eklenen "katatoni ile birlikte" belirteci veya "başka tıbbi duruma bağlı katatoni" kullanır.',
    icd11Notes: 'ICD-11 (6A40) katatoniyi bağımsız bir sendrom bloğuna çıkarmıştır.',
    references: ['Rogers JP et al. J Psychopharmacol (BAP Catatonia Guideline 2023)', 'Fink & Taylor (Catatonia)', 'APA DSM-5-TR (2022)']
  },
  {
    id: 'perinatal_depression',
    name: 'Perinatal Depresyon (Gebelik ve Doğum Sonrası Başlangıçlı MDB)',
    category: 'Özel Klinik Tablolar / Sendromlar',
    dsmCode: '296.xx (F32/F33 + "Peripartum Başlangıç" belirteci)',
    icd11Code: '6E20 (Doğumla İlişkili Psikozsuz Ruhsal ve Davranışsal Bozukluklar)',
    isSyndromeOrSpecifier: true,
    summary: 'Gebelik sırasında veya doğumu takip eden ilk 4 hafta (klinik pratikte ilk 1 yıl) içinde başlayan Majör Depresif Epizod; bebek bağlanması, anne sağlığı ve perinatal sonuçlar üzerinde doğrudan etkili özel klinik belirteç.',
    coreCriteria: [
      'NOT: DSM-5-TR’de bağımsız ayrı bir hastalık değil, Majör Depresif Bozukluk (veya Bipolar Depresyon) için "peripartum başlangıçlı" belirtecidir.',
      'Majör Depresif Epizod kriterlerinin (≥2 hafta çökkünlük/anhedoni + vejetatif/bilişsel belirtiler) gebelikte veya doğum sonrasında gelişmesi.',
      'Bebekle bağ kurmada güçlük, aşırı yetersizlik/kötü anne olma suçluluğu, bebeğe zarar gelmesine dair korkutucu obsesif/intruzyonel düşünceler sık eşlik eder (gerçek psikotik zarar verme niyetinden ayrılmalıdır!).'
    ],
    durationRequired: 'DSM-5-TR belirteci: Gebelikte veya doğumdan sonraki 4 hafta içinde (WHO/klinik kılavuzlarda ilk 12 aya kadar taranır).',
    exclusions: ['Postpartum "Baby Blues" (≤2 hafta, hafif, işlev bozmaz)', 'Bipolar depresyon (mutlaka hipomani/mani öyküsü sorulmalı!), anemi, postpartum tiroidit'],
    differentialDiagnosis: [
      { condition: 'Postpartum "Hüzün" (Blues)', distinguishingFeatures: 'Doğumdan sonraki ilk 10–14 günde kendiliğinden geçer; ağır anhedoni, değersizlik ve intihar fikri bulunmaz.' },
      { condition: 'Postpartum OKB (İntruzif Zarar Verme Düşünceleri) vs Postpartum Psikoz', distinguishingFeatures: 'Postpartum OKB’de anne bebeğe zarar verme düşüncesinden dehşete kapılır ve kaçınır (ego-distonik, içgörü sağlam); psikozda ise sanrısal gereklilik/içgörü kaybı vardır.' }
    ],
    firstLineTreatments: [
      { category: 'Psikoterapi', recommendation: 'Hafif-orta olgularda BDT ve Kişilerarası İlişkiler Terapisi (IPT) 1. basamaktır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (NICE CG192 / ACOG 2023)' },
      { category: 'Farmakoterapi', recommendation: 'Orta-şiddetli veya psikoterapiye yanıtsız perinatal depresyonda risk-yarar tartışmasıyla SSRI (sertralin, laktasyonda en düşük süt geçiş verilerinden biri olarak sıklıkla tercih edilir; essitalopram/sitalopram da değerlendirilir; paroksetin gebelikte görece daha kaçınılır). Bireysel emzirme ve tedavisiz depresyonun fetüs/bebek riskleri birlikte tartılır.', levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (ACOG Clinical Practice Guideline No. 5, 2023 / LactMed)' }
    ],
    clinicalPearls: [
      'Edinburgh Doğum Sonrası Depresyon Ölçeği (EPDS) hem gebelikte hem doğum sonrasında tarama için valide edilmiştir (Türkçe versiyonu mevcuttur).',
      'Tedavisiz bırakılan gebelik depresyonu preterm doğum, düşük doğum ağırlığı ve anne-bebek bağlanma sorunlarıyla doğrudan ilişkilidir; "gebelikte her ilaç sıfır olmalı" yaklaşımı anne ve bebek için risk oluşturabilir.'
    ],
    dsm5TrNotes: 'DSM-5-TR yalnızca "peripartum başlangıçlı" belirtecini tanımlar (gebelik dahil çünkü postpartum epizodların yaklaşık yarısı gebelikte başlar).',
    icd11Notes: 'ICD-11 (6E20) doğum sonrası 6 haftayı kapsayan özel kodlama sağlar.',
    references: ['ACOG Clinical Practice Guideline No. 4 & 5 (2023)', 'NICE CG192', 'APA DSM-5-TR (2022)', 'NIH LactMed Database']
  }
];
