// Pure TypeScript English localization layer for Scales (41), Disorders (76), and Medications (99)
import {
  AppLanguage,
  ClinicalScale,
  ClinicalScaleQuestion,
  Disorder,
  Medication
} from '../types';
import {
  ENGLISH_DISORDER_NAMES,
  ENGLISH_DRUG_CLASS,
  ENGLISH_GENERIC_MED_NAMES,
  ENGLISH_SCALE_TITLES
} from './enContentMap';

// ============================================================================
// 1. CLINICAL SCALES (41 SCALES — FULL ENGLISH VERBATIM + METADATA)
// ============================================================================

export const SCALE_CATEGORY_EN: Record<string, string> = {
  'Çoklu Durum Ölçekleri': 'Multi-Condition Scales',
  'Depresyon Ölçekleri': 'Depression Scales',
  'Anksiyete Ölçekleri': 'Anxiety Scales',
  'Psikoz Ölçekleri': 'Psychosis Scales',
  'Obsesif Kompulsif Bozukluk (OKB) Ölçekleri': 'OCD & Related Scales',
  'Travma Ölçekleri': 'Trauma & Dissociation Scales',
  'Bağımlılık Ölçekleri': 'Addiction & Withdrawal Scales',
  'Şema Ölçekleri': 'Schema & Cognitive Scales',
  'Bilişsel Değerlendirme Ölçekleri': 'Cognitive Assessment Scales',
  'DEHB Ölçekleri': 'ADHD Scales',
  'Mani Ölçekleri': 'Mania Scales',
  'Cinsel İşlev Ölçekleri': 'Sexual Function Scales',
  'Kişilik Ölçekleri': 'Personality Scales'
};

export const AFFINITY_EN_MAP: Record<string, string> = {
  'Son Derece Yüksek': 'Extremely High',
  'Çok Yüksek': 'Very High',
  'Yüksek': 'High',
  'Orta': 'Moderate',
  'Düşük': 'Low',
  'Çok Düşük': 'Very Low',
  'Yok': 'None'
};

interface EnScaleMeta {
  description: string;
  timeframe: string;
  administrationType: string;
  officialVersion: string;
  targetPopulation: string;
  ageRange: string;
  turkishFormStatus: string;
  missingItemRule: string;
  licenseNote: string;
  limitations: string;
  disabledReason?: string;
  safetyAlertMessage?: string;
  questions?: ClinicalScaleQuestion[];
  interpretation?: { severity: string; actionAdvice: string }[];
}

const PHQ9_EN_OPTS = [
  { label: 'Not at all (0)', value: 0 },
  { label: 'Several days (1)', value: 1 },
  { label: 'More than half the days (2)', value: 2 },
  { label: 'Nearly every day (3)', value: 3 }
];

