import type { AppLanguage, UserPortalMode } from '../types';
import { normalizeSearchText } from '../utils/searchNormalization';
import { SEO81_PHENOMENA_EVIDENCE } from './seo81PhenomenaEvidence';

export type PhenomenaCategoryId =
  | 'self-consciousness'
  | 'neuropsychiatry'
  | 'psychopharmacology'
  | 'perception-cognition'
  | 'psychosexual-science'
  | 'sleep-phenomena'
  | 'cultural-psychiatry'
  | 'comparative-studies';

export interface PhenomenaCategory {
  id: PhenomenaCategoryId;
  nameEn: string;
  nameTr: string;
  subtitleEn: string;
  subtitleTr: string;
  expectedCount: number;
}

export interface PhenomenaLinkedTarget {
  portal: UserPortalMode;
  targetIdTr: string;
  targetIdEn: string;
  sourceCollection: 'az' | 'merak' | 'sexual_health';
}

export type PhenomenaPublicationStatus = 'linked_existing' | 'inventory_only';

export interface PhenomenaTerm {
  id: string;
  categoryId: PhenomenaCategoryId;
  nameEn: string;
  nameTr: string;
  aliases?: string[];
  publicationStatus: PhenomenaPublicationStatus;
  linkedTarget?: PhenomenaLinkedTarget;
}

export const PHENOMENA_CATEGORIES: readonly PhenomenaCategory[] = [
  {
    id: 'self-consciousness',
    nameEn: 'Self & Consciousness',
    nameTr: 'Benlik ve Bilinç',
    subtitleEn: 'Minimal self, bodily ownership & boundary',
    subtitleTr: 'Minimal benlik, bedensel aidiyet ve sınır',
    expectedCount: 11
  },
  {
    id: 'neuropsychiatry',
    nameEn: 'Neuropsychiatry',
    nameTr: 'Nöropsikiyatri',
    subtitleEn: 'Disconnection, misidentification & motor release',
    subtitleTr: 'Bağlantı kopuşu, yanlış tanıma ve motor fenomenler',
    expectedCount: 12
  },
  {
    id: 'psychopharmacology',
    nameEn: 'Psychopharmacology',
    nameTr: 'Psikofarmakoloji',
    subtitleEn: 'Adaptation, discontinuation & receptor states',
    subtitleTr: 'Uyum, kesilme ve reseptör durumları',
    expectedCount: 13
  },
  {
    id: 'perception-cognition',
    nameEn: 'Perception & Cognition',
    nameTr: 'Algı ve Biliş',
    subtitleEn: 'Mental imagery, sensory gating & anomalous perception',
    subtitleTr: 'Zihinsel imgelem, duyusal kapılama ve algı',
    expectedCount: 13
  },
  {
    id: 'psychosexual-science',
    nameEn: 'Psychosexual Science',
    nameTr: 'Psikoseksüel Bilim',
    subtitleEn: 'Arousal models, post-drug & affective interfaces',
    subtitleTr: 'Uyarılma modelleri ve duygulanım kesişimleri',
    expectedCount: 9
  },
  {
    id: 'sleep-phenomena',
    nameEn: 'Sleep Phenomena',
    nameTr: 'Uyku Fenomenleri',
    subtitleEn: 'State transitions, parasomnias & nocturnal perception',
    subtitleTr: 'Durum geçişleri, parasomniler ve gece algısı',
    expectedCount: 8
  },
  {
    id: 'cultural-psychiatry',
    nameEn: 'Cultural Psychiatry',
    nameTr: 'Kültürel Psikiyatri',
    subtitleEn: 'Culturally patterned syndromes & idioms of distress',
    subtitleTr: 'Kültürel örüntülü sendromlar ve sıkıntı ifadeleri',
    expectedCount: 7
  },
  {
    id: 'comparative-studies',
    nameEn: 'Comparative Studies',
    nameTr: 'Karşılaştırmalı Çalışmalar',
    subtitleEn: 'Phenomenological & differential boundaries',
    subtitleTr: 'Fenomenolojik ve ayırıcı sınır incelemeleri',
    expectedCount: 7
  }
] as const;

export const PHENOMENA_CATEGORIES_MAP: Record<PhenomenaCategoryId, PhenomenaCategory> =
  Object.fromEntries(PHENOMENA_CATEGORIES.map((c) => [c.id, c])) as Record<
    PhenomenaCategoryId,
    PhenomenaCategory
  >;

