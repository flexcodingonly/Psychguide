// Pure TypeScript module (safe for Node/sitemap scripts and client bundle)
import { AppLanguage } from '../types';
import { COMMON_SYMPTOMS_DATA, CommonSymptomTerm, PsychiatryAZCategory } from '../data/commonSymptomsData';
import { ENGLISH_AZ_CATEGORIES, ENGLISH_ENTRY_TYPE_LABELS } from './enContentMap';
import { PATIENT_GUIDE_REGISTRY } from '../data/publicationRegistry';
import {
  ExpandedAZRouteMeta,
  findExpandedRouteMetaByAnySlug
} from '../data/psychiatryAZ/expandedAZRouteIndex';
import { formatCleanMetaDescription } from '../utils/seoDescHelper';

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
  postpartum_psychosis: 'Postpartum Psychosis Guide'
};

interface EnSymptomOverride {
  label: string;
  shortAnswer: string;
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
      'Any threat of self-harm, aggression, or acute inability to maintain personal safety (call 988 / 112 or visit the emergency department).'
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
      'Acute confusion, fever, stiff neck, seizures, or postpartum onset (call 988 / 112 immediately).'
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
    shortAnswer:
      'Catatonia is a treatable neuropsychiatric psychomotor syndrome marked by stupor, mutism, rigid posturing, waxy flexibility, negativism, or sudden purposeless agitation—arising in mood, psychotic, and medical conditions and responding rapidly to lorazepam or ECT.',
    laySynonyms: ['Psychomotor freezing', 'Mutism and rigid posture', 'Catatonic stupor']
  },
  'halusinasyon-nedir': {
    label: 'What is a Hallucination?',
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
      'Active suicidal thoughts, self-harm risk, acute confusion/delirium, or severe psychotic agitation require immediate emergency evaluation (call 988 / 112 / 999).'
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
      'Suicidal ideation, severe agitation, or acute loss of contact with reality require urgent emergency care (call 988 / 112 / 999).'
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
      'Immediate safety risks, suicidal plans, or acute psychosis require emergency medical services (988 / 112 / 999).'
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
      'Suicidal crisis, acute delirium/confusion, severe withdrawal, or dangerous agitation require emergency medical attention (988 / 112 / 999).'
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
    shortAnswer:
      'Many medical conditions—including thyroid disorders, vitamin B12 or iron deficiency, infections, autoimmune disease, corticosteroids, brain tumors, and epilepsy—can closely mimic depression, panic attacks, mania, or psychosis, making systematic medical exclusion essential.',
    laySynonyms: ['secondary psychiatric syndrome', 'organic psychiatric mimic', 'medical rule-out in psychiatry']
  },
  'otoimmun-ensefalit-psikoz': {
    label: 'Autoimmune Encephalitis (e.g., Anti-NMDAR)',
    shortAnswer:
      'Autoimmune encephalitis (most commonly anti-NMDA receptor encephalitis) occurs when antibodies target neuronal receptors, producing rapid-onset psychosis, catatonia, memory loss, seizures, and autonomic instability that can respond dramatically to early immunotherapy.',
    laySynonyms: ['anti-NMDAR encephalitis', 'autoimmune psychosis', 'limbic encephalitis neuropsychiatry']
  },
  'demans-davranissal-belirti': {
    label: 'Behavioral & Psychological Symptoms of Dementia (BPSD)',
    shortAnswer:
      'Behavioral and Psychological Symptoms of Dementia (BPSD) encompass agitation, evening confusion ("sundowning"), wandering, theft or misidentification delusions, sleep-wake reversal, and mood changes arising during Alzheimer or other dementias.',
    laySynonyms: ['BPSD', 'sundowning dementia', 'dementia agitation psychosis']
  },
  'snri-nedir': {
    label: 'Serotonin-Norepinephrine Reuptake Inhibitor (SNRI)',
    shortAnswer:
      'SNRIs (such as venlafaxine, duloxetine, and desvenlafaxine) inhibit both serotonin and norepinephrine reuptake to treat major depression and anxiety disorders while also modulating descending pain pathways in fibromyalgia and diabetic neuropathy.',
    laySynonyms: ['SNRI antidepressants', 'venlafaxine duloxetine mechanism', 'dual reuptake inhibitor']
  },
  'tedavi-direnci': {
    label: 'Treatment-Resistant Depression & Schizophrenia',
    shortAnswer:
      'Treatment resistance refers to inadequate symptom response despite at least two medications of different mechanisms given at adequate dose and duration (typically 6–8 weeks), after excluding pseudo-resistance such as unrecognized bipolarity, hypothyroidism, sleep apnea, or non-adherence.',
    laySynonyms: ['TRD treatment-resistant depression', 'treatment-resistant schizophrenia', 'pseudo-resistance workup']
  },
  'tolerans-vs-bagimlilik': {
    label: 'Tolerance, Physical Dependence vs. Addiction',
    shortAnswer:
      'Tolerance (needing higher doses for the same effect) and physical dependence (transient discontinuation symptoms upon abrupt cessation) differ fundamentally from addiction (substance use disorder), which involves craving, loss of control, and compulsive use despite harm.',
    laySynonyms: ['physical dependence vs addiction', 'tolerance vs substance use disorder', 'antidepressant non-addictive']
  },
  'kesilme-sendromu': {
    label: 'Antidepressant Discontinuation Syndrome',
    shortAnswer:
      'Antidepressant discontinuation syndrome occurs 1–4 days after abruptly stopping or rapidly tapering regular therapy (most often shorter half-life agents like venlafaxine or paroxetine), causing flu-like malaise, dizziness, nausea, insomnia, and brief electric-shock sensations ("brain zaps").',
    laySynonyms: ['SSRI withdrawal brain zaps', 'antidepressant tapering symptoms', 'venlafaxine paroxetine discontinuation']
  }
};