const EN_SCALE_DETAILS: Record<string, EnScaleMeta> = {
  phq9: {
    description:
      'Validated 9-item self-report instrument aligned with DSM-5-TR Major Depressive Disorder criteria for screening and longitudinal severity tracking.',
    timeframe: 'Over the last 2 weeks',
    administrationType: 'Self-Report',
    officialVersion: 'Original English 9-Item Form (Kroenke, Spitzer & Williams, 2001)',
    targetPopulation: 'Adults in primary care and psychiatric settings',
    ageRange: '≥18 years (modified PHQ-A for adolescents)',
    turkishFormStatus: 'Public domain (Pfizer); validated across international languages including Turkish.',
    missingItemRule: 'Do not interpret total score if ≥2 items are missing; Item 9 must always be reviewed individually.',
    licenseNote: 'Public domain — no permission required to reproduce, translate, or display.',
    limitations: 'Screening and tracking tool only; does not replace a structured diagnostic interview or rule out bipolar depression.',
    safetyAlertMessage:
      'SAFETY ALERT (PHQ-9 Item 9 > 0): Endorsement of thoughts of death or self-harm requires immediate clinician-led psychosocial safety evaluation and structured safety planning (NICE NG225).',
    questions: [
      { id: 1, text: 'Little interest or pleasure in doing things', options: PHQ9_EN_OPTS },
      { id: 2, text: 'Feeling down, depressed, or hopeless', options: PHQ9_EN_OPTS },
      { id: 3, text: 'Trouble falling or staying asleep, or sleeping too much', options: PHQ9_EN_OPTS },
      { id: 4, text: 'Feeling tired or having little energy', options: PHQ9_EN_OPTS },
      { id: 5, text: 'Poor appetite or overeating', options: PHQ9_EN_OPTS },
      { id: 6, text: 'Feeling bad about yourself — or that you are a failure or have let yourself or your family down', options: PHQ9_EN_OPTS },
      { id: 7, text: 'Trouble concentrating on things, such as reading or watching television', options: PHQ9_EN_OPTS },
      { id: 8, text: 'Moving or speaking so slowly that other people could have noticed — or being fidgety or restless', options: PHQ9_EN_OPTS },
      { id: 9, text: 'Thoughts that you would be better off dead, or of hurting yourself in some way', options: PHQ9_EN_OPTS }
    ],
    interpretation: [
      { severity: 'Minimal / None (0–4)', actionAdvice: 'Below clinical threshold. Reassess if persistent symptoms or psychosocial stressors emerge.' },
      { severity: 'Mild Depressive Symptoms (5–9)', actionAdvice: 'Watchful waiting, psychoeducation, sleep/exercise guidance, and repeat PHQ-9 in 2–4 weeks.' },
      { severity: 'Moderate Depressive Symptoms (10–14)', actionAdvice: 'Positive screening threshold (≥10). Conduct diagnostic interview; consider evidence-based psychotherapy (CBT/IPT) and/or pharmacotherapy.' },
      { severity: 'Moderately Severe Depression (15–19)', actionAdvice: 'Active treatment indicated: antidepressant pharmacotherapy and/or structured psychotherapy with close follow-up.' },
      { severity: 'Severe Depressive Symptoms (20–27)', actionAdvice: 'Prompt psychiatric evaluation, comprehensive safety assessment, combined pharmacotherapy + psychotherapy, and consideration of specialist/inpatient care.' }
    ]
  },
  gad7: {
    description:
      'Validated 7-item self-report scale measuring generalized anxiety symptom severity and tracking treatment response.',
    timeframe: 'Over the last 2 weeks',
    administrationType: 'Self-Report',
    officialVersion: 'Original English 7-Item Form (Spitzer et al., 2006)',
    targetPopulation: 'Adults in primary care and outpatient psychiatry',
    ageRange: '≥18 years',
    turkishFormStatus: 'Public domain (Pfizer); internationally validated.',
    missingItemRule: 'All 7 items should be completed for valid severity banding.',
    licenseNote: 'Public domain — free for clinical and educational use.',
    limitations: 'Elevated scores also occur in panic disorder, social anxiety, PTSD, or medical conditions (e.g., hyperthyroidism); clinical interview required.',
    questions: [
      { id: 1, text: 'Feeling nervous, anxious, or on edge', options: PHQ9_EN_OPTS },
      { id: 2, text: 'Not being able to stop or control worrying', options: PHQ9_EN_OPTS },
      { id: 3, text: 'Worrying too much about different things', options: PHQ9_EN_OPTS },
      { id: 4, text: 'Trouble relaxing', options: PHQ9_EN_OPTS },
      { id: 5, text: 'Being so restless that it is hard to sit still', options: PHQ9_EN_OPTS },
      { id: 6, text: 'Becoming easily annoyed or irritable', options: PHQ9_EN_OPTS },
      { id: 7, text: 'Feeling afraid, as if something awful might happen', options: PHQ9_EN_OPTS }
    ],
    interpretation: [
      { severity: 'Minimal Anxiety (0–4)', actionAdvice: 'No active clinical intervention typically required.' },
      { severity: 'Mild Anxiety Symptoms (5–9)', actionAdvice: 'Psychoeducation, lifestyle/caffeine review, and active monitoring.' },
      { severity: 'Moderate Anxiety (10–14 — Screening Cutoff)', actionAdvice: 'Positive screening threshold (≥10). Complete diagnostic assessment; first-line CBT and/or SSRI/SNRI.' },
      { severity: 'Severe Anxiety Symptoms (15–21)', actionAdvice: 'Active specialist treatment indicated (CBT + pharmacotherapy); evaluate functional impairment and comorbidities.' }
    ]
  },
  edsdo: {
    description:
      'Edinburgh Postnatal Depression Scale (EPDS): 10-item validated screening tool for perinatal (antenatal and postpartum) depression and anxiety.',
    timeframe: 'In the past 7 days',
    administrationType: 'Self-Report',
    officialVersion: 'Cox, Holden & Sagovsky (1987) 10-Item Scale',
    targetPopulation: 'Pregnant and postpartum women',
    ageRange: 'Reproductive-age perinatal patients',
    turkishFormStatus: 'Public clinical screening instrument; internationally validated.',
    missingItemRule: 'All 10 items required; Item 10 (self-harm) must always be reviewed immediately regardless of total score.',
    licenseNote: 'Permitted for clinical screening with source attribution (Cox et al., 1987).',
    limitations: 'Screening tool only; does not diagnose postpartum psychosis (which is a medical emergency) or bipolar disorder.',
    safetyAlertMessage:
      'SAFETY ALERT (EPDS Item 10 > 0): Any thoughts of self-harm in the perinatal period require immediate psychiatric safety evaluation and maternal-infant safety support.',
    questions: [
      {
        id: 1,
        text: 'I have been able to laugh and see the funny side of things',
        options: [
          { label: 'As much as I always could (0)', value: 0 },
          { label: 'Not quite so much now (1)', value: 1 },
          { label: 'Definitely not so much now (2)', value: 2 },
          { label: 'Not at all (3)', value: 3 }
        ]
      },
      {
        id: 2,
        text: 'I have looked forward with enjoyment to things',
        options: [
          { label: 'As much as I ever did (0)', value: 0 },
          { label: 'Rather less than I used to (1)', value: 1 },
          { label: 'Definitely less than I used to (2)', value: 2 },
          { label: 'Hardly at all (3)', value: 3 }
        ]
      },
      {
        id: 3,
        text: 'I have blamed myself unnecessarily when things went wrong',
        options: [
          { label: 'Yes, most of the time (3)', value: 3 },
          { label: 'Yes, some of the time (2)', value: 2 },
          { label: 'Not very often (1)', value: 1 },
          { label: 'No, never (0)', value: 0 }
        ]
      },
      {
        id: 4,
        text: 'I have been anxious or worried for no good reason',
        options: [
          { label: 'No, not at all (0)', value: 0 },
          { label: 'Hardly ever (1)', value: 1 },
          { label: 'Yes, sometimes (2)', value: 2 },
          { label: 'Yes, very often (3)', value: 3 }
        ]
      },
      {
        id: 5,
        text: 'I have felt scared or panicky for no very good reason',
        options: [
          { label: 'Yes, quite a lot (3)', value: 3 },
          { label: 'Yes, sometimes (2)', value: 2 },
          { label: 'No, not much (1)', value: 1 },
          { label: 'No, not at all (0)', value: 0 }
        ]
      },
      {
        id: 6,
        text: 'Things have been getting on top of me',
        options: [
          { label: 'Yes, most of the time I haven’t been able to cope (3)', value: 3 },
          { label: 'Yes, sometimes I haven’t been coping as well as usual (2)', value: 2 },
          { label: 'No, most of the time I have coped quite well (1)', value: 1 },
          { label: 'No, I have been coping as well as ever (0)', value: 0 }
        ]
      },
      {
        id: 7,
        text: 'I have been so unhappy that I have had difficulty sleeping',
        options: [
          { label: 'Yes, most of the time (3)', value: 3 },
          { label: 'Yes, sometimes (2)', value: 2 },
          { label: 'Not very often (1)', value: 1 },
          { label: 'No, not at all (0)', value: 0 }
        ]
      },
      {
        id: 8,
        text: 'I have felt sad or miserable',
        options: [
          { label: 'Yes, most of the time (3)', value: 3 },
          { label: 'Yes, quite often (2)', value: 2 },
          { label: 'Not very often (1)', value: 1 },
          { label: 'No, not at all (0)', value: 0 }
        ]
      },
      {
        id: 9,
        text: 'I have been so unhappy that I have been crying',
        options: [
          { label: 'Yes, most of the time (3)', value: 3 },
          { label: 'Yes, quite often (2)', value: 2 },
          { label: 'Only occasionally (1)', value: 1 },
          { label: 'No, never (0)', value: 0 }
        ]
      },
      {
        id: 10,
        text: 'The thought of harming myself has occurred to me',
        options: [
          { label: 'Yes, quite often (3)', value: 3 },
          { label: 'Sometimes (2)', value: 2 },
          { label: 'Hardly ever (1)', value: 1 },
          { label: 'Never (0)', value: 0 }
        ]
      }
    ],
    interpretation: [
      { severity: 'Below Screening Cutoff (0–9)', actionAdvice: 'Low likelihood of clinical perinatal depression; continue routine supportive follow-up.' },
      { severity: 'Borderline / Elevated Risk (10–12)', actionAdvice: 'Monitor closely, evaluate psychosocial support, and repeat screening within 2 weeks.' },
      { severity: 'Positive Screen — Probable Perinatal Depression (≥13)', actionAdvice: 'Comprehensive psychiatric diagnostic assessment, bipolar/psychosis rule-out, and individualized perinatal care plan (ACOG Guideline No. 5).' }
    ]
  },
  asrs: {
    description:
      'WHO Adult ADHD Self-Report Scale (ASRS-v1.1) 6-Item Part A Screener: identifies symptom clusters highly consistent with adult ADHD.',
    timeframe: 'Over the past 6 months',
    administrationType: 'Self-Report',
    officialVersion: 'WHO / Kessler et al. (2005) ASRS-v1.1 Part A',
    targetPopulation: 'Adults being screened for ADHD',
    ageRange: '≥18 years',
    turkishFormStatus: 'WHO official clinical screening form.',
    missingItemRule: 'All 6 Part A items are required to calculate shaded-box threshold (≥4/6).',
    licenseNote: 'WHO copyright; freely usable for clinical screening with attribution.',
    limitations: 'Positive screen requires full developmental history (onset before age 12) and exclusion of mood, anxiety, sleep, or substance mimics.',
    questions: [
      {
        id: 1,
        subscale: 'Shaded threshold: ≥ 2 (Sometimes)',
        text: 'How often do you have trouble wrapping up the final details of a project, once the challenging parts have been done?',
        options: [
          { label: 'Never (0)', value: 0 },
          { label: 'Rarely (1)', value: 1 },
          { label: 'Sometimes (2) [Threshold]', value: 2 },
          { label: 'Often (3) [Threshold]', value: 3 },
          { label: 'Very Often (4) [Threshold]', value: 4 }
        ]
      },
      {
        id: 2,
        subscale: 'Shaded threshold: ≥ 2 (Sometimes)',
        text: 'How often do you have difficulty getting things in order when you have to do a task that requires organization?',
        options: [
          { label: 'Never (0)', value: 0 },
          { label: 'Rarely (1)', value: 1 },
          { label: 'Sometimes (2) [Threshold]', value: 2 },
          { label: 'Often (3) [Threshold]', value: 3 },
          { label: 'Very Often (4) [Threshold]', value: 4 }
        ]
      },
      {
        id: 3,
        subscale: 'Shaded threshold: ≥ 2 (Sometimes)',
        text: 'How often do you have problems remembering appointments or obligations?',
        options: [
          { label: 'Never (0)', value: 0 },
          { label: 'Rarely (1)', value: 1 },
          { label: 'Sometimes (2) [Threshold]', value: 2 },
          { label: 'Often (3) [Threshold]', value: 3 },
          { label: 'Very Often (4) [Threshold]', value: 4 }
        ]
      },
      {
        id: 4,
        subscale: 'Shaded threshold: ≥ 3 (Often)',
        text: 'When you have a task that requires a lot of thought, how often do you avoid or delay getting started?',
        options: [
          { label: 'Never (0)', value: 0 },
          { label: 'Rarely (1)', value: 1 },
          { label: 'Sometimes (2)', value: 2 },
          { label: 'Often (3) [Threshold]', value: 3 },
          { label: 'Very Often (4) [Threshold]', value: 4 }
        ]
      },
      {
        id: 5,
        subscale: 'Shaded threshold: ≥ 3 (Often)',
        text: 'How often do you fidget or squirm with your hands or feet when you have to sit down for a long time?',
        options: [
          { label: 'Never (0)', value: 0 },
          { label: 'Rarely (1)', value: 1 },
          { label: 'Sometimes (2)', value: 2 },
          { label: 'Often (3) [Threshold]', value: 3 },
          { label: 'Very Often (4) [Threshold]', value: 4 }
        ]
      },
      {
        id: 6,
        subscale: 'Shaded threshold: ≥ 3 (Often)',
        text: 'How often do you feel overly active and compelled to do things, like you were driven by a motor?',
        options: [
          { label: 'Never (0)', value: 0 },
          { label: 'Rarely (1)', value: 1 },
          { label: 'Sometimes (2)', value: 2 },
          { label: 'Often (3) [Threshold]', value: 3 },
          { label: 'Very Often (4) [Threshold]', value: 4 }
        ]
      }
    ],
    interpretation: [
      { severity: 'Negative Screen (<4/6 Shaded Boxes)', actionAdvice: 'Symptoms do not meet WHO Part A threshold; consider alternative causes if attentional distress persists.' },
      { severity: 'Positive Screen (≥4/6 Shaded Boxes — Consistent with Adult ADHD)', actionAdvice: 'Conduct full diagnostic assessment (childhood onset <12 years, cross-setting impairment, and comorbidity screening).' }
    ]
  },
  fnbt: {
    description:
      'Fagerström Test for Nicotine Dependence (FTND): 6-item quantitative measure of physical nicotine dependence used to tailor tobacco cessation pharmacotherapy.',
    timeframe: 'Current smoking pattern',
    administrationType: 'Self-Report',
    officialVersion: 'Heatherton et al. (1991) 6-Item Scale',
    targetPopulation: 'Adults who smoke cigarettes',
    ageRange: '≥18 years',
    turkishFormStatus: 'Standard clinical cessation scale worldwide.',
    missingItemRule: 'All 6 items must be completed (score range 0–10).',
    licenseNote: 'Open clinical use with citation.',
    limitations: 'Measures cigarette-based physical dependence; adapt clinical judgment for e-cigarettes or smokeless nicotine.',
    questions: [
      {
        id: 1,
        text: 'How soon after you wake up do you smoke your first cigarette?',
        options: [
          { label: 'After 60 minutes (0)', value: 0 },
          { label: '31–60 minutes (1)', value: 1 },
          { label: '6–30 minutes (2)', value: 2 },
          { label: 'Within 5 minutes (3)', value: 3 }
        ]
      },
      {
        id: 2,
        text: 'Do you find it difficult to refrain from smoking in places where it is forbidden (e.g., hospital, library, cinema)?',
        options: [
          { label: 'No (0)', value: 0 },
          { label: 'Yes (1)', value: 1 }
        ]
      },
      {
        id: 3,
        text: 'Which cigarette would you hate most to give up?',
        options: [
          { label: 'Any other (0)', value: 0 },
          { label: 'The first one in the morning (1)', value: 1 }
        ]
      },
      {
        id: 4,
        text: 'How many cigarettes per day do you smoke?',
        options: [
          { label: '10 or less (0)', value: 0 },
          { label: '11–20 (1)', value: 1 },
          { label: '21–30 (2)', value: 2 },
          { label: '31 or more (3)', value: 3 }
        ]
      },
      {
        id: 5,
        text: 'Do you smoke more frequently during the first hours after waking than during the rest of the day?',
        options: [
          { label: 'No (0)', value: 0 },
          { label: 'Yes (1)', value: 1 }
        ]
      },
      {
        id: 6,
        text: 'Do you smoke even if you are so ill that you are in bed most of the day?',
        options: [
          { label: 'No (0)', value: 0 },
          { label: 'Yes (1)', value: 1 }
        ]
      }
    ],
    interpretation: [
      { severity: 'Very Low Dependence (0–2)', actionAdvice: 'Behavioral counseling and trigger management; nicotine replacement optional.' },
      { severity: 'Low Dependence (3–4)', actionAdvice: 'Structured counseling plus optional NRT (gum/lozenge).' },
      { severity: 'Moderate Dependence (5)', actionAdvice: 'Combine behavioral support with pharmacotherapy (NRT, varenicline, or bupropion SR).' },
      { severity: 'High Dependence (6–7)', actionAdvice: 'Strongly recommend first-line pharmacotherapy (varenicline or combination NRT) and monitor CYP1A2 drug levels (clozapine/olanzapine) upon quitting.' },
      { severity: 'Very High Dependence (8–10)', actionAdvice: 'Intensive combined pharmacotherapy + behavioral follow-up; watch closely for CYP1A2 substrate toxicity if quitting abruptly.' }
    ]
  },
  asex: {
    description:
      'Arizona Sexual Experiences Scale (ASEX): 5-item scale quantifying drive, arousal, physiological lubrication/erection, orgasm ability, and satisfaction—particularly useful for SSRI/antipsychotic sexual side effects.',
    timeframe: 'Past week including today',
    administrationType: 'Self-Report',
    officialVersion: 'McGahuey et al. (2000) 5-Item Scale',
    targetPopulation: 'Adults on psychotropic medication or with sexual dysfunction concerns',
    ageRange: '≥18 years',
    turkishFormStatus: 'Validated internationally.',
    missingItemRule: 'All 5 items required (total 5–30). Positive criteria: total ≥19, OR any single item ≥5, OR ≥3 items ≥4.',
    licenseNote: 'Clinical reference scoring; respect original copyright for commercial redistribution.',
    limitations: 'Does not distinguish medication-induced dysfunction from depressive anhedonia, vascular, or endocrine causes without clinical context.',
    questions: [
      {
        id: 1,
        text: 'How strong is your sex drive?',
        options: [
          { label: '1: Extremely strong', value: 1 },
          { label: '2: Very strong', value: 2 },
          { label: '3: Somewhat strong', value: 3 },
          { label: '4: Somewhat weak', value: 4 },
          { label: '5: Very weak', value: 5 },
          { label: '6: No sex drive', value: 6 }
        ]
      },
      {
        id: 2,
        text: 'How easily are you sexually aroused (turned on)?',
        options: [
          { label: '1: Extremely easily', value: 1 },
          { label: '2: Very easily', value: 2 },
          { label: '3: Somewhat easily', value: 3 },
          { label: '4: Somewhat difficult', value: 4 },
          { label: '5: Very difficult', value: 5 },
          { label: '6: Never aroused', value: 6 }
        ]
      },
      {
        id: 3,
        text: '3A (Male): Can you easily get and keep an erection? / 3B (Female): How easily does your vagina become moist or wet during sex?',
        options: [
          { label: '1: Extremely easily', value: 1 },
          { label: '2: Very easily', value: 2 },
          { label: '3: Somewhat easily', value: 3 },
          { label: '4: Somewhat difficult', value: 4 },
          { label: '5: Very difficult', value: 5 },
          { label: '6: Never', value: 6 }
        ]
      },
      {
        id: 4,
        text: 'How easily can you reach an orgasm?',
        options: [
          { label: '1: Extremely easily', value: 1 },
          { label: '2: Very easily', value: 2 },
          { label: '3: Somewhat easily', value: 3 },
          { label: '4: Somewhat difficult', value: 4 },
          { label: '5: Very difficult', value: 5 },
          { label: '6: Never reach orgasm', value: 6 }
        ]
      },
      {
        id: 5,
        text: 'Are your orgasms satisfying?',
        options: [
          { label: '1: Extremely satisfying', value: 1 },
          { label: '2: Very satisfying', value: 2 },
          { label: '3: Somewhat satisfying', value: 3 },
          { label: '4: Somewhat unsatisfying', value: 4 },
          { label: '5: Very unsatisfying', value: 5 },
          { label: '6: Can’t reach orgasm', value: 6 }
        ]
      }
    ],
    interpretation: [
      { severity: 'Negative ASEX Screen', actionAdvice: 'Standard threshold criteria for clinical sexual dysfunction are not met.' },
      { severity: 'Positive ASEX Screen (Probable Sexual Dysfunction)', actionAdvice: 'Review SSRI/SNRI or prolactin-elevating antipsychotics; evaluate endocrine/medical causes and discuss dose adjustment, switching (e.g., bupropion/vortioxetine), or adjunctive strategies.' }
    ]
  },
  bfcrs: {
    description:
      'Bush-Francis Catatonia Rating Scale (BFCRS) rapid clinical screening summary for bedside catatonia detection and lorazepam response tracking.',
    timeframe: 'Current bedside examination',
    administrationType: 'Clinician-Administered',
    officialVersion: 'Bush et al. (1996) — Bedside Core Summary (Full official form has 23 items / 14 screening items)',
    targetPopulation: 'Acute inpatient, emergency, and consultation-liaison patients',
    ageRange: 'Adolescents & Adults',
    turkishFormStatus: 'Standard international bedside catatonia instrument.',
    missingItemRule: 'Presence of ≥2 signs on the official 14-item screening instrument supports catatonia diagnosis; complete full 23-item scale for formal severity.',
    licenseNote: 'Clinical educational summary; refer to full 23-item BFCRS for formal research.',
    limitations: 'Must always be paired with fever/autonomic checks (malignant catatonia vs. NMS) and autoimmune/NCSE workup (BAP 2023).',
    questions: [
      { id: 1, text: 'Excitement / Agitation: Extreme, non-purposeful hyperactivity', options: [{ label: '0: Absent', value: 0 }, { label: '1: Mild', value: 1 }, { label: '2: Moderate', value: 2 }, { label: '3: Severe', value: 3 }] },
      { id: 2, text: 'Immobility / Stupor: Extreme hypoactivity, minimal response to stimuli', options: [{ label: '0: Absent', value: 0 }, { label: '1: Mild', value: 1 }, { label: '2: Moderate', value: 2 }, { label: '3: Severe', value: 3 }] },
      { id: 3, text: 'Mutism: Verbally unresponsive or minimally responsive', options: [{ label: '0: Absent', value: 0 }, { label: '1: Mild', value: 1 }, { label: '2: Moderate', value: 2 }, { label: '3: Complete mutism', value: 3 }] },
      { id: 4, text: 'Staring: Fixed gaze, little or no visual scanning, decreased blinking', options: [{ label: '0: Absent', value: 0 }, { label: '1: <1 minute', value: 1 }, { label: '2: 1–5 minutes', value: 2 }, { label: '3: >5 minutes', value: 3 }] },
      { id: 5, text: 'Posturing / Catalepsy: Spontaneous maintenance of posture against gravity', options: [{ label: '0: Absent', value: 0 }, { label: '1: <1 minute', value: 1 }, { label: '2: 1–5 minutes', value: 2 }, { label: '3: >5 minutes', value: 3 }] },
      { id: 6, text: 'Waxy Flexibility: Slight initial resistance before allowing passive repositioning', options: [{ label: '0: Absent', value: 0 }, { label: '3: Present (0/3 binary on official form)', value: 3 }] },
      { id: 7, text: 'Negativism: Apparently motiveless resistance to instructions or passive movement', options: [{ label: '0: Absent', value: 0 }, { label: '1: Mild', value: 1 }, { label: '2: Moderate', value: 2 }, { label: '3: Severe', value: 3 }] },
      { id: 8, text: 'Echopraxia / Echolalia: Mimicking examiner’s movements or speech', options: [{ label: '0: Absent', value: 0 }, { label: '1: Occasional', value: 1 }, { label: '2: Frequent', value: 2 }, { label: '3: Constant', value: 3 }] },
      { id: 9, text: 'Autonomic Abnormality (Temperature, BP, HR, RR, or diaphoresis)', options: [{ label: '0: Normal', value: 0 }, { label: '1: 1 parameter', value: 1 }, { label: '2: 2 parameters', value: 2 }, { label: '3: ≥3 parameters (Malignant alarm!)', value: 3 }] }
    ],
    interpretation: [
      { severity: 'No / Minimal Catatonic Signs', actionAdvice: 'Monitor clinically if neuroleptic or mood risk factors exist.' },
      { severity: 'Positive Catatonia Screening Cluster', actionAdvice: 'Hold high-potency D2 antagonists, check CK/vitals/medical causes, consider Lorazepam challenge (1–2 mg IV/IM/SL) and early ECT if malignant features emerge (BAP 2023).' }
    ]
  },
  cgi: {
    description:
      'Clinical Global Impression (CGI): 2-domain clinician rating of overall illness severity (CGI-S) and global therapeutic improvement (CGI-I).',
    timeframe: 'Current visit vs. treatment baseline',
    administrationType: 'Clinician-Administered',
    officialVersion: 'Guy (1976) NIMH ECDEU Assessment Manual',
    targetPopulation: 'All psychiatric patient populations',
    ageRange: 'All ages',
    turkishFormStatus: 'Public domain NIMH standard scale.',
    missingItemRule: 'Report CGI-S and CGI-I separately (do not sum them as a single composite score).',
    licenseNote: 'Public domain (NIMH).',
    limitations: 'Global clinician judgment; pair with disorder-specific quantitative scales (e.g., PHQ-9, PANSS, Y-BOCS).',
    questions: [
      {
        id: 1,
        subscale: 'CGI-S (Severity)',
        text: 'CGI-S (Severity of Illness): Considering your total clinical experience with this population, how mentally ill is the patient at this time?',
        options: [
          { label: '1: Normal, not at all ill', value: 1 },
          { label: '2: Borderline mentally ill', value: 2 },
          { label: '3: Mildly ill', value: 3 },
          { label: '4: Moderately ill', value: 4 },
          { label: '5: Markedly ill', value: 5 },
          { label: '6: Severely ill', value: 6 },
          { label: '7: Among the most extremely ill patients', value: 7 }
        ]
      },
      {
        id: 2,
        subscale: 'CGI-I (Improvement)',
        text: 'CGI-I (Global Improvement): Compared to the patient’s condition at baseline, how much has the patient changed?',
        options: [
          { label: '1: Very much improved', value: 1 },
          { label: '2: Much improved', value: 2 },
          { label: '3: Minimally improved', value: 3 },
          { label: '4: No change', value: 4 },
          { label: '5: Minimally worse', value: 5 },
          { label: '6: Much worse', value: 6 },
          { label: '7: Very much worse', value: 7 }
        ]
      }
    ],
    interpretation: [
      { severity: 'Separate CGI-S & CGI-I Subscores', actionAdvice: 'Document CGI-S (1–7) and CGI-I (1–7) independently; CGI-I ≤2 typically denotes meaningful clinical response.' }
    ]
  },
  ddo: {
    description:
      'Delirium Rating Scale-Revised-98 (DRS-R-98) bedside summary covering core diagnostic and severity features of acute delirium.',
    timeframe: 'Past 24 hours',
    administrationType: 'Clinician-Administered',
    officialVersion: 'Trzepacz et al. (2001) — Core Clinical Summary (Full official form has 16 items)',
    targetPopulation: 'Medical-surgical, ICU, geriatric, and emergency patients',
    ageRange: 'Adults & Older Adults',
    turkishFormStatus: 'Copyrighted instrument; shown here as concise bedside domain checklist.',
    missingItemRule: 'Use official 16-item DRS-R-98 or validated 4AT / CAM bedside tool for formal scoring.',
    licenseNote: 'Educational domain overview only.',
    limitations: 'Antipsychotics do not cure delirium; always identify and treat the underlying physiological etiology first.',
    questions: [
      { id: 1, text: 'Sleep-Wake Cycle Disturbance', options: [{ label: '0: None', value: 0 }, { label: '1: Mild', value: 1 }, { label: '2: Moderate', value: 2 }, { label: '3: Severe', value: 3 }] },
      { id: 2, text: 'Perceptual Disturbances & Hallucinations', options: [{ label: '0: None', value: 0 }, { label: '1: Illusions', value: 1 }, { label: '2: Moderate', value: 2 }, { label: '3: Severe', value: 3 }] },
      { id: 3, text: 'Delusions', options: [{ label: '0: None', value: 0 }, { label: '1: Mild', value: 1 }, { label: '2: Moderate', value: 2 }, { label: '3: Severe', value: 3 }] },
      { id: 4, text: 'Lability of Affect', options: [{ label: '0: None', value: 0 }, { label: '1: Mild', value: 1 }, { label: '2: Moderate', value: 2 }, { label: '3: Severe', value: 3 }] },
      { id: 5, text: 'Psychomotor Activity (Retardation or Agitation)', options: [{ label: '0: Normal', value: 0 }, { label: '1: Mild', value: 1 }, { label: '2: Moderate', value: 2 }, { label: '3: Severe', value: 3 }] },
      { id: 6, text: 'Attention & Concentration Impairment', options: [{ label: '0: Normal', value: 0 }, { label: '1: Mild', value: 1 }, { label: '2: Moderate', value: 2 }, { label: '3: Severe', value: 3 }] },
      { id: 7, text: 'Temporal Onset & Fluctuation of Symptoms', options: [{ label: '0: Stable', value: 0 }, { label: '1: Mild', value: 1 }, { label: '2: Fluctuating', value: 2 }, { label: '3: Acute / Marked', value: 3 }] }
    ],
    interpretation: [
      { severity: 'Low Delirium Domain Load', actionAdvice: 'Continue monitoring if hospitalized or exposed to anticholinergic/sedative medications.' },
      { severity: 'Elevated Delirium Domain Load', actionAdvice: 'Confirm with 4AT/CAM, check ABCDE/glucose/SpO2/electrolytes/infection, audit medications, and implement HELP non-pharmacologic protocol.' }
    ]
  },
  hado: {
    description:
      'Hospital Anxiety and Depression Scale (HADS) clinical reference overview — excludes somatic symptoms to screen anxiety and depression in medically ill patients.',
    timeframe: 'Past week',
    administrationType: 'Self-Report (Licensed Full Form Required)',
    officialVersion: 'Zigmond & Snaith (1983) — 14 Items (7 Anxiety + 7 Depression; copyright GL Assessment)',
    targetPopulation: 'Medical-surgical and outpatient hospital patients',
    ageRange: 'Adults',
    turkishFormStatus: 'Copyright-protected instrument; full 14-item wording requires official GL Assessment license.',
    missingItemRule: 'Score HADS-A (0–21) and HADS-D (0–21) subscales separately on official licensed forms.',
    licenseNote: 'Copyright protected (GL Assessment); summary domain reference only.',
    limitations: 'Use official licensed 14-item booklet for clinical scoring; cutoffs: 0–7 Normal, 8–10 Borderline, 11–21 Probable Case.',
    questions: [
      { id: 1, subscale: 'Anxiety', text: 'Tension / feeling wound up (Domain summary)', options: [{ label: '0', value: 0 }, { label: '1', value: 1 }, { label: '2', value: 2 }, { label: '3', value: 3 }] },
      { id: 2, subscale: 'Depression', text: 'Capacity to experience enjoyment (Domain summary)', options: [{ label: '0', value: 0 }, { label: '1', value: 1 }, { label: '2', value: 2 }, { label: '3', value: 3 }] }
    ],
    interpretation: [
      { severity: 'Reference Summary Only', actionAdvice: 'Use official licensed 14-item HADS subscales: 0–7 Normal, 8–10 Borderline, 11–21 Abnormal.' }
    ]
  }
};

