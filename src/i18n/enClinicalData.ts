// Pure TypeScript English localization layer for Scales (41), Disorders (120), and Medications (159)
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
import { CURATED_EN_DISORDERS_EXPANSION } from './enDisordersExpansion';
import { CURATED_EN_MEDICATIONS_EXPANSION } from './enMedicationsExpansion';
import { SEO81_CLINICAL_EVIDENCE } from './seo81ClinicalEvidence';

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
      'Arizona Sexual Experiences Scale (ASEX): informational clinical summary of a 5-domain scale assessing drive, arousal, physiological lubrication/erection, orgasm ease, and satisfaction—particularly relevant to SSRI/antipsychotic sexual side effects.',
    timeframe: 'Past week including today',
    administrationType: 'Self-Report (Reference Summary)',
    officialVersion: 'McGahuey et al. (2000) 5-Domain Framework (Copyrighted Instrument — Informational Summary Only)',
    targetPopulation: 'Adults on psychotropic medication or with sexual dysfunction concerns',
    ageRange: '≥18 years',
    turkishFormStatus: 'Copyrighted reference summary (Turkish validation by Soykan 2004, PMID: 15175639, was conducted in hemodialysis patients rather than general psychiatric outpatients).',
    missingItemRule: 'Interactive scoring disabled due to copyright. Standard McGahuey (2000) criteria require all 5 items (5–30): total ≥19, OR any single item ≥5, OR ≥3 items ≥4.',
    licenseNote: '© 1997 Arizona Board of Regents, University of Arizona (McGahuey CA et al., 2000). Verbatim items and interactive scoring are withheld; use an authorized copy for clinical administration.',
    limitations: 'Does not distinguish medication-induced dysfunction from depressive anhedonia, vascular, or endocrine causes without clinical context; Turkish validation (Soykan 2004, PMID: 15175639) is limited to a hemodialysis cohort.',
    questions: [
      { id: 1, text: 'Domain 1 — Strength of Sex Drive (1–6 scoring range; verbatim item withheld due to copyright)', options: [] },
      { id: 2, text: 'Domain 2 — Ease of Psychological Sexual Arousal (1–6 scoring range)', options: [] },
      { id: 3, text: 'Domain 3 (3A Male / 3B Female) — Physiological Response: Penile Erection (3A) or Vaginal Lubrication (3B) (1–6 scoring range)', options: [] },
      { id: 4, text: 'Domain 4 — Ease of Reaching Orgasm (1–6 scoring range)', options: [] },
      { id: 5, text: 'Domain 5 — Orgasm Satisfaction (1–6 scoring range)', options: [] }
    ],
    interpretation: [
      { severity: 'Reference Threshold: Negative ASEX Screen', actionAdvice: 'Standard threshold criteria for clinical sexual dysfunction are not met (total <19, no item ≥5, and fewer than 3 items ≥4).' },
      { severity: 'Reference Threshold: Positive ASEX Screen', actionAdvice: 'Criteria met when total ≥19, OR ≥1 item ≥5, OR ≥3 items ≥4. Review SSRI/SNRI or prolactin-elevating antipsychotics and evaluate endocrine/medical causes.' }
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
// 2. PSYCHIATRIC DISORDERS (120 DISORDERS — CLEAN ENGLISH CLINICAL CARDS)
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
      'With atypical features (mood reactivity plus >=2 of 4: hypersomnia, hyperphagia/weight gain, leaden paralysis, interpersonal rejection sensitivity)',
      'With psychotic features (mood-congruent or incongruent)',
      'With peripartum onset / With seasonal pattern / With mixed features (>=3 opposite-pole criteria present majority of days)'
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
      'Continue maintenance pharmacotherapy for at least 6–9 months after remission of a first episode; longer maintenance for ≥3 episodes or severe/chronic presentations.',
      'Antidepressant discontinuation (Maudsley Deprescribing Guidelines 2024 / NICE NG222): taper proportionally (hyperbolic 10%–25% reductions) rather than abrupt linear stops to distinguish withdrawal from relapse.'
    ],
    dsm5TrNotes: 'DSM-5-TR retains the 2-week threshold and adds clarifying text on differentiating normal bereavement from an overlapping major depressive episode.',
    icd11Notes: 'ICD-11 organizes Single Episode (6A70) and Recurrent Depressive Disorder (6A71) with severity and psychotic/melancholic qualifiers.'
  },
  bipolar: {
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
      'Maintenance: Lithium (cornerstone prophylaxis; observational cohorts & select meta-analyses show lower suicide risk, though RCT evidence varies), quetiapine, lamotrigine (depressive relapse prevention; ineffective in acute mania), valproate, or LAI antipsychotics + circadian/social-rhythm psychoeducation.'
    ],
    clinicalPearls: [
      'Sleep deprivation is one of the most potent biological triggers of manic relapse; strict circadian stabilization is essential.',
      'Valproate is contraindicated in childbearing potential without a Pregnancy Prevention Program (PPP); EMA and TITCK require >=3-month male contraception + no sperm donation precautions (based on observational paternal exposure signals; causality unestablished), while UK MHRA uniquely requires two-specialist sign-off under age 55. Patients must NEVER stop valproate abruptly without consulting a specialist.'
    ],
    dsm5TrNotes: 'DSM-5-TR requires both mood elevation/irritability AND increased energy/activity as Criterion A.',
    icd11Notes: 'ICD-11 (6A60) classifies Bipolar Type I Disorder by current episode polarity, severity, and psychotic features.'
  },
  bipolar2: {
    summary:
      'Recurrent mood disorder characterized by at least one lifetime Hypomanic Episode (≥4 days, without marked impairment, hospitalization, or psychosis) and at least one lifetime Major Depressive Episode; depressive burden typically predominates across the longitudinal course.',
    durationRequired: 'Hypomania: ≥4 consecutive days; Major Depressive Episode: ≥2 consecutive weeks',
    coreCriteria: [
      'Lifetime history of at least one Hypomanic Episode (unequivocal observable change in functioning without severe impairment or psychosis).',
      'Lifetime history of at least one Major Depressive Episode.',
      'No lifetime Manic Episode (a single full manic episode shifts the diagnosis to Bipolar I Disorder).'
    ],
    exclusions: ['Never met criteria for a full Manic Episode.', 'Not attributable to substances, stimulants, or medical conditions.'],
    subtypesOrSpecifiers: ['Current episode depressed or hypomanic', 'With anxious distress / With rapid cycling / With mixed features'],
    differentialDiagnosis: [
      'Major Depressive Disorder (actively screen past hypomania and family bipolar history)',
      'Bipolar I Disorder (full mania ≥7 days, hospitalization, or psychosis)',
      'Cyclothymic Disorder (chronic subthreshold fluctuations ≥2 years without full MDE)',
      'Borderline Personality Disorder (reactive mood shifts lasting hours vs multi-day episodes)'
    ],
    firstLineTreatments: [
      'Bipolar II Depression: Quetiapine monotherapy (CANMAT/ISBD 2018 native Level 1); second-line options include lithium, lamotrigine, or carefully monitored adjunctive antidepressants paired with mood stabilization where appropriate.',
      'Hypomania & Maintenance: Lithium, lamotrigine, or quetiapine + Interpersonal and Social Rhythm Therapy (IPSRT).',
      'Avoid unopposed antidepressant monotherapy in patients with mixed features or rapid cycling.'
    ],
    clinicalPearls: [
      'Most patients with Bipolar II present during depression and rarely report hypomania spontaneously unless specifically probed for decreased need for sleep and elevated energy.',
      'Misdiagnosis as unipolar MDD risks antidepressant-induced mood destabilization or rapid cycling.'
    ],
    dsm5TrNotes: 'DSM-5-TR maintains ≥4 days for hypomania and distinguishes it from mania by absence of psychosis, hospitalization, or marked impairment.',
    icd11Notes: 'ICD-11 (6A61) notes that hypomania may last "at least several days" rather than requiring a rigid 4-day cutoff.'
  },
  cyclothymia: {
    summary:
      'Chronic fluctuating mood disturbance with numerous periods of hypomanic symptoms and numerous periods of depressive symptoms lasting ≥2 years (≥1 year in youth) that do not meet full criteria for a hypomanic or major depressive episode.',
    durationRequired: '≥ 2 consecutive years in adults (≥ 1 year in children/adolescents), symptom-free intervals < 2 months',
    coreCriteria: [
      'Numerous periods with hypomanic symptoms (insufficient number/duration/severity for full hypomania) and numerous periods with depressive symptoms (not meeting full MDE criteria) for ≥2 years.',
      'During this 2-year period, symptomatic periods occur at least half the time and the patient is never symptom-free for >2 months at a time.',
      'Full criteria for Major Depressive, Manic, or Hypomanic Episode have never been met during the initial 2 years.'
    ],
    exclusions: ['Rule out Bipolar I/II Disorder, Schizoaffective Disorder, Borderline Personality Disorder, ADHD, and substance-induced mood instability.'],
    subtypesOrSpecifiers: ['With anxious distress'],
    differentialDiagnosis: [
      'Bipolar II Disorder (if a full MDE or hypomanic episode occurs)',
      'Borderline Personality Disorder (interpersonal reactivity, identity disturbance, abandonment fears)',
      'Substance-induced mood lability and adult ADHD emotional impulsivity'
    ],
    firstLineTreatments: [
      'Psychotherapy has the strongest direct RCT evidence (Fava et al.): Cognitive Behavioral Therapy (CBT) combined with Well-Being Therapy (WBT), plus IPSRT and psychoeducation.',
      'Pharmacotherapy: Very few direct cyclothymia-only RCTs exist; clinical prescribing is largely extrapolated from CANMAT/ISBD and BAP Bipolar I/II guidelines (cautious low-dose lithium, lamotrigine, or quetiapine when impairment is significant; avoid unopposed antidepressants due to switching risk).'
    ],
    clinicalPearls: [
      'Longitudinal follow-up shows 15%–50% of patients with cyclothymia eventually transition to full Bipolar I or II Disorder.',
      'Distinguish clearly between direct cyclothymia trials (psychotherapy-led) and bipolar-extrapolated pharmacotherapy.'
    ],
    dsm5TrNotes: 'DSM-5-TR specifies that if MDE or hypomania emerges after the first 2 years, both Cyclothymia and Bipolar diagnosis may apply.',
    icd11Notes: 'ICD-11 (6A62) allows brief hypomanic symptoms even if mild subthreshold depressive mood episodes are interspersed early.'
  },
  pmdd: {
    summary:
      'Severe luteal-phase affective, cognitive, and somatic mood syndrome recurring in the majority of menstrual cycles, causing marked functional impairment and remitting promptly after menses onset.',
    durationRequired: 'Symptomatic in the final week before menses across most cycles in the past year, prospectively confirmed over ≥ 2 consecutive cycles',
    coreCriteria: [
      '≥ 5 total symptoms present in the final week before menses, improving within a few days after menses onset, and minimal/absent in the week post-menses.',
      '≥ 1 Core Affective Symptom: marked affective lability, marked irritability/anger, depressed mood/hopelessness, or marked anxiety/tension.',
      'Additional symptoms (lethargy, appetite/food cravings, sleep shifts, feeling overwhelmed, breast tenderness/bloating) confirmed prospectively by ≥2 cycles of daily ratings (e.g., DRSP).'
    ],
    exclusions: ['Not merely premenstrual exacerbation (PME) of underlying MDD, Panic Disorder, Dysthymia, or Bipolar Disorder; rule out thyroid disease and anemia.'],
    subtypesOrSpecifiers: ['Provisional diagnosis before 2-cycle prospective daily diary confirmation'],
    differentialDiagnosis: [
      'Premenstrual Syndrome (PMS — milder and lacks ≥5 severe affective symptoms)',
      'Premenstrual Exacerbation (PME) of Major Depression or Bipolar Disorder (symptoms persist in follicular phase)',
      'Thyroid dysfunction, perimenopause, iron-deficiency fatigue'
    ],
    firstLineTreatments: [
      'ACOG CPG No. 7 (Dec 2023): Continuous OR luteal-phase (~14 days pre-menses) SSRI therapy (sertraline, fluoxetine, paroxetine CR, escitalopram) carries a STRONG recommendation with moderate-certainty evidence.',
      'Combined Oral Contraceptives containing drospirenone + ethinyl estradiol (24/4 regimen — FDA-approved & ACOG-recommended).',
      'Cognitive Behavioral Therapy (CBT) and structured lifestyle/sleep regulation.'
    ],
    clinicalPearls: [
      'Unlike MDD where SSRIs require 2–6 weeks, SSRIs relieve PMDD affective symptoms within hours to days via rapid neurosteroid (allopregnanolone) modulation, enabling luteal-phase-only dosing.',
      'Retrospective recall frequently overdiagnoses PMDD; ACOG requires 2 consecutive prospective menstrual diary cycles to separate true PMDD from PME.'
    ],
    dsm5TrNotes: 'DSM-5-TR classifies PMDD as an independent Depressive Disorder and stresses provisional status until 2-cycle prospective charting.',
    icd11Notes: 'ICD-11 places PMDD under GA34.41 (gynecological/hormonal link) with cross-listing in depressive disorders.'
  },
  restless_legs: {
    summary:
      'Sensorimotor sleep-wake neurological disorder marked by an irresistible urge to move the legs accompanied by unpleasant dysesthesias that worsen at rest/evening and improve transiently with movement.',
    durationRequired: '≥ 3 nights/week for ≥ 3 months with clinically significant distress or sleep impairment',
    coreCriteria: [
      'Urge to move the legs usually accompanied by uncomfortable deep sensations (creeping, pulling, aching).',
      'Urge/sensations begin or worsen during periods of rest or inactivity (lying/sitting).',
      'Partially or totally relieved by movement (walking, stretching) for as long as activity continues.',
      'Marked circadian worsening in the evening or night.'
    ],
    exclusions: ['Rule out akathisia (antipsychotic/SSRI-induced without circadian night predominance), peripheral neuropathy, nocturnal leg cramps, venous stasis, and positional discomfort.'],
    subtypesOrSpecifiers: ['Primary/idiopathic vs. Secondary (iron deficiency, CKD/uremia, pregnancy, serotonergic/antidopaminergic drugs)'],
    differentialDiagnosis: [
      'Drug-Induced Akathisia (inner motor restlessness without strong evening/sleep worsening)',
      'Peripheral Neuropathy (burning/numbness unaffected by movement)',
      'Nocturnal Leg Cramps (acute painful involuntary muscle contraction)'
    ],
    firstLineTreatments: [
      'AASM 2024/2025 Guideline (Winkelman et al., JCSM Jan 2025): Check morning fasting serum ferritin and transferrin saturation (TSAT) in ALL patients regardless of hemoglobin/anemia status.',
      'Iron Repletion Thresholds: Ferritin <=75 ng/mL or TSAT <20% -> oral ferrous sulfate (+ vitamin C) OR IV iron; Ferritin 75–100 ng/mL -> IV iron ONLY (e.g., ferric carboxymaltose), as oral iron absorption is inadequate above 75 ng/mL.',
      'First-Line Pharmacotherapy: Alpha-2-delta ligands (gabapentin, gabapentin enacarbil, pregabalin — STRONG recommendation, moderate certainty).',
      'Dopamine Agonist Deprecation: AASM recommends AGAINST standard use of pramipexole, ropinirole, and rotigotine due to high long-term augmentation risk; review/eliminate aggravating SSRIs, mirtazapine, antihistamines, and dopamine blockers.'
    ],
    clinicalPearls: [
      'Antipsychotics, mirtazapine, sedating H1-antihistamines (diphenhydramine/hydroxyzine), and SSRIs frequently trigger or worsen RLS—always review the psychotropic list first!',
      'Dopaminergic augmentation manifests as earlier afternoon symptom onset, higher intensity, and spread to the arms.'
    ],
    dsm5TrNotes: 'DSM-5-TR classifies RLS alongside Sleep-Wake Disorders requiring ≥3x/week for ≥3 months.',
    icd11Notes: 'ICD-11 (7A80) separates chronic RLS from secondary drug-induced or gestational presentations.'
  },
  delusional: {
    summary:
      'Psychotic disorder characterized by one or more delusions persisting >=1 month where Schizophrenia Criterion A has never been met and overall functioning outside the delusion\'s direct impact remains relatively preserved.',
    durationRequired: '>=1 consecutive month of one or more delusions',
    coreCriteria: [
      'Presence of one (or more) delusions for a duration of 1 month or longer.',
      'Criterion A for schizophrenia has never been met. Note: Hallucinations, if present, are not prominent and are related to the delusional theme (e.g., sensation of being infested with insects associated with delusions of infestation).',
      'Apart from the impact of the delusion(s) or its ramifications, functioning is not markedly impaired, and behavior is not obviously bizarre or odd.',
      'If manic or major depressive episodes have occurred, these have been brief relative to the duration of the delusional periods.'
    ],
    exclusions: ['Not attributable to the physiological effects of a substance, medication, or another medical condition, nor better explained by BDD or OCD.'],
    subtypesOrSpecifiers: [
      'Erotomanic type / Grandiose type / Jealous type / Persecutory type / Somatic type / Mixed or Unspecified type'
    ],
    differentialDiagnosis: [
      'Schizophrenia (prominent hallucinations, disorganized speech, negative symptoms, or marked functional decline)',
      'Obsessive-Compulsive Disorder or Body Dysmorphic Disorder with absent insight/delusional beliefs',
      'Major Neurocognitive Disorder (dementia) or Delirium'
    ],
    firstLineTreatments: [
      'Second-generation antipsychotics (risperidone, paliperidone, aripiprazole, olanzapine) titrated gently while building a non-confrontational therapeutic alliance.',
      'Supportive/CBT-informed engagement addressing distress rather than directly arguing against fixed beliefs.'
    ],
    clinicalPearls: [
      'Avoid both colluding with the delusion and directly confronting it; validate emotional distress to sustain treatment adherence.'
    ],
    dsm5TrNotes: 'DSM-5-TR Criterion B specifies hallucinations, if present, are non-prominent and thematically linked to the delusion rather than restricted by sensory modality.',
    icd11Notes: 'ICD-11 (6A24) requires >=3 months of culturally unshared delusion without prominent hallucinations or disorganization.'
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
      'VA/DoD 2023 critical distinction: Prazosin carries a "Weak For" conditional recommendation SOLELY for PTSD-associated nightmares, whereas VA/DoD 2023 "Suggests Against" prazosin (monotherapy or augmentation) for global/general PTSD symptoms.'
    ],
    dsm5TrNotes: 'DSM-5-TR includes a preschool subtype (≤6 years) and dissociative specifier.',
    icd11Notes: 'ICD-11 (6B40) defines a streamlined 3-cluster PTSD model (re-experiencing in the present, avoidance, sense of current threat) and introduces Complex PTSD (6B41).'
  },
  borderline: {
    summary:
      'Pervasive pattern of instability in interpersonal relationships, self-image, and affects alongside marked impulsivity beginning by early adulthood, carrying high risk of recurrent non-suicidal self-injury and suicide.',
    durationRequired: 'Pervasive, stable longitudinal pattern starting by early adulthood across diverse contexts',
    coreCriteria: [
      '≥ 5 of 9 DSM-5-TR criteria: frantic efforts to avoid real/imagined abandonment, unstable intense relationships (idealization/devaluation), identity disturbance, potentially self-damaging impulsivity, recurrent suicidal/self-harm behavior, affective instability, chronic emptiness, intense inappropriate anger, transient stress-related paranoia or severe dissociation.'
    ],
    exclusions: ['Differentiate acute affective storms (hours) from episodic Bipolar I/II mood episodes and complex PTSD.'],
    subtypesOrSpecifiers: ['Comorbid MDD, PTSD, Eating Disorders, and Substance Use Disorders frequently co-occur'],
    differentialDiagnosis: [
      'Bipolar I / II Disorder (sustained multi-day autonomous mood/sleep episodes vs hourly interpersonal affective shifts)',
      'Complex PTSD (ICD-11: trauma-linked shame/avoidance without classic frantic abandonment alternation)',
      'Histrionic, Narcissistic, and Antisocial Personality Disorders'
    ],
    firstLineTreatments: [
      'Primary Evidence-Based Treatment: Specialized structured psychotherapy — Dialectical Behavior Therapy (DBT), Mentalization-Based Therapy (MBT), Schema Therapy, or Transference-Focused Psychotherapy (TFP).',
      'Pharmacotherapy Role (APA / NICE CG78): No medication treats core BPD pathology; avoid routine polypharmacy. Target specific severe comorbid syndromes or transient acute crisis symptoms conservatively.',
      'Crisis & Self-Harm Management (NICE NG225): Use collaborative safety planning and psychosocial formulation rather than numeric suicide risk scores alone to guide admission/discharge.'
    ],
    clinicalPearls: [
      'Avoid escalating polypharmacy or long-term benzodiazepines (disinhibition/self-harm risk) when distressed behavior stems from unmet attachment/emotion-regulation needs.',
      'DBT skills training markedly reduces parasuicidal behavior and acute emergency admissions.'
    ],
    dsm5TrNotes: 'DSM-5-TR retains both the categorical Section II criteria (≥5/9) and the Alternative Model (AMPD) trait profile.',
    icd11Notes: 'ICD-11 replaces discrete personality subtypes with a single Personality Disorder severity dimension plus an explicit "Borderline Pattern" qualifier (6D11.5).'
  },
  delirium: {
    summary:
      'Acute, fluctuating neurocognitive medical emergency characterized by disturbed attention and awareness plus additional cognitive deficits driven directly by an underlying physiological etiology, intoxication, or withdrawal.',
    durationRequired: 'Acute onset (hours to days) with fluctuating severity across the 24-hour cycle (often sundowning)',
    coreCriteria: [
      'Disturbance in attention (reduced ability to direct, focus, sustain, and shift attention) and awareness.',
      'Acute onset over hours to a few days representing a clear baseline change with day–night fluctuation.',
      'At least one additional cognitive deficit (memory, disorientation, language, visuospatial ability, or perception/hallucinations).'
    ],
    exclusions: ['Does NOT occur solely during a coma; not better explained by pre-existing dementia alone (though dementia + acute insult causes superimposed delirium).'],
    subtypesOrSpecifiers: ['Hyperactive', 'Hypoactive (frequently missed as depression!)', 'Mixed level of activity'],
    differentialDiagnosis: [
      'Major Neurocognitive Disorder / Dementia (insidious chronic progression without acute attentional fluctuation)',
      'Lewy Body Dementia (recurrent visual hallucinations with fluctuating cognition over months/years)',
      'Primary Psychotic Episode or Major Depression (hypoactive delirium mimic)'
    ],
    firstLineTreatments: [
      'URGENT MEDICAL WORKUP & ETIOLOGY REVERSAL: Treat underlying infection, hypoxia, metabolic/electrolyte derangement, urinary retention/fecal impaction, pain, or offending anticholinergic/sedative drugs.',
      'Non-Pharmacologic Multicomponent Care (HELP / NICE CG103): Reorientation, sensory aids (glasses/hearing aids), early mobilization, sleep preservation, hydration.',
      'Pharmacotherapy ONLY if severe danger/distress: Lowest effective short-term dose of antipsychotic (haloperidol, risperidone, quetiapine) AFTER checking QTc and excluding Lewy Body/Parkinsonism/alcohol withdrawal (where benzodiazepines are indicated).'
    ],
    clinicalPearls: [
      'Hypoactive delirium carries equal or higher mortality than hyperactive delirium because it is routinely misdiagnosed as severe depression.',
      'Avoid benzodiazepines in non-withdrawal delirium (especially older adults) because they prolong and worsen delirium.'
    ],
    dsm5TrNotes: 'DSM-5-TR emphasizes attentional impairment (Criterion A) plus physiological evidence on exam/labs.',
    icd11Notes: 'ICD-11 (6D70) classifies delirium by etiology (disease, medication, substance intoxication/withdrawal, or multiple factors).'
  },
  catatonia_syndrome: {
    summary:
      'Potentially life-threatening neuropsychiatric psychomotor syndrome marked by >=3 classic motor/behavioral signs (stupor, mutism, waxy flexibility, negativism, posturing, echolalia/echopraxia), occurring across mood, psychotic, and medical/neurological conditions.',
    durationRequired: 'Acute or subacute syndromal presentation; Malignant Catatonia requires emergency intervention',
    coreCriteria: [
      '>=3 of 12 DSM-5-TR catatonia features: stupor, catalepsy, waxy flexibility, mutism, negativism, posturing, mannerism, stereotypy, agitation, grimacing, echolalia, echopraxia.'
    ],
    exclusions: ['Always investigate underlying general medical/neurological etiologies (anti-NMDAR encephalitis, nonconvulsive status epilepticus, metabolic encephalopathy) and differentiate from Neuroleptic Malignant Syndrome (NMS).'],
    subtypesOrSpecifiers: ['Retarded vs. Excited Catatonia', 'Malignant Catatonia (fever, autonomic instability, rigidity, elevated CK)'],
    differentialDiagnosis: [
      'Neuroleptic Malignant Syndrome (dopamine-blocker exposure, lead-pipe rigidity, hyperthermia, elevated CK)',
      'Anti-NMDAR Autoimmune Encephalitis (young patient, subacute psychosis, seizures, dyskinesias, autonomic instability)',
      'Serotonin Syndrome, Nonconvulsive Status Epilepticus, Locked-in Syndrome'
    ],
    firstLineTreatments: [
      'BAP 2023 Catatonia Consensus: First-line high-dose benzodiazepines (typically lorazepam 1–2 mg PO/IM/IV test and scheduled titration up to 6–16+ mg/day as needed).',
      'Electroconvulsive Therapy (ECT): Urgent first-line alongside/after lorazepam in Malignant Catatonia, severe food/fluid refusal, or benzodiazepine non-response.',
      'CRITICAL CAUTION: Hold/avoid dopamine D2 antagonists during acute catatonia (risk of precipitating Malignant Catatonia/NMS). Remember a negative lorazepam test does NOT rule out catatonia or autoimmune encephalitis!'
    ],
    clinicalPearls: [
      'Up to 20%–30% of medical/psychiatric catatonia cases stem from non-psychiatric medical/autoimmune etiologies—always check brain MRI, EEG, and CSF/autoimmune panels in new unexplained presentations.',
      'Use Bush-Francis Catatonia Rating Scale (BFCRS) to track objective response to lorazepam.'
    ],
    dsm5TrNotes: 'DSM-5-TR classifies catatonia as a specifier across mood/psychotic/neurodevelopmental disorders, due to another medical condition, or unspecified catatonia.',
    icd11Notes: 'ICD-11 elevates Catatonia (6A40–6A4Z) to an independent parent category given its transdiagnostic emergency relevance.'
  },
  perinatal_depression: {
    summary:
      'Major depressive episode occurring during pregnancy or within the first postpartum year, requiring prompt screening (EPDS), differential exclusion of bipolarity and medical mimics, and individualized benefit–risk management.',
    durationRequired: '≥ 2 consecutive weeks during pregnancy or postpartum (DSM-5-TR specifier: onset during pregnancy or within 4 weeks postpartum; clinical guidelines screen up to 12 months)',
    coreCriteria: [
      'Full Major Depressive Episode criteria (≥5 of 9 symptoms including depressed mood or anhedonia) with perinatal onset.',
      'Screen carefully for intrusive ego-dystonic harm thoughts vs. ego-syntonic psychotic delusions, and screen for past hypomania/mania.'
    ],
    exclusions: ['Distinguish from transient "postpartum blues" (days 3–10, mild, self-limited), hypothyroidism/postpartum thyroiditis, severe iron deficiency, and Bipolar Depression / Postpartum Psychosis.'],
    subtypesOrSpecifiers: ['Antepartum vs. Postpartum onset', 'With anxious distress or obsessive-compulsive intrusive symptoms'],
    differentialDiagnosis: [
      'Postpartum Blues (self-resolving within 2 weeks without functional collapse)',
      'Postpartum Psychosis (psychiatric emergency with hallucinations, delusions, rapid mood lability, infanticide/suicide risk)',
      'Postpartum Thyroiditis, Severe Anemia, Bipolar I/II Depression'
    ],
    firstLineTreatments: [
      'Mild-to-Moderate: Evidence-based CBT or Interpersonal Psychotherapy (IPT) as primary intervention (ACOG CPG No. 5, 2023).',
      'Moderate-to-Severe Pharmacotherapy: SSRIs (sertraline widely preferred during lactation per NIH LactMed; continue an effective pre-pregnancy SSRI when relapse risk is high) via shared individualized benefit–risk counseling.',
      'Severe Postpartum Depression (FDA-approved options in US): Oral Zuranolone (50 mg daily for 14 days — rapid GABA-A PAM action; avoid breastfeeding data gaps/counsel per label and warn 12h driving restriction) or IV Brexanolone in monitored settings.'
    ],
    clinicalPearls: [
      'Untreated severe maternal depression itself impairs fetal/infant bonding, obstetric outcomes, and suicide safety—untreated illness is NOT risk-free.',
      'Always screen EPDS + Mood Disorder Questionnaire (MDQ) before starting an SSRI postpartum to avoid triggering mania/psychosis.'
    ],
    dsm5TrNotes: 'DSM-5-TR uses the "with peripartum onset" specifier (pregnancy or within 4 weeks post-delivery).',
    icd11Notes: 'ICD-11 uses specific mental/behavioral disorders associated with pregnancy, childbirth, and the puerperium (6E20 without psychotic symptoms).'
  },
  postpartum_psychosis: {
    summary:
      'Acute, rapidly evolving life-threatening psychiatric emergency typically presenting within the first 2 weeks after delivery with bizarre delusions, hallucinations, confusion/delirium-like perplexity, severe mood swings, and acute risk of suicide or infanticide.',
    durationRequired: 'Rapid onset typically 2–14 days postpartum (medical/psychiatric emergency)',
    coreCriteria: [
      'Abrupt postpartum onset of delusions, hallucinations, disorganized thought, severe insomnia, marked affective lability (often mania or mixed states), or perplexity/confusion.',
      'Strong biological association with underlying Bipolar I Disorder or prior postpartum psychosis.'
    ],
    exclusions: ['Rule out organic postpartum emergencies: eclampsia, Sheehan syndrome, autoimmune encephalitis, CNS thrombosis/hemorrhage, sepsis, and steroid/thyroid storm.'],
    subtypesOrSpecifiers: ['Bipolar-spectrum mania/mixed psychosis (most common)', 'Brief polymorphic psychotic presentation'],
    differentialDiagnosis: [
      'Eclampsia / Cerebral Venous Thrombosis / Sepsis Delirium (check BP, labs, neuroimaging)',
      'Postpartum Thyroid Storm / Autoimmune Encephalitis',
      'Unipolar Postpartum Depression with Ego-Dystonic OCD Intrusions (insight intact vs loss of reality testing)'
    ],
    firstLineTreatments: [
      'IMMEDIATE INPATIENT PSYCHIATRIC STABILIZATION & MOTHER–INFANT SAFETY PROTECTION (never leave acutely psychotic mother unsupervised with infant).',
      'Pharmacotherapy (ACOG CPG No. 5 / BAP / NICE CG192): Prompt initiation of an antipsychotic (e.g., haloperidol, olanzapine, risperidone, quetiapine) combined with Lithium (cornerstone mood stabilizer; check LactMed regarding breastfeeding—lithium generally requires specialist monitoring/avoidance).',
      'Electroconvulsive Therapy (ECT): Highly effective first-line option for severe, catatonic, refractory, or acutely suicidal presentations.'
    ],
    clinicalPearls: [
      'History of Bipolar I or prior postpartum psychosis confers a 30%–50%+ recurrence risk in subsequent pregnancies—prophylactic lithium/antipsychotic planning post-delivery is essential.',
      'Confusion, waxing-waning perplexity, and rapid fluctuation within hours are hallmark clinical features.'
    ],
    dsm5TrNotes: 'Coded under Brief Psychotic Disorder or Bipolar/Depressive Disorder "with peripartum onset".',
    icd11Notes: 'ICD-11 assigns 6E21 (Mental or behavioural disorders associated with pregnancy, childbirth or the puerperium, with psychotic symptoms).'
  },
  ...CURATED_EN_DISORDERS_EXPANSION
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
      levelOfEvidence: 'Guideline Consensus (First-Line)'
    };
  });
}

