export type NeuroscienceDomain =
  | 'circuits_networks'
  | 'neurotransmitters'
  | 'plasticity_learning'
  | 'stress_immune_circadian'
  | 'computational_psychiatry'
  | 'biomarker_limits';

export type NeuroscienceEvidenceLevel =
  | 'established_neurobiology'
  | 'correlational_neuroimaging'
  | 'animal_translational'
  | 'computational_model';

export interface NeuroscienceConcept {
  id: string;
  domain: NeuroscienceDomain;
  evidenceLevel: NeuroscienceEvidenceLevel;
  titleTr: string;
  titleEn: string;
  summaryTr: string;
  summaryEn: string;
  clinicalLinkTr: string;
  clinicalLinkEn: string;
  scientificLimitationTr: string;
  scientificLimitationEn: string;
  relatedLabModule?: 'synapse' | 'dopamine' | 'fear' | 'plasticity' | 'circadian';
  references: string[];
}

export const NEUROSCIENCE_DOMAIN_LABELS: Record<
  NeuroscienceDomain,
  { tr: string; en: string }
> = {
  circuits_networks: { tr: 'Beyin Ağları & Devreler', en: 'Brain Circuits & Networks' },
  neurotransmitters: { tr: 'Nörotransmitter Sistemleri', en: 'Neurotransmitter Systems' },
  plasticity_learning: { tr: 'Sinaptik Plastisite & Öğrenme', en: 'Synaptic Plasticity & Learning' },
  stress_immune_circadian: { tr: 'Stres, İmmünite & Sirkadiyen', en: 'Stress, Immune & Circadian' },
  computational_psychiatry: { tr: 'Hesaplamalı Psikiyatri', en: 'Computational Psychiatry' },
  biomarker_limits: { tr: 'Biyobelirteç & Yöntem Sınırları', en: 'Biomarker & Method Limits' }
};

export const NEUROSCIENCE_EVIDENCE_LABELS: Record<
  NeuroscienceEvidenceLevel,
  { tr: string; en: string }
> = {
  established_neurobiology: { tr: 'Yerleşik Nörobiyoloji', en: 'Established Neurobiology' },
  correlational_neuroimaging: { tr: 'Korelasyonel Nörogörüntüleme', en: 'Correlational Neuroimaging' },
  animal_translational: { tr: 'Translasyonel / Hayvan Modeli', en: 'Translational / Preclinical' },
  computational_model: { tr: 'Hesaplamalı Kuram', en: 'Computational Theory' }
};