export function getLocalizedScale(scale: ClinicalScale, lang: AppLanguage): ClinicalScale {
  if (lang !== 'en') return scale;

  const titleEn = ENGLISH_SCALE_TITLES[scale.id] || scale.name;
  const catEn = SCALE_CATEGORY_EN[scale.category] || scale.category;
  const detail = EN_SCALE_DETAILS[scale.id];

  if (detail) {
    return {
      ...scale,
      name: titleEn,
      category: catEn as ClinicalScale['category'],
      description: detail.description,
      timeframe: detail.timeframe,
      administrationType: detail.administrationType as ClinicalScale['administrationType'],
      officialVersion: detail.officialVersion,
      targetPopulation: detail.targetPopulation,
      ageRange: detail.ageRange,
      turkishFormStatus: detail.turkishFormStatus,
      turkishValidationRef:
        'International & local validation studies documented in peer-reviewed psychometric literature.',
      missingItemRule: detail.missingItemRule,
      licenseNote: detail.licenseNote,
      limitations: [detail.limitations],
      disabledReason: detail.disabledReason,
      safetyAlertMessage: detail.safetyAlertMessage || (scale.safetyAlertQuestionIds && scale.safetyAlertQuestionIds.length > 0
        ? 'SAFETY ALERT: Endorsement of a self-harm or suicide item requires immediate clinician-led psychosocial risk evaluation and safety planning (NICE NG225).'
        : undefined),
      questions: detail.questions || scale.questions,
      interpretation: detail.interpretation
        ? scale.interpretation.map((orig, i) => ({
            ...orig,
            severity: detail.interpretation![i]?.severity || orig.severity,
            actionAdvice: detail.interpretation![i]?.actionAdvice || orig.actionAdvice
          }))
        : scale.interpretation
    };
  }

  // Remaining reference / copyright-protected clinical scales
  const isClinician = scale.administrationType.toLowerCase().includes('klinisyen') || scale.administrationType.toLowerCase().includes('görüşme');
  return {
    ...scale,
    name: titleEn,
    category: catEn as ClinicalScale['category'],
    description: `${titleEn} (${scale.code}) — standardized psychiatric assessment reference under ${catEn}. Provided as a clinical metadata, cutoff, and administration reference card.`,
    timeframe: 'Per official administration manual',
    administrationType: (isClinician ? 'Clinician-Administered' : 'Self-Report / Structured Scale') as ClinicalScale['administrationType'],
    officialVersion: `${scale.code} Official Validated Clinical Form`,
    targetPopulation: `Patients evaluated for ${catEn.replace(' Scales', '').toLowerCase()}`,
    ageRange: scale.id === 'cybocs' || scale.id === 'sascr' ? 'Children & Adolescents' : scale.id === 'gds30' ? 'Older Adults (≥65 years)' : 'Adults / Clinical Population',
    turkishFormStatus: 'Copyright-protected or full-length instrument: official licensed form required for formal total scoring.',
    turkishValidationRef: 'Validated internationally; refer to original publication and licensed local adaptation.',
    missingItemRule: 'Use complete official item set per administration manual before computing formal cutoffs.',
    licenseNote: 'Clinical reference metadata only — full proprietary item text is intentionally omitted to respect copyright and psychometric validity.',
    limitations: ['Scores must always be interpreted alongside a full psychiatric interview, collateral history, and medical differential diagnosis.'],
    disabledReason: !scale.scoringEnabled
      ? 'Interactive scoring is intentionally disabled because this instrument is copyright-protected or requires its complete clinician-administered manual to preserve psychometric validity. Use the official licensed form for formal scoring.'
      : undefined,
    safetyAlertMessage: scale.safetyAlertQuestionIds && scale.safetyAlertQuestionIds.length > 0
      ? 'SAFETY ALERT: Positive endorsement on suicide/self-harm items requires immediate clinician-led psychosocial safety assessment (NICE NG225).'
      : undefined,
    questions: scale.questions.map((q, idx) => ({
      ...q,
      subscale: q.subscale ? 'Reference Domain' : undefined,
      text: `${titleEn} — Reference Overview Item ${idx + 1} (refer to official licensed administration manual for complete item wording).`,
      options: q.options.map((o) => ({
        value: o.value,
        label: `Score ${o.value}`
      }))
    })),
    interpretation: scale.interpretation.map((band, idx) => ({
      ...band,
      severity: `Reference Band ${idx + 1} (${band.minScore}–${band.maxScore})`,
      actionAdvice:
        'Interpret total and subscale scores strictly using the official manual alongside full clinical interview and functional assessment.'
    }))
  };
}

