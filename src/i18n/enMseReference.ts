import type {
  MedicolegalItem,
  DiagnosticTensionPoint,
  DocumentationCorrection,
  MSECaseExample
} from '../types';

export const TURKISH_MEDICOLEGAL_DATA_EN: MedicolegalItem[] = [
  {
    norm: 'TMK 405 (Turkish Civil Code)',
    situation: 'Inability to manage personal affairs, need for continuous assistance, or danger to others’ safety due to mental illness or intellectual disability.',
    mseDocumentation: 'Reality testing, executive functioning, ADL/IADL, financial/personal decision errors, and dangerousness.',
    recommendedReportLanguage: 'Current symptoms significantly impair the individual’s capacity to manage affairs and make safe decisions; clinical impairment may warrant legal guardianship evaluation under TMK Art. 405.'
  },
  {
    norm: 'TMK 406 (Turkish Civil Code)',
    situation: 'Risk of impoverishing self or family due to prodigality, alcohol/substance dependence, or severe mismanagement.',
    mseDocumentation: 'Chronicity of substance dependence, financial/familial harm, self-care deficits, and safety threats.',
    recommendedReportLanguage: 'Substance/alcohol use disorder is associated with severe functional and financial deterioration and may warrant assessment under TMK Art. 406.'
  },
  {
    norm: 'TMK 409 (Turkish Civil Code)',
    situation: 'Procedural safeguard prior to restriction: an MSE alone is insufficient; an official medical board report is legally mandatory.',
    mseDocumentation: 'Hearing status, formal medical board referral, objective cognitive/psychiatric testing.',
    recommendedReportLanguage: 'An official multidisciplinary medical board report is legally required prior to civil restriction based on mental illness/disability.'
  },
  {
    norm: 'TMK 426 (Turkish Civil Code)',
    situation: 'Urgent, task-specific legal representation (conflict of interest or temporary representation gap).',
    mseDocumentation: 'Specific urgent legal/financial task requiring bounded representation (e.g., estate or litigation).',
    recommendedReportLanguage: 'Rather than full guardianship, a targeted representation gap exists that may warrant appointment of a limited trustee (kayyım).'
  },
  {
    norm: 'TMK 429 (Turkish Civil Code)',
    situation: 'Legal advisorship restricting only specific high-stakes transactions (litigation, real estate, borrowing) without full guardianship.',
    mseDocumentation: 'Decision-specific reasoning regarding property, contracts, negotiable instruments, and debt.',
    recommendedReportLanguage: 'Rather than revoking legal capacity entirely, targeted support via a legal advisor for specific financial/legal acts may be considered.'
  },
  {
    norm: 'TMK 432 (Turkish Civil Code)',
    situation: 'Protective deprivation of liberty for mental illness/addiction posing public or personal danger where no less restrictive alternative exists (adjudicated by the Civil Court of Peace).',
    mseDocumentation: 'Acute dangerousness, insufficiency of less restrictive alternatives, need for personal protection, and clinical justification.',
    recommendedReportLanguage: 'Less restrictive options appear insufficient to safeguard the patient and public; a clinical opinion report may be submitted to the competent Civil Court of Peace under TMK Art. 432.'
  },
  {
    norm: 'TCK 32 (Turkish Penal Code)',
    situation: 'Criminal responsibility: inability to perceive the legal meaning/consequences of an act or markedly diminished capacity to direct conduct due to mental illness.',
    mseDocumentation: 'Perception of legal meaning/consequences, behavioral volition, and psychotic motivation at the time of the offense.',
    recommendedReportLanguage: 'Clinical evaluation documents the degree to which mental illness affected perceptual and volitional capacities, leaving final legal determination to the court.'
  },
  {
    norm: 'TCK 34 (Turkish Penal Code)',
    situation: 'Offense committed under voluntary alcohol or drug intoxication (does not qualify for TCK 32 mental-illness exemption).',
    mseDocumentation: 'Clear distinction between transient substance intoxication at the event and an independent persistent psychotic disorder.',
    recommendedReportLanguage: 'Transient acute intoxication at the time of the incident must be differentiated from persistent underlying psychiatric illness.'
  },
  {
    norm: 'TCK 57 (Turkish Penal Code)',
    situation: 'Security measures specific to mentally ill offenders and certain addictions (protection and treatment in high-security psychiatric facilities).',
    mseDocumentation: 'Dangerousness, psychiatric treatment indication, and ongoing public safety risk.',
    recommendedReportLanguage: 'Treatment and public-protection needs may be evaluated within forensic security measures under TCK Art. 57.'
  },
  {
    norm: 'Patient Rights Reg. Art. 24–25',
    situation: 'Informed consent is foundational for medical intervention; however, immediate life-saving emergency care proceeds without prior consent when life is imminently threatened.',
    mseDocumentation: 'Decision-making capacity, informed consent status, and documented life-threatening emergency.',
    recommendedReportLanguage: 'Informed-consent capacity was assessed; due to imminent life-threatening emergency, urgent medical intervention was initiated without delay.'
  }
];

