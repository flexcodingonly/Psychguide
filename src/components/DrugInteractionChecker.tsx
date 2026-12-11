import React, { useState, useMemo } from 'react';
import {
  AlertTriangle,
  Info,
  Search,
  Zap,
  RefreshCw,
  Check,
  Sparkles,
  Dna,
  Pill,
  ArrowRight,
  BookOpen,
  ShieldAlert
} from 'lucide-react';
import { ClinicalInteractionCategory } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { normalizeSearchText } from '../utils/searchNormalization';

export interface SubstanceItem {
  id: string;
  name: string;
  genericName: string;
  category: 'ssri_snri' | 'antipsychotic' | 'mood_stabilizer' | 'benzo' | 'medical_otc' | 'lifestyle';
  categoryLabel: string;
  cypRole?: string;
  description: string;
  burdens: {
    serotonergic?: boolean;
    anticholinergic?: boolean;
    cnsSedationRespiratory?: boolean;
    qtc?: boolean;
    seizureLowering?: boolean;
    cypModulator?: 'CYP1A2_inh' | 'CYP1A2_ind' | 'CYP2D6_inh' | 'CYP3A4_inh' | 'CYP3A4_ind' | 'CYP2C19_inh';
    cypSubstrate?: string;
  };
}

export interface InteractionRule {
  substance1: string;
  substance2: string;
  severity: 'contraindicated' | 'high' | 'moderate' | 'mild';
  clinicalCategory: ClinicalInteractionCategory;
  title: string;
  mechanism: string;
  clinicalImpact: string;
  recommendation: string;
  evidenceSource: string;
}

export const SUBSTANCE_DATABASE: SubstanceItem[] = [
  // SSRI / SNRI
  {
    id: 'sertraline',
    name: 'Sertralin',
    genericName: 'Sertralin',
    category: 'ssri_snri',
    categoryLabel: 'SSRI Antidepresan',
    cypRole: 'CYP2B6 / CYP2C19 substratı; yüksek dozda zayıf-orta CYP2D6 inh.',
    description: 'Geniş spektrumlu SSRI.',
    burdens: { serotonergic: true, cypSubstrate: 'CYP2C19' }
  },
  {
    id: 'escitalopram',
    name: 'Essitalopram',
    genericName: 'Essitalopram',
    category: 'ssri_snri',
    categoryLabel: 'SSRI Antidepresan',
    cypRole: 'CYP2C19 & CYP3A4 substratı',
    description: 'Seçici SSRI; doza bağımlı QTc uzaması dikkate alınır.',
    burdens: { serotonergic: true, qtc: true, cypSubstrate: 'CYP2C19' }
  },
  {
    id: 'fluoxetine',
    name: 'Fluoksetin',
    genericName: 'Fluoksetin',
    category: 'ssri_snri',
    categoryLabel: 'SSRI Antidepresan',
    cypRole: 'Güçlü CYP2D6 & orta CYP2C19 inhibitörü',
    description: 'Uzun yarı ömürlü SSRI; enzim inhibisyonu kesim sonrası haftalarca sürer.',
    burdens: { serotonergic: true, cypModulator: 'CYP2D6_inh' }
  },
  {
    id: 'paroxetine',
    name: 'Paroksetin',
    genericName: 'Paroksetin',
    category: 'ssri_snri',
    categoryLabel: 'SSRI Antidepresan',
    cypRole: 'Güçlü CYP2D6 inhibitörü',
    description: 'Antikolinerjik etkisi ve kesilme riski yüksek SSRI.',
    burdens: { serotonergic: true, anticholinergic: true, cypModulator: 'CYP2D6_inh' }
  },
  {
    id: 'fluvoxamine',
    name: 'Fluvoksamin',
    genericName: 'Fluvoksamin',
    category: 'ssri_snri',
    categoryLabel: 'SSRI Antidepresan',
    cypRole: 'Çok güçlü CYP1A2 & CYP2C19 inhibitörü',
    description: 'Klozapin ve olanzapin başta olmak üzere CYP1A2 substratlarını belirgin artırır.',
    burdens: { serotonergic: true, cypModulator: 'CYP1A2_inh' }
  },
  {
    id: 'venlafaxine',
    name: 'Venlafaksin XR',
    genericName: 'Venlafaksin',
    category: 'ssri_snri',
    categoryLabel: 'SNRI Antidepresan',
    cypRole: 'CYP2D6 substratı',
    description: 'Kısa yarı ömürlü SNRI; kesilme belirtisi riski yüksektir.',
    burdens: { serotonergic: true, cypSubstrate: 'CYP2D6' }
  },
  {
    id: 'duloxetine',
    name: 'Duloksetin',
    genericName: 'Duloksetin',
    category: 'ssri_snri',
    categoryLabel: 'SNRI Antidepresan',
    cypRole: 'CYP1A2 & CYP2D6 substratı; orta CYP2D6 inhibitörü',
    description: 'SNRI antidepresan.',
    burdens: { serotonergic: true, cypSubstrate: 'CYP1A2' }
  },

  // Antipsychotics
  {
    id: 'quetiapine',
    name: 'Ketiapin',
    genericName: 'Ketiapin',
    category: 'antipsychotic',
    categoryLabel: 'Atipik Antipsikotik',
    cypRole: 'CYP3A4 ana substratı',
    description: 'Sedatif ve antikolinerjik/metabolik etkileri olan atipik antipsikotik.',
    burdens: { anticholinergic: true, cnsSedationRespiratory: true, qtc: true, seizureLowering: true, cypSubstrate: 'CYP3A4' }
  },
  {
    id: 'olanzapine',
    name: 'Olanzapin',
    genericName: 'Olanzapin',
    category: 'antipsychotic',
    categoryLabel: 'Atipik Antipsikotik',
    cypRole: 'CYP1A2 substratı',
    description: 'Yüksek metabolik ve orta-yüksek antikolinerjik yüklü atipik antipsikotik.',
    burdens: { anticholinergic: true, cnsSedationRespiratory: true, seizureLowering: true, cypSubstrate: 'CYP1A2' }
  },
  {
    id: 'aripiprazole',
    name: 'Aripiprazol',
    genericName: 'Aripiprazol',
    category: 'antipsychotic',
    categoryLabel: 'Atipik Antipsikotik',
    cypRole: 'CYP2D6 & CYP3A4 substratı',
    description: 'D2 parsiyel agonisti.',
    burdens: { cypSubstrate: 'CYP2D6/CYP3A4' }
  },
  {
    id: 'clozapine',
    name: 'Klozapin',
    genericName: 'Klozapin',
    category: 'antipsychotic',
    categoryLabel: 'Atipik Antipsikotik (Tedaviye Dirençli)',
    cypRole: 'CYP1A2 ana substratı',
    description: 'Agranülositoz, miyokardit, GİS hipomotilite ve nöbet riski nedeniyle sıkı izlem gerektirir.',
    burdens: { anticholinergic: true, cnsSedationRespiratory: true, qtc: true, seizureLowering: true, cypSubstrate: 'CYP1A2' }
  },
  {
    id: 'haloperidol',
    name: 'Haloperidol',
    genericName: 'Haloperidol',
    category: 'antipsychotic',
    categoryLabel: 'Tipik Antipsikotik',
    cypRole: 'CYP3A4 & CYP2D6',
    description: 'Yüksek EPS ve QTc uzaması riski.',
    burdens: { qtc: true, seizureLowering: true, cypSubstrate: 'CYP2D6/CYP3A4' }
  },

  // Mood Stabilizers
  {
    id: 'lithium',
    name: 'Lityum',
    genericName: 'Lityum Karbonat',
    category: 'mood_stabilizer',
    categoryLabel: 'Duygudurum Dengeleyici',
    cypRole: 'CYP metabolizması YOK (Renal atılım)',
    description: 'Dar terapötik aralık; hidrasyon ve renal klirens değişimlerine duyarlıdır.',
    burdens: { serotonergic: true }
  },
  {
    id: 'valproate',
    name: 'Valproat',
    genericName: 'Sodyum Valproat',
    category: 'mood_stabilizer',
    categoryLabel: 'Duygudurum Dengeleyici',
    cypRole: 'UGT1A4 & CYP2C9 inhibitörü',
    description: 'Lamotrijin yarı ömrünü uzatır; teratojenik risk nedeniyle sıkı üreme düzenlemelerine tabidir.',
    burdens: { cnsSedationRespiratory: true }
  },
  {
    id: 'lamotrigine',
    name: 'Lamotrijin',
    genericName: 'Lamotrijin',
    category: 'mood_stabilizer',
    categoryLabel: 'Duygudurum Dengeleyici',
    cypRole: 'UGT1A4 glukuronidasyonu',
    description: 'Valproat ve enzim indükleyicilere göre ayrı resmi titrasyon şeması gerektirir.',
    burdens: {}
  },
  {
    id: 'carbamazepine',
    name: 'Karbamazepin',
    genericName: 'Karbamazepin',
    category: 'mood_stabilizer',
    categoryLabel: 'Duygudurum Dengeleyici',
    cypRole: 'Güçlü CYP3A4 / CYP1A2 / UGT indükleyicisi',
    description: 'Oto-indüksiyon ve çok sayıda ilacın düzeyini düşürme riski.',
    burdens: { cypModulator: 'CYP3A4_ind' }
  },

  // Benzodiazepines
  {
    id: 'diazepam',
    name: 'Diazepam',
    genericName: 'Diazepam',
    category: 'benzo',
    categoryLabel: 'Benzodiazepin',
    cypRole: 'CYP2C19 & CYP3A4 substratı',
    description: 'Uzun etkili benzodiazepin; santral sinir sistemi depresanıdır.',
    burdens: { cnsSedationRespiratory: true, cypSubstrate: 'CYP2C19/CYP3A4' }
  },
  {
    id: 'alprazolam',
    name: 'Alprazolam',
    genericName: 'Alprazolam',
    category: 'benzo',
    categoryLabel: 'Benzodiazepin',
    cypRole: 'CYP3A4 substratı',
    description: 'Kısa etkili benzodiazepin.',
    burdens: { cnsSedationRespiratory: true, cypSubstrate: 'CYP3A4' }
  },
  {
    id: 'clonazepam',
    name: 'Klonazepam',
    genericName: 'Klonazepam',
    category: 'benzo',
    categoryLabel: 'Benzodiazepin',
    cypRole: 'CYP3A4 substratı',
    description: 'Uzun-orta etkili benzodiazepin.',
    burdens: { cnsSedationRespiratory: true, cypSubstrate: 'CYP3A4' }
  },

  // Medical & Analgesic
  {
    id: 'nsaid',
    name: 'NSAİİ (İbuprofen / Naproksen / Diklofenak)',
    genericName: 'NSAİİ',
    category: 'medical_otc',
    categoryLabel: 'Analjezik / Antiinflamatuar',
    cypRole: 'Renal prostaglandin inhibisyonu',
    description: 'Lityum klirensini azaltabilir ve SSRI ile GİS kanama riskini artırabilir.',
    burdens: {}
  },
  {
    id: 'tramadol',
    name: 'Tramadol',
    genericName: 'Tramadol',
    category: 'medical_otc',
    categoryLabel: 'Opioid + Serotonerjik Analjezik',
    cypRole: 'CYP2D6 ön-ilaç aktivasyonu',
    description: 'Serotonerjik etki, nöbet eşiği düşüşü ve solunum depresyonu riski.',
    burdens: { serotonergic: true, cnsSedationRespiratory: true, seizureLowering: true, cypSubstrate: 'CYP2D6' }
  },
  {
    id: 'opioid',
    name: 'Opioidler / OUD İlaçları (Morfin, Metadon, Buprenorfin)',
    genericName: 'Opioid Ajanlar',
    category: 'medical_otc',
    categoryLabel: 'Opioid Analjezik / OUD Tedavisi',
    cypRole: 'CYP3A4 / CYP2B6 (Ajana göre değişir)',
    description: 'Solunum depresyonu riski; metadon ayrıca QTc uzaması yapabilir.',
    burdens: { cnsSedationRespiratory: true, qtc: true }
  },
  {
    id: 'tamoxifen',
    name: 'Tamoksifen',
    genericName: 'Tamoksifen',
    category: 'medical_otc',
    categoryLabel: 'Hormonal Onkoloji İlacı (Ön-ilaç)',
    cypRole: 'CYP2D6 ile Endoksifene dönüşür',
    description: 'Güçlü CYP2D6 inhibitörleri aktif metabolit endoksifeni azaltır.',
    burdens: { cypSubstrate: 'CYP2D6' }
  },
  {
    id: 'omeprazole',
    name: 'Omeprazol',
    genericName: 'Omeprazol',
    category: 'medical_otc',
    categoryLabel: 'Proton Pompa İnhibitörü (PPI)',
    cypRole: 'CYP2C19 inhibitörü',
    description: 'Essitalopram ve sitalopram maruziyetini artırabilir.',
    burdens: { cypModulator: 'CYP2C19_inh' }
  },

  // Lifestyle / Herbal
  {
    id: 'grapefruit',
    name: 'Greyfurt / Greyfurt Suyu',
    genericName: 'Greyfurt Furanokumarinleri',
    category: 'lifestyle',
    categoryLabel: 'Besin Etkileşimi',
    cypRole: 'İntestinal CYP3A4 İrreversibl İnhibitörü',
    description: 'İlk geçiş CYP3A4 yıkımını baskılar.',
    burdens: { cypModulator: 'CYP3A4_inh' }
  },
  {
    id: 'alcohol',
    name: 'Alkol (Etanol)',
    genericName: 'Alkol',
    category: 'lifestyle',
    categoryLabel: 'SSS Depresanı',
    cypRole: 'Aditif SSS baskılanması',
    description: 'Solunum depresyonu ve ortostatik düşme riskini artırır.',
    burdens: { cnsSedationRespiratory: true }
  },
  {
    id: 'caffeine',
    name: 'Kafein (Kahve / Enerji İçeceği)',
    genericName: 'Kafein',
    category: 'lifestyle',
    categoryLabel: 'CYP1A2 Substratı & Uyarıcı',
    cypRole: 'CYP1A2 substratı',
    description: 'Klozapin ile yarışabilir ve yüksek tüketim değişimleri lityum düzeyini etkileyebilir.',
    burdens: { cypSubstrate: 'CYP1A2' }
  },
  {
    id: 'smoking',
    name: 'Tütün / Sigara Dumanı',
    genericName: 'Sigara Dumanı (PAH)',
    category: 'lifestyle',
    categoryLabel: 'Güçlü CYP1A2 İndükleyicisi',
    cypRole: 'CYP1A2 indüksiyonu (nikotin değil duman)',
    description: 'Sigara bırakma/başlama durumunda klozapin ve olanzapin düzeyi hızla değişir.',
    burdens: { cypModulator: 'CYP1A2_ind' }
  },
  {
    id: 'st_johns_wort',
    name: 'Sarı Kantaron (St. John\'s Wort)',
    genericName: 'Hypericum perforatum',
    category: 'lifestyle',
    categoryLabel: 'Bitkisel Ürün',
    cypRole: 'Güçlü CYP3A4 / P-gp İndükleyicisi + Serotonerjik',
    description: 'Serotonin toksisitesi ve enzim indüksiyonu riski.',
    burdens: { serotonergic: true, cypModulator: 'CYP3A4_ind' }
  }
];

