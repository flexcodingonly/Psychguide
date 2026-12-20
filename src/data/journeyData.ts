import type { NavSection, UserPortalMode } from '../types';
import { PLATFORM_METRICS } from './platformMetrics.generated';

export interface BilingualText {
  tr: string;
  en: string;
}

export interface ArtifactAnnotation {
  id: string;
  code: string;
  xPct: number;
  yPct: number;
  title: BilingualText;
  detail: BilingualText;
}

export interface JourneyArtifact {
  id: string;
  kind: 'image' | 'word_cover' | 'optional_preview';
  src?: string;
  optionalSlotPath?: string;
  width: number;
  height: number;
  fileName: string;
  documentType?: string;
  accessionId: string;
  versionLabel: string;
  dateTag: BilingualText;
  alt: BilingualText;
  caption: BilingualText;
  provenanceNote: BilingualText;
  isHistoricalUnreviewed?: boolean;
  annotations?: ArtifactAnnotation[];
}

export interface JourneyStat {
  value: string;
  label: BilingualText;
  detail: BilingualText;
}

export interface BentoPlatformTile {
  id: string;
  code: string;
  portal: UserPortalMode;
  section?: NavSection;
  targetId?: string;
  category: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  metricValue: string;
  metricLabel: BilingualText;
}

export interface JourneyMilestone {
  id: string;
  chapterCode: string;
  shortName: BilingualText;
  artDirection: BilingualText;
  index: number;
  ambientBg: string;
  accentTone: 'champagne' | 'steel' | 'cyan' | 'monochrome' | 'navy' | 'obsidian';
  eraTag: BilingualText;
  dateDisplay: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  narrative: BilingualText;
  secondaryNarrative?: BilingualText;
  artifact?: JourneyArtifact;
  verifiedStats?: JourneyStat[];
  indexSummaryNote?: BilingualText;
  disclaimerNote?: BilingualText;
  isAspirational?: boolean;
}

export const HISTORICAL_ARCHIVE_DISCLAIMER: BilingualText = {
  tr: 'Tarihsel Arşiv Notu: Önceki sürüme ait kaynak kodundan statik görseldir. Ekran görüntülerindeki tarihsel klinik içerikler yalnızca kronoloji amaçlıdır; güncel tıbbi öneri veya rehber değildir.',
  en: 'Historical Archive Notice: Static source-code render from an earlier build. Historical clinical content shown in screenshots is archived for chronology only and is not current medical guidance.'
};

export const JOURNEY_OPENING = {
  eyebrow: {
    tr: 'TRPSYCH LABS · YAŞAYAN ARŞİV · HİKÂYEMİZ',
    en: 'TRPSYCH LABS · THE LIVING ARCHIVE · OUR JOURNEY'
  },
  headline: {
    tr: 'Her şey bir klinik notla başladı.',
    en: 'It started with a clinical note.'
  },
  subtitle: {
    tr: 'Önce kişisel çalışma notları vardı. Sonra bu notları daha kolay bulmak için ilk dijital arayüzler ortaya çıktı. TRPsych Labs, o küçük arşivin zaman içinde aldığı biçim.',
    en: 'First came the working notes. Then the early digital interfaces built to make them easier to use. TRPsych Labs grew from that small personal archive.'
  },
  scrollIndicator: {
    tr: 'Kronolojiye başla',
    en: 'Enter the archive'
  },
  specimenIndex: 'ARC-00',
  specimenType: {
    tr: 'Kişisel Klinik Çalışma Belgesi · .DOCX',
    en: 'Personal Clinical Working Document · .DOCX'
  },
  specimenProvenance: {
    tr: 'Tarihi kayıtsız özgün çalışma notu — ilk arayüzden önceki dönem',
    en: 'Undated original working manuscript — predating the first web build'
  }
} as const;

export const JOURNEY_CLOSING = {
  headline: {
    tr: 'Geliştirmeye devam ediyoruz.',
    en: 'Work on the project continues.'
  },
  body: {
    tr: 'Yeni içerikler eklenirken mevcut sayfaların doğruluğu, açıklığı ve kullanım kolaylığı da gözden geçiriliyor.',
    en: 'Alongside new content, we keep reviewing the clarity, accuracy, and usability of existing pages.'
  }
} as const;