export const DIAGNOSTIC_TENSION_POINTS_DATA_EN: DiagnosticTensionPoint[] = [
  {
    issue: 'Circumstantiality vs Tangentiality',
    patternA: 'Detours into excessive irrelevant detail yet eventually returns to answer the core question.',
    patternB: 'Drifts off the prompt onto side tracks and never returns to answer the original question.',
    highYieldDistinction: 'Whether the patient actually lands on the original target question at the end.'
  },
  {
    issue: 'Flight of Ideas vs Loose Associations',
    patternA: 'Rapid thought flow where rapid superficial, punning, or sound links remain traceable.',
    patternB: 'Logical and conceptual bridges between sequential clauses dissolve completely.',
    highYieldDistinction: 'Is velocity primary (mania) or is conceptual logic itself fragmented (schizophrenia)?'
  },
  {
    issue: 'Racing Thoughts vs Pressure of Speech',
    patternA: 'Subjective internal experience of accelerated thinking ("my mind won’t slow down").',
    patternB: 'Observable rapid, loud, difficult-to-interrupt verbal output.',
    highYieldDistinction: 'Document subjective thought speed and observed speech output separately.'
  },
  {
    issue: 'Thought Blocking vs Retrieval Pause',
    patternA: 'Abrupt mid-sentence halt where the train of thought vanishes completely.',
    patternB: 'Pauses while searching for a word or memory while retaining the overall goal.',
    highYieldDistinction: 'Sudden blanking of thought (psychosis) vs word-retrieval lag (cognitive/anxiety).'
  },
  {
    issue: 'Obsession vs Delusion',
    patternA: 'Intrusive, repetitive, typically ego-dystonic thought provoking resistance or neutralizing rituals.',
    patternB: 'High-conviction, ego-syntonic fixed belief impervious to counter-evidence.',
    highYieldDistinction: 'Ego-dystonicity, conviction level, and openness to alternative explanations.'
  },
  {
    issue: 'Overvalued Idea vs Delusion',
    patternA: 'Strongly held, identity-congruent belief allowing limited doubt, below absolute delusional certainty.',
    patternB: 'Fixed belief totally resistant to counter-evidence with impaired reality testing.',
    highYieldDistinction: 'Degree of persuadability and preserved reality testing.'
  },
  {
    issue: 'Depressive Rumination vs Obsession',
    patternA: 'Passive, ego-syntonic brooding over past losses, regrets, and sadness.',
    patternB: 'Unwanted, ego-dystonic intrusive thought triggering acute anxiety and compulsions.',
    highYieldDistinction: 'Rumination dwells on past grief; obsessions intrude abruptly and trigger rituals.'
  },
  {
    issue: 'Worry vs Obsession',
    patternA: 'Verbal chain of future-oriented everyday concerns (finances, health, work).',
    patternB: 'More bizarre, taboo, magical, or absurd themes tied to rituals and thought-action fusion.',
    highYieldDistinction: 'Worry maps to realistic life domains; obsessions are intrusive and ritual-linked.'
  },
  {
    issue: 'Acoasm (Elementary Auditory Hallucination) vs Tinnitus',
    patternA: 'Unformed clicks, bangs, hums, or whistles without external source (psychiatric or aura).',
    patternB: 'Continuous high-pitched ringing/buzzing typically otologic or cochlear in origin.',
    highYieldDistinction: 'Differentiate via laterality, hearing loss, and audiologic evaluation.'
  },
  {
    issue: 'Auditory Illusion vs Auditory Verbal Hallucination (AVH)',
    patternA: 'A real ambient sound (fan, wind) is misheard as whispering or speech.',
    patternB: 'Distinct voices are heard in the complete absence of external auditory stimuli.',
    highYieldDistinction: 'Determine whether an actual physical sound source was present.'
  },
  {
    issue: 'Functional Hallucination vs Illusion',
    patternA: 'The real stimulus is perceived accurately AND simultaneously triggers a separate hallucination (running water triggers clear voices).',
    patternB: 'The real stimulus itself is misperceived as something else (running water sounds like whispering).',
    highYieldDistinction: 'Whether the real stimulus is perceived accurately alongside an added hallucination.'
  },
  {
    issue: 'Pseudohallucination vs Hallucination',
    patternA: 'Historically described as internal-space localization ("inside my head") or preserved insight.',
    patternB: 'External-space localization experienced with full sensory vividness like real perception.',
    highYieldDistinction: 'In modern notes, describe localization (internal vs external) and insight explicitly instead of ambiguous labels.'
  },
  {
    issue: 'Flashback vs Visual Hallucination',
    patternA: 'Traumatic event replays with autonomic arousal and a felt sense that it is happening now.',
    patternB: 'Novel visual perception unrelated to re-experiencing a past traumatic memory.',
    highYieldDistinction: 'Trauma content, cues/triggers, and multimodal re-experiencing.'
  },
  {
    issue: 'Lilliputian Hallucination vs Micropsia',
    patternA: 'Seeing miniature people or animals where no real object exists.',
    patternB: 'Real physical objects appear abnormally shrunken (Alice in Wonderland phenomenon).',
    highYieldDistinction: 'Presence or absence of an actual external object (hallucination vs visual distortion).'
  },
  {
    issue: 'Autoscopy vs Heautoscopy',
    patternA: 'Sees a double of one’s body externally while self-perspective remains anchored in the physical body.',
    patternB: 'Sees a double with split or ambiguous self-identification ("which one is really me?").',
    highYieldDistinction: 'Ask directly: "Where were you located—which body felt like you?"'
  },
  {
    issue: 'Depersonalization vs Schizophrenia Self-Disorder',
    patternA: 'Sense of detachment from self while reality testing remains intact ("as if I’m unreal").',
    patternB: 'Fundamental breakdown of thought ownership or agency (passivity phenomena).',
    highYieldDistinction: 'External agency attribution (passivity), ipseity disturbance, and intact "as-if" insight.'
  },
  {
    issue: 'Negative Symptoms vs Depression',
    patternA: 'Avolition, alogia, and affective blunting without prominent subjective grief or sadness.',
    patternB: 'Pervasive sadness, hopelessness, guilt, diurnal mood variation, and tearfulness.',
    highYieldDistinction: 'Presence of subjective psychic pain/grief and affective reactivity.'
  },
  {
    issue: 'Negative Symptoms vs Antipsychotic Parkinsonism',
    patternA: 'Primary intrinsic reduction in spontaneous motivation and emotional expression.',
    patternB: 'Bradykinesia, masked facies, limb rigidity, and resting tremor from D2 blockade.',
    highYieldDistinction: 'Hands-on muscle tone (rigidity) and neurological motor examination.'
  },
  {
    issue: 'Borderline Affective Lability vs Bipolar Mood Episode',
    patternA: 'Rapid emotional shifts over minutes to hours triggered by interpersonal rejection/abandonment.',
    patternB: 'Sustained syndromal episodes over days to weeks with reduced need for sleep and high energy.',
    highYieldDistinction: 'Temporal architecture (hours vs days/weeks) and true circadian sleep-need drop.'
  },
  {
    issue: 'ADHD vs Hypomania',
    patternA: 'Chronic lifelong trait of inattention, restlessness, and impulsivity since childhood.',
    patternB: 'Episodic state change clearly distinct from baseline with energized reduced need for sleep.',
    highYieldDistinction: 'Is there a clear departure from baseline with decreased need for sleep without fatigue?'
  },
  {
    issue: 'Delirium vs Primary Psychosis',
    patternA: 'Acute onset (hours/days), fluctuating alertness and attention, and disorientation.',
    patternB: 'More gradual onset, relatively stable alertness/attention, and generally preserved orientation.',
    highYieldDistinction: 'Bedside attention testing + diurnal fluctuation + organic medical workup.'
  },
  {
    issue: 'Catatonia vs Severe Melancholic Depression',
    patternA: 'Waxy flexibility, catalepsy, negativism, echophenomena, mutism, and staring.',
    patternB: 'Psychomotor slowing, deep grief, and guilt without specific catatonic motor signs.',
    highYieldDistinction: 'Active bedside BFCRS maneuvers (catalepsy, mitgehen, waxy flexibility).'
  },
  {
    issue: 'Akathisia vs Anxiety',
    patternA: 'Compelling inner urge to move the legs, inability to sit still, pacing linked to medication start/increase.',
    patternB: 'Cognitive worry, dread, and somatic tension without a primary motor compulsion to pace.',
    highYieldDistinction: 'Ask "What happens if you try to stay completely still?" and verify antipsychotic timing.'
  },
  {
    issue: 'Capgras Syndrome vs Prosopagnosia',
    patternA: 'Recognizes the loved one’s face accurately yet holds a fixed delusion they are an impostor.',
    patternB: 'Cannot visually recognize faces due to cortical lesion, yet recognizes the person immediately by voice.',
    highYieldDistinction: 'Intact facial recognition with delusional misidentification vs pure visual agnosia.'
  },
  {
    issue: 'Somatic Hallucination vs Somatic Delusion',
    patternA: 'Perceives an actual physical sensation inside the body (organs twisting, electrical current).',
    patternB: 'Holds an unshakable false belief of bodily disease or defect without necessary tactile perception.',
    highYieldDistinction: 'Ask: "Do you physically feel that happening, or do you believe it is occurring?"'
  },
  {
    issue: 'Formication vs Delusional Infestation (Ekbom Syndrome)',
    patternA: 'Tactile sensory perception of insects crawling on or beneath the skin.',
    patternB: 'Fixed delusional conviction that parasites are infesting the body.',
    highYieldDistinction: 'Evaluate and document the sensory perception and the fixed belief separately.'
  }
];

