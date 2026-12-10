import { Disorder } from '../../types';

export const NEUROPSYCH_SEXUAL_PERINATAL_DISORDERS: Disorder[] = [
  {
    id: 'parkinson_ncd',
    name: 'Parkinson Hastalığına Bağlı Nörobilişsel Bozukluk ve Psikoz',
    category: 'Nörobilişsel Bozukluklar',
    dsmCode: '331.83 / 294.1x (G31.84 / F02.8x)',
    icd11Code: '6D85.0',
    summary:
      'Tanı konulmuş Parkinson Hastalığı seyrinde gelişen yürütücü işlev, dikkat, görsel-mekansal yıkım (PDD) ve sıklıkla dopaminerjik tedaviyle tetiklenen iyi şekilli görsel halüsinasyon/psikoz.',
    durationRequired: 'Motor Parkinson hastalığının tanısından sonra sinsi başlangıçlı bilişsel yıkım (motor belirtilerden ≥1 yıl sonra demans = PDD; motor öncesi/1 yıl içinde = DLB).',
    coreCriteria: [
      'Majör veya Hafif Nörobilişsel Bozukluk ölçütlerinin karşılanması.',
      'Bozukluk kesinleşmiş Parkinson Hastalığı zemininde ortaya çıkar ve sinsi başlangıçlı, yavaş ilerleyicidir.'
    ],
    exclusions: ['İlaç toksisitesi (antikolinerjikler: biperiden/triheksifenidil!), deliryum ve Lewy Cisimcikli Demans ("1 yıl kuralı") ayrımı yapılmalıdır.'],
    subtypesOrSpecifiers: ['Parkinson Hastalığı Demansı (PDD)', 'Parkinson Hastalığı Psikozu (PDP — en sık iyi şekilli görsel halüsinasyonlar)'],
    differentialDiagnosis: [
      {
        condition: 'Lewy Cisimcikli Demans (DLB)',
        distinguishingFeatures: 'Demans parkinsonizm bulgularından önce veya aynı yıl içinde başlarsa DLB; ≥1 yıl yerleşik Parkinson sonrası başlarsa PDD olarak adlandırılır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'Bilişsel belirtilerde RİVASTİGMİN (FDA onaylı; donepezil de kanıtlıdır). Parkinson psikozunda: Önce antikolinerjikler/amantadin/MAO-B inhibitörleri/dopamin agonistleri sırasıyla azaltılır; gerekirse PIMAVANSERİN (FDA onaylı, motor durumu kötüleştirmez — erişim ülkeye göre), KLOZAPİN (en güçlü motor-güvenli RKÇ kanıtı, çok düşük doz 6.25–50 mg + ANC izlemi) veya düşük doz KETİYAPİN kullanılır.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (MDS / NICE NG71)'
      }
    ],
    clinicalPearls: [
      'KRİTİK UYARI: Parkinson hastalığında haloperidol, risperidon, olanzapin ve flufenazin gibi yüksek D2 blokajı yapan antipsikotikler ağır akinetik krizi tetikleyebileceği için KONTRENDİKEDİR!'
    ],
    dsm5TrNotes: 'Olası vs Mümkün ayrımı motor belirti önceliği ve karışık vasküler etiyoloji yokluğuna dayanır.',
    icd11Notes: 'ICD-11 (6D85.0) Parkinson Hastalığına Bağlı Demans.',
    references: ['NICE NG71: Parkinson’s Disease in Adults', 'MDS Evidence-Based Review of Parkinson’s Disease Psychosis', 'FDA DailyMed: Nuplazid / Exelon']
  },
  {
    id: 'huntington_ncd',
    name: 'Huntington Hastalığına Bağlı Nörobilişsel Bozukluk',
    category: 'Nörobilişsel Bozukluklar',
    dsmCode: '294.1x (G10 / F02.8x)',
    icd11Code: '6D85.1',
    summary:
      'HTT genindeki otozomal dominant CAG trinükleotid tekrarına bağlı koreiform hareketler, yürütücü işlev yıkımı ve sıklıkla motor bulgulardan yıllar önce başlayan ağır depresyon, irritabilite, apati ve özkıyım riski.',
    durationRequired: 'Sinsi başlangıçlı ilerleyici bilişsel/motor/psikiyatrik gidiş.',
    coreCriteria: [
      'Nörobilişsel bozukluk ölçütleri (özellikle psikomotor yavaşlama, yürütücü işlev ve planlama kaybı; bellek görece geç döneme dek tanıma ile korunabilir).',
      'Genetik tanı (HTT CAG ≥36-40) veya aile öyküsü + karakteristik motor kore bulguları.'
    ],
    exclusions: ['Tedavi edilebilir kore nedenleri (Wilson hastalığı, Sydenham koresi, ilaç kaynaklı tardif diskinezi, SLE) dışlanmalıdır.'],
    subtypesOrSpecifiers: ['Psikiyatrik belirtiler (depresyon, apati, obsesif rijidite, irritabilite, psikoz)'],
    differentialDiagnosis: [
      {
        condition: 'Tardif Diskinezi vs Birincil Psikoz/Depresyon',
        distinguishingFeatures: 'Genetik aile öyküsü, yürüme bozukluğu, okülomotor sakkad yavaşlaması ve HTT testi kesin tanı koyar.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'Depresyon ve irritabilite için SSRI/SNRI; kore için VMAT2 inhibitörleri (tetrabenazin, dötetrabenazin — DİKKAT: depresyon ve özkıyım riskini artırabileceği için yakın izlem şarttır!) veya atipik antipsikotikler (olanzapin/risperidon/sulpirid); çok disiplinli genetik danışmanlık ve yüksek özkıyım güvenliği planlaması.',
        levelOfEvidence: 'EHSN / AAN Uzman Konsensüsü'
      }
    ],
    clinicalPearls: [
      'Huntington hastalığında özkıyım oranı genel popülasyonun birkaç katıdır; özellikle gen testi pozitifliği öğrenildiğinde ve fonksiyonel bağımsızlık kaybının başladığı orta evrede akut risk yükselir.'
    ],
    dsm5TrNotes: 'Bilişsel gerilemeye sıklıkla yürütücü işlev ve duygulanım bozuklukları öncülük eder.',
    icd11Notes: 'ICD-11 (6D85.1) Huntington Hastalığına Bağlı Demans.',
    references: ['EHDN International Guidelines for Huntington’s Disease', 'DSM-5-TR']
  },
  {
    id: 'prion_ncd',
    name: 'Prion Hastalığına Bağlı Nörobilişsel Bozukluk (CJD)',
    category: 'Nörobilişsel Bozukluklar',
    dsmCode: '294.1x (A81.0 / F02.8x)',
    icd11Code: '6D85.2',
    summary:
      'Haftalar-aylar içinde son derece hızlı ilerleyen (rapidly progressive) demans, miyoklonus (özellikle irkilmeyle), ataksi, görme bozukluğu ve erken dönemde depresyon/anksiyete/psikozla başvurabilen ölümcül prion nörodejenerasyonu (Creutzfeldt-Jakob Hastalığı).',
    durationRequired: 'Tipik olarak haftalar-aylar içinde hızla ilerleyen nörobilişsel yıkım.',
    coreCriteria: [
      'Çok hızlı ilerleyen nörobilişsel bozukluk.',
      'Ekstrapiramidal/serebellar bulgular, irkilme miyoklonusu, akinetik mutizm ve karakteristik MR (DWI kortikal şeritlenme/bazal ganglion) / EEG (periyodik trifazik keskin dalga kompleksleri) / BOS RT-QuIC bulguları.'
    ],
    exclusions: ['MUTLAKA tedavi edilebilir hızlı ilerleyen demanslar dışlanmalıdır: otoimmün ensefalit (anti-NMDAR/LGI1), nörosifiliz, CNS vasküliti, B12/tiamin eksikliği, paraneoplastik sendromlar, ağır tiroid/lityum toksisitesi!'],
    subtypesOrSpecifiers: ['Sporadik CJD (~%85)', 'Genetik / Ailesel', 'Edinilmiş / Varyant CJD'],
    differentialDiagnosis: [
      {
        condition: 'Otoimmün Ensefalit / Hashimoto Ensefalopatisi / Lityum Toksisitesi',
        distinguishingFeatures: 'Lityum toksisitesi de EEG\'de trifazik dalga ve miyoklonus yapabilir! Tedavi edilebilir otoimmün/metabolik nedenler atlanırsa geri döndürülebilir bir hasta kaybedilir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Hastalığı durduran küratif ilaç yoktur; nöroloji ile hızlı ayırıcı tanı (BOS RT-QuIC, beyin MR DWI, otoimmün panel) ve semptomatik palyatif bakım (miyoklonus için klonazepam/levetirasetam; ajitasyon için düşük doz ketiyapin) uygulanır.',
        levelOfEvidence: 'Nörolojik Palyatif Standart'
      }
    ],
    clinicalPearls: [
      '"Çok hızlı gelişen atipik depresyon + yeni serebellar ataksi/görme bulanıklığı + miyoklonus" tablosunda psikiyatrist mutlaka hızlı ilerleyen demans/otoimmün ensefalit acil incelemesi istemelidir.'
    ],
    dsm5TrNotes: 'Hızlı ilerleme profili Alzheimer veya vasküler demanstan ayırıcı ana özelliktir.',
    icd11Notes: 'ICD-11 (6D85.2) Prion Hastalığına Bağlı Demans.',
    references: ['CDC / UK National CJD Research & Surveillance Diagnostic Criteria', 'DSM-5-TR']
  },
  {
    id: 'tbi_ncd',
    name: 'Travmatik Beyin Hasarına (TBH) Bağlı Nörobilişsel Bozukluk',
    category: 'Nörobilişsel Bozukluklar',
    dsmCode: '294.1x / 331.83 (S06.x / F02.8x)',
    icd11Code: '6D85.3 / 6E69',
    summary:
      'Kafa travması (bilinç kaybı, post-travmatik amnezi, dezoryantasyon veya nörogörüntüleme lezyonu) hemen ardından veya bilinç açıldıktan sonra ortaya çıkan dikkat, işlem hızı, bellek ve davranışsal disinhibisyon/irritabilite bozukluğu.',
    durationRequired: 'Travmayı hemen takiben veya bilincin geri dönmesinden hemen sonra ortaya çıkar ve akut post-konküzyonel evreyi aşarak sebat eder.',
    coreCriteria: [
      'Majör veya Hafif Nörobilişsel Bozukluk ölçütleri.',
      'Bilinç kaybı, travma sonrası amnezi, konfüzyon/dezoryantasyon veya nörolojik bulgudan ≥1\'ini içeren doğrulanmış Travmatik Beyin Hasarı öyküsü.'
    ],
    exclusions: ['Post-konküzyonel sendromda eşlik eden TSSB, majör depresyon, kronik ağrı ve uyku apnesi de eşzamanlı değerlendirilmelidir.'],
    subtypesOrSpecifiers: ['Hafif TBH (konküzyon) vs Orta/Ağır TBH', 'Kişilik/davranış değişikliği (frontal apati veya disinhibisyon) ile'],
    differentialDiagnosis: [
      {
        condition: 'TSSB vs Subdural Hematom / Normal Basınçlı Hidrosefali',
        distinguishingFeatures: 'Yeni düşme/travma sonrası gecikmiş bilişsel kötüleşmede kronik subdural hematom ve post-travmatik hidrosefali mutlaka beyin BT/MR ile dışlanmalıdır.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'TBH hastaları ilaç yan etkilerine ve nöbet eşiği düşmesine ÇOK hassastır ("start low, go slow"). Post-TBH depresyonda Sertralin (tercih edilen); apati/dikkat güçlüğünde düşük doz amantadin/metilfenidat; ajitasyonda propranolol veya düşük doz valproat/karbamazepin (antikolinerjik ve nöbet eşiği düşüren ajanlardan [klomipramin, yüksek doz bupropion, klorpromazin] KAÇININ!).',
        levelOfEvidence: 'INCOG 2.0 / VA-DoD TBH Kılavuzu'
      },
      {
        category: 'Psikoterapi',
        recommendation: 'Bilişsel rehabilitasyon, yorgunluk pacing, uyku düzenleme ve aile psikoeğitimi.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (INCOG 2.0)'
      }
    ],
    clinicalPearls: [
      'Kafa travmalı hastada tipik nöroleptikler (haloperidol) nöronal iyileşmeyi yavaşlatabilir ve nöbet/EPS riskini artırır; mecbur kalınmadıkça ilk tercih edilmez.'
    ],
    dsm5TrNotes: 'Travmatik olay sonrası bilişsel yıkımın zamansal sürekliliğini vurgular.',
    icd11Notes: 'ICD-11 ikincil nörobilişsel sendromlar altında sınıflar.',
    references: ['INCOG 2.0 Guidelines for Cognitive Rehabilitation Following TBI (2023)', 'DSM-5-TR']
  },
  {
    id: 'hiv_ncd',
    name: 'HIV Enfeksiyonuna Bağlı Nörobilişsel Bozukluk (HAND)',
    category: 'Nörobilişsel Bozukluklar',
    dsmCode: '294.1x / 331.83 (B20 / F02.8x)',
    icd11Code: '6D85.4',
    summary:
      'HIV-1 enfeksiyonunun santral sinir sistemine doğrudan ve inflamatuar etkisine bağlı gelişen subkortikal ağırlıklı psikomotor yavaşlama, dikkat/bellek geri çağırma güçlüğü, apati ve motor koordinsyon kaybı.',
    durationRequired: 'Doğrulanmış HIV enfeksiyonu zemininde diğer CNS fırsatçı enfeksiyonları dışlanarak saptanan bilişsel yıkım.',
    coreCriteria: [
      'Majör (HIV İlişkili Demans — HAD) veya Hafif Nörobilişsel Bozukluk (MND) ölçütleri.',
      'Doğrulanmış HIV enfeksiyonu varlığı.'
    ],
    exclusions: ['Toksoplazmoz, kriptokok menenjiti, PML, nörosifiliz, CNS lenfoması, hepatit C koenfeksiyonu ve madde kullanımı MUTLAKA dışlanmalıdır.'],
    subtypesOrSpecifiers: ['Asemptomatik Nörobilişsel Bozulma (ANI)', 'Hafif Nörobilişsel Bozukluk (MND)', 'HIV İlişkili Demans (HAD)'],
    differentialDiagnosis: [
      {
        condition: 'Fırsatçı CNS Enfeksiyonları & Antiretroviral Nörotoksisite',
        distinguishingFeatures: 'Efavirenz gibi bazı eski/spesifik antiretroviraller (ART) canlı kabus, depresyon, psikoz ve sersemlik yapabilir; ART rejimi gözden geçirilmelidir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'Temel tedavi enfeksiyon hastalıkları ile işbirliği içinde efektif Kombine Antiretroviral Tedavinin (cART / yüksek CNS penetrasyonlu rejim) kesintisiz sağlanmasıdır. Psikotrop reçetelerken (ritonavir/kobisistat gibi CYP3A4 inhibitörleri!) ilaç-ilaç etkileşimleri mutlaka kontrol edilmelidir (ör. midazolam/triazolam/lurasidon/pimozid/ketiyapin ile tehlikeli düzey artışı; St. John\'s Wort ve karbamazepin KONTRENDİKEDİR!).',
        levelOfEvidence: 'Birinci Basamak EACS / Mind Exchange Kılavuzu'
      }
    ],
    clinicalPearls: [
      'CYP3A4 Farmakokinetik Kırmızı Bayrak: Güçlendirici (boosted) ART rejimleri (ritonavir/kobisistat) alan hastada ketiyapin, lurasidon, midazolam veya trazodon düzeyleri katlanarak artar; etkileşim kontrolü (Liverpool HIV Drug Interactions) zorunludur.'
    ],
    dsm5TrNotes: 'cART çağında ağır HIV demansı azalmış ancak hafif/orta HAND tabloları sürmektedir.',
    icd11Notes: 'ICD-11 (6D85.4) HIV İlişkili Demans / Nörobilişsel Bozukluk.',
    references: ['Mind Exchange Working Group: Assessment & Management of HAND (Clin Infect Dis)', 'EACS HIV Guidelines', 'University of Liverpool HIV Drug Interactions']
  },
  {
    id: 'anti_nmdar_encephalitis',
    name: 'Anti-NMDA Reseptör Ensefaliti ve Otoimmün Psikoz',
    category: 'Özel Klinik Tablolar / Sendromlar',
    dsmCode: '293.81 / 293.89 (F06.2 / F06.1 — Tıbbi Duruma Bağlı Psikoz/Katatoni)',
    icd11Code: '8E4A.0 / 6E61',
    summary:
      'NR1 alt birimine karşı otoantikorların geliştiği, sıklıkla genç kadınlarda/çocuklarda akut psikiyatrik belirtilerle (psikoz, mani, ağır anksiyete, uykusuzluk) başlayıp günler-haftalar içinde katatoni, epileptik nöbet, orofasiyal diskinezi ve otonomik instabiliteye ilerleyen TEDAVİ EDİLEBİLİR otoimmün acil.',
    durationRequired: 'Subakut başlangıç (<3 ay); psikiyatrik prodrom sonrası hızlı nörolojik progresyon.',
    coreCriteria: [
      'Hızlı başlangıçlı (≤3 ay) psikoz, davranış değişikliği veya bilişsel disfonksiyon + konuşma bozukluğu, nöbet, hareket bozukluğu (orofasiyal diskinezi), bilinç azalması, otonomik disfonksiyon veya santral hipoventilasyondan klinik kümeler.',
      'Kesin tanı: BOS\'ta (tercihen serum + BOS!) anti-GluN1 (NR1) IgG antikor pozitifliği.'
    ],
    exclusions: ['Birincil ilk atak şizofreni veya malign nöroleptik sendrom (NMS) sanılarak antipsikotik yükseltilmesiyle ağır nörotoksisiteye yol açılabilir!'],
    subtypesOrSpecifiers: ['Paraneoplastik (özellikle over teratomu!) vs İdiyopatik / Post-viral (HSV sonrası)'],
    differentialDiagnosis: [
      {
        condition: 'İlk Atak Şizofreni / Malign Katatoni / NMS',
        distinguishingFeatures: 'Anti-NMDAR ensefaliti olan hastalar antipsikotiklere aşırı ekstrapiramidal/rabdomiyoliz/NMS duyarlılığı gösterir ("antipsikotik intoleransı").'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'ACİL İMMÜNOTERAPİ + TÜMÖR TARAMASI (Graus 2016 / Uluslararası Konsensüs): Nöroloji ile eşzamanlı 1. basamak yüksek doz IV metilprednizolon + IVIG veya plazmaferez + varsa over teratomunun acil çıkarılması; yanıt yetersizse 2. basamak Rituksimab/Siklofosfamid. Psikiyatrik ajitasyon/katatoni için öncelikle LORAZEPAM, çok gerekirse düşük doz ketiyapin/olanzapin; yüksek potensli tipik antipsikotiklerden kaçının!',
        levelOfEvidence: 'Uluslararası Konsensüs (Graus et al., Lancet Neurol 2016; Nosadini et al., 2021)'
      }
    ],
    clinicalPearls: [
      'KIRMIZI BAYRAKLAR (Pollak et al., Lancet Psychiatry 2020 — "Otoimmün Psikoz"): Genç hastada <3 ayda hızlı psikoz + yeni nöbet + katatoni + orofasiyal diskinezi + antipsikotiklere aşırı rijidite/CK artışı + otonomik dalgalanma (taşikardi/hipotermi/hipertermi) görülürse derhal BOS/serum otoimmün panel, EEG ve beyin MR istenmelidir!'
    ],
    dsm5TrNotes: 'Başka Bir Sağlık Durumuna Bağlı Psikotik Bozukluk veya Katatoni altında kodlanır.',
    icd11Notes: 'ICD-11 8E4A.0 Otoimmün Ensefalit + 6E61 İkincil Psikotik Sendrom.',
    references: ['Graus F et al. Lancet Neurol (2016)', 'Pollak TA et al. Lancet Psychiatry (Autoimmune Psychosis Consensus 2020)']
  },
  {
    id: 'epilepsy_neuropsych',
    name: 'Epilepsi İlişkili Psikoz ve İnteriktal Disforik Bozukluk',
    category: 'Özel Klinik Tablolar / Sendromlar',
    dsmCode: '293.81 / 293.83 (F06.2 / F06.3)',
    icd11Code: '6E61 / 6E62',
    summary:
      'Epilepsi (özellikle temporal lob epilepsisi) hastalarında nöbetlerle ilişkili iktal, postiktal veya interiktal kronik psikoz ile dalgalı interiktal duygudurum-irritabilite sendromları ve antiepileptik ilaç kaynaklı psikiyatrik yan etkiler.',
    durationRequired: 'Postiktal psikoz nöbet kümesinden 12-72 saat sonra gelişir (lucid interval!); interiktal psikoz kronik seyreder.',
    coreCriteria: [
      'Postiktal Psikoz: Konvülsif/kompleks parsiyel nöbet kümesinden sonra 1-3 günlük "berrak dönem (lucid interval)" ardından gelişen akut psikotik/manik/dini sanrılı tablo.',
      'İnteriktal Psikoz / Zorlu Normalleşme (Forced Normalization): Nöbetlerin aniden tam durduğu ve EEG\'nin düzeldiği dönemde paradoksal gelişen psikoz.'
    ],
    exclusions: ['Non-konvülsif status epileptikus (EEG ile dışlanmalı!), antiepileptik toksisitesi (levetirasetam öfkesi/depresyonu, topiramat bilişsel/depresif yan etkisi) ve birincil şizofreni.'],
    subtypesOrSpecifiers: ['Postiktal Psikoz', 'Kronik İnteriktal Şizofreni-Benzeri Psikoz', 'Zorlu Normalleşme (Landolt fenomeni)'],
    differentialDiagnosis: [
      {
        condition: 'Antiepileptik İlaç Psikozu vs Non-konvülsif Status',
        distinguishingFeatures: 'Levetirasetam, perampanel, zonisamid, topiramat ve etosüksimid davranışsal irritabilite ve psikozu tetikleyebilir; lamotrijin, karbamazepin ve okskarbazepin ise psikiyatrik açıdan daha dengelidir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'Nöbet kontrolünün optimize edilmesi + Postiktal psikozda kısa süreli benzodiazepin ve düşük nöbet-eşiği riski olan atipik antipsikotik (risperidon, aripiprazol, ketiyapin — KLOZAPİN ve KLORPROMAZİN nöbet eşiğini en çok düşüren ajanlar oldukları için ilk tercih edilmez; nöbet eşiği riski Düşük SSRI\'lardan sertralin/essitalopram/sitalopram depresyonda güvenle seçilir, BUPROPİON nöbet öyküsünde KONTRENDİKEDİR!).',
        levelOfEvidence: 'ILAE Nöropsikiyatri Konsensüsü'
      }
    ],
    clinicalPearls: [
      'Epilepside antidepresan seçimi: Sertralin, essitalopram veya venlafaksin genellikle nöbet eşiğini anlamlı düşürmezken; bupropion (IR/XL), klomipramin, maprotilin ve yüksek doz klorpromazin/klozapin nöbet riskini belirgin artırır.'
    ],
    dsm5TrNotes: 'Nöbet zamanlaması (iktal vs postiktal vs interiktal) öykü + video-EEG ile netleştirilmelidir.',
    icd11Notes: 'ICD-11 İkincil Mental veya Davranışsal Sendromlar (6E61 / 6E62).',
    references: ['ILAE Commission on Neuropsychobiology Consensus Reports', 'Maudsley Prescribing Guidelines']
  },
  {
    id: 'pans_pandas_note',
    name: 'PANS / PANDAS (Pediatrik Akut Başlangıçlı Nöropsikiyatrik Sendrom — Kanıt Durumu)',
    category: 'Özel Klinik Tablolar / Sendromlar',
    dsmCode: 'DSM-5-TR Resmi Bağımsız Tanı Kodu Yok (Araştırma Kriterleri / Tıbbi Duruma Bağlı OKB)',
    icd11Code: '8E4A / Post-enfeksiyöz İmmün Hipotez',
    summary:
      'Çocuklukta Grup A Streptokok (PANDAS) veya diğer enfeksiyöz/immün tetikleyicilerle ilişkili olduğu öne sürülen "geceden sabaha" ani ve fırtınalı OKB, yeme kısıtlaması (ARFID) ve tik/regresyon başlangıcı hipotezi; bilimsel kanıtlar halen tartışmalıdır.',
    durationRequired: 'Aniden ("dramatik/akut") ortaya çıkan ağır OKB veya yeme reddi + ≥2 ek nöropsikiyatrik bulgu (anksiyete, duygulanım oynaklığı, motor regresyon, enürezis).',
    coreCriteria: [
      'Aniden ve belirgin şiddette başlayan OKB veya ciddi kısıtlı gıda alımı.',
      'Eşzamanlı en az 2 ek nöropsikiyatrik belirti (ayrılık kaygısı, duyusal/motor anormallikler, uyku bozukluğu, davranışsal regresyon, okul başarısında ani çöküş).'
    ],
    exclusions: ['Sydenham koresi, SLE, otoimmün ensefalit ve klasik çocukluk çağı OKB/Tourette başlangıcı dikkatle dışlanmalıdır.'],
    subtypesOrSpecifiers: ['Bilimsel Kanıt & Kısıtlılık Uyarısı: DSM-5-TR ve ICD-11 bağımsız tanı olarak kabul etmemiştir'],
    differentialDiagnosis: [
      {
        condition: 'Klasik Pediatrik OKB / Sydenham Koresi / Otoimmün Ensefalit',
        distinguishingFeatures: 'Sydenham koresi kesin post-streptokokal romatizmal hastalıktır ve kanıtlanmış penisilin profilaksisi gerektirir; buna karşın genel PANS/PANDAS olgularında rutin uzun süreli antibiyotik veya IVIG kullanımına dair yüksek kaliteli RKÇ kanıtları çelişkili ve yetersizdir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Standart kanıta dayalı OKB tedavisi — Maruz Bırakma ve Tepkiyi Önleme (ERP) BDT ve gerektiğinde pediatrik SSRI (düşük doz başlangıç + yavaş titrasyon) birinci basamaktır (AAP 2024/2025 & Swedo/PANS Konsensüs tartışmaları).',
        levelOfEvidence: 'Birinci Basamak Standart OKB Bakımı'
      },
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'KANIT DÜZEYİ NOTU: Yalnızca kültürle kanıtlanmış aktif Grup A Streptokok enfeksiyonu varsa standart kısa süreli antibiyotik tedavisi uygulanır; kültür negatif olgularda uzun süreli profilaktik antibiyotik, IVIG veya plazmaferez rutin klinik bakım olarak KANITLANMAMIŞTIR ve yalnızca uzmanlaşmış immünoloji/nöroloji kurullarında veya klinik çalışmalarda değerlendirilir.',
        levelOfEvidence: 'Tartışmalı / Araştırma Düzeyi (AAP Clinical Report 2025)'
      }
    ],
    clinicalPearls: [
      'Ailelere bilimsel dürüstlükle yaklaşılmalıdır: Çocuğun mevcut OKB/tik belirtileri için kanıta dayalı BDT-ERP ve güvenli ilaç tedavisi geciktirilmeden başlatılmalı, kanıtlanmamış invaziv immün müdahalelerin riskleri açıkça paylaşılmalıdır.'
    ],
    dsm5TrNotes: 'DSM-5-TR\'de ayrı bir PANS/PANDAS tanı kategorisi bulunmamaktadır.',
    icd11Notes: 'ICD-11 bağımsız PANS/PANDAS kodu içermez; saptanmış otoimmün ensefalit/Sydenham tabloları ayrı tıbbi kodlarla izlenir.',
    regulatoryStatusNote: 'İmmünomodülatör tedaviler (IVIG/plazmaferez/profilaktik antibiyotik) standart ruhsatlı PANS endikasyonu değildir; AAP 2025 klinik raporu sıkı bilimsel ihtiyat çağrısı yapmaktadır.',
    references: ['American Academy of Pediatrics (AAP) Clinical Report on PANS/PANDAS (Pediatrics 2025)', 'Swedo SE et al. PANS Consensus Criteria']
  },
  {
    id: 'sexual_dysfunctions_overview',
    name: 'Cinsel İşlev Bozuklukları (Erektil, Arzu/Uyarılma, Orgazm, Ağrı)',
    category: 'Cinsel Sağlık ve Perinatal Psikiyatri',
    dsmCode: 'F52.x (302.71–302.76)',
    icd11Code: 'HA00–HA20 (ICD-11 Bölüm 17 Cinsel Sağlık)',
    summary:
      'Cinsel yanıt döngüsünün arzu, uyarılma, orgazm veya cinsel ağrı evrelerinden birinde ≥6 ay süren ve kişide klinik sıkıntı yaratan bozulma (organik, vasküler, endokrin ve psikotrop ilaç yan etkileri dışlandıktan sonra).',
    durationRequired: '≥6 ay (ilaç/madde ilişkili işlev bozukluğu hariç) ve ilişkilerin neredeyse tamamında (%75-100) görülmesi + klinik sıkıntı.',
    coreCriteria: [
      'Başlıca sendromlar: Erkekte Hipoaktif Cinsel İstek Bozukluğu (F52.0 / HA00), Kadında Cinsel İlgi/Uyarılma Bozukluğu (F52.22 / HA01), Erektil Bozukluk (F52.21 / HA01), Geç Boşalma (F52.32), Erken Boşalma (F52.4 / HA03), Kadında Orgazm Bozukluğu (F52.31), Genitopelvik Ağrı/Penetrasyon Bozukluğu (F52.6 / HA20).',
      'Klinik açıdan belirgin bireysel sıkıntı (distress) şarttır.'
    ],
    exclusions: [
      'Ağır ilişki çatışması, partner şiddeti, hipogonadizm/prolaktinoma/diyabet/vasküler hastalık veya SSRI/SNRI/antipsikotik/antihipertansif ilaç yan etkisi doğrudan sorumluysa primer psikojenik tanı konulmaz!'
    ],
    subtypesOrSpecifiers: ['Yaşam Boyu vs Edinsel', 'Yaygın vs Durumsal', 'Hafif / Orta / Ağır'],
    differentialDiagnosis: [
      {
        condition: 'Psikotrop İlaç Kaynaklı Cinsel İşlev Bozukluğu vs Vasküler/Endokrin',
        distinguishingFeatures: 'Sabah ereksiyonlarının korunması ve durumsal performans kaygısı psikojenik/ilaç etiyolojisini; sabah ereksiyonlarının kaybı, diyabet/sigara ve pelvik ağrı organik incelemeyi gerektirir.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Duyusal Odaklanma (Sensate Focus), BDT, performans kaygısının azaltılması ve çift cinsel terapisi + vajinismusta pelvik taban fizyoterapisi ve dereceli dilatasyon.',
        levelOfEvidence: 'Birinci Basamak Terapi (ISSWSH / AUA / EAU)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Erektil Bozuklukta PDE-5 inhibitörleri (sildenafil, tadalafil — NİTRATLARLA KONTRENDİKE!); Erken Boşalmada dur-başlat/sıkma teknikleri + dapoksetin veya günlük düşük doz SSRI; SSRI kaynaklı cinsel yan etkide bupropion/vortioksetin/mirtazapin değişimi.',
        levelOfEvidence: 'EAU / AUA / ISSM Kılavuzları'
      }
    ],
    clinicalPearls: [
      'Psikiyatri pratiğinde cinsel işlev sorgulanmadıkça hastalar antidepresanlarını gizlice bırakır — başlangıçta ve takipte cinsel yan etkiyi doğrudan sormak tedavi uyumunu katlar.'
    ],
    dsm5TrNotes: 'DSM-5-TR en az 6 ay süre ve klinik sıkıntı koşulunu standartlaştırır.',
    icd11Notes: 'ICD-11 cinsel işlev bozukluklarını psikiyatrik damgalanmayı önlemek için Bölüm 17 "Cinsel Sağlıkla İlişkili Durumlar" (HA00-HA20) altına taşımıştır.',
    references: ['ICD-11 Chapter 17 (HA00–HA20)', 'EAU Guidelines on Sexual and Reproductive Health', 'DSM-5-TR']
  },
  {
    id: 'paraphilic_disorders_overview',
    name: 'Parafilik Bozukluklar (Klinik Değerlendirme ve Hukuki Çerçeve)',
    category: 'Cinsel Sağlık ve Perinatal Psikiyatri',
    dsmCode: '302.x (F65.x)',
    icd11Code: '6D30–6D3Z',
    summary:
      'Atipik cinsel ilginin (parafili) tek başına değil, EN AZ 6 AY boyunca kişide yoğun sıkıntı/işlev bozukluğu yaratması VEYA rızası olmayan/zarar görecek kişilere (çocuklar dahil) yönelik eylem ya da zarar riski doğurması halinde tanı konulan bozukluk grubu.',
    durationRequired: '≥6 ay yineleyici, yoğun cinsel uyarıcı fanteziler, dürtüler veya davranışlar.',
    coreCriteria: [
      'Kriter A: ≥6 ay süreyle rızasız kişileri veya zarar görmeyi içeren atipik cinsel uyarılma örüntüsü (röntgencilik, teşhircilik, sürtünmecilik, pedofilik, cinsel mazoşizm/sadizm, frotörlük).',
      'Kriter B: Kişi bu dürtüleri rızası olmayan bir kişiye karşı EYLEME DÖKMÜŞTÜR veya bu dürtüler kişide belirgin sıkıntı/işlev kaybı yaratmaktadır.'
    ],
    exclusions: [
      'Rıza gösteren erişkinler arasındaki zararsız atipik cinsel ilgi (parafili) tek başına ve sıkıntı/zarar yoksa PSİKİYATRİK BOZUKLUK DEĞİLDİR; manik disinhibisyon, frontal demans veya anti-Parkinson dopamin agonistlerine bağlı hiperseksüalite ekarte edilmelidir.'
    ],
    subtypesOrSpecifiers: ['Teşhircilik (6D30)', 'Röntgencilik (6D31)', 'Pedofilik Bozukluk (6D32)', 'Zorlayıcı Cinsel Sadizm (6D33)', 'Frotörizm (6D34)'],
    differentialDiagnosis: [
      {
        condition: 'Parafili (Tanı Değil) vs Parafilik Bozukluk vs OKB Saldırgan/Cinsel İntrüzyonları',
        distinguishingFeatures: 'OKB hastalarındaki istenmeyen pedofilik/cinsel obsesyonlar "ego-distoniktir" (kişiyi dehşete düşürür, kişi tiksinir ve eyleme dökmez); parafilide ise fantezi ego-sintonik cinsel uyarılma kaynağıdır!'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Nüks önleme ve bilişsel çarpıtmaları hedefleyen uzmanlaşmış BDT, empati/dürtü yönetimi ve sıkı yasal-etik risk değerlendirmesi (WFSBP 2020).',
        levelOfEvidence: 'Birinci Basamak WFSBP Kılavuzu'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'WFSBP 2020 kademeli yaklaşımı: Yüksek kompulsif cinsel dürtüde yüksek doz SSRI (ör. fluoksetin/sertralin — off-label); yüksek zarar verme/tekrar riski taşıyan ağır olgularda endokrinolojik değerlendirme ile antiandrojenler (siproteron asetat / medroksiprogesteron) veya GnRH agonistleri (triptorelin/löprolid — kalıcı adli/tıbbi izlem altında).',
        levelOfEvidence: 'WFSBP 2020 Parafilik Bozukluk Kılavuzu'
      }
    ],
    clinicalPearls: [
      'AYIRICI TANI İNCİSİ: Kliniğe "çocuğa ya da bir yakınına zarar verme korkusu"yla ağlayarak başvuran hastaların çok önemli bir kısmı aslında pedofili değil, zarar verme obsesyonlu OKB (POCD) veya postpartum OKB hastasıdır — ikisinin karıştırılması hastaya yıkıcı zarar verir!'
    ],
    dsm5TrNotes: 'Parafili (zararsız atipik ilgi) ile Parafilik Bozukluk (zarar veya sıkıntı) ayrımını netleştirir.',
    icd11Notes: 'ICD-11 (6D30-6D3Z) rızasız kişileri veya rıza verme ehliyeti olmayanları kapsayan örüntüleri "Parafilik Bozukluklar" olarak sınıflar.',
    references: ['Thibaut F et al. WFSBP 2020 Guidelines for Biological Treatment of Paraphilic Disorders (World J Biol Psychiatry)']
  },
  {
    id: 'gender_incongruence',
    name: 'Cinsiyet Hoşnutsuzluğu (DSM-5-TR) / Cinsiyet Uyumsuzluğu (ICD-11)',
    category: 'Cinsel Sağlık ve Perinatal Psikiyatri',
    dsmCode: '302.85 (F64.0 Ergen/Erişkin) | 302.6 (F64.2 Çocuk)',
    icd11Code: 'HA60 (Ergen/Erişkin HA60 | Çocukluk HA61 — ICD-11 Bölüm 17)',
    summary:
      'Bireyin deneyimlediği/ifade ettiği cinsiyet ile doğumda atanan cinsiyet arasında en az 6 ay süren belirgin uyumsuzluk (ICD-11\'de bu durum ruhsal bozukluklar bölümünden çıkarılarak Cinsel Sağlık bölümüne taşınmıştır; klinik odak eşlik eden distres/azınlık stresi ve güvenli multidisipliner bakımdır).',
    durationRequired: '≥6 ay belirgin uyumsuzluk ve (DSM-5-TR için) klinik olarak anlamlı sıkıntı (hoşnutsuzluk/distres).',
    coreCriteria: [
      'Deneyimlenen/ifade edilen cinsiyet ile atanan cinsiyet arasında belirgin ve sürekli uyumsuzluk (en az 6 ay).',
      'DSM-5-TR tanı için ek olarak klinik açıdan belirgin sıkıntı (gender dysphoria) veya sosyal/mesleki bozulma arar; ICD-11 ise "Cinsiyet Uyumsuzluğu"nu (HA60) damgalamayı azaltmak için psikiyatrik bozukluk saymaz.'
    ],
    exclusions: ['Psikozdaki geçici kimlik sanrılarından ve yalnızca kültürel cinsiyet rolü uyumsuzluğundan ayırt edilmelidir.'],
    subtypesOrSpecifiers: ['Çocukluk Çağı vs Ergenlik/Erişkinlik', 'Gelişimsel Cinsiyet Farklılığı (DSD) ile / olmaksızın'],
    differentialDiagnosis: [
      {
        condition: 'Beden Algı Bozukluğu (BDD) / Psikotik Kimlik Sanrısı / OKB',
        distinguishingFeatures: 'BDD\'de kişi belirli bir vücut kusuruna odaklanır ve cinsiyet kimliği tutarlıdır; OKB\'de kimliğe dair ego-distonik şüphe obsesyonları bulunur.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'Yargılayıcı olmayan, destekleyici ve ruh sağlığını koruyucu bakım (azınlık stresi, anksiyete/depresyon taraması, aile desteği); bilimsel konsensüs "dönüşüm/onarım terapileri"nin etkisiz ve psikolojik olarak zararlı olduğunu ortaya koymaktadır.',
        levelOfEvidence: 'APA / WPATH SOC-8 / TPD Etik İlkesi'
      },
      {
        category: 'Biyolojik / Diğer',
        recommendation: 'Tıbbi cinsiyet uyum süreçleri (endokrinoloji/cerrahi) ülke mevzuatına, erişkin/pediatrik yaş düzenlemelerine (Cass Review 2024 İngiltere ve güncel ulusal düzenlemeler uyarınca pediatrik kararlarda uzun dönem kanıt ve multidisipliner kurul değerlendirmesi) ve tam bilgilendirilmiş onama tabidir.',
        levelOfEvidence: 'Multidisipliner Bakım / Bölgesel Mevzuata Tabi'
      }
    ],
    clinicalPearls: [
      'Cinsiyet çeşitliliği kendi başına patoloji değildir; klinik psikiyatrik bakımın amacı yargısız değerlendirme, komorbid depresyon/özkıyım riskini koruma ve bilimsel/yasal çerçevede rehberliktir.'
    ],
    dsm5TrNotes: 'DSM-5-TR "hoşnutsuzluk/distres" odaklı sınıflandırmayı korur.',
    icd11Notes: 'ICD-11 HA60/HA61 kodlarıyla Böl. 6 Ruhsal Bozukluklardan çıkarılarak Böl. 17 Cinsel Sağlıkla İlişkili Durumlara aktarılmıştır.',
    regulatoryStatusNote: 'Ergenlerde tıbbi müdahale erişimi ve endokrin protokolleri (ör. Cass Review sonrası UK NHS düzenlemeleri, TİTCK/ulusal mevzuat) yetki alanına göre değişmektedir.',
    references: ['WHO ICD-11 HA60', 'APA Guidelines for Psychological Practice with Transgender and Gender Nonconforming People', 'The Cass Review (UK 2024)']
  },
  {
    id: 'peripartum_anxiety_ocd',
    name: 'Peripartum Anksiyete ve Perinatal OKB',
    category: 'Cinsel Sağlık ve Perinatal Psikiyatri',
    dsmCode: '300.02 / 300.3 (F41.x / F42.x — Peripartum Bağlam)',
    icd11Code: '6E20 (ICD-11 Gebelik/Lohusalık İlişkili Ruhsal Bozukluk, Psikozsuz)',
    summary:
      'Gebelikte veya doğum sonrası dönemde ortaya çıkan şiddetli kaygı, panik ve özellikle bebeğe zarar vermeye dair istenmeyen, korkutucu ve EGO-DİSTONİK takıntılar (Perinatal OKB); postpartum psikozdan ayrımı acil ve hayati önem taşır!',
    durationRequired: 'Gebelikte veya doğum sonrası 12 ay içinde klinik açıdan sıkıntı verici anksiyete veya zaman alıcı/yıkıcı takıntılar.',
    coreCriteria: [
      'Perinatal dönemde aşırı felaketleştirme, bebek güvenliği üzerine kontrol edilemeyen endişe, panik ataklar veya bebeğe kaza/kasıtla zarar verme içerikli istenmeyen zihinsel görüntüler/dürtüler (intruzyonlar).',
      'KRİTİK AYIRICI ÖZELLİK (Perinatal OKB): Anne bu düşüncelerden DEHŞET ve SUÇLULUK duyar, bebeği korumak için kesici aletleri kaldırır/kaçınır ve düşünceleri EGO-DİSTONİK olup gerçeklik testi TAMDIR!'
    ],
    exclusions: [
      'MUTLAKA POSTPARTUM PSİKOZDAN AYRILMALIDIR: Postpartum psikozda anne düşünceleri ego-sintonik/sanrısal olarak doğru bulabilir ("bebeği kurtarmam gerek"), konfüzyon/uykusuzluk/mani eşlik eder ve bebeğe gerçek zarar riski acildir!'
    ],
    subtypesOrSpecifiers: ['Bebeğe Zarar Verme İntruzyonlu Perinatal OKB', 'Gebelik / Doğum Sonrası Panik & YAB'],
    differentialDiagnosis: [
      {
        condition: 'Postpartum Psikoz (6E21 — Psikiyatrik Acil)',
        distinguishingFeatures: 'OKB\'de: İçgörü SAĞLAM, korku/tiksinme var, zarar verme riski çok düşük, koruyucu kaçınma var. Psikozda: İçgörü BOZUK, sanrı/halüsinasyon ve şaşkınlık/konfüzyon var, anne-bebek ayırımı ve acil yatış gerekir!'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psikoterapi',
        recommendation: 'ACOG CPG No. 5 (2023): Psikoeğitim ("istenmeyen intrüzif düşünceler yeni ebeveynlerin %50-80\'inde görülebilir, istek anlamına gelmez") + BDT ve Maruz Bırakma/Tepki Önleme (ERP) tüm hafif-orta olgularda birinci basamaktır.',
        levelOfEvidence: 'Birinci Basamak Kılavuz Önerisi (ACOG 2023)'
      },
      {
        category: 'Farmakoterapi',
        recommendation: 'Orta-ağır veya terapiye yanıtsız olgularda bireysel yarar-riskle SSRI (emzirmede düşük geçişli Sertralin sık seçilir; gebelikte önceden yanıtlı SSRI sürdürülebilir). Benzodiazepinler kısa acil köprüleme dışında gebelik/laktasyonda kaçınılır.',
        levelOfEvidence: 'ACOG CPG No. 5 / NICE CG192'
      }
    ],
    clinicalPearls: [
      'KLINİK ALTIN KURAL: "Bebeğimi düşürmekten ya da bıçakla zarar vermekten çok korkuyorum, ağlıyorum" diyen ve içgörüsü tam bir anne büyük olasılıkla Postpartum Psikoz değil Perinatal OKB\'dir; yanlış yere psikoz damgasıyla anneden bebeği koparmak büyük travma yaratır — yine de konfüzyon, sanrı ve bipolar öyküsü titizlikle dışlanmalıdır!'
    ],
    dsm5TrNotes: 'Perinatal OKB sıklıkla tanı atlanır çünkü anneler "kötü anne" sayılma korkusuyla düşüncelerini gizler; klinisyen normalleştirici açık uçlu sorular sormalıdır.',
    icd11Notes: 'ICD-11 (6E20) psikotik belirtisiz perinatal ruhsal bozukluklar içinde sınıflar.',
    references: ['ACOG Clinical Practice Guideline No. 5 (2023)', 'NICE CG192: Antenatal and Postnatal Mental Health', 'Fairbrother N et al. Perinatal OCD Reviews']
  },
  {
    id: 'hyperprolactinemia_iatrogenic',
    name: 'İyatrojenik Psikotrop İlişkili Cinsel İşlev Bozukluğu ve Hiperprolaktinemi',
    category: 'Cinsel Sağlık ve Perinatal Psikiyatri',
    dsmCode: '302.7x / İlaç Yan Etkisi (F52.x / T50.905 / E22.1)',
    icd11Code: 'HA00–HA02 (Madde/İlaç İlişkili) + 5A60.2',
    summary:
      'SSRI/SNRI (ve klomipramin) kullanımına bağlı yüksek oranlı libido kaybı, erektil güçlük ve anorgazmi/geç boşalma ile D2 reseptör antagonisti antipsikotiklere (risperidon, paliperidon, amisülpirid, 1. kuşak) bağlı hiperprolaktinemi, galaktore, amenore ve uzun vadeli osteoporoz riski.',
    durationRequired: 'İlaç başlangıcı veya doz artışıyla zamansal ilişki (nadir olgularda SSRI kesimi sonrası da sürebilen PSSD bildirilmektedir).',
    coreCriteria: [
      'Serotonerjik antidepresan (5-HT2A/2C uyarısı) veya D2 bloker antipsikotik başlanması sonrası yeni ortaya çıkan libido düşüşü, orgazm/ejakülasyon gecikmesi, erektil disfonksiyon ya da amenore/galaktore/jinekomasti.',
      'Prolaktin yüksekliği (>25 ng/mL; >100-200 ng/mL ise hipofiz adenomu dışlaması gerekir!).'
    ],
    exclusions: ['Prolaktinoma (hipofiz mikroadenomu/makroadenomu), gebelik, birincil hipotiroidizm ve kronik böbrek yetmezliği mutlaka ekarte edilmelidir.'],
    subtypesOrSpecifiers: ['SSRI/SNRI İlişkili Cinsel Disfonksiyon', 'Antipsikotik Hiperprolaktinemisi', 'PSSD (Post-SSRI Sexual Dysfunction — nadir/uzamış bildirimler)'],
    differentialDiagnosis: [
      {
        condition: 'Depresyonun Kendisine Bağlı Anhedoni vs Prolaktinoma',
        distinguishingFeatures: 'İlaçla duygudurum düzeldiği halde cinsel işlev bozulmuşsa ilaç etiyolojisi güçlüdür; prolaktin >100-150 ng/mL ve görme alanı daralması varsa hipofiz MR zorunludur.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Farmakoterapi',
        recommendation: 'SSRI Cinsel Disfonksiyonunda (Maudsley): (1) Doz azaltımı uygunsa denenir; (2) Cinsel yan etkisi düşük antidepresana (Bupropion, Mirtazapin, Vortioksetin, Agomelatin) geçiş; (3) Ek tedavi (Bupropion eklenmesi veya erkekte/seçilmiş olguda PDE-5 inhibitörü). Hiperprolaktinemide: Prolaktin-nötr bir antipsikotiğe geçiş (Aripiprazol, Ketiyapin, Olanzapin) veya uzman kontrolünde düşük doz Aripiprazol (2.5-5 mg/gün) eklenmesi.',
        levelOfEvidence: 'Maudsley 14. Baskı / APA / NICE CG178'
      }
    ],
    clinicalPearls: [
      'Prolaktin yüksekliği yalnızca cinsel sorun değil, östrojen/testosteronu baskılayarak yıllar içinde sessiz OSTEOPENİ/OSTEOPOROZ ve kemik kırığı riskini artırır.',
      'EMA PRAC ve bazı düzenleyici kurumlar nadir olmakla birlikte SSRI/SNRI kesildikten sonra da sürebilen kalıcı cinsel disfonksiyon (PSSD) riskini ürün bilgilerine eklemiştir — hastalar tedavi öncesi orantılı biçimde bilgilendirilmelidir.'
    ],
    dsm5TrNotes: 'DSM-5-TR Madde/İlaç İlişkili Cinsel İşlev Bozukluğu altında kodlanır.',
    icd11Notes: 'ICD-11 Bölüm 17 altında ilaç/madde ilişkili cinsel işlev bozukluğu.',
    regulatoryStatusNote: 'EMA PRAC (2019), SSRI/SNRI ürün bilgilerine nadir "kesim sonrası devam eden cinsel işlev bozukluğu (PSSD)" uyarısının eklenmesini talep etmiştir.',
    references: ['Maudsley Prescribing Guidelines 14th Ed.', 'EMA PRAC PSSD Recommendation (2019)', 'Healy D et al. / NICE CG178 Prolactin Guidance']
  }
];
