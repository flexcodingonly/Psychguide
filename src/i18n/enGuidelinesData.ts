import { ClinicalGuideline } from '../types';
import { ANXIETY_TRAUMA_NEURODEV_GUIDELINES_EN } from './guidelinesEn/anxietyTraumaNeurodevGuidelinesEn';
import { EATING_SLEEP_BPD_SELFHARM_GUIDELINES_EN } from './guidelinesEn/eatingSleepBpdSelfHarmGuidelinesEn';
import { ADDICTION_EMERGENCY_NEUROPSYCH_GUIDELINES_EN } from './guidelinesEn/addictionEmergencyNeuropsychGuidelinesEn';

export const GUIDELINE_CATEGORY_EN: Record<ClinicalGuideline['category'], string> = {
  'Duygudurum Bozuklukları': 'Mood Disorders',
  'Psikotik Bozukluklar': 'Psychotic Disorders',
  'Anksiyete & Travma': 'Anxiety & Trauma',
  'Acil Psikiyatri & Kriz': 'Emergency Psychiatry & Crisis',
  'Bağımlılık & Toksikoloji': 'Addiction & Toxicology',
  'Nörogelişimsel': 'Neurodevelopmental',
  'Özel Popülasyonlar': 'Special Populations',
  'Yeme & Uyku Bozuklukları': 'Eating & Sleep Disorders',
  'Kişilik & Öz-Zarar': 'Personality & Self-Harm'
};

