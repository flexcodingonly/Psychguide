export interface AntipsychoticEquivalence {
  genericName: string;
  chlorpromazineEq: number; // mg approximately equivalent to Chlorpromazine 100 mg (Gardner 2010 / consensus ranges)
  olanzapineEq: number;     // mg approximately equivalent to Olanzapine 5 mg (Leucht DDD / minimum effective / S3 consensus)
  sedation: 'Çok Yüksek' | 'Yüksek' | 'Orta' | 'Düşük' | 'Çok Düşük' | 'Very High' | 'High' | 'Moderate' | 'Low' | 'Very Low';
  epsRisk: 'Çok Yüksek' | 'Yüksek' | 'Orta' | 'Düşük' | 'Çok Düşük' | 'Very High' | 'High' | 'Moderate' | 'Low' | 'Very Low';
  metabolicRisk: 'Çok Yüksek' | 'Yüksek' | 'Orta' | 'Düşük' | 'Çok Düşük' | 'Very High' | 'High' | 'Moderate' | 'Low' | 'Very Low';
  prolactinElevation: 'Çok Yüksek' | 'Yüksek' | 'Orta' | 'Düşük' | 'Çok Düşük' | 'Düşürür (Agonist)' | 'Very High' | 'High' | 'Moderate' | 'Low' | 'Very Low' | 'Lowers (Partial Agonist)';
}

export const ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID = {
  cpz: 100,
  haloperidol: 2,
  olanzapine: 5,
  risperidone: 2,
  quetiapine: 75,
  aripiprazole: 7.5,
  clozapine: 50,
  paliperidone: 2,
  ziprasidone: 60,
  amisulpride: 100
} as const;

export const ANTIPSYCHOTIC_EQUIVALENCE_DATA: AntipsychoticEquivalence[] = [
  {
    genericName: 'Klorpromazin (Referans)',
    chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.cpz,
    olanzapineEq: 150,
    sedation: 'Çok Yüksek',
    epsRisk: 'Orta',
    metabolicRisk: 'Yüksek',
    prolactinElevation: 'Orta'
  },
  {
    genericName: 'Haloperidol',
    chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.haloperidol,
    olanzapineEq: 2.5,
    sedation: 'Düşük',
    epsRisk: 'Çok Yüksek',
    metabolicRisk: 'Düşük',
    prolactinElevation: 'Yüksek'
  },
  {
    genericName: 'Olanzapin',
    chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.olanzapine,
    olanzapineEq: 5,
    sedation: 'Yüksek',
    epsRisk: 'Düşük',
    metabolicRisk: 'Çok Yüksek',
    prolactinElevation: 'Düşük'
  },
  {
    genericName: 'Risperidon',
    chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.risperidone,
    olanzapineEq: 2,
    sedation: 'Orta',
    epsRisk: 'Yüksek',
    metabolicRisk: 'Orta',
    prolactinElevation: 'Çok Yüksek'
  },
  {
    genericName: 'Ketiapin',
    chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.quetiapine,
    olanzapineEq: 150,
    sedation: 'Çok Yüksek',
    epsRisk: 'Çok Düşük',
    metabolicRisk: 'Yüksek',
    prolactinElevation: 'Çok Düşük'
  },
  {
    genericName: 'Aripiprazol',
    chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.aripiprazole,
    olanzapineEq: 7.5,
    sedation: 'Düşük',
    epsRisk: 'Düşük',
    metabolicRisk: 'Düşük',
    prolactinElevation: 'Düşürür (Agonist)'
  },
  {
    genericName: 'Klozapin',
    chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.clozapine,
    olanzapineEq: 150,
    sedation: 'Çok Yüksek',
    epsRisk: 'Çok Düşük',
    metabolicRisk: 'Çok Yüksek',
    prolactinElevation: 'Çok Düşük'
  },
  {
    genericName: 'Paliperidon',
    chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.paliperidone,
    olanzapineEq: 3,
    sedation: 'Düşük',
    epsRisk: 'Orta',
    metabolicRisk: 'Orta',
    prolactinElevation: 'Çok Yüksek'
  },
  {
    genericName: 'Ziprasidon',
    chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.ziprasidone,
    olanzapineEq: 60,
    sedation: 'Orta',
    epsRisk: 'Orta',
    metabolicRisk: 'Düşük',
    prolactinElevation: 'Orta'
  },
  {
    genericName: 'Amisülprid',
    chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.amisulpride,
    olanzapineEq: 200,
    sedation: 'Düşük',
    epsRisk: 'Orta',
    metabolicRisk: 'Düşük',
    prolactinElevation: 'Çok Yüksek'
  }
];

export interface EmergencyDifferentialRow {
  feature: string;
  serotoninSyndrome: string;
  nms: string;
  anticholinergicToxicity: string;
  malignantHyperthermia: string;
}

