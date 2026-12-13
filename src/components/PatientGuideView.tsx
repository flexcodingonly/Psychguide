import React, { Suspense, useState, useEffect, useMemo } from 'react';
import {
  Heart,
  AlertTriangle,
  HelpCircle,
  PhoneCall,
  CheckCircle2,
  ArrowRight,
  Brain,
  BookOpen,
  Clock,
  ChevronDown,
  ChevronUp,
  Stethoscope,
  Users,
  ShieldCheck,
  Check,
  X,
  Compass,
  MessageCircle,
  Sparkles,
  Info,
  Search,
  Copy,
  Activity,
  ChevronRight,
  Box,
  ArrowLeftRight
} from 'lucide-react';

import { PsychiatricFactsExplorer } from './PsychiatricFactsExplorer';
import { updateRouteUrl, syncSeoMetadata, getRoutePath, RouteState } from '../utils/navigation';
import { DisorderClinicalGlyph, DraftEditorialPlaceholder } from './ClinicalVisuals';
import { NeuralNetworkOrnament } from './MedicalThemeDecorations';
import {
  COMMON_SYMPTOMS_DATA,
  CommonSymptomTerm,
  PsychiatryAZCategory,
  PsychiatryAZEntryType
} from '../data/commonSymptomsData';
import type {
  HydratedEncyclopediaTerm,
  ScientificTermStatus
} from '../data/psychiatryAZ/encyclopediaTypes';
import { findExpandedRouteMetaByAnySlug } from '../data/psychiatryAZ/expandedAZRouteIndex';
import { findPatientGuideBySlugOrKey } from '../data/publicationRegistry';
import { DISORDERS_DATA } from '../data/disordersData';
import { copyToClipboard } from '../utils/clipboard';
import { useLanguage } from '../i18n/LanguageContext';
import {
  ENGLISH_AZ_CATEGORIES,
  ENGLISH_ENTRY_TYPE_LABELS,
  ENGLISH_DISORDER_GUIDES,
  ENGLISH_THERAPY_CATEGORIES,
  ENGLISH_THERAPIES_DATA,
  ENGLISH_MYTH_CATEGORIES,
  ENGLISH_MYTHS_DATA,
  ENGLISH_MEDICATION_FAQS,
  ENGLISH_DISORDER_NAMES,
  getEnglishSymptomView
} from '../i18n/enContentMap';
import { findSymptomByAnySlug, getLocalizedSymptom, getSymptomSlug } from '../i18n/enSymptomsData';

const ClinicalComparisonsPanel = React.lazy(() =>
  import('./ClinicalComparisonsPanel').then((m) => ({ default: m.ClinicalComparisonsPanel }))
);
const NeuroscienceEducationView = React.lazy(() =>
  import('./NeuroscienceEducationView').then((m) => ({ default: m.NeuroscienceEducationView }))
);

const SCIENTIFIC_STATUS_LABELS: Record<
  ScientificTermStatus,
  { tr: string; en: string; cls: string }
> = {
  dsm_icd_construct: {
    tr: 'DSM-5-TR / ICD-11 Yapısı',
    en: 'DSM-5-TR / ICD-11 Construct',
    cls: 'bg-[#eef4f8] text-[#1B2A41] border-[#c5d7e5]'
  },
  clinical_phenomenon: {
    tr: 'Klinik Fenomen',
    en: 'Clinical Phenomenon',
    cls: 'bg-[#eff7f2] text-[#1f5737] border-[#bfd9c8]'
  },
  neuroscience_concept: {
    tr: 'Nörobilim Kavramı',
    en: 'Neuroscience Concept',
    cls: 'bg-[#f4f1fb] text-[#452c7a] border-[#d6c9ef]'
  },
  research_concept: {
    tr: 'Araştırma & Metodoloji',
    en: 'Research & Methodology',
    cls: 'bg-[#f1f6f9] text-[#244c66] border-[#c7dbe7]'
  },
  psychodynamic_model: {
    tr: 'Psikodinamik Model',
    en: 'Psychodynamic Model',
    cls: 'bg-[#fdf8ee] text-[#6d4b0f] border-[#e7d8b5]'
  },
  cognitive_behavioral_construct: {
    tr: 'BDT / Davranışçı Kavram',
    en: 'CBT / Behavioral Construct',
    cls: 'bg-[#eff7f2] text-[#1f5737] border-[#bfd9c8]'
  },
  popular_lay_term: {
    tr: 'Popüler / Halk Terimi (Resmi Tanı Değil)',
    en: 'Popular / Lay Term (Non-Diagnostic)',
    cls: 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc7]'
  }
};

interface PatientGuideViewProps {
  onSwitchToProfessional: () => void;
  onOpenClinicalDisorder?: (id: string) => void;
  onOpenExperimentalLab?: (scene?: string) => void;
  onOpenPsychodynamic?: () => void;
  onNavigateHome?: () => void;
  onSyncTarget?: (target: string | undefined) => void;
  initialTarget?: string;
}

const PSYCHIATRY_AZ_CATEGORIES: PsychiatryAZCategory[] = [
  'Duygudurum & Affekt',
  'Psikoz, Gerçeklik & Algı',
  'Kaygı, Takıntı & Stres',
  'Dissosiyasyon & Benlik',
  'Düşünce Akışı, İçerik & Konuşma',
  'Psikomotor & Katatonik Belirtiler',
  'Uyku, Enerji & Biyolojik Ritim',
  'Bellek, Dikkat & Bilişsel İşlevler',
  'Psikolojik & Kişilerarası Dinamikler',
  'Psikodinamik Temel Kavramlar',
  'Nöropsikiyatri & Tıbbi Ayrım',
  'Özel Psikiyatrik Sendromlar',
  'Psikofarmakoloji, Seyir & Yan Etki',
  'Psikoterapi & Klinik Terimler'
];

const AZ_LETTER_GROUPS: { id: string; label: string; chars: string[] }[] = [
  { id: 'ALL', label: 'Tümü', chars: [] },
  { id: 'A', label: 'A', chars: ['a'] },
  { id: 'B', label: 'B', chars: ['b'] },
  { id: 'C', label: 'C/Ç', chars: ['c', 'ç'] },
  { id: 'D', label: 'D', chars: ['d'] },
  { id: 'E', label: 'E', chars: ['e'] },
  { id: 'F', label: 'F', chars: ['f'] },
  { id: 'G', label: 'G', chars: ['g', 'ğ'] },
  { id: 'H', label: 'H', chars: ['h'] },
  { id: 'I', label: 'I/İ', chars: ['ı', 'i', 'İ'] },
  { id: 'J', label: 'J', chars: ['j'] },
  { id: 'K', label: 'K', chars: ['k'] },
  { id: 'L', label: 'L', chars: ['l'] },
  { id: 'M', label: 'M', chars: ['m'] },
  { id: 'N', label: 'N', chars: ['n'] },
  { id: 'O', label: 'O/Ö', chars: ['o', 'ö'] },
  { id: 'P', label: 'P', chars: ['p'] },
  { id: 'Q', label: 'Q', chars: ['q'] },
  { id: 'R', label: 'R', chars: ['r'] },
  { id: 'S', label: 'S/Ş', chars: ['s', 'ş'] },
  { id: 'T', label: 'T', chars: ['t'] },
  { id: 'U', label: 'U/Ü', chars: ['u', 'ü'] },
  { id: 'V', label: 'V', chars: ['v'] },
  { id: 'Y', label: 'Y', chars: ['y'] },
  { id: 'Z', label: 'Z', chars: ['z'] }
];

const EN_LETTER_GROUPS: { id: string; label: string; chars: string[] }[] = [
  { id: 'ALL', label: 'All', chars: [] },
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(ch => ({
    id: ch,
    label: ch,
    chars: [ch.toLowerCase()]
  }))
];

function cleanAZSortKey(raw: string, isEn: boolean): string {
  const trimmed = (raw || '').trim();
  const withoutEnPrefix = isEn ? trimmed.replace(/^what is (an? )?/i, '').trim() : trimmed;
  return withoutEnPrefix.replace(/^[^A-Za-zÇĞİÖŞÜçğıöşü]+/, '').trim();
}

