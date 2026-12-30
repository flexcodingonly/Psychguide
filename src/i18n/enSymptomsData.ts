// Pure TypeScript module (safe for Node/sitemap scripts and client bundle)
import { AppLanguage } from '../types';
import { COMMON_SYMPTOMS_DATA, CommonSymptomTerm, PsychiatryAZCategory } from '../data/commonSymptomsData';
import {
  ENGLISH_AZ_CATEGORIES,
  ENGLISH_ENTRY_TYPE_LABELS,
  EN_SYMPTOM_SPECIFIC_ENTRIES,
  localizeSymptomReferences
} from './enSymptomsCatalog';
import { PATIENT_GUIDE_REGISTRY } from '../data/publicationRegistry';
import {
  ExpandedAZRouteMeta,
  findExpandedRouteMetaByAnySlug
} from '../data/psychiatryAZ/expandedAZRouteIndex';
import { auditMetaDescriptionQuality, formatCleanMetaDescription } from '../utils/seoDescHelper';

/**
 * High-intent curated English SEO slugs for flagship psychiatry search terms.
 * All remaining terms derive deterministic, collision-free slugs from englishTerm.
 */
const CURATED_EN_SLUGS: Record<string, string> = {
  'mani-nedir': 'what-is-mania',
  'psikoz-nedir': 'what-is-psychosis',
  'hipomani-nedir': 'what-is-hypomania',
  'anhedoni-nedir': 'what-is-anhedonia',
  'dissosiyasyon-nedir': 'what-is-dissociation',
  'depersonalizasyon-nedir': 'what-is-depersonalization',
  'derealizasyon-nedir': 'what-is-derealization',
  'katatoni-nedir': 'what-is-catatonia',
  'halusinasyon-nedir': 'what-is-hallucination',
  'hezeyan-nedir': 'what-is-delusion',
  'obsesyon-nedir': 'what-is-obsession',
  'kompulsiyon-nedir': 'what-is-compulsion',
  'ruminasyon-nedir': 'what-is-rumination',
  'deliryum-nedir': 'what-is-delirium',
  'akatizi-nedir': 'what-is-akathisia',
  'panik-atak-nedir': 'what-is-panic-attack',
  'flashback-nedir': 'what-is-flashback',
  'somatizasyon-nedir': 'what-is-somatization',
  'avolisiyon-nedir': 'what-is-avolition',
  'aloji-nedir': 'what-is-alogia',
  'psikiyatri-nedir': 'what-is-psychiatry',
  'psikiyatrist-nedir': 'what-is-a-psychiatrist',
  'psikiyatrist-psikolog-farki': 'psychiatrist-vs-psychologist',
  'psikiyatri-neye-bakar': 'what-does-psychiatry-treat'
};

export function toKebabSlug(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 72);
}

export function getSymptomEnSlug(sym: Pick<CommonSymptomTerm, 'slug' | 'englishTerm'>): string {
  if (CURATED_EN_SLUGS[sym.slug]) {
    return CURATED_EN_SLUGS[sym.slug];
  }
  const cleanTerm = sym.englishTerm.split('(')[0].split('/')[0].trim() || sym.englishTerm;
  return toKebabSlug(cleanTerm) || toKebabSlug(sym.englishTerm) || sym.slug;
}

export function getSymptomSlug(sym: Pick<CommonSymptomTerm, 'slug' | 'englishTerm'>, lang: AppLanguage): string {
  return lang === 'en' ? getSymptomEnSlug(sym) : sym.slug;
}

const SYMPTOM_BY_ANY_SLUG: Map<string, CommonSymptomTerm> = (() => {
  const map = new Map<string, CommonSymptomTerm>();
  for (const sym of COMMON_SYMPTOMS_DATA) {
    map.set(sym.slug.toLowerCase(), sym);
    map.set(getSymptomEnSlug(sym).toLowerCase(), sym);
    map.set(toKebabSlug(sym.englishTerm), sym);
  }
  return map;
})();

export function findSymptomByAnySlug(rawSlug: string | undefined): CommonSymptomTerm | undefined {
  if (!rawSlug) return undefined;
  const clean = rawSlug.trim().toLowerCase();
  return SYMPTOM_BY_ANY_SLUG.get(clean);
}

export type ResolvedAZRouteEntry =
  | { kind: 'canonical'; term: CommonSymptomTerm }
  | { kind: 'expanded'; meta: ExpandedAZRouteMeta };

export function findAnyAZEntryBySlug(rawSlug: string | undefined): ResolvedAZRouteEntry | undefined {
  const canonical = findSymptomByAnySlug(rawSlug);
  if (canonical) return { kind: 'canonical', term: canonical };
  const expanded = findExpandedRouteMetaByAnySlug(rawSlug);
  if (expanded) return { kind: 'expanded', meta: expanded };
  return undefined;
}

/**
 * Bidirectional slug normalization for Patient/Everyone disorder routes,
 * derived directly from centralized PATIENT_GUIDE_REGISTRY.
 * e.g. /bireysel/hastalik/depresyon <-> /en/everyone/condition/depression
 */
export const PATIENT_CONDITION_TR_TO_EN: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const guide of PATIENT_GUIDE_REGISTRY) {
    for (const alias of guide.aliases) {
      map[alias] = guide.enSlug;
    }
  }
  return map;
})();

export const PATIENT_CONDITION_EN_TO_TR: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const guide of PATIENT_GUIDE_REGISTRY) {
    for (const alias of guide.aliases) {
      map[alias] = guide.trSlug;
    }
  }
  return map;
})();

export function getLocalizedPatientConditionSlug(rawTarget: string, lang: AppLanguage): string {
  const key = rawTarget.toLowerCase();
  if (lang === 'en') {
    return PATIENT_CONDITION_TR_TO_EN[key] || rawTarget;
  }
  return PATIENT_CONDITION_EN_TO_TR[key] || rawTarget;
}

const DISORDER_TARGET_LABELS_EN: Record<string, string> = {
  depression: 'Depression Guide',
  anxiety: 'Generalized Anxiety Guide',
  panic: 'Panic Disorder Guide',
  bipolar: 'Bipolar Disorder Guide',
  ocd: 'OCD Guide',
  adhd: 'Adult ADHD Guide',
  ptsd: 'PTSD & Trauma Guide',
  social_anxiety: 'Social Anxiety Guide',
  insomnia: 'Chronic Insomnia Guide',
  somatization: 'Somatization & Health Anxiety Guide',
  schizophrenia: 'Schizophrenia & Psychosis Guide',
  eating_disorders: 'Eating Disorders Guide',
  burnout: 'Burnout Guide',
  addiction: 'Addiction & Substance Use Guide',
  grief: 'Prolonged Grief & Adjustment Guide',
  borderline: 'Borderline Personality Disorder Guide',
  specific_phobia: 'Specific Phobias Guide',
  agoraphobia: 'Agoraphobia Guide',
  postpartum: 'Postpartum Depression Guide',
  pmdd: 'PMDD Guide',
  dissociative: 'Dissociative Disorders Guide',
  bdd: 'Body Dysmorphic Disorder Guide',
  trichotillomania: 'Trichotillomania (Hair-Pulling Disorder) Guide',
  dementia: 'Dementia & Neurocognitive Guide',
  autism: 'Autism Spectrum Guide',
  childhood_adhd: 'Childhood ADHD Guide',
  tourette_tic: 'Tourette & Tic Disorders Guide',
  excoriation: 'Excoriation (Skin-Picking) Disorder Guide',
  binge_eating: 'Binge Eating Disorder Guide',
  postpartum_psychosis: 'Postpartum Psychosis Guide',
  selective_mutism: 'Selective Mutism & Anxiety Guide',
  'acil-durumlar': 'Psychiatric Emergencies & Crisis Guide',
  hastaliklar: 'All Mental Health Conditions',
  terapiler: 'Psychotherapy & Treatments Guide'
};

interface EnSymptomOverride {
  label: string;
  shortAnswer: string;
  seoDescription?: string;
  laySynonyms?: string[];
  keySigns?: string[];
  dailyLifeExamples?: string[];
  clinicalFeatures?: string[];
  comparisonWithSimilar?: { comparedTo: string; difference: string }[];
  associatedConditions?: {
    psychiatric: string[];
    medicalNeuroDrug: string[];
    nonPathological: string[];
  };
  evaluationProcess?: string[];
  whenToSeekHelp?: string[];
  emergencySigns?: string[];
  faqs?: { q: string; a: string }[];
}