export const EMERGENCY_DIFFERENTIAL_DATA: EmergencyDifferentialRow[] = [
  {
    feature: 'Tetikleyici Ajanlar',
    serotoninSyndrome: 'SSRI, SNRI, MAOI, Tramadol, Triptanlar, Linezolid, IV Metilen Mavisi, MDMA',
    nms: 'D2 antagonistleri (Tipik & Atipik Antipsikotikler, Metoklopramid) veya Dopaminerjik ilacın (Levodopa) aniden kesilmesi',
    anticholinergicToxicity: 'Antihistaminikler, Trisiklik Antidepresanlar (TSA), Biperiden, Atropin, Skopolamin',
    malignantHyperthermia: 'Uçucu inhalasyon anestezikleri (Halotan, Sevofluran), Süksinilkolin'
  },
  {
    feature: 'Başlangıç Süresi',
    serotoninSyndrome: 'Genellikle hızlı (saatler içinde, çoğu olguda <24 saatte gelişir)',
    nms: 'Çoğunlukla subakut/yavaş (günler ila haftalar içinde)',
    anticholinergicToxicity: 'Hızlı (genellikle 1-2 saat içinde)',
    malignantHyperthermia: 'Peroperatif anında veya dakikalar/saatler içinde'
  },
  {
    feature: 'Kas Tonusu ve Nöromüsküler Bulgular',
    serotoninSyndrome: 'Alt ekstremitede belirgin KLONUS (spontan/indüklenen/oküler), hiperrefleksi, tremor (Hunter kriterleri serotonerjik maruziyet ön koşuluyla)',
    nms: 'Ağır "Kurşun Boru" (Lead-pipe) jeneralize rijidite, bradikinezi, azalmış refleksler',
    anticholinergicToxicity: 'Miyoklonus veya fasikülasyon olabilir; belirgin rijidite beklenmez',
    malignantHyperthermia: 'Şiddetli jeneralize rijidite (masseter kas spazmı dahil)'
  },
  {
    feature: 'Pupiller (Göz Bebeği)',
    serotoninSyndrome: 'Midriyatik (Genişlemiş pupil)',
    nms: 'Genellikle normal boyutta',
    anticholinergicToxicity: 'Aşırı genişlemiş ve ışığa zayıf yanıtlı midriyazis',
    malignantHyperthermia: 'Değişken / Normal'
  },
  {
    feature: 'Deri ve Mukozalar',
    serotoninSyndrome: 'AŞIRI TERLEME (Diyaforez), sıcak ve nemli cilt',
    nms: 'Soluk, terli (diyaforez) veya sıcak cilt',
    anticholinergicToxicity: 'KUPKURU CİLT VE MUKOZALAR, sıcak ve kızarık cilt',
    malignantHyperthermia: 'Siyanotik, benekli, terli veya sıcak cilt'
  },
  {
    feature: 'Barsak Sesleri',
    serotoninSyndrome: 'HİPERAKTİF barsak sesleri, ishal, karın krampları',
    nms: 'Hipoaktif veya normal barsak sesleri',
    anticholinergicToxicity: 'HİPOAKTİF VEYA KAYBOLMUŞ barsak sesleri, ileus, idrar retansiyonu',
    malignantHyperthermia: 'Hipoaktif'
  },
  {
    feature: 'Laboratuvar Bulguları',
    serotoninSyndrome: 'Hafif-orta lökositoz ve CK artışı; ağır olguda metabolik asidoz',
    nms: 'Belirgin yüksek CK (sıklıkla >1.000 U/L; tipik olarak belirgin yüksek), lökositoz, miyoglobinüri; NOT: Levenson dışlama yapmaz',
    anticholinergicToxicity: 'Genellikle normal biyokimya (ağır olgularda rabdomiyoliz; TSA alımında QRS >100 ms riski!)',
    malignantHyperthermia: 'Çok yüksek CK, hiperkalemi, ağır respiratuar ve metabolik asidoz'
  },
  {
    feature: 'Özgül Tedavi / Hastane Acil Yönetimi',
    serotoninSyndrome: 'Etken serotonerjik ilaçların derhal kesilmesi + Destekleyici bakım, soğutma ve Benzodiazepinler; orta-ağır olgularda ek olarak Siproheptadin değerlendirilir (Acil/YB)',
    nms: 'D2 blokajının derhal kesilmesi + Yoğun destek/agresif hidrasyon + seçilmiş ağır olgularda Bromokriptin veya Dantrolen + dirençlide BZD/EKT değerlendirmesi (Acil/YB)',
    anticholinergicToxicity: 'Destek bakım ve soğutma/kateterizasyon; Fizostigmin YALNIZCA hastane/acil monitörizasyonunda, TSA aşırı dozu ve QRS ≥100 ms dışlanmışsa klinik toksikoloji denetiminde düşünülür',
    malignantHyperthermia: 'DANTROLEN Sodyum IV + %100 Oksijen + Hiperventilasyon + Aktif soğutma (Ameliyathane/YB)'
  }
];

export interface AntidepressantSwitchStrategy {
  fromClass: string;
  toClass: string;
  strategy: 'Doğrudan Geçiş (Direct Switch)' | 'Çapraz Azaltma (Cross-Taper)' | 'Yıkama Süresi Gerekir (Washout)' | 'Direct Switch' | 'Cross-Taper' | 'Washout Required';
  washoutDays: number;
  instructions: string;
}

