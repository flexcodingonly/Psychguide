// Complete English clinical monographs for the 44 disorders added in Phase 02

export interface CuratedEnDisorderDetail {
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

export const CURATED_EN_DISORDERS_EXPANSION: Record<string, CuratedEnDisorderDetail> = {
  rad_attachment: {
    summary:
      'Consistent pattern of emotionally withdrawn, inhibited behavior toward adult caregivers developing in early childhood following severe caregiving neglect or institutional deprivation.',
    durationRequired: 'Evident before age 5 years; developmental age must be ≥ 9 months.',
    coreCriteria: [
      'Minimal or absent seeking of comfort when distressed and minimal response to comforting by caregivers.',
      'Limited social and emotional responsiveness, reduced positive affect, and unexplained irritability, sadness, or fearfulness.',
      'Documented history of extremes of insufficient care (social neglect, repeated caregiver changes, or unusual institutional settings limiting selective attachments).'
    ],
    exclusions: [
      'Must NOT meet criteria for Autism Spectrum Disorder (ASD), where restricted/repetitive behaviors and primary social-communication deficits are present independent of neglect.'
    ],
    subtypesOrSpecifiers: ['Persistent (≥ 12 months)', 'Severe (markedly exhibits all core symptoms)'],
    differentialDiagnosis: [
      'Autism Spectrum Disorder (does not require pathogenic neglect and features restricted/stereotyped interests)',
      'Disinhibited Social Engagement Disorder (indiscriminate sociability toward unfamiliar adults rather than emotional withdrawal)'
    ],
    firstLineTreatments: [
      'Psychotherapy & Placement: Establish a stable, emotionally attuned primary caregiving environment alongside attachment-focused caregiver-child interventions (Attachment and Biobehavioral Catch-up [ABC], Child-Parent Psychotherapy — AACAP / NICE NG26).',
      'Pharmacotherapy: No psychotropic medication treats RAD; coercive "holding therapies" are strictly contraindicated.'
    ],
    clinicalPearls: [
      'The decisive intervention is safe, permanent caregiving placement combined with caregiver sensitivity coaching.',
      'Unlike DSED, RAD signs frequently remit dramatically once a nurturing, consistent attachment relationship is established.'
    ],
    dsm5TrNotes: 'Classified under Trauma- and Stressor-Related Disorders; requires developmental age ≥ 9 months and onset before age 5.',
    icd11Notes: 'ICD-11 (6B44) emphasizes that signs improve rapidly when placed into responsive caregiving.'
  },
  dsed_social_engagement: {
    summary:
      'Pattern of culturally inappropriate, overly familiar verbal or physical approach toward unfamiliar adults and willingness to depart with strangers following early severe social neglect.',
    durationRequired: 'Developmental age ≥ 9 months; persists independently of acute social boundary cues.',
    coreCriteria: [
      '≥ 2 features: reduced/absent reticence with unfamiliar adults, overly familiar verbal/physical behavior, diminished checking back with caregiver in unfamiliar settings, willingness to go off with an unfamiliar adult.',
      'Behavior is not limited to generalized impulsivity as in ADHD but specifically reflects social boundary disinhibition.',
      'History of severe insufficient care or institutional deprivation in early childhood.'
    ],
    exclusions: ['Differentiate from uncomplicated ADHD impulsivity, although DSED and ADHD can co-occur.'],
    subtypesOrSpecifiers: ['Persistent (≥ 12 months)', 'Severe'],
    differentialDiagnosis: [
      'Attention-Deficit/Hyperactivity Disorder (ADHD involves broader motor/cognitive impulsivity without the specific attachment-neglect history)'
    ],
    firstLineTreatments: [
      'Psychotherapy & Support: Consistent structured caregiving, caregiver psychoeducation on personal safety boundaries, and social-emotional regulation therapy (NICE NG26 / AACAP).'
    ],
    clinicalPearls: [
      'Unlike RAD, disinhibited social behaviors in DSED often persist even years after transition into stable adoptive or foster families, requiring ongoing safety supervision.'
    ],
    dsm5TrNotes: 'Separated from the former disinhibited RAD subtype since DSM-5 as an independent disorder.',
    icd11Notes: 'ICD-11 (6B45) explicitly highlights persistence of boundary violations despite improved care.'
  },
  odd_oppositional: {
    summary:
      'Persistent pattern of angry/irritable mood, argumentative/defiant behavior, or vindictiveness toward authority figures lasting at least 6 months.',
    durationRequired: '≥ 6 months (most days if < 5 years old; ≥ once weekly if ≥ 5 years old).',
    coreCriteria: [
      '≥ 4 symptoms across angry/irritable mood (loses temper, touchy/easily annoyed, angry/resentful), argumentative/defiant behavior (argues with authority, defies rules, deliberately annoys, blames others), and vindictiveness (≥ 2 times in 6 months).'
    ],
    exclusions: [
      'Does not occur exclusively during psychosis, substance use, depression, or bipolar disorder; do not diagnose ODD separately if DMDD criteria are met.'
    ],
    subtypesOrSpecifiers: ['Mild (single setting)', 'Moderate (two settings)', 'Severe (≥ three settings)'],
    differentialDiagnosis: [
      'Conduct Disorder (serious violations of basic rights such as physical aggression to people/animals, theft, or property destruction)',
      'Disruptive Mood Dysregulation Disorder (DMDD entails chronic persistent daily irritability between outbursts; supersedes ODD in DSM-5-TR)'
    ],
    firstLineTreatments: [
      'Psychotherapy: Evidence-based Parent Management Training (PMT — Incredible Years, PCIT) is the indisputable first-line treatment across ages; add problem-solving skills CBT in older youth (NICE CG158 / AACAP).',
      'Pharmacotherapy: No first-line medication for isolated ODD; treat comorbid ADHD (stimulants/atomoxetine) which often substantially reduces oppositional symptoms.'
    ],
    clinicalPearls: [
      'Medication monotherapy without parent behavioral training is ineffective and discouraged for uncomplicated ODD.',
      'Assess reading/language learning disorders and family stressors that frequently perpetuate oppositional cycles.'
    ],
    dsm5TrNotes: 'DSM-5-TR severity specifiers depend on pervasiveness across home, school, and peer settings.',
    icd11Notes: 'ICD-11 (6C90) uses an ODD specifier for chronic irritability-anger (6C90.0) instead of creating a standalone DMDD code.'
  },
  conduct_disorder: {
    summary:
      'Repetitive, persistent pattern of behavior violating the basic rights of others or major age-appropriate societal norms and rules.',
    durationRequired: '≥ 3 criteria in the past 12 months, with ≥ 1 present in the past 6 months.',
    coreCriteria: [
      'Aggression to people and animals (bullying, fighting, weapon use, physical cruelty, forced sexual activity).',
      'Destruction of property (deliberate fire-setting or vandalism).',
      'Deceitfulness or theft (breaking/entering, conning, shoplifting/forgery) and serious violations of rules (staying out late < 13 years, running away, truancy < 13 years).'
    ],
    exclusions: ['Rule out acute manic psychosis, intermittent explosive outbursts without broader rule-breaking, and age ≥ 18 ASPD criteria.'],
    subtypesOrSpecifiers: [
      'Childhood-onset (< 10 years — higher persistence risk) vs. Adolescent-onset vs. Unspecified onset',
      'With limited prosocial emotions (callous-unemotional traits)'
    ],
    differentialDiagnosis: [
      'Oppositional Defiant Disorder (lacks severe aggression, theft, or rights violations)',
      'ADHD & Bipolar Mania (impulsive harm without calculated pattern or limited to mood episodes)'
    ],
    firstLineTreatments: [
      'Psychotherapy & Multisystemic Interventions: Multisystemic Therapy (MST), Multidimensional Treatment Foster Care, Functional Family Therapy, and Parent Training (NICE CG158).',
      'Pharmacotherapy: Treat comorbid ADHD aggressively; short-term low-dose risperidone or aripiprazole may be considered only for severe refractory aggression under specialist metabolic oversight.'
    ],
    clinicalPearls: [
      'Early childhood-onset Conduct Disorder paired with limited prosocial emotions carries the highest trajectory risk for adult Antisocial Personality Disorder.',
      'Screen carefully for trauma exposure, substance use, and learning disabilities.'
    ],
    dsm5TrNotes: 'DSM-5-TR distinguishes childhood-onset (< 10 years), adolescent-onset, and limited prosocial emotions.',
    icd11Notes: 'ICD-11 (6C91) classifies Conduct-Dissocial Disorder by childhood vs. adolescent onset and callous-unemotional specifiers.'
  },
  ied_explosive: {
    summary:
      'Recurrent impulsive aggressive outbursts grossly out of proportion to any provocation or psychosocial stressor, occurring without premeditation or tangible gain.',
    durationRequired: 'Minimum age ≥ 6 years; either verbal/non-destructive aggression ≥ 2x/week for 3 months OR ≥ 3 destructive/injurious outbursts in 12 months.',
    coreCriteria: [
      'Failure to control aggressive impulses manifested by frequent verbal tirades/minor property fights OR less frequent severe physical assaults/property destruction.',
      'Magnitude of aggressiveness is markedly disproportionate to the trigger, unplanned, and driven by emotional distress rather than instrumental gain.'
    ],
    exclusions: [
      'Not better explained by MDD, Bipolar Disorder, Antisocial/Borderline PD, DMDD, intoxication/withdrawal, or TBI/medical encephalopathy.'
    ],
    subtypesOrSpecifiers: ['High-frequency/low-intensity vs. low-frequency/high-destructive pattern'],
    differentialDiagnosis: [
      'Disruptive Mood Dysregulation Disorder (onset < 10 years with chronic baseline irritability between outbursts)',
      'Borderline or Antisocial Personality Disorder / Alcohol-Stimulant Intoxication / Temporal Lobe Epilepsy or TBI'
    ],
    firstLineTreatments: [
      'Psychotherapy: Cognitive Behavioral Therapy (cognitive restructuring, anger triggers, relaxation, problem-solving) has the strongest clinical trial support.',
      'Pharmacotherapy: Fluoxetine (or alternative SSRIs) and mood stabilizers (e.g., oxcarbazepine, divalproex, or lithium in selected cases) have supportive clinical trial data (off-label).'
    ],
    clinicalPearls: [
      'Unlike premeditated instrumental violence, IED outbursts arise in seconds, resolve within 30 minutes, and are typically followed by genuine remorse or embarrassment.'
    ],
    dsm5TrNotes: 'Requires chronological/developmental age ≥ 6 years and clearly distinguishes impulsive from instrumental aggression.',
    icd11Notes: 'ICD-11 (6C73) classifies IED under Impulse Control Disorders.'
  },
  dmdd_dysregulation: {
    summary:
      'Pediatric mood disorder marked by severe, recurrent temper outbursts plus persistently irritable or angry baseline mood between outbursts lasting ≥ 12 months.',
    durationRequired: '≥ 12 months (no symptom-free interval ≥ 3 consecutive months); onset before age 10; diagnosed between ages 6 and 18 years.',
    coreCriteria: [
      'Severe recurrent verbal or behavioral temper outbursts averaging ≥ 3 times per week across ≥ 2 settings (home, school, peers), grossly out of proportion to provocation.',
      'Persistently irritable or angry baseline mood nearly every day between outbursts, observable by others.'
    ],
    exclusions: [
      'Do NOT diagnose if any distinct ≥ 1-day manic/hypomanic episode has occurred; supersedes ODD and IED when full DMDD criteria are met.'
    ],
    subtypesOrSpecifiers: ['Assessed alongside comorbid ADHD, anxiety, and depressive trajectories'],
    differentialDiagnosis: [
      'Pediatric Bipolar Disorder (distinct episodic shifts from baseline with decreased need for sleep and grandiosity — NOT chronic non-episodic irritability)',
      'Oppositional Defiant Disorder & Intermittent Explosive Disorder'
    ],
    firstLineTreatments: [
      'Psychotherapy: Parent Management Training, CBT for emotion regulation/anger, and family psychoeducation (first-line).',
      'Pharmacotherapy: Optimize comorbid ADHD treatment first (stimulants often reduce irritability); SSRIs for depressive/anxious trajectory (longitudinal risk leans toward unipolar depression/anxiety rather than bipolar I); reserve risperidone/aripiprazole strictly for refractory dangerous aggression.'
    ],
    clinicalPearls: [
      'DMDD was created specifically to curb overdiagnosis of pediatric bipolar disorder; longitudinal follow-up shows youth with chronic severe irritability primarily develop adult depression and anxiety rather than classic bipolar mania.'
    ],
    dsm5TrNotes: 'Diagnostic age window is strictly 6–18 years with onset documented before age 10.',
    icd11Notes: 'ICD-11 intentionally omits a standalone DMDD entity and codes chronic irritability under ODD with chronic irritability-anger (6C90.0).'
  },
  intellectual_disability: {
    summary:
      'Neurodevelopmental disorder beginning during the developmental period that includes deficits in both intellectual functioning and adaptive behavior across conceptual, social, and practical domains.',
    durationRequired: 'Onset during the developmental period (childhood or adolescence).',
    coreCriteria: [
      'Deficits in intellectual functions (reasoning, problem solving, planning, abstract thinking, judgment, academic/experiential learning) confirmed by clinical assessment and individualized standardized IQ testing.',
      'Deficits in adaptive functioning causing failure to meet developmental and sociocultural standards for personal independence and social responsibility across conceptual, social, and practical domains.'
    ],
    exclusions: ['Rule out uncorrected sensory impairment (hearing/vision), severe language disorders, hypothyroidism, lead toxicity, or post-childhood traumatic/neurocognitive injury.'],
    subtypesOrSpecifiers: ['Mild', 'Moderate', 'Severe', 'Profound (determined by adaptive functioning rather than IQ score alone!)'],
    differentialDiagnosis: [
      'Specific Learning Disorder & Communication Disorders (isolated academic/language deficits with preserved broad adaptive reasoning)',
      'Major Neurocognitive Disorder (loss of previously attained cognitive capacity rather than developmental onset)'
    ],
    firstLineTreatments: [
      'Interventions & Habilitation: Early individualized educational programs (IEP), speech/occupational therapy, adaptive life-skills training, and caregiver support.',
      'Pharmacotherapy: Treat underlying genetic/metabolic etiologies when applicable and manage comorbid psychiatric illness carefully ("start low, go slow"; avoid chemical restraint for behavioral communication).'
    ],
    clinicalPearls: [
      'DSM-5-TR bases severity classification (Mild through Profound) on ADAPTIVE FUNCTIONING rather than an isolated numerical IQ threshold.',
      'When challenging behavior increases abruptly, first investigate unrecognized pain (dental, constipation, GERD), sensory overload, or medication akathisia.'
    ],
    dsm5TrNotes: 'Uses "Intellectual Developmental Disorder (Intellectual Disability)" terminology and adaptive-domain severity tables.',
    icd11Notes: 'ICD-11 (6A00) classifies Disorders of Intellectual Development with severity codes 6A00.0–6A00.3.'
  },
  specific_learning: {
    summary:
      'Neurodevelopmental condition causing persistent difficulties learning and using foundational academic skills (reading/dyslexia, written expression/dysgraphia, or mathematics/dyscalculia) despite adequate instruction.',
    durationRequired: 'Difficulties persist for ≥ 6 months despite targeted educational interventions.',
    coreCriteria: [
      '≥ 1 core academic domain affected (inaccurate/slow word reading, poor comprehension, spelling/grammar/organization errors, number sense or math reasoning deficits).',
      'Skills substantially below chronological age expectation verified via standardized assessment and interfering with academic or occupational performance.'
    ],
    exclusions: ['Not explained by intellectual disability, uncorrected visual/hearing acuity, neurological injury, or lack of instructional language proficiency.'],
    subtypesOrSpecifiers: ['With impairment in reading (Dyslexia)', 'With impairment in written expression (Dysgraphia)', 'With impairment in mathematics (Dyscalculia)', 'Mild / Moderate / Severe'],
    differentialDiagnosis: [
      'ADHD (attentional inconsistency rather than phonological or numerical processing deficit — frequently comorbid!)',
      'Intellectual Disability & Sensory Hearing/Visual Loss'
    ],
    firstLineTreatments: [
      'Educational Therapy: Structured literacy / Orton-Gillingham multisensory phonological remediation, evidence-based math/writing interventions, and formal school exam accommodations (extra time, oral reading support).',
      'Pharmacotherapy: No medication treats learning disorders directly; evaluate and treat frequent comorbid ADHD or secondary school anxiety.'
    ],
    clinicalPearls: [
      'Up to 30%–45% of youth with Dyslexia have co-occurring ADHD; missing a learning disorder can mimic school refusal, oppositional behavior, or secondary depression.'
    ],
    dsm5TrNotes: 'Combines reading, writing, and math under one umbrella with domain specifiers.',
    icd11Notes: 'ICD-11 (6A03) retains separate subcodes for developmental learning disorders with impairment in reading, written expression, or mathematics.'
  },
  dcd_coordination: {
    summary:
      'Marked impairment in acquisition and execution of coordinated fine and gross motor skills (clumsiness, dropping items, handwriting/sports difficulty) below age expectations.',
    durationRequired: 'Early developmental onset persisting across daily and school activities.',
    coreCriteria: [
      'Acquisition and execution of coordinated motor skills substantially below expected age norm despite opportunity for skill learning.',
      'Significantly interferes with self-care (buttons, utensils), academic productivity (handwriting), leisure, and play.'
    ],
    exclusions: ['Exclude cerebral palsy, muscular dystrophy, visual impairment, neurodegenerative disease, or pure intellectual disability.'],
    subtypesOrSpecifiers: ['Frequently co-occurs with ADHD, Specific Learning Disorder, and ASD'],
    differentialDiagnosis: [
      'Neuromuscular disorders (Duchenne dystrophy, myopathy, cerebellar ataxia — always perform neurological exam and CK if progressive)',
      'ADHD impulsivity-related clumsiness'
    ],
    firstLineTreatments: [
      'Rehabilitation & Occupational Therapy: Task-oriented Cognitive Orientation to daily Occupational Performance (CO-OP), handwriting accommodations (typing/tablet), and pediatric occupational/physical therapy.'
    ],
    clinicalPearls: [
      'Developmental Coordination Disorder affects ~5%–6% of school-aged children and frequently underlies chronic peer teasing and sports avoidance unless identified early.'
    ],
    dsm5TrNotes: 'Classified under Motor Disorders in DSM-5-TR.',
    icd11Notes: 'ICD-11 (6A04) aligns closely under Developmental Motor Coordination Disorder.'
  },
  stereotypic_movement: {
    summary:
      'Repetitive, seemingly driven, nonfunctional motor behavior (hand flapping, body rocking, head banging, self-biting) starting early in development.',
    durationRequired: 'Early developmental onset; clinically significant interference or self-injury.',
    coreCriteria: [
      'Repetitive, purposeless rhythmic motor movements interfering with social, academic, or daily activities or causing self-injury.'
    ],
    exclusions: ['Rule out OCD compulsions (driven by anxiety/obsession), Tourette motor tics (brief, preceded by premonitory urge), or drug-induced tardive/acute dyskinesia.'],
    subtypesOrSpecifiers: ['With or without self-injurious behavior', 'Associated with known medical/genetic condition (e.g., Lesch-Nyhan, Rett, Fragile X)', 'Mild / Moderate / Severe'],
    differentialDiagnosis: [
      'Motor Tics / Tourette Disorder (later onset ~4–7 y, brief non-rhythmic movements with premonitory sensory urge)',
      'Autism Spectrum Disorder (ASD — stereotypic behaviors often coded alongside ASD when clinically distinct or self-injurious)'
    ],
    firstLineTreatments: [
      'Behavioral Therapy: Habit Reversal Training (HRT), functional behavioral analysis, and protective gear/environmental safety if self-injurious.',
      'Pharmacotherapy: No specific FDA-approved medication; severe self-injurious cases (especially with ASD/ID) require specialist behavioral + medical evaluation.'
    ],
    clinicalPearls: [
      'Unlike tics, primary motor stereotypies typically start before age 3, appear rhythmic and prolonged during excitement or absorption, and interrupt immediately when called by name.'
    ],
    dsm5TrNotes: 'Permits co-diagnosis with ASD when self-injury occurs or stereotypies warrant independent clinical focus.',
    icd11Notes: 'ICD-11 (6A06) codes Stereotyped Movement Disorder with/without self-injury.'
  },
  speech_sound: {
    summary:
      'Persistent difficulty producing speech sounds cleanly, reducing speech intelligibility and effective communication during early childhood.',
    durationRequired: 'Early developmental onset causing communication limitations.',
    coreCriteria: [
      'Persistent difficulty with speech sound production interfering with intelligibility or preventing verbal communication.',
      'Disturbance limits social participation, academic achievement, or occupational communication.'
    ],
    exclusions: ['Rule out cleft palate/structural oral defects, hearing loss, dysarthria, cerebral palsy, or selective mutism.'],
    subtypesOrSpecifiers: ['Articulation vs. Phonological processing errors'],
    differentialDiagnosis: [
      'Hearing impairment (audiology screening is mandatory!)',
      'Childhood-Onset Fluency Disorder & Language Disorder'
    ],
    firstLineTreatments: [
      'Speech-Language Therapy: Structured phonological/articulation intervention by a licensed Speech-Language Pathologist (SLP) after audiometry.'
    ],
    clinicalPearls: [
      'Always verify hearing (pure-tone audiometry / tympanometry) before attributing unclear speech purely to developmental articulation delay.'
    ],
    dsm5TrNotes: 'Replaces older DSM-IV Phonological Disorder terminology.',
    icd11Notes: 'ICD-11 (6A01.0) classifies Developmental Speech Sound Disorder under Neurodevelopmental Disorders.'
  },
  language_disorder: {
    summary:
      'Persistent difficulties acquiring and using spoken, written, or sign language across vocabulary, sentence structure, and discourse comprehension/expression.',
    durationRequired: 'Onset in the early developmental period.',
    coreCriteria: [
      'Substantially below-expected receptive and/or expressive language abilities (reduced vocabulary, limited sentence structure, impaired discourse).',
      'Functional limitations in effective communication, social participation, or academic progress.'
    ],
    exclusions: ['Exclude hearing loss, neurological insults (Landau-Kleffner syndrome if acquired regression!), global intellectual disability, and simple bilingual dialect differences.'],
    subtypesOrSpecifiers: ['Receptive-expressive vs. predominantly expressive profile'],
    differentialDiagnosis: [
      'Autism Spectrum Disorder (social reciprocity and shared joint attention impairments rather than isolated structural language delay)',
      'Landau-Kleffner Syndrome / Childhood Epilepsy Regression (sudden loss of previously acquired language — obtain sleep EEG!)'
    ],
    firstLineTreatments: [
      'Speech-Language Therapy: Early intensive individualized Speech-Language Pathology (SLP) intervention paired with parent-implemented language stimulation.',
      'Urgent Medical Workup Rule: Any child who LOSES previously acquired speech/language requires prompt pediatric neurology + sleep EEG assessment.'
    ],
    clinicalPearls: [
      'Unrecognized receptive language impairment commonly presents in elementary school as apparent "disobedience" or "inattention" because the child cannot parse multi-step verbal instructions.'
    ],
    dsm5TrNotes: 'Unifies DSM-IV Expressive and Mixed Receptive-Expressive Language Disorders.',
    icd11Notes: 'ICD-11 (6A01.2) provides subcodes for impaired receptive/expressive or predominantly expressive language.'
  },
  childhood_fluency: {
    summary:
      'Disturbance in normal fluency and time patterning of speech (sound/syllable repetitions, prolongations, broken words, audible/silent blocks) inconsistent with age.',
    durationRequired: 'Early developmental onset; anxiety often worsens situational dysfluency.',
    coreCriteria: [
      'Frequent/marked occurrence of ≥ 1 fluency disruption (sound/syllable repetitions, sound prolongations, interjections, broken words, blocks, circumlocutions, excess physical tension).',
      'Creates anxiety about speaking or limits academic, social, or occupational participation.'
    ],
    exclusions: ['Exclude normal developmental dysfluencies (~2–4 years transient), medication-induced speech dysfluency, Tourette vocal tics, and adult-onset neurological dysarthria.'],
    subtypesOrSpecifiers: ['With or without secondary avoidance behaviors / social anxiety'],
    differentialDiagnosis: [
      'Normal Early Preschool Dysfluency (whole-word/phrase repetitions without physical tension, typically self-remits)',
      'Social Anxiety Disorder (secondary fear of speaking in stuttering vs. primary anxiety without dysfluency)'
    ],
    firstLineTreatments: [
      'Speech-Language Therapy: Lidcombe Program (young children), fluency-shaping and stuttering-modification programs by SLPs, plus CBT if social anxiety develops.',
      'Pharmacotherapy: Not routinely recommended; clinical trials of dopamine antagonists are largely limited by adverse effects.'
    ],
    clinicalPearls: [
      'Instruct parents and teachers not to finish sentences, interrupt, or pressure the child to "slow down"—calm eye contact and unhurried turn-taking reduce secondary speech tension.'
    ],
    dsm5TrNotes: 'Retains Childhood-Onset Fluency Disorder (Stuttering) within Communication Disorders.',
    icd11Notes: 'ICD-11 (6A01.1) codes Developmental Speech Fluency Disorder.'
  },
  social_communication: {
    summary:
      'Persistent difficulties in the social/pragmatic use of verbal and nonverbal communication (greeting, adjusting speech to context, turn-taking, inferring nonliteral meaning) WITHOUT restricted/repetitive behaviors.',
    durationRequired: 'Early developmental onset (may become fully apparent when social demands exceed capacity).',
    coreCriteria: [
      'Deficits across ALL 4 pragmatic areas: (1) using communication for social purposes, (2) adapting communication to context/listener, (3) following conversational/storytelling rules, (4) understanding implicit/nonliteral cues (idioms, humor, metaphor).'
    ],
    exclusions: [
      'Must actively rule out Autism Spectrum Disorder (past or present restricted interests, sensory sensitivities, or repetitive motor/verbal patterns mandate ASD diagnosis instead!).'
    ],
    subtypesOrSpecifiers: ['Differential diagnosis overlap with ADHD and Language Disorder'],
    differentialDiagnosis: [
      'Autism Spectrum Disorder (presence of Criterion B restricted/repetitive behaviors or sensory patterns -> diagnose ASD)',
      'ADHD & Social Anxiety Disorder'
    ],
    firstLineTreatments: [
      'Speech-Language & Social Skills Interventions: Pragmatic language therapy, structured peer social-communication coaching, and parent/teacher context scaffolding.'
    ],
    clinicalPearls: [
      'Always take a thorough early childhood developmental history—many older children referred for Social (Pragmatic) Communication Disorder actually meet full criteria for ASD once past repetitive routines or sensory sensitivities are uncovered.'
    ],
    dsm5TrNotes: 'Introduced in DSM-5 to capture non-autistic pragmatic language impairments.',
    icd11Notes: 'ICD-11 (6A01.22) codes Developmental Language Disorder with impairment of mainly pragmatic language.'
  },
  enuresis: {
    summary:
      'Repeated voiding of urine into bed or clothes, whether involuntary or intentional, at chronological/developmental age ≥ 5 years.',
    durationRequired: '≥ twice weekly for at least 3 consecutive months (or causing significant distress/impairment); age ≥ 5 years.',
    coreCriteria: [
      'Repeated voiding into bed or clothes (mostly nocturnal) ≥ 2 times/week for ≥ 3 months in a child ≥ 5 years old.'
    ],
    exclusions: ['MANDATORY medical workup: rule out urinary tract infection, diabetes mellitus/insipidus, spina bifida/tethered cord, chronic constipation, OSA, and diuretic/drug effects (lithium, clozapine, risperidone!).'],
    subtypesOrSpecifiers: ['Nocturnal only (monosymptomatic)', 'Diurnal only', 'Nocturnal and diurnal'],
    differentialDiagnosis: [
      'UTI, Pediatric Diabetes Mellitus, Obstructive Sleep Apnea, Chronic Constipation',
      'Psychotropic-induced nocturnal enuresis (clozapine, olanzapine, risperidone, lithium polyuria)'
    ],
    firstLineTreatments: [
      'First-Line Behavioral: Enuresis alarm therapy (highest long-term cure rate and lowest relapse once medical/constipation causes are excluded!), regular daytime voiding, never punish or shame.',
      'Pharmacotherapy: Oral Desmopressin (useful for rapid short-term control or sleepovers; strict evening fluid restriction to prevent hyponatremia/water intoxication!); imipramine is third-line only due to fatal overdose cardiotoxicity.'
    ],
    clinicalPearls: [
      'Always screen for chronic functional constipation first—a distended rectum compresses the bladder and causes both nocturnal enuresis and daytime urgency.',
      'Do not omit urinalysis and fasting glucose in new-onset secondary enuresis.'
    ],
    dsm5TrNotes: 'Requires minimum chronological and developmental age of 5 years.',
    icd11Notes: 'ICD-11 (6C00) separates nocturnal, diurnal, and mixed enuresis.'
  },
  encopresis: {
    summary:
      'Repeated passage of feces into inappropriate places (clothing or floor), whether involuntary (usually overflow incontinence around impacted stool) or intentional, at age ≥ 4 years.',
    durationRequired: '≥ once per month for at least 3 consecutive months; chronological/developmental age ≥ 4 years.',
    coreCriteria: [
      'Repeated passage of feces into inappropriate places ≥ 1/month for ≥ 3 months at age ≥ 4 years.'
    ],
    exclusions: ['Rule out Hirschsprung disease, hypothyroidism, spinal cord lesions, inflammatory bowel disease, celiac disease, and laxative-induced diarrhea.'],
    subtypesOrSpecifiers: ['With constipation and overflow incontinence (vast majority > 80%–90%)', 'Without constipation and overflow incontinence (screen abuse/ODD/psychosocial distress)'],
    differentialDiagnosis: [
      'Functional Constipation with Overflow Soiling (soft stool leaking around a palpable fecal mass — often mistaken for "diarrhea")',
      'Hirschsprung Disease, Celiac Disease, Sexual/Physical Abuse trauma marker in non-retentive cases'
    ],
    firstLineTreatments: [
      'Combined Medical + Behavioral (NASPGHAN / NICE CG99): (1) Safe fecal disimpaction (oral polyethylene glycol [PEG 3350]) + daily maintenance PEG to keep stools soft and painless, (2) Scheduled post-meal "toilet sitting" routines with positive reinforcement, zero shaming/punishment.'
    ],
    clinicalPearls: [
      'Starting behavioral toileting rewards BEFORE clearing a fecal impaction with PEG invariably fails because stretched rectal nerves cannot sense fullness.',
      'Non-retentive encopresis (normal bowel habits without constipation) requires careful family, emotional, and child-safety assessment.'
    ],
    dsm5TrNotes: 'Minimum age 4 years; explicitly distinguishes overflow constipation subtype from non-retentive subtype.',
    icd11Notes: 'ICD-11 (6C01) classifies Encopresis with and without constipation/overflow.'
  },
  pyromania: {
    summary:
      'Rare impulse-control disorder marked by deliberate, purposeful fire-setting on more than one occasion paired with tension before the act, fascination with fire, and pleasure/relief during or after.',
    durationRequired: 'Multiple deliberate episodes not explained by another condition or gain.',
    coreCriteria: [
      'Deliberate and purposeful fire-setting on > 1 occasion.',
      'Tension or affective arousal before the act; fascination with, interest in, curiosity about, or attraction to fire and its contexts.',
      'Pleasure, gratification, or relief when setting fires or witnessing/participating in their aftermath.'
    ],
    exclusions: [
      'NOT done for monetary gain, criminal concealment, political/ideological expression, anger/revenge, or in response to delusions/hallucinations; not better explained by Conduct Disorder, Mania, or Antisocial PD.'
    ],
    subtypesOrSpecifiers: ['Distinguish true clinical pyromania from far more common instrumental arson or juvenile fireplay'],
    differentialDiagnosis: [
      'Conduct Disorder / Antisocial Personality Disorder (arson for revenge, bullying, or profit)',
      'Bipolar Mania / Acute Psychosis / Substance Intoxication'
    ],
    firstLineTreatments: [
      'Psychotherapy: Fire-safety education paired with CBT focused on impulse control, emotion regulation, and trigger interruption.',
      'Pharmacotherapy: Limited systematic evidence; address comorbid mood, impulse, or substance conditions.'
    ],
    clinicalPearls: [
      'True DSM-5-TR Pyromania is extremely rare in clinical/forensic cohorts—most fire-setting arises from revenge, profit, intoxication, psychosis, or conduct disorder.'
    ],
    dsm5TrNotes: 'Strict exclusionary criteria distinguish psychiatric pyromania from criminal arson.',
    icd11Notes: 'ICD-11 (6C70) maintains strict exclusion of instrumental or psychotic arson.'
  },
  kleptomania: {
    summary:
      'Recurrent failure to resist impulses to steal objects that are not needed for personal use or monetary value, driven by mounting internal tension and immediate relief.',
    durationRequired: 'Recurrent pattern not explained by economic need, conduct disorder, or mania.',
    coreCriteria: [
      'Recurrent inability to resist urges to steal items not needed for personal use or monetary worth.',
      'Increasing sense of tension immediately before the theft and pleasure, gratification, or relief at the time of committing it.'
    ],
    exclusions: ['Not committed to express anger/vengeance or in response to delusions/hallucinations; not better explained by Conduct Disorder, Mania, or Antisocial PD.'],
    subtypesOrSpecifiers: ['High comorbidity with MDD, Eating Disorders (bulimia), OCD, and Substance Use Disorders'],
    differentialDiagnosis: [
      'Ordinary shoplifting (motivated by item usefulness or financial gain)',
      'Conduct Disorder / Antisocial PD / Bipolar Mania'
    ],
    firstLineTreatments: [
      'Psychotherapy: CBT (covert sensitization, urge surfing, stimulus control, cognitive restructuring).',
      'Pharmacotherapy (off-label clinical trial data): Oral Naltrexone (reduces theft urges in small double-blind RCTs — Grant et al.) or SSRIs when comorbid depression/anxiety is present.'
    ],
    clinicalPearls: [
      'Individuals with kleptomania typically discard, hoard unused, or secretly return stolen items and experience intense post-act shame and guilt.'
    ],
    dsm5TrNotes: 'Classified under Disruptive, Impulse-Control, and Conduct Disorders.',
    icd11Notes: 'ICD-11 (6C71) classifies Kleptomania under Impulse Control Disorders.'
  },
  gaming_disorder: {
    summary:
      'Recognized ICD-11 behavioral addiction disorder characterized by impaired control over digital/video gaming, escalating priority over other life interests, and continued escalation despite harm.',
    durationRequired: 'Typically evident over at least 12 months (shorter if all features are severe).',
    coreCriteria: [
      'Impaired control over gaming (onset, frequency, intensity, duration, termination).',
      'Increasing priority given to gaming to the extent it takes precedence over other life interests and daily activities.',
      'Continuation or escalation of gaming despite significant negative personal, family, social, educational, or occupational consequences.'
    ],
    exclusions: ['Distinguish pathological addiction from heavy recreational play, ADHD hyperfocus, social anxiety escape, or depressive withdrawal.'],
    subtypesOrSpecifiers: ['Predominantly online (6C51.0) vs. Predominantly offline (6C51.1) in ICD-11'],
    differentialDiagnosis: [
      'Major Depressive Disorder / Social Anxiety Disorder (gaming used purely as secondary avoidance)',
      'ADHD (executive time-blindness and dopamine-seeking reinforcement loops)'
    ],
    firstLineTreatments: [
      'Psychotherapy: CBT targeting time scheduling, cue management, emotion regulation, and family boundary agreements + Motivational Interviewing.',
      'Pharmacotherapy: No medication is approved for Gaming Disorder itself; screen and treat underlying depression, social anxiety, or ADHD.'
    ],
    clinicalPearls: [
      'DSM-5-TR maintains Internet Gaming Disorder in Section III (Conditions for Further Study), whereas WHO ICD-11 formally codifies Gaming Disorder (6C51) alongside Gambling Disorder.'
    ],
    dsm5TrNotes: 'Listed in DSM-5-TR Section III (Internet Gaming Disorder: ≥ 5 of 9 proposed criteria over 12 months).',
    icd11Notes: 'Official ICD-11 behavioral addiction diagnosis (6C51) under Disorders Due to Addictive Behaviours.'
  },
  tobacco_use: {
    summary:
      'Problematic pattern of tobacco/nicotine use leading to clinically significant impairment or distress, paired with rapid tolerance and physical withdrawal syndrome upon cessation.',
    durationRequired: '≥ 2 of 11 DSM-5-TR substance use criteria within a 12-month period.',
    coreCriteria: [
      'Loss of control over use, intense cravings, smoking in hazardous or forbidden settings, tolerance, and characteristic nicotine withdrawal (irritability, anxiety, difficulty concentrating, restlessness, increased appetite, depressed mood, insomnia).'
    ],
    exclusions: ['Evaluate poly-substance vaping (nicotine vs. THC) and psychiatric comorbidities.'],
    subtypesOrSpecifiers: ['Severity: Mild (2–3), Moderate (4–5), Severe (≥ 6); On maintenance NRT; In early/sustained remission'],
    differentialDiagnosis: [
      'Primary Anxiety/Mood Exacerbation (nicotine withdrawal mimics generalized anxiety and agitation — verify smoking change before escalating psychotropics!)'
    ],
    firstLineTreatments: [
      'Pharmacotherapy (First-Line Options): Varenicline (alpha-4-beta-2 partial agonist — highest single-agent abstinence rates), Combination Nicotine Replacement Therapy (NRT patch + fast-acting gum/lozenge), or Bupropion SR; Cytisine shows comparable efficacy where approved.',
      'Behavioral Support: Multi-session counseling / quitline support combined with pharmacotherapy maximizes quit rates.'
    ],
    clinicalPearls: [
      'CRITICAL PSYCHIATRIC INTERACTION (Polycyclic Aromatic Hydrocarbons in Tobacco Smoke): Tobacco smoke strongly induces CYP1A2. Stopping smoking abruptly causes clozapine, olanzapine, haloperidol, and fluvoxamine plasma levels to spike rapidly—ALWAYS reduce dose/check levels upon smoking cessation (NRT does NOT induce CYP1A2!).'
    ],
    dsm5TrNotes: 'Evaluates both Tobacco Use Disorder and Tobacco Withdrawal (onset within 24 hours of abrupt cessation).',
    icd11Notes: 'ICD-11 (6C4A) separates Harmful Use, Nicotine Dependence, and Nicotine Withdrawal.'
  },
  inhalant_use: {
    summary:
      'Problematic misuse of volatile hydrocarbons (glue, paint thinner, toluene, butane, nitrous oxide) causing rapid intoxication and severe risk of irreversible neurotoxicity or sudden sniffing death.',
    durationRequired: '≥ 2 of 11 DSM-5-TR criteria over 12 months.',
    coreCriteria: [
      'Recurrent deliberate inhalation of volatile hydrocarbon vapors/aerosols leading to impaired judgment, euphoria, dizziness, slurred speech, nystagmus, or stupor.'
    ],
    exclusions: ['Rule out occupational accidental toxic exposure, hepatic/renal encephalopathy, and poly-substance use.'],
    subtypesOrSpecifiers: ['Aliphatic/aromatic hydrocarbons vs. Nitrous oxide (N2O — B12 inactivation -> subacute combined cord degeneration!)'],
    differentialDiagnosis: [
      'Acute Alcohol/Sedative Intoxication',
      'Vitamin B12 Deficiency Myeloneuropathy (classic with chronic Nitrous Oxide inhalation — normal serum B12 may mask high MMA/homocysteine!)'
    ],
    firstLineTreatments: [
      'Acute Safety & Medical Support: Never administer epinephrine/catecholamines casually in "sudden sniffing death" ventricular fibrillation without ACLS awareness (volatile hydrocarbons sensitize myocardium to arrhythmias); check renal tubular acidosis, LFTs, CBC, and MRI leukoencephalopathy.',
      'Psychosocial Care: Family-based, trauma-informed addiction counseling and urgent social support (high adolescent prevalence).'
    ],
    clinicalPearls: [
      'Sudden Sniffing Death Syndrome can occur even on a first-time inhalant use due to hydrocarbon-induced myocardial sensitization to endogenous adrenaline surges.',
      'Chronic N2O misuse inactivates vitamin B12 and precipitates irreversible dorsal column spinal neuropathy and psychosis unless treated immediately with parenteral B12.'
    ],
    dsm5TrNotes: 'Includes volatile hydrocarbons explicitly excluding therapeutic anesthetics.',
    icd11Notes: 'ICD-11 (6C4B) classifies Disorders Due to Use of Volatile Inhalants.'
  },
  hallucinogen_use: {
    summary:
      'Problematic use of classic serotonergic psychedelics (LSD, psilocybin, DMT, mescaline) leading to distress or hazardous intoxication despite absence of classic physical withdrawal.',
    durationRequired: '≥ 2 of 11 DSM-5-TR criteria over 12 months.',
    coreCriteria: [
      'Recurrent serotonergic hallucinogen use causing hazardous behavior, neglected roles, or persistent tolerance/craving despite psychological/medical harms.',
      'Intoxication includes perceptual intensification, synesthesia, depersonalization, pupillary dilation, tachycardia, sweating, and tremors.'
    ],
    exclusions: ['Separate from Phencyclidine/Ketamine (6C4D), Hallucinogen Persisting Perception Disorder (HPPD), and primary schizophrenia-spectrum psychosis.'],
    subtypesOrSpecifiers: ['Classic 5-HT2A hallucinogens vs. MDMA/entactogens (often tracked separately or alongside stimulants)'],
    differentialDiagnosis: [
      'Primary Psychotic Episode / Schizophreniform Disorder',
      'Anticholinergic Delirium (dry flushed skin, urinary retention, absent bowel sounds) or Sympathomimetic Toxicity'
    ],
    firstLineTreatments: [
      'Acute Bad Trip Management: Calm, low-stimulation quiet reassurance ("talk-down") first; add a short-acting oral/IM benzodiazepine (lorazepam/diazepam) if severe panic or agitation persists.',
      'Long-Term Care: Motivational enhancement, CBT, and screening for latent bipolar/psychotic vulnerability.'
    ],
    clinicalPearls: [
      'DSM-5-TR does NOT recognize a classic hallucinogen physical withdrawal syndrome, though psychological distress and latent psychosis precipitation in predisposed individuals are clinically important.'
    ],
    dsm5TrNotes: 'Separates Other Hallucinogen Use Disorder from Phencyclidine/Ketamine Use Disorder.',
    icd11Notes: 'ICD-11 (6C49) covers Disorders Due to Use of Hallucinogens including HPPD (6C49.6).'
  },
  hppd_perception: {
    summary:
      'Re-experiencing of perceptual symptoms (geometric hallucinations, false peripheral movement, flashes, trails/palinopsia, halos) long after acute hallucinogen intoxication has ended, with preserved reality testing.',
    durationRequired: 'Persistent or episodic post-abstinence visual distortions causing clinically significant distress or impairment.',
    coreCriteria: [
      'Re-experiencing one or more perceptual disturbances previously experienced during hallucinogen intoxication after cessation of use.',
      'Intact reality testing: the individual recognizes the visual phenomena as perceptual distortions rather than true reality.',
      'Causes clinically significant distress or impairment.'
    ],
    exclusions: [
      'MUST exclude neurological/ophthalmological disease: migraine visual aura, occipital epilepsy, retinal detachment, optic neuritis, brain tumor, schizophrenia, and active intoxication.'
    ],
    subtypesOrSpecifiers: ['Type I (brief episodic flashbacks) vs. Type II (persistent chronic distressing visual noise — clinical distinction in literature)'],
    differentialDiagnosis: [
      'Visual Snow Syndrome (non-drug persistent visual static), Migraine Aura, Occipital Lobe Seizures',
      'Primary Psychosis (loss of insight/delusional interpretation vs. intact reality testing in HPPD)'
    ],
    firstLineTreatments: [
      'Trigger Elimination & Reassurance: Complete abstinence from hallucinogens, cannabis (very potent HPPD trigger!), and stimulants; supportive CBT for visual hypervigilance.',
      'Pharmacotherapy (Off-Label / Case-Series Evidence Only): Clonazepam (low-dose short-term/cautious), Lamotrigine, or Clonidine have case-series reports; note that antipsychotics and some SSRIs can occasionally worsen visual trails.'
    ],
    clinicalPearls: [
      'Cannabis is one of the strongest triggers re-igniting dormant HPPD visual trails and derealization—strict abstinence from THC is essential.'
    ],
    dsm5TrNotes: 'Classified under Hallucinogen-Related Disorders (292.89 / F16.983) requiring preserved reality testing.',
    icd11Notes: 'ICD-11 explicitly assigns 6C49.6 (Hallucinogen Persisting Perception Disorder).'
  },
  ketamine_pcp_use: {
    summary:
      'Problematic use of dissociative NMDA-receptor antagonists (PCP, recreational ketamine, methoxetamine) risking violent/dissociative intoxication, ketamine uropathy, and psychosis.',
    durationRequired: '≥ 2 of 11 DSM-5-TR criteria within 12 months.',
    coreCriteria: [
      'Recurrent dissociative NMDA-antagonist use producing vertical/horizontal/rotary nystagmus, hypertension, tachycardia, analgesia, ataxia, catatonic rigidity, or dissociative psychosis ("K-hole").'
    ],
    exclusions: ['Distinguish recreational/illicit misuse from supervised medical anesthesia or clinical esketamine/ketamine depression treatment; rule out neuroleptic malignant syndrome and encephalitis.'],
    subtypesOrSpecifiers: ['Chronic recreational ketamine carries hallmark ulcerative cystitis / biliary tract injury'],
    differentialDiagnosis: [
      'Acute Schizophrenia / Catatonia / Malignant Hyperthermia / Anticholinergic Toxicity',
      'Interstitial Cystitis (check hematuria/dysuria/hydronephrosis in chronic ketamine users!)'
    ],
    firstLineTreatments: [
      'Acute Intoxication Care: Minimize sensory stimulation (avoid loud confrontation!), monitor airway/vitals/temperature/rhabdomyolysis (CK), and administer benzodiazepines (lorazepam/diazepam) for severe agitation or hyperthermia.',
      'Chronic Complication Screening: Immediate urology referral for dysuria/frequency/hematuria (ketamine-induced ulcerative cystitis can progress to contracted bladder and renal failure unless stopped!).'
    ],
    clinicalPearls: [
      'Vertical or rotary nystagmus combined with extreme pain insensitivity and sympathetic elevation is a classic emergency clue for PCP/ketamine intoxication.',
      'Only complete ketamine cessation reverses early ketamine-induced ulcerative cystitis.'
    ],
    dsm5TrNotes: 'Categorized as Phencyclidine Use Disorder / Other Dissociative Drug Disorder.',
    icd11Notes: 'ICD-11 (6C4D) assigns a dedicated category for Dissociative Drugs including Ketamine and PCP.'
  },
  caffeine_disorders: {
    summary:
      'Acute CNS overstimulation after excessive caffeine intake (> 250 mg — Caffeine Intoxication) OR abrupt cessation rebound headache, fatigue, and dysphoria (Caffeine Withdrawal).',
    durationRequired: 'Intoxication: acute post-ingestion; Withdrawal: onset 12–24 h post-cessation, peaking 24–48 h, lasting 2–9 days.',
    coreCriteria: [
      'Intoxication: recent caffeine consumption (typically > 250 mg) + ≥ 5 symptoms (restlessness, nervousness, excitement, insomnia, flushed face, diuresis, GI upset, muscle twitching, rambling speech, tachycardia/arrhythmia, inexhaustibility).',
      'Withdrawal: abrupt reduction/cessation of daily caffeine + ≥ 3 symptoms (headache, marked fatigue/drowsiness, dysphoric/irritable mood, difficulty concentrating, flu-like nausea/muscle aches).'
    ],
    exclusions: [
      'NOTE: DSM-5-TR does NOT recognize a formal "Caffeine Use Disorder" diagnosis in the main section (placed in Section III); only Intoxication and Withdrawal are full main-manual diagnoses!'
    ],
    subtypesOrSpecifiers: ['Energy drink poly-stimulant toxicity vs. habitual coffee/tea withdrawal'],
    differentialDiagnosis: [
      'Panic Disorder / GAD / Hyperthyroidism (caffeine intoxication mimics generalized anxiety!)',
      'Lithium/Clozapine interaction (abrupt caffeine cessation inhibits CYP1A2 slightly -> raises clozapine; conversely high caffeine lowers lithium via natriuresis!)'
    ],
    firstLineTreatments: [
      'Management: Gradual caffeine tapering over 1–2 weeks prevents severe withdrawal headaches; during intoxication monitor hydration and arrhythmias (energy drinks). Always review caffeine intake in insomnia and panic patients.'
    ],
    clinicalPearls: [
      'Sudden caffeine withdrawal in surgical/inpatient wards frequently mimics depression, flu, or migraine.',
      'High caffeine intake raises clozapine plasma levels (competitive CYP1A2 inhibition) and increases lithium renal clearance—keep daily intake stable on narrow-therapeutic-index drugs.'
    ],
    dsm5TrNotes: 'Recognizes Caffeine Intoxication and Caffeine Withdrawal; keeps Caffeine Use Disorder in Section III.',
    icd11Notes: 'ICD-11 (6C48) includes Disorders Due to Use of Caffeine (6C48.2 Intoxication; 6C48.3 Withdrawal).'
  },
  obstructive_sleep_apnea: {
    summary:
      'Sleep-related breathing disorder marked by recurrent upper-airway collapse during sleep causing nocturnal hypoxemia, sleep fragmentation, daytime somnolence, and treatment-resistant mood/hypertension.',
    durationRequired: 'Polysomnography / HSAT: ≥ 5 obstructive respiratory events/hour with symptoms OR ≥ 15 events/hour regardless of symptoms.',
    coreCriteria: [
      'Nocturnal symptoms (loud snoring, witnessed apneas, choking/gasping arousals) and daytime non-restorative sleep, fatigue, morning headaches, or cognitive fog paired with polysomnographic apnea-hypopnea events.'
    ],
    exclusions: ['Differentiate from Central Sleep Apnea, primary insomnia, nocturnal panic attacks, and major depression fatigue.'],
    subtypesOrSpecifiers: ['Mild (AHI 5–14)', 'Moderate (AHI 15–29)', 'Severe (AHI ≥ 30)'],
    differentialDiagnosis: [
      'Treatment-Resistant Depression / Chronic Fatigue (up to ~20%–30% of TRD referrals have unrecognized OSA!)',
      'Nocturnal Panic Attacks (OSA choking spells cause sudden awakenings mimicking nocturnal panic)'
    ],
    firstLineTreatments: [
      'First-Line Medical Therapy: Continuous Positive Airway Pressure (CPAP — gold standard); mandibular advancement devices in mild-moderate/CPAP-intolerant cases; weight reduction and positional therapy.',
      'Psychotropic Safety: Minimize sedative-hypnotics, benzodiazepines, opioids, alcohol, and marked weight-gain antipsychotics (olanzapine/clozapine/quetiapine) that worsen upper-airway hypotonia.'
    ],
    clinicalPearls: [
      'Always screen STOP-BANG in patients with refractory depression, resistant hypertension, morning headaches, or nocturnal panic—treating OSA often dramatically resolves secondary depressive fatigue and daytime somnolence.'
    ],
    dsm5TrNotes: 'Classified under Breathing-Related Sleep Disorders with explicit AHI thresholds (≥ 5 with symptoms or ≥ 15 asymptomatic).',
    icd11Notes: 'ICD-11 (7A41) aligns with AASM ICSD-3 adult/pediatric obstructive sleep apnea diagnostic standards.'
  },
  central_sleep_apnea: {
    summary:
      'Recurrent episodes of absent or diminished airflow during sleep driven by transient cessation of brainstem ventilatory drive rather than upper-airway obstruction.',
    durationRequired: 'Polysomnography: ≥ 5 central apneas/hypopneas per hour of sleep.',
    coreCriteria: [
      'Recurrent sleep apneas/hypopneas without respiratory effort, including Cheyne-Stokes respiration, chronic opioid-induced central apnea, or high-altitude periodic breathing.'
    ],
    exclusions: ['Rule out obstructive sleep apnea, primary neuromuscular hypoventilation, and uncompensated heart failure.'],
    subtypesOrSpecifiers: ['Idiopathic CSA', 'Cheyne-Stokes breathing (HFrEF/stroke)', 'Medication/Opioid-induced CSA'],
    differentialDiagnosis: [
      'Obstructive Sleep Apnea (persistent thoracoabdominal effort against closed airway vs. absent effort in CSA)',
      'Complex/Treatment-Emergent CSA after CPAP initiation'
    ],
    firstLineTreatments: [
      'Etiology-Focused Care: Optimize heart failure medical therapy (GDMT), taper/minimize chronic opioids/sedatives where clinically feasible, and apply sleep-medicine-guided PAP/O2.',
      'CRITICAL CONTRAINDICATION (SERVE-HF Trial): Adaptive Servo-Ventilation (ASV) is CONTRAINDICATED in patients with chronic symptomatic heart failure with LVEF ≤ 45% and predominant central sleep apnea due to significantly increased cardiovascular mortality!'
    ],
    clinicalPearls: [
      'Remember the landmark SERVE-HF safety rule: never prescribe ASV empirically for CSA without verifying LVEF > 45%.'
    ],
    dsm5TrNotes: 'Distinguishes Idiopathic, Cheyne-Stokes, and Comorbid Opioid-Induced Central Sleep Apnea.',
    icd11Notes: 'ICD-11 (7A40) subdivides Central Sleep Apneas by cardiopulmonary and medication etiology.'
  },
  circadian_rhythm_sleep: {
    summary:
      'Persistent mismatch between the endogenous circadian pacemaker (SCN) and societal/occupational sleep-wake schedules leading to chronic insomnia, excessive sleepiness, and mood vulnerability.',
    durationRequired: 'Persistent/recurrent misalignment typically ≥ 3 months (except transient jet lag).',
    coreCriteria: [
      'Chronic disruption of sleep-wake timing causing insomnia during desired sleep windows and/or excessive sleepiness during desired wake hours, verified via sleep diary/actigraphy.'
    ],
    exclusions: ['Differentiate Delayed Sleep-Wake Phase Disorder from primary insomnia or teen screen behavior; evaluate blind non-24-hour rhythm and shift-work disorder.'],
    subtypesOrSpecifiers: ['Delayed Sleep Phase', 'Advanced Sleep Phase', 'Irregular Sleep-Wake', 'Non-24-Hour', 'Shift Work Disorder'],
    differentialDiagnosis: [
      'Primary Insomnia Disorder (difficulty sleeping regardless of clock timing vs. intact consolidated sleep when permitted to sleep on internal schedule!)',
      'Bipolar Disorder Circadian Vulnerability (evening chronotype and phase delays correlate with mood instability)'
    ],
    firstLineTreatments: [
      'Chronotherapy (AASM Guideline): Timed morning bright light therapy (10,000 lux upon natural wake for Delayed Phase) combined with low-dose timed melatonin (0.5–3 mg several hours before dim-light melatonin onset [DLMO]) and strict wake-time anchoring.',
      'Non-24-Hour (Blind Individuals): Tasimelteon (MT1/MT2 agonist) or carefully timed melatonin.'
    ],
    clinicalPearls: [
      'A classic diagnostic clue for Delayed Sleep Phase Disorder is completely normal, deep, refreshing sleep on weekends/vacations when allowed to sleep 03:00–11:00—hypnotic pills fail if internal phase timing is ignored.'
    ],
    dsm5TrNotes: 'Covers 5 major circadian subtypes verified with sleep logs or actigraphy.',
    icd11Notes: 'ICD-11 (7A60–7A6Z) assigns distinct codes for Delayed, Advanced, Irregular, Non-24h, and Shift-Work circadian disorders.'
  },
  nightmare_disorder: {
    summary:
      'Repeated occurrences of extended, dysphoric, well-remembered dreams involving threats to survival, security, or physical integrity, leading to rapid full orientation upon awakening and daytime distress.',
    durationRequired: 'Acute (< 1 month), Subacute (1–6 months), Persistent (≥ 6 months).',
    coreCriteria: [
      'Recurrent dysphoric vivid dreams during REM sleep causing rapid alertness upon awakening with clear dream recall (unlike NREM sleep terrors).',
      'Causes clinically significant distress or sleep-avoidance impairment.'
    ],
    exclusions: ['Distinguish from Sleep Terrors (NREM slow-wave, autonomic panic, amnesia, hard to console), REM Sleep Behavior Disorder (dream-enactment motor violence), and acute drug withdrawal.'],
    subtypesOrSpecifiers: ['Idiopathic vs. Trauma/PTSD-associated nightmares; drug-induced (beta-blockers, varenicline, SSRIs/SNRIs, cholinesterase inhibitors)'],
    differentialDiagnosis: [
      'NREM Sleep Terrors (first third of night, screaming, unconsolable, morning amnesia)',
      'REM Sleep Behavior Disorder (acting out dreams physically; high synucleinopathy risk in older adults)'
    ],
    firstLineTreatments: [
      'Psychotherapy (AASM 2018 First-Line): Imagery Rehearsal Therapy (IRT — rewriting the nightmare script with a safe ending and rehearsing while awake) is the top evidence-based intervention.',
      'Pharmacotherapy: Prazosin may be considered for PTSD-associated nightmares (remember VA/DoD 2023 Weak For nightmares vs. Suggests Against global PTSD!). Review offending medications (propranolol, varenicline, evening donepezil).'
    ],
    clinicalPearls: [
      'Because nightmares occur in REM sleep (predominantly final third of the night) and result in full crisp awakening with vivid story recall, clinicians can readily distinguish them at the bedside from early-night NREM sleep terrors.'
    ],
    dsm5TrNotes: 'Specifiers include during sleep onset vs. idiopathic vs. comorbid PTSD.',
    icd11Notes: 'ICD-11 (7B01.2) classifies Nightmare Disorder under REM-related Parasomnias.'
  },
  rem_sleep_behavior: {
    summary:
      'REM-sleep parasomnia characterized by loss of normal physiological REM muscle atonia (RSWA) resulting in vocalizations and complex, often injurious dream-enacting motor movements.',
    durationRequired: 'Polysomnographic confirmation of REM Sleep Without Atonia (RSWA) + clinical dream-enactment history.',
    coreCriteria: [
      'Repeated episodes of arousal during REM sleep with vocalization and/or complex motor behaviors matching dream content.',
      'Rapid awakening and alertness upon arousal with clear dream recall (later half of night when REM predominates).'
    ],
    exclusions: [
      'Rule out severe Obstructive Sleep Apnea ("pseudo-RBD"), SSRI/SNRI/venlafaxine-induced REM atonia loss, and nocturnal frontal lobe epilepsy.'
    ],
    subtypesOrSpecifiers: ['Idiopathic/Isolated RBD (> 70%–80% convert over 10–15 years to alpha-synucleinopathy: Parkinson disease, DLB, MSA!)', 'Secondary drug-induced (SSRIs/SNRIs/TCAs/mirtazapine)'],
    differentialDiagnosis: [
      'NREM Somnambulism / Sleep Terrors (early-night, amnestic, non-dream-enacting)',
      'Nocturnal Frontal Lobe Epilepsy & Severe OSA Pseudo-RBD'
    ],
    firstLineTreatments: [
      'Safety Engineering (MANDATORY FIRST STEP): Lower mattress or pad floor, remove sharp furniture/weapons from bedroom, protect bed partner (sleep separately until controlled).',
      'Pharmacotherapy (AASM 2023 RBD Guideline): Immediate-release Melatonin (3–12 mg at bedtime — first-line in older adults/neurodegenerative disease) OR low-dose Clonazepam (0.25–1 mg at bedtime — effective but watch fall/apnea/cognitive risks); review/discontinue exacerbating SSRIs/SNRIs if feasible.'
    ],
    clinicalPearls: [
      'Isolated adult-onset RBD is the strongest clinical prodromal biomarker for alpha-synuclein neurodegeneration (Parkinson’s disease, Dementia with Lewy Bodies, Multiple System Atrophy)—refer to neurology/sleep medicine for PSG and longitudinal follow-up.'
    ],
    dsm5TrNotes: 'Requires video-polysomnography demonstration of REM Sleep Without Atonia (RSWA).',
    icd11Notes: 'ICD-11 (7B01.0) classifies RBD under Parasomnias Related to REM Sleep.'
  },
  nrem_arousal_parasomnia: {
    summary:
      'Incomplete arousals from deep slow-wave NREM sleep (N3) during the first third of the night, presenting as Sleepwalking (Somnambulism) or Sleep Terrors (Pavor Nocturnus) with autonomic storm and morning amnesia.',
    durationRequired: 'Recurrent NREM arousal episodes causing distress, injury risk, or sleep disruption.',
    coreCriteria: [
      'Incomplete awakening from slow-wave sleep usually in the first third of the major sleep period, accompanied by either sleepwalking (rising and ambulating with blank stare, unresponsiveness) OR sleep terrors (abrupt panicky scream, intense tachycardia/diaphoresis/mydriasis).',
      'Minimal or no dream imagery recalled and complete amnesia for the episode next morning.'
    ],
    exclusions: ['Rule out nocturnal epilepsy, RBD, nightmare disorder, Z-drug (zolpidem/zopiclone) complex sleep behaviors, and nocturnal OSA triggers.'],
    subtypesOrSpecifiers: ['Sleepwalking type (including sleep-related eating/sex)', 'Sleep terror type'],
    differentialDiagnosis: [
      'Nightmare Disorder (late-night REM, vivid dream story, easily consoled, no amnesia)',
      'Zolpidem/Zopiclone-Induced Complex Sleep Behaviors (sleep-driving, sleep-eating — FDA boxed warning -> discontinue drug immediately!)'
    ],
    firstLineTreatments: [
      'Safety & Trigger Control: Lock windows/doors, block stairs, remove hazards; avoid sleep deprivation, fever, alcohol, and Z-drugs; treat occult OSA/RLS triggers; do NOT forcefully restrain or shake the person during an episode (gentle redirection back to bed).',
      'Scheduled Awakenings & Care: For frequent predictable childhood episodes, brief "scheduled awakenings" 15–30 minutes prior to usual event time; adult injury-risk refractory cases may warrant specialist short-term clonazepam.'
    ],
    clinicalPearls: [
      'Classic distinction: Sleep Terrors strike 60–120 minutes after sleep onset with extreme autonomic panic and complete morning amnesia, whereas Nightmares occur toward morning with clear story recall.'
    ],
    dsm5TrNotes: 'Combines Sleepwalking and Sleep Terrors under Non–Rapid Eye Movement Sleep Arousal Disorders.',
    icd11Notes: 'ICD-11 (7B00) covers Disorders of Arousal from Non-REM Sleep.'
  },
  parkinson_ncd: {
    summary:
      'Progressive executive, visuospatial, and memory cognitive decline occurring in established Parkinson’s disease, frequently complicated by visual hallucinations, delusions, and extreme dopamine-antagonist sensitivity.',
    durationRequired: 'Parkinson motor onset precedes cognitive decline by ≥ 1 year (1-year rule vs. DLB).',
    coreCriteria: [
      'Cognitive decline (prominent executive, attention, and visuospatial impairment) emerging ≥ 1 year after established idiopathic Parkinson’s disease motor symptoms.'
    ],
    exclusions: ['If dementia precedes or begins within 1 year of parkinsonism, diagnose Dementia with Lewy Bodies (DLB); rule out delirium, subdural hematoma, B12/thyroid deficits, and anticholinergic toxicity.'],
    subtypesOrSpecifiers: ['Parkinson’s Disease MCI vs. Parkinson’s Disease Dementia (PDD)', 'Parkinson’s Disease Psychosis (visual hallucinations, illusions, paranoid delusions)'],
    differentialDiagnosis: [
      'Dementia with Lewy Bodies (dementia precedes or arises within 12 months of parkinsonism)',
      'Drug-induced delirium/psychosis (dopamine agonists, amantadine, anticholinergics [biperiden/trihexyphenidyl!])'
    ],
    firstLineTreatments: [
      'Cognition: Oral or transdermal Rivastigmine is the primary evidence-based/approved cholinesterase inhibitor for Parkinson’s Disease Dementia.',
      'Parkinson’s Psychosis: FIRST audit and stepwise reduce offending medications (stop anticholinergics, amantadine, MAO-B inhibitors, dopamine agonists while preserving levodopa!). If severe psychosis persists: Clozapine (low dose 6.25–50 mg with ANC monitoring — strongest efficacy without worsening motor PD), Quetiapine (widely used pragmatically though RCT data mixed), or Pimavanserin (5-HT2A inverse agonist, FDA-approved in US). Haloperidol is CONTRAINDICATED per SmPC/labeling in Parkinson disease and DLB; AVOID risperidone, fluphenazine, aripiprazole, and (per NICE NG71) olanzapine due to severe motor worsening and akinetic crisis risk.'
    ],
    clinicalPearls: [
      'Even tiny doses of high-potency D2 blockers (haloperidol, risperidone) can trigger severe akinesia, aspiration, or NMS-like crises in Parkinson’s disease and DLB.'
    ],
    dsm5TrNotes: 'Applies the clinical "1-year motor-before-dementia rule" distinguishing PDD from DLB.',
    icd11Notes: 'ICD-11 (6D85.0) classifies Dementia Due to Parkinson Disease.'
  },
  huntington_ncd: {
    summary:
      'Autosomal-dominant neurodegenerative CAG-trinucleotide expansion disorder (HTT gene) presenting with subcortical executive decline, chorea, severe irritability, apathy, OCD-like perseveration, and high suicide risk.',
    durationRequired: 'Progressive genetic disorder; psychiatric/executive changes often precede overt chorea by years.',
    coreCriteria: [
      'Confirmed HTT CAG-repeat expansion (≥ 36–40 repeats) or family history + progressive chorea, bradykinesia, executive dysfunction, slowing, and neuropsychiatric changes.'
    ],
    exclusions: ['Rule out Wilson disease, tardive dyskinesia, Sydenham chorea, systemic lupus, and neuroacanthocytosis.'],
    subtypesOrSpecifiers: ['Prodromal/Early behavioral phase (irritability, depression, apathy, suicidality) vs. Manifest motor/cognitive stage'],
    differentialDiagnosis: [
      'Tardive Dyskinesia / Drug-Induced Chorea',
      'Frontotemporal Dementia / Primary Major Depression or Psychosis (early prodromal psychiatric mimic)'
    ],
    firstLineTreatments: [
      'Multidisciplinary & Psychiatric Care: SSRIs/SNRIs for depression/irritability/perseveration, mirtazapine for sleep/weight, cautious atypical antipsychotics (olanzapine/risperidone/aripiprazole) when chorea + agitation/psychosis coexist.',
      'Chorea-Targeted Therapy: VMAT2 inhibitors (Deutetrabenazine, Tetrabenazine, or Valbenazine — FDA-approved for HD chorea; watch boxed warning for depression and suicidal ideation!). Genetic counseling before predictive testing.'
    ],
    clinicalPearls: [
      'Suicide rates in Huntington’s disease are ~4–6x the general population—especially around genetic testing disclosure and early functional loss; remember VMAT2 inhibitors also carry depression/suicidality boxed warnings.'
    ],
    dsm5TrNotes: 'Recognizes executive slowing and psychiatric prodromes preceding chorea.',
    icd11Notes: 'ICD-11 (6D85.1) classifies Dementia Due to Huntington Disease.'
  },
  prion_ncd: {
    summary:
      'Rapidly progressive, uniformly fatal spongiform neurodegenerative dementia (most commonly sporadic Creutzfeldt-Jakob Disease [sCJD]) presenting over weeks to months with myoclonus, ataxia, visual disturbances, and akinetic mutism.',
    durationRequired: 'Rapid progression over weeks to a few months (distinct from multi-year Alzheimer progression).',
    coreCriteria: [
      'Rapidly progressive dementia plus ≥ 2 features: myoclonus (startle-sensitive), cerebellar/visual dysfunction, pyramidal/extrapyramidal signs, akinetic mutism.',
      'Diagnostic support: Brain MRI DWI/FLAIR cortical ribboning & basal ganglia hyperintensity, CSF RT-QuIC (high sensitivity/specificity), 14-3-3 protein, and periodic sharp wave complexes on EEG.'
    ],
    exclusions: [
      'URGENT TREATABLE MIMICS FIRST: Autoimmune/paraneoplastic encephalitis (anti-NMDAR, LGI1), Hashimoto encephalopathy (SREAT), neurosyphilis, CNS lymphoma, toxic-metabolic delirium (lithium/valproate hyperammonemia), and viral encephalitis!'
    ],
    subtypesOrSpecifiers: ['Sporadic CJD (~85%), Familial/Genetic PRNP (~10–15%), Acquired/Variant CJD'],
    differentialDiagnosis: [
      'Autoimmune Encephalitis (TREATABLE! Always send autoimmune/paraneoplastic antibody panels before concluding CJD)',
      'Lithium/Bismuth/Valproate Encephalopathy & Nonconvulsive Status Epilepticus'
    ],
    firstLineTreatments: [
      'Urgent Neurological Workup & Palliative Support: No curative disease-modifying therapy exists; confirm via MRI DWI + CSF RT-QuIC while empirically ruling out treatable autoimmune encephalitis (steroids/IVIG only if autoimmune suspected). Focus on symptom control (clonazepam/levetiracetam for distressing myoclonus), caregiver/hospice support, and biosafety infection protocols.'
    ],
    clinicalPearls: [
      'Subacute neuropsychiatric decline with behavioral change, insomnia, and myoclonus over weeks should prompt urgent brain MRI with DWI and lumbar puncture—never dismiss rapidly progressive decline as routine dementia or primary depression.'
    ],
    dsm5TrNotes: 'Highlights insidious-to-rapid progression with cerebellar, myoclonic, and extrapyramidal features.',
    icd11Notes: 'ICD-11 (6D85.2) classifies Dementia Due to Prion Disease.'
  },
  tbi_ncd: {
    summary:
      'Acute or persistent neurocognitive, executive, mood, and behavioral sequelae following closed or penetrating head trauma (concussion, contusion, diffuse axonal injury, intracranial hemorrhage).',
    durationRequired: 'Immediate post-injury onset (or upon regaining consciousness) persisting beyond acute post-concussion recovery.',
    coreCriteria: [
      'Evidence of traumatic brain injury (loss of consciousness, post-traumatic amnesia, disorientation, or neuroimaging/focal neurological signs) followed by persistent impairment in attention, processing speed, executive function, memory, or affective disinhibition.'
    ],
    exclusions: ['Exclude subdural/epidural hematoma expansion, post-traumatic epilepsy, hydrocephalus, pituitary/thyroid insufficiency, and comorbid PTSD/substance intoxication.'],
    subtypesOrSpecifiers: ['Mild (concussion) vs. Moderate-to-Severe TBI; with behavioral disturbance (apathy, disinhibition, emotional lability)'],
    differentialDiagnosis: [
      'PTSD & Major Depressive Disorder (frequent comorbidities overlapping fatigue, poor concentration, and irritability)',
      'Subdural Hematoma & Post-Traumatic Normal Pressure Hydrocephalus'
    ],
    firstLineTreatments: [
      'Neurorehabilitation & CBT: Multidisciplinary cognitive rehabilitation, graded return to activity, sleep stabilization, and trauma-informed CBT.',
      'Pharmacotherapy ("Start Low, Go Very Slow"): SSRIs (sertraline, citalopram/escitalopram) for post-TBI depression/lability; amantadine/methylphenidate cautiously for severe apathy/attention/arousal under neurology-psychiatry coordination; AVOID high-anticholinergic TCAs, bupropion (seizure risk!), and chronic benzodiazepines.'
    ],
    clinicalPearls: [
      'Injured brains have markedly lowered seizure thresholds and heightened sensitivity to anticholinergic delirium and sedatives—bupropion and clozapine carry particular seizure caution post-TBI.'
    ],
    dsm5TrNotes: 'Distinguishes mild vs. major NCD due to TBI based on functional independence.',
    icd11Notes: 'ICD-11 (6D85.3 / 6E69) captures Neurocognitive and Secondary Mental/Behavioral Syndromes post-TBI.'
  },
  hiv_ncd: {
    summary:
      'HIV-associated neurocognitive disorder (HAND) spanning asymptomatic neurocognitive impairment (ANI), mild neurocognitive disorder (MND), and HIV-associated dementia (HAD) caused by CNS viral inflammation.',
    durationRequired: 'Documented HIV infection with subcortical slowing, attentional/executive decline, and motor clumsiness.',
    coreCriteria: [
      'Acquired impairment across ≥ 2 cognitive domains (attention/working memory, executive function, processing speed, motor coordination) attributable to HIV after ruling out opportunistic CNS diseases.'
    ],
    exclusions: ['Urgently exclude CNS opportunistic infections (toxoplasmosis, cryptococcal meningitis, PML, neurosyphilis, CMV), substance use, and ART neurotoxicity (efavirenz!).'],
    subtypesOrSpecifiers: ['ANI (Asymptomatic), MND (Mild functional impact), HAD (Severe subcortical dementia — markedly reduced in modern ART era)'],
    differentialDiagnosis: [
      'Opportunistic CNS Infection (MRI + LP mandatory in advanced immunosuppression)',
      'Efavirenz-Induced Neuropsychiatric Toxicity (vivid nightmares, depression, psychosis, suicidality — switch ART regimen!) & Major Depression'
    ],
    firstLineTreatments: [
      'Cornerstone Medical Treatment: Optimal suppressive Antiretroviral Therapy (ART) with CNS penetration-effectiveness (CPE) guided by infectious diseases—effective viral suppression stabilizes or partially reverses HAND.',
      'Psychiatric Pharmacotherapy Interaction Rule: ALWAYS check CYP3A4/CYP2D6 drug interactions with ritonavir/cobicistat boosters (strong CYP3A4/P-gp inhibitors markedly raise quetiapine, lurasidone [CONTRAINDICATED!], pimozide, midazolam, trazodone, and triazolam!).'
    ],
    clinicalPearls: [
      'Before prescribing ANY psychotropic in a patient on HIV therapy, run a formal ART–psychotropic interaction check: ritonavir/cobicistat + quetiapine/lurasidone/oral midazolam/pimozide risks life-threatening toxicity.'
    ],
    dsm5TrNotes: 'Recognizes subcortical cognitive/motor slowing and apathy across Mild vs. Major HIV NCD.',
    icd11Notes: 'ICD-11 (6D85.4) classifies Dementia Due to Human Immunodeficiency Virus.'
  },
  anti_nmdar_encephalitis: {
    summary:
      'Life-threatening autoimmune synaptic encephalitis mediated by CSF IgG antibodies against the GluN1 subunit of the NMDA receptor, famously presenting with acute psychiatric psychosis/catatonia followed by seizures, dyskinesias, and dysautonomia.',
    durationRequired: 'Acute-to-subacute onset (days to weeks), often preceded by a brief viral-like prodrome.',
    coreCriteria: [
      'Subacute (< 3 months) onset of psychiatric/behavioral symptoms (psychosis, mania, catatonia, mutism, memory loss) PLUS ≥ 1 neurologic hallmark: seizures, orofacial/limb dyskinesias, speech dysfunction, decreased consciousness, autonomic instability, or central hypoventilation.',
      'Confirmation: CSF anti-GluN1 NMDA receptor IgG antibodies (more sensitive/specific than serum!).'
    ],
    exclusions: ['Rule out viral encephalitis (HSV!), malignant catatonia/NMS, toxic-metabolic delirium, and primary first-episode schizophrenia.'],
    subtypesOrSpecifiers: ['Paraneoplastic (especially ovarian teratoma in young reproductive-age women!) vs. Post-HSV / Idiopathic'],
    differentialDiagnosis: [
      'First-Episode Schizophrenia / Acute Mania (rarely exhibits rapid progression to orofacial dyskinesias, seizures, and autonomic collapse)',
      'Neuroleptic Malignant Syndrome (patients with anti-NMDAR encephalitis show extreme neuroleptic hypersensitivity and may develop fever/CK rise/rigidity after a single dose of haloperidol!)'
    ],
    firstLineTreatments: [
      'URGENT IMMUNOTHERAPY + TUMOR SEARCH (Graus Criteria / Neurology Lead): First-line high-dose IV methylprednisolone + IVIG or plasma exchange (PLEX) PLUS immediate pelvic ultrasound/MRI for ovarian teratoma (surgical resection drastically speeds recovery!); second-line rituximab/cyclophosphamide if refractory.',
      'Psychiatric Supportive Care: AVOID high-potency D2 blockers (trigger severe NMS-like autonomic instability/dystonia!); manage agitation/catatonia cautiously with lorazepam, clonidine/dexmedetomidine, or low-dose quetiapine while definitive immunotherapy works.'
    ],
    clinicalPearls: [
      'RED FLAGS IN FIRST-EPISODE PSYCHOSIS: Viral prodrome, new seizures, orofacial twitching/dyskinesias, rapid catatonia, severe autonomic swings, or sudden NMS after low-dose antipsychotic -> test CSF anti-NMDAR antibodies IMMEDIATELY!'
    ],
    dsm5TrNotes: 'Coded as Psychotic Disorder or Catatonia Due to Another Medical Condition (Autoimmune Encephalitis).',
    icd11Notes: 'ICD-11 classifies Anti-NMDAR Encephalitis under Immune-Mediated Encephalitides (8E4A.0) alongside Secondary Psychotic/Catatonic Syndromes (6E61).'
  },
  epilepsy_neuropsych: {
    summary:
      'Spectrum of psychiatric syndromes temporally and neurobiologically linked to epilepsy—including postictal psychosis, interictal dysphoric disorder, and forced normalization.',
    durationRequired: 'Temporally tied to seizure frequency, postictal lucid intervals (12–72 hours), or abrupt EEG normalization.',
    coreCriteria: [
      'Postictal Psychosis: Psychosis emerging 12–72 hours after a cluster of seizures following a clear "lucid interval," with affective lability, religious/paranoid delusions, and confusion.',
      'Interictal Dysphoric Disorder: Fluctuating chronic irritability, depressive anergia, insomnia, fear, and euphoric bursts between seizures (classically temporal lobe epilepsy).'
    ],
    exclusions: ['Exclude antiepileptic drug toxicity/behavioral side effects (levetiracetam irritability/aggression, topiramate cognitive slowing/depression, phenobarbital), nonconvulsive status epilepticus, and primary schizophrenia.'],
    subtypesOrSpecifiers: ['Pre-ictal / Ictal (aura/NCSE) / Postictal / Interictal / Alternative Psychosis (Forced Normalization)'],
    differentialDiagnosis: [
      'Levetiracetam-Induced Behavioral Irritability/Psychosis (resolves upon switching AED)',
      'Nonconvulsive Status Epilepticus (emergency EEG required for abrupt unexplained confusion or catatonia)'
    ],
    firstLineTreatments: [
      'Postictal Psychosis: Optimize antiepileptic seizure control with neurology + short-term benzodiazepines and low-dose atypical antipsychotic (risperidone/quetiapine/olanzapine) for rapid resolution.',
      'Interictal Depression/Anxiety: Prioritize seizure-safe antidepressants—SSRIs (sertraline, citalopram/escitalopram) or SNRIs—and STRICTLY AVOID bupropion, clomipramine, maprotiline, and clozapine (markedly lower seizure threshold!). Remember carbamazepine/phenytoin strongly induce CYP metabolism and slash SSRI/antipsychotic blood levels.'
    ],
    clinicalPearls: [
      'A classic "lucid interval" of 1–3 days between a seizure cluster and abrupt grandiose/religious psychosis is the diagnostic signature of Postictal Psychosis.',
      'Sertraline and citalopram/escitalopram have among the most favorable seizure safety profiles among antidepressants; bupropion is contraindicated.'
    ],
    dsm5TrNotes: 'Coded under Psychotic or Mood Disorder Due to Another Medical Condition (Epilepsy).',
    icd11Notes: 'ICD-11 (6E61 / 6E62) captures Secondary Psychotic and Mood Syndromes due to Neurological Conditions.'
  },
  pans_pandas_note: {
    summary:
      'Research/clinical concept describing abrupt overnight onset of severe pediatric OCD or food restriction (PANS), or proposed Group A Streptococcus-triggered neuropsychiatric exacerbations (PANDAS)—currently lacking standalone DSM-5-TR recognition and holding contested/inconclusive evidence for routine antibiotic or immunomodulatory therapy.',
    durationRequired: 'Research criteria describe hyperacute/dramatic 24–72 hour symptom explosion (atypical compared to gradual classic pediatric OCD).',
    coreCriteria: [
      'Proposed PANS Research Criteria (Swedo et al.): Abrupt, dramatic onset of OCD or severely restricted food intake PLUS ≥ 2 concurrent neuropsychiatric features (separation anxiety, tics/choreiform movements, behavioral regression, school deterioration, sensory/motor abnormalities, urinary frequency/enuresis).'
    ],
    exclusions: [
      'MANDATORY: Actively rule out Sydenham chorea (acute rheumatic fever — requires secondary penicillin prophylaxis!), autoimmune encephalitis (anti-NMDAR/basal ganglia), Wilson disease, acute bacterial meningitis/sinusitis, and standard pediatric OCD/Tourette disorder.'
    ],
    subtypesOrSpecifiers: ['Evidence & Consensus Note: Standalone ICD/DSM category absent; Sydenham chorea IS an established post-streptococcal entity whereas non-Sydenham PANDAS remains debated.'],
    differentialDiagnosis: [
      'Sydenham Chorea / Acute Rheumatic Fever (established cardiac/joint/choreiform autoimmune entity requiring AHA prophylaxis)',
      'Classic Pediatric OCD, ARFID, Tourette Disorder, Autoimmune Encephalitis'
    ],
    firstLineTreatments: [
      'Evidence-Based Standard Psychiatric Care FIRST (AACAP / AAP / Cochrane): Treat acute OCD, tics, or eating restriction promptly with standard first-line Exposure and Response Prevention (ERP), family CBT, nutritional stabilization, and age-appropriate SSRIs—never withhold proven psychiatric care while pursuing unproven protocols!',
      'Infectious & Immunomodulatory Caveat: Treat confirmed acute Group A Strep pharyngitis per standard pediatric infectious guidelines; however, long-term prophylactic antibiotics, routine tonsillectomy, IVIG, or plasmapheresis lack sufficient high-quality RCT certainty (Cochrane / AAP) and should be restricted to specialist multidisciplinary immunology/neurology centers when objective autoimmune markers exist.'
    ],
    clinicalPearls: [
      'Balance clinical humility and parental validation: validate the traumatic suddenness of severe abrupt pediatric OCD while maintaining rigorous scientific honesty that routine chronic antibiotics or IVIG are NOT universally established standards outside confirmed infection or formal autoimmune disease.'
    ],
    dsm5TrNotes: 'No standalone DSM-5-TR diagnosis; coded descriptively under OCD or Obsessive-Compulsive Disorder Due to Another Medical Condition when warranted.',
    icd11Notes: 'No standalone PANDAS code; post-infectious autoimmune syndromes fall under Neurology Chapter 8 when proven.'
  },
  sexual_dysfunctions_overview: {
    summary:
      'Clinically distressing disturbances in sexual desire, subjective/physiological arousal, erectile function, orgasmic capacity, or genito-pelvic pain—multifactorial in origin and evaluated under distinct DSM-5-TR and ICD-11 Chapter 17 criteria.',
    durationRequired: 'DSM-5-TR generally requires >=6 months and persistence across ~75%–100% of occasions (excluding substance/medication-induced cases). ICD-11 Chapter 17 evaluates persistence over several months with distress without imposing a uniform 6-month / 75%–100% threshold across every category.',
    coreCriteria: [
      'ICD-11 Chapter 17 codes: Hypoactive sexual desire dysfunction (HA00), Sexual arousal dysfunctions (HA01), Orgasmic dysfunctions (HA02), Ejaculatory dysfunctions (HA03), and Sexual pain-penetration disorder (HA20; etiology extensions HA40).',
      'DSM-5-TR captures male hypoactive desire, female sexual interest/arousal, erectile, delayed/premature ejaculation, female orgasmic, and genito-pelvic pain/penetration disorders alongside clinically significant distress.'
    ],
    exclusions: ['Exclude severe relationship distress, partner violence, inadequate stimulation, vascular/pelvic neuropathy, endocrine disease (low testosterone, hyperprolactinemia, thyroid, diabetes), and offending medications (SSRIs/SNRIs, risperidone/amisulpride, beta-blockers, thiazides).'],
    subtypesOrSpecifiers: ['Lifelong vs. Acquired', 'Generalized vs. Situational', 'Mild / Moderate / Severe (+ ICD-11 HA40 etiological specifiers)'],
    differentialDiagnosis: [
      'Psychotropic-Induced Sexual Dysfunction (SSRIs/SNRIs; hyperprolactinemia from risperidone/paliperidone/amisulpride)',
      'Atherosclerotic / Diabetic Erectile Dysfunction (check morning erections and cardiovascular lipids/HbA1c)'
    ],
    firstLineTreatments: [
      'Biopsychosocial & Multidisciplinary Sex Therapy: Sensate focus, CBT, anxiety reduction, and couples sex therapy. Genito-pelvic pain/penetration care should be individualized and multidisciplinary (gynecologic/urologic evaluation, pelvic-floor physical therapy, pain education, and psychological care—using graduated dilation selectively rather than as a universal protocol).',
      'Pharmacotherapy & Switching: PDE-5 inhibitors in erectile dysfunction (CONTRAINDICATED with nitrates/riociguat!). If SSRI-induced -> consider dose reduction or switching to lower-risk mechanisms (bupropion, vortioxetine, mirtazapine, agomelatine — lower risk, though not zero risk).'
    ],
    clinicalPearls: [
      'Preserved nocturnal/morning erections support psychological/situational or serotonergic factors rather than pure organic vascular disease.',
      'Compulsive Sexual Behavior Disorder (ICD-11 6C72 under Impulse Control Disorders) explicitly excludes distress driven solely by moral/religious disapproval or high sexual drive alone.'
    ],
    dsm5TrNotes: 'Maintains separate female and male specific categories (generally >=6 months) plus substance/medication-induced sexual dysfunction.',
    icd11Notes: 'ICD-11 relocated Sexual Dysfunctions out of Mental Disorders into Chapter 17 (Conditions Related to Sexual Health: HA00–HA40) and placed CSBD under 6C72.'
  },
  paraphilic_disorders_overview: {
    summary:
      'Clinical and legal distinction between consensual atypical sexual interests (not a mental disorder) and a Paraphilic Disorder—diagnosed ONLY when persistent arousal patterns involve non-consenting/unable-to-consent individuals (including children) OR cause marked personal distress/harm.',
    durationRequired: 'DSM-5-TR: recurrent intense urges, fantasies, or behaviors persisting >=6 months; ICD-11: sustained patterns involving non-consenting persons or significant distress/harm.',
    coreCriteria: [
      'Atypical sexual focus (voyeuristic, exhibitionistic, frotteuristic, sexual masochism/sadism, pedophilic, fetishistic, transvestic) PLUS EITHER clinically significant personal distress/impairment OR acting on urges with a non-consenting person (ANY sexual involvement with children is an absolute forensic/child-protection crime).'
    ],
    exclusions: ['Consensual harmless atypical sexual practices among adults do NOT constitute a psychiatric disorder. Rule out frontal-lobe disinhibition (FTD, TBI), severe bipolar mania, dopaminergic agonist dysregulation (pramipexole/ropinirole), and acute psychosis.'],
    subtypesOrSpecifiers: ['Exhibitionistic (6D30)', 'Voyeuristic (6D31)', 'Pedophilic (6D32)', 'Coercive Sexual Sadism (6D33)', 'Frotteuristic (6D34)', 'Other Paraphilic Disorders (6D35–6D3Z)'],
    differentialDiagnosis: [
      'Consensual non-pathological atypical interests (NOT a psychiatric disorder) vs. Paraphilic Disorder vs. OCD Sexual Intrusions (ego-dystonicity is a helpful supportive indicator in OCD, though behavioral risk still requires direct assessment)',
      'Dopamine Agonist-Induced Hypersexuality (pramipexole/ropinirole) & Bipolar Mania / FTD'
    ],
    firstLineTreatments: [
      'Specialized Psychotherapy & Child-Safety Framework: Risk-Need-Responsivity CBT, relapse prevention, empathy/accountability, and strict adherence to mandatory child-protection/reporting laws.',
      'Pharmacotherapy (Specialist/Forensic Indications — WFSBP 2020): High-dose SSRIs for compulsive sexual urges; antiandrogens (cyproterone acetate where approved) or GnRH agonists (triptorelin/leuprolide) strictly in high-risk adult disorders under informed endocrine/forensic monitoring.'
    ],
    clinicalPearls: [
      'When an older adult or Parkinson’s patient presents with abrupt unprecedented hypersexual/paraphilic behavior, check neuroimaging for frontal lesions and audit dopamine agonists.'
    ],
    dsm5TrNotes: 'Explicitly distinguishes consensual atypical paraphilic interests from diagnosable Paraphilic Disorders.',
    icd11Notes: 'ICD-11 (6D30–6D3Z) restricts paraphilic disorders strictly to patterns involving non-consenting persons or personal distress/harm.'
  },
  gender_incongruence: {
    summary:
      'ICD-11 Chapter 17 depathologizing classification (Gender Incongruence: HA60/HA61) and DSM-5-TR distress framework (Gender Dysphoria) describing marked, persistent incongruence between experienced gender and assigned sex at birth.',
    durationRequired: 'DSM-5-TR: >=6 months of marked incongruence + clinically significant distress/impairment; ICD-11: persistent incongruence (several months in adolescents/adults; ~2 years in prepubertal children) without requiring psychiatric distress.',
    coreCriteria: [
      'Marked and persistent incongruence between experienced/expressed gender and assigned sex.',
      'DSM-5-TR requires clinically significant distress or functional impairment (Gender Dysphoria), whereas ICD-11 classifies Gender Incongruence under Chapter 17 Sexual Health to preserve healthcare access while eliminating psychiatric pathologization.'
    ],
    exclusions: ['Distinguish persistent gender identity incongruence from transient non-conforming gender expression, body dysmorphic focus unrelated to sex traits, OCD identity obsessions, or acute psychotic delusions.'],
    subtypesOrSpecifiers: ['Adolescence and adulthood (HA60 / F64.0)', 'Childhood (HA61 / F64.2)', 'Posttransition specifier (DSM-5-TR)'],
    differentialDiagnosis: [
      'Gender non-conforming behavior without identity incongruence',
      'Body Dysmorphic Disorder (fixation on isolated perceived physical flaws without broader gender identity incongruence)'
    ],
    firstLineTreatments: [
      'Evidence-Based Affirming Multidisciplinary Care (WPATH SOC-8 / Endocrine Society): Supportive, non-judgmental mental health care ("conversion/reparative therapies" are ineffective, harmful, and opposed by APA/WPA/WHO); address minority-stress depression/anxiety/suicide risk.',
      'Medical/Endocrine Options (Where Indicated & Locally Regulated): Multidisciplinary assessment for gender-affirming hormone therapy in adults (and closely regulated adolescent pathways differing across European/UK/Cass Review vs. US/WPATH guidance—always document long-term evidence uncertainties, regional rules, and thorough informed consent).'
    ],
    clinicalPearls: [
      'ICD-11 deliberately moved Gender Incongruence (HA60/HA61) OUT of Mental and Behavioural Disorders (Chapter 6) and into Chapter 17 (Conditions Related to Sexual Health) so individuals retain healthcare access without psychiatric stigma.',
      'Pediatric endocrine pathways vary internationally (e.g., NHS/Cass Review restrictions vs. US Endocrine Society frameworks); keep pediatric care multidisciplinary and evidence-transparent.'
    ],
    dsm5TrNotes: 'Retains Gender Dysphoria (focused on distress rather than identity itself) to enable clinical support.',
    icd11Notes: 'De-pathologized under Chapter 17 (HA60 adolescent/adult; HA61 childhood).'
  },
  peripartum_anxiety_ocd: {
    summary:
      'Clinically prominent generalized anxiety, panic, or intrusive ego-dystonic perinatal OCD thoughts (frequently distressing obsessions of accidentally harming the infant) emerging during pregnancy or postpartum.',
    durationRequired: 'Pregnancy or first 12 months postpartum causing marked distress or avoidance.',
    coreCriteria: [
      'Perinatal Anxiety: Excessive uncontrollable maternal worry, hypervigilance, panic surges, and autonomic restlessness.',
      'Perinatal OCD: Intrusive, distressing thoughts or images of infant harm accompanied by shame, fear, and avoidance rituals, typically with preserved reality testing (ego-dystonicity helps differentiate OCD from psychosis, though direct safety screening remains mandatory!).'
    ],
    exclusions: [
      'CRITICAL PSYCHIATRIC TRIAGE: Distinguish Perinatal OCD (typically preserved insight, fear/avoidance) from Postpartum Psychosis (ego-syntonic bizarre/altruistic delusions, hallucinations, confusion, loss of reality testing — IMMEDIATE EMERGENCY!).'
    ],
    subtypesOrSpecifiers: ['Perinatal OCD with Infant-Harm Intrusions', 'Antepartum / Postpartum Panic & GAD'],
    differentialDiagnosis: [
      'Postpartum Psychosis (psychotic emergency: loss of insight, delusional beliefs, confusion vs. OCD fear—always conduct direct clinical safety assessment)',
      'Postpartum Thyroiditis (always check TSH/free T4 in new postpartum panic/palpitations!)'
    ],
    firstLineTreatments: [
      'Psychotherapy (ACOG CPG No. 5): Cognitive Behavioral Therapy (CBT) and Exposure and Response Prevention (ERP) for perinatal OCD, paired with psychoeducation normalizing intrusive thoughts without intent.',
      'Pharmacotherapy (Moderate-to-Severe): SSRIs (sertraline widely preferred during lactation per NIH LactMed; individualize benefit–risk in pregnancy without stopping effective meds abruptly). Screen for bipolar spectrum before antidepressants.'
    ],
    clinicalPearls: [
      'Unwanted intrusive thoughts of accidental infant harm occur commonly in new parents; in Perinatal OCD they become sticky and terrifying. Validating the OCD-vs-psychosis distinction reduces fear while ensuring careful screening for confusion, delusions, and mood switches.'
    ],
    dsm5TrNotes: 'Coded using Generalized Anxiety Disorder, Panic Disorder, or OCD with peripartum clinical context.',
    icd11Notes: 'ICD-11 assigns 6E20 (Mental or behavioural disorders associated with pregnancy, childbirth or the puerperium, without psychotic symptoms).'
  },
  hyperprolactinemia_iatrogenic: {
    summary:
      'Common, under-recognized psychotropic adverse effect—especially with risperidone, paliperidone, amisulpride, sulpiride, and first-generation antipsychotics—causing galactorrhea, amenorrhea, sexual dysfunction, gynecomastia, and long-term osteopenia.',
    durationRequired: 'Sustained serum prolactin elevation temporally linked to D2-receptor blockade (in SSRI/SNRI cases, rare persistent sexual symptoms after discontinuation [PSSD] are reported with uncertain frequency and prognosis).',
    coreCriteria: [
      'Elevated serum prolactin accompanied by oligomenorrhea/amenorrhea, galactorrhea, decreased libido, erectile dysfunction, gynecomastia, or reduced bone mineral density.'
    ],
    exclusions: ['Evaluate pregnancy (beta-hCG), primary hypothyroidism (TSH), macroprolactinemia, chronic renal failure, and pituitary adenoma/MRI when hyperprolactinemia is persistent, unexplained by the drug timeline, or accompanied by headaches/visual symptoms (rather than relying on a single rigid ng/mL cutoff alone).'],
    subtypesOrSpecifiers: ['Asymptomatic biochemical elevation vs. Symptomatic hypogonadal/osteopenic hyperprolactinemia', 'PSSD (Post-SSRI Sexual Dysfunction — uncertain frequency/prognosis)'],
    differentialDiagnosis: [
      'Pituitary Prolactinoma / Stalk Effect (clinical context + persistent unexplained prolactin elevation, visual field loss, or headaches guide pituitary MRI)',
      'Pregnancy, Primary Hypothyroidism, Macroprolactinemia, Chronic Kidney Disease'
    ],
    firstLineTreatments: [
      'Strategy 1 (Maudsley / NICE): Reduce dose if clinically safe OR switch to a lower-risk alternative (for antipsychotic hyperprolactinemia: aripiprazole, brexpiprazole, cariprazine, quetiapine, olanzapine; for SSRI sexual side effects: bupropion, vortioxetine, mirtazapine, agomelatine — lower risk, though not zero risk).',
      'Strategy 2 (Adjunctive): Add low-dose Aripiprazole (2.5–5 mg/day) for persistent antipsychotic hyperprolactinemia under monitoring, or adjunctive bupropion / PDE-5 inhibitor (screen nitrates/riociguat!) for SSRI dysfunction.'
    ],
    clinicalPearls: [
      'Do NOT ignore prolonged amenorrhea/hypogonadism: chronic estrogen/testosterone suppression silently drives premature osteoporosis even without galactorrhea.',
      'EMA PRAC (2019) added warnings regarding rare persistent sexual dysfunction after stopping SSRIs/SNRIs (PSSD); because incidence and long-term prognosis remain uncertain, counsel patients transparently before starting therapy.'
    ],
    dsm5TrNotes: 'Coded as Medication-Induced Sexual Dysfunction / Adverse Effect of Antipsychotics.',
    icd11Notes: 'ICD-11 cross-codes Medication-Induced Sexual Dysfunction (HA00–HA02) with Hyperprolactinemia (5A60.2).'
  }
};
