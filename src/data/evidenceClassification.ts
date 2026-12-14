// src/data/evidenceClassification.ts
// Bilingual Scientific Evidence Classification, GRADE Certainty, and Methodological Safeguards
// Strictly separates evidence type, certainty, recommendation strength, study design, and applicability.
// Never infers GRADE certainty automatically from publication type; preserves original guideline systems.

export interface BilingualText {
  tr: string;
  en: string;
}

export type EvidenceDescriptorId =
  | 'guideline_recommendation'
  | 'empirical_evidence'
  | 'observational_association'
  | 'expert_consensus'
  | 'theoretical_model'
  | 'emerging_evidence'
  | 'conflicting_evidence'
  | 'insufficient_evidence'
  | 'evidence_against';

export type GradeCertaintyLevel =
  | 'high'
  | 'moderate'
  | 'low'
  | 'very_low'
  | 'not_assessed';

export type RecommendationStrengthId =
  | 'strong_for'
  | 'conditional_for'
  | 'conditional_against'
  | 'strong_against'
  | 'not_rated';

export type ResearchDesignCategory =
  | 'systematic_review_meta'
  | 'rct'
  | 'prospective_cohort'
  | 'case_control_cross_sectional'
  | 'diagnostic_accuracy'
  | 'pharmacovigilance_regulatory'
  | 'qualitative_theoretical';

export interface EvidenceDescriptorMeta {
  id: EvidenceDescriptorId;
  label: BilingualText;
  shortBadge: BilingualText;
  definition: BilingualText;
  clinicalBoundary: BilingualText;
  examples: BilingualText;
}

export interface GradeCertaintyMeta {
  id: GradeCertaintyLevel;
  label: BilingualText;
  definition: BilingualText;
  upgradeOrDowngradeNotes: BilingualText;
}

export interface RecommendationStrengthMeta {
  id: RecommendationStrengthId;
  label: BilingualText;
  direction: 'for' | 'against' | 'neutral';
  definition: BilingualText;
}

export interface StructuredEvidenceAssessment {
  descriptor: EvidenceDescriptorId;
  gradeCertainty: GradeCertaintyLevel;
  recommendationStrength?: RecommendationStrengthId;
  originalGuidelineSystem?: string;
  researchDesign?: ResearchDesignCategory;
  populationAndApplicability: BilingualText;
  limitations: BilingualText;
}