export const ANTIDEPRESSANT_SWITCH_DATA: AntidepressantSwitchStrategy[] = [
  {
    fromClass: 'SSRI (Fluoksetin hariç; örn. Sertralin, Essitalopram)',
    toClass: 'Başka bir SSRI (Fluoksetin hariç)',
    strategy: 'Doğrudan Geçiş (Direct Switch)',
    washoutDays: 0,
    instructions: 'NHS SPS ilkeleri uyarınca düşük-orta dozlarda birçok SSRI arası doğrudan ertesi gün geçiş veya kısa çapraz azaltma değerlendirilebilir; yüksek dozlarda veya paroksetin sonrası kademeli azaltma tercih edilir.'
  },
  {
    fromClass: 'SSRI (Fluoksetin hariç) veya SNRI',
    toClass: 'SNRI / SSRI (Venlafaksin, Duloksetin)',
    strategy: 'Çapraz Azaltma (Cross-Taper)',
    washoutDays: 0,
    instructions: 'Genellikle ilacın yarı ömrüne ve bireysel kesilme riskine göre (paroksetin/venlafaksinde daha yavaş, haftalar içinde) azaltılırken yeni ilaç düşük dozdan başlanır ve serotonerjik yük yakından izlenir.'
  },
  {
    fromClass: 'Fluoksetin',
    toClass: 'Diğer SSRI / SNRI / TSA / Çoğu Antidepresan',
    strategy: 'Yıkama Süresi Gerekir (Washout)',
    washoutDays: 4,
    instructions: 'NHS SPS Uyarısı: Fluoksetin kesildiği gün yeni ilaç doğrudan başlanmaz! Fluoksetin durdurulur, en az 4-7 gün ara verilir ve ardından yeni ilaca en düşük dozdan başlanır. Aktif metabolit norfluoksetinin 5-6 hafta kanda kalacağı ve güçlü CYP2D6 inhibisyonu (ör. vortioksetin maks 10 mg/gün, TSA düzey artışı) unutulmamalıdır.'
  },
  {
    fromClass: 'Herhangi bir SSRI / SNRI / Klomipramin (Fluoksetin hariç)',
    toClass: 'Geri Dönüşümsüz MAOI (Tranilsipromin / Fenelzin)',
    strategy: 'Yıkama Süresi Gerekir (Washout)',
    washoutDays: 14,
    instructions: 'ÖLÜMCÜL SEROTONİN SENDROMUNU ÖNLEMEK İÇİN: Standart SSRI/SNRI/klomipramin sonrası en az 14 GÜN (5 yarı ömür; vortioksetin ~14 gün) tam yıkanma şarttır. FLUOKSETİN sonrası bu süre EN AZ 5-6 HAFTA (35-42 gün) olmalıdır!'
  },
  {
    fromClass: 'SSRI / SNRI (Fluoksetin hariç)',
    toClass: 'RIMA (Moklobemid - Reversibl MAO-A İnhibitörü)',
    strategy: 'Yıkama Süresi Gerekir (Washout)',
    washoutDays: 7,
    instructions: 'Önceki antidepresan azaltılarak kesildikten sonra 5 yarı ömrü kadar (genellikle 4-7 gün; fluoksetin sonrası mutlaka ≥5 hafta!) tam ilaçsız bekleme sonrası moklobemid başlanır.'
  },
  {
    fromClass: 'MAOI (Geri dönüşümsüz vs RIMA Moklobemid)',
    toClass: 'SSRI / SNRI / TSA',
    strategy: 'Yıkama Süresi Gerekir (Washout)',
    washoutDays: 14,
    instructions: 'Geri dönüşümsüz MAOI\'larda enzim yeniden sentezi için EN AZ 14 GÜN; reversibl Moklobemid kesildikten sonra ise genellikle 24-48 saat yıkanma süresi beklenir.'
  },
  {
    fromClass: 'SSRI (Paroksetin/Fluoksetin hariç) veya SNRI',
    toClass: 'Vortioksetin',
    strategy: 'Çapraz Azaltma (Cross-Taper)',
    washoutDays: 0,
    instructions: 'Doğrudan geçiş veya çapraz azaltma ajana ve doza göre bireyselleştirilir. Fluoksetin sonrası 4-7 gün ara ve norfluoksetin/paroksetin CYP2D6 inhibisyonu nedeniyle vortioksetin maks 10 mg/gün sınırı gözetilmelidir.'
  },
  {
    fromClass: 'SSRI / SNRI / Klomipramin / MAOI',
    toClass: 'Linezolid veya İntravenöz Metilen Mavisi (Reversibl Non-selektif MAOI)',
    strategy: 'Yıkama Süresi Gerekir (Washout)',
    washoutDays: 14,
    instructions: 'ACİL/YOĞUN BAKIM UYARISI: Linezolid ve IV metilen mavisi reversibl MAOI özelliği taşıdığından serotonerjik antidepresanlarla birlikte serotonin sendromu riski taşır; acil yaşamı tehdit eden enfeksiyon/methemoglobinemi dışı durumlarda 14 gün (fluoksetin sonrası 5 hafta) yıkanma gerekir; acil endikasyonda antidepresan kesilir, yoğun bakımda yakın serotonin toksisitesi monitörizasyonu altında kullanılır ve linezolid/metilen mavisi bitiminden ≥24 saat sonra (fluoksetin hariç) antidepresana dönülür.'
  },
  {
    fromClass: 'Uzun Süreli Antidepresan (özellikle Paroksetin, Venlafaksin, Duloksetin)',
    toClass: 'İlaçsız Bırakma — Hiperbolik Azaltım (Maudsley 2024 / NICE NG222)',
    strategy: 'Çapraz Azaltma (Cross-Taper)',
    washoutDays: 0,
    instructions: 'Maudsley Deprescribing Guidelines (Horowitz & Taylor, 2024) ve NICE NG222 uyarınca SERT/NET reseptör doluluğu hiperboliktir: doğrusal mg azaltımı düşük dozlarda ani reseptör düşüşüne yol açar. Uzun süreli kullanıcılarda mevcut dozun %10-%25\'i oranında orantılı (hiperbolik) adımlarla ve düşük dozlarda sıvı/mikro-doz basamaklarıyla haftalar-aylar içinde kesim planlanır; kesilme belirtileri nüksle karıştırılmamalıdır.'
  }
];

