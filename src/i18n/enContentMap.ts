// src/i18n/enContentMap.ts
// Pure TypeScript bilingual content & SEO helpers (zero React/DOM imports so Node/tsx sitemap scripts can import safely)

import type { CommonSymptomTerm, PsychiatryAZCategory, PsychiatryAZEntryType } from '../data/commonSymptomsData';
import type { DisorderKey } from '../components/PatientGuideView';

export const ENGLISH_AZ_CATEGORIES: Record<PsychiatryAZCategory, string> = {
  'Duygudurum & Affekt': 'Mood & Affect',
  'Psikoz, Gerçeklik & Algı': 'Psychosis, Reality & Perception',
  'Kaygı, Takıntı & Stres': 'Anxiety, Obsessions & Stress',
  'Dissosiyasyon & Benlik': 'Dissociation & Self',
  'Düşünce Akışı, İçerik & Konuşma': 'Thought Process, Content & Speech',
  'Psikomotor & Katatonik Belirtiler': 'Psychomotor & Catatonic Signs',
  'Uyku, Enerji & Biyolojik Ritim': 'Sleep, Energy & Biological Rhythms',
  'Bellek, Dikkat & Bilişsel İşlevler': 'Memory, Attention & Cognition',
  'Psikolojik & Kişilerarası Dinamikler': 'Psychological & Interpersonal Dynamics',
  'Psikodinamik Temel Kavramlar': 'Core Psychodynamic Concepts',
  'Nöropsikiyatri & Tıbbi Ayrım': 'Neuropsychiatry & Medical Differentiation',
  'Özel Psikiyatrik Sendromlar': 'Special Psychiatric Syndromes',
  'Psikofarmakoloji, Seyir & Yan Etki': 'Psychopharmacology, Course & Side Effects',
  'Psikoterapi & Klinik Terimler': 'Psychotherapy & Clinical Terms'
};

export const ENGLISH_ENTRY_TYPE_LABELS: Record<PsychiatryAZEntryType, string> = {
  symptom: 'Symptom',
  phenomenon: 'Psychopathologic Phenomenon',
  syndrome: 'Syndrome / Clinical Picture',
  treatment: 'Treatment & Clinical Term'
};

export interface EnglishExperimentalMeta {
  key: 'interactions' | 'synapse' | 'pk' | 'circuits' | 'sleep' | 'hpa' | 'autonomic' | 'neuromodulation' | 'mindmap' | 'defense';
  trSlug: string;
  enSlug: string;
  label: string;
  badge: string;
  caption: string;
  seoTitle: string;
  seoDesc: string;
}

export const ENGLISH_EXPERIMENTAL_META: EnglishExperimentalMeta[] = [
  {
    key: 'interactions',
    trSlug: 'ilac-etkilesimi',
    enSlug: 'drug-interactions',
    label: '3D Drug Interactions',
    badge: 'CYP & QTc',
    caption: 'Explore Lithium, Clozapine, SSRI/MAOI, and QT-prolonging mechanisms across a 3D interaction graph.',
    seoTitle: '3D Drug Interaction Network | Experimental Lab | TRPsikiyatri',
    seoDesc: 'Explore Lithium, Clozapine, CYP450, and QTc psychotropic drug interactions in an interactive 3D network.'
  },
  {
    key: 'synapse',
    trSlug: 'sinaps',
    enSlug: 'synapse',
    label: '3D Synapse & Receptors',
    badge: '5-HT · D2 · GABA',
    caption: 'Interactive 3D synaptic cleft demonstrating SERT blockade, D2/5-HT2A occupancy, and GABA-A modulation.',
    seoTitle: '3D Synaptic Receptor Laboratory | Experimental Lab | TRPsikiyatri',
    seoDesc: 'Visualize SERT, 5-HT2A, D2, and GABA-A receptor pharmacology with an interactive 3D synapse simulation.'
  },
  {
    key: 'pk',
    trSlug: 'farmakokinetik',
    enSlug: 'pharmacokinetics',
    label: '3D Pharmacokinetics',
    badge: 'Cmax · Css',
    caption: 'Simulate dose, half-life (t1/2), and hepatic/renal clearance effects on steady-state therapeutic windows.',
    seoTitle: '3D Pharmacokinetics & Steady State | Experimental Lab | TRPsikiyatri',
    seoDesc: '3D model illustrating how dosing interval, half-life, and clearance shape plasma levels and therapeutic windows.'
  },
  {
    key: 'circuits',
    trSlug: 'beyin-devreleri',
    enSlug: 'brain-circuits',
    label: '3D Brain Circuits',
    badge: 'dlPFC · CSTC',
    caption: 'Visualize prefrontal cortex, amygdala, hippocampus, and CSTC loops across mood, anxiety, and OCD models.',
    seoTitle: '3D Brain Circuits & Limbic Atlas | Experimental Lab | TRPsikiyatri',
    seoDesc: 'Explore 3D neural circuit models of prefrontal cortex, amygdala, hippocampus, and CSTC pathways.'
  },
  {
    key: 'sleep',
    trSlug: 'uyku-mimarisi',
    enSlug: 'sleep-architecture',
    label: '3D Sleep Architecture',
    badge: 'REM · N3 · SCN',
    caption: 'Observe REM/N3 sleep cycles, suprachiasmatic circadian timing, caffeine load, and blue light exposure.',
    seoTitle: '3D Sleep Architecture & Circadian Rhythm | Experimental Lab | TRPsikiyatri',
    seoDesc: 'Interactive 3D hypnogram demonstrating REM/N3 stages, circadian clock dynamics, and blue light effects.'
  },
  {
    key: 'hpa',
    trSlug: 'hpa-stres',
    enSlug: 'hpa-stress',
    label: '3D HPA Axis & Stress',
    badge: 'CRH · Cortisol',
    caption: 'Follow hypothalamus-pituitary-adrenal cortisol feedback and hippocampal neuroplasticity under chronic stress.',
    seoTitle: '3D HPA Axis & Cortisol Loop | Experimental Lab | TRPsikiyatri',
    seoDesc: '3D simulation of CRH, ACTH, and cortisol feedback regulation under acute and chronic stress load.'
  },
  {
    key: 'autonomic',
    trSlug: 'otonom-vagus',
    enSlug: 'autonomic-vagus',
    label: '3D Autonomic & Vagus',
    badge: 'HRV · Paced Breathing',
    caption: 'Real-time sympathetic alarm vs. parasympathetic vagal regulation during panic and paced 4-6 breathing.',
    seoTitle: '3D Autonomic Nervous System & Vagus | Experimental Lab | TRPsikiyatri',
    seoDesc: '3D interaction of sympathetic hyperarousal and vagal tone on heart rate and heart rate variability (HRV).'
  },
  {
    key: 'neuromodulation',
    trSlug: 'noromodulasyon',
    enSlug: 'neuromodulation',
    label: '3D rTMS / tDCS / ECT',
    badge: 'dlPFC · Coil',
    caption: 'Visualize magnetic field geometry, cortical current spread, and seizure threshold models in neuromodulation.',
    seoTitle: '3D rTMS, tDCS & ECT Laboratory | Experimental Lab | TRPsikiyatri',
    seoDesc: '3D cortical visualization of magnetic coil geometry and neuromodulation mechanisms.'
  },
  {
    key: 'mindmap',
    trSlug: 'zihin-haritasi',
    enSlug: 'mind-map',
    label: '3D Mind & Diagnostic Map',
    badge: '40+ Nodes',
    caption: 'Three-layer orbital map linking clinical diagnoses, neurobiologic/psychodynamic cores, and first-line care.',
    seoTitle: '3D Psychiatric Mind & Diagnostic Map | Experimental Lab | TRPsikiyatri',
    seoDesc: 'Three-layer 3D constellation connecting psychiatric diagnoses, biological/psychodynamic cores, and treatments.'
  },
  {
    key: 'defense',
    trSlug: 'savunma-mekanizmalari',
    enSlug: 'defense-mechanisms',
    label: '3D Ego Defenses',
    badge: 'Id · Ego · Shield',
    caption: 'Conceptual psychodynamic model of immature, neurotic, and mature ego shields modulating conflict pressure.',
    seoTitle: '3D Ego Defense Mechanisms | Experimental Lab | TRPsikiyatri',
    seoDesc: 'Interactive 3D conceptual model of ego defense layers mediating internal conflict and reality adaptation.'
  }
];

export const EN_EXP_BY_TR_SLUG: Record<string, EnglishExperimentalMeta> = Object.fromEntries(
  ENGLISH_EXPERIMENTAL_META.map(m => [m.trSlug, m])
);
export const EN_EXP_BY_EN_SLUG: Record<string, EnglishExperimentalMeta> = Object.fromEntries(
  ENGLISH_EXPERIMENTAL_META.map(m => [m.enSlug, m])
);
export const EN_EXP_BY_KEY: Record<string, EnglishExperimentalMeta> = Object.fromEntries(
  ENGLISH_EXPERIMENTAL_META.map(m => [m.key, m])
);

export interface EnglishPsychInsight {
  id: number;
  title: string;
  concept: string;
  category: 'Savunma Mekanizmaları' | 'İlişkiler & Aktarım' | 'İç Dünya & Ego' | 'Gelişim & Ebeveynlik';
  categoryLabel: string;
  summary: string;
  realLifeExample: string;
  practicalInsight: string;
}

export const ENGLISH_PSYCHODYNAMIC_CATEGORIES: Record<string, string> = {
  all: 'All (20)',
  'Savunma Mekanizmaları': 'Defenses',
  'İlişkiler & Aktarım': 'Relationships & Transference',
  'İç Dünya & Ego': 'Inner World & Ego',
  'Gelişim & Ebeveynlik': 'Development & Parenting'
};

export const ENGLISH_PSYCHODYNAMIC_ARTICLES: Record<number, EnglishPsychInsight> = {
  1: {
    id: 1,
    title: 'The Unconscious & the Iceberg: Hidden Currents Guiding Our Choices',
    concept: 'The Unconscious Mind (Freud)',
    category: 'İç Dünya & Ego',
    categoryLabel: 'Inner World & Ego',
    summary: 'Many of our everyday choices, sudden flashes of anger, and recurring preferences are shaped by wishes, fears, and memories outside conscious awareness. Conscious reasoning sits above the surface while a vast emotional archive operates underneath.',
    realLifeExample: 'Inexplicably cooling off toward someone who treats you kindly, or feeling repeatedly drawn to partners you rationally know will hurt you.',
    practicalInsight: 'Instead of rushing to rationalize "Why did I feel that way?", gently ask who or what in your earlier life this emotion reminds you of.'
  },
  2: {
    id: 2,
    title: 'Childhood Templates: Old Scripts Replayed in Adult Relationships',
    concept: 'Internal Object Relations & Attachment',
    category: 'Gelişim & Ebeveynlik',
    categoryLabel: 'Development & Parenting',
    summary: 'Early relational patterns with parents and caregivers imprint an internal template of love and safety. In adulthood, we unconsciously seek familiar emotional climates—even stressful ones—because familiarity feels predictable.',
    realLifeExample: 'Growing up with a chronically critical parent and later reacting defensively—or overly anxiously seeking approval—at the slightest feedback from a partner.',
    practicalInsight: 'During a disproportionate conflict with someone close, pause and ask: "Am I responding solely to this person right now, or to an old relational echo?"'
  },
  3: {
    id: 3,
    title: 'Splitting: Seeing People as All-Good Angels or All-Bad Villains',
    concept: 'Splitting Defense Mechanism',
    category: 'Savunma Mekanizmaları',
    categoryLabel: 'Defenses',
    summary: 'Splitting protects the mind from ambivalence and disappointment by dividing people into "ideal savior" or "entirely cruel" rather than holding both good qualities and human flaws in one picture.',
    realLifeExample: 'Idealizing someone newly met during the first few weeks, then writing them off as completely untrustworthy after a single minor mistake.',
    practicalInsight: 'No human being is 100% flawless or 100% harmful. Practice keeping someone’s warmth in view even when you feel disappointed by their limits.'
  },
  4: {
    id: 4,
    title: 'Projection: "It Is Not in Me—It Is in You"',
    concept: 'Projection Mechanism',
    category: 'Savunma Mekanizmaları',
    categoryLabel: 'Defenses',
    summary: 'Uncomfortable wishes, flaws, anger, or envy that feel unacceptable to our self-image are unconsciously attributed to other people.',
    realLifeExample: 'Feeling quietly resentful toward a partner while repeatedly accusing them: "You are angry at me and pulling away, aren’t you?"',
    practicalInsight: 'When someone else’s trait irritates you disproportionately, ask honestly whether a disowned fragment of that very feeling exists inside you.'
  },
  5: {
    id: 5,
    title: 'Projective Identification: Inducing Our Unspoken Feeling in Someone Else',
    concept: 'Projective Identification (Melanie Klein)',
    category: 'Savunma Mekanizmaları',
    categoryLabel: 'Defenses',
    summary: 'When internal helplessness, shame, or anger feels unbearable, we unconsciously act in ways that evoke that exact emotional state inside the other person.',
    realLifeExample: 'A manager struggling with unspoken self-doubt micromanages a colleague so intensely that the colleague loses confidence and actually makes errors.',
    practicalInsight: 'If you suddenly feel flooded by inexplicable guilt or helplessness around a specific person, pause—that feeling may have been transmitted between you.'
  },
  6: {
    id: 6,
    title: 'Displacement: Redirecting Anger Toward a Safer Target',
    concept: 'Displacement Defense',
    category: 'Savunma Mekanizmaları',
    categoryLabel: 'Defenses',
    summary: 'Frustration that cannot safely be expressed toward a powerful or intimidating source gets redirected onto a less threatening person or situation.',
    realLifeExample: 'Swallowing unfair criticism at work all day, then snapping at a spouse or child over minor clutter at home that evening.',
    practicalInsight: 'After an outsized burst of irritability, ask: "Is this anger really aimed here—or did I stay silent somewhere else earlier today?"'
  },
  7: {
    id: 7,
    title: 'Sublimation: Channeling Raw Drives Into Art, Science, and Craft',
    concept: 'Mature Ego Defense',
    category: 'Savunma Mekanizmaları',
    categoryLabel: 'Defenses',
    summary: 'Intense, restless, or painful inner energy is transformed into socially constructive, creative, or purposeful outlets—writing, athletics, medicine, or research.',
    realLifeExample: 'Transforming profound personal grief into enduring literature, or channeling high restless drive into disciplined endurance sport.',
    practicalInsight: 'Rather than trying to crush painful feelings, give them a structured creative form: write, build, compose, or move your body.'
  },
  8: {
    id: 8,
    title: 'Repression vs. Denial: The Cost of Looking Away from Reality',
    concept: 'Repression & Denial',
    category: 'Savunma Mekanizmaları',
    categoryLabel: 'Defenses',
    summary: 'Repression pushes painful memories or feelings out of awareness; denial rejects clear external evidence right in front of us. Classic psychodynamic theory observes that unexamined conflicts often resurface indirectly through anxiety or somatic tension.',
    realLifeExample: 'Brushing off persistent medical symptoms or clear relational warning signs for years with "I am just imagining things."',
    practicalInsight: 'Facing truth hurts briefly; chronic denial silently sustains long-term anxiety and exhaustion.'
  },
  9: {
    id: 9,
    title: 'The Shadow Archetype: The Unacknowledged Strengths & Impulses Inside Us',
    concept: 'The Shadow (Carl Gustav Jung)',
    category: 'İç Dünya & Ego',
    categoryLabel: 'Inner World & Ego',
    summary: 'The Shadow holds traits—ambition, anger, envy, assertiveness—hidden away because we feared they would cost us approval. Those who never meet their Shadow mistake repression for virtue while unconsciously acting it out.',
    realLifeExample: 'Insisting "I never feel envy toward anyone," while subtly belittling peers’ achievements.',
    practicalInsight: 'Acknowledging your flawed or selfish feelings does not force you to act on them—on the contrary, awareness gives you self-governance.'
  },
  10: {
    id: 10,
    title: 'Everyday Transference: Dressing New People in Old Ghosts',
    concept: 'Transference',
    category: 'İlişkiler & Aktarım',
    categoryLabel: 'Relationships & Transference',
    summary: 'We carry unspoken expectations, awe, resentment, or fear meant for early caregivers and project them onto bosses, clinicians, or partners in the present.',
    realLifeExample: 'Feeling unusually intimidated or tongue-tied around a calm, fair supervisor because an earlier authority figure was harsh and unpredictable.',
    practicalInsight: 'Whenever an emotional reaction far exceeds the actual situation, check whether someone new has been cast in an old family role.'
  },
  11: {
    id: 11,
    title: 'The Inner Critic: The Relentless Judge Inside Our Thoughts',
    concept: 'Harsh Superego (Freud)',
    category: 'İç Dünya & Ego',
    categoryLabel: 'Inner World & Ego',
    summary: 'Internalized demanding or shaming standards echo inside us long after childhood, whispering "Never enough" and fueling depression or burnout.',
    realLifeExample: 'Unable to enjoy a major accomplishment because a voice insists, "It was just luck—soon everyone will see you fail."',
    practicalInsight: 'Psychodynamic models conceptualize this voice as internalized early expectations. Noticing it as a voice—rather than objective truth—makes room for kinder self-appraisal.'
  },
  12: {
    id: 12,
    title: '"Good Enough" Parenting: Letting Go of the Perfection Myth',
    concept: 'Good Enough Parent (Donald Winnicott)',
    category: 'Gelişim & Ebeveynlik',
    categoryLabel: 'Development & Parenting',
    summary: 'Children do not thrive under machine-like perfection; they grow resilient through warm, attuned care paired with manageable everyday frustrations and repair.',
    realLifeExample: 'An exhausted parent panicking over every cry learns that soothing connection after small misses builds genuine security.',
    practicalInsight: 'Healthy attachment is built not on zero mistakes, but on honest emotional repair after misunderstandings.'
  },
  13: {
    id: 13,
    title: 'Transitional Objects: Safe Bridges Between Inner World and Reality',
    concept: 'Transitional Object (Winnicott)',
    category: 'Gelişim & Ebeveynlik',
    categoryLabel: 'Development & Parenting',
    summary: 'A child’s comforting blanket—or an adult’s treasured book, keepsake, or quiet ritual—anchors inner security while navigating an uncertain world.',
    realLifeExample: 'Wearing a loved one’s ring during a daunting transition or grounding yourself at a familiar quiet cafe during stressful weeks.',
    practicalInsight: 'Respect your healthy anchors and comforting rituals; they help regulate the mind during life transitions.'
  },
  14: {
    id: 14,
    title: 'False Self vs. True Self: The Exhausting Mask of Constant Pleasing',
    concept: 'False Self vs. True Self (Winnicott)',
    category: 'İç Dünya & Ego',
    categoryLabel: 'Inner World & Ego',
    summary: 'Hiding genuine sadness, boundaries, or anger to keep others pleased can build a polished "model citizen" persona that leaves the person feeling hollow inside.',
    realLifeExample: '"Everyone praises how easygoing I am, yet inside I feel empty because nobody actually knows me."',
    practicalInsight: 'Notice how often you say yes out of fear of disapproval. Giving voice to honest limits lets your authentic self breathe.'
  },
  15: {
    id: 15,
    title: 'Mourning & Melancholia: Grieving a Loss vs. Turning Anger Inward',
    concept: 'Mourning and Melancholia (Freud)',
    category: 'İç Dünya & Ego',
    categoryLabel: 'Inner World & Ego',
    summary: 'In healthy grief, the external world feels painfully empty; in melancholic depression, the self feels worthless and depleted as unspoken hurt turns inward.',
    realLifeExample: 'Shifting from "I am deeply sad they left" (grief) to "I am unlovable and ruined everything" (self-directed anger).',
    practicalInsight: 'When harsh self-blame follows a breakup or loss, look gently for unspoken hurt you never felt allowed to express.'
  },
  16: {
    id: 16,
    title: 'Counter-Dependency: Using Hyper-Independence as Armor',
    concept: 'Avoidant Attachment Defense',
    category: 'İlişkiler & Aktarım',
    categoryLabel: 'Relationships & Transference',
    summary: 'Declaring "I do not need anyone" often guards against deep fears of abandonment or losing autonomy when someone gets close.',
    realLifeExample: 'Finding sudden flaws and pulling away just as a warm relationship begins deepening into real commitment.',
    practicalInsight: 'Self-reliance is healthy, but rigid emotional walls isolate us. Practice sharing small vulnerabilities with trustworthy people.'
  },
  17: {
    id: 17,
    title: 'Repetition Compulsion: Revisiting Unfinished Emotional Pain',
    concept: 'Repetition Compulsion (Freud)',
    category: 'İlişkiler & Aktarım',
    categoryLabel: 'Relationships & Transference',
    summary: 'The mind often recreates painful relational patterns with familiar-feeling partners, unconsciously hoping to win a different ending this time.',
    realLifeExample: 'Repeatedly choosing emotionally unavailable partners in an unspoken effort to finally earn warmth that was missing early on.',
    practicalInsight: 'If the same relationship script keeps repeating, it is rarely mere bad luck—awareness lets you choose differently.'
  },
  18: {
    id: 18,
    title: 'Envy vs. Jealousy: Understanding Comparison Without Shame',
    concept: 'Envy and Gratitude (Melanie Klein)',
    category: 'İç Dünya & Ego',
    categoryLabel: 'Inner World & Ego',
    summary: 'Jealousy fears losing love to a rival; envy aches over what someone else possesses and can tempt us to spoil its worth to ease our own hurt.',
    realLifeExample: 'Struggling to celebrate a friend’s recognition and finding small ways to dismiss their effort.',
    practicalInsight: 'When you notice envy, treat it as information about unmet longing rather than proof of a bad character.'
  },
  19: {
    id: 19,
    title: 'Somatization: When Unspoken Distress Speaks Through the Body',
    concept: 'Psychosomatic Expression',
    category: 'Savunma Mekanizmaları',
    categoryLabel: 'Defenses',
    summary: 'When grief, anger, or boundary strain cannot find words, physical tension—tension headaches, stomach knots, or chronic muscle tightness—often carries the message.',
    realLifeExample: 'Developing persistent stomach cramps during weeks of unspoken family tension where medical tests show no structural lesion.',
    practicalInsight: 'After medical causes are checked by a physician, ask: "If this physical tension could speak one honest sentence, what would it say?"'
  },
  20: {
    id: 20,
    title: 'Insight & Recovery: Moving from Autopilot to Conscious Choice',
    concept: 'Psychodynamic Insight',
    category: 'İç Dünya & Ego',
    categoryLabel: 'Inner World & Ego',
    summary: 'Insight does not erase the past overnight, yet it illuminates the invisible strings shaping automatic reactions—creating space between trigger and choice.',
    realLifeExample: 'Noticing an old defensive trigger arise and pausing: "Part of me feels threatened right now, yet I am an adult and can choose how to respond."',
    practicalInsight: 'Self-understanding is not self-blame—it is reclaiming authorship over how you live and connect today.'
  }
};

