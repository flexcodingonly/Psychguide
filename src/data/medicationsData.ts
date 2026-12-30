import { Medication } from '../types';
import { BENZO_ANXIOLYTIC_SLEEP_MEDS } from './medications/benzoAnxiolyticSleepMeds';
import { MOOD_ADHD_DEMENTIA_MEDS } from './medications/moodAdhdDementiaMeds';
import { ADDICTION_SIDEEFFECT_SPECIAL_MEDS } from './medications/addictionSideEffectSpecialMeds';
import { ANTIPSYCHOTIC_ANTIDEPRESSANT_LAI_MEDS } from './medications/antipsychoticAntidepressantLaiMeds';
import { NEWER_AND_ATYPICAL_MEDS } from './medications/newerAndAtypicalAgents';
import { LEGACY_TCA_MAOI_TYPICAL_MEDS } from './medications/legacyTcaMaoiTypicalMeds';
import { SLEEP_ADHD_BZD_MEDS } from './medications/sleepAdhdBzdMeds';
import { ADJUNCTIVE_EMERGENCY_NEUROPSYCH_MEDS } from './medications/adjunctiveEmergencyNeuropsychMeds';

export const MEDICATIONS_DATA: Medication[] = [
  {
    id: 'sertraline',
    genericName: 'Sertralin',
    brandNamesTR: ['Lustral', 'Selectra', 'Seralin', 'Zoloft'],
    drugClass: 'SSRI',
    indications: ['Major Depresif Bozukluk', 'OKB', 'Panik Bozukluk', 'TSSB', 'Sosyal Anksiyete Bozukluğu', 'Premenstrüel Disforik Bozukluk (PMDB)'],
    startingDose: '50 mg/gün (Panik, TSSB ve Sosyal Anksiyetede 25 mg/gün ile başlanıp 1 hafta sonra 50 mg\'a çıkılır)',
    targetDose: '50 - 150 mg/gün',
    maxDose: '200 mg/gün (Dirençli OKB\'de kılavuz temelli yüksek dozlar endikasyon dışı değerlendirilebilir)',
    halfLife: '26 saat (Aktif zayıf metabolit N-desmetilsertralin: ~62-104 saat)',
    metabolismEnzymes: ['CYP2B6', 'CYP2C19', 'CYP2D6', 'CYP3A4', 'CYP2C9'],
    receptorProfile: [
      { target: 'SERT (Serotonin Taşıyıcı)', affinity: 'Çok Yüksek', clinicalEffect: 'Antidepresan ve anksiyolitik temel etki' },
      { target: 'DAT (Dopamin Taşıyıcı)', affinity: 'Orta', clinicalEffect: 'Diğer SSRI\'lara kıyasla hafif DAT afinitesi (klinik anlamı yüksek dozlarda sınırlıdır)' },
      { target: 'Sigma-1', affinity: 'Düşük', clinicalEffect: 'Nöromodülatör etkileşim (klinik rolü kesin değildir)' }
    ],
    commonSideEffects: ['Mide bulantısı / dispepsi', 'Gevşek dışkı / diyare', 'Uykusuzluk veya sedasyon', 'Cinsel işlev bozukluğu', 'Baş ağrısı', 'Terleme'],
    blackBoxWarnings: ['Çocuk, ergen ve 24 yaş altı genç erişkinlerde tedavinin ilk haftalarında ve doz değişikliklerinde intihar düşünce ve davranışlarında artış açısından yakın klinik izlem (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Başlangıçta ve yaşlılarda/riskli hastalarda serum sodyum (SIADH/hiponatremi riski); kanama riski varsa klinik izlem.'],
    pregnancyLactation: 'İnsan gebelik verileri görece geniştir; tedavisiz bırakmanın riskleriyle tartılarak bireyselleştirilir ve 3. trimester maruziyetinde yenidoğanda geçici adaptasyon/PPHN riskleri açısından izlem gerekir. LactMed verilerine göre anne sütüne geçişi en düşük SSRI\'lardan biridir; emzirmede sıklıkla tercih edilen seçenekler arasındadır.',
    clinicalPearls: [
      'Gastrointestinal yan etkileri (bulantı, yumuşak dışkı) diğer SSRI\'lara kıyasla daha belirgin olabilir; tok karnına alınması tolerabiliteyi artırabilir.',
      'SADHART çalışması başta olmak üzere kardiyovasküler komorbiditeli depresyonda görece olumlu kardiyak güvenlik verilerine sahiptir.'
    ],
    formulationsTR: 'Oral film tablet formları Türkiye\'de mevcuttur; kesin müstahzar ve tablet güçleri güncel TİTCK KÜB/KT üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'FDA ve TR/EMA erişkin MDB ve OKB endikasyonları uyumludur; pediyatrik OKB (≥6 yaş) ruhsatlıdır. Dirençli OKB\'de >200 mg/gün kullanımı resmi tavanın üzerindedir.',
    offLabelNotes: ['Dirençli OKB\'de 200 mg/gün üzeri yüksek doz titrasyonu uzman hekim gözetiminde endikasyon dışı (off-label) değerlendirilebilir.'],
    references: ['FDA DailyMed: Zoloft (Sertraline)', 'NIH LactMed: Sertraline', 'Maudsley Prescribing Guidelines 14th Ed.', 'SADHART Trial (Glassman et al., JAMA 2002)']
  },
  {
    id: 'escitalopram',
    genericName: 'Essitalopram',
    brandNamesTR: ['Cipralex', 'Secita', 'Citoles', 'Eslopram'],
    drugClass: 'SSRI',
    indications: ['Major Depresif Bozukluk', 'Yaygın Anksiyete Bozukluğu', 'Panik Bozukluk', 'Sosyal Anksiyete Bozukluğu', 'OKB'],
    startingDose: '10 mg/gün (Yaşlılarda, panikte ve hepatik yetmezlikte 5 mg/gün)',
    targetDose: '10 - 20 mg/gün',
    maxDose: '20 mg/gün (>60-65 yaş ve hepatik yetmezlikte resmi tavan 10 mg/gün)',
    halfLife: '27 - 32 saat',
    metabolismEnzymes: ['CYP2C19', 'CYP3A4', 'CYP2D6 (zayıf inhibitör)'],
    receptorProfile: [
      { target: 'SERT (Primer & Allosterik Bölge)', affinity: 'Çok Yüksek', clinicalEffect: 'Yüksek SERT selektivitesi' }
    ],
    commonSideEffects: ['Bulantı', 'Uykululuk veya uykusuzluk', 'Terleme', 'Cinsel işlev bozukluğu', 'Baş ağrısı'],
    blackBoxWarnings: ['Çocuk, ergen ve ≤24 yaş genç erişkinlerde intihar düşünce ve davranışları açısından yakın izlem (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Kardiyak risk faktörü, bradikardi, eşzamanlı QTc uzatan ilaç veya hipokalemi/hipomagnezemi varlığında bazal ve kontrol EKG (QTc), elektrolitler (Na, K, Mg).'],
    pregnancyLactation: 'İnsan gebelik verileri artmaktadır; klinik yarar/risk dengesi gözetilir, 3. trimester maruziyetinde yenidoğanda geçici adaptasyon bulguları izlenir. LactMed\'e göre anne sütüne düşük-orta düzeyde geçer; bebekte uyku/beslenme izlemi önerilir.',
    clinicalPearls: [
      'Sitalopramın aktif S-enantiyomeridir. Görece düşük CYP450 etkileşim potansiyeli nedeniyle çoklu ilaç kullanan hastalarda sık tercih edilir.',
      'EMA/MHRA ve TR KÜB uyarıları uyarınca >65 yaş hastalarda ve hepatik yetmezlikte 10 mg/gün tavan aşılmamalı, CYP2C19 inhibitörleriyle birlikte QTc uzaması izlenmelidir.'
    ],
    formulationsTR: 'Oral tablet ve oral damla formları mevcuttur; kesin müstahzar ve güçler TİTCK KÜB/KT üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'FDA 12 yaş üzeri MDB ve erişkin YAB için; EMA/TR ise MDB, panik, sosyal fobi, YAB ve OKB için onaylıdır. Yaşlıda tavan doz EMA/TR\'de 10 mg/gündür.',
    offLabelNotes: ['FDA etiketinde OKB ve panik/sosyal fobi yer almasa da EMA/TR ve uluslararası kılavuzlarda yerleşik endikasyondur.'],
    references: ['FDA DailyMed: Lexapro (Escitalopram)', 'EMA/MHRA QTc Advisory for Escitalopram', 'NIH LactMed: Escitalopram']
  },
  {
    id: 'fluoxetine',
    genericName: 'Fluoksetin',
    brandNamesTR: ['Prozac', 'Depreks', 'Fulsac', 'Zedprex'],
    drugClass: 'SSRI',
    indications: ['Major Depresif Bozukluk', 'OKB', 'Bulimiya Nervoza', 'Panik Bozukluk', 'Bipolar I Depresyon (Olanzapin ile kombine - FDA)'],
    startingDose: '20 mg/gün sabah (Panik bozuklukta ilk hafta 10 mg/gün düşünülebilir)',
    targetDose: '20 - 40 mg/gün (Bulimiya nervozada 60 mg/gün)',
    maxDose: '80 mg/gün (FDA erişkin üst sınırı; EMA/TR\'de birçok endikasyonda 60 mg/gün)',
    halfLife: 'Fluoksetin: 4-6 gün (kronik kullanımda); Aktif metabolit Norfluoksetin: 4-16 gün',
    metabolismEnzymes: ['CYP2D6 (Güçlü inhibitör)', 'CYP2C19', 'CYP2C9', 'CYP3A4'],
    receptorProfile: [
      { target: 'SERT', affinity: 'Çok Yüksek', clinicalEffect: 'Serotonerjik geri alım inhibisyonu' },
      { target: '5-HT2C Antagonizması', affinity: 'Orta', clinicalEffect: 'Diğer SSRI\'lara göre görece aktive edici profil ile ilişkilendirilebilir' }
    ],
    commonSideEffects: ['İlk haftalarda anksiyete ve ajitasyon', 'Uykusuzluk', 'Bulantı / iştah azalması', 'Tremor', 'Cinsel işlev bozukluğu'],
    blackBoxWarnings: ['Çocuk, ergen ve ≤24 yaş genç erişkinlerde intihar düşünce ve davranışları açısından yakın izlem (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Rutin taramalar; diyabetiklerde glisemik kontrol değişikliği açısından takip, yaşlılarda sodyum takibi.'],
    pregnancyLactation: 'Gebelikte insan verisi en geniş SSRI\'lardan biridir; ancak anne ve bebekte çok uzun yarılanma ömrü nedeniyle yenidoğanda uzamış adaptasyon belirtileri görülebilir. LactMed\'e göre norfluoksetinin anne sütünde birikimi diğer SSRI\'lara kıyasla daha yüksektir; yenidoğanda tercih önceliği genellikle sertraline göre daha düşüktür.',
    clinicalPearls: [
      'Çok uzun yarı ömrü nedeniyle kesilme sendromu riski en düşük SSRI\'dır; ancak ilaç kesildikten sonra 5-6 hafta boyunca kanda aktif norfluoksetin kalmaya devam eder (MAOI geçişinde en az 5-6 hafta washout şarttır).',
      'Güçlü CYP2D6 inhibitörüdür: vortioksetin (maks 10 mg), tamoksifen (aktif metabolit endoksifen oluşumunu azaltır), atomoksetin, TSA\'lar ve risperidon/aripiprazol düzeylerini belirgin etkiler.'
    ],
    formulationsTR: 'Kapsül, çözünebilir tablet veya oral likit formlarının güncel TR bulunabilirliği TİTCK KÜB/KT üzerinden kontrol edilmelidir.',
    regulatoryNotes: 'Çocuk/ergen MDB onayına sahip temel SSRI\'lardan biridir. Olanzapin+fluoksetin sabit kombinasyonu FDA onaylıdır; TR/EMA endikasyon kapsamı TİTCK KÜB\'e göre teyit edilmelidir.',
    references: ['FDA DailyMed: Prozac (Fluoxetine)', 'NHS SPS: Switching Antidepressants', 'NIH LactMed: Fluoxetine', 'CPIC Tamoxifen Guideline (2018)']
  },
  {
    id: 'venlafaxine',
    genericName: 'Venlafaksin',
    brandNamesTR: ['Efexor XR', 'Veniba', 'Venegis', 'Efectin'],
    drugClass: 'SNRI',
    indications: ['Major Depresif Bozukluk', 'Yaygın Anksiyete Bozukluğu', 'Sosyal Anksiyete Bozukluğu', 'Panik Bozukluk'],
    startingDose: '37.5 - 75 mg/gün XR',
    targetDose: '75 - 225 mg/gün XR',
    maxDose: '225 mg/gün (ayaktan MDB\'de FDA/yaygın tavan); ağır/yatan olgularda 375 mg/gün (TR/EMA KÜB sınırları dahilinde)',
    halfLife: 'Venlafaksin: ~5 saat; Aktif metabolit O-desmetilvenlafaksin: ~11 saat',
    metabolismEnzymes: ['CYP2D6 (O-desmetilvenlafaksine dönüşüm)', 'CYP3A4'],
    receptorProfile: [
      { target: 'SERT', affinity: 'Çok Yüksek', clinicalEffect: 'Düşük-orta dozlarda baskın serotonerjik geri alım inhibisyonu' },
      { target: 'NET (Noradrenalin Taşıyıcı)', affinity: 'Orta', clinicalEffect: 'Klinik pratikte genellikle ≥150 mg/gün düzeylerinde belirginleşen noradrenerjik etki' },
      { target: 'DAT', affinity: 'Çok Düşük', clinicalEffect: 'Terapötik dozlarda klinik katkısı sınırlıdır' }
    ],
    commonSideEffects: ['Bulantı', 'Doz bağımlı kan basıncı artışı (diastolik hipertansiyon)', 'Aşırı terleme', 'Taşikardi', 'Uykusuzluk', 'Cinsel disfonksiyon', 'Ağır kesilme sendromu'],
    blackBoxWarnings: ['Çocuk, ergen ve ≤24 yaş genç erişkinlerde intihar düşünce ve davranışları izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Başlangıçta ve her doz artırımında kan basıncı ve nabız; yüksek dozda EKG/QTc değerlendirmesi.'],
    pregnancyLactation: 'Gebelikte yarar/risk bireyselleştirilir; 3. trimesterde yenidoğan adaptasyon/çekilme semptomları izlenir. LactMed\'e göre anne sütüne desvenlafaksin dahil geçiş gösterir; bebekte kilo/sedasyon/çekilme izlemi gerekir.',
    clinicalPearls: [
      'Kısa yarı ömrü nedeniyle birkaç saatlik gecikmede dahi baş dönmesi, parestezi ("elektrik çarpması hissi") ve yoğun anksiyete ile seyreden kesilme belirtileri gelişebilir; mutlaka yavaş azaltılmalıdır.',
      'Aşırı dozda (overdose) kardiyotoksisite ve nöbet riski birçok SSRI\'dan daha yüksektir; intihar riski olan hastalarda reçete miktarı sınırlandırılmalıdır.'
    ],
    formulationsTR: 'Uzatılmış salımlı (XR) kapsül formları yaygındır; tablet/kapsül güçleri TİTCK KÜB\'den teyit edilmelidir.',
    regulatoryNotes: 'Nöropatik ağrı ve sıcak basması endikasyonları birçok ülkede resmi onay dışı (off-label) kullanımdır.',
    offLabelNotes: ['Diyabetik nöropati, migren profilaksisi ve vazomotor semptomlarda kullanım resmi etiket dışı (off-label) olabilir.'],
    references: ['FDA DailyMed: Effexor XR (Venlafaxine)', 'Maudsley Prescribing Guidelines 14th Ed.', 'NIH LactMed: Venlafaxine']
  },
  {
    id: 'duloxetine',
    genericName: 'Duloksetin',
    brandNamesTR: ['Cymbalta', 'Duxet', 'Dyloxia', 'Nexetin'],
    drugClass: 'SNRI',
    indications: ['Major Depresif Bozukluk', 'Yaygın Anksiyete Bozukluğu', 'Diyabetik Periferik Nöropatik Ağrı', 'Fibromiyalji (FDA)', 'Kronik Kas-İskelet Ağrısı (FDA)'],
    startingDose: '30 mg/gün (1 hafta bulantı toleransı için), ardından 60 mg/gün',
    targetDose: '60 mg/gün',
    maxDose: '120 mg/gün (MDB ve ağrı endikasyonlarının çoğunda 60 mg üzeri ek etkinlik sınırlı, yan etki daha yüksektir)',
    halfLife: '12 saat',
    metabolismEnzymes: ['CYP1A2', 'CYP2D6 (Orta düzey inhibitör)'],
    receptorProfile: [
      { target: 'SERT', affinity: 'Çok Yüksek', clinicalEffect: 'Güçlü serotonerjik inhibisyon' },
      { target: 'NET', affinity: 'Yüksek', clinicalEffect: 'Başlangıç/orta dozlardan itibaren noradrenerjik aktivite ve inen ağrı yolak modülasyonu' }
    ],
    commonSideEffects: ['Bulantı (en sık)', 'Ağız kuruluğu', 'Kabızlık', 'Uykululuk veya uykusuzluk', 'Terleme', 'Ortostatik hipotansiyon / KB artışı', 'Karaciğer enzim yüksekliği'],
    blackBoxWarnings: ['Çocuk, ergen ve ≤24 yaş genç erişkinlerde intihar düşünce ve davranışları izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Başlangıçta ve klinik gereğinde karaciğer fonksiyon testleri (ALT/AST), kan basıncı, böbrek fonksiyonu (eGFR/CrCl).'],
    pregnancyLactation: 'Gebelikte yarar/risk bireyselleştirilir; özellikle geç gebelikte doğum sonrası kanama ve yenidoğan adaptasyon sendromu açısından izlem gerekir. LactMed verileri anne sütüne çok düşük miktarda geçtiğini göstermektedir (sınırlı olgu sayısı).',
    clinicalPearls: [
      'Ağır böbrek yetmezliğinde (CrCl <30 mL/dk) ve kronik karaciğer hastalığında / aşırı alkol kullanımında hepatotoksisite ve birikim riski nedeniyle KONTRENDİKEDİR.',
      'CYP1A2 inhibitörleri (örn. fluvoksamin, siprofloksasin) ile duloksetin düzeyi belirgin yükselir; birlikte kullanım kontrendikedir. Sigara içimi CYP1A2 üzerinden düzeyini düşürebilir.'
    ],
    formulationsTR: 'Gastrorezistan enterik kaplı kapsül formları mevcuttur; kapsüller açılmamalı/ezilmemelidir.',
    regulatoryNotes: 'Fibromiyalji ve stres üriner inkontinans endikasyonları FDA vs EMA/TR ruhsatları arasında farklılık gösterir; TR KÜB teyit edilmelidir.',
    references: ['FDA DailyMed: Cymbalta (Duloxetine)', 'EMA SmPC: Duloxetine', 'NIH LactMed: Duloxetine']
  },
  {
    id: 'bupropion',
    genericName: 'Bupropion',
    brandNamesTR: ['Wellbutrin XL', 'Zyban'],
    drugClass: 'Diğer Antidepresan',
    indications: ['Major Depresif Bozukluk', 'Mevsimsel Duygudurum Bozukluğu (FDA XL)', 'Sigara Bırakma Tedavisi'],
    startingDose: '150 mg/gün sabah (XL)',
    targetDose: '150 - 300 mg/gün (XL)',
    maxDose: '300 mg/gün (TR/EMA XL tavanı); FDA\'da seçilmiş MDB olgularında 450 mg/gün XL',
    halfLife: 'Bupropion: ~21 saat; Aktif metabolitler (hidroksibupropion vb.): 20 - 37 saat',
    metabolismEnzymes: ['CYP2B6 (ana yol)', 'CYP2D6 (Güçlü inhibitör!)'],
    receptorProfile: [
      { target: 'DAT (Dopamin Taşıyıcı)', affinity: 'Orta', clinicalEffect: 'Dopaminerjik geri alım inhibisyonu (motivasyon ve enerji)' },
      { target: 'NET (Noradrenalin Taşıyıcı)', affinity: 'Orta', clinicalEffect: 'Noradrenerjik etki (uyanıklık ve dikkat)' },
      { target: 'Nikotinik Asetilkolin Reseptörleri', affinity: 'Yüksek', clinicalEffect: 'Sigara bırakmada aşermeyi azaltma (non-kompetitif antagonizma)' }
    ],
    commonSideEffects: ['Uykusuzluk (sabah alınmalıdır)', 'Ağız kuruluğu', 'Baş ağrısı', 'Ajitasyon / anksiyete', 'Tremor', 'Kilo kaybı'],
    blackBoxWarnings: [
      'Çocuk ve ≤24 yaş genç erişkinlerde intihar düşüncesi/davranışı riski; ayrıca sigara bırakma tedavisi sırasında nöropsikiyatrik belirtiler açısından izlem (FDA Kutu Uyarısı).',
      'KUTU/KONTRENDİKASYON: Nöbet bozukluğu olanlarda ve mevcut veya geçmiş anoreksiya/bulimiya nervoza tanısında (doz bağımlı nöbet riski artışı nedeniyle) KESİNLİKLE KONTRENDİKEDİR.'
    ],
    monitoringLabs: ['Kan basıncı ve nabız (özellikle başlangıç ve doz artırımında); alkol/sedatif kesilmesi gibi nöbet eşiğini düşüren durumların sorgulanması.'],
    pregnancyLactation: 'İnsan gebelik verilerinde majör malformasyon sinyali sınırlıdır; bireysel klinik karar gerekir. LactMed\'e göre süte az geçer ancak yüksek dozda bebekte nöbet bildirimine dair tekil vaka literatürü nedeniyle dikkatli izlem önerilir.',
    clinicalPearls: [
      'Cinsel işlev bozukluğu yapmaz ve kilo nötr/hafif kilo kaybı profili sunar; ancak güçlü bir CYP2D6 inhibitörü olduğu unutulmamalıdır (venlafaksin, atomoksetin, TSA, tamoksifen ile etkileşir).',
      'Serotonerjik geri alım blokajı (SERT) yapmadığı için keskin bir SSRI/SNRI kesilmesinden sonra doğrudan geçişte SSRI kesilme sendromunu maskeleyemez!'
    ],
    formulationsTR: 'Modifiye/uzatılmış salımlı tabletler kırılmadan yutulmalıdır; Türkiye\'de SR (Zyban) ve XL (Wellbutrin XL) formları mevcuttur (KÜB teyit edilmelidir).',
    regulatoryNotes: 'Erişkin MDB maksimum XL dozu TR/EMA\'da 300 mg/gün, FDA\'da 450 mg/gün olarak farklılık gösterir. DEHB endikasyonu resmi onaylı değildir.',
    offLabelNotes: ['Erişkin DEHB ve antidepresan ilişkili cinsel yan etkilerin yönetiminde kullanım endikasyon dışı (off-label) değerlendirilmektedir.'],
    references: ['FDA DailyMed: Wellbutrin XL', 'EMA/MHRA SmPC Bupropion', 'NIH LactMed: Bupropion']
  },
  {
    id: 'mirtazapine',
    genericName: 'Mirtazapin',
    brandNamesTR: ['Remeron', 'Zestat', 'Redepra', 'Mirtaron'],
    drugClass: 'Diğer Antidepresan',
    indications: ['Major Depresif Bozukluk'],
    startingDose: '15 mg/gün gece yatarken',
    targetDose: '15 - 45 mg/gün',
    maxDose: '45 mg/gün',
    halfLife: '20 - 40 saat',
    metabolismEnzymes: ['CYP1A2', 'CYP2D6', 'CYP3A4'],
    receptorProfile: [
      { target: 'Presinaptik Alfa-2 Adrenoreseptör Antagonizması', affinity: 'Çok Yüksek', clinicalEffect: 'Noradrenalin ve dolaylı 5-HT salınımında artış (NaSSA)' },
      { target: 'H1 (Histamin) Reseptörü', affinity: 'Çok Yüksek', clinicalEffect: 'Belirgin sedasyon ve iştah/kilo artışı' },
      { target: '5-HT2A & 5-HT2C Antagonizması', affinity: 'Yüksek', clinicalEffect: 'Cinsel disfonksiyon riskini düşürme, anksiyolitik etki ve iştah artışı' },
      { target: '5-HT3 Antagonizması', affinity: 'Yüksek', clinicalEffect: 'Bulantıyı azaltıcı etki' }
    ],
    commonSideEffects: ['Somnolans ve gündüz sedasyonu', 'İştah artışı ve kilo alımı', 'Ağız kuruluğu', 'Baş dönmesi', 'Dislipidemi'],
    blackBoxWarnings: ['Çocuk, ergen ve ≤24 yaş genç erişkinlerde intihar düşünce ve davranışları izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Kilo, açlık glukozu ve lipid paneli; nadir agranülositoz şüphesinde (ateş, boğaz ağrısı) tam kan sayımı.'],
    pregnancyLactation: 'Sınırlı insan gebelik verilerinde büyük teratojenik sinyal izlenmemiştir; klinik yarar/risk değerlendirmesi yapılır. LactMed\'e göre anne sütüne düşük düzeyde geçer ve kısa-orta izlemde iyi tolere edilir.',
    clinicalPearls: [
      'Düşük dozlarda (7.5-15 mg) H1 blokajı baskın olduğu için sedasyon sık görülür; doz 30-45 mg\'a çıktığında noradrenerjik aktivasyonun sedasyonu kısmen dengeleyebileceği hipotez edilmiştir, ancak klinik araştırmalarda sedasyonun yüksek dozlarda da sürebildiği hastalar vardır (bireysel yanıt değişkendir).',
      'SSRI/SNRI ile kombinasyonda (örn. venlafaksin + mirtazapin) serotonerjik yan etki ve kilo/sedasyon artışı izlenmelidir; kanıt düzeyi seçilmiş dirençli olgularla sınırlıdır.'
    ],
    formulationsTR: 'Film tablet ve ağızda dağılan (orodispersible) tablet formlarının mevcut güçleri TİTCK KÜB üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'Tek başına uyku bozukluğu (primer insomni) tedavisi resmi endikasyon dışıdır.',
    offLabelNotes: ['Primer insomni için 7.5-15 mg düşük doz kullanımı endikasyon dışıdır; sedasyon ve metabolik yan etki dengesi gözetilmelidir.'],
    references: ['FDA DailyMed: Remeron (Mirtazapine)', 'Maudsley Prescribing Guidelines 14th Ed.', 'NIH LactMed: Mirtazapine']
  },
  {
    id: 'olanzapine',
    genericName: 'Olanzapin',
    brandNamesTR: ['Zyprexa', 'Rexapin', 'Ozaprin', 'Zypadhera (Depo)'],
    drugClass: 'Atipik Antipsikotik (2. Kuşak)',
    indications: ['Şizofreni', 'Bipolar I Akut Manik veya Karma Dönem', 'Bipolar I İdame Tedavisi', 'Akut Ajitasyon (IM form)', 'Dirençli Depresyon / Bipolar Depresyon (FDA: Fluoksetin ile kombine)'],
    startingDose: '5 - 10 mg/gün oral (Mani başlangıcı genellikle 10-15 mg/gün; yaşlı/frajil olgularda 2.5-5 mg/gün)',
    targetDose: '10 - 20 mg/gün',
    maxDose: 'Oral resmi tavan: 20 mg/gün (AB EMA PO+IM toplam tavan: 20 mg/gün; ABD FDA kısa etkili IM etiket tavanı: 30 mg/gün; yerel TİTCK KÜB ayrıca doğrulanmalıdır)',
    halfLife: '21 - 54 saat (ortalama ~30 saat)',
    metabolismEnzymes: ['UGT1A4 (ana yol)', 'CYP1A2 (Sigara dumanı PAHs ile indüklenir!)', 'FMO3', 'CYP2D6 (minör)'],
    receptorProfile: [
      { target: '5-HT2A', affinity: 'Çok Yüksek', clinicalEffect: 'EPS riskinde azalma' },
      { target: 'D2', affinity: 'Yüksek', clinicalEffect: 'Güçlü antipsikotik ve antimanik etki' },
      { target: 'H1', affinity: 'Çok Yüksek', clinicalEffect: 'Belirgin sedasyon ve kilo alımı' },
      { target: 'M1-M5 (Muskarinik)', affinity: 'Yüksek', clinicalEffect: 'Antikolinerjik yan etkiler (kabızlık, ağız kuruluğu)' }
    ],
    commonSideEffects: ['Belirgin kilo alımı', 'Hiperglisemi / tip 2 diyabet ve dislipidemi', 'Sedasyon', 'Ortostatik hipotansiyon', 'Antikolinerjik etkiler', 'Yüksek dozlarda EPS / akatizi'],
    blackBoxWarnings: [
      'Demansa bağlı psikozu olan yaşlı hastalarda mortalite artışı (FDA Kutu Uyarısı).',
      'Zypadhera (uzun etkili olanzapin pamoate) enjeksiyonu sonrası en az 3 saat tıbbi gözlem gerektiren "Enjeksiyon Sonrası Deliryum/Sedasyon Sendromu (PDSS)" riski!'
    ],
    monitoringLabs: ['Başlangıç, 4., 8., 12. hafta ve sonrasında düzenli kilo/VKİ; başlangıç, 12. hafta ve yıllık bel çevresi, kan basıncı, açlık glukozu/HbA1c ve açlık lipid profili (ADA/APA).'],
    pregnancyLactation: 'Gebelikte maternal metabolik (gestasyonel diyabet/kilo) ve 3. trimester neonatal ekstrapiramidal/çekilme belirtileri izlenmelidir; majör konjenital malformasyon verileri görece nötre yakındır. LactMed\'e göre süte düşük oranda geçer ancak nadiren bebekte sedasyon/ağırlık izlemi gerekir.',
    clinicalPearls: [
      'Sigara dumanındaki polisiklik aromatik hidrokarbonlar CYP1A2\'yi indükler; sigara içenlerde olanzapin klerensi artar, sigara bırakıldığında düzeyler belirgin yükselerek sedasyon/toksisite yapabilir.',
      'IM olanzapin ile parenteral benzodiazepin eşzamanlı uygulanması ABD FDA tarafından önerilmez; AB EMA EPAR (Zyprexa) zorunluysa en az 1 saat ara ve yakın vital/SpO2 monitörizasyonu öngörür (birçok hastane acil protokolü ≥2 saat ara uygular; TİTCK KÜB ulusal metni ayrıca doğrulanmalıdır). Olanzapinin IV formu yoktur.'
    ],
    formulationsTR: 'Oral tablet, ağızda dağılan tablet (Zydis), kısa etkili IM ve uzun etkili depo (Zypadhera) formları mevcuttur; TİTCK KÜB güçleri teyit edilmelidir.',
    regulatoryNotes: 'AB EMA EPAR (Zyprexa) toplam günlük IM+oral maksimum dozu 20 mg/gün olarak sınırlar; ABD FDA etiketinde kısa etkili IM için 30 mg/gün belirtilir (TİTCK KÜB ulusal ürün bilgisi bağımsız doğrulanmalıdır). >20 mg/gün oral kullanım resmi tavan dışıdır.',
    offLabelNotes: ['Dirençli şizofrenide >20 mg/gün oral dozlar ve anoreksiya nervozada kilo kazanımı desteği endikasyon dışı (off-label) uygulamalardır.'],
    references: ['FDA DailyMed: Zyprexa / Zyprexa IntraMuscular / Zypadhera', 'EMA SmPC: Olanzapine', 'ADA/APA Consensus on Antipsychotic Monitoring', 'NIH LactMed: Olanzapine']
  },
  {
    id: 'quetiapine',
    genericName: 'Ketiapin',
    brandNamesTR: ['Seroquel', 'Cedrina', 'Gyrex', 'Ketiap'],
    drugClass: 'Atipik Antipsikotik (2. Kuşak)',
    indications: ['Şizofreni', 'Bipolar I Akut Mani', 'Bipolar Depresyon', 'Bipolar I İdame', 'Major Depresif Bozukluk Güçlendirme (XR)'],
    startingDose: 'Şizofreni/Manide 50-100 mg/gün titre edilir; Bipolar Depresyonda 50 mg/gün gece; MDB eklemede 50 mg/gün XR',
    targetDose: 'Bipolar depresyon: 300 mg/gün; MDB ekleme: 150-300 mg/gün; Şizofreni/Mani: 400 - 800 mg/gün',
    maxDose: '800 mg/gün (Şizofreni/Mani); Bipolar depresyonda genellikle 300-600 mg/gün',
    halfLife: 'Ketiapin: ~6-7 saat; Aktif metabolit Norketiapin: ~12 saat',
    metabolismEnzymes: ['CYP3A4'],
    receptorProfile: [
      { target: 'H1', affinity: 'Çok Yüksek', clinicalEffect: 'Düşük dozlarda dahi güçlü sedasyon' },
      { target: 'NET İnhibisyonu (Norketiapin ile)', affinity: 'Yüksek', clinicalEffect: 'Antidepresan etkiye katkı' },
      { target: '5-HT2A', affinity: 'Yüksek', clinicalEffect: 'Atipik profil, düşük EPS' },
      { target: 'D2', affinity: 'Düşük', clinicalEffect: 'Hızlı ayrılma kinetiği; EPS ve hiperprolaktinemi riski düşüktür' }
    ],
    commonSideEffects: ['Somnolans / sedasyon', 'Ortostatik hipotansiyon ve baş dönmesi (alfa-1 blokajı)', 'Kilo alımı ve metabolik bozulma (özellikle trigliserid)', 'Ağız kuruluğu ve kabızlık'],
    blackBoxWarnings: [
      'Demanslı yaşlı hastalarda mortalite artışı (FDA Kutu Uyarısı).',
      'Çocuk, ergen ve ≤24 yaş genç erişkinlerde MDB endikasyonunda intihar düşüncesi/davranışı izlemi.'
    ],
    monitoringLabs: ['Açlık glukozu/HbA1c, lipid paneli, kilo/VKİ, kan basıncı; FDA etiketinde tarihsel köpek çalışmalarına dayalı lens değişikliği izlemi anılsa da rutin semptomsuz göz muayenesi pratikte tartışmalıdır (semptomda oftalmolojik değerlendirme).'],
    pregnancyLactation: 'Gebelikte majör malformasyon sinyali düşük olmakla birlikte metabolik izlem ve 3. trimester yenidoğan adaptasyon takibi gerekir. LactMed\'e göre anne sütüne çok düşük miktarda geçer.',
    clinicalPearls: [
      'D2 afinitesinin düşüklüğü nedeniyle Parkinson hastalığı psikozu veya Lewy cisimcikli demansta (LBD) motor semptomları kötüleştirme riski düşük seçeneklerden biridir (ancak ortostatik hipotansiyon ve sedasyon izlenmelidir; pimavanserinin TR erişimi olmadığı durumlarda klozapinle birlikte öne çıkar).',
      'Yalnızca uyku için 25-50 mg düşük doz reçete edilmesi resmi endikasyon dışıdır ve metabolik/ortostatik risk taşır.'
    ],
    formulationsTR: 'Hızlı salımlı (IR) ve uzatılmış salımlı (XR) formlar Türkiye\'de bulunmaktadır; güçler TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'TR/EMA YAB veya primer insomni endikasyonu kısıtlıdır/yoktur; kullanım TİTCK KÜB endikasyonlarıyla doğrulanmalıdır.',
    offLabelNotes: ['Primer insomni ve yaygın anksiyete bozukluğunda düşük doz ketiapin kullanımı çoğu yetki alanında endikasyon dışıdır (NICE/kılavuzlar uyku için önermez).'],
    references: ['FDA DailyMed: Seroquel / Seroquel XR', 'Maudsley Prescribing Guidelines 14th Ed.', 'NIH LactMed: Quetiapine']
  },
  {
    id: 'risperidone',
    genericName: 'Risperidon',
    brandNamesTR: ['Risperdal', 'Rizap', 'Ricus'],
    drugClass: 'Atipik Antipsikotik (2. Kuşak)',
    indications: ['Şizofreni', 'Bipolar I Akut Manik veya Karma Dönem', 'Otizm Spektrum Bozukluğunda İrritabilite (≥5 yaş)', 'Demansa bağlı şiddetli agresyon (EMA/TR kısa süreli sınırlı onay)'],
    startingDose: '1 - 2 mg/gün (Yaşlı/frajil olgularda 0.25 - 0.5 mg/gün)',
    targetDose: '2 - 6 mg/gün',
    maxDose: 'Şizofrenide genellikle 6-8 mg/gün önerilir; resmi üst sınır birçok etikette 16 mg/gün olsa da >6-8 mg/gün dozlarda ek etkinlik sınırlı ve EPS/prolaktin riski belirgindir',
    halfLife: 'Risperidon: ~3 saat (hızlı metabolize edicide); Aktif metabolit 9-OH-risperidon (Paliperidon): ~21-24 saat',
    metabolismEnzymes: ['CYP2D6 (Paliperidona dönüşür)', 'CYP3A4'],
    receptorProfile: [
      { target: '5-HT2A', affinity: 'Çok Yüksek', clinicalEffect: 'Negatif semptomlar ve serotonerjik modülasyon' },
      { target: 'D2', affinity: 'Çok Yüksek', clinicalEffect: 'Güçlü antipsikotik etkinlik; yüksek dozda tipik benzeri EPS' },
      { target: 'Alfa-1 / Alfa-2', affinity: 'Yüksek', clinicalEffect: 'İlk dozlarda ortostatik hipotansiyon ve refleks taşikardi' }
    ],
    commonSideEffects: ['Hiperprolaktinemi (galaktore, amenore, jinekomasti, cinsel işlev bozukluğu)', 'Doz bağımlı EPS ve akatizi', 'Kilo alımı', 'Sedasyon', 'Ortostatik hipotansiyon'],
    blackBoxWarnings: ['Demansla ilişkili psikozu olan yaşlı hastalarda mortalite ve serebrovasküler olay riski artışı (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Metabolik izlem (glukoz, lipid, kilo); semptomatik hastalarda serum prolaktin; uzun süreli hiperprolaktinemide kemik sağlığı değerlendirmesi; AIMS izlemi.'],
    pregnancyLactation: 'Gebelikte bazı gözlemsel kayıtlarda düşük mutlak risk artışına dair heterojen sinyaller tartışılmıştır; klinik gereksinim ve 3. trimester neonatal EPS/çekilme açısından izlem esastır. LactMed\'e göre anne sütüne geçer ve bebekte sedasyon/beslenme izlemi önerilir.',
    clinicalPearls: [
      'Atipik antipsikotikler arasında prolaktin yükseltme potansiyeli en yüksek ilaçlardan biridir.',
      'CYP2D6 inhibitörleri (fluoksetin, paroksetin, bupropion) aktif fraksiyon düzeyini yükselterek EPS riskini artırabilir.'
    ],
    formulationsTR: 'Oral tablet, oral solüsyon, ağızda dağılan tablet ve 2 haftalık depo (Consta) formları mevcuttur; güçler TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'EMA/TR\'de Alzheimer demansında yanıt vermeyen kalıcı agresyonda en fazla 6 hafta kısa süreli onay bulunurken FDA demans psikozu/ajitasyonuna yönelik bu kullanımı kutu uyarısıyla sınırlar.',
    references: ['FDA DailyMed: Risperdal (Risperidone)', 'EMA SmPC: Risperidone', 'NIH LactMed: Risperidone']
  },
  {
    id: 'aripiprazole',
    genericName: 'Aripiprazol',
    brandNamesTR: ['Abilify', 'Aripa', 'Abizol', 'Aripro'],
    drugClass: 'Atipik Antipsikotik (3. Kuşak / Parsiyel Agonist)',
    indications: ['Şizofreni', 'Bipolar I Akut Mani ve İdame', 'Major Depresif Bozukluk Güçlendirme (FDA)', 'Tourette Bozukluğu', 'Otizmde İrritabilite', 'Akut Ajitasyon (IM - bazı ruhsatlar)'],
    startingDose: 'Şizofreni/Mani: 10 - 15 mg/gün; MDB güçlendirme: 2 - 5 mg/gün',
    targetDose: 'Şizofreni/Mani: 15 - 30 mg/gün; MDB güçlendirme: 5 - 10 mg/gün (maks 15 mg/gün)',
    maxDose: '30 mg/gün',
    halfLife: '75 saat (Aktif metabolit Dehidroaripiprazol: ~94 saat)',
    metabolismEnzymes: ['CYP2D6 (Yavaş metabolize edicide yarı doz!)', 'CYP3A4'],
    receptorProfile: [
      { target: 'D2 Parsiyel Agonisti', affinity: 'Çok Yüksek', clinicalEffect: 'Yüksek dopamin tonusunda fonksiyonel antagonizm; tüberoinfundibuler alanda prolaktini düşürücü/nötr etki' },
      { target: '5-HT1A Parsiyel Agonisti', affinity: 'Yüksek', clinicalEffect: 'Anksiyolitik/antidepresan ek etki' },
      { target: '5-HT2A Antagonisti', affinity: 'Yüksek', clinicalEffect: 'Atipik profil' }
    ],
    commonSideEffects: ['Akatizi (en sık erken yan etki)', 'Bulantı / kusma (ilk günlerde)', 'Uykusuzluk veya huzursuzluk', 'Dürtü kontrol bozuklukları (kumar, aşırı alışveriş/yeme - seyrek ama önemli)'],
    blackBoxWarnings: ['Demanslı yaşlı hastalarda mortalite artışı; antidepresan eklemede ≤24 yaş gençlerde intihar riski izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Başlangıç ve düzenli metabolik panel (kilo, glukoz, lipid; genellikle düşük riskli profil), akatizi ve dürtü kontrol bozukluğu sorgulaması.'],
    pregnancyLactation: 'Gebelik verileri görece güven verici olsa da 3. trimester neonatal adaptasyon açısından izlem gerekir. D2 parsiyel agonizması nedeniyle serum prolaktini düşürerek laktasyonu azaltabilir; LactMed bebekte izlem önerir.',
    clinicalPearls: [
      'Güçlü D2 parsiyel agonizması nedeniyle yüksek D2 blokajı yapan bir antipsikotiğin üstüne eklendiğinde veya hızlı geçişte geçici psikotik alevlenme/ajitasyon görülebilir.',
      'Metabolik açıdan düşük riskli ajanlardandır; hiperprolaktinemi tedavisinde düşük doz ekleme seçeneği olarak da kullanılır.'
    ],
    formulationsTR: 'Oral tablet, solüsyon, kısa etkili IM ve aylık depo (Maintena) formları mevcuttur; TİTCK KÜB güçleri doğrulanmalıdır.',
    regulatoryNotes: 'MDB güçlendirme (adjunctive MDD) FDA onaylıdır; EMA/TR\'de MDB endikasyonu ruhsat kapsamı açısından ayrıca kontrol edilmelidir. Dürtü kontrol bozuklukları FDA/EMA uyarılarında yer alır.',
    offLabelNotes: ['Antipsikotik kaynaklı hiperprolaktineminin düzeltilmesinde düşük doz ekleme klinik pratikte yaygın ancak endikasyon dışı (off-label) olabilir.'],
    references: ['FDA DailyMed: Abilify (Aripiprazole)', 'EMA SmPC: Abilify', 'NIH LactMed: Aripiprazole']
  },
  {
    id: 'clozapine',
    genericName: 'Klozapin',
    brandNamesTR: ['Leponex', 'Clonex'],
    drugClass: 'Atipik Antipsikotik (2. Kuşak)',
    indications: ['Tedaviye Dirençli Şizofreni (≥2 yeterli antipsikotiğe yanıtsızlık)', 'Şizofreni veya Şizoafektif Bozuklukta Tekrarlayan İntihar Davranışı Riskinin Azaltılması (FDA)'],
    startingDose: '12.5 mg günde 1-2 kez (yavaş titrasyon)',
    targetDose: '300 - 450 mg/gün (terapötik plazma düzeyi genellikle ≥350 ng/mL hedeflenir)',
    maxDose: '900 mg/gün',
    halfLife: '12 saat (aralık: 6-26 saat)',
    metabolismEnzymes: ['CYP1A2 (ana yol; sigara indükler)', 'CYP2D6', 'CYP3A4', 'CYP2C19'],
    receptorProfile: [
      { target: 'D4 > 5-HT2A > D2', affinity: 'Çok Yüksek', clinicalEffect: 'Düşük D2 affinitesi sayesinde çok düşük EPS ve hiperprolaktinemi riski' },
      { target: 'M1 / M3 / M4', affinity: 'Çok Yüksek', clinicalEffect: 'Ağır kabızlık/paralitik ileus ve M4 parsiyel agonizmasına bağlı gece hipersalivasyonu' },
      { target: 'H1', affinity: 'Çok Yüksek', clinicalEffect: 'Ağır sedasyon ve belirgin kilo alımı' },
      { target: 'Alfa-1', affinity: 'Çok Yüksek', clinicalEffect: 'Belirgin ortostatik hipotansiyon ve senkop' }
    ],
    commonSideEffects: ['Şiddetli nötropeni / agranülositoz', 'Kabızlık ve gastrointestinal hipomobilite', 'Gece hipersalivasyonu', 'Sedasyon', 'Kilo alımı ve diyabet/dislipidemi', 'Miyokardit ve kardiyomiyopati', 'Doz bağımlı nöbet riski'],
    blackBoxWarnings: [
      '1. Şiddetli nötropeni / agranülositoz (Zorunlu düzenli ANC izlemi!).',
      '2. Ortostatik hipotansiyon, bradikardi ve senkop (özellikle hızlı titrasyonda veya ara sonrası yeniden başlamada).',
      '3. Doz ilişkili nöbet riski.',
      '4. Miyokardit, perikardit ve kardiyomiyopati (ilk 4-8 haftada ateş, taşikardi, göğüs ağrısı, troponin/CRP/EKG izlemi).',
      '5. Demansla ilişkili psikozu olan yaşlı hastalarda mortalite artışı.',
      'Diğer Ciddi Klinik Uyarı (FDA Kutu Dışı Ciddi Uyarı / EMA Ölümcül Risk): Ağır gastrointestinal hipomobilite, paralitik ileus ve barsak obstrüksiyonu (proaktif barsak izlemi şarttır).'
    ],
    monitoringLabs: [
      'ANC Takibi (Bölgesel Ayrım): ABD FDA, 24 Şubat 2025\'te REMS dağıtım yaptırımını durdurmuş ve 13 Haziran 2025\'te merkezi Clozapine REMS programını kaldırmıştır; ancak ciddi nötropeni kutu uyarısı ve rutin ANC izlemi klinikte sürmektedir (ABD FDA etiketi: ilk 6 ay haftalık -> 6-12. ay 2 haftada bir -> sonra aylık). EMA PRAC/CHMP Eylül 2025 DHPC güncellemesi ise nötropeni gelişmeyen hastalarda: ilk 18 hafta haftalık -> 19-52. haftalar 4 haftada bir -> 2. yılda 12 haftada bir -> 2 yıl sonrası yıllık ANC izlemi önerir (ancak yerel TİTCK KÜB ve Birleşik Krallık MHRA kuralları otomatik değişmez, ulusal mevzuat izlenmelidir; BEN / Duffy-null fenotipinde uyarlanmış eşikler uygulanır).',
      'Ara Sonrası Yeniden Başlama (FDA DailyMed Böl. 2.6): 1 gün doz atlandıysa önceki dozun %40-50\'si ile, 2 gün atlandıysa ~%25\'i ile, >2 gün (>48 saat) ara verildiyse ortostatik hipotansiyon/bradikardi/senkop riski nedeniyle 12.5 mg günde 1-2 kez dozundan yakın gözetimle yeniden titre edilir (SmPC nüansları için ulusal KÜB kontrol edilir).',
      'İlk 4-6 haftada haftalık ateş, nabız, CRP ve troponin takibi; düzenli metabolik panel ve barsak alışkanlığı sorgulaması.'
    ],
    pregnancyLactation: 'Gebelikte yarar/risk bireyselleştirilir; gestasyonel diyabet ve yenidoğanda hematolojik/sedasyon takibi gerekir. Anne sütünde nötrofil/sedasyon riski nedeniyle emzirme genellikle KONTRENDİKE veya önerilmez kabul edilir (LactMed).',
    clinicalPearls: [
      'Tedaviye dirençli şizofrenide ve şizofreni/şizoafektif bozuklukta tekrarlayan intihar davranışının azaltılmasında en güçlü kanıta sahip referans ajandır.',
      'Ağır gastrointestinal hipomobilite (paralitik ileus) ölümcül olabilmektedir; erken dönemde proaktif barsak takibi ve gereğinde laksatif stratejisi hayati önem taşır. Sigarayı bırakma ve fluvoksamin/siprofloksasin düzeyleri tehlikeli şekilde yükseltir.'
    ],
    formulationsTR: 'Oral tablet formları mevcuttur; kesintisiz izlem için güncel TİTCK KÜB güvenlik takip kuralları uygulanmalıdır.',
    regulatoryNotes: 'ABD FDA 13 Haziran 2025\'te merkezi REMS programını kaldırmıştır; EMA PRAC/CHMP Eylül 2025 DHPC revizyonu nötropenisiz hastalarda 1. yıl sonrası 12 haftalık / 2. yıl sonrası yıllık sıklığa geçişi tanımlamıştır. Türkiye (TİTCK) ve MHRA yerel izlem kuralları bağımsız geçerliliğini korur.',
    offLabelNotes: ['Şiddetli dirençli tardif diskinezi veya Parkinson psikozunda (düşük doz) kullanımı birçok bölgede endikasyon dışıdır.'],
    references: ['FDA Clozapine REMS Removal Update (June 13, 2025)', 'FDA DailyMed: Clozaril (Section 2.6)', 'EMA PRAC/CHMP Clozapine DHPC (September 2025)', 'Maudsley Prescribing Guidelines 14th Ed.', 'NIH LactMed: Clozapine']
  },
  {
    id: 'lithium',
    genericName: 'Lityum Karbonat',
    brandNamesTR: ['Lithuril'],
    drugClass: 'Duygudurum Dengeleyici',
    indications: ['Bipolar Bozukluk Akut Mani', 'Bipolar Bozukluk İdame Tedavisi', 'Tedaviye Dirençli MDB Güçlendirme / Bipolar Depresyon (kılavuz bazlı)'],
    startingDose: '300 - 600 mg/gün (serum düzeyi, yaş ve eGFR\'ye göre)',
    targetDose: 'İdame: 0.6 - 0.8 mEq/L (bazı hastalarda 0.8 - 1.0 mEq/L); Akut Mani: 0.8 - 1.2 mEq/L (12. saat trough)',
    maxDose: 'Mutlaka 12. saat serum trough düzeyine göre titre edilir (>1.2-1.5 mEq/L toksisite riski belirgin artar). EXTRIP hemodiyaliz: >4.0 mEq/L + böbrek yetmezliği veya düzeyden bağımsız bilinç bozukluğu/nöbet/hayati disritmi kesin; >5.0 mEq/L, belirgin konfüzyon veya >36 saatte <1.0 mEq/L\'ye inmeyecekse önerilir.',
    halfLife: '18 - 24 saat (yaşlıda ve böbrek yetmezliğinde ≥36 saate uzar)',
    metabolismEnzymes: ['Karaciğerde metabolize edilmez; böbreklerden değişmeden atılır.'],
    receptorProfile: [
      { target: 'İnositol Monofosfataz (IMPaz) & GSK-3beta İnhibisyonu', affinity: 'Yüksek', clinicalEffect: 'Hücre içi ikinci haberci modülasyonu ve nörotrofik düzenleme' },
      { target: 'Glutamaterjik / GABAerjik Modülasyon', affinity: 'Yüksek', clinicalEffect: 'Duygudurum stabilizasyonu' }
    ],
    commonSideEffects: ['İnce el tremoru', 'Poliüri ve polidipsi (nefrojenik diyabetes insipidus)', 'Kilo alımı', 'Hipotiroidizm ve guatr', 'Hiperparatiroidizm / hiperkalsemi', 'Akne / psöriyazis alevlenmesi'],
    blackBoxWarnings: ['Dar terapötik indeks! Lityum toksisitesi terapötik düzeylere yakın değerlerde dahi gelişebilir; düzenli serum lityum düzeyi ve klinik toksisite takibi şarttır (FDA Kutu Uyarısı).'],
    monitoringLabs: [
      'Serum lityum düzeyi (son dozdan 12 saat sonra trough; kararlı durum en erken ~5 gün sabit dozdan sonra bakılır), hedef stabilize olunca genellikle 3-6 ayda bir.',
      'Serum kreatinin ve eGFR (başlangıçta ve 3-6 ayda bir), elektrolitler (Na).',
      'TSH ve serbest T4, serum kalsiyum (başlangıçta ve 6-12 ayda bir).',
      'Kardiyak riskte/40-50 yaş üstünde bazal EKG; gebelik olasılığında gebelik testi.'
    ],
    pregnancyLactation: 'Patorno ve ark. (NEJM 2017, PMID: 28591541) geniş kohort verisinde ilk trimester lityum maruziyetinde toplam kardiyak malformasyon oranı %2.41 (16/663) vs maruz kalmayanlarda %1.15 (düzeltilmiş RR 1.65); Ebstein anomalisini de içeren sağ ventrikül çıkım yolu (RVOT) obstrüksiyon defektleri ise %0.60 vs %0.18 (RR 2.66) bulunmuştur (tüm kardiyak malformasyonlar yalnızca Ebstein anomalisi ile eşdeğer değildir). Mutlak artış beklenenden mütevazıdır; kesmenin yüksek peripartum relaps riskiyle tartılarak fötal ekokardiyografi ile izlem gerekir. LactMed\'e göre anne sütüne belirgin geçer; çoğu kaynak kaçınılmasını, çok seçilmiş tam zamanlı izlenen olgularda ise bebekte serum lityum/TSH/kreatinin takibini tartışır.',
    clinicalPearls: [
      'Bipolar bozuklukta intihar ve tüm nedenlere bağlı mortalitenin azaltılmasında güçlü gözlemsel ve meta-analitik veriler mevcuttur; ancak kısa süreli RKÇ verileri heterojendir ve akut intihar krizinde güvenlik planlamasının yerini tutmaz.',
      'NSAİİ\'ler (ibuprofen, naproksen, diklofenak vb.), tiyazid diüretikleri, ACE inhibitörleri / ARB\'ler, dehidratasyon ve düşük sodyum alımı lityum toksisitesini tetikleyebilir.'
    ],
    formulationsTR: 'Kapsül/tablet formları (Türkiye\'de Lithuril) mevcuttur; güçler TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'Bipolar bozukluk akut mani ve idamesi ana resmi endikasyondur; unipolar depresyon güçlendirme ve intihar önleme kullanımı kılavuz destekli olmakla birlikte bazı etiketlerde resmi ruhsat dışıdır.',
    offLabelNotes: ['Tedaviye dirençli MDB güçlendirmesi ve küme baş ağrısı profilaksisi çeşitli yetki alanlarında endikasyon dışıdır.'],
    references: ['FDA DailyMed: Lithium Carbonate', 'Patorno E et al. Lithium Use in Pregnancy and the Risk of Cardiac Malformations. N Engl J Med. 2017 (https://pubmed.ncbi.nlm.nih.gov/28591541/)', 'EXTRIP Workgroup Guideline on Lithium Poisoning (Decker et al., CJASN 2015)', 'Maudsley Prescribing Guidelines 14th Ed.', 'NIH LactMed: Lithium']
  },
  {
    id: 'valproate',
    genericName: 'Sodyum Valproat / Divalproeks',
    brandNamesTR: ['Depakin', 'Convulex'],
    drugClass: 'Duygudurum Dengeleyici',
    indications: ['Bipolar Bozukluk Akut Manik veya Karma Dönem', 'Bipolar İdame (alternatif/uygun popülasyonda)', 'Epilepsi', 'Migren Profilaksisi'],
    startingDose: '500 - 750 mg/gün (akut manide yatan hastada uzman gözetiminde 20-30 mg/kg/gün yükleme değerlendirilebilir)',
    targetDose: '50 - 100 mcg/mL (bazen akut manide 85-125 mcg/mL trough)',
    maxDose: 'Genellikle ≤60 mg/kg/gün (veya ~2500-3000 mg/gün; mutlaka serum düzeyi ve tolerabiliteye göre)',
    halfLife: '9 - 16 saat',
    metabolismEnzymes: ['Hepatik glukuronidasyon (UGT)', 'Mitokondriyal beta-oksidasyon', 'CYP2C9 (zayıf/orta)', 'Lamotrijin glukuronidasyonunu güçlü inhibe eder!'],
    receptorProfile: [
      { target: 'GABA-erjik Sistem Artışı', affinity: 'Yüksek', clinicalEffect: 'GABA yıkımını azaltma / sentezini artırma' },
      { target: 'Voltaj Kapılı Na+ & T-tipi Ca2+ Kanalları', affinity: 'Yüksek', clinicalEffect: 'Nöronal eksitabilitenin baskılanması' }
    ],
    commonSideEffects: ['Kilo alımı', 'Alopesi (saç dökülmesi)', 'Tremor', 'Bulantı / dispepsi', 'Trombositopeni', 'Sedasyon', 'Polikistik over sendromu benzeri endokrin bulgular'],
    blackBoxWarnings: [
      '1. YÜKSEK TERATOJENİTE & NÖROGELİŞİMSEL RİSK: Gebelikte majör konjenital malformasyon (özellikle nöral tüp defektleri) ve çocukta kalıcı kognitif/IQ düşüşü ve otizm spektrum riski! Çocuk doğurma potansiyeli olan kadınlarda Gebelik Önleme Programı (PPP) koşulları sağlanmadıkça KONTRENDİKEDİR.',
      '2. Fatal hepatotoksisite (özellikle <2 yaş ve mitokondriyal/POLG bozukluğu olanlarda).',
      '3. Hayatı tehdit eden pankreatit.'
    ],
    monitoringLabs: ['Serum valproat trough düzeyi, KCFT (AST/ALT), Tam Kan Sayımı (trombosit), çocuk doğurma çağında gebelik testi; uyuklama/konfüzyonda serum amonyak; EMA/MHRA/TİTCK erkek üreme tedbirleri uyarınca erkek hastalarda tedavi süresince ve ilaç kesildikten sonra EN AZ 3 AY etkili kontrasepsiyon + 3 ay sperm bağışı yapmama kuralı gözetilmelidir (gözlemsel baba maruziyeti sinyaline karşı tedbir amaçlıdır; kesin nedensellik kanıtlanmış değildir).'],
    pregnancyLactation: 'YÜKSEK TERATOJEN! Gebelikte bipolar/migren için KONTRENDİKEDİR; yalnızca alternatif tedavilerin yetersiz olduğu dirençli epilepside uzman kurul kararıyla tartışılır. Güncel EMA (PRAC 2024), TİTCK ve MHRA önlemleri, gebelikten önceki 3 ayda valproata maruz kalan babaların çocuklarında nörogelişimsel bozukluk riskinde olası bir artışa işaret eden retrospektif gözlemsel sinyaller nedeniyle (kesin nedensellik kanıtlanmış olmasa da) erkek hastalarda da tedavi süresince ve kesim sonrası ≥3 ay etkili kontrasepsiyon + sperm bağışı yasağı öngörür. Birleşik Krallık MHRA ayrıca <55 yaş kadın ve erkek başlangıçlarında iki uzman imzalı onay kuralı uygular (bu <55 yaş kuralı MHRA\'ya özgüdür; EMA/TİTCK\'te zorunlu Gebelik Önleme Programı ve yıllık risk bilgilendirme formu esas alınır, ABD FDA ise temel olarak gebelik teratojenitesi/migren kontrendikasyonunu vurgular). KRİTİK UYARI: Hastalar hiçbir koşulda bir uzmana danışmadan valproatı ANİDEN KESMEMELİDİR! LactMed\'e göre süte düşük düzeyde geçse de maternal riskler nedeniyle yakın izlem gerekir.',
    clinicalPearls: [
      'Lamotrijin ile birlikte kullanıldığında lamotrijin metabolizmasını baskılayarak yarılanma ömrünü yaklaşık iki katına çıkarır; mutlaka lamotrijin valproat şemasıyla yarı/düşük dozda başlatılmalıdır.',
      'Karaciğer enzimleri normalken dahi valproat ilişkili hiperamonyemik ensefalopati (letarji, konfüzyon, ataksi) gelişebilir.',
      'Üreme güvenliği uyarılarına rağmen hastalar hekime/uzmana danışmadan ilacı ASLA aniden kesmemelidir (status epileptikus veya akut mani relaps riski).'
    ],
    formulationsTR: 'Enterik kaplı tablet, kronik salımlı (Chrono) ve oral solüsyon/IV formlarının güncel TR güçleri TİTCK KÜB üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'Bölgesel düzenlemeler farklılaşır: EMA ve TİTCK doğurganlık çağındaki kadınlarda Gebelik Önleme Programı (PPP) + yıllık risk onayı ve erkek hastalarda gözlemsel potansiyel riske karşı ≥3 ay kontrasepsiyon/sperm bağışı yasağı uygular; Birleşik Krallık MHRA ek olarak <55 yaş kadın ve erkek başlangıçlarında iki uzman imzalı değerlendirme şartı arar; ABD FDA ise başlıca gebelik/migren kontrendikasyonu ve konjenital/IQ kutu uyarılarını vurgular. Uzmana danışmadan ani kesim kesinlikle yapılmamalıdır.',
    references: ['FDA DailyMed: Depakote (Divalproex)', 'EMA / MHRA / TITCK Valproate Pregnancy Prevention & Male Precaution Updates (2023-2024)', 'NIH LactMed: Valproic Acid']
  },
  {
    id: 'lamotrigine',
    genericName: 'Lamotrijin',
    brandNamesTR: ['Lamictal', 'Lameptil', 'Hepitec'],
    drugClass: 'Duygudurum Dengeleyici',
    indications: ['Bipolar I Bozuklukta Duygudurum Ataklarının (özellikle depresif atakların) Önlenmesi / İdame', 'Epilepsi'],
    startingDose: 'Monoterapide: 25 mg/gün (1-2. hafta), sonra 50 mg/gün (3-4. hafta); Valproat ile: gün aşırı 25 mg (1-2. hafta)!; Karbamazepin ile: 50 mg/gün (1-2. hafta)',
    targetDose: 'Monoterapide 200 mg/gün (Valproat ile genellikle 100 mg/gün; güçlü UGT indükleyicilerle 300-400 mg/gün)',
    maxDose: 'Monoterapide 200 mg/gün (bipolar idamede genellikle); Valproatla 100-200 mg/gün; Karbamazepinle 400 mg/gün',
    halfLife: '25 - 33 saat (Valproatla ~60-70 saat; Karbamazepinle ~13-14 saat)',
    metabolismEnzymes: ['Hepatik glukuronidasyon (UGT1A4)'],
    receptorProfile: [
      { target: 'Voltaj Kapılı Sodyum Kanalları', affinity: 'Yüksek', clinicalEffect: 'Presinaptik glutamat salınımının baskılanması' },
      { target: 'Voltaj Bağımlı Ca2+ Kanalları', affinity: 'Orta', clinicalEffect: 'Nöronal membran stabilizasyonu' }
    ],
    commonSideEffects: ['Benign cilt döküntüsü', 'Baş ağrısı', 'Baş dönmesi / diplopi', 'Uykusuzluk', 'Aseptik menenjit (seyrek)'],
    blackBoxWarnings: ['Hayatı tehdit edici ciddi cilt döküntüleri (Stevens-Johnson Sendromu [SJS], Toksik Epidermal Nekroliz [TEN], DRESS)! Döküntü gelişiminde ilacın derhal değerlendirilmesi/kesilmesi gerekir; hızlı titrasyon ve valproatla yüksek başlangıç dozu riski katlar (FDA Kutu Uyarısı).'],
    monitoringLabs: ['İlk 8-12 haftada cilt, mukoza, ateş ve lenfadenopati muayenesi; kombine oral kontraseptif (östrojen) ve valproat/karbamazepin başlama/kesmelerinde serum düzeyi ve doz revizyonu.'],
    pregnancyLactation: 'Gebelikte diğer birçok antikonvülzana kıyasla düşük malformasyon verilerine sahiptir; ancak gebelik sırasında UGT1A4 indüksiyonu nedeniyle lamotrijin düzeyleri %40-60 düşebilir ve doğum sonrası hızla yükselerek toksisite yapabilir (doz izlemi gerekir). LactMed\'e göre süte geçer, bebekte döküntü ve apne/sedasyon açısından izlenmelidir.',
    clinicalPearls: [
      'İlaç 5 yarı ömürden uzun süre (monoterapide genellikle ≥5 gün) kesilirse SJS/TEN riskini önlemek için titrasyon EN BAŞTAN (25 mg/gün vb.) yeniden başlatılmalıdır!',
      'Bipolar bozuklukta özellikle depresif atakların/nükslerin önlenmesinde (idame) etkilidir; akut manide etkisizdir/endike değildir ve ağır akut depresyonda yavaş titrasyon nedeniyle hızlı monoterapi yanıtı vermez.'
    ],
    formulationsTR: 'Çiğnenebilir/çözünür veya standart tablet güçleri (25/50/100/200 mg vb.) TİTCK KÜB üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'Bipolar I idame tedavisinde onaylıdır; akut bipolar depresyon monoterapisi bazı kılavuzlarda tartışılmakla birlikte akut manide etkisizdir ve endike değildir.',
    offLabelNotes: ['Unipolar tedaviye dirençli depresyon güçlendirmesi ve borderline kişilik bozukluğundaki afektif labilite kullanımı endikasyon dışıdır.'],
    references: ['FDA DailyMed: Lamictal (Lamotrigine)', 'EMA SmPC: Lamotrigine', 'NIH LactMed: Lamotrigine']
  },
  {
    id: 'haloperidol',
    genericName: 'Haloperidol',
    brandNamesTR: ['Norodol', 'Haldol'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    indications: ['Şizofreni ve Akut Psikoz', 'Akut Ajitasyon / Deliryum (seçilmiş güvenlik riskinde kısa süreli)', 'Tourette Bozukluğu', 'Şiddetli Tikler / Kore'],
    startingDose: 'Oral: 1 - 5 mg/gün (yaşlıda 0.5 mg); IM ajitasyonda: 2.5 - 5 mg IM',
    targetDose: '2 - 10 mg/gün (D2 doygunluğu genellikle düşük-orta dozlarda sağlanır)',
    maxDose: '20 mg/gün (yüksek dozlarda ek etkinlik sınırlı, EPS ve QTc riski belirgin artar)',
    halfLife: 'Oral/IM: 14 - 37 saat (depo dekanoat formu: ~3 hafta)',
    metabolismEnzymes: ['CYP3A4', 'CYP2D6', 'Karbonil redüktaz / UGT'],
    receptorProfile: [
      { target: 'D2 Reseptör Blokajı', affinity: 'Son Derece Yüksek', clinicalEffect: 'Güçlü pozitif semptom kontrolü ve yüksek EPS / hiperprolaktinemi riski' },
      { target: 'H1 & M1', affinity: 'Çok Düşük', clinicalEffect: 'Düşük kilo alımı ve düşük antikolinerjik etki' }
    ],
    commonSideEffects: ['Akut distoni (tortikolis, okülojirik kriz)', 'Parkinsonizm', 'Akatizi', 'Tardif diskinezi', 'Hiperprolaktinemi', 'QTc uzaması / TdP (özellikle IV formda)'],
    blackBoxWarnings: ['Demansa bağlı psikozu olan yaşlı hastalarda mortalite artışı (FDA Kutu Uyarısı). IV uygulama resmi etiket dışı yüksek TdP riski taşır ve sürekli EKG monitörizasyonu gerektirir.'],
    monitoringLabs: ['EKG (QTc), AIMS tardif diskinezi değerlendirmesi, serum potasyum/magnezyum (IV/yüksek riskte).'],
    pregnancyLactation: 'Gebelik verileri geniştir; 3. trimesterde yenidoğanda EPS/çekilme belirtileri izlenir. LactMed\'e göre süte geçer, bebekte sedasyon/gelişimsel izlem önerilir.',
    clinicalPearls: [
      'Parkinson hastalığı veya Lewy cisimcikli demansta (LBD) ciddi akinetik kriz ve mortalite riski nedeniyle KONTRENDİKEDİR.',
      'Akut distonik reaksiyonlar için parenteral antikolinerjik (biperiden 5 mg IM/IV) erişilebilir olmalıdır.'
    ],
    formulationsTR: 'Oral tablet, damla, kısa etkili IM ampul ve uzun etkili dekanoat formlarının TR ruhsat ve güçleri TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'IV haloperidol birçok yetki alanında resmi etiket dışıdır (off-label) ve sürekli telemetri olmadan kullanılmamalıdır.',
    offLabelNotes: ['IV kullanım ve antiemetik amaçlı düşük doz kullanım resmi etiket dışıdır.'],
    references: ['FDA DailyMed: Haldol (Haloperidol)', 'FDA Haloperidol IV QT Warning', 'NIH LactMed: Haloperidol']
  },
  {
    id: 'diazepam',
    genericName: 'Diazepam',
    brandNamesTR: ['Diazem', 'Nervium', 'Valium'],
    drugClass: 'Benzodiazepin',
    indications: ['Akut Anksiyete (kısa süreli)', 'Alkol Yoksunluk Sendromu / Deliryum Tremens', 'Status Epileptikus', 'Akut Kas Spazmı'],
    startingDose: 'Anksiyetede 2 - 5 mg günde 2-3 kez; Alkol yoksunluğunda protokole/CIWA-Ar\'a göre 10-20 mg',
    targetDose: '5 - 20 mg/gün (kısa süreli)',
    maxDose: '40 mg/gün (yoğun bakım/status epileptikus ve ağır DT protokolleri hariç)',
    halfLife: 'Diazepam: 20 - 50 saat; Aktif metabolit Nordiazepam: 36 - 200 saat',
    metabolismEnzymes: ['CYP2C19', 'CYP3A4'],
    receptorProfile: [
      { target: 'GABA-A Reseptörü (BZD bağlanma bölgesi)', affinity: 'Çok Yüksek', clinicalEffect: 'Pozitif allosterik modülasyon (Cl- frekans artışı): anksiyolitik, antikonvülzan, sedatif, miyorelaksan' }
    ],
    commonSideEffects: ['Sedasyon ve psikomotor yavaşlama', 'Ataksi ve düşme riski (özellikle yaşlıda)', 'Anterograd amnezi', 'Fiziksel bağımlılık ve tolerans', 'Solunum depresyonu'],
    blackBoxWarnings: [
      '1. Opioidlerle eşzamanlı kullanımda ağır sedasyon, solunum depresyonu, koma ve ölüm riski (FDA 2017 OUD notu: ancak metadon/buprenorfin tedavisi yalnızca BZD kullanımı nedeniyle kesilmemeli veya esirgenmemelidir!).',
      '2. Kötüye kullanım, fiziksel bağımlılık ve ani kesilmede hayatı tehdit eden yoksunluk nöbetleri (ASAM 2025 uyarınca kademeli yavaş azaltma şarttır).'
    ],
    monitoringLabs: ['Sedasyon derinliği, solunum sayısı/SpO2, yaşlıda düşme riski ve karaciğer fonksiyonları (sirozda birikir; LOT grubu tercih edilir).'],
    pregnancyLactation: 'İlk trimester teratojenite tartışmaları güncel çalışmalarda eskiye kıyasla daha düşük mutlak risk bildirse de gebelikte mümkünse kaçınılır; doğuma yakın kullanımda neonatal hipotoni ("floppy infant") ve yoksunluk riski yüksektir. LactMed\'e göre uzun yarı ömürlü aktif metabolitleri anne sütünde birikerek bebekte letarjiye yol açabileceğinden emzirmede tercih edilmez (kısa etkili lorazepam daha az birikir).',
    clinicalPearls: [
      'IM emilimi düzensiz, yavaş ve ağrılı olduğundan akut ajitasyonda IM diazepam önerilmez; IM gerekiyorsa lorazepam veya midazolam tercih edilir.',
      'Uzun yarı ömürlü olması nedeniyle Ashton protokolü gibi yavaş benzodiazepin kesim stratejilerinde sık kullanılır (ancak ileri karaciğer yetmezliğinde ve yaşlıda birikim riski vardır).'
    ],
    formulationsTR: 'Oral tablet, rektal tüp ve parenteral ampullerin TR güçleri ve yeşil reçete koşulları TİTCK KÜB üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'Yeşil reçeteye tabi kontrollü ilaçtır; uzun süreli anksiyete tedavisi yerine kısa süreli köprü veya akut yoksunluk/nöbet endikasyonlarıyla sınırlandırılmalıdır.',
    references: ['FDA DailyMed: Valium (Diazepam)', 'ASAM Clinical Practice Guideline on Benzodiazepine Tapering (2025)', 'NIH LactMed: Diazepam']
  },
  {
    id: 'methylphenidate',
    genericName: 'Metilfenidat',
    brandNamesTR: ['Concerta (OROS)', 'Ritalin', 'Medikinet', 'Consup'],
    drugClass: 'DEHB İlacı',
    indications: ['Dikkat Eksikliği ve Hiperaktivite Bozukluğu (Çocuk ≥6 yaş, Ergen, Erişkin)', 'Narkolepsi'],
    startingDose: 'Erişkin OROS: 18 mg/gün sabah; Çocuk IR: 5 mg günde 1-2 kez',
    targetDose: 'Erişkin OROS: 36 - 54 mg/gün (IR: 20 - 30 mg/gün bölünmüş)',
    maxDose: 'IR/Ritalin: 60 mg/gün; Concerta OROS: çocukta 54 mg/gün, ergen/erişkinde 72 mg/gün (TR/EMA KÜB formülasyon üst sınırları doğrulanmalıdır)',
    halfLife: 'IR: 2-3.5 saat; OROS uzatılmış salım klinik etki: ~10-12 saat',
    metabolismEnzymes: ['Karboksilesteraz 1 (CES1A1) ile ritalinik aside hidroliz (CYP450 aracılığı minimaldir)'],
    receptorProfile: [
      { target: 'DAT (Dopamin Taşıyıcı)', affinity: 'Çok Yüksek', clinicalEffect: 'Prefrontal ve striatal sinaptik dopamin artışı' },
      { target: 'NET (Noradrenalin Taşıyıcı)', affinity: 'Yüksek', clinicalEffect: 'Dikkat ve yürütücü işlevlerin desteklenmesi' }
    ],
    commonSideEffects: ['İştah azalması ve kilo kaybı', 'Uykusuzluk', 'Baş ağrısı', 'Kan basıncı ve nabız artışı', 'Anksiyete / irritabilite', 'Periferik vaskülopati (Raynaud - seyrek)'],
    blackBoxWarnings: ['Yüksek kötüye kullanım ve bağımlılık potansiyeli (Kırmızı reçeteli stimülan; tedavi öncesi ve sırasında kötüye kullanım/diversion riski değerlendirilmelidir - FDA Güncellenmiş Kutu Uyarısı).'],
    monitoringLabs: ['Başlangıçta kardiyovasküler öykü (ailede ani ölüm, yapısal kalp hastalığı, hipertansiyon), kan basıncı ve nabız; çocuk/ergende boy ve kilo persentili (büyüme izlemi).'],
    pregnancyLactation: 'İnsan gebelik verilerinde hafif konjenital kalp anomalisi sinyali tartışılmış olmakla birlikte mutlak risk artışı çok küçüktür; bireysel klinik yarar-risk analizi yapılır. LactMed\'e göre anne sütüne göreceli dozu (RID) çok düşüktür (<%1); term sağlıklı bebekte genellikle uyumlu kabul edilir ancak iştah/uyku izlenir.',
    clinicalPearls: [
      'OROS tabletlerin dış kabuğu sindirilmeden dışkıyla atılabilir ("hayalet tablet"); hastaya bunun normal olduğu ve ilacın emildiği açıklanmalıdır.',
      'Kırmızı reçete ile kısıtlıdır; ağır hipertansiyon, semptomatik kardiyovasküler hastalık, feokromositoma, hipertiroidi ve son 14 gün içinde geri dönüşümsüz MAOI kullanımında kontrendikedir.'
    ],
    formulationsTR: 'IR tablet ve farklı uzatılmış salım teknolojileri (OROS, modifiye salımlı kapsüller) Türkiye\'de bulunur; ticari ad ve mg güçleri TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'Kırmızı reçeteli psikostimülandır; farklı uzatılmış salım markaları mg bazında birebir biyoeşdeğer salım profiline sahip değildir ve erişkin başlangıç ruhsatları markaya göre değişebilir.',
    references: ['FDA DailyMed: Concerta / Ritalin (Methylphenidate)', 'NICE NG87 ADHD Guideline', 'NIH LactMed: Methylphenidate']
  },
  {
    id: 'paroxetine',
    genericName: 'Paroksetin',
    brandNamesTR: ['Paxil', 'Paxera', 'Seroxat'],
    drugClass: 'SSRI',
    indications: ['Major Depresif Bozukluk', 'Panik Bozukluk', 'OKB', 'Sosyal Anksiyete Bozukluğu', 'Yaygın Anksiyete Bozukluğu', 'TSSB', 'PMDB (CR - FDA)'],
    startingDose: '20 mg/gün (Panik ve OKB\'de 10 mg/gün ile başlanması tolerabiliteyi artırır)',
    targetDose: '20 - 50 mg/gün (OKB/Panik\'te genellikle 40 mg/gün)',
    maxDose: 'MDB/YAB: 50 mg/gün (yaşlıda 40 mg/gün); OKB/Panik: 60 mg/gün',
    halfLife: '21 saat (non-lineer farmakokinetik: yüksek dozda kendi metabolizmasını inhibe ederek t½ uzar)',
    metabolismEnzymes: ['CYP2D6 (Substrat ve çok güçlü inhibitör!)'],
    receptorProfile: [
      { target: 'SERT', affinity: 'Son Derece Yüksek', clinicalEffect: 'Güçlü serotonin geri alım blokajı' },
      { target: 'M1 (Muskarinik)', affinity: 'Orta', clinicalEffect: 'SSRI\'lar içinde belirgin antikolinerjik etki (kabızlık, ağız kuruluğu, kilo, sedasyon)' }
    ],
    commonSideEffects: ['Kilo alımı', 'Sedasyon', 'Ağız kuruluğu / kabızlık', 'Belirgin cinsel disfonksiyon', 'Çok şiddetli kesilme sendromu', 'Terleme'],
    blackBoxWarnings: ['Çocuk, ergen ve ≤24 yaş genç erişkinlerde intihar düşünce ve davranışları izlemi (FDA Kutu Uyarısı). Çocuk/ergende MDB için önerilmez.'],
    monitoringLabs: ['Serum Na (yaşlıda SIADH), kilo/metabolik takip, eşzamanlı CYP2D6 substratı (örn. tamoksifen!) taraması.'],
    pregnancyLactation: 'İlk trimester maruziyetinde fetal kardiyovasküler malformasyon (VSD/ASD) riskinde küçük mutlak artış bildirildiği için (FDA/EMA uyarıları) gebelikte mümkünse diğer SSRI\'lar tercih edilir. LactMed\'e göre anne sütüne geçişi düşüktür.',
    clinicalPearls: [
      'Güçlü CYP2D6 inhibisyonu (tamoksifenle birlikte kullanımından kaçınılır!), antikolinerjik yan etkileri ve kısa yarı ömrüne bağlı şiddetli kesilme belirtileri nedeniyle yeni başlangıçta çoğu hastada birinci tercih olarak seçilmez.'
    ],
    formulationsTR: 'Standart tablet güçleri (TR KÜB/KT ile doğrulanmalıdır); Türkiye\'de kontrollü salımlı (CR) formülasyon mevcudiyeti güncel TİTCK verisinden kontrol edilmelidir.',
    regulatoryNotes: 'Tamoksifen kullanan hastalarda CYP2D6 inhibisyonu nedeniyle kaçınılması gereken SSRI\'lardandır; 18 yaş altı depresyonda intihar düşüncesi artışı nedeniyle uygun değildir.',
    references: ['FDA DailyMed: Paxil (Paroxetine)', 'CPIC Tamoxifen Guideline (2018)', 'NIH LactMed: Paroxetine']
  },
  {
    id: 'fluvoxamine',
    genericName: 'Fluvoksamin',
    brandNamesTR: ['Faverin'],
    drugClass: 'SSRI',
    indications: ['Obsesif Kompulsif Bozukluk (OKB)', 'Major Depresif Bozukluk (EMA/TR onaylı)'],
    startingDose: '50 mg/gün gece (≥100 mg dozlarda genellikle bölünmüş veya XR)',
    targetDose: '100 - 200 mg/gün',
    maxDose: '300 mg/gün (çocuk/ergende yaşa göre ≤200 mg/gün)',
    halfLife: '15 - 26 saat',
    metabolismEnzymes: ['CYP1A2 (Çok güçlü inhibitör!)', 'CYP2C19 (Güçlü inhibitör)', 'CYP2C9 / CYP3A4 (Orta inhibitör)', 'CYP2D6'],
    receptorProfile: [
      { target: 'SERT', affinity: 'Çok Yüksek', clinicalEffect: 'Güçlü serotonerjik etki' },
      { target: 'Sigma-1 Reseptörü (Agonist)', affinity: 'Yüksek', clinicalEffect: 'Sigma-1 agonizması; anksiyolitik ve kognitif modülasyon hipotezleri' }
    ],
    commonSideEffects: ['Bulantı ve gastrointestinal rahatsızlık', 'Somnolans veya uykusuzluk', 'Baş ağrısı', 'Terleme', 'Cinsel disfonksiyon'],
    blackBoxWarnings: ['Çocuk, ergen ve ≤24 yaş genç erişkinlerde intihar düşüncesi izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Birlikte kullanılan dar indeksli CYP1A2/2C19 substratlarının (klozapin, olanzapin, teofilin, tizanidin, ramelteon, duloksetin, agomelatin, kafein) klinik ve düzey takibi.'],
    pregnancyLactation: 'Sınırlı insan gebelik verilerinde yüksek malformasyon sinyali izlenmese de klinik yarar/risk tartılır. LactMed\'e göre anne sütüne geçişi düşüktür (sertralin ve paroksetinle benzer aralıkta).',
    clinicalPearls: [
      'Güçlü CYP1A2 ve CYP2C19 inhibisyonu nedeniyle psikiyatride en fazla farmakokinetik etkileşim doğuran SSRI\'dır: agomelatin, tizanidin, teofilin/ramelteon ile KONTRENDİKEDİR; klozapin düzeyini birkaç kat artırabilir (DailyMed ~1/3 doz ayarlaması ve yoğun TDM önerir).',
      'FDA etiketi ağırlıklı OKB/Sosyal Fobi (CR) üzerindeyken EMA/TR etiketinde MDB endikasyonu da bulunur.'
    ],
    formulationsTR: 'Oral film tablet formları mevcuttur; tablet güçleri ve XR form durumu TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'Klozapin + fluvoksamin yalnızca özel dirençli durumlarda yoğun TDM ve uzman gözetiminde ~1/3 klozapin dozuyla düşünülür; agomelatinle eşzamanlı kullanımı resmi kontrendikasyondur.',
    references: ['FDA DailyMed: Fluvoxamine / Clozaril', 'EMA SmPC: Faverin', 'NIH LactMed: Fluvoxamine']
  },
  {
    id: 'citalopram',
    genericName: 'Sitalopram',
    brandNamesTR: ['Cipram', 'Citara', 'Citol'],
    drugClass: 'SSRI',
    indications: ['Major Depresif Bozukluk', 'Panik Bozukluk (EMA/TR)'],
    startingDose: '20 mg/gün (yaşlılarda ve hepatik yetmezlikte 10 mg/gün)',
    targetDose: '20 - 40 mg/gün',
    maxDose: '40 mg/gün (FDA/EMA/TR kesin tavan! >60 yaş, hepatik yetmezlik ve CYP2C19 yavaş metabolize edicide maks 20 mg/gün)',
    halfLife: '35 saat',
    metabolismEnzymes: ['CYP2C19', 'CYP3A4', 'CYP2D6 (zayıf inhibitör)'],
    receptorProfile: [
      { target: 'SERT', affinity: 'Çok Yüksek', clinicalEffect: 'Serotonin geri alım inhibisyonu (R/S rasemik karışım)' },
      { target: 'H1', affinity: 'Düşük', clinicalEffect: 'R-enantiyomere bağlı hafif antihistaminik/sedatif katkı' }
    ],
    commonSideEffects: ['Bulantı', 'Ağız kuruluğu', 'Terleme', 'Somnolans', 'Cinsel disfonksiyon', 'Doz bağımlı QTc uzaması'],
    blackBoxWarnings: ['Genç hastalarda (≤24 yaş) intihar düşünce ve davranışları izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Kardiyak risk veya >20 mg (yaşlıda >10-20 mg) öncesi bazal EKG (QTc), serum K ve Mg.'],
    pregnancyLactation: 'Sınırlı risk verileri essitalopramla paraleldir; 3. trimester neonatal adaptasyon izlenir. LactMed\'e göre anne sütüne göreceli olarak essitalopramdan biraz daha fazla geçebilir.',
    clinicalPearls: [
      'Doz bağımlı QTc uzaması ve Torsades de Pointes riski nedeniyle 40 mg/gün (yaşlı/hepatik yetmezlik/CYP2C19 inhibitörü ile 20 mg/gün) kesinlikle aşılmamalıdır (FDA/EMA Güvenlik Uyarısı).',
      'Konjenital uzun QT sendromunda veya QTc uzatan sınıf IA/III antiaritmiklerle eşzamanlı kullanımı kontrendikedir.'
    ],
    formulationsTR: 'Oral film tablet formları mevcuttur; güçler TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: '40 mg/gün üzerindeki dozlar resmi FDA/EMA/TR uyarıları ile kontrendikedir/kaldırılmıştır.',
    references: ['FDA Drug Safety Communication: Celexa (Citalopram) QT Prolongation', 'EMA SmPC: Citalopram', 'NIH LactMed: Citalopram']
  },
  {
    id: 'desvenlafaxine',
    genericName: 'Desvenlafaksin',
    brandNamesTR: ['Pristiq', 'Desvenax'],
    drugClass: 'SNRI',
    indications: ['Major Depresif Bozukluk'],
    startingDose: '50 mg/gün (tek doz)',
    targetDose: '50 mg/gün',
    maxDose: '100 - 400 mg/gün (klinik çalışmalarda >50 mg/gün dozların ek antidepresan fayda göstermediği, yan etkileri artırdığı saptanmıştır; renal yetmezlikte doz azaltılır)',
    halfLife: '11 saat',
    metabolismEnzymes: ['UGT glukuronidasyonu ve böbrekten değişmeden atılım (~%45); CYP3A4 (minör)', 'CYP2D6\'dan bağımsızdır!'],
    receptorProfile: [
      { target: 'SERT', affinity: 'Çok Yüksek', clinicalEffect: 'Serotonerjik geri alım inhibisyonu' },
      { target: 'NET', affinity: 'Orta', clinicalEffect: 'Noradrenerjik geri alım inhibisyonu' }
    ],
    commonSideEffects: ['Bulantı', 'Baş dönmesi', 'Terleme', 'Uykusuzluk', 'Kan basıncı artışı', 'Kesilme semptomları'],
    blackBoxWarnings: ['Çocuk, ergen ve ≤24 yaş genç erişkinlerde intihar düşüncesi/davranışı izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Kan basıncı, böbrek fonksiyonu (CrCl <30-50 mL/dk\'da 50 mg gün aşırı veya 25 mg doz uyarlaması gerekir), serum lipidleri.'],
    pregnancyLactation: 'Venlafaksin verilerine paralel klinik değerlendirme ve 3. trimester neonatal adaptasyon izlemi gerekir. LactMed\'e göre anne sütüne geçişi venlafaksin kullanımındaki metabolit maruziyeti ile benzerdir.',
    clinicalPearls: [
      'Venlafaksinin aktif metabolitidir; CYP2D6 polimorfizminden veya CYP2D6 inhibitörlerinden etkilenmemesi avantajıdır.',
      'Diğer SNRI\'lar gibi ani kesildiğinde belirgin kesilme belirtileri yapar; 25 mg veya kademeli azaltma ile kesilmelidir.'
    ],
    formulationsTR: 'Uzatılmış salımlı (ER/XR) tablet formunun güncel TR ruhsat ve güçleri TİTCK KÜB üzerinden teyit edilmelidir (ezilmemelidir).',
    regulatoryNotes: 'FDA onaylı olmakla birlikte EMA genel merkezi prosedüründe onay almamıştır; ulusal/TR ruhsat durumu TİTCK\'ten teyit edilmelidir.',
    references: ['FDA DailyMed: Pristiq (Desvenlafaxine)', 'NIH LactMed: Desvenlafaxine']
  },
  {
    id: 'milnacipran',
    genericName: 'Milnasipran',
    brandNamesTR: ['Ixel'],
    drugClass: 'SNRI',
    indications: ['Major Depresif Bozukluk (EMA/TR)', 'Fibromiyalji (FDA)'],
    startingDose: 'MDB: 50 mg/gün veya 2x25 mg; Fibromiyalji: 12.5 mg ile başlanıp 100 mg/güne çıkılır',
    targetDose: '100 mg/gün (genellikle günde 2 bölünmüş doz: 2x50 mg)',
    maxDose: '200 mg/gün (böbrek yetmezliğinde CrCl\'e göre doz azaltılır)',
    halfLife: '6 - 8 saat',
    metabolismEnzymes: ['Karbamoyl glukuronidasyon (%20-30); çoğunlukla böbrekten değişmeden atılır (%50-60)', 'Minimal CYP450 etkileşimi'],
    receptorProfile: [
      { target: 'NET > SERT (Dengeli ~1:1 / hafif NET baskın)', affinity: 'Yüksek', clinicalEffect: 'Noradrenerjik aktivasyon ve serotonerjik etki' }
    ],
    commonSideEffects: ['Bulantı', 'Taşikardi / çarpıntı ve kan basıncı artışı', 'Dizüri / idrar tutukluğu (özellikle erkek prostat hiperplazisinde)', 'Terleme', 'Baş ağrısı'],
    blackBoxWarnings: ['Genç hastalarda (≤24 yaş) intihar düşüncesi ve davranışı izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Kan basıncı, kalp hızı, eGFR/kreatinin, üriner semptomlar.'],
    pregnancyLactation: 'Gebelik verileri sınırlıdır; zorunlu olmadıkça tercih edilmez. LactMed verileri anne sütüne sınırlı geçişe rağmen yeterli bebek güvenlik verisi olmadığını belirtir.',
    clinicalPearls: [
      'Diğer SNRI\'lara göre noradrenerjik etkisi görece daha baskındır; bu nedenle hipertansiyon, taşikardi ve üriner retansiyon yan etkileri yakından izlenmelidir.',
      'CYP450 etkileşimi çok düşüktür ancak ağırlıklı böbrekten atıldığı için CrCl <50 mL/dk\'da doz ayarı şarttır.'
    ],
    formulationsTR: 'Kapsül formlarının güncel TR bulunabilirlik ve güçleri TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'FDA yalnızca fibromiyalji için, TR/EMA ise MDB için onaylamıştır (levomilnasipran FDA\'da MDB için onaylı ayrı bir izomerdir).',
    references: ['FDA DailyMed: Savella (Milnacipran)', 'TR/EMA KÜB: Ixel (Milnacipran)', 'NIH LactMed: Milnacipran']
  },
  {
    id: 'vortioxetine',
    genericName: 'Vortioksetin',
    brandNamesTR: ['Brintellix', 'Fonkea'],
    drugClass: 'Diğer Antidepresan',
    indications: ['Major Depresif Bozukluk'],
    startingDose: '10 mg/gün (yaşlıda veya hassas hastada 5 mg/gün; güçlü CYP2D6 inhibitörleriyle maks 10 mg/gün!)',
    targetDose: '10 - 20 mg/gün',
    maxDose: '20 mg/gün (CYP2D6 yavaş metabolize edicilerde veya bupropion/fluoksetin/paroksetin ile birlikte maks 10 mg/gün)',
    halfLife: '~66 saat',
    metabolismEnzymes: ['CYP2D6 (ana yol)', 'CYP3A4 / CYP2C9 / CYP2C19'],
    receptorProfile: [
      { target: 'SERT İnhibisyonu', affinity: 'Çok Yüksek', clinicalEffect: 'Serotonin geri alım inhibisyonu' },
      { target: '5-HT1A Agonisti / 5-HT1B Parsiyel Agonisti', affinity: 'Yüksek', clinicalEffect: 'Multimodal serotonerjik düzenleme' },
      { target: '5-HT3, 5-HT7 ve 5-HT1D Antagonisti', affinity: 'Yüksek', clinicalEffect: 'Dolaylı asetilkolin/glutamat/monoamin modülasyonu (kognitif performans araştırmaları)' }
    ],
    commonSideEffects: ['Bulantı (en sık; özellikle ilk 1-2 hafta, genellikle geçici)', 'Baş dönmesi', 'Kabızlık', 'Kaşıntı', 'Yüksek dozda (20 mg) doz bağımlı cinsel disfonksiyon'],
    blackBoxWarnings: ['Çocuk, ergen ve ≤24 yaş genç erişkinlerde intihar düşünce ve davranışları izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Yaşlıda hiponatremi belirtileri; CYP2D6 inhibitör/indükleyici ilaç etkileşimi taraması (indükleyicilerle 3 kat doz ihtiyacı doğabileceğinden mümkünse kaçınılır).'],
    pregnancyLactation: 'İnsan gebelik verileri henüz görece sınırlıdır; yarar/risk bireyselleştirilir. LactMed\'e göre anne sütüne geçiş verisi çok sınırlıdır.',
    clinicalPearls: [
      'Cinsel disfonksiyon riski düşük dozlarda (5-10 mg) plaseboya yakın olabilir; ancak 20 mg dozda cinsel yan etki oranı belirgin şekilde artar.',
      'Uzun yarı ömrü (~66 saat) sayesinde kesilme belirtileri görece azdır, fakat 15-20 mg/gün kullanan hastalarda tam kesim öncesi 1 hafta 10 mg\'a inilmesi önerilir.'
    ],
    formulationsTR: 'Film kaplı tablet formları mevcuttur; tablet güçleri ve güncel ticari isimler TİTCK KÜB üzerinden doğrulanmalıdır (ABD\'de Trintellix adıyla bilinir).',
    regulatoryNotes: 'Kognitif belirtiler üzerine olumlu ikincil analiz verileri mevcutsa da primer endikasyon erişkin MDB\'dir.',
    references: ['FDA DailyMed: Trintellix (Vortioxetine)', 'EMA SmPC: Brintellix', 'Maudsley Prescribing Guidelines 14th Ed.']
  },
  {
    id: 'trazodone',
    genericName: 'Trazodon',
    brandNamesTR: ['Desyrel'],
    drugClass: 'Diğer Antidepresan',
    indications: ['Major Depresif Bozukluk (antidepresan dozları: 150-300+ mg/gün)'],
    startingDose: 'Antidepresan: 50-150 mg/gün bölünmüş veya gece (düşük doz uyku için endikasyon dışı 25-100 mg kullanılır)',
    targetDose: 'Antidepresan: 150 - 300 mg/gün',
    maxDose: 'Ayaktan hastada genellikle 300 - 400 mg/gün; yatan hastada 600 mg/gün',
    halfLife: '5 - 9 saat (bifazik eliminasyon)',
    metabolismEnzymes: ['CYP3A4 (aktif metabolit mCPP oluşumu; mCPP CYP2D6 ile yıkılır)'],
    receptorProfile: [
      { target: '5-HT2A Antagonisti > SERT İnhibisyonu', affinity: 'Yüksek', clinicalEffect: 'Düşük dozlarda 5-HT2A/H1/Alfa-1 blokajına bağlı sedasyon; yüksek dozlarda SERT inhibisyonu eklenir (SARI)' },
      { target: 'Alfa-1 Adrenerjik Blokaj', affinity: 'Yüksek', clinicalEffect: 'Ortostatik hipotansiyon ve nadiren priapizm riski' },
      { target: 'H1 Antagonisti', affinity: 'Yüksek', clinicalEffect: 'Belirgin antihistaminik sedatif etki' }
    ],
    commonSideEffects: ['Somnolans ve sabah sersemliği', 'Ortostatik hipotansiyon ve senkop', 'Ağız kuruluğu', 'Baş dönmesi', 'Priapizm (nadir ama acil cerrahi/ürolojik risk!)'],
    blackBoxWarnings: ['Genç hastalarda (≤24 yaş) intihar düşünce ve davranışları izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Kan basıncı (özellikle yaşlıda ortostaz), kalp ritim bozukluğu öyküsünde EKG; ağrılı/uzamış ereksiyonda ilacı derhal kesip acile başvuru uyarısı!'],
    pregnancyLactation: 'Sınırlı insan gebelik verisi major teratojenite göstermese de dikkatli yarar/risk değerlendirmesi yapılır. LactMed\'e göre anne sütüne çok düşük miktarda geçer.',
    clinicalPearls: [
      'Erkek hastalara priapizm riski mutlaka önceden anlatılmalıdır.',
      'Uyku bozukluğunda düşük doz (25-100 mg) çok yaygın kullanılsa da primer insomni için resmi onaylı değildir; yaşlıda ortostatik düşme riski gözetilmelidir.'
    ],
    formulationsTR: 'Oral tablet güçleri ve TR piyasası durumu TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'Resmi onay MDB içindir; primer insomni kullanımı çoğu ülkede endikasyon dışıdır (off-label).',
    offLabelNotes: ['Primer insomni ve SSRI ilişkili uykusuzluk için 25-100 mg/gün kullanımı resmi endikasyon dışıdır.'],
    references: ['FDA DailyMed: Trazodone Hydrochloride', 'NIH LactMed: Trazodone', 'Maudsley Prescribing Guidelines 14th Ed.']
  },
  {
    id: 'agomelatine',
    genericName: 'Agomelatin',
    brandNamesTR: ['Valdoxan'],
    drugClass: 'Diğer Antidepresan',
    indications: ['Major Depresif Bozukluk (EMA/TR onaylı; FDA onayı YOKTUR)'],
    startingDose: '25 mg/gün yatmadan önce',
    targetDose: '25 - 50 mg/gün',
    maxDose: '50 mg/gün (25 mg ile 2 haftada yanıt yetersizse)',
    halfLife: '1 - 2 saat',
    metabolismEnzymes: ['CYP1A2 (%90)', 'CYP2C9 / CYP2C19 (%10)'],
    receptorProfile: [
      { target: 'MT1 & MT2 Melatoninerjik Agonist', affinity: 'Çok Yüksek', clinicalEffect: 'Sirkadiyen ritim ve uyku-uyanıklık döngüsünün düzenlenmesi' },
      { target: '5-HT2C Antagonisti', affinity: 'Orta', clinicalEffect: 'Prefrontal kortekste dopamin/noradrenalin salınımını kolaylaştırma' }
    ],
    commonSideEffects: ['Karaciğer transaminaz (ALT/AST) yüksekliği (doz bağımlı)', 'Baş ağrısı', 'Baş dönmesi', 'Bulantı', 'Uyku hali veya uykusuzluk'],
    blackBoxWarnings: ['EMA/TR KÜB Güvenlik Uyarısı: Ciddi hepatotoksisite ve nadir karaciğer yetmezliği riski nedeniyle ZORUNLU karaciğer fonksiyon testi (ALT/AST) izlemi gerektirir!'],
    monitoringLabs: [
      'ZORUNLU KCFT Takvimi (EMA/TİTCK): Başlangıçta, 3., 6., 12. ve 24. haftalarda (ve doz artırımında aynı sıklıkta yeniden!) ALT/AST ölçümü. Transaminazlar normalin >3 katına çıkarsa veya sarılık gelişirse DERHAL kesilir!',
      'Karaciğer yetmezliğinde veya transaminaz >ULN bazal durumunda KONTRENDİKEDİR.'
    ],
    pregnancyLactation: 'İnsan gebelik ve emzirme verileri yetersizdir; gebelik ve emzirmede genellikle kaçınılır.',
    clinicalPearls: [
      'Güçlü CYP1A2 inhibitörleri (fluvoksamin, siprofloksasin) ile birlikte kullanımı plazma düzeyini onlarca kat artırdığı için KESİNLİKLE KONTRENDİKEDİR.',
      'Cinsel işlev bozukluğu ve kilo alımı profili düşüktür; ancak zorunlu KCFT takibine uyum sağlamayacak hastalarda başlanmamalıdır.'
    ],
    formulationsTR: '25 mg film kaplı tablet bilgisi dahil güncel güçler TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'ABD FDA tarafından onaylanmamış/pazarlanmamıştır; EMA ve Türkiye\'de MDB için ruhsatlıdır ve zorunlu KCFT izlem programı uygulanır.',
    references: ['EMA SmPC: Valdoxan (Agomelatine)', 'Maudsley Prescribing Guidelines 14th Ed.', 'NIH LiverTox: Agomelatine']
  },
  {
    id: 'moclobemide',
    genericName: 'Moklobemid',
    brandNamesTR: ['Aurorix'],
    drugClass: 'MAOI',
    indications: ['Major Depresif Bozukluk (EMA/TR)', 'Sosyal Anksiyete Bozukluğu (bazı ülke ruhsatları)'],
    startingDose: '300 mg/gün (2-3 bölünmüş dozda, yemeklerden sonra)',
    targetDose: '300 - 600 mg/gün',
    maxDose: '600 mg/gün',
    halfLife: '1 - 2 saat (karaciğer yetmezliğinde 4-6 saate uzar)',
    metabolismEnzymes: ['CYP2C19 (substrat ve orta inhibitör)', 'CYP2D6 / CYP1A2 (zayıf inhibitör)'],
    receptorProfile: [
      { target: 'Reversibl MAO-A İnhibitörü (RIMA)', affinity: 'Yüksek', clinicalEffect: 'Serotonin, noradrenalin ve dopamin yıkımının geri dönüşümlü inhibisyonu' }
    ],
    commonSideEffects: ['Uykusuzluk', 'Baş ağrısı', 'Baş dönmesi', 'Ağız kuruluğu', 'Bulantı', 'Ajitasyon'],
    blackBoxWarnings: ['Serotonerjik ilaçlarla (SSRI, SNRI, klomipramin, venlafaksin, tramadol, meperidin/petidin, dekstrometorfan, linezolid) ve selegilin ile birlikte kullanımı SEROTONİN SENDROMU riski nedeniyle KONTRENDİKEDİR!'],
    monitoringLabs: ['Yüksek dozda (>600 mg/gün) tiramin duyarlılığı artabileceğinden çok aşırı eskitilmiş peynir tüketiminden kaçınılmalı; ağır hepatik yetmezlikte doz %50 azaltılmalıdır.'],
    pregnancyLactation: 'Gebelik verileri sınırlıdır; genellikle önerilmez. LactMed\'e göre anne sütüne çok düşük düzeyde (<%1 RID) geçmekle birlikte alternatifler tercih edilir.',
    clinicalPearls: [
      'Geri dönüşümlü (RIMA) bir MAO-A inhibitörüdür; klasik geri dönüşümsüz MAOI\'lardan (tranilsipromin/fenelzin) farklı olarak kesildikten sonra diğer bir antidepresana geçerken genellikle 24-48 saat (en az ~24 saat) yıkanma süresi yeterlidir.',
      'Ancak diğer SSRI/SNRI kesilip moklobemide başlanacaksa önceki ilacın 5 yarı ömrü kadar (fluoksetin sonrası ≥5 hafta!) beklenmelidir!'
    ],
    formulationsTR: 'Oral tablet formları ve güncel TR güçleri TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'ABD FDA onayı yoktur; Türkiye ve birçok Avrupa ülkesinde ruhsatlı RIMA ajan olarak kullanılır.',
    references: ['EMA/TR KÜB: Aurorix (Moclobemide)', 'NHS SPS: Switching Antidepressants', 'NIH LactMed: Moclobemide']
  },
  {
    id: 'tianeptine',
    genericName: 'Tianeptin',
    brandNamesTR: ['Stablon'],
    drugClass: 'Diğer Antidepresan',
    indications: ['Major Depresif Bozukluk (EMA/TR ulusal ruhsatları; FDA onayı YOKTUR)'],
    startingDose: '12.5 mg günde 3 kez (37.5 mg/gün; yemeklerden önce; 70 yaş üstü ve ağır renal yetmezlikte 2x12.5 mg)',
    targetDose: '37.5 mg/gün',
    maxDose: '37.5 mg/gün (aşırı doz kötüye kullanım ve opioid bağımlılığı riski taşır!)',
    halfLife: '2.5 - 3 saat (aktif metabolit ~7 saat)',
    metabolismEnzymes: ['Beta-oksidasyon ve N-demetilasyon (CYP450 bağımlılığı minimaldir)'],
    receptorProfile: [
      { target: 'Mü-Opioid Reseptörü (MOR) Agonizması', affinity: 'Orta', clinicalEffect: 'Atipik antidepresan aktivite ile ilişkilendirilen zayıf tam MOR agonizması; yüksek dozlarda öfori, solunum depresyonu ve bağımlılık riski!' },
      { target: 'Glutamaterjik / AMPA-NMDA Modülasyonu', affinity: 'Orta', clinicalEffect: 'Stres ilişkili nöroplastisite değişikliklerinin modülasyonu' }
    ],
    commonSideEffects: ['Mide/karın ağrısı', 'Ağız kuruluğu', 'Kabızlık', 'Baş dönmesi', 'Uykululuk veya uykusuzluk', 'Kötüye kullanım/bağımlılık (yüksek dozlarda)'],
    blackBoxWarnings: ['Suistimal ve Bağımlılık Riski: Yüksek dozlarda mü-opioid agonizması nedeniyle ciddi fiziksel bağımlılık, yoksunluk ve opioid benzeri solunum depresyonu riski taşır (birçok ülkede kontrollü/reçete izlemli ilaçtır).'],
    monitoringLabs: ['Madde kullanım öyküsü olan hastalarda kaçınılması veya çok yakın izlem; geri dönüşümsüz MAOI ile birlikte kontrendikedir (14 gün washout).'],
    pregnancyLactation: 'Gebelik ve emzirme güvenliliği yeterince kanıtlanmamıştır; neonat opioid yoksunluk riski nedeniyle kaçınılmalıdır.',
    clinicalPearls: [
      'Eski literatürde "SSRE (serotonin geri alım artırıcı)" olarak sınıflansa da güncel farmakoloji temel etki mekanizmasının mü-opioid reseptör agonizması ve glutamaterjik modülasyon olduğunu göstermektedir.',
      'Aşırı dozunda veya ağır suistimalinde nalokson solunum depresyonunu tersine çevirebilir.'
    ],
    formulationsTR: 'Oral kaplı tablet formu (12.5 mg) ve yeşil/kontrollü reçete statüsü TİTCK KÜB üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'ABD FDA onaylı değildir; yüksek suistimal bildirimleri nedeniyle bazı ülkelerde sıkı kontrollü kategoridedir.',
    references: ['ANSM / EMA Pharmacovigilance Reports on Tianeptine', 'Gassaway et al., Transl Psychiatry 2014 (MOR agonism)', 'TR KÜB: Stablon']
  },
  {
    id: 'reboxetine',
    genericName: 'Reboksetin',
    brandNamesTR: ['Edronax'],
    drugClass: 'Diğer Antidepresan',
    indications: ['Major Depresif Bozukluk (EMA/TR ulusal ruhsatları; FDA onayı YOKTUR)'],
    startingDose: '4 mg günde 2 kez (8 mg/gün; yaşlıda önerilmez veya 2x2 mg)',
    targetDose: '8 mg/gün (3-4 hafta sonunda yanıt yoksa 10 mg/güne çıkılabilir)',
    maxDose: '10 - 12 mg/gün',
    halfLife: '13 saat',
    metabolismEnzymes: ['CYP3A4'],
    receptorProfile: [
      { target: 'NET (Noradrenalin Taşıyıcı)', affinity: 'Çok Yüksek', clinicalEffect: 'Selektif noradrenalin geri alım inhibisyonu (NRI)' }
    ],
    commonSideEffects: ['Uykusuzluk', 'Terleme', 'Ağız kuruluğu', 'Kabızlık', 'İdrar tutukluğu (dizüri)', 'Taşikardi ve ortostatik hipotansiyon', 'Testiküler/erektil rahatsızlık'],
    monitoringLabs: ['Kan basıncı, kalp hızı, prostat hiperplazisinde idrar çıkış takibi; CYP3A4 inhibitörleriyle (ketokonazol vb.) eşzamanlı kullanımdan kaçınılır.'],
    pregnancyLactation: 'İnsan gebelik verileri yetersizdir; emzirmede tercih edilmez (sınırlı LactMed verisi).',
    clinicalPearls: [
      'Cipriani ve ark. (Lancet) başta olmak üzere karşılaştırmalı meta-analizlerde reboksetinin MDB\'deki ortalama etkililiği diğer antidepresanlara göre daha düşük ve bırakma oranı daha yüksek bulunmuştur; dolayısıyla çoğu kılavuzda birinci basamak değildir.',
      'Serotonerjik olmadığı için SSRI-kaynaklı serotonin sendromuna yol açmaz ancak MAOI\'larla kontrendikedir.'
    ],
    formulationsTR: 'Oral tablet formları ve güçleri TİTCK KÜB üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'ABD FDA onaylı değildir; bazı Avrupa ülkelerinde geri ödeme/birinci basamak önerisi kısıtlanmıştır.',
    references: ['EMA/MHRA SmPC: Edronax (Reboxetine)', 'Cipriani et al., Lancet 2018 (Antidepressants Network Meta-Analysis)', 'Eyding et al., BMJ 2010']
  },
  {
    id: 'amitriptyline',
    genericName: 'Amitriptilin',
    brandNamesTR: ['Laroxyl'],
    drugClass: 'Trisiklik Antidepresan (TSA)',
    indications: ['Major Depresif Bozukluk', 'Nöropatik Ağrı', 'Migren Profilaksisi (düşük doz)', 'Gerilim Baş Ağrısı / Enürezis (belirli ruhsatlar)'],
    startingDose: 'Depresyonda 25-50 mg/gün gece; ağrı/migrende 10-25 mg/gün gece',
    targetDose: 'Depresyonda 75 - 150 mg/gün (ağrı/migrende 25 - 75 mg/gün)',
    maxDose: 'Ayaktan 150 mg/gün; yatan olgularda 300 mg/gün (ek EKG takibiyle)',
    halfLife: '10 - 28 saat (Aktif metabolit Nortriptilin: ~18-44 saat)',
    metabolismEnzymes: ['CYP2C19 (nortriptiline dönüşüm)', 'CYP2D6 (hidroksilasyon)', 'CYP3A4'],
    receptorProfile: [
      { target: 'SERT & NET', affinity: 'Yüksek', clinicalEffect: 'Antidepresan ve analjezik etki' },
      { target: 'H1, M1, Alfa-1', affinity: 'Çok Yüksek', clinicalEffect: 'Güçlü sedasyon, antikolinerjik yan etkiler (kabızlık, deliryum, idrar retansiyonu), ortostaz' },
      { target: 'Hızlı Kardiyak Na+ Kanalları', affinity: 'Orta', clinicalEffect: 'Aşırı dozda QRS genişlemesi, ventriküler aritmi ve nöbet riski' }
    ],
    commonSideEffects: ['Ağır sedasyon', 'Kilo alımı', 'Ağız kuruluğu, kabızlık, bulanık görme', 'Ortostatik hipotansiyon', 'Taşikardi / QTc ve QRS uzaması', 'Yaşlıda deliryum ve düşme (Beers Kriterleri!)'],
    blackBoxWarnings: ['Çocuk, ergen ve ≤24 yaş gençlerde intihar riski izlemi (FDA Kutu Uyarısı). Aşırı dozda düşük letalite eşiği!'],
    monitoringLabs: ['40 yaş üstü veya kardiyak riskli hastalarda mutlaka bazal ve doz artırımı sonrası EKG (QTc/QRS/PR); plazma düzeyi gerektiğinde amitriptilin+nortriptilin toplamı izlenir.'],
    pregnancyLactation: 'Gebelikte yarar/risk bireyselleştirilir; 3. trimester maruziyetinde neonatal çekilme/antikolinerjik bulgular izlenir. LactMed\'e göre anne sütüne düşük miktarda geçer ancak sedasyon açısından izlem gerekir.',
    clinicalPearls: [
      'Aşırı dozda (overdose) kardiyotoksisite ve nöbet nedeniyle yüksek letaliteye sahiptir; akut intihar riski olan hastalara büyük kutularla verilmemelidir.',
      'Yaşlılarda yüksek antikolinerjik yükü (ACB = 3) nedeniyle AGS Beers Kriterleri uyarınca kaçınılmalıdır.'
    ],
    formulationsTR: 'Oral film tablet/draje güçleri TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'Bölgesel endikasyonlarda depresyon, nöropatik ağrı ve migren profilaksisi onay durumu değişebilir; KÜB kontrol edilmelidir.',
    references: ['FDA DailyMed: Amitriptyline', 'AGS Beers Criteria 2023', 'Boustani et al., 2008 ACB Scale', 'NIH LactMed: Amitriptyline']
  },
  {
    id: 'clomipramine',
    genericName: 'Klomipramin',
    brandNamesTR: ['Anafranil'],
    drugClass: 'Trisiklik Antidepresan (TSA)',
    indications: ['Obsesif Kompulsif Bozukluk (OKB)', 'Major Depresif Bozukluk / Panik Bozukluk (EMA/TR)'],
    startingDose: '25 mg/gün (yavaşça artırılır)',
    targetDose: '100 - 200 mg/gün',
    maxDose: '250 mg/gün (>250 mg/günde nöbet riski belirgin yükselir!)',
    halfLife: 'Klomipramin: 20-32 saat; Aktif metabolit Desmetilklomipramin: ~69 saat',
    metabolismEnzymes: ['CYP2C19', 'CYP3A4', 'CYP1A2', 'CYP2D6'],
    receptorProfile: [
      { target: 'SERT', affinity: 'Son Derece Yüksek', clinicalEffect: 'En güçlü serotonerjik TSA (OKB etkinliği); aktif metaboliti güçlü NET inhibitörüdür' },
      { target: 'H1, M1, Alfa-1', affinity: 'Yüksek', clinicalEffect: 'Sedasyon, kilo alımı, antikolinerjik etkiler ve ortostaz' }
    ],
    commonSideEffects: ['Cinsel disfonksiyon (anorgazmi çok sıktır)', 'Ağız kuruluğu ve kabızlık', 'Sedasyon', 'Kilo alımı', 'Tremor', 'Nöbet (doz bağımlı)', 'Kardiyak ileti gecikmeleri'],
    blackBoxWarnings: ['Çocuk, ergen ve ≤24 yaş gençlerde intihar düşünce/davranışları izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Bazal ve hedef dozda EKG; yüksek dozda nöbet eşiği sorgulaması ve antikolinerjik yan etki izlemi.'],
    pregnancyLactation: 'Gebelikte ilk trimester verileri ve yenidoğan adaptasyon/çekilme (tremor, irritabilite, nadir nöbet) açısından dikkatle tartılır. LactMed\'e göre anne sütüne düşük miktarda geçer.',
    clinicalPearls: [
      'OKB\'de etkinlik açısından SSRI\'larla benzer veya seçilmiş dirençli olgularda güçlü alternatif olsa da yan etki ve aşırı doz toksisitesi nedeniyle genellikle ≥1-2 SSRI yetersizliğinden sonra tercih edilir.',
      'SSRI (özellikle fluvoksamin/fluoksetin) ile kombinasyonu CYP inhibisyonu ve ciddi serotonin sendromu riski nedeniyle çok yüksek risklidir.'
    ],
    formulationsTR: 'Kaplı tablet ve SR form mevcudiyeti ile mg güçleri TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'FDA yalnızca OKB (≥10 yaş) için onaylıdır; EMA/TR\'de depresyon, panik ve fobi endikasyonları da bulunabilir.',
    references: ['FDA DailyMed: Anafranil (Clomipramine)', 'NICE CG31 OCD Guideline', 'NIH LactMed: Clomipramine']
  },
  {
    id: 'imipramine',
    genericName: 'İmipramin',
    brandNamesTR: ['Tofranil'],
    drugClass: 'Trisiklik Antidepresan (TSA)',
    indications: ['Major Depresif Bozukluk', 'Çocukluk Çağı Enürezis Nokturna (≥6 yaş)', 'Panik Bozukluk (EMA/TR veya kılavuz destekli)'],
    startingDose: 'Erişkin depresyon: 25-75 mg/gün (bölünmüş veya gece)',
    targetDose: '75 - 150 mg/gün (ayaktan)',
    maxDose: 'Ayaktan 200 mg/gün; yatan olgularda 300 mg/gün',
    halfLife: '8 - 20 saat (Aktif metabolit Desipramin: 12-30 saat)',
    metabolismEnzymes: ['CYP2C19', 'CYP2D6', 'CYP1A2', 'CYP3A4'],
    receptorProfile: [
      { target: 'SERT & NET', affinity: 'Yüksek', clinicalEffect: 'Dengeli monoamin geri alım blokajı' },
      { target: 'M1, H1, Alfa-1 & Na+ Kanal Blokajı', affinity: 'Yüksek', clinicalEffect: 'Antikolinerjik yük, belirgin ortostaz ve aşırı doz kardiyotoksisitesi' }
    ],
    commonSideEffects: ['Ortostatik hipotansiyon (TSA\'lar içinde belirgin)', 'Ağız kuruluğu ve kabızlık', 'İdrar tutukluğu', 'Sedasyon', 'Taşikardi / EKG değişiklikleri'],
    blackBoxWarnings: ['Gençlerde (≤24 yaş) intihar düşünce/davranışı izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['EKG (özellikle çocukta enürezis öncesi ve erişkin/yaşlıda), ortostatik kan basıncı.'],
    pregnancyLactation: 'Gebelik ve emzirmede daha yüksek güvenlik profiline sahip SSRI\'lar genellikle tercih edilir (LactMed: süte geçer).',
    clinicalPearls: [
      'Aşırı dozda fatal aritmi ve nöbet riski nedeniyle akut intihar riski olanlarda kaçınılmalı; yaşlılarda yüksek antikolinerjik yük (ACB = 3) nedeniyle kullanılmamalıdır.'
    ],
    formulationsTR: 'Oral draje/tablet güçleri ve TR piyasada aktif tedarik durumu TİTCK KÜB üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'Pediyatrik enürezis tedavisinde kardiyotoksisite uyarısı nedeniyle düşük dozlar ve EKG değerlendirmesi esastır; günümüzde enüreziste desmopressin/alarm sıklıkla öne geçmiştir.',
    references: ['FDA DailyMed: Tofranil (Imipramine)', 'AGS Beers Criteria 2023', 'NIH LactMed: Imipramine']
  },
  {
    id: 'opipramol',
    genericName: 'Opipramol',
    brandNamesTR: ['İnsidon', 'Deprenil'],
    drugClass: 'Trisiklik Antidepresan (TSA)',
    indications: ['Yaygın Anksiyete Bozukluğu ve Somatoform Bozukluklar (ulusal TR/Almanya KÜB onayları; FDA onayı YOKTUR)'],
    startingDose: '50 mg/gün akşam (veya 50 mg sabah-öğle, 100 mg akşam)',
    targetDose: '150 - 200 mg/gün',
    maxDose: '300 mg/gün',
    halfLife: '6 - 11 saat',
    metabolismEnzymes: ['CYP2D6'],
    receptorProfile: [
      { target: 'Sigma-1 ve Sigma-2 Reseptörleri', affinity: 'Çok Yüksek', clinicalEffect: 'Anksiyolitik modülasyon (klasik TSA\'ların aksine güçlü SERT/NET inhibisyonu YAPMAZ!)' },
      { target: 'H1 Antagonisti', affinity: 'Yüksek', clinicalEffect: 'Belirgin antihistaminik sedasyon' },
      { target: 'D2 & 5-HT2A & M1', affinity: 'Düşük', clinicalEffect: 'Hafif antikolinerjik ve sedatif etkiler' }
    ],
    commonSideEffects: ['Sedasyon ve yorgunluk', 'Ağız kuruluğu', 'Baş dönmesi / hipotansiyon', 'Burun tıkanıklığı', 'Kilo alımı'],
    monitoringLabs: ['Aşırı sedasyon, dar açılı glokom/idrar retansiyonu öyküsü ve uzun süreli kullanımda nadiren tam kan sayımı/KCFT.'],
    pregnancyLactation: 'İnsan gebelik ve laktasyon verileri çok yetersizdir; gebelikte ve emzirmede genellikle önerilmez.',
    clinicalPearls: [
      'Kimyasal yapısı trisiklik dibenzazepinlere benzese de farmakolojik olarak SERT/NET geri alım inhibitörü DEĞİLDİR; etkisi temel olarak sigma-1 agonizması ve H1 antagonizması üzerindendir.',
      'Kanıt düzeyi (uluslararası MDB/YAB kılavuzları: NICE, CANMAT, WFSBP) güncel SSRI/SNRI ve BDT seçeneklerine göre sınırlıdır.'
    ],
    formulationsTR: '50 mg kaplı tablet vb. güçler ve marka isimleri güncel TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'ABD FDA, Birleşik Krallık ve çoğu uluslararası kılavuzda yer almaz; Almanya ve Türkiye başta olmak üzere sınırlı ülkelerde anksiyete/somatoform belirtilerde ruhsatlıdır. MAOI\'larla kontrendikedir.',
    references: ['TR KÜB / Fachinformation: Insidon (Opipramol)', 'Möller et al., Pharmacopsychiatry 2001']
  },
  {
    id: 'paliperidone',
    genericName: 'Paliperidon',
    brandNamesTR: ['Invega', 'Xeplion', 'Trevicta'],
    drugClass: 'Atipik Antipsikotik (2. Kuşak)',
    indications: ['Şizofreni', 'Şizoafektif Bozukluk (FDA; bazı EMA/TR formları)'],
    startingDose: 'Oral OROS: 6 mg/gün sabah; Depo (Xeplion 1 aylık): Gün 1: 150 mg eq, Gün 8: 100 mg eq deltoid',
    targetDose: 'Oral: 6 - 12 mg/gün; 1 aylık depo idame: 50 - 150 mg eq',
    maxDose: 'Oral: 12 mg/gün (hafif renal yetmezlikte CrCl 50-80 maks 6 mg; CrCl 10-50 maks 3 mg; CrCl <10 önerilmez!)',
    halfLife: 'Oral: ~23 saat; 1 aylık palmitat depo: 25 - 49 gün; 3 aylık (Trevicta): 84 - 139 gün',
    metabolismEnzymes: ['Minimal hepatik metabolizma (%59 böbrekten değişmeden atılır); CYP2D6/3A4 minör'],
    receptorProfile: [
      { target: '5-HT2A & D2', affinity: 'Çok Yüksek', clinicalEffect: 'Risperidonun aktif ana metabolitidir (9-OH-risperidon); güçlü pozitif semptom kontrolü ve belirgin prolaktin artışı' },
      { target: 'Alfa-1 / Alfa-2', affinity: 'Yüksek', clinicalEffect: 'Ortostatik hipotansiyon ve taşikardi' }
    ],
    commonSideEffects: ['Hiperprolaktinemi (çok sık)', 'Ekstrapiramidal semptomlar ve akatizi', 'Kilo alımı', 'Taşikardi / QTc hafif uzama', 'Enjeksiyon yeri ağrısı (depo)'],
    blackBoxWarnings: ['Demansa bağlı psikozu olan yaşlı hastalarda mortalite artışı (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Başlangıç ve periyodik eGFR / CrCl (renal doz ayarı zorunlu!), metabolik panel, semptomatikte prolaktin, EKG/QTc.'],
    pregnancyLactation: 'Gebelik verileri sınırlıdır; 3. trimester neonatal EPS/çekilme izlenir. LactMed\'e göre anne sütüne geçer (risperidonla paralel maruziyet); bebekte sedasyon ve kilo alımı izlenmelidir.',
    clinicalPearls: [
      'Karaciğer yetmezliğinde minimal metabolizma avantajı sunar; buna karşın böbrek yetmezliğinde (CrCl <80 mL/dk) mutlaka doz azaltılmalı veya CrCl <50\'de depo/3 aylık formlardan kaçınılmalıdır.',
      'Trevicta (3 aylık) yalnızca en az 4 ay boyunca stabil 1 aylık Xeplion tedavisi almış hastalarda geçilebilir!'
    ],
    formulationsTR: 'Oral OROS uzatılmış salımlı tabletler, 1 aylık ve 3 aylık depo süspansiyonların TR güçleri TİTCK KÜB\'den teyit edilmelidir.',
    regulatoryNotes: 'Bipolar bozukluk için onaylı değildir (şizoafektif bozukluk onayları oral ve bazı depo formlarda değişir); OROS tabletler çiğnenmeden yutulmalıdır.',
    references: ['FDA DailyMed: Invega / Invega Sustenna / Invega Trinza', 'EMA SmPC: Xeplion / Trevicta', 'NIH LactMed: Paliperidone']
  },
  {
    id: 'amisulpride',
    genericName: 'Amisülprid',
    brandNamesTR: ['Solian'],
    drugClass: 'Atipik Antipsikotik (2. Kuşak)',
    indications: ['Akut ve Kronik Şizofreni (pozitif ve negatif semptomlar - EMA/TR; FDA onayı şizofrenide YOKTUR)'],
    startingDose: 'Negatif semptomlar baskınsa: 50-300 mg/gün; Pozitif/akut psikozda: 400-800 mg/gün (2 bölünmüş doz >400 mg)',
    targetDose: '400 - 800 mg/gün (pozitif psikoz); 50 - 300 mg/gün (negatif baskın)',
    maxDose: '1200 mg/gün (böbrek yetmezliğinde CrCl 30-60 yarı doz, CrCl 10-30 1/3 doz)',
    halfLife: '12 saat',
    metabolismEnzymes: ['Karaciğerde minimal metabolize olur; büyük oranda böbreklerden değişmeden atılır.'],
    receptorProfile: [
      { target: 'D2 / D3 Selektif Antagonizması', affinity: 'Çok Yüksek', clinicalEffect: 'Düşük dozlarda presinaptik otoreseptör blokajıyla dopamin artışı (negatif semptomlar); yüksek dozlarda postsinaptik D2 blokajı' },
      { target: '5-HT7 Antagonizması', affinity: 'Orta', clinicalEffect: 'Antidepresan/emosyonel regülasyon katkısı öne sürülmektedir' },
      { target: 'H1 & M1', affinity: 'Çok Düşük', clinicalEffect: 'Düşük sedasyon ve görece düşük metabolik etki' }
    ],
    commonSideEffects: ['Şiddetli hiperprolaktinemi (amenore, galaktore, jinekomasti, impotans)', 'Doz bağımlı EPS ve akatizi', 'Uykusuzluk veya anksiyete', 'QTc uzaması (özellikle yüksek doz ve aşırı dozda!)'],
    blackBoxWarnings: ['QTc uzaması ve Torsades de Pointes riski (konjenital uzun QT, hipokalemi, QTc uzatan sınıf IA/III antiaritmiklerle kontrendike).'],
    monitoringLabs: ['EKG (QTc), serum K/Mg, eGFR/kreatinin (renal doz ayarı şart), semptomatikte serum prolaktin.'],
    pregnancyLactation: 'Gebelik verileri sınırlıdır; 3. trimester neonatal EPS/çekilme izlenir. LactMed\'e göre süte yüksek oranda (yüksek süt/plazma oranı) geçtiği bildirildiğinden emzirmede genellikle alternatifler tercih edilir.',
    clinicalPearls: [
      'Aşırı dozda belirgin QTc uzaması ve Torsades de Pointes riski taşır; kardiyak öyküde dikkatli EKG takibi gerekir.',
      'Klozapin dirençli şizofrenide bazı uzman kılavuzlarda güçlendirme seçeneği olarak tartışılsa da hiperprolaktinemi ve QTc riski yakından izlenmelidir.'
    ],
    formulationsTR: 'Oral tablet güçleri ve güncel ticari formlar TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'ABD FDA yalnızca ameliyat sonrası bulantı-kusma (IV düşük doz Barhemsys) için onaylamıştır; psikiyatrik şizofreni onayı EMA ve Türkiye ruhsatına dayanır.',
    references: ['EMA/MHRA SmPC: Solian (Amisulpride)', 'Maudsley Prescribing Guidelines 14th Ed.', 'NIH LactMed: Amisulpride']
  },
  {
    id: 'sulpiride',
    genericName: 'Sülpirid',
    brandNamesTR: ['Dogmatil', 'Sülpir', 'Merese'],
    drugClass: 'Atipik Antipsikotik (2. Kuşak)',
    indications: ['Akut ve Kronik Şizofreni (EMA/TR ulusal ruhsatları; FDA onayı YOKTUR)'],
    startingDose: '200 - 400 mg/gün (2 bölünmüş dozda)',
    targetDose: '400 - 800 mg/gün (negatif belirtiler için genellikle 200-800 mg/gün)',
    maxDose: 'Pozitif semptomlarda genellikle 1200 mg/gün\'e (bazı ulusal ruhsatlarda 1600-2400 mg/gün) kadar; renal yetmezlikte ciddi doz azaltımı gerekir',
    halfLife: '6 - 8 saat',
    metabolismEnzymes: ['Karaciğerde minimal metabolize olur; temel olarak böbreklerden değişmeden atılır.'],
    receptorProfile: [
      { target: 'D2 / D3 Selektif Antagonizması', affinity: 'Yüksek', clinicalEffect: 'Benzamid türevi; düşük dozlarda aktive edici/antidepresan benzeri etki, yüksek dozlarda antipsikotik etki' },
      { target: 'M1 & H1', affinity: 'Çok Düşük', clinicalEffect: 'Düşük antikolinerjik etki ve düşük sedasyon' }
    ],
    commonSideEffects: ['Belirgin hiperprolaktinemi (galaktore, amenore, jinekomasti)', 'EPS ve akatizi', 'Uykusuzluk veya ajitasyon', 'Kilo alımı', 'QTc uzaması'],
    monitoringLabs: ['Böbrek fonksiyonu (eGFR/kreatinin), EKG, semptomatik hastalarda prolaktin; feokromositoma şüphesinde kontrendikedir.'],
    pregnancyLactation: 'Gebelik verisi sınırlıdır. LactMed\'e göre anne sütüne görece yüksek oranda geçer ve süt üretimini artırır; bebekte izlem/alternatif seçimi gerekir.',
    clinicalPearls: [
      'Prolaktin yükseltici etkisi oldukça güçlüdür; hormon bağımlı tümörler (prolaktinoma, meme kanseri) ve feokromositomada kontrendikedir.',
      'Türkiye\'de düşük doz (50 mg) anksiyete/vertigo/dispepsi amaçlı yaygın reçetelense de uzun süreli antipsikotik maruziyetin tardif diskinezi ve hiperprolaktinemi riskleri unutulmamalıdır.'
    ],
    formulationsTR: 'Kapsül ve tablet güçleri güncel TİTCK KÜB üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'ABD FDA onaylı değildir; Türkiye ve Avrupa\'da ulusal ruhsatlı benzamid antipsikotiktir (güncel literatürde genellikle 1./atipik sınırında benzamid olarak sınıflandırılır).',
    references: ['MHRA/UK SmPC: Sulpiride', 'TR KÜB: Dogmatil', 'NIH LactMed: Sulpiride']
  },
  {
    id: 'ziprasidone',
    genericName: 'Ziprasidon',
    brandNamesTR: ['Zeldox'],
    drugClass: 'Atipik Antipsikotik (2. Kuşak)',
    indications: ['Şizofreni', 'Bipolar I Akut Manik veya Karma Dönem (ve lityum/valproata ek idame - FDA)', 'Akut Ajitasyon (IM form)'],
    startingDose: 'Oral: 20 - 40 mg günde 2 kez YEMEKLE BİRLİKTE; IM: 10 - 20 mg',
    targetDose: 'Oral: 40 - 80 mg günde 2 kez (80-160 mg/gün)',
    maxDose: 'Oral: 160 mg/gün (2x80 mg); IM: 40 mg/gün',
    halfLife: '7 saat (oral); 2 - 5 saat (IM)',
    metabolismEnzymes: ['Aldehit oksidaz (~2/3)', 'CYP3A4 (~1/3)'],
    receptorProfile: [
      { target: '5-HT2A & D2 Antagonisti', affinity: 'Çok Yüksek', clinicalEffect: 'Antipsikotik/antimanik etki' },
      { target: '5-HT1A Agonisti + 5-HT2C/5-HT1D Antagonisti + SERT/NET zayıf blokaj', affinity: 'Yüksek', clinicalEffect: 'Anksiyolitik/antidepresan profil öne sürülmüşse de klinik anlamı sınırlıdır' },
      { target: 'H1 & M1', affinity: 'Düşük', clinicalEffect: 'Kilo açısından en nötr/düşük riskli atipiklerden biridir' }
    ],
    commonSideEffects: ['Somnolans', 'Akatizi / EPS', 'Baş dönmesi / ortostaz', 'QTc uzaması (diğer birçok SGA\'dan daha fazla)', 'DRESS (nadir ciddi cilt reaksiyonu - FDA uyarısı)'],
    blackBoxWarnings: [
      'Demansa bağlı psikozu olan yaşlı hastalarda mortalite artışı (FDA Kutu Uyarısı).',
      'QTc uzaması uyarısı: Bilinen QT uzaması, yakın dönem akut MI, dekompanse kalp yetmezliği veya QTc uzatan diğer ilaçlarla KONTRENDİKEDİR!'
    ],
    monitoringLabs: ['Bazal EKG (QTc >500 ms\'de kesilir/başlanmaz), serum K ve Mg (hipokalemi/hipomagnezemi düzeltilmelidir), cilt muayenesi (DRESS).'],
    pregnancyLactation: 'Gebelik verileri sınırlıdır; 3. trimester neonatal adaptasyon izlenir. LactMed verileri çok sınırlıdır.',
    clinicalPearls: [
      'MUTLAKA ≥500 kcal\'lik bir öğünle birlikte alınmalıdır! Aç karnına alındığında biyoyararlanımı yaklaşık yarıya (~%50) düşerek suboptimal plazma maruziyetine yol açabilir (yemek içeriğindeki yağ oranından ziyade ≥500 kcal kalori eşiği belirleyicidir).',
      'Metabolik (kilo, diyabet, lipid) açıdan çok avantajlıdır, ancak QTc uzatma ve DRESS uyarıları ile günde 2 kez tok alma zorunluluğu uyumu sınırlayabilir.'
    ],
    formulationsTR: 'Kapsül ve IM flakon mevcudiyeti güncel TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'FDA DRESS (Eozinofili ve Sistemik Semptomlu İlaç Reaksiyonu) uyarısı eklemiştir; QTc kontrendikasyonlarına sıkı uyulmalıdır.',
    references: ['FDA DailyMed: Geodon (Ziprasidone)', 'EMA SmPC: Zeldox', 'NIH LactMed: Ziprasidone']
  },
  {
    id: 'sertindole',
    genericName: 'Sertindol',
    brandNamesTR: ['Serdolect'],
    drugClass: 'Atipik Antipsikotik (2. Kuşak)',
    indications: ['Şizofreni (yalnızca başka bir antipsikotiği tolere edemeyen hastalarda 2. basamak - EMA/TR; FDA onayı YOKTUR)'],
    startingDose: '4 mg/gün (her 4-5 günde bir 4 mg artırılarak çok yavaş titre edilir; hızlı titrasyonda ağır ortostaz gelişir!)',
    targetDose: '12 - 20 mg/gün',
    maxDose: '20 mg/gün (nadiren 24 mg/gün)',
    halfLife: '~3 gün (72 saat)',
    metabolismEnzymes: ['CYP2D6', 'CYP3A4'],
    receptorProfile: [
      { target: '5-HT2A, 5-HT2C, D2, Alfa-1 Antagonizması', affinity: 'Çok Yüksek', clinicalEffect: 'Düşük EPS ve düşük prolaktin artışına karşın belirgin alfa-1 ortostazı ve hERG K+ kanal blokajı (QTc uzaması)' }
    ],
    commonSideEffects: ['Belirgin QTc uzaması', 'Ortostatik hipotansiyon ve refleks taşikardi', 'Burun tıkanıklığı', 'Ejakülat hacminde azalma (kuru ejakülasyon)', 'Kilo alımı'],
    blackBoxWarnings: ['EMA/TR Kısıtlı Kullanım & EKG Zorunluluğu: Ölümcül ventriküler aritmi / QTc uzaması riski nedeniyle başlangıçta, kararlı duruma ulaşırken (3. hafta), 3 ayda bir ve her doz artırımında ZORUNLU EKG izlemi!'],
    monitoringLabs: [
      'Zorunlu EKG takvimi (erkekte QTc >450 ms, kadında >470 ms başlangıçta KONTRENDİKE; tedavide ≥500 ms olursa DERHAL kesilir!).',
      'Serum K ve Mg düzeltilmesi; güçlü CYP2D6/CYP3A4 inhibitörleri ve QTc uzatan ilaçlarla eşzamanlı kullanım KONTRENDİKEDİR!'
    ],
    pregnancyLactation: 'Gebelik ve emzirme güvenlilik verileri yetersizdir; kaçınılır.',
    clinicalPearls: [
      'Kardiyovasküler aritmi riski nedeniyle birinci basamak şizofreni ilacı DEĞİLDİR; yalnızca diğer antipsikotikleri tolere edemeyen seçilmiş hastalarda sıkı EKG gözetimiyle kullanılır.'
    ],
    formulationsTR: 'Oral tablet güçleri ve TİTCK risk yönetim programı gereklilikleri güncel KÜB\'den teyit edilmelidir.',
    regulatoryNotes: 'ABD FDA onaylı değildir; AB\'de geçmişte güvenlik incelemesi sonrası sıkı EKG monitörizasyonu ve 2. basamak kısıtlaması ile kullanılmaktadır.',
    references: ['EMA SmPC: Serdolect (Sertindole)', 'TR KÜB Risk Yönetimi: Sertindol']
  },
  {
    id: 'lurasidone',
    genericName: 'Lurasidon',
    brandNamesTR: ['Latuda'],
    drugClass: 'Atipik Antipsikotik (2. Kuşak)',
    indications: ['Şizofreni (FDA/EMA)', 'Bipolar I Depresyon (monoterapi veya lityum/valproata ek - FDA onaylı; EMA/TR ruhsat kapsamı doğrulanmalıdır)'],
    startingDose: 'Şizofreni: 40 mg/gün; Bipolar Depresyon: 20 mg/gün — MUTLAKA ≥350 kcal YEMEKLE!',
    targetDose: 'Şizofreni: 40 - 80 mg/gün; Bipolar Depresyon: 20 - 60 mg/gün',
    maxDose: 'Şizofreni: 160 mg/gün (EMA/FDA); Bipolar Depresyon: 120 mg/gün (FDA). Orta-ağır renal/hepatik yetmezlikte veya orta CYP3A4 inhibitörleriyle başlangıç 20 mg, maks 40-80 mg.',
    halfLife: '18 - 40 saat',
    metabolismEnzymes: ['CYP3A4 (ana yol; güçlü inhibitör ve indükleyicilerle KONTRENDİKE!)'],
    receptorProfile: [
      { target: 'D2 & 5-HT2A Antagonizması', affinity: 'Çok Yüksek', clinicalEffect: 'Antipsikotik etki' },
      { target: '5-HT7 Antagonisti & 5-HT1A Parsiyel Agonisti', affinity: 'Yüksek', clinicalEffect: 'Bipolar depresyonda antidepresan etkinlik' },
      { target: 'H1 & M1', affinity: 'Çok Düşük', clinicalEffect: 'Çok düşük kilo alımı, lipid/glukoz nötrlüğü ve düşük antikolinerjik etki' }
    ],
    commonSideEffects: ['Akatizi (doz ilişkili, en sık erken yan etki)', 'Somnolans', 'Bulantı', 'Parkinsonizm'],
    blackBoxWarnings: ['Demanslı yaşlılarda mortalite artışı; genç erişkin/ergenlerde bipolar depresyon tedavisinde intihar düşüncesi/davranışı izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Başlangıç ve düzenli metabolik panel (düşük riskli), akatizi değerlendirmesi, böbrek/karaciğer fonksiyonları; güçlü CYP3A4 inhibitörü (ketokonazol, klaritromisin) ve indükleyicisi (rifampisin, karbamazepin) ile KONTRENDİKE.'],
    pregnancyLactation: 'Ulusal Gebelik Antipsikotik Kaydı dahil erken verilerde büyük malformasyon artışı görülmemiştir (ancak hala görece yeni veridir; 2015 FDA PLLR değişikliği sonrası eski harf gebelik kategorizasyonu yürürlükten kaldırılmıştır!). 3. trimester neonatal izlem gerekir. LactMed\'e göre insan sütü verileri çok sınırlıdır.',
    clinicalPearls: [
      'Emilim için her dozda en az 350 kalorilik bir öğünle birlikte alınmalıdır (aç karnına emilim ~2-3 kat düşer!).',
      'Bipolar depresyonda yüksek kanıta ve düşük metabolik yan etkiye sahiptir; Türkiye\'de ruhsat/geri ödeme ve erişim durumu güncel TİTCK listelerinden teyit edilmelidir.'
    ],
    formulationsTR: 'Oral film tablet güçleri ve Türkiye\'deki aktif ticari/geri ödeme durumu TİTCK KÜB üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'Bipolar I depresyon FDA onaylı iken EMA onaylı kapsamı esasen şizofreniye odaklıdır; TR KÜB teyit edilmelidir.',
    references: ['FDA DailyMed: Latuda (Lurasidone)', 'EMA SmPC: Latuda', 'CANMAT/ISBD Bipolar Guideline', 'NIH LactMed: Lurasidone']
  },
  {
    id: 'cariprazine',
    genericName: 'Kariprazin',
    brandNamesTR: ['Reagila'],
    drugClass: 'Atipik Antipsikotik (3. Kuşak / Parsiyel Agonist)',
    indications: ['Şizofreni (negatif semptomlar dahil - EMA/TR/FDA)', 'Bipolar I Mani/Karma ve Bipolar I Depresyon (FDA)', 'MDB Güçlendirme (FDA)'],
    startingDose: '1.5 mg/gün',
    targetDose: 'Şizofreni: 1.5 - 6 mg/gün; Bipolar Depresyon: 1.5 - 3 mg/gün',
    maxDose: '6 mg/gün',
    halfLife: 'Kariprazin: 2-4 gün; Aktif metabolit Didestilkariprazin (DDCAR): 1 - 3 HAFTA!',
    metabolismEnzymes: ['CYP3A4 (ana yol)', 'CYP2D6 (minör)'],
    receptorProfile: [
      { target: 'D3 > D2 Parsiyel Agonizması (yaklaşık 10 kat D3 seçiciliği)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Negatif semptomlar ve bipolar depresyon üzerine olumlu klinik çalışmalar; düşük metabolik risk' },
      { target: '5-HT1A Parsiyel Agonist & 5-HT2B Antagonisti', affinity: 'Yüksek', clinicalEffect: 'Anksiyolitik/antidepresan modülasyon' }
    ],
    commonSideEffects: ['Akatizi (en sık yan etki; geç ortaya çıkabilir!)', 'Ekstrapiramidal semptomlar', 'Dispepsi / bulantı', 'Somnolans veya uykusuzluk'],
    blackBoxWarnings: ['Demanslı yaşlılarda mortalite artışı; MDB/bipolar depresyonda ≤24 yaş intihar düşüncesi izlemi (FDA Kutu Uyarısı).'],
    monitoringLabs: ['DDCAR yarı ömrü çok uzun olduğundan yan etkiler (akatizi) ve etkinlik doz değişikliğinden haftalar sonra ortaya çıkabilir; bu nedenle kesildikten sonra da birkaç hafta izlem gerekir! CYP3A4 etkileşimleri kontrol edilmelidir.'],
    pregnancyLactation: 'İnsan gebelik ve laktasyon verileri yetersizdir; çok uzun yarı ömürlü DDCAR nedeniyle gebelik planlamasında uzun yıkanma süresi göz önünde bulundurulmalıdır.',
    clinicalPearls: [
      'D3 reseptörüne yüksek afiniteli parsiyel agonizması nedeniyle özellikle belirgin negatif semptomlu şizofreni hastalarında risperidon karşılaştırmalı çalışmalarında olumlu veri göstermiştir.',
      'Ağır böbrek/karaciğer yetmezliğinde ve güçlü CYP3A4 indükleyicileri/inhibitörleriyle kullanımı kısıtlıdır veya kaçınılır (TR/EMA KÜB kontrol edilmelidir).'
    ],
    formulationsTR: 'Sert kapsül formları (Reagila) ve Türkiye\'deki aktif bulunabilirlik/güçler TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'EMA/TR ruhsatı ağırlıklı şizofreniye odaklıyken FDA ek olarak Bipolar I mani, bipolar I depresyon ve MDB ekleme endikasyonlarını onaylamıştır (ABD ticari adı Vraylar).',
    references: ['FDA DailyMed: Vraylar (Cariprazine)', 'EMA SmPC: Reagila', 'Németh et al., Lancet 2017 (Negative Symptoms Trial)']
  },
  {
    id: 'brexpiprazole',
    genericName: 'Brekspiprazol',
    brandNamesTR: ['Rexulti'],
    drugClass: 'Atipik Antipsikotik (3. Kuşak / Parsiyel Agonist)',
    indications: ['Şizofreni (FDA/EMA)', 'Major Depresif Bozukluk Güçlendirme (FDA)', 'Alzheimer Demansına Bağlı Ajitasyon (FDA - özel onaylı)'],
    startingDose: 'Şizofreni: 1 mg/gün (4 günde bir titre edilir); MDB ekleme: 0.5 - 1 mg/gün',
    targetDose: 'Şizofreni: 2 - 4 mg/gün; MDB ekleme: 2 mg/gün (maks 3 mg)',
    maxDose: 'Şizofreni: 4 mg/gün; MDB ekleme: 3 mg/gün; Orta-ağır renal/hepatik yetmezlikte veya CYP2D6 yavaş metabolize edicide maks doz yarıya indirilir',
    halfLife: '~91 saat',
    metabolismEnzymes: ['CYP3A4', 'CYP2D6'],
    receptorProfile: [
      { target: 'D2 Parsiyel Agonisti (aripiprazole göre daha düşük intrinsik aktivite)', affinity: 'Çok Yüksek', clinicalEffect: 'Aripiprazole kıyasla daha düşük akatizi ve aktivasyon potansiyeli' },
      { target: '5-HT1A Parsiyel Agonisti & 5-HT2A & Alfa-1B/2C Antagonisti', affinity: 'Çok Yüksek', clinicalEffect: 'Anksiyolitik/antidepresan ve düşük EPS profili' }
    ],
    commonSideEffects: ['Kilo alımı (aripiprazolden biraz daha belirgin olabilir)', 'Akatizi (aripiprazolden daha az sıklıkta)', 'Somnolans', 'Dürtü kontrol davranışları (seyrek)'],
    blackBoxWarnings: [
      'Demansla ilişkili psikozu olan yaşlı hastalarda mortalite artışı (FDA Kutu Uyarısı; FDA Alzheimer ajitasyonu onayı olsa da demans psikozu için kontrendikasyon/kutu uyarısı sürer!).',
      'MDB ekleme endikasyonunda ≤24 yaş intihar düşüncesi izlemi.'
    ],
    monitoringLabs: ['Metabolik panel (kilo, glukoz, lipid), akatizi ve dürtü kontrolü; CYP2D6 ve CYP3A4 ikili inhibisyonunda doz %25\'e kadar düşürülmelidir.'],
    pregnancyLactation: 'İnsan gebelik ve emzirme verileri sınırlıdır.',
    clinicalPearls: [
      'Aripiprazol ile kıyaslandığında D2 intrinsik aktivitesi daha düşük, 5-HT2A ve alfa-1 affinitesi daha yüksektir; bu da akatizi oranını azaltırken kilo/sedasyon riskini hafifçe artırabilir.'
    ],
    formulationsTR: 'Oral film tablet güçleri ve Türkiye\'deki aktif ruhsat/piyasa tedarik durumu TİTCK üzerinden teyit edilmelidir.',
    regulatoryNotes: 'EMA şizofreni endikasyonu onaylıdır; Alzheimer ajitasyonu ve MDB güçlendirme FDA onaylı olup TR/EMA ruhsat durumu ayrıca kontrol edilmelidir.',
    references: ['FDA DailyMed: Rexulti (Brexpiprazole)', 'EMA SmPC: Rxulti', 'NIH LactMed: Brexpiprazole']
  },
  {
    id: 'chlorpromazine',
    genericName: 'Klorpromazin',
    brandNamesTR: ['Largactil'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    indications: ['Şizofreni / Akut Psikoz', 'Akut Mani', 'Dirençli Hıçkırık', 'Şiddetli Bulantı/Kusma (tarihsel/özel durumlar)'],
    startingDose: '25 - 50 mg/gün (IM ajitasyonda 25-50 mg dikkatle, şiddetli ortostatik hipotansiyon izlemiyle)',
    targetDose: '200 - 600 mg/gün (bölünmüş veya gece)',
    maxDose: '800 - 1000 mg/gün (yüksek dozlarda kardiyotoksisite ve pigmenter retinopati/kornea birikimi artar)',
    halfLife: '~30 saat',
    metabolismEnzymes: ['CYP2D6', 'CYP1A2', 'CYP3A4'],
    receptorProfile: [
      { target: 'D2 Antagonisti', affinity: 'Yüksek', clinicalEffect: 'Düşük potensli tipik antipsikotik (diğer antipsikotik eşdeğerliği için tarihsel referans: ~100 mg CPZ)' },
      { target: 'H1, Alfa-1, M1 Antagonisti', affinity: 'Çok Yüksek', clinicalEffect: 'Çok güçlü sedasyon, ağır ortostatik hipotansiyon, antikolinerjik etkiler' }
    ],
    commonSideEffects: ['Şiddetli sedasyon', 'Ortostatik hipotansiyon', 'Antikolinerjik yan etkiler', 'Fotosensitivite / güneş yanığı ve cilt/kornea/lens pigmentasyonu', 'Kilo alımı', 'QTc uzaması', 'Kolestatik sarılık ve agranülositoz (nadir)'],
    blackBoxWarnings: ['Demansa bağlı psikozu olan yaşlı hastalarda mortalite artışı (FDA Kutu Uyarısı).'],
    monitoringLabs: ['Kan basıncı (yatarken ve ayakta!), EKG (QTc), tam kan sayımı ve KCFT (kolestatik sarılık/agranülositoz açısından), kronik yüksek dozda göz muayenesi.'],
    pregnancyLactation: 'Gebelikte 1. trimester ve özellikle 3. trimester yüksek doz maruziyetinde neonatal EPS/sarılık/hipotoni açısından dikkatli olunur. LactMed\'e göre süte geçer ve bebekte uyuşukluk bildirilmiştir; daha düşük riskli alternatifler tercih edilir.',
    clinicalPearls: [
      'Düşük potensli tipik antipsikotiktir; haloperidole kıyasla EPS riski daha düşük olsa da ortostatik hipotansiyon, ağır sedasyon, antikolinerjik yük ve fotosensitivite çok daha fazladır.',
      'Hastalar güneşe çıkarken güneş koruyucu kullanmaları konusunda uyarılmalıdır.'
    ],
    formulationsTR: 'Tablet ve IM ampul formlarının güncel TR bulunabilirliği TİTCK KÜB üzerinden teyit edilmelidir (IV uygulanırken ciddi hipotansiyon riski nedeniyle seyreltilmiş özel protokoller gerekir).',
    regulatoryNotes: 'Günümüzde metabolik, ortostatik ve oküler/hepatik yan etki yükü nedeniyle birinci basamak şizofreni tedavisinde genellikle yerini 2. kuşak antipsikotiklere bırakmıştır.',
    references: ['FDA DailyMed: Chlorpromazine', 'Maudsley Prescribing Guidelines 14th Ed.', 'NIH LactMed: Chlorpromazine']
  },
  {
    id: 'zuclopenthixol',
    genericName: 'Zuklopentiksol',
    brandNamesTR: ['Clopixol'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    indications: ['Şizofreni (akut ve idame)', 'Bipolar Mani / Psikotik Ajitasyon (EMA/TR onaylı; FDA onayı YOKTUR)'],
    startingDose: 'Oral: 10 - 30 mg/gün; Acuphase (asetat IM - yalnızca yatan hastada kısa süreli akut psikoz/mani): 50 - 150 mg derin IM (2-3 günde bir, maks 4 enjeksiyon/400 mg); Depo (dekanoat IM): 200-400 mg / 2-4 haftada bir',
    targetDose: 'Oral: 20 - 50 mg/gün; Depo: 200 - 400 mg 2-4 haftada bir',
    maxDose: 'Oral: 75 - 150 mg/gün (TR/EMA KÜB sınırları doğrulanmalıdır); Acuphase: toplam maks 400 mg / 2 hafta',
    halfLife: 'Oral: ~20 saat; Asetat (Acuphase): ~36 saat (etki 2-3 gün); Dekanoat (Depo): ~19 gün',
    metabolismEnzymes: ['CYP2D6', 'CYP3A4'],
    receptorProfile: [
      { target: 'D2 & D1 Antagonizması', affinity: 'Çok Yüksek', clinicalEffect: 'Güçlü antipsikotik ve belirgin anti-ajitasyon / sedatif etki' },
      { target: 'Alfa-1 & H1', affinity: 'Yüksek', clinicalEffect: 'Sedasyon ve ortostaz' }
    ],
    commonSideEffects: ['Belirgin EPS (distoni, parkinsonizm, akatizi)', 'Sedasyon', 'Tardif diskinezi', 'Hiperprolaktinemi', 'Ortostatik hipotansiyon', 'QTc uzaması'],
    blackBoxWarnings: ['Clopixol Acuphase (asetat) ve Dekanoat formları ASLA karıştırılmamalıdır! Yanlış formülasyon verilmesi uzamış ölümcül sedasyon veya ağır EPS\'ye yol açabilir; Acuphase sadece hastanede akut müdahale içindir ve IV uygulanmaz.'],
    monitoringLabs: ['EPS değerlendirmesi, vital bulgular, EKG (QTc), tardif diskinezi taraması (AIMS).'],
    pregnancyLactation: 'Gebelik ve emzirme verileri sınırlıdır; 3. trimester neonatal EPS riski taşır, emzirmede genellikle kaçınılır.',
    clinicalPearls: [
      'Clopixol\'un 3 farklı formu vardır (Oral, 2-3 günlük Acuphase IM, 2-4 haftalık Dekanoat Depo): reçete ve uygulama sırasında formülasyon adı mutlaka tam yazılmalıdır.',
      'Özellikle tekrarlayan şiddetli ajitasyonlu psikozda yararlı olsa da EPS yükü belirgindir.'
    ],
    formulationsTR: 'Oral tablet, damla, Acuphase (asetat) IM ve Dekanoat (depo) IM formlarının TR piyasa mevcudiyeti TİTCK KÜB üzerinden teyit edilmelidir.',
    regulatoryNotes: 'ABD FDA onaylı değildir; Türkiye ve Avrupa\'da ruhsatlı tioxanten grubu tipik antipsikotiktir.',
    references: ['EMA/UK SmPC: Clopixol (Zuclopenthixol)', 'Maudsley Prescribing Guidelines 14th Ed.']
  },
  {
    id: 'flupenthixol',
    genericName: 'Flupentiksol',
    brandNamesTR: ['Fluanxol'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    indications: ['Şizofreni ve Diğer Psikozlar (EMA/TR)', 'Hafif-Orta Depresyon (bazı ülkelerde düşük doz ≤3 mg/gün ruhsatlıdır; FDA onayı YOKTUR)'],
    startingDose: 'Psikoz oral: 3 - 6 mg/gün; Depo (dekanoat): başlangıç test dozu 20 mg IM, idame genellikle 20 - 40 mg 2-4 haftada bir',
    targetDose: 'Psikoz oral: 3 - 18 mg/gün (negatif belirtide düşük doz)',
    maxDose: 'Oral psikoz: 18 - 40 mg/gün (TR/EMA KÜB sınırları teyit edilmelidir)',
    halfLife: 'Oral: ~35 saat; Dekanoat depo: ~17 gün',
    metabolismEnzymes: ['Karaciğer metabolizması (CYP450 kısmi/glukuronidasyon)'],
    receptorProfile: [
      { target: 'D1 / D2 Antagonizması', affinity: 'Çok Yüksek', clinicalEffect: 'Güçlü antipsikotik ve yüksek EPS potansiyeli' },
      { target: '5-HT2A Antagonizması', affinity: 'Orta', clinicalEffect: 'Düşük dozlarda kısmi aktive edici profil öne sürülmüştür' }
    ],
    commonSideEffects: ['EPS (parkinsonizm, akatizi, distoni)', 'Tardif diskinezi', 'Uykusuzluk veya ajitasyon (uyarıcı etki)', 'Hiperprolaktinemi', 'Kilo alımı'],
    monitoringLabs: ['EPS, tardif diskinezi (AIMS), vital bulgular, metabolik ve QTc değerlendirmesi.'],
    pregnancyLactation: 'Gebelik ve emzirmede yeterli güvenlik verisi yoktur; 3. trimester neonatal EPS riski nedeniyle alternatifler tercih edilir.',
    clinicalPearls: [
      'Diğer bazı klasik antipsikotiklerden farklı olarak görece daha az sedatif, hatta düşük dozlarda hafif aktive edici olabilir (ancak ajite/manik hastalarda ajitasyonu artırabilir).'
    ],
    formulationsTR: 'Oral tablet ve depo (dekanoat) enjeksiyonluk formların Türkiye\'de güncel bulunabilirlik ve güçleri TİTCK KÜB\'den teyit edilmelidir.',
    regulatoryNotes: 'ABD FDA onaylı değildir; depresyon için uzun süreli düşük doz kullanımı tardif diskinezi riski nedeniyle güncel kılavuzlarda genellikle tercih edilmez.',
    references: ['UK/EMA SmPC: Fluanxol / Depixol (Flupentixol)', 'Maudsley Prescribing Guidelines 14th Ed.']
  },
  {
    id: 'trifluoperazine',
    genericName: 'Trifluoperazin',
    brandNamesTR: ['Stilizan'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    indications: ['Şizofreni / Psikotik Bozukluklar', 'Şiddetli Non-psikotik Anksiyete (yalnızca kısa süreli seçilmiş durumlarda)'],
    startingDose: 'Psikozda: 2 - 5 mg günde 2 kez (yaşlıda daha düşük)',
    targetDose: '10 - 20 mg/gün',
    maxDose: '40 mg/gün (anksiyetede genellikle maks 6 mg/gün ve ≤12 hafta)',
    halfLife: '12 - 24 saat',
    metabolismEnzymes: ['Karaciğer glukuronidasyonu ve CYP1A2 / CYP2D6'],
    receptorProfile: [
      { target: 'D2 Antagonisti (Yüksek Potens Fenotiyazin)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Güçlü antipsikotik etki, düşük sedasyon/ortostaz ama yüksek EPS/TD riski' }
    ],
    commonSideEffects: ['Akut distoni, parkinsonizm, akatizi', 'Tardif diskinezi', 'Hiperprolaktinemi', 'Ağız kuruluğu', 'Kan diskrazileri ve kolestatik sarılık (nadir)'],
    blackBoxWarnings: ['Demanslı yaşlılarda mortalite artışı (FDA Kutu Uyarısı).'],
    monitoringLabs: ['EPS ve AIMS taraması, tam kan sayımı/KCFT (fenotiyazin sınıf riski), QTc değerlendirmesi.'],
    pregnancyLactation: 'Gebelikte 3. trimester neonatal EPS/çekilme riski taşır; emzirmede yüksek güvenlikli veriler sınırlıdır.',
    clinicalPearls: [
      'Anksiyete tedavisinde düşük dozda (1-2 mg) geçici onay bulunsa da tardif diskinezi riski nedeniyle primer anksiyetede SSRI/BDT tercih edilmelidir.'
    ],
    formulationsTR: 'Oral draje/tablet güçleri (TR KÜB) teyit edilmelidir.',
    regulatoryNotes: 'Yüksek EPS ve tardif diskinezi yükü nedeniyle güncel şizofreni kılavuzlarında çoğunlukla ikinci/üçüncü sıra veya eski idame hastalarında sürdürülür.',
    references: ['FDA DailyMed: Trifluoperazine', 'Maudsley Prescribing Guidelines 14th Ed.']
  },
  {
    id: 'pimozide',
    genericName: 'Pimozid',
    brandNamesTR: ['Nörofren'],
    drugClass: 'Tipik Antipsikotik (1. Kuşak)',
    indications: ['Tourette Bozukluğunda Şiddetli Tikler (diğer tedavilere yanıtsız - FDA)', 'Dirençli Monosemptomatik Hipokondriyak/Parazitoz Psikozu & Şizofreni (EMA/TR ulusal ruhsatları)'],
    startingDose: '1 - 2 mg/gün (bölünmüş dozda)',
    targetDose: '2 - 6 mg/gün',
    maxDose: '10 mg/gün (veya 0.2 mg/kg/gün; hangisi düşükse!). CYP2D6 yavaş metabolize edicilerde maks 4 mg/gün (FDA genetik test uyarısı)!',
    halfLife: '~55 saat (bireyler arası çok değişken: 29 - 100+ saat)',
    metabolismEnzymes: ['CYP3A4 (ana yol)', 'CYP2D6', 'CYP1A2'],
    receptorProfile: [
      { target: 'D2 Antagonisti (Difenilbütilpiperidin)', affinity: 'Son Derece Yüksek', clinicalEffect: 'Güçlü dopamin blokajı ve yüksek hERG K+ kanal blokajı (ciddi QT uzaması!)' }
    ],
    commonSideEffects: ['Ciddi QTc uzaması ve Torsades de Pointes riski', 'Ağır EPS ve tardif diskinezi', 'Hiperprolaktinemi', 'Sedasyon', 'Antikolinerjik etkiler'],
    blackBoxWarnings: [
      '1. ÖLÜMCÜL KARDİYAK ARİTMİ / QTc UZAMASI RİSKİ: Güçlü CYP3A4 inhibitörleri (makrolidler, azol antifungaller, proteaz inhibitörleri, greyfurt suyu) ve güçlü CYP2D6 inhibitörleri (fluoksetin, paroksetin, bupropion) + sertralin/sitalopram ile eşzamanlı kullanımı KESİNLİKLE KONTRENDİKEDİR!',
      '2. Demanslı yaşlı hastalarda mortalite artışı (FDA Kutu Uyarısı).'
    ],
    monitoringLabs: ['Başlangıçta ve her doz artırımında ZORUNLU EKG (QTc >470-500 ms\'de kesilir); >4 mg/gün çıkılacaksa FDA CYP2D6 genotiplemesi önerir; serum K/Mg normal tutulmalıdır.'],
    pregnancyLactation: 'Gebelik ve emzirme güvenlik verileri yetersizdir; kardiyotoksisite riski nedeniyle kaçınılır.',
    clinicalPearls: [
      'Sertralin ve sitalopram/essitalopram dahil birçok SSRI ile resmi etiketlerde CYP/QT kontrendikasyonu mevcuttur; bu nedenle kombinasyonlarda mutlaka resmi KÜB/etkileşim kontrolü yapılmalıdır.',
      'Delüzyonel parazitoz gibi durumlarda tarihsel olarak kullanılsa da günümüzde güvenlik profili nedeniyle çoğunlukla risperidon/aripiprazol gibi alternatifler öne geçmiştir.'
    ],
    formulationsTR: 'Oral tablet güçleri ve TR piyasada aktif tedarik durumu TİTCK KÜB üzerinden doğrulanmalıdır.',
    regulatoryNotes: 'Çok yüksek kardiyotoksisite ve dar CYP3A4/2D6 etkileşim penceresi nedeniyle yalnızca diğer güvenli tedavilere yanıtsız seçilmiş vakalarda sıkı EKG kontrolüyle kullanılmalıdır.',
    references: ['FDA DailyMed: Orap (Pimozide)', 'CredibleMeds QT Drug List', 'TR KÜB: Nörofren']
  },
  ...BENZO_ANXIOLYTIC_SLEEP_MEDS,
  ...MOOD_ADHD_DEMENTIA_MEDS,
  ...ADDICTION_SIDEEFFECT_SPECIAL_MEDS,
  ...ANTIPSYCHOTIC_ANTIDEPRESSANT_LAI_MEDS,
  ...NEWER_AND_ATYPICAL_MEDS,
  ...LEGACY_TCA_MAOI_TYPICAL_MEDS,
  ...SLEEP_ADHD_BZD_MEDS,
  ...ADJUNCTIVE_EMERGENCY_NEUROPSYCH_MEDS
];
