export type MethodologyDomain =
  | 'study_designs'
  | 'effect_measures'
  | 'bias_validity'
  | 'evidence_synthesis'
  | 'diagnostic_accuracy';

export interface ResearchMethodologyConcept {
  id: string;
  domain: MethodologyDomain;
  titleTr: string;
  titleEn: string;
  definitionTr: string;
  definitionEn: string;
  exampleTr: string;
  exampleEn: string;
  pitfallTr: string;
  pitfallEn: string;
  references: string[];
  links?: {
    label: string;
    url: string;
    kind?: 'doi' | 'pmid' | 'publisher';
  }[];
}

export const METHODOLOGY_DOMAIN_LABELS: Record<
  MethodologyDomain,
  { tr: string; en: string }
> = {
  study_designs: { tr: 'Araştırma Tasarımları', en: 'Trial & Study Designs' },
  effect_measures: { tr: 'Etki Büyüklüğü & Risk', en: 'Effect & Risk Measures' },
  bias_validity: { tr: 'Yanlılık, İstatistik & Geçerlik', en: 'Bias, Inference & Validity' },
  evidence_synthesis: { tr: 'Kanıt Sentezi & Kılavuzlar', en: 'Evidence Synthesis & GRADE' },
  diagnostic_accuracy: { tr: 'Tanısal Test Doğruluğu', en: 'Diagnostic Test Metrics' }
};