export const MSE_DOCUMENTATION_ERRORS_DATA_EN: DocumentationCorrection[] = [
  {
    commonError: '"Alert, oriented, cooperative"',
    whyProblematic: 'Omits behavior, attention, risk, speech, thought form/content, and perception; provides zero medicolegal protection.',
    betterPractice: 'Write a concise operational MSE covering at least 6–8 domains (Consciousness, Behavior, Speech, Mood/Affect, Thought, Perception, Cognition, Insight/Judgment).'
  },
  {
    commonError: '"Affect inappropriate"',
    whyProblematic: 'Fails to specify whether affect clashed with reported mood or spoken topic.',
    betterPractice: '"Smiled and giggled while describing a parent’s recent death, markedly incongruent with spoken content."'
  },
  {
    commonError: '"No insight"',
    whyProblematic: 'A binary label obscures which dimension of insight is impaired.',
    betterPractice: '"Denies psychiatric illness and need for treatment, attributing auditory voices entirely to external surveillance."'
  },
  {
    commonError: '"Poor judgment"',
    whyProblematic: 'Lacks concrete behavioral evidence and reads as an unsupported opinion.',
    betterPractice: '"Real-world judgment markedly impaired over the past 48 hours as evidenced by reckless spending and driving after 3 sleepless nights."'
  },
  {
    commonError: '"No delusions"',
    whyProblematic: 'Frequently documented superficially without explicit screening of specific themes.',
    betterPractice: '"Direct inquiry for persecutory, referential, grandiose, jealous, and somatic delusions was negative."'
  },
  {
    commonError: '"No hallucinations"',
    whyProblematic: 'Overlooks sensory modalities, elementary acoasms, commands, and behavioral observation.',
    betterPractice: '"Denied auditory, visual, tactile, or olfactory hallucinations; no observable responding to internal stimuli."'
  },
  {
    commonError: '"MMSE normal / Cognition intact"',
    whyProblematic: 'High-reserve or early MCI patients can score normally on brief screens despite real decline.',
    betterPractice: '"Brief screening score was within normal range; given high premorbid reserve and collateral memory concerns, formal neuropsychological testing is planned."'
  },
  {
    commonError: '"Not suicidal"',
    whyProblematic: 'Single-word shorthand fails to document passive death wish, method, plan, intent, or means access.',
    betterPractice: '"Endorsed passive death wish; denied active suicidal ideation, plan, intent, or preparatory acts; no access to lethal means and intact help-seeking."'
  }
];

