import type { NeuropsychCategory } from './types';

export const NEUROPSYCHIATRY_CATEGORIES: NeuropsychCategory[] = [
  {
    id: 'A',
    code: 'A',
    trSlug: 'norodejeneratif-ve-bilissel',
    enSlug: 'neurodegenerative-and-cognitive',
    nameTr: 'Nörodejeneratif ve Bilişsel Nöropsikiyatri',
    nameEn: 'Neurodegenerative & Cognitive Neuropsychiatry',
    shortTr: 'Demanslar, FTD, Lewy cisimcikli, Huntington ve prion sendromları',
    shortEn: 'Dementias, FTD, Lewy body, Huntington, and prion phenotypes',
    descriptionTr:
      'Kortikal ve subkortikal nörodejeneratif süreçlerin erken psikiyatrik prezentasyonları, davranışsal fenokopiler, antipsikotik duyarlılık riskleri ve ayırıcı tanı çerçevesi.',
    descriptionEn:
      'Early psychiatric presentations of cortical and subcortical neurodegeneration, behavioral phenocopies, neuroleptic sensitivity risks, and differential frameworks.',
    anatomicalFocusTr: 'Prefrontal korteks, entorinal-hipokampal ağ, striatal ve pariyetooksipital devreler',
    anatomicalFocusEn: 'Prefrontal cortex, entorhinal-hippocampal networks, striatal & parieto-occipital circuits',
    schematicKey: 'cortex_limbic',
    accentTone: 'indigo'
  },
  {
    id: 'B',
    code: 'B',
    trSlug: 'serebrovaskuler-ve-vaskuler',
    enSlug: 'cerebrovascular-and-vascular',
    nameTr: 'Serebrovasküler ve Vasküler Nöropsikiyatri',
    nameEn: 'Cerebrovascular & Vascular Neuropsychiatry',
    shortTr: 'İnme sonrası depresyon/apati, PBA, CADASIL ve subkortikal vasküler sendromlar',
    shortEn: 'Post-stroke mood/apathy, PBA, CADASIL, and small-vessel syndromes',
    descriptionTr:
      'Fokal iskemik veya hemorajik lezyonlar ile kronik küçük damar hastalığının yol açtığı duygudurum, motivasyon, duygulanım kontrolü ve yürütücü işlev bozuklukları.',
    descriptionEn:
      'Disorders of mood, motivation, emotional expression, and executive control caused by focal stroke lesions and chronic cerebral small-vessel disease.',
    anatomicalFocusTr: 'Frontal-subkortikal beyaz madde yolakları, talamus ve kortikobulber traktuslar',
    anatomicalFocusEn: 'Frontal-subcortical white matter tracts, thalamus, and corticobulbar pathways',
    schematicKey: 'vascular_subcortical',
    accentTone: 'cyan'
  },
  {
    id: 'C',
    code: 'C',
    trSlug: 'hareket-bozukluklari-ve-bazal-ganglionlar',
    enSlug: 'movement-disorders-and-basal-ganglia',
    nameTr: 'Hareket Bozuklukları ve Bazal Ganglionlar',
    nameEn: 'Movement Disorders & Basal Ganglia',
    shortTr: 'Parkinson psikozu, dürtü kontrol, Tourette, tardif diskinezi, Wilson ve akatizi',
    shortEn: 'PD psychosis, impulse control, Tourette, tardive dyskinesia, Wilson & akathisia',
    descriptionTr:
      'Ekstrapiramidal devrelerin dopaminerjik ve kolinerjik dengesizliklerinden doğan hareket bozuklukları ile iyatrojenik diskinezilerin klinik ayırımı ve tedavisi.',
    descriptionEn:
      'Clinical differentiation and management of movement disorders arising from basal ganglia circuit dysfunction and drug-induced extrapyramidal syndromes.',
    anatomicalFocusTr: 'Nigrostriatal yolak, direkt/indirekt striatothalamokortikal döngüler',
    anatomicalFocusEn: 'Nigrostriatal pathway and direct/indirect striato-thalamo-cortical loops',
    schematicKey: 'basal_ganglia',
    accentTone: 'violet'
  },
  {
    id: 'D',
    code: 'D',
    trSlug: 'epilepsi-ve-nobet-iliskili',
    enSlug: 'epilepsy-and-seizure-related',
    nameTr: 'Epilepsi ve Nöbet İlişkili Nöropsikiyatri',
    nameEn: 'Epilepsy & Seizure-Related Neuropsychiatry',
    shortTr: 'Postiktal psikoz, zorlanmış normalizasyon, TLE, NCSE ve PNES',
    shortEn: 'Postictal psychosis, forced normalization, TLE, NCSE & functional seizures',
    descriptionTr:
      'Nöbetlerin periiktal ve interiktal psikiyatrik yansımaları, nonkonvülzif status epileptikus tuzakları, antiseizure ilaç davranışsal yan etkileri ve psikotrop nöbet eşikleri.',
    descriptionEn:
      'Peri-ictal and interictal psychiatric syndromes, nonconvulsive status mimics, antiseizure behavioral effects, and psychotropic seizure threshold management.',
    anatomicalFocusTr: 'Meziyal temporal lob, amigdala-hipokampal ağ ve frontolimbik yayılım',
    anatomicalFocusEn: 'Mesial temporal lobe, amygdalohippocampal complex, and frontolimbic networks',
    schematicKey: 'temporal_network',
    accentTone: 'indigo'
  },
  {
    id: 'E',
    code: 'E',
    trSlug: 'travmatik-beyin-hasari-ve-konkuzyon',
    enSlug: 'tbi-and-post-concussion',
    nameTr: 'Travmatik Beyin Hasarı ve Post-Konküzyon',
    nameEn: 'TBI & Post-Concussion Syndromes',
    shortTr: 'Hafif/orta-ağır TBH sekelleri, ajitasyon, anosognozi ve CTE kanıt sınırları',
    shortEn: 'Mild to severe TBI sequelae, agitation, anosognosia & CTE boundaries',
    descriptionTr:
      'Diffüz aksonal yaralanma ve frontotemporal kontüzyonlar sonrası gelişen bilişsel yavaşlama, davranışsal disinhibisyon, duygudurum bozuklukları ve rehabilitasyon ilkeleri.',
    descriptionEn:
      'Cognitive slowing, behavioral disinhibition, mood/trauma comorbidity, and rehabilitation principles following diffuse axonal injury and frontotemporal contusions.',
    anatomicalFocusTr: 'Orbitofrontal korteks, anterior temporal kutuplar ve korpus kallozum',
    anatomicalFocusEn: 'Orbitofrontal cortex, anterior temporal poles, and corpus callosum tracts',
    schematicKey: 'frontal_diffuse',
    accentTone: 'cyan'
  },
  {
    id: 'F',
    code: 'F',
    trSlug: 'otoimmun-enflamatuvar-ve-enfeksiyoz',
    enSlug: 'autoimmune-inflammatory-and-infectious',
    nameTr: 'Otoimmün, İnflamatuvar ve Enfeksiyöz SSS',
    nameEn: 'Autoimmune, Inflammatory & Infectious CNS',
    shortTr: 'Anti-NMDAR, LGI1/CASPR2, NPSLE, MS, SREAT/PANS sınırları ve nörosifiliz',
    shortEn: 'Anti-NMDAR, LGI1/CASPR2, NPSLE, MS, SREAT/PANS boundaries & neurosyphilis',
    descriptionTr:
      'Birincil psikoz veya katatoni gibi görünen tedavi edilebilir otoimmün ensefalitler, demiyelinizan hastalıklar ve santral sinir sistemi enfeksiyonlarının erken tanınması.',
    descriptionEn:
      'Early recognition of treatable autoimmune encephalitides, demyelinating disorders, and CNS infections masquerading as primary psychosis, mania, or catatonia.',
    anatomicalFocusTr: 'Limbik yapılar, kan-beyin bariyeri ve perivasküler beyaz madde',
    anatomicalFocusEn: 'Limbic structures, blood-brain barrier, and periventricular white matter',
    schematicKey: 'neuroimmune_bbb',
    accentTone: 'violet'
  },
  {
    id: 'G',
    code: 'G',
    trSlug: 'fonksiyonel-norolojik-bozukluk',
    enSlug: 'functional-neurological-disorder',
    nameTr: 'Fonksiyonel Nörolojik Bozukluk ve Beyin-Beden',
    nameEn: 'Functional Neurological Disorder & Brain-Body Interface',
    shortTr: 'Pozitif klinik bulgular (Hoover), FND tremor/nöbetler, PPPD ve fonksiyonel biliş',
    shortEn: 'Positive clinical signs, functional movement/seizures, PPPD & FCD',
    descriptionTr:
      'Dışlama tanısı değil pozitif muayene bulgularıyla konulan FND fenotipleri, öngörücü işleme nörobiyolojisi, damgalanmasız tanı iletişimi ve multidisipliner rehabilitasyon.',
    descriptionEn:
      'Rule-in diagnosis via positive bedside signs, predictive-processing neurobiology, non-stigmatizing diagnostic communication, and multidisciplinary FND rehabilitation.',
    anatomicalFocusTr: 'Tamamlayıcı motor alan, temporopariyetal bileşke ve limbik-motor arayüz',
    anatomicalFocusEn: 'Supplementary motor area, temporoparietal junction, and limbic-motor interface',
    schematicKey: 'predictive_network',
    accentTone: 'indigo'
  },
  {
    id: 'H',
    code: 'H',
    trSlug: 'norogelisimsel-ve-genetik-sendromlar',
    enSlug: 'neurodevelopmental-and-genetic',
    nameTr: 'Nörogelişimsel ve Genetik Sendromlar',
    nameEn: 'Neurodevelopmental & Genetic Syndromes',
    shortTr: '22q11.2 delesyonu, Frajil X/FXTAS, TSC, erişkin OSB/DEHB ve klinik genetik',
    shortEn: '22q11.2DS, Fragile X/FXTAS, TSC/TAND, adult ASD/ADHD & clinical genetics',
    descriptionTr:
      'Kopya sayısı varyantları, tek gen sendromları ve yaşam boyu nörogelişimsel farklılıkların erişkin psikiyatrideki psikoz, anksiyete, epilepsi ve farmakoterapi yansımaları.',
    descriptionEn:
      'Lifespan neurodevelopmental trajectories, copy-number variants, and single-gene syndromes presenting in adult psychiatry with psychosis, mood, and epilepsy risk.',
    anatomicalFocusTr: 'Gelişimsel sinaptik budanma, frontostriatal ve serebellar devreler',
    anatomicalFocusEn: 'Developmental synaptic pruning, frontostriatal, and cerebello-cortical circuits',
    schematicKey: 'synaptic_developmental',
    accentTone: 'cyan'
  },
  {
    id: 'I',
    code: 'I',
    trSlug: 'uyku-uyaniklik-ve-sirkadiyen-norobiyoloji',
    enSlug: 'sleep-wake-and-circadian-neurobiology',
    nameTr: 'Uyku-Uyanıklık ve Sirkadiyen Nörobiyoloji',
    nameEn: 'Sleep-Wake & Circadian Neurobiology',
    shortTr: 'RBD prodromu, narkolepsi/hipokretin, Kleine-Levin, sirkadiyen ve OSA',
    shortEn: 'RBD prodrome, narcolepsy/orexin, Kleine-Levin, circadian & OSA mimicry',
    descriptionTr:
      'Nörodejenerasyonun erken belirteci olan REM uyku davranış bozukluğu, oreksin eksikliği sendromları, sirkadiyen faz kaymaları ve uykuya bağlı psikiyatrik taklitler.',
    descriptionEn:
      'REM sleep behavior disorder as a synucleinopathy prodrome, hypocretin deficiency, circadian phase misalignment, and sleep-related psychiatric mimics.',
    anatomicalFocusTr: 'Suprakiazmatik çekirdek, lateral hipotalamus (oreksin) ve pontin REM merkezleri',
    anatomicalFocusEn: 'Suprachiasmatic nucleus, lateral hypothalamus (orexin), and pontine REM nuclei',
    schematicKey: 'hypothalamic_circadian',
    accentTone: 'violet'
  },
  {
    id: 'J',
    code: 'J',
    trSlug: 'yatakbasi-muayene-ve-bilissel-degerlendirme',
    enSlug: 'bedside-exam-and-cognitive-assessment',
    nameTr: 'Yatakbaşı Nöropsikiyatrik Muayene ve Bilişsel Değerlendirme',
    nameEn: 'Bedside Neuropsychiatric Exam & Cognitive Assessment',
    shortTr: 'Frontal-subkortikal devreler, ihmal/afazi, deliryum/katatoni ve ölçek yorum ilkeleri',
    shortEn: 'Frontal circuits, neglect/aphasia, delirium/catatonia & scale interpretation',
    descriptionTr:
      'Kortikal lokalizasyon ilkeleri, yürütücü işlev ve dikkat muayenesi kavramları ile tarama araçlarının (telifli madde metinleri olmaksızın) klinik yorumlama ve lisans sınırları.',
    descriptionEn:
      'Cortical localization principles, executive/attention bedside concepts, and clinical interpretation caveats of screening tools without reproducing copyrighted test items.',
    anatomicalFocusTr: 'Dorsolateral, orbitofrontal ve anterior singulat devreler; hemisferik özelleşme',
    anatomicalFocusEn: 'Dorsolateral, orbitofrontal & anterior cingulate circuits; hemispheric lateralization',
    schematicKey: 'circuit_localization',
    accentTone: 'indigo'
  },
  {
    id: 'K',
    code: 'K',
    trSlug: 'norotanisal-yontemler-ve-biyobelirtecler',
    enSlug: 'neurodiagnostic-and-biomarkers',
    nameTr: 'Nörotanısal Yöntemler ve Biyobelirteç Yorumlama',
    nameEn: 'Neurodiagnostic & Biomarker Interpretation',
    shortTr: 'EEG tuzakları, yapısal MRI, FDG/amiloid PET, BOS panelleri, ARIA ve NPH',
    shortEn: 'EEG pitfalls, structural MRI, FDG/amyloid PET, CSF panels, ARIA & NPH',
    descriptionTr:
      'Psikiyatride EEG, yapısal/fonksiyonel görüntüleme, BOS otoantikor ve demans biyobelirteçlerinin endikasyon sınırları, rastlantısal bulgular ve klinik korelasyon kuralları.',
    descriptionEn:
      'Indication thresholds, incidental variant pitfalls, and clinical correlation rules for EEG, neuroimaging, CSF panels, amyloid/tau biomarkers, and ARIA monitoring.',
    anatomicalFocusTr: 'Multimodal elektrofizyoloji, yapısal atrofi paternleri ve BOS dinamikleri',
    anatomicalFocusEn: 'Multimodal electrophysiology, lobar atrophy signatures, and CSF dynamics',
    schematicKey: 'multimodal_imaging',
    accentTone: 'cyan'
  },
  {
    id: 'L',
    code: 'L',
    trSlug: 'noropsikiyatrik-farmakoloji-ve-toksisite',
    enSlug: 'neuropsychiatric-pharmacology-and-toxicity',
    nameTr: 'Nöropsikiyatrik Farmakoloji ve İyatrojenik Toksisite',
    nameEn: 'Neuropsychiatric Pharmacology & Iatrogenic Toxicity',
    shortTr: 'Steroid psikozu, DAWS, antikolinerjik yük, valproat amonyağı, SILENT ve ICANS',
    shortEn: 'Steroid syndromes, DAWS, anticholinergic burden, hyperammonemia & ICANS',
    descriptionTr:
      'Nörolojik, immünolojik ve psikotrop tedavilerin neden olduğu akut ensefalopati, yoksunluk, kalıcı nörotoksisite ve yaşamı tehdit eden toksidromların ayırıcı triyajı.',
    descriptionEn:
      'Differential triage of acute encephalopathy, dopaminergic withdrawal, persistent neurotoxicity, and life-threatening toxidromes induced by CNS and systemic therapies.',
    anatomicalFocusTr: 'Santral reseptör toksisitesi, üre döngüsü, serebellar Purkinje ve sitokin yolakları',
    anatomicalFocusEn: 'Central receptor toxicity, urea cycle, cerebellar Purkinje & cytokine pathways',
    schematicKey: 'receptor_toxicity',
    accentTone: 'violet'
  }
];

export const NEUROPSYCHIATRY_CATEGORY_MAP: Record<string, NeuropsychCategory> = Object.fromEntries(
  NEUROPSYCHIATRY_CATEGORIES.map((c) => [c.id, c])
);