const CURATED_EN_SYMPTOM_DETAILS: Record<string, EnSymptomOverride> = {
  'mani-nedir': {
    label: 'What is Mania?',
    laySynonyms: ['Manic episode', 'Extreme high energy and sleeplessness', 'Bipolar mania', 'Elevated mood episode'],
    shortAnswer:
      'Mania is an acute medical mood episode characterized by days of persistently elevated, expansive, or intensely irritable mood paired with abnormally increased energy and dramatically reduced need for sleep. While classic in Bipolar I Disorder, medical and substance triggers (corticosteroids, hyperthyroidism, stimulants) must always be ruled out by a physician.',
    keySigns: [
      'Dramatically reduced need for sleep (e.g., feeling fully energized after 2–3 hours of sleep)',
      'Rapid, pressured speech that is difficult to interrupt and racing thoughts (flight of ideas)',
      'Inflated self-esteem or grandiose beliefs about special powers, wealth, or mission',
      'Impulsive high-risk decisions such as reckless spending, risky driving, or uncharacteristic investments'
    ],
    dailyLifeExamples: [
      'Staying awake for three nights straight launching multiple business plans while feeling unstoppable.',
      'Calling friends and colleagues repeatedly in the middle of the night with intense urgency and anger if questioned.'
    ],
    clinicalFeatures: [
      'DSM-5-TR requires at least 7 consecutive days (or any duration if hospitalization is required or psychotic features are present).',
      'Marked functional impairment distinguishes mania from hypomania; psychotic symptoms automatically classify the episode as mania.'
    ],
    comparisonWithSimilar: [
      {
        comparedTo: 'Hypomania',
        difference: 'Hypomania lasts ≥4 days with milder elevation, no psychosis, no hospitalization, and less severe functional breakdown.'
      },
      {
        comparedTo: 'ADHD / Chronic Hyperactivity',
        difference: 'ADHD is a lifelong neurodevelopmental trait starting in childhood, whereas mania is an episodic change from baseline with reduced need for sleep.'
      }
    ],
    associatedConditions: {
      psychiatric: ['Bipolar I Disorder', 'Schizoaffective Disorder (Bipolar Type)', 'Postpartum Mania / Psychosis'],
      medicalNeuroDrug: ['High-dose corticosteroids', 'Hyperthyroidism', 'Stimulants (amphetamines, cocaine)', 'Antidepressant-induced manic switch', 'Frontal lobe lesions / neurosyphilis'],
      nonPathological: ['Brief celebratory excitement (never impairs sleep need or reality testing for days)']
    },
    evaluationProcess: [
      'Urgent psychiatric evaluation including collateral history from family or close contacts (insight is frequently impaired).',
      'Medical rule-out: TSH, CBC, comprehensive metabolic panel, urine toxicology, and medication review (steroids, antidepressants).'
    ],
    whenToSeekHelp: [
      'Sleeping fewer than 3–4 hours per night for several consecutive nights without feeling tired.',
      'Rapidly escalating speech, irritability, or uncharacteristic financial/social risk-taking.'
    ],
    emergencySigns: [
      'Delusions, hallucinations, severe agitation, or refusal of food and fluids.',
      'Any threat of self-harm, aggression, or acute inability to maintain personal safety (call local emergency services—112 EU/TR, 999 UK, 911 or 988 US/CA—or visit the emergency department).'
    ],
    faqs: [
      {
        q: 'Can mania resolve on its own with willpower or rest?',
        a: 'No. Mania is a neurobiological mood episode that typically escalates without medical treatment, increasing financial, relational, and safety risks.'
      },
      {
        q: 'What are first-line treatments for acute mania?',
        a: 'International guidelines (CANMAT/ISBD, NICE, APA) recommend stopping antidepressants and initiating mood stabilizers (lithium, valproate) and/or second-generation antipsychotics.'
      }
    ]
  },
  'psikoz-nedir': {
    label: 'What is Psychosis?',
    laySynonyms: ['Loss of contact with reality', 'Psychotic episode', 'Hearing voices or fixed paranoia'],
    shortAnswer:
      'Psychosis is a clinical syndrome—not a single disease—in which reality testing becomes impaired, causing hallucinations, fixed false beliefs (delusions), or disorganized speech and behavior. Prompt medical assessment is vital to separate primary psychiatric illness from delirium, infection, autoimmune encephalitis, or substance toxicity.',
    keySigns: [
      'Hallucinations such as hearing voices conversing or commenting when no one is present',
      'Fixed delusions (persecutory, referential, grandiose) unshaken by clear counter-evidence',
      'Disorganized speech (derailment, incoherence) or markedly disorganized/catatonic behavior',
      'Social withdrawal, blunted emotional expression, or sudden decline in self-care'
    ],
    dailyLifeExamples: [
      'Believing television broadcasts or license plates contain secret personal messages and taping over phone cameras.',
      'Answering aloud to critical voices that family members cannot hear.'
    ],
    clinicalFeatures: [
      'Shorter Duration of Untreated Psychosis (DUP) strongly predicts better functional recovery.',
      'First-episode psychosis always warrants thorough neurological and toxicological screening.'
    ],
    comparisonWithSimilar: [
      {
        comparedTo: 'Delirium',
        difference: 'Delirium develops abruptly over hours with fluctuating consciousness, disorientation, and visual hallucinations due to an acute medical cause.'
      },
      {
        comparedTo: 'Obsessions / Severe Anxiety',
        difference: 'In OCD or anxiety, the person recognizes intrusive fears as excessive or irrational; in psychosis, reality testing is impaired.'
      }
    ],
    associatedConditions: {
      psychiatric: ['Schizophrenia', 'Brief Psychotic Disorder', 'Schizoaffective Disorder', 'Psychotic Depression or Mania', 'Postpartum Psychosis'],
      medicalNeuroDrug: ['Delirium', 'Anti-NMDA receptor autoimmune encephalitis', 'Cannabis / synthetic cannabinoids / stimulants', 'Temporal lobe epilepsy', 'Parkinson’s / Lewy body dementia'],
      nonPathological: ['Hypnagogic/hypnopompic sleep-transition phenomena', 'Culturally shared spiritual beliefs']
    },
    evaluationProcess: [
      'Comprehensive Mental Status Examination (MSE), collateral history, and safety screening (especially command hallucinations).',
      'First-episode medical workup: CBC, CMP, TSH, B12/folate, urine toxicology, ECG (baseline QTc), and neuroimaging/EEG when indicated.'
    ],
    whenToSeekHelp: [
      'New onset of hearing voices, fixed suspiciousness, or marked behavioral/speech disorganization.',
      'Progressive decline in school, work, or personal hygiene accompanied by unusual perceptual experiences.'
    ],
    emergencySigns: [
      'Command hallucinations instructing self-harm or harm to others.',
      'Acute confusion, fever, stiff neck, seizures, or postpartum onset (call local emergency services—112 EU/TR, 999 UK, 911 US/CA—immediately).'
    ],
    faqs: [
      {
        q: 'Does experiencing psychosis automatically mean schizophrenia?',
        a: 'No. Psychosis can stem from severe depression, bipolar mania, sleep deprivation, medication toxicity, autoimmune conditions, or brief stress-related episodes.'
      },
      {
        q: 'How should family members respond to a delusion?',
        a: 'Avoid arguing harshly or confirming the delusion as factual. Validate the underlying emotion ("I see how frightening this feels") and gently encourage medical evaluation.'
      }
    ]
  },
  'hipomani-nedir': {
    label: 'What is Hypomania?',
    seoDescription:
      'Hypomania is a milder, shorter elevation in mood, energy, and talkativeness (≥4 consecutive days) without psychosis or hospitalization—a hallmark of Bipolar II Disorder.',
    shortAnswer:
      'Hypomania is a milder, shorter-duration elevation in mood, energy, and talkativeness (≥4 consecutive days) without psychosis or hospitalization—a defining feature of Bipolar II Disorder that frequently alternates with severe depressive episodes.',
    laySynonyms: ['Mild mania', 'Bipolar II high phase', 'Elevated energy period']
  },
  'anhedoni-nedir': {
    label: 'What is Anhedonia?',
    shortAnswer:
      'Anhedonia is the markedly diminished capacity to feel pleasure, joy, or interest in once-meaningful activities, food, hobbies, or relationships—a core diagnostic pillar of Major Depressive Disorder and negative symptoms in psychosis.',
    laySynonyms: ['Loss of pleasure', 'Emotional numbness', 'Inability to enjoy anything']
  },
  'dissosiyasyon-nedir': {
    label: 'What is Dissociation?',
    shortAnswer:
      'Dissociation is an involuntary disruption in the normal integration of consciousness, memory, identity, or perception—often emerging as a protective survival response to overwhelming trauma, panic, or extreme stress.',
    laySynonyms: ['Mental detachment', 'Spacing out under stress', 'Dissociative episode']
  },
  'depersonalizasyon-nedir': {
    label: 'What is Depersonalization?',
    shortAnswer:
      'Depersonalization is a distressing yet non-psychotic sensation of feeling detached from one’s own body, voice, or thoughts—as if watching oneself from outside—while reality testing remains intact.',
    laySynonyms: ['Feeling detached from your body', 'Feeling like a robot or observer']
  },
  'derealizasyon-nedir': {
    label: 'What is Derealization?',
    shortAnswer:
      'Derealization is the unsettling sensation that familiar surroundings look foggy, flat, dreamlike, or artificial while knowing reality has not physically changed; frequently triggered by panic attacks, sleep deprivation, or trauma.',
    laySynonyms: ['World feeling unreal or dreamlike', 'Foggy perception']
  },
  'katatoni-nedir': {
    label: 'What is Catatonia?',
    seoDescription:
      'Catatonia is a treatable neuropsychiatric syndrome of stupor, mutism, posturing, waxy flexibility, or agitation across mood, psychotic, and medical illnesses, responsive to lorazepam or ECT.',
    shortAnswer:
      'Catatonia is a treatable neuropsychiatric psychomotor syndrome marked by stupor, mutism, rigid posturing, waxy flexibility, negativism, or sudden purposeless agitation—arising in mood, psychotic, and medical conditions and responding rapidly to lorazepam or ECT.',
    laySynonyms: ['Psychomotor freezing', 'Mutism and rigid posture', 'Catatonic stupor']
  },
  'halusinasyon-nedir': {
    label: 'What is a Hallucination?',
    seoDescription:
      'A hallucination is a vivid auditory, visual, tactile, or olfactory sensory perception occurring without an external stimulus across psychosis, delirium, mood episodes, and neurological illness.',
    shortAnswer:
      'A hallucination is a vivid sensory perception (auditory, visual, tactile, or olfactory) occurring without an external physical stimulus—seen in psychotic disorders, delirium, severe mood episodes, sleep transitions, and neurological conditions.',
    laySynonyms: ['Hearing voices', 'Seeing things not there', 'Sensory hallucination']
  },
  'hezeyan-nedir': {
    label: 'What is a Delusion?',
    shortAnswer:
      'A delusion is a fixed false belief held with firm conviction despite clear contradictory evidence and not explained by cultural or religious norms—requiring careful clinical and medical evaluation.',
    laySynonyms: ['Fixed false belief', 'Paranoid delusion', 'Grandiose belief']
  },
  'obsesyon-nedir': {
    label: 'What is an Obsession?',
    shortAnswer:
      'An obsession is an unwanted, repetitive, intrusive thought, image, or urge that feels alien to one’s values (ego-dystonic) and triggers significant anxiety—central to Obsessive-Compulsive Disorder (OCD).',
    laySynonyms: ['Intrusive thoughts', 'Unwanted repetitive thoughts', 'OCD thoughts']
  },
  'kompulsiyon-nedir': {
    label: 'What is a Compulsion?',
    shortAnswer:
      'A compulsion is a repetitive behavior (washing, checking, ordering) or covert mental ritual (counting, silent reassurance) performed to temporarily neutralize obsessive anxiety or prevent a feared event.',
    laySynonyms: ['Compulsive rituals', 'Repetitive checking or washing', 'Mental neutralizing']
  },
  'ruminasyon-nedir': {
    label: 'What is Rumination?',
    shortAnswer:
      'Rumination is repetitive, passive mental dwelling on distress, regrets, or perceived flaws without moving toward practical problem-solving—a major cognitive amplifier of depression and anxiety.',
    laySynonyms: ['Overthinking past events', 'Repetitive negative thought loop']
  },
  'deliryum-nedir': {
    label: 'What is Delirium?',
    shortAnswer:
      'Delirium is an acute, fluctuating medical emergency of attention, awareness, and cognition developing over hours to days—driven by underlying physiological stressors such as infection, hypoxia, electrolyte shifts, or medication toxicity.',
    laySynonyms: ['Acute confusional state', 'Hospital confusion', 'Fluctuating disorientation']
  },
  'akatizi-nedir': {
    label: 'What is Akathisia?',
    seoDescription:
      'Akathisia is an intensely distressing inner restlessness with a compulsion to pace or shift legs, most commonly caused by antipsychotics or SSRIs and often mistaken for agitation.',
    shortAnswer:
      'Akathisia is an intensely distressing inner sensation of motor restlessness paired with a compulsion to pace, rock, or shift legs—most commonly an adverse effect of antipsychotics or occasionally SSRIs, often misdiagnosed as worsening agitation.',
    laySynonyms: ['Inner restlessness from medication', 'Inability to sit still']
  },
  'psikiyatri-nedir': {
    label: 'What is Psychiatry?',
    laySynonyms: ['Medical specialty of mental health', 'Clinical psychiatry overview', 'Biopsychosocial psychiatry'],
    shortAnswer:
      'Psychiatry is the medical specialty devoted to the prevention, diagnosis, differential evaluation, and evidence-based treatment of mental, emotional, and behavioral disorders. Using a biopsychosocial framework, psychiatry integrates neurobiology, psychological development, medical rule-outs, psychotherapy, and pharmacotherapy.',
    keySigns: [
      'Physician-led biopsychosocial evaluation combining medical workup, Mental Status Examination (MSE), and longitudinal history',
      'Standardized diagnostic frameworks anchored in DSM-5-TR and ICD-11 clinical criteria',
      'Multimodal evidence-based care spanning psychotherapy (CBT, psychodynamic, EMDR, DBT), psychopharmacology, and neuromodulation (ECT, rTMS)'
    ],
    dailyLifeExamples: [
      'Evaluating persistent low mood, panic, or insomnia to distinguish primary psychiatric conditions from endocrine, metabolic, or neurological causes.',
      'Developing an individualized plan combining structured psychotherapy, lifestyle stabilization, and—when clinically indicated—monitored pharmacotherapy.'
    ],
    clinicalFeatures: [
      'Psychiatric evaluation always considers reversible medical and medication causes alongside psychosocial context.',
      'TRPsikiyatri is an independent physician-led educational and scientific reference platform and does not provide clinical appointments, telehealth consultations, or prescriptions.'
    ],
    comparisonWithSimilar: [
      {
        comparedTo: 'Clinical Psychology',
        difference: 'Psychiatry is a medical specialty led by physicians (MD/DO) authorized to perform medical rule-outs and prescribe medications alongside psychotherapy, whereas clinical psychology focuses on psychotherapy and psychometric testing without medical prescribing authority.'
      }
    ],
    associatedConditions: {
      psychiatric: ['Mood Disorders (MDD, Bipolar)', 'Anxiety, OCD & Trauma Disorders', 'Psychotic, Neurodevelopmental, Neurocognitive & Substance Use Disorders'],
      medicalNeuroDrug: ['Endocrine (thyroid, adrenal), neurological (epilepsy, dementia), and autoimmune mimics', 'Medication-induced and substance-related neuropsychiatric syndromes'],
      nonPathological: ['Everyday life stress, uncomplicated grief, and temporary adjustment reactions do not automatically constitute a psychiatric disorder']
    },
    evaluationProcess: [
      'Structured clinical interview, Mental Status Examination (MSE), safety risk assessment, and targeted laboratory or ECG screening when medically indicated.'
    ],
    whenToSeekHelp: [
      'When emotional, cognitive, sleep, or behavioral symptoms persist for weeks or impair work, school, relationships, or self-care.'
    ],
    emergencySigns: [
      'Active suicidal thoughts, self-harm risk, acute confusion/delirium, or severe psychotic agitation require immediate emergency evaluation (112 EU/TR, 999 UK, 911 or 988 US/CA).'
    ],
    faqs: [
      {
        q: 'Does seeing a psychiatrist always mean taking medication?',
        a: 'No. Depending on clinical severity and patient preference, a psychiatrist may recommend psychoeducation, evidence-based psychotherapy, lifestyle adjustments, active monitoring, or pharmacotherapy.'
      },
      {
        q: 'Does TRPsikiyatri offer appointments or online psychiatric consultations?',
        a: 'No. TRPsikiyatri is strictly an independent scientific and educational reference initiative and does not provide medical consultations, prescriptions, or booking services.'
      }
    ]
  },
  'psikiyatrist-nedir': {
    label: 'What is a Psychiatrist and What Do They Do?',
    laySynonyms: ['Psychiatry doctor', 'Medical mental health specialist', 'When to see a psychiatrist'],
    shortAnswer:
      'A psychiatrist is a licensed medical doctor (MD/DO) who completes medical school followed by specialized residency training in psychiatry. Psychiatrists diagnose complex mental health conditions, rule out medical mimics with lab tests or imaging, prescribe and monitor psychiatric medications, and provide psychotherapy.',
    keySigns: [
      'Medical degree plus multi-year specialty residency training in adult or child-adolescent psychiatry',
      'Full authority to perform differential medical diagnosis, order blood work/ECG/neuroimaging, and manage psychotropic interactions',
      'Trained across inpatient, outpatient, emergency, consultation-liaison, and psychotherapeutic care settings'
    ],
    dailyLifeExamples: [
      'Ruling out thyroid dysfunction or arrhythmia before diagnosing and treating recurrent panic attacks.',
      'Monitoring therapeutic serum levels, QTc intervals, and metabolic parameters during lithium, clozapine, or antidepressant therapy.'
    ],
    clinicalFeatures: [
      'Subspecialties include child & adolescent, geriatric, perinatal, addiction, consultation-liaison, forensic, sleep, and neuropsychiatry.',
      'Modern psychiatric care emphasizes shared decision-making grounded in APA, NICE, CANMAT, WHO, and Maudsley guidelines.'
    ],
    comparisonWithSimilar: [
      {
        comparedTo: 'Psychologist / Counselor',
        difference: 'Only a psychiatrist (medical doctor) can conduct full medical differential diagnosis, order medical tests, and prescribe or deprescribe psychotropic medications.'
      }
    ],
    associatedConditions: {
      psychiatric: ['Depressive & Bipolar Disorders', 'Schizophrenia Spectrum & Psychosis', 'Anxiety, OCD, PTSD, ADHD, Sleep, Eating & Substance Use Disorders'],
      medicalNeuroDrug: ['Neuropsychiatric complications of medical illness, delirium, dementia, and medication toxicity'],
      nonPathological: ['Situational distress may be addressed with brief supportive care or referral to psychotherapy']
    },
    evaluationProcess: [
      'Confidential clinical history, Mental Status Examination, review of current medications and medical comorbidities, and collaborative treatment planning.'
    ],
    whenToSeekHelp: [
      'When symptoms last more than two weeks, interfere with daily functioning, involve severe sleep/mood shifts, or require medical or medication evaluation.'
    ],
    emergencySigns: [
      'Suicidal ideation, severe agitation, or acute loss of contact with reality require urgent emergency care (112 EU/TR, 999 UK, 911 or 988 US/CA).'
    ],
    faqs: [
      {
        q: 'What happens during a first psychiatric appointment?',
        a: 'The psychiatrist reviews symptom timeline, sleep and energy patterns, medical history, medications, family background, and goals before outlining diagnostic impressions and options.'
      }
    ]
  },
  'psikiyatrist-psikolog-farki': {
    label: 'Psychiatrist vs Psychologist: Key Differences',
    laySynonyms: ['Difference between psychiatrist and psychologist', 'Who can prescribe psychiatric medication', 'Psychiatrist or therapist'],
    shortAnswer:
      'A psychiatrist is a medical doctor (MD/DO) specialized in psychiatry who can perform medical evaluations, order diagnostic tests, prescribe medications, and deliver psychotherapy. A clinical psychologist holds a graduate degree in psychology (MA/MSc/PhD/PsyD) and specializes in psychotherapy and psychological testing without prescribing medication in most jurisdictions.',
    keySigns: [
      'Training: Medical school + psychiatric residency (Psychiatrist) vs. psychology undergraduate + clinical graduate degree (Clinical Psychologist)',
      'Prescribing & Medical Workup: Medications, lab monitoring, and medical rule-outs are managed by psychiatrists',
      'Collaborative Care: Evidence-based guidelines frequently recommend combined psychiatric and psychological care for moderate-to-severe conditions'
    ],
    dailyLifeExamples: [
      'Consulting a psychiatrist first when severe depression, bipolar symptoms, psychosis, or unexplained physical symptoms require medical rule-out and medication management.',
      'Engaging in weekly CBT, ERP, EMDR, or psychodynamic psychotherapy with a clinical psychologist or psychotherapist-psychiatrist.'
    ],
    clinicalFeatures: [
      'Both psychiatrists and clinical psychologists can train as certified psychotherapists in modalities such as CBT, psychodynamic therapy, DBT, ACT, or EMDR.',
      'Choice of clinician depends on symptom severity, diagnostic complexity, medical comorbidities, and treatment preference.'
    ],
    comparisonWithSimilar: [
      {
        comparedTo: 'Complementary Roles',
        difference: 'Psychiatry and clinical psychology are complementary rather than competing disciplines; coordinated care often yields the strongest outcomes in moderate-to-severe disorders.'
      }
    ],
    associatedConditions: {
      psychiatric: ['Bipolar disorder, schizophrenia, severe MDD, complex OCD, and ADHD strongly benefit from medical psychiatric oversight', 'Mild-to-moderate anxiety, adjustment stress, and relational patterns often respond well to standalone psychotherapy'],
      medicalNeuroDrug: ['Suspected endocrine, neurological, or medication-induced symptoms require physician evaluation'],
      nonPathological: ['Personal growth, life transitions, and workplace stress can be explored effectively in counseling or psychotherapy']
    },
    evaluationProcess: [
      'Verify clinician credentials and licensing; begin with a medical psychiatric evaluation whenever severe functional impairment, safety risks, or physical symptoms are present.'
    ],
    whenToSeekHelp: [
      'If unsure where to start and symptoms markedly disrupt sleep, mood, or daily functioning, scheduling an evaluation with a psychiatrist provides both medical and psychotherapeutic guidance.'
    ],
    emergencySigns: [
      'Immediate safety risks, suicidal plans, or acute psychosis require emergency medical services (112 EU/TR, 999 UK, 911 or 988 US/CA).'
    ],
    faqs: [
      {
        q: 'Do psychiatrists also provide psychotherapy?',
        a: 'Yes. Residency training includes core psychotherapy competencies, and many psychiatrists pursue advanced certification in CBT, psychodynamic therapy, or EMDR.'
      }
    ]
  },
  'psikiyatri-neye-bakar': {
    label: 'What Conditions Does Psychiatry Treat?',
    seoDescription:
      'Psychiatry evaluates and treats mood and anxiety disorders, OCD, PTSD, psychosis, ADHD, sleep, eating, substance use, somatic symptom disorders, delirium, and dementia.',
    laySynonyms: ['Conditions treated by psychiatrists', 'Scope of clinical psychiatry', 'Psychiatric disorders overview'],
    shortAnswer:
      'Psychiatry evaluates and treats mood disorders (depression, bipolar), anxiety and panic disorders, OCD, PTSD, psychotic disorders, ADHD, sleep and eating disorders, substance use disorders, somatic symptom disorders, and neurocognitive conditions such as delirium and dementia.',
    keySigns: [
      'Mood & Anxiety Spectrum: Major Depression, Bipolar I & II, GAD, Panic Disorder, Social Anxiety, Specific Phobias',
      'OCD, Trauma & Psychosis Spectrum: OCD, BDD, PTSD, Complex PTSD, Schizophrenia, Schizoaffective Disorder',
      'Neurodevelopmental, Behavioral & Medical-Psychiatric Care: ADHD, Autism, Insomnia, Eating Disorders, Addiction, Delirium, and Dementia'
    ],
    dailyLifeExamples: [
      'Addressing persistent health anxiety or distressing physical symptoms after medical evaluations exclude acute organ disease.',
      'Managing perinatal mood episodes during pregnancy/postpartum or cognitive-behavioral changes in older adults.'
    ],
    clinicalFeatures: [
      'Core psychiatric subspecialties cover Adult, Child & Adolescent, Geriatric, Perinatal, Addiction, Consultation-Liaison, Sleep, Neuropsychiatry, and Forensic Psychiatry.',
      'Non-psychiatric medical causes are systematically screened so treatable physical conditions are never missed.'
    ],
    comparisonWithSimilar: [
      {
        comparedTo: 'Neurology',
        difference: 'Neurology focuses primarily on structural, vascular, and electrical nervous-system disorders (stroke, epilepsy, MS), whereas psychiatry focuses on mood, thought, perception, and behavioral syndromes; both specialties collaborate closely in dementia, delirium, and functional neurological disorders.'
      }
    ],
    associatedConditions: {
      psychiatric: ['Depressive, Bipolar, Anxiety, OCD, Trauma & Psychotic Disorders', 'Personality, Eating, Sleep, Substance Use, Neurodevelopmental & Neurocognitive Disorders'],
      medicalNeuroDrug: ['Psychological and neuropsychiatric manifestations of cancer, cardiovascular disease, endocrine disorders, and neurological illness (Consultation-Liaison Psychiatry)'],
      nonPathological: ['Transient bereavement or situational stress differentiated carefully during clinical assessment']
    },
    evaluationProcess: [
      'Comprehensive history, diagnostic clarification, medical rule-outs, and individualized multimodal care planning.'
    ],
    whenToSeekHelp: [
      'Seek a psychiatric evaluation whenever persistent changes in mood, anxiety, sleep, cognition, perception, or substance use impair daily life.'
    ],
    emergencySigns: [
      'Suicidal crisis, acute delirium/confusion, severe withdrawal, or dangerous agitation require emergency medical attention (112 EU/TR, 999 UK, 911 or 988 US/CA).'
    ],
    faqs: [
      {
        q: 'Can a psychiatrist help with chronic insomnia?',
        a: 'Yes. After ruling out sleep apnea or medical causes, psychiatrists evaluate circadian, mood, and anxiety contributors and coordinate evidence-based care such as CBT-I.'
      }
    ]
  },
  'organik-beyin-sendromu': {
    label: 'Secondary / Medical Psychiatric Syndromes',
    seoDescription:
      'Thyroid disorders, B12/iron deficiency, infections, autoimmune disease, steroids, brain tumors, and epilepsy can mimic psychiatric illness, requiring systematic medical exclusion.',
    shortAnswer:
      'Many medical conditions—including thyroid disorders, vitamin B12 or iron deficiency, infections, autoimmune disease, corticosteroids, brain tumors, and epilepsy—can closely mimic depression, panic attacks, mania, or psychosis, making systematic medical exclusion essential.',
    laySynonyms: ['secondary psychiatric syndrome', 'organic psychiatric mimic', 'medical rule-out in psychiatry']
  },
  'otoimmun-ensefalit-psikoz': {
    label: 'Autoimmune Encephalitis (e.g., Anti-NMDAR)',
    seoDescription:
      'Autoimmune encephalitis (such as anti-NMDA receptor encephalitis) causes rapid-onset psychosis, catatonia, memory loss, seizures, and autonomic instability treatable with early immunotherapy.',
    shortAnswer:
      'Autoimmune encephalitis (most commonly anti-NMDA receptor encephalitis) occurs when antibodies target neuronal receptors, producing rapid-onset psychosis, catatonia, memory loss, seizures, and autonomic instability that can respond dramatically to early immunotherapy.',
    laySynonyms: ['anti-NMDAR encephalitis', 'autoimmune psychosis', 'limbic encephalitis neuropsychiatry']
  },
  'demans-davranissal-belirti': {
    label: 'Behavioral & Psychological Symptoms of Dementia (BPSD)',
    seoDescription:
      'Behavioral and Psychological Symptoms of Dementia (BPSD) include agitation, evening confusion (sundowning), wandering, delusions, sleep reversal, and mood shifts in dementia.',
    shortAnswer:
      'Behavioral and Psychological Symptoms of Dementia (BPSD) encompass agitation, evening confusion ("sundowning"), wandering, theft or misidentification delusions, sleep-wake reversal, and mood changes arising during Alzheimer or other dementias.',
    laySynonyms: ['BPSD', 'sundowning dementia', 'dementia agitation psychosis']
  },
  'snri-nedir': {
    label: 'Serotonin-Norepinephrine Reuptake Inhibitor (SNRI)',
    seoDescription:
      'SNRIs (venlafaxine, duloxetine, desvenlafaxine) inhibit serotonin and norepinephrine reuptake for depression and anxiety while also modulating pain in fibromyalgia and neuropathy.',
    shortAnswer:
      'SNRIs (such as venlafaxine, duloxetine, and desvenlafaxine) inhibit both serotonin and norepinephrine reuptake to treat major depression and anxiety disorders while also modulating descending pain pathways in fibromyalgia and diabetic neuropathy.',
    laySynonyms: ['SNRI antidepressants', 'venlafaxine duloxetine mechanism', 'dual reuptake inhibitor']
  },
  'tedavi-direnci': {
    label: 'Treatment-Resistant Depression & Schizophrenia',
    shortAnswer:
      'Treatment resistance is diagnosis-specific: depression often follows two adequate antidepressant trials, while treatment-resistant schizophrenia requires two adequate antipsychotic trials. Reassess diagnosis, adherence, dosing and other causes of apparent nonresponse.',
    laySynonyms: ['TRD treatment-resistant depression', 'treatment-resistant schizophrenia', 'pseudo-resistance workup']
  },
  'tolerans-vs-bagimlilik': {
    label: 'Tolerance, Physical Dependence vs. Addiction',
    seoDescription:
      'Tolerance (needing higher doses) and physical dependence (discontinuation symptoms on abrupt stopping) differ fundamentally from addiction, which involves craving and compulsive use.',
    shortAnswer:
      'Tolerance (needing higher doses for the same effect) and physical dependence (transient discontinuation symptoms upon abrupt cessation) differ fundamentally from addiction (substance use disorder), which involves craving, loss of control, and compulsive use despite harm.',
    laySynonyms: ['physical dependence vs addiction', 'tolerance vs substance use disorder', 'antidepressant non-addictive']
  },
  'kesilme-sendromu': {
    label: 'Antidepressant Discontinuation Syndrome',
    seoDescription:
      'Abruptly stopping antidepressants (especially short-half-life SSRIs/SNRIs like venlafaxine or paroxetine) can trigger dizziness, flu-like malaise, insomnia, and brief brain zaps within days.',
    shortAnswer:
      'Antidepressant discontinuation syndrome occurs 1–4 days after abruptly stopping or rapidly tapering regular therapy (most often shorter half-life agents like venlafaxine or paroxetine), causing flu-like malaise, dizziness, nausea, insomnia, and brief electric-shock sensations ("brain zaps").',
    laySynonyms: ['SSRI withdrawal brain zaps', 'antidepressant tapering symptoms', 'venlafaxine paroxetine discontinuation']
  },
  'bdt-nedir': {
    label: 'What is Cognitive Behavioral Therapy (CBT)?',
    laySynonyms: ['CBT', 'cognitive restructuring', 'behavioral activation'],
    shortAnswer:
      'CBT is a family of structured, collaborative psychotherapies using an individualized formulation of links between thoughts, emotions, behavior and bodily responses. Techniques can include behavioral activation, graded behavioral experiments, cognitive restructuring and exposure when appropriate. The exact techniques depend on the disorder and protocol; CBT is not one single mechanism applied identically to every condition.',
    keySigns: [
      'Collaborative formulation and measurable goals',
      'Disorder-specific intervention choice',
      'Behavioral activation, experiments and/or cognitive interventions',
      'Regular outcome and safety review'
    ],
    dailyLifeExamples: [
      'Working collaboratively with a therapist on a personalized formulation linking avoidance habits, catastrophic appraisals, and bodily tension.',
      'Testing fearful predictions gradually using planned behavioral experiments rather than forced positive self-talk.'
    ],
    clinicalFeatures: [
      'Evidence supports disorder-specific CBT protocols for depression and several anxiety presentations. In OCD, ERP is a key CBT component; in PTSD, dedicated trauma-focused protocols may be used.',
      'Delivery format and combinations with medication depend on severity, comorbidity, availability and patient preference.'
    ],
    comparisonWithSimilar: [
      {
        comparedTo: 'Other Psychotherapies & Brain Stimulation',
        difference: 'CBT focuses on present maintaining cycles of cognition and behavior; it is distinct from psychodynamic exploration, trauma-focused EMDR processing, comprehensive DBT skills programs, ECT, or cortical magnetic pulses.'
      }
    ],
    associatedConditions: {
      psychiatric: ['Major Depressive Disorder', 'Anxiety Disorders (Panic, GAD, Social Anxiety)', 'OCD (using ERP protocols) and PTSD (trauma-focused protocols)'],
      medicalNeuroDrug: ['Acute mania, severe psychosis, high suicide risk, or medical instability require urgent clinical stabilization before routine outpatient therapy scheduling.'],
      nonPathological: ['Structured problem-solving or stress-management skills outside clinical diagnosis']
    },
    evaluationProcess: [
      'Initial diagnostic interview to establish clinical severity, medical rule-outs, collaborative formulation, and measurable therapy goals.',
      'Regular outcome tracking and safety review throughout treatment.'
    ],
    whenToSeekHelp: [
      'CBT should not be reduced to positive thinking or generic reassurance. Exposure tasks require a clinically appropriate rationale and collaborative planning.',
      'Acute mania, high suicide risk or medical instability require appropriate assessment and care beyond routine CBT scheduling.'
    ],
    emergencySigns: [
      'Acute suicidal ideation, severe self-harm risk, acute mania, or medical emergency requires immediate emergency medical services rather than routine outpatient scheduling.'
    ],
    faqs: [
      {
        q: 'Is Cognitive Behavioral Therapy simply replacing negative thoughts with positive ones?',
        a: 'No. CBT is a collaborative, disorder-specific treatment built around an individualized formulation using cognitive evaluation, behavioral activation, and behavioral experiments tailored to each presentation.'
      },
      {
        q: 'Does every condition receive the exact same CBT technique?',
        a: 'No. Protocols differ by diagnosis—such as behavioral activation and cognitive work for depression, ERP components for OCD, or specialized trauma-focused protocols for PTSD.'
      }
    ]
  },
  'emdr-nedir': {
    label: 'What is EMDR Therapy?',
    laySynonyms: ['EMDR therapy', 'trauma-focused psychotherapy', 'bilateral stimulation therapy'],
    shortAnswer:
      'EMDR is a structured, phased, trauma-focused psychotherapy in which distressing memories and associated appraisals are processed while bilateral stimulation may be used. Its full mechanisms and the specific incremental contribution of eye movements remain subjects of research. It is not merely eye movement exercises, nor should rapid universal cures be promised.',
    keySigns: [
      'Phased, trauma-focused treatment',
      'Guideline-supported for PTSD',
      'Preparation and safety matter',
      'Avoid overstating mechanism or comparative efficacy'
    ],
    dailyLifeExamples: [
      'Recalling a past traumatic incident with reduced autonomic alarm after structured stabilization and phased memory reprocessing.',
      'Building grounding and affect-tolerance preparation before engaging trauma memory processing.'
    ],
    clinicalFeatures: [
      'EMDR is among guideline-supported first-line trauma-focused psychotherapies for PTSD.',
      'Preparation, stabilization needs, dissociation, safety and patient preference should shape treatment planning, and delivery requires a properly trained clinician.'
    ],
    comparisonWithSimilar: [
      {
        comparedTo: 'Trauma-Focused CBT & Other Modalities',
        difference: 'EMDR uses phased bilateral stimulation while processing traumatic memories and appraisals, whereas trauma-focused CBT emphasizes structured cognitive/exposure protocols; EMDR is distinct from DBT skills, ECT, or magnetic brain stimulation.'
      }
    ],
    associatedConditions: {
      psychiatric: ['Post-Traumatic Stress Disorder (PTSD)', 'Selected trauma-related presentations'],
      medicalNeuroDrug: ['Consider acute risk, severe dissociation, heavy substance use, and unstable medical/psychiatric comorbidities before initiating trauma processing.'],
      nonPathological: ['Normal bereavement or transient stress reactions without PTSD criteria']
    },
    evaluationProcess: [
      'Trauma, dissociation, substance-use, and acute safety screening conducted by an appropriately trained clinician prior to trauma-processing phases.',
      'Establish window-of-tolerance preparation and safety planning before memory work.'
    ],
    whenToSeekHelp: [
      'Consider acute risk, dissociation, substance use and other comorbidities when planning trauma processing.',
      'Avoid claims that EMDR is uniquely superior for all disorders or that its mechanisms are fully settled.'
    ],
    emergencySigns: [
      'Acute danger, suicidal crisis, severe dissociative decompensation, or unstable substance withdrawal warrants urgent clinical evaluation.'
    ],
    faqs: [
      {
        q: 'Does EMDR erase traumatic memories?',
        a: 'No. EMDR does not erase factual recall; within a structured, phased protocol it helps reprocess distressing trauma memories and appraisals so alarm reactions diminish.'
      },
      {
        q: 'Is EMDR just eye movement exercises?',
        a: 'No. It is a multi-phase trauma-focused psychotherapy requiring preparation, safety planning, and trained clinical delivery; research into the exact incremental role of eye movements continues.'
      }
    ]
  },
  'erp-terapisi': {
    label: 'What is Exposure and Response Prevention (ERP)?',
    laySynonyms: ['ERP for OCD', 'exposure and ritual prevention', 'OCD psychotherapy'],
    shortAnswer:
      'ERP is a CBT-based treatment for obsessive-compulsive disorder. It uses planned, clinically safe contact with obsession-related triggers while preventing rituals, mental compulsions, reassurance seeking and neutralizing responses. The goal is not merely immediate anxiety reduction; it includes new learning that compulsions are not required and greater tolerance of uncertainty.',
    keySigns: [
      'Planned trigger exposure',
      'Prevention of overt and covert rituals',
      'Tolerance of uncertainty and inhibitory learning',
      'Collaborative, safe hierarchy'
    ],
    dailyLifeExamples: [
      'Encountering an intrusive doubt trigger and delaying both visible checking rituals and covert mental neutralizing to learn uncertainty can be tolerated.',
      'Addressing family reassurance accommodation step by step along an agreed exposure hierarchy.'
    ],
    clinicalFeatures: [
      'ERP is a key first-line psychological treatment for OCD. Exposure hierarchies are individualized and include attention to covert rituals and accommodation.',
      'Treatment intensity and possible medication combination depend on severity and preferences.'
    ],
    comparisonWithSimilar: [
      {
        comparedTo: 'Unstructured Talk Therapy & Non-OCD Modalities',
        difference: 'Generic reassurance or endless content debate can reinforce OCD doubt, whereas ERP directly targets ritual prevention and tolerance of uncertainty. ERP is distinct from trauma reprocessing or neuromodulation.'
      }
    ],
    associatedConditions: {
      psychiatric: ['Obsessive-Compulsive Disorder (OCD)', 'Related obsessive-compulsive and phobic presentations'],
      medicalNeuroDrug: ['Heavy benzodiazepine use can dampen inhibitory learning during planned exposure exercises; review medication timing clinically.'],
      nonPathological: ['Everyday caution or reasonable hygiene routines without distressing obsessions or rituals']
    },
    evaluationProcess: [
      'Systematic mapping of obsessions, overt compulsions, covert mental rituals, and accommodation triggers into a collaborative graded hierarchy.',
      'Consent-based pacing with realistic safety boundaries.'
    ],
    whenToSeekHelp: [
      'ERP does not mean ignoring legitimate safety or infection-control requirements.',
      'Avoid coercive or hazardous exposure exercises and do not assume one ERP script applies to every anxiety presentation.'
    ],
    emergencySigns: [
      'Acute suicidal distress or severe functional collapse causing dehydration/malnutrition requires urgent emergency psychiatric care.'
    ],
    faqs: [
      {
        q: 'Does ERP force people into dangerous or unhygienic situations?',
        a: 'No. ERP uses collaborative, clinically safe, consent-based exposure tasks respecting legitimate medical, hygiene, and safety requirements.'
      },
      {
        q: 'Is reducing anxiety right away the main goal of ERP?',
        a: 'No. Beyond anxiety habituation, ERP promotes inhibitory learning and greater tolerance of uncertainty without relying on overt or mental rituals.'
      }
    ]
  },
  'dbt-nedir': {
    label: 'What is Dialectical Behavior Therapy (DBT)?',
    laySynonyms: ['DBT', 'emotion regulation skills therapy', 'Marsha Linehan DBT'],
    shortAnswer:
      'DBT is a structured behavioral psychotherapy integrating acceptance and change principles. Core skills domains include mindfulness, distress tolerance, emotion regulation and interpersonal effectiveness. Comprehensive DBT often combines individual therapy, skills training and therapist-team consultation; isolated skills lessons should not be conflated with the full treatment package.',
    keySigns: [
      'Acceptance and change dialectic',
      'Four core skills domains',
      'Behavior chain analysis and target hierarchy',
      'Distinguish comprehensive DBT from skills-only programs'
    ],
    dailyLifeExamples: [
      'Using behavior chain analysis after an intense interpersonal conflict and applying distress tolerance skills rather than impulsive self-harm.',
      'Balancing emotional validation with structured interpersonal boundary skills.'
    ],
    clinicalFeatures: [
      'DBT has evidence in borderline personality disorder and recurrent self-harm, particularly when emotion dysregulation is prominent; support for other indications differs.',
      'Treatment hierarchies commonly prioritize life-threatening behavior, therapy-interfering behaviors and quality-of-life targets.'
    ],
    comparisonWithSimilar: [
      {
        comparedTo: 'Skills-Only Groups & Other Psychotherapies',
        difference: 'Comprehensive DBT integrates individual psychotherapy, structured skills groups, and team consultation—distinct from standalone breathing exercises, standard CBT cognitive restructuring alone, or brain stimulation.'
      }
    ],
    associatedConditions: {
      psychiatric: ['Borderline Personality Disorder (BPD)', 'Recurrent Self-Harm & Severe Emotion Dysregulation'],
      medicalNeuroDrug: ['Ongoing suicide and medical lethality risk require individualized safety planning and crisis-service access.'],
      nonPathological: ['Everyday emotional reactivity that does not cause recurrent self-harm or severe dysregulation']
    },
    evaluationProcess: [
      'Structured risk assessment, life-threatening target hierarchy planning, and coordination between individual DBT and skills training components.'
    ],
    whenToSeekHelp: [
      'Do not treat DBT as breathing exercises alone or equate standalone skills groups with comprehensive DBT.',
      'Individualized crisis and suicide-risk management are essential where applicable.'
    ],
    emergencySigns: [
      'Active suicidal intent, acute self-injury requiring medical care, or inability to keep safe requires immediate emergency hospital evaluation.'
    ],
    faqs: [
      {
        q: 'Is attending a DBT skills group the same as comprehensive DBT?',
        a: 'No. Comprehensive DBT combines individual therapy, four-module skills training, and therapist-team consultation guided by a target hierarchy.'
      },
      {
        q: 'What are the four core DBT skills modules?',
        a: 'Mindfulness, distress tolerance, emotion regulation, and interpersonal effectiveness—integrating acceptance with behavioral change.'
      }
    ]
  },
  'sema-terapi': {
    label: 'What is Schema Therapy?',
    laySynonyms: ['Early maladaptive schemas', 'Schema modes', 'Jeffrey Young schema therapy'],
    shortAnswer:
      'Schema therapy is an integrative psychotherapy addressing early maladaptive schemas, coping styles and momentary schema modes. It combines cognitive, experiential, behavioral and relationship-focused methods. It does not simply teach positive thinking or claim a single neurobiological mechanism.',
    keySigns: [
      'Schemas, coping styles and modes',
      'Cognitive, experiential and behavioral methods',
      'Attention to relational patterns',
      'Evidence varies by indication'
    ],
    dailyLifeExamples: [
      'Recognizing when a chronic defectiveness or abandonment theme triggers a detached protector or punitive parent mode during relationships.',
      'Gradually building a grounded Healthy Adult response through experiential and relational work.'
    ],
    clinicalFeatures: [
      'Schema therapy has been studied particularly in personality-disorder presentations and chronic patterns. Treatment may be longer and more individualized than brief symptom-focused interventions.',
      'Current comparisons do not support declaring any one psychotherapy universally superior.'
    ],
    comparisonWithSimilar: [
      {
        comparedTo: 'Brief Symptom Therapies & Neuromodulation',
        difference: 'Schema therapy targets longitudinal early maladaptive themes and relational modes over a longer horizon; it is not identical to DBT, standard CBT, trauma-focused EMDR, or medical brain stimulation.'
      }
    ],
    associatedConditions: {
      psychiatric: ['Personality Disorders', 'Chronic, Recurrent Relational & Mood Patterns'],
      medicalNeuroDrug: ['Experiential techniques require careful pacing and clinical safety assessment in patients with complex trauma histories.'],
      nonPathological: ['Reflective self-development without pervasive personality pathology']
    },
    evaluationProcess: [
      'Longitudinal developmental history, schema and mode formulation, and collaborative pacing assessment—especially when trauma histories are present.'
    ],
    whenToSeekHelp: [
      'Experiential techniques need pacing and safety, especially with traumatic histories.',
      'Avoid reducing every symptom to childhood schemas or claiming that schema therapy replaces indicated medical care.'
    ],
    emergencySigns: [
      'Acute suicidal crisis, severe affective instability, or medical emergencies require immediate clinical and hospital evaluation.'
    ],
    faqs: [
      {
        q: 'Is schema therapy proven superior to all other psychotherapies?',
        a: 'No. Evidence varies by indication, and current comparative studies do not support claiming any single psychotherapy is universally superior.'
      },
      {
        q: 'Does schema therapy attribute every psychiatric symptom to childhood schemas?',
        a: 'No. Medical, biological, and acute clinical factors must still be properly evaluated, and experiential work requires safe clinical pacing.'
      }
    ]
  },
  'ekt-nedir': {
    label: 'What is Electroconvulsive Therapy (ECT)?',
    laySynonyms: ['ECT', 'Controlled therapeutic seizure under anesthesia', 'Medical neuromodulation'],
    shortAnswer:
      'ECT is a medical brain-stimulation treatment that deliberately induces a controlled therapeutic seizure using an electrical stimulus under general anesthesia and muscle relaxation. It is not cognitive restructuring, trauma reprocessing or exposure therapy. Indication, consent, anesthesia risks, medical comorbidity and medication interactions are reviewed before treatment, with clinical monitoring during each procedure.',
    keySigns: [
      'Controlled seizure under anesthesia and muscle relaxation',
      'Selected severe depression and catatonia indications',
      'Consent, memory and anesthesia safety',
      'Continuation/relapse prevention planning'
    ],
    dailyLifeExamples: [
      'Delivering hospital-monitored ECT under anesthesia for life-threatening catatonia or severe depressive refusal of food and fluids when rapid response is critical.',
      'Coordinating continuation pharmacotherapy or maintenance strategies following an acute ECT index course to prevent relapse.'
    ],
    clinicalFeatures: [
      'ECT may be considered for severe depression, depression with psychotic features and catatonia, particularly when a rapid response matters. Specialist teams may use it in other carefully selected severe presentations.',
      'Continuation medication, psychotherapy or maintenance strategies may be needed to prevent relapse.'
    ],
    comparisonWithSimilar: [
      {
        comparedTo: 'Non-Invasive Magnetic Stimulation (rTMS)',
        difference: 'ECT requires general anesthesia and muscle relaxation to induce a controlled therapeutic seizure in hospital settings for severe/urgent indications, whereas standard rTMS delivers awake outpatient magnetic pulses without intended seizures.'
      }
    ],
    associatedConditions: {
      psychiatric: ['Severe Major Depression', 'Depression with Psychotic Features', 'Catatonia and Selected Severe Mood Presentations'],
      medicalNeuroDrug: ['Pre-procedural anesthesia evaluation, cardiovascular/intracranial risk review, medication interaction checks, and informed consent are mandatory before treatment.'],
      nonPathological: ['Not indicated for mild everyday distress or routine outpatient stress management']
    },
    evaluationProcess: [
      'Comprehensive psychiatric indication review, pre-anesthesia and medical clearance, baseline cognitive evaluation, medication reconciliation, and documented informed consent.',
      'Continuous physiological and seizure monitoring during each procedure.'
    ],
    whenToSeekHelp: [
      'Potential adverse effects include transient confusion, memory difficulties and anesthesia-related risks.',
      'Individual cognitive outcomes vary; do not call ECT risk-free or claim that memory is always unaffected.'
    ],
    emergencySigns: [
      'Severe catatonia, acute food/fluid refusal, or imminent suicidal crisis requires urgent inpatient hospital assessment rather than routine clinic scheduling.'
    ],
    faqs: [
      {
        q: 'Is ECT performed while awake without anesthesia?',
        a: 'No. Modern ECT is a hospital medical procedure performed under general anesthesia and muscle relaxation with continuous physiological monitoring.'
      },
      {
        q: 'Can ECT affect memory?',
        a: 'Yes. Transient post-procedure confusion and short-term anterograde or retrograde memory difficulties can occur and vary among individuals; risks and benefits are reviewed during informed consent.'
      }
    ]
  },
  'tms-nedir': {
    label: 'What is Transcranial Magnetic Stimulation (rTMS)?',
    laySynonyms: ['rTMS', 'TMS magnetic stimulation', 'Non-invasive cortical neuromodulation'],
    shortAnswer:
      'rTMS is a non-invasive neuromodulation treatment that uses repeated magnetic pulses from a scalp coil to induce electrical currents and modulate cortical circuits. Standard depression protocols are generally delivered while the patient is awake, without routine general anesthesia or an intended therapeutic seizure. It is distinct from ECT and from psychotherapy.',
    keySigns: [
      'Magnetic-pulse modulation of cortical circuits',
      'Usually outpatient and awake',
      'Selected evidence-supported depressive indications',
      'Seizure, implant and mood-switching safety screening'
    ],
    dailyLifeExamples: [
      'Attending scheduled outpatient rTMS sessions while awake and resuming normal daily activities afterward.',
      'Undergoing thorough pre-treatment screening for metallic/electronic implants and seizure history prior to motor-threshold calibration.'
    ],
    clinicalFeatures: [
      'rTMS is used for selected depressive presentations, including when prior treatments have not worked adequately.',
      'Stimulation targets, schedules, protocols and regulatory clearances vary by country/device; certain OCD protocols have separate approvals.'
    ],
    comparisonWithSimilar: [
      {
        comparedTo: 'ECT & Psychotherapies',
        difference: 'Unlike ECT, standard rTMS requires no routine anesthesia and does not aim to induce a seizure; it is also a medical neuromodulation device therapy rather than a form of psychotherapy.'
      }
    ],
    associatedConditions: {
      psychiatric: ['Selected Depressive Presentations (including inadequate response to prior treatments)', 'Device/protocol-specific OCD clearances where approved'],
      medicalNeuroDrug: ['Screen carefully for seizure history, bipolar mood-switching risk, and ferromagnetic or electronic implants in the head/neck region (cochlear implants, aneurysm clips).'],
      nonPathological: ['Not a general wellness or cognitive-enhancement gadget for non-clinical stress']
    },
    evaluationProcess: [
      'Diagnostic review, prior-treatment adequacy check, seizure and mood-switch screening, implant safety verification, and cortical motor-threshold calibration.'
    ],
    whenToSeekHelp: [
      'Common adverse effects include headache and scalp discomfort. Screening must consider seizure risk, possible mood switching, relevant metallic/electronic implants and neurological history.',
      'Effectiveness and durability vary by diagnosis and protocol.'
    ],
    emergencySigns: [
      'Any suspected seizure during treatment, emergent mania/hypomania, or acute suicidal crisis requires immediate medical and psychiatric evaluation.'
    ],
    faqs: [
      {
        q: 'Does rTMS require general anesthesia like ECT?',
        a: 'No. Standard rTMS protocols are delivered in outpatient clinics while the patient is awake without general anesthesia or intended seizures.'
      },
      {
        q: 'Who needs special safety screening before rTMS?',
        a: 'Patients with a seizure history, bipolar spectrum mood-switching vulnerability, or metallic/electronic implants in or near the head and neck require careful pre-treatment medical screening.'
      }
    ]
  }
};