export const INTERACTION_RULES: InteractionRule[] = [
  {
    substance1: 'lithium',
    substance2: 'nsaid',
    severity: 'high',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Lityum Klirensinde Değişken Azalma ve Toksisite Riski',
    mechanism: 'NSAİİ\'ler renal prostaglandin sentezini inhibe ederek böbrek perfüzyonunu ve lityum atılımını düşürebilir.',
    clinicalImpact: 'Etki ajana, hidrasyona ve yaşa göre değişir; serum lityum yükselerek tremor, ataksi, konfüzyon ve böbrek hasarına yol açabilir.',
    recommendation: 'Otomatik sabit doz azaltımı uygulanmaz. Ağrı için uygun olgularda parasetamol tercih edilir; NSAİİ kullanılacaksa sık serum lityum (TDM) ve renal izlem eşliğinde doz hekimce ayarlanır.',
    evidenceSource: 'DailyMed Lithium PI · Maudsley Guidelines'
  },
  {
    substance1: 'lithium',
    substance2: 'caffeine',
    severity: 'moderate',
    clinicalCategory: 'variable_clinical_significance',
    title: 'Belirgin Kafein Alım Değişimlerinde Lityum Düzeyi Dalgalanması',
    mechanism: 'Yüksek kafein diüretik etkiyle lityum atılımını artırabilir; düzenli yüksek tüketimin aniden kesilmesi lityum düzeyini yükseltebilir.',
    clinicalImpact: 'Stabil alımda çoğu zaman klinik sorun yaratmaz; ani kesilme veya aşırı artışta düzey değişimi izlenebilir.',
    recommendation: 'Günlük kafein alışkanlığının ani şekilde değiştirilmemesi önerilir; büyük değişikliklerde serum lityum kontrol edilebilir.',
    evidenceSource: 'Lithium Clinical Pharmacokinetics · Maudsley'
  },
  {
    substance1: 'clozapine',
    substance2: 'fluvoxamine',
    severity: 'high',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Klozapin + Fluvoksamin: Çok Güçlü CYP1A2 İnhibisyonu',
    mechanism: 'Fluvoksamin klozapinin ana metabolik yolu CYP1A2\'yi güçlü biçimde inhibe ederek plazma düzeyini katlar.',
    clinicalImpact: 'Aşırı sedasyon, nöbet, ortostatik hipotansiyon, ileus ve kardiyotoksisite riski.',
    recommendation: 'Rutin kullanımdan kaçınılması önerilir; zorunlu/uzman gözetimli kullanımda DailyMed uyarınca klozapin dozu genellikle ~1/3\'üne azaltılır ve sık TDM + klinik izlem gerekir.',
    evidenceSource: 'DailyMed Clozapine Prescribing Information · AGNP TDM Consensus'
  },
  {
    substance1: 'clozapine',
    substance2: 'carbamazepine',
    severity: 'contraindicated',
    clinicalCategory: 'official_contraindication',
    title: 'Klozapin + Karbamazepin: Aditif Kemik İliği Supresyonu',
    mechanism: 'Her iki ilaç da agranülositoz/nötropeni riski taşır; ayrıca karbamazepin klozapin düzeyini düşürür.',
    clinicalImpact: 'Agranülositoz ve nötropenik sepsis riski artar.',
    recommendation: 'Birlikte kullanımı KONTRENDİKEDİR. Alternatif duygudurum dengeleyici seçimi (lityum veya valproat) kendi izlem riskleri değerlendirilerek hekimce yapılır.',
    evidenceSource: 'DailyMed Clozapine PI · Maudsley'
  },
  {
    substance1: 'clozapine',
    substance2: 'smoking',
    severity: 'high',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Tütün Dumanı CYP1A2 İndüksiyonu — Sigara Bırakmada Toksisite Riski',
    mechanism: 'Tütün dumanındaki hidrokarbonlar (nikotin değil) CYP1A2\'yi indükler; sigara bırakıldığında indüksiyon günler içinde kaybolur.',
    clinicalImpact: 'Sigara bırakma sonrası klozapin plazma düzeyi belirgin yükselerek nöbet, sedasyon ve toksisiteye yol açabilir.',
    recommendation: 'Sigara bırakma/başlama veya hastane yatışı durumunda erken dönemde serum klozapin düzeyi ölçülmeli ve doz ayarlanmalıdır (nikotin replasmanı CYP1A2\'yi indüklemez).',
    evidenceSource: 'DailyMed Clozapine PI · NHS SPS'
  },
  {
    substance1: 'olanzapine',
    substance2: 'smoking',
    severity: 'moderate',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Sigara Kullanım Değişikliğiyle Olanzapin Düzeyinde Değişkenlik',
    mechanism: 'CYP1A2 indüksiyonu olanzapin klirensini artırır; sigara kesilince plazma düzeyi yükselebilir.',
    clinicalImpact: 'Sigarayı bırakan hastalarda artmış sedasyon ve ortostatik yan etkiler.',
    recommendation: 'Sigara durumu değiştiğinde klinik izlem ve gerekirse doz gözden geçirmesi yapılır.',
    evidenceSource: 'DailyMed Olanzapine PI'
  },
  {
    substance1: 'quetiapine',
    substance2: 'grapefruit',
    severity: 'high',
    clinicalCategory: 'avoid_recommended',
    title: 'Greyfurt ile Ketiapin Maruziyetinde Artış (İntestinal CYP3A4 İnhibisyonu)',
    mechanism: 'Greyfurt furanokumarinleri bağırsak CYP3A4\'ünü inhibe ederek ketiapin biyoyararlanımını artırır.',
    clinicalImpact: 'Aşırı sedasyon, ortostatik hipotansiyon ve QTc riski.',
    recommendation: 'Ketiapin kullanırken greyfurt ve greyfurt suyundan kaçınılmalıdır.',
    evidenceSource: 'DailyMed Quetiapine PI'
  },
  {
    substance1: 'alprazolam',
    substance2: 'grapefruit',
    severity: 'moderate',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Alprazolam Maruziyetinde Artış (CYP3A4 İnhibisyonu)',
    mechanism: 'İntestinal CYP3A4 inhibisyonu alprazolam yarı ömrünü uzatabilir.',
    clinicalImpact: 'Ertesi gün sedasyon, psikomotor yavaşlama ve düşme riski.',
    recommendation: 'Greyfurt ürünlerinden kaçınılması önerilir.',
    evidenceSource: 'BNF · DailyMed Alprazolam PI'
  },
  {
    substance1: 'sertraline',
    substance2: 'tramadol',
    severity: 'high',
    clinicalCategory: 'avoid_recommended',
    title: 'Serotonin Toksisitesi ve Nöbet Eşiği Düşüşü',
    mechanism: 'Tramadolün serotonerjik geri alım inhibisyonu ile SSRI etkisinin birleşmesi.',
    clinicalImpact: 'Serotonin sendromu ve nöbet riskinde artış.',
    recommendation: 'Mümkünse serotonerjik olmayan analjezik seçenekleri tercih edilmelidir.',
    evidenceSource: 'FDA Tramadol PI · Hunter Criteria'
  },
  {
    substance1: 'escitalopram',
    substance2: 'tramadol',
    severity: 'high',
    clinicalCategory: 'avoid_recommended',
    title: 'Serotonin Sendromu ve Nöbet Riski',
    mechanism: 'Çift serotonerjik yüklenme ve tramadol kaynaklı nöbet eşiği düşüşü.',
    clinicalImpact: 'Klonus, ajitasyon, otonom instabilite.',
    recommendation: 'Kombinasyondan kaçınılması önerilir.',
    evidenceSource: 'FDA Tramadol PI'
  },
  {
    substance1: 'fluoxetine',
    substance2: 'tramadol',
    severity: 'high',
    clinicalCategory: 'avoid_recommended',
    title: 'Serotonin Toksisitesi + CYP2D6 İnhibisyonuyla Analjezi Kaybı',
    mechanism: 'Fluoksetin serotonerjik yükü artırırken CYP2D6 blokajı ile tramadolün aktif metaboliti M1\'e dönüşümünü azaltır.',
    clinicalImpact: 'Yetersiz ağrı kontrolü + serotonin sendromu ve nöbet riski.',
    recommendation: 'Birlikte kullanımdan kaçınılmalıdır.',
    evidenceSource: 'CPIC Opioid CYP2D6 Guideline · FDA PI'
  },
  {
    substance1: 'fluoxetine',
    substance2: 'tamoxifen',
    severity: 'high',
    clinicalCategory: 'variable_clinical_significance',
    title: 'CYP2D6 İnhibisyonu: Endoksifen Azalması (Klinik Nüks Verileri Heterojen)',
    mechanism: 'Fluoksetin tamoksifenin aktif metaboliti endoksifene dönüşümünü sağlayan CYP2D6\'yı güçlü biçimde inhibe eder.',
    clinicalImpact: 'Endoksifen plazma düzeyleri belirgin düşer; ancak klinik kanser nüksüne dair çalışmalar arasında farklılıklar mevcuttur.',
    recommendation: 'Önlem olarak tamoksifen alan hastalarda fluoksetin/paroksetin yerine zayıf CYP2D6 inhibitörü antidepresanların değerlendirilmesi tercih edilir.',
    evidenceSource: 'CPIC CYP2D6–Tamoxifen Guideline · FDA Tamoxifen PI'
  },
  {
    substance1: 'paroxetine',
    substance2: 'tamoxifen',
    severity: 'high',
    clinicalCategory: 'variable_clinical_significance',
    title: 'CYP2D6 İnhibisyonu: Endoksifen Azalması (Klinik Nüks Verileri Heterojen)',
    mechanism: 'Paroksetin tamoksifenin aktif metaboliti endoksifen oluşumunu güçlü CYP2D6 blokajı ile azaltır.',
    clinicalImpact: 'Biyokimyasal endoksifen düşüşü kesindir; klinik mortalite/nüks verileri kohortlar arası heterojendir.',
    recommendation: 'Tamoksifen kullanan hastalarda paroksetinden kaçınılıp onkoloji eşgüdümüyle alternatif seçilmesi önerilir.',
    evidenceSource: 'CPIC CYP2D6–Tamoxifen Guideline · FDA PI'
  },
  {
    substance1: 'sertraline',
    substance2: 'st_johns_wort',
    severity: 'contraindicated',
    clinicalCategory: 'avoid_recommended',
    title: 'Sarı Kantaron + SSRI: Serotonin Sendromu Riski',
    mechanism: 'Sarı kantaron (Hypericum) serotonin geri alımını inhibe eder ve SSRI ile toksik serotonerjik yük oluşturur.',
    clinicalImpact: 'Hipertermi, klonus ve otonom instabilite ile serotonin sendromu.',
    recommendation: 'Antidepresan tedavisi sırasında Sarı Kantaron ürünlerinden kesinlikle kaçınılmalıdır.',
    evidenceSource: 'Maudsley · NHS SPS'
  },
  {
    substance1: 'sertraline',
    substance2: 'nsaid',
    severity: 'moderate',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Üst GİS Kanama Riskinde Artış (Bireysel Risk Faktörlerine Bağlı)',
    mechanism: 'SSRI kaynaklı trombosit serotonin azalması ve NSAİİ mukozal hasarı.',
    clinicalImpact: 'Risk özellikle ileri yaşta (>65), ülser öyküsünde veya eşlik eden antikoagülan/steroid varlığında yükselir.',
    recommendation: 'Risk faktörü varsa kısa süreli kullanım, alternatif analjezik veya PPI gastroproteksiyon değerlendirilir.',
    evidenceSource: 'BMJ / Cochrane GİS Kanama Verileri'
  },
  {
    substance1: 'escitalopram',
    substance2: 'nsaid',
    severity: 'moderate',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'GİS Kanama Riskinde Değişken Artış',
    mechanism: 'Trombosit SERT inhibisyonu + NSAİİ COX inhibisyonu.',
    clinicalImpact: 'Yaş ve ek ülser/antikoagülan faktörlerine göre değişen GİS kanama riski.',
    recommendation: 'Yüksek riskli olgularda PPI veya alternatif analjezik değerlendirilir.',
    evidenceSource: 'BNF · Maudsley'
  },
  {
    substance1: 'diazepam',
    substance2: 'opioid',
    severity: 'high',
    clinicalCategory: 'avoid_recommended',
    title: 'Ölümcül Solunum Depresyonu Riski (OUD İlaçları İstisnasıyla)',
    mechanism: 'GABA-A ve mü-opioid reseptörlerinin santral solunum merkezinde sinerjistik baskılanması.',
    clinicalImpact: 'Hipoksi, koma ve ölümcül solunum arresti.',
    recommendation: 'Rutin eşzamanlı kullanımdan kaçınılmalıdır. FDA notu: Metadon/buprenorfin gibi opioid kullanım bozukluğu (OUD) tedavileri yalnızca benzodiazepin varlığı nedeniyle otomatik olarak kesilmemeli veya reddedilmemelidir; yakın izlem ve nalokson eğitimi uygulanır.',
    evidenceSource: 'FDA Boxed Warning & 2017 OUD Medication Safety Communication'
  },
  {
    substance1: 'alprazolam',
    substance2: 'opioid',
    severity: 'high',
    clinicalCategory: 'avoid_recommended',
    title: 'Sinerjistik Solunum Depresyonu (OUD Tedavisi Otomatik Reddedilmez)',
    mechanism: 'Santral solunum dürtüsünün çift yoldan baskılanması.',
    clinicalImpact: 'Ağır sedasyon ve solunum depresyonu riski.',
    recommendation: 'Analjezik opioidlerle birlikte kullanımdan kaçınılır; OUD tedavisinde (metadon/buprenorfin) yarar-zarar dengesi hastaya göre yönetilir.',
    evidenceSource: 'FDA 2017 OUD/BZD Guidance'
  },
  {
    substance1: 'diazepam',
    substance2: 'alcohol',
    severity: 'contraindicated',
    clinicalCategory: 'avoid_recommended',
    title: 'Ağır SSS ve Solunum Depresyonu (Alkol + Benzodiazepin)',
    mechanism: 'Etanol ve benzodiazepinlerin GABA-A reseptöründe aditif/sinerjistik inhibisyonu.',
    clinicalImpact: 'Bilinç kaybı, aspirasyon ve solunum arresti.',
    recommendation: 'Benzodiazepin kullanırken alkol tüketilmemelidir.',
    evidenceSource: 'FDA Benzodiazepine Boxed Warning'
  },
  {
    substance1: 'alprazolam',
    substance2: 'alcohol',
    severity: 'contraindicated',
    clinicalCategory: 'avoid_recommended',
    title: 'Ağır SSS Baskılanması ve Solunum Riski',
    mechanism: 'GABAerjik depresyonun potansiyalizasyonu.',
    clinicalImpact: 'Koma ve solunum yetmezliği.',
    recommendation: 'Birlikte kullanımdan kesinlikle kaçınılmalıdır.',
    evidenceSource: 'FDA Benzodiazepine PI'
  },
  {
    substance1: 'quetiapine',
    substance2: 'alcohol',
    severity: 'high',
    clinicalCategory: 'avoid_recommended',
    title: 'Derin Sedasyon ve Ortostatik Hipotansiyon',
    mechanism: 'SSS depresyonu ve alfa-1 adrenerjik blokaj.',
    clinicalImpact: 'Bayılma, düşme ve yaralanma riski.',
    recommendation: 'Tedavi sürecinde alkolden kaçınılmalıdır.',
    evidenceSource: 'DailyMed Quetiapine PI'
  },
  {
    substance1: 'valproate',
    substance2: 'lamotrigine',
    severity: 'high',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Lamotrijin Düzey Artışı & SJS/TEN Riski — Resmi Titrasyon Zorunlu',
    mechanism: 'Valproat UGT1A4 inhibisyonuyla lamotrijin klirensini belirgin azaltır.',
    clinicalImpact: 'Hızlı veya standart dozda başlanırsa ciddi deri döküntüsü (SJS/TEN) riski artar.',
    recommendation: 'Endikasyona ve eşlik eden diğer ilaçlara özgü resmi lamotrijin+valproat düşük doz titrasyon şemasına uyulmalıdır (genellikle 1–2. hafta gün aşırı 25 mg ile başlanır).',
    evidenceSource: 'DailyMed / KÜB Lamotrigine PI'
  },
  {
    substance1: 'fluoxetine',
    substance2: 'aripiprazole',
    severity: 'moderate',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'CYP2D6 İnhibisyonu: Aripiprazol Maruziyetinde Artış',
    mechanism: 'Fluoksetin CYP2D6 üzerinden aripiprazol klirensini azaltır.',
    clinicalImpact: 'Akatizi, huzursuzluk ve sedasyon artışı.',
    recommendation: 'Aripiprazol ürün bilgisi uyarınca güçlü CYP2D6 inhibitörü eklendiğinde aripiprazol dozu genellikle yarıya azaltılır.',
    evidenceSource: 'DailyMed Aripiprazole PI'
  },
  {
    substance1: 'paroxetine',
    substance2: 'aripiprazole',
    severity: 'moderate',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'Aripiprazol Düzeyinde Artış ve Akatizi Riski',
    mechanism: 'Paroksetin güçlü CYP2D6 inhibitörüdür.',
    clinicalImpact: 'Akatizi ve ekstrapiramidal yan etki artışı.',
    recommendation: 'Ürün bilgisi uyarınca aripiprazol dozunun azaltılması gerekir.',
    evidenceSource: 'DailyMed Aripiprazole PI'
  },
  {
    substance1: 'carbamazepine',
    substance2: 'quetiapine',
    severity: 'high',
    clinicalCategory: 'avoid_recommended',
    title: 'Ketiapin Düzeyinde Belirgin Düşüş (CYP3A4 İndüksiyonu)',
    mechanism: 'Karbamazepin ketiapin metabolizmasını büyük ölçüde hızlandırır.',
    clinicalImpact: 'Antipsikotik veya duygudurum dengeleyici etkinliğin kaybı ve nüks.',
    recommendation: 'Kombine kullanımdan kaçınılması veya yakın klinik/alternatif ajan değerlendirmesi gerekir.',
    evidenceSource: 'DailyMed Quetiapine PI'
  },
  {
    substance1: 'escitalopram',
    substance2: 'omeprazole',
    severity: 'moderate',
    clinicalCategory: 'dose_adjust_monitor',
    title: 'CYP2C19 İnhibisyonu: Essitalopram Düzeyinde Artış & QTc İzlemi',
    mechanism: 'Omeprazol CYP2C19 inhibisyonuyla essitalopram klirensini azaltır.',
    clinicalImpact: 'Yüksek plazma konsantrasyonu ve doza bağlı QTc uzaması riski.',
    recommendation: 'Essitalopram maksimum dozu (yaş/ek riske göre ör. 10 mg/gün) gözden geçirilmeli veya pantoprazol gibi CYP2C19 etkisi düşük PPI seçilmelidir.',
    evidenceSource: 'EMA / DailyMed Escitalopram PI'
  }
];