export const MSE_CASE_EXAMPLES_DATA_EN: MSECaseExample[] = [
  {
    id: 'case_mania_psychosis',
    title: 'Case 1: Mania with Psychotic Features',
    vignette: '29-year-old male brought in after 5 days with virtually no sleep, reckless spending, and insisting to family that he coded "world-saving software" while heads of state track him.',
    fullMSE: `Consciousness/Alertness: Alert. Attention easily pulled by environmental cues; difficulty sustaining focus on interview prompts.
Appearance & Behavior: Appears younger than stated age, brightly and flamboyantly dressed, well-groomed. Eye contact overly fixed and intrusive. Psychomotor activity markedly elevated; unable to stay seated, pacing repeatedly. Superficially cooperative yet constantly interrupts.
Speech: Increased quantity, markedly rapid, loud, and pressured; very difficult to interrupt.
Mood: "Fantastic—I’m about to make history."
Affect: Euphoric–irritable quality; high intensity; broad range; labile; hyper-reactive to cues; congruent with stated mood.
Thought Process: Flight of ideas, tangentiality, occasional clang associations.
Thought Content: Systematized grandiose and referential delusions. Denies passive or active suicidal ideation. Escalating irritability when challenged; no specific homicidal plan reported.
Perception: Denies auditory/visual hallucinations; no observed responding to internal stimuli.
Cognition: Oriented to person, place, and time; situational orientation distorted by grandiose mission. Attention and executive control impaired.
Insight: Absent (Level 1); denies illness and refuses treatment.
Judgment: Markedly impaired by recent reckless spending, sleep-deprived driving, and severe family conflict.
Reliability: Moderate; grandiosity and elevated mood increase risk of embellishment.`,
    clinicalImpression: 'Acute manic episode with psychotic features; high financial, social, and behavioral safety risk.',
    shortNotation: 'Affect: euphoric/irritable, high intensity, broad range, labile. TP: Flight of ideas + tangentiality. Insight: absent; judgment: impaired.',
    acuteAction: 'Inpatient psychiatric admission indicated; initiate antipsychotic + mood stabilizer protocol, calm/safety plan, and hydration.'
  },
  {
    id: 'case_delirium',
    title: 'Case 2: Delirium (Internal Medicine Consult)',
    vignette: '76-year-old female admitted for pneumonia develops fluctuating alertness over 24 hours, reports "insects and strangers in the room," and shows sleep–wake reversal.',
    fullMSE: `Consciousness/Alertness: Fluctuating alertness; lethargic at onset, rousing transiently to verbal prompts. Marked clouding of consciousness.
Appearance & Behavior: Fair hospital grooming. Brief, fleeting eye contact. Psychomotor activity fluctuates between restless picking and slowing.
Speech: Markedly prolonged response latency; low volume, brief and intermittently slurred phrases.
Mood: Unable to articulate reliably; stated "I’m scared" with frightened gaze.
Affect: Fearful/dysphoric quality; moderate intensity; restricted range; labile; partially reactive.
Thought Process: Disorganized and easily derailed; unable to maintain goal-directed flow.
Thought Content: No systematized delusions; acute misinterpretations of environmental threat.
Perception: Vivid formed visual hallucinations of insects on walls/sheets (zoopsia) and visual illusions mistaking curtains for people.
Cognition: Oriented to person; disoriented to place and time. Unable to recite months backward. 4AT Score: 8 (suggestive of delirium). CAM: Positive.
Insight: Absent; experiences visual phenomena as immediate physical reality.
Judgment: Cannot be reliably assessed given acute confusional state.
Reliability: Low due to severe acute attentional and consciousness impairment.`,
    clinicalImpression: 'Acute-onset fluctuating attention and awareness consistent with Delirium; prioritize underlying medical workup.',
    acuteAction: 'Check vitals, capillary glucose, SpO2, electrolytes, medication list (anticholinergic burden), infection markers, and non-pharmacologic reorientation/safety.'
  },
  {
    id: 'case_catatonia',
    title: 'Case 3: Catatonia (Acute Psychiatry)',
    vignette: '34-year-old female brought by family after 3 days of complete mutism, prolonged immobility in bed, and total refusal of oral fluids and food.',
    fullMSE: `Consciousness/Alertness: Appears awake/alert yet shows virtually no spontaneous engagement with surroundings.
Appearance & Behavior: Neglected self-care, dry oral mucosa. Prolonged unresponsive staring and immobility. Maintains an unusual elevated arm posture for minutes (posturing).
Psychomotor: Mild initial plastic resistance to passive movement (waxy flexibility). Exhibits passive resistance and negativism to examination instructions.
Speech: No spontaneous or prompted verbal output (mutism).
Mood: Not directly assessable; nodded dimly indicating feeling "bad."
Affect: Markedly restricted and immobile; low intensity; minimal reactivity.
Thought Process: Not directly assessable due to mutism.
Thought Content: Limited facial cues suggest distress; overt delusions unassessable.
Perception: No behavioral evidence of hallucinations observed.
Cognition: Orientation appears grossly intact; formal attention/memory testing precluded by mutism.
Insight/Judgment: Cannot be reliably assessed at present.
BFCRS Screen: Positive across initial 14 items—mutism (3), staring (2), posturing (2), negativism (2), withdrawal (3) (Total screen: 12).`,
    clinicalImpression: 'Clinical catatonia syndrome carrying high risk of dehydration, malnutrition, pressure injury, and DVT.',
    acuteAction: 'Treated as acute medical-psychiatric emergency: IV access, hydration, CK/electrolytes, lorazepam challenge test (1–2 mg IV/SL), and early ECT readiness.'
  }
];