const DIAGNOSTIC_CODE_REPLACEMENTS_EN: ReadonlyArray<readonly [string, string]> = [
  ['DSM-5-TR’de bağımsız kod yoktur (TSSB altında ele alınır)', 'No standalone DSM-5-TR code (coded under PTSD)'],
  ['DSM-5-TR Resmi Bağımsız Tanı Kodu Yok (Araştırma Kriterleri / Tıbbi Duruma Bağlı OKB)', 'No standalone DSM-5-TR code (Research Criteria / Secondary OCD)'],
  ['Bağımsız DSM-5-TR tanısı değildir (Bipolar I/Kısa Psikotik Bozukluk + "Peripartum Başlangıç" belirteci)', 'Not a standalone DSM-5-TR code (Bipolar I / Brief Psychotic Disorder with peripartum onset)'],
  ['DSM-5-TR Bölüm III (İleri Araştırma Durumu: IGD)', 'DSM-5-TR Section III (Condition for Further Study: IGD)'],
  ['Kişilik Güçlüğü', 'Personality Difficulty'],
  ['Akut ve Geçici Psikotik Bozukluk', 'Acute and Transient Psychotic Disorder'],
  ['Şizofreni spektrumu içinde süreye göre ayrışır', 'Differentiated within Schizophrenia Spectrum by duration'],
  ['Akut Stres Tepkisi — hastalık değil faktör olarak sınıflanır', 'Acute Stress Reaction — classified as a factor rather than a disorder'],
  ['Füg:', 'Fugue:'],
  ['Kişilik Bozukluğu — dissocial/anankastic/narcissistic trait specifiers', 'Personality Disorder — dissocial/anankastic/narcissistic trait specifiers'],
  ['ICD-11’de Şizofreni Spektrumu altında!', 'Under Schizophrenia Spectrum in ICD-11'],
  ['F98.3 çocuk / F50.8 diğer', 'F98.3 child / F50.8 other'],
  ['ICD-11’de OKB ve İlişkili Bozukluklar altında!', 'Under OCD & Related Disorders in ICD-11'],
  ['Dissosiyatif Nörolojik Belirti Bozukluğu', 'Dissociative Neurological Symptom Disorder'],
  ['ICD-11 Hareket Bozuklukları altında', 'Under ICD-11 Movement Disorders'],
  ['İdiyopatik Hipersomni', 'Idiopathic Hypersomnia'],
  ['Gebelik, Doğum veya Lohusalıkla İlişkili Psikotik Özellikli Ruhsal Bozukluk', 'Peripartum Mental Disorder with Psychotic Symptoms'],
  ['F06.1 — başka bozukluğa eşlik eden belirteç / genel tıbbi durum', 'F06.1 — specifier or due to general medical condition'],
  ['Katatoni — ICD-11’de bağımsız sendrom grubu olarak yükselmiştir', 'Catatonia — standalone syndrome group in ICD-11'],
  ['F32/F33 + "Peripartum Başlangıç" belirteci', 'F32/F33 with peripartum onset specifier'],
  ['Doğumla İlişkili Psikozsuz Ruhsal ve Davranışsal Bozukluklar', 'Peripartum Mental/Behavioural Disorder without Psychotic Symptoms'],
  ['ICD-11 ODD kronik irritabilite belirleyicisi; ayrı DMDD kodu yok', 'ICD-11 ODD with chronic irritability; no separate DMDD code'],
  ['Çevrimiçi 6C51.0 / Çevrimdışı 6C51.1', 'Predominantly online 6C51.0 / offline 6C51.1'],
  ['F51.3 Uyurgezerlik | F51.4 Uyku Terörü', 'F51.3 Sleepwalking | F51.4 Sleep Terrors'],
  ['F06.2 / F06.1 — Tıbbi Duruma Bağlı Psikoz/Katatoni', 'F06.2 / F06.1 — Psychosis/Catatonia Due to Medical Condition'],
  ['Post-enfeksiyöz İmmün Hipotez', 'Post-infectious Immune Hypothesis'],
  ['ICD-11 Bölüm 17 Cinsel Sağlık', 'ICD-11 Chapter 17 Sexual Health'],
  ['F64.0 Ergen/Erişkin', 'F64.0 Adolescent/Adult'],
  ['F64.2 Çocuk', 'F64.2 Childhood'],
  ['Ergen/Erişkin HA60 | Çocukluk HA61 — ICD-11 Bölüm 17', 'Adolescent/Adult HA60 | Childhood HA61 — ICD-11 Ch. 17'],
  ['F41.x / F42.x — Peripartum Bağlam', 'F41.x / F42.x — Peripartum Context'],
  ['ICD-11 Gebelik/Lohusalık İlişkili Ruhsal Bozukluk, Psikozsuz', 'ICD-11 Peripartum Mental Disorder without Psychotic Symptoms'],
  ['İlaç Yan Etkisi', 'Medication-Induced'],
  ['Madde/İlaç İlişkili', 'Substance/Medication-Induced']
];

