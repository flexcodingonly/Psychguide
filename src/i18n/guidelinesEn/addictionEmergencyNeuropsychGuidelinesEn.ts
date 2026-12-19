import { ClinicalGuideline } from '../../types';

export const ADDICTION_EMERGENCY_NEUROPSYCH_GUIDELINES_EN: ClinicalGuideline[] = [
  {
    id: 'benzodiazepine-tapering-guideline',
    title: 'Benzodiazepine Tapering Clinical Practice Guideline (ASAM 2025)',
    shortTitle: 'Benzodiazepine Tapering (ASAM 2025)',
    category: 'Bağımlılık & Toksikoloji',
    sourceReference: 'ASAM 2025 Joint Clinical Practice Guideline on Benzodiazepine Tapering',
    lastUpdated: '2025 (ASAM 2025 Joint Guideline)',
    evidenceCertainty: 'Moderate-High (Consensus on Gradual Individualized Tapering)',
    recommendationStrength: 'Strong Recommendation (Avoid Abrupt Discontinuation; Individualized 5%–10% Reductions)',
    regionalDifferences: 'Developed jointly by ASAM, APA, AAN, AGS, and ACMT, the 2025 guideline rejects rigid forced calendar tapers in favor of shared decision-making and symptom-guided pacing over months to years.',
    executiveSummary:
      'The 2025 ASAM Joint Clinical Practice Guideline mandates NEVER abruptly discontinuing long-term benzodiazepines (≥4 weeks or physical dependence) when risks outweigh benefits, due to life-threatening seizures, delirium, protracted withdrawal, and suicide risk. Typical starting taper pace is a 5%–10% dose reduction every 2–4 weeks, generally not exceeding 25% every 2 weeks, pausing or slowing whenever withdrawal emerges.',
    diagnosticWorkup: [
      'Document exact BZD/Z-drug dose, duration, diazepam-equivalent total daily dose, and co-prescribed opioids or alcohol',
      'Assess underlying anxiety, insomnia, trauma, and seizure history',
      'In older adults, screen for falls, cognitive impairment, driving safety, and polypharmacy',
      'Assess severity of substance use disorder vs. physiological dependence alone'
    ],
    corePrinciples: [
      '⚠️ NEVER STOP ABRUPTLY: Abrupt withdrawal after physical dependence risks seizures, psychosis, and severe protracted symptoms.',
      'Standard Initial Taper Pace (ASAM 2025): Reduce by 5%–10% of current dose every 2–4 weeks; typically NEVER exceed 25% every 2 weeks.',
      'End-of-Taper Sensitivity: As total dose falls, receptor-occupancy shifts widen proportionally—use smaller steps and longer intervals near the finish.',
      'Hold/Pause Rule: If distressing withdrawal emerges, pause the taper for several weeks with shared decision-making rather than forcing escalation.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Shared Decision-Making & Individualized Taper Schedule',
        indication: 'Chronic daily BZD use (≥4 weeks), especially in older adults or concurrent opioid users',
        recommendation: 'Establish patient-centered taper schedule; prioritize overdose mitigation (naloxone) if co-prescribed opioids.',
        evidenceGrade: 'ASAM 2025 Guideline Standard',
        options: [
          {
            name: 'Slow Direct Taper of Current Agent (5%–10% q2–4w)',
            classType: 'Outpatient Taper Strategy',
            dosageGuide: '5%–10% reduction of current dose every 2–4 weeks (cap <25% per 2 weeks)',
            clinicalNote: 'Preferred if the patient tolerates small tablet splits or liquid formulations without severe interdose withdrawal.'
          },
          {
            name: 'Individualized Diazepam Equivalent Transition (Selected Cases)',
            classType: 'Long-Acting BZD Switch',
            dosageGuide: 'Convert short-acting alprazolam/lorazepam to equivalent diazepam (caution in cirrhosis/elderly!)',
            clinicalNote: 'ASAM 2025 does NOT mandate universal diazepam switching; retain lorazepam in hepatic dysfunction or older adults when well-tolerated.'
          }
        ],
        durationBeforeSwitch: 'Months to 1+ Year based on duration and tolerability',
        decisionPoints: [
          'Consider inpatient medically supervised taper/stabilization for very high doses, pregnancy, or severe medical instability.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Withdrawal Management & Psychosocial Support',
        indication: 'Rebound anxiety, insomnia, or somatic withdrawal emerging during taper',
        recommendation: 'Pause taper + offer CBT / CBT-I (routine adjunctive anticonvulsants are not required outpatient).',
        evidenceGrade: 'ASAM 2025 Guideline',
        options: [
          {
            name: 'CBT / CBT-I & Behavioral Coaching',
            classType: 'Psychosocial Intervention',
            dosageGuide: 'Concurrent CBT significantly improves long-term BZD discontinuation success',
            clinicalNote: 'Helps reframe transient somatic withdrawal sensations rather than misattributing them to permanent relapse.'
          },
          {
            name: 'Adjuncts (Gabapentin / Carbamazepine — Selected Settings)',
            classType: 'Adjunctive Pharmacotherapy',
            dosageGuide: 'Not recommended routinely for outpatient tapering; may assist inpatient complex detoxification',
            clinicalNote: 'Co-prescribe naloxone whenever opioids are also present.'
          }
        ],
        durationBeforeSwitch: 'Hold until symptoms stabilize',
        decisionPoints: [
          'Short-term users (<2–4 weeks) tolerate faster tapers; >1-year users often require patient, micro-step pacing.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Repeated failure at low tail-end doses or protracted benzodiazepine-induced neurological dysfunction (BIND).',
      nextSteps: [
        'Use liquid formulations or precision compounding for 2%–5% monthly micro-tapers.',
        'For selected older adults, maintaining a stable reduced dose (harm reduction) may outweigh forced complete cessation.'
      ]
    },
    specialPopulations: [
      {
        population: 'Concurrent Opioid Exposure',
        recommendation: 'Opioids + BZDs multiply fatal respiratory depression! ASAM 2025 advises prioritizing gradual reduction of the higher-risk agent and supplying NALOXONE.'
      },
      {
        population: 'Pregnancy',
        recommendation: 'Avoid abrupt cessation (risks seizures and fetal stress); supervise gradual medical tapering carefully.'
      }
    ],
    clinicalPearls: [
      'Pushing punitive "taper completely or be discharged" ultimatums drives patients to illicit pressed pills contaminated with fentanyl.',
      'Rebound anxiety/insomnia typically peaks and subsides within 1–4 weeks, whereas true underlying relapse builds gradually.'
    ]
  },
  {
    id: 'opioid-use-disorder-guideline',
    title: 'Opioid Use Disorder (OUD) Clinical Practice Guideline',
    shortTitle: 'Opioid Use Disorder Guideline',
    category: 'Bağımlılık & Toksikoloji',
    sourceReference: 'ASAM National Practice Guideline for OUD (2020 Update), NICE TA114 & SAMHSA',
    lastUpdated: '2024 Update',
    evidenceCertainty: 'High (Mortality-Reducing First-Line Evidence for Buprenorphine & Methadone)',
    recommendationStrength: 'Strong Recommendation (Maintenance MOUD > Detoxification Alone)',
    regionalDifferences: 'In Turkey, buprenorphine/naloxone (Suboxone) and naltrexone in specialized AMATEM centers are the mainstays; methadone maintenance availability is restricted, whereas US/EU standards utilize buprenorphine (SL & monthly depot), methadone, and XR IM naltrexone.',
    executiveSummary:
      'Detoxification alone without ongoing Medications for Opioid Use Disorder (MOUD) is NOT recommended in OUD because rapid loss of tolerance creates extreme fatal overdose risk upon relapse. Evidence-based maintenance rests on Buprenorphine/Naloxone (partial mu-agonist—wait for COWS ≥8–12 or use micro-induction to avoid precipitated withdrawal), Methadone, or Extended-Release Naltrexone after full detoxification. Provide NALOXONE rescue training to all patients and families.',
    diagnosticWorkup: [
      'Time since last opioid, formulation (short-acting heroin/oxycodone vs. methadone/lipophilic fentanyl), and COWS score',
      'Urine drug screen, Hepatitis B/C, HIV, pregnancy testing, and baseline ECG (especially for methadone QTc)',
      'Screen co-occurring benzodiazepine, alcohol, or stimulant use (additive overdose risk)'
    ],
    corePrinciples: [
      '⚠️ DETOX ALONE KILLS: Tolerance drops within days after withdrawal; relapse at prior doses causes fatal overdose. Maintenance MOUD cuts all-cause mortality by ~50%.',
      'Precipitated Withdrawal Rule: Buprenorphine has ultra-high mu-receptor affinity as a partial agonist; giving it while a full agonist still occupies receptors (COWS <8) triggers severe precipitated withdrawal! Wait for COWS ≥8–12 in standard induction.',
      'Naloxone Rescue: Every patient with OUD and their household should hold intranasal or IM naloxone.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: Maintenance Medications for Opioid Use Disorder (MOUD)',
        indication: 'Moderate-to-severe Opioid Use Disorder',
        recommendation: 'Initiate Buprenorphine/Naloxone (SL or monthly depot) or Methadone (licensed clinics).',
        evidenceGrade: 'Mortality-Reducing Standard of Care (ASAM / NICE TA114)',
        options: [
          {
            name: 'Buprenorphine / Naloxone (Sublingual)',
            classType: 'Partial Mu-Opioid Agonist + Antagonist',
            dosageGuide: 'Wait for COWS ≥8–12 -> start 2–4 mg SL; Day 1 8–12 mg; Maintenance 8–24 mg/day (max 24 mg)',
            clinicalNote: 'Ceiling effect on respiratory depression gives a wide safety margin. Dissolve under tongue (do not swallow); naloxone deters IV injection.'
          },
          {
            name: 'Methadone (Licensed OTP Clinics)',
            classType: 'Full Mu-Opioid Agonist',
            dosageGuide: 'Start ≤20–30 mg/day (slow upward titration in weeks 1–2); Maintenance 60–120 mg/day',
            clinicalNote: 'High retention in severe dependence; requires strict QTc monitoring and early-phase overdose vigilance.'
          },
          {
            name: 'Extended-Release Naltrexone / Oral Naltrexone',
            classType: 'Full Mu-Opioid Antagonist',
            dosageGuide: '380 mg IM monthly (ONLY after ≥7–14 DAYS complete opioid abstinence!)',
            clinicalNote: 'Option for motivated patients declining agonist therapy; warn about precipitated withdrawal if non-abstinent and fatal overdose risk after stopping due to lost tolerance.'
          }
        ],
        durationBeforeSwitch: '1–3 days induction; indefinite maintenance',
        decisionPoints: [
          'For heavy fentanyl or methadone exposure where waiting for COWS is difficult, specialist low-dose (Bernese) micro-induction overlaps small buprenorphine doses before tapering the full agonist.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Continued injection opioid use or severe craving despite maximum buprenorphine/naloxone.',
      nextSteps: [
        'Optimize buprenorphine to 16–24 mg/day or transition to methadone maintenance.',
        'Integrate psychosocial support, housing, and comorbid depression/PTSD care (NEVER terminate MOUD solely because a patient misses counseling).'
      ]
    },
    specialPopulations: [
      {
        population: 'OUD in Pregnancy',
        recommendation: 'Detoxification during pregnancy is NOT recommended due to fetal stress and high relapse! Buprenorphine or methadone maintenance is standard of care; prepare pediatrics for Neonatal Opioid Withdrawal Syndrome (NOWS).'
      }
    ],
    clinicalPearls: [
      'When patients on buprenorphine need surgery/acute severe pain, coordinate multimodal analgesia and anesthesia rather than abruptly dropping MOUD.',
      'Naloxone wears off in 30–90 minutes—patients rescued from long-acting opioids or fentanyl can re-enter respiratory arrest; always call emergency services.'
    ]
  },
  {
    id: 'stimulant-use-disorder-guideline',
    title: 'Stimulant Use Disorder Clinical Practice Guideline',
    shortTitle: 'Stimulant Use Disorder Guideline',
    category: 'Bağımlılık & Toksikoloji',
    sourceReference: 'ASAM / AAAP Clinical Practice Guideline on Stimulant Use Disorder (2023–2024)',
    lastUpdated: '2024 (ASAM/AAAP 2023–2024 Guideline)',
    evidenceCertainty: 'High (Contingency Management) / Low-Moderate (Off-Label Pharmacotherapy)',
    recommendationStrength: 'Strong Recommendation (Contingency Management + CBT); Conditional Off-Label Medications',
    regionalDifferences: 'NO medication has FDA, EMA, or TITCK official approval for Cocaine or Methamphetamine/Amphetamine Use Disorder! All pharmacotherapies (naltrexone+bupropion ADAPT-2, mirtazapine, topiramate) are off-label.',
    executiveSummary:
      'There are currently NO officially approved medications for cocaine or methamphetamine use disorder; therefore, FIRST-LINE CARE IS CONTINGENCY MANAGEMENT (CM), Cognitive Behavioral Therapy (CBT), and Community Reinforcement Approach (CRA). In selected moderate-to-severe methamphetamine cases, off-label XR naltrexone + bupropion XL (ADAPT-2 RCT, NNT ~9) or mirtazapine may be offered with transparent counseling about modest effect sizes.',
    diagnosticWorkup: [
      'Cardiovascular exam: hypertension, chest pain, arrhythmias, cardiomyopathy (stimulant-induced vasospasm)',
      'Differentiate acute stimulant-induced psychosis from primary schizophrenia',
      'Assess severe post-binge depressive crash and acute suicide risk',
      'Screen HIV/HCV/HBV in injection use and counsel on fentanyl contamination of street stimulants (supply naloxone!)'
    ],
    corePrinciples: [
      'Contingency Management (immediate tangible or voucher reinforcement for confirmed negative urine screens) holds the strongest empirical evidence base in stimulant use disorder.',
      'Be explicit that no medication carries regulatory approval; treat acute stimulant agitation/psychosis with benzodiazepines ± antipsychotics.',
      'Provide naloxone harm-reduction education to all stimulant users due to pervasive street fentanyl contamination.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: Contingency Management (CM) & CBT / CRA',
        indication: 'Cocaine or Amphetamine/Methamphetamine Use Disorder',
        recommendation: 'Structured Contingency Management paired with CBT or Community Reinforcement Approach.',
        evidenceGrade: 'Strong Guideline Recommendation (ASAM / AAAP)',
        options: [
          {
            name: 'Contingency Management (CM)',
            classType: 'Behavioral Intervention',
            dosageGuide: '≥12 weeks of immediate reinforcement tied to verified negative toxicology/attendance',
            clinicalNote: 'Engages dopaminergic reward learning directly to boost retention and abstinence.'
          },
          {
            name: 'CBT + Motivational Interviewing / Matrix Model',
            classType: 'Structured Therapy',
            dosageGuide: 'Weekly individual/group sessions (trigger avoidance, craving management)',
            clinicalNote: 'Strengthens sustained relapse prevention alongside CM.'
          }
        ],
        durationBeforeSwitch: '12 Weeks',
        decisionPoints: [
          'In moderate-to-severe methamphetamine use disorder seeking adjuncts, transparently discuss off-label options.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Selected Off-Label Pharmacotherapy (Transparent Evidence Bounds)',
        indication: 'Moderate-to-severe stimulant use disorder alongside psychosocial care',
        recommendation: 'XR Naltrexone + Bupropion XL (ADAPT-2) or mirtazapine for methamphetamine; specialist evaluation for comorbid ADHD.',
        evidenceGrade: 'Conditional / Off-Label Option (Modest Effect Size — Unapproved)',
        options: [
          {
            name: 'XR Naltrexone + Bupropion XL (ADAPT-2 Regimen)',
            classType: 'Off-Label Combination',
            dosageGuide: 'XR Naltrexone 380 mg IM q3 weeks + Bupropion XL 450 mg/day',
            clinicalNote: 'Trivedi et al. (NEJM 2021) showed modest but significant superiority over placebo (13.6% vs. 2.5% weighted response). CONTRAINDICATED in seizure disorders and active opioid use!'
          },
          {
            name: 'Mirtazapine (Selected Methamphetamine Cases)',
            classType: 'NaSSA (Off-Label)',
            dosageGuide: '30 mg QHS',
            clinicalNote: 'Positive RCTs (Coffin et al.) demonstrated reduced methamphetamine use in MSM cohorts.'
          }
        ],
        durationBeforeSwitch: '6–12 Weeks (discontinue if no clinical benefit)',
        decisionPoints: [
          'If confirmed childhood-onset ADHD co-occurs, ASAM/AAAP 2023–2024 allows closely monitored long-acting stimulant therapy.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Ongoing heavy use or recurrent stimulant psychosis despite psychosocial support.',
      nextSteps: [
        'Use brief atypical antipsychotics and inpatient stabilization for recurrent substance-induced psychosis.',
        'Intensify harm reduction (naloxone, infectious disease screening) and social/housing support.'
      ]
    },
    specialPopulations: [
      {
        population: 'Acute Stimulant Intoxication & Psychosis',
        recommendation: 'Benzodiazepines (lorazepam/diazepam) are first-line for agitation, hypertension, and seizure prevention; add a low-dose antipsychotic if persistent psychosis/hallucinations remain.'
      }
    ],
    clinicalPearls: [
      'Do not rely on disulfiram routinely for cocaine use disorder due to hepatotoxicity and alcohol interaction risks.',
      'Paranoia and hallucinations resolving within 1–2 weeks of stimulant abstinence point to substance-induced psychosis rather than schizophrenia.'
    ]
  },
  {
    id: 'tobacco-use-disorder-guideline',
    title: 'Tobacco Use Disorder & Smoking Cessation CYP1A2 Safety Guideline',
    shortTitle: 'Tobacco Cessation & CYP1A2',
    category: 'Bağımlılık & Toksikoloji',
    sourceReference: 'NICE NG209, USPSTF, ATS Guideline & Maudsley CYP1A2 Safety',
    lastUpdated: '2024 Update',
    evidenceCertainty: 'High (Strong Guideline Evidence for Varenicline, Combination NRT & Cytisine)',
    recommendationStrength: 'Strong Recommendation (Varenicline or Combination NRT + Behavioral Support)',
    regionalDifferences: 'Following the EAGLES trial, FDA and EMA removed neuropsychiatric boxed warnings on varenicline, affirming safe first-line use even in psychiatric patients; cytisine is an effective licensed option in Turkey/Europe.',
    executiveSummary:
      'First-line tobacco cessation treatments delivering the highest quit rates are Varenicline or Combination Nicotine Replacement Therapy (NRT patch + fast-acting gum/lozenge) paired with behavioral support; Bupropion SR and Cytisine are also evidence-based. PSYCHIATRIC SAFETY ALERT: Polycyclic aromatic hydrocarbons in tobacco SMOKE (NOT nicotine!) potently induce CYP1A2—when a patient on CLOZAPINE or OLANZAPINE quits smoking (even while wearing NRT patches!), serum levels can jump 50–100% within days, risking fatal toxicity!',
    diagnosticWorkup: [
      'Assess cigarettes/day, time to first morning cigarette (Fagerström test), and prior quit attempts',
      '⚠️ Audit CYP1A2 psychiatric substrates IMMEDIATELY: CLOZAPINE, OLANZAPINE, haloperidol, duloxetine, fluvoxamine',
      'Screen seizure history (prior to bupropion), cardiovascular status, and pregnancy'
    ],
    corePrinciples: [
      '⚠️ SMOKING CESSATION = CYP1A2 DE-INDUCTION EMERGENCY: Because smoke hydrocarbons (not nicotine) induce CYP1A2, NRT patches do NOT prevent clozapine/olanzapine surges when smoking stops! Check levels and proactively cut clozapine dose by 25–50% with close sedation/neurotoxicity monitoring.',
      'In EAGLES (N=8,144), varenicline showed no excess neuropsychiatric adverse events over placebo in stable psychiatric cohorts and outperformed NRT, bupropion, and placebo.',
      'Combination NRT (long-acting patch + prn gum/lozenge/spray) substantially outperforms single-form NRT and approaches varenicline efficacy.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: Varenicline, Combination NRT, or Cytisine + Behavioral Support',
        indication: 'All adults smoking tobacco ready to quit or reduce to quit',
        recommendation: 'Offer varenicline, combination NRT, or cytisine alongside brief structured counseling.',
        evidenceGrade: 'Strong Guideline Recommendation (ATS / NICE NG209)',
        options: [
          {
            name: 'Varenicline',
            classType: 'Alpha-4 Beta-2 Nicotinic Partial Agonist',
            dosageGuide: 'Days 1–3: 0.5 mg QAM; Days 4–7: 0.5 mg BID; Day 8–Week 12: 1 mg BID (with food/full glass of water)',
            clinicalNote: 'Highest single-agent quit rate. Take after food to minimize nausea; monitor vivid dreams.'
          },
          {
            name: 'Combination NRT (Patch + Rapid Gum/Lozenge)',
            classType: 'Nicotine Agonist',
            dosageGuide: '21 mg/24h (or 14 mg) patch + 2–4 mg gum/lozenge PRN cravings for 8–12 weeks',
            clinicalNote: 'Excellent safety in psychiatric populations; does NOT sustain smoke-induced CYP1A2 induction!'
          },
          {
            name: 'Bupropion SR or Cytisine',
            classType: 'NDRI / Alpha-4 Beta-2 Partial Agonist',
            dosageGuide: 'Bupropion SR: 150 mg × 3d -> 150 mg BID (7–12 wks); Cytisine: standard 25-day tapering regimen (available in TR/EU)',
            clinicalNote: 'Bupropion mitigates post-quit weight gain (CONTRAINDICATED in seizures/eating disorders). Cytisine is cost-effective and rapid.'
          }
        ],
        durationBeforeSwitch: '12 Weeks (varenicline may be extended another 12 weeks to prevent relapse)',
        decisionPoints: [
          'For patients on clozapine or olanzapine, arrange baseline/day-5–7 serum level monitoring and pre-emptive dose adjustment before quit day.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Relapse or severe craving despite standard single-course pharmacotherapy.',
      nextSteps: [
        'Treat relapse non-judgmentally—successful quitting typically requires multiple attempts.',
        'Consider varenicline + NRT patch combination or extending varenicline to 24 weeks.'
      ]
    },
    specialPopulations: [
      {
        population: 'Schizophrenia / Patients on Clozapine',
        recommendation: 'Varenicline and combination NRT are safe and effective; mandatory proactive clozapine dose reduction and therapeutic drug monitoring within days of smoking cessation prevent severe sedation, seizures, myoclonus, and ileus.'
      },
      {
        population: 'Pregnancy',
        recommendation: 'Behavioral support is first-line; for pregnant smokers unable to quit, intermittent/rapid-acting NRT (or supervised patch) is safer than continued cigarette smoke.'
      }
    ],
    clinicalPearls: [
      'Correct the dangerous myth: "He switched to nicotine patches, so his clozapine dose stays the same"—WRONG! Smoke cessation spikes clozapine regardless of NRT.',
      'Unreported smoking cessation is a classic preventable cause of emergency clozapine intoxication.'
    ]
  },
  {
    id: 'perinatal-depression-guideline',
    title: 'Perinatal Depression Clinical Practice Guideline (ACOG No. 5 / NICE)',
    shortTitle: 'Perinatal Depression (ACOG No.5)',
    category: 'Özel Popülasyonlar',
    sourceReference: 'ACOG Clinical Practice Guideline No. 5 (2023), NICE CG192 & LactMed',
    lastUpdated: '2025 (Includes Zuranolone FDA/EMA/MHRA Approvals)',
    evidenceCertainty: 'High (Multiple RCTs for CBT/IPT, Sertraline & Postpartum Zuranolone)',
    recommendationStrength: 'Strong Recommendation (Psychotherapy; SSRI or Selected PPD Zuranolone for Moderate-Severe)',
    regionalDifferences: 'ACOG CPG No. 5 (2023) favors sertraline/escitalopram for newly initiated pregnancy pharmacotherapy; 14-day oral zuranolone is FDA (2023), MHRA, and EC/EMA (2025) approved for PPD (limited availability in Turkey); IV brexanolone was withdrawn from the US market in Jan 2025.',
    executiveSummary:
      'Untreated perinatal depression carries major maternal, obstetric, and infant-attachment risks ("stopping all meds for the baby" is frequently harmful). For mild-to-moderate illness, CBT or Interpersonal Psychotherapy (IPT) is first-line. For moderate-to-severe illness, continue an effective preconception antidepressant or start sertraline/escitalopram (sertraline preferred in lactation due to minimal milk transfer); for severe postpartum depression (PPD), 14-day oral zuranolone offers rapid remission where licensed.',
    diagnosticWorkup: [
      'Routine Edinburgh Postnatal Depression Scale (EPDS) screening in pregnancy and postpartum',
      '⚠️ MANDATORY EXCLUSION OF BIPOLAR SPECTRUM & POSTPARTUM PSYCHOSIS (prior hypomania/mania, family history, intrusive harm vs. delusional beliefs)',
      'Check CBC, ferritin, TSH/free T4, B12, and vitamin D (postpartum thyroiditis is a common mimic!)'
    ],
    corePrinciples: [
      'Avoid reflexive abrupt SSRI cessation on a positive pregnancy test—relapse rates reach 50–70%!',
      'Compare untreated maternal depression risks against modest medication risks—not "drug vs. zero risk."',
      'Prefer sertraline or escitalopram for new initiations; paroxetine is avoided first-line due to first-trimester cardiovascular malformation signals.',
      'Zuranolone 50 mg evening with fat-containing meal × 14 days requires a strict 12-hour driving restriction and contraception counseling (very low RID <1% in milk).'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Mild-to-Moderate: Perinatal CBT or Interpersonal Therapy (IPT)',
        indication: 'Mild-to-moderate antenatal or postpartum depression',
        recommendation: 'Initiate structured perinatal CBT or IPT.',
        evidenceGrade: 'Strong Guideline Recommendation (ACOG No. 5 & NICE CG192)',
        options: [
          {
            name: 'Perinatal IPT / CBT',
            classType: 'Psychotherapy',
            dosageGuide: '8–16 structured sessions (role transition, partner/social support, sleep protection)',
            clinicalNote: 'Effective without fetal/neonatal drug exposure; combine with pharmacotherapy in severe cases.'
          }
        ],
        durationBeforeSwitch: '4–6 Weeks',
        decisionPoints: [
          'Advance to Step 2 for moderate-to-severe illness, suicidality, or therapy non-response.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Moderate-to-Severe: SSRI (Sertraline/Escitalopram) or Zuranolone (PPD)',
        indication: 'Moderate-to-severe perinatal depression (bipolarity excluded!)',
        recommendation: 'Sertraline or escitalopram during pregnancy/lactation; 14-day oral zuranolone in severe PPD where available.',
        evidenceGrade: 'Guideline Recommendation / RCT Evidence (ACOG No. 5 / SKYLARK & ROBIN RCTs)',
        options: [
          {
            name: 'Sertraline',
            classType: 'SSRI (LactMed First-Choice)',
            dosageGuide: 'Start 25–50 mg; Target 50–150 mg/day (may require 3rd-trimester dose adjustment for expanded distribution)',
            clinicalNote: 'Lowest breast-milk transfer (RID typically <0.5–2%) and usually undetectable infant serum levels.'
          },
          {
            name: 'Escitalopram / Citalopram',
            classType: 'SSRI',
            dosageGuide: 'Escitalopram 10–20 mg/day',
            clinicalNote: 'Co-recommended first-line in ACOG CPG No. 5 for new pregnancy initiation.'
          },
          {
            name: 'Zuranolone (Where Licensed for PPD)',
            classType: 'Neuroactive Steroid GABA-A PAM',
            dosageGuide: '50 mg QHS with fat-containing food × 14 days (40 mg if sedated; 30 mg with strong CYP3A4 inh / mod-severe renal / severe hepatic)',
            clinicalNote: 'SKYLARK (Deligiannidis 2023) showed rapid HAM-D improvement by Day 3 and Day 15. Mandatory 12h driving warning.'
          }
        ],
        durationBeforeSwitch: 'SSRI 4–6 weeks; Zuranolone assessed by Day 15',
        decisionPoints: [
          'Patients with recurrent/chronic MDD responding to 14-day zuranolone still warrant long-term maintenance strategy review.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Refractory severe depression, nutritional refusal, or imminent suicide risk.',
      nextSteps: [
        'Re-screen for occult Bipolar II depression or emerging Postpartum Psychosis!',
        'Electroconvulsive Therapy (ECT) with obstetric/fetal monitoring is safe and life-saving in severe refractory pregnancy depression.'
      ]
    },
    specialPopulations: [
      {
        population: 'Poor Neonatal Adaptation Syndrome (PNAS)',
        recommendation: '~20–30% of 3rd-trimester SSRI-exposed neonates exhibit mild transient jitteriness/irritability; do NOT stop SSRIs pre-delivery solely to prevent PNAS as postpartum maternal relapse risk is severe.'
      }
    ],
    clinicalPearls: [
      'Educate families that untreated maternal depression increases preterm birth, low birth weight, and impaired bonding.',
      'Differentiate ego-dystonic intrusive harm thoughts (PPD/OCD—distressed mother with full insight) from ego-syntonic postpartum psychosis delusions!'
    ]
  },
  {
    id: 'postpartum-psychosis-guideline',
    title: 'Postpartum Psychosis Emergency Management Guideline',
    shortTitle: 'Postpartum Psychosis (EMERGENCY)',
    category: 'Acil Psikiyatri & Kriz',
    sourceReference: 'NICE CG192, ACOG CPG No. 5 (2023), Bergink et al. & Maudsley',
    lastUpdated: '2024 Update',
    evidenceCertainty: 'Moderate-High (Prospective Clinical Algorithms)',
    recommendationStrength: 'Strong Recommendation (Immediate Admission + Antipsychotic + Lithium / Urgent ECT)',
    regionalDifferences: 'Mother-Baby Psychiatric Units (MBUs) are prioritized where available (NICE CG192/Europe); elsewhere, ensure continuous supervised infant safety while admitting the mother immediately.',
    executiveSummary:
      'Postpartum Psychosis (PPP) typically erupts abruptly within 2–4 weeks after delivery (often days 3–14) and constitutes a LIFE-THREATENING PSYCHIATRIC EMERGENCY carrying suicide and infanticide risk. Strongly linked to Bipolar Spectrum illness, PPP mandates IMMEDIATE INPATIENT ADMISSION, maternal-infant safety protection, urgent medical/autoimmune workup, and rapid initiation of ANTIPSYCHOTIC + LITHIUM or urgent ECT.',
    diagnosticWorkup: [
      'Urgent organic rule-out: CBC, CRP/procalcitonin (puerperal sepsis!), electrolytes, TSH/fT4/thyroid antibodies, urinalysis/culture, LFTs/renal panel',
      'Consider Brain MRI, EEG, and anti-NMDAR encephalitis / cerebral venous sinus thrombosis screen (postpartum hypercoagulability!)',
      'Immediately terminate unsupervised time alone with the infant and verify infant physical safety'
    ],
    corePrinciples: [
      '⚠️ ANTIDEPRESSANT MONOTHERAPY OR WATCHFUL WAITING CAN BE FATAL: PPP fluctuates rapidly into delirium-like confusion, mood lability, and delusional behavior within hours.',
      '~50% have prior bipolar illness; the remaining ~50% present de novo postpartum—treat with long-term bipolar follow-up.',
      'ECT produces remarkably rapid remission when catatonia, refusal of fluids, or suicide/infanticide delusions occur.',
      'Lithium is the gold-standard maintenance/preventive agent; because breast-milk transfer is high (~30–50%), monitor infant closely or use formula feeding during acute stabilization.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Emergency Safety, Organic Rule-Out & Antipsychotic + Benzodiazepine',
        indication: 'Acute postpartum psychosis, profound insomnia, perplexity/confusion, mania, or delusions',
        recommendation: 'Immediate psychiatric admission + 2nd-generation antipsychotic (olanzapine/risperidone) or haloperidol + short-term lorazepam for sleep restoration.',
        evidenceGrade: 'Clinical Consensus Protocol (Bergink et al. Standard Care)',
        options: [
          {
            name: 'Olanzapine / Risperidone / Haloperidol',
            classType: 'Antipsychotic',
            dosageGuide: 'Olanzapine: 10–20 mg/day; Risperidone: 2–6 mg/day; Haloperidol: 2.5–10 mg/day',
            clinicalNote: 'Suppresses acute agitation, mania, and psychosis rapidly.'
          },
          {
            name: 'Lorazepam (Sleep Restoration & Acute Agitation)',
            classType: 'Benzodiazepine',
            dosageGuide: '1–2 mg PRN short-term in the first several days',
            clinicalNote: 'Restoring sleep quickly dampens severe psychotic/manic escalation.'
          }
        ],
        durationBeforeSwitch: 'Monitor over hours to 3 days; promptly advance to Lithium',
        decisionPoints: [
          'If partial/incomplete response by days 2–4 or clear bipolar features exist, add Step 2 Lithium.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Lithium Addition or Urgent Electroconvulsive Therapy (ECT)',
        indication: 'Incomplete antipsychotic response, prominent bipolar/mixed state, catatonia, or severe risk',
        recommendation: 'Add lithium (acute target 0.8–1.0 mEq/L) or initiate urgent ECT.',
        evidenceGrade: 'Clinical Remission & Prevention Protocol (Bergink AJP 2015 / NICE CG192)',
        options: [
          {
            name: 'Lithium Carbonate',
            classType: 'Mood Stabilizer',
            dosageGuide: 'Start 600–900 mg/day -> Acute serum target 0.8–1.0 mEq/L; Maintenance 0.6–0.8 mEq/L',
            clinicalNote: 'Strongest relapse-prevention efficacy. Coordinate infant feeding/monitoring closely if lactating.'
          },
          {
            name: 'Electroconvulsive Therapy (ECT)',
            classType: 'Urgent Somatic Therapy',
            dosageGuide: '2–3 sessions/week (urgent initiation for catatonia or high risk)',
            clinicalNote: 'Postpartum psychosis responds exceptionally rapidly and completely to ECT.'
          }
        ],
        durationBeforeSwitch: 'ECT response within 1–2 weeks; continue Lithium + AP maintenance ≥6–9 months',
        decisionPoints: [
          'Subsequent pregnancies in women with Bipolar I or prior PPP carry >30–50% postpartum relapse risk—plan immediate postpartum prophylaxis!'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Persistent severe psychosis or catatonia despite antipsychotic + lithium.',
      nextSteps: [
        'Initiate ECT without delay.',
        'Re-evaluate anti-NMDAR encephalitis, steroid psychosis, or autoimmune thyroid encephalopathy.'
      ]
    },
    specialPopulations: [
      {
        population: 'Prophylaxis in Known Bipolar I Pregnancies',
        recommendation: 'Starting prophylactic lithium or antipsychotic immediately within 24–48h of delivery (or maintaining through pregnancy) dramatically cuts postpartum relapse.'
      }
    ],
    clinicalPearls: [
      'PPP symptoms wax and wane lucidly across hours—NEVER discharge a patient home after one lucid morning interview!',
      'Any delusion involving the infant ("the baby is evil" or "I must save the baby by ending our lives") mandates immediate protective intervention.'
    ]
  },
  {
    id: 'catatonia-guideline',
    title: 'Catatonia Diagnosis & Emergency Treatment Guideline (BAP 2023)',
    shortTitle: 'Catatonia Guideline (BAP 2023)',
    category: 'Acil Psikiyatri & Kriz',
    sourceReference: 'British Association for Psychopharmacology (BAP) 2023 Consensus Guidelines (Rogers et al., J Psychopharmacol 2023)',
    lastUpdated: '2024 (BAP 2023 Update)',
    evidenceCertainty: 'Moderate-High (Consistent High Response to Lorazepam & ECT)',
    recommendationStrength: 'Strong Recommendation (Lorazepam Challenge/Titration; Urgent ECT in Malignant Catatonia)',
    regionalDifferences: 'BAP 2023 highlights that >20% of catatonia cases stem from general medical/autoimmune etiologies (e.g., anti-NMDAR encephalitis) and mandates withholding potent D2-blocking antipsychotics to prevent malignant transformation/NMS.',
    executiveSummary:
      'Catatonia is a potentially fatal neuropsychiatric syndrome occurring across mood disorders (most commonly), autism spectrum, schizophrenia, and medical/autoimmune disorders (anti-NMDAR encephalitis). Quantify signs with the Bush-Francis Catatonia Rating Scale (BFCRS). First-line treatment is a LORAZEPAM challenge (1–2 mg IV/IM/PO) followed by divided high-dose lorazepam titration; for benzodiazepine failure or Malignant Catatonia (fever, autonomic instability, high CK), URGENT BILATERAL ECT is life-saving.',
    diagnosticWorkup: [
      'Baseline and post-lorazepam scoring with Bush-Francis Catatonia Rating Scale (BFCRS)',
      'Vital signs (fever, tachycardia, labile BP -> red flags for Malignant Catatonia / NMS!)',
      'Labs: CK, CBC, BMP/electrolytes (dehydration, hypernatremia!), leukocytosis, serum iron (low iron predisposes to malignant catatonia/NMS)',
      'Medical/autoimmune workup: Anti-NMDA receptor antibodies, Brain MRI, EEG (exclude non-convulsive status epilepticus!)',
      'Complication prophylaxis: LMWH for DVT/PE prevention, hydration, pressure-injury & aspiration care'
    ],
    corePrinciples: [
      '⚠️ AVOID POTENT D2-BLOCKING ANTIPSYCHOTICS (BAP 2023): Haloperidol and high-potency antipsychotics can precipitate Malignant Catatonia / NMS! Stop offending antipsychotics immediately.',
      'Lorazepam Challenge Test: 1–2 mg IV/IM (or 2 mg PO) yields ≥50% BFCRS improvement within 5–30 minutes in most responders (a negative challenge never rules out catatonia).',
      'Catatonic patients tolerate surprisingly high lorazepam doses (6–16+ mg/day) with motor resolution rather than sedation.',
      'In Malignant Catatonia (hyperthermia + autonomic storm + rigidity/stupor), escalate IMMEDIATELY to URGENT BILATERAL ECT.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'First-Line: Lorazepam Challenge, High-Dose Titration & Etiology Search',
        indication: 'DSM-5-TR / BFCRS catatonia (stupor, mutism, posturing, waxy flexibility, negativism, or catatonic excitement)',
        recommendation: 'Stop D2 blockers; give lorazepam 1–2 mg IV/IM test and titrate to 6–16 mg/day divided.',
        evidenceGrade: 'Guideline Consensus Standard (BAP 2023)',
        options: [
          {
            name: 'Lorazepam (Challenge & Titration)',
            classType: 'Benzodiazepine (GABA-A PAM)',
            dosageGuide: 'Test: 1–2 mg IV/IM/PO; Titrate 1–2 mg TID–QID (up to 8–16+ mg/day under specialist supervision)',
            clinicalNote: 'Resolves acute catatonia in ~70–80% of cases. Continue maintenance until the underlying mood/psychotic/medical cause stabilizes to prevent abrupt relapse.'
          },
          {
            name: 'DVT Prophylaxis & Hydration',
            classType: 'Medical Protection',
            dosageGuide: 'LMWH thromboprophylaxis, IV fluids, electrolyte monitoring',
            clinicalNote: 'Pulmonary embolism is a major preventable cause of death in immobilized catatonic patients!'
          }
        ],
        durationBeforeSwitch: 'Test 5–30 min; titration 24–72h (immediate ECT if malignant signs appear!)',
        decisionPoints: [
          'If inadequate response by 48–72h OR any fever/autonomic instability emerges, move immediately to Step 2 URGENT ECT.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Second-Line (First-Line if Malignant): Urgent ECT & Amantadine',
        indication: 'Lorazepam-refractory catatonia, malignant catatonia, or life-threatening fluid/food refusal',
        recommendation: 'Bilateral Electroconvulsive Therapy (ECT); NMDA antagonist (amantadine/memantine) while awaiting ECT.',
        evidenceGrade: 'Strong Guideline Recommendation (BAP 2023)',
        options: [
          {
            name: 'Electroconvulsive Therapy (Preferably Bilateral)',
            classType: 'Urgent Neuromodulation',
            dosageGuide: 'Daily sessions initially in malignant catatonia, then 3× weekly',
            clinicalNote: 'Delivers 80–90%+ remission rates. Coordinate lorazepam timing/flumazenil with anesthesia if needed for adequate seizure quality.'
          },
          {
            name: 'Amantadine / Memantine (Adjunctive Option)',
            classType: 'NMDA Antagonist / Dopaminergic',
            dosageGuide: 'Amantadine: 100 mg BID (max 400 mg/day); Memantine: 5–20 mg/day',
            clinicalNote: 'Listed by BAP 2023 as an adjunct/bridge when lorazepam is insufficient or ECT delayed (renal dosing).'
          }
        ],
        durationBeforeSwitch: 'Clinical opening typically within 2–4 ECT sessions',
        decisionPoints: [
          'If underlying schizophrenia requires an antipsychotic after catatonia clears, reintroduce a low-D2 agent (clozapine, quetiapine, or aripiprazole) cautiously.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Incomplete response to lorazepam and initial ECT.',
      nextSteps: [
        'Re-investigate anti-NMDA receptor or autoimmune encephalitis (requires steroids/IVIG/plasmapheresis!).',
        'Adjust ECT electrode placement/stimulus and anesthesia management.'
      ]
    },
    specialPopulations: [
      {
        population: 'Autism Spectrum Disorder (ASD) Catatonia',
        recommendation: 'Often presents gradually with progressive freezing/speech loss in adolescents/young adults; lorazepam and ECT remain core treatments.'
      },
      {
        population: 'Catatonia in Pregnancy',
        recommendation: 'Carries high maternal thrombosis and fetal hypoxia risk; ECT with obstetric monitoring is safe and effective.'
      }
    ],
    clinicalPearls: [
      'Injecting IM haloperidol into a mute, rigid patient presumed to have schizophrenia can trigger Malignant Catatonia within hours!',
      'Anti-NMDAR encephalitis famously presents in young women with psychiatric symptoms + catatonia and extreme sensitivity to antipsychotic-induced NMS.'
    ]
  },
  {
    id: 'dementia-bpsd-guideline',
    title: 'Dementia & Behavioral/Psychological Symptoms (BPSD) Guideline',
    shortTitle: 'Dementia & BPSD Guideline',
    category: 'Özel Popülasyonlar',
    sourceReference: 'NICE NG97, APA Antipsychotic Use in Dementia Guideline & FDA/EMA Anti-Amyloid Labels',
    lastUpdated: '2025 (Includes Lecanemab / Donanemab APOE4 & ARIA Updates)',
    evidenceCertainty: 'High (Non-Pharmacologic DICE/HELP & Antipsychotic Mortality Risk)',
    recommendationStrength: 'Strong Recommendation (Non-Pharm First; Strict Short-Term BPSD Risperidone / Lewy Body Ban)',
    regionalDifferences: 'Lecanemab and donanemab are FDA-approved in early AD; however, EMA and MHRA (2025) restrict both strictly to APOE4 non-carriers or heterozygotes (0 or 1 copy—excluding homozygotes) due to ARIA edema/hemorrhage risk. Cholinesterase inhibitors and memantine remain cognitive standards in Turkey.',
    executiveSummary:
      'For Behavioral and Psychological Symptoms of Dementia (BPSD—agitation, wandering, delusions), FIRST-LINE INTERVENTION IS ALWAYS NON-PHARMACOLOGIC (DICE approach: detect pain, infection, constipation, sensory loss, and optimize caregiver environment). All antipsychotics carry a BOXED WARNING FOR INCREASED MORTALITY AND STROKE in dementia-related psychosis; reserve low-dose short-term antipsychotics (6–12 week taper plan) solely for severe dangerous aggression or distress after non-pharmacologic failure. High-potency antipsychotics (haloperidol/risperidone) are CONTRAINDICATED in Lewy Body Dementia!',
    diagnosticWorkup: [
      'Exclude reversible cognitive causes: B12, folate, TSH, hepatic/renal panel, electrolytes, Brain MRI',
      'Rule out delirium driving acute agitation: UTI, occult pain, fecal impaction, urinary retention, or new anticholinergic drugs!',
      'Subtyping: Alzheimer vs. Vascular vs. Frontotemporal (FTD) vs. Dementia with Lewy Bodies (DLB—visual hallucinations + fluctuating cognition + RBD + severe neuroleptic sensitivity)',
      'For early MCI/mild AD anti-amyloid eligibility: amyloid PET/CSF confirmation, APOE genotyping (for FDA pre-treatment ARIA counseling or EMA/MHRA 0–1 allele restriction), and baseline Brain MRI'
    ],
    corePrinciples: [
      '⚠️ ANTIPSYCHOTIC BOXED WARNING (FDA/EMA/NICE NG97): Both typical and atypical antipsychotics raise all-cause mortality (~1.6–1.7×) and stroke risk in dementia.',
      '⚠️ CRITICAL LEWY BODY / PARKINSON BAN: Haloperidol or risperidone in DLB triggers catastrophic akinesia, rigidity, autonomic collapse, and NMS—use only low-dose quetiapine, pimavanserin (PD psychosis where licensed), or clozapine if unavoidable.',
      'For cognition: AChE inhibitors (donepezil, rivastigmine, galantamine) in mild-moderate AD/DLB and memantine in moderate-severe AD; AChEIs are ineffective and may worsen agitation in FTD.',
      'Anti-amyloid monoclonals (lecanemab, donanemab) do not reverse or halt dementia, yielding modest trial-specific slowing on primary endpoints without generalizing relative percentages across distinct scales/cohorts; FDA recommends pre-treatment APOE4 counseling (and per Aug 28, 2025 update requires lecanemab MRIs before infusions 3, 5, 7, and 14), whereas EMA/MHRA strictly exclude APOE4 homozygotes.'
    ],
    algorithmSteps: [
      {
        stepNumber: 1,
        stepTitle: 'Cognitive Standard Care & Non-Pharmacologic DICE Protocol for BPSD',
        indication: 'Mild-to-severe dementia and BPSD',
        recommendation: 'Treat medical triggers (pain/UTI/delirium) + structured DICE caregiver/environmental care + ChEI/Memantine for AD/DLB.',
        evidenceGrade: 'Strong Guideline Recommendation (NICE NG97 & APA)',
        options: [
          {
            name: 'Donepezil / Rivastigmine / Galantamine (± Memantine)',
            classType: 'Cholinesterase Inhibitor / NMDA Antagonist',
            dosageGuide: 'Donepezil 5–10 mg; Rivastigmine 4.6–9.5 mg patch; Memantin 20 mg/day',
            clinicalNote: 'Supports cognition and can reduce visual hallucinations and apathy in DLB and AD. Check for bradycardia/AV block.'
          },
          {
            name: 'DICE Behavioral Protocol (Describe-Investigate-Create-Evaluate)',
            classType: 'Non-Pharmacologic BPSD Management',
            dosageGuide: 'Structured caregiver training, lighting/noise pacing, music, pain relief',
            clinicalNote: 'Safely reduces agitation without antipsychotic cerebrovascular mortality.'
          }
        ],
        durationBeforeSwitch: 'Immediate medical rule-out; 2–4 weeks behavioral trial',
        decisionPoints: [
          'Only if dangerous aggression or severe psychotic distress persists despite DICE should Step 2 short-term pharmacotherapy be considered.'
        ]
      },
      {
        stepNumber: 2,
        stepTitle: 'Time-Limited Pharmacotherapy for Severe BPSD (Non-DLB)',
        indication: 'Dangerous aggression or severe distressing psychosis refractory to non-pharmacologic care',
        recommendation: 'After documented mortality-risk discussion, use lowest-dose risperidone (or brexpiprazole where FDA-licensed) with a 6–12 week taper plan.',
        evidenceGrade: 'Strict Conditional Guideline Option (NICE NG97 / APA)',
        options: [
          {
            name: 'Risperidone (Non-DLB Severe Aggression)',
            classType: 'Atypical Antipsychotic',
            dosageGuide: 'Start 0.25 mg/day -> Target 0.5–1 mg/day (rarely >1.5 mg; review/taper within 6–12 weeks)',
            clinicalNote: 'Licensed in many countries specifically for ≤6 weeks in severe persistent AD aggression. Document family risk–benefit discussion.'
          },
          {
            name: 'Citalopram / Sertraline (BPSD Agitation/Depression)',
            classType: 'SSRI',
            dosageGuide: 'Citalopram: ≤20 mg/day (older-adult QTc ceiling!); Sertraline: 25–100 mg/day',
            clinicalNote: 'CitAD demonstrated reduced AD agitation on citalopram, but strict 20 mg/day limit applies in older adults due to QTc/cognitive effects.'
          },
          {
            name: 'Quetiapine (STRICTLY When Required in DLB / PD Psychosis)',
            classType: 'Low-D2-Affinity Antipsychotic',
            dosageGuide: 'Start 12.5 mg QHS; 25–75 mg/day (or pimavanserin 34 mg in PD psychosis where available)',
            clinicalNote: 'Risperidone/haloperidol are BANNED in DLB/PD psychosis; monitor orthostasis.'
          }
        ],
        durationBeforeSwitch: 'Attempt deprescribing taper every 4–6 weeks',
        decisionPoints: [
          'APA Guideline: Taper and STOP any antipsychotic showing no meaningful benefit within 4 weeks, and attempt tapering within 4 months even in responders.'
        ]
      }
    ],
    treatmentResistance: {
      definition: 'Persistent hazardous BPSD agitation.',
      nextSteps: [
        'Re-investigate occult pain (fracture/dental), constipation, or iatrogenic anticholinergic delirium.',
        'Specialist review for prazosin, dextromethorphan/quinidine (pseudobulbar affect), or emerging AD agitation data (dextromethorphan-bupropion FDA 2026).'
      ]
    },
    specialPopulations: [
      {
        population: 'Early AD & Anti-Amyloid Antibodies (Lecanemab / Donanemab)',
        recommendation: 'Restricted to biomarker-confirmed MCI/mild AD with serial brain MRI ARIA surveillance. APOE4 testing guides pre-treatment risk counseling under US FDA labeling (without an absolute homozygote ban), whereas EMA and MHRA restrict eligibility strictly to APOE4 non-carriers or heterozygotes (<=1 copy); high ICH risk with concurrent anticoagulants.'
      }
    ],
    clinicalPearls: [
      'Before prescribing sedation for sudden dementia agitation, check 3 things: urinary retention, constipation/pain, and UTI!',
      'Anticholinergic drugs (diphenhydramine, hydroxyzine, biperiden, amitriptyline, oxybutynin) directly antagonize donepezil and precipitate delirium.'
    ]
  }
];