type ClinicalProfileKey =
  | 'bipolar'
  | 'depression'
  | 'anxiety'
  | 'panic'
  | 'ocd'
  | 'ptsd'
  | 'psychosis'
  | 'catatonia'
  | 'akathisia_eps'
  | 'dissoc'
  | 'sleep'
  | 'eating'
  | 'somatic'
  | 'adhd'
  | 'neurodev'
  | 'neurocog'
  | 'personality'
  | 'burnout_grief'
  | 'addiction'
  | 'emergency_tox'
  | 'pharma'
  | 'psychotherapy'
  | 'general_psychiatry'
  | 'pmdd_sexual';

const SLUG_PROFILE_OVERRIDES: Record<string, ClinicalProfileKey> = {
  'katatoni-nedir': 'catatonia',
  'stupor-nedir': 'catatonia',
  'negativizm-nedir': 'catatonia',
  'balmumu-esnekligi': 'catatonia',
  'katalepsi-posturing': 'catatonia',
  'akatizi-nedir': 'akathisia_eps',
  'akut-distoni': 'akathisia_eps',
  'diskinezi-nedir': 'akathisia_eps',
  'tardif-diskinezi': 'akathisia_eps',
  'ilac-parkinsonizmi': 'akathisia_eps',
  'tremor-psikiyatri': 'akathisia_eps',
  'psikiyatri-nedir': 'general_psychiatry',
  'psikiyatrist-nedir': 'general_psychiatry',
  'psikiyatrist-psikolog-farki': 'general_psychiatry',
  'psikiyatri-neye-bakar': 'general_psychiatry',
  'bdt-nedir': 'psychotherapy',
  'emdr-nedir': 'psychotherapy',
  'erp-terapisi': 'psychotherapy',
  'dbt-nedir': 'psychotherapy',
  'sema-terapi': 'psychotherapy',
  'ekt-nedir': 'psychotherapy',
  'tms-nedir': 'psychotherapy',
  'ssri-nedir': 'pharma',
  'snri-nedir': 'pharma',
  'antipsikotik-nedir': 'pharma',
  'duygudurum-duzenleyici': 'pharma',
  'augmentasyon-nedir': 'pharma',
  'remisyon-nedir': 'pharma',
  'relaps-vs-rekurrens': 'pharma',
  'tedavi-direnci': 'pharma',
  'kesilme-sendromu': 'pharma',
  'tolerans-vs-bagimlilik': 'addiction',
  'bagimlilik': 'addiction',
  'serotonin-sendromu': 'emergency_tox',
  'noroleptik-malign-sendrom': 'emergency_tox',
  'qtc-uzamasi-psikiyatri': 'emergency_tox',
  'intihar-dusuncesi': 'emergency_tox',
  'yeme-bozuklugu': 'eating',
  'istah-kilo-degisimi': 'eating',
  'uykusuzluk': 'sleep',
  'hipersomni-nedir': 'sleep',
  'uyku-paralizisi': 'sleep',
  'hipnagojik-varsani': 'sleep',
  'sirkadiyen-ritim-bozuklugu': 'sleep',
  'parasomni-nedir': 'sleep',
  'hastalik-kaygisi': 'somatic',
  'somatik-sanri': 'psychosis',
  'ekbom-sendromu': 'psychosis',
  'capgras-sendromu': 'psychosis',
  'gaslighting-nedir': 'personality',
  'alice-harikalar-diyarinda-sendromu': 'dissoc',
  'ganser-sendromu': 'dissoc',
  'psedohalusinasyon': 'dissoc',
  'deja-vu-psikiyatri': 'dissoc',
  'jamais-vu-nedir': 'dissoc',
  'otoskopik-fenomen': 'dissoc',
  'aleksitimi-nedir': 'neurodev',
  'mutizm-nedir': 'neurodev',
  'ekolali-nedir': 'neurodev',
  'stereotipi-nedir': 'neurodev',
  'ekopraksi-nedir': 'neurodev',
  'disfori-nedir': 'pmdd_sexual',
  'libido-azalmasi': 'pmdd_sexual',
  'mental-yorgunluk': 'burnout_grief',
  'beyin-sisi': 'burnout_grief',
  'tukenmislik': 'burnout_grief',
  'uzamis-yas': 'burnout_grief'
};