export const MSE_RED_FLAGS_DATA_EN = [
  {
    title: 'Acute Fluctuating Attention + Disorientation',
    suspectedSyndrome: 'DELIRIUM',
    immediateAction: 'Check vitals, capillary glucose, SpO2, medication review (anticholinergic/sedative burden), infection screen (urinalysis, CXR), 4AT/CAM, and medical consult.'
  },
  {
    title: 'Visual / Tactile Hallucinations + Coarse Tremor + Autonomic Hyperactivity',
    suspectedSyndrome: 'ALCOHOL WITHDRAWAL / DELIRIUM TREMENS',
    immediateAction: 'Score CIWA-Ar, give parenteral Thiamine (B1) 100–500 mg promptly with glucose fluids (never delaying urgent hypoglycemia treatment), start benzodiazepine protocol (diazepam/lorazepam), monitor vitals, admit.'
  },
  {
    title: 'Bradypnea + Miosis + Depressed Consciousness (Classic Triad)',
    suspectedSyndrome: 'OPIOID OVERDOSE / TOXICITY',
    immediateAction: 'Airway/breathing/circulation (ABC), immediate Naloxone (0.4–2 mg IV/IM/Intranasal), ventilatory support, ICU readiness.'
  },
  {
    title: 'Mutism + Staring + Posturing + Waxy Flexibility / Negativism',
    suspectedSyndrome: 'CATATONIA (Malignant Catatonia / NMS Risk)',
    immediateAction: 'BFCRS screen, monitor fever/autonomic instability, check serum CK, administer lorazepam challenge (1–2 mg IV/SL), prepare early ECT pathway.'
  },
  {
    title: 'Command Hallucinations + Active Suicide/Homicide Intent + Lethal Means Access',
    suspectedSyndrome: 'HIGH ACUTE SUICIDE / VIOLENCE RISK',
    immediateAction: 'Never leave patient alone, clear room of hazards, initiate continuous 1:1 observation, urgent inpatient admission/safety protocol; judicial notification (e.g., TMK 432) if legally indicated.'
  },
  {
    title: 'New-Onset Seizure / Focal Neurological Deficit / Rapid Cognitive Collapse',
    suspectedSyndrome: 'ORGANIC / NEUROLOGICAL PATHOLOGY (Stroke, Tumor, Autoimmune)',
    immediateAction: 'Emergent Head CT / Brain MRI, neurology consultation, autoimmune encephalitis and metabolic panels.'
  },
  {
    title: 'Late-Onset First Psychosis (>40 Years) + Visual/Olfactory Hallucinations',
    suspectedSyndrome: 'ORGANIC / NEURODEGENERATIVE ETIOLOGY',
    immediateAction: 'Expanded medical labs (B12, Folate, TSH, VDRL/RPR, ANA), structural neuroimaging (MRI), and EEG.'
  }
];

