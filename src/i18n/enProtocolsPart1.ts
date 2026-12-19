import type { EmergencyTopic } from '../data/emergencyData';
import type { SpecialAreaSubtopic } from '../data/specialAreasData';
import type {
  PsychotherapyItem,
  NeuromodulationProcedure,
  SideEffectManagement
} from '../data/treatmentsData';
import {
  ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID,
  type AntipsychoticEquivalence,
  type EmergencyDifferentialRow,
  type AntidepressantSwitchStrategy,
  type BenzodiazepineEquivalence,
  type QtcRiskItem,
  type RenalHepaticAdjustment,
  type CypMatrixRow
} from '../data/clinicalTablesData';
import type {
  InterviewGuideline,
  WorkupPanel,
  SuicideRiskAssessmentMatrix
} from '../data/assessmentData';

export const EMERGENCY_CATEGORY_EN: Record<EmergencyTopic['category'], string> = {
  'Ajitasyon & Şiddet': 'Agitation & Violence',
  'Katatoni': 'Catatonia',
  'Delirium': 'Delirium',
  'İntihar Krizi': 'Suicide Crisis',
  'Yoksunluk Sendromları': 'Withdrawal Syndromes',
  'Toksisiteler & Sendromlar': 'Toxicities & Syndromes'
};

export const EMERGENCY_URGENCY_EN: Record<EmergencyTopic['urgencyLevel'], string> = {
  'Hayati Acil (Kırmızı)': 'Life-Threatening Emergency (Red)',
  'Yüksek Öncelikli (Sarı)': 'High Priority (Amber)',
  'Acil Değerlendirme': 'Urgent Assessment'
};