export const SCIENTIFIC_EVIDENCE_DESCRIPTORS: EvidenceDescriptorMeta[] = [
  {
    id: 'guideline_recommendation',
    label: { tr: 'Kılavuz Önerisi', en: 'Guideline Recommendation' },
    shortBadge: { tr: 'Kılavuz Önerisi', en: 'Guideline Rec.' },
    definition: {
      tr: 'Resmi ulusal veya uluslararası uzmanlık dernekleri/kurumları (örn. APA, NICE, CANMAT, WFSBP, TPD) tarafından sistematik kanıt değerlendirmesi ve yarar-zarar dengesi gözetilerek yayımlanan yapılandırılmış klinik öneridir.',
      en: 'Structured clinical action statement issued by an official specialty society or health authority (e.g., APA, NICE, CANMAT, WFSBP) weighing evidence certainty, harms, and patient values.'
    },
    clinicalBoundary: {
      tr: 'Kılavuz önerisi tek başına düzenleyici ilaç ruhsatı (FDA/EMA/TİTCK KÜB endikasyonu) yerine geçmez; özgün kılavuzun kendi derecelendirme sistemi (GRADE, CANMAT Düzey 1-4, WFSBP A-F) korunmalıdır.',
      en: 'Guideline endorsement does not automatically equal regulatory marketing approval (FDA/EMA/TITCK labeling); preserve each guideline’s native grading scale.'
    },
    examples: {
      tr: 'CANMAT 2023 erişkin MDB ilk basamak algoritması; NICE NG225 özkıyım kriz yönetimi.',
      en: 'CANMAT 2023 adult MDD first-line pathway; NICE NG225 self-harm psychosocial triage.'
    }
  },
  {
    id: 'empirical_evidence',
    label: { tr: 'Ampirik (Deneysel) Kanıt', en: 'Empirical Evidence' },
    shortBadge: { tr: 'Ampirik Kanıt', en: 'Empirical' },
    definition: {
      tr: 'Hipotezlerin kontrollü deneyler, randomize kontrollü çalışmalar (RKÇ) veya iyi tasarlanmış prospektif klinik ölçümlerle doğrudan sınanmasından elde edilen veridir.',
      en: 'Findings derived from direct hypothesis testing in controlled experiments, randomized controlled trials (RCTs), or rigorous prospective clinical measurements.'
    },
    clinicalBoundary: {
      tr: 'Ampirik kanıtın varlığı otomatik olarak "Yüksek GRADE kesinliği" anlamına gelmez; yanlılık riski, örneklem büyüklüğü, körleme bozulması ve dış geçerlik ayrıca değerlendirilir.',
      en: 'Empirical testing does not automatically confer High GRADE certainty; risk of bias, sample precision, unblinding, and external validity must be appraised separately.'
    },
    examples: {
      tr: 'CATIE, STAR*D, BALANCE RKÇ verileri; SKYLARK Faz 3 postpartum depresyon denemesi.',
      en: 'CATIE, STAR*D, and BALANCE RCTs; SKYLARK Phase 3 postpartum depression trial.'
    }
  },
  {
    id: 'observational_association',
    label: { tr: 'Gözlemsel İlişki', en: 'Observational Association' },
    shortBadge: { tr: 'Gözlemsel İlişki', en: 'Observational' },
    definition: {
      tr: 'Kohort, vaka-kontrol, kesitsel tarama veya ulusal reçete kayıtları üzerinden saptanan istatistiksel birlikteliklerdir; müdahale rastgele atanmamıştır.',
      en: 'Statistical relationships observed in cohorts, case-control studies, cross-sectional surveys, or national health registries without randomized treatment assignment.'
    },
    clinicalBoundary: {
      tr: 'İlişki (korelasyon), nedensellik (kausasyon) değildir. Endikasyonla karıştırma (confounding by indication), ailesel/genetik karıştırıcılar ve ters nedensellik mutlaka göz önünde bulundurulmalıdır.',
      en: 'Association is not causation. Confounding by indication, shared familial confounding, and reverse causality can produce misleading apparent risks or benefits.'
    },
    examples: {
      tr: 'İskandinav doğum kayıtlarında gebelikte antidepresan maruziyeti ile nörogelişimsel sonuçların kardeş-kontrollü analizi.',
      en: 'Nordic birth-registry sibling-controlled analyses examining prenatal antidepressant exposure.'
    }
  },
  {
    id: 'expert_consensus',
    label: { tr: 'Uzman Konsensüsü', en: 'Expert Consensus' },
    shortBadge: { tr: 'Uzman Konsensüsü', en: 'Consensus' },
    definition: {
      tr: 'Yüksek kaliteli karşılaştırmalı RKÇ’lerin etik, pratik veya nadir görülme nedenleriyle sınırlı olduğu durumlarda çok merkezli klinik uzman panellerinin Delphi veya yapılandırılmış uzlaşı süreçleriyle oluşturduğu çerçevedir.',
      en: 'Structured consensus developed by multidisciplinary specialist panels (e.g., Delphi or task forces) where high-quality RCTs are sparse, impractical, or unethical.'
    },
    clinicalBoundary: {
      tr: 'Uzman konsensüsü klinik güvenlik ve nadir acillerde (örn. malign katatoni, EXTRIP lityum diyaliz eşikleri) vazgeçilmez olsa da doğrudan RKÇ kesinliği olarak sunulmamalıdır.',
      en: 'Essential in rare emergencies (e.g., catatonia, EXTRIP lithium dialysis thresholds), yet must not be mislabeled as high-certainty RCT proof.'
    },
    examples: {
      tr: 'BAP 2023 Katatoni Uzlaşı Kılavuzu; AGNP Terapötik İlaç İzlemi (TDM) Konsensüsü.',
      en: 'BAP 2023 Catatonia Consensus Guidelines; AGNP Therapeutic Drug Monitoring Consensus.'
    }
  },
  {
    id: 'theoretical_model',
    label: { tr: 'Kuramsal Model', en: 'Theoretical Model' },
    shortBadge: { tr: 'Kuramsal Model', en: 'Theoretical' },
    definition: {
      tr: 'Psikopatoloji mekanizmalarını, psikodinamik süreçleri, bilişsel yapıları veya nörobiyolojik devre varsayımlarını açıklamak için geliştirilmiş kavramsal çerçevelerdir.',
      en: 'Conceptual explanatory frameworks describing psychopathology mechanisms, psychodynamic processes, cognitive schemas, or neurobiological circuit hypotheses.'
    },
    clinicalBoundary: {
      tr: 'Kuramsal modeller vaka formülasyonuna rehberlik eder ancak tek başına ampirik etkililik kanıtı değildir; klinik öneri ancak ampirik sınamadan geçtiğinde ayrıştırılır.',
      en: 'Guides clinical case formulation but is distinct from empirical outcome proof; do not conflate theoretical plausibility with confirmed treatment efficacy.'
    },
    examples: {
      tr: 'Psikodinamik savunma hiyerarşisi; biyokimyasal monoamin hipotezinin tarihsel formülasyonu.',
      en: 'Psychodynamic defense hierarchies; classic monoamine circuit hypotheses.'
    }
  },
  {
    id: 'emerging_evidence',
    label: { tr: 'Gelişmekte Olan Kanıt', en: 'Emerging Evidence' },
    shortBadge: { tr: 'Gelişmekte Olan', en: 'Emerging' },
    definition: {
      tr: 'Küçük örneklemli Faz 2 denemeler, tek merkezli ön çalışmalar veya henüz bağımsız replikasyonu tamamlanmamış erken dönem translasyonel bulgulardır.',
      en: 'Preliminary Phase 2 trials, small single-center studies, or early translational findings awaiting independent large-scale replication and long-term safety tracking.'
    },
    clinicalBoundary: {
      tr: 'Rutin birinci basamak klinik uygulama yerine araştırma veya seçilmiş uzmanlık bağlamı olarak etiketlenir; vekil belirteçler hasta-odaklı kesin sonuç gibi sunulmaz.',
      en: 'Investigational rather than routine first-line care; short-term surrogate shifts do not guarantee durable real-world benefit.'
    },
    examples: {
      tr: 'Alkol kullanım bozukluğunda düşük doz semaglutid Faz 2 denemesi (Hendershot ve ark., 2025).',
      en: 'Phase 2 low-dose semaglutide trial in alcohol use disorder (Hendershot et al., 2025).'
    }
  },
  {
    id: 'conflicting_evidence',
    label: { tr: 'Çelişkili Kanıt', en: 'Conflicting Evidence' },
    shortBadge: { tr: 'Çelişkili Kanıt', en: 'Conflicting' },
    definition: {
      tr: 'Benzer klinik sorularda farklı büyük RKÇ’lerin, meta-analizlerin veya uluslararası kılavuz panellerinin birbiriyle örtüşmeyen ya da zıt yönlü sonuçlar bildirdiği durumdur.',
      en: 'Body of research where well-conducted RCTs, meta-analyses, or guideline bodies reach divergent conclusions or discordant effect estimates.'
    },
    clinicalBoundary: {
      tr: 'Tek bir olumlu veya olumsuz çalışmayı cımbızlamak (cherry-picking) yerine heterojenite nedenleri, popülasyon farkları ve kılavuz ayrışmaları açıkça gösterilir.',
      en: 'Must present heterogeneity, population differences, and inter-guideline divergence transparently rather than cherry-picking one trial.'
    },
    examples: {
      tr: 'TSSB kabusları vs genel TSSB belirtilerinde prazosin kanıtları; Bipolar II depresyonda antidepresan kullanımı.',
      en: 'Prazosin in PTSD nightmares vs global PTSD symptoms; antidepressant positioning in Bipolar II depression.'
    }
  },
  {
    id: 'insufficient_evidence',
    label: { tr: 'Yetersiz Kanıt', en: 'Insufficient Evidence' },
    shortBadge: { tr: 'Yetersiz Kanıt', en: 'Insufficient' },
    definition: {
      tr: 'Etkinlik veya zararı güvenilir biçimde tahmin etmek için nicelik veya metodolojik kalite bakımından yeterli klinik verinin henüz bulunmamasıdır.',
      en: 'Existing studies lack adequate sample size, duration, or methodological rigor to establish reliable estimates of benefit or harm.'
    },
    clinicalBoundary: {
      tr: '"Kanıt yetersizliği", "etkisizliğin kanıtı" ile aynı değildir; özellikle gebelik, emzirme ve ağır organ yetmezliği gibi dışlanmış gruplarda sık görülür.',
      en: 'Absence of evidence is not proof of absence of effect—especially common in pregnancy, lactation, and severe organ impairment where trials exclude patients.'
    },
    examples: {
      tr: 'Yeni psikotrop ajanların son dönem böbrek yetmezliği veya emzirmedeki farmakokinetik verileri.',
      en: 'Pharmacokinetics of newer psychotropics in end-stage renal disease or lactation.'
    }
  },
  {
    id: 'evidence_against',
    label: { tr: 'Aleyhte Kanıt (Önerilmez / Zarar)', en: 'Evidence Against (Do Not Use / Harm)' },
    shortBadge: { tr: 'Aleyhte Kanıt', en: 'Evidence Against' },
    definition: {
      tr: 'Kontrollü verilerin veya farmakovijilans kayıtlarının anlamlı klinik yarar eksikliğini ya da net zarar/risk üstünlüğünü gösterdiği müdahalelerdir.',
      en: 'Interventions where controlled data or safety surveillance demonstrate clear lack of benefit or net clinical harm outweighing potential utility.'
    },
    clinicalBoundary: {
      tr: 'Önerilmeme gerekçesi (etkisizlik vs öngörülebilir toksisite/augmentasyon/bağımlılık) ve hangi alt popülasyonda geçerli olduğu açıkça belirtilir.',
      en: 'Explicitly document whether recommendation against stems from lack of efficacy or net harm/toxicity and define affected populations.'
    },
    examples: {
      tr: 'NICE NG225: Özkıyım riski kararında tek başına skorlama aracı kullanılmaması; AASM 2025: HBS’de standart dopamin agonisti aleyhine öneri; travma sonrası tek seans debriefing.',
      en: 'NICE NG225 against standalone suicide risk-prediction tools; AASM 2025 against routine dopamine agonists in RLS; single-session trauma debriefing.'
    }
  }
];