export const LIVING_PLATFORM_BENTO_TILES: BentoPlatformTile[] = [
  {
    id: 'bento-clinical',
    code: '01',
    portal: 'professional',
    section: 'disorders',
    category: { tr: 'Tanısal Başvuru', en: 'Diagnostic Guide' },
    title: { tr: 'Klinik Referans', en: 'Clinical Reference' },
    summary: {
      tr: 'DSM-5-TR ve ICD-11 çerçevesinde yapılandırılmış tanı ölçütleri, ayırıcı tanı tabloları ve birinci basamak tedavi sıralaması.',
      en: 'Structured DSM-5-TR and ICD-11 criteria, differential diagnosis tables, and stepped treatment guidance.'
    },
    metricValue: String(PLATFORM_METRICS.disordersTotal),
    metricLabel: { tr: 'Tanı rehberi', en: 'Disorder guides' }
  },
  {
    id: 'bento-pharmacology',
    code: '02',
    portal: 'medications_hub',
    category: { tr: 'İlaç Bilimi', en: 'Medication Reference' },
    title: { tr: 'Psikofarmakoloji', en: 'Psychopharmacology' },
    summary: {
      tr: 'Reseptör profilleri, CYP450 etkileşimleri, özel popülasyonlar, doz aralıkları ve kesilme yönetimi tek merkezde.',
      en: 'Receptor pharmacology, CYP450 metabolism, special populations, dosing ranges, and tapering protocols.'
    },
    metricValue: String(PLATFORM_METRICS.medicationsTotal),
    metricLabel: { tr: 'İlaç monografı', en: 'Monographs' }
  },
  {
    id: 'bento-evidence',
    code: '03',
    portal: 'evidence_hub',
    category: { tr: 'Literatür & Metodoloji', en: 'Guidelines & Studies' },
    title: { tr: 'Kanıt ve Araştırma', en: 'Evidence & Research' },
    summary: {
      tr: 'APA, NICE, CANMAT, WFSBP ve TPD kılavuz özetleri ile kanıt düzeyi sınıflandırmaları.',
      en: 'APA, NICE, CANMAT, WFSBP, and TPD guideline synthesis alongside graded evidence reviews.'
    },
    metricValue: `${PLATFORM_METRICS.guidelinesTotal} / ${PLATFORM_METRICS.researchStudiesTotal}`,
    metricLabel: { tr: 'Kılavuz / Çalışma', en: 'Guidelines / Studies' }
  },
  {
    id: 'bento-tools',
    code: '04',
    portal: 'medcalc_hub',
    category: { tr: 'Klinik Hesaplayıcılar', en: 'Bedside Utilities' },
    title: { tr: 'Etkileşimli Klinik Araçlar', en: 'Interactive Clinical Tools' },
    summary: {
      tr: 'QTc, CrCl, doz eşdeğerlikleri, geçiş protokolleri ve valide edilmiş değerlendirme ölçekleri.',
      en: 'QTc, CrCl, dose equivalencies, switching utilities, and validated clinical rating scales.'
    },
    metricValue: String(PLATFORM_METRICS.scalesActiveIndexable),
    metricLabel: {
      tr: `Aktif ölçek (${PLATFORM_METRICS.scalesTotal} kayıt)`,
      en: `Active scales (${PLATFORM_METRICS.scalesTotal} listed)`
    }
  },
  {
    id: 'bento-az',
    code: '05',
    portal: 'patient',
    targetId: 'belirtiler',
    category: { tr: 'Kavram Sözlüğü', en: 'Concept Index' },
    title: { tr: 'Psikiyatri A–Z / Psikopedi', en: 'Psychiatry A–Z / Psychopedia' },
    summary: {
      tr: 'Belirtiler, savunma düzenekleri, psikopatoloji terimleri ve anlaşılır hasta-aile bilgilendirme dizini.',
      en: 'Bilingual encyclopedia of psychiatric symptoms, clinical phenomena, and plain-language patient guides.'
    },
    metricValue: String(PLATFORM_METRICS.azTotal),
    metricLabel: { tr: 'A–Z kavram', en: 'A–Z concepts' }
  },
  {
    id: 'bento-neuropsych',
    code: '06',
    portal: 'neuropsychiatry',
    category: { tr: 'Nörobilim & Etkileşim', en: 'Clinical Neurobiology' },
    title: { tr: 'Nöropsikiyatri', en: 'Neuropsychiatry' },
    summary: {
      tr: 'Nöroanatomik devreler, nöropsikiyatrik sendromlar ve 3D deneysel sinaps/devre laboratuvarı bağlantıları.',
      en: 'Neuropsychiatric syndromes, cortical-limbic circuits, and links to 3D interactive neurobiology labs.'
    },
    metricValue: String(PLATFORM_METRICS.experimental3DLabsTotal),
    metricLabel: { tr: '3D laboratuvar', en: '3D lab modules' }
  }
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'chapter-00',
    chapterCode: 'CHAPTER 00',
    shortName: { tr: 'Pearls DS', en: 'Pearls DS' },
    artDirection: { tr: 'Yazma Odası', en: 'The Manuscript Room' },
    index: 0,
    ambientBg: '#040507',
    accentTone: 'champagne',
    eraTag: {
      tr: 'KODLAMADAN ÖNCE',
      en: 'BEFORE THE CODE'
    },
    dateDisplay: {
      tr: 'Tarihi Kayıtsız · İlk Notlar',
      en: 'Undated · Working Document'
    },
    title: {
      tr: 'Clinical Pearls DS',
      en: 'Clinical Pearls DS'
    },
    subtitle: {
      tr: 'Kişisel klinik çalışma notları ve psikofarmakoloji özetleri',
      en: 'Personal clinical reference notes and psychopharmacology tables'
    },
    narrative: {
      tr: 'Başlangıçta bir web sitesi yoktu. Günlük klinik çalışmada tekrar tekrar başvurduğum notlar, ilaç tabloları ve kısa hatırlatmalar vardı. Zamanla bunların tek bir dosyada kalması, ihtiyaç duyduğum bilgiye hızla ulaşmayı zorlaştırmaya başladı.',
      en: 'There wasn’t a website at first. Just the notes I kept returning to in clinical practice: medication tables, short reminders, and references I needed close at hand. Eventually, finding things inside one document became harder than it needed to be.'
    },
    secondaryNarrative: {
      tr: 'Bu belge hiçbir zaman herkese açık bir yayın olarak tasarlanmadı; ancak bugün platformdaki tanı özetleri ve ilaç karşılaştırma tablolarının çekirdeğini oluşturdu.',
      en: 'It was never drafted as a public website, yet its structure became the direct seed for the disorder guides and pharmacology tables built later.'
    },
    artifact: {
      id: 'clinical-pearls-ds',
      kind: 'word_cover',
      optionalSlotPath: '/journey/clinical-pearls-ds.webp',
      width: 2160,
      height: 1500,
      fileName: 'Clinical_Pearls_DS.docx',
      documentType: 'Microsoft Word (.DOCX)',
      accessionId: 'ARC-00',
      versionLabel: 'MANUSCRIPT · CLINICAL PEARLS DS',
      dateTag: {
        tr: 'Tarihi Kayıtsız · Arşiv Belgesi',
        en: 'Undated · Archival Document'
      },
      alt: {
        tr: 'Clinical Pearls DS siyah editoryal arşiv belgesi önizlemesi',
        en: 'Clinical Pearls DS minimal black archival document preview'
      },
      caption: {
        tr: 'Clinical Pearls DS — Platformun kökenini oluşturan kişisel klinik not belgesi.',
        en: 'Clinical Pearls DS — The personal clinical reference document that sparked the platform.'
      },
      provenanceNote: {
        tr: 'Özgün ekran görüntüsü üretilmedi; dosya adı ve yapısı temsili editoryal kapak ile korunur (isteğe bağlı yuva: public/journey/clinical-pearls-ds.webp).',
        en: 'No fabricated screenshot; preserved through an archival cover referencing the original filename (optional slot: public/journey/clinical-pearls-ds.webp).'
      },
      isHistoricalUnreviewed: true
    },
    disclaimerNote: {
      tr: 'Arşiv kaydında oluşturulma tarihi bulunmamaktadır; yalnızca tarihsel bağlam sunar.',
      en: 'Preserved undated with no fabricated creation date; archival context only.'
    }
  },
  {
    id: 'chapter-01',
    chapterCode: 'CHAPTER 01',
    shortName: { tr: 'PsikiyatriDB', en: 'PsikiyatriDB' },
    artDirection: { tr: 'İlk Arayüz', en: 'The First Interface' },
    index: 1,
    ambientBg: '#060A0F',
    accentTone: 'steel',
    eraTag: {
      tr: 'İLK DİJİTAL ADIM',
      en: 'THE FIRST INTERFACE'
    },
    dateDisplay: {
      tr: '3 Eylül 2026',
      en: 'September 3, 2026'
    },
    title: {
      tr: 'PsikiyatriDB',
      en: 'PsikiyatriDB'
    },
    subtitle: {
      tr: 'Klinik belgelerden ilk aranabilir web arayüzüne geçiş',
      en: 'From a static document to the first searchable web interface'
    },
    narrative: {
      tr: 'Notları dijital bir arayüze taşıdığımda ilk hedefim gösterişli bir ürün yapmak değildi. Aradığım tanı ölçütüne ya da ilaç bilgisine daha az adımda ulaşabilmekti. PsikiyatriDB bu ihtiyacın ilk web karşılığı oldu.',
      en: 'The first goal wasn’t to build an impressive product. It was to reach a diagnostic criterion or medication reference in fewer steps. PsikiyatriDB was the first web-based answer to that problem.'
    },
    artifact: {
      id: 'psikiyatridb-2026-09-03',
      kind: 'image',
      src: '/assets/aistudio/2026-09-03_c1add14d.webp',
      width: 2160,
      height: 1500,
      fileName: '2026-09-03_c1add14d.webp',
      accessionId: 'ARC-01',
      versionLabel: 'BUILD · 2026-09-03 · PSIKIYATRIDB',
      dateTag: {
        tr: '3 Eylül 2026 · Tarihsel Kaynak Renderı',
        en: 'September 3, 2026 · Source-Code Render'
      },
      alt: {
        tr: 'PsikiyatriDB 3 Eylül 2026 tarihsel ekran görüntüsü',
        en: 'Historical render of PsikiyatriDB on September 3, 2026'
      },
      caption: {
        tr: 'PsikiyatriDB (3 Eylül 2026) — İlk web kimliği ve bölünmüş tanı okuma düzeni.',
        en: 'PsikiyatriDB (September 3, 2026) — The original web interface and split-pane criterion layout.'
      },
      provenanceNote: {
        tr: 'Tarihsel kaynak kodundan statik render (küçük yazı tipi/simge ikameleri içerebilir).',
        en: 'Static render from historical source code (with minor font/icon substitutions where applicable).'
      },
      annotations: [
        {
          id: 'p1-search',
          code: '01',
          xPct: 78,
          yPct: 4,
          title: {
            tr: 'İlk Aranabilir Klinik Arayüz',
            en: 'First Searchable Clinical Interface'
          },
          detail: {
            tr: 'Üst çubukta ilaç, tanı ve tablo başlıklarına doğrudan atlayan Ctrl+K hızlı arama ve yer imi sayacı yer alıyordu.',
            en: 'The top header paired a Ctrl+K quick-search field for medications, disorders, and tables with a compact bookmark counter.'
          }
        },
        {
          id: 'p1-nav',
          code: '02',
          xPct: 36,
          yPct: 10,
          title: {
            tr: 'Erken Gezinme Mimarisi',
            en: 'Early Navigation Design'
          },
          detail: {
            tr: 'Tanı Ölçütleri (DSM-5-TR), İlaç Rehberi, CYP Etkileşimi, Mental Muayene, Tablolar, Ölçekler ve Kaynakça tek yatay şeritte sıralanmıştı.',
            en: 'A single horizontal bar exposed seven primary views: Diagnostic Criteria, Drug Guide, CYP Interactions, MSE, Tables, Scales, and References.'
          }
        },
        {
          id: 'p1-split',
          code: '03',
          xPct: 58,
          yPct: 50,
          title: {
            tr: 'İlk Referans Düzeni',
            en: 'Initial Reference Organization'
          },
          detail: {
            tr: 'Sol listeden seçilen tanı sağ panelde Ölçütler, Ayırıcı Tanı, İlk Seçenek Tedaviler ve Klinik İpuçları sekmeleriyle açılıyordu.',
            en: 'Selecting a disorder on the left opened tabbed Criteria, Differential Diagnosis, First-Line Treatments, and Clinical Pearls panes on the right.'
          }
        }
      ]
    }
  },
  {
    id: 'chapter-02',
    chapterCode: 'CHAPTER 02',
    shortName: { tr: 'Cyan Edition', en: 'Cyan Edition' },
    artDirection: { tr: 'Deneysel Arayüz', en: 'The Experimental Interface' },
    index: 2,
    ambientBg: '#040B12',
    accentTone: 'cyan',
    eraTag: {
      tr: 'İÇERİK GENİŞLİYOR',
      en: 'EXPANDING SCOPE'
    },
    dateDisplay: {
      tr: '6 Eylül 2026',
      en: 'September 6, 2026'
    },
    title: {
      tr: 'PSYCHDS — Cyan Edition',
      en: 'PSYCHDS — Cyan Edition'
    },
    subtitle: {
      tr: 'Kılavuzlar, acil psikiyatri ve koyu karar destek mimarisi denemesi',
      en: 'Dark clinical decision-support layout integrating guidelines and emergencies'
    },
    narrative: {
      tr: 'İçerik genişledikçe arayüz de değişmek zorunda kaldı. Yeni kılavuzlar, acil psikiyatri ve psikodinamik bölümler eklenirken, bilgiyi nerede ve nasıl göstereceğim sorusu da büyüdü.',
      en: 'As more topics were added, the interface had to change with them. Guidelines, emergency psychiatry, and psychodynamic content brought a new problem: how to organize a growing collection without making it harder to use.'
    },
    artifact: {
      id: 'psychds-cyan-2026-09-06',
      kind: 'image',
      src: '/assets/aistudio/2026-09-06_700093ba.webp',
      width: 2160,
      height: 1500,
      fileName: '2026-09-06_700093ba.webp',
      accessionId: 'ARC-02',
      versionLabel: 'BUILD · 2026-09-06 · PSYCHDS CYAN',
      dateTag: {
        tr: '6 Eylül 2026 · Tarihsel Kaynak Renderı',
        en: 'September 6, 2026 · Source-Code Render'
      },
      alt: {
        tr: 'PSYCHDS Cyan Edition 6 Eylül 2026 tarihsel ekran görüntüsü',
        en: 'Historical render of PSYCHDS Cyan Edition on September 6, 2026'
      },
      caption: {
        tr: 'PSYCHDS — Cyan Edition (6 Eylül 2026) — Sol modül rayı ve camgöbeği vurgulu içindekiler matrisi.',
        en: 'PSYCHDS — Cyan Edition (September 6, 2026) — Left module rail and cyan-outlined table of contents.'
      },
      provenanceNote: {
        tr: 'Tarihsel kaynak kodundan statik render (küçük yazı tipi/simge ikameleri içerebilir).',
        en: 'Static render from historical source code (with minor font/icon substitutions where applicable).'
      },
      annotations: [
        {
          id: 'p2-sidebar',
          code: '01',
          xPct: 10,
          yPct: 36,
          title: {
            tr: '7 Modüllü Sol Ray',
            en: 'Seven-Module Left Rail'
          },
          detail: {
            tr: 'Yatay sekmeler yerine Acil Psikiyatri, Özel Alanlar ve Literatürü de kapsayan numaralı yan menüye geçildi.',
            en: 'Replaced horizontal top tabs with a numbered sidebar adding Emergency Psychiatry, Special Areas, and Literature.'
          }
        },
        {
          id: 'p2-toc',
          code: '02',
          xPct: 54,
          yPct: 49,
          title: {
            tr: 'Camgöbeği İçindekiler Izgarası',
            en: 'Cyan Table-of-Contents Grid'
          },
          detail: {
            tr: 'İçeriğin üstünde 6 ana modülü özetleyen camgöbeği çerçeveli bir kart matrisi yer alıyordu.',
            en: 'Placed a six-card cyan-outlined overview directory above the active module content.'
          }
        },
        {
          id: 'p2-ribbon',
          code: '03',
          xPct: 44,
          yPct: 90,
          title: {
            tr: 'Alt Araç Seçim Şeridi',
            en: 'Sub-Tool Tab Ribbon'
          },
          detail: {
            tr: 'Antipsikotik ve benzodiazepin eşdeğerlikleri, CYP450 matrisi ve QTc hesaplayıcısı yatay sekmeler hâlinde aşağıda başlıyordu.',
            en: 'Antipsychotic/benzodiazepine equivalencies, CYP450 matrix, and QTc tools sat in a secondary horizontal ribbon below.'
          }
        }
      ]
    }
  },
  {
    id: 'chapter-03',
    chapterCode: 'CHAPTER 03',
    shortName: { tr: 'Monochrome', en: 'Monochrome' },
    artDirection: { tr: 'Tasarım Kırılma Noktası', en: 'The Design Turning Point' },
    index: 3,
    ambientBg: '#030304',
    accentTone: 'monochrome',
    eraTag: {
      tr: 'KİMLİĞİ BULMAK',
      en: 'THE TURNING POINT'
    },
    dateDisplay: {
      tr: '7 Eylül 2026',
      en: 'September 7, 2026'
    },
    title: {
      tr: 'PSYCHDS — Monochrome Edition',
      en: 'PSYCHDS — Monochrome Edition'
    },
    subtitle: {
      tr: 'Minimal siyah-beyaz kontrast ve doğrudan klinik içeriğe odaklanma',
      en: 'Stripping back chromatic UI noise for immediate clinical legibility'
    },
    narrative: {
      tr: 'Bir noktada daha fazla renk ya da daha fazla arayüz öğesi eklemenin çözüm olmadığını fark ettim. Bu sürümde tasarımı geri çektim. İçeriğin kendisi daha görünür olsun istedim.',
      en: 'At some point, adding more color or more interface elements stopped feeling useful. This version stripped much of that away. I wanted the information itself to become easier to see.'
    },
    secondaryNarrative: {
      tr: '6 Eylül ve 7 Eylül sürümleri yan yana incelendiğinde fark somutlaşır: camgöbeği vurgu ve aracı içindekiler bloğu kaldırıldığında, eşdeğer doz hesaplayıcısı ve karşılaştırma tablosu doğrudan ilk ekrana çıkar.',
      en: 'Placed side by side with the September 6 build, the change is concrete: removing the cyan glow and intermediate TOC grid brings the equivalent-dose calculator and comparison table straight into view.'
    },
    artifact: {
      id: 'psychds-mono-2026-09-07',
      kind: 'image',
      src: '/assets/aistudio/2026-09-07_c87578b7.webp',
      width: 2160,
      height: 1500,
      fileName: '2026-09-07_c87578b7.webp',
      accessionId: 'ARC-03',
      versionLabel: 'BUILD · 2026-09-07 · PSYCHDS MONOCHROME',
      dateTag: {
        tr: '7 Eylül 2026 · Tarihsel Kaynak Renderı',
        en: 'September 7, 2026 · Source-Code Render'
      },
      alt: {
        tr: 'PSYCHDS Monochrome Edition 7 Eylül 2026 tarihsel ekran görüntüsü',
        en: 'Historical render of PSYCHDS Monochrome Edition on September 7, 2026'
      },
      caption: {
        tr: 'PSYCHDS — Monochrome Edition (7 Eylül 2026) — Siyah-beyaz kontrast ve üst ekranda doğrudan açılan doz tablosu.',
        en: 'PSYCHDS — Monochrome Edition (September 7, 2026) — Monochrome contrast placing the dosing calculator and table immediately above the fold.'
      },
      provenanceNote: {
        tr: 'Tarihsel kaynak kodundan statik render (küçük yazı tipi/simge ikameleri içerebilir).',
        en: 'Static render from historical source code (with minor font/icon substitutions where applicable).'
      },
      annotations: [
        {
          id: 'p3-mono',
          code: '01',
          xPct: 10,
          yPct: 24,
          title: {
            tr: 'Sadeleştirilmiş Monokrom Kontrast',
            en: 'Restrained Monochrome Contrast'
          },
          detail: {
            tr: 'Kenar parıltıları kaldırıldı; etkin modül ve sekmeler yalnızca siyah-beyaz tipografik kontrastla ayrıldı.',
            en: 'Removed cyan glows; active navigation and tabs rely strictly on crisp black-and-white typographic contrast.'
          }
        },
        {
          id: 'p3-abovefold',
          code: '02',
          xPct: 45,
          yPct: 49,
          title: {
            tr: 'Doğrudan İçeriğe Giriş',
            en: 'Direct Entry to Tools'
          },
          detail: {
            tr: 'Aracı içindekiler bloğu çıkarıldığı için Tablolar & Hızlı Araçlar seçicisi hemen üst alanda görünür oldu.',
            en: 'Dropping the intermediate TOC grid elevated the Clinical Tools tab bar directly into the upper viewport.'
          }
        },
        {
          id: 'p3-calc',
          code: '03',
          xPct: 56,
          yPct: 72,
          title: {
            tr: 'İlk Ekranda Hesaplayıcı ve Tablo',
            en: 'Above-the-Fold Calculator & Matrix'
          },
          detail: {
            tr: 'Antipsikotik Eşdeğer Doz Hesaplayıcı (CPZ 100 mg referansı) ve sedasyon/EPS/metabolik risk tablosu kaydırmasız erişilebilir hâle geldi.',
            en: 'The Antipsychotic Equivalent Dose Calculator (CPZ 100 mg reference) and side-effect comparison table became visible without scrolling.'
          }
        }
      ]
    }
  },
  {
    id: 'chapter-04',
    chapterCode: 'CHAPTER 04',
    shortName: { tr: 'TRPsych Labs', en: 'TRPsych Labs' },
    artDirection: { tr: 'Yaşayan Platform', en: 'The Living Platform' },
    index: 4,
    ambientBg: '#080B10',
    accentTone: 'navy',
    eraTag: {
      tr: 'BUGÜN',
      en: 'THE LIVING PLATFORM'
    },
    dateDisplay: {
      tr: 'Aralık 2026',
      en: 'December 2026'
    },
    title: {
      tr: 'TRPsych Labs',
      en: 'TRPsych Labs'
    },
    subtitle: {
      tr: 'Çift dilli klinik referans, psikofarmakoloji, araştırma ve 3D eğitim platformu',
      en: 'Bilingual clinical reference, psychopharmacology, research, and interactive tools'
    },
    narrative: {
      tr: 'Başlangıçta aradığım şey, klinik bilgiyi daha düzenli tutmanın bir yoluydu. Bugün TRPsych Labs; Türkçe ve İngilizce psikiyatri kaynaklarını, ilaç bilgilerini, araştırma içeriklerini ve etkileşimli araçları bir araya getiriyor. Ama hâlâ üzerinde çalıştığım, gözden geçirdiğim ve değiştirdiğim bölümler var.',
      en: 'What began as a way to organize clinical information has become a bilingual collection of psychiatry references, medication resources, research material, and interactive tools. There are still parts I am revising, refining, and rebuilding.'
    },
    artifact: {
      id: 'trpsych-labs-current',
      kind: 'optional_preview',
      optionalSlotPath: '/journey/trpsych-labs-current.webp',
      width: 2160,
      height: 1500,
      fileName: 'trpsych-labs-current.webp',
      accessionId: 'ARC-04',
      versionLabel: 'RELEASE · DEC 2026 · TRPSYCH LABS',
      dateTag: {
        tr: 'Aralık 2026 · Güncel Platform Yapısı',
        en: 'December 2026 · Live Platform Architecture'
      },
      alt: {
        tr: 'TRPsych Labs Aralık 2026 güncel platform ekran görüntüsü yuvası',
        en: 'Reserved preview slot for current TRPsych Labs platform screenshot'
      },
      caption: {
        tr: 'TRPsych Labs (Aralık 2026) — Güncel modüllere doğrudan açılan etkileşimli platform özeti.',
        en: 'TRPsych Labs (December 2026) — Interactive architecture linking directly to current platform sections.'
      },
      provenanceNote: {
        tr: 'Aşağıdaki her kart doğrudan mevcut, çalışan bir rotaya bağlanır; yapay etkinlik veya sahte ekran görüntüsü içermez.',
        en: 'Every tile links directly to a live implemented route; no fabricated screenshots or synthetic telemetry.'
      }
    },
    verifiedStats: [
      {
        value: String(PLATFORM_METRICS.disordersTotal),
        label: { tr: 'Tanı Rehberi', en: 'Disorders' },
        detail: {
          tr: `${PLATFORM_METRICS.disordersIndexable} indekslenebilir`,
          en: `${PLATFORM_METRICS.disordersIndexable} indexable`
        }
      },
      {
        value: String(PLATFORM_METRICS.medicationsTotal),
        label: { tr: 'İlaç Monografı', en: 'Medications' },
        detail: {
          tr: `${PLATFORM_METRICS.medicationsIndexable} indekslenebilir`,
          en: `${PLATFORM_METRICS.medicationsIndexable} indexable`
        }
      },
      {
        value: String(PLATFORM_METRICS.guidelinesTotal),
        label: { tr: 'Klinik Kılavuz', en: 'Guidelines' },
        detail: { tr: 'TR / EN çift dilli', en: 'TR / EN bilingual' }
      },
      {
        value: String(PLATFORM_METRICS.azTotal),
        label: { tr: 'Psikiyatri A–Z', en: 'Psychiatry A–Z' },
        detail: {
          tr: `${PLATFORM_METRICS.azIndexable} indekslenebilir kavram`,
          en: `${PLATFORM_METRICS.azIndexable} indexable concepts`
        }
      },
      {
        value: String(PLATFORM_METRICS.patientGuidesTotal),
        label: { tr: 'Hasta Rehberi', en: 'Patient Guides' },
        detail: {
          tr: `${PLATFORM_METRICS.patientGuidesIndexable} indekslenebilir`,
          en: `${PLATFORM_METRICS.patientGuidesIndexable} indexable`
        }
      },
      {
        value: String(PLATFORM_METRICS.scalesTotal),
        label: { tr: 'Klinik Ölçek', en: 'Clinical Scales' },
        detail: {
          tr: `${PLATFORM_METRICS.scalesActiveIndexable} aktif · ${PLATFORM_METRICS.scalesReferenceNoIndex} referans`,
          en: `${PLATFORM_METRICS.scalesActiveIndexable} active · ${PLATFORM_METRICS.scalesReferenceNoIndex} ref-only`
        }
      }
    ],
    indexSummaryNote: {
      tr: `Doğrulanmış yayın envanteri: ${PLATFORM_METRICS.indexableRoutesTotal} indekslenebilir çift dilli sayfa (${PLATFORM_METRICS.indexableRoutesTr} TR + ${PLATFORM_METRICS.indexableRoutesEn} EN).`,
      en: `Verified published inventory: ${PLATFORM_METRICS.indexableRoutesTotal} indexable bilingual pages (${PLATFORM_METRICS.indexableRoutesTr} TR + ${PLATFORM_METRICS.indexableRoutesEn} EN).`
    }
  },
  {
    id: 'chapter-05',
    chapterCode: 'CHAPTER 05',
    shortName: { tr: 'Devam', en: 'Next' },
    artDirection: { tr: 'Açık Son', en: 'An Open Ending' },
    index: 5,
    ambientBg: '#000000',
    accentTone: 'obsidian',
    eraTag: {
      tr: 'SONRAKİ BÖLÜM',
      en: 'THE NEXT CHAPTER'
    },
    dateDisplay: {
      tr: 'Devam Eden Çalışma',
      en: 'Ongoing Work'
    },
    title: {
      tr: 'Sıradaki çalışmalar',
      en: 'What we are working on next'
    },
    subtitle: {
      tr: 'Klinik güncellemeler ve bilimsel içerik geliştirme süreci',
      en: 'Ongoing clinical updates and editorial refinement'
    },
    narrative: {
      tr: 'Önceliklerimiz mevcut klinik bilgileri gözden geçirmek, kaynakları daha açık göstermek ve aradığını bulmayı kolaylaştırmak.',
      en: 'The priorities are to review existing clinical information, make references easier to inspect, and improve navigation.'
    },
    isAspirational: true
  }
];
