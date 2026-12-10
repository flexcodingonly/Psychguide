import { Disorder } from '../../types';

export const CHILD_ADOLESCENT_DISORDERS: Disorder[] = [
  {
    id: 'rad_attachment',
    name: 'Tepkisel Bağlanma Bozukluğu (RAD)',
    category: 'Travma ve Stresörle İlişkili Bozukluklar',
    dsmCode: '313.89 (F94.1)',
    icd11Code: '6B44',
    summary:
      'Erken çocuklukta ağır bakım ihmali/yoksunluğu zemininde gelişen, erişkin bakım verenlere karşı tutarlı biçimde ketlenmiş, duygusal açıdan içe çekilmiş bağlanma örüntüsü.',
    durationRequired: 'Belirtiler <5 yaşta açıkça gözlenir; gelişimsel yaş ≥9 ay olmalıdır.',
    coreCriteria: [
      'Bakım verene yönelik tutarlı biçimde ketlenmiş, duygusal olarak içe çekilmiş davranış: sıkıntılıyken nadiren rahatlatılma arama ve rahatlatılmaya minimal yanıt verme.',
      'Sosyal ve duygusal tepkisellikte sınırlılık, olumlu duygulanım azalması ve açıklanamayan irritabilite/üzüntü/korku epizodları.',
      'Ağır ihmal, sık bakım veren değişimi veya bireyselleşmiş bağlanmayı engelleyen kurum bakımı gibi patojenik bakım öyküsü.'
    ],
    exclusions: [
      'Otizm Spektrum Bozukluğu (OSB) kriterleri karşılanmaz (OSB\'de kısıtlı ilgi/tekrarlayıcı davranışlar ve sosyal iletişim defisiti birincildir).'
    ],
    subtypesOrSpecifiers: ['Sürekli (≥12 ay devam eden)', 'Ağır (tüm belirtilerin belirgin düzeyde varlığı)'],
    differentialDiagnosis: [
      {
        condition: 'Otizm Spektrum Bozukluğu (OSB)',
        distinguishingFeatures: 'OSB patojenik bakım öyküsü gerektirmez, stereotipik/kısıtlı ilgiler taşır ve güvenli bakıma geçildiğinde hızlı bağlanma düzelmesi göstermez.'
      },
      {
        condition: 'Sınırsız Toplumsal Katılım Bozukluğu (DSED)',
        distinguishingFeatures: 'RAD içe çekilmiş ve rahatlatılma aramayan örüntüdür; DSED ise yabancılara karşı aşırı yakınlık ve sınır tanımazlıktır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Güvenli, tutarlı ve duygusal olarak ulaşılabilir birincil bakım ortamının sağlanması + bağlanma odaklı ebeveyn-çocuk terapileri (ABC — Attachment and Biobehavioral Catch-up, Çocuk-Ebeveyn Psikoterapisi).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AACAP / NICE NG26)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'RAD için onaylı psikotrop ilaç YOKTUR; uygunsuz veya bağlanmaya aykırı "tutma terapisi (holding therapy)" gibi zorlayıcı müdahaleler KONTRENDİKEDİR.',
        levelOfEvidence: 'Kontrendikasyon / Kanıt Yok'
      }
    ],
    clinicalPearls: [
      'RAD tedavisinin temeli ilaç değil güvenli ve kalıcı bakım veren yerleştirilmesi ve bakım verenin duyarlılığının güçlendirilmesidir.',
      'Ağır erken yoksunluk sonrası güvenli aile ortamına geçişte RAD belirtileri sıklıkla dramatik biçimde gerileyebilir.'
    ],
    dsm5TrNotes: 'DSM-5-TR Travma ve Örselenme ile İlişkili Bozukluklar bölümünde yer alır; ≥9 ay gelişimsel yaş ve <5 yaş başlangıç şartı aranır.',
    icd11Notes: 'ICD-11 (6B44) Strese Özgü İlişkili Bozukluklar altında sınıflar ve bakım çevresi düzeldiğindeki iyileşme potansiyelini vurgular.',
    references: ['NICE NG26: Children’s Attachment', 'AACAP Practice Parameter for RAD and DSED', 'DSM-5-TR', 'ICD-11 CDDR']
  },
  {
    id: 'dsed_social_engagement',
    name: 'Sınırsız Toplumsal Katılım Bozukluğu (DSED)',
    category: 'Travma ve Stresörle İlişkili Bozukluklar',
    dsmCode: '313.89 (F94.2)',
    icd11Code: '6B45',
    summary:
      'Erken dönem ağır ihmal veya kurum bakımı sonrası yabancı yetişkinlere karşı çekincesiz, aşırı aşina sözel/fiziksel yaklaşım ve ayrılma kaygısı göstermeden yabancılarla gitmeye isteklilik örüntüsü.',
    durationRequired: 'Gelişimsel yaş ≥9 ay; sosyal kısıtlamalardan bağımsız kalıcı davranış örüntüsü.',
    coreCriteria: [
      'Tanıdık olmayan yetişkinlerle etkileşime geçerken ketlenme yokluğu, aşırı aşina sözel/fiziksel temas, yeni ortamlarda bakım vereni kontrol etmeme ve yabancıyla tereddütsüz gitme isteğinden ≥2\'si.',
      'Davranış yalnızca DEHB dürtüselliğiyle sınırlı değildir, sosyal sınır ihlallerini kapsar.',
      'Erken dönemde ağır bakım yoksunluğu/ihmal veya sık bakım veren değişimi öyküsü.'
    ],
    exclusions: ['Salt DEHB dürtüselliğinden ayırt edilmelidir (ancak ikisi komorbid olabilir).'],
    subtypesOrSpecifiers: ['Sürekli (≥12 ay)', 'Ağır'],
    differentialDiagnosis: [
      {
        condition: 'Dikkat Eksikliği Hiperaktivite Bozukluğu (DEHB)',
        distinguishingFeatures: 'DEHB\'de sosyal sınır aşımı genel motor/bilişsel dürtüselliğin parçasıdır; DSED\'de erken ağır ihmal öyküsü ve özgül yabancı yetişkin yakınlığı öndedir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Güvenli, öngörülebilir bakım çerçevesi, bakım veren eğitimi, güvenli sınır koyma ve sosyal beceri/duygu düzenleme psikoterapileri.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (AACAP / NICE NG26)'
      }
    ],
    clinicalPearls: [
      'RAD\'den farklı olarak DSED belirtileri güvenli bir aile ortamına geçildikten yıllar sonra bile kısmen sebat edebilir; bu nedenle güvenlik/yabancı sınırları konusunda uzun süreli rehberlik gerekir.'
    ],
    dsm5TrNotes: 'DSM-5\'ten itibaren eski "disinhibe RAD alt tipi" ayrı bir tanı olan DSED olarak sınıflandırılmıştır.',
    icd11Notes: 'ICD-11 (6B45) bakım ortamı düzelse dahi davranışsal belirtilerin kalıcı olabileceğini belirtir.',
    references: ['NICE NG26: Children’s Attachment', 'AACAP Practice Parameter for RAD and DSED', 'DSM-5-TR']
  },
  {
    id: 'odd_oppositional',
    name: 'Karşıt Olma Karşı Gelme Bozukluğu (KOKGB / ODD)',
    category: 'Dürtü Kontrol ve Davranım Bozuklukları',
    dsmCode: '313.81 (F91.3)',
    icd11Code: '6C90',
    summary:
      'Öfkeli/irritabl duygudurum, tartışmacı/karşı gelen davranış ve kin gütme örüntüsünün otorite figürleri veya diğer kişilerle etkileşimde en az 6 ay süreyle sürmesi.',
    durationRequired: '≥6 ay (<5 yaşta çoğu gün, ≥5 yaşta haftada en az 1 kez; şiddet değerlendirmesinde süre ve ortam sayısı esastır).',
    coreCriteria: [
      'Öfkeli/irritabl duygudurum (sık öfke patlaması, kolay kızma, sık öfkeli/alıngan olma), tartışmacı/karşı gelen davranış (otoriteyle tartışma, kurallara uymama, başkalarını kasten kızdırma, kendi hatası için başkalarını suçlama) ve kin gütme kategorilerinden ≥4 belirti.'
    ],
    exclusions: ['Yalnızca psikotik bozukluk, madde kullanımı, depresyon veya bipolar atak sırasında görülmez; DMDD kriterlerini karşılamaz (DMDD varsa ayrıca KOKGB tanısı konmaz).'],
    subtypesOrSpecifiers: ['Hafif (tek ortam)', 'Orta (2 ortam)', 'Ağır (≥3 ortam)'],
    differentialDiagnosis: [
      {
        condition: 'Davranım Bozukluğu (Conduct Disorder)',
        distinguishingFeatures: 'Davranım bozukluğunda insanlara/hayvanlara fiziksel saldırı, hırsızlık ve mülke ciddi zarar gibi temel hak ihlalleri vardır; KOKGB\'de bu ağır hak ihlalleri yoktur.'
      },
      {
        condition: 'Yıkıcı Duygudurum Düzenleyememe Bozukluğu (DMDD)',
        distinguishingFeatures: 'DMDD\'de patlamalar arası dönem neredeyse her gün kronik ağır irritabldır; DMDD kriterleri tamamsa DSM-5-TR\'de tek başına DMDD verilir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Kanıta dayalı Ebeveyn Yönetim Eğitimi (PMT — Parent Management Training, Incredible Years, PCIT) tüm yaşlarda tartışmasız birinci basamaktır; okul çağı/ergende Problem Çözme Becerileri Eğitimi ve BDT eklenir.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (NICE CG158 / AACAP)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Tek başına KOKGB için ilk sıra ilaç YOKTUR; eşlik eden DEHB varsa stimülan/atomoksetin tedavisi karşı gelme belirtilerini de anlamlı azaltır. Ağır saldırganlık/komorbiditede düşük doz risperidon/aripiprazol yalnızca son çare ve yakın metabolik izlemle tartışılır.',
        levelOfEvidence: 'Komorbidite Odaklı / İkincil'
      }
    ],
    clinicalPearls: [
      'KOKGB vakalarının yaklaşık yarısında eşlik eden DEHB saptanır; DEHB\'nin tedavi edilmesi çoğu olguda karşı gelme davranışlarını da belirgin iyileştirir.'
    ],
    dsm5TrNotes: 'DSM-5-TR belirtileri üç duygusal/davranışsal kümeye ayırır ve yaygınlığı ortam sayısına göre derecelendirir.',
    icd11Notes: 'ICD-11 (6C90) altında "kronik irritabilite-öfke ile" (6C90.0) belirleyicisini ekler ve DSM-5-TR\'deki DMDD olgularını bu kategori altında kapsar.',
    references: ['NICE CG158: Antisocial Behaviour and Conduct Disorders in Children', 'AACAP ODD Practice Parameter', 'ICD-11 CDDR']
  },
  {
    id: 'conduct_disorder',
    name: 'Davranım Bozukluğu (Conduct Disorder)',
    category: 'Dürtü Kontrol ve Davranım Bozuklukları',
    dsmCode: '312.81 / 312.82 / 312.89 (F91.1 / F91.2 / F91.9)',
    icd11Code: '6C91',
    summary:
      'Başkalarının temel haklarını ya da yaşa uygun toplumsal norm ve kuralları sürekli ve yineleyici biçimde çiğneyen saldırganlık, mülke zarar verme, dolandırıcılık/hırsızlık ve ciddi kural ihlali örüntüsü.',
    durationRequired: 'Son 12 ayda ≥3 kriter (ve son 6 ayda en az 1 kriter aktif).',
    coreCriteria: [
      '4 kümeden ≥3 davranış: (1) İnsanlara/hayvanlara saldırganlık (zorbalık, kavga başlatma, silah kullanımı, fiziksel zulüm), (2) Mülke zarar verme (kasten yangın/yıkım), (3) Dolandırıcılık veya hırsızlık, (4) Ciddi kural ihlalleri (13 yaş öncesi gece dışarıda kalma, evden kaçma, okuldan kaçma).'
    ],
    exclusions: ['≥18 yaşta Antisosyal Kişilik Bozukluğu kriterleri karşılanıyorsa ASKB tanısı konur.'],
    subtypesOrSpecifiers: [
      'Çocukluk Çağı Başlangıçlı (<10 yaş — prognozu daha kronik)',
      'Ergenlik Başlangıçlı (≥10 yaş)',
      'Kısıtlı Toplumcul Duygulanım ile (Limited Prosocial Emotions / callous-unemotional belirleyicisi)'
    ],
    differentialDiagnosis: [
      {
        condition: 'Karşıt Olma Karşı Gelme Bozukluğu',
        distinguishingFeatures: 'Ağır saldırganlık, hırsızlık ve yasa dışı hak ihlalleri KOKGB\'de yoktur.'
      },
      {
        condition: 'Pediatrik Bipolar Bozukluk / Madde Kullanımı',
        distinguishingFeatures: 'Davranışsal patlamaların yalnızca manik epizod veya akut madde etkisine sınırlı olup olmadığı sorgulanmalıdır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Çok Sistemli Terapi (MST — Multisystemic Therapy), Tedavi Odaklı Koruyucu Bakım (MTFC), Fonksiyonel Aile Terapisi ve Ebeveyn Yönetim Eğitimi (NICE CG158).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (Güçlü)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Rutin farmakoterapi önerilmez; ancak eşlik eden DEHB tedavisi önceliklidir. Psikososyal müdahaleye yanıtsız, ciddi fiziksel saldırganlık krizlerinde kısa süreli düşük doz risperidon/aripiprazol yalnızca uzman takibinde düşünülebilir.',
        levelOfEvidence: 'Kısıtlı / Kriz Yönetimi'
      }
    ],
    clinicalPearls: [
      'NICE CG158, toplu korkutma/askeri stil kamplar (boot camps) gibi cezalandırıcı programların davranım bozukluğunda etkisiz ve zararlı olduğunu vurgular.'
    ],
    dsm5TrNotes: 'DSM-5-TR\'de "Kısıtlı Toplumcul Duygulanım (Limited Prosocial Emotions)" belirleyicisi vicdan/empati eksikliği alt grubunu tanımlar.',
    icd11Notes: 'ICD-11 (6C91) Çocukluk (6C91.0) vs Ergenlik Başlangıçlı (6C91.1) ayrımını ve sınırlı toplumcul duygulanım belirleyicisini içerir.',
    references: ['NICE CG158: Conduct Disorders in Children and Young People', 'AACAP Conduct Disorder Guideline']
  },
  {
    id: 'ied_explosive',
    name: 'Aralıklı Patlayıcı Bozukluk (IED)',
    category: 'Dürtü Kontrol ve Davranım Bozuklukları',
    dsmCode: '312.34 (F63.81)',
    icd11Code: '6C73',
    summary:
      'Kışkırtma veya stresörle ağır biçimde orantısız, önceden planlanmamış (dürtüsel) yineleyici sözel veya fiziksel saldırganlık patlamaları.',
    durationRequired: '≥6 yaş (gelişimsel eşdeğer) ve ≥3 ay boyunca haftada 2 kez sözel/zararsız patlama VEYA 12 ayda ≥3 kez mülke/canlıya zarar veren patlama.',
    coreCriteria: [
      'A1: 3 ay süreyle ortalama haftada ≥2 kez sözel saldırganlık veya mülke/canlıya yaralanma vermeyen fiziksel saldırganlık VEYA A2: 12 ay içinde ≥3 kez mülke zarar veya yaralanmaya yol açan saldırgan patlama.',
      'Patlama şiddeti tetikleyici stresörle aşırı orantısızdır.',
      'Patlamalar önceden tasarlanmamış (dürtüsel) olup somut çıkar elde etmeye dönük değildir.'
    ],
    exclusions: ['Majör Depresyon, Bipolar, DMDD, Psikotik Bozukluk, ASKB/BPD veya madde/kafa travması ile daha iyi açıklanmaz.'],
    subtypesOrSpecifiers: ['Yüksek sıklıkta sözel/zararsız vs düşük sıklıkta ağır yıkıcı epizodlar'],
    differentialDiagnosis: [
      {
        condition: 'DMDD',
        distinguishingFeatures: 'DMDD patlamalar arasında neredeyse her gün kronik irritabl duygudurum taşır ve <10 yaş başlangıçlıdır; IED\'de epizodlar arası duygudurum görece normale döner.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Bilişsel Davranışçı Terapi (öfke yönetimi, bilişsel yeniden yapılandırma, uyaran/tetikleyici tanıma, gevşeme eğitimi).',
        levelOfEvidence: 'Birinci Basamak Psikoterapi'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Resmi FDA onayı yoktur; RKÇ kanıtı en güçlü olan off-label seçenekler Fluoksetin (SSRI) ve seçilmiş olgularda duygudurum dengeleyicilerdir (okskarbazepin/lityum/divalproeks).',
        levelOfEvidence: 'Orta (RKÇ / Off-label)'
      }
    ],
    clinicalPearls: [
      'Coccaro ve ark. RKÇ verilerinde fluoksetin hem öfke patlama sıklığını hem de dürtüsel agresyon şiddetini azaltmada plaseboya üstünlük göstermiştir.'
    ],
    dsm5TrNotes: 'DSM-5-TR en az 6 yaş şartı getirerek hem sık sözel patlamaları hem de seyrek yıkıcı patlamaları kapsar.',
    icd11Notes: 'ICD-11 (6C73) Dürtü Kontrol Bozuklukları içinde sınıflandırılır.',
    references: ['Coccaro EF et al. Neuropsychopharmacology (Fluoxetine IED RCT)', 'DSM-5-TR', 'ICD-11 CDDR']
  },
  {
    id: 'dmdd_dysregulation',
    name: 'Yıkıcı Duygudurum Düzenleyememe Bozukluğu (DMDD)',
    category: 'Duygudurum Bozuklukları',
    dsmCode: '296.99 (F34.81)',
    icd11Code: '6C90.0 (ICD-11 ODD kronik irritabilite belirleyicisi; ayrı DMDD kodu yok)',
    summary:
      'Çocukluk ve ergenlikte şiddetli, yineleyici öfke nöbetleri ve bu nöbetler arasında günün büyük kısmında süren kalıcı kronik irritabl/öfkeli duygudurum tablosu.',
    durationRequired: '≥12 ay boyunca belirtisiz dönem ≤3 ay; tanı ilk kez 6–18 yaş arasında konulur ve başlangıç <10 yaş olmalıdır.',
    coreCriteria: [
      'Ağır ve yineleyici öfke patlamaları (sözel veya davranışsal) ortalama haftada ≥3 kez, durumla aşırı orantısız ve gelişimsel düzeye uygunsuz.',
      'Patlamalar arasındaki duygudurum günün büyük bölümünde, neredeyse her gün kronik olarak irritabl veya öfkelidir (başkalarınca gözlenebilir).',
      'En az 2 ortamda (ev, okul, akran) görülür ve en az 1 ortamda ağırdır.'
    ],
    exclusions: [
      'Manik/hipomanik epizod >1 gün sürmüşse (bipolar spektrum düşünülür), ya da belirtiler MDD, OSB veya maddeye bağlıysa tanı konmaz; KOKGB (ODD) ile birlikte konulmaz.'
    ],
    subtypesOrSpecifiers: ['Kronik non-epizodik irritabilite seyri (bipolar fenotipten ayırım amaçlı tanı)'],
    differentialDiagnosis: [
      {
        condition: 'Pediatrik Bipolar Bozukluk',
        distinguishingFeatures: 'Bipolar bozuklukta normal işlevsellikten ayrışan epizodik mani/hipomani (uyku gereksinimi azalması, grandiyozite, uçuşan düşünceler) vardır; DMDD kronik ve epizodik olmayandır.'
      },
      {
        condition: 'DEHB + KOKGB',
        distinguishingFeatures: 'DMDD\'de hem patlamalar ağır ve sık (≥3/hf) hem de aradaki taban duygudurum süreğen irritabldır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Ebeveyn Yönetim Eğitimi (PMT), Çocuklar için DBT (DBT-C) ve BDT temelli duygu düzenleme / maruz bırakma protokolleri.',
        levelOfEvidence: 'Birinci Basamak Yaklaşım'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'DMDD için doğrudan onaylı ilaç yoktur. Eşlik eden DEHB varsa stimülanların optimize edilmesi irritabiliteyi sıklıkla azaltır; dirençli olgularda SSRI (ör. sitalopram + stimülan — Towbin et al. AJP RCT) veya ciddi saldırganlıkta risperidon/aripiprazol kısa/orta vadede değerlendirilir.',
        levelOfEvidence: 'Sınırlı RKÇ / Uzman Konsensüsü'
      }
    ],
    clinicalPearls: [
      'DMDD tanısı, epizodik olmayan kronik öfkeli çocuklara aşırı hızlı "bipolar" tanısı ve gereksiz antipsikotik başlanmasını önlemek amacıyla DSM-5\'e eklenmiştir; bu çocuklar erişkinlikte bipolariteden ziyade unipolar depresyon ve anksiyete riski taşır.'
    ],
    dsm5TrNotes: 'Tanı ilk kez 6 yaş öncesi veya 18 yaş sonrası konulamaz ve başlangıç mutlaka <10 yaşta olmalıdır.',
    icd11Notes: 'WHO ICD-11 ayrı DMDD kategorisi oluşturmak yerine Karşıt Olma Karşı Gelme Bozukluğu (6C90) içine "kronik irritabilite-öfke ile" belirleyicisini yerleştirmiştir.',
    references: ['NICE CG158', 'Leibenluft E. Am J Psychiatry (Chronic Irritability)', 'Towbin K et al. Am J Psychiatry (2020)']
  },
  {
    id: 'intellectual_disability',
    name: 'Zihinsel Gelişim Bozukluğu (Entelektüel Yetersizlik)',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '317–319 (F70 / F71 / F72 / F73 / F79)',
    icd11Code: '6A00',
    summary:
      'Gelişimsel dönemde başlayan ve hem entelektüel işlevlerde (akıl yürütme, problem çözme, soyut düşünme, öğrenme) hem de uyumsal (kavramsal, sosyal, pratik) işlevsellikte eksiklikle seyreden nörogelişimsel bozukluk.',
    durationRequired: 'Gelişimsel dönem içinde başlangıç (<18 yaş); yaşam boyu süreklilik.',
    coreCriteria: [
      'Klinik değerlendirme ve bireysel standardize zeka testleriyle doğrulanan entelektüel işlevlerde eksiklikler.',
      'Kavramsal, sosyal ve pratik alanlarda uyumsal işlevsellik eksiklikleri (bağımsızlık ve toplumsal sorumluluk standartlarını karşılayamama).',
      'Şiddet düzeyi DSM-5-TR\'de artık yalnızca IQ puanıyla değil UYUMSAL İŞLEVSELLİK düzeyiyle belirlenir.'
    ],
    exclusions: ['İşitme/görme kaybı, izole öğrenme bozukluğu veya edinilmiş erişkin demansından ayırt edilmelidir.'],
    subtypesOrSpecifiers: ['Hafif (6A00.0)', 'Orta (6A00.1)', 'Ağır (6A00.2)', 'Çok Ağır / Derin (6A00.3)', 'Genel Gelişimsel Gecikme (<5 yaş)'],
    differentialDiagnosis: [
      {
        condition: 'Özgül Öğrenme Bozukluğu / İletişim Bozuklukları',
        distinguishingFeatures: 'Genel zeka ve uyumsal alanlar korunmuştur; eksiklik tek bir akademik veya dil alanına sınırlıdır.'
      },
      {
        condition: 'Otizm Spektrum Bozukluğu',
        distinguishingFeatures: 'OSB eşlik edebilir; ancak sosyal iletişim ve kısıtlı/tekrarlayıcı davranışlar gelişimsel zihinsel yaşın beklenenin ötesindeyse iki tanı birlikte konur.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Genetik ve metabolik etiyoloji taraması (kromozomal mikroarray, FMR1/Frajil X, metabolik tarama), bireyselleştirilmiş özel eğitim, konuşma/ergoterapi ve uyumsal beceri desteği (NICE NG11).',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (NICE NG11)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Entelektüel yetersizliğin kendisini düzelten ilaç yoktur. Eşlik eden zorlayıcı davranışlarda (challenging behavior) önce tıbbi ağrı/enfeksiyon, duyusal uyaran ve çevresel tetikleyiciler dışlanmalı; antipsikotikler yalnızca diğer müdahaleler yetersizse ve ağır risk varsa en düşük dozda başlanıp düzenli deprescribing açısından izlenmelidir (STOMP ilkesi).',
        levelOfEvidence: 'NICE NG11 / STOMP Güvenlik İlkesi'
      }
    ],
    clinicalPearls: [
      'Zihinsel engelli bireylerde ani davranış değişikliği ya da agresyonda diş apsesi, kabızlık, otit, reflü veya nöbet gibi gizli fiziksel ağrılar ilk sırada aranmalıdır!'
    ],
    dsm5TrNotes: 'DSM-5-TR\'de "Mental Retardasyon" terimi kaldırılmış, şiddet sınıflaması IQ yerine uyumsal işlevselliğe bağlanmıştır.',
    icd11Notes: 'ICD-11 (6A00) entelektüel ve uyumsal davranış eksikliklerini klinik değerlendirmeyle beraber derecelendirir.',
    references: ['NICE NG11: Challenging Behaviour and Learning Disabilities', 'NHS STOMP Initiative', 'DSM-5-TR']
  },
  {
    id: 'specific_learning',
    name: 'Özgül Öğrenme Bozukluğu (Disleksi, Diskalkuli, Disgrafi)',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '315.00 / 315.1 / 315.2 (F81.0 / F81.2 / F81.81)',
    icd11Code: '6A03',
    summary:
      'Normal zeka düzeyine ve yeterli eğitime karşın okuma (disleksi), yazılı anlatım (disgrafi) veya matematiksel akıl yürütme/hesaplama (diskalkuli) becerilerinin öğrenilmesinde en az 6 ay süren kalıcı güçlük.',
    durationRequired: 'Hedeflenen müdahaleye karşın en az 6 aydır süren akademik beceri güçlüğü; başlangıç okul çağında.',
    coreCriteria: [
      'Okuma doğruluğu/hızı/anlama, heceleme/yazılı ifade, sayı algısı/hesaplama veya matematiksel akıl yürütmeden ≥1 alanda ≥6 ay sebat eden güçlük.',
      'Etkilenen akademik beceriler kronolojik yaş beklenenin belirgin altında olup okul/meslek performansını bozar.'
    ],
    exclusions: ['Düzeltilmemiş görme/işitme keskinliği kusurları, entelektüel yetersizlik veya yetersiz eğitim dili ile açıklanamaz.'],
    subtypesOrSpecifiers: ['Okumada Bozulma (Disleksi)', 'Yazılı Anlatımda Bozulma', 'Matematikte Bozulma (Diskalkuli)', 'Hafif / Orta / Ağır'],
    differentialDiagnosis: [
      {
        condition: 'DEHB',
        distinguishingFeatures: 'DEHB\'de okul başarısızlığı dikkat dağınıklığından kaynaklanır; ancak iki durum sıklıkla (%30-45) birlikte bulunur.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Yapılandırılmış, çok duyulu (multisensory) fonolojik/akademik müdahale programları, bireyselleştirilmiş eğitim planı (BEP) ve sınav düzenlemeleri (ek süre).',
        levelOfEvidence: 'Birinci Basamak Eğitsel Müdahale'
      }
    ],
    clinicalPearls: [
      'Akademik başarısızlık nedeniyle ikincil benlik saygısı düşüklüğü, okul reddi ve anksiyete/depresyon gelişme riski yüksektir; erken eğitsel müdahale koruyucudur.'
    ],
    dsm5TrNotes: 'DSM-5-TR okuma, yazma ve matematik bozukluklarını tek "Özgül Öğrenme Bozukluğu" şemsiyesinde belirleyicilerle birleştirir.',
    icd11Notes: 'ICD-11 (6A03) Okuma (6A03.0), Yazılı İfade (6A03.1) ve Matematik (6A03.2) alt kodlarını korur.',
    references: ['DSM-5-TR', 'ICD-11 CDDR', 'APA / IDA Dyslexia Consensus']
  },
  {
    id: 'dcd_coordination',
    name: 'Gelişimsel Koordinasyon Bozukluğu (Dispraksi)',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '315.4 (F82)',
    icd11Code: '6A04',
    summary:
      'Çocuğun kronolojik yaşına ve öğrenme fırsatına göre koordine motor becerilerin (ince ve kaba motor) kazanımı ve uygulanmasının belirgin biçimde beklentinin altında olması.',
    durationRequired: 'Belirtiler erken gelişimsel dönemde başlar ve günlük yaşamı/akademik verimi bozar.',
    coreCriteria: [
      'Koordine motor beceri kazanımı ve yürütülmesi kronolojik yaşa göre belirgin biçimde düşüktür (sakarlık, nesne düşürme, makas/kalem kullanma, bisiklete binme veya sporda yavaşlık/isabetsizlik).',
      'Motor eksiklik günlük özbakım (giyinme, ayakkabı bağlama), okul veya oyun etkinliklerini belirgin bozar.'
    ],
    exclusions: ['Serebral palsi, kas distrofisi, dejeneratif nörolojik hastalıklar, görme bozukluğu veya ağır entelektüel yetersizliğe bağlanamaz.'],
    subtypesOrSpecifiers: ['İnce motor baskın, kaba motor baskın veya karma sunum'],
    differentialDiagnosis: [
      {
        condition: 'Nöromüsküler Hastalıklar / Serebral Palsi',
        distinguishingFeatures: 'Nörolojik muayenede fokal spastisite, kas güçsüzlüğü, patolojik refleks veya progresif kayıp varsa nöroloji/MR değerlendirmesi şarttır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Görev-odaklı (task-oriented) ergoterapi ve fizyoterapi (CO-OP yaklaşımı — Cognitive Orientation to daily Occupational Performance), okulda yazma/klavye uyarlamaları.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (EACD 2019)'
      }
    ],
    clinicalPearls: [
      'DEHB ile komorbiditesi %50\'ye yaklaşır; okulda el yazısı yavaşlığı ve beden eğitimi kaçınması sık uyarı işaretidir.'
    ],
    dsm5TrNotes: 'DSM-5-TR erken gelişimsel başlangıcı ve nörolojik dışlamayı zorunlu kılar.',
    icd11Notes: 'ICD-11 (6A04) Gelişimsel Motor Koordinasyon Bozukluğu olarak adlandırır.',
    references: ['Blank R et al. EACD International Clinical Practice Guideline on DCD (Dev Med Child Neurol 2019)']
  },
  {
    id: 'stereotypic_movement',
    name: 'Basmakalıp (Stereotipik) Hareket Bozukluğu',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '307.3 (F98.4)',
    icd11Code: '6A06',
    summary:
      'Erken gelişimsel dönemde başlayan, amaçsız görünümlü, ritmik ve tekrarlayıcı motor davranışların (el çırpma, sallanma, kendine vurma/ısırma) işlevselliği bozması veya yaralanmaya yol açması.',
    durationRequired: 'Erken gelişimsel dönemde başlangıç; yineleyici süreklilik.',
    coreCriteria: [
      'Yineleyici, güdümlü görünümlü ve görünürde amaçsız motor davranış (el sallama/çırpma, beden sallama, baş vurma, kendini ısırma).',
      'Sosyal/akademik etkinliği bozar VEYA kendine zarar vermeye yol açabilir.'
    ],
    exclusions: ['Tik bozukluklarından (daha ani, kısa, öncül duyusal dürtülü ve >5 yaş başlangıçlı), OKB kompulsiyonlarından ve tardif diskineziden ayırt edilmelidir.'],
    subtypesOrSpecifiers: ['Kendine zarar veren davranış ile / olmaksızın', 'Bilinen tıbbi/genetik/nörogelişimsel durumla ilişkili (ör. Lesch-Nyhan, Rett, Frajil X)'],
    differentialDiagnosis: [
      {
        condition: 'Tourette / Motor Tik Bozukluğu',
        distinguishingFeatures: 'Tikler genellikle 4–7 yaşta yüz/boyundan başlar, öncül dürtü (premonitory urge) taşır ve daha düzensizdir; stereotipiler <3 yaşta başlar, ritmik/uzundur ve dikkati dağıtınca kolayca durur.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Alışkanlığı Tersine Çevirme Eğitimi (HRT), çevresel zenginleştirme ve kendine zarar vermede fonksiyonel davranış analizi + koruyucu önlemler.',
        levelOfEvidence: 'Birinci Basamak Davranışsal Müdahale'
      }
    ],
    clinicalPearls: [
      'Basit birincil motor stereotipiler çocuklarda genellikle heyecan/sıkıntı ile artar, adıyla seslenince durur ve zamanla hafifleyebilir.'
    ],
    dsm5TrNotes: 'OSB eşlik ettiğinde yalnızca kendine zarar verme varsa veya ağır müdahale gerektiriyorsa ek tanı konur.',
    icd11Notes: 'ICD-11 (6A06) kendine zarar verme belirleyicisiyle kodlar.',
    references: ['DSM-5-TR', 'ICD-11 CDDR', 'AAN/AACAP Movement Disorder Reviews']
  },
  {
    id: 'speech_sound',
    name: 'Konuşma Sesi Bozukluğu (Artikülasyon / Fonolojik Bozukluk)',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '315.39 (F80.0)',
    icd11Code: '6A01.0',
    summary:
      'Yaşa uygun anlaşılabilir konuşmayı ve sözlü iletişimi bozan, konuşma sesi üretiminde (artikülasyon veya fonolojik düzenleme) kalıcı gelişimsel güçlük.',
    durationRequired: 'Erken gelişimsel dönemde başlangıç.',
    coreCriteria: [
      'Konuşmanın anlaşılırlığını etkileyen veya mesaj iletimini engelleyen kalıcı konuşma sesi üretim güçlüğü.',
      'Sosyal katılım, akademik başarı veya iletişim etkinliğini kısıtlar.'
    ],
    exclusions: ['Yarık damak, dizartri, işitme kaybı veya nörolojik hasar gibi konjenital/edinilmiş yapısal nedenlerle tam açıklanamaz.'],
    subtypesOrSpecifiers: ['Fonolojik işlemleme vs motor artikülasyon güçlüğü'],
    differentialDiagnosis: [
      {
        condition: 'Çocukluk Çağı Konuşma Apraksisi / Dizartri',
        distinguishingFeatures: 'Motor planlama tutarsızlığı veya kraniyal sinir/kas güçsüzlüğü nörolojik ayırım gerektirir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Odyoloji (işitme) taramasının ardından Dil ve Konuşma Terapisti (DKT) tarafından erken yaşta yapılandırılmış fonolojik/artikülasyon terapisi.',
        levelOfEvidence: 'Birinci Basamak Müdahale'
      }
    ],
    clinicalPearls: [
      'Fonolojik bozukluğu olan çocuklarda okul çağında disleksi/okuma-yazma güçlüğü riski artmıştır; erken fonemik farkındalık desteği değerlidir.'
    ],
    dsm5TrNotes: 'DSM-5-TR\'de önceki Fonolojik Bozukluk adı Konuşma Sesi Bozukluğu olarak güncellenmiştir.',
    icd11Notes: 'ICD-11 (6A01.0) Gelişimsel Konuşma Sesi Bozukluğu.',
    references: ['ASHA Practice Portal: Speech Sound Disorders', 'DSM-5-TR']
  },
  {
    id: 'language_disorder',
    name: 'Dil Bozukluğu (Alıcı ve İfade Edici Dil Gelişim Bozukluğu)',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '315.32 (F80.2)',
    icd11Code: '6A01.2',
    summary:
      'Sözcük dağarcığı azlığı, sınırlı cümle yapısı ve söylem bozukluğu nedeniyle sözlü, yazılı veya işaret dilinin kazanımı ve kullanımında kalıcı gelişimsel güçlük.',
    durationRequired: 'Erken gelişimsel dönemde başlangıç.',
    coreCriteria: [
      'Anlama (alıcı) veya üretme (ifade edici) eksikliklerine bağlı olarak dil ediniminde/kullanımında sürekli güçlük: kısıtlı kelime hazinesi, gramer hatası ve anlatım/sohbet güçlüğü.',
      'Dil becerileri kronolojik yaş beklenenin anlamlı ve ölçülebilir biçimde altındadır.'
    ],
    exclusions: ['İşitme kaybı, nörolojik/motor defisit, entelektüel yetersizlik veya global gelişimsel gecikmeyle daha iyi açıklanmaz.'],
    subtypesOrSpecifiers: ['Ağırlıklı ifade edici vs karma alıcı-ifade edici dil bozukluğu'],
    differentialDiagnosis: [
      {
        condition: 'Otizm Spektrum Bozukluğu / Seçici Konuşmazlık',
        distinguishingFeatures: 'Dil bozukluğunda sözel olmayan iletişim, taklit ve sosyal karşılıklılık motivasyonu genellikle korunmuştur.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Kapsamlı işitme değerlendirmesi sonrası yoğun Dil ve Konuşma Terapisi (DKT), ebeveyn-çocuk dil zenginleştirme eğitimi ve okul dil desteği.',
        levelOfEvidence: 'Birinci Basamak Müdahale'
      }
    ],
    clinicalPearls: [
      'Landau-Kleffner sendromu gibi nörolojik tabloları dışlamak için daha önce normal konuşan bir çocukta ani dil kaybında (regresyonda) mutlaka uyku EEG\'si ve çocuk nörolojisi konsültasyonu gerekir.'
    ],
    dsm5TrNotes: 'DSM-5-TR alıcı ve ifade edici dil bozukluklarını tek Dil Bozukluğu altında birleştirir.',
    icd11Notes: 'ICD-11 (6A01.2) Gelişimsel Dil Bozukluğu alt kategorileriyle sınıflandırır.',
    references: ['CATALISE International Consensus (Bishop et al.)', 'DSM-5-TR', 'ICD-11 CDDR']
  },
  {
    id: 'childhood_fluency',
    name: 'Çocukluk Çağı Başlangıçlı Akıcılık Bozukluğu (Kekemelik)',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '315.35 (F80.81)',
    icd11Code: '6A01.1',
    summary:
      'Konuşmanın normal akıcılığında ve zamanlamasında yaşa uygun olmayan sık ses/hece tekrarları, ses uzatmaları, sözcük içi duraksamalar veya dolambaçlı anlatımlarla giden bozukluk.',
    durationRequired: 'Erken gelişimsel dönemde (çoğunlukla 2–6 yaş) başlangıç; kalıcılık iletişim kaygısı/kaçınma yaratır.',
    coreCriteria: [
      'Ses/hece tekrarları, ünsüz/ünlü uzatmaları, kırık sözcükler, duyulabilir/sessiz bloklar, dolambaçlı konuşma ve aşırı fiziksel gerilimle konuşmadan ≥1\'inin sık görülmesi.',
      'Konuşma hakkında kaygı, sosyal katılım veya akademik/mesleki performansta kısıtlılık oluşturur.'
    ],
    exclusions: ['Konuşma-motor duysal defisit, inme/travma sonrası edinilmiş erişkin akıcılık kaybı (R47.82) veya Tourette tiklerinden ayırt edilmelidir.'],
    subtypesOrSpecifiers: ['Okul öncesi kendiliğinden düzelebilen vs kalıcı kronik kekemelik'],
    differentialDiagnosis: [
      {
        condition: 'Normal Gelişimsel Akıcısızlık (2–4 yaş)',
        distinguishingFeatures: 'Normal gelişimsel akıcısızlıkta sözcük/cümle tekrarı olur; ikincil yüz gerginliği, ses blokları ve kaçınma yoktur ve çoğu aylar içinde kendiliğinden geçer.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Okul öncesi dönemde Lidcombe Programı (ebeveyn aracılı kanıta dayalı konuşma terapisi); okul çağı ve erişkinlerde akıcılık şekillendirme / kekeleme modifikasyonu ve ikincil sosyal anksiyete için BDT.',
        levelOfEvidence: 'Birinci Basamak RKÇ Kanıtlı Terapi'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Kekemelik için FDA/EMA onaylı ilaç YOKTUR; psikotrop ajanlar rutin önerilmez.',
        levelOfEvidence: 'Rutin Önerilmez'
      }
    ],
    clinicalPearls: [
      'Ailelere çocuğu düzeltmemeleri, cümlesini tamamlamamaları, göz temasını koruyup yavaş/sakin bir konuşma modeli sunmaları öğretilmelidir.'
    ],
    dsm5TrNotes: 'Erişkin başlangıçlı nörojenik/psikojenik akıcılık kaybını çocukluk başlangıçlı kekemelikten ayırır.',
    icd11Notes: 'ICD-11 (6A01.1) Gelişimsel Konuşma Akıcılığı Bozukluğu.',
    references: ['ASHA Childhood Fluency Disorders Guideline', 'Onslow M. Lidcombe Program RCTs', 'DSM-5-TR']
  },
  {
    id: 'social_communication',
    name: 'Toplumsal (Pragmatik) İletişim Bozukluğu',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '315.39 (F80.89)',
    icd11Code: '6A01.22',
    summary:
      'Kısıtlı/tekrarlayıcı davranış örüntüleri olmaksızın, dilin ve sözsüz iletişimin toplumsal bağlama göre uygun biçimde (sohbet sırası, bağlama uyarlama, ima anlama) kullanımında kalıcı güçlük.',
    durationRequired: 'Erken gelişimsel dönemde başlar (ancak talepler kapasiteyi aşana dek geç çocukluğa kadar belirginleşmeyebilir).',
    coreCriteria: [
      'Sözel ve sözsüz iletişimi sosyal amaçlarla kullanma (selamlaşma, bilgi paylaşma), bağlama/dinleyiciye göre konuşmayı uyarlama, sohbet kurallarına uyma ve açıkça söylenmeyen imaları/mecazları anlama alanlarının TÜMÜNDE kalıcı eksiklik.'
    ],
    exclusions: [
      'Otizm Spektrum Bozukluğu (OSB) KESİNLİKLE dışlanmalıdır: geçmişte veya günümüzde kısıtlı, yineleyici davranış/ilgi/duyusal örüntüler varsa tanı OSB olur!'
    ],
    subtypesOrSpecifiers: ['Öncelikle sözel pragmatizm vs söylem çıkarımı güçlüğü'],
    differentialDiagnosis: [
      {
        condition: 'Otizm Spektrum Bozukluğu (OSB)',
        distinguishingFeatures: 'OSB\'de sosyal iletişim güçlüğüne ek olarak kısıtlı ilgiler, rutinlere katı bağlılık veya motor/duyusal stereotipiler bulunur.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Dil ve Konuşma Terapisi (pragmatik dil becerileri eğitimi), yapılandırılmış akran sosyal beceri grupları (örn. PEERS) ve okul uyarlamaları.',
        levelOfEvidence: 'Klinik Konsensüs / Davranışsal'
      }
    ],
    clinicalPearls: [
      'Bu tanı konmadan önce mutlaka çocuğun erken gelişim öyküsünde OSB\'nin B kriteri (kısıtlı/yineleyici davranışlar) özenle sorgulanmalıdır.'
    ],
    dsm5TrNotes: 'DSM-5 ile ayrı bir iletişim bozukluğu olarak tanımlanmıştır.',
    icd11Notes: 'ICD-11 (6A01.22) Gelişimsel Dil Bozukluğunun pragmatik alt tipi olarak sınıflandırır.',
    references: ['DSM-5-TR', 'ICD-11 CDDR', 'ASHA Social Communication Disorder Portal']
  },
  {
    id: 'enuresis',
    name: 'Enürezis (İdrar Kaçırma Bozukluğu)',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '307.6 (F98.0)',
    icd11Code: '6C00',
    summary:
      'Gelişimsel veya kronolojik yaşı ≥5 olan çocukta yatak ya da giysilere yineleyici biçimde istem dışı veya kasti idrar kaçırma.',
    durationRequired: '≥3 ardışık ay boyunca haftada en az 2 kez (veya klinik olarak belirgin sıkıntı/işlev kaybı); yaş ≥5.',
    coreCriteria: [
      'Yatak veya giysilere yineleyici idrar kaçırma.',
      'Klinik açıdan anlamlı sıklık (haftada ≥2, ≥3 ay) veya belirgin utanç/sosyal kısıtlılık.',
      'Kronolojik veya gelişimsel yaş en az 5 yıl.'
    ],
    exclusions: ['İdrar yolu enfeksiyonu, diyabetes mellitus/insipidus, spina bifida/nörojenik mesane, obstrüktif uyku apnesi, kabızlık veya diüretik/psikotrop (ör. klozapin/risperidon) ilaç yan etkisi ekarte edilmelidir.'],
    subtypesOrSpecifiers: ['Yalnızca Noktürnal (en sık)', 'Yalnızca Diürnal', 'Noktürnal ve Diürnal', 'Primer vs Sekonder (≥6 ay kuruluk sonrası nüks)'],
    differentialDiagnosis: [
      {
        condition: 'Tıbbi/Ürolojik Nedenler & İlaç Etkisi',
        distinguishingFeatures: 'Sekonder yeni başlangıçlı enüreziste mutlaka tam idrar tahlili, glukoz, kabızlık öyküsü ve yeni psikiyatrik travma/stresör taranmalıdır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'NICE CG111: Önce altta yatan kabızlık ve gündüz sıvı/mesane alışkanlıkları düzenlenir; primer noktürnal enüreziste UZUN DÖNEMDE EN YÜKSEK KÜR ORANI (>%60-70) olan birinci sıra tedavi ENÜREZİS ALARM CİHAZI\'dır.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (NICE CG111 / ICCS)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Kısa vadeli hızlı kuruluk gerektiğinde (kamp/yatılı gezi) veya alarma ek olarak DESMOPRESSİN (yatmadan önce, su zehirlenmesi/hiponatremi riskine karşı yatış öncesi sıvı kısıtlamasıyla!). İmipramin kardiyotoksisite ve aşırı doz mortalite riski nedeniyle yalnızca uzman 3. basamaktır.',
        levelOfEvidence: 'Birinci/İkinci Basamak İlaç (Desmopressin)'
      }
    ],
    clinicalPearls: [
      'Çocuğu cezalandırmak veya utandırmak durumu kötüleştirir; pozitif pekiştirme, kabızlık tedavisi ve alarm cihazı eğitimi temeldir.',
      'Antipsikotik kullananlarda (özellikle klozapin) yeni başlayan noktürnal enürezis ilaç ilişkili olabilir.'
    ],
    dsm5TrNotes: '≥5 yaş, haftada ≥2 kez / ≥3 ay eşiği korunur.',
    icd11Notes: 'ICD-11 (6C00) Dışa Atım Bozuklukları altında Noktürnal (6C00.0) ve Diürnal (6C00.1) alt tipleriyle yer alır.',
    references: ['NICE CG111: Bedwetting in Under 19s', 'ICCS Standardization of Enuresis Management']
  },
  {
    id: 'encopresis',
    name: 'Enkoprezis (Dışkı Kaçırma Bozukluğu)',
    category: 'Nörogelişimsel Bozukluklar',
    dsmCode: '307.7 (F98.1)',
    icd11Code: '6C01',
    summary:
      'Gelişimsel veya kronolojik yaşı ≥4 olan çocukta uygunsuz yerlere (giysi ya da zemin) yineleyici biçimde istem dışı veya kasti dışkı kaçırma (çoğunlukla taşma inkontinansı).',
    durationRequired: '≥3 ay boyunca ayda en az 1 kez; yaş ≥4.',
    coreCriteria: [
      'Uygunsuz yerlere yineleyici dışkı çıkarma (istem dışı veya kasti).',
      'En az 3 ay boyunca ayda ≥1 olay.',
      'Kronolojik veya gelişimsel yaş en az 4 yıl.'
    ],
    exclusions: ['Laksatif kullanımı veya Hirschsprung hastalığı/anal fissür/hipotiroidizm gibi genel tıbbi durumlara doğrudan bağlanamaz.'],
    subtypesOrSpecifiers: ['Kabızlık ve Taşma İnkontinansı ile (olguların >%80-90\'ı!)', 'Kabızlık ve Taşma İnkontinansı Olmaksızın (retansif olmayan)'],
    differentialDiagnosis: [
      {
        condition: 'Fonksiyonel Kabızlık & Taşma İnkontinansı vs Retansif Olmayan Enkoprezis',
        distinguishingFeatures: 'Sert/ağrılı dışkılama korkusu rektal fekalom ve etrafından sıvı/yumuşak dışkı sızıntısına (psödo-diyare) yol açar; retansif olmayan tipte ise davranış/duygu/travma odaklı inceleme gerekir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'ESPGHAN/NASPGHAN Kılavuzu: Öncelikle çocuk cerrahisi/pediatri ile fekalomun temizlenmesi (oral yüksek doz PEG 3350 veya gerektiğinde lavman) + ardından en az 2-6 ay idame ozmotik laksatif (polietilen glikol/laktuloz) ve yemek sonrası 5-10 dk düzenli tuvalet oturtma rutini.',
        levelOfEvidence: 'Birinci Basamak Pediatrik Kılavuz (Güçlü)'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Aileye suçlayıcı olmayan fizyolojik eğitim ("çocuk bilerek yapmıyor, rektum gerildiği için hissetmiyor") + ödül temelli davranışçı tuvalet eğitimi; travma veya ağır davranım eşlik ediyorsa psikoterapi.',
        levelOfEvidence: 'Birinci Basamak Kombine Bakım'
      }
    ],
    clinicalPearls: [
      'Yalnızca psikoterapi verip altta yatan fekalomu (kabızlık taşmasını) tedavi etmemek en sık başarısızlık nedenidir!'
    ],
    dsm5TrNotes: '≥4 yaş ve ≥3 ay boyunca ayda ≥1 kez kriterini korur.',
    icd11Notes: 'ICD-11 (6C01) Kabızlık ve taşma inkontinanslı (6C01.0) vs kabızlıksız (6C01.1) olarak ayırır.',
    references: ['NASPGHAN/ESPGHAN Functional Constipation Guideline', 'NICE CG99: Constipation in Children']
  }
];