export interface EnglishDisorderGuide {
  name: string;
  shortTag: string;
  seoHeading: string;
  warmIntro: string;
  whatIs: string;
  whatIsNot: string;
  symptomsEmotions: string[];
  symptomsBody: string[];
  symptomsMind: string[];
  causes: string[];
  treatments: {
    therapy: string;
    meds: string;
    lifestyle: string;
  };
  familyGuide: {
    whatToSay: string[];
    whatNotToSay: string[];
  };
  differentialDiagnosis?: string;
  suicideRiskNotice?: string;
  whenToDoctor: string;
  faqs: { q: string; a: string }[];
}

export const ENGLISH_DISORDER_GUIDES: Record<DisorderKey, EnglishDisorderGuide> = {
  depression: {
    name: 'Depression (Major Depressive Disorder)',
    shortTag: 'What Is Depression?',
    seoHeading: 'What Is Depression? Symptoms, Causes, and Evidence-Based Care',
    warmIntro: 'Depression is not laziness or a lack of willpower; it reflects interacting biological, psychological, and social influences affecting mood, energy, sleep, and motivation. It cannot be explained by a single neurotransmitter deficiency, and treatment depends on severity, previous response, risks, and patient preferences.',
    whatIs: 'Depression goes far beyond ordinary sadness. People often lose interest in activities they once loved (anhedonia), feel persistently drained, and struggle with concentration or self-worth. Symptoms vary: some experience insomnia and weight loss, while others sleep excessively and feel heavy physical fatigue.',
    whatIsNot: 'Clinical depression cannot be cured simply by taking a vacation or "trying to stay positive." Like any medical condition, it deserves structured psychological and—when indicated—medical care.',
    symptomsEmotions: [
      'Persistent low mood, inner emptiness, or unexplained tearfulness most of the day',
      'Loss of interest or pleasure in hobbies and social connection (anhedonia)',
      'Intense feelings of worthlessness or disproportionate guilt',
      'Pessimism or a painful sense of hopelessness about the future'
    ],
    symptomsBody: [
      'Unrelenting fatigue and low physical energy unrelieved by rest',
      'Sleep disruption (early morning awakening, trouble falling asleep, or hypersomnia)',
      'Noticeable shifts in appetite and body weight',
      'Unexplained physical aches, chest tightness, or gastrointestinal discomfort'
    ],
    symptomsMind: [
      'Trouble concentrating, reading, or making everyday decisions',
      'Mental slowing and forgetfulness',
      'Preoccupation with thoughts of death or feeling like a burden'
    ],
    causes: [
      'Neurobiologic & Neuroplasticity Factors: Rather than a simplistic "chemical imbalance," depression involves interacting brain circuits, stress-axis (HPA) regulation, and synaptic plasticity.',
      'Genetic Vulnerability: A family history of mood disorders can increase baseline biological sensitivity.',
      'Life Stressors & Loss: Bereavement, major transitions, chronic burnout, or early adversity.',
      'Medical Contributors: Thyroid dysfunction (hypothyroidism), B12/vitamin D deficiency, or chronic inflammatory illness.'
    ],
    treatments: {
      therapy: 'Evidence-Based Psychotherapies: Cognitive Behavioral Therapy (CBT), Interpersonal Psychotherapy (IPT), and Acceptance and Commitment Therapy (ACT) help shift depressive rumination and withdrawal.',
      meds: 'Antidepressants & Medical Care: Support synaptic plasticity and emotional regulation. They do not create typical substance-addiction patterns or alter core personality; gradual physician-guided tapering prevents discontinuation discomfort. Moderate-to-severe cases often benefit from combined therapy and medication, or neuromodulation (rTMS) when needed.',
      lifestyle: 'Consistent sleep-wake rhythms, morning daylight exposure, regular moderate physical movement, and staying gently connected with trusted people support recovery.'
    },
    differentialDiagnosis: 'Differentiating Bipolar Depression: Always tell your clinician if you have ever had periods of noticeably decreased need for sleep paired with unusually high energy, racing speech, euphoria/irritability, or impulsive spending. Antidepressants alone in bipolar depression can trigger a manic switch, requiring mood-stabilizing care instead.',
    suicideRiskNotice: 'Suicide Risk & Urgent Help: Persistent hopelessness, feeling like a burden, or thoughts of self-harm are medical emergencies. Please do not carry them alone—reach out to a trusted person, go to the nearest emergency room, call 988 (US/Canada), 112 (EU/Turkey), or 999 / 111 (UK).',
    familyGuide: {
      whatToSay: [
        '"I am here with you, and there is no rush."',
        '"This is a real health condition—not your fault or a weakness."',
        '"If you cannot do anything today, I can simply sit quietly with you."',
        '"Let us reach out to a doctor together and take this step by step."'
      ],
      whatNotToSay: [
        '"Just stop overthinking it—you will be fine."',
        '"Look at everything you have, why are you ungrateful?"',
        '"It is all in your head, just try harder."',
        '"A quick holiday would fix everything."'
      ]
    },
    whenToDoctor: 'Seek psychiatric or medical evaluation promptly if symptoms last continuously for more than two weeks, impair daily work/home functioning, or include any thoughts of self-harm.',
    faqs: [
      {
        q: 'Will depression go away on its own without treatment?',
        a: 'While mild episodes can sometimes ease over months, untreated depression carries high risks of chronicity and recurrence. Professional treatment shortens recovery and protects quality of life.'
      },
      {
        q: 'Are antidepressants addictive?',
        a: 'No. Antidepressants do not cause cravings, euphoria-seeking, or dose-escalation addiction. Gradual medical tapering is simply used to avoid temporary physiological adaptation symptoms.'
      },
      {
        q: 'How long does medication treatment usually last?',
        a: 'For a first depressive episode, maintenance treatment typically continues for 6 to 9 months after full recovery to prevent relapse.'
      }
    ]
  },
  anxiety: {
    name: 'Generalized Anxiety Disorder (GAD)',
    shortTag: 'What Is Anxiety?',
    seoHeading: 'What Is Generalized Anxiety Disorder? Symptoms & Effective Relief',
    warmIntro: 'Anxiety is a natural protective alarm system. In Generalized Anxiety Disorder (GAD), persistent, difficult-to-control worry interferes with everyday functioning. CBT and appropriate medication are established treatment options.',
    whatIs: 'For six months or longer, a person experiences hard-to-control worry across everyday areas such as health, work, finances, or family safety, accompanied by physical tension and restlessness.',
    whatIsNot: 'GAD is not mere "overreacting" or personality nervousness—CBT and appropriate medication are established treatment options that help regulate persistent worry.',
    symptomsEmotions: [
      'Feeling persistently keyed up, restless, or on edge most days',
      'Difficulty shutting off repetitive worry loops',
      'Irritability and lowered frustration tolerance',
      'Intolerance of everyday uncertainty'
    ],
    symptomsBody: [
      'Chronic muscle tension in the neck, shoulders, and back',
      'Chest tightness, air hunger, or heart palpitations',
      'Stomach cramps, nausea, or irritable digestion',
      'Trouble falling asleep and nighttime jaw clenching'
    ],
    symptomsMind: [
      'Mind going blank under stress or poor concentration',
      'Automatic catastrophic "what if" forecasting',
      'Repeated checking and excessive safety behaviors'
    ],
    causes: [
      'Biological & Threat-Processing Factors: Interacting genetic vulnerability and threat-appraisal circuits rather than a simplistic GABA or serotonin imbalance.',
      'Life History: Growing up in unpredictable or highly anxious environments.',
      'Chronic Load: Prolonged work pressure, caregiving burden, or financial insecurity.'
    ],
    treatments: {
      therapy: 'Cognitive Behavioral Therapy (CBT): Challenges catastrophic predictions, builds tolerance for uncertainty, and teaches somatic relaxation skills.',
      meds: 'SSRIs and SNRIs: Lower baseline nervous-system hyperarousal without forming typical addiction patterns; tapered gradually with a clinician.',
      lifestyle: 'Limiting caffeine, slow diaphragmatic breathing, and consistent aerobic exercise calm autonomic arousal.'
    },
    familyGuide: {
      whatToSay: [
        '"I see how anxious you feel right now; you are safe and I am here."',
        '"Let us slow our breathing together—there is no hurry."'
      ],
      whatNotToSay: [
        '"You are making a big deal out of nothing."',
        '"Just calm down!" (Demanding calm during acute anxiety heightens tension)'
      ]
    },
    whenToDoctor: 'Consult a clinician if worry disrupts sleep, causes physical tension/stomach symptoms, or occupies most of your waking hours.',
    faqs: [
      {
        q: 'Can anxiety cause a heart attack or stroke?',
        a: 'Once cardiac/medical causes have been ruled out by a physician, anxiety palpitations represent a sympathetic alarm response rather than coronary blockage. Always seek urgent medical evaluation for new or atypical chest pain, shortness of breath, or fainting.'
      },
      {
        q: 'Is anxiety treatable long term?',
        a: 'Yes. Anxiety disorders have some of the highest response rates in psychiatry using CBT and, when appropriate, first-line medications.'
      }
    ]
  },
  panic: {
    name: 'Panic Attacks & Panic Disorder',
    shortTag: 'What Is a Panic Attack?',
    seoHeading: 'What Is a Panic Attack? Symptoms & How It Differs from Cardiac Events',
    warmIntro: 'Panic symptoms typically peak within minutes, often including pounding heartbeat, chest tightness, and shortness of breath. New, unusual, or severe chest pain, breathlessness, or fainting may require urgent medical evaluation, and panic attacks do not guarantee normal medical investigations.',
    whatIs: 'A sudden surge of intense fear peaking within minutes and gradually subsiding. While diagnosed panic attacks arise from an oversensitive nervous-system alarm rather than heart muscle injury, new or atypical medical symptoms must be evaluated promptly.',
    whatIsNot: 'Panic attacks are not signs of losing your mind—they resemble a sensitive smoke detector firing without an actual fire.',
    symptomsEmotions: [
      'Sudden fear of dying or having a medical catastrophe',
      'Fear of losing control or going crazy',
      'Detachment from oneself (depersonalization) or surroundings feeling dreamlike (derealization)'
    ],
    symptomsBody: [
      'Rapid, pounding heart rate (tachycardia)',
      'Air hunger, lump in the throat, or breathlessness',
      'Chest pressure or tightness',
      'Tingling/numbness in hands, arms, or around lips',
      'Dizziness, lightheadedness, or fear of fainting'
    ],
    symptomsMind: [
      'Constant dread of the next attack (anticipatory anxiety)',
      'Avoiding crowded places or being far from medical help (agoraphobia)'
    ],
    causes: [
      'Autonomic False Alarm: Sudden misfiring of the fight-or-flight system.',
      'Catastrophic Misinterpretation: Reading normal heart-rate fluctuations as immediate danger.',
      'Triggers: Sleep deprivation, high caffeine intake, acute illness, or severe stress.'
    ],
    treatments: {
      therapy: 'Panic-Focused CBT: Retrains catastrophic body interpretations and gradually removes avoidance behaviors.',
      meds: 'First-line SSRIs/SNRIs lower alarm sensitivity and prevent recurrent attacks.',
      lifestyle: 'Extended exhalations (e.g., 4-second inhale, 6-second exhale) stimulate vagal calming.'
    },
    familyGuide: {
      whatToSay: [
        '"This wave will peak and ease within minutes—I am staying right with you."',
        '"If these symptoms feel new, unusual, or severe, we can get medical assessment right away."'
      ],
      whatNotToSay: [
        '"Why are you making this up again?"',
        '"Just ignore it—nothing could ever be medically wrong."'
      ]
    },
    whenToDoctor: 'Always seek urgent medical evaluation for new, unusual, or severe chest pain, breathlessness, or fainting; once medical causes are appropriately assessed, consult psychiatry for targeted care.',
    faqs: [
      {
        q: 'How long does a panic attack last?',
        a: 'Panic symptoms typically peak within minutes and gradually subside as adrenaline clears.'
      },
      {
        q: 'Can panic attacks guarantee all medical tests are normal?',
        a: 'No. Panic attacks do not guarantee normal medical investigations. Seek urgent care (911/988/112) whenever chest pain, breathlessness, or fainting is new, unusual, or severe.'
      }
    ]
  },
  bipolar: {
    name: 'Bipolar Disorder (Types I & II)',
    shortTag: 'What Is Bipolar Disorder?',
    seoHeading: 'What Is Bipolar Disorder? Mania, Depression & Long-Term Stability',
    warmIntro: 'Bipolar disorder is a biological mood condition. Bipolar I requires a history of mania, whereas major depression is not required; Bipolar II involves hypomania and major depressive episodes without a history of mania. Episodes are not ordinary day-to-day mood swings.',
    whatIs: 'During mania, a person may feel euphoric or intensely irritable, sleep only 2–3 hours without fatigue, speak rapidly, and take major financial or personal risks. Depressive phases bring profound exhaustion, hopelessness, and slowing.',
    whatIsNot: 'Bipolar disorder is not ordinary hour-to-hour moodiness—episodes typically span days to weeks and disrupt circadian rhythms.',
    symptomsEmotions: [
      'Mania: Intense euphoria, grandiosity, or severe irritability',
      'Depression: Deep sorrow, loss of pleasure, and guilt'
    ],
    symptomsBody: [
      'Mania: Dramatically reduced need for sleep without feeling tired',
      'Mania: Pressured, rapid speech and physical restlessness',
      'Depression: Severe fatigue and disrupted sleep/appetite'
    ],
    symptomsMind: [
      'Mania: Racing thoughts, grandiose plans, impulsive spending or risk-taking',
      'Depression: Slowed thinking, indecision, hopelessness'
    ],
    causes: [
      'Strong Heritability: One of the most genetically influenced conditions in psychiatry.',
      'Circadian & Neurochemical Sensitivity: Sleep loss can directly precipitate manic switches.'
    ],
    treatments: {
      therapy: 'Psychoeducation & Interpersonal and Social Rhythm Therapy (IPSRT): Helps track early relapse signs and stabilize daily routines.',
      meds: 'Mood Stabilizers (such as Lithium) and second-generation agents form the cornerstone of episode prevention.',
      lifestyle: 'Protecting consistent sleep and wake times is one of the highest-impact daily protective habits.'
    },
    familyGuide: {
      whatToSay: [
        '"Keeping up with your care keeps you in control—we support you."',
        '"I noticed your sleep dropped sharply; let us check in with your doctor early."'
      ],
      whatNotToSay: [
        '"You feel great now, you can stop your medication." (Stopping abruptly triggers relapse)'
      ]
    },
    whenToDoctor: 'Seek prompt psychiatric care if someone stops sleeping for days, speaks rapidly, takes uncharacteristic risks, or enters deep depression.',
    faqs: [
      {
        q: 'Can people with bipolar disorder work and build families?',
        a: 'Yes. With steady clinical follow-up and preventive care, most people maintain thriving careers and relationships.'
      }
    ]
  },
  ocd: {
    name: 'Obsessive-Compulsive Disorder (OCD)',
    shortTag: 'What Is OCD?',
    seoHeading: 'What Is OCD? Obsessions, Compulsions & ERP Treatment',
    warmIntro: 'OCD may involve obsessions, compulsions, or both, and insight varies across individuals. CBT incorporating exposure and response prevention (ERP) and SSRIs are established treatments.',
    whatIs: 'Repeated handwashing from contamination fears, endlessly checking locks/stoves, symmetry rituals, or silent mental counting are common presentations. Compulsions bring brief relief that unintentionally reinforces the obsession.',
    whatIsNot: 'OCD is not simply enjoying neatness or organization—it is a distressing, time-consuming cycle that interferes with daily life.',
    symptomsEmotions: [
      'Intense anxiety, disgust, or guilt triggered by unwanted intrusive thoughts',
      'Urge for things to feel "just right" or completely certain'
    ],
    symptomsBody: [
      'Raw, irritated hands from excessive washing',
      'Physical exhaustion from hours spent repeating checks'
    ],
    symptomsMind: [
      'Contamination, harm, taboo, or scrupulosity obsessions',
      'Doubt and repetitive checking (doors, appliances, messages)',
      'Mental rituals (repeating silent phrases or neutralizing numbers)'
    ],
    causes: [
      'Cortico-Striato-Thalamo-Cortical (CSTC) Loops: Overactive error-detection circuits that fail to turn off danger signals.',
      'Genetic & Serotonergic Factors.'
    ],
    treatments: {
      therapy: 'Exposure and Response Prevention (ERP): First-line gold-standard psychotherapy teaching the brain to tolerate anxiety without performing rituals.',
      meds: 'SSRIs (often at higher OCD target doses under medical supervision) calm circuit hyperactivity.',
      lifestyle: 'Gradually delaying rituals and reducing family reassurance loops.'
    },
    familyGuide: {
      whatToSay: [
        '"I know these intrusive thoughts hurt—this is OCD, not your fault."',
        '"Checking for you feeds the cycle; let us stick to your therapist’s plan."'
      ],
      whatNotToSay: [
        '"Just stop washing your hands, it makes no sense!"',
        'Participating in reassurance or checking rituals.'
      ]
    },
    whenToDoctor: 'Consult a clinician if obsessions or rituals take over an hour a day or interfere with work, school, or family life.',
    faqs: [
      {
        q: 'Do scary intrusive thoughts mean I secretly want them to happen?',
        a: 'No. OCD targets the very things you care about and fear most—intrusive thoughts reflect false-alarm brain noise, not genuine desire.'
      }
    ]
  },
  adhd: {
    name: 'Adult ADHD (Attention-Deficit/Hyperactivity Disorder)',
    shortTag: 'What Is Adult ADHD?',
    seoHeading: 'What Is Adult ADHD? Symptoms, Executive Function & Diagnosis',
    warmIntro: 'ADHD is a neurodevelopmental disorder. Hyperfocus and time-management difficulties may occur, though they are not independent diagnostic criteria; clinical assessment requires developmental history and functional evaluation.',
    whatIs: 'Present since childhood, adult ADHD shows up as chronic procrastination, time-management difficulties, misplaced keys/phones, mental restlessness, and inconsistent organization.',
    whatIsNot: 'ADHD is not just childhood hyperactivity—many adults live undiagnosed with quiet inattentive symptoms.',
    symptomsEmotions: [
      'Chronic self-criticism over unrealized potential',
      'Rejection sensitivity and frustration bursts'
    ],
    symptomsBody: [
      'Restless leg tapping or fidgeting',
      'Feeling driven by an internal motor that never shuts off'
    ],
    symptomsMind: [
      'Chronic task initiation paralysis and missed deadlines',
      'Losing track of time and misplacing everyday items',
      'Mind drifting mid-conversation'
    ],
    causes: [
      'Neurodevelopmental & Genetic Factors: Heritable neurodevelopmental variations in attention, executive function, and impulse-control networks.'
    ],
    treatments: {
      therapy: 'ADHD-Focused CBT: Practical external scaffolding, time-blocking, and breaking tasks into small steps.',
      meds: 'Clinician-monitored stimulant or non-stimulant medications noticeably improve focus and executive control.',
      lifestyle: 'Visual minimalism, brief Pomodoro sprints, external reminders, and daily exercise.'
    },
    familyGuide: {
      whatToSay: [
        '"I know forgetting did not mean you do not care."',
        '"Let us break this task into step one together."'
      ],
      whatNotToSay: [
        '"You are just lazy—focus harder!"'
      ]
    },
    whenToDoctor: 'Seek evaluation if lifelong distractibility, disorganization, or impulsivity disrupts career or relationships.',
    faqs: [
      {
        q: 'Are ADHD stimulant medications addictive?',
        a: 'Stimulants are controlled prescriptions carrying misuse potential if taken improperly without medical oversight. However, when used at prescribed oral therapeutic doses under clinician care, abuse risk is low and long-term studies do not show increased substance-use disorder risk.'
      }
    ]
  },
  ptsd: {
    name: 'Post-Traumatic Stress Disorder (PTSD)',
    shortTag: 'What Is PTSD?',
    seoHeading: 'What Is PTSD? Flashbacks, Hypervigilance & Trauma Therapies',
    warmIntro: 'PTSD may involve re-experiencing, avoidance, and other trauma-related symptoms following terrifying or traumatic events. Trauma-focused psychotherapies are central treatments.',
    whatIs: 'Characterized by intrusive flashbacks, nightmares, avoidance of trauma reminders, negative shifts in mood or beliefs, and heightened hypervigilance.',
    whatIsNot: 'PTSD is not simply "being unable to let go." Failure to store traumatic memories normally is not an established single explanation; multiple neurobiological and psychological factors interact.',
    symptomsEmotions: [
      'Emotional numbness and detachment from loved ones',
      'Persistent sense of threat or distrust'
    ],
    symptomsBody: [
      'Exaggerated startle response to sudden noises',
      'Nightmares, night sweats, and insomnia'
    ],
    symptomsMind: [
      'Flashbacks feeling as though the trauma is recurring now',
      'Active avoidance of reminders, places, or conversations'
    ],
    causes: [
      'Trauma-Related Threat & Appraisal Factors: Interacting fear-conditioning, cognitive appraisal, and physiological stress responses rather than a single memory-storage defect.'
    ],
    treatments: {
      therapy: 'Trauma-Focused Psychotherapies (EMDR, TF-CBT, CPT): Central evidence-based treatments for processing trauma-related distress and avoidance.',
      meds: 'Medical support for severe hyperarousal, sleep disruption, or comorbid depression.',
      lifestyle: 'Five-senses grounding techniques and predictable safe routines.'
    },
    familyGuide: {
      whatToSay: [
        '"The danger is over; you are safe here with me now."',
        '"You can share when ready—I will not force you to talk."'
      ],
      whatNotToSay: [
        '"It has been months, just forget it already."'
      ]
    },
    whenToDoctor: 'Consult a specialist if nightmares, flashbacks, and avoidance persist beyond one month after trauma.',
    faqs: [
      {
        q: 'How does trauma-focused therapy help PTSD?',
        a: 'Trauma-focused psychotherapies such as EMDR and trauma-focused CBT help safely reduce intrusive re-experiencing, avoidance, and distress.'
      }
    ]
  },
  social_anxiety: {
    name: 'Social Anxiety Disorder (Social Phobia)',
    shortTag: 'What Is Social Anxiety?',
    seoHeading: 'What Is Social Anxiety Disorder? Symptoms & CBT Recovery',
    warmIntro: 'Social anxiety involves significant distress or avoidance related to fear of negative evaluation in social or performance situations. Disorder-specific CBT is an established treatment option.',
    whatIs: 'Speaking in groups, eating in public, or interacting with unfamiliar people triggers intense dread, blushing, trembling, sweating, and days of anticipatory worry beforehand.',
    whatIsNot: 'It is not disliking people—it is fear of negative evaluation getting in the way of connection.',
    symptomsEmotions: [
      'Fear of embarrassment or negative evaluation',
      'Days of dread prior to social gatherings'
    ],
    symptomsBody: [
      'Sudden facial blushing and hot flashes',
      'Voice trembling, shaky hands, sweating, palpitations'
    ],
    symptomsMind: [
      'Belief that "Everyone notices my nervousness and judges me"',
      'Post-event rumination replaying every spoken sentence'
    ],
    causes: [
      'Heightened social threat sensitivity, past bullying or harsh criticism, and cautious temperament.'
    ],
    treatments: {
      therapy: 'Disorder-Specific CBT with gradual exposure tests unrealistic embarrassment predictions and builds confidence without forcing eye contact as a universal therapeutic objective.',
      meds: 'Serotonergic medications or targeted options under medical guidance.',
      lifestyle: 'Small, self-paced social goals and self-compassion.'
    },
    familyGuide: {
      whatToSay: [
        '"Feeling nervous is human—showing up already takes courage."'
      ],
      whatNotToSay: [
        '"Why are you so timid? Just speak up!"'
      ]
    },
    whenToDoctor: 'Seek care if social fear stops you from attending school, interviews, or building friendships.',
    faqs: [
      {
        q: 'Can social anxiety improve without medication?',
        a: 'Yes. Disorder-specific Cognitive Behavioral Therapy is an established first-line option that delivers strong, lasting improvement.'
      }
    ]
  },
  insomnia: {
    name: 'Chronic Insomnia Disorder',
    shortTag: 'What Is Insomnia?',
    seoHeading: 'What Is Chronic Insomnia? Causes & CBT-I First-Line Relief',
    warmIntro: 'Chronic insomnia generally involves sleep difficulties despite adequate opportunity, with daytime impairment at least three nights weekly for at least three months. CBT-I is first-line treatment.',
    whatIs: 'Difficulty falling asleep, staying asleep, or waking too early despite adequate opportunity for sleep, paired with daytime fatigue, irritability, or poor focus.',
    whatIsNot: 'Insomnia is not an irreversible destiny—circadian timing and conditioned bedtime arousal can be retrained.',
    symptomsEmotions: [
      'Evening dread ("I will not sleep again tonight")',
      'Daytime irritability and exhaustion'
    ],
    symptomsBody: [
      'Heavy eyes, tension headaches, daytime fatigue',
      'Sudden alertness the moment you lie down in bed'
    ],
    symptomsMind: [
      'Repeatedly checking the clock and calculating hours left',
      'Daytime brain fog and forgetfulness'
    ],
    causes: [
      'Late screen blue-light exposure delaying melatonin, chronic stress arousal, and irregular schedules.'
    ],
    treatments: {
      therapy: 'CBT for Insomnia (CBT-I): International first-line treatment using stimulus control, sleep scheduling, and cognitive tools.',
      meds: 'Medication safety and dependence risks vary across sleep agents; short-term clinician-guided regimens may be considered when indicated.',
      lifestyle: 'Fixed wake time every morning with bright daylight, caffeine cutoff by early afternoon, and leaving bed if awake past 20 minutes.'
    },
    familyGuide: {
      whatToSay: [
        '"Even resting quietly helps your body—do not force sleep."'
      ],
      whatNotToSay: [
        '"Just close your eyes and stop thinking!"'
      ]
    },
    whenToDoctor: 'Consult a physician if sleep problems occur 3+ nights weekly for three months or impair daytime functioning.',
    faqs: [
      {
        q: 'Do sleep medications carry dependence risks?',
        a: 'Medication safety and dependence risks vary depending on the class and duration of use. CBT-I is recommended first-line, and any medication requires individualized physician guidance.'
      }
    ]
  },
  somatization: {
    name: 'Somatic Symptom Disorder & Illness Anxiety Disorder',
    shortTag: 'What Is Health Anxiety?',
    seoHeading: 'Somatic Symptom Disorder & Illness Anxiety Disorder Explained',
    warmIntro: 'Somatic symptom disorder does not require medically unexplained symptoms; it centers on distressing physical symptoms and excessive health-related thoughts or behaviors. Illness anxiety disorder primarily involves fear of having a serious illness, with absent or mild somatic symptoms.',
    whatIs: 'Distinguishing the two diagnoses matters clinically: in Somatic Symptom Disorder, distressing physical symptoms are present whether or not a medical explanation exists. In Illness Anxiety Disorder, severe worry about having or developing a serious illness predominates while bodily symptoms are mild or absent.',
    whatIsNot: 'Neither condition is "making things up"—both involve genuine distress, and any new medical symptoms always require appropriate medical assessment.',
    symptomsEmotions: [
      'Persistent fear that doctors missed a serious illness',
      'Intense distress while awaiting test results'
    ],
    symptomsBody: [
      'Somatic Symptom Disorder: Real, distressing bodily aches, fatigue, or autonomic sensations',
      'Illness Anxiety Disorder: Mild or absent somatic symptoms alongside repeated pulse/body checks'
    ],
    symptomsMind: [
      'Hours spent searching medical symptoms online (cyberchondria)',
      'Medical reassurance lasting only briefly before doubt returns'
    ],
    causes: [
      'Past sudden illness/loss of a loved one, heightened interoceptive focus, and difficulty putting distress into words.'
    ],
    treatments: {
      therapy: 'CBT reduces body-checking habits and helps address disproportionate health-threat beliefs.',
      meds: 'Serotonergic treatments alongside CBT can reduce somatic hyper-focus and anxiety when clinically indicated.',
      lifestyle: 'Coordinating care with one consistent primary physician and limiting online symptom searches.'
    },
    differentialDiagnosis: 'Somatic Symptom Disorder vs Illness Anxiety Disorder: Somatic symptom disorder does not require medically unexplained symptoms and features prominent physical distress; illness anxiety disorder features fear of serious disease with absent or mild physical symptoms. New medical symptoms require appropriate evaluation.',
    familyGuide: {
      whatToSay: [
        '"I know your distress feels real; let us rely on consistent medical follow-up rather than repeated online searches."'
      ],
      whatNotToSay: [
        '"You are a hypochondriac—there is nothing wrong with you!"'
      ]
    },
    whenToDoctor: 'Seek appropriate medical evaluation for any new medical symptoms, and consult psychiatric care if health fears or symptom preoccupation dominate daily life.',
    faqs: [
      {
        q: 'Will seeing a psychiatrist mean physical illnesses get overlooked?',
        a: 'No. Psychiatrists are medical doctors (MDs) who ensure new medical symptoms receive appropriate medical assessment alongside mental health care.'
      }
    ]
  },
  schizophrenia: {
    name: 'Schizophrenia & Psychotic Disorders',
    shortTag: 'What Is Schizophrenia?',
    seoHeading: 'What Is Schizophrenia? Symptoms, Treatment & Rehabilitation',
    warmIntro: 'Schizophrenia is a heterogeneous psychiatric disorder affecting perception, thinking, and functioning. Psychosis itself can occur in various psychiatric and medical conditions. Treatment may include antipsychotics, psychosocial interventions, and individualized rehabilitation.',
    whatIs: 'Periods of disrupted reality testing involving hearing voices others do not hear (hallucinations), fixed false beliefs (delusions), disorganized speech, and negative symptoms such as withdrawal.',
    whatIsNot: 'Schizophrenia is NOT Dissociative Identity Disorder ("split personality"). Clinical assessment addresses individual symptoms, support needs, and risk factors rather than simplistic stereotypes.',
    symptomsEmotions: [
      'Blunted emotional expression',
      'Marked withdrawal from friends and daily life'
    ],
    symptomsBody: [
      'Decline in personal hygiene and daily structure',
      'Unusual stillness or purposeless repetitive movements'
    ],
    symptomsMind: [
      'Auditory hallucinations (hearing voices or whispers)',
      'Delusions ("People are tracking or plotting against me")',
      'Disorganized thinking and tangential speech'
    ],
    causes: [
      'Heterogeneous Neurobiology: Complex interplay of genetic vulnerability, early neurodevelopmental factors, and multiple neurotransmitter pathways rather than a simplistic dopamine imbalance.'
    ],
    treatments: {
      therapy: 'Psychosocial interventions, individualized rehabilitation, and structured family education.',
      meds: 'Antipsychotic medications (oral or long-acting formulations) guided by individualized clinical response and tolerability.',
      lifestyle: 'Protecting sleep rhythms and avoiding cannabis or stimulants.'
    },
    familyGuide: {
      whatToSay: [
        '"I hear how real and frightening those experiences feel to you; I am right here beside you."'
      ],
      whatNotToSay: [
        '"You are making it up—be logical!"'
      ]
    },
    whenToDoctor: 'Seek urgent psychiatric evaluation if someone experiences hallucinations, delusions, disorganized speech, or sudden functional decline.',
    faqs: [
      {
        q: 'Can people recover meaningful function with schizophrenia?',
        a: 'Outcomes vary because schizophrenia is heterogeneous, and individualized combinations of antipsychotic care, psychosocial support, and rehabilitation help many individuals regain stability and functioning.'
      }
    ]
  },
  eating_disorders: {
    name: 'Eating Disorders (Anorexia, Bulimia, BED & ARFID)',
    shortTag: 'What Are Eating Disorders?',
    seoHeading: 'What Are Eating Disorders? Warning Signs & Individualized Care',
    warmIntro: 'Eating disorders can occur across body weights and affect physical and mental health. Anorexia nervosa, bulimia nervosa, binge eating disorder, and ARFID are distinct conditions, and treatment depends on diagnosis, age, and medical risk.',
    whatIs: 'Severe restriction and low weight (Anorexia), binge eating with compensatory behaviors (Bulimia), recurrent uncontrollable binges without purging (Binge Eating Disorder), or avoidant/restrictive eating unrelated to body-image distress (ARFID).',
    whatIsNot: 'They are never "attention-seeking"—medical complications and nutritional compromise require tailored clinical care regardless of body weight.',
    symptomsEmotions: [
      'Distressing preoccupation with weight, shape, or eating control (depending on diagnosis)',
      'Intense shame and guilt around eating'
    ],
    symptomsBody: [
      'Rapid weight shifts, missed menstrual cycles, dizziness',
      'Tooth enamel erosion or sore throat from purging'
    ],
    symptomsMind: [
      'Distorted body image or distressing eating rigidity',
      'Compulsive calorie counting and eating in secret'
    ],
    causes: [
      'Perfectionistic temperament, cultural body pressure, trauma, and genetic vulnerability.'
    ],
    treatments: {
      therapy: 'Diagnosis- and age-specific psychological care such as CBT-ED, guided self-help, or Family-Based Treatment.',
      meds: 'Targeted medical support where clinically indicated alongside primary psychological and nutritional care.',
      lifestyle: 'Individualized medical and nutritional planning tailored to diagnosis, age, and medical risk—avoiding unsupervised dietary rules or universal weighing schedules.'
    },
    familyGuide: {
      whatToSay: [
        '"Your worth has nothing to do with a number on a scale—we will face this together."'
      ],
      whatNotToSay: [
        '"Just eat something—you look like skin and bones!"'
      ]
    },
    whenToDoctor: 'Seek urgent medical care for rapid weight loss, fainting, food refusal, medical instability, or frequent purging.',
    faqs: [
      {
        q: 'When is hospitalization needed for an eating disorder?',
        a: 'If severe weight loss, slow heart rate, or electrolyte imbalances create medical danger, inpatient medical stabilization comes first before outpatient therapy.'
      }
    ]
  },
  burnout: {
    name: 'Burnout (Occupational Phenomenon) & Chronic Stress',
    shortTag: 'What Is Burnout?',
    seoHeading: 'What Is Burnout? ICD-11 Definition & Differential Diagnosis',
    warmIntro: 'ICD-11 classifies burnout as an occupational phenomenon related to unsuccessfully managed chronic workplace stress, not a medical disorder. Depression, anxiety, and other causes of persistent fatigue should always be considered in differential diagnosis.',
    whatIs: 'Characterized by feelings of energy depletion or exhaustion, increased mental distance or cynicism related to one’s job, and reduced professional efficacy resulting from chronic workplace stress.',
    whatIsNot: 'Burnout is not an independent medical disorder and is not laziness—though overlapping symptoms can mask clinical depression or medical fatigue.',
    symptomsEmotions: [
      'Morning dread and emotional numbness toward work',
      'Mental distance and cynicism'
    ],
    symptomsBody: [
      'Persistent neck/shoulder tightness and tension headaches',
      'Fatigue unrelieved by brief rest'
    ],
    symptomsMind: [
      'Reduced sense of professional efficacy',
      'Irritability and concentration drift'
    ],
    causes: [
      'Unsuccessfully managed chronic workplace stress, excessive workload, low autonomy, and lack of recovery.'
    ],
    treatments: {
      therapy: 'CBT, stress-management, and boundary-setting strategies alongside workplace workload adjustments.',
      meds: 'Burnout itself is not treated with medication; pharmacotherapy is considered only if clinical depression or anxiety disorder is diagnosed.',
      lifestyle: 'Protected off-work recovery, workload boundaries, and addressing sleep or physical health.'
    },
    familyGuide: {
      whatToSay: [
        '"You do not have to carry everything alone—you deserve real rest."'
      ],
      whatNotToSay: [
        '"Everyone works hard, why are you complaining?"'
      ]
    },
    whenToDoctor: 'Consult a clinician if exhaustion persists or overlaps with depressed mood, anxiety, or physical symptoms so medical and psychiatric causes are evaluated.',
    faqs: [
      {
        q: 'Is burnout a medical diagnosis?',
        a: 'No. ICD-11 classifies burnout as an occupational phenomenon rather than a medical disorder, making differential diagnosis with depression and anxiety essential.'
      }
    ]
  },
  addiction: {
    name: 'Substance & Behavioral Addictions',
    shortTag: 'What Is Addiction?',
    seoHeading: 'What Is Addiction? A Treatable Brain Condition, Not Moral Failure',
    warmIntro: 'Addiction is neither moral failure nor lack of character—it is a treatable medical condition involving reward, habit, and impulse-control circuits. Tolerance and withdrawal are not universally present in substance use disorders.',
    whatIs: 'Continued use of alcohol, drugs, or behaviors (such as gambling) despite clear harm, impaired control, and intense cravings; tolerance and withdrawal may or may not be present.',
    whatIsNot: 'Stopping abruptly is not always safe—abrupt cessation of alcohol or benzodiazepines can be dangerous in some individuals and requires medical supervision.',
    symptomsEmotions: [
      'Agitation and irritability when unable to access the substance',
      'Deep secrecy, shame, and guilt'
    ],
    symptomsBody: [
      'When withdrawal occurs: tremor, sweating, nausea, rapid pulse (abrupt alcohol/benzodiazepine cessation can be medically dangerous)',
      'Sleep and appetite disruption'
    ],
    symptomsMind: [
      'Intense cravings dominating daily thoughts',
      'Minimizing or concealing harmful consequences'
    ],
    causes: [
      'Genetic susceptibility, early trauma, and attempting to self-medicate untreated anxiety, depression, or pain.'
    ],
    treatments: {
      therapy: 'Motivational Interviewing, Addiction CBT, and structured peer recovery programs.',
      meds: 'Supervised medical stabilization where needed (especially for alcohol/benzodiazepines) plus evidence-based maintenance medications (detoxification alone is not a substitute for long-term opioid use disorder treatment).',
      lifestyle: 'Changing trigger environments and seeking confidential recovery services.'
    },
    familyGuide: {
      whatToSay: [
        '"We know this is a medical condition—when you are ready for treatment, we stand with you."'
      ],
      whatNotToSay: [
        '"We will cover your debts one last time" (Enabling prolongs active addiction).'
      ]
    },
    whenToDoctor: 'Seek urgent medical care if stopping alcohol or benzodiazepines triggers tremor, fever, confusion, or severe withdrawal; seek specialist addiction care for ongoing loss of control.',
    faqs: [
      {
        q: 'Is detoxification alone enough to treat opioid use disorder?',
        a: 'No. Detoxification alone is not a substitute for long-term opioid use disorder treatment, which requires ongoing medication-assisted and psychosocial care.'
      }
    ]
  },
  grief: {
    name: 'Prolonged Grief Disorder & Bereavement',
    shortTag: 'What Is Prolonged Grief?',
    seoHeading: 'Prolonged Grief Disorder: DSM-5-TR, ICD-11 & Grief-Focused Care',
    warmIntro: 'Prolonged grief disorder differs from normal bereavement. DSM-5-TR specifies at least 12 months after loss for adults and six months for children and adolescents, while ICD-11 uses a minimum six-month framework with attention to cultural expectations. Grief-focused psychotherapy is central.',
    whatIs: 'Persistent intense yearning, preoccupation with the deceased, identity disruption, and difficulty engaging in daily life that exceeds expected cultural and developmental norms.',
    whatIsNot: 'Persistent grief does not mean everyone has a mental disorder, and people experiencing intense distress never have to wait for diagnostic timelines before seeking supportive care.',
    symptomsEmotions: [
      'Unrelenting acute longing and sorrow',
      'Disbelief or painful survivor guilt'
    ],
    symptomsBody: [
      'Physical heaviness in the chest and fatigue',
      'Long-term sleep disruption'
    ],
    symptomsMind: [
      'Avoiding every reminder—or intense preoccupation with the deceased',
      'Difficulty imagining meaning or future engagement'
    ],
    causes: [
      'Sudden, traumatic, or unexpected bereavement, or unresolved relational conflict prior to loss.'
    ],
    treatments: {
      therapy: 'Grief-Focused Psychotherapy is central for processing painful bereavement blocks and rebuilding daily meaning.',
      meds: 'Considered under medical care only if co-occurring Major Depressive Disorder develops.',
      lifestyle: 'Sharing memories safely with trusted support and taking gentle daily steps.'
    },
    familyGuide: {
      whatToSay: [
        '"Your loss matters; take your time—I am right here to listen."'
      ],
      whatNotToSay: [
        '"Move on already, crying will not bring them back."'
      ]
    },
    whenToDoctor: 'You do not need to wait 6–12 months to seek help—consult a clinician whenever bereavement distress feels overwhelming, impairs daily care, or involves thoughts of self-harm.',
    faqs: [
      {
        q: 'How do normal grief and depression differ?',
        a: 'In normal grief, pain comes in waves while warm memories still bring moments of comfort; clinical depression brings pervasive worthlessness and inability to feel any positive emotion.'
      }
    ]
  },
  borderline: {
    name: 'Borderline Personality Disorder (BPD)',
    shortTag: 'Borderline Personality',
    seoHeading: 'What Is Borderline Personality Disorder?',
    warmIntro: 'BPD involves persistent difficulties with emotion regulation, identity, and interpersonal relationships. Appropriate psychotherapy can substantially improve symptoms and functioning.',
    whatIs: 'A persistent pattern of emotional instability, shifting self-image, intense interpersonal dynamics, and impulsivity that responds meaningfully to structured psychological treatment.',
    whatIsNot: 'Differential diagnosis: Emotional changes are often related to interpersonal events, unlike the sustained mood episodes typical of bipolar disorder. Both conditions may coexist.',
    symptomsEmotions: [
      'Emotional instability',
      'Fear of abandonment',
      'Chronic emptiness and anger'
    ],
    symptomsBody: [],
    symptomsMind: [
      'Unstable relationships and changing self-image',
      'Impulsivity and stress-related dissociation'
    ],
    causes: [
      'Interacting Factors: Genetic vulnerability, temperament, developmental experiences, and environmental influences interact. Childhood trauma is neither necessary nor sufficient for diagnosis.'
    ],
    treatments: {
      therapy: 'Structured psychotherapy is central. Options include DBT, MBT, schema therapy, and TFP.',
      meds: 'Medication is not routinely indicated for the core personality disorder but may address coexisting conditions.',
      lifestyle: ''
    },
    differentialDiagnosis: 'Emotional changes are often related to interpersonal events, unlike the sustained mood episodes typical of bipolar disorder. Both conditions may coexist.',
    familyGuide: {
      whatToSay: [
        'Validate distress without dismissing intense feelings.',
        'Maintain consistent boundaries and encourage professional care.'
      ],
      whatNotToSay: []
    },
    whenToDoctor: 'Seek help for recurrent self-harm, suicidal thoughts, or severe functional impairment. Immediate danger requires emergency care.',
    faqs: [
      {
        q: 'Can BPD improve?',
        a: 'Yes. Many people experience substantial symptomatic improvement over time.'
      }
    ]
  },
  specific_phobia: {
    name: 'Specific Phobias',
    shortTag: 'What Is a Specific Phobia?',
    seoHeading: 'What Is a Specific Phobia?',
    warmIntro: 'A specific phobia involves disproportionate fear of a particular object or situation, such as animals, heights, flying, injections, or enclosed spaces.',
    whatIs: 'An intense, persistent fear response triggered by a specific object or situation that leads to active avoidance or severe distress.',
    whatIsNot: 'Difference from ordinary fear: Unlike everyday caution, specific phobia symptoms cause significant distress or interfere with functioning.',
    symptomsEmotions: [
      'Intense fear',
      'Anticipation of danger'
    ],
    symptomsBody: [
      'Palpitations, sweating, and trembling',
      'Blood-injection-injury phobias may involve fainting'
    ],
    symptomsMind: [
      'Avoidance of specific feared objects or situations'
    ],
    causes: [
      'Contributing Factors: Fear learning, adverse experiences, temperament, and genetic vulnerability may contribute.'
    ],
    treatments: {
      therapy: 'Exposure-based CBT is the main intervention. Applied tension may be helpful for blood-injection-injury phobia.',
      meds: 'Long-term medication is not routinely needed.',
      lifestyle: ''
    },
    differentialDiagnosis: 'Symptoms cause significant distress or interfere with functioning, distinguishing phobia from ordinary fear.',
    familyGuide: {
      whatToSay: [
        'Support gradual, professionally guided progress.'
      ],
      whatNotToSay: [
        'Avoid forced, unprepared exposure.'
      ]
    },
    whenToDoctor: 'Seek help when avoidance interferes with healthcare, travel, education, or employment.',
    faqs: [
      {
        q: 'Can phobias develop in adulthood?',
        a: 'Yes. Onset can occur in childhood or later life.'
      }
    ]
  },
  agoraphobia: {
    name: 'Agoraphobia',
    shortTag: 'What Is Agoraphobia?',
    seoHeading: 'What Is Agoraphobia?',
    warmIntro: 'Agoraphobia is intense fear of situations where escape might be difficult or help unavailable if distressing symptoms occur.',
    whatIs: 'Marked fear or avoidance of places and situations such as public transport, crowds, enclosed or open spaces, or being outside the home alone.',
    whatIsNot: 'Differential diagnosis: Agoraphobia is not simply fear of open spaces and may occur without panic disorder.',
    symptomsEmotions: [
      'Intense fear of environments where escape feels difficult or help unavailable'
    ],
    symptomsBody: [
      'Panic-like physical symptoms such as palpitations and dizziness may accompany the fear'
    ],
    symptomsMind: [
      'Avoidance of public transportation, crowds, open or enclosed spaces, and leaving home alone'
    ],
    causes: [
      'Contributing Factors: Fear learning, sensitivity to bodily sensations, and the short-term relief produced by avoidance can maintain symptoms.'
    ],
    treatments: {
      therapy: 'Exposure-based CBT is a primary structured intervention.',
      meds: 'SSRI or SNRI medication may be considered when appropriate.',
      lifestyle: ''
    },
    differentialDiagnosis: 'Agoraphobia is not simply fear of open spaces and may occur without panic disorder.',
    familyGuide: {
      whatToSay: [
        'Encourage gradual independence without coercion.'
      ],
      whatNotToSay: [
        'Avoid coercion or excessive accommodation of all avoidance behaviors.'
      ]
    },
    whenToDoctor: 'Seek assessment when avoidance interferes with everyday activities.',
    faqs: [
      {
        q: 'Can agoraphobia be treated?',
        a: 'Yes. Structured treatment can reduce avoidance and improve functioning.'
      }
    ]
  },
  postpartum: {
    name: 'Postpartum Depression',
    shortTag: 'Postpartum Depression',
    seoHeading: 'What Is Postpartum Depression?',
    warmIntro: 'Postpartum depression is a depressive condition occurring after childbirth that affects mood, daily functioning, and quality of life.',
    whatIs: 'A clinical depressive episode emerging after birth that persists beyond typical early postpartum adjustment and affects emotional well-being and everyday functioning.',
    whatIsNot: 'Differential diagnosis: Baby blues usually resolve within two weeks. Postpartum psychosis involves severe disturbances in mental state and requires emergency assessment.',
    symptomsEmotions: [
      'Persistent low mood and loss of interest',
      'Guilt, anxiety, and difficulties bonding with the baby'
    ],
    symptomsBody: [
      'Fatigue and sleep or appetite changes'
    ],
    symptomsMind: [],
    causes: [
      'Risk Factors: Previous depression, hormonal changes, sleep deprivation, psychosocial stress, and limited support.'
    ],
    treatments: {
      therapy: 'Psychotherapy and practical support are central care components.',
      meds: 'Antidepressants when clinically indicated. Breastfeeding, previous treatment response, and possible bipolar disorder must be considered.',
      lifestyle: ''
    },
    differentialDiagnosis: 'Baby blues usually resolve within two weeks. Postpartum psychosis involves severe disturbances in mental state and requires emergency assessment.',
    familyGuide: {
      whatToSay: [
        'Share infant-care responsibilities and provide opportunities for rest without blame.'
      ],
      whatNotToSay: []
    },
    whenToDoctor: 'Seek help for persistent, severe, or disabling symptoms. Suicidal thoughts, psychosis, or threats to maternal or infant safety require urgent assessment.',
    faqs: [
      {
        q: 'Is treatment possible while breastfeeding?',
        a: 'Yes. Individualized risk-benefit assessment guides treatment selection.'
      }
    ]
  },
  pmdd: {
    name: 'Premenstrual Dysphoric Disorder (PMDD)',
    shortTag: 'What Is PMDD?',
    seoHeading: 'What Is Premenstrual Dysphoric Disorder?',
    warmIntro: 'PMDD involves significant emotional and physical symptoms during the premenstrual phase, causing distress or functional impairment.',
    whatIs: 'Symptoms increase before menstruation and improve after its onset. Prospective daily ratings across at least two cycles help confirm the diagnosis.',
    whatIsNot: 'Differential diagnosis: PMS is generally less impairing. Premenstrual worsening of an existing mood or anxiety disorder is not necessarily PMDD.',
    symptomsEmotions: [
      'Irritability, mood swings, depressed mood, and anxiety'
    ],
    symptomsBody: [
      'Fatigue, bloating, and breast tenderness'
    ],
    symptomsMind: [
      'Poor concentration'
    ],
    causes: [
      'Mechanisms: Increased sensitivity to normal hormonal fluctuations is thought to contribute. Hormone concentrations need not be abnormal.'
    ],
    treatments: {
      therapy: 'CBT may be considered alongside symptom tracking.',
      meds: 'SSRIs and appropriate hormonal interventions may be considered.',
      lifestyle: 'Lifestyle measures, tracking symptoms, and maintaining regular sleep.'
    },
    differentialDiagnosis: 'Symptoms increase before menstruation and improve after onset; prospective daily ratings across at least two cycles help confirm diagnosis. PMS is generally less impairing, and premenstrual worsening of an existing mood or anxiety disorder is not necessarily PMDD.',
    familyGuide: {
      whatToSay: [
        'Track symptoms, maintain regular sleep, and acknowledge cyclical difficulties.'
      ],
      whatNotToSay: []
    },
    whenToDoctor: 'Seek care when cyclical symptoms interfere with daily functioning.',
    faqs: [
      {
        q: 'Can a hormone test diagnose PMDD?',
        a: 'No single hormone test establishes the diagnosis.'
      }
    ]
  },
  dissociative: {
    name: 'Dissociative Disorders',
    shortTag: 'Dissociative Disorders',
    seoHeading: 'What Are Dissociative Disorders?',
    warmIntro: 'Dissociation involves disruption in the integration of consciousness, memory, identity, perception, or the experience of self.',
    whatIs: 'Types include dissociative amnesia, depersonalization/derealization disorder, and dissociative identity disorder.',
    whatIsNot: 'Differential diagnosis: Consider neurological disorders, epilepsy, substances, panic, and psychotic disorders. Reality testing remains intact in depersonalization/derealization disorder.',
    symptomsEmotions: [],
    symptomsBody: [],
    symptomsMind: [
      'Detachment from oneself and feelings of unreality',
      'Memory gaps and interruptions in the experience of identity'
    ],
    causes: [
      'Associated Factors: Trauma and severe stress may contribute, but dissociative experiences do not necessarily indicate trauma or mental illness.'
    ],
    treatments: {
      therapy: 'Individualized psychotherapy emphasizing safety, stabilization, and functioning.',
      meds: 'No specific medication has established efficacy for dissociation itself.',
      lifestyle: ''
    },
    differentialDiagnosis: 'Consider neurological disorders, epilepsy, substances, panic, and psychotic disorders. Reality testing remains intact in depersonalization/derealization disorder.',
    familyGuide: {
      whatToSay: [
        'Offer calm reassurance without pressuring the person to recall traumatic experiences.'
      ],
      whatNotToSay: []
    },
    whenToDoctor: 'Seek help for recurrent memory gaps, altered consciousness, or safety concerns. Sudden changes in consciousness may require emergency medical assessment.',
    faqs: [
      {
        q: 'Is dissociation psychosis?',
        a: 'No. These are distinct phenomena that may overlap and require careful assessment.'
      }
    ]
  },
  bdd: {
    name: 'Body Dysmorphic Disorder (BDD)',
    shortTag: 'Body Dysmorphic Disorder',
    seoHeading: 'What Is Body Dysmorphic Disorder?',
    warmIntro: 'BDD involves distressing preoccupation with perceived appearance flaws that are minor or not observable to others.',
    whatIs: 'Preoccupation with perceived appearance flaws paired with repetitive behaviors or mental acts that significantly interfere with social and daily functioning.',
    whatIsNot: 'Differential diagnosis: BDD is more impairing than ordinary appearance concerns. Weight-focused symptoms may require assessment for eating disorders.',
    symptomsEmotions: [
      'Distressing preoccupation with perceived appearance flaws'
    ],
    symptomsBody: [],
    symptomsMind: [
      'Repetitive mirror checking or avoidance',
      'Appearance comparisons, concealment, reassurance seeking, and social withdrawal'
    ],
    causes: [
      'Contributing Factors: Cognitive, developmental, biological, and social factors may contribute.'
    ],
    treatments: {
      therapy: 'BDD-specific CBT is an established psychological treatment.',
      meds: 'SSRIs where appropriate. Cosmetic procedures may not address the underlying psychiatric condition.',
      lifestyle: ''
    },
    differentialDiagnosis: 'BDD is more impairing than ordinary appearance concerns. Weight-focused symptoms may require assessment for eating disorders.',
    familyGuide: {
      whatToSay: [
        'Validate distress without reinforcing repeated reassurance or appearance checking.'
      ],
      whatNotToSay: []
    },
    whenToDoctor: 'Seek assessment when appearance concerns significantly affect daily functioning. Suicidal thoughts require urgent attention.',
    faqs: [
      {
        q: 'Does cosmetic surgery cure BDD?',
        a: 'It generally does not treat the underlying disorder.'
      }
    ]
  },
  trichotillomania: {
    name: 'Trichotillomania (Hair-Pulling Disorder)',
    shortTag: 'What Is Trichotillomania?',
    seoHeading: 'What Is Trichotillomania?',
    warmIntro: 'Trichotillomania is recurrent hair pulling associated with difficulty reducing or stopping the behaviour.',
    whatIs: 'A body-focused repetitive disorder involving recurrent pulling of hair, eyebrows, or eyelashes accompanied by repeated unsuccessful attempts to stop.',
    whatIsNot: 'Differential diagnosis: Dermatological causes of hair loss should be considered. Skin-picking disorder is a separate condition.',
    symptomsEmotions: [
      'Shame and concealment'
    ],
    symptomsBody: [
      'Hair loss, eyebrow or eyelash pulling'
    ],
    symptomsMind: [
      'Pulling urges and automatic pulling'
    ],
    causes: [
      'Contributing Factors: Sensory experiences, habit learning, stress, and individual vulnerability.'
    ],
    treatments: {
      therapy: 'Behavioural therapy incorporating habit reversal training and stimulus control is a central approach.',
      meds: 'Evidence for medication is more limited.',
      lifestyle: ''
    },
    differentialDiagnosis: 'Dermatological causes of hair loss should be considered. Skin-picking disorder is a separate condition.',
    familyGuide: {
      whatToSay: [
        'Encourage awareness of triggers.'
      ],
      whatNotToSay: [
        'Avoid punishment and excessive monitoring.'
      ]
    },
    whenToDoctor: 'Seek care for hair loss, social avoidance, or difficulty controlling the behaviour. Hair ingestion with abdominal symptoms requires medical assessment.',
    faqs: [
      {
        q: 'Is hair pulling always deliberate?',
        a: 'No. It may occur with focused attention or reduced awareness.'
      }
    ]
  },
  dementia: {
    name: 'Dementia & Neurocognitive Disorders',
    shortTag: 'What Is Dementia?',
    seoHeading: 'What Is Dementia?',
    warmIntro: 'Dementia is a clinical syndrome involving cognitive decline that interferes with independent everyday functioning.',
    whatIs: 'Progressive cognitive decline across memory, executive planning, language, or orientation whose specific symptom profile differs according to underlying cause.',
    whatIsNot: 'Differential diagnosis: Consider normal ageing, mild cognitive impairment, depression, medication effects, and delirium. Sudden changes in attention or consciousness require urgent medical evaluation.',
    symptomsEmotions: [
      'Behavioural or personality changes (patterns differ by cause)'
    ],
    symptomsBody: [],
    symptomsMind: [
      'Memory difficulties and impaired planning',
      'Word-finding problems and disorientation'
    ],
    causes: [
      'Underlying Conditions: Causes include Alzheimer’s disease, vascular disease, dementia with Lewy bodies, and frontotemporal degeneration.'
    ],
    treatments: {
      therapy: 'Rehabilitation, environmental adaptation, and caregiver support.',
      meds: 'Cause-specific care and cognitive medication when appropriate.',
      lifestyle: ''
    },
    differentialDiagnosis: 'Consider normal ageing, mild cognitive impairment, depression, medication effects, and delirium. Sudden changes in attention or consciousness require urgent medical evaluation.',
    familyGuide: {
      whatToSay: [
        'Maintain routines, communicate clearly, and preserve safe independence.'
      ],
      whatNotToSay: []
    },
    whenToDoctor: 'Seek assessment when cognitive changes affect medication management, finances, or daily activities.',
    faqs: [
      {
        q: 'Are dementia and Alzheimer’s the same?',
        a: 'No. Alzheimer’s disease is one important cause of dementia.'
      }
    ]
  },
  autism: {
    name: 'Autism Spectrum Disorder',
    shortTag: 'What Is Autism Spectrum?',
    seoHeading: 'What Is Autism Spectrum Disorder?',
    warmIntro: 'Autism is a neurodevelopmental condition involving differences in social communication and interaction, alongside restricted or repetitive patterns of behaviour and interests. Support needs vary substantially.',
    whatIs: 'Assessment involves developmental history, clinical observation, and information from family and educational settings. No online test can establish the diagnosis alone.',
    whatIsNot: 'Autism is not caused by parenting or vaccination.',
    symptomsEmotions: [],
    symptomsBody: [
      'Sensory differences and repetitive movements'
    ],
    symptomsMind: [
      'Social communication differences and difficulty with unexpected changes',
      'Focused interests'
    ],
    causes: [
      'Contributing Factors: Genetic and developmental factors contribute. Autism is not caused by parenting or vaccination.'
    ],
    treatments: {
      therapy: 'Individualized developmental, communication, and educational interventions, sensory accommodations, and family support.',
      meds: 'Medication does not eliminate core autistic characteristics but may address coexisting clinical problems.',
      lifestyle: ''
    },
    differentialDiagnosis: 'Developmental history, clinical observation, and information from family and educational settings guide assessment; no online test can establish the diagnosis alone.',
    familyGuide: {
      whatToSay: [
        'Recognize communication preferences, sensory needs, and strengths.'
      ],
      whatNotToSay: [
        'Avoid forcing eye contact or suppressing harmless self-regulatory behaviours.'
      ]
    },
    whenToDoctor: 'Seek assessment for developmental delays, communication difficulties, or loss of acquired skills.',
    faqs: [
      {
        q: 'Can autism be recognized in adulthood?',
        a: 'Yes. Some individuals receive a diagnosis later in life.'
      }
    ]
  },
  childhood_adhd: {
    name: 'Childhood ADHD',
    shortTag: 'ADHD in Children',
    seoHeading: 'ADHD in Children',
    warmIntro: 'ADHD is a neurodevelopmental disorder involving developmentally inappropriate difficulties with attention, activity regulation, or impulse control.',
    whatIs: 'Symptoms begin in childhood, occur across settings, and impair functioning. Sleep problems, learning difficulties, and anxiety should be considered during assessment.',
    whatIsNot: 'Poor discipline does not cause ADHD.',
    symptomsEmotions: [],
    symptomsBody: [
      'Excessive activity and difficulty waiting'
    ],
    symptomsMind: [
      'Distractibility, unfinished tasks, forgetfulness, and interrupting'
    ],
    causes: [
      'Contributing Factors: Genetic and neurodevelopmental factors are important. Poor discipline does not cause ADHD.'
    ],
    treatments: {
      therapy: 'Psychoeducation, parent training, and educational accommodations.',
      meds: 'Age-appropriate medication when clinically indicated.',
      lifestyle: ''
    },
    differentialDiagnosis: 'Symptoms begin in childhood, occur across settings, and impair functioning. Sleep problems, learning difficulties, and anxiety should be considered.',
    familyGuide: {
      whatToSay: [
        'Use clear instructions, predictable routines, positive reinforcement, and collaboration with teachers.'
      ],
      whatNotToSay: []
    },
    whenToDoctor: 'Seek assessment when symptoms interfere with school, home life, or peer relationships.',
    faqs: [
      {
        q: 'Does every active child have ADHD?',
        a: 'No. Developmental expectations and functional impairment are essential considerations.'
      }
    ]
  },
  tourette_tic: {
    name: 'Tourette Syndrome & Tic Disorders',
    shortTag: 'Tourette & Tics',
    seoHeading: 'Tourette Syndrome and Tic Disorders',
    warmIntro: 'Tics are sudden, recurrent movements or vocalizations. Tourette syndrome involves a history of both motor and vocal tics beginning during childhood or adolescence and persisting for more than one year.',
    whatIs: 'Motor and vocal tics whose characteristics and severity may fluctuate over time, often influenced by stress or fatigue.',
    whatIsNot: 'Differential diagnosis: Consider stereotypies, compulsions, medication-related movements, and neurological movement disorders.',
    symptomsEmotions: [],
    symptomsBody: [
      'Blinking, facial movements, shoulder shrugging, throat clearing, and brief sounds'
    ],
    symptomsMind: [
      'Tic characteristics and severity may fluctuate over time'
    ],
    causes: [
      'Contributing Factors: Genetic and neurodevelopmental factors contribute. Stress and fatigue can worsen tics in some individuals.'
    ],
    treatments: {
      therapy: 'Education and monitoring may be sufficient for non-impairing tics. CBIT (Comprehensive Behavioral Intervention for Tics) is an option when needed.',
      meds: 'Specialist-directed medication is an option when needed.',
      lifestyle: ''
    },
    differentialDiagnosis: 'Consider stereotypies, compulsions, medication-related movements, and neurological movement disorders.',
    familyGuide: {
      whatToSay: [
        'Address stigma at school and maintain calm, supportive communication.'
      ],
      whatNotToSay: [
        'Avoid punishment or repeated demands to suppress tics.'
      ]
    },
    whenToDoctor: 'Seek assessment if tics cause pain, injury, distress, or functional impairment.',
    faqs: [
      {
        q: 'Does everyone with Tourette syndrome swear involuntarily?',
        a: 'No. Coprolalia occurs in only a subset.'
      }
    ]
  },
  excoriation: {
    name: 'Excoriation (Skin-Picking) Disorder',
    shortTag: 'Skin-Picking Disorder',
    seoHeading: 'What Is Skin-Picking Disorder?',
    warmIntro: 'Excoriation disorder involves recurrent skin picking that produces lesions and difficulty controlling the behaviour.',
    whatIs: 'A body-focused repetitive disorder involving repeated skin picking despite repeated unsuccessful attempts to stop.',
    whatIsNot: 'Differential diagnosis: Consider skin diseases, substance effects, body dysmorphic disorder, and other forms of self-injury.',
    symptomsEmotions: [
      'Shame'
    ],
    symptomsBody: [
      'Picking scabs, blemishes, or intact skin, resulting in wounds and scarring'
    ],
    symptomsMind: [
      'Repeated unsuccessful attempts to stop'
    ],
    causes: [
      'Contributing Factors: Habit learning, sensory triggers, stress, and individual vulnerability.'
    ],
    treatments: {
      therapy: 'Behavioural therapy incorporating habit reversal training and stimulus control.',
      meds: 'Appropriate wound care is important alongside behavioural treatment.',
      lifestyle: ''
    },
    differentialDiagnosis: 'Consider skin diseases, substance effects, body dysmorphic disorder, and other forms of self-injury.',
    familyGuide: {
      whatToSay: [
        'Encourage awareness of triggers.'
      ],
      whatNotToSay: [
        'Avoid criticism.'
      ]
    },
    whenToDoctor: 'Seek care for recurrent wounds or functional impairment. Signs of infection require medical assessment.',
    faqs: [
      {
        q: 'Is skin-picking disorder OCD?',
        a: 'It belongs to the obsessive-compulsive and related disorders category but is a distinct diagnosis.'
      }
    ]
  },
  binge_eating: {
    name: 'Binge Eating Disorder',
    shortTag: 'Binge Eating Disorder',
    seoHeading: 'What Is Binge Eating Disorder?',
    warmIntro: 'Binge eating disorder involves recurrent episodes of eating unusually large amounts of food with a sense of loss of control and significant distress.',
    whatIs: 'Recurrent distressing binge episodes accompanied by a feeling of loss of control, without regular compensatory behaviours.',
    whatIsNot: 'Differential diagnosis: Unlike bulimia nervosa, regular compensatory behaviours are absent. Occasional overeating does not establish the diagnosis.',
    symptomsEmotions: [
      'Subsequent guilt or distress'
    ],
    symptomsBody: [
      'Eating until uncomfortably full'
    ],
    symptomsMind: [
      'Rapid eating, eating without hunger, and eating in secret with a sense of loss of control'
    ],
    causes: [
      'Contributing Factors: Genetic, psychological, social, and eating-related influences may interact.'
    ],
    treatments: {
      therapy: 'Eating-disorder-focused guided self-help and CBT are established options.',
      meds: 'Medication may be considered in selected cases but should not be presented as the sole primary treatment.',
      lifestyle: ''
    },
    differentialDiagnosis: 'Unlike bulimia nervosa, regular compensatory behaviours are absent. Occasional overeating does not establish the diagnosis.',
    familyGuide: {
      whatToSay: [
        'Encourage regular eating.'
      ],
      whatNotToSay: [
        'Avoid restrictive dieting, shaming, and weight-focused criticism.'
      ]
    },
    whenToDoctor: 'Seek professional assessment for recurrent distressing episodes of loss of control.',
    faqs: [
      {
        q: 'Does this disorder occur only in people with obesity?',
        a: 'No. It can occur across body weights.'
      }
    ]
  },
  postpartum_psychosis: {
    name: 'Postpartum Psychosis',
    shortTag: 'Postpartum Psychosis',
    seoHeading: 'What Is Postpartum Psychosis?',
    warmIntro: 'Postpartum psychosis is a severe psychiatric emergency that most commonly develops during the first weeks after childbirth.',
    whatIs: 'An acute, rapidly evolving severe disturbance in mood, sleep, perception, and reality testing after delivery requiring immediate specialist evaluation.',
    whatIsNot: 'Differential diagnosis: Postpartum depression, baby blues, delirium, and childbirth-related medical complications.',
    symptomsEmotions: [
      'Mania or severe depression'
    ],
    symptomsBody: [
      'Marked insomnia or reduced need for sleep',
      'Rapid behavioural changes'
    ],
    symptomsMind: [
      'Confusion, delusions, and hallucinations'
    ],
    causes: [
      'Risk Factors: Previous postpartum psychosis, bipolar disorder, and familial vulnerability. It can also occur without a previous psychiatric diagnosis.'
    ],
    treatments: {
      therapy: 'Immediate specialist assessment and usually hospital-based care.',
      meds: 'Antipsychotics, mood stabilizers, or ECT may be considered according to clinical circumstances.',
      lifestyle: ''
    },
    differentialDiagnosis: 'Postpartum depression, baby blues, delirium, and childbirth-related medical complications.',
    familyGuide: {
      whatToSay: [
        'Stay with the person, arrange safe infant care, and seek emergency assistance.'
      ],
      whatNotToSay: [
        'Avoid arguing about delusional beliefs.'
      ]
    },
    whenToDoctor: 'Suspected postpartum psychosis requires immediate assessment; do not wait for symptoms to resolve.',
    faqs: [
      {
        q: 'Is postpartum psychosis the same as postpartum depression?',
        a: 'No. Psychosis may severely impair reality testing and thought processes.'
      }
    ]
  }
};

