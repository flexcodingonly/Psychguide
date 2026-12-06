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

export const DrugInteractionChecker: React.FC = () => {
  const [checkerMode, setCheckerMode] = useState<'simple' | 'multi'>('simple');
  const [simpleDrug1, setSimpleDrug1] = useState<string>('sertraline');
  const [simpleDrug2, setSimpleDrug2] = useState<string>('nsaid');
  const [showPresets, setShowPresets] = useState<boolean>(false);

  const [selectedIds, setSelectedIds] = useState<string[]>(['sertraline', 'nsaid']);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSeverity, setFilterSeverity] = useState<'all' | 'contraindicated' | 'high' | 'moderate'>('all');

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
        if (match) list.push(match);
      }
    }
    return list;
  }, [activeAnalyzedIds]);

  // Cumulative polypharmacy burden evaluation
  const cumulativeLoad = useMemo(() => {
    const items = activeAnalyzedIds
      .map((id) => SUBSTANCE_DATABASE.find((s) => s.id === id))
      .filter((x): x is SubstanceItem => Boolean(x));

    const serotonergic = items.filter((i) => i.burdens.serotonergic).map((i) => i.genericName);
    const anticholinergic = items.filter((i) => i.burdens.anticholinergic).map((i) => i.genericName);
    const cnsSedation = items.filter((i) => i.burdens.cnsSedationRespiratory).map((i) => i.genericName);
    const qtc = items.filter((i) => i.burdens.qtc).map((i) => i.genericName);
    const seizure = items.filter((i) => i.burdens.seizureLowering).map((i) => i.genericName);

    const warnings: { label: string; drugs: string[]; note: string }[] = [];
    if (serotonergic.length >= 2) {
      warnings.push({
        label: 'Kümülatif Serotonerjik Yük',
        drugs: serotonergic,
        note: 'Birden fazla serotonerjik ajan birlikte kullanılmaktadır; klonus, terleme, hipertermi ve ajitasyon açısından izlenmelidir.'
      });
    }
    if (anticholinergic.length >= 2) {
      warnings.push({
        label: 'Kümülatif Antikolinerjik Yük',
        drugs: anticholinergic,
        note: 'Konfüzyon, deliryum (özellikle yaşlılarda), kabızlık/ileus, idrar retansiyonu ve ağız kuruluğu riski artar.'
      });
    }
    if (cnsSedation.length >= 2) {
      warnings.push({
        label: 'Kümülatif SSS Sedasyonu & Solunum Depresyonu Riski',
        drugs: cnsSedation,
        note: 'Aditif sedasyon, düşme, kognitif baskılanma ve solunum depresyonu açısından dikkat gerektirir.'
      });
    }
    if (qtc.length >= 2) {
      warnings.push({
        label: 'Kümülatif QTc Uzaması Riski',
        drugs: qtc,
        note: 'Birden fazla repolarizasyon etkileyen ajan; bazal/seri EKG ve elektrolit (K+, Mg2+) takibi önerilir.'
      });
    }
    if (seizure.length >= 2) {
      warnings.push({
        label: 'Kümülatif Nöbet Eşiği Düşüşü',
        drugs: seizure,
        note: 'Birden fazla nöbet eşiğini etkileyen ajan bir arada; özellikle yüksek dozlarda dikkat gerektirir.'
      });
    }
    return warnings;
  }, [activeAnalyzedIds]);

  const filteredInteractions = useMemo(() => {
    if (filterSeverity === 'all') return matchedInteractions;
    return matchedInteractions.filter((r) => r.severity === filterSeverity);
  }, [matchedInteractions, filterSeverity]);

  const filteredSubstances = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return SUBSTANCE_DATABASE;
    return SUBSTANCE_DATABASE.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.genericName.toLowerCase().includes(q) ||
        s.categoryLabel.toLowerCase().includes(q) ||
        (s.cypRole && s.cypRole.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const getCategoryBadge = (cat: ClinicalInteractionCategory) => {
    switch (cat) {
      case 'official_contraindication':
        return {
          bg: 'bg-[#fdf3f2] border-[#ebcbc8] text-[#8c2d29]',
          dot: 'bg-[#8c2d29]',
          label: 'RESMİ KONTRENDİKASYON',
          desc: 'Ürün bilgisinde birlikte kullanımı yasaklanan / kontrendike kombinasyon.'
        };
      case 'avoid_recommended':
        return {
          bg: 'bg-[#fdf3f2] border-[#ebcbc8] text-[#8c2d29]',
          dot: 'bg-[#8c2d29]',
          label: 'BİRLİKTE KULLANIMDAN KAÇINILMASI ÖNERİLEN',
          desc: 'Yüksek toksisite veya organ/solunum riski nedeniyle rutin birlikte kullanımdan kaçınılmalıdır.'
        };
      case 'dose_adjust_monitor':
        return {
          bg: 'bg-[#f6ecd6] border-[#e6d5ad] text-[#724e10]',
          dot: 'bg-[#724e10]',
          label: 'DOZ DÜZENLEMESİ VE YAKIN İZLEM GEREKTİREN',
          desc: 'Klinik gereklilikte TDM, EKG, laboratuvar veya bireyselleştirilmiş doz ayarı ile izlenir.'
        };
      case 'variable_clinical_significance':
        return {
          bg: 'bg-[#E9EEF3] border-[#D5DEE7] text-[#1B2A41]',
          dot: 'bg-[#1B2A41]',
          label: 'KLİNİK ÖNEMİ DEĞİŞKEN ETKİLEŞİM',
          desc: 'Biyokimyasal etkileşim veya gözlemsel risk hastadan hastaya değişebilir.'
        };
      case 'theoretical_limited':
        return {
          bg: 'bg-[#F7F8F6] border-[#D5DEE7] text-[#3B4E5C]',
          dot: 'bg-[#566A77]',
          label: 'TEORİK / SINIRLI KANITLI ETKİLEŞİM',
          desc: 'Mekanistik olasılık mevcut ancak kesin klinik kanıt sınırlıdır.'
        };
      default:
        return {
          bg: 'bg-[#f6ecd6] border-[#e6d5ad] text-[#724e10]',
          dot: 'bg-[#724e10]',
          label: 'VERİ BULUNMAMASI',
          desc: 'Bu veri tabanında kayıt bulunmaması güvenli olduğu anlamına gelmez.'
        };
    }
  };

  const PRESETS = [
    { label: 'Lityum + NSAİİ (İzlem)', ids: ['lithium', 'nsaid'], severity: 'high' },
    { label: 'Klozapin + Fluvoksamin (CYP1A2)', ids: ['clozapine', 'fluvoxamine'], severity: 'high' },
    { label: 'Klozapin + Sigara Bırakma', ids: ['clozapine', 'smoking'], severity: 'high' },
    { label: 'Valproat + Lamotrijin (SJS)', ids: ['valproate', 'lamotrigine'], severity: 'high' },
    { label: 'Benzodiazepin + Opioid (FDA)', ids: ['diazepam', 'opioid'], severity: 'high' },
    { label: 'Fluoksetin + Tamoksifen', ids: ['fluoxetine', 'tamoxifen'], severity: 'high' },
    { label: 'Ketiapin + Greyfurt', ids: ['quetiapine', 'grapefruit'], severity: 'high' },
    { label: 'SSRI + Sarı Kantaron', ids: ['sertraline', 'st_johns_wort'], severity: 'contraindicated' }
  ];

  return (
    <div className="space-y-6">
      <div className="bg-[#E9EEF3] border border-[#D5DEE7] p-5 rounded-2xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#1B2A41]">
              <Zap className="w-4 h-4 text-[#1B2A41]" />
              <span>Klinik Araç · Etkileşim &amp; Kümülatif Yük Analizi</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#0F1C2E] mt-1 font-serif">
              Psikotrop İlaç &amp; Madde Etkileşim Radarı
            </h2>
            <p className="text-xs sm:text-sm text-[#3B4E5C] mt-1 max-w-3xl leading-relaxed">
              Resmi kontrendikasyonları, kaçınılması gereken kombinasyonları, doz/TDM izlemi gerektiren çiftleri ve kümülatif polifarmasi yüklerini inceler.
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
              İkili Karşılaştırma
            </button>
            <button
              type="button"
              onClick={() => setCheckerMode('multi')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg cursor-pointer transition-colors ${
                checkerMode === 'multi' ? 'bg-[#1B2A41] text-white' : 'text-[#566A77] hover:text-[#1B2A41]'
              }`}
            >
              Çoklu Matris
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
              <span>Örnek Klinik Senaryolar ({PRESETS.length})</span>
              <span className="text-[10px] font-mono text-[#566A77] ml-1">{showPresets ? '[Gizle]' : '[Genişlet]'}</span>
            </button>

            {checkerMode === 'multi' && selectedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="flex items-center gap-1 text-[11px] font-medium text-[#566A77] hover:text-[#1B2A41] cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Seçimleri Sıfırla ({selectedIds.length})</span>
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
          Veri tabanında bir etkileşim kaydı bulunmaması, etkileşim olmadığı veya kombinasyonun güvenli olduğu anlamına gelmez. Tüm çoklu ilaç rejimleri kapsamlı ürün bilgisi (KÜB/DailyMed) ve klinik veri tabanlarıyla doğrulanmalıdır.
        </p>
      </div>

      {/* Mode 1: Simple */}
      {checkerMode === 'simple' && (
        <div className="bg-white border border-[#D5DEE7] p-5 rounded-2xl space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
            <div className="lg:col-span-2 space-y-1">
              <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-[#566A77]">
                1. Madde / İlaç
              </label>
              <select
                value={simpleDrug1}
                onChange={(e) => setSimpleDrug1(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-xs font-semibold text-[#0F1C2E]"
              >
                {SUBSTANCE_DATABASE.map((s) => (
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
                2. Madde / İlaç / Besin
              </label>
              <select
                value={simpleDrug2}
                onChange={(e) => setSimpleDrug2(e.target.value)}
                className="w-full px-3 py-2.5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl text-xs font-semibold text-[#0F1C2E]"
              >
                {SUBSTANCE_DATABASE.map((s) => (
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
              <span>Karşılaştırmak için iki farklı madde seçiniz.</span>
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
              <span>Çoklu Madde Havuzu ({selectedIds.length} seçildi)</span>
            </h3>
            <span className="text-[11px] font-mono text-[#566A77]">Min. 2 seçim gereklidir</span>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-[#566A77]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="İlaç veya etken madde ara..."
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
            Kümülatif Farmakodinamik Yük Değerlendirmesi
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
              <span>Etkileşim Analizi ({matchedInteractions.length} Kayıtlı Çift Etkileşimi)</span>
            </h3>
            <p className="text-xs text-[#566A77] mt-0.5">
              İncelenen {activeAnalyzedIds.length} ajan için özet veri tabanı kontrolü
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
                  {f === 'all' ? 'Tümü' : f === 'contraindicated' ? 'Kontrendike' : f === 'high' ? 'Yüksek' : 'Orta'}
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
              <span>Veri Bulunmaması — Bu Seçim İçin Kayıtlı Eşleşme Yok</span>
            </div>
            <p className="text-xs leading-relaxed">
              Veri tabanında bir etkileşim kaydı bulunmaması, etkileşim olmadığı veya kombinasyonun güvenli olduğu anlamına gelmez.
              Seçili maddeler arasındaki olası CYP, P-gp, QTc, renal veya farmakodinamik etkileşimler kapsamlı dış veri tabanları (Medscape, DailyMed, CredibleMeds, TİTCK KÜB) üzerinden doğrulanmalıdır.
            </p>
          </div>
        )}

        <div className="space-y-4">
          {filteredInteractions.map((item, idx) => {
            const badge = getCategoryBadge(item.clinicalCategory);
            const sub1 = SUBSTANCE_DATABASE.find((s) => s.id === item.substance1);
            const sub2 = SUBSTANCE_DATABASE.find((s) => s.id === item.substance2);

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
                      <span>Mekanizma:</span>
                    </div>
                    <p className="text-[#0F1C2E] leading-relaxed">{item.mechanism}</p>
                  </div>

                  <div className="p-3 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#724e10] font-mono uppercase">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Klinik Risk:</span>
                    </div>
                    <p className="text-[#724e10] leading-relaxed">{item.clinicalImpact}</p>
                  </div>

                  <div className="p-3.5 bg-[#E9EEF3] border border-[#D5DEE7] rounded-xl space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#1B2A41] font-mono uppercase">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Klinik Yönetim:</span>
                    </div>
                    <p className="text-[#0F1C2E] leading-relaxed">{item.recommendation}</p>
                  </div>

                  <div className="pt-2 border-t border-[#D5DEE7] flex items-center gap-1.5 text-[11px] text-[#566A77] font-mono">
                    <BookOpen className="w-3.5 h-3.5 text-[#1B2A41]" />
                    <span>Kaynak: {item.evidenceSource}</span>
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