export const GRADE_CERTAINTY_LEVELS: GradeCertaintyMeta[] = [
  {
    id: 'high',
    label: { tr: 'Yüksek Kesinlik (High)', en: 'High Certainty' },
    definition: {
      tr: 'Gerçek etkinin tahmin edilen etkiye çok yakın olduğundan yüksek düzeyde eminiz; ileri araştırmaların güveni değiştirme olasılığı düşüktür.',
      en: 'Very confident that the true effect lies close to the estimate of the effect; further research is unlikely to change confidence.'
    },
    upgradeOrDowngradeNotes: {
      tr: 'Tipik olarak düşük yanlılıklı, tutarlı ve kesin çok merkezli RKÇ sentezlerinden gelir; hiçbir kaynak türüne otomatik atanmaz.',
      en: 'Typically derived from low-bias, consistent, precise RCT syntheses; never assigned automatically by publication format.'
    }
  },
  {
    id: 'moderate',
    label: { tr: 'Orta Kesinlik (Moderate)', en: 'Moderate Certainty' },
    definition: {
      tr: 'Etki tahminine orta düzeyde güveniyoruz; gerçek etki büyük olasılıkla tahmine yakındır ancak anlamlı farklılık olasılığı vardır.',
      en: 'Moderately confident in the effect estimate: the true effect is likely close, though a substantial difference remains possible.'
    },
    upgradeOrDowngradeNotes: {
      tr: 'RKÇ’lerde tek bir GRADE alanından (örn. körleme eksikliği, orta heterojenite veya kesinlik azlığı) puan düşürülmesi sık nedenidir.',
      en: 'Common when RCT bodies are downgraded one level (e.g., risk of bias, inconsistency, or imprecision).'
    }
  },
  {
    id: 'low',
    label: { tr: 'Düşük Kesinlik (Low)', en: 'Low Certainty' },
    definition: {
      tr: 'Etki tahminine güvenimiz sınırlıdır; gerçek etki tahmin edilenden belirgin biçimde farklı olabilir.',
      en: 'Confidence in the effect estimate is limited: the true effect may be substantially different from the estimate.'
    },
    upgradeOrDowngradeNotes: {
      tr: 'İki alan puan düşürülmüş RKÇ’ler veya ek yükseltme ölçütü olmayan iyi yürütülmüş gözlemsel çalışmalar bu basamakta başlar.',
      en: 'Applies to doubly downgraded RCTs or well-conducted observational studies without large-effect upgrades.'
    }
  },
  {
    id: 'very_low',
    label: { tr: 'Çok Düşük Kesinlik (Very Low)', en: 'Very Low Certainty' },
    definition: {
      tr: 'Etki tahminine güvenimiz çok azdır; gerçek etki büyük olasılıkla tahmin edilenden belirgin şekilde farklıdır.',
      en: 'Very little confidence in the effect estimate: the true effect is likely to be substantially different.'
    },
    upgradeOrDowngradeNotes: {
      tr: 'Küçük vaka serileri, ciddi yanlılık riski olan tek kollu çalışmalar veya dolaylı vekil sonlanımlar.',
      en: 'Small case series, serious risk of bias in observational cohorts, or indirect surrogate outcomes.'
    }
  },
  {
    id: 'not_assessed',
    label: { tr: 'GRADE Değerlendirmesi Yapılmamış (Not Assessed)', en: 'Not Assessed (GRADE)' },
    definition: {
      tr: 'İlgili kaynak resmi bir GRADE tablosu sunmamıştır (örn. ders kitabı, düzenleyici KÜB veya kendi derecelendirme sistemini kullanan kılavuz).',
      en: 'No formal GRADE rating has been performed or extracted (e.g., textbooks, regulatory labels, or guidelines using native scales such as CANMAT Level 1–4 or WFSBP A–F).'
    },
    upgradeOrDowngradeNotes: {
      tr: 'Eksik GRADE puanı platform tarafından sentetik olarak tahmin edilmez; özgün kılavuz sistemi aynen gösterilir.',
      en: 'Missing GRADE ratings are never synthesized algorithmically; native guideline grading scales remain intact.'
    }
  }
];