export function localizeDiagnosticCodeToEn(rawCode?: string): string {
  if (!rawCode) return '';
  let out = rawCode;
  for (const [tr, en] of DIAGNOSTIC_CODE_REPLACEMENTS_EN) {
    if (out.includes(tr)) {
      out = out.split(tr).join(en);
    }
  }
  return out;
}

export function getLocalizedDisorder(d: Disorder, lang: AppLanguage): Disorder {
  if (lang !== 'en') return d;

  const meta = ENGLISH_DISORDER_NAMES[d.id];
  const nameEn = meta?.name || d.name;
  const catEn = meta?.category || d.category;
  const dsmCodeEn = localizeDiagnosticCodeToEn(d.dsmCode);
  const icd11CodeEn = d.icd11Code ? localizeDiagnosticCodeToEn(d.icd11Code) : undefined;
  const curated = CURATED_EN_DISORDERS[d.id];

  const EN_DISORDER_REGULATORY_NOTES: Record<string, string> = {
    pans_pandas_note:
      'Immunomodulatory therapies (IVIG, plasmapheresis, prolonged prophylactic antibiotics) are NOT standard approved PANS/PANDAS indications; the AAP 2025 clinical report emphasizes rigorous scientific caution.',
    gender_incongruence:
      'Access to adolescent endocrine/medical care and institutional protocols (e.g., UK NHS post-Cass Review restrictions and national regulatory frameworks) varies by jurisdiction.',
    hyperprolactinemia_iatrogenic:
      'EMA PRAC (2019) requested adding warnings to SSRI/SNRI product information regarding sexual dysfunction that may persist after discontinuation (PSSD).'
  };
  const localizedRegulatoryNote = d.regulatoryStatusNote
    ? EN_DISORDER_REGULATORY_NOTES[d.id] ||
      'Regulatory approvals and clinical access criteria vary across jurisdictions; verify current local guidance.'
    : undefined;

  if (curated) {
    return {
      ...d,
      name: nameEn,
      category: catEn,
      dsmCode: dsmCodeEn,
      icd11Code: icd11CodeEn,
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
      ...(localizedRegulatoryNote ? { regulatoryStatusNote: localizedRegulatoryNote } : {}),
      references: [
        'American Psychiatric Association. DSM-5-TR (2022).',
        'World Health Organization. ICD-11 Clinical Descriptions and Diagnostic Requirements (2022).',
        'CANMAT, NICE, APA, and Maudsley Prescribing Guidelines (14th Ed.).'
      ]
    };
  }

  const clinical81 = SEO81_CLINICAL_EVIDENCE[d.id];
  if (clinical81) {
    // Preserve identity/codes and existing section structure; remove misleading generic
    // universal DSM criteria and indiscriminate first-line treatment assertions.
    return {
      ...d,
      name: nameEn,
      category: catEn,
      dsmCode: dsmCodeEn,
      icd11Code: icd11CodeEn,
      ...(localizedRegulatoryNote ? { regulatoryStatusNote: localizedRegulatoryNote } : {}),
      summary: clinical81.summary,
      durationRequired: 'Apply condition-specific DSM-5-TR / ICD-11 timing and impairment thresholds; see the relevant primary manual.',
      coreCriteria: [clinical81.summary, clinical81.assessmentAndDifferential],
      exclusions: [clinical81.assessmentAndDifferential],
      subtypesOrSpecifiers: [],
      differentialDiagnosis: [{
        condition: 'Condition-specific differential and evaluation',
        distinguishingFeatures: clinical81.assessmentAndDifferential
      }],
      firstLineTreatments: [{
        category: 'Biological / Support' as Disorder['firstLineTreatments'][number]['category'],
        recommendation: clinical81.evidenceBasedCare,
        levelOfEvidence: 'Source-mapped clinical synthesis (physician review pending)'
      }],
      clinicalPearls: [clinical81.clinicalSafetyAndNosology],
      dsm5TrNotes: `For ${nameEn}, apply the actual DSM-5-TR criteria and specifiers rather than a universal syndrome template.`,
      icd11Notes: `Consult WHO ICD-11 requirements and nosological differences for ${nameEn}.`,
      references: clinical81.references.map((r: {label:string;url:string}) => `${r.label} — ${r.url}`)
    };
  }

  return {
    ...d,
    name: nameEn,
    category: catEn,
    dsmCode: dsmCodeEn,
    icd11Code: icd11CodeEn,
    ...(localizedRegulatoryNote ? { regulatoryStatusNote: localizedRegulatoryNote } : {}),
    summary: `${nameEn} (${dsmCodeEn} / ICD-11 ${icd11CodeEn || d.icd11Code}) is classified under ${catEn}. Clinical diagnosis requires meeting core syndromal duration and impairment thresholds while ruling out primary medical, neurological, and substance-induced mimics.`,
    durationRequired: 'Per DSM-5-TR / ICD-11 diagnostic duration and functional impairment criteria',
    coreCriteria: [
      `Core syndromal presentation consistent with ${nameEn} under DSM-5-TR (${dsmCodeEn}) and ICD-11 (${icd11CodeEn || d.icd11Code}).`,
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
    dsm5TrNotes: `DSM-5-TR Code: ${dsmCodeEn}. Verify full criterion checklist, specifiers, and comorbidity exclusions against the official manual.`,
    icd11Notes: `ICD-11 Code: ${icd11CodeEn || d.icd11Code}. Note WHO dimensional severity and cross-cultural formulation guidance.`,
    references: [
      'American Psychiatric Association. Diagnostic and Statistical Manual of Mental Disorders (DSM-5-TR), 2022.',
      'World Health Organization (WHO). ICD-11 Clinical Descriptions and Diagnostic Requirements, 2022.',
      'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).'
    ]
  };
}

// ============================================================================
// 3. PSYCHOTROPIC MEDICATIONS (159 MONOGRAPHS — CLEAN ENGLISH MONOGRAPHS)
// ============================================================================

function normalizeClinicalUnitsToEn(raw: string): string {
  return raw
    .replace(/mg\/gün/gi, 'mg/day')
    .replace(/mcg\/gün/gi, 'mcg/day')
    .replace(/g\/gün/gi, 'g/day')
    .replace(/aktif metaboliteler/gi, 'active metabolites')
    .replace(/aktif metaboliti?/gi, 'active metabolite')
    .replace(/depo dekanoat formu/gi, 'depot decanoate formulation')
    .replace(/dekanoat formu/gi, 'decanoate formulation')
    .replace(/bifazik eliminasyon/gi, 'biphasic elimination')
    .replace(/uzamış/gi, 'prolonged')
    .replace(/IM ajitasyonda/gi, 'IM in acute agitation')
    .replace(/hidroksibupropion/gi, 'hydroxybupropion')
    .replace(/Norketiapin/gi, 'norquetiapine')
    .replace(/Dehidroaripiprazol/gi, 'dehydroaripiprazole')
    .replace(/Ketiapin/gi, 'Quetiapine')
    .replace(/Klomipramin/gi, 'Clomipramine')
    .replace(/Desmetilklomipramin/gi, 'desmethylclomipramine')
    .replace(/Desipramin/gi, 'desipramine')
    .replace(/Nortriptilin/gi, 'nortriptyline')
    .replace(/\bvb\./gi, 'etc.')
    .replace(/saat/gi, 'hours')
    .replace(/gün/gi, 'days')
    .replace(/hafta/gi, 'weeks')
    .replace(/ayda bir/gi, 'monthly')
    .replace(/iki haftada bir/gi, 'every 2 weeks')
    .replace(/yatarken/gi, 'at bedtime')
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
  if (c.includes('muscarinic') || c.includes('5-ht2a inverse')) {
    const isMuscarinic = c.includes('muscarinic');
    return {
      indications: isMuscarinic
        ? ['Adult Schizophrenia (non-D2 M1/M4 muscarinic mechanism)']
        : ["Hallucinations and Delusions Associated with Parkinson's Disease Psychosis (FDA)"],
      sideEffects: isMuscarinic
        ? ['Nausea, vomiting, dyspepsia, constipation, gastroesophageal reflux', 'Increased blood pressure and heart rate; urinary retention', 'Minimal EPS, akathisia, hyperprolactinemia, or metabolic weight gain']
        : ['Peripheral edema, nausea, confusional state', 'QTc prolongation, falls', 'No D2 blockade (does not worsen Parkinsonian motor symptoms)'],
      warnings: isMuscarinic
        ? ['Urinary retention, active biliary/hepatic impairment (contraindicated), delayed gastric emptying, elevated heart rate/BP, angioedema.']
        : ['Boxed warning: increased mortality in elderly patients with dementia-related psychosis outside approved PDP indication; monitor QTc prolongation.'],
      labs: isMuscarinic
        ? ['Baseline & periodic liver enzymes (AST/ALT/bilirubin), blood pressure, heart rate, urinary/biliary screening']
        : ['Baseline & periodic ECG (QTc), serum K/Mg, clinical monitoring for edema, falls, and confusion'],
      pregnancy: 'Limited human pregnancy and lactation data; individualize benefit-risk counseling.',
      pearls: isMuscarinic
        ? [`${nameEn} must be taken on an empty stomach (≥1 h before or ≥2 h after meals) so peripheral trospium absorption limits cholinergic GI adverse effects.`]
        : [`${nameEn} acts as a selective 5-HT2A inverse agonist without D2 affinity; full clinical response may take 4–6 weeks.`]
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
  if (c.includes('addiction') || c.includes('antidote')) {
    return {
      indications: [`Evidence-based substance use disorder or emergency toxicology indications for ${nameEn}`],
      sideEffects: ['Agent-specific autonomic, GI, hepatic, or precipitated-withdrawal effects — verify current official prescribing information (SmPC / FDA label).'],
      warnings: ['Confirm opioid/alcohol abstinence status, hepatic/renal function, QTc interactions, and emergency observation windows as applicable.'],
      labs: ['Baseline hepatic/renal panel, targeted toxicology/breath testing, and longitudinal relapse/safety follow-up.'],
      pregnancy: 'Review current ACOG, ASAM, and NIH LactMed guidance for individualized perinatal management.',
      pearls: [
        `Pair ${nameEn} with evidence-based psychosocial support, harm-reduction counseling, and safety monitoring.`,
        'Verify local regulatory registration and supervised dispensing rules before initiation.'
      ]
    };
  }
  if (c.includes('anticholinergic') || c.includes('movement disorder') || c.includes('side effect')) {
    return {
      indications: [`Management of drug-induced movement disorders / extrapyramidal symptoms (${nameEn})`],
      sideEffects: ['Anticholinergic burden (dry mouth, constipation, blurred vision, delirium) or sedation/QTc/hypotension depending on agent class.'],
      warnings: ['Avoid chronic unnecessary anticholinergic therapy (worsens tardive dyskinesia and cognition in older adults); check cardiac/asthma/glaucoma contraindications.'],
      labs: ['Targeted AIMS movement-disorder rating, orthostatic vitals/ECG, and periodic reassessment for deprescribing.'],
      pregnancy: 'Use only when clearly indicated after weighing maternal symptom relief against fetal/neonatal risks (NIH LactMed).',
      pearls: [
        `Match ${nameEn} to the exact movement syndrome: anticholinergics treat dystonia/parkinsonism, beta-blockers treat akathisia, and VMAT2 inhibitors treat tardive dyskinesia.`,
        'Reassess every 3–6 months to avoid unnecessary long-term adverse effects.'
      ]
    };
  }
  return {
    indications: [`Targeted neuropsychiatric and clinical indications for ${nameEn} (${drugClassEn})`],
    sideEffects: ['Dose-dependent CNS, gastrointestinal, renal, or metabolic adverse effects — consult current official prescribing information (SmPC / FDA label).'],
    warnings: ['Verify contraindications, renal/hepatic dose adjustments, pregnancy prevention requirements, and drug-drug interactions before prescribing.'],
    labs: ['Baseline vital signs, targeted organ-function labs (hepatic/renal/CBC), and longitudinal clinical monitoring as indicated.'],
    pregnancy: 'Review current ACOG Guideline No. 5 and NIH LactMed monographs for individualized perinatal risk-benefit counseling.',
    pearls: [
      `Always verify local regulatory approval status, formulation availability, and dosing ceiling for ${nameEn}.`,
      'Combine pharmacotherapy with structured psychoeducation and measurement-based clinical follow-up.'
    ]
  };
}

interface CuratedEnMedicationOverride {
  indications?: string[];
  startingDose?: string;
  targetDose?: string;
  maxDose?: string;
  halfLife?: string;
  metabolismEnzymes?: string[];
  commonSideEffects?: string[];
  blackBoxWarnings?: string[];
  monitoringLabs?: string[];
  pregnancyLactation?: string;
  clinicalPearls?: string[];
  formulationsTR?: string;
  regulatoryNotes?: string;
  regionalApprovals?: string;
  offLabelNotes?: string[];
  references?: string[];
}

export const CURATED_EN_MEDICATIONS: Record<string, CuratedEnMedicationOverride> = {
  clozapine: {
    indications: [
      'Treatment-Resistant Schizophrenia (failure of >=2 adequate antipsychotic trials)',
      'Reduction of Recurrent Suicidal Behavior in Schizophrenia or Schizoaffective Disorder (FDA-approved)'
    ],
    startingDose: '12.5 mg once or twice daily (slow titration to minimize orthostasis/bradycardia)',
    targetDose: '300–450 mg/day (therapeutic trough plasma concentration commonly targeted >=350 ng/mL)',
    maxDose: '900 mg/day',
    halfLife: '12 hours (range 6–26 hours)',
    metabolismEnzymes: ['CYP1A2 (primary; induced by tobacco smoke, strongly inhibited by fluvoxamine/ciprofloxacin)', 'CYP2D6', 'CYP3A4', 'CYP2C19'],
    commonSideEffects: [
      'Severe neutropenia / agranulocytosis',
      'Severe constipation and gastrointestinal hypomotility / paralytic ileus',
      'Nocturnal hypersalivation',
      'Marked sedation, weight gain, diabetes/dyslipidemia',
      'Myocarditis / cardiomyopathy and dose-dependent seizures'
    ],
    blackBoxWarnings: [
      '1. Severe neutropenia / agranulocytosis (mandatory regular ANC monitoring!).',
      '2. Orthostatic hypotension, bradycardia, and syncope (especially during rapid titration or after >=48h interruption).',
      '3. Dose-related seizures.',
      '4. Myocarditis, pericarditis, and cardiomyopathy (monitor fever, tachycardia, CRP, troponin, ECG during weeks 1–8).',
      '5. Increased mortality in elderly patients with dementia-related psychosis.',
      '6. Fatal gastrointestinal hypomotility / bowel obstruction.'
    ],
    monitoringLabs: [
      'ANC Monitoring (Jurisdiction Split): US FDA paused REMS enforcement Feb 24, 2025 and ended centralized Clozapine REMS June 13, 2025, yet the boxed warning and routine ANC checks continue (US DailyMed: weekly 6 mo → biweekly 6–12 mo → monthly; BEN/Duffy-null thresholds apply). EMA PRAC/CHMP Sept 2025 DHPC (if no neutropenia): weekly weeks 1–18 → every 4 weeks weeks 19–52 → every 12 weeks year 2 → annually after 2 years; national UK MHRA and Turkish TITCK SmPC rules remain independently mandatory.',
      'Restart after Interruption (FDA DailyMed Sec. 2.6): 1 day missed → 40–50% of previous dose; 2 days → ~25%; >2 days (>48h) → restart at 12.5 mg once/twice daily with close orthostasis/bradycardia monitoring (verify local SmPC nuances).',
      'Weekly vitals, fever check, CRP, and troponin during weeks 1–6; proactive bowel-habit monitoring and metabolic panel.'
    ],
    pregnancyLactation: 'Individualize benefit–risk in pregnancy (screen gestational diabetes and neonatal sedation/CBC). Generally contraindicated/not recommended during breastfeeding due to infant agranulocytosis/sedation risk (NIH LactMed).',
    clinicalPearls: [
      'Gold-standard agent with strongest efficacy in treatment-resistant schizophrenia and suicidality in schizophrenia/schizoaffective disorder.',
      'Gastrointestinal hypomotility can be fatal—initiate prophylactic bowel regimens early. Sudden smoking cessation or fluvoxamine/ciprofloxacin co-administration sharply raises clozapine levels.'
    ],
    regulatoryNotes: 'US FDA ended centralized Clozapine REMS on June 13, 2025; EMA PRAC/CHMP Sept 2025 DHPC revised long-term EU frequency for non-neutropenic patients; national MHRA and TITCK hematologic rules remain independently active.',
    offLabelNotes: ['Severe refractory tardive dyskinesia or low-dose Parkinson’s disease psychosis (off-label in some jurisdictions).'],
    references: ['FDA Clozapine REMS Removal Update (June 13, 2025)', 'FDA DailyMed: Clozaril (Section 2.6)', 'EMA PRAC/CHMP Clozapine DHPC (September 2025)', 'Maudsley Prescribing Guidelines 14th Ed.', 'NIH LactMed']
  },
  lithium: {
    indications: ['Bipolar Disorder Acute Mania', 'Bipolar Disorder Maintenance Prophylaxis', 'Adjunctive Treatment-Resistant Depression (guideline-supported)'],
    startingDose: '300–600 mg/day (guided by weight, age, and eGFR)',
    targetDose: 'Maintenance: 0.6–0.8 mEq/L (up to 0.8–1.0 mEq/L in selected patients); Acute Mania: 0.8–1.2 mEq/L (12h trough)',
    maxDose: 'Titrate strictly to 12-hour trough serum level (>1.2–1.5 mEq/L raises toxicity). EXTRIP Hemodialysis: Recommended if >4.0 mEq/L + renal impairment OR impaired consciousness/seizures/life-threatening dysrhythmia at any level; Suggested if >5.0 mEq/L, significant confusion, or >36h expected to fall <1.0 mEq/L.',
    halfLife: '18–24 hours (extends to >=36 hours in older adults or renal impairment)',
    metabolismEnzymes: ['Not hepatically metabolized; excreted unchanged renally (proximal tubule reabsorption tracks sodium).'],
    commonSideEffects: ['Fine postural tremor', 'Polyuria and polydipsia (nephrogenic diabetes insipidus)', 'Weight gain', 'Hypothyroidism and goiter', 'Hyperparathyroidism / hypercalcemia', 'Acne / psoriasis exacerbation'],
    blackBoxWarnings: ['Narrow therapeutic index! Toxicity can occur close to therapeutic concentrations; monitor serum lithium levels and clinical neurotoxicity signs closely (FDA Boxed Warning).'],
    monitoringLabs: [
      '12-hour trough serum lithium (~5 days after dose change; every 3–6 months once stable).',
      'Serum creatinine / eGFR and electrolytes (Na) at baseline and every 3–6 months.',
      'TSH, Free T4, and serum calcium at baseline and every 6–12 months; baseline ECG if cardiac risk / age >40–50; pregnancy test when applicable.'
    ],
    pregnancyLactation: 'Small absolute increase in cardiac malformations (including Ebstein anomaly) during 1st trimester (~2–3/1000 baseline vs modest risk increase—lower than historical estimates); weigh against high peripartum relapse risk and obtain fetal echocardiography. Passes significantly into breast milk; most guidelines advise caution/avoidance or strict infant serum/TSH/renal monitoring (LactMed).',
    clinicalPearls: [
      'Strong observational and meta-analytic evidence for reduced suicide and all-cause mortality in mood disorders, though short-term RCT data vary and never substitute for crisis safety planning.',
      'NSAIDs, thiazide diuretics, ACE inhibitors/ARBs, dehydration, and sodium depletion precipitate acute lithium toxicity.'
    ],
    regulatoryNotes: 'Approved for acute mania and bipolar maintenance; unipolar TRD augmentation and suicide-risk reduction are guideline-supported.',
    references: ['FDA DailyMed: Lithium Carbonate', 'EXTRIP Lithium Poisoning Guideline (Decker et al., CJASN 2015)', 'Maudsley Prescribing Guidelines 14th Ed.', 'NIH LactMed: Lithium']
  },
  valproate: {
    indications: ['Bipolar Disorder Acute Manic or Mixed Episodes', 'Bipolar Maintenance (alternative where non-teratogenic options fail)', 'Epilepsy', 'Migraine Prophylaxis'],
    startingDose: '500–750 mg/day (inpatient acute mania loading 20–30 mg/kg/day under specialist monitoring)',
    targetDose: '50–100 mcg/mL trough (up to 85–125 mcg/mL in selected acute mania)',
    maxDose: 'Typically <=60 mg/kg/day (~2500–3000 mg/day max; guided by serum trough & tolerability)',
    halfLife: '9–16 hours',
    metabolismEnzymes: ['Hepatic glucuronidation (UGT)', 'Mitochondrial beta-oxidation', 'Strongly inhibits lamotrigine glucuronidation (doubles lamotrigine t½!)'],
    commonSideEffects: ['Weight gain', 'Alopecia (hair thinning)', 'Tremor', 'Nausea/dyspepsia', 'Thrombocytopenia', 'Sedation', 'Hyperammonemia / PCOS-like endocrine features'],
    blackBoxWarnings: [
      '1. SEVERE TERATOGENICITY & NEURODEVELOPMENTAL RISK: Major congenital malformations (neural tube defects) and persistent childhood IQ reduction/autism spectrum risk. CONTRAINDICATED in females of childbearing potential without a strict Pregnancy Prevention Program (PPP).',
      '2. Fatal hepatotoxicity (especially age <2 years or POLG mitochondrial disorders).',
      '3. Life-threatening pancreatitis.'
    ],
    monitoringLabs: [
      'Trough serum valproate, LFTs (AST/ALT), CBC (platelets), pregnancy test in females of reproductive potential, and serum ammonia if lethargy/confusion develops.',
      'EMA/TITCK/MHRA Male Precautions: Precautionary >=3-month effective contraception during/after cessation and 3-month sperm-donation ban based on retrospective observational paternal exposure signals (causality not established).'
    ],
    pregnancyLactation: 'HIGH TERATOGEN! Contraindicated in pregnancy for bipolar disorder and migraine. Regional safeguards differ: EMA and TITCK mandate female PPP with annual risk acknowledgement plus precautionary >=3-month male contraception/no sperm donation; UK MHRA uniquely mandates two-specialist sign-off for initiating patients <55 years; US FDA emphasizes pregnancy/migraine contraindications and boxed teratogenicity/IQ warnings. CRITICAL WARNING: Patients must NEVER stop valproate abruptly without consulting a specialist!',
    clinicalPearls: [
      'Co-prescribing with lamotrigine halves lamotrigine clearance—always use the strict reduced-dose valproate-lamotrigine starter schedule to prevent SJS/TEN.',
      'Valproate-induced hyperammonemic encephalopathy (lethargy, confusion, ataxia) can occur despite completely normal transaminases.',
      'Counsel both female and male patients never to discontinue valproate abruptly without specialist oversight due to status epilepticus or manic relapse risk.'
    ],
    regulatoryNotes: 'Regional safeguards differ: EMA & TITCK (PPP + >=3-month male precautionary contraception/sperm-donation ban), UK MHRA (additionally <55y two-specialist sign-off), and US FDA (pregnancy/migraine contraindication & teratogenicity/IQ boxed warnings).',
    references: ['FDA DailyMed: Depakote', 'EMA / MHRA / TITCK Valproate Safety Updates (2023–2024)', 'NIH LactMed: Valproic Acid']
  },
  olanzapine: {
    indications: [
      'Schizophrenia',
      'Bipolar I Acute Manic or Mixed Episodes',
      'Bipolar I Maintenance',
      'Acute Agitation (IM formulation only — no IV form exists)',
      'Treatment-Resistant / Bipolar Depression (combined with fluoxetine — FDA)'
    ],
    startingDose: '5–10 mg/day oral (acute mania 10–15 mg/day; 2.5–5 mg/day in older/frail patients)',
    targetDose: '10–20 mg/day',
    maxDose: '20 mg/day oral label ceiling (EU EMA EPAR combined PO+IM cap: 20 mg/day; US FDA short-acting IM label max: 30 mg/day; verify national TITCK SmPC separately)',
    halfLife: '21–54 hours (mean ~30 hours)',
    metabolismEnzymes: ['UGT1A4 (primary)', 'CYP1A2 (induced by tobacco smoke PAHs)', 'FMO3', 'CYP2D6 (minor)'],
    commonSideEffects: ['Marked weight gain', 'Hyperglycemia / type 2 diabetes and dyslipidemia', 'Sedation', 'Orthostatic hypotension', 'Anticholinergic effects'],
    blackBoxWarnings: [
      'Increased mortality in elderly patients with dementia-related psychosis (FDA Boxed Warning).',
      'Post-Injection Delirium/Sedation Syndrome (PDSS) with long-acting olanzapine pamoate (Zypadhera) requiring >=3h medical observation.'
    ],
    monitoringLabs: ['Weight/BMI at baseline, weeks 4, 8, 12, then regularly; waist circumference, BP, fasting glucose/HbA1c, and lipids at baseline, 12 weeks, and annually (ADA/APA).'],
    pregnancyLactation: 'Monitor maternal metabolic status and 3rd-trimester neonatal EPS/withdrawal; low breast-milk transfer with infant monitoring per LactMed.',
    clinicalPearls: [
      'Smoking induces CYP1A2 clearance; smoking cessation can sharply raise olanzapine plasma levels.',
      'IM-only parenteral formulation (no IV olanzapine exists). US FDA advises against co-administering IM olanzapine with parenteral benzodiazepines; EU EMA EPAR requires >=1h separation with continuous vital/SpO2 monitoring if unavoidable (many ED protocols enforce >=2h; national TITCK SmPC requires independent verification).'
    ],
    regulatoryNotes: 'Oral ceiling 20 mg/day; combined PO+IM daily cap differs between EU EMA EPAR (20 mg/day) and US FDA IM label (30 mg/day), while Turkish TITCK SmPC requires separate national verification.',
    references: ['FDA DailyMed: Zyprexa / Zyprexa IntraMuscular', 'EMA SmPC: Olanzapine', 'ADA/APA Antipsychotic Monitoring Consensus', 'NIH LactMed']
  },
  lamotrigine: {
    indications: ['Maintenance / Relapse Prevention of Bipolar I Disorder (particularly depressive episodes)', 'Epilepsy'],
    startingDose: 'Monotherapy: 25 mg/day weeks 1–2 -> 50 mg/day weeks 3–4; with Valproate: 25 mg every other day weeks 1–2; with Carbamazepine: 50 mg/day weeks 1–2',
    targetDose: '200 mg/day monotherapy (100 mg/day with valproate; 300–400 mg/day with strong UGT inducers)',
    maxDose: '200 mg/day bipolar maintenance monotherapy (100–200 mg/day with valproate; 400 mg/day with carbamazepine)',
    halfLife: '25–33 hours (extends to ~60–70h with valproate; ~13–14h with carbamazepine)',
    metabolismEnzymes: ['Hepatic glucuronidation (UGT1A4)'],
    commonSideEffects: ['Benign rash', 'Headache', 'Dizziness / diplopia', 'Insomnia', 'Rare aseptic meningitis'],
    blackBoxWarnings: ['Life-threatening serious skin rashes (Stevens-Johnson Syndrome [SJS], TEN, DRESS) — discontinue immediately if rash occurs; rapid titration or high starting dose with valproate markedly raises risk (FDA Boxed Warning).'],
    monitoringLabs: ['Skin, mucosal, fever, and lymphadenopathy checks during first 8–12 weeks; adjust dosing when starting/stopping estrogen contraceptives, valproate, or carbamazepine.'],
    pregnancyLactation: 'Relatively low malformation risk compared with valproate; pregnancy UGT1A4 induction lowers serum levels by 40–60% with rapid postpartum rebound requiring monitoring. Passes into breast milk (LactMed).',
    clinicalPearls: [
      'Restart titration from the beginning (25 mg/day) if interrupted >5 half-lives (~5 days on monotherapy) to minimize SJS/TEN risk.',
      'Effective for preventing bipolar depressive relapses in maintenance; ineffective and unindicated for acute mania, and slow titration limits rapid monotherapy utility in severe acute depression.'
    ],
    regulatoryNotes: 'Approved for Bipolar I maintenance; NOT effective or indicated for acute mania.',
    references: ['FDA DailyMed: Lamictal', 'EMA SmPC: Lamotrigine', 'NIH LactMed: Lamotrigine']
  },
  ziprasidone: {
    indications: ['Schizophrenia', 'Bipolar I Acute Manic or Mixed Episodes (+ adjunct maintenance to lithium/valproate — FDA)', 'Acute Agitation (IM)'],
    startingDose: 'Oral: 20–40 mg twice daily WITH FOOD; IM: 10–20 mg',
    targetDose: 'Oral: 40–80 mg twice daily (80–160 mg/day)',
    maxDose: 'Oral: 160 mg/day (80 mg BID); IM: 40 mg/day',
    halfLife: '7 hours (oral); 2–5 hours (IM)',
    metabolismEnzymes: ['Aldehyde oxidase (~2/3)', 'CYP3A4 (~1/3)'],
    commonSideEffects: ['Somnolence', 'Akathisia / EPS', 'Dizziness / orthostasis', 'QTc prolongation (greater than several other SGAs)', 'DRESS (FDA warning)'],
    blackBoxWarnings: [
      'Increased mortality in elderly patients with dementia-related psychosis (FDA Boxed Warning).',
      'QTc prolongation: CONTRAINDICATED with known QT prolongation, recent acute MI, decompensated heart failure, or QTc-prolonging drugs.'
    ],
    monitoringLabs: ['Baseline ECG (avoid/stop if QTc >500 ms), serum K and Mg (correct hypokalemia/hypomagnesemia), skin monitoring for DRESS.'],
    pregnancyLactation: 'Limited pregnancy/lactation data; monitor 3rd-trimester neonatal adaptation (LactMed).',
    clinicalPearls: [
      'MUST be taken with a >=500 kcal meal: fasting reduces oral bioavailability by ~50%, leading to suboptimal exposure rather than complete zero efficacy (total caloric threshold >=500 kcal matters more than fat content).',
      'Highly favorable metabolic/weight profile, balanced by QTc contraindications, DRESS warning, and BID fed dosing.'
    ],
    regulatoryNotes: 'FDA DRESS warning; strict QTc contraindications.',
    references: ['FDA DailyMed: Geodon', 'EMA SmPC: Zeldox', 'NIH LactMed: Ziprasidone']
  },
  prazosin: {
    indications: [
      'Hypertension (FDA-approved)',
      'PTSD-Associated Nightmares (VA/DoD 2023: conditional "Weak For" recommendation SOLELY for nightmares; "Suggests Against" for global PTSD symptoms — off-label)'
    ],
    startingDose: '1 mg AT BEDTIME ONLY (take while at bedside and lie down immediately to prevent First-Dose Syncope!)',
    targetDose: '2–10 mg/day (evening/divided for nightmares; higher doses studied in male combat veterans)',
    maxDose: '15–20 mg/day',
    halfLife: '2–3 hours',
    metabolismEnzymes: ['Extensive hepatic metabolism'],
    commonSideEffects: ['FIRST-DOSE ORTHOSTATIC HYPOTENSION & SYNCOPE', 'Dizziness, palpitations', 'Nasal congestion', 'Rare priapism'],
    monitoringLabs: ['Orthostatic blood pressure (supine/standing) with every dose escalation; avoid additive hypotension with PDE-5 inhibitors'],
    pregnancyLactation: 'Insufficient safety data for nightmare use during pregnancy or lactation.',
    clinicalPearls: [
      'Critical VA/DoD 2023 PTSD CPG distinction: Prazosin receives a conditional "Weak For" recommendation ONLY for PTSD-associated trauma nightmares, whereas VA/DoD 2023 "Suggests Against" prazosin (monotherapy or augmentation) for global/overall PTSD symptoms following mixed large-trial findings (Raskind et al., NEJM 2018 VA PACT trial).',
      'Prioritize trauma-focused psychotherapy (PE, CPT, EMDR) and Imagery Rehearsal Therapy (IRT) for chronic nightmares.'
    ],
    regulatoryNotes: 'Off-label worldwide for PTSD-related nightmares; not recommended for global PTSD symptom severity.',
    offLabelNotes: ['PTSD-associated nightmares only (VA/DoD 2023 "Weak For" nightmares vs "Suggests Against" global PTSD symptoms)'],
    references: ['VA/DoD Clinical Practice Guideline for PTSD (2023)', 'Raskind MA et al. NEJM (2018)', 'AASM Nightmare Disorder Position Paper', 'FDA DailyMed: Minipress']
  },
  ...CURATED_EN_MEDICATIONS_EXPANSION
};

export function getLocalizedMedication(med: Medication, lang: AppLanguage): Medication {
  if (lang !== 'en') return med;

  const genericEn = ENGLISH_GENERIC_MED_NAMES[med.id] || med.genericName;
  const classEn = ENGLISH_DRUG_CLASS[med.drugClass] || med.drugClass;
  const profile = getDrugClassProfileEn(classEn, genericEn);
  const curated = CURATED_EN_MEDICATIONS[med.id];

  const TURKISH_TOKEN_RE =
    /[çğıöşüÇĞİÖŞÜ]|\b(?:ve|veya|ile|vb|formu|formları|yatarken|dekanoat|ajitasyon|ajitasyonda|metabolit|metabolitler|metaboliteler|bifazik|eliminasyon|aralık|yavaş|hızlı|artış|doz|dozda|bölünmüş|günde|haftada|ayda|dakika|saniye|erişkin|çocuk|ergen|başlangıç|hedef|kas|içi|damar|tok|aç|karnına|önce|sonra|kadar|civarında|ortalama|kişiye|göre|uzamış|yarı|ömrü|yok|bilinmiyor)\b/i;

  const safeText = (trStr: string, fallback: string) => {
    const normalized = normalizeClinicalUnitsToEn(trStr)
      .replace(/(\d+)\s+in divided doses/gi, 'in $1 divided doses')
      .replace(/at bedtime at bedtime/gi, 'at bedtime');
    // If remaining string still contains Turkish-specific characters or untranslated Turkish words, extract numeric range or return crisp English fallback
    if (TURKISH_TOKEN_RE.test(normalized)) {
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
    drugClass: classEn as Medication['drugClass'],
    indications: curated?.indications || profile.indications,
    startingDose: curated?.startingDose || safeText(med.startingDose, 'RANGE:Individualized per official SmPC / FDA label'),
    targetDose: curated?.targetDose || safeText(med.targetDose, 'RANGE:Titrate to clinical response & tolerability'),
    maxDose: curated?.maxDose || safeText(med.maxDose, 'RANGE:Per FDA / EMA maximum label ceiling'),
    halfLife: curated?.halfLife || safeText(med.halfLife, 'RANGE:See official pharmacokinetic label'),
    metabolismEnzymes:
      curated?.metabolismEnzymes ||
      med.metabolismEnzymes.map((e) => {
        let cleaned = e
          .replace(/Karaciğerde metabolize OLMAZ\s*\(([^)]+)\)/gi, 'No hepatic metabolism ($1)')
          .replace(/Karaciğerde metabolize OLMAZ/gi, 'No hepatic metabolism')
          .replace(/Karaciğerde minimal metabolizma/gi, 'Minimal hepatic metabolism')
          .replace(/Karaciğerde minimal metabolize olur/gi, 'Minimal hepatic metabolism')
          .replace(/Karaciğerde az metabolize olur/gi, 'Minimal hepatic metabolism')
          .replace(/Karaciğer metabolizması/gi, 'Hepatic metabolism')
          .replace(/Karaciğer glukuronidasyonu/gi, 'Hepatic glucuronidation')
          .replace(/Karaciğer alkol dehidrogenaz/gi, 'Hepatic alcohol dehydrogenase')
          .replace(/Karaciğer sitozolik redüksiyon/gi, 'Hepatic cytosolic reduction')
          .replace(/Karaciğer hidroksilasyonu/gi, 'Hepatic hydroxylation')
          .replace(/Karboksilesteraz 1 \(CES1A1\) ile ritalinik aside hidroliz \(CYP450 aracılığı minimaldir\)/gi, 'Carboxylesterase 1 (CES1A1) hydrolysis to ritalinic acid (minimal CYP450)')
          .replace(/Eritrosit hidrolizi \(CYP450[’']?den etkilenmez!?\)\s*->\s*aktif d-amfetamin \(CYP2D6 ve renal pH bağımlı atılım\)/gi, 'Erythrocyte hydrolysis (CYP450-independent) -> active d-amphetamine (CYP2D6 & renal pH-dependent clearance)')
          .replace(/Hedef enzim esterazları ile hidroliz \(CYP450[’']?Yİ KULLANMAZ[^)]*\)/gi, 'Target esterase hydrolysis (CYP450-independent; minimal drug interactions)')
          .replace(/Aldehit Dehidrogenaz \(ALDH\) irreversibl inhibisyonu \+ CYP2E1\/2C9 inhibisyonu \(varfarin ve fenitoin düzeyini artırır!?\)/gi, 'Irreversible ALDH inhibition + CYP2E1/2C9 inhibition (raises warfarin & phenytoin)')
          .replace(/UGT1A4 doğrudan glukuronidasyonu/gi, 'Direct UGT1A4 glucuronidation')
          .replace(/UGT glukuronidasyonu ve böbrekten değişmeden atılım/gi, 'UGT glucuronidation & unchanged renal excretion')
          .replace(/UGT Glukuronidasyon\s*\(([^)]+)\)/gi, 'UGT glucuronidation ($1)')
          .replace(/Karbamoyl glukuronidasyon/gi, 'Carbamoyl glucuronidation')
          .replace(/Beta-oksidasyon ve N-demetilasyon/gi, 'Beta-oxidation and N-demethylation')
          .replace(/Karbonil redüktaz/gi, 'Carbonyl reductase')
          .replace(/karbonil redüktaz/gi, 'carbonyl reductase')
          .replace(/Mide asidinde nordazepama hidroliz/gi, 'Gastric acid hydrolysis to nordazepam')
          .replace(/O-desmetilvenlafaksine dönüşüm/gi, 'conversion to O-desmethylvenlafaxine')
          .replace(/Paliperidona dönüşür/gi, 'converted to paliperidone')
          .replace(/nortriptiline dönüşüm/gi, 'converted to nortriptyline')
          .replace(/hidroksimidazolam aktif metabolit — böbrekten atılır!?/gi, 'hydroxymidazolam active metabolite — renally cleared')
          .replace(/aktif metabolit mCPP oluşumu; mCPP CYP2D6 ile yıkılır/gi, 'active metabolite mCPP formed; mCPP cleared via CYP2D6')
          .replace(/CYP450 bağımlılığı minimaldir/gi, 'minimal CYP450 dependence')
          .replace(/CYP450 etkileşimi( yok)?!?/gi, (m) => (/yok/i.test(m) ? 'no CYP450 interactions' : 'CYP450 interactions'))
          .replace(/CYP etkileşimi yok!?/gi, 'no CYP450 interactions')
          .replace(/CYP450 KULLANMAZ/gi, 'CYP450-independent')
          .replace(/CYP450 bağımsız/gi, 'CYP450-independent')
          .replace(/CYP2D6[’']dan bağımsızdır!?/gi, 'CYP2D6-independent')
          .replace(/neredeyse tamamen böbrekten değişmeden atılır/gi, 'excreted almost entirely unchanged renally')
          .replace(/büyük oranda böbreklerden değişmeden atılır/gi, 'primarily excreted unchanged renally')
          .replace(/temel olarak böbreklerden değişmeden atılır/gi, 'primarily excreted unchanged renally')
          .replace(/çoğunlukla böbrekten değişmeden atılır/gi, 'primarily excreted unchanged renally')
          .replace(/böbrekten değişmeden atılım/gi, 'unchanged renal excretion')
          .replace(/böbrekten değişmeden atılır/gi, 'excreted unchanged renally')
          .replace(/BÖBREKTEN DEĞİŞMEDEN ATILIR/gi, 'excreted unchanged renally')
          .replace(/Böbrekten değişmeden atılım/gi, 'unchanged renal excretion')
          .replace(/böbrekten atılır/gi, 'renally cleared')
          .replace(/karaciğer,?/gi, 'hepatic,')
          .replace(/(^|[^A-Za-z0-9_çğıöşüÇĞİÖŞÜ])Substrat[ıi]?(?=$|[^A-Za-z0-9_çğıöşüÇĞİÖŞÜ])/g, '$1Substrate')
          .replace(/(^|[^A-Za-z0-9_çğıöşüÇĞİÖŞÜ])substrat[ıi]?(?=$|[^A-Za-z0-9_çğıöşüÇĞİÖŞÜ])/g, '$1substrate')
          .replace(/(^|[^A-Za-z0-9_çğıöşüÇĞİÖŞÜ])[İI]nhibitör[üu]?(?=$|[^A-Za-z0-9_çğıöşüÇĞİÖŞÜ])/gi, '$1Inhibitor')
          .replace(/(^|[^A-Za-z0-9_çğıöşüÇĞİÖŞÜ])[İI][nN][dD][üÜ][kK][lL][eE][yY][iİ][cC][iİ](?:[sS][iİ])?(?=$|[^A-Za-z0-9_çğıöşüÇĞİÖŞÜ])/gi, '$1Inducer')
          .replace(/Renal atılım/gi, 'Renal excretion')
          .replace(/Glukuronidasyon/gi, 'Glucuronidation')
          .replace(/glukuronidasyon/gi, 'glucuronidation')
          .replace(/Güçlü|GÜÇLÜ/g, 'Strong')
          .replace(/güçlü/g, 'strong')
          .replace(/\bOrta düzey\b|\bOrta\b|\bORTA\b/g, 'Moderate')
          .replace(/\borta düzey\b|\borta\b/g, 'moderate')
          .replace(/Zayıf|ZAYIF/g, 'Weak')
          .replace(/zayıf/g, 'weak')
          .replace(/Ana yol|ana yol/gi, 'primary pathway')
          .replace(/Ana/g, 'Primary')
          .replace(/Minör|minör/g, 'minor')
          .replace(/Minimal/g, 'Minimal')
          .replace(/kısmi/g, 'partial')
          .replace(/katkı(sı)?/g, 'contribution')
          .replace(/Çok güçlü/gi, 'Very strong')
          .replace(/çok sayıda ilaç etkileşimi!?/gi, 'numerous drug interactions')
          .replace(/yüksek ilk geçiş etkisi/gi, 'high first-pass effect')
          .replace(/greyfurt suyu ile belirgin artar!?/gi, 'markedly increased by grapefruit juice')
          .replace(/sigara düzeyini düşürür!?/gi, 'smoking reduces plasma levels')
          .replace(/DİKKAT:/gi, 'CAUTION:')
          .replace(/KONTRENDİKE!?/gi, 'CONTRAINDICATED')
          .replace(/Yavaş metabolize edicide yarı doz!?/gi, 'halve dose in CYP2D6 poor metabolizers')
          .replace(/inaktif ve kısmen aktif metabolitler/gi, 'inactive and partially active metabolites')
          .replace(/doğum kontrol haplarını etkisizleştirir!?/gi, 'reduces oral contraceptive efficacy')
          .replace(/ORAL KONTRASEPTİF etkinliğini azaltabilir/gi, 'may reduce oral contraceptive efficacy')
          .replace(/≥200 mg\/gün dozda/gi, 'at >=200 mg/day')
          .replace(/düzeyi(ni)? artırır/gi, 'raises levels')
          .replace(/düzey(i)? yükselir/gi, 'levels increase')
          .replace(/ZORUNLU DOZ DÜZENLEMESİ!?/gi, 'dose adjustment required')
          .replace(/aktif metaboliti?/gi, 'active metabolite')
          .replace(/ve/g, 'and')
          .replace(/ile/g, 'with');
        if (/[çğıöşüÇĞİÖŞÜ]/.test(cleaned)) {
          // Strip remaining Turkish parenthetical commentary cleanly while preserving enzyme/clearance tokens
          const asciiPart = cleaned.replace(/\s*\([^)]*[çğıöşüÇĞİÖŞÜ][^)]*\)/g, '').trim();
          cleaned = asciiPart && !/[çğıöşüÇĞİÖŞÜ]/.test(asciiPart)
            ? asciiPart
            : 'See clinical pharmacokinetic & interaction table';
        }
        return cleaned;
      }),
    receptorProfile: med.receptorProfile.map((r) => {
      const enTarget = r.target
        .replace(/Serotonin Taşıyıcı(?:sı)?/gi, 'Serotonin Transporter')
        .replace(/Dopamin Taşıyıcı(?:sı)?/gi, 'Dopamine Transporter')
        .replace(/Noradrenalin Taşıyıcı(?:sı)?/gi, 'Norepinephrine Transporter')
        .replace(/Norepinefrin Taşıyıcı(?:sı)?/gi, 'Norepinephrine Transporter')
        .replace(/Veziküler Monoamin Taşıyıcı-2/gi, 'Vesicular Monoamine Transporter-2')
        .replace(/Taşıyıcı(?:sı)?/gi, 'Transporter')
        .replace(/Primer & Allosterik Bölge/gi, 'Primary & Allosteric Site')
        .replace(/Benzodiazepin Allosterik Bölgesi/gi, 'Benzodiazepine Allosteric Site')
        .replace(/Benzodiazepin Bağlanma Bölgesi/gi, 'Benzodiazepine Binding Site')
        .replace(/Benzodiazepin Omega-1\/2 Bölgesi/gi, 'Benzodiazepine Omega-1/2 Site')
        .replace(/BZD bağlanma bölgesi/gi, 'BZD binding site')
        .replace(/Nikotinik Asetilkolin Reseptörleri/gi, 'Nicotinic Acetylcholine Receptors')
        .replace(/Nikotinik Reseptör/gi, 'Nicotinic Receptor')
        .replace(/Presinaptik Alfa-2 Adrenoreseptör Antagonizması/gi, 'Presynaptic Alpha-2 Adrenoreceptor Antagonism')
        .replace(/Alfa-(\d+[A-Za-z]?)/gi, 'Alpha-$1')
        .replace(/Beta-(\d+)/gi, 'Beta-$1')
        .replace(/Adrenerjik Reseptör/gi, 'Adrenergic Receptor')
        .replace(/Adrenerjik/gi, 'Adrenergic')
        .replace(/Asetilkolinesteraz/gi, 'Acetylcholinesterase')
        .replace(/Bütirilkolinesteraz/gi, 'Butyrylcholinesterase')
        .replace(/Asetaldehit Dehidrogenaz/gi, 'Aldehyde Dehydrogenase')
        .replace(/Dopamin Beta-Hidroksilaz/gi, 'Dopamine Beta-Hydroxylase')
        .replace(/Asetilkolin/gi, 'Acetylcholine')
        .replace(/İnositol Monofosfataz/gi, 'Inositol Monophosphatase')
        .replace(/Karbonik Anhidraz/gi, 'Carbonic Anhydrase')
        .replace(/Ryanodin Reseptör/gi, 'Ryanodine Receptor')
        .replace(/Sarkoplazmik Retikulum/gi, 'Sarcoplasmic Reticulum')
        .replace(/İskelet Kası/gi, 'Skeletal Muscle')
        .replace(/Hızlı Kardiyak Na\+ Kanalları/gi, 'Fast Cardiac Na+ Channels')
        .replace(/Kardiyak Hızlı Sodyum/gi, 'Fast Cardiac Sodium')
        .replace(/Kardiyak Na\+ Kanalları/gi, 'Cardiac Na+ Channels')
        .replace(/Voltaj Kapılı Sodyum Kanalları/gi, 'Voltage-Gated Sodium Channels')
        .replace(/Voltaj Kapılı Sodyum Kanalı/gi, 'Voltage-Gated Sodium Channel')
        .replace(/Voltaj Kapılı Kalsiyum Kanalı/gi, 'Voltage-Gated Calcium Channel')
        .replace(/Voltaj Kapılı/gi, 'Voltage-Gated')
        .replace(/Voltaj Bağımlı/gi, 'Voltage-Dependent')
        .replace(/T-tipi/gi, 'T-type')
        .replace(/Kanalları/gi, 'Channels')
        .replace(/Kanalı/gi, 'Channel')
        .replace(/Kanal Blokörü/gi, 'Channel Blocker')
        .replace(/Kanal Blokajı/gi, 'Channel Blockade')
        .replace(/Alt Ünitesi/gi, 'Subunit')
        .replace(/Subünit/gi, 'Subunit')
        .replace(/Multireseptör/gi, 'Multi-Receptor')
        .replace(/Otoreseptör/gi, 'Autoreceptor')
        .replace(/Reseptörleri/gi, 'Receptors')
        .replace(/Reseptörü/gi, 'Receptor')
        .replace(/Reseptör/gi, 'Receptor')
        .replace(/Antihistaminik/gi, 'Antihistamine')
        .replace(/Glutamaterjik/gi, 'Glutamatergic')
        .replace(/GABA-?erjik/gi, 'GABAergic')
        .replace(/Glutamat/gi, 'Glutamate')
        .replace(/Histamin/gi, 'Histamine')
        .replace(/Amfetamin/gi, 'Amphetamine')
        .replace(/Noradrenalin/gi, 'Norepinephrine')
        .replace(/Dopamin(?!e)/gi, 'Dopamine')
        .replace(/Oreksin/gi, 'Orexin')
        .replace(/Melatonin/gi, 'Melatonin')
        .replace(/Tiroid/gi, 'Thyroid')
        .replace(/Nükleer/gi, 'Nuclear')
        .replace(/Mü-Opioid|Mü \(μ\)/gi, 'Mu (μ) Opioid')
        .replace(/Antikolinerjik/gi, 'Anticholinergic')
        .replace(/Muskarinik/gi, 'Muscarinic')
        .replace(/İmidazolin/gi, 'Imidazoline')
        .replace(/Kainat/gi, 'Kainate')
        .replace(/Voltaj/gi, 'Voltage')
        .replace(/Transaminaz/gi, 'Transaminase')
        .replace(/Modülasyon(?:u)?/gi, 'Modulation')
        .replace(/Seçiciliği|Seçicilik/gi, 'Selectivity')
        .replace(/yaklaşık 10 kat/gi, '~10-fold')
        .replace(/Güçlü/gi, 'Potent')
        .replace(/Antagonizması/gi, 'Antagonism')
        .replace(/Antagonisti/gi, 'Antagonist')
        .replace(/Parsiyel Agonizması/gi, 'Partial Agonism')
        .replace(/Agonizması/gi, 'Agonism')
        .replace(/Parsiyel Agonisti/gi, 'Partial Agonist')
        .replace(/Parsiyel\/Tam Agonist/gi, 'Partial/Full Agonist')
        .replace(/Ters Agonisti/gi, 'Inverse Agonist')
        .replace(/Agonisti/gi, 'Agonist')
        .replace(/İnhibisyonu/gi, 'Inhibition')
        .replace(/İnhibitör(?:ü)?/gi, 'Inhibitor')
        .replace(/Modülatörü/gi, 'Modulator')
        .replace(/Pozitif Allosterik Modülatörü/gi, 'Positive Allosteric Modulator')
        .replace(/Potansiyalizasyonu/gi, 'Potentiation')
        .replace(/Blokajı/gi, 'Blockade')
        .replace(/Etkileşimi/gi, 'Interaction')
        .replace(/Salınım İnhibitörü|Salınım Inhibitor/gi, 'Release Inhibitor')
        .replace(/Presinaptik Dopamin(?:e)? Salıcı/gi, 'Presynaptic Dopamine Releaser')
        .replace(/Presinaptik Salınım/gi, 'Presynaptic Release')
        .replace(/Salınım/gi, 'Release')
        .replace(/Salıcı/gi, 'Releaser')
        .replace(/Presinaptik/gi, 'Presynaptic')
        .replace(/Postsinaptik/gi, 'Postsynaptic')
        .replace(/Sinaptik ve Ekstrasinaptik/gi, 'Synaptic & Extrasynaptic')
        .replace(/Ters Taşınım/gi, 'Reverse Transport')
        .replace(/Geri Alım Pompası/gi, 'Reuptake Pump')
        .replace(/Geri Alım/gi, 'Reuptake')
        .replace(/zayıf blokaj/gi, 'weak blockade')
        .replace(/Zayıf/gi, 'Weak')
        .replace(/Düşük-Orta Afiniteli/gi, 'Low-Moderate Affinity')
        .replace(/Yüksek Afiniteli/gi, 'High-Affinity')
        .replace(/Yüksek Seçici/gi, 'Highly Selective')
        .replace(/Selektif/gi, 'Selective')
        .replace(/Seçici/gi, 'Selective')
        .replace(/Non-selektif/gi, 'Non-selective')
        .replace(/Non-kompetitif/gi, 'Non-competitive')
        .replace(/Kompetitif/gi, 'Competitive')
        .replace(/(^|[^A-Za-z])İrreversibl/gi, '$1Irreversible')
        .replace(/(^|[^A-Za-z])Reversibl/gi, '$1Reversible')
        .replace(/İkili/gi, 'Dual')
        .replace(/(^|[^A-Za-z])Saf(?=$|[^A-Za-z])/gi, '$1Pure')
        .replace(/(^|[^A-Za-zçğıöşüÇĞİÖŞÜ])Tam(?=$|[^A-Za-zçğıöşüÇĞİÖŞÜ])/gi, '$1Full')
        .replace(/Santral/gi, 'Central')
        .replace(/Periferik/gi, 'Peripheral')
        .replace(/Yüksek Potens(?:li)?/gi, 'High-Potency')
        .replace(/Düşük\/Orta Potens/gi, 'Low/Moderate-Potency')
        .replace(/Fenotiyazin/gi, 'Phenothiazine')
        .replace(/Tiyoksanten/gi, 'Thioxanthene')
        .replace(/Difenilbütilpiperidin/gi, 'Diphenylbutylpiperidine')
        .replace(/Siklopirrolon/gi, 'Cyclopyrrolone')
        .replace(/Z-İlaç|Z-ilacı/gi, 'Z-Drug')
        .replace(/Tetrasiklik/gi, 'Tetracyclic')
        .replace(/Döteryumlanmış/gi, 'Deuterated')
        .replace(/Lipofilik — KBB’yi geçer/gi, 'Lipophilic — crosses BBB')
        .replace(/M1 affinitesi çok düşük/gi, 'very low M1 affinity')
        .replace(/aripiprazole göre daha düşük intrinsik aktivite/gi, 'lower intrinsic activity than aripiprazole')
        .replace(/Dengeli ~1:1 \/ hafif NET baskın/gi, 'Balanced ~1:1 / slight NET predominance')
        .replace(/Ultra-Düşük Dozda 3–6 mg SEÇİCİ H1 BLOKAJI!?/gi, 'Selective H1 blockade at ultra-low 3–6 mg doses')
        .replace(/Ultra-Kısa Etkili/gi, 'Ultra-Short-Acting')
        .replace(/Aktif Metabolitler Üzerinden/gi, 'Via Active Metabolites')
        .replace(/Nordazepam üzerinden/gi, 'via Nordiazepam')
        .replace(/MHD üzerinden/gi, 'via MHD')
        .replace(/d-Amfetamin üzerinden|d-Amphetamine üzerinden/gi, 'via d-Amphetamine')
        .replace(/Norketiapin ile/gi, 'via Norquetiapine')
        .replace(/üzerinden/gi, 'via')
        .replace(/Dolaylı/gi, 'Indirect')
        .replace(/fosforilasyonu/gi, 'phosphorylation')
        .replace(/Aktif d-izomer/gi, 'Active d-isomer')
        .replace(/Amphetamine gibi veziküler (?:salınım|Release) yapmaz|Amfetamin gibi veziküler (?:salınım|Release) yapmaz/gi, 'no vesicular release unlike amphetamine')
        .replace(/Atipik Uyanıklık Ajanı/gi, 'Atypical Wakefulness Agent')
        .replace(/uyanıklık ağ aktivasyonu/gi, 'wakefulness network activation')
        .replace(/Tetrahidrobiopterin \(BH4\) Kofaktör Sentez Desteği/gi, 'Tetrahydrobiopterin (BH4) Cofactor Synthesis Support')
        .replace(/Mitokondriyal Kofaktör/gi, 'Mitochondrial Cofactor')
        .replace(/Tiamin Pirofosfat/gi, 'Thiamine Pyrophosphate')
        .replace(/Sistin-Glutamat Antiporter \(xCT\) & Glutatyon Öncülü|Cystine-Glutamate Antiporter \(xCT\) & Glutathione Precursor/gi, 'Cystine-Glutamate Antiporter (xCT) & Glutathione Precursor')
        .replace(/Sistin-Glutamate Antiporter \(xCT\) & Glutatyon Öncülü/gi, 'Cystine-Glutamate Antiporter (xCT) & Glutathione Precursor')
        .replace(/Serum pH Yükseltme/gi, 'Serum pH Alkalinization')
        .replace(/Çözünür Amiloid-Beta \(Aβ\) Protofibrilleri/gi, 'Soluble Amyloid-Beta (Aβ) Protofibrils')
        .replace(/N3pG Modifiye İnfolübl Amiloid-Beta Plakları|N3pG Modifiye İnsolübl Amiloid-Beta Plakları/gi, 'N3pG-Modified Insoluble Amyloid-Beta Plaques')
        .replace(/Plakları/gi, 'Plaques')
        .replace(/Artışı/gi, 'Enhancement')
        .replace(/Artırıcı/gi, 'Enhancer')
        .replace(/Denge/gi, 'Balance')
        .replace(/Sistem/gi, 'System')
        .replace(/Çeşitli|Karışım/gi, 'Mixture')
        .replace(/Rasemik Karışım/gi, 'Racemic Mixture')
        .replace(/Daha Büyük Partikül Boyutlu Nanokristal Depo/gi, 'Larger-Particle Nanocrystal Depot')
        .replace(/Nanokristal Süspansiyon/gi, 'Nanocrystal Suspension')
        .replace(/PLGA Polimer Mikrosfer/gi, 'PLGA Polymer Microsphere')
        .replace(/Hem AChE Hem BuChE|Hem (.*) Hem (.*)/gi, (_, a, b) => (a && b ? `Dual ${a} & ${b}` : _))
        .replace(/alfa-(\d+)-?delta/gi, 'alpha-$1-delta')
        .replace(/alfa-(\d+)/gi, 'alpha-$1')
        .replace(/\bveya\b/gi, 'or')
        .replace(/\bve\b/gi, 'and')
        .replace(/\bile\b/gi, 'with')
        .replace(/\s+/g, ' ')
        .trim();
      return {
        target: enTarget,
        affinity: r.affinity,
        clinicalEffect: `In vitro pharmacodynamic binding at ${enTarget.split('(')[0].trim()} (${AFFINITY_EN_MAP[r.affinity] || r.affinity} affinity) — heuristic only; in vivo clinical effects depend on BBB penetration, free plasma concentration, and actual PET target occupancy.`
      };
    }),
    commonSideEffects: curated?.commonSideEffects || profile.sideEffects,
    blackBoxWarnings: curated?.blackBoxWarnings || profile.warnings,
    monitoringLabs: curated?.monitoringLabs || profile.labs,
    pregnancyLactation: curated?.pregnancyLactation || profile.pregnancy,
    clinicalPearls: curated?.clinicalPearls || profile.pearls,
    formulationsTR: curated?.formulationsTR
      ? curated.formulationsTR
      : med.formulationsTR
      ? 'Available in standard oral and/or specialized formulations; verify local brand names, strengths, and official SmPC / FDA package inserts before prescribing.'
      : undefined,
    regulatoryNotes: curated?.regulatoryNotes
      ? curated.regulatoryNotes
      : med.regulatoryNotes
      ? 'Approved indications, pediatric age thresholds, and dosing ceilings may differ across FDA, EMA, NICE, and local regulatory agencies; confirm local labeling.'
      : undefined,
    regionalApprovals: curated?.regionalApprovals
      ? curated.regionalApprovals
      : med.regionalApprovals
      ? 'Regulatory approval scope varies across FDA, EMA, MHRA, and national formularies; consult current local prescribing information.'
      : undefined,
    offLabelNotes: curated?.offLabelNotes
      ? curated.offLabelNotes
      : med.offLabelNotes && med.offLabelNotes.length > 0
      ? ['Certain clinical uses discussed in international guidelines may be off-label depending on jurisdiction and require documented informed consent.']
      : undefined,
    references: curated?.references || [
      'Taylor DM, Barnes TRE, Young AH. The Maudsley Prescribing Guidelines in Psychiatry (14th Ed.).',
      'Stahl SM. Stahl’s Essential Psychopharmacology & Prescriber’s Guide.',
      'U.S. FDA Prescribing Information & European Medicines Agency (EMA) SmPC.'
    ]
  };
}