export interface EnglishTherapyEntry {
  id: string;
  code: string;
  name: string;
  categoryLabel: string;
  summary: string;
  bestFor: string[];
  sessionInfo: string;
}

export const ENGLISH_THERAPY_CATEGORIES: Record<string, string> = {
  ALL: 'All Approaches (19)',
  cbt: 'Cognitive & Behavioral',
  insight: 'Depth & Insight',
  trauma: 'Trauma & Expressive',
  relational: 'Relational & Family',
  supportive: 'Supportive & Other'
};

export const ENGLISH_THERAPIES_DATA: Record<string, EnglishTherapyEntry> = {
  cbt: {
    id: 'cbt',
    code: 'CBT',
    name: 'Cognitive Behavioral Therapy',
    categoryLabel: 'Cognitive & Behavioral',
    summary: 'Examines how thoughts, feelings, and actions reinforce one another—helping identify distorted automatic assumptions and gradually test avoided situations.',
    bestFor: ['Depression', 'Panic Disorder', 'Social Anxiety', 'GAD', 'OCD'],
    sessionInfo: '12 - 20 Sessions • Goal-Oriented & Structured'
  },
  emdr: {
    id: 'emdr',
    code: 'EMDR',
    name: 'Eye Movement Desensitization and Reprocessing',
    categoryLabel: 'Trauma & Expressive',
    summary: 'An 8-phase evidence-based trauma protocol recommended by WHO, NICE, and APA guidelines. Bilateral eye movements or tactile stimulation help reprocess frozen traumatic memories.',
    bestFor: ['PTSD', 'Accident & Disaster Trauma', 'Complicated Loss', 'Psychological Injury'],
    sessionInfo: '6 - 15 Sessions • Structured Trauma Protocol'
  },
  psychodynamic: {
    id: 'psychodynamic',
    code: 'Psychodynamic / Analytic',
    name: 'Psychodynamic & Psychoanalytic Therapy',
    categoryLabel: 'Depth & Insight',
    summary: 'Explores how early relational templates, unconscious conflicts, and ego defenses shape current struggles—building durable insight within a safe therapeutic bond.',
    bestFor: ['Recurring Relationship Patterns', 'Chronic Emptiness', 'Personality Dynamics'],
    sessionInfo: 'Medium-to-Long Term • Depth Insight'
  },
  schema: {
    id: 'schema',
    code: 'Schema Therapy',
    name: 'Schema Therapy',
    categoryLabel: 'Depth & Insight',
    summary: 'Integrates cognitive, psychodynamic, and experiential techniques to heal long-standing emotional schemas formed around unmet core childhood needs.',
    bestFor: ['Chronic Depression', 'Borderline Traits', 'Repeating Relational Cycles'],
    sessionInfo: '20+ Sessions • Integrative Depth Model'
  },
  act: {
    id: 'act',
    code: 'ACT',
    name: 'Acceptance and Commitment Therapy',
    categoryLabel: 'Cognitive & Behavioral',
    summary: 'Teaches psychological flexibility—dropping exhausting battles with unwanted thoughts while committing to value-driven everyday action.',
    bestFor: ['Chronic Pain', 'Persistent Anxiety', 'Burnout', 'Life Crises'],
    sessionInfo: '8 - 16 Sessions • Mindfulness & Values-Based'
  },
  dbt: {
    id: 'dbt',
    code: 'DBT',
    name: 'Dialectical Behavior Therapy',
    categoryLabel: 'Cognitive & Behavioral',
    summary: 'Builds four core skill sets—mindfulness, distress tolerance, emotion regulation, and interpersonal effectiveness—for intense mood dysregulation.',
    bestFor: ['Emotion Dysregulation', 'Borderline Personality', 'Impulsivity'],
    sessionInfo: 'Individual Therapy + Skills Training Groups'
  },
  erp: {
    id: 'erp',
    code: 'ERP',
    name: 'Exposure and Response Prevention',
    categoryLabel: 'Cognitive & Behavioral',
    summary: 'First-line gold-standard therapy for OCD. Gradually confronts feared triggers while refraining from compulsive rituals so anxiety naturally extinguishes.',
    bestFor: ['OCD', 'Specific Phobias', 'Illness Anxiety'],
    sessionInfo: '12 - 20 Sessions • First-Line OCD Guideline Standard'
  },
  ipt: {
    id: 'ipt',
    code: 'IPT',
    name: 'Interpersonal Psychotherapy',
    categoryLabel: 'Relational & Family',
    summary: 'Targets grief, interpersonal disputes, role transitions, and social isolation driving depressive symptoms.',
    bestFor: ['Major Depression', 'Postpartum Depression', 'Major Life Transitions'],
    sessionInfo: '12 - 16 Sessions • Time-Limited & Relational'
  },
  systemic: {
    id: 'systemic',
    code: 'Systemic / Couples',
    name: 'Couples & Family Therapy',
    categoryLabel: 'Relational & Family',
    summary: 'Addresses repeating communication loops across partners or family systems rather than blaming a single individual.',
    bestFor: ['Communication Breakdown', 'Trust Crises', 'Parenting & Divorce Transitions'],
    sessionInfo: '10 - 25 Sessions • Joint Sessions'
  },
  mbct: {
    id: 'mbct',
    code: 'MBCT',
    name: 'Mindfulness-Based Cognitive Therapy',
    categoryLabel: 'Cognitive & Behavioral',
    summary: 'Combines mindfulness practice with cognitive tools; recommended by NICE guidelines specifically for relapse prevention in recurrent depression.',
    bestFor: ['Depression Relapse Prevention', 'Chronic Rumination', 'Stress Regulation'],
    sessionInfo: '8-Week Structured Program'
  },
  tf_cbt: {
    id: 'tf_cbt',
    code: 'TF-CBT',
    name: 'Trauma-Focused Cognitive Behavioral Therapy',
    categoryLabel: 'Trauma & Expressive',
    summary: 'First-line evidence-based care for children, adolescents, and adults recovering from trauma—integrating psychoeducation, affect regulation, and trauma narrative work.',
    bestFor: ['Youth & Adolescent Trauma', 'Post-Disaster PTSD', 'Traumatic Grief'],
    sessionInfo: '12 - 16 Sessions • Structured Protocol'
  },
  cpt: {
    id: 'cpt',
    code: 'CPT',
    name: 'Cognitive Processing Therapy',
    categoryLabel: 'Trauma & Expressive',
    summary: 'Helps trauma survivors identify and restructure trauma-related "stuck points" around safety, trust, power, esteem, and intimacy.',
    bestFor: ['Adult PTSD', 'Occupational/Combat Trauma', 'Trauma-Related Guilt'],
    sessionInfo: '12 Sessions • Manualized Trauma Therapy'
  },
  mct: {
    id: 'mct',
    code: 'MCT',
    name: 'Metacognitive Therapy',
    categoryLabel: 'Cognitive & Behavioral',
    summary: 'Targets beliefs about thinking itself ("Worrying keeps me prepared") to interrupt endless rumination and threat-monitoring loops.',
    bestFor: ['Generalized Anxiety Disorder', 'Depressive Rumination', 'Health Anxiety'],
    sessionInfo: '8 - 14 Sessions • Wells Metacognitive Model'
  },
  cbt_i: {
    id: 'cbt_i',
    code: 'CBT-I',
    name: 'Cognitive Behavioral Therapy for Insomnia',
    categoryLabel: 'Cognitive & Behavioral',
    summary: 'First-line non-pharmacologic sleep therapy using stimulus control, sleep scheduling, and cognitive restructuring.',
    bestFor: ['Chronic Insomnia', 'Nighttime Awakenings', 'Sleep Anxiety'],
    sessionInfo: '4 - 8 Sessions • Sleep Diary Protocol'
  },
  sfbt: {
    id: 'sfbt',
    code: 'SFBT',
    name: 'Solution-Focused Brief Therapy',
    categoryLabel: 'Supportive & Other',
    summary: 'Mobilizes existing personal strengths and measurable near-term goals during situational life challenges.',
    bestFor: ['Situational Crises', 'Career & Academic Stress', 'Goal Clarity'],
    sessionInfo: '5 - 10 Sessions • Brief & Goal-Centered'
  },
  existential: {
    id: 'existential',
    code: 'Existential',
    name: 'Existential & Humanistic Therapies',
    categoryLabel: 'Depth & Insight',
    summary: 'Explores meaning, freedom, mortality, isolation, and authentic choice during pivotal life transitions.',
    bestFor: ['Meaning & Identity Questions', 'Existential Crises', 'Major Grief'],
    sessionInfo: 'Flexible Client-Centered Process'
  },
  supportive: {
    id: 'supportive',
    code: 'Supportive',
    name: 'Supportive Psychotherapy',
    categoryLabel: 'Supportive & Other',
    summary: 'Strengthens adaptive coping defenses, emotional stability, and self-esteem during acute crises or chronic illness.',
    bestFor: ['Acute Life Stress', 'Chronic Medical/Psychiatric Illness', 'Adjustment'],
    sessionInfo: 'Flexible Frequency • Stabilizing Approach'
  },
  play_therapy: {
    id: 'play_therapy',
    code: 'Play Therapy',
    name: 'Child-Centered Play Therapy',
    categoryLabel: 'Supportive & Other',
    summary: 'Allows children to express and process fears, grief, and emotional conflicts naturally through symbolic play.',
    bestFor: ['Childhood Fears & Anxiety', 'Behavioral Stress', 'Family Transitions'],
    sessionInfo: '10 - 20 Sessions • Specialized Play Setting'
  },
  art_therapy: {
    id: 'art_therapy',
    code: 'Art / Expressive',
    name: 'Art & Expressive Therapies',
    categoryLabel: 'Trauma & Expressive',
    summary: 'Uses visual art, music, and movement to safely process feelings that feel difficult to put into words.',
    bestFor: ['Trauma', 'Alexithymia', 'Stress Relief'],
    sessionInfo: 'Individual or Group Creative Process'
  }
};

