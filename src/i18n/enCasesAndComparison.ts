export interface CaseOptionEn {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation: string;
}

export interface ClinicalInvestigationEn {
  id: string;
  name: string;
  result: string;
  isCritical: boolean;
}

export interface ClinicalCaseEn {
  id: string;
  title: string;
  patientProfile: string;
  chiefComplaint: string;
  historyOfPresentIllness: string;
  mseFindings: string[];
  investigations: ClinicalInvestigationEn[];
  question1: {
    prompt: string;
    options: CaseOptionEn[];
  };
  question2: {
    prompt: string;
    options: CaseOptionEn[];
  };
  clinicalTakeaway: string;
  guidelineReference: string;
}

export const CLINICAL_CASES_EN: ClinicalCaseEn[] = [
  {
    id: 'case-1',
    title: 'Case 1: Palpitations & Fear of Dying in the Emergency Department',
    patientProfile: '28-year-old female architect',
    chiefComplaint: '"My heart is pounding out of my chest, I can’t breathe, I thought I was dying."',
    historyOfPresentIllness:
      'Reports sudden-onset episodes occurring 2–3 times weekly over the past 3 weeks, lasting 10–15 minutes with severe palpitations, chest pressure, hand paresthesias, and fear of losing control. The most recent attack occurred on the subway, prompting an ED visit. No prior history; she notes drinking 4–5 large mugs of coffee daily over the past month during an intense deadline.',
    mseFindings: [
      'Appearance: Age-appropriate, visibly anxious and diaphoretic, repeatedly checking her radial pulse.',
      'Mood: Intensely anxious and fearful ("Am I having a heart attack?").',
      'Thought Content: Fear of imminent death and catastrophic somatic worries; no psychotic content.',
      'Orientation & Cognition: Fully oriented; intact insight.'
    ],
    investigations: [
      {
        id: 'ecg',
        name: '12-Lead ECG',
        result: 'Sinus tachycardia (HR: 112 bpm), no ischemia or arrhythmia, normal QTc (415 ms).',
        isCritical: true
      },
      {
        id: 'troponin',
        name: 'Cardiac Troponin I & CK-MB',
        result: 'Negative (<0.01 ng/mL). Acute coronary syndrome ruled out.',
        isCritical: true
      },
      {
        id: 'tsh',
        name: 'TSH & Free T4',
        result: 'TSH: 1.85 mIU/L, Free T4 normal. Thyrotoxicosis excluded.',
        isCritical: true
      },
      {
        id: 'blood_gas',
        name: 'Arterial/Venous Blood Gas',
        result: 'Mild respiratory alkalosis (pH: 7.48, pCO2: 31 mmHg) secondary to hyperventilation.',
        isCritical: false
      }
    ],
    question1: {
      prompt: 'With organic investigations completely normal, what is the most likely psychiatric diagnosis?',
      options: [
        {
          id: 'opt-1a',
          text: 'Panic Disorder (DSM-5-TR)',
          isCorrect: true,
          explanation:
            'Correct! Recurrent unexpected panic attacks accompanied by anticipatory anxiety about future attacks and negative organic workup confirm Panic Disorder.'
        },
        {
          id: 'opt-1b',
          text: 'Pheochromocytoma (Adrenal Tumor)',
          isCorrect: false,
          explanation:
            'Incorrect. Pheochromocytoma typically presents with sustained/paroxysmal severe hypertension, pounding headache, and profuse sweating rather than classic isolated brief panic episodes with normal vitals.'
        },
        {
          id: 'opt-1c',
          text: 'Somatic Symptom Disorder',
          isCorrect: false,
          explanation:
            'Incorrect. Somatic symptom disorder involves chronic multi-system physical distress over months rather than paroxysmal sympathetic surges.'
        },
        {
          id: 'opt-1d',
          text: 'Generalized Anxiety Disorder (GAD)',
          isCorrect: false,
          explanation:
            'Incorrect. GAD is characterized by persistent, pervasive worry for ≥6 months rather than discrete sudden panic attacks.'
        }
      ]
    },
    question2: {
      prompt: 'Per international guidelines (APA & CANMAT), what is the 1st-line pharmacological and psychotherapeutic approach?',
      options: [
        {
          id: 'opt-2a',
          text: 'Discharge on high-dose as-needed alprazolam monotherapy.',
          isCorrect: false,
          explanation:
            'Incorrect. Benzodiazepine monotherapy carries dependence risk and does not resolve the underlying fear conditioning of panic disorder.'
        },
        {
          id: 'opt-2b',
          text: 'SSRI (e.g., sertraline 25–50 mg) + Cognitive Behavioral Therapy (CBT) + caffeine reduction',
          isCorrect: true,
          explanation:
            'Correct! SSRIs are first-line evidence-based pharmacotherapy (initiated at half the usual depression dose to prevent early activation), paired with CBT to restructure catastrophic somatic misinterpretations.'
        },
        {
          id: 'opt-2c',
          text: 'Start atypical antipsychotic monotherapy (quetiapine 300 mg) immediately.',
          isCorrect: false,
          explanation: 'Incorrect. Antipsychotics are not first-line therapy for uncomplicated panic disorder.'
        },
        {
          id: 'opt-2d',
          text: 'No treatment is needed; simply advise the patient to take deep breaths.',
          isCorrect: false,
          explanation:
            'Incorrect. Recurrent impairing panic attacks with emerging avoidance warrant structured evidence-based medical and psychological care.'
        }
      ]
    },
    clinicalTakeaway:
      'In acute panic presentations in the ED, always exclude cardiac and thyroid pathology first, then reassure the patient clearly ("your heart is healthy; this is a sympathetic false alarm") and link them to SSRI + CBT care.',
    guidelineReference: 'APA Practice Guideline for the Treatment of Patients With Panic Disorder'
  },
  {
    id: 'case-2',
    title: 'Case 2: The Bipolar II Trap Masquerading as Resistant Depression',
    patientProfile: '34-year-old male software engineer',
    chiefComplaint: '"I have been on antidepressants for 3 years without full recovery. Raising the dose makes me intensely irritable and unable to sleep."',
    historyOfPresentIllness:
      'Treated for presumed MDD sequentially with escitalopram, duloxetine, and venlafaxine with only partial relief and frequent depressive relapses. Careful longitudinal history reveals a 4–5 day episode 2 years ago where he slept only 2–3 hours/night, felt "super-charged with racing ideas," and took out a bank loan to fund 3 simultaneous startup concepts.',
    mseFindings: [
      'Appearance: Fatigued, reduced eye contact, slumped posture.',
      'Mood: Dysphoric, irritable, and anhedonic.',
      'Thought Process: Mildly slowed; prominent worthlessness and guilt.',
      'Screening: Positive MDQ (9/13 items co-occurring with moderate-to-severe functional impact).'
    ],
    investigations: [
      {
        id: 'family_history',
        name: 'Family History Assessment',
        result: 'Maternal aunt has a history of suicide attempt and long-term lithium treatment.',
        isCritical: true
      },
      {
        id: 'bipolar_screener',
        name: 'MDQ & HCL-32 Screening',
        result: 'Positive score consistent with prior hypomanic episode.',
        isCritical: true
      },
      {
        id: 'thyroid_panel',
        name: 'Thyroid Function Tests',
        result: 'Within normal limits (euthyroid).',
        isCritical: false
      }
    ],
    question1: {
      prompt: 'Considering the longitudinal course and prior hypomanic period, what is the accurate diagnosis?',
      options: [
        {
          id: 'opt-2a1',
          text: 'Treatment-Resistant Major Depressive Disorder (TRD)',
          isCorrect: false,
          explanation:
            'Incorrect. A distinct ≥4-day period of decreased need for sleep, surging energy, and impulsive spending without hospitalization points to Bipolar II rather than unipolar TRD.'
        },
        {
          id: 'opt-2a2',
          text: 'Bipolar II Disorder (Current Major Depressive Episode)',
          isCorrect: true,
          explanation:
            'Correct! Bipolar II is defined by ≥1 major depressive episode and ≥1 hypomanic episode (≥4 days, without full mania). Unopposed antidepressants can destabilize mood and worsen irritability.'
        },
        {
          id: 'opt-2a3',
          text: 'Borderline Personality Disorder',
          isCorrect: false,
          explanation:
            'Incorrect. Distinct multi-day episodic surges with reduced need for sleep favor an episodic bipolar mood disorder.'
        },
        {
          id: 'opt-2a4',
          text: 'Schizoaffective Disorder',
          isCorrect: false,
          explanation: 'Incorrect. There are no independent psychotic symptoms outside mood episodes.'
        }
      ]
    },
    question2: {
      prompt: 'What is the most appropriate next pharmacotherapy step?',
      options: [
        {
          id: 'opt-2b1',
          text: 'Escalate venlafaxine to its maximum dose of 375 mg/day.',
          isCorrect: false,
          explanation:
            'Incorrect! Escalating unopposed SNRIs in bipolar depression risks manic switch, rapid cycling, and mixed agitation.'
        },
        {
          id: 'opt-2b2',
          text: 'Gradually taper off antidepressant monotherapy under supervision and initiate first-line Bipolar II therapy (quetiapine or mood stabilizer such as lithium / lamotrigine).',
          isCorrect: true,
          explanation:
            'Correct! Under CANMAT/ISBD 2018 guidelines, quetiapine is first-line for Bipolar II depression, with lithium and lamotrigine as core evidence-based options; avoid unopposed antidepressant monotherapy.'
        },
        {
          id: 'opt-2b3',
          text: 'Stop all medications and treat exclusively with psychotherapy.',
          isCorrect: false,
          explanation:
            'Incorrect. Bipolar disorder is a strongly neurobiological illness requiring foundational mood-stabilizing pharmacotherapy alongside psychotherapy.'
        }
      ]
    },
    clinicalTakeaway:
      'In every case of apparent treatment-resistant depression, systematically screen for past ≥4-day periods of decreased need for sleep and energized impulsivity (hypomania), plus family bipolar history.',
    guidelineReference: 'CANMAT and ISBD 2018 Guidelines for the Management of Patients with Bipolar Disorder'
  },
  {
    id: 'case-3',
    title: 'Case 3: Acute-Onset Confusion & Visual Hallucinations in an Older Adult',
    patientProfile: '76-year-old retired male teacher',
    chiefComplaint: '"Since last night, my father says strangers are in the room and doesn’t know where he is."',
    historyOfPresentIllness:
      'Brought by his daughter. Until 2 days ago he managed his own self-care independently despite mild forgetfulness. Over 48 hours he developed rapidly fluctuating alertness, nocturnal agitation, daytime drowsiness, and vivid visual hallucinations of insects and soldiers. Unable to sustain attention during conversation.',
    mseFindings: [
      'Consciousness: Fluctuating alertness over hours.',
      'Attention: Severely impaired (cannot recite months backwards or count back from 20).',
      'Perception: Formed visual hallucinations ("There are soldiers at the window").',
      'Orientation: Disoriented to time and place (believes the hospital is a hotel).'
    ],
    investigations: [
      {
        id: 'tam_idrar',
        name: 'Urinalysis & Microscopy',
        result: 'Heavy pyuria, nitrite positive, bacteriuria — Acute Urinary Tract Infection!',
        isCritical: true
      },
      {
        id: 'crp_wbc',
        name: 'CBC & CRP',
        result: 'WBC: 14,500/µL, CRP: 68 mg/L (marked infectious elevation).',
        isCritical: true
      },
      {
        id: 'electrolytes',
        name: 'Serum Sodium & Potassium',
        result: 'Sodium: 131 mEq/L (mild hyponatremia).',
        isCritical: true
      },
      {
        id: 'brain_ct',
        name: 'Non-Contrast Head CT',
        result: 'Chronic microvascular ischemic changes; no acute hemorrhage or mass.',
        isCritical: false
      }
    ],
    question1: {
      prompt: 'What is the primary diagnosis?',
      options: [
        {
          id: 'opt-3a1',
          text: 'Acute Delirium (Secondary to Urinary Tract Infection)',
          isCorrect: true,
          explanation:
            'Correct! Acute onset over hours-to-days, fluctuating course, impaired attention, and an acute infectious trigger (UTI) are hallmarks of Delirium.'
        },
        {
          id: 'opt-3a2',
          text: 'Alzheimer Dementia',
          isCorrect: false,
          explanation: 'Incorrect. Dementia progresses insidiously over months to years rather than erupting over 48 hours.'
        },
        {
          id: 'opt-3a3',
          text: 'Late-Onset Schizophrenia',
          isCorrect: false,
          explanation: 'Incorrect. Schizophrenia does not produce acutely fluctuating consciousness and disorientation.'
        }
      ]
    },
    question2: {
      prompt: 'What is the FIRST and MOST IMPORTANT emergency management step?',
      options: [
        {
          id: 'opt-3b1',
          text: 'Administer high-dose anticholinergics or sedating benzodiazepines.',
          isCorrect: false,
          explanation:
            'Incorrect! Benzodiazepines and anticholinergics worsen geriatric delirium and increase mortality.'
        },
        {
          id: 'opt-3b2',
          text: 'Promptly treat the underlying UTI with antibiotics + hydration + non-pharmacologic reorientation',
          isCorrect: true,
          explanation:
            'Correct! Definitively treating the medical trigger (infection and electrolyte imbalance) alongside lighting, family presence, and reorientation is the cornerstone of delirium care.'
        },
        {
          id: 'opt-3b3',
          text: 'Start donepezil immediately and discharge home.',
          isCorrect: false,
          explanation: 'Incorrect. Acute delirium is a medical emergency requiring hospital workup and stabilization.'
        }
      ]
    },
    clinicalTakeaway:
      'Acute hallucinations and confusion emerging over days in an older adult always signal an organic medical trigger (especially UTI, pneumonia, electrolyte shifts, or drug toxicity) until proven otherwise.',
    guidelineReference: 'NICE Clinical Guideline 103: Delirium: prevention, diagnosis and management'
  }
];