export interface BenzodiazepineEquivalence {
  name: string;
  equivalentDose: number; // mg approximately equivalent to Diazepam 10 mg (Ashton Manual)
  halfLifeHours: string;
  onset: 'Çok Hızlı' | 'Hızlı' | 'Orta' | 'Yavaş' | 'Very Rapid' | 'Rapid' | 'Intermediate' | 'Slow';
  activeMetabolite: boolean;
  clinicalUse: string;
}

export const BENZODIAZEPINE_DATA: BenzodiazepineEquivalence[] = [
  {
    name: 'Diazepam (Diazem)',
    equivalentDose: 10,
    halfLifeHours: '20 - 100+ saat (nordiazepam metabolitiyle)',
    onset: 'Hızlı',
    activeMetabolite: true,
    clinicalUse: 'Alkol yoksunluğu, status epileptikus ve diğer benzodiazepinlerin kademeli kesilmesinde (Ashton yaklaşık referans ajanı; ileri karaciğer yetmezliği ve yaşlıda birikim riskine dikkat).'
  },
  {
    name: 'Alprazolam (Xanax)',
    equivalentDose: 0.5,
    halfLifeHours: '11 - 15 saat',
    onset: 'Çok Hızlı',
    activeMetabolite: false,
    clinicalUse: 'Yaklaşık Ashton oranı 0.5 mg ≈ 10 mg diazepam (literatür aralığı 10-20x). Kısa yarı ömür nedeniyle dozlar arası rebound anksiyete ve kesilme belirtisi yüksektir.'
  },
  {
    name: 'Lorazepam (Ativan)',
    equivalentDose: 1,
    halfLifeHours: '10 - 20 saat',
    onset: 'Orta',
    activeMetabolite: false,
    clinicalUse: 'Yaklaşık Ashton oranı 1 mg ≈ 10 mg diazepam (literatür aralığı 5-10x). Direkt glukuronidasyonla atıldığından karaciğer yetmezliğinde ve yaşlıda ("LOT" grubu) görece tercih edilir.'
  },
  {
    name: 'Klonazepam (Rivotril)',
    equivalentDose: 0.5,
    halfLifeHours: '30 - 40 saat',
    onset: 'Orta',
    activeMetabolite: false,
    clinicalUse: 'Yaklaşık Ashton oranı 0.5 mg ≈ 10 mg diazepam (literatür aralığı 10-20x). Uzun yarı ömürlüdür; ASAM 2025 uyarınca uzun süreli kullanımda çok yavaş (her 2-4 haftada %5-10) azaltım planlanmalıdır.'
  }
];