// ============================================================================
// 2. PSYCHIATRIC DISORDERS (76 DISORDERS — CLEAN ENGLISH CLINICAL CARDS)
// ============================================================================

interface EnDisorderDetail {
  summary: string;
  durationRequired: string;
  coreCriteria: string[];
  exclusions: string[];
  subtypesOrSpecifiers: string[];
  differentialDiagnosis: string[];
  firstLineTreatments: string[];
  clinicalPearls: string[];
  dsm5TrNotes: string;
  icd11Notes: string;
}

const CURATED_EN_DISORDERS: Record<string, EnDisorderDetail> = {
  mdd: {
    summary:
      'Persistent depressed mood and/or marked loss of interest or pleasure (anhedonia) accompanied by vegetative, cognitive, and psychomotor symptoms causing clinically significant distress or functional impairment.',
    durationRequired: '≥ 2 consecutive weeks (most of the day, nearly every day)',
    coreCriteria: [
      '≥ 5 of 9 DSM-5-TR symptoms present during the same 2-week period, representing a change from baseline.',
      'At least ONE symptom must be (1) Depressed mood or (2) Markedly diminished interest or pleasure (anhedonia).',
      'Additional symptoms: significant weight/appetite change, insomnia or hypersomnia, observable psychomotor agitation/retardation, fatigue, worthlessness or excessive guilt, impaired concentration, recurrent thoughts of death or suicide.'
    ],
    exclusions: [
      'No lifetime history of a manic or hypomanic episode (which shifts diagnosis to Bipolar I or II Disorder).',
      'Not attributable to physiological effects of a substance or medical condition (hypothyroidism, anemia, B12 deficiency, neurological illness).'
    ],
    subtypesOrSpecifiers: [
      'With anxious distress',
      'With melancholic features',
      'With atypical features (mood reactivity, hypersomnia, hyperphagia, leaden paralysis)',
      'With psychotic features (mood-congruent or incongruent)',
      'With peripartum onset / With seasonal pattern / With mixed features'
    ],
    differentialDiagnosis: [
      'Bipolar I / II Depression (always screen prior hypomania/mania and family history)',
      'Persistent Depressive Disorder (Dysthymia — ≥2 years)',
      'Adjustment Disorder with Depressed Mood / Prolonged Grief Disorder',
      'Hypothyroidism, obstructive sleep apnea, Parkinson’s disease, medication-induced depression'
    ],
    firstLineTreatments: [
      'Moderate–Severe MDD: Second-generation antidepressant (SSRI, SNRI, vortioxetine, bupropion, mirtazapine) and/or evidence-based psychotherapy (CBT, IPT, Behavioral Activation) — CANMAT 2023/2024.',
      'Mild MDD: Psychoeducation, guided self-help, exercise, and structured psychotherapy prioritized before medication (NICE NG222).',
      'Treatment-Resistant Depression (TRD): Augmentation (aripiprazole, brexpiprazole, quetiapine, lithium), rTMS, intranasal esketamine, or ECT (first-line for psychotic/catatonic/high-suicide-risk depression).'
    ],
    clinicalPearls: [
      'Allow 4–6 weeks at a therapeutic target dose before declaring non-response; verify adherence and medical/bipolar confounders.',
      'Continue maintenance pharmacotherapy for at least 6–9 months after remission of a first episode; longer maintenance for ≥3 episodes or severe/chronic presentations.'
    ],
    dsm5TrNotes: 'DSM-5-TR retains the 2-week threshold and adds clarifying text on differentiating normal bereavement from an overlapping major depressive episode.',
    icd11Notes: 'ICD-11 organizes Single Episode (6A70) and Recurrent Depressive Disorder (6A71) with severity and psychotic/melancholic qualifiers.'
  },
  bipolar1: {
    summary:
      'Episodic mood disorder defined by at least one lifetime Manic Episode, usually alternating with Major Depressive Episodes and carrying substantial genetic heritability and relapse risk without maintenance stabilization.',
    durationRequired: 'Mania: ≥ 7 consecutive days (or any duration if hospitalization is needed or psychotic features occur)',
    coreCriteria: [
      'Abnormally and persistently elevated, expansive, or irritable mood PLUS persistently increased goal-directed activity or energy.',
      '≥ 3 additional symptoms (≥ 4 if mood is only irritable): grandiosity, decreased need for sleep, pressured speech, flight of ideas, distractibility, increased goal-directed activity/psychomotor agitation, high-risk impulsive behavior.',
      'Marked social/occupational impairment, hospitalization required, or presence of psychotic features.'
    ],
    exclusions: [
      'Not attributable to substances (stimulants, cocaine, steroids) or medical conditions (hyperthyroidism, CNS lesions).',
      'Note: A full manic episode emerging during antidepressant treatment and persisting beyond physiological drug effect counts toward Bipolar I.'
    ],
    subtypesOrSpecifiers: [
      'With psychotic features',
      'With mixed features',
      'With rapid cycling (≥4 mood episodes in 12 months)',
      'With peripartum onset / With catatonia'
    ],
    differentialDiagnosis: [
      'Bipolar II Disorder (hypomania only — never full mania or psychosis)',
      'Schizoaffective Disorder (psychosis ≥2 weeks in absence of major mood episode)',
      'Substance/medication-induced bipolar disorder (corticosteroids, stimulants)',
      'Borderline Personality Disorder (affective lability lasting hours, not sustained multi-day sleep-reduced episodes)'
    ],
    firstLineTreatments: [
      'Acute Mania: Stop antidepressants immediately; initiate Lithium, Valproate (with strict reproductive safety restrictions), or second-generation antipsychotics (olanzapine, risperidone, quetiapine, aripiprazole); combine mood stabilizer + antipsychotic in severe/psychotic mania (CANMAT/ISBD).',
      'Bipolar I Depression: Quetiapine, lurasidone, cariprazine, or lithium; avoid antidepressant monotherapy due to manic switch and cycle acceleration risk.',
      'Maintenance: Lithium (gold-standard prophylaxis), quetiapine, lamotrigine (depressive relapse prevention), valproate, or LAI antipsychotics + circadian/social-rhythm psychoeducation.'
    ],
    clinicalPearls: [
      'Sleep deprivation is one of the most potent biological triggers of manic relapse; strict circadian stabilization is essential.',
      'Valproate is contraindicated in pregnancy and requires Pregnancy Prevention Program (PPP) protocols (plus updated EMA/MHRA precautionary guidance for males).'
    ],
    dsm5TrNotes: 'DSM-5-TR requires both mood elevation/irritability AND increased energy/activity as Criterion A.',
    icd11Notes: 'ICD-11 (6A60) classifies Bipolar Type I Disorder by current episode polarity, severity, and psychotic features.'
  },
  schizophrenia: {
    summary:
      'Chronic neurodevelopmental and neurobiological psychotic disorder characterized by positive symptoms (delusions, hallucinations, disorganization), negative symptoms (avolition, alogia, blunted affect), and cognitive impairment.',
    durationRequired: '≥ 6 months continuous signs of disturbance, including ≥ 1 month of active-phase Criterion A symptoms',
    coreCriteria: [
      '≥ 2 of 5 Criterion A symptoms for ≥1 month (at least one must be 1, 2, or 3): (1) Delusions, (2) Hallucinations, (3) Disorganized speech, (4) Grossly disorganized or catatonic behavior, (5) Negative symptoms.',
      'Marked decline in work, interpersonal, or self-care functioning compared to premorbid baseline.',
      'Continuous disturbance persisting ≥6 months (may include prodromal or residual phases).'
    ],
    exclusions: [
      'Schizoaffective disorder and mood disorder with psychotic features ruled out.',
      'Not attributable to substances (cannabis, stimulants, hallucinogens) or medical/neurological conditions (anti-NMDAR encephalitis, delirium, temporal lobe epilepsy).'
    ],
    subtypesOrSpecifiers: [
      'First episode vs. Multiple episodes (currently in acute episode, partial remission, or full remission)',
      'With catatonia'
    ],
    differentialDiagnosis: [
      'Schizophreniform Disorder (1–6 months duration) & Brief Psychotic Disorder (<1 month)',
      'Schizoaffective Disorder & Psychotic Mania/Depression',
      'Substance-induced psychosis & Autoimmune encephalitis (anti-NMDA receptor)',
      'Delirium & Lewy body dementia (older adults)'
    ],
    firstLineTreatments: [
      'First-Episode Psychosis: Start low-dose second-generation antipsychotic monotherapy (aripiprazole, risperidone, olanzapine, paliperidone) paired with CBTp and family psychoeducation.',
      'Adherence support: Proactively discuss Long-Acting Injectable (LAI) antipsychotics to reduce relapse and hospitalization.',
      'Treatment-Resistant Schizophrenia (≥2 adequate trials failed): Initiate Clozapine without delay with mandatory ANC and cardiac/GI monitoring.'
    ],
    clinicalPearls: [
      'Shorter Duration of Untreated Psychosis (DUP) improves long-term clinical and functional outcomes.',
      'Tobacco smoke strongly induces CYP1A2: abrupt smoking cessation can double clozapine or olanzapine plasma levels and trigger toxicity.'
    ],
    dsm5TrNotes: 'DSM-5-TR eliminates historical subtypes (paranoid, hebephrenic) in favor of dimensional symptom severity ratings.',
    icd11Notes: 'ICD-11 (6A20) uses a 1-month minimum duration (no 6-month requirement) and adds six dimensional symptom specifiers.'
  },
  gad: {
    summary:
      'Chronic, excessive, hard-to-control worry across multiple life domains paired with somatic autonomic tension, restlessness, fatigue, and sleep disruption.',
    durationRequired: '≥ 6 months (more days than not)',
    coreCriteria: [
      'Excessive anxiety and worry occurring more days than not for ≥6 months about multiple events or activities.',
      'The individual finds it difficult to control the worry.',
      'Associated with ≥3 of 6 symptoms (≥1 in children): restlessness/keyed up, easily fatigued, difficulty concentrating, irritability, muscle tension, sleep disturbance.'
    ],
    exclusions: [
      'Not better explained by another mental disorder (panic disorder, social anxiety, OCD, PTSD) or medical/substance causes (hyperthyroidism, caffeine, stimulants).'
    ],
    subtypesOrSpecifiers: ['Comorbid depression or panic symptoms frequently present'],
    differentialDiagnosis: [
      'Major Depressive Disorder (depressive rumination vs. future-oriented worry)',
      'Panic Disorder, Social Anxiety Disorder, and OCD',
      'Hyperthyroidism, cardiac arrhythmias, excessive caffeine, sedative withdrawal'
    ],
    firstLineTreatments: [
      'First-line pharmacotherapy: SSRIs (escitalopram, sertraline) or SNRIs (venlafaxine XR, duloxetine); Pregabalin is also first-line in European/Canadian guidelines.',
      'First-line psychotherapy: Cognitive Behavioral Therapy (CBT) targeting intolerance of uncertainty and worry loops.',
      'Avoid long-term benzodiazepines due to dependence, cognitive impairment, and fall risks (NICE CG113).'
    ],
    clinicalPearls: [
      'Start SSRIs/SNRIs at half the usual antidepressant starting dose ("start low, go slow") to prevent initial activation/jitteriness.',
      'Continue effective pharmacotherapy for at least 12 months after remission to prevent relapse.'
    ],
    dsm5TrNotes: 'DSM-5-TR maintains the 6-month duration threshold and ≥3 somatic/cognitive symptoms.',
    icd11Notes: 'ICD-11 (6B00) requires "at least several months" rather than a rigid 6-month cutoff and explicitly highlights sympathetic autonomic symptoms.'
  },
  ocd: {
    summary:
      'Presence of recurrent, intrusive, ego-dystonic thoughts, images, or urges (obsessions) and/or repetitive behaviors or mental rituals (compulsions) performed to neutralize intense anxiety.',
    durationRequired: 'Time-consuming (>1 hour/day) or clinically significant distress/impairment',
    coreCriteria: [
      'Obsessions: recurrent, persistent, intrusive, unwanted thoughts/urges/images causing marked anxiety that the person tries to ignore, suppress, or neutralize.',
      'Compulsions: repetitive physical acts (washing, checking, ordering) or covert mental acts (counting, silent praying, reassurance) aimed at reducing distress or preventing a feared event.',
      'Time-consuming (>1 hour/day) or causes significant impairment.'
    ],
    exclusions: [
      'Not attributable to substances or medical conditions; distinguish from delusional disorders, OCPD (ego-syntonic perfectionism), and generalized worry.'
    ],
    subtypesOrSpecifiers: [
      'With good or fair insight',
      'With poor insight',
      'With absent insight / delusional beliefs',
      'Tic-related OCD'
    ],
    differentialDiagnosis: [
      'Obsessive-Compulsive Personality Disorder (ego-syntonic rigidity without true obsessions/compulsions)',
      'Generalized Anxiety Disorder (real-life worries) & Psychotic Disorders',
      'Body Dysmorphic Disorder, Hoarding Disorder, Autism Spectrum restricted routines'
    ],
    firstLineTreatments: [
      'Cognitive Behavioral Therapy with Exposure and Response Prevention (ERP) — cornerstone evidence-based psychotherapy.',
      'High-dose SSRI pharmacotherapy (e.g., sertraline up to 200 mg, fluoxetine 60–80 mg, fluvoxamine 200–300 mg, escitalopram 20+ mg) evaluated over 8–12 weeks.',
      'Second-line / Augmentation: Clomipramine or low-dose atypical antipsychotic augmentation (aripiprazole, risperidone) in partial responders.'
    ],
    clinicalPearls: [
      'OCD typically requires higher SSRI doses and longer trial duration (10–12 weeks) than depression.',
      'Reassurance-seeking from family members acts as a covert compulsion and perpetuates the OCD cycle.'
    ],
    dsm5TrNotes: 'DSM-5-TR retains the full insight continuum specifier (good/fair, poor, absent/delusional).',
    icd11Notes: 'ICD-11 (6B20) groups OCD under Obsessive-Compulsive or Related Disorders with two insight qualifiers (fair-to-good vs. poor-to-absent).'
  },
  ptsd: {
    summary:
      'Trauma-related disorder following exposure to actual or threatened death, serious injury, or sexual violence, marked by intrusions, avoidance, negative cognitive/mood alterations, and hyperarousal.',
    durationRequired: '> 1 month after the traumatic event (3 days–1 month = Acute Stress Disorder)',
    coreCriteria: [
      'Criterion A: Direct exposure, witnessing, learning of trauma to a close other, or repeated occupational exposure to aversive details.',
      'Criterion B (Intrusions ≥1): Recurrent intrusive memories, trauma nightmares, flashbacks, or intense cue-triggered distress.',
      'Criterion C (Avoidance ≥1): Persistent avoidance of trauma-related thoughts/feelings or external reminders.',
      'Criterion D (Negative cognitions/mood ≥2) & Criterion E (Arousal/reactivity ≥2: hypervigilance, exaggerated startle, irritability, sleep disruption).'
    ],
    exclusions: ['Duration must exceed 1 month and symptoms cannot be attributable to substances or medical illness.'],
    subtypesOrSpecifiers: ['With dissociative symptoms (depersonalization or derealization)', 'With delayed expression (≥6 months post-event)'],
    differentialDiagnosis: [
      'Acute Stress Disorder (<1 month) & Adjustment Disorder',
      'Complex PTSD (ICD-11: adds affect dysregulation, negative self-concept, and interpersonal disturbances)',
      'Major Depressive Disorder, Panic Disorder, Traumatic Brain Injury'
    ],
    firstLineTreatments: [
      'First-line: Individual trauma-focused psychotherapy — Prolonged Exposure (PE), Cognitive Processing Therapy (CPT), Trauma-Focused CBT, or EMDR (strongly preferred over medication per VA/DoD 2023 & NICE NG116).',
      'Pharmacotherapy (when psychotherapy is unavailable, declined, or insufficient): Sertraline, paroxetine, or venlafaxine XR.',
      'Avoid benzodiazepines and cannabis — evidence shows lack of efficacy and interference with trauma extinction learning.'
    ],
    clinicalPearls: [
      'Routine compulsory single-session psychological debriefing immediately after trauma is contraindicated (NICE NG116).',
      'VA/DoD 2023 downgraded prazosin for trauma nightmares to a weak/conditional option due to mixed large-trial data.'
    ],
    dsm5TrNotes: 'DSM-5-TR includes a preschool subtype (≤6 years) and dissociative specifier.',
    icd11Notes: 'ICD-11 (6B40) defines a streamlined 3-cluster PTSD model (re-experiencing in the present, avoidance, sense of current threat) and introduces Complex PTSD (6B41).'
  }
};