const TARGET_KEY_TO_PROFILE: Record<string, ClinicalProfileKey> = {
  bipolar: 'bipolar',
  depression: 'depression',
  anxiety: 'anxiety',
  social_anxiety: 'anxiety',
  specific_phobia: 'anxiety',
  panic: 'panic',
  agoraphobia: 'panic',
  ocd: 'ocd',
  ptsd: 'ptsd',
  schizophrenia: 'psychosis',
  dissociative: 'dissoc',
  insomnia: 'sleep',
  eating_disorders: 'eating',
  somatization: 'somatic',
  adhd: 'adhd',
  autism: 'neurodev',
  tourette_tic: 'neurodev',
  selective_mutism: 'neurodev',
  dementia: 'neurocog',
  borderline: 'personality',
  burnout: 'burnout_grief',
  grief: 'burnout_grief',
  addiction: 'addiction',
  'acil-durumlar': 'emergency_tox',
  pmdd: 'pmdd_sexual',
  terapiler: 'psychotherapy',
  hastaliklar: 'general_psychiatry'
};

const CATEGORY_FALLBACK_PROFILE: Record<PsychiatryAZCategory, ClinicalProfileKey> = {
  'Duygudurum & Affekt': 'depression',
  'Psikoz, Gerçeklik & Algı': 'psychosis',
  'Kaygı, Takıntı & Stres': 'anxiety',
  'Dissosiyasyon & Benlik': 'dissoc',
  'Düşünce Akışı, İçerik & Konuşma': 'psychosis',
  'Psikomotor & Katatonik Belirtiler': 'catatonia',
  'Uyku, Enerji & Biyolojik Ritim': 'sleep',
  'Bellek, Dikkat & Bilişsel İşlevler': 'neurocog',
  'Psikolojik & Kişilerarası Dinamikler': 'personality',
  'Psikodinamik Temel Kavramlar': 'personality',
  'Nöropsikiyatri & Tıbbi Ayrım': 'neurocog',
  'Özel Psikiyatrik Sendromlar': 'psychosis',
  'Psikofarmakoloji, Seyir & Yan Etki': 'pharma',
  'Psikoterapi & Klinik Terimler': 'psychotherapy'
};