export const CLOZAPINE_ANC_PROTOCOL = {
  title: 'Klozapin Mutlak Nötrofil Sayısı (ANC / ANS) İzlem Protokolü',
  summary:
    'ABD FDA 13 Haziran 2025\'te merkezi REMS sistemini kaldırmıştır; ancak kutu uyarısı ve rutin ANC izlemi sürmektedir. EMA PRAC/CHMP Eylül 2025 DHPC güncellemesi nötropeni gelişmeyen hastalarda uzun dönem test sıklığını azaltırken, TİTCK KÜB ve Birleşik Krallık MHRA yerel izlem zorunlulukları bağımsız biçimde geçerliliğini korur (kuralları tek bir evrensel tabloya birleştirmeyiniz).',
  frequency:
    'Bölgesel Ayrım — EMA Eylül 2025 DHPC (nötropeni yoksa): İlk 18 hafta haftalık → 19–52. haftalar 4 haftada bir → 2. yılda 12 haftada bir → 2 yıl sonrası yıllık | ABD FDA DailyMed: İlk 6 ay haftalık → 6–12. ay 2 haftada bir → sonra aylık | TİTCK / MHRA: Ulusal KÜB ve ulusal kan izlem kuralları ayrıca izlenir. Ara Sonrası Yeniden Başlama (FDA DailyMed Böl. 2.6): 1 gün ara %40–50, 2 gün ~%25, >2 gün (>48 saat) 12.5 mg\'dan yeniden titrasyon (SmPC nüansları için ulusal KÜB kontrol edilir).',
  jurisdictionSchedules: [
    {
      jurisdiction: 'ABD FDA (DailyMed)',
      schedule: 'Merkezi REMS 13 Haziran 2025\'te kaldırıldı; klinik ANC izlemi sürer: İlk 6 ay haftalık → 6–12. ay 2 haftada bir → sonrası aylık. BEN / Duffy-null için ayrı alt eşik basamakları tanımlıdır.'
    },
    {
      jurisdiction: 'AB EMA (PRAC/CHMP Eylül 2025 DHPC)',
      schedule: 'Nötropeni öyküsü yoksa: İlk 18 hafta haftalık → 19–52. hafta 4 haftada bir → 2. yılda 12 haftada bir → 2 yıl sonrası yıllık (ancak ulusal otorite/KÜB geçiş takvimi kontrol edilmelidir).'
    },
    {
      jurisdiction: 'Türkiye (TİTCK) & BK (MHRA)',
      schedule: 'FDA REMS kaldırması veya EMA DHPC geçişiyle otomatik olarak değişmez; yerel TİTCK KÜB / MHRA kan izlem takvimleri ve kesme kuralları bağımsız uygulanır.'
    }
  ],
  zones: [
    {
      color: 'Normal Aralık (Bölgesel KÜB/FDA Eşikleri)',
      ancRange: 'Genel popülasyon: ANC ≥ 1500 /mm³ · Duffy-null / Benign Etnik Nötropeni (BEN) yolağı: ANC ≥ 1000 /mm³ (bazı etiketler baseline doğrulamasıyla ayrı izler)',
      action: 'Tedaviye bölgesel takvime göre devam edilir; ateş/boğaz ağrısı/enfeksiyon sorgulaması her vizitte sürdürülür.'
    },
    {
      color: 'Sarı (Hafif-Orta Nötropeni — Yakın İzlem / Olası Geçici Ara)',
      ancRange: 'Genel: ANC 1000–1499 /mm³ · BEN / Duffy-null yolağı (FDA): ANC 500–999 /mm³',
      action: 'ABD FDA DailyMed altında ANC ≥1500 (veya BEN\'de ≥1000) olana dek haftada 3 kez ANC takibi (1000–1499\'da genellikle devam edilir; ancak bazı TİTCK/MHRA/SmPC protokollerinde lökosit <3000 veya ANC <1500 düzeyinde geçici kesme/hematoloji danışımı öngörülür — yerel KÜB esas alınır).'
    },
    {
      color: 'Kırmızı (Şiddetli Nötropeni / Agranülositoz)',
      ancRange: 'Genel: ANC < 1000 /mm³ (<500 ciddi agranülositoz) · BEN / Duffy-null yolağı: ANC < 500 /mm³',
      action: 'KLOZAPİN DERHAL KESİLİR! Enfeksiyon açısından yakın izlem, hematoloji konsültasyonu ve gereğinde G-CSF değerlendirilir; yeniden başlama ancak çok özel yarar/risk ve hematoloji ortak kararıyla değerlendirilir (>48 saat kesintide DailyMed 2.6 uyarınca baştan titrasyon şarttır).'
    }
  ]
};

export const LITHIUM_LEVEL_PROTOCOL = {
  title: 'Serum Lityum Kan Düzeyi ve EXTRIP Toksisite Yönetim Kılavuzu',
  samplingTime: 'Son dozdan TAM 12 SAAT SONRA (12. saat trough düzeyi; kararlı durum en erken ~5 gün sabit dozdan sonra) kan alınmalıdır.',
  levels: [
    {
      range: '0.6 - 0.8 mEq/L',
      status: 'Terapötik İdame Hedefi',
      clinicalNote: 'Uzun dönem idame tedavisinde yaygın hedeflenen aralıktır (bazı hastalarda 0.8-1.0 mEq/L, yaşlıda genellikle 0.4-0.6/0.8 mEq/L).'
    },
    {
      range: '0.8 - 1.2 mEq/L',
      status: 'Akut Manik Atak Hedefi',
      clinicalNote: 'Akut manik atak kontrolü için hedeflenen aralık. Tremor ve GI yan etkiler daha sık görülebilir.'
    },
    {
      range: '1.2 - 1.5 mEq/L',
      status: 'Uyarı Eşiği / Sınırda Yüksek',
      clinicalNote: 'Klinik değerlendirme, hidrasyon kontrolü ve doz revizyonu gerekir. Kronik birikimde bu düzeylerde dahi nörotoksisite başlayabilir!'
    },
    {
      range: '1.5 - 2.5 mEq/L',
      status: 'Hafif - Orta Derece Toksisite (Kronikte Daha Ağır Seyredebilir)',
      clinicalNote: 'Kaba tremor, dizartri, ataksi, nistagmus, hiperrefleksi, konfüzyon ve GI semptomlar. %0.9 NaCl hidrasyonu ve seri düzey takibi yapılır.'
    },
    {
      range: '> 2.5 - 4.0 mEq/L',
      status: 'Ağır Toksisite (Klinik Semptomlar Belirleyici)',
      clinicalNote: 'Konfüzyon, miyoklonus, nöbet, aritmi veya böbrek yetmezliği gelişebilir. Yalnızca serum sayısına değil klinik bulguya bakılır.'
    },
    {
      range: 'EXTRIP Kesin/Önerilen Hemodiyaliz Kriterleri',
      status: 'ACİL HEMODİYALİZ ENDİKASYONU (EXTRIP 2015)',
      clinicalNote: 'KESİN ÖNERİ: Serum lityum >4.0 mEq/L + böbrek bozukluğu VEYA düzeyden bağımsız bilinç bozukluğu / nöbet / yaşamı tehdit eden disritmi. ÖNERİLİR: >5.0 mEq/L, belirgin konfüzyon veya >36 saatte <1.0 mEq/L beklenmiyorsa. Diyaliz sonrası doku geri dönüşü (rebound) için seri düzey izlenir.'
    }
  ]
};