export const RECOMMENDATION_STRENGTH_LABELS: RecommendationStrengthMeta[] = [
  {
    id: 'strong_for',
    label: { tr: 'Güçlü Öneri (Lehine)', en: 'Strong Recommendation For' },
    direction: 'for',
    definition: {
      tr: 'İyi bilgilendirilmiş hastaların büyük çoğunluğu için arzu edilen etkiler istenmeyen etkilerden açıkça ağır basar.',
      en: 'Desirable consequences clearly outweigh undesirable consequences for the vast majority of informed patients.'
    }
  },
  {
    id: 'conditional_for',
    label: { tr: 'Koşullu / Zayıf Öneri (Lehine)', en: 'Conditional / Weak Recommendation For' },
    direction: 'for',
    definition: {
      tr: 'Yarar-zarar dengesi yakındır veya kanıt kesinliği sınırlıdır; ortak karar alma ve hasta tercihleri belirleyicidir.',
      en: 'Benefits and harms are closely balanced or certainty is lower; shared decision-making and patient preferences are pivotal.'
    }
  },
  {
    id: 'conditional_against',
    label: { tr: 'Koşullu / Zayıf Öneri (Aleyhine)', en: 'Conditional / Weak Recommendation Against' },
    direction: 'against',
    definition: {
      tr: 'Çoğu hastada standart kullanım önerilmez; ancak özgül klinik koşullarda sınırlı istisnalar değerlendirilebilir.',
      en: 'Not recommended for routine standard use in most patients, though selected exceptions may apply.'
    }
  },
  {
    id: 'strong_against',
    label: { tr: 'Güçlü Öneri (Aleyhine)', en: 'Strong Recommendation Against' },
    direction: 'against',
    definition: {
      tr: 'Zarar, etkisizlik veya ciddi güvenlik riski nedeniyle kullanılmaması önerilir.',
      en: 'Clear net harm, lack of efficacy, or serious safety risk justifies recommending against use.'
    }
  },
  {
    id: 'not_rated',
    label: { tr: 'Derecelendirilmemiş', en: 'Not Rated' },
    direction: 'neutral',
    definition: {
      tr: 'Tanımlayıcı ders kitabı, düzenleyici etiket veya derecelendirme içermeyen metodolojik çerçeve.',
      en: 'Descriptive textbook, regulatory labeling document, or methodological framework without formal strength grading.'
    }
  }
];