export interface EnglishMythItem {
  id: number;
  category: string;
  myth: string;
  truth: string;
  doctorNote: string;
  source: string;
}

export const ENGLISH_MYTH_CATEGORIES: Record<string, string> = {
  ALL: 'All (12)',
  İlaçlar: 'Medications',
  'Hastalıklar & Tanı': 'Conditions & Diagnosis',
  'Terapi & Destek': 'Therapy & Support',
  'Toplum & Ön Yargı': 'Stigma & Society'
};

export const ENGLISH_MYTHS_DATA: EnglishMythItem[] = [
  {
    id: 1,
    category: 'İlaçlar',
    myth: '"Psychiatric medications numb you out, cause addiction, and change who you are."',
    truth: 'Antidepressants and mood stabilizers do not cause substance-seeking addiction or alter your true personality. By lifting severe depressive fog or overwhelming anxiety, they help restore your natural functioning.',
    doctorNote: 'Discomfort upon abruptly stopping medication reflects physiological discontinuation adaptation—not addiction—and is minimized with gradual medical tapering.',
    source: 'Turkish Psychiatric Association (TPD) & Maudsley Prescribing Guidelines (14th Ed.)'
  },
  {
    id: 2,
    category: 'Hastalıklar & Tanı',
    myth: '"Depression or anxiety is not a real illness—just use willpower or take a vacation."',
    truth: 'Depression and anxiety involve measurable changes in brain neural networks, neuroplasticity, and stress regulation. Just as willpower cannot mend a fractured bone, clinical mood conditions benefit from evidence-based treatment.',
    doctorNote: 'Seeking help is an act of informed self-care—not weakness.',
    source: 'WHO World Mental Health Report & APA Guidelines'
  },
  {
    id: 3,
    category: 'İlaçlar',
    myth: '"The day I feel good again, I should stop my medication right away."',
    truth: 'Feeling better shows treatment is working, yet stopping immediately raises relapse risk. Clinicians usually recommend continuing maintenance care for 6–9 months after remission before tapering.',
    doctorNote: 'Always plan dose reductions collaboratively with your prescribing physician.',
    source: 'TPD Depression Guidelines & CANMAT Guidelines'
  },
  {
    id: 4,
    category: 'Hastalıklar & Tanı',
    myth: '"A panic attack can stop my heart or make me lose my mind."',
    truth: 'Once medical and cardiac causes are excluded by a physician, a diagnosed panic attack is an intense sympathetic alarm surge that peaks and fades without directly causing cardiac arrest or loss of sanity. New or atypical chest pain always merits urgent medical evaluation.',
    doctorNote: 'Slow your exhale, sit somewhere safe, and let the wave pass.',
    source: 'American Psychiatric Association (APA) Panic Guideline'
  },
  {
    id: 5,
    category: 'Toplum & Ön Yargı',
    myth: '"Visiting a psychiatrist puts a permanent mark on my legal record."',
    truth: 'Medical records are protected health information under strict confidentiality and physician ethics—just like cardiology or primary care visits.',
    doctorNote: 'Fear of stigma delays effective care by years—prioritize your health over rumors.',
    source: 'Medical Confidentiality & Health Data Privacy Standards'
  },
  {
    id: 6,
    category: 'İlaçlar',
    myth: '"Antidepressants turn everyone into emotionless robots."',
    truth: 'Treatment aims to relieve debilitating despair, not flatten joy. While a subset of patients experience temporary emotional blunting at certain doses, adjusting the dose or choosing an alternative mechanism resolves this.',
    doctorNote: 'Tell your clinician promptly if you feel emotionally blunted so therapy can be tailored.',
    source: 'British Association for Psychopharmacology (BAP) Guidelines'
  },
  {
    id: 7,
    category: 'İlaçlar',
    myth: '"Once you start psychiatric medication, you are stuck on it for life."',
    truth: 'For most first-episode depressive and anxiety conditions, treatment is time-limited (typically 6–12 months) followed by supervised tapering. Longer-term maintenance applies primarily to recurrent or chronic conditions like bipolar disorder.',
    doctorNote: 'Think of medication as temporary scaffolding while healing stabilizes.',
    source: 'NICE Clinical Guidelines'
  },
  {
    id: 8,
    category: 'Terapi & Destek',
    myth: '"Psychotherapy is just venting—talking cannot change the brain."',
    truth: 'Neuroimaging confirms that evidence-based psychotherapies like CBT and EMDR strengthen prefrontal regulatory circuits and induce measurable neuroplastic change.',
    doctorNote: 'In mild-to-moderate illness, therapy alone can match medication outcomes.',
    source: 'APA Division 12 & Lancet Psychiatry'
  },
  {
    id: 9,
    category: 'Hastalıklar & Tanı',
    myth: '"Children cannot have ADHD or depression—it is just lack of discipline."',
    truth: 'ADHD is roughly 70–80% heritable and reflects genuine developmental differences in prefrontal attention regulation, not deliberate misbehavior.',
    doctorNote: 'Early diagnosis and structured support protect a child’s self-esteem.',
    source: 'AACAP Practice Parameters & Child Psychiatry Consensus'
  },
  {
    id: 10,
    category: 'Toplum & Ön Yargı',
    myth: '"Someone diagnosed with bipolar disorder or schizophrenia can never work or marry."',
    truth: 'With modern preventive pharmacotherapy and psychosocial care, many individuals earn degrees, pursue fulfilling careers, and build strong families.',
    doctorNote: 'Stigma—not consistent treatment—is the greatest barrier to social inclusion.',
    source: 'WHO Mental Health Action Plan & APA Guidelines'
  },
  {
    id: 11,
    category: 'Toplum & Ön Yargı',
    myth: '"Mental illness only affects fragile people."',
    truth: 'Mental health conditions arise from intersecting genetics, neurobiology, and life load—affecting leaders, athletes, clinicians, and everyday people alike.',
    doctorNote: 'Recognizing symptoms and asking for help takes genuine courage.',
    source: 'Harvard Health Publishing'
  },
  {
    id: 12,
    category: 'İlaçlar',
    myth: '"Herbal teas and natural supplements have zero side effects and beat prescriptions."',
    truth: '"Natural" does not mean harmless—supplements like St. John’s Wort can trigger severe drug interactions (including serotonin toxicity) and liver strain. Always disclose supplements to your doctor.',
    doctorNote: 'Prescribed treatments undergo rigorous dosing and safety verification.',
    source: 'U.S. FDA & EMA Herbal Safety Guidance'
  }
];