export const EMERGENCY_TOPICS_DATA_EN: EmergencyTopic[] = [
  {
    id: 'agitation-violence',
    title: 'Acute Agitation & Violence Management',
    category: 'Ajitasyon & Şiddet',
    urgencyLevel: 'Hayati Acil (Kırmızı)',
    quickSummary: 'Hospital and ED management of acute psychomotor agitation: ABCDE/vital stabilization, medical exclusion, environmental safety, verbal de-escalation, and stepped pharmacotherapy (Project BETA Consensus).',
    coreChecklist: [
      'Were ABCDE, vital signs, SpO2, and point-of-care capillary glucose (hypoglycemia!) assessed immediately?',
      'Were organic causes (hypoxia, hypoglycemia, head trauma, sepsis, acute intoxication/withdrawal) screened?',
      'Are staff and patient safety ensured with an unobstructed exit path?',
      'Was structured verbal de-escalation attempted prior to medication?',
      'Was the oral route prioritized when feasible; is a >=2-hour interval respected between parenteral Olanzapine and parenteral Benzodiazepines?'
    ],
    diagnosticCriteria: [
      'Project BETA safety, triage, and verbal de-escalation principles',
      'Richmond Agitation-Sedation Scale (RASS) score >= +2 (Agitated) or +3/+4 (Very agitated / combative)',
      'Risk of verbal/physical harm, purposeless motor hyperactivity, or imminent threat to safe medical care'
    ],
    firstLineManagement: [
      {
        step: '1. ABCDE, Medical Exclusion & Verbal De-escalation',
        action: 'First rule out hypoglycemia, hypoxia, head trauma, acute toxicity, or delirium. Apply calm, non-judgmental low-volume verbal de-escalation with safe personal distance and reduced environmental stimulation.'
      },
      {
        step: '2. Oral Pharmacotherapy (First Choice When Cooperative)',
        action: 'Guided by etiology: orally disintegrating Olanzapine (5–10 mg PO) or Risperidone (1–2 mg PO) and/or Lorazepam (1–2 mg PO/SL). For non-psychotic acute anxiety or alcohol withdrawal agitation, a benzodiazepine alone may be preferred.'
      },
      {
        step: '3. Mandatory Parenteral (IM) Intervention (Hospital/ED Monitoring Only)',
        action: 'If oral therapy is refused and severe safety risk persists: Haloperidol 5 mg IM + Lorazepam 2 mg IM OR Olanzapine 10 mg IM monotherapy (2.5–5 mg IM in elderly/frail). Routine IV administration is not first-line; no IV formulation of olanzapine exists.',
        cautionNote: 'CRITICAL SAFETY WARNING: Co-administering IM olanzapine and parenteral benzodiazepines is NOT recommended (FDA labeling); EMA/TR SmPC specifies at least a 1-hour interval with close cardiorespiratory monitoring if unavoidable, and many emergency protocols enforce >=2 hours to prevent severe hypotension and respiratory depression.'
      }
    ],
    pharmacotherapyDosing: [
      {
        drug: 'Haloperidol + Lorazepam (or monotherapy)',
        route: 'Oral or Intramuscular (IM)',
        dose: 'Haloperidol 2.5–5 mg + Lorazepam 1–2 mg (lower in older adults)',
        frequency: 'May repeat per clinical response with vital/QTc/EPS monitoring for parenteral use',
        pearl: 'Haloperidol is CONTRAINDICATED in Parkinson disease or Dementia with Lewy Bodies. Routine IV haloperidol carries high QTc/TdP risk and requires continuous ECG monitoring.'
      },
      {
        drug: 'Olanzapine',
        route: 'Oral (ODT) or Intramuscular (IM)',
        dose: '5–10 mg (2.5–5 mg IM in elderly/frail patients)',
        frequency: 'EMA/TR SmPC combined daily max (PO+IM): 20 mg/day; US FDA IM label max: 30 mg/day',
        pearl: 'IM-only parenteral route (no IV form). FDA advises against co-administering with parenteral BZDs; EMA/TR SmPC mandates >=1h separation (many ED protocols >=2h). High risk of severe respiratory depression in acute alcohol/opioid intoxication.'
      },
      {
        drug: 'Aripiprazole',
        route: 'Intramuscular (IM)',
        dose: '9.75 mg IM (typically 5.25–9.75 mg)',
        frequency: 'Repeat after >=2 hours if needed (max 30 mg/day)',
        pearl: 'Alternative in selected cases when heavy sedation is undesirable; verify local formulation availability and SmPC.'
      }
    ],
    contraindicationsAndTraps: [
      'Labeling agitation as "purely psychiatric" without checking ABCDE, capillary glucose, and SpO2 (missing hypoglycemia or hypoxia can be fatal).',
      'Administering IM Diazepam (erratic, painful absorption; use lorazepam or midazolam if IM is needed).',
      'Adding benzodiazepines in acute alcohol/sedative intoxication or respiratory depression.'
    ],
    monitoringParameters: [
      'SpO2, respiratory rate, and level of sedation',
      'Blood pressure, heart rate, and ECG/QTc as indicated',
      'Monitoring for acute dystonia (antidote: biperiden 5 mg IM/IV or diphenhydramine/benztropine) and orthostatic hypotension'
    ]
  },
  {
    id: 'catatonia-emergency',
    title: 'Acute Catatonia & Malignant Catatonia',
    category: 'Katatoni',
    urgencyLevel: 'Hayati Acil (Kırmızı)',
    quickSummary: 'Acute neuropsychiatric emergency presenting with mutism, stupor, posturing, waxy flexibility, echolalia, or negativism. Malignant catatonia involves fever and autonomic instability with high mortality (BAP 2023 Catatonia Guidelines).',
    coreChecklist: [
      'Were ABCDE, temperature, blood pressure lability, heart rate, capillary glucose, and SpO2 assessed?',
      'Were differentials (Malignant Catatonia, NMS, autoimmune/anti-NMDAR encephalitis, non-convulsive status epilepticus [NCSE], cerebral/metabolic causes) investigated?',
      'Were serum CK, electrolytes, CBC, and renal function ordered?',
      'Were precipitating/worsening high-potency D2-blocking antipsychotics discontinued?'
    ],
    diagnosticCriteria: [
      'Bush-Francis Catatonia Rating Scale (BFCRS): >=2 screening items present (sensitive screening tool)',
      'DSM-5-TR: >=3 of stupor, catalepsy, waxy flexibility, mutism, negativism, posturing, mannerism, stereotypy, agitation, grimacing, echolalia, echopraxia',
      'Suspected Malignant Catatonia: Catatonic signs plus hyperthermia, tachycardia, labile BP, diaphoresis, and elevated CK'
    ],
    firstLineManagement: [
      {
        step: '1. Review Offending Agents & Rule Out Medical Etiologies',
        action: 'Discontinue neuroleptics, especially first-generation/high-potency antipsychotics that can precipitate malignant catatonia or NMS. Exclude NCSE and autoimmune encephalitis with EEG/MRI/autoantibodies.'
      },
      {
        step: '2. Lorazepam Challenge Test — Supportive Diagnostic Trial',
        action: 'Administer 1–2 mg Lorazepam IV (or IM/SL) and observe clinical response. Marked transient improvement STRONGLY SUPPORTS the diagnosis, though partial/negative response does not exclude catatonia. If responsive, titrate inpatient in divided doses.'
      },
      {
        step: '3. Early Electroconvulsive Therapy (ECT)',
        action: 'Per BAP 2023 Catatonia Guidelines, ECT is the most effective lifesaving first-line/early intervention for suspected Malignant Catatonia, severe dehydration/refusal of intake, or inadequate response to high-dose lorazepam within 48–72 hours.'
      }
    ],
    pharmacotherapyDosing: [
      {
        drug: 'Lorazepam',
        route: 'IV, IM, or SL/Oral',
        dose: 'Test dose: 1–2 mg; then titrate inpatient per response to 4–16 mg/day in divided doses',
        frequency: '3–4 divided daily doses',
        pearl: 'In clozapine-withdrawal rebound catatonia, lorazepam response may be variable; clozapine re-evaluation or ECT may be required.'
      },
      {
        drug: 'Amantadine / Memantine (Second-Line Adjunct)',
        route: 'Oral / Nasogastric',
        dose: 'Amantadine 100–300 mg/day or Memantine 10–20 mg/day (limited evidence)',
        frequency: 'Once or twice daily',
        pearl: 'BAP 2023 notes NMDA antagonist augmentation may be considered in selected benzodiazepine-refractory cases while awaiting ECT.'
      }
    ],
    contraindicationsAndTraps: [
      'Continuing D2 blockade without distinguishing malignant catatonia from NMS (escalates malignant course and rhabdomyolysis).',
      'Missing anti-NMDAR autoimmune encephalitis in young women presenting with acute catatonia plus psychosis or autonomic instability.',
      'Neglecting DVT/PE prophylaxis (LMWH), IV hydration, and pressure injury prevention in immobile stuporous patients.'
    ],
    monitoringParameters: [
      'Vital signs (temperature, BP lability, pulse) and SpO2',
      'Serum CK, electrolytes, and renal function',
      'Fluid-electrolyte balance, oral intake, and DVT surveillance'
    ]
  },
  {
    id: 'delirium-acute',
    title: 'Acute Delirium (Acute Confusional State)',
    category: 'Delirium',
    urgencyLevel: 'Hayati Acil (Kırmızı)',
    quickSummary: 'Acute-onset, fluctuating disturbance in attention, awareness, and cognition. Antipsychotics are NOT routine or curative treatment for delirium; cornerstone management is identifying and treating the medical cause plus non-pharmacologic (HELP) care.',
    coreChecklist: [
      'Were ABCDE, vital signs, SpO2, and capillary glucose checked?',
      'Were attention testing and fluctuating course (CAM or 4AT) evaluated?',
      'Were anticholinergic burden, opioids, benzodiazepines, and newly started/stopped drugs reviewed?',
      'Were infection, hyponatremia/electrolyte disturbance, urinary retention, fecal impaction, and withdrawal investigated?'
    ],
    diagnosticCriteria: [
      'CAM (Confusion Assessment Method): Acute onset + fluctuating course + inattention + (disorganized thinking OR altered consciousness)',
      '4AT Score >= 4 (possible delirium/cognitive impairment warranting urgent medical evaluation)',
      'Hypoactive delirium subtype (lethargy, psychomotor slowing) is frequently misdiagnosed as depression'
    ],
    firstLineManagement: [
      {
        step: '1. Treat the Underlying Medical Cause',
        action: 'Urgently treat hypoxia, hypoglycemia, sepsis/infection (UTI, pneumonia), electrolyte abnormalities (hyponatremia, hypercalcemia), renal/hepatic failure, drug toxicity, and urinary retention.'
      },
      {
        step: '2. Environmental & Non-Pharmacologic Interventions (First-Line Core Care)',
        action: 'HELP model principles: natural daytime light, quiet nighttime sleep hygiene, eyeglasses/hearing aids, clock/calendar orientation, removing unnecessary lines/catheters, early mobilization, and family presence.'
      },
      {
        step: '3. Short-Term Pharmacotherapy Only for Severe Agitation / Imminent Safety Risk',
        action: 'Per NICE/clinical guidelines, antipsychotics do not shorten delirium duration and are NOT given routinely. Use only at the lowest effective dose for the shortest duration if severe safety risk or intense psychotic distress persists despite non-pharmacologic measures.',
        cautionNote: 'In Parkinson disease or Dementia with Lewy Bodies (LBD), haloperidol is CONTRAINDICATED per official SmPC/labeling due to severe neuroleptic sensitivity; high-potency D2 antagonists (e.g., risperidone) and olanzapine (per NICE NG71) should likewise be avoided.'
      }
    ],
    pharmacotherapyDosing: [
      {
        drug: 'Haloperidol (Selected Severe Short-Term Agitation)',
        route: 'Oral or IM',
        dose: 'Elderly/frail: 0.25–0.5 mg (younger adults: 0.5–1 mg)',
        frequency: 'PRN limited to 1–2 days with daily review (EXCLUDE Parkinson/LBD!)',
        pearl: 'Per NICE delirium guidance, increased stroke/mortality risk in dementia and QTc prolongation restrict use to acute severe distress.'
      },
      {
        drug: 'Quetiapine (Selected Cases with Parkinson / LBD)',
        route: 'Oral',
        dose: '12.5–25 mg',
        frequency: 'Bedtime or low-dose PRN',
        pearl: 'Relatively lower risk of motor worsening in Parkinson/LBD, though orthostatic hypotension and sedation must be monitored.'
      }
    ],
    contraindicationsAndTraps: [
      'Assuming an antipsychotic "treats" delirium while missing underlying sepsis, hyponatremia, or urinary retention.',
      'Giving benzodiazepines for delirium NOT caused by alcohol or benzodiazepine withdrawal (markedly worsens delirium, falls, and respiratory depression).',
      'Administering haloperidol or metoclopramide to a patient with Parkinson disease or LBD.'
    ],
    monitoringParameters: [
      'Vital signs, SpO2, and capillary glucose',
      'Electrolytes (Na, K, Ca, Mg), CBC, CRP, urinalysis, renal/hepatic panels',
      'Baseline ECG/QTc if an antipsychotic is used, with daily reassessment to discontinue'
    ]
  },
  {
    id: 'suicide-crisis',
    title: 'Acute Suicide Crisis & Safety Assessment',
    category: 'İntihar Krizi',
    urgencyLevel: 'Hayati Acil (Kırmızı)',
    quickSummary: 'Comprehensive psychosocial assessment, lethal means restriction, collaborative safety planning, and determination of appropriate level of care for patients in acute suicidal or self-harm crisis (NICE NG225 principles).',
    coreChecklist: [
      'If self-harm or overdose occurred, were medical ABCDE, vital signs, and toxicology prioritized first?',
      'Was access to lethal means (medication stockpiles, sharps, firearms, unsecured heights) restricted?',
      'Was the required level of observation/supervision (e.g., 1:1 continuous observation) established?',
      'Were suicidal ideation, plan, intent, acute psychosis (command hallucinations), akathisia, and protective factors assessed non-judgmentally?'
    ],
    diagnosticCriteria: [
      'NICE NG225 Rule: Do NOT use risk assessment scales or numeric cutoff scores (e.g., SAD PERSONS) ALONE to predict future suicide/self-harm or to decide inpatient admission or discharge.',
      'Base care decisions on a holistic structured psychosocial assessment covering current intent/plan, precipitants, acute agitation/psychosis, substance use, and support networks.'
    ],
    firstLineManagement: [
      {
        step: '1. Medical Stabilization & Physical Safety',
        action: 'Medical emergency care takes priority if ingestion or physical injury is suspected. Remove hazardous objects and medications from the environment; maintain continuous observation during high acute distress.'
      },
      {
        step: '2. Holistic Psychosocial Assessment & Level-of-Care Decision',
        action: 'Determine individualized safety needs rather than applying simplistic "low/high risk" labels. Voluntary admission is preferred; if decision-making capacity is severely impaired with imminent life threat, initiate emergency protective medical measures and judicial notification under applicable mental health law (e.g., TMK 432).'
      },
      {
        step: '3. Safety Planning (Stanley-Brown) & Long-Term Treatment',
        action: 'Create a written collaborative Safety Plan, provide lethal means counseling, and arrange rapid follow-up before discharge. Long-term, consider lithium in bipolar disorder or clozapine in schizophrenia—neither replaces acute safety planning.'
      }
    ],
    pharmacotherapyDosing: [
      {
        drug: 'Lithium Carbonate (Long-Term Maintenance Option)',
        route: 'Oral',
        dose: 'Titrate to 12-hour trough level (typically 0.6–0.8 mEq/L)',
        frequency: 'Daily maintenance (avoid large pill quantities in acute crisis due to overdose lethality!)',
        pearl: 'Observational data associate lithium with reduced long-term suicide risk, though short-term RCT evidence is heterogeneous; never replaces acute safety protection.'
      },
      {
        drug: 'Clozapine (Schizophrenia / Schizoaffective Disorder)',
        route: 'Oral',
        dose: 'Slow titration with mandatory ANC and cardiac safety monitoring',
        frequency: 'Under specialist psychiatric follow-up',
        pearl: 'Evidence-based option for reducing recurrent suicidal behavior in schizophrenia/schizoaffective disorder, not an immediate crisis sedative.'
      },
      {
        drug: 'Esketamine / Ketamine (Selected Severe TRD Crisis)',
        route: 'Intranasal (approved center esketamine) or IV (off-label specialist center ketamine)',
        dose: 'Protocol dosing (e.g., esketamine 56–84 mg IN; ketamine 0.5 mg/kg IV)',
        frequency: '>=2 hours post-dose BP and dissociation monitoring',
        pearl: 'Can rapidly reduce depressive symptoms and suicidal ideation within hours/days, though definitive proof of preventing completed suicide is not yet established.'
      }
    ],
    contraindicationsAndTraps: [
      'Discharging a patient without a safety plan or follow-up based on a "low" risk-scale score (violates NICE NG225).',
      'Relying on "no-suicide contracts" / safety promises (not evidence-based).',
      'Prescribing large quantities of highly lethal medications (TCAs, lithium) during an acute crisis.'
    ],
    monitoringParameters: [
      'Collaborative written Safety Plan and verified emergency numbers (112 / 988 / local emergency psychiatry)',
      'Close monitoring for akathisia and agitation during the first weeks of antidepressant or antipsychotic initiation'
    ]
  },
  {
    id: 'withdrawal-syndromes',
    title: 'Acute Withdrawal & Overdose Management (Alcohol, BZD, Opioid)',
    category: 'Yoksunluk Sendromları',
    urgencyLevel: 'Hayati Acil (Kırmızı)',
    quickSummary: 'Hospital and ED protocols for alcohol withdrawal / Delirium Tremens (ASAM Alcohol Withdrawal Guideline), benzodiazepine withdrawal, and opioid overdose / withdrawal.',
    coreChecklist: [
      'Were ABCDE, respiratory rate, SpO2, and capillary glucose checked? (IF HYPOGLYCEMIC, GIVE IV GLUCOSE IMMEDIATELY — DO NOT DELAY FOR THIAMINE!)',
      'Were last substance/alcohol use time, amount, and co-ingestions identified?',
      'In alcohol withdrawal, were CIWA-Ar score and patient suitability (absence of delirium/encephalopathy!) verified?',
      'If opioid respiratory depression is present, were airway support + Naloxone initiated immediately?'
    ],
    diagnosticCriteria: [
      'ASAM Alcohol Withdrawal Guideline: CIWA-Ar >= 19 indicates severe withdrawal; moderate–severe withdrawal (>=10–15) requires pharmacotherapy. Do NOT rely solely on CIWA-Ar in Delirium Tremens or hepatic encephalopathy.',
      'Suspected Wernicke Encephalopathy (ophthalmoplegia, ataxia, confusion — full triad is absent in most cases): mandates immediate high therapeutic parenteral thiamine.',
      'COWS (Clinical Opiate Withdrawal Scale): >=12–13 indicates moderate withdrawal (only in medically supervised induction contexts).'
    ],
    firstLineManagement: [
      {
        step: '1. Immediate Hypoglycemia Correction & Thiamine (Vitamin B1) Protocol',
        action: 'CRITICAL SAFETY RULE: If hypoglycemia is detected, NEVER delay IV dextrose waiting for thiamine! Correct hypoglycemia immediately with IV dextrose and administer IV thiamine concurrently or immediately afterward. Suspected Wernicke treatment: 500 mg IV TID for 3–5 days; high-risk prophylaxis: ~250–500 mg/day parenteral.',
        cautionNote: 'Oral thiamine absorption is severely impaired in acute alcoholism and malnutrition; suspected Wernicke requires parenteral (IV/IM) administration.'
      },
      {
        step: '2. Alcohol Withdrawal & Delirium Tremens (Benzodiazepine Protocol)',
        action: 'Standard protocol: Diazepam 10–20 mg PO or IV (titrated IV in severe withdrawal/DT) or Lorazepam 1–4 mg in hepatic impairment/older adults. In benzodiazepine-refractory ICU DT, phenobarbital or propofol is considered only under ICU airway/intubation conditions.'
      },
      {
        step: '3. Opioid Overdose (Respiratory Depression) & Withdrawal Principles',
        action: 'In respiratory depression/unresponsiveness, prioritize airway + oxygenation + Naloxone (0.04–0.4 mg IV/IM titrated, or 4 mg intranasal; synthetic opioids may require repeat dosing). Unsupervised home buprenorphine detox is NOT recommended.'
      }
    ],
    pharmacotherapyDosing: [
      {
        drug: 'Thiamine (Vitamin B1)',
        route: 'IV infusion (preferred)',
        dose: 'Suspected Wernicke: 500 mg IV TID (3–5 days); high-risk prophylaxis: ~250–500 mg/day parenteral',
        frequency: 'Per schedule above; NEVER delay emergency hypoglycemia treatment',
        pearl: 'Hypoglycemia kills neurons within minutes; giving dextrose promptly alongside/before thiamine is mandatory when glucose is low.'
      },
      {
        drug: 'Diazepam / Lorazepam',
        route: 'Oral or IV (Lorazepam in cirrhosis/elderly)',
        dose: 'Diazepam 10–20 mg or Lorazepam 1–2 mg (IV titration in ICU for DT)',
        frequency: 'Symptom-triggered (ASAM protocol) or fixed-taper schedule',
        pearl: 'Antipsychotics alone do NOT treat Delirium Tremens and lower seizure threshold; benzodiazepines are the cornerstone.'
      },
      {
        drug: 'Naloxone (Opioid Overdose Antidote)',
        route: 'IV, IM, or Intranasal',
        dose: '0.04–0.4 mg IV/IM titrated (0.4–2 mg IV/IM or 4 mg IN in severe respiratory arrest)',
        frequency: 'Repeat every 2–3 min until adequate ventilation; half-life (~30–90 min) is shorter than many opioids—observe >=2–4 hours for re-sedation!',
        pearl: 'Goal is adequate spontaneous ventilation, not full arousal; excessive rapid dosing precipitates severe acute withdrawal and agitation.'
      }
    ],
    contraindicationsAndTraps: [
      'Delaying IV glucose in a hypoglycemic patient with alcohol use disorder to give thiamine first (risk of hypoglycemic brain injury).',
      'Interpreting a low/zero CIWA-Ar score in a delirious or non-communicative patient as absence of withdrawal.',
      'Recommending unsupervised home detoxification for opioids or benzodiazepines.'
    ],
    monitoringParameters: [
      'Capillary glucose, SpO2, respiratory rate, and vital signs',
      'Magnesium, potassium, phosphate (refeeding risk), and liver enzymes',
      'At least 2–4 hours of observation after naloxone for recurrent respiratory depression'
    ]
  },
  {
    id: 'toxicities-poisoning',
    title: 'Drug Toxicities & Syndromes (Hospital/ED Protocols Only)',
    category: 'Toksisiteler & Sendromlar',
    urgencyLevel: 'Hayati Acil (Kırmızı)',
    quickSummary: 'WARNING: All interventions in this section are strictly for hospital ED, ICU, and clinical toxicology/poison control supervision—never for home use. Covers Lithium (EXTRIP), TCA, Valproate, Serotonin Syndrome, NMS, Anticholinergic Toxicity, and Hyponatremia.',
    coreChecklist: [
      'Were ABCDE, cardiac monitoring, 12-lead ECG (QRS >100 ms / QTc), SpO2, and capillary glucose obtained?',
      'Were ingestion timing, amount (acute single ingestion vs chronic accumulation), and co-ingestants determined?',
      'Were Poison Control (114 UZEM / local poison center) and nephrology/toxicology consulted?'
    ],
    diagnosticCriteria: [
      'EXTRIP Lithium Hemodialysis Criteria (2015): RECOMMENDED: >4.0 mEq/L + impaired renal function OR impaired consciousness, seizures, or life-threatening dysrhythmias regardless of level. SUGGESTED: >5.0 mEq/L, significant confusion, or expected >36h to fall below 1.0 mEq/L.',
      'Acute vs Chronic Lithium: In chronic toxicity, brain tissue is saturated—severe neurotoxicity can occur at lower serum levels (1.5–2.5 mEq/L). Always track serial levels and post-dialysis tissue rebound.',
      'TCA Cardiotoxicity: ECG QRS >100 ms (seizure/arrhythmia warning) or terminal R wave >3 mm in aVR.'
    ],
    firstLineManagement: [
      {
        step: '1. Lithium Poisoning (ED / Nephrology Protocol)',
        action: 'Stop lithium; establish euvolemic hydration with 0.9% NaCl (DO NOT give diuretics; activated charcoal does NOT bind lithium; whole-bowel irrigation with PEG may be considered in early acute overdose). Initiate urgent intermittent hemodialysis for EXTRIP criteria and check serial lithium levels every 6–12h for post-dialysis rebound.'
      },
      {
        step: '2. TCA, Serotonin Syndrome, NMS & Anticholinergic Toxidrome (Hospital Protocols)',
        action: 'TCA overdose with QRS >100 ms or hypotension: 8.4% Sodium Bicarbonate (1–2 mEq/kg IV bolus with blood gas monitoring). Serotonin Syndrome: supportive care, cooling, benzodiazepines, and cyproheptadine in moderate–severe cases. NMS: stop D2 antagonist, aggressive hydration, cooling, and bromocriptine/dantrolene or BZD/ECT in severe cases. Anticholinergic delirium: physostigmine ONLY in monitored ED under toxicology guidance after excluding TCA/QRS widening.'
      },
      {
        step: '3. Valproate Hyperammonemia & Severe Hyponatremia',
        action: 'Valproate toxicity/hyperammonemic encephalopathy: L-carnitine protocol and EXTRIP hemodialysis criteria. Severe symptomatic SSRI/carbamazepine hyponatremia (seizures, altered mental status): hospital 3% hypertonic saline protocols respecting the 24-hour correction limit (typically <=8 mEq/L) to prevent osmotic demyelination syndrome (ODS).'
      }
    ],
    pharmacotherapyDosing: [
      {
        drug: 'Sodium Bicarbonate (8.4% NaHCO3) [ED/ICU Only]',
        route: 'IV Bolus & Infusion',
        dose: 'Bolus: 1–2 mEq/kg IV; if responsive, continuous infusion targeting arterial pH ~7.45–7.55 and QRS narrowing',
        frequency: 'Under continuous ECG and blood gas monitoring',
        pearl: 'Class IA/IC antiarrhythmics (e.g., procainamide) are STRICTLY contraindicated in TCA poisoning.'
      },
      {
        drug: 'L-Carnitine (Valproate Hyperammonemia — Hospital Protocol)',
        route: 'IV',
        dose: 'Per clinical toxicology protocol loading (e.g., 50–100 mg/kg IV, max 3 g), followed by divided maintenance',
        frequency: 'Until ammonia and mental status normalize',
        pearl: 'Coordinated with ED/toxicology when hyperammonemia and encephalopathy are present.'
      }
    ],
    contraindicationsAndTraps: [
      'Assuming activated charcoal binds lithium or giving thiazide/loop diuretics for lithium toxicity.',
      'Administering physostigmine in TCA overdose because of anticholinergic signs (can trigger asystole and seizures!).',
      'Correcting chronic hyponatremia faster than 8–10 mEq/L in 24 hours (risk of osmotic demyelination syndrome!).'
    ],
    monitoringParameters: [
      'Serial serum lithium every 4–6 hours, eGFR/creatinine, and post-dialysis rebound levels',
      'Continuous telemetry and serial ECGs (QRS, QTc) for TCAs and cardiotoxic agents',
      'Arterial blood gas, electrolytes (Na, K, Mg), and core temperature'
    ]
  }
];