function resolveClinicalProfileKey(sym: CommonSymptomTerm): ClinicalProfileKey {
  return (
    SLUG_PROFILE_OVERRIDES[sym.slug] ||
    TARGET_KEY_TO_PROFILE[sym.targetDisorderKey] ||
    CATEGORY_FALLBACK_PROFILE[sym.category] ||
    'general_psychiatry'
  );
}

function enCopulaForSymptomTerm(term: string): 'is' | 'are' {
  if (
    /\s&\s|\sand\s|\b(?:Hallucinations|Delusions|Changes|Disorders|Syndromes|Symptoms|Behaviours|Behaviors|States|Tics|Traits|Fears|Reactions|Effects|Problems|Conditions|Difficulties|Interactions|Responses)\b/i.test(
      term
    )
  ) {
    return 'are';
  }
  return 'is';
}

function getEntityClinicalProfile(sym: CommonSymptomTerm, term: string, entryTypeEn: string) {
  const profiles: Record<
    ClinicalProfileKey,
    {
      signs: string[];
      examples: string[];
      features: string[];
      psych: string[];
      med: string[];
      nonPath: string[];
      evalSteps: string[];
      emergency: string[];
    }
  > = {
    bipolar: {
      signs: [
        `Episodic shift in mood elevation, energy drive, sleep need, or psychomotor tempo consistent with ${term}`,
        'Rapidly accelerated thought flow, pressured speech, or disinhibited goal-directed activity',
        'Alternation with or vulnerability to severe depressive crashes and circadian instability'
      ],
      examples: [
        `Experiencing distinct multi-day shifts in activation, speech tempo, or sleep need characteristic of ${term}.`,
        'Close contacts noticing unusually high energy, irritability, or uncharacteristic risk-taking.'
      ],
      features: [
        `Clinicians distinguish unipolar vs. bipolar polarity, duration thresholds (≥4 days hypomania, ≥7 days mania), and mixed features when assessing ${term}.`,
        'Longitudinal mood charting and collateral family history are essential before initiating antidepressants.'
      ],
      psych: ['Bipolar I & II Disorders', 'Cyclothymic Disorder', 'Schizoaffective Disorder (Bipolar Type)', 'Mixed Mood Episodes'],
      med: ['Hyperthyroidism / thyrotoxicosis', 'High-dose corticosteroids or stimulant intoxication', 'Antidepressant-induced mood switch', 'Sleep deprivation or frontal-lobe pathology'],
      nonPath: ['Brief celebratory excitement without sustained loss of sleep need or impaired judgment'],
      evalSteps: [
        'Structured psychiatric interview screening prior hypomanic/manic episodes, sleep patterns, and safety risk.',
        'Targeted baseline labs (TSH, CBC, CMP, urine toxicology) and medication review before mood-stabilizer care.'
      ],
      emergency: [
        'Complete sleeplessness paired with psychosis, grandiosity, severe agitation, or dangerous impulsivity.',
        'Active suicidal thoughts or inability to maintain personal safety (112 EU/TR, 999 UK, 911 or 988 US/CA).'
      ]
    },
    depression: {
      signs: [
        `Sustained lowering of mood, hedonic capacity, psychomotor pace, or vitality consistent with ${term}`,
        'Concurrent changes in sleep architecture (early awakening or hypersomnia), appetite, and concentration',
        'Measurable functional decline across occupational, academic, or relational roles'
      ],
      examples: [
        `Experiencing persistent emotional heaviness, slowing, or loss of enjoyment characteristic of ${term} over ≥2 weeks.`,
        'Family members observing uncharacteristic withdrawal, tearfulness, or exhaustion unrelieved by rest.'
      ],
      features: [
        `Clinicians evaluate episode duration, melancholic or atypical specifiers, suicide risk, and hidden bipolar history when assessing ${term}.`,
        'Reversible medical contributors (hypothyroidism, anemia, vitamin B12 deficit, sleep apnea) must be excluded.'
      ],
      psych: ['Major Depressive Disorder', 'Persistent Depressive Disorder (Dysthymia)', 'Bipolar Depression', 'Adjustment Disorder with Depressed Mood'],
      med: ['Hypothyroidism and adrenal disorders', 'Iron, vitamin B12, or folate deficiency', 'Obstructive sleep apnea and chronic inflammatory illness', 'Interferon, isotretinoin, beta-blocker, or steroid effects'],
      nonPath: ['Uncomplicated acute bereavement or proportionate situational sadness resolving with support'],
      evalSteps: [
        'Structured mood and suicide-risk evaluation, collateral history, and screening for past mania/hypomania.',
        'Medical rule-out panel (CBC, TSH, vitamin B12, folate, metabolic profile) and medication audit.'
      ],
      emergency: [
        'Active suicidal thoughts, self-harm plans, or psychotic/nihilistic delusions.',
        'Refusal of food and fluids or severe psychomotor stupor (112 EU/TR, 999 UK, 911 or 988 US/CA).'
      ]
    },
    psychosis: {
      signs: [
        `Disturbance in reality testing, belief conviction, sensory perception, or thought form reflecting ${term}`,
        'Fixed idiosyncratic beliefs or perceptual experiences unshaken by contradictory external evidence',
        'Secondary social withdrawal, guardedness, or incongruent emotional expression'
      ],
      examples: [
        `Experiencing vivid perceptual or referential phenomena linked to ${term} that feel completely real despite reassurance.`,
        'Difficulty maintaining coherent conversation or withdrawing from close relationships due to fear or confusion.'
      ],
      features: [
        `Mental Status Examination documents ${term} alongside insight level, conviction strength, and negative symptoms.`,
        'Acute onset, visual predominance, or fluctuating attention strongly requires excluding delirium, autoimmune encephalitis, or substance toxicity.'
      ],
      psych: ['Schizophrenia Spectrum Disorders', 'Delusional Disorder', 'Brief Psychotic Disorder', 'Schizoaffective & Psychotic Mood Disorders'],
      med: ['Acute delirium and metabolic encephalopathy', 'Anti-NMDA receptor autoimmune encephalitis', 'Cannabis, synthetic cannabinoids, stimulants, or steroid toxicity', 'Temporal lobe epilepsy or neurodegenerative conditions'],
      nonPath: ['Hypnagogic/hypnopompic sleep transitions or culturally shared spiritual beliefs'],
      evalSteps: [
        'Comprehensive MSE, collateral family history, and explicit screening for command hallucinations or safety risk.',
        'First-episode workup: vitals, CBC, CMP, TSH, B12, urine toxicology, ECG (baseline QTc), and MRI/EEG when indicated.'
      ],
      emergency: [
        'Command hallucinations or persecutory fears driving self-harm, aggression, or unsafe behavior.',
        'Sudden confusion, high fever, autonomic instability, seizures, or postpartum onset (emergency medical evaluation).'
      ]
    },
    catatonia: {
      signs: [
        `Distinct psychomotor abnormality—stupor, mutism, negativism, posturing, waxy flexibility, or purposeless agitation—consistent with ${term}`,
        'Marked disruption in voluntary movement initiation, speech output, or responsiveness despite preserved wakefulness',
        'Potential autonomic instability (fever, tachycardia, blood pressure swings) signaling malignant progression'
      ],
      examples: [
        `Remaining motionless, mute, or holding unusual postures for prolonged periods characteristic of ${term}.`,
        'Showing sudden involuntary motor resistance or mirroring movements during bedside examination.'
      ],
      features: [
        `Catatonia is a recognizable neuropsychiatric syndrome (assessed with the Bush-Francis Catatonia Rating Scale) arising more frequently in mood disorders and medical illness than schizophrenia alone.`,
        'Recognized promptly, catatonia responds rapidly to lorazepam challenge and Electroconvulsive Therapy (ECT); dopamine-blocking antipsychotics must be used cautiously to avoid malignant worsening.'
      ],
      psych: ['Severe Mood Episodes (Bipolar & Major Depression)', 'Catatonia Associated with Another Mental Disorder', 'Schizophrenia Spectrum Disorders', 'Postpartum Psychiatric Emergencies'],
      med: ['Autoimmune encephalitis (anti-NMDAR)', 'Metabolic encephalopathy, hyponatremia, or CNS infection', 'Neuroleptic Malignant Syndrome (NMS) & serotonin toxicity', 'Benzodiazepine or dopaminergic withdrawal'],
      nonPath: ['Brief stress-induced freezing with intact voluntary responsiveness and rapid recovery'],
      evalSteps: [
        'Immediate bedside Bush-Francis motor exam, vital signs, hydration/nutrition check, and medical rule-out.',
        'Labs (CBC, CMP, CK, TSH, inflammatory/autoimmune workup as indicated), brain imaging/EEG, and monitored benzodiazepine trial.'
      ],
      emergency: [
        'Malignant catatonia: fever, autonomic instability, severe rigidity, elevated CK, or refusal of food and water (urgent inpatient/ICU & ECT care).',
        'Abrupt unresponsiveness requiring exclusion of stroke, non-convulsive status epilepticus, or coma.'
      ]
    },
    akathisia_eps: {
      signs: [
        `Drug-induced motor restlessness, involuntary muscle spasm, rigidity, or abnormal involuntary movements consistent with ${term}`,
        'Clear temporal association with initiating, escalating, combining, or withdrawing dopamine-blocking or serotonergic medications',
        'High distress often mistaken for worsening psychiatric agitation if medication history is overlooked'
      ],
      examples: [
        `Experiencing distressing motor restlessness, involuntary jaw/neck spasms, stiffness, or repetitive orofacial movements linked to ${term}.`,
        'Noticing symptom onset or worsening shortly after a dose increase of an antipsychotic, metoclopramide, SSRI, or mood stabilizer.'
      ],
      features: [
        `Clinical tools such as the Barnes Akathisia Rating Scale (BARS), AIMS, or Simpson-Angus Scale differentiate ${term} from primary anxiety or psychotic agitation.`,
        'Management targets the offending agent (dose adjustment, switching, propranolol/biperiden/VMAT2 inhibitors) rather than escalating antipsychotics.'
      ],
      psych: ['Medication-Induced Movement Disorders (DSM-5-TR)', 'Antipsychotic- or Antiemetic-Related Extrapyramidal Syndromes', 'Bipolar & Psychotic Pharmacotherapy Monitoring'],
      med: ['First- and second-generation antipsychotics, metoclopramide, prochlorperazine', 'Lithium or valproate neurotoxicity (coarse tremor, ataxia)', 'SSRIs/SNRIs (occasional early akathisia or bruxism)', 'Hyponatremia, iron deficiency (akathisia risk), or primary movement disorders'],
      nonPath: ['Mild habitual leg tapping or transient benign caffeine jitteriness without motor compulsion'],
      evalSteps: [
        'Detailed medication timeline (including antiemetics and dose changes), Barnes/AIMS motor examination, and vital signs.',
        'Serum drug levels (lithium/valproate), CK if rigid/febrile, and electrolytes/iron studies as indicated.'
      ],
      emergency: [
        'Acute laryngeal or neck dystonia causing breathing/swallowing difficulty (immediate emergency anticholinergic care).',
        'High fever, lead-pipe rigidity, and confusion (rule out Neuroleptic Malignant Syndrome) or acute suicide crisis driven by severe akathisia.'
      ]
    },
    anxiety: {
      signs: [
        `Elevated threat anticipation, cognitive worry, or social/situational apprehension central to ${term}`,
        'Autonomic tension signals such as muscle tightness, restlessness, trembling, or gastrointestinal discomfort',
        'Behavioral avoidance or safety behaviors restricting daily social or occupational participation'
      ],
      examples: [
        `Experiencing persistent anxious anticipation, embarrassment fear, or threat forecasting linked to ${term}.`,
        'Rehearsing conversations excessively or avoiding specific situations to prevent discomfort.'
      ],
      features: [
        `Clinical evaluation differentiates ${term} across generalized worry, social evaluation fear, and circumscribed specific phobias.`,
        'First-line care centers on Cognitive Behavioral Therapy (CBT/exposure) and, when indicated, SSRI/SNRI pharmacotherapy.'
      ],
      psych: ['Generalized Anxiety Disorder (GAD)', 'Social Anxiety Disorder', 'Specific Phobias', 'Adjustment Disorder with Anxiety'],
      med: ['Hyperthyroidism or cardiac arrhythmias', 'Excessive caffeine, decongestants, or stimulant use', 'Asthma/COPD or vestibular dysfunction', 'Alcohol or benzodiazepine withdrawal'],
      nonPath: ['Proportionate, short-lived caution during genuine threat or normal pre-performance arousal'],
      evalSteps: [
        'Timeline of triggers, avoidance mapping, caffeine/medication review, and differential screening.',
        'Targeted medical rule-out (TSH, vitals, ECG if new cardiopulmonary symptoms appear).'
      ],
      emergency: [
        'New, severe chest pain, fainting, or shortness of breath (rule out acute cardiac/pulmonary emergency first).',
        'Acute panic crisis accompanied by self-harm thoughts or inability to maintain safety (112 EU/TR, 999 UK, 911 or 988 US/CA).'
      ]
    },
    panic: {
      signs: [
        `Abrupt autonomic surge, catastrophic threat misinterpretation, or situational escape avoidance linked to ${term}`,
        'Peak physical symptoms within minutes: palpitations, dyspnea, dizziness, paresthesias, or fear of dying/losing control',
        'Anticipatory dread of recurrent attacks driving avoidance of crowded, enclosed, or unfamiliar spaces'
      ],
      examples: [
        `Experiencing sudden overwhelming panic surges or avoiding transit, bridges, and crowded venues due to ${term}.`,
        'Repeatedly checking pulse or staying near exits for fear of sudden incapacitation.'
      ],
      features: [
        `Assessment distinguishes Panic Disorder and Agoraphobia from medical mimics (arrhythmia, asthma, thyroid storm, hypoglycemia).`,
        'Panic-focused CBT with interoceptive/in-vivo exposure and first-line SSRIs yield high remission rates.'
      ],
      psych: ['Panic Disorder', 'Agoraphobia', 'Post-Traumatic Stress Disorder (cued panic)', 'Generalized Anxiety Disorder'],
      med: ['Cardiac arrhythmias, mitral valve/ischemic events, pulmonary embolism', 'Hyperthyroidism, hypoglycemia, pheochromocytoma (rare)', 'Vestibular disorders, asthma, or excessive caffeine/stimulants'],
      nonPath: ['Single isolated panic reaction during genuine acute danger without persistent anticipatory anxiety'],
      evalSteps: [
        'Rule out cardiac, pulmonary, endocrine, and substance triggers for first-time or atypical attacks.',
        'Map agoraphobic avoidance, safety behaviors, and panic frequency via structured psychiatric assessment.'
      ],
      emergency: [
        'New, unusual, or severe chest pain, radiating arm/jaw pain, syncope, or marked dyspnea requires immediate emergency evaluation.',
        'Severe crisis with suicidal distress (112 EU/TR, 999 UK, 911 or 988 US/CA).'
      ]
    },
    ocd: {
      signs: [
        `Ego-dystonic intrusive thoughts, repetitive urges, or ritualized checking/reassurance cycles central to ${term}`,
        'Significant time burden (>1 hour/day) or acute anxiety when attempting to resist rituals or uncertainty',
        'Brief temporary relief after rituals or reassurance, rapidly followed by renewed doubt'
      ],
      examples: [
        `Feeling compelled to repeat checking, washing, counting, or reassurance questioning to neutralize distress from ${term}.`,
        'Avoiding knives, locks, messages, or loved ones out of fear of acting on unwanted intrusive thoughts.'
      ],
      features: [
        `Clinicians carefully distinguish ego-dystonic OCD intrusions from psychotic delusions (assessing insight and distress) and from generalized worry.`,
        'Exposure and Response Prevention (ERP) and higher-target-dose SSRIs are international first-line treatments.'
      ],
      psych: ['Obsessive-Compulsive Disorder (OCD)', 'Body Dysmorphic Disorder (BDD)', 'Obsessive-Compulsive Personality Traits (ego-syntonic comparison)', 'Tic-Related OCD'],
      med: ['Pediatric neuroimmune post-infectious syndromes (PANDAS/PANS)', 'Dopamine agonist–related impulse/compulsive symptoms', 'Stimulant overuse'],
      nonPath: ['Common occasional intrusive thoughts without distress or healthy double-checking before travel'],
      evalSteps: [
        'Structured severity rating (Y-BOCS), insight assessment, family accommodation review, and tic/depression screening.',
        'Medication reconciliation and targeted pediatric neuroimmune evaluation when abrupt acute childhood onset occurs.'
      ],
      emergency: [
        'Severe secondary depression or suicidal thoughts caused by relentless intrusive doubts.',
        'Compulsive rituals leading to severe self-injury, skin breakdown, or dehydration.'
      ]
    },
    ptsd: {
      signs: [
        `Trauma-linked re-experiencing (flashbacks, nightmares), hypervigilance, emotional numbing, or trigger avoidance reflecting ${term}`,
        'Autonomic hyperarousal with exaggerated startle and persistent sense of current threat',
        'Negative shifts in safety beliefs, self-blame, or detachment from loved ones'
      ],
      examples: [
        `Reliving sensory fragments of a past trauma or scanning surroundings constantly due to ${term}.`,
        'Avoiding specific streets, sounds, conversations, or sleep to prevent intrusive memories.'
      ],
      features: [
        `Evaluation distinguishes acute stress reactions (<1 month) from PTSD (>1 month) and Complex PTSD.`,
        'Trauma-focused psychotherapies (TF-CBT, EMDR, Cognitive Processing Therapy) form cornerstone first-line treatment.'
      ],
      psych: ['Post-Traumatic Stress Disorder (PTSD)', 'Complex PTSD (ICD-11)', 'Acute Stress Disorder', 'Trauma-Related Dissociation'],
      med: ['Post-concussion / traumatic brain injury sequelae', 'Substance/alcohol self-medication and withdrawal', 'Hyperthyroidism or sleep-disordered breathing'],
      nonPath: ['Normal transient shock and acute distress in the days immediately following a traumatic event'],
      evalSteps: [
        'Trauma-informed clinical interview without forced graphic retelling, assessing sleep, dissociation, and safety.',
        'Medical screening for co-occurring head trauma, sleep apnea, or substance misuse.'
      ],
      emergency: [
        'Severe dissociative flashbacks risking accidental injury or acute suicidal crisis (112 EU/TR, 999 UK, 911 or 988 US/CA).'
      ]
    },
    dissoc: {
      signs: [
        `Disruption in integrated consciousness, perception, autobiographical memory, or self-awareness consistent with ${term}`,
        'Episodes frequently precipitated by acute trauma reminders, panic surges, extreme fatigue, or sensory overload',
        'Preserved reality testing in most dissociative states (recognizing sensations feel unreal rather than literally altered)'
      ],
      examples: [
        `Feeling detached, experiencing gaps in recall, or perceiving altered bodily/spatial scale linked to ${term}.`,
        'Noticeable memory blanks or sudden stress-induced perceptual shifts followed by full neurological recovery.'
      ],
      features: [
        `Clinicians carefully distinguish primary dissociative disorders from neurological syndromes—especially migraine aura (AIWS), temporal-lobe epilepsy (déjà vu, autoscopy), and delirium.`,
        'Phase-oriented care prioritizes grounding, safety, and trigger stabilization before trauma processing.'
      ],
      psych: ['Depersonalization/Derealization Disorder', 'Dissociative Amnesia & DID', 'PTSD (Dissociative Subtype)', 'Functional Neurological Symptom Disorder'],
      med: ['Migraine aura (AIWS, visual distortions)', 'Temporal lobe / focal impaired-awareness epilepsy', 'Cannabis, ketamine, or hallucinogen exposure', 'Head trauma, EBV/viral neuro-syndromes, or severe sleep deprivation'],
      nonPath: ['Occasional benign déjà vu, highway hypnosis, or deep absorption in reading'],
      evalSteps: [
        'Trauma-informed psychiatric interview, dissociative screening (DES), and reality-testing assessment.',
        'Neurological exam, EEG, or brain MRI when stereotyped spells, ictal automatisms, migraine, or amnesia/trauma occur.'
      ],
      emergency: [
        'Dissociative fugue wandering into danger, inability to recognize safe surroundings, or self-harm crisis.',
        'Sudden amnesia or perceptual distortion with head trauma, fever, focal weakness, or seizure (emergency medical evaluation).'
      ]
    },
    sleep: {
      signs: [
        `Disruption in sleep initiation, continuity, circadian phase timing, or sleep-wake motor/perceptual boundaries reflecting ${term}`,
        'Daytime fatigue, cognitive slowing, irritability, or circadian misalignment',
        'Bidirectional interaction with mood disorders, anxiety, and stimulant/medication schedules'
      ],
      examples: [
        `Experiencing persistent trouble falling/staying asleep, non-restorative hypersomnia, or sleep-transition phenomena linked to ${term}.`,
        'Noticeable mood worsening or daytime drowsiness following chronic circadian drift.'
      ],
      features: [
        `Assessment separates Insomnia Disorder, Delayed Sleep Phase, Narcolepsy, Parasomnias (NREM vs. REM Sleep Behavior Disorder), and Bipolar sleep-need shifts.`,
        'Cognitive Behavioral Therapy for Insomnia (CBT-I) is first-line for chronic insomnia; RBD in older adults warrants neurology screening for synucleinopathies.'
      ],
      psych: ['Insomnia Disorder', 'Circadian Rhythm Sleep-Wake Disorders', 'Parasomnias & Nightmare Disorder', 'Mood & Anxiety Disorders with Sleep Disruption'],
      med: ['Obstructive sleep apnea & restless legs syndrome (ferritin)', 'REM Sleep Behavior Disorder (RBD) / neurodegenerative risk', 'Narcolepsy, hypothyroidism, or chronic pain', 'Caffeine, stimulants, corticosteroids, or activating antidepressants'],
      nonPath: ['Brief jet lag, shift transitions, or isolated sleep paralysis under acute exhaustion'],
      evalSteps: [
        'Two-week sleep diary, circadian timing audit, caffeine/substance review, and partner history (snoring/dream enactment).',
        'Polysomnography or labs (ferritin, TSH, CBC) when apnea, narcolepsy, or RBD is suspected.'
      ],
      emergency: [
        'Severe microsleeps while driving or operating machinery, injurious sleepwalking, or suicidal crisis linked to severe chronic insomnia.'
      ]
    },
    eating: {
      signs: [
        `Persistent disturbance in eating regulation, weight/shape preoccupation, appetite signaling, or compensatory behaviors reflecting ${term}`,
        'Medical vulnerability involving electrolyte balance, cardiac rhythm, orthostatic stability, and bone density',
        'Frequent interplay with perfectionism, body image distress, mood episodes, or metabolic medication effects'
      ],
      examples: [
        `Restricting nutrition severely, experiencing loss-of-control binge episodes, or noticing marked weight shifts linked to ${term}.`,
        'Using body-checking rituals or feeling intense guilt/distress around meals and weight.'
      ],
      features: [
        `Evaluation distinguishes Anorexia Nervosa, Bulimia Nervosa, Binge-Eating Disorder, ARFID, and psychiatric medication-induced weight/appetite changes (H1/5-HT2C blockade).`,
        'Multidisciplinary care combines nutritional rehabilitation, medical monitoring, and specialized CBT-E or Family-Based Treatment (FBT).'
      ],
      psych: ['Anorexia Nervosa', 'Bulimia Nervosa', 'Binge-Eating Disorder', 'Mood & Psychotropic-Associated Appetite Shifts'],
      med: ['Electrolyte disturbances (hypokalemia, hypophosphatemia / refeeding risk)', 'Bradycardia, orthostatic hypotension, QTc prolongation', 'Thyroid, celiac, GI, or endocrine disease', 'Olanzapine, clozapine, mirtazapine, valproate, or stimulant appetite effects'],
      nonPath: ['Temporary appetite fluctuations during minor acute viral illness or short-term dietary adjustments'],
      evalSteps: [
        'Nutritional history, binge/purge screening, vital signs (orthostatic pulse/BP, BMI), and medication review.',
        'Targeted medical labs (CMP, potassium, magnesium, phosphate, CBC, TSH) and baseline ECG.'
      ],
      emergency: [
        'Syncope, chest pain, severe bradycardia (<40 bpm), critical hypokalemia, or rapid refeeding complications (urgent medical care).'
      ]
    },
    somatic: {
      signs: [
        `Persistent disproportionate health anxiety, disease conviction, or bodily symptom preoccupation consistent with ${term}`,
        'Repeated medical reassurance-seeking or body checking yielding only brief relief',
        'Genuine physical distress requiring respectful collaboration between primary care and psychiatry'
      ],
      examples: [
        `Monitoring normal bodily sensations closely and fearing serious undiagnosed disease despite normal test results.`,
        'Scheduling repeated diagnostic scans or avoiding physical activity out of health fear.'
      ],
      features: [
        `Clinicians validate real bodily distress while distinguishing Illness Anxiety Disorder and Somatic Symptom Disorder from undiagnosed medical illness or somatic delusions.`,
        'CBT targeting health-catastrophizing and scheduled (rather than symptom-driven) primary-care follow-up improve outcomes.'
      ],
      psych: ['Illness Anxiety Disorder', 'Somatic Symptom Disorder', 'Panic Disorder & Health-Focused OCD'],
      med: ['Occult autoimmune, endocrine, neurological, or cardiac disease must be appropriately excluded first'],
      nonPath: ['Realistic temporary worry while awaiting results for a new medical symptom'],
      evalSteps: [
        'Coordinate with primary care to review existing workups without endless duplicate invasive testing.',
        'Screen for panic attacks, OCD checking rituals, and comorbid depression.'
      ],
      emergency: [
        'New acute red-flag physical symptoms (chest pain, focal neurological deficit, high fever) always require standard medical triage.',
        'Severe despair or suicidal ideation from chronic health anxiety (112 EU/TR, 999 UK, 911 or 988 US/CA).'
      ]
    },
    adhd: {
      signs: [
        `Executive regulation challenges—task initiation difficulty, working memory limits, distractibility, or impulsivity—reflecting ${term}`,
        'Lifelong childhood developmental pattern vs. acute adult-onset attentional drift',
        'Emotional frustration, rejection sensitivity, and inconsistent performance despite normal or high intelligence'
      ],
      examples: [
        `Struggling to organize multi-step projects, hold instructions in working memory, or brake impulsive reactions due to ${term}.`,
        'Hyperfocusing intensely on urgent tasks while missing routine deadlines or misplacing everyday items.'
      ],
      features: [
        `Diagnosis requires confirming childhood onset (<12 years) and cross-setting impairment—never mistaking adult ADHD for dementia or delirium.`,
        'Evidence-based care pairs executive-function CBT/scaffolding with monitored stimulant or non-stimulant pharmacotherapy.'
      ],
      psych: ['Adult & Childhood ADHD', 'Mood & Anxiety Disorders (secondary concentration drift)', 'Borderline / Emotional Dysregulation Overlap', 'Sleep-Deprivation Attentional Impairment'],
      med: ['Sleep apnea and chronic sleep restriction', 'Hypothyroidism, iron/ferritin, or vitamin B12 deficiency', 'Substance misuse or sedating medication load'],
      nonPath: ['Normal occasional forgetfulness or fatigue during acute overload without lifelong impairment'],
      evalSteps: [
        'Developmental history from childhood, multi-setting functional review, and validated rating scales (ASRS, DIVA).',
        'Rule out mood, anxiety, sleep disorders, thyroid/B12/iron deficits, and cardiovascular baseline before stimulant prescribing.'
      ],
      emergency: [
        'Severe impulsivity leading to dangerous driving, substance overdose, or acute self-harm crisis (112 EU/TR, 999 UK, 911 or 988 US/CA).'
      ]
    },
    neurodev: {
      signs: [
        `Neurodevelopmental variation in social-emotional communication, motor/vocal tics, repetitive behaviors, or situation-specific speech consistent with ${term}`,
        'Early developmental trajectory shaping sensory processing, emotional labeling, or behavioral flexibility',
        'Frequent co-occurrence with anxiety, OCD traits, or sensory overload'
      ],
      examples: [
        `Exhibiting repetitive motor patterns, echolalia, difficulty verbalizing feelings, or selective silence in specific settings linked to ${term}.`,
        'Requiring predictable routines or low-sensory environments to regulate overwhelm.'
      ],
      features: [
        `Assessment differentiates Autism Spectrum Disorder, Tourette/Tic Disorders, and childhood Selective Mutism from psychosis or adult dementia.`,
        'Support emphasizes behavioral/speech therapy, environmental accommodations, CBIT for tics, and treating co-occurring anxiety.'
      ],
      psych: ['Autism Spectrum Disorder (ASD)', 'Tourette & Persistent Tic Disorders', 'Selective Mutism (Childhood Anxiety)', 'Co-occurring OCD or ADHD'],
      med: ['Congenital hearing/speech impairments', 'Pediatric autoimmune or post-infectious neuropsychiatric syndromes', 'Medication-induced movement side effects (differentiate from tics)'],
      nonPath: ['Normal childhood shyness resolving quickly or benign idiosyncratic habits without impairment'],
      evalSteps: [
        'Developmental milestone review, family/school collateral history, and audiological/speech assessment.',
        'Rule out catatonia or neurological movement disorders when echolalia, echopraxia, or pervasive mutism appears acutely.'
      ],
      emergency: [
        'Abrupt pervasive mutism with fever, rigidity, or severe self-injurious meltdown requires urgent medical evaluation.'
      ]
    },
    neurocog: {
      signs: [
        `Impairment in memory encoding, orientation, executive flexibility, praxis, agnosia, motivation, or disease insight consistent with ${term}`,
        'Acute fluctuating course (delirium) vs. subacute/chronic progressive trajectory (dementia or focal lesion)',
        'Functional impact on managing medications, finances, familiar routes, or self-care'
      ],
      examples: [
        `Struggling to recognize familiar faces/objects, recall recent events, sequence familiar motor tasks, or initiate activity due to ${term}.`,
        'Collateral reports from family noting new disorientation, repetition, or personality/behavioral shifts.'
      ],
      features: [
        `Structured cognitive tools (MMSE, MoCA, 4AT/CAM) paired with collateral history separate delirium, neurodegenerative dementia, depression ("pseudodementia"), and focal stroke syndromes.`,
        'Reversible medical drivers—infections, B12/thyroid deficits, hyponatremia, and anticholinergic polypharmacy—must always be checked first.'
      ],
      psych: ['Delirium (Acute Medical Emergency)', 'Major & Mild Neurocognitive Disorders (Alzheimer, Vascular, Lewy Body, FTD)', 'Secondary Medical Psychiatric Syndromes'],
      med: ['Stroke, subdural hematoma, CNS tumor, or hydrocephalus', 'Wernicke-Korsakoff (thiamine deficiency) & B12/folate/TSH deficits', 'Infections, hypoxia, electrolyte shifts, or anticholinergic/sedative toxicity'],
      nonPath: ['Normal mild word-finding pauses in aging with intact daily independence'],
      evalSteps: [
        'Urgent vitals, bedside cognitive screen (4AT/CAM for delirium; MoCA/MMSE for cognition), and full medication review.',
        'Labs (CBC, CMP, electrolytes, TSH, B12, folate, urinalysis) plus neuroimaging (CT/MRI) or EEG as clinically indicated.'
      ],
      emergency: [
        'Sudden confusion, slurred speech, facial/limb weakness, acute visual hallucinations, or head trauma (call local emergency services immediately: 112 EU/TR, 999 UK, 911 US/CA).'
      ]
    },
    personality: {
      signs: [
        `Enduring relational, emotional-regulation, attachment, or psychological defense patterns associated with ${term}`,
        'Recurring interpersonal polarization, abandonment fear, boundary confusion, or defensive projection',
        'Heightened activation during perceived rejection, intimacy, or authority conflict'
      ],
      examples: [
        `Experiencing rapid shifts between idealizing and devaluing close relationships or repeating painful relational scripts linked to ${term}.`,
        'Recognizing automatic ego defenses or relational manipulation patterns causing chronic distress.'
      ],
      features: [
        `Psychodynamic and personality formulation evaluates ${term} along a spectrum from everyday coping to rigid clinical patterns—never stigmatizing normal human traits.`,
        'Evidence-based psychotherapies (DBT, MBT, TFP, Schema Therapy, psychodynamic therapy) strengthen mentalization and emotional stability.'
      ],
      psych: ['Borderline & Cluster A/B/C Personality Patterns', 'Complex PTSD & Attachment Trauma', 'Adjustment & Mood Comorbidities'],
      med: ['Acute mood episodes or substance disinhibition mimicking stable personality shifts', 'Frontal-lobe behavioral syndromes (when onset is late in life)'],
      nonPath: ['Adaptive ego defenses or ordinary relational conflict during major life stress'],
      evalSteps: [
        'Longitudinal relational and developmental history distinguishing enduring patterns from acute mood/psychotic episodes.',
        'Collaborative psychotherapy formulation identifying triggers, safety plans, and reflective strengths.'
      ],
      emergency: [
        'Acute self-harm urges, impulsive overdose risk, or relational violence threat (112 EU/TR, 999 UK, 911 or 988 US/CA).'
      ]
    },
    burnout_grief: {
      signs: [
        `Prolonged emotional, cognitive, or physical exhaustion, grief longing, or mental fog linked to ${term}`,
        'Persistent mismatch between chronic stress/loss demands and restorative capacity',
        'Overlap with clinical depression, sleep disorders, and reversible medical fatigue'
      ],
      examples: [
        `Experiencing unrelieved work depletion, post-loss yearning, or clouded thinking characteristic of ${term}.`,
        'Noticing that brief rest or weekends off fail to restore concentration and vitality.'
      ],
      features: [
        `Clinicians distinguish ICD-11 occupational burnout (QD85) and Prolonged Grief Disorder from Major Depressive Disorder and post-viral/medical fatigue.`,
        'Targeted medical rule-out (anemia, ferritin, B12, TSH, sleep apnea) prevents missed treatable causes.'
      ],
      psych: ['Occupational Burnout (ICD-11 QD85)', 'Prolonged Grief Disorder', 'Adjustment Disorder & Secondary Depression'],
      med: ['Iron-deficiency anemia, vitamin B12/D deficiency, hypothyroidism', 'Obstructive sleep apnea and post-viral fatigue syndromes'],
      nonPath: ['Normal acute bereavement or temporary tiredness after intense short-term workload'],
      evalSteps: [
        'Assess duration, workplace/bereavement context, sleep quality, and depressive/suicidal screening.',
        'Baseline fatigue labs (CBC, ferritin, TSH, vitamin B12, CMP) when indicated.'
      ],
      emergency: [
        'Severe hopelessness, inability to care for oneself, or suicidal ideation during grief or burnout (112 EU/TR, 999 UK, 911 or 988 US/CA).'
      ]
    },
    addiction: {
      signs: [
        `Impaired control, craving, tolerance, or physiological dependence vs. compulsive use patterns reflecting ${term}`,
        'Continued substance or behavioral engagement despite clear physical, legal, or relational harm',
        'Critical distinction between expected pharmacological dependence/tapering and addictive Substance Use Disorder'
      ],
      examples: [
        `Struggling to cut down substance use despite harm, or differentiating safe prescribed medication dependence from addiction in ${term}.`,
        'Experiencing withdrawal discomfort upon abrupt cessation requiring medical guidance.'
      ],
      features: [
        `ASAM and DSM-5-TR criteria differentiate physiological tolerance/dependence on prescribed medications (e.g., SSRIs, beta-blockers) from addiction marked by craving and loss of control.`,
        'Care spans motivational enhancement, CBT, relapse prevention, MAT (buprenorphine, naltrexone, acamprosate), and supervised tapering.'
      ],
      psych: ['Alcohol & Substance Use Disorders', 'Gambling & Behavioral Addictions', 'Prescribed Medication Tolerance / Tapering Management'],
      med: ['Alcohol or benzodiazepine withdrawal (seizure & delirium tremens risk)', 'Opioid overdose/respiratory depression risk', 'Hepatic, cardiac, or nutritional (thiamine/Wernicke) complications'],
      nonPath: ['Normal physiological adaptation to non-addictive prescribed psychiatric medications tapered medically'],
      evalSteps: [
        'Non-judgmental substance/medication history, withdrawal-risk assessment, and comorbid mood/trauma screening.',
        'Hepatic/renal labs, thiamine status, and ECG as indicated.'
      ],
      emergency: [
        'Severe alcohol/sedative withdrawal (tremor, confusion, autonomic instability, seizures) or acute overdose (112 EU/TR, 999 UK, 911 US/CA).'
      ]
    },
    emergency_tox: {
      signs: [
        `High-acuity psychiatric crisis or life-threatening drug toxicity signal associated with ${term}`,
        'Red-flag markers: suicidal intent, autonomic instability, high fever, neuromuscular clonus/rigidity, or QTc >500 ms',
        'Requires immediate medical triage rather than delayed outpatient follow-up'
      ],
      examples: [
        `Recognizing urgent warning signs—such as acute suicidal intent, high fever with rigidity, clonus, or syncope—in ${term}.`,
        'Reviewing recent drug additions, overdoses, or interacting serotonergic/QT-prolonging combinations.'
      ],
      features: [
        `Validated protocols—Hunter Serotonin Toxicity Criteria, F.E.V.E.R. criteria for NMS, CredibleMeds QTc thresholds, and SAFE-T suicide risk framing—guide immediate safety triage.`,
        'Prompt emergency cessation of offending agents, supportive ICU care, or crisis stabilization saves lives.'
      ],
      psych: ['Psychiatric Crisis & Suicidality', 'Psychotropic Drug Toxicity Emergencies', 'Acute Pharmacovigilance & Triage'],
      med: ['Serotonin Toxicity (SSRI/SNRI + MAOI, linezolid, tramadol, MDMA)', 'Neuroleptic Malignant Syndrome (antipsychotics, abrupt L-Dopa cessation)', 'Torsades de Pointes risk (QTc >500 ms, hypokalemia, bradycardia)'],
      nonPath: ['Routine mild, transient outpatient medication adaptation without systemic red flags'],
      evalSteps: [
        'Immediate emergency medical stabilization: airway/breathing/circulation, vitals, ECG, electrolytes, CK, and full drug/supplement history.',
        'Continuous safety observation and toxicology/poison-control consultation.'
      ],
      emergency: [
        'Any active suicidal plan, high fever with muscle rigidity/clonus, confusion, fainting, or suspected overdose requires immediate emergency care (ER, 112 EU/TR, 999 UK, 911 or 988 US/CA).'
      ]
    },
    pharma: {
      signs: [
        `Evidence-based psychotropic mechanism, therapeutic response milestone, or discontinuation/safety profile linked to ${term}`,
        'Clear temporal relationship to medication initiation, titration, drug-drug interaction, or abrupt cessation',
        'Requires collaborative physician monitoring rather than abrupt unsupervised changes'
      ],
      examples: [
        `Evaluating efficacy milestones (response vs. full remission), switching/augmentation options, or gradual tapering in ${term}.`,
        'Tracking target laboratory, ECG, or clinical tolerability parameters with a prescribing psychiatrist.'
      ],
      features: [
        `Clinical psychopharmacology reviews receptor profile, half-life, CYP450 interactions, and guideline tiers (Maudsley, CANMAT, NICE, FDA/EMA).`,
        'Maudsley Deprescribing Guidelines emphasize hyperbolic gradual tapering to distinguish discontinuation effects from true relapse.'
      ],
      psych: ['Evidence-Based Psychopharmacology', 'Treatment-Resistant & Maintenance Mood/Psychotic Care', 'Safe Prescribing & Deprescribing'],
      med: ['CYP450 metabolic interactions & OTC/herbal supplements (e.g., St. John’s wort)', 'Discontinuation syndromes vs. episode relapse', 'Class-specific lab/ECG monitoring requirements'],
      nonPath: ['Expected mild initial adaptation effects that settle within days under clinician guidance'],
      evalSteps: [
        'Complete medication reconciliation, adherence and pseudo-resistance check, and baseline medical screening.',
        'Targeted monitoring (serum drug levels, metabolic labs, TSH, ECG/QTc) tailored to the specific agent.'
      ],
      emergency: [
        'Sudden severe rash/blisters (SJS), high fever with rigidity/clonus, fainting, or acute suicidal worsening warrants emergency care (112 EU/TR, 999 UK, 911 or 988 US/CA).'
      ]
    },
    psychotherapy: {
      signs: [
        `Structured, evidence-informed psychological care represented by ${term}`,
        'Collaborative clinical formulation matched to individual symptom severity and diagnosis',
        'Indication-specific protocols selected according to evidence and patient preferences'
      ],
      examples: [
        `Applying structured sessions and collaborative follow-up within ${term}.`,
        'Coordinating psychological interventions alongside medical care when clinically appropriate.'
      ],
      features: [
        `International guidelines (APA, NICE, CANMAT, WHO, TPD) distinguish disorder-specific indications, protocol requirements, and safety boundaries across treatments.`,
        'Delivery by an appropriately trained clinician supports safe planning and outcome tracking.'
      ],
      psych: ['Mood, Anxiety, OCD, PTSD & Personality Care', 'Integrated Psychosocial & Medical Support'],
      med: ['Exclusion of acute psychosis, mania, delirium, or unstable medical mimics before starting outpatient psychotherapy'],
      nonPath: ['Supportive counseling or psychoeducation during normal life transitions'],
      evalSteps: [
        'Comprehensive diagnostic assessment matching clinical severity and patient goals to the right modality.',
        'Periodic outcome tracking using validated symptom scales and safety review.'
      ],
      emergency: [
        'Active suicidal crisis, severe catatonia, or acute medical instability requires urgent hospital evaluation rather than routine outpatient scheduling.'
      ]
    },
    general_psychiatry: {
      signs: [
        `Core clinical scope, medical training, or diagnostic differentiation principle represented by ${term}`,
        'Integrates biological medical rule-outs, psychological formulation, and social context (biopsychosocial care)',
        'Guides patients and families on when physician-led psychiatric assessment vs. psychological care is appropriate'
      ],
      examples: [
        `Understanding how physicians diagnose, rule out physical mimics, and coordinate psychotherapy or medication within ${term}.`,
        'Clarifying scope differences across psychiatry, clinical psychology, and neurology.'
      ],
      features: [
        `Modern clinical psychiatry follows DSM-5-TR, ICD-11, APA, NICE, CANMAT, WHO, and Maudsley evidence standards.`,
        'TRPsikiyatri provides independent physician-authored scientific education and does not offer medical appointments, consultations, or prescriptions.'
      ],
      psych: ['Mood, Anxiety, OCD & Trauma Disorders', 'Psychotic, Neurodevelopmental & Neurocognitive Disorders', 'Sleep, Eating & Substance Use Disorders'],
      med: ['Systematic exclusion of thyroid, metabolic, autoimmune, neurological, and medication-induced mimics'],
      nonPath: ['Everyday stress, normal grief, and life transitions without persistent functional impairment'],
      evalSteps: [
        'Clinical interview, Mental Status Examination (MSE), collateral history, safety screening, and targeted labs or ECG when indicated.'
      ],
      emergency: [
        'Suicidal crisis, acute delirium/confusion, severe withdrawal, or dangerous psychosis require immediate emergency care (112 EU/TR, 999 UK, 911 or 988 US/CA).'
      ]
    },
    pmdd_sexual: {
      signs: [
        `Cyclical mood dysphoria, hormonal sensitivity, or sexual desire/function alteration consistent with ${term}`,
        'Temporal tracking across menstrual cycle phases or psychotropic initiation/titration',
        'Significant impact on quality of life and treatment adherence unless addressed openly'
      ],
      examples: [
        `Tracking premenstrual luteal-phase dysphoria/irritability or evaluating SSRI/SNRI-linked libido reduction in ${term}.`,
        'Discussing reversible medication timing or alternative agents openly with a physician.'
      ],
      features: [
        `Prospective daily symptom charting (DRSP) confirms Premenstrual Dysphoric Disorder (PMDD); validated scales (ASEX) assess psychotropic sexual side effects.`,
        'Management options include luteal or continuous SSRIs, hormonal coordination, or switching to lower sexual-side-effect antidepressants when appropriate.'
      ],
      psych: ['Premenstrual Dysphoric Disorder (PMDD)', 'Depressive & Anxiety Disorders', 'Psychotropic-Induced Sexual Dysfunction'],
      med: ['Endocrine/thyroid or reproductive hormone imbalances', 'Prolactin elevation (risperidone/amisulpride) and serotonergic inhibition', 'Vascular, pelvic, or metabolic contributors'],
      nonPath: ['Mild premenstrual mood sensitivity without impairment or normal short-term libido variation under acute stress'],
      evalSteps: [
        'Two-cycle prospective symptom diary (for PMDD) or detailed medication-timeline review (for sexual dysfunction).',
        'Targeted hormonal/prolactin/TSH labs when clinically indicated.'
      ],
      emergency: [
        'Severe premenstrual suicidal distress or depression warrants prompt psychiatric safety evaluation (112 EU/TR, 999 UK, 911 or 988 US/CA).'
      ]
    }
  };

  const key = resolveClinicalProfileKey(sym);
  const t = profiles[key];
  return {
    laySynonyms: [term, `${entryTypeEn} in Psychiatry`, ENGLISH_AZ_CATEGORIES[sym.category] || sym.category],
    keySigns: t.signs,
    dailyLifeExamples: t.examples,
    clinicalFeatures: t.features,
    comparisonWithSimilar: `Everyday / Non-Clinical Variation: Clinical ${term} is distinguished by persistence, intensity, distress, and measurable impact on daily functioning rather than brief situational reactions. Secondary Medical or Medication Causes: Primary psychiatric presentations can only be confirmed after ruling out medical, neurological, metabolic, or substance/medication triggers.`,
    associatedConditions: {
      psychiatric: t.psych,
      medicalNeuroDrug: t.med,
      nonPathological: t.nonPath
    },
    evaluationProcess: t.evalSteps.join(' '),
    whenToSeekHelp: `Seek professional evaluation when experiences linked to ${term} persist for days to weeks or begin interfering with sleep, work, study, or relationships, and always consult a physician before stopping or changing any prescribed psychiatric medication.`,
    emergencySigns: t.emergency,
    faqs: [
      {
        q: `Does experiencing ${term} automatically indicate a single psychiatric diagnosis?`,
        a: `No. ${term} is a clinical concept evaluated in context alongside symptom duration, medical history, medications, and comprehensive psychiatric examination.`
      },
      {
        q: `How ${enCopulaForSymptomTerm(term)} ${term} evaluated by a psychiatrist?`,
        a: 'A physician takes a detailed symptom and medication history, performs a Mental Status Examination, screens for safety risks, and orders targeted medical tests when needed to rule out non-psychiatric causes.'
      }
    ]
  };
}