export const ENGLISH_MEDICATION_FAQS: { q: string; a: string }[] = [
  {
    q: 'Are antidepressants addictive?',
    a: 'No. Antidepressants, antipsychotics, and mood stabilizers do not cause cravings or euphoria-driven substance addiction. Temporary dizziness or flu-like symptoms if stopped suddenly reflect physiological discontinuation syndrome, which is minimized by gradual clinician-supervised tapering.'
  },
  {
    q: 'How long does it take for psychiatric medications to work?',
    a: 'Sleep aids and stimulants work rapidly (hours to same day), whereas antidepressants typically require 2 to 6 weeks for full mood and anxiety improvement. Mild early side effects often settle within the first 1–2 weeks.'
  },
  {
    q: 'Can antidepressants cause emotional blunting?',
    a: 'A subset of patients—particularly on higher SSRI doses—report feeling emotionally dulled. This is reversible and non-permanent; dose adjustment or switching mechanisms with your clinician resolves it.'
  },
  {
    q: 'What should I do if I miss a dose?',
    a: 'Take it as soon as you remember unless it is nearly time for your next scheduled dose—in which case skip the missed dose and resume normally. Never double up doses.'
  },
  {
    q: 'What if I experience sexual side effects?',
    a: 'Decreased libido or delayed orgasm with SSRIs/SNRIs is common and reversible—not permanent organ harm. Discuss it openly with your doctor; dose optimization or alternative agents frequently resolve it.'
  },
  {
    q: 'How long does medication treatment usually last?',
    a: 'For a first depressive or panic episode, maintenance typically runs 6 to 9 months after full recovery. Recurrent episodes or bipolar/psychotic disorders generally warrant longer preventive care.'
  },
  {
    q: 'How is psychiatric medication safely discontinued?',
    a: 'Never stop abruptly without medical input. Gradual tapering over weeks or months under physician guidance reduces withdrawal discomfort and helps monitor for relapse.'
  },
  {
    q: 'Do all psychiatric medications cause weight gain?',
    a: 'No. While certain medications increase appetite or metabolic risk, others are weight-neutral. Share metabolic preferences with your prescriber beforehand.'
  },
  {
    q: 'Can I drink alcohol while taking psychiatric medication?',
    a: 'Alcohol is a central nervous system depressant that worsens sleep, rebound anxiety, sedation, and liver metabolism interactions. Avoiding alcohol during treatment is strongly recommended.'
  },
  {
    q: 'For mild-to-moderate illness, is therapy or medication better?',
    a: 'In mild-to-moderate depression and anxiety, evidence-based CBT matches medication effectiveness and provides durable relapse protection. For severe depression, bipolar disorder, or psychosis, medication is foundational alongside support.'
  }
];