export const SPECIAL_AREA_CATEGORY_EN: Record<SpecialAreaSubtopic['category'], string> = {
  'Konsültasyon-Liyezon (CLP)': 'Consultation-Liaison (CLP)',
  'Bağımlılık Psikiyatrisi': 'Addiction Psychiatry',
  'Çocuk ve Ergen': 'Child & Adolescent',
  'Geriatrik Psikiyatri': 'Geriatric Psychiatry',
  'Gebelik ve Emzirme': 'Pregnancy & Lactation',
  'Uyku Bozuklukları': 'Sleep Disorders',
  'Nöropsikiyatri': 'Neuropsychiatry',
  'Adli Psikiyatri & Hukuk': 'Forensic Psychiatry & Law'
};

export const SPECIAL_AREAS_DATA_EN: SpecialAreaSubtopic[] = [
  {
    id: 'clp-medicine',
    title: 'Consultation-Liaison Psychiatry (CLP)',
    category: 'Konsültasyon-Liyezon (CLP)',
    summary: 'Management of psychiatric symptoms in general medical/surgical/ICU/oncology inpatients, preoperative evaluation, steroid-induced psychosis, and decision-making capacity assessment.',
    corePrinciples: [
      'Medical exclusion is always the first step (vital signs, infection, electrolytes, oxygenation).',
      'Medication selection must account for cardiotoxicity (QTc), hepatic/renal clearance, and polypharmacy interactions.',
      'Decision-making capacity must be evaluated specifically for the proposed treatment when informed consent or refusal arises.'
    ],
    clinicalMatrix: [
      {
        label: 'Steroid-Induced Psychosis / Mania',
        description: 'Acute mania, euphoria, or paranoid psychosis emerging during high-dose corticosteroid therapy (Prednisolone >40 mg/day).',
        recommendation: 'Reduce steroid dose if medically feasible. Low-dose atypical antipsychotics (Olanzapine 2.5–5 mg or Risperidone 1 mg) are first-line for symptomatic control.'
      },
      {
        label: 'Cardiac Disease & Post-MI Depression',
        description: 'Depression after myocardial infarction significantly raises morbidity and mortality. QTc prolongation and bleeding risk with antiplatelets/anticoagulants require care.',
        recommendation: 'First choice: SERTRALINE (SADHART cardiovascular safety data). Respect dose/QTc limits for citalopram/escitalopram and monitor GI bleeding risk when SSRIs are combined with antiplatelets.'
      },
      {
        label: 'Oncology & Palliative Care',
        description: 'Depression accompanied by anhedonia, anorexia, pain, and nausea.',
        recommendation: 'MIRTAZAPINE is often preferred for its favorable effects on appetite, nausea, and sleep. Low-dose methylphenidate for fatigue/psychomotor slowing may be considered in selected patients after excluding contraindications.'
      }
    ],
    highYieldPearls: [
      'When a benzodiazepine is required in hepatic impairment: remember the L-O-T rule (Lorazepam, Oxazepam, Temazepam — cleared primarily via glucuronidation), yet still use cautiously at low doses in severe cirrhosis due to encephalopathy risk.',
      'Perioperative lithium management is individualized by surgical type, renal function, and anesthesia consultation (typically held 24–72h before major elective surgery due to fluid shifts and neuromuscular blocker interactions).'
    ],
    legalOrProtocolReference: 'Academy of Consultation-Liaison Psychiatry (ACLP) & EAPM Guidelines'
  },
  {
    id: 'addiction-psychiatry',
    title: 'Addiction Psychiatry & Toxicology',
    category: 'Bağımlılık Psikiyatrisi',
    summary: 'Evidence-based maintenance therapies for alcohol, opioid, cannabis, and stimulant use disorders, urine drug screen windows, and relapse-prevention pharmacotherapy.',
    corePrinciples: [
      'Addiction is a chronic biopsychosocial brain disorder; medications for addiction treatment (MAT/MOUD) provide the strongest mortality reduction.',
      'Interpret urine toxicology within clinical context (false positives occur, e.g., sertraline/BZD, ephedrine/amphetamines).',
      'Respond to relapse with treatment-plan revision rather than punitive discharge.'
    ],
    clinicalMatrix: [
      {
        label: 'Alcohol Use Disorder Relapse Prevention',
        description: 'Reducing craving and supporting abstinence or reduced heavy drinking after detoxification.',
        recommendation: '1st-Line: ACAMPROSATE (666 mg TID, glutamate modulation, safe in hepatic impairment) or NALTREXONE (50 mg/day PO, ONLY if opioid-free!). Prefer acamprosate when liver enzymes are markedly elevated.'
      },
      {
        label: 'Opioid Use Disorder Maintenance (MOUD)',
        description: 'Preventing craving, relapse, and fatal overdose in heroin, prescription, or synthetic opioid dependence.',
        recommendation: 'BUPRENORPHINE/NALOXONE (sublingual) or Methadone. Buprenorphine is a partial agonist with a ceiling effect on respiratory depression, but administering it before adequate withdrawal precipitates severe withdrawal; micro-induction protocols may be needed after fentanyl.'
      },
      {
        label: 'Urine Drug Screen Detection Windows',
        description: 'Typical detection windows on standard immunoassay screens.',
        recommendation: 'Alcohol (EtG): 24–72h; Benzodiazepines: 3–30 days; Cannabis (THC): ~3 days single use, up to 30 days heavy chronic use; Amphetamines: 2–4 days; Cocaine: 2–3 days.'
      }
    ],
    highYieldPearls: [
      'Before initiating Disulfiram, confirm at least 12–24 hours of complete alcohol abstinence and counsel patients on hidden alcohol sources (mouthwash, cologne, vinegar, cough syrups).',
      'Patients on naltrexone undergoing emergency surgery will have blunted opioid analgesia and require multimodal non-opioid or specialist anesthesia planning.'
    ],
    legalOrProtocolReference: 'ASAM (American Society of Addiction Medicine) & Ministry of Health AMATEM Protocols'
  },
  {
    id: 'child-adolescent',
    title: 'Child & Adolescent Psychiatry',
    category: 'Çocuk ve Ergen',
    summary: 'ADHD, Autism Spectrum Disorder, adolescent depression/anxiety, and clinical monitoring for the FDA SSRI Black Box suicidality warning.',
    corePrinciples: [
      'Pharmacotherapy in youth should always be integrated with family psychoeducation, school accommodations, and psychotherapy.',
      'Before initiating stimulants, document cardiac history (syncope, family sudden death) and baseline growth parameters (height, weight).',
      'Obtain documented guardian informed consent for pediatric off-label prescribing.'
    ],
    clinicalMatrix: [
      {
        label: 'ADHD Pharmacotherapy',
        description: 'Impairment in school functioning, impulsivity, and inattention.',
        recommendation: '1st-Line: METHYLPHENIDATE (immediate or extended-release). For non-response or tic limitations: non-stimulant ATOMOXETINE (verify local licensing/reimbursement for guanfacine or lisdexamfetamine).'
      },
      {
        label: 'Adolescent Depression & SSRI Black Box Warning',
        description: 'Close monitoring for emergent suicidal thoughts/behaviors is required in youth and young adults (<25 years) during early antidepressant therapy.',
        recommendation: 'FDA-approved SSRIs for pediatric MDD: FLUOXETINE (>=8 yrs) and ESCITALOPRAM (>=12 yrs); sertraline/fluoxetine/fluvoxamine are approved for pediatric OCD by age limits. Monitor closely during the first 4 weeks.'
      },
      {
        label: 'Irritability & Aggression in Autism',
        description: 'Self-injury, aggression, and severe tantrums.',
        recommendation: 'FDA-approved agents: RISPERIDONE (>=5 yrs) and ARIPIPRAZOLE (>=6 yrs). Monitor weight, metabolic labs, and prolactin regularly.'
      }
    ],
    highYieldPearls: [
      'Stimulants can suppress appetite; coordinate timing with meals and track height/weight curves. Weekend "drug holidays" are not routine and should be individualized.',
      'Adolescent bipolar disorder frequently presents initially with depression; monitor closely for manic switch when starting an SSRI in youth with a family history of bipolar disorder.'
    ],
    legalOrProtocolReference: 'AACAP Practice Parameters & Pediatric Labeling Guidelines'
  },
  {
    id: 'geriatric-psychiatry',
    title: 'Geriatric Psychiatry & Dementia',
    category: 'Geriatrik Psikiyatri',
    summary: 'Pharmacokinetic changes in older adults, AGS Beers Criteria, Anticholinergic Cognitive Burden (ACB), and Behavioral and Psychological Symptoms of Dementia (BPSD).',
    corePrinciples: [
      '"Start Low, Go Slow, but Aim High Enough": start at 1/3–1/2 the young-adult dose and titrate slowly without under-treating.',
      'Anticholinergic burden accelerates cognitive decline and doubles fall risk; minimize anticholinergic medications.',
      'Discuss the Boxed Warning of increased cerebrovascular events and mortality with caregivers whenever antipsychotics are considered in dementia.'
    ],
    clinicalMatrix: [
      {
        label: 'Behavioral & Psychological Symptoms of Dementia (BPSD)',
        description: 'Severe agitation, suspiciousness, or danger to self/others in Alzheimer or vascular dementia.',
        recommendation: 'Non-pharmacologic environmental, pain, and infection-targeted care comes first. If medication is unavoidable, consider short-term low-dose Risperidone; Brexpiprazole is FDA-approved in the US for Alzheimer agitation (same class mortality warning; verify local licensing).'
      },
      {
        label: 'Antidepressant Selection in Older Adults',
        description: 'Minimize hyponatremia (SIADH), anticholinergic burden, and fall risk.',
        recommendation: 'First-line options include ESCITALOPRAM (geriatric max 10 mg/day, QTc check) or SERTRALINE; MIRTAZAPINE if anorexia and insomnia coexist. Check serum sodium within 2–4 weeks.'
      },
      {
        label: 'AGS Beers Criteria — Medications to Avoid',
        description: 'High-risk psychotropics in older adults.',
        recommendation: 'Tricyclic antidepressants, anticholinergics (biperiden), all benzodiazepines, and Z-drugs (due to falls, hip fractures, delirium, and cognitive decline).'
      }
    ],
    highYieldPearls: [
      'Giving typical antipsychotics such as Haloperidol to a patient with Dementia with Lewy Bodies or Parkinson dementia can cause FATAL ACUTE AKINESIA and severe neuroleptic sensitivity.',
      'Sudden behavioral change in older adults always warrants screening for UTI and constipation (fecal impaction).'
    ],
    legalOrProtocolReference: 'AGS Beers Criteria 2023 & IPA Guidelines'
  },
  {
    id: 'perinatal-pregnancy',
    title: 'Perinatal Psychiatry (Pregnancy & Lactation)',
    category: 'Gebelik ve Emzirme',
    summary: 'Psychotropic prescribing in pregnancy, organogenesis risks, teratogenicity, neonatal adaptation syndrome, lactation safety, and postpartum psychosis emergency.',
    corePrinciples: [
      'Balance risk and benefit individually by illness severity, drug profile, and gestational stage.',
      'Prefer monotherapy at the lowest effective dose; avoid unnecessary polypharmacy.',
      'Valproate is STRICTLY CONTRAINDICATED in pregnancy (neural tube defects and neurodevelopmental/IQ impairment).'
    ],
    clinicalMatrix: [
      {
        label: 'Antidepressants in Pregnancy',
        description: 'Maintenance of major depressive and anxiety disorders.',
        recommendation: 'SERTRALINE and CITALOPRAM have extensive safety data (continuing an effective pre-conception SSRI also prevents relapse). Paroxetine is generally avoided first-line due to early cardiac signals. Monitor newborn for transient Neonatal Adaptation Syndrome.'
      },
      {
        label: 'Bipolar Disorder & Lithium Management',
        description: 'Absolute risk of Ebstein anomaly is lower than historical estimates; weigh modest first-trimester risk against high relapse risk.',
        recommendation: 'In high-relapse bipolar pregnancy, lithium may be continued via multidisciplinary shared decision-making. Perform fetal echocardiography at 16–20 weeks. Monitor levels closely near delivery.'
      },
      {
        label: 'Lactation Safety',
        description: 'Relative Infant Dose (RID) and drug-specific NIH LactMed safety evaluation.',
        recommendation: 'While RID <10% is a general benchmark, clinical safety requires evaluating infant status and NIH LactMed data (e.g., lamotrigine RID can exceed 10%). SERTRALINE is widely preferred. CLOZAPINE is contraindicated; LITHIUM is generally discouraged or requires intensive pediatric monitoring.'
      },
      {
        label: 'Postpartum Psychosis (Medical Emergency)',
        description: 'Acute-onset confusion, delusions, and infanticide/suicide risk within the first 2–4 weeks postpartum.',
        recommendation: 'LIFE-THREATENING EMERGENCY. Ensure immediate mother–infant safety, urgent psychiatric hospitalization, atypical antipsychotics, and lithium. ECT is highly effective in severe or catatonic cases.'
      }
    ],
    highYieldPearls: [
      'Valproate must not be used in individuals of childbearing potential without a Pregnancy Prevention Program (PPP); recent EMA/MHRA advisories also recommend reproductive precautions for male patients during the 3 months prior to conception.',
      'Increased plasma volume and renal clearance in the 3rd trimester can lower lithium and antidepressant levels; adjust carefully and recheck promptly postpartum.'
    ],
    legalOrProtocolReference: 'ACOG Clinical Practice Guideline No. 5 (2023) & NIH LactMed'
  },
  {
    id: 'sleep-disorders',
    title: 'Sleep Disorders & Insomnia Algorithm',
    category: 'Uyku Bozuklukları',
    summary: 'Chronic insomnia diagnosis and management, CBT-I (Cognitive Behavioral Therapy for Insomnia), rational hypnotic use, and Restless Legs Syndrome (RLS).',
    corePrinciples: [
      'CBT-I is the first-line evidence-based standard of care for chronic insomnia; pharmacotherapy should serve only as short-term adjunctive support.',
      'Sleep hygiene alone is insufficient; stimulus control and sleep restriction (modified in bipolar disorder, seizure history, untreated OSA, or fall risk) are essential.',
      'Sedative benzodiazepines and Z-drugs carry risks of tolerance, rebound insomnia, falls, and cognitive impairment.'
    ],
    clinicalMatrix: [
      {
        label: 'Chronic Insomnia Stepped Care',
        description: 'Difficulty initiating or maintaining sleep >=3 nights/week for >3 months.',
        recommendation: 'Step 1: CBT-I. Step 2: Short-term or comorbidity-tailored options (AASM guidelines do NOT recommend trazodone routinely for chronic insomnia; mirtazapine or melatonin agonists may be considered based on comorbidities).'
      },
      {
        label: 'Restless Legs Syndrome (RLS / Willis-Ekbom)',
        description: 'Irresistible urge to move legs worsening at rest and relieved by movement.',
        recommendation: 'Check Ferritin and Transferrin Saturation (iron repletion if Ferritin <=75–100 mcg/L or TSAT <20%). Per updated AASM/IRLSSG guidelines, first-line pharmacotherapy is alpha-2-delta ligands (Gabapentin or Pregabalin); dopamine agonists are no longer standard first-line due to augmentation risk.'
      },
      {
        label: 'REM Sleep Behavior Disorder (RBD)',
        description: 'Dream enactment (kicking, punching during sleep) due to loss of REM atonia.',
        recommendation: 'May herald synucleinopathy (Parkinson disease, LBD); ensure bedroom safety. Treatment: MELATONIN (3–10 mg) or low-dose CLONAZEPAM.'
      }
    ],
    highYieldPearls: [
      'SSRIs and SNRIs can trigger or worsen Restless Legs Syndrome (RLS) and Periodic Limb Movement Disorder (PLMD).',
      'Mirtazapine sedation is often felt most strongly at lower doses (7.5–15 mg, prominent H1 blockade), whereas higher doses increase noradrenergic tone.'
    ],
    legalOrProtocolReference: 'AASM Clinical Practice Guidelines (2017 Insomnia / 2025 RLS Update)'
  },
  {
    id: 'neuropsychiatry',
    title: 'Neuropsychiatry & Organic Syndromes',
    category: 'Nöropsikiyatri',
    summary: 'Frontal lobe syndromes, Post-Stroke Depression (PSD), Parkinson Disease Psychosis, Temporal Lobe Epilepsy, and Normal Pressure Hydrocephalus.',
    corePrinciples: [
      'Late-onset (>40 years) first-episode psychosis or personality change mandates comprehensive medical, neurological, metabolic, autoimmune, and drug-induced workup.',
      'Carefully screen for focal neurological deficits, involuntary movements, and cognitive dysfunction.',
      'Standard antipsychotic doses are poorly tolerated in neurodegenerative diseases; use minimal doses.'
    ],
    clinicalMatrix: [
      {
        label: 'Parkinson Disease Psychosis (PDP)',
        description: 'Visual hallucinations and persecutory delusions emerging in Parkinson patients on dopaminergic therapy.',
        recommendation: 'Exclude medical causes and gently adjust antiparkinsonian drugs. PIMAVANSERIN is FDA-approved in the US (not EMA/TR licensed). Where unavailable, very low-dose QUETIAPINE or low-dose CLOZAPINE (with ANC monitoring) is used; avoid typical antipsychotics, risperidone, and olanzapine.'
      },
      {
        label: 'Post-Stroke Depression (PSD)',
        description: 'Common complication after stroke that negatively impacts rehabilitation.',
        recommendation: 'In diagnosed Post-Stroke Depression, SSRIs effectively reduce depressive symptoms. However, FOCUS, AFFINITY, and EFFECTS RCTs showed routine prophylactic SSRIs in non-depressed stroke patients do NOT improve motor recovery and increase fracture/bleeding risks.'
      },
      {
        label: 'Normal Pressure Hydrocephalus (NPH / Hakim Triad)',
        description: 'Triad: 1. Magnetic/apraxic gait disturbance, 2. Urinary incontinence, 3. Subcortical dementia.',
        recommendation: 'Brain MRI (ventriculomegaly, Evans index >0.3) and Lumbar Puncture Tap Test (30–50 mL CSF removal with gait reassessment); VP shunt in selected responders.'
      }
    ],
    highYieldPearls: [
      'Orbitofrontal cortex lesions cause disinhibition and impulsivity; DLPFC lesions cause apathy and executive dysfunction.',
      'Anti-NMDA Receptor Encephalitis: presents in young women with acute psychosis, catatonia, agitation, autonomic instability, and hypoventilation; screen for ovarian teratoma.'
    ],
    legalOrProtocolReference: 'BNPA, MDS Evidence-Based Review & FOCUS/AFFINITY/EFFECTS Trials'
  },
  {
    id: 'forensic-psychiatry',
    title: 'Forensic Psychiatry & Turkish Legal Framework',
    category: 'Adli Psikiyatri & Hukuk',
    summary: 'Turkish Civil Code (TMK) guardianship/restriction articles, TMK 432 protective institutionalization, Turkish Penal Code (TCK) Art. 32 criminal responsibility, and formal reporting standards.',
    corePrinciples: [
      'The physician is NOT the legal adjudicator of guardianship or involuntary commitment; clinicians report objective medical findings while the competent court renders legal decisions.',
      'Guardianship (restriction) for mental illness requires an official Medical Board Report and court order (TMK 409).',
      'Involuntary protective placement applies only when severe danger to self or others exists with no less restrictive alternative, governed by judicial review (TMK 432).'
    ],
    clinicalMatrix: [
      {
        label: 'TMK Article 405 (Restriction Due to Mental Illness / Weakness)',
        description: 'An adult unable to manage affairs, requiring continuous assistance, or endangering others may be placed under guardianship.',
        recommendation: 'Document orientation, reality testing, decision-making capacity, functional impairment, and chronicity clearly in the MSE.'
      },
      {
        label: 'TMK Article 432 (Protective Restriction of Liberty)',
        description: 'Institutional placement when mental illness, mental weakness, or severe substance dependence poses danger to society and care cannot otherwise be ensured.',
        recommendation: 'Authority to order protective placement rests with the Civil Court of Peace (Sulh Hukuk Mahkemesi). In acute life-threatening ED emergencies, initiate emergency safety care and notify the court without delay.'
      },
      {
        label: 'TCK Article 32 (Criminal Responsibility)',
        description: 'Clause 1: No penalty if mental illness prevented understanding the legal meaning/consequences of the act or impaired behavioral control; high-security protective treatment applies (TCK 57). Clause 2 covers partial impairment.',
        recommendation: 'Forensic psychiatric examination evaluates the causal link between acute psychotic/mental illness and perception/volition at the time of the act.'
      }
    ],
    highYieldPearls: [
      'TCK Article 34: Voluntary alcohol or illicit drug intoxication at the time of an offense does NOT qualify for the TCK 32 insanity defense.',
      'In official reports, avoid judicial command phrasing; state objective clinical opinion regarding functional capacity and suitability for court evaluation.'
    ],
    legalOrProtocolReference: 'Turkish Civil Code (Law No. 4721) & Turkish Penal Code (Law No. 5237)'
  }
];