/**
 * Returns a fully English-localized CommonSymptomTerm when lang === 'en'
 * (guaranteed zero Turkish leakage in all UI sections, FAQs, and JSON-LD).
 */
export function getLocalizedSymptom(sym: CommonSymptomTerm, lang: AppLanguage): CommonSymptomTerm {
  if (lang !== 'en') return sym;

  const curated = CURATED_EN_SYMPTOM_DETAILS[sym.slug];
  const specific = EN_SYMPTOM_SPECIFIC_ENTRIES[sym.slug];
  const categoryEn = ENGLISH_AZ_CATEGORIES[sym.category] || sym.category;
  const entryTypeEn = ENGLISH_ENTRY_TYPE_LABELS[sym.entryType] || sym.entryType;
  const cleanTerm = sym.englishTerm;
  const profile = getEntityClinicalProfile(sym, cleanTerm, entryTypeEn);
  const enSlug = getSymptomEnSlug(sym);
  const label = curated?.label || specific?.label || cleanTerm;
  const shortAnswer = curated?.shortAnswer || specific?.shortAnswer || `${cleanTerm} (${categoryEn}): clinical ${entryTypeEn.toLowerCase()} evaluated in relation to symptom course, functional impact, and medical/medication rule-outs.`;

  const comparisonWithSimilar = curated?.comparisonWithSimilar
    ? curated.comparisonWithSimilar.map((c) => `${c.comparedTo}: ${c.difference}`).join(' ')
    : profile.comparisonWithSimilar;
  const evaluationProcess = curated?.evaluationProcess
    ? curated.evaluationProcess.join(' ')
    : profile.evaluationProcess;
  const whenToSeekHelp = curated?.whenToSeekHelp
    ? curated.whenToSeekHelp.join(' ')
    : profile.whenToSeekHelp;

  const formattedShort = formatCleanMetaDescription(curated?.seoDescription || specific?.seoDescription || shortAnswer, 235);
  const fallbackDesc = formatCleanMetaDescription(`${label} (${categoryEn}): ${shortAnswer}`, 235);
  const cleanSeoDescription = auditMetaDescriptionQuality(formattedShort, 'en').valid
    ? formattedShort
    : auditMetaDescriptionQuality(fallbackDesc, 'en').valid
      ? fallbackDesc
      : formatCleanMetaDescription(`${cleanTerm} (${categoryEn}): ${shortAnswer}`, 235);

  const localizedRefs = localizeSymptomReferences(sym.references);

  return {
    ...sym,
    slug: enSlug,
    label,
    laySynonyms: curated?.laySynonyms || profile.laySynonyms,
    seoTitle: `${label} | Psychiatry A–Z | TRPsikiyatri`,
    seoDescription: cleanSeoDescription,
    shortAnswer,
    keySigns: curated?.keySigns || profile.keySigns,
    dailyLifeExamples: curated?.dailyLifeExamples || profile.dailyLifeExamples,
    clinicalFeatures: curated?.clinicalFeatures || profile.clinicalFeatures,
    comparisonWithSimilar,
    associatedConditions: curated?.associatedConditions || profile.associatedConditions,
    evaluationProcess,
    whenToSeekHelp,
    emergencySigns: curated?.emergencySigns || profile.emergencySigns,
    faqs: curated?.faqs || profile.faqs,
    targetLabel: DISORDER_TARGET_LABELS_EN[sym.targetDisorderKey] || 'Related Clinical Guide',
    references: localizedRefs
  };
}