export const ENGLISH_DISORDER_NAMES: Record<string, { name: string; category: string }> = {
  mdd: { name: 'Major Depressive Disorder (MDD)', category: 'Mood Disorders' },
  bipolar: { name: 'Bipolar I & II Disorders', category: 'Mood Disorders' },
  schizophrenia: { name: 'Schizophrenia & Psychotic Disorders', category: 'Psychotic Spectrum' },
  gad: { name: 'Generalized Anxiety Disorder (GAD)', category: 'Anxiety Disorders' },
  panic: { name: 'Panic Disorder & Agoraphobia', category: 'Anxiety Disorders' },
  ocd: { name: 'Obsessive-Compulsive Disorder (OCD)', category: 'OCD & Related' },
  ptsd: { name: 'Post-Traumatic Stress Disorder (PTSD)', category: 'Trauma & Stressor' },
  adhd: { name: 'Adult ADHD', category: 'Neurodevelopmental' },
  borderline: { name: 'Borderline Personality Disorder (BPD)', category: 'Personality Disorders' },
  delirium: { name: 'Delirium (Acute Confusional State)', category: 'Neurocognitive / Emergency' },
  bipolar2: { name: 'Bipolar II Disorder (Hypomania + Depression)', category: 'Mood Disorders' },
  schizoaffective: { name: 'Schizoaffective Disorder', category: 'Psychotic Spectrum' },
  delusional: { name: 'Delusional Disorder', category: 'Psychotic Spectrum' },
  pdd: { name: 'Persistent Depressive Disorder (Dysthymia)', category: 'Mood Disorders' },
  social_anxiety: { name: 'Social Anxiety Disorder (Social Phobia)', category: 'Anxiety Disorders' },
  agoraphobia: { name: 'Agoraphobia', category: 'Anxiety Disorders' },
  antisocial: { name: 'Antisocial Personality Disorder (ASPD)', category: 'Personality Disorders' },
  anorexia: { name: 'Anorexia Nervosa', category: 'Feeding & Eating Disorders' },
  bulimia: { name: 'Bulimia Nervosa', category: 'Feeding & Eating Disorders' },
  somatic: { name: 'Somatic Symptom Disorder (SSD)', category: 'Somatic Symptom' },
  alcohol_use: { name: 'Alcohol Use Disorder (AUD)', category: 'Substance Use & Addictions' },
  insomnia: { name: 'Insomnia Disorder', category: 'Sleep-Wake Disorders' },
  cyclothymia: { name: 'Cyclothymic Disorder (Cyclothymia)', category: 'Mood Disorders' },
  pmdd: { name: 'Premenstrual Dysphoric Disorder (PMDD)', category: 'Mood Disorders' },
  brief_psychotic: { name: 'Brief Psychotic Disorder', category: 'Psychotic Spectrum' },
  schizophreniform: { name: 'Schizophreniform Disorder', category: 'Psychotic Spectrum' },
  substance_psychosis: { name: 'Substance/Medication-Induced Psychotic Disorder', category: 'Psychotic Spectrum' },
  specific_phobia: { name: 'Specific Phobia', category: 'Anxiety Disorders' },
  separation_anxiety: { name: 'Separation Anxiety Disorder', category: 'Anxiety Disorders' },
  selective_mutism: { name: 'Selective Mutism', category: 'Anxiety Disorders' },
  trichotillomania: { name: 'Trichotillomania (Hair-Pulling Disorder)', category: 'OCD & Related' },
  excoriation: { name: 'Excoriation (Skin-Picking) Disorder', category: 'OCD & Related' },
  hoarding: { name: 'Hoarding Disorder', category: 'OCD & Related' },
  bdd: { name: 'Body Dysmorphic Disorder (BDD)', category: 'OCD & Related' },
  acute_stress: { name: 'Acute Stress Disorder (ASD)', category: 'Trauma & Stressor' },
  complex_ptsd: { name: 'Complex PTSD (ICD-11)', category: 'Trauma & Stressor' },
  adjustment_disorder: { name: 'Adjustment Disorder', category: 'Trauma & Stressor' },
  prolonged_grief: { name: 'Prolonged Grief Disorder', category: 'Trauma & Stressor' },
  did: { name: 'Dissociative Identity Disorder (DID)', category: 'Dissociative Disorders' },
  dissociative_amnesia: { name: 'Dissociative Amnesia', category: 'Dissociative Disorders' },
  dpdr: { name: 'Depersonalization/Derealization Disorder', category: 'Dissociative Disorders' },
  narcissistic_pd: { name: 'Narcissistic Personality Disorder (NPD)', category: 'Personality Disorders' },
  paranoid_pd: { name: 'Paranoid Personality Disorder', category: 'Personality Disorders' },
  schizoid_pd: { name: 'Schizoid Personality Disorder', category: 'Personality Disorders' },
  schizotypal_pd: { name: 'Schizotypal Personality Disorder', category: 'Personality Disorders' },
  histrionic_pd: { name: 'Histrionic Personality Disorder', category: 'Personality Disorders' },
  avoidant_pd: { name: 'Avoidant Personality Disorder', category: 'Personality Disorders' },
  dependent_pd: { name: 'Dependent Personality Disorder', category: 'Personality Disorders' },
  ocpd: { name: 'Obsessive-Compulsive Personality Disorder (OCPD)', category: 'Personality Disorders' },
  binge_eating: { name: 'Binge-Eating Disorder (BED)', category: 'Feeding & Eating Disorders' },
  arfid: { name: 'Avoidant/Restrictive Food Intake Disorder (ARFID)', category: 'Feeding & Eating Disorders' },
  pica: { name: 'Pica', category: 'Feeding & Eating Disorders' },
  rumination_disorder: { name: 'Rumination Disorder', category: 'Feeding & Eating Disorders' },
  illness_anxiety: { name: 'Illness Anxiety Disorder', category: 'Somatic Symptom' },
  fnd_conversion: { name: 'Functional Neurological Symptom Disorder (Conversion)', category: 'Somatic Symptom' },
  factitious: { name: 'Factitious Disorder', category: 'Somatic Symptom' },
  opioid_use: { name: 'Opioid Use Disorder', category: 'Substance Use & Addictions' },
  cannabis_use: { name: 'Cannabis Use Disorder', category: 'Substance Use & Addictions' },
  stimulant_use: { name: 'Stimulant Use Disorder', category: 'Substance Use & Addictions' },
  sedative_use: { name: 'Sedative, Hypnotic, or Anxiolytic Use Disorder', category: 'Substance Use & Addictions' },
  gambling_disorder: { name: 'Gambling Disorder', category: 'Substance Use & Addictions' },
  alzheimer_ncd: { name: 'Major Neurocognitive Disorder Due to Alzheimer’s Disease', category: 'Neurocognitive Disorders' },
  vascular_ncd: { name: 'Vascular Neurocognitive Disorder', category: 'Neurocognitive Disorders' },
  lewy_body_ncd: { name: 'Neurocognitive Disorder with Lewy Bodies (DLB)', category: 'Neurocognitive Disorders' },
  frontotemporal_ncd: { name: 'Frontotemporal Neurocognitive Disorder (FTD)', category: 'Neurocognitive Disorders' },
  mild_ncd: { name: 'Mild Neurocognitive Disorder (MCI)', category: 'Neurocognitive Disorders' },
  autism_spectrum: { name: 'Autism Spectrum Disorder (ASD)', category: 'Neurodevelopmental' },
  childhood_adhd: { name: 'Childhood ADHD & Developmental Trajectories', category: 'Neurodevelopmental' },
  tourette_tic: { name: 'Tourette’s Disorder & Tic Disorders', category: 'Neurodevelopmental' },
  hypersomnolence: { name: 'Hypersomnolence Disorder', category: 'Sleep-Wake Disorders' },
  narcolepsy: { name: 'Narcolepsy (Types 1 & 2)', category: 'Sleep-Wake Disorders' },
  parasomnias: { name: 'Parasomnias (NREM Arousal & REM Sleep Behavior)', category: 'Sleep-Wake Disorders' },
  restless_legs: { name: 'Restless Legs Syndrome (Willis-Ekbom Disease)', category: 'Sleep-Wake Disorders' },
  postpartum_psychosis: { name: 'Postpartum Psychosis (Clinical Syndrome)', category: 'Special Clinical Syndromes' },
  catatonia_syndrome: { name: 'Catatonia (Clinical Syndrome & Specifier)', category: 'Special Clinical Syndromes' },
  perinatal_depression: { name: 'Perinatal Depression (Pregnancy & Postpartum MDD)', category: 'Special Clinical Syndromes' },
  rad_attachment: { name: 'Reactive Attachment Disorder (RAD)', category: 'Trauma & Stressor' },
  dsed_social_engagement: { name: 'Disinhibited Social Engagement Disorder (DSED)', category: 'Trauma & Stressor' },
  odd_oppositional: { name: 'Oppositional Defiant Disorder (ODD)', category: 'Impulse-Control & Conduct' },
  conduct_disorder: { name: 'Conduct Disorder', category: 'Impulse-Control & Conduct' },
  ied_explosive: { name: 'Intermittent Explosive Disorder (IED)', category: 'Impulse-Control & Conduct' },
  dmdd_dysregulation: { name: 'Disruptive Mood Dysregulation Disorder (DMDD)', category: 'Mood Disorders' },
  intellectual_disability: { name: 'Intellectual Developmental Disorder (Intellectual Disability)', category: 'Neurodevelopmental' },
  specific_learning: { name: 'Specific Learning Disorder (Dyslexia, Dyscalculia, Dysgraphia)', category: 'Neurodevelopmental' },
  dcd_coordination: { name: 'Developmental Coordination Disorder (Dyspraxia)', category: 'Neurodevelopmental' },
  stereotypic_movement: { name: 'Stereotypic Movement Disorder', category: 'Neurodevelopmental' },
  speech_sound: { name: 'Speech Sound Disorder', category: 'Neurodevelopmental' },
  language_disorder: { name: 'Language Disorder (Expressive & Receptive)', category: 'Neurodevelopmental' },
  childhood_fluency: { name: 'Childhood-Onset Fluency Disorder (Stuttering)', category: 'Neurodevelopmental' },
  social_communication: { name: 'Social (Pragmatic) Communication Disorder', category: 'Neurodevelopmental' },
  enuresis: { name: 'Enuresis', category: 'Neurodevelopmental' },
  encopresis: { name: 'Encopresis', category: 'Neurodevelopmental' },
  pyromania: { name: 'Pyromania', category: 'Impulse-Control & Conduct' },
  kleptomania: { name: 'Kleptomania', category: 'Impulse-Control & Conduct' },
  gaming_disorder: { name: 'Gaming Disorder (ICD-11) / IGD', category: 'Addiction & Toxicology' },
  tobacco_use: { name: 'Tobacco / Nicotine Use Disorder & Withdrawal', category: 'Addiction & Toxicology' },
  inhalant_use: { name: 'Inhalant Use Disorder', category: 'Addiction & Toxicology' },
  hallucinogen_use: { name: 'Hallucinogen Use Disorder', category: 'Addiction & Toxicology' },
  hppd_perception: { name: 'Hallucinogen Persisting Perception Disorder (HPPD)', category: 'Addiction & Toxicology' },
  ketamine_pcp_use: { name: 'Phencyclidine / Ketamine Use Disorder', category: 'Addiction & Toxicology' },
  caffeine_disorders: { name: 'Caffeine Intoxication & Caffeine Withdrawal', category: 'Addiction & Toxicology' },
  obstructive_sleep_apnea: { name: 'Obstructive Sleep Apnea Hypopnea (OSAHS)', category: 'Sleep-Wake Disorders' },
  central_sleep_apnea: { name: 'Central Sleep Apnea (CSA)', category: 'Sleep-Wake Disorders' },
  circadian_rhythm_sleep: { name: 'Circadian Rhythm Sleep-Wake Disorders', category: 'Sleep-Wake Disorders' },
  nightmare_disorder: { name: 'Nightmare Disorder', category: 'Sleep-Wake Disorders' },
  rem_sleep_behavior: { name: 'REM Sleep Behavior Disorder (RBD)', category: 'Sleep-Wake Disorders' },
  nrem_arousal_parasomnia: { name: 'Non-REM Sleep Arousal Disorders (Sleepwalking & Sleep Terrors)', category: 'Sleep-Wake Disorders' },
  parkinson_ncd: { name: 'Neurocognitive Disorder & Psychosis Due to Parkinson’s Disease', category: 'Neurocognitive Disorders' },
  huntington_ncd: { name: 'Neurocognitive Disorder Due to Huntington’s Disease', category: 'Neurocognitive Disorders' },
  prion_ncd: { name: 'Neurocognitive Disorder Due to Prion Disease (CJD)', category: 'Neurocognitive Disorders' },
  tbi_ncd: { name: 'Neurocognitive Disorder Due to Traumatic Brain Injury (TBI)', category: 'Neurocognitive Disorders' },
  hiv_ncd: { name: 'Neurocognitive Disorder Due to HIV Infection (HAND)', category: 'Neurocognitive Disorders' },
  anti_nmdar_encephalitis: { name: 'Anti-NMDA Receptor Encephalitis & Autoimmune Psychosis', category: 'Special Clinical Syndromes' },
  epilepsy_neuropsych: { name: 'Epilepsy-Related Psychosis & Interictal Dysphoric Disorder', category: 'Special Clinical Syndromes' },
  pans_pandas_note: { name: 'PANS / PANDAS (Evidence & Clinical Consensus Note)', category: 'Special Clinical Syndromes' },
  sexual_dysfunctions_overview: { name: 'Sexual Dysfunctions (Biopsychosocial Clinical Framework)', category: 'Sexual Health & Perinatal' },
  paraphilic_disorders_overview: { name: 'Paraphilic Disorders (Clinical & Forensic Framework)', category: 'Sexual Health & Perinatal' },
  gender_incongruence: { name: 'Gender Dysphoria (DSM-5-TR) / Gender Incongruence (ICD-11)', category: 'Sexual Health & Perinatal' },
  peripartum_anxiety_ocd: { name: 'Peripartum Anxiety & Perinatal OCD', category: 'Sexual Health & Perinatal' },
  hyperprolactinemia_iatrogenic: { name: 'Psychotropic-Induced Sexual Dysfunction & Hyperprolactinemia', category: 'Sexual Health & Perinatal' }
};