export const PSYCHOTHERAPY_DATA_EN: PsychotherapyItem[] = [
  {
    id: 'cbt',
    name: 'Cognitive Behavioral Therapy (CBT)',
    shortName: 'CBT',
    primaryIndications: ['Major Depressive Disorder', 'Generalized Anxiety Disorder', 'Panic Disorder', 'OCD', 'Social Anxiety Disorder', 'Insomnia (CBT-I)'],
    keyMechanisms: [
      'Cognitive Triad (perceptions of Self, World, and Future)',
      'Identifying automatic negative thoughts and cognitive distortions (all-or-nothing thinking, catastrophizing)',
      'Behavioral activation and breaking avoidance cycles'
    ],
    coreTechniques: [
      {
        techniqueName: 'Thought Record & Socratic Questioning',
        description: 'Logging triggering situations, automatic thoughts, emotions, and objective evidence for/against the belief.',
        exampleInClinic: '"What concrete evidence proves this thought is 100% true? What is the worst realistic outcome, and how would you cope?"'
      },
      {
        techniqueName: 'Behavioral Activation',
        description: 'Scheduling mastery and pleasure activities to counter anhedonia and withdrawal.',
        exampleInClinic: 'Using a weekly activity log to resume small daily tasks and rate mood/mastery shifts.'
      },
      {
        techniqueName: 'Exposure & Response Prevention (ERP)',
        description: 'Graduated confrontation with anxiety triggers while resisting safety or compulsive rituals.',
        exampleInClinic: 'In contamination OCD, touching a doorknob and delaying handwashing for 30 minutes to allow natural anxiety habituation.'
      }
    ],
    durationAndStructure: 'Typically 12–20 weekly 50-minute sessions. Structured, homework-oriented, and focused on the "here and now."',
    clinicalPearls: [
      'Structured CBT is a first-line evidence-based treatment for mild-to-moderate depression and provides durable relapse protection.',
      'In severe psychotic or melancholic depression, patients may struggle to engage in cognitive restructuring until acute pharmacologic stabilization is achieved.'
    ]
  },
  {
    id: 'dbt',
    name: 'Dialectical Behavior Therapy (DBT)',
    shortName: 'DBT',
    primaryIndications: ['Borderline Personality Disorder', 'Chronic Suicidality & Self-Harm', 'Severe Emotion Dysregulation', 'Eating Disorders'],
    keyMechanisms: [
      'Biosocial Model (biological emotional vulnerability + invalidating environment)',
      'Dialectical synthesis of unconditional Acceptance (Validation) and Change',
      'Building emotion regulation and distress tolerance skills'
    ],
    coreTechniques: [
      {
        techniqueName: 'Mindfulness — Wise Mind',
        description: 'Integrating Emotion Mind and Reasonable Mind to access balanced intuitive judgment.',
        exampleInClinic: '"Notice where you feel this anger in your body right now without judging it or acting on it."'
      },
      {
        techniqueName: 'TIPP Skills (Crisis Distress Tolerance)',
        description: 'Temperature (cold water/ice on face), Intense exercise, Paced breathing, Paired muscle relaxation.',
        exampleInClinic: 'Holding cold water/ice against the face for 30 seconds during an acute self-harm urge to trigger the mammalian dive reflex.'
      },
      {
        techniqueName: 'DEAR MAN (Interpersonal Effectiveness)',
        description: 'Structured acronym for making requests and setting boundaries while preserving relationships.',
        exampleInClinic: 'Describe, Express, Assert, Reinforce (stay Mindful, Appear confident, Negotiate).'
      }
    ],
    durationAndStructure: 'Comprehensive DBT: Individual therapy (weekly) + DBT Skills Group (2 hrs/week) + between-session crisis coaching, typically >=1 year.',
    clinicalPearls: [
      'Strong RCT evidence demonstrates reduced suicide attempts and ED visits in Borderline Personality Disorder (alongside MBT and TFP as leading specialized psychotherapies).'
    ]
  },
  {
    id: 'act',
    name: 'Acceptance and Commitment Therapy (ACT)',
    shortName: 'ACT',
    primaryIndications: ['Chronic Pain / Somatic Symptom Disorder', 'Refractory Anxiety & Depression', 'Coping With Psychotic Symptoms', 'Burnout'],
    keyMechanisms: [
      'Psychological Flexibility Model (Hexaflex)',
      'Accepting unwanted internal experiences (pain, anxiety) rather than fighting them',
      'Cognitive Defusion: recognizing thoughts as passing mental events rather than literal truths'
    ],
    coreTechniques: [
      {
        techniqueName: 'Cognitive Defusion',
        description: 'Observing thoughts from a distance (like leaves on a stream) rather than fusing with them.',
        exampleInClinic: 'Replacing "I am inadequate" with "I notice my mind is telling me the story that I am inadequate."'
      },
      {
        techniqueName: 'Values-Driven Committed Action',
        description: 'Taking meaningful steps aligned with personal values even when fear or anxiety is present.',
        exampleInClinic: '"Anxiety can ride as a passenger in the back seat, but it does not have to steer the car."'
      }
    ],
    durationAndStructure: 'Flexible 8–16 session format emphasizing experiential exercises and metaphors.',
    clinicalPearls: [
      'ACT aims to expand functioning and meaningful living rather than solely eliminating symptoms, thereby reducing symptom dominance.'
    ]
  }
];