export const CLINICAL_GUIDELINES_DATA_EN: ClinicalGuideline[] = [
  {
    id: 'mdd-guideline',
    title: 'Major Depressive Disorder Clinical Practice Guideline',
    shortTitle: 'MDD Guideline',
    category: 'Duygudurum Bozuklukları',
    sourceReference: 'CANMAT 2023 Update (Lam et al., Can J Psychiatry 2024; DOI: 10.1177/07067437241245384) / NICE NG222 & PAT Consensus',
    lastUpdated: '2024 (CANMAT 2023 Update)',
    evidenceCertainty: 'High (Multiple RCTs & Meta-Analyses — Guideline First-Line Standard)',
    recommendationStrength: 'Strong Recommendation (Psychotherapy / 2nd-Generation Antidepressants)',
    regionalDifferences: 'NICE NG222 prioritizes non-pharmacological care first in less severe adult depression, whereas CANMAT 2023/2024 positions psychotherapy and second-generation antidepressants as co-equal first-line options in moderate-to-severe MDD; intranasal esketamine access/licensing varies across jurisdictions.',
    executiveSummary:
      'For moderate-to-severe major depressive disorder (MDD), first-line treatment consists of evidence-based psychotherapy (CBT/IPT) and/or second-generation antidepressant monotherapy (SSRI, SNRI, vortioxetine, or bupropion). For less severe depression, NICE recommends psychoeducation, active monitoring, and low-intensity psychotherapy before medication. If response is inadequate after 4–6 weeks at a therapeutic dose, optimize the dose, augment (atypical antipsychotic or lithium), or switch agents.',
    diagnosticWorkup: [
      'Note: Laboratory and ECG tests are not universally mandatory for every depression presentation; select investigations based on history, physical exam, age/risk profile, and differential diagnosis.',
      'Complete Blood Count (CBC) and ESR / CRP (when organic or inflammatory illness is suspected)',
      'Thyroid Function Tests (TSH, Free T4) — rule out occult hypothyroidism when clinically indicated',
      'Serum Vitamin B12 and Folate levels (when nutritional risk or neuropsychiatric mimic is suspected)',
      'Fasting Blood Glucose, Serum Electrolytes (Na, K, Ca), and Hepatic/Renal Panel (baseline/pharmacotherapy planning)',
      'ECG when indicated (especially for QTc monitoring, age >50, or cardiovascular risk factors)'
    ],
    corePrinciples: [
      'Allow at least 4–6 weeks at a therapeutic target dose to evaluate antidepressant efficacy; confirm adherence before stopping prematurely.',
      'Early symptomatic improvement in the first 2–4 weeks predicts higher likelihood of full response; absence of any improvement warrants dose optimization or reassessment.',
      'After achieving remission in a first episode, continue treatment at the same therapeutic dose for at least 6–9 months to prevent relapse.',
      'Antidepressant Discontinuation (Maudsley Deprescribing Guidelines 2024 / NICE NG222): Because SERT occupancy is hyperbolic, taper long-term antidepressants proportionally (10%–25% of current dose) down to small tail-end doses to minimize withdrawal and avoid misattributing discontinuation symptoms to relapse.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: Monotherapy Initiation',
        indication: 'Moderate-to-severe unipolar major depressive disorder',
        recommendation: 'Initiate first-line SSRI, SNRI, vortioxetine, or bupropion monotherapy.',
        evidenceGrade: 'Strong Guideline Recommendation (CANMAT 2023 / NICE NG222)',
        options: [
          {
            name: 'Escitalopram / Sertraline',
            classType: 'SSRI',
            dosageGuide: 'Escitalopram: 10–20 mg/day; Sertraline: 50–200 mg/day',
            clinicalNote:
              'Frequently selected first-line options due to favorable efficacy-to-tolerability balance. Sertraline is widely preferred during lactation due to low breast-milk transfer; pregnancy decisions weigh individualized benefit–risk and prior response.'
          },
          {
            name: 'Venlafaxine / Duloxetine',
            classType: 'SNRI',
            dosageGuide: 'Venlafaxine XR: 75–225 mg/day; Duloxetine: 30–60 mg/day',
            clinicalNote:
              'May offer added benefit in patients with painful somatic symptoms, diabetic neuropathy, or fibromyalgia; monitor blood pressure.'
          },
          {
            name: 'Vortioxetine',
            classType: 'Multimodal Antidepressant',
            dosageGuide: '10–20 mg/day',
            clinicalNote:
              'An evidence-based option for adults with prominent cognitive symptoms or sensitivity to sexual side effects.'
          },
          {
            name: 'Bupropion XL',
            classType: 'NDRI',
            dosageGuide: '150–300 mg/day',
            clinicalNote:
              'Advantageous for fatigue, hypersomnia, and sexual side-effect avoidance. CONTRAINDICATED in seizure disorders and bulimia/anorexia nervosa.'
          }
        ],
        durationBeforeSwitch: '4–6 Weeks (at therapeutic target dose)',
        decisionPoints: [
          'Full Response: Enter continuation/maintenance phase at the same dose for at least 6–9 months.',
          'Partial Response: Optimize dose to the tolerated target ceiling or consider Augmentation (Step 2).',
          'Non-Response: Verify adherence; re-evaluate for bipolar spectrum or organic comorbidity; switch to a different class.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Second-Line: Dose Optimization or Augmentation',
        indication: 'Partial response despite 4–6 weeks at a therapeutic antidepressant dose',
        recommendation: 'Augment with an atypical antipsychotic (aripiprazole, quetiapine, brexpiprazole) or lithium.',
        evidenceGrade: 'Strong Guideline Recommendation (CANMAT 2023 — Source-Specific Grade)',
        options: [
          {
            name: 'Aripiprazole Augmentation',
            classType: 'D2 Partial Agonist',
            dosageGuide: '2–5 mg/day (Max 10–15 mg/day; low-dose adjunctive use in MDD)',
            clinicalNote:
              'High-grade evidence within CANMAT 2023’s own grading system and multiple RCT meta-analyses (note: aripiprazole was not an arm in STAR*D, which evaluated bupropion, buspirone, lithium, and T3). Monitor closely for akathisia.'
          },
          {
            name: 'Lithium Carbonate Augmentation',
            classType: 'Mood Stabilizer',
            dosageGuide: 'Target serum level typically 0.6–0.8 mEq/L (600–900 mg/day typical range)',
            clinicalNote:
              'Classic augmentation agent (included in STAR*D). Carries the strongest observational evidence for suicide risk reduction in mood disorders, though never replaces an acute safety plan. Renal and thyroid monitoring required.'
          },
          {
            name: 'Quetiapine XR Augmentation',
            classType: 'Atypical Antipsychotic',
            dosageGuide: '150–300 mg/day (single evening dose)',
            clinicalNote:
              'Effective in selected patients with severe comorbid insomnia and anxiety. Monitor metabolic parameters and sedation.'
          }
        ],
        durationBeforeSwitch: '2–4 Weeks (to assess augmentation response)',
        decisionPoints: [
          'If augmentation achieves remission, maintain the regimen under clinical monitoring with periodic risk–benefit review.',
          'If non-response persists, transition to the Treatment-Resistant Depression (TRD) protocol.'
        ]
      },
      {
        stepNumber: 3,
        stepTitle: 'Third-Line: Treatment-Resistant Depression (TRD) Protocol',
        indication: 'Failure to respond/remit after at least two different antidepressants of adequate dose, duration, and adherence',
        recommendation: 'Evaluate for esketamine nasal spray, Electroconvulsive Therapy (ECT), or rTMS.',
        evidenceGrade: 'High Clinical Efficacy / Guideline Standard',
        options: [
          {
            name: 'Electroconvulsive Therapy (ECT)',
            classType: 'Neurostimulation',
            dosageGuide: 'Typically 2–3 sessions/week, total 6–12 sessions (guided by clinical response)',
            clinicalNote:
              'Cornerstone somatic intervention providing rapid and high remission probability in severe suicidal risk, psychotic depression, catatonia with food/fluid refusal, and severe TRD.'
          },
          {
            name: 'Esketamine Nasal Spray',
            classType: 'NMDA Receptor Antagonist',
            dosageGuide: '56 mg or 84 mg twice weekly (induction) alongside an oral antidepressant under clinic supervision',
            clinicalNote:
              'Can provide rapid onset of action; licensing and access criteria vary by country. Mandatory ≥2-hour post-dose monitoring for blood pressure, sedation, and dissociation.'
          },
          {
            name: 'MAO Inhibitors (Moclobemide or Tranylcypromine)',
            classType: 'Monoamine Oxidase Inhibitor',
            dosageGuide: 'Moclobemide: 300–600 mg/day (reversible RIMA); Tranylcypromine under specialist supervision',
            clinicalNote:
              'Option for atypical or refractory depression. Strict tyramine-free diet required for irreversible MAOIs, and strict washout periods with serotonergic/sympathomimetic agents for all MAOIs.'
          }
        ],
        durationBeforeSwitch: '4–6 weeks depending on clinical response',
        decisionPoints: [
          'Always re-examine the diagnosis in TRD: screen for bipolar II, borderline personality pathology, occult alcohol/substance use, or obstructive sleep apnea.'
        ]
      }
    ],
    treatmentResistance: {
      definition:
        'Inadequate clinical response to at least two different antidepressants administered at adequate dose, duration (≥4–6 weeks), and verified adherence (TRD).',
      nextSteps: [
        'Re-exclude organic contributors (thyroid disease, anemia/B12 deficiency, OSA, substance/medication effects).',
        'Verify medication adherence.',
        'Screen carefully for bipolar spectrum illness (past hypomania, family history of bipolar disorder).',
        'Consider advanced interventions: ECT, rTMS, or specialist-center esketamine.'
      ]
    },
    specialPopulations: [
      {
        population: 'Depression in Pregnancy & Lactation',
        recommendation:
          'Decisions rely on individualized benefit–risk assessment: sertraline is frequently preferred during breastfeeding due to minimal milk transfer and robust safety data; if well-stabilized on another SSRI preconception, abrupt switching can raise relapse risk. Exercise added caution with paroxetine regarding early-pregnancy cardiovascular malformation signals.'
      },
      {
        population: 'Geriatric Depression',
        recommendation:
          'Monitor serum sodium due to SIADH/hyponatremia risk. Prefer low-anticholinergic agents such as escitalopram or sertraline while respecting geriatric upper dose and QTc limits for citalopram/escitalopram.'
      },
      {
        population: 'Coronary Artery Disease',
        recommendation:
          'Sertraline (supported by the SADHART trial) is a widely preferred option. Avoid tricyclic antidepressants (TCAs) due to QTc prolongation, anticholinergic burden, and cardiotoxicity.'
      }
    ],
    clinicalPearls: [
      'Absence of any early improvement in the first 2 weeks signals a lower probability of 6–8 week response, but always review adherence and psychosocial stressors before changing regimens prematurely.',
      'Energy activation may precede mood improvement during the initial weeks of therapy; close clinical monitoring is essential, especially in youth and high-risk patients.'
    ]
  },
  {
    id: 'bipolar-guideline',
    title: 'Bipolar Disorder Acute Mania & Maintenance Guideline',
    shortTitle: 'Bipolar Disorder Guideline',
    category: 'Duygudurum Bozuklukları',
    sourceReference: 'CANMAT / ISBD 2018 & 2023 Bipolar II Update (PMC11058959), NICE CG185 & EMA/MHRA/TITCK Valproate Precautions',
    lastUpdated: '2024 Update',
    evidenceCertainty: 'High (First-Line Guideline Evidence for Acute Mania, Bipolar I/II Depression & Maintenance)',
    recommendationStrength: 'Strong Recommendation (Lithium / Atypical Antipsychotic / Lamotrigine Maintenance)',
    regionalDifferences: 'Female PPP is mandatory across Europe and Turkey (EMA/MHRA/TITCK); UK MHRA uniquely enforces two-specialist sign-off for <55-year-old females and males. EMA, TITCK, and MHRA mandate >=3-month male contraception + no sperm donation post-cessation based on observational paternal signals (causality unestablished); US FDA primarily emphasizes pregnancy/migraine contraindications and boxed teratogenicity warnings.',
    executiveSummary:
      'Bipolar I and Bipolar II require distinct clinical strategies: antidepressant monotherapy is not recommended in Bipolar I due to manic switch and rapid-cycling risk. For acute Bipolar II depression, the CANMAT/ISBD 2023 update (https://pmc.ncbi.nlm.nih.gov/articles/PMC11058959/) establishes quetiapine as the sole first-line monotherapy; second-line options include lithium, lamotrigine, ECT, selected non-mixed sertraline/venlafaxine, adjunctive bupropion, and lumateperone. First-line acute mania therapy includes lithium, valproate, or atypical antipsychotics; maintenance first-line options include lithium, quetiapine, and lamotrigine.',
    diagnosticWorkup: [
      'Baseline Lithium Workup: Serum creatinine, eGFR, TSH, calcium, ECG, and pregnancy test',
      'Baseline Valproate Workup: Hepatic transaminases (AST, ALT), CBC (platelet count), and pregnancy test',
      'Urine Drug Screen (exclude secondary mania from amphetamines, cocaine, or cannabis)',
      'Metabolic Panel: Fasting glucose, HbA1c, and lipid profile'
    ],
    corePrinciples: [
      'Discontinue any antidepressant immediately in a patient presenting with acute mania!',
      'Mild-to-moderate mania may respond to monotherapy (lithium, valproate, or 2nd-generation antipsychotic), whereas severe or psychotic mania warrants combination therapy (lithium/valproate + antipsychotic).',
      'Avoid SSRI monotherapy in Bipolar I depression (prefer quetiapine, lurasidone, cariprazine, olanzapine-fluoxetine, or lithium). In acute Bipolar II depression, CANMAT/ISBD 2023 names quetiapine as the sole first-line option, relegating non-mixed sertraline/venlafaxine to second-line under close switch vigilance.',
      'For maintenance, CANMAT/ISBD 2023 highlights lithium, quetiapine, and lamotrigine as first-line options (particularly in Bipolar II relapse prevention).'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Acute Mania and Mixed Episode Management',
        indication: 'DSM-5-TR manic or hypomanic episode',
        recommendation:
          'Stop antidepressants; initiate lithium or valproate ± an atypical antipsychotic (olanzapine, risperidone, quetiapine, or aripiprazole).',
        evidenceGrade: 'Strong Guideline Recommendation (CANMAT / NICE / APA)',
        options: [
          {
            name: 'Lithium Carbonate',
            classType: 'Classic Mood Stabilizer',
            dosageGuide: 'Start 600–900 mg/day; Acute mania target serum level: 0.8–1.2 mEq/L',
            clinicalNote:
              'Strongest evidence base in classic euphoric mania, family history of lithium response, and long-term prophylaxis.'
          },
          {
            name: 'Sodium Valproate / Divalproex',
            classType: 'Anticonvulsant Mood Stabilizer',
            dosageGuide: '20 mg/kg/day loading; Target serum level: 50–100 mcg/mL',
            clinicalNote:
              'Favored in mixed episodes, dysphoric mania, rapid cycling, or comorbid head trauma/substance use. CONTRAINDICATED in females of childbearing potential without a Pregnancy Prevention Program (PPP); EMA/TITCK/MHRA advise effective male contraception during therapy and >=3 months post-cessation plus no sperm donation (UK MHRA also requires <55y two-specialist sign-off). Patients must NEVER stop valproate abruptly without consulting a specialist.'
          },
          {
            name: 'Olanzapine / Risperidone / Quetiapine',
            classType: 'Atypical Antipsychotic',
            dosageGuide: 'Olanzapine: 10–20 mg/day; Risperidone: 2–6 mg/day; Quetiapine: 400–800 mg/day',
            clinicalNote: 'Rapidly controls agitation and psychotic features.'
          }
        ],
        durationBeforeSwitch: '1–2 Weeks (acute symptom stabilization)',
        decisionPoints: [
          'Once remission is achieved, titrate to long-term maintenance target ranges.',
          'For inadequate response, use dual combination therapy (lithium + antipsychotic or valproate + antipsychotic).'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Bipolar Depression Management',
        indication: 'Major depressive episode in Bipolar I or Bipolar II disorder',
        recommendation:
          'Quetiapine monotherapy, lurasidone, cariprazine, or lithium; add lamotrigine for maintenance/depressive relapse prevention.',
        evidenceGrade: 'Strong Guideline Recommendation (CANMAT/ISBD)',
        options: [
          {
            name: 'Quetiapine (IR / XR)',
            classType: 'Atypical Antipsychotic',
            dosageGuide: '300 mg/day (target dose for acute bipolar depression)',
            clinicalNote: 'Among the highest-evidence single agents for both Bipolar I and II depression.'
          },
          {
            name: 'Lurasidone',
            classType: 'Atypical Antipsychotic',
            dosageGuide: '20–80 mg/day (must be taken with ≥350 kcal meal)',
            clinicalNote:
              'Stands out for relatively neutral weight/metabolic profile; pregnancy decisions rely on current human/animal data and individualized benefit–risk rather than legacy letter categories.'
          },
          {
            name: 'Lamotrigine',
            classType: 'Anticonvulsant',
            dosageGuide: 'Start 25 mg/day, slow titration every 2 weeks; Target: 100–200 mg/day (halve dose with valproate)',
            clinicalNote:
              'Slow titration is essential to prevent Stevens-Johnson syndrome (SJS); restart from 25 mg if interrupted ≥5 half-lives (~5 days). Ineffective in acute mania, effective for bipolar depressive relapse prevention.'
          }
        ],
        durationBeforeSwitch: '4–6 Weeks',
        decisionPoints: [
          'Do not prescribe antidepressant monotherapy in Bipolar I depression. In acute Bipolar II depression, CANMAT/ISBD 2023 recommends quetiapine as the sole first-line option, with lithium, lamotrigine, ECT, non-mixed sertraline/venlafaxine, adjunctive bupropion, and lumateperone as second-line options (monitor closely for affective switching).'
        ]
      },
      {
        stepNumber: 3,
        stepTitle: 'Long-Term Maintenance Phase',
        indication: 'Post-episode prophylaxis and relapse prevention',
        recommendation:
          'Lithium monotherapy (target serum level typically 0.6–0.8 mEq/L) or continuation of the well-tolerated effective acute regimen.',
        evidenceGrade: 'Strong Guideline Recommendation (Maintenance Standard)',
        options: [
          {
            name: 'Lithium Carbonate',
            classType: 'Mood Stabilizer',
            dosageGuide: 'Serum level: typically 0.6–0.8 mEq/L (check every 3–6 months)',
            clinicalNote:
              'Reduces both manic and depressive recurrences; observational cohorts and select meta-analyses report lower suicide risk, though short-term RCT data are more variable and never substitute for safety planning.'
          }
        ],
        durationBeforeSwitch: 'Long-term / Ongoing maintenance under clinician supervision',
        decisionPoints: [
          'Abrupt discontinuation triggers rebound mania. Any planned taper must occur gradually over weeks to months.'
        ]
      }
    ],
    treatmentResistance: {
      definition:
        'Recurrent episodes despite therapeutic levels of lithium and valproate combined with atypical antipsychotics.',
      nextSteps: [
        'Verify thyroid function (TSH) and therapeutic serum drug levels.',
        'Evaluate adjunctive clozapine (evidence-supported option in treatment-refractory bipolar disorder).',
        'Consider Electroconvulsive Therapy (ECT).'
      ]
    },
    specialPopulations: [
      {
        population: 'Reproductive-Age Female and Male Patients',
        recommendation:
          'Valproate is contraindicated in females of childbearing potential without a Pregnancy Prevention Program (PPP); EMA/TITCK/MHRA guidance also applies >=3-month male contraception and no sperm donation precautions based on observational paternal exposure signals (UK MHRA additionally requires <55y two-specialist sign-off). Warn patients NEVER to stop valproate abruptly without consulting their specialist. Evaluate lithium, lamotrigine, or selected antipsychotics via individualized benefit–risk.'
      },
      {
        population: 'Renal Impairment',
        recommendation:
          'Lithium is contraindicated in severe renal failure due to renal clearance; prefer valproate or renally appropriate atypical antipsychotics.'
      }
    ],
    clinicalPearls: [
      'Rapid switch to high energy, insomnia, agitation, or racing thoughts within days of starting an antidepressant for presumed unipolar depression is a major bipolar spectrum red flag!',
      'Lithium toxicity is dose-dependent: dehydration, low-sodium diets, NSAIDs (ibuprofen), and ACE inhibitors can elevate serum lithium to fatal levels.'
    ]
  },
  {
    id: 'schizophrenia-guideline',
    title: 'Schizophrenia & Psychosis Clinical Practice Guideline',
    shortTitle: 'Schizophrenia Guideline',
    category: 'Psikotik Bozukluklar',
    sourceReference: 'APA Schizophrenia Guideline (2020), NICE CG178 & Maudsley 14th Ed.',
    lastUpdated: '2025 (Including FDA REMS Removal & EMA Sept 2025 DHPC)',
    evidenceCertainty: 'High (Antipsychotic Monotherapy in FEP / Clozapine First-Line Standard in TRS)',
    recommendationStrength: 'Strong Recommendation (Low-Dose SGA in FEP / Clozapine in TRS)',
    regionalDifferences: 'US FDA eliminated centralized Clozapine REMS on June 13, 2025 (US label: weekly 6 mo -> biweekly 6–12 mo -> monthly ANC). The Sept 2025 EMA PRAC/CHMP DHPC updates European non-neutropenic monitoring to weekly weeks 1–18 -> every 4 weeks in weeks 19–52 -> every 12 weeks in year 2 -> annually after year 2, while local TITCK and MHRA schedules remain independently binding.',
    executiveSummary:
      'Primary goals in schizophrenia are symptom remission, relapse prevention, and functional preservation. Initiate a low-dose second-generation antipsychotic in first-episode psychosis (FEP). Proactively offer long-acting injectables (LAIs) when adherence is challenged, and initiate CLOZAPINE without delay after 2 failed adequate antipsychotic trials.',
    diagnosticWorkup: [
      'Comprehensive neurological and organic workup for First-Episode Psychosis (FEP)',
      'Brain MRI or CT (especially with atypical presentation, abrupt onset, or neurological deficits)',
      'EEG (to exclude complex partial seizures / temporal lobe epilepsy)',
      'Anti-NMDA Receptor Encephalitis screening (young female, rapid psychosis, autonomic instability, or catatonia)',
      'Urine toxicology screen (synthetic cannabinoids, methamphetamine, PCP)',
      'Baseline chemistry, lipid panel, fasting glucose, and ECG (baseline QTc)'
    ],
    corePrinciples: [
      'Shorter Duration of Untreated Psychosis (DUP) correlates with better prognosis and less gray-matter loss.',
      'First-episode patients are far more sensitive to both therapeutic effects and extrapyramidal symptoms (acute dystonia, akathisia); start low.',
      'Avoid routine antipsychotic polypharmacy; target monotherapy (except clozapine augmentation or LAI cross-titration).',
      'CLOZAPINE is the single highest-evidence first-line treatment for Treatment-Resistant Schizophrenia (TRS) after 2 adequate failed trials.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Episode Psychosis (FEP): Second-Generation Antipsychotic Monotherapy',
        indication: 'Patient presenting with a first psychotic episode',
        recommendation: 'Initiate a second-generation antipsychotic with a balanced metabolic and neurological profile.',
        evidenceGrade: 'Strong Guideline Recommendation (APA / NICE)',
        options: [
          {
            name: 'Aripiprazole',
            classType: 'D2 Partial Agonist (3rd Generation)',
            dosageGuide: 'Start 5–10 mg/day; Target 10–15 mg/day',
            clinicalNote: 'Low risk of weight gain, sedation, and hyperprolactinemia. Monitor closely for akathisia.'
          },
          {
            name: 'Risperidone',
            classType: 'D2 / 5-HT2A Antagonist',
            dosageGuide: 'Start 1–2 mg/day; Target 2–4 mg/day (Max 6 mg)',
            clinicalNote:
              'Cost-effective and potent antipsychotic. Doses >4–6 mg/day increase EPS and hyperprolactinemia similar to first-generation agents.'
          },
          {
            name: 'Olanzapine',
            classType: 'Multi-Acting Receptor Targeted Antipsychotic (MARTA)',
            dosageGuide: 'Start 5–10 mg/day; Target 10–20 mg/day',
            clinicalNote:
              'Strong antipsychotic and calming efficacy, but carries substantial risk of early weight gain and metabolic syndrome.'
          }
        ],
        durationBeforeSwitch: '4–6 Weeks (at therapeutic dose)',
        decisionPoints: [
          'Inadequate response or intolerable side effects (e.g., severe hyperprolactinemia, EPS): switch to a second-generation antipsychotic with a different receptor profile.',
          'If non-adherence is identified, promptly offer a Long-Acting Injectable (LAI) formulation.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Second-Line: Alternative Antipsychotic or Long-Acting Injectable (LAI)',
        indication: 'Non-response, intolerability, or relapse on first antipsychotic',
        recommendation: 'Switch to an agent with a distinct receptor profile or transition to an LAI for adherence.',
        evidenceGrade: 'Strong Guideline Recommendation (APA / NICE)',
        options: [
          {
            name: 'Paliperidone Palmitate (1-month / 3-month)',
            classType: 'Long-Acting Injectable (LAI)',
            dosageGuide: 'Day 1: 150 mg deltoid; Day 8: 100 mg deltoid loading; then 75–100 mg monthly maintenance',
            clinicalNote: 'Overcomes oral non-adherence and significantly lowers relapse and hospitalization rates.'
          },
          {
            name: 'Aripiprazole Monohydrate (Maintena)',
            classType: 'Monthly Depot Antipsychotic',
            dosageGuide: '400 mg IM monthly (gluteal/deltoid; requires 14 days of oral aripiprazole overlap)',
            clinicalNote: 'Metabolically favorable long-acting injectable alternative.'
          }
        ],
        durationBeforeSwitch: '6 Weeks',
        decisionPoints: [
          'Persistent symptoms after two different antipsychotics (typically ≥6 weeks each at adequate therapeutic dose with verified adherence) establish Treatment-Resistant Schizophrenia (TRS).'
        ]
      },
      {
        stepNumber: 3,
        stepTitle: 'Third-Line: Clozapine for Treatment-Resistant Schizophrenia',
        indication: 'Schizophrenia refractory to ≥2 adequate antipsychotic trials, or persistent suicidality',
        recommendation: 'Initiate CLOZAPINE without delay.',
        evidenceGrade: 'Strong Guideline Recommendation (Strongest Evidence in TRS)',
        options: [
          {
            name: 'Clozapine',
            classType: 'Atypical Antipsychotic',
            dosageGuide: 'Start 12.5 mg; slowly titrate to 300–450 mg/day (target trough level typically ≥350 ng/mL)',
            clinicalNote:
              'Requires ongoing ANC monitoring: US FDA eliminated centralized REMS on June 13, 2025 (US label: weekly 6 mo -> biweekly 6–12 mo -> monthly), and EMA Sept 2025 DHPC outlines weekly weeks 1–18 -> every 4 weeks in weeks 19–52 -> every 12 weeks in year 2 -> annually after 2 years (check local TITCK/MHRA rules). Per DailyMed Section 2.6, resume at 40–50% after 1 missed day, ~25% after 2 days, or restart at 12.5 mg after >2 days (>48h).'
          }
        ],
        durationBeforeSwitch: 'At least 3–6 Months (clozapine response may continue to emerge up to 6 months)',
        decisionPoints: [
          'Under standard monitoring, ANC <1500/mm³ triggers moderate neutropenia alert/closer monitoring, and ANC <1000/mm³ requires immediate discontinuation (separate thresholds apply to Benign Ethnic Neutropenia / Duffy-null phenotype).'
        ]
      }
    ],
    treatmentResistance: {
      definition:
        'Persistent positive symptoms despite at least 2 adequate trials of different antipsychotics (including at least one second-generation agent) with verified adherence.',
      nextSteps: [
        'Start the CLOZAPINE protocol promptly (global average delay is ~5 years; delays reduce response probability).',
        'For partial response to clozapine, consider ECT augmentation or adjunctive aripiprazole (for D2 partial agonism and metabolic mitigation).'
      ]
    },
    specialPopulations: [
      {
        population: 'Older Adults / Dementia-Related Psychosis',
        recommendation:
          'Boxed warning: increased mortality in dementia-related psychosis! Use minimum effective dose for the shortest duration only when non-pharmacologic measures fail; minimize anticholinergic load.'
      },
      {
        population: 'Tardive Dyskinesia',
        recommendation:
          'Consider switching to a low-D2-affinity agent such as clozapine or quetiapine, and evaluate VMAT2 inhibitors (valbenazine, deutetrabenazine).'
      }
    ],
    clinicalPearls: [
      'Therapeutic antipsychotic efficacy peaks at 65–80% striatal D2 receptor occupancy; exceeding 80% increases EPS and hyperprolactinemia without additional antipsychotic benefit.',
      'Polycyclic aromatic hydrocarbons in cigarette smoke strongly induce CYP1A2. Smoking 1 pack/day can halve clozapine and olanzapine serum levels; abrupt smoking cessation can precipitate acute toxicity!'
    ]
  },
  {
    id: 'anxiety-panic-guideline',
    title: 'Anxiety & Panic Disorder Clinical Practice Guideline',
    shortTitle: 'Anxiety & Panic Guideline',
    category: 'Anksiyete & Travma',
    sourceReference: 'NICE Guidelines & Oxford / Maudsley Clinical Practice Guide',
    lastUpdated: '2024 Update',
    evidenceCertainty: 'High (First-Line SSRI/SNRI and CBT in GAD and Panic Disorder)',
    recommendationStrength: 'Strong Recommendation For (SSRI/SNRI + CBT First-Line; Against Chronic BZD Maintenance)',
    regionalDifferences: 'Pregabalin holds first-line European/EMA and WFSBP endorsement for GAD, whereas US FDA labeling centers on SSRIs/SNRIs and buspirone (pregabalin off-label for GAD). NICE CG113 emphasizes stepped-care CBT.',
    executiveSummary:
      'First-line treatment for Generalized Anxiety Disorder (GAD) and Panic Disorder is SSRI/SNRI pharmacotherapy and Cognitive Behavioral Therapy (CBT). Benzodiazepines should be restricted to short-term bridging (first 2–4 weeks) or acute crises and are not recommended for chronic maintenance due to dependence risk.',
    diagnosticWorkup: [
      'Cardiac evaluation (rule out arrhythmia, ischemia, or mitral valve prolapse in panic presentations with chest pain/palpitations)',
      'Thyroid Function Tests (screen for hyperthyroidism)',
      'Screen for pheochromocytoma or hypoglycemia in atypical paroxysmal autonomic surges',
      'Detailed caffeine, energy drink, and substance use history'
    ],
    corePrinciples: [
      'Always apply "Start Low, Go Slow" in anxiety disorders: start at half the standard depression dose to prevent initial jitteriness/anxiety exacerbation.',
      'Controlling panic attacks is distinct from overcoming anticipatory anxiety and agoraphobic avoidance; CBT with exposure is essential for avoidance.',
      'Benzodiazepines are never a standalone long-term curative treatment.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: SSRI / SNRI and Cognitive Behavioral Therapy',
        indication: 'Generalized Anxiety Disorder, Panic Disorder, or Social Anxiety Disorder',
        recommendation: 'Start SSRI/SNRI at half dose and advance after 1 week + structured CBT.',
        evidenceGrade: 'Strong Guideline Recommendation (NICE / WFSBP)',
        options: [
          {
            name: 'Sertraline / Escitalopram',
            classType: 'SSRI',
            dosageGuide: 'Sertraline: start 25 mg, target 50–100 mg/day; Escitalopram: start 5 mg, target 10–20 mg/day',
            clinicalNote:
              'Excellent safety profile. Counsel patients proactively about mild transient activation or nausea during weeks 1–2.'
          },
          {
            name: 'Venlafaxine XR / Duloxetine',
            classType: 'SNRI',
            dosageGuide: 'Venlafaxine XR: start 37.5 mg, target 75–225 mg/day; Duloxetine: 30–60 mg/day',
            clinicalNote: 'First-line approved options particularly helpful in chronic GAD and comorbid somatic pain.'
          }
        ],
        durationBeforeSwitch: '6–8 Weeks',
        decisionPoints: [
          'In severe acute panic crises, a short-term benzodiazepine (e.g., alprazolam 0.5 mg or lorazepam 1 mg) may bridge the first 2 weeks and should be tapered off within 2–4 weeks.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Second-Line: Pregabalin or Buspirone Switch / Augmentation',
        indication: 'Inadequate response or intolerability to first-line SSRI/SNRI',
        recommendation: 'Initiate pregabalin (first-line for GAD in European guidelines) or add buspirone.',
        evidenceGrade: 'Guideline Recommendation (Per regional licensing; strong EMA/WFSBP support in GAD)',
        options: [
          {
            name: 'Pregabalin',
            classType: 'Voltage-Gated Calcium Channel Alpha-2-Delta Ligand',
            dosageGuide: 'Start 75 mg/day; Target 150–300 mg/day (divided BID)',
            clinicalNote:
              'Rapid anxiolytic onset within days without the 4-week SSRI lag. Monitor for dizziness, sedation, and misuse potential.'
          },
          {
            name: 'Buspirone',
            classType: '5-HT1A Partial Agonist',
            dosageGuide: '15–30 mg/day (divided 2–3 times daily)',
            clinicalNote:
              'Non-sedating with no dependence or tolerance; onset takes 2–4 weeks and response is lower in patients with recent benzodiazepine exposure.'
          }
        ],
        durationBeforeSwitch: '4–6 Weeks',
        decisionPoints: [
          'In refractory GAD, low-dose atypical antipsychotic augmentation (e.g., quetiapine XR 50–150 mg) may be evaluated.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Persistent panic attacks or generalized anxiety despite two SSRI/SNRI trials combined with CBT.',
      nextSteps: [
        'Re-evaluate cardiac dysrhythmias (Holter ECG) and thyroid status.',
        'Screen for occult substance, caffeine, or alcohol misuse (rebound anxiety).',
        'Consider a tricyclic antidepressant trial (clomipramine or imipramine).'
      ]
    },
    specialPopulations: [
      {
        population: 'Older Adults',
        recommendation:
          'Benzodiazepines markedly increase delirium, sedation, falls, and hip fractures! Avoid routine use in older adults; in rare unavoidable acute situations, evaluate only low-dose short-acting options under close supervision.'
      }
    ],
    clinicalPearls: [
      'Hyperventilation during panic causes respiratory alkalosis and transient paresthesias/dizziness. Current guidelines DO NOT recommend breathing into a paper bag due to hypoxia and missed cardiopulmonary pathology; use slow paced diaphragmatic breathing without forced breath-holding, and always perform medical rule-out in a first attack.',
      'Starting at a full depression dose on day 1 can provoke early anxiety flare-ups; low-dose initiation with gradual titration markedly improves adherence.'
    ]
  },
  {
    id: 'emergency-agitation-guideline',
    title: 'Emergency Psychiatry: Acute Agitation & Crisis Management',
    shortTitle: 'Acute Agitation Management',
    category: 'Acil Psikiyatri & Kriz',
    sourceReference: 'Project BETA (Best Practices in Evaluation and Treatment of Agitation) & APA / Maudsley',
    lastUpdated: '2024 Consensus',
    evidenceCertainty: 'Moderate-to-High (Project BETA Consensus + Acute Agitation RCTs)',
    recommendationStrength: 'Strong Recommendation For (Verbal De-Escalation & Oral First; Strong Against Simultaneous IM Olanzapine + Parenteral BZD)',
    regionalDifferences: 'US FDA advises against co-administering IM olanzapine and parenteral benzodiazepines; EU EMA EPAR requires >=1 hour separation under close monitoring if unavoidable (many ED protocols enforce >=2 hours), while Turkish TITCK SmPC rules must be verified independently. No IV olanzapine formulation exists.',
    executiveSummary:
      'Acute agitation is a medical and psychiatric emergency. The primary intervention is verbal de-escalation and environmental safety. When medication is required, collaborate to offer oral agents first; reserve parenteral (IM) protocols for refusal accompanied by imminent danger to self or others.',
    diagnosticWorkup: [
      'Rapid vital signs: heart rate, blood pressure, oxygen saturation, temperature',
      'Point-of-care capillary glucose (hypoglycemia is a classic mimic of acute aggression!)',
      'Pupil examination (miosis: opioid toxicity; mydriasis: anticholinergic or sympathomimetic/cocaine toxicity)',
      'Screen for organic delirium (acute confusion, fluctuating consciousness)'
    ],
    corePrinciples: [
      'The goal of agitation pharmacotherapy is calm, safe engagement—not deep sedation or coma.',
      'Oral administration always takes priority over IM injection when safely accepted, minimizing trauma.',
      '⚠️ CRITICAL WARNING: Co-administration of IM olanzapine and parenteral benzodiazepines is NOT recommended (US FDA warning); EU EMA EPAR requires at least a 1-hour gap with close cardiorespiratory monitoring if unavoidable, many ED protocols enforce >=2 hours, and Turkish TITCK SmPC limits must be verified independently (no IV formulation of olanzapine exists).'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Stage 1: Verbal De-Escalation & Safety',
        indication: 'Mild-to-moderate restlessness or escalating agitation',
        recommendation: 'Use calm voice tone, maintain personal space, non-threatening posture, and validate feelings.',
        evidenceGrade: 'Consensus Standard (Project BETA First-Line Principle)',
        options: [
          {
            name: 'Verbal De-Escalation & Environmental Modification',
            classType: 'Behavioral Intervention',
            dosageGuide: '10 Core Rules (2 arm-lengths distance, keep exit unobstructed, avoid prolonged staring)',
            clinicalNote: 'Offering water, a quiet room, or basic comfort supports de-escalation and can reduce need for medication.'
          }
        ],
        durationBeforeSwitch: '15–30 Minutes',
        decisionPoints: [
          'If the patient calms, proceed to diagnostic evaluation.',
          'If agitation escalates, offer oral pharmacotherapy.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Stage 2: Oral / Orally Disintegrating Calming Agents',
        indication: 'Agitation unresponsive to verbal de-escalation in a patient willing to take oral medication',
        recommendation: 'Orally disintegrating tablet (ODT) or oral solution of an atypical antipsychotic or etiology-appropriate lorazepam.',
        evidenceGrade: 'Guideline / Consensus Recommendation (Verify source-specific grade and local protocol)',
        options: [
          {
            name: 'Olanzapine ODT (Zydis)',
            classType: 'Atypical Antipsychotic ODT (Oral Route)',
            dosageGuide: '5–10 mg orally disintegrating tablet (disperses in saliva and swallowed)',
            clinicalNote: 'Bioequivalent to standard oral olanzapine tablets (not sublingual or parenteral-speed absorption; facilitates swallowing and adherence in cooperative patients). Provides calming/antipsychotic efficacy with lower acute EPS risk than haloperidol.'
          },
          {
            name: 'Lorazepam Oral / Sublingual',
            classType: 'Benzodiazepine',
            dosageGuide: '1–2 mg oral or sublingual (per local formulation and protocol)',
            clinicalNote: 'Frequently favored in alcohol/sedative withdrawal or non-psychotic acute anxiety-driven agitation, NOT a blanket "safest" choice for undifferentiated agitation. Exercise caution or avoid in delirium (paradoxical worsening), respiratory insufficiency/COPD, acute alcohol/sedative intoxication, trauma/organic etiologies, and older/frail adults (falls/delirium/respiratory depression).'
          },
          {
            name: 'Haloperidol + Lorazepam Oral',
            classType: 'Combination Therapy',
            dosageGuide: 'Haloperidol 5 mg + Lorazepam 2 mg oral',
            clinicalNote: 'Classic synergistic combination pairing antipsychotic efficacy with sedation while reducing EPS risk (apply lorazepam exclusions in delirium or intoxication).'
          }
        ],
        durationBeforeSwitch: '30–45 Minutes',
        decisionPoints: [
          'If the patient refuses oral medication and poses imminent physical danger, move to parenteral intervention.'
        ]
      },
      {
        stepNumber: 3,
        stepTitle: 'Stage 3: Parenteral (IM) Emergency Tranquilization',
        indication: 'Severe agitation with imminent physical danger to self/others refusing oral therapy',
        recommendation: 'After medical/intoxication screening, administer IM Haloperidol ± Lorazepam OR IM Olanzapine (monotherapy).',
        evidenceGrade: 'Established Emergency Consensus Protocol (Verify local SmPC & hospital ceilings)',
        options: [
          {
            name: 'Haloperidol 5 mg IM + Lorazepam 2 mg IM',
            classType: 'Evidence-Based Parenteral Protocol',
            dosageGuide: 'Administer initial IM dose in separate syringes; repeat intervals and 24-hour cumulative maximums must follow the patient’s age, frailty, prior antipsychotic exposure, ECG/QTc, and active local SmPC / hospital emergency protocol (substantially lower initial and maximum doses in older/frail adults)',
            clinicalNote:
              'Widely studied emergency combination. Before dosing, verify prior/cumulative antipsychotic exposure, baseline ECG/QTc, respiratory status, frailty/older age, delirium, and acute alcohol/sedative intoxication; keep biperiden 5 mg IM (or diphenhydramine/benztropine) ready for acute dystonia.'
          },
          {
            name: 'Olanzapine 10 mg IM',
            classType: 'Atypical Antipsychotic IM',
            dosageGuide: '10 mg single IM dose (2.5–5 mg in older or frail patients)',
            clinicalNote: '⚠️ Co-administration of IM olanzapine and parenteral benzodiazepines is NOT recommended (US FDA labeling) due to severe sedation, orthostatic hypotension, and cardiorespiratory depression. EU EMA EPAR mandates at least a 1-hour gap (many ED protocols enforce >=2h) with continuous vital/SpO2 monitoring if unavoidable; confirm Turkish TITCK SmPC limits independently.'
          }
        ],
        durationBeforeSwitch: '30 Minutes (continuous vital sign and level-of-consciousness monitoring required)',
        decisionPoints: [
          'Monitor respiratory rate, sedation depth, blood pressure, and QTc/EPS after every parenteral dose; if respiratory rate <10/min or SpO2 <92%, immediately provide oxygen support and airway management.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Severe hyperactive delirium or excited catatonia unresponsive to two parenteral interventions.',
      nextSteps: [
        'Deepen toxicologic workup (synthetic cathinones, synthetic cannabinoids, methamphetamine, PCP).',
        'Request ICU/anesthesia consultation for monitored midazolam or propofol infusion.',
        'If excited catatonia is present, emergency ECT can be life-saving.'
      ]
    },
    specialPopulations: [
      {
        population: 'Older Adults / Delirium',
        recommendation:
          'Benzodiazepines worsen delirium and cause paradoxical agitation in older adults! Use only very low-dose haloperidol (0.5–1 mg oral/IM) or quetiapine (12.5–25 mg) when non-pharmacologic measures fail (avoid haloperidol in Parkinson disease or Lewy body dementia).'
      },
      {
        population: 'Alcohol / Sedative Withdrawal Agitation',
        recommendation:
          'Antipsychotics lower the seizure threshold! Benzodiazepines (diazepam or lorazepam) are the primary safe intervention.'
      }
    ],
    clinicalPearls: [
      'Never position yourself with the patient between you and the exit; maintain safe distance and an unobstructed exit route.',
      'Neck torticollis or upward eye deviation (oculogyric crisis) after IM haloperidol is acute dystonia—never dismiss it as malingering. Treat immediately with IM or slow IV biperiden 5 mg (or equivalent anticholinergic).'
    ]
  },
  {
    id: 'alcohol-withdrawal-guideline',
    title: 'Alcohol Withdrawal Syndrome & Delirium Tremens Guideline',
    shortTitle: 'Alcohol Withdrawal Guideline',
    category: 'Bağımlılık & Toksikoloji',
    sourceReference: 'ASAM (American Society of Addiction Medicine) & WHO / PAT Guidelines',
    lastUpdated: '2024 Update',
    evidenceCertainty: 'High (ASAM 2020 & Cochrane Benzodiazepine Trials; Parenteral Thiamine Consensus)',
    recommendationStrength: 'Strong Recommendation For (Symptom-Triggered BZD in Eligible Patients; LOT Benzodiazepines in Cirrhosis)',
    regionalDifferences: 'ASAM 2020 defines severe withdrawal at CIWA-Ar >=19 and specifies objective scales (RASS/mMINDS) when delirium prevents self-report. Phenobarbital rescue protocols are more widely adopted in North American acute care, whereas European/Turkish practice centers on titrated benzodiazepines plus parenteral thiamine.',
    executiveSummary:
      'Alcohol withdrawal is a potentially fatal medical emergency. Treatment rests on symptom-triggered benzodiazepines guided by CIWA-Ar in communicative patients (ASAM severe threshold ≥19) and parenteral thiamine (vitamin B1) to prevent Wernicke encephalopathy—never delaying dextrose infusion in life-threatening hypoglycemia while waiting for thiamine.',
    diagnosticWorkup: [
      'CIWA-Ar (Clinical Institute Withdrawal Assessment for Alcohol) scoring in communicative patients',
      'Blood alcohol level, point-of-care glucose, and hepatic enzymes (AST, ALT, GGT)',
      'Electrolytes: magnesium, potassium, phosphate, calcium (hypomagnesemia lowers seizure threshold)',
      'CBC and coagulation panel (INR/PT to assess cirrhosis and bleeding risk)'
    ],
    corePrinciples: [
      '⚠️ RULE 1 (THIAMINE & HYPOGLYCEMIA BALANCE): Administer parenteral thiamine (100–500 mg IV/IM) promptly whenever giving glucose-containing fluids to patients with alcohol use disorder; HOWEVER, in life-threatening hypoglycemia, NEVER delay glucose treatment waiting for thiamine (administer concurrently or immediately alongside).',
      'Per ASAM 2020 guidelines, CIWA-Ar 10–18 indicates moderate and ≥19 indicates severe withdrawal; CIWA-Ar is unreliable in patients who cannot self-report due to confusion/delirium—use objective vital/agitation scales (e.g., mMINDS/RASS).',
      'In hepatic impairment or cirrhosis, apply the "LOT" rule: prefer lorazepam or oxazepam.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: Thiamine Supplementation & Severity Assessment',
        indication: '6–24 hours post-last drink with tremor, diaphoresis, and tachycardia',
        recommendation:
          'Give IV/IM thiamine (prophylaxis 100–200 mg/day; suspected Wernicke 500 mg IV TID) + CIWA-Ar scoring in communicative patients.',
        evidenceGrade: 'Standard of Care (ASAM / EFNS Urgent Thiamine Protocol)',
        options: [
          {
            name: 'Thiamine (Vitamin B1)',
            classType: 'Essential Vitamin',
            dosageGuide: 'Prophylaxis: 100–200 mg IV/IM; Suspected Wernicke: 500 mg IV TID for 3–5 days',
            clinicalNote:
              'The classic triad (oculomotor palsy, ataxia, confusion) is present in only a minority of cases; start empirically on suspicion, and co-administer with dextrose if acute hypoglycemia is present.'
          }
        ],
        durationBeforeSwitch: 'Immediate initiation',
        decisionPoints: [
          'CIWA-Ar <10 (mild): supportive care and serial vital-sign monitoring.',
          'CIWA-Ar 10–18 (moderate) or ≥19 (severe per ASAM): close inpatient monitoring and benzodiazepine protocol.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Second-Line: Symptom-Triggered Benzodiazepine Protocol',
        indication: 'CIWA-Ar ≥10 (≥19 severe), delirium tremens, or withdrawal seizure risk',
        recommendation: 'Diazepam or chlordiazepoxide; lorazepam in hepatic dysfunction.',
        evidenceGrade: 'First-Line Guideline Recommendation (ASAM / NICE CG100)',
        options: [
          {
            name: 'Diazepam',
            classType: 'Long-Acting Benzodiazepine',
            dosageGuide: '10–20 mg PO or 5–10 mg slow IV (repeat with respiratory and vital monitoring)',
            clinicalNote:
              'Long half-life and active metabolites provide smooth self-tapering, but carry accumulation risk in older adults and liver disease.'
          },
          {
            name: 'Lorazepam',
            classType: 'Intermediate-Acting Benzodiazepine (LOT Group)',
            dosageGuide: '1–4 mg PO/IM/IV (titrated to clinical response)',
            clinicalNote:
              'Preferred benzodiazepine in cirrhosis, elevated LFTs, or advanced age due to direct glucuronidation without active metabolites; monitor closely for sedation and respiratory depression, particularly with hepatic encephalopathy risk or concurrent CNS depressants.'
          }
        ],
        durationBeforeSwitch: 'Until withdrawal symptoms resolve (typically 3–5 days)',
        decisionPoints: [
          'If hallucinations, severe agitation, and autonomic instability emerge (Delirium Tremens), escalate to ICU/high-dependency monitoring and refractory withdrawal protocols.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Benzodiazepine-refractory alcohol withdrawal failing high-dose benzodiazepines (>50 mg diazepam equivalent).',
      nextSteps: [
        'Administer phenobarbital loading (binds a distinct GABA-A allosteric site and inhibits NMDA glutamate receptors).',
        'Coordinate ICU dexmedetomidine or propofol infusion.'
      ]
    },
    specialPopulations: [
      {
        population: 'Hepatic Cirrhosis',
        recommendation:
          'Diazepam and chlordiazepoxide are contraindicated (markedly prolonged half-life risking hepatic encephalopathy). Use only lorazepam or oxazepam.'
      }
    ],
    clinicalPearls: [
      'Alcohol withdrawal seizures typically occur 12–48 hours after the last drink and are generalized tonic-clonic. Anticonvulsants like phenytoin are ineffective for prevention; benzodiazepines are the primary prophylactic therapy.',
      'Delirium Tremens (DT) typically begins at 48–96 hours with vivid visual/tactile hallucinations (e.g., insects/small animals—Lilliputian hallucinations), severe tachycardia, and hyperthermia.'
    ]
  },
  ...ANXIETY_TRAUMA_NEURODEV_GUIDELINES_EN,
  ...EATING_SLEEP_BPD_SELFHARM_GUIDELINES_EN,
  ...ADDICTION_EMERGENCY_NEUROPSYCH_GUIDELINES_EN
];
