import type { MSEOptionGroup } from '../types';

export const MSE_DATA_EN: MSEOptionGroup[] = [
  {
    id: 'consciousness_attention',
    title: '1. Consciousness, Alertness, Awareness & Attention',
    description: 'Level of alertness, fluctuation, focus, and sustained attention.',
    options: [
      {
        term: 'Alert / Fully Awake / Intact Environmental Awareness (Score 0)',
        definition: 'Spontaneously awake, appropriately responsive to environmental stimuli, and fully engaged in the interview.',
        sampleSentence: 'Remained alert throughout the interview with intact environmental awareness and spontaneous engagement.',
        anchorScore: 0
      },
      {
        term: 'Hyperarousal / Hypervigilance (Score 1)',
        definition: 'Heightened alertness and reactivity to environmental stimuli with brisk startle response.',
        sampleSentence: 'Alertness was elevated with marked hypervigilance and heightened reactivity to surrounding stimuli.',
        anchorScore: 1
      },
      {
        term: 'Somnolence / Drowsiness (Score 2)',
        definition: 'Easily aroused by verbal or light tactile stimulus, drifting back to sleep once stimulation stops.',
        sampleSentence: 'Noticeably somnolent; aroused easily to verbal prompts but drifted back toward sleep when stimulation paused.',
        anchorScore: 2
      },
      {
        term: 'Lethargy / Obtundation (Score 2–3)',
        definition: 'Reduced spontaneous interaction, brief attention span, slowed responses, requiring stronger stimulation.',
        sampleSentence: 'Appeared lethargic/obtunded; engaged only briefly with vigorous prompting and could not sustain attention.',
        anchorScore: 2
      },
      {
        term: 'Consciousness Stupor (Severe Suppression) (Score 3)',
        definition: 'Profoundly depressed consciousness responsive only minimally to painful stimuli (must distinguish medically from catatonic stupor).',
        sampleSentence: 'Level of consciousness was stuporous, with minimal response even to vigorous or noxious stimuli.',
        anchorScore: 3
      },
      {
        term: 'Clouding of Consciousness (Score 2)',
        definition: 'Reduced clarity of awareness, attention, and cognition; environment perceived as mentally "foggy."',
        sampleSentence: 'Exhibited clouding of consciousness with diminished clarity of awareness and attentional focus.',
        anchorScore: 2
      },
      {
        term: 'Acute Fluctuation (Delirium Red Flag!) (Score 3)',
        definition: 'Alertness and attention fluctuate noticeably over hours or minutes (high-yield hallmark of delirium).',
        sampleSentence: 'Alertness and attention fluctuated noticeably during the interview, demonstrating a classic fluctuating course.',
        anchorScore: 3
      },
      {
        term: 'Attention: Impaired Sustained Attention (Score 2)',
        definition: 'Unable to sustain serial tasks such as reciting months backward, losing focus after a few items.',
        sampleSentence: 'Sustained attention was markedly impaired; lost track after a few steps on months-backward testing.',
        anchorScore: 2
      },
      {
        term: 'Attention: Distractibility (Score 2)',
        definition: 'Irrelevant external or internal stimuli rapidly capture attention (mania, ADHD, early delirium).',
        sampleSentence: 'Attention was easily pulled away by minor environmental cues, impairing continuity of the interview.',
        anchorScore: 2
      }
    ]
  },
  {
    id: 'appearance',
    title: '2. General Appearance & Behavior',
    description: 'Stated vs apparent age, frailty, self-care, attire, eye contact, facial expression, and attitude.',
    options: [
      {
        term: 'Apparent Age Matches Chronological Age / Well-Nourished (Score 0)',
        definition: 'Appears stated biological age with grossly intact hydration and nutritional status.',
        sampleSentence: 'Appeared stated chronological age with grossly preserved nutritional and hydration status.',
        anchorScore: 0
      },
      {
        term: 'Older Than Stated Age / Cachectic / Frail Appearance (Score 2)',
        definition: 'Signs of chronic illness, severe depression, cachexia, dehydration, or self-neglect.',
        sampleSentence: 'Appeared noticeably older than chronological age, looking cachectic and physically frail.',
        anchorScore: 2
      },
      {
        term: 'Markedly Impaired Self-Care / Hygiene Neglect (Score 2)',
        definition: 'Unkempt hair/nails/oral care, soiled clothing, prominent body odor (self-neglect, psychosis, severe depression).',
        sampleSentence: 'Self-care was markedly neglected, with soiled attire and noticeable body odor.',
        anchorScore: 2
      },
      {
        term: 'Attire Inappropriate for Season or Setting (Score 2)',
        definition: 'Multiple heavy layers in warm weather or undressing in winter; eccentricity or disinhibition.',
        sampleSentence: 'Attire was markedly inappropriate for season and setting, wearing multiple heavy layers in warm weather.',
        anchorScore: 2
      },
      {
        term: 'Flamboyant / Ostentatious / Manic Attire (Score 2)',
        definition: 'Unusually bright colors, excessive accessories, striking deviation above baseline.',
        sampleSentence: 'Presentation was noticeably flamboyant, with ostentatious clothing and accessories well above baseline.',
        anchorScore: 2
      },
      {
        term: 'Paranoid Concealment / Guarded Positioning (Score 2)',
        definition: 'Hiding face with hat, sunglasses, or mask; taping phone cameras; sitting facing the exit.',
        sampleSentence: 'Displayed prominent defensive concealment behaviors throughout the interview, monitoring the room suspiciously.',
        anchorScore: 2
      },
      {
        term: 'Natural & Sustained Eye Contact (Score 0)',
        definition: 'Comfortable, socially rhythmic, reciprocal, and flexible eye contact with the interviewer.',
        sampleSentence: 'Eye contact was natural, socially reciprocal, and appropriately sustained throughout.',
        anchorScore: 0
      },
      {
        term: 'Reduced / Avoidant Eye Contact (Score 1–2)',
        definition: 'Looks away or downward, avoids direct gaze (anxiety, shame, autism spectrum, depression).',
        sampleSentence: 'Eye contact was reduced and intermittent, though briefly established when prompted.',
        anchorScore: 1
      },
      {
        term: 'Piercing / Fixed / Intrusive Eye Contact (Score 2)',
        definition: 'Prolonged, unblinking, challenging, or socially jarring stare (mania, psychosis).',
        sampleSentence: 'Eye contact was overly fixed and intrusive, lacking typical social gaze shifts.',
        anchorScore: 2
      },
      {
        term: 'Vacant / Blank Stare (Score 2)',
        definition: 'Devoid of social or emotional reciprocity, disengaged gaze (catatonia, negative psychosis, dementia).',
        sampleSentence: 'Gaze was predominantly vacant with minimal responsiveness to social cues.',
        anchorScore: 2
      },
      {
        term: 'Hypomimic / Amimic Facial Expression (Score 2)',
        definition: 'Marked reduction in spontaneous facial movement and expressive range (Parkinsonism, negative symptoms, depression).',
        sampleSentence: 'Facial expression was hypomimic with markedly reduced spontaneous facial and gestural repertoire.',
        anchorScore: 2
      },
      {
        term: 'Attitude: Guarded / Defensive (Score 2)',
        definition: 'Brief, protective answers, withholding details, suspicious of clinician intent.',
        sampleSentence: 'Attitude was guarded, deliberately restricting disclosure especially around delusional themes.',
        anchorScore: 2
      },
      {
        term: 'Attitude: Hostile / Aggressive (Score 2–3)',
        definition: 'Verbal or physical intimidation, contemptuous, provocative, or overtly angry demeanor.',
        sampleSentence: 'Attitude was overtly hostile, marked by raised vocal volume and intimidating body posture.',
        anchorScore: 3
      },
      {
        term: 'Overfamiliarity / Intrusiveness (Score 2)',
        definition: 'Rapidly eroding social boundaries, inappropriate familiarity, interrupting, encroaching on personal space (mania, frontal lobe syndrome).',
        sampleSentence: 'Exhibited overfamiliar and intrusive interpersonal style, repeatedly crossing personal boundaries.',
        anchorScore: 2
      }
    ]
  },
  {
    id: 'psychomotor_catatonia',
    title: '3. Psychomotor Activity, Abnormal Movements & Catatonia',
    description: 'Agitation, retardation, akathisia, catatonic signs (BFCRS), and extrapyramidal motor features.',
    options: [
      {
        term: 'Normal Psychomotor Activity (Score 0)',
        definition: 'Movement volume, speed, and body language match context and affect.',
        sampleSentence: 'Psychomotor activity was within normal limits with natural spontaneous movements and gestures.',
        anchorScore: 0
      },
      {
        term: 'Psychomotor Agitation / Pacing (Score 2–3)',
        definition: 'Increased purposeful or purposeless motor activity, inability to stay seated, repeated pacing.',
        sampleSentence: 'Psychomotor activity was markedly increased, with inability to remain seated and frequent pacing.',
        anchorScore: 2
      },
      {
        term: 'Psychomotor Retardation (Score 2)',
        definition: 'Marked slowing of spontaneous movement, gestures, facial expression, and response initiation (melancholic depression).',
        sampleSentence: 'Psychomotor activity was markedly retarded with slowed movement initiation and response latency.',
        anchorScore: 2
      },
      {
        term: 'Akathisia (Inner Motor Restlessness) (Score 2)',
        definition: 'Subjective inner urge to move (especially legs), inability to sit still, constant shifting or foot tapping (medication side effect).',
        sampleSentence: 'Displayed prominent subjective restlessness and inability to remain seated consistent with akathisia.',
        anchorScore: 2
      },
      {
        term: 'Parkinsonism / Bradykinesia / Rigidity (Score 2)',
        definition: 'Slow, small-amplitude movements, lead-pipe or cogwheel rigidity, and resting tremor.',
        sampleSentence: 'Parkinsonian motor signs were present, including bradykinesia, hypomimia, and limb rigidity.',
        anchorScore: 2
      },
      {
        term: 'Tremor (Resting / Postural / Coarse) (Score 1–2)',
        definition: 'Coarse pill-rolling resting tremor or fine postural tremor (lithium, valproate, alcohol withdrawal).',
        sampleSentence: 'Fine postural / coarse resting hand tremor was observed on examination.',
        anchorScore: 1
      },
      {
        term: 'Acute Dystonia / Oculogyric Crisis (Emergency!) (Score 3)',
        definition: 'Sustained or intermittent involuntary muscle spasm causing neck torsion (torticollis) or upward eye deviation.',
        sampleSentence: 'Following dopamine antagonist exposure, developed acute dystonic posturing and oculogyric crisis.',
        anchorScore: 3
      },
      {
        term: 'Tardive Dyskinesia (Oro-bucco-lingual involuntary movements) (Score 2)',
        definition: 'Involuntary tongue protrusion, chewing, lip pursing, or truncal choreoathetosis after chronic D2 blockade (requires AIMS scoring).',
        sampleSentence: 'Involuntary choreoathetoid oro-bucco-lingual movements consistent with tardive dyskinesia were noted.',
        anchorScore: 2
      },
      {
        term: 'Catatonia: Mutism & Staring (BFCRS Positive) (Score 3)',
        definition: 'Absence of spontaneous speech paired with prolonged fixed gaze into space.',
        sampleSentence: 'Presented with complete mutism and prolonged, unresponsive fixed staring.',
        anchorScore: 3
      },
      {
        term: 'Catatonia: Waxy Flexibility / Catalepsy (Score 3)',
        definition: 'Initial plastic resistance when positioning limbs followed by sustained maintenance of examiner-induced posture.',
        sampleSentence: 'Demonstrated waxy flexibility and prolonged maintenance of passively induced postures (catalepsy).',
        anchorScore: 3
      },
      {
        term: 'Catatonia: Negativism / Gegenhalten (Score 3)',
        definition: 'Motive-free resistance to instructions or passive movement proportional to the force applied.',
        sampleSentence: 'Exhibited marked negativism and gegenhalten resistance to passive limb movement and commands.',
        anchorScore: 3
      },
      {
        term: 'Catatonia: Automatic Obedience (Mitgehen) / Echolalia / Echopraxia (Score 3)',
        definition: 'Excessive movement to slightest touch (mitgehen), or involuntary echoing of examiner speech (echolalia) or actions (echopraxia).',
        sampleSentence: 'Displayed exaggerated compliance to minimal touch (mitgehen) alongside involuntary echolalia.',
        anchorScore: 3
      }
    ]
  },
  {
    id: 'speech_language',
    title: '4. Speech & Language Psychopathology',
    description: 'Speech volume, rate, tone, pressure, response latency, fluency, and articulation.',
    options: [
      {
        term: 'Normal Rate, Volume, Tone & Fluency (Score 0)',
        definition: 'Spontaneous, clear, well-modulated speech with intact prosody.',
        sampleSentence: 'Speech was spontaneous, normal in rate and volume, well-modulated, and fluently articulated.',
        anchorScore: 0
      },
      {
        term: 'Pressured Speech / Logorrhea (Score 2)',
        definition: 'Markedly increased rate and volume that is loud and difficult to interrupt (acute mania).',
        sampleSentence: 'Speech was markedly pressured, rapid, loud, and difficult to interrupt.',
        anchorScore: 2
      },
      {
        term: 'Poverty of Speech / Alogia (Score 2)',
        definition: 'Minimal spontaneous output; replies restricted to monosyllables or brief phrases.',
        sampleSentence: 'Spontaneous speech was markedly impoverished, with brief, minimally elaborated replies.',
        anchorScore: 2
      },
      {
        term: 'Poverty of Content of Speech (Score 2)',
        definition: 'Adequate speech quantity conveying very little substantive meaning or abstraction.',
        sampleSentence: 'Although speech quantity was adequate, informational content was markedly impoverished and vague.',
        anchorScore: 2
      },
      {
        term: 'Markedly Prolonged Response Latency (Score 2)',
        definition: 'Pathological pause between question and initiation of response (depression, psychotic withdrawal, stupor).',
        sampleSentence: 'Response latency was markedly prolonged, with extended pauses prior to each reply.',
        anchorScore: 2
      },
      {
        term: 'Monotone / Flattened Prosody (Aprosody) (Score 2)',
        definition: 'Loss of emotional cadence, pitch variation, and vocal inflection (Parkinsonism, negative schizophrenia).',
        sampleSentence: 'Speech was monotonous with markedly flattened emotional prosody and minimal pitch modulation.',
        anchorScore: 2
      },
      {
        term: 'Dysarthric / Slurred Articulation (Score 2)',
        definition: 'Motor impairment of articulation (intoxication, lithium toxicity, stroke).',
        sampleSentence: 'Speech was noticeably dysarthric and slurred, suggesting motor articulation impairment.',
        anchorScore: 2
      },
      {
        term: 'Word-Finding Difficulty / Anomia (Score 1–2)',
        definition: 'Difficulty retrieving target words, circumlocution, or pauses (neurocognitive disorder, aphasia).',
        sampleSentence: 'Noted frequent word-finding pauses and mild anomia during spontaneous conversation.',
        anchorScore: 1
      },
      {
        term: 'Neologisms (Idiosyncratic Invented Words) (Score 2)',
        definition: 'Non-dictionary words coined by the patient carrying private idiosyncratic meaning.',
        sampleSentence: 'Spontaneous speech contained idiosyncratic neologisms with private meaning.',
        anchorScore: 2
      },
      {
        term: 'Clang Associations (Sound-Based Rhyming) (Score 2)',
        definition: 'Word choices driven by rhyme, rhythm, or phonetic similarity rather than semantic meaning (acute mania).',
        sampleSentence: 'Associations progressed via phonetic similarity and rhyming (clang associations) rather than logical meaning.',
        anchorScore: 2
      }
    ]
  },
  {
    id: 'mood_affect',
    title: '5. Mood & Affect Atlas',
    description: 'Mood: Sustained subjective internal emotional climate in the patient’s words. Affect: Clinician-observed outward emotional expression.',
    options: [
      {
        term: 'Euthymic Mood (Balanced / Normal) (Score 0)',
        definition: 'Neutral baseline mood without pathological depression, euphoria, or anxiety.',
        sampleSentence: 'Described mood as steady/euthymic without significant subjective distress.',
        anchorScore: 0
      },
      {
        term: 'Depressed / Low Mood ("Dark and Empty") (Score 2)',
        definition: 'Pervasive sadness, hopelessness, inner emptiness, and pessimism.',
        sampleSentence: 'Described mood as "tearful and completely empty inside," consistent with depressed mood.',
        anchorScore: 2
      },
      {
        term: 'Euphoric / Elevated / Elated Mood (Score 2)',
        definition: 'Disproportionately expansive well-being, grandiosity, and surged energy out of keeping with circumstances.',
        sampleSentence: 'Described mood as "extraordinarily powerful and unstoppable," consistent with elevated/euphoric mood.',
        anchorScore: 2
      },
      {
        term: 'Irritable / Short-Tempered Mood (Score 2)',
        definition: 'Low frustration tolerance, quick anger, and defensive tension.',
        sampleSentence: 'Predominant mood was irritable with low frustration tolerance and palpable tension.',
        anchorScore: 2
      },
      {
        term: 'Dysphoric Mood / Inner Unease (Score 2)',
        definition: 'Unpleasant blend of distress, restlessness, tension, and gloom (mixed states, withdrawal).',
        sampleSentence: 'Mood was dysphoric, characterized by marked inner restlessness and pervasive distress.',
        anchorScore: 2
      },
      {
        term: 'Affect: Full Range & Reactive (Score 0)',
        definition: 'Broad emotional repertoire modulating appropriately with interview topics.',
        sampleSentence: 'Affect was full-range, appropriately reactive to topic shifts, and congruent with stated mood.',
        anchorScore: 0
      },
      {
        term: 'Affect: Blunted (Score 2)',
        definition: 'Markedly diminished emotional amplitude across face, voice, and gestures.',
        sampleSentence: 'Affect was markedly blunted, with reduced amplitude across facial expression, prosody, and gestures.',
        anchorScore: 2
      },
      {
        term: 'Affect: Flat (Score 3)',
        definition: 'Near-total absence of outward emotional expression; immobile face and monotone voice.',
        sampleSentence: 'Affect was essentially flat with minimal observable emotional expression.',
        anchorScore: 3
      },
      {
        term: 'Affect: Labile (Score 2)',
        definition: 'Rapid, poorly controlled shifts from crying to laughter or anger within minutes (mania, BPD, pseudobulbar affect).',
        sampleSentence: 'Affect was markedly labile, shifting rapidly from tearfulness to euphoria within minutes.',
        anchorScore: 2
      },
      {
        term: 'Affect: Inappropriate / Incongruent (Score 2–3)',
        definition: 'Emotional expression directly contradicts spoken content (e.g., giggling while recounting bereavement).',
        sampleSentence: 'Giggling while recounting a close bereavement represented markedly inappropriate/incongruent affect.',
        anchorScore: 3
      },
      {
        term: 'Non-Reactive Affect (Score 2)',
        definition: 'Fails to brighten or shift in response to positive or negative cues (melancholia).',
        sampleSentence: 'Affect was non-reactive, showing minimal modulation despite shifts in emotional content.',
        anchorScore: 2
      }
    ]
  },
  {
    id: 'thought_process',
    title: '6. Thought Process & Formal Thought Disorder',
    description: 'Organization, associative cohesion, velocity, and goal-directedness of thought.',
    options: [
      {
        term: 'Linear & Goal-Directed (Score 0)',
        definition: 'Ideas progress logically and directly answer questions.',
        sampleSentence: 'Thought process was linear, logical, and goal-directed with intact associations.',
        anchorScore: 0
      },
      {
        term: 'Circumstantiality (Score 1)',
        definition: 'Includes excessive unnecessary detail and detours, yet eventually returns to answer the question.',
        sampleSentence: 'Thought process was circumstantial with excessive detail, though ultimately reaching the point.',
        anchorScore: 1
      },
      {
        term: 'Tangentiality (Score 2)',
        definition: 'Starts near the topic, drifts progressively off-track, and never returns to answer the original question.',
        sampleSentence: 'Responses were tangential, drifting away from the prompt without returning to the original question.',
        anchorScore: 2
      },
      {
        term: 'Loose Associations / Derailment (Score 2–3)',
        definition: 'Logical bridges between clauses or ideas break down with abrupt conceptual leaps.',
        sampleSentence: 'Exhibited loose associations and derailment with markedly weakened logical links between ideas.',
        anchorScore: 2
      },
      {
        term: 'Flight of Ideas (Score 2)',
        definition: 'Accelerated flow of thoughts leaping rapidly across topics via superficial or phonetic links (acute mania).',
        sampleSentence: 'Thought flow was accelerated with classic flight of ideas linked by rapid, superficial associations.',
        anchorScore: 2
      },
      {
        term: 'Thought Blocking (Score 2)',
        definition: 'Sudden mid-sentence arrest of thought flow accompanied by the subjective experience of a blank mind.',
        sampleSentence: 'Experienced abrupt mid-sentence thought blocking, stating that their mind suddenly went blank.',
        anchorScore: 2
      },
      {
        term: 'Thought Slowing / Poverty of Thought (Score 2)',
        definition: 'Markedly diminished velocity and richness of idea generation (severe depression, negative symptoms).',
        sampleSentence: 'Thought production was markedly slowed and sparse, yielding brief, low-elaboration answers.',
        anchorScore: 2
      },
      {
        term: 'Perseveration (Score 2)',
        definition: 'Persistent repetition of a prior theme or answer despite topic/question shifts (frontal/cognitive pathology).',
        sampleSentence: 'Demonstrated prominent perseveration, repeatedly returning to a prior theme despite new prompts.',
        anchorScore: 2
      },
      {
        term: 'Illogicality (Score 2)',
        definition: 'Conclusions do not logically follow from stated premises.',
        sampleSentence: 'Thought process contained marked illogical inferences with invalid causal reasoning.',
        anchorScore: 2
      },
      {
        term: 'Incoherence / Word Salad (Score 3)',
        definition: 'Complete breakdown of syntax and semantics rendering speech unintelligible.',
        sampleSentence: 'Speech deteriorated into severe incoherence / word salad that was largely unintelligible.',
        anchorScore: 3
      }
    ]
  },
  {
    id: 'thought_content_delusions',
    title: '7. Thought Content, Delusions & Obsessions',
    description: 'Delusions (conviction, behavioral penetration), obsessions, overvalued ideas, suicide & violence risk.',
    options: [
      {
        term: 'No Delusional Content / Intact Reality Testing (Score 0)',
        definition: 'No fixed false beliefs or overvalued ideas elicited.',
        sampleSentence: 'No persecutory, referential, grandiose, or somatic delusions were elicited on direct inquiry.',
        anchorScore: 0
      },
      {
        term: 'Persecutory Delusion (Score 2–3)',
        definition: 'Unshakable belief of being spied on, conspired against, or poisoned.',
        sampleSentence: 'Endorsed systematized persecutory delusions driving active defensive and avoidant behaviors.',
        anchorScore: 2
      },
      {
        term: 'Ideas / Delusions of Reference (Score 2)',
        definition: 'Belief that television, internet, or strangers are transmitting private personal messages.',
        sampleSentence: 'Endorsed delusions of reference, believing broadcast media and passersby conveyed personal messages.',
        anchorScore: 2
      },
      {
        term: 'Grandiose Delusion (Score 2)',
        definition: 'Fixed belief in extraordinary powers, immense wealth, prophetic status, or special mission.',
        sampleSentence: 'Expressed high-conviction grandiose delusions regarding special powers and a world-saving mission.',
        anchorScore: 2
      },
      {
        term: 'Passivity / Delusions of Control (Made Acts / Impulses) (Score 3)',
        definition: 'Experience that feelings, impulses, or actions are controlled by external agents (Schneiderian first-rank).',
        sampleSentence: 'Described passivity delusions, experiencing bodily actions and impulses as controlled by external forces.',
        anchorScore: 3
      },
      {
        term: 'Thought Insertion / Withdrawal / Broadcasting (Score 3)',
        definition: 'Belief that thoughts are placed into, removed from, or broadcast aloud from one’s mind.',
        sampleSentence: 'Endorsed thought insertion and thought broadcasting, believing others could directly hear their thoughts.',
        anchorScore: 3
      },
      {
        term: 'Nihilistic Delusion / Cotard Syndrome (Score 3)',
        definition: 'Belief that organs have rotted, oneself is dead, or the world has ended (severe psychotic depression—nutritional emergency).',
        sampleSentence: 'Expressed nihilistic Cotard-like delusions that internal organs were dead and decaying.',
        anchorScore: 3
      },
      {
        term: 'Delusional Jealousy / Othello Syndrome (Score 2–3)',
        definition: 'Unshakable unfounded conviction of partner infidelity (carries serious violence/homicide risk!).',
        sampleSentence: 'Presented with unshakable, high-conviction delusional jealousy regarding partner infidelity.',
        anchorScore: 3
      },
      {
        term: 'Ego-Dystonic Obsessions & Compulsions (Score 2)',
        definition: 'Unwanted, intrusive doubts/images accompanied by neutralizing mental or behavioral rituals.',
        sampleSentence: 'Reported ego-dystonic contamination and harm obsessions paired with repetitive checking compulsions.',
        anchorScore: 2
      },
      {
        term: 'Overvalued Idea (Score 1–2)',
        definition: 'Strongly held, ego-syntonic belief that falls short of absolute delusional conviction.',
        sampleSentence: 'Held an overvalued belief concerning body weight while retaining partial reality testing.',
        anchorScore: 1
      },
      {
        term: 'Passive Death Wish (No Active Plan) (Score 1–2)',
        definition: 'Wishing not to wake up without active suicidal intent, method, or plan.',
        sampleSentence: 'Endorsed passive death wishes while denying active suicidal intent, plan, or preparatory behavior.',
        anchorScore: 1
      },
      {
        term: 'Active Suicidal Ideation / Plan / Intent (Urgent Admission & 1:1!) (Score 3)',
        definition: 'Active desire to die accompanied by method, organized plan, farewell acts, and firm intent.',
        sampleSentence: 'Endorsed active suicidal ideation with an organized method and firm intent; assessed as high acute risk.',
        anchorScore: 3
      },
      {
        term: 'Homicidal Ideation / Specific Target / Plan (Safety Emergency!) (Score 3)',
        definition: 'Thoughts of harming a specific individual accompanied by intent, plan, or weapon access.',
        sampleSentence: 'Expressed homicidal ideation toward an identified target with access to lethal means; urgent safety intervention initiated.',
        anchorScore: 3
      }
    ]
  },
  {
    id: 'perception',
    title: '8. Perception & Hallucinations Atlas',
    description: 'Auditory (acoasm, AVH, command), visual, tactile (formication), olfactory/gustatory, illusions, and depersonalization/derealization.',
    options: [
      {
        term: 'No Perceptual Disturbances / No Illusions or Hallucinations (Score 0)',
        definition: 'No perceptual experiences without external stimuli reported or observed.',
        sampleSentence: 'Denied auditory, visual, tactile, or olfactory hallucinations; no response to internal stimuli observed.',
        anchorScore: 0
      },
      {
        term: 'Elementary Auditory Hallucination (Acoasm) (Score 1–2)',
        definition: 'Unformed clicking, buzzing, ringing, bangs, or whistles (must distinguish from tinnitus or temporal lobe lesion).',
        sampleSentence: 'Reported elementary unformed auditory hallucinations (acoasms) of buzzing and clicking without external source.',
        anchorScore: 1
      },
      {
        term: 'Auditory Verbal Hallucinations (AVH — 2nd-Person Derogatory) (Score 2–3)',
        definition: 'Voices addressing the patient directly ("you are worthless, you should die").',
        sampleSentence: 'Reported derogatory second-person auditory verbal hallucinations addressing the patient directly.',
        anchorScore: 2
      },
      {
        term: 'Auditory Verbal Hallucinations (3rd-Person Discussing / Running Commentary) (Score 2–3)',
        definition: 'Voices conversing about the patient or narrating actions in real time.',
        sampleSentence: 'Described third-person auditory hallucinations discussing the patient and providing running commentary.',
        anchorScore: 3
      },
      {
        term: 'Command Auditory Hallucinations (High Risk!) (Score 3)',
        definition: 'Voices commanding self-harm or violence toward others (perceived authority/compliance signals urgent risk).',
        sampleSentence: 'Reported command auditory hallucinations instructing self-harm, perceived as authoritative and distressing.',
        anchorScore: 3
      },
      {
        term: 'Thought Echo (Gedankenlautwerden) (Score 2–3)',
        definition: 'Hearing one’s own thoughts spoken aloud simultaneously or immediately after thinking them.',
        sampleSentence: 'Described thought echo (Gedankenlautwerden), hearing personal thoughts spoken aloud.',
        anchorScore: 2
      },
      {
        term: 'Formed Visual Hallucinations (Human/Animal Figures) (Score 2–3)',
        definition: 'Seeing people, shadows, insects, or scenes without external stimulus (delirium, Lewy body dementia, intoxication red flag).',
        sampleSentence: 'Reported vivid formed visual hallucinations of human figures and insects in the corner of the room.',
        anchorScore: 2
      },
      {
        term: 'Tactile Hallucination / Formication (Score 2)',
        definition: 'Sensation of insects crawling on or under the skin (alcohol withdrawal, stimulants, delusional infestation).',
        sampleSentence: 'Endorsed tactile hallucinations of insects crawling across the skin (formication).',
        anchorScore: 2
      },
      {
        term: 'Olfactory / Gustatory Hallucination (Temporal Lobe Red Flag!) (Score 2)',
        definition: 'Perceiving burning, rotting, or metallic odors/tastes (rule out temporal lobe epilepsy first).',
        sampleSentence: 'Reported recurrent olfactory hallucinations of burning odor without external source; neurological workup planned.',
        anchorScore: 2
      },
      {
        term: 'Illusion (Misinterpretation of Real Stimulus) (Score 1)',
        definition: 'Misinterpreting an actual external object (e.g., mistaking a coat rack in dim light for a person; delirium/anxiety).',
        sampleSentence: 'Experienced visual illusions, misinterpreting real room shadows as human silhouettes.',
        anchorScore: 1
      },
      {
        term: 'Depersonalization / Derealization (Score 1–2)',
        definition: 'Detached observer sense outside one’s body / feeling that surroundings are dreamlike, foggy, or unreal.',
        sampleSentence: 'Reported episodes of depersonalization (observing self from outside) and derealization (foggy, unreal surroundings).',
        anchorScore: 1
      }
    ]
  },
  {
    id: 'cognition_neuropsychiatry',
    title: '9. Cognition, Memory & Bedside Neuropsychiatry',
    description: '4-sphere orientation (including situation), immediate registration (3/3), working memory, delayed recall, executive function, praxis/gnosis.',
    options: [
      {
        term: 'Oriented ×4 (Person, Place, Time, Situation) (Score 0)',
        definition: 'Accurately knows identity, location, date, and reason for evaluation.',
        sampleSentence: 'Alert and fully oriented to person, place, time, and clinical situation.',
        anchorScore: 0
      },
      {
        term: 'Impaired Orientation to Time (Score 2)',
        definition: 'Unable to state day, month, year, or season (early marker of organic encephalopathy, delirium, or dementia).',
        sampleSentence: 'Oriented to person and place, but disoriented to day and month.',
        anchorScore: 2
      },
      {
        term: 'Impaired Orientation to Place (Score 2)',
        definition: 'Unable to identify hospital or city; believes they are at home.',
        sampleSentence: 'Disoriented to place, unable to recognize the hospital setting.',
        anchorScore: 2
      },
      {
        term: 'Impaired Situational Orientation (Score 2)',
        definition: 'Knows time and place yet interprets the clinical encounter through a delusional frame.',
        sampleSentence: 'Oriented to time and place, but situational orientation was distorted by delusional beliefs.',
        anchorScore: 2
      },
      {
        term: 'Immediate Registration Intact (3/3 Words) (Score 0)',
        definition: 'Repeats three unrelated words immediately without error.',
        sampleSentence: 'Immediate registration was intact at 3/3 words on first attempt.',
        anchorScore: 0
      },
      {
        term: 'Impaired Delayed Recall (5-Minute Recall) (Score 2)',
        definition: 'Recalls 0 or 1 of 3 words at 5 minutes (amnestic syndrome, Alzheimer disease).',
        sampleSentence: 'Delayed 5-minute free recall was 0/3 and did not improve with category cueing.',
        anchorScore: 2
      },
      {
        term: 'Impaired Working Memory / Serial Tasks (Score 2)',
        definition: 'Repeated errors on serial 7s subtraction or spelling WORLD backward.',
        sampleSentence: 'Demonstrated marked errors and perseveration on working-memory tasks (serial 7s).',
        anchorScore: 2
      },
      {
        term: 'Executive Dysfunction (Score 2)',
        definition: 'Errors in clock-drawing number placement or hand setting; impaired planning/sequencing.',
        sampleSentence: 'Clock-drawing test revealed marked executive planning errors in number spacing and hand placement.',
        anchorScore: 2
      },
      {
        term: 'Abstract Reasoning: Concrete / Literal Responses (Score 2)',
        definition: 'Unable to abstract proverbs or similarities, responding strictly literally.',
        sampleSentence: 'Abstract reasoning was impaired, yielding strictly concrete/literal interpretations on similarities and proverbs.',
        anchorScore: 2
      },
      {
        term: 'Constructional / Ideomotor Apraxia (Score 2)',
        definition: 'Unable to copy intersecting pentagons/cube or perform learned gestures despite intact motor strength.',
        sampleSentence: 'Cube and intersecting-pentagon copying demonstrated marked constructional apraxia.',
        anchorScore: 2
      }
    ]
  },
  {
    id: 'insight_judgment_legal',
    title: '10. Insight, Judgment & Medicolegal Capacity',
    description: 'Illness awareness, attribution, treatment acceptance, decision-making capacity, and statutory context (TMK/TCK).',
    options: [
      {
        term: 'Full Insight (Cognitive & Emotional Acceptance — Level 6) (Score 0)',
        definition: 'Fully recognizes psychiatric illness, attributes symptoms accurately, and accepts need for care.',
        sampleSentence: 'Insight was full; accurately attributed symptoms to illness and willingly engaged in treatment.',
        anchorScore: 0
      },
      {
        term: 'Intellectual Insight (Partial Awareness — Level 4) (Score 1)',
        definition: 'Acknowledges diagnosis conceptually yet fails to translate insight into behavior or adherence.',
        sampleSentence: 'Demonstrated partial intellectual insight with limited emotional integration and inconsistent adherence.',
        anchorScore: 1
      },
      {
        term: 'Absent Insight / Complete Denial (Level 1) (Score 3)',
        definition: 'Categorically denies illness and attributes experiences solely to external plots.',
        sampleSentence: 'Insight was absent, completely denying illness and refusing recommended treatment.',
        anchorScore: 3
      },
      {
        term: 'Intact Judgment (Real-World & Hypothetical) (Score 0)',
        definition: 'Appropriately weighs consequences and makes safe, realistic decisions.',
        sampleSentence: 'Recent real-world decisions and hypothetical judgment were sound and safety-oriented.',
        anchorScore: 0
      },
      {
        term: 'Markedly Impaired Judgment (Real-World Harm) (Score 3)',
        definition: 'Reckless spending, debt, wandering, aggression, or severe disregard for personal safety.',
        sampleSentence: 'Real-world judgment was markedly impaired by reckless spending, sleep-deprived driving, and aggression.',
        anchorScore: 3
      },
      {
        term: 'Impaired Decision-Making Capacity (Decision-Specific) (Score 2–3)',
        definition: 'Unable to understand, appreciate, reason through, or communicate choices regarding proposed medical care.',
        sampleSentence: 'Decision-making capacity regarding proposed hospitalization and treatment was impaired.',
        anchorScore: 3
      },
      {
        term: 'TMK 405 Flag (Guardianship / Civil Restriction Evaluation) (Score 3)',
        definition: 'Unable to manage personal affairs, requiring ongoing assistance, or posing danger due to mental disorder (Turkish Civil Code Art. 405).',
        sampleSentence: 'Current clinical impairment severely compromises safe self-management and may warrant evaluation under Turkish Civil Code Art. 405.',
        anchorScore: 3
      },
      {
        term: 'TMK 432 Flag (Protective Involuntary Placement Notice) (Score 3)',
        definition: 'Serious danger to self/public with no less restrictive alternative requiring judicial review by the Civil Court of Peace (Turkish Civil Code Art. 432).',
        sampleSentence: 'Given imminent danger and lack of less restrictive alternatives, clinical notification for judicial review under Turkish Civil Code Art. 432 was initiated.',
        anchorScore: 3
      }
    ]
  }
];
