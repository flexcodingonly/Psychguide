import type { NavSection, UserPortalMode } from '../../types';
import type { ExperimentalSceneKey } from '../ExperimentalLabView';

export interface LabRelatedLink {
  labelTr: string;
  labelEn: string;
  portal: UserPortalMode;
  section?: NavSection;
  targetId?: string;
}

export interface LabResearchNote {
  backgroundTr: string;
  backgroundEn: string;
  assumptionsTr: string;
  assumptionsEn: string;
  clinicalRelevanceTr: string;
  clinicalRelevanceEn: string;
  limitationsTr: string;
  limitationsEn: string;
  referenceIds: string[];
  relatedLinks: LabRelatedLink[];
}

/**
 * Curated "Behind the Model" / Research Notes per 3D simulation.
 * Strictly grounded in existing repository monographs, guidelines, and studies;
 * clearly distinguishes conceptual teaching models from validated clinical instruments.
 */
export const LAB_RESEARCH_NOTES: Record<ExperimentalSceneKey, LabResearchNote> = {
  interactions: {
    backgroundTr:
      'Psikotrop ilaç etkileşimleri sıklıkla hepatik CYP450 izoenzimleri (CYP1A2, CYP2D6, CYP3A4), renal tübüler klirens (lityum) ve farmakodinamik kesişimler (serotonerjik yük, QTc uzaması) üzerinden ortaya çıkar.',
    backgroundEn:
      'Psychotropic interactions primarily arise through hepatic CYP450 isoenzymes (CYP1A2, CYP2D6, CYP3A4), renal tubular handling (lithium), and pharmacodynamic convergence (serotonergic toxicity, QTc prolongation).',
    assumptionsTr:
      'Bu 3D ağ yalnızca seçilmiş yüksek riskli klinik çiftleri şematik düğümler olarak görselleştirir; doz bağımlılığını, genotipik metabolizör durumunu ve hastaya özgü komorbiditeleri modellemez.',
    assumptionsEn:
      'This 3D graph renders selected high-salience clinical pairs as schematic nodes; it does not compute dose-response kinetics, CYP2D6/2C19 metabolizer phenotypes, or patient comorbidities.',
    clinicalRelevanceTr:
      'Fluvoksamin–klozapin, NSAİİ/tiyazid–lityum ve MAOİ–SSRI gibi kritik etkileşimlerin kavramsal kümelenmesini hızlı biçimde hatırlatır.',
    clinicalRelevanceEn:
      'Helps clinicians visually organize critical clusters such as fluvoxamine–clozapine, NSAID/thiazide–lithium, and MAOI–SSRI contraindications.',
    limitationsTr:
      'Eğitim amaçlı kavramsal modeldir. Reçeteleme kararları platformdaki İlaç Etkileşim Aracı ve güncel resmi KÜB / FDA / EMA monograflarıyla doğrulanmalıdır.',
    limitationsEn:
      'Conceptual educational model only. Verify prescribing choices with the clinical Drug Interaction tool and official SmPC / FDA / TITCK labeling.',
    referenceIds: ['maudsley', 'stahl', 'fda_clozapine_2025'],
    relatedLinks: [
      {
        labelTr: 'Klinik Etkileşim Tablosu & Radar',
        labelEn: 'Clinical Interaction Matrix',
        portal: 'professional',
        section: 'tables'
      },
      {
        labelTr: 'CPIC SSRI Farmakogenetik Kılavuzu',
        labelEn: 'CPIC SSRI Pharmacogenetics',
        portal: 'research',
        targetId: 'cpic-ssri-pgx-2023'
      },
      {
        labelTr: 'Klozapin Monografı',
        labelEn: 'Clozapine Monograph',
        portal: 'professional',
        section: 'treatments',
        targetId: 'clozapine'
      }
    ]
  },
  synapse: {
    backgroundTr:
      'Psikotrop ajanların çoğu sinaptik aralıkta taşıyıcı proteinler (SERT, NET, DAT), G-protein kenetli reseptörler (D2, 5-HT2A, M1/M4) veya iyon kanalları (GABA-A) üzerinde agonist, antagonist ya da parsiyel agonist etki gösterir.',
    backgroundEn:
      'Most psychotropics modulate synaptic transmission via monoamine transporters (SERT, NET, DAT), GPCRs (D2, 5-HT2A, M1/M4), or ligand-gated ion channels (GABA-A).',
    assumptionsTr:
      'Reseptör doluluk oranları, veziküler salınım ve akım çizgileri pedagojik ölçekte basitleştirilmiştir; gerçek beyin dokusundaki bölgesel reseptör yoğunluğu ve zamansal adaptasyonu birebir yansıtmaz.',
    assumptionsEn:
      'Receptor occupancy, vesicular release, and particle density are pedagogically simplified and do not mirror regional receptor distribution or downstream transcriptional adaptation.',
    clinicalRelevanceTr:
      'SSRI taşıyıcı blokajı, atipik antipsikotiklerde D2/5-HT2A dengesi ve benzodiazepinlerin GABA-A allosterik modülasyonu arasındaki temel mekanik ayrımı somutlaştırır.',
    clinicalRelevanceEn:
      'Illustrates core mechanistic differences between SERT inhibition, atypical antipsychotic D2/5-HT2A balance, and GABA-A positive allosteric modulation.',
    limitationsTr:
      'Klinik antidepresan veya antipsikotik yanıt tek bir sinaptik moleküle indirgenemez; nöroplastisite ve devre düzeyinde adaptasyon haftalar içinde gelişir.',
    limitationsEn:
      'Clinical antidepressant or antipsychotic response cannot be reduced to acute synaptic occupancy alone; circuit plasticity unfolds over weeks.',
    referenceIds: ['stahl', 'maudsley'],
    relatedLinks: [
      {
        labelTr: 'KarXT (EMERGENT-2) Muskarinik Çalışması',
        labelEn: 'KarXT (EMERGENT-2) Muscarinic Study',
        portal: 'research',
        targetId: 'emergent-2-karxt'
      },
      {
        labelTr: 'Sertralin Monografı',
        labelEn: 'Sertraline Monograph',
        portal: 'professional',
        section: 'treatments',
        targetId: 'sertraline'
      }
    ]
  },
  pk: {
    backgroundTr:
      'Düzenli doz aralıklarında uygulanan ilaçlar genellikle yaklaşık 4–5 eliminasyon yarı ömrü (t1/2) sonrasında doruk (Cmax) ve çukur (Cmin) düzeylerinin dengelendiği kararlı duruma (Css) yaklaşır.',
    backgroundEn:
      'Repeatedly administered medications generally approach steady state (Css), where peak (Cmax) and trough (Cmin) concentrations stabilize after approximately 4–5 elimination half-lives.',
    assumptionsTr:
      'Simülasyon tek kompartmanlı birinci derece doğrusal eliminasyon varsayımı kullanır; fenitoin gibi doğrusal olmayan (sıfırıncı derece) kinetiği veya aktif metabolit birikimini temsil etmez.',
    assumptionsEn:
      'Uses an idealized one-compartment linear first-order elimination assumption; it does not capture non-linear saturation kinetics or active metabolite accumulation (e.g., norfluoxetine).',
    clinicalRelevanceTr:
      'Lityum gibi dar terapötik indeksli ilaçlarda 12 saatlik çukur düzey zamanlamasının, yarı ömür değişimlerinin ve renal klirens düşüşünün klinik anlamını kavramayı kolaylaştırır.',
    clinicalRelevanceEn:
      'Clarifies why trough monitoring (e.g., 12-hour post-dose lithium levels), half-life differences, and renal clearance shifts alter steady-state safety margins.',
    limitationsTr:
      'Bireysel plazma konsantrasyonu tahmini veya doz hesaplayıcı değildir. Doz kararlarında gerçek serum düzeyleri, CrCl ve klinik muayene esas alınmalıdır.',
    limitationsEn:
      'Not a patient-specific plasma prediction or dosing calculator. Clinical dosing requires measured serum concentrations, CrCl assessment, and physician evaluation.',
    referenceIds: ['extrip_lithium', 'maudsley', 'maudsley_deprescribing_2024'],
    relatedLinks: [
      {
        labelTr: 'Lityum Monografı & İzlem',
        labelEn: 'Lithium Monograph & Monitoring',
        portal: 'professional',
        section: 'treatments',
        targetId: 'lithium'
      },
      {
        labelTr: 'Kreatinin Klirensi (CrCl) Aracı',
        labelEn: 'Clinical Calculators & CrCl',
        portal: 'professional',
        section: 'tables'
      }
    ]
  },
  circuits: {
    backgroundTr:
      'Güncel psikiyatrik nörobiyoloji; majör depresyon, anksiyete ve OKB’de prefrontal korteks (DLPFC/vmPFC), amigdala, hipokampus ve kortiko-striato-talamo-kortikal (CSTC) döngüler arasındaki ağ iletişimine odaklanır.',
    backgroundEn:
      'Contemporary psychiatric neurobiology models mood, anxiety, and obsessive-compulsive phenomena across prefrontal (DLPFC/vmPFC), amygdala, hippocampal, and CSTC network dynamics.',
    assumptionsTr:
      'Gösterilen anatomik düğümler ve sinyal hızları kavramsal şemalardır; fMRI/PET grup ortalamalarından esinlenen didaktik soyutlamalardır.',
    assumptionsEn:
      'Displayed anatomical hubs and pulse velocities are didactic abstractions inspired by neuroimaging literature rather than quantitative fMRI/PET measurements.',
    clinicalRelevanceTr:
      'Yukarıdan aşağı prefrontal regülasyon ile limbik tehdit yanıtı arasındaki dengeyi ve hem psikoterapinin (BDT/ERP) hem farmakoterapinin ağ üzerindeki hedeflerini açıklar.',
    clinicalRelevanceEn:
      'Demonstrates top-down prefrontal regulation versus limbic hyperreactivity and situates CBT/ERP and pharmacotherapy within functional brain networks.',
    limitationsTr:
      'Psikiyatrik tanılar tek bir beyin bölgesine veya devreye indirgenemez ve bu model bireysel nörogörüntüleme ya da tanı aracı değildir.',
    limitationsEn:
      'Psychiatric diagnoses cannot be reduced to a single brain locus; this model does not represent diagnostic neuroimaging.',
    referenceIds: ['dsm5tr', 'canmat_mdd', 'nice_ng222'],
    relatedLinks: [
      {
        labelTr: 'Majör Depresif Bozukluk (Tanı & Tedavi)',
        labelEn: 'Major Depressive Disorder',
        portal: 'professional',
        section: 'disorders',
        targetId: 'mdd'
      },
      {
        labelTr: 'Obsesif-Kompulsif Bozukluk (OKB)',
        labelEn: 'Obsessive-Compulsive Disorder (OCD)',
        portal: 'professional',
        section: 'disorders',
        targetId: 'ocd'
      }
    ]
  },
  sleep: {
    backgroundTr:
      'Normal insan uyku mimarisi yaklaşık 90 dakikalık döngüler halinde N1, N2, yavaş dalga N3 uykusu ve REM evreleri arasında ilerler; iki süreçli uyku modeli homeostatik uyku basıncı (S) ile suprakiazmatik sirkadiyen süreci (C) birleştirir.',
    backgroundEn:
      'Human sleep architecture cycles approximately every 90 minutes across N1, N2, slow-wave N3, and REM stages, regulated by homeostatic sleep drive (Process S) and the suprachiasmatic circadian clock (Process C).',
    assumptionsTr:
      'Kafein yükü ve akşam mavi ışık maruziyeti gibi kaydırıcılar, REM gecikmesi ve N3 derinliği üzerindeki yönlü etkiyi göstermek üzere şematize edilmiştir.',
    assumptionsEn:
      'Sliders for evening light exposure and caffeine load illustrate directional shifts in circadian phase and slow-wave depth rather than polysomnographic outputs.',
    clinicalRelevanceTr:
      'İnsomnia, bipolar bozuklukta uyku-uyanıklık ritmi kırılganlığı ve depresyonda REM mimarisi değişikliklerinin hastaya ve klinisyene anlatımında kullanılır.',
    clinicalRelevanceEn:
      'Supports psychoeducation around insomnia, circadian vulnerability in bipolar spectrum disorders, and REM architecture alterations in mood disorders.',
    limitationsTr:
      'Polisomnografi (PSG) veya aktigrafi yerine geçmez; uyku bozukluklarının tanısı klinik değerlendirme gerektirir.',
    limitationsEn:
      'Does not substitute for polysomnography (PSG) or actigraphy; clinical sleep diagnosis requires formal medical evaluation.',
    referenceIds: ['aasm_rls_2025', 'dsm5tr', 'who_icd11'],
    relatedLinks: [
      {
        labelTr: 'İnsomnia Bozukluğu Kılavuzu',
        labelEn: 'Insomnia Disorder Guide',
        portal: 'professional',
        section: 'disorders',
        targetId: 'insomnia'
      },
      {
        labelTr: 'Daridoreksant Lancet Faz 3 Analizi',
        labelEn: 'Daridorexant Lancet Neurology Trial',
        portal: 'research',
        targetId: 'daridorexant-lancet-neurol-2022'
      },
      {
        labelTr: 'Uyku Bozuklukları Özel Alanı',
        labelEn: 'Sleep Medicine Special Area',
        portal: 'professional',
        section: 'special_areas',
        targetId: 'sleep-disorders'
      }
    ]
  },
  hpa: {
    backgroundTr:
      'Hipotalamus (CRH) – hipofiz (ACTH) – adrenal korteks (kortizol) ekseni akut stres yanıtını koordine eder ve hipokampal/hipofizer glukokortikoid reseptörleri aracılığıyla negatif geri bildirimle kendini sınırlar.',
    backgroundEn:
      'The hypothalamic (CRH) – pituitary (ACTH) – adrenal cortex (cortisol) axis coordinates acute stress adaptation and self-limits via hippocampal and pituitary glucocorticoid receptor negative feedback.',
    assumptionsTr:
      'Akut ve kronik stres yükünün CRH/kortizol salınımı ile hipokampal geri bildirim üzerindeki etkisi şematik akış halkalarıyla temsil edilir.',
    assumptionsEn:
      'Acute versus chronic stress load effects on CRH/cortisol output and hippocampal feedback attenuation are depicted through simplified schematic loops.',
    clinicalRelevanceTr:
      'Ağır depresyon, TSSB ve kronik travmada görülebilen otonomik ve nöroendokrin stres regülasyon farklılıklarını görsel çerçeveye oturtur.',
    clinicalRelevanceEn:
      'Frames neuroendocrine stress dysregulation patterns observed across melancholic depression, PTSD, and chronic trauma exposure.',
    limitationsTr:
      'Endokrinoloji laboratuvarı (serum/tükürük kortizolü, deksametazon supresyon testi) yerine geçmez; tanısal biyobelirteç sunmaz.',
    limitationsEn:
      'Not an endocrine laboratory readout or diagnostic biomarker; never substitutes for serum/salivary cortisol testing or clinical workup.',
    referenceIds: ['kaplan_sadock', 'va_dod_ptsd_2023'],
    relatedLinks: [
      {
        labelTr: 'Travma Sonrası Stres Bozukluğu (TSSB)',
        labelEn: 'Post-Traumatic Stress Disorder (PTSD)',
        portal: 'professional',
        section: 'disorders',
        targetId: 'ptsd'
      },
      {
        labelTr: 'STAR*D Klinik Çalışma Analizi',
        labelEn: 'STAR*D Landmark Study Analysis',
        portal: 'research',
        targetId: 'stard-rush-2006'
      }
    ]
  },
  autonomic: {
    backgroundTr:
      'Otonom sinir sistemi sempatik tehdit/mobilizasyon yanıtı ile parasempatik (vagal) regülasyon arasındaki dinamik dengeyi yönetir; kalp hızı değişkenliği (HRV) vagal tonusun dolaylı bir fizyolojik göstergesidir.',
    backgroundEn:
      'The autonomic nervous system balances sympathetic threat mobilization with parasympathetic vagal regulation; heart rate variability (HRV) serves as an indirect physiological index of vagal tone.',
    assumptionsTr:
      'Solunum temposu ve uyarılmışlık parametreleri gerçek zamanlı EKG veya fotopletismografi verisi değil, fizyolojik prensipleri gösteren matematiksel dalga modelleridir.',
    assumptionsEn:
      'Breathing rate and arousal sliders drive deterministic educational waveforms rather than live ECG or photoplethysmography recordings.',
    clinicalRelevanceTr:
      'Panik atakta görülen çarpıntı/nefes darlığı döngüsünün ve yavaş ekspirasyon temelli solunumun parasempatik denge üzerindeki etkisinin hastaya açıklanmasında yararlıdır.',
    clinicalRelevanceEn:
      'Supports patient and trainee education on panic somatic escalation and how paced exhalation engages vagal deceleration.',
    limitationsTr:
      'Kardiyak monitörizasyon veya tıbbi biyogeribildirim cihazı değildir; göğüs ağrısı veya senkopta tıbbi değerlendirme gerekir.',
    limitationsEn:
      'Not a cardiac monitor or medical biofeedback device; unexplained chest pain or syncope requires prompt medical evaluation.',
    referenceIds: ['kaplan_sadock', 'dsm5tr'],
    relatedLinks: [
      {
        labelTr: 'Panik Bozukluk Rehberi',
        labelEn: 'Panic Disorder Reference',
        portal: 'professional',
        section: 'disorders',
        targetId: 'panic'
      },
      {
        labelTr: 'Yaygın Anksiyete Bozukluğu (YAB)',
        labelEn: 'Generalized Anxiety Disorder (GAD)',
        portal: 'professional',
        section: 'disorders',
        targetId: 'gad'
      }
    ]
  },
  neuromodulation: {
    backgroundTr:
      'Girişimsel psikiyatri yöntemleri (rTMS, hızlandırılmış iTBS, tDCS ve EKT) prefrontal–singulat ağ uyarılabilirliğini manyetik indüksiyon, zayıf doğru akım veya kontrollü nöbet eşiği üzerinden modüle eder.',
    backgroundEn:
      'Interventional psychiatry modalities (rTMS, accelerated iTBS, tDCS, and ECT) modulate prefrontal–cingulate network excitability via electromagnetic induction, weak direct current, or controlled seizure induction.',
    assumptionsTr:
      'Bobin konumu, frekans ve enerji parametreleri alan geometrisini didaktik olarak gösterir; gerçek kafa anatomisine özgü sonlu eleman (FEM) elektrik alan hesabı yapmaz.',
    assumptionsEn:
      'Coil geometry, frequency, and intensity sliders illustrate spatial field concepts didactically; they do not perform patient-specific finite-element electric field modeling.',
    clinicalRelevanceTr:
      'Tedaviye dirençli depresyonda sol DLPFC hedeflemesi, EKT endikasyonları ve güncel nöromodülasyon literatürü arasındaki farkları netleştirir.',
    clinicalRelevanceEn:
      'Clarifies left DLPFC targeting in treatment-resistant depression alongside clinical distinctions between rTMS, iTBS, tDCS, and ECT.',
    limitationsTr:
      'Tedavi protokolü veya cihaz dozaj ayarı üretmez. Endikasyon ve kontrendikasyon değerlendirmesi uzman ekip gerektirir.',
    limitationsEn:
      'Does not generate clinical stimulation protocols or treatment dosing; patient eligibility requires specialist clinical screening.',
    referenceIds: ['canmat_mdd', 'nice_ng222', 'tpd_guidelines'],
    relatedLinks: [
      {
        labelTr: 'Stanford SAINT Hızlandırılmış iTBS',
        labelEn: 'Stanford SAINT Accelerated iTBS',
        portal: 'research',
        targetId: 'stanford-saint-itbs'
      },
      {
        labelTr: 'ELEKT-D: Ketamin vs EKT Çalışması',
        labelEn: 'ELEKT-D: Ketamine vs ECT Trial',
        portal: 'research',
        targetId: 'elekt-d-ketamine-vs-ect'
      }
    ]
  },
  mindmap: {
    backgroundTr:
      'Biyopsikososyal psikiyatri formülasyonu klinik semptom kümelerini altta yatan nörobiyolojik süreçler, psikodinamik çatışmalar ve kanıta dayalı farmakolojik/psikoterapötik müdahalelerle ilişkilendirir.',
    backgroundEn:
      'Biopsychosocial psychiatric formulation links clinical symptom clusters with neurobiological processes, psychodynamic themes, and evidence-based pharmacological or psychotherapeutic interventions.',
    assumptionsTr:
      'Üç katmanlı kavramsal ağ, karmaşık psikiyatrik olguların çok eksenli düşünülmesini kolaylaştıran şematik bir öğrenme haritasıdır.',
    assumptionsEn:
      'The three-tier network is a didactic map intended to foster integrative clinical formulation rather than an algorithmic diagnostic decision tree.',
    clinicalRelevanceTr:
      'Eğitimde belirti–mekanizma–tedavi köprülerinin kurulmasını destekler ve indirgemeci tek-neden açıklamalarının önüne geçer.',
    clinicalRelevanceEn:
      'Supports integrative case formulation by linking symptom presentation, mechanistic hypotheses, and multimodal care.',
    limitationsTr:
      'Tanı ölçütü (DSM-5-TR / ICD-11) veya klinik karar algoritması değildir; doğrudan portal içi tanı modüllerine yönlendirici bir haritadır.',
    limitationsEn:
      'Not a diagnostic criteria engine (DSM-5-TR / ICD-11) or treatment algorithm; serves as a conceptual navigation map across platform modules.',
    referenceIds: ['dsm5tr', 'who_icd11', 'oxford_psychiatry'],
    relatedLinks: [
      {
        labelTr: 'Tanılar (DSM-5-TR / ICD-11)',
        labelEn: 'Disorders Reference',
        portal: 'professional',
        section: 'disorders'
      },
      {
        labelTr: 'Nöropsikiyatri & Tıbbi Ayrım',
        labelEn: 'Neuropsychiatry & Differential',
        portal: 'professional',
        section: 'special_areas',
        targetId: 'neuropsychiatry'
      }
    ]
  },
  defense: {
    backgroundTr:
      'Psikodinamik ego psikolojisinde savunma mekanizmaları (Vaillant hiyerarşisi: ilkel/narsistik, nevrotik ve olgun savunmalar) içsel dürtü çatışmaları ile dış gerçeklik arasındaki kaygıyı düzenler.',
    backgroundEn:
      'In psychodynamic ego psychology, defense mechanisms (Vaillant hierarchy: primitive/narcissistic, neurotic, and mature) mediate between internal drive tension, reality constraints, and signal anxiety.',
    assumptionsTr:
      'Katmanlı kalkan geometrisi kuramsal bir psikodinamik metafordur; psikometrik savunma ölçeği veya kişilik testi puanlaması değildir.',
    assumptionsEn:
      'Concentric shield layers represent a theoretical psychodynamic metaphor rather than a psychometric defense inventory or personality assessment.',
    clinicalRelevanceTr:
      'Bölme (splitting), yansıtmalı özdeşim, bastırma, entelektüalizasyon ve yüceltme gibi kavramların klinik görüşmede tanınmasını kolaylaştırır.',
    clinicalRelevanceEn:
      'Clarifies clinical recognition of defenses such as splitting, projective identification, repression, intellectualization, and sublimation.',
    limitationsTr:
      'Kişilik bozukluğu tanısı koymaz ve psikoterapi formülasyonunun yerini tutmaz.',
    limitationsEn:
      'Does not diagnose personality pathology or replace supervised psychodynamic case formulation.',
    referenceIds: ['oxford_psychiatry', 'kaplan_sadock'],
    relatedLinks: [
      {
        labelTr: 'Psikodinamik İçgörüler & Savunma Rehberi',
        labelEn: 'Psychodynamic Insights & Defenses',
        portal: 'psychodynamic',
        targetId: '1'
      },
      {
        labelTr: 'Araştırma Metodolojisi & Kanıt Okuma',
        labelEn: 'Research Methodology & Appraisal',
        portal: 'research',
        targetId: 'methodology'
      }
    ]
  }
};