export const EVIDENCE_METHODOLOGY_SAFEGUARDS: {
  id: string;
  title: BilingualText;
  rule: BilingualText;
}[] = [
  {
    id: 'no-auto-grade',
    title: {
      tr: 'Yayın Türünden Otomatik GRADE Ataması Yapılmaz',
      en: 'No Automatic GRADE Certainty Assignment by Source Type'
    },
    rule: {
      tr: 'Bir belgenin "meta-analiz" veya "kılavuz" olması otomatik Yüksek GRADE kesinliği sağlamaz. Özgün kılavuzların kendi kanıt skalaları (CANMAT Düzey 1–4, WFSBP A–F, Oxford CEBM) bozulmadan korunur.',
      en: 'Being labeled a meta-analysis or guideline never auto-grants High GRADE certainty. Native guideline scales (CANMAT Level 1–4, WFSBP A–F, Oxford CEBM) are preserved intact.'
    }
  },
  {
    id: 'association-vs-causation',
    title: {
      tr: 'İlişki (Korelasyon) ≠ Nedensellik',
      en: 'Observational Association Does Not Equal Causation'
    },
    rule: {
      tr: 'Gözlemsel kohort ve kayıt çalışmalarında endikasyonla karıştırma (confounding by indication) ve ailesel etkenler nedeniyle saptanan birliktelikler nedensel ilaç etkisi olarak sunulmaz.',
      en: 'Associations in registries and observational cohorts remain hypothesis-generating or contextual unless confounding by indication and familial factors are rigorously controlled.'
    }
  },
  {
    id: 'theory-vs-empirical',
    title: {
      tr: 'Kuramsal Model ≠ Ampirik Klinik Etkinlik',
      en: 'Theoretical Model vs Empirical Clinical Evidence'
    },
    rule: {
      tr: 'Nörobiyolojik reseptör varsayımları veya psikodinamik/bilişsel formülasyon modelleri, klinik sonlanım verisi üreten randomize veya gözlemsel çalışmalardan ayrı etiketlenir.',
      en: 'Receptor hypotheses and psychodynamic/cognitive conceptual models are labeled distinctly from empirical clinical outcome trials.'
    }
  },
  {
    id: 'regulatory-vs-guideline',
    title: {
      tr: 'Düzenleyici Ruhsat (FDA/EMA/TİTCK) ≠ Kılavuz Önerisi',
      en: 'Regulatory Approval vs Clinical Guideline Recommendation'
    },
    rule: {
      tr: 'Resmi KÜB/SmPC ruhsat endikasyonu, kutu uyarısı veya farmakovijilans kısıtlaması (örn. valproat PPP, klozapin ANC) ile uzmanlık kılavuzunun basamak sıralaması farklı hukuki/klinik statüdedir.',
      en: 'Statutory labeling and boxed safety mandates (FDA/EMA/TITCK) differ from specialty guideline step rankings; off-label consensus use is distinguished from approved indications.'
    }
  },
  {
    id: 'bibliographic-vs-fulltext',
    title: {
      tr: 'Bibliyografik Doğrulama ≠ Tam Metin Klinik Denetim',
      en: 'Bibliographic Verification vs Full-Text Review'
    },
    rule: {
      tr: 'Kayıtların yayınevi/kurum kimliği (bibliyografik doğrulama) ile tüm bölümlerin tam metin klinik incelemesi ayrı izlenir; doğrulanmamış baskı veya kimlik numaraları asla tahmin edilmez.',
      en: 'Bibliographic record verification is tracked separately from complete full-text review; uncertain editions, ISBNs, or DOIs are explicitly marked pending rather than guessed.'
    }
  }
];
