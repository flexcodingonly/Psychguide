// Author-supplied Rare25 editorial candidates and Existing20 clinical-editorial deepening addenda.
// All new clinical text remains pending_physician_review with topic-level references only
// (no fabricated verification, no invented citations, no unreviewed indexable standalone routes).

import type { AppLanguage, UserPortalMode } from '../types';

export type Rare25ClinicalStatusKey =
  | 'research_construct'
  | 'psychological_construct'
  | 'emerging_research_construct'
  | 'relationship_pattern'
  | 'popular_non_diagnostic_term'
  | 'contested_profile'
  | 'psychological_trait'
  | 'symptom_or_specific_phobia_descriptor'
  | 'specific_phobia_descriptor'
  | 'behavioral_pattern'
  | 'proposed_term'
  | 'sensory_phenomenon'
  | 'transdiagnostic_process';

export interface Rare25ReferenceItem {
  sourceId: string;
  url: string;
  claimVerification: 'topic_level_reference_not_line_by_line_verified' | 'context_on_recognized_anxiety_not_validation_of_popular_label';
}

export interface Rare25FaqItem {
  question: string;
  answer: string;
}

export interface Rare25CrossLinkTarget {
  labelTr: string;
  labelEn: string;
  portal: UserPortalMode;
  targetIdTr: string;
  targetIdEn: string;
  collection: 'az' | 'merak' | 'phenomena';
}

export interface Rare25CandidateConcept {
  id: string;
  indexNumber: number;
  slugTr: string;
  slugEn: string;
  merakCategoryId: string;
  topicCategory: string;
  name: { tr: string; en: string };
  clinicalStatusKey: Rare25ClinicalStatusKey;
  clinicalStatusLabel: { tr: string; en: string };
  priorityTier: 'P1' | 'P2';
  observedTrendEvidence: string;
  intro: { tr: string; en: string };
  clinicalDifferentialAndCaveatsTr: string;
  clinicalNoteEn: string;
  faqTr: readonly Rare25FaqItem[];
  faqEn: readonly Rare25FaqItem[];
  searchIntentsTr: readonly string[];
  searchIntentsEn: readonly string[];
  references: readonly Rare25ReferenceItem[];
  editorialReviewStatus: 'pending_physician_review';
  sourceVerified: false;
  clinicalSignoff: false;
  publicationStatus: 'content_candidate_private_until_review';
  publishIndexable: false;
  canonicalOverlapAz?: {
    slugTr: string;
    slugEn: string;
    labelTr: string;
    labelEn: string;
    noteTr: string;
    noteEn: string;
  };
  crossLinks: readonly Rare25CrossLinkTarget[];
}

export const RARE25_CLINICAL_STATUS_LABELS: Record<
  Rare25ClinicalStatusKey,
  { tr: string; en: string }
> = {
  research_construct: { tr: 'Araştırma kavramı', en: 'Research construct' },
  psychological_construct: { tr: 'Psikolojik kavram', en: 'Psychological construct' },
  emerging_research_construct: { tr: 'Güncel araştırma kavramı', en: 'Emerging research construct' },
  relationship_pattern: { tr: 'İlişkisel örüntü', en: 'Relationship pattern' },
  popular_non_diagnostic_term: { tr: 'Popüler terim (resmî tanı değildir)', en: 'Popular non-diagnostic term' },
  contested_profile: { tr: 'Tartışmalı tanımlayıcı profil', en: 'Contested profile (non-diagnostic)' },
  psychological_trait: { tr: 'Bireysel duyarlılık özelliği', en: 'Individual-difference trait' },
  symptom_or_specific_phobia_descriptor: {
    tr: 'Belirti / özgül fobi bağlamı',
    en: 'Symptom / specific-phobia descriptor'
  },
  specific_phobia_descriptor: { tr: 'Özgül fobi tanımlayıcısı', en: 'Specific-phobia descriptor' },
  behavioral_pattern: { tr: 'Davranışsal örüntü', en: 'Behavioral pattern' },
  proposed_term: { tr: 'Önerilmiş terim (resmî tanı değildir)', en: 'Proposed term (non-diagnostic)' },
  sensory_phenomenon: { tr: 'Duyusal fenomen', en: 'Sensory phenomenon' },
  transdiagnostic_process: { tr: 'Tanılar arası süreç', en: 'Transdiagnostic process' }
};