function normalizeTrSearch(str: string): string {
  return (str || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .trim();
}

const ENTRY_TYPE_LABELS: Record<PsychiatryAZEntryType, string> = {
  symptom: 'Belirti',
  phenomenon: 'Psikopatolojik Fenomen',
  syndrome: 'Sendrom / Tablo',
  treatment: 'Tedavi & Klinik Kavram'
};

const LAB_MODULE_TO_SCENE_KEY: Record<string, string> = {
  synapse: 'synapse',
  dopamine: 'circuits',
  fear: 'hpa',
  plasticity: 'neuromodulation',
  circadian: 'sleep'
};

function mapLabModuleToScene(mod?: string): string | undefined {
  if (!mod) return undefined;
  return LAB_MODULE_TO_SCENE_KEY[mod] || mod;
}

export type DisorderKey = 
  | 'depression' 
  | 'anxiety' 
  | 'panic' 
  | 'bipolar' 
  | 'ocd' 
  | 'adhd' 
  | 'ptsd' 
  | 'social_anxiety'
  | 'insomnia'
  | 'somatization'
  | 'schizophrenia'
  | 'eating_disorders'
  | 'burnout'
  | 'addiction'
  | 'grief'
  | 'borderline'
  | 'specific_phobia'
  | 'agoraphobia'
  | 'postpartum'
  | 'pmdd'
  | 'dissociative'
  | 'bdd'
  | 'trichotillomania'
  | 'dementia'
  | 'autism'
  | 'childhood_adhd'
  | 'tourette_tic'
  | 'excoriation'
  | 'binge_eating'
  | 'postpartum_psychosis';

interface DisorderInfo {
  key: DisorderKey;
  slug: string;
  name: string;
  shortTag: string;
  seoHeading: string;
  warmIntro: string;
  whatIs: string;
  whatIsNot: string;
  symptomsEmotions: string[];
  symptomsBody: string[];
  symptomsMind: string[];
  causes: string[];
  treatments: {
    therapy: string;
    meds: string;
    lifestyle: string;
  };
  familyGuide: {
    whatToSay: string[];
    whatNotToSay: string[];
  };
  differentialDiagnosis?: string;
  suicideRiskNotice?: string;
  whenToDoctor: string;
  faqs: { q: string; a: string }[];
  isDraft?: boolean;
  contentStatus?: 'complete' | 'placeholder';
  clinicalReviewStatus?: 'reviewed' | 'pending_review';
  clinicalDisorderIds?: string[];
  sources?: string[];
}

const DISORDERS_PATIENT_DATA: Record<DisorderKey, DisorderInfo> = {
  depression: {
    key: 'depression',
    slug: 'depression',
    name: 'Depresyon (Majör Depresif Bozukluk)',
    shortTag: 'Depresyon Nedir?',
    seoHeading: 'Depresyon Nedir? Belirtileri, Nedenleri ve Tedavi Yolları',
    warmIntro: 'Depresyon irade zayıflığı ya da tembellik değildir; biyolojik, psikolojik ve sosyal etkenlerin etkileşimiyle gelişebilir. Tek bir nörotransmitter eksikliğiyle açıklanamaz. Tedavi seçimi belirtilerin şiddeti, önceki yanıt, riskler ve kişinin tercihleriyle belirlenir.',
    whatIs: 'Depresyon yalnızca üzgün hissetmek değildir. Bazen kişi eskiden keyif aldığı şeylere ilgisini kaybeder, günlük işlerini yapmakta zorlanır veya sürekli yorgun hisseder. Belirtiler herkeste aynı şekilde görülmez; kiminde uykusuzluk ve kilo kaybı, kiminde ise aşırı uyuma ve bedensel ağrılar ön plandadır. Haftalarca süren bu tablo kişinin çalışma, ilişki kurma ve karar alma kapasitesini doğrudan etkiler.',
    whatIsNot: 'Depresyon tavsiye dinlemekle, tatile çıkmakla ya da "güçlü durmaya çalışmakla" düzelmez. Kırık bir kemik iradeyle kaynamayacağı gibi, depresyon da biyolojik ve psikolojik destek gerektirir.',
    symptomsEmotions: [
      'Günün büyük bölümünde derin keder, içsel boşluk ve sebepsiz ağlama isteği',
      'Eski ilgi alanlarına ve hobilere karşı kayıtsızlık (anhedoni)',
      'Aşırı değersizlik hissi ve geçmişe dönük orantısız suçluluk duyguları',
      'Geleceğe dair umudun yitirilmesi'
    ],
    symptomsBody: [
      'Dinlenmeyle geçmeyen sürekli yorgunluk ve enerji kaybı',
      'Uyku düzeninde bozulma (özellikle sabaha karşı uyanıp tekrar dalamama ya da aşırı uyuma)',
      'İştah ve kilo değişiklikleri',
      'Tıbbi tetkiklerle açıklanamayan yaygın vücut ağrıları ve mide-bağırsak sorunları'
    ],
    symptomsMind: [
      'Odaklanma güçlüğü, okuduğunu anlamakta ve karar vermekte zorlanma',
      'Zihinsel yavaşlama ve unutkanlık',
      'Yaşamın anlamsızlaştığı hissi ve ölüme dair zihinsel meşguliyet'
    ],
    causes: [
      'Biyolojik ve Nöroplastik Faktörler: Depresyon indirgemeci bir "kimyasal dengesizlik" değildir; sinir hücreleri arasındaki bağlantıların (nöroplastisite), stres yanıt ekseninin (HPA aksı) ve ön beyin duygu devrelerinin karmaşık etkileşimidir.',
      'Genetik Yatkınlık: Birinci derece yakınlarında duygudurum bozukluğu öyküsü bulunan kişilerde biyolojik yatkınlık payı daha yüksek olabilir.',
      'Yaşam Olayları: Ağır kayıplar, yas, boşanma, kronik tükenmişlik, ekonomik baskı ya da çocukluk dönemi örselenmeleri.',
      'Fiziksel Sağlık: Tiroid bozuklukları (hipotiroidi), vitamin eksiklikleri (B12, D vitamini) ve kronik inflamatuar tablolar.'
    ],
    treatments: {
      therapy: 'Kanıta Dayalı Psikoterapiler: Bilişsel Davranışçı Terapi (BDT), Kişilerarası İlişkiler Terapisi (KİPT) ve Kabul ve Kararlılık Terapisi (ACT). Otomatik olumsuz düşünce kalıplarını, ruminasyonu ve sosyal geri çekilmeyi aşarak kalıcı baş etme becerileri kazandırır.',
      meds: 'Antidepresan ve Biyolojik Tedaviler: Beyindeki sinaptik plastisiteyi (BDNF salınımı) ve nöral devre dengesini destekler. Tipik madde bağımlılığı örüntüsü oluşturmaz ve kişiliği değiştirmez; fizyolojik uyum nedeniyle hekim eşliğinde azaltılarak kesilir. Hafif tablolarda terapi tek başına yeterli olabilirken; orta ve ağır depresyonda ilaç-terapi kombinasyonu, dirençli tablolarda ise güçlendirme (lityum vb.) veya nöromodülasyon (rTMS) uygulanır.',
      lifestyle: 'Sirkadiyen uyku ritminin korunması, sabah doğal gün ışığı, haftalık düzenli aerobik yürüyüşler ve sosyal bağların sürdürülmesi iyileşmeyi hızlandırır.'
    },
    differentialDiagnosis: 'Bipolar Bozukluk Ayırıcı Tanısı: Geçmişinizde uyku ihtiyacınızın belirgin azalmasına rağmen kendinizi olağanüstü enerjik hissettiğiniz, aşırı neşeli veya öfkeli olduğunuz, normalden çok hızlı konuştuğunuz veya riskli kararlar aldığınız dönemler olduysa hekiminize mutlaka bildirin. Bipolar depresyonda tek başına antidepresan kullanımı mani atağını tetikleyebilir; bu durumlarda duygudurum dengeleyiciler tedavinin temel omurgasını oluşturur.',
    suicideRiskNotice: 'İntihar Riski ve Acil Müdahale: Yoğun umutsuzluk, "artık kimseye yük olmak istemiyorum" hissi veya kendinize zarar verme düşünceleriniz varsa bu durum acil bir tıbbi tablodur. Bu hisleri yalnız taşımayın; derhal en yakın hastane acil servisine başvurun, güvendiğiniz bir yakınınızla paylaşın veya 112 Acil Çağrı Merkezini arayın.',
    familyGuide: {
      whatToSay: [
        '“Senin yanındayım, acele etmene gerek yok.”',
        '“Bu bir sağlık sorunu; senin hatan ya da iradesizliğin değil.”',
        '“Bugün hiçbir şey yapmak istemiyorsan sadece yanında oturabilirim.”',
        '“Birlikte bir uzmana gidelim, süreci beraber takip edelim.”'
      ],
      whatNotToSay: [
        '“Kafaya takma, geçer.”',
        '“Neyin eksik ki? Bak haline şükret.”',
        '“Her şey insanın kendi beyninde biter, biraz gayret et.”',
        '“Bir tatile çıksan hiçbir şeyin kalmaz.”'
      ]
    },
    whenToDoctor: 'Belirtileriniz iki haftadan uzun süredir kesintisiz devam ediyorsa, günlük sorumluluklarınızı aksatıyorsa ya da kendinize zarar verme düşünceleri eşlik ediyorsa vakit kaybetmeden bir psikiyatri hekimine başvurmalısınız.',
    faqs: [
      {
        q: 'Depresyon tedavi edilmezse kendi kendine geçer mi?',
        a: 'Kimi durumlarda aylar sonra hafifleme görülebilse de, tedavi edilmeyen depresyonun kronikleşme ve tekrarlama riski oldukça yüksektir. Profesyonel tedavi süreci hem kısaltır hem de yaşam kalitesini korur.'
      },
      {
        q: 'Antidepresanlar bağımlılık yapar mı?',
        a: 'Hayır. Antidepresanlar aşerme ve doz tırmandırma ile giden tipik madde bağımlılığı örüntüsü oluşturmaz. Ancak ilaç kesilirken fizyolojik adaptasyona bağlı kesilme belirtilerini önlemek için hekim kontrolünde kademeli azaltım yapılır.'
      },
      {
        q: 'İlaç tedavisi ne kadar sürer?',
        a: 'İlk depresyon atağında, belirtiler tamamen düzeldikten sonra beynin iyilik halini pekiştirmek için koruyucu tedaviye genellikle 6 ila 9 ay devam edilir. İlacı erken bırakmak nüks riskini artırır.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['mdd', 'pdd'],
    sources: ['https://www.nice.org.uk/guidance/ng222']
  },
  anxiety: {
    key: 'anxiety',
    slug: 'anxiety',
    name: 'Yaygın Anksiyete (Kaygı Bozukluğu)',
    shortTag: 'Anksiyete Nedir?',
    seoHeading: 'Anksiyete (Kaygı Bozukluğu) Nedir? Belirtileri ve Nasıl Geçer?',
    warmIntro: 'Yaygın anksiyete bozukluğu, kontrol edilmesi güç ve işlevselliği etkileyen süreğen endişeyle karakterizedir. BDT ve uygun ilaç tedavileri etkili seçeneklerdir. Bu durum bir kuruntu değil, tedavi edilebilen bir tıbbi tablodur.',
    whatIs: 'Kişinin en az altı aydır kontrol etmekte zorlandığı; sağlık, iş, aile ya da para gibi günlük konular hakkında sürekli ve orantısız bir endişe yaşamasıdır. Zihin sürekli en kötü olasılıkları hesaplar; beden ise sanki her an bir tehditle karşılaşacakmış gibi kasılı kalır.',
    whatIsNot: 'Kaygı bozukluğu aşırı evhamlılık ya da gereksiz telaş değildir. Beynin tehdit algılama mekanizmasındaki işlevsel bir aşırı uyarılmadır.',
    symptomsEmotions: [
      'Günün büyük bölümünde dinmeyen huzursuzluk ve tetikte olma hali',
      'Endişe döngüsünü durdurmakta güçlük',
      'Çabuk parlama, sabırsızlık ve tahammül sınırının düşmesi',
      'Belirsizliğe karşı aşırı tahammülsüzlük'
    ],
    symptomsBody: [
      'Boyun, omuz ve sırt kaslarında kronik sertlik ve ağrılar',
      'Göğüste sıkışma hissi, nefes darlığı ve çarpıntı',
      'Mide krampları, sindirim düzensizlikleri ve bağırsak hassasiyeti',
      'Uykuya dalmakta zorlanma ve gece diş sıkma (bruksizm)'
    ],
    symptomsMind: [
      'Zihnin birden boşalması veya dikkatini toplayamama',
      'Her durumu en kötü senaryoyla sonuçlanacak gibi kurgulama',
      'Olayları sürekli kontrol etme ve aşırı tedbir alma ihtiyacı'
    ],
    causes: [
      'Biyolojik Faktörler: Genetik yatkınlık, tehdit işleme devrelerindeki duyarlılık ve stres yanıt sistemlerinin etkileşimi rol oynayabilir; tablo tek bir kimyasal dengesizliğe indirgenemez.',
      'Yaşam Öyküsü: Öngörülemeyen ya da aşırı koruyucu-kaygılı aile ortamında büyümek.',
      'Süreğen Stres: Uzun süreli iş yoğunluğu, ekonomik güvensizlik ya da tükenmişlik.'
    ],
    treatments: {
      therapy: 'Bilişsel Davranışçı Terapi: Zihnin ürettiği felaket senaryolarını rasyonel delillerle sınamayı, belirsizliğe tahammülü geliştirmeyi ve bedensel gerginliği yatıştıran teknikleri öğretir.',
      meds: 'SSRI ve SNRI grubu ilaçlar: Sinir sisteminin aşırı uyarılmışlığını yatıştırır ve alarm eşiğini dengeler. Tipik bağımlılık örüntüsü oluşturmaz; hekim kontrolünde azaltılarak kesilir.',
      lifestyle: 'Kafein tüketimini sınırlandırmak, diyafram nefesi egzersizleri ve düzenli fiziksel aktivite otonom sinir sistemini dengelemeye yardımcı olur.'
    },
    familyGuide: {
      whatToSay: [
        '“Kaygılandığını görüyorum; şu an güvendesin ve yanındayım.”',
        '“Nefesini yavaşlatmana eşlik edebilirim, acelemiz yok.”',
        '“Zihninin sana en kötüyü düşündürdüğünü biliyorum; gerçekçi olasılıkları sakin bir anında konuşabiliriz.”'
      ],
      whatNotToSay: [
        '“Boşuna büyütüyorsun, bunda dert edilecek ne var?”',
        '“Biraz sakin olsana!” (Kaygı anında bunu söylemek gerilimi artırır)'
      ]
    },
    whenToDoctor: 'Kaygılarınız uykunuzu kaçırıyorsa, kas ve mide ağrılarıyla bedeninize yansıyorsa ve günün çoğunu endişeli geçiriyorsanız profesyonel değerlendirme almalısınız.',
    faqs: [
      {
        q: 'Anksiyete kalp krizine ya da felce yol açar mı?',
        a: 'Daha önce tıbbi nedenleri dışlanmış anksiyete çarpıntısı sempatik alarm yanıtıdır; doğrudan kalp krizine ya da damar tıkanıklığına yol açmaz. Yeni veya atipik göğüs ağrısı, senkop ve nefes darlığında ise acil tıbbi değerlendirme gerekir.'
      },
      {
        q: 'Kaygıyla yaşamak bir kader midir?',
        a: 'Hayır. Anksiyete bozuklukları psikiyatride tedavi yanıtı en yüksek tablolardan biridir; terapi ve gerekirse ilaçla yaşam kalitesi yeniden kazanılır.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['gad'],
    sources: ['https://www.nice.org.uk/guidance/cg113']
  },
  panic: {
    key: 'panic',
    slug: 'panic',
    name: 'Panik Atak & Panik Bozukluk',
    shortTag: 'Panik Atak Nedir?',
    seoHeading: 'Panik Atak Nedir? Belirtileri ve Kalp Krizinden Farkı',
    warmIntro: 'Panik atak belirtileri genellikle dakikalar içinde zirveye ulaşır. İlk kez ortaya çıkan, alışılmadık veya şiddetli göğüs ağrısı, nefes darlığı ve bayılma tıbbi değerlendirme gerektirebilir. Panik atak tanısı bütün tetkiklerin normal olmasını garanti etmez.',
    whatIs: 'Aniden başlayan ve yoğun korku ya da bedensel belirtilerle seyreden bir nöbettir. Tekrarlayan panik ataklarda çoğu zaman otonom sinir sisteminin yanlış alarmı rol oynasa da, yeni başlayan veya atipik belirtilerde gerekli tıbbi değerlendirme ihmal edilmemelidir.',
    whatIsNot: 'Bilinen ve tıbbi değerlendirmeden geçmiş panik ataklarda yaşanan belirtiler otonom alarm yanıtıyla ilişkilidir; ancak göğüs ağrısı veya bayılma gibi acil belirtiler her zaman ciddiyetle ele alınmalıdır.',
    symptomsEmotions: [
      'Yoğun ölüm korkusu (“Kalp krizi geçiriyorum” hissi)',
      'Kontrolünü kaybetme veya çıldırma endişesi',
      'Kendine yabancılaşma (depersonalizasyon) ya da çevrenin rüya gibi gerçekdışı gelmesi (derealizasyon)'
    ],
    symptomsBody: [
      'Kalbin çok hızlı ve sert çarpması (taşikardi)',
      'Nefes alamama, boğazda tıkanma ve hava açlığı hissi',
      'Göğüste baskı, yanma ya da batma',
      'Ellerde, kollarda ya da dudak çevresinde uyuşma ve karıncalanma',
      'Baş dönmesi, sersemlik ve bayılacak gibi olma'
    ],
    symptomsMind: [
      '“Ya yine olursa?” korkusuyla yalnız kalamama (beklenti anksiyetesi)',
      'Hastanelerden uzaklaşamama veya kalabalık mekanlara girmekten kaçınma (Agorafobi)'
    ],
    causes: [
      'Otonom Sinir Sistemi Uyarılması: “Savaş ya da kaç” mekanizmasının gereksiz yere devreye girmesi.',
      'Bedensel Duyumları Felaketleştirme: Normal bir nabız hızlanmasını doğrudan hayati bir tehlike olarak yorumlama eğilimi.',
      'Tetikleyici Faktörler: Ağır yorgunluk, uykusuzluk, yoğun kafein tüketimi ya da dönemsel krizler.'
    ],
    treatments: {
      therapy: 'Panik Odaklı BDT: Bedensel duyumların tehlikesiz olduğunu öğretir; solunum kontrolü ve kaçınılan durumlara aşamalı maruz bırakma ile atak döngüsünü kırar.',
      meds: 'SSRI / SNRI tedavisi: Beyindeki alarm eşiğini yükselterek atak sıklığını ve şiddetini kontrol altına alır.',
      lifestyle: 'Atak anında nefesi burundan 4 saniyede alıp ağızdan 6 saniyede yavaşça vermek parasempatik sistemi devreye sokar.'
    },
    familyGuide: {
      whatToSay: [
        '“Bu bir panik atak; kalbin sağlıklı ve güvendesin.”',
        '“Bu nöbet birkaç dakika içinde hafifleyecek, yanında bekliyorum.”',
        '“Nefesini yavaşça ver, ayaklarını yere bas ve sesime odaklan.”'
      ],
      whatNotToSay: [
        '“Yine mi numara yapıyorsun?”',
        '“Abartıyorsun, kendi kendine geçer!” (Yaşanan sıkıntıyı küçümsemek yalnızlık hissini artırır)'
      ]
    },
    whenToDoctor: 'İlk kez yaşanıyorsa kardiyak nedenleri dışlamak için acil değerlendirme gerekir; tıbbi incelemeler sonrasında tekrarlıyorsa psikiyatriye başvurulmalıdır.',
    faqs: [
      {
        q: 'Panik atak ne kadar sürer?',
        a: 'Genellikle dakikalar içinde doruğa ulaşıp kendiliğinden yatışır. Beden fizyolojik olarak o alarm seviyesinde uzun süre kalamaz.'
      },
      {
        q: 'Panik ataktan ölen kimse var mıdır?',
        a: 'Daha önce tıbbi olarak değerlendirilmiş izole bir panik atak doğrudan kalp durmasına yol açmaz; ancak ilk kez yaşanıyorsa ya da göğüs ağrısı, kola/çeneye yayılım, nefes darlığı veya bayılma eşlik ediyorsa kalp ve diğer acil tıbbi nedenleri dışlamak için 112 veya acil servise başvurulmalıdır.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['panic'],
    sources: ['https://www.nice.org.uk/guidance/cg113']
  },
  bipolar: {
    key: 'bipolar',
    slug: 'bipolar',
    name: 'Bipolar Bozukluk (İki Uçlu Duygudurum)',
    shortTag: 'Bipolar Nedir?',
    seoHeading: 'Bipolar Bozukluk Nedir? Evreleri, Belirtileri ve Tedavisi',
    warmIntro: 'Bipolar bozukluk, kişinin duygu, enerji ve hareketlilik düzeyinde taşkınlık (mani ya da hipomani) ve çökkünlük dönemleriyle seyreden biyolojik bir duygudurum bozukluğudur. Koruyucu tedavi sürdürüldüğünde bireyler dengeli, üretken ve düzenli bir yaşam sürdürebilir.',
    whatIs: 'Bipolar I tanısı için mani öyküsü esastır; depresif epizod zorunlu değildir. Bipolar II ise hipomani ve majör depresif epizodlarla karakterizedir. Mani döneminde kişi günlerce az uyumasına rağmen kendini çok enerjik hisseder, düşünceleri hızlanır, çok konuşur ve riskli kararlar alabilir.',
    whatIsNot: 'Ataklar yalnızca gün içindeki olağan duygu değişimleri değildir; genellikle günler veya haftalar sürer ve biyolojik sirkadiyen ritimlerle ilişkilidir.',
    symptomsEmotions: [
      'Mani Dönemi: Aşırı coşku, büyüklük fikirleri ya da orantısız öfke ve tahammülsüzlük',
      'Depresyon Dönemi: Derin keder, hiçbir şeyden tat alamama ve yoğun suçluluk'
    ],
    symptomsBody: [
      'Mani Dönemi: Uyku ihtiyacında belirgin azalma (Günde 2 saat uyuyup yorgunluk hissetmeme)',
      'Mani Dönemi: Çok hızlı ve kesintisiz konuşma, yerinde duramama',
      'Depresyon Dönemi: Aşırı uyuma isteği ya da uyuyamama, ağır bitkinlik'
    ],
    symptomsMind: [
      'Mani Dönemi: Zihinde fikirlerin yarışması, riskli harcamalar ve düşüncesiz girişimler',
      'Depresyon Dönemi: Düşüncelerin yavaşlaması, karar verememe ve umutsuzluk'
    ],
    causes: [
      'Genetik Yatkınlık: Psikiyatride kalıtımsal geçişi en belirgin tablolardan biridir.',
      'Biyolojik Ritim ve Nörokimya: Beynin sirkadiyen saati ve iletici dengelerindeki hassasiyet. Uykusuzluk mani atağını tetikleyebilir.'
    ],
    treatments: {
      therapy: 'Psikoeğitim ve Sosyal Ritim Terapisi: Hastaya ve ailesine erken atak işaretlerini tanımayı ve düzenli uyku ritmini korumayı öğretir.',
      meds: 'Duygudurum Dengeleyiciler (Lityum vb.) ve yeni kuşak tedaviler: Atakları önlemenin ve dengede kalmanın temel dayanağıdır.',
      lifestyle: 'En önemli adımlardan biri: Her gün benzer saatte yatıp uyanmaya çalışmak ve uyku düzenini korumak.'
    },
    familyGuide: {
      whatToSay: [
        '“İlacını düzenli aldığın sürece hayatının kontrolü sende, yanındayız.”',
        '“Uyku saatlerinin bozulduğunu fark ettim; gel hekimimizle durumu paylaşalım.”'
      ],
      whatNotToSay: [
        '“Biraz neşelenince hemen havalandın.”',
        '“İyileştin artık, ilacı bırakabilirsin.” (En tehlikeli yaklaşımdır; yeni bir atağı tetikler)'
      ]
    },
    whenToDoctor: 'Uyku ihtiyacında ani azalma, aşırı hızlı konuşma, riskli harcamalar ya da derin çökkünlük fark edildiğinde gecikmeden psikiyatri uzmanına danışılmalıdır.',
    faqs: [
      {
        q: 'Bipolar tanısı alan kişiler evlenebilir ve çalışabilir mi?',
        a: 'Evet. Düzenli hekim takibi ve koruyucu tedavi ile bipolar bireyler aile kurabilir, mesleklerinde başarılı olabilir ve dengeli bir hayat sürebilirler.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['bipolar', 'bipolar2'],
    sources: ['https://www.nice.org.uk/guidance/cg185']
  },
  ocd: {
    key: 'ocd',
    slug: 'ocd',
    name: 'Obsesif Kompulsif Bozukluk (OKB & Takıntı)',
    shortTag: 'OKB Nedir?',
    seoHeading: 'OKB (Obsesif Kompulsif Bozukluk) Nedir? Takıntılar Nasıl Geçer?',
    warmIntro: 'OKB obsesyonlar, kompulsiyonlar veya her ikisiyle seyredebilir. İçgörü düzeyi değişkendir. ERP içeren BDT ve SSRI tedavileri temel seçenekler arasındadır.',
    whatIs: 'Bulaşma şüphesiyle defalarca el yıkamak, kapının ya da ocağın kapalı olduğundan emin olamayıp tekrar tekrar kontrol etmek veya içinden sayılar sayarak kötü bir şeyi engellemeye çalışmak tipik OKB örnekleridir. Ritüeller kısa süreli bir rahatlama sağlasa da kaygıyı uzun vadede sürdürür.',
    whatIsNot: 'OKB sıradan bir titizlik ya da düzen merakı değildir. Kişiye saatlerce acı çektiren ve günlük yaşamını kısıtlayan bir kaygı tablosudur.',
    symptomsEmotions: [
      'İstenmeyen bir düşünce akla geldiğinde duyulan yoğun suçluluk ve huzursuzluk',
      'Bir şeylerin eksik, kirli ya da tam olmadığına dair içsel baskı'
    ],
    symptomsBody: [
      'Aşırı el yıkamaktan tahriş olmuş cilt ve eller',
      'Ritüelleri tekrarlamaktan kaynaklanan fiziksel ve zihinsel tükenmişlik'
    ],
    symptomsMind: [
      'Bulaşma ve kirlenme şüpheleri (kapı kollarına dokunamama)',
      'Kuşku takıntıları (kapıyı, ütüyü, ocağı defalarca kontrol etme)',
      'Simetri ve düzen takıntıları',
      'Zihinsel ritüeller (belirli kelimeleri ya da duaları belirli sayılarda tekrarlama)'
    ],
    causes: [
      'Nörobiyolojik Devreler: Beynin ön bölgesi ile derin çekirdekleri arasındaki filtreleme sisteminin takılı kalması.',
      'Serotonin İletimi: Sinir hücreleri arasındaki iletim dengesizlikleri ve genetik etkenler.'
    ],
    treatments: {
      therapy: 'Tepki Önleme ile Maruz Bırakma (ERP): OKB tedavisinde kanıt gücü en yüksek psikoterapi yöntemidir; kaygıyla ritüel yapmadan kalabilme becerisini kazandırır.',
      meds: 'Serotonin geri alım inhibitörleri (SSRI) uygun dozlarda beyin devrelerindeki döngüyü rahatlatır.',
      lifestyle: 'Ritüelleri kademeli olarak ertelemeyi denemek (örneğin el yıkamayı birkaç dakika geciktirmek).'
    },
    familyGuide: {
      whatToSay: [
        '“Bu takıntıların sana sıkıntı verdiğini biliyorum; bu senin suçun değil, bir hastalık.”',
        '“Sana sürekli kapının kilitli olduğunu teyit etmem takıntıyı büyütüyor; gel terapistin planına sadık kalalım.”'
      ],
      whatNotToSay: [
        '“Yıkama şu elini, saçmalama!” (Utandırmak ve baskı kurmak sıkıntıyı artırır)',
        'Ritüellere ortak olmak (onun yerine kapıları kontrol etmek OKB\'yi besler)'
      ]
    },
    whenToDoctor: 'Takıntılar ve ritüeller günde bir saatten fazla vaktinizi alıyor, işinizi veya ilişkilerinizi aksatıyorsa mutlaka bir uzmana danışmalısınız.',
    faqs: [
      {
        q: 'Aklıma gelen kötü düşünceler kötü biri olduğumu mu gösterir?',
        a: 'Hayır. OKB zihni tam da kişinin en çok değer verdiği ve korktuğu konular üzerinden tehdit eder. Bu düşünceler gerçek isteklerinizi değil, istemsiz obsesif düşünceleri yansıtır.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['ocd'],
    sources: ['https://www.nice.org.uk/guidance/cg31']
  },
  adhd: {
    key: 'adhd',
    slug: 'adhd',
    name: 'Yetişkin DEHB (Dikkat Eksikliği ve Hiperaktivite)',
    shortTag: 'Yetişkin DEHB Nedir?',
    seoHeading: 'Yetişkin DEHB Nedir? Belirtileri ve Tanı Yolları',
    warmIntro: 'DEHB nörogelişimsel bir bozukluktur; tembellik, disiplinsizlik ya da zeka eksikliği değildir. Hiperfokus ve zaman yönetimi güçlükleri görülebilir ancak tek başlarına tanı kriteri değildir. Tanı çocukluk öyküsü ve işlev kaybı değerlendirmesine dayanır.',
    whatIs: 'Çocukluktan itibaren süregelen; dikkat düzenleme güçlüğü, işleri sürekli erteleme, zaman yönetiminde zorlanma, eşyaları sık kaybetme ve içsel huzursuzlukla seyreden nörogelişimsel bir tablodur.',
    whatIsNot: 'DEHB sadece çocuklara özgü bir "yaramazlık" değildir; yetişkinlerin iş hayatını, ilişkilerini ve günlük düzenlerini doğrudan etkiler.',
    symptomsEmotions: [
      'Potansiyelini hayata geçirememe kaynaklı sürekli yetersizlik hissi',
      'Eleştiriye ve reddedilmeye karşı aşırı duygusal hassasiyet'
    ],
    symptomsBody: [
      'Sürekli ayak sallama ya da parmaklarla ritim tutma',
      'İçeride durmayan bir motor varmış gibi huzursuz hissetme'
    ],
    symptomsMind: [
      'Kronik erteleme ve işe başlamakta zorlanma',
      'Zamanı hesaplayamama ve randevulara sık geç kalma',
      'Telefon, cüzdan ve anahtarları sık kaybetme',
      'Karşısındakini dinlerken zihnin kolayca dağılması'
    ],
    causes: [
      'Ön Beyin Dopamin İletimi: Beynin ödül ve dikkat ağlarındaki genetik temelli sinyal farklılığı.'
    ],
    treatments: {
      therapy: 'DEHB Odaklı BDT: Zaman yönetimi, ajanda kullanımı ve görevleri küçük adımlara bölme stratejileri kazandırır.',
      meds: 'Psikiyatrist kontrolünde verilen ilaç tedavileri odaklanma kimyasını dengeleyerek işlevselliği belirgin ölçüde artırır.',
      lifestyle: 'Çalışma alanındaki görsel dağınıklığı azaltmak, kısa odaklanma aralıkları (Pomodoro) uygulamak ve düzenli egzersiz yapmak faydalıdır.'
    },
    familyGuide: {
      whatToSay: [
        '“Bunu beni önemsemediğin için unutmadığını biliyorum.”',
        '“İşi küçük adımlara bölelim, ilk adımı beraber atalım.”'
      ],
      whatNotToSay: [
        '“Biraz kafanı versen yaparsın, tembellik ediyorsun!”',
        '“Neden herkes gibi düzenli olamıyorsun?”'
      ]
    },
    whenToDoctor: 'Çocukluğunuzdan bu yana dikkat dağınıklığı ve erteleme iş ya da evlilik hayatınızı belirgin biçimde aksatıyorsa hekime başvurmalısınız.',
    faqs: [
      {
        q: 'DEHB ilaçları bağımlılık yapar mı?',
        a: 'Uyarıcı (stimülan) ilaçlar kontrollü reçeteli statüdedir ve hekim dışı yüksek doz/uygunsuz kullanımda kötüye kullanım ve bağımlılık potansiyeli taşır. Bununla birlikte hekim gözetiminde ve terapötik oral dozlarda düzenli kullanıldığında kötüye kullanım riski düşüktür; uzun vadeli çalışmalarda tedavi edilen DEHB\'de madde kullanım riskinin artmadığı gösterilmiştir.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['adhd'],
    sources: ['https://www.nice.org.uk/guidance/ng87']
  },
  ptsd: {
    key: 'ptsd',
    slug: 'ptsd',
    name: 'Travma Sonrası Stres Bozukluğu (TSSB)',
    shortTag: 'Travma (TSSB) Nedir?',
    seoHeading: 'Travma Sonrası Stres Bozukluğu (TSSB) Nedir? Belirtileri ve Tedavisi',
    warmIntro: 'Travma sonrası stres bozukluğu; yeniden yaşantılama, kaçınma ve diğer travmayla ilişkili belirtilerle seyredebilir. Travma odaklı psikoterapiler temel tedavilerdir. Belleğin beyinde kaydedilememesi tek ve kanıtlanmış bir mekanizma değildir.',
    whatIs: 'Travmatik olayın zihne istemsizce hücum etmesi (flashback), kabuslar, olayı hatırlatan ortamlardan kaçınma ve sürekli tetikte olma haliyle seyreden psikiyatrik bir tablodur.',
    whatIsNot: 'TSSB yalnızca unutamamak değildir; beynin hafıza ve korku merkezleri arasındaki işleme sürecinin kesintiye uğramasıdır.',
    symptomsEmotions: [
      'Duygusal hissizleşme ve sevdiklerine karşı sevgi hissedememe',
      'Geleceğe dair derin bir güvensizlik hissi'
    ],
    symptomsBody: [
      'Ani seslerde ya da hareketlerde yerinden sıçrama (aşırı irkilme)',
      'Geceleri terleme, kabuslarla uyanma ve uykuya dalamama'
    ],
    symptomsMind: [
      'Flashback: Olay sanki şu an tekrar yaşanıyormuş gibi hissetme',
      'Olayı hatırlatan kişilerden, mekanlardan ve sohbetlerden kaçınma'
    ],
    causes: [
      'Nörobiyolojik ve Bilişsel Etkenler: Ağır travmatik yaşantı sonrasında tehdit işleme devreleri, stres yanıt sistemi ve bellek işleme süreçleri çok boyutlu biçimde etkilenebilir.'
    ],
    treatments: {
      therapy: 'EMDR ve Travma Odaklı BDT: Travmatik anıların güvenli klinik ortamda yeniden işlenmesine ve travma ilişkili belirtilerin azalmasına yardımcı olur.',
      meds: 'Yoğun kaygı, uyku bozukluğu ve çökkünlüğü yatıştırmak için hekim kontrolünde ilaç tedavisi uygulanır.',
      lifestyle: 'Topraklama teknikleri (beş duyuya odaklanma egzersizleri) ve güvenli bir sosyal destek ortamı.'
    },
    familyGuide: {
      whatToSay: [
        '“Olay geride kaldı; şu an benimlesin ve güvendesin.”',
        '“Anlatmak istediğinde dinlerim, konuşmak istemezsen seni zorlamam.”'
      ],
      whatNotToSay: [
        '“Aylar geçti, artık unutmalısın.”',
        '“Bunu sürekli düşünerek hayatı kendine zehir ediyorsun.”'
      ]
    },
    whenToDoctor: 'Olayın üzerinden bir aydan fazla zaman geçmesine karşın kabuslar, kaçınmalar ve irkilmeler sürüyorsa uzmana başvurulmalıdır.',
    faqs: [
      {
        q: 'EMDR terapisi ne işe yarar?',
        a: 'EMDR ve travma odaklı BDT, travmatik yaşantıya bağlı aşırı tehdit algısının ve yeniden yaşantılama belirtilerinin güvenli biçimde azaltılmasına yardımcı olur.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['ptsd', 'complex_ptsd'],
    sources: ['https://www.nice.org.uk/guidance/ng116']
  },
  social_anxiety: {
    key: 'social_anxiety',
    slug: 'social_anxiety',
    name: 'Sosyal Anksiyete Bozukluğu (Sosyal Fobi)',
    shortTag: 'Sosyal Fobi Nedir?',
    seoHeading: 'Sosyal Anksiyete (Sosyal Fobi) Nedir? Belirtileri ve Tedavi Yolları',
    warmIntro: 'Sosyal anksiyete, olumsuz değerlendirilme korkusuyla ilişkili belirgin sıkıntı veya kaçınmadır. Sosyal anksiyeteye özgü BDT temel seçeneklerden biridir. Kişi aslında insanlarla bağ kurmak ister; ancak yargılanma korkusu iletişimin önüne geçer.',
    whatIs: 'Topluluk önünde konuşurken, kalabalık bir ortamda yemek yerken hatta birine adres sorarken ortaya çıkan yoğun kaygı, yüzde kızarma, seste titreme ve terleme gibi bedensel belirtilerle seyreder.',
    whatIsNot: 'Sosyal anksiyete asosyallik ya da insanları sevmeme durumu değildir; yargılanma kaygısının yarattığı bir geri çekilmedir.',
    symptomsEmotions: [
      'Topluluk içinde küçük düşme ve alay konusu olma endişesi',
      'Sosyal bir buluşma öncesinde günlerce süren beklenti kaygısı',
      'Sürekli kendini dışarıdan bir göz gibi izleyip kusur arama'
    ],
    symptomsBody: [
      'Yüzde ani kızarma ve sıcak basması',
      'Ellerde, seste ya da bacaklarda belirgin titreme',
      'Aşırı terleme, çarpıntı ve yutkunma güçlüğü'
    ],
    symptomsMind: [
      '“Herkes bana bakıyor ve beceriksiz olduğumu düşünüyor” inancı',
      'Buluşma bittikten sonra her cümleyi zihninde didikleme ve kendini eleştirme',
      'Konuşurken zihnin bir anda donması'
    ],
    causes: [
      'Sosyal İpuçlarına Karşı Aşırı Duyarlılık: Beynin tehdit algılayıcısının sosyal durumlarda alarm vermesi.',
      'Geçmiş Yaşantılar: Çocuklukta akran zorbalığı ya da aşırı eleştirel ebeveyn tutumları.',
      'Mizaç Özellikleri: Çevresel uyarılara karşı doğuştan gelen çekingen mizaç.'
    ],
    treatments: {
      therapy: 'Bilişsel Davranışçı Terapi: Rezil olma endişelerini gerçekçi deneylerle sınamayı ve aşamalı maruz bırakma ile sosyal becerileri güçlendirmeyi hedefler.',
      meds: 'Serotonin düzeyini dengeleyen ilaçlar ve belirli durumlarda bedensel belirtileri yatıştıran hekim kontrollü tedaviler.',
      lifestyle: 'Kişinin kendi değer ve hedefleriyle uyumlu, güvenli ve kademeli sosyal adımlar belirlemek ve öz-şefkat pratikleri.'
    },
    familyGuide: {
      whatToSay: [
        '“Heyecanlanman çok doğal ve insani, adım atman bile çok değerli.”',
        '“Kusursuz olmak zorunda değilsin; olduğun halinle yeterlisin.”'
      ],
      whatNotToSay: [
        '“Neden bu kadar pısırıksın, iki kelime konuşamadın!”',
        '“Korkacak ne var bunda, herkes konuşuyor işte!”'
      ]
    },
    whenToDoctor: 'Kaygı nedeniyle okulunuzu, iş görüşmelerinizi ya da ilişkilerinizi ertelemeye başladıysanız hekime başvurmalısınız.',
    faqs: [
      {
        q: 'Sosyal fobi ilaçsız düzelir mi?',
        a: 'Hafif ve orta düzey durumlarda Bilişsel Davranışçı Terapi tek başına son derece etkilidir ve kalıcı beceriler kazandırır.'
      },
      {
        q: 'Kızarmayı engellemeye çalışmak neden işe yaramaz?',
        a: 'Kızarmayı bastırmaya çalıştıkça beyin durumu tehlike olarak algılar ve kızarma artar. Tedavide amaç kızarmayı saklamak değil, kızarmanın dünyanın sonu olmadığını deneyimlemektir.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['social_anxiety'],
    sources: ['https://www.nice.org.uk/guidance/cg159']
  },
  insomnia: {
    key: 'insomnia',
    slug: 'insomnia',
    name: 'Kronik Uykusuzluk Bozukluğu (İnsomni)',
    shortTag: 'Uykusuzluk Nedir?',
    seoHeading: 'Kronik Uykusuzluk (İnsomni) Nedir? Neden Olur ve Nasıl Çözülür?',
    warmIntro: 'Uykusuzluk yalnızca gece uyuyamamak değildir; yatağın bir dinlenme alanından çıkıp endişe üretilen bir mekana dönüşmesidir. Uyumaya çalıştıkça kaygının arttığı bu döngü, doğru yaklaşımlarla kalıcı biçimde kırılabilir.',
    whatIs: 'Kronik insomni, yeterli uyku fırsatına rağmen uyku güçlüğü ve gündüz işlev kaybının genellikle haftada en az üç gece, en az üç ay sürmesiyle karakterizedir. Gece bölünmesi gündüz yorgunluğuna, dikkat dağınıklığına ve tahammülsüzlüğe yol açar.',
    whatIsNot: 'Kronik uykusuzluk bir karakter kaderi ya da ömür boyu uyku hapına mahkumiyet değildir; beynin uyku-uyanıklık ritminin yeniden düzenlenmesiyle tedavi edilir.',
    symptomsEmotions: [
      'Akşam yaklaştıkça artan “Yine uyuyamayacağım” kaygısı',
      'Gün içinde sabırsızlık, gerginlik ve çabuk parlama',
      'Tükenmişlik ve motivasyon kaybı'
    ],
    symptomsBody: [
      'Gözlerde yanma, başta ağırlık ve boyun-omuz gerginliği',
      'Gündüz uyuklama hali varken yatağa girince aniden canlanma',
      'Bağışıklık direncinin düşmesi'
    ],
    symptomsMind: [
      'Gece boyunca saate bakıp kalan uyku süresini hesaplama',
      'Gün içinde konsantrasyon kaybı ve unutkanlık'
    ],
    causes: [
      'Yatakta ekran kullanımı nedeniyle melatonin salgılanmasının gecikmesi.',
      'Süreğen stres ve zihinsel uyarılmışlık hali.',
      'Düzensiz yatış-kalkış saatleri ve gün içi uzun kestirmeler.'
    ],
    treatments: {
      therapy: 'Uykusuzluk İçin BDT (CBT-I): Uluslararası kılavuzlarda ilk seçenek ve temel tedavi olarak önerilir; uyaran kontrolü ve uyku kısıtlama yöntemlerini kapsar.',
      meds: 'Gerekli durumlarda hekim kontrolünde kısa süreli ilaç tedavileri değerlendirilebilir; uyku ilaçlarının güvenlik ve bağımlılık riskleri etken maddeye göre farklıdır.',
      lifestyle: 'Her sabah aynı saatte uyanıp gün ışığı almak, 20 dakikadan fazla yatakta uyanık kalmamak ve öğleden sonra kafeini kesmek.'
    },
    familyGuide: {
      whatToSay: [
        '“Dinlenmek için uzanman bile bedenine iyi gelir, uyumak için kendini zorlama.”'
      ],
      whatNotToSay: [
        '“Gündüz uyumazsan gece uyursun işte, abartıyorsun.”',
        '“Kafanı yastığa koy ve hiçbir şey düşünme!”'
      ]
    },
    whenToDoctor: 'Uykusuzluğunuz haftada üç günden fazla sürüyor ve gündüz işlevlerinizi aksatıyorsa hekime başvurmalısınız.',
    faqs: [
      {
        q: 'Uyku ilaçları bağımlılık yapar mı?',
        a: 'Uyku ilaçlarının güvenlik, tolerans ve bağımlılık riskleri farklıdır. Birçok hipnotik veya sedatif ilaç uzun süreli ya da kontrolsüz kullanımda bağımlılık ve kesilme belirtilerine yol açabilir; bu nedenle yalnızca hekim planıyla değerlendirilir.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['insomnia']
  },
  somatization: {
    key: 'somatization',
    slug: 'somatization',
    name: 'Somatik Belirti Bozukluğu & Hastalık Kaygısı Bozukluğu',
    shortTag: 'Hastalık Kaygısı Nedir?',
    seoHeading: 'Somatik Belirti ve Hastalık Kaygısı Bozukluğu Nedir?',
    warmIntro: 'Somatik belirti bozukluğunda belirtilerin tıbben açıklanamaması zorunlu değildir. Hastalık kaygısı bozukluğunda ciddi hastalığa sahip olma endişesi ön plandadır ve bedensel belirtiler bulunmayabilir veya hafif olabilir. Yeni tıbbi belirtiler uygun biçimde değerlendirilmelidir.',
    whatIs: 'Bu iki tanı birbiriyle karıştırılmamalıdır: Somatik belirti bozukluğunda kişi bir veya daha fazla bedensel belirtiye eşlik eden aşırı düşünce, duygu ve davranış yaşar (belirtiler tıbbi bir hastalıkla ilişkili olsa bile). Hastalık kaygısı bozukluğunda ise belirgin bedensel belirtiler olmaksızın ya da çok hafifken ciddi bir hastalığa yakalanma korkusu ön plandadır.',
    whatIsNot: 'Bu durum bir rol yapma değildir; kişi hissettiği ağrıyı ve çarpıntıyı bütünüyle gerçek olarak yaşar.',
    symptomsEmotions: [
      'Sürekli “Doktorların göremediği gizli bir hastalığım var” endişesi',
      'Tahlil sonuçlarını beklerken yaşanan yoğun ölüm korkusu'
    ],
    symptomsBody: [
      'Vücutta gezen kas ağrıları, batmalar, uyuşmalar ve nefes açlığı',
      'Sık sık tansiyon ölçme, nabız sayma ve lenf bezlerini kontrol etme'
    ],
    symptomsMind: [
      'Günde saatlerce internetten hastalık belirtisi araştırma (siberkondri)',
      'Hekimlerin güvence vermesine rağmen rahatlamanın birkaç gün sürmesi'
    ],
    causes: [
      'Geçmişte yaşanan ani bir yakının hastalığı ya da kaybı.',
      'Bedensel duyumlara aşırı odaklanma (içsel hiper-farkındalık).',
      'Duygusal sıkıntıları kelimelerle ifade etmekte zorlanma (aleksitimi).'
    ],
    treatments: {
      therapy: 'Bilişsel Davranışçı Terapi: Bedensel kontrolleri (sürekli nabız sayma, internetten araştırma) azaltmayı ve felaket senaryolarını rasyonel düşüncelerle dönüştürmeyi öğretir.',
      meds: 'Serotonerjik tedaviler ve BDT birlikte aşırı bedensel odaklanmayı ve ağrı/tehdit algısındaki aşırı duyarlılığı azaltmaya yardımcı olabilir.',
      lifestyle: 'Doktor doktor gezmeyi bırakıp tek bir hekimle düzenli takipte kalmak ve internetten belirti aramayı sınırlamak.'
    },
    familyGuide: {
      whatToSay: [
        '“Hissettiğin acının farkındayım; testlerin temiz çıkması hayati bir tehlikede olmadığını gösteriyor.”'
      ],
      whatNotToSay: [
        '“Sen hastalık hastasısın, her şeyi kafanda kuruyorsun!”',
        '“Hiçbir şeyin yok, numara yapıyorsun!”'
      ]
    },
    whenToDoctor: 'Hastanelere gitmekten günlük yaşamınız, bütçeniz ya da ilişkileriniz aksıyorsa psikiyatrik destek alınmalıdır.',
    faqs: [
      {
        q: 'Psikiyatriye gidersem fiziksel bir hastalığım gözden kaçar mı?',
        a: 'Hayır. Psikiyatri hekimleri tıp doktorudur; yeni veya değişen bedensel belirtilerde gerekli dahili değerlendirmeleri gözden geçirir ve bedensel sağlığınızı bütüncül olarak korur.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['somatic', 'illness_anxiety']
  },
  schizophrenia: {
    key: 'schizophrenia',
    slug: 'schizophrenia',
    name: 'Şizofreni & Psikotik Bozukluklar',
    shortTag: 'Şizofreni Nedir?',
    seoHeading: 'Şizofreni Nedir? Belirtileri, Erken Tanı ve İyileşme Rehberi',
    warmIntro: 'Şizofreni heterojen bir psikiyatrik bozukluktur. Psikoz birden fazla psikiyatrik veya tıbbi durumda ortaya çıkabilir. Tedavi antipsikotik ilaçlar, psikososyal müdahaleler ve bireyselleştirilmiş rehabilitasyonu içerebilir.',
    whatIs: 'Gerçeklikle bağlantının zayıfladığı dönemlerle seyreder. Başkalarının duymadığı sesleri duyma (varsanı), çevredeki olayları kişisel tehdit olarak yorumlama (hezeyan) ve sosyal hayattan geri çekilme görülebilir. Şizofreni tanısı ve seyri kişiden kişiye önemli ölçüde değişir.',
    whatIsNot: 'Şizofreni çoklu kişilik bozukluğu değildir. Tanı kendi başına şiddet davranışı anlamına gelmez; toplumsal önyargı ve damgalama hastaların yaşam kalitesini olumsuz etkileyebilir.',
    symptomsEmotions: [
      'Duygusal ifadede donuklaşma (küntleşme)',
      'Sosyal ilişkilerden ve arkadaş çevresinden belirgin kopuş'
    ],
    symptomsBody: [
      'Özbakımda (yıkanma, giyinme) ve günlük düzende gerileme',
      'Amaçsız tekrarlayıcı hareketler ya da uzun süreli hareketsizlik'
    ],
    symptomsMind: [
      'İşitsel varsanılar (başkalarının duymadığı sesler ya da fısıltılar duyma)',
      'Kötülük görme şüpheleri (“Beni takip ediyorlar, bana zarar verecekler” inancı)',
      'Konuşmada mantık sıçramaları ve düşünce dağınıklığı'
    ],
    causes: [
      'Genetik, nörogelişimsel, nörobiyolojik ve çevresel etkenlerin karmaşık etkileşimi rol oynar; tablo tek bir kimyasal dengesizliğe indirgenemez.',
      'Aile öyküsü ve kalıtsal yatkınlık.',
      'Erken dönem beyin gelişimi etkenleri ve çevresel stresörler.'
    ],
    treatments: {
      therapy: 'Psikososyal rehabilitasyon, Toplum Ruh Sağlığı Merkezleri (TRSM) ve aile bilgilendirme çalışmaları.',
      meds: 'Düzenli antipsikotik ilaç tedavisi (günlük tabletler ya da ayda bir yapılan uzun etkili koruyucu enjeksiyonlar).',
      lifestyle: 'Düzenli uyku ritmi, alkol ve uyuşturucu maddelerden kesin uzak durma ve sosyal atölye katılımları.'
    },
    familyGuide: {
      whatToSay: [
        '“Duyduğun seslerin sana çok gerçek geldiğini biliyorum; ben o sesleri duymuyorum ama güvendesin ve yanındayım.”'
      ],
      whatNotToSay: [
        '“Uyduruyorsun, delirdin mi sen!”',
        '“Seslerle tartışma, mantıklı ol!”'
      ]
    },
    whenToDoctor: 'Kişi takip edildiğini söylüyor, kendi kendine konuşuyor ya da çevresinden aniden kopuyorsa acilen psikiyatri hekimine başvurulmalıdır.',
    faqs: [
      {
        q: 'Şizofreni tamamen geçer mi?',
        a: 'Şizofreni heterojen bir seyir gösterir; düzenli tedavi ve psikososyal rehabilitasyon ile birçok kişide belirtiler kontrol altına alınabilir ve işlevsellik desteklenebilir.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['schizophrenia', 'schizoaffective', 'delusional'],
    sources: ['https://www.nice.org.uk/guidance/cg178']
  },
  eating_disorders: {
    key: 'eating_disorders',
    slug: 'eating_disorders',
    name: 'Yeme Bozuklukları (Anoreksiya, Bulimiya & Tıkınırcasına Yeme)',
    shortTag: 'Yeme Bozukluğu Nedir?',
    seoHeading: 'Yeme Bozuklukları Nedir? Nedenleri, Belirtileri ve Tedavisi',
    warmIntro: 'Yeme bozuklukları her beden ağırlığında görülebilir. Tedavi tanıya, yaşa ve tıbbi risklere göre değişir. Anoreksiya, bulimiya, tıkınırcasına yeme ve ARFID birbirinden farklı durumlardır.',
    whatIs: 'Aşırı yemek kısıtlaması (Anoreksiya), aşırı yeme atakları ve ardından telafi edici davranışlar (Bulimiya), telafi davranışı olmadan tekrarlayan tıkınırcasına yeme atakları ya da beden algısı kaygısı olmaksızın besin kısıtlaması (ARFID) şeklinde görülebilir.',
    whatIsNot: 'Bu durum şımarıklık ya da iradesizlik değildir; kalp, sindirim ve hormonal sistemleri doğrudan etkileyebilen ciddi bir sağlık sorunudur.',
    symptomsEmotions: [
      'Kilo alma korkusunun günlük yaşamın merkezine yerleşmesi',
      'Yemek yedikten sonra yoğun suçluluk, utanç ve pişmanlık'
    ],
    symptomsBody: [
      'Hızlı ve aşırı kilo kaybı, kadınlarda adet düzensizliği ya da kesilmesi',
      'Kusmaya bağlı diş minesinde aşınma, boğaz ağrısı ve halsizlik'
    ],
    symptomsMind: [
      'Aynaya baktığında zayıf olmasına karşın kendini aşırı kilolu görme (beden algısı bozukluğu)',
      'Sürekli kalori sayma, yiyecekleri gizleme ve yalnız başına yeme eğilimi'
    ],
    causes: [
      'Mükemmeliyetçi mizaç ve yüksek onay arayışı.',
      'Toplumsal zayıflık dayatmaları ve beden baskısı.',
      'Geçmiş travmalar ya da aile içi çatışmalar.'
    ],
    treatments: {
      therapy: 'Yeme Bozukluklarına Özgü BDT (CBT-E) ve Aile Temelli Terapi (Maudsley modeli).',
      meds: 'Eşlik eden obsesif düşünceler, dürtüsellik ve depresyonu yatıştırmak için hekim kontrolünde ilaç desteği.',
      lifestyle: 'Beslenme planlaması ve tıbbi takip tek tip kurallarla değil; hastanın tanısına, yaşına ve tıbbi risklerine göre klinik ekip eşliğinde bireyselleştirilerek yürütülür.'
    },
    familyGuide: {
      whatToSay: [
        '“Görünüşün ya da kilon ne olursa olsun bizim için çok değerlisin; bu zorluğu beraber aşacağız.”'
      ],
      whatNotToSay: [
        '“Bir deri bir kemik kaldın, ye şunu artık!”',
        '“Bu kadar kusarsan hasta olursun, iradene sahip çık!”'
      ]
    },
    whenToDoctor: 'Hızlı kilo kaybı varsa, kişi yemek yemeyi reddediyor ya da yemek sonrası kusuyorsa derhal tıbbi destek alınmalıdır.',
    faqs: [
      {
        q: 'Yeme bozukluğunda hastaneye yatış gerekir mi?',
        a: 'Aşırı zayıflık ya da kan elektrolitlerinde hayati risk oluşturacak düşüşler varsa önce dahili denge sağlanır; ardından ayaktan poliklinik takibiyle terapi yürütülür.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['anorexia', 'bulimia', 'binge_eating', 'arfid'],
    sources: ['https://www.nice.org.uk/guidance/ng69']
  },
  burnout: {
    key: 'burnout',
    slug: 'burnout',
    name: 'Tükenmişlik Sendromu (Burnout) & Kronik Stres',
    shortTag: 'Tükenmişlik Nedir?',
    seoHeading: 'Tükenmişlik Sendromu (Burnout) Nedir? Belirtileri ve Kurtulma Yolları',
    warmIntro: 'ICD-11’de tükenmişlik, başarıyla yönetilemeyen kronik iş yeri stresiyle ilişkili mesleki bir fenomen olarak tanımlanır; bağımsız bir tıbbi hastalık değildir. Depresyon, anksiyete ve diğer yorgunluk nedenleriyle ayırıcı tanı önemlidir.',
    whatIs: 'Süreğen iş yeri stresinin yol açtığı duygusal tükenme, işe karşı yabancılaşma ve mesleki etkinlik duygusunda azalmayla tanımlanan mesleki bir fenomendir. Dinlenmekle kolayca geçmeyen bitkinlik görülebilir.',
    whatIsNot: 'Tükenmişlik tembellik değildir; çoğunlukla en çok sorumluluk alan, fedakar ve işini titizlikle yapan kişilerde ortaya çıkar.',
    symptomsEmotions: [
      'Güne başlarken iç sıkıntısı ve boğulma hissi',
      'Eskiden heyecan veren işlere karşı kayıtsızlık ve alaycılık (sinizm)',
      'İçsel boşluk hissi'
    ],
    symptomsBody: [
      'Boyun, omuz ve sırt kaslarında geçmeyen tutulmalar',
      'Dinlenmeyle düzelmeyen sürekli halsizlik',
      'Mide ve bağırsak hassasiyetleri'
    ],
    symptomsMind: [
      '“Ne yapsam yetersiz kalıyorum” düşüncesi',
      'Küçük sorunları zihinde büyütme ve tahammülsüzlük',
      'Dikkat toplamada güçlük'
    ],
    causes: [
      'Aşırı iş yükü ve kontrol imkanının kısıtlılığı.',
      'Sınır koyamama ve hayır diyememe alışkanlığı.',
      'Emeğin karşılıksız ve takdirsiz kalması.'
    ],
    treatments: {
      therapy: 'Şema Terapi ve BDT: Fedakarlık ve yüksek standartlar şemalarını ele alarak sağlıklı sınırlar çizmeyi öğretir.',
      meds: 'Eşlik eden majör depresyon ya da anksiyete bozukluğu varsa hekim desteğiyle ilaç tedavisi planlanır.',
      lifestyle: 'Mesai saatleri dışında iş iletişimini kesmek, hayır deme alıştırmaları ve suçluluk duymadan dinlenme zamanları yaratmak.'
    },
    familyGuide: {
      whatToSay: [
        '“Her şeyi tek başına sırtlanmak zorunda değilsin; dinlenmeyi fazlasıyla hak ettin.”'
      ],
      whatNotToSay: [
        '“Herkes çalışıyor, bir tek sen mi yoruldun?”',
        '“İşi bırak o zaman, dert ettiğin şeye bak!”'
      ]
    },
    whenToDoctor: 'Tükenmişlik hissi bir aydan uzun süredir devam ediyor ve depresif çökkünlüğe dönüşüyorsa profesyonel destek şarttır.',
    faqs: [
      {
        q: 'Tükenmişlik depresyona dönüşür mü?',
        a: 'Tükenmişlik kendi başına bir hastalık değildir ancak depresyon, anksiyete ve tiroid/anemi gibi diğer yorgunluk nedenleriyle belirtileri örtüşebilir; bu nedenle klinik ayırıcı tanı önemlidir.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['mdd', 'adjustment_disorder'],
    sources: ['https://www.who.int/standards/classifications/frequently-asked-questions/burn-out-an-occupational-phenomenon']
  },
  addiction: {
    key: 'addiction',
    slug: 'addiction',
    name: 'Bağımlılık (Alkol, Madde & Kumar/Davranışsal)',
    shortTag: 'Bağımlılık Nedir?',
    seoHeading: 'Bağımlılık Nedir? Bir İrade Sorunu Değil, Tedavi Edilebilir Beyin Hastalığıdır',
    warmIntro: 'Bağımlılık ve madde kullanım bozukluklarında tolerans veya yoksunluk her zaman bulunmaz. Alkol ve benzodiazepinlerin aniden kesilmesi bazı kişilerde tehlikeli olabilir. Opioid kullanım bozukluğunda yalnızca detoks uzun dönem tedavinin yerine geçmez.',
    whatIs: 'Zararlı sonuçlarına rağmen madde veya davranışın kontrolünü yitirme, kullanım isteği ve işlev kaybıyla seyreden tıbbi durumlardır. Tolerans gelişimi veya kesildiğinde yoksunluk görülmesi önemli bulgulardandır ancak tanı için her vakada bulunmaları şart değildir.',
    whatIsNot: 'Bağımlılık yalnızca keyif arayışı değildir; ilerleyen aşamalarda kişi zevk almak için değil, yoksunluğun yarattığı acıyı dindirebilmek için tüketmeye devam eder.',
    symptomsEmotions: [
      'Maddeye ulaşılamadığında aşırı öfke, saldırganlık ve huzursuzluk',
      'Bırakamamanın yarattığı suçluluk ve utanç duygusu'
    ],
    symptomsBody: [
      'Madde kesildiğinde titreme, terleme, mide bulantısı ve çarpıntı (yoksunluk tablosu)',
      'İştahsızlık, kilo kaybı ve uyku bozuklukları'
    ],
    symptomsMind: [
      'Aşerme (Craving): Zihnin gün boyu yalnızca maddeyi düşünmesi',
      'Kullanımı gizlemek için yalan söyleme ve inkar'
    ],
    causes: [
      'Genetik yatkınlık ve aile öyküsü.',
      'Çocukluk dönemi ihmalleri veya duygusal travmalar.',
      'Ruhsal acıyı uyuşturma ve kendi kendini tedavi etme arayışı.'
    ],
    treatments: {
      therapy: 'Motivasyonel Görüşme, Bağımlılık Odaklı BDT ve Adsız Alkolikler / YEDAM dayanışma grupları.',
      meds: 'Tıbbi arındırma (detoksifikasyon) ve aşermeyi azaltan koruyucu ilaç tedavileri (Naltrekson vb.).',
      lifestyle: 'Kullanıcı arkadaş çevresini ve mekanları değiştirmek; 115 YEDAM ücretsiz destek hattına başvurmak.'
    },
    familyGuide: {
      whatToSay: [
        '“Bu durumun bir hastalık olduğunu biliyoruz; tedavi olmak istediğinde sonuna kadar yanındayız.”'
      ],
      whatNotToSay: [
        '“Bizi hiç sevmiyorsun, bir türlü iradene sahip çıkamadın!”',
        '“Borçlarını bu sefer de ödeyelim, yeter ki bırak.” (Kurtarıcılık rolü bağımlılığı sürdürür)'
      ]
    },
    whenToDoctor: 'Madde miktarı arttığında, yoksunluk krizleri başladığında ya da aile ve iş hayatı bozulduğunda vakit kaybetmeden AMATEM ya da psikiyatri uzmanına gidilmelidir.',
    faqs: [
      {
        q: 'Bağımlı yakını olan aileler nasıl bir tutum sergilemeli?',
        a: 'Ailenin borçları ödemesi veya sonuçları örtbas etmesi hastalığı uzatır. Sağlıklı sınırlar çizerek kişiyi profesyonel tedaviye yönlendirmek esastır.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['alcohol_use', 'opioid_use', 'cannabis_use', 'stimulant_use', 'sedative_use', 'gambling_disorder']
  },
  grief: {
    key: 'grief',
    slug: 'grief',
    name: 'Uzamış & Komplike Yas Bozukluğu',
    shortTag: 'Komplike Yas Nedir?',
    seoHeading: 'Uzamış Yas Nedir? Normal Yas ile Farkları ve Tedavisi',
    warmIntro: 'Uzamış yas bozukluğu normal yastan farklıdır. DSM-5-TR erişkinlerde kayıptan sonra en az 12 ay, çocuk ve ergenlerde en az 6 ay öngörür. ICD-11 yaklaşımında en az 6 ay ve kültürel beklentileri aşan süreğen belirtiler değerlendirilir. Yas odaklı psikoterapi temel yaklaşımlardandır.',
    whatIs: 'Sevilen bir kişinin kaybının ardından normal yas sürecinde acı dalgalar halinde hafifler. Uzamış yas bozukluğunda ise belirlenen süre eşiklerinin ötesinde, kültürel beklentileri aşan yoğun özlem ve günlük işlevlerde belirgin bozulma sürer.',
    whatIsNot: 'Yas desteği giden kişiyi unutturmayı amaçlamaz; yaşanan kaybı kabullenerek onun sevgisini yaşamın içinde güvenli bir yere yerleştirmeyi hedefler.',
    symptomsEmotions: [
      'Kaybedilen kişiye karşı dinmeyen derin sızı ve yoğun özlem',
      'Kaybı kabullenememe ve dünyanın anlamsızlaştığı inancı',
      '“Keşke onun yerine ben ölseydim” suçluluğu'
    ],
    symptomsBody: [
      'Göğüste fiziksel bir ağırlık ve nefes almada güçlük',
      'Uyku ve iştah düzeninin uzun süre toparlanamaması'
    ],
    symptomsMind: [
      'Kaybı hatırlatan her şeyden kaçınma ya da tam tersine eşyalarına saplanıp kalma',
      'Geleceğe dair hiçbir plan yapamama'
    ],
    causes: [
      'Beklenmedik, ani ya da travmatik kayıplar (kaza, afet, intihar).',
      'Geçmişte çözülememiş duygusal çatışmalar veya suçluluk duyguları.'
    ],
    treatments: {
      therapy: 'Komplike Yas Terapisi ve EMDR: Veda edilememiş duygusal yükleri çalışmak ve yaşamı yeniden kurmak.',
      meds: 'Yasa majör depresyon tablosu eşlik ediyorsa hekim gözetiminde ilaç tedavisi.',
      lifestyle: 'Duyguları bastırmadan güvenilen kişilerle paylaşmak ve küçük adımlarla günlük yaşama dönmek.'
    },
    familyGuide: {
      whatToSay: [
        '“Acını paylaşıyorum; ağlamak istediğinde yanındayım, sana zaman tanıyorum.”'
      ],
      whatNotToSay: [
        '“Artık toparlan, ölenle ölünmez!”',
        '“Güçlü olmak zorundasın, çocukların için gül!”'
      ]
    },
    whenToDoctor: 'Kayıp sonrası günlük yaşamınız belirgin biçimde bozuluyorsa, yoğun sıkıntı veya güvenlik endişesi yaşıyorsanız destek almak için belirli bir sürenin dolmasını beklemeniz gerekmez.',
    faqs: [
      {
        q: 'Normal yas ile depresyon nasıl ayırt edilir?',
        a: 'Normal yasta acı dalgalar halinde gelir; güzel anılar hatırlandığında tebessüm edilebilir. Depresyonda ise sürekli bir değersizlik hissi, anlamsızlık ve hiçbir şeyden tat alamama hakimdir.'
      }
    ],
    contentStatus: 'complete',
    clinicalReviewStatus: 'reviewed',
    clinicalDisorderIds: ['prolonged_grief', 'mdd'],
    sources: ['https://pmc.ncbi.nlm.nih.gov/articles/PMC7801836/']
  },
  borderline: {
    key: 'borderline',
    slug: 'borderline',
    name: 'Borderline Kişilik Bozukluğu',
    shortTag: 'Borderline Kişilik',
    seoHeading: 'Borderline Kişilik Bozukluğu Nedir?',
    warmIntro: 'Borderline kişilik bozukluğu, duyguların düzenlenmesi, kendilik algısı ve kişilerarası ilişkilerde süreğen güçlüklerle karakterize bir ruhsal bozukluktur. Uygun psikoterapiyle belirtiler ve işlevsellik önemli ölçüde düzelebilir.',
    whatIs: 'Duygu düzenleme, benlik algısı ve ilişkilerde süreğen istikrarsızlık ve dürtüsellikle seyreden klinik bir tablodur.',
    whatIsNot: 'Borderline kişilik bozukluğu "ilgi çekme çabası", "karakter zayıflığı" veya değişmez bir etiket değildir. Bipolar bozukluktan farklı olarak duygusal değişimler saatler içinde ve sıklıkla ilişkisel tetikleyicilerle gelişir; uzunlamasına izlemde yapılandırılmış terapiyle iyileşme oranları yüksektir.',
    symptomsEmotions: [
      'Yoğun ve hızlı değişen duygusal dalgalanmalar',
      'Gerçek veya algılanan terk edilmeye karşı yoğun korku',
      'Kronik içsel boşluk hissi',
      'Yoğun ve kontrolü güç öfke nöbetleri'
    ],
    symptomsBody: [
      'Yoğun duygusal stres dönemlerinde gerginlik, çarpıntı veya bedensel uyuşma hissi',
      'Duygu düzenleme güçlüğüne eşlik eden uyku düzensizliği ve stres kaynaklı yorgunluk'
    ],
    symptomsMind: [
      'İlişkilerde aşırı idealize etme ile değersizleştirme arasında gidip gelme',
      'Değişken benlik ve kimlik algısı',
      'Kendine zarar verebilecek alanlarda dürtüsel davranışlar',
      'Stres altında geçici kuşkuculuk veya dissosiyatif kopma yaşantıları'
    ],
    causes: [
      'Çok Etkenli Etkileşim: Genetik yatkınlık, mizaç (yüksek duygusal duyarlılık), gelişimsel deneyimler ve çevresel etkenlerin etkileşimi söz konusudur.',
      'Travma İlişkisi: Çocukluk travması veya duygusal geçersizleştirme ortamları görülebilir ancak tanı için zorunlu değildir.'
    ],
    treatments: {
      therapy: 'Yapılandırılmış psikoterapiler temel yaklaşımdır. Diyalektik Davranış Terapisi (DBT), Mentalizasyon Temelli Terapi (MBT), Şema Terapi ve Aktarım Odaklı Psikoterapi (TFP) kanıt temelli seçeneklerdir.',
      meds: 'İlaçlar temel kişilik örüntüsünü tedavi etmek için rutin olarak tek başına kullanılmaz; eşlik eden depresyon, kaygı veya yoğun dürtüsel kriz dönemlerinde hedefli olarak planlanabilir.',
      lifestyle: 'Duygu düzenleme becerilerini günlük rutine taşımak, düzenli uyku-beslenme ritmini korumak, alkol/madde kullanımından kaçınmak ve kriz anları için önceden yazılı güvenli başa çıkma planı hazırlamak tedaviyi destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Duyguları küçümsemeden ve yargılamadan dinlemek ("Şu an çok zorlandığını görüyorum")',
        'Tutarlı, öngörülebilir sınırlar koymak ve kriz anlarında profesyonel destek alınmasını desteklemek'
      ],
      whatNotToSay: [
        '"Abartıyorsun" veya "Bilerek kriz çıkarıyorsun" diyerek duygusal acıyı geçersizleştirmemek',
        'Kriz anlarında ani tehditler, tutarsız sınırlar veya suçlayıcı tartışmalara girmemek'
      ]
    },
    differentialDiagnosis: 'Bipolar bozukluktan farklı olarak duygusal değişimler sıklıkla kişilerarası olaylarla ilişkilidir. İki bozukluk birlikte bulunabilir.',
    suicideRiskNotice: 'Tekrarlayan kendine zarar verme, intihar düşünceleri veya ağır işlev kaybı acil klinik değerlendirme gerektirir. Yakın tehlikede vakit kaybetmeden acil servise başvurulmalı veya 112 aranmalıdır.',
    whenToDoctor: 'Tekrarlayan kendine zarar verme, intihar düşünceleri, dürtüsel riskli davranışlar veya ilişkilerde ağır işlev kaybı profesyonel değerlendirme gerektirir.',
    faqs: [
      {
        q: 'Borderline kişilik bozukluğu düzelebilir mi?',
        a: 'Evet. Uzunlamasına çalışmalarda yapılandırılmış psikoterapi ve düzenli takip ile birçok kişide belirtilerin önemli ölçüde azaldığı ve tanı ölçütlerinin gerilediği gösterilmiştir.'
      },
      {
        q: 'Borderline ile bipolar bozukluk nasıl ayrılır?',
        a: 'Borderline\'da duygu değişimleri genellikle saatler içinde ve ilişkisel tetikleyicilerle gelişirken, bipolar bozuklukta günler-haftalar süren, uyku ihtiyacında azalmayla giden otonom dönemler görülür.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['borderline'],
    sources: ['https://www.nice.org.uk/guidance/cg78']
  },
  specific_phobia: {
    key: 'specific_phobia',
    slug: 'ozgul-fobi',
    name: 'Özgül Fobi',
    shortTag: 'Özgül Fobi Nedir?',
    seoHeading: 'Özgül Fobi Nedir?',
    warmIntro: 'Özgül fobi, belirli bir nesne veya durum karşısında gerçek tehlikeyle orantısız korku yaşanmasıdır. Hayvanlar, yükseklik, uçak yolculuğu, enjeksiyonlar ve kapalı alanlar sık görülen örneklerdir.',
    whatIs: 'Belirli bir nesne, hayvan, yükseklik, uçuş, enjeksiyon veya kapalı alan gibi durumlara yönelik yoğun, tekrarlayıcı ve süreğen korkudur.',
    whatIsNot: 'Olağan temkinlilik veya geçici çekinmeden farklı olarak belirgin sıkıntı veya günlük işlev kaybı oluşturur; kişi çoğu zaman korkusunun gerçek tehlikeyle orantısız olduğunun farkındadır.',
    symptomsEmotions: [
      'Tetikleyiciyle karşılaşınca veya onu düşününce başlayan yoğun korku',
      'Yaklaşan tehlike, kontrol kaybı veya panik hissi'
    ],
    symptomsBody: [
      'Çarpıntı, terleme, titreme ve nefes darlığı',
      'Kan-enjeksiyon-yaralanma tipi fobilerde tansiyon düşmesine bağlı baş dönmesi veya bayılma görülebilir'
    ],
    symptomsMind: [
      'Tetikleyici nesne veya durumdan aktif biçimde kaçınma',
      'Karşılaşma beklentisiyle günler öncesinden başlayan yoğun endişe'
    ],
    causes: [
      'Öğrenme ve Mizaç: Öğrenilmiş korku koşullandırması, olumsuz deneyimler, gözlemsel öğrenme, mizaç özellikleri ve genetik yatkınlık rol oynayabilir.'
    ],
    treatments: {
      therapy: 'Aşamalı maruz bırakma temelli BDT (ekspojür) temel tedavidir. Kan-enjeksiyon fobisinde bayılmayı önlemek için uygulamalı kas germe (applied tension) tekniği değerlendirilebilir.',
      meds: 'Rutin uzun süreli ilaç tedavisi genellikle gerekli değildir; nadir özel durumlarda hekim değerlendirmesiyle kısa süreli destek planlanabilir.',
      lifestyle: 'Zorlayıcı ve hazırlıksız yüzleştirmelerden kaçınarak, uzman eşliğinde basamaklandırılmış hedeflerle ilerlemek ve kaçınma döngüsünü kademeli azaltmak iyileşmeyi destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Korkuyu küçümsemeden uzman eşliğinde aşamalı ve güvenli ilerlemeyi desteklemek',
        'Küçük adımlarla kazanılan cesaret ve ilerlemeleri takdir etmek'
      ],
      whatNotToSay: [
        'Kişiyi hazırlıksız biçimde korktuğu nesne veya durumla zorla yüzleştirmek',
        '"Koca insan bundan mı korkar?" şeklinde alaycı veya utandırıcı ifadeler kullanmak'
      ]
    },
    differentialDiagnosis: 'Olağan korkudan işlev kaybı ve kaçınma süresiyle (≥6 ay) ayrılır. Sosyal ortamlarda yargılanma korkusu sosyal anksiyete, kaçamama korkusu agorafobi kapsamında değerlendirilir.',
    whenToDoctor: 'Korku tıbbi muayene veya kan verme gibi sağlık hizmetlerini almayı, seyahati, okulu veya işi engelliyorsa destek alınmalıdır.',
    faqs: [
      {
        q: 'Fobi sonradan gelişebilir mi?',
        a: 'Evet. Çoğunlukla çocuklukta başlasa da stresli bir deneyim veya tıbbi olay sonrası erişkinlikte de başlayabilir.'
      },
      {
        q: 'Özgül fobiler terapiyle düzelir mi?',
        a: 'Evet. Kademeli maruz bırakma temelli BDT özgül fobilerde en yüksek başarı oranına sahip yöntemlerden biridir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['specific_phobia'],
    sources: ['https://www.nhs.uk/mental-health/conditions/phobias/']
  },
  agoraphobia: {
    key: 'agoraphobia',
    slug: 'agorafobi',
    name: 'Agorafobi',
    shortTag: 'Agorafobi Nedir?',
    seoHeading: 'Agorafobi Nedir?',
    warmIntro: 'Agorafobi, kaçmanın zor olacağı veya ihtiyaç duyulduğunda yardım alınamayacağı düşünülen ortamlara yönelik yoğun korkudur.',
    whatIs: 'Toplu taşıma, kalabalıklar, açık veya kapalı alanlar ya da tek başına ev dışında bulunma gibi ortamlardan yoğun kaygı nedeniyle kaçınmayla seyreden anksiyete bozukluğudur.',
    whatIsNot: 'Agorafobi yalnızca "açık alan korkusu" veya isteksizlik değildir; asıl çekirdek, yardım alamama ya da utanç verici/panik benzeri belirtiler sırasında ortamdan çıkamama korkusudur ve panik bozukluğu olmadan da görülebilir.',
    symptomsEmotions: [
      'Kaçmanın zor olacağı ortamlara yönelik yoğun korku ve çaresizlik beklentisi',
      'Güvende hissettiği alanın dışına çıkarken artan huzursuzluk'
    ],
    symptomsBody: [
      'Çarpıntı, baş dönmesi, terleme ve nefes açlığı gibi otonom alarm belirtileri',
      'Dışarı çıkmadan önce mide bulantısı veya kas gerginliği'
    ],
    symptomsMind: [
      'Toplu taşımadan, kalabalıklardan, açık/kapalı alanlardan veya tek başına ev dışında bulunmaktan kaçınma',
      'Dışarı çıkabilmek için mutlaka güvendiği bir refakatçiye ihtiyaç duyma'
    ],
    causes: [
      'Sürdürücü Etkenler: Korku öğrenmesi, bedensel duyumlara yüksek duyarlılık, genetik yatkınlık ve kaçınmanın sağladığı kısa süreli rahatlamanın uzun vadede korkuyu pekiştirmesi belirtileri sürdürebilir.'
    ],
    treatments: {
      therapy: 'Aşamalı maruz bırakma temelli BDT temel psikoterapi yaklaşımlarındandır; güven davranışlarının ve kaçınmaların kademeli azaltılması hedeflenir.',
      meds: 'Uygun hastalarda hekim değerlendirmesiyle SSRI veya SNRI tedavisi değerlendirilebilir.',
      lifestyle: 'Kaçınılan alanlara çok küçük ve planlı adımlarla (ör. ev önünden kısa yürüyüşlerle) düzenli pratik yapmak, kafein gibi uyarıcıları sınırlamak ve uyku düzenini korumak süreci destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Kişiyi zorlamadan, küçük hedeflerle bağımsızlığını artırma çabalarını desteklemek',
        'Panik veya kaçınma duygusunun gerçek sıkıntısını kabul etmek'
      ],
      whatNotToSay: [
        'Kişinin yerine tüm dışarı işlerini üstlenerek uzun vadeli kaçınmayı kalıcı hale getirmek',
        'Ani ve hazırlıksız biçimde kalabalık ortamlara girmeye zorlamak'
      ]
    },
    differentialDiagnosis: 'Agorafobi yalnızca açık alan korkusu değildir. Panik bozukluğu olmadan da görülebilir; ayrıca tek bir nesneye sınırlı özgül fobiden ve yargılanma odaklı sosyal anksiyeteden ayrılır.',
    whenToDoctor: 'Evden çıkmak, toplu taşıma kullanmak, sağlık hizmetlerine ulaşmak veya iş/okul sorumluluklarını yerine getirmek zorlaşıyorsa klinik değerlendirme gerekir.',
    faqs: [
      {
        q: 'Agorafobi tedavi edilebilir mi?',
        a: 'Evet. Aşamalı maruz bırakma temelli psikoterapi ve gerektiğinde medikal destekle kaçınmalar ve işlev kaybı belirgin biçimde azalabilir.'
      },
      {
        q: 'Agorafobi için mutlaka panik atak yaşamak gerekir mi?',
        a: 'Hayır. Panik bozuklukla sık birliktelik gösterse de tam panik atak öyküsü olmadan da agorafobi tanısı konabilir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['agoraphobia'],
    sources: ['https://www.nhs.uk/mental-health/conditions/agoraphobia/']
  },
  postpartum: {
    key: 'postpartum',
    slug: 'dogum-sonrasi',
    name: 'Doğum Sonrası (Postpartum) Depresyon',
    shortTag: 'Doğum Sonrası Depresyon',
    seoHeading: 'Doğum Sonrası Depresyon Nedir?',
    warmIntro: 'Doğum sonrası depresyon, doğumdan sonraki dönemde gelişebilen ve kişinin duygudurumunu, günlük işlevlerini ve yaşam kalitesini etkileyen depresif bir tablodur.',
    whatIs: 'Doğum sonrası dönemde ortaya çıkan, süreğen çökkünlük, ilgi kaybı ve günlük işlevlerde zorlanmayla seyreden klinik depresyondur.',
    whatIsNot: 'Doğum sonrası depresyon "annelik yetersizliği", şımarıklık ya da ilk günlerde görülen ve iki haftada kendiliğinden düzelen geçici "annelik hüznü" (postpartum blues) değildir; tedavi edilebilir tıbbi bir durumdur.',
    symptomsEmotions: [
      'Süreğen çökkünlük, ağlama nöbetleri ve ilgi/zevk kaybı',
      'Yoğun suçluluk, yetersizlik hissi ve kaygı',
      'Bebekle bağ kurmakta zorlanma veya bebeğe zarar gelmesine dair bunaltıcı endişeler'
    ],
    symptomsBody: [
      'Dinlenmeyle geçmeyen aşırı yorgunluk ve enerji azalması',
      'Bebek uyuduğunda bile uyuyamama veya iştah değişiklikleri'
    ],
    symptomsMind: [
      'Karar vermede güçlük, dikkat dağınıklığı ve zihinsel sis hissi',
      '"İyi bir anne olamıyorum" şeklinde yoğun kendini suçlama düşünceleri',
      'Ağır olgularda kendine veya bebeğe zarar verme düşünceleri (acil değerlendirme gerektirir)'
    ],
    causes: [
      'Risk Etkenleri: Önceki depresyon veya bipolar bozukluk öyküsü, doğum sonrası ani hormonal değişimler, ağır uyku yoksunluğu, psikososyal stres ve yetersiz bakım desteği riske katkıda bulunabilir.'
    ],
    treatments: {
      therapy: 'Kişilerarası ilişkiler terapisi (KİT), BDT ve yapılandırılmış sosyal/bakım desteği hafif-orta ve ağır olgularda temel seçenekler arasındadır.',
      meds: 'Klinik gerekliliğe göre antidepresan tedavisi değerlendirilebilir. Emzirme güvenliliği (ör. düşük süt geçişli seçenekler), önceki tedavi yanıtı ve altta bipolar bozukluk olasılığı mutlaka hekimce değerlendirilmelidir.',
      lifestyle: 'Mümkün olduğunca kesintisiz gece uykusu blokları oluşturmak için bebek bakımını paylaşmak, kısa açık hava yürüyüşleri ve düzenli beslenmeyi ihmal etmemek iyileşmeyi destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Gece beslenmeleri veya ev işleri dahil bebek bakımını aktif biçimde paylaşarak dinlenme fırsatı sağlamak',
        'Suçlayıcı olmayan, dinleyici ve pratik destek sunmak'
      ],
      whatNotToSay: [
        '"Anne olan herkes yorulur, biraz sabret" veya "Bebeğin sağlıklı, neden üzülüyorsun?" diyerek duyguları küçümsememek',
        'Anneyi yalnızca eleştirmek veya bakım konusunda baskı kurmak'
      ]
    },
    differentialDiagnosis: 'Postpartum blues genellikle doğumdan sonraki ilk günlerde görülür ve iki hafta içinde hafifleyerek geçer. Postpartum psikoz ise uykusuzluk, taşkınlık, kafa karışıklığı ve gerçeklik değerlendirmesinde bozulmayla seyreden acil bir tablodur.',
    suicideRiskNotice: 'İntihar düşünceleri, psikotik belirtiler (sanrı/halüsinasyon) veya anne/bebek güvenliğini tehdit eden herhangi bir durum tıbbi acildir ve derhal acil değerlendirme gerektirir.',
    whenToDoctor: 'Belirtiler iki haftayı aşıyorsa, şiddetliyse veya günlük bakım ve işlevselliği bozuyorsa psikiyatri veya kadın-doğum ekibine başvurulmalıdır. Anne/bebek güvenliğine dair risk veya gerçeklik algısında bozulma acil başvuru nedenidir.',
    faqs: [
      {
        q: 'Emzirirken doğum sonrası depresyon tedavisi mümkün mü?',
        a: 'Evet. Psikoterapinin yanı sıra emzirmeyle uyumluluk verisi güçlü seçilmiş ilaçlar, anne ve bebeğin yarar-risk dengesi değerlendirilerek kişiselleştirilebilir.'
      },
      {
        q: 'Annelik hüznü (baby blues) ile doğum sonrası depresyon farkı nedir?',
        a: 'Annelik hüznü ilk 1–2 hafta içinde hafif dalgalanmalar şeklinde görülüp kendiliğinden geriler; postpartum depresyon ise daha şiddetli, iki haftadan uzun süren ve tedavi gerektiren bir klinik tablodur.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['perinatal_depression'],
    sources: [
      'https://www.nice.org.uk/guidance/cg192',
      'https://pubmed.ncbi.nlm.nih.gov/37486661/'
    ]
  },
  pmdd: {
    key: 'pmdd',
    slug: 'pmdb',
    name: 'Premenstrüel Disforik Bozukluk (PMDB)',
    shortTag: 'PMDB Nedir?',
    seoHeading: 'Premenstrüel Disforik Bozukluk (PMDB) Nedir?',
    warmIntro: 'PMDB, adet döngüsünün adet öncesi döneminde belirgin duygusal ve fiziksel belirtiler oluşturan, günlük yaşamı ve ilişkileri etkileyebilen bir bozukluktur.',
    whatIs: 'Belirtilerin adet öncesindeki son haftada (luteal fazda) belirginleşip adet başladıktan sonraki birkaç gün içinde gerilediği ve günlük işlevselliği etkileyen döngüsel bir duygudurum bozukluğudur. En az iki ardışık döngü boyunca günlük belirti kaydı tanıyı doğrulamaya yardımcı olur.',
    whatIsNot: 'PMDB sıradan bir "adet öncesi gerginlik" (PMS) veya "hormonal kapris" değildir; iş, okul ve ilişkileri bozacak şiddette tekrarlayan bir duygudurum bozukluğudur ve mevcut depresyonun adet öncesi kötüleşmesinden ayrı değerlendirilir.',
    symptomsEmotions: [
      'Belirgin irritabilite, öfke veya kişilerarası çatışma artışı',
      'Duygusal dalgalanma, çökkünlük, umutsuzluk ve kaygı'
    ],
    symptomsBody: [
      'Belirgin enerji azalması, kolay yorulma ve uyku/iştah değişimleri',
      'Karında şişkinlik, meme hassasiyeti, eklem veya kas ağrıları'
    ],
    symptomsMind: [
      'Konsantrasyon güçlüğü ve bunalmış/kontrolü kaybetmiş hissetme',
      'Duygulara yönelik aşırı hassasiyet veya reddedilmeye duyarlılık artışı'
    ],
    causes: [
      'Döngüsel Duyarlılık: Normal döngüsel hormon değişimlerine (özellikle progesteron metabolitleri ve serotonerjik yanıt yollarına) artmış merkezi sinir sistemi duyarlılığının rol oynadığı düşünülmektedir. Kanda hormon düzeylerinin anormal olması gerekmez.'
    ],
    treatments: {
      therapy: 'Bilişsel Davranışçı Terapi (BDT) duygu düzenleme ve döngüsel başa çıkma becerileri için değerlendirilebilir.',
      meds: 'SSRI grubu ilaçlar (sürekli veya yalnızca luteal fazda kullanım şeklinde) ve uygun hastalarda hormonal ovülasyon baskılayıcı seçenekler hekimce değerlendirilebilir.',
      lifestyle: 'En az iki ay günlük belirti takibi yapmak, düzenli uyku ve aerobik egzersizi sürdürmek, luteal fazda kafein/alkolü azaltmak semptom yönetimini destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Döngüsel zorlanmayı küçümsemeden anlamaya çalışmak ve belirti takibini desteklemek',
        'Zor geçen günlerde rutin yükleri paylaşarak esneklik göstermek'
      ],
      whatNotToSay: [
        '"Yine günün mü geldi?" veya "Hepsi hormonlardan, abartıyorsun" şeklinde küçümseyici ifadeler kullanmak',
        'Kişinin yaşadığı belirgin sıkıntıyı gerçek dışı saymak'
      ]
    },
    differentialDiagnosis: 'PMS genellikle daha hafiftir ve ağır duygudurum/işlev kaybı ölçütlerini karşılamaz. Mevcut depresyon, panik bozukluk veya bipolar bozukluğun adet öncesi kötüleşmesi (premenstrüel alevlenme) PMDB ile aynı değildir.',
    whenToDoctor: 'Döngüsel duygusal ve fiziksel belirtiler her ay iş, eğitim veya ilişkileri bozuyorsa ya da yoğun umutsuzluk oluşturuyorsa psikiyatri veya kadın hastalıkları uzmanına başvurulmalıdır.',
    faqs: [
      {
        q: 'PMDB hormon testiyle anlaşılır mı?',
        a: 'Hayır. PMDB\'de genellikle hormon düzeyleri normal aralıktadır; tanı en az iki ardışık döngü boyunca tutulan prospektif belirti günlüğü ve klinik değerlendirme ile konur.'
      },
      {
        q: 'PMDB için ilaçlar sadece adet öncesi günlerde kullanılabilir mi?',
        a: 'Evet. Klinik kılavuzlar seçilmiş SSRI tedavilerinin sürekli kullanımın yanı sıra yalnızca luteal fazda (adet öncesi dönemde) de etkili olabildiğini göstermektedir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['pmdd'],
    sources: ['https://pubmed.ncbi.nlm.nih.gov/37973069/']
  },
  dissociative: {
    key: 'dissociative',
    slug: 'dissosiyatif',
    name: 'Dissosiyatif Bozukluklar',
    shortTag: 'Dissosiyatif Bozukluklar',
    seoHeading: 'Dissosiyatif Bozukluklar Nedir?',
    warmIntro: 'Dissosiyasyon; bilinç, bellek, kimlik, algı ve kendilik deneyimi arasındaki bütünleşmenin geçici veya süreğen biçimde bozulmasıdır.',
    whatIs: 'Başlıca türleri dissosiyatif amnezi, depersonalizasyon/derealizasyon bozukluğu ve dissosiyatif kimlik bozukluğudur.',
    whatIsNot: 'Dissosiyasyon "rol yapma", ilgi arayışı veya otomatik olarak psikoz (gerçeklikten kopuş) değildir; depersonalizasyon/derealizasyonda kişi yaşadığı yabancılaşmanın gerçek dışı göründüğünün farkındadır.',
    symptomsEmotions: [
      'Duygusal uyuşma, donuklaşma veya sanki duyguları dışarıdan izliyormuş hissi',
      'Zaman ve bellek boşluklarına eşlik eden kaygı veya şaşkınlık'
    ],
    symptomsBody: [
      'Bedeninin kendine ait değilmiş, hafiflemiş veya robotikmiş gibi hissedilmesi',
      'Stres altında bedensel duyumlarda azalma veya baş dönmesi/bulanıklık hissi'
    ],
    symptomsMind: [
      'Kendine yabancılaşma (depersonalizasyon) ve çevrenin sisli/gerçek dışı gelmesi (derealizasyon)',
      'Belirli kişisel dönemlere veya stresli olaylara ilişkin açıklanamayan bellek boşlukları',
      'Kimlik ve kendilik deneyiminde kesintiler veya süreklilik kaybı'
    ],
    causes: [
      'İlişkili Etkenler: Travmatik yaşantılar ve yoğun stres önemli ilişkili etkenlerdir. Ancak her dissosiyatif deneyim travma veya psikiyatrik bozukluk anlamına gelmez; geçici yorgunluk veya panik sırasında da hafif kopma yaşanabilir.'
    ],
    treatments: {
      therapy: 'Kişiye özgü travma ve dissosiyasyon odaklı psikoterapi, önce güvenlik ve duygusal stabilizasyonun sağlanması ve işlevselliğin desteklenmesi temel yaklaşımlardır.',
      meds: 'Dissosiyasyonu doğrudan tedavi ettiği kanıtlanmış özgül bir ilaç bulunmamaktadır; eşlik eden depresyon, kaygı veya uyku bozukluğu için destekleyici tedavi planlanabilir.',
      lifestyle: 'Duyusal "topraklama" (grounding — çevreye beş duyu ile odaklanma) pratikleri, düzenli uyku rutini ve alkol/maddeden kaçınma belirtilerin tetiklenmesini azaltmaya yardımcı olur.'
    },
    familyGuide: {
      whatToSay: [
        'Kişiyi travmatik anıları hemen anlatmaya zorlamadan, sakin, yargısız ve güvenli bir iletişim sürdürmek',
        'Kopma anlarında sakin ses tonuyla şimdi ve buradaya (ortama) nazikçe yönlendirmek'
      ],
      whatNotToSay: [
        '"Bunu uyduruyorsun" veya "Bilerek unutuyorsun" gibi geçersizleştirici ifadeler kullanmak',
        'Hazır değilken travmatik ayrıntıları sorgulayarak kişiyi bunaltmak'
      ]
    },
    differentialDiagnosis: 'Epilepsi (özellikle temporal lob nöbetleri), nörolojik hastalıklar, madde etkileri, panik atak ve psikotik bozukluklar değerlendirilmelidir. Depersonalizasyon/derealizasyonda gerçeklik değerlendirmesi korunur.',
    suicideRiskNotice: 'Kendine zarar verme, intihar düşünceleri veya ani/açıklanamayan bilinç kaybı ve kaçış dönemleri varsa vakit kaybetmeden tıbbi ve psikiyatrik değerlendirme alınmalıdır.',
    whenToDoctor: 'Tekrarlayan bellek boşlukları, günlük işlevi bozan kopma nöbetleri veya güvenlik sorunları psikiyatrik değerlendirme gerektirir. Ani başlayan bilinç değişikliği tıbbi açıdan acil inceleme gerektirir.',
    faqs: [
      {
        q: 'Dissosiyasyon psikoz mudur?',
        a: 'Hayır. Farklı klinik fenomenlerdir; depersonalizasyon/derealizasyonda gerçeği değerlendirme korunur, ancak bazı belirtiler örtüşebileceği için uzman ayırıcı tanısı gerekir.'
      },
      {
        q: 'Her gerçekdışılık hissi dissosiyatif bozukluk mudur?',
        a: 'Hayır. Yoğun stres, uykusuzluk, migren veya panik atak sırasında da geçici depersonalizasyon yaşanabilir; tanı için süreklilik ve belirgin işlev kaybı aranır.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['did', 'dissociative_amnesia', 'dpdr'],
    sources: ['https://www.nhs.uk/mental-health/conditions/dissociative-disorders/']
  },
  bdd: {
    key: 'bdd',
    slug: 'beden-dismorfik',
    name: 'Beden Dismorfik Bozukluğu',
    shortTag: 'Beden Dismorfik Bozukluğu',
    seoHeading: 'Beden Dismorfik Bozukluğu Nedir?',
    warmIntro: 'Beden dismorfik bozukluğu, başkaları tarafından fark edilmeyen veya hafif görülen fiziksel özelliklerle yoğun ve sıkıntı verici biçimde uğraşılmasıdır.',
    whatIs: 'Algılanan görünüm kusurlarıyla yoğun biçimde meşgul olma, tekrarlayıcı kontrol veya gizleme davranışları ve belirgin işlev kaybıyla seyreden bir bozukluktur.',
    whatIsNot: 'Beden dismorfik bozukluğu sıradan estetik beğeni kaygısı veya "kendini beğenmişlik" değildir; kişi çoğu zaman kusurlu algıladığı bölge nedeniyle yoğun utanç yaşar ve bu durum OKB ilişkili bozukluklar içinde tanımlanır.',
    symptomsEmotions: [
      'Algılanan fiziksel kusur nedeniyle yoğun utanç, tiksinti veya kaygı',
      'Sosyal ortamlarda fark edilme korkusu ve çökkünlük'
    ],
    symptomsBody: [
      'Cilt, burun, saç veya diğer bölgeleri saatlerce inceleme, makyajla/giysiyle gizleme ya da aşırı bakım ritüelleri',
      'Tekrarlayan dermatolojik veya estetik müdahale arayışı'
    ],
    symptomsMind: [
      'Sürekli aynaya bakma veya tam tersine aynalardan bütünüyle kaçınma',
      'Kendi görünümünü durmaksızın başkalarıyla veya eski fotoğraflarla karşılaştırma',
      'Başkalarından tekrar tekrar görünüm hakkında güvence arama ve sosyal kaçınma'
    ],
    causes: [
      'Çok Etkenli Etkileşim: Görsel ayrıntı işleme farklılıkları, bilişsel yanlılıklar, gelişimsel deneyimler, biyolojik/genetik yatkınlık ve sosyal etkenlerin etkileşimi rol oynayabilir.'
    ],
    treatments: {
      therapy: 'Beden dismorfik bozukluğuna uyarlanmış BDT (ayna ritüellerini ve kaçınmayı azaltan maruz bırakma ve tepki önleme) temel yaklaşımlardandır.',
      meds: 'Uygun hastalarda yeterli doz ve sürede SSRI tedavisi değerlendirilebilir. Kozmetik/cerrahi müdahaleler genellikle temel psikiyatrik sorunu çözmez.',
      lifestyle: 'Sosyal medyadaki filtreli görünüm karşılaştırmalarını sınırlamak, ayna kontrol sürelerini kademeli azaltmak ve tedavi planına sadık kalmak iyileşmeyi destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Görünüm ayrıntılarını tartışmadan kişinin yaşadığı yoğun sıkıntıyı ve acıyı ciddiye almak',
        'Kanıt temelli BDT ve psikiyatrik değerlendirmeyi nazikçe desteklemek'
      ],
      whatNotToSay: [
        '"Hiçbir şeyin yok, saçmalıyorsun" demek veya saatlerce görünüm hakkında tekrarlayan güvence vermeye devam etmek',
        'Sorunu çözeceği düşüncesiyle gereksiz estetik/kozmetik işlemleri teşvik etmek'
      ]
    },
    differentialDiagnosis: 'Olağan görünüm kaygısından çok daha yoğun, zaman alıcı (günde ≥1 saat) ve işlev bozucudur. Yalnızca kilo ve beden yağı odaklı kaygılarda yeme bozuklukları değerlendirilmelidir.',
    suicideRiskNotice: 'Beden dismorfik bozukluğunda yoğun utanç, umutsuzluk ve intihar düşünceleri görülebilir. Görünüm düşünceleri günlük yaşamı ağır etkiliyorsa veya intihar düşüncesi varsa derhal acil/uzman değerlendirmesi alınmalıdır.',
    whenToDoctor: 'Görünümle ilgili düşünceler günde saatler alıyorsa, evden çıkmayı/sosyal yaşamı engelliyorsa veya umutsuzluk yaratıyorsa psikiyatrik değerlendirme gerekir.',
    faqs: [
      {
        q: 'Estetik ameliyat veya dermatolojik işlemler BDD\'yi tedavi eder mi?',
        a: 'Genellikle temel bozukluğu tedavi etmez; işlemler sonrasında kaygı sıklıkla sürer veya başka bir beden bölgesine kayar. Bu nedenle psikiyatrik değerlendirme önemlidir.'
      },
      {
        q: 'Beden dismorfik bozukluğu OKB ile ilişkili midir?',
        a: 'Evet. Tekrarlayıcı zihinsel uğraşlar ve ayna/gizleme ritüelleri nedeniyle obsesif-kompulsif ve ilişkili bozukluklar grubunda sınıflandırılır.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['bdd'],
    sources: ['https://www.nice.org.uk/guidance/cg31']
  },
  trichotillomania: {
    key: 'trichotillomania',
    slug: 'trikotillomani',
    name: 'Trikotillomani (Saç Yolma Bozukluğu)',
    shortTag: 'Trikotillomani',
    seoHeading: 'Trikotillomani (Saç Yolma Bozukluğu) Nedir?',
    warmIntro: 'Trikotillomani, saçların veya vücuttaki diğer kılların tekrarlayıcı biçimde yolunması ve bu davranışı durdurmakta güçlük yaşanmasıdır.',
    whatIs: 'Saç, kaş veya kirpik gibi vücut kıllarının tekrarlayıcı biçimde yolunmasıyla giden ve klinik olarak deri yolma bozukluğundan ayrı ele alınan bir bozukluktur.',
    whatIsNot: 'Trikotillomani basit bir "kötü alışkanlık" veya irade zayıflığı değildir; kişi davranışı durdurmayı defalarca denediği halde istemsiz veya otomatik dürtü döngüleriyle karşılaşabilir.',
    symptomsEmotions: [
      'Davranış sonrasında yoğun utanç, suçluluk ve gizleme ihtiyacı',
      'Yolma öncesinde artan içsel gerginlik veya sıkılma hissi'
    ],
    symptomsBody: [
      'Saçlı deride bölgesel seyrelme/açılmalar, kaş veya kirpik kaybı',
      'Yolma bölgesinde hassasiyet ve nadiren saç yutmaya (trikofaji) bağlı mide-bağırsak şikayetleri'
    ],
    symptomsMind: [
      'Yolmaya yönelik tekrarlayan dürtü ve durdurma girişimlerinde zorlanma',
      'Bazen stres anında odaklı, bazen kitap okurken/ekran karşısında farkında olmadan (otomatik) yolma davranışı'
    ],
    causes: [
      'Katkı Sağlayan Etkenler: Duyusal düzenleme özellikleri, alışkanlık döngüleri, stres, kaygı ve bireysel yatkınlık etkili olabilir.'
    ],
    treatments: {
      therapy: 'Alışkanlığı tersine çevirme eğitimi (HRT) ve uyaran kontrolünü içeren davranışçı tedaviler temel kanıtlı yaklaşımlardır.',
      meds: 'İlaçların kanıtı davranışçı tedavilere kıyasla daha sınırlıdır; eşlik eden depresyon/OKB varsa veya uzman değerlendirmesiyle ek seçenekler tartışılabilir.',
      lifestyle: 'Yüksek riskli tetikleyici anları (ör. yalnız ders çalışma veya televizyon izleme) belirleyip elleri meşgul eden alternatif nesneler ve fiziksel bariyerler kullanmak tedaviyi destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Yargılamadan tetikleyici durumların fark edilmesini desteklemek',
        'Davranışçı terapi sürecindeki küçük ilerlemeleri cesaretlendirmek'
      ],
      whatNotToSay: [
        '"Ellerini çek, yapma artık!" diyerek cezalandırmak, azarlamak veya sürekli kontrol etmek',
        'Saç kaybı nedeniyle utandırıcı yorumlar yapmak'
      ]
    },
    differentialDiagnosis: 'Alopesi areata veya mantar enfeksiyonu gibi dermatolojik saç kaybı nedenleri dışlanmalıdır. Deri yolma bozukluğu (ekskoriyasyon) ve görünüm kusuru odaklı BDB ayrı durumlardır.',
    whenToDoctor: 'Belirgin saç kaybı, sosyal kaçınma veya davranışı kontrol etmekte güçlük varsa psikiyatrik değerlendirme alınmalıdır. Saç yutma (trikofaji) ve buna eşlik eden karın ağrısı/kusma acil tıbbi inceleme gerektirir.',
    faqs: [
      {
        q: 'Kişi saçını her zaman bilerek mi yolar?',
        a: 'Hayır. Davranış bazen gerginliği azaltmaya yönelik odaklı biçimde, bazen de kişi farkında olmadan (otomatik modda) ortaya çıkabilir.'
      },
      {
        q: 'Trikotillomani tedavisinde hangi terapi etkilidir?',
        a: 'Farkındalık eğitimi, rakip tepki geliştirme ve uyaran kontrolünü içeren Alışkanlığı Tersine Çevirme Eğitimi (HRT) birinci basamak yöntemdir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['trichotillomania'],
    sources: [
      'https://www.nhs.uk/mental-health/conditions/trichotillomania/',
      'https://pubmed.ncbi.nlm.nih.gov/30446196/'
    ]
  },
  dementia: {
    key: 'dementia',
    slug: 'demans',
    name: 'Demans',
    shortTag: 'Demans Nedir?',
    seoHeading: 'Demans Nedir?',
    warmIntro: 'Demans, bilişsel işlevlerde önceki düzeye göre gelişen ve bağımsız günlük yaşamı etkileyen gerilemeyi tanımlayan bir klinik sendromdur.',
    whatIs: 'Bellek, planlama, dil, yönelim veya davranış alanlarındaki gerilemenin günlük yaşamda bağımsızlığı etkilediği klinik bir sendromdur. Belirtiler altta yatan demans türüne göre değişebilir.',
    whatIsNot: 'Demans yaşlanmanın kaçınılmaz, normal bir sonucu değildir. Ayrıca ani başlayan dalgalı bilinç bulanıklığı (deliryum) ve tedavi edilebilir vitamin eksiklikleri veya depresyon kaynaklı unutkanlık (psödodemans) demansla karıştırılmamalıdır.',
    symptomsEmotions: [
      'Davranış, ilgi düzeyi (apati) veya kişilik örüntüsünde değişiklikler',
      'Alışılmış ortamlarda bile artan huzursuzluk, kaygı veya kuşkuculuk'
    ],
    symptomsBody: [
      'Uyku-uyanıklık döngüsünde bozulma (akşamüstü/gece ajitasyonu)',
      'İleri evrelerde veya belirli tiplerde yürüme, denge ve özbakım güçlükleri'
    ],
    symptomsMind: [
      'Yakın dönem olayları unutmaya başlama ve sözcük bulmada zorlanma',
      'İlaç takibi, fatura ödeme gibi planlama gerektiren işlerde güçlük ve yönelim bozukluğu'
    ],
    causes: [
      'Başlıca Nedenler: Alzheimer hastalığı, beyin damar hastalıkları (vasküler demans), Lewy cisimcikli demans ve frontotemporal dejenerasyon başlıca nedenler arasındadır.'
    ],
    treatments: {
      therapy: 'Bilişsel uyarım, günlük rutinlerin sadeleştirilmesi, ev güvenliği düzenlemeleri ve bakım veren destek programları temel bileşenlerdir.',
      meds: 'Altta yatan nedene özgü değerlendirme yapılır; geri döndürülebilir tıbbi nedenler taranır ve uygun hastalarda bilişsel belirtilere yönelik hekimce ilaç seçenekleri değerlendirilebilir.',
      lifestyle: 'Düzenli günlük rutin, görsel hatırlatıcılar, işitme/görme desteklerinin güncel tutulması, hafif fiziksel aktivite ve sosyal temasın korunması işlevselliği destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Kısa, sakin ve net cümlelerle konuşmak; günlük rutinleri öngörülebilir tutmak',
        'Kişinin yapabildiği alanlarda güvenli bağımsızlığını mümkün olduğunca korumak'
      ],
      whatNotToSay: [
        '"Bunu beş dakika önce söyledin, hiç dinlemiyorsun" diyerek sürekli düzeltmek veya tartışmaya girmek',
        'Bakım veren desteğini ihmal edip tüm yükü tek başına sırtlanmaya çalışmak'
      ]
    },
    differentialDiagnosis: 'Normal yaşlanma, hafif bilişsel bozukluk, depresyon, ilaç yan etkileri (ör. antikolinerjikler), B12/tiroid eksiklikleri ve deliryum değerlendirilmelidir. Ani bilinç veya dikkat değişikliği acil tıbbi neden düşündürür.',
    whenToDoctor: 'Bilişsel değişiklikler ilaç yönetimini, mali işleri, ev güvenliğini veya günlük yaşamı etkiliyorsa nöroloji/psikiyatri değerlendirmesi gerekir. Ani kötüleşme acil değerlendirme nedenidir.',
    faqs: [
      {
        q: 'Demans ve Alzheimer aynı şey midir?',
        a: 'Hayır. Demans bilişsel gerileme sendromunun genel adıdır; Alzheimer hastalığı ise demansın en sık görülen nedenlerinden biridir.'
      },
      {
        q: 'Her unutkanlık demans başlangıcı mıdır?',
        a: 'Hayır. Stres, uyku bozukluğu, depresyon, tiroid hastalıkları ve vitamin eksiklikleri de geri döndürülebilir unutkanlığa yol açabilir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['alzheimer_ncd', 'vascular_ncd', 'lewy_body_ncd', 'frontotemporal_ncd', 'mild_ncd'],
    sources: ['https://www.nice.org.uk/guidance/ng97']
  },
  autism: {
    key: 'autism',
    slug: 'otizm',
    name: 'Otizm Spektrum Bozukluğu',
    shortTag: 'Otizm Spektrumu',
    seoHeading: 'Otizm Spektrum Bozukluğu Nedir?',
    warmIntro: 'Otizm, sosyal iletişim ve etkileşim özellikleriyle, sınırlı veya tekrarlayıcı davranış ve ilgi örüntüleriyle karakterize nörogelişimsel bir durumdur. Destek gereksinimleri kişiden kişiye değişir.',
    whatIs: 'Gelişimsel öykü, klinik gözlem, aile ve okul bilgilerinin birlikte değerlendirilmesiyle tanınan nörogelişimsel bir durumdur. Tek bir çevrimiçi test tanı koydurmaz.',
    whatIsNot: 'Otizm ebeveyn tutumlarından ("soğuk ebeveynlik") veya aşılardan kaynaklanmaz; "iyileştirilmesi gereken bir karakter kusuru" değil, farklı düzeylerde destek gereksinimi olabilen nörogelişimsel bir farklılıktır.',
    symptomsEmotions: [
      'Duyusal aşırı yüklenme veya öngörülemeyen değişimler sırasında yoğun bunalma ve stres',
      'Sosyal beklentileri sürekli telafi etmeye (maskelemeye) bağlı yorgunluk'
    ],
    symptomsBody: [
      'Ses, ışık, koku veya dokunma gibi duyusal uyaranlara aşırı ya da düşük hassasiyet',
      'Tekrarlayıcı motor hareketler (ör. el çırpma, sallanma) ve öz-düzenleyici davranışlar'
    ],
    symptomsMind: [
      'Karşılıklı sosyal iletişim ve sözel olmayan ipuçlarında farklılıklar',
      'Rutin değişikliklerinde ve geçişlerde zorlanma',
      'Belirli konulara yönelik derin ve yoğun ilgi alanları'
    ],
    causes: [
      'Gelişimsel ve Genetik Etkenler: Güçlü genetik katkı ve çeşitli erken beyin gelişimi etkenleri söz konusudur. Otizm ebeveyn tutumlarından veya çocukluk aşılarından kaynaklanmaz.'
    ],
    treatments: {
      therapy: 'Bireyin yaşına ve ihtiyaçlarına uyarlanmış gelişimsel, iletişimsel (dil-konuşma dahil), eğitsel müdahaleler ve aile destek programları temel yaklaşımdır.',
      meds: 'İlaçlar otizmin çekirdek nörogelişimsel özelliklerini ortadan kaldırmaz; eşlik eden DEHB, kaygı, uyku sorunu veya ciddi irritabilite gibi klinik durumlar için hekimce değerlendirilebilir.',
      lifestyle: 'Duyusal ortamı (gürültü/ışık) öngörülebilir hale getirmek, net iletişim kullanmak ve bireyin güçlü yanlarıyla özel ilgilerini desteklemek yaşam kalitesini artırır.'
    },
    familyGuide: {
      whatToSay: [
        'Çocuğun veya bireyin iletişim biçimini, duyusal ihtiyaçlarını ve güçlü yönlerini dikkate almak',
        'Değişiklikleri önceden haber vererek geçişleri kolaylaştırmak'
      ],
      whatNotToSay: [
        'Zararsız öz-düzenleyici hareketleri baskılamaya veya göz temasını zorla dayatmaya odaklanmak',
        'Aşıları veya ebeveynlik biçimini suçlayan bilimsellik dışı iddialara yönelmek'
      ]
    },
    differentialDiagnosis: 'Dil gecikmesi, işitme kaybı, DEHB, sosyal anksiyete ve zihinsel gelişim farklılıkları klinik değerlendirmede birlikte ele alınır.',
    whenToDoctor: 'Erken dönemde göz teması/ortak dikkat azlığı, konuşma gecikmesi, iletişim güçlüğü veya daha önce kazanılmış becerilerde kayıp fark edildiğinde çocuk psikiyatrisi değerlendirmesi alınmalıdır.',
    faqs: [
      {
        q: 'Otizm erişkinlikte fark edilebilir mi?',
        a: 'Evet. Özellikle sosyal maskeleme becerisi yüksek kişiler veya kadınlar, destek gereksinimleri belirginleştiğinde erişkin yaşta tanı alabilir.'
      },
      {
        q: 'Çevrimiçi testler otizm tanısı koyar mı?',
        a: 'Hayır. Tarama ölçekleri yalnızca ön fikir verir; kesin tanı kapsamlı gelişimsel öykü ve uzman klinik değerlendirmesiyle konur.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['autism_spectrum'],
    sources: [
      'https://www.nice.org.uk/guidance/cg128',
      'https://www.nice.org.uk/guidance/cg170',
      'https://www.nice.org.uk/guidance/cg142'
    ]
  },
  childhood_adhd: {
    key: 'childhood_adhd',
    slug: 'cocuk-dehb',
    name: 'Çocuklarda DEHB',
    shortTag: 'Çocuklarda DEHB',
    seoHeading: 'Çocuklarda DEHB Nedir?',
    warmIntro: 'Dikkat eksikliği ve hiperaktivite bozukluğu, gelişim düzeyiyle uyumsuz dikkat, hareketlilik veya dürtü kontrolü güçlükleriyle karakterize nörogelişimsel bir bozukluktur.',
    whatIs: 'Belirtilerin çocuklukta başlaması, birden fazla ortamda (ev ve okul gibi) görülmesi ve işlevselliği etkilemesi önemlidir. Değerlendirmede uyku sorunları, öğrenme bozuklukları ve anksiyete göz önünde bulundurulmalıdır.',
    whatIsNot: 'DEHB "şımarıklık", "tembellik" veya yetersiz anne-baba disiplini değildir; hareketli olan her çocukta DEHB bulunmaz ve dikkat güçlüğü yalnızca ders ilgisizliğinden ibaret değildir.',
    symptomsEmotions: [
      'Çabuk engellenme hissi, sabırsızlık ve duygu düzenlemede zorlanma',
      'Sürekli uyarı alma nedeniyle düşebilen özgüven'
    ],
    symptomsBody: [
      'Gelişim düzeyine göre aşırı hareketlilik, kıpırdanma ve oturması beklenen durumlarda yerinden kalkma',
      'Uyku saatine geçişte güçlük ve motor huzursuzluk'
    ],
    symptomsMind: [
      'Dikkatin kolay dağılması, yönergeleri takip edememe, görevleri tamamlayamama ve eşya unutkanlığı',
      'Söz kesme, sıra beklemekte zorlanma ve sonucu düşünmeden atılma (dürtüsellik)'
    ],
    causes: [
      'Nörogelişimsel Etkenler: Güçlü genetik yatkınlık ve yönetici işlev ağlarındaki nörogelişimsel etkenler önemlidir. Yetersiz disiplin DEHB\'nin nedeni değildir.'
    ],
    treatments: {
      therapy: 'Çocuk ve aileye yönelik psikoeğitim, ebeveyn davranış yönetimi eğitimi ve okul temelli bireyselleştirilmiş sınıf düzenlemeleri temel yaklaşımlardır.',
      meds: 'Orta-şiddetli olgularda veya davranışsal müdahalelerin yetersiz kaldığı durumlarda yaşa uygun ilaç tedavisi çocuk psikiyatristince değerlendirilir.',
      lifestyle: 'Kısa ve adım adım yönergeler, öngörülebilir günlük rutinler, düzenli uyku, ekran süresi dengesi ve öğretmenle yakın iş birliği süreci destekler.'
    },
    familyGuide: {
      whatToSay: [
        'Büyük görevleri küçük, net parçalara bölmek ve anlık olumlu pekiştirme kullanmak',
        'Ev ile okul arasında tutarlı ve destekleyici iletişim kurmak'
      ],
      whatNotToSay: [
        '"Tembelsin" veya "İstesen yaparsın" gibi etiketleyici ve suçlayıcı ifadeler kullanmak',
        'Sadece hatalara odaklanıp uzun, soyut nutuklar çekmek'
      ]
    },
    differentialDiagnosis: 'Özgül öğrenme güçlüğü, uyku apnesi/yetersiz uyku, işitme-görme sorunları, kaygı bozuklukları ve yaşa uygun normal çocukluk hareketliliği ayırıcı tanıda değerlendirilir.',
    whenToDoctor: 'Dikkat, hareketlilik veya dürtü güçlükleri en az 6 aydır okul başarısını, ev içi uyumu veya akran ilişkilerini belirgin etkiliyorsa çocuk psikiyatrisi değerlendirmesi önerilir.',
    faqs: [
      {
        q: 'Hareketli her çocukta DEHB var mıdır?',
        a: 'Hayır. Çocuklarda hareketlilik çoğu zaman yaşına uygundur; tanı için belirtilerin birden fazla ortamda sürmesi ve belirgin işlev kaybı yaratması gerekir.'
      },
      {
        q: 'DEHB yalnızca hiperaktif erkek çocuklarda mı görülür?',
        a: 'Hayır. Dikkatsizliğin önde olduğu görünüm özellikle kız çocuklarında hiperaktivite olmadan sessizce seyredebildiği için geç fark edilebilir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['childhood_adhd'],
    sources: ['https://www.nice.org.uk/guidance/ng87']
  },
  tourette_tic: {
    key: 'tourette_tic',
    slug: 'tourette-tik',
    name: 'Tourette Sendromu ve Tik Bozuklukları',
    shortTag: 'Tourette & Tikler',
    seoHeading: 'Tourette Sendromu ve Tik Bozuklukları',
    warmIntro: 'Tikler, ani, tekrarlayıcı motor hareketler veya seslerdir. Tourette sendromunda çocukluk döneminde başlayan motor ve vokal tiklerin bir yıldan uzun süreli öyküsü bulunur.',
    whatIs: 'Motor ve/veya vokal tiklerin türü ve şiddeti zamanla dalgalanabilir. Çocukluk ve ergenlikte başlayabilen bu nörogelişimsel durumda stres, heyecan ve yorgunluk bazı kişilerde tikleri artırabilir.',
    whatIsNot: 'Tikler çocuğun veya kişinin bilerek yaptığı "kötü alışkanlıklar" değildir. Ayrıca Tourette sendromu, sanıldığı gibi her hastada küfür etme (koprolali) ile seyretmez; bu belirti hastaların yalnızca küçük bir alt grubunda görülür.',
    symptomsEmotions: [
      'Tikler öncesinde artan rahatsız edici bedensel "öncül dürtü" (premonitory urge) ve sonrasında kısa süreli rahatlama',
      'Sosyal ortamlarda fark edilme kaygısı veya utanma'
    ],
    symptomsBody: [
      'Göz kırpma, yüz buruşturma, baş sallama ve omuz silkme gibi motor tikler',
      'Boğaz temizleme, burun çekme, öksürme veya kısa sesler çıkarma gibi vokal tikler'
    ],
    symptomsMind: [
      'Tikleri kısa süreliğine bastırmaya çalışmanın yarattığı zihinsel yorgunluk',
      'Sıklıkla eşlik edebilen DEHB veya obsesif-kompulsif belirtiler açısından değerlendirme ihtiyacı'
    ],
    causes: [
      'Nörogelişimsel Etkenler: Genetik ve nörogelişimsel etkenler (kortiko-striatal-talamo-kortikal devreler) rol oynar. Stres, uykusuzluk ve yorgunluk bazı kişilerde tikleri geçici olarak artırabilir.'
    ],
    treatments: {
      therapy: 'İşlev kaybı yaratmayan hafif tiklerde aile ve okulun bilgilendirilmesi ile izlem yeterli olabilir. Zorlayıcı tiklerde Tikler İçin Kapsamlı Davranışsal Müdahale (CBIT) kanıta dayalı bir yaklaşımdır.',
      meds: 'Tikler ağrıya, fiziksel yaralanmaya veya belirgin işlev kaybına yol açıyorsa uzman hekimce seçilmiş ilaçlar değerlendirilebilir.',
      lifestyle: 'Yeterli uyku, stres yönetiminin desteklenmesi, okul öğretmenlerinin bilgilendirilmesi ve tiklere odaklanmayan sakin bir ev ortamı belirti dalgalanmalarını hafifletir.'
    },
    familyGuide: {
      whatToSay: [
        'Tiklerin istemsiz olduğunu bilerek sakin kalmak ve okul ortamında damgalamayı önlemek',
        'Sadece tıbbi/psikolojik ihtiyaç varsa davranışsal destek (CBIT) arayışını desteklemek'
      ],
      whatNotToSay: [
        'Tikleri cezalandırmak, alay etmek veya çocuğu sürekli "Yapma, tut kendini!" diyerek zorlamak',
        'Her tik hareketini dikkatle izleyip uyarmak (bu durum stresi ve tikleri artırabilir)'
      ]
    },
    differentialDiagnosis: 'Gelişimsel stereotipiler, OKB kompulsiyonları, ilaç ilişkili hareketler, alerjik boğaz temizleme veya nörolojik hareket bozuklukları değerlendirilmelidir.',
    whenToDoctor: 'Tikler bir yılı aşkın sürüyorsa ya da boyun/kas ağrısına, kendine zarar vermeye, akran zorbalığına veya okul sorunlarına yol açıyorsa çocuk psikiyatrisi değerlendirmesi gerekir.',
    faqs: [
      {
        q: 'Tourette sendromunda herkes küfür eder mi?',
        a: 'Hayır. İstemsiz küfür veya uygunsuz söz söyleme (koprolali) tüm hastalarda bulunmaz; klinik olguların küçük bir bölümünde görülür.'
      },
      {
        q: 'Çocuklukta başlayan tikler erişkinlikte azalır mı?',
        a: 'Birçok kişide tik şiddeti geç ergenlik ve erken erişkinlik dönemine doğru kendiliğinden hafifler veya yönetilebilir düzeye iner.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['tourette_tic'],
    sources: [
      'https://www.cdc.gov/tourette-syndrome/diagnosis/',
      'https://www.cdc.gov/tourette-syndrome/articles/behavioral-treatment-for-tics-that-works.html'
    ]
  },
  excoriation: {
    key: 'excoriation',
    slug: 'deri-yolma',
    name: 'Deri Yolma Bozukluğu (Ekskoriyasyon)',
    shortTag: 'Deri Yolma Bozukluğu',
    seoHeading: 'Deri Yolma Bozukluğu Nedir?',
    warmIntro: 'Ekskoriyasyon bozukluğu, kişinin cildini tekrarlayıcı biçimde yolması sonucunda lezyonların oluşması ve davranışı kontrol etmekte zorlanmasıdır.',
    whatIs: 'Ciltteki kabukların, sivilcelerin veya sağlıklı derinin tekrarlayıcı biçimde yolunması, durdurma girişimlerine karşın lezyon ve izlerin gelişmesiyle seyreden ayrı bir tanıdır.',
    whatIsNot: 'Deri yolma bozukluğu basit bir bakım titizliği veya "el alışkanlığı" değildir; aynı zamanda yalnızca görünüm kusuru kaygısıyla yapılan BDB davranışlarından veya özkıyım amaçlı kendine zarar vermeden farklıdır.',
    symptomsEmotions: [
      'Yara izleri ve davranışı kontrol edememe nedeniyle yoğun utanç ve gizleme eğilimi',
      'Yolma öncesi gerginlik veya odaklanma, sonrasında geçici rahatlama ve pişmanlık'
    ],
    symptomsBody: [
      'Yüz, kollar, parmak kenarları veya vücuttaki kabukları, sivilceleri ya da sağlıklı cildi yolma',
      'Tekrarlayan açık yaralar, kabuklanmalar, kalıcı izler ve ikincil cilt enfeksiyonları'
    ],
    symptomsMind: [
      'Tekrarlanan bırakma girişimlerine karşın davranışı durduramama',
      'Ciltteki pürüzleri arama ve bazen farkında olmadan otomatik yolma döngüleri'
    ],
    causes: [
      'Katkı Sağlayan Etkenler: Alışkanlık döngüleri, dokunsal/duyusal tetikleyiciler, stres ve bireysel yatkınlık katkıda bulunabilir.'
    ],
    treatments: {
      therapy: 'Alışkanlığı tersine çevirme eğitimi (HRT), kabul ve kararlılık yaklaşımları ve uyaran kontrolünü içeren davranışçı tedaviler temel yöntemlerdir.',
      meds: 'Açık deri yaralarının tıbbi/dermatolojik bakımı önemlidir; davranışçı tedaviye ek ilaç seçenekleri gerekiyorsa uzman hekimce değerlendirilir.',
      lifestyle: 'Tırnakları kısa tutmak, banyo/ayna önünde geçirilen kontrol süresini sınırlamak, yara bölgelerini korumak ve elleri meşgul eden alternatifler kullanmak tetikleyicileri azaltır.'
    },
    familyGuide: {
      whatToSay: [
        'Eleştiri yerine anlayışlı destek sunmak ve davranışçı terapiye katılımı teşvik etmek',
        'Yolmanın arttığı stresli veya yorgun saatlerin fark edilmesini kolaylaştırmak'
      ],
      whatNotToSay: [
        '"Yine cildini mahvetmişsin, ellerine hakim ol" şeklinde utandırıcı eleştirilerde bulunmak',
        'Cilt yaralarını sürekli açıp kontrol etmeye zorlamak'
      ]
    },
    differentialDiagnosis: 'Primer dermatolojik hastalıklar (ör. kaşıntılı egzama), madde etkileri (ör. uyarıcılar), beden dismorfik bozukluğu ve farklı amaçlarla ortaya çıkan kendine zarar verme davranışları değerlendirilmelidir.',
    whenToDoctor: 'Tekrarlayan yaralar, izler, sosyal kaçınma veya kontrol güçlüğü varsa destek alınmalıdır. Kızarıklık, şişlik, sıcaklık artışı veya akıntı gibi enfeksiyon belirtileri tıbbi değerlendirme gerektirir.',
    faqs: [
      {
        q: 'Deri yolma bozukluğu OKB midir?',
        a: 'OKB ile ilişkili bozukluklar grubunda sınıflandırılır ancak obsesif düşüncelerden ziyade beden odaklı tekrarlayıcı davranış döngüsüyle tanımlanan ayrı bir tanıdır.'
      },
      {
        q: 'Cilt bakımına veya dermatolojik tedaviye ek psikolojik destek gerekir mi?',
        a: 'Evet. Yaraların tıbbi bakımı önemli olsa da tekrarlamayı durdurmak için davranışçı terapi (HRT) temel rol oynar.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['excoriation'],
    sources: [
      'https://www.nhs.uk/mental-health/conditions/skin-picking-disorder/',
      'https://pubmed.ncbi.nlm.nih.gov/30446196/'
    ]
  },
  binge_eating: {
    key: 'binge_eating',
    slug: 'tikinircasina-yeme',
    name: 'Tıkınırcasına Yeme Bozukluğu',
    shortTag: 'Tıkınırcasına Yeme',
    seoHeading: 'Tıkınırcasına Yeme Bozukluğu Nedir?',
    warmIntro: 'Tıkınırcasına yeme bozukluğu, tekrarlayan aşırı yeme atakları sırasında kontrol kaybı yaşanması ve bunun belirgin sıkıntıya neden olmasıyla karakterizedir.',
    whatIs: 'Kısa sürede olağandan belirgin ölçüde fazla yemek yeme ve bu sırada kontrol kaybı hissetmeyle seyreden, düzenli telafi edici davranışların (kusma, aşırı laksatif gibi) eşlik etmediği bir yeme bozukluğudur.',
    whatIsNot: 'Tıkınırcasına yeme bozukluğu "iradesizlik" veya bayram/kutlama günlerindeki olağan fazla yeme değildir; belirgin kontrol kaybı ve sonrasında yoğun ruhsal sıkıntıyla seyreder ve yalnızca yüksek kilolu kişilerde görülmez.',
    symptomsEmotions: [
      'Yeme atağı sonrasında yoğun suçluluk, utanç, kendinden tiksinme veya çökkünlük',
      'Ataklar öncesinde veya sırasında bunaltı ve duygusal gerginlik'
    ],
    symptomsBody: [
      'Normalden çok daha hızlı yemek yeme',
      'Fiziksel olarak aç olmadan yeme ve rahatsızlık verecek düzeyde dolgunluk hissedene kadar yemeyi sürdürme'
    ],
    symptomsMind: [
      'Ne kadar yediğinden utanma nedeniyle gizlice veya yalnız başına yeme',
      'Yeme sırasında duramama ve kontrolü kaybetmişlik hissi'
    ],
    causes: [
      'Çok Etkenli Yapı: Genetik yatkınlık, aşırı katı/kısıtlayıcı diyet döngüleri, duygu düzenleme güçlükleri, psikolojik ve sosyal etkenler rol oynayabilir.'
    ],
    treatments: {
      therapy: 'Yeme bozukluğuna özgü bilişsel davranışçı terapi (BDT-E), rehberli öz-yardım ve kişilerarası terapi temel kanıta dayalı yaklaşımlardır.',
      meds: 'İlaçlar seçilmiş hastalarda hekimce değerlendirilebilir ancak psikoterapi ve düzenli beslenme yapılandırması olmadan tek başına temel tedavi olarak sunulmamalıdır.',
      lifestyle: 'Öğün atlamayı ve katı yasaklı diyetleri bırakarak düzenli, yeterli ana ve ara öğünler oluşturmak biyolojik açlık ataklarını ve kontrol kaybını azaltmada kritiktir.'
    },
    familyGuide: {
      whatToSay: [
        'Katı diyet baskısı kurmadan düzenli öğünleri ve uzman psikoterapi desteğini teşvik etmek',
        'Kişinin kilo veya dış görünüşünden bağımsız olarak duygusal yükünü anlayışla dinlemek'
      ],
      whatNotToSay: [
        'Utandırma, yiyecekleri saklama/kilitleme, kilo odaklı eleştiri veya aşırı kısıtlayıcı diyet önerileri yapmak',
        '"Boğazını tutsan geçer" gibi damgalayıcı ifadeler kullanmak'
      ]
    },
    differentialDiagnosis: 'Bulimiya nervozadan farklı olarak düzenli telafi edici davranışlar (kendini kusturma, laksatif/diüretik kötüye kullanımı veya aşırı telafi egzersizi) bulunmaz. Her aşırı yeme olayı bozukluk anlamına gelmez.',
    suicideRiskNotice: 'Yeme bozukluğuna ağır çökkünlük, yoğun utanç veya kendine zarar verme/intihar düşünceleri eşlik ediyorsa gecikmeden profesyonel ve acil değerlendirme alınmalıdır.',
    whenToDoctor: 'Kontrol kaybı ve aşırı yeme atakları haftada en az bir kez tekrarlıyor, belirgin sıkıntı veya metabolik/ruhsal sorunlara yol açıyorsa profesyonel destek alınmalıdır.',
    faqs: [
      {
        q: 'Tıkınırcasına yeme bozukluğu yalnızca kilolu kişilerde mi görülür?',
        a: 'Hayır. Her beden ağırlığında görülebilir; tanı kilo veya beden kitle indeksi üzerinden değil, kontrol kaybı ve yeme ataklarının sıklığı üzerinden konur.'
      },
      {
        q: 'Sıkı diyet yapmak atakları azaltır mı?',
        a: 'Tam tersine; aşırı kısıtlayıcı diyetler biyolojik açlığı ve yoksunluk hissini artırarak tıkınırcasına yeme ataklarını daha sık tetikleyebilir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['binge_eating'],
    sources: ['https://www.nice.org.uk/guidance/ng69']
  },
  postpartum_psychosis: {
    key: 'postpartum_psychosis',
    slug: 'postpartum-psikoz',
    name: 'Postpartum Psikoz',
    shortTag: 'Postpartum Psikoz',
    seoHeading: 'Postpartum Psikoz Nedir?',
    warmIntro: 'Postpartum psikoz, doğum sonrasında çoğunlukla ilk haftalarda ortaya çıkan ağır bir psikiyatrik acildir. Hızlı değerlendirme ve tedavi gerektirir.',
    whatIs: 'Doğum sonrasında ani başlayan, gerçeklik değerlendirmesinin ve düşünce süreçlerinin ağır biçimde etkilenebildiği acil klinik bir tablodur.',
    whatIsNot: 'Postpartum psikoz sıradan bir "lohusa hüznü" (baby blues) ya da hafif yorgunluk değildir; kendi kendine geçmesini beklemek tehlikelidir ve hızla dalgalanan ağır bir psikiyatrik acil durumdur.',
    symptomsEmotions: [
      'Mani (aşırı coşku, taşkınlık, öfke) veya ağır depresyon ve şaşkınlık belirtileri',
      'Saatler içinde hızla değişebilen yoğun duygusal dalgalanmalar'
    ],
    symptomsBody: [
      'Belirgin uykusuzluk veya uyku ihtiyacının neredeyse tamamen ortadan kalkması',
      'Huzursuzluk, yerinde duramama veya tam tersine donuklaşma/içe kapanma'
    ],
    symptomsMind: [
      'Düşünce ve davranışlarda saatler/günler içinde hızlı ve olağandışı değişiklik',
      'Kafa karışıklığı, zaman-yer şaşkınlığı, gerçek dışı sanrılar ve halüsinasyonlar'
    ],
    causes: [
      'Risk Faktörleri: Önceki postpartum psikoz öyküsü, bipolar bozukluk veya şizoafektif bozukluk tanısı ve bazı ailesel yatkınlıklar riski belirgin artırır. Önceden psikiyatrik tanısı olmayan kişilerde de ani olarak gelişebilir.'
    ],
    treatments: {
      therapy: 'Acil uzman psikiyatri değerlendirmesi ve çoğunlukla anne-bebek güvenliğini gözeten hastane ortamında yakın klinik izlem gerekir.',
      meds: 'Klinik duruma göre antipsikotikler, duygudurum düzenleyiciler veya ağır acil olgularda EKT değerlendirilebilir; uygun tedavide tam iyileşme şansı yüksektir.',
      lifestyle: 'Kriz yatışıp tıbbi stabilizasyon sağlandıktan sonra kesintisiz uyku düzeninin korunması, düzenli psikiyatrik takip ve sonraki gebelikler için önceden koruyucu plan yapılması hayati önem taşır.'
    },
    familyGuide: {
      whatToSay: [
        'Kişiyi yalnız bırakmamak, bebeğin güvenli bakımını derhal başka bir yetişkine devretmek ve vakit kaybetmeden acil servise/112\'ye başvurmak',
        'Sakin ve destekleyici bir tutumla tıbbi yardıma ulaşmayı sağlamak'
      ],
      whatNotToSay: [
        'Sanrılar veya halüsinasyonlarla tartışmaya girmek ya da "Kafanda kuruyorsun, biraz uyu geçer" diyerek acil başvuruyu ertelemek',
        'Kişiyi bebekle yalnız bırakmak'
      ]
    },
    differentialDiagnosis: 'Postpartum depresyon, postpartum blues, enfeksiyon/tiroid/eklampsi veya kanama gibi doğumla ilişkili tıbbi komplikasyonlara bağlı deliryum mutlaka acil tıbbi taramayla birlikte değerlendirilmelidir.',
    suicideRiskNotice: 'Postpartum psikoz şüphesinde beklenmemelidir. Anne veya bebeğin güvenliği açısından acil servise başvurulmalı ya da 112 Acil Çağrı Merkezi aranmalıdır.',
    whenToDoctor: 'Doğumdan sonraki günlerde/haftalarda ani uykusuzluk, kafa karışıklığı, tuhaf inançlar, halüsinasyonlar veya davranış değişimi varsa beklemeksizin acil tıbbi yardım alınmalıdır.',
    faqs: [
      {
        q: 'Postpartum psikoz ile lohusa depresyonu aynı mı?',
        a: 'Hayır. Lohusa depresyonunda çökkünlük ve kaygı öne çıkarken, postpartum psikozda gerçeklik değerlendirmesi, uyku düzeni ve düşünce süreçleri saatler-günler içinde ağır biçimde bozulabilir ve acil müdahale gerektirir.'
      },
      {
        q: 'Postpartum psikoz tedavi edilebilir mi?',
        a: 'Evet. Bir psikiyatrik acil olmasına karşın erken tıbbi müdahale ve uygun ilaç/hastane bakımıyla belirtiler genellikle iyi yanıt verir ve tam toparlanma sağlanabilir.'
      }
    ],
    isDraft: true,
    contentStatus: 'complete',
    clinicalReviewStatus: 'pending_review',
    clinicalDisorderIds: ['postpartum_psychosis'],
    sources: [
      'https://www.nice.org.uk/guidance/cg192',
      'https://www.nhs.uk/mental-health/conditions/post-partum-psychosis/'
    ]
  }
};

import { THERAPIES_DATA, type TherapyEntry } from '../data/patientTherapiesData';
export { DISORDERS_PATIENT_DATA, THERAPIES_DATA, type TherapyEntry };

export const PatientGuideView: React.FC<PatientGuideViewProps> = ({
  onSwitchToProfessional,
  onOpenClinicalDisorder,
  onOpenExperimentalLab,
  onOpenPsychodynamic,
  onNavigateHome,
  onSyncTarget,
  initialTarget
}) => {
  const { lang, isEn } = useLanguage();

  // 6 Main Tabs:
  // 1. disorders -> "Hastalıklar & Belirtiler"
  // 2. symptoms -> "Belirtiler & Psikiyatri A–Z"
  // 3. therapies -> "Terapiler Hakkında"
  // 4. meds_faq -> "İlaçlar Sıkça Sorulan Sorular"
  // 5. approaches_info -> "Doğru Bilinen Yanlışlar"
  // 6. emergencies -> "Acil Durumlar (112)"
  const getInitialTab = (target?: string): 'disorders' | 'symptoms' | 'approaches_info' | 'therapies' | 'meds_faq' | 'emergencies' => {
    if (!target || target === 'hastaliklar' || target === 'disorders' || target === 'conditions') return 'disorders';
    if (
      target === 'belirtiler' ||
      target === 'yaygin-sikayetler' ||
      target === 'symptoms' ||
      target.startsWith('belirtiler/') ||
      target.startsWith('symptoms/')
    ) return 'symptoms';
    if (
      target === 'yaklasimlar-ve-bilgiler' ||
      target === 'yaklasimlar_bilgiler' ||
      target === 'dogrular-yanlislar' ||
      target === 'facts-myths'
    ) return 'approaches_info';
    if (target === 'terapiler' || target === 'therapies') return 'therapies';
    if (target === 'ilaclar-sss' || target === 'ilaclar_sss' || target === 'medications-faq') return 'meds_faq';
    if (target === 'acil-durumlar' || target === 'acil_durumlar' || target === 'emergency') return 'emergencies';
    return 'disorders';
  };

  const getInitialSymptomSlug = (target?: string): string => {
    if (target && (target.startsWith('belirtiler/') || target.startsWith('symptoms/'))) {
      const prefix = target.startsWith('belirtiler/') ? 'belirtiler/' : 'symptoms/';
      const slug = target.slice(prefix.length).toLowerCase();
      const matched = findSymptomByAnySlug(slug);
      if (matched) return matched.slug;
    }
    return COMMON_SYMPTOMS_DATA[0].slug;
  };

  const getInitialDisorderKey = (target?: string): DisorderKey => {
    if (!target) return 'depression';
    const clean = target.toLowerCase();
    if (clean === 'depression' || clean === 'depresyon' || clean === 'mdd' || clean === 'pdd' || clean === 'perinatal_depression') return 'depression';
    if (clean === 'anxiety' || clean === 'anksiyete' || clean === 'yab' || clean === 'gad' || clean === 'separation_anxiety' || clean === 'selective_mutism') return 'anxiety';
    if (clean === 'panic' || clean === 'panik' || clean === 'panik-atak') return 'panic';
    if (clean === 'bipolar' || clean === 'bipolar2' || clean === 'cyclothymia') return 'bipolar';
    if (clean === 'ocd' || clean === 'okb' || clean === 'hoarding') return 'ocd';
    if (clean === 'adhd' || clean === 'dehb') return 'adhd';
    if (clean === 'childhood_adhd' || clean === 'childhood-adhd' || clean === 'cocuk-dehb') return 'childhood_adhd';
    if (clean === 'tourette_tic' || clean === 'tourette-tic' || clean === 'tourette-tik') return 'tourette_tic';
    if (clean === 'excoriation' || clean === 'deri-yolma' || clean === 'skin-picking') return 'excoriation';
    if (clean === 'binge_eating' || clean === 'binge-eating' || clean === 'tikinircasina-yeme') return 'binge_eating';
    if (clean === 'postpartum_psychosis' || clean === 'postpartum-psychosis' || clean === 'postpartum-psikoz') return 'postpartum_psychosis';
    if (clean === 'ptsd' || clean === 'travma' || clean === 'tssb' || clean === 'complex_ptsd' || clean === 'acute_stress' || clean === 'adjustment_disorder') return 'ptsd';
    if (clean === 'social_anxiety' || clean === 'social-anxiety' || clean === 'sosyal_fobi' || clean === 'sosyal-kaygi' || clean === 'sosyalfobi') return 'social_anxiety';
    if (clean === 'insomnia' || clean === 'uyku' || clean === 'uykusuzluk' || clean === 'insomni' || clean === 'hypersomnolence' || clean === 'narcolepsy' || clean === 'parasomnias' || clean === 'restless_legs') return 'insomnia';
    if (clean === 'somatization' || clean === 'bedensellestirme' || clean === 'hipokondriazis' || clean === 'hastalik-kaygisi' || clean === 'somatic' || clean === 'illness_anxiety' || clean === 'fnd_conversion' || clean === 'factitious') return 'somatization';
    if (clean === 'schizophrenia' || clean === 'sizofreni' || clean === 'psikoz' || clean === 'schizoaffective' || clean === 'delusional' || clean === 'brief_psychotic' || clean === 'schizophreniform' || clean === 'substance_psychosis' || clean === 'catatonia_syndrome') return 'schizophrenia';
    if (clean === 'eating_disorders' || clean === 'eating-disorders' || clean === 'yeme_bozukluklari' || clean === 'anoreksiya' || clean === 'bulimiya' || clean === 'yeme-bozuklugu' || clean === 'anorexia' || clean === 'bulimia' || clean === 'arfid' || clean === 'pica' || clean === 'rumination_disorder') return 'eating_disorders';
    if (clean === 'burnout' || clean === 'tukenmislik' || clean === 'tukenmislik-sendromu') return 'burnout';
    if (clean === 'addiction' || clean === 'bagimlilik' || clean === 'alkol-bagimliligi' || clean === 'alcohol_use' || clean === 'opioid_use' || clean === 'cannabis_use' || clean === 'stimulant_use' || clean === 'sedative_use' || clean === 'gambling_disorder') return 'addiction';
    if (clean === 'grief' || clean === 'yas' || clean === 'komplike-yas' || clean === 'uzamis-yas' || clean === 'prolonged_grief') return 'grief';
    if (clean === 'borderline' || clean === 'sinir-kisilik' || clean === 'antisocial' || clean === 'narcissistic_pd' || clean === 'paranoid_pd' || clean === 'schizoid_pd' || clean === 'schizotypal_pd' || clean === 'histrionic_pd' || clean === 'avoidant_pd' || clean === 'dependent_pd' || clean === 'ocpd') return 'borderline';
    if (clean === 'specific_phobia' || clean === 'specific-phobia' || clean === 'ozgul-fobi') return 'specific_phobia';
    if (clean === 'agoraphobia' || clean === 'agorafobi') return 'agoraphobia';
    if (clean === 'postpartum' || clean === 'dogum-sonrasi') return 'postpartum';
    if (clean === 'pmdd' || clean === 'pmdb') return 'pmdd';
    if (clean === 'dissociative' || clean === 'dissosiyatif' || clean === 'did' || clean === 'dissociative_amnesia' || clean === 'dpdr') return 'dissociative';
    if (clean === 'bdd' || clean === 'beden-dismorfik') return 'bdd';
    if (clean === 'trichotillomania' || clean === 'trikotillomani') return 'trichotillomania';
    if (clean === 'dementia' || clean === 'demans' || clean === 'alzheimer' || clean === 'alzheimer_ncd' || clean === 'vascular_ncd' || clean === 'lewy_body_ncd' || clean === 'frontotemporal_ncd' || clean === 'mild_ncd' || clean === 'delirium') return 'dementia';
    if (clean === 'autism' || clean === 'otizm' || clean === 'autism_spectrum') return 'autism';
    return 'depression';
  };

  const [activeTab, setActiveTab] = useState<'disorders' | 'symptoms' | 'approaches_info' | 'therapies' | 'meds_faq' | 'emergencies'>(() => {
    if (typeof window !== 'undefined') {
      const qs = new URLSearchParams(window.location.search);
      if (qs.get('term') || qs.get('tab') === 'comparisons' || qs.get('tab') === 'neuroscience') {
        return 'symptoms';
      }
    }
    return getInitialTab(initialTarget);
  });
  const [azSubMode, setAzSubMode] = useState<'encyclopedia' | 'comparisons' | 'neuroscience'>(() => {
    if (typeof window !== 'undefined') {
      const tabParam = new URLSearchParams(window.location.search).get('tab');
      if (tabParam === 'comparisons') return 'comparisons';
      if (tabParam === 'neuroscience') return 'neuroscience';
    }
    return 'encyclopedia';
  });
  const [selectedDisorder, setSelectedDisorder] = useState<DisorderKey>(() =>
    getInitialDisorderKey(initialTarget)
  );
  const getInitialExpandedSlug = (target?: string): string | null => {
    if (typeof window !== 'undefined') {
      const termFromQs = new URLSearchParams(window.location.search).get('term');
      if (termFromQs) return termFromQs;
    }
    if (target && (target.startsWith('belirtiler/') || target.startsWith('symptoms/'))) {
      const prefix = target.startsWith('belirtiler/') ? 'belirtiler/' : 'symptoms/';
      const slug = target.slice(prefix.length).toLowerCase();
      if (!findSymptomByAnySlug(slug)) {
        const expMeta = findExpandedRouteMetaByAnySlug(slug);
        if (expMeta) return expMeta.slug;
      }
    }
    return null;
  };

  const [selectedSymptomSlug, setSelectedSymptomSlug] = useState<string>(() =>
    getInitialSymptomSlug(initialTarget)
  );
  const [selectedExpandedSlug, setSelectedExpandedSlug] = useState<string | null>(() =>
    getInitialExpandedSlug(initialTarget)
  );
  const [expandedTerms, setExpandedTerms] = useState<HydratedEncyclopediaTerm[] | null>(null);
  const [showAllDirectory, setShowAllDirectory] = useState<boolean>(false);
  const [symptomSearchQuery, setSymptomSearchQuery] = useState<string>('');
  const [symptomCategoryFilter, setSymptomCategoryFilter] = useState<'ALL' | PsychiatryAZCategory>('ALL');
  const [symptomTypeFilter, setSymptomTypeFilter] = useState<'ALL' | 'symptom' | 'terminology' | 'treatment'>('ALL');
  const [symptomLetterFilter, setSymptomLetterFilter] = useState<string>('ALL');
  const [expandedAzFaqIndex, setExpandedAzFaqIndex] = useState<number | null>(0);

  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);
  const [expandedMythIndex, setExpandedMythIndex] = useState<number | null>(0);
  const [expandedTherapyFaqIndex, setExpandedTherapyFaqIndex] = useState<number | null>(0);
  const [mythCategory, setMythCategory] = useState<string>('ALL');
  const [mythSearchQuery, setMythSearchQuery] = useState<string>('');
  const [copiedMythId, setCopiedMythId] = useState<number | null>(null);
  const [therapyCategory, setTherapyCategory] = useState<string>('ALL');
  const [therapySearchQuery, setTherapySearchQuery] = useState<string>('');

  const hasExpandedLoaded = expandedTerms !== null;

  // Lazy-load and re-hydrate expanded 282 A-Z catalog with cancellation guard across language switches
  useEffect(() => {
    if (activeTab !== 'symptoms' && !selectedExpandedSlug && !hasExpandedLoaded) {
      return;
    }
    let cancelled = false;
    import('../data/psychiatryAZ/expandedAZCatalog')
      .then((mod) => {
        if (!cancelled) {
          setExpandedTerms(mod.getHydratedExpandedTerms(lang));
        }
      })
      .catch(() => {
        // Keep current canonical catalog active if dynamic chunk load fails
      });
    return () => {
      cancelled = true;
    };
  }, [activeTab, selectedExpandedSlug, hasExpandedLoaded, lang]);

  useEffect(() => {
    const syncFromUrlOrTarget = () => {
      const qs = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
      const urlTerm = qs?.get('term') || null;
      const urlTab = qs?.get('tab');
      if (urlTerm) {
        setActiveTab('symptoms');
        setAzSubMode('encyclopedia');
        setSelectedExpandedSlug(urlTerm);
        return;
      }
      if (urlTab === 'comparisons' || urlTab === 'neuroscience') {
        setActiveTab('symptoms');
        setAzSubMode(urlTab);
        setSelectedExpandedSlug(null);
        return;
      }
      setAzSubMode('encyclopedia');
      setActiveTab(getInitialTab(initialTarget));
      if (
        initialTarget &&
        (initialTarget === 'belirtiler' ||
          initialTarget === 'symptoms' ||
          initialTarget.startsWith('belirtiler/') ||
          initialTarget.startsWith('symptoms/'))
      ) {
        const expSlug = getInitialExpandedSlug(initialTarget);
        if (expSlug) {
          setSelectedExpandedSlug(expSlug);
        } else {
          setSelectedExpandedSlug(null);
          setSelectedSymptomSlug(getInitialSymptomSlug(initialTarget));
        }
      } else if (
        initialTarget &&
        initialTarget !== 'hastaliklar' &&
        initialTarget !== 'disorders' &&
        initialTarget !== 'conditions'
      ) {
        setSelectedExpandedSlug(null);
        setSelectedDisorder(getInitialDisorderKey(initialTarget));
      }
    };

    syncFromUrlOrTarget();
    window.addEventListener('trp:az-query-change', syncFromUrlOrTarget);
    return () => window.removeEventListener('trp:az-query-change', syncFromUrlOrTarget);
  }, [initialTarget]);

  const handleSelectTab = (tab: 'disorders' | 'symptoms' | 'approaches_info' | 'therapies' | 'meds_faq' | 'emergencies') => {
    setActiveTab(tab);
    setSelectedExpandedSlug(null);
    if (tab === 'symptoms') {
      setAzSubMode('encyclopedia');
    }
    let target = 'hastaliklar';
    if (tab === 'disorders') target = selectedDisorder;
    else if (tab === 'symptoms') {
      const activeTerm = COMMON_SYMPTOMS_DATA.find(s => s.slug === selectedSymptomSlug) || COMMON_SYMPTOMS_DATA[0];
      target = `${isEn ? 'symptoms' : 'belirtiler'}/${getSymptomSlug(activeTerm, lang)}`;
    }
    else if (tab === 'approaches_info') target = isEn ? 'facts-myths' : 'yaklasimlar-ve-bilgiler';
    else if (tab === 'therapies') target = isEn ? 'therapies' : 'terapiler';
    else if (tab === 'meds_faq') target = isEn ? 'medications-faq' : 'ilaclar-sss';
    else if (tab === 'emergencies') target = isEn ? 'emergency' : 'acil-durumlar';

    const route: RouteState = { portal: 'patient', targetId: target, lang };
    onSyncTarget?.(target);
    updateRouteUrl(route, true);
    syncSeoMetadata(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDisorder = (key: DisorderKey) => {
    setSelectedDisorder(key);
    setSelectedExpandedSlug(null);
    const route: RouteState = { portal: 'patient', targetId: key, lang };
    onSyncTarget?.(key);
    updateRouteUrl(route, true);
    syncSeoMetadata(route);
  };

  const handleSelectSymptom = (term: CommonSymptomTerm | HydratedEncyclopediaTerm) => {
    if ('enSlug' in term) {
      const localizedSlug = isEn ? term.enSlug : term.slug;
      const nextTarget = `${isEn ? 'symptoms' : 'belirtiler'}/${localizedSlug}`;
      setSelectedExpandedSlug(localizedSlug);
      setExpandedAzFaqIndex(0);
      const route: RouteState = {
        portal: 'patient',
        targetId: nextTarget,
        lang
      };
      onSyncTarget?.(nextTarget);
      updateRouteUrl(route, true);
      syncSeoMetadata(route);
      return;
    }

    setSelectedExpandedSlug(null);
    setSelectedSymptomSlug(term.slug);
    setExpandedAzFaqIndex(0);
    const nextTarget = `${isEn ? 'symptoms' : 'belirtiler'}/${getSymptomSlug(term, lang)}`;
    const route: RouteState = {
      portal: 'patient',
      targetId: nextTarget,
      lang
    };
    onSyncTarget?.(nextTarget);
    updateRouteUrl(route, true);
    syncSeoMetadata(route);
  };

  const activeExpandedTerm = useMemo<HydratedEncyclopediaTerm | null>(() => {
    if (!selectedExpandedSlug || !expandedTerms) return null;
    const clean = selectedExpandedSlug.toLowerCase();
    const resolvedMeta = findExpandedRouteMetaByAnySlug(clean);
    const canonicalSlug = resolvedMeta ? resolvedMeta.slug.toLowerCase() : clean;
    return (
      expandedTerms.find(
        (t) =>
          t.slug.toLowerCase() === canonicalSlug ||
          t.slug.toLowerCase() === clean ||
          t.enSlug.toLowerCase() === clean
      ) || null
    );
  }, [selectedExpandedSlug, expandedTerms]);

  // Synchronize clean standalone URL and SEO metadata (including editorial noindex status) across language switches
  useEffect(() => {
    if (activeTab === 'symptoms' && activeExpandedTerm) {
      const localizedSlug = isEn ? activeExpandedTerm.enSlug : activeExpandedTerm.slug;
      const nextTarget = `${isEn ? 'symptoms' : 'belirtiler'}/${localizedSlug}`;
      const route: RouteState = {
        portal: 'patient',
        targetId: nextTarget,
        lang
      };
      const expectedPath = getRoutePath(route.portal, route.section, route.targetId, lang);
      try {
        if (window.location.pathname !== expectedPath || window.location.search) {
          updateRouteUrl(route, true);
        }
      } catch {
        // ignore
      }
      onSyncTarget?.(nextTarget);
      syncSeoMetadata(route);
    }
  }, [activeTab, activeExpandedTerm, isEn, lang]);

  const rawActiveSymptom = useMemo(
    () => COMMON_SYMPTOMS_DATA.find(s => s.slug === selectedSymptomSlug) || COMMON_SYMPTOMS_DATA[0],
    [selectedSymptomSlug]
  );

  const localizedCanonicalSymptom = useMemo(
    () => getLocalizedSymptom(rawActiveSymptom, lang),
    [rawActiveSymptom, lang]
  );

  const activeSymptom: CommonSymptomTerm | HydratedEncyclopediaTerm =
    activeExpandedTerm || localizedCanonicalSymptom;

  const activeSymptomEn = useMemo(
    () => getEnglishSymptomView(rawActiveSymptom),
    [rawActiveSymptom]
  );

  const activeLetterGroups = isEn ? EN_LETTER_GROUPS : AZ_LETTER_GROUPS;

  const allEncyclopediaEntries: (CommonSymptomTerm | HydratedEncyclopediaTerm)[] = useMemo(() => {
    if (!expandedTerms || expandedTerms.length === 0) return COMMON_SYMPTOMS_DATA;
    return [...COMMON_SYMPTOMS_DATA, ...expandedTerms];
  }, [expandedTerms]);

  const filteredSymptoms = useMemo(() => {
    const q = normalizeTrSearch(symptomSearchQuery);
    const letterObj = activeLetterGroups.find(l => l.id === symptomLetterFilter);
    return allEncyclopediaEntries.filter(item => {
      const isExpandedItem = 'enSlug' in item;
      const itemLabelEn = isExpandedItem ? item.englishLabel : getEnglishSymptomView(item).label;
      const itemCatEn = isExpandedItem ? (ENGLISH_AZ_CATEGORIES[item.category] || item.category) : getEnglishSymptomView(item).categoryEn;
      const itemShortEn = isExpandedItem ? item.englishShortAnswer : getEnglishSymptomView(item).shortAnswer;

      if (symptomCategoryFilter !== 'ALL' && item.category !== symptomCategoryFilter) return false;
      if (symptomTypeFilter === 'symptom' && item.entryType !== 'symptom') return false;
      if (symptomTypeFilter === 'terminology' && item.entryType !== 'phenomenon' && item.entryType !== 'syndrome') return false;
      if (symptomTypeFilter === 'treatment' && item.entryType !== 'treatment') return false;
      if (letterObj && letterObj.id !== 'ALL') {
        const displayForLetter = cleanAZSortKey(isEn ? itemLabelEn : item.label, isEn);
        const firstChar = displayForLetter.charAt(0).toLocaleLowerCase(isEn ? 'en-US' : 'tr-TR');
        if (!letterObj.chars.some(ch => ch.toLocaleLowerCase(isEn ? 'en-US' : 'tr-TR') === firstChar)) return false;
      }
      if (q) {
        const extraSearch = isExpandedItem ? [...item.searchQueries, ...item.englishLaySynonyms] : [];
        const haystack = [
          item.label,
          item.medicalTerm,
          item.englishTerm,
          item.category,
          item.shortAnswer,
          itemLabelEn,
          itemCatEn,
          itemShortEn,
          ...item.laySynonyms,
          ...extraSearch
        ]
          .map(normalizeTrSearch)
          .join(' ');
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [allEncyclopediaEntries, symptomSearchQuery, symptomCategoryFilter, symptomTypeFilter, symptomLetterFilter, isEn, activeLetterGroups]);

  const groupedEncyclopediaEntries = useMemo(() => {
    const locale = isEn ? 'en-US' : 'tr-TR';
    const getSortTitle = (item: CommonSymptomTerm | HydratedEncyclopediaTerm) => {
      const isExpandedItem = 'enSlug' in item;
      const raw = isExpandedItem
        ? (isEn ? item.englishLabel : item.label)
        : (isEn ? getEnglishSymptomView(item).label : item.label);
      return cleanAZSortKey(raw, isEn);
    };

    const sorted = [...filteredSymptoms].sort((a, b) =>
      getSortTitle(a).localeCompare(getSortTitle(b), locale)
    );
    const shouldShowAll =
      showAllDirectory ||
      Boolean(symptomSearchQuery) ||
      symptomCategoryFilter !== 'ALL' ||
      symptomTypeFilter !== 'ALL' ||
      symptomLetterFilter !== 'ALL';
    const visible = shouldShowAll ? sorted : sorted.slice(0, 64);

    const map = new Map<string, (CommonSymptomTerm | HydratedEncyclopediaTerm)[]>();
    for (const item of visible) {
      const letter = getSortTitle(item).charAt(0).toLocaleUpperCase(locale);
      if (!letter || !/^[A-ZÇĞİÖŞÜ]$/.test(letter)) continue;
      if (!map.has(letter)) {
        map.set(letter, []);
      }
      map.get(letter)!.push(item);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0], locale));
  }, [
    filteredSymptoms,
    showAllDirectory,
    symptomSearchQuery,
    symptomCategoryFilter,
    symptomTypeFilter,
    symptomLetterFilter,
    isEn
  ]);

  const currentDisorder = useMemo(() => {
    const base = DISORDERS_PATIENT_DATA[selectedDisorder] || DISORDERS_PATIENT_DATA.depression;
    const reg = findPatientGuideBySlugOrKey(base.key);
    const derivedIsDraft = reg ? !reg.isIndexable : Boolean(base.isDraft);
    const derivedReview = reg ? reg.clinicalReviewStatus : base.clinicalReviewStatus;
    const safeBase = {
      ...base,
      symptomsEmotions: Array.isArray(base.symptomsEmotions) ? base.symptomsEmotions : [],
      symptomsBody: Array.isArray(base.symptomsBody) ? base.symptomsBody : [],
      symptomsMind: Array.isArray(base.symptomsMind) ? base.symptomsMind : [],
      causes: Array.isArray(base.causes) ? base.causes : [],
      treatments: {
        therapy: base.treatments?.therapy ?? '',
        meds: base.treatments?.meds ?? '',
        lifestyle: base.treatments?.lifestyle ?? ''
      },
      familyGuide: {
        whatToSay: Array.isArray(base.familyGuide?.whatToSay) ? base.familyGuide.whatToSay : [],
        whatNotToSay: Array.isArray(base.familyGuide?.whatNotToSay) ? base.familyGuide.whatNotToSay : []
      },
      faqs: Array.isArray(base.faqs) ? base.faqs : [],
      isDraft: derivedIsDraft,
      clinicalReviewStatus: derivedReview
    };
    if (!isEn) {
      return safeBase;
    }
    const enGuide = ENGLISH_DISORDER_GUIDES[base.key];
    if (!enGuide) {
      return safeBase;
    }
    return {
      ...safeBase,
      ...enGuide,
      key: safeBase.key,
      slug: safeBase.slug,
      isDraft: derivedIsDraft,
      contentStatus: safeBase.contentStatus,
      clinicalReviewStatus: derivedReview,
      clinicalDisorderIds: safeBase.clinicalDisorderIds,
      sources: safeBase.sources,
      symptomsEmotions: Array.isArray(enGuide.symptomsEmotions) ? enGuide.symptomsEmotions : safeBase.symptomsEmotions,
      symptomsBody: Array.isArray(enGuide.symptomsBody) ? enGuide.symptomsBody : safeBase.symptomsBody,
      symptomsMind: Array.isArray(enGuide.symptomsMind) ? enGuide.symptomsMind : safeBase.symptomsMind,
      causes: Array.isArray(enGuide.causes) ? enGuide.causes : safeBase.causes,
      treatments: {
        therapy: enGuide.treatments?.therapy ?? safeBase.treatments.therapy,
        meds: enGuide.treatments?.meds ?? safeBase.treatments.meds,
        lifestyle: enGuide.treatments?.lifestyle ?? safeBase.treatments.lifestyle
      },
      familyGuide: {
        whatToSay: Array.isArray(enGuide.familyGuide?.whatToSay)
          ? enGuide.familyGuide.whatToSay
          : safeBase.familyGuide.whatToSay,
        whatNotToSay: Array.isArray(enGuide.familyGuide?.whatNotToSay)
          ? enGuide.familyGuide.whatNotToSay
          : safeBase.familyGuide.whatNotToSay
      },
      faqs: Array.isArray(enGuide.faqs) ? enGuide.faqs : safeBase.faqs
    };
  }, [selectedDisorder, isEn]);

  const patientTopicsList = useMemo(
    () =>
      Object.values(DISORDERS_PATIENT_DATA).map((d) => {
        const reg = findPatientGuideBySlugOrKey(d.key);
        return reg
          ? {
              ...d,
              isDraft: !reg.isIndexable,
              clinicalReviewStatus: reg.clinicalReviewStatus
            }
          : d;
      }),
    []
  );

  const requestedClinicalDisorder = useMemo(() => {
    if (!initialTarget) return undefined;
    return DISORDERS_DATA.find(d => d.id.toLowerCase() === initialTarget.toLowerCase());
  }, [initialTarget]);

  // 12 Evidenced-Based Humanized Mental Health Myths & Truths
  const mythsData = [
    {
      id: 1,
      category: 'İlaçlar',
      myth: '“Psikiyatri ilaçları insanı uyuşturur, bağımlı yapar ve kişiliğini bozar.”',
      truth: 'Antidepresanlar ve duygudurum dengeleyiciler bağımlılık, madde arama davranışı veya tolerans yaratmaz. Tedavi kişiliği değiştirmez; hastalığın yarattığı yoğun çökkünlük ve kaygı sisini kaldırarak kişinin doğal üretkenliğini geri kazandırır.',
      doctorNote: 'İlaç aniden kesildiğinde görülebilen baş dönmesi ve huzursuzluk bağımlılık değil, kesilme sendromudur. Hekim kontrolünde kademeli (tapering) azaltıldığında bu risk ve şiddet en aza indirilir.',
      source: 'Türkiye Psikiyatri Derneği (TPD) & Maudsley Prescribing Guidelines (14th Ed.)'
    },
    {
      id: 2,
      category: 'Hastalıklar & Tanı',
      myth: '“Depresyon ya da kaygı hastalık değildir; kafaya takmazsan, tatile gidersen veya iradeni kullanırsan geçer.”',
      truth: 'Depresyon ve anksiyete, beyindeki nöral devrelerin, sinir ileticilerinin (serotonin, dopamin, noradrenalin) ve stres hormonlarının etkilendiği somut biyolojik tablolardır. Kırık bir bacağı olana "iradenle koş" denilemeyeceği gibi, depresyondaki bir insana da "iradenle neşelen" demek bilim dışıdır.',
      doctorNote: 'Yardım aramak zayıflık veya iradesizlik değil; sağlığınızı geri kazanmak için atılmış en bilinçli ve olgun adımdır.',
      source: 'Dünya Sağlık Örgütü (WHO) World Mental Health Report & APA Guidelines'
    },
    {
      id: 3,
      category: 'İlaçlar',
      myth: '“Kendimi iyi hissettiğim gün ilacı hemen bırakabilirim; içmeye devam edersem bünyem alışır.”',
      truth: 'Kendinizi iyi hissetmeniz tedavinin işe yaradığını gösterir. Ancak iyilik halinin kalıcılaşması için belirtiler geçtikten sonra hekim önerisiyle genellikle en az 6-9 ay "koruyucu tedavi" sürdürülür; ilacı erken kesmek hastalığın tekrarlama (nüks) riskini belirgin ölçüde artırır.',
      doctorNote: 'İlacı bırakma kararı mutlaka sizi takip eden hekimle birlikte, doz yavaş yavaş azaltılarak planlanmalıdır.',
      source: 'TPD Depresyon Sağaltım Kılavuzu & CANMAT Depression Guidelines'
    },
    {
      id: 4,
      category: 'Hastalıklar & Tanı',
      myth: '“Panik atak sırasında kalp krizi geçirebilirim, nefesim yetmeyip ölebilirim ya da aklımı kaçırabilirim.”',
      truth: 'Bilinen ve tıbbi olarak değerlendirilmiş panik atak son derece korkutucu hissettirse de sempatik alarm yanıtıdır; doğrudan kalp durmasına, felce veya delirmeye yol açmaz. Beden genellikle 10-20 dakika içinde alarmı yatıştırır. Ancak ilk kez yaşanıyorsa veya göğüs ağrısı/bayılma eşlik ediyorsa acil tıbbi dışlama şarttır.',
      doctorNote: 'Atak anında zorlamadan rahat ve yavaş nefes alıp verin; baş dönmesi olursa hemen güvenli bir yere oturun veya uzanın.',
      source: 'American Psychiatric Association (APA) Practice Guideline for Panic Disorder'
    },
    {
      id: 5,
      category: 'Toplum & Ön Yargı',
      myth: '“Psikiyatriye gidersem adıma sicil kaydı açılır, deli yaftası yerim ve işe girmem engellenir.”',
      truth: 'Tıbbi veriler KVKK ve hekimlik meslek etiği kurallarıyla en üst düzeyde korunan kişisel sağlık verileridir. Psikiyatriye gitmek adli bir sabıka kaydı oluşturmaz. Rutin muayeneler tıpkı dahiliye veya kardiyoloji muayenesi gibi bireyin yasal sağlık hakkıdır.',
      doctorNote: 'Toplumdaki asılsız dedikodular insanların ortalama 4 ila 7 yıl boyunca sessizce acı çekmesine yol açmaktadır. Sağlığınızı kulaktan dolma korkularla ertelemeyin.',
      source: 'Türk Tabipleri Birliği (TTB) Hekimlik Meslek Etiği & T.C. Sağlık Bakanlığı Veri Güvenliği Yönetmeliği'
    },
    {
      id: 6,
      category: 'İlaçlar',
      myth: '“Antidepresan alırsam robot gibi olurum; ne sevinç duyabilirim ne de üzüntü.”',
      truth: 'Antidepresanların amacı duyguları yok etmek veya bireyi robotlaştırmak değildir; yoğun acı ve umutsuzluk döngüsünü kırmaktır. Bununla birlikte, özellikle yüksek doz SSRI kullanan bazı bireylerde geçici bir "duygusal küntleşme" (ne tam gülebilme ne de ağlayabilme hissi) görülebilir. Bu durum kalıcı değildir; hekiminize danıştığınızda doz azaltımı veya farklı mekanizmalı bir ilaca geçişle kolayca çözülür.',
      doctorNote: 'Tedavi sürecinde hissettiğiniz duygusal yassılaşmayı hekiminize açıkça iletiniz; doz ve ilaç seçimi kişiye özel hassasiyetle uyarlanır.',
      source: 'British Association for Psychopharmacology (BAP) Evidence-based Guidelines'
    },
    {
      id: 7,
      category: 'İlaçlar',
      myth: '“Bir kere psikiyatri ilacı içmeye başladın mı bir daha asla kurtulamazsın, ömür boyu içersin.”',
      truth: 'Depresyon, anksiyete, panik atak ve travma gibi durumlarda vakaların büyük çoğunluğunda tedavi süresi belirlidir (genellikle 6 ila 12 ay). Tedavi tamamlandığında ilaç güvenle kesilir. Yalnızca bipolar bozukluk ve şizofreni gibi biyolojik tablolarda diyabet veya tansiyon hastalarının ilaç kullanması gibi koruyucu tedavi uzun sürer.',
      doctorNote: 'İlaç bir ömürlük ceza değil; fırtınalı bir denizde kıyıya güvenle yanaşmanızı sağlayan bir can simididir.',
      source: 'NICE (National Institute for Health and Care Excellence) Clinical Guidelines'
    },
    {
      id: 8,
      category: 'Terapi & Destek',
      myth: '“Psikoterapi sadece dertleşmekten ibarettir; konuşarak beyin kimyası mı düzelir?”',
      truth: 'Bilişsel Davranışçı Terapi (BDT) ve EMDR gibi bilimsel terapiler sıradan bir arkadaş sohbeti değildir. Fonksiyonel beyin MR çalışmaları, terapinin beyinde yeni sinir ağları oluşturduğunu (nöroplastisite) ve prefrontal korteksi güçlendirerek en az ilaç kadar biyolojik düzeyde değişim yarattığını göstermiştir.',
      doctorNote: 'Hafif ve orta düzey durumlarda terapi tek başına tam iyileşme sağlayabilir; şiddetli tablolarda ise ilaçla birleştiğinde en kalıcı başarıyı sunar.',
      source: 'American Psychological Association (APA Div 12) & Lancet Psychiatry'
    },
    {
      id: 9,
      category: 'Hastalıklar & Tanı',
      myth: '“Çocukta DEHB ya da depresyon olmaz; hepsi disiplinsizlikten ve şımarıklıktan kaynaklanıyor.”',
      truth: 'Dikkat Eksikliği ve Hiperaktivite Bozukluğu (DEHB) %70-80 oranında genetik geçişli nörogelişimsel bir tablodur. Çocukların odaklanamaması veya yerinde duramaması onların isteyerek yaptığı bir yaramazlık değil, beyindeki ön bölgenin dikkat filtreleme sisteminin farklı çalışmasıdır.',
      doctorNote: 'DEHB\'li bir çocuğu cezalandırmak veya tembel olarak etiketlemek özgüvenini yıkar. Bilimsel destekle bu çocuklar olağanüstü yaratıcı ve başarılı olabilirler.',
      source: 'Türkiye Çocuk ve Genç Psikiyatrisi Derneği (ÇOGEPDER) & AACAP Practice Parameters'
    },
    {
      id: 10,
      category: 'Toplum & Ön Yargı',
      myth: '“Bipolar veya şizofreni tanısı alan biri asla normal bir hayat süremez, çalışamaz ve evlenemez.”',
      truth: 'Modern tıpta yeni nesil koruyucu tedaviler, Lityum ve psikososyal destekle bipolar ve psikoz hastalarının büyük bölümü mesleklerini sürdürmekte, üniversite bitirmekte ve mutlu evlilikler yapmaktadır. Tıpta amaç hastalığı susturup bireyin üretken, doyumlu ve bağımsız bir yaşam kurmasıdır.',
      doctorNote: 'Tedaviye düzenli devam eden bir hastanın toplum için hiçbir tehlikesi yoktur; tehlikeli olan önyargılar ve dışlanmadır.',
      source: 'WHO Mental Health Action Plan & APA Practice Guidelines'
    },
    {
      id: 11,
      category: 'Toplum & Ön Yargı',
      myth: '“Psikolojik sorun yaşamak zayıf karakterli, kırılgan veya inancı zayıf insanların başına gelir.”',
      truth: 'Ruhsal rahatsızlıklar bir karakter kusuru ya da manevi zafiyet değildir. Grip bir virüsten, tansiyon damar direncinden nasıl kaynaklanıyorsa; depresyon da genetik hassasiyet, biyokimyasal dengeler ve ağır hayat yüklerinin birleşmesiyle ortaya çıkar. Dünyanın en dayanıklı liderleri ve sporcuları da bu süreçleri yaşamıştır.',
      doctorNote: 'Bir insanın kendi acısını fark edip yardım istemesi acizlik değil, yüksek bir içgörü ve gerçek bir cesaret göstergesidir.',
      source: 'Harvard Health Publishing - Understanding Depression'
    },
    {
      id: 12,
      category: 'İlaçlar',
      myth: '“Aktardan alınan bitkisel kürler ve çaylar doğaldır, yan etkisi yoktur ve ilaçtan çok daha iyidir.”',
      truth: 'Doğada bulunan her madde zararsız değildir. Kontrolsüz kullanılan bitkisel karışımlar (örneğin Sarı Kantaron - St. John’s Wort) karaciğeri yorabilir ve kullanılan diğer ilaçlarla ölümcül olabilecek etkileşimlere girebilir. Psikiyatri ilaçları ise dozu mikrogram seviyesine kadar hesaplanmış, binlerce klinik deneyle güvenliği onaylanmış maddelerdir.',
      doctorNote: 'Kullandığınız herhangi bir bitkisel çay veya takviyeyi hekiminize mutlaka söyleyiniz; "doğal" kelimesi tıpta "yan etkisiz" anlamına gelmez.',
      source: 'U.S. Food and Drug Administration (FDA) & EMA Herbal Safety Guidance'
    }
  ];

  const activeMythsData = useMemo(() => {
    return isEn ? ENGLISH_MYTHS_DATA : mythsData;
  }, [isEn]);

  const filteredMyths = useMemo(() => {
    return activeMythsData.filter(m => {
      if (mythCategory !== 'ALL' && m.category !== mythCategory) return false;
      if (mythSearchQuery.trim()) {
        const q = mythSearchQuery.toLowerCase().trim();
        const inMyth = m.myth.toLowerCase().includes(q);
        const inTruth = m.truth.toLowerCase().includes(q);
        const inNote = m.doctorNote.toLowerCase().includes(q);
        const inSource = m.source.toLowerCase().includes(q);
        if (!inMyth && !inTruth && !inNote && !inSource) return false;
      }
      return true;
    });
  }, [activeMythsData, mythCategory, mythSearchQuery]);

  const activeTherapiesList = useMemo(() => {
    return THERAPIES_DATA.map((t) => {
      if (!isEn) return t;
      const enT = ENGLISH_THERAPIES_DATA[t.id];
      return enT
        ? {
            ...t,
            code: enT.code,
            name: enT.name,
            categoryLabel: enT.categoryLabel,
            summary: enT.summary,
            bestFor: enT.bestFor,
            sessionInfo: enT.sessionInfo
          }
        : t;
    });
  }, [isEn]);

  const filteredTherapies = useMemo(() => {
    return activeTherapiesList.filter((t) => {
      if (therapyCategory !== 'ALL' && t.category !== therapyCategory) return false;
      if (therapySearchQuery.trim()) {
        const q = therapySearchQuery.toLowerCase().trim();
        const matchName = t.name.toLowerCase().includes(q);
        const matchCode = t.code.toLowerCase().includes(q);
        const matchSummary = t.summary.toLowerCase().includes(q);
        const matchBestFor = t.bestFor.some((b) => b.toLowerCase().includes(q));
        if (!matchName && !matchCode && !matchSummary && !matchBestFor) return false;
      }
      return true;
    });
  }, [activeTherapiesList, therapyCategory, therapySearchQuery]);

  const handleCopyMyth = async (m: (typeof mythsData)[0]) => {
    const text = isEn
      ? `Myth: ${m.myth}\n\nScientific Fact: ${m.truth}\n\nClinician Note: ${m.doctorNote}\nSource: ${m.source}\nNote: Educational summary only; not a personal medical diagnosis or prescription.`
      : `Yanlış: ${m.myth}\n\nİşin Doğrusu: ${m.truth}\n\nHekim Notu: ${m.doctorNote}\nKaynak: ${m.source}\nNot: Eğitim ve bilgilendirme özetidir; tıbbi tanı veya reçete yerine geçmez.`;
    await copyToClipboard(text);
    setCopiedMythId(m.id);
    setTimeout(() => setCopiedMythId(null), 2500);
  };

  // Common Medication FAQs
  // Common Medication FAQs (Accurate, Evidence-Based, Editorial)
  const medicationFaqs = [
    {
      q: 'Antidepresanlar bağımlılık yapar mı?',
      a: 'Hayır. Antidepresanlar, antipsikotikler ve duygudurum dengeleyiciler aşerme veya öfori arama ile giden tipik madde bağımlılığı örüntüsü oluşturmaz. İlaç aniden kesildiğinde görülebilen baş dönmesi, elektrik çarpması hissi veya huzursuzluk fizyolojik uyum tepkisidir (kesilme sendromu). Hekim kontrolünde haftalara yayılarak kademeli azaltıldığında bu belirtiler belirgin biçimde hafifletilir.'
    },
    {
      q: 'Psikiyatri ilaçları ne kadar sürede etki göstermeye başlar?',
      a: 'Tüm ilaçların etki süresi aynı değildir. Örneğin uyku düzenleyiciler ve anksiyolitikler ilk saatlerde, dikkat eksikliği ilaçları (stimülanlar) aynı gün etkisini gösterirken; antidepresanların klinik belirtilerde belirgin düzelme sağlaması genellikle 2 ila 6 hafta sürer. İlk günlerde görülebilen hafif uyum belirtileri (mide bulantısı, baş ağrısı) sıklıkla 1-2 haftada yatışır.'
    },
    {
      q: 'Antidepresanlar duygusal küntleşmeye (hissizleşmeye) neden olur mu?',
      a: 'Her hastada görülmemekle birlikte, özellikle yüksek doz SSRI kullanan bazı bireylerde hem aşırı kederi hem de sevinç hissini törpüleyen bir "duygusal düzleşme" veya küntleşme hissi gelişebilir. Bu kalıcı bir kişilik değişimi değildir. Hekiminize bildirdiğinizde doz azaltımı, etken madde değişimi (örn. bupropion, vortioksetin gibi) veya tedaviye ekleme stratejileriyle sorun giderilebilir.'
    },
    {
      q: 'Bir doz ilacımı almayı unutursam ne yapmalıyım?',
      a: 'Unuttuğunuz dozu hatırlar hatırlamaz alınız. Ancak bir sonraki olağan dozunuzun saati yaklaşmışsa (örneğin günün yarısından fazlası geçmişse) unuttuğunuz dozu atlayınız ve normal takviminize devam ediniz. Unutulan dozu telafi etmek için çift doz almayınız.'
    },
    {
      q: 'Cinsel isteksizlik veya orgazm güçlüğü yaşarsam ne yapmalıyım?',
      a: 'SSRI ve SNRI grubu antidepresanlarda cinsel istekte azalma veya orgazm gecikmesi sık rastlanan ve iyi bilinen yan etkilerdendir. Bu durum geri dönüşümlüdür ve organ hasarı yaratmaz. İlacı kendi kendinize kesmek yerine durumu hekiminizle paylaşınız; doz optimizasyonu, cinsel yan etki profili nötr olan moleküllere geçiş veya hekim önerisiyle doz zamanlaması ayarlamalarıyla bu yan etki başarıyla yönetilir.'
    },
    {
      q: 'Psikiyatrik ilaç tedavisi ne kadar sürmelidir?',
      a: 'Tedavi süresi tanıya ve atak sayısına göre belirlenir. İlk majör depresyon veya panik bozukluk epizodunda, hasta tamamen iyileştikten sonra nüksü önlemek için koruyucu tedavi genellikle 6 ila 9 ay sürdürülür. Tekrarlayan ataklarda veya bipolar bozukluk, şizofreni gibi biyolojik koruyuculuğun temel olduğu tablolarda koruyucu tedavi süresi hekim tarafından daha uzun vadeli planlanır.'
    },
    {
      q: 'İlaç güvenli şekilde nasıl bırakılır?',
      a: 'İlaçlar hekim değerlendirmesi olmadan "kendimi iyi hissediyorum" diyerek aniden kesilmemelidir. Güvenli kesilme, sizi takip eden hekimin belirleyeceği takvimle haftalara veya aylara yayılarak dozun kademeli azaltılması (tapering) ile yapılır. Bu yöntem kesilme belirtilerini azaltır ve nüks riskini izlemeyi kolaylaştırır.'
    },
    {
      q: 'Psikiyatri ilaçları kilo aldırır mı?',
      a: 'Her psikiyatri ilacı kilo aldırmaz. Bazı ilaçlar iştah artışına yol açabilirken, bazı moleküller tamamen kilo açısından nötrdür ya da iştahı baskılayabilir. Kilo kontrolü veya metabolik hassasiyetiniz varsa hekiminizle önceden paylaşarak kilo nötr bir tedavi alternatifi seçebilirsiniz.'
    },
    {
      q: 'İlaç kullanırken alkol tüketebilir miyim?',
      a: 'Psikiyatri ilaçları merkezi sinir sistemini düzenler; alkol ise beyin kimyasını baskılar. Birlikte tüketildiğinde sedasyon, dikkat kaybı, ertesi gün yoğunlaşan kaygı ve çökkünlük görülebilir; ayrıca karaciğer yükünü artırır. Bu nedenle tedavi sürecinde alkol alınmaması önerilir.'
    },
    {
      q: 'Hafif ve orta düzey durumlarda terapi mi yoksa ilaç mı daha etkilidir?',
      a: 'Hafif ve orta düzey depresyon ile anksiyete bozukluklarında kanıta dayalı BDT tek başına ilaç kadar etkilidir ve nüksleri önlemede uzun vadeli koruma sağlar. Ancak şiddetli tablolarda, bipolar bozuklukta ve psikotik durumlarda farmakoterapi vazgeçilmez temel basamaktır. Klinik kılavuzlar iki yaklaşımın birbirini tamamladığını belirtir.'
    }
  ];
  const activeMedicationFaqs = isEn ? ENGLISH_MEDICATION_FAQS : medicationFaqs;

  const requestedClinicalMeta = useMemo(() => {
    if (!requestedClinicalDisorder) return null;
    if (!isEn) {
      return {
        category: requestedClinicalDisorder.category,
        name: requestedClinicalDisorder.name,
        summary: requestedClinicalDisorder.summary
      };
    }
    const enDis = ENGLISH_DISORDER_NAMES[requestedClinicalDisorder.id];
    return {
      category: enDis ? enDis.category : requestedClinicalDisorder.category,
      name: enDis ? enDis.name : requestedClinicalDisorder.name,
      summary: ENGLISH_DISORDER_GUIDES[selectedDisorder]?.warmIntro || requestedClinicalDisorder.summary
    };
  }, [requestedClinicalDisorder, isEn, selectedDisorder]);

  return (
    <div className="w-full space-y-6 pb-8">
      {/* Breadcrumb */}
      <nav aria-label={isEn ? 'Breadcrumb' : 'Sayfa Yolu'} className="flex items-center gap-1.5 text-xs text-[#4E616E]">
        <button
          type="button"
          onClick={() => onNavigateHome?.()}
          className="hover:text-[#1B2A41] transition-colors cursor-pointer"
        >
          {isEn ? 'Home' : 'Ana Sayfa'}
        </button>
        <span className="text-[#AAB7C4]">›</span>
        <span className="font-medium text-[#0F1C2E]">
          {isEn ? 'Psychiatry for Everyone' : 'Herkes İçin Psikiyatri'}
        </span>
      </nav>

      {/* Editorial Header + Primary Navigation Tabs */}
      <header className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-3xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn ? 'PATIENT & FAMILY EDUCATION CENTER' : 'HASTA & AİLE BİLGİLENDİRME MERKEZİ'}
            </span>
            <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E] leading-tight">
              {isEn ? 'Mental Health Information Portal' : 'Ruh Sağlığı Bilgilendirme Portalı'}
            </h1>
          </div>

          <button
            type="button"
            onClick={onSwitchToProfessional}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-white hover:bg-[#F7F8F6] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] text-xs font-medium rounded-xl transition-colors shrink-0 self-start sm:self-auto cursor-pointer"
          >
            <Stethoscope className="w-4 h-4 text-[#1B2A41]" />
            <span>{isEn ? 'Portal for Clinicians' : 'Hekimler İçin Portal'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#AAB7C4]" />
          </button>
        </div>

        {/* Primary Navigation Tabs */}
        <nav
          aria-label={isEn ? 'Patient Guide Sections' : 'Bireysel Rehber Bölümleri'}
          className="pt-3.5 border-t border-[#D5DEE7] flex items-center gap-2 overflow-x-auto scrollbar-none"
        >
          {[
            {
              id: 'disorders',
              href: getRoutePath('patient', undefined, isEn ? 'conditions' : 'hastaliklar', lang),
              label: isEn ? 'Conditions & Symptoms' : 'Hastalıklar & Belirtiler',
              icon: <BookOpen className="w-3.5 h-3.5" />
            },
            {
              id: 'symptoms',
              href: getRoutePath('patient', undefined, isEn ? 'symptoms' : 'belirtiler', lang),
              label: isEn ? 'Symptoms & Psychiatry A–Z' : 'Belirtiler & Psikiyatri A–Z',
              icon: <Activity className="w-3.5 h-3.5" />
            },
            {
              id: 'therapies',
              href: getRoutePath('patient', undefined, isEn ? 'therapies' : 'terapiler', lang),
              label: isEn ? 'Psychotherapy Approaches' : 'Terapiler Hakkında',
              icon: <Brain className="w-3.5 h-3.5" />
            },
            {
              id: 'meds_faq',
              href: getRoutePath('patient', undefined, isEn ? 'medications-faq' : 'ilaclar-sss', lang),
              label: isEn ? 'Medication FAQs' : 'İlaçlar Sıkça Sorulanlar',
              icon: <HelpCircle className="w-3.5 h-3.5" />
            },
            {
              id: 'approaches_info',
              href: getRoutePath('patient', undefined, isEn ? 'facts-myths' : 'yaklasimlar-ve-bilgiler', lang),
              label: isEn ? 'Myths & Core Facts' : 'Doğru Bilinen Yanlışlar',
              icon: <Sparkles className="w-3.5 h-3.5" />
            },
            {
              id: 'emergencies',
              href: getRoutePath('patient', undefined, isEn ? 'emergency' : 'acil-durumlar', lang),
              label: isEn ? 'Crisis Helplines (988 / 112)' : 'Acil Kriz Destek (112)',
              icon: <AlertTriangle className="w-3.5 h-3.5" />
            }
          ].map((tab) => {
            const isTabActive = activeTab === tab.id;
            const isEmergencyTab = tab.id === 'emergencies';
            return (
              <a
                key={tab.id}
                href={tab.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelectTab(tab.id as any);
                }}
                className={`min-h-[42px] inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer select-none border ${
                  isTabActive
                    ? isEmergencyTab
                      ? 'bg-[#8c2d29] text-white border-[#8c2d29]'
                      : 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : isEmergencyTab
                    ? 'bg-[#fdf3f2] hover:bg-[#fbeae8] text-[#8c2d29] border-[#ebcbc7]'
                    : 'bg-white hover:bg-[#F7F8F6] text-[#3B4E5C] hover:text-[#0F1C2E] border-[#D5DEE7]'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </a>
            );
          })}
        </nav>
      </header>

      {/* ========================================================
          TAB 1: HASTALIKLAR & TANI REHBERLERİ
          ======================================================== */}
      {activeTab === 'disorders' && (
        <main className="space-y-6">
          {requestedClinicalDisorder && requestedClinicalMeta && requestedClinicalDisorder.id.toLowerCase() !== currentDisorder.key && (
            <section className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="text-[11px] font-medium uppercase tracking-wider text-[#1B2A41] block">
                  {requestedClinicalMeta.category} · {requestedClinicalDisorder.dsmCode}
                </span>
                <h2 className="font-serif font-semibold text-lg text-[#0F1C2E]">
                  {requestedClinicalMeta.name}
                </h2>
                <p className="text-xs sm:text-sm text-[#2D3E4A] max-w-[70ch]">
                  {requestedClinicalMeta.summary}
                </p>
              </div>
              {onOpenClinicalDisorder && (
                <button
                  type="button"
                  onClick={() => onOpenClinicalDisorder(requestedClinicalDisorder.id)}
                  className="min-h-[40px] px-4 py-2 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-medium rounded-xl inline-flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                >
                  <span>{isEn ? 'Open Detailed Clinical Reference' : 'Ayrıntılı Klinik Rehberi Aç'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </section>
          )}
          {/* Friendly Disease Selector Tabs */}
          <section aria-label={isEn ? 'Condition Selector' : 'Hastalık Seçimi'} className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
                {isEn ? 'Choose a Condition or Topic' : 'Bilgi Almak İstediğiniz Konuyu Seçin'}
              </span>
              <span className="text-xs text-[#4E616E]">
                {isEn ? `${patientTopicsList.length} Topics` : `${patientTopicsList.length} Konu Başlığı`}
              </span>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto sm:flex-wrap scrollbar-none pb-1">
              {patientTopicsList.map((d) => {
                const chipLabel = isEn
                  ? ENGLISH_DISORDER_GUIDES[d.key]?.shortTag || d.shortTag
                  : d.shortTag;
                return (
                  <a
                    key={d.key}
                    href={getRoutePath('patient', undefined, d.key, lang)}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSelectDisorder(d.key);
                    }}
                    className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer select-none inline-flex items-center gap-1.5 border ${
                      selectedDisorder === d.key
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                        : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] hover:text-[#0F1C2E] border-[#D5DEE7]'
                    }`}
                  >
                    <span>{chipLabel}</span>
                  </a>
                );
              })}
            </div>
          </section>

          {/* Active Disease Comprehensive Editorial Guide Card */}
          {(() => {
            const hasArticleContent = Boolean(currentDisorder.warmIntro || currentDisorder.whatIs);
            const symptomGroups = [
              {
                id: 'emotions',
                title: isEn ? 'Emotional Symptoms' : 'Duygusal Belirtiler',
                items: currentDisorder.symptomsEmotions
              },
              {
                id: 'body',
                title: isEn ? 'Physical & Somatic Signs' : 'Bedensel & Fiziksel Belirtiler',
                items: currentDisorder.symptomsBody
              },
              {
                id: 'mind',
                title: isEn ? 'Cognitive & Thought Signs' : 'Zihinsel & Bilişsel Belirtiler',
                items: currentDisorder.symptomsMind
              }
            ].filter((g) => g.items && g.items.length > 0);

            const treatmentCards = [
              currentDisorder.treatments.therapy
                ? {
                    id: 'therapy',
                    title: isEn ? 'Psychotherapy' : 'Psikoterapi',
                    body: currentDisorder.treatments.therapy,
                    cls: 'bg-[#E9EEF3] border-[#D5DEE7]'
                  }
                : null,
              currentDisorder.treatments.meds
                ? {
                    id: 'meds',
                    title: isEn ? 'Pharmacotherapy (Physician-Guided)' : 'İlaç Tedavisi (Hekim Kontrolünde)',
                    body: currentDisorder.treatments.meds,
                    cls: 'bg-[#F7F8F6] border-[#D5DEE7]'
                  }
                : null,
              currentDisorder.treatments.lifestyle
                ? {
                    id: 'lifestyle',
                    title: isEn ? 'Daily Lifestyle Support' : 'Günlük Yaşam Desteği',
                    body: currentDisorder.treatments.lifestyle,
                    cls: 'bg-white border-[#D5DEE7]'
                  }
                : null
            ].filter(Boolean) as Array<{ id: string; title: string; body: string; cls: string }>;

            const hasFamilySay = currentDisorder.familyGuide.whatToSay.length > 0;
            const hasFamilyAvoid = currentDisorder.familyGuide.whatNotToSay.length > 0;
            const hasFamilySection = hasFamilySay || hasFamilyAvoid;

            const availableSections = [
              currentDisorder.whatIs
                ? { id: 'sec-nedir', jumpLabel: isEn ? 'Overview' : 'Genel Bilgi', tocLabel: isEn ? `1. What Is ${currentDisorder.name}?` : `1. ${currentDisorder.name} Nedir?` }
                : null,
              symptomGroups.length > 0
                ? { id: 'sec-belirtiler', jumpLabel: isEn ? 'Symptoms' : 'Belirtiler', tocLabel: isEn ? '2. Common Symptoms' : '2. Başlıca Belirtileri Nelerdir?' }
                : null,
              currentDisorder.causes.length > 0
                ? { id: 'sec-nedenler', jumpLabel: isEn ? 'Causes' : 'Nedenler', tocLabel: isEn ? '3. Underlying Causes' : '3. Neden Olur?' }
                : null,
              treatmentCards.length > 0
                ? { id: 'sec-tedavi', jumpLabel: isEn ? 'Treatment' : 'Tedavi', tocLabel: isEn ? '4. Treatment & Recovery Options' : '4. Tedavi Seçenekleri' }
                : null,
              hasFamilySection
                ? { id: 'sec-aile', jumpLabel: isEn ? 'Family Guide' : 'Aile Rehberi', tocLabel: isEn ? '5. Guide for Families & Loved Ones' : '5. Aile ve Yakınlar İçin Öneriler' }
                : null,
              currentDisorder.faqs.length > 0
                ? { id: 'sec-sss', jumpLabel: isEn ? 'FAQs' : 'SSS', tocLabel: isEn ? '6. Frequently Asked Questions' : '6. Sıkça Sorulan Sorular' }
                : null
            ].filter(Boolean) as Array<{ id: string; jumpLabel: string; tocLabel: string }>;

            const relatedClinicalRecords = (currentDisorder.clinicalDisorderIds || [])
              .map((cid) => DISORDERS_DATA.find((d) => d.id === cid))
              .filter(Boolean);

            return (
          <article className="bg-white border border-[#D5DEE7] rounded-3xl p-5 sm:p-8 lg:p-10 space-y-8">
            <header className="space-y-4 border-b border-[#D5DEE7] pb-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
                  {isEn ? 'PATIENT & FAMILY GUIDE' : 'HASTA & AİLE KILAVUZU'}
                </span>
                <span className="text-xs text-[#566A77]">
                  {isEn
                    ? 'Evidence-based plain-language guide'
                    : 'Kanıta dayalı sadeleştirilmiş rehber'}
                </span>
              </div>

              <div className="flex items-start gap-3.5 max-w-[68ch]">
                <div className="w-11 h-11 rounded-xl bg-[#E9EEF3] border border-[#D5DEE7] flex items-center justify-center shrink-0 mt-0.5">
                  <DisorderClinicalGlyph id={selectedDisorder} size="md" />
                </div>
                <h2 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[34px] text-[#0F1C2E] leading-tight [text-wrap:balance]">
                  {currentDisorder.seoHeading}
                </h2>
              </div>

              {hasArticleContent && (
                <>
                  {currentDisorder.warmIntro && (
                    <p className="text-[15px] sm:text-base text-[#0F1C2E] leading-relaxed bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 max-w-[68ch]">
                      {currentDisorder.warmIntro}
                    </p>
                  )}

                  {/* Quick Section Jump Bar */}
                  {availableSections.length > 0 && (
                    <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-1">
                      {availableSections.map((jump) => (
                        <button
                          key={jump.id}
                          type="button"
                          onClick={() => {
                            document.getElementById(jump.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }}
                          className="min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-medium bg-[#F7F8F6] hover:bg-[#1B2A41] text-[#0F1C2E] hover:text-white border border-[#D5DEE7] hover:border-[#1B2A41] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {jump.jumpLabel}
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </header>

            {!hasArticleContent ? (
              <DraftEditorialPlaceholder kind="disorder" title={currentDisorder.name} />
            ) : (
              <>
            {/* Editorial Table of Contents */}
            {availableSections.length > 1 && (
              <nav
                aria-label={isEn ? 'Article Contents' : 'Makale İçindekiler'}
                className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 max-w-xl space-y-2"
              >
                <div className="text-sm font-semibold text-[#0F1C2E]">
                  {isEn ? 'On This Page' : 'Bu Sayfada'}
                </div>
                <div className="divide-y divide-[#D5DEE7]">
                  {availableSections.map((toc) => (
                    <button
                      key={toc.id}
                      type="button"
                      onClick={() => {
                        document.getElementById(toc.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="w-full min-h-[40px] py-2 text-left text-xs sm:text-sm font-medium text-[#2D3E4A] hover:text-[#1B2A41] flex items-center justify-between gap-2 transition-colors cursor-pointer"
                    >
                      <span>{toc.tocLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#AAB7C4] shrink-0" />
                    </button>
                  ))}
                </div>
              </nav>
            )}

            {/* Section 1: What is it & What is it not */}
            {currentDisorder.whatIs && (
              <section id="sec-nedir" className="space-y-4 scroll-mt-24 max-w-[68ch]">
                <h3 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
                  {isEn ? `1. What Is ${currentDisorder.name}?` : `1. ${currentDisorder.name} Nedir?`}
                </h3>
                <p className="text-[15px] sm:text-base text-[#2D3E4A] leading-[1.75]">
                  {currentDisorder.whatIs}
                </p>
                {currentDisorder.whatIsNot && (
                  <div className="p-4 sm:p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl text-xs sm:text-sm text-[#2D3E4A] leading-relaxed flex items-start gap-3">
                    <Info className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#0F1C2E] block mb-0.5">
                        {isEn ? 'Key Fact · Differential Context' : 'Kısa Bilgi · Ayırıcı Bağlam'}
                      </span>
                      <span>{currentDisorder.whatIsNot}</span>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Section 2: Symptoms categorized cleanly */}
            {symptomGroups.length > 0 && (
              <section id="sec-belirtiler" className="space-y-4 border-t border-[#D5DEE7] pt-7 scroll-mt-24">
                <div className="space-y-1 max-w-[68ch]">
                  <h3 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
                    {isEn ? '2. Most Common Symptoms' : '2. En Yaygın Belirtileri Nelerdir?'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4E616E]">
                    {isEn
                      ? 'If several of these symptoms persist and interfere with daily life, a clinical evaluation is recommended.'
                      : 'Aşağıdaki belirtilerin birden fazlası sürüyor ve günlük yaşamınızı zorlaştırıyorsa klinik değerlendirme önerilir.'}
                  </p>
                </div>

                <div
                  className={`grid grid-cols-1 gap-4 pt-1 ${
                    symptomGroups.length === 1
                      ? 'md:grid-cols-1 max-w-xl'
                      : symptomGroups.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-3'
                  }`}
                >
                  {symptomGroups.map((grp) => (
                    <div key={grp.id} className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl overflow-hidden">
                      <div className="px-4 py-2.5 bg-[#E9EEF3] border-b border-[#D5DEE7] text-xs font-medium text-[#0F1C2E]">
                        {grp.title}
                      </div>
                      <ul className="p-4 space-y-2.5 text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                        {grp.items.map((s, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#1B2A41] shrink-0">•</span>
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Section 3: Causes */}
            {currentDisorder.causes.length > 0 && (
              <section id="sec-nedenler" className="space-y-4 border-t border-[#D5DEE7] pt-7 scroll-mt-24">
                <h3 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
                  {isEn ? '3. Underlying Causes (Biological & Environmental Factors)' : '3. Neden Olur? (Biyolojik ve Çevresel Etkenler)'}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {currentDisorder.causes.map((c, idx) => (
                    <div
                      key={idx}
                      className="p-4 sm:p-5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl text-xs sm:text-sm text-[#2D3E4A] leading-relaxed"
                    >
                      <span className="font-semibold text-[#0F1C2E] block mb-1">
                        {c.split(':')[0]}
                      </span>
                      <span>{c.includes(':') ? c.slice(c.indexOf(':') + 1).trim() : c}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Section 4: How it's treated */}
            {treatmentCards.length > 0 && (
              <section id="sec-tedavi" className="space-y-4 border-t border-[#D5DEE7] pt-7 scroll-mt-24">
                <h3 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E]">
                  {isEn ? '4. Evidence-Based Treatments & Recovery' : '4. Tedavi Seçenekleri ve İyileşme Süreci'}
                </h3>
                <div
                  className={`grid grid-cols-1 gap-4 ${
                    treatmentCards.length === 1
                      ? 'md:grid-cols-1 max-w-xl'
                      : treatmentCards.length === 2
                        ? 'md:grid-cols-2'
                        : 'md:grid-cols-3'
                  }`}
                >
                  {treatmentCards.map((card) => (
                    <div key={card.id} className={`p-5 border rounded-2xl space-y-1.5 ${card.cls}`}>
                      <span className="text-sm font-semibold text-[#0F1C2E] font-serif block">
                        {card.title}
                      </span>
                      <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                        {card.body}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Section 5: Family & Loved Ones Communication Guide */}
            {hasFamilySection && (
              <section id="sec-aile" className="space-y-4 border-t border-[#D5DEE7] pt-7 scroll-mt-24">
                <div className="space-y-1 max-w-[68ch]">
                  <h3 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E] flex items-center gap-2">
                    <Users className="w-5 h-5 text-[#1B2A41] shrink-0" />
                    <span>{isEn ? '5. Guide for Families & Loved Ones' : '5. Aile ve Yakınlar İçin Rehber'}</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4E616E]">
                    {isEn
                      ? 'When someone close to you is struggling, supportive language reduces shame and encourages appropriate care.'
                      : 'Bir yakınınız bu süreci yaşarken seçtiğiniz sözler ve yaklaşım destekleyici ve güven verici olabilir.'}
                  </p>
                </div>

                <div className={`grid grid-cols-1 gap-4 ${hasFamilySay && hasFamilyAvoid ? 'md:grid-cols-2' : 'max-w-2xl'}`}>
                  {hasFamilySay && (
                    <div className="p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl space-y-3">
                      <div className="flex items-center gap-2 text-[#1B2A41] font-medium text-sm">
                        <Check className="w-4 h-4 text-[#1B2A41] shrink-0" />
                        <span>{isEn ? 'Supportive Approach' : 'Destekleyici Yaklaşım'}</span>
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#0F1C2E] leading-relaxed">
                        {currentDisorder.familyGuide.whatToSay.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#1B2A41]">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {hasFamilyAvoid && (
                    <div className="p-5 bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl space-y-3">
                      <div className="flex items-center gap-2 text-[#8c2d29] font-medium text-sm">
                        <X className="w-4 h-4 text-[#8c2d29] shrink-0" />
                        <span>{isEn ? 'Phrases to Avoid (What Not to Say)' : 'Kaçınılması Gereken Sözler (Ne Söylenmemeli?)'}</span>
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-[#5c201d] leading-relaxed">
                        {currentDisorder.familyGuide.whatNotToSay.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#8c2d29]">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Differential Diagnosis */}
            {currentDisorder.differentialDiagnosis && (
              <section className="p-4 sm:p-5 bg-[#F7F8F6] border border-[#D5DEE7] border-l-2 border-l-[#1B2A41] rounded-2xl space-y-1.5 max-w-[68ch]">
                <div className="flex items-center gap-2 text-[#0F1C2E] font-medium text-xs sm:text-sm">
                  <AlertTriangle className="w-4 h-4 text-[#1B2A41] shrink-0" />
                  <span>{isEn ? 'Differential Diagnosis & Clinical Context' : 'Ayırıcı Tanı ve Klinik Bağlam'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed pl-6">
                  {currentDisorder.differentialDiagnosis}
                </p>
              </section>
            )}

            {/* Suicide Risk & Emergency notice */}
            {currentDisorder.suicideRiskNotice && (
              <section className="p-4 sm:p-5 bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl space-y-1.5 max-w-[68ch]">
                <div className="flex items-center gap-2 text-[#8c2d29] font-medium text-xs sm:text-sm">
                  <PhoneCall className="w-4 h-4 text-[#8c2d29] shrink-0" />
                  <span>{isEn ? 'Safety & Urgent Assessment Notice' : 'Güvenlik ve Acil Değerlendirme Uyarısı'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#5c201d] leading-relaxed pl-6">
                  {currentDisorder.suicideRiskNotice}
                </p>
              </section>
            )}

            {/* Section 6: When to see a doctor */}
            {currentDisorder.whenToDoctor && (
              <section className="p-4 sm:p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl flex items-start gap-3 max-w-[68ch]">
                <Clock className="w-5 h-5 text-[#1B2A41] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-[#0F1C2E] block">
                    {isEn ? 'When Should You Seek Clinical Assessment?' : 'Ne Zaman Bir Uzmana Başvurmalısınız?'}
                  </span>
                  <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                    {currentDisorder.whenToDoctor}
                  </p>
                </div>
              </section>
            )}

            {/* Section 7: FAQs Accordion */}
            {currentDisorder.faqs.length > 0 && (
              <section id="sec-sss" className="space-y-3 border-t border-[#D5DEE7] pt-7 scroll-mt-24 max-w-[68ch]">
                <h3 className="font-serif font-semibold text-xl sm:text-2xl text-[#0F1C2E] flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-[#1B2A41] shrink-0" />
                  <span>{isEn ? '6. Frequently Asked Questions (FAQ)' : '6. Sıkça Sorulan Sorular (SSS)'}</span>
                </h3>

                <div className="space-y-2.5 pt-1">
                  {currentDisorder.faqs.map((faq, idx) => {
                    const isOpen = expandedFaqIndex === idx;
                    return (
                      <div
                        key={idx}
                        className="border border-[#D5DEE7] rounded-2xl overflow-hidden transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => setExpandedFaqIndex(isOpen ? null : idx)}
                          className="w-full min-h-[44px] p-4 text-left flex items-center justify-between gap-3 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] font-medium text-xs sm:text-sm transition-colors cursor-pointer"
                        >
                          <span>{faq.q}</span>
                          {isOpen ? (
                            <ChevronUp className="w-4 h-4 text-[#1B2A41] shrink-0" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-[#AAB7C4] shrink-0" />
                          )}
                        </button>
                        {isOpen && (
                          <div className="p-4 sm:p-5 bg-white text-xs sm:text-sm text-[#2D3E4A] leading-relaxed border-t border-[#D5DEE7]">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Related Professional References & Verified Sources */}
            {(relatedClinicalRecords.length > 0 || (currentDisorder.sources && currentDisorder.sources.length > 0)) && (
              <footer className="border-t border-[#D5DEE7] pt-6 space-y-4 max-w-[68ch]">
                {relatedClinicalRecords.length > 0 && onOpenClinicalDisorder && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
                      {isEn ? 'Related Professional References' : 'İlgili Profesyonel Klinik Tanı Rehberleri'}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {relatedClinicalRecords.map((rec) => {
                        if (!rec) return null;
                        const label = isEn
                          ? ENGLISH_DISORDER_NAMES[rec.id]?.name || rec.name
                          : rec.name;
                        return (
                          <a
                            key={rec.id}
                            href={getRoutePath('professional', 'disorders', rec.id, lang)}
                            onClick={(e) => {
                              e.preventDefault();
                              onOpenClinicalDisorder(rec.id);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#1B2A41] transition-colors"
                          >
                            <Stethoscope className="w-3.5 h-3.5 text-[#566A77] shrink-0" />
                            <span>{label}</span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}

                {currentDisorder.sources && currentDisorder.sources.length > 0 && (
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
                      {isEn ? 'Clinical Guidelines & References' : 'Kaynakça ve Klinik Kılavuzlar'}
                    </div>
                    <ul className="space-y-1 text-xs text-[#3B4E5C]">
                      {currentDisorder.sources.map((src) => (
                        <li key={src}>
                          <a
                            href={src}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#1B2A41] underline underline-offset-2 break-all"
                          >
                            {src}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </footer>
            )}
              </>
            )}
          </article>
            );
          })()}
        </main>
      )}

      {/* ========================================================
          TAB 2: DOĞRU BİLİNEN YANLIŞLAR (UNIFIED & SEAMLESS)
          ======================================================== */}
      {activeTab === 'approaches_info' && (
        <main className="space-y-6">
          {/* Unified Filter and Search Bar */}
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-3.5 sm:p-4 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              {/* Category Filter Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
                {[
                  { id: 'ALL', label: isEn ? ENGLISH_MYTH_CATEGORIES.ALL : 'Tümü (12)' },
                  { id: 'İlaçlar', label: isEn ? ENGLISH_MYTH_CATEGORIES['İlaçlar'] : 'İlaçlar' },
                  { id: 'Hastalıklar & Tanı', label: isEn ? ENGLISH_MYTH_CATEGORIES['Hastalıklar & Tanı'] : 'Hastalıklar' },
                  { id: 'Terapi & Destek', label: isEn ? ENGLISH_MYTH_CATEGORIES['Terapi & Destek'] : 'Terapi & Destek' },
                  { id: 'Toplum & Ön Yargı', label: isEn ? ENGLISH_MYTH_CATEGORIES['Toplum & Ön Yargı'] : 'Toplum & Ön Yargı' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setMythCategory(cat.id);
                      setExpandedMythIndex(0);
                    }}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-xl border transition-colors shrink-0 cursor-pointer select-none ${
                      mythCategory === cat.id
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                        : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] hover:text-[#0F1C2E] border-[#D5DEE7]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Search Input */}
              <div className="relative shrink-0 w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#AAB7C4]" />
                <input
                  type="text"
                  value={mythSearchQuery}
                  onChange={(e) => {
                    setMythSearchQuery(e.target.value);
                    setExpandedMythIndex(0);
                  }}
                  placeholder={isEn ? 'Search myths & facts (e.g. addiction)...' : 'Doğru/yanlış ara (örn. robot, bağımlılık)...'}
                  className="w-full min-h-[40px] pl-8 pr-2.5 py-2 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] placeholder-[#566A77] rounded-xl text-xs focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
                />
              </div>
            </div>
          </div>

          {/* 12 Humanized Myths Accordion */}
          <div className="space-y-2.5">
            {filteredMyths.map((m, idx) => {
              const isOpen = expandedMythIndex === idx;
              return (
                <article
                  key={m.id}
                  className="border border-[#D5DEE7] rounded-2xl overflow-hidden transition-colors bg-white hover:border-[#AAB7C4]"
                >
                  <button
                    type="button"
                    onClick={() => setExpandedMythIndex(isOpen ? null : idx)}
                    className="w-full min-h-[48px] p-4 sm:p-5 text-left flex items-start justify-between gap-3 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] transition-colors cursor-pointer select-none"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-semibold text-[#1B2A41] bg-[#E9EEF3] px-2 py-0.5 rounded">
                          #{m.id}
                        </span>
                        <span className="text-[11px] font-medium text-[#4E616E]">
                          {isEn ? ENGLISH_MYTH_CATEGORIES[m.category] || m.category : m.category}
                        </span>
                      </div>
                      <div className="flex items-start gap-2 pt-0.5">
                        <span className="text-[#8c2d29] font-semibold text-xs uppercase shrink-0 mt-0.5">
                          {isEn ? 'MYTH:' : 'YANLIŞ:'}
                        </span>
                        <h3 className="text-xs sm:text-sm font-medium text-[#0F1C2E] leading-snug">
                          {m.myth}
                        </h3>
                      </div>
                    </div>

                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#1B2A41] shrink-0 mt-1" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-[#AAB7C4] shrink-0 mt-1" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="p-4 sm:p-5 bg-white space-y-3.5 border-t border-[#D5DEE7] text-xs sm:text-sm leading-relaxed">
                      <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl space-y-1 max-w-[68ch]">
                        <div className="flex items-center gap-1.5 text-[#1B2A41] font-medium text-xs">
                          <CheckCircle2 className="w-4 h-4 text-[#1B2A41] shrink-0" />
                          <span>{isEn ? 'SCIENTIFIC FACT (EVIDENCE)' : 'BİLİMSEL GERÇEK (İŞİN DOĞRUSU)'}</span>
                        </div>
                        <p className="text-[#0F1C2E] text-xs sm:text-sm leading-relaxed pt-0.5">
                          {m.truth}
                        </p>
                      </div>

                      <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-1 max-w-[68ch]">
                        <div className="flex items-center gap-1.5 text-[#0F1C2E] font-medium text-xs">
                          <Heart className="w-3.5 h-3.5 text-[#1B2A41] shrink-0" />
                          <span>{isEn ? 'Clinician Note & Practical Advice' : 'Hekim Tavsiyesi & Pratik Not'}</span>
                        </div>
                        <p className="text-[#2D3E4A] text-xs leading-relaxed">
                          {m.doctorNote}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-[#D5DEE7] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4E616E]">
                        <div className="flex items-center gap-1.5 text-xs text-[#4E616E]">
                          <BookOpen className="w-3.5 h-3.5 text-[#AAB7C4] shrink-0" />
                          <span>
                            <span className="font-medium text-[#0F1C2E]">
                              {isEn ? 'Medical Reference:' : 'Tıbbi Dayanak:'}
                            </span>{' '}
                            {m.source}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopyMyth(m)}
                          className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] text-xs font-medium rounded-lg transition-colors cursor-pointer self-end sm:self-auto border border-[#D5DEE7]"
                        >
                          {copiedMythId === m.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#1B2A41]" />
                              <span>{isEn ? 'Copied' : 'Kopyalandı'}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-[#AAB7C4]" />
                              <span>{isEn ? 'Copy' : 'Kopyala'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}

            {filteredMyths.length === 0 && (
              <div className="p-8 text-center bg-white border border-dashed border-[#D5DEE7] rounded-2xl space-y-2">
                <Info className="w-6 h-6 text-[#AAB7C4] mx-auto" />
                <div className="text-xs sm:text-sm font-medium text-[#0F1C2E]">
                  {isEn ? 'No myths matched your search' : 'Aramanızla eşleşen yanılgı bulunamadı'}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMythSearchQuery('');
                    setMythCategory('ALL');
                  }}
                  className="min-h-[38px] px-3.5 py-1.5 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-medium rounded-xl cursor-pointer mt-1 transition-colors"
                >
                  {isEn ? 'Clear Filter' : 'Filtreyi Temizle'}
                </button>
              </div>
            )}
          </div>

          <section className="pt-4 border-t border-[#D5DEE7] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#4E616E]">
                {isEn ? 'WHO, TPD & APA Consensus Summaries (50 Entries)' : 'Dünya Sağlık Örgütü, TPD & APA Özeti (50 Kayıt)'}
              </span>
              <span className="text-xs text-[#566A77]">
                {isEn ? 'Educational Summary · Guideline Referenced' : 'Eğitim Özeti · Kılavuz Referanslı'}
              </span>
            </div>
            <PsychiatricFactsExplorer />
          </section>
        </main>
      )}

      {/* ========================================================
          TAB 3: TERAPİLER HAKKINDA
          ======================================================== */}
      {activeTab === 'therapies' && (
        <main className="space-y-6">
          <section className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-5 sm:p-7 space-y-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn
                ? `PSYCHOTHERAPY GUIDE · ${THERAPIES_DATA.length} EVIDENCE-BASED APPROACHES`
                : `PSİKOTERAPİ REHBERİ · ${THERAPIES_DATA.length} TEMEL EKOL`}
            </span>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
              {isEn ? 'Which Psychotherapy Works Best for What?' : 'Hangi Terapi Ne İşe Yarar?'}
            </h2>
            <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed max-w-[68ch]">
              {isEn
                ? `Psychotherapy is not casual advice-giving—it is a structured, scientifically grounded healing process reshaping thoughts, emotion regulation, and interpersonal patterns. Below are ${THERAPIES_DATA.length} established psychotherapy approaches.`
                : `Psikoterapi sıradan bir dertleşme ya da tavsiye dinleme süreci değildir; düşünce, duygu ve davranış kalıplarını yeniden yapılandıran bilimsel bir iyileşme yolculuğudur. Aşağıda tıp ve klinik psikolojide kabul gören ${THERAPIES_DATA.length} temel terapi ekolünün sadeleştirilmiş özeti yer almaktadır.`}
            </p>
          </section>

          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-3.5 sm:p-4 space-y-2.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
                {[
                  { id: 'ALL', label: isEn ? ENGLISH_THERAPY_CATEGORIES.ALL : `Tümü (${THERAPIES_DATA.length})` },
                  { id: 'cbt', label: isEn ? ENGLISH_THERAPY_CATEGORIES.cbt : 'Bilişsel & Davranışçı' },
                  { id: 'insight', label: isEn ? ENGLISH_THERAPY_CATEGORIES.insight : 'Derinlik & İçgörü' },
                  { id: 'trauma', label: isEn ? ENGLISH_THERAPY_CATEGORIES.trauma : 'Travma & Beden' },
                  { id: 'relational', label: isEn ? ENGLISH_THERAPY_CATEGORIES.relational : 'İlişki & Aile' },
                  { id: 'supportive', label: isEn ? ENGLISH_THERAPY_CATEGORIES.supportive : 'Destekleyici & Diğer' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setTherapyCategory(cat.id)}
                    className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-xl border transition-colors shrink-0 cursor-pointer select-none ${
                      therapyCategory === cat.id
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                        : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] hover:text-[#0F1C2E] border-[#D5DEE7]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="relative shrink-0 w-full sm:w-64">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#AAB7C4]" />
                <input
                  type="text"
                  value={therapySearchQuery}
                  onChange={(e) => setTherapySearchQuery(e.target.value)}
                  placeholder={isEn ? 'Search therapy or symptom...' : 'Terapi adı ya da belirti ara...'}
                  className="w-full min-h-[40px] pl-8 pr-2.5 py-2 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] placeholder-[#566A77] rounded-xl text-xs focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Therapies Grid */}
          <section className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-2.5">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#0F1C2E]">
                {isEn ? 'Therapy Modalities' : 'Terapi Ekolleri'} ({filteredTherapies.length})
              </span>
              <span className="text-xs text-[#566A77]">
                {isEn ? 'Evidence-Based Approaches' : 'Bilimsel Yaklaşımlar'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredTherapies.map((therapy) => (
                <article
                  key={therapy.id}
                  className="bg-white border border-[#D5DEE7] hover:border-[#AAB7C4] rounded-2xl p-5 transition-colors flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-2.5">
                    {/* Unboxed editorial metadata line */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#566A77]">
                      <span className="font-mono font-medium text-[#1B2A41]">
                        {therapy.code}
                      </span>
                      <span className="truncate">{therapy.categoryLabel}</span>
                    </div>

                    {/* Therapy Name */}
                    <h3 className="font-serif font-semibold text-base sm:text-lg text-[#0F1C2E] leading-snug">
                      {therapy.name}
                    </h3>

                    {/* Core summary */}
                    <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                      {therapy.summary}
                    </p>

                    {/* Best for areas (unboxed typographic list) */}
                    <div className="pt-2 border-t border-[#D5DEE7] space-y-1">
                      <span className="text-[11px] font-medium text-[#4E616E] block">
                        {isEn ? 'Primary Clinical Indications' : 'Başlıca Uygulama Alanları'}
                      </span>
                      <p className="text-xs text-[#0F1C2E] leading-relaxed">
                        {therapy.bestFor.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Footer note */}
                  <div className="pt-2.5 border-t border-[#D5DEE7] text-[11px] text-[#566A77] flex items-center justify-between">
                    <span>{therapy.sessionInfo.split('•')[0].trim()}</span>
                    <span className="font-medium text-[#1B2A41]">{isEn ? 'Evidence-Based' : 'Kanıta Dayalı'}</span>
                  </div>
                </article>
              ))}
            </div>

            {filteredTherapies.length === 0 && (
              <div className="p-8 text-center bg-white border border-dashed border-[#D5DEE7] rounded-2xl space-y-2">
                <Info className="w-6 h-6 text-[#AAB7C4] mx-auto" />
                <div className="text-xs sm:text-sm font-medium text-[#0F1C2E]">
                  {isEn ? 'No therapy approaches matched your query' : 'Aramanızla eşleşen terapi ekolü bulunamadı'}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTherapySearchQuery('');
                    setTherapyCategory('ALL');
                  }}
                  className="min-h-[38px] px-3.5 py-1.5 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white text-xs font-medium rounded-xl cursor-pointer mt-1 transition-colors"
                >
                  {isEn ? 'Clear Filter' : 'Filtreyi Temizle'}
                </button>
              </div>
            )}
          </section>

          {/* Guide 2: How to choose the right therapist */}
          <section className="bg-white border border-[#D5DEE7] rounded-3xl p-5 sm:p-7 space-y-4">
            <div className="space-y-1 max-w-[68ch]">
              <h3 className="font-serif font-semibold text-lg sm:text-xl text-[#0F1C2E] flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#1B2A41] shrink-0" />
                <span>{isEn ? 'How to Choose a Qualified Clinician' : 'Doğru Uzman Nasıl Seçilir?'}</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#4E616E] leading-relaxed">
                {isEn
                  ? 'Knowing the legal medical and clinical credentials of the person treating you is a fundamental patient right.'
                  : 'Destek aldığınız kişinin yasal mesleki yetkinliğini bilmek en temel hakkınızdır.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 sm:p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl space-y-1.5">
                <span className="text-sm font-semibold text-[#0F1C2E] font-serif block">
                  {isEn ? '1. Psychiatrist (MD / DO)' : '1. Psikiyatri Hekimi'}
                </span>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                  {isEn
                    ? 'A medical doctor who completed psychiatric residency training, licensed to perform medical differential diagnosis, order labs/imaging, prescribe medications, and provide psychotherapy.'
                    : 'Tıp fakültesi mezunu ve psikiyatri uzmanlığı olan hekimdir. Tıbbi tanı koyma, tahlil isteme, ilaç tedavisi uygulama ve psikoterapi yürütme yetkisine sahiptir.'}
                </p>
              </div>

              <div className="p-4 sm:p-5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl space-y-1.5">
                <span className="text-sm font-semibold text-[#0F1C2E] font-serif block">
                  {isEn ? '2. Licensed Clinical Psychologist' : '2. Klinik Psikolog'}
                </span>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                  {isEn
                    ? 'Holds a master’s or doctoral clinical psychology degree following undergraduate psychology training; delivers evidence-based psychotherapy and psychological testing without prescribing medication.'
                    : 'Psikoloji lisansı üzerine klinik psikoloji yüksek lisansı yapmış uzmandır. Kanıta dayalı psikoterapileri uygular; tıp hekimi olmadığı için ilaç reçete etmez.'}
                </p>
              </div>

              <div className="p-4 sm:p-5 bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl space-y-1.5">
                <span className="text-sm font-semibold text-[#8c2d29] font-serif block">
                  {isEn ? '3. Red Flags to Watch Out For' : '3. Dikkat Edilmesi Gerekenler'}
                </span>
                <p className="text-xs sm:text-sm text-[#5c201d] leading-relaxed">
                  {isEn
                    ? 'Be cautious of unaccredited weekend-certificate titles such as "Subconscious Cleaner," "Life Coach," or "Energy Healer"; always ask about formal clinical licensure.'
                    : 'Kısa süreli sertifikalarla "Bilinçaltı Temizliği", "Yaşam Koçu" veya "Enerji Terapisti" unvanı kullanan kişilerden kaçının; mesleki yetkinliği sorgulamaktan çekinmeyin.'}
                </p>
              </div>
            </div>

            {/* Ethical Rules (TPD & APA) */}
            <div className="p-4 sm:p-5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl text-xs sm:text-sm text-[#2D3E4A] space-y-2 max-w-[68ch]">
              <span className="font-semibold text-[#0F1C2E] font-serif block">
                {isEn
                  ? 'Core Professional & Ethical Principles in Therapy (APA & TPD Standards)'
                  : 'Terapide Temel Mesleki ve Etik İlkeler (TPD & APA Standartları)'}
              </span>
              <div className="leading-relaxed space-y-1.5">
                {isEn ? (
                  <>
                    <div><span className="font-medium text-[#0F1C2E]">1. Autonomy & Guidance:</span> Clinicians do not make major life decisions on a client’s behalf; therapy builds insight and coping tools aligned with your values.</div>
                    <div><span className="font-medium text-[#0F1C2E]">2. Boundaries & Conflicts of Interest:</span> Dual relationships (romantic, social, or business partnerships) violate clinical ethics and never occur in legitimate care.</div>
                    <div><span className="font-medium text-[#0F1C2E]">3. Confidentiality & Legal Exceptions:</span> Sessions remain strictly confidential unless imminent life-safety risk or mandatory statutory reporting applies.</div>
                  </>
                ) : (
                  <>
                    <div><span className="font-medium text-[#0F1C2E]">1. Özerklik ve Rehberlik:</span> Terapist danışanın yerine hayat kararları (boşanma, istifa vb.) almaz; danışanın kendi değerleriyle bilinçli kararlar alabilmesi için içgörü ve baş etme becerileri kazandırır.</div>
                    <div><span className="font-medium text-[#0F1C2E]">2. Çıkar Çatışması ve Sınırlar:</span> Terapist danışanla ikili ilişki (sosyal arkadaşlık, romantik bağ, ticari ortaklık) kuramaz. Tarafsızlığı zedeleyecek maddi hediyeler kabul edilmez; sembolik ve kültürel teşekkürler klinik bağlamda ele alınır.</div>
                    <div><span className="font-medium text-[#0F1C2E]">3. Gizlilik ve İstisnaları:</span> Seanslardaki tüm paylaşımlar meslek etiği uyarınca gizlidir. Gizlilik yalnızca somut ve yakın hayati tehlike (aktif intihar veya başkasına ağır zarar verme riski) ile yasal bildirim zorunluluğu durumlarında istisnai olarak sınırlandırılır.</div>
                  </>
                )}
              </div>
            </div>
          </section>

          {/* Guide 3: Meds vs Therapy */}
          <section className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl space-y-2">
            <h3 className="font-serif font-semibold text-base sm:text-lg text-[#0F1C2E] flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#1B2A41] shrink-0" />
              <span>{isEn ? 'Medication or Psychotherapy? When Each Is Needed' : 'İlaç Tedavisi mi, Terapi mi? Hangisi Ne Zaman?'}</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed max-w-[68ch]">
              {isEn
                ? 'Medication and psychotherapy are complementary wings of recovery, not rivals. In mild-to-moderate illness, structured therapy alone can suffice; in severe depression, bipolar disorder, or acute psychosis, medication stabilizes brain biology so therapy can take hold.'
                : 'İlaç ve terapi birbirinin rakibi değil; iyileşmenin iki tamamlayıcı kanadıdır. Hafif ve orta düzey durumlarda kanıta dayalı psikoterapi tek başına yeterli olabilir. Ancak şiddetli depresyon, bipolar bozukluk ya da akut panik tablolarında biyolojik denge sağlanmadan terapiye odaklanmak zordur. Bu tablolarda ilaç dinginlik zeminini hazırlar, terapi ise kalıcı yaşam becerilerini inşa eder.'}
            </p>
          </section>

          {/* Therapy FAQs Accordion */}
          <section className="bg-white border border-[#D5DEE7] rounded-3xl p-5 sm:p-7 space-y-4">
            <h3 className="font-serif font-semibold text-lg sm:text-xl text-[#0F1C2E] flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-[#1B2A41] shrink-0" />
              <span>{isEn ? 'Frequently Asked Questions About Psychotherapy' : 'Terapiler Hakkında Sıkça Sorulan Sorular'}</span>
            </h3>

            <div className="space-y-2.5 max-w-[68ch]">
              {(isEn
                ? [
                    {
                      q: 'Should I prepare anything before my first therapy session?',
                      a: 'No special preparation is needed. The first session is an intake and assessment conversation where your clinician helps clarify your concerns and history.'
                    },
                    {
                      q: 'How many sessions does it take to notice improvement?',
                      a: 'In structured protocols like CBT and EMDR, initial symptom relief often begins around sessions 4 to 6, while deeper schema or psychodynamic shifts unfold over months.'
                    },
                    {
                      q: 'What if I do not feel a good fit with my therapist?',
                      a: 'Therapeutic trust is paramount. If after 2–3 sessions you still feel misaligned, it is completely appropriate to voice this openly or seek another qualified clinician.'
                    },
                    {
                      q: 'Is teletherapy as effective as in-person sessions?',
                      a: 'Clinical trials demonstrate comparable outcomes for mild-to-moderate depression, anxiety, and trauma care; however, acute suicide risk, psychosis, or severe crises require in-person medical evaluation.'
                    }
                  ]
                : [
                    {
                      q: 'İlk seansa giderken hazırlık yapmalı mıyım?',
                      a: 'Özel bir hazırlık yapmanıza gerek yoktur. İlk seans tanışma ve değerlendirme seansıdır. Terapistiniz geliş nedeninizi ve geçmişinizi anlamaya çalışır. Sadece kendiniz olmanız ve rahat hissettiğiniz kadarını paylaşmanız yeterlidir.'
                    },
                    {
                      q: 'Kaç seans sonra faydasını görmeye başlarım?',
                      a: 'BDT ve EMDR gibi yapılandırılmış terapilerde genellikle 4 ila 6 seanstan sonra belirtilerde belirgin bir rahatlama hissedilmeye başlar. Derinlemesine dinamik veya şema terapilerinde ise köklü değişim birkaç ay içinde kendini gösterir.'
                    },
                    {
                      q: 'Terapistimle uyum yakalayamazsam ne yapmalıyım?',
                      a: 'Terapideki en önemli unsur terapist ile danışan arasındaki güvendir. 2-3 seans geçmesine rağmen kendinizi rahat hissetmiyorsanız bunu terapistinize açıkça söyleyebilir ya da başka bir uzmana geçebilirsiniz; bu son derece doğal bir danışan hakkıdır.'
                    },
                    {
                      q: 'Online terapi yüz yüze terapi kadar etkili midir?',
                      a: 'Birçok klinik çalışmada hafif-orta depresyon, kaygı ve travma odaklı terapilerde çevrim içi uygulamaların yüz yüze terapiyle benzer düzeyde yarar sağlayabildiği bildirilmiştir; ancak aktif intihar riski, psikoz veya ağır kriz durumlarında yüz yüze tıbbi değerlendirme esastır.'
                    }
                  ]
              ).map((faq, idx) => {
                const isOpen = expandedTherapyFaqIndex === idx;
                return (
                  <div key={idx} className="border border-[#D5DEE7] rounded-2xl overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setExpandedTherapyFaqIndex(isOpen ? null : idx)}
                      className="w-full min-h-[44px] p-4 text-left flex items-center justify-between gap-3 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] font-medium text-xs sm:text-sm transition-colors cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-[#1B2A41] shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-[#AAB7C4] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="p-4 bg-white text-xs sm:text-sm text-[#2D3E4A] leading-relaxed border-t border-[#D5DEE7]">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      )}

      {/* ========================================================
          TAB 3: İLAÇLAR SSS (SIKÇA SORULAN SORULAR)
          ======================================================== */}
      {activeTab === 'meds_faq' && (
        <main className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-9 space-y-6">
          <div className="space-y-2 border-b border-[#D5DEE7] pb-5">
            <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
              {isEn ? 'MEDICATION GUIDE' : 'İLAÇ BİLGİLERİ'}
            </span>
            <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
              {isEn
                ? 'Psychiatric Medications: Frequently Asked Questions'
                : 'Psikiyatri İlaçları Hakkında Sıkça Sorulan Sorular'}
            </h2>
            <p className="text-xs sm:text-sm text-[#4E616E] max-w-[68ch]">
              {isEn
                ? 'Evidence-based, balanced physician answers to the most frequent questions when starting or adjusting psychiatric medication.'
                : 'İlaç tedavisine başlarken aklınıza takılan sorular ve bilimsel, tarafsız hekim açıklamaları.'}
            </p>
          </div>

          <div className="divide-y divide-[#D5DEE7] max-w-[68ch]">
            {activeMedicationFaqs.map((faq, idx) => (
              <div key={idx} className="py-5 first:pt-1 space-y-2">
                <h3 className="text-sm sm:text-base font-medium text-[#0F1C2E] flex items-start gap-2.5">
                  <span className="text-[#1B2A41] font-mono text-xs pt-0.5 shrink-0">
                    {isEn ? `Q${idx + 1}.` : `S${idx + 1}.`}
                  </span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed pl-6">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>

          <div className="p-4 sm:p-5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl text-xs sm:text-sm text-[#2D3E4A] max-w-[68ch]">
            <span className="font-semibold text-[#0F1C2E]">
              {isEn ? 'Important Reminder:' : 'Önemli Hatırlatma:'}
            </span>{' '}
            {isEn
              ? 'This information is for general education only. Every individual’s physiology and clinical picture differ; starting, adjusting, or tapering medication should always be guided by your prescribing physician.'
              : 'Buradaki bilgiler genel bilgilendirme amaçlıdır. Her bireyin bünyesi ve hastalığı kendine özeldir; ilaç dozu veya başlama/bırakma kararları mutlaka sizi takip eden psikiyatri hekiminizle verilmelidir.'}
          </div>
        </main>
      )}

      {/* ========================================================
          TAB 4: ACİL DURUMLAR & KRİZ DESTEK HATLARI
          ======================================================== */}
      {activeTab === 'emergencies' && (
        <main className="space-y-6">
          <section className="bg-white border border-[#D5DEE7] rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2 border-b border-[#D5DEE7] pb-5">
              <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#8c2d29] block">
                {isEn ? '24/7 FREE CRISIS & HELPLINE DIRECTORY' : '7/24 ÜCRETSİZ KRİZ VE DANIŞMA HATLARI'}
              </span>
              <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
                {isEn ? 'Emergency & Crisis Support Helplines' : 'Acil Durumlar & Kriz Destek Hatları'}
              </h2>
              <p className="text-xs sm:text-sm text-[#4E616E] max-w-[68ch] leading-relaxed">
                {isEn
                  ? 'If you or someone close to you is experiencing an acute psychiatric crisis, self-harm thoughts, or medication overdose, contact emergency services immediately.'
                  : 'Kendiniz ya da bir yakınınız akut bir kriz, kendine zarar verme riski veya aşırı ilaç alımı durumundaysa vakit kaybetmeden aşağıdaki hatlara ulaşınız.'}
              </p>
            </div>

            {isEn ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 sm:p-6 bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#8c2d29]">US / Canada</span>
                      <span className="text-[#8c2d29] font-medium">24/7 Free & Confidential</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#8c2d29]">988 Suicide &amp; Crisis Lifeline</h3>
                    <p className="text-xs sm:text-sm text-[#4a2b2a] leading-relaxed">
                      Immediate, confidential support for emotional distress, suicidal thoughts, or substance crises across the United States and Canada (call or text 988).
                    </p>
                  </div>
                  <a
                    href="tel:988"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#8c2d29] hover:bg-[#73221f] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call or Text 988</span>
                  </a>
                </div>

                <div className="p-5 sm:p-6 bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#8c2d29]">Europe &amp; Turkey</span>
                      <span className="text-[#8c2d29] font-medium">24/7 Emergency Medical</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#8c2d29]">112 Emergency Medical Services</h3>
                    <p className="text-xs sm:text-sm text-[#4a2b2a] leading-relaxed">
                      Immediate ambulance dispatch and emergency psychiatric stabilization for life-threatening crises, acute self-harm risk, or overdose across Europe and Turkey.
                    </p>
                  </div>
                  <a
                    href="tel:112"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#8c2d29] hover:bg-[#73221f] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call 112 Immediately</span>
                  </a>
                </div>

                <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#1B2A41]">United Kingdom</span>
                      <span className="text-[#4E616E] font-medium">24/7 Urgent &amp; Mental Health</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">999 / NHS 111 (Option 2)</h3>
                    <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                      Call 999 for immediate life-threatening emergencies, or dial 111 (Option 2) for 24/7 NHS urgent mental health crisis triage in the UK.
                    </p>
                  </div>
                  <a
                    href="tel:999"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call 999 (or 111)</span>
                  </a>
                </div>

                <div className="p-5 sm:p-6 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#1B2A41]">Turkey Support Lines</span>
                      <span className="text-[#4E616E] font-medium">115 YEDAM · 182 MHRS</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">115 YEDAM &amp; 182 Outpatient Line</h3>
                    <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                      In Turkey, dial 115 (YEDAM) for confidential addiction counseling or 182 (MHRS) to schedule public hospital psychiatry appointments.
                    </p>
                  </div>
                  <a
                    href="tel:115"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call 115 YEDAM</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* 112 */}
                <div className="p-5 sm:p-6 bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#8c2d29]">Acil Müdahale</span>
                      <span className="text-[#8c2d29] font-medium">7/24 Ücretsiz</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#8c2d29]">112 Acil Çağrı Merkezi</h3>
                    <p className="text-xs sm:text-sm text-[#4a2b2a] leading-relaxed">
                      Hayati tehlike, akut kendine veya başkasına zarar verme riski veya aşırı ilaç alımında ambulans ve acil tıbbi müdahale.
                    </p>
                  </div>
                  <a
                    href="tel:112"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#8c2d29] hover:bg-[#73221f] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>112&apos;yi Hemen Ara</span>
                  </a>
                </div>

                {/* 182 */}
                <div className="p-5 sm:p-6 bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#1B2A41]">Poliklinik Randevu</span>
                      <span className="text-[#4E616E] font-medium">MHRS</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">182 MHRS Hastane Randevu</h3>
                    <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                      Devlet, eğitim-araştırma ve üniversite hastanelerinden psikiyatri poliklinik randevusu oluşturmak için.
                    </p>
                  </div>
                  <a
                    href="tel:182"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>182&apos;yi Ara</span>
                  </a>
                </div>

                {/* 115 YEDAM */}
                <div className="p-5 sm:p-6 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#1B2A41]">Bağımlılık Destek</span>
                      <span className="text-[#4E616E] font-medium">Ücretsiz &amp; Gizli · Bağımlılık Danışma</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">115 YEDAM (Yeşilay Danışmanlık)</h3>
                    <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                      Alkol, tütün, madde, kumar ve internet bağımlılığı yaşayan kişiler ve aileleri için psikososyal danışmanlık hattı (güncel çalışma saatleri kurumsal olarak teyit edilmelidir; hayati acilde 112 aranmalıdır).
                    </p>
                  </div>
                  <a
                    href="tel:115"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>115 YEDAM&apos;ı Ara</span>
                  </a>
                </div>

                {/* 183 */}
                <div className="p-5 sm:p-6 bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium uppercase tracking-wider text-[#4E616E]">Psikososyal Destek</span>
                      <span className="text-[#4E616E] font-medium">Bakanlık Hattı</span>
                    </div>
                    <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">ALO 183 Sosyal Destek Hattı</h3>
                    <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                      Aile, kadın, çocuk, engelli ve yaşlı bireylere yönelik psikososyal rehberlik ve koruma yönlendirmesi.
                    </p>
                  </div>
                  <a
                    href="tel:183"
                    className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full py-3 bg-[#0F1C2E] hover:bg-[#0f1c26] text-white font-medium text-sm rounded-xl transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>183&apos;ü Ara</span>
                  </a>
                </div>
              </div>
            )}
          </section>
        </main>
      )}

      {/* ========================================================
          TAB 5: BELİRTİLER VE PSİKİYATRİK KAVRAMLAR — PSİKİYATRİ A–Z
          ======================================================== */}
      {activeTab === 'symptoms' && (
        <main className="space-y-6">
          {/* Sub-module Switcher: A–Z Encyclopedia (428) | Comparisons (39) | Neuroscience (38) */}
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-2 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {[
              {
                id: 'encyclopedia',
                label: isEn
                  ? `Psychiatry A–Z (${allEncyclopediaEntries.length})`
                  : `Psikiyatri A–Z (${allEncyclopediaEntries.length})`,
                icon: <Activity className="w-3.5 h-3.5" />
              },
              {
                id: 'comparisons',
                label: isEn
                  ? 'Clinical Comparisons (39)'
                  : 'Ayırıcı Karşılaştırmalar (39)',
                icon: <ArrowLeftRight className="w-3.5 h-3.5" />
              },
              {
                id: 'neuroscience',
                label: isEn
                  ? 'Neuroscience & Circuits (38)'
                  : 'Nörobilim & Beyin Ağları (38)',
                icon: <Brain className="w-3.5 h-3.5" />
              }
            ].map((sub) => {
              const isAct = azSubMode === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => {
                    const nextMode = sub.id as 'encyclopedia' | 'comparisons' | 'neuroscience';
                    setAzSubMode(nextMode);
                    if (nextMode !== 'encyclopedia') {
                      setSelectedExpandedSlug(null);
                      const target = isEn ? 'symptoms' : 'belirtiler';
                      const base = getRoutePath('patient', undefined, target, lang);
                      try {
                        window.history.replaceState(null, '', `${base}?tab=${nextMode}`);
                      } catch {
                        // ignore
                      }
                      onSyncTarget?.(target);
                    } else {
                      handleSelectSymptom(rawActiveSymptom);
                    }
                  }}
                  className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isAct
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]'
                  }`}
                >
                  {sub.icon}
                  <span>{sub.label}</span>
                </button>
              );
            })}
          </div>

          {azSubMode === 'comparisons' && (
            <Suspense
              fallback={
                <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center text-xs text-[#4E616E]">
                  {isEn ? 'Loading clinical comparisons...' : 'Karşılaştırmalar yükleniyor...'}
                </div>
              }
            >
              <ClinicalComparisonsPanel
                onSelectCanonicalLink={(comp) => {
                  if (comp.relatedPatientDisorder) {
                    setActiveTab('disorders');
                    handleSelectDisorder(comp.relatedPatientDisorder);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  } else if (comp.canonicalTargetTr.startsWith('/psikodinamik') && onOpenPsychodynamic) {
                    onOpenPsychodynamic();
                  } else if (comp.canonicalTargetTr.includes('terapiler')) {
                    handleSelectTab('therapies');
                  } else if (comp.canonicalTargetTr.includes('ilaclar')) {
                    handleSelectTab('meds_faq');
                  } else {
                    handleSelectTab('disorders');
                  }
                }}
              />
            </Suspense>
          )}

          {azSubMode === 'neuroscience' && (
            <Suspense
              fallback={
                <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center text-xs text-[#4E616E]">
                  {isEn ? 'Loading neuroscience education...' : 'Nörobilim modülü yükleniyor...'}
                </div>
              }
            >
              <NeuroscienceEducationView
                onOpenLabModule={(mod) => onOpenExperimentalLab?.(mapLabModuleToScene(mod))}
              />
            </Suspense>
          )}

          {azSubMode === 'encyclopedia' && (
          <>
          {/* Psychiatry A-Z Header & 4 Entry Bridges */}
          <section className="relative overflow-hidden bg-white border border-[#D5DEE7] rounded-3xl p-5 sm:p-7 space-y-5">
            <NeuralNetworkOrnament className="absolute right-0 top-0 w-60 h-40 text-[#1B2A41]/[0.07]" />
            <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#D5DEE7] pb-4">
              <div className="space-y-1.5 max-w-2xl">
                <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41] block">
                  {isEn
                    ? `PSYCHIATRY ENCYCLOPEDIA · ${allEncyclopediaEntries.length} CONCEPTS · 14 CATEGORIES`
                    : `TÜRKÇE PSİKİYATRİ ANSİKLOPEDİSİ · ${allEncyclopediaEntries.length} KAVRAM · 14 KATEGORİ`}
                </span>
                <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E]">
                  {isEn ? 'Symptoms & Psychiatry A–Z' : 'Belirtiler & Psikiyatri A–Z'}
                </h2>
                <p className="text-xs sm:text-sm text-[#4E616E] leading-relaxed">
                  {isEn
                    ? 'A searchable, evidence-grounded encyclopedia spanning clinical symptoms, psychopathologic phenomena, neuroscience concepts, CBT/psychodynamic terms, and research literacy.'
                    : 'Günlük hayatta yaşanan belirtilerden psikiyatrik terimlere, nörobilimden araştırma metodolojisi ve halk dili arayışlarına kadar genişletilmiş, kaynaklı başvuru dizini.'}
                </p>
              </div>

              <div className="relative w-full lg:w-72 shrink-0">
                <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#AAB7C4]" />
                <input
                  type="text"
                  value={symptomSearchQuery}
                  onChange={(e) => setSymptomSearchQuery(e.target.value)}
                  placeholder={
                    isEn
                      ? `Search ${allEncyclopediaEntries.length} concepts (e.g. mania, RSD, DMN)...`
                      : `${allEncyclopediaEntries.length} kavramda ara (örn. mani, RSD, DMN)...`
                  }
                  aria-label={isEn ? 'Search symptom or psychiatric concept' : 'Belirti veya psikiyatrik kavram ara'}
                  className="w-full min-h-[40px] pl-8 pr-8 py-2 bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E] placeholder-[#566A77] rounded-xl text-xs focus:outline-none focus:border-[#1B2A41] focus:bg-white transition-colors"
                />
                {symptomSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setSymptomSearchQuery('')}
                    aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
                    className="absolute right-2.5 top-2.5 text-[#566A77] hover:text-[#1B2A41] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* 4 Entry Point Bridges */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={() => handleSelectTab('disorders')}
                className="text-left p-3 rounded-2xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] transition-colors cursor-pointer"
              >
                <div className="text-xs font-semibold text-[#0F1C2E]">
                  {isEn ? '1. Psychiatric Disorders' : '1. Psikiyatrik Hastalıklar'}
                </div>
                <div className="text-[11px] text-[#4E616E] mt-0.5">
                  {isEn ? 'Depression, bipolar, OCD guides →' : 'Depresyon, bipolar, OKB rehberleri →'}
                </div>
              </button>
              <button
                type="button"
                onClick={() => setSymptomTypeFilter(prev => prev === 'symptom' ? 'ALL' : 'symptom')}
                className={`text-left p-3 rounded-2xl border transition-colors cursor-pointer ${
                  symptomTypeFilter === 'symptom'
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border-[#D5DEE7]'
                }`}
              >
                <div className="text-xs font-semibold">{isEn ? '2. Symptoms' : '2. Belirtiler'}</div>
                <div className={`text-[11px] mt-0.5 ${symptomTypeFilter === 'symptom' ? 'text-white/80' : 'text-[#4E616E]'}`}>
                  {isEn ? 'Anhedonia, insomnia, palpitations' : 'Keyif alamama, uykusuzluk, çarpıntı'}
                </div>
              </button>
              <button
                type="button"
                onClick={() => setSymptomTypeFilter(prev => prev === 'terminology' ? 'ALL' : 'terminology')}
                className={`text-left p-3 rounded-2xl border transition-colors cursor-pointer ${
                  symptomTypeFilter === 'terminology'
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border-[#D5DEE7]'
                }`}
              >
                <div className="text-xs font-semibold">{isEn ? '3. Terms & Syndromes' : '3. Terimler & Sendromlar'}</div>
                <div className={`text-[11px] mt-0.5 ${symptomTypeFilter === 'terminology' ? 'text-white/80' : 'text-[#4E616E]'}`}>
                  {isEn ? 'Mania, psychosis, dissociation, Capgras' : 'Mani, psikoz, dissosiyasyon, Capgras'}
                </div>
              </button>
              <button
                type="button"
                onClick={() => setSymptomTypeFilter(prev => prev === 'treatment' ? 'ALL' : 'treatment')}
                className={`text-left p-3 rounded-2xl border transition-colors cursor-pointer ${
                  symptomTypeFilter === 'treatment'
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#0F1C2E] border-[#D5DEE7]'
                }`}
              >
                <div className="text-xs font-semibold">{isEn ? '4. Treatments & Terms' : '4. Tedavi & Klinik Terimler'}</div>
                <div className={`text-[11px] mt-0.5 ${symptomTypeFilter === 'treatment' ? 'text-white/80' : 'text-[#4E616E]'}`}>
                  {isEn ? 'SSRIs, lithium, EMDR, ECT, rTMS' : 'SSRI, lityum, EMDR, EKT, rTMS'}
                </div>
              </button>
            </div>

            {/* Category Filters */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-1">
              <button
                type="button"
                onClick={() => setSymptomCategoryFilter('ALL')}
                className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  symptomCategoryFilter === 'ALL'
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]'
                }`}
              >
                {isEn ? `All Categories (${allEncyclopediaEntries.length})` : `Tüm Kategoriler (${allEncyclopediaEntries.length})`}
              </button>
              {PSYCHIATRY_AZ_CATEGORIES.map((cat) => {
                const count = allEncyclopediaEntries.filter(i => i.category === cat).length;
                const isActive = symptomCategoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSymptomCategoryFilter(cat)}
                    className={`min-h-[34px] px-3 py-1 rounded-xl text-xs font-medium border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      isActive
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                        : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]'
                    }`}
                  >
                    {isEn ? ENGLISH_AZ_CATEGORIES[cat] : cat} ({count})
                  </button>
                );
              })}
            </div>

            {/* A-Z Alphabet Strip */}
            <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-2 border-t border-[#E9EEF3]">
              <span className="text-[11px] font-mono font-semibold tracking-[0.06em] text-[#566A77] mr-1 shrink-0">A–Z</span>
              {activeLetterGroups.map((ltr) => {
                const isAct = symptomLetterFilter === ltr.id;
                return (
                  <button
                    key={ltr.id}
                    type="button"
                    onClick={() => setSymptomLetterFilter(ltr.id)}
                    className={`min-w-[30px] h-[30px] px-1.5 rounded-lg text-xs font-mono tabular-nums font-medium border transition-colors shrink-0 cursor-pointer ${
                      isAct
                        ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                        : 'bg-white hover:bg-[#E9EEF3] text-[#3B4E5C] border-[#D5DEE7]/85'
                    }`}
                  >
                    {ltr.label}
                  </button>
                );
              })}
            </div>

            {/* Results Counter + Reset + Expand Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#566A77]">
              <span className="tabular-nums">
                {isEn ? 'Displayed concepts:' : 'Gösterilen kavram:'}{' '}
                <strong className="text-[#0F1C2E] font-mono tabular-nums">{filteredSymptoms.length}</strong> / <span className="font-mono">{allEncyclopediaEntries.length}</span>
              </span>
              <div className="flex items-center gap-3">
                {filteredSymptoms.length > 60 && !symptomSearchQuery && symptomCategoryFilter === 'ALL' && symptomLetterFilter === 'ALL' && (
                  <button
                    type="button"
                    onClick={() => setShowAllDirectory((prev) => !prev)}
                    className="text-xs font-medium text-[#1B2A41] hover:underline cursor-pointer"
                  >
                    {showAllDirectory
                      ? (isEn ? 'Show Compact Preview' : 'Özet Görünüme Dön')
                      : (isEn ? `Show All ${filteredSymptoms.length} Entries` : `Tüm ${filteredSymptoms.length} Kavramı Listele`)}
                  </button>
                )}
                {(symptomSearchQuery || symptomCategoryFilter !== 'ALL' || symptomTypeFilter !== 'ALL' || symptomLetterFilter !== 'ALL') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSymptomSearchQuery('');
                      setSymptomCategoryFilter('ALL');
                      setSymptomTypeFilter('ALL');
                      setSymptomLetterFilter('ALL');
                    }}
                    className="text-xs font-medium text-[#1B2A41] hover:underline cursor-pointer"
                  >
                    {isEn ? 'Reset All Filters' : 'Tüm Filtreleri Sıfırla'}
                  </button>
                )}
              </div>
            </div>

            {/* Scientific Editorial Index (SEO-crawlable standalone anchors for all 458 concepts) */}
            {filteredSymptoms.length > 0 ? (
              <div className="max-h-[420px] overflow-y-auto pr-2 divide-y divide-[#D5DEE7]">
                {groupedEncyclopediaEntries.map(([letter, entries]) => (
                  <div
                    key={letter}
                    className="py-5 first:pt-1 last:pb-1 flex flex-col md:flex-row md:items-start gap-2.5 md:gap-8"
                  >
                    <div className="md:w-20 shrink-0 flex md:flex-col items-baseline md:items-start justify-between md:justify-start gap-2">
                      <span
                        className="font-serif font-normal text-[48px] sm:text-[56px] md:text-[72px] leading-none tracking-tight text-[#AAB7C4] select-none"
                        aria-label={letter}
                      >
                        {letter}
                      </span>
                      <span className="text-[10.5px] font-mono tabular-nums text-[#566A77]">
                        {entries.length}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0 divide-y divide-[#D5DEE7]">
                      {entries.map((item) => {
                        const isExpandedItem = 'enSlug' in item;
                        const isExpandedDraft = 'isExpandedDraft' in item && item.isExpandedDraft;
                        const isSelected = isExpandedItem
                          ? activeExpandedTerm?.slug === item.slug
                          : !activeExpandedTerm && rawActiveSymptom.slug === item.slug;
                        const displayLabel = isExpandedItem
                          ? (isEn ? item.englishLabel : item.label)
                          : (isEn ? getEnglishSymptomView(item).label : item.label);
                        const categoryLabel = isExpandedItem
                          ? (isEn ? (ENGLISH_AZ_CATEGORIES[item.category] || item.category) : item.category)
                          : (isEn ? getEnglishSymptomView(item).categoryEn : item.category);
                        const href = isExpandedItem
                          ? getRoutePath(
                              'patient',
                              undefined,
                              `${isEn ? 'symptoms' : 'belirtiler'}/${isEn ? item.enSlug : item.slug}`,
                              lang
                            )
                          : getRoutePath(
                              'patient',
                              undefined,
                              `${isEn ? 'symptoms' : 'belirtiler'}/${getSymptomSlug(item, lang)}`,
                              lang
                            );

                        return (
                          <a
                            key={isExpandedItem ? `exp-${item.slug}` : item.slug}
                            href={href}
                            rel={isExpandedDraft ? 'nofollow' : undefined}
                            onClick={(e) => {
                              e.preventDefault();
                              handleSelectSymptom(item);
                            }}
                            className={`group min-h-[42px] py-2.5 px-2.5 -mx-2.5 rounded-lg flex items-center justify-between gap-3 transition-colors ${
                              isSelected
                                ? 'bg-[#1B2A41] text-white'
                                : 'text-[#0F1C2E] hover:bg-[#F7F8F6]'
                            }`}
                          >
                            <span className="min-w-0 flex items-center gap-2">
                              <span className="text-[13px] sm:text-sm font-medium truncate">
                                {displayLabel}
                              </span>
                            </span>

                            <span className="flex items-center gap-2.5 shrink-0">
                              <span
                                className={`hidden sm:inline text-[11px] font-normal truncate max-w-[190px] ${
                                  isSelected ? 'text-white/75' : 'text-[#566A77]'
                                }`}
                              >
                                {categoryLabel}
                              </span>
                              <ChevronRight
                                className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                                  isSelected ? 'text-white/85' : 'text-[#AAB7C4] group-hover:text-[#1B2A41]'
                                }`}
                              />
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 text-center bg-[#F7F8F6] border border-dashed border-[#D5DEE7] rounded-2xl text-xs text-[#4E616E]">
                {isEn
                  ? 'No concepts matched your filter and search query. Reset filters to view the full directory.'
                  : 'Seçili filtre ve arama terimiyle eşleşen kavram bulunamadı. Filtreleri sıfırlayarak tüm dizini görüntüleyebilirsiniz.'}
              </div>
            )}
          </section>

          {/* Selected Psychiatry A-Z Comprehensive Encyclopedia Article */}
          <article className="bg-white border border-[#D5DEE7]/85 rounded-3xl p-6 sm:p-9 space-y-6">
            {activeExpandedTerm?.relatedLabModule && onOpenExperimentalLab && (
              <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#0F1C2E]">
                <span className="font-medium text-[#0F1C2E]">
                  {isEn ? 'Interactive 3D Neurobiology Model Available' : 'İlişkili İnteraktif 3D Nörobiyoloji Simülasyonu'}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenExperimentalLab(mapLabModuleToScene(activeExpandedTerm.relatedLabModule))}
                  className="min-h-[34px] px-3 py-1 bg-[#1B2A41] hover:bg-[#0F1C2E] text-white rounded-xl font-medium inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Box className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Open 3D Lab' : '3D Labı Aç'}</span>
                </button>
              </div>
            )}

            <header className="space-y-3 border-b border-[#E9EEF3] pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#566A77]">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#E9EEF3] text-[#1B2A41] font-medium border border-[#D5DEE7]">
                    {activeExpandedTerm
                      ? (isEn ? (ENGLISH_AZ_CATEGORIES[activeExpandedTerm.category] || activeExpandedTerm.category) : activeExpandedTerm.category)
                      : (isEn ? activeSymptomEn.categoryEn : activeSymptom.category)}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-[#F7F8F6] text-[#4E616E] border border-[#D5DEE7]">
                    {activeExpandedTerm
                      ? (isEn ? ENGLISH_ENTRY_TYPE_LABELS[activeExpandedTerm.entryType] : ENTRY_TYPE_LABELS[activeExpandedTerm.entryType])
                      : (isEn ? activeSymptomEn.entryTypeEn : ENTRY_TYPE_LABELS[activeSymptom.entryType])}
                  </span>
                  {activeExpandedTerm && (
                    <span
                      className={`px-2.5 py-0.5 rounded-lg font-medium border ${
                        SCIENTIFIC_STATUS_LABELS[activeExpandedTerm.clinicalStatus].cls
                      }`}
                    >
                      {isEn
                        ? SCIENTIFIC_STATUS_LABELS[activeExpandedTerm.clinicalStatus].en
                        : SCIENTIFIC_STATUS_LABELS[activeExpandedTerm.clinicalStatus].tr}
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (activeSymptom.targetDisorderKey === 'acil-durumlar') {
                        handleSelectTab('emergencies');
                      } else if (activeSymptom.targetDisorderKey in DISORDERS_PATIENT_DATA) {
                        setActiveTab('disorders');
                        handleSelectDisorder(activeSymptom.targetDisorderKey as DisorderKey);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      } else if (onOpenClinicalDisorder && DISORDERS_DATA.some(d => d.id === activeSymptom.targetDisorderKey)) {
                        onOpenClinicalDisorder(activeSymptom.targetDisorderKey);
                      } else {
                        setActiveTab('disorders');
                        handleSelectDisorder(getInitialDisorderKey(activeSymptom.targetDisorderKey));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#E9EEF3] hover:bg-[#1B2A41] text-[#1B2A41] hover:text-white border border-[#D5DEE7] hover:border-[#1B2A41] text-xs font-medium rounded-xl transition-colors cursor-pointer"
                  >
                    <span>
                      {isEn
                        ? activeSymptom.targetDisorderKey === 'acil-durumlar'
                          ? 'Open Crisis Helplines'
                          : ENGLISH_DISORDER_NAMES[activeSymptom.targetDisorderKey]?.name ||
                            ENGLISH_DISORDER_GUIDES[activeSymptom.targetDisorderKey as DisorderKey]?.name ||
                            'Explore Related Condition Guide'
                        : activeSymptom.targetLabel}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="font-serif font-semibold text-2xl sm:text-[30px] text-[#0F1C2E] leading-tight">
                  {activeExpandedTerm
                    ? (isEn ? activeExpandedTerm.englishLabel : activeExpandedTerm.label)
                    : (isEn ? activeSymptomEn.label : activeSymptom.label)}
                </h3>
                <div className="text-xs sm:text-sm text-[#4E616E] flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-medium text-[#1B2A41]">
                    {isEn ? activeSymptom.englishTerm : activeSymptom.medicalTerm}
                  </span>
                  <span className="text-[#AAB7C4]">·</span>
                  <span className="italic">
                    {isEn ? activeSymptom.medicalTerm : activeSymptom.englishTerm}
                  </span>
                </div>
              </div>

              {activeSymptom.laySynonyms.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] text-[#566A77] mr-1">
                    {isEn ? 'Related terms & expressions:' : 'Halk dilinde / İfadeler:'}
                  </span>
                  {activeSymptom.laySynonyms.map((syn, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] px-2 py-0.5 rounded-md bg-[#F7F8F6] border border-[#D5DEE7] text-[#3B4E5C]"
                    >
                      &ldquo;{syn}&rdquo;
                    </span>
                  ))}
                </div>
              )}
            </header>

            {/* Emergency Warning Box if applicable */}
            {activeSymptom.emergencySigns && activeSymptom.emergencySigns.length > 0 && (
              <div className="bg-[#fdf3f2] border border-[#ebcbc7] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8c2d29]">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>
                      {isEn
                        ? (activeExpandedTerm ? 'Emergency Warning Signs' : activeSymptomEn.emergencyTitle)
                        : 'Acil Uyarı İşaretleri'}
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs sm:text-sm text-[#4a2b2a]">
                    {activeSymptom.emergencySigns.map((em, idx) => (
                      <li key={idx}>• {em}</li>
                    ))}
                  </ul>
                </div>
                <a
                  href={isEn ? 'tel:988' : 'tel:112'}
                  className="min-h-[40px] px-4 py-2 bg-[#8c2d29] hover:bg-[#73221f] text-white text-xs font-medium rounded-xl inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Call 988 / 112' : '112 Acil Ara'}</span>
                </a>
              </div>
            )}

            {/* Plain-language core answer */}
            <div className="bg-[#E9EEF3] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 max-w-[74ch] space-y-3">
              <p className="text-[15px] sm:text-base text-[#0F1C2E] leading-relaxed">
                {activeExpandedTerm
                  ? activeExpandedTerm.shortAnswer
                  : (isEn ? activeSymptomEn.shortAnswer : activeSymptom.shortAnswer)}
              </p>
              {activeExpandedTerm && (
                <div className="pt-3 border-t border-[#D5DEE7] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#2D3E4A]">
                  <div className="p-3 rounded-xl bg-white/80 border border-[#D5DEE7]">
                    <strong className="text-[#1B2A41] block mb-1">
                      {isEn ? 'Clinical Formulation' : 'Klinik Çerçeve'}
                    </strong>
                    <p className="leading-relaxed">{activeExpandedTerm.professionalExplanation}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/80 border border-[#D5DEE7]">
                    <strong className="text-[#1B2A41] block mb-1">
                      {isEn ? 'Mechanisms & Evidence Models' : 'Mekanizma & Kuramsal Model'}
                    </strong>
                    <p className="leading-relaxed">{activeExpandedTerm.mechanismsAndModels}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Grid 1: Signs & Daily Examples vs Clinical Features & Differential Comparison */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
                    {isEn ? activeSymptomEn.keySignsTitle : 'Başlıca İşaretler'}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#2D3E4A]">
                    {activeSymptom.keySigns.map((sign, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#1B2A41] font-bold">•</span>
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {activeSymptom.dailyLifeExamples.length > 0 && (
                  <div className="pt-3 border-t border-[#D5DEE7] space-y-2">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#4E616E]">
                      {isEn ? 'Everyday Clinical Examples' : 'Günlük Yaşamdan Örnekler'}
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[#3B4E5C]">
                      {activeSymptom.dailyLifeExamples.map((ex, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#566A77]">–</span>
                          <span>{ex}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
                    {isEn ? 'Psychopathologic Features' : 'Klinik Özellikler'}
                  </div>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-[#2D3E4A]">
                    {activeSymptom.clinicalFeatures.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[#1B2A41] font-bold">•</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#D5DEE7] space-y-1.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#4E616E]">
                    {isEn ? activeSymptomEn.comparisonTitle : 'Benzer Kavramlarla Farkı'}
                  </div>
                  <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                    {activeSymptom.comparisonWithSimilar}
                  </p>
                </div>
              </div>
            </div>

            {/* Associated Conditions Split Cleanly */}
            <section className="space-y-3 border-t border-[#E9EEF3] pt-5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
                {isEn ? 'Differential Causes & Clinical Context' : 'Olası Nedenler & Klinik Çerçeve'}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-[#F7F8F6] border border-[#D5DEE7] space-y-1.5">
                  <div className="text-xs font-semibold text-[#0F1C2E]">
                    {isEn ? 'Psychiatric Conditions' : 'Psikiyatrik Durumlar'}
                  </div>
                  <ul className="space-y-1 text-xs text-[#2D3E4A]">
                    {activeSymptom.associatedConditions.psychiatric.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-[#F7F8F6] border border-[#D5DEE7] space-y-1.5">
                  <div className="text-xs font-semibold text-[#0F1C2E]">
                    {isEn ? 'Medical, Neurologic & Medication Effects' : 'Tıbbi, Nörolojik & İlaç Etkileri'}
                  </div>
                  <ul className="space-y-1 text-xs text-[#2D3E4A]">
                    {activeSymptom.associatedConditions.medicalNeuroDrug.map((c, i) => (
                      <li key={i}>• {c}</li>
                    ))}
                  </ul>
                </div>

                {activeSymptom.associatedConditions.nonPathological &&
                  activeSymptom.associatedConditions.nonPathological.length > 0 && (
                  <div className="p-4 rounded-2xl bg-[#E9EEF3]/70 border border-[#D5DEE7] space-y-1.5">
                    <div className="text-xs font-semibold text-[#0F1C2E]">
                      {isEn ? 'Non-Pathologic / Situational Responses' : 'Hastalık Dışı / Olağan Tepkiler'}
                    </div>
                    <ul className="space-y-1 text-xs text-[#2D3E4A]">
                      {activeSymptom.associatedConditions.nonPathological.map((c, i) => (
                        <li key={i}>• {c}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>

            {/* Evaluation & When to Seek Help */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-[#D5DEE7] pt-5">
              <div className="p-4 rounded-2xl bg-[#F7F8F6] border border-[#D5DEE7] space-y-1.5">
                <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                  <Stethoscope className="w-3.5 h-3.5 text-[#1B2A41]" />
                  <span>{isEn ? activeSymptomEn.evaluationTitle : 'Hekim Değerlendirmesi Nasıl Yapılır?'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                  {activeSymptom.evaluationProcess}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#E9EEF3] border border-[#D5DEE7] space-y-1.5">
                <div className="text-xs font-semibold text-[#0F1C2E] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#1B2A41]" />
                  <span>{isEn ? activeSymptomEn.seekHelpTitle : 'Ne Zaman Başvurulmalı?'}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#2D3E4A] leading-relaxed">
                  {activeSymptom.whenToSeekHelp}
                </p>
              </div>
            </div>

            {/* Optional FAQs */}
            {activeSymptom.faqs && activeSymptom.faqs.length > 0 && (
              <div className="space-y-2.5 border-t border-[#D5DEE7] pt-5 max-w-[74ch]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#1B2A41]">
                  {isEn ? 'Frequently Asked Questions' : 'Sıkça Sorulan Sorular'}
                </div>
                {activeSymptom.faqs.map((f, idx) => {
                  const isOpen = expandedAzFaqIndex === idx;
                  return (
                    <div key={idx} className="border border-[#D5DEE7] rounded-2xl overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setExpandedAzFaqIndex(isOpen ? null : idx)}
                        className="w-full min-h-[40px] px-4 py-2.5 text-left flex items-center justify-between gap-2 bg-[#F7F8F6] hover:bg-[#E9EEF3] text-xs sm:text-sm font-medium text-[#0F1C2E] cursor-pointer"
                      >
                        <span>{f.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#1B2A41] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#AAB7C4] shrink-0" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-4 py-3 bg-white text-xs sm:text-sm text-[#2D3E4A] leading-relaxed border-t border-[#D5DEE7]">
                          {f.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Related A-Z Slugs */}
            {activeSymptom.relatedSlugs && activeSymptom.relatedSlugs.length > 0 && (
              <div className="border-t border-[#D5DEE7] pt-4 space-y-2">
                <div className="text-[11px] font-medium uppercase tracking-wider text-[#566A77]">
                  {isEn ? 'Related Psychiatry A–Z Concepts' : 'İlişkili Psikiyatri A–Z Kavramları'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeSymptom.relatedSlugs.map((relSlug) => {
                    const relItem = allEncyclopediaEntries.find(
                      s => s.slug === relSlug || ('enSlug' in s && s.enSlug === relSlug)
                    );
                    if (!relItem) return null;
                    const isRelExpItem = 'enSlug' in relItem;
                    const isRelDraft = 'isExpandedDraft' in relItem && relItem.isExpandedDraft;
                    const relLabel = isRelExpItem
                      ? (isEn ? relItem.englishLabel : relItem.label)
                      : (isEn ? getEnglishSymptomView(relItem).label : relItem.label);
                    const href = isRelExpItem
                      ? getRoutePath('patient', undefined, `${isEn ? 'symptoms' : 'belirtiler'}/${isEn ? relItem.enSlug : relItem.slug}`, lang)
                      : getRoutePath('patient', undefined, `${isEn ? 'symptoms' : 'belirtiler'}/${getSymptomSlug(relItem, lang)}`, lang);
                    return (
                      <a
                        key={relSlug}
                        href={href}
                        rel={isRelDraft ? 'nofollow' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleSelectSymptom(relItem);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="px-3 py-1.5 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#1B2A41] transition-colors inline-flex items-center gap-1"
                      >
                        <span>{relLabel}</span>
                        <ChevronRight className="w-3 h-3 text-[#AAB7C4]" />
                      </a>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Primary References */}
            <div className="border-t border-[#D5DEE7] pt-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#566A77]">
              <span>
                <strong className="text-[#0F1C2E]">{isEn ? 'References:' : 'Kaynaklar:'}</strong> {activeSymptom.references.join(' · ')}
              </span>
              <span>
                {isEn
                  ? 'Educational reference only · Formal clinical diagnosis requires physician evaluation.'
                  : 'Bilgilendirme amaçlıdır · Klinik tanı hekim muayenesi ile konur.'}
              </span>
            </div>
          </article>
          </>
          )}
        </main>
      )}

      {/* Section 18 Patient Education & Crisis Limitation Banner */}
      <footer className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-4 text-xs text-[#4E616E] leading-relaxed">
        {isEn ? (
          <>
            <strong className="text-[#0F1C2E]">Medical Education &amp; Emergency Notice:</strong> All guides, symptom summaries, and medication FAQs in this portal are strictly educational; they do not substitute for personal medical diagnosis, treatment, or emergency care. If you experience thoughts of self-harm, acute psychosis, or severe physical symptoms, please call <strong>988 (US/CA), 112 (EU/TR), or 999 (UK)</strong> or visit the nearest emergency department immediately.
          </>
        ) : (
          <>
            <strong className="text-[#0F1C2E]">Bilgilendirme ve Acil Durum Notu:</strong> Bu portalda sunulan hastalık rehberleri, belirti tanımları ve tedavi özetleri genel bilgilendirme amaçlıdır; kişisel tıbbi tanı, tedavi veya acil müdahale yerine geçmez. Kendinize zarar verme düşüncesi, akut psikoz veya şiddetli bedensel belirtiler yaşıyorsanız vakit kaybetmeden <strong>112 Acil Çağrı Merkezi</strong>&apos;ni arayınız veya en yakın acil servise başvurunuz.
          </>
        )}
      </footer>
    </div>
  );
};