type TemplateBucket =
  | 'mood'
  | 'psychosis'
  | 'anxiety'
  | 'ocd'
  | 'dissoc'
  | 'sleep'
  | 'cognition'
  | 'personality'
  | 'pharma';

const CATEGORY_TO_BUCKET: Record<PsychiatryAZCategory, TemplateBucket> = {
  'Duygudurum & Affekt': 'mood',
  'Psikoz, Gerçeklik & Algı': 'psychosis',
  'Kaygı, Takıntı & Stres': 'anxiety',
  'Dissosiyasyon & Benlik': 'dissoc',
  'Düşünce Akışı, İçerik & Konuşma': 'psychosis',
  'Psikomotor & Katatonik Belirtiler': 'cognition',
  'Uyku, Enerji & Biyolojik Ritim': 'sleep',
  'Bellek, Dikkat & Bilişsel İşlevler': 'cognition',
  'Psikolojik & Kişilerarası Dinamikler': 'personality',
  'Psikodinamik Temel Kavramlar': 'personality',
  'Nöropsikiyatri & Tıbbi Ayrım': 'cognition',
  'Özel Psikiyatrik Sendromlar': 'psychosis',
  'Psikofarmakoloji, Seyir & Yan Etki': 'pharma',
  'Psikoterapi & Klinik Terimler': 'ocd'
};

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

