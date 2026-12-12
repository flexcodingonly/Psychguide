import { PLATFORM_METRICS } from './platformMetrics.generated';

export interface BilingualText {
  tr: string;
  en: string;
}

export interface JourneyArtifact {
  id: string;
  kind: 'image' | 'word_cover' | 'optional_preview';
  src?: string;
  optionalSlotPath?: string;
  width: number;
  height: number;
  fileName: string;
  versionLabel: string;
  dateTag: BilingualText;
  alt: BilingualText;
  caption: BilingualText;
  provenanceNote: BilingualText;
  isHistoricalUnreviewed?: boolean;
}

export interface JourneyStat {
  value: string;
  label: BilingualText;
  detail: BilingualText;
}

export interface JourneyMilestone {
  id: string;
  chapterCode: string;
  index: number;
  ambientBg: string;
  eraTag: BilingualText;
  dateDisplay: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  narrative: BilingualText;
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
    tr: 'TRPSYCH LABS SUNAR',
    en: 'TRPSYCH LABS PRESENTS'
  },
  headline: {
    tr: 'Her şey bir klinik notla başladı.',
    en: 'It started with a clinical pearl.'
  },
  subtitle: {
    tr: 'Klinik notlardan bağımsız bir bilimsel dijital psikiyatri platformuna.',
    en: 'From clinical notes to an independent scientific digital platform.'
  },
  scrollIndicator: {
    tr: 'Keşfetmek için kaydır',
    en: 'Scroll to discover'
  }
} as const;

