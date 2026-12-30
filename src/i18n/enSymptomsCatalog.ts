// Pure TypeScript module: entity-specific English A-Z clinical definitions,
// shared category/type labels, and faithful clinical reference localization.
import type { PsychiatryAZCategory, PsychiatryAZEntryType } from '../data/commonSymptomsData';

export const ENGLISH_AZ_CATEGORIES: Record<PsychiatryAZCategory, string> = {
  'Duygudurum & Affekt': 'Mood & Affect',
  'Psikoz, Gerçeklik & Algı': 'Psychosis, Reality & Perception',
  'Kaygı, Takıntı & Stres': 'Anxiety, Obsessions & Stress',
  'Dissosiyasyon & Benlik': 'Dissociation & Self',
  'Düşünce Akışı, İçerik & Konuşma': 'Thought Process, Content & Speech',
  'Psikomotor & Katatonik Belirtiler': 'Psychomotor & Catatonic Signs',
  'Uyku, Enerji & Biyolojik Ritim': 'Sleep, Energy & Biological Rhythms',
  'Bellek, Dikkat & Bilişsel İşlevler': 'Memory, Attention & Cognition',
  'Psikolojik & Kişilerarası Dinamikler': 'Psychological & Interpersonal Dynamics',
  'Psikodinamik Temel Kavramlar': 'Core Psychodynamic Concepts',
  'Nöropsikiyatri & Tıbbi Ayrım': 'Neuropsychiatry & Medical Differentiation',
  'Özel Psikiyatrik Sendromlar': 'Special Psychiatric Syndromes',
  'Psikofarmakoloji, Seyir & Yan Etki': 'Psychopharmacology, Course & Side Effects',
  'Psikoterapi & Klinik Terimler': 'Psychotherapy & Clinical Terms'
};

export const ENGLISH_ENTRY_TYPE_LABELS: Record<PsychiatryAZEntryType, string> = {
  symptom: 'Symptom',
  phenomenon: 'Psychopathologic Phenomenon',
  syndrome: 'Syndrome / Clinical Picture',
  treatment: 'Treatment & Clinical Term'
};

const TR_REFERENCE_TRANSLATIONS: Record<string, string> = {
  'TPD Depresyon Rehberi': 'Psychiatric Association of Turkey (TPD) Depression Guideline',
  'Türkiye Psikiyatri Derneği (TPD) Mesleki Etik İlkeleri': 'Psychiatric Association of Turkey (TPD) Professional Ethics Principles',
  'Türkiye Psikiyatri Derneği Bilgilendirme Metinleri': 'Psychiatric Association of Turkey (TPD) Clinical Education Resources',
  'TR KÜB: Lithuril': 'Turkish SmPC (KÜB): Lithium Carbonate (Lithuril)',
  'TPD EKT Kılavuzu': 'Psychiatric Association of Turkey (TPD) ECT Clinical Guideline'
};

export function localizeSymptomReferences(refs: string[] | undefined): string[] {
  if (!refs || refs.length === 0) return [];
  return refs.map((r) => TR_REFERENCE_TRANSLATIONS[r] || r);
}

export interface EnSpecificEntry {
  label?: string;
  shortAnswer: string;
  seoDescription?: string;
}