function getCategoryTemplate(category: PsychiatryAZCategory, term: string, entryTypeEn: string) {
  const categorySpecific: Record<
    TemplateBucket,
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
    mood: {
      signs: [
        `Sustained shift in emotional baseline, vitality, or hedonic capacity consistent with ${term}`,
        'Concurrent changes in sleep architecture, circadian rhythm, appetite, or psychomotor tempo',
        'Noticeable divergence from the individual’s usual premorbid functioning across home or work'
      ],
      examples: [
        `Experiencing persistent changes in drive, emotional reactivity, or energy patterns characteristic of ${term} over days to weeks.`,
        'Close family members noticing uncharacteristic slowing, withdrawal, irritability, or elevated restlessness.'
      ],
      features: [
        `Clinicians assess onset speed, episode duration, polarity (unipolar vs. bipolar spectrum), and functional severity when evaluating ${term}.`,
        'Collateral history from family and longitudinal mood charting help distinguish primary mood states from situational reactions.'
      ],
      psych: ['Major Depressive Disorder', 'Bipolar I & II Disorders', 'Persistent Depressive Disorder (Dysthymia)', 'Adjustment Disorder'],
      med: ['Thyroid dysfunction (hypo-/hyperthyroidism)', 'Vitamin B12, iron, or folate deficiency', 'Corticosteroids, interferon, or stimulant medications', 'Sleep apnea and chronic inflammatory illness'],
      nonPath: ['Transient bereavement or situational stress proportionate to life events', 'Temporary fatigue from acute sleep deprivation'],
      evalSteps: [
        'Structured psychiatric interview assessing episode duration, bipolar screening, and suicide/safety risk.',
        'Targeted laboratory screening (CBC, TSH, B12/folate, metabolic panel) and review of current prescriptions.'
      ],
      emergency: [
        'Active suicidal thoughts, self-harm plans, or inability to maintain basic nutrition/hydration.',
        'Sudden severe agitation, psychosis, or complete sleeplessness with risky behavior (call 988 / 112).'
      ]
    },
    psychosis: {
      signs: [
        `Disturbance in thought organization, belief conviction, or sensory perception reflecting ${term}`,
        'Impaired reality testing or marked distress when confronted with conflicting external observations',
        'Secondary behavioral shifts such as guardedness, withdrawal, or responding to internal experiences'
      ],
      examples: [
        `Reporting vivid perceptual or cognitive phenomena associated with ${term} that feel undeniably real despite reassurance.`,
        'Difficulty following structured conversations or withdrawing from trusted relationships due to fear or confusion.'
      ],
      features: [
        `In Mental Status Examination (MSE), ${term} is documented objectively alongside insight level, conviction strength, and affective congruence.`,
        'Acute onset, visual/tactile predominance, or fluctuating consciousness strongly suggests delirium or a medical/toxic etiology.'
      ],
      psych: ['Schizophrenia Spectrum Disorders', 'Brief Psychotic Disorder', 'Schizoaffective Disorder', 'Psychotic Mood Episodes'],
      med: ['Acute delirium and metabolic encephalopathy', 'Autoimmune (anti-NMDA receptor) encephalitis', 'Cannabis, stimulants, hallucinogens, or alcohol withdrawal', 'Temporal lobe epilepsy or neurodegenerative disease'],
      nonPath: ['Hypnagogic/hypnopompic sleep-transition sensations', 'Culturally shared spiritual or grief experiences'],
      evalSteps: [
        'Comprehensive MSE, collateral history, and explicit screening for command hallucinations or safety risks.',
        'First-episode organic workup: vitals, glucose, CBC, CMP, TSH, urine toxicology, ECG, and neuroimaging/EEG as indicated.'
      ],
      emergency: [
        'Command voices or fixed beliefs driving self-harm, aggression, or dangerous escape behaviors.',
        'Sudden confusion, high fever, rigidity, seizures, or postpartum onset (emergency medical evaluation required).'
      ]
    },
    anxiety: {
      signs: [
        `Heightened threat appraisal, autonomic arousal, or avoidance patterns central to ${term}`,
        'Physical stress signals such as palpitations, dyspnea, muscle tension, dizziness, or gastrointestinal distress',
        'Anticipatory distress or behavioral avoidance restricting work, travel, or social participation'
      ],
      examples: [
        `Experiencing intense surges of dread, hypervigilance, or avoidance linked to ${term} in everyday settings.`,
        'Repeatedly seeking reassurance or leaving public spaces early to escape uncomfortable bodily sensations.'
      ],
      features: [
        `Evidence-based evaluation distinguishes ${term} by its triggers (cued vs. uncued), trauma exposure history, and degree of functional avoidance.`,
        'First-line care frequently combines trauma- or anxiety-focused psychotherapy (CBT/ERP/EMDR) with SSRI/SNRI pharmacotherapy when indicated.'
      ],
      psych: ['Generalized Anxiety Disorder', 'Panic Disorder & Agoraphobia', 'Social Anxiety Disorder', 'Post-Traumatic Stress Disorder (PTSD)'],
      med: ['Hyperthyroidism or cardiac arrhythmias', 'Excessive caffeine, decongestants, or stimulant use', 'Asthma/COPD or vestibular dysfunction', 'Alcohol or sedative withdrawal'],
      nonPath: ['Adaptive short-term fear during genuine physical danger', 'Normal pre-performance nervousness that resolves quickly'],
      evalSteps: [
        'Detailed symptom timeline, avoidance mapping, trauma history, and caffeine/substance assessment.',
        'Medical rule-out for first-onset chest pain, dyspnea, or palpitations (ECG, vitals, thyroid screening).'
      ],
      emergency: [
        'New-onset severe chest pain, fainting, or shortness of breath (must exclude cardiac/pulmonary emergency first).',
        'Acute crisis with self-harm thoughts, severe dissociation, or inability to remain safe (call 988 / 112).'
      ]
    },
    ocd: {
      signs: [
        `Repetitive intrusive thoughts, urges, or behavioral loops characteristic of ${term}`,
        'Significant time burden (>1 hour/day) or marked distress when attempting to resist the pattern',
        'Temporary relief after rituals or checking, quickly followed by renewed doubt or tension'
      ],
      examples: [
        `Feeling trapped in repetitive checking, mental reviewing, or urge-driven cycles typical of ${term}.`,
        'Avoiding everyday objects, tasks, or decisions to prevent triggering intrusive discomfort.'
      ],
      features: [
        `Clinicians distinguish ego-dystonic obsessive-compulsive phenomena from psychotic delusions by assessing insight and resistance.`,
        'Exposure and Response Prevention (ERP) and Habit Reversal Training (HRT) are cornerstone behavioral interventions.'
      ],
      psych: ['Obsessive-Compulsive Disorder (OCD)', 'Body Dysmorphic Disorder', 'Hoarding Disorder', 'Trichotillomania & Excoriation Disorder'],
      med: ['Basal ganglia / PANDAS-related neuroimmune syndromes (pediatric)', 'Dopamine agonist–induced impulse control symptoms', 'Stimulant overuse'],
      nonPath: ['Normal double-checking before travel or healthy preference for tidiness without distress'],
      evalSteps: [
        'Structured severity rating (e.g., Y-BOCS), insight assessment, and screening for comorbid depression or tics.',
        'Evaluation of family accommodation patterns and medication review.'
      ],
      emergency: [
        'Severe depressive despair or suicidal ideation secondary to unrelenting intrusive thoughts.',
        'Compulsive behaviors causing physical self-injury, severe dehydration, or acute safety hazards.'
      ]
    },
    dissoc: {
      signs: [
        `Alterations in self-continuity, bodily familiarity, emotional awareness, or autobiographical recall linked to ${term}`,
        'Episodes frequently triggered by acute stress, sensory overload, panic, or trauma reminders',
        'Intact reality testing in most dissociative states (knowing the experience feels strange rather than literally real)'
      ],
      examples: [
        `Feeling momentarily disconnected, numb, or observing one’s actions from a distance during high stress (${term}).`,
        'Experiencing gaps in memory for stressful periods or struggling to name internal emotional states.'
      ],
      features: [
        `Assessment clarifies whether ${term} reflects primary dissociative pathology, trauma-related re-experiencing, or neurological seizure phenomena.`,
        'Phase-oriented stabilization (grounding, emotion regulation, safety) precedes trauma memory processing.'
      ],
      psych: ['Depersonalization/Derealization Disorder', 'Dissociative Amnesia & DID', 'PTSD & Complex PTSD', 'Borderline Personality Disorder'],
      med: ['Temporal lobe / focal impaired-awareness seizures', 'Migraine aura', 'Cannabis, ketamine, or hallucinogen exposure', 'Severe sleep deprivation'],
      nonPath: ['Everyday highway hypnosis or deep absorption in a book or film'],
      evalSteps: [
        'Trauma-informed psychiatric interview, dissociative screening, and assessment of reality testing.',
        'Neurological workup (EEG/MRI) if stereotyped automatisms, abrupt blackouts, or focal deficits occur.'
      ],
      emergency: [
        'Wandering in a fugue state, inability to recognize safe surroundings, or acute self-harm risk.',
        'Sudden amnesia accompanied by head trauma, confusion, or focal neurological signs (call 988 / 112).'
      ]
    },
    sleep: {
      signs: [
        `Disrupted sleep-wake architecture, somatic symptom burden, or eating-behavior dysregulation reflecting ${term}`,
        'Daytime impairment including fatigue, concentration decline, irritability, or physical discomfort',
        'Bidirectional interaction between physiological rhythms and mood or anxiety vulnerability'
      ],
      examples: [
        `Experiencing recurrent nighttime disruptions, unexplained physical distress, or disordered eating cues linked to ${term}.`,
        'Finding that poor sleep or somatic preoccupation progressively worsens daytime mood and functioning.'
      ],
      features: [
        `Clinical management evaluates medical/circadian drivers alongside psychiatric comorbidity (e.g., CBT-I for insomnia, nutritional stabilization in eating disorders).`,
        'Physical exam, vital signs, and targeted labs protect against overlooked endocrine, sleep-apnea, or electrolyte complications.'
      ],
      psych: ['Insomnia & Circadian Rhythm Disorders', 'Somatic Symptom & Illness Anxiety Disorders', 'Anorexia, Bulimia & Binge-Eating Disorder', 'Major Depression & Bipolar Disorder'],
      med: ['Obstructive sleep apnea & restless legs syndrome (ferritin)', 'Thyroid, cardiac, or gastrointestinal pathology', 'Medication-induced insomnia, sedation, or appetite change'],
      nonPath: ['Short-term jet lag, shift transitions, or transient appetite shifts during acute viral illness'],
      evalSteps: [
        'Sleep diary/circadian review, nutritional and vital-sign check (orthostatics, BMI), and medication audit.',
        'Polysomnography or laboratory panel (CBC, electrolytes, ferritin, TSH, ECG) when clinically indicated.'
      ],
      emergency: [
        'Severe bradycardia, fainting, chest pain, or critical electrolyte disturbance in eating disorders.',
        'Dangerous sleepwalking injuries or suicidal crisis linked to severe chronic insomnia.'
      ]
    },
    cognition: {
      signs: [
        `Changes in attention, executive planning, memory encoding, language, or motor-cognitive control consistent with ${term}`,
        'Functional impact on managing finances, medications, conversations, or familiar daily routines',
        'Course pattern (acute fluctuating vs. subacute vs. chronic progressive) guiding differential diagnosis'
      ],
      examples: [
        `Noticing difficulty organizing multi-step tasks, recalling recent information, or sustaining focus consistent with ${term}.`,
        'Family members reporting increased repetition, disorientation, or uncharacteristic motor/speech slowing.'
      ],
      features: [
        `Bedside cognitive testing (MMSE, MoCA, 4AT/CAM) combined with collateral informant history establishes baseline vs. change.`,
        'Reversible causes—delirium, depression ("pseudodementia"), B12/thyroid deficits, and anticholinergic load—must always be ruled out first.'
      ],
      psych: ['Major & Mild Neurocognitive Disorders (Dementia)', 'Delirium', 'ADHD & Autism Spectrum Disorder', 'Cognitive Symptoms of Depression / Schizophrenia'],
      med: ['Cerebrovascular disease, Parkinson’s, or normal pressure hydrocephalus', 'Vitamin B12/folate deficiency, hypothyroidism, or hyponatremia', 'Anticholinergic, sedative, or polypharmacy burden', 'Seizure disorders or CNS infections'],
      nonPath: ['Normal age-related tip-of-the-tongue word retrieval without functional loss', 'Temporary mental fatigue under heavy stress'],
      evalSteps: [
        'Cognitive screening, medication anticholinergic burden review, and collateral functional history (ADL/IADL).',
        'Neurological exam, metabolic/B12/TSH workup, and brain MRI or EEG when indicated.'
      ],
      emergency: [
        'Abrupt confusion, slurred speech, unilateral weakness, or acute visual hallucinations (possible stroke or delirium).',
        'Wandering into danger or inability to manage vital self-care safely (emergency evaluation required).'
      ]
    },
    personality: {
      signs: [
        `Enduring relational, emotional-regulation, or psychological defense patterns associated with ${term}`,
        'Recurring interpersonal friction, boundary confusion, identity instability, or automatic coping reactions',
        'Heightened activation during perceived rejection, conflict, authority interactions, or intimacy'
      ],
      examples: [
        `Recognizing a recurring automatic pattern (${term}) that temporarily shields against emotional pain yet strains close relationships.`,
        'Noticing similar conflicts repeating across romantic, family, or workplace dynamics.'
      ],
      features: [
        `In psychodynamic and personality formulation, ${term} is assessed along a continuum from adaptive everyday coping to rigid, distressing patterns.`,
        'Evidence-based psychotherapies (psychodynamic therapy, MBT, TFP, DBT, Schema Therapy) build reflective functioning and flexible coping.'
      ],
      psych: ['Personality Disorders (Cluster A, B, C)', 'Complex PTSD & Attachment Trauma', 'Adjustment & Mood Disorders'],
      med: ['Frontal lobe / orbitofrontal disinhibition syndromes', 'Substance-related behavioral disinhibition', 'Mood episodes mimicking trait personality shifts'],
      nonPath: ['Occasional adaptive psychological defense use during stressful life transitions'],
      evalSteps: [
        'Longitudinal developmental and relational history differentiating lifelong traits from episodic mood/psychotic states.',
        'Collaborative psychotherapy formulation identifying triggers, protective strengths, and treatment goals.'
      ],
      emergency: [
        'Acute self-harm urges, impulsive overdose risk, or severe emotional crisis (call 988 / 112).',
        'Threat of violence or acute loss of impulse control threatening personal or others’ safety.'
      ]
    },
    pharma: {
      signs: [
        `Recognizable pharmacological effect, discontinuation phenomenon, or treatment-emergent clinical pattern linked to ${term}`,
        'Clear temporal relationship to medication initiation, dose escalation, drug-drug interaction, or abrupt cessation',
        'Requires structured clinical monitoring rather than abrupt unsupervised self-adjustment'
      ],
      examples: [
        `Encountering physical or neuropsychiatric changes characteristic of ${term} shortly after starting, combining, or stopping a psychotropic agent.`,
        'Reviewing laboratory, ECG, or dosing guidance with a prescribing clinician to balance efficacy and tolerability.'
      ],
      features: [
        `Clinical pharmacology assessment reviews half-life, CYP450 interactions, receptor affinity, and regulatory labeling (FDA / EMA / NICE).`,
        'Distinguishing benign transient side effects from red-flag toxidromes (NMS, serotonin syndrome, agranulocytosis, SJS) is essential.'
      ],
      psych: ['Psychotropic Adverse Effects & Discontinuation Syndromes', 'Treatment-Resistant Mood or Psychotic Care', 'Medication-Induced Movement Disorders'],
      med: ['Serotonin Syndrome & Neuroleptic Malignant Syndrome (NMS)', 'Lithium, valproate, or TCA toxicity', 'QTc prolongation, hyponatremia (SIADH), or Stevens-Johnson Syndrome (SJS)'],
      nonPath: ['Expected mild initial adaptation symptoms that resolve under medical guidance'],
      evalSteps: [
        'Complete medication reconciliation (including OTC, herbal supplements like St. John’s wort, and caffeine/nicotine changes).',
        'Targeted physical/vital check and labs (ECG/QTc, serum drug levels, CBC/ANC, sodium, CK, liver/renal panels as indicated).'
      ],
      emergency: [
        'High fever, muscle rigidity, severe confusion, clonus, rapidly spreading rash/blisters, or fainting/arrhythmia.',
        'Suspected medication overdose or severe withdrawal (call 988 / 112 or Poison Control immediately).'
      ]
    }
  };

  const bucket = CATEGORY_TO_BUCKET[category] || 'mood';
  const t = categorySpecific[bucket];
  return {
    laySynonyms: [term, `${entryTypeEn} in Psychiatry`, ENGLISH_AZ_CATEGORIES[category] || category],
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
  const categoryEn = ENGLISH_AZ_CATEGORIES[sym.category] || sym.category;
  const entryTypeEn = ENGLISH_ENTRY_TYPE_LABELS[sym.entryType] || sym.entryType;
  const cleanTerm = sym.englishTerm;
  const template = getCategoryTemplate(sym.category, cleanTerm, entryTypeEn);
  const enSlug = getSymptomEnSlug(sym);
  const label = curated?.label || cleanTerm;
  const shortAnswer =
    curated?.shortAnswer ||
    `${cleanTerm} is a ${entryTypeEn.toLowerCase()} in ${categoryEn} evaluated in relation to ${template.associatedConditions.psychiatric.slice(0, 2).join(', ')}, medical or neurological rule-outs, and medication effects.`;

  const comparisonWithSimilar = curated?.comparisonWithSimilar
    ? curated.comparisonWithSimilar.map((c) => `${c.comparedTo}: ${c.difference}`).join(' ')
    : template.comparisonWithSimilar;
  const evaluationProcess = curated?.evaluationProcess
    ? curated.evaluationProcess.join(' ')
    : template.evaluationProcess;
  const whenToSeekHelp = curated?.whenToSeekHelp
    ? curated.whenToSeekHelp.join(' ')
    : template.whenToSeekHelp;

  const firstSentence = shortAnswer.split(/(?<=[.!?])\s+/)[0] || shortAnswer;
  const psychContext = template.associatedConditions.psychiatric.slice(0, 2).join(' and ');
  const fallbackWithContext = `${cleanTerm} (${categoryEn}): differential features, medical rule-outs, and clinical assessment in ${psychContext}.`;
  const fallbackWithCat = `${cleanTerm} (${categoryEn}): ${entryTypeEn.toLowerCase()} features, medical rule-outs, and psychiatric assessment.`;
  const fallbackSeoDesc = fallbackWithContext.length <= 235 ? fallbackWithContext : fallbackWithCat;
  const hasClauseBreak = /^[^;—–]{60,234}(?:;| — | – )/.test(shortAnswer.replace(/\s+/g, ' ').trim());
  const cleanSeoDescription =
    firstSentence.length >= 60 && firstSentence.length <= 235
      ? formatCleanMetaDescription(firstSentence, 235)
      : hasClauseBreak
        ? formatCleanMetaDescription(shortAnswer, 235)
        : formatCleanMetaDescription(fallbackSeoDesc, 235);

  return {
    ...sym,
    slug: enSlug,
    label,
    laySynonyms: curated?.laySynonyms || template.laySynonyms,
    seoTitle: `${label} | Psychiatry A–Z | TRPsikiyatri`,
    seoDescription: cleanSeoDescription,
    shortAnswer,
    keySigns: curated?.keySigns || template.keySigns,
    dailyLifeExamples: curated?.dailyLifeExamples || template.dailyLifeExamples,
    clinicalFeatures: curated?.clinicalFeatures || template.clinicalFeatures,
    comparisonWithSimilar,
    associatedConditions: curated?.associatedConditions || template.associatedConditions,
    evaluationProcess,
    whenToSeekHelp,
    emergencySigns: curated?.emergencySigns || template.emergencySigns,
    faqs: curated?.faqs || template.faqs,
    targetLabel: DISORDER_TARGET_LABELS_EN[sym.targetDisorderKey] || 'Related Clinical Guide',
    references: [
      'American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders (DSM-5-TR), 2022.',
      'World Health Organization (WHO). ICD-11 Clinical Descriptions and Diagnostic Requirements, 2022.',
      'Sadock BJ, Sadock VA, Ruiz P. Kaplan & Sadock’s Comprehensive Textbook of Psychiatry.',
      'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  };
}