const EN_SUBSTANCE_FIELDS: Record<
  string,
  { name: string; genericName: string; categoryLabel: string; cypRole?: string; description: string }
> = {
  sertraline: {
    name: 'Sertraline',
    genericName: 'Sertraline',
    categoryLabel: 'SSRI Antidepressant',
    cypRole: 'CYP2B6 / CYP2C19 substrate; weak–moderate CYP2D6 inh. at high doses',
    description: 'Broad-spectrum SSRI.'
  },
  escitalopram: {
    name: 'Escitalopram',
    genericName: 'Escitalopram',
    categoryLabel: 'SSRI Antidepressant',
    cypRole: 'CYP2C19 & CYP3A4 substrate',
    description: 'Selective SSRI; dose-dependent QTc prolongation requires attention.'
  },
  fluoxetine: {
    name: 'Fluoxetine',
    genericName: 'Fluoxetine',
    categoryLabel: 'SSRI Antidepressant',
    cypRole: 'Strong CYP2D6 & moderate CYP2C19 inhibitor',
    description: 'Long half-life SSRI; enzyme inhibition persists for weeks after discontinuation.'
  },
  paroxetine: {
    name: 'Paroxetine',
    genericName: 'Paroxetine',
    categoryLabel: 'SSRI Antidepressant',
    cypRole: 'Strong CYP2D6 inhibitor',
    description: 'SSRI with high anticholinergic burden and discontinuation symptom risk.'
  },
  fluvoxamine: {
    name: 'Fluvoxamine',
    genericName: 'Fluvoxamine',
    categoryLabel: 'SSRI Antidepressant',
    cypRole: 'Very strong CYP1A2 & CYP2C19 inhibitor',
    description: 'Markedly increases CYP1A2 substrates, notably clozapine and olanzapine.'
  },
  venlafaxine: {
    name: 'Venlafaxine XR',
    genericName: 'Venlafaxine',
    categoryLabel: 'SNRI Antidepressant',
    cypRole: 'CYP2D6 substrate',
    description: 'Short half-life SNRI; high discontinuation symptom risk.'
  },
  duloxetine: {
    name: 'Duloxetine',
    genericName: 'Duloxetine',
    categoryLabel: 'SNRI Antidepressant',
    cypRole: 'CYP1A2 & CYP2D6 substrate; moderate CYP2D6 inhibitor',
    description: 'SNRI antidepressant.'
  },
  quetiapine: {
    name: 'Quetiapine',
    genericName: 'Quetiapine',
    categoryLabel: 'Atypical Antipsychotic',
    cypRole: 'Major CYP3A4 substrate',
    description: 'Atypical antipsychotic with sedative, anticholinergic, and metabolic effects.'
  },
  olanzapine: {
    name: 'Olanzapine',
    genericName: 'Olanzapine',
    categoryLabel: 'Atypical Antipsychotic',
    cypRole: 'CYP1A2 substrate',
    description: 'Atypical antipsychotic with high metabolic and moderate–high anticholinergic burden.'
  },
  aripiprazole: {
    name: 'Aripiprazole',
    genericName: 'Aripiprazole',
    categoryLabel: 'Atypical Antipsychotic',
    cypRole: 'CYP2D6 & CYP3A4 substrate',
    description: 'D2 partial agonist.'
  },
  clozapine: {
    name: 'Clozapine',
    genericName: 'Clozapine',
    categoryLabel: 'Atypical Antipsychotic (Treatment-Resistant)',
    cypRole: 'Major CYP1A2 substrate',
    description: 'Requires strict monitoring for agranulocytosis, myocarditis, GI hypomotility, and seizures.'
  },
  haloperidol: {
    name: 'Haloperidol',
    genericName: 'Haloperidol',
    categoryLabel: 'Typical Antipsychotic',
    cypRole: 'CYP3A4 & CYP2D6',
    description: 'High risk of EPS and QTc prolongation.'
  },
  lithium: {
    name: 'Lithium',
    genericName: 'Lithium Carbonate',
    categoryLabel: 'Mood Stabilizer',
    cypRole: 'NO CYP metabolism (Renal excretion)',
    description: 'Narrow therapeutic index; sensitive to hydration and renal clearance changes.'
  },
  valproate: {
    name: 'Valproate',
    genericName: 'Sodium Valproate',
    categoryLabel: 'Mood Stabilizer',
    cypRole: 'UGT1A4 & CYP2C9 inhibitor',
    description: 'Prolongs lamotrigine half-life; subject to strict reproductive safety regulations due to teratogenicity.'
  },
  lamotrigine: {
    name: 'Lamotrigine',
    genericName: 'Lamotrigine',
    categoryLabel: 'Mood Stabilizer',
    cypRole: 'UGT1A4 glucuronidation',
    description: 'Requires separate official titration schedules depending on valproate or enzyme inducer co-use.'
  },
  carbamazepine: {
    name: 'Carbamazepine',
    genericName: 'Carbamazepine',
    categoryLabel: 'Mood Stabilizer',
    cypRole: 'Strong CYP3A4 / CYP1A2 / UGT inducer',
    description: 'Risk of auto-induction and lowering plasma levels of numerous co-medications.'
  },
  diazepam: {
    name: 'Diazepam',
    genericName: 'Diazepam',
    categoryLabel: 'Benzodiazepine',
    cypRole: 'CYP2C19 & CYP3A4 substrate',
    description: 'Long-acting benzodiazepine; central nervous system depressant.'
  },
  alprazolam: {
    name: 'Alprazolam',
    genericName: 'Alprazolam',
    categoryLabel: 'Benzodiazepine',
    cypRole: 'CYP3A4 substrate',
    description: 'Short-acting benzodiazepine.'
  },
  clonazepam: {
    name: 'Clonazepam',
    genericName: 'Clonazepam',
    categoryLabel: 'Benzodiazepine',
    cypRole: 'CYP3A4 substrate',
    description: 'Intermediate-to-long-acting benzodiazepine.'
  },
  nsaid: {
    name: 'NSAID (Ibuprofen / Naproxen / Diclofenac)',
    genericName: 'NSAID',
    categoryLabel: 'Analgesic / Anti-inflammatory',
    cypRole: 'Renal prostaglandin inhibition',
    description: 'May reduce lithium clearance and increase GI bleeding risk with SSRIs.'
  },
  tramadol: {
    name: 'Tramadol',
    genericName: 'Tramadol',
    categoryLabel: 'Opioid + Serotonergic Analgesic',
    cypRole: 'CYP2D6 prodrug activation',
    description: 'Serotonergic activity, lowered seizure threshold, and respiratory depression risk.'
  },
  opioid: {
    name: 'Opioids / OUD Medications (Morphine, Methadone, Buprenorphine)',
    genericName: 'Opioid Agents',
    categoryLabel: 'Opioid Analgesic / OUD Treatment',
    cypRole: 'CYP3A4 / CYP2B6 (Varies by agent)',
    description: 'Respiratory depression risk; methadone may also prolong QTc.'
  },
  tamoxifen: {
    name: 'Tamoxifen',
    genericName: 'Tamoxifen',
    categoryLabel: 'Hormonal Oncology Agent (Prodrug)',
    cypRole: 'Converted to Endoxifen via CYP2D6',
    description: 'Strong CYP2D6 inhibitors reduce formation of the active metabolite endoxifen.'
  },
  omeprazole: {
    name: 'Omeprazole',
    genericName: 'Omeprazole',
    categoryLabel: 'Proton Pump Inhibitor (PPI)',
    cypRole: 'CYP2C19 inhibitor',
    description: 'May increase escitalopram and citalopram exposure.'
  },
  grapefruit: {
    name: 'Grapefruit / Grapefruit Juice',
    genericName: 'Grapefruit Furanocoumarins',
    categoryLabel: 'Food Interaction',
    cypRole: 'Irreversible Intestinal CYP3A4 Inhibitor',
    description: 'Suppresses first-pass intestinal CYP3A4 metabolism.'
  },
  alcohol: {
    name: 'Alcohol (Ethanol)',
    genericName: 'Alcohol',
    categoryLabel: 'CNS Depressant',
    cypRole: 'Additive CNS depression',
    description: 'Increases risk of respiratory depression and orthostatic falls.'
  },
  caffeine: {
    name: 'Caffeine (Coffee / Energy Drinks)',
    genericName: 'Caffeine',
    categoryLabel: 'CYP1A2 Substrate & Stimulant',
    cypRole: 'CYP1A2 substrate',
    description: 'Competes with clozapine; large intake shifts can alter lithium levels.'
  },
  smoking: {
    name: 'Tobacco / Cigarette Smoke',
    genericName: 'Tobacco Smoke (PAHs)',
    categoryLabel: 'Strong CYP1A2 Inducer',
    cypRole: 'CYP1A2 induction (smoke hydrocarbons, not nicotine)',
    description: 'Clozapine and olanzapine levels shift rapidly upon smoking cessation or initiation.'
  },
  st_johns_wort: {
    name: "St. John's Wort",
    genericName: 'Hypericum perforatum',
    categoryLabel: 'Herbal Product',
    cypRole: 'Strong CYP3A4 / P-gp Inducer + Serotonergic',
    description: 'Risk of serotonin toxicity and hepatic/intestinal enzyme induction.'
  }
};