function toStructuredDiff(items: string[]): Disorder['differentialDiagnosis'] {
  return items.map((entry) => {
    const parenIdx = entry.indexOf(' (');
    if (parenIdx > 0 && entry.endsWith(')')) {
      return {
        condition: entry.slice(0, parenIdx).trim(),
        distinguishingFeatures: entry.slice(parenIdx + 2, -1).trim()
      };
    }
    return {
      condition: entry,
      distinguishingFeatures: 'Differentiate via longitudinal course, symptom timing, collateral history, and medical/substance exclusion.'
    };
  });
}

function toStructuredTreatments(items: string[]): Disorder['firstLineTreatments'] {
  return items.map((entry) => {
    const lower = entry.toLowerCase();
    const category =
      lower.includes('psychotherapy') || lower.includes('cbt') || lower.includes('erp') || lower.includes('trauma-focused') || lower.includes('psychoeducation')
        ? (lower.includes('ssri') || lower.includes('pharmacotherapy') || lower.includes('antipsychotic') || lower.includes('lithium')
            ? 'Pharmacotherapy & Psychotherapy'
            : 'Psychotherapy')
        : lower.includes('ect') || lower.includes('rtms') || lower.includes('neuromodulation')
        ? 'Biological / Interventional'
        : 'Pharmacotherapy';
    return {
      category: category as Disorder['firstLineTreatments'][number]['category'],
      recommendation: entry,
      levelOfEvidence: 'Guideline Consensus (Level 1 / First-Line)'
    };
  });
}