export const PROFESSOR_FULL_TEMPLATE_EN = `Mental Status Examination (MSE):

Interview Context:
Patient was evaluated in the [Emergency Department / Outpatient Clinic / Consult-Liaison / Inpatient Unit], presenting [voluntarily / with family / via emergency services]. Primary informant: [patient / collateral / chart]; collateral history [obtained / unavailable].

Consciousness & Attention:
During interview, patient was [Alert / Somnolent / Lethargic / Stuporous]. Fluctuation in alertness: [absent / present]. Attention tested via [months backward / serial 7s]: [intact / impaired]. Distractibility: [absent / prominent]. Orientation: Person [intact], Place [intact], Time [intact / day-month impaired], Situation [intact / delusionally distorted].

General Appearance & Behavior:
Apparent age [matches chronological age / older than stated]. Nutrition and hydration [preserved / cachectic]. Self-care and hygiene [intact / markedly neglected]. Attire [appropriate / inappropriate / flamboyant / bizarre] for season and setting. Eye contact [natural / reduced / piercing / vacant]. Facial expression [natural / hypomimic / grimacing]. Posture and gait [natural / slumped / parkinsonian / catatonic]. Attitude [cooperative / guarded / hostile / overfamiliar]; interpersonal boundaries [preserved / disinhibited].

Psychomotor & Motor Findings:
Psychomotor activity [normal / retarded / agitated / pacing]. Abnormal involuntary movements [tremor / dystonia / dyskinesia / tics]: [absent / observed]. Catatonia screen (mutism, staring, posturing, waxy flexibility, negativism): [negative / positive].

Speech & Language:
Quantity [normal / increased / poverty of speech], rate [normal / pressured / slowed], volume [modulated / quiet / loud], prosody [natural / monotone-aprosodic], response latency [normal / prolonged]. Articulation and fluency [clear / dysarthric].

Mood:
In the patient’s own words: "[Insert verbatim quote here]". Predominant mood quality: [euthymic / depressed / euphoric / irritable / dysphoric].

Affect:
Quality [euthymic / dysphoric / anxious / euphoric]; intensity [moderate / high / blunted]; range [full / restricted / flat]; reactivity [reactive / non-reactive]; stability [stable / labile]; appropriateness to topic [appropriate / incongruent]; congruence with stated mood [congruent / incongruent].

Thought Process:
[Linear and goal-directed / circumstantial / tangential / loose associations / flight of ideas / thought blocking / incoherent].

Thought Content:
Delusions (persecutory / referential / grandiose / somatic / jealous / nihilistic / passivity-control): [none elicited / present with high conviction and behavioral impact]. Obsessions, compulsions, or overvalued ideas: [absent / present].
Suicide Risk Assessment: Passive death wish [absent / present]; active suicidal ideation [absent / present]; method [none / ...]; plan and intent [none / firm]; preparatory behavior [none]; protective factors [family, beliefs, treatment alliance].
Homicidal Ideation: Specific target, intent, plan, or lethal means access [denied / present].

Perception:
Auditory (acoasm / verbal AVH / command), visual, tactile, or olfactory hallucinations: [denied / present]. Illusions: [absent]. Depersonalization / derealization: [absent].

Bedside Cognition:
Immediate registration [3/3]. 5-minute delayed recall [3/3]. Working memory [intact]. Executive functioning (clock draw, proverb abstraction) [intact / concrete]. MMSE / MoCA score: [ /30].

Insight & Judgment:
Insight: [Full (Level 6) / Partial / Absent (Denial)]. Symptom attribution to illness [intact / absent]. Treatment acceptance [accepts / refuses].
Judgment: Recent real-world decisions and hypothetical reasoning [intact / impaired due to reckless spending and high-risk behavior].

Reliability:
History appears [high / moderate / low] in reliability based on internal consistency and collateral alignment. Limiting factors: [none / delusional distortion / attentional impairment].`;