export interface QtcRiskItem {
  drug: string;
  drugClass: string;
  credibleMedsCategory: 'Bilinen TdP Riski (Known Risk)' | 'Olası TdP Riski (Possible Risk)' | 'Koşullu TdP Riski (Conditional Risk)' | 'Known Risk of TdP' | 'Possible Risk of TdP' | 'Conditional Risk of TdP';
  meanQcProlongation: string;
  clinicalRecommendation: string;
}

export const QTC_RISK_DATA: QtcRiskItem[] = [
  {
    drug: 'Sitalopram / Essitalopram',
    drugClass: 'SSRI',
    credibleMedsCategory: 'Bilinen TdP Riski (Known Risk)',
    meanQcProlongation: 'Doz bağımlı hafif-orta QTc uzaması (ör. sitalopram >40 mg veya essitalopram >20 mg\'da risk artar)',
    clinicalRecommendation: 'Sitalopram erişkin maks 40 mg/gün (>60 yaş/CYP2C19 PM: 20 mg/gün); essitalopram >65 yaş/hepatik yetmezlikte EMA/TR tavanı 10 mg/gün. Riskli hastada bazal EKG ve K/Mg kontrolü şarttır.'
  },
  {
    drug: 'Haloperidol (özellikle IV)',
    drugClass: 'Tipik Antipsikotik',
    credibleMedsCategory: 'Bilinen TdP Riski (Known Risk)',
    meanQcProlongation: 'Doz ve uygulama yoluna göre değişken (IV yüksek dozda ölümcül TdP riski belirgin artar)',
    clinicalRecommendation: 'IV Haloperidol resmi etiket dışı yüksek risk taşır ve sürekli EKG monitörizasyonu gerektirir. Oral ve IM formda daha düşük riskli olsa da elektrolit/EKG gözetimi önerilir.'
  },
  {
    drug: 'Tioridazin / Pimozid / Ziprasidon / Sertindol',
    drugClass: 'Tipik / Atipik Antipsikotik',
    credibleMedsCategory: 'Bilinen TdP Riski (Known Risk)',
    meanQcProlongation: 'Sınıf içinde belirgin QTc uzaması potansiyeli (+15-25+ ms aralığı bildirilmiştir)',
    clinicalRecommendation: 'Tioridazin aritmi riski nedeniyle kullanımdan kaldırılmıştır. Pimozid ve Sertindolde zorunlu EKG/CYP kısıtlamaları geçerlidir; Ziprasidon bilinen QT uzamasında kontrendikedir.'
  },
  {
    drug: 'Trisiklik Antidepresanlar (Amitriptilin, Klomipramin, İmipramin)',
    drugClass: 'TSA',
    credibleMedsCategory: 'Koşullu TdP Riski (Conditional Risk)',
    meanQcProlongation: 'Klasik olarak QTc ve özellikle aşırı dozda QRS genişlemesi yapar',
    clinicalRecommendation: 'Hızlı Na+ kanal blokajına bağlı QRS genişlemesi ve ajana göre değişen (koşullu/olası) TdP riski taşır. Kardiyak hastalarda ve >40 yaşta başlangıç EKG önerilir.'
  },
  {
    drug: 'Ketiapin / Olanzapin / Risperidon',
    drugClass: 'Atipik Antipsikotik',
    credibleMedsCategory: 'Olası TdP Riski (Possible Risk)',
    meanQcProlongation: 'Genellikle hafif-orta QTc değişimi (~+5 ila +10 ms civarı)',
    clinicalRecommendation: 'Monoterapide terapötik dozlarda risk görece düşüktür; ancak ketiapin aşırı dozunda, hipokalemide veya diğer QTc uzatan ajanlarla kombinasyonda risk yükselir.'
  },
  {
    drug: 'Aripiprazol / Lurasidon',
    drugClass: 'Atipik Antipsikotik',
    credibleMedsCategory: 'Koşullu TdP Riski (Conditional Risk)',
    meanQcProlongation: 'Minimal QTc etkisi (0 ila ~+4 ms civarı)',
    clinicalRecommendation: 'Kardiyak QTc uzaması riski görece en düşük antipsikotikler arasındadır; yine de çoklu QTc uzatan ilaç veya elektrolit bozukluğunda dikkat gerekir.'
  }
];

