import type { NeuropsychTopic } from './types';

export const NEUROPSYCH_TOPICS_G_TO_H: NeuropsychTopic[] = [
  // =========================================================================
  // CATEGORY G — Functional Neurological Disorder & Brain-Body Interface (8 topics)
  // =========================================================================
  {
    id: 'np-g1',
    categoryId: 'G',
    code: 'G.01',
    trSlug: 'fonksiyonel-motor-gucsuzluk-ve-hoover-bulgusu',
    enSlug: 'functional-motor-weakness-and-positive-signs',
    titleTr: 'Fonksiyonel Motor Güçsüzlük ve Pozitif Yatakbaşı Bulgular (Hoover İşareti)',
    titleEn: 'Functional Motor Weakness & Positive Bedside Signs (Hoover Sign)',
    subtitleTr: 'Dışlama tanısı değil kural-içi (rule-in) tanı, internal tutarsızlık ve yapıcı tanı iletişimi',
    subtitleEn: 'Rule-in diagnosis via Hoover/abductor signs, internal inconsistency, and clear validation',
    summaryTr:
      'Fonksiyonel nörolojik bozuklukta (FND / motor güçsüzlük), tanı artık "tüm MR’lar normal" şeklindeki dışlama yöntemiyle değil, istemli efor ile otomatik motor programlar arasındaki içsel tutarsızlığı gösteren pozitif muayene bulgularıyla (Hoover işareti, kalça abduktör işareti, Give-way / çökmeli güçsüzlük) konulur. Klinik yaklaşım, hastanın semptomlarının gerçek ve istemsiz olduğunu vurgulayarak başlar.',
    summaryEn:
      'In functional motor weakness (FND), modern neurology and psychiatry establish a rule-in diagnosis using positive bedside signs demonstrating internal inconsistency between voluntary effort and automatic motor activation (e.g., Hoover sign, hip abductor sign) rather than relying solely on normal imaging.',
    neurobiologyTr:
      'Kortikospinal motor yolaklar anatomik olarak sağlamdır; ancak tamamlayıcı motor alan, insula ve prefrontal dikkat-öngörü devrelerindeki fonksiyonel baskılanma nedeniyle istemli harekete geçişte ağ düzeyinde blokaj gelişir.',
    neurobiologyEn:
      'Primary corticospinal tracts are structurally intact, while aberrant top-down predictive attention and prefrontal-limbic-motor coupling impair voluntary motor initiation and sense of agency.',
    clinicalFeaturesTr: [
      'Hoover işareti: Supin pozisyonda etkilenen bacak istemli ekstansiyonda güçsüzken, sağlam bacağın dirence karşı fleksiyonu sırasında etkilenen bacakta güçlü istemsiz kalça ekstansiyonu (sinergistik güç) saptanır.',
      'Kalça abduktör işareti ve "give-way" (ani boşalan) güçsüzlük; derin tendon refleksleri ve plantar yanıt (Babinski negatif) korunmuştur.',
      'Başlangıç sıklıkla akut bir yaralanma, ağrı, panik atak, cerrahi/anestezi veya migren sonrası olur.'
    ],
    clinicalFeaturesEn: [
      'Positive Hoover sign: weak voluntary hip extension of the paretic leg normalizes involuntarily during contralateral hip flexion against resistance.',
      'Positive hip abductor sign and collapsing ("give-way") weakness with preserved reflexes and flexor plantar responses.',
      'Frequently precipitated by physical injury, panic, medical illness, or migraine aura rather than an explicit psychological stressor alone.'
    ],
    differentialDiagnosisTr: [
      'Miyastenia gravis veya periyodik paralizi (dalgalanan yorulma — mutlaka ayrıştırılmalıdır)',
      'Akut/subakut omurilik basısı veya inme (özellikle erken ağrısız kortikal monopleji)',
      'Eşzamanlı organik nörolojik hastalık üzerine binmiş fonksiyonel güçsüzlük ("functional overlay")'
    ],
    differentialDiagnosisEn: [
      'Myasthenia gravis or Guillain-Barre syndrome (fluctuating fatigue or ascending weakness)',
      'Acute spinal cord compression or parasagittal/cortical stroke',
      'Functional overlay coexisting with MS, stroke, or peripheral neuropathy'
    ],
    workupAndBiomarkersTr: [
      'Yapılandırılmış pozitif nörolojik muayenenin kaydedilmesi ve normal DTR/duyusal harita uyumu',
      'Klinik şüphe varsa beyin/spinal MRI veya EMG (gereksiz tekrarlayan ileri tetkikler hastalık kaygısını pekiştirebilir)'
    ],
    workupAndBiomarkersEn: [
      'Document reproducible positive bedside signs and intact objective reflexes/tone.',
      'Targeted MRI/EMG when atypical red flags exist, avoiding endless repetitive testing once diagnostic certainty is achieved.'
    ],
    redFlagsTr: [
      'Sfinkter kaybı, belirgin hiperrefleksi/klonus, Babinski pozitifliği, asimetrik kas atrofisi veya fasikülasyonlar organik üst/alt motor nöron lezyonunu gösterir.',
      'Hastaya muayene bulgusuyla "numara yapıyorsun" iması kurmak kalıcı bakım kopuşuna ve kronikleşmeye yol açar.'
    ],
    redFlagsEn: [
      'True hyperreflexia, Babinski sign, clonus, focal muscle wasting, or sphincter loss indicate structural pathology.',
      'Dismissive language ("all in your head") erodes therapeutic alliance and worsens chronic disability.'
    ],
    managementHierarchyTr: [
      '1. Şeffaf tanı paylaşımı: "Donanım (sinir kabloları) sağlam; yazılım sinyali kilitlenmiş ve Hoover işaretinde gördüğünüz gibi otomatik yolaklar hâlâ çalışıyor."',
      '2. Özelleşmiş FND fizyoterapisi (izole kas güçlendirme yerine otomatik, görev odaklı, dikkat dağıtmalı hareket yeniden eğitimi).',
      '3. Psikoterapi (BDT) ve varsa eşlik eden depresyon, anksiyete, ağrı veya uyku bozukluğu tedavisi.'
    ],
    managementHierarchyEn: [
      '1. Collaborative diagnostic explanation: show the patient how automatic reflexes remain intact ("software network glitch, intact hardware").',
      '2. FND-specialized physiotherapy emphasizing automatic, externally focused movement retraining rather than isolated effortful strengthening.',
      '3. Adapted CBT and treatment of comorbid pain, sleep, panic, or depression.'
    ],
    clinicalPearlsTr: [
      'DSM-5-TR artık FND tanısı koymak için açık bir "psikolojik travma/stresör" bulunmasını ZORUNLU tutmaz — fiziksel travma, ağrı veya enfeksiyonlar da tetikleyici olabilir.',
      'Hoover işaretini hastaya nazikçe gösterip "bakın sinir bağlantınız sağlam, bu iyi haber" demek tedavinin yarısıdır.'
    ],
    clinicalPearlsEn: [
      'DSM-5-TR removed the requirement for an identifiable psychological stressor and removed the mandate to prove non-feigning.',
      'Sharing positive signs neutrally with the patient reframes recovery as physiologically possible.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Fonksiyonel Nörolojik Semptom Bozukluğu (Güçsüzlük/Paralizi ile) · ICD-11: 6B60.0',
    icdDsmFramingEn: 'DSM-5-TR: Functional Neurological Symptom Disorder with Weakness/Paralysis · ICD-11: 6B60.0',
    references: [
      'Stone J et al. — Functional neurological disorder: a practical clinical approach (BMJ / Lancet Neurology)',
      'Espay AJ et al. — Current concepts in diagnosis and treatment of functional neurological disorders (JAMA Neurology)'
    ],
    crossLinks: [
      { labelTr: 'Fonksiyonel Tremor & Yürüyüş', labelEn: 'Functional Tremor & Gait', portal: 'neuropsychiatry', targetId: 'np-g2' },
      { labelTr: 'FND Rehabilitasyonu', labelEn: 'FND Multidisciplinary Rehab', portal: 'neuropsychiatry', targetId: 'np-g6' }
    ]
  },
  {
    id: 'np-g2',
    categoryId: 'G',
    code: 'G.02',
    trSlug: 'fonksiyonel-tremor-yuruyus-ve-duyu-bozukluklari',
    enSlug: 'functional-tremor-gait-and-sensory-disorders',
    titleTr: 'Fonksiyonel Tremor, Yürüyüş ve Duyu Bozuklukları',
    titleEn: 'Functional Tremor, Gait & Sensory Disorders',
    subtitleTr: 'Değişken frekans, hocking/diz çökme yürüyüşü, orta hat bölünmesi ve dikkat yönlendirme',
    subtitleEn: 'Variable frequency tremor, buckling gait, midline sensory splitting, and attentional modulation',
    summaryTr:
      'Fonksiyonel tremor, yürüyüş bozukluğu ve duyusal kayıplar FND’nin en sık motor/duyusal alt tipleridir. Karakteristik olarak belirtiler dikkat odaklandığında artar, ikincil bilişsel/motor görevle dikkati başka yöne çekildiğinde azalır veya patern değiştirir.',
    summaryEn:
      'Functional tremor, gait disorders, and sensory loss represent prevalent FND phenotypes. Hallmark features include exacerbation under direct visual/attentional scrutiny and rapid normalization or modulation when attention is redirected via secondary rhythmic or ballistic tasks.',
    neurobiologyTr:
      'Öngörücü işleme ağlarında (anterior insula, SMA, paryetal asosiyasyon alanları) anormal derecede güçlü duyusal/motor ön beklentilerin (priors) duyusal geri bildirimi bastırması.',
    neurobiologyEn:
      'Overweighted top-down sensory-motor predictions suppressing bottom-up proprioceptive feedback within salience and supplementary motor networks.',
    clinicalFeaturesTr: [
      'Fonksiyonel tremor: Başlangıç ani, frekans ve eksen değişken; karşı el ritmik vurma (entrainment) ile eşzamanlanır ya da durur.',
      'Fonksiyonel yürüyüş: "Buzda yürüme" temkinli yürüyüşü, düşmeden aşırı diz bükülmesi ("hocking/buckling") veya tek ayak sürükleme (kalça dış rotasyonuyla).',
      'Duyusal belirtiler: Anatomik dermatomlara uymayan tam orta hat bölünmesi veya vibrasyonun aynı kemikte (sternum/alın) yarılanması (uyarı: talamik lezyonlarda da nadir orta hat duyu sınırı görülebilir — tek bulguya güvenilmez!).'
    ],
    clinicalFeaturesEn: [
      'Functional tremor: variable frequency/axis, entrainment with contralateral tapping, and transient pause on ballistic tasks.',
      'Functional gait: cautious "walking-on-ice" posture, knee buckling without injury, or monoplegic leg dragging with external/internal rotation.',
      'Sensory loss: sharp anatomical-incompatible boundaries or midline splitting (caveat: deep thalamic strokes can occasionally mimic midline loss—interpret within the full exam).'
    ],
    differentialDiagnosisTr: [
      'Esansiyel tremor, Parkinson tremoru veya ortostatik tremor',
      'NPH, serebellar ataksi veya miyelopati',
      'Polinöropati, radikülopati veya talamik duyu inmesi'
    ],
    differentialDiagnosisEn: [
      'Essential tremor, parkinsonian rest tremor, or orthostatic tremor',
      'Normal pressure hydrocephalus, cerebellar ataxia, or myelopathy',
      'Thalamic stroke or peripheral neuropathy'
    ],
    workupAndBiomarkersTr: [
      'Yürüyüş videosu/gözlemi (geri geri yürüme veya koşma/dans ritminde beklenmedik akıcılık pozitif işarettir)',
      'Gerektiğinde elektrofizyolojik tremor analizi ve yapısal görüntüleme'
    ],
    workupAndBiomarkersEn: [
      'Structured gait observation (paradoxical improvement walking backward or with rhythmic cueing)',
      'Surface EMG tremor study or structural MRI when organic overlap must be excluded'
    ],
    redFlagsTr: [
      'Gövde ataksisi, nistagmus, gerçek Romberg düşüşü veya yürüme başlangıcında donma organik serebellar/ekstrapiramidal patolojiyi düşündürür.',
      'İyatrojenik tekerlekli sandalye/koltuk değneği kullanımının gereksiz erken sabitlenmesi motor iyileşmeyi geciktirebilir.'
    ],
    redFlagsEn: [
      'True nystagmus, dysmetria, wide-based truncal ataxia, or freezing of gait indicate structural cerebellar/extrapyramidal pathology.',
      'Early premature reliance on wheelchairs without active rehab can entrench deconditioning.'
    ],
    managementHierarchyTr: [
      'Tanıyı pozitif bulgularla açıklamak ve gereksiz yardımcı cihazları kademeli azaltmak.',
      'Fizyoterapi: Ritim, yürüyüş temposu değiştirme, geri/yan yürüme ve görsel geri bildirim teknikleriyle normal otomatik yürüyüşü yeniden devreye sokmak.',
      'Psikiyatrik eşlikçilerin (panik, agorafobi, depresyon, somatik uyanıklık) tedavisi.'
    ],
    managementHierarchyEn: [
      'Deliver clear positive-sign explanation and collaboratively reduce unnecessary mobility aids.',
      'FND physiotherapy: external-focus training, rhythmic auditory cueing, and backward/side-step retraining.',
      'Treat comorbid panic, agoraphobia, insomnia, or depressive amplification.'
    ],
    clinicalPearlsTr: [
      'Birçok fonksiyonel yürüyüş hastasında geri geri yürüme ileri yürümeye göre çarpıcı biçimde daha akıcıdır — çünkü farklı bir motor program kullanır.',
      'Midline splitting (alında tam orta hatta kesilen diyapazon titreşimi) dikkatli değerlendirilmelidir; tek başına tanısal değildir, diğer pozitif bulgularla anlam kazanır.'
    ],
    clinicalPearlsEn: [
      'Walking backward or stepping to music often bypasses the overlearned conscious motor block in functional gait.',
      'Always corroborate midline sensory signs with motor/reflex consistency rather than relying on a single sensory finding.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Fonksiyonel Nörolojik Semptom Bozukluğu (Hareket/Duyu) · ICD-11: 6B60.4 / 6B60.1',
    icdDsmFramingEn: 'DSM-5-TR: Functional Neurological Symptom Disorder (Abnormal Movement / Sensory) · ICD-11: 6B60.4 / 6B60.1',
    references: [
      'Nonnekes J et al. — Neurological disorders of gait, balance and posture: functional gait disorders (Lancet Neurology)',
      'Nielsen G et al. — Physiotherapy for functional motor disorders (JNNP)'
    ],
    crossLinks: [
      { labelTr: 'Fonksiyonel vs Organik Hareket', labelEn: 'Functional vs Organic Movements', portal: 'neuropsychiatry', targetId: 'np-c8' },
      { labelTr: 'FND Motor Güçsüzlük', labelEn: 'FND Weakness & Hoover', portal: 'neuropsychiatry', targetId: 'np-g1' }
    ]
  },
  {
    id: 'np-g3',
    categoryId: 'G',
    code: 'G.03',
    trSlug: 'fonksiyonel-nobetler-tani-iletisimi-ve-psikoterapi',
    enSlug: 'functional-seizures-diagnostic-communication-psychotherapy',
    titleTr: 'Fonksiyonel Nöbetlerde Tanı İletişimi ve Psikoterapi İlkeleri',
    titleEn: 'Functional Seizures: Diagnostic Communication & Psychotherapy',
    subtitleTr: 'Video-EEG sonrası görüşme protokolü, epilepsi ilaçlarını kesme ve CODES BDT yaklaşımı',
    subtitleEn: 'Post-video-EEG delivery protocol, ASM deprescribing, and trauma-informed CBT',
    summaryTr:
      'Fonksiyonel/disosiyatif nöbetlerde (PNES) tedavinin başarısı, tanının nöroloji ve psikiyatri arasında tutarlı, damgalamadan arınmış bir dille paylaşılmasına bağlıdır. İyi yapılandırılmış bir tanı iletişimi dahi acil servis başvurularını anlamlı azaltır; ardından travma-duyarlı BDT ile tetikleyici kontrolü sağlanır.',
    summaryEn:
      'Successful care in functional/dissociative seizures hinges on consistent, non-stigmatizing diagnostic delivery between neurology and psychiatry. Clear diagnostic framing alone measurably lowers emergency visits, forming the bridge to FND-specific CBT focused on arousal regulation and avoidance reversal.',
    neurobiologyTr:
      'Yüksek otonomik uyarılma veya duygusal aşırı yüklenme eşiğinde gelişen disosiyatif kapanma refleksinin koşullu öğrenme ve kaçınmayla pekişmesi.',
    neurobiologyEn:
      'Conditioned dissociative shutdown responses triggered by unrecognized autonomic spikes, maintained by interoceptive threat conditioning and avoidance.',
    clinicalFeaturesTr: [
      'Nöbet öncesi sık görülen ancak fark edilmeyen otonomik prodrom (çarpıntı, sıcak basması, derealizasyon, nefes darlığı).',
      'Sıklıkla geçmiş tıbbi travma, bağlanma güvensizliği veya kronik stres yükü (ancak her hastada bulunmak zorunda değildir).',
      'İyatrojenik kısır döngü: Tanı netleştirilmeden eklenen her ASM yeni yan etkiler ve hastalık kimliği pekiştirmesi yaratır.'
    ],
    clinicalFeaturesEn: [
      'Unrecognized pre-ictal autonomic warning signs (palpitations, derealization, thoracic tightness, sensory overload).',
      'High rates of prior trauma, chronic invalidation, or panic—though psychological trauma is absent in a significant subset.',
      'Iatrogenic polypharmacy when multiple ASMs accumulate without video-EEG confirmation.'
    ],
    differentialDiagnosisTr: [
      'Eşzamanlı epilepsi + fonksiyonel nöbetler (~%10–20 ikili tanı!)',
      'Senkop veya kardiyak aritmiler',
      'İktal korkulu temporal/frontal epilepsi'
    ],
    differentialDiagnosisEn: [
      'Dual diagnosis of coexisting epilepsy and functional seizures (~10–20%)',
      'Cardiogenic/vasovagal syncope',
      'Frontal or temporal focal seizures'
    ],
    workupAndBiomarkersTr: [
      'Nörolog ve psikiyatristin aynı tanı formülasyonunu paylaşması (çelişkili mesajlar hastayı koparır)',
      'Video-EEG raporunun hastayla birlikte anlaşılır dille gözden geçirilmesi ve olası ikili epilepsi açısından ASM planı'
    ],
    workupAndBiomarkersEn: [
      'Unified neurology-psychiatry formulation before patient discharge.',
      'Review video-EEG clarity explicitly and verify whether comorbid epilepsy warrants continuing any ASM.'
    ],
    redFlagsTr: [
      'Acil servis veya aileye "yalancı nöbet" ifadesini kullanmak öfke, reddetme ve başka acillere tekrar başvuru doğurur.',
      'Hızlı ASM kesilmesinden önce hastada gerçekten ikili epilepsi olmadığından emin olunmalıdır.'
    ],
    redFlagsEn: [
      'Labels such as "pseudoseizures" or "fake seizures" provoke distress and doctor-shopping.',
      'Never discontinue ASMs abruptly without first confirming absence of comorbid epilepsy.'
    ],
    managementHierarchyTr: [
      '1. Yapılandırılmış tanı görüşmesi (Shen/Stone iletişim çerçevesi): Gerçek belirtiler olduğunu onayla, elektriksel epilepsi olmadığını göster, iyileşme yolunu çiz.',
      '2. İzole fonksiyonel nöbetse gereksiz ASM’lerin kademeli azaltılması.',
      '3. BDT (duyusal topraklama, erken otonomik uyarıları yakalama, kaçınmayı azaltma ve komorbid TSSB/depresyon tedavisi).'
    ],
    managementHierarchyEn: [
      '1. Structured diagnostic consultation validating genuine distress while explaining non-epileptic mechanism and safety.',
      '2. Gradual supervised deprescribing of unindicated ASMs when comorbid epilepsy is excluded.',
      '3. Specialized CBT targeting pre-event interoceptive cues, grounding skills, graded exposure, and comorbid mood/trauma therapy.'
    ],
    clinicalPearlsTr: [
      'Hastaya acil durum için sade bir "Acil Müdahale Kartı" vermek ("bu ataklar yaşamı tehdit eden epileptik status değildir, güvenli zeminde sakin nefes/alan sağlanır, IV benzodiazepin gerekmez") tekrarlayan entübasyonları önler.',
      'CODES çalışması, standart nöroloji bakımına eklenen FND-spesifik BDT’nin yaşam kalitesi ve işlevselliği anlamlı iyileştirdiğini göstermiştir.'
    ],
    clinicalPearlsEn: [
      'Providing a written "Acute Seizure Action Plan" for paramedics/ED helps prevent unnecessary intubation and IV benzodiazepine escalation.',
      'Teach patients to spot subtle autonomic warning signs seconds before a functional seizure to interrupt escalation via sensory grounding.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Fonksiyonel Nörolojik Semptom Bozukluğu (Nöbetlerle) · ICD-11: 6B60.4',
    icdDsmFramingEn: 'DSM-5-TR: Functional Neurological Symptom Disorder with Attacks or Seizures · ICD-11: 6B60.4',
    references: [
      'Goldstein LH et al. — Cognitive behavioural therapy for adults with dissociative seizures (CODES Trial, Lancet Psychiatry)',
      'LaFrance WC Jr & Reuber M — Functional/dissociative seizures communication protocols'
    ],
    crossLinks: [
      { labelTr: 'PNES Video-EEG & Ayrım', labelEn: 'PNES Semiology & Video-EEG', portal: 'neuropsychiatry', targetId: 'np-d6' },
      { labelTr: 'Öngörücü İşleme Modeli', labelEn: 'Predictive Processing in FND', portal: 'neuropsychiatry', targetId: 'np-g7' }
    ]
  },
  {
    id: 'np-g4',
    categoryId: 'G',
    code: 'G.04',
    trSlug: 'persistan-postural-algisal-bas-donmesi-pppd',
    enSlug: 'persistent-postural-perceptual-dizziness-pppd',
    titleTr: 'Persistan Postüral-Algısal Baş Dönmesi (PPPD)',
    titleEn: 'Persistent Postural-Perceptual Dizziness (PPPD)',
    subtitleTr: 'Akut vestibüler olay sonrası görsel-postüral aşırı duyarlılık, süpermarket sendromu ve vestibüler BDT',
    subtitleEn: 'Visual-motion hypersensitivity, supermarket syndrome, and SSRI + vestibular habituation',
    summaryTr:
      'PPPD (Barany Society & ICD-11 tanımlı fonksiyonel vestibüler bozukluk), genellikle bir BPPV, vestibüler nörit, migren veya panik atağı takiben gelişen; 3 aydan uzun süren, dönme (vertigo) olmaksızın sallanma, zeminin kayması ve karmaşık görsel ortamlarda (kalabalık market koridorları, ekran akışı) artan kronik baş dönmesi ve dengesizliktir.',
    summaryEn:
      'Persistent Postural-Perceptual Dizziness (PPPD) is a chronic (>3 months) functional vestibular disorder typically triggered after an acute vestibular insult (BPPV, vestibular neuritis), vestibular migraine, or panic attack. Patients experience persistent non-spinning swaying or unsteadiness worsened by upright posture, active/passive motion, and complex visual environments ("supermarket syndrome").',
    neurobiologyTr:
      'Akut denge olayından sonra yüksek tehdit/dikkat mekanizmasının görsel girdiye aşırı ağırlık vermesi ve postüral kontrolü katılaştırıp (stiffening) vestibüler adaptasyonu engellemesi.',
    neurobiologyEn:
      'Failure of acute postural-threat mechanisms to downshift after vestibular recovery, producing over-reliance on visual cues, stiffened stance, and hyperactive parieto-insular vestibular-limbic coupling.',
    clinicalFeaturesTr: [
      '>=3 ay boyunca neredeyse her gün hissedilen sallanma, sersemlik, "pamuk üzerinde yürüme" veya içsel titreşim.',
      'Ayakta durma, yürüme, baş hareketleri ve görsel kalabalık (desenli halılar, trafik, kalabalık mağazalar) ile kötüleşme.',
      'Yatarken veya sabit bir noktaya tutunurken hafifler; ikincil agorafobi ve düşme korkusu sıktır.'
    ],
    clinicalFeaturesEn: [
      'Non-vertiginous unsteadiness, swaying, or rocking present most days for >=3 months.',
      'Aggravated by upright posture, movement, and rich visual motion patterns (grocery aisles, scrolling screens, busy crowds).',
      'Relieved partially when supine or holding lightly onto a stable reference (shopping cart), frequently driving secondary agoraphobia.'
    ],
    differentialDiagnosisTr: [
      'Vestibüler migren (ataklar halinde gelir, baş ağrısı/fotofobi eşliği taşır; PPPD ile sık birliktelik gösterir)',
      'Aktif BPPV, Meniere hastalığı veya bilateral vestibülopati',
      'Ortostatik hipotansiyon / POTS veya serebellar/periferik polinöropati'
    ],
    differentialDiagnosisEn: [
      'Vestibular migraine (often coexists and triggers PPPD)',
      'Unresolved BPPV, Meniere disease, or bilateral vestibulopathy',
      'Orthostatic hypotension / POTS or cerebellar ataxia'
    ],
    workupAndBiomarkersTr: [
      'Ayrıntılı KBB/nöroloji vestibüler muayenesi (Dix-Hallpike, baş itme testi, Romberg) ve ortostatik vital ölçümler',
      'B12, ferritin, tiroid ve klinik endikasyonda beyin MRI (posterior fossa normaldir)'
    ],
    workupAndBiomarkersEn: [
      'Targeted neuro-otologic exam (Dix-Hallpike, head impulse test, gait) plus orthostatic vitals.',
      'Exclude B12/iron/thyroid disorders and image posterior fossa if focal neuro-otologic abnormalities emerge.'
    ],
    redFlagsTr: [
      'Akut işitme kaybı, tek yönlü spontan nistagmus, çift görme veya ataksi PPPD değildir — acil vasküler/vestibüler değerlendirme gerektirir.',
      'Kronik vestibüler supresan kullanımı (betahistin, meklizin, dimenhidrinat, benzodiazepinler) beyin kompansasyonunu ENGELLER ve PPPD’yi kalıcı hale getirir!'
    ],
    redFlagsEn: [
      'New unilateral hearing loss, diplopia, dysarthria, or true directional nystagmus rules out pure PPPD.',
      'Chronic vestibular suppressants (meclizine, dimenhydrinate, chronic benzodiazepines) block central compensation and perpetuate PPPD.'
    ],
    managementHierarchyTr: [
      '1. Vestibüler supresanların (antikolinerjik/antihistaminik/benzodiazepin) kesilmesi ve net tanı açıklaması.',
      '2. Kademeli vestibüler habituasyon rehabilitasyonu (görsel-vestibüler duyarsızlaştırma egzersizleri).',
      '3. SSRI veya SNRI farmakoterapisi (sertralin, essitalopram, venlafaksin — baş dönmesi üzerine etkisini düşük başlangıç ve yavaş artışla anksiyete eşlik etmese bile gösterir) + BDT.'
    ],
    managementHierarchyEn: [
      '1. Discontinue chronic vestibular suppressants and educate on maladaptive threat-posture conditioning.',
      '2. Vestibular habituation rehabilitation targeting visual-motion desensitization.',
      '3. SSRI or SNRI pharmacotherapy (started low and titrated slowly—effective even without overt psychiatric comorbidity) combined with CBT.'
    ],
    clinicalPearlsTr: [
      '"Alışveriş arabasına tutununca düzeliyor" öyküsü PPPD için tipik görsel-propriyoseptif yeniden kalibrasyon ipucudur.',
      'SSRI başlarken ilk günlerde baş dönmesini hafif artırabileceğinden çok düşük dozda başlamak tedavi uyumunu korur.'
    ],
    clinicalPearlsEn: [
      'Patients often report steadier walking when lightly touching a shopping cart (somatosensory anchoring).',
      'Start SSRIs/SNRIs at half standard starting doses in PPPD because initial activation can transiently heighten dizziness sensitivity.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Fonksiyonel Vestibüler / Somatik Semptom Bozukluğu · ICD-11: AB32.0 (PPPD)',
    icdDsmFramingEn: 'DSM-5-TR: Functional Neurological / Vestibular Interface · ICD-11: AB32.0 (PPPD)',
    references: [
      'Staab JP et al. — Diagnostic criteria for persistent postural-perceptual dizziness (PPPD) (Barany Society, Journal of Vestibular Research)',
      'Popkirov S et al. — Persistent postural-perceptual dizziness (PPPD): a common, characteristic and treatable cause of chronic dizziness (Practical Neurology)'
    ],
    crossLinks: [
      { labelTr: 'Agorafobi & Panik Ayırımı', labelEn: 'Agoraphobia & Panic', portal: 'professional', section: 'disorders', targetId: 'agoraphobia' },
      { labelTr: 'Öngörücü İşleme Modeli', labelEn: 'Predictive Processing in FND', portal: 'neuropsychiatry', targetId: 'np-g7' }
    ]
  },
  {
    id: 'np-g5',
    categoryId: 'G',
    code: 'G.05',
    trSlug: 'fonksiyonel-bilissel-bozukluk-ve-erken-norodejenerasyon',
    enSlug: 'functional-cognitive-disorder-vs-early-neurodegeneration',
    titleTr: 'Fonksiyonel Bilişsel Bozukluk (FCD) ve Erken Nörodejenerasyon Ayırımı',
    titleEn: 'Functional Cognitive Disorder (FCD) vs. Early Neurodegeneration',
    subtitleTr: 'İçsel tutarsızlık, ayrıntılı bellek şikayeti ("attended alone" işareti) ve metakognitif yeniden yapılandırma',
    subtitleEn: 'Internal inconsistency, detailed self-reporting ("attended alone" sign), and metacognitive recovery',
    summaryTr:
      'Fonksiyonel bilişsel bozukluk (FCD), hafıza kliniklerine başvuran hastaların yaklaşık dörtte birini oluşturur. Hasta şiddetli unutkanlık ve konsantrasyon kaybından yakınır; ancak günlük karmaşık konuşma sırasında kendi hatalarını son derece ayrıntılı hatırlayıp anlatabilmesi (içsel tutarsızlık) erken Alzheimer hastalığındaki epizodik bellek silinmesinden keskin biçimde ayrılır.',
    summaryEn:
      'Functional cognitive disorder (FCD) accounts for up to a quarter of memory-clinic referrals. It presents with distressing memory lapses and word-finding blocks despite intact capacity to hold complex conversations, navigate independently, and recount memory failures in rich autobiographical detail—reflecting metacognitive attentional mismatch rather than neurodegeneration.',
    neurobiologyTr:
      'Bilişsel kapasitenin yapısal kaybından ziyade, bellek izleme süreçlerine yönelen aşırı öz-gözlem (hypervigilance), performans kaygısı, uyku bölünmesi, yorgunluk ve bozulmuş metakognitif güven (metamemory error).',
    neurobiologyEn:
      'Aberrant attentional allocation and hypervigilant self-monitoring disrupting automatic retrieval fluency and metacognitive confidence rather than synaptic neurodegeneration.',
    clinicalFeaturesTr: [
      'Klinik tutarsızlık: Kliniğe tek başına gelme ("attended alone" işareti), unutkanlık örneklerini tarih ve bağlamıyla ayrıntılı listeleme (yazılı defterle gelip mükemmel takip etme).',
      'Alzheimer hastalığının aksine, günlük otomatik öğrenme ve yeni olayları hatırlama kapasitesi görüşme içinde sağlam görünür.',
      'Sıklıkla "beyin sisi", mükemmeliyetçi kaygı, uyku borcu, ağrı veya tükenmişlik eşlik eder.'
    ],
    clinicalFeaturesEn: [
      'Internal inconsistency: "attended alone" sign, intact fluency while recounting specific memory lapses in vivid temporal detail.',
      'Preserved real-world navigational and conversational memory during history-taking, contrasted with patchy subjective complaints.',
      'Frequent association with perfectionistic monitoring, "brain fog," sleep disruption, chronic pain, or mood distress.'
    ],
    differentialDiagnosisTr: [
      'Erken Alzheimer hastalığı, PCA veya bvFTD (yakınlar daha fazla endişelidir, hasta bazen küçümser; progresif test düşüşü görülür)',
      'Uyku apnesi, hipotiroidi, B12 eksikliği, antikolinerjik ilaç yükü',
      'Depresif bilişsel yavaşlama veya erişkin DEHB'
    ],
    differentialDiagnosisEn: [
      'Early AD, PCA, or bvFTD (typically "attended with" a concerned relative, progressive functional decline, consistent cognitive deficits)',
      'Sleep apnea, B12/thyroid deficiency, or anticholinergic medication burden',
      'Major depression or adult ADHD'
    ],
    workupAndBiomarkersTr: [
      'Hastanın tek başına mı yoksa yakınlarıyla mı geldiği, unutkanlığın gerçek hayat örüntüsü ve görüşme sırasındaki bellek tutarlılığının kaydedilmesi',
      'Temel geri döndürülebilir kan paneli (TSH, B12, folat, metabolik) + depresyon/uyku taraması; gereksiz tekrarlayan amiloid/PET taramaları sağlık kaygısını pekiştirebilir.'
    ],
    workupAndBiomarkersEn: [
      'Assess collateral history, consultation fluency, and basic reversible labs (TSH, B12, CBC, metabolic panel, sleep screen).',
      'Avoid unindicated biomarker cascades in classic low-risk young/midlife FCD presentations where false-positive/incidental anxiety worsens prognosis.'
    ],
    redFlagsTr: [
      'Tanıdık yollarda kaybolma, faturaları/ilaçları yönetememe, tekrarlayan aynı soruları saniyeler sonra sorma ve ailenin hastadan daha fazla endişeli olması organik demans lehinedir.',
      'FCD’yi erken "MCI/demans başlangıcı" diye etiketlemek hastada ağır nocebo ve fonksiyonel çöküş yaratır.'
    ],
    redFlagsEn: [
      'Getting lost in familiar neighborhoods, repetitive questioning within minutes, or rising informant concern favors neurodegenerative cognitive disorder.',
      'Mislabeling FCD as "early dementia" causes severe iatrogenic fear and avoidance.'
    ],
    managementHierarchyTr: [
      '1. Pozitif geri bildirim: Yapısal demans olmadığını ve beynin hafıza kapasitesinin yerinde olduğunu, dikkat dağınıklığı ve aşırı kontrolün "geçici takılmaya" yol açtığını açıklamak.',
      '2. Uyku hijyeni, kronik ağrı/depresyon tedavisi ve antikolinerjik ilaçların temizlenmesi.',
      '3. Metakognitif stratejiler ve BDT: Sürekli kendini test etme davranışını bırakmak, tek iş odaklanması ve kaygı döngüsünü azaltmak.'
    ],
    managementHierarchyEn: [
      '1. Positive reassurance demonstrating preserved autobiographical memory and explaining attentional-metacognitive interference.',
      '2. Correct sleep debt, pain, mood/anxiety disorders, and sedative/anticholinergic exposures.',
      '3. Metacognitive therapy / CBT reducing compulsive self-testing and cognitive catastrophizing.'
    ],
    clinicalPearlsTr: [
      'Alzheimer hastası randevuya genellikle eşiyle gelir ve eşi "çok unutuyor" derken hasta "iyiyim" der ("head-turning sign"); FCD hastası ise genellikle tek gelir ve elinde unutkanlıklarının ayrıntılı listesini taşır.',
      'Unutkanlıktan şikayet eden hastanın sizi 20 dakika boyunca kesintisiz ve ayrıntılı biçimde kendi unutkanlık örnekleriyle ikna etmesi, paradoksal olarak hipokampal belleğinin çalıştığını gösterir.'
    ],
    clinicalPearlsEn: [
      'Contrast the "head-turning sign" of neurodegeneration with the "attended alone" detailed-notebook pattern typical of FCD.',
      'Fluently narrating twenty examples of forgetting demonstrates intact episodic memory encoding during conversation.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Fonksiyonel Bilişsel Semptom Sunumu / FND Spektrumu · ICD-11: 6B60.Y',
    icdDsmFramingEn: 'DSM-5-TR: Functional Cognitive Disorder (FND Spectrum) · ICD-11: 6B60.Y',
    references: [
      'Ball HA et al. — Functional cognitive disorder: dementia’s blind spot (Brain)',
      'McWhirter L et al. — Functional cognitive disorders: a systematic review (Lancet Psychiatry)'
    ],
    crossLinks: [
      { labelTr: 'PCA & MCI Ayırıcı Tanısı', labelEn: 'PCA & MCI Differentiation', portal: 'neuropsychiatry', targetId: 'np-a8' },
      { labelTr: 'Performans Geçerliliği İlkeleri', labelEn: 'Performance Validity Caveats', portal: 'neuropsychiatry', targetId: 'np-j8' }
    ]
  },
  {
    id: 'np-g6',
    categoryId: 'G',
    code: 'G.06',
    trSlug: 'multidisipliner-fnd-rehabilitasyonu-ve-stigma-azaltma',
    enSlug: 'multidisciplinary-fnd-rehabilitation-stigma-reduction',
    titleTr: 'Multidisipliner FND Rehabilitasyonu ve Damgalanmayı Azaltma',
    titleEn: 'Multidisciplinary FND Rehabilitation & Stigma Reduction',
    subtitleTr: 'Nöroloji–fizyoterapi–psikiyatri eşgüdümü, bakım basamaklandırma ve sağlık sistemi maliyeti',
    subtitleEn: 'Integrated neurology-PT-psychiatry care pathways and eliminating healthcare stigma',
    summaryTr:
      'FND hastalarının uzun yıllar gereksiz tanısal gecikme, acil servis ziyaretleri ve küçümseyici klinik tutumlarla karşılaşması prognozu bozan en büyük değiştirilebilir etkendir. Nöroloji, özelleşmiş fizyoterapi/ergoterapi ve psikiyatrinin aynı dili konuştuğu basamaklı rehabilitasyon modelleri fonksiyonel iyileşmeyi belirgin biçimde artırır.',
    summaryEn:
      'Diagnostic delay, fragmented consultations, and healthcare stigma are key modifiable predictors of poor outcome in FND. Coordinated stepped-care pathways integrating neurology, FND-trained physiotherapy/occupational therapy, speech therapy, and psychiatry significantly improve mobility, seizure control, and quality of life.',
    neurobiologyTr:
      'Tekrarlayan hareket yeniden eğitimi, duyusal topraklama ve güvenli terapist ittifakı sayesinde bozulmuş motor/duyusal öngörü modellerinin deneyimle güncellenmesi (nöroplastisiteye dayalı yeniden kalibrasyon).',
    neurobiologyEn:
      'Experience-dependent recalibration of aberrant motor-sensory prediction weights through graded physical retraining, occupational pacing, and reduced somatic threat hypervigilance.',
    clinicalFeaturesTr: [
      'Tek başına "psikiyatriye sevk edilip başından savılma" hissi hastaların %50’sinden fazlasında tedaviyi yarıda bırakmaya yol açar.',
      'Fizyoterapinin "klasik ortopedik yaklaşımdan" farkı: Kötü günler için ceza değil esnek tempo (pacing), semptom odaklı egzersiz yerine dikkat dışsallaştırmalı otomatik hareket.',
      'Konuşma ve yutma terapisinin fonksiyonel disfoni/kekemelikteki hızlı etkinliği.'
    ],
    clinicalFeaturesEn: [
      'Unexplained psychiatric referral without clear neurological validation frequently causes patient disengagement.',
      'Rehabilitation differs from standard stroke/orthopedic PT: focus on automatic movement fluency and balanced energy pacing rather than effortful muscle isolation.',
      'Targeted speech-language therapy is highly effective for functional dysphonia, mutism, and globus.'
    ],
    differentialDiagnosisTr: [
      'Kronik ağrı sendromları (kompleks bölgesel ağrı sendromu / CRPS ve fibromiyalji — FND ile sık örtüşür)',
      'Somatik belirti bozukluğu veya hastalık kaygısı bozukluğu',
      'Atlanılmış nöromüsküler/eklem hipermobilite (EDS/POTS) komorbiditeleri'
    ],
    differentialDiagnosisEn: [
      'Comorbid chronic pain (CRPS, fibromyalgia) often co-occurring with functional weakness/dystonia',
      'Hypermobility spectrum / orthostatic intolerance (POTS) driving secondary autonomic stress',
      'Somatic symptom disorder'
    ],
    workupAndBiomarkersTr: [
      'Tüm disiplinlerin aynı yazılı formülasyon özetine erişmesi',
      'Hastanın fonksiyonel hedeflerinin (yürüme mesafesi, iş/okul dönüşü) takip edilmesi'
    ],
    workupAndBiomarkersEn: [
      'Shared multidisciplinary diagnostic summary accessible across neurology, PT, primary care, and psychiatry.',
      'Track concrete functional outcomes (independence, participation) rather than symptom counts alone.'
    ],
    redFlagsTr: [
      'Sağlık çalışanlarının "hastanın ilgisini çekmek için yaptığı" yönündeki yanlış yargıları doğrudan iyatrojenik travmaya yol açar.',
      'Ağır kronik FND’de yatış programları yalnızca hastanın kendi isteğiyle katıldığı aktif rehabilitasyon odaklı olmalıdır.'
    ],
    redFlagsEn: [
      'Dismissive staff attitudes ("attention-seeking") act as iatrogenic trauma and worsen outcomes.',
      'Avoid involuntary or passive hospital stays; inpatient rehabilitation succeeds when active and collaborative.'
    ],
    managementHierarchyTr: [
      'Basamak 1: Nörolog tarafından güven veren, net tanı koyma ve eğitim materyali.',
      'Basamak 2: FND ilkelerine hakim fizyoterapi / ergoterapi / konuşma terapisi + psikolojik değerlendirme.',
      'Basamak 3: İnatçı vakalarda yoğunlaştırılmış multidisipliner ayaktan veya yatan FND nörorehabilitasyon programı.'
    ],
    managementHierarchyEn: [
      'Step 1: Positive-sign diagnosis and clear educational resources.',
      'Step 2: FND-informed physiotherapy/OT/speech therapy alongside targeted psychological care.',
      'Step 3: Intensive multidisciplinary outpatient or inpatient FND neurorehabilitation for refractory disability.'
    ],
    clinicalPearlsTr: [
      'Klasik inme fizyoterapisinde "bacağına odaklan ve var gücünle it" komutu fonksiyonel güçsüzlüğü BAZEN DAHA DA KÖTÜLEŞTİRİR — çünkü bilinçli aşırı çaba ağ kilidini artırır; müzikle yürüme veya ayna/oyun odaklı hareket çok daha iyi çalışır.',
      'Birçok hastada ilk iyi deneyim sonrası hızla umut ve ivme kazanılır.'
    ],
    clinicalPearlsEn: [
      'Standard orthopedic PT cues ("focus hard on contracting that weak quad") can worsen functional weakness by amplifying hyper-conscious monitoring; externally cued automatic tasks work far better.',
      'Shared terminology across teams ("Functional Neurological Disorder") prevents mixed messages.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Fonksiyonel Nörolojik Semptom Bozukluğu (Multidisipliner Bakım) · ICD-11: 6B60',
    icdDsmFramingEn: 'DSM-5-TR: Functional Neurological Symptom Disorder (Multidisciplinary Pathway) · ICD-11: 6B60',
    references: [
      'Gilmour GS et al. — Management of functional neurological disorder (Journal of Neurology)',
      'FND Society / Consensus Rehabilitation Recommendations (Physiotherapy, OT, Speech & Psychotherapy)'
    ],
    crossLinks: [
      { labelTr: 'FND Motor Güçsüzlük', labelEn: 'FND Motor Weakness', portal: 'neuropsychiatry', targetId: 'np-g1' },
      { labelTr: 'FND vs Temaruz Sınırları', labelEn: 'Factitious vs Malingering vs FND', portal: 'neuropsychiatry', targetId: 'np-g8' }
    ]
  },
  {
    id: 'np-g7',
    categoryId: 'G',
    code: 'G.07',
    trSlug: 'somatik-amplifikasyon-ve-ongorucu-isleme-modelleri',
    enSlug: 'somatosensory-amplification-and-predictive-processing',
    titleTr: 'Somatosensöriyel Amplifikasyon ve Öngörücü İşleme (Predictive Processing) Modelleri',
    titleEn: 'Somatosensory Amplification & Predictive Processing Models in Neuropsychiatry',
    subtitleTr: 'Bayesian beyin, interoseptif hassasiyet, aşağıdan-yukarı vs yukarıdan-aşağı ağırlıklandırma',
    subtitleEn: 'Bayesian brain frameworks, interoceptive precision, and top-down prior weighting',
    summaryTr:
      'Öngörücü işleme (predictive coding / aktif çıkarım) teorisi, modern nöropsikiyatride FND, kronik ağrı, PPPD, somatik belirti bozukluğu ve hatta halüsinasyonların mekanizmasını birleştiren en güçlü hesaplamalı nörobilim modelidir. Beyin pasif bir duyusal alıcı değil, beden ve çevre hakkındaki beklentilerini (priors) gelen duyusal hata sinyalleriyle sürekli güncelleyen bir tahmin makinesidir.',
    summaryEn:
      'Predictive processing (active inference) provides a unifying computational neuroscience framework linking FND, chronic pain, PPPD, somatic symptom amplification, and functional cognitive lapses. Rather than passively registering bodily signals, the brain actively predicts interoceptive and motor states; abnormally high precision assigned to symptom priors can override intact sensory input.',
    neurobiologyTr:
      'Anterior insula ve anterior singulat korteks (interoseptif tahmin merkezi) ile duyusal-motor korteksler arasındaki hiyerarşik sinyal akışında tahmin hatalarının ("prediction error") yüksek dikkatle aşırı ağırlıklandırılması (aberrant precision weighting).',
    neurobiologyEn:
      'Aberrant precision-weighting across hierarchical cortico-insular and sensorimotor loops, causing overweighted symptom predictions to generate real bodily sensations or suppress voluntary motor agency.',
    clinicalFeaturesTr: [
      'Somatosensöriyel amplifikasyon: Normal fizyolojik bedensel gürültülerin (kalp atışı, hafif kulak çınlaması, geçici uyuşma) yoğun, tehditkâr ve rahatsız edici algılanması.',
      'İnteroseptif hipervijilans: Dikkati bedene çevirdikçe belirtinin gerçekten fiziksel olarak şiddetlenmesi.',
      'Placebo ve nocebo etkilerinin hesaplamalı temeli: Olumsuz tıbbi beklentilerin ("bu ilaç/hastalık kalıcı hasar yapar") doğrudan fiziksel belirtiyi üretmesi.'
    ],
    clinicalFeaturesEn: [
      'Somatosensory amplification: normal visceral fluctuations experienced as intense, threatening somatic signals.',
      'Attentional amplification loop: monitoring a bodily region actively increases perceived symptom intensity.',
      'Mechanistic basis of nocebo amplification from frightening medical warnings or inconclusive scans.'
    ],
    differentialDiagnosisTr: [
      'İnce lif nöropatisi veya otonom nöropati (POTS — gerçek fiziksel sinyal artışıyla birlikte amplifikasyon da eklenebilir)',
      'Somatik belirti bozukluğu veya hastalık kaygısı bozukluğu',
      'İlaç yan etkilerine aşırı duyarlılık fenotipleri'
    ],
    differentialDiagnosisEn: [
      'Small-fiber neuropathy or autonomic disorders (real peripheral afferents amplified further by threat priors)',
      'Somatic symptom disorder vs illness anxiety disorder',
      'Panic spectrum interoceptive conditioning'
    ],
    workupAndBiomarkersTr: [
      'Klinik görüşmede belirtiyi artıran ve azaltan dikkat/bağlam faktörlerinin haritalanması',
      'Gerekli temel organik dışlamaların bir kez net biçimde tamamlanıp "belirsizlik döngüsünün" kapatılması'
    ],
    workupAndBiomarkersEn: [
      'Map situational, attentional, and interpersonal contexts that up- or down-modulate somatic burden.',
      'Complete necessary somatic testing decisively once to close uncertainty loops.'
    ],
    redFlagsTr: [
      '"Öngörücü işleme" kavramını hastanın belirtisinin "gerçek dışı" olduğu şeklinde sunmak bilimsel olarak hatalıdır — ağrı ve felç nöronal düzeyde gerçektir.',
      'Klinisyenin muğlak konuşması ("belki nadir bir nörolojik hastalıktır, 6 ayda bir MR çektirelim") güçlü nocebo öngörüsü yaratır.'
    ],
    redFlagsEn: [
      'Predictive-processing symptoms are neurobiologically real—never frame them as imagined.',
      'Ambiguous clinician messaging and unnecessary surveillance scans reinforce maladaptive threat priors.'
    ],
    managementHierarchyTr: [
      'Metaforik ve saygılı psikoedikasyon ("beynin tehlike filtresinin hacmini açması").',
      'Duyusal yeniden kalibrasyon: Interoseptif maruz bırakma, farkındalık temelli dikkat esnekliği ve bedensel aktiviteyle güvenli geri bildirim sağlama.',
      'Somatik eşlikli anksiyete/ağrıda BDT ve gerekirse SNRI/SSRI veya seçilmiş olgularda gabapentinoidlerin kanıta dayalı desteği.'
    ],
    managementHierarchyEn: [
      'Respectful neurobiological framing ("an over-sensitized alarm filter turning normal signals up").',
      'Interoceptive exposure, attentional-flexibility training, and graded physical reconditioning to generate corrective sensory prediction errors.',
      'Targeted CBT and judicious SNRI/SSRI therapy where comorbid anxiety, pain, or mood amplification persists.'
    ],
    clinicalPearlsTr: [
      'Klinisyenin güven verici, net ve anlaşılır açıklaması, beyindeki öngörü sistemine doğrudan "güvenlik güncellemesi" veren ilk terapötik müdahaledir.',
      'Hem psikoloji hem biyoloji ayrımını ("zihin vs beden") aşmak için nöropsikiyatrideki en pratik kavramsal köprüdür.'
    ],
    clinicalPearlsEn: [
      'This framework bridges dualistic "mind vs body" splits by explaining how expectations physically alter perception and motor gating.',
      'Graded physical action supplies the bottom-up prediction errors needed to revise entrenched symptom expectations.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: FND / Somatik Belirti Bozukluğu Kavramsal Çerçevesi · ICD-11: 6B60 / 6C20',
    icdDsmFramingEn: 'DSM-5-TR: Computational Interface (FND & Somatic Symptom Spectrum) · ICD-11: 6B60 / 6C20',
    references: [
      'Edwards MJ et al. — A Bayesian account of "hysteria" (Brain)',
      'Van den Bergh O et al. — Symptoms and the body: taking the inferential leap (Neuroscience & Biobehavioral Reviews)'
    ],
    crossLinks: [
      { labelTr: 'PPPD Kronik Baş Dönmesi', labelEn: 'PPPD Functional Dizziness', portal: 'neuropsychiatry', targetId: 'np-g4' },
      { labelTr: 'FND Motor Güçsüzlük', labelEn: 'FND Weakness', portal: 'neuropsychiatry', targetId: 'np-g1' }
    ]
  },
  {
    id: 'np-g8',
    categoryId: 'G',
    code: 'G.08',
    trSlug: 'yapay-bozukluk-temaruz-ve-fnd-sinirlari',
    enSlug: 'factitious-vs-malingering-vs-fnd-clinical-boundaries',
    titleTr: 'Yapay Bozukluk, Temaruz (Simülasyon) ve FND Klinik Sınırları',
    titleEn: 'Factitious Disorder vs. Malingering vs. FND: Clinical & Ethical Boundaries',
    subtitleTr: 'İstemli/istemsiz ayrımı, kanıt olmadan suçlamama kuralı ve iyatrojenik risk yönetimi',
    subtitleEn: 'Voluntary vs. involuntary boundaries, burden of proof, and ethical clinical safety',
    summaryTr:
      'Klinik nöropsikiyatride en hassas ve hataya açık sınırlardan biri Fonksiyonel Nörolojik Bozukluk (FND — istemsiz ağ bozukluğu), Yapay Bozukluk (tıbbi rol üstlenmek için belirtilerin bilinçli üretimi/indüklenmesi) ve Temaruz (Malingering — yasal, mali veya askeri gibi dışsal çıkar amacıyla kasıtlı uydurma/abartma) ayrımıdır. Kanıt olmadan hastayı simülasyonla suçlamak ciddi etik ve tıbbi felaketlere yol açar.',
    summaryEn:
      'Separating involuntary Functional Neurological Disorder (FND) from Factitious Disorder (intentional falsification/induction without obvious external reward) and Malingering (intentional fabrication/exaggeration for external gain) requires extraordinary rigor. Because no clinical bedside test reliably measures conscious intent, FND is the default diagnosis unless direct objective proof of deception exists.',
    neurobiologyTr:
      'FND istemsiz nöral ağ düzensizliğidir; yapay bozukluk ve temaruz ise bilinçli eylem kontrolünü içerir — ancak hiçbir tekil nörolojik manevra (Hoover veya yanıt tutarsızlığı dahil) FND ile kasıtlı taklidi tek başına ayıramaz.',
    neurobiologyEn:
      'FND reflects involuntary predictive/motor network dysfunction, whereas factitious/malingered presentations involve conscious falsification—crucially, bedside signs like Hoover’s test demonstrate preserved capacity, NOT conscious deception.',
    clinicalFeaturesTr: [
      'FND: İstemsizdir; tedavi iş birliği arzusu bulunur; belirtiler gözlem yokluğunda dahi sürme eğilimindedir.',
      'Yapay Bozukluk (kendine veya başkasına yöneltilen): Tıbbi kayıtlarla çelişen açık tahrifat (ör. kendi kendine insülin/tiroksin/antikoagülan alma, idrar örneğine kan katma, laboratuvarda doğrulanmış manipülasyon).',
      'Temaruz: Belirgin adli/tazminat/görevden kaçınma çıkarı bağlamında tıbbi/gözlemsel açık tutarsızlık.'
    ],
    clinicalFeaturesEn: [
      'FND: involuntary, authentic distress, cooperative engagement with clear diagnostic framing, persistent even unobserved.',
      'Factitious Disorder: verified objective evidence of falsification or self-induction (e.g., surreptitious exogenous insulin, anticoagulant, or thyroid ingestion; tampered specimens).',
      'Malingering: conscious fabrication driven by explicit external incentives, proven only by unmistakable discrepancy (e.g., unobserved video normal use vs claimed paralysis).'
    ],
    differentialDiagnosisTr: [
      'Öncelikle FND ve tanısı konmamış nadir organik nörolojik hastalıklar (myasteni, paroksismal diskineziler, aksonal nöropati)',
      'Somatik belirti bozukluğu',
      'Kültürel/dilsel yanlış anlaşılmalar veya travma sonrası tutarsız bellek aktarımı'
    ],
    differentialDiagnosisEn: [
      'FND and rare fluctuating organic neurology (myasthenia, episodic ataxia, paroxysmal dyskinesias)',
      'Somatic symptom disorder',
      'Cognitive fatigue or communication barriers mistaken for evasive exaggeration'
    ],
    workupAndBiomarkersTr: [
      'Yapay bozukluk şüphesinde nesnel toksikolojik/biyokimyasal doğrulama (ör. C-peptit düşükken yüksek insülin, faktör testi, gizli ilaç düzeyi)',
      'Adli/psikometrik alanda geçerlilik göstergeleri (yalnızca tek bir skora değil tüm klinik örüntüye dayanarak)'
    ],
    workupAndBiomarkersEn: [
      'For suspected factitious induction, use objective biochemical confirmation (e.g., elevated insulin with suppressed C-peptide, exogenous toxicology).',
      'Apply multi-method validity interpretation cautiously without overcalling single test anomalies.'
    ],
    redFlagsTr: [
      'Başkasına Yöneltilen Yapay Bozukluk (FDIA / eski adıyla Munchausen by proxy) çocuk/bakıma muhtaç istismarıdır ve acil koruma bildirimi gerektirir.',
      'Objektif kanıt olmadan tıbbi dosyaya "temaruz/simülasyon" yazmak hastayı kalıcı biçimde sağlık sisteminden dışlar ve ölümcül organik hastalıkların atlanmasına yol açabilir.'
    ],
    redFlagsEn: [
      'Factitious Disorder Imposed on Another (FDIA) is severe medical abuse requiring immediate safeguarding/child protection.',
      'Never document "malingering" without ironclad objective proof; false accusations cause lasting harm and missed medical emergencies.'
    ],
    managementHierarchyTr: [
      'Yapay bozukluk doğrulanırsa: Öfke ve agresif yüzleştirme yerine güvenli sınır koyma, gereksiz invaziv işlem ve reçeteleri durdurma, tıbbi ekibi koordine etme ve yargısız psikiyatrik destek teklifi.',
      'Doğrulanmamış tüm nörolojik tutarsızlıklarda standart etik ve bilimsel tutum FND yaklaşımıdır.'
    ],
    managementHierarchyEn: [
      'In confirmed factitious disorder: prioritize patient safety, halt unnecessary invasive procedures/prescriptions via coordinated care plans, and offer supportive non-punitive psychiatric engagement.',
      'Absent unequivocal objective proof of deception, treat functional discrepancies as involuntary FND.'
    ],
    clinicalPearlsTr: [
      'DSM-5-TR’de FND tanısı koymak için "hastanın numara yapmadığını ispatlamak" artık şart koşulmamaktadır — çünkü klinik muayene bunu zaten doğrudan ölçemez.',
      'Yapay bozuklukta hastalar genellikle yalnızdır ve sağlık ortamını tek güvenli bağ kurma alanı olarak kullanıyor olabilir; ceza değil zarar azaltımı hedeflenir.'
    ],
    clinicalPearlsEn: [
      'A classic error: equating positive FND signs (Hoover, entrainment) with feigning. Positive signs demonstrate FND, NOT malingering.',
      'In factitious disorder, avoiding invasive procedures while maintaining calm, clear boundaries is the safest clinical stance.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Yapay Bozukluk (6B50) / Temaruz (V65.2) / FND (6B60) Sınırları · ICD-11: 6D50 / QC30',
    icdDsmFramingEn: 'DSM-5-TR: Factitious Disorder / Malingering / FND Differential Boundaries · ICD-11: 6D50 / QC30',
    references: [
      'DSM-5-TR (APA, 2022) — Somatic Symptom and Related Disorders & Other Conditions That May Be a Focus of Clinical Attention',
      'Bass C & Halligan P — Factitious disorders and malingering: challenges for clinical assessment and management (Lancet)'
    ],
    crossLinks: [
      { labelTr: 'Performans Geçerliliği İlkeleri', labelEn: 'Performance Validity Caveats', portal: 'neuropsychiatry', targetId: 'np-j8' },
      { labelTr: 'FND Motor Güçsüzlük', labelEn: 'FND Motor Weakness', portal: 'neuropsychiatry', targetId: 'np-g1' }
    ]
  },

  // =========================================================================
  // CATEGORY H — Neurodevelopmental & Genetic Syndromes (8 topics)
  // =========================================================================
  {
    id: 'np-h1',
    categoryId: 'H',
    code: 'H.01',
    trSlug: '22q11-2-delesyon-sendromu-psikoz-riski',
    enSlug: '22q11-2-deletion-syndrome-psychosis-risk',
    titleTr: '22q11.2 Delesyon Sendromu (DiGeorge / Velokardiyofasiyal) ve Psikoz Riski',
    titleEn: '22q11.2 Deletion Syndrome: Psychosis, Anxiety & Calcium Precautions',
    subtitleTr: 'Şizofreni için en güçlü monogenik/CNV risk etkeni (%25–30), hipokalsemi ve antipsikotik nöbet riski',
    subtitleEn: 'Highest known CNV genetic risk for schizophrenia (~25–30%), hypocalcemia, and seizure precautions',
    summaryTr:
      '22q11.2 delesyon sendromu (22q11.2DS), yaklaşık 1/2.000–1/4.000 canlı doğumda görülen en sık mikrodelesyon sendromudur ve şizofreni spektrumu psikozu gelişimi için bilinen en güçlü genetik risk faktörüdür (yaşam boyu %25–30). Birçok erişkin hasta konjenital kalp hastalığı veya hafif damak anomalisi olmaksızın psikiyatri kliniğinde fark edilir.',
    summaryEn:
      '22q11.2 deletion syndrome (22q11.2DS) is the most common human microdeletion syndrome and confers the strongest known high-penetrance genetic risk for schizophrenia spectrum psychosis (~25–30% lifetime risk). Adult psychiatric patients with mild dysmorphism, hypernasal speech, or childhood hypocalcemia frequently remain undiagnosed into adulthood.',
    neurobiologyTr:
      'TBX1, COMT (katekol-O-metiltransferaz — prefrontal dopamin yıkımında kritik), PRODH, DGCR8 ve diğer kritik sinaptik/mitokondriyal genlerin hemizigot kaybı.',
    neurobiologyEn:
      'Hemizygous deletion spanning ~45 genes including COMT (prefrontal dopamine catabolism), PRODH, TBX1, and DGCR8 (microRNA processing), altering cortical connectivity and neurodevelopment.',
    clinicalFeaturesTr: [
      'Çocuklukta DEHB, özgül anksiyete, otizm özellikleri ve konuşma gecikmesi; ergenlik-genç erişkinlikte %25–30 oranında şizofreni/şizoafektif psikoz.',
      'Somut/sınırda bilişsel işlevsellik, nazal konuşma (velofaringeal yetmezlik), konotrunkal kalp anomalisi ve tekrarlayan hipokalsemi öyküsü.',
      'Ergenlikte ani artan anksiyete ve uyku bozulması sıklıkla prodromal işarettir.'
    ],
    clinicalFeaturesEn: [
      'Childhood ADHD, generalized/social anxiety, and learning profile transitioning to a ~25–30% adult risk of schizophrenia-spectrum psychosis.',
      'Subtle velopharyngeal insufficiency (hypernasal voice), congenital cardiac history, or hypoparathyroidism/hypocalcemia.',
      'Adult onset of early parkinsonism has also been reported at increased frequency in 22q11.2DS.'
    ],
    differentialDiagnosisTr: [
      'İdiyopatik şizofreni (genetik test yapılmazsa ayırt edilemez)',
      'Hipokalsemiye sekonder nöbet veya katatoni/psikoz alevlenmesi',
      'Diğer kopya sayısı varyantları (16p11.2, 3q29, NRXN1)'
    ],
    differentialDiagnosisEn: [
      'Idiopathic schizophrenia (indistinguishable clinically without CNV/CMA testing)',
      'Acute hypocalcemic seizures, tetany, or delirium mimicking behavioral crisis',
      'Other pathogenic CNVs (3q29, 16p11.2, 15q13.3)'
    ],
    workupAndBiomarkersTr: [
      'Kromozomal mikroarray (CMA) analizi — düşük maliyetli ve kesin tanı koydurucu!',
      'Düzenli serum iyonize kalsiyum, PTH, TSH, böbrek fonksiyonları ve bazal EKG (konjenital kalp/QTc)'
    ],
    workupAndBiomarkersEn: [
      'Chromosomal microarray (CMA) whenever psychosis coexists with congenital heart defect, cleft/hypernasal palate, intellectual disability, or hypocalcemia.',
      'Routine serum calcium, PTH, TSH, renal function, and baseline ECG.'
    ],
    redFlagsTr: [
      'Hipokalsemi ve düşük nöbet eşiği 22q11.2DS’de çok yaygındır — klozapin veya prokonvülzan antipsikotik başlanırken hipokalsemi mutlaka düzeltilmelidir!',
      'Psikiyatri kliniğinde açıklanamayan nöbet her zaman iyonize kalsiyum kontrolünü gerektirir.'
    ],
    redFlagsEn: [
      'Hypocalcemia sharply lowers seizure threshold—always check and correct calcium before initiating clozapine or other antipsychotics.',
      'Monitor for early-onset parkinsonism with D2 antagonists.'
    ],
    managementHierarchyTr: [
      'Psikoz tedavisinde standart antipsikotikler (düşük başlangıç, yavaş titrasyonla EPS ve QTc/kardiyak izlemle) etkilidir; dirençli psikozda klozapin düşük doz + nöbet/kalsiyum profilaksisiyle etkilidir.',
      'Anksiyete ve depresyonda BDT ve SSRI’lar (düşük dozdan başlayarak).',
      'Kardiyoloji, endokrinoloji (kalsiyum/tiroid) ve genetik danışmanlık koordinasyonu (%50 otozomal dominant aktarım riski!).'
    ],
    managementHierarchyEn: [
      'Treat psychosis with atypical antipsychotics started slowly (vigilant for EPS, QTc, and hypocalcemic seizures); clozapine is effective for refractory cases with strict seizure/calcium prophylaxis.',
      'Manage comorbid anxiety/depression with adapted CBT and SSRIs.',
      'Provide genetic counseling (50% autosomal dominant transmission risk) plus lifelong endocrine/cardiac surveillance.'
    ],
    clinicalPearlsTr: [
      '22q11.2DS’li yetişkinler çocuklarına %50 olasılıkla delesyonu aktarabilir; aile planlaması ve prenatal danışmanlık erişkin psikiyatristin görev alanına dokunur.',
      'Kalsiyum takviyesi ve vitamin D eksikliğini düzeltmek bile tek başına irritabilite ve nöbet sıklığını azaltabilir.'
    ],
    clinicalPearlsEn: [
      'Adult psychiatrists are often the first clinicians to diagnose 22q11.2DS in adults presenting with schizophrenia and mild nasal speech or borderline cognition.',
      'Always optimize calcium/vitamin D homeostasis in 22q11.2DS before blaming mood or motor flares solely on psychiatric relapse.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: 22q11.2 Delesyon Sendromu İlişkili Psikotik/Nörogelişimsel Bozukluk · ICD-11: LD44.B0',
    icdDsmFramingEn: 'DSM-5-TR: Schizophrenia/Psychosis Associated with 22q11.2 Deletion Syndrome · ICD-11: LD44.B0',
    references: [
      'Boot E et al. — Updated Clinical Practice Recommendations for Managing Adults with 22q11.2 Deletion Syndrome (Genetics in Medicine)',
      'Schneider M et al. — Psychiatric disorders from childhood to adulthood in 22q11.2 deletion syndrome (American Journal of Psychiatry)'
    ],
    crossLinks: [
      { labelTr: 'Klinik Genetik & CMA', labelEn: 'Clinical Genetics & Microarray', portal: 'neuropsychiatry', targetId: 'np-h8' },
      { labelTr: 'Şizofreni Monografı', labelEn: 'Schizophrenia Clinical Guide', portal: 'professional', section: 'disorders', targetId: 'schizophrenia' }
    ]
  },
  {
    id: 'np-h2',
    categoryId: 'H',
    code: 'H.02',
    trSlug: 'frajil-x-ve-fxtas-noropsikiyatri',
    enSlug: 'fragile-x-and-fxtas-neuropsychiatric-phenotypes',
    titleTr: 'Frajil X Sendromu ve FXTAS (Frajil X İlişkili Tremor/Ataksi Sendromu)',
    titleEn: 'Fragile X Syndrome & FXTAS: Premutation Neuropsychiatric Spectrum',
    subtitleTr: 'FMR1 CGG tekrarları, erkeklerde otizm/sosyal anksiyete ve taşıyıcı büyükbabada geç ataksi/demans',
    subtitleEn: 'FMR1 CGG repeats, full-mutation developmental profile vs. premutation FXTAS & FXPOI',
    summaryTr:
      'X kromozomundaki FMR1 geninin 5’-UTR bölgesindeki CGG üçlü tekrar genişlemesi iki farklı nöropsikiyatrik dünyayı etkiler: Tam mutasyon (>200 tekrar) erkeklerde (ve daha hafifçe kızlarda) Frajil X Sendromuna (zihinsel yetersizlik, sosyal anksiyete, OSB özellikleri, DEHB); premütasyon taşıyıcılığı (55–200 tekrar) ise özellikle yaşlı erkeklerde niyet tremoru, serebellar ataksi, yürütücü çöküş ve depresyon/anksiyete ile giden FXTAS’a ve kadınlarda erken yumurtalık yetmezliğine (FXPOI) yol açar.',
    summaryEn:
      'CGG repeat expansions in the FMR1 gene produce distinct generational phenotypes: full mutations (>200 repeats) cause Fragile X Syndrome (developmental delay, gaze avoidance, hyperarousal, ASD/ADHD), whereas premutations (55–200 repeats) cause adult-onset Fragile X-associated Tremor/Ataxia Syndrome (FXTAS—intention tremor, ataxia, executive/mood decline, MCP sign) in older carriers and primary ovarian insufficiency (FXPOI) in women.',
    neurobiologyTr:
      'Tam mutasyonda FMR1 promotör hipermetilasyonu sonucu sinaptik plastisite düzenleyicisi FMRP proteininin yokluğu (aşırı mGluR5 sinyallemesi); premütasyonda ise toksik FMR1 mRNA birikimiyle nükleer inklüzyonlar (RNA toksisitesi).',
    neurobiologyEn:
      'Full mutations silence FMR1 via hypermethylation, depleting synaptic FMRP and dysregulating mGluR5/GABA plasticity; premutations induce toxic gain-of-function FMR1 mRNA aggregates and intranuclear inclusions.',
    clinicalFeaturesTr: [
      'Frajil X tam mutasyon: Sosyal bakış kaçınma ("Fragile X handshake"), duyusal aşırı yüklenme, el çırpma, DEHB, anksiyete ve %30–60 OSB eşliği.',
      'Premütasyonlu genç/orta yaş kadın taşıyıcılar: Yüksek majör depresyon, panik ve anksiyete yükü + erken menopoz (FXPOI).',
      'FXTAS (genellikle >50 yaş erkek taşıyıcılar): İntensiyonel tremor, yürüyüş ataksisi, apati, yürütücü disfonksiyon, disinhibisyon ve periferik nöropati.'
    ],
    clinicalFeaturesEn: [
      'Full mutation: intense gaze aversion alongside social interest, hyperarousal to sensory overload, hand-flapping, ADHD, and ASD features.',
      'Female premutation carriers: elevated lifetime risk of major depression, panic, and premature ovarian failure (FXPOI).',
      'FXTAS (typically >50-year-old male carriers): action/intention tremor, cerebellar gait ataxia, dysexecutive decline, depression, and autonomic dysfunction.'
    ],
    differentialDiagnosisTr: [
      'FXTAS için: Esansiyel tremor, Parkinson hastalığı, MSA (multipl sistem atrofisi) veya alkolik serebellar dejenerasyon',
      'Frajil X için: İdiyopatik otizm spektrum bozukluğu ve DEHB',
      'Diğer genetik sendromlar (Sotos, Klinefelter, Prader-Willi)'
    ],
    differentialDiagnosisEn: [
      'For FXTAS: essential tremor, Parkinson disease, MSA-C, or alcoholic cerebellar degeneration',
      'For full mutation: idiopathic ASD or ADHD',
      'Sotos or Klinefelter syndrome'
    ],
    workupAndBiomarkersTr: [
      'FMR1 CGG tekrar sayısı için spesifik PCR / Southern blot analizi (NOT: Standart kromozomal mikroarray Frajil X’i GÖSTERMEZ!)',
      'FXTAS şüphesinde beyin MRI T2/FLAIR: Orta serebellar pedinkülde simetrik hiperintensite ("MCP sign" — hastaların ~%60’ında karakteristiktir) ve splenium tutulumu.'
    ],
    workupAndBiomarkersEn: [
      'Targeted FMR1 CGG repeat PCR/Southern blot (CRITICAL: standard chromosomal microarray misses triplet repeat expansions!).',
      'Brain MRI T2/FLAIR in suspected FXTAS showing symmetric middle cerebellar peduncle hyperintensities ("MCP sign").'
    ],
    redFlagsTr: [
      'Torununda otizm/gelişimsel gecikme bulunan 60 yaş üstü erkekte ellerde titreme, dengesizlik ve yeni depresyon/unutkanlık gelişmesi FXTAS için güçlü ipucudur.',
      'Kız çocuğu veya kadınlarda tam mutasyon X-inaktivasyonu nedeniyle yalnızca sosyal kaygı ve öğrenme güçlüğüyle maskelenebilir.'
    ],
    redFlagsEn: [
      'Intention tremor, falls, and new-onset apathy/cognitive decline in a grandfather of a child with developmental delay or ASD strongly points to FXTAS.',
      'Remember that standard CMA arrays miss FMR1—order FMR1 repeat PCR specifically.'
    ],
    managementHierarchyTr: [
      'Frajil X’te davranışsal terapi, konuşma/ergoterapi, hiperuyarılma için alfa-2 agonistler (guanfasin/klonidin), seçilmiş DEHB’de dikkatli düşük doz stimülan ve anksiyete/agresyon için düşük doz SSRI veya aripiprazol/risperidon.',
      'FXTAS’ta depresyon ve anksiyete için SSRI/SNRI; tremor için propranolol veya primidon (sedasyon izlenerek); bilişsel koruma ve genetik aile danışmanlığı.'
    ],
    managementHierarchyEn: [
      'Full mutation: speech/OT and behavioral supports, alpha-2 agonists (guanfacine) or cautious stimulants for ADHD, and low-dose SSRIs or atypicals for severe anxiety/aggression.',
      'FXTAS: SSRI/SNRI for mood/anxiety, propranolol or primidone for disabling tremor, fall prevention, and multi-generational family genetic counseling.'
    ],
    clinicalPearlsTr: [
      'Geniş aile soy ağacı alırken "ailede erken menopoz geçiren teyze/anne veya 60’ında yürüyüşü bozulan dede var mı?" sorusu Frajil X ailesini yakalamayı sağlar.',
      'Standart CMA normal gelse bile FMR1 testi ayrı istenmelidir.'
    ],
    clinicalPearlsEn: [
      'Linking a grandchild’s ASD/ADHD, a mother’s premature menopause, and a grandfather’s ataxia/dementia unlocks three generations of FMR1.',
      'Frajil X patients show high sensitivity to SSRI behavioral activation—titrate gradually.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Frajil X / FXTAS Nörogelişimsel & Nörobilişsel Spektrumu · ICD-11: LD90.0 / 8A03.Y',
    icdDsmFramingEn: 'DSM-5-TR: Fragile X Syndrome & FXTAS Neuropsychiatric Spectrum · ICD-11: LD90.0 / 8A03.Y',
    references: [
      'Hagerman RJ & Hagerman P — Fragile X-associated tremor/ataxia syndrome: pathophysiology and management (Lancet Neurology)',
      'AAP Clinical Report — Health Supervision for Children and Adolescents With Fragile X Syndrome'
    ],
    crossLinks: [
      { labelTr: 'Klinik Genetik & CMA', labelEn: 'Clinical Genetics & Microarray', portal: 'neuropsychiatry', targetId: 'np-h8' },
      { labelTr: 'OSB Nörobiyolojisi', labelEn: 'ASD Neurobiology & Epilepsy', portal: 'neuropsychiatry', targetId: 'np-h4' }
    ]
  },
  {
    id: 'np-h3',
    categoryId: 'H',
    code: 'H.03',
    trSlug: 'rett-angelman-ve-prader-willi-sendromlari',
    enSlug: 'rett-angelman-and-prader-willi-behavioral-profiles',
    titleTr: 'Rett, Angelman ve Prader-Willi Sendromlarının Nöropsikiyatrik Profilleri',
    titleEn: 'Rett, Angelman & Prader-Willi Syndromes: Neurobehavioral Profiles',
    subtitleTr: 'MECP2 regresyonu, 15q11-q13 genomik damgalama (imprinting) ve Prader-Willi hiperfaji/psikoz riski',
    subtitleEn: 'MECP2 regression, 15q11-q13 genomic imprinting, and Prader-Willi hyperphagia/cycloid psychosis',
    summaryTr:
      'Rett sendromu (çoğunlukla MECP2 mutasyonu) ile 15q11-q13 genomik damgalama (imprinting) bölgesinden doğan Angelman ve Prader-Willi sendromları, nörogelişimsel genetik bozuklukların belirgin davranışsal ve otonomik fenotiplere nasıl dönüştüğünü gösteren temel modellerdir. Özellikle erişkin Prader-Willi sendromunda (maternal uniparental dizomi alt tipinde) sikloid psikoz riski çok yüksektir.',
    summaryEn:
      'Rett syndrome (MECP2) and the sister 15q11-q13 genomic imprinting disorders—Angelman syndrome and Prader-Willi syndrome (PWS)—demonstrate striking genotype-to-behavior specificity. Clinically, adolescents and adults with PWS (especially the maternal uniparental disomy subtype) carry a dramatically elevated risk of acute affective/cycloid psychosis alongside life-threatening hyperphagia.',
    neurobiologyTr:
      'MECP2 transkripsiyonel baskılayıcı kaybı (Rett’te sinaptik olgunlaşma duraklaması); 15q11-q13’te maternal UBE3A kaybı (Angelman) veya paternal allel kaybı (Prader-Willi — hipotalamik tokluk merkezinde oksitosin/oreksin/POMC disregülasyonu).',
    neurobiologyEn:
      'Loss of MECP2 chromatin regulation (Rett); loss of maternally expressed UBE3A (Angelman) versus loss of paternally expressed 15q11-q13 genes (Prader-Willi), disrupting hypothalamic satiety and GABA-A/serotonergic signaling.',
    clinicalFeaturesTr: [
      'Rett: Erken normal gelişim sonrası 6–18 ayda konuşma/amaçlı el becerisi kaybı, orta hat el yıkama/ovuşturma stereotipileri, nefes tutma/hiperventilasyon ve mikrosefali.',
      'Angelman: Ağır konuşma yokluğu, ataksik "kukla" yürüyüş, sık paroksismal gülme/mutlu mizaç, uyku azlığı ve epilepsi.',
      'Prader-Willi: İnfantil hipotoni sonrası çocukluktan itibaren doyumsuz hiperfaji, cilt yolma (skin-picking), OKB benzeri katı ritüeller ve özellikle mUPD alt tipinde ani başlangıçlı afektif/sikloid psikoz.'
    ],
    clinicalFeaturesEn: [
      'Rett: early developmental stagnation and regression (6–18 mo) with loss of purposeful hand use, midline hand-wringing stereotypies, episodic apnea/hyperventilation, and acquired microcephaly.',
      'Angelman: minimal speech, wide-based jerky gait, paroxysmal smiling/laughter, fascination with water, insomnia, and epilepsy.',
      'Prader-Willi: neonatal hypotonia followed by insatiable hyperphagia, severe skin-picking, temper outbursts, rigid routines, and high risk of cycloid/affective psychosis (highest in maternal UPD).'
    ],
    differentialDiagnosisTr: [
      'Rett: Erken çocukluk otizmi (ancak Rett’te belirgin motor regresyon, el stereotipisi ve solunum düzensizliği vardır)',
      'Prader-Willi psikozu: Şizofreni veya bipolar mani (Prader-Willi’de duygudurum + konfüzyon + hızlı değişen paranoid/halüsinatuar dalgalanma tipiktir)',
      'Kleine-Levin veya hipotalamik obezite sendromları'
    ],
    differentialDiagnosisEn: [
      'Idiopathic ASD (lacks Rett respiratory dysrhythmia and stereotypic hand-wringing regression)',
      'Idiopathic schizophrenia vs Prader-Willi cycloid psychosis',
      'Monogenic MC4R/leptin obesity syndromes'
    ],
    workupAndBiomarkersTr: [
      'MECP2 sekans/delesyon analizi (Rett); 15q11-q13 DNA metilasyon analizi ve UPD/delesyon ayrımı (Prader-Willi ve Angelman)',
      'Prader-Willi’de Büyüme Hormonu öncesi polisomnografi (apne riski!) ve yıllık tiroid/glukoz/skolyoz izlemi; Rett’te yıllık EKG (uzamış QTc!)'
    ],
    workupAndBiomarkersEn: [
      'MECP2 sequencing (Rett); chromosome 15q11-q13 DNA methylation testing plus deletion vs UPD subtyping (PWS/Angelman).',
      'Monitor ECG QTc in Rett syndrome; perform polysomnography and metabolic/endocrine screening in PWS.'
    ],
    redFlagsTr: [
      'Rett sendromunda uzamış QTc ve ani ölüm riski yüksektir — QTc uzatan antipsikotik veya SSRI’lardan (özellikle yüksek doz sitalopram/haloperidol) özenle kaçınılmalıdır!',
      'Prader-Willi hastalarında mide rüptürü (hiperfaji tıkanması) ve ağrı eşiği yüksekliği nedeniyle akut batın gizlenebilir; ayrıca antipsikotiklere bağlı metabolik sendrom/obezite hızla ağırlaşabilir.'
    ],
    redFlagsEn: [
      'Rett syndrome carries elevated risk of QTc prolongation and sudden death—avoid QT-prolonging psychotropics and obtain regular ECGs.',
      'In PWS, high pain threshold and insatiable bingeing risk lethal gastric necrosis; antipsychotics also exacerbate severe obesity unless metabolically cautious.'
    ],
    managementHierarchyTr: [
      'Prader-Willi: Kilitli mutfak/çevre gıda güvenliği (davranışsal yemek sınırı psikofarmakolojiden etkilidir), N-asetilsistein/BDT desteğiyle cilt yolma kontrolü, sikloid psikozda düşük doz metabolik-dikkatli antipsikotik (ör. aripiprazol) veya lityum/valproat (düzey/metabolik izlemle).',
      'Rett ve Angelman: Nöbet kontrolü, ortopedi/solunum desteği ve güvenli uyku düzenlemesi (melatonin); trofinetid (Rett’te bölgesel onay durumuna göre) nöroloji ile değerlendirilir.'
    ],
    managementHierarchyEn: [
      'PWS: Strict environmental food security is essential; manage skin-picking with behavioral strategies and consider NAC; treat cycloid psychosis cautiously with lower-metabolic-risk antipsychotics or mood stabilizers.',
      'Rett & Angelman: Optimize seizure management, sleep (melatonin), communication assistive devices, and cardiac QTc surveillance in Rett.'
    ],
    clinicalPearlsTr: [
      'Prader-Willi’de maternal uniparental dizomi (mUPD) taşıyıcılarının genç erişkinlikte %60’a varan oranlarda psikotik epizod geçirebilmesi genetik alt tiplemenin klinik değerini gösterir.',
      'Prader-Willi hastasında SSRI başlandığında nadir olgularda hipomanik veya psikotik aktivasyon görülebilir, bu yüzden düşük doz ve yakın takip gerekir.'
    ],
    clinicalPearlsEn: [
      'Knowing whether PWS stems from paternal deletion vs maternal UPD directly informs lifetime psychosis risk counseling.',
      'Monitor PWS patients carefully for affective/manic switching upon initiating SSRIs.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Nörogelişimsel Genetik Sendromlar (Rett / Angelman / Prader-Willi) · ICD-11: LD90.4 / LD90.3',
    icdDsmFramingEn: 'DSM-5-TR: Syndromic Neurodevelopmental Disorders (Rett, Angelman, PWS) · ICD-11: LD90.4 / LD90.3',
    references: [
      'Soni S et al. — The course and outcome of psychiatric illness in people with Prader-Willi syndrome: implications for management (Psychological Medicine)',
      'Neul JL et al. — Rett syndrome: revised diagnostic criteria and nomenclature (Annals of Neurology)'
    ],
    crossLinks: [
      { labelTr: 'Klinik Genetik & CMA', labelEn: 'Clinical Genetics & Microarray', portal: 'neuropsychiatry', targetId: 'np-h8' },
      { labelTr: 'Reçeteleme Asistanı (QTc)', labelEn: 'Prescribing Assistant (QTc)', portal: 'prescribing_assistant' }
    ]
  },
  {
    id: 'np-h4',
    categoryId: 'H',
    code: 'H.04',
    trSlug: 'otizm-spektrum-bozuklugu-norobiyoloji-ve-epilepsi',
    enSlug: 'autism-spectrum-disorder-neurobiology-epilepsy-comorbidity',
    titleTr: 'Otizm Spektrum Bozukluğunda Nörobiyoloji, Epilepsi ve Katatoni Riski',
    titleEn: 'Autism Spectrum Disorder: Neural Connectivity, Epilepsy & Catatonia Risk',
    subtitleTr: 'İki zirveli epilepsi görülme yaşı, duyusal işleme farkları, katatoni tanınması ve antipsikotik sınırları',
    subtitleEn: 'Bimodal epilepsy risk, sensory gating, autistic catatonia recognition, and pharmacotherapy limits',
    summaryTr:
      'Otizm spektrum bozukluğu (OSB), erken sinaptik bağlantı yapılanması ve eksitasyon/inhibisyon dengesindeki genetik-gelişimsel farklılıklardan doğan heterojen bir nörogelişimsel spektrumdur. Nöropsikiyatrik açıdan kritik klinik gerçekler arasında yüksek epilepsi komorbiditesi (~%20–30, erken çocukluk ve ergenlikte iki zirve) ve sıklıkla atlanan ergen/genç erişkin otistik katatonisi yer alır.',
    summaryEn:
      'Autism spectrum disorder (ASD) encompasses heterogeneous neurodevelopmental trajectories marked by altered excitatory-inhibitory synaptic balance and long-range brain connectivity. Two high-yield neuropsychiatric priorities are elevated epilepsy comorbidity (~20–30% in intellectual-disability cohorts, peaking in early childhood and adolescence) and under-recognized autistic catatonia.',
    neurobiologyTr:
      'Kısa menzilli yerel aşırı bağlanırlık ile uzun menzilli fronto-pariyetal/varsayılan mod ağı entegrasyonunda farklılıklar, GABAerjik internöron sinyallemesi ve SHANK3/NRXN1/CHD8/SCN2A gibi yüksek etkili sinaptik genler.',
    neurobiologyEn:
      'Altered local-vs-long-range functional connectivity, cortical GABAergic/glutamatergic E:I balance, and rare high-impact synaptic/chromatin gene variants (e.g., SHANK3, CHD8, SCN2A).',
    clinicalFeaturesTr: [
      'Sosyal iletişim ve karşılıklılık farklılıkları, yoğun özel ilgi alanları, aynılık ihtiyacı ve duyusal hipo/hipersensitivite.',
      'Epilepsi komorbiditesi: Subklinik veya atipik nöbetler boş bakış, ani davranış duraksaması veya öfke nöbeti şeklinde maskelenebilir.',
      'Otistik katatoni: Ergenlik/genç erişkinlikte konuşmada ani azalma, eşiklerden geçerken donma, yavaşlama ve motor stereotipilerin donuklaşması (depresyon ya da regresyon sanılır).'
    ],
    clinicalFeaturesEn: [
      'Lifelong social communication differences alongside restricted interests, insistence on sameness, and sensory hyper-/hyporeactivity.',
      'Epilepsy may present subtly as behavioral arrest, staring spells, or unexplained nocturnal agitation.',
      'Autistic catatonia: progressive slowing, freezing in doorways, prompt-dependence, mutism, and altered posturing emerging in adolescence/adulthood.'
    ],
    differentialDiagnosisTr: [
      'Ağır obsesif-kompulsif bozukluk veya sosyal anksiyete',
      'Sendromik otizm nedenleri (Frajil X, TSC, Rett, 22q11.2, PTEN makrosefali)',
      'Landau-Kleffner sendromu (uykuda elektrografik status epileptikus ile ani dil kaybı)'
    ],
    differentialDiagnosisEn: [
      'Severe OCD, social anxiety, or primary trauma/attachment deprivation',
      'Syndromic ASD (Fragile X, tuberous sclerosis, Rett, PTEN macrocephaly)',
      'Landau-Kleffner syndrome / ESES if acute language regression occurs in childhood'
    ],
    workupAndBiomarkersTr: [
      'Kapsamlı gelişimsel öykü + genetik tarama (özellikle eşlik eden zihinsel yetersizlik, dismorfi veya epilepside CMA + FMR1; makrosefalide PTEN; cilt lekelerinde TSC)',
      'Şüpheli donma/regresyon veya uyku sıçramalarında uyku-yoksunluklu EEG (ancak epilepsi şüphesi yoksa rutin EEG önerilmez)'
    ],
    workupAndBiomarkersEn: [
      'Comprehensive developmental assessment; order CMA and FMR1 testing especially when co-occurring intellectual disability, dysmorphism, or seizures exist.',
      'Sleep-deprived/prolonged EEG when staring spells, nocturnal events, or developmental regression appear (avoid routine EEG without clinical suspicion).'
    ],
    redFlagsTr: [
      'OSB’li gençte "son 6 ayda yürümesi çok yavaşladı, kapı eşiklerinde takılıp kalıyor, tek başına yemeğe başlayamıyor" öyküsü otistik katatoni uyarısıdır ve haloperidol/risperidonla ağırlaşabilir!',
      'Duyusal ağrı veya diş/kulak ağrısı konuşamayan bireylerde ani kendine zarar verme krizinin nedeni olabilir.'
    ],
    redFlagsEn: [
      'Progressive motor freezing, prompt dependence, and mutism in an adolescent/adult with ASD indicates catatonia—do NOT escalate antipsychotics blindly (risk of malignant catatonia/NMS).',
      'Always exclude somatic pain (dental abscess, otitis, constipation) when sudden self-injury or agitation flares in minimally speaking individuals.'
    ],
    managementHierarchyTr: [
      'Temel yaklaşım: Çevresel ve duyusal uyumlandırma, iletişim destekleri, öngörülebilir yapı ve davranışsal destek; psikoterapi OSB uyarlamalı BDT şeklinde düzenlenir.',
      'İlaç tedavisi çekirdek otizmi "tedavi etmek" için değil, eşlik eden hedefler içindir: Ağır irritabilite/kendine zarar vermede (non-farmakolojik ve tıbbi ağrı dışlandıktan sonra) düşük doz risperidon veya aripiprazol (metabolik/prolaktin/EPS takibiyle); DEHB için dikkatli stimülan/alfa-2; katatonide yüksek doz lorezepam ve dirençte EKT.'
    ],
    managementHierarchyEn: [
      'Core care centers on environmental/sensory accommodations, communication supports, and ASD-adapted CBT for anxiety/mood.',
      'Pharmacotherapy targets specific comorbidities after excluding somatic pain: cautious low-dose risperidone or aripiprazole for severe disabling aggression/self-injury (strict metabolic monitoring), alpha-2 agonists/cautious stimulants for ADHD, and lorazepam/ECT for catatonia.'
    ],
    clinicalPearlsTr: [
      'Erişkin OSB’de özellikle kadınlarda yıllar süren "kamuflaj/maskeleme" (camouflaging), yanlış sınırda kişilik bozukluğu veya tedaviye dirençli anksiyete tanılarıyla maskelenebilir.',
      'Eşlik eden katatonide lorazepam yanıtı çarpıcı olabilir ancak idame dozların hızlı kesilmemesi gerekir.'
    ],
    clinicalPearlsEn: [
      'Diagnostic camouflaging in verbally fluent adults—frequently women—masks ASD under chronic burnout, social anxiety, or borderline misdiagnoses.',
      'Prompt recognition and benzodiazepine/ECT treatment of autistic catatonia restores lifelong functioning.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Otizm Spektrum Bozukluğu (Epilepsi / Katatoni Belirteçleri) · ICD-11: 6A02',
    icdDsmFramingEn: 'DSM-5-TR: Autism Spectrum Disorder (with Epilepsy / Catatonia Specifiers) · ICD-11: 6A02',
    references: [
      'NICE Guideline CG142 / CG170 — Autism spectrum disorder in adults and under-19s',
      'Wing L & Shah A — Catatonia in autistic spectrum disorders (British Journal of Psychiatry)'
    ],
    crossLinks: [
      { labelTr: 'Katatoni Muayene İlkeleri', labelEn: 'Catatonia Motor Exam', portal: 'neuropsychiatry', targetId: 'np-j7' },
      { labelTr: 'Klinik Genetik & CMA', labelEn: 'Clinical Genetics & CMA', portal: 'neuropsychiatry', targetId: 'np-h8' }
    ]
  },
  {
    id: 'np-h5',
    categoryId: 'H',
    code: 'H.05',
    trSlug: 'eriskin-dehb-frontostriatal-serebellar-aglar',
    enSlug: 'adult-adhd-frontostriatal-cerebellar-networks',
    titleTr: 'Erişkin DEHB’de Frontostriatal-Serebellar Ağlar ve Ayırıcı Nöropsikiyatri',
    titleEn: 'Adult ADHD: Frontostriatal-Cerebellar Networks & Differential Diagnosis',
    subtitleTr: 'Yürütücü işlev, varsayılan mod ağı (DMN) girişimi, uyku/tiroid/epilepsi taklitleri ve kardiyovasküler güvenlik',
    subtitleEn: 'Executive networks, DMN interference, medical/sleep mimics, and stimulant cardiovascular precautions',
    summaryTr:
      'Erişkin Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB), çocukluk çağı başlangıçlı (<12 yaş) dikkatsizlik, zaman körlüğü, yürütücü düzensizlik ve duygusal disregülasyon örüntüsünün erişkinlikte sürmesidir. Nöropsikiyatrik açıdan kritik nokta, erişkinde yeni başlayan dikkat dağınıklığının tek başına DEHB anlamına gelmemesi; uyku apnesi, hipotiroidi, fokal nöbet, depresyon veya başlangıçtaki bilişsel bozuklukların mutlaka dışlanmasıdır.',
    summaryEn:
      'Adult ADHD reflects persistent childhood-onset (<12 years) dysregulation across executive attention, working memory, time estimation, and emotional regulation. Crucially, new-onset attention complaints in adulthood are NOT adult ADHD without documented developmental continuity—clinicians must rule out sleep apnea, thyroid disease, mood disorders, absence/focal epilepsy, or early neurodegeneration.',
    neurobiologyTr:
      'Dorsolateral prefrontal korteks, dorsal anterior singulat, kaudat/striatum ve serebellum arasındaki katekolaminerjik (dopamin D1 ve noradrenalin alfa-2A) modülasyon farklılıkları ve görev sırasında Varsayılan Mod Ağının (DMN) yeterince baskılanamaması.',
    neurobiologyEn:
      'Catecholaminergic (prefrontal D1 and alpha-2A) dysregulation across fronto-striato-cerebellar circuits paired with impaired task-positive suppression of the Default Mode Network (DMN).',
    clinicalFeaturesTr: [
      'Motor hiperaktivite erişkinde yerini içsel huzursuzluğa, konuşmayı bölme/sabırsızlığa ve zihinsel sıçramalara bırakır.',
      'Yürütücü disfonksiyon: Erteleme, önceliklendirememe, çalışma belleği boşlukları ve duygusal labilite.',
      'Komorbidite kuralı: Erişkin DEHB hastalarının çoğunda en az bir ek tanı (anksiyete, depresyon, sirkadiyen gecikmiş uyku fazı, madde kullanımı) bulunur.'
    ],
    clinicalFeaturesEn: [
      'Overt motor restlessness shifts into internal restlessness, cognitive pacing, time blindness, and task-initiation paralysis.',
      'Prominent emotional impulsivity and rejection sensitivity alongside executive disorganization.',
      'High comorbidity with delayed sleep-wake phase, anxiety, depression, and substance use.'
    ],
    differentialDiagnosisTr: [
      'Uyku apnesi (OSA), sirkadiyen uyku bozukluğu ve kronik uyku borcu',
      'Bipolar bozukluk (epizodik azalmış uyku ihtiyacı ve grandiyozite vs DEHB’de kronik sürekli seyir)',
      'Subklinik absans/temporal nöbetler, tiroid/demir eksikliği, kronik esrar kullanımı ve erken FCD/demans'
    ],
    differentialDiagnosisEn: [
      'Obstructive sleep apnea, delayed sleep-wake phase, or chronic sleep restriction',
      'Bipolar disorder (episodic vs lifelong non-episodic baseline)',
      'Absence/focal seizures, hypothyroidism, iron deficiency, cannabis misuse, or functional cognitive disorder'
    ],
    workupAndBiomarkersTr: [
      'Çocukluk çağı (<12 yaş) belirtilerinin aile/karne/öykü ile doğrulanması; nöropsikolojik testler tek başına DEHB tanısı koymaz veya dışlamaz!',
      'Stimülan öncesi nabız, kan basıncı, kişisel/ailevi erken ani kardiyak ölüm veya yapısal kalp hastalığı taraması (gerektiğinde EKG/kardiyoloji).'
    ],
    workupAndBiomarkersEn: [
      'Verify childhood (<12 years) onset via collateral history; note that isolated computerized continuous performance tests neither establish nor exclude ADHD alone.',
      'Pre-stimulant cardiovascular baseline: blood pressure, heart rate, syncope/palpitation history, and family sudden cardiac death screen.'
    ],
    redFlagsTr: [
      'Yüksek tansiyon, kardiyomiyopati, hipertiroidi veya kontrolsüz psikoz/mani aktifken stimülan başlatılmamalıdır.',
      'Erişkinde stimülan suistimali/diversion riski ve bipolar hastada manik kayma riski izlenmelidir.'
    ],
    redFlagsEn: [
      'Evaluate arrhythmias, severe hypertension, hyperthyroidism, or active mania/psychosis before initiating stimulants.',
      'Monitor for stimulant misuse/diversion or affective destabilization in bipolar spectrum comorbidity (stabilize mood first).'
    ],
    managementHierarchyTr: [
      'Birinci basamak erişkin farmakoterapi (NICE NG87): Uzun salımlı metilfenidat veya lisdeksamfetamin (ülke erişimine göre) + DEHB odaklı BDT / yürütücü koçluk.',
      'Stimülan dışı seçenekler: Atomoksetin (madde kullanım öyküsü veya yoğun anksiyetede pratik; karaciğer ve ortostaz/QTc izlemi) veya guanfasin/klonidin (özellikle tik/hiperuyarılma eşliğinde).',
      'Eşlik eden gecikmiş uyku fazı için sabah ışığı ve erken akşam düşük doz melatonin.'
    ],
    managementHierarchyEn: [
      'First-line adult pharmacotherapy (NICE NG87): Long-acting methylphenidate or lisdexamfetamine alongside ADHD-adapted CBT.',
      'Non-stimulants (atomoxetine, guanfacine/clonidine, or cautious bupropion) when stimulants are contraindicated, poorly tolerated, or substance misuse risk is high.',
      'Address circadian misalignment concurrently with morning light and timed low-dose melatonin.'
    ],
    clinicalPearlsTr: [
      'Yüksek zekalı erişkinlerde okul yılları telafi edildiği için belirtiler üniversite/iş yükü artana kadar fark edilmeyebilir — ama geriye dönük incelemede çaba ve içsel kaos erken yaştan beri vardır.',
      'Obstrüktif uyku apnesi olan hastaya stimülan vermek dikkat sorununu geçici maskelerken kardiyovasküler yükü artırır; önce apneyi tedavi et.'
    ],
    clinicalPearlsEn: [
      'High cognitive reserve may delay impairment until adult executive demands surge, yet subtle childhood patterns remain detectable on structured inquiry.',
      'Treating underlying sleep apnea or circadian delay often resolves "adult-onset ADHD" mimics.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Dikkat Eksikliği / Hiperaktivite Bozukluğu (Erişkin) · ICD-11: 6A05',
    icdDsmFramingEn: 'DSM-5-TR: Attention-Deficit/Hyperactivity Disorder (Adult Presentation) · ICD-11: 6A05',
    references: [
      'NICE Guideline NG87 — Attention deficit hyperactivity disorder: diagnosis and management',
      'Faraone SV et al. — The World Federation of ADHD International Consensus Statement (Neuroscience & Biobehavioral Reviews)'
    ],
    crossLinks: [
      { labelTr: 'DEHB Klinik Monografı', labelEn: 'ADHD Clinical Guide', portal: 'professional', section: 'disorders', targetId: 'adhd' },
      { labelTr: 'Metilfenidat Monografı', labelEn: 'Methylphenidate Monograph', portal: 'professional', section: 'treatments', targetId: 'methylphenidate' }
    ]
  },
  {
    id: 'np-h6',
    categoryId: 'H',
    code: 'H.06',
    trSlug: 'tuberoskleroz-tand-ve-norofibromatozis-tip-1',
    enSlug: 'tuberous-sclerosis-tand-and-nf1-neuropsychiatry',
    titleTr: 'Tuberoskleroz Kompleksi (TAND) ve Nörofibromatozis Tip 1 (NF1)',
    titleEn: 'Tuberous Sclerosis Complex (TAND) & Neurofibromatosis Type 1 (NF1)',
    subtitleTr: 'mTOR yolağı, infantil spazmlar, TAND taraması ve NF1 bilişsel/duygudurum yükü',
    subtitleEn: 'mTOR pathway dysregulation, TAND neuropsychiatric checklist, and NF1 cognitive/ADHD burden',
    summaryTr:
      'Tuberoskleroz Kompleksi (TSC1/TSC2 mutasyonları -> mTORC1 aşırı aktivasyonu) ve Nörofibromatozis Tip 1 (NF1 -> Ras/MAPK aşırı aktivasyonu), nörokutanöz sendromların iki ana prototipidir. TSC’de "TSC-İlişkili Nöropsikiyatrik Bozukluklar" (TAND: OSB, DEHB, anksiyete, saldırganlık, uyku ve öğrenme güçlükleri) nöbetler kadar yaşam kalitesini belirler; NF1’de ise yüksek DEHB (%30–50), görsel-mekansal öğrenme güçlüğü ve depresyon yükü görülür.',
    summaryEn:
      'Tuberous Sclerosis Complex (TSC1/TSC2 driving mTORC1 hyperactivation) and Neurofibromatosis Type 1 (NF1 driving Ras/MAPK signaling) are prototypical neurocutaneous syndromes with high neuropsychiatric burden. In TSC, TSC-Associated Neuropsychiatric Disorders (TAND—ASD, ADHD, aggression, anxiety, sleep disruption) impact daily quality of life as heavily as epilepsy, while NF1 carries 30–50% rates of ADHD, visuospatial learning challenges, and depression.',
    neurobiologyTr:
      'TSC’de hamartin/tuberin kaybına bağlı mTORC1 hiperaktivasyonu (kortikal tuberler, SEGA tümörleri, otizm/epileptogenez); NF1’de ise nörofibromin eksikliğinin yol açtığı Ras-ERK artışı ve GABAerjik hipokampal/striatal inhibisyon değişikliği.',
    neurobiologyEn:
      'Loss of TSC1/TSC2 complex disinhibits mTORC1, generating cortical tubers, subependymal giant cell astrocytomas (SEGAs), and aberrant synaptogenesis; NF1 deficiency increases Ras/MAPK activity and impairs GABAergic hippocampal/prefrontal plasticity.',
    clinicalFeaturesTr: [
      'TSC / TAND: İnfantil spazmlar ve dirençli fokal epilepsi; çocukluk/erişkinde OSB (%40–50), dürtüsel öfke nöbetleri, OKB benzeri katılık ve anksiyete; dermatolojide hipomelanotik maküller ("ash-leaf"), yüz anjiyofibromları ve Shagreen yaması.',
      'NF1: >=6 sütlü kahve lekesi (cafe-au-lait), koltuk altı/kasık çillenmesi, Lisch nodülleri ve nörofibromlar; yüksek DEHB, yürütücü/vizyospasyal öğrenme güçlüğü ve yetişkinde artmış depresyon/ağrı yükü.'
    ],
    clinicalFeaturesEn: [
      'TSC/TAND: infantile spasms or focal epilepsy alongside ~40–50% ASD, severe tantrums/aggression, anxiety, and sleep disorders; cutaneous ash-leaf macules and facial angiofibromas.',
      'NF1: cafe-au-lait macules, axillary freckling, neurofibromas, high prevalence of ADHD, visuospatial learning impairment, and adult mood/chronic pain distress.'
    ],
    differentialDiagnosisTr: [
      'İdiyopatik OSB/DEHB (cilt muayenesi yapılmazsa nörokutanöz sendromlar atlanır!)',
      'TSC’de yeni baş ağrısı/kusma/kişilik değişimi için SEGA (subependimal dev hücreli astrositom) hidrosefalisi',
      'NF1’de optik yolak gliomu veya feokromositoma (ani panik/hipertansiyon atakları!)'
    ],
    differentialDiagnosisEn: [
      'Idiopathic ASD or ADHD (missed if skin and Wood’s lamp exam are omitted)',
      'Obstructive hydrocephalus from SEGA tumor in TSC causing acute behavioral deterioration',
      'Pheochromocytoma in NF1 masquerading as severe panic attacks with paroxysmal hypertension'
    ],
    workupAndBiomarkersTr: [
      'Kapsamlı deri muayenesi (TSC’de Wood lambası dahil), aile öyküsü ve TAND kontrol listesi ile yıllık nöropsikiyatrik tarama',
      'TSC’de beyin MRI (SEGA ve kortikal tuber takibi) ve böbrek anjiyomiyolipom/kardiyak rabdomiyom izlemi; NF1’de kan basıncı ve görme takibi'
    ],
    workupAndBiomarkersEn: [
      'Full cutaneous inspection (including Wood lamp for ash-leaf macules), annual TAND domain screening in TSC, and regular BP/vision checks in NF1.',
      'Brain MRI surveillance for SEGA in TSC and selective neuroimaging if new focal/headache signs emerge in NF1.'
    ],
    redFlagsTr: [
      'TSC’li hastada yeni gelişen sabah baş ağrısı, letarji, görme bulanıklığı veya davranış gerilemesi SEGA kaynaklı akut hidrosefaliyi gösterebilir.',
      'NF1 hastasında şiddetli çarpıntılı "panik ataklar" + dirençli hipertansiyon feokromositoma açısından idrar/plazma metanefrin testi gerektirir!'
    ],
    redFlagsEn: [
      'New morning headache, lethargy, or behavioral regression in TSC demands urgent MRI to exclude SEGA-related obstructive hydrocephalus.',
      'Paroxysmal "panic attacks" with hypertension in NF1 warrant biochemical screening for pheochromocytoma (plasma/urine metanephrines).'
    ],
    managementHierarchyTr: [
      'TSC: Erken infantil spazm kontrolü (vigabatrin — retina izlemiyle) uzun dönem biliş ve OSB sonuçlarını belirgin iyileştirir; SEGA ve dirençli fokal nöbetlerde mTOR inhibitörü (everolimus) nörolojiyle değerlendirilir (ancak izole TAND için tek başına mucizevi çözüm değildir); davranışsal destek + hedefli psikotrop.',
      'NF1: DEHB’de standart metilfenidat/atomoksetin güvenli ve etkilidir; kronik ağrı ve görünür nörofibromlara bağlı depresyon/sosyal kaygıda BDT ve SSRI/SNRI.'
    ],
    managementHierarchyEn: [
      'TSC: Rapid early control of infantile spasms improves neurodevelopmental trajectory; mTOR inhibitors (everolimus) target SEGA and refractory epilepsy while TAND symptoms require individualized behavioral therapy and targeted psychotropics.',
      'NF1: Standard ADHD pharmacotherapy (methylphenidate, atomoxetine) and CBT/antidepressants for mood/pain comorbidities.'
    ],
    clinicalPearlsTr: [
      'Psikiyatri polikliniğinde dirençli nöbet + otizm + yüz sivilcesi sanılan anjiyofibromlar TSC’yi ele verir.',
      'NF1 hastalarının bir kısmında "T2 parlak noktaları" (UBOs — tanımlanamayan parlak nesneler) MRI’da görülür; tümör değildir ve biyopsi gerektirmez.'
    ],
    clinicalPearlsEn: [
      'Facial angiofibromas in TSC are frequently mistaken for refractory acne vulgaris.',
      'Unidentified bright objects (UBOs) on T2 MRI in pediatric NF1 are benign vacuolar myelin changes, not tumors.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Nörokutanöz Sendromlara Bağlı Nörogelişimsel & Psikiyatrik Bozukluklar · ICD-11: LD2D.1 / LD2D.2',
    icdDsmFramingEn: 'DSM-5-TR: Neuropsychiatric Syndromes in TSC (TAND) & NF1 · ICD-11: LD2D.1 / LD2D.2',
    references: [
      'de Vries PJ et al. — TSC-Associated Neuropsychiatric Disorders (TAND) International Consensus Guidelines (Pediatric Neurology)',
      'Northrop H et al. — Updated International Tuberous Sclerosis Complex Diagnostic Criteria and Surveillance'
    ],
    crossLinks: [
      { labelTr: 'OSB & Epilepsi', labelEn: 'ASD & Epilepsy Risk', portal: 'neuropsychiatry', targetId: 'np-h4' },
      { labelTr: 'Erişkin DEHB Ağları', labelEn: 'Adult ADHD Networks', portal: 'neuropsychiatry', targetId: 'np-h5' }
    ]
  },
  {
    id: 'np-h7',
    categoryId: 'H',
    code: 'H.07',
    trSlug: 'klinefelter-ve-turner-cinsiyet-kromozomu-anoploidileri',
    enSlug: 'klinefelter-turner-sex-chromosome-aneuploidy-profiles',
    titleTr: 'Klinefelter (47,XXY) ve Turner (45,X) Sendromlarının Nörokognitif Profilleri',
    titleEn: 'Klinefelter (47,XXY) & Turner (45,X) Sex-Chromosome Aneuploidy Profiles',
    subtitleTr: 'Sözel vs görsel-mekansal ayrışmalar, sosyal biliş, hormon replasmanının ruh hali üzerine etkileri',
    subtitleEn: 'Verbal vs. visuospatial splits, social cognition, and psychiatric effects of hormone replacement',
    summaryTr:
      'Cinsiyet kromozomu anöploidileri olan Klinefelter sendromu (47,XXY) ve Turner sendromu (45,X), genel zekâ çoğunlukla normal aralıkta olmasına karşın oldukça özgün bilişsel profiller (47,XXY’de sözel ifade ve yürütücü işlev güçlüğü; 45,X’te korunmuş sözel zekâya karşın belirgin görsel-mekansal ve sayısal zorluk), sosyal anksiyete, DEHB özellikleri ve yüksek duygudurum duyarlılığı gösterir.',
    summaryEn:
      'Sex-chromosome aneuploidies—Klinefelter syndrome (47,XXY) and Turner syndrome (45,X)—frequently maintain overall intellectual ability within the average range yet display highly characteristic cognitive splits: verbal/executive weaknesses in 47,XXY versus preserved verbal IQ with marked visuospatial, mathematical, and social-cognition deficits in 45,X.',
    neurobiologyTr:
      'X kromozomundan X-inaktivasyonundan kaçan psödo-otozomal genlerin (ör. SHOX ve nöroplastisite genleri) doz fazlalığı (47,XXY) veya haplo-yetersizliği (45,X) ile gelişimsel gonadal steroid eksikliğinin beyin olgunlaşması üzerindeki etkisi.',
    neurobiologyEn:
      'Gene-dosage excess (47,XXY) or haploinsufficiency (45,X) of X-linked escapee/pseudoautosomal genes coupled with developmental hypogonadism affecting white-matter and amygdala-prefrontal maturation.',
    clinicalFeaturesTr: [
      'Klinefelter (47,XXY): Utangaçlık, sosyal anksiyete, ifade edici dil/okuma güçlüğü, yürütücü yavaşlama, depresyon ve şizofreni spektrumu belirtilerinde hafif-orta artış; fiziksel olarak uzun boy, küçük testisler ve hipogonadizm (birçok erkek yetişkine dek tanı almaz!).',
      'Turner (45,X): Sözel zekâ güçlü, ancak harita/yön bulma, geometri, yüz ifadesi tanıma ve dikkat esnekliğinde belirgin zorluk; yüksek sosyal kaygı, DEHB ve özgüven/infertilite yası.',
      'Her iki grupta da erken tanı ve doğru zamanlı hormonal destek psikososyal uyumu iyileştirir.'
    ],
    clinicalFeaturesEn: [
      'Klinefelter (47,XXY): expressive language/dyslexia history, executive slowing, social anxiety, elevated depression and psychosis vulnerability; adult hypogonadism often undiagnosed until infertility or psychiatric evaluation.',
      'Turner (45,X): strong verbal abilities alongside pronounced visuospatial, mathematical, facial-emotion recognition, and attention-shifting difficulties; elevated ADHD and social anxiety.',
      'Endocrine-psychiatric interplay: unmanaged hypogonadism amplifies fatigue, dysphoria, and low bone density.'
    ],
    differentialDiagnosisTr: [
      'İdiyopatik sosyal anksiyete, DEHB veya OSB',
      'Frajil X sendromu (öğrenme güçlüğü eşlik eden erkeklerde)',
      'Somatik/endokrin hipogonadizm nedenleri'
    ],
    differentialDiagnosisEn: [
      'Idiopathic social anxiety, ADHD, or ASD',
      'Fragile X syndrome or other X-linked traits',
      'Secondary pituitary hypogonadism'
    ],
    workupAndBiomarkersTr: [
      'Karyotip analizi (veya CMA — özellikle mozaik formlarda karyotip daha hassastır!)',
      'Endokrin panel: LH, FSH (yüksek — hipergonadotropik hipogonadizm!), testosteron / östradiol, tiroid (Turner’da otoimmün tiroidit ve çölyak sıktır!) ve Turner’da kardiyak aort koarktasyonu/biküspit aort kapağı kontrolü.'
    ],
    workupAndBiomarkersEn: [
      'Karyotype analysis (preferred when suspecting mosaicism alongside CMA).',
      'Endocrine/systemic workup: LH/FSH (hypergonadotropic hypogonadism), testosterone/estradiol, thyroid screening (high autoimmune risk in Turner), and cardiac imaging in Turner.'
    ],
    redFlagsTr: [
      'Testosteron replasmanı başlatılırken aşırı yüksek dozlardan kaynaklı irritabilite/agresyon ve polisitemi izlenmelidir.',
      'Turner sendromlu hastada ani göğüs/sırt ağrısı aort diseksiyonu riski açısından acil tıbbi müdahale gerektirir.'
    ],
    redFlagsEn: [
      'Monitor mood, irritability, and hematocrit when titrating testosterone replacement in 47,XXY.',
      'Acute chest or back pain in Turner syndrome warrants immediate emergency evaluation for aortic dissection.'
    ],
    managementHierarchyTr: [
      'Endokrinoloji iş birliğiyle yaşa uygun testosteron (47,XXY) veya östrojen/progestin (45,X) replasmanı.',
      'Eğitsel ve nörokognitif destek: Klinefelter’da dil/okuma ve sosyal beceri eğitimi; Turner’da görsel-mekansal telafi stratejileri.',
      'Psikiyatrik komorbiditede (anksiyete, depresyon, DEHB) standart BDT, SSRI veya DEHB farmakoterapisi.'
    ],
    managementHierarchyEn: [
      'Coordinated endocrinology replacement (testosterone in 47,XXY; physiologic estrogen/progestin in 45,X).',
      'Targeted neurocognitive accommodations (speech/literacy in 47,XXY; visuospatial/math scaffolding in 45,X).',
      'Standard evidence-based CBT, SSRIs, or ADHD therapies for comorbid mood, anxiety, or attention deficits.'
    ],
    clinicalPearlsTr: [
      'Erişkin psikiyatride depresyon, sosyal çekilme ve yorgunlukla başvuran, öyküsünde infertilite veya çocuklukta konuşma güçlüğü olan uzun boylu erkek hastada Klinefelter akla gelmelidir.',
      'Turner kız çocuklarının güçlü konuşma becerileri yüzünden görsel-mekansal ve matematik zorlukları sıklıkla "tembellik" sanılır.'
    ],
    clinicalPearlsEn: [
      'Consider karyotyping tall, hypogonadal adult males presenting with refractory fatigue, depression, and social withdrawal.',
      'In Turner syndrome, articulate verbal fluency often masks severe visuospatial and executive vulnerabilities at school.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Cinsiyet Kromozomu Anöploidilerine Bağlı Nörogelişimsel Profil · ICD-11: LD50.0 / LD50.3',
    icdDsmFramingEn: 'DSM-5-TR: Neurocognitive & Psychiatric Profiles in 47,XXY & 45,X · ICD-11: LD50.0 / LD50.3',
    references: [
      'Gravholt CH et al. — Clinical practice guidelines for the care of girls and women with Turner syndrome (European Journal of Endocrinology)',
      'Bonomi M et al. — Klinefelter syndrome (KS): genetics, clinical phenotype and hypogonadism'
    ],
    crossLinks: [
      { labelTr: 'Klinik Genetik & CMA', labelEn: 'Clinical Genetics & Microarray', portal: 'neuropsychiatry', targetId: 'np-h8' },
      { labelTr: 'LabAtlas: Endokrin', labelEn: 'LabAtlas: Endocrine Panel', portal: 'lab_atlas' }
    ]
  },
  {
    id: 'np-h8',
    categoryId: 'H',
    code: 'H.08',
    trSlug: 'psikiyatride-klinik-genetik-ve-cma-endikasyonlari',
    enSlug: 'clinical-genetics-and-chromosomal-microarray-in-psychiatry',
    titleTr: 'Psikiyatride Klinik Genetik ve Kromozomal Mikroarray (CMA) Endikasyonları',
    titleEn: 'Clinical Genetics & Chromosomal Microarray Indications in Psychiatry',
    subtitleTr: 'Ne zaman genetik test istenir? CMA vs ekzom vs poligenik risk skorlarının klinik sınırları',
    subtitleEn: 'Evidence-based CMA/WES testing triggers and why polygenic risk scores are not clinical diagnostics',
    summaryTr:
      'Psikiyatrik bozuklukların çoğu poligenik mimari taşır; ancak zihinsel yetersizlik, otizm spektrum bozukluğu, konjenital anomaliler, epilepsi veya tedaviye dirençli erken başlangıçlı psikoz varlığında patojenik kopya sayısı varyantları (CNV) ve tek gen mutasyonları anlamlı oranda saptanır. Kromozomal mikroarray (CMA) bu olgularda temel birinci basamak genetik testtir; buna karşılık ticari poligenik risk skorlarının (PRS) bireysel tanı koyma gücü halen klinik pratik için yetersizdir.',
    summaryEn:
      'While most psychiatric disorders reflect polygenic liability, pathogenic copy-number variants (CNVs) and monogenic variants account for a clinically actionable minority when psychiatric illness co-occurs with intellectual disability, ASD, congenital anomalies, dysmorphism, or early/treatment-resistant psychosis. Chromosomal microarray (CMA) is the primary test for CNV detection, whereas commercial psychiatric polygenic risk scores (PRS) remain unvalidated for routine individual diagnosis.',
    neurobiologyTr:
      '22q11.2, 16p11.2, 15q13.3, 3q29 ve 1q21.1 gibi nadir büyük etkili CNV’ler ile sinaptik gelişimi bozan de novo tek gen varyantlarının yüksek penetranslı beyin ağı etkileri.',
    neurobiologyEn:
      'High-penetrance genomic rearrangements (e.g., 22q11.2, 16p11.2, 15q13.3, 3q29, 1q21.1) and rare de novo single-gene loss-of-function variants disrupting cortical synaptogenesis.',
    clinicalFeaturesTr: [
      'Yüksek verimli test endikasyonları: Açıklanamayan OSB/zihinsel yetersizlik, birden fazla doğumsal anomali (kalp/damak/böbrek), dismorfik bulgular, erken başlangıçlı psikoz + epilepsi veya nörolojik regresyon.',
      'Kısıtlılıklar: CMA dengeli translokasyonları ve Frajil X/Huntington gibi üçlü tekrar genişlemelerini ya da nokta mutasyonlarını GÖSTERMEZ.',
      'Poligenik Risk Skorları (PRS): Popülasyon araştırmalarında değerlidir; ancak klinik birey düzeyinde düşük prediktif değer ve popülasyonlar arası yanlılık nedeniyle tanı veya embriyo seçimi için önerilmez (ISPG uzlaşısı).'
    ],
    clinicalFeaturesEn: [
      'High-yield clinical triggers: unexplained ASD/intellectual disability, congenital malformations, dysmorphism, or psychosis paired with seizures, developmental delay, or severe medical comorbidity.',
      'Technical blind spots: CMA misses triplet-repeat expansions (Fragile X, HD), balanced rearrangements, and single-nucleotide variants (requiring WES/WGS or specific PCR).',
      'Polygenic Risk Scores (PRS): International Society of Psychiatric Genetics (ISPG) cautions against using PRS alone for individual clinical diagnosis or reproductive screening.'
    ],
    differentialDiagnosisTr: [
      'Patojenik CNV vs Belirsiz Öneme Sahip Varyant (VUS — aşırı yorumlanmamalıdır!)',
      'Kazanılmış otoimmün/metabolik/teratojenik (fetal alkol spektrumu) nedenler',
      'Tek gen sendromları (tüm ekzom dizileme — WES gerektirenler)'
    ],
    differentialDiagnosisEn: [
      'Pathogenic CNV vs Variant of Uncertain Significance (VUS—must not be over-interpreted as causal)',
      'Non-genetic congenital causes (fetal alcohol spectrum, TORCH infections, perinatal hypoxia)',
      'Single-gene disorders requiring exome/genome sequencing when CMA is negative'
    ],
    workupAndBiomarkersTr: [
      'Birinci basamak: OSB/ZY/dismorfi/çoklu sistem psikiyatrisinde CMA (+ erkek/gelişimsel gecikmede FMR1 CGG testi); CMA negatif ve sendromik şüphe yüksekse Tüm Ekzom Dizileme (WES).',
      'Farmakogenetik paneller (CYP2C19/CYP2D6 — CPIC): Özellikle SSRI/antipsikotik direnci veya aşırı yan etkide yardımcı olabilir, ancak tanı koymaz ve yalnızca doğrulanmış farmakokinetik genlere bakmalıdır.'
    ],
    workupAndBiomarkersEn: [
      'First-tier workup in syndromic ASD/ID/psychosis: Chromosomal Microarray (CMA) + FMR1 CGG repeat assay; escalate to Whole Exome Sequencing (WES) if suspicion persists.',
      'Pharmacogenomic testing (CPIC CYP2D6/CYP2C19): informs drug metabolism/dosing in selected intolerance/non-response cases—not diagnostic.'
    ],
    redFlagsTr: [
      'VUS (önemi belirsiz varyant) sonucunu hastaya "kesin genetik neden bulundu" şeklinde sunmak ciddi kaygı yaratır.',
      'Doğrudan tüketiciye satılan (DTC) psikiyatrik genetik testlerin doğrulanmamış algoritma önerilerine dayanarak etkili ilaçları kesmek tehlikelidir.'
    ],
    redFlagsEn: [
      'Never present a Variant of Uncertain Significance (VUS) as a definitive psychiatric diagnosis.',
      'Do not discontinue effective psychotropics based solely on unvalidated commercial "combinatorial" pharmacogenomic traffic-light charts.'
    ],
    managementHierarchyTr: [
      'Klinik genetik uzmanı ile ortak pre-test ve post-test danışmanlığı (sistemik taramalar, aile aktarımı ve gizlilik).',
      'Patojenik bir CNV saptandığında (ör. 22q11.2, 16p11.2) eşlik eden kardiyak, renal, endokrin ve nöbet risklerinin ömür boyu izlem planına alınması.'
    ],
    managementHierarchyEn: [
      'Partner with clinical genetics for pre- and post-test counseling, systemic surveillance, and reproductive risk education.',
      'When an actionable CNV is identified, trigger organ-specific medical monitoring (cardiac, calcium/endocrine, seizure screening) alongside tailored psychiatric care.'
    ],
    clinicalPearlsTr: [
      '"Birleşik genetik raporların" çoğunda psikotrop seçimi için kanıtlanmış klinik faydası olan yalnızca CYP2D6 ve CYP2C19 (ve antiepileptik/SJS için HLA-B*15:02 / HLA-A*31:01) mevcuttur; serotonerjik/dopaminerjik reseptör genleri (SLC6A4, HTR2A) rutin karar için yeterli kanıta sahip değildir (CPIC).',
      'Klinik şüphesi güçlü olgularda pozitif CMA sonucu hastada suçluluk duygusunu azaltıp sistemik takibi başlatır.'
    ],
    clinicalPearlsEn: [
      'Under CPIC guidelines, CYP2D6 and CYP2C19 (plus HLA-B*15:02/A*31:01 for carbamazepine) hold actionable clinical evidence; SLC6A4 or HTR2A polymorphisms do not justify withholding standard antidepressants.',
      'ISPG supports targeted genetic testing in syndromic psychosis, ASD, and intellectual disability.'
    ],
    icdDsmFramingTr: 'DSM-5-TR: Psikiyatride Genetik Değerlendirme ve Danışmanlık İlkeleri · ICD-11: LD44 / QA1Y',
    icdDsmFramingEn: 'DSM-5-TR: Clinical Genetics & Genomic Testing Framework in Psychiatry · ICD-11: LD44 / QA1Y',
    references: [
      'International Society of Psychiatric Genetics (ISPG) — Genetic Testing Statement for Psychiatric Disorders',
      'CPIC Guideline for CYP2D6, CYP2C19, and Antidepressant/Antipsychotic Prescribing'
    ],
    crossLinks: [
      { labelTr: '22q11.2 Delesyon Sendromu', labelEn: '22q11.2 Deletion Syndrome', portal: 'neuropsychiatry', targetId: 'np-h1' },
      { labelTr: 'Araştırmalar (CPIC)', labelEn: 'Research & CPIC Appraisal', portal: 'research' }
    ]
  }
];