const EN_INTERACTION_FIELDS: Record<
  string,
  { title: string; mechanism: string; clinicalImpact: string; recommendation: string }
> = {
  'lithium|nsaid': {
    title: 'Variable Reduction in Lithium Clearance & Toxicity Risk',
    mechanism: 'NSAIDs inhibit renal prostaglandin synthesis, which can reduce renal perfusion and lithium excretion.',
    clinicalImpact: 'Effect varies by agent, hydration, and age; serum lithium may rise, causing tremor, ataxia, confusion, and renal injury.',
    recommendation: 'Do not apply a fixed automatic dose cut. Acetaminophen/paracetamol is preferred when appropriate for pain; if an NSAID is used, adjust dose under physician guidance with frequent serum lithium (TDM) and renal monitoring.'
  },
  'lithium|caffeine': {
    title: 'Lithium Level Fluctuation With Marked Caffeine Intake Changes',
    mechanism: 'High caffeine intake can increase lithium excretion via diuretic action; abruptly stopping high regular intake can raise serum lithium.',
    clinicalImpact: 'Usually clinically insignificant during stable intake; level shifts may occur with abrupt cessation or sharp increases.',
    recommendation: 'Avoid abrupt changes in daily caffeine habits; check serum lithium if major intake changes occur.'
  },
  'clozapine|fluvoxamine': {
    title: 'Clozapine + Fluvoxamine: Very Strong CYP1A2 Inhibition',
    mechanism: 'Fluvoxamine potently inhibits CYP1A2, the primary metabolic pathway for clozapine, multiplying plasma exposure.',
    clinicalImpact: 'Risk of severe sedation, seizures, orthostatic hypotension, ileus, and cardiotoxicity.',
    recommendation: 'Avoid routine co-administration; if clinically mandatory under specialist supervision, DailyMed advises typically reducing clozapine to ~1/3 of its dose with frequent TDM and clinical monitoring.'
  },
  'clozapine|carbamazepine': {
    title: 'Clozapine + Carbamazepine: Additive Bone Marrow Suppression',
    mechanism: 'Both agents carry agranulocytosis/neutropenia risk; carbamazepine also lowers clozapine plasma levels.',
    clinicalImpact: 'Increased risk of agranulocytosis and neutropenic sepsis.',
    recommendation: 'Co-administration is CONTRAINDICATED. Select an alternative mood stabilizer (lithium or valproate) after evaluating its own monitoring risks.'
  },
  'clozapine|smoking': {
    title: 'Tobacco Smoke CYP1A2 Induction — Toxicity Risk on Smoking Cessation',
    mechanism: 'Polycyclic aromatic hydrocarbons in smoke (not nicotine) induce CYP1A2; induction wears off within days after stopping smoking.',
    clinicalImpact: 'Clozapine levels can rise sharply after smoking cessation, risking seizures, sedation, and toxicity.',
    recommendation: 'Measure serum clozapine early and adjust dose upon smoking cessation, initiation, or hospital admission (nicotine replacement does not induce CYP1A2).'
  },
  'olanzapine|smoking': {
    title: 'Olanzapine Level Variability With Changes in Smoking Status',
    mechanism: 'CYP1A2 induction increases olanzapine clearance; stopping smoking can raise plasma exposure.',
    clinicalImpact: 'Increased sedation and orthostatic side effects in patients who stop smoking.',
    recommendation: 'Monitor clinically and review dose when smoking status changes.'
  },
  'quetiapine|grapefruit': {
    title: 'Increased Quetiapine Exposure With Grapefruit (Intestinal CYP3A4 Inhibition)',
    mechanism: 'Grapefruit furanocoumarins inhibit intestinal CYP3A4, increasing quetiapine oral bioavailability.',
    clinicalImpact: 'Excessive sedation, orthostatic hypotension, and QTc prolongation risk.',
    recommendation: 'Avoid grapefruit and grapefruit juice while taking quetiapine.'
  },
  'alprazolam|grapefruit': {
    title: 'Increased Alprazolam Exposure (CYP3A4 Inhibition)',
    mechanism: 'Intestinal CYP3A4 inhibition can prolong alprazolam elimination half-life.',
    clinicalImpact: 'Next-day sedation, psychomotor slowing, and fall risk.',
    recommendation: 'Avoidance of grapefruit products is recommended.'
  },
  'sertraline|tramadol': {
    title: 'Serotonin Toxicity & Lowered Seizure Threshold',
    mechanism: 'Combined serotonergic reuptake inhibition from tramadol and the SSRI.',
    clinicalImpact: 'Increased risk of serotonin syndrome and seizures.',
    recommendation: 'Prefer non-serotonergic analgesic alternatives whenever possible.'
  },
  'escitalopram|tramadol': {
    title: 'Serotonin Syndrome & Seizure Risk',
    mechanism: 'Dual serotonergic loading plus tramadol-associated reduction in seizure threshold.',
    clinicalImpact: 'Clonus, agitation, and autonomic instability.',
    recommendation: 'Avoidance of this combination is recommended.'
  },
  'fluoxetine|tramadol': {
    title: 'Serotonin Toxicity + Loss of Analgesia via CYP2D6 Inhibition',
    mechanism: 'Fluoxetine increases serotonergic burden while blocking CYP2D6 conversion of tramadol to its active metabolite M1.',
    clinicalImpact: 'Inadequate pain control combined with serotonin syndrome and seizure risk.',
    recommendation: 'Avoid concurrent use.'
  },
  'fluoxetine|tamoxifen': {
    title: 'CYP2D6 Inhibition: Reduced Endoxifen (Heterogeneous Clinical Recurrence Data)',
    mechanism: 'Fluoxetine strongly inhibits CYP2D6, impairing conversion of tamoxifen to its active metabolite endoxifen.',
    clinicalImpact: 'Plasma endoxifen falls significantly; however, clinical cancer recurrence outcomes vary across studies.',
    recommendation: 'As a precaution, prefer antidepressants with weak CYP2D6 inhibition instead of fluoxetine/paroxetine in patients taking tamoxifen.'
  },
  'paroxetine|tamoxifen': {
    title: 'CYP2D6 Inhibition: Reduced Endoxifen (Heterogeneous Clinical Recurrence Data)',
    mechanism: 'Paroxetine reduces endoxifen formation via potent CYP2D6 blockade.',
    clinicalImpact: 'Biochemical endoxifen reduction is established; clinical recurrence/mortality findings vary across cohorts.',
    recommendation: 'Avoid paroxetine in patients on tamoxifen and select an alternative in coordination with oncology.'
  },
  'sertraline|st_johns_wort': {
    title: "St. John's Wort + SSRI: Serotonin Syndrome Risk",
    mechanism: "St. John's Wort (Hypericum) inhibits serotonin reuptake and creates toxic serotonergic excess when combined with an SSRI.",
    clinicalImpact: 'Serotonin syndrome with hyperthermia, clonus, and autonomic instability.',
    recommendation: "Strictly avoid St. John's Wort products during antidepressant therapy."
  },
  'sertraline|nsaid': {
    title: 'Increased Upper GI Bleeding Risk (Dependent on Individual Risk Factors)',
    mechanism: 'SSRI-induced platelet serotonin depletion combined with NSAID mucosal injury.',
    clinicalImpact: 'Risk rises especially in older adults (>65), ulcer history, or concurrent anticoagulant/steroid use.',
    recommendation: 'When risk factors are present, consider short-term use, an alternative analgesic, or PPI gastroprotection.'
  },
  'escitalopram|nsaid': {
    title: 'Variable Increase in GI Bleeding Risk',
    mechanism: 'Platelet SERT inhibition + NSAID COX inhibition.',
    clinicalImpact: 'GI bleeding risk varies with age and concurrent ulcer or anticoagulant risk factors.',
    recommendation: 'Consider PPI gastroprotection or an alternative analgesic in higher-risk patients.'
  },
  'diazepam|opioid': {
    title: 'Fatal Respiratory Depression Risk (With OUD Medication Exception)',
    mechanism: 'Synergistic suppression of central respiratory drive via GABA-A and mu-opioid receptors.',
    clinicalImpact: 'Hypoxia, coma, and fatal respiratory arrest.',
    recommendation: 'Avoid routine concurrent prescribing. FDA note: Opioid use disorder (OUD) medications such as methadone/buprenorphine should NOT be automatically withheld or discontinued solely due to benzodiazepine use; apply close monitoring and naloxone education.'
  },
  'alprazolam|opioid': {
    title: 'Synergistic Respiratory Depression (Do Not Automatically Withhold OUD Care)',
    mechanism: 'Dual inhibition of central respiratory drive.',
    clinicalImpact: 'Risk of profound sedation and respiratory depression.',
    recommendation: 'Avoid co-use with analgesic opioids; manage benefit–risk individually in OUD treatment (methadone/buprenorphine).'
  },
  'diazepam|alcohol': {
    title: 'Severe CNS & Respiratory Depression (Alcohol + Benzodiazepine)',
    mechanism: 'Additive/synergistic GABA-A receptor inhibition by ethanol and benzodiazepines.',
    clinicalImpact: 'Loss of consciousness, aspiration, and respiratory arrest.',
    recommendation: 'Do not consume alcohol while taking benzodiazepines.'
  },
  'alprazolam|alcohol': {
    title: 'Severe CNS Depression & Respiratory Risk',
    mechanism: 'Potentiation of GABAergic depression.',
    clinicalImpact: 'Coma and respiratory failure.',
    recommendation: 'Strictly avoid concurrent use.'
  },
  'quetiapine|alcohol': {
    title: 'Profound Sedation & Orthostatic Hypotension',
    mechanism: 'CNS depression combined with alpha-1 adrenergic blockade.',
    clinicalImpact: 'Syncope, falls, and injury risk.',
    recommendation: 'Avoid alcohol during treatment.'
  },
  'valproate|lamotrigine': {
    title: 'Elevated Lamotrigine Exposure & SJS/TEN Risk — Mandatory Official Titration',
    mechanism: 'Valproate inhibits UGT1A4, markedly reducing lamotrigine clearance.',
    clinicalImpact: 'Rapid or standard-dose initiation raises the risk of serious cutaneous reactions (SJS/TEN).',
    recommendation: 'Strictly follow the official low-dose lamotrigine+valproate titration schedule for the indication and co-medications (typically starting at 25 mg every other day for weeks 1–2).'
  },
  'fluoxetine|aripiprazole': {
    title: 'CYP2D6 Inhibition: Increased Aripiprazole Exposure',
    mechanism: 'Fluoxetine reduces aripiprazole clearance via CYP2D6 inhibition.',
    clinicalImpact: 'Increased akathisia, restlessness, and sedation.',
    recommendation: 'Per aripiprazole labeling, typically reduce aripiprazole dose by half when a strong CYP2D6 inhibitor is added.'
  },
  'paroxetine|aripiprazole': {
    title: 'Elevated Aripiprazole Levels & Akathisia Risk',
    mechanism: 'Paroxetine is a strong CYP2D6 inhibitor.',
    clinicalImpact: 'Increased akathisia and extrapyramidal side effects.',
    recommendation: 'Aripiprazole dose reduction is required per prescribing information.'
  },
  'carbamazepine|quetiapine': {
    title: 'Markedly Reduced Quetiapine Levels (CYP3A4 Induction)',
    mechanism: 'Carbamazepine substantially accelerates quetiapine metabolism.',
    clinicalImpact: 'Loss of antipsychotic or mood-stabilizing efficacy and relapse.',
    recommendation: 'Avoid combination or conduct close clinical evaluation and select an alternative agent.'
  },
  'escitalopram|omeprazole': {
    title: 'CYP2C19 Inhibition: Increased Escitalopram Exposure & QTc Monitoring',
    mechanism: 'Omeprazole reduces escitalopram clearance via CYP2C19 inhibition.',
    clinicalImpact: 'Elevated plasma concentrations and dose-dependent QTc prolongation risk.',
    recommendation: 'Review maximum escitalopram dose (e.g., 10 mg/day depending on age/risk) or choose a PPI with minimal CYP2C19 inhibition such as pantoprazole.'
  }
};

