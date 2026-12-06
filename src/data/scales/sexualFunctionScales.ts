import { ClinicalScale } from '../../types';

export const SEXUAL_FUNCTION_SCALES: ClinicalScale[] = [
  {
    id: 'asex',
    code: 'ACYÖ / ASEX',
    name: 'Arizona Cinsel Yaşantılar Ölçeği (ACYÖ / ASEX)',
    officialName: 'Arizona Sexual Experiences Scale (ASEX)',
    officialVersion: '5 Maddelik Tam Öz-Bildirim Ölçeği (Erkek 3A / Kadın 3B Cinsiyet Uyarlamalı; 5–30 Puan)',
    officialItemCount: 5,
    administrationType: 'Öz-bildirim',
    targetPopulation: 'Psikotrop tedavi gören veya cinsel işlev yakınması olan erişkinler',
    ageRange: '18+ yaş',
    category: 'Cinsel İşlev Ölçekleri',
    targetCondition: 'Cinsel İşlev Bozukluğu Taraması',
    description:
      'Cinsel dürtü, psikolojik uyarılma, fizyolojik yanıt (erkeklerde ereksiyon [3A] / kadınlarda vajinal ıslanma [3B]), orgazm kolaylığı ve orgazm doyumunu 5 maddede (1–6 puan) ölçen ölçek. McGahuey ve ark. (2000) pozitiflik ölçütü: Toplam >= 19 VEYA herhangi bir madde >= 5 VEYA herhangi üç madde >= 4.',
    timeframe: 'Son 1 hafta (bugün dahil)',
    turkishFormStatus: 'Tam ve geçerli açık form',
    turkishValidationRef: 'Soykan A. The reliability and validity of Arizona Sexual Experiences Scale in Turkish ESRD patients undergoing hemodialysis. Int J Impot Res. 2004;16(6):531-534 (genel psikiyatri dışı örneklem notu ile).',
    licenseNote: 'McGahuey CA, Gelenberg AJ, Laukes CA, et al. (2000) — akademik ve klinik kullanımda atıf ile değerlendirilir; ticari kullanım izin koşullarına tabidir.',
    scoringEnabled: true,
    validationStatus: 'active',
    scoringMode: 'asex_criteria',
    missingItemRule: 'McGahuey (2000) 3 ölçütlü pozitiflik algoritması için 5 maddenin tamamı yanıtlanmalıdır.',
    limitations: [
      'Orijinal ASEX\'te 3. madde biyolojik cinsiyete göre iki ayrı formda sorulur (Erkek 3A: ereksiyon; Kadın 3B: vajinal lubrikasyon).',
      'ASEX cinsel işlev bozukluğu taramasıdır; ilaca bağlı yan etkiyi depresyonun kendi cinsel isteksizliğinden, vasküler/endokrin/ürolojik/jinekolojik nedenlerden ayırt etmek için hekim değerlendirmesi gerekir.',
      'Soykan (2004) Türkçe geçerlik çalışması hemodiyaliz hastalarında yapılmıştır.'
    ],
    questions: [
      { id: 1, text: 'Cinsel isteğiniz ne kadar güçlüdür?', options: [{ label: '1: Aşırı güçlü', value: 1 }, { label: '2: Çok güçlü', value: 2 }, { label: '3: Biraz güçlü', value: 3 }, { label: '4: Biraz zayıf', value: 4 }, { label: '5: Çok zayıf', value: 5 }, { label: '6: Hiç cinsel istek yok', value: 6 }] },
      { id: 2, text: 'Ne kadar kolay cinsel olarak uyarılırsınız (tahrik olursunuz)?', options: [{ label: '1: Aşırı kolay', value: 1 }, { label: '2: Çok kolay', value: 2 }, { label: '3: Biraz kolay', value: 3 }, { label: '4: Biraz zor', value: 4 }, { label: '5: Çok zor', value: 5 }, { label: '6: Asla uyarılamıyorum', value: 6 }] },
      { id: 3, text: '3A (Erkek): Penisinizde sertleşme / 3B (Kadın): Vajinal ıslanma (kayganlık) ne kadar kolay sağlanıp sürdürülebilmektedir?', options: [{ label: '1: Aşırı kolay', value: 1 }, { label: '2: Çok kolay', value: 2 }, { label: '3: Biraz kolay', value: 3 }, { label: '4: Biraz zor', value: 4 }, { label: '5: Çok zor', value: 5 }, { label: '6: Hiç olmuyor', value: 6 }] },
      { id: 4, text: 'Ne kadar kolay orgazma (boşalma/doyum) ulaşıyorsunuz?', options: [{ label: '1: Aşırı kolay', value: 1 }, { label: '2: Çok kolay', value: 2 }, { label: '3: Biraz kolay', value: 3 }, { label: '4: Biraz zor', value: 4 }, { label: '5: Çok zor', value: 5 }, { label: '6: Asla orgazm olamıyorum', value: 6 }] },
      { id: 5, text: 'Orgazmlarınız ne kadar tatmin edicidir?', options: [{ label: '1: Aşırı tatmin edici', value: 1 }, { label: '2: Çok tatmin edici', value: 2 }, { label: '3: Biraz tatmin edici', value: 3 }, { label: '4: Pek tatmin etmiyor', value: 4 }, { label: '5: Hiç tatmin etmiyor', value: 5 }, { label: '6: Orgazm olamıyorum', value: 6 }] }
    ],
    interpretation: [
      { minScore: 0, maxScore: 0, severity: 'Negatif ASEX Taraması (Klinik Disfonksiyon Ölçütleri Karşılanmadı)', actionAdvice: 'Toplam puan <19, hiçbir madde >=5 değil ve >=4 olan madde sayısı <3 olduğundan ASEX pozitiflik eşiği altındadır. Yakınma varsa klinik görüşme yapılabilir.' },
      { minScore: 1, maxScore: 1, severity: 'Pozitif ASEX Taraması (Olası Cinsel İşlev Bozukluğu)', actionAdvice: 'McGahuey ve ark. (2000) ölçütlerinden en az biri karşılanmıştır (Toplam >=19 VEYA en az 1 maddede >=5 VEYA en az 3 maddede >=4). Altta yatan ilaç yan etkisi, primer psikiyatrik durum ve tıbbi nedenlerin değerlendirilmesi ve olası tedavi seçeneklerinin planlanması için hekim görüşmesi önerilir.' }
    ],
    reference: 'McGahuey CA, Gelenberg AJ, Laukes CA, et al. The Arizona Sexual Experience Scale (ASEX). J Sex Marital Ther. 2000;26(1):25-40; Soykan A. Int J Impot Res. 2004.',
    references: [
      'McGahuey CA, Gelenberg AJ, Laukes CA, et al. J Sex Marital Ther. 2000;26(1):25-40.',
      'Soykan A. Int J Impot Res. 2004;16(6):531-534.'
    ]
  }
];