export const ENGLISH_DRUG_CLASS: Record<string, string> = {
  SSRI: 'SSRI',
  SNRI: 'SNRI',
  'Atipik Antipsikotik (2./3. Kuşak)': 'Atypical Antipsychotic (2nd/3rd Gen)',
  'Tipik Antipsikotik (1. Kuşak)': 'Typical Antipsychotic (1st Gen)',
  'Uzun Etkili Depo Antipsikotik (LAI)': 'Long-Acting Injectable Antipsychotic (LAI)',
  'Duygudurum Dengeleyici': 'Mood Stabilizer',
  'Trisiklik Antidepresan (TSA)': 'Tricyclic Antidepressant (TCA)',
  MAOI: 'MAOI',
  'Diğer Antidepresan': 'Other Antidepressant',
  Benzodiazepin: 'Benzodiazepine',
  'Anksiyolitik / Sedatif (Non-BZD)': 'Anxiolytic / Non-BZD Sedative',
  'Non-Benzodiazepin Hipnotik': 'Non-Benzodiazepine Hypnotic',
  'DEHB İlacı': 'ADHD Medication',
  'Demans / Kognitif İlaç (Kolinesteraz İnhibitörü / NMDA)': 'Dementia / Cognitive Enhancer (ChEI / NMDA)',
  'Bağımlılık Tedavisi / Antidot': 'Addiction Treatment / Antidote',
  'Antikolinerjik / Düzeltici': 'Anticholinergic / EPS Agent',
  'Yan Etki Yönetimi / Hareket Bozukluğu Ajanı': 'Side-Effect / Movement Disorder Agent',
  'Özel Klinik Psikotrop / Nöropsikiyatrik Ajan': 'Special Neuropsychiatric Agent'
};

export const ENGLISH_GENERIC_MED_NAMES: Record<string, string> = {
  sertraline: 'Sertraline',
  escitalopram: 'Escitalopram',
  fluoxetine: 'Fluoxetine',
  venlafaxine: 'Venlafaxine',
  duloxetine: 'Duloxetine',
  bupropion: 'Bupropion',
  mirtazapine: 'Mirtazapine',
  olanzapine: 'Olanzapine',
  quetiapine: 'Quetiapine',
  risperidone: 'Risperidone',
  aripiprazole: 'Aripiprazole',
  clozapine: 'Clozapine',
  lithium: 'Lithium Carbonate',
  valproate: 'Sodium Valproate / Divalproex',
  lamotrigine: 'Lamotrigine',
  haloperidol: 'Haloperidol',
  diazepam: 'Diazepam',
  methylphenidate: 'Methylphenidate',
  paroxetine: 'Paroxetine',
  fluvoxamine: 'Fluvoxamine',
  citalopram: 'Citalopram',
  desvenlafaxine: 'Desvenlafaxine',
  milnacipran: 'Milnacipran',
  vortioxetine: 'Vortioxetine',
  trazodone: 'Trazodone',
  agomelatine: 'Agomelatine',
  moclobemide: 'Moclobemide',
  tianeptine: 'Tianeptine',
  reboxetine: 'Reboxetine',
  amitriptyline: 'Amitriptyline',
  clomipramine: 'Clomipramine',
  imipramine: 'Imipramine',
  opipramol: 'Opipramol',
  paliperidone: 'Paliperidone',
  amisulpride: 'Amisulpride',
  sulpiride: 'Sulpiride',
  ziprasidone: 'Ziprasidone',
  sertindole: 'Sertindole',
  lurasidone: 'Lurasidone',
  cariprazine: 'Cariprazine',
  brexpiprazole: 'Brexpiprazole',
  chlorpromazine: 'Chlorpromazine',
  zuclopenthixol: 'Zuclopenthixol',
  flupenthixol: 'Flupenthixol',
  trifluoperazine: 'Trifluoperazine',
  pimozide: 'Pimozide',
  alprazolam: 'Alprazolam',
  lorazepam: 'Lorazepam',
  clonazepam: 'Clonazepam',
  oxazepam: 'Oxazepam',
  midazolam: 'Midazolam',
  clorazepate: 'Clorazepate',
  buspirone: 'Buspirone',
  pregabalin: 'Pregabalin',
  hydroxyzine: 'Hydroxyzine',
  zolpidem: 'Zolpidem',
  zopiclone: 'Zopiclone',
  melatonin: 'Melatonin',
  carbamazepine: 'Carbamazepine',
  oxcarbazepine: 'Oxcarbazepine',
  atomoxetine: 'Atomoxetine',
  lisdexamfetamine: 'Lisdexamfetamine',
  guanfacine: 'Guanfacine',
  clonidine: 'Clonidine',
  donepezil: 'Donepezil',
  rivastigmine: 'Rivastigmine',
  galantamine: 'Galantamine',
  memantine: 'Memantine',
  naltrexone: 'Naltrexone',
  acamprosate: 'Acamprosate',
  disulfiram: 'Disulfiram',
  buprenorphine: 'Buprenorphine / Naloxone',
  methadone: 'Methadone',
  varenicline: 'Varenicline',
  naloxone: 'Naloxone',
  biperiden: 'Biperiden',
  propranolol: 'Propranolol',
  trihexyphenidyl: 'Trihexyphenidyl',
  valbenazine: 'Valbenazine',
  deutetrabenazine: 'Deutetrabenazine',
  modafinil: 'Modafinil',
  topiramate: 'Topiramate',
  gabapentin: 'Gabapentin',
  prazosin: 'Prazosin',
  fluphenazine: 'Fluphenazine',
  asenapine: 'Asenapine',
  levomepromazine: 'Levomepromazine',
  esketamine: 'Esketamine (Intranasal)',
  racemic_ketamine: 'Ketamine (Racemic IV)',
  nortriptyline: 'Nortriptyline',
  doxepin: 'Doxepin',
  maprotiline: 'Maprotiline',
  paliperidone_lai_1m: 'Paliperidone Palmitate 1-Month LAI',
  paliperidone_lai_3m: 'Paliperidone Palmitate 3-Month LAI',
  aripiprazole_lai: 'Aripiprazole 1-Month LAI',
  risperidone_lai: 'Risperidone Microspheres LAI',
  olanzapine_lai: 'Olanzapine Pamoate LAI',
  zuclopenthixol_depo: 'Zuclopenthixol Decanoate',
  haloperidol_depo: 'Haloperidol Decanoate',
  zuranolone: 'Zuranolone',
  brexanolone: 'Brexanolone (Discontinued US 2025)',
  dextromethorphan_bupropion: 'Dextromethorphan / Bupropion',
  xanomeline_trospium: 'Xanomeline / Trospium',
  lumateperone: 'Lumateperone',
  iloperidone: 'Iloperidone',
  pimavanserin: 'Pimavanserin',
  gepirone: 'Gepirone',
  olanzapine_samidorphan: 'Olanzapine / Samidorphan',
  suvorexant: 'Suvorexant',
  desipramine: 'Desipramine',
  protriptyline: 'Protriptyline',
  tranylcypromine: 'Tranylcypromine',
  phenelzine: 'Phenelzine',
  selegiline_transdermal: 'Selegiline Transdermal',
  perphenazine: 'Perphenazine',
  loxapine: 'Loxapine',
  molindone: 'Molindone',
  thiothixene: 'Thiothixene',
  thioridazine: 'Thioridazine (Restricted/Withdrawn)',
  pericyazine: 'Pericyazine',
  chlordiazepoxide: 'Chlordiazepoxide',
  temazepam: 'Temazepam',
  triazolam: 'Triazolam',
  flurazepam: 'Flurazepam',
  bromazepam: 'Bromazepam',
  medazepam: 'Medazepam',
  clobazam: 'Clobazam',
  eszopiclone: 'Eszopiclone',
  zaleplon: 'Zaleplon',
  ramelteon: 'Ramelteon',
  lemborexant: 'Lemborexant',
  daridorexant: 'Daridorexant',
  mixed_amphetamine_salts: 'Mixed Amphetamine Salts',
  dexmethylphenidate: 'Dexmethylphenidate',
  viloxazine: 'Viloxazine',
  solriamfetol: 'Solriamfetol',
  pitolisant: 'Pitolisant',
  armodafinil: 'Armodafinil',
  l_methylfolate: 'L-Methylfolate',
  liothyronine: 'Liothyronine (T3)',
  levothyroxine: 'Levothyroxine (T4)',
  benztropine: 'Benztropine',
  amantadine: 'Amantadine',
  pramipexole: 'Pramipexole',
  ropinirole: 'Ropinirole',
  cyproheptadine: 'Cyproheptadine',
  acetylcysteine: 'N-Acetylcysteine (NAC)',
  nicotine_replacement: 'Nicotine Replacement Therapy (NRT)',
  cytisine: 'Cytisine (Cytisinicline)',
  flumazenil: 'Flumazenil',
  thiamine: 'Thiamine (Vitamin B1)',
  dantrolene: 'Dantrolene',
  bromocriptine: 'Bromocriptine',
  sodium_bicarbonate: 'Sodium Bicarbonate (IV TCA Antidote)',
  dextromethorphan_quinidine: 'Dextromethorphan / Quinidine',
  lecanemab: 'Lecanemab',
  donanemab: 'Donanemab',
  sodium_oxybate: 'Sodium Oxybate / Low-Sodium Oxybate',
  riluzole: 'Riluzole'
};

