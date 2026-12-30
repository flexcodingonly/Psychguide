// src/i18n/uiStrings.ts
import type { AppLanguage, NavSection } from '../types';

export const UI_STRINGS = {
  tr: {
    brandName: 'PSİKİYATRİ',
    tagline: 'Psikiyatri Bilgi ve Klinik Destek Platformu',
    nav: {
      home: 'Ana Sayfa',
      explore: 'Keşfet',
      everyone: 'Herkes İçin Psikiyatri',
      clinical: 'Hekimler İçin',
      pharmacology: 'Farmakoloji',
      sexualHealth: 'Cinsellik & Psikoloji',
      sexualHealthFull: 'Cinsellik & Psikoloji · Psikoseksüel Sağlık ve Cinsel Tıp',
      neuropsychiatry: 'Nöropsikiyatri',
      neuropsychiatryFull: 'Nöropsikiyatri · Nöroloji ve Psikiyatrinin Kesişiminde Klinik Bilimler',
      childPsychiatry: 'Çocuk & Ergen',
      childPsychiatryFull: 'Çocuk & Ergen Psikiyatrisi',
      resources: 'Kaynaklar',
      research: 'Araştırmalar',
      experimental: 'Akademik Merkez',
      academicHub: 'Akademik Merkez',
      about: 'Hakkında',
      contact: 'İletişim',
      searchPlaceholder: 'Platformda Ara (Ctrl+K)',
      bookmarksTitle: 'Sabitler & Son Görüntülenenler'
    },
    home: {
      heroTitle: 'Psikiyatriye dair güvenilir, güncel ve anlaşılır bilgiler',
      heroAlt: 'Doğal gün ışığı alan sakin psikiyatri çalışma alanı',
      searchPlaceholder: 'Hastalık, belirti, ilaç veya araç ara (örn. depresyon, kaygı)...',
      searchBtn: 'Ara',
      ctaEveryone: 'Herkes İçin Psikiyatri',
      ctaClinical: 'Hekimler için Araçlar',
      sectionKicker: 'HASTALIKLAR & BELİRTİLER',
      sectionTitle: 'Sık Görülen Ruhsal Durumlar',
      sectionDesc: 'Belirtiler, nedenler, tedavi yolları ve hasta yakınları için anlaşılır başvuru rehberleri.',
      symptomsBtn: 'Belirtiler & Psikiyatri A–Z',
      allDisordersBtn: 'Tüm hastalıkları incele',
      guideLinkLabel: 'Belirtiler ve tedavi rehberi',
      otherHeading: 'Diğer Ruh Sağlığı Başlıkları',
      otherCount: '24 konu',
      draftBadge: 'Taslak · İnceleniyor',
      medsKicker: 'İLAÇ BİLGİLERİ',
      medsTitle: 'Psikiyatri İlaçları: Sıkça Sorulan Sorular',
      medsDesc: 'Antidepresanlar, duygudurum düzenleyiciler, antipsikotikler ve diğer psikiyatri ilaçlarına dair en çok merak edilen sorular ve yanıtları.',
      medsList: [
        'İlaçların etkisi ne zaman başlar?',
        'İlaç kesilirken nelere dikkat edilmeli?',
        'Cinsel yan etkilerle nasıl başa çıkılır?'
      ],
      medsBtn: 'Tüm soruları incele',
      therapyKicker: 'PSİKOTERAPİ REHBERİ',
      therapyTitle: 'Psikoterapi Yaklaşımları',
      therapyDesc: 'Bilimsel kanıtlar ışığında, yaygın olarak kullanılan psikoterapi ekollerinin temel özellikleri, kullanım alanları ve kimler için uygun olabileceği.',
      therapyList: [
        'Bilişsel Davranışçı Terapi (BDT)',
        'EMDR (Göz Hareketleriyle Duyarsızlaştırma ve Yeniden İşleme)',
        'Mindfulness Temelli Bilişsel Terapi (MBCT)'
      ],
      therapyBtn: 'Tüm terapi yaklaşımlarını gör',
      toolsTitle: 'Klinik Araçlar',
      toolsDesc: 'Güncel kılavuzlara dayalı pratik hesaplayıcılar ve klinik destek araçları.',
      toolsAllBtn: 'Tüm Klinik Araçlar',
      qtcTitle: 'QTc Hesaplayıcı',
      qtcDesc: 'İlaç güvenliği ve risk değerlendirmesi',
      cypTitle: 'CYP Etkileşimleri',
      cypDesc: 'İlaç-ilaç etkileşimi kontrolü',
      crclTitle: 'Kreatinin Klerensi (CrCl)',
      crclDesc: 'Böbrek fonksiyonu ve doz ayarı',
      card1Kicker: 'Toplumsal Bilgi',
      card1Title: 'Doğru Bilinen Yanlışlar',
      card1Desc: 'Toplumda yaygın 12 yanılgının kılavuz temelli yanıtları ve WHO/TPD/APA özet bilgileri.',
      card2Kicker: 'Okuma Dizisi',
      card2Title: 'Psikodinamik İçgörüler',
      card2Desc: 'Ego savunmaları, aktarım ve içsel ilişkiler üzerine sadeleştirilmiş 20 okuma.',
      card3Kicker: 'Değerlendirme',
      card3Title: 'Klinik Ölçekler & Skorlama',
      card3Desc: 'PHQ-9 depresyon, GAD-7 kaygı, Y-BOCS ve diğer valide değerlendirme ölçekleri.',
      emergencyTitle: 'Acil yardım gerektiren durumlar',
      emergencyLinePrefix: 'Kendinize zarar verme düşüncesi, intihar planı veya ciddi bir kriz durumunda, vakit kaybetmeden',
      emergencyLineStrong: '112 Acil Çağrı Merkezi’ni',
      emergencyLineSuffix: 'arayın veya en yakın sağlık kuruluşuna başvurun.',
      emergencyBtn: 'Destek Hatları',
      disclaimer:
        'Buradaki içerikler ve klinik hesaplayıcılar yalnızca eğitim ve bilgilendirme amaçlıdır; tıbbi tanı, reçeteleme veya acil müdahale yerine geçmez. Klinik kararlar mutlaka güncel kılavuzlar ve yetkili hekim değerlendirmesi ile verilmelidir.'
    },
    footer: {
      guidelinesNote: 'Maudsley, Stahl, Kaplan & Sadock, DSM-5-TR, APA, NICE, WHO ve TPD kılavuzları esas alınarak yapılandırılmıştır.',
      explore: 'Keşfet',
      everyone: 'Herkes İçin Psikiyatri',
      clinical: 'Hekimler İçin Portal',
      sexualHealth: 'Cinsellik & Psikoloji',
      neuropsychiatry: 'Nöropsikiyatri',
      childPsychiatry: 'Çocuk & Ergen Psikiyatrisi',
      resources: 'Kaynaklar',
      research: 'Araştırmalar',
      experimental: 'Akademik Merkez (3D Lab)',
      about: 'Hakkında',
      contact: 'İletişim',
      legal: 'Kullanım Koşulları & Gizlilik',
      copyright: '© 2026 TRPsych Labs (psikiyatri.io · trpsikiyatri.com · trpsikiyatri.org · trpsikiyatri.online). Bilgilendirme ve klinik karar destek başvuru kaynağıdır. Acil durumlarda 112\'yi arayınız.',
      author: 'Psikiyatri Doktoru Dr. Mehmet Doğuş Sönmez · TRPsych Labs',
      aboutBtn: 'TRPsych Labs Hakkında'
    },
    clinicalSections: {
      tables: {
        short: 'Araçlar & Hesaplayıcılar',
        title: 'Klinik Araçlar ve Hesaplayıcılar',
        subtitle: 'QTc, CrCl, Lityum dozu, CYP450 matrisi, CPZ eşdeğerliği ve ilaç etkileşim radarı.'
      },
      assessment: {
        short: 'Değerlendirme & MSE',
        title: 'Psikiyatrik Değerlendirme ve MSE',
        subtitle: 'Ruhsal durum muayenesi atlası, epikriz oluşturucu ve organik tıbbi tarama.'
      },
      scales: {
        short: 'Klinik Ölçekler',
        title: 'Klinik Ölçekler ve Skorlama',
        subtitle: 'Valide edilmiş tanı/takip ölçekleri, kesme puanları ve klinik yorumlama.'
      },
      disorders: {
        short: 'Tanılar',
        title: 'Ruhsal Bozukluklar (DSM-5-TR / ICD-11)',
        subtitle: 'Tanı ölçütleri, ayırıcı tanı ve birinci basamak klinik yaklaşımlar.'
      },
      treatments: {
        short: 'Tedaviler & İlaçlar',
        title: 'Tedaviler ve İlaç Monografları',
        subtitle: 'Psikotrop ilaç profilleri, dozaj, psikoterapiler, EKT/rTMS ve yan etki yönetimi.'
      },
      emergency: {
        short: 'Acil Psikiyatri',
        title: 'Acil Psikiyatri Protokolleri',
        subtitle: 'Akut ajitasyon, katatoni, deliryum, intihar riski, NMS ve serotonin sendromu.'
      },
      special_areas: {
        short: 'Özel Alanlar',
        title: 'Özel Popülasyonlar ve CLP',
        subtitle: 'Gebelik-emzirme, geriatri, çocuk-ergen, bağımlılık, uyku ve adli psikiyatri.'
      },
      references: {
        short: 'Kılavuzlar',
        title: 'Uluslararası Kılavuzlar ve Literatür',
        subtitle: 'APA, NICE, CANMAT, Maudsley ve TPD kılavuz konsensüs haritası.'
      }
    }
  },
  en: {
    brandName: 'PSYCHIATRY',
    tagline: 'Evidence-Based Psychiatry & Clinical Support Platform',
    nav: {
      home: 'Home',
      explore: 'Explore',
      everyone: 'Psychiatry for Everyone',
      clinical: 'For Clinicians',
      pharmacology: 'Pharmacology',
      sexualHealth: 'Sexuality & Psychology',
      sexualHealthFull: 'Sexuality & Psychology · Psychosexual Health & Clinical Sexual Medicine',
      neuropsychiatry: 'Neuropsychiatry',
      neuropsychiatryFull: 'Neuropsychiatry · Clinical Sciences at the Intersection of Neurology & Psychiatry',
      childPsychiatry: 'Child & Youth',
      childPsychiatryFull: 'Child & Adolescent Psychiatry',
      resources: 'Resources',
      research: 'Research',
      experimental: 'Academic Hub',
      academicHub: 'Academic Hub',
      about: 'About',
      contact: 'Contact',
      searchPlaceholder: 'Search Platform (Ctrl+K)',
      bookmarksTitle: 'Saved & Recently Viewed'
    },
    home: {
      heroTitle: 'Trusted, current, and accessible knowledge in psychiatry',
      heroAlt: 'Calm sunlit psychiatric study environment',
      searchPlaceholder: 'Search conditions, symptoms, medications, or tools (e.g. depression, anxiety)...',
      searchBtn: 'Search',
      ctaEveryone: 'Psychiatry for Everyone',
      ctaClinical: 'Tools for Clinicians',
      sectionKicker: 'CONDITIONS & SYMPTOMS',
      sectionTitle: 'Common Mental Health Conditions',
      sectionDesc: 'Clear, medically grounded guides covering symptoms, causes, treatment options, and family support.',
      symptomsBtn: 'Symptoms & Psychiatry A–Z',
      allDisordersBtn: 'Browse all conditions',
      guideLinkLabel: 'Symptoms & treatment guide',
      otherHeading: 'Additional Mental Health Topics',
      otherCount: '24 topics',
      draftBadge: 'Editorial Draft',
      medsKicker: 'MEDICATION GUIDE',
      medsTitle: 'Psychiatric Medications: Frequently Asked Questions',
      medsDesc: 'Clear answers to the most common questions about antidepressants, mood stabilizers, antipsychotics, and safe tapering.',
      medsList: [
        'How long do psychiatric medications take to start working?',
        'What should be considered when tapering off medication?',
        'How can sexual side effects be managed?'
      ],
      medsBtn: 'View all medication FAQs',
      therapyKicker: 'PSYCHOTHERAPY GUIDE',
      therapyTitle: 'Psychotherapy Approaches',
      therapyDesc: 'Overview of evidence-based psychotherapy modalities, clinical indications, and how to choose the right approach.',
      therapyList: [
        'Cognitive Behavioral Therapy (CBT)',
        'EMDR (Eye Movement Desensitization and Reprocessing)',
        'Mindfulness-Based Cognitive Therapy (MBCT)'
      ],
      therapyBtn: 'Explore all therapy approaches',
      toolsTitle: 'Clinical Tools',
      toolsDesc: 'Guideline-aligned clinical calculators and rapid decision-support tools.',
      toolsAllBtn: 'All Clinical Tools',
      qtcTitle: 'QTc Calculator',
      qtcDesc: 'Medication cardiac safety assessment',
      cypTitle: 'CYP450 Interactions',
      cypDesc: 'Psychotropic drug-interaction check',
      crclTitle: 'Creatinine Clearance (CrCl)',
      crclDesc: 'Renal function & dose adjustment',
      card1Kicker: 'Public Education',
      card1Title: 'Myths & Core Facts',
      card1Desc: '12 common mental health myths addressed with WHO, APA, NICE, and Maudsley evidence.',
      card2Kicker: 'Reading Series',
      card2Title: 'Psychodynamic Insights',
      card2Desc: '20 accessible readings on ego defenses, transference, and unconscious relational dynamics.',
      card3Kicker: 'Assessment',
      card3Title: 'Clinical Scales & Scoring',
      card3Desc: 'PHQ-9 depression, GAD-7 anxiety, Y-BOCS, MADRS, and 41 validated clinical instruments.',
      emergencyTitle: 'When immediate help is needed',
      emergencyLinePrefix: 'If you are having thoughts of self-harm, suicide, or are in an acute crisis, please immediately call',
      emergencyLineStrong: '988 (US/Canada), 112 (EU/Turkey), or 999 (UK)',
      emergencyLineSuffix: 'or go to your nearest hospital emergency department.',
      emergencyBtn: 'Crisis Helplines',
      disclaimer:
        'All guides and clinical calculators on this platform are strictly for educational and clinical-reference use; they do not substitute for personal medical diagnosis, prescribing, or emergency intervention. Clinical decisions must rely on direct physician assessment and current official guidelines.'
    },
    footer: {
      guidelinesNote: 'Structured around Maudsley, Stahl, Kaplan & Sadock, DSM-5-TR, APA, NICE, WHO, and TPD clinical guidelines.',
      explore: 'Explore',
      everyone: 'Psychiatry for Everyone',
      clinical: 'Clinical Portal',
      sexualHealth: 'Sexuality & Psychology',
      neuropsychiatry: 'Neuropsychiatry',
      childPsychiatry: 'Child & Adolescent Psychiatry',
      resources: 'Resources',
      research: 'Research Hub',
      experimental: 'Academic Hub (3D Lab)',
      about: 'About',
      contact: 'Contact',
      legal: 'Terms & Privacy',
      copyright: '© 2026 TRPsych Labs (psikiyatri.io · trpsikiyatri.com · trpsikiyatri.org · trpsikiyatri.online). Educational & clinical decision-support resource. In emergencies call local emergency services (112 EU/TR, 999 UK, 911 US/CA; 988 crisis US/CA).',
      author: 'Medical Doctor · Psychiatry · Dr. Mehmet Doğuş Sönmez · TRPsych Labs',
      aboutBtn: 'About TRPsych Labs'
    },
    clinicalSections: {
      tables: {
        short: 'Calculators & Tools',
        title: 'Clinical Calculators & Matrices',
        subtitle: 'QTc, CrCl, Lithium dosing, CYP450 interaction radar, and CPZ/BZD equivalence.'
      },
      assessment: {
        short: 'Assessment & MSE',
        title: 'Psychiatric Assessment & MSE',
        subtitle: 'Mental Status Examination atlas, structured write-up builder, and organic workup.'
      },
      scales: {
        short: 'Clinical Scales',
        title: 'Validated Clinical Scales',
        subtitle: '41 diagnostic and severity rating scales with cutoffs and clinical scoring notes.'
      },
      disorders: {
        short: 'Disorders',
        title: 'Psychiatric Disorders (DSM-5-TR / ICD-11)',
        subtitle: 'Diagnostic criteria, differential diagnosis tables, and first-line care pathways.'
      },
      treatments: {
        short: 'Medications & Care',
        title: 'Treatments & Psychopharmacology Monographs',
        subtitle: '159 psychiatric and related neuropsychiatric drug profiles, dosing, psychotherapy, ECT/rTMS, and side-effect management.'
      },
      emergency: {
        short: 'Emergency Care',
        title: 'Emergency Psychiatry Protocols',
        subtitle: 'Acute agitation, catatonia, delirium, suicide crisis, NMS, and serotonin syndrome.'
      },
      special_areas: {
        short: 'Special Areas',
        title: 'Special Populations & CLP',
        subtitle: 'Perinatal, geriatric, child-adolescent, addiction, sleep medicine, and forensic psychiatry.'
      },
      references: {
        short: 'Guidelines',
        title: 'International Guidelines & Literature',
        subtitle: 'Consensus matrix across APA, NICE, CANMAT, Maudsley, WHO, and TPD.'
      }
    }
  }
} as const;

export function getUiStrings(lang: AppLanguage) {
  return UI_STRINGS[lang];
}

export function getClinicalSectionMeta(lang: AppLanguage, sec: NavSection) {
  return UI_STRINGS[lang].clinicalSections[sec];
}
