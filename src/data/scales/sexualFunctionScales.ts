import { ClinicalScale } from '../../types';

export const SEXUAL_FUNCTION_SCALES: ClinicalScale[] = [
  {
    id: 'asex',
    code: 'ACYÖ / ASEX',
    name: 'Arizona Cinsel Yaşantılar Ölçeği (ACYÖ / ASEX)',
    officialName: 'Arizona Sexual Experiences Scale (ASEX)',
    officialVersion: '5 Maddelik Cinsiyet-Özgü Öz-Bildirim Çerçevesi (Erkek 3A / Kadın 3B; 5–30 Puan — Telif Kısıtlı Referans Özeti)',
    officialItemCount: 5,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Psikotrop tedavi gören veya cinsel işlev yakınması olan erişkinler',
    ageRange: '18+ yaş',
    category: 'Cinsel İşlev Ölçekleri',
    targetCondition: 'Cinsel İşlev Bozukluğu Taraması',
    description:
      'Cinsel dürtü, psikolojik uyarılma, fizyolojik yanıt (erkeklerde ereksiyon [3A] / kadınlarda vajinal ıslanma [3B]), orgazm kolaylığı ve orgazm doyumunu 5 alan üzerinden (1–6 puan) değerlendiren kısa tarama ölçeğinin telif uyumlu bilgilendirme özeti. McGahuey ve ark. (2000) pozitiflik ölçütü: Toplam >= 19 VEYA herhangi bir madde >= 5 VEYA herhangi üç madde >= 4.',
    timeframe: 'Son 1 hafta (bugün dahil)',
    turkishFormStatus: 'Telif Kısıtlı Referans Özeti (Soykan 2004 Türkçe geçerlik çalışması hemodiyaliz hastalarında yapılmıştır)',
    turkishValidationRef: 'Soykan A. The reliability and validity of Arizona Sexual Experiences Scale in Turkish ESRD patients undergoing hemodialysis. Int J Impot Res. 2004;16(6):531-534 (PMID: 15175639 — genel psikiyatri dışı örneklem notu ile).',
    licenseNote: '© 1997 Arizona Board of Regents, University of Arizona (McGahuey CA et al., 2000). Telif hakkı koruması nedeniyle tam soru metinleri ve etkileşimli puanlama platformda kapalıdır; yalnızca klinik alan özeti ve kesme ölçütü bilgisi sunulur.',
    scoringEnabled: false,
    validationStatus: 'informational_only',
    disabledReason: 'Telif hakkı (© 1997 Arizona Board of Regents, University of Arizona) ve Türkçe geçerlik örnekleminin hemodiyaliz hastalarıyla sınırlı olması (Soykan 2004, PMID: 15175639) nedeniyle etkileşimli puanlama ve tam form maddeleri kapalıdır.',
    scoringMode: 'disabled',
    missingItemRule: 'Telif kısıtlı ölçek — otomatik puanlama kapalıdır. Resmi formda McGahuey (2000) 3 ölçütlü değerlendirmesi için 5 maddenin tamamı gerekir.',
    limitations: [
      '© 1997 Arizona Board of Regents, University of Arizona telif hakkına tabidir; klinik/kurumsal tam form uygulaması için lisanslı orijinal form kullanılmalıdır.',
      'Orijinal ASEX\'te 3. madde biyolojik cinsiyete göre iki ayrı formda sorulur (Erkek 3A: ereksiyon; Kadın 3B: vajinal lubrikasyon).',
      'ASEX cinsel işlev bozukluğu taramasıdır; ilaca bağlı yan etkiyi depresyonun kendi cinsel isteksizliğinden, vasküler/endokrin/ürolojik/jinekolojik nedenlerden ayırt etmek için hekim değerlendirmesi gerekir.',
      'Soykan (2004, PMID: 15175639) Türkçe geçerlik ve güvenirlik çalışması genel psikiyatri popülasyonunda değil, son dönem böbrek yetmezliği (hemodiyaliz) hastalarında yapılmıştır.'
    ],
    questions: [
      { id: 1, text: 'Alan 1 — Cinsel İstek (Dürtü) Düzeyi (1–6 puanlı değerlendirme alanı; tam madde metni telif korumalıdır)', options: [] },
      { id: 2, text: 'Alan 2 — Psikolojik Cinsel Uyarılma Kolaylığı (1–6 puanlı değerlendirme alanı)', options: [] },
      { id: 3, text: 'Alan 3 (3A Erkek / 3B Kadın) — Fizyolojik Yanıt: Sertleşme (3A) veya Vajinal Lubrikasyon (3B) (1–6 puanlı değerlendirme alanı)', options: [] },
      { id: 4, text: 'Alan 4 — Orgazma Ulaşma Kolaylığı (1–6 puanlı değerlendirme alanı)', options: [] },
      { id: 5, text: 'Alan 5 — Orgazm Doyumu / Tatmin Düzeyi (1–6 puanlı değerlendirme alanı)', options: [] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 0, severity: 'Referans Eşik: Negatif Tarama Kriteri (McGahuey ve ark., 2000)', actionAdvice: 'Toplam puan <19, hiçbir madde >=5 değil ve >=4 olan madde sayısı <3 ise ASEX pozitiflik eşiği altındadır.' },
      { minScore: 1, maxScore: 1, severity: 'Referans Eşik: Pozitif Tarama Kriteri (Olası Cinsel İşlev Bozukluğu)', actionAdvice: 'McGahuey ve ark. (2000) pozitiflik ölçütü: Toplam >=19 VEYA en az 1 maddede >=5 VEYA en az 3 maddede >=4. İlaç yan etkisi, primer psikiyatrik durum ve tıbbi nedenler hekim tarafından ayırt edilmelidir.' }
    ],
    reference: 'McGahuey CA, Gelenberg AJ, Laukes CA, et al. The Arizona Sexual Experience Scale (ASEX). J Sex Marital Ther. 2000;26(1):25-40; Soykan A. Int J Impot Res. 2004;16(6):531-534 (PMID: 15175639).',
    references: [
      'McGahuey CA, Gelenberg AJ, Laukes CA, et al. J Sex Marital Ther. 2000;26(1):25-40.',
      'Soykan A. Int J Impot Res. 2004;16(6):531-534 (PMID: 15175639).'
    ]
  }
];
