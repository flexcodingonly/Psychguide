import { DisorderKey } from '../components/PatientGuideView';

export type ComparisonDomain =
  | 'mood_anxiety'
  | 'psychosis_cognition'
  | 'trauma_personality'
  | 'psychodynamics'
  | 'treatments_care';

export interface ClinicalComparisonItem {
  id: string;
  domain: ComparisonDomain;
  titleTr: string;
  titleEn: string;
  entityATr: string;
  entityAEn: string;
  entityBTr: string;
  entityBEn: string;
  overlapTr: string;
  overlapEn: string;
  distinctionsTr: string[];
  distinctionsEn: string[];
  diagnosticLimitationTr: string;
  diagnosticLimitationEn: string;
  canonicalTargetTr: string;
  canonicalTargetEn: string;
  relatedPatientDisorder?: DisorderKey;
  references: string[];
}

export const COMPARISON_DOMAIN_LABELS: Record<
  ComparisonDomain,
  { tr: string; en: string }
> = {
  mood_anxiety: { tr: 'Duygudurum & Anksiyete', en: 'Mood & Anxiety' },
  psychosis_cognition: { tr: 'Psikoz, Algı & Nörobiliş', en: 'Psychosis & Cognition' },
  trauma_personality: { tr: 'Travma, OKB & Kişilik', en: 'Trauma, OCD & Personality' },
  psychodynamics: { tr: 'Psikoloji & Psikodinamik', en: 'Psychology & Psychodynamics' },
  treatments_care: { tr: 'Tedaviler & Bakım Rolleri', en: 'Treatments & Care Roles' }
};

