import { ClinicalGuideline } from '../../types';

export const EATING_SLEEP_BPD_SELFHARM_GUIDELINES_EN: ClinicalGuideline[] = [
  {
    id: 'bpd-guideline',
    title: 'Borderline Personality Disorder Clinical Practice Guideline',
    shortTitle: 'Borderline Personality Guideline',
    category: 'Kişilik & Öz-Zarar',
    sourceReference: 'APA BPD Practice Guideline, NICE CG78 & Cochrane DBT Review',
    lastUpdated: '2024 Update',
    evidenceCertainty: 'High (Multiple RCTs for DBT, MBT, and Schema Therapy)',
    recommendationStrength: 'Strong Recommendation (Structured Psychotherapy-Based Care)',
    regionalDifferences: 'NICE CG78 explicitly advises against pharmacotherapy for core BPD symptoms (allowing only ≤1-week crisis sedation); APA guidelines allow targeted symptom-focused adjuncts cautiously alongside psychotherapy.',
    executiveSummary:
      'The cornerstone disease-modifying treatment for Borderline Personality Disorder (BPD) is structured psychotherapy: Dialectical Behavior Therapy (DBT), Mentalization-Based Treatment (MBT), Transference-Focused Psychotherapy (TFP), or Schema Therapy. No medication is FDA/EMA/TITCK approved for BPD; avoid polypharmacy and restrict medications strictly to clear episodic comorbidities or brief acute crises.',
    diagnosticWorkup: [
      'Longitudinal assessment of abandonment fears, identity disturbance, chronic emptiness, impulsivity, and recurrent self-harm',
      'Differentiate from Bipolar II (sustained episodic mood shifts vs. rapid interpersonally triggered shifts) and C-PTSD',
      'Establish a collaborative safety plan covering suicidal and non-suicidal self-injury (NSSI)',
      'Medication reconciliation to deprescribe unnecessary chronic polypharmacy (especially chronic benzodiazepines and multiple antipsychotics)'
    ],
    corePrinciples: [
      '⚠️ Structured psychotherapy—NOT medication—is primary BPD treatment; prescribing drugs without therapy coordination falls short of standard care.',
      'Brief crisis stabilization may be necessary, but prolonged/repeated inpatient admissions can worsen regression; aim for rapid transition back to outpatient DBT/GPM.',
      'Polypharmacy ("adding a new drug for every symptom fluctuation") is the most common pitfall; deprescribing is actively therapeutic.',
      'AVOID benzodiazepines in BPD due to behavioral disinhibition, impulsivity, and heightened self-harm/overdose risk.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: Evidence-Based Structured Psychotherapy',
        indication: 'Adult or adolescent Borderline Personality Disorder',
        recommendation: 'Referral to DBT, MBT, TFP, or Schema Therapy grounded in Good Psychiatric Management (GPM).',
        evidenceGrade: 'Strong Guideline Recommendation (Cochrane & NICE CG78)',
        options: [
          {
            name: 'Dialectical Behavior Therapy (DBT)',
            classType: 'Structured Psychotherapy',
            dosageGuide: 'Individual therapy + group skills training (mindfulness, distress tolerance, emotion regulation, interpersonal effectiveness)',
            clinicalNote: 'Strongest RCT evidence base for reducing recurrent self-harm, suicide attempts, and ED visits.'
          },
          {
            name: 'Mentalization-Based Treatment (MBT) / Schema / TFP',
            classType: 'Psychodynamic / Integrative Therapy',
            dosageGuide: '1–2 structured weekly sessions over 12–18 months',
            clinicalNote: 'Preserves mentalizing under attachment stress and stabilizes identity and relational patterns.'
          }
        ],
        durationBeforeSwitch: 'Maintain ≥6–12 months continuity',
        decisionPoints: [
          'Define treatment frame, boundaries, and crisis protocols collaboratively from day 1.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Brief Symptom/Crisis Pharmacotherapy & Deprescribing',
        indication: 'True comorbid Major Depressive Disorder, acute stress-induced micropsychotic symptoms, or brief crisis',
        recommendation: 'Targeted single-agent, overdose-safer pharmacotherapy with scheduled review and deprescribing.',
        evidenceGrade: 'Guideline Consensus / Short-Term Crisis Option (NICE CG78)',
        options: [
          {
            name: 'Overdose-Safer SSRI (Strictly for Comorbid MDD/Anxiety)',
            classType: 'SSRI',
            dosageGuide: 'Standard doses (sertraline/escitalopram); avoid lethal TCAs/MAOIs',
            clinicalNote: 'Does not resolve core BPD mood reactivity; prescribe only when sustained syndromal MDD/anxiety co-occurs.'
          },
          {
            name: 'Brief Crisis Sedative/Antipsychotic (Quetiapine / Aripiprazole / Promethazine)',
            classType: 'Short-Term Crisis Support',
            dosageGuide: 'NICE CG78: limit crisis sedative prescribing to ≤1 week',
            clinicalNote: 'Used temporarily for acute stress-induced paranoid ideation or severe dissociative agitation, with a clear stop date.'
          }
        ],
        durationBeforeSwitch: 'Review crisis drugs at 1 week; discontinue ineffective adjuncts at 8–12 weeks',
        decisionPoints: [
          'Stop medications that fail to yield objective improvement rather than layering additional agents.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Repeated severe crises, therapy dropout, or high-lethality self-harm.',
      nextSteps: [
        'Manage team countertransference and burnout through structured supervision rather than punitive discharge.',
        'Systematically taper unnecessary benzodiazepines/polypharmacy within a Good Psychiatric Management (GPM) framework.'
      ]
    },
    specialPopulations: [
      {
        population: 'Adolescents',
        recommendation: 'BPD can be reliably diagnosed below age 18 when patterns persist ≥1 year; early DBT-A or MBT-A prevents chronic adult disability.'
      }
    ],
    clinicalPearls: [
      'Compassionate, non-stigmatizing diagnostic disclosure paired with psychoeducation strengthens therapeutic alliance.',
      'Avoid dispensing large quantities of high-lethality medications (TCAs, lithium) in patients with impulsive overdose vulnerability.'
    ]
  },
  {
    id: 'self-harm-guideline',
    title: 'Self-Harm Assessment & Suicide Risk Management Guideline (NICE NG225)',
    shortTitle: 'Self-Harm & Safety (NICE NG225)',
    category: 'Kişilik & Öz-Zarar',
    sourceReference: 'NICE NG225 (Self-harm: assessment, management and preventing recurrence, 2022) & APA',
    lastUpdated: '2024 (NICE NG225 Standards)',
    evidenceCertainty: 'Moderate-High (Strong Evidence Against Numeric Risk Stratification)',
    recommendationStrength: 'Strong Recommendation (Psychosocial Formulation + Collaborative Safety Planning; No Numeric Risk Tools)',
    regionalDifferences: 'NICE NG225 (2022) explicitly prohibits using numeric risk assessment scales or low/medium/high risk stratification to determine admission, discharge, or access to care; Stanley-Brown Safety Planning Intervention (SPI) is standard practice.',
    executiveSummary:
      'A central mandate of NICE NG225 is clear: DO NOT use numeric suicide/self-harm risk tools or "low/medium/high risk" labels to predict repeat self-harm or to deny hospital admission, treatment, or follow-up. Every presentation requires a compassionate, non-judgmental comprehensive psychosocial assessment, formulation of modifiable stressors/protective anchors, lethal-means safety counseling, and a collaborative Safety Plan.',
    diagnosticWorkup: [
      'Immediate compassionate psychosocial assessment at every presentation (do not delay waiting for physical medical clearance)',
      'Evaluate intent, lethality/planning, access to lethal means (firearms, stockpiled medications, high falls), hopelessness, and isolation',
      'Screen for underlying psychiatric disorders (MDD, mixed bipolar state, psychosis, SUD) and acute psychosocial stressors (abuse, violence)',
      'Concurrent medical/toxicological stabilization after overdose or injury'
    ],
    corePrinciples: [
      '⚠️ HARD RULE (NICE NG225): NEVER use risk-scoring checklists or low/medium/high risk tools to predict suicide/self-harm recurrence or withhold care/admission.',
      'Treat every patient with respect and compassion—labeling self-harm as "attention-seeking" or "manipulative" drives disengagement and raises mortality.',
      'Lethal means restriction counseling (securing medications, firearms, ligatures with family/support involvement) is among the highest-impact suicide-prevention steps.',
      'Replace ineffective "no-suicide contracts" with a written, collaborative 6-step Stanley-Brown Safety Plan.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Acute Psychosocial Formulation & Collaborative Safety Planning',
        indication: 'Active suicidal ideation or acute self-harm presentation',
        recommendation: 'Perform narrative psychosocial formulation and co-create a 6-step Stanley-Brown Safety Plan.',
        evidenceGrade: 'Guideline Mandate (NICE NG225)',
        options: [
          {
            name: 'Comprehensive Psychosocial Formulation',
            classType: 'Clinical Assessment',
            dosageGuide: 'Synthesize acute precipitants, modifiable drivers, protective bonds, and coping capacity',
            clinicalNote: 'Replaces reductive risk scores with individualized safety and care planning.'
          },
          {
            name: 'Stanley-Brown Safety Planning Intervention (SPI)',
            classType: 'Structured Intervention',
            dosageGuide: 'Warning signs -> Internal coping -> Distracting social settings -> Trusted contacts -> Emergency (112/988) -> Means safety',
            clinicalNote: 'Controlled studies show significant reductions in post-discharge suicidal behavior.'
          }
        ],
        durationBeforeSwitch: 'Before discharge / same day (active follow-up within 48h–7 days)',
        decisionPoints: [
          'Provide voluntary or legally mandated inpatient psychiatric care whenever safety cannot be maintained in the community (severe MDD, command psychosis, imminent lethal intent).'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Recurrence Prevention: Therapy & Underlying Disorder Care',
        indication: 'Post-discharge or outpatient self-harm follow-up',
        recommendation: 'CBT-informed self-harm therapy (adults), DBT-A (adolescents), rapid outreach, and safer prescribing.',
        evidenceGrade: 'Strong Guideline Recommendation (NICE NG225 & Cochrane)',
        options: [
          {
            name: 'Self-Harm-Focused CBT / Problem-Solving Therapy',
            classType: 'Psychotherapy',
            dosageGuide: '4–10+ structured sessions with crisis access',
            clinicalNote: 'Lowers repeat self-harm episodes and hopelessness.'
          },
          {
            name: 'Post-Discharge Active Outreach & Pack-Size Safety',
            classType: 'Clinical Safety Protocol',
            dosageGuide: 'First contact within 48–72 hours post-discharge; short dispensing intervals; avoid lethal TCAs',
            clinicalNote: 'The first 7–30 days post-hospitalization represent the peak suicide-risk window.'
          }
        ],
        durationBeforeSwitch: 'Active outreach within 48–72 hours of discharge',
        decisionPoints: [
          'Long-term lithium (bipolar) or clozapine (schizophrenia) reduce long-term suicide risk but never substitute for acute safety planning.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Recurrent high-lethality attempts or care disengagement.',
      nextSteps: [
        'Establish a shared crisis card and coordinated care plan across outpatient clinicians, family, and emergency services.',
        'Treat co-occurring substance use or active trauma concurrently.'
      ]
    },
    specialPopulations: [
      {
        population: 'Children & Adolescents (NICE NG225)',
        recommendation: 'Offer family-involved DBT-A for recurrent self-harm and severe emotion dysregulation, coordinating respectfully with caregivers and school.'
      }
    ],
    clinicalPearls: [
      'Asking directly about suicidal intent does NOT implant the idea; it relieves isolation and enables help.',
      'Before signing any prescription in high-risk patients, ask: "What happens if the patient swallows the entire dispensed supply tonight?"'
    ]
  },
  {
    id: 'anorexia-nervosa-guideline',
    title: 'Anorexia Nervosa & Refeeding Safety Guideline',
    shortTitle: 'Anorexia Nervosa Guideline',
    category: 'Yeme & Uyku Bozuklukları',
    sourceReference: 'APA Eating Disorders Guideline (2023), NICE NG69 & Maudsley',
    lastUpdated: '2024 (APA 2023 Update)',
    evidenceCertainty: 'Moderate-High (Strong FBT in Youth; Limited Medication Effect on Weight)',
    recommendationStrength: 'Strong Recommendation (Medical Stabilization + FBT / CBT-ED / MANTRA)',
    regionalDifferences: 'APA 2023 details structured medical monitoring and inpatient stabilization parameters, while NICE NG69 lists CBT-ED, MANTRA, and SSCM as co-equal adult first-line psychotherapies. Low-dose olanzapine is strictly off-label.',
    executiveSummary:
      'Anorexia Nervosa (AN) carries one of the highest mortality rates of any psychiatric disorder. Treatment relies on medical risk triage, monitored nutritional rehabilitation (Refeeding Syndrome surveillance), and eating-disorder-specific psychotherapy: Family-Based Treatment (FBT) for youth and CBT-ED, MANTRA, or SSCM for adults. Antidepressants are ineffective at very low body weight, and BUPROPION is STRICTLY CONTRAINDICATED due to seizure risk.',
    diagnosticWorkup: [
      'Weight, height, BMI (and % median BMI for age in youth), plus rate of weight loss',
      'Orthostatic vital signs (supine/standing HR and BP—severe bradycardia <40–45 bpm warrants urgent inpatient admission!)',
      'ECG (QTc prolongation, sinus bradycardia, arrhythmias)',
      'CBC, renal/hepatic panel, Electrolytes: POTASSIUM, PHOSPHATE, MAGNESIUM (refeeding monitoring!), glucose, TSH/fT4',
      'DEXA bone density scan if amenorrhea ≥6–12 months or prolonged low weight'
    ],
    corePrinciples: [
      '⚠️ BUPROPION IS CONTRAINDICATED in both Anorexia and Bulimia Nervosa due to substantially elevated seizure risk.',
      'SSRIs fail to treat even comorbid depression reliably during severe starvation; prioritize nutritional restoration.',
      'Refeeding Syndrome: rapid intracellular shift of phosphate, potassium, and magnesium causes life-threatening hypophosphatemia, arrhythmia, and delirium—monitor daily electrolytes and give thiamine alongside controlled refeeding.',
      'Because AN is often ego-syntonic, maintain an empathetic yet medically firm multidisciplinary boundary.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Medical Triage, Nutritional Rehabilitation & Psychotherapy',
        indication: 'Diagnosed Anorexia Nervosa (restricting or binge-eating/purging subtype)',
        recommendation: 'Medical stabilization (outpatient vs. inpatient) + FBT in youth; CBT-ED, MANTRA, or SSCM in adults.',
        evidenceGrade: 'Strong Guideline Recommendation (Pediatric FBT & Adult CBT-ED/MANTRA/SSCM — NICE NG69 / APA 2023)',
        options: [
          {
            name: 'Family-Based Treatment (FBT — Maudsley Model)',
            classType: 'First-Line Youth Therapy',
            dosageGuide: '18–20 sessions over 6–12 months (Phase 1: Parents lead refeeding -> Phase 2: Transition control -> Phase 3: Adolescent development)',
            clinicalNote: 'Strongest evidence base in child/adolescent AN; empowers caregivers without blame.'
          },
          {
            name: 'CBT-ED / MANTRA / SSCM',
            classType: 'Adult Eating Disorder Psychotherapy',
            dosageGuide: '20–40 structured sessions (1–2× weekly)',
            clinicalNote: 'Targets overvaluation of shape/weight, rigid dietary rules, and maintenance mechanisms.'
          }
        ],
        durationBeforeSwitch: 'Immediate admission if unstable; track weekly weight trajectory in outpatient care',
        decisionPoints: [
          'HR <40–45 bpm, SBP <80–90 mmHg, K+ <3.0, hypophosphatemia, syncope, hypothermia (<35.5°C), or BMI <14–15 mandates URGENT inpatient medical stabilization.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Selected Off-Label Adjunctive Pharmacotherapy',
        indication: 'Persistent severe weight phobia and obsessive rigidity despite nutritional program',
        recommendation: 'Consider low-dose olanzapine (off-label) with ECG/metabolic monitoring.',
        evidenceGrade: 'Limited / Off-Label Option (Attia et al. 2019 Outpatient RCT — Modest Weight Gain)',
        options: [
          {
            name: 'Olanzapine (Low-Dose — Off-Label)',
            classType: 'Atypical Antipsychotic',
            dosageGuide: 'Start 2.5 mg QHS; 5–10 mg/day (monitor QTc and lipids)',
            clinicalNote: 'Demonstrated modest acceleration of outpatient BMI gain in adult RCT; never substitutes for nutrition or psychotherapy.'
          }
        ],
        durationBeforeSwitch: '4–8 Weeks',
        decisionPoints: [
          'Reassess persistent MDD or OCD after weight restoration before considering an SSRI.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Repeated outpatient failure or medical instability.',
      nextSteps: [
        'Escalate to partial hospitalization (day program) or specialized inpatient eating disorder unit.',
        'Administer thiamine (B1) and daily phosphate/electrolyte checks during refeeding; nasogastric feeding if medically necessary.'
      ]
    },
    specialPopulations: [
      {
        population: 'Atypical Anorexia Nervosa',
        recommendation: 'Rapid major weight loss carries identical bradycardia, orthostasis, and electrolyte dangers even when current BMI appears normal or elevated—never minimize medical risk!'
      }
    ],
    clinicalPearls: [
      'Routine oral estrogen-progestin pills do NOT restore true bone density in AN and create false reassurance via withdrawal bleeds; real bone recovery requires weight and energy restoration.',
      'Water loading before weigh-ins can mask ongoing weight loss and trigger hyponatremia—check urine specific gravity or standardized morning weigh-ins.'
    ]
  },
  {
    id: 'bulimia-nervosa-guideline',
    title: 'Bulimia Nervosa Clinical Practice Guideline',
    shortTitle: 'Bulimia Nervosa Guideline',
    category: 'Yeme & Uyku Bozuklukları',
    sourceReference: 'APA Eating Disorders Guideline (2023) & NICE NG69',
    lastUpdated: '2024 Update',
    evidenceCertainty: 'High (Multiple RCTs for CBT-ED & Fluoxetine 60 mg/day)',
    recommendationStrength: 'Strong Recommendation (CBT-ED + High-Dose Fluoxetine When Indicated)',
    regionalDifferences: 'Fluoxetine 60 mg/day is the standard licensed dose across US FDA, EMA, and Turkey; NICE NG69 promotes guided self-help or CBT-ED initially.',
    executiveSummary:
      'First-line treatment for Bulimia Nervosa is Eating-Disorder-Focused CBT (CBT-ED / guided CBT self-help). When pharmacotherapy is added or preferred, HIGH-DOSE FLUOXETINE (60 mg/day—higher than standard antidepressant dosing) has the strongest regulatory and RCT backing. BUPROPION IS STRICTLY CONTRAINDICATED due to purging-associated electrolyte shifts and high seizure risk.',
    diagnosticWorkup: [
      'Serum Electrolytes: POTASSIUM (hypokalemia & hypochloremic metabolic alkalosis), magnesium, sodium, bicarbonate',
      'ECG (U waves, QTc prolongation / Torsades de Pointes risk secondary to hypokalemia)',
      'Examine for parotid gland hypertrophy, dental enamel erosion (perimolysis), and Russell sign on knuckles',
      'Detailed screen for self-induced vomiting, laxative, diuretic, or thyroid hormone misuse'
    ],
    corePrinciples: [
      '⚠️ BUPROPION IS STRICTLY CONTRAINDICATED (~10-fold higher seizure risk in BN/AN)!',
      'Fluoxetine efficacy in BN is dose-dependent: 20 mg/day performs near placebo, whereas 60 mg/day significantly reduces binge/purge episodes.',
      'Mechanical structured eating (3 meals + 2–3 snacks daily) breaks the restriction–binge–purge cycle.',
      'Roughly half of patients have normal BMI; medical danger stems from purging physiology rather than weight.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: CBT-ED / Guided Self-Help & High-Dose Fluoxetine',
        indication: 'Adult or adolescent Bulimia Nervosa',
        recommendation: 'Initiate CBT-ED (or BN-adapted FBT in adolescents) and/or fluoxetine 60 mg/day.',
        evidenceGrade: 'Strong Guideline Recommendation (NICE NG69 / APA 2023)',
        options: [
          {
            name: 'CBT-ED (Eating-Disorder CBT)',
            classType: 'Psychotherapy',
            dosageGuide: '~20 sessions 1–2× weekly (structured meal pattern, trigger mapping, shape/weight reappraisal)',
            clinicalNote: 'Achieves superior long-term complete remission compared with medication alone.'
          },
          {
            name: 'Fluoxetine',
            classType: 'SSRI',
            dosageGuide: 'Target licensed BN dose: 60 mg/day (may start at 20 mg for several days if needed for tolerability)',
            clinicalNote: 'Take at a time of day with lowest vomiting risk (typically morning) to ensure absorption.'
          }
        ],
        durationBeforeSwitch: '4–8 Weeks',
        decisionPoints: [
          'Combine CBT-ED + fluoxetine 60 mg/day for partial responders.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Persistent binge-purge episodes despite CBT-ED and fluoxetine 60 mg/day.',
      nextSteps: [
        'Address comorbid BPD (integrate DBT skills), adult ADHD, or trauma.',
        'Treat hypokalemia via potassium repletion and purging cessation (oral potassium pills are wasted if vomiting persists).',
        'Topiramate carries modest off-label support but requires close cognitive/teratogenic caution.'
      ]
    },
    specialPopulations: [
      {
        population: 'Type 1 Diabetes + Bulimia ("Diabulimia")',
        recommendation: 'Withholding insulin to purge calories causes rapid diabetic ketoacidosis and severe microvascular damage; coordinate urgent endocrinology + eating-disorder care.'
      }
    ],
    clinicalPearls: [
      'If vomiting occurs within 1–2 hours of taking an antidepressant, absorption may be lost—time dosing strategically.',
      'Severe hypokalemia (K+ <3.0 mEq/L) warrants urgent medical correction and ECG monitoring.'
    ]
  },
  {
    id: 'binge-eating-disorder-guideline',
    title: 'Binge Eating Disorder (BED) Clinical Practice Guideline',
    shortTitle: 'Binge Eating Disorder Guideline',
    category: 'Yeme & Uyku Bozuklukları',
    sourceReference: 'APA Eating Disorders Guideline (2023), NICE NG69 & Regulatory Labels',
    lastUpdated: '2024 Update',
    evidenceCertainty: 'High (Multiple RCTs for CBT-ED/IPT & Lisdexamfetamine)',
    recommendationStrength: 'Strong Recommendation (CBT-ED / IPT; Lisdexamfetamine or SSRI Adjuncts)',
    regionalDifferences: 'Lisdexamfetamine is FDA-approved for moderate-to-severe adult BED in the US but NOT approved for BED by EMA, MHRA, or TITCK (where CBT-ED/guided self-help comes first and high-dose SSRIs or off-label options follow).',
    executiveSummary:
      'First-line treatment for Binge Eating Disorder (BED) is Eating-Disorder-Focused CBT (CBT-ED), guided CBT self-help, or Interpersonal Psychotherapy (IPT). When pharmacotherapy is used, lisdexamfetamine (50–70 mg/day in FDA-licensed regions) or high-dose SSRIs (sertraline/fluoxetine/escitalopram) reduce binge-eating days; weight and metabolic care must avoid reinforcing restrictive dieting cycles.',
    diagnosticWorkup: [
      'Confirm absence of recurrent compensatory purging/fasting behaviors (distinguish from Bulimia Nervosa)',
      'Metabolic screen: fasting glucose, HbA1c, lipid panel, blood pressure, hepatic enzymes (MASLD)',
      'Screen for obstructive sleep apnea (OSA), depression, and adult ADHD',
      'Assess nocturnal eating patterns without weight stigma'
    ],
    corePrinciples: [
      'Rigid calorie-restriction diets perpetuate binge cycles; normalize regular eating before addressing metabolic goals.',
      'CBT-ED reliably halts binge eating (~50–60% remission) but yields minimal weight loss alone—set transparent expectations.',
      'Lisdexamfetamine is NOT a weight-loss drug; it carries cardiovascular and misuse warnings and is off-label outside BED-approved jurisdictions.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: CBT-ED / Guided Self-Help or IPT',
        indication: 'Adult Binge Eating Disorder',
        recommendation: 'Initiate guided CBT-ED self-help, individual/group CBT-ED, or IPT.',
        evidenceGrade: 'Strong Guideline Recommendation (NICE NG69 & APA 2023)',
        options: [
          {
            name: 'CBT-ED / Guided CBT Self-Help',
            classType: 'Psychotherapy',
            dosageGuide: '16–20 sessions or 12–16 week guided self-help program',
            clinicalNote: 'Regularizes meal structure and emotion triggers; achieves durable binge cessation.'
          },
          {
            name: 'Interpersonal Psychotherapy (IPT)',
            classType: 'Psychotherapy',
            dosageGuide: '16–20 structured weekly sessions',
            clinicalNote: 'Comparable long-term binge remission outcomes to CBT-ED.'
          }
        ],
        durationBeforeSwitch: '8–12 Weeks',
        decisionPoints: [
          'Add pharmacotherapy for partial response, comorbid depression/ADHD, or limited psychotherapy access.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Pharmacotherapy Options (Respecting Regional Licensing)',
        indication: 'Inadequate psychotherapy response or comorbid psychiatric indications',
        recommendation: 'Lisdexamfetamine (where BED-approved) OR high-dose SSRI / carefully selected topiramate (off-label).',
        evidenceGrade: 'Guideline Option (FDA-Approved Lisdexamfetamine / Off-Label SSRI & Topiramate)',
        options: [
          {
            name: 'Lisdexamfetamine (FDA-Approved BED Regions)',
            classType: 'Stimulant Prodrug',
            dosageGuide: 'Start 30 mg/day; Target 50–70 mg/day',
            clinicalNote: 'Only FDA-approved BED medication (not BED-licensed in EU/UK/TR). Screen cardiac status and avoid in substance misuse.'
          },
          {
            name: 'SSRI (Sertraline / Fluoxetine / Escitalopram)',
            classType: 'SSRI',
            dosageGuide: 'Upper therapeutic doses (e.g., sertraline 100–200 mg; fluoxetine 40–60 mg)',
            clinicalNote: 'Helpful especially with comorbid depression/anxiety; moderate short-term binge reduction.'
          },
          {
            name: 'Topiramate (Off-Label — Tolerability-Limited)',
            classType: 'Anticonvulsant',
            dosageGuide: 'Start 25 mg QHS; slow titration to 100–200 mg/day',
            clinicalNote: 'Reduces binges and weight, but limited by paresthesia, word-finding difficulty, nephrolithiasis, cleft-palate teratogenicity, and OCP interaction.'
          }
        ],
        durationBeforeSwitch: '6–8 Weeks',
        decisionPoints: [
          'If metabolic agents (e.g., GLP-1 agonists) are used for severe obesity + BED, monitor closely for restrictive relapse.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Ongoing weekly binge episodes despite CBT-ED and first-line pharmacotherapy.',
      nextSteps: [
        'Re-evaluate adult ADHD or Bipolar II comorbidity.',
        'Transition to emotion-regulation DBT-BED protocols.'
      ]
    },
    specialPopulations: [
      {
        population: 'Comorbid ADHD & BED',
        recommendation: 'Impulsive eating is common in ADHD; coordinated treatment improves both conditions.'
      }
    ],
    clinicalPearls: [
      'Moralizing binge eating ("just eat less") deepens shame and worsens secretive bingeing.',
      'Topiramate ≥200 mg/day reduces combined oral contraceptive efficacy and carries high fetal oral-cleft risk.'
    ]
  },
  {
    id: 'chronic-insomnia-guideline',
    title: 'Chronic Insomnia Clinical Practice Guideline (ESRS 2023 / AASM)',
    shortTitle: 'Chronic Insomnia Guideline',
    category: 'Yeme & Uyku Bozuklukları',
    sourceReference: 'ESRS European Insomnia Guideline 2023 (DOI: 10.1111/jsr.14035), AASM & VA/DoD',
    lastUpdated: '2024 (ESRS 2023 Update)',
    evidenceCertainty: 'High (CBT-I First-Line Across Adults — ESRS 2023 Grade A / AASM Strong)',
    recommendationStrength: 'Strong Recommendation (CBT-I First-Line; Avoid Chronic BZDs & Off-Label Antipsychotics)',
    regionalDifferences: 'ESRS 2023 added daridorexant for ≤3 months (extendable on clinical benefit) as a 2nd-line option in Europe; US AASM covers suvorexant/lemborexant/daridorexant (DORAs), low-dose doxepin (3–6 mg), eszopiclone, zolpidem, and ramelteon. DORA availability in Turkey remains limited.',
    executiveSummary:
      'For Chronic Insomnia Disorder (≥3 nights/week for ≥3 months), the unequivocal FIRST-LINE TREATMENT IS COGNITIVE BEHAVIORAL THERAPY FOR INSOMNIA (CBT-I). Medications—short-term (≤4 weeks) BZDs/Z-drugs, DORAs where available, low-dose doxepin, or prolonged-release melatonin in adults ≥55 years—are second-line options only when CBT-I is ineffective or unavailable. Antihistamines and antipsychotics (quetiapine) are explicitly NOT recommended for chronic insomnia.',
    diagnosticWorkup: [
      '2-week Sleep Diary (bedtime, sleep onset latency, wake after sleep onset, rise time, sleep efficiency)',
      'Rule out secondary sleep disorders: Obstructive Sleep Apnea (snoring/witnessed apnea), Restless Legs Syndrome (evening urge), Delayed Sleep Phase',
      'Review caffeine, alcohol (fragments REM/second half of night), nicotine, and activating meds (stimulants, steroids, evening SSRIs/bupropion)',
      'Screen psychiatric drivers: depression, emerging mania, PTSD nightmares, or GAD'
    ],
    corePrinciples: [
      '⚠️ CBT-I ALWAYS precedes pharmacotherapy (ESRS 2023 Grade A / AASM Strong Recommendation) and yields durable post-treatment benefits.',
      'Core active ingredients of CBT-I are Sleep Restriction Therapy (aligning time in bed to actual sleep duration) and Stimulus Control (bed strictly for sleep/sex; leave bed if awake >20 min)—sleep hygiene alone is insufficient.',
      'ESRS 2023 explicitly advises AGAINST prescribing quetiapine (25 mg) or antihistamines as routine sleep aids due to metabolic and anticholinergic harms.',
      'Restrict benzodiazepines and Z-drugs (zolpidem/zopiclone) to ≤4 weeks to avoid falls, cognitive decline, and tolerance.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: Cognitive Behavioral Therapy for Insomnia (CBT-I)',
        indication: 'Chronic Insomnia (≥3 months), including comorbid psychiatric/medical illness',
        recommendation: 'Deliver structured face-to-face, group, or validated digital CBT-I.',
        evidenceGrade: 'Strong Guideline Recommendation (ESRS 2023 Grade A & AASM Strong)',
        options: [
          {
            name: 'CBT-I (Sleep Restriction + Stimulus Control + Cognitive Therapy)',
            classType: 'Structured Behavioral Therapy',
            dosageGuide: '4–8 weekly sessions (expand sleep window weekly once sleep efficiency >85%)',
            clinicalNote: 'Adapt aggressive sleep restriction cautiously in Bipolar Disorder to prevent triggering mania.'
          }
        ],
        durationBeforeSwitch: '4–8 Weeks',
        decisionPoints: [
          'If specialist CBT-I is unavailable, use validated digital CBT-I or Brief Behavioral Treatment for Insomnia (BBTI).'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Second-Line: Short-Term or Targeted Pharmacotherapy',
        indication: 'Chronic insomnia refractory to CBT-I or acute disabling crisis',
        recommendation: 'Per regional availability: DORA (daridorexant/lemborexant/suvorexant), short-term Z-drug (≤4 weeks), low-dose doxepin, or PR melatonin (≥55y).',
        evidenceGrade: 'Second-Line Guideline Options (ESRS 2023 & AASM)',
        options: [
          {
            name: 'Dual Orexin Receptor Antagonists (Daridorexant / Lemborexant)',
            classType: 'DORA',
            dosageGuide: 'Daridorexant: 25–50 mg 30 min pre-bed; Lemborexant: 5–10 mg QHS',
            clinicalNote: 'Antagonize wakefulness orexin signaling with markedly lower physical dependence/withdrawal risk than GABAergic hypnotics. CONTRAINDICATED in narcolepsy.'
          },
          {
            name: 'Zolpidem / Zopiclone / Eszopiclone (Short-Term)',
            classType: 'Z-Drug (GABA-A Alpha-1)',
            dosageGuide: 'Zolpidem: 5–10 mg (5 mg in women/older adults); Zopiclone: 3.75–7.5 mg (≤2–4 weeks)',
            clinicalNote: 'Warn about complex sleep behaviors (sleep-driving/walking) and avoid chronic open-ended use.'
          },
          {
            name: 'Low-Dose Doxepin',
            classType: 'Selective H1 Antagonist (3–6 mg)',
            dosageGuide: '3–6 mg QHS (for sleep maintenance)',
            clinicalNote: 'At 3–6 mg achieves selective H1 blockade without significant anticholinergic burden (unlike 25–150 mg TCA dosing).'
          }
        ],
        durationBeforeSwitch: 'Reassess hypnotics at 2–4 weeks with a clear taper/stop plan',
        decisionPoints: [
          'Prolonged-release melatonin 2 mg is positively supported by ESRS 2023 for ≤3 months in adults ≥55 years; evidence in younger primary insomnia is weak.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Persistent severe insomnia despite quality CBT-I.',
      nextSteps: [
        'Consider polysomnography (PSG) to exclude occult OSA or periodic limb movement disorder.',
        'Evaluate circadian phase disorders (DLMO/sleep diary) or chronic hypnotic rebound insomnia.'
      ]
    },
    specialPopulations: [
      {
        population: 'Bipolar Disorder',
        recommendation: 'Sleep loss rapidly precipitates mania! Replace severe sleep restriction (<5.5h time in bed) with consistent wake time, dark therapy, and social rhythm stability.'
      },
      {
        population: 'Older Adults',
        recommendation: 'Avoid benzodiazepines, Z-drugs, and anticholinergic antihistamines (diphenhydramine/hydroxyzine) due to falls, hip fractures, and delirium.'
      }
    ],
    clinicalPearls: [
      'Treating primary insomnia with quetiapine 25–50 mg exposes patients to metabolic weight gain and orthostasis without insomnia guideline backing.',
      'Alcohol speeds sleep onset initially but triggers sympathetic arousal and REM fragmentation 3–4 hours later.'
    ]
  },
  {
    id: 'restless-legs-guideline',
    title: 'Restless Legs Syndrome (RLS) Guideline (AASM Jan 2025)',
    shortTitle: 'Restless Legs (AASM 2025)',
    category: 'Yeme & Uyku Bozuklukları',
    sourceReference: 'AASM Clinical Practice Guideline (Winkelman et al., J Clin Sleep Med Jan 2025; DOI: 10.5664/jcsm.11390)',
    lastUpdated: '2025 (AASM Jan 2025 Paradigm Shift)',
    evidenceCertainty: 'High (Alpha-2-Delta Ligands & Iron; Conditional Against Dopamine Agonists)',
    recommendationStrength: 'Strong Recommendation (Alpha-2-Delta Ligands + Iron; Avoid Routine Dopamine Agonists)',
    regionalDifferences: 'AASM Jan 2025 issued a historic shift recommending CONDITIONALLY AGAINST standard dopamine agonists (pramipexole, ropinirole, rotigotine) due to high augmentation rates (~7–10%/yr); patients currently on agonists require slow supervised cross-titration to alpha-2-delta ligands rather than abrupt cessation.',
    executiveSummary:
      'The January 2025 AASM guideline establishes two pillars for Restless Legs Syndrome (RLS): (1) Measure fasting morning serum ferritin AND transferrin saturation (TSAT) in all patients; initiate oral/IV iron if ferritin ≤75 ng/mL or TSAT <20%, and IV ferric carboxymaltose if ferritin ≤100 ng/mL (or TSAT <20%). (2) First-line long-term pharmacotherapy is ALPHA-2-DELTA LIGANDS (gabapentin enacarbil, gabapentin, pregabalin); dopamine agonists (pramipexole, ropinirole, rotigotine) are no longer standard first-line due to augmentation.',
    diagnosticWorkup: [
      'Verify 4 URGE diagnostic criteria: Urge to move legs, worse at Rest, relieved by movement (Get-up/walk), worse in Evening/night',
      '⚠️ FASTING MORNING IRON STUDIES (off supplements): Serum Ferritin AND Transferrin Saturation (TSAT—inflammation falsely elevates ferritin!)',
      'Medication review for exacerbators: antihistamines (diphenhydramine), dopamine-blocking antiemetics/antipsychotics (metoclopramide, risperidone, olanzapine, haloperidol), most SSRIs/SNRIs, and mirtazapine',
      'Assess renal function (CKD), pregnancy status, and peripheral neuropathy mimics'
    ],
    corePrinciples: [
      '⚠️ AASM 2025 IRON THRESHOLDS: Start oral or IV iron when ferritin ≤75 ng/mL or TSAT <20%; IV ferric carboxymaltose carries a STRONG recommendation for ferritin ≤100 ng/mL (or TSAT <20%) because oral absorption is hepcidin-limited at 76–100 ng/mL.',
      '⚠️ DOPAMINE AGONIST SHIFT (AASM 2025): Pramipexole, ropinirole, and rotigotine now carry a CONDITIONAL AGAINST recommendation due to severe augmentation (earlier afternoon onset, spread to arms, escalating dose requirement) and impulse control disorders.',
      'NEVER stop a chronic dopamine agonist abruptly (causes severe rebound/DAWS); optimize iron and alpha-2-delta first, then taper the agonist very slowly.',
      'For comorbid depression in RLS patients, prefer BUPROPION (does not worsen RLS and may improve it) over SSRIs/mirtazapine.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Step 1: Remove Exacerbators & Correct Iron Stores',
        indication: 'All patients diagnosed with RLS',
        recommendation: 'Measure fasting ferritin + TSAT; treat below threshold with oral or IV iron and stop offending antihistamines/antidopaminergics.',
        evidenceGrade: 'AASM 2025 Strong/Conditional Recommendation (Iron Repletion & Exacerbator Removal)',
        options: [
          {
            name: 'Oral Iron (Ferritin ≤75 ng/mL or TSAT <20%)',
            classType: 'Iron Supplementation',
            dosageGuide: 'Elemental iron 65 mg (e.g., ferrous sulfate 325 mg) + vitamin C 100–200 mg daily or every other day on empty stomach',
            clinicalNote: 'Recheck ferritin at 8–12 weeks. Switch to IV iron if GI intolerance or if ferritin 76–100 ng/mL limits oral absorption.'
          },
          {
            name: 'IV Ferric Carboxymaltose (Ferritin ≤100 ng/mL or TSAT <20%)',
            classType: 'Intravenous Iron',
            dosageGuide: 'Single 1000 mg or 2×750 mg IV infusion (AASM 2025 Strong Recommendation)',
            clinicalNote: 'Produces robust improvement over weeks when oral iron fails or ferritin is 76–100 ng/mL (monitor phosphate).'
          }
        ],
        durationBeforeSwitch: '8–12 weeks oral; 4–6 weeks IV iron',
        decisionPoints: [
          'Brain iron repletion alone can substantially reduce or eliminate need for daily symptom medications.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Step 2: First-Line Pharmacotherapy (Alpha-2-Delta Ligands)',
        indication: 'Moderate-to-severe RLS persisting despite iron optimization',
        recommendation: 'Initiate gabapentin enacarbil, gabapentin, or pregabalin.',
        evidenceGrade: 'AASM 2025 Strong Recommendation',
        options: [
          {
            name: 'Pregabalin',
            classType: 'Alpha-2-Delta Ligand',
            dosageGuide: 'Start 50–75 mg QHS; typical target 150–300 mg 2h before evening symptoms/bedtime',
            clinicalNote: 'Minimal augmentation risk compared with pramipexole (Allen et al. NEJM). Monitor dizziness, weight gain, and misuse.'
          },
          {
            name: 'Gabapentin / Gabapentin Enacarbil',
            classType: 'Alpha-2-Delta Ligand',
            dosageGuide: 'Gabapentin 100–300 mg evening -> 600–1200 mg/day (renal adjustment!); Enacarbil 600 mg QHS',
            clinicalNote: 'Both carry AASM 2025 Strong Recommendations for moderate-to-severe RLS.'
          }
        ],
        durationBeforeSwitch: '2–4 Weeks',
        decisionPoints: [
          'Dopamine agonists are restricted to rare patients who explicitly prioritize short-term relief over long-term augmentation risk after counseling.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Refractory severe RLS despite optimized iron and alpha-2-delta ligands, or severe agonist augmentation.',
      nextSteps: [
        'AASM 2025 conditional option: low-dose extended-release oxycodone or methadone/buprenorphine in specialist care with strict respiratory/SUD monitoring.',
        'Bilateral high-frequency tonic motor activation (TOMAC) device where available.'
      ]
    },
    specialPopulations: [
      {
        population: 'RLS in Pregnancy',
        recommendation: 'Affects ~20–30% in pregnancy (peaking 3rd trimester) and usually resolves postpartum; prioritize fasting ferritin/TSAT and safe iron repletion.'
      },
      {
        population: 'Depression Comorbid with RLS',
        recommendation: 'Most SSRIs/SNRIs and especially mirtazapine worsen RLS; BUPROPION is the antidepressant of choice.'
      }
    ],
    clinicalPearls: [
      'A single bedtime dose of diphenhydramine or metoclopramide can unleash hours of agonizing RLS symptoms.',
      'When a patient on pramipexole reports symptoms creeping into the afternoon or arms, NEVER raise the agonist dose—that is classic augmentation!'
    ]
  }
];