export interface RenalHepaticAdjustment {
  drug: string;
  classType: string;
  renalDosing: string;
  hepaticDosing: string;
  keyRule: string;
}

export const RENAL_HEPATIC_DATA: RenalHepaticAdjustment[] = [
  {
    drug: 'Lityum',
    classType: 'Duygudurum Dengeleyici',
    renalDosing: 'Azalmış eGFR\'de belirgin birikim! Hafif-orta bozulmada düşük başlangıç + sık 12h trough takibi; ağır/son dönem böbrek yetmezliğinde genellikle KONTRENDİKE (yalnızca diyaliz/nefrolog ortak protokolüyle).',
    hepaticDosing: 'Karaciğerde metabolize edilmez; hepatik yetmezlikte doz ayarı gerekmez (ancak asit/sıvı dengesi izlenir).',
    keyRule: 'Renal fonksiyona doğrudan bağımlıdır. Sıkı eGFR, elektrolit ve 12. saat serum lityum takibi zorunludur.'
  },
  {
    drug: 'Valproat (Depakin)',
    classType: 'Duygudurum Dengeleyici',
    renalDosing: 'Genellikle doz ayarı gerekmez; ancak hipoalbüminemi/böbrek yetmezliğinde serbest fraksiyon artabileceğinden klinik toksisitede serbest düzey düşünülebilir.',
    hepaticDosing: 'Akut/kronik aktif karaciğer hastalığı veya ağır karaciğer yetmezliğinde KESİNLİKLE KONTRENDİKEDİR.',
    keyRule: 'Hepatotoksisite ve hiperamonyemik ensefalopati riski nedeniyle başlangıçta ve takipte KCFT (ve uyuklamada amonyak) kontrol edilir.'
  },
  {
    drug: 'Paliperidon',
    classType: 'Atipik Antipsikotik',
    renalDosing: 'CrCl 50-80 mL/dk: Oral maks 6 mg/gün; CrCl 10-50: Oral maks 3 mg/gün; CrCl <10 ise önerilmez (depo formlar CrCl <50\'de önerilmez).',
    hepaticDosing: 'Hafif-orta hepatik yetmezlikte doz ayarı gerekmez; ağır yetmezlikte veri sınırlıdır.',
    keyRule: '%59 böbrekten değişmeden atılır; risperidona kıyasla böbrek fonksiyonuna çok daha bağımlıdır.'
  },
  {
    drug: 'Duloksetin',
    classType: 'SNRI',
    renalDosing: 'Ağır böbrek yetmezliğinde (CrCl <30 mL/dk) KULLANILMAMALIDIR.',
    hepaticDosing: 'Herhangi bir derecedeki kronik karaciğer hastalığı veya hepatik yetmezlikte KONTRENDİKEDİR.',
    keyRule: 'Hepatik yetmezlikte plazma maruziyeti belirgin artar ve karaciğer hasarı riski yükselir.'
  },
  {
    drug: 'Gabapentin / Pregabalin',
    classType: 'Gabapentinoid (Alfa-2-Delta Ligandı)',
    renalDosing: 'CrCl <60 mL/dk\'da KÜB tablosuna göre kademeli doz azaltımı şarttır; hemodiyaliz sonrası ek doz gerekir.',
    hepaticDosing: 'Karaciğerde metabolize edilmez; hepatik yetmezlikte doz ayarı gerekmez.',
    keyRule: 'Tamamen böbrekten atılır. Yaşlıda veya opioid/BZD ile birlikte solunum depresyonu ve miyoklonus riski taşır.'
  },
  {
    drug: 'Benzodiazepinler (Lorazepam / Oksazepam)',
    classType: 'Benzodiazepin',
    renalDosing: 'Düşük-orta başlangıç dozu ve sedasyon izlemi gerekir.',
    hepaticDosing: 'Karaciğer yetmezliğinde glukuronidasyonla atılanlar ("LOT": Lorazepam, Oksazepam, Temazepam) görece tercih edilir; yine de hepatik ensefalopati riski nedeniyle dikkatle düşük dozda verilir.',
    keyRule: 'Diazepam ve klordiazepoksit gibi CYP bağımlı uzun etkili ajanlar sirozda birikerek komayı tetikleyebilir.'
  }
];

export interface CypMatrixRow {
  enzyme: string;
  majorSubstrates: string[];
  strongInhibitors: string[];
  strongInducers: string[];
  clinicalSignificance: string;
}