export const NEUROMODULATION_DATA_EN: NeuromodulationProcedure[] = [
  {
    name: 'Electroconvulsive Therapy (ECT)',
    modality: 'EKT (Elektrokonvülsif Terapi)',
    keyIndications: [
      'Severe Psychotic or Catatonic Depression',
      'Acute High Suicide Risk or Complete Refusal of Oral Food/Fluid Intake',
      'Malignant Catatonia & Neuroleptic Malignant Syndrome (NMS)',
      'Treatment-Refractory Severe Bipolar Mania',
      'Safest Rapid Intervention for Severe Psychiatric Emergencies in Pregnancy'
    ],
    mechanismOfAction: 'Controlled generalized seizure induced under general anesthesia and muscle relaxation. Triggers BDNF surge, neuroplasticity, neurotransmitter receptor recalibration, and limbic circuit resynchronization.',
    protocolAndDosing: 'Anesthesia: Propofol/Etomidate + Muscle relaxant: Succinylcholine (0.5–1 mg/kg). Electrode placement: Right Unilateral (fewer memory effects) or Bilateral (faster response). Target seizure duration: motor >=20–25s, EEG >=30s. 2–3 sessions/week, total 6–12 sessions.',
    efficacyRate: 'High clinical response rates (~60–80%+ in many series) for severe depression and catatonia, varying by clinical subtype.',
    adverseEffectsAndManagement: 'Transient post-ictal confusion, anterograde/retrograde amnesia (mostly recovers over weeks–months, though occasional autobiographical memory gaps can persist), headache/myalgia.',
    contraindications: [
      'NO absolute contraindications.',
      'High relative risks: Intracranial mass with raised ICP, recent MI (<3 months), unstable cerebral aneurysm, uncontrolled pheochromocytoma.'
    ]
  },
  {
    name: 'Repetitive Transcranial Magnetic Stimulation (rTMS)',
    modality: 'rTMS (Tekrarlayan Transkraniyal Manyetik Uyarım)',
    keyIndications: [
      'Treatment-Resistant Major Depressive Disorder (failed >=1–2 antidepressants)',
      'Obsessive-Compulsive Disorder (OCD — Deep TMS coil)',
      'Patients unable to tolerate antidepressant side effects'
    ],
    mechanismOfAction: 'Focused time-varying magnetic pulses (1.5–3 Tesla) induce cortical currents: high-frequency (10–20 Hz) excites hypoactive Left DLPFC; low-frequency (1 Hz) inhibits Right DLPFC.',
    protocolAndDosing: 'NO anesthesia required; patient remains awake. Standard protocol: 20–37 min/session; modern iTBS (intermittent theta-burst): 3 minutes! 5 days/week for 4–6 weeks (20–30 sessions).',
    efficacyRate: 'Approximately 40–55% clinical response and 25–35% remission in treatment-resistant depression.',
    adverseEffectsAndManagement: 'Transient scalp discomfort/tapping pain (20–30%), mild tension headache. Seizure risk is extremely rare (<1 in 10,000 sessions).',
    contraindications: [
      'Ferromagnetic metallic implants in the head/neck (cochlear implants, aneurysm clips, shrapnel). Dental fillings are NOT a contraindication.',
      'Intracranial electrodes or pacemakers (evaluate distance/device safety).'
    ]
  },
  {
    name: 'Intranasal Esketamine (Spravato) & IV Ketamine',
    modality: 'Ketamin & Esketamin',
    keyIndications: [
      'Treatment-Resistant Depression (TRD)',
      'MDD with Acute Suicidal Ideation or Behavior (rapid symptom relief; licensing and reimbursement vary by country)'
    ],
    mechanismOfAction: 'Non-competitive NMDA receptor antagonism disinhibiting GABAergic interneurons, triggering a glutamate surge, AMPA receptor activation, and mTOR-mediated synaptogenesis.',
    protocolAndDosing: 'Esketamine (Spravato): 28 mg nasal devices (56 mg or 84 mg dose) administered in clinic with >=2 HOURS post-dose BP and dissociation monitoring. Weeks 1–4: twice weekly; Weeks 5–8: weekly; maintenance every 1–2 weeks.',
    efficacyRate: 'Rapid antidepressant onset within hours to days; response rates vary by cohort and concomitant oral antidepressant.',
    adverseEffectsAndManagement: 'Transient dissociation (resolves within 60–90 min), transient blood pressure elevation (avg +15–20 mmHg), nausea, dizziness.',
    contraindications: [
      'Aneurysmal vascular disease (thoracic/abdominal aortic or intracranial aneurysm)',
      'History of intracerebral hemorrhage',
      'Uncontrolled severe hypertension'
    ]
  }
];

export const SIDE_EFFECT_MANAGEMENT_DATA_EN: SideEffectManagement[] = [
  {
    syndrome: 'Acute Dystonic Reaction',
    culpritDrugs: ['High-potency typical antipsychotics (Haloperidol, Fluphenazine)', 'Risperidone', 'Metoclopramide'],
    clinicalPresentation: 'Sudden onset within 24–72 hours of neck spasm (torticollis), upward eye deviation (oculogyric crisis), jaw locking, or laryngospasm.',
    firstLineAction: 'Reassure the patient and family (do not mistake for functional/psychotic behavior). Immediately verify airway patency.',
    pharmacologicalAntidote: 'BIPERIDEN 5 mg IM or slow IV (or Benztropine 1–2 mg / Diphenhydramine 25–50 mg IM/IV) — resolves dramatically within minutes. Repeat after 30 min if needed, followed by 3–7 days oral anticholinergic prophylaxis.'
  },
  {
    syndrome: 'Akathisia (Inner Restlessness & Motor Compulsion)',
    culpritDrugs: ['Aripiprazole (especially rapid titration)', 'Haloperidol', 'Risperidone', 'Lurasidone'],
    clinicalPresentation: 'Intolerable inner restlessness in the legs, constant pacing, foot tapping. Often misread as worsening psychosis, leading to dose escalation and surging suicide risk!',
    firstLineAction: 'Promptly lower the antipsychotic dose or switch to a lower-akathisia agent (Quetiapine, Olanzapine).',
    pharmacologicalAntidote: '1st Choice: PROPRANOLOL (20–80 mg/day divided; check asthma/bradycardia). 2nd Choice: Short-term low-dose Benzodiazepine (Lorazepam 1–2 mg) or Mirtazapine (7.5–15 mg) / Cyproheptadine.'
  },
  {
    syndrome: 'Drug-Induced Parkinsonism',
    culpritDrugs: ['Haloperidol', 'High-dose Risperidone (>4–6 mg)', 'Paliperidone'],
    clinicalPresentation: 'Bradykinesia, masked facies (hypomimia), shuffling gait, resting pill-rolling tremor, cogwheel rigidity.',
    firstLineAction: 'Reduce antipsychotic dose or switch to lower-EPS atypical agent.',
    pharmacologicalAntidote: 'Oral BIPERIDEN (2–6 mg/day divided) / Benztropine or AMANTADINE (100–200 mg/day). Trial tapering off anticholinergics after 3 months to avoid chronic cognitive harm.'
  },
  {
    syndrome: 'Tardive Dyskinesia (TD)',
    culpritDrugs: ['Long-term typical and atypical antipsychotic exposure (higher risk in older women)'],
    clinicalPresentation: 'Involuntary oro-bucco-lingual chewing, lip smacking, fly-catcher tongue protrusion, piano-playing finger movements. Disappears during sleep; worsens with stress.',
    firstLineAction: 'Switch offending antipsychotic to CLOZAPINE or quetiapine if clinically feasible. WARNING: Anticholinergics (Biperiden) WORSEN tardive dyskinesia!',
    pharmacologicalAntidote: 'VMAT-2 Inhibitors: DEUTETRABENAZINE or VALBENAZINE (first-line evidence-based international treatments; verify local licensing). Evidence for Vitamin E or Ginkgo is limited.'
  },
  {
    syndrome: 'Hyperprolactinemia & Galactorrhea / Amenorrhea',
    culpritDrugs: ['Risperidone', 'Paliperidone', 'Amisulpride', 'Haloperidol'],
    clinicalPresentation: 'Galactorrhea, amenorrhea, infertility, long-term osteoporosis in women; gynecomastia, low libido, and erectile dysfunction in men.',
    firstLineAction: 'Measure serum prolactin (if >200 ng/mL, order Pituitary MRI to rule out prolactinoma).',
    pharmacologicalAntidote: 'Add low-dose ARIPIPRAZOLE augmentation (2.5–5 mg/day lowers prolactin rapidly via D2 partial agonism) or switch to a prolactin-sparing agent (Quetiapine, Olanzapine, Aripiprazole).'
  }
];

export const CLINICAL_TABLES_SEVERITY_EN: Record<string, string> = {
  'Çok Yüksek': 'Very High',
  'Yüksek': 'High',
  'Orta': 'Moderate',
  'Düşük': 'Low',
  'Çok Düşük': 'Very Low',
  'Düşürür (Agonist)': 'Lowers (Partial Agonist)',
  'Çok Hızlı': 'Very Rapid',
  'Hızlı': 'Rapid',
  'Yavaş': 'Slow',
  'Doğrudan Geçiş (Direct Switch)': 'Direct Switch',
  'Çapraz Azaltma (Cross-Taper)': 'Cross-Taper',
  'Yıkama Süresi Gerekir (Washout)': 'Washout Required',
  'Bilinen TdP Riski (Known Risk)': 'Known Risk of TdP',
  'Olası TdP Riski (Possible Risk)': 'Possible Risk of TdP',
  'Koşullu TdP Riski (Conditional Risk)': 'Conditional Risk of TdP'
};