export const EN_SYMPTOM_SPECIFIC_ENTRIES: Record<string, EnSpecificEntry> = {
  'panik-atak': {
    label: 'What is a Panic Attack?',
    shortAnswer:
      'A panic attack is a sudden surge of intense fear and physical alarm symptoms peaking within minutes without real physical danger. While not a heart attack by itself, first-time attacks or episodes with chest pain, shortness of breath, or fainting require urgent medical evaluation to exclude cardiac or pulmonary causes.'
  },
  'depresyon-nedir': {
    label: 'What is Major Depression?',
    seoDescription:
      'Clinical depression is a treatable medical condition marked by persistent low mood or loss of pleasure, disrupted sleep, low energy, appetite shifts, and poor focus for ≥2 weeks.',
    shortAnswer:
      'Clinical depression is a treatable medical condition—not a temporary mood dip overcome by willpower—marked by persistent low mood or loss of pleasure, disrupted sleep, low energy, appetite shifts, and slowed concentration lasting most of the day for at least two weeks.'
  },
  'anksiyete-nedir': {
    label: 'What is Anxiety?',
    shortAnswer:
      'Anxiety is an internal state of restlessness and bodily arousal triggered by anticipating future threat or danger. While an adaptive protective alarm in short bursts, persistent, disproportionate, or hard-to-control worry impairs sleep and daily functioning.'
  },
  'uykusuzluk': {
    label: 'What is Insomnia?',
    shortAnswer:
      'Insomnia is persistent difficulty falling asleep, staying asleep, or waking too early without feeling restored despite adequate opportunity to sleep. Beyond stress, depression, and anxiety, clinicians evaluate sleep apnea, restless legs syndrome, and medication or caffeine effects.'
  },
  'takinti-okb': {
    label: 'What are Obsessive-Compulsive Symptoms?',
    shortAnswer:
      'Obsessive-compulsive symptoms involve unwanted, intrusive thoughts, images, or urges that clash with personal values (obsessions) paired with repetitive behaviors or mental rituals (compulsions) performed to temporarily relieve distress.'
  },
  'dikkat-eksikligi': {
    label: 'What are Inattention & ADHD Symptoms?',
    shortAnswer:
      'Persistent difficulty sustaining attention, tracking details, sequencing tasks, and managing time characterizes inattention. Lifelong onset since childhood points toward ADHD, whereas adult-onset distractibility often stems from sleep loss, depression, anxiety, or thyroid/B12 deficiencies.'
  },
  'sosyal-fobi': {
    label: 'What is Social Anxiety?',
    shortAnswer:
      'Social anxiety (social phobia) is marked, persistent fear of being watched, criticized, or embarrassed in social or performance settings such as speaking in groups, meeting new people, or eating and writing in public.'
  },
  'tukenmislik': {
    label: 'What is Burnout?',
    seoDescription:
      'Classified in ICD-11 as an occupational phenomenon from chronic workplace stress, burnout brings energy depletion, cynicism, and reduced efficacy—requiring differentiation from depression.',
    shortAnswer:
      'Defined in ICD-11 as an occupational phenomenon from unmanaged chronic workplace stress, burnout involves profound energy depletion, emotional distancing or cynicism toward work, and reduced professional efficacy—frequently overlapping with or mimicking clinical depression.'
  },
  'travma-tssb': {
    label: 'What is PTSD / Trauma Response?',
    seoDescription:
      'PTSD develops when the nervous system remains locked in threat mode after trauma, causing nightmares, flashbacks, avoidance of reminders, and persistent hypervigilance.',
    shortAnswer:
      'Post-traumatic stress reactions occur after terrifying events, disasters, or life threats when the nervous system remains locked in danger mode—producing nightmares, vivid flashbacks, active avoidance of reminders, and constant hypervigilance.'
  },
  'hastalik-kaygisi': {
    label: 'What is Illness Anxiety (Health Anxiety)?',
    shortAnswer:
      'Illness anxiety (formerly hypochondriasis) is persistent, distressing preoccupation with having or developing a serious medical disease despite thorough physical examinations and reassuring laboratory or imaging results.'
  },
  'yeme-bozuklugu': {
    label: 'What are Eating Disorder Symptoms?',
    seoDescription:
      'Eating disorder symptoms center on intense focus on weight, shape, and eating control—spanning anorexia nervosa, bulimia with compensatory behaviors, and binge eating disorder.',
    shortAnswer:
      'Eating disorder symptoms center on intense preoccupation with body weight, shape, and eating control—spanning severe nutritional restriction (anorexia nervosa), binge eating with purging or compensatory behaviors (bulimia), and recurrent uncompensated binge episodes.'
  },
  'bagimlilik': {
    label: 'What is Addiction / Substance Use Disorder?',
    seoDescription:
      'Addiction is a treatable neurobiological condition affecting reward and impulse-control circuits, marked by craving and continued alcohol, drug, or gambling use despite clear harm.',
    shortAnswer:
      'Addiction (substance use disorder) is a chronic, treatable neurobiological condition affecting reward and impulse-control circuits, marked by craving and loss of control over alcohol, drugs, or gambling despite clear physical, psychological, or social harm.'
  },
  'uzamis-yas': {
    label: 'What is Prolonged Grief Disorder?',
    shortAnswer:
      'Prolonged grief disorder occurs when intense yearning, disbelief, emotional pain, and inability to re-engage with life remain stuck at acute-loss intensity long after bereavement (typically beyond 6–12 months in adults).'
  },
  'intihar-dusuncesi': {
    label: 'Suicidal Ideation & Urgent Safety Response',
    shortAnswer:
      'Thoughts of wishing for death, feeling life is pointless, or thinking about self-harm are always urgent crisis signals requiring immediate support. Never stay alone—reach out to a trusted person, visit the nearest emergency department, or call local emergency/crisis services (112 EU/Turkey, 999 UK, 911 or 988 US/Canada).'
  },
  'duygudurum-dalgalanmasi': {
    label: 'Mood Swings & Affective Instability',
    shortAnswer:
      'Mood swings involve marked shifts between energized, elated, or irritable states and deep sadness or apathy. Episode duration and triggers—rapid relationship-linked hours vs. sustained multi-day shifts with reduced need for sleep—guide clinical diagnosis.'
  },
  'disfori-nedir': {
    label: 'What is Dysphoria?',
    shortAnswer:
      'Dysphoria is an intensely unpleasant mood state of inner restlessness, dissatisfaction, overwhelm, and low frustration tolerance—distinct from pure sadness because sharp internal agitation and irritability dominate.'
  },
  'ofori-nedir': {
    label: 'What is Euphoria?',
    shortAnswer:
      'Euphoria in clinical psychiatry is an unrestrained, infectious, or disproportionate feeling of elation and grand well-being uncoupled from real-life events, often paired with impaired judgment in mania or substance intoxication.'
  },
  'apati-nedir': {
    label: 'What is Apathy?',
    shortAnswer:
      'Apathy is a primary deficit in goal-directed behavior, interest, and emotional responsiveness marked by indifference and inability to initiate action—without the prominent sadness, guilt, or emotional pain typical of depression.'
  },
  'avolisyon-nedir': {
    label: 'What is Avolition?',
    shortAnswer:
      'Avolition is a neurobiological impairment of motivation-reward circuits in which a person cannot initiate or sustain everyday purposeful tasks like bathing, preparing meals, or attending work despite wanting to—never mere laziness.'
  },
  'irritabilite-nedir': {
    label: 'What is Irritability?',
    shortAnswer:
      'Irritability is a lowered threshold for anger, impatience, and snapping at minor triggers—presenting as a core feature of depression, mania, anxiety, sleep deprivation, ADHD, or hyperthyroidism.'
  },
  'duygulanmada-kuntlesme': {
    label: 'What is Blunted Affect?',
    shortAnswer:
      'Blunted affect is a marked reduction in the outward intensity of emotional expression—facial movement, gestures, and vocal inflection—seen as a negative symptom of schizophrenia, severe depression, or excessive antipsychotic dosing.'
  },
  'duygulanmada-duzlesme': {
    label: 'What is Flat Affect?',
    shortAnswer:
      'Flat affect is the near-complete absence of visible facial expression, eye contact, vocal tone variation, and bodily emotion—though internally the person may still experience intense anxiety or distress.'
  },
  'duygulanmada-daralma': {
    label: 'What is Restricted Affect?',
    shortAnswer:
      'Restricted (constricted) affect describes a narrowed range of emotional expression where only one tone (such as mild sadness or anxiety) appears while joy, surprise, or warmth remain inaccessible.'
  },
  'aleksitimi-nedir': {
    label: 'What is Alexithymia?',
    seoDescription:
      'Alexithymia is a cognitive-emotional trait involving difficulty identifying, distinguishing, and verbally describing internal emotions—distinct from emotional coldness or a standalone DSM diagnosis.',
    shortAnswer:
      'Alexithymia ("no words for feelings") is a cognitive-emotional trait involving difficulty identifying, distinguishing, and verbally describing one’s internal emotions—often mistaken for emotional coldness rather than a standalone DSM diagnosis.'
  },
  'affektif-labilite': {
    label: 'What is Affective Lability?',
    shortAnswer:
      'Affective lability is rapid, excessive fluctuation in outward emotional expression—shifting within minutes or hours from tears to anger or laughter—either spontaneously or in response to minor interpersonal triggers.'
  },
  'uygunsuz-duygulanma': {
    label: 'What is Inappropriate / Incongruent Affect?',
    shortAnswer:
      'Inappropriate (incongruent) affect occurs when facial expression or vocal tone clashes sharply with the emotional content of speech—such as smiling or laughing while recounting severe loss or frightening delusions.'
  },
  'ambivalans-nedir': {
    label: 'What is Ambivalence?',
    shortAnswer:
      'Ambivalence is experiencing two intense, opposing emotions (such as deep love and intense anger) or conflicting action urges simultaneously toward the same person, decision, or object.'
  },
  'duygu-duzenleme-guclugu': {
    label: 'What is Emotional Dysregulation?',
    shortAnswer:
      'Emotional dysregulation involves rapid, intense emotional escalation triggered by minor cues, accompanied by overwhelming distress and a prolonged, hours-long return to emotional baseline.'
  },
  'melankoli-nedir': {
    label: 'What is Melancholia?',
    shortAnswer:
      'Melancholic depression is a severe biological depressive subtype marked by pervasive anhedonia unresponsive even to positive events, early-morning awakening, morning symptom worsening, psychomotor shifts, and marked weight loss.'
  },
  'abuli-nedir': {
    label: 'What is Abulia?',
    shortAnswer:
      'Abulia is a severe neuropsychiatric reduction in spontaneous decision-making, speech initiation, and purposeful movement despite preserved consciousness and motor strength—bridging apathy and akinetic mutism.'
  },
  'beklenti-anksiyetesi': {
    label: 'What is Anticipatory Anxiety?',
    shortAnswer:
      'Anticipatory anxiety is intense dread developing days or weeks before a feared situation ("What if I panic there?")—often restricting daily travel and independence far more than the event itself.'
  },
  'intruzif-dusunce': {
    label: 'What are Intrusive Thoughts?',
    shortAnswer:
      'Intrusive thoughts are sudden, unwanted, ego-dystonic ideas, images, or urges that contradict a person’s values. Most healthy people experience them briefly; in OCD, catastrophic misinterpretation fuels distressing anxiety and rituals.'
  },
  'kacinma-davranisi': {
    label: 'What is Avoidance Behavior?',
    shortAnswer:
      'Avoidance behavior is deliberately steering clear of places, people, objects, or conversations expected to trigger panic, shame, or trauma memories—relieving anxiety briefly while reinforcing long-term threat learning.'
  },
  'fobi-nedir': {
    label: 'What is a Specific Phobia?',
    shortAnswer:
      'A specific phobia is an immediate, intense, disproportionate fear and active avoidance of a circumscribed object or situation—such as flying, heights, needles/blood, enclosed spaces, or animals.'
  },
  'hipervijilans-nedir': {
    label: 'What is Hypervigilance?',
    shortAnswer:
      'Hypervigilance is persistent nervous-system scanning for danger, marked by exaggerated startle responses to minor noises or movements and chronic physical tension following trauma or severe threat.'
  },
  'felaketlestirme': {
    label: 'What is Catastrophizing?',
    shortAnswer:
      'Catastrophizing is the automatic cognitive habit of equating minor or ambiguous events with the worst possible outcome—such as interpreting brief palpitations as a fatal heart attack or a minor slip as total ruin.'
  },
  'guvence-arama': {
    label: 'What is Reassurance Seeking?',
    shortAnswer:
      'Reassurance seeking is repeatedly questioning loved ones, clinicians, or online sources to quell obsessive doubt ("Am I really safe? Did I lock the door?")—providing fleeting relief that reinforces the OCD cycle.'
  },
  'ego-distonik-dusunce': {
    label: 'Ego-Dystonic vs. Ego-Syntonic Thoughts',
    shortAnswer:
      'Ego-dystonic thoughts or impulses feel alien, distressing, and opposed to one’s core values (as in OCD), whereas ego-syntonic attitudes feel consistent with one’s self-image and justified (as in OCPD perfectionism or mania).'
  },
  'agorafobi-nedir': {
    label: 'What is Agoraphobia?',
    shortAnswer:
      'Agoraphobia is intense fear and avoidance of places where escape might be difficult or help unavailable if panic-like or embarrassing symptoms occur—such as public transit, bridges, shopping malls, theaters, or being outside home alone.'
  },
  'olum-korkusu-tanatofobi': {
    label: 'Panic-Related Fear of Dying',
    shortAnswer:
      'Panic-related fear of dying is not a wish to die; rather, it is acute survival terror triggered when rapid heartbeat, air hunger, or dizziness is misinterpreted as imminent cardiac arrest or medical catastrophe.'
  },
  'illuzyon-nedir': {
    label: 'What is an Illusion?',
    shortAnswer:
      'An illusion is a sensory misperception of a real external stimulus (such as mistaking a coat in dim light for a person) driven by fear, exhaustion, or clouding of consciousness—unlike a hallucination, which occurs with no external stimulus.'
  },
  'paranoya-nedir': {
    label: 'What is Paranoia / Paranoid Ideation?',
    shortAnswer:
      'Paranoia is a pervasive tendency to interpret others’ motives as hostile, deceptive, or threatening without realistic evidence—ranging from guarded mistrust to fixed persecutory delusions.'
  },
  'referans-dusunceleri': {
    label: 'What are Ideas & Delusions of Reference?',
    shortAnswer:
      'Ideas of reference are perceptions that neutral external events—passersby glancing, news anchors speaking, or social-media posts—carry secret personal messages or coded references directed specifically at oneself.'
  },
  'buyukluk-sanrisi': {
    label: 'What is a Grandiose Delusion?',
    shortAnswer:
      'A grandiose delusion is an unshakable false belief of possessing extraordinary powers, genius, limitless wealth, special identity, or a divine/historical mission despite clear reality contradictions—seen most classically in acute mania.'
  },
  'persekusyon-sanrisi': {
    label: 'What is a Persecutory Delusion?',
    shortAnswer:
      'A persecutory delusion is a fixed false belief that specific individuals, agencies, or groups are secretly following, surveilling, poisoning, or conspiring to harm oneself despite absent or contradictory evidence.'
  },
  'dusunce-okunmasi': {
    label: 'Thought Reading (Passivity Phenomenon)',
    shortAnswer:
      'Thought reading is the psychotic passivity experience of believing one’s private thoughts leak outward so other people or external devices can directly read one’s mind.'
  },
  'dusunce-sokulmasi': {
    label: 'What is Thought Insertion?',
    shortAnswer:
      'Thought insertion is a passivity phenomenon in which a person experiences specific thoughts inside their mind as alien ideas forcefully implanted by an external person, force, or device.'
  },
  'dusunce-cekilmesi': {
    label: 'What is Thought Withdrawal?',
    shortAnswer:
      'Thought withdrawal is the psychotic experience that one’s active thoughts are abruptly extracted or vacuumed out of the mind by an outside agent or device, leaving a sudden mental blank.'
  },
  'dusunce-yayinlanmasi': {
    label: 'What is Thought Broadcasting?',
    shortAnswer:
      'Thought broadcasting is the belief that silent inner thoughts are transmitted aloud or like radio signals so anyone nearby can directly hear what one is thinking.'
  },
  'somatik-sanri': {
    label: 'What is a Somatic Delusion?',
    shortAnswer:
      'A somatic delusion is a fixed false belief about bodily structure, disease, infestation, or odor—such as believing internal organs have rotted away or parasites live beneath the skin—unshaken by negative medical tests.'
  },
  'psedohalusinasyon': {
    label: 'What is a Pseudohallucination?',
    shortAnswer:
      'A pseudohallucination is a vivid internal perceptual experience heard or seen "inside the mind’s eye or head" rather than outer physical space, often accompanied by partial awareness that it lacks external reality.'
  },
  'icgoru-kaybi': {
    label: 'What is Lack of Insight (Anosognosia in Psychosis)?',
    shortAnswer:
      'Clinical lack of insight is the inability to recognize psychiatric or neurological symptoms as an illness requiring care—stemming from impaired self-awareness neural circuits rather than deliberate stubbornness.'
  },
  'dissosiyatif-amnezi': {
    label: 'What is Dissociative Amnesia?',
    shortAnswer:
      'Dissociative amnesia is the inability to recall important personal autobiographical memories—often spanning traumatic events, hours, or life chapters—beyond ordinary forgetfulness and without structural brain injury.'
  },
  'dissosiyatif-fug': {
    label: 'What is Dissociative Fugue?',
    shortAnswer:
      'Dissociative fugue is sudden, unplanned wandering or travel away from home or work following severe psychological shock, accompanied by inability to recall one’s past and sometimes confusion over personal identity.'
  },
  'kimlik-karmasasi': {
    label: 'What is Identity Confusion / Alteration?',
    shortAnswer:
      'Identity confusion involves distressing uncertainty about who one is, personal values, and continuity of self—sometimes escalating into distinct dissociative self-states in the context of severe early trauma.'
  },
  'flashback-nedir': {
    label: 'What is a Flashback?',
    shortAnswer:
      'A flashback is not ordinary memory recall; triggered by a sound, scent, or image, the person perceptually and physically relives a past traumatic event as though it were happening again right now.'
  },
  'emosyonel-uyusma': {
    label: 'What is Emotional Numbing?',
    shortAnswer:
      'Emotional numbing is an involuntary flattening of both painful and positive feelings under overwhelming trauma, shock, or prolonged stress—often leaving individuals feeling detached from loved ones.'
  },
  'otoskopik-fenomen': {
    label: 'Autoscopy & Out-of-Body Experiences',
    shortAnswer:
      'Autoscopic phenomena include seeing one’s own body from the outside as a double (autoscopy) or experiencing consciousness as detached above one’s physical body—linked to dissociation, severe panic, or temporoparietal/migraine neurology.'
  },
  'deja-vu-psikiyatri': {
    label: 'Déjà Vu in Psychiatry & Neurology',
    shortAnswer:
      'Déjà vu is a sudden, vivid sense of familiarity with an entirely new setting or conversation. Occasional episodes are benign; frequent spells paired with rising stomach sensations or blank staring warrant temporal-lobe epilepsy evaluation.'
  },
  'jamais-vu-nedir': {
    label: 'What is Jamais Vu?',
    shortAnswer:
      'Jamais vu ("never seen") is the fleeting, unsettling experience in which a highly familiar word, room, or face momentarily feels completely strange and unrecognizable despite normal recognition.'
  },
  'fikir-ucusmasi': {
    label: 'What is Flight of Ideas?',
    shortAnswer:
      'Flight of ideas is rapid, accelerated speech leaping swiftly from topic to topic before finishing sentences, while still retaining fleeting rhyme, pun, or surface associative links—a classic hallmark of bipolar mania and hypomania.'
  },
  'cagrisim-gevsekligi': {
    label: 'Loosening of Associations / Derailment',
    shortAnswer:
      'Loosening of associations (derailment) occurs when spoken thoughts drift onto completely unrelated tracks without logical links, making overall meaning fragmented even when individual words sound intact.'
  },
  'dusunce-blokaji': {
    label: 'What is Thought Blocking?',
    shortAnswer:
      'Thought blocking is an abrupt mid-sentence halt in speech and thought flow where the person’s mind goes completely blank for seconds, unable to recall what they were saying—requiring differentiation from absence seizures.'
  },
  'perseverasyon-nedir': {
    label: 'What is Perseveration?',
    shortAnswer:
      'Perseveration is involuntary repetition of a prior word, phrase, or motor response after the question or task has changed—signaling frontal-lobe executive inflexibility in dementia, stroke, delirium, or catatonia.'
  },
  'neolojizm-nedir': {
    label: 'What is a Neologism?',
    shortAnswer:
      'A neologism is inventing new words not found in standard language or fusing words with private idiosyncratic meaning—observed in disorganized schizophrenia or distinguished from paraphasias in Wernicke aphasia.'
  },
  'tangansiyalite-nedir': {
    label: 'What is Tangentiality?',
    shortAnswer:
      'Tangentiality occurs when a speaker responds to a question by drifting onto loosely related side topics and—unlike circumstantiality—never returns to answer the original question.'
  },
  'cevresellik-nedir': {
    label: 'What is Circumstantiality?',
    shortAnswer:
      'Circumstantiality is overly detailed, winding speech filled with unnecessary digressions before the speaker finally arrives back at the original answer—seen in hypomania, anxiety, OCPD, autism, or mild cognitive decline.'
  },
  'dezorganize-konusma': {
    label: 'Disorganized Speech & Incoherence',
    shortAnswer:
      'Disorganized speech reflects fragmented thought organization; at its most severe ("word salad" / incoherence), grammar and semantic links dissolve completely—warranting urgent exclusion of delirium and Wernicke aphasia.'
  },
  'logore-nedir': {
    label: 'What is Logorrhea / Verbosity?',
    shortAnswer:
      'Logorrhea is excessive, nearly nonstop yet coherent talking far beyond baseline—frequently accompanying pressured speech in bipolar mania, hypomania, stimulant effects, or hyperthyroidism.'
  },
  'basincli-konusma': {
    label: 'What is Pressured Speech?',
    shortAnswer:
      'Pressured speech is abnormally rapid, loud, emphatic, urgent talking driven by racing thoughts that leaves virtually no pause for listeners to interrupt—a classic sign of mania or hypomania.'
  },
  'aloji-nedir': {
    label: 'What is Alogia (Poverty of Speech)?',
    shortAnswer:
      'Alogia (poverty of speech) is markedly diminished spontaneous speech and brief, content-poor replies caused by slowed or impoverished thought production—a core negative symptom in schizophrenia and severe depression.'
  },
  'mutizm-nedir': {
    label: 'What is Mutism?',
    shortAnswer:
      'Mutism is the absence of speech despite intact vocal apparatus. Pervasive mutism signals catatonia, severe melancholic depression, or neurological akinetic mutism, whereas situation-specific silence defines childhood Selective Mutism.'
  },
  'ekolali-nedir': {
    label: 'What is Echolalia?',
    shortAnswer:
      'Echolalia is automatic repetition of words or phrases spoken by someone else rather than answering meaningfully—seen in autism spectrum disorder, catatonia, Tourette syndrome, schizophrenia, and transcortical aphasias.'
  },
  'bradipsisi-nedir': {
    label: 'What is Bradyphrenia?',
    shortAnswer:
      'Bradyphrenia is marked slowing of thought flow and cognitive processing speed, forcing a person to exert unusual effort and time for simple replies—seen in severe depression, hypothyroidism, Parkinson disease, and subcortical dementia.'
  },
  'takipsisi-nedir': {
    label: 'What are Racing Thoughts (Tachypsychia)?',
    shortAnswer:
      'Racing thoughts (tachypsychia) describe the subjective sensation of ideas speeding uncontrollably one after another like a runaway train—most characteristic of bipolar mania, hypomania, and mixed episodes, as well as ADHD or acute anxiety.'
  },
  'ajitasyon-nedir': {
    label: 'What is Psychomotor Agitation?',
    shortAnswer:
      'Psychomotor agitation is excessive, purposeless physical restlessness—pacing, hand-wringing, or pulling at clothes—driven by inner tension in mania, mixed depression, delirium, psychosis, withdrawal, or antipsychotic-induced akathisia.'
  },
  'psikomotor-retardasyon': {
    label: 'What is Psychomotor Retardation?',
    shortAnswer:
      'Psychomotor retardation is visible, objective slowing of gait, facial expressions, gestures, and speech cadence—going far beyond subjective fatigue in severe melancholic or bipolar depression.'
  },
  'stupor-nedir': {
    label: 'What is Psychomotor / Catatonic Stupor?',
    shortAnswer:
      'Catatonic or psychiatric stupor is severe unresponsiveness in which a patient appears awake with eyes open yet remains mute and motionless—requiring immediate medical exclusion of stroke, encephalitis, and metabolic coma.'
  },
  'akut-distoni': {
    label: 'What is Acute Dystonia?',
    shortAnswer:
      'Acute dystonia is sudden, painful, involuntary muscle spasm of the neck, jaw, tongue, or eyes (oculogyric crisis) hours to days after starting antipsychotics or metoclopramide; laryngeal spasm is a medical emergency requiring anticholinergic treatment.'
  },
  'diskinezi-nedir': {
    label: 'What is Dyskinesia?',
    shortAnswer:
      'Dyskinesia is the medical term for involuntary, irregular, writhing, or chewing-like movements affecting the face, tongue, lips, trunk, or limbs—most commonly linked to dopaminergic or dopamine-blocking medications.'
  },
  'tardif-diskinezi': {
    label: 'What is Tardive Dyskinesia (TD)?',
    shortAnswer:
      'Tardive dyskinesia is a delayed, persistent movement disorder—typically developing after months of D2-blocking antipsychotics or metoclopramide—marked by involuntary choreoathetoid movements of the mouth, tongue, face, or limbs.'
  },
  'ilac-parkinsonizmi': {
    label: 'What is Drug-Induced Parkinsonism?',
    shortAnswer:
      'Drug-induced parkinsonism is reversible nigrostriatal dopamine blockade—chiefly from antipsychotics or metoclopramide—causing bradykinesia, masked facial expression, muscular rigidity, shuffling gait, and resting tremor.'
  },
  'tremor-psikiyatri': {
    label: 'Tremor in Psychiatry (Lithium, Valproate & Anxiety)',
    shortAnswer:
      'Tremor is involuntary rhythmic shaking, commonly of the hands, driven by anxiety, hyperthyroidism, lithium, valproate, SSRIs, or antipsychotics; sudden coarse tremor or confusion on lithium is an urgent toxicity red flag.'
  },
  'ekopraksi-nedir': {
    label: 'What is Echopraxia?',
    shortAnswer:
      'Echopraxia is involuntary, mirror-like imitation of another person’s gestures, arm movements, or posture without functional purpose—a classic motor sign in catatonia, Tourette syndrome, and autism spectrum conditions.'
  },
  'negativizm-nedir': {
    label: 'What is Catatonic Negativism?',
    shortAnswer:
      'Catatonic negativism is involuntary, purposeless resistance to instructions or passive movement (passive negativism) or performing the exact opposite of what is asked (active negativism)—distinct from deliberate stubbornness.'
  },
  'stereotipi-nedir': {
    label: 'What is Motor Stereotypy?',
    shortAnswer:
      'Stereotypy consists of repetitive, rhythmic, predictable, non-goal-directed movements—such as body rocking, hand flapping, or finger posturing—observed in autism spectrum conditions, catatonia, and chronic neurodevelopmental disorders.'
  },
  'balmumu-esnekligi': {
    label: 'What is Waxy Flexibility?',
    shortAnswer:
      'Waxy flexibility is a classic catatonic examination sign in which the clinician feels slight, even resistance—like bending a warm wax candle—when passively moving the patient’s limb, which then remains fixed in the new position.'
  },
  'katalepsi-posturing': {
    label: 'What are Catalepsy and Posturing?',
    shortAnswer:
      'Catalepsy is passive maintenance of an externally imposed uncomfortable posture, whereas posturing is spontaneous adoption of bizarre or anti-gravity positions (such as the "psychological pillow") for prolonged periods in catatonia.'
  },
  'hipersomni-nedir': {
    label: 'What is Hypersomnia / Hypersomnolence?',
    seoDescription:
      'Hypersomnia is unrefreshing prolonged sleep (9–11+ hours) with daytime sleepiness or naps, requiring evaluation for sleep apnea, narcolepsy, thyroid/anemia causes, and depression.',
    shortAnswer:
      'Hypersomnia is unrefreshing prolonged nighttime sleep (9–11+ hours) paired with irresistible daytime sleepiness or long naps—requiring evaluation for obstructive sleep apnea, narcolepsy, hypothyroidism, anemia, and atypical or bipolar depression.'
  },
  'uyku-ihtiyacinda-azalma': {
    label: 'Decreased Need for Sleep vs. Insomnia',
    shortAnswer:
      'Unlike insomnia—where a person wants sleep and feels exhausted—decreased need for sleep means sleeping only 2–3 hours (or not at all) while feeling fully energized, fast, and rested; it is the earliest warning sign of mania or hypomania.'
  },
  'uyku-paralizisi': {
    label: 'What is Sleep Paralysis?',
    shortAnswer:
      'Sleep paralysis occurs when conscious awareness awakens while normal REM-sleep muscle atonia lingers for seconds to minutes during sleep onset or awakening—alarming yet harmless unless paired with narcolepsy cataplexy.'
  },
  'hipnagojik-varsani': {
    label: 'Hypnagogic & Hypnopompic Hallucinations',
    shortAnswer:
      'Hypnagogic (falling asleep) and hypnopompic (waking up) hallucinations are brief dream imagery or voices intruding at sleep-wake borders—benign sleep phenomena that differ from waking psychosis and do not indicate schizophrenia.'
  },
  'sirkadiyen-ritim-bozuklugu': {
    label: 'What is Circadian Rhythm Disruption?',
    shortAnswer:
      'Circadian rhythm disruption occurs when the brain’s master biological clock (SCN) falls out of sync with the 24-hour light-dark cycle—shifting sleep windows late and directly destabilizing depression, ADHD, and bipolar mood episodes.'
  },
  'parasomni-nedir': {
    label: 'What are Parasomnias?',
    shortAnswer:
      'Parasomnias are abnormal behaviors during sleep transitions, NREM deep sleep (sleepwalking, night terrors in youth), or REM sleep; dream-enactment shouting or punching in older adults (RBD) requires prompt neurological evaluation.'
  },
  'mental-yorgunluk': {
    label: 'What is Mental Fatigue / Exhaustion?',
    seoDescription:
      'Mental fatigue is rapid cognitive and emotional exhaustion during reading or decisions despite light physical effort—common in depression, burnout, sleep apnea, anemia, and thyroid disease.',
    shortAnswer:
      'Mental fatigue is rapid cognitive and emotional exhaustion during reading, decision-making, or conversation despite light physical effort—common across depression, burnout, chronic anxiety, sleep apnea, anemia, thyroid disease, and post-viral recovery.'
  },
  'libido-azalmasi': {
    label: 'Decreased Libido & Psychotropic Sexual Dysfunction',
    shortAnswer:
      'Reduced sexual desire (low libido) can stem directly from depression, chronic stress, or hormonal shifts—and is also a frequent, clinically manageable adverse effect of SSRIs, SNRIs, or prolactin-raising antipsychotics.'
  },
  'istah-kilo-degisimi': {
    label: 'Appetite & Weight Changes in Psychiatry',
    seoDescription:
      'Appetite and weight changes reflect hypothalamic regulation across mood and eating disorders—from melancholic loss to atypical craving or H1/5-HT2C-mediated psychotropic weight gain.',
    shortAnswer:
      'Appetite and weight shifts reflect hypothalamic regulation across mood, eating, and metabolic conditions—ranging from melancholic appetite loss to atypical carbohydrate craving or H1/5-HT2C-mediated weight gain on agents like olanzapine or mirtazapine.'
  },
  'konfabulasyon-nedir': {
    label: 'What is Confabulation?',
    shortAnswer:
      'Confabulation is unconsciously filling severe memory gaps with fabricated or time-displaced stories believed wholeheartedly by the speaker without intent to deceive—classic in Wernicke-Korsakoff syndrome, dementia, and frontal injury.'
  },
  'beyin-sisi': {
    label: 'What is Brain Fog?',
    shortAnswer:
      '"Brain fog" is a non-diagnostic everyday term describing slowed, cloudy, unfocused thinking—commonly linked to sleep deprivation, burnout, depression, anxiety, sleep apnea, iron/B12/thyroid deficits, or post-infectious states.'
  },
  'yurutucu-islev-bozuklugu': {
    label: 'What is Executive Dysfunction?',
    seoDescription:
      'Executive dysfunction reflects prefrontal difficulty in planning, task initiation, sustained focus, error monitoring, and impulse control in ADHD, depression, burnout, or frontal injury.',
    shortAnswer:
      'Executive dysfunction reflects prefrontal network difficulty in planning, task initiation, sequencing, sustained focus, error monitoring, and impulse braking—a core neurobiological impairment in ADHD, depression, burnout, and frontal injury, never laziness.'
  },
  'calisma-bellegi-sorunu': {
    label: 'What is a Working Memory Deficit?',
    shortAnswer:
      'Working memory is the brain’s temporary "mental workbench" holding phone numbers, multi-step instructions, or paragraph context online—frequently impaired in ADHD, severe anxiety, sleep loss, depression, and neurocognitive disorders.'
  },
  'amnezi-turleri': {
    label: 'Anterograde vs. Retrograde Amnesia',
    shortAnswer:
      'Anterograde amnesia prevents encoding new memories after an event or injury, whereas retrograde amnesia erases recall of memories formed prior to onset—key distinctions in delirium, head trauma, Wernicke-Korsakoff, and dementia.'
  },
  'apraksi-ve-agnozi': {
    label: 'What are Apraxia and Agnosia?',
    shortAnswer:
      'Apraxia is the inability to sequence learned motor acts (buttoning, brushing teeth) despite intact strength, whereas agnosia is inability to recognize familiar objects, sounds, or faces despite intact vision and hearing.'
  },
  'dikkat-daginikligi': {
    label: 'Impaired Concentration & Distractibility',
    shortAnswer:
      'Impaired concentration is easy disruption of focus by minor external stimuli or internal worry; lifelong childhood onset points toward ADHD, whereas recent-onset distractibility frequently reflects poor sleep, anxiety, depression, or thyroid/B12 deficits.'
  },
  'bolme-splitting': {
    label: 'What is Splitting (Black-and-White Thinking)?',
    shortAnswer:
      'Splitting is an unconscious defense dividing oneself or others into all-good, idealized saviors versus all-bad, cruel villains because holding positive qualities and human flaws together feels emotionally intolerable.'
  },
  'idealizasyon-nedir': {
    label: 'What is Idealization?',
    shortAnswer:
      'Idealization is viewing a person or group as flawless, all-knowing, or rescuing while overlooking ordinary human limits—often buffering attachment insecurity until minor disappointment flips it abruptly into devaluation.'
  },
  'degersizlestirme': {
    label: 'What is Devaluation?',
    shortAnswer:
      'Devaluation is abruptly dismissing a previously idealized person—or one’s own self—as completely flawed, worthless, or untrustworthy following minor disappointment or narcissistic injury.'
  },
  'gaslighting-nedir': {
    label: 'What is Gaslighting?',
    shortAnswer:
      'Gaslighting is a pattern of interpersonal manipulation—not a psychiatric diagnosis—in which one person chronically denies facts or distorts events to make another doubt their own memory, perception, and sanity.'
  },
  'reddedilme-duyarliligi': {
    label: 'Rejection Sensitivity & RSD',
    shortAnswer:
      'Rejection sensitivity is experiencing intense, disproportionate emotional pain, shame, or sudden anger in response to real or merely perceived criticism, coldness, or exclusion—common across ADHD, atypical depression, social anxiety, and BPD.'
  },
  'terk-edilme-korkusu': {
    label: 'What is Fear of Abandonment?',
    shortAnswer:
      'Fear of abandonment is acute panic, emptiness, and desperation triggered by anticipated or minor perceived separation—driving frantic clinging or angry push-away cycles in borderline personality organization and attachment trauma.'
  },
  'durtusellik-nedir': {
    label: 'What is Impulsivity?',
    shortAnswer:
      'Impulsivity is acting rapidly on an immediate urge, anger, or reward signal without pausing to weigh long-term consequences—prominent in ADHD, bipolar mania, borderline personality disorder, and substance use disorders.'
  },
  'kompulsivite-nedir': {
    label: 'What is Compulsivity?',
    shortAnswer:
      'Compulsivity is feeling unable to stop repeating a rigid behavior despite knowing it brings no real reward and causes harm—driving OCD rituals as well as late-stage habitual addiction loops.'
  },
  'projeksiyon-yansitma': {
    label: 'What is Projection?',
    shortAnswer:
      'Projection is an unconscious defense attributing one’s own unacceptable anger, envy, or impulses onto someone else ("I am not angry at them—they hate me") to protect fragile self-esteem.'
  },
  'projektif-identifikasyon': {
    label: 'What is Projective Identification?',
    shortAnswer:
      'Projective identification (Melanie Klein) occurs when a person not only attributes unbearable shame, rage, or helplessness onto another, but subtly evokes that very emotional state and congruent behavior inside the other person.'
  },
  'aktarim-transferans': {
    label: 'What is Transference?',
    shortAnswer:
      'Transference is the unconscious redirection of childhood feelings, expectations, awe, or fears originally felt toward parents or early caregivers onto a therapist, physician, or partner in the present.'
  },
  'karsi-aktarim': {
    label: 'What is Countertransference?',
    shortAnswer:
      'Countertransference is the clinician’s or therapist’s total emotional reaction—warmth, protective urges, frustration, or helplessness—evoked in response to a patient’s presentation and transference; examined carefully, it guides clinical understanding.'
  },
  'mentalizasyon-nedir': {
    label: 'What is Mentalization?',
    seoDescription:
      'Mentalization is the reflective capacity to imagine the feelings, beliefs, and intentions shaping one’s own and others’ behavior—the core skill strengthened in Mentalization-Based Treatment.',
    shortAnswer:
      'Mentalization is the reflective capacity to flexibly imagine the invisible feelings, beliefs, fears, and intentions motivating both one’s own reactions and other people’s behavior—the core mechanism strengthened in Mentalization-Based Treatment.'
  },
  'baglanma-bicimleri': {
    label: 'What are Attachment Styles?',
    shortAnswer:
      'Attachment styles (Bowlby & Ainsworth) are relational patterns learned through early caregiver trust—shaping adult intimacy, emotional distance, and help-seeking under stress; not diagnoses themselves, they influence resilience and vulnerability.'
  },
  'savunma-mekanizmalari': {
    label: 'What are Ego Defense Mechanisms?',
    shortAnswer:
      'Defense mechanisms are unconscious psychological operations deployed by the ego to buffer anxiety, shame, grief, or internal conflict; clinical health depends on flexibility and maturity rather than rigid primitive defenses.'
  },
  'bilincdisi-catisma': {
    label: 'Unconscious Conflict & Repetition Compulsion',
    shortAnswer:
      'Unconscious conflict arises when conscious wishes for peace or intimacy collide with unresolved early guilt, fear, or forbidden desires—often replaying painful relational scripts until brought into therapeutic awareness.'
  },
  'anosognozi-nedir': {
    label: 'What is Anosognosia?',
    shortAnswer:
      'Anosognosia is neurological unawareness of one’s own illness or deficit due to dysfunction in right-hemisphere or frontoparietal self-monitoring networks—seen in stroke, dementia, and severe psychosis, never mere denial or stubbornness.'
  },
  'apati-vs-depresyon': {
    label: 'Apathy vs. Depression Differentiation',
    seoDescription:
      'Both apathy and depression cause withdrawal and inactivity, yet depression brings sadness and guilt while pure apathy is emotionally neutral—a key distinction in dementia and stroke.',
    shortAnswer:
      'Both apathy and depression look like withdrawal and inactivity from outside, but depression involves intense sadness, guilt, and emotional pain, whereas pure apathy is emotionally neutral and indifferent—a critical distinction in dementia and stroke.'
  },
  'capgras-sendromu': {
    label: 'What is Capgras Syndrome?',
    shortAnswer:
      'Capgras delusion is the fixed false belief that a spouse, parent, or close loved one has been replaced by an identical-looking impostor or double—arising in paranoid schizophrenia as well as Alzheimer, Lewy body dementia, and brain injury.'
  },
  'fregoli-sendromu': {
    label: 'What is Fregoli Delusion?',
    shortAnswer:
      'Fregoli delusion is the false belief that different strangers encountered on the street or in the hospital are actually a single familiar person or persecutor wearing disguises—a rare delusional misidentification syndrome.'
  },
  'cotard-sendromu': {
    label: 'What is Cotard’s Syndrome?',
    shortAnswer:
      'Cotard syndrome is a severe nihilistic delusion in which a person believes they are already dead, decaying, missing internal organs or blood, or no longer exist—seen most often in severe psychotic depression, schizophrenia, and catatonia.'
  },
  'othello-sendromu': {
    label: 'What is Othello Syndrome (Delusional Jealousy)?',
    seoDescription:
      'Othello syndrome is an unshakable delusion of spousal infidelity that seizes trivial details as proof, seen in delusional disorder, schizophrenia, alcohol use, and Parkinson therapy.',
    shortAnswer:
      'Othello syndrome is an unshakable, evidence-defying delusion of spousal infidelity—distinct from ordinary jealousy by seizing trivial everyday details as proof, seen in delusional disorder, schizophrenia, chronic alcohol use, and Parkinson therapy.'
  },
  'erotomani-clerambault': {
    label: 'What is Erotomania (de Clérambault Syndrome)?',
    shortAnswer:
      'Erotomania (de Clérambault syndrome) is the fixed delusion that another person—often of higher social status, a clinician, or a public figure—is secretly in love with oneself, interpreting every rejection as coded proof.'
  },
  'folie-a-deux': {
    label: 'What is Folie à Deux (Shared Delusional Disorder)?',
    shortAnswer:
      'Folie à deux (shared psychotic disorder) occurs when a primary person’s fixed delusion is gradually adopted by a closely bonded, socially isolated partner or family member—often resolving in the secondary person upon separation and care.'
  },
  'ekbom-sendromu': {
    label: 'What is Ekbom Syndrome (Delusional Parasitosis)?',
    shortAnswer:
      'Ekbom syndrome is the unshakable false belief of skin or body infestation by insects or parasites despite negative dermatologic exams—often accompanied by excoriations and bringing skin debris in containers ("matchbox sign").'
  },
  'ganser-sendromu': {
    label: 'What is Ganser Syndrome?',
    shortAnswer:
      'Ganser syndrome is a rare dissociative/neuropsychiatric presentation triggered by severe stress, forensic confinement, or head trauma, featuring "approximate answers" (vorbeireden: "2 + 2 = 5") showing the question’s domain was understood.'
  },
  'alice-harikalar-diyarinda-sendromu': {
    label: 'What is Alice in Wonderland Syndrome (AIWS)?',
    shortAnswer:
      'Alice in Wonderland syndrome (AIWS) causes transient perceptual distortions of body size, object scale (micropsia/macropsia), distance, or time—most commonly linked to migraine aura and pediatric viral infections (EBV) rather than psychosis.'
  },
  'prosopagnozi-nedir': {
    label: 'What is Prosopagnosia (Face Blindness)?',
    shortAnswer:
      'Prosopagnosia is a specific visual-recognition deficit in which a person with normal eyesight cannot recognize familiar faces—relying instead on voice, gait, hairstyle, or clothing—due to congenital or occipitotemporal lesion causes.'
  },
  'alien-hand-sendromu': {
    label: 'What is Alien Hand Syndrome?',
    shortAnswer:
      'Alien hand syndrome is a neurological—not psychotic—disconnection disorder after corpus callosum or frontoparietal damage in which one hand performs complex, purposeful movements independent of conscious will.'
  },
  'double-bookkeeping': {
    label: 'What is Double Bookkeeping?',
    shortAnswer:
      'Double bookkeeping (Bleuler) describes a patient in psychosis holding fixed delusional beliefs ("I am emperor") alongside intact everyday practical behavior ("waiting quietly in the hospital lunch line") without apparent contradiction.'
  },
  'ssri-nedir': {
    label: 'What is an SSRI (Selective Serotonin Reuptake Inhibitor)?',
    shortAnswer:
      'SSRIs (sertraline, fluoxetine, escitalopram, paroxetine, fluvoxamine) inhibit serotonin reuptake and serve globally as first-line pharmacotherapy for depression, anxiety disorders, OCD, PTSD, and panic; non-addictive, they still require gradual medical tapering.'
  },
  'antipsikotik-nedir': {
    label: 'What are Antipsychotic Medications?',
    shortAnswer:
      'Antipsychotics modulate D2 dopamine and 5-HT2A serotonin pathways to resolve delusions, hallucinations, and acute mania—and are also evidence-based in bipolar maintenance, depression augmentation, treatment-resistant OCD, and tic disorders.'
  },
  'duygudurum-duzenleyici': {
    label: 'What is a Mood Stabilizer?',
    shortAnswer:
      'Mood stabilizers—chiefly lithium, valproate, lamotrigine, and carbamazepine—prevent extreme highs (mania/hypomania) and lows (bipolar depression) while requiring structured serum, renal, thyroid, hepatic, and pregnancy safety monitoring.'
  },
  'augmentasyon-nedir': {
    label: 'What is Augmentation Therapy?',
    shortAnswer:
      'Augmentation adds a second agent with a complementary mechanism—such as low-dose atypical antipsychotic, lithium, bupropion, thyroid hormone, or CBT—when a first-line antidepressant yields partial but incomplete remission.'
  },
  'remisyon-nedir': {
    label: 'Response, Remission & Functional Recovery',
    shortAnswer:
      'Clinical response typically denotes ≥50% symptom reduction, whereas remission means virtual absence of symptoms and restoration of baseline functioning—making full remission, rather than partial relief, the target for lasting recovery.'
  },
  'relaps-vs-rekurrens': {
    label: 'Relapse vs. Recurrence in Psychiatry',
    shortAnswer:
      'Relapse is the return of an active episode before full recovery has consolidated (for example after premature cessation), whereas recurrence is the emergence of a brand-new episode months or years after sustained recovery.'
  },
  'serotonin-sendromu': {
    label: 'What is Serotonin Syndrome / Toxicity?',
    shortAnswer:
      'Serotonin syndrome is potentially life-threatening toxicity associated with serotonergic drugs or interactions. Clonus, hyperreflexia, autonomic changes and altered mental status require urgent medical assessment.'
  },
  'noroleptik-malign-sendrom': {
    label: 'What is Neuroleptic Malignant Syndrome (NMS)?',
    seoDescription:
      'Neuroleptic malignant syndrome (NMS) is a rare, life-threatening reaction to dopamine-blocking antipsychotics or L-Dopa withdrawal marked by fever, rigidity, high CK, and confusion.',
    shortAnswer:
      'Neuroleptic malignant syndrome (NMS) is a rare, life-threatening idiosyncratic reaction to dopamine-blocking antipsychotics—or abrupt L-Dopa withdrawal—marked by high fever, lead-pipe rigidity, autonomic instability, elevated CK, and confusion.'
  },
  'qtc-uzamasi-psikiyatri': {
    label: 'Drug-Induced QTc Prolongation in Psychiatry',
    seoDescription:
      'QTc reflects ventricular repolarization on ECG; psychotropics blocking cardiac hERG channels raise Torsades de Pointes risk above 500 ms, especially with hypokalemia or drug interactions.',
    shortAnswer:
      'QTc measures heart ventricular repolarization on ECG; certain psychotropics partially block cardiac hERG potassium channels, raising Torsades de Pointes arrhythmia risk above 500 ms—especially with hypokalemia, bradycardia, or interacting drugs.'
  },
  'bdt-nedir': {
    label: 'What is Cognitive Behavioral Therapy (CBT)?',
    shortAnswer:
      'CBT is a family of structured, collaborative psychotherapies using an individualized formulation of links between thoughts, emotions, behavior and bodily responses. Techniques can include behavioral activation, graded behavioral experiments, cognitive restructuring and exposure when appropriate. The exact techniques depend on the disorder and protocol; CBT is not one single mechanism applied identically to every condition.'
  },
  'emdr-nedir': {
    label: 'What is EMDR Therapy?',
    seoDescription:
      'EMDR is a structured, phased trauma-focused psychotherapy using bilateral stimulation while processing distressing memories; research into its full mechanisms continues.',
    shortAnswer:
      'EMDR is a structured, phased, trauma-focused psychotherapy in which distressing memories and associated appraisals are processed while bilateral stimulation may be used. Its full mechanisms and the specific incremental contribution of eye movements remain subjects of research. It is not merely eye movement exercises, nor should rapid universal cures be promised.'
  },
  'erp-terapisi': {
    label: 'What is Exposure and Response Prevention (ERP)?',
    shortAnswer:
      'ERP is a CBT-based treatment for obsessive-compulsive disorder. It uses planned, clinically safe contact with obsession-related triggers while preventing rituals, mental compulsions, reassurance seeking and neutralizing responses. The goal is not merely immediate anxiety reduction; it includes new learning that compulsions are not required and greater tolerance of uncertainty.'
  },
  'dbt-nedir': {
    label: 'What is Dialectical Behavior Therapy (DBT)?',
    seoDescription:
      'DBT is a structured behavioral psychotherapy integrating acceptance and change across mindfulness, distress tolerance, emotion regulation, and interpersonal effectiveness.',
    shortAnswer:
      'DBT is a structured behavioral psychotherapy integrating acceptance and change principles. Core skills domains include mindfulness, distress tolerance, emotion regulation and interpersonal effectiveness. Comprehensive DBT often combines individual therapy, skills training and therapist-team consultation; isolated skills lessons should not be conflated with the full treatment package.'
  },
  'sema-terapi': {
    label: 'What is Schema Therapy?',
    shortAnswer:
      'Schema therapy is an integrative psychotherapy addressing early maladaptive schemas, coping styles and momentary schema modes. It combines cognitive, experiential, behavioral and relationship-focused methods. It does not simply teach positive thinking or claim a single neurobiological mechanism.'
  },
  'ekt-nedir': {
    label: 'What is Electroconvulsive Therapy (ECT)?',
    shortAnswer:
      'ECT is a medical brain-stimulation treatment that deliberately induces a controlled therapeutic seizure using an electrical stimulus under general anesthesia and muscle relaxation. It is not cognitive restructuring, trauma reprocessing or exposure therapy. Indication, consent, anesthesia risks, medical comorbidity and medication interactions are reviewed before treatment, with clinical monitoring during each procedure.'
  },
  'tms-nedir': {
    label: 'What is Transcranial Magnetic Stimulation (rTMS)?',
    seoDescription:
      'rTMS is a non-invasive neuromodulation treatment delivering magnetic pulses via a scalp coil to modulate cortical circuits while awake without routine anesthesia.',
    shortAnswer:
      'rTMS is a non-invasive neuromodulation treatment that uses repeated magnetic pulses from a scalp coil to induce electrical currents and modulate cortical circuits. Standard depression protocols are generally delivered while the patient is awake, without routine general anesthesia or an intended therapeutic seizure. It is distinct from ECT and from psychotherapy.'
  }
};