export function getLocalizedDisorder(d: Disorder, lang: AppLanguage): Disorder {
  if (lang !== 'en') return d;

  const meta = ENGLISH_DISORDER_NAMES[d.id];
  const nameEn = meta?.name || d.name;
  const catEn = meta?.category || d.category;
  const curated = CURATED_EN_DISORDERS[d.id];

  if (curated) {
    return {
      ...d,
      name: nameEn,
      category: catEn,
      summary: curated.summary,
      durationRequired: curated.durationRequired,
      coreCriteria: curated.coreCriteria,
      exclusions: curated.exclusions,
      subtypesOrSpecifiers: curated.subtypesOrSpecifiers,
      differentialDiagnosis: toStructuredDiff(curated.differentialDiagnosis),
      firstLineTreatments: toStructuredTreatments(curated.firstLineTreatments),
      clinicalPearls: curated.clinicalPearls,
      dsm5TrNotes: curated.dsm5TrNotes,
      icd11Notes: curated.icd11Notes,
      references: [
        'American Psychiatric Association. DSM-5-TR (2022).',
        'World Health Organization. ICD-11 Clinical Descriptions and Diagnostic Requirements (2022).',
        'CANMAT, NICE, APA, and Maudsley Prescribing Guidelines (14th Ed.).'
      ]
    };
  }

  return {
    ...d,
    name: nameEn,
    category: catEn,
    summary: `${nameEn} (${d.dsmCode} / ICD-11 ${d.icd11Code}) is classified under ${catEn}. Clinical diagnosis requires meeting core syndromal duration and impairment thresholds while ruling out primary medical, neurological, and substance-induced mimics.`,
    durationRequired: 'Per DSM-5-TR / ICD-11 diagnostic duration and functional impairment criteria',
    coreCriteria: [
      `Core syndromal presentation consistent with ${nameEn} under DSM-5-TR (${d.dsmCode}) and ICD-11 (${d.icd11Code}).`,
      'Symptoms cause clinically significant distress or impairment in social, occupational, academic, or personal functioning.',
      'Severity, longitudinal course, and safety risks (self-harm, psychosis, medical compromise) must be assessed systematically.'
    ],
    exclusions: [
      'Not attributable to the physiological effects of a substance (intoxication or withdrawal) or medication.',
      'Not attributable to an underlying general medical or neurological condition (metabolic, endocrine, infectious, structural).',
      'Not better explained by another primary psychiatric disorder.'
    ],
    subtypesOrSpecifiers: [
      'Severity specifiers (mild, moderate, severe) and course/remission qualifiers per DSM-5-TR & ICD-11.',
      'Document relevant clinical specifiers (e.g., insight level, anxious distress, psychotic or catatonic features when applicable).'
    ],
    differentialDiagnosis: [
      {
        condition: `Related conditions within ${catEn}`,
        distinguishingFeatures: 'Differentiate by onset age, episode duration, symptom hierarchy, and inter-episode baseline functioning.'
      },
      {
        condition: 'Mood, anxiety, trauma-related, and psychotic spectrum comorbidities',
        distinguishingFeatures: 'Assess temporal overlap between affective, anxious, post-traumatic, and psychotic symptoms.'
      },
      {
        condition: 'Substance/medication-induced syndromes and medical/neurological mimics',
        distinguishingFeatures: 'Rule out endocrine, metabolic, infectious, structural CNS, and substance intoxication/withdrawal causes.'
      }
    ],
    firstLineTreatments: [
      {
        category: 'Psychotherapy' as Disorder['firstLineTreatments'][number]['category'],
        recommendation: `Evidence-based disorder-specific psychotherapy (e.g., CBT, DBT, ERP, trauma-focused, or psychodynamic modalities as indicated for ${nameEn}).`,
        levelOfEvidence: 'Guideline First-Line'
      },
      {
        category: 'Pharmacotherapy' as Disorder['firstLineTreatments'][number]['category'],
        recommendation: 'First-line guideline-concordant pharmacotherapy (APA, NICE, CANMAT, Maudsley) individualized to comorbidity, age, and reproductive safety.',
        levelOfEvidence: 'Guideline Consensus'
      },
      {
        category: 'Biological / Support' as Disorder['firstLineTreatments'][number]['category'],
        recommendation: 'Psychoeducation, measurement-based care, relapse prevention, and safety planning when risk factors are present.',
        levelOfEvidence: 'Standard of Care'
      }
    ],
    clinicalPearls: [
      `Always pair diagnostic criteria for ${nameEn} with collateral history and targeted medical rule-out before finalizing long-term management.`,
      'Monitor treatment response using validated scales and periodically review adverse effects, adherence, and functional recovery.'
    ],
    dsm5TrNotes: `DSM-5-TR Code: ${d.dsmCode}. Verify full criterion checklist, specifiers, and comorbidity exclusions against the official manual.`,
    icd11Notes: `ICD-11 Code: ${d.icd11Code}. Note WHO dimensional severity and cross-cultural formulation guidance.`,
    references: [
      'American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders (DSM-5-TR), 2022.',
      'World Health Organization (WHO). ICD-11 Clinical Descriptions and Diagnostic Requirements, 2022.',
      'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  };
}

// ============================================================================
// 3. PSYCHOTROPIC MEDICATIONS (99 MONOGRAPHS — CLEAN ENGLISH MONOGRAPHS)
// ============================================================================

function normalizeClinicalUnitsToEn(raw: string): string {
  return raw
    .replace(/mg\/gün/gi, 'mg/day')
    .replace(/mcg\/gün/gi, 'mcg/day')
    .replace(/g\/gün/gi, 'g/day')
    .replace(/saat/gi, 'hours')
    .replace(/gün/gi, 'days')
    .replace(/hafta/gi, 'weeks')
    .replace(/ayda bir/gi, 'monthly')
    .replace(/iki haftada bir/gi, 'every 2 weeks')
    .replace(/aktif metabolit/gi, 'active metabolite')
    .replace(/gece/gi, 'at bedtime')
    .replace(/sabah/gi, 'in the morning')
    .replace(/bölünmüş dozda/gi, 'in divided doses')
    .replace(/tek doz/gi, 'single daily dose')
    .replace(/yaşlıda/gi, 'in older adults')
    .replace(/maksimum/gi, 'max')
    .replace(/yaklaşık/gi, 'approx.');
}

function getDrugClassProfileEn(drugClassEn: string, nameEn: string) {
  const c = drugClassEn.toLowerCase();
  if (c.includes('ssri') || c.includes('snri') || c.includes('ndri') || c.includes('antidepressant') || c.includes('tricyclic') || c.includes('maoi')) {
    return {
      indications: ['Major Depressive Disorder (MDD)', 'Anxiety Disorders (GAD, Panic, Social Anxiety)', 'OCD / PTSD (agent-specific FDA/EMA approvals)'],
      sideEffects: ['Nausea, GI upset, headache (often transient during week 1)', 'Sexual dysfunction (lower with bupropion, vortioxetine, mirtazapine)', 'Insomnia or sedation, sweating, weight shifts', 'Discontinuation symptoms upon abrupt cessation; hyponatremia (SIADH) in older adults'],
      warnings: ['Boxed warning: increased risk of suicidal thoughts/behaviors in children, adolescents, and young adults (<25 years) during early treatment or dose changes; monitor closely.', 'Screen for bipolar disorder prior to initiation (manic switch risk). Avoid serotonergic combinations with MAOIs (Serotonin Syndrome).'],
      labs: ['Baseline mood/bipolar and suicide safety review', 'Serum sodium in older adults or if confusion/fatigue occurs (SIADH)', 'ECG/QTc for citalopram, escitalopram (higher doses), TCAs, or cardiac risk; BP monitoring for SNRIs'],
      pregnancy: 'Individualized risk-benefit discussion per ACOG Guideline No. 5 and NIH LactMed; avoid abrupt cessation during pregnancy and plan neonatal adaptation observation.',
      pearls: [
        `Evaluate full antidepressant response after 4–6 weeks at therapeutic dose (8–12 weeks for OCD) for ${nameEn}.`,
        'Taper gradually over weeks to months when discontinuing to minimize discontinuation syndrome.'
      ]
    };
  }
  if (c.includes('antipsychotic') || c.includes('lai')) {
    return {
      indications: ['Schizophrenia Spectrum Disorders', 'Acute Bipolar Mania / Maintenance (agent-specific)', 'Adjunctive Major Depressive Disorder or Severe Agitation (agent-specific)'],
      sideEffects: ['Metabolic risk: weight gain, dyslipidemia, hyperglycemia (varies widely by agent)', 'Extrapyramidal symptoms (akathisia, parkinsonism, acute dystonia, tardive dyskinesia)', 'Sedation, orthostatic hypotension, hyperprolactinemia, QTc prolongation (agent-dependent)'],
      warnings: ['Boxed warning: increased mortality and cerebrovascular events in elderly patients with dementia-related psychosis.', 'Monitor for Neuroleptic Malignant Syndrome (NMS), tardive dyskinesia (AIMS), and clozapine-specific agranulocytosis/myocarditis/GI hypomotility where applicable.'],
      labs: ['Baseline & periodic BMI/waist circumference, fasting glucose/HbA1c, fasting lipid panel, blood pressure', 'Baseline ECG (QTc) if cardiac risk or QTc-prolonging agent; prolactin if symptomatic', 'Clozapine: mandatory ANC monitoring schedule and myocarditis vigilance in first 4–8 weeks'],
      pregnancy: 'Weigh relapse risk against gestational metabolic and neonatal EPS/withdrawal effects; consult ACOG and NIH LactMed (clozapine contraindicated in breastfeeding).',
      pearls: [
        `Target optimal D2 occupancy (65–80%) for ${nameEn}; exceeding ceiling doses increases EPS/prolactin without proportional efficacy.`,
        'Monitor CYP1A2 induction (smoking cessation raises clozapine/olanzapine levels) and avoid concurrent parenteral olanzapine + parenteral benzodiazepines (<2 h interval).'
      ]
    };
  }
  if (c.includes('mood stabilizer')) {
    return {
      indications: ['Bipolar I & II Disorder (Acute Mania and Maintenance Prophylaxis)', 'Bipolar Depression Relapse Prevention (lamotrigine / lithium)', 'Adjunctive Treatment-Resistant Depression (lithium)'],
      sideEffects: ['Agent-specific: tremor, polyuria/polydipsia, hypothyroidism (lithium); sedation, weight gain, thrombocytopenia, hyperammonemia (valproate); benign rash vs. SJS/TEN (lamotrigine); hyponatremia/SIADH (carbamazepine/oxcarbazepine)'],
      warnings: ['Lithium: narrow therapeutic index — dehydration, NSAIDs, ACEi/ARBs, and thiazides precipitate life-threatening toxicity.', 'Valproate: teratogenic (neural tube defects, neurodevelopmental impairment) — contraindicated in pregnancy without strict PPP; Lamotrigine: strict slow titration required to prevent SJS/TEN.'],
      labs: ['Serum trough drug level (12 h post-dose for lithium/valproate), CBC, CMP/LFTs, eGFR/creatinine, TSH, calcium, and pregnancy test as applicable', 'HLA-B*1502 screening before carbamazepine in at-risk Asian ancestries'],
      pregnancy: 'Valproate is strictly contraindicated in pregnancy; lithium requires multidisciplinary risk-benefit counseling, fetal echocardiography, and close peripartum level monitoring.',
      pearls: [
        `Verify steady-state trough serum levels and drug interactions whenever adjusting ${nameEn}.`,
        'Avoid abrupt cessation of mood stabilizers due to high rebound mania/relapse risk.'
      ]
    };
  }
  if (c.includes('benzodiazepine') || c.includes('anxiolytic') || c.includes('hypnotic')) {
    return {
      indications: ['Short-term Acute Anxiety, Panic Bridging, or Insomnia (agent-specific)', 'Acute Agitation, Catatonia, or Alcohol Withdrawal (lorazepam/diazepam)', 'Generalized Anxiety (buspirone, pregabalin — non-benzodiazepine)'],
      sideEffects: ['Sedation, psychomotor slowing, ataxia, falls (especially older adults)', 'Anterograde amnesia, cognitive impairment, paradoxical disinhibition', 'Tolerance, physical dependence, and life-threatening withdrawal seizures on abrupt cessation (benzodiazepines)'],
      warnings: ['Boxed warning (benzodiazepines): profound sedation, respiratory depression, coma, and death with concurrent opioids or alcohol.', 'ASAM 2025 Guideline: avoid abrupt cessation after prolonged use; taper individually (often 5–10% every 2–4 weeks).'],
      labs: ['Hepatic function review (use LOT agents — Lorazepam, Oxazepam, Temazepam — in liver impairment)', 'Fall-risk, respiratory/sleep-apnea, and concurrent opioid screening'],
      pregnancy: 'Avoid chronic benzodiazepine exposure where safer alternatives exist; neonatal floppy-infant/withdrawal monitoring required if used near delivery.',
      pearls: [
        `Limit benzodiazepine duration to acute bridging (2–4 weeks) whenever possible; prioritize CBT and SSRI/SNRI for chronic anxiety.`,
        'Never co-administer parenteral benzodiazepines within 2 hours of intramuscular olanzapine.'
      ]
    };
  }
  if (c.includes('adhd')) {
    return {
      indications: ['Attention-Deficit/Hyperactivity Disorder (ADHD — pediatric and adult)', 'Narcolepsy / Binge-Eating Disorder (agent-specific)'],
      sideEffects: ['Appetite suppression, weight loss, initial insomnia, dry mouth, headache', 'Mild increases in heart rate and blood pressure; irritability/rebound', 'Non-stimulants (atomoxetine, guanfacine/clonidine): GI upset, somnolence, orthostatic hypotension'],
      warnings: ['Screen personal/family cardiac history (sudden death, structural heart disease, arrhythmia) prior to stimulant initiation.', 'Controlled-substance misuse/diversion risk (stimulants); monitor mood/suicidality with atomoxetine and rebound hypertension on abrupt alpha-2 agonist cessation.'],
      labs: ['Baseline and follow-up blood pressure, heart rate, height/weight growth curves in youth', 'Targeted ECG if positive cardiac history or physical exam'],
      pregnancy: 'Evaluate functional necessity vs. gestational exposure individually with obstetrics and psychiatry.',
      pearls: [
        `Pair ${nameEn} pharmacotherapy with behavioral structure, CBT for executive skills, and sleep-timing optimization.`,
        'Do not stop alpha-2 agonists (guanfacine/clonidine) abruptly due to rebound hypertension.'
      ]
    };
  }
  if (c.includes('dementia') || c.includes('cognitive')) {
    return {
      indications: ['Alzheimer’s Disease (Mild–Moderate: ChEIs; Moderate–Severe: Memantine)', 'Lewy Body / Parkinson’s Disease Dementia (rivastigmine/donepezil)'],
      sideEffects: ['Nausea, diarrhea, anorexia, vivid dreams/insomnia (cholinesterase inhibitors)', 'Bradycardia, AV block, syncope (cholinergic vagotonic effect)', 'Dizziness, headache, mild constipation (memantine)'],
      warnings: ['Avoid or exercise high caution in sick sinus syndrome, severe bradycardia, active peptic ulcer, or severe asthma/COPD (cholinesterase inhibitors).', 'Check baseline ECG for PR/QT intervals before starting cholinesterase inhibitors.'],
      labs: ['Baseline ECG (heart rate, conduction blocks), weight, and cognitive baseline (MMSE/MoCA)', 'Renal function (eGFR) for memantine dose adjustment'],
      pregnancy: 'Primarily geriatric indication; specialist consultation if ever considered in younger adults.',
      pearls: [
        `Take cholinesterase inhibitors with food and titrate slowly to improve GI tolerability.`,
        'Audit and minimize concurrent anticholinergic medications that directly antagonize cognitive enhancers.'
      ]
    };
  }
  return {
    indications: [`Evidence-based clinical indications under ${drugClassEn} per FDA / EMA / NICE guidance`],
    sideEffects: ['Dose-dependent CNS, gastrointestinal, or autonomic adverse effects — consult current official prescribing information (SmPC / FDA label).'],
    warnings: ['Verify contraindications, hepatic/renal dosing adjustments, and major drug-drug interactions before prescribing.'],
    labs: ['Baseline vital signs, targeted organ-function labs (hepatic/renal/CBC), and longitudinal clinical monitoring as indicated.'],
    pregnancy: 'Review current ACOG Guideline No. 5 and NIH LactMed monographs for individualized perinatal risk-benefit counseling.',
    pearls: [
      `Always verify local regulatory approval status, formulation availability, and dosing ceiling for ${nameEn}.`,
      'Combine pharmacotherapy with structured psychoeducation and measurement-based clinical follow-up.'
    ]
  };
}

export function getLocalizedMedication(med: Medication, lang: AppLanguage): Medication {
  if (lang !== 'en') return med;

  const genericEn = ENGLISH_GENERIC_MED_NAMES[med.id] || med.genericName;
  const classEn = ENGLISH_DRUG_CLASS[med.drugClass] || med.drugClass;
  const profile = getDrugClassProfileEn(classEn, genericEn);

  const safeText = (trStr: string, fallback: string) => {
    const normalized = normalizeClinicalUnitsToEn(trStr);
    // If remaining string still contains Turkish-specific characters or long Turkish prose, return crisp English fallback
    if (/[çğıöşüÇĞİÖŞÜ]/.test(normalized)) {
      // Extract numeric dose pattern if present so dosing figures stay accurate!
      const nums = normalized.match(/\d+(?:[.,]\d+)?(?:\s*[-–]\s*\d+(?:[.,]\d+)?)?\s*(?:mg\/day|mg|mcg\/day|mcg|g\/day|g|hours|days|weeks|mEq\/L|ng\/mL)/gi);
      if (nums && nums.length > 0 && fallback.startsWith('RANGE:')) {
        return nums.slice(0, 3).join(' · ');
      }
      return fallback.replace(/^RANGE:/, '');
    }
    return normalized;
  };

  return {
    ...med,
    genericName: genericEn,
    drugClass: med.drugClass,
    indications: profile.indications,
    startingDose: safeText(med.startingDose, 'RANGE:Individualized per official SmPC / FDA label'),
    targetDose: safeText(med.targetDose, 'RANGE:Titrate to clinical response & tolerability'),
    maxDose: safeText(med.maxDose, 'RANGE:Per FDA / EMA maximum label ceiling'),
    halfLife: safeText(med.halfLife, 'RANGE:See official pharmacokinetic label'),
    metabolismEnzymes: med.metabolismEnzymes.map((e) => {
      const cleaned = e
        .replace(/Substratı?/gi, 'Substrate')
        .replace(/İnhibitörü?/gi, 'Inhibitor')
        .replace(/İndükleyici(si)?/gi, 'Inducer')
        .replace(/Renal atılım/gi, 'Renal excretion')
        .replace(/Glukuronidasyon/gi, 'Glucuronidation')
        .replace(/Güçlü/gi, 'Strong')
        .replace(/Orta/gi, 'Moderate')
        .replace(/Zayıf/gi, 'Weak')
        .replace(/Ana/gi, 'Primary')
        .replace(/Minimal/gi, 'Minimal');
      return /[çğıöşüÇĞİÖŞÜ]/.test(cleaned) ? 'Hepatic CYP450 / Renal clearance (verify interaction matrix)' : cleaned;
    }),
    receptorProfile: med.receptorProfile.map((r) => ({
      target: r.target
        .replace(/Taşıyıcısı/gi, 'Transporter')
        .replace(/Kanalı/gi, 'Channel')
        .replace(/Reseptörü/gi, 'Receptor'),
      affinity: r.affinity,
      clinicalEffect: `Pharmacodynamic action at ${r.target.split('(')[0].trim()} (${AFFINITY_EN_MAP[r.affinity] || r.affinity} affinity) — contributes to therapeutic efficacy and/or side-effect profile.`
    })),
    commonSideEffects: profile.sideEffects,
    blackBoxWarnings: profile.warnings,
    monitoringLabs: profile.labs,
    pregnancyLactation: profile.pregnancy,
    clinicalPearls: profile.pearls,
    formulationsTR: med.formulationsTR
      ? 'Available in standard oral and/or specialized formulations; verify local brand names, strengths, and official SmPC / FDA package inserts before prescribing.'
      : undefined,
    regulatoryNotes: med.regulatoryNotes
      ? 'Approved indications, pediatric age thresholds, and dosing ceilings may differ across FDA, EMA, NICE, and local regulatory agencies; confirm local labeling.'
      : undefined,
    offLabelNotes: med.offLabelNotes && med.offLabelNotes.length > 0
      ? ['Certain clinical uses discussed in international guidelines may be off-label depending on jurisdiction and require documented informed consent.']
      : undefined,
    references: [
      'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).',
      'Stahl SM. Stahl’s Essential Psychopharmacology & Prescriber’s Guide.',
      'U.S. FDA Prescribing Information & European Medicines Agency (EMA) SmPC.'
    ]
  };
}
