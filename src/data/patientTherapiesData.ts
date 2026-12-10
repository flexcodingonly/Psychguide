export interface TherapyEntry {
  id: string;
  code: string;
  name: string;
  category: 'cbt' | 'insight' | 'trauma' | 'relational' | 'supportive';
  categoryLabel: string;
  summary: string;
  bestFor: string[];
  sessionInfo: string;
}

export const THERAPIES_DATA: TherapyEntry[] = [
  {
    id: 'cbt',
    code: 'BDT / CBT',
    name: 'Bilişsel Davranışçı Terapi',
    category: 'cbt',
    categoryLabel: 'Bilişsel & Davranışçı',
    summary: 'Düşüncelerin duyguları ve davranışları nasıl etkilediğini inceler. Gerçekçi olmayan otomatik olumsuz düşünceleri fark edip değiştirmeyi ve kaçınılan durumlarla aşamalı yüzleşmeyi hedefler.',
    bestFor: ['Depresyon', 'Panik Atak', 'Sosyal Fobi', 'Yaygın Anksiyete', 'OKB (Takıntı)'],
    sessionInfo: '12 - 20 Seans • Hedefe Yönelik ve Yapılandırılmış'
  },
  {
    id: 'emdr',
    code: 'EMDR',
    name: 'Göz Hareketleriyle Duyarsızlaştırma ve Yeniden İşleme',
    category: 'trauma',
    categoryLabel: 'Travma & Beden',
    summary: 'TSSB (Travma Sonrası Stres Bozukluğu) ve travmatik anılarda uluslararası kılavuzlarca (WHO, NICE, APA) A düzeyi kanıtla önerilen 8 aşamalı yapılandırılmış bir protokoldür. Çift yönlü göz hareketleri veya dokunsal uyarımlarla anının kilitlenmiş duygusal yükünü duyarsızlaştırıp beynin doğal bilgi işleme sürecine katar.',
    bestFor: ['Travma Sonrası Stres (TSSB)', 'Kaza ve Afet Travmaları', 'Komplike Kayıplar', 'Fiziksel / Psikolojik Yaralar'],
    sessionInfo: '6 - 15 Seans • Travma Odaklı Yapılandırılmış Protokol'
  },
  {
    id: 'psychodynamic',
    code: 'Dinamik / Analitik',
    name: 'Psikodinamik ve Psikanalitik Terapi',
    category: 'insight',
    categoryLabel: 'Derinlik & İçgörü',
    summary: 'Bugünkü çatışmaların kökenlerini erken çocukluk ilişkilerinde, bilinçdışı süreçlerde ve savunma mekanizmalarında arar. Güvenli terapötik bağ üzerinden derinlemesine içgörü ve benlik onarımı amaçlar.',
    bestFor: ['Tekrarlayan İlişki Sorunları', 'Kronik Boşluk ve Değersizlik', 'Kişilik Örüntüleri'],
    sessionInfo: 'Orta ve Uzun Vadeli • Derin İçgörü ve Dönüşüm'
  },
  {
    id: 'schema',
    code: 'Şema Terapi',
    name: 'Şema Terapi',
    category: 'insight',
    categoryLabel: 'Derinlik & İçgörü',
    summary: 'Çocuklukta karşılanmamış temel duygusal ihtiyaçlardan doğan kökleşmiş kalıpları (terk edilme, kusurluluk, fedakarlık şemaları) ve baş etme modlarını dönüştürmeyi hedefler.',
    bestFor: ['Dirençli Depresyon', 'Sınırda (Borderline) Özellikler', 'Süreğen İlişki Döngüleri'],
    sessionInfo: '20+ Seans • Bilişsel, Dinamik ve Yaşantısal Ekol'
  },
  {
    id: 'act',
    code: 'ACT',
    name: 'Kabul ve Kararlılık Terapisi',
    category: 'cbt',
    categoryLabel: 'Bilişsel & Davranışçı',
    summary: 'Zorlayıcı düşünce ve duygularla sürekli mücadele etmek yerine onları olduğu gibi kabul etmeyi, bireyin kendi temel değerlerine uygun anlamlı adımlar atmasını destekler.',
    bestFor: ['Kronik Bedensel Ağrılar', 'Süreğen Kaygı', 'Tükenmişlik', 'Yaşam Krizleri'],
    sessionInfo: '8 - 16 Seans • Farkındalık ve Değer Odaklı'
  },
  {
    id: 'dbt',
    code: 'DBT',
    name: 'Diyalektik Davranış Terapisi',
    category: 'cbt',
    categoryLabel: 'Bilişsel & Davranışçı',
    summary: 'Yoğun duygusal iniş çıkışlar yaşayan bireylerde duygu düzenleme, kriz anına tahammül, bilinçli farkındalık ve kişilerarası etkili iletişim becerilerini öğretir.',
    bestFor: ['Duygudurum Dalgalanmaları', 'Sınırda (Borderline) Kişilik', 'Aşırı Dürtüsellik'],
    sessionInfo: 'Bireysel Seanslar ve Beceri Eğitimi Grupları'
  },
  {
    id: 'erp',
    code: 'ERP',
    name: 'Maruz Bırakma ve Tepki Önleme Terapisi',
    category: 'cbt',
    categoryLabel: 'Bilişsel & Davranışçı',
    summary: 'Obsesif Kompulsif Bozuklukta (OKB) uluslararası kılavuzlarda birinci basamak önerilen kanıta dayalı davranışçı yaklaşımdır. Kişi terapistle birlikte derecelendirilmiş bir korku hiyerarşisi oluşturur; takıntılı düşünceyle kontrollü yüzleşirken kompulsif ritüelleri (el yıkama, kontrol vb.) erteleyerek engelleyici öğrenme ve anksiyetenin doğal düşüşünü (habituasyon) deneyimler.',
    bestFor: ['Obsesif Kompulsif Bozukluk (OKB)', 'Spesifik Fobiler', 'Hastalık Kaygısı'],
    sessionInfo: '12 - 20 Seans • OKB\'de Kılavuzlarda Birinci Sıra Öneri'
  },
  {
    id: 'ipt',
    code: 'KİPT / IPT',
    name: 'Kişilerarası İlişkiler Terapisi',
    category: 'relational',
    categoryLabel: 'İlişki & Aile',
    summary: 'Psikiyatrik belirtilerin bireyin yakın ilişkileri, sosyal rolleri, yaşadığı kayıplar ve rol geçişleriyle olan bağına odaklanır. İletişim kalıplarını ve sosyal desteği güçlendirir.',
    bestFor: ['Majör Depresyon', 'Doğum Sonrası Depresyon', 'Rol Geçişleri ve Uyum Sorunları'],
    sessionInfo: '12 - 16 Seans • Kısa Süreli ve İlişki Odaklı'
  },
  {
    id: 'systemic',
    code: 'Sistemik / Çift',
    name: 'Çift ve Aile Terapisi',
    category: 'relational',
    categoryLabel: 'İlişki & Aile',
    summary: 'Sorunları tek bir kişinin kusuru olarak değil, aile veya çift sistemi içindeki iletişim döngülerinin tıkanması olarak ele alır; karşılıklı anlayışı ve duygusal bağı güçlendirir.',
    bestFor: ['İletişim Kopuklukları', 'Güven ve Sadakatsizlik Krizleri', 'Boşanma Süreçleri', 'Aile Çatışmaları'],
    sessionInfo: '10 - 25 Seans • Çift veya Aile Katılımlı'
  },
  {
    id: 'mbct',
    code: 'MBCT',
    name: 'Bilinçli Farkındalık Temelli Bilişsel Terapi',
    category: 'cbt',
    categoryLabel: 'Bilişsel & Davranışçı',
    summary: 'Farkındalık (mindfulness) meditasyonlarını bilişsel tekniklerle harmanlar. Özellikle tekrarlayan majör depresyon öyküsü olan bireylerde remisyon döneminde nüksleri önlemede (relapse prevention) NICE kılavuzlarınca A düzeyi kanıtla önerilir; akut ağır atakta değil, nüks önleme ve ruminasyon yönetiminde etkilidir.',
    bestFor: ['Depresyonun Nüksünü Önleme', 'Kronik Ruminasyon (Geviş Getirme)', 'Süreğen Stres Yönetimi'],
    sessionInfo: '8 Haftalık Yapılandırılmış Grup/Bireysel Program'
  },
  {
    id: 'tf_cbt',
    code: 'TO-BDT / TF-CBT',
    name: 'Travma Odaklı Bilişsel Davranışçı Terapi',
    category: 'trauma',
    categoryLabel: 'Travma & Beden',
    summary: 'Özellikle çocuk, ergen ve yetişkinlerde travmatik deneyimlerin (doğal afet, kaza, şiddet, kayıp) ardından gelişen TSSB ve travma belirtilerini hedefleyen; psiko-eğitim, duygu düzenleme, kademeli anlatı (trauma narrative) ve bilişsel işlemleme içeren kanıta dayalı birinci sıra protokoldür.',
    bestFor: ['Çocuk ve Ergen Travmaları', 'Afet ve Kaza Sonrası TSSB', 'Komplike Yas ve Kayıp'],
    sessionInfo: '12 - 16 Seans • Yapılandırılmış Kılavuz Protokolü'
  },
  {
    id: 'cpt',
    code: 'BİT / CPT',
    name: 'Bilişsel İşleme Terapisi (Cognitive Processing Therapy)',
    category: 'trauma',
    categoryLabel: 'Travma & Beden',
    summary: 'TSSB tedavisinde travmatik yaşantı sonrasında kişinin kendisi, dünya ve diğer insanlar hakkında edindiği katı inançları ("güven, kontrol, değerlilik, yakınlık ve suçluluk" takılma noktaları - stuck points) sokratik sorgulama ve yazılı anlatımlarla yeniden yapılandıran özel bir ekoldür.',
    bestFor: ['Yetişkin TSSB', 'Askeri / Görev Travmaları', 'Şiddet ve İstismar Sonrası Suçluluk'],
    sessionInfo: '12 Seans • Manuelize Bilişsel Travma Terapisi'
  },
  {
    id: 'mct',
    code: 'MCT / Metakognitif',
    name: 'Metakognitif Terapi (Metacognitive Therapy)',
    category: 'cbt',
    categoryLabel: 'Bilişsel & Davranışçı',
    summary: 'Düşüncelerin içeriğiyle (ne düşünüldüğü) değil, düşünceye verilen tepkiler ve düşünme süreçleriyle (nasıl düşünüldüğü) ilgilenir. Bireyin "Endişelenmek beni korur" veya "Kaygımı durduramam" şeklindeki üst-bilişsel inançlarını sorgulayarak kontrolsüz ruminasyon ve tehdit izleme döngüsünü kırar.',
    bestFor: ['Yaygın Anksiyete Bozukluğu', 'Dirençli Depresyon Ruminasyonları', 'Sağlık Anksiyetesi'],
    sessionInfo: '8 - 14 Seans • Adrian Wells Üst-Biliş Protokolü'
  },
  {
    id: 'cbt_i',
    code: 'CBT-I',
    name: 'Kronik Uykusuzluk İçin BDT',
    category: 'cbt',
    categoryLabel: 'Bilişsel & Davranışçı',
    summary: 'İlaçsız olarak uyaran kontrolü, uyku kısıtlama ve uyku hijyeni teknikleriyle beynin doğal biyolojik uyku ritmini yeniden kurar. İnsomnide birinci basamak tedavidir.',
    bestFor: ['Kronik Uykusuzluk (İnsomni)', 'Gece Sık Uyanma', 'Uyku Kaygısı'],
    sessionInfo: '4 - 8 Seans • Somut Protokol ve Uyku Günlüğü'
  },
  {
    id: 'sfbt',
    code: 'SFBT',
    name: 'Çözüm Odaklı Kısa Süreli Terapi',
    category: 'supportive',
    categoryLabel: 'Destekleyici & Diğer',
    summary: 'Sorunların geçmişteki nedenlerini uzun uzun incelemek yerine, bireyin mevcut güçlü yönlerini ve geleceğe yönelik somut çözüm hedeflerini öne çıkarır.',
    bestFor: ['Dönemsel Yaşam Krizleri', 'Kariyer ve Okul Sorunları', 'Hedef Belirleme'],
    sessionInfo: '5 - 10 Seans • Hızlı ve Hedef Merkezli'
  },
  {
    id: 'existential',
    code: 'Varoluşçu',
    name: 'Varoluşçu ve İnsancıl Terapiler',
    category: 'insight',
    categoryLabel: 'Derinlik & İçgörü',
    summary: 'Yaşamın anlamı, ölüm, özgürlük, yalnızlık ve kişisel sorumluluk gibi evrensel temaları ele alır; kişinin kendi otantik seçimlerini yapmasına rehberlik eder.',
    bestFor: ['Anlam Arayışı ve Boşluk Hissi', 'Varoluşsal Krizler', 'Ağır Kayıp ve Yas Süreçleri'],
    sessionInfo: 'Danışan Merkezli ve Esnek Süreç'
  },
  {
    id: 'supportive',
    code: 'Destekleyici',
    name: 'Destekleyici Psikoterapi',
    category: 'supportive',
    categoryLabel: 'Destekleyici & Diğer',
    summary: 'Bireyin var olan savunma ve baş etme mekanizmalarını güçlendirmeyi, kriz anlarında duygusal dengesini korumasını ve benlik saygısını desteklemeyi amaçlar.',
    bestFor: ['Akut Yaşam Krizleri', 'Kronik Tıbbi ve Psikiyatrik Durumlar', 'Uyum Güçlükleri'],
    sessionInfo: 'Esnek Seans Aralığı • Güçlendirici ve Rehber Yaklaşım'
  },
  {
    id: 'play_therapy',
    code: 'Oyun Terapisi',
    name: 'Çocuk Merkezli Oyun Terapisi',
    category: 'supportive',
    categoryLabel: 'Destekleyici & Diğer',
    summary: 'Çocukların duygusal zorluklarını, kaygılarını ve iç çatışmalarını kelimeler yerine oyuncaklar ve sembolik oyunlar aracılığıyla dışa vurup işlemesini sağlar.',
    bestFor: ['Çocukluk Çağı Korku ve Kaygıları', 'Öfke ve Davranış Sorunları', 'Boşanma Etkileri'],
    sessionInfo: '10 - 20 Seans • Özel Oyun Odasında Uzman Eşliğinde'
  },
  {
    id: 'art_therapy',
    code: 'Sanat / Dışavurum',
    name: 'Sanat ve Dışavurumcu Terapiler',
    category: 'trauma',
    categoryLabel: 'Travma & Beden',
    summary: 'Resim, heykel, müzik ya da bedensel hareket gibi yaratıcı ifade yolları üzerinden söze dökülemeyen duyguların ve travmaların güvenle işlenmesini destekler.',
    bestFor: ['Travma', 'Duyguları İfade Etme Güçlüğü (Aleksitimi)', 'Stres Azaltma'],
    sessionInfo: 'Bireysel veya Grup Seansları • Yaratıcı ve İyileştirici'
  }
];