export const ANTIPSYCHOTIC_EQUIVALENCE_DATA_EN: AntipsychoticEquivalence[] = [
  { genericName: 'Chlorpromazine (Reference)', chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.cpz, olanzapineEq: 150, sedation: 'Çok Yüksek', epsRisk: 'Orta', metabolicRisk: 'Yüksek', prolactinElevation: 'Orta' },
  { genericName: 'Haloperidol', chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.haloperidol, olanzapineEq: 2.5, sedation: 'Düşük', epsRisk: 'Çok Yüksek', metabolicRisk: 'Düşük', prolactinElevation: 'Yüksek' },
  { genericName: 'Olanzapine', chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.olanzapine, olanzapineEq: 5, sedation: 'Yüksek', epsRisk: 'Düşük', metabolicRisk: 'Çok Yüksek', prolactinElevation: 'Düşük' },
  { genericName: 'Risperidone', chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.risperidone, olanzapineEq: 2, sedation: 'Orta', epsRisk: 'Yüksek', metabolicRisk: 'Orta', prolactinElevation: 'Çok Yüksek' },
  { genericName: 'Quetiapine', chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.quetiapine, olanzapineEq: 150, sedation: 'Çok Yüksek', epsRisk: 'Çok Düşük', metabolicRisk: 'Yüksek', prolactinElevation: 'Çok Düşük' },
  { genericName: 'Aripiprazole', chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.aripiprazole, olanzapineEq: 7.5, sedation: 'Düşük', epsRisk: 'Düşük', metabolicRisk: 'Düşük', prolactinElevation: 'Düşürür (Agonist)' },
  { genericName: 'Clozapine', chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.clozapine, olanzapineEq: 150, sedation: 'Çok Yüksek', epsRisk: 'Çok Düşük', metabolicRisk: 'Çok Yüksek', prolactinElevation: 'Çok Düşük' },
  { genericName: 'Paliperidone', chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.paliperidone, olanzapineEq: 3, sedation: 'Düşük', epsRisk: 'Orta', metabolicRisk: 'Orta', prolactinElevation: 'Çok Yüksek' },
  { genericName: 'Ziprasidone', chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.ziprasidone, olanzapineEq: 60, sedation: 'Orta', epsRisk: 'Orta', metabolicRisk: 'Düşük', prolactinElevation: 'Orta' },
  { genericName: 'Amisulpride', chlorpromazineEq: ANTIPSYCHOTIC_CPZ_EQUIVALENCE_BY_ID.amisulpride, olanzapineEq: 200, sedation: 'Düşük', epsRisk: 'Orta', metabolicRisk: 'Düşük', prolactinElevation: 'Çok Yüksek' }
];

export const EMERGENCY_DIFFERENTIAL_DATA_EN: EmergencyDifferentialRow[] = [
  {
    feature: 'Triggering Agents',
    serotoninSyndrome: 'SSRIs, SNRIs, MAOIs, Tramadol, Triptans, Linezolid, IV Methylene Blue, MDMA',
    nms: 'D2 antagonists (Typical & Atypical Antipsychotics, Metoclopramide) or abrupt withdrawal of dopaminergic drugs (Levodopa)',
    anticholinergicToxicity: 'Antihistamines, Tricyclic Antidepressants (TCAs), Biperiden, Atropine, Scopolamine',
    malignantHyperthermia: 'Volatile inhalation anesthetics (Halothane, Sevoflurane), Succinylcholine'
  },
  {
    feature: 'Time to Onset',
    serotoninSyndrome: 'Typically rapid (within hours, most cases <24h)',
    nms: 'Usually subacute/gradual (days to weeks)',
    anticholinergicToxicity: 'Rapid (usually within 1–2 hours)',
    malignantHyperthermia: 'Immediate perioperative or within minutes to hours'
  },
  {
    feature: 'Muscle Tone & Neuromuscular Signs',
    serotoninSyndrome: 'Prominent lower-extremity CLONUS (spontaneous/inducible/ocular), hyperreflexia, tremor (Hunter criteria require serotonergic exposure)',
    nms: 'Severe generalized "Lead-pipe" rigidity, bradykinesia, hyporeflexia',
    anticholinergicToxicity: 'May show myoclonus or fasciculations; marked rigidity is NOT expected',
    malignantHyperthermia: 'Severe generalized rigidity (including masseter spasm)'
  },
  {
    feature: 'Pupils',
    serotoninSyndrome: 'Mydriatic (dilated)',
    nms: 'Usually normal size',
    anticholinergicToxicity: 'Markedly dilated, poorly reactive mydriasis',
    malignantHyperthermia: 'Variable / Normal'
  },
  {
    feature: 'Skin & Mucosa',
    serotoninSyndrome: 'PROFUSE SWEATING (diaphoresis), warm moist skin',
    nms: 'Pale, diaphoretic, or hot skin',
    anticholinergicToxicity: 'BONE-DRY SKIN & MUCOSA, hot flushed skin ("red as a beet, dry as a bone")',
    malignantHyperthermia: 'Cyanotic, mottled, diaphoretic, or hot skin'
  },
  {
    feature: 'Bowel Sounds',
    serotoninSyndrome: 'HYPERACTIVE bowel sounds, diarrhea, abdominal cramping',
    nms: 'Hypoactive or normal bowel sounds',
    anticholinergicToxicity: 'HYPOACTIVE OR ABSENT bowel sounds, ileus, urinary retention',
    malignantHyperthermia: 'Hypoactive'
  },
  {
    feature: 'Laboratory Findings',
    serotoninSyndrome: 'Mild–moderate leukocytosis and CK elevation; metabolic acidosis in severe cases',
    nms: 'Markedly elevated CK (often >1,000 U/L), leukocytosis, myoglobinuria',
    anticholinergicToxicity: 'Usually normal labs (rhabdomyolysis in severe cases; check QRS >100 ms in TCA overdose!)',
    malignantHyperthermia: 'Very high CK, hyperkalemia, severe respiratory and metabolic acidosis'
  },
  {
    feature: 'Specific Hospital Emergency Treatment',
    serotoninSyndrome: 'Immediately stop serotonergic drugs + supportive care, cooling, Benzodiazepines; consider Cyproheptadine in moderate–severe cases (ED/ICU)',
    nms: 'Immediately stop D2 blockers + intensive hydration & cooling + Bromocriptine or Dantrolene in selected severe cases + BZD/ECT if refractory (ED/ICU)',
    anticholinergicToxicity: 'Supportive care, cooling, catheterization; Physostigmine ONLY in monitored ED under toxicology guidance after excluding TCA/QRS >=100 ms',
    malignantHyperthermia: 'IV DANTROLENE Sodium + 100% Oxygen + Hyperventilation + Active cooling (OR/ICU)'
  }
];

export const ANTIDEPRESSANT_SWITCH_DATA_EN: AntidepressantSwitchStrategy[] = [
  {
    fromClass: 'SSRI (excluding Fluoxetine; e.g., Sertraline, Escitalopram)',
    toClass: 'Another SSRI (excluding Fluoxetine)',
    strategy: 'Doğrudan Geçiş (Direct Switch)',
    washoutDays: 0,
    instructions: 'Per NHS SPS principles, next-day direct switch or brief cross-taper is feasible at low–moderate doses; use gradual tapering after high doses or paroxetine.'
  },
  {
    fromClass: 'SSRI (excluding Fluoxetine) or SNRI',
    toClass: 'SNRI / SSRI (Venlafaxine, Duloxetine)',
    strategy: 'Çapraz Azaltma (Cross-Taper)',
    washoutDays: 0,
    instructions: 'Taper source drug according to half-life and individual withdrawal risk (slower over weeks for paroxetine/venlafaxine) while starting the new drug low and monitoring serotonergic load.'
  },
  {
    fromClass: 'Fluoxetine',
    toClass: 'Other SSRI / SNRI / TCA / Most Antidepressants',
    strategy: 'Yıkama Süresi Gerekir (Washout)',
    washoutDays: 4,
    instructions: 'NHS SPS Warning: Do NOT start the new drug the day fluoxetine stops! Stop fluoxetine, wait at least 4–7 days, then start the new agent at its lowest dose. Active norfluoxetine persists 5–6 weeks with strong CYP2D6 inhibition.'
  },
  {
    fromClass: 'Any SSRI / SNRI / Clomipramine (excluding Fluoxetine)',
    toClass: 'Irreversible MAOI (Tranylcypromine / Phenelzine)',
    strategy: 'Yıkama Süresi Gerekir (Washout)',
    washoutDays: 14,
    instructions: 'TO PREVENT FATAL SEROTONIN SYNDROME: Require at least 14 DAYS washout after standard SSRIs/SNRIs/clomipramine. After FLUOXETINE, wait AT LEAST 5–6 WEEKS (35–42 days)!'
  },
  {
    fromClass: 'SSRI / SNRI (excluding Fluoxetine)',
    toClass: 'RIMA (Moclobemide — Reversible MAO-A Inhibitor)',
    strategy: 'Yıkama Süresi Gerekir (Washout)',
    washoutDays: 7,
    instructions: 'Taper and stop the prior antidepressant, then wait ~5 half-lives (typically 4–7 days; >=5 weeks after fluoxetine!) before starting moclobemide.'
  },
  {
    fromClass: 'MAOI (Irreversible vs RIMA Moclobemide)',
    toClass: 'SSRI / SNRI / TCA',
    strategy: 'Yıkama Süresi Gerekir (Washout)',
    washoutDays: 14,
    instructions: 'Wait AT LEAST 14 DAYS after irreversible MAOIs for enzyme regeneration; after reversible Moclobemide, 24–48 hours washout is typically sufficient.'
  },
  {
    fromClass: 'SSRI (excluding Paroxetine/Fluoxetine) or SNRI',
    toClass: 'Vortioxetine',
    strategy: 'Çapraz Azaltma (Cross-Taper)',
    washoutDays: 0,
    instructions: 'Individualize direct switch vs cross-taper by agent and dose. Respect 4–7 day wait after fluoxetine and max 10 mg/day vortioxetine ceiling while strong CYP2D6 inhibitors clear.'
  },
  {
    fromClass: 'SSRI / SNRI / Clomipramine / MAOI',
    toClass: 'Linezolid or IV Methylene Blue (Reversible Non-Selective MAOI)',
    strategy: 'Yıkama Süresi Gerekir (Washout)',
    washoutDays: 14,
    instructions: 'ACUTE/ICU WARNING: Both linezolid and IV methylene blue possess reversible MAOI activity and risk fatal serotonin syndrome with serotonergic antidepressants. Require a 14-day washout (5 weeks after fluoxetine) for non-urgent use; if life-saving emergency use is required, stop the antidepressant immediately, monitor intensively for serotonin toxicity, and wait >=24 hours after the last linezolid/methylene blue dose before restarting.'
  },
  {
    fromClass: 'Long-Term Antidepressant (especially Paroxetine, Venlafaxine, Duloxetine)',
    toClass: 'Discontinuation — Hyperbolic Tapering (Maudsley 2024 / NICE NG222)',
    strategy: 'Çapraz Azaltma (Cross-Taper)',
    washoutDays: 0,
    instructions: 'Per The Maudsley Deprescribing Guidelines (Horowitz & Taylor, 2024) and NICE NG222, SERT/NET occupancy is hyperbolic: equal linear mg cuts trigger steep occupancy drops at low doses. Taper proportionally (10%–25% of current dose every 2–4 weeks) using liquid/micro-dosing at the tail end over weeks to months, distinguishing withdrawal from relapse.'
  }
];

export const BENZODIAZEPINE_DATA_EN: BenzodiazepineEquivalence[] = [
  {
    name: 'Diazepam',
    equivalentDose: 10,
    halfLifeHours: '20–100+ hours (with active nordiazepam)',
    onset: 'Hızlı',
    activeMetabolite: true,
    clinicalUse: 'Alcohol withdrawal, status epilepticus, and reference agent for benzodiazepine tapering (risk of accumulation in cirrhosis and older adults).'
  },
  {
    name: 'Alprazolam',
    equivalentDose: 0.5,
    halfLifeHours: '11–15 hours',
    onset: 'Çok Hızlı',
    activeMetabolite: false,
    clinicalUse: 'Approximate Ashton ratio 0.5 mg ≈ 10 mg diazepam (literature range 10–20x). Short half-life leads to interdose rebound anxiety and high withdrawal risk.'
  },
  {
    name: 'Lorazepam',
    equivalentDose: 1,
    halfLifeHours: '10–20 hours',
    onset: 'Orta',
    activeMetabolite: false,
    clinicalUse: 'Approximate Ashton ratio 1 mg ≈ 10 mg diazepam (literature range 5–10x). Cleared via direct glucuronidation ("LOT" group), relatively preferred in hepatic impairment and older adults.'
  },
  {
    name: 'Clonazepam',
    equivalentDose: 0.5,
    halfLifeHours: '30–40 hours',
    onset: 'Orta',
    activeMetabolite: false,
    clinicalUse: 'Approximate Ashton ratio 0.5 mg ≈ 10 mg diazepam (literature range 10–20x). Long half-life; per ASAM 2025, taper very slowly (5–10% every 2–4 weeks) after long-term use.'
  }
];

