import type { PsychiatricFact } from '../data/psychiatricFactsData';

export const PSYCHIATRIC_FACT_CATEGORY_EN: Record<PsychiatricFact['category'], string> = {
  'Depresyon': 'Depression',
  'Bipolar': 'Bipolar Disorder',
  'Anksiyete & Panik': 'Anxiety & Panic',
  'Psikoz & Şizofreni': 'Psychosis & Schizophrenia',
  'İlaçlar & Tedavi': 'Medications & Treatment',
  'Bağımlılık': 'Addiction',
  'Kriz & İntihar Önleme': 'Crisis & Suicide Prevention',
  'Nörobiyoloji & Uyku': 'Neurobiology & Sleep'
};

export const PSYCHIATRIC_FACTS_50_EN: PsychiatricFact[] = [
  {
    id: 1,
    title: 'One of the Leading Causes of Global Disability',
    fact: 'According to the World Health Organization (WHO) and Global Burden of Disease (GBD) data, major depressive disorder ranks among the top 3 causes of Years Lived with Disability (YLD) worldwide and is by far the #1 cause of disability among mental disorders.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO Global Health Estimates & World Mental Health Report',
    sourceUrl: 'https://www.who.int/news-room/fact-sheets/detail/depression',
    category: 'Depresyon',
    implication: 'Depression is not a passing bad mood—it is a concrete public health condition causing profound functional impairment globally.'
  },
  {
    id: 2,
    title: 'Lifetime Prevalence: Roughly 1 in 5 People',
    fact: 'Epidemiological studies indicate that approximately 1 in 5 people (20–25% of women, 10–12% of men) experience at least one clinical depressive episode during their lifetime.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'DSM-5-TR Diagnostic Criteria & APA Practice Guidelines',
    category: 'Depresyon',
    implication: 'Depression is remarkably common; experiencing it is neither a personal failure nor a reason for isolation.'
  },
  {
    id: 3,
    title: 'Clinical Response and Full Remission as the Goal',
    fact: 'Per American Psychiatric Association (APA) and international guidelines, the majority of patients receiving appropriate pharmacotherapy and evidence-based psychotherapy achieve meaningful symptom reduction (response), while full remission is pursued through structured stepped care.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Guideline for the Treatment of Patients With Major Depressive Disorder',
    category: 'Depresyon',
    implication: 'Hopelessness is a symptom of the illness itself; when an initial step is insufficient, dose optimization and stepped options sustain strong recovery odds.'
  },
  {
    id: 4,
    title: 'Continuation Therapy Rule: At Least 6–9 Months',
    fact: 'Psychiatric Association of Turkey (PAT) and international guidelines recommend continuing antidepressant therapy for at least 6 to 9 months after full remission of a first depressive episode.',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Depression Treatment Guideline',
    category: 'Depresyon',
    implication: 'Stopping medication as soon as symptoms lift markedly increases relapse risk; continuation consolidates synaptic stability.'
  },
  {
    id: 5,
    title: 'Physical Symptoms Often Mask Depression',
    fact: 'In WHO primary care research, up to 69% of individuals with depression initially present to clinicians exclusively with physical pain, chronic fatigue, headaches, or gastrointestinal complaints.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO Primary Care Mental Health Collaborative Study',
    category: 'Depresyon',
    implication: 'Medically unexplained chronic body aches and persistent exhaustion can be primary manifestations of depression.'
  },
  {
    id: 6,
    title: 'Hippocampal Volume and Neurogenesis',
    fact: 'Neuroimaging evidence cited by the APA shows that prolonged untreated depression is associated with reduced hippocampal volume, whereas antidepressants and psychotherapy stimulate BDNF expression and synaptic plasticity/neurogenesis.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'American Journal of Psychiatry - Neuroplasticity & BDNF Consensus',
    category: 'Depresyon',
    implication: 'Evidence-based psychiatric treatments do not dull the brain—they support neural resilience and synaptic recovery.'
  },
  {
    id: 7,
    title: 'Postpartum Depression Affects Roughly 1 in 7 New Mothers',
    fact: 'Postpartum depression (PPD) affects 10% to 15% (about 1 in 7) of women after childbirth due to abrupt hormonal, neurobiological, and psychosocial shifts.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO Maternal Mental Health Policy Paper',
    category: 'Depresyon',
    implication: 'Postpartum depression is never a sign of inadequate motherhood—it is a highly treatable medical condition.'
  },
  {
    id: 8,
    title: 'Combination & Augmentation in Treatment-Resistant Depression',
    fact: 'Under PAT and APA guidelines, adding lithium or a low-dose atypical antipsychotic (augmentation) to an antidepressant significantly improves remission rates in patients not responding to two prior agents (TRD).',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Mood Disorders Working Group Consensus',
    category: 'Depresyon',
    implication: 'Non-response to a first medication does not mean a dead end—well-validated guideline augmentation strategies exist.'
  },
  {
    id: 9,
    title: 'Neurochemical Antidepressant Effect of Exercise',
    fact: 'At least 150 minutes per week of moderate aerobic exercise elevates brain BDNF levels and delivers meaningful clinical benefit in mild-to-moderate depression alongside therapy and medication.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO Guidelines on Physical Activity and Mental Health',
    category: 'Depresyon',
    implication: 'Regular physical activity acts as a biological accelerator of psychiatric recovery.'
  },
  {
    id: 10,
    title: 'Average Delay to Seeking Care Is 4 to 8 Years',
    fact: 'PAT and WHO reports show that stigma and misconceptions lead people with depression to delay specialist psychiatric consultation by an average of 4 to 8 years.',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Anti-Stigma Commission Report',
    category: 'Depresyon',
    implication: 'Early consultation is the single most impactful step to prevent chronicity and functional loss.'
  },
  {
    id: 11,
    title: 'Bipolar Disorder Has High Biological & Genetic Heritability',
    fact: 'Bipolar disorder has an estimated heritability of 70–80%—higher than type 2 diabetes or essential hypertension.',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Bipolar Disorder Public Information Report',
    category: 'Bipolar',
    implication: 'Bipolar disorder is a neurobiological condition with strong genetic roots, never a character flaw or lack of willpower.'
  },
  {
    id: 12,
    title: 'Evidence on Lithium and Suicide Risk Reduction',
    fact: 'Beyond stabilizing manic and depressive cycles, numerous observational studies and meta-analyses associate lithium with reduced suicidal behavior and mortality in mood disorders, though recent RCTs and updated meta-analyses note variability in effect size and certainty.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Practice Guideline for the Treatment of Patients With Bipolar Disorder',
    category: 'Bipolar',
    implication: 'Lithium is a cornerstone long-term maintenance therapy in bipolar disorder, though it never substitutes for an acute safety plan and close clinical care.'
  },
  {
    id: 13,
    title: 'Risk of Antidepressant Monotherapy in Bipolar Depression',
    fact: 'PAT and APA consensus warns that antidepressant monotherapy—especially in Bipolar I depression—can trigger manic switch and rapid cycling (Bipolar II guidelines vary slightly but still mandate close clinical caution).',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Bipolar Disorder Treatment Guideline',
    category: 'Bipolar',
    implication: 'Mood stabilizers and evidence-based second-generation antipsychotics form the backbone of bipolar treatment.'
  },
  {
    id: 14,
    title: 'Sleep Hygiene and Circadian Rhythm Are Vital',
    fact: 'Sleep loss and circadian disruption are among the strongest biological triggers of bipolar relapse; substantial sleep deprivation can heighten dopaminergic vulnerability and precipitate mania or hypomania.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Council on Research - Circadian Rhythms in Bipolar Illness',
    category: 'Bipolar',
    implication: 'Consistent sleep and wake schedules are as protective as medication in long-term bipolar stability.'
  },
  {
    id: 15,
    title: 'People with Bipolar Disorder Can Lead Fully Productive Lives',
    fact: 'With consistent maintenance treatment and comprehensive psychosocial support, a large majority of individuals with bipolar disorder (often 75% or more in structured follow-up cohorts) sustain strong occupational, academic, and family functioning.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO mhGAP Intervention Guide',
    category: 'Bipolar',
    implication: 'With accurate diagnosis and continuity of care, bipolar disorder is a manageable chronic medical condition.'
  },
  {
    id: 16,
    title: 'Average Diagnostic Delay Is 8–10 Years',
    fact: 'Bipolar disorder is frequently misdiagnosed initially as unipolar depression, leading to a global average diagnostic delay of 8 to 10 years.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO Global Mental Health Burden Survey',
    category: 'Bipolar',
    implication: 'Sharing past periods of unusually high energy or decreased need for sleep with your clinician greatly speeds accurate diagnosis.'
  },
  {
    id: 17,
    title: 'Panic Attacks Are Sympathetic Alarms; First Attacks Need Medical Rule-Out',
    fact: 'In a medically diagnosed panic attack, racing heart and air hunger reflect a false sympathetic "fight-or-flight" alarm and do not directly cause cardiac arrest. However, first-time chest pain, dyspnea, or syncope always requires urgent medical evaluation to exclude cardiac or organic causes.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Patient Guidance on Panic Disorder & Agoraphobia',
    category: 'Anksiyete & Panik',
    implication: 'Once organic causes are ruled out, recognizing panic as a self-limiting sympathetic wave helps break the fear cycle.'
  },
  {
    id: 18,
    title: 'Anxiety Disorders Are the Most Prevalent Mental Health Conditions Globally',
    fact: 'According to WHO 2023 estimates, more than 301 million people worldwide live with anxiety disorders, making them the most common group of psychiatric conditions.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO World Mental Health Report 2022 / 2023 Facts',
    category: 'Anksiyete & Panik',
    implication: 'Anxiety disorders are widespread and respond very well to evidence-based psychotherapies and medications.'
  },
  {
    id: 19,
    title: 'Intrusive OCD Thoughts Do Not Reflect Your Character',
    fact: 'Aggressive, religious, or sexual intrusive thoughts in OCD are "ego-dystonic"—meaning they directly contradict the person’s true moral values and desires.',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Anxiety and OCD Working Group Bulletin',
    category: 'Anksiyete & Panik',
    implication: 'Having a disturbing intrusive thought does not make you a bad person; it is a neurological misfire of OCD.'
  },
  {
    id: 20,
    title: 'OCD Requires Higher SSRI Doses and Longer Trials',
    fact: 'PAT and APA guidelines specify that SSRIs in OCD generally require higher target doses (e.g., sertraline up to 200 mg) and at least 10–12 weeks before judging full efficacy.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Practice Guideline for the Treatment of Patients With OCD',
    category: 'Anksiyete & Panik',
    implication: 'Patience is crucial in OCD pharmacotherapy; meaningful gains often emerge after week 8.'
  },
  {
    id: 21,
    title: 'CBT with Exposure and Response Prevention (ERP) Rewires Fear Circuits',
    fact: 'CBT incorporating Exposure and Response Prevention (ERP) measurably normalizes hyperactive orbitofrontal-striatal circuits in OCD and panic disorder.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Evidence-Based Psychotherapy Guidelines',
    category: 'Anksiyete & Panik',
    implication: 'Avoidance feeds anxiety; guided, gradual exposure retrains the brain’s threat-detection circuitry.'
  },
  {
    id: 22,
    title: 'Benzodiazepines Are Not a Long-Term Cure for Panic Disorder',
    fact: 'PAT and APA guidelines advise against using benzodiazepines (alprazolam, diazepam) beyond 2–4 weeks due to tolerance and dependence; first-line long-term care is SSRIs and CBT.',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Psychopharmacology Working Group Report',
    category: 'Anksiyete & Panik',
    implication: 'Sedatives act like emergency fire extinguishers, while SSRIs and CBT repair the underlying wiring.'
  },
  {
    id: 23,
    title: 'Hyperventilation and the Carbon Dioxide Illusion',
    fact: 'Rapid, shallow breathing during panic lowers blood carbon dioxide (respiratory alkalosis), triggering tingling hands, dizziness, and a paradoxical sense of suffocation.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Clinical Manual of Anxiety Disorders',
    category: 'Anksiyete & Panik',
    implication: 'Gently lengthening the exhale (e.g., comfortable 4-second inhale, slow 6-second exhale) helps calm autonomic arousal without forced gasping.'
  },
  {
    id: 24,
    title: 'Social Anxiety Is Not Mere "Shyness"',
    fact: 'Social Anxiety Disorder is a medical condition linked to amygdala hyper-reactivity that can severely impair education, career, and relationships.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO International Classification of Diseases (ICD-11)',
    category: 'Anksiyete & Panik',
    implication: 'With guideline-concordant care (individual CBT and/or SSRIs), social anxiety achieves high improvement rates, though individual recovery varies.'
  },
  {
    id: 25,
    title: 'Schizophrenia Does Not Mean "Split Personality"',
    fact: 'Contrary to popular myth, schizophrenia is not "multiple personalities." It is a multifactorial neurodevelopmental and biopsychosocial disorder affecting thought, perception, and reality testing.',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Schizophrenia Education & Anti-Discrimination Brief',
    category: 'Psikoz & Şizofreni',
    implication: 'Pop-culture tropes are inaccurate; schizophrenia is a medically treatable brain disorder.'
  },
  {
    id: 26,
    title: 'People with Schizophrenia Are Far More Likely to Be Victims Than Perpetrators',
    fact: 'WHO and APA epidemiological data demonstrate that individuals with schizophrenia are not more violent than the general population overall—rather, they are roughly 4 times more likely to be victims of violence and exploitation.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO Mental Health and Human Rights Fact Sheet',
    category: 'Psikoz & Şizofreni',
    implication: 'Evidence-based treatment and social inclusion—not fear or stigma—protect both patients and communities.'
  },
  {
    id: 27,
    title: 'Duration of Untreated Psychosis (DUP) Shapes Long-Term Outcomes',
    fact: 'Shortening the Duration of Untreated Psychosis (DUP) after a first episode helps protect cortical gray matter and significantly improves long-term recovery.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Practice Guideline for the Treatment of Patients With Schizophrenia',
    category: 'Psikoz & Şizofreni',
    implication: 'Prompt evaluation when early suspiciousness, social withdrawal, or hallucinations appear makes a lifelong difference.'
  },
  {
    id: 28,
    title: 'Clozapine Is the #1 Evidence-Based Option in Treatment-Resistant Schizophrenia',
    fact: 'When two adequate antipsychotic trials fail, clozapine holds the strongest international guideline evidence for symptom reduction, suicide prevention, and lowering rehospitalization.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Clinical Guidelines & Cochrane Systematic Review on Clozapine',
    category: 'Psikoz & Şizofreni',
    implication: 'Administered with routine hematologic/ANC monitoring, clozapine can be life-transforming in refractory psychosis.'
  },
  {
    id: 29,
    title: 'Long-Acting Injectable Antipsychotics Reduce Relapse Risk',
    fact: 'Monthly or quarterly long-acting injectable (LAI) antipsychotics remove the burden of daily pill-taking, strengthening continuity of care and substantially lowering relapse and hospitalization rates.',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Schizophrenia Treatment Guideline',
    category: 'Psikoz & Şizofreni',
    implication: 'Modern depot formulations help safeguard autonomy and sustained stability.'
  },
  {
    id: 30,
    title: 'Community Mental Health & Family Psychoeducation Double Functional Gains',
    fact: 'WHO studies show that pairing pharmacotherapy with family psychoeducation and supported employment dramatically improves functional recovery compared with medication alone.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO Community Mental Health Services Network',
    category: 'Psikoz & Şizofreni',
    implication: 'Recovery is biopsychosocial—clinical science works best alongside family understanding and social support.'
  },
  {
    id: 31,
    title: 'Antidepressants Do Not Cause Classic Addiction',
    fact: 'Per PAT and international guidelines, prescribed antidepressants do not cause euphoria, craving, or compulsive drug-seeking characteristic of addiction. Symptoms after abrupt cessation reflect physiological adaptation ("discontinuation syndrome").',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Public Information Guide on Psychiatric Medications',
    sourceUrl: 'https://psikiyatri.org.tr/halka-yonelik/27/depresyon',
    category: 'İlaçlar & Tedavi',
    implication: 'Gradual clinician-guided tapering over weeks minimizes discontinuation symptoms.'
  },
  {
    id: 32,
    title: 'Psychiatric Medications Aim to Restore Functioning, Not Erase Personality',
    fact: 'Psychiatric medications are intended to relieve impairing symptoms and restore daily functioning—not erase identity. Temporary effects such as emotional blunting can occasionally occur and are managed collaboratively via dose or agent adjustments.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Healthy Minds Consumer Insights',
    sourceUrl: 'https://www.psychiatry.org/patients-families',
    category: 'İlaçlar & Tedavi',
    implication: 'Openly sharing emotional or physical changes with your clinician allows fine-tuning the right therapeutic balance.'
  },
  {
    id: 33,
    title: 'Why Antidepressants Feel Slow During the First 2 Weeks',
    fact: 'Although SSRIs increase synaptic serotonin within hours, clinical improvement requires 2–4 weeks for downstream receptor adaptation (down-regulation) and intracellular signaling cascades.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'Stahl\'s Essential Psychopharmacology & APA Consensus',
    sourceUrl: 'https://www.psychiatry.org/psychiatrists/practice/clinical-practice-guidelines',
    category: 'İlaçlar & Tedavi',
    implication: 'Patience during the first 1–2 weeks is essential while neuroadaptive remodeling takes place.'
  },
  {
    id: 34,
    title: 'Why Mild Nausea Happens in the First Days of an SSRI',
    fact: 'Over 90% of the body’s serotonin resides in the gastrointestinal tract rather than the brain, explaining why mild transient nausea is common during the first 3–7 days of SSRI initiation.',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Medication Side Effects & Management Guide',
    sourceUrl: 'https://psikiyatri.org.tr',
    category: 'İlaçlar & Tedavi',
    implication: 'Taking the dose with food and fluids usually eases early nausea, which typically resolves within a week.'
  },
  {
    id: 35,
    title: 'Modern ECT Is a Safe, Anesthetized Medical Procedure',
    fact: 'Far from cinematic stereotypes, modern Electroconvulsive Therapy (ECT) is performed under general anesthesia and muscle relaxation and delivers among the highest response rates in severe/refractory depression and catatonia. Temporary short-term memory effects may occur and are closely monitored.',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Electroconvulsive Therapy Practice Guide',
    sourceUrl: 'https://psikiyatri.org.tr',
    category: 'İlaçlar & Tedavi',
    implication: 'ECT is a rapid, life-saving option in acute suicidality, catatonia, and selected severe perinatal cases.'
  },
  {
    id: 36,
    title: 'Psychotherapy Produces Measurable Neural Circuit Changes',
    fact: 'Functional neuroimaging studies demonstrate that structured CBT correlates with measurable shifts in functional connectivity between the prefrontal cortex and amygdala, though neural mechanisms differ from pharmacotherapy.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'American Journal of Psychiatry - Neurobiology of Psychotherapy',
    category: 'İlaçlar & Tedavi',
    implication: 'Evidence-based psychotherapy is far more than conversation—it is a structured intervention strengthening emotional regulation circuits.'
  },
  {
    id: 37,
    title: 'Herbal Teas and Supplements Are Not Automatically Harmless',
    fact: 'Herbal supplements such as St. John’s Wort strongly induce CYP3A4 and P-glycoprotein—markedly lowering blood levels and efficacy of oral contraceptives, anticoagulants, and carbamazepine—and can precipitate potentially fatal serotonin syndrome with antidepressants.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO Monographs on Selected Medicinal Plants & Interactions',
    category: 'İlaçlar & Tedavi',
    implication: 'Avoid the "natural means safe" fallacy—always disclose all herbal supplements to your clinician.'
  },
  {
    id: 38,
    title: 'Pharmacogenomics and Individualized Drug Metabolism',
    fact: 'Genetic polymorphisms in hepatic CYP450 enzymes (CYP2D6, CYP2C19) cause some individuals to metabolize medications very slowly (toxicity risk) or ultra-rapidly (non-response).',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Council on Psychopharmacology: Pharmacogenomics in Psychiatry',
    category: 'İlaçlar & Tedavi',
    implication: 'Why a medication works wonderfully for a friend yet fails for you often reflects biological enzyme differences.'
  },
  {
    id: 39,
    title: 'Addiction Is a Chronic Brain Disease, Not a Failure of Willpower',
    fact: 'WHO and APA define substance use disorders as chronic, relapsing medical brain conditions involving neuroplastic changes in ventral tegmental area (VTA) and nucleus accumbens dopamine reward circuits.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO Neuroscience of Psychoactive Substance Use and Dependence',
    category: 'Bağımlılık',
    implication: 'Saying "they could quit if they really wanted to" is scientifically false—addiction requires structured medical care like diabetes or asthma.'
  },
  {
    id: 40,
    title: 'Alcohol Withdrawal Can Be a Life-Threatening Medical Emergency',
    fact: 'Abrupt cessation of chronic heavy alcohol intake can precipitate withdrawal seizures and Delirium Tremens requiring intensive care; cessation should be planned under medical supervision.',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Alcohol Use Disorders Treatment Guideline',
    category: 'Bağımlılık',
    implication: 'Heavy drinkers should seek medical detoxification assessment rather than stopping abruptly alone.'
  },
  {
    id: 41,
    title: 'Safe Benzodiazepine Tapering Principles (ASAM 2025)',
    fact: 'Abruptly stopping long-term benzodiazepines can cause life-threatening withdrawal seizures; per the 2025 ASAM Joint Clinical Practice Guideline, tapering should be individualized to tolerance—frequently in gradual 5–10% reductions every 2–4 weeks.',
    org: 'APA',
    orgName: 'American Psychiatric Association & ASAM',
    sourceDoc: 'APA Task Force & 2025 ASAM Joint Benzodiazepine Tapering Guideline',
    category: 'Bağımlılık',
    implication: 'Never stop long-term sedatives abruptly; partner with a clinician for a structured, gradual taper.'
  },
  {
    id: 42,
    title: 'Adolescent Brain Development Continues Until Age 25',
    fact: 'The prefrontal cortex governing executive judgment and impulse control matures until roughly age 25; adolescent alcohol or substance exposure significantly multiplies long-term neurodevelopmental risk.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO Adolescent Mental Health and Substance Use Report',
    category: 'Bağımlılık',
    implication: 'Protecting adolescents from substance exposure is one of the strongest investments in lifelong brain health.'
  },
  {
    id: 43,
    title: 'Dual Diagnosis: Co-Occurring Mental Illness and Addiction',
    fact: 'At least 50% of individuals with substance use disorders have an underlying untreated psychiatric condition such as ADHD, major depression, bipolar disorder, or childhood trauma.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Diagnostic and Statistical Manual of Mental Disorders',
    category: 'Bağımlılık',
    implication: 'Many people self-medicate painful internal states; durable recovery requires treating both the addiction and the underlying psychiatric condition.'
  },
  {
    id: 44,
    title: 'Asking About Suicide Does Not Increase Risk—It Saves Lives',
    fact: 'WHO and PAT guidelines emphasize that asking openly, compassionately, and non-judgmentally about suicidal thoughts does not plant the idea—it breaks isolation and opens a path to help.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO Preventing Suicide: A Global Imperative',
    category: 'Kriz & İntihar Önleme',
    implication: 'Do not hesitate to ask directly: "Have you been having thoughts of hurting yourself? I am here to listen and help you get support."'
  },
  {
    id: 45,
    title: 'A Suicidal Crisis Is a Temporary Neurobiological Tunnel State',
    fact: 'An acute suicidal crisis is typically a transient wave of intense biological stress that narrows cognitive problem-solving ("tunnel vision"); when safely bridged with crisis support, most individuals reconnect with life.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Practice Guideline for the Assessment and Treatment of Patients With Suicidal Behaviors',
    category: 'Kriz & İntihar Önleme',
    implication: 'Unbearable crisis pain is not permanent—reach out immediately to local emergency services (112 EU/Turkey, 999 UK, 911 or 988 US/Canada) or a clinician.'
  },
  {
    id: 46,
    title: 'Lethal Means Restriction Is Among the Most Effective Suicide-Prevention Measures',
    fact: 'WHO global research demonstrates that limiting immediate access to medications, firearms, or sharp objects during high-risk periods is one of the highest-impact ways to prevent impulsive crisis deaths.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO Means Restriction in Suicide Prevention Policy',
    category: 'Kriz & İntihar Önleme',
    implication: 'Making the environment safe is a foundational step in the Stanley-Brown Safety Plan.'
  },
  {
    id: 47,
    title: 'The Vast Majority of Crisis Survivors Go On to Choose Life',
    fact: 'Longitudinal follow-up cohorts (e.g., Owens et al.) show that the overwhelming majority of individuals who survive a severe suicidal crisis and receive care do not go on to die by suicide and are able to recover.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'American Journal of Psychiatry Longitudinal Suicide Studies',
    category: 'Kriz & İntihar Önleme',
    implication: 'Crisis waves pass; with timely support, life can be rebuilt.'
  },
  {
    id: 48,
    title: 'Deep Sleep Activates the Brain’s Metabolic Clearance System',
    fact: 'During deep sleep, the brain’s glymphatic system clears metabolic byproducts; chronic insomnia substantially raises risk for depression, bipolar relapse, and cognitive decline.',
    org: 'APA',
    orgName: 'American Psychiatric Association',
    sourceDoc: 'APA Sleep Disorders Guidance & Neuroscience Updates',
    category: 'Nörobiyoloji & Uyku',
    implication: 'Sleep is not a luxury—it is an essential nightly biological maintenance cycle for brain health.'
  },
  {
    id: 49,
    title: 'The Adult Brain Remains Plastic Throughout Life',
    fact: 'Modern neuroscience refutes the old myth that adult brains cannot adapt; learning, psychotherapy, and effective treatment continuously forge new synaptic pathways (neuroplasticity) at any age.',
    org: 'TPD',
    orgName: 'Psychiatric Association of Turkey (PAT)',
    sourceDoc: 'PAT Neuroscience and Psychiatry Congress Consensus',
    category: 'Nörobiyoloji & Uyku',
    implication: 'Regardless of age, the brain retains meaningful capacity for healing, new habits, and resilience.'
  },
  {
    id: 50,
    title: 'There Is No Health Without Mental Health',
    fact: 'The WHO Constitution defines health not merely as the absence of disease or infirmity, but as a state of complete physical, mental, and social well-being.',
    org: 'WHO',
    orgName: 'World Health Organization',
    sourceDoc: 'WHO Constitution & Mental Health Action Plan',
    category: 'Nörobiyoloji & Uyku',
    implication: 'Treat your mental health with the same care and respect as your physical health—asking for help is an act of courage.'
  }
];