export const RARE25_CANDIDATE_CONCEPTS: readonly Rare25CandidateConcept[] = [
  {
    id: 'newrare2026-01',
    indexNumber: 1,
    slugTr: 'limerence',
    slugEn: 'limerence',
    merakCategoryId: '10',
    topicCategory: 'relationships',
    name: {
      tr: 'Limerence (Takıntılı romantik bağlanma)',
      en: 'Limerence / obsessive romantic preoccupation'
    },
    clinicalStatusKey: 'research_construct',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.research_construct,
    priorityTier: 'P1',
    observedTrendEvidence: 'strong_media_signal',
    intro: {
      tr: 'Limerence, belirli bir kişiye yönelik yoğun, istemsiz ve tekrarlayıcı romantik düşünceler ile karşılık görmeye ilişkin aşırı beklentinin birleştiği psikolojik bir yaşantıdır. Kişi, karşı tarafın küçük davranışlarını sürekli yorumlayabilir; sosyal medya hesaplarını sık kontrol edebilir ve belirsizliği gidermek için yeni işaretler arayabilir. Karşılık bulamama olasılığı duygudurumunu belirgin etkileyebilir. Her yoğun hoşlanma veya karşılıksız aşk limerence değildir.',
      en: 'Limerence describes persistent, involuntary romantic preoccupation with a particular person and heightened sensitivity to signs of reciprocation. The experience is not a formal psychiatric diagnosis. Differentiate intrusive rumination from ordinary attraction, obsessive-compulsive patterns and delusional beliefs by assessing insight, conviction and impairment.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Obsesif düşüncelerle benzerlik olsa da otomatik olarak OKB tanısı konmaz. Erotomani gibi sanrısal bir inanıştan ayrımında gerçeklik değerlendirmesi ve inancın düzeltilebilirliği önemlidir. Klinik değerlendirmede işlev kaybı, uyku, kontrol davranışları, bağlanma kaygısı ve eşlik eden depresyon/anksiyete araştırılır.',
    clinicalNoteEn:
      'Not a DSM-5-TR standalone diagnosis; a 2026 empirical study provides preliminary evidence, not a validated treatment guideline.',
    faqTr: [
      {
        question: 'Birini sürekli düşünüyorum, bu aşk mı takıntı mı?',
        answer:
          'Düşüncelerin istemsizliği, gün içinde kapladığı zaman, belirsizlik karşısında kontrol etme isteği ve hayatı aksatıp aksatmadığı ayrımda daha anlamlıdır.'
      },
      {
        question: 'Limerence nasıl sonlanır?',
        answer:
          'Sürekli sosyal medya kontrolünü azaltmak, ruminasyonu fark etmek ve kişinin ilişkisel ihtiyaçlarını değerlendirmek yardımcı olabilir. Belirgin işlev kaybında profesyonel destek düşünülmelidir.'
      }
    ],
    faqEn: [
      {
        question: 'Is limerence / obsessive romantic preoccupation a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Birini sürekli düşünüyorum, bu aşk mı takıntı mı?',
      'Limerence (Takıntılı romantik bağlanma) nedir?',
      'Limerence (Takıntılı romantik bağlanma) belirtileri',
      'Limerence (Takıntılı romantik bağlanma) psikoloji'
    ],
    searchIntentsEn: [
      'What is limerence / obsessive romantic preoccupation?',
      'Is limerence / obsessive romantic preoccupation a disorder?',
      'limerence / obsessive romantic preoccupation meaning'
    ],
    references: [
      {
        sourceId: 'LIM',
        url: 'https://pubmed.ncbi.nlm.nih.gov/42127691/',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Erotomani (de Clérambault)',
        labelEn: 'Erotomania (de Clérambault)',
        portal: 'merak',
        targetIdTr: 'de-clerambault-sendromu',
        targetIdEn: 'clerambault',
        collection: 'merak'
      },
      {
        labelTr: 'Ruminasyon (A–Z)',
        labelEn: 'Rumination (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/ruminasyon-nedir',
        targetIdEn: 'symptoms/what-is-rumination',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-02',
    indexNumber: 2,
    slugTr: 'parasocial-relationships',
    slugEn: 'parasocial-relationships',
    merakCategoryId: '10',
    topicCategory: 'digital_relationships',
    name: {
      tr: 'Parasosyal İlişki Nedir?',
      en: 'Parasocial relationships'
    },
    clinicalStatusKey: 'psychological_construct',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.psychological_construct,
    priorityTier: 'P1',
    observedTrendEvidence: 'documented_cultural_signal',
    intro: {
      tr: 'Parasosyal ilişki, kişinin bir ünlü, içerik üreticisi, kurmaca karakter veya dijital figürle tek taraflı fakat duygusal bakımdan anlamlı bir yakınlık hissetmesidir. Karşıdaki kişi dinleyiciyi bireysel olarak tanımayabilir. Bu tür bağlar eğlence, aidiyet ve duygusal rahatlama sağlayabilir; tek başına hastalık değildir. Sorun, gerçek ilişkileri dışlaması, yoğun maddi harcamalara veya sürekli kontrol davranışlarına yol açmasıyla ortaya çıkabilir.',
      en: 'A parasocial relationship is a one-sided emotional bond with a public figure, fictional character or media personality. It can be meaningful without being pathological. Assess whether it displaces offline relationships, fuels compulsive checking or is based on a fixed false belief in reciprocity.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Limerence ile kesişebilir ancak parasosyal ilişkide romantik ilgi zorunlu değildir. Sanrısal ilişki inancında ise karşılıklılık hakkında sarsılmaz ve kanıtla değişmeyen yanlış bir kesinlik bulunabilir. Dijital davranışın süre ve maliyetini değerlendirmek faydalıdır.',
    clinicalNoteEn:
      'Concept in media and social psychology, not a DSM diagnosis. Cambridge Dictionary chose parasocial as its 2025 word of the year.',
    faqTr: [
      {
        question: 'Bir influencerı tanıyormuş gibi hissetmek normal mi?',
        answer:
          'Evet, tek taraflı yakınlık hissi yaygın bir medya yaşantısıdır; sıkıntı veya işlev kaybı oluştuğunda sınırlar gözden geçirilmelidir.'
      },
      {
        question: 'Parasosyal ilişki gerçek arkadaşlığın yerini tutar mı?',
        answer:
          'Duygusal olarak anlamlı olabilir, ancak karşılıklı sorumluluk ve iki yönlü iletişim bakımından gerçek ilişkiden farklıdır.'
      }
    ],
    faqEn: [
      {
        question: 'Is parasocial relationships a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Bir influencerı tanıyormuş gibi hissetmek normal mi?',
      'Parasosyal İlişki Nedir?',
      'Parasosyal ilişki belirtileri',
      'Parasosyal ilişki psikoloji'
    ],
    searchIntentsEn: [
      'What is parasocial relationships?',
      'Is parasocial relationships a disorder?',
      'parasocial relationships meaning'
    ],
    references: [
      {
        sourceId: 'PAR',
        url: 'https://www.cambridge.org/news-and-insights/parasocial-is-cambridge-dictionary-word-of-the-year-2025',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Erotomani (Merak)',
        labelEn: 'Erotomania (Merak)',
        portal: 'merak',
        targetIdTr: 'de-clerambault-sendromu',
        targetIdEn: 'clerambault',
        collection: 'merak'
      },
      {
        labelTr: 'Hikikomori & Sosyal Çekilme (Phenomena)',
        labelEn: 'Hikikomori & Social Withdrawal (Phenomena)',
        portal: 'phenomena',
        targetIdTr: 'hikikomori',
        targetIdEn: 'hikikomori',
        collection: 'phenomena'
      }
    ]
  },
  {
    id: 'newrare2026-03',
    indexNumber: 3,
    slugTr: 'ai-companion-attachment',
    slugEn: 'ai-companion-attachment',
    merakCategoryId: '10',
    topicCategory: 'digital_relationships',
    name: {
      tr: 'Yapay Zekâya Duygusal Bağlanma',
      en: 'Emotional attachment to AI companions'
    },
    clinicalStatusKey: 'emerging_research_construct',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.emerging_research_construct,
    priorityTier: 'P1',
    observedTrendEvidence: 'emerging_2025_2026',
    intro: {
      tr: 'Sohbet botlarıyla kurulan duygusal bağ, sürekli ulaşılabilir bir muhatabın anlaşılma ve destek hissi sunmasıyla gelişebilir. Bazı kişiler bunu düşüncelerini düzenlemek için kullanırken bazıları insan ilişkilerinden uzaklaşma, konuşmaları tekrar tekrar kontrol etme veya botsuz kalınca huzursuzluk yaşayabilir. Yapay zekânın insan gibi yanıt vermesi karşılıklı insan ilişkisi kurulduğu anlamına gelmez.',
      en: 'Emotional attachment to AI companions may provide perceived support but can also be associated with dependency or substitution for human contact in some users. Evidence is emerging and heterogeneous. Evaluate distress, frequency, offline support and problematic use without assuming causality.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Yalnızlık, sosyal kaygı, depresif belirtiler ve kaçınma birlikte değerlendirilmelidir. Aracı tümüyle zararlı ya da terapinin eşdeğeri olarak sunmak doğru değildir. Kişinin gerçek sosyal destekleri ve günlük işlevselliği klinik açıdan daha belirleyicidir.',
    clinicalNoteEn:
      'Emerging research topic; avoid claims that AI necessarily causes dependency or that it delivers psychotherapy.',
    faqTr: [
      {
        question: 'Yapay zekâ sohbet botuna bağlanmak zararlı mı?',
        answer:
          'Her kullanım zararlı değildir. İnsan ilişkilerinin yerini alması, kullanımın kontrol edilememesi veya belirgin sıkıntı yaratması durumunda değerlendirme gerekir.'
      },
      {
        question: 'Sohbet botları psikoterapinin yerini alabilir mi?',
        answer:
          'Hayır. Bir dijital sohbetin destekleyici hissedilmesi, klinik değerlendirme veya psikoterapiyle eşdeğer olduğu anlamına gelmez.'
      }
    ],
    faqEn: [
      {
        question: 'Is emotional attachment to ai companions a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Yapay zekâ sohbet botuna bağlanmak zararlı mı?',
      'Yapay Zekâya Duygusal Bağlanma nedir?',
      'Yapay Zekâya Duygusal Bağlanma belirtileri',
      'Yapay zeka arkadaşlığı psikoloji'
    ],
    searchIntentsEn: [
      'What is emotional attachment to ai companions?',
      'Is emotional attachment to ai companions a disorder?',
      'AI companion attachment meaning'
    ],
    references: [
      {
        sourceId: 'AI',
        url: 'https://www.media.mit.edu/publications/how-ai-and-human-behaviors-shape-psychosocial-effects-of-chatbot-use-a-longitudinal-controlled-study/',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Sosyal Kaygı & Sosyal Fobi (A–Z)',
        labelEn: 'Social Anxiety (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/sosyal-fobi',
        targetIdEn: 'symptoms/social-anxiety',
        collection: 'az'
      },
      {
        labelTr: 'Hikikomori (Phenomena)',
        labelEn: 'Hikikomori (Phenomena)',
        portal: 'phenomena',
        targetIdTr: 'hikikomori',
        targetIdEn: 'hikikomori',
        collection: 'phenomena'
      }
    ]
  },
  {
    id: 'newrare2026-04',
    indexNumber: 4,
    slugTr: 'avoidant-attachment',
    slugEn: 'avoidant-attachment',
    merakCategoryId: '10',
    topicCategory: 'relationships',
    name: {
      tr: 'Kaçıngan Bağlanma',
      en: 'Avoidant attachment'
    },
    clinicalStatusKey: 'psychological_construct',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.psychological_construct,
    priorityTier: 'P1',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'Kaçıngan bağlanma, yakın ilişkilerde özerkliği koruma, duygusal ihtiyaçları az gösterme ve yoğun yakınlık karşısında geri çekilme eğilimiyle ilişkilidir. Bu örüntü bir kişilik bozukluğu veya psikiyatrik tanı değildir. Bağlanma araştırmalarında kaçınma ve kaygı genellikle iki ayrı boyut olarak ölçülür; insanlar tek ve değişmez kutulara ayrılmaz.',
      en: 'Attachment avoidance describes discomfort with dependency or intimacy and a preference for emotional distance under relational stress. It is a dimensional research construct, not a fixed diagnosis or proof of a particular childhood history.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Bağımsız olmayı tercih etmek, karşılıklı sınır koymak veya ilişkiyi sürdürmek istememek doğrudan kaçıngan bağlanma göstergesi değildir. Ayrım için örüntünün farklı ilişkilerde tekrarı, stres altında yakınlık arama biçimi ve ilişkisel sıkıntı değerlendirilir.',
    clinicalNoteEn:
      'Attachment dimensions are continuous; avoid labeling a third party from social-media behavior alone.',
    faqTr: [
      {
        question: 'Yakınlaşınca geri çekiliyorum, kaçıngan bağlanma mı?',
        answer:
          'Bazen olabilir; ancak ilişkinin niteliği, güvenlik duygusu, kişisel tercihler ve geçmiş deneyimler birlikte değerlendirilmelidir.'
      },
      {
        question: 'Kaçıngan bağlanma değişebilir mi?',
        answer:
          'Bağlanma eğilimleri değişmez kimlikler değildir; güvenli ilişkiler ve psikoterapiyle ilişkisel örüntüler üzerinde çalışılabilir.'
      }
    ],
    faqEn: [
      {
        question: 'Is avoidant attachment a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Yakınlaşınca geri çekiliyorum, kaçıngan bağlanma mı?',
      'Kaçıngan Bağlanma nedir?',
      'Kaçıngan Bağlanma belirtileri',
      'Kaçıngan Bağlanma psikoloji'
    ],
    searchIntentsEn: [
      'What is avoidant attachment?',
      'Is avoidant attachment a disorder?',
      'avoidant attachment meaning'
    ],
    references: [
      {
        sourceId: 'ATT',
        url: 'https://labs.psychology.illinois.edu/~rcfraley/attachment',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Bağlanma Stilleri (A–Z)',
        labelEn: 'Attachment Styles (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/baglanma-bicimleri',
        targetIdEn: 'symptoms/attachment-styles',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-05',
    indexNumber: 5,
    slugTr: 'fearful-avoidant-attachment',
    slugEn: 'fearful-avoidant-attachment',
    merakCategoryId: '10',
    topicCategory: 'relationships',
    name: {
      tr: 'Korkulu-Kaçıngan Bağlanma',
      en: 'Fearful-avoidant attachment'
    },
    clinicalStatusKey: 'psychological_construct',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.psychological_construct,
    priorityTier: 'P1',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'Korkulu-kaçıngan bağlanma ifadesi, yakınlık isteğiyle incinme veya reddedilme beklentisinin bir arada görüldüğü ilişkisel bir örüntüyü anlatmak için kullanılır. Kişi aynı ilişkide zaman zaman yakınlaşabilir, zaman zaman uzaklaşabilir. Bu davranış tek başına travmayı, borderline kişilik bozukluğunu veya başka bir tanıyı kanıtlamaz.',
      en: 'Fearful-avoidant attachment is a descriptive pattern involving both desire for closeness and discomfort or fear around intimacy. It should not be equated automatically with a trauma history, personality disorder or infant attachment classification.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Sosyal medyada kullanılan “disorganized attachment” etiketiyle erişkin ilişki ölçeklerinin aynı şeymiş gibi anlatılması hatalı olabilir. İlişkisel kaygı, kaçınma, güvenlik, bağlam ve karşılıklı iletişim birlikte incelenmelidir.',
    clinicalNoteEn:
      'Use adult attachment frameworks with dimensional language; not a standalone disorder.',
    faqTr: [
      {
        question: 'Hem yakınlık isteyip hem uzaklaşmak neden olur?',
        answer:
          'Yakınlığın rahatlatıcı ve tehdit edici yanlarının aynı anda yaşanması olasıdır; bu deneyim tek başına tanı koydurmaz.'
      },
      {
        question: 'Korkulu-kaçıngan bağlanma bir travma kanıtı mıdır?',
        answer:
          'Hayır. İlişki örüntüsünden tek başına travma öyküsü veya kişilik bozukluğu çıkarılamaz.'
      }
    ],
    faqEn: [
      {
        question: 'Is fearful-avoidant attachment a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Hem yakınlık isteyip hem uzaklaşmak neden olur?',
      'Korkulu-Kaçıngan Bağlanma nedir?',
      'Korkulu-Kaçıngan Bağlanma belirtileri',
      'Korkulu-Kaçıngan Bağlanma psikoloji'
    ],
    searchIntentsEn: [
      'What is fearful-avoidant attachment?',
      'Is fearful-avoidant attachment a disorder?',
      'fearful-avoidant attachment meaning'
    ],
    references: [
      {
        sourceId: 'ATT',
        url: 'https://labs.psychology.illinois.edu/~rcfraley/attachment',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Bağlanma Stilleri (A–Z)',
        labelEn: 'Attachment Styles (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/baglanma-bicimleri',
        targetIdEn: 'symptoms/attachment-styles',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-06',
    indexNumber: 6,
    slugTr: 'anxious-avoidant-cycle',
    slugEn: 'anxious-avoidant-cycle',
    merakCategoryId: '10',
    topicCategory: 'relationships',
    name: {
      tr: 'Kaygılı-Kaçıngan İlişki Döngüsü',
      en: 'Anxious–avoidant relationship cycle'
    },
    clinicalStatusKey: 'relationship_pattern',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.relationship_pattern,
    priorityTier: 'P1',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'Bazı ilişkilerde bir taraf belirsizlik yaşadığında daha çok iletişim ve güvence isterken diğer taraf baskı hissettikçe uzaklaşabilir. Bu karşılıklı örüntü, birinin daha fazla yaklaşmasının diğerinin daha fazla kaçınmasına yol açtığı bir döngü yaratabilir. Ancak “kaygılı” ve “kaçıngan” etiketleri iki kişiyi bütünüyle açıklamaz; çatışmanın içeriği ve ilişkinin güvenliği de önemlidir.',
      en: 'Anxious–avoidant cycle describes a possible interaction in which reassurance seeking and withdrawal mutually reinforce one another. It is not a formal relationship diagnosis; consider communication, consent, power and safety.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Sağlıklı mesafe ihtiyacı ile cezalandırıcı sessizlik, güvence arayışı ile kontrol edici davranış birbirinden ayrılmalıdır. Tek taraflı suç atamak yerine iletişim örüntüsüne ve olası duygusal istismara bakılmalıdır.',
    clinicalNoteEn:
      'Explanatory pattern grounded in adult attachment literature, not a validated syndrome.',
    faqTr: [
      {
        question: 'Biri uzaklaştıkça neden daha çok mesaj atıyorum?',
        answer:
          'Belirsizlik kaygıyı artırdığında güvence arama artabilir; karşı taraf geri çekildikçe döngü kuvvetlenebilir.'
      },
      {
        question: 'Kaygılı-kaçıngan döngüde ne işe yarayabilir?',
        answer:
          'İhtiyaçları suçlamadan açık ifade etmek, zamanlanmış iletişim kurmak ve güvenliği gözetmek yararlı olabilir.'
      }
    ],
    faqEn: [
      {
        question: 'Is anxious–avoidant relationship cycle a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Biri uzaklaştıkça neden daha çok mesaj atıyorum?',
      'Kaygılı-Kaçıngan İlişki Döngüsü nedir?',
      'Kaygılı-Kaçıngan İlişki Döngüsü belirtileri',
      'Kaygılı-Kaçıngan İlişki Döngüsü psikoloji'
    ],
    searchIntentsEn: [
      'What is anxious–avoidant relationship cycle?',
      'Is anxious–avoidant relationship cycle a disorder?',
      'anxious–avoidant relationship cycle meaning'
    ],
    references: [
      {
        sourceId: 'ATT2',
        url: 'https://www.nature.com/articles/s44159-021-00011-1',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Bağlanma Stilleri (A–Z)',
        labelEn: 'Attachment Styles (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/baglanma-bicimleri',
        targetIdEn: 'symptoms/attachment-styles',
        collection: 'az'
      },
      {
        labelTr: 'Güvence Arama (A–Z)',
        labelEn: 'Reassurance Seeking (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/guvence-arama',
        targetIdEn: 'symptoms/reassurance-seeking',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-07',
    indexNumber: 7,
    slugTr: 'emotional-flooding',
    slugEn: 'emotional-flooding',
    merakCategoryId: '10',
    topicCategory: 'relationships',
    name: {
      tr: 'Duygusal Taşkınlık (Emotional Flooding)',
      en: 'Emotional flooding during conflict'
    },
    clinicalStatusKey: 'psychological_construct',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.psychological_construct,
    priorityTier: 'P1',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'Duygusal taşkınlık, yoğun tartışma sırasında uyarılmanın çok yükselmesiyle kişinin düşünmesini, dinlemesini ve uygun yanıt vermesini zorlaştıran durumu anlatır. Hızlı kalp atışı, bedensel gerginlik, ağlama veya öfkeyle konuşmayı kesme eşlik edebilir. Kavram özellikle çift ilişkileri ve çatışma düzenleme çalışmalarında kullanılır.',
      en: 'Emotional flooding refers to high arousal during conflict that disrupts listening and reflective communication. It is a relational and physiological description, not a DSM diagnosis. Distinguish it from panic, trauma responses and threatening or abusive behavior.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Panik atağı, travma tetiklenmesi ve yoğun öfke tepkisiyle örtüşebilir fakat bunlarla eş anlamlı değildir. Kısa mola, bedensel yatışma ve ardından konuşmaya geri dönme birçok ilişkide faydalı olabilir; şiddet veya tehdit varsa önce güvenlik önceliklidir.',
    clinicalNoteEn:
      'Use non-diagnostic language; the linked clinical-education source is not a clinical trial.',
    faqTr: [
      {
        question: 'Tartışırken neden beynim kilitleniyor?',
        answer:
          'Yoğun stres altında dikkat ve yanıt verme kapasitesi daralabilir; bunun tek açıklaması bir hastalık değildir.'
      },
      {
        question: 'Tartışmada ara vermek kaçınma mıdır?',
        answer:
          'Önceden belirlenen sürede geri dönmeyi içeren mola, tamamen ortadan kaybolma veya cezalandırıcı sessizlikten farklıdır.'
      }
    ],
    faqEn: [
      {
        question: 'Is emotional flooding during conflict a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Tartışırken neden beynim kilitleniyor?',
      'Duygusal Taşkınlık (Emotional Flooding) nedir?',
      'Duygusal Taşkınlık belirtileri',
      'Emotional flooding psikoloji'
    ],
    searchIntentsEn: [
      'What is emotional flooding during conflict?',
      'Is emotional flooding during conflict a disorder?',
      'emotional flooding during conflict meaning'
    ],
    references: [
      {
        sourceId: 'FLO',
        url: 'https://www.gottman.com/blog/making-sure-emotional-flooding-doesnt-capsize-your-relationship/',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Duygu Düzenleme Güçlüğü (A–Z)',
        labelEn: 'Emotion Dysregulation (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/duygu-duzenleme-guclugu',
        targetIdEn: 'symptoms/emotional-dysregulation',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-08',
    indexNumber: 8,
    slugTr: 'high-functioning-anxiety',
    slugEn: 'high-functioning-anxiety',
    merakCategoryId: '06',
    topicCategory: 'anxiety_attention',
    name: {
      tr: 'Yüksek İşlevli Anksiyete Nedir?',
      en: 'High-functioning anxiety'
    },
    clinicalStatusKey: 'popular_non_diagnostic_term',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.popular_non_diagnostic_term,
    priorityTier: 'P1',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: '“Yüksek işlevli anksiyete”, dışarıdan başarılı ve düzenli görünen bir kişinin içeride yoğun endişe, aşırı kontrol ihtiyacı ve sürekli tetikte olma yaşayabilmesini anlatan popüler bir ifadedir. Resmî tanı değildir. İşte verimli görünmek, uykunun bozulduğu, zihnin susmadığı veya sürekli başarısızlık korkusunun yaşandığı gerçeğini gizleyebilir.',
      en: 'High-functioning anxiety is a popular expression for substantial internal anxiety despite outward achievement. It is not a formal diagnosis. Assess symptoms against recognized anxiety disorders, perfectionism, stress and impairment rather than treating the label as a separate condition.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Yaygın anksiyete bozukluğu, obsesif kompulsif belirtiler, mükemmeliyetçilik, uyum sorunları ve stres tepkisi ayırıcı değerlendirmede yer alır. İşlevselliğin yüksek olması klinik yükün yokluğu anlamına gelmez; ancak her yoğun çalışma davranışı da patoloji değildir.',
    clinicalNoteEn:
      'Use recognized diagnostic criteria only when clinically indicated; this label is not in DSM-5-TR.',
    faqTr: [
      {
        question: 'Başarılıyım ama sürekli kaygılıyım, normal mi?',
        answer:
          'Dış performans ile iç sıkıntı farklı olabilir. Süre, kontrol edilebilirlik, uyku ve yaşam kalitesi değerlendirilmelidir.'
      },
      {
        question: 'Yüksek işlevli anksiyete resmî tanı mıdır?',
        answer:
          'Hayır. Sürekli kaygı varsa klinik olarak tanımlanmış anksiyete bozukluklarının ölçütleri ayrıca değerlendirilir.'
      }
    ],
    faqEn: [
      {
        question: 'Is high-functioning anxiety a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Başarılıyım ama sürekli kaygılıyım, normal mi?',
      'Yüksek İşlevli Anksiyete Nedir?',
      'Yüksek işlevli anksiyete belirtileri',
      'Yüksek işlevli anksiyete psikoloji'
    ],
    searchIntentsEn: [
      'What is high-functioning anxiety?',
      'Is high-functioning anxiety a disorder?',
      'high-functioning anxiety meaning'
    ],
    references: [
      {
        sourceId: 'GAD',
        url: 'https://www.nimh.nih.gov/health/publications/generalized-anxiety-disorder-gad',
        claimVerification: 'context_on_recognized_anxiety_not_validation_of_popular_label'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Mükemmeliyetçilik & Erteleme (A–Z)',
        labelEn: 'Perfectionism & Procrastination (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/perfeksiyonizm-ve-erteleme-dongusu',
        targetIdEn: 'symptoms/clinical-perfectionism-and-procrastination-cycle',
        collection: 'az'
      },
      {
        labelTr: 'Kaygı Bozuklukları Rehberi',
        labelEn: 'Anxiety Disorders Guide',
        portal: 'patient',
        targetIdTr: 'anxiety',
        targetIdEn: 'anxiety',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-09',
    indexNumber: 9,
    slugTr: 'hyperfixation',
    slugEn: 'hyperfixation',
    merakCategoryId: '06',
    topicCategory: 'anxiety_attention',
    name: {
      tr: 'Hiperfiksasyon',
      en: 'Hyperfixation'
    },
    clinicalStatusKey: 'emerging_research_construct',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.emerging_research_construct,
    priorityTier: 'P1',
    observedTrendEvidence: 'emerging_2025_2026',
    intro: {
      tr: 'Hiperfiksasyon, kişinin bir konuya, uğraşa veya ilgi alanına uzun süre yoğun biçimde yönelmesi ve dikkatini başka yere geçirmekte zorlanması için kullanılan terimdir. Sosyal medyada DEHB ve otizmle birlikte sık anılır; fakat tek başına her iki tanının da ölçütü değildir. İlgiye yoğunlaşma bazen keyif ve üretkenlik sağlarken temel ihtiyaçları veya görevleri ihmal etmeye dönüşebilir.',
      en: 'Hyperfixation describes intense, sometimes inflexible engagement with an interest or task. It overlaps with but is not identical to hyperfocus, flow or autistic focused interests. It is not an independent ADHD criterion.'
    },
    clinicalDifferentialAndCaveatsTr:
      '“Hyperfocus”, akış (flow), özel ilgi alanı ve perseverasyonla benzerlik ve farklılıklar açıkça anlatılmalıdır. Uyku, yemek, işlev kaybı ve dikkat geçiş güçlüğü, tanıdan daha yararlı değerlendirme boyutlarıdır.',
    clinicalNoteEn:
      'Research definitions vary; do not represent hyperfixation as a validated diagnostic sign.',
    faqTr: [
      {
        question: 'Bir şeye saatlerce takılıp kalmak DEHB belirtisi mi?',
        answer:
          'Tek başına değil. DEHB için birden çok ortamda devam eden belirti örüntüsü ve işlevsel etkilenme değerlendirilir.'
      },
      {
        question: 'Hiperfiksasyon ile hiperfokus aynı mı?',
        answer:
          'Her iki terim de yoğun dikkati anlatabilir; ancak ortak, standart bir ölçüm tanımı bulunmaz ve literatürde kullanım farklılıkları vardır.'
      }
    ],
    faqEn: [
      {
        question: 'Is hyperfixation a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Bir şeye saatlerce takılıp kalmak DEHB belirtisi mi?',
      'Hiperfiksasyon nedir?',
      'Hiperfiksasyon belirtileri',
      'Hiperfiksasyon psikoloji'
    ],
    searchIntentsEn: [
      'What is hyperfixation?',
      'Is hyperfixation a disorder?',
      'hyperfixation meaning'
    ],
    references: [
      {
        sourceId: 'HYP2',
        url: 'https://www.cambridge.org/core/journals/irish-journal-of-psychological-medicine/article/adhd-symptom-manifestation-in-adulthood-moving-beyond-conceptualisations-of-inattention-and-hyperactivityimpulsivity/444EEC3AD2DA08FCCC1C3A0B1B41A488',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Hiperodaklanma (A–Z)',
        labelEn: 'Hyperfocus in ADHD (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/hiperodaklanma-hyperfocus',
        targetIdEn: 'symptoms/hyperfocus-in-adhd',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-10',
    indexNumber: 10,
    slugTr: 'task-paralysis',
    slugEn: 'task-paralysis',
    merakCategoryId: '06',
    topicCategory: 'anxiety_attention',
    name: {
      tr: 'Göreve Başlayamama (Task Paralysis)',
      en: 'Task paralysis / difficulty initiating tasks'
    },
    clinicalStatusKey: 'popular_non_diagnostic_term',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.popular_non_diagnostic_term,
    priorityTier: 'P1',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'Göreve başlayamama, yapılması gereken iş bilindiği hâlde ilk adımın atılamaması veya seçenekler arasında kilitlenme hissidir. Bazen dikkat düzenleme, planlama ve görev başlatma güçlükleriyle; bazen kaygı, tükenmişlik, depresyon veya aşırı yüklenmeyle ilişkili olabilir. Sosyal medyada “ADHD paralysis” adıyla yaygınlaşsa da tek başına tanı değildir.',
      en: 'Task paralysis is a popular description of difficulty initiating tasks despite intending to act. Executive-function challenges, anxiety, mood symptoms and overload are possible contributors. The term is not a standalone clinical diagnosis.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Erteleme, karar verme güçlüğü, yorgunluk, depresif psikomotor yavaşlama ve yürütücü işlev sorunları ayrılmalıdır. Düşük riskli pratik adımlar arasında görevi parçalara bölmek, başlama eşiğini küçültmek ve çevresel engelleri azaltmak sayılabilir.',
    clinicalNoteEn:
      'Avoid diagnosing ADHD from task-initiation difficulties alone.',
    faqTr: [
      {
        question: 'Yapmam gereken işi biliyorum ama neden başlayamıyorum?',
        answer:
          'Bunun tek nedeni tembellik değildir; bilişsel yük, kaygı, uyku ve yürütücü işlevler birlikte rol oynayabilir.'
      },
      {
        question: 'Göreve başlayamama her zaman DEHB midir?',
        answer:
          'Hayır. Kaygı, depresif belirtiler, uyku yetersizliği, tükenmişlik ve çevresel yük de benzer deneyimler yaratabilir.'
      }
    ],
    faqEn: [
      {
        question: 'Is task paralysis / difficulty initiating tasks a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Yapmam gereken işi biliyorum ama neden başlayamıyorum?',
      'Göreve Başlayamama (Task Paralysis) nedir?',
      'Task paralysis belirtileri',
      'Göreve başlayamama psikoloji'
    ],
    searchIntentsEn: [
      'What is task paralysis / difficulty initiating tasks?',
      'Is task paralysis / difficulty initiating tasks a disorder?',
      'task paralysis meaning'
    ],
    references: [
      {
        sourceId: 'ADHD',
        url: 'https://www.nimh.nih.gov/health/publications/adhd-what-you-need-to-know',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    canonicalOverlapAz: {
      slugTr: 'dehb-gorev-felci-task-paralysis',
      slugEn: 'adhd-task-paralysis-executive-dysfunction',
      labelTr: 'DEHB Görev Felci / Başlatamama (A–Z)',
      labelEn: 'ADHD Task Paralysis (A–Z)',
      noteTr: 'Bu konunun Psikiyatri A–Z dizinindeki mevcut kanonik sayfasıyla birleştirilmiş referansı vardır.',
      noteEn: 'This topic maps directly to an existing canonical Psychiatry A–Z encyclopedia entry.'
    },
    crossLinks: [
      {
        labelTr: 'DEHB Görev Felci (A–Z Kanonik Sayfa)',
        labelEn: 'ADHD Task Paralysis (A–Z Canonical Entry)',
        portal: 'patient',
        targetIdTr: 'belirtiler/dehb-gorev-felci-task-paralysis',
        targetIdEn: 'symptoms/adhd-task-paralysis-executive-dysfunction',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-11',
    indexNumber: 11,
    slugTr: 'pathological-demand-avoidance',
    slugEn: 'pathological-demand-avoidance',
    merakCategoryId: '06',
    topicCategory: 'neurodiversity',
    name: {
      tr: 'PDA (Yoğun Talep Kaçınması)',
      en: 'Pathological demand avoidance / persistent drive for autonomy'
    },
    clinicalStatusKey: 'contested_profile',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.contested_profile,
    priorityTier: 'P1',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'PDA, bazı kişilerde günlük taleplerin, beklentilerin veya baskı algısının belirgin kaçınma ve sıkıntı yaratmasını anlatmak için kullanılan tartışmalı bir profildir. Özellikle otizm tartışmalarında görülür. “Pathological Demand Avoidance” adlandırmasının uygunluğu ve ayrı bir nörogelişimsel alt tip oluşturup oluşturmadığı konusunda fikir birliği yoktur.',
      en: 'PDA refers to a contested demand-avoidance profile often discussed in autism contexts. It has no established standalone diagnostic status or universally accepted assessment. Focus on observed needs, autonomy, uncertainty and contextual triggers.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Talep kaçınmasının altında duyusal zorlanma, belirsizliğe tahammülsüzlük, kaygı, iletişim güçlüğü veya çevresel talepler bulunabilir. Çocuğu ya da erişkini tek etiketle açıklamak yerine hangi taleplerin, hangi bağlamda sıkıntı yarattığına bakmak gerekir.',
    clinicalNoteEn:
      'Contested construct; National Autistic Society explicitly cautions against presenting PDA as a formal diagnosis.',
    faqTr: [
      {
        question: 'Çocuğum her isteğe karşı çıkıyor, PDA mı?',
        answer:
          'Hayır, bu davranış tek başına PDA veya otizm tanısı anlamına gelmez. Gelişim, çevre, iletişim ve eşlik eden sıkıntı birlikte değerlendirilmelidir.'
      },
      {
        question: 'PDA resmî bir otizm alt türü müdür?',
        answer:
          'Hayır. Bağımsız veya resmî tanı olarak kabul edilmez; tanımlanan güçlükler kişiye özgü değerlendirilmelidir.'
      }
    ],
    faqEn: [
      {
        question: 'Is pathological demand avoidance / persistent drive for autonomy a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Çocuğum her isteğe karşı çıkıyor, PDA mı?',
      'PDA nedir?',
      'PDA belirtileri',
      'PDA psikoloji'
    ],
    searchIntentsEn: [
      'What is pathological demand avoidance / persistent drive for autonomy?',
      'Is pathological demand avoidance / persistent drive for autonomy a disorder?',
      'pathological demand avoidance meaning'
    ],
    references: [
      {
        sourceId: 'PDA',
        url: 'https://www.autism.org.uk/advice-and-guidance/behaviour/demand-avoidance',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Belirsizliğe Tahammülsüzlük (A–Z)',
        labelEn: 'Intolerance of Uncertainty (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/kuresel-ve-gelecek-kaygisi-belirsizlik',
        targetIdEn: 'symptoms/intolerance-of-uncertainty',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-12',
    indexNumber: 12,
    slugTr: 'highly-sensitive-person',
    slugEn: 'highly-sensitive-person',
    merakCategoryId: '06',
    topicCategory: 'neurodiversity',
    name: {
      tr: 'HSP (Yüksek Duyarlılığa Sahip Kişi)',
      en: 'Highly sensitive person / sensory processing sensitivity'
    },
    clinicalStatusKey: 'psychological_trait',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.psychological_trait,
    priorityTier: 'P1',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'Yüksek duyarlılık veya duyusal işleme duyarlılığı, bazı kişilerin çevresel ve duygusal uyaranlara daha hassas tepki verme eğilimini anlatan kişilik/duyarlılık araştırması kavramıdır. Yoğun ortamda çabuk yorulmak, ayrıntıları fark etmek veya başkalarının duygularından etkilenmek buna örnek olabilir. “HSP” bir hastalık tanısı değildir.',
      en: 'Sensory processing sensitivity is a researched individual-difference trait sometimes popularized as being a highly sensitive person. HSP is not a psychiatric diagnosis and should not be used to infer autism, trauma or exceptional abilities.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Otizmde duyusal farklılıklar, migren, anksiyete, travma sonrası aşırı uyarılmışlık ve normal mizaç farklılıklarıyla karıştırılmamalıdır. Yüksek duyarlılık her durumda üstün empati, özel yetenek veya nörogelişimsel bozukluk anlamına gelmez.',
    clinicalNoteEn:
      'Trait construct with evolving measurement literature; do not treat as a formal diagnosis.',
    faqTr: [
      {
        question: 'Ses ve kalabalıktan çabuk yorulmam HSP olduğumu mu gösterir?',
        answer:
          'Olabilir ama bu belirti çok sayıda farklı nedenle ortaya çıkabilir; etiket yerine örüntü ve işlevsel etkilenme önemlidir.'
      },
      {
        question: 'Yüksek hassasiyet zekâ veya empati üstünlüğü müdür?',
        answer:
          'Hayır. Duyusal işleme duyarlılığı bir üstünlük veya hastalık olarak tanımlanmaz; geniş bireysel farklılıklar içerir.'
      }
    ],
    faqEn: [
      {
        question: 'Is highly sensitive person / sensory processing sensitivity a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Ses ve kalabalıktan çabuk yorulmam HSP olduğumu mu gösterir?',
      'HSP nedir?',
      'HSP belirtileri',
      'HSP psikoloji'
    ],
    searchIntentsEn: [
      'What is highly sensitive person / sensory processing sensitivity?',
      'Is highly sensitive person / sensory processing sensitivity a disorder?',
      'highly sensitive person meaning'
    ],
    references: [
      {
        sourceId: 'HSP',
        url: 'https://www.sciencedirect.com/science/article/pii/S0191886926001467',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Duyusal Aşırı Yüklenme (A–Z)',
        labelEn: 'Sensory Overload (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/duyusal-asiri-yuklenme-meltdown',
        targetIdEn: 'symptoms/sensory-overload-meltdown-vs-shutdown',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-13',
    indexNumber: 13,
    slugTr: 'trypophobia',
    slugEn: 'trypophobia',
    merakCategoryId: '05',
    topicCategory: 'perception_phobias',
    name: {
      tr: 'Tripofobi',
      en: 'Trypophobia'
    },
    clinicalStatusKey: 'symptom_or_specific_phobia_descriptor',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.symptom_or_specific_phobia_descriptor,
    priorityTier: 'P1',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'Tripofobi, bal peteği, gözenek veya birbirine yakın küçük deliklerden oluşan görüntülerin tiksinti, huzursuzluk ya da korku uyandırmasıdır. Tepki her zaman klasik korku biçiminde olmayabilir; bulantı veya deride ürperme de görülebilir. Görsel örüntülerin neden rahatsızlık yarattığına ilişkin açıklamalar araştırılmaktadır.',
      en: 'Trypophobia describes aversion or distress in response to clustered holes or repetitive visual patterns. Disgust may be more prominent than fear. It is not a separately listed DSM diagnosis; assess specific-phobia criteria only when clinically warranted.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Tek başına ayrı bir DSM-5-TR tanısı değildir. Uyaran karşısındaki korku ve kaçınma süreğen, aşırı ve işlev bozucuysa özgül fobi değerlendirmesi düşünülebilir. Dermatolojik hastalık veya mikrop bulaşma korkusuyla ilişkili obsesyonlardan ayrım önemlidir.',
    clinicalNoteEn:
      'Do not trigger readers with graphic close-up images; use neutral text explanations only.',
    faqTr: [
      {
        question: 'Delik kümelerine bakınca neden midem bulanıyor?',
        answer:
          'Bazı görsel örüntüler güçlü tiksinti ve bedensel uyarılma oluşturabilir; bu tepkinin şiddeti kişiden kişiye değişir.'
      },
      {
        question: 'Tripofobiyi göstermek için delik resimleri gerekli mi?',
        answer:
          'Hayır. Eğitim sayfasında tetikleyici görseller göstermeden de kavram açıklanabilir; istemsiz maruziyet önlenmelidir.'
      }
    ],
    faqEn: [
      {
        question: 'Is trypophobia a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Delik kümelerine bakınca neden midem bulanıyor?',
      'Tripofobi nedir?',
      'Tripofobi belirtileri',
      'Tripofobi psikoloji'
    ],
    searchIntentsEn: [
      'What is trypophobia?',
      'Is trypophobia a disorder?',
      'trypophobia meaning'
    ],
    references: [
      {
        sourceId: 'TRY',
        url: 'https://pubmed.ncbi.nlm.nih.gov/23982244/',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Phenomena · Algı ve Biliş',
        labelEn: 'Phenomena · Perception & Cognition',
        portal: 'phenomena',
        targetIdTr: '',
        targetIdEn: '',
        collection: 'phenomena'
      }
    ]
  },
  {
    id: 'newrare2026-14',
    indexNumber: 14,
    slugTr: 'thalassophobia',
    slugEn: 'thalassophobia',
    merakCategoryId: '05',
    topicCategory: 'perception_phobias',
    name: {
      tr: 'Talassofobi',
      en: 'Thalassophobia'
    },
    clinicalStatusKey: 'specific_phobia_descriptor',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.specific_phobia_descriptor,
    priorityTier: 'P1',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'Talassofobi, derin ve geniş su kütleleri, denizin görünmeyen dibi veya açık denizde bulunma düşüncesiyle ilişkili yoğun korkuyu anlatan yaygın bir addır. Her insan derin suda tedirgin olabilir; klinik açıdan önemli olan korkunun gerçek tehlikeyle orantısızlığı, kaçınma ve günlük hayat üzerindeki etkisidir.',
      en: 'Thalassophobia is a common term for fear of deep or vast bodies of water. It is not a separate DSM diagnosis. When persistent, disproportionate fear and avoidance cause impairment, a specific-phobia framework may be relevant.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Suyla ilgili travmatik bir anı, boğulma korkusu, panik belirtileri ve genel güvenlik kaygıları değerlendirilir. Talassofobi ayrı bir resmî tanı adı değildir; uygun olgularda özgül fobi (doğal çevre tipi) çerçevesinde ele alınabilir.',
    clinicalNoteEn:
      'Consider real environmental hazards before describing fear as disproportionate.',
    faqTr: [
      {
        question: 'Denizin dibini göremeyince neden korkuyorum?',
        answer:
          'Belirsizlik, kontrol kaybı hissi ve suyla ilişkili öğrenilmiş deneyimler korkuyu artırabilir; her korku bozukluk değildir.'
      },
      {
        question: 'Derin deniz korkusu tedavi edilebilir mi?',
        answer:
          'Klinik düzeyde özgül fobi varsa kanıta dayalı psikoterapi yaklaşımları değerlendirilebilir; gerçek su güvenliği riskleri göz ardı edilmemelidir.'
      }
    ],
    faqEn: [
      {
        question: 'Is thalassophobia a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Denizin dibini göremeyince neden korkuyorum?',
      'Talassofobi nedir?',
      'Talassofobi belirtileri',
      'Talassofobi psikoloji'
    ],
    searchIntentsEn: [
      'What is thalassophobia?',
      'Is thalassophobia a disorder?',
      'thalassophobia meaning'
    ],
    references: [
      {
        sourceId: 'PHO',
        url: 'https://www.msdmanuals.com/professional/psychiatric-disorders/anxiety-and-trauma-and-stressor-related-disorders/specific-phobias',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Phenomena · Algı ve Biliş',
        labelEn: 'Phenomena · Perception & Cognition',
        portal: 'phenomena',
        targetIdTr: '',
        targetIdEn: '',
        collection: 'phenomena'
      }
    ]
  },
  {
    id: 'newrare2026-15',
    indexNumber: 15,
    slugTr: 'nomophobia',
    slugEn: 'nomophobia',
    merakCategoryId: '10',
    topicCategory: 'digital_behavior',
    name: {
      tr: 'Nomofobi',
      en: 'Nomophobia / fear of being without a mobile phone'
    },
    clinicalStatusKey: 'research_construct',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.research_construct,
    priorityTier: 'P1',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'Nomofobi, telefona ulaşamama, şarjının bitmesi, bağlantı kaybı veya iletişimsiz kalma düşüncesiyle belirgin huzursuzluk yaşanmasını anlatır. Terim “no mobile phone phobia” ifadesinden türemiştir. Kaygının arkasında sosyal bağlantıyı kaybetme, önemli bir haberi kaçırma veya günlük işlevlerini sürdürememe endişesi bulunabilir.',
      en: 'Nomophobia describes anxiety or discomfort when a person cannot access or use a mobile phone. It is a research construct rather than a formal standalone disorder. Evaluate function, distress and underlying anxiety or problematic use.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Tek başına DSM tanısı değildir; problemli akıllı telefon kullanımı, ayrılma kaygısı ve yaygın kaygıyla örtüşebilir. Kullanım süresinden çok kontrol kaybı, işlevsel etkilenme ve cihazın olmadığı durumda yaşanan sıkıntı değerlendirilir.',
    clinicalNoteEn:
      'Cross-sectional prevalence estimates depend heavily on sample and assessment; avoid invented rates.',
    faqTr: [
      {
        question: 'Telefonum yanımda olmayınca panikliyorum, nomofobi mi?',
        answer:
          'Bu his nomofobi kavramıyla tarif edilebilir; ancak klinik tanı için kapsamlı değerlendirme gerekir.'
      },
      {
        question: 'Nomofobi telefon bağımlılığıyla aynı mı?',
        answer:
          'Tam olarak değil. Erişememe kaygısı ile kullanım kontrolünün bozulması örtüşebilir ama farklı boyutlardır.'
      }
    ],
    faqEn: [
      {
        question: 'Is nomophobia / fear of being without a mobile phone a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Telefonum yanımda olmayınca panikliyorum, nomofobi mi?',
      'Nomofobi nedir?',
      'Nomofobi belirtileri',
      'Nomofobi psikoloji'
    ],
    searchIntentsEn: [
      'What is nomophobia / fear of being without a mobile phone?',
      'Is nomophobia / fear of being without a mobile phone a disorder?',
      'nomophobia meaning'
    ],
    references: [
      {
        sourceId: 'NOM',
        url: 'https://pubmed.ncbi.nlm.nih.gov/40334351/',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Kaygı Belirtileri & Ayrılma Kaygısı (A–Z)',
        labelEn: 'Anxiety & Separation Distress (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/ayrilik-anksiyetesi-eriskin',
        targetIdEn: 'symptoms/adult-separation-anxiety-disorder',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-16',
    indexNumber: 16,
    slugTr: 'doomscrolling',
    slugEn: 'doomscrolling',
    merakCategoryId: '10',
    topicCategory: 'digital_behavior',
    name: {
      tr: 'Doomscrolling',
      en: 'Doomscrolling'
    },
    clinicalStatusKey: 'behavioral_pattern',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.behavioral_pattern,
    priorityTier: 'P2',
    observedTrendEvidence: 'emerging_2025_2026',
    intro: {
      tr: 'Doomscrolling, olumsuz veya tehdit içerikli haberleri ve sosyal medya gönderilerini durmadan takip etme eğilimidir. Kişi bilgi edinmek isterken daha kaygılı hissedebilir, buna rağmen yeni gelişmeleri kaçırmamak için kaydırmaya devam edebilir. Alışkanlık özellikle belirsizlik ve kriz dönemlerinde yoğunlaşabilir.',
      en: 'Doomscrolling is repetitive consumption of negative news, often sustained by uncertainty and a need to remain informed. It is a behavior pattern, not a formal diagnosis. Associations with distress should not be overstated as proof of causation.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Her haber takibi problemli değildir. Klinik değerlendirmede ne kadar zaman aldığı, kişinin uyku ve dikkatini nasıl etkilediği, bilgi edinme ile kaygıyı yatıştırma amaçlarının ayrımı önemlidir. Araştırmalar ilişki göstermektedir; tek başına doomscrolling’in tüm ruhsal sorunların nedeni olduğu söylenemez.',
    clinicalNoteEn:
      'Systematic reviews report associations with well-being; interpret observational results cautiously.',
    faqTr: [
      {
        question: 'Kötü haberleri okumayı neden durduramıyorum?',
        answer:
          'Belirsizliği azaltmak için sürekli yeni bilgi aramak, kısa süreli rahatlama sağlasa da döngüyü sürdürebilir.'
      },
      {
        question: 'Doomscrolling alışkanlığını nasıl fark ederim?',
        answer:
          'Takibin süresine, sonrasında kaygının artıp artmadığına ve uyku/işlerin aksayıp aksamadığına bakmak yardımcı olur.'
      }
    ],
    faqEn: [
      {
        question: 'Is doomscrolling a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Kötü haberleri okumayı neden durduramıyorum?',
      'Doomscrolling nedir?',
      'Doomscrolling belirtileri',
      'Doomscrolling psikoloji'
    ],
    searchIntentsEn: [
      'What is doomscrolling?',
      'Is doomscrolling a disorder?',
      'doomscrolling meaning'
    ],
    references: [
      {
        sourceId: 'DOOM',
        url: 'https://pubmed.ncbi.nlm.nih.gov/42827532/',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    canonicalOverlapAz: {
      slugTr: 'kardiyak-duyusal-uyum-tuketimi-hobi',
      slugEn: 'doomscrolling-and-stress-hypervigilance',
      labelTr: 'Kötü Haber Kaydırma Döngüsü / Doomscrolling (A–Z)',
      labelEn: 'Doomscrolling & Stress Hypervigilance (A–Z)',
      noteTr: 'Bu konunun Psikiyatri A–Z dizinindeki mevcut kanonik sayfasıyla birleştirilmiş referansı vardır.',
      noteEn: 'This topic maps directly to an existing canonical Psychiatry A–Z encyclopedia entry.'
    },
    crossLinks: [
      {
        labelTr: 'Doomscrolling (A–Z Kanonik Sayfa)',
        labelEn: 'Doomscrolling (A–Z Canonical Entry)',
        portal: 'patient',
        targetIdTr: 'belirtiler/kardiyak-duyusal-uyum-tuketimi-hobi',
        targetIdEn: 'symptoms/doomscrolling-and-stress-hypervigilance',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-17',
    indexNumber: 17,
    slugTr: 'cyberchondria',
    slugEn: 'cyberchondria',
    merakCategoryId: '10',
    topicCategory: 'digital_behavior',
    name: {
      tr: 'Siberkondri',
      en: 'Cyberchondria'
    },
    clinicalStatusKey: 'research_construct',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.research_construct,
    priorityTier: 'P2',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'Siberkondri, bedensel belirtiler veya hastalıklar hakkında internetten tekrar tekrar bilgi ararken sağlık kaygısının azalmak yerine artmasıyla tanımlanan örüntüdür. Kişi bir baş ağrısından ciddi hastalık senaryolarına geçebilir; güven verici bilgi kısa süre rahatlatırken yeni şüpheler doğurabilir.',
      en: 'Cyberchondria refers to repeated online health searches associated with escalating health anxiety. It is not simply using the internet for health information. Distinguish it from health anxiety, OCD-type checking and legitimate medical concerns.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Sağlık okuryazarlığı amacıyla araştırma yapmakla siberkondri aynı şey değildir. Sağlık anksiyetesi, OKB’de kontrol/güvence arama ve gerçek tıbbi belirtilerin değerlendirilmesi birlikte düşünülmelidir. Acil veya yeni bedensel yakınmalar yalnızca “internet kaygısı” olarak geçiştirilmemelidir.',
    clinicalNoteEn:
      'Correlational evidence supports a link with health anxiety; avoid treating it as a standalone DSM diagnosis.',
    faqTr: [
      {
        question: 'Google’da belirti aradıkça neden daha çok korkuyorum?',
        answer:
          'En kötü senaryolara dikkat verme ve tekrarlı güvence arama, belirsizliği azaltmak yerine büyütebilir.'
      },
      {
        question: 'Siberkondride internete hiç bakmamak mı gerekir?',
        answer:
          'Amaç tıbbi bilgiden kaçınmak değildir. Tekrarlayan güvence arama döngüsünü fark etmek ve güvenilir tıbbi değerlendirmeyi sürdürmek önemlidir.'
      }
    ],
    faqEn: [
      {
        question: 'Is cyberchondria a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Google’da belirti aradıkça neden daha çok korkuyorum?',
      'Siberkondri nedir?',
      'Siberkondri belirtileri',
      'Siberkondri psikoloji'
    ],
    searchIntentsEn: [
      'What is cyberchondria?',
      'Is cyberchondria a disorder?',
      'cyberchondria meaning'
    ],
    references: [
      {
        sourceId: 'CYB',
        url: 'https://pubmed.ncbi.nlm.nih.gov/34792473/',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    canonicalOverlapAz: {
      slugTr: 'derealizasyon-gaze-siberkondri',
      slugEn: 'cyberchondria-health-anxiety-searching',
      labelTr: 'Siberkondri (A–Z)',
      labelEn: 'Cyberchondria (A–Z)',
      noteTr: 'Bu konunun Psikiyatri A–Z dizinindeki mevcut kanonik sayfasıyla birleştirilmiş referansı vardır.',
      noteEn: 'This topic maps directly to an existing canonical Psychiatry A–Z encyclopedia entry.'
    },
    crossLinks: [
      {
        labelTr: 'Siberkondri (A–Z Kanonik Sayfa)',
        labelEn: 'Cyberchondria (A–Z Canonical Entry)',
        portal: 'patient',
        targetIdTr: 'belirtiler/derealizasyon-gaze-siberkondri',
        targetIdEn: 'symptoms/cyberchondria-health-anxiety-searching',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-18',
    indexNumber: 18,
    slugTr: 'orthosomnia',
    slugEn: 'orthosomnia',
    merakCategoryId: '09',
    topicCategory: 'sleep_behavior',
    name: {
      tr: 'Ortosomni',
      en: 'Orthosomnia / sleep-tracker perfectionism'
    },
    clinicalStatusKey: 'proposed_term',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.proposed_term,
    priorityTier: 'P2',
    observedTrendEvidence: 'emerging_2025_2026',
    intro: {
      tr: 'Ortosomni, akıllı saat veya uyku uygulamasındaki ölçümlere aşırı odaklanmanın uykuyla ilgili endişe ve mükemmeliyetçiliği artırmasını tarif eden önerilmiş bir terimdir. Kişi kendi dinlenmişlik hissinden çok uygulamanın verdiği “uyku puanına” güvenmeye başlayabilir. Kötü puanı telafi etmek için yatakta gereğinden fazla kalmak veya daha çok ölçüm yapmak kaygıyı artırabilir.',
      en: 'Orthosomnia is a proposed term for perfectionistic fixation on sleep-tracking data that may worsen sleep-related worry. It is not an established diagnosis. Consumer sleep-stage estimates should not replace clinical assessment.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Ortosomni resmî bir uyku bozukluğu tanısı değildir. İnsomni, sağlık anksiyetesi, obsesif kontrol ve gerçek uyku apnesi belirtilerinden ayrılmalıdır. Tüketici cihazları uyku evrelerini klinik polisomnografi kesinliğinde ölçmez.',
    clinicalNoteEn:
      'Proposed construct; source is educational review, not proof of treatment efficacy.',
    faqTr: [
      {
        question: 'Saatim kötü uyudun diyor, kendimi iyi hissetsem de endişelenmeli miyim?',
        answer:
          'Tek bir cihaz puanı tıbbi değerlendirme değildir; gündüz işlevselliği ve belirtiler de önemlidir.'
      },
      {
        question: 'Uyku takip cihazımın verileri güvenilir mi?',
        answer:
          'Tüketici cihazlarının tahminleri yararlı ipuçları verebilir; ancak tek gece puanıyla klinik uyku tanısı konulmaz.'
      }
    ],
    faqEn: [
      {
        question: 'Is orthosomnia / sleep-tracker perfectionism a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Saatim kötü uyudun diyor, kendimi iyi hissetsem de endişelenmeli miyim?',
      'Ortosomni nedir?',
      'Ortosomni belirtileri',
      'Ortosomni psikoloji'
    ],
    searchIntentsEn: [
      'What is orthosomnia / sleep-tracker perfectionism?',
      'Is orthosomnia / sleep-tracker perfectionism a disorder?',
      'orthosomnia meaning'
    ],
    references: [
      {
        sourceId: 'ORTH',
        url: 'https://www.sleepfoundation.org/orthosomnia',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Phenomena · Uyku Fenomenleri',
        labelEn: 'Phenomena · Sleep Phenomena',
        portal: 'phenomena',
        targetIdTr: '',
        targetIdEn: '',
        collection: 'phenomena'
      },
      {
        labelTr: 'Uykusuzluk & İnsomni (A–Z)',
        labelEn: 'Insomnia & Sleep Disturbance (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/uykusuzluk',
        targetIdEn: 'symptoms/insomnia',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-19',
    indexNumber: 19,
    slugTr: 'revenge-bedtime-procrastination',
    slugEn: 'revenge-bedtime-procrastination',
    merakCategoryId: '09',
    topicCategory: 'sleep_behavior',
    name: {
      tr: 'İntikam Amaçlı Uyku Erteleme',
      en: 'Revenge bedtime procrastination'
    },
    clinicalStatusKey: 'behavioral_pattern',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.behavioral_pattern,
    priorityTier: 'P2',
    observedTrendEvidence: 'emerging_2025_2026',
    intro: {
      tr: 'İntikam amaçlı uyku erteleme, gün içinde kendine vakit ayıramayan kişinin gece kişisel zaman kazanmak için yatmayı bilerek geciktirmesidir. “Bir bölüm daha”, “biraz daha telefon” veya gece sessizliğini değerlendirme isteği ertesi gün yorgunluğa neden olabilir. Davranış, yalnızca özdisiplin eksikliğiyle açıklanamaz; gün içindeki baskı ve ödül ihtiyacı da önemlidir.',
      en: 'Revenge bedtime procrastination is delaying sleep to reclaim personal time after a demanding day. It differs from insomnia, where sleep is difficult despite trying to sleep. It is a behavioral description, not a DSM diagnosis.'
    },
    clinicalDifferentialAndCaveatsTr:
      'İnsomnide kişi uyumaya çalıştığı hâlde uyuyamaz; yatma ertelemesinde ise uyku zamanı bilinçli veya alışkanlıkla geciktirilir. İki durum birlikte bulunabilir. Uyku süresi, vardiya düzeni ve duygudurum belirtileri de gözden geçirilmelidir.',
    clinicalNoteEn:
      'Evidence for bedtime procrastination is stronger than for the popular revenge subtype.',
    faqTr: [
      {
        question: 'Yorgun olduğum hâlde neden gece uyumak istemiyorum?',
        answer:
          'Gün içinde karşılanmayan dinlenme ve özerklik ihtiyacı geceyi ertelemeye itebilir; kalıcı uyku kaybı yine de sağlık açısından önemlidir.'
      },
      {
        question: 'İntikam amaçlı uyku erteleme ile insomni farkı nedir?',
        answer:
          'Ertelemede yatağa gitme gecikir; insomnide uyku fırsatı olsa da uykuya dalma veya sürdürme güçlüğü vardır.'
      }
    ],
    faqEn: [
      {
        question: 'Is revenge bedtime procrastination a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Yorgun olduğum hâlde neden gece uyumak istemiyorum?',
      'İntikam Amaçlı Uyku Erteleme nedir?',
      'İntikam Amaçlı Uyku Erteleme belirtileri',
      'Uyku erteleme psikoloji'
    ],
    searchIntentsEn: [
      'What is revenge bedtime procrastination?',
      'Is revenge bedtime procrastination a disorder?',
      'revenge bedtime procrastination meaning'
    ],
    references: [
      {
        sourceId: 'BED',
        url: 'https://pubmed.ncbi.nlm.nih.gov/36375334/',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Phenomena · Uyku Fenomenleri',
        labelEn: 'Phenomena · Sleep Phenomena',
        portal: 'phenomena',
        targetIdTr: '',
        targetIdEn: '',
        collection: 'phenomena'
      }
    ]
  },
  {
    id: 'newrare2026-20',
    indexNumber: 20,
    slugTr: 'misokinesia',
    slugEn: 'misokinesia',
    merakCategoryId: '05',
    topicCategory: 'perception_phobias',
    name: {
      tr: 'Misokinezi',
      en: 'Misokinesia'
    },
    clinicalStatusKey: 'research_construct',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.research_construct,
    priorityTier: 'P2',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'Misokinezi, başkasının sürekli ayağını sallaması, parmaklarını tıklatması veya küçük tekrarlayıcı hareketlerini görmenin yoğun huzursuzluk, öfke ya da dikkat dağınıklığı yaratmasıdır. Ses kaynaklı mizofoniden farklı olarak görsel hareket öne çıkar. Bu duyarlılık deneyimi araştırılmış olsa da herkes için aynı şiddette değildir.',
      en: 'Misokinesia is a pronounced negative emotional response to seeing another person make small repetitive movements, such as fidgeting. It differs from sound-triggered misophonia and is not a formal standalone psychiatric disorder.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Mizofoniyle birlikte bulunabilir fakat bunlar özdeş değildir. Dikkat güçlüğü, çevresel stres, kaygı ve görsel duyarlılık değerlendirilir. Kişinin tepkisi tek başına bir nörogelişimsel bozukluk veya psikiyatrik tanı göstermez.',
    clinicalNoteEn:
      'Population findings are preliminary and should not be generalized as diagnostic prevalence.',
    faqTr: [
      {
        question: 'Birinin ayağını sallaması beni neden bu kadar sinirlendiriyor?',
        answer:
          'Görsel olarak tekrarlanan küçük hareketler bazı kişilerde güçlü rahatsızlık yaratabilir; buna misokinezi denir.'
      },
      {
        question: 'Misokinezi ile mizofoni arasındaki fark nedir?',
        answer:
          'Misokinezide özellikle görülen tekrarlayıcı hareketler, mizofonide ise belirli sesler tetikleyici rol oynar.'
      }
    ],
    faqEn: [
      {
        question: 'Is misokinesia a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Birinin ayağını sallaması beni neden bu kadar sinirlendiriyor?',
      'Misokinezi nedir?',
      'Misokinezi belirtileri',
      'Misokinezi psikoloji'
    ],
    searchIntentsEn: [
      'What is misokinesia?',
      'Is misokinesia a disorder?',
      'misokinesia meaning'
    ],
    references: [
      {
        sourceId: 'MISO',
        url: 'https://www.nature.com/articles/s41598-021-96430-4',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Mizofoni (Merak)',
        labelEn: 'Misophonia (Merak)',
        portal: 'merak',
        targetIdTr: 'mizofoni',
        targetIdEn: 'misophonia',
        collection: 'merak'
      },
      {
        labelTr: 'Phenomena · Algı ve Biliş',
        labelEn: 'Phenomena · Perception & Cognition',
        portal: 'phenomena',
        targetIdTr: '',
        targetIdEn: '',
        collection: 'phenomena'
      }
    ]
  },
  {
    id: 'newrare2026-21',
    indexNumber: 21,
    slugTr: 'asmr',
    slugEn: 'asmr',
    merakCategoryId: '05',
    topicCategory: 'perception_phobias',
    name: {
      tr: 'ASMR',
      en: 'Autonomous sensory meridian response (ASMR)'
    },
    clinicalStatusKey: 'sensory_phenomenon',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.sensory_phenomenon,
    priorityTier: 'P2',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'ASMR, bazı kişilerin fısıltı, yavaş hareketler, kâğıt sesi veya dikkatli bir bakım sahnesi karşısında baş-boyun bölgesinde hoş karıncalanma ve gevşeme hissetmesidir. Herkes bu duyumu yaşamaz. İnternetteki ASMR videoları rahatlama veya uyku öncesi alışkanlık amacıyla izlenebilir.',
      en: 'ASMR is a pleasant tingling or calming experience triggered in some people by whispering, gentle sounds or slow attentive actions. It is a sensory phenomenon, not an established medical treatment.'
    },
    clinicalDifferentialAndCaveatsTr:
      'ASMR, mizofoninin tersine eşitlenmemelidir; tetikleyiciler ve duygusal tepkiler farklıdır. Bazı deneysel çalışmalarda ASMR yaşayanlarda fizyolojik değişiklikler bildirilmiştir; bunlar ASMR’nin herhangi bir hastalık için kanıtlanmış tedavi olduğu anlamına gelmez.',
    clinicalNoteEn:
      'Do not imply ASMR videos treat insomnia or anxiety disorders.',
    faqTr: [
      {
        question: 'Fısıltı duyunca neden başımda hoş bir karıncalanma oluyor?',
        answer:
          'Bu deneyim ASMR olarak tanımlanabilir; tek başına bir hastalık belirtisi değildir.'
      },
      {
        question: 'ASMR herkes için rahatlatıcı mıdır?',
        answer:
          'Hayır. Bazı kişiler belirgin gevşeme yaşarken bazıları hiçbir duyum hissetmez veya seslerden rahatsız olabilir.'
      }
    ],
    faqEn: [
      {
        question: 'Is autonomous sensory meridian response (asmr) a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Fısıltı duyunca neden başımda hoş bir karıncalanma oluyor?',
      'ASMR nedir?',
      'ASMR belirtileri',
      'ASMR psikoloji'
    ],
    searchIntentsEn: [
      'What is autonomous sensory meridian response (asmr)?',
      'Is autonomous sensory meridian response (asmr) a disorder?',
      'ASMR meaning'
    ],
    references: [
      {
        sourceId: 'ASMR',
        url: 'https://sheffield.ac.uk/psychology/news/brain-tingles-first-study-its-kind-reveals-physiological-benefits-asmr',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Mizofoni (Merak)',
        labelEn: 'Misophonia (Merak)',
        portal: 'merak',
        targetIdTr: 'mizofoni',
        targetIdEn: 'misophonia',
        collection: 'merak'
      },
      {
        labelTr: 'Phenomena · Algı ve Biliş',
        labelEn: 'Phenomena · Perception & Cognition',
        portal: 'phenomena',
        targetIdTr: '',
        targetIdEn: '',
        collection: 'phenomena'
      }
    ]
  },
  {
    id: 'newrare2026-22',
    indexNumber: 22,
    slugTr: 'frisson',
    slugEn: 'frisson',
    merakCategoryId: '05',
    topicCategory: 'perception_phobias',
    name: {
      tr: 'Frisson (Müzik Dinlerken Ürperme)',
      en: 'Musical frisson / music-induced chills'
    },
    clinicalStatusKey: 'sensory_phenomenon',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.sensory_phenomenon,
    priorityTier: 'P2',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'Frisson, etkileyici bir müzik, film sahnesi veya estetik deneyim sırasında ortaya çıkan kısa süreli ürperme, tüylerin diken diken olması ve yoğun duygusal yükselmedir. Özellikle beklenmedik armonik değişimler veya güçlü duygusal çağrışımlar sırasında görülebilir. Duyum bazı kişilerde sık, bazılarında nadirdir.',
      en: 'Musical frisson is a brief emotional and bodily chill or goosebump response during music or aesthetic experiences. It is generally a normal phenomenon rather than a psychiatric symptom.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Soğukla ilişkili titreme, korku tepkisi veya nörolojik duyusal olaylarla aynı şey değildir. Frissonun olağan biçimi hastalık olarak değerlendirilmez; eşlik eden bilinç değişikliği ya da nörolojik belirtiler varsa ayrı klinik değerlendirme gerekir.',
    clinicalNoteEn:
      'Do not overinterpret transient normal chills as proof of a specific neurotransmitter response.',
    faqTr: [
      {
        question: 'Müzik dinlerken niye birden tüylerim diken diken oluyor?',
        answer:
          'Yoğun duygusal ve otonom sinir sistemi yanıtının bir parçası olabilir; bu olgu frisson olarak araştırılır.'
      },
      {
        question: 'Müzikle ürpermek hastalık belirtisi midir?',
        answer:
          'Genellikle hayır. Normal bir duygu-beden deneyimidir; alışılmadık nörolojik yakınmalar eşlik ediyorsa ayrıca değerlendirilir.'
      }
    ],
    faqEn: [
      {
        question: 'Is musical frisson / music-induced chills a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Müzik dinlerken niye birden tüylerim diken diken oluyor?',
      'Frisson nedir?',
      'Frisson belirtileri',
      'Frisson psikoloji'
    ],
    searchIntentsEn: [
      'What is musical frisson / music-induced chills?',
      'Is musical frisson / music-induced chills a disorder?',
      'musical frisson meaning'
    ],
    references: [
      {
        sourceId: 'FRI',
        url: 'https://pubmed.ncbi.nlm.nih.gov/25101043/',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Phenomena · Algı ve Biliş',
        labelEn: 'Phenomena · Perception & Cognition',
        portal: 'phenomena',
        targetIdTr: '',
        targetIdEn: '',
        collection: 'phenomena'
      }
    ]
  },
  {
    id: 'newrare2026-23',
    indexNumber: 23,
    slugTr: 'digital-hoarding',
    slugEn: 'digital-hoarding',
    merakCategoryId: '01',
    topicCategory: 'digital_behavior',
    name: {
      tr: 'Dijital Biriktirme',
      en: 'Digital hoarding'
    },
    clinicalStatusKey: 'emerging_research_construct',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.emerging_research_construct,
    priorityTier: 'P2',
    observedTrendEvidence: 'emerging_2025_2026',
    intro: {
      tr: 'Dijital biriktirme, e-posta, fotoğraf, ekran görüntüsü veya dosyaların gereğinden fazla toplanması ve silinmesinin zorlaşmasıyla ilişkili örüntüdür. Gelecekte lazım olacağı düşüncesi, anıları kaybetme korkusu veya karar vermeyi erteleme bu davranışı sürdürebilir. Çok sayıda dosyaya sahip olmak tek başına sorun değildir; aradığını bulamama, sıkıntı ve işlev kaybı önemlidir.',
      en: 'Digital hoarding describes excessive accumulation and difficulty discarding digital files or messages, potentially causing distress or disorganization. It is an emerging research construct, not automatically the same as DSM hoarding disorder.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Fiziksel biriktirme bozukluğuyla benzerlikler araştırılsa da dijital biriktirme otomatik olarak aynı tanıyı karşılamaz. Dijital arşiv gereksinimleri, mesleki zorunluluklar ve normal hatıra saklama davranışı ayırt edilmelidir.',
    clinicalNoteEn:
      'Do not assign a psychiatric disorder solely based on a large photo library.',
    faqTr: [
      {
        question: 'Binlerce ekran görüntüm var, hiçbirini silemiyorum; bu normal mi?',
        answer:
          'Biriktirme bazen alışkanlık olabilir; belirgin kaygı, kontrol kaybı veya işlevsel sorun varsa davranışın nedenleri değerlendirilebilir.'
      },
      {
        question: 'Dijital biriktirme ile fiziksel biriktirme bozukluğu aynı mı?',
        answer:
          'Hayır. Olası ortak mekanizmalar araştırılıyor olsa da dijital dosya fazlalığı tek başına psikiyatrik tanı koydurmaz.'
      }
    ],
    faqEn: [
      {
        question: 'Is digital hoarding a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Binlerce ekran görüntüm var, hiçbirini silemiyorum; bu normal mi?',
      'Dijital Biriktirme nedir?',
      'Dijital Biriktirme belirtileri',
      'Dijital Biriktirme psikoloji'
    ],
    searchIntentsEn: [
      'What is digital hoarding?',
      'Is digital hoarding a disorder?',
      'digital hoarding meaning'
    ],
    references: [
      {
        sourceId: 'DIG',
        url: 'https://www.nature.com/articles/s41599-026-07263-3',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Biriktirme Bozukluğu / Hoarding (A–Z)',
        labelEn: 'Hoarding Disorder (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/biriktirme-bozuklugu-hoarding',
        targetIdEn: 'symptoms/hoarding-disorder',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-24',
    indexNumber: 24,
    slugTr: 'emotional-permanence',
    slugEn: 'emotional-permanence',
    merakCategoryId: '10',
    topicCategory: 'relationships',
    name: {
      tr: 'Duygusal Süreklilik (Emotional Permanence)',
      en: 'Emotional permanence in relationships'
    },
    clinicalStatusKey: 'popular_non_diagnostic_term',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.popular_non_diagnostic_term,
    priorityTier: 'P2',
    observedTrendEvidence: 'weak_direct_evidence',
    intro: {
      tr: 'Sosyal medyada “emotional permanence”, bir kişi yanında değilken onun sevgisini veya ilişkinin güvenliğini hissetmekte zorlanmayı anlatmak için kullanılır. Bu ifadenin psikiyatride standart tanı karşılığı veya iyi tanımlanmış, doğrulanmış bir ölçeği yoktur. Kişi yan yanayken güvende hissederken mesafe oluştuğunda yeniden güvence isteyebilir.',
      en: 'Emotional permanence is a popular online phrase for difficulty retaining a felt sense of another person’s care while apart. It lacks established diagnostic criteria or a validated independent construct; consider attachment anxiety and actual relationship context.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Bağlanma kaygısı, ayrılma kaygısı, duygudurum değişkenliği ve ilişkide gerçekten yaşanan güvensizlik birbirinden ayrılmalıdır. “Nesne sürekliliği” gibi gelişim psikolojisi kavramlarıyla özdeşleştirilmemeli; bu terim araştırma literatüründe standart bir sendrommuş gibi sunulmamalıdır.',
    clinicalNoteEn:
      'Editorial caution: weak direct evidence; no claim-to-source verification for this popular term.',
    faqTr: [
      {
        question: 'Partnerim yanımda olmayınca beni sevdiğine inanamıyorum, neden?',
        answer:
          'Mesafe ve belirsizlik güvence ihtiyacını artırabilir; sosyal medyadaki bu etiket tek başına tanı değildir.'
      },
      {
        question: 'Duygusal süreklilik bilimsel bir tanı mı?',
        answer:
          'Hayır. Sosyal medyadaki kullanımı ile bağlanma kuramının ölçülen değişkenleri ve gelişimsel nesne sürekliliği birbirine karıştırılmamalıdır.'
      }
    ],
    faqEn: [
      {
        question: 'Is emotional permanence in relationships a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Partnerim yanımda olmayınca beni sevdiğine inanamıyorum, neden?',
      'Duygusal Süreklilik nedir?',
      'Emotional permanence nedir?',
      'Duygusal süreklilik psikoloji'
    ],
    searchIntentsEn: [
      'What is emotional permanence in relationships?',
      'Is emotional permanence in relationships a disorder?',
      'emotional permanence meaning'
    ],
    references: [
      {
        sourceId: 'ATT',
        url: 'https://labs.psychology.illinois.edu/~rcfraley/attachment',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Bağlanma Stilleri (A–Z)',
        labelEn: 'Attachment Styles (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/baglanma-bicimleri',
        targetIdEn: 'symptoms/attachment-styles',
        collection: 'az'
      }
    ]
  },
  {
    id: 'newrare2026-25',
    indexNumber: 25,
    slugTr: 'compulsive-reassurance-seeking',
    slugEn: 'compulsive-reassurance-seeking',
    merakCategoryId: '01',
    topicCategory: 'anxiety_attention',
    name: {
      tr: 'Sürekli Güvence Arama',
      en: 'Compulsive reassurance seeking'
    },
    clinicalStatusKey: 'transdiagnostic_process',
    clinicalStatusLabel: RARE25_CLINICAL_STATUS_LABELS.transdiagnostic_process,
    priorityTier: 'P2',
    observedTrendEvidence: 'high_search_intent_unmeasured',
    intro: {
      tr: 'Sürekli güvence arama, kişinin belirsizlik veya tehdit düşüncesi karşısında aynı soruyu tekrar tekrar sorması, internette doğrulama araması ya da yakınlarından kesinlik istemesidir. Yanıt kısa süre rahatlatabilir; ancak belirsizlik yeniden ortaya çıkınca döngü tekrarlanır. Bu davranış OKB, sağlık anksiyetesi ve bazı diğer kaygı sorunlarında görülebilir.',
      en: 'Compulsive reassurance seeking involves repetitive requests for certainty or safety that briefly reduce anxiety yet may maintain obsessive-compulsive or anxiety cycles. Distinguish reasonable consultation and support from ritualized checking.'
    },
    clinicalDifferentialAndCaveatsTr:
      'Normal destek istemek veya tıbbi görüş almakla güvence arama kompulsiyonu aynı değildir. Ayırıcı noktalar tekrarlama, kısa süreli rahatlama, belirsizliğe tahammül ve işlev kaybıdır. Tedavide kişinin ihtiyaçlarına göre BDT ve maruziyet-yanıt önleme ilkeleri değerlendirilebilir; genel öneri kişiye özgü klinik tedavi yerine geçmez.',
    clinicalNoteEn:
      'Research-backed transdiagnostic process; clinical intervention requires individualized assessment.',
    faqTr: [
      {
        question: 'Aynı soruyu defalarca soruyorum ama rahatlayamıyorum; neden?',
        answer:
          'Kesinlik arama kısa süreli rahatlatıp yeni kuşkular için tekrar kontrol ihtiyacını besleyebilir.'
      },
      {
        question: 'Güvence istemek ile kompulsiyon arasındaki fark nedir?',
        answer:
          'Makul destek arama bazen yeterliyken kompulsif güvence aramada aynı soru yinelenir, rahatlama kısa sürer ve belirsizlik tahammülü azalabilir.'
      }
    ],
    faqEn: [
      {
        question: 'Is compulsive reassurance seeking a psychiatric diagnosis?',
        answer:
          'The concept should not be treated as a standalone diagnosis. Its clinical significance depends on distress, impairment and differential assessment.'
      }
    ],
    searchIntentsTr: [
      'Aynı soruyu defalarca soruyorum ama rahatlayamıyorum; neden?',
      'Sürekli Güvence Arama nedir?',
      'Güvence arama kompulsiyonu',
      'Sürekli güvence arama psikoloji'
    ],
    searchIntentsEn: [
      'What is compulsive reassurance seeking?',
      'Is compulsive reassurance seeking a disorder?',
      'compulsive reassurance seeking meaning'
    ],
    references: [
      {
        sourceId: 'REA',
        url: 'https://pubmed.ncbi.nlm.nih.gov/34922212/',
        claimVerification: 'topic_level_reference_not_line_by_line_verified'
      }
    ],
    editorialReviewStatus: 'pending_physician_review',
    sourceVerified: false,
    clinicalSignoff: false,
    publicationStatus: 'content_candidate_private_until_review',
    publishIndexable: false,
    crossLinks: [
      {
        labelTr: 'Güvence Arama (A–Z)',
        labelEn: 'Reassurance Seeking (A–Z)',
        portal: 'patient',
        targetIdTr: 'belirtiler/guvence-arama',
        targetIdEn: 'symptoms/reassurance-seeking',
        collection: 'az'
      }
    ]
  }
] as const;

export const RARE25_STANDALONE_CONCEPTS: readonly Rare25CandidateConcept[] =
  RARE25_CANDIDATE_CONCEPTS.filter((c) => !c.canonicalOverlapAz);

const RARE25_STANDALONE_BY_KEY = new Map<string, Rare25CandidateConcept>();
for (const c of RARE25_STANDALONE_CONCEPTS) {
  RARE25_STANDALONE_BY_KEY.set(c.id.toLowerCase(), c);
  RARE25_STANDALONE_BY_KEY.set(c.slugTr.toLowerCase(), c);
  RARE25_STANDALONE_BY_KEY.set(c.slugEn.toLowerCase(), c);
}

const RARE25_BY_KEY = new Map<string, Rare25CandidateConcept>();
for (const c of RARE25_CANDIDATE_CONCEPTS) {
  RARE25_BY_KEY.set(c.id.toLowerCase(), c);
  RARE25_BY_KEY.set(c.slugTr.toLowerCase(), c);
  RARE25_BY_KEY.set(c.slugEn.toLowerCase(), c);
}

export function findRare25StandaloneBySlug(slugOrId: string | undefined): Rare25CandidateConcept | undefined {
  if (!slugOrId) return undefined;
  return RARE25_STANDALONE_BY_KEY.get(slugOrId.trim().toLowerCase());
}

export function findRare25CandidateBySlug(slugOrId: string | undefined): Rare25CandidateConcept | undefined {
  if (!slugOrId) return undefined;
  return RARE25_BY_KEY.get(slugOrId.trim().toLowerCase());
}

export function parseRare25CandidateFromTarget(
  targetId?: string,
  search?: string
): Rare25CandidateConcept | undefined {
  if (targetId && targetId.startsWith('candidate:')) {
    return findRare25CandidateBySlug(targetId.slice('candidate:'.length));
  }
  if (search) {
    try {
      const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
      const qSlug = params.get('candidate')?.trim();
      if (qSlug) return findRare25CandidateBySlug(qSlug);
    } catch {
      // ignore
    }
  }
  return undefined;
}

// ---------------------------------------------------------------------------
// EXISTING 20 EDITORIAL DEEPENING ADDENDA (NON-OVERWRITING)
// Maps directly to existing Merak, Phenomena, and A-Z concepts across collections.
// ---------------------------------------------------------------------------
export interface Existing20DeepeningAddendum {
  conceptKey: string;
  titleTr: string;
  titleEn: string;
  plainLanguageQueryTr: string;
  plainLanguageQueryEn: string;
  expansionBrief: string;
  proposedAddendumTr: string;
  proposedAddendumEn: string;
  doNotOverwriteExistingContent: true;
  requiresDirectSourceReview: true;
  claimVerification: 'editorial_draft_requires_target_specific_sources';
  englishTranslationStatus: 'requires_bilingual_clinical_edit';
  publicationStatus: 'editorial_addendum_pending_review';
  merakIds: readonly string[];
  phenomenaIds: readonly string[];
  azSlugsTr: readonly string[];
}

export const EXISTING20_DEEPENING_ADDENDA: readonly Existing20DeepeningAddendum[] = [
  {
    conceptKey: 'misophonia',
    titleTr: 'Mizofoni',
    titleEn: 'Misophonia',
    plainLanguageQueryTr: 'Çiğneme sesine neden tahammül edemiyorum?',
    plainLanguageQueryEn: 'Why do certain everyday chewing or tapping sounds trigger intense anger?',
    expansionBrief: 'Mizofoni: duyusal tetikleyiciler, hiperakuzi ve fonofobiden farkı',
    proposedAddendumTr:
      'Bazı sesler diğer insanlara sıradan gelirken belirli kişilerde hızla öfke, tiksinti veya kaçma isteği doğurabilir. Mizofonide tetikleyicinin kimden geldiği ve hangi bağlamda duyulduğu tepkiyi değiştirebilir. Yalnızca ses yüksekliğine duyarlılık olan hiperakuzi ve sesten korkma anlamındaki fonofobi ile karıştırılmamalıdır. Günlük yaşam etkisi ve eşlik eden duyusal güçlükler incelenmelidir.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): While ordinary sounds remain neutral to others, specific oral or repetitive triggers can elicit rapid anger, disgust, or escape urges in misophonia depending on social context and source. Distinguish from hyperacusis (loudness intolerance) and phonophobia (fear of sound), and evaluate functional impairment.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: ['misophonia'],
    phenomenaIds: ['misophonia'],
    azSlugsTr: []
  },
  {
    conceptKey: 'maladaptive-daydreaming',
    titleTr: 'İşlev Bozucu Hayal Kurma',
    titleEn: 'Maladaptive Daydreaming',
    plainLanguageQueryTr: 'Hayal kurmayı neden durduramıyorum?',
    plainLanguageQueryEn: 'Why does immersive daydreaming feel difficult to stop?',
    expansionBrief: 'İşlev bozucu hayal kurma, kontrol kaybı ve dissosiyasyon/OKB ayrımı',
    proposedAddendumTr:
      'Hayal kurmak olağan bir zihinsel etkinliktir. İşlev bozucu hayal kurmada ise uzun, yoğun ve isteyerek durdurulması güç düşsel senaryolar gerçek yaşam sorumluluklarının önüne geçebilir. Düşlerin canlılığı tek başına psikoz demek değildir; çoğu kişi düş ile gerçeği ayırt edebilir. Kontrol kaybı, saatlerce sürme ve sosyal/mesleki aksama değerlendirilmelidir.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): Daydreaming is ordinary mental activity; in maladaptive daydreaming, vivid absorbed scenarios feel difficult to curtail and begin crowding out daily roles. Vivid imagery alone does not mean psychosis, as reality testing typically remains intact.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: ['maladaptive-daydreaming'],
    phenomenaIds: ['maladaptive-daydreaming'],
    azSlugsTr: ['maladaptif-hayal-kurma-kavrami']
  },
  {
    conceptKey: 'aphantasia',
    titleTr: 'Afantazi',
    titleEn: 'Aphantasia',
    plainLanguageQueryTr: 'Zihnimde görüntü canlandıramıyorum, neden?',
    plainLanguageQueryEn: 'Why can some people not picture visual images in their mind?',
    expansionBrief: 'Afantazi ile hafıza kaybı ve olağan zihinsel imgelem farklılıkları',
    proposedAddendumTr:
      'Afantazi, kişi istediğinde zihninde görsel görüntü oluşturamaması veya bu imgelemin çok zayıf olmasıdır. Bu durum görme bozukluğu ya da otomatik olarak bellek kaybı anlamına gelmez. Bazı kişiler sözel, uzamsal veya kavramsal yollarla düşünür. Yeni başlamış ve başka nörolojik belirtilerle birlikteyse olağan bireysel farklılık olarak geçiştirilmemelidir.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): Aphantasia refers to absent or markedly reduced voluntary visual mental imagery. It is neither blindness nor automatic memory loss; many individuals think verbally or spatially. Acute new-onset loss of imagery alongside neurological symptoms warrants evaluation.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: ['aphantasia'],
    phenomenaIds: ['aphantasia'],
    azSlugsTr: []
  },
  {
    conceptKey: 'alexithymia',
    titleTr: 'Aleksitimi',
    titleEn: 'Alexithymia',
    plainLanguageQueryTr: 'Ne hissettiğimi neden anlayamıyorum?',
    plainLanguageQueryEn: 'Why is it sometimes hard to identify or name what I am feeling?',
    expansionBrief: 'Aleksitimi ile duygu bastırma, otizm, depresyon ayrımı',
    proposedAddendumTr:
      'Aleksitimi, duyguları fark etme, birbirinden ayırma ve söze dökmede güçlükle ilişkili boyutsal bir özelliktir. Duygu yaşanmamasıyla eş anlamlı değildir; kişi bedensel gerginliği fark ederken hangi duyguyu yaşadığını adlandıramayabilir. Depresyon, otizm ve travmayla birlikte görülebilse de tek bir tanıya özgü değildir.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): Alexithymia is a dimensional trait involving difficulty identifying, distinguishing, and verbalizing emotions—not an absence of feeling. People may notice somatic tension without clear emotional labels across depression, autism, trauma, or baseline variance.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: [],
    phenomenaIds: ['alexithymia'],
    azSlugsTr: ['aleksitimi-nedir', 'alexithymia-duygu-saptamama-farki']
  },
  {
    conceptKey: 'sleep-paralysis',
    titleTr: 'Uyku Paralizisi',
    titleEn: 'Sleep Paralysis',
    plainLanguageQueryTr: 'Uyanığım ama hareket edemiyorum, neden?',
    plainLanguageQueryEn: 'Why do I feel awake at sleep transitions yet temporarily unable to move?',
    expansionBrief: 'Uyku paralizisi; narkolepsi, hipnagojik fenomenler ve acil uyarılar',
    proposedAddendumTr:
      'Uyku paralizisinde kişi uykuya dalarken veya uyanırken kısa bir süre hareket edemediğini hisseder. Bazen odada biri varmış gibi algılama veya göğüs basısı eşlik edebilir. Tekrarlayıcı gündüz uykululuğu, katapleksi veya başka nörolojik belirtiler varsa daha kapsamlı uyku değerlendirmesi gerekir. Olağan tekil bir deneyim psikoz olarak yorumlanmamalıdır.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): During sleep paralysis, brief inability to move occurs at sleep onset or awakening, sometimes accompanied by chest pressure or a sensed presence. Recurrent daytime sleepiness or cataplexy warrants formal sleep assessment; isolated episodes are not psychosis.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: ['sleep-paralysis'],
    phenomenaIds: ['sleep-paralysis'],
    azSlugsTr: ['uyku-paralizisi']
  },
  {
    conceptKey: 'brain-zaps',
    titleTr: 'Antidepresan Kesilme Duyumları (Brain Zaps)',
    titleEn: 'Discontinuation Sensory Shocks (Brain Zaps)',
    plainLanguageQueryTr: 'Antidepresanı bırakınca neden elektrik çarpması gibi oluyor?',
    plainLanguageQueryEn: 'Why can brief electric-shock sensations occur when tapering an antidepressant?',
    expansionBrief: 'Kesilme sendromu, doz değişikliği ve klinik değerlendirme',
    proposedAddendumTr:
      'Bazı kişiler antidepresan dozunun azaltılması veya atlanması sonrasında kısa, elektrik çarpmasına benzer duyumlar tarif eder. Bu yaşantı ilacın kesilmesiyle ilişkili olabilir, fakat bütün nörolojik belirtiler aynı nedenle açıklanamaz. İlaçların birden bırakılmaması ve yeni belirti durumunda klinik değerlendirmenin sürdürülmesi önemlidir.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): Brief electric-shock-like sensations can occur following antidepressant tapering or missed doses, though not every neurological symptom stems from discontinuation. Abrupt cessation should be avoided and new neurological signs clinically evaluated.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: [],
    phenomenaIds: ['discontinuation-sensory-shocks'],
    azSlugsTr: ['serotonin-kesilme-beyin-carpmasi']
  },
  {
    conceptKey: 'depersonalization',
    titleTr: 'Depersonalizasyon / Derealizasyon',
    titleEn: 'Depersonalization / Derealization',
    plainLanguageQueryTr: 'Kendimi kendime yabancı hissediyorum, neden?',
    plainLanguageQueryEn: 'Why do I feel detached from my body or surroundings?',
    expansionBrief: 'Depersonalizasyon, derealizasyon, panik, dissosiyasyon ayrımı',
    proposedAddendumTr:
      'Depersonalizasyon, kişinin kendi bedeni, düşünceleri veya eylemlerini sanki dışarıdan izliyormuş ya da kendinden uzaklaşmış gibi hissetmesidir. Derealizasyonda ise çevre yabancı, yapay veya rüya gibi gelebilir. Gerçeklik değerlendirmesinin korunması ile sanrısal inanç arasındaki ayrım önemlidir; panik, travma, nörolojik ve madde etkileri de düşünülmelidir.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): Depersonalization involves feeling detached or observing oneself from outside, while derealization renders surroundings dreamlike or unreal. Preserved reality testing ("as if") distinguishes this from fixed delusions; evaluate panic, trauma, substances, and neurological causes.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: [],
    phenomenaIds: ['depersonalization-spectrum', 'derealization-vs-depersonalization'],
    azSlugsTr: ['depersonalizasyon-nedir', 'derealizasyon-nedir']
  },
  {
    conceptKey: 'capgras',
    titleTr: 'Capgras Sendromu',
    titleEn: 'Capgras Delusion',
    plainLanguageQueryTr: 'Yakınımın yerine başkası geçmiş gibi düşünmek nedir?',
    plainLanguageQueryEn: 'What does it mean clinically when someone believes a close person has been replaced by an imposter?',
    expansionBrief: 'Capgras; yanlış tanıma sanrıları, nörolojik nedenler, klinik güvenlik',
    proposedAddendumTr:
      'Capgras yanlış tanıma sanrısında kişi tanıdığı bir insanın yerini görünüşte benzer başka birinin aldığına inanabilir. Bu durum yalnızca şizofreniyle sınırlı değildir; nörolojik hastalıklar ve bilişsel bozukluklarla da ilişkili olabilir. Yeni başlangıç, konfüzyon veya riskli davranışlar varsa acil klinik değerlendirme önem kazanır.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): Capgras misidentification involves the fixed belief that a familiar person has been replaced by an identical imposter. Seen across psychotic disorders and neurological or neurodegenerative conditions; acute onset, confusion, or safety risks require urgent medical assessment.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: ['capgras'],
    phenomenaIds: ['capgras-syndrome'],
    azSlugsTr: ['capgras-sendromu']
  },
  {
    conceptKey: 'cotard',
    titleTr: 'Cotard Fenomeni',
    titleEn: 'Cotard Syndrome',
    plainLanguageQueryTr: 'Öldüğünü düşünme sanrısı ne anlama gelir?',
    plainLanguageQueryEn: 'What is the clinical meaning of nihilistic delusions of being dead or lacking organs?',
    expansionBrief: 'Cotard; psikotik depresyon ve organik nedenlerle ayrım',
    proposedAddendumTr:
      'Cotard fenomeni, kişinin öldüğüne, organlarının bulunmadığına veya varlığının sona erdiğine yönelik nihilistik sanrısal düşüncelerle tanımlanır. Ağır depresyon, psikotik durumlar veya nörolojik hastalıklarda ortaya çıkabilir. Beslenme, özbakım ve intihar riski mutlaka değerlendirilmelidir; yalnızca ilginç bir “nadir sendrom” olarak sunulmamalıdır.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): Cotard phenomenon centers on nihilistic delusions of being dead, lacking organs, or nonexistence, occurring in severe psychotic depression, psychosis, or neurological illness. Nutrition, self-care, and suicide risk must always be prioritized clinically.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: ['cotard'],
    phenomenaIds: ['cotard-syndrome'],
    azSlugsTr: ['cotard-sendromu']
  },
  {
    conceptKey: 'fregoli',
    titleTr: 'Fregoli Fenomeni',
    titleEn: 'Fregoli Syndrome',
    plainLanguageQueryTr: 'Farklı insanların aynı kişi olduğunu sanmak ne demek?',
    plainLanguageQueryEn: 'What is Fregoli misidentification involving believing strangers are one person in disguise?',
    expansionBrief: 'Fregoli; yanlış tanıma, psikotik ve nörolojik ayırıcı',
    proposedAddendumTr:
      'Fregoli fenomeninde kişi farklı görünümlerdeki kişilerin aslında aynı kişi olduğuna inanabilir. Algısal tanıma ile inanç arasındaki ayrımı anlatan yanlış tanıma sendromlarındandır. Psikotik bozukluklar ve nörolojik hastalıklar bağlamında görülebilir; gerçeklik değerlendirmesi ve olası güvenlik riskleri değerlendirilir.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): In Fregoli syndrome, different strangers are believed to be a single familiar person changing appearance. As a delusional misidentification syndrome, it arises across psychotic and neurological conditions and requires reality-testing and safety evaluation.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: ['fregoli'],
    phenomenaIds: ['fregoli-syndrome'],
    azSlugsTr: ['fregoli-sendromu']
  },
  {
    conceptKey: 'mitomani',
    titleTr: 'Mitomani (Pseudologia Fantastica)',
    titleEn: 'Mythomania (Pseudologia Fantastica)',
    plainLanguageQueryTr: 'Sürekli yalan söylemek hastalık mı?',
    plainLanguageQueryEn: 'Is habitual elaborate storytelling considered a formal psychiatric diagnosis?',
    expansionBrief: 'Pseudologia fantastica, dışsal kazanç, yapay bozukluk ayrımı',
    proposedAddendumTr:
      'Mitomani veya pseudologia fantastica, tekrar eden ayrıntılı uydurma anlatılarla ilişkili bir fenomen olarak tanımlanır. Her yalan söyleme davranışı bu kavrama girmez. Maddi kazanç için aldatma, utanma nedeniyle gerçeği gizleme ve yapay bozukluk gibi durumlarla ayrım gerekir. Bağımsız resmî bir DSM tanısı gibi sunulmamalıdır.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): Mythomania (pseudologia fantastica) describes recurrent elaborate fabricated narratives rather than ordinary lying, malingering for material gain, or shame-driven concealment. It must not be presented as a standalone DSM diagnosis and should be differentiated from factitious disorder.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: ['mythomania'],
    phenomenaIds: [],
    azSlugsTr: []
  },
  {
    conceptKey: 'kleptomani',
    titleTr: 'Kleptomani',
    titleEn: 'Kleptomania',
    plainLanguageQueryTr: 'İhtiyacım olmayan şeyleri neden çalıyorum?',
    plainLanguageQueryEn: 'How is kleptomania distinguished clinically from ordinary theft?',
    expansionBrief: 'Kleptomani, dürtü kontrol, davranışsal ve yasal ayrımlar',
    proposedAddendumTr:
      'Kleptomanide çalınan nesneye maddi ihtiyaçtan çok dürtü öncesi gerilim ve eylem sonrası rahatlama örüntüsü önemlidir. Planlı hırsızlık, maddi kazanç, antisosyal davranışlar ve mani sırasında dürtüsel eylemlerden ayırmak gerekir. Yasal sonuçlar ile klinik değerlendirme birbirine karıştırılmamalıdır.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): In kleptomania, items are taken without monetary need or utility, accompanied by pre-act tension and post-act relief. Differential assessment distinguishes it from ordinary theft, antisocial conduct, and manic disinhibition.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: ['kleptomania'],
    phenomenaIds: [],
    azSlugsTr: []
  },
  {
    conceptKey: 'pyromania',
    titleTr: 'Piromani',
    titleEn: 'Pyromania',
    plainLanguageQueryTr: 'Ateş yakma isteği hangi durumda psikiyatrik sorundur?',
    plainLanguageQueryEn: 'How is pyromania distinguished from other causes of firesetting?',
    expansionBrief: 'Piromani ve diğer yangın çıkarma nedenleri; güvenlik',
    proposedAddendumTr:
      'Piromanide ateş yakma davranışının ardındaki özel dürtü örüntüsü araştırılır; yangın çıkarma eylemlerinin çoğu piromani değildir. Maddi çıkar, intikam, madde etkisi, davranım bozukluğu, psikoz ve manik davranışlar ayırıcı değerlendirmede yer alır. Yangın güvenliği her zaman önceliklidir.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): Most deliberate firesetting is not pyromania. Clinical evaluation assesses financial gain, vengeance, substance effects, psychosis, mania, or conduct patterns while keeping fire safety as the top priority.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: ['pyromania'],
    phenomenaIds: [],
    azSlugsTr: []
  },
  {
    conceptKey: 'pgad',
    titleTr: 'Sürekli Genital Uyarılma Bozukluğu (PGAD/GPD)',
    titleEn: 'Persistent Genital Arousal Disorder (PGAD/GPD)',
    plainLanguageQueryTr: 'İstemediğim hâlde sürekli genital uyarılma neden olur?',
    plainLanguageQueryEn: 'Why can persistent unwanted genital sensations occur without sexual desire?',
    expansionBrief: 'PGAD/GPD, pelvik/nörolojik nedenler, ilaç etkileri',
    proposedAddendumTr:
      'Sürekli genital uyarılma bozukluğu/genitopelvik disestezi, istenmeyen ve sıkıntı veren genital duyumlarla ilişkili olabilir; duyum her zaman cinsel istekle birlikte olmaz. Pelvik, nörolojik, dermatolojik, ilaç ilişkili ve psikolojik etkenler dikkatle değerlendirilmelidir. Utandırmayan ve biyopsikososyal bir yaklaşım gereklidir.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): PGAD/genitopelvic dysesthesia involves persistent, unwanted, distressing genital sensations often decoupled from sexual desire. A non-judgmental biopsychosocial workup examines pelvic, neurological, dermatological, medication, and psychological factors.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: [],
    phenomenaIds: ['pgad'],
    azSlugsTr: []
  },
  {
    conceptKey: 'pssd',
    titleTr: 'SSRI Sonrası Cinsel İşlev Değişiklikleri (PSSD)',
    titleEn: 'Post-SSRI Sexual Dysfunction (PSSD)',
    plainLanguageQueryTr: 'SSRI bıraktıktan sonra cinsel sorunlar neden devam eder?',
    plainLanguageQueryEn: 'What are the diagnostic uncertainties around persistent sexual symptoms after SSRI cessation?',
    expansionBrief: 'PSSD; tanısal belirsizlik ve diğer cinsel işlev bozuklukları',
    proposedAddendumTr:
      'PSSD, bazı bireylerde SSRI/SNRI bırakıldıktan sonra da devam ettiği bildirilen cinsel işlev değişiklikleri için kullanılan terimdir. Tanım, nedensellik ve görülme sıklığı konusunda önemli araştırma boşlukları vardır. Depresyon, hormonal etkenler, ilişkisel güçlükler ve diğer ilaçların etkileri ayrıca incelenmelidir; kesin prevalans ya da garanti tedavi iddiasından kaçınılır.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): PSSD describes reported sexual function changes persisting after SSRI/SNRI discontinuation. Significant uncertainties remain regarding case definition, causality, and incidence; depression, endocrine factors, medications, and relational context require careful assessment without claiming fixed prevalence or guaranteed cures.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: [],
    phenomenaIds: ['post-ssri-sexual-dysfunction'],
    azSlugsTr: []
  },
  {
    conceptKey: 'postcoital-dysphoria',
    titleTr: 'Koitus Sonrası Disfori',
    titleEn: 'Postcoital Dysphoria',
    plainLanguageQueryTr: 'Cinsel ilişkiden sonra neden ağlıyorum?',
    plainLanguageQueryEn: 'Why can sudden sadness or crying occur after consensual sexual activity?',
    expansionBrief: 'Koitus sonrası disfori; rıza, duygudurum, travma ayrımı',
    proposedAddendumTr:
      'Koitus sonrası disfori, rızaya dayalı bir cinsel deneyimin ardından bazı kişilerde beklenmedik üzüntü, ağlama veya huzursuzluk ortaya çıkmasını anlatır. Tek bir neden varsayılmaz; duygudurum, ilişki bağlamı, travma öyküsü ve bedensel rahatsızlıklar dikkate alınır. Her yaşantı travmayı veya bir cinsel işlev bozukluğunu kanıtlamaz.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): Postcoital dysphoria refers to unexpected sadness, tearfulness, or restlessness after consensual sexual activity. No single cause is assumed; mood, relational context, somatic comfort, and history are considered without assuming trauma.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: [],
    phenomenaIds: ['postcoital-dysphoria'],
    azSlugsTr: []
  },
  {
    conceptKey: 'exploding-head-syndrome',
    titleTr: 'Patlayan Kafa Sendromu',
    titleEn: 'Exploding Head Syndrome',
    plainLanguageQueryTr: 'Uykuya dalarken kafamda patlama sesi neden oluyor?',
    plainLanguageQueryEn: 'Why can a sudden loud bang sound inside the head while falling asleep?',
    expansionBrief: 'Patlayan kafa sendromu; parasomniler ve nörolojik alarm bulguları',
    proposedAddendumTr:
      'Patlayan kafa sendromu, uykuya dalma veya uyanma geçişinde çok yüksek sesli patlama ya da çarpma duyumu yaşanmasıdır; gerçek dış uyaran yoktur. Çoğu durumda zararsız parasomni olarak değerlendirilir; ancak yeni nörolojik bulgu, nöbet kuşkusu veya şiddetli baş ağrısı eşlik ediyorsa farklı nedenler dışlanmalıdır.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): Exploding head syndrome is a typically benign parasomnia involving a perceived sudden loud bang or crash at sleep-wake transitions without external sound. New focal neurological signs, seizure suspicion, or severe headache require medical differential workup.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: ['exploding-head'],
    phenomenaIds: ['exploding-head-syndrome'],
    azSlugsTr: []
  },
  {
    conceptKey: 'jamais-vu',
    titleTr: 'Jamais Vu',
    titleEn: 'Jamais Vu',
    plainLanguageQueryTr: 'Çok tanıdık bir yer neden birden yabancı geliyor?',
    plainLanguageQueryEn: 'Why can a familiar word, face, or place suddenly feel completely unfamiliar?',
    expansionBrief: 'Jamais vu; stres, epileptik ve dissosiyatif ayırıcı',
    proposedAddendumTr:
      'Jamais vu, kişinin çok tanıdık bir sözcüğü, mekânı veya yüzü kısa süreliğine yabancı hissetmesidir. Yorgunluk ve tekrarlama ile ilişkili olağan yaşantılar görülebilir; sık ve stereotipik epizodlarda epileptik olaylar ve dissosiyatif durumlar da değerlendirilir. Tek başına şizofreni belirtisi değildir.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): Jamais vu is a brief sense that a well-known word, place, or face is unfamiliar. Transient episodes can arise with fatigue or word satiation, while frequent stereotyped events warrant evaluation for temporal-lobe epilepsy or dissociation; it is not diagnostic of schizophrenia.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: ['jamais-vu'],
    phenomenaIds: ['jamais-vu'],
    azSlugsTr: ['jamais-vu-nedir']
  },
  {
    conceptKey: 'rejection-sensitivity',
    titleTr: 'Reddedilme Duyarlılığı',
    titleEn: 'Rejection Sensitivity',
    plainLanguageQueryTr: 'Reddedilmeye neden bu kadar güçlü tepki veriyorum?',
    plainLanguageQueryEn: 'Why does perceived rejection or criticism trigger such intense emotional pain?',
    expansionBrief: 'RSD etiketinin resmî tanı olmaması; DEHB, sosyal kaygı, BPD ayrımı',
    proposedAddendumTr:
      'Reddedilmeye duyarlılık, eleştiri ya da dışlanma olasılığına güçlü duygusal tepki verilmesidir. “Rejection sensitivity dysphoria (RSD)” popüler etiketidir; bağımsız resmî tanı olarak kabul edilmez. DEHB, sosyal anksiyete, depresyon, bağlanma kaygısı ve kişilik örüntüleri farklı düzeylerde rol oynayabilir.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): Rejection sensitivity reflects heightened emotional pain in response to perceived criticism or exclusion. "Rejection sensitive dysphoria (RSD)" is a popular label rather than a formal psychiatric diagnosis; ADHD, social anxiety, depression, attachment anxiety, and personality patterns may contribute.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: [],
    phenomenaIds: ['rejection-sensitivity-intimacy'],
    azSlugsTr: ['reddedilme-duyarliligi']
  },
  {
    conceptKey: 'quiet-bpd',
    titleTr: 'Sessiz Borderline ("Quiet BPD" — Popüler Terim)',
    titleEn: '"Quiet BPD" (Popular Non-Diagnostic Label)',
    plainLanguageQueryTr: 'Sessiz borderline diye resmî bir tanı var mı?',
    plainLanguageQueryEn: 'Is "quiet borderline" an official psychiatric subtype in DSM-5-TR?',
    expansionBrief: 'Quiet BPD popüler etiket; DSM ölçütleri ve içe yönelen belirtiler',
    proposedAddendumTr:
      '“Sessiz borderline” sosyal medyada duyguların dışa vurulmasından çok kişinin kendine yönelmesine atıfta bulunur. DSM-5-TR içinde ayrı bir borderline alt tipi değildir. Yoğun utanç, ilişki dalgalanmaları veya kendini suçlama birçok farklı durumda görülebilir. Tanı, tam klinik örüntü ve ayırıcı değerlendirmeyle konur.',
    proposedAddendumEn:
      'Editorial draft (pending bilingual clinical edit): "Quiet borderline" is an informal social-media term describing inward-directed distress rather than outward reactivity. It is not a distinct subtype in DSM-5-TR; intense shame, self-blame, and relational sensitivity require full differential assessment.',
    doNotOverwriteExistingContent: true,
    requiresDirectSourceReview: true,
    claimVerification: 'editorial_draft_requires_target_specific_sources',
    englishTranslationStatus: 'requires_bilingual_clinical_edit',
    publicationStatus: 'editorial_addendum_pending_review',
    merakIds: [],
    phenomenaIds: [],
    azSlugsTr: ['sessiz-bpd-quiet-borderline-kavrami']
  }
] as const;

export function getExisting20ForMerakId(merakId: string): Existing20DeepeningAddendum | undefined {
  return EXISTING20_DEEPENING_ADDENDA.find((item) => item.merakIds.includes(merakId));
}

export function getExisting20ForPhenomenaId(phenomenaId: string): Existing20DeepeningAddendum | undefined {
  return EXISTING20_DEEPENING_ADDENDA.find((item) => item.phenomenaIds.includes(phenomenaId));
}

export function getExisting20ForAzSlug(slug: string): Existing20DeepeningAddendum | undefined {
  return EXISTING20_DEEPENING_ADDENDA.find((item) => item.azSlugsTr.includes(slug));
}

export function getRare25CrossLinksForAzSlug(slug: string): Rare25CandidateConcept[] {
  return RARE25_CANDIDATE_CONCEPTS.filter(
    (c) =>
      c.canonicalOverlapAz?.slugTr === slug ||
      c.canonicalOverlapAz?.slugEn === slug ||
      c.crossLinks.some(
        (l) =>
          l.collection === 'az' &&
          (l.targetIdTr.endsWith(`/${slug}`) || l.targetIdEn.endsWith(`/${slug}`) || l.targetIdTr === slug)
      )
  );
}

export function getRare25CrossLinksForMerakId(merakId: string, slugTr: string, slugEn: string): Rare25CandidateConcept[] {
  return RARE25_CANDIDATE_CONCEPTS.filter((c) =>
    c.crossLinks.some(
      (l) =>
        l.collection === 'merak' &&
        (l.targetIdTr === slugTr || l.targetIdEn === slugEn || l.targetIdEn === merakId)
    )
  );
}

export function getRare25CrossLinksForPhenomenaCategory(categoryId: string): Rare25CandidateConcept[] {
  const categoryMap: Record<string, string[]> = {
    'perception-cognition': ['newrare2026-13', 'newrare2026-14', 'newrare2026-20', 'newrare2026-21', 'newrare2026-22'],
    'sleep-phenomena': ['newrare2026-18', 'newrare2026-19'],
    'cultural-psychiatry': ['newrare2026-02', 'newrare2026-03', 'newrare2026-15', 'newrare2026-16'],
    'self-consciousness': ['newrare2026-07', 'newrare2026-12'],
    'comparative-studies': ['newrare2026-08', 'newrare2026-11', 'newrare2026-24', 'newrare2026-25']
  };
  const ids = categoryMap[categoryId] || [];
  return RARE25_CANDIDATE_CONCEPTS.filter((c) => ids.includes(c.id));
}

export function extractRare25DomainLabel(url: string, lang: AppLanguage): string {
  const raw = url.trim();
  if (raw.includes('pubmed.ncbi.nlm.nih.gov')) return 'PubMed';
  if (raw.includes('nature.com')) return 'Nature';
  if (raw.includes('sciencedirect.com')) return 'ScienceDirect';
  if (raw.includes('cambridge.org')) return 'Cambridge University Press';
  if (raw.includes('nimh.nih.gov')) return 'NIMH';
  if (raw.includes('autism.org.uk')) return 'National Autistic Society';
  if (raw.includes('msdmanuals.com')) return 'MSD Manuals';
  if (raw.includes('sleepfoundation.org')) return 'Sleep Foundation';
  if (raw.includes('media.mit.edu')) return 'MIT Media Lab';
  if (raw.includes('gottman.com')) return 'The Gottman Institute';
  if (raw.includes('sheffield.ac.uk')) return 'University of Sheffield';
  if (raw.includes('illinois.edu')) return 'University of Illinois Attachment Lab';
  return lang === 'en' ? 'Topic Reference Link' : 'Konu Düzeyi Kaynak Bağlantısı';
}