export const ENGLISH_EMERGENCY_META: Record<string, { title: string; desc: string }> = {
  'agitation-violence': {
    title: 'Acute Agitation & Behavioral Emergency Protocol',
    desc: 'De-escalation steps, rapid medical/toxicological differential, and acute IM/oral sedation protocols.'
  },
  'catatonia-emergency': {
    title: 'Catatonia & Malignant Catatonia Protocol',
    desc: 'Bush-Francis screening, lorazepam challenge test, autonomic instability monitoring, and urgent ECT pathway.'
  },
  'delirium-acute': {
    title: 'Acute Delirium & Organic Workup Protocol',
    desc: 'Fluctuating attention screening, infection/metabolic/medication workup, and non-pharmacologic & targeted management.'
  },
  'suicide-crisis': {
    title: 'Suicide Risk Assessment & Crisis Intervention Protocol',
    desc: 'Structured SAFE-T risk stratification, lethal-means safety planning, hospitalization criteria, and crisis stabilization.'
  },
  'withdrawal-syndromes': {
    title: 'Alcohol & Sedative Withdrawal Emergency Protocol',
    desc: 'CIWA-Ar symptom-triggered benzodiazepine protocols, thiamine prophylaxis, and delirium tremens management.'
  },
  'toxicities-poisoning': {
    title: 'NMS, Serotonin Syndrome & Lithium/TCA Toxicity',
    desc: 'Rapid differential diagnosis of hyperthermic/rigid toxidromes, ECG QTc toxicity, and emergency antidotes.'
  }
};

export const ENGLISH_SPECIAL_AREA_META: Record<string, { title: string; desc: string }> = {
  'clp-medicine': {
    title: 'Consultation-Liaison Psychiatry (CLP)',
    desc: 'Psychiatric care across cardiology, oncology, renal/hepatic insufficiency, and medical-surgical inpatient wards.'
  },
  'addiction-psychiatry': {
    title: 'Addiction Psychiatry & Dual Diagnosis',
    desc: 'Medical detoxification, opioid/alcohol maintenance therapies, and co-occurring psychiatric care.'
  },
  'child-adolescent': {
    title: 'Child & Adolescent Psychiatry',
    desc: 'Developmental assessment, pediatric mood/anxiety/ADHD dosing, and family-centered safety protocols.'
  },
  'geriatric-psychiatry': {
    title: 'Geriatric Psychiatry',
    desc: 'Neurocognitive differential, late-life depression, anticholinergic burden minimization, and start-low-go-slow dosing.'
  },
  'perinatal-pregnancy': {
    title: 'Perinatal & Lactation Psychiatry',
    desc: 'Risk-benefit counseling for pregnancy/breastfeeding, postpartum mood/psychosis, and safety hierarchies.'
  },
  'sleep-disorders': {
    title: 'Sleep Medicine & Circadian Psychiatry',
    desc: 'Chronic insomnia (CBT-I), circadian rhythm disorders, parasomnias, and restless legs evaluation.'
  },
  neuropsychiatry: {
    title: 'Neuropsychiatry & Movement-Brain Interface',
    desc: 'Epilepsy, Parkinson’s psychosis, autoimmune encephalitis differential, and post-stroke mood care.'
  },
  'forensic-psychiatry': {
    title: 'Forensic Psychiatry & Capacity Evaluation',
    desc: 'Decision-making capacity, involuntary safety thresholds, and structured medicolegal documentation standards.'
  }
};

export const ENGLISH_SCALE_TITLES: Record<string, string> = {
  bfcrs: 'Bush-Francis Catatonia Rating Scale (BFCRS)',
  cgi: 'Clinical Global Impression (CGI)',
  ddo: 'Delirium Rating Scale-Revised-98 (DRS-R-98)',
  hado: 'Hospital Anxiety and Depression Scale (HADS)',
  scl90: 'Symptom Checklist-90-Revised (SCL-90-R)',
  mmse: 'Mini-Mental State Examination (MMSE)',
  bss: 'Beck Scale for Suicide Ideation (BSS / BSSI)',
  edsdo: 'Edinburgh Postnatal Depression Scale (EPDS)',
  gds30: 'Geriatric Depression Scale (GDS-30 / GDS-15)',
  hamd: 'Hamilton Depression Rating Scale (HAM-D-17)',
  phq9: 'Patient Health Questionnaire-9 (PHQ-9)',
  madrs: 'Montgomery-Åsberg Depression Rating Scale (MADRS)',
  gad7: 'Generalized Anxiety Disorder-7 (GAD-7)',
  bai: 'Beck Anxiety Inventory (BAI)',
  hama: 'Hamilton Anxiety Rating Scale (HAM-A)',
  pdss: 'Panic Disorder Severity Scale (PDSS)',
  phq15: 'Patient Health Questionnaire-15 (PHQ-15)',
  sascr: 'Social Anxiety Scale for Children–Revised (SASC-R)',
  icgoru: 'Insight Assessment Scales Overview (SAI / SUMD)',
  bprs: 'Brief Psychiatric Rating Scale (BPRS)',
  panss: 'Positive and Negative Syndrome Scale (PANSS)',
  ybocs: 'Yale-Brown Obsessive Compulsive Scale (Y-BOCS)',
  cybocs: 'Children’s Yale-Brown Obsessive Compulsive Scale (CY-BOCS)',
  caps: 'Clinician-Administered PTSD Scale for DSM-5 (CAPS-5)',
  ctq28: 'Childhood Trauma Questionnaire (CTQ-28)',
  dbgc: 'Dissociative Disorders Interview Schedule (DDIS)',
  icg_yas: 'Inventory of Complicated Grief (ICG)',
  lec5: 'Life Events Checklist for DSM-5 (LEC-5)',
  audit: 'Alcohol Use Disorders Identification Test (AUDIT)',
  ciwa: 'Clinical Institute Withdrawal Assessment for Alcohol (CIWA-Ar)',
  dast10: 'Drug Abuse Screening Test (DAST-10)',
  fnbt: 'Fagerström Test for Nicotine Dependence (FTND)',
  yso_kf3: 'Young Schema Questionnaire – Short Form 3 (YSQ-S3)',
  bcsl: 'Cognitive Distortions Assessment Overview (BCSL)',
  pbq_kf: 'Personality Belief Questionnaire – Short Form (PBQ-SF)',
  dusunce_ozellikleri: 'Thought-Action Fusion & Thought Characteristics Overview (TAF)',
  asrs: 'Adult ADHD Self-Report Scale (ASRS-v1.1 Part A)',
  ymrs: 'Young Mania Rating Scale (YMRS)',
  asex: 'Arizona Sexual Experiences Scale (ASEX)',
  borderline_best: 'Borderline Evaluation of Severity Over Time (BEST)',
  pid5: 'Personality Inventory for DSM-5 (PID-5)'
};

export const ENGLISH_SCALE_CODES: Record<string, string> = {
  edsdo: 'EPDS',
  fnbt: 'FTND',
  asex: 'ASEX'
};

export interface EnglishSymptomDetail {
  label: string;
  medicalTerm: string;
  categoryEn: string;
  entryTypeEn: string;
  shortAnswer: string;
  keySignsTitle: string;
  comparisonTitle: string;
  evaluationTitle: string;
  seekHelpTitle: string;
  emergencyTitle: string;
}

const CURATED_EN_SYMPTOMS: Record<string, { label: string; shortAnswer: string }> = {
  'mani-nedir': {
    label: 'What is Mania?',
    shortAnswer: 'Mania is an acute medical mood episode characterized by days of persistently elevated, expansive, or intensely irritable mood paired with abnormally increased energy and dramatically reduced need for sleep. While classic in Bipolar I Disorder, medical and substance triggers (such as corticosteroids, hyperthyroidism, or stimulants) must always be ruled out by a physician.'
  },
  'psikoz-nedir': {
    label: 'What is Psychosis?',
    shortAnswer: 'Psychosis is a clinical syndrome—not a single disease—in which reality testing becomes impaired, causing hallucinations (hearing/seeing things others do not), fixed false beliefs (delusions), or disorganized speech. Early medical evaluation is essential to distinguish psychiatric conditions from infections, delirium, autoimmune encephalitis, or substance toxicity.'
  },
  'hipomani-nedir': {
    label: 'What is Hypomania?',
    shortAnswer: 'Hypomania is a milder, shorter-duration elevation in mood, energy, and talkativeness (at least 4 days) without psychotic symptoms or severe functional collapse—a defining hallmark of Bipolar II Disorder that can still be followed by severe depression.'
  },
  'anhedoni-nedir': {
    label: 'What is Anhedonia?',
    shortAnswer: 'Anhedonia is the reduced ability to feel pleasure or interest in once-enjoyed activities, hobbies, food, or company—a core diagnostic pillar of Major Depressive Disorder and negative symptoms.'
  },
  'dissosiyasyon-nedir': {
    label: 'What is Dissociation?',
    shortAnswer: 'Dissociation is an involuntary disruption in the normal integration of consciousness, memory, identity, or perception—often occurring as a protective psychological response to overwhelming trauma or severe panic.'
  },
  'depersonalizasyon-nedir': {
    label: 'What is Depersonalization?',
    shortAnswer: 'Depersonalization is a frightening yet non-psychotic sensation of feeling detached from your own body, voice, or thoughts—as if watching yourself on a screen—while knowing reality has not actually changed.'
  },
  'derealizasyon-nedir': {
    label: 'What is Derealization?',
    shortAnswer: 'Derealization is the unsettling feeling that your familiar surroundings look foggy, flat, dreamlike, or artificial while your reality testing remains intact; commonly triggered by severe panic, exhaustion, or trauma.'
  },
  'katatoni-nedir': {
    label: 'What is Catatonia?',
    shortAnswer: 'Catatonia is a treatable neuropsychiatric psychomotor syndrome involving stupor, mutism, rigid posturing, waxy flexibility, or sudden purposeless agitation—occurring in mood disorders, psychosis, and medical conditions and responding rapidly to lorazepam or ECT.'
  },
  'halusinasyon-nedir': {
    label: 'What is a Hallucination?',
    shortAnswer: 'A hallucination is a vivid sensory perception (such as hearing voices or seeing images) occurring without an external physical stimulus, arising across psychotic disorders, delirium, severe mood episodes, or substance/neurological states.'
  },
  'hezeyan-nedir': {
    label: 'What is a Delusion?',
    shortAnswer: 'A delusion is a fixed false belief held with firm conviction despite clear contradictory evidence and not shared by cultural norms—requiring careful medical differential diagnosis alongside psychiatric care.'
  },
  'obsesyon-nedir': {
    label: 'What is an Obsession?',
    shortAnswer: 'An obsession is an unwanted, repetitive, intrusive thought, urge, or image causing marked anxiety (not pleasant daydreaming)—distinct from deliberate worry and central to OCD.'
  },
  'kompulsiyon-nedir': {
    label: 'What is a Compulsion?',
    shortAnswer: 'A compulsion is a repetitive physical behavior (washing, checking) or mental ritual (silent counting, praying) driven by the urgent need to neutralize obsessive anxiety or prevent a feared outcome.'
  },
  'ruminasyon-nedir': {
    label: 'What is Rumination?',
    shortAnswer: 'Rumination is repetitive, passive dwelling on distress, regrets, or perceived failures without moving toward actionable problem-solving—a major fuel for prolonged depression and burnout.'
  },
  'psikiyatri-nedir': {
    label: 'What Is Psychiatry?',
    shortAnswer: 'Psychiatry is the medical specialty dedicated to the diagnosis, prevention, and biopsychosocial treatment of mental, emotional, neurodevelopmental, cognitive, and substance-use disorders.'
  },
  'psikiyatrist-nedir': {
    label: 'What Is a Psychiatrist?',
    shortAnswer: 'A psychiatrist is a licensed medical doctor (MD/DO) who completed medical school and specialized psychiatry residency to perform medical differential diagnosis, prescribe medications, and deliver psychotherapy.'
  },
  'psikiyatrist-psikolog-farki': {
    label: 'Psychiatrist vs. Psychologist: Key Differences',
    shortAnswer: 'Psychiatrists are medical physicians authorized to evaluate organic causes, order diagnostic tests, prescribe psychotropic medications, and provide therapy; clinical psychologists focus on psychotherapy and psychometric testing without prescribing.'
  },
  'psikiyatri-neye-bakar': {
    label: 'What Conditions Does Psychiatry Treat?',
    shortAnswer: 'Psychiatry evaluates and treats depression, anxiety and panic disorders, bipolar disorder, OCD, adult ADHD, PTSD, schizophrenia-spectrum disorders, sleep disorders, eating disorders, addictions, and neurocognitive conditions.'
  }
};

export function getEnglishSymptomSeo(sym: CommonSymptomTerm): { title: string; description: string } {
  const curated = CURATED_EN_SYMPTOMS[sym.slug];
  const enTitleBase = curated?.label || `${sym.englishTerm} — Meaning, Causes & Clinical Context`;
  const catEn = ENGLISH_AZ_CATEGORIES[sym.category] || sym.category;
  const typeEn = ENGLISH_ENTRY_TYPE_LABELS[sym.entryType] || sym.entryType;
  const title = `${enTitleBase} | Psychiatry A–Z | TRPsikiyatri`;
  const description = curated?.shortAnswer
    ? curated.shortAnswer.slice(0, 160)
    : `${sym.englishTerm} (${typeEn} · ${catEn}): clear clinical definition, associated psychiatric and medical causes, differential features, and when to seek medical evaluation.`;
  return { title, description };
}

export function getEnglishSymptomView(sym: CommonSymptomTerm): EnglishSymptomDetail {
  const curated = CURATED_EN_SYMPTOMS[sym.slug];
  const categoryEn = ENGLISH_AZ_CATEGORIES[sym.category] || sym.category;
  const entryTypeEn = ENGLISH_ENTRY_TYPE_LABELS[sym.entryType] || sym.entryType;

  return {
    label: curated?.label || sym.englishTerm,
    medicalTerm: sym.englishTerm,
    categoryEn,
    entryTypeEn,
    shortAnswer:
      curated?.shortAnswer ||
      `${sym.englishTerm} is categorized under "${categoryEn}" (${entryTypeEn}) in evidence-based psychiatric terminology. It is evaluated clinically alongside symptom duration, functional impact, medical/neurological exclusions, and substance or medication effects.`,
    keySignsTitle: 'Core Clinical & Everyday Features',
    comparisonTitle: 'Differential Clinical Comparison',
    evaluationTitle: 'Clinical & Medical Workup',
    seekHelpTitle: 'When to Seek Medical Evaluation',
    emergencyTitle: 'Urgent Safety Signs (Call 988 / 112 / Emergency Room)'
  };
}

export function getEnglishDisorderSeo(id: string, fallbackName: string): { title: string; patientTitle: string; desc: string } {
  const mapped = ENGLISH_DISORDER_NAMES[id];
  const cleanName = mapped ? mapped.name : fallbackName;
  const cat = mapped ? mapped.category : 'Psychiatry';
  return {
    title: `${cleanName} (DSM-5-TR / ICD-11) Diagnosis & Treatment | TRPsikiyatri`,
    patientTitle: `${cleanName}: Symptoms, Causes & Treatment Guide | TRPsikiyatri`,
    desc: `${cleanName} (${cat}): DSM-5-TR and ICD-11 criteria, differential diagnosis, safety notices, and first-line evidence-based treatment guidelines.`
  };
}

const BRAND_ASCII_REPLACEMENTS: Record<string, string> = {
  İnsidon: 'Insidon',
  Sülpir: 'Sulpir',
  Nörofren: 'Norofren',
  Disülfiram: 'Disulfiram'
};

export function cleanEnglishBrandList(brandNamesTR: string[]): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  const trNotePattern =
    /(?:eşdeğer|ruhsat|müstahzar|mevcut|ampul|flakon|takviye|çeşitli|transdermal|parenteral|bikarbonat|tiamin|metilfolat|formlar|kapsül)/i;

  for (const raw of brandNamesTR) {
    const withoutParens = raw.replace(/\s*\([^)]*\)/g, '').trim();
    const parts = withoutParens.split(/[,/]+/).map((p) => p.trim()).filter(Boolean);
    for (let token of parts) {
      if (BRAND_ASCII_REPLACEMENTS[token]) {
        token = BRAND_ASCII_REPLACEMENTS[token];
      }
      if (!token || token.length > 32) continue;
      if (/[çğıöşüÇĞİÖŞÜ]/.test(token)) continue;
      if (trNotePattern.test(token)) continue;
      if (token.startsWith('%')) continue;
      const key = token.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(token);
      }
    }
  }
  return out;
}

export function getEnglishMedicationSeo(id: string, drugClass: string, brandNamesTR: string[], halfLife: string): { title: string; desc: string } {
  const name = ENGLISH_GENERIC_MED_NAMES[id] || id;
  const enClass = ENGLISH_DRUG_CLASS[drugClass] || drugClass;
  const cleanBrands = cleanEnglishBrandList(brandNamesTR);
  const brands = cleanBrands.length > 0 ? ` (${cleanBrands.slice(0, 3).join(', ')})` : '';
  const cleanHalfLife = /[çğıöşüÇĞİÖŞÜ]/.test(halfLife) ? 'see monograph' : halfLife;
  return {
    title: `${name} (${enClass}) Dosing, CYP450 & Monograph | TRPsikiyatri`,
    desc: `${name}${brands}: ${enClass} monograph covering indications, starting/target dosing, half-life (${cleanHalfLife}), CYP metabolism, and monitoring guidelines.`
  };
}
