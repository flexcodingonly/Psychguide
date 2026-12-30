// src/i18n/enContentMap.ts
// Pure TypeScript bilingual content & SEO helpers (zero React/DOM imports so Node/tsx sitemap scripts can import safely)

import type { CommonSymptomTerm } from '../data/commonSymptomsData';
import type { DisorderKey } from '../components/PatientGuideView';
import { formatCleanMetaDescription } from '../utils/seoDescHelper';
import { ENGLISH_AZ_CATEGORIES, ENGLISH_ENTRY_TYPE_LABELS } from './enSymptomsCatalog';
import { getLocalizedSymptom } from './enSymptomsData';

export { ENGLISH_AZ_CATEGORIES, ENGLISH_ENTRY_TYPE_LABELS };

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
    summary: 'Many of our everyday choices, sudden flashes of anger, and recurring preferences are shaped by wishes, fears, and memories outside conscious awareness. Freud’s classic iceberg is a theoretical psychodynamic metaphor (rather than literal brain anatomy) illustrating conscious awareness above the surface and unconscious mental processes underneath.',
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
  seoDescription?: string;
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
      meds: 'Antidepressants & Medical Care: Support synaptic plasticity and emotional regulation. They do not create typical substance-addiction patterns or alter core personality; gradual physician-guided tapering may reduce the likelihood and severity of discontinuation symptoms, although symptoms may still occur. Moderate-to-severe cases often benefit from combined therapy and medication, or neuromodulation (rTMS) when needed.',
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
    seoDescription: 'Panic attacks peak within minutes with pounding heartbeat and chest tightness; new, unusual, or severe chest pain, breathlessness, or fainting requires urgent medical evaluation.',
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
        a: 'No. Panic attacks do not guarantee normal medical investigations. Seek urgent local emergency care (112 EU/Turkey, 999 UK, 911 US/Canada) whenever chest pain, breathlessness, or fainting is new, unusual, or severe.'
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
    seoDescription: 'Eating disorders (anorexia nervosa, bulimia nervosa, binge eating disorder, and ARFID) occur across body weights and require care tailored to diagnosis, age, and medical risk.',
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
    seoDescription: 'Prolonged grief disorder differs from normal bereavement (DSM-5-TR ≥12 months in adults, 6 in youth; ICD-11 ≥6 months with cultural context); grief-focused therapy is central.',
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
    whatIsNot: 'Borderline personality disorder is not "manipulation" or a permanent character flaw; unlike sustained mood episodes in bipolar disorder, emotional shifts are typically rapid and tied to interpersonal stressors, though both conditions can coexist.',
    symptomsEmotions: [
      'Rapid, intense emotional shifts often triggered by interpersonal events',
      'Marked fear of real or imagined abandonment',
      'Chronic feelings of emptiness and difficulty regulating anger'
    ],
    symptomsBody: [
      'Physical tension, restlessness, or exhaustion during acute emotional surges',
      'Sleep disruption or somatic stress following intense interpersonal conflict'
    ],
    symptomsMind: [
      'Unstable, intense relationships and fluctuating self-image',
      'Impulsive behaviours and brief stress-related dissociation or paranoid ideation'
    ],
    causes: [
      'Interacting Factors: Genetic vulnerability, temperament, developmental experiences, and environmental influences interact. Childhood adversity is a frequent risk factor but is neither necessary nor sufficient for diagnosis.'
    ],
    treatments: {
      therapy: 'Structured psychotherapy is central. Evidence-based options include dialectical behaviour therapy (DBT), mentalization-based therapy (MBT), schema therapy, and transference-focused psychotherapy (TFP).',
      meds: 'No medication treats core BPD, though targeted pharmacotherapy may assist coexisting depression, anxiety, or acute symptom crises alongside psychotherapy.',
      lifestyle: 'Consistent sleep and meal routines, identifying interpersonal triggers, crisis distress-tolerance skills, and avoiding alcohol or non-prescribed substances reduce acute emotional escalation.'
    },
    differentialDiagnosis: 'Rapid, interpersonally reactive emotional shifts help distinguish BPD from sustained manic or depressive episodes in bipolar disorder; complex PTSD and ADHD are also important considerations.',
    suicideRiskNotice: 'Recurrent self-harm urges or suicidal thoughts require timely professional evaluation. If there is immediate risk of self-harm, contact local emergency services right away.',
    familyGuide: {
      whatToSay: [
        'Validate the person’s emotional pain without escalating arguments or reinforcing harmful actions.',
        'Maintain calm, predictable boundaries while encouraging structured psychotherapy.'
      ],
      whatNotToSay: [
        'Avoid dismissing distress as "drama" or "manipulation" or arguing during peak emotional arousal.',
        'Do not overlook self-harm threats or promise secrecy around immediate safety risks.'
      ]
    },
    whenToDoctor: 'Seek clinical help for recurrent self-harm, suicidal thoughts, or severe functional impairment. Immediate danger requires emergency medical care.',
    faqs: [
      {
        q: 'Can BPD improve over time?',
        a: 'Yes. With structured psychotherapy and sustained support, many people experience substantial symptomatic remission and improved quality of life.'
      },
      {
        q: 'How do BPD and bipolar disorder differ?',
        a: 'Mood shifts in BPD typically fluctuate over hours in response to interpersonal triggers, whereas bipolar mood episodes are sustained over days or weeks; both can occasionally co-occur.'
      }
    ]
  },
  specific_phobia: {
    name: 'Specific Phobias',
    shortTag: 'What Is a Specific Phobia?',
    seoHeading: 'What Is a Specific Phobia?',
    warmIntro: 'A specific phobia involves disproportionate fear of a particular object or situation, such as animals, heights, flying, injections, or enclosed spaces.',
    whatIs: 'An intense, persistent fear response triggered by a specific object or situation that leads to active avoidance or severe distress lasting six months or more.',
    whatIsNot: 'Specific phobia is not ordinary caution or mild dislike; the fear response is persistent, out of proportion to actual risk, and disrupts healthcare, work, or daily routines.',
    symptomsEmotions: [
      'Immediate intense fear or panic when encountering or anticipating the trigger',
      'Anticipatory dread ahead of unavoidable situations'
    ],
    symptomsBody: [
      'Palpitations, sweating, trembling, and shortness of breath',
      'Blood-injection-injury phobias may trigger a vasovagal drop in blood pressure and fainting'
    ],
    symptomsMind: [
      'Recognizing the fear is excessive yet feeling unable to prevent it',
      'Active avoidance of medical visits, flights, heights, animals, or enclosed spaces'
    ],
    causes: [
      'Contributing Factors: Associative fear learning, distressing prior experiences, observational learning, temperament, and genetic vulnerability may contribute.'
    ],
    treatments: {
      therapy: 'Gradual exposure-based cognitive behavioural therapy is the primary treatment. Applied tension is specifically useful for blood-injection-injury phobia to prevent fainting.',
      meds: 'Long-term medication is not routinely needed; brief adjunctive options may be discussed for rare unavoidable triggers when therapy has not yet been completed.',
      lifestyle: 'Gradually reducing avoidance steps rather than relying on safety behaviours, paced breathing, and preparing early for medical or travel appointments help maintain gains.'
    },
    differentialDiagnosis: 'Distinguish from panic disorder, agoraphobia, social anxiety disorder, obsessive-compulsive disorder, and trauma-related reminders.',
    familyGuide: {
      whatToSay: [
        'Support gradual, step-by-step progress guided by a qualified clinician.',
        'Respect the distress as real without reinforcing lifelong avoidance.'
      ],
      whatNotToSay: [
        'Avoid forced, unannounced exposure or teasing someone about their fear.',
        'Avoid indefinitely taking over all daily tasks to accommodate avoidance.'
      ]
    },
    whenToDoctor: 'Seek professional help when avoidance blocks essential medical or dental care, travel, education, or employment.',
    faqs: [
      {
        q: 'Can specific phobias start in adulthood?',
        a: 'Yes. While many begin in childhood, phobias can also emerge following stressful or medical events in adulthood.'
      },
      {
        q: 'Why do needle phobias sometimes cause fainting?',
        a: 'Blood-injection-injury triggers can produce an initial heart-rate rise followed by a sudden vasovagal drop in blood pressure; applied muscle tension helps counter this.'
      }
    ]
  },
  agoraphobia: {
    name: 'Agoraphobia',
    shortTag: 'What Is Agoraphobia?',
    seoHeading: 'What Is Agoraphobia?',
    warmIntro: 'Agoraphobia is intense fear of situations where escape might be difficult or help unavailable if panic-like or embarrassing symptoms occur.',
    whatIs: 'Marked fear or avoidance across multiple situations—such as public transportation, open spaces, enclosed venues, crowds, or being outside the home alone—persisting for six months or more.',
    whatIsNot: 'Agoraphobia is not merely fear of wide open spaces and does not always co-occur with panic disorder; it is a distinct, treatable anxiety disorder.',
    symptomsEmotions: [
      'Intense dread of being trapped or unable to get help in everyday public places',
      'Helplessness or frustration as mobility narrows'
    ],
    symptomsBody: [
      'Palpitations, dizziness, chest tightness, nausea, or sweating when facing feared places'
    ],
    symptomsMind: [
      'Mapping escape routes, requiring a trusted companion, or avoiding travel and crowds altogether'
    ],
    causes: [
      'Contributing Factors: Fear conditioning, sensitivity to bodily sensations, and the short-term relief provided by avoidance reinforce the cycle over time.'
    ],
    treatments: {
      therapy: 'Exposure-based CBT targeting feared situations and bodily sensations is a primary structured intervention.',
      meds: 'SSRIs or SNRIs may be recommended alongside psychotherapy when symptoms are moderate to severe.',
      lifestyle: 'Practising graded independent outings, limiting reliance on safety objects, maintaining regular sleep, and moderating caffeine support recovery.'
    },
    differentialDiagnosis: 'Evaluate alongside panic disorder, social anxiety disorder, specific phobia, PTSD, depression, and medical causes of dizziness or dyspnoea.',
    familyGuide: {
      whatToSay: [
        'Encourage gradual independent steps aligned with therapy goals.',
        'Celebrate incremental progress rather than expecting immediate full travel.'
      ],
      whatNotToSay: [
        'Avoid coercing someone into overwhelming situations or abruptly withdrawing support without a plan.',
        'Avoid permanently taking over every outside errand, which unintentionally reinforces avoidance.'
      ]
    },
    whenToDoctor: 'Seek clinical assessment when fear or reliance on a companion restricts work, healthcare visits, or leaving home.',
    faqs: [
      {
        q: 'Can agoraphobia occur without panic attacks?',
        a: 'Yes. Under DSM-5-TR and ICD-11, agoraphobia is diagnosed independently whether or not panic disorder is present.'
      },
      {
        q: 'Is agoraphobia treatable even if someone cannot leave home easily?',
        a: 'Yes. Graded exposure plans and telehealth-supported CBT can help rebuild mobility step by step.'
      }
    ]
  },
  postpartum: {
    name: 'Postpartum Depression',
    shortTag: 'Postpartum Depression',
    seoHeading: 'What Is Postpartum Depression?',
    warmIntro: 'Postpartum depression is a depressive episode developing during pregnancy or after childbirth that affects mood, sleep, bonding, and everyday functioning.',
    whatIs: 'A clinical depressive condition extending beyond early postpartum adjustment, causing persistent sadness, exhaustion, anxiety, or guilt that responds well to structured care.',
    whatIsNot: 'Postpartum depression is not mild, transient "baby blues" (which typically resolves within two weeks) and does not reflect a lack of maternal love or competence.',
    symptomsEmotions: [
      'Persistent low mood, tearfulness, or loss of interest and pleasure',
      'Intense guilt, self-blame, severe anxiety, or distress about bonding with the baby'
    ],
    symptomsBody: [
      'Severe fatigue, persistent sleep loss even when the baby sleeps, and appetite shifts'
    ],
    symptomsMind: [
      'Difficulty concentrating, intrusive distressing worries about infant safety, or hopelessness'
    ],
    causes: [
      'Risk Factors: Prior depression or bipolar disorder, steep postpartum hormonal shifts, sleep deprivation, obstetric stress, and limited practical support interact.'
    ],
    treatments: {
      therapy: 'Psychotherapy (such as CBT or interpersonal therapy) and structured practical infant-care support are foundational treatments.',
      meds: 'Antidepressants may be indicated for moderate to severe depression. Selection accounts for breastfeeding, prior response, and screening for bipolar spectrum risk.',
      lifestyle: 'Protected blocks of uninterrupted sleep shared with a partner or family, regular nutrition, and low-pressure social connection assist recovery.'
    },
    differentialDiagnosis: 'Distinguish from transient baby blues, thyroid or anaemia-related postpartum fatigue, OCD with intrusive infant-harm thoughts, bipolar depression, and postpartum psychosis.',
    suicideRiskNotice: 'Thoughts of harming yourself or your baby, or inability to sleep or care for basic needs, require prompt medical evaluation or emergency contact.',
    familyGuide: {
      whatToSay: [
        'Take over night feeds or household duties so the parent can achieve continuous sleep.',
        'Reassure the parent that postpartum depression is a common, treatable medical condition.'
      ],
      whatNotToSay: [
        'Avoid saying "Just enjoy your baby" or "Every new mother feels tired; pull yourself together."',
        'Avoid hiding urgent mood or safety concerns out of stigma.'
      ]
    },
    whenToDoctor: 'Seek assessment if low mood, anxiety, or exhaustion lasts beyond two weeks or impairs daily functioning. Suicidal thoughts or psychotic symptoms require immediate emergency care.',
    faqs: [
      {
        q: 'Can postpartum depression be treated while breastfeeding?',
        a: 'Yes. Psychotherapy is compatible with breastfeeding, and clinicians can review medication options with low infant exposure based on individual risk-benefit evaluation.'
      },
      {
        q: 'How do baby blues differ from postpartum depression?',
        a: 'Baby blues involve mild mood lability peaking in the first few days and resolving within about two weeks; postpartum depression is more severe, persistent, and impairing.'
      }
    ]
  },
  pmdd: {
    name: 'Premenstrual Dysphoric Disorder (PMDD)',
    shortTag: 'What Is PMDD?',
    seoHeading: 'What Is Premenstrual Dysphoric Disorder?',
    warmIntro: 'PMDD involves marked emotional and physical symptoms in the luteal phase before menstruation that remit shortly after menstrual onset and impair daily life.',
    whatIs: 'A cyclical mood disorder characterized by premenstrual affective lability, irritability, depressed mood, or anxiety confirmed prospectively across at least two menstrual cycles.',
    whatIsNot: 'PMDD is not ordinary premenstrual discomfort (PMS) and is not a diagnosis made from a single hormone blood test; premenstrual worsening of another chronic disorder must also be distinguished.',
    symptomsEmotions: [
      'Pronounced mood swings, irritability, anger, depressed mood, or heightened anxiety before menses'
    ],
    symptomsBody: [
      'Breast tenderness, bloating, headache, muscle/joint aches, fatigue, and sleep or appetite shifts'
    ],
    symptomsMind: [
      'Poor concentration, feeling overwhelmed, and conflict sensitivity during the luteal phase'
    ],
    causes: [
      'Mechanisms: Increased central nervous system sensitivity to normal luteal fluctuations in estradiol and progesterone (and neurosteroids such as allopregnanolone) is thought to contribute; circulating hormone levels are typically normal.'
    ],
    treatments: {
      therapy: 'Cognitive behavioural therapy targeting luteal-phase coping, alongside prospective daily symptom charting, may help reduce functional impact.',
      meds: 'SSRIs (taken continuously or during the luteal phase) and selected hormonal suppression regimens may be considered by a physician.',
      lifestyle: 'Prospective cycle tracking, regular aerobic exercise, consistent sleep, and limiting alcohol or excessive caffeine in the luteal week can support symptom control.'
    },
    differentialDiagnosis: 'Prospective daily ratings across at least two symptomatic cycles distinguish PMDD from milder PMS and premenstrual exacerbation of major depression, bipolar disorder, or thyroid disease.',
    familyGuide: {
      whatToSay: [
        'Recognize the predictable cyclical pattern as a real neuroendocrine-sensitive condition.',
        'Support low-stress scheduling and symptom tracking before appointments.'
      ],
      whatNotToSay: [
        'Avoid dismissing severe cyclical distress with jokes about hormones.',
        'Avoid assuming every disagreement is solely "premenstrual" without listening.'
      ]
    },
    whenToDoctor: 'Seek clinical evaluation when premenstrual emotional or physical symptoms repeatedly disrupt work, relationships, or safety.',
    faqs: [
      {
        q: 'Can a hormone test diagnose PMDD?',
        a: 'No single hormone blood test confirms PMDD because hormone levels are usually normal; prospective daily symptom logs across two cycles are standard.'
      },
      {
        q: 'Do PMDD treatments have to be taken every day?',
        a: 'Depending on the regimen, some SSRIs may be prescribed either continuously or only during the luteal phase under medical supervision.'
      }
    ]
  },
  dissociative: {
    name: 'Dissociative Disorders',
    shortTag: 'Dissociative Disorders',
    seoHeading: 'What Are Dissociative Disorders?',
    warmIntro: 'Dissociation involves disruption in the normal integration of consciousness, memory, identity, emotion, perception, or sense of self.',
    whatIs: 'Clinical conditions—including dissociative amnesia, depersonalization/derealization disorder, and dissociative identity disorder—where persistent dissociative symptoms impair functioning.',
    whatIsNot: 'Dissociation is not everyday daydreaming or automatic driving on a familiar route, nor is it synonymous with psychosis; in depersonalization/derealization disorder, reality testing remains intact.',
    symptomsEmotions: [
      'Emotional numbing, detachment, or sudden distress when fragmented memories resurface'
    ],
    symptomsBody: [
      'Feeling disconnected from one’s own body, limbs, or voice, or experiencing sensory dulling'
    ],
    symptomsMind: [
      'Feeling as if oneself or the surroundings are unreal or dreamlike',
      'Autobiographical memory gaps or disruptions in identity continuity'
    ],
    causes: [
      'Associated Factors: Severe stress and developmental trauma are frequently associated, though brief dissociative experiences can also follow panic, sleep deprivation, or medical factors without severe trauma.'
    ],
    treatments: {
      therapy: 'Phase-oriented, individualized psychotherapy focusing first on safety, grounding, emotion regulation, and daily functioning.',
      meds: 'No medication directly treats core dissociation; pharmacotherapy is reserved for coexisting depression, anxiety, or sleep disturbance.',
      lifestyle: 'Sensory grounding techniques, steady sleep-wake routines, reducing stress overload, and avoiding cannabis or dissociogenic substances help lower symptom frequency.'
    },
    differentialDiagnosis: 'Rule out temporal lobe epilepsy, migraine aura, structural neurological conditions, substance effects, panic disorder, PTSD, and psychotic disorders.',
    suicideRiskNotice: 'Severe dissociation accompanied by sudden disorientation, wandering, self-harm impulses, or suicidal ideation warrants prompt clinical or emergency evaluation.',
    familyGuide: {
      whatToSay: [
        'Provide calm, present-focused grounding cues and reassurance during episodes.',
        'Respect therapeutic pacing without forcing detailed recall.'
      ],
      whatNotToSay: [
        'Avoid demanding rapid trauma recounting or accusing the person of pretending.',
        'Avoid sudden physical grabbing during dissociative episodes without asking.'
      ]
    },
    whenToDoctor: 'Seek medical evaluation for recurrent memory gaps, detachment interfering with work or safety, or any abrupt neurological-like changes in awareness.',
    faqs: [
      {
        q: 'Is dissociation the same as psychosis?',
        a: 'No. In depersonalization and derealization, individuals know their sense of unreality is a perceptual change rather than literal truth, though careful differential assessment is essential.'
      },
      {
        q: 'Can cannabis trigger depersonalization symptoms?',
        a: 'Yes. Cannabis and certain other substances can precipitate or prolong depersonalization/derealization episodes in susceptible individuals.'
      }
    ]
  },
  bdd: {
    name: 'Body Dysmorphic Disorder (BDD)',
    shortTag: 'Body Dysmorphic Disorder',
    seoHeading: 'What Is Body Dysmorphic Disorder?',
    warmIntro: 'BDD involves distressing, time-consuming preoccupation with perceived appearance flaws that appear slight or unobservable to others.',
    whatIs: 'An obsessive-compulsive related disorder marked by intrusive appearance worries paired with repetitive behaviours (such as mirror checking or camouflaging) that disrupt life.',
    whatIsNot: 'BDD is not vanity or ordinary appearance concern, and insight can range from good to absent/delusional without making the disorder simply an eating disorder.',
    symptomsEmotions: [
      'Intense shame, anxiety, distress, or social fear linked to perceived appearance flaws'
    ],
    symptomsBody: [
      'Tension or skin damage from repetitive grooming, camouflaging, or skin picking'
    ],
    symptomsMind: [
      'Hours daily spent checking or avoiding mirrors and comparing features with others',
      'Repeated reassurance seeking, concealing perceived defects, or avoiding photos and social settings'
    ],
    causes: [
      'Contributing Factors: Cognitive biases toward detail-focused visual processing, developmental experiences, perfectionism, and biological vulnerability interact.'
    ],
    treatments: {
      therapy: 'BDD-specific cognitive behavioural therapy with exposure and response prevention (CBT-ERP) is a core psychological treatment.',
      meds: 'SSRIs at appropriate clinical doses can reduce intrusive preoccupation; cosmetic procedures rarely resolve BDD and may worsen distress.',
      lifestyle: 'Reducing mirror-checking intervals, muting appearance-comparison social media feeds, and keeping structured daily commitments support CBT gains.'
    },
    differentialDiagnosis: 'Distinguish from normal appearance concerns, anorexia or bulimia nervosa (when primary focus is body weight/shape), OCD, and social anxiety disorder.',
    suicideRiskNotice: 'BDD carries elevated rates of suicidal ideation; persistent hopelessness or self-harm thoughts require urgent psychiatric evaluation.',
    familyGuide: {
      whatToSay: [
        'Acknowledge the person’s genuine distress while gently redirecting away from repeated reassurance cycles.',
        'Support engagement in BDD-specialized CBT rather than repeated cosmetic consultations.'
      ],
      whatNotToSay: [
        'Avoid arguing over how the body part looks or repeatedly answering "Does this look okay?" for hours.',
        'Avoid mocking appearance concerns as superficial vanity.'
      ]
    },
    whenToDoctor: 'Seek care when appearance preoccupation consumes hours daily, leads to isolation, or prompts repeated cosmetic procedures. Suicidal thoughts require immediate help.',
    faqs: [
      {
        q: 'Does cosmetic surgery cure BDD?',
        a: 'Usually not. Most people with BDD remain unsatisfied after cosmetic interventions or shift preoccupation to another feature.'
      },
      {
        q: 'How does BDD differ from an eating disorder?',
        a: 'If appearance distress centres solely on overall body weight and fat, an eating disorder may better explain the symptoms, though the two can coexist.'
      }
    ]
  },
  trichotillomania: {
    name: 'Trichotillomania (Hair-Pulling Disorder)',
    shortTag: 'What Is Trichotillomania?',
    seoHeading: 'What Is Trichotillomania?',
    warmIntro: 'Trichotillomania involves recurrent hair pulling leading to hair loss despite repeated attempts to reduce or stop the behaviour.',
    whatIs: 'A body-focused repetitive behaviour involving pulling scalp hair, eyebrows, eyelashes, or body hair, occurring either with focused awareness or automatically during sedentary tasks.',
    whatIsNot: 'Trichotillomania is not deliberate self-mutilation or a sign of poor willpower, and dermatological causes of patchy hair loss must also be excluded.',
    symptomsEmotions: [
      'Embarrassment, shame, and fear of others noticing bald patches or sparse eyelashes',
      'Tension or boredom prior to pulling followed by fleeting relief or regret'
    ],
    symptomsBody: [
      'Patchy scalp hair loss, thinned or missing eyebrows/eyelashes, and occasional scalp irritation'
    ],
    symptomsMind: [
      'Urges to pull or automatic pulling while reading, studying, or watching screens',
      'Repeated unsuccessful attempts to stop and concealment with hats or makeup'
    ],
    causes: [
      'Contributing Factors: Sensory reinforcement, habit-learning loops, emotion regulation stress, and familial susceptibility contribute.'
    ],
    treatments: {
      therapy: 'Behavioural therapy using habit reversal training (HRT), stimulus control, and acceptance-based strategies is the main evidence-based intervention.',
      meds: 'Pharmacotherapy evidence is more limited and used selectively when coexisting mood, anxiety, or OCD symptoms are present.',
      lifestyle: 'Identifying high-risk sedentary times, keeping hands occupied with tactile alternatives, and adjusting seating/lighting reduce automatic pulling episodes.'
    },
    differentialDiagnosis: 'Consider alopecia areata, tinea capitis, other dermatological hair loss, OCD rituals, BDD grooming, and skin-picking disorder.',
    familyGuide: {
      whatToSay: [
        'Support awareness of trigger situations and celebrate therapy adherence.',
        'Treat hair pulling as a habit-regulation challenge rather than defiance.'
      ],
      whatNotToSay: [
        'Avoid scolding, punishing, or constantly swatting hands away.',
        'Avoid focusing conversation solely on hair regrowth.'
      ]
    },
    whenToDoctor: 'Seek evaluation for persistent hair loss, distress, or social avoidance. Hair chewing or swallowing (trichophagia) with abdominal pain or vomiting requires urgent medical assessment.',
    faqs: [
      {
        q: 'Is hair pulling always intentional?',
        a: 'No. Episodes are often partly automatic during quiet activities like studying or watching television, alongside more focused urges.'
      },
      {
        q: 'Can swallowed hair cause medical problems?',
        a: 'Yes. Ingesting pulled hair can occasionally form a hairball (trichobezoar) causing gastrointestinal blockage, so abdominal symptoms require prompt medical evaluation.'
      }
    ]
  },
  dementia: {
    name: 'Dementia & Neurocognitive Disorders',
    shortTag: 'What Is Dementia?',
    seoHeading: 'What Is Dementia?',
    warmIntro: 'Dementia (major neurocognitive disorder) is a clinical syndrome involving progressive cognitive decline that interferes with independent daily living.',
    whatIs: 'Acquired decline across memory, executive planning, language, visuospatial skills, or social cognition whose presentation varies according to underlying neurological pathology.',
    whatIsNot: 'Dementia is not normal age-related forgetfulness, and acute confusion over hours or days is typically delirium—a medical emergency—rather than dementia.',
    symptomsEmotions: [
      'Apathy, anxiety, irritability, depression, or personality shifts (patterns vary by subtype)'
    ],
    symptomsBody: [
      'Changes in sleep-wake rhythm, gait, balance, or motor slowing depending on underlying cause'
    ],
    symptomsMind: [
      'Repeating questions, misplacing bills or medications, and difficulty following complex tasks',
      'Word-finding pauses, disorientation in unfamiliar places, and impaired judgement'
    ],
    causes: [
      'Underlying Conditions: Common causes include Alzheimer’s disease, cerebrovascular disease (vascular dementia), Lewy body disease, and frontotemporal lobar degeneration; reversible medical contributors must be screened.'
    ],
    treatments: {
      therapy: 'Cognitive stimulation, structured daily routines, occupational adaptations, safety planning, and caregiver education.',
      meds: 'Reversible causes (e.g., B12 deficiency, thyroid dysfunction, medication toxicity) are treated directly; cause-specific symptomatic drugs may be evaluated by specialists.',
      lifestyle: 'Consistent daily orientation cues, hearing and vision correction, safe physical activity, vascular risk control, and caregiver respite protect quality of life.'
    },
    differentialDiagnosis: 'Differentiate from normal ageing, mild cognitive impairment (MCI), late-life depression, anticholinergic or sedative medication effects, and acute delirium.',
    familyGuide: {
      whatToSay: [
        'Use calm, single-step instructions, clear visual labels, and familiar routines.',
        'Preserve safe independence while quietly adjusting high-risk tasks like medication sorting or driving.'
      ],
      whatNotToSay: [
        'Avoid repeatedly quizzing memory or arguing over forgotten details.',
        'Avoid leaving caregivers isolated without respite support.'
      ]
    },
    whenToDoctor: 'Seek evaluation when cognitive changes affect medications, finances, cooking safety, or navigation. Sudden confusion or fever requires urgent medical care to rule out delirium.',
    faqs: [
      {
        q: 'Are dementia and Alzheimer’s disease the same thing?',
        a: 'No. Dementia is the broader clinical syndrome of impairing cognitive decline, whereas Alzheimer’s disease is its single most common underlying cause.'
      },
      {
        q: 'Can memory problems have reversible causes?',
        a: 'Yes. Thyroid disorders, vitamin B12 deficiency, depression, sleep apnoea, and medication side effects can mimic dementia and require medical screening.'
      }
    ]
  },
  autism: {
    name: 'Autism Spectrum Disorder',
    shortTag: 'What Is Autism Spectrum?',
    seoHeading: 'What Is Autism Spectrum Disorder?',
    warmIntro: 'Autism is a lifelong neurodevelopmental condition involving differences in social communication and interaction alongside focused interests, routines, and sensory processing.',
    whatIs: 'A heterogeneous spectrum in which support needs, communication profiles, and co-occurring strengths or challenges differ substantially from person to person.',
    whatIsNot: 'Autism is not caused by parenting style or childhood vaccinations, and no brief online quiz can establish or rule out a clinical diagnosis.',
    symptomsEmotions: [
      'Overwhelm, exhaustion, or meltdowns/shutdowns during sensory overload or unexpected transitions'
    ],
    symptomsBody: [
      'Hyper- or hyporeactivity to sound, light, touch, or food textures, and soothing repetitive movements'
    ],
    symptomsMind: [
      'Differences in unspoken social cues, direct/literal communication, and need for predictable routines',
      'Deep, sustained special interests and detail-focused thinking'
    ],
    causes: [
      'Contributing Factors: Strong genetic and early neurodevelopmental factors underlie autism. Extensive evidence confirms vaccines and parenting do not cause autism.'
    ],
    treatments: {
      therapy: 'Individualized developmental, communication, speech, occupational, and educational supports alongside sensory accommodations rather than trying to "cure" core neurodivergence.',
      meds: 'No medication alters core autistic traits; clinicians may treat coexisting anxiety, ADHD, sleep disturbance, or severe irritability when indicated.',
      lifestyle: 'Sensory-friendly environments, visual predictability, clear written communication, and protected recovery time after social demands support well-being.'
    },
    differentialDiagnosis: 'Comprehensive developmental history and clinical observation help distinguish autism from ADHD, social anxiety, language disorders, OCD, and intellectual disability, which can also co-occur.',
    familyGuide: {
      whatToSay: [
        'Use clear, literal language and respect preferred communication methods and sensory boundaries.',
        'Build around genuine strengths and predictable transition warnings.'
      ],
      whatNotToSay: [
        'Avoid forcing eye contact or punishing harmless self-regulatory movements (stimming).',
        'Avoid assuming lack of empathy simply because social expression looks different.'
      ]
    },
    whenToDoctor: 'Seek developmental or psychiatric evaluation for delayed speech, loss of acquired skills, severe sensory distress, or coexisting anxiety and school/work strain.',
    faqs: [
      {
        q: 'Can autism be recognized for the first time in adulthood?',
        a: 'Yes. Many adults—especially those who learned to camouflage social differences—are diagnosed later in life when life demands outpace coping strategies.'
      },
      {
        q: 'Do vaccines cause autism?',
        a: 'No. Large-scale, replicated epidemiological studies worldwide show no link between childhood vaccines and autism.'
      }
    ]
  },
  childhood_adhd: {
    name: 'Childhood ADHD',
    shortTag: 'ADHD in Children',
    seoHeading: 'ADHD in Children',
    warmIntro: 'Attention-deficit/hyperactivity disorder (ADHD) is a neurodevelopmental condition involving persistent, age-inappropriate patterns of inattention, hyperactivity, or impulsivity.',
    whatIs: 'Symptoms appear before age 12 across multiple settings (such as home and school) and interfere with learning, peer relationships, or daily organization.',
    whatIsNot: 'ADHD is not laziness, defiance, or bad parenting; equally, high energy alone without multi-setting functional impairment does not establish ADHD.',
    symptomsEmotions: [
      'Low frustration tolerance, quick discouragement with lengthy tasks, and rejection sensitivity'
    ],
    symptomsBody: [
      'Constant fidgeting, difficulty staying seated, running or climbing excessively, and interrupting'
    ],
    symptomsMind: [
      'Losing school supplies, skipping instructions, distractibility, and blurting out answers or acting without pausing'
    ],
    causes: [
      'Contributing Factors: High heritability and neurodevelopmental executive-network differences underlie ADHD; parenting style does not cause it.'
    ],
    treatments: {
      therapy: 'Psychoeducation, evidence-based parent behavioural training, and classroom accommodations form the cornerstone, especially in younger children.',
      meds: 'Age-appropriate stimulant or non-stimulant medication may be considered by specialists for persistent moderate-to-severe impairment.',
      lifestyle: 'Visual checklists, breaking homework into short timed blocks, regular sleep, and daily physical activity improve self-regulation.'
    },
    differentialDiagnosis: 'Evaluate sleep disorders, hearing/vision issues, specific learning disorders, childhood anxiety, trauma, and autism spectrum differences.',
    familyGuide: {
      whatToSay: [
        'Give one clear instruction at a time, maintain predictable routines, and reinforce immediate effort.',
        'Coordinate classroom accommodations calmly with teachers.'
      ],
      whatNotToSay: [
        'Avoid labelling the child as "lazy" or relying on harsh punishment.',
        'Avoid endless verbal lectures when attention has already faded.'
      ]
    },
    whenToDoctor: 'Seek specialist assessment when attention, impulsivity, or activity levels consistently impair school progress, home life, or peer friendships.',
    faqs: [
      {
        q: 'Does every energetic child have ADHD?',
        a: 'No. Diagnosis requires developmentally disproportionate symptoms present across multiple settings that meaningfully impair functioning.'
      },
      {
        q: 'Does ADHD always involve hyperactivity?',
        a: 'No. Predominantly inattentive ADHD presents quietly with daydreaming, disorganization, and forgetfulness rather than disruptive movement.'
      }
    ]
  },
  tourette_tic: {
    name: 'Tourette Syndrome & Tic Disorders',
    shortTag: 'Tourette & Tics',
    seoHeading: 'Tourette Syndrome and Tic Disorders',
    warmIntro: 'Tics are sudden, rapid, recurrent motor movements or vocalizations. Tourette syndrome involves childhood-onset motor and vocal tics persisting for more than one year.',
    whatIs: 'A neurodevelopmental tic spectrum whose specific movements, sounds, and intensity naturally wax and wane over months, often rising briefly with stress or excitement.',
    whatIsNot: 'Tics are not intentional "bad habits", and Tourette syndrome rarely involves involuntary swearing (coprolalia), which occurs in only a minority of cases.',
    symptomsEmotions: [
      'Uncomfortable premonitory bodily urge preceding tics, or social embarrassment around peers'
    ],
    symptomsBody: [
      'Motor tics such as blinking, facial grimacing, head jerks, or shoulder shrugging',
      'Vocal tics such as throat clearing, sniffing, coughing, or brief words'
    ],
    symptomsMind: [
      'Mental fatigue from temporarily suppressing tics at school or work',
      'Frequent co-occurrence with ADHD or obsessive-compulsive symptoms requiring broader screening'
    ],
    causes: [
      'Contributing Factors: Genetic susceptibility and cortico-striato-thalamo-cortical neurodevelopmental pathways are implicated; stress, fatigue, and illness can temporarily amplify tics.'
    ],
    treatments: {
      therapy: 'Psychoeducation and reassurance suffice for mild tics; Comprehensive Behavioral Intervention for Tics (CBIT) is an established first-line therapy for impairing tics.',
      meds: 'Specialist-prescribed medication may be considered when tics cause physical pain, self-injury, or marked functional impairment.',
      lifestyle: 'Adequate sleep, reducing overt focus on tics at home, and educating teachers to prevent teasing help keep fluctuations manageable.'
    },
    differentialDiagnosis: 'Differentiate from developmental motor stereotypies, OCD compulsions, allergic throat clearing, drug-induced dyskinesias, and other neurological movement disorders.',
    familyGuide: {
      whatToSay: [
        'Stay calm, avoid drawing constant attention to tics, and educate school staff to prevent bullying.',
        'Offer CBIT or specialist review if tics cause discomfort or social distress.'
      ],
      whatNotToSay: [
        'Avoid scolding or commanding a child to "just stop moving" (which heightens stress and tics).',
        'Avoid staring closely or counting every tic aloud.'
      ]
    },
    whenToDoctor: 'Seek assessment if tics persist beyond a year, cause neck/muscle pain or physical injury, or co-occur with impairing ADHD or OCD symptoms.',
    faqs: [
      {
        q: 'Does everyone with Tourette syndrome swear involuntarily?',
        a: 'No. Coprolalia occurs in only a small minority of people with Tourette syndrome.'
      },
      {
        q: 'Do childhood tics often improve later in life?',
        a: 'Yes. In many individuals, tic severity peaks in late childhood and declines substantially during late adolescence and early adulthood.'
      }
    ]
  },
  excoriation: {
    name: 'Excoriation (Skin-Picking) Disorder',
    shortTag: 'Skin-Picking Disorder',
    seoHeading: 'What Is Skin-Picking Disorder?',
    warmIntro: 'Excoriation disorder involves recurrent skin picking causing visible tissue damage despite repeated efforts to stop.',
    whatIs: 'A body-focused repetitive disorder in which picking at scabs, blemishes, or healthy skin leads to wounds, scarring, or distress and functional impairment.',
    whatIsNot: 'Excoriation disorder is not casual grooming or mere "nervous fidgeting", and differs from picking driven solely by perceived appearance defects in BDD or deliberate self-harm.',
    symptomsEmotions: [
      'Shame, hiding skin lesions, and relief-followed-by-regret cycles around picking episodes'
    ],
    symptomsBody: [
      'Picking at face, arms, cuticles, or torso causing open sores, scarring, or secondary skin infection'
    ],
    symptomsMind: [
      'Repeated unsuccessful attempts to stop and sensory scanning for uneven skin textures'
    ],
    causes: [
      'Contributing Factors: Habit conditioning, tactile or visual skin triggers, stress/boredom regulation, and individual vulnerability interact.'
    ],
    treatments: {
      therapy: 'Behavioural therapy incorporating habit reversal training (HRT), stimulus control, and acceptance-based techniques.',
      meds: 'Appropriate dermatological wound care is essential; targeted pharmacotherapy may be considered by a clinician when behavioural therapy alone is insufficient.',
      lifestyle: 'Keeping nails trimmed, limiting mirror inspection time, covering healing scabs with protective dressings, and using fidget tools occupy hands safely.'
    },
    differentialDiagnosis: 'Evaluate primary dermatological conditions, scabies, systemic pruritus, substance-induced formication, BDD, OCD, and non-suicidal self-injury.',
    familyGuide: {
      whatToSay: [
        'Encourage awareness of trigger times and support gentle wound care.',
        'Treat the behaviour as an automatic habit loop rather than stubbornness.'
      ],
      whatNotToSay: [
        'Avoid shaming remarks about scars or constantly pointing out picking hands.',
        'Avoid harsh commands that heighten tension and urge intensity.'
      ]
    },
    whenToDoctor: 'Seek care for persistent wounds, social avoidance, or distress. Spreading redness, warmth, pus, or fever indicates infection requiring prompt medical review.',
    faqs: [
      {
        q: 'Is skin-picking disorder the same as OCD?',
        a: 'It is grouped within obsessive-compulsive and related disorders, yet differs from classic OCD because it is usually not driven by intrusive harm obsessions.'
      },
      {
        q: 'Can habit reversal therapy help even after years of picking?',
        a: 'Yes. Identifying cues and practising competing physical responses can substantially reduce picking frequency.'
      }
    ]
  },
  binge_eating: {
    name: 'Binge Eating Disorder',
    shortTag: 'Binge Eating Disorder',
    seoHeading: 'What Is Binge Eating Disorder?',
    warmIntro: 'Binge eating disorder involves recurrent episodes of eating unusually large quantities of food with a clear sense of loss of control and marked distress.',
    whatIs: 'Recurring binge episodes (typically accompanied by rapid eating, eating past fullness, or eating in secret) without regular compensatory purging, fasting, or excessive exercise.',
    whatIsNot: 'Unlike bulimia nervosa, binge eating disorder lacks regular compensatory behaviours, and occasional celebratory overeating does not constitute the disorder.',
    symptomsEmotions: [
      'Intense guilt, self-disgust, shame, and distress following binge episodes'
    ],
    symptomsBody: [
      'Eating until uncomfortably full, gastrointestinal discomfort, and fatigue'
    ],
    symptomsMind: [
      'Feeling unable to stop once eating starts, eating rapidly or when not physically hungry, and hiding food intake'
    ],
    causes: [
      'Contributing Factors: Genetic predisposition, rigid dietary restriction cycles, emotion-regulation difficulties, and weight stigma interact.'
    ],
    treatments: {
      therapy: 'Eating-disorder-focused CBT or guided self-help CBT is an established first-line psychological intervention.',
      meds: 'Selected medications may be considered as adjuncts in appropriate adults, but should not replace structured psychological care or nutritional stabilization.',
      lifestyle: 'Establishing regular, balanced meals rather than strict crash dieting—along with non-food emotion-coping strategies—helps break the restrict-binge cycle.'
    },
    differentialDiagnosis: 'Distinguish from bulimia nervosa, anorexia nervosa binge-eating/purging type, atypical depression hyperphagia, and medical causes of appetite change.',
    suicideRiskNotice: 'Severe hopelessness, depression, or thoughts of self-harm co-occurring with eating distress require timely professional support.',
    familyGuide: {
      whatToSay: [
        'Encourage consistent, non-restrictive meal rhythms and respectful communication.',
        'Support evidence-based eating disorder treatment rather than diet programs.'
      ],
      whatNotToSay: [
        'Avoid policing plates, commenting on body weight, or advocating restrictive crash diets.',
        'Avoid shaming someone about hidden food.'
      ]
    },
    whenToDoctor: 'Seek professional evaluation when loss-of-control eating episodes recur weekly or cause significant psychological distress or medical complications.',
    faqs: [
      {
        q: 'Does binge eating disorder occur only in people with obesity?',
        a: 'No. Binge eating disorder affects people across all body weights and shapes.'
      },
      {
        q: 'Does strict dieting cure binge eating?',
        a: 'No. Rigid food restriction often intensifies biological hunger and psychological deprivation, worsening subsequent binge episodes.'
      }
    ]
  },
  postpartum_psychosis: {
    name: 'Postpartum Psychosis',
    shortTag: 'Postpartum Psychosis',
    seoHeading: 'What Is Postpartum Psychosis?',
    warmIntro: 'Postpartum psychosis is a severe psychiatric emergency that most often develops rapidly during the first days to weeks after childbirth.',
    whatIs: 'An acute, fast-evolving disturbance in mood, sleep, perception, and reality testing after delivery requiring immediate specialist psychiatric care.',
    whatIsNot: 'Postpartum psychosis is not ordinary baby blues or simple sleep exhaustion; waiting for it to pass at home is unsafe and requires urgent medical assessment.',
    symptomsEmotions: [
      'Rapid swings into mania, intense irritability, elation, severe depression, or bewilderment'
    ],
    symptomsBody: [
      'Marked sleeplessness or seeming loss of need for sleep, pacing, agitation, or sudden withdrawal'
    ],
    symptomsMind: [
      'Confusion, disorientation, fixed unfounded beliefs (delusions), and hallucinations'
    ],
    causes: [
      'Risk Factors: Prior postpartum psychosis, bipolar disorder, or schizoaffective disorder strongly elevates risk, though first episodes can also arise without prior psychiatric history.'
    ],
    treatments: {
      therapy: 'Immediate emergency psychiatric evaluation and typically inpatient or mother-baby specialist care to ensure safety.',
      meds: 'Antipsychotics, mood stabilizers, and in severe emergencies ECT may be used urgently; with prompt care, prognosis for full recovery is generally good.',
      lifestyle: 'Once acute symptoms stabilize, protecting uninterrupted sleep, maintaining specialist follow-up, and planning preventive care before future pregnancies are vital.'
    },
    differentialDiagnosis: 'Urgently screen for postpartum medical emergencies causing delirium—such as infection/sepsis, eclampsia, thyroid storm, severe anaemia, or medication/substance effects—alongside postpartum depression.',
    suicideRiskNotice: 'Suspected postpartum psychosis is a medical emergency. Ensure the mother is not left alone, arrange safe infant care, and seek immediate emergency services.',
    familyGuide: {
      whatToSay: [
        'Stay continuously with the mother, ensure another trusted adult cares for the baby, and seek emergency medical help immediately.',
        'Speak calmly and focus on immediate physical safety and getting to hospital care.'
      ],
      whatNotToSay: [
        'Avoid arguing over delusional beliefs or dismissing sudden sleepless confusion as normal fatigue.',
        'Never leave the mother alone with the baby while acute psychotic or confused symptoms are present.'
      ]
    },
    whenToDoctor: 'Any sudden sleeplessness, confusion, bizarre beliefs, hallucinations, or dramatic behavioural shift after childbirth requires immediate emergency assessment.',
    faqs: [
      {
        q: 'Is postpartum psychosis the same as postpartum depression?',
        a: 'No. Postpartum psychosis involves acute impairment in reality testing, sleep, and thought organization, making it an immediate psychiatric emergency.'
      },
      {
        q: 'Can people recover fully from postpartum psychosis?',
        a: 'Yes. Although it is a severe emergency, prompt hospital treatment and appropriate medication generally lead to substantial or full recovery.'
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
    truth: 'Antidepressants and mood stabilizers do not cause craving-driven substance addiction or alter your core identity. However, prolonged use produces physiological receptor adaptation, so stopping abruptly can trigger real discontinuation symptoms.',
    doctorNote: 'Discomfort upon stopping reflects physiological discontinuation adaptation—not substance addiction—and is minimized with gradual, clinician-guided (often hyperbolic) tapering.',
    source: 'Psychiatric Association of Turkey (PAT) & Maudsley Deprescribing Guidelines'
  },
  {
    id: 2,
    category: 'Hastalıklar & Tanı',
    myth: '"Depression or anxiety is not a real illness—just use willpower or take a vacation."',
    truth: 'Depression and anxiety are not a simplistic "chemical imbalance"—they are multifactorial biopsychosocial conditions involving genetics, stress-response (HPA) regulation, neuroplasticity, brain networks, and life stressors.',
    doctorNote: 'Seeking evidence-based help is an informed health decision—not weakness.',
    source: 'WHO World Mental Health Report & APA Guidelines'
  },
  {
    id: 3,
    category: 'İlaçlar',
    myth: '"The day I feel good again, I should stop my medication right away."',
    truth: 'Feeling better shows treatment is helping, yet stopping immediately elevates relapse risk. For a first depressive episode, guidelines (NICE NG222, PAT, CANMAT) recommend continuing maintenance therapy for at least 6 months (commonly 6–9 months) after remission before considering a taper.',
    doctorNote: 'Always plan dose reductions collaboratively with your prescribing clinician.',
    source: 'NICE NG222, PAT Depression Guidelines & CANMAT Guidelines'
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
    truth: 'Treatment aims to relieve debilitating despair, not flatten joy. While a subset of patients experience emotional blunting—especially at higher SSRI doses—it often improves with dose adjustment or switching mechanisms under clinician guidance.',
    doctorNote: 'Tell your clinician promptly if you feel emotionally blunted so therapy can be tailored individually.',
    source: 'British Association for Psychopharmacology (BAP) Guidelines'
  },
  {
    id: 7,
    category: 'İlaçlar',
    myth: '"Once you start psychiatric medication, you are stuck on it for life."',
    truth: 'For many first-episode depressive and anxiety conditions, treatment is time-limited (commonly 6–9 months post-remission, or ~6–12 months overall) and may be gradually tapered with medical review; longer preventive care applies when relapse risk is high or in chronic conditions like bipolar disorder or schizophrenia.',
    doctorNote: 'Duration is individualized to diagnosis, episode history, and sustained recovery.',
    source: 'NICE NG222 & International Clinical Guidelines'
  },
  {
    id: 8,
    category: 'Terapi & Destek',
    myth: '"Psychotherapy is just venting—talking cannot affect brain functioning."',
    truth: 'Neuroimaging studies observe measurable functional connectivity shifts in prefrontal-limbic circuits alongside CBT and EMDR, although therapy mechanisms differ from pharmacotherapy and severity guides standalone vs. combined treatment.',
    doctorNote: 'In mild-to-moderate illness, evidence-based therapy is a primary first-line option; severe illness often benefits most from combined care.',
    source: 'APA Division 12 & Lancet Psychiatry'
  },
  {
    id: 9,
    category: 'Hastalıklar & Tanı',
    myth: '"Children cannot have ADHD or depression—it is just lack of discipline."',
    truth: 'ADHD shows high population-level heritability (~70–80% variance across twin studies), reflecting neurodevelopmental differences in executive attention networks alongside environmental factors—never individual genetic determinism or deliberate misbehavior.',
    doctorNote: 'Early diagnosis and structured support protect a child’s self-esteem and growth.',
    source: 'AACAP Practice Parameters & Child Psychiatry Consensus'
  },
  {
    id: 10,
    category: 'Toplum & Ön Yargı',
    myth: '"Someone diagnosed with bipolar disorder or schizophrenia can never work or marry."',
    truth: 'With modern preventive pharmacotherapy and psychosocial care, many individuals complete education, pursue fulfilling careers, and sustain strong relationships.',
    doctorNote: 'A psychiatric diagnosis neither equals violence nor guarantees zero risk across any clinical group; risk concentrates around untreated substance misuse and acute crises, and consistent treatment substantially lowers risk.',
    source: 'WHO Mental Health Action Plan & APA Guidelines'
  },
  {
    id: 11,
    category: 'Toplum & Ön Yargı',
    myth: '"Mental illness only affects fragile people."',
    truth: 'Mental health conditions arise from intersecting genetics, neurobiology, stress-regulation systems, and life load—affecting people across every profession and background.',
    doctorNote: 'Recognizing symptoms and asking for help takes genuine courage.',
    source: 'Harvard Health Publishing'
  },
  {
    id: 12,
    category: 'İlaçlar',
    myth: '"Herbal teas and natural supplements have zero side effects and beat prescriptions."',
    truth: '"Natural" does not mean harmless—St. John’s Wort strongly induces CYP3A4 and P-glycoprotein (reducing levels of birth control pills, anticoagulants, and other drugs) and can trigger serotonin toxicity with SSRIs/SNRIs. Always disclose supplements to your doctor.',
    doctorNote: 'Prescribed treatments undergo rigorous dosing and safety verification.',
    source: 'U.S. FDA & EMA Herbal Safety Guidance'
  }
];

export const ENGLISH_MEDICATION_FAQS: { q: string; a: string }[] = [
  {
    q: 'Are antidepressants addictive?',
    a: 'No. Antidepressants, antipsychotics, and mood stabilizers do not cause cravings or euphoria-driven substance addiction. However, physiological receptor adaptation occurs, so stopping abruptly can cause discontinuation symptoms; gradual clinician-guided (often hyperbolic) tapering minimizes this.'
  },
  {
    q: 'How long does it take for psychiatric medications to work?',
    a: 'Sleep aids and stimulants work rapidly (hours to same day), whereas antidepressants typically require 2 to 6 weeks for full mood and anxiety improvement. Mild early side effects often settle within the first 1–2 weeks.'
  },
  {
    q: 'Can antidepressants cause emotional blunting?',
    a: 'A subset of patients—particularly on higher SSRI doses—report feeling emotionally dulled. This often improves with dose adjustment or switching mechanisms under your clinician’s guidance.'
  },
  {
    q: 'What should I do if I miss a dose?',
    a: 'Follow medication-specific instructions: for most daily medicines, take when remembered unless near the next dose (then skip), and NEVER double up. Crucial restart warning: after >48 hours off clozapine or ~5 days off lamotrigine, never resume full dose blindly—contact your clinician first.'
  },
  {
    q: 'What if I experience sexual side effects?',
    a: 'Decreased libido or delayed orgasm with SSRIs/SNRIs is common and improves in most patients with dose adjustment, switching, or stopping; however, rare persistent sexual symptoms after discontinuation (PSSD) have been reported, warranting informed consent and discussion with your clinician rather than abrupt self-cessation.'
  },
  {
    q: 'How long does medication treatment usually last?',
    a: 'Duration depends on diagnosis and recurrence risk. For a first depressive or panic episode, maintenance typically continues for at least 6 months (commonly 6–9 months) after full remission; recurrent episodes or bipolar/psychotic disorders usually warrant longer preventive care.'
  },
  {
    q: 'How is psychiatric medication safely discontinued?',
    a: 'Never stop abruptly without medical input. Gradual tapering (often hyperbolic over weeks or months) under clinician guidance reduces withdrawal symptoms and supports relapse monitoring.'
  },
  {
    q: 'Do all psychiatric medications cause weight gain?',
    a: 'No—risk varies substantially by agent. While some drugs heighten appetite or metabolic risk, others carry relatively lower weight-gain risk ("weight-neutral"), though individual weight changes still vary and zero weight shift cannot be guaranteed.'
  },
  {
    q: 'Can I drink alcohol while taking psychiatric medication?',
    a: 'Alcohol is a central nervous system depressant that worsens sleep, rebound anxiety, sedation, and liver metabolism interactions. Avoiding alcohol during treatment is strongly recommended.'
  },
  {
    q: 'For mild-to-moderate illness, is therapy or medication better?',
    a: 'In mild-to-moderate depression and anxiety, evidence-based CBT is a primary first-line option that offers durable relapse protection. Severe depression, bipolar disorder, or psychosis generally require medication alongside psychosocial support, tailored to clinical severity and preference.'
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
  'Atipik Antipsikotik (2. Kuşak)': 'Atypical Antipsychotic (2nd Gen)',
  'Atipik Antipsikotik (3. Kuşak / Parsiyel Agonist)': 'Atypical Antipsychotic (3rd Gen / Partial Agonist)',
  'Atipik Antipsikotik (Muskarinik M1/M4 Agonisti)': 'Atypical Antipsychotic (Muscarinic M1/M4 Agonist)',
  'Atipik Antipsikotik (Selektif 5-HT2A Ters Agonisti)': 'Atypical Antipsychotic (Selective 5-HT2A Inverse Agonist)',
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
  asex: 'ASEX',
  hado: 'HADS',
  mmse: 'MMSE',
  cybocs: 'CY-BOCS',
  dbgc: 'DDIS',
  yso_kf3: 'YSQ-S3',
  bcsl: 'BCSL',
  pbq_kf: 'PBQ-SF',
  dusunce_ozellikleri: 'TAF'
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

export function getEnglishSymptomSeo(sym: CommonSymptomTerm): { title: string; description: string } {
  const localized = getLocalizedSymptom(sym, 'en');
  return {
    title: localized.seoTitle,
    description: localized.seoDescription
  };
}

export function getEnglishSymptomView(sym: CommonSymptomTerm): EnglishSymptomDetail {
  const localized = getLocalizedSymptom(sym, 'en');
  const categoryEn = ENGLISH_AZ_CATEGORIES[sym.category] || sym.category;
  const entryTypeEn = ENGLISH_ENTRY_TYPE_LABELS[sym.entryType] || sym.entryType;

  return {
    label: localized.label,
    medicalTerm: sym.englishTerm,
    categoryEn,
    entryTypeEn,
    shortAnswer: localized.shortAnswer,
    keySignsTitle: 'Core Clinical & Everyday Features',
    comparisonTitle: 'Differential Clinical Comparison',
    evaluationTitle: 'Clinical & Medical Workup',
    seekHelpTitle: 'When to Seek Medical Evaluation',
    emergencyTitle: 'Urgent Safety Signs (Local Emergency Services / ER)'
  };
}

export function getEnglishDisorderSeo(id: string, fallbackName: string): { title: string; patientTitle: string; desc: string } {
  const mapped = ENGLISH_DISORDER_NAMES[id];
  const cleanName = mapped ? mapped.name : fallbackName;
  const cat = mapped ? mapped.category : 'Psychiatry';
  const withCat = `${cleanName} (${cat}): DSM-5-TR/ICD-11 criteria, differential diagnosis & first-line treatment.`;
  const withoutCat = `${cleanName}: DSM-5-TR & ICD-11 diagnostic criteria, differential diagnosis and treatment.`;
  const compact = `${cleanName}: DSM-5-TR/ICD-11 criteria, differential diagnosis & clinical care.`;
  const rawDesc = withCat.length <= 225 ? withCat : withoutCat.length <= 225 ? withoutCat : compact;
  return {
    title: `${cleanName} (DSM-5-TR / ICD-11) Diagnosis & Treatment | TRPsikiyatri`,
    patientTitle: `${cleanName}: Symptoms, Causes & Treatment Guide | TRPsikiyatri`,
    desc: formatCleanMetaDescription(rawDesc, 225)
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

function sanitizeEnglishMedSeoText(raw: string): string {
  return String(raw || '')
    .replace(/\s+/g, ' ')
    .replace(/%(\d+(?:[–-]\d+)?)/g, '$1%')
    .replace(/\bactiand\b/gi, 'active')
    .replace(/\binactiand\b/gi, 'inactive')
    .replace(/\bleandls\b/gi, 'levels')
    .replace(/\bconandrsion\b/gi, 'conversion')
    .replace(/\bconandrted\b/gi, 'converted')
    .replace(/\bhaland\b/gi, 'halve')
    .replace(/desmethylandnlafaxine/gi, 'desmethylvenlafaxine')
    .replace(/\bMinimal hepatik metabolizma\b/gi, 'Minimal hepatic metabolism')
    .replace(/\baktif olmayan metabolitler\b/gi, 'inactive metabolites')
    .replace(/\bhidroksilasyon\b/gi, 'hydroxylation')
    .replace(/\bana metaboliti setirizindir\b/gi, 'active metabolite cetirizine')
    .replace(/\bbu nedenle daysde 2–3 kez verilir\b/gi, 'divided 2–3 times daily')
    .replace(/\bS-izomer ketamin; pik plazma 20–40 dk\b/gi, 'S-ketamine')
    .replace(/\baktif norketamin and hidroksinorketamin\b/gi, 'active norketamine and hydroxynorketamine')
    .replace(/\bamitriptilinin aktif sekonder amin metabolitidir\b/gi, 'active secondary amine metabolite of amitriptyline')
    .replace(/\bInhibitorleriyle\b/gi, 'inhibitors')
    .replace(/\bInhibitor olabilir!?\b/gi, 'inhibitor')
    .replace(/\byoluyla\b/gi, 'via')
    .replace(/\bkarbamazepin with\b/gi, 'carbamazepine')
    .replace(/\bandya\b/gi, 'or')
    .replace(/\bfluoksetin\/paroksetin\/bupropion\b/gi, 'fluoxetine/paroxetine/bupropion')
    .replace(/\bfluvoksamin\b/gi, 'fluvoxamine')
    .replace(/\bVenlafaksin:\s*/gi, 'Venlafaxine: ')
    .replace(/\bKariprazin:\s*/gi, 'Cariprazine: ')
    .replace(/Mide asidinde nordazepama hidroliz/gi, 'Gastric acid hydrolysis to nordazepam')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractDecimalSafeHalfLife(name: string, rawHalfLife: string): string {
  const sanitized = sanitizeEnglishMedSeoText(rawHalfLife);
  if (!sanitized || /[çğıöşüÇĞİÖŞÜ]/.test(sanitized)) return '';
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const withoutName = sanitized.replace(new RegExp(`^${escaped}\\s*:\\s*`, 'i'), '').trim();
  const primarySegment = withoutName
    .split(/(?<!\d)\.(?!\d)|[;(]/)[0]
    .split('·')[0]
    .replace(/\b1 hours\b/gi, '1 hour')
    .replace(/!+$/g, '')
    .trim();
  if (!primarySegment || /[çğıöşüÇĞİÖŞÜ]/.test(primarySegment)) return '';
  return primarySegment.length <= 26 ? primarySegment : '';
}

function extractOrderedCypEnzymes(metJoined: string): string[] {
  const matches = metJoined.match(/CYP(?:1A2|2A6|2B6|2C8|2C9|2C19|2D6|2E1|3A4|3A5)/gi) || [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of matches) {
    const upper = raw.toUpperCase();
    if (!seen.has(upper)) {
      seen.add(upper);
      out.push(upper);
    }
  }
  return out;
}

const ENGLISH_MED_SOURCE_CLAUSES: Record<string, string> = {
  // Category D — Antidotes, biologics, buffers, cofactors & specialized non-CYP pathways
  naloxone: 'opioid receptor reversal; 30–90 min half-life (UGT2B7 glucuronidation) and repeat monitoring for recurrent respiratory depression with longer-acting opioids',
  flumazenil: 'competitive benzodiazepine reversal; 40–80 min half-life (hepatic esterase hydrolysis), re-sedation and seizure risk monitoring',
  thiamine: 'Vitamin B1 (TPP cofactor requiring magnesium) parenteral dosing before glucose to prevent or treat Wernicke encephalopathy',
  sodium_bicarbonate: 'IV alkalinizing buffer and Na+ gradient antidote for TCA cardiotoxicity (QRS >=100 ms); pH, serum K+ and ECG monitoring',
  acetylcysteine: 'hepatic deacetylation to cysteine/glutathione precursor (~5.6h half-life); dosing, anaphylactoid safety and LFT monitoring',
  lecanemab: 'anti-amyloid IgG1 antibody cleared via proteolytic catabolism (~5–7d half-life, no CYP450 interactions); ARIA MRI and APOE monitoring',
  donanemab: 'anti-amyloid monoclonal antibody cleared via proteolytic catabolism (~12d half-life, no CYP450 interactions); ARIA MRI and infusion monitoring',
  l_methylfolate: 'active CSF one-carbon donor bypassing MTHFR/DHFR (~3–5h half-life, no CYP450 interactions); adjunctive MDD dosing and B12 exclusion',
  dantrolene: 'ryanodine receptor blocker for neuroleptic malignant syndrome (~4–8h IV half-life; hepatic 5-hydroxylation/CYP3A4), LFT and respiratory monitoring',
  disulfiram: 'irreversible ALDH inhibitor (60–120h half-life; 7–14d recovery) plus CYP2E1/CYP2C9 inhibition; ethanol-reaction, LFT and warfarin monitoring',
  sodium_oxybate: 'GHB dehydrogenase metabolism (~30–60 min half-life, non-CYP; valproate raises levels); split nocturnal dosing, respiratory and REMS monitoring',
  cyproheptadine: '5-HT2/H1 antagonist for serotonin syndrome (~8–16h half-life; hepatic glucuronidation and oxidation); dosing, sedation and anticholinergic monitoring',
  bromocriptine: 'dopamine agonist for NMS (~6–15h half-life; primary CYP3A4 metabolism); dosing, hypotension safety and strong CYP3A4 inhibitor precautions',

  // Category C — Predominantly renal / minimal hepatic metabolism
  lithium: 'unchanged renal elimination (not hepatically metabolized, 18–24h half-life); serum lithium, renal/thyroid monitoring and NSAID/thiazide/ACEi precautions',
  pregabalin: 'unchanged renal excretion (no hepatic CYP450 metabolism, 6h half-life); renal dose adjustment, sedation and respiratory-depression monitoring',
  gabapentin: 'unchanged renal excretion (no hepatic CYP450 metabolism, 5–7h half-life); renal dose adjustment, sedation and respiratory-depression monitoring',
  amisulpride: 'predominantly unchanged renal elimination (minimal hepatic metabolism, 12h half-life); renal dosing, QTc prolongation and prolactin monitoring',
  sulpiride: 'predominantly unchanged renal elimination (minimal hepatic metabolism, 6–8h half-life); renal dosing, prolactin and QTc safety monitoring',
  paliperidone: 'minimal hepatic metabolism (~59% unchanged renal excretion; minor CYP2D6/3A4, 23h oral half-life); renal dosing, metabolic and prolactin monitoring',
  paliperidone_lai_1m: 'minimal hepatic metabolism (~59% unchanged renal excretion, 25–49d half-life); deltoid initiation, renal adjustment and metabolic/prolactin monitoring',
  paliperidone_lai_3m: 'minimal hepatic metabolism with unchanged renal excretion (84–139d half-life); prior PP1M stabilization, injection intervals and metabolic monitoring',
  acamprosate: 'no hepatic metabolism (unchanged renal excretion, 20–33h half-life; safe in liver disease); renal dose adjustment and abstinence monitoring',
  varenicline: 'minimal hepatic metabolism (~92% unchanged renal excretion, no CYP450 interactions, 24h half-life); renal dosing and nausea/neuropsychiatric monitoring',
  memantine: 'minimal hepatic metabolism with predominantly renal clearance (60–80h half-life); renal dose adjustment in severe impairment and tolerability monitoring',
  solriamfetol: 'minimal hepatic metabolism (~95% unchanged renal excretion, ~7.1h half-life, zero CYP450 induction); renal adjustment, BP and heart-rate monitoring',
  amantadine: '>90% unchanged renal excretion (10–17h half-life); renal dose adjustment, anticholinergic/CNS effects and abrupt-withdrawal monitoring',
  pramipexole: '>90% unchanged renal tubular secretion (minimal CYP metabolism, 8–12h half-life); renal dosing, impulse-control and orthostatic monitoring',
  cytisine: 'unchanged renal excretion (~4.8h half-life, zero CYP450 drug interactions); 25-day taper dosing, renal precautions and cessation monitoring',
  topiramate: 'predominantly unchanged renal excretion (~70%, 21h half-life) plus weak CYP3A4 induction >=200 mg/day; contraceptive, acidosis and pregnancy precautions',
  desvenlafaxine: 'UGT glucuronidation and ~45% unchanged renal excretion (CYP2D6-independent, 11h half-life); renal adjustment, BP and taper monitoring',
  milnacipran: '~50–60% unchanged renal excretion and carbamoyl glucuronidation (minimal CYP450 interactions, 6–8h half-life); renal dosing, BP and heart-rate monitoring',

  // Category B — UGT / glucuronidation / esterase / non-CYP hepatic pathways
  lamotrigine: 'UGT1A4 glucuronidation (25–33h half-life); slow titration, valproate/carbamazepine UGT interactions and SJS/TEN rash precautions',
  valproate: 'UGT glucuronidation, beta-oxidation and CYP2C9 (inhibits lamotrigine UGT clearance); LFTs, ammonia, platelets and pregnancy-prevention precautions',
  lorazepam: 'direct UGT glucuronidation (CYP-independent, 10–20h half-life; liver-sparing LOT agent); sedation, dependence and taper monitoring',
  oxazepam: 'direct UGT glucuronidation (CYP-independent, 5–15h half-life; liver-sparing LOT agent); sedation, dependence and withdrawal monitoring',
  temazepam: 'UGT2B7 direct glucuronidation (CYP-independent, 8–15h half-life, no active metabolites); next-day sedation and dependence monitoring',
  oxcarbazepine: 'hepatic cytosolic reduction and UGT glucuronidation (8–10h half-life; weak CYP3A4 inducer/CYP2C19 inhibitor); sodium/hyponatremia and HLA-B*1502 monitoring',
  rivastigmine: 'target cholinesterase hydrolysis (CYP450-independent, minimal drug interactions); oral/patch titration, GI tolerability and bradycardia monitoring',
  methylphenidate: 'CES1A1 esterase hydrolysis to ritalinic acid (minimal CYP450 metabolism); formulation kinetics, BP/HR and pediatric growth monitoring',
  dexmethylphenidate: 'CES1A1 de-esterification (minimal CYP450 metabolism, ~2.2–3h IR half-life); XR kinetics, blood pressure, heart rate and growth monitoring',
  lisdexamfetamine: 'CYP450-independent erythrocyte hydrolysis to active d-amphetamine (CYP2D6/renal pH clearance); BP/HR, appetite and pediatric growth monitoring',
  naltrexone: 'hepatic cytosolic dihydrodiol dehydrogenase (CYP450-independent, 4h oral/13h 6-beta-naltrexol); opioid-free verification and LFT monitoring',
  brexanolone: 'extrahepatic keto-reduction, glucuronidation and sulfation (CYP-independent, ~9h half-life); 60h IV protocol and REMS sedation/hypoxia monitoring',
  liothyronine: 'hepatic deiodination and glucuronidation (non-CYP, ~1–2.5d half-life); T3 dosing, cardiac arrhythmia and TSH suppression monitoring',
  levothyroxine: 'peripheral T4-to-T3 deiodination (~6–7d half-life; carbamazepine/phenytoin/sertraline may raise dose needs); TSH and cardiac monitoring',
  tianeptine: 'hepatic beta-oxidation and N-demethylation (minimal CYP450 dependence, 2.5–3h half-life); TID dosing, hepatotoxicity and misuse precautions',
  asenapine: 'direct UGT1A4 glucuronidation and CYP1A2 (24h half-life; fluvoxamine raises levels); sublingual administration, EPS and metabolic monitoring',
  olanzapine: 'UGT1A4 glucuronidation and CYP1A2 (smoking/fluvoxamine alter levels, 21–54h half-life); weight, glucose, lipid and sedation monitoring',
  olanzapine_lai: 'UGT1A4 glucuronidation and CYP1A2 (~30d half-life; smoking lowers levels); 3h post-injection PDSS observation and metabolic monitoring',
  olanzapine_samidorphan: 'CYP1A2/UGT1A4 (olanzapine) and CYP3A4 (samidorphan) clearance; opioid-free initiation, metabolic weight/glucose/lipid and sedation monitoring',
  viloxazine: 'CYP2D6/UGT1A9/2B15 metabolism (~7h half-life) and strong CYP1A2 inhibition (raises clozapine/duloxetine/melatonin); BP/HR and suicidality monitoring',
  buprenorphine: 'CYP3A4 and UGT1A1/1A3 metabolism (24–42h sublingual half-life); precipitated-withdrawal precautions, CNS depressant interactions and LFTs',
  trifluoperazine: 'hepatic glucuronidation and CYP1A2/CYP2D6 metabolism (12–24h half-life); dosing, EPS/tardive dyskinesia and metabolic monitoring',
  fluphenazine: 'CYP2D6 and UGT metabolism (15h oral; 7–10d decanoate half-life; CYP2D6 inhibitors raise levels); EPS and tardive dyskinesia monitoring',
  zaleplon: 'primary aldehyde oxidase and minor CYP3A4 metabolism (~1h ultra-short half-life); dosing, complex sleep behaviors and dependence monitoring',
  ziprasidone: 'aldehyde oxidase (~2/3) and CYP3A4 (~1/3) metabolism (7h oral half-life); >=500 kcal meal absorption, QTc and electrolyte monitoring',
  clonidine: '~50% hepatic (minor CYP2D6) and ~50% unchanged renal excretion (12–16h half-life); BP/bradycardia and rebound-hypertension taper monitoring',
  xanomeline_trospium: 'CYP2D6/FMO (xanomeline ~5h) and unchanged renal tubular secretion (trospium ~6h); fasted dosing, GI/anticholinergic and renal/LFT monitoring',

  // Category A high-nuance agents (critical interaction / metabolite safety)
  clozapine: 'CYP1A2 (primary; smoking/fluvoxamine alter levels) and CYP3A4/CYP2D6 metabolism; ANC, myocarditis, ileus and plasma-level monitoring',
  carbamazepine: 'strong CYP3A4, CYP2C9, CYP1A2 and UGT inducer with autoinduction; HLA-B*1502 screening, CBC/sodium and drug-interaction monitoring',
  fluvoxamine: 'CYP1A2/CYP2D6 metabolism and strong CYP1A2/CYP2C19 inhibition (raises clozapine/melatonin/ramelteon); dosing and interaction monitoring',
  fluoxetine: 'CYP2D6/CYP2C9 metabolism and strong CYP2D6 inhibition (norfluoxetine half-life 7–15 days); washout and drug-interaction monitoring',
  paroxetine: 'CYP2D6 metabolism and strong CYP2D6 inhibition (21h half-life); anticholinergic load, pregnancy caution and discontinuation monitoring',
  bupropion: 'CYP2B6 metabolism (21h half-life) and strong CYP2D6 inhibition; dose-dependent seizure threshold and drug-interaction monitoring',
  thioridazine: 'CYP2D6 metabolism (21–24h half-life; contraindicated with CYP2D6 inhibitors or poor metabolizers due to QTc arrhythmia risk); ECG monitoring',
  methadone: 'CYP3A4, CYP2B6 and CYP2C19 metabolism (wide 8–59h half-life); QTc prolongation, respiratory depression and drug-interaction monitoring',
  clorazepate: 'gastric hydrolysis to active nordazepam (40–100+h half-life) with CYP3A4/CYP2C19 clearance; dosing, sedation and dependence monitoring',
  nicotine_replacement: 'CYP2A6 metabolism (~2h half-life; pure NRT does not induce CYP1A2 unlike tobacco smoke PAHs); dosing and cardiovascular monitoring',
  dextromethorphan_bupropion: 'CYP2D6 (intentionally inhibited by bupropion) and CYP2B6 metabolism (~22h half-life); seizure threshold, BP and interaction monitoring',
  dextromethorphan_quinidine: 'CYP2D6 (blocked by low-dose quinidine) and CYP3A4 metabolism (~13h half-life); QTc prolongation and drug-interaction monitoring',
  modafinil: 'CYP3A4 substrate/inducer (reduces hormonal contraception) and CYP2C19 inhibitor (12–15h half-life); rash and cardiovascular monitoring',
  armodafinil: 'hepatic hydrolysis and CYP3A4 induction (reduces hormonal contraception) plus CYP2C19 inhibition (~15h half-life); rash and BP monitoring',
  pitolisant: 'CYP2D6 (major) and CYP3A4 metabolism plus CYP3A4 induction (10–20h half-life; reduces hormonal contraception); QTc and dosing monitoring',
  riluzole: 'CYP1A2 (primary; fluvoxamine raises levels) and glucuronidation (~12h half-life); dosing, LFT/transaminase and neutropenia monitoring',
  esketamine: 'CYP2B6 and CYP3A4 metabolism to noresketamine (7–12h half-life); REMS blood-pressure, dissociation and sedation monitoring',
  racemic_ketamine: 'CYP2B6, CYP3A4 and CYP2C9 metabolism to active norketamine (2.5–3h half-life); hemodynamic, dissociation and bladder-safety monitoring',
  clobazam: 'CYP3A4 and CYP2C19 metabolism (active N-desmethylclobazam 71–82h; CBD/fluvoxamine raise levels); sedation and taper monitoring',
  medazepam: 'CYP3A4 and CYP2C19 prodrug conversion to diazepam/nordazepam (36–200h active metabolite half-life); accumulation and sedation monitoring',
  flurazepam: 'CYP3A4/hepatic oxidation to active N-desalkylflurazepam (47–100+h half-life); next-day sedation, falls and elderly accumulation risk',
  chlordiazepoxide: 'CYP3A4/hepatic oxidation to long-acting metabolites (36–200+h duration); hepatic accumulation, sedation and withdrawal monitoring',

  // Category E — Hepatic oxidation/hydroxylation/MAO without single dominant CYP isoform in monograph (flagged for clinical review)
  biperiden: 'hepatic hydroxylation (18–24h half-life); anticholinergic dosing, cognitive/urinary side effects and narrow-angle glaucoma precautions',
  trihexyphenidyl: 'hepatic hydroxylation (6–10h half-life); anticholinergic dosing, delirium/urinary retention precautions and narrow-angle glaucoma screening',
  benztropine: 'hepatic metabolism (~12–24h half-life); anticholinergic dosing, synergistic anticholinergic toxicity precautions and glaucoma screening',
  prazosin: 'extensive hepatic metabolism (2–3h half-life); low-dose initiation, first-dose orthostatic hypotension and blood-pressure monitoring',
  molindone: 'extensive hepatic metabolism (~1.5–2h half-life); dosing, EPS/tardive dyskinesia and metabolic/prolactin monitoring',
  tranylcypromine: 'hepatic metabolism and irreversible MAO-A/MAO-B inhibition (~2.5h half-life; 14d recovery); tyramine diet, washout and BP monitoring',
  phenelzine: 'acetylation and MAO oxidation (~11.6h half-life; 14d pharmacodynamic effect); tyramine dietary precautions, washout and BP monitoring',
  hydroxyzine: 'hepatic alcohol dehydrogenase oxidation to cetirizine with minor CYP3A4/2D6 (14–25h half-life); QTc, sedation and anticholinergic monitoring',
  flupenthixol: 'partial hepatic CYP450 and glucuronidation metabolism (35h oral; 17d depot half-life); dosing, EPS/tardive dyskinesia and metabolic monitoring',
  pericyazine: 'hepatic oxidation and conjugation (CYP2D6/3A4, ~12h half-life); dosing, sedation, orthostasis and EPS monitoring'
};

export function getEnglishMedicationSeo(
  id: string,
  drugClass: string,
  brandNamesTR: string[],
  halfLife: string,
  indication0?: string,
  metabolism0?: string,
  metabolismAll?: string[],
  _monitoring0?: string
): { title: string; desc: string } {
  const name = ENGLISH_GENERIC_MED_NAMES[id] || id;
  const enClass = ENGLISH_DRUG_CLASS[drugClass] || drugClass;
  const cleanBrands = cleanEnglishBrandList(brandNamesTR);
  const twoBrands = cleanBrands.slice(0, 2).join(', ');
  const brands = twoBrands && twoBrands.length <= 26 ? ` (${twoBrands})` : '';
  const shortHalfLife = extractDecimalSafeHalfLife(name, halfLife);
  const metJoined = sanitizeEnglishMedSeoText(
    (metabolismAll && metabolismAll.length > 0 ? metabolismAll : [metabolism0 || '']).join('; ')
  );
  const cypList = extractOrderedCypEnzymes(metJoined);
  const cleanIndRaw = sanitizeEnglishMedSeoText(indication0 || '')
    .split(/(?<!\d)\.(?!\d)|[;(]/)[0]
    .trim();
  const cleanInd =
    cleanIndRaw && !/[çğıöşüÇĞİÖŞÜ]/.test(cleanIndRaw) && cleanIndRaw.length <= 56 ? cleanIndRaw : '';

  const isNonCyp =
    /no hepatic metabolism|cyp450-independent|excreted.*unchanged|ugt|erythrocyte|buffer|co-factor|alcohol dehydrogenase/i.test(
      metabolism0 || ''
    ) || ['naloxone', 'thiamine', 'sodium_bicarbonate', 'acamprosate', 'gabapentin', 'pregabalin', 'varenicline', 'lithium'].includes(id);

  const title = isNonCyp
    ? `${name} (${enClass}) Dosing, Pharmacology & Monograph | TRPsikiyatri`
    : `${name} (${enClass}) Dosing, CYP450 & Monograph | TRPsikiyatri`;

  const CATEGORY_D_IDS = new Set([
    'naloxone',
    'flumazenil',
    'thiamine',
    'sodium_bicarbonate',
    'acetylcysteine',
    'lecanemab',
    'donanemab',
    'l_methylfolate',
    'dantrolene',
    'disulfiram',
    'sodium_oxybate',
    'cyproheptadine',
    'bromocriptine'
  ]);
  const sourceClause = ENGLISH_MED_SOURCE_CLAUSES[id];
  if (sourceClause) {
    const leadSep = CATEGORY_D_IDS.has(id) ? ': ' : ': ';
    const midSep = CATEGORY_D_IDS.has(id) ? ' — ' : ' dosing, ';
    const withBrands = `${name}${brands}${leadSep}${enClass}${midSep}${sourceClause}.`;
    if (withBrands.length <= 225) {
      return { title, desc: formatCleanMetaDescription(withBrands, 225) };
    }
    const withoutBrands = `${name}${leadSep}${enClass}${midSep}${sourceClause}.`;
    if (withoutBrands.length <= 225) {
      return { title, desc: formatCleanMetaDescription(withoutBrands, 225) };
    }
    const compact = `${name}: ${sourceClause}.`;
    return { title, desc: formatCleanMetaDescription(compact, 225) };
  }

  const cypSummary =
    cypList.length >= 2
      ? `${cypList.slice(0, 3).join('/')} metabolism`
      : cypList.length === 1
        ? `${cypList[0]} metabolism`
        : 'hepatic metabolism';

  const candidates = [
    shortHalfLife && cypList.length > 0
      ? `${name}${brands}: ${enClass} dosing, half-life (${shortHalfLife}), ${cypSummary} and safety monitoring.`
      : '',
    cypList.length > 0 && cleanInd
      ? `${name}${brands}: ${enClass} for ${cleanInd}; dosing, ${cypSummary} and safety monitoring.`
      : '',
    shortHalfLife
      ? `${name}${brands}: ${enClass} dosing, half-life (${shortHalfLife}), ${cypSummary} and clinical monitoring.`
      : '',
    `${name}${brands}: ${enClass} dosing, ${cypSummary}, adverse effects and clinical monitoring.`,
    `${name}: ${enClass} dosing, ${cypSummary} and safety monitoring.`
  ].filter(Boolean);

  const chosen = candidates.find((c) => c.length <= 225) || candidates[candidates.length - 1];
  return {
    title,
    desc: formatCleanMetaDescription(chosen, 225)
  };
}

export const ENGLISH_SPECIAL_AREA_CATEGORIES: Record<string, string> = {
  'Konsültasyon-Liyezon (CLP)': 'Consultation-Liaison (CLP)',
  'Bağımlılık Psikiyatrisi': 'Addiction Psychiatry',
  'Çocuk ve Ergen': 'Child & Adolescent',
  'Geriatrik Psikiyatri': 'Geriatric Psychiatry',
  'Gebelik ve Emzirme': 'Perinatal Psychiatry',
  'Uyku Bozuklukları': 'Sleep Disorders',
  'Nöropsikiyatri': 'Neuropsychiatry',
  'Adli Psikiyatri & Hukuk': 'Forensic Psychiatry'
};

export const ENGLISH_DEFENSE_DESCRIPTIONS: Record<string, string> = {
  splitting: 'Separating self and object representations or affects into all-good vs. all-bad extremes when ambivalence cannot be tolerated.',
  'projective-identification': 'Projecting intolerable affect or self-aspects onto another person and unconsciously evoking congruent responses (Melanie Klein).',
  denial: 'Unconscious refusal to perceive or acknowledge an unbearable, threatening, or painful aspect of external reality.',
  projection: 'Unconsciously attributing one’s own unacceptable impulses, desires, or flaws to external people or objects.',
  'acting-out': 'Discharging unbearable internal tension or conflict through sudden impulsive behavior rather than reflective thought or verbalization.',
  'passive-aggression': 'Indirectly expressing hostility or resentment toward authority or others via procrastination, forgetfulness, or obstruction.',
  regression: 'Reverting to earlier, more dependent developmental patterns of behavior under acute emotional stress or conflict.',
  somatization: 'Converting unresolved intrapsychic conflicts and psychological distress into physical somatic symptoms.',
  repression: 'Unconsciously pushing unacceptable impulses, memories, or affects out of conscious awareness (distinct from conscious suppression).',
  'reaction-formation': 'Adopting exaggerated attitudes or behaviors directly opposite to an unacceptable unconscious impulse.',
  'isolation-of-affect': 'Detaching cognitive thoughts or memories from their emotional charge, recounting painful events in an affectless manner.',
  displacement: 'Redirecting threatening affect (often anger or fear) from its primary target onto a safer, less threatening substitute.',
  rationalization: 'Constructing plausible, socially acceptable justifications for unacceptable behaviors, feelings, or failures.',
  sublimation: 'Channeling unacceptable instinctual drives into socially valued, constructive, creative, or scholarly pursuits.',
  humor: 'Easing emotional tension by highlighting absurd or comic aspects of painful situations without denying reality.',
  altruism: 'Transforming internal distress into constructive satisfaction through genuine, helpful service to others.',
  suppression: 'Consciously and deliberately postponing distressing thoughts or feelings to prioritize immediate tasks (mature ego defense).',
  anticipation: 'Realistically anticipating future stressors and preparing emotionally and practically ahead of time (George Vaillant).',
  undoing: 'Attempting to symbolically erase or cancel unacceptable thoughts, impulses, or guilt via magical or overly reparative acts.',
  intellectualization: 'Retreating into abstract, technical, or theoretical analysis to avoid direct contact with painful emotional experience.',
  idealization: 'Attributing flawless, omnipotent qualities to an external object to defend against inner helplessness or badness anxiety.',
  devaluation: 'Exaggeratedly diminishing or condemning others or oneself to protect fragile self-esteem from shame or envy.',
  omnipotence: 'Maintaining an unrealistic internal stance of total control or superiority to ward off deep helplessness anxiety.',
  'dissociation-defense': 'Temporarily disrupting integration of consciousness, memory, identity, or perception during overwhelming trauma or fear.'
};

export const ENGLISH_INTERACTION_SUMMARIES: Array<{
  title: string;
  sub: string;
}> = [
  {
    title: 'SSRI / SNRI (Fluoxetine, Sertraline, Paroxetine, Escitalopram, Citalopram, Venlafaxine, Duloxetine) + Irreversible MAOIs (Phenelzine, Tranylcypromine)',
    sub: 'CONTRAINDICATED · Fatal Serotonin Toxicity Risk · FDA/EMA Labeling · NHS SPS · Maudsley Guidelines'
  },
  {
    title: 'SSRI / SNRI + Reversible MAO-A Inhibitor (Moclobemide) / Linezolid / IV Methylene Blue',
    sub: 'CONTRAINDICATED · Severe Serotonin Toxicity Risk · NHS SPS · FDA Drug Safety Communication'
  },
  {
    title: 'Lithium + NSAIDs (Ibuprofen, Naproxen, Diclofenac, Meloxicam, Celecoxib)',
    sub: 'MAJOR · Reduced Lithium Clearance & Toxicity Risk · FDA Lithium PI · Maudsley · BNF'
  },
  {
    title: 'Lithium + ACE Inhibitors & ARBs (Ramipril, Enalapril, Perindopril, Candesartan, Losartan)',
    sub: 'MAJOR · Delayed Elevation of Serum Lithium (1–4 Weeks) · DailyMed Lithium PI · BNF'
  },
  {
    title: 'Lithium + Thiazide & Thiazide-Like Diuretics (Hydrochlorothiazide, Indapamide, Chlorthalidone)',
    sub: 'MAJOR · Marked Lithium Retention & High Toxicity Risk · FDA Lithium PI · Maudsley Guidelines'
  },
  {
    title: 'Clozapine + Fluvoxamine',
    sub: 'CONTRAINDICATED · Potent CYP1A2 Inhibition & Marked Clozapine Elevation · DailyMed · AGNP Consensus'
  },
  {
    title: 'Clozapine + Carbamazepine',
    sub: 'CONTRAINDICATED · Additive Bone Marrow Suppression (Agranulocytosis) + CYP Induction · DailyMed · Maudsley'
  },
  {
    title: 'Valproate (Sodium Valproate / Divalproex) + Lamotrigine',
    sub: 'MAJOR · UGT1A4 Inhibition & Serious Cutaneous Reaction (SJS/TEN) Risk · FDA/EMA Lamotrigine PI'
  },
  {
    title: 'Paroxetine / Fluoxetine + Tamoxifen',
    sub: 'MAJOR · CYP2D6 Inhibition & Reduced Endoxifen Exposure · CPIC CYP2D6/Tamoxifen Guideline · FDA PI'
  },
  {
    title: 'Carbamazepine + Combined Oral Contraceptives',
    sub: 'MAJOR · Contraceptive Failure Risk via Potent CYP3A4 Induction · WHO MEC · Carbamazepine SmPC'
  },
  {
    title: 'Benzodiazepines (Diazepam, Alprazolam, Lorazepam, Clonazepam) + Opioids / OUD Medications',
    sub: 'MAJOR · Respiratory Depression & Overdose Risk · FDA Boxed Warning (2016) & 2017 OUD Guidance'
  },
  {
    title: 'Citalopram / Escitalopram / Haloperidol / Quetiapine + Other QTc-Prolonging Agents',
    sub: 'MAJOR · Additive QTc Prolongation & Torsades de Pointes Risk · CredibleMeds · AHA/ACC Statement'
  },
  {
    title: 'SSRI / SNRI Antidepressants + NSAIDs / Aspirin / Anticoagulants',
    sub: 'MODERATE · Increased Upper GI & Systemic Bleeding Risk · Cochrane Reviews · Maudsley Guidelines'
  },
  {
    title: 'Clozapine + Ciprofloxacin',
    sub: 'CONTRAINDICATED · Clozapine Toxicity via Potent CYP1A2 Inhibition · DailyMed Clozapine PI · Maudsley'
  },
  {
    title: 'SSRI / SNRI + Tramadol',
    sub: 'MAJOR · Serotonin Toxicity & Seizure Threshold Reduction (+ CYP2D6) · FDA Tramadol PI · CPIC'
  },
  {
    title: 'Haloperidol / Antipsychotics + Metoclopramide',
    sub: 'MAJOR · Additive D2 Blockade — Severe EPS & Tardive Dyskinesia Risk · FDA Boxed Warning · BNF'
  },
  {
    title: 'Carbamazepine + Valproate (Sodium Valproate)',
    sub: 'MAJOR · Carbamazepine-10,11-Epoxide Accumulation & Lowered Valproate Levels · ILAE · DailyMed'
  },
  {
    title: 'Fluoxetine / Paroxetine / Bupropion + Risperidone / Aripiprazole',
    sub: 'MAJOR · Potent CYP2D6 Inhibition Raising Antipsychotic Exposure · DailyMed Aripiprazole & Risperidone PI'
  }
];