export const RESEARCH_METHODOLOGY_DATA: ResearchMethodologyConcept[] = [
  {
    id: 'rct-randomization',
    domain: 'study_designs',
    titleTr: 'Randomize Kontrollü Çalışma (RKÇ / RCT) & Gizlenmiş Atama',
    titleEn: 'Randomized Controlled Trial (RCT) & Allocation Concealment',
    definitionTr: 'Katılımcıların şans eseri tedavi veya kontrol koluna atanmasıyla bilinen ve bilinmeyen karıştırıcı etkenlerin (confounders) gruplar arasında dengelenmesini sağlayan nedensellik altın standardıdır.',
    definitionEn: 'Experimental design using random sequence generation and allocation concealment to balance measured and unmeasured confounders across arms.',
    exampleTr: 'Yeni bir SSRI’ın veya BDT protokolünün bekleme listesi/plasebo karşısında PHQ-9 puan düşüşünü 8. haftada kıyaslaması.',
    exampleEn: 'Randomizing MDD outpatients to antidepressant vs matched placebo pill over 8 weeks with blinded raters.',
    pitfallTr: 'Katılımcılar çok seçilmişse (komorbiditesiz, intihar riski dışlanmış) dış geçerlik (genellenebilirlik) düşer; ayrıca gerçekçi aktif psikoterapi körlemesi her zaman mümkün değildir.',
    pitfallEn: 'Strict exclusion criteria limit real-world generalizability; psychotherapy trials cannot easily double-blind therapists and patients.',
    references: ['CONSORT Statement', 'Cochrane Handbook']
  },
  {
    id: 'double-blind-and-placebo',
    domain: 'study_designs',
    titleTr: 'Çift Körleme (Double-Blind) & Plasebo / Aktif Kontrol',
    titleEn: 'Double-Blinding, Placebo Control & Unblinding Bias',
    definitionTr: 'Hem katılımcının hem de değerlendiren klinisyenin hangi kolda olduğunu bilmemesi; beklenti yanlılığını (performance/detection bias) azaltır.',
    definitionEn: 'Masking treatment assignment from both participants and outcome assessors to minimize expectancy and measurement distortion.',
    exampleTr: 'Güçlü dissosiyasyon yapan ketamin veya belirgin sedasyon yapan antipsikotiklerde hastanın aktif kolda olduğunu tahmin etmesi (functional unblinding).',
    exampleEn: 'Pronounced acute dissociation (ketamine) or sedation reveals active assignment despite identical packaging.',
    pitfallTr: 'Psikiyatri denemelerinde yüksek plasebo yanıtı gerçek etki farkını maskeleyebilir ya da yan etki profili körlemeyi bozabilir.',
    pitfallEn: 'Functional unblinding by recognizable side effects inflates perceived subjective treatment superiority.',
    references: ['FDA Psychiatric Clinical Trial Guidance']
  },
  {
    id: 'cohort-vs-case-control',
    domain: 'study_designs',
    titleTr: 'Prospektif Kohort vs Vaka–Kontrol Çalışması',
    titleEn: 'Prospective Cohort vs Case–Control Studies',
    definitionTr: 'Kohort maruziyeti olan/olmayan grupları ileriye dönük izleyip hastalık gelişimini ölçerken; vaka–kontrol hali hazırda tanısı olanlarla sağlıklı kontrollerin geçmiş kayıtlarını geriye dönük kıyaslar.',
    definitionEn: 'Cohorts follow exposed vs unexposed individuals forward for incidence; case–control starts with cases/controls and looks backward at prior exposures.',
    exampleTr: 'Doğum kohortunda gebelik ilaç maruziyeti sonrası çocuk gelişimini izlemek (kohort) vs tamamlanmış nadir nörogelişimsel olgularda geçmiş reçeteyi incelemek (vaka–kontrol).',
    exampleEn: 'Following 50,000 births longitudinally (cohort) vs comparing past exposures in matched registry pairs (case–control).',
    pitfallTr: 'Gözlemsel çalışmalarda endikasyonla karıştırma (confounding by indication) sık görülür: ilacı alan grup zaten daha ağır hastadır!',
    pitfallEn: 'Confounding by indication occurs when sicker patients disproportionately receive medications linked afterward to worse outcomes.',
    references: ['STROBE Statement', 'Rothman Modern Epidemiology']
  },
  {
    id: 'cross-sectional-limit',
    domain: 'study_designs',
    titleTr: 'Kesitsel Çalışma (Cross-Sectional): Yaygınlık & Ters Nedensellik',
    titleEn: 'Cross-Sectional Survey: Prevalence vs Reverse Causation',
    definitionTr: 'Tek bir zaman diliminde hem maruziyeti hem sonucu ölçen anlık fotoğraf tasarımıdır; prevalans verir ancak zaman sırasını (nedenselliği) kanıtlayamaz.',
    definitionEn: 'Single-timepoint snapshot estimating prevalence and associations without establishing temporal order.',
    exampleTr: '"Sosyal medya süresi yüksek gençlerde depresyon skoru yüksek" kesitsel bulgusu: ekran mı depresyon yaptı, yoksa deprese/yalnız gençler mi daha çok ekrana sığındı?',
    exampleEn: 'Observing high screen time and low mood simultaneously cannot tell whether screens caused distress or distress drove screen escape.',
    pitfallTr: 'Kesitsel anketlerden "X, Y’ye yol açıyor" şeklinde nedensel başlık çıkarmak temel araştırma hatasıdır.',
    pitfallEn: 'Cannot differentiate cause from consequence (reverse causality).',
    references: ['STROBE Cross-Sectional Checklist']
  },
  {
    id: 'crossover-and-stepped-wedge',
    domain: 'study_designs',
    titleTr: 'Çapraz Geçiş (Crossover) & Doğal Deney / Kardeş Kontrollü Tasarım',
    titleEn: 'Crossover Trials & Sibling-Comparison Natural Experiments',
    definitionTr: 'Crossover’da her katılımcı yıkanma (washout) sonrası her iki tedaviyi de sırayla alır; kardeş/aynı-birey karşılaştırması ise paylaşılan aile ve genetik faktörleri kontrol eder.',
    definitionEn: 'Within-subject comparisons eliminate fixed individual/familial confounding across exposed vs unexposed siblings or periods.',
    exampleTr: 'Kardeş-kontrollü İskandinav kayıt çalışmaları, gebelikte antidepresan ile otizm arasındaki yüzeyel ilişkinin genetik/ailesel karıştırıcılardan kaynaklandığını göstermiştir.',
    exampleEn: 'Nordic sibling-discordant studies clarified familial confounding behind apparent prenatal antidepressant–ASD associations.',
    pitfallTr: 'Taşma (carryover) etkisi veya kalıcı iyileşme sağlayan tedavilerde crossover uygun değildir.',
    pitfallEn: 'Crossover breaks down if first-period treatment causes lasting remission or inadequate washout.',
    references: ['Sujan et al. JAMA Antidepressant Sibling Study']
  },
  {
    id: 'non-inferiority-trial',
    domain: 'study_designs',
    titleTr: 'Eşit Etkinlik (Non-Inferiority) vs Üstünlük (Superiority) Denemesi',
    titleEn: 'Non-Inferiority vs Superiority Trials',
    definitionTr: 'Üstünlük çalışması yeni tedavinin eskiden "daha iyi" olduğunu ararken; non-inferiority yeni tedavinin standart tedaviden belirlenen dar bir sınır (margin) kadar kötü olmadığını göstermeyi hedefler.',
    definitionEn: 'Tests whether a newer/safer intervention is no worse than an established standard by more than a pre-specified clinical margin.',
    exampleTr: 'Dijital rehberli BDT’nin yüz yüze BDT’den kabul edilebilir fark içinde kalıp kalmadığını ölçmek.',
    exampleEn: 'Evaluating whether internet-delivered CBT falls within a predefined clinical margin of face-to-face CBT.',
    pitfallTr: 'Kötü yürütülen ve düşük uyumlu çalışmalar iki tedaviyi birbirine benzeterek sahte "eşitlik" sonucu üretebilir; bu nedenle burada hem ITT hem Per-Protocol analiz birlikte bakılır.',
    pitfallEn: 'Sloppy execution biases results toward false non-inferiority; inspect both Per-Protocol and ITT.',
    references: ['CONSORT Non-Inferiority Extension']
  },
  {
    id: 'ecological-and-mendelian-randomization',
    domain: 'study_designs',
    titleTr: 'Ekolojik Yanılgı vs Mendelyen Randomizasyon (MR)',
    titleEn: 'Ecological Fallacy vs Mendelian Randomization',
    definitionTr: 'Grup/ülke düzeyi korelasyonları bireye atfetmek ekolojik yanılgıdır; Mendelyen Randomizasyon ise doğuştan gelen genetik varyantları araç değişken (instrumental variable) olarak kullanarak karıştırıcıları azaltır.',
    definitionEn: 'Ecological fallacy wrongly infers individual risk from aggregate population data; Mendelian randomization leverages germline genetic variants to probe causal hypotheses.',
    exampleTr: 'Ülke bazında D vitamini veya kafein tüketimi ile intihar oranı kıyaslamak ekolojiktir; MR ise sigara genetiği üzerinden depresyon riskini sınar.',
    exampleEn: 'Testing smoking predisposition variants vs depression risk using MR when ethical RCT randomization is impossible.',
    pitfallTr: 'MR’da pleiotropi (bir genin başka yolakları etkilemesi) nedensellik varsayımını bozabilir.',
    pitfallEn: 'Horizontal pleiotropy violates MR instrumental assumptions.',
    references: ['Davey Smith & Hemani MR Principles']
  },
  {
    id: 'relative-vs-absolute-risk',
    domain: 'effect_measures',
    titleTr: 'Göreceli Risk (RRR/RRI) vs Mutlak Risk Farkı (ARR/ARI)',
    titleEn: 'Relative Risk (RRR/RRI) vs Absolute Risk Difference (ARR/ARI)',
    definitionTr: 'RRR (Göreceli Risk Azalması) ve ARR (Mutlak Risk Azalması) yarar/risk düşüşünü; RRI (Göreceli Risk Artışı) ve ARI (Mutlak Risk Artışı) ise yan etki veya risk artışını ölçer. Göreceli oranlar düşük bazal olay sıklığında mutlak klinik farkı olduğundan büyük gösterebilir.',
    definitionEn: 'RRR and ARR measure risk reductions, whereas RRI (Relative Risk Increase) and ARI (Absolute Risk Increase) measure harm or risk increases. Relative metrics can make small baseline absolute changes look dramatic.',
    exampleTr: 'Zarar örneği: Bir yan etki %0,1’den %0,2’ye çıkarsa RRI %100 artıştır ama ARI yalnızca %0,1 (0,1 yüzde puanı; 1.000 kişide 1 ek vaka) artmıştır. Yarar örneği: Olay %2’den %1’e inerse RRR %50’dir, ancak ARR %1 (1 yüzde puanı; NNT = 100) düzeyindedir.',
    exampleEn: 'Harm example: An event rising from 0.1% to 0.2% is a 100% RRI (RR = 2.0) yet only a 0.1% ARI (0.1 percentage points; 1 extra event per 1,000). Benefit example: Dropping from 2% to 1% is a 50% RRR yet a 1% ARR (1 percentage point; NNT = 100).',
    pitfallTr: 'Bazal mutlak riski vermeden yalnızca RRR veya RRI sunan başlıklar yarar veya zararı abartır; mutlaka ARR/ARI ve NNT/NNH birlikte okunmalıdır.',
    pitfallEn: 'Reporting RRR or RRI without baseline absolute risk exaggerates benefits or harms; always evaluate ARR/ARI alongside NNT/NNH.',
    references: ['CEBM Absolute vs Relative Risk']
  },
  {
    id: 'odds-ratio-vs-risk-ratio-vs-hr',
    domain: 'effect_measures',
    titleTr: 'Odds Ratio (OR) vs Risk Ratio (RR) vs Hazard Ratio (HR)',
    titleEn: 'Odds Ratio (OR) vs Relative Risk (RR) vs Hazard Ratio (HR)',
    definitionTr: 'RR olasılık oranıdır, OR bahis (odds) oranıdır (sık olaylarda RR’den büyük görünür); HR ise zaman içinde olay gerçekleşme hızını (sağkalım/relaps eğrisi) ölçer.',
    definitionEn: 'RR compares cumulative probabilities, OR compares odds (inflating magnitude when outcomes are common >10%), and HR tracks instantaneous event rates over follow-up time.',
    exampleTr: 'Depresyonda remisyon oranı %40 iken OR=2.0 olması riskin iki katına çıktığı anlamına GELMEZ; HR ise 12 aylık nüks zamanını karşılaştırır.',
    exampleEn: 'In a trial where 45% respond, an OR of 2.0 exaggerates the RR (~1.38); HR tracks time-to-relapse across survival curves.',
    pitfallTr: 'Sık görülen psikiyatrik sonuçlarda (>%10) OR’yi doğrudan "katı" (RR) diye okumak etkiyi şişirir.',
    pitfallEn: 'Interpreting common-outcome Odds Ratios as Risk Ratios overstates true effect size.',
    references: ['BMJ Statistics Notes: OR vs RR']
  },
  {
    id: 'nnt-and-nnh',
    domain: 'effect_measures',
    titleTr: 'NNT (Tedavi Edilmesi Gereken Sayı) & NNH (Zarar Sayısı)',
    titleEn: 'Number Needed to Treat (NNT) & Number Needed to Harm (NNH)',
    definitionTr: 'NNT = 1 / ARR: Fazladan 1 hastada yanıt/remisyon elde etmek için kaç kişiyi tedavi etmek gerektiğini gösterir (küçük NNT daha güçlü etki); NNH ise 1 ek yan etki çıkması için tedavi edilen sayıdır (büyük NNH daha güvenli).',
    definitionEn: 'NNT (=1/ARR) measures how many patients must receive treatment for one additional favorable outcome; NNH tracks one additional adverse event.',
    exampleTr: 'İdame lityumun bipolar relaps önlemede NNT’si ~3–4 (çok güçlü), akut antidepresanda plasebo üzeri yanıt NNT’si genellikle 6–9 civarıdır.',
    exampleEn: 'Maintenance lithium yields NNT ~3–4 for relapse prevention, whereas acute antidepressant vs placebo NNT is often 6–9.',
    pitfallTr: 'NNT karşılaştırma yapılan gruba (plasebo vs aktif ilaç) ve takip süresine doğrudan bağlıdır—iki ayrı çalışmanın NNT’si doğrudan kıyaslanmaz.',
    pitfallEn: 'NNT is strictly anchored to baseline control risk and trial duration; do not compare unstandardized NNT across disparate studies.',
    references: ['Citrome LHH / NNT Clinical Guides', 'CEBM EBM Tools']
  },
  {
    id: 'cohens-d-hedges-g-smd',
    domain: 'effect_measures',
    titleTr: 'Standartlaştırılmış Etki Büyüklüğü (Cohen’s d / Hedges’ g / SMD)',
    titleEn: 'Standardized Mean Difference (Cohen’s d & Hedges’ g)',
    definitionTr: 'Farklı ölçeklerin (örn. HAM-D ve MADRS) farkını standart sapma birimine çevirir. Kabaca 0.2 küçük, 0.5 orta, 0.8 büyük etki sayılır; Hedges’ g küçük örneklemler için düzeltilmiştir.',
    definitionEn: 'Expresses mean difference between arms in pooled standard deviation units, enabling pooling across distinct scales (0.2 small, 0.5 moderate, 0.8 large).',
    exampleTr: 'Cipriani meta-analizinde antidepresanların genel ortalama SMD’si ~0.30 iken ağır depresyonda klinik fark büyür, psikoterapide ise bekleme listesi kontrolüne göre d yükselir.',
    exampleEn: 'Antidepressants show pooled SMD ~0.30 vs placebo overall—with larger differences in severe MDD—while waitlist controls inflate psychotherapy d.',
    pitfallTr: '"İstatistiksel olarak anlamlı" (p<0.05) dev örneklemde d=0.08 bile çıkabilir; oysa klinik olarak anlamlı fark (MCID) ayrı sorulur.',
    pitfallEn: 'Tiny clinically irrelevant effects achieve p<0.001 in huge samples; always inspect SMD magnitude and MCID.',
    references: ['Cochrane SMD Interpretation', 'Cuijpers Waitlist Control Inflation']
  },
  {
    id: 'confidence-interval-vs-p-value',
    domain: 'bias_validity',
    titleTr: '%95 Güven Aralığı (CI) vs p-Değeri',
    titleEn: '95% Confidence Interval (CI) vs p-Value Misconceptions',
    definitionTr: 'p-değeri sıfır hipotezi doğruysa bu veya daha uç sonucun şansla çıkma olasılığıdır (hipotezin doğru olma olasılığı DEĞİLDİR!); %95 CI ise gerçek etki büyüklüğünün hassasiyet aralığını verir.',
    definitionEn: 'A p-value reflects data incompatibility under the null hypothesis—not probability the hypothesis is true. A 95% CI shows the plausible magnitude and precision range.',
    exampleTr: 'OR=1.5 (%95 CI 1.01–2.22) ile OR=1.5 (%95 CI 0.99–2.27) klinik olarak neredeyse aynıdır; sırf p=0.048 vs 0.054 diye biri "mucize" diğeri "çöp" ilan edilmez.',
    exampleEn: 'An HR of 1.35 (95% CI 0.99–1.84, p=0.06) shares near-identical clinical uncertainty with 1.35 (95% CI 1.01–1.80, p=0.04).',
    pitfallTr: 'Çoklu karşılaştırmalarda p-hacking (anlamlı çıkana kadar alt grup tarama) sahte pozitif patlaması yaratır.',
    pitfallEn: 'Dichotomizing p<0.05 ("cliff effect") and unadjusted subgroup p-hacking produce non-replicable false positives.',
    references: ['ASA Statement on P-Values', 'NEJM Statistical Reporting']
  },
  {
    id: 'statistical-vs-clinical-significance-mcid',
    domain: 'bias_validity',
    titleTr: 'İstatistiksel Anlamlılık vs Klinik Anlamlı Fark (MCID)',
    titleEn: 'Statistical Significance vs Minimal Clinically Important Difference (MCID)',
    definitionTr: 'Büyük örneklemde istatistiksel fark (p<0.001) hastanın yaşam kalitesinde hissedilir bir değişim yaratmayabilir; hastanın gerçekten fark ettiği en küçük iyileşme eşiğine MCID denir.',
    definitionEn: 'Statistical p<0.05 confirms non-zero mean difference given sample size, whereas MCID quantifies the smallest score shift perceptible and meaningful to patients.',
    exampleTr: 'N=5.000 kişilik çalışmada uyku süresinin 4 dakika uzaması p<0.001 çıkabilir ama hasta için klinik fark sıfırdır.',
    exampleEn: 'A 1.1-point HAM-D difference in 2,000 patients is statistically significant yet falls below typical ~3-point MCID.',
    pitfallTr: 'İlaç veya dijital uygulama pazarlamasında küçük puan farkları MCID belirtilmeden "etkili" diye sunulabilir.',
    pitfallEn: 'Beware statistically significant biomarker/app endpoints lacking clinically meaningful functional gains.',
    references: ['Moncrieff & Kirsch MCID Debates', 'CONSORT Patient-Reported Outcomes']
  },
  {
    id: 'type1-type2-power',
    domain: 'bias_validity',
    titleTr: 'Tip I (α) Hata, Tip II (β) Hata & İstatistiksel Güç (Power)',
    titleEn: 'Type I Error, Type II Error & Statistical Power',
    definitionTr: 'Tip I hata (yanlış pozitif) gerçekte olmayan etkiyi var sanmaktır; Tip II hata (yanlış negatif) ise yetersiz örneklem nedeniyle gerçek etkiyi kaçırmaktır (Güç = 1 - β, genellikle ≥%80 hedeflenir).',
    definitionEn: 'Type I (alpha) falsely rejects a true null; Type II (beta) fails to detect a real effect due to underpowered sample size (target power 1-beta >= 80%).',
    exampleTr: 'Yalnızca 24 hastayla yapılan bir pilot çalışmada istatistiksel anlamlılık çıkmaması ilacın etkisiz olduğunu değil, çalışmanın güçsüz (underpowered) olduğunu gösterir.',
    exampleEn: 'An n=20 pilot showing p=0.22 cannot prove equivalence—nor does a tiny significant study have high positive predictive value.',
    pitfallTr: 'Düşük güçlü (small-sample) çalışmalarda "anlamlı" çıkan etkiler genellikle abartılı büyüklükte tahmin edilir (Winner’s Curse).',
    pitfallEn: 'Underpowered studies with significant hits suffer from the Winner’s Curse effect-size inflation.',
    references: ['Button et al. Power Failure in Neuroscience (Nat Rev Neurosci)']
  },
  {
    id: 'itt-vs-per-protocol',
    domain: 'bias_validity',
    titleTr: 'Intention-to-Treat (ITT) vs Per-Protocol (PP) Analizi',
    titleEn: 'Intention-to-Treat (ITT) vs Per-Protocol Analysis',
    definitionTr: 'ITT başlangıçta randomize edilen HERKESİ yan etkiyle ilacı bıraksa bile atandığı grupta analiz eder (gerçek yaşam ve randomizasyonu korur); PP yalnızca protokolü tam bitirenleri analiz eder.',
    definitionEn: 'ITT analyzes every participant in their originally randomized arm regardless of dropout/nonadherence, preserving baseline randomization; Per-Protocol restricts to completers.',
    exampleTr: 'Yan etki yüzünden %40 hastanın terk ettiği bir ilacın sadece kalanları (PP) gösterildiğinde ilaç mükemmel görünebilir; ITT bu iyimser yanılgıyı önler.',
    exampleEn: 'If 35% drop out due to nausea or worsening, Per-Protocol completer analysis overstates real-world effectiveness.',
    pitfallTr: 'Yüksek terk (attrition) oranı varsa kayıp verinin nasıl doldurulduğu (LOCF vs MMRM/multiple imputation) mutlaka kontrol edilmelidir.',
    pitfallEn: 'Inspect missing-data handling (LOCF biases differently from mixed-effects MMRM).',
    references: ['CONSORT Attrition & ITT Guidelines']
  },
  {
    id: 'selection-attrition-recall-bias',
    domain: 'bias_validity',
    titleTr: 'Seçim (Berkson), Terk (Attrition) & Hatırlama (Recall) Yanlılıkları',
    titleEn: 'Selection, Attrition, Hawthorne & Recall Biases',
    definitionTr: 'Seçim yanlılığı örneklemin toplumu temsil etmemesi (ör. sadece üçüncü basamak üniversite kliniği), terk yanlılığı gruplar arası farklı kopuş, hatırlama yanlılığı ise hasta grupların geçmişi daha yoğun hatırlamasıdır.',
    definitionEn: 'Systematic distortions from non-representative recruitment (Berkson/selection), differential dropout (attrition), observation reactivity (Hawthorne), or retrospective memory asymmetry (recall bias).',
    exampleTr: 'Depresyon hastaları geçmiş çocukluk olumsuz anılarını o anki duygudurum uyumlu bellek yanlılığı nedeniyle sağlıklı kontrollere kıyasla farklı oranda hatırlayabilir (recall bias).',
    exampleEn: 'Hospitalized samples exhibit inflated comorbidity (Berkson fallacy) compared with community epidemiology.',
    pitfallTr: 'Anket çalışmalarında >%20–30 takip kaybı sonuçların güvenilirliğini ciddi zayıflatır.',
    pitfallEn: 'Differential dropout >20% threatens internal validity in psychiatric trials.',
    references: ['Catalogue of Bias (Oxford CEBM)']
  },
  {
    id: 'publication-bias-funnel-plot',
    domain: 'evidence_synthesis',
    titleTr: 'Yayın Yanlılığı (Publication Bias) & Huni Grafiği (Funnel Plot)',
    titleEn: 'Publication Bias, File-Drawer Effect & Funnel Plots',
    definitionTr: 'Pozitif çıkan çalışmaların dergilerde yayımlanıp negatif/nötr çalışmaların çekmecede kalmasıdır; Turner (NEJM 2008) FDA kayıtlı antidepresan denemelerinin yayımlananlardan daha mütevazı fark gösterdiğini ortaya koymuştur.',
    definitionEn: 'Selective publication of positive trials while null trials stay unpublished ("file-drawer effect"), detectable via asymmetry on funnel plots or trial-registry audits (ClinicalTrials.gov).',
    exampleTr: 'Turner ve ark. yayımlanmış literatürde antidepresanların %94’ünün pozitif göründüğünü, ancak FDA’nın gizli kalmamış tüm dosyaları eklendiğinde oranın %51’e indiğini belgelemiştir.',
    exampleEn: 'Turner et al. (NEJM) compared FDA trial registries against published journals, revealing marked selective outcome and publication bias.',
    pitfallTr: 'Pre-registrasyonu olmayan tekil olumlu yayınlar dikkatle yorumlanır.',
    pitfallEn: 'Always check preregistered primary outcomes on ClinicalTrials.gov / ISRCTN.',
    references: ['Turner et al. NEJM 2008', 'Egger Funnel Plot Asymmetry']
  },
  {
    id: 'regression-to-the-mean',
    domain: 'bias_validity',
    titleTr: 'Ortalamaya Doğru Gerileme (Regression to the Mean)',
    titleEn: 'Regression to the Mean in Episodic Fluctuations',
    definitionTr: 'Hastalar tedaviye veya çalışmaya genellikle belirtilerin en zirve yaptığı kötü haftada başvurur; doğal biyolojik dalgalanma nedeniyle hiçbir şey yapılmasa bile sonraki haftalarda ortalama bir miktar düzelme eğilimindedir.',
    definitionEn: 'Extreme baseline scores captured at peak symptom crisis naturally drift closer to the individual’s average on re-measurement, mimicking treatment response in uncontrolled pre–post series.',
    exampleTr: 'Kontrol grubu olmayan "önce–sonra" tek kollu açık etiket bir takviye çalışmasındaki iyileşmenin önemli kısmı ortalamaya gerileme ve plasebodur.',
    exampleEn: 'Uncontrolled single-arm depression series mistake spontaneous cyclical improvement for specific drug efficacy.',
    pitfallTr: 'Kontrol kolu olmadan yapılan ön-test / son-test tasarımları etkililik kanıtı sayılmaz.',
    pitfallEn: 'Pre–post observational improvements require parallel randomized controls to isolate true treatment effect.',
    references: ['Barnett et al. Regression to the Mean (IJE)']
  },
  {
    id: 'confounding-vs-effect-modification',
    domain: 'bias_validity',
    titleTr: 'Karıştırıcı Etken (Confounder) vs Etki Değiştirici (Moderator)',
    titleEn: 'Confounding vs Effect Modification (Moderation) & Mediation',
    definitionTr: 'Karıştırıcı etken hem maruziyeti hem sonucu etkileyip sahte ilişki yaratır (elimine edilir); moderatör etkinin yönünü/gücünü değiştiren alt gruptur; mediatör ise etkinin geçtiği mekanistik ara basamaktır.',
    definitionEn: 'A confounder distorts causal association and must be adjusted; a moderator alters effect magnitude across subgroups; a mediator lies on the causal mechanistic pathway.',
    exampleTr: 'Ağır sigara kullanımı hem kahve tüketimini hem mortaliteyi artıran karıştırıcıdır; başlangıç şiddeti antidepresan yanıtını değiştiren moderatördür; uyku düzelmesi depresyon iyileşmesinin kısmi mediatörüdür.',
    exampleEn: 'Smoking confounds coffee–mortality; baseline depression severity moderates drug–placebo separation.',
    pitfallTr: 'Nedensel yol üzerindeki bir mediatöre istatistiksel olarak "ayarlama" yapmak gerçek etkiyi yanlışlıkla sıfırlayabilir (overadjustment).',
    pitfallEn: 'Adjusting for an intermediate mediator obscures true total treatment effects.',
    references: ['VanderWeele Causal Mediation & Confounding']
  },
  {
    id: 'systematic-review-vs-meta-vs-nma',
    domain: 'evidence_synthesis',
    titleTr: 'Sistematik Derleme vs Meta-Analiz vs Ağ Meta-Analizi (NMA)',
    titleEn: 'Systematic Review vs Pairwise Meta-Analysis vs Network Meta-Analysis (NMA)',
    definitionTr: 'Sistematik derleme şeffaf protokolle (PRISMA) tüm kanıtları tarar; meta-analiz sonuçları nicel havuzlar; Ağ Meta-Analizi (NMA) doğrudan başa baş kıyaslanmamış ilaçları ortak kıyaslayıcı (plasebo) üzerinden dolaylı sıralar.',
    definitionEn: 'Systematic reviews exhaustively synthesize literature (PRISMA); meta-analyses quantitatively pool estimates; NMA combines direct head-to-head and indirect network comparisons.',
    exampleTr: 'Cipriani (2018) 21 antidepresan veya Huhn (2019) 32 antipsikotik NMA çalışmaları doğrudan kıyaslanmamış ajanları ortak ağda karşılaştırmıştır.',
    exampleEn: 'Lancet NMAs rank 21 antidepressants or 32 antipsychotics across direct and indirect trials.',
    pitfallTr: '"Çöp girerse çöp çıkar": Zayıf, yanlı veya heterojen çalışmaları havuzlamak meta-analiz sonucu üretse de kesinlik (GRADE) düşüktür; NMA’da geçişlilik (transitivity) şarttır.',
    pitfallEn: 'NMA validity depends on transitivity across trial populations; SUCRA rankings exaggerate tiny uncertain gaps.',
    references: ['PRISMA 2020 Statement', 'Cipriani & Huhn Lancet NMAs']
  },
  {
    id: 'heterogeneity-i2-forest-plot',
    domain: 'evidence_synthesis',
    titleTr: 'Heterojenite (I²), Orman Grafiği (Forest Plot) & Sabit vs Rastgele Etkiler',
    titleEn: 'Heterogeneity (I²), Forest Plots & Fixed vs Random Effects',
    definitionTr: 'Forest plot her çalışmanın etki tahmini ve güven aralığını elmas (pooled) özetle birlikte çizer. I² çalışmalardaki tutarsızlığın %0–100 ne kadarının şans dışı gerçek farktan geldiğini gösterir (>%50–75 yüksek heterojenite).',
    definitionEn: 'Forest plots visualize study-level estimates and pooled diamonds; I² quantifies between-study inconsistency beyond chance, guiding random-effects modeling when populations/doses vary.',
    exampleTr: 'Farklı terapi yoğunlukları içeren psikoterapi meta-analizinde I²=%78 çıkarsa yalnızca tek ortalama skora değil alt grup sebeplerine ve tahmin aralığına (prediction interval) bakılır.',
    exampleEn: 'High I² (>75%) signals clinical/methodological diversity where prediction intervals outperform single summary means.',
    pitfallTr: 'Yüksek heterojenitede yalnızca sabit-etki (fixed-effect) modeli kullanmak güven aralıklarını yapay olarak daraltır.',
    pitfallEn: 'Using fixed-effect pooling amid substantial heterogeneity yields falsely narrow CIs.',
    references: ['Higgins et al. BMJ I² Heterogeneity']
  },
  {
    id: 'grade-framework',
    domain: 'evidence_synthesis',
    titleTr: 'GRADE Kanıt Kesinliği vs Öneri Gücü (Güçlü / Koşullu)',
    titleEn: 'GRADE Certainty of Evidence & Strength of Recommendations',
    definitionTr: 'GRADE sistemi kanıt kesinliğini 4 düzeyde (Yüksek, Orta, Düşük, Çok Düşük) derecelendirir; yanlılık riski, tutarsızlık, dolaylılık, kesinlik azlığı ve yayın yanlılığı puan düşürür.',
    definitionEn: 'GRADE rates evidence certainty (High/Moderate/Low/Very Low) separately from recommendation strength (Strong vs Conditional), weighing balance of benefits, harms, and patient values.',
    exampleTr: 'Düşük yanlılıklı büyük RKÇ tutarlıysa "Yüksek kesinlik", ancak yan etkiler veya yüksek maliyet varsa öneri yine "Koşullu" olabilir.',
    exampleEn: 'Can differentiate high certainty of modest efficacy from conditional clinical recommendations when harms/costs are substantial.',
    pitfallTr: 'Kılavuzlarda "kanıt eksikliği" ile "etkisizlik kanıtı" aynı şey değildir; bazı güçlü acil güvenlik önerileri etik nedenlerle düşük kanıtlı gözlemlere dayanabilir.',
    pitfallEn: 'Absence of RCT evidence (e.g., emergency life-saving interventions) is not proof of ineffectiveness.',
    references: ['GRADE Working Group Guidelines (BMJ)']
  },
  {
    id: 'sensitivity-specificity-ppv-npv',
    domain: 'diagnostic_accuracy',
    titleTr: 'Duyarlılık (Sensitivite), Özgüllük (Spesifite), PPV & NPV',
    titleEn: 'Sensitivity, Specificity, PPV & NPV (Prevalence Dependence)',
    definitionTr: 'Duyarlılık gerçek hastaları yakalama oranı (taramada yüksek istenir); Özgüllük sağlamları ayırt etme oranı (doğrulamada yüksek istenir). Pozitif Öngörü Değeri (PPV) toplum prevalansına bağlıdır.',
    definitionEn: 'Sensitivity rules OUT (SnNOut), Specificity rules IN (SpPIn); PPV and NPV depend heavily on underlying clinical prevalence (Bayes theorem).',
    exampleTr: 'Prevalansı %2 olan nadir bir tabloda %90 duyarlı/özgüllüklü bir test bile pozitif çıktığında aslında çoğu vaka YANLIŞ POZİTİF (düşük PPV ~%15) olacaktır!',
    exampleEn: 'Even a 90%-specific screening test yields mostly false positives (low PPV) in low-prevalence general community settings.',
    pitfallTr: 'Bir tarama ölçeğinin (örn. PHQ-9 veya MDQ) pozitif çıkması tek başına tanı değildir; yüksek yanlış pozitif nedeniyle klinik görüşme şarttır.',
    pitfallEn: 'Positive self-report scores (e.g., MDQ, PHQ-9) cannot substitute for structured diagnostic interviews.',
    references: ['STARD Diagnostic Accuracy Standards']
  },
  {
    id: 'roc-curve-and-auc',
    domain: 'diagnostic_accuracy',
    titleTr: 'ROC Eğrisi, AUC & Kesme Noktası (Cut-off) Seçimi',
    titleEn: 'ROC Curve, Area Under the Curve (AUC) & Threshold Trade-offs',
    definitionTr: 'ROC eğrisi farklı kesme eşiklerinde duyarlılık ile yanlış pozitif oranını (1-özgüllük) çizer; AUC=0.5 yazı-tura şansı, AUC≥0.80 iyi ayırt etme gücüdür.',
    definitionEn: 'Plots sensitivity vs 1-specificity across thresholds; AUC=0.5 equals random chance while >=0.80 reflects strong discrimination.',
    exampleTr: 'İntihar taramasında eşiği düşürürsen duyarlılık artar ama yanlış alarm artar; kesme noktası klinik maliyete göre seçilir.',
    exampleEn: 'Lowering cutoffs prioritizes capture over specificity in suicide screening while raising false-positive workload.',
    pitfallTr: 'Dengesiz örneklemlerde (nadir olaylar) yüksek AUC yine de kötü Pozitif Öngörü (PR-AUC) gizleyebilir.',
    pitfallEn: 'ROC-AUC can look optimistic in rare events where Precision-Recall AUC reveals poor PPV.',
    references: ['Fawcett ROC Analysis Tutorial']
  },
  {
    id: 'reliability-vs-validity-kappa',
    domain: 'bias_validity',
    titleTr: 'Güvenirlik (Kappa/Cronbach α) vs Geçerlik (Yapı/Kriter)',
    titleEn: 'Psychometric Reliability (Kappa, ICC, α) vs Construct Validity',
    definitionTr: 'Güvenirlik ölçümün tutarlılığıdır (Cohen’s κ değerlendiriciler arası uyum, test-tekrar test); Geçerlik ise testin gerçekten ölçmeyi iddia ettiği şeyi ölçüp ölçmediğidir.',
    definitionEn: 'Reliability assesses measurement consistency (inter-rater Kappa, ICC, test–retest), whereas validity establishes whether an instrument measures its intended clinical construct.',
    exampleTr: 'Her defasında 5 kilo fazla tartan bozuk baskül %100 "güvenilir" (tutarlı) ama "geçersiz"dir; benzer şekilde Cronbach alfa >0.95 ölçek maddelerinin gereksiz tekrarına işaret edebilir.',
    exampleEn: 'A consistently biased scale is reliable yet invalid; excessive Cronbach α >0.95 signals item redundancy rather than broader validity.',
    pitfallTr: 'İki farklı dilde kelime kelimesine çevrilen ölçek kendi toplumunda psikometrik doğrulama (validation) yapılmadan geçerli sayılmaz.',
    pitfallEn: 'Literal translation without local psychometric validation invalidates cutoff interpretation.',
    references: ['COSMIN Psychometric Standards']
  },
  {
    id: 'real-world-evidence-vs-efficacy',
    domain: 'study_designs',
    titleTr: 'Efficacy (İdeal Deney Koşulu) vs Effectiveness (Gerçek Yaşam RWE)',
    titleEn: 'Efficacy (Explanatory RCT) vs Effectiveness (Pragmatic / RWE)',
    definitionTr: 'Efficacy sıkı seçilmiş ideal RKÇ hastalarında "ilaç ideal şartta çalışır mı?"yı, Effectiveness (Pragmatik çalışma / Elektronik Sağlık Kaydı RWE) ise çoklu ek hastalıklı gerçek poliklinikte "gerçek dünyada işe yarar mı?"yı ölçer.',
    definitionEn: 'Efficacy tests whether an intervention works under idealized explanatory RCT conditions; Effectiveness evaluates performance in routine comorbid clinical care.',
    exampleTr: 'STAR*D ve CATIE pragmatik çalışmaları, ideal faz III denemelerinden daha mütevazı gerçek yaşam remisyon ve yüksek ilaç değiştirme oranları göstermiştir.',
    exampleEn: 'Pragmatic trials like CATIE and STAR*D uncovered real-world discontinuation and switching dynamics obscured in rigid phase III trials.',
    pitfallTr: 'Gerçek yaşam veri tabanlarında (EHR) reçete edilme ile ilacı gerçekten yutma aynı şey değildir.',
    pitfallEn: 'Prescription fills in registry RWE do not confirm ingestion or dose fidelity.',
    references: ['PRECIS-2 Pragmatic Trial Tool', 'CATIE & STAR*D Designs']
  },
  {
    id: 'replication-crisis-preregistration',
    domain: 'evidence_synthesis',
    titleTr: 'Tekrarlanabilirlik Krizi, Ön Kayıt (Pre-registration) & HARKing',
    titleEn: 'Replication Crisis, Pre-registration & Avoiding HARKing',
    definitionTr: 'Veriyi gördükten sonra hipotezi sonradan uydurup baştan öngörmüş gibi sunmaya HARKing denir. Ön kayıt (OSF / ClinicalTrials) birincil sonlanım noktasının veri toplanmadan kilitlenmesini sağlar.',
    definitionEn: 'HARKing (Hypothesizing After Results are Known) turns exploratory noise into false confirmations; pre-registration locks primary endpoints and analysis plans ahead of data inspection.',
    exampleTr: '2015 Open Science Collaboration psikoloji replikasyon projesi ve nörogörüntüleme BWAS çalışmalarının küçük örneklem uyarısı alanı kökten dönüştürmüştür.',
    exampleEn: 'Registered Reports and Marek et al. (Nature) neuroimaging power thresholds reshaped modern psychiatric biomarker standards.',
    pitfallTr: 'Ön kayıtsız ikincil analizler ancak yeni araştırma için "hipotez doğurucu" (exploratory) kabul edilir.',
    pitfallEn: 'Treat unregistered secondary outcomes strictly as hypothesis-generating.',
    references: ['Open Science Collaboration (Science 2015)', 'Marek et al. Nature 2022']
  },
  {
    id: 'conflict-of-interest-sponsorship',
    domain: 'evidence_synthesis',
    titleTr: 'Finansman Kaynağı, Çıkar Çatışması & Aktif İlaç Doz Eşitliği',
    titleEn: 'Sponsorship Bias & Comparator Dose Fairness in Trials',
    definitionTr: 'Endüstri veya geliştirici (psychotherapy allegiance) destekli çalışmalarda yeni müdahale lehine sonuç çıkma olasılığı daha yüksektir—özellikle rakip ilacın suboptimal düşük ya da aşırı yüksek yan etkili dozda verilmesiyle.',
    definitionEn: 'Industry funding or psychotherapy researcher allegiance correlates with favorable outcomes, sometimes mediated by subtherapeutic or overly toxic comparator dosing.',
    exampleTr: 'Eski antipsikotik haloperidolün yüksek 20 mg dozda kullanılıp yeni ilacın "çok daha az EPS yaptığı" sonucuna varılması klasik doz adaletsizliği örneğidir.',
    exampleEn: 'Comparing a novel antipsychotic against excessive 20 mg/day haloperidol artificially inflates tolerability advantage.',
    pitfallTr: 'Bağımsız finansmanlı (NIH/NIHR/akademik) replikasyon ve çıkar çatışması beyanı her klinik çalışmada kontrol edilmelidir.',
    pitfallEn: 'Verify independent replication, comparator fairness, and COIs across both drug and psychotherapy trials.',
    references: ['Cochrane Sponsorship Bias Review', 'Munder Researcher Allegiance']
  },
  {
    id: 'hawthorne-nocebo-effects',
    domain: 'bias_validity',
    titleTr: 'Plasebo, Nosebo & Hawthorne (Gözlemci) Etkileri',
    titleEn: 'Placebo, Nocebo & Hawthorne Effects in Clinical Care',
    definitionTr: 'Plasebo beklenti, ritüel ve terapötik bakım yoluyla iyileşmeyi güçlendirirken; Nosebo olumsuz beklenti yüzünden inert maddede dahi gerçek yan etki hissedilmesidir. Hawthorne ise gözlemlendiğini bilmenin performansı iyileştirmesidir.',
    definitionEn: 'Placebo drives therapeutic improvement from expectation and clinical care rituals; Nocebo induces genuine distress/side effects from negative expectation; Hawthorne alters behavior from being studied.',
    exampleTr: 'Hasta bilgilendirmesi yaparken dengesiz korku yaratmak yerine gerçekçi sıklık oranları vermek ("100 kişiden 90’ında görülmez") nosebo kaynaklı erken ilacı bırakmayı azaltır.',
    exampleEn: 'Positive framing of side-effect likelihood ("90% do not experience this") reduces nocebo-driven discontinuation.',
    pitfallTr: '"Plasebo = hastalık sahteymiş" demek yanlıştır; beklenti ağrıda ve affekte gerçek endojen opioid/dopamin yollarını etkiler.',
    pitfallEn: 'Placebo responses reflect real neurobiological/relational modulation and never disprove symptom validity.',
    references: ['Benedetti Placebo & Nocebo Neurobiology']
  },
  {
    id: 'regression-logistic-linear-survival',
    domain: 'bias_validity',
    titleTr: 'Doğrusal/Lojistik Regresyon & Cox Sağkalım Analizi',
    titleEn: 'Linear, Logistic & Cox Proportional Hazards Modeling',
    definitionTr: 'Doğrusal regresyon sürekli puanları (PHQ-9), lojistik regresyon ikili olayları (remisyon evet/hayır), Cox modeli ise olayın zamanını (relapsa kadar geçen ay) birden fazla eşdeğişkeni kontrol ederek modeller.',
    definitionEn: 'Linear models continuous outcomes, logistic models binary odds, and Cox models time-to-event hazard ratios while adjusting multiple covariates simultaneously.',
    exampleTr: '12 aylık nüks süresini analiz ederken yalnızca yıl sonu yüzdesine bakmak yerine çalışmadan erken ayrılanları (censoring) hesaba katan Kaplan–Meier ve Cox analizi gerekir.',
    exampleEn: 'Kaplan–Meier curves and Cox models incorporate censored follow-up times rather than losing early dropouts.',
    pitfallTr: 'Çok az olay varken (örn. 15 vaka) modele 10 değişken sokmak aşırı uyum (overfitting) üretir.',
    pitfallEn: 'Insufficient events-per-variable causes unstable overfitted regression estimates.',
    references: ['Harrell Regression Modeling Strategies']
  },
  {
    id: 'ai-ml-overfitting-external-validation',
    domain: 'diagnostic_accuracy',
    titleTr: 'Yapay Zeka / Makine Öğrenmesi Modellerinde Dış Geçerlik & Sızıntı',
    titleEn: 'Clinical AI / ML Models: Data Leakage & External Validation',
    definitionTr: 'Bir makine öğrenmesi modeli eğitim verisini ezberlerse (overfitting) veya test verisinden bilgi sızarsa (data leakage) dahili doğruluk %95 çıkar ama başka hastanede (dış geçerlik) %55’e çökebilir.',
    definitionEn: 'ML prediction tools trained on single cohorts often fail external validation in new clinics due to overfitting, dataset shift, or inadvertent train–test leakage.',
    exampleTr: 'İntihar veya psikoz öngörüsü iddia eden bir dijital aracın farklı ülkede/hastanede bağımsız olarak sınanmamış olması klinik kullanımını engeller.',
    exampleEn: 'High internal cross-validation AUC frequently drops sharply when tested on an independent geographic cohort.',
    pitfallTr: 'TRIPOD-AI ve PROBAST standartlarını sağlamayan "yapay zeka ruhsal tanı koyuyor" iddiaları henüz klinik pratik dışıdır.',
    pitfallEn: 'Require TRIPOD-AI external validation and prospective impact trials before trusting predictive models.',
    references: ['TRIPOD+AI Guidelines (BMJ 2024)', 'PROBAST Risk of Bias']
  },
  {
    id: 'surrogate-vs-patient-important-outcomes',
    domain: 'evidence_synthesis',
    titleTr: 'Vekil Belirteç (Surrogate) vs Hasta İçin Anlamlı Sonuç',
    titleEn: 'Surrogate Markers vs Patient-Important Clinical Outcomes',
    definitionTr: 'fMRI sinyal değişimi, kortizol veya 2 puanlık ölçek kayması vekil belirteçtir; hastanın işe/okula dönüşü, uyku kalitesi, yaşam doyumu ve güvenlik ise hasta-odaklı birincil sonuçlardır.',
    definitionEn: 'Neuroimaging changes or short-term scale points are surrogate proxies; daily functioning, quality of life, sustained remission, and safety represent patient-important outcomes.',
    exampleTr: 'Amigdalada BOLD sinyali %8 düştü demek, hastanın günlük yaşamda agorafobiden kurtulup metroya binebildiği anlamına her zaman gelmez.',
    exampleEn: 'Decreased amygdala BOLD reactivity does not automatically guarantee meaningful social or occupational recovery.',
    pitfallTr: 'Preklinik/vekil belirteç sonuçları doğrudan klinik başarı gibi sunulmamalıdır.',
    pitfallEn: 'Do not mistake surrogate biomarker shifts for established functional clinical recovery.',
    references: ['GRADE Outcome Importance Framework']
  },
  {
    id: 'diagnostic-likelihood-ratios',
    domain: 'diagnostic_accuracy',
    titleTr: 'Olabilirlik Oranları (LR+ / LR-) & Klinik Fagan Nomogramı',
    titleEn: 'Likelihood Ratios (LR+ / LR-) & Pre-test to Post-test Probability',
    definitionTr: 'LR+ (= Duyarlılık / [1 - Özgüllük]) test pozitifken hastalık olasılığını kaç kat artırdığını gösterir (LR+ > 10 güçlü tanısal artış); LR- ise negatif testte düşüş gücünü verir (LR- < 0.1 güçlü dışlama).',
    definitionEn: 'LR+ and LR- convert clinical pre-test suspicion into post-test probability independently of baseline prevalence.',
    exampleTr: 'Şiddetli aile öyküsü + antidepresanla hipomani (yüksek test öncesi olasılık) varsa yapılandırılmış görüşme çok farklı son olasılık üretir.',
    exampleEn: 'Combining pretest family history with high LR+ clinical signs shifts diagnostic certainty more accurately than any checklist alone.',
    pitfallTr: 'LR bağımsız görünse de klinik spektrum yanlılığı (spectrum bias) ağır vakalarda oranları yapay yükseltebilir.',
    pitfallEn: 'Spectrum bias from extreme case–control comparisons artificially inflates likelihood ratios.',
    references: ['McGee Evidence-Based Physical Diagnosis']
  },
  {
    id: 'qualitative-mixed-methods-psychiatry',
    domain: 'study_designs',
    titleTr: 'Nitel (Qualitative) & Karma Yöntem Araştırmaları',
    titleEn: 'Qualitative & Mixed-Methods Research in Mental Health',
    definitionTr: 'Nicel sayılar "ne kadar?" sorusunu yanıtlarken, nitel yöntemler (tematik analiz, fenomenoloji) hastanın ilacı neden bıraktığı, iyileşmeyi (CHIME) nasıl deneyimlediği gibi "neden ve nasıl?" sorularını çözer.',
    definitionEn: 'Qualitative inquiry (thematic/phenomenological analysis) clarifies lived experiences, barriers to adherence, and cultural meaning—complementing quantitative RCT metrics in mixed-methods designs.',
    exampleTr: 'Depo antipsikotik reddini azaltmak için hastalarla odak grup görüşmeleri yapıp damgalama ve kontrol kaybı temalarını çıkarmak.',
    exampleEn: 'Interviewing patients who discontinued antidepressants uncovers emotional blunting and alliance barriers missed by checklists.',
    pitfallTr: 'Nitel araştırmadan istatistiksel yüzdelik genelleme çıkarılmaz; amacı bağlamsal derinliktir.',
    pitfallEn: 'Qualitative themes illuminate mechanisms and meaning rather than epidemiological prevalence.',
    references: ['COREQ Qualitative Reporting Standards', 'NICE Service User Experience']
  },
  {
    id: 'appraisal-taxonomy-distinction',
    domain: 'evidence_synthesis',
    titleTr: 'Raporlama Kalitesi vs Yanlılık Riski vs Metodolojik Kalite vs Kanıt Kesinliği vs Öneri Gücü',
    titleEn: 'Reporting Quality vs Risk of Bias vs Methodological Quality vs Evidence Certainty vs Recommendation Strength',
    definitionTr: 'Bu beş kavram sıklıkla karıştırılır: (1) Raporlama kalitesi (PRISMA, CONSORT, STROBE, TRIPOD+AI) yazarların ne yaptığını eksiksiz yazıp yazmadığını ölçer; (2) Yanlılık riski (RoB 2, ROBINS-I, QUADAS-2, PROBAST+AI) bulguların sistematik hata içerme olasılığını değerlendirir; (3) Metodolojik kalite (AMSTAR 2, AGREE II, COSMIN) derleme, kılavuz veya ölçek geliştirme titizliğini inceler; (4) Kanıt kesinliği (GRADE) tüm çalışma gövdesine duyulan güveni puanlar; (5) Öneri gücü ise yarar-zarar, maliyet ve hasta değerlerini birlikte tartar.',
    definitionEn: 'Five distinct appraisal constructs: (1) Reporting quality (PRISMA, CONSORT, STROBE, TRIPOD+AI) checks disclosure completeness; (2) Risk of bias (RoB 2, ROBINS-I, QUADAS-2, PROBAST+AI) evaluates internal validity distortion; (3) Methodological quality (AMSTAR 2, AGREE II, COSMIN) assesses review/guideline/instrument rigor; (4) Evidence certainty (GRADE) rates confidence across outcomes; (5) Recommendation strength weighs benefits, harms, equity, and patient preferences.',
    exampleTr: 'Bir RKÇ CONSORT kontrol listesine %100 uygun raporlanmış olsa bile yüksek hasta kaybı veya körleme bozulması nedeniyle RoB 2’de "yüksek yanlılık riski" alabilir; benzer şekilde Yüksek GRADE kesinliğine sahip bir etki dar yarar-zarar farkı nedeniyle yalnızca "koşullu öneri" alabilir.',
    exampleEn: 'An RCT with 100% CONSORT reporting compliance can still rate High Risk of Bias on RoB 2 due to differential attrition; likewise, High GRADE certainty can still yield a Conditional recommendation when harms closely balance benefits.',
    pitfallTr: 'Raporlama kontrol listesini (örn. PRISMA veya STROBE puanı) yanlılık riski ya da kanıt kalitesi skoru gibi kullanmak temel metodolojik hatadır.',
    pitfallEn: 'Never misuse a reporting checklist (PRISMA, CONSORT, STROBE) as a risk-of-bias score or quality scale.',
    references: ['EQUATOR Network Reporting Standards', 'GRADE Working Group', 'Cochrane Handbook'],
    links: [
      { label: 'EQUATOR Network', url: 'https://www.equator-network.org/', kind: 'publisher' },
      { label: 'GRADE Working Group', url: 'https://www.gradeworkinggroup.org/', kind: 'publisher' }
    ]
  },
  {
    id: 'agree-ii-guidelines',
    domain: 'evidence_synthesis',
    titleTr: 'AGREE II (Klinik Uygulama Kılavuzları Değerlendirme Aracı)',
    titleEn: 'AGREE II (Appraisal of Guidelines for Research & Evaluation II)',
    definitionTr: 'Klinik uygulama kılavuzlarının geliştirme sürecindeki metodolojik titizlik ve şeffaflığı 6 alan (kapsam ve amaç, paydaş katılımı, geliştirme titizliği, sunum netliği, uygulanabilirlik, editoryal bağımsızlık) ve 23 madde üzerinden değerlendiren uluslararası standart araçtır.',
    definitionEn: 'International tool assessing clinical practice guideline methodological rigor and transparency across 6 domains (Scope & Purpose, Stakeholder Involvement, Rigour of Development, Clarity, Applicability, Editorial Independence) and 23 items.',
    exampleTr: 'İki farklı depresyon veya TSSB kılavuzunu kıyaslarken sistematik arama stratejisi, çıkar çatışması beyanı ve güncelleme prosedürünün şeffaflığını AGREE II alan puanlarıyla incelemek.',
    exampleEn: 'Comparing two mood-disorder guidelines on systematic search rigor, conflict-of-interest governance, and external review transparency using AGREE II.',
    pitfallTr: 'AGREE II yalnızca kılavuz geliştirme sürecinin kalitesini ve şeffaflığını ölçer; tekil klinik önerilerin bilimsel doğruluğunu doğrudan puanlamaz.',
    pitfallEn: 'AGREE II appraises guideline development quality and reporting—not the clinical validity of individual clinical recommendations themselves.',
    references: ['Brouwers MC et al. CMAJ (AGREE II, 2010)'],
    links: [
      { label: 'AGREE Trust', url: 'https://www.agreetrust.org/', kind: 'publisher' }
    ]
  },
  {
    id: 'amstar-2-reviews',
    domain: 'evidence_synthesis',
    titleTr: 'AMSTAR 2 (Sistematik Derleme Metodolojik Kalite Değerlendirmesi)',
    titleEn: 'AMSTAR 2 (Critical Appraisal Tool for Systematic Reviews)',
    definitionTr: 'Hem randomize hem randomize olmayan müdahale çalışmalarını içeren sistematik derlemelerin metodolojik kalitesini 16 madde (protokol ön kaydı, kapsamlı tarama, dışlanan çalışma gerekçesi, RoB değerlendirmesi, yayın yanlılığı dahil 7 kritik alan) üzerinden "Yüksek, Orta, Düşük, Kritik Düşük" olarak sınıflandırır.',
    definitionEn: '16-item appraisal instrument for systematic reviews of randomized and non-randomized studies, classifying overall confidence in review findings (High, Moderate, Low, Critically Low) based on 7 critical domains.',
    exampleTr: 'Bir SSRI veya BDT meta-analizinde protokol kaydı (PROSPERO) yapılmamışsa ve yayın yanlılığı incelenmemişse AMSTAR 2 güven derecesi düşürülür.',
    exampleEn: 'An antidepressant meta-analysis lacking PROSPERO registration, Risk of Bias integration, and publication-bias assessment is downgraded on AMSTAR 2.',
    pitfallTr: 'AMSTAR 2 sistematik derlemenin yürütülme kalitesini ölçer; derlemeye giren tekil çalışmaların iç geçerliği için RoB 2 / ROBINS-I sonuçlarına ayrıca bakılmalıdır.',
    pitfallEn: 'AMSTAR 2 evaluates review methodology rather than replacing individual-study Risk of Bias tools.',
    references: ['Shea BJ et al. BMJ (AMSTAR 2, 2017)'],
    links: [
      { label: 'AMSTAR Official Tool', url: 'https://amstar.ca/', kind: 'publisher' }
    ]
  },
  {
    id: 'rob-2-rcts',
    domain: 'bias_validity',
    titleTr: 'Cochrane RoB 2 (Randomize Çalışmalar İçin Yanlılık Riski Aracı)',
    titleEn: 'Cochrane RoB 2 (Risk of Bias 2 for Randomized Trials)',
    definitionTr: 'Randomize kontrollü çalışmaların iç geçerliğini sonuç bazında 5 alan (randomizasyon süreci, hedeflenen müdahalelerden sapma, kayıp veri, sonuç ölçümü, raporlanan sonucun seçimi) üzerinden "Düşük risk", "Bazı endişeler" veya "Yüksek yanlılık riski" olarak değerlendiren güncel Cochrane standardıdır.',
    definitionEn: 'Outcome-level Cochrane framework assessing internal validity of RCTs across 5 domains (randomization process, deviations from intended interventions, missing outcome data, outcome measurement, selective reporting) as Low, Some Concerns, or High risk of bias.',
    exampleTr: 'Körlemenin kolay bozulduğu psikiyatri denemelerinde (örn. belirgin sedasyon/disosiyasyon) değerlendirici körlemesi ve kayıp veri yönetimi RoB 2 puanını doğrudan belirler.',
    exampleEn: 'In psychiatric trials where side effects risk unblinding, RoB 2 isolates outcome-measurement distortion and differential attrition per endpoint.',
    pitfallTr: 'RoB 2 çalışmanın tamamına değil, spesifik bir sonlanım noktasına (ör. 8. hafta remisyon vs yan etki bırakma) uygulanır.',
    pitfallEn: 'RoB 2 assesses specific trial outcomes rather than assigning a single blanket score to an entire paper.',
    references: ['Sterne JAC et al. BMJ (RoB 2, 2019)'],
    links: [
      { label: 'Cochrane Risk of Bias Tools', url: 'https://www.riskofbias.info/', kind: 'publisher' }
    ]
  },
  {
    id: 'robins-i-nonrandomized',
    domain: 'bias_validity',
    titleTr: 'ROBINS-I (Randomize Olmayan Müdahale Çalışmalarında Yanlılık Riski)',
    titleEn: 'ROBINS-I (Risk Of Bias In Non-randomized Studies - of Interventions)',
    definitionTr: 'Kohort ve kayıt temelli gözlemsel ilaç/müdahale çalışmalarını varsayımsal ideal bir hedef denemeyle (target trial) kıyaslayarak karıştırıcılar (confounding), katılımcı seçimi, müdahale sınıflaması ve ölümsüz zaman yanlılığı (immortal time bias) gibi 7 alanda inceler.',
    definitionEn: 'Evaluates observational intervention studies against a hypothetical target RCT across 7 domains including baseline/time-varying confounding, participant selection, intervention classification, and immortal-time bias.',
    exampleTr: 'Ulusal sağlık kayıtlarında antipsikotik veya lityum başlanmasının hastane yatışına etkisini incelerken endikasyonla karıştırma ve takip başlangıcı uyumunu ROBINS-I ile sınamak.',
    exampleEn: 'Appraising registry cohorts evaluating lithium hospitalization outcomes for confounding by indication and immortal-time bias.',
    pitfallTr: 'Çok büyük veri tabanı örneklem büyüklüğü (örn. n=500.000) ROBINS-I kapsamındaki ciddi karıştırıcı yanlılığını telafi etmez.',
    pitfallEn: 'Massive registry sample sizes narrow confidence intervals but never cure systematic confounding identified by ROBINS-I.',
    references: ['Sterne JA et al. BMJ (ROBINS-I, 2016)'],
    links: [
      { label: 'Risk of Bias Info (ROBINS-I)', url: 'https://www.riskofbias.info/', kind: 'publisher' }
    ]
  },
  {
    id: 'quadas-2-diagnostic',
    domain: 'diagnostic_accuracy',
    titleTr: 'QUADAS-2 (Tanısal Doğruluk Çalışmaları Kalite Değerlendirmesi)',
    titleEn: 'QUADAS-2 (Quality Assessment of Diagnostic Accuracy Studies 2)',
    definitionTr: 'Tarama ölçekleri, biyobelirteçler ve tanı testlerinin duyarlılık/özgüllük çalışmalarını 4 alanda (hasta seçimi, indeks test, referans standart, akış ve zamanlama) hem yanlılık riski hem de klinik uygulanabilirlik yönünden değerlendiren araçtır.',
    definitionEn: 'Evaluates diagnostic test accuracy studies across 4 domains (patient selection, index test, reference standard, flow and timing) for both risk of bias and clinical applicability concerns.',
    exampleTr: 'Bir bipolar tarama ölçeğinin (MDQ) yapılandırılmış klinik görüşmeye (SCID) karşı körlenmeden veya seçilmiş hasta-sağlıklı kontrol tasarımıyla sınanmasında spektrum yanlılığını saptamak.',
    exampleEn: 'Detecting spectrum bias or unblinded index-test thresholds when a screening questionnaire is validated against structured SCID interviews.',
    pitfallTr: 'Vaka–kontrol ("kesin ağır hasta vs sağlıklı gönüllü") tasarımları tanı doğruluğunu gerçek poliklinik popülasyonuna göre yapay yükseltir.',
    pitfallEn: 'Two-gate case-control validation inflates sensitivity and specificity compared with real-world clinical cohorts.',
    references: ['Whiting PF et al. Ann Intern Med (QUADAS-2, 2011)'],
    links: [
      { label: 'Bristol QUADAS-2 Portal', url: 'https://www.bristol.ac.uk/population-health-sciences/projects/quadas/quadas-2/', kind: 'publisher' }
    ]
  },
  {
    id: 'oxford-cebm-levels',
    domain: 'evidence_synthesis',
    titleTr: 'Oxford CEBM Kanıt Düzeyleri & Yanlılık Kataloğu',
    titleEn: 'Oxford CEBM Levels of Evidence & Catalogue of Bias',
    definitionTr: 'Oxford Kanıta Dayalı Tıp Merkezi (CEBM) 2011 sistemi, klinik sorunun türüne göre (tedavi yararı, yaygınlık, tanı doğruluğu, prognoz, nadir zarar) kanıt hiyerarşisini Düzey 1–5 arasında basamaklandırır; ancak basamaklar tek başına kesinlik ve öneri gücü yerine geçmez.',
    definitionEn: 'Oxford Centre for Evidence-Based Medicine 2011 framework organizing evidence hierarchies (Levels 1–5) by question type (therapy, prevalence, diagnosis, prognosis, harm), highlighting that study design hierarchy is an initial guide rather than a substitute for full risk-of-bias appraisal.',
    exampleTr: 'Tedavi yararı için RKÇ sistematik derlemesi (Düzey 1), ancak yaygınlık/prevalans sorusu için yerel rastgele örneklem taraması (Düzey 1) ilk sıradadır.',
    exampleEn: 'Random-sample community surveys rank Level 1 for prevalence questions, whereas RCT syntheses rank Level 1 for intervention benefit.',
    pitfallTr: 'Eski "piramit" şemalarını mekanik biçimde uygulamak zayıf bir RKÇ’yi güçlü bir doğal deneyden veya zarar farmakovijilansından üstün sayma hatasına yol açabilir.',
    pitfallEn: 'Mechanical pyramid reading mistakenly ranks a flawed RCT above rigorous pharmacovigilance or natural-experiment harm evidence.',
    references: ['Oxford CEBM 2011 Levels of Evidence', 'CEBM Catalogue of Bias'],
    links: [
      { label: 'Oxford CEBM Levels', url: 'https://www.cebm.ox.ac.uk/resources/levels-of-evidence/ocebm-levels-of-evidence', kind: 'publisher' }
    ]
  },
  {
    id: 'cochrane-handbook-synthesis',
    domain: 'evidence_synthesis',
    titleTr: 'Cochrane Handbook for Systematic Reviews of Interventions',
    titleEn: 'Cochrane Handbook for Systematic Reviews of Interventions',
    definitionTr: 'Sistematik derleme ve meta-analiz hazırlamada PICO sorusu kurma, gri literatür taraması, veri çıkarımı, heterojenite analizi, RoB 2/ROBINS-I entegrasyonu ve GRADE "Summary of Findings" tabloları için küresel metodoloji başvuru kitabıdır.',
    definitionEn: 'Global methodological reference detailing PICO question framing, comprehensive searching, effect-size pooling, heterogeneity investigation, RoB 2/ROBINS-I integration, and GRADE Summary of Findings tables.',
    exampleTr: 'Psikiyatri meta-analizlerinde sürekli ölçek farklarının (SMD) yorumlanması ve yan etki olaylarının mutlak risk farkıyla özetlenmesi.',
    exampleEn: 'Standardizing continuous scale pooling (SMD) and absolute risk summaries in psychiatric Cochrane reviews.',
    pitfallTr: 'Yayınlanmamış klinik çalışma kayıtlarını (ClinicalTrials.gov, düzenleyici dosyalar) dışlayan derlemeler seçici raporlama yanlılığına açıktır.',
    pitfallEn: 'Omitting trial registries and regulatory dossiers leaves meta-analyses vulnerable to unpublished null trial distortion.',
    references: ['Higgins JPT et al. Cochrane Handbook (Version 6.x)'],
    links: [
      { label: 'Cochrane Training Handbook', url: 'https://training.cochrane.org/handbook', kind: 'publisher' }
    ]
  },
  {
    id: 'equator-reporting-prisma-consort-strobe-cosmin',
    domain: 'evidence_synthesis',
    titleTr: 'Raporlama & Ölçüm Standartları: PRISMA 2020, CONSORT, STROBE & COSMIN',
    titleEn: 'Reporting & Measurement Standards: PRISMA 2020, CONSORT, STROBE & COSMIN',
    definitionTr: 'PRISMA 2020 sistematik derleme raporlamasını, CONSORT randomize klinik denemeleri, STROBE gözlemsel (kohort, vaka–kontrol, kesitsel) çalışmaları şeffaf biçimde raporlar; COSMIN ise hasta bildirimli psikometrik ölçeklerin (PROM) yapısal geçerlik, güvenirlik ve ölçüm kalitesini değerlendirir.',
    definitionEn: 'PRISMA 2020 governs systematic review reporting, CONSORT covers RCT reporting, and STROBE covers observational study reporting; distinctly, COSMIN appraises measurement properties (structural validity, reliability, responsiveness) of clinical scales and PROMs.',
    exampleTr: 'Bir depresyon ölçeğinin Türkçe uyarlaması değerlendirilirken STROBE değil COSMIN ölçütleri (doğrulayıcı faktör analizi, test-tekrar test güvenirliği, ölçüm değişmezliği) kullanılır.',
    exampleEn: 'Appraising a cross-cultural rating scale validation requires COSMIN psychometric criteria rather than STROBE or CONSORT.',
    pitfallTr: 'Yüksek PRISMA veya CONSORT uyum skoru raporlama şeffaflığını gösterir; çalışmanın klinik yanlılık içermediğini kanıtlamaz.',
    pitfallEn: 'High PRISMA or CONSORT adherence demonstrates transparent reporting—not freedom from methodological bias.',
    references: ['PRISMA 2020 Statement (BMJ)', 'CONSORT Statement', 'STROBE Statement', 'COSMIN Guidelines'],
    links: [
      { label: 'PRISMA Statement', url: 'https://www.prisma-statement.org/', kind: 'publisher' },
      { label: 'COSMIN Initiative', url: 'https://www.cosmin.nl/', kind: 'publisher' }
    ]
  },
  {
    id: 'tripod-ai-probast-ai',
    domain: 'diagnostic_accuracy',
    titleTr: 'Klinik Tahmin & Yapay Zeka Modelleri: TRIPOD+AI & PROBAST+AI',
    titleEn: 'Clinical Prediction & AI Models: TRIPOD+AI (Reporting) & PROBAST+AI (Risk of Bias)',
    definitionTr: 'TRIPOD+AI regresyon veya makine öğrenmesi temelli tanısal/prognostik tahmin modellerinin nasıl raporlanacağını belirlerken; PROBAST (ve PROBAST+AI güncellemesi) bu modellerde veri sızıntısı, küçük olay-değişken oranı, kalibrasyon eksikliği ve alt grup yanlılık riskini değerlendirir.',
    definitionEn: 'TRIPOD+AI sets reporting standards for regression and machine-learning clinical prediction models, while PROBAST (and PROBAST+AI updates) evaluates risk of bias and applicability—catching data leakage, inadequate events-per-variable, poor calibration, and domain shift.',
    exampleTr: 'İntihar veya psikoz relaps riski öngören bir makine öğrenmesi çalışmasının yalnızca ROC-AUC bildirmesi yetersizdir; TRIPOD+AI şeffaflığı ve PROBAST düşük yanlılık riski ile harici doğrulama aranır.',
    exampleEn: 'An ML suicide-prediction paper reporting only internal cross-validation AUC requires TRIPOD+AI transparency, calibration metrics, and PROBAST external-validation scrutiny.',
    pitfallTr: 'Dahili çapraz doğrulama (internal cross-validation) gerçek klinik ortamlardaki dış geçerliğin (external validation) yerini tutmaz.',
    pitfallEn: 'Internal cross-validation cannot substitute for external temporal/geographic cohort validation and decision-curve clinical utility.',
    references: ['Collins GS et al. BMJ (TRIPOD+AI, 2024)', 'PROBAST / PROBAST+AI Framework'],
    links: [
      { label: 'TRIPOD Statement Portal', url: 'https://www.tripod-statement.org/', kind: 'publisher' }
    ]
  }
];