export const CLOZAPINE_ANC_PROTOCOL_EN = {
  title: 'Clozapine Absolute Neutrophil Count (ANC) Monitoring Protocol',
  summary:
    'The US FDA eliminated centralized Clozapine REMS on June 13, 2025, but the boxed warning and routine clinical ANC monitoring remain active. The Sept 2025 EMA PRAC/CHMP DHPC reduced long-term European testing frequency for non-neutropenic patients, while national TITCK and UK MHRA schedules remain independently mandatory (do not merge jurisdictions into one identical threshold table).',
  frequency:
    'Jurisdiction Split — EMA Sept 2025 DHPC (no prior neutropenia): weekly weeks 1–18 → every 4 weeks weeks 19–52 → every 12 weeks year 2 → annually after 2 years | US FDA DailyMed: weekly 6 mo → biweekly 6–12 mo → monthly | TITCK / MHRA: consult active national SmPC registries. Interruption/Restart (FDA DailyMed Sec. 2.6): 1 day missed → 40–50% dose; 2 days → ~25%; >2 days (>48h) → restart at 12.5 mg (verify national SmPC nuances).',
  jurisdictionSchedules: [
    {
      jurisdiction: 'US FDA (DailyMed)',
      schedule: 'Centralized REMS ended June 13, 2025, while clinical ANC surveillance continues: weekly 6 mo → biweekly 6–12 mo → monthly; dedicated Benign Ethnic Neutropenia (Duffy-null) pathways apply.'
    },
    {
      jurisdiction: 'EU EMA (PRAC/CHMP Sept 2025 DHPC)',
      schedule: 'For patients without neutropenia: weekly weeks 1–18 → every 4 weeks weeks 19–52 → every 12 weeks year 2 → annually after 2 years (confirm local national implementation).'
    },
    {
      jurisdiction: 'Turkey (TITCK) & UK (MHRA)',
      schedule: 'Neither FDA REMS removal nor EMA DHPC automatically alters local TITCK SmPC or UK MHRA monitoring schedules and interruption cutoffs.'
    }
  ],
  zones: [
    {
      color: 'Normal Range (Jurisdiction-Specific Cutoffs)',
      ancRange: 'General population: ANC >= 1500 /mm³ · Duffy-null / Benign Ethnic Neutropenia (BEN) pathway: ANC >= 1000 /mm³ (per verified baseline)',
      action: 'Continue clozapine on the applicable regional monitoring schedule and screen for fever/sore throat/infection at every contact.'
    },
    {
      color: 'Amber (Mild–Moderate Neutropenia — Intensified Monitoring or Temporary Hold)',
      ancRange: 'General: ANC 1000–1499 /mm³ · BEN / Duffy-null pathway (FDA): ANC 500–999 /mm³',
      action: 'Under US FDA labeling, monitor ANC 3× weekly until >=1500 (or >=1000 in BEN); however, national MHRA/TITCK/SmPC rules may mandate temporary interruption below 1500 /mm³ (or WBC <3000) — follow local SmPC.'
    },
    {
      color: 'Red (Severe Neutropenia / Agranulocytosis)',
      ancRange: 'General: ANC < 1000 /mm³ (<500 severe agranulocytosis) · BEN / Duffy-null pathway: ANC < 500 /mm³',
      action: 'IMMEDIATELY DISCONTINUE CLOZAPINE! Monitor closely for infection, consult hematology, consider G-CSF; any rechallenge requires exceptional risk–benefit and hematology consensus (restart at 12.5 mg if >48h interruption per DailyMed 2.6).'
    }
  ]
};

export const LITHIUM_LEVEL_PROTOCOL_EN = {
  title: 'Serum Lithium Level & EXTRIP Toxicity Management Guide',
  samplingTime: 'Draw blood EXACTLY 12 HOURS AFTER THE LAST DOSE (12h trough level; steady state reached after ~5 days at constant dose).',
  levels: [
    { range: '0.6–0.8 mEq/L', status: 'Therapeutic Maintenance Target', clinicalNote: 'Standard long-term maintenance target range (some patients need 0.8–1.0 mEq/L; older adults typically 0.4–0.6/0.8 mEq/L).' },
    { range: '0.8–1.2 mEq/L', status: 'Acute Mania Target', clinicalNote: 'Target range for acute manic episode control. Tremor and GI side effects are more frequent.' },
    { range: '1.2–1.5 mEq/L', status: 'Warning Threshold / Borderline High', clinicalNote: 'Requires clinical evaluation, hydration check, and dose revision. Neurotoxicity can begin at these levels in chronic accumulation!' },
    { range: '1.5–2.5 mEq/L', status: 'Mild–Moderate Toxicity (Often More Severe in Chronic Exposure)', clinicalNote: 'Coarse tremor, dysarthria, ataxia, nystagmus, hyperreflexia, confusion, GI symptoms. Give 0.9% NaCl hydration and track serial levels.' },
    { range: '> 2.5–4.0 mEq/L', status: 'Severe Toxicity (Clinical Signs Drive Urgency)', clinicalNote: 'Confusion, myoclonus, seizures, arrhythmias, or renal injury may occur. Treat the clinical presentation, not just the number.' },
    { range: 'EXTRIP Hemodialysis Criteria', status: 'URGENT HEMODIALYSIS INDICATION (EXTRIP 2015)', clinicalNote: 'RECOMMENDED: >4.0 mEq/L + renal impairment OR impaired consciousness, seizures, or life-threatening dysrhythmia at any level. SUGGESTED: >5.0 mEq/L, significant confusion, or >36h expected to reach <1.0 mEq/L. Monitor serial post-dialysis rebound levels.' }
  ]
};

export const QTC_RISK_DATA_EN: QtcRiskItem[] = [
  {
    drug: 'Citalopram / Escitalopram',
    drugClass: 'SSRI',
    credibleMedsCategory: 'Bilinen TdP Riski (Known Risk)',
    meanQcProlongation: 'Dose-dependent mild–moderate QTc prolongation (higher risk >40 mg citalopram or >20 mg escitalopram)',
    clinicalRecommendation: 'Citalopram adult max 40 mg/day (>60 yrs / CYP2C19 PM: 20 mg/day); escitalopram >65 yrs / hepatic impairment ceiling 10 mg/day. Obtain baseline ECG and K/Mg in at-risk patients.'
  },
  {
    drug: 'Haloperidol (especially IV)',
    drugClass: 'Typical Antipsychotic',
    credibleMedsCategory: 'Bilinen TdP Riski (Known Risk)',
    meanQcProlongation: 'Dose- and route-dependent (high-dose IV carries substantial TdP risk)',
    clinicalRecommendation: 'IV haloperidol is off-label with high arrhythmia risk requiring continuous ECG monitoring. Oral/IM routes carry lower risk but still warrant electrolyte/ECG vigilance.'
  },
  {
    drug: 'Thioridazine / Pimozide / Ziprasidone / Sertindole',
    drugClass: 'Typical / Atypical Antipsychotic',
    credibleMedsCategory: 'Bilinen TdP Riski (Known Risk)',
    meanQcProlongation: 'Prominent within-class QTc prolongation (+15–25+ ms reported)',
    clinicalRecommendation: 'Thioridazine was withdrawn for arrhythmia risk. Pimozide and Sertindole have strict ECG/CYP restrictions; Ziprasidone is contraindicated in known QT prolongation.'
  },
  {
    drug: 'Tricyclic Antidepressants (Amitriptyline, Clomipramine, Imipramine)',
    drugClass: 'TCA',
    credibleMedsCategory: 'Koşullu TdP Riski (Conditional Risk)',
    meanQcProlongation: 'Prolongs QTc and especially widens QRS in overdose',
    clinicalRecommendation: 'Fast Na+ channel blockade causes QRS widening plus agent-dependent (conditional/possible) TdP risk. Baseline ECG recommended for cardiac disease or age >40.'
  },
  {
    drug: 'Quetiapine / Olanzapine / Risperidone',
    drugClass: 'Atypical Antipsychotic',
    credibleMedsCategory: 'Olası TdP Riski (Possible Risk)',
    meanQcProlongation: 'Usually mild–moderate QTc shift (~+5 to +10 ms)',
    clinicalRecommendation: 'Relatively low risk in therapeutic monotherapy, but risk rises in quetiapine overdose, hypokalemia, or co-administration with other QTc-prolonging drugs.'
  },
  {
    drug: 'Aripiprazole / Lurasidone',
    drugClass: 'Atypical Antipsychotic',
    credibleMedsCategory: 'Koşullu TdP Riski (Conditional Risk)',
    meanQcProlongation: 'Minimal QTc effect (0 to ~+4 ms)',
    clinicalRecommendation: 'Among the lowest-QTc-risk antipsychotics; still exercise caution with multiple QT-prolonging agents or electrolyte disturbances.'
  }
];

export const RENAL_HEPATIC_DATA_EN: RenalHepaticAdjustment[] = [
  {
    drug: 'Lithium',
    classType: 'Mood Stabilizer',
    renalDosing: 'Marked accumulation in reduced eGFR! Low starting dose + frequent 12h troughs in mild–moderate CKD; generally CONTRAINDICATED in severe/ESRD (specialist dialysis protocol only).',
    hepaticDosing: 'Not hepatically metabolized; no hepatic dose adjustment (monitor ascites/fluid balance).',
    keyRule: 'Directly dependent on renal clearance. Mandatory eGFR, electrolytes, and 12-hour serum lithium monitoring.'
  },
  {
    drug: 'Valproate',
    classType: 'Mood Stabilizer',
    renalDosing: 'Usually no dose adjustment; free fraction rises in hypoalbuminemia/CKD (check free level if toxicity suspected).',
    hepaticDosing: 'STRICTLY CONTRAINDICATED in active acute/chronic liver disease or severe hepatic impairment.',
    keyRule: 'Monitor LFTs at baseline and follow-up (and serum ammonia if somnolence/confusion occurs) due to hepatotoxicity and hyperammonemic encephalopathy.'
  },
  {
    drug: 'Paliperidone',
    classType: 'Atypical Antipsychotic',
    renalDosing: 'CrCl 50–80 mL/min: oral max 6 mg/day; CrCl 10–50: oral max 3 mg/day; CrCl <10 not recommended (LAI depots not recommended if CrCl <50).',
    hepaticDosing: 'No adjustment in mild–moderate hepatic impairment; limited data in severe impairment.',
    keyRule: '59% excreted unchanged renally; far more dependent on kidney function than risperidone.'
  },
  {
    drug: 'Duloxetine',
    classType: 'SNRI',
    renalDosing: 'DO NOT USE in severe renal impairment (CrCl <30 mL/min).',
    hepaticDosing: 'CONTRAINDICATED in any chronic liver disease or hepatic impairment.',
    keyRule: 'Plasma exposure rises markedly in hepatic impairment with increased hepatotoxicity risk.'
  },
  {
    drug: 'Gabapentin / Pregabalin',
    classType: 'Gabapentinoid (Alpha-2-Delta Ligand)',
    renalDosing: 'Mandatory stepwise dose reduction per SmPC when CrCl <60 mL/min; supplemental post-hemodialysis dose required.',
    hepaticDosing: 'Not hepatically metabolized; no adjustment needed.',
    keyRule: 'Excreted entirely renally. Risk of respiratory depression and myoclonus in older adults or with opioids/BZDs.'
  },
  {
    drug: 'Benzodiazepines (Lorazepam / Oxazepam)',
    classType: 'Benzodiazepine',
    renalDosing: 'Use low-to-moderate starting doses and monitor sedation.',
    hepaticDosing: 'Glucuronidated agents ("LOT": Lorazepam, Oxazepam, Temazepam) are relatively preferred in liver disease, yet still require low doses due to hepatic encephalopathy risk.',
    keyRule: 'Long-acting CYP-metabolized agents (diazepam, chlordiazepoxide) accumulate in cirrhosis and can precipitate coma.'
  }
];

export const CYP_MATRIX_DATA_EN: CypMatrixRow[] = [
  {
    enzyme: 'CYP1A2',
    majorSubstrates: ['Clozapine', 'Olanzapine', 'Duloxetine', 'Agomelatine', 'Theophylline'],
    strongInhibitors: ['Fluvoxamine', 'Ciprofloxacin'],
    strongInducers: ['Tobacco / Cigarette smoke (Polycyclic aromatic hydrocarbons)', 'Carbamazepine'],
    clinicalSignificance: 'Smoking cessation can sharply raise clozapine and olanzapine levels (close TDM needed). Fluvoxamine + Agomelatine/Duloxetine/Tizanidine is contraindicated; avoid Clozapine + Fluvoxamine unless specialist-supervised.'
  },
  {
    enzyme: 'CYP2D6',
    majorSubstrates: ['Risperidone', 'Aripiprazole', 'Haloperidol', 'Venlafaxine', 'Atomoxetine', 'Vortioxetine', 'Tamoxifen (prodrug!)'],
    strongInhibitors: ['Fluoxetine', 'Paroxetine', 'Bupropion', 'Quinidine'],
    strongInducers: ['Classically refractory to pharmacologic induction (primary determinant is genetic polymorphism: Poor / Ultrarapid metabolizers)'],
    clinicalSignificance: 'With Fluoxetine, Paroxetine, or Bupropion: cap Vortioxetine at 10 mg/day; Risperidone/Aripiprazole/Atomoxetine levels rise; Tamoxifen active metabolite endoxifen drops markedly.'
  },
  {
    enzyme: 'CYP3A4',
    majorSubstrates: ['Quetiapine', 'Lurasidone', 'Cariprazine', 'Aripiprazole', 'Alprazolam', 'Midazolam', 'Pimozide'],
    strongInhibitors: ['Ketoconazole / Itraconazole', 'Clarithromycin', 'Ritonavir', 'Grapefruit juice'],
    strongInducers: ['Carbamazepine', 'Rifampin', "St. John's Wort", 'Phenytoin'],
    clinicalSignificance: "Carbamazepine or St. John's Wort markedly lowers Quetiapine/Lurasidone/Cariprazine levels causing relapse; strong CYP3A4 inhibitors are STRICTLY contraindicated with Lurasidone and Pimozide."
  },
  {
    enzyme: 'CYP2C19',
    majorSubstrates: ['Citalopram', 'Escitalopram', 'Sertraline', 'Diazepam', 'Clopidogrel (prodrug)'],
    strongInhibitors: ['Fluvoxamine', 'Omeprazole / Esomeprazole (moderate/clinically meaningful)', 'Fluconazole'],
    strongInducers: ['Rifampin', 'Carbamazepine', "St. John's Wort"],
    clinicalSignificance: 'Omeprazole/esomeprazole or fluvoxamine can meaningfully raise citalopram/escitalopram plasma levels; EMA/MHRA advise reducing maximum dose and monitoring ECG/QTc.'
  }
];