export const NEUROSCIENCE_CONCEPTS_DATA: NeuroscienceConcept[] = [
  {
    id: 'beyond-chemical-imbalance',
    domain: 'biomarker_limits',
    evidenceLevel: 'established_neurobiology',
    titleTr: '"Basit Kimyasal Dengesizlik" Efsanesinin Ötesinde',
    titleEn: 'Beyond the Simplistic "Chemical Imbalance" Myth',
    summaryTr: 'Depresyon veya şizofreni tek bir molekülün "eksilmesi" ya da "fazlalaşması" değildir; genetik yatkınlık, erken yaşam stresi, nöral ağ bağlantısallığı ve plastisitenin etkileştiği çok düzeyli sistemlerdir.',
    summaryEn: 'Psychiatric conditions are not caused by a simple shortage or excess of one neurotransmitter; they involve dynamic multi-scale interactions across genetics, plasticity, neural circuits, and psychosocial context.',
    clinicalLinkTr: 'SSRI’lar dakikalar içinde sinaptik serotonini artırsa da klinik iyileşmenin 4–6 hafta sürmesi, mekanizmanın doğrudan eksiklik tamamlama değil downstream plastisite yeniden yapılanması olduğunu gösterir.',
    clinicalLinkEn: 'Rapid synaptic serotonin rise vs delayed 4–6 week SSRI recovery proves therapeutic benefit depends on downstream network plasticity rather than simple chemical replacement.',
    scientificLimitationTr: 'Tekil plazma veya BOS serotonin/dopamin ölçümü klinik psikiyatrik tanı koyamaz.',
    scientificLimitationEn: 'Routine blood or CSF monoamine assays have no validated diagnostic sensitivity or specificity.',
    relatedLabModule: 'synapse',
    references: ['Moncrieff et al. Molecular Psychiatry 2022', 'Nestler Neurobiology of Mood']
  },
  {
    id: 'default-mode-network-dmn',
    domain: 'circuits_networks',
    evidenceLevel: 'correlational_neuroimaging',
    titleTr: 'Varsayılan Mod Ağı (DMN) & Ruminasyon',
    titleEn: 'Default Mode Network (DMN) & Self-Referential Rumination',
    summaryTr: 'Medial prefrontal korteks, posterior singulat ve açısal girustan oluşan DMN, dışsal görev yokken içsel benlik değerlendirmesi, otobiyografik bellek ve zihin gezinmesinde aktiftir.',
    summaryEn: 'Comprising medial PFC, posterior cingulate/precuneus, and angular gyrus, the DMN engages during self-referential thought, autobiographical reflection, and mind-wandering.',
    clinicalLinkTr: 'Depresyonda DMN ile subgenual anterior singulat arasındaki aşırı eşleşmenin olumsuz ruminasyonla ilişkili olduğu bildirilmiştir.',
    clinicalLinkEn: 'Hyperconnectivity between DMN nodes and subgenual ACC correlates with repetitive negative self-focused rumination in MDD.',
    scientificLimitationTr: 'fMRI bağlantısallık bulguları grup ortalamalarıdır; bireysel hasta tanısında tek başına karar verici değildir.',
    scientificLimitationEn: 'Group-level rs-fMRI correlations lack diagnostic sensitivity at the single-patient clinical level.',
    references: ['Raichle DMN Review', 'Hamilton et al. Subgenual ACC–DMN']
  },
  {
    id: 'salience-network-triple-model',
    domain: 'circuits_networks',
    evidenceLevel: 'correlational_neuroimaging',
    titleTr: 'Belirginlik Ağı (Salience Network) & Üçlü Ağ Modeli',
    titleEn: 'Salience Network & Triple-Network Switching',
    summaryTr: 'Anterior insula ve dorsal anterior singulat korteks (dACC), içsel DMN modu ile dışsal görev odaklı Merkezi Yürütücü Ağ (CEN) arasında geçiş anahtarı görevi görür.',
    summaryEn: 'Anchored in the anterior insula and dorsal ACC, the Salience Network detects biologically or emotionally relevant stimuli and mediates switching between DMN and Central Executive Network.',
    clinicalLinkTr: 'Menon’un üçlü ağ modeline göre insula kapı işlevi bozulduğunda anksiyete, psikozda aberran belirginlik ve depresyonda görev odaklanma güçlüğü ortaya çıkabilir.',
    clinicalLinkEn: 'Dysfunctional SN switching underpins attentional capture by threat in anxiety, aberrant salience in psychosis, and executive fatigue in depression.',
    scientificLimitationTr: 'Üçlü ağ modeli tanısal bir biyobelirteçten ziyade açıklayıcı sistemik çerçevedir.',
    scientificLimitationEn: 'Serves as a transdiagnostic conceptual framework rather than a validated diagnostic biomarker.',
    references: ['Menon Triple Network Model Trends Cogn Sci']
  },
  {
    id: 'central-executive-network-cen',
    domain: 'circuits_networks',
    evidenceLevel: 'correlational_neuroimaging',
    titleTr: 'Merkezi Yürütücü Ağ (CEN / Frontoparietal Kontrol)',
    titleEn: 'Central Executive Network (Frontoparietal Control)',
    summaryTr: 'Dorsolateral prefrontal korteks (dlPFC) ve posterior parietal korteksi kapsayan CEN; çalışma belleği, dürtü inhibisyonu, bilişsel esneklik ve hedef odaklı dikkati yürütür.',
    summaryEn: 'Spanning dorsolateral PFC and posterior parietal cortex, the CEN sustains working memory, cognitive inhibition, and goal-directed problem solving.',
    clinicalLinkTr: 'Sol dlPFC hedefleyen rTMS protokolleri, deprese prefrontal yürütücü kontrolü yukarıdan aşağıya güçlendirmeyi amaçlar.',
    clinicalLinkEn: 'High-frequency rTMS over left dlPFC targets frontoparietal cognitive control and downstream subgenual ACC connectivity.',
    scientificLimitationTr: 'Prefrontal hipoaktivite yorgunluk, uyku yoksunluğu veya ilaç etkileriyle de oluşabilir; özgül değildir.',
    scientificLimitationEn: 'Reduced dlPFC activation occurs non-specifically across sleep loss, severe pain, and multiple diagnoses.',
    references: ['Fox et al. dlPFC–sgACC rTMS Connectivity', 'CANMAT Neuromodulation']
  },
  {
    id: 'cortico-striato-thalamo-cstc',
    domain: 'circuits_networks',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Kortiko-Striato-Talamo-Kortikal (CSTC) Döngüler',
    titleEn: 'Cortico-Striato-Thalamo-Cortical (CSTC) Loops',
    summaryTr: 'Orbitofrontal korteks–kaudat/striatum–talamus geri besleme devreleri alışkanlık seçimi, hata saptama ve dürtü filtrelemesini yürütür.',
    summaryEn: 'Parallel direct/indirect frontal–basal ganglia–thalamic loops gate action selection, error monitoring, and habit suppression.',
    clinicalLinkTr: 'OKB’de orbitofrontal–kaudat hata devresinin kapanmaması "tehlike tam bitmedi" alarmını sürdürürken, tik bozukluklarında motor döngü baskılanması zorlaşır.',
    clinicalLinkEn: 'Hyperactive orbitofrontal–caudate error signaling contributes to OCD doubt, whereas sensorimotor loop gating dysfunction relates to Tourette tics.',
    scientificLimitationTr: 'CSTC devre hiperaktivitesi tek başına genetik veya çevresel kök nedeni açıklamaz.',
    scientificLimitationEn: 'Describes circuit maintenance rather than ultimate developmental etiology.',
    references: ['Graybiel & Rauch CSTC OCD Model', 'Stahl Essential Psychopharmacology']
  },
  {
    id: 'amygdala-vmpfc-fear-circuitry',
    domain: 'circuits_networks',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Amigdala–vmPFC Korku & Sönümleme Devresi',
    titleEn: 'Amygdala–vmPFC Fear Extinction Circuitry',
    summaryTr: 'Bazolateral/santral amigdala tehdit öğrenimini başlatırken, ventromedial prefrontal korteks (vmPFC) ve hipokampus "artık güvendesin" sönümleme (extinction) öğrenimini kodlar.',
    summaryEn: 'The amygdala drives threat conditioning, while the vmPFC and hippocampus encode context-dependent extinction learning ("safety in this environment").',
    clinicalLinkTr: 'TSSB ve fobilerde maruziyet terapisi korku izini silmez; vmPFC’nin amigdalayı baskılayan yeni güvenlik anısı yazmasını güçlendirir.',
    clinicalLinkEn: 'Exposure therapy does not erase threat memories—it builds competing vmPFC inhibitory extinction traces.',
    scientificLimitationTr: 'Kemirgen korku koşullama modelleri insan karmaşık travmasını (utanç, anlam) tam temsil etmez.',
    scientificLimitationEn: 'Preclinical auditory fear conditioning simplifies human traumatic meaning and social threat.',
    relatedLabModule: 'fear',
    references: ['Milad & Quirk Extinction Circuitry', 'LeDoux Threat Processing']
  },
  {
    id: 'mesolimbic-mesocortical-dopamine',
    domain: 'neurotransmitters',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Mezolimbik, Mezo-kortikal & Nigrostriatal Dopamin Yolları',
    titleEn: 'Four Core Dopaminergic Pathways & Antipsychotic Balance',
    summaryTr: 'VTA’dan ventral striatuma (mezolimbik), prefrontal kortekse (mezokortikal), substantia nigradan dorsal striatuma (nigrostriatal) ve tuberoinfundibular yola uzanan dört ana projeksiyon bulunur.',
    summaryEn: 'Distinct dopamine pathways—mesolimbic/associative striatal, mesocortical, nigrostriatal, and tuberoinfundibular—mediate motivation, executive function, motor control, and prolactin inhibition.',
    clinicalLinkTr: 'Antipsikotiklerin asosiyatif striatal D2 blokajı pozitif psikozu azaltırken nigrostriatal blokaj EPS/akatiziye, tuberoinfundibular blokaj hiperprolaktinemiye yol açar.',
    clinicalLinkEn: 'D2 blockade reduces associative-striatal psychosis while explaining nigrostriatal EPS and tuberoinfundibular prolactin elevation.',
    scientificLimitationTr: 'Güncel PET verileri psikozda aşırı dopamin sentez kapasitesinin klasik ventral mezolimbikten ziyade asosiyatif/dorsal striatumda yoğunlaştığını göstermiştir (McCutcheon).',
    scientificLimitationEn: 'Modern PET imaging localizes presynaptic hyperdopaminergia primarily to associative dorsal striatum rather than strictly ventral limbic striatum.',
    relatedLabModule: 'dopamine',
    references: ['McCutcheon et al. JAMA Psychiatry 2018', 'Stahl Dopamine Pathways']
  },
  {
    id: 'reward-prediction-error-rpe',
    domain: 'neurotransmitters',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Ödül Öngörü Hatası (Reward Prediction Error — RPE)',
    titleEn: 'Dopamine & Reward Prediction Error (RPE)',
    summaryTr: 'Fazik dopamin patlaması ödülün mutlak büyüklüğünü değil, "beklenenden daha iyi" vs "beklenenden kötü" farkını (RPE) kodlayarak pekiştirmeli öğrenmeyi yönlendirir.',
    summaryEn: 'Phasic dopamine neurons signal unexpected outcomes better or worse than prediction (RPE) rather than passive pleasure itself.',
    clinicalLinkTr: 'Bağımlılıkta maddelerin farmakolojik yoldan sürekli yapay pozitif RPE sinyali üretmesi doğal ödülleri değersizleştirir; psikozda ise gürültülü dopamin ateşlemesi rastgele olaylara aberran anlam yükler.',
    clinicalLinkEn: 'Drugs hijack RPE learning toward substance cues; chaotic dopamine firing in psychosis imbues neutral events with aberrant salience.',
    scientificLimitationTr: 'RPE hem dopaminerjik hem öğrenme kuramlarıyla incelenir; tüketimsel haz (liking) ağırlıklı olarak opioid sistemle ilişkilidir.',
    scientificLimitationEn: 'Separates dopaminergic motivational learning from opioid consummatory hedonic liking.',
    relatedLabModule: 'dopamine',
    references: ['Schultz Reward Prediction Error Science', 'Kapur Aberrant Salience']
  },
  {
    id: 'dorsal-vs-ventral-striatum-habits',
    domain: 'circuits_networks',
    evidenceLevel: 'animal_translational',
    titleTr: 'Ödülden Alışkanlığa Geçiş: Ventralden Dorsal Striatuma Kayış',
    titleEn: 'Goal-Directed to Habitual Shift: Ventral to Dorsal Striatum',
    summaryTr: 'Başlangıçta ödüle yönelik esnek davranış ventral striatum (nükleus akumbens) ve prefrontal kontrol altındayken, tekrar eden davranışlar zamanla otomatik dorsal striatum alışkanlığına devredilir.',
    summaryEn: 'Early reward-seeking engages prefrontal–ventral striatal goal circuits, whereas chronic repetition shifts control toward automated dorsolateral striatal stimulus–response habits.',
    clinicalLinkTr: 'Madde kullanımında haz azalsa dahi otomatik tüketim alışkanlığının sürmesi ve kompulsiyonların direnci bu nöral kayışla modellenir.',
    clinicalLinkEn: 'Models compulsive drug seeking and rigid habits persisting even after hedonic value declines.',
    scientificLimitationTr: 'Kemirgen devir çalışmalarına dayanan bu modelin insandaki zaman çizelgesi kişiden kişiye büyük değişkenlik gösterir.',
    scientificLimitationEn: 'Timing of ventral-to-dorsal transition varies broadly across human clinical addiction phenotypes.',
    references: ['Everitt & Robbins Addiction Habit Hypothesis']
  },
  {
    id: 'glutamate-gaba-ei-balance',
    domain: 'neurotransmitters',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Glutamat–GABA Uyarılma/İnhibisyon (E/I) Dengesi',
    titleEn: 'Glutamate–GABA Excitation/Inhibition (E/I) Balance',
    summaryTr: 'Kortikal mikrodevrelerde glutamaterjik piramidal eksitasyon ile parvalbumin+ GABAerjik ara nöron inhibisyonu arasındaki hassas denge bilişsel gama osilasyonlarını üretir.',
    summaryEn: 'Precise balance between excitatory glutamatergic pyramidal output and fast-spiking PV+ GABAergic interneurons sustains cortical gamma synchrony and signal-to-noise ratio.',
    clinicalLinkTr: 'Benzodiazepinler ve alkol GABA-A üzerinden inhibisyonu artırır; ketamin ise GABA ara nöronlarındaki NMDA blokajıyla glutamat patlaması ve hızlı AMPA/BDNF plastisitesi tetikler.',
    clinicalLinkEn: 'Explains benzodiazepine GABA-A potentiation, NMDA hypofunction hypotheses in psychosis, and ketamine’s rapid disinhibitory glutamate–BDNF burst.',
    scientificLimitationTr: 'İnsan beyninde MRS ile ölçülen toplam glutamat/GABA konsantrasyonu sinaptik aktiviteyle birebir aynı değildir.',
    scientificLimitationEn: 'Bulk 1H-MRS metabolite concentration cannot directly separate vesicular neurotransmitter pools from metabolic pools.',
    relatedLabModule: 'synapse',
    references: ['Duman Ketamine Synaptogenesis', 'Krystal NMDA Hypofunction']
  },
  {
    id: 'serotonin-receptor-diversity',
    domain: 'neurotransmitters',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Serotonin (5-HT) Reseptör Alt Tipleri & Klinik Farklar',
    titleEn: 'Serotonin Receptor Subtype Diversity (5-HT1A, 5-HT2A, 5-HT2C)',
    summaryTr: 'Serotonin 14’ten fazla farklı reseptöre bağlanır; örneğin 5-HT1A anksiyolitik ve otoreseptör düzenleyici etki yaparken, 5-HT2A kortikal uyarılma/halüsinojen etki ve SSRI cinsel yan etkilerinde rol oynar.',
    summaryEn: 'Over 14 receptor subtypes explain serotonin’s breadth: 5-HT1A mediates anxiolysis/autoinhibition, whereas 5-HT2A/2C activation underlies sexual side effects, insomnia, and psychedelic signaling.',
    clinicalLinkTr: 'Mirtazapin ve trazodon gibi ajanların 5-HT2A/2C blokajı uyku, iştah ve cinsel tolerabilitede farklı klinik profiller yaratır.',
    clinicalLinkEn: 'Antagonism of 5-HT2A/2C (e.g., mirtazapine, trazodone, atypical antipsychotics) modulates sleep architecture and tolerability.',
    scientificLimitationTr: 'Reseptör afinite (Ki) tabloları in vitro bağlanma sabitleridir; kan-beyin bariyeri geçişi, aktif metabolitler, serbest plazma düzeyi ve PET ile ölçülen in vivo hedef doluluk oranları (ör. antipsikotikte ~%60–80 D2, SSRI\'da ~%80 SERT doluluğu) olmadan klinik doz-yanıtla doğrudan doğrusal eşlenmez.',
    scientificLimitationEn: 'In vitro Ki values measure binding affinity under assay conditions and do not linearly equal in vivo target occupancy (e.g., PET-measured D2 ~60–80% or SERT ~80% occupancy), which depends on BBB transport, free drug concentration, and active metabolites.',
    relatedLabModule: 'synapse',
    references: ['Stahl Essential Psychopharmacology', 'Barnes & Sharp 5-HT Classification']
  },
  {
    id: 'noradrenaline-locus-coeruleus',
    domain: 'neurotransmitters',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Noradrenalin, Locus Coeruleus & Ters-U Uyarılmışlık Eğrisi',
    titleEn: 'Norepinephrine, Locus Coeruleus & Yerkes-Dodson Curve',
    summaryTr: 'Beyin sapındaki Locus Coeruleus (LC) dikkat tonusunu ayarlar; prefrontal kortekste alfa-2A uyarımı odaklanmayı güçlendirirken, aşırı stres kaynaklı alfa-1/beta patlaması prefrontal kontrolü çevrimdışı bırakır.',
    summaryEn: 'LC tonic/phasic norepinephrine follows an inverted-U: moderate alpha-2A tone sharpens PFC signal, whereas stress-induced alpha-1 surges impair working memory and shift control to amygdala.',
    clinicalLinkTr: 'Atomoksetin ve guanfasin prefrontal NA/DA sinyalini optimize ederken, alfa-1 bloker prazosin travma ilişkili kabuslardaki gece noradrenerjik taşmayı hedefleyebilir.',
    clinicalLinkEn: 'Accounts for guanfacine/atomoxetine prefrontal tuning in ADHD and alpha-1 blockade rationale in PTSD nightmares.',
    scientificLimitationTr: 'Prazosinin genel TSSB belirtileri üzerindeki etkinliği meta-analizlerde zayıf/çelişkilidir; yalnızca kabus alt kümesinde düşünülür.',
    scientificLimitationEn: 'VA/DoD 2023 restricts prazosin evidence specifically to PTSD nightmares rather than overall PTSD.',
    relatedLabModule: 'fear',
    references: ['Arnsten Prefrontal Stress Neurobiology', 'VA/DoD PTSD Guideline 2023']
  },
  {
    id: 'acetylcholine-muscarinic-m1-m4',
    domain: 'neurotransmitters',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Asetilkolin (ACh): Bellek, Antikolinerjik Yük & M1/M4 Agonizmi',
    titleEn: 'Acetylcholine: Memory, Anticholinergic Burden & M1/M4 Psychosis Targets',
    summaryTr: 'Bazal önbeyin kolinerjik projeksiyonları dikkat ve hipokampal bellek kodlamasını yürütür; yüksek antikolinerjik blokaj yaşlılarda deliryum ve bilişsel yıkım riskini artırır.',
    summaryEn: 'Basal forebrain cholinergic tone enables attentional encoding; peripheral/central antimuscarinic overload precipitates acute delirium and long-term cognitive decline.',
    clinicalLinkTr: 'Yeni nesil muskarinik M1/M4 agonisti (ksanomelin-trospiyum / KarXT), doğrudan D2 blokajı yapmadan striatal dopamin modülasyonuyla şizofreni için FDA onayı almıştır.',
    clinicalLinkEn: 'Xanomeline-trospium (M1/M4 agonism) modulates striatal dopamine indirectly without direct D2 receptor blockade.',
    scientificLimitationTr: 'Uzun dönem gerçek yaşam güvenlik ve karşılaştırmalı etkililik verileri henüz birikim aşamasındadır.',
    scientificLimitationEn: 'Long-term head-to-head effectiveness vs established atypicals and clozapine remains under active study.',
    references: ['EMERGENT Trials (NEJM/Lancet)', 'AGS Beers Criteria']
  },
  {
    id: 'histamine-h1-orexin-arousal',
    domain: 'neurotransmitters',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Histamin (H1), Oreksin & Uyanıklık Anahtarı',
    titleEn: 'Histamine H1, Orexin (Hypocretin) & Wakefulness',
    summaryTr: 'Tuberomammiller çekirdek histamin nöronları ve lateral hipotalamus oreksin nöronları kortikal uyanıklığı stabilize eder.',
    summaryEn: 'Hypothalamic histamine (TMN) and orexin neurons act as a wake-promoting stabilizer against sleep-active VLPO GABA circuits.',
    clinicalLinkTr: 'Düşük doz ketiapin, mirtazapin ve olanzapinin güçlü H1 antagonizması sedasyon ve kilo artışına yol açar; tip 1 narkolepside ise oreksin nöron kaybı katapleksiye neden olur.',
    clinicalLinkEn: 'Explains H1 sedation/weight gain with olanzapine/quetiapine/mirtazapine, orexin loss in narcolepsy type 1, and DORA hypnotics (daridorexant/lemborexant).',
    scientificLimitationTr: 'Çift oreksin reseptör antagonistlerinin (DORA) her ülkede ruhsat/geri ödeme erişimi farklıdır.',
    scientificLimitationEn: 'DORA availability and reimbursement vary across jurisdictions.',
    relatedLabModule: 'circadian',
    references: ['Saper Flip-Flop Sleep Switch Model', 'ICSD-3 Narcolepsy']
  },
  {
    id: 'synaptic-plasticity-ltp-ltd',
    domain: 'plasticity_learning',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Nöroplastisite, LTP, LTD & BDNF–TrkB Yolağı',
    titleEn: 'Synaptic Plasticity (LTP/LTD) & BDNF–TrkB Signaling',
    summaryTr: 'Uzun Süreli Güçlenme (LTP) tekrarlanan eşzamanlı ateşlemeyle sinapsı güçlendirirken LTD kullanılmayan bağlantıları zayıflatır; BDNF ve mTORC1 yeni dendritik diken oluşumunu destekler.',
    summaryEn: 'LTP strengthens and LTD weakens synaptic weights via NMDA/AMPA trafficking; BDNF–TrkB–mTORC1 signaling drives structural dendritic spine remodeling.',
    clinicalLinkTr: 'Kronik stres hipokampal ve prefrontal dendritleri küçültürken antidepresanlar, egzersiz, psikoterapi ve hızlı etkili ketamin TrkB/BDNF plastisitesini yeniden açar.',
    clinicalLinkEn: 'Chronic stress induces prefrontal/hippocampal dendritic retraction, whereas antidepressants, exercise, psychotherapy, and ketamine restore structural plasticity.',
    scientificLimitationTr: 'Periferik serum BDNF düzeyi beyin plastisitesini birebir yansıtan rutin klinik test değildir.',
    scientificLimitationEn: 'Serum BDNF is noisy and not a standalone diagnostic or treatment-response biomarker.',
    relatedLabModule: 'plasticity',
    references: ['Castren & Antila TrkB Plasticity Hypothesis', 'Duman Synaptic Hypothesis']
  },
  {
    id: 'adolescent-synaptic-pruning',
    domain: 'plasticity_learning',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Ergenlikte Sinaptik Budama (Pruning) & Olgunlaşma Penceresi',
    titleEn: 'Adolescent Synaptic Pruning & Limbic-Prefrontal Mismatch',
    summaryTr: 'Ergenlikte fazla sinapslar mikroglia aracılığıyla budanır ve beyaz cevher miyelinizasyonu arka beyinden prefrontal kortekse doğru ilerler (en son ~25 yaşta tamamlanır).',
    summaryEn: 'Microglial synaptic pruning and long-range myelination proceed back-to-front into the mid-20s, sharpening cortical efficiency.',
    clinicalLinkTr: 'Aşırı mikroglia/kompleman C4 aracılı sinaptik budamanın şizofreni riskiyle olası ilişkisi araştırılmaktadır; ayrıca ergenlikte limbik–prefrontal zamanlama farkı duygusal duyarlılığı artırır.',
    clinicalLinkEn: 'Explains heightened adolescent affective reactivity and active research into C4/microglial over-pruning in schizophrenia.',
    scientificLimitationTr: 'Sinaptik budama insanlarda doğrudan canlı sayımla ölçülemez; post-mortem ve genetik kanıtlardan çıkarsanır.',
    scientificLimitationEn: 'In vivo direct synaptic pruning quantification in humans remains indirect (SV2A PET / MRI cortical thinning proxies).',
    relatedLabModule: 'plasticity',
    references: ['Sekar et al. C4 Schizophrenia Pruning Nature', 'Casey Adolescent Brain Model']
  },
  {
    id: 'memory-reconsolidation-window',
    domain: 'plasticity_learning',
    evidenceLevel: 'animal_translational',
    titleTr: 'Bellek Yeniden Konsolidasyonu (Reconsolidation)',
    titleEn: 'Memory Reconsolidation & Prediction Updating',
    summaryTr: 'Sağlamlaşmış bir duygusal anı güvenli bir ortamda yeniden aktive edildiğinde kısa süreliğine değiştirilebilir (labil) bir pencereye girebilir.',
    summaryEn: 'Reactivating a consolidated memory alongside novel mismatched safety information can open a transient labile window permitting emotional updating.',
    clinicalLinkTr: 'EMDR, İmgelem Yeniden Senaryolama (IRT) ve şema imgelem çalışmalarının duygusal yükü azaltma mekanizması bu kuramsal çerçeveyle de tartışılmaktadır.',
    clinicalLinkEn: 'Provides a translational lens for emotional updating during IRT nightmares, EMDR, and imagery rescripting.',
    scientificLimitationTr: 'İnsan korku anılarında farmakolojik (propranolol) rekonsolidasyon blokajı sonuçları çalışmalarda karışık çıkmıştır.',
    scientificLimitationEn: 'Human pharmacological reconsolidation blockade trials (e.g., propranolol) have yielded mixed replication.',
    relatedLabModule: 'fear',
    references: ['Nader & Hardt Reconsolidation', 'Monfils Retrieval–Extinction']
  },
  {
    id: 'hpa-axis-allostatic-load',
    domain: 'stress_immune_circadian',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'HPA Ekseni, Kortizol Geri Bildirimi & Allostatik Yük',
    titleEn: 'HPA Axis, Glucocorticoid Feedback & Allostatic Load',
    summaryTr: 'Hipotalamik CRH–hipofizer ACTH–adrenal kortizol ekseni akut tehlikeye uyum sağlar; ancak kronik stres glukokortikoid reseptör duyarlılığını ve allostatik yükü bozar.',
    summaryEn: 'The CRH–ACTH–cortisol axis mobilizes acute stress energy, while chronic unremitting stress drives allostatic overload and altered feedback regulation.',
    clinicalLinkTr: 'Grup düzeyindeki gözlemsel çalışmalarda melankolik depresyon alt tiplerinde HPA hiperaktivitesi eğilimi, kronik TSSB\'de ise artmış negatif geri bildirimle düşük bazal kortizol örüntüleri bildirilmiştir; ancak bu bulgular heterojen olup tüm hastalarda görülmez.',
    clinicalLinkEn: 'Group-level observational studies frequently report HPA overdrive in melancholic depression and heightened negative feedback/lower basal cortisol in chronic PTSD, though substantial inter-individual heterogeneity exists.',
    scientificLimitationTr: 'Sabah veya tükürük kortizolü yüksek biyolojik/çevresel gürültü içerir; gözlemsel bir grup eğilimi olup bireysel depresyon/TSSB tanı testi veya tekil nedensel mekanizma olarak kullanılmaz.',
    scientificLimitationEn: 'Salivary/serum cortisol shows wide diurnal/situational variance and group-level overlap; it represents a correlational pattern rather than a standalone diagnostic test or unitary causal mechanism.',
    references: ['McEwen Allostatic Load', 'Yehuda PTSD Cortisol Findings']
  },
  {
    id: 'neuroinflammation-kynurenine',
    domain: 'stress_immune_circadian',
    evidenceLevel: 'correlational_neuroimaging',
    titleTr: 'Nöroinflamasyon, Sitokinler & Kinürenin Yolağı',
    titleEn: 'Cytokines, Neuroinflammation & Kynurenine Pathway',
    summaryTr: 'Periferik pro-inflamatuar sitokinler (IL-6, TNF-alfa, CRP) IDO enzimini uyararak triptofanı serotonin üretimi yerine kinürenin ve glutamaterjik kinolinik asit yönüne kaydırabilir.',
    summaryEn: 'Systemic inflammatory cytokines (IL-6, TNF-α) induce IDO, diverting tryptophan from serotonin toward kynurenine and excitotoxic quinolinic acid in responsive subgroups.',
    clinicalLinkTr: 'Yüksek CRP’li depresyon alt gruplarında anhedoni ve psikomotor yavaşlama belirginleşir; otoimmün hastalıklar ve interferon tedavileri yüksek depresyon riski taşır.',
    clinicalLinkEn: 'Explains cytokine-induced sickness behavior/anhedonia and high MDD rates in autoimmune conditions or IFN-α therapy.',
    scientificLimitationTr: 'Rutin anti-inflamatuar ilaçların (NSAİİ) tüm depresyon hastalarına önerilmesi klinik denemelerde başarısız veya güvenlik sınırlı kalmıştır.',
    scientificLimitationEn: 'Anti-inflammatory augmentation remains experimental and applies at most to stratified elevated-CRP phenotypes.',
    references: ['Miller & Raison Immunopsychiatry', 'Khandaker Inflammation Reviews']
  },
  {
    id: 'scn-circadian-mood-clocks',
    domain: 'stress_immune_circadian',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Suprakiazmatik Çekirdek (SCN), Melatonin & Saat Genleri',
    titleEn: 'SCN Master Clock, Melanopsin & Bipolar Circadian Vulnerability',
    summaryTr: 'Gözdeki ipRGC (melanopsin) hücreleri sabah mavi-zengin ışığı hipotalamustaki ana saat SCN’e iletir; saat genleri (CLOCK, BMAL1, PER, CRY) 24 saatlik uyku, kortizol ve ruh hali ritmini senkronize eder.',
    summaryEn: 'Retinal melanopsin pathways entrain the hypothalamic SCN master clock, coordinating peripheral cellular clocks (CLOCK/BMAL1/PER/CRY) across sleep, cortisol, and monoamine tone.',
    clinicalLinkTr: 'Sosyal ritim düzensizliği, gece ekran ışığı ve uçak yolculuğu bipolar hastalarında manik/depresif kayma tetikleyebilir; Sosyal Ritim Terapisi (IPSRT) ve sabah ışık terapisi bu saati dengeler.',
    clinicalLinkEn: 'Supports IPSRT social rhythm stabilization in bipolar disorder and morning bright light therapy in seasonal/non-seasonal mood disorders.',
    scientificLimitationTr: 'Işık tedavisi bipolar hastalarda manik kayma açısından dikkatle ve stabilizatör şemsiyesinde uygulanır.',
    scientificLimitationEn: 'Bright light therapy in bipolar depression requires mood-stabilizer coverage and timing vigilance.',
    relatedLabModule: 'circadian',
    references: ['Frank IPSRT Trials', 'McClung Circadian Mood Genes']
  },
  {
    id: 'hippocampal-volume-and-reversibility',
    domain: 'circuits_networks',
    evidenceLevel: 'correlational_neuroimaging',
    titleTr: 'Hipokampal Hacim Bulguları & Geri Döndürülebilirlik',
    titleEn: 'Hippocampal Volume in Stress & Depression: Reversible Remodeling',
    summaryTr: 'Tekrarlayan tedavi edilmemiş depresyon ve kronik travmada grup düzeyinde hafif küçük hipokampal hacim gözlenir—bu çoğunlukla nöron ölümü değil dendrit dallanma çekilmesi ve glia plastisitesidir.',
    summaryEn: 'Meta-analyses detect modest hippocampal volume reductions in recurrent MDD and PTSD, driven primarily by reversible dendritic retraction rather than irreversible neuronal loss.',
    clinicalLinkTr: 'Remisyon, düzenli aerobik egzersiz ve antidepresan sürekliliği yapısal ve işlevsel iyileşme ile ilişkilendirilmiştir.',
    clinicalLinkEn: 'Effective treatment, remission maintenance, and aerobic exercise associate with partial structural/functional recovery.',
    scientificLimitationTr: 'Bireysel beyin MR’ında "depresyon veya travma hipokampusu" tanısı konulabilecek kesin bir milimetre sınırı yoktur.',
    scientificLimitationEn: 'Structural MRI cannot diagnose MDD or PTSD at an individual clinical level.',
    relatedLabModule: 'plasticity',
    references: ['ENIGMA MDD Consortium', 'McEwen Dendritic Remodeling']
  },
  {
    id: 'predictive-coding-computational',
    domain: 'computational_psychiatry',
    evidenceLevel: 'computational_model',
    titleTr: 'Öngörücü Kodlama (Predictive Coding) & Duyusal Hata Ağırlıkları',
    titleEn: 'Predictive Processing & Precision Weighting in Psychopathology',
    summaryTr: 'Beyin dünyayı pasifçe kaydetmez; yukarıdan aşağıya beklentiler (priors) ile aşağıdan yukarıya duyusal tahmin hatalarını (prediction errors) sürekli karşılaştıran Bayesçi bir çıkarım organıdır.',
    summaryEn: 'Predictive coding frames perception and belief as Bayesian integration between top-down priors and bottom-up prediction errors weighted by estimated precision.',
    clinicalLinkTr: 'Bu modele göre aşırı hassas tahmin hataları psikozda rastgele uyaranlara olağanüstü anlam yüklenmesine (aberrant salience), katı olumsuz beklentiler ise depresyon/FND belirtilerine katkıda bulunabilir.',
    clinicalLinkEn: 'Models hallucinations/delusions, FND motor predictions, and rigid negative mood expectations as imbalances in prior vs sensory precision weighting.',
    scientificLimitationTr: 'Hesaplamalı modeller hipotez test edici matematiksel çerçevelerdir; doğrudan klinik reçete aracı değildir.',
    scientificLimitationEn: 'Formal theoretical models requiring longitudinal clinical validation.',
    references: ['Friston Free Energy / Predictive Coding', 'Adams & Corlett Computational Psychosis']
  },
  {
    id: 'gut-brain-vagus-evidence',
    domain: 'stress_immune_circadian',
    evidenceLevel: 'animal_translational',
    titleTr: 'Bağırsak–Beyin Ekseni, Vagus Siniri & Polivagal Kuram Sınırları',
    titleEn: 'Gut–Brain Axis, Vagus Nerve & Critical Review of Polyvagal Claims',
    summaryTr: 'Vagus siniri (kalp hızı değişkenliği/HRV), enterik sinir sistemi ve bağırsak mikrobiyota metabolitleri arasında iki yönlü otonomik–immün iletişim bulunur; kalıcı epilepsi/TRD’de invaziv VNS çalışılmaktadır.',
    summaryEn: 'Bidirectional vagal, immune, and microbial metabolite signaling links gut/visceral state with central arousal; implanted VNS holds FDA approval for refractory TRD.',
    clinicalLinkTr: 'Yavaş tempolu diyafram nefesi parasempatik vagal tonusu geçici artırır. Öte yandan popüler Polivagal Kuram’ın katı filogenetik "üç ayrı vagus devresi" iddiası evrimsel nöroanatomide eleştirilmektedir (Grossman).',
    clinicalLinkEn: 'Slow breathing boosts parasympathetic HRV, whereas strict evolutionary claims of Polyvagal Theory regarding unmyelinated dorsal vagus phylogeny face substantive anatomical critique (Grossman).',
    scientificLimitationTr: 'Probiyotikler/mikrobiyom tedavileri (psikobiyotikler) henüz standart psikiyatrik tedavilerin yerini alacak kanıt düzeyinde değildir.',
    scientificLimitationEn: 'Psychobiotics and microbiome transfers remain investigational adjuncts rather than primary treatments.',
    references: ['Grossman Polyvagal Critique (Biol Psychol 2023)', 'Cryan Microbiota–Gut–Brain Review']
  },
  {
    id: 'epigenetics-gene-environment',
    domain: 'stress_immune_circadian',
    evidenceLevel: 'animal_translational',
    titleTr: 'Epigenetik (DNA Metilasyonu) & Gen–Çevre Etkileşimi',
    titleEn: 'Epigenetics & Gene–Environment Interaction (GxE)',
    summaryTr: 'Çevresel stresörler, bakım kalitesi ve beslenme DNA dizisini değiştirmeden genlerin okunma oranını (metilasyon/histon asetilasyonu) geçici veya uzun süreli düzenleyebilir.',
    summaryEn: 'Early adversity and environmental context modify chromatin accessibility (DNA methylation, histone marks) without altering underlying nucleotide sequence.',
    clinicalLinkTr: 'Genetik risk kader değildir; koruyucu ilişkiler ve güvenli çevre stres genlerinin ifadesini yatıştırabilir.',
    clinicalLinkEn: 'Illustrates biological embedding of stress and resilience without genetic determinism.',
    scientificLimitationTr: '"Travma nesiller arası kalıcı olarak kanda DNA’mızı bozar" şeklindeki abartılı popüler iddialar insanlarda kan ve beyin dokusu farkı nedeniyle sınırlıdır.',
    scientificLimitationEn: 'Sensational claims of direct multi-generational human epigenetic trauma inheritance lack robust direct evidence.',
    references: ['Meaney & Szyf Early Life Epigenetics', 'Klengel & Binder GxE Review']
  },
  {
    id: 'neuroimaging-eeg-limits-clinic',
    domain: 'biomarker_limits',
    evidenceLevel: 'correlational_neuroimaging',
    titleTr: 'Biyobelirteç Sınırları: Neden MR, SPECT veya qEEG İle Tanı Konmaz?',
    titleEn: 'Neuroimaging & qEEG Limits: Why Routine Scans Cannot Diagnose MDD/ADHD',
    summaryTr: 'Yapısal MR tümör, inme veya demans ayırıcı tanısında; EEG ise epilepsi şüphesinde kritik öneme sahiptir. Ancak fMRI, SPECT veya "beyin haritası (qEEG)" ile depresyon, DEHB veya bipolar kesin tanısı koymak bilimsel olarak geçerli değildir.',
    summaryEn: 'MRI rules out structural lesions/dementia and EEG rules out seizures, yet neither fMRI, SPECT, nor commercial qEEG ("brain mapping") can diagnose ADHD, depression, or bipolar disorder reliably.',
    clinicalLinkTr: 'APA ve TPD uzlaşılarına göre ticari SPECT/qEEG kliniklerinden yüksek ücretli "beyin taramasıyla tanı" almak önerilmez; tanı kapsamlı klinik değerlendirmeye dayanır.',
    clinicalLinkEn: 'APA neuroimaging consensus affirms that routine clinical neuroimaging lacks diagnostic specificity for primary psychiatric syndromes.',
    scientificLimitationTr: 'Grup düzeyi istatistiksel farklar (%5–10 etki büyüklüğü) bireysel taramada yüksek yanlış pozitif/negatif üretir.',
    scientificLimitationEn: 'Small group-level effect sizes do not translate into accurate single-subject classification.',
    references: ['APA Council on Research Neuroimaging Consensus', 'NICE ADHD Diagnosis Criteria']
  },
  {
    id: 'polygenic-risk-and-pgx',
    domain: 'biomarker_limits',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Poligenik Risk Skorları (PRS) & Farmakogenomik (PGx)',
    titleEn: 'Polygenic Risk Scores vs Clinical Pharmacogenomics (CYP2C19/CYP2D6)',
    summaryTr: 'Psikiyatrik hastalıklar tek bir "gen"den değil, binlerce ortak genetik varyantın çok küçük etkilerinin toplamından doğar (Poligenik Risk Skoru). Farmakogenomik ise hastalığı değil ilacı parçalayan CYP2C19/CYP2D6 enzim hızını inceler.',
    summaryEn: 'Psychiatric vulnerability is highly polygenic across thousands of small variants (PRS), whereas CPIC pharmacogenomics guides dosing via CYP2C19/CYP2D6 metabolizer status—not which drug "cures" diagnosis.',
    clinicalLinkTr: 'CPIC kılavuzları sitalopram, essitalopram, sertralin ve TSA doz ayarında CYP2C19/CYP2D6 bilgisini destekler; ancak ticari "karma algoritmalı gen testlerinin" ilaç seçimini mucizevi iyileştirdiği iddiası ihtiyatla karşılanır.',
    clinicalLinkEn: 'CPIC supports actionable CYP2C19/CYP2D6 dosing adjustments (e.g., SSRIs, TCAs), whereas proprietary multi-gene combinatorial panels carry mixed RCT evidence.',
    scientificLimitationTr: 'PRS toplum taraması veya embriyo/hasta tanı aracı olarak klinik kullanıma hazır değildir.',
    scientificLimitationEn: 'PRS carries low individual positive predictive value and eurocentric ancestry bias.',
    references: ['CPIC SSRI/Tricyclic Guidelines (2023)', 'PGC Psychiatric Genomics Consortium']
  },
  {
    id: 'oxytocin-social-salience',
    domain: 'neurotransmitters',
    evidenceLevel: 'correlational_neuroimaging',
    titleTr: 'Oksitosin: "Aşk Hormonu" Değil Sosyal Belirginlik Modülatörü',
    titleEn: 'Oxytocin: Social Salience Modulator (Not Simple "Love Hormone")',
    summaryTr: 'Hipotalamustan salınan oksitosin bağlanma ve ebeveynlik davranışlarında rol alır ancak basitçe "sevgi ve güven" hormonu değildir; güvenli bağlamda yakınlığı artırırken tehdit veya dış-grup bağlamında kaygıyı ve savunmayı da keskinleştirebilir.',
    summaryEn: 'Oxytocin modulates social cue salience rather than acting universally as a "trust hormone"—enhancing affiliation in safe contexts while potentially increasing envy or out-group defensiveness under threat.',
    clinicalLinkTr: 'İntranazal oksitosin denemeleri otizm ve şizofreni sosyal bilişinde henüz rutin klinik etkinlik kanıtı sunamamıştır.',
    clinicalLinkEn: 'Intranasal oxytocin RCTs in autism and schizophrenia have largely failed to demonstrate consistent primary clinical benefit.',
    scientificLimitationTr: 'İntranazal spreyin kan-beyin bariyerine ulaşım oranı ve periferik plazma düzeyi yorumları tartışmalıdır.',
    scientificLimitationEn: 'Peripheral plasma oxytocin assays correlate poorly with central CSF signaling.',
    references: ['Shamay-Tsoory Social Salience Hypothesis', 'Sikich et al. NEJM Oxytocin Autism Trial']
  },
  {
    id: 'dopamine-fasting-vs-neurobiology',
    domain: 'biomarker_limits',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Popüler "Dopamin Detoksu" vs Gerçek Stimulus–Ödül Öğrenmesi',
    titleEn: '"Dopamine Detox" Popular Myth vs Real Cue-Reactivity Control',
    summaryTr: 'Beyin "dopamini sıfırlayarak detoks yapmaz"—dopamin bazal motor ve yaşamsal işlevler için sürekli gereklidir. Ancak yüksek frekanslı aralıklı pekiştireçleri (kısa video kaydırma, kumar bildirimleri) azaltmak davranışsal alışkanlık döngüsünü zayıflatır.',
    summaryEn: 'You cannot "deplete and detox" brain dopamine; baseline dopamine is vital for movement and motivation. What helps is stimulus control—reducing intermittent variable-ratio cues (doomscrolling, notifications) that drive habit loops.',
    clinicalLinkTr: 'Klinik yarar "kimyasal sıfırlamadan" değil uyaran kontrolü, gecikmeli ödül pratiği ve sirkadiyen uyku restorasyonundan gelir.',
    clinicalLinkEn: 'Benefits come from behavioral stimulus control and variable-ratio cue reduction rather than neurotransmitter fasting.',
    scientificLimitationTr: 'Sosyal medyadaki nöro-jargonlu ticari kürler kanıta dayalı davranışçı terapi değildir.',
    scientificLimitationEn: 'Neuro-branded pop wellness regimens conflate behavioral stimulus control with neurochemistry.',
    relatedLabModule: 'dopamine',
    references: ['Behavioral Stimulus Control Principles', 'Sepah Cognitive Behavioral Stimulus Fasting']
  },
  {
    id: 'neurotransmitter-synthesis-blood-brain',
    domain: 'biomarker_limits',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Kan–Beyin Bariyeri (BBB) & Periferik Serotonin Ayrımı',
    titleEn: 'Blood–Brain Barrier: Gut Serotonin vs Brain Serotonin',
    summaryTr: 'Vücuttaki serotoninin %90’ından fazlası bağırsak enterokromaffin hücrelerinde üretilir ve Kan–Beyin Bariyerini (BBB) GEÇEMEZ; beyin kendi serotoninini lokal triptofandan sentezler.',
    summaryEn: 'Over 90% of bodily serotonin resides in gut enterochromaffin cells and cannot cross the blood–brain barrier; central serotonin is synthesized locally inside raphe nuclei.',
    clinicalLinkTr: 'Bu nedenle bağırsak veya kan serotonin ölçümleri beyin serotonin aktivitesini göstermez; ağızdan alınan L-triptofan veya ilaç moleküllerinin BBB geçirgenliği farmakokinetik açıdan kritik önem taşır.',
    clinicalLinkEn: 'Peripheral blood/platelet serotonin measurements do not mirror brain raphe neurotransmission.',
    scientificLimitationTr: 'BBB bozulması enfeksiyon, inme veya travma dışında rutin psikiyatride klinik kan testiyle ölçülmez.',
    scientificLimitationEn: 'Central neurotransmission cannot be inferred from routine peripheral blood panels.',
    relatedLabModule: 'synapse',
    references: ['Kandel Principles of Neural Science', 'El-Merahbi Peripheral vs Central Serotonin']
  },
  {
    id: 'striatal-d2-occupancy-threshold',
    domain: 'neurotransmitters',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'PET Görüntüleme: Antipsikotik %60–80 D2 Doluluk Penceresi',
    titleEn: 'PET Receptor Occupancy: Therapeutic D2 Window (60%–80%)',
    summaryTr: 'PET araştırmaları çoğu D2 antagonisti antipsikotiğin terapötik etkinlik için yaklaşık %60–65 D2 reseptör doluluğuna ulaştığını, %78–80’i aştığında ise akatizi/parkinsonizm riskinin dik biçimde arttığını göstermiştir.',
    summaryEn: '11C-raclopride PET studies show antipsychotic efficacy typically emerges around 60–65% striatal D2 occupancy, whereas exceeding ~78–80% sharply escalates EPS and akathisia.',
    clinicalLinkTr: 'Klozapin (%30–50 D2 doluluğu) ve parsiyel agonist aripiprazol (>%85 doluluk ama düşük içsel aktivite) bu genel kuralın mekanistik istisnalarıdır—bu nedenle düşük dozla başlanıp gereksiz yüksek dozlardan kaçınılır.',
    clinicalLinkEn: 'Clozapine (transient/lower occupancy) and partial agonist aripiprazole are mechanistically distinct exceptions explaining low EPS rates.',
    scientificLimitationTr: 'PET doluluk çalışmaları klinik doz aralığına rehberlik etmiştir ancak rutin hasta izleminde PET çekilmez.',
    scientificLimitationEn: 'Research tool guiding population dosing ceilings rather than routine clinical monitoring.',
    relatedLabModule: 'dopamine',
    references: ['Kapur & Seeman PET D2 Occupancy Studies', 'Maudsley Antipsychotic Dosing']
  },
  {
    id: 'neuroplasticity-ketamine-vs-ssri',
    domain: 'plasticity_learning',
    evidenceLevel: 'animal_translational',
    titleTr: 'Hızlı Etkili Ketamin vs Klasik SSRI Plastisite Zamanlaması',
    titleEn: 'Rapid-Acting Ketamine vs Delayed SSRI Plasticity Kinetics',
    summaryTr: 'Klasik SSRI’lar indirekt yoldan CREB/BDNF gen transkripsiyonunu haftalar içinde artırırken, subanestezik ketamin GABAerjik ara nöron NMDA blokajı üzerinden saatler içinde AMPA akımı ve mTORC1 dendritik diken onarımı tetikler.',
    summaryEn: 'SSRIs induce gradual transcriptional BDNF–TrkB plasticity over weeks, whereas subanesthetic ketamine rapidly disinhibits glutamate bursts, activating AMPA/mTORC1 synaptogenesis within hours.',
    clinicalLinkTr: 'Ancak ketaminin antidepresan etkisi kalıcı "tek seferlik tedavi" değildir; sinaptik kazanımlar günler-haftalar içinde tekrar solabileceği için idame ve psikoterapi entegrasyonu şarttır.',
    clinicalLinkEn: 'Rapid synaptic spine regrowth can recede within 1–2 weeks without structured maintenance and behavioral integration.',
    scientificLimitationTr: 'Dissosiyasyon, kan basıncı artışı ve kötüye kullanım potansiyeli nedeniyle yalnızca gözetimli klinik protokollerde uygulanır.',
    scientificLimitationEn: 'Requires monitored clinical administration (REMS / supervised clinic) due to acute dissociation, hypertension, and misuse risk.',
    relatedLabModule: 'plasticity',
    references: ['Duman & Aghajanian Science 2012', 'CANMAT Esketamine/Ketamine']
  },
  {
    id: 'working-memory-dlPFC-microcircuits',
    domain: 'circuits_networks',
    evidenceLevel: 'animal_translational',
    titleTr: 'Çalışma Belleği & dlPFC Sürekli Ateşleme Mikrodevreleri',
    titleEn: 'Prefrontal Working Memory & Recurrent Excitation',
    summaryTr: 'Bilgiyi birkaç saniye zihinde canlı tutmak ("telefon numarasını aklında tutup girmek") dlPFC katman III piramidal nöronlarının yinelenen uyarım döngülerine bağlıdır.',
    summaryEn: 'Holding active task rules across brief delays depends on recurrent excitatory microcircuits in layer III dorsolateral PFC stabilized by optimal D1 and α2A-NE tone.',
    clinicalLinkTr: 'DEHB’deki dikkat dağılması, şizofrenideki bilişsel dezorganizasyon ve şiddetli kaygıda zihnin donması bu hassas prefrontal pencereden sapma ile açıklanır.',
    clinicalLinkEn: 'Accounts for working-memory vulnerability in ADHD, schizophrenia cognitive symptoms, and acute stress-induced freezing.',
    scientificLimitationTr: 'Tek hücre kayıt verileri primat deneylerine dayanır; insanda davranışsal/EEG proxy’leri ölçülür.',
    scientificLimitationEn: 'Single-unit delay-cell physiology derives from non-human primate recordings.',
    references: ['Goldman-Rakic Working Memory Circuits', 'Arnsten Layer III Microcircuits']
  },
  {
    id: 'neurogenesis-adult-hippocampus-debate',
    domain: 'plasticity_learning',
    evidenceLevel: 'animal_translational',
    titleTr: 'Yetişkin Hipokampal Nörogenez Tartışması',
    titleEn: 'Adult Human Hippocampal Neurogenesis: What Evidence Shows',
    summaryTr: 'Kemirgen dentat girusunda stresle azalıp egzersiz/antidepresanla artan yeni nöron üretimi net gösterilmiştir; ancak yetişkin insan beynindeki miktarı ve hızı nörobilimde hala tartışmalı bir alandır.',
    summaryEn: 'Stress suppresses and exercise/antidepressants boost adult dentate gyrus neurogenesis reliably in rodents, whereas the magnitude and clinical rate in adult humans remain actively debated.',
    clinicalLinkTr: 'İnsan iyileşmesinin yalnızca "yeni nöron doğumu"na değil, ağırlıkla mevcut nöronlar arası sinaptik yeniden bağlantı ve miyelin plastisitesine dayandığı kabul edilir.',
    clinicalLinkEn: 'Human recovery relies predominantly on synaptic remodeling and circuit reorganization across existing neurons.',
    scientificLimitationTr: 'Popüler "stres beyin hücrelerini kalıcı olarak öldürür" söylemi abartılıdır.',
    scientificLimitationEn: 'Post-mortem tissue quality differences produce conflicting adult human neurogenesis counts.',
    relatedLabModule: 'plasticity',
    references: ['Boldrini vs Sorrells Human Neurogenesis Debate', 'Kempermann Review']
  },
  {
    id: 'neurobiology-chronic-pain-mood-overlap',
    domain: 'circuits_networks',
    evidenceLevel: 'correlational_neuroimaging',
    titleTr: 'Kronik Ağrı & Duygudurum Devrelerinin Örtüşmesi',
    titleEn: 'Shared Prefrontal–Insular–ACC Circuits in Chronic Pain & Depression',
    summaryTr: 'Anterior insula, dACC ve inen periakuaduktal gri (PAG)–raphe serotonerjik/noradrenerjik yolları hem ağrının duygusal rahatsızlığını hem de inen ağrı frenlemesini kontrol eder.',
    summaryEn: 'Insular–ACC affective pain hubs and descending PAG–raphe serotonergic/noradrenergic tracts co-regulate pain unpleasantness and mood resilience.',
    clinicalLinkTr: 'Depresyon ağrı eşiğini düşürürken kronik ağrı da depresyon riskini artırır; duloksetin ve amitriptilinin inen ağrı inhibitör yolları güçlendirmesi bu ortak nörobiyolojiye dayanır.',
    clinicalLinkEn: 'Clarifies why SNRIs and low-dose TCAs relieve neuropathic/nociplastic pain alongside mood.',
    scientificLimitationTr: 'Merkezi ağrı duyarlılaşması psikojenik uydurma değil somut nörofizyolojik modülasyondur.',
    scientificLimitationEn: 'Central modulation coexists with peripheral nociceptive input.',
    references: ['Apkarian Chronic Pain Brain Reorganization', 'Tracey Pain Matrix']
  },
  {
    id: 'neurobiology-sleep-glymphatic-cleanup',
    domain: 'stress_immune_circadian',
    evidenceLevel: 'animal_translational',
    titleTr: 'Derin NREM Uykusu, Sinaptik Homeostaz & Glimfatik Sistem',
    titleEn: 'Slow-Wave Sleep, Synaptic Homeostasis & Glymphatic Clearance',
    summaryTr: 'Gün boyu öğrenmeyle doygunlaşan sinapslar derin NREM yavaş dalga uykusunda yeniden kalibre edilir (Tononi SHY); aynı dönemde interstisyel sıvı akışının metabolik atıkları temizlemesi incelenmektedir.',
    summaryEn: 'Slow-wave sleep downscales waking synaptic potentiation to conserve energy and learning capacity (SHY), while interstitial fluid dynamics support metabolic clearance.',
    clinicalLinkTr: 'Kronik uyku bozulması ertesi gün amigdala–prefrontal duygu düzenlemesini ve dikkat/bellek pekiştirmesini olumsuz etkileyebilir; gözlemsel çalışmalarda uzun süreli uyku bozuklukları uzun dönem bilişsel gerileme riskiyle ilişkilendirilmiştir.',
    clinicalLinkEn: 'Sleep fragmentation disrupts next-day amygdala–PFC emotion regulation and cognitive consolidation.',
    scientificLimitationTr: 'Glimfatik sistemin insanlardaki kesin hız ve mekanizması halen aktif araştırma konusudur.',
    scientificLimitationEn: 'Human glymphatic clearance dynamics remain under active neuroimaging investigation.',
    relatedLabModule: 'circadian',
    references: ['Tononi & Cirelli Synaptic Homeostasis', 'Nedergaard Glymphatic Studies']
  },
  {
    id: 'computational-decision-rl-psychiatry',
    domain: 'computational_psychiatry',
    evidenceLevel: 'computational_model',
    titleTr: 'Model-Tabanlı vs Model-Dışı (Model-Free) Karar Verme',
    titleEn: 'Model-Based Planning vs Model-Free Habit Learning',
    summaryTr: 'Pekiştirmeli öğrenmede "model-dışı" sistem geçmiş ödüllü tepkiyi otomatik tekrarlar, "model-tabanlı" sistem ise gelecek sonuçları zihninde simüle ederek esnek plan kurar.',
    summaryEn: 'Computational psychiatry contrasts habitual "model-free" stimulus–response caching against prospective, cognitively demanding "model-based" tree search.',
    clinicalLinkTr: 'OKB, tıkınırcasına yeme ve bağımlılıkta strese girildiğinde model-tabanlı esnek planlamanın zayıflayıp otomatik model-dışı alışkanlıklara kayma gözlendiği bildirilmiştir.',
    clinicalLinkEn: 'Shifts away from goal-directed model-based control toward rigid model-free compulsion appear across OCD and addiction tasks.',
    scientificLimitationTr: 'İki-aşamalı görevlerdeki parametreler bireysel laboratuvar testidir; tanısal kesme noktası yoktur.',
    scientificLimitationEn: 'Task-derived RL parameters currently serve research phenotyping rather than clinical diagnostics.',
    references: ['Gillan, Daw & Robbins Computational Psychiatry']
  },
  {
    id: 'neurotransmitter-co-release-complexity',
    domain: 'neurotransmitters',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'Tek Nöron–Tek Transmitter Kuralının Yıkılışı (Ko-Transmisyon)',
    titleEn: 'Beyond Dale’s Single-Transmitter Rule: Co-Transmission',
    summaryTr: 'Modern sinaps biyolojisi birçok nöronun aynı anda birden fazla iletici (örneğin dopaminle birlikte glutamat/GABA veya nöropeptidler) salgılayabildiğini kanıtlamıştır.',
    summaryEn: 'Many CNS neurons co-release classic fast amino-acid transmitters (glutamate/GABA) alongside slower monoamines or neuropeptides depending on firing frequency.',
    clinicalLinkTr: 'Düşük frekans ile yüksek patlama ateşlemelerinin aynı sinapstan farklı oranlarda peptid vs monoamin salgılaması ilaç yanıtlarındaki karmaşıklığı açıklar.',
    clinicalLinkEn: 'Explains why firing pattern changes produce nonlinear circuit effects across psychiatric medications.',
    scientificLimitationTr: 'Klasik şematik ders kitabı şemaları pedagojik basitleştirme içerir.',
    scientificLimitationEn: 'Simplified textbook synapse diagrams understate frequency-dependent co-release.',
    relatedLabModule: 'synapse',
    references: ['Trudeau Co-Transmission Reviews', 'Kandel Synaptic Transmission']
  },
  {
    id: 'interoception-and-anterior-insula',
    domain: 'circuits_networks',
    evidenceLevel: 'established_neurobiology',
    titleTr: 'İnterosepsiyon, Anterior İnsula & Bedensel Duyum Yorumu',
    titleEn: 'Interoception, Anterior Insula & Somatic Symptom Appraisal',
    summaryTr: 'Kalp atımı, solunum ve iç organlardan gelen afferent bedensel sinyaller beyin sapı–talamus yoluyla posterior/anterior insulaya ulaşır ve duygusal deneyime dönüştürülür.',
    summaryEn: 'Visceral cardiac, respiratory, and autonomic afferent signals ascend to posterior/anterior insula, integrating homeostatic interoception with conscious emotion.',
    clinicalLinkTr: 'Panik bozuklukta artmış interoseptif duyarlılık normal bir kalp atışı sıçramasını felaket alarmı olarak yorumlarken, kronik travma ve depresyonda interoseptif küntleşme (bedeninden kopuk hissetme) görülebilir.',
    clinicalLinkEn: 'Explains amplified somatic alarm in panic disorder and blunted interoceptive awareness in dissociation and severe depression.',
    scientificLimitationTr: 'Kalp atışı sayma testleri tek başına klinik anksiyete tanısı koydurmaz.',
    scientificLimitationEn: 'Heartbeat-counting tasks face psychometric confounding by prior resting heart-rate knowledge.',
    references: ['Craig Anterior Insula Interoception', 'Khalsa et al. Interoception in Psychiatry']
  }
];
