import { ClinicalGuideline } from '../../types';

export const ANXIETY_TRAUMA_NEURODEV_GUIDELINES_EN: ClinicalGuideline[] = [
  {
    id: 'ocd-guideline',
    title: 'Obsessive-Compulsive Disorder (OCD) Clinical Practice Guideline',
    shortTitle: 'OCD Guideline',
    category: 'Anksiyete & Travma',
    sourceReference: 'APA OCD Guideline, NICE CG31 & Maudsley 14th Ed.',
    lastUpdated: '2024 Update',
    evidenceCertainty: 'High (First-Line Guideline Evidence for ERP/CBT & High-Dose SSRI)',
    recommendationStrength: 'Strong Recommendation (CBT-ERP and/or High-Dose SSRI)',
    regionalDifferences: 'NICE CG31 prioritizes low/moderate-intensity ERP first for mild-to-moderate impairment, whereas APA strongly supports combined SSRI + CBT-ERP from initiation in severe OCD.',
    executiveSummary:
      'First-line evidence-based treatments for OCD are Cognitive Behavioral Therapy with Exposure and Response Prevention (ERP) and high-target-dose SSRI monotherapy. Unlike MDD or GAD, SSRI trials in OCD typically require 8–12 weeks and higher target dosing; for inadequate response, low-dose atypical antipsychotic augmentation (risperidone/aripiprazole) or switching to clomipramine is evaluated.',
    diagnosticWorkup: [
      'Baseline Yale-Brown Obsessive Compulsive Scale (Y-BOCS) severity scoring and serial tracking',
      'Assess insight level and comorbid tic/Tourette spectrum history (guides antipsychotic augmentation)',
      'Differentiate from bipolar spectrum, primary psychosis, and OCRDs (BDD, hoarding, trichotillomania)',
      'Baseline ECG (QTc) and chemistry prior to clomipramine or high-dose citalopram/escitalopram',
      'In pediatric abrupt-onset cases, clinically evaluate for PANS/PANDAS triggers'
    ],
    corePrinciples: [
      'Allow at least 8–12 weeks at maximum tolerated target SSRI doses before declaring non-response in OCD.',
      'The active behavioral ingredient is Exposure and Response Prevention (ERP); relaxation or repeated reassurance reinforces rituals.',
      'Family accommodation of compulsive rituals undermines treatment; structured family psychoeducation is essential.',
      'High-dose SSRI therapy requires monitoring for QTc prolongation, bleeding risk, and serotonergic burden.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: CBT with ERP and/or High-Dose SSRI',
        indication: 'Adult or adolescent OCD with moderate-to-severe functional impairment',
        recommendation: 'ERP-based CBT and first-line SSRI monotherapy (combined from the outset in severe OCD).',
        evidenceGrade: 'Strong Guideline Recommendation (APA / NICE CG31)',
        options: [
          {
            name: 'Fluoxetine / Sertraline / Fluvoxamine',
            classType: 'SSRI',
            dosageGuide: 'Fluoxetine: 40–80 mg/day; Sertraline: 150–200 mg/day (specialist supervision above label ceiling); Fluvoxamine: 200–300 mg/day',
            clinicalNote: 'Higher therapeutic doses are typically needed in OCD than MDD. Improvement often starts around weeks 4–6 and continues through weeks 10–12.'
          },
          {
            name: 'Escitalopram / Paroxetine',
            classType: 'SSRI',
            dosageGuide: 'Escitalopram: 20 mg/day (label QTc ceiling); Paroxetine: 40–60 mg/day',
            clinicalNote: 'Paroxetine carries strong CYP2D6 inhibition, anticholinergic effects, and discontinuation sensitivity.'
          },
          {
            name: 'Exposure and Response Prevention (ERP)',
            classType: 'Structured Psychotherapy',
            dosageGuide: 'Weekly or intensive 12–20 ERP sessions + daily homework exposures',
            clinicalNote: 'Produces lower post-discontinuation relapse rates than pharmacotherapy alone.'
          }
        ],
        durationBeforeSwitch: '8–12 Weeks (with ≥4–6 weeks at high target dose)',
        decisionPoints: [
          'Full/robust response (≥35% Y-BOCS reduction): maintain pharmacotherapy for at least 1–2 years.',
          'Partial response: intensify ERP and advance to Step 2 switching or augmentation.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Second-Line: Second SSRI / Clomipramine Switch or Antipsychotic Augmentation',
        indication: 'Inadequate response (<25–35% Y-BOCS reduction) despite high-dose SSRI + ERP',
        recommendation: 'Switch to a second SSRI or clomipramine, OR add low-dose risperidone or aripiprazole.',
        evidenceGrade: 'Second-Line Guideline Option (Antipsychotic Augmentation & Clomipramine)',
        options: [
          {
            name: 'Low-Dose Risperidone or Aripiprazole Augmentation',
            classType: 'Atypical Antipsychotic Augmentation',
            dosageGuide: 'Risperidone: 0.5–2 mg/day; Aripiprazole: 5–10 mg/day',
            clinicalNote: 'Especially beneficial with comorbid tics or poor insight. Discontinue if no incremental response after 4–6 weeks.'
          },
          {
            name: 'Clomipramine',
            classType: 'Potent Serotonergic TCA',
            dosageGuide: 'Start 25 mg/day; target 150–250 mg/day (max 250 mg/day due to seizure threshold)',
            clinicalNote: 'Potent anti-obsessional efficacy, reserved for second-line use due to anticholinergic burden, QTc prolongation, and overdose lethality.'
          }
        ],
        durationBeforeSwitch: '4–6 weeks for augmentation; 8–12 weeks for switched monotherapy',
        decisionPoints: [
          'Combining fluvoxamine with clomipramine inhibits CYP1A2/2C19 and can push clomipramine levels into toxicity—avoid without ECG/serum-level monitoring.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Failure to respond to ≥2 adequate high-dose SSRI trials (or SSRI + clomipramine), ≥1 antipsychotic augmentation trial, and quality ERP.',
      nextSteps: [
        'Evaluate glutamatergic modulators (memantine or N-acetylcysteine augmentation—off-label, mixed evidence).',
        'Deep rTMS targeting dACC/mPFC (FDA-cleared H7 coil for OCD) or intensive residential ERP.',
        'Consider Deep Brain Stimulation (DBS — ALIC/STN) in specialized centers for severe chronic refractory OCD.'
      ]
    },
    specialPopulations: [
      {
        population: 'Children & Adolescents',
        recommendation: 'Family-involved ERP/CBT is first-line. When pharmacotherapy is needed, prefer sertraline (≥6 yr), fluoxetine (≥7 yr), or fluvoxamine (≥8 yr).'
      },
      {
        population: 'Perinatal Period',
        recommendation: 'Intrusive harm or contamination obsessions often flare postpartum; distinguish ego-dystonic OCD intrusions (preserved insight) from postpartum psychosis delusions.'
      }
    ],
    clinicalPearls: [
      'Unwanted aggressive, religious, or sexual intrusions in OCD are ego-dystonic and terrifying to the patient—never equate them with intent to act.',
      'Always withdraw ineffective antipsychotic augmentation after 4–6 weeks to spare patients unnecessary metabolic burden.'
    ]
  },
  {
    id: 'ptsd-cptsd-guideline',
    title: 'PTSD & Complex PTSD (C-PTSD) Clinical Practice Guideline',
    shortTitle: 'PTSD & C-PTSD Guideline',
    category: 'Anksiyete & Travma',
    sourceReference: 'VA/DoD 2023 PTSD Guideline, NICE NG116 & WHO ICD-11 CDDR',
    lastUpdated: '2024 (VA/DoD 2023 Update)',
    evidenceCertainty: 'High (Trauma-Focused CBT / EMDR / SSRI-Venlafaxine)',
    recommendationStrength: 'Strong Recommendation (PE / CPT / EMDR > Medication)',
    regionalDifferences: 'WHO ICD-11 codifies Complex PTSD (C-PTSD) as a distinct diagnosis (adding affective dysregulation, negative self-concept, and relational disturbances); DSM-5-TR captures overlapping features within PTSD or its Dissociative Subtype. VA/DoD 2023 recommends against prazosin for global PTSD while retaining a weak-for option for PTSD nightmares.',
    executiveSummary:
      'Individual trauma-focused psychotherapies—Prolonged Exposure (PE), Cognitive Processing Therapy (CPT), Trauma-Focused CBT, and EMDR—are first-line treatment for PTSD and outperform pharmacotherapy in both efficacy and durability. When medication is used, sertraline, paroxetine, or venlafaxine are preferred; BENZODIAZEPINES are strongly recommended AGAINST by VA/DoD 2023 because they impair fear extinction and worsen outcomes.',
    diagnosticWorkup: [
      'Assess DSM-5-TR PTSD (PCL-5 / CAPS-5) and ICD-11 C-PTSD Disturbances in Self-Organization (DSO)',
      'Screen for suicide risk, severe dissociation, and comorbid alcohol/substance use disorder',
      'Assess sleep architecture, obstructive sleep apnea (OSA), and trauma-related nightmares',
      'Evaluate somatic comorbidities including traumatic brain injury (TBI) and chronic pain'
    ],
    corePrinciples: [
      'Trauma-focused psychotherapies (PE, CPT, EMDR, TF-CBT) deliver larger, longer-lasting gains than medications.',
      '⚠️ AVOID BENZODIAZEPINES (VA/DoD 2023 Strong Against): impair fear-extinction learning, heighten dissociation, and escalate misuse risk.',
      'Cannabis and cannabinoids are recommended AGAINST for PTSD due to lack of efficacy and safety harms.',
      'For Complex PTSD (C-PTSD), flexibly integrate stabilization/emotion-regulation skills with trauma processing and relational recovery.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: Individual Trauma-Focused Psychotherapy',
        indication: 'Adult or adolescent PTSD and Complex PTSD',
        recommendation: 'Initiate Prolonged Exposure (PE), Cognitive Processing Therapy (CPT), EMDR, or TF-CBT.',
        evidenceGrade: 'Strong Guideline Recommendation (VA/DoD 2023 & NICE NG116)',
        options: [
          {
            name: 'Prolonged Exposure (PE) / CPT',
            classType: 'Trauma-Focused CBT',
            dosageGuide: '8–15 structured individual sessions (1–2× weekly)',
            clinicalNote: 'Targets trauma-related avoidance, fear extinction, and stuck trauma appraisals.'
          },
          {
            name: 'EMDR (Eye Movement Desensitization & Reprocessing)',
            classType: 'Trauma-Focused Therapy',
            dosageGuide: '8–12 structured protocol sessions',
            clinicalNote: 'Recommended by NICE NG116 for non-combat civilian trauma and supported by VA/DoD 2023.'
          }
        ],
        durationBeforeSwitch: '8–12 Sessions',
        decisionPoints: [
          'In C-PTSD with active self-harm or severe dissociation, begin with brief DBT/STAIR stabilization skills without indefinitely delaying trauma processing.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Pharmacotherapy (When Therapy Unavailable, Declined, or Adjunctive)',
        indication: 'Moderate-to-severe PTSD, comorbid MDD, or incomplete psychotherapy response',
        recommendation: 'Monotherapy with sertraline, paroxetine, or venlafaxine XR.',
        evidenceGrade: 'Guideline Recommendation (VA/DoD 2023 Recommended Agents)',
        options: [
          {
            name: 'Sertraline / Paroxetine',
            classType: 'SSRI',
            dosageGuide: 'Sertraline: 50–200 mg/day; Paroxetine: 20–50 mg/day',
            clinicalNote: 'The two FDA-approved PTSD medications; reduce intrusion, avoidance, and hyperarousal clusters.'
          },
          {
            name: 'Venlafaxine XR',
            classType: 'SNRI',
            dosageGuide: '75–225 mg/day (start 37.5 mg)',
            clinicalNote: 'One of three VA/DoD 2023 core recommended pharmacotherapies alongside sertraline and paroxetine.'
          },
          {
            name: 'Prazosin (ONLY for PTSD-Associated Nightmares)',
            classType: 'Central Alpha-1 Blocker',
            dosageGuide: 'Start 1 mg at bedtime; titrate slowly with orthostatic BP monitoring to 2–10 mg QHS',
            clinicalNote: 'VA/DoD 2023 suggests AGAINST prazosin for global PTSD but gives a WEAK FOR recommendation specifically for distressing PTSD nightmares. Warn about first-dose syncope.'
          }
        ],
        durationBeforeSwitch: '6–8 Weeks',
        decisionPoints: [
          'VA/DoD 2023 recommends AGAINST risperidone and routine atypical antipsychotics for nonpsychotic PTSD.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Persistent functional impairment despite adequate trauma-focused therapy and optimized SSRI/SNRI.',
      nextSteps: [
        'Assess ongoing threat/unsafe environment, substance use, and OSA.',
        'Consider massed PE/CPT delivery or switching trauma-therapy modality (e.g., PE to EMDR).',
        'Pair targeted CBT-I for insomnia and prazosin for nightmares.'
      ]
    },
    specialPopulations: [
      {
        population: 'Complex PTSD (C-PTSD — ICD-11)',
        recommendation: 'Addresses affective dysregulation, chronic shame/worthlessness, and relational trauma through phased trauma-focused care and emotion-regulation skills.'
      },
      {
        population: 'Military / First Responders',
        recommendation: 'Screen for moral injury and sleep apnea; prioritize individual over group-only trauma therapy.'
      }
    ],
    clinicalPearls: [
      'Prescribing alprazolam or clonazepam early in PTSD impairs fear extinction and entrenches chronic avoidance.',
      'Always distinguish global PTSD vs. nightmare-specific prazosin evidence (Raskind NEJM 2018 vs. targeted nightmare RCTs).'
    ]
  },
  {
    id: 'social-anxiety-guideline',
    title: 'Social Anxiety Disorder Clinical Practice Guideline',
    shortTitle: 'Social Anxiety Guideline',
    category: 'Anksiyete & Travma',
    sourceReference: 'NICE CG159, CANMAT Anxiety Guidelines & WFSBP 2023',
    lastUpdated: '2024 Update',
    evidenceCertainty: 'High (Individual Clark & Wells CBT and SSRI/Venlafaxine)',
    recommendationStrength: 'Strong Recommendation (Individual CBT and/or SSRI/SNRI; Avoid Routine BZDs)',
    regionalDifferences: 'NICE CG159 prioritizes individual CBT (Clark & Wells or Heimberg model) as initial treatment and reserves SSRIs for patients declining CBT; North American guidelines present CBT and SSRI/SNRI co-equally.',
    executiveSummary:
      'In Social Anxiety Disorder (SAD), individual CBT specifically adapted for social anxiety (Clark & Wells or Heimberg models targeting self-focused attention and safety behaviors) achieves the highest durable effect sizes. When pharmacotherapy is selected, escitalopram, sertraline, paroxetine, fluvoxamine, or venlafaxine XR are first-line; routine benzodiazepine prescribing should be avoided.',
    diagnosticWorkup: [
      'Quantify fear and avoidance using the Liebowitz Social Anxiety Scale (LSAS)',
      'Distinguish generalized SAD from Performance-Only subtype (public speaking/performing)',
      'Rule out agoraphobia, autism spectrum traits, avoidant personality disorder, and body dysmorphic disorder',
      'Screen for secondary alcohol misuse ("self-medicating" social anticipation)'
    ],
    corePrinciples: [
      'Safety behaviors (avoiding eye contact, rehearsing every sentence, gripping objects) maintain social fear; CBT behavioral experiments systematically drop them.',
      'NICE CG159: Benzodiazepines, antipsychotics, and routine anticonvulsants are not first-line SAD therapies.',
      'Situational beta-blockers (propranolol) help somatic tremor/palpitations in performance-only anxiety, not generalized SAD.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: Individual Social Anxiety CBT and/or SSRI/SNRI',
        indication: 'Generalized Social Anxiety Disorder',
        recommendation: 'Clark & Wells / Heimberg individual CBT OR escitalopram, sertraline, paroxetine, or venlafaxine XR.',
        evidenceGrade: 'Strong Guideline Recommendation (NICE CG159 / CANMAT)',
        options: [
          {
            name: 'Social-Anxiety-Specific Individual CBT',
            classType: 'Structured Psychotherapy',
            dosageGuide: '14–16 individual sessions (60–90 min with video feedback and behavioral experiments)',
            clinicalNote: 'Superior long-term durability and lower relapse rate compared with pharmacotherapy discontinuation.'
          },
          {
            name: 'Escitalopram / Sertraline / Paroxetine',
            classType: 'SSRI',
            dosageGuide: 'Escitalopram: 10–20 mg/day; Sertraline: 50–200 mg/day; Paroxetine: 20–50 mg/day',
            clinicalNote: 'Allow 8–12 weeks for full response; continue 6–12 months after remission.'
          },
          {
            name: 'Venlafaxine XR',
            classType: 'SNRI',
            dosageGuide: '75–225 mg/day',
            clinicalNote: 'Strong first-line alternative especially with comorbid depression.'
          }
        ],
        durationBeforeSwitch: '8–12 Weeks',
        decisionPoints: [
          'For performance-only anxiety: single-dose propranolol 10–40 mg 30–60 min pre-event (if no asthma/bradycardia).'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Second-Line: Alternative SSRI/SNRI, Pregabalin, or MAOI',
        indication: 'Non-response to initial SSRI and CBT',
        recommendation: 'Switch SSRI/SNRI, combine CBT + SSRI, or consider pregabalin or moclobemide/phenelzine.',
        evidenceGrade: 'Second-Line Guideline Option (WFSBP / Specialist Review)',
        options: [
          {
            name: 'Pregabalin',
            classType: 'Alpha-2-Delta Ligand',
            dosageGuide: '300–600 mg/day (divided BID–TID)',
            clinicalNote: 'Supported by WFSBP guidelines at higher doses (≥450–600 mg/day); monitor sedation and misuse potential.'
          },
          {
            name: 'Moclobemide / Phenelzine (Refractory)',
            classType: 'MAOI',
            dosageGuide: 'Moclobemide: 300–600 mg/day; Phenelzine: 45–90 mg/day (specialist supervision)',
            clinicalNote: 'Phenelzine has high historical efficacy in severe refractory SAD but requires strict tyramine and drug-interaction precautions.'
          }
        ],
        durationBeforeSwitch: '6–8 Weeks',
        decisionPoints: [
          'Clonazepam is reserved strictly for refractory specialist review due to dependence liability.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Persistent severe social avoidance after ≥2 SSRI/SNRI trials and specialized exposure CBT.',
      nextSteps: [
        'Reassess for Avoidant Personality Disorder, Autism Spectrum, or concealed alcohol dependence.',
        'Combine specialized CBT behavioral experiments with optimized pharmacotherapy.'
      ]
    },
    specialPopulations: [
      {
        population: 'Children & Adolescents (NICE CG159)',
        recommendation: 'Individual or group CBT (with parent involvement) is first-line; routine pharmacotherapy is not recommended as initial care in youth.'
      }
    ],
    clinicalPearls: [
      'The realistic goal of SAD treatment is not eliminating every flutter of nervousness, but dropping safety behaviors so life expands.',
      'Early discontinuation of SSRIs within the first few months after response carries high relapse rates—maintain ≥6–12 months.'
    ]
  },
  {
    id: 'adhd-guideline',
    title: 'Adult & Pediatric ADHD Clinical Practice Guideline',
    shortTitle: 'ADHD Guideline',
    category: 'Nörogelişimsel',
    sourceReference: 'NICE NG87, CADDRA 4th Ed. & AAP ADHD Clinical Practice Guideline',
    lastUpdated: '2024 Update',
    evidenceCertainty: 'High (Stimulants for Core ADHD Symptoms)',
    recommendationStrength: 'Strong Recommendation (Preschool Parent Behavior Therapy / ≥6 yr Stimulant + Psychosocial)',
    regionalDifferences: 'Methylphenidate and atomoxetine are widely licensed in Turkey and Europe; lisdexamfetamine, mixed amphetamine salts, and viloxazine availability varies across countries. NICE NG87 emphasizes parent training before medication in mild-to-moderate pediatric ADHD.',
    executiveSummary:
      'ADHD is a lifespan neurodevelopmental condition. In preschool children (<6 years), evidence-based parent behavior management training is strictly first-line. In school-age youth (≥6 years) and adults, psychoeducation + environmental accommodations paired with stimulants (methylphenidate or amphetamines/lisdexamfetamine) yield the largest effect sizes (~0.8–1.0); atomoxetine, guanfacine XR, and viloxazine represent core non-stimulant options.',
    diagnosticWorkup: [
      'Developmental history across ≥2 settings (home + school teacher ratings in children; confirm onset <12 years in adults)',
      'Cardiovascular history & family history of sudden unexplained death, arrhythmia, or hypertrophic cardiomyopathy',
      'Baseline height, weight (pediatric growth charts), blood pressure, and heart rate',
      'Screen comorbidities: anxiety, depression, bipolar spectrum, learning disorders, tics, and substance use',
      'Baseline ECG is required only if personal/family cardiac history or abnormal cardiac exam is present'
    ],
    corePrinciples: [
      'Rule out untreated mania, active psychosis, and uncontrolled hypertension before initiating stimulants.',
      'Approximately 70% respond to the first stimulant class; switching to the alternative stimulant class lifts cumulative response to 85–90%.',
      'Appropriate stimulant treatment does not raise future substance use disorder risk; in active SUD, prioritize extended-release prodrugs (lisdexamfetamine) or non-stimulants.',
      'Monitor blood pressure, heart rate, and pediatric height/weight at every follow-up.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: Age-Specific Behavioral Therapy & Stimulant Monotherapy',
        indication: 'School-age (≥6 years), adolescent, or adult ADHD',
        recommendation: 'Psychoeducation/accommodations + methylphenidate (OROS/XR) or amphetamine/lisdexamfetamine.',
        evidenceGrade: 'Strong Guideline Recommendation (NICE NG87 / AAP)',
        options: [
          {
            name: 'Methylphenidate (IR / XR / OROS)',
            classType: 'CNS Stimulant (DAT/NET Inhibitor)',
            dosageGuide: 'Pediatric: 18–54 mg/day (OROS); Adult: 18–72 mg/day (per regional SmPC limits)',
            clinicalNote: 'Core first-line agent in Turkey/EU/US. Monitor appetite suppression, insomnia, and evening rebound.'
          },
          {
            name: 'Lisdexamfetamine',
            classType: 'Amphetamine Prodrug',
            dosageGuide: 'Start 30 mg QAM; Target 30–70 mg/day',
            clinicalNote: 'Prodrug conversion lowers parenteral/intranasal misuse liability and delivers 10–14h smooth coverage (availability varies by country).'
          },
          {
            name: 'Parent Behavior Training / Adult ADHD CBT',
            classType: 'Psychosocial Intervention',
            dosageGuide: 'First-line in <6 years; paired with medication across all older ages for executive skills',
            clinicalNote: 'Targets planning, time management, and organization deficits alongside pharmacotherapy.'
          }
        ],
        durationBeforeSwitch: '2–4 Weeks (weekly titration to optimal response)',
        decisionPoints: [
          'If methylphenidate fails or causes intolerable side effects, switch to amphetamine class (where available) or advance to non-stimulants.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Second-Line: Non-Stimulant Options (Atomoxetine, Guanfacine XR, Viloxazine)',
        indication: 'Stimulant non-response/intolerance, prominent tics/anxiety/insomnia, or diversion risk',
        recommendation: 'Atomoxetine, guanfacine XR, or viloxazine ER (where licensed).',
        evidenceGrade: 'Guideline Recommendation (Evidence-Based Non-Stimulants)',
        options: [
          {
            name: 'Atomoxetine',
            classType: 'Selective Norepinephrine Reuptake Inhibitor (NRI)',
            dosageGuide: 'Pediatric (<70 kg): 0.5 -> 1.2 mg/kg/day; Adult: 40 -> 80–100 mg/day',
            clinicalNote: '24h non-controlled coverage; takes 4–8 weeks for full benefit. Reduce dose with strong CYP2D6 inhibitors; monitor rare hepatotoxicity and youth suicidality.'
          },
          {
            name: 'Guanfacine XR / Clonidine ER',
            classType: 'Alpha-2 Adrenergic Agonist',
            dosageGuide: 'Guanfacine XR: start 1 mg/day, titrate weekly by 1 mg to 1–4 mg/day (weight-based max 7 mg)',
            clinicalNote: 'Helpful for comorbid tics, emotional impulsivity, and sleep latency. NEVER stop abruptly (rebound hypertension)—taper gradually.'
          },
          {
            name: 'Viloxazine ER',
            classType: 'Non-Stimulant SNRI/Modulator',
            dosageGuide: 'Adult: 200–600 mg/day (where available)',
            clinicalNote: 'POTENT CYP1A2 inhibitor! Markedly elevates melatonin, tizanidine, theophylline, and clozapine.'
          }
        ],
        durationBeforeSwitch: '6–8 weeks for atomoxetine; 2–4 weeks for guanfacine',
        decisionPoints: [
          'Stimulant + guanfacine XR combination can help partial responders with late-day impulsivity or emotional dysregulation.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Lack of functional improvement after trials of both stimulant classes and an adequate non-stimulant.',
      nextSteps: [
        'Re-evaluate differential diagnosis: sleep apnea/delayed sleep phase, hypothyroidism, iron deficiency, bipolar II, autism, or learning disability.',
        'Check adherence and acidic food/vitamin C timing (impairs amphetamine absorption).'
      ]
    },
    specialPopulations: [
      {
        population: 'Preschool Children (<6 Years — AAP)',
        recommendation: 'Parent-delivered behavioral therapy is strictly first-line; medication is reserved only for severe impairment unresponsive to behavioral intervention.'
      },
      {
        population: 'Adult ADHD with Anxiety/Depression',
        recommendation: 'Stabilize severe mood/manic episodes first; once stable, ADHD stimulants or atomoxetine can be introduced safely.'
      }
    ],
    clinicalPearls: [
      'Give methylphenidate right after breakfast and shift calorie intake to evening snacks to manage pediatric appetite suppression.',
      'Reassure families that controlled-release OROS methylphenidate and lisdexamfetamine have slow brain entry kinetics designed to minimize misuse potential.'
    ]
  }
];