export const CLINICAL_COMPARISONS_DATA: ClinicalComparisonItem[] = [
  {
    id: 'psychiatry-vs-psychology',
    domain: 'treatments_care',
    titleTr: 'Psikiyatri vs Klinik Psikoloji',
    titleEn: 'Psychiatry vs Clinical Psychology',
    entityATr: 'Psikiyatri (Tıp Doktoru / MD)',
    entityAEn: 'Psychiatry (Physician / MD-DO)',
    entityBTr: 'Klinik Psikoloji (Psikoloji Yüksek Lisans/Doktora)',
    entityBEn: 'Clinical Psychology (MSc/PhD/PsyD)',
    overlapTr: 'Her iki disiplin de ruhsal değerlendirme, psikoterapi ve kanıta dayalı destek sunar; çoğu bozuklukta birlikte çalışır.',
    overlapEn: 'Both perform structured mental health evaluation and evidence-based psychotherapy, frequently co-managing complex care.',
    distinctionsTr: [
      'Psikiyatrist tıp fakültesi + uzmanlık eğitimi almış hekimdir; tıbbi ayırıcı tanı (tiroid, B12, nöroloji) yapar ve ilaç/rTMS/EKT reçete edebilir.',
      'Klinik psikolog tıbbi tanı veya reçete yetkisine sahip değildir; psikoterapi protokolleri ve nöropsikolojik/psikometrik testlerde derinleşir.'
    ],
    distinctionsEn: [
      'Psychiatrists are medical doctors qualified to rule out medical causes, prescribe psychotropics, and oversee medical/hospital care.',
      'Clinical psychologists focus on psychological assessment, psychometrics, and structured psychotherapies without medical prescribing in TR/UK.'
    ],
    diagnosticLimitationTr: 'Orta-ağır depresyon, bipolarite, psikoz ve intihar riskinde ilaç + terapi entegrasyonu için psikiyatri muayenesi gereklidir.',
    diagnosticLimitationEn: 'Moderate-to-severe mood, psychotic, or high-risk presentations always warrant medical psychiatric assessment.',
    canonicalTargetTr: '/bireysel/terapiler',
    canonicalTargetEn: '/en/everyone/therapies',
    references: ['TPD & APA Scope of Practice Guidelines']
  },
  {
    id: 'psychiatrist-vs-neurologist',
    domain: 'treatments_care',
    titleTr: 'Psikiyatrist vs Nörolog',
    titleEn: 'Psychiatrist vs Neurologist',
    entityATr: 'Psikiyatri Uzmanı',
    entityAEn: 'Psychiatrist',
    entityBTr: 'Nöroloji Uzmanı',
    entityBEn: 'Neurologist',
    overlapTr: 'Demans, uyku bozuklukları, hareket bozuklukları (katatoni/tik) ve fonksiyonel nörolojik belirtiler iki alanın kesişimindedir.',
    overlapEn: 'Overlap strongly across dementias, sleep disorders, movement disorders, tics, and functional neurological disorder (FND).',
    distinctionsTr: [
      'Nörolog merkezi/periferik sinir sisteminin yapısal, vasküler, epileptik ve demiyelinizan hastalıklarını (inme, epilepsi, MS, Parkinson) yönetir.',
      'Psikiyatrist duygudurum, düşünce, algı, travma ve davranış ağlarının klinik sendromlarını ve psikofarmakoloji/psikoterapisini yönetir.'
    ],
    distinctionsEn: [
      'Neurologists evaluate structural, vascular, epileptic, neuromuscular, and demyelinating pathology via MRI, EEG, and EMG.',
      'Psychiatrists manage mood, psychotic, anxiety, and behavioral syndromes using psychiatric interviews, pharmacotherapy, and therapy.'
    ],
    diagnosticLimitationTr: 'Yeni başlangıçlı geç yaş psikozu, nöbet şüphesi veya ani fokal nörolojik bulguda iki uzmanlık birlikte değerlendirme yapar.',
    diagnosticLimitationEn: 'Late-onset psychosis, suspected seizures, or focal deficits require joint neurological workup.',
    canonicalTargetTr: '/bireysel/hastalik/demans',
    canonicalTargetEn: '/en/everyone/condition/dementia',
    relatedPatientDisorder: 'dementia',
    references: ['Neuropsychiatry Consultation Guidelines']
  },
  {
    id: 'psychiatrist-vs-psychotherapist',
    domain: 'treatments_care',
    titleTr: 'Psikiyatri Uzmanı vs Psikoterapist',
    titleEn: 'Psychiatrist vs Psychotherapist',
    entityATr: 'Psikiyatri Uzmanı (Hekim)',
    entityAEn: 'Psychiatrist (Medical Specialist)',
    entityBTr: 'Psikoterapist (Eğitim Sertifikalı Uygulayıcı)',
    entityBEn: 'Psychotherapist (Accredited Therapy Practitioner)',
    overlapTr: 'Bazı psikiyatristler aynı zamanda sertifikalı psikoterapisttir; temel amaç konuşma temelli veya bütüncül iyileşmedir.',
    overlapEn: 'Many psychiatrists are also trained psychotherapists; both aim to restore psychological functioning.',
    distinctionsTr: [
      'Türkiye’de "psikoterapist" unvanı tek başına yasal bir meslek diploması değildir; uygulayıcının asıl mezuniyeti (psikiyatrist, klinik psikolog, PDR) sorgulanmalıdır.',
      'Kişisel koçluk veya sertifikasız danışmanlık klinik psikoterapi yerine geçmez.'
    ],
    distinctionsEn: [
      '"Psychotherapist" varies by jurisdiction in legal protection—verify professional licensing, accredited training, and supervision.',
      'Unregulated life coaching does not replace evidence-based clinical psychotherapy.'
    ],
    diagnosticLimitationTr: 'Tanı koyma ve medikal acil yönlendirme yetkisi yalnızca hekimdedir.',
    diagnosticLimitationEn: 'Medical diagnosis and risk triage remain medical responsibilities.',
    canonicalTargetTr: '/bireysel/terapiler',
    canonicalTargetEn: '/en/everyone/therapies',
    references: ['TPD Mesleki Sınır Bildirgeleri', 'UK PSA Accreditation']
  },
  {
    id: 'mania-vs-hypomania',
    domain: 'mood_anxiety',
    titleTr: 'Mani vs Hipomani',
    titleEn: 'Mania vs Hypomania',
    entityATr: 'Manik Epizod (Bipolar I)',
    entityAEn: 'Manic Episode (Bipolar I)',
    entityBTr: 'Hipomanik Epizod (Bipolar II / Siklotimi)',
    entityBEn: 'Hypomanic Episode (Bipolar II)',
    overlapTr: 'Her ikisinde de artmış enerji, azalmış uyku ihtiyacı, konuşma hızlanması, fikir uçuşması ve dürtüsel aktivite görülür.',
    overlapEn: 'Both involve elevated/irritable mood, surged energy, reduced sleep need, pressured speech, and goal-directed overactivity.',
    distinctionsTr: [
      'Mani en az 7 gün sürer (veya hastane yatışı gerektirir), belirgin iş/sosyal yıkıma yol açar ve psikotik belirti (büyüklük sanrısı vb.) içerebilir.',
      'Hipomani en az 4 gün sürer, dışarıdan fark edilecek kadar değişim vardır ama ağır yıkım, psikoz veya yatış gereksinimi yoktur.'
    ],
    distinctionsEn: [
      'Mania lasts >=7 days (or requires hospitalization), causes marked impairment, and may include psychosis.',
      'Hypomania lasts >=4 days with observable change in functioning without severe impairment, hospitalization, or psychosis.'
    ],
    diagnosticLimitationTr: 'Tek bir psikotik belirti veya yatış gereksinimi dahi dönemi doğrudan mani (Bipolar I) sınıfına taşır.',
    diagnosticLimitationEn: 'Any psychotic feature or need for inpatient care automatically reclassifies the episode as mania.',
    canonicalTargetTr: '/bireysel/hastalik/bipolar',
    canonicalTargetEn: '/en/everyone/condition/bipolar',
    relatedPatientDisorder: 'bipolar',
    references: ['DSM-5-TR Bipolar Section', 'CANMAT/ISBD Bipolar Guidelines']
  },
  {
    id: 'bipolar1-vs-bipolar2',
    domain: 'mood_anxiety',
    titleTr: 'Bipolar I vs Bipolar II',
    titleEn: 'Bipolar I vs Bipolar II Disorder',
    entityATr: 'Bipolar I Bozukluk',
    entityAEn: 'Bipolar I Disorder',
    entityBTr: 'Bipolar II Bozukluk',
    entityBEn: 'Bipolar II Disorder',
    overlapTr: 'Her ikisi de tekrarlayıcı duygudurum bozukluklarıdır; özkıyım riski ve duygudurum dengeleyici ihtiyacı ortaktır.',
    overlapEn: 'Both are episodic mood disorders carrying substantial depressive burden and relapse vulnerability.',
    distinctionsTr: [
      'Bipolar I için yaşam boyu en az bir tam manik epizod yeterlidir (depresyon çoğu hastada olsa da zorunlu ölçüt değildir).',
      'Bipolar II için en az bir hipomanik epizod + en az bir majör depresif epizod şarttır; depresyon evreleri genellikle daha uzun ve baskındır.'
    ],
    distinctionsEn: [
      'Bipolar I requires >=1 lifetime manic episode; major depressive episodes are common but not strictly required.',
      'Bipolar II requires >=1 hypomanic AND >=1 major depressive episode, with long-term disability driven heavily by depressive phases.'
    ],
    diagnosticLimitationTr: '"Bipolar II hafif bipolar değildir": intihar riski ve depresif hastalık yükü Bipolar I kadar ciddidir.',
    diagnosticLimitationEn: 'Bipolar II is NOT a milder illness—depressive burden and suicide risk equal or exceed Bipolar I.',
    canonicalTargetTr: '/bireysel/hastalik/bipolar',
    canonicalTargetEn: '/en/everyone/condition/bipolar',
    relatedPatientDisorder: 'bipolar',
    references: ['DSM-5-TR', 'ISBD Bipolar II Monograph']
  },
  {
    id: 'unipolar-vs-bipolar-depression',
    domain: 'mood_anxiety',
    titleTr: 'Unipolar Depresyon vs Bipolar Depresyon',
    titleEn: 'Unipolar MDD vs Bipolar Depression',
    entityATr: 'Tek Kutuplu Majör Depresyon (MDD)',
    entityAEn: 'Unipolar Major Depressive Disorder',
    entityBTr: 'Bipolar Depresyon',
    entityBEn: 'Bipolar Depression',
    overlapTr: 'Kesitsel muayenede çökkünlük, anhedoni, yorgunluk ve uyku/iştah değişimi birebir aynı görünebilir.',
    overlapEn: 'Cross-sectional depressive symptoms (anhedonia, fatigue, worthlessness, suicidal ideation) look virtually identical.',
    distinctionsTr: [
      'Bipolar depresyon lehine ipuçları: erken yaş başlangıç (<25), doğum sonrası hızlı başlangıç, hipersomni/kurşun paralizisi, ailede bipolarite, antidepresanla taşkınlık/huzursuzluk.',
      'Tedavi yaklaşımı farklıdır: Bipolar depresyonda lityum/lamotrijin/ketiapin/lurasidon gibi stabilizatörler önceliklidir; tek başına antidepresan kayma riski taşır.'
    ],
    distinctionsEn: [
      'Bipolar clues: early onset (<25), family bipolarity, atypical hypersomnia/psychomotor retardation, postpartum psychosis, antidepressant-induced agitation/switch.',
      'Pharmacotherapy diverges sharply: mood stabilizers / specific atypicals (quetiapine, lurasidone, lamotrigine, lithium) vs SSRI monotherapy.'
    ],
    diagnosticLimitationTr: 'Geçmişte tanı almamış kısa hipomani dönemleri sorgulanmadan bipolar depresyon kolayca unipolar sanılabilir.',
    diagnosticLimitationEn: 'Failure to probe past brief hypomania delays bipolar recognition for years.',
    canonicalTargetTr: '/bireysel/hastalik/bipolar',
    canonicalTargetEn: '/en/everyone/condition/bipolar',
    relatedPatientDisorder: 'bipolar',
    references: ['CANMAT Bipolar Depression Section', 'Mitchell Probabilistic Bipolar Features']
  },
  {
    id: 'depression-vs-burnout',
    domain: 'mood_anxiety',
    titleTr: 'Depresyon vs Tükenmişlik (Burnout)',
    titleEn: 'Major Depression vs Occupational Burnout',
    entityATr: 'Majör Depresif Bozukluk (MDD)',
    entityAEn: 'Major Depressive Disorder',
    entityBTr: 'Mesleki Tükenmişlik (ICD-11 QD85)',
    entityBEn: 'Burnout (ICD-11 Occupational Phenomenon)',
    overlapTr: 'Bitkinlik, motivasyon kaybı, konsantrasyon düşüşü, sinirlilik ve sabah kalkamama her ikisinde de görülür.',
    overlapEn: 'Both involve emotional exhaustion, cognitive fog, irritability, and reduced productivity.',
    distinctionsTr: [
      'Tükenmişlik ICD-11’de hastalık değil "iş yaşamıyla sınırlı mesleki fenomen"tir; tatilde veya iş dışı hobilerde keyif alma genellikle korunur.',
      'Depresyon yaşamın her alanına (aile, hobiler, özbakım) yayılır; yaygın değersizlik, anhedoni ve intihar düşüncesi eşlik edebilir.'
    ],
    distinctionsEn: [
      'Burnout (ICD-11 QD85) is work-contextual—mood and enjoyment partially recover during vacations or outside work.',
      'MDD generalizes globally across home, hobbies, and self-worth, often accompanied by pervasive guilt or suicidality.'
    ],
    diagnosticLimitationTr: 'Kronik çözülmemiş tükenmişlik zamanla tam bir klinik depresyona dönüşebilir.',
    diagnosticLimitationEn: 'Prolonged untreated burnout frequently transitions into syndromal MDD.',
    canonicalTargetTr: '/bireysel/hastalik/tukenmislik',
    canonicalTargetEn: '/en/everyone/condition/burnout',
    relatedPatientDisorder: 'burnout',
    references: ['ICD-11 QD85 Burn-out', 'Bianchi & Schonfeld Burnout–Depression Reviews']
  },
  {
    id: 'mdd-vs-prolonged-grief',
    domain: 'mood_anxiety',
    titleTr: 'Depresyon vs Uzamış Yas Bozukluğu',
    titleEn: 'Major Depression vs Prolonged Grief Disorder',
    entityATr: 'Majör Depresyon',
    entityAEn: 'Major Depressive Disorder',
    entityBTr: 'Uzamış Yas Bozukluğu (DSM-5-TR / ICD-11)',
    entityBEn: 'Prolonged Grief Disorder (PGD)',
    overlapTr: 'Sevilen birinin kaybı sonrası ağlama, uyku bozukluğu, iştahsızlık ve yaşamdan çekilme ortak olabilir.',
    overlapEn: 'Both follow bereavement with deep sorrow, sleep disturbance, crying, and social withdrawal.',
    distinctionsTr: [
      'Yasta baskın duygu boşluk/özlem (yearning) ve dalgalı kederdir; olumlu anılarda kısa tebessüm ve özsaygının korunması tipiktir.',
      'Depresyonda kalıcı genel anhedoni, kendini suçlama ve değersizlik hakimdir. Uzamış yas 6–12 ayı aşan katı özlem ve kimlik dağılmasıyla ayrılır; hedefe yönelik yas terapisi önerilir.'
    ],
    distinctionsEn: [
      'Grief centers on pining/yearning for the deceased with intact self-esteem and moments of warmth when recalling memories.',
      'MDD features pervasive anhedonia and worthlessness; PGD is marked by persistent intense yearning beyond 6–12 months and responds best to targeted Complicated Grief Therapy.'
    ],
    diagnosticLimitationTr: 'Yas yaşayan herkese depresyon tanısı koymak doğal süreci tıbbileştirir; öte yandan kayıpla tetiklenen ağır depresyon ve özkıyım riski atlanmamalıdır.',
    diagnosticLimitationEn: 'Avoid medicalizing normal bereavement while staying vigilant for comorbid MDD or suicide risk.',
    canonicalTargetTr: '/bireysel/hastalik/yas',
    canonicalTargetEn: '/en/everyone/condition/grief',
    relatedPatientDisorder: 'grief',
    references: ['Shear Complicated Grief Trials', 'DSM-5-TR PGD (>12 mos)']
  },
  {
    id: 'panic-vs-heart-attack',
    domain: 'mood_anxiety',
    titleTr: 'Panik Atak vs Kalp Krizi (MI)',
    titleEn: 'Panic Attack vs Acute Myocardial Infarction',
    entityATr: 'Panik Atak',
    entityAEn: 'Panic Attack',
    entityBTr: 'Akut Koroner Sendrom / Kalp Krizi',
    entityBEn: 'Acute Myocardial Infarction (MI)',
    overlapTr: 'Göğüs sıkışması, çarpıntı, nefes darlığı, terleme, baş dönmesi ve ölüm korkusu her iki tabloda da ortaya çıkabilir.',
    overlapEn: 'Chest tightness, tachycardia, dyspnea, diaphoresis, dizziness, and sense of impending doom occur in both.',
    distinctionsTr: [
      'Panik belirtileri tipik olarak 10 dakika içinde zirveye çıkıp genellikle 20–45 dakikada geriler; el-ağız çevresinde karıncalanma sık eşlik eder.',
      'Kalp krizinde ağrı sıkıştırıcı/baskı tarzında olup sol kola, çeneye, sırta yayılabilir; eforla artar, EKG ve troponin bozukluğu saptanır.'
    ],
    distinctionsEn: [
      'Panic attacks peak rapidly within ~10 minutes and fade spontaneously; paresthesias from hyperventilation are common.',
      'ACS pain is typically exertional/crushing, radiating to arm/jaw/back, and demonstrates ECG/troponin abnormalities.'
    ],
    diagnosticLimitationTr: 'İLK KEZ ortaya çıkan göğüs ağrısı veya kardiyak risk faktörlü hastada panik varsayımı YAPILMAZ—önce acil servis/EKG ile kalp dışlanır.',
    diagnosticLimitationEn: 'Never presume panic during a first-time chest pain crisis or in high cardiovascular risk—always rule out ACS medically first.',
    canonicalTargetTr: '/bireysel/hastalik/panik-atak',
    canonicalTargetEn: '/en/everyone/condition/panic',
    relatedPatientDisorder: 'panic',
    references: ['AHA Chest Pain Triage', 'NICE Panic Disorder Guideline']
  },
  {
    id: 'panic-vs-gad',
    domain: 'mood_anxiety',
    titleTr: 'Panik Bozukluk vs Yaygın Anksiyete (YAB)',
    titleEn: 'Panic Disorder vs Generalized Anxiety Disorder',
    entityATr: 'Panik Bozukluk',
    entityAEn: 'Panic Disorder',
    entityBTr: 'Yaygın Anksiyete Bozukluğu (YAB)',
    entityBEn: 'Generalized Anxiety Disorder (GAD)',
    overlapTr: 'Otonomik uyarılma, çarpıntı, gerginlik, uyku zorluğu ve felaket beklentisi ortaktır.',
    overlapEn: 'Autonomic arousal, restlessness, sleep difficulty, and catastrophic appraisal overlap.',
    distinctionsTr: [
      'Panikte ana korku ani bedensel duyumların (çarpıntı, baş dönmesi) "şimdi öleceğim/bayılacağım/çıldıracağım" biçimindeki akut krizi ve tekrar atak geçirme beklentisidir.',
      'YAB’da ise en az 6 ay süren sağlık, iş, para, aile gibi günlük konulara yayılmış kontrol edilemeyen kronik endişe ve kas gerginliği vardır.'
    ],
    distinctionsEn: [
      'Panic disorder centers on recurrent sudden surges of intense fear plus dread of catastrophic bodily collapse and anticipatory avoidance.',
      'GAD centers on >=6 months of pervasive, hard-to-control worry across everyday domains with chronic muscle tension.'
    ],
    diagnosticLimitationTr: 'YAB hastaları da stres altında ara sıra panik atak geçirebilir; ayrımı asıl korku odağı belirler.',
    diagnosticLimitationEn: 'GAD patients can experience cued panic attacks; primary focus of apprehension guides diagnosis.',
    canonicalTargetTr: '/bireysel/hastalik/anksiyete',
    canonicalTargetEn: '/en/everyone/condition/anxiety',
    relatedPatientDisorder: 'anxiety',
    references: ['DSM-5-TR Anxiety Disorders', 'NICE CG113']
  },
  {
    id: 'social-anxiety-vs-agoraphobia',
    domain: 'mood_anxiety',
    titleTr: 'Sosyal Anksiyete vs Agorafobi',
    titleEn: 'Social Anxiety Disorder vs Agoraphobia',
    entityATr: 'Sosyal Anksiyete Bozukluğu',
    entityAEn: 'Social Anxiety Disorder',
    entityBTr: 'Agorafobi',
    entityBEn: 'Agoraphobia',
    overlapTr: 'Her ikisi de kalabalık mekanlardan, sunumlardan, kafelerden veya toplu taşımadan kaçınmaya yol açabilir.',
    overlapEn: 'Both can produce avoidance of crowds, restaurants, public transit, or gatherings.',
    distinctionsTr: [
      'Sosyal anksiyetenin özü başkalarınca olumsuz değerlendirilme, eleştirilme ve rezil olma korkusudur (yalnızken kalabalık korkusu azdır).',
      'Agorafobide ise temel korku "kaçmanın zor olduğu veya panik/bayılma halinde yardım alınamayacağı" mekanlardır (köprü, metro, açık alan, sıra bekleme).'
    ],
    distinctionsEn: [
      'Social anxiety is driven by fear of scrutiny, embarrassment, and negative social evaluation.',
      'Agoraphobia is driven by fear of being trapped or unable to access help if panic-like or incapacitating symptoms occur.'
    ],
    diagnosticLimitationTr: 'Dışarıdan görülen kaçınma aynı bile olsa içsel korku düşüncesi ("rezil olacağım" vs "çıkamam/fenalaşırım") tedaviyi şekillendirir.',
    diagnosticLimitationEn: 'Behavioral avoidance looks similar externally—cognitive fear formulation guides ERP focus.',
    canonicalTargetTr: '/bireysel/hastalik/sosyal-kaygi',
    canonicalTargetEn: '/en/everyone/condition/social-anxiety',
    relatedPatientDisorder: 'social_anxiety',
    references: ['DSM-5-TR Social Anxiety & Agoraphobia']
  },
  {
    id: 'social-anxiety-vs-avoidant-pd',
    domain: 'mood_anxiety',
    titleTr: 'Sosyal Anksiyete vs Çekingen Kişilik Bozukluğu',
    titleEn: 'Social Anxiety Disorder vs Avoidant Personality Disorder',
    entityATr: 'Yaygın Sosyal Anksiyete Bozukluğu',
    entityAEn: 'Generalized Social Anxiety Disorder',
    entityBTr: 'Çekingen (Kaçıngan) Kişilik Bozukluğu',
    entityBEn: 'Avoidant Personality Disorder (AvPD)',
    overlapTr: 'Reddedilme hassasiyeti, utangaçlık, sosyal geri çekilme ve eleştiriye aşırı duyarlılık paylaşılır.',
    overlapEn: 'Hypersensitivity to rejection, social inhibition, and avoidance of criticism share heavy comorbidity.',
    distinctionsTr: [
      'Sosyal anksiyetede korku daha çok performans ve değerlendirilme durumlarına odaklanır.',
      'AvPD’de erken erişkinlikten beri tüm yakın ilişkileri kapsayan derin "temelden yetersizim ve sevilmezim" çekirdek inancı vardır; kesin kabul garantisi olmadan yakınlaşamaz.'
    ],
    distinctionsEn: [
      'Social anxiety focuses more narrowly on scrutiny in social/performance situations.',
      'AvPD involves pervasive, early-onset feelings of fundamental inadequacy and global avoidance of intimacy unless certainty of being liked exists.'
    ],
    diagnosticLimitationTr: 'Literatürde bir spektrumun ağırlık dereceleri olarak da tartışılır; AvPD’de şema/ilişkisel terapi süresi genellikle daha uzundur.',
    diagnosticLimitationEn: 'Often viewed along a severity continuum; AvPD warrants extended relational/schema intervention alongside CBT.',
    canonicalTargetTr: '/bireysel/hastalik/sosyal-kaygi',
    canonicalTargetEn: '/en/everyone/condition/social-anxiety',
    relatedPatientDisorder: 'social_anxiety',
    references: ['DSM-5-TR Cluster C Personality Disorders']
  },
  {
    id: 'obsessions-vs-intrusions-vs-rumination',
    domain: 'trauma_personality',
    titleTr: 'Obsesyon vs Sıradan İntrüzyon vs Ruminasyon vs Kompulsiyon',
    titleEn: 'Obsessions vs Intrusive Thoughts vs Rumination vs Compulsions',
    entityATr: 'Klinik Obsesyon & Kompulsiyon',
    entityAEn: 'Clinical Obsessions & Compulsions',
    entityBTr: 'İstemsiz Düşünce (İntrüzyon) & Ruminasyon',
    entityBEn: 'Normative Intrusions & Depressive Rumination',
    overlapTr: 'Hepsi kişinin zihnine istemediği halde gelen ve kontrol edilmesi zor düşüncelerle ilişkilidir.',
    overlapEn: 'All involve repetitive, unwanted mental activity experienced as hard to shut off.',
    distinctionsTr: [
      'Sıradan intrüzyon toplumun >%85’inde görülür ve gelip geçer. Obsesyon ise bu düşünceye "ya bunu yaparsam / benim suçumsa" anlamı yüklenip yoğun kaygı ve nötralize etme (kompulsiyon) zoruntusu doğurmasıdır.',
      'Ruminasyon geçmiş kayıplar veya "neden böyleyim?" sorularını pasifçe çiğnemektir; ego-distonik tiksinti yerine üzgün derinleşme taşır.'
    ],
    distinctionsEn: [
      'Normative intrusions pass quickly without compulsive neutralization. Obsessions are ego-dystonic and trigger compulsions to cancel perceived harm.',
      'Rumination involves repetitive passive brooding over past failures or mood rather than neutralization rituals.'
    ],
    diagnosticLimitationTr: 'Zihinsel kompulsiyonlar (içten dua etme, sayma, kendini ikna etme) dışarıdan görünmediği için kolayca ruminasyonla karışabilir.',
    diagnosticLimitationEn: 'Covert mental compulsions frequently mimic rumination unless functional intent is queried.',
    canonicalTargetTr: '/bireysel/hastalik/okb',
    canonicalTargetEn: '/en/everyone/condition/ocd',
    relatedPatientDisorder: 'ocd',
    references: ['Clark & Purdon Intrusive Thoughts Research', 'Nolen-Hoeksema Rumination Studies']
  },
  {
    id: 'ocd-vs-ocpd',
    domain: 'trauma_personality',
    titleTr: 'OKB vs Obsesif-Kompulsif Kişilik Bozukluğu (OKKB)',
    titleEn: 'OCD vs Obsessive-Compulsive Personality Disorder (OCPD)',
    entityATr: 'Obsesif Kompulsif Bozukluk (OKB)',
    entityAEn: 'Obsessive-Compulsive Disorder (OCD)',
    entityBTr: 'Obsesif-Kompulsif Kişilik Bozukluğu (OKKB / Anankastik)',
    entityBEn: 'Obsessive-Compulsive Personality Disorder (OCPD)',
    overlapTr: 'Düzen, kurallar, simetri ve kontrol ihtiyacı her iki adlandırmada da geçer.',
    overlapEn: 'Both involve high needs for order, precision, symmetry, and control.',
    distinctionsTr: [
      'OKB’de obsesyonlar ego-distoniktir (kişiye yabancı ve rahatsız edicidir), gerçek takıntı-ritüel döngüsü vardır ve kişi bundan kurtulmak ister.',
      'OKKB’de mükemmeliyetçilik, katılık ve işkoliklik ego-sintoniktir ("doğru olan budur, diğerleri gevşek"); hakiki obsesyon/ritüel yoktur.'
    ],
    distinctionsEn: [
      'OCD features ego-dystonic obsessions and repetitive neutralizing rituals that the person recognizes as excessive and wants to stop.',
      'OCPD features ego-syntonic perfectionism, rigidity, and over-conscientiousness viewed by the person as correct standards.'
    ],
    diagnosticLimitationTr: 'İki tablo aynı hastada birlikte de bulunabilir; OCPD katılığı standart maruziyet terapisini yavaşlatabilir.',
    diagnosticLimitationEn: 'Comorbid OCPD can slow standard OCD ERP progress if perfectionistic beliefs remain unaddressed.',
    canonicalTargetTr: '/bireysel/hastalik/okb',
    canonicalTargetEn: '/en/everyone/condition/ocd',
    relatedPatientDisorder: 'ocd',
    references: ['DSM-5-TR OCD vs OCPD', 'ICD-11 Anankastia']
  },
  {
    id: 'ptsd-vs-cptsd-vs-asd',
    domain: 'trauma_personality',
    titleTr: 'TSSB vs Karmaşık TSSB (cPTSD) vs Akut Stres Bozukluğu',
    titleEn: 'PTSD vs Complex PTSD (cPTSD) vs Acute Stress Disorder',
    entityATr: 'Akut Stres (<1 Ay) & Klasik TSSB',
    entityAEn: 'Acute Stress Disorder & PTSD',
    entityBTr: 'Karmaşık TSSB (ICD-11 cPTSD)',
    entityBEn: 'Complex PTSD (ICD-11)',
    overlapTr: 'Travmatik yeniden yaşantılama (flashback/kabus), kaçınma ve aşırı uyarılmışlık üçlüsü hepsinde ortaktır.',
    overlapEn: 'All share traumatic intrusions, avoidance, and hypervigilance/threat alertness.',
    distinctionsTr: [
      'Akut Stres ilk 3 gün–1 ay arasındadır; >1 ay sürerse TSSB olur.',
      'ICD-11 cPTSD (genellikle kronik, kaçışı imkansız erken/uzun süreli travmalardan sonra), klasik TSSB’ye ek olarak üç "Kendilik Örgütlenmesi Bozukluğu" (DSO) içerir: şiddetli duygu düzenleme zorluğu, kalıcı değersizlik/utanç ve ilişki kuramama.'
    ],
    distinctionsEn: [
      'Acute Stress spans 3 days to 1 month; PTSD requires >1 month.',
      'ICD-11 cPTSD adds Disturbances in Self-Organization (DSO): pervasive affect dysregulation, negative self-concept, and chronic relational disruption.'
    ],
    diagnosticLimitationTr: 'DSM-5-TR cPTSD’yi ayrı kodlamazken ICD-11 ayrı tanı olarak tanımlar.',
    diagnosticLimitationEn: 'Recognized formally as a distinct diagnosis in ICD-11, whereas DSM-5-TR captures overlapping features via dissociative/BPD specifiers.',
    canonicalTargetTr: '/bireysel/hastalik/tssb',
    canonicalTargetEn: '/en/everyone/condition/ptsd',
    relatedPatientDisorder: 'ptsd',
    references: ['ICD-11 CDDR cPTSD (6B41)', 'Cloitre cPTSD Research']
  },
  {
    id: 'ptsd-vs-bpd-vs-cptsd',
    domain: 'trauma_personality',
    titleTr: 'TSSB vs cPTSD vs Borderline Kişilik (BKB)',
    titleEn: 'PTSD vs Complex PTSD vs Borderline Personality',
    entityATr: 'cPTSD (ICD-11)',
    entityAEn: 'Complex PTSD',
    entityBTr: 'Borderline Kişilik Örgütlenmesi (BKB)',
    entityBEn: 'Borderline Personality Disorder',
    overlapTr: 'Erken travma öyküsü, duygu fırtınaları, dissosiyasyon ve olumsuz kendilik algısı üçünü sıkça kesiştirir.',
    overlapEn: 'Developmental trauma, affective storms, dissociation, and negative self-view frequently intersect across all three.',
    distinctionsTr: [
      'BKB’nin çekirdeğinde terk edilmeye karşı yoğun panik, idealize–değersizleştir salınımları, kimlik değişkenliği ve dürtüsel öz-zarar bulunur.',
      'cPTSD’de ise terk edilme paniği ve kaotik bağlanmadan ziyade istikrarlı utanç, travma tetikleyicilerinden çekilme ve sürekli "bozulmuş/lekeli benlik" hissi baskındır.'
    ],
    distinctionsEn: [
      'BPD centers on frantic abandonment avoidance, rapid idealization–devaluation shifts, unstable identity, and impulsive self-harm.',
      'cPTSD centers on stable negative self-concept/shame, relationship detachment to avoid harm, and classic trauma intrusions.'
    ],
    diagnosticLimitationTr: 'İki tanı sıklıkla eşzamanlı görülür; cPTSD’li kadınların haksız yere yalnızca "zor kişilik" diye damgalanmasından kaçınılmalıdır.',
    diagnosticLimitationEn: 'Both can co-occur; careful trauma assessment prevents mislabeling trauma adaptations strictly as personality pathology.',
    canonicalTargetTr: '/bireysel/hastalik/borderline',
    canonicalTargetEn: '/en/everyone/condition/borderline',
    relatedPatientDisorder: 'borderline',
    references: ['Cloitre et al. cPTSD vs BPD Latent Class Analysis', 'NICE BPD / PTSD']
  },
  {
    id: 'adhd-vs-bipolar-vs-bpd',
    domain: 'trauma_personality',
    titleTr: 'DEHB vs Bipolar Bozukluk vs Borderline',
    titleEn: 'ADHD vs Bipolar Disorder vs Borderline Personality',
    entityATr: 'DEHB (Nörogelişimsel)',
    entityAEn: 'ADHD (Neurodevelopmental)',
    entityBTr: 'Bipolar & Borderline (Epizodik vs İlişkisel)',
    entityBEn: 'Bipolar (Episodic) & BPD (Relational)',
    overlapTr: 'Dürtüsellik, hızlı konuşma, öfke patlamaları, dikkat dağınıklığı ve duygusal oynaklık ortak belirtilerdir.',
    overlapEn: 'Impulsivity, distractibility, talkativeness, and emotional lability appear in all three.',
    distinctionsTr: [
      'DEHB çocukluktan beri (<12 yaş) kesintisiz/süreğen özellik taşır; uyku ihtiyacı bipolar gibi 2 saate düşmez.',
      'Bipolarite erişkinlikte epizodiktir (haftalar süren yüksek enerjili mani/hipomani + çökkünlük dönemleri). Borderline’da ise ruh hali dakika-saat içinde terk edilme/reddedilme tetikleriyle değişir.'
    ],
    distinctionsEn: [
      'ADHD is lifelong and chronic from childhood (<12 yrs) without distinct elevated mood episodes or grandiosity.',
      'Bipolar fluctuates across days–weeks independently of triggers; BPD shifts rapidly within hours in response to interpersonal cues.'
    ],
    diagnosticLimitationTr: 'DEHB’de %10–20 oranında bipolar komorbiditesi görülebilir; tek bir tanıya sığdırmak yerine zaman çizelgesi çıkarılmalıdır.',
    diagnosticLimitationEn: 'Construct a longitudinal life-chart rather than relying solely on current impulsivity.',
    canonicalTargetTr: '/bireysel/hastalik/dehb',
    canonicalTargetEn: '/en/everyone/condition/adhd',
    relatedPatientDisorder: 'adhd',
    references: ['NICE ADHD Guideline (NG87)', 'ISBD Differential Reviews']
  },
  {
    id: 'adhd-vs-autism-vs-audhd',
    domain: 'trauma_personality',
    titleTr: 'DEHB vs Otizm Spektrumu (OSB)',
    titleEn: 'ADHD vs Autism Spectrum Disorder',
    entityATr: 'Dikkat Eksikliği Hiperaktivite Bozukluğu (DEHB)',
    entityAEn: 'ADHD',
    entityBTr: 'Otizm Spektrum Bozukluğu (OSB)',
    entityBEn: 'Autism Spectrum Disorder (ASD)',
    overlapTr: 'Yürütücü işlev zorlukları, duyusal hassasiyet, aşırı odaklanma (hyperfocus) ve sosyal zorlanmalar sık birliktedir.',
    overlapEn: 'Executive dysfunction, hyperfocus, sensory overload, and social friction overlap substantially.',
    distinctionsTr: [
      'DEHB’de temel zorluk dikkat regülasyonu, dürtü kontrolü ve yenilik/dopamin arayışıdır (rutinden çabuk sıkılma).',
      'Otizmde çekirdek özellik sosyal-iletişimsel karşılıklılık farklılıkları, aynı/öngörülebilir rutine sıkı bağlılık ve kısıtlı yoğun özel ilgilerdir.'
    ],
    distinctionsEn: [
      'ADHD stems from novelty-seeking, reward-timing, and executive inhibition differences; routines feel boring.',
      'Autism features innate differences in social reciprocity/pragmatics plus strong preference for predictability, sameness, and deep special interests.'
    ],
    diagnosticLimitationTr: 'DSM-5’ten bu yana iki tanı birlikte konulabilmektedir (sık görülen komorbidite); otizmdeki duyusal donma DEHB dikkatsizliği sanılabilir.',
    diagnosticLimitationEn: 'Both frequently co-occur since DSM-5 permitted dual diagnosis; autism masking can obscure both.',
    canonicalTargetTr: '/bireysel/hastalik/otizm',
    canonicalTargetEn: '/en/everyone/condition/autism',
    relatedPatientDisorder: 'autism',
    references: ['DSM-5-TR Neurodevelopmental Disorders', 'NICE Autism & ADHD Guidelines']
  },
  {
    id: 'bpd-vs-npd',
    domain: 'trauma_personality',
    titleTr: 'Borderline Kişilik vs Narsistik Kişilik (BKB vs NKB)',
    titleEn: 'Borderline vs Narcissistic Personality Disorder',
    entityATr: 'Borderline Kişilik Bozukluğu',
    entityAEn: 'Borderline Personality Disorder',
    entityBTr: 'Narsistik Kişilik Bozukluğu (Büyüklenmeci / Kırılgan)',
    entityBEn: 'Narcissistic Personality Disorder (Grandiose / Vulnerable)',
    overlapTr: 'İdealizasyon–değersizleştirme döngüleri, eleştiriye aşırı tepki, boşluk hissi ve ilişki fırtınaları paylaşılır.',
    overlapEn: 'Both show idealization–devaluation shifts, hypersensitivity to criticism, and unstable relationships.',
    distinctionsTr: [
      'BKB’de asıl korku terk edilmektir; kişi yalnız kalmamak için kendini feda edebilir veya öz-zarar davranışı gösterebilir, kimliği dağılgandır.',
      'NKB’de asıl savunma yetersizlik/utançtan kaçınmak için üstünlük, özel muamele beklentisi veya hayranlık (aynalama) arayışıdır; empati ve özerklikte benmerkezci zırh belirgindir.'
    ],
    distinctionsEn: [
      'BPD organizes around fear of abandonment, identity diffusion, and self-harm distress.',
      'NPD defends against deep shame via entitlement, superiority, or vulnerable self-absorption requiring admiring selfobjects.'
    ],
    diagnosticLimitationTr: 'Kırılgan (gizli/vulnerable) narsisizm klinik pratikte sıkça BKB veya depresyonla karışır.',
    diagnosticLimitationEn: 'Vulnerable narcissism closely mimics BPD distress on brief screening.',
    canonicalTargetTr: '/bireysel/hastalik/borderline',
    canonicalTargetEn: '/en/everyone/condition/borderline',
    relatedPatientDisorder: 'borderline',
    references: ['Kernberg & Kohut Personality Formulation', 'DSM-5-TR']
  },
  {
    id: 'schizoid-vs-avoidant-vs-autism',
    domain: 'trauma_personality',
    titleTr: 'Şizoid Kişilik vs Çekingen Kişilik vs Otizm',
    titleEn: 'Schizoid PD vs Avoidant PD vs Autism Spectrum',
    entityATr: 'Şizoid Kişilik Örüntüsü',
    entityAEn: 'Schizoid Personality Pattern',
    entityBTr: 'Çekingen Kişilik vs Otizm',
    entityBEn: 'Avoidant PD & Autism',
    overlapTr: 'Hepsi sosyal izolasyon, yalnız aktiviteleri tercih etme ve sınırlı arkadaş çevresi gösterir.',
    overlapEn: 'All present with minimal social networks and strong preference for solitary routines.',
    distinctionsTr: [
      'Şizoid kişi gerçekten yakın ilişki arzusu duymaz ve yalnızlıktan rahatsız değildir (duygusal mesafe içsel tercihtir).',
      'Çekingen kişi ise yakınlığı çok arzular ama reddedilme korkusuyla geri durur. Otizmde ise erken çocukluktan gelen sosyal-pragmatik ipucu zorluğu ve duyusal/özel ilgi alanı örüntüsü vardır.'
    ],
    distinctionsEn: [
      'Schizoid individuals experience little intrinsic desire for social intimacy and are comfortable in solitude.',
      'Avoidant individuals crave connection painfully yet withdraw from shame; autism traces back to early developmental social-pragmatic and sensory differences.'
    ],
    diagnosticLimitationTr: 'Sosyal izolasyonun "isteksizlik" (şizoid) mi, "korku" (çekingen) mu yoksa "farklı nörogelişimsel iletişim" (otizm) mi olduğu sorulmadan tanı konulamaz.',
    diagnosticLimitationEn: 'Motivation behind solitude (indifference vs fear vs sensory/pragmatic overload) separates these three.',
    canonicalTargetTr: '/bireysel/hastalik/otizm',
    canonicalTargetEn: '/en/everyone/condition/autism',
    relatedPatientDisorder: 'autism',
    references: ['DSM-5-TR Differential for Cluster A/C and ASD']
  },
  {
    id: 'anorexia-vs-bulimia-vs-bed',
    domain: 'trauma_personality',
    titleTr: 'Anoreksiya vs Bulimiya vs Tıkınırcasına Yeme (BED)',
    titleEn: 'Anorexia Nervosa vs Bulimia vs Binge-Eating Disorder',
    entityATr: 'Anoreksiya Nervoza (AN)',
    entityAEn: 'Anorexia Nervosa',
    entityBTr: 'Bulimiya (BN) & Tıkınırcasına Yeme (BED)',
    entityBEn: 'Bulimia Nervosa & Binge-Eating Disorder',
    overlapTr: 'Yeme kontrolü kaybı korkusu, beden imgesi meşguliyeti ve metabolik/duygusal yük ortaktır.',
    overlapEn: 'Intense preoccupation with eating, weight/shape, and distress around food intake overlap.',
    distinctionsTr: [
      'Anoreksiyada belirgin düşük vücut ağırlığı, kilo alma fobisi ve beden algısı çarpılması vardır (kısıtlayıcı veya tıkınma-çıkarma alt tipi).',
      'Bulimiyada ağırlık genellikle normaldir ancak tekrarlayan tıkınma + kusma/laksatif/aşırı egzersiz telafisi vardır. BED’de tıkınma vardır ama düzenli telafi davranışı YOKTUR.'
    ],
    distinctionsEn: [
      'Anorexia involves persistent energy restriction yielding significantly low weight and fear of weight gain.',
      'Bulimia features recurrent binges WITH compensatory purging/exercise at normal/higher weight; BED features recurrent binges WITHOUT regular compensation.'
    ],
    diagnosticLimitationTr: 'Normal/yüksek kilolu bireylerde de ağır kısıtlayıcı "Atipik Anoreksiya" tıbbi bradikardi ve elektrolit riski taşıyabilir.',
    diagnosticLimitationEn: 'Atypical anorexia at normal BMI still carries severe medical risk of bradycardia and refeeding syndrome.',
    canonicalTargetTr: '/bireysel/hastalik/yeme-bozuklugu',
    canonicalTargetEn: '/en/everyone/condition/eating-disorders',
    relatedPatientDisorder: 'eating_disorders',
    references: ['NICE Eating Disorders Guideline (NG69)', 'DSM-5-TR']
  },
  {
    id: 'bdd-vs-ocd-vs-insight',
    domain: 'trauma_personality',
    titleTr: 'Beden Dismorfik Bozukluğu vs Yeme Bozukluğu vs OKB',
    titleEn: 'Body Dysmorphic Disorder vs Eating Disorder vs OCD',
    entityATr: 'Beden Dismorfik Bozukluğu (BDB)',
    entityAEn: 'Body Dysmorphic Disorder (BDD)',
    entityBTr: 'Yeme Bozukluğu & Genel OKB',
    entityBEn: 'Eating Disorders & General OCD',
    overlapTr: 'Sıkıntılı tekrarlayıcı düşünceler, ayna/kıyafet kontrolü ve güvence arama ortaktır.',
    overlapEn: 'Intrusive preoccupation, mirror checking, camouflaging, and reassurance-seeking overlap.',
    distinctionsTr: [
      'BDB’de odak belirli bir bedensel kusur algısıdır (burun, cilt, saç, yüz simetrisi, kas dismorfisi) ve gereksiz estetik müdahale talebi sıktır.',
      'Yeme bozukluklarında odak genel kilo/vücut yağıdır. Genel OKB ise temizlik, zarar veya dini/ahlaki içerik taşır.'
    ],
    distinctionsEn: [
      'BDD focuses on perceived defects in specific appearance features (skin, nose, hair, muscularity) driving dermatological/cosmetic requests.',
      'Eating disorders focus on body weight/shape; general OCD spans contamination, harm, or symmetry themes.'
    ],
    diagnosticLimitationTr: 'BDB’de içgörü yok düzeyinde ("kesin çirkinim") olabilir; bu tablo psikoz sanılıp gereksiz estetik operasyonlara yönlendirilmemelidir.',
    diagnosticLimitationEn: 'Absent-insight BDD beliefs require SSRI + BDD-CBT rather than repeated cosmetic procedures.',
    canonicalTargetTr: '/bireysel/hastalik/beden-dismorfik',
    canonicalTargetEn: '/en/everyone/condition/bdd',
    relatedPatientDisorder: 'bdd',
    references: ['NICE OCD/BDD Guideline (CG31)', 'Phillips BDD Monograph']
  },
  {
    id: 'dementia-vs-delirium-vs-pseudodementia',
    domain: 'psychosis_cognition',
    titleTr: 'Demans vs Deliryum vs Depresif Psödodemans',
    titleEn: 'Dementia vs Delirium vs Depressive Pseudodementia',
    entityATr: 'Deliryum (Akut Medikal Acil)',
    entityAEn: 'Delirium (Acute Medical Emergency)',
    entityBTr: 'Demans & Psödodemans',
    entityBEn: 'Dementia & Depressive Pseudodementia',
    overlapTr: 'Kafa karışıklığı, unutkanlık, dikkat kaybı ve günlük işlerde zorlanma üçünde de görülebilir.',
    overlapEn: 'All three impair memory, concentration, and instrumental daily functioning in older adults.',
    distinctionsTr: [
      'Deliryum saatler–günler içinde akut başlar, gün içinde dalgalanır ve dikkati sürdürme (alertness/uyduruk algılar) ağır bozulur—tıbbi neden (enfeksiyon, elektrolit, ilaç) acil aranır.',
      'Demans aylar–yıllar içinde sinsi ilerler ve bilinç açıktır; hasta hatalarını gizlemeye çalışır. Depresif psödodemansta ise kişi çabuk pes edip "bilmiyorum" der ve antidepresan tedaviyle bilişsel skorlar önemli ölçüde düzelir.'
    ],
    distinctionsEn: [
      'Delirium develops abruptly (hours–days) with fluctuating attention and level of consciousness—indicating urgent medical illness.',
      'Dementia progresses insidiously over months–years with intact alertness and confabulation; depressive pseudodementia features subacute onset, "I don’t know" answers, and improvement after mood treatment.'
    ],
    diagnosticLimitationTr: 'Demans hastasında yeni gelişen ani ajitasyon/konfüzyon her zaman üstüne eklenen deliryum (örn. İYE, hiponatremi) açısından taranmalıdır.',
    diagnosticLimitationEn: 'Sudden behavioral worsening in known dementia demands immediate screening for superimposed delirium.',
    canonicalTargetTr: '/bireysel/hastalik/demans',
    canonicalTargetEn: '/en/everyone/condition/dementia',
    relatedPatientDisorder: 'dementia',
    references: ['NICE Delirium CG103', 'DSM-5-TR Neurocognitive Disorders']
  },
  {
    id: 'hallucination-vs-illusion-vs-pseudo',
    domain: 'psychosis_cognition',
    titleTr: 'Halüsinasyon vs İllüzyon vs Psödohalüsinasyon',
    titleEn: 'Hallucination vs Illusion vs Pseudohallucination',
    entityATr: 'Gerçek Halüsinasyon',
    entityAEn: 'True Hallucination',
    entityBTr: 'İllüzyon & Psödohalüsinasyon',
    entityBEn: 'Illusion & Pseudohallucination',
    overlapTr: 'Kişinin olağandışı ses, görüntü veya dokunuş deneyimlediğini bildirmesi ortak noktadır.',
    overlapEn: 'All involve anomalous perceptual experiences reported by the patient.',
    distinctionsTr: [
      'İllüzyon gerçek bir dış uyaranın yanlış algılanmasıdır (karanlıkta paltodan insan silüeti görmek).',
      'Halüsinasyon hiç uyaran olmadan dış uzaydan gelen canlı ve gerçeklik hissi taşıyan algıdır. Psödohalüsinasyon ise zihnin içinden gelen, kişinin gerçek dışı olduğunu bildiği (yas, ağır stres/BKB) imgesel ses/görüntüdür.'
    ],
    distinctionsEn: [
      'An illusion misinterprets an existing external stimulus (a coat on a chair seen as a figure).',
      'A true hallucination arises in external objective space without stimulus; a pseudohallucination is localized inside the mind with intact reality insight (common in bereavement or BPD).'
    ],
    diagnosticLimitationTr: 'Uykuya dalarken (hipnagogik) veya uyanırken (hipnopompik) yaşanan tekil algılar psikoz değil uyku fizyolojisi fenomenidir.',
    diagnosticLimitationEn: 'Hypnagogic and hypnopompic experiences at sleep boundaries are normal physiology or narcolepsy cues, not psychosis.',
    canonicalTargetTr: '/bireysel/hastalik/sizofreni',
    canonicalTargetEn: '/en/everyone/condition/schizophrenia',
    relatedPatientDisorder: 'schizophrenia',
    references: ['Sims’ Symptoms in the Mind', 'Oyebode Descriptive Psychopathology']
  },
  {
    id: 'delusion-vs-overvalued-vs-obsession',
    domain: 'psychosis_cognition',
    titleTr: 'Sanrı vs Aşırı Değerlenmiş Fikir vs Obsesyon',
    titleEn: 'Delusion vs Overvalued Idea vs Obsession',
    entityATr: 'Sanrı (Delusion)',
    entityAEn: 'Delusion',
    entityBTr: 'Aşırı Değerlenmiş Fikir & Obsesyon',
    entityBEn: 'Overvalued Idea & Obsession',
    overlapTr: 'Kişinin zihnini yoğun şekilde meşgul eden ve ikna etmenin güç olduğu inanç/düşüncelerdir.',
    overlapEn: 'All represent persistent, preoccupying mental content that resists casual reassurance.',
    distinctionsTr: [
      'Sanrı aksine açık kanıtlara rağmen sarsılmaz biçimde doğru kabul edilen sabit yanlış inançtır (ego-sintonik, gerçeği değerlendirme bozuk).',
      'Obsesyonda kişi düşüncenin saçma/aşırı olduğunu bilir ama durduramaz (ego-distonik). Aşırı değerlenmiş fikirde ise (ör. BDB veya anoreksiya) kişiliğe bütünleşmiş, kültürel veya duygusal açıdan aşırı büyütülmüş tutku/inanç söz konusudur.'
    ],
    distinctionsEn: [
      'A delusion is a fixed false belief held with unshakeable certainty despite clear counterevidence.',
      'An obsession is recognized as unwanted/intrusive; an overvalued idea (as in anorexia or BDD) is passionately held and ego-syntonic without bizarre psychotic rupture.'
    ],
    diagnosticLimitationTr: 'Kültürel ve dini topluluklarca paylaşılan yaygın inançlar sanrı sayılmaz.',
    diagnosticLimitationEn: 'Culturally/subculturally shared beliefs do not meet criteria for delusions.',
    canonicalTargetTr: '/bireysel/hastalik/sizofreni',
    canonicalTargetEn: '/en/everyone/condition/schizophrenia',
    relatedPatientDisorder: 'schizophrenia',
    references: ['Jaspers General Psychopathology', 'DSM-5-TR Psychotic Spectrum']
  },
  {
    id: 'dpdr-vs-psychosis',
    domain: 'psychosis_cognition',
    titleTr: 'Depersonalizasyon / Derealizasyon (DPDR) vs Psikoz',
    titleEn: 'Depersonalization / Derealization (DPDR) vs Psychosis',
    entityATr: 'DPDR (Dissosiyatif Yabancılaşma)',
    entityAEn: 'Depersonalization / Derealization Disorder',
    entityBTr: 'Psikotik Gerçeklik Kopması',
    entityBEn: 'Psychotic Loss of Reality Testing',
    overlapTr: 'Her ikisinde de kişi "dünya değişti", "kendimi robot gibi hissediyorum" veya "sanki camın arkasındayım" diyebilir.',
    overlapEn: 'Patients in both states report feeling unreal, detached, robotic, or surrounded by fog.',
    distinctionsTr: [
      'DPDR’de gerçeği değerlendirme TAMAMEN SAĞLAMDIR: hasta "kendimi rüyada GİBİ hissediyorum ama biliyorum ki rüyada değilim" der ("sanki/as-if" niteliği).',
      'Psikozda ise "as-if" kaybolur: kişi gerçekten bedeninin değiştiğine, organlarının çürüdüğüne veya dünyanın simülasyonla yönetildiğine kesin inanır.'
    ],
    distinctionsEn: [
      'In DPDR, reality testing remains fully intact—the patient uses "as if" language ("I feel as if I am in a dream, though I know I am here").',
      'In psychosis, the "as-if" boundary dissolves into fixed delusional conviction.'
    ],
    diagnosticLimitationTr: 'DPDR’ye sıklıkla "acaba çıldırıyor muyum?" korkusu eşlik eder; hastaya gerçeklik testinin korunduğunu açıklamak büyük rahatlama sağlar.',
    diagnosticLimitationEn: 'Psychoeducation that DPDR reflects stress-induced perceptual detachment—not impending psychosis—dramatically lowers panic.',
    canonicalTargetTr: '/bireysel/hastalik/dissosiyatif',
    canonicalTargetEn: '/en/everyone/condition/dissociative',
    relatedPatientDisorder: 'dissociative',
    references: ['Sierra & Berrios Depersonalization Studies', 'DSM-5-TR DPDR']
  },
  {
    id: 'schizophrenia-vs-bipolar-psychosis',
    domain: 'psychosis_cognition',
    titleTr: 'Şizofreni vs Psikotik Özellikli Bipolar Bozukluk vs Şizoaffektif',
    titleEn: 'Schizophrenia vs Psychotic Bipolar vs Schizoaffective',
    entityATr: 'Şizofreni & Şizoaffektif Bozukluk',
    entityAEn: 'Schizophrenia & Schizoaffective Disorder',
    entityBTr: 'Psikotik Özellikli Bipolar Bozukluk',
    entityBEn: 'Bipolar Disorder with Psychotic Features',
    overlapTr: 'Hepsinde işitsel halüsinasyonlar, büyüklük/perseküsyon sanrıları ve akut dönem davranış dağınıklığı görülebilir.',
    overlapEn: 'All can present acutely with hallucinations, delusions, and disorganized behavior.',
    distinctionsTr: [
      'Psikotik özellikli bipolar bozuklukta psikotik belirtiler duygudurum epizodları süresince ortaya çıkar ve duygudurum atağıyla sınırlıdır; şizoaffektif bozukluk veya şizofreniden kesin ayrım için boylamsal klinik izlem gerekir.',
      'Şizoaffektifte duygudurum tamamen normalken en az 2 hafta tek başına psikoz yaşanması gerekir; şizofrenide ise duygudurum epizodu toplam sürenin azınlığında kalır ve negatif/bilişsel belirtiler sürer.'
    ],
    distinctionsEn: [
      'In psychotic bipolar disorder, psychotic symptoms appear exclusively during mood episodes.',
      'Schizoaffective requires >=2 weeks of psychosis WITHOUT mood symptoms plus mood episodes covering the majority of total illness; schizophrenia persists independently of mood episodes.'
    ],
    diagnosticLimitationTr: 'İlk psikoz epizodunda bu üç tabloyu kesin ayırmak her zaman mümkün değildir; uzunlamasına seyir netliği belirler.',
    diagnosticLimitationEn: 'First-episode presentations require longitudinal follow-up before crystallizing final diagnosis.',
    canonicalTargetTr: '/bireysel/hastalik/sizofreni',
    canonicalTargetEn: '/en/everyone/condition/schizophrenia',
    relatedPatientDisorder: 'schizophrenia',
    references: ['DSM-5-TR Schizoaffective Criterion C', 'Maudsley Psychosis Guidelines']
  },
  {
    id: 'fnd-vs-malingering-vs-neuro',
    domain: 'psychosis_cognition',
    titleTr: 'Fonksiyonel Nörolojik Bozukluk (FND) vs Nörolojik Hastalık vs Simülasyon',
    titleEn: 'Functional Neurological Disorder (FND) vs Structural Neuro vs Malingering',
    entityATr: 'Fonksiyonel Nörolojik Bozukluk (FND / Konversiyon)',
    entityAEn: 'Functional Neurological Disorder (FND)',
    entityBTr: 'Yapısal Nörolojik Hastalık & Bilinçli Simülasyon',
    entityBEn: 'Structural Neurologic Disease & Malingering',
    overlapTr: 'Güçsüzlük, bayılma benzeri nöbetler (PNES), yürüme bozukluğu veya duyusal kayıplar ortaktır.',
    overlapEn: 'Limb weakness, paroxysmal seizure-like events (PNES), tremor, or gait loss occur across categories.',
    distinctionsTr: [
      'FND "numara yapmak" (simülasyon) DEĞİLDİR—kişinin bilinçli kontrolü dışındadır ve pozitif muayene bulgularıyla (Hoover işareti, dikkat dağılınca titremenin durması vb.) dışlama değil olumlu tanı konur.',
      'Yapısal hastalıkta MR/EEG/EMG uyumludur. Simülasyonda ise dışsal çıkar (askerlik, tazminat, ceza indirimi) uğruna kasıtlı taklit vardır.'
    ],
    distinctionsEn: [
      'FND is involuntary ("software" network glitch, NOT malingering) and diagnosed via positive rule-in clinical signs like Hoover’s sign or entrainment.',
      'Structural neurologic disorders align with anatomic tracts/MRI/EEG; malingering is deliberate fabrication for external incentive.'
    ],
    diagnosticLimitationTr: 'FND tanısı koymak altta yapısal nörolojik hastalığın (örn. eşzamanlı epilepsi) bulunma olasılığını sıfırlamaz; vEEG altın standarttır.',
    diagnosticLimitationEn: 'Coexisting structural epilepsy occurs in ~10–15% of PNES—video-EEG remains essential for seizure events.',
    canonicalTargetTr: '/bireysel/hastalik/bedensellestirme',
    canonicalTargetEn: '/en/everyone/condition/somatization',
    relatedPatientDisorder: 'somatization',
    references: ['Stone & Carson FND Diagnostic Papers', 'DSM-5-TR FND']
  },
  {
    id: 'repression-vs-suppression-vs-denial',
    domain: 'psychodynamics',
    titleTr: 'Bastırma (Represyon) vs Baskılama (Supresyon) vs İnkar',
    titleEn: 'Repression vs Suppression vs Denial',
    entityATr: 'Bilinçdışı Savunmalar (Represyon & İnkar)',
    entityAEn: 'Unconscious Defenses (Repression & Denial)',
    entityBTr: 'Bilinçli Baskılama (Supresyon — Olgun)',
    entityBEn: 'Conscious Suppression (Mature)',
    overlapTr: 'Üçü de rahatsız edici düşünce, anı veya gerçeği o an için farkındalıktan uzaklaştırır.',
    overlapEn: 'All three temporarily remove distressing realities or impulses from immediate attention.',
    distinctionsTr: [
      'Supresyon (olgun): Kişi sorunu bilir ama iş/sınav bitene kadar bilinçli ve geçici olarak erteler.',
      'Represyon (nevrotik): Çatışma/dürtü bilinçdışı olarak bilinçten itilir. İnkar (ilkel): Dış dünyadaki apaçık somut gerçek ("kanser değilim/borç yok") reddedilir.'
    ],
    distinctionsEn: [
      'Suppression is deliberate, temporary postponement while acknowledging the issue.',
      'Repression unconsciously keeps internal desires/conflicts out of awareness; denial rejects observable external facts.'
    ],
    diagnosticLimitationTr: 'Klasik psikodinamik savunma hiyerarşisi klinik formülasyon aracıdır; bellek bilimi her travmatik unutmanın aynı mekanizmayla olduğunu doğrulamaz.',
    diagnosticLimitationEn: 'Psychodynamic defense classification aids clinical formulation rather than replacing empirical memory science.',
    canonicalTargetTr: '/psikodinamik',
    canonicalTargetEn: '/en/psychodynamic',
    references: ['Anna Freud Ego & Mechanisms of Defense', 'Vaillant Mature Defenses']
  },
  {
    id: 'transference-vs-countertransference',
    domain: 'psychodynamics',
    titleTr: 'Aktarım (Transference) vs Karşı-Aktarım (Countertransference)',
    titleEn: 'Transference vs Countertransference',
    entityATr: 'Aktarım (Hastadan/Danışandan Hekime)',
    entityAEn: 'Transference (Patient Toward Clinician)',
    entityBTr: 'Karşı-Aktarım (Klinisyenin Duygusal Tepkisi)',
    entityBEn: 'Countertransference (Clinician Emotional Reaction)',
    overlapTr: 'Terapötik ilişki içinde geçmiş ilişkisel şablonların güncel etkileşimde yeniden canlanmasıdır.',
    overlapEn: 'Both reflect activation of prior attachment templates inside the clinical encounter.',
    distinctionsTr: [
      'Aktarım hastanın erken bakım veren figürlere ait beklenti/korkularını ("beni de terk edeceksin") terapiste yöneltmesidir.',
      'Karşı-aktarım klinisyenin hastaya ve onun aktarımına verdiği duygusal yanıtlar bütünüdür (öfke, uykululuk, kurtarma arzusu); doğru analiz edilirse tanısal pusulaya dönüşür.'
    ],
    distinctionsEn: [
      'Transference projects patient’s developmental expectations onto the clinician.',
      'Countertransference encompasses clinician’s emotional responses—used diagnostically via supervision while protecting ethical boundaries.'
    ],
    diagnosticLimitationTr: 'Karşı-aktarım asla hastaya patolojik biçimde yansıtılmamalı veya sınır ihlaline zemin olmamalıdır.',
    diagnosticLimitationEn: 'Unexamined countertransference risks boundary violations; clinical supervision mitigates harm.',
    canonicalTargetTr: '/psikodinamik',
    canonicalTargetEn: '/en/psychodynamic',
    references: ['Gabbard Psychodynamic Psychiatry in Clinical Practice']
  },
  {
    id: 'splitting-vs-projective-id',
    domain: 'psychodynamics',
    titleTr: 'Bölme (Splitting) vs Yansıtma vs Yansıtmalı Özdeşim',
    titleEn: 'Splitting vs Projection vs Projective Identification',
    entityATr: 'Bölme & Yansıtma',
    entityAEn: 'Splitting & Simple Projection',
    entityBTr: 'Yansıtmalı Özdeşim (Klein)',
    entityBEn: 'Projective Identification (Klein)',
    overlapTr: 'Taşınması zor içsel duyguların ve ikircikli (iyi-kötü) algıların ilişkiyi polarize ettiği ilkel/erken savunmalardır.',
    overlapEn: 'Primitive defense mechanisms managing unbearable affect or ambivalence in relationships.',
    distinctionsTr: [
      'Bölme insanları ya "tam melek" ya "tam şeytan" kutuplarına ayırır. Basit yansıtmada kişi kendi öfkesini ötekine atfeder ama ötekinin davranışını değiştirmez.',
      'Yansıtmalı özdeşimde ise kişi karşısındakine bu duyguyu yalnızca atfetmekle kalmaz, bilinçdışı baskıyla karşısındakinin de gerçekten öyle hissetmesine ve davranmasına yol açar.'
    ],
    distinctionsEn: [
      'Splitting keeps all-good and all-bad representations separate; projection attributes unwanted traits outward.',
      'Projective identification goes further by subtly evoking that very emotion inside the recipient, creating an interpersonal enactment.'
    ],
    diagnosticLimitationTr: 'Psikodinamik teoride ekip bölünmesini önlemek için yatan hasta servislerinde ekip içi açık iletişim hayati önem taşır.',
    diagnosticLimitationEn: 'Recognizing splitting/projective identification prevents inpatient team polarization.',
    canonicalTargetTr: '/psikodinamik',
    canonicalTargetEn: '/en/psychodynamic',
    references: ['Klein Envy and Gratitude', 'Ogden Projective Identification']
  },
  {
    id: 'guilt-vs-shame',
    domain: 'psychodynamics',
    titleTr: 'Suçluluk (Guilt) vs Utanç (Shame)',
    titleEn: 'Guilt vs Shame',
    entityATr: 'Suçluluk ("Kötü bir davranış yaptım")',
    entityAEn: 'Guilt ("I did something bad")',
    entityBTr: 'Utanç ("Ben kötü ve kusurluyum")',
    entityBEn: 'Shame ("I am bad/defective")',
    overlapTr: 'Her ikisi de hata, kayıp veya sosyal yargı sonrası ortaya çıkan acı verici öz-bilinç duygularıdır.',
    overlapEn: 'Painful self-conscious emotions triggered by perceived transgression or inadequacy.',
    distinctionsTr: [
      'Suçluluk eyleme odaklanır ve telafi, özür, onarım motivasyonu doğurabilir.',
      'Utanç ise tüm benliği hedef alır, saklanma, yok olma, öfke patlaması veya kronik değersizlikle (travma, BKB, NKB) güçlü bağ kurar.'
    ],
    distinctionsEn: [
      'Guilt targets a specific behavior and often motivates apology and reparative action.',
      'Shame targets the whole core self, driving concealment, rage, or chronic self-loathing in trauma and personality pathology.'
    ],
    diagnosticLimitationTr: 'Psikotik veya ağır melankolik depresyonda "suçluluk" dahi gerçekdışı yıkım sanrısına dönüşebilir.',
    diagnosticLimitationEn: 'In melancholic/psychotic depression, guilt can cross into delusional self-condemnation.',
    canonicalTargetTr: '/psikodinamik',
    canonicalTargetEn: '/en/psychodynamic',
    references: ['Tangney & Dearing Shame and Guilt Research']
  },
  {
    id: 'cbt-vs-psychodynamic-vs-ipt-vs-dbt',
    domain: 'treatments_care',
    titleTr: 'BDT vs Psikodinamik vs Kişilerarası (IPT) vs DBT',
    titleEn: 'CBT vs Psychodynamic vs IPT vs DBT',
    entityATr: 'BDT & DBT (Yapılandırılmış Beceri & Şema)',
    entityAEn: 'CBT & DBT (Structured Skills)',
    entityBTr: 'Psikodinamik & IPT (İlişkisel & İçgörü)',
    entityBEn: 'Psychodynamic & IPT (Relational/Insight)',
    overlapTr: 'Hepsi depresyon, kaygı ve kişilik zorluklarında meta-analitik etkinlik göstermiş kanıta dayalı yaklaşımlardır; ortak belirleyici terapötik ittifaktır.',
    overlapEn: 'All hold empirical meta-analytic support across affective, anxiety, and relational conditions, anchored by the therapeutic alliance.',
    distinctionsTr: [
      'BDT güncel düşünce çarpıtmaları ve kaçınma davranışlarını ödevlerle değiştirir; DBT ağır duygu fırtınası ve öz-zararda kabullenme + beceri modülleri öğretir.',
      'IPT güncel yas, rol değişimi ve kişilerarası çatışmalara odaklanır; Psikodinamik terapi bilinçdışı tekrarlar ve aktarım örüntülerini çözer.'
    ],
    distinctionsEn: [
      'CBT targets maladaptive thoughts/avoidance; DBT adds radical acceptance and crisis skills for severe emotion dysregulation.',
      'IPT focuses strictly on current grief, disputes, and role transitions; Psychodynamic therapy explores unconscious patterns and transference.'
    ],
    diagnosticLimitationTr: 'Tek bir "en iyi terapi" yoktur; bozukluk, evre (örn. akut OKB için ERP) ve hasta tercihi seçimi belirler.',
    diagnosticLimitationEn: 'Match modality to specific clinical indications (e.g., ERP for OCD, DBT for recurrent self-harm).',
    canonicalTargetTr: '/bireysel/terapiler',
    canonicalTargetEn: '/en/everyone/therapies',
    references: ['APA Psychotherapy Evidence Guidelines', 'Wampold & Imel']
  },
  {
    id: 'ssri-vs-snri',
    domain: 'treatments_care',
    titleTr: 'SSRI vs SNRI Antidepresanlar',
    titleEn: 'SSRI vs SNRI Antidepressants',
    entityATr: 'SSRI (Seçici Serotonin Geri Alım İnhibitörü)',
    entityAEn: 'SSRI (Selective Serotonin Reuptake Inhibitors)',
    entityBTr: 'SNRI (Serotonin–Noradrenalin Geri Alım İnhibitörü)',
    entityBEn: 'SNRI (Serotonin–Norepinephrine Reuptake Inhibitors)',
    overlapTr: 'Majör depresyon, YAB, panik ve sosyal anksiyetede ilk basamak etkinlikleri benzerdir; tam etki için 4–8 hafta gerekir.',
    overlapEn: 'Comparable first-line efficacy across MDD, GAD, panic, and social anxiety; both require 4–8 weeks for full benefit.',
    distinctionsTr: [
      'SNRI’lar (venlafaksin, duloksetin) ek noradrenerjik blokajla nöropatik ağrı, fibromiyalji ve bazen ağır psikomotor yorgunlukta ek avantaj sunar.',
      'Ancak yüksek doz venlafaksin tansiyon yükseltebilir; ayrıca venlafaksin ve paroksetin kısa yarı ömrü nedeniyle en şiddetli kesilme belirtilerini oluşturur.'
    ],
    distinctionsEn: [
      'SNRIs (duloxetine, venlafaxine) add noradrenergic modulation useful in neuropathic pain and fibromyalgia.',
      'High-dose venlafaxine can elevate blood pressure, and venlafaxine/paroxetine carry higher discontinuation symptom intensity due to short half-lives.'
    ],
    diagnosticLimitationTr: 'Her iki grupta da bipolar hastada tek başına kullanım manik kayma riski taşır ve kademeli azaltma şarttır.',
    diagnosticLimitationEn: 'Screen for bipolarity before monotherapy and taper gradually upon cessation.',
    canonicalTargetTr: '/bireysel/ilaclar-sss',
    canonicalTargetEn: '/en/everyone/medications-faq',
    references: ['Maudsley Prescribing Guidelines', 'Cipriani Lancet Antidepressant NMA']
  },
  {
    id: 'antipsychotic-vs-mood-stabilizer',
    domain: 'treatments_care',
    titleTr: 'Antipsikotik vs Duygudurum Dengeleyici',
    titleEn: 'Antipsychotic vs Mood Stabilizer',
    entityATr: '2. Kuşak (Atipik) Antipsikotikler',
    entityAEn: 'Second-Generation Antipsychotics',
    entityBTr: 'Klasik Duygudurum Dengeleyiciler (Lityum, Valproat, Lamotrijin)',
    entityBEn: 'Mood Stabilizers (Lithium, Valproate, Lamotrigine)',
    overlapTr: 'Bipolar maniyi yatıştırmak ve relapsları önlemek için sıkça birlikte veya alternatif olarak kullanılırlar.',
    overlapEn: 'Both treat acute bipolar mood episodes and prevent longitudinal relapses.',
    distinctionsTr: [
      'Lityum idamede antisuicidal etki yönünden en güçlü gözlemsel ve meta-analitik birikime sahiptir (RKÇ verileri daha değişken olup ilaç güvenlik planının yerini tutmaz; tiroid/böbrek izlemi ister). Lamotrijin akut manide etkisizdir; başlıca bipolar depresif nükslerin önlenmesinde (idame) etkilidir.',
      'Atipik antipsikotikler (olanzapin, ketiapin, risperidon, aripiprazol) akut manide ve psikotik özellikli ataklarda çok hızlı etki gösterir; bazıları (ketiapin, lurasidon, kariprazin) akut bipolar depresyonda da etkilidir ve metabolik/ekstrapiramidal izlem gerektirir.'
    ],
    distinctionsEn: [
      'Lithium has the strongest observational and meta-analytic support for reduced suicide risk during maintenance (short-term RCT findings vary, and pharmacotherapy never substitutes for crisis safety planning). Lamotrigine is ineffective in acute mania and used primarily to prevent depressive relapses.',
      'SGAs provide rapid antimanic and antipsychotic control and treat acute bipolar depression (quetiapine, lurasidone, cariprazine), requiring metabolic/EPS monitoring.'
    ],
    diagnosticLimitationTr: 'Valproat teratojenite ve nörogelişimsel riskler nedeniyle doğurganlık çağında PPP olmaksızın kontrendikedir; bölgesel düzenlemeler (MHRA <55 yaş iki uzman kuralı vs EMA/TİTCK PPP + erkek önlemleri vs FDA) farklılaşır.',
    diagnosticLimitationEn: 'Valproate is contraindicated in childbearing potential without PPP; regional safeguards differ across MHRA (<55y two-specialist rule), EMA/TITCK (PPP + male precautions), and FDA.',
    canonicalTargetTr: '/bireysel/ilaclar-sss',
    canonicalTargetEn: '/en/everyone/medications-faq',
    references: ['CANMAT/ISBD Bipolar Pharmacotherapy', 'MHRA/EMA Valproate Rules']
  },
  {
    id: 'tolerance-vs-dependence-vs-addiction',
    domain: 'treatments_care',
    titleTr: 'Tolerans vs Fiziksel Bağımlılık vs Bağımlılık Hastalığı',
    titleEn: 'Tolerance vs Physical Dependence vs Addiction (SUD)',
    entityATr: 'Tolerans & Fiziksel Bağımlılık (Fizyolojik)',
    entityAEn: 'Tolerance & Physical Dependence (Physiological)',
    entityBTr: 'Kullanım Bozukluğu / Bağımlılık (Davranışsal)',
    entityBEn: 'Substance Use Disorder / Addiction',
    overlapTr: 'Uzun süreli kullanımda benzodiazepin, opioid, nikotin veya alkolde doz artışı ve kesilme tepkisi gelişebilir.',
    overlapEn: 'Chronic exposure across substances or certain medications alters neuroadaptation.',
    distinctionsTr: [
      'Tolerans aynı etki için doz ihtiyacı artması; fiziksel bağımlılık ise ilaç aniden kesilince yoksunluk/kesilme çıkmasıdır (SSRI kesilme sendromu bağımlılık DEĞİLDİR).',
      'Bağımlılık (Addiction/SUD) ise zarara rağmen kontrolsüz kullanım, şiddetli aşerme (craving) ve yaşam sorumluluklarının çökmesidir.'
    ],
    distinctionsEn: [
      'Tolerance (diminished response) and physical dependence (withdrawal upon cessation, seen even with beta-blockers or SSRI discontinuation) are normal physiology.',
      'Addiction (SUD) entails compulsive loss of control, intense craving, and continued use despite severe harm.'
    ],
    diagnosticLimitationTr: 'Antidepresan kesilirken baş dönmesi yaşamak hastayı "bağımlı" yapmaz; doğru bilgi tedaviyi gereksiz yere reddetmeyi önler.',
    diagnosticLimitationEn: 'Clarifying SSRI discontinuation vs true addiction prevents treatment stigma.',
    canonicalTargetTr: '/bireysel/ilaclar-sss',
    canonicalTargetEn: '/en/everyone/medications-faq',
    references: ['DSM-5-TR Substance Use Disorders', 'NIDA Tolerance vs Addiction']
  },
  {
    id: 'insomnia-vs-dswpd',
    domain: 'mood_anxiety',
    titleTr: 'İnsomni (Uykusuzluk) vs Gecikmiş Uyku Fazı (DSWPD)',
    titleEn: 'Chronic Insomnia vs Delayed Sleep-Wake Phase Disorder',
    entityATr: 'Kronik İnsomni Bozukluğu',
    entityAEn: 'Chronic Insomnia Disorder',
    entityBTr: 'Gecikmiş Uyku-Uyanıklık Fazı (DSWPD)',
    entityBEn: 'Delayed Sleep-Wake Phase Disorder (DSWPD)',
    overlapTr: 'Her iki durumda da kişi gece saat 23:00’te yatağa yattığında uyuyamaz ve ertesi iş/okul sabahı çok yorgun kalkar.',
    overlapEn: 'Both individuals struggle to fall asleep at conventional bedtimes and feel exhausted waking early.',
    distinctionsTr: [
      'İnsomnide fırsat ve esneklik olsa bile (tatilde öğlene kadar uyusa da) uyku kalitesi ve süresi bozuktur.',
      'DSWPD’de sirkadiyen saat 3–4 saat geçe kaymıştır: kişi kendi doğal saatinde (örn. 03:30–11:30) uyuyabildiğinde uyku süresi ve kalitesi tamamen normal ve dinlendiricidir.'
    ],
    distinctionsEn: [
      'Insomnia impairs sleep initiation/maintenance even when given unrestricted sleep opportunity on weekends/vacations.',
      'DSWPD shows normal, restorative sleep architecture when allowed to sleep on the delayed circadian schedule (e.g., 3 AM–11 AM).'
    ],
    diagnosticLimitationTr: 'DSWPD’ye klasik uyku ilacı vermek yerine düşük doz zamanlı melatonin ve sabah parlak ışık tedavisi daha etkilidir.',
    diagnosticLimitationEn: 'DSWPD responds to timed evening low-dose melatonin and morning bright light rather than chronic hypnotics.',
    canonicalTargetTr: '/bireysel/hastalik/uykusuzluk',
    canonicalTargetEn: '/en/everyone/condition/insomnia',
    relatedPatientDisorder: 'insomnia',
    references: ['AASM Circadian Rhythm Guidelines', 'ICSD-3']
  },
  {
    id: 'panic-attack-vs-panic-disorder',
    domain: 'mood_anxiety',
    titleTr: 'Tekil Panik Atak vs Panik Bozukluk',
    titleEn: 'Isolated Panic Attack vs Panic Disorder',
    entityATr: 'Panik Atak (Belirti Belirteci)',
    entityAEn: 'Panic Attack (Specifier)',
    entityBTr: 'Panik Bozukluk (Hastalık Tanısı)',
    entityBEn: 'Panic Disorder (Diagnosis)',
    overlapTr: 'Her ikisinde de kalp çarpıntısı, boğulma hissi, titreme ve kontrolü kaybetme korkusu içeren ani krizler yaşanır.',
    overlapEn: 'Both involve abrupt surges of intense fear accompanied by >=4 autonomic/cognitive symptoms.',
    distinctionsTr: [
      'Panik atak tek başına bir hastalık değildir; depresyonda, travmada, fobide veya yüksek kafein sonrasında da bir kez yaşanabilir.',
      'Panik Bozukluk tanısı için tekrarlayan beklenmedik ataklar VE en az 1 ay boyunca "ya yine olursa" beklenti anksiyetesi ya da kaçınma davranışı gerekir.'
    ],
    distinctionsEn: [
      'A panic attack is a symptom specifier occurring across PTSD, phobias, MDD, or medical/caffeine states.',
      'Panic disorder requires recurrent unexpected attacks PLUS >=1 month of persistent worry about future attacks or maladaptive avoidance.'
    ],
    diagnosticLimitationTr: 'Hayatında bir kez panik atak geçiren kişiye hemen kronik bozukluk tanısı etiketi yapıştırılmamalıdır.',
    diagnosticLimitationEn: 'A single transient attack without persistent anticipatory anxiety does not constitute Panic Disorder.',
    canonicalTargetTr: '/bireysel/hastalik/panik-atak',
    canonicalTargetEn: '/en/everyone/condition/panic',
    relatedPatientDisorder: 'panic',
    references: ['DSM-5-TR Panic Specifier & Panic Disorder']
  },
  {
    id: 'anxiety-vs-fear',
    domain: 'mood_anxiety',
    titleTr: 'Korku vs Anksiyete (Kaygı)',
    titleEn: 'Fear vs Anxiety',
    entityATr: 'Korku (Şimdiki Somut Tehdit)',
    entityAEn: 'Fear (Present Imminent Threat)',
    entityBTr: 'Anksiyete / Kaygı (Gelecek Belirsiz Tehdit)',
    entityBEn: 'Anxiety (Anticipated Future Threat)',
    overlapTr: 'Her ikisi de evrimsel koruma amaçlıdır ve otonomik uyarılmayı (kalp hızı, adrenalin, kas gerginliği) tetikler.',
    overlapEn: 'Both activate defensive survival physiology, autonomic arousal, and attentional vigilance.',
    distinctionsTr: [
      'Korku şu an var olan gerçek veya algılanan yakın bir tehlikeye verilen ani "savaş ya da kaç" tepkisidir (ömrü kısadır).',
      'Anksiyete ise gelecekteki belirsiz, olasılıksal bir tehdide karşı süregiden "tetikte bekleme, kas gerilimi ve önlem arama" halidir.'
    ],
    distinctionsEn: [
      'Fear is an immediate fight-or-flight response to a present imminent threat.',
      'Anxiety is sustained forward-looking vigilance, muscle tension, and avoidance ahead of uncertain future harm.'
    ],
    diagnosticLimitationTr: 'Her kaygı patolojik değildir; ancak tehdit olasılığıyla orantısız, kalıcı ve yaşamı kısıtlayan kaygı tedavi edilebilir.',
    diagnosticLimitationEn: 'Adaptive preparedness differs from disproportionate, impairing anxiety disorders.',
    canonicalTargetTr: '/bireysel/hastalik/anksiyete',
    canonicalTargetEn: '/en/everyone/condition/anxiety',
    relatedPatientDisorder: 'anxiety',
    references: ['DSM-5-TR Anxiety Disorders Introduction', 'LeDoux Fear vs Anxiety']
  }
];
