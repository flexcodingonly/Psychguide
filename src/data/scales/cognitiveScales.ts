import { ClinicalScale } from '../../types';

export const COGNITIVE_SCALES: ClinicalScale[] = [
  {
    id: 'dusunce_ozellikleri',
    code: 'TAF / DÖÖ',
    name: 'Düşünce-Eylem Kaynaşması / Düşünce Özellikleri Özeti',
    officialName: 'Thought-Action Fusion Scale (TAFS) — 19 Maddelik Orijinal Ölçek',
    officialVersion: '19 Maddelik Öz-Bildirim Ölçeği (12 Ahlaki + 4 Başkası Olasılık + 3 Kendisi Olasılık)',
    officialItemCount: 19,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'OKB ve kaygı bozukluklarında metakognitif değerlendirme',
    ageRange: '18+ yaş',
    category: 'Bilişsel Değerlendirme Ölçekleri',
    targetCondition: 'Düşünce-Eylem Kaynaşması (TAF) ve Metakognitif İnançlar',
    description:
      'Orijinal Thought-Action Fusion Scale (Shafran et al., 1996) 19 maddeden oluşur (0–76 puan) ve ruminasyon ayrı ölçeklerle (örn. RRS) değerlendirilir. Bu sayfada iki farklı kavram 5 maddelik bir özetle birleştirildiği için puanlama kapalıdır.',
    timeframe: 'Genel düşünce alışkanlıkları',
    turkishFormStatus: 'Uyarlanmış eğitim özeti (resmi ölçek değil)',
    turkishValidationRef: 'Yorulmaz O, Yılmaz AE, Gençöz T. Psychometric properties of the Thought-Action Fusion Scale in a Turkish sample. Behav Res Ther. 2004;42(10):1203-1214 (birincil yayın detayları doğrulanmalıdır).',
    licenseNote: 'Tam 19 maddelik TAFS formu burada bulunmadığından otomatik puanlama devre dışıdır.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Orijinal TAFS 19 maddeden oluşur; buradaki 5 maddelik karmadan geçerli bir kesme puanı hesaplanamaz.',
    scoringMode: 'disabled',
    missingItemRule: 'Eksik madde (5/19) ve karma içerik nedeniyle puanlama kapalıdır.',
    limitations: [
      'Düşünce-Eylem Kaynaşması ölçeği OKB şiddeti değil, bilişsel-metakognitif yatkınlık ölçer.'
    ],
    questions: [
      { id: 1, text: '19 Madde: Ahlaki TAF (12 madde) ve Olasılık TAF (7 madde: Kendisi/Başkası) boyutları', options: [{ label: 'Bilgilendirme Modu', value: 0 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 76, severity: 'Orijinal 19 Maddelik TAFS Referansı (0–76 Puan)', actionAdvice: 'Resmi 19 maddelik formda ahlaki ve olasılık alt boyutları psikoterapi formülasyonunda sürekli değişken olarak değerlendirilir.' }
    ],
    reference: 'Shafran R, Thordarson DS, Rachman S. Thought-action fusion in obsessive compulsive disorder. J Anxiety Disord. 1996;10(5):379-391.',
    references: [
      'Shafran R, Thordarson DS, Rachman S. J Anxiety Disord. 1996;10(5):379-391.'
    ]
  }
];