export const CYP_MATRIX_DATA: CypMatrixRow[] = [
  {
    enzyme: 'CYP1A2',
    majorSubstrates: ['Klozapin', 'Olanzapin', 'Duloksetin', 'Agomelatin', 'Teofilin'],
    strongInhibitors: ['Fluvoksamin', 'Siprofloksasin'],
    strongInducers: ['Tütün / Sigara dumanı (Polisiklik aromatik hidrokarbonlar)', 'Karbamazepin'],
    clinicalSignificance: 'Sigarayı bırakan hastada klozapin ve olanzapin düzeyleri belirgin yükselebilir (yakın TDM gerekir). Fluvoksamin + Agomelatin/Duloksetin/Tizanidin kontrendikedir; Klozapin + Fluvoksamin gerekmedikçe kaçınılır (zorunlu dirençli durumda DailyMed uyarınca klozapin ~1/3 doza düşürülüp sıkı TDM ile izlenir).'
  },
  {
    enzyme: 'CYP2D6',
    majorSubstrates: ['Risperidon', 'Aripiprazol', 'Haloperidol', 'Venlafaksin', 'Atomoksetin', 'Vortioksetin', 'Tamoksifen (ön ilaç!)'],
    strongInhibitors: ['Fluoksetin', 'Paroksetin', 'Bupropion', 'Kinidin'],
    strongInducers: ['Klasik olarak farmakolojik indüksiyona dirençlidir (esas belirleyici genetik polimorfizmdir: Yavaş / Ultra-Hızlı metabolize ediciler)'],
    clinicalSignificance: 'Fluoksetin, Paroksetin veya Bupropion kullananlarda Vortioksetin maks 10 mg/gün ile sınırlandırılır; Risperidon/Aripiprazol/Atomoksetin düzeyleri artar; Tamoksifenin aktif metaboliti endoksifen belirgin azalır (CPIC 2018 uyarınca tamoksifende paroksetin/fluoksetin/bupropiondan kaçınılmalıdır).'
  },
  {
    enzyme: 'CYP3A4',
    majorSubstrates: ['Ketiapin', 'Lurasidon', 'Kariprazin', 'Aripiprazol', 'Alprazolam', 'Midazolam', 'Pimozid'],
    strongInhibitors: ['Ketokonazol / İtrakonazol', 'Klaritromisin', 'Ritonavir', 'Greyfurt suyu'],
    strongInducers: ['Karbamazepin', 'Rifampisin', 'Sarı Kantaron (St. John\'s Wort)', 'Fenitoin'],
    clinicalSignificance: 'Karbamazepin veya Sarı Kantaron Ketiapin/Lurasidon/Kariprazin düzeylerini belirgin düşürerek yanıt kaybına yol açar; güçlü CYP3A4 inhibitörleri ise Lurasidon ve Pimozid ile KESİNLİKLE kontrendikedir.'
  },
  {
    enzyme: 'CYP2C19',
    majorSubstrates: ['Sitalopram', 'Essitalopram', 'Sertralin', 'Diazepam', 'Klopidogrel (ön ilaç)'],
    strongInhibitors: ['Fluvoksamin', 'Omeprazol / Esomeprazol (orta/klinik olarak anlamlı)', 'Flukonazol'],
    strongInducers: ['Rifampisin', 'Karbamazepin', 'Sarı Kantaron'],
    clinicalSignificance: 'Omeprazol/esomeprazol veya fluvoksamin sitalopram/essitalopram plazma düzeylerini anlamlı düzeyde artırabilir; EMA/MHRA eşzamanlı güçlü CYP2C19 inhibitörü kullanımında sitalopram/essitalopram tavan dozunun düşürülmesini ve EKG/QTc izlemini önerir.'
  }
];

export const METABOLIC_MONITORING_PROTOCOL = {
  title: 'Antipsikotik İlaçlarda Metabolik Sendrom İzlem Takvimi (ADA / APA)',
  description: 'İkinci kuşak antipsikotiklerde kilo alımı, diyabet ve dislipidemi tarama protokolü.',
  schedule: [
    { parameter: 'Kişisel & Ailevi Öykü', baseline: 'Var', week4: '-', week8: '-', week12: '-', annually: 'Yılda bir' },
    { parameter: 'Kilo & Vücut Kitle İndeksi (BMI)', baseline: 'Var', week4: 'Var', week8: 'Var', week12: 'Var', annually: '3 ayda bir' },
    { parameter: 'Bel Çevresi', baseline: 'Var', week4: '-', week8: '-', week12: '-', annually: 'Yılda bir' },
    { parameter: 'Kan Basıncı (Tansiyon)', baseline: 'Var', week4: '-', week8: '-', week12: 'Var', annually: 'Yılda bir' },
    { parameter: 'Açlık Kan Şekeri (AKŞ / HbA1c)', baseline: 'Var', week4: '-', week8: '-', week12: 'Var', annually: 'Yılda bir' },
    { parameter: 'Açlık Lipid Profili (Kolesterol, Trigliserid)', baseline: 'Var', week4: '-', week8: '-', week12: 'Var', annually: 'Yılda bir (riskte 6 ayda bir)' }
  ]
};
