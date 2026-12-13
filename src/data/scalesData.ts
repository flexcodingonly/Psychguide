import { ClinicalScale } from '../types';
import { MULTI_CONDITION_SCALES } from './scales/multiConditionScales';
import { DEPRESSION_SCALES } from './scales/depressionScales';
import { ANXIETY_SCALES } from './scales/anxietyScales';
import { PSYCHOSIS_SCALES } from './scales/psychosisScales';
import { OCD_SCALES } from './scales/ocdScales';
import { TRAUMA_SCALES } from './scales/traumaScales';
import { ADDICTION_SCALES } from './scales/addictionScales';
import { SCHEMA_SCALES } from './scales/schemaScales';
import { COGNITIVE_SCALES } from './scales/cognitiveScales';
import { ADHD_MANIA_SCALES } from './scales/adhdManiaScales';
import { SEXUAL_FUNCTION_SCALES } from './scales/sexualFunctionScales';
import { PERSONALITY_SCALES } from './scales/personalityScales';

export const SCALES_DATA: ClinicalScale[] = [
  ...MULTI_CONDITION_SCALES,
  ...DEPRESSION_SCALES,
  ...ANXIETY_SCALES,
  ...PSYCHOSIS_SCALES,
  ...OCD_SCALES,
  ...TRAUMA_SCALES,
  ...ADDICTION_SCALES,
  ...SCHEMA_SCALES,
  ...COGNITIVE_SCALES,
  ...ADHD_MANIA_SCALES,
  ...SEXUAL_FUNCTION_SCALES,
  ...PERSONALITY_SCALES
];

export interface ScaleCategoryMeta {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
}

export const SCALE_CATEGORIES: ScaleCategoryMeta[] = [
  { id: 'all', name: 'Tüm Ölçekler', shortLabel: 'Tümü', description: 'Klinik değerlendirmede kullanılan ölçekler (tam açık formlarda puanlama aktif; eksik veya telifli formlarda yalnızca bilgilendirme modu)' },
  { id: 'Çoklu Durum Ölçekleri', name: 'Çoklu Durum Ölçekleri', shortLabel: 'Çoklu Durum', description: 'CGI (aktif), BFCRS, DRS-R-98, HADS, SCL-90-R, SMMT/MMSE (bilgilendirme)' },
  { id: 'Depresyon Ölçekleri', name: 'Depresyon Ölçekleri', shortLabel: 'Depresyon', description: 'PHQ-9 ve EDSDÖ (aktif), BSS, HAM-D-17, MADRS, GDS-30 (bilgilendirme)' },
  { id: 'Anksiyete Ölçekleri', name: 'Anksiyete Ölçekleri', shortLabel: 'Anksiyete', description: 'GAD-7 (aktif), BAI, HAM-A, PDSS, PHQ-15, SASC-R (bilgilendirme)' },
  { id: 'Psikoz Ölçekleri', name: 'Psikoz Ölçekleri', shortLabel: 'Psikoz', description: 'İçgörü (SAI/SUMD), BPRS, PANSS (bilgilendirme)' },
  { id: 'Obsesif Kompulsif Bozukluk (OKB) Ölçekleri', name: 'Obsesif Kompulsif Bozukluk (OKB)', shortLabel: 'OKB', description: 'Y-BOCS ve Ç-YBOCS (bilgilendirme)' },
  { id: 'Travma Ölçekleri', name: 'Travma Ölçekleri', shortLabel: 'Travma & Dissosiyasyon', description: 'CAPS-5, CTQ-28, DBGÇ/DDIS, ICG, LEC-5 (bilgilendirme)' },
  { id: 'Bağımlılık Ölçekleri', name: 'Bağımlılık Ölçekleri', shortLabel: 'Bağımlılık', description: 'FNBT (aktif), AUDIT, CIWA-Ar, DAST-10 (bilgilendirme)' },
  { id: 'Şema Ölçekleri', name: 'Şema Ölçekleri', shortLabel: 'Şema Terapisi', description: 'YSÖ-KF3, BCSL, PBQ-KF (bilgilendirme)' },
  { id: 'Bilişsel Değerlendirme Ölçekleri', name: 'Bilişsel Değerlendirme Ölçekleri', shortLabel: 'Bilişsel Değerlendirme', description: 'TAF / Düşünce Özellikleri Özeti (bilgilendirme)' },
  { id: 'DEHB Ölçekleri', name: 'DEHB Ölçekleri', shortLabel: 'DEHB', description: 'WHO ASRS-v1.1 Bölüm A Tarama (aktif gölgeli kutu kuralı)' },
  { id: 'Mani Ölçekleri', name: 'Mani Ölçekleri', shortLabel: 'Mani / Bipolar', description: 'Young Mani Derecelendirme Ölçeği YMRS-11 (bilgilendirme)' },
  { id: 'Cinsel İşlev Ölçekleri', name: 'Cinsel İşlev Ölçekleri', shortLabel: 'Cinsel İşlev', description: 'Arizona Cinsel Yaşantılar Ölçeği ACYÖ/ASEX (bilgilendirme / telif kısıtlı özet)' },
  { id: 'Kişilik Ölçekleri', name: 'Kişilik Ölçekleri', shortLabel: 'Kişilik Bozuklukları', description: 'BEST ve PID-5 (bilgilendirme)' }
];