export const PHENOMENA_TERMS: readonly PhenomenaTerm[] = [
  // ---------------------------------------------------------------------------
  // 1. Self & Consciousness (11)
  // ---------------------------------------------------------------------------
  {
    id: 'heautoscopy',
    categoryId: 'self-consciousness',
    nameEn: 'Heautoscopy',
    nameTr: 'Heotoskopi',
    aliases: ['autoscopic double', 'bilocal perspective'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'heotoskopi',
      targetIdEn: 'heautoscopy',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'autoscopic-hallucination',
    categoryId: 'self-consciousness',
    nameEn: 'Autoscopic Hallucination',
    nameTr: 'Otoskopik Halüsinasyon',
    aliases: ['mirror double', 'autoscopy'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'otoskopik-halusinasyon',
      targetIdEn: 'autoscopic-hallucination',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'hyperreflexivity',
    categoryId: 'self-consciousness',
    nameEn: 'Hyperreflexivity',
    nameTr: 'Hiperrefleksivite',
    aliases: ['exaggerated self-consciousness', 'EASE'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'patient',
      targetIdTr: 'belirtiler/hiperrefleksivite-fenomeni',
      targetIdEn: 'symptoms/what-is-hyperreflexivity',
      sourceCollection: 'az'
    }
  },
  {
    id: 'diminished-self-affection',
    categoryId: 'self-consciousness',
    nameEn: 'Diminished Self-Affection',
    nameTr: 'Azaltılmış Öz-Etkilenim',
    aliases: ['diminished self-presence', 'self-disorder'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'patient',
      targetIdTr: 'belirtiler/azaltilmis-oz-etkilenim',
      targetIdEn: 'symptoms/what-is-diminished-self-affection',
      sourceCollection: 'az'
    }
  },
  {
    id: 'double-bookkeeping',
    categoryId: 'self-consciousness',
    nameEn: 'Double Bookkeeping',
    nameTr: 'Çifte Kayıt Tutma (Double Bookkeeping)',
    aliases: ['Bleuler', 'Doppelte Buchführung'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'patient',
      targetIdTr: 'belirtiler/double-bookkeeping',
      targetIdEn: 'symptoms/double-bookkeeping',
      sourceCollection: 'az'
    }
  },
  {
    id: 'passivity-phenomena',
    categoryId: 'self-consciousness',
    nameEn: 'Passivity Phenomena',
    nameTr: 'Edilgenlik (Pasivite) Fenomenleri',
    aliases: ['made thoughts', 'thought reading', 'Schneiderian'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'patient',
      targetIdTr: 'belirtiler/dusunce-okunmasi',
      targetIdEn: 'symptoms/thought-reading',
      sourceCollection: 'az'
    }
  },
  {
    id: 'ipseity-disturbance',
    categoryId: 'self-consciousness',
    nameEn: 'Ipseity Disturbance',
    nameTr: 'İpseite (Minimal Benlik) Bozukluğu',
    aliases: ['minimal self disturbance', 'basic self'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'cenesthesia',
    categoryId: 'self-consciousness',
    nameEn: 'Cenesthetic Bodily Experiences',
    nameTr: 'Senestezik Bedensel Yaşantılar',
    aliases: ['cenesthopathy', 'bodily strangeness'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'transitivism',
    categoryId: 'self-consciousness',
    nameEn: 'Transitivism',
    nameTr: 'Transitivizm (Benlik Sınırı Geçişkenliği)',
    aliases: ['self-demarcation loss', 'ego boundary'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'loss-of-natural-self-evidence',
    categoryId: 'self-consciousness',
    nameEn: 'Loss of Natural Self-Evidence',
    nameTr: 'Doğal Kendiliğindenliğin Kaybı',
    aliases: ['Blankenburg', 'common sense loss'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'depersonalization-spectrum',
    categoryId: 'self-consciousness',
    nameEn: 'Depersonalization',
    nameTr: 'Depersonalizasyon (Kendine Yabancılaşma)',
    aliases: ['self-detachment', 'unreality of self'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'patient',
      targetIdTr: 'belirtiler/depersonalizasyon-nedir',
      targetIdEn: 'symptoms/what-is-depersonalization',
      sourceCollection: 'az'
    }
  },

  // ---------------------------------------------------------------------------
  // 2. Neuropsychiatry (12)
  // ---------------------------------------------------------------------------
  {
    id: 'reduplicative-paramnesia',
    categoryId: 'neuropsychiatry',
    nameEn: 'Reduplicative Paramnesia',
    nameTr: 'Redüplikatif Paramnezi',
    aliases: ['place reduplication', 'Pick'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'reduplikatif-paramnezi',
      targetIdEn: 'reduplicative-paramnesia',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'somatoparaphrenia',
    categoryId: 'neuropsychiatry',
    nameEn: 'Somatoparaphrenia',
    nameTr: 'Somatoparafreni',
    aliases: ['limb ownership delusion', 'asomatognosia'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'somatoparafreni',
      targetIdEn: 'somatoparaphrenia',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'alien-hand-syndrome',
    categoryId: 'neuropsychiatry',
    nameEn: 'Alien Hand Syndrome',
    nameTr: 'Yabancı El Sendromu',
    aliases: ['anarchic hand', 'callosal disconnection'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'yabanci-el-sendromu',
      targetIdEn: 'alien-hand',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'capgras-syndrome',
    categoryId: 'neuropsychiatry',
    nameEn: 'Capgras Syndrome',
    nameTr: 'Capgras Sendromu',
    aliases: ['impostor delusion', 'misidentification'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'capgras-sendromu',
      targetIdEn: 'capgras',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'fregoli-syndrome',
    categoryId: 'neuropsychiatry',
    nameEn: 'Fregoli Syndrome',
    nameTr: 'Fregoli Sendromu',
    aliases: ['hyperidentification', 'DMS'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'fregoli-sendromu',
      targetIdEn: 'fregoli',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'cotard-syndrome',
    categoryId: 'neuropsychiatry',
    nameEn: 'Cotard Syndrome',
    nameTr: 'Cotard Sendromu',
    aliases: ['nihilistic delusion', 'delire des negations'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'cotard-sendromu',
      targetIdEn: 'cotard',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'prosopagnosia',
    categoryId: 'neuropsychiatry',
    nameEn: 'Prosopagnosia',
    nameTr: 'Prosopagnozi',
    aliases: ['face blindness', 'fusiform face area'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'prosopagnozi',
      targetIdEn: 'prosopagnosia',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'palilalia',
    categoryId: 'neuropsychiatry',
    nameEn: 'Palilalia',
    nameTr: 'Palilali',
    aliases: ['self-repetition', 'basal ganglia'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'palilali',
      targetIdEn: 'palilalia',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'confabulation',
    categoryId: 'neuropsychiatry',
    nameEn: 'Confabulation',
    nameTr: 'Konfabulasyon',
    aliases: ['memory fabrication', 'Korsakoff'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'patient',
      targetIdTr: 'belirtiler/konfabulasyon-nedir',
      targetIdEn: 'symptoms/confabulation',
      sourceCollection: 'az'
    }
  },
  {
    id: 'anosognosia',
    categoryId: 'neuropsychiatry',
    nameEn: 'Anosognosia',
    nameTr: 'Anozognozi',
    aliases: ['Babinski', 'unawareness of deficit'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'utilization-behavior',
    categoryId: 'neuropsychiatry',
    nameEn: 'Utilization Behavior',
    nameTr: 'Kullanım Davranışı',
    aliases: ['Lhermitte', 'frontal disinhibition'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'echopraxia-echolalia',
    categoryId: 'neuropsychiatry',
    nameEn: 'Echopraxia & Echolalia',
    nameTr: 'Ekopraksi ve Ekolali',
    aliases: ['echo phenomena', 'motor imitation'],
    publicationStatus: 'inventory_only'
  },

  // ---------------------------------------------------------------------------
  // 3. Psychopharmacology (13)
  // ---------------------------------------------------------------------------
  {
    id: 'discontinuation-sensory-shocks',
    categoryId: 'psychopharmacology',
    nameEn: 'Antidepressant Discontinuation Sensory Shocks',
    nameTr: 'Antidepresan Kesilme Duyusal Şokları ("Brain Zaps")',
    aliases: ['brain zaps', 'paresthesia', 'SSRI discontinuation'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'patient',
      targetIdTr: 'belirtiler/serotonin-kesilme-beyin-carpmasi',
      targetIdEn: 'symptoms/antidepressant-discontinuation-brain-zaps',
      sourceCollection: 'az'
    }
  },
  {
    id: 'placebo-nocebo-effects',
    categoryId: 'psychopharmacology',
    nameEn: 'Placebo and Nocebo Phenomena',
    nameTr: 'Plasebo ve Nosebo Fenomenleri',
    aliases: ['expectation effects', 'nocebo response'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'patient',
      targetIdTr: 'belirtiler/derealizasyon-gaze-ekran-ve-vr-yorgunlugu',
      targetIdEn: 'symptoms/placebo-and-nocebo-effects-psychiatry',
      sourceCollection: 'az'
    }
  },
  {
    id: 'akathisia-inner-restlessness',
    categoryId: 'psychopharmacology',
    nameEn: 'Akathisia Inner Restlessness',
    nameTr: 'Akatizi İçsel Huzursuzluğu',
    aliases: ['akathisia', 'motor restlessness', 'EPS'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'patient',
      targetIdTr: 'belirtiler/akatizi-nedir',
      targetIdEn: 'symptoms/what-is-akathisia',
      sourceCollection: 'az'
    }
  },
  {
    id: 'dopamine-supersensitivity',
    categoryId: 'psychopharmacology',
    nameEn: 'Dopamine Supersensitivity',
    nameTr: 'Dopamin Aşırı Duyarlılığı',
    aliases: ['D2 upregulation', 'supersensitivity psychosis'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'ssri-emotional-blunting',
    categoryId: 'psychopharmacology',
    nameEn: 'SSRI-Associated Emotional Blunting',
    nameTr: 'SSRI İlişkili Duygulanım Küntleşmesi',
    aliases: ['affective flattening', 'antidepressant apathy'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'tardive-dysphoria',
    categoryId: 'psychopharmacology',
    nameEn: 'Tardive Dysphoria',
    nameTr: 'Tardif Disfori',
    aliases: ['chronic antidepressant adaptation', 'El-Mallakh'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'antidepressant-tachyphylaxis',
    categoryId: 'psychopharmacology',
    nameEn: 'Antidepressant Tachyphylaxis',
    nameTr: 'Antidepresan Taşifilaksisi',
    aliases: ['loss of response', 'poop-out'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'paradoxical-disinhibition',
    categoryId: 'psychopharmacology',
    nameEn: 'Paradoxical Disinhibition',
    nameTr: 'Paradoksal Disinhibisyon',
    aliases: ['benzodiazepine paradoxical reaction'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'neuroleptic-induced-deficit',
    categoryId: 'psychopharmacology',
    nameEn: 'Neuroleptic-Induced Deficit Syndrome',
    nameTr: 'Nöroleptik İlişkili Defisit Sendromu (NIDS)',
    aliases: ['secondary negative symptoms', 'NIDS'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'psychotropic-rebound',
    categoryId: 'psychopharmacology',
    nameEn: 'Psychotropic Rebound Phenomenon',
    nameTr: 'Psikotrop Rebound Fenomeni',
    aliases: ['rebound insomnia', 'rebound anxiety'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'ssri-activation-syndrome',
    categoryId: 'psychopharmacology',
    nameEn: 'Early SSRI Activation Syndrome',
    nameTr: 'Erken Dönem Aktivasyon Sendromu',
    aliases: ['jitteriness syndrome', 'early activation'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'lithium-fine-tremor',
    categoryId: 'psychopharmacology',
    nameEn: 'Postural Lithium Tremor',
    nameTr: 'Postüral Lityum Tremoru',
    aliases: ['fine postural tremor'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'pharmacodynamic-kindling',
    categoryId: 'psychopharmacology',
    nameEn: 'Behavioral Sensitization & Kindling',
    nameTr: 'Davranışsal Duyarlılaşma ve Kindling',
    aliases: ['kindling', 'episode sensitization'],
    publicationStatus: 'inventory_only'
  },

  // ---------------------------------------------------------------------------
  // 4. Perception & Cognition (13)
  // ---------------------------------------------------------------------------
  {
    id: 'palinopsia',
    categoryId: 'perception-cognition',
    nameEn: 'Palinopsia',
    nameTr: 'Palinopsi',
    aliases: ['visual perseveration', 'afterimages'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'palinopsi',
      targetIdEn: 'palinopsia',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'aphantasia',
    categoryId: 'perception-cognition',
    nameEn: 'Aphantasia',
    nameTr: 'Afantazi',
    aliases: ['absent mental imagery', 'Zeman'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'afantazi',
      targetIdEn: 'aphantasia',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'hyperphantasia',
    categoryId: 'perception-cognition',
    nameEn: 'Hyperphantasia',
    nameTr: 'Hiperfantazi',
    aliases: ['vivid mental imagery'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'hiperfantazi',
      targetIdEn: 'hyperphantasia',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'misophonia',
    categoryId: 'perception-cognition',
    nameEn: 'Misophonia',
    nameTr: 'Mizofoni',
    aliases: ['selective sound sensitivity'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'mizofoni',
      targetIdEn: 'misophonia',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'maladaptive-daydreaming',
    categoryId: 'perception-cognition',
    nameEn: 'Maladaptive Daydreaming',
    nameTr: 'İşlev Bozucu Hayal Kurma',
    aliases: ['absorptive fantasy', 'Somer'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'islev-bozucu-hayal-kurma',
      targetIdEn: 'maladaptive-daydreaming',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'jamais-vu',
    categoryId: 'perception-cognition',
    nameEn: 'Jamais Vu',
    nameTr: 'Jamais Vu',
    aliases: ['familiarity loss', 'never seen'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'jamais-vu',
      targetIdEn: 'jamais-vu',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'thought-echo',
    categoryId: 'perception-cognition',
    nameEn: 'Thought Echo (Gedankenlautwerden)',
    nameTr: 'Düşünce Yankılanması (Gedankenlautwerden)',
    aliases: ['audible thoughts', 'echo de la pensee'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'patient',
      targetIdTr: 'belirtiler/yankilanma-dusunce-okunmasi-ikiz',
      targetIdEn: 'symptoms/thought-echo-gedankenlautwerden',
      sourceCollection: 'az'
    }
  },
  {
    id: 'alexithymia',
    categoryId: 'perception-cognition',
    nameEn: 'Alexithymia',
    nameTr: 'Aleksitimi',
    aliases: ['affective agnosia', 'Sifneos'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'patient',
      targetIdTr: 'belirtiler/alexithymia-duygu-saptamama-farki',
      targetIdEn: 'symptoms/alexithymia-vs-anhedonia-vs-apathy',
      sourceCollection: 'az'
    }
  },
  {
    id: 'pareidolia',
    categoryId: 'perception-cognition',
    nameEn: 'Pareidolia',
    nameTr: 'Pareidoli',
    aliases: ['pattern apophenia', 'face pareidolia'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'eidetic-imagery',
    categoryId: 'perception-cognition',
    nameEn: 'Eidetic Imagery',
    nameTr: 'Eidetik İmgelem',
    aliases: ['photographic trace'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'synesthesia',
    categoryId: 'perception-cognition',
    nameEn: 'Synesthesia',
    nameTr: 'Sinestezi',
    aliases: ['cross-modal perception'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'sensory-gating-deficit',
    categoryId: 'perception-cognition',
    nameEn: 'Sensory Gating Deficit',
    nameTr: 'Duyusal Kapılama Defisiti',
    aliases: ['P50 suppression', 'sensory flooding'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'presque-vu',
    categoryId: 'perception-cognition',
    nameEn: 'Presque Vu',
    nameTr: 'Presque Vu ("Dilimin Ucunda")',
    aliases: ['tip-of-the-tongue state'],
    publicationStatus: 'inventory_only'
  },

  // ---------------------------------------------------------------------------
  // 5. Psychosexual Science (9)
  // ---------------------------------------------------------------------------
  {
    id: 'post-ssri-sexual-dysfunction',
    categoryId: 'psychosexual-science',
    nameEn: 'Post-SSRI Sexual Dysfunction (PSSD)',
    nameTr: 'SSRI Sonrası Cinsel İşlev Bozukluğu (PSSD)',
    aliases: ['PSSD', 'genital anesthesia'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'sexual_health',
      targetIdTr: 'pssd-ssri-sonrasi-cinsel-islev-bozuklugu',
      targetIdEn: 'post-ssri-sexual-dysfunction-pssd',
      sourceCollection: 'sexual_health'
    }
  },
  {
    id: 'rejection-sensitivity-intimacy',
    categoryId: 'psychosexual-science',
    nameEn: 'Rejection Sensitivity & Sexual Self-Esteem',
    nameTr: 'Reddedilme Duyarlılığı ve Cinsel Özsaygı',
    aliases: ['interpersonal rejection sensitivity'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'sexual_health',
      targetIdTr: 'reddedilme-hassasiyeti-ve-cinsel-ozsaygi',
      targetIdEn: 'rejection-sensitivity-and-sexual-self-esteem',
      sourceCollection: 'sexual_health'
    }
  },
  {
    id: 'pgad',
    categoryId: 'psychosexual-science',
    nameEn: 'Persistent Genital Arousal Disorder (PGAD)',
    nameTr: 'Sürekli Genital Uyarılma Bozukluğu (PGAD)',
    aliases: ['PGAD', 'unwanted genital arousal'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'postcoital-dysphoria',
    categoryId: 'psychosexual-science',
    nameEn: 'Postcoital Dysphoria',
    nameTr: 'Koitus Sonrası Disfori',
    aliases: ['post-sex blues', 'PCD'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'sexual-anhedonia',
    categoryId: 'psychosexual-science',
    nameEn: 'Sexual Anhedonia',
    nameTr: 'Cinsel Anhedoni',
    aliases: ['pleasure dissociative orgasmic dysfunction'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'spectatoring',
    categoryId: 'psychosexual-science',
    nameEn: 'Cognitive Spectatoring',
    nameTr: 'Bilişsel Gözlemcilik (Spectatoring)',
    aliases: ['Masters & Johnson', 'self-monitoring'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'dual-control-model',
    categoryId: 'psychosexual-science',
    nameEn: 'Dual Control Model (SES / SIS)',
    nameTr: 'İkili Kontrol Modeli (SES / SIS)',
    aliases: ['Bancroft', 'Janssen', 'sexual excitation inhibition'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'erotic-plasticity',
    categoryId: 'psychosexual-science',
    nameEn: 'Erotic Plasticity',
    nameTr: 'Erotik Esneklik (Plastisite)',
    aliases: ['Baumeister', 'context responsiveness'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'courtship-disorder-model',
    categoryId: 'psychosexual-science',
    nameEn: 'Courtship Disorder Model',
    nameTr: 'Kur Yapma Bozukluğu Modeli',
    aliases: ['Freund', 'ethological phases'],
    publicationStatus: 'inventory_only'
  },

  // ---------------------------------------------------------------------------
  // 6. Sleep Phenomena (8)
  // ---------------------------------------------------------------------------
  {
    id: 'exploding-head-syndrome',
    categoryId: 'sleep-phenomena',
    nameEn: 'Exploding Head Syndrome',
    nameTr: 'Patlayan Kafa Sendromu',
    aliases: ['episodic cranial sensory shock'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'patlayan-kafa-sendromu',
      targetIdEn: 'exploding-head',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'sleep-paralysis',
    categoryId: 'sleep-phenomena',
    nameEn: 'Sleep Paralysis',
    nameTr: 'Uyku Paralizisi',
    aliases: ['REM atonia intrusion', 'isolated sleep paralysis'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'uyku-paralizisi',
      targetIdEn: 'sleep-paralysis',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'hypnagogic-hallucination',
    categoryId: 'sleep-phenomena',
    nameEn: 'Hypnagogic Hallucination',
    nameTr: 'Hipnagojik Halüsinasyon',
    aliases: ['sleep onset imagery'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'hipnagojik-halusinasyon',
      targetIdEn: 'hypnagogic-hallucination',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'hypnopompic-hallucination',
    categoryId: 'sleep-phenomena',
    nameEn: 'Hypnopompic Hallucination',
    nameTr: 'Hipnopompik Halüsinasyon',
    aliases: ['sleep offset imagery'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'hipnopompik-halusinasyon',
      targetIdEn: 'hypnopompic-hallucination',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'sleep-terror',
    categoryId: 'sleep-phenomena',
    nameEn: 'Sleep Terror (Pavor Nocturnus)',
    nameTr: 'Uyku Terörü (Pavor Nokturnus)',
    aliases: ['NREM arousal parasomnia'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'uyku-teroru',
      targetIdEn: 'sleep-terror',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'somnambulism',
    categoryId: 'sleep-phenomena',
    nameEn: 'Somnambulism (Sleepwalking)',
    nameTr: 'Somnambulizm (Uyurgezerlik)',
    aliases: ['N3 dissociation', 'sleepwalking'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'somnambulizm',
      targetIdEn: 'sleepwalking',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'rem-dream-enactment',
    categoryId: 'sleep-phenomena',
    nameEn: 'REM Dream Enactment Phenomena',
    nameTr: 'REM Uykusu Davranışsal Canlandırma Fenomenleri',
    aliases: ['REM without atonia', 'RBD phenomenon'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'confusional-arousal',
    categoryId: 'sleep-phenomena',
    nameEn: 'Confusional Arousal',
    nameTr: 'Konfüzyonel Uyanma',
    aliases: ['sleep drunkenness', 'NREM inertia'],
    publicationStatus: 'inventory_only'
  },

  // ---------------------------------------------------------------------------
  // 7. Cultural Psychiatry (7)
  // ---------------------------------------------------------------------------
  {
    id: 'koro',
    categoryId: 'cultural-psychiatry',
    nameEn: 'Koro',
    nameTr: 'Koro',
    aliases: ['genital retraction syndrome', 'suo yang'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'koro',
      targetIdEn: 'koro',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'dhat',
    categoryId: 'cultural-psychiatry',
    nameEn: 'Dhat Syndrome',
    nameTr: 'Dhat Sendromu',
    aliases: ['vital fluid anxiety', 'South Asian'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'dhat-sendromu',
      targetIdEn: 'dhat',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'taijin-kyofusho',
    categoryId: 'cultural-psychiatry',
    nameEn: 'Taijin Kyofusho',
    nameTr: 'Taijin Kyofusho',
    aliases: ['allocentric social fear', 'TKS'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'taijin-kyofusho',
      targetIdEn: 'taijin-kyofusho',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'ataque-de-nervios',
    categoryId: 'cultural-psychiatry',
    nameEn: 'Ataque de Nervios',
    nameTr: 'Ataque de Nervios',
    aliases: ['Caribbean idiom of distress'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'ataque-de-nervios',
      targetIdEn: 'ataque-de-nervios',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'susto',
    categoryId: 'cultural-psychiatry',
    nameEn: 'Susto',
    nameTr: 'Susto',
    aliases: ['fright illness', 'espanto'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'susto',
      targetIdEn: 'susto',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'amok',
    categoryId: 'cultural-psychiatry',
    nameEn: 'Amok',
    nameTr: 'Amok',
    aliases: ['mengamok', 'acute dissociative outburst'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'amok',
      targetIdEn: 'amok',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'hikikomori',
    categoryId: 'cultural-psychiatry',
    nameEn: 'Hikikomori',
    nameTr: 'Hikikomori',
    aliases: ['prolonged social withdrawal'],
    publicationStatus: 'inventory_only'
  },

  // ---------------------------------------------------------------------------
  // 8. Comparative Studies (7)
  // ---------------------------------------------------------------------------
  {
    id: 'othello-vs-non-delusional-jealousy',
    categoryId: 'comparative-studies',
    nameEn: 'Othello Syndrome vs. Non-Delusional Jealousy',
    nameTr: 'Othello Sendromu ve Sanrısal Olmayan Kıskançlık',
    aliases: ['morbid jealousy', 'conjugal paranoia'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'merak',
      targetIdTr: 'othello-sendromu',
      targetIdEn: 'othello',
      sourceCollection: 'merak'
    }
  },
  {
    id: 'apathy-vs-depression',
    categoryId: 'comparative-studies',
    nameEn: 'Apathy vs. Depression',
    nameTr: 'Apati ve Depresyon Ayrımı',
    aliases: ['motivational deficit vs dysphoria'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'patient',
      targetIdTr: 'belirtiler/apati-vs-depresyon',
      targetIdEn: 'symptoms/apathy-vs-depression-differentiation',
      sourceCollection: 'az'
    }
  },
  {
    id: 'derealization-vs-depersonalization',
    categoryId: 'comparative-studies',
    nameEn: 'Derealization vs. Depersonalization',
    nameTr: 'Derealizasyon ve Depersonalizasyon Ayrımı',
    aliases: ['external vs internal unreality'],
    publicationStatus: 'linked_existing',
    linkedTarget: {
      portal: 'patient',
      targetIdTr: 'belirtiler/derealizasyon-nedir',
      targetIdEn: 'symptoms/what-is-derealization',
      sourceCollection: 'az'
    }
  },
  {
    id: 'delusional-mood-vs-panic',
    categoryId: 'comparative-studies',
    nameEn: 'Delusional Mood (Wahnstimmung) vs. Panic Anticipation',
    nameTr: 'Sanrısal Duygudurum (Wahnstimmung) ve Panik Beklentisi',
    aliases: ['Wahnstimmung', 'Jaspers', 'uncanny atmosphere'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'obsessional-doubt-vs-delusion',
    categoryId: 'comparative-studies',
    nameEn: 'Obsessional Doubt vs. Fixed Delusion',
    nameTr: 'Obsesyonel Kuşku ve Sabit Sanrı Ayrımı',
    aliases: ['insight continuum', 'overvalued idea'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'pseudohallucination-vs-hallucination',
    categoryId: 'comparative-studies',
    nameEn: 'Pseudohallucination vs. True Hallucination',
    nameTr: 'Psödohalüsinasyon ve Gerçek Halüsinasyon',
    aliases: ['inner space vs outer space', 'Kandinsky'],
    publicationStatus: 'inventory_only'
  },
  {
    id: 'cultural-idiom-vs-syndrome',
    categoryId: 'comparative-studies',
    nameEn: 'Cultural Idiom of Distress vs. Formal Disorder',
    nameTr: 'Kültürel Sıkıntı İfadesi ve Klinik Sendrom',
    aliases: ['Cultural Formulation Interview', 'DSM-5-TR'],
    publicationStatus: 'inventory_only'
  }
] as const;

export const PHENOMENA_STANDALONE_TERMS: readonly PhenomenaTerm[] = PHENOMENA_TERMS.filter(
  (t) => t.publicationStatus === 'inventory_only'
);

const PHENOMENA_STANDALONE_BY_KEY = new Map<string, PhenomenaTerm>();
for (const term of PHENOMENA_STANDALONE_TERMS) {
  PHENOMENA_STANDALONE_BY_KEY.set(term.id.toLowerCase(), term);
}

export function findPhenomenaStandaloneBySlug(slug: string | undefined): PhenomenaTerm | undefined {
  if (!slug) return undefined;
  return PHENOMENA_STANDALONE_BY_KEY.get(slug.trim().toLowerCase());
}

const PHENOMENA_CATEGORY_FRAMING: Record<
  PhenomenaCategoryId,
  {
    summaryTr: string;
    summaryEn: string;
    framingTr: string;
    framingEn: string;
  }
> = {
  'self-consciousness': {
    summaryTr:
      'Bu kavram, Benlik ve Bilinç ekseninde minimal benlik hissi, bedensel aidiyet ve özne-dünya sınırlarına ilişkin fenomenolojik tanımlamaları inceler.',
    summaryEn:
      'This entry examines a descriptive phenomenon within Self and Consciousness concerning minimal self-presence, bodily ownership, and subject-world boundaries.',
    framingTr:
      'Fenomenolojik terimler tek başına resmî psikiyatrik tanı koymaz; gerçeklik değerlendirmesi, içgörü, süre ve işlevsellik klinik değerlendirmede birlikte ele alınır.',
    framingEn:
      'Phenomenological descriptors do not constitute standalone psychiatric diagnoses; reality testing, insight, course, and functional impact must be assessed clinically.'
  },
  neuropsychiatry: {
    summaryTr:
      'Bu başlık, Nöropsikiyatri alanında bağlantı kopuşu, farkındalık, yanlış tanıma veya motor-davranışsal fenomenlerin kavramsal sınırlarını özetler.',
    summaryEn:
      'This entry outlines a descriptive construct in Neuropsychiatry addressing awareness, disconnection, misidentification, or motor-behavioral release phenomena.',
    framingTr:
      'Nöropsikiyatrik fenomenlerde organik nedenler, fokal nörolojik bulgular, bilişsel profil ve eşlik eden psikiyatrik tablolar birlikte değerlendirilmelidir.',
    framingEn:
      'Clinical evaluation of neuropsychiatric phenomena requires attention to medical and neurological etiologies, focal signs, cognitive context, and safety.'
  },
  psychopharmacology: {
    summaryTr:
      'Bu kavram, Psikofarmakoloji ekseninde reseptör uyumu, ilaç kesilmesi, doz geçişleri ve farmakodinamik yanıtlarla ilişkili tanımlanan bir fenomendir.',
    summaryEn:
      'This entry addresses a descriptive phenomenon in Psychopharmacology related to receptor adaptation, discontinuation states, or pharmacodynamic response patterns.',
    framingTr:
      'İlaçla ilişkili duyumlar veya adaptasyon durumları başka tıbbi ya da psikiyatrik nedenlerle karışabilir; doz değişikliği hekim değerlendirmesi olmadan yapılmamalıdır.',
    framingEn:
      'Medication-associated experiences require differential evaluation against medical and psychiatric causes; treatment adjustments must be guided by a prescribing clinician.'
  },
  'perception-cognition': {
    summaryTr:
      'Bu başlık, Algı ve Biliş alanında zihinsel imgelem, duyusal kapılama, örüntü algısı ve anımsama süreçlerindeki sıra dışı veya dikkat çekici deneyimleri tanımlar.',
    summaryEn:
      'This entry covers a concept in Perception and Cognition involving mental imagery, sensory gating, pattern apophenia, or cross-modal perceptual experiences.',
    framingTr:
      'Olağan bilişsel varyasyonlar ve yorgunlukla ilişkili geçici deneyimler, nörolojik ya da psikotik belirtilerle otomatik olarak özdeşleştirilmemelidir.',
    framingEn:
      'Normal cognitive variation and transient fatigue-related experiences should not be equated automatically with neurological disease or psychotic pathology.'
  },
  'psychosexual-science': {
    summaryTr:
      'Bu başlık, Psikoseksüel Bilim ekseninde uyarılma düzenlenmesi, duyusal disestezi ve duygulanım kesişimlerini bilimsel ve yargılamayan bir dille çerçeveler.',
    summaryEn:
      'This entry frames a concept in Psychosexual Science involving arousal regulation, sensory experience, or affective intersections in non-judgmental clinical terms.',
    framingTr:
      'Biyopsikososyal değerlendirmede pelvik, nörolojik, endokrin, ilaç ilişkili ve ilişkisel etkenler bir arada ele alınır.',
    framingEn:
      'A biopsychosocial perspective evaluates pelvic, neurological, endocrine, medication-related, and relational factors without stigma or unsupported assumptions.'
  },
  'sleep-phenomena': {
    summaryTr:
      'Bu başlık, Uyku Fenomenleri alanında NREM/REM durum geçişleri, uyanma eylemsizliği ve gece davranışsal deneyimleri için kullanılan kavramsal bir tanımlamadır.',
    summaryEn:
      'This entry examines a Sleep Phenomena construct describing NREM/REM state transitions, sleep-inertia states, or nocturnal motor and perceptual events.',
    framingTr:
      'Uyku geçişi olayları epileptik durumlar, uyku apnesi, ilaç etkileri ve eşlik eden yaralanma riski açısından öykü ve gerektiğinde uyku incelemesiyle ayırt edilir.',
    framingEn:
      'Nocturnal state-transition phenomena require clinical history—and sleep studies when indicated—to differentiate from seizures, breathing disorders, or injury risks.'
  },
  'cultural-psychiatry': {
    summaryTr:
      'Bu kavram, Kültürel Psikiyatri ekseninde toplumsal bağlam, kültürel sıkıntı ifadeleri ve uzun süreli geri çekilme örüntülerini inceler.',
    summaryEn:
      'This entry explores a Cultural Psychiatry construct examining culturally patterned idioms of distress or prolonged social withdrawal across clinical contexts.',
    framingTr:
      'Kültürel formülasyonda sosyal bağlam, destek sistemleri, eşlik eden duygudurum/kaygı belirtileri ve işlevsellik birlikte değerlendirilir.',
    framingEn:
      'Cultural formulation considers social context, support networks, co-occurring mood or anxiety symptoms, and functional impairment rather than reducing behavior to stereotypes.'
  },
  'comparative-studies': {
    summaryTr:
      'Bu başlık, Karşılaştırmalı Çalışmalar kapsamında psikiyatrik semptomatolojide birbirine benzeyebilen fenomenlerin kavramsal ve ayırıcı sınırlarını ele alır.',
    summaryEn:
      'This entry within Comparative Studies examines conceptual and phenomenological boundaries between superficially similar clinical presentations.',
    framingTr:
      'Ayırıcı değerlendirmede içgörü, gerçeklik değerlendirmesi, süreklilik, tetikleyici bağlam ve eşlik eden sendrom örüntüleri belirleyicidir.',
    framingEn:
      'Differential clarification focuses on insight, reality testing, temporal persistence, contextual triggers, and accompanying clinical syndromes.'
  }
};

export function getPhenomenaStandaloneSummary(term: PhenomenaTerm, lang: AppLanguage): {
  summaryParagraphs: [string, string];
  framingHeading: string;
  framingBody: string;
  classificationLabel: string;
  emptyReferencesNote: string;
  references?: readonly {label:string;url:string}[];
} {
  const cat = PHENOMENA_CATEGORIES_MAP[term.categoryId];
  const framing = PHENOMENA_CATEGORY_FRAMING[term.categoryId];
  const isEn = lang === 'en';
  const subject81 = SEO81_PHENOMENA_EVIDENCE[term.id];
  if (subject81) {
    const label = isEn ? term.nameEn : term.nameTr;
    const definition = isEn ? subject81.definitionEn : subject81.definitionTr;
    const boundary = isEn ? subject81.boundaryEn : subject81.boundaryTr;
    const example = isEn ? subject81.clinicalExampleEn : subject81.clinicalExampleTr;
    const exampleLabel = isEn ? 'Illustrative example (not a diagnostic test)' : 'Örnek (tanı testi değildir)';
    return {
      summaryParagraphs: [`${label}: ${definition}`, `${boundary} ${exampleLabel}: ${example}`] as [string, string],
      framingHeading: isEn ? 'Clinical context and diagnostic boundaries' : 'Klinik bağlam ve tanısal sınırlar',
      framingBody: boundary,
      classificationLabel: isEn ? 'Source-mapped clinical concept' : 'Kaynaklı klinik kavram',
      emptyReferencesNote: isEn
        ? 'Source references mapped; formal physician review has not yet been completed.'
        : 'Bilimsel kaynaklar eşleştirilmiştir; hekim son incelemesi henüz tamamlanmamıştır.',
      references: subject81.references
    };
  }
  const aliasText = term.aliases && term.aliases.length > 0 ? term.aliases.join(', ') : '';

  const p1 = isEn
    ? `${term.nameEn} is cataloged within the Psychopedia Phenomena index under ${cat.nameEn} (${cat.subtitleEn}). ${
        aliasText ? `Commonly referenced in psychiatric and phenomenological literature alongside terms such as ${aliasText}.` : ''
      }`.trim()
    : `${term.nameTr}, Psychopedia Phenomena dizininde ${cat.nameTr} (${cat.subtitleTr}) alanı altında yer alan bir kavramdır. ${
        aliasText ? `Literatürde sıklıkla ${aliasText} ifadeleriyle birlikte anılır.` : ''
      }`.trim();

  const p2 = isEn ? framing.summaryEn : framing.summaryTr;

  return {
    summaryParagraphs: [p1, p2],
    framingHeading: isEn ? 'Phenomenological Scope & Clinical Caveat' : 'Fenomenolojik Kapsam ve Klinik Not',
    framingBody: isEn ? framing.framingEn : framing.framingTr,
    classificationLabel: isEn ? 'Descriptive Phenomenon (Non-Diagnostic Index)' : 'Tanımlayıcı Fenomen (Tanı Dışı Dizin)',
    emptyReferencesNote: isEn
      ? 'This Phenomena entry is currently under development. Dedicated primary source mapping and physician verification are pending.'
      : 'Bu Phenomena maddesi şu anda geliştirilmektedir. Özgül birincil kaynak eşleştirmesi ve hekim doğrulaması beklenmektedir.'
  };
}

export function getPhenomenaTermLabel(term: PhenomenaTerm, lang: AppLanguage): string {
  return lang === 'en' ? term.nameEn : term.nameTr;
}

export function getPhenomenaSecondaryLabel(term: PhenomenaTerm, lang: AppLanguage): string {
  return lang === 'en' ? term.nameTr : term.nameEn;
}

export function resolvePhenomenaLinkedTarget(
  term: PhenomenaTerm,
  lang: AppLanguage
): { portal: UserPortalMode; targetId: string } | null {
  if (term.publicationStatus !== 'linked_existing' || !term.linkedTarget) return null;
  return {
    portal: term.linkedTarget.portal,
    targetId: lang === 'en' ? term.linkedTarget.targetIdEn : term.linkedTarget.targetIdTr
  };
}

export function searchPhenomenaTerms(
  query: string,
  categoryId: PhenomenaCategoryId | 'ALL' = 'ALL',
  lang: AppLanguage = 'tr',
  sortDirection: 'asc' | 'desc' = 'asc'
): PhenomenaTerm[] {
  const q = normalizeSearchText(query);
  const filtered = PHENOMENA_TERMS.filter((term) => {
    if (categoryId !== 'ALL' && term.categoryId !== categoryId) return false;
    if (!q) return true;
    const haystack = normalizeSearchText(
      [term.nameEn, term.nameTr, term.id, ...(term.aliases ?? [])].join(' ')
    );
    return haystack.includes(q);
  });

  const locale = lang === 'en' ? 'en-US' : 'tr-TR';
  return [...filtered].sort((a, b) => {
    const labelA = getPhenomenaTermLabel(a, lang);
    const labelB = getPhenomenaTermLabel(b, lang);
    const cmp = labelA.localeCompare(labelB, locale, { sensitivity: 'base' });
    return sortDirection === 'asc' ? cmp : -cmp;
  });
}