export const METABOLIC_MONITORING_PROTOCOL_EN = {
  title: 'Antipsychotic Metabolic Syndrome Monitoring Schedule (ADA / APA)',
  description: 'Screening protocol for weight gain, diabetes, and dyslipidemia with second-generation antipsychotics.',
  schedule: [
    { parameter: 'Personal & Family History', baseline: 'Yes', week4: '-', week8: '-', week12: '-', annually: 'Annually' },
    { parameter: 'Weight & Body Mass Index (BMI)', baseline: 'Yes', week4: 'Yes', week8: 'Yes', week12: 'Yes', annually: 'Every 3 months' },
    { parameter: 'Waist Circumference', baseline: 'Yes', week4: '-', week8: '-', week12: '-', annually: 'Annually' },
    { parameter: 'Blood Pressure', baseline: 'Yes', week4: '-', week8: '-', week12: 'Yes', annually: 'Annually' },
    { parameter: 'Fasting Plasma Glucose / HbA1c', baseline: 'Yes', week4: '-', week8: '-', week12: 'Yes', annually: 'Annually' },
    { parameter: 'Fasting Lipid Profile (Cholesterol, Triglycerides)', baseline: 'Yes', week4: '-', week8: '-', week12: 'Yes', annually: 'Annually (every 6 mo if at risk)' }
  ]
};

export const PSYCHIATRIC_INTERVIEW_GUIDELINES_EN: InterviewGuideline[] = [
  {
    phase: '1. Opening & Frame (0–5 min)',
    title: 'Trust, Therapeutic Alliance & Setting the Frame',
    goals: [
      'Reduce patient anxiety and clarify the purpose of the evaluation',
      'Explain confidentiality boundaries (except imminent danger to self or others)',
      'Define the interview timeframe upfront (e.g., 45–50 minutes)'
    ],
    keyQuestions: [
      '"What brings you in today? What have you been experiencing?"',
      '"Did you come of your own accord, or at a family member\'s request?"',
      '"What are you hoping to get out of our meeting today?"'
    ],
    clinicalPearls: [
      'Allow 3–5 minutes of uninterrupted open-ended speech at the start; most diagnostic clues emerge in spontaneous narrative.',
      'In paranoid or suspicious patients, avoid prolonged direct staring and avoid taking notes with your back turned.'
    ]
  },
  {
    phase: '2. History of Present Illness (HPI)',
    title: 'Onset, Precipitants & Course of Symptoms',
    goals: [
      'Determine acute vs insidious onset',
      'Establish temporal links with life stressors, losses, trauma, or substance use',
      'Identify highest prior level of functioning (premorbid baseline)'
    ],
    keyQuestions: [
      '"Exactly when did these symptoms start, and how was life beforehand?"',
      '"Do symptoms fluctuate at certain times of day (e.g., worse in the morning)?"',
      '"How has this affected your work, studies, and relationships?"'
    ],
    clinicalPearls: [
      'Always inquire specifically about neurovegetative depression signs (early morning awakening, appetite loss, reduced libido, diurnal mood variation).'
    ]
  },
  {
    phase: '3. Past Psychiatric & Family History',
    title: 'Prior Episodes, Medication Trials & Genetic Loading',
    goals: [
      'Identify prior depressive, manic/hypomanic, or psychotic episodes and hospitalizations',
      'Document prior psychotropics, doses, duration, response, and adverse effects',
      'Assess first- and second-degree family history of psychiatric illness, substance use, or suicide'
    ],
    keyQuestions: [
      '"Have you ever had a similar episode before, and what treatments helped?"',
      '"Have you ever had 3–4 days needing very little sleep while feeling unusually energized, spending heavily, or starting big projects (hypomania screen)?"',
      '"Has anyone in your family received mental health treatment or attempted suicide?"'
    ],
    clinicalPearls: [
      'Screen EVERY depressed patient for prior hypomania (talkativeness, heightened energy/libido, decreased need for sleep); starting antidepressant monotherapy in Bipolar I disorder risks manic switch or rapid cycling.'
    ]
  },
  {
    phase: '4. Medical History & Substance Screening',
    title: 'Organic Comorbidities, Medications & Substance Use',
    goals: [
      'Identify thyroid disease, neurological disorders (epilepsy, stroke), diabetes, and cardiac conditions',
      'Review all prescription and OTC drugs (steroids, beta-blockers, hormonal therapies)',
      'Quantify alcohol, cannabis, stimulants, caffeine, and nicotine non-judgmentally'
    ],
    keyQuestions: [
      '"Do you regularly take any blood pressure, thyroid, steroid, or stomach medications?"',
      '"Do you ever use alcohol or other substances to unwind or help you sleep?"'
    ],
    clinicalPearls: [
      'Use normalizing phrasing rather than yes/no interrogation: "How many drinks do you typically have in a week?" instead of "Do you drink?"'
    ]
  }
];

export const ORGANIC_WORKUP_DATA_EN: WorkupPanel[] = [
  {
    panelName: 'First-Episode Psychosis (FEP)',
    indication: 'First lifetime presentation of psychotic symptoms (delusions, hallucinations, disorganization).',
    mandatoryTests: [
      { test: 'Complete Blood Count (CBC)', rationale: 'Screen for infection, anemia, or hematologic malignancy' },
      { test: 'Serum Electrolytes (Na, K, Ca, Mg)', rationale: 'Hyponatremia or hypercalcemia can cause psychosis/confusion' },
      { test: 'Fasting Glucose, BUN, Creatinine', rationale: 'Uremia, DKA, and baseline renal function' },
      { test: 'Liver Function Tests (AST, ALT, Bilirubin)', rationale: 'Hepatic encephalopathy and pre-antipsychotic baseline' },
      { test: 'TSH & Free T4', rationale: 'Myxedema madness, hyperthyroid psychosis' },
      { test: 'Vitamin B12 & Folate', rationale: 'Subacute combined degeneration and megaloblastic psychosis' },
      { test: 'Comprehensive Urine Toxicology', rationale: 'Synthetic cannabinoids, methamphetamine, cocaine intoxication' },
      { test: 'Syphilis Serology (VDRL / RPR)', rationale: 'Exclude neurosyphilis (general paresis)' }
    ],
    extendedTests: [
      { test: 'Anti-TPO / Anti-Thyroglobulin', rationale: 'Hashimoto Encephalopathy (steroid-responsive encephalopathy)' },
      { test: 'Anti-NMDA Receptor & Autoimmune Encephalitis Panel (CSF/Serum)', rationale: 'Especially in young women with rapid onset, dysautonomia, or catatonia' },
      { test: 'Serum Ceruloplasmin & 24-Hr Urine Copper', rationale: 'Wilson Disease (<35 yrs, tremor, atypical psychosis, Kayser-Fleischer ring)' },
      { test: 'HIV Serology (Anti-HIV)', rationale: 'HIV-associated neurocognitive disorder and CNS opportunistic infections' }
    ],
    neuroimagingAndEeg: [
      { modality: 'Brain MRI (With & Without Contrast)', indicationRule: 'Strongly indicated for atypical/late onset, focal neurological deficits, head trauma, or suspected organic pathology; routine scanning in typical young FEP is guided by clinical judgment.' },
      { modality: 'Routine & Sleep-Deprived EEG', indicationRule: 'Indicated for fluctuating consciousness, olfactory/gustatory hallucinations (uncinate fits), or suspected seizure activity.' }
    ]
  },
  {
    panelName: 'Acute Delirium & Rapid Cognitive Decline',
    indication: 'Fluctuating consciousness, acute inattention, or subacute dementia developing over days to weeks.',
    mandatoryTests: [
      { test: 'Urinalysis & Urine Culture', rationale: 'Asymptomatic UTI is the #1 trigger of delirium in older adults' },
      { test: 'Arterial / Venous Blood Gas (SpO2, pO2, pCO2)', rationale: 'Hypoxia and hypercapnic encephalopathy (COPD exacerbation)' },
      { test: 'Electrolytes & Corrected Calcium', rationale: 'Malignancy-related hypercalcemia or hyponatremia' },
      { test: 'C-Reactive Protein (CRP) & Procalcitonin', rationale: 'Occult sepsis and systemic inflammation' },
      { test: '12-Lead ECG', rationale: 'Silent myocardial infarction or arrhythmias' }
    ],
    extendedTests: [
      { test: 'Lumbar Puncture (Opening Pressure, Cell Count, Chemistry, Viral PCR)', rationale: 'Fever, meningismus, or unexplained neurological deficit' },
      { test: 'Autoantibodies (ANA, Anti-dsDNA, Anti-Ro/La)', rationale: 'CNS Lupus (SLE cerebritis)' }
    ],
    neuroimagingAndEeg: [
      { modality: 'Non-Contrast Head CT (Urgent)', indicationRule: 'Within 1 hour for acute focal deficits, head trauma history, or anticoagulated older adults to exclude subdural hematoma.' },
      { modality: 'EEG', indicationRule: 'Lifesaving when Non-Convulsive Status Epilepticus (NCSE) is suspected in obtunded or unresponsive patients.' }
    ]
  },
  {
    panelName: 'First Manic Episode (New-Onset Bipolar Spectrum)',
    indication: 'First lifetime episode of elation, grandiosity, decreased sleep need, and psychomotor acceleration (especially >40 years).',
    mandatoryTests: [
      { test: 'Urine Drug Screen (Stimulants)', rationale: 'Methamphetamine, cocaine, or high-dose/non-prescribed stimulant intoxication' },
      { test: 'Thyroid Panel (fT3, fT4, TSH)', rationale: 'Thyrotoxicosis mimicking acute mania' },
      { test: 'Medication Review', rationale: 'Corticosteroids, isoniazid (INH), or dopaminergic agents' }
    ],
    extendedTests: [
      { test: 'Autoimmune & Vasculitis Workup', rationale: 'CNS vasculitis can present with late-onset mania' }
    ],
    neuroimagingAndEeg: [
      { modality: 'Brain MRI', indicationRule: 'Strongly recommended in first-onset mania over age 40 to rule out right-hemisphere, frontal, or basal ganglia lesions (secondary mania).' }
    ]
  }
];

export const SUICIDE_RISK_MATRIX_EN: SuicideRiskAssessmentMatrix[] = [
  {
    riskLevel: 'Düşük Risk',
    clinicalFeatures: [
      'Passive wish to die ("I wish I would not wake up")',
      'NO concrete plan or active intent',
      'Strong protective factors (children, faith, future orientation)',
      'Good social support network and cooperative alliance'
    ],
    recommendedAction: 'Close outpatient follow-up (within 3–7 days). Collaborative Stanley-Brown Safety Plan. Share emergency crisis numbers (112 / 988 / hospital psychiatric ED). Prescribe limited medication quantities with safety in mind.',
    disposition: 'Outpatient Clinic Follow-Up'
  },
  {
    riskLevel: 'Orta Risk',
    clinicalFeatures: [
      'Active suicidal ideation without an immediate concrete action plan or intent',
      'Marked hopelessness, anhedonia, or chronic physical pain',
      'History of prior suicide attempt (non-recent)',
      'Limited protective factors'
    ],
    recommendedAction: 'Same-day or within-48-hour review. Engage family and secure lethal means at home (medications, firearms, sharps). Intensive psychotherapeutic support; discuss voluntary hospitalization.',
    disposition: 'Intensive Outpatient Monitoring or Voluntary Admission Evaluation'
  },
  {
    riskLevel: 'Yüksek / Kritik Risk',
    clinicalFeatures: [
      'Active suicidal intent with a CONCRETE PLAN (chosen method, farewell note, preparatory acts)',
      'Immediate access to lethal means',
      'Severe agitation, akathisia, or intolerable psychological pain ("psychache")',
      'Psychotic symptoms (especially command auditory hallucinations to self-harm)',
      'Complete lack of social support or refusal to engage'
    ],
    recommendedAction: 'NEVER LEAVE PATIENT ALONE (continuous 1:1 observation, even in restroom). Remove all hazards/sharps. Urgent inpatient psychiatric admission; if refused, apply emergency protective measures and initiate legal/judicial notification (e.g., TMK 432).',
    disposition: 'Urgent Inpatient Closed Psychiatric Unit Admission'
  }
];
