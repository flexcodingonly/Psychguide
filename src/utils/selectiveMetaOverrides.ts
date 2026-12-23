/**
 * Targeted, source-grounded SEO meta description overrides (Targeted SEO Repair 7.1).
 * Scope is strictly limited to:
 *  - Priority clinical routes whose shortened meta omitted essential differential/safety qualifiers,
 *  - Expanded A–Z routes that fell back to generic boilerplate,
 *  - Turkish routes with unclosed quotes or broken clause-sliced fragments.
 *
 * Page body text (lead, sections, citations, clinical tables) remains 100% unchanged.
 */
export const SELECTIVE_META_DESC_OVERRIDES: Record<string, string> = {
  // --- Curated Priority Clinical Repairs (plus Naloxone TR) ---
  '/klinik/tedaviler/naloxone':
    'Nalokson (opioid antagonisti): endikasyonlar, parenteral/intranazal doz, 30–90 dk yarı ömür (UGT2B7 glukuronidasyon) ve uzun etkili opioidlerde tekrarlayan solunum depresyonu (re-sedasyon) izlemi.',
  '/bireysel/belirtiler/normal-yaslanma-vs-mci-vs-demans':
    'Normal yaşlanmada geçici unutkanlık olağandır; Hafif Bilişsel Bozuklukta (MCI) bilişsel düşüşe karşın günlük bağımsızlık korunur, demansta ise fatura, ilaç ve özbakım için yardım gerekir.',
  '/bireysel/belirtiler/gebelikte-psikotrop-karar-dengesi':
    'Gebelikte bilimsel veri şunu söyler: "İlaç almamak sıfır risk değildir!" Tedavisiz ağır depresyon veya mani anne-fetüs riski taşır; LactMed/ACOG ışığında psikiyatri ve kadın doğum ortak kararı gerekir.',
  '/en/everyone/symptoms/valproate-reproductive-safety-restrictions':
    'Valproate carries high in-utero malformation (~10–11%) and neurodevelopmental risk (~30–40%); EMA, MHRA, TITCK, and FDA restrict childbearing-age use to strict Pregnancy Prevention Programs and male precautions.',
  '/bireysel/belirtiler/karma-ozellikli-duygudurum-donemi':
    'DSM-5-TR’de majör depresif, manik veya hipomanik epizotta günlerin çoğunda karşı kutuptan en az 3 özgül belirtinin bulunmasıdır; tek başına ajitasyon veya irritabilite karma özellik sayılmaz.',
  '/bireysel/belirtiler/duygu-durum-uyumlu-vs-uyumsuz-psikoz':
    'Depresyonda suçluluk-yıkım, manide büyüklük temalı sanrılar duygudurumla uyumludur; bunlarla bağdaşmayan takip veya düşünce kontrolü sanrıları duygudurumla uyumsuz psikozu gösterir.',
  '/bireysel/belirtiler/farkindalik-mindfulness-ve-klinik-sinirlari':
    'Bilinçli Farkındalık Temelli Bilişsel Terapi (MBCT) tekrarlayan depresyonda nüksü azaltır; ancak akut psikoz, aktif mani veya ağır travmatik dissosiyasyonda yoğun iç gözlem belirtileri artırabilir.',
  '/bireysel/belirtiler/kardiyak-noroleptik-malign-vs-serotonin':
    'Serotonin Sendromu saatler içinde hızla başlar ve klonus, hiperrefleksi ile titreme görülür; NMS ise günler içinde gelişir, kurşun boru rijiditesi, hiporefleksi ve yüksek CK ile seyreden acil tablodur.',
  '/bireysel/belirtiler/klozapin-anc-konstipasyon-rems-guncel':
    'Klozapin tedaviye dirençli şizofreni ve intihar riskinde en etkili ajandır; agranülositoz için ANC takibi, ölümcül ileus riskine karşı kabızlık önleme, miyokardit izlemi ve sigara dozu kontrolü şarttır.',
  '/bireysel/belirtiler/guvenlik-plani-klinik':
    'Kriz veya kendine zarar verme dürtüsü yükselmeden önce klinisyenle birlikte hazırlanan; erken uyarı işaretleri, yatıştırma adımları, ölümcül araç kısıtlaması ve acil hatları içeren 6 adımlı güvenlik planıdır.',
  '/bireysel/belirtiler/kardiyak-ikincil-kazanc-ve-yapay-temaruz':
    'Üç tablo ayrılır: (1) FND (konversiyon) istemsiz ve gerçektir; (2) Yapay Bozuklukta kişi dışsal çıkar olmadan hasta rolü için kasten belirti üretir; (3) Temaruzda ise rapor veya maddi çıkar için rol yapılır.',
  '/bireysel/belirtiler/kardiyak-psikiyatrik-genetik-kalitim':
    'Psikiyatrik hastalıklar tek bir genle aktarılmaz; küçük etkili binlerce varyantın oluşturduğu polijenik risk, erken yaşam stresi, uyku, madde kullanımı ve çevreyle etkileşir, kesin belirlenim değildir.',
  '/bireysel/belirtiler/kardiyak-polyvagal-gercek-sinirbilim':
    'Vagus (10. kraniyal sinir) ana parasempatik yoldur ve yavaş nefes HRV’yi destekleyebilir; ancak "tek tıkla vagus sıfırlama" iddiaları abartılıdır ve polivagal teorinin bazı anatomik varsayımları tartışmalıdır.',
  '/bireysel/belirtiler/kardiyak-ekstrapiramidal-tardif-ayrim':
    'Antipsikotik hareket yan etkilerinde tedavi tersidir: Akut distoni ve parkinsonizm ilk günlerde gelişir, biperidenle düzelir; Tardif Diskinezi ise aylarda çıkar, biperidenle kötüleşir ve VMAT2 inhibitörleriyle yönetilir.',
  '/en/everyone/symptoms/alzheimers-vs-vascular-vs-dlb-vs-ftd':
    'Dementia differential: Alzheimer’s (insidious memory decline), Vascular (stepwise/executive slowing), DLB (fluctuations, visual hallucinations, parkinsonism, RBD), and bvFTD (early personality/empathy loss).',
  '/en/everyone/symptoms/clinical-response-vs-remission-vs-recovery':
    'Mood course milestones: Response (>=50% reduction), Remission (near-complete resolution), Recovery (sustained remission >=2–6 months), Relapse (return during continuation), and Recurrence (new episode after recovery).',
  '/bireysel/belirtiler/korku-sartlanmasi-ve-sonme-ogrenmesi':
    'Korku koşullanmasında amigdala tehlike uyaranına alarm kurar; maruz bırakma terapisinde eski anı silinmez, bunun yerine vmPFC ve hipokampus "artık güvenli" diyen yeni bir baskılayıcı fren ağı oluşturur (sönme).',
  '/bireysel/belirtiler/valproat-reproduktif-guvenlik':
    'Valproat gebelikte doğumsal anomaliler ve nörogelişimsel bozukluk açısından yüksek risk taşır; doğurganlık çağındaki kadınlarda Gebelik Önleme Programı (PPP) olmadan kontrendikedir ve EMA/TİTCK erkek önlemleri içerir.',
  '/bireysel/belirtiler/kimyasal-dengesizlik-miti-vs-bilim':
    'Depresyon ve şizofreni tek bir nörotransmitter eksikliği-fazlalığı değildir; güncel nörobilim genetik duyarlılık, erken stres, inflamasyon, sinaptik plastiklik ve büyük beyin ağlarının etkileşimini inceler.',

  // --- Boilerplate-Regressed English Expanded A–Z Routes ---
  '/en/everyone/symptoms/atypical-depression-features':
    'DSM-5-TR specifier defined by preserved mood reactivity to positive events plus at least two features: hyperphagia/weight gain, hypersomnia, leaden paralysis, and interpersonal rejection sensitivity.',
  '/en/everyone/symptoms/what-is-complex-ptsd-cptsd':
    'ICD-11 diagnosis combining core PTSD symptoms with three Disturbances in Self-Organization domains: affect dysregulation, persistent negative self-concept/shame, and relationship difficulties after prolonged trauma.',
  '/en/everyone/symptoms/antisocial-personality-vs-psychopathy':
    'ASPD is a formal DSM-5-TR diagnosis of chronic rule-breaking, impulsivity, and conduct history before age 15; psychopathy is a clinical/forensic construct (PCL-R) marked by affective callousness and lack of remorse.',
  '/en/everyone/symptoms/adult-adhd-assessment-process':
    'Valid adult ADHD assessment requires a structured psychiatric interview confirming onset before age 12, impairment across >=2 settings, collateral history, and exclusion of sleep, mood, thyroid, or substance mimics.',
  '/en/everyone/symptoms/adult-autism-assessment-process':
    'Comprehensive adult ASD assessment integrates early developmental history, social-communication reciprocity, sensory processing, focused interests, and masking patterns using structured tools and clinical judgment.',
  '/en/everyone/symptoms/alcohol-withdrawal-and-delirium-tremens':
    'Potentially fatal emergency after abrupt cessation of heavy alcohol intake: early tremor/autonomic hyperactivity (6–24h), withdrawal seizures (12–48h), and Delirium Tremens (48–96h) with confusion and fever.',
  '/en/everyone/symptoms/medical-red-flags-in-psychiatry':
    'Clinical red flags pointing to medical, toxic, or autoimmune causes over primary psychiatric illness: first psychosis age >40, fever/abnormal vitals, delirium, visual/olfactory hallucinations, or focal deficits.',
  '/en/everyone/symptoms/behavioral-variant-frontotemporal-dementia-bvftd':
    'Pre-senile neurodegenerative syndrome targeting frontal/anterior temporal lobes, presenting with early disinhibition, apathy, loss of empathy, and hyperorality while memory stays relatively preserved early on.',
  '/en/everyone/symptoms/depressive-pseudodementia-vs-neurodegenerative-dementia':
    'Reversible cognitive impairment mimicking dementia during severe late-life depression—marked by "I don’t know" answers, distressed memory complaints, and mood-linked onset improving with antidepressant care.',
  '/en/everyone/symptoms/perimenopausal-mood-and-brain-fog':
    'Window of vulnerability during the menopausal transition when erratic estradiol/progesterone fluctuations and night sweats drive new or recurrent depression, anxiety, irritability, and transient brain fog.',
  '/en/everyone/symptoms/serotonin-5ht-receptor-diversity':
    'At least 14 distinct serotonin receptor subtypes mediate opposing effects: 5-HT1A supports anxiolysis, 5-HT2A/2C influence sleep, appetite, and sexual side effects, while gut/brainstem 5-HT3 mediates nausea.',
  '/en/everyone/symptoms/long-term-potentiation-ltp-and-ltd':
    'Activity-dependent synaptic plasticity: LTP strengthens active synapses via NMDA-driven AMPA insertion, while LTD weakens unused connections—forming the cellular basis of learning and therapy extinction.',
  '/en/everyone/symptoms/oxytocin-and-vasopressin-social-attachment':
    'Hypothalamic neuropeptides oxytocin and vasopressin regulate pair-bonding, parenting, and social salience; depending on context, oxytocin amplifies either attachment safety or in-group defensiveness.',
  '/en/everyone/symptoms/good-enough-parent-winnicott-holding':
    'Winnicott’s object-relations model proposes children thrive not with perfection, but with an attuned caregiver providing a reliable "holding environment" and tolerable frustrations that foster authentic selfhood.',
  '/en/everyone/symptoms/behavioral-activation-for-depression':
    'First-line evidence-based depression therapy using "outside-in" scheduling: rather than waiting for motivation, patients gradually re-engage in rewarding and mastery activities so mood and energy follow action.',
  '/en/everyone/symptoms/bipolar-depression-vs-unipolar-depression':
    'Clinically similar depressive episodes require different pharmacotherapy: bipolar depression prioritizes mood stabilizers/atypical antipsychotics (quetiapine, lurasidone, lithium, lamotrigine) due to switch risk.',
  '/en/everyone/symptoms/chronic-sleep-deprivation-psychiatric-effects':
    'Sustained sleep loss hyper-activates amygdala reactivity, impairs prefrontal working memory (mimicking ADHD), triggers bipolar manic switches, and beyond 48–72 hours can induce transient perceptual illusions.',
  '/en/everyone/symptoms/postpartum-psychosis-psychiatric-emergency':
    'Rare (~1–2 per 1,000 births) life-threatening emergency erupting within 3–14 days postpartum—marked by severe insomnia, rapid mood/mania shifts, delirium-like confusion, hallucinations, and infant-related delusions.',
  '/en/everyone/symptoms/ect-myths-vs-modern-anesthesia-evidence':
    'Modern ECT uses brief general anesthesia and muscle relaxation with full airway/cardiac monitoring—painless and vital for life-threatening catatonia, acute suicidal melancholia, postpartum psychosis, and severe TRD.',
  '/en/everyone/symptoms/ketamine-and-esketamine-evidence-and-limits':
    'NMDA glutamate modulators offering rapid depressive relief in TRD: intranasal esketamine holds FDA/EMA/MHRA approval under supervised clinic REMS monitoring, while IV racemic ketamine is used off-label.',
  '/en/everyone/symptoms/childhood-emotional-neglect-cen':
    'Failure of caregivers to notice, attune to, and validate a child’s emotional experiences—often leaving adults with chronic emptiness, alexithymia, self-doubt, and difficulty seeking support despite material care.',
  '/en/everyone/symptoms/mental-status-examination-mse-guide':
    'Psychiatry’s structured physical-exam equivalent recording Appearance, Behavior/Psychomotor state, Speech, Mood & Affect, Thought Process & Content, Perception, Cognition, Insight, and Judgment.',
  '/en/everyone/symptoms/medical-decision-making-capacity-four-pillars':
    'Task- and time-specific clinical assessment (Appelbaum) of medical consent/refusal capacity across four pillars: Understanding, Appreciation, Reasoning through risks/benefits, and Communicating a choice.',
  '/en/everyone/symptoms/lifestyle-psychiatry-exercise-light-evidence':
    'Meta-analyses show structured aerobic/resistance exercise, morning light, and Mediterranean nutrition meaningfully reduce mild-to-moderate depression as an adjunct—never replacing care in severe MDD or psychosis.',
  '/en/everyone/symptoms/alcohol-as-depressant-sleep-and-mood-trap':
    'Alcohol briefly hastens sleep onset via GABA-A potentiation, yet overnight clearance triggers sympathetic rebound, sleep fragmentation, REM suppression, worsened apnea, and heightened next-day anxiety/low mood.',
  '/en/everyone/symptoms/chronic-brain-model-vs-moral-failure-addiction':
    'Modern psychiatry views severe Substance Use Disorders not as moral failure, but as treatable biopsychosocial conditions altering reward, stress, and executive networks—managed with MOUD, therapy, and support.',
  '/en/everyone/symptoms/screening-scales-phq9-gad7-limitations':
    'Self-report tools (PHQ-9, GAD-7, ASRS) track screening and symptom trajectory but are NEVER standalone diagnoses: medical illness, grief, or bipolar depression score high without distinguishing underlying causes.',
  '/en/everyone/symptoms/mindfulness-mbct-clinical-scope-and-limits':
    'Structured nonjudgmental present-moment awareness: MBCT reduces relapse risk in recurrent MDD, yet unadapted intensive meditation can trigger distress or dissociation in acute psychosis, mania, or severe trauma.',
  '/en/everyone/symptoms/favorite-person-fp-attachment-dynamic':
    'A lay/community term—not a formal DSM-5-TR or ICD-11 diagnosis—used in borderline personality and anxious-attachment contexts to describe intense emotional reliance on one person whose response drives mood.',

  // --- Boilerplate-Regressed Turkish Expanded A–Z Routes ---
  '/bireysel/belirtiler/yuksek-islevsellikli-depresyon-kavrami':
    'DSM-5-TR veya ICD-11’de resmi tanı olmayan "yüksek işlevsellikli depresyon"; kişinin iş ve aile sorumluluklarını sürdürürken iç dünyada kronik çökkünlük, keyifsizlik ve tükenmişlik yaşamasını anlatan halk terimidir.',
  '/bireysel/belirtiler/travma-sonrasi-utanc-ve-ahlaki-yaralanma':
    'Ahlaki yaralanma, travma veya kriz koşullarında kişinin kendi temel değerlerini ihlal eden bir olaya tanık olması, engel olamaması ya da yapmak zorunda kalması sonrası gelişen derin utanç, suçluluk ve güven kaybıdır.',
  '/bireysel/belirtiler/kompleks-tssb-cptsd-nedir':
    'Kompleks TSSB (ICD-11), aylarca veya yıllarca süren kaçınılamaz travmalar sonrası klasik TSSB belirtilerine ek olarak duygu düzenleme güçlüğü, derin değersizlik/utanç ve ilişki kurma zorluğunun geliştiği tablodur.',
  '/bireysel/belirtiler/negatif-semptomlar-primer-vs-sekonder':
    'Şizofrenide duygulanım küntleşmesi, avolisyon, aloji, anhedoni ve sosyal çekilme hastalığın çekirdek yapısından (birincil) gelebileceği gibi depresyon, ilaç parkinsonizmi veya izolasyondan (ikincil) da doğabilir.',
  '/bireysel/belirtiler/sessiz-bpd-quiet-borderline-kavrami':
    'DSM-5-TR’de ayrı resmi alt tanı olmayan "sessiz BPD"; dışa vuruk öfke patlamaları yerine terk edilme korkusu, boşluk hissi, öz-eleştiri ve duygusal acıyı içine yönelten klinik örüntüyü anlatan popüler terimdir.',
  '/bireysel/belirtiler/reddedilme-duyarliligi-disforisi-rsd':
    'DSM-5-TR’de bağımsız tanı olmayan RSD; özellikle DEHB ve duygudurum hassasiyeti yaşayan bireylerin algılanan eleştiri, ret veya hayal kırıklığı karşısında saniyeler içinde ezici duygusal acı hissetmesini anlatır.',
  '/bireysel/belirtiler/kisisel-sosyal-pil-social-battery':
    'Resmi tıbbi tanı olmayan "sosyal pil"; içe dönük mizaç, sosyal kaygı veya otizm/DEHB’li bireylerde sosyal kurallara uyum ve maskeleme çabası sonrası enerji rezervlerinin hızla tükenip yalnız kalma ihtiyacını anlatır.',
  '/bireysel/belirtiler/zaman-korlugu-time-blindness':
    'DSM-5-TR’de bağımsız tanı olmayan "zaman körlüğü"; özellikle DEHB’de yürütücü işlev güçlüğü kapsamında zamanın geçişini sezme, süre tahmin etme ("zaman ufku" kısalığı) ve zamanında başlama zorluğunu tanımlar.',
  '/bireysel/belirtiler/dehb-gorev-felci-task-paralysis':
    'Resmi tanı olmayan "DEHB felci", yürütücü işlev başlatma (task initiation) güçlüğünü anlatır: Kişi bir görevi yapmayı çok istese de harekete geçemez ve artan bunaltı/suçlulukla donakalma yaşar.',
  '/bireysel/belirtiler/hiperodaklanma-hyperfocus':
    'Hiperfiksasyon/hiperodaklanma, DEHB’nin salt "dikkat eksikliği" değil "dikkat düzenleme bozukluğu" olduğunu gösterir: Sıkıcı görevlerde odak dağılırken yüksek ilgi veya aciliyet içeren işlere saatlerce kilitlenilebilir.',
  '/bireysel/belirtiler/eriskin-otizm-degerlendirme-sureci':
    'Erişkin otizm değerlendirmesi; erken çocukluk gelişim öyküsünü, sosyal-iletişim karşılıklılığını, duyusal duyarlılıkları, rutin ihtiyacını ve yıllar içinde öğrenilmiş maskeleme (kamuflaj) örüntülerini inceler.',
  '/bireysel/belirtiler/gec-uyku-fazi-sendromu-dswpd':
    'Gecikmiş Uyku-Uyanıklık Fazı Bozukluğu (DSWPD), biyolojik saatin toplum saatine göre 2–4 saat ileri kayması nedeniyle gece geç saatlere kadar uyuyamama, ancak kendi saatinde kesintisiz uyuyabilme durumudur.',
  '/bireysel/belirtiler/tikinircasina-yeme-binge-eating':
    'Tıkınırcasına yeme bozukluğu; kısa sürede kontrol kaybı hissiyle aşırı miktarda yemek yeme, fiziksel açlık olmadan gizlice yeme ve sonrasında yoğun utanç yaşamayla seyreden (telafi davranışı olmayan) yeme bozukluğudur.',
  '/bireysel/belirtiler/ortoreksiya-saglikli-yeme-takintisi':
    'DSM-5-TR’de müstakil tanı olmayan ortoreksiya nervoza; kilo vermekten çok "kusursuz/katkısız sağlıklı beslenme" kurallarına saplantılı bağlanma sonucu sosyal izolasyon ve ciddi beslenme yetersizliği gelişmesidir.',
  '/bireysel/belirtiler/kumar-bozuklugu-davranissal-bagimlilik':
    'DSM-5-TR’de madde kullanım bozukluklarıyla aynı bölümde sınıflanan ilk resmi davranışsal bağımlılık olan kumar bozukluğu; artan miktarlarla oynama, kayıpları kovalama, gizleme ve işlev kaybıyla seyreder.',
  '/bireysel/belirtiler/psikiyatride-tibbi-kirmizi-bayraklar':
    '40 yaş üstü ilk psikoz/kişilik değişimi, ateş/anormal vitaller, deliryum, görsel veya koku halüsinasyonları ve yeni fokal nörolojik bulgular; birincil psikiyatrik tanı öncesi acil tıbbi/nörolojik dışlama gerektirir.',
  '/bireysel/belirtiler/fonksiyonel-norolojik-bozukluk-fnd':
    'FND (Konversiyon), yapısal beyin hasarı olmaksızın beyin ağları arasındaki sinyal iletim bozukluğuna bağlı ortaya çıkan gerçek, istemsiz güçsüzlük, konuşma/yutma güçlüğü veya fonksiyonel nöbetlerdir (PNES).',
  '/bireysel/belirtiler/frontotemporal-demans-davranis-fark':
    'Genellikle 45–65 yaş arasında başlayan davranışsal varyant frontotemporal demans (bvFTD); erken bellek kaybından önce sosyal disinhibisyon, apati, empati sönmesi ve aşırı tatlı/yeme değişimiyle ortaya çıkar.',
  '/bireysel/belirtiler/iyi-yeterli-ebeveyn-winnicott':
    'Winnicott’a göre sağlıklı çocuk gelişimi için mükemmel değil, başlangıçta ihtiyaçlara duyarlı olup zamanla tolere edilebilir hayal kırıklıklarıyla özerkliğe alan açan "yeterince iyi" ebeveyn ve kucaklayıcı ortam gerekir.',
  '/bireysel/belirtiler/nesne-surekliligi-psikodinamik':
    'Psikodinamik duygusal nesne sürekliliği; sevilen kişi uzaktayken ya da onunla çatışma/hayal kırıklığı yaşandığında bile zihinde o kişiye dair sıcak, bütünlüklü ve güvenli içsel temsili koruyabilme kapasitesidir.',
  '/bireysel/belirtiler/yinelenme-zorlantisi-repetition-compulsion':
    'Yinelenme zorlantısı, kişinin geçmişteki travmatik veya hayal kırıklığı yaratan ilişkisel örüntüleri, bilinçli olarak istemediği halde benzer partnerler veya durumlar üzerinden tekrar tekrar yaşamasıdır.',
  '/bireysel/belirtiler/bilissel-carpitmalar-bdt-temel':
    'Beck ve Burns tarafından tanımlanan bilişsel çarpıtmalar; depresyon ve kaygı anında gerçekliği daraltan Ya Hep Ya Hiç, Zihin Okuma, Duygusal Akıl Yürütme ve Felaketleştirme gibi otomatik düşünce alışkanlıklarıdır.',
  '/bireysel/belirtiler/bilissel-esneklik-ve-act-ayrisma':
    'ACT modelinde bilişsel ayrışma, "ben yetersizim" düşüncesini mutlak gerçek sanıp yapışmak yerine "aklımdan böyle bir düşünce geçiyor" diyerek mesafe almayı ve değer verilen eylemlere yönelmeyi ifade eder.',
  '/bireysel/belirtiler/kisa-psikoterapi-turleri-genel-bakis':
    'Kanıta dayalı psikoterapilerde BDT düşünce-davranış döngüsünü, İPT yas ve ilişki krizlerini, DBT yoğun duygu patlamalarını, Psikodinamik/MBT ise bilinçdışı örüntü ve bağlanmayı çalışır; ortak güç terapötik ittifaktır.',
  '/bireysel/belirtiler/bipolar-depresyon-vs-unipolar':
    'Bipolar depresyon unipolara benzese de tedavisi farklıdır: Ketiapin, lurasidon, kariprazin, lamotrijin veya lityum ilk sıradadır; tek başına antidepresan (özellikle Bipolar I’de) manik kaymayı tetikleyebilir.',
  '/bireysel/belirtiler/kronik-uyku-yoksunlugu-etkileri':
    'Kronik uyku yoksunluğu amigdala tepkiselliğini artırır, DEHB’yi taklit eden dikkat dağınıklığı yaratır, bipolar hastalarda maniyi tetikleyebilir ve 48–72 saati aşan tam uykusuzlukta geçici algı bozulmalarına yol açabilir.',
  '/bireysel/belirtiler/ekstrem-travma-ikincil-travmatik-stres':
    'İkincil travmatik stres; sağlık çalışanları, kurtarma ekipleri veya hasta yakınlarının doğrudan travma yaşamadan başkalarının ağır acılarına tekrarlayan tanıklık sonucu kabus, tetikte olma ve duygusal uyuşma yaşamasıdır.',
  '/bireysel/belirtiler/postpartum-psikoz-acil-farki':
    'Her 1.000 doğumda 1–2 annede görülen hayatı tehdit eden acil tablodur: Doğum sonrası ilk 3–14 günde ani uykusuzluk, hızla dalgalanan duygudurum/mani, konfüzyon, halüsinasyon ve bebekle ilgili sanrılarla başlar.',
  '/bireysel/belirtiler/kardiyak-duygusal-yeme-uyku-apne-tarama':
    'DSM-5-TR tanısı olmayan Impostor fenomeni (Clance & Imes); kişinin açık nesnel başarılarına rağmen içten içe "yeterince iyi değilim, şans eseri buradayım ve yakında anlaşılacak" kaygısı taşımasıdır.',
  '/bireysel/belirtiler/kardiyak-duyusal-uyum-tuketimi-hobi':
    'Resmi tanı olmayan doomscrolling; kriz veya belirsizlik dönemlerinde tehlikeyi kontrol etme içgüdüsüyle gece saatlerce felaket haberleri kaydırmanın tehdit algısını daha da tırmandırıp uykuyu bozduğu döngüdür.',
  '/bireysel/belirtiler/kardiyak-mental-durum-muayenesi-mse':
    'Mental Durum Muayenesi (MSE), psikiyatrinin fizik muayenesidir: Görünüm, davranış/psikomotor hal, konuşma, duygudurum-affekt, düşünce süreci ve içeriği, algı, biliş, içgörü ve yargılama sistematik kaydedilir.',
  '/bireysel/belirtiler/kardiyak-karar-verme-ehliyeti-kapasite':
    'Appelbaum’un dört ölçütüne göre tıbbi karar verme kapasitesi; hastanın (1) bilgiyi anlama, (2) durumu kendine uygulama, (3) seçenekleri tartma ve (4) tutarlı bir tercih ifade etme yetilerinin değerlendirilmesidir.',
  '/bireysel/belirtiler/kardiyak-sosyal-belirleyiciler-sdoh':
    'Ruh sağlığının sosyal belirleyicileri; yoksulluk, güvencesiz iş, barınma kaygısı, göç/savaş travması, yalnızlık ve ayrımcılığın hem psikiyatrik risk yükünü hem de tedaviye erişimi doğrudan etkilediğini gösterir.',
  '/bireysel/belirtiler/lityum-ve-nsaii-ilac-etkilesimi':
    'Lityum böbrekten sodyuma benzer atıldığı için ibuprofen/naproksen/diklofenak gibi NSAİİ’ler, tiyazid diüretikleri, ACE inhibitörleri ve dehidratasyon lityum atılımını azaltarak kan düzeyini toksik sınıra çıkarabilir.',
  '/bireysel/belirtiler/uyku-apnesi-ve-psikiyatri-maskesi':
    'Obstrüktif uyku apnesi (OSA), uyku boyunca tekrarlayan solunum durmaları ve oksijen düşüşleriyle gündüz şiddetli bitkinlik, dikkat dağınıklığı, sinirlilik ve tedaviye dirençli depresyon tablosunu taklit edebilir.',
  '/bireysel/belirtiler/yuksek-potensli-uyarici-ve-psikoz-riski':
    'Metamfetamin, yüksek doz amfetamin veya kokain gibi güçlü dopaminerjik uyarıcılar özellikle uykusuzlukla birleştiğinde akut paranoid sanrılar, takip korkusu ve görsel/dokunsal halüsinasyonları tetikleyebilir.',
  '/bireysel/belirtiler/psikodinamik-aktarim-odakli-tfp-ozet':
    'Otto Kernberg ve ekibince geliştirilen Aktarım Odaklı Psikoterapi (TFP); ağır kişilik örgütlenmelerinde bölünmüş kendilik ve nesne tasarımlarının güncel aktarım ilişkisi içinde bütünleştirilmesini hedefler.',
  '/bireysel/belirtiler/body-doubling-eslik-etme':
    'Body doubling (eşlikli çalışma), özellikle DEHB veya yürütücü işlev güçlüğü yaşayan bireylerde aynı ortamda veya çevrim içi oturumda sessizce çalışan birinin varlığıyla göreve başlama ve dikkati sürdürmeyi kolaylaştırır.',

  // --- Broken-Quote & Clause-Fragment Turkish Routes ---
  '/bireysel/belirtiler/zarar-ve-tabu-obsesyonlari-hakkinda':
    'Zarar ve tabu obsesyonları; kişinin değerlerine tamamen zıt biçimde zihne istemsizce düşen ("sevdiklerime zarar verir miyim"), kişiyi dehşete düşüren ancak gerçek eyleme dökülme riski taşımayan OKB takıntılarıdır.',
  '/bireysel/belirtiler/dini-ve-ahlaki-okb-scrupulosity':
    'Dini ve ahlaki OKB (scrupulosity), kişinin değerleri çerçevesinde sürekli "istemeden günah işledim mi veya haksızlık ettim mi?" korkusuyla aşırı tekrarlayan arınma, dua ya da onay arama döngüsüne girmesidir.',
  '/bireysel/belirtiler/kardiyak-surekli-asiri-dusunme-overthinking':
    '"Aşırı düşünme" üç farklı zihinsel döngünün ortak halk adıdır: Geleceğe dönük "ya kötü bir şey olursa?" endişesi (Anksiyete), geçmişe odaklı ruminasyon (Depresyon) ve istemsiz intruzif obsesyonlar (OKB).',
  '/bireysel/belirtiler/dissosiyatif-kimlik-cogul-kimlik-dikkat':
    'Dissosiyatif Kimlik Bozukluğu, erken çocukluktaki ağır ve kronik travma zemininde kimlik bütünleşmesinin bozulduğu; benlik algısında belirgin kopukluklar ve günlük olaylarda tekrarlayıcı amnezinin görüldüğü bozukluktur.',
  '/bireysel/belirtiler/arfid-kacingan-kisitli-yeme':
    'ARFID, anoreksiya veya bulimiadan farklı olarak beden/kilo algısı bozukluğu olmaksızın; doku/koku hassasiyeti, boğulma korkusu veya yemeğe ilgisizlik nedeniyle ciddi kilo kaybı ve besin eksikliği gelişmesidir.',
  '/bireysel/belirtiler/internet-ve-oyun-bozuklugu-icd11':
    'WHO ICD-11 tarafından resmi tanı kabul edilen oyun oynama bozukluğu; kişinin oyun üzerindeki kontrolünü kaybetmesi, oyunu uyku ve sorumlulukların önüne koyması ve olumsuz sonuçlara rağmen >=12 ay sürdürmesidir.',
  '/bireysel/belirtiler/trikotillomani-ve-bfrb':
    'Trikotillomani (tekrarlayıcı saç/kaş/kirpik yolma) ve ekskoriyasyon (deri yolma bozukluğu); kişinin durdurma çabalarına rağmen gerginlik veya odaklanma anında bedenine yönelik zararlı tekrarlayıcı davranışlardır.',
  '/bireysel/belirtiler/esrar-psikoz-ve-dpdr-riski':
    'Özellikle yüksek THC oranlı esrar veya sentetik kannabinoidler ("bonzai"), yatkın ergen ve genç erişkinlerde akut paranoya ve psikozu doğrudan tetikleyebilir; bazı kişilerde uzun süren DPDR başlatabilir.',
  '/bireysel/belirtiler/kendi-kendini-gerceklestiren-aktarim':
    'Melanie Klein ve Thomas Ogden tarafından tanımlanan projektif özdeşimde kişi; dayanamadığı bir duyguyu karşıya yansıtmakla kalmaz, ince davranışlarla karşı tarafı da o duyguyu hissedecek şekilde etkiler.',
  '/bireysel/belirtiler/kardiyak-duygusal-ihmal-cocukluk':
    'Çocukluk çağı duygusal ihmali, belirgin fiziksel travmaların aksine; çocuğun duygusal ihtiyaçlarının, korkularının ve üzüntülerinin bakım veren tarafından fark edilmemesi, küçümsenmesi veya karşılıksız bırakılmasıdır.',
  '/bireysel/belirtiler/kardiyak-gecis-panik-ve-nefes-egzersizi':
    'Yoğun flashback, derealizasyon veya panik anında dikkati bilinçli olarak 5 duyuya (5-4-3-2-1 tekniği) ve uzatılmış yavaş nefes vermeye yönlendirerek sinir sistemini "şu an ve güvendesin" noktasına çeken hızlı beceridir.',
  '/bireysel/belirtiler/kardiyak-biopsikososyal-formulasyon-4p':
    'Engel’in Biyopsikososyal modeliyle hastayı tek tanı koduna sıkıştırmak yerine; biyolojik, psikolojik ve sosyal katmanlarda hazırlayıcı, tetikleyici, sürdürücü ve koruyucu (4P) etkenler bütüncül değerlendirilir.',
  '/bireysel/belirtiler/kardiyak-madde-bagimliligi-ozur-modeli':
    'Modern psikiyatri bağımlılığı ahlaki bir kusur değil; genetik yatkınlık, erken travma, sosyal çevre ve ödül-stres devrelerinin nöroplastik olarak yeniden şekillendiği tedavi edilebilir kronik bir tıbbi durum görür.',
  '/noropsikiyatri/yapisal-mri-atrofi-ve-beyaz-madde-paternleri':
    'Yapısal beyin MRI yalnızca kitleleri dışlamak için değil; demans sendromlarında bölgesel atrofi imzalarını (Alzheimer meziyal temporal, bvFTD frontotemporal) ve vasküler beyaz madde yükünü değerlendirmek için kritiktir.',

  // --- SEO Meaning Recovery 7.2: 25 Truncated Symptom & Adverse-Effect Short Routes ---
  '/bireysel/belirtiler/pure-o-saf-obsesyonel-okb-kavrami':
    '"Pure-O" resmi DSM-5-TR tanısı değildir; el yıkama gibi dışsal ritüeller yerine zihinsel sayma, dua tekrarlama, niyet sorgulama ve gizli güvence aramanın baskın olduğu OKB görünümünü anlatır.',
  '/bireysel/belirtiler/kafam-susmuyor-yarisan-dusunce-halk':
    'Zihnin kontrolsüzce düşünceden düşünceye atlaması üç ayrı tabloda görülür: anksiyetede endişe döngüsü, DEHB’de dağınık fikir sıçraması, bipolar mani/hipomanide ise uykusuz basınçlı fikir uçuşması.',
  '/bireysel/belirtiler/duygu-patlamasi-ve-ofke-nobeti':
    'Küçük engellenmelere karşı orantısız öfke patlamaları tek bir tanıya özgü değildir; depresyon (özellikle erkeklerde ve gençlerde), DEHB, travma, borderline örüntü veya bipolar karma dönemlerin ortak alarmı olabilir.',
  '/bireysel/belirtiler/kling-ekstrakampin-halusinasyon':
    'Ekstrakampin halüsinasyon, duyusal menzil dışından gelen algı yaşantısıdır — örneğin göz kapalıyken tam ensesinin arkasında birini gördüğünü veya kilometrelerce öteden fısıltı duyduğunu deneyimlemektir.',
  '/bireysel/belirtiler/kardiyak-narsistik-kirilganlik':
    'Narsisistik patoloji yalnızca açık büyüklenmecilikle görülmez; kırılgan/örtük biçimde kişi dışarıdan çekingen ve hassas görünürken iç dünyada aşırı hak görme, kıskançlık ve öfkeli mağduriyet yaşar.',
  '/en/everyone/symptoms/ocd-vs-ocpd-personality':
    'In OCD, intrusive obsessions and compulsions feel alien and distressing (ego-dystonic); in OCPD, rigid perfectionism, orderliness, and control align with identity (ego-syntonic) without true obsessions.',
  '/en/everyone/symptoms/benzodiazepine-dependence-and-safe-tapering':
    'Chronic benzodiazepine exposure causes GABA-A receptor adaptation; abrupt cessation risks severe rebound anxiety, insomnia, autonomic instability, and seizures—requiring gradual clinician-guided tapering.',
  '/bireysel/belirtiler/lewy-cisimcikli-demans-ozeti':
    'Lewy cisimcikli demans (DLB), Alzheimer sonrası sık görülen demanslardandır: erken dikkat/uyanıklık dalgalanmaları, belirgin görsel halüsinasyonlar, REM uyku davranış bozukluğu ve spontan parkinsonizmle tanınır.',
  '/en/everyone/symptoms/clozapine-anc-monitoring-constipation-rems-update':
    'Clozapine is uniquely effective for treatment-resistant schizophrenia and suicidality; safe care mandates ANC/neutrophil tracking, constipation prevention against fatal ileus, early myocarditis checks, and smoking tracking.',
  '/en/everyone/symptoms/chemical-imbalance-myth-vs-modern-neuroscience':
    'Psychiatric conditions are NOT simple single-molecule deficits ("low serotonin" alone); neuroscience links genetics, stress, synaptic plasticity, neuroendocrine/immune signaling, and distributed brain networks.',
  '/bireysel/belirtiler/serotonin-reseptor-cesitliligi':
    'En az 14 farklı serotonin reseptörü karşıt etkiler taşır: aynı serotonin artışı 5-HT1A üzerinden kaygıyı azaltırken, 5-HT2A üzerinden cinsel yan etki ve uyku bölünmesine, 5-HT3 üzerinden bulantıya yol açabilir.',
  '/en/everyone/symptoms/fear-conditioning-and-extinction-learning':
    'Fear conditioning pairs neutral cues with threat via amygdala plasticity; exposure-based extinction does NOT erase old memory—vmPFC and hippocampus build a competing safety-inhibitory trace.',
  '/en/everyone/symptoms/qeeg-brainwaves-biomarkers-clinical-limits':
    'Standard EEG is indispensable for seizures, encephalopathy, and sleep disorders; commercial claims that qEEG or SPECT alone can diagnose depression, ADHD, or autism or pick psychotropics lack clinical validity.',
  '/bireysel/belirtiler/golge-ve-bireylesme-jung':
    'Jung psikolojisinde "Persona" toplumsal maskedir; "Gölge" bastırılan kıskançlık, öfke veya yaratıcı potansiyelleri taşır. Bireyleşme ise gölgeyle yüzleşerek parçalı yönleri olgun kişilikte bütünleştirmektir.',
  '/en/everyone/symptoms/psychopharmacology-core-principles-overview':
    'Core psychopharmacology bridges Pharmacokinetics (absorption, hepatic/renal clearance, half-life) and Pharmacodynamics (receptor affinity, partial agonism, and downstream plasticity explaining the 2–6 week onset lag).',
  '/bireysel/belirtiler/kardiyak-anksiyete-vs-dehb-farki':
    'Anksiyete ve DEHB’nin ikisi de dikkat dağınıklığı yapar ancak mekanizma farklıdır: anksiyetede odağı felaket senaryoları böler (kaygı geçince düzelir), DEHB’de ise çocukluktan beri dikkat düzenleme güçlüğü sürer.',
  '/en/everyone/symptoms/overthinking-worry-vs-rumination-vs-obsessions':
    '"Overthinking" spans three distinct clinical loops: future-oriented catastrophe Worry (anxiety), past-focused self-critical Rumination (depression), and intrusive ego-dystonic Obsessions plus mental rituals (OCD).',
  '/bireysel/belirtiler/kardiyak-agorafobi-panik-iliskisi':
    'Agorafobi yalnızca "açık meydan korkusu" değildir; panik, baş dönmesi veya acil durumda hemen kaçamayacağı ya da yardım bulamayacağı kaygısıyla toplu taşıma, AVM, sıra veya ev dışı ortamlardan kaçınmadır.',
  '/bireysel/belirtiler/kardiyak-rehabilitasyon-iyilesme-modeli':
    'Klinik iyileşme belirti azalmasını ölçerken Kişisel İyileşme (Recovery Model), kalıntı belirtiler sürse bile bireyin bağ, umut, kimlik, anlam ve güçlenme (CHIME) ilkeleriyle yaşamının direksiyonuna geçmesidir.',
  '/bireysel/belirtiler/nrem-parasomni-uyurgezerlik-ve-gece-teroru':
    'NREM parasomnileri derin yavaş dalga (N3) uykusundan tam uyanamama sonucu gecenin ilk üçte birinde çıkar; kişi gözü açık yürüyebilir veya çığlıkla oturabilir ancak otonom uyarıma karşın sabah olayı hatırlamaz.',
  '/en/everyone/symptoms/medication-adherence-vs-compliance':
    'Modern care shifts from passive compliance to collaborative adherence; nonadherence typically reflects unaddressed side effects, premature remission assumptions, cost, stigma, or forgetfulness rather than defiance.',
  '/bireysel/belirtiler/yuksek-duygudurum-spektrumu-ve-uyku-ihtiyaci':
    'Uykusuzlukta kişi uyumak ister, uyuyamaz ve ertesi gün bitkin düşer; bipolar hipomani/manideki "uyku ihtiyacında azalma" ise yalnızca 2–3 saat uyuyup olağanüstü enerjik, hızlı ve dinlenmiş hissetmektir.',
  '/en/everyone/symptoms/me-cfs-post-exertional-malaise-vs-depression':
    'ME/CFS is a multisystem medical condition distinct from depression: its hallmark is Post-Exertional Malaise (PEM)—delayed worsening of fatigue, brain fog, and orthostasis after minor exertion unlike exercise-responsive MDD.',
  '/ilaclarin-psikiyatrik-yan-etkileri/levotiroksin-fazla-doz-anksiyete-uykusuzluk':
    'Levotiroksin uygun replasman dozlarında güvenlidir; ancak aşırı dozla gelişen tirotoksikoz çarpıntı, tremor, irritabilite, anksiyete ve uykusuzluğu tetikleyebilir, TSH kontrolü ayırıcı tanıda esastır.',
  '/en/psychiatric-side-effects-of-medications/levothyroxine-overreplacement-anxiety-insomnia':
    'Levothyroxine is safe at physiological replacement doses; excess exposure causing thyrotoxicosis can provoke palpitations, tremor, irritability, anxiety, and insomnia—requiring TSH verification over blind anxiolytics.',
  // --- Full 990 semantic audit: limited, source-backed repair batch (SEO 7.6) ---
  '/en/everyone/symptoms/mood-swings':
    'Mood swings can involve rapid affective shifts or sustained mood episodes. Episode duration, triggers, energy and reduced sleep need help distinguish bipolar and other presentations.',
  '/en/everyone/symptoms/intrusive-thoughts':
    'Intrusive thoughts are unwanted images, impulses or ideas; they also occur in healthy people. In OCD, their interpretation can drive distress and compulsive rituals.',
  '/en/everyone/symptoms/d-j-vu':
    'Déjà vu is an unexpected sense of familiarity. Occasional episodes may be benign; recurrent spells with rising epigastric sensation or impaired awareness warrant assessment for focal seizures.',
  '/en/everyone/symptoms/mutism':
    'Mutism is absence or marked reduction of speech; assess catatonia, severe depression, neurologic causes and selective mutism. Sudden onset warrants evaluation for acute illness.',
  '/en/everyone/symptoms/parasomnias':
    'Parasomnias are unwanted behaviors during sleep, including NREM sleepwalking and REM dream enactment. Violent dream enactment merits sleep and neurologic evaluation.',
  '/en/everyone/symptoms/impaired-concentration':
    'Impaired concentration can reflect ADHD, anxiety, poor sleep, depression or medical causes. Developmental history and new-onset symptoms help guide differential assessment.',
  '/en/everyone/symptoms/functional-neurological-disorder-fnd':
    'Functional neurological disorder (FND) causes genuine, involuntary symptoms such as weakness, tremor or seizures. Diagnosis uses positive signs, not normal brain imaging alone.',
  '/en/clinical/disorders/adhd':
    'Adult ADHD is a neurodevelopmental condition involving persistent inattention and/or hyperactivity-impulsivity, onset during childhood, functional impairment and assessment for other causes.',
  '/en/clinical/disorders/schizoaffective':
    'Schizoaffective disorder combines schizophrenia-spectrum psychotic symptoms with major mood episodes; diagnosis depends on longitudinal timing of psychosis and mood symptoms.',
  '/bireysel/hastalik/borderline':
    'Borderline (sınırda) kişilik bozukluğu; duygu düzenleme, benlik algısı ve ilişkilerde süreğen güçlüklerle ilişkilidir. Psikoterapi temel tedavi yaklaşımıdır.',
  '/merak/limerence':
    'Limerence, belirli bir kişiye yönelik yoğun ve tekrarlayıcı romantik zihinsel uğraşı anlatır. Karşılık görme beklentisi belirgindir; bağımsız bir psikiyatrik tanı değildir.',
  '/en/curiosity/limerence':
    'Limerence is persistent, involuntary romantic preoccupation and heightened sensitivity to reciprocation. It is a research concept, not an independent psychiatric diagnosis.',
  '/merak/parasocial-relationships':
    'Parasosyal ilişki, ünlü veya dijital figürle hissedilen tek taraflı duygusal yakınlıktır. Tek başına hastalık değildir; işlev kaybı ve gerçek ilişkiler üzerindeki etkisi değerlendirilir.',
  '/merak/ai-companion-attachment':
    'Sohbet botlarıyla duygusal bağ, destek ve anlaşılma hissi sağlayabilir; ancak yapay zekânın insan gibi yanıt vermesi karşılıklı insan ilişkisi kurulduğu anlamına gelmez.',
  '/merak/fearful-avoidant-attachment':
    'Korkulu-kaçıngan bağlanma, yakınlık arayışıyla incinme korkusunun birlikte görüldüğü ilişkisel bir örüntüdür; tek başına travma veya kişilik bozukluğu tanısı koydurmaz.',
  '/merak/anxious-avoidant-cycle':
    'Kaygılı-kaçıngan döngüde bir kişinin güvence arayışı diğerinin uzaklaşmasını artırabilir. İlişkiyi yalnızca iki etiketle açıklamak doğru değildir; bağlam ve güvenlik de önemlidir.',
  '/merak/hyperfixation':
    'Hiperfiksasyon, bir konuya yoğun biçimde odaklanıp dikkatini değiştirmekte zorlanmayı anlatır. DEHB ve otizmle ilişkilendirilebilir ancak tek başına tanı ölçütü değildir.',
  '/merak/pathological-demand-avoidance':
    'Pathological Demand Avoidance (PDA), talepler karşısında yoğun kaçınmayı anlatan tartışmalı bir profildir; ayrı bir resmî nörogelişimsel tanı ya da kabul edilmiş alt tip değildir.',
  '/merak/highly-sensitive-person':
    'Yüksek duyarlılık (HSP), çevresel ve duygusal uyaranlara belirgin hassasiyeti tanımlayan bir araştırma kavramıdır; başlı başına psikiyatrik hastalık tanısı değildir.',
  '/merak/trypophobia':
    'Tripofobi, küçük delik kümelerine bakınca tiksinti, korku veya bedensel rahatsızlık duyulmasını anlatır; her tepki özgül fobi düzeyinde klinik bozukluk anlamına gelmez.',
  '/merak/orthosomnia':
    'Ortosomni, akıllı saatlerin uyku puanlarına aşırı odaklanmayla gelişebilen kaygı ve mükemmeliyetçiliği anlatan önerilmiş bir terimdir; resmî uyku bozukluğu tanısı değildir.',
  '/merak/revenge-bedtime-procrastination':
    'İntikam amaçlı uyku erteleme, gün içinde kendine vakit ayıramayan kişinin gece yatmayı bilerek geciktirmesidir; yalnızca özdisiplin eksikliğiyle açıklanamaz.',
  '/en/curiosity/revenge-bedtime-procrastination':
    'Revenge bedtime procrastination describes delaying sleep to reclaim personal time after a demanding day. It is a behavioral description, not a DSM diagnosis.',
  '/merak/digital-hoarding':
    'Dijital biriktirme, dosya ve görüntüleri silmekte zorlanmayla ilişkili davranış örüntüsüdür. Çok dosya bulundurmak tek başına bozukluk değildir; sıkıntı ve işlev kaybı önemlidir.',
  '/merak/emotional-permanence':
    'Emotional permanence, uzaktayken birinin sevgisini hissetmekte zorlanmayı anlatan popüler bir ifadedir; psikiyatride doğrulanmış bağımsız bir tanı veya ölçek değildir.',
  '/en/curiosity/emotional-permanence':
    'Emotional permanence is a popular phrase for difficulty feeling another person\'s care while apart. It has no established independent psychiatric diagnostic criteria.',
  // --- Full 990 semantic audit: limited, source-backed repair batch (SEO 7.6) ---
  '/en/everyone/symptoms/mixed-features-mood-episode':
    'DSM-5-TR mixed-features specifiers require defined opposite-pole symptoms during mood episodes. Irritability or nonspecific agitation alone does not establish the specifier.',
  '/bireysel/belirtiler/kardiyak-semptomlari-taklit-eden-panik':
    'Panik atak çarpıntı ve göğüs sıkışmasıyla kalp krizini taklit edebilir. İlk kez gelişen, şiddetli, eforla artan veya yayılan göğüs ağrısında acil tıbbi değerlendirme gerekir.',
  '/en/everyone/symptoms/panic-attack-vs-cardiac-symptoms':
    'Panic attacks may mimic cardiac emergencies through chest pain, tachycardia and dyspnea. New, severe or exertional symptoms require appropriate medical assessment.',
  '/bireysel/belirtiler/kardiyak-kalp-degiskenligi-hrv-stres':
    'Tolerans penceresi, kişinin duygusal uyarılmayı yönetebildiği aralığı tanımlar; aşırı uyarılma panik/öfke, düşük uyarılma ise donma ve kopma belirtileriyle ilişkilendirilebilir.',
  '/en/everyone/symptoms/functional-vs-reflex-hallucination':
    'Functional hallucinations occur in the same sensory modality as an ongoing stimulus; reflex hallucinations arise in a different modality triggered by that stimulus.',
  '/bireysel/belirtiler/eriskin-dehb-degerlendirme-sureci':
    'Erişkin DEHB tanısı tek testle konmaz. Çocukluk başlangıcı, birden fazla ortamda işlev kaybı ve uyku, tiroid, anksiyete veya bipolar bozukluk gibi alternatif nedenler değerlendirilir.',
  '/bireysel/belirtiler/uyku-apnesi-psikiyatrik-maske':
    'Uyku apnesi gece solunum kesintileriyle uykuyu böler; gündüz yorgunluğu, dikkat güçlüğü ve depresif belirtiler nedeniyle DEHB veya duygudurum bozukluğuyla karışabilir.',
  '/bireysel/belirtiler/alkol-yoksunlugu-ve-deliryum-tremens':
    'Yoğun alkol kullanımının aniden bırakılması titreme, terleme ve çarpıntıyla başlayabilir; ağır yoksunluk nöbet, deliryum tremens ve yaşamı tehdit eden otonomik bozukluklara yol açabilir.',
  '/bireysel/belirtiler/benzodiazepin-cekilme-ve-guvenlik':
    'Benzodiazepinlerin düzenli kullanımında fiziksel bağımlılık gelişebilir; ani kesilme yoğun kaygı, uykusuzluk ve nöbet riski taşıyabilir. Azaltma hekim gözetiminde planlanır.',
  '/bireysel/belirtiler/otoimmun-anti-nmdar-ensefalit-detay':
    'Anti-NMDA reseptör ensefaliti hızlı başlayan psikoz, katatoni, nöbet, diskinezi veya otonomik bozuklukla görülebilir; acil nörolojik değerlendirme gereken tıbbi bir durumdur.',
  '/en/everyone/symptoms/antidepressant-discontinuation-brain-zaps':
    'Antidepressant discontinuation may cause dizziness, nausea and brief electric-shock sensations (“brain zaps”), particularly after abrupt stopping of short half-life agents.',
  '/bireysel/belirtiler/lityum-tiroid-bobrek-guvenlik-izlemi':
    'Lityumun terapötik aralığı dardır. Son dozdan yaklaşık 12 saat sonraki serum düzeyi ile böbrek fonksiyonu, TSH, kalsiyum ve ilaç etkileşimleri düzenli izlenmelidir.',
  '/bireysel/belirtiler/prolaktin-yuksekligi-belirtileri':
    'Risperidon, paliperidon ve bazı antipsikotikler prolaktini yükseltebilir; adet düzensizliği, galaktore, jinekomasti, cinsel işlev sorunları ve kemik sağlığı etkileri değerlendirilmelidir.',
  '/bireysel/belirtiler/histamin-ve-oreksin-uyaniklik':
    'Histamin H1 ve oreksin sistemleri uyanıklık düzenlenmesinde önemlidir. H1 antagonizması bazı psikiyatrik ilaçlarda sedasyon ve kilo artışıyla ilişkili olabilir.',
  '/bireysel/belirtiler/hpa-ekseni-ve-kortizol-dinamigi':
    'Hipotalamus-hipofiz-adrenal (HPA) ekseni, CRH-ACTH-kortizol üzerinden stres yanıtını düzenler. Kronik stres, uyku ve metabolik süreçlerle iki yönlü ilişkilidir.',
  '/bireysel/belirtiler/kardiyak-beyin-bariyeri-bbb-ilaclar':
    'Kan-beyin bariyeri, damar endoteli ve taşıyıcı sistemlerle beyin ortamını korur; ilaçların beyne geçişini lipofilisite ve aktif taşıyıcılar etkiler.',
  '/en/everyone/symptoms/autonomic-vagus-nerve-evidence-vs-popular-claims':
    'The vagus nerve supports autonomic regulation of heart rate and digestion. Breathing exercises may help some people, but viral “vagus reset” cures lack reliable clinical validation.',
  '/bireysel/belirtiler/beyin-dalgalari-eeg-arastirma-sinirlari':
    'EEG, epilepsi ve bazı nörolojik durumların değerlendirmesinde yararlıdır. Ancak qEEG “beyin haritası” tek başına depresyon, DEHB veya otizm tanısı ya da kesin ilaç seçimi sağlayamaz.',
  '/en/everyone/symptoms/distress-tolerance-vs-self-compassion':
    'DBT distress-tolerance skills help manage intense crises without harmful impulsive acts; self-compassion targets shame and harsh self-criticism.',
  '/bireysel/belirtiler/kardiyak-surekli-huzursuzluk-ic-sikintisi':
    'Sürekli iç huzursuzluğu anksiyete, tiroid bozukluğu veya ilaç ilişkili akatiziyle karışabilir. Hareket etme zorunluluğu ve ilaç başlangıcı ayırıcı değerlendirmede önemlidir.',
  '/en/everyone/symptoms/social-anxiety-disorder-vs-shyness':
    'Shyness is a common temperament trait. Social anxiety disorder causes persistent fear of negative evaluation, avoidance and meaningful impairment in social, academic or work functioning.',
  '/en/everyone/symptoms/agoraphobia-symptoms-and-panic-link':
    'Agoraphobia involves marked fear or avoidance of multiple situations where escape might be hard or help unavailable, including transport, crowds and being outside home alone.',
  '/en/everyone/symptoms/placebo-and-nocebo-effects-psychiatry':
    'Placebo responses reflect symptom changes influenced by treatment context and expectation; nocebo effects describe genuine adverse experiences associated with negative expectations.',
  '/en/everyone/symptoms/metabolic-monitoring-second-generation-antipsychotics':
    'Second-generation antipsychotics warrant monitoring of weight, blood pressure, glucose/HbA1c and lipids, especially with high metabolic-risk medications.',
  '/bireysel/belirtiler/kardiyak-iklim-ve-eko-anksiyete':
    'Eko-anksiyete iklim değişikliğine yönelik anlaşılır bir kaygı tepkisidir; tek başına psikiyatrik tanı değildir. İşlevselliği bozduğunda destek gerekebilir.',
  '/en/everyone/symptoms/acute-eps-vs-tardive-dyskinesia-treatment':
    'Acute dystonia and drug-induced parkinsonism differ from tardive dyskinesia in timing and treatment. Anticholinergics may worsen tardive symptoms; assess VMAT2 options when indicated.',
  '/en/everyone/symptoms/nms-vs-serotonin-syndrome-differential':
    'Serotonin syndrome often shows rapid onset with clonus and hyperreflexia; neuroleptic malignant syndrome usually evolves more slowly with marked rigidity. Both require urgent medical care.',
  '/bireysel/belirtiler/kardiyak-uyarici-yoksunlugu-cokusu':
    'DEHB uyarıcılarının etkisi azalırken kısa süreli yorgunluk veya irritabilite görülebilir. Ağır uyarıcı madde kullanımının kesilmesi ise günler süren çökkünlük ve aşermeyle seyredebilir.',
  '/en/everyone/symptoms/stimulant-crash-and-withdrawal':
    'Brief end-of-dose ADHD stimulant rebound differs from withdrawal after heavy cocaine or amphetamine use, which may cause prolonged dysphoria, hypersomnia, appetite change and craving.',
  '/en/everyone/symptoms/opioid-withdrawal-and-precipitated-withdrawal':
    'Opioid withdrawal can cause yawning, rhinorrhea, cramps and diarrhea. Dehydration and loss of tolerance increase harm; evidence-based opioid use disorder treatment reduces relapse risk.',
  '/bireysel/belirtiler/kardiyak-tedaviye-direncli-depresyon-trd':
    'Tedaviye dirençli depresyon, çoğunlukla yeterli doz ve sürede en az iki antidepresan denemesine yetersiz yanıtla tanımlanır; önce uyum, bipolarite ve tıbbi taklitçiler kontrol edilir.',
  '/en/everyone/symptoms/treatment-resistant-schizophrenia-trs':
    'Treatment-resistant schizophrenia is generally considered after two adequate antipsychotic trials with adherence verified; clozapine is the evidence-based next option when indicated.',
  '/en/everyone/symptoms/delusional-misidentification-syndromes-dms':
    'Delusional misidentification includes Capgras, Fregoli and related syndromes in which identity or familiarity is falsely interpreted. Evaluate neurologic and psychiatric causes.',
  '/bireysel/belirtiler/kardiyak-icgoru-ve-yargilama-farki':
    'İçgörü, kişinin belirtilerini ve yardım gereksinimini değerlendirmesidir; yargılama ise seçenekleri tartıp güvenli karar verebilme kapasitesidir. Klinik görüşmede ayrı ayrı incelenir.',
  '/en/everyone/symptoms/suicide-risk-and-protective-factors-framework':
    'Suicide risk assessment requires holistic clinical formulation, not a score alone. Explore changing stressors, access to lethal means, protective factors and a collaborative safety plan.',
  '/en/everyone/symptoms/personal-recovery-vs-clinical-recovery-chime':
    'Clinical recovery emphasizes symptom remission; personal recovery emphasizes meaning, autonomy and connectedness even when some symptoms remain (CHIME framework).',
  '/bireysel/belirtiler/kardiyak-damgalama-self-stigma':
    'Psikiyatrik damgalama yardım aramayı geciktirebilir. İçselleştirilmiş damgalama, toplumdaki olumsuz yargıların kişinin kendilik algısına dönüşmesidir.',
  '/bireysel/belirtiler/kardiyak-alkol-depresyon-iliskisi':
    'Alkol ilk saatlerde uyku veriyor gibi görünse de uykuyu parçalayabilir, kaygıyı ve depresif belirtileri kötüleştirebilir. Düzenli yoğun kullanımda yoksunluk riski ayrıca değerlendirilir.',
  '/en/everyone/symptoms/perinatal-psychotropic-risk-benefit-balance':
    'Perinatal psychiatric prescribing balances medication exposure against risks of untreated illness. Valproate has major reproductive safety restrictions and warrants specialist review.',
  '/bireysel/belirtiler/antidepresan-cinsel-yan-etki-yonetimi':
    'SSRI/SNRI tedavisinde cinsel istekte azalma, uyarılma veya orgazm güçlüğü görülebilir. İlaç kesmeden önce hekimle doz, alternatif tedavi ve eşlik eden nedenler değerlendirilmelidir.',
  '/en/everyone/symptoms/therapeutic-alliance-in-psychiatry':
    'Therapeutic alliance involves shared goals, agreed tasks and clinician–patient bond. It is associated with engagement and outcomes across several psychotherapy approaches.',
  '/bireysel/belirtiler/kronik-yorgunluk-me-cfs-ve-depresyon-ayrimi':
    'ME/CFS, depresyondan farklı multisistemik bir hastalıktır; ayırt edici özelliği fiziksel veya zihinsel efor sonrasında gecikmiş belirti kötüleşmesidir (PEM).',
  '/en/everyone/symptoms/anticipatory-vs-consummatory-anhedonia':
    'Anticipatory anhedonia concerns reduced motivation or expected reward (“wanting”), whereas consummatory anhedonia concerns enjoyment during rewarding activity (“liking”).',
  '/bireysel/belirtiler/paramnezi-bellek-yanilsamasi':
    'Paramnezi, anıların niceliksel kaybından farklı olarak bellek içeriğinin niteliksel çarpıtılmasıdır; konfabülasyon, déjà vu ve jamais vu gibi fenomenlerle ilişkilidir.',
  '/en/clinical/disorders/schizophrenia':
    'Schizophrenia involves persistent psychotic symptoms, negative symptoms and cognitive changes. Diagnosis requires longitudinal assessment, medical exclusions and functional evaluation.',
  '/en/clinical/disorders/gad':
    'Generalized anxiety disorder involves excessive, difficult-to-control worry across life domains with tension, fatigue or sleep disruption. Assess duration, impairment and medical mimics.',
  '/en/clinical/disorders/pdd':
    'Persistent depressive disorder features a chronic depressed mood with associated symptoms and impairment. Review episode course, bipolar history and medical or medication causes.',
  '/en/clinical/disorders/alcohol_use':
    'Alcohol use disorder involves impaired control, continued drinking despite harm and possible withdrawal. Assess severity, withdrawal risk, medical complications and treatment options.',
  '/en/clinical/disorders/brief_psychotic':
    'Brief psychotic disorder features acute psychotic symptoms with short duration and return to prior function. Exclude delirium, substances, mood disorders and neurological disease.',
  '/en/clinical/disorders/schizophreniform':
    'Schizophreniform disorder resembles schizophrenia but has a shorter episode duration. Diagnostic follow-up is needed to clarify longitudinal course and alternative causes.',
  '/en/clinical/disorders/schizoid_pd':
    'Schizoid personality disorder involves persistent social detachment and restricted emotional expression. Differentiate autism, depression, psychotic-spectrum conditions and preferences.',
  '/en/clinical/disorders/avoidant_pd':
    'Avoidant personality disorder involves social inhibition, feelings of inadequacy and hypersensitivity to criticism. Differentiate social anxiety disorder and developmental factors.',
  '/en/clinical/disorders/illness_anxiety':
    'Illness anxiety disorder involves persistent preoccupation with having serious illness despite absent or mild somatic symptoms. Differentiate somatic symptom disorder and medical disease.',
  '/en/clinical/disorders/opioid_use':
    'Opioid use disorder involves problematic opioid use with craving, impaired control and harm. Assess overdose risk, withdrawal, naloxone access and evidence-based medication treatment.',
  '/en/clinical/disorders/cannabis_use':
    'Cannabis use disorder involves impaired control and continued cannabis use despite harm. Assess cognition, anxiety, psychotic symptoms, withdrawal and functional consequences.',
  '/en/clinical/disorders/parasomnias':
    'Parasomnias include NREM arousal disorders and REM sleep behavior disorder. Dream enactment with injury risk merits sleep and neurological evaluation.',
  '/en/clinical/disorders/postpartum_psychosis':
    'Postpartum psychosis is a psychiatric emergency with abrupt psychosis, mania or severe confusion after childbirth. Urgent specialist assessment and safety planning are essential.',
  '/en/clinical/disorders/anti_nmdar_encephalitis':
    'Anti-NMDA receptor encephalitis may present with new-onset psychosis, seizures, dyskinesias, autonomic changes or altered consciousness; urgent neurological workup is essential.',
  '/en/clinical/disorders/pans_pandas_note':
    'PANS/PANDAS describes proposed acute-onset pediatric neuropsychiatric syndromes. Diagnostic boundaries and treatment evidence remain debated; evaluate other causes.',
  '/en/clinical/disorders/paraphilic_disorders_overview':
    'Paraphilic disorder diagnosis requires clinically significant distress/impairment or harm/nonconsent criteria where applicable; atypical interests alone are not psychiatric illness.',
  '/klinik/tedaviler/sertraline':
    'Sertralin: SSRI; yaklaşık 26 saat yarı ömür, N-desmetilsertralin metaboliti daha uzun sürer. CYP2C19/2B6/2D6 etkileşimleri ve kesilme belirtileri izlenmelidir.',
  '/klinik/tedaviler/venlafaxine':
    'Venlafaksin: SNRI; ana ilacın yarı ömrü yaklaşık 5 saat, aktif O-desmetilvenlafaksinin 11 saattir. CYP2D6 etkileşimi, kan basıncı ve kesilme belirtileri izlenmelidir.',
  '/en/clinical/medications/venlafaxine':
    'Venlafaxine SNRI: parent half-life ~5h, active O-desmethylvenlafaxine ~11h. Consider CYP2D6 interactions, blood pressure and discontinuation symptoms.',
  '/klinik/tedaviler/bupropion':
    'Bupropion: CYP2B6 üzerinden aktif hidroksibupropion metabolitine dönüşür; ana ilaç ~21, metabolitleri daha uzun yarı ömürlüdür. CYP2D6 inhibisyonu ve nöbet riski önemlidir.',
  '/klinik/tedaviler/quetiapine':
    'Ketiapin: CYP3A4 ile metabolize olur; ana ilaç ~6–7, aktif norketiapin ~12 saat yarı ömürlüdür. Sedasyon, ortostatik hipotansiyon ve metabolik risk izlenir.',
  '/en/clinical/medications/quetiapine':
    'Quetiapine undergoes CYP3A4 metabolism; parent half-life ~6–7h and norquetiapine ~12h. Monitor sedation, orthostasis and metabolic adverse effects.',
  '/klinik/tedaviler/risperidone':
    'Risperidon: CYP2D6 ile aktif paliperidona dönüşür; ana ilaç hızlı metabolize edicilerde ~3, aktif metabolit ~21–24 saat yarı ömürlüdür. Prolaktin/EPS izlemi önemlidir.',
  '/en/clinical/medications/risperidone':
    'Risperidone is converted by CYP2D6 to active paliperidone: parent ~3h in extensive metabolizers, metabolite ~21–24h. Monitor prolactin and extrapyramidal effects.',
  '/klinik/tedaviler/aripiprazole':
    'Aripiprazol: CYP2D6/3A4 ile metabolize olur; ana ilaç ~75 saat, aktif dehidroaripiprazol ~94 saat yarı ömürlüdür. Uzun eliminasyon ve akatizi izlemi önemlidir.',
  '/en/clinical/medications/aripiprazole':
    'Aripiprazole has CYP2D6/3A4 metabolism and long elimination: parent ~75h, active dehydroaripiprazole ~94h. Review interactions and akathisia risk.',
  '/klinik/tedaviler/diazepam':
    'Diazepam: CYP2C19/3A4 metabolizması; ana ilaç 20–50 saat, aktif nordazepam 36–200 saat yarı ömürlü olabilir. Yaşlılarda birikim, sedasyon ve yoksunluk riski izlenir.',
  '/en/clinical/medications/diazepam':
    'Diazepam undergoes CYP2C19/3A4 metabolism; parent half-life 20–50h and active nordazepam may persist 36–200h. Monitor accumulation, sedation and withdrawal.',
  '/klinik/tedaviler/amitriptyline':
    'Amitriptilin: CYP2C19/2D6 ile aktif nortriptiline metabolize olur; ana ilaç 10–28, metabolit yaklaşık 18–44 saat yarı ömürlüdür. Antikolinerjik ve kardiyak risk izlenir.',
  '/en/clinical/medications/amitriptyline':
    'Amitriptyline is metabolized to active nortriptyline; parent half-life ~10–28h, metabolite ~18–44h. Consider CYP2C19/2D6, anticholinergic and cardiac risks.',
  '/klinik/tedaviler/clomipramine':
    'Klomipramin: trisiklik antidepresan; ana ilaç ~20–32 saat, aktif desmetilklomipramin ~69 saat yarı ömürlüdür. CYP etkileşimi, QTc ve serotonerjik toksisite izlenir.',
  '/en/clinical/medications/clomipramine':
    'Clomipramine has an active desmethyl metabolite: parent half-life ~20–32h, metabolite ~69h. Review CYP interactions, QTc and serotonergic toxicity.',
  '/klinik/tedaviler/imipramine':
    'İmipramin: CYP2C19/2D6 metabolizması; ana ilaç ~8–20 saat, aktif desipramin ~12–30 saat yarı ömürlüdür. Antikolinerjik etki, QTc ve doz aşımı riski izlenir.',
  '/en/clinical/medications/imipramine':
    'Imipramine forms active desipramine; parent half-life ~8–20h, metabolite ~12–30h. Consider CYP interactions, anticholinergic effects and cardiac risk.',
  '/klinik/tedaviler/cariprazine':
    'Kariprazin: CYP3A4 başta olmak üzere metabolize olur; ana ilaç ~2–4 gün, aktif didesmetilkariprazin haftalarca sürebilir. Doz değişikliğinin etkisi gecikebilir.',
  '/en/clinical/medications/cariprazine':
    'Cariprazine has long-lived active metabolites including didesmethylcariprazine (weeks); clinical effects of dose changes may be delayed. Check CYP3A4 interactions.',
  '/klinik/tedaviler/doxepin':
    'Doksepin: düşük doz insomni ve antidepresan dozları farklıdır; ana ilaç ~15, aktif desmetildoksepin ~31 saat yarı ömürlüdür. CYP2C19/2D6 ve sedasyon izlenir.',
  '/en/clinical/medications/doxepin':
    'Doxepin is used at different doses for insomnia and depression; parent half-life ~15h, active desmethyldoxepin ~31h. Review CYP2C19/2D6 and sedation risk.',
  '/klinik/tedaviler/pimavanserin':
    'Pimavanserin: CYP3A4/3A5 ile metabolize olur; ana ilaç ~57 saat, aktif AC-279 metaboliti daha uzun sürebilir. QTc ve düzenleyici ülke endikasyonları doğrulanmalıdır.',
  '/en/clinical/medications/pimavanserin':
    'Pimavanserin has CYP3A4/3A5 metabolism with parent half-life ~57h and a longer-lived active metabolite. Review QT prolongation and country-specific approvals.',
  // SEO 8.1: independently source-checked medication pharmacokinetic metadata.
  "/en/clinical/medications/sertraline": "Sertraline: SSRI with a parent half-life of ~26 hours and a substantially less active desmethylsertraline metabolite (~62–104 hours). Monitor interactions, tolerability and discontinuation symptoms.",
  "/en/clinical/medications/tianeptine": "Tianeptine has a parent half-life of about 2.5–3 hours and is metabolized by pathways including beta-oxidation; monitor misuse risk and confirm country-specific authorization.",
  "/klinik/tedaviler/ramelteon": "Ramelteon MT1/MT2 agonistidir; ana ilacın yarı ömrü yaklaşık 1–2,6 saat, M-II metabolitinin 2–5 saattir. CYP1A2 etkileşimleri ve yerel ruhsat durumu değerlendirilmelidir.",

};