export const DrugInteractionChecker: React.FC = () => {
  const { isEn } = useLanguage();
  const [checkerMode, setCheckerMode] = useState<'simple' | 'multi'>('simple');
  const [simpleDrug1, setSimpleDrug1] = useState<string>('sertraline');
  const [simpleDrug2, setSimpleDrug2] = useState<string>('nsaid');
  const [showPresets, setShowPresets] = useState<boolean>(false);

  const [selectedIds, setSelectedIds] = useState<string[]>(['sertraline', 'nsaid']);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSeverity, setFilterSeverity] = useState<'all' | 'contraindicated' | 'high' | 'moderate'>('all');

  const localizedSubstances = useMemo(() => {
    if (!isEn) return SUBSTANCE_DATABASE;
    return SUBSTANCE_DATABASE.map((s) => {
      const en = EN_SUBSTANCE_FIELDS[s.id];
      return en ? { ...s, ...en } : s;
    });
  }, [isEn]);

  const handleToggleSubstance = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSelectPreset = (preset: string[]) => {
    if (preset.length >= 2) {
      setSimpleDrug1(preset[0]);
      setSimpleDrug2(preset[1]);
    }
    setSelectedIds(preset);
  };

  const activeAnalyzedIds = useMemo(() => {
    if (checkerMode === 'simple') {
      if (!simpleDrug1 || !simpleDrug2 || simpleDrug1 === simpleDrug2) return [];
      return [simpleDrug1, simpleDrug2];
    }
    return selectedIds;
  }, [checkerMode, simpleDrug1, simpleDrug2, selectedIds]);

  const matchedInteractions = useMemo(() => {
    const list: InteractionRule[] = [];
    if (activeAnalyzedIds.length < 2) return list;

    for (let i = 0; i < activeAnalyzedIds.length; i++) {
      for (let j = i + 1; j < activeAnalyzedIds.length; j++) {
        const id1 = activeAnalyzedIds[i];
        const id2 = activeAnalyzedIds[j];
        const match = INTERACTION_RULES.find(
          (rule) =>
            (rule.substance1 === id1 && rule.substance2 === id2) ||
            (rule.substance1 === id2 && rule.substance2 === id1)
        );
        if (match) {
          if (isEn) {
            const key1 = `${match.substance1}|${match.substance2}`;
            const key2 = `${match.substance2}|${match.substance1}`;
            const enRule = EN_INTERACTION_FIELDS[key1] || EN_INTERACTION_FIELDS[key2];
            list.push(enRule ? { ...match, ...enRule } : match);
          } else {
            list.push(match);
          }
        }
      }
    }
    return list;
  }, [activeAnalyzedIds, isEn]);

  // Cumulative polypharmacy burden evaluation
  const cumulativeLoad = useMemo(() => {
    const items = activeAnalyzedIds
      .map((id) => localizedSubstances.find((s) => s.id === id))
      .filter((x): x is SubstanceItem => Boolean(x));

    const serotonergic = items.filter((i) => i.burdens.serotonergic).map((i) => i.genericName);
    const anticholinergic = items.filter((i) => i.burdens.anticholinergic).map((i) => i.genericName);
    const cnsSedation = items.filter((i) => i.burdens.cnsSedationRespiratory).map((i) => i.genericName);
    const qtc = items.filter((i) => i.burdens.qtc).map((i) => i.genericName);
    const seizure = items.filter((i) => i.burdens.seizureLowering).map((i) => i.genericName);

    const warnings: { label: string; drugs: string[]; note: string }[] = [];
    if (serotonergic.length >= 2) {
      warnings.push({
        label: isEn ? 'Cumulative Serotonergic Burden' : 'Kümülatif Serotonerjik Yük',
        drugs: serotonergic,
        note: isEn
          ? 'Multiple serotonergic agents are co-administered; monitor for clonus, diaphoresis, hyperthermia, and agitation.'
          : 'Birden fazla serotonerjik ajan birlikte kullanılmaktadır; klonus, terleme, hipertermi ve ajitasyon açısından izlenmelidir.'
      });
    }
    if (anticholinergic.length >= 2) {
      warnings.push({
        label: isEn ? 'Cumulative Anticholinergic Burden' : 'Kümülatif Antikolinerjik Yük',
        drugs: anticholinergic,
        note: isEn
          ? 'Increases risk of confusion, delirium (especially in older adults), constipation/ileus, urinary retention, and dry mouth.'
          : 'Konfüzyon, deliryum (özellikle yaşlılarda), kabızlık/ileus, idrar retansiyonu ve ağız kuruluğu riski artar.'
      });
    }
    if (cnsSedation.length >= 2) {
      warnings.push({
        label: isEn ? 'Cumulative CNS Sedation & Respiratory Depression Risk' : 'Kümülatif SSS Sedasyonu & Solunum Depresyonu Riski',
        drugs: cnsSedation,
        note: isEn
          ? 'Requires caution for additive sedation, falls, cognitive impairment, and respiratory depression.'
          : 'Aditif sedasyon, düşme, kognitif baskılanma ve solunum depresyonu açısından dikkat gerektirir.'
      });
    }
    if (qtc.length >= 2) {
      warnings.push({
        label: isEn ? 'Cumulative QTc Prolongation Risk' : 'Kümülatif QTc Uzaması Riski',
        drugs: qtc,
        note: isEn
          ? 'Multiple agents affecting cardiac repolarization; baseline/serial ECG and electrolyte (K+, Mg2+) monitoring are advised.'
          : 'Birden fazla repolarizasyon etkileyen ajan; bazal/seri EKG ve elektrolit (K+, Mg2+) takibi önerilir.'
      });
    }
    if (seizure.length >= 2) {
      warnings.push({
        label: isEn ? 'Cumulative Seizure Threshold Reduction' : 'Kümülatif Nöbet Eşiği Düşüşü',
        drugs: seizure,
        note: isEn
          ? 'Multiple agents that lower the seizure threshold are combined; caution is especially required at higher doses.'
          : 'Birden fazla nöbet eşiğini etkileyen ajan bir arada; özellikle yüksek dozlarda dikkat gerektirir.'
      });
    }
    return warnings;
  }, [activeAnalyzedIds, localizedSubstances, isEn]);

  const filteredInteractions = useMemo(() => {
    if (filterSeverity === 'all') return matchedInteractions;
    return matchedInteractions.filter((r) => r.severity === filterSeverity);
  }, [matchedInteractions, filterSeverity]);

  const filteredSubstances = useMemo(() => {
    const q = normalizeSearchText(searchQuery);
    if (!q) return localizedSubstances;
    return localizedSubstances.filter((s) => {
      const tr = SUBSTANCE_DATABASE.find((orig) => orig.id === s.id);
      const en = EN_SUBSTANCE_FIELDS[s.id];
      return (
        normalizeSearchText(s.name).includes(q) ||
        normalizeSearchText(s.genericName).includes(q) ||
        normalizeSearchText(s.categoryLabel).includes(q) ||
        (s.cypRole && normalizeSearchText(s.cypRole).includes(q)) ||
        (tr && (normalizeSearchText(tr.name).includes(q) || normalizeSearchText(tr.categoryLabel).includes(q))) ||
        (en && (normalizeSearchText(en.name).includes(q) || normalizeSearchText(en.categoryLabel).includes(q)))
      );
    });
  }, [searchQuery, localizedSubstances]);

  const getCategoryBadge = (cat: ClinicalInteractionCategory) => {
    switch (cat) {
      case 'official_contraindication':
        return {
          bg: 'bg-[#fdf3f2] border-[#ebcbc8] text-[#8c2d29]',
          dot: 'bg-[#8c2d29]',
          label: isEn ? 'OFFICIAL CONTRAINDICATION' : 'RESMİ KONTRENDİKASYON',
          desc: isEn
            ? 'Combination prohibited or contraindicated in official prescribing information.'
            : 'Ürün bilgisinde birlikte kullanımı yasaklanan / kontrendike kombinasyon.'
        };
      case 'avoid_recommended':
        return {
          bg: 'bg-[#fdf3f2] border-[#ebcbc8] text-[#8c2d29]',
          dot: 'bg-[#8c2d29]',
          label: isEn ? 'AVOID COMBINATION RECOMMENDED' : 'BİRLİKTE KULLANIMDAN KAÇINILMASI ÖNERİLEN',
          desc: isEn
            ? 'Routine co-administration should be avoided due to high toxicity or organ/respiratory risk.'
            : 'Yüksek toksisite veya organ/solunum riski nedeniyle rutin birlikte kullanımdan kaçınılmalıdır.'
        };
      case 'dose_adjust_monitor':
        return {
          bg: 'bg-[#f6ecd6] border-[#e6d5ad] text-[#724e10]',
          dot: 'bg-[#724e10]',
          label: isEn ? 'DOSE ADJUSTMENT & CLOSE MONITORING' : 'DOZ DÜZENLEMESİ VE YAKIN İZLEM GEREKTİREN',
          desc: isEn
            ? 'If clinically required, manage with TDM, ECG, lab work, or individualized dose adjustment.'
            : 'Klinik gereklilikte TDM, EKG, laboratuvar veya bireyselleştirilmiş doz ayarı ile izlenir.'
        };
      case 'variable_clinical_significance':
        return {
          bg: 'bg-[#E9EEF3] border-[#D5DEE7] text-[#1B2A41]',
          dot: 'bg-[#1B2A41]',
          label: isEn ? 'VARIABLE CLINICAL SIGNIFICANCE' : 'KLİNİK ÖNEMİ DEĞİŞKEN ETKİLEŞİM',
          desc: isEn
            ? 'Biochemical interaction or observational risk may vary across individual patients.'
            : 'Biyokimyasal etkileşim veya gözlemsel risk hastadan hastaya değişebilir.'
        };
      case 'theoretical_limited':
        return {
          bg: 'bg-[#F7F8F6] border-[#D5DEE7] text-[#3B4E5C]',
          dot: 'bg-[#566A77]',
          label: isEn ? 'THEORETICAL / LIMITED EVIDENCE' : 'TEORİK / SINIRLI KANITLI ETKİLEŞİM',
          desc: isEn
            ? 'Mechanistic plausibility exists, though definitive clinical evidence is limited.'
            : 'Mekanistik olasılık mevcut ancak kesin klinik kanıt sınırlıdır.'
        };
      default:
        return {
          bg: 'bg-[#f6ecd6] border-[#e6d5ad] text-[#724e10]',
          dot: 'bg-[#724e10]',
          label: isEn ? 'NO RECORD IN DATABASE' : 'VERİ BULUNMAMASI',
          desc: isEn
            ? 'Absence of a record in this database does not imply safety.'
            : 'Bu veri tabanında kayıt bulunmaması güvenli olduğu anlamına gelmez.'
        };
    }
  };

  const PRESETS = [
    { label: isEn ? 'Lithium + NSAID (Monitor)' : 'Lityum + NSAİİ (İzlem)', ids: ['lithium', 'nsaid'], severity: 'high' },
    { label: isEn ? 'Clozapine + Fluvoxamine (CYP1A2)' : 'Klozapin + Fluvoksamin (CYP1A2)', ids: ['clozapine', 'fluvoxamine'], severity: 'high' },
    { label: isEn ? 'Clozapine + Smoking Cessation' : 'Klozapin + Sigara Bırakma', ids: ['clozapine', 'smoking'], severity: 'high' },
    { label: isEn ? 'Valproate + Lamotrigine (SJS)' : 'Valproat + Lamotrijin (SJS)', ids: ['valproate', 'lamotrigine'], severity: 'high' },
    { label: isEn ? 'Benzodiazepine + Opioid (FDA)' : 'Benzodiazepin + Opioid (FDA)', ids: ['diazepam', 'opioid'], severity: 'high' },
    { label: isEn ? 'Fluoxetine + Tamoxifen' : 'Fluoksetin + Tamoksifen', ids: ['fluoxetine', 'tamoxifen'], severity: 'high' },
    { label: isEn ? 'Quetiapine + Grapefruit' : 'Ketiapin + Greyfurt', ids: ['quetiapine', 'grapefruit'], severity: 'high' },
    { label: isEn ? "SSRI + St. John's Wort" : 'SSRI + Sarı Kantaron', ids: ['sertraline', 'st_johns_wort'], severity: 'contraindicated' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-[#E9EEF3] border border-[#D5DEE7] p-5 rounded-2xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#1B2A41]">
              <Zap className="w-4 h-4 text-[#1B2A41]" />
              <span>{isEn ? 'Clinical Tool · Interaction & Cumulative Burden Analysis' : 'Klinik Araç · Etkileşim & Kümülatif Yük Analizi'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#0F1C2E] mt-1 font-serif">
              {isEn ? 'Psychotropic Drug & Substance Interaction Radar' : 'Psikotrop İlaç & Madde Etkileşim Radarı'}
            </h2>
            <p className="text-xs sm:text-sm text-[#3B4E5C] mt-1 max-w-3xl leading-relaxed">
              {isEn
                ? 'Evaluates official contraindications, combinations to avoid, pairs requiring dose/TDM monitoring, and cumulative polypharmacy burdens.'
                : 'Resmi kontrendikasyonları, kaçınılması gereken kombinasyonları, doz/TDM izlemi gerektiren çiftleri ve kümülatif polifarmasi yüklerini inceler.'}
            </p>
          </div>

          <div className="flex items-center bg-[#F7F8F6] p-1 rounded-xl shrink-0 self-start md:self-auto border border-[#D5DEE7]">
            <button
              type="button"
              onClick={() => setCheckerMode('simple')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-colors ${
                checkerMode === 'simple' ? 'bg-[#1B2A41] text-white' : 'text-[#566A77] hover:text-[#1B2A41]'
              }`}
            >
              {isEn ? 'Pairwise Comparison' : 'İkili Karşılaştırma'}
            </button>
            <button
              type="button"
              onClick={() => setCheckerMode('multi')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-colors ${
                checkerMode === 'multi' ? 'bg-[#1B2A41] text-white' : 'text-[#566A77] hover:text-[#1B2A41]'
              }`}
            >
              {isEn ? 'Multi-Drug Matrix' : 'Çoklu Matris'}
            </button>
          </div>
        </div>

        <div className="pt-2 border-t border-[#D5DEE7]">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setShowPresets((prev) => !prev)}
              className="text-xs font-semibold text-[#1B2A41] hover:text-[#0F1C2E] flex items-center gap-1.5 cursor-pointer py-1"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#1B2A41]" />
              <span>{isEn ? `Example Clinical Scenarios (${PRESETS.length})` : `Örnek Klinik Senaryolar (${PRESETS.length})`}</span>
              <span className="text-[10px] font-mono text-[#566A77] ml-1">
                {showPresets ? (isEn ? '[Hide]' : '[Gizle]') : isEn ? '[Expand]' : '[Genişlet]'}
              </span>
            </button>

            {checkerMode === 'multi' && selectedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="flex items-center gap-1 text-[11px] font-medium text-[#566A77] hover:text-[#1B2A41] cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>{isEn ? `Reset Selections (${selectedIds.length})` : `Seçimleri Sıfırla (${selectedIds.length})`}</span>
              </button>
            )}
          </div>

          {showPresets && (
            <div className="flex flex-wrap gap-1.5 pt-3">
              {PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectPreset(p.ids)}
                  className="px-2.5 py-1 text-[11px] font-medium rounded-lg border bg-white text-[#0F1C2E] border-[#D5DEE7] hover:border-[#1B2A41] cursor-pointer"
                >
                  {p.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Section 18 Mandatory Database Disclaimer */}
      <div className="p-3.5 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl flex items-start gap-2.5 text-xs text-[#724e10]">
        <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#724e10]" />
        <p className="leading-relaxed">
          {isEn
            ? 'The absence of an interaction record in this database does not mean no interaction exists or that a combination is safe. All polypharmacy regimens must be verified against full prescribing information (SmPC/DailyMed) and comprehensive clinical interaction databases.'
            : 'Veri tabanında bir etkileşim kaydı bulunmaması, etkileşim olmadığı veya kombinasyonun güvenli olduğu anlamına gelmez. Tüm çoklu ilaç rejimleri kapsamlı ürün bilgisi (KÜB/DailyMed) ve klinik veri tabanlarıyla doğrulanmalıdır.'}
        </p>
      </div>

      {/* Mode 1: Simple */}
      {checkerMode === 'simple' && (
        <div className="bg-white border border-[#D5DEE7] p-5 rounded-2xl space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <div className="lg:col-span-2 space-y-1">
              <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-[#566A77]">
                {isEn ? '1st Substance / Medication' : '1. Madde / İlaç'}
              </label>
              <select
                value={simpleDrug1}
                onChange={(e) => setSimpleDrug1(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-xs font-semibold text-[#0F1C2E]"
              >
                {localizedSubstances.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.categoryLabel})
                  </option>
                ))}
              </select>
            </div>
            <div className="hidden lg:flex items-center justify-center pb-2.5 text-[#566A77]">
              <ArrowRight className="w-5 h-5" />
            </div>
            <div className="lg:col-span-2 space-y-1">
              <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-[#566A77]">
                {isEn ? '2nd Substance / Medication / Food' : '2. Madde / İlaç / Besin'}
              </label>
              <select
                value={simpleDrug2}
                onChange={(e) => setSimpleDrug2(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-xs font-semibold text-[#0F1C2E]"
              >
                {localizedSubstances.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.categoryLabel})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {simpleDrug1 === simpleDrug2 && (
            <div className="p-3 bg-[#F7F8F6] border border-[#D5DEE7] text-[#3B4E5C] rounded-xl text-xs flex items-center gap-2">
              <Info className="w-4 h-4 text-[#1B2A41]" />
              <span>{isEn ? 'Select two different substances to compare.' : 'Karşılaştırmak için iki farklı madde seçiniz.'}</span>
            </div>
          )}
        </div>
      )}

      {/* Mode 2: Multi */}
      {checkerMode === 'multi' && (
        <div className="bg-white border border-[#D5DEE7] p-4 sm:p-5 rounded-2xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#D5DEE7] pb-3">
            <h3 className="text-sm font-semibold text-[#0F1C2E] flex items-center gap-1.5 font-serif">
              <Pill className="w-4 h-4 text-[#1B2A41]" />
              <span>{isEn ? `Multi-Substance Pool (${selectedIds.length} selected)` : `Çoklu Madde Havuzu (${selectedIds.length} seçildi)`}</span>
            </h3>
            <span className="text-[11px] font-mono text-[#566A77]">{isEn ? 'Min. 2 selections required' : 'Min. 2 seçim gereklidir'}</span>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#566A77]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isEn ? 'Search medication or active substance...' : 'İlaç veya etken madde ara...'}
              className="w-full pl-9 pr-3 py-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-xs text-[#0F1C2E]"
            />
          </div>

          <div className="max-h-72 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pr-1 text-xs">
            {filteredSubstances.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => handleToggleSubstance(item.id)}
                  className={`p-2.5 rounded-xl border transition-colors cursor-pointer flex items-start justify-between gap-2 select-none ${
                    isSelected
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-white border-[#D5DEE7] hover:bg-[#E9EEF3] text-[#0F1C2E]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="font-bold text-xs truncate">{item.name}</div>
                    <div className={`text-[10px] font-mono mt-0.5 truncate ${isSelected ? 'text-white/80' : 'text-[#566A77]'}`}>
                      {item.cypRole || item.categoryLabel}
                    </div>
                  </div>
                  <div className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${isSelected ? 'bg-white border-white text-[#1B2A41]' : 'border-[#D5DEE7] bg-[#F7F8F6]'}`}>
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Cumulative Load Alerts */}
      {cumulativeLoad.length > 0 && (
        <div className="bg-white border border-[#D5DEE7] p-4 rounded-2xl space-y-2.5">
          <div className="text-xs font-bold font-mono uppercase text-[#1B2A41]">
            {isEn ? 'Cumulative Pharmacodynamic Burden Assessment' : 'Kümülatif Farmakodinamik Yük Değerlendirmesi'}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            {cumulativeLoad.map((w, idx) => (
              <div key={idx} className="p-3 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl text-[#724e10] space-y-1">
                <div className="font-bold">{w.label}: {w.drugs.join(' + ')}</div>
                <p className="text-[11px] leading-relaxed">{w.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Results Header */}
      <div className="space-y-4">
        <div className="bg-white border border-[#D5DEE7] p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-[#0F1C2E] flex items-center gap-2 font-serif">
              <AlertTriangle className="w-4 h-4 text-[#724e10]" />
              <span>
                {isEn
                  ? `Interaction Analysis (${matchedInteractions.length} Recorded Pair Interactions)`
                  : `Etkileşim Analizi (${matchedInteractions.length} Kayıtlı Çift Etkileşimi)`}
              </span>
            </h3>
            <p className="text-xs text-[#566A77] mt-0.5">
              {isEn
                ? `Summary database check for ${activeAnalyzedIds.length} selected agents`
                : `İncelenen ${activeAnalyzedIds.length} ajan için özet veri tabanı kontrolü`}
            </p>
          </div>

          {matchedInteractions.length > 0 && (
            <div className="flex items-center gap-1 bg-[#F7F8F6] p-1 rounded-xl text-xs font-semibold shrink-0 border border-[#D5DEE7]">
              {(['all', 'contraindicated', 'high', 'moderate'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilterSeverity(f)}
                  className={`px-2.5 py-1 rounded-lg cursor-pointer ${
                    filterSeverity === f ? 'bg-[#1B2A41] text-white font-bold' : 'text-[#566A77] hover:text-[#1B2A41]'
                  }`}
                >
                  {isEn
                    ? f === 'all'
                      ? 'All'
                      : f === 'contraindicated'
                      ? 'Contraindicated'
                      : f === 'high'
                      ? 'High'
                      : 'Moderate'
                    : f === 'all'
                    ? 'Tümü'
                    : f === 'contraindicated'
                    ? 'Kontrendike'
                    : f === 'high'
                    ? 'Yüksek'
                    : 'Orta'}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* NO DATA STATE — NEVER output "Safe / No Interaction" */}
        {activeAnalyzedIds.length >= 2 && matchedInteractions.length === 0 && (
          <div className="bg-[#f6ecd6] border border-[#e6d5ad] p-6 rounded-2xl space-y-2 text-[#724e10]">
            <div className="flex items-center gap-2 font-semibold text-sm font-serif">
              <Info className="w-5 h-5 shrink-0" />
              <span>
                {isEn
                  ? 'No Data Found — No Recorded Match for This Selection'
                  : 'Veri Bulunmaması — Bu Seçim İçin Kayıtlı Eşleşme Yok'}
              </span>
            </div>
            <p className="text-xs leading-relaxed">
              {isEn
                ? 'The absence of an interaction record in this database does not mean no interaction exists or that the combination is safe. Potential CYP, P-gp, QTc, renal, or pharmacodynamic interactions among the selected agents must be verified through comprehensive external databases (Medscape, DailyMed, CredibleMeds, TİTCK SmPC).'
                : 'Veri tabanında bir etkileşim kaydı bulunmaması, etkileşim olmadığı veya kombinasyonun güvenli olduğu anlamına gelmez. Seçili maddeler arasındaki olası CYP, P-gp, QTc, renal veya farmakodinamik etkileşimler kapsamlı dış veri tabanları (Medscape, DailyMed, CredibleMeds, TİTCK KÜB) üzerinden doğrulanmalıdır.'}
            </p>
          </div>
        )}

        <div className="space-y-4">
          {filteredInteractions.map((item, idx) => {
            const badge = getCategoryBadge(item.clinicalCategory);
            const sub1 = localizedSubstances.find((s) => s.id === item.substance1);
            const sub2 = localizedSubstances.find((s) => s.id === item.substance2);

            return (
              <div key={idx} className="bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden">
                <div className={`px-4 sm:px-5 py-3 border-b flex flex-wrap items-center justify-between gap-2.5 ${badge.bg}`}>
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${badge.dot}`} />
                    <span className="text-xs font-mono font-bold tracking-tight">{badge.label}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold font-mono">
                    <span className="px-2 py-0.5 bg-white/90 text-[#0F1C2E] rounded-md border border-black/10">
                      {sub1?.genericName || item.substance1}
                    </span>
                    <span className="opacity-60 font-normal">+</span>
                    <span className="px-2 py-0.5 bg-white/90 text-[#0F1C2E] rounded-md border border-black/10">
                      {sub2?.genericName || item.substance2}
                    </span>
                  </div>
                </div>

                <div className="p-4 sm:p-5 space-y-4 text-xs">
                  <div>
                    <h4 className="text-base font-semibold text-[#0F1C2E] font-serif">{item.title}</h4>
                    <p className="text-xs text-[#566A77] mt-0.5">{badge.desc}</p>
                  </div>

                  <div className="p-3 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#1B2A41] font-mono uppercase">
                      <Dna className="w-3.5 h-3.5" />
                      <span>{isEn ? 'Mechanism:' : 'Mekanizma:'}</span>
                    </div>
                    <p className="text-[#0F1C2E] leading-relaxed">{item.mechanism}</p>
                  </div>

                  <div className="p-3 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#724e10] font-mono uppercase">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>{isEn ? 'Clinical Risk:' : 'Klinik Risk:'}</span>
                    </div>
                    <p className="text-[#724e10] leading-relaxed">{item.clinicalImpact}</p>
                  </div>

                  <div className="p-3.5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#1B2A41] font-mono uppercase">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{isEn ? 'Clinical Management:' : 'Klinik Yönetim:'}</span>
                    </div>
                    <p className="text-[#0F1C2E] leading-relaxed">{item.recommendation}</p>
                  </div>

                  <div className="pt-2 border-t border-[#D5DEE7] flex items-center gap-1.5 text-[11px] text-[#566A77] font-mono">
                    <BookOpen className="w-3.5 h-3.5 text-[#1B2A41]" />
                    <span>{isEn ? `Source: ${item.evidenceSource}` : `Kaynak: ${item.evidenceSource}`}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