export const JOURNEY_CLOSING = {
  headline: {
    tr: 'Hikâyemiz yazılmaya devam ediyor.',
    en: 'The journey is still being written.'
  },
  body: {
    tr: 'Güncel klinik kaynakları ve bilimsel modülleri keşfedin.',
    en: 'Explore the clinical references and scientific modules across the platform.'
  }
} as const;

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'chapter-00',
    chapterCode: 'CHAPTER 00',
    index: 0,
    ambientBg: '#060608',
    eraTag: {
      tr: 'KODLAMADAN ÖNCE',
      en: 'BEFORE THE CODE'
    },
    dateDisplay: {
      tr: 'Tarihi Kayıtsız Arşiv',
      en: 'Undated Archive'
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
      tr: 'Her şey bir arayüz olmadan, günlük klinik pratikte tutulan kısa notlar ve ilaç karşılaştırma tablolarıyla başladı.',
      en: 'Before a single line of code, it began as working clinical pearls, bedside reminders, and structured psychopharmacology tables.'
    },
    artifact: {
      id: 'clinical-pearls-ds',
      kind: 'word_cover',
      optionalSlotPath: '/journey/clinical-pearls-ds.webp',
      width: 2160,
      height: 1500,
      fileName: 'Clinical_Pearls_DS.docx',
      versionLabel: 'DOCUMENT · CLINICAL PEARLS DS',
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
        tr: 'İsteğe bağlı belge kapağı yuvası (public/journey/clinical-pearls-ds.webp)',
        en: 'Optional archival cover slot (public/journey/clinical-pearls-ds.webp)'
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
    index: 1,
    ambientBg: '#060A0D',
    eraTag: {
      tr: 'İLK DİJİTAL ADIM',
      en: 'THE FIRST DIGITAL STEP'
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
      tr: 'Klinik belgelerden ilk etkileşimli web arayüzüne geçiş',
      en: 'From static documents to an interactive clinical web reference'
    },
    narrative: {
      tr: 'Kişisel notlar ilk kez aranabilir bir web arayüzüne taşındı; DSM-5-TR ölçütleri ve temel ilaç rehberleri tek pencerede toplandı.',
      en: 'Personal notes became a searchable clinical browser interface for the first time, uniting core diagnostic criteria and medication references.'
    },
    artifact: {
      id: 'psikiyatridb-2026-09-03',
      kind: 'image',
      src: '/assets/aistudio/2026-09-03_c1add14d.webp',
      width: 2160,
      height: 1500,
      fileName: '2026-09-03_c1add14d.webp',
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
        tr: 'PsikiyatriDB (3 Eylül 2026) — İlk web kimliği.',
        en: 'PsikiyatriDB (September 3, 2026) — The original web interface.'
      },
      provenanceNote: {
        tr: 'Tarihsel kaynak kodundan statik render (küçük yazı tipi/simge ikameleri içerebilir).',
        en: 'Static render from historical source code (with minor font/icon substitutions where applicable).'
      }
    }
  },
  {
    id: 'chapter-02',
    chapterCode: 'CHAPTER 02',
    index: 2,
    ambientBg: '#050912',
    eraTag: {
      tr: 'BAŞVURUNUN ÖTESİNE GEÇİŞ',
      en: 'BEYOND THE REFERENCE'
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
      tr: 'Kılavuzlar, acil psikiyatri ve psikodinamik modüllerle genişleme',
      en: 'Expansion into guidelines, emergency psychiatry, and psychodynamics'
    },
    narrative: {
      tr: 'Platform; tedavi algoritmaları, acil müdahale protokolleri ve psikodinamik kuramla çok katmanlı bir klinik ortama dönüştü.',
      en: 'A single reference tool expanded into a multi-domain clinical workspace covering guidelines, emergency care, and psychodynamics.'
    },
    artifact: {
      id: 'psychds-cyan-2026-09-06',
      kind: 'image',
      src: '/assets/aistudio/2026-09-06_700093ba.webp',
      width: 2160,
      height: 1500,
      fileName: '2026-09-06_700093ba.webp',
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
        tr: 'PSYCHDS — Cyan Edition (6 Eylül 2026).',
        en: 'PSYCHDS — Cyan Edition (September 6, 2026).'
      },
      provenanceNote: {
        tr: 'Tarihsel kaynak kodundan statik render (küçük yazı tipi/simge ikameleri içerebilir).',
        en: 'Static render from historical source code (with minor font/icon substitutions where applicable).'
      }
    }
  },
  {
    id: 'chapter-03',
    chapterCode: 'CHAPTER 03',
    index: 3,
    ambientBg: '#060608',
    eraTag: {
      tr: 'KİMLİĞİ BULMAK',
      en: 'FINDING AN IDENTITY'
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
      tr: 'Minimal siyah-beyaz bilimsel arayüze evrilme',
      en: 'Evolution toward a minimal black-and-white scientific interface'
    },
    narrative: {
      tr: 'Renk kalabalığı geri çekildi; geriye yalnızca net tipografi, yüksek kontrast ve saf klinik odak kaldı.',
      en: 'Visual noise stepped aside, distilling the experience to typography, proportion, and pure clinical clarity.'
    },
    artifact: {
      id: 'psychds-mono-2026-09-07',
      kind: 'image',
      src: '/assets/aistudio/2026-09-07_c87578b7.webp',
      width: 2160,
      height: 1500,
      fileName: '2026-09-07_c87578b7.webp',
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
        tr: 'PSYCHDS — Monochrome Edition (7 Eylül 2026).',
        en: 'PSYCHDS — Monochrome Edition (September 7, 2026).'
      },
      provenanceNote: {
        tr: 'Tarihsel kaynak kodundan statik render (küçük yazı tipi/simge ikameleri içerebilir).',
        en: 'Static render from historical source code (with minor font/icon substitutions where applicable).'
      }
    }
  },
  {
    id: 'chapter-04',
    chapterCode: 'CHAPTER 04',
    index: 4,
    ambientBg: '#070A10',
    eraTag: {
      tr: 'BİLİM TASARIMLA BULUŞUYOR',
      en: 'SCIENCE MEETS DESIGN'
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
      en: 'Bilingual clinical reference, psychopharmacology, research, and 3D education'
    },
    narrative: {
      tr: 'Bugün TRPsikiyatri ve TRPsych Labs; klinik referansları, psikofarmakoloji monograflarını, Araştırmalar Merkezi’ni, Psikodinamik kütüphaneyi ve Deneysel 3D Laboratuvarı çift dilli tek çatıda buluşturuyor.',
      en: 'Today, TRPsych Labs brings clinical references, psychopharmacology, research appraisal, psychodynamics, and our 3D Neurobiology Lab together in one bilingual platform.'
    },
    artifact: {
      id: 'trpsych-labs-current',
      kind: 'optional_preview',
      optionalSlotPath: '/journey/trpsych-labs-current.webp',
      width: 2160,
      height: 1500,
      fileName: 'trpsych-labs-current.webp',
      versionLabel: 'RELEASE · DEC 2026 · TRPSYCH LABS',
      dateTag: {
        tr: 'Aralık 2026 · Güncel Platform Önizleme Yuvası',
        en: 'December 2026 · Current Platform Preview Slot'
      },
      alt: {
        tr: 'TRPsych Labs Aralık 2026 güncel platform ekran görüntüsü yuvası',
        en: 'Reserved preview slot for current TRPsych Labs platform screenshot'
      },
      caption: {
        tr: 'TRPsych Labs (Aralık 2026) — Güncel platform ekran görüntüsü için ayrılmış arşiv yuvası.',
        en: 'TRPsych Labs (December 2026) — Reserved slot for an authentic current platform screenshot.'
      },
      provenanceNote: {
        tr: 'İsteğe bağlı güncel görsel yuvası (public/journey/trpsych-labs-current.webp)',
        en: 'Optional current capture slot (public/journey/trpsych-labs-current.webp)'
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
          tr: `${PLATFORM_METRICS.azIndexable} indekslenebilir · ${PLATFORM_METRICS.azDraftNoIndex} taslak`,
          en: `${PLATFORM_METRICS.azIndexable} indexable · ${PLATFORM_METRICS.azDraftNoIndex} draft`
        }
      },
      {
        value: String(PLATFORM_METRICS.patientGuidesTotal),
        label: { tr: 'Hasta Rehberi', en: 'Patient Guides' },
        detail: {
          tr: `${PLATFORM_METRICS.patientGuidesIndexable} onaylı · ${PLATFORM_METRICS.patientGuidesDraftNoIndex} taslak`,
          en: `${PLATFORM_METRICS.patientGuidesIndexable} reviewed · ${PLATFORM_METRICS.patientGuidesDraftNoIndex} draft`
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
      tr: `Toplam yayın envanteri: ${PLATFORM_METRICS.indexableRoutesTotal} indekslenebilir çift dilli sayfa (${PLATFORM_METRICS.indexableRoutesTr} TR + ${PLATFORM_METRICS.indexableRoutesEn} EN); inceleme bekleyen veya kısıtlı ${PLATFORM_METRICS.noIndexRoutesTotal} sayfa noindex olarak korunur.`,
      en: `Published directory scope: ${PLATFORM_METRICS.indexableRoutesTotal} indexable bilingual pages (${PLATFORM_METRICS.indexableRoutesTr} TR + ${PLATFORM_METRICS.indexableRoutesEn} EN); ${PLATFORM_METRICS.noIndexRoutesTotal} draft or restricted reference pages remain noindex.`
    }
  },
  {
    id: 'chapter-05',
    chapterCode: 'CHAPTER 05',
    index: 5,
    ambientBg: '#050507',
    eraTag: {
      tr: 'SONRAKİ BÖLÜM',
      en: 'THE NEXT CHAPTER'
    },
    dateDisplay: {
      tr: 'Gelecek Ufku',
      en: 'Aspirations'
    },
    title: {
      tr: 'Gelecek Hedeflerimiz',
      en: 'What Lies Ahead'
    },
    subtitle: {
      tr: 'Klinik güncellemeler ve bilimsel içerik geliştirme süreci',
      en: 'Ongoing clinical updates and editorial refinement'
    },
    narrative: {
      tr: 'Platform; güncel kılavuzlar, hekim gözden geçirmeleri ve bilimsel görselleştirme çalışmalarıyla düzenli olarak güncellenmeye devam ediyor.',
      en: 'The platform continues to grow through guideline updates, ongoing physician reviews, and scientific visualization tools.'
    },
    isAspirational: true
  }
];