export interface GuidelineComparisonDataEn {
  disorderId: string;
  disorderName: string;
  category: string;
  canmat: {
    year: string;
    firstLine: string;
    psychotherapy: string;
    augmentation: string;
    specialHighlight: string;
  };
  apa: {
    year: string;
    firstLine: string;
    psychotherapy: string;
    augmentation: string;
    specialHighlight: string;
  };
  nice: {
    year: string;
    firstLine: string;
    psychotherapy: string;
    augmentation: string;
    specialHighlight: string;
  };
  ranzcp: {
    year: string;
    firstLine: string;
    psychotherapy: string;
    augmentation: string;
    specialHighlight: string;
  };
  consensusSummary: string;
  keyDifferences: string;
}

export const COMPARISON_MAP_DATA_EN: GuidelineComparisonDataEn[] = [
  {
    disorderId: 'mdd',
    disorderName: 'Major Depressive Disorder (MDD)',
    category: 'Mood Disorders',
    canmat: {
      year: '2023/2024 Update',
      firstLine: 'SSRI, SNRI, vortioxetine, bupropion XL, mirtazapine and/or CBT/IPT.',
      psychotherapy: 'CBT, Interpersonal Therapy (IPT), Behavioral Activation.',
      augmentation: 'Aripiprazole, brexpiprazole, quetiapine, or lithium (CANMAT native Level 1).',
      specialHighlight: '2023/2024 update integrates lifestyle, digital therapies, and measurement-based care.'
    },
    apa: {
      year: '2010',
      firstLine: 'SSRI, SNRI, bupropion, mirtazapine; psychotherapy alone in mild-to-moderate illness.',
      psychotherapy: 'CBT, Psychodynamic Psychotherapy, IPT.',
      augmentation: 'Lithium, thyroid hormone (T3), second-generation antipsychotic.',
      specialHighlight: 'Structured acute, continuation, and multi-year maintenance planning for recurrent illness.'
    },
    nice: {
      year: '2022 (NG222 · Adults)',
      firstLine: 'Less severe: guided self-help, group CBT, exercise. More severe: CBT + SSRI or patient choice.',
      psychotherapy: 'Individual/group CBT, IPT, Behavioral Activation.',
      augmentation: 'Lithium or antipsychotic augmentation (specialist evaluation).',
      specialHighlight: 'Applies strictly to adults (NG134 covers youth); emphasizes gradual, proportional antidepressant tapering.'
    },
    ranzcp: {
      year: '2020',
      firstLine: 'Biopsychosocial foundation + SSRI/SNRI + lifestyle (sleep, exercise).',
      psychotherapy: 'CBT, Acceptance and Commitment Therapy (ACT), Psychodynamic Therapy.',
      augmentation: 'Lithium or SGA (aripiprazole, quetiapine, olanzapine).',
      specialHighlight: 'Strong focus on unipolar–bipolar differentiation and circadian/light interventions.'
    },
    consensusSummary:
      'All four guidelines converge on evidence-based psychotherapy (CBT/IPT) and/or second-generation antidepressants as foundational care for moderate-to-severe adult depression.',
    keyDifferences:
      'NICE NG222 defers medication in less severe depression, whereas CANMAT 2023/2024 and APA allow earlier pharmacotherapy through shared decision-making.'
  },
  {
    disorderId: 'bipolar',
    disorderName: 'Bipolar Disorder (Mania & Maintenance)',
    category: 'Mood Disorders',
    canmat: {
      year: '2018 (ISBD)',
      firstLine: 'Mania: lithium, divalproex, quetiapine, aripiprazole. Maintenance: lithium (CANMAT/ISBD native Level 1).',
      psychotherapy: 'Interpersonal & Social Rhythm Therapy (IPSRT), Family-Focused Therapy, CBT.',
      augmentation: 'Lithium + divalproex or lithium + atypical antipsychotic.',
      specialHighlight: 'Strictly advises AGAINST antidepressant monotherapy in Bipolar I depression.'
    },
    apa: {
      year: '2002/2005',
      firstLine: 'Acute mania: lithium, valproate, or antipsychotic; combination if severe.',
      psychotherapy: 'Psychoeducation, Family Therapy, CBT.',
      augmentation: 'Dual mood-stabilizer combination or ECT.',
      specialHighlight: 'Therapeutic serum lithium monitoring (0.8–1.2 mEq/L acute; 0.6–0.8 mEq/L maintenance).'
    },
    nice: {
      year: '2014/2023–2025',
      firstLine: 'Mania: haloperidol, olanzapine, risperidone, or quetiapine. Maintenance: lithium.',
      psychotherapy: 'Individual/group psychoeducation and early-warning relapse planning.',
      augmentation: 'Olanzapine/quetiapine or restricted valproate if lithium is unsuitable.',
      specialHighlight: 'Prohibits valproate in females of childbearing potential without PPP; UK MHRA <55y two-specialist sign-off and male precautions apply regionally.'
    },
    ranzcp: {
      year: '2020',
      firstLine: 'Acute mania: antipsychotic or lithium. Maintenance: lithium primary prophylaxis.',
      psychotherapy: 'Sleep–wake rhythm stabilization and crisis prevention plan.',
      augmentation: 'Combination therapy (lithium + valproate or lithium + SGA).',
      specialHighlight: 'Highlights monotherapy strength of lamotrigine and quetiapine in Bipolar II depression.'
    },
    consensusSummary:
      'Lithium holds the strongest worldwide consensus for bipolar maintenance relapse prevention; observational cohorts and select meta-analyses associate lithium with lower suicide risk, though RCT evidence varies and crisis safety planning remains essential.',
    keyDifferences:
      'NICE prioritizes antipsychotics first in acute mania, while CANMAT and APA place lithium and divalproex as co-equal first-line options; guidelines also show nuanced differences regarding antidepressants in Bipolar II depression.'
  },
  {
    disorderId: 'scz',
    disorderName: 'Schizophrenia & Psychotic Disorders',
    category: 'Psychotic Disorders',
    canmat: {
      year: '2017 (CPA)',
      firstLine: 'Second-generation (atypical) antipsychotics (aripiprazole, risperidone, etc.).',
      psychotherapy: 'CBT for Psychosis (CBTp), Cognitive Remediation.',
      augmentation: 'Move DIRECTLY to clozapine in treatment-resistant cases.',
      specialHighlight: 'Start low in first-episode psychosis and initiate metabolic prevention early.'
    },
    apa: {
      year: '2021',
      firstLine: 'Antipsychotic monotherapy individualized by prior response and tolerability.',
      psychotherapy: 'Social skills training, CBTp, Supported Employment.',
      augmentation: 'Clozapine after 2 failed trials; VMAT2 inhibitor for Tardive Dyskinesia.',
      specialHighlight: 'Early recommendation of Long-Acting Injectable (LAI) depots when adherence is vulnerable.'
    },
    nice: {
      year: '2014',
      firstLine: 'Oral antipsychotic + CBTp and Family Interventions.',
      psychotherapy: 'CBTp (at least 16 sessions) and family intervention (at least 10 sessions).',
      augmentation: 'Prompt clozapine initiation in Treatment-Resistant Schizophrenia (TRS).',
      specialHighlight: 'Routine cardiometabolic surveillance (weight, glucose, lipids, ECG/QTc).'
    },
    ranzcp: {
      year: '2016',
      firstLine: 'Second-generation antipsychotics aligned with patient preference and side-effect profile.',
      psychotherapy: 'Psychosocial rehabilitation, smoking cessation, substance-use care.',
      augmentation: 'Clozapine for resistance; discuss LAI options early.',
      specialHighlight: 'Emphasizes severe relapse impact of comorbid cannabis and amphetamine use.'
    },
    consensusSummary:
      'Clozapine is unanimously recognized as the #1 evidence-based treatment for Treatment-Resistant Schizophrenia after 2 adequate failed antipsychotic trials.',
    keyDifferences:
      'NICE mandates minimum session thresholds for CBTp (≥16) and family work (≥10) for all patients, while APA and Canadian guidelines place greater emphasis on early LAI transitions and VMAT2 inhibitors.'
  },
  {
    disorderId: 'gad',
    disorderName: 'Generalized Anxiety Disorder (GAD)',
    category: 'Anxiety Disorders',
    canmat: {
      year: '2012/2014',
      firstLine: 'SSRI (escitalopram, sertraline), SNRI (venlafaxine XR, duloxetine), pregabalin.',
      psychotherapy: 'CBT (targeting intolerance of uncertainty and worry cycles).',
      augmentation: 'Buspirone, hydroxyzine, or atypical antipsychotic (quetiapine).',
      specialHighlight: 'Positions pregabalin as a fast-acting first-line option for somatic tension and sleep.'
    },
    apa: {
      year: '2009/2014',
      firstLine: 'SSRI, SNRI, or CBT; restrict benzodiazepines to very brief acute relief.',
      psychotherapy: 'Relaxation training, CBT, Mindfulness-based interventions.',
      augmentation: 'Buspirone or switch to SNRI.',
      specialHighlight: 'Because GAD is chronic, maintain effective pharmacotherapy for at least 12 months.'
    },
    nice: {
      year: '2011/2019',
      firstLine: 'Sertraline (1st-choice SSRI for safety and cost-effectiveness) or CBT.',
      psychotherapy: 'Individual CBT or Applied Relaxation.',
      augmentation: 'Pregabalin if SSRIs/SNRIs are not tolerated.',
      specialHighlight: 'Strictly advises AGAINST long-term benzodiazepine use due to dependence.'
    },
    ranzcp: {
      year: '2018',
      firstLine: 'SSRI or SNRI + CBT + lifestyle (caffeine reduction, regular aerobic exercise).',
      psychotherapy: 'CBT with structured worry tracking.',
      augmentation: 'Pregabalin or SGA augmentation.',
      specialHighlight: 'Screen systematically for comorbid depression and alcohol misuse.'
    },
    consensusSummary:
      'SSRIs/SNRIs and CBT are universal first-line pillars, while long-term benzodiazepine prescribing is unanimously discouraged.',
    keyDifferences:
      'NICE designates sertraline as the specific first-choice SSRI, whereas CANMAT elevates pregabalin alongside SSRIs/SNRIs as a first-line option.'
  },
  {
    disorderId: 'panic',
    disorderName: 'Panic Disorder & Agoraphobia',
    category: 'Anxiety Disorders',
    canmat: {
      year: '2014',
      firstLine: 'SSRI (sertraline, escitalopram, citalopram, paroxetine), SNRI (venlafaxine XR), or CBT.',
      psychotherapy: 'Panic-focused CBT with interoceptive exposure.',
      augmentation: 'Combined SSRI + CBT or switch to an alternative SSRI/SNRI.',
      specialHighlight: 'Start at half the depression dose to prevent initial jitteriness/panic activation.'
    },
    apa: {
      year: '2009',
      firstLine: 'SSRI, SNRI, or Panic CBT; short-term low-dose benzodiazepine bridge in severe crises.',
      psychotherapy: 'Cognitive restructuring and breathing/hyperventilation retraining.',
      augmentation: 'Clomipramine or anticonvulsant alternatives.',
      specialHighlight: 'Breaking anticipatory anxiety ("fear of fear") is essential for durable remission.'
    },
    nice: {
      year: '2011/2019',
      firstLine: 'CBT (weekly 1–2 hour sessions) or SSRI (sertraline preferred).',
      psychotherapy: 'Evidence-based Panic CBT.',
      augmentation: 'Imipramine or clomipramine if SSRIs are not tolerated.',
      specialHighlight: 'Benzodiazepines are NOT recommended as they worsen long-term panic outcomes.'
    },
    ranzcp: {
      year: '2018',
      firstLine: 'SSRI / SNRI + CBT; in vivo dismantling of agoraphobic avoidance.',
      psychotherapy: 'Graduated exposure therapy.',
      augmentation: 'Combined care continued for at least 12 months post-remission.',
      specialHighlight: 'Avoid repetitive cardiac re-testing once organic causes have been clearly excluded.'
    },
    consensusSummary:
      'CBT and SSRIs/SNRIs achieve high panic remission rates, and overcoming avoidance behaviors is essential for lasting recovery.',
    keyDifferences:
      'APA permits a brief 1–2 week benzodiazepine bridge during acute severe panic initiation, whereas NICE and RANZCP advise against benzodiazepines from the outset.'
  },
  {
    disorderId: 'ocd',
    disorderName: 'Obsessive-Compulsive Disorder (OCD)',
    category: 'Obsessive-Compulsive Disorders',
    canmat: {
      year: '2014',
      firstLine: 'High-dose SSRI (sertraline 200 mg, escitalopram 20–30 mg) + ERP.',
      psychotherapy: 'Exposure and Response Prevention (ERP) CBT gold standard.',
      augmentation: 'Aripiprazole (Canadian guideline Level 1) or risperidone augmentation.',
      specialHighlight: 'Allow at least 8–12 weeks at target dose before judging SSRI efficacy in OCD.'
    },
    apa: {
      year: '2007/2013',
      firstLine: 'Cognitive Behavioral Therapy (ERP) and/or SSRI monotherapy.',
      psychotherapy: 'Individual ERP (sufficient alone in mild presentations).',
      augmentation: 'Atypical antipsychotic augmentation or switch to clomipramine.',
      specialHighlight: 'Deep Brain Stimulation (DBS) recognized as last-resort option in refractory severe OCD.'
    },
    nice: {
      year: '2005/2020',
      firstLine: 'Mild: low/moderate-intensity ERP. Moderate–severe: CBT (ERP) + SSRI.',
      psychotherapy: 'At least 10 hours/sessions of structured ERP.',
      augmentation: 'Alternative SSRI or clomipramine, then antipsychotic augmentation.',
      specialHighlight: 'In children and adolescents, ERP must be offered first before medication.'
    },
    ranzcp: {
      year: '2018',
      firstLine: 'High-dose SSRI + ERP; continue maintenance for at least 1–2 years post-remission.',
      psychotherapy: 'ERP paired with cognitive restructuring.',
      augmentation: 'Aripiprazole or risperidone augmentation.',
      specialHighlight: 'Psychoeducation that compulsions relieve anxiety momentarily while reinforcing long-term OCD.'
    },
    consensusSummary:
      'All guidelines establish ERP as the premier psychotherapy and high-dose, adequate-duration SSRIs as primary pharmacotherapy.',
    keyDifferences:
      'While all agree on atypical antipsychotic augmentation, CANMAT and RANZCP favor aripiprazole ahead of risperidone for metabolic and prolactin advantages.'
  },
  {
    disorderId: 'aud',
    disorderName: 'Alcohol Use Disorder (AUD)',
    category: 'Substance & Alcohol',
    canmat: {
      year: '2023 (CMAJ)',
      firstLine: 'Naltrexone (50 mg/day) or acamprosate + motivational interviewing.',
      psychotherapy: 'Motivational Interviewing (MI), CBT, 12-Step facilitation.',
      augmentation: 'Gabapentin or topiramate alternatives.',
      specialHighlight: 'Naltrexone is CONTRAINDICATED with active opioid use; monitor hepatic function.'
    },
    apa: {
      year: '2018',
      firstLine: 'Naltrexone (oral or monthly IM depot) and acamprosate are first-line.',
      psychotherapy: 'CBT, Behavioral Couples Therapy, Relapse Prevention.',
      augmentation: 'Topiramate and gabapentin as 2nd-line options.',
      specialHighlight: 'Goals may include either complete abstinence or clinically meaningful heavy-drinking reduction.'
    },
    nice: {
      year: '2011/2020',
      firstLine: 'Chlordiazepoxide/diazepam for acute detox; acamprosate or oral naltrexone for maintenance.',
      psychotherapy: 'Individual CBT and behavioral therapies.',
      augmentation: 'Disulfiram (only for motivated patients aiming for abstinence, ideally supervised).',
      specialHighlight: 'High-dose parenteral thiamine (B1) is essential whenever Wernicke risk exists.'
    },
    ranzcp: {
      year: '2019',
      firstLine: 'Symptom-triggered benzodiazepines in acute withdrawal; acamprosate or naltrexone for maintenance.',
      psychotherapy: 'Harm reduction, CBT, and community peer support.',
      augmentation: 'Baclofen or topiramate.',
      specialHighlight: 'Administer parenteral thiamine promptly with glucose infusions, without ever delaying acute hypoglycemia treatment.'
    },
    consensusSummary:
      'Naltrexone (craving reduction) and acamprosate (abstinence maintenance) are universally endorsed first-line maintenance agents.',
    keyDifferences:
      'NICE and RANZCP enforce strict CIWA-Ar protocols for withdrawal management, while Canadian and APA guidelines actively encourage primary-care initiation of outpatient naltrexone.'
  }
];
