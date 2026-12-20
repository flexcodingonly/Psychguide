// src/data/clinicalConnections.ts
// Lightweight cross-module clinical connection utilities linking MedCalc Hub, LabAtlas, MedPsych Nexus,
// existing Clinical Psychiatry disorders/medications, and Prescribing Assistant.

import type { AppLanguage, NavSection, UserPortalMode } from '../types';

export type SemanticRelationClass =
  | 'associated_condition'
  | 'differential_diagnosis'
  | 'clinical_monitoring'
  | 'educational_relevance'
  | 'treatment_relationship'
  | 'drug_safety'
  | 'established_causal';

export interface ClinicalConnectionLink {
  id: string;
  module: 'medcalc' | 'lab' | 'medpsych' | 'disorder' | 'medication' | 'prescribing' | 'symptom' | 'scale';
  labelTr: string;
  labelEn: string;
  trHref: string;
  enHref: string;
  portal: UserPortalMode;
  section?: NavSection;
  targetId?: string;
  relationClass?: SemanticRelationClass;
}

export function buildMedCalcLink(
  id: string,
  trSlug: string,
  enSlug: string,
  labelTr: string,
  labelEn: string,
  relationClass: SemanticRelationClass = 'clinical_monitoring'
): ClinicalConnectionLink {
  return {
    id,
    module: 'medcalc',
    labelTr,
    labelEn,
    trHref: `/klinik/hesaplayicilar/${encodeURIComponent(trSlug)}`,
    enHref: `/en/clinical/medcalc/${encodeURIComponent(enSlug)}`,
    portal: 'medcalc_hub',
    targetId: trSlug,
    relationClass
  };
}

export function buildExistingCalcLink(
  id: string,
  labelTr: string,
  labelEn: string,
  relationClass: SemanticRelationClass = 'clinical_monitoring'
): ClinicalConnectionLink {
  return {
    id,
    module: 'medcalc',
    labelTr,
    labelEn,
    trHref: '/klinik/tablolar',
    enHref: '/en/clinical/calculators',
    portal: 'professional',
    section: 'tables',
    targetId: id,
    relationClass
  };
}

export function buildLabAtlasLink(
  id: string,
  trSlug: string,
  enSlug: string,
  labelTr: string,
  labelEn: string,
  relationClass: SemanticRelationClass = 'clinical_monitoring'
): ClinicalConnectionLink {
  return {
    id,
    module: 'lab',
    labelTr,
    labelEn,
    trHref: `/klinik/laboratuvar/${encodeURIComponent(trSlug)}`,
    enHref: `/en/clinical/laboratory/${encodeURIComponent(enSlug)}`,
    portal: 'lab_atlas',
    targetId: trSlug,
    relationClass
  };
}

export function buildMedPsychLink(
  id: string,
  trSlug: string,
  enSlug: string,
  labelTr: string,
  labelEn: string,
  relationClass: SemanticRelationClass = 'differential_diagnosis'
): ClinicalConnectionLink {
  return {
    id,
    module: 'medpsych',
    labelTr,
    labelEn,
    trHref: `/klinik/sistemik-tip/${encodeURIComponent(trSlug)}`,
    enHref: `/en/clinical/systemic-medicine/${encodeURIComponent(enSlug)}`,
    portal: 'medpsych_nexus',
    targetId: trSlug,
    relationClass
  };
}

export function buildDisorderLink(
  id: string,
  labelTr: string,
  labelEn: string,
  relationClass: SemanticRelationClass = 'differential_diagnosis'
): ClinicalConnectionLink {
  return {
    id,
    module: 'disorder',
    labelTr,
    labelEn,
    trHref: `/klinik/tanilar/${encodeURIComponent(id)}`,
    enHref: `/en/clinical/disorders/${encodeURIComponent(id)}`,
    portal: 'professional',
    section: 'disorders',
    targetId: id,
    relationClass
  };
}

export function buildMedicationLink(
  id: string,
  labelTr: string,
  labelEn: string,
  relationClass: SemanticRelationClass = 'treatment_relationship'
): ClinicalConnectionLink {
  return {
    id,
    module: 'medication',
    labelTr,
    labelEn,
    trHref: `/klinik/tedaviler/${encodeURIComponent(id)}`,
    enHref: `/en/clinical/medications/${encodeURIComponent(id)}`,
    portal: 'professional',
    section: 'treatments',
    targetId: id,
    relationClass
  };
}

export function buildPrescribingLink(
  medId: string,
  labelTr: string,
  labelEn: string,
  relationClass: SemanticRelationClass = 'drug_safety'
): ClinicalConnectionLink {
  return {
    id: medId,
    module: 'prescribing',
    labelTr,
    labelEn,
    trHref: `/receteleme-asistani?drug=${encodeURIComponent(medId)}`,
    enHref: `/en/prescribing-assistant?drug=${encodeURIComponent(medId)}`,
    portal: 'prescribing_assistant',
    targetId: medId,
    relationClass
  };
}

export function buildSymptomLink(
  trSlug: string,
  enSlug: string,
  labelTr: string,
  labelEn: string,
  relationClass: SemanticRelationClass = 'educational_relevance'
): ClinicalConnectionLink {
  return {
    id: trSlug,
    module: 'symptom',
    labelTr,
    labelEn,
    trHref: `/bireysel/belirtiler/${encodeURIComponent(trSlug)}`,
    enHref: `/en/everyone/symptoms/${encodeURIComponent(enSlug)}`,
    portal: 'patient',
    targetId: `belirtiler/${trSlug}`,
    relationClass
  };
}

export function buildScaleLink(
  id: string,
  labelTr: string,
  labelEn: string,
  relationClass: SemanticRelationClass = 'clinical_monitoring'
): ClinicalConnectionLink {
  return {
    id,
    module: 'scale',
    labelTr,
    labelEn,
    trHref: `/klinik/olcekler/${encodeURIComponent(id)}`,
    enHref: `/en/clinical/scales/${encodeURIComponent(id)}`,
    portal: 'professional',
    section: 'scales',
    targetId: id,
    relationClass
  };
}

export function getConnectionHref(link: ClinicalConnectionLink, lang: AppLanguage): string {
  return lang === 'en' ? link.enHref : link.trHref;
}

export function getConnectionLabel(link: ClinicalConnectionLink, lang: AppLanguage): string {
  return lang === 'en' ? link.labelEn : link.labelTr;
}

export const SYMPTOM_DISCOVERY_CONNECTIONS: Record<string, ClinicalConnectionLink[]> = {
  'anhedoni-nedir': [
    buildDisorderLink('mdd', 'Ayırıcı Değerlendirme: Majör Depresif Bozukluk', 'Differential Context: Major Depressive Disorder', 'differential_diagnosis'),
    buildDisorderLink('bipolar', 'Bipolar Depresyon Ayırıcı Tanısı', 'Bipolar Depression Differential Diagnosis', 'differential_diagnosis'),
    buildScaleLink('phq9', 'PHQ-9 Depresyon Tarama Ölçeği', 'PHQ-9 Depression Screening Scale', 'clinical_monitoring'),
    buildMedPsychLink('hypothyroidism', 'hipotiroidi', 'hypothyroidism', 'MedPsych: Hipotiroidi ve Duygudurum', 'MedPsych: Hypothyroidism & Mood', 'differential_diagnosis')
  ],
  'intruzif-dusunce': [
    buildDisorderLink('ocd', 'Obsesif-Kompulsif Bozukluk (OKB)', 'Obsessive-Compulsive Disorder (OCD)', 'differential_diagnosis'),
    buildSymptomLink('obsesyon-nedir', 'what-is-obsession', 'Obsesyon Nedir?', 'What Is an Obsession?', 'educational_relevance'),
    buildDisorderLink('gad', 'Yaygın Anksiyete Bozukluğu', 'Generalized Anxiety Disorder', 'differential_diagnosis'),
    buildDisorderLink('ptsd', 'Travma Sonrası Stres Bozukluğu (TSSB)', 'Post-Traumatic Stress Disorder (PTSD)', 'differential_diagnosis')
  ],
  'obsesyon-nedir': [
    buildDisorderLink('ocd', 'Obsesif-Kompulsif Bozukluk (OKB) Tanı Rehberi', 'Obsessive-Compulsive Disorder (OCD) Guide', 'differential_diagnosis'),
    buildSymptomLink('intruzif-dusunce', 'intrusive-thoughts', 'İntruzif (İstemsiz) Düşünceler', 'Intrusive Thoughts', 'educational_relevance'),
    buildScaleLink('gad7', 'GAD-7 Anksiyete Ölçeği', 'GAD-7 Anxiety Scale', 'clinical_monitoring')
  ],
  'dikkat-eksikligi': [
    buildDisorderLink('adhd', 'DEHB Klinik Tanı Rehberi', 'ADHD Clinical Diagnostic Guide', 'differential_diagnosis'),
    buildScaleLink('asrs', 'ASRS-v1.1 Erişkin DEHB Tarama Ölçeği', 'ASRS-v1.1 Adult ADHD Screener', 'clinical_monitoring'),
    buildMedPsychLink('obstructive-sleep-apnea', 'obstruktif-uyku-apnesi', 'obstructive-sleep-apnea', 'MedPsych: Obstrüktif Uyku Apnesi', 'MedPsych: Obstructive Sleep Apnea', 'differential_diagnosis'),
    buildMedPsychLink('hypothyroidism', 'hipotiroidi', 'hypothyroidism', 'MedPsych: Hipotiroidi & Bilişsel Sis', 'MedPsych: Hypothyroidism & Cognitive Fog', 'differential_diagnosis')
  ],
  'beyin-sisi': [
    buildMedPsychLink('hypothyroidism', 'hipotiroidi', 'hypothyroidism', 'MedPsych: Hipotiroidi & Bilişsel Yavaşlama', 'MedPsych: Hypothyroidism & Cognitive Slowing', 'differential_diagnosis'),
    buildLabAtlasLink('ferritin', 'ferritin', 'ferritin', 'LabAtlas: Ferritin & Demir Eksikliği', 'LabAtlas: Ferritin & Iron Deficiency', 'clinical_monitoring'),
    buildLabAtlasLink('vitamin-b12', 'b12-vitamini', 'vitamin-b12', 'LabAtlas: B12 Vitamini', 'LabAtlas: Vitamin B12', 'clinical_monitoring'),
    buildMedPsychLink('obstructive-sleep-apnea', 'obstruktif-uyku-apnesi', 'obstructive-sleep-apnea', 'MedPsych: Uyku Apnesi & Gündüz Bilişi', 'MedPsych: Sleep Apnea & Cognition', 'differential_diagnosis')
  ],
  'panik-atak': [
    buildDisorderLink('panic', 'Panik Bozukluk Klinik Rehberi', 'Panic Disorder Clinical Guide', 'differential_diagnosis'),
    buildDisorderLink('gad', 'Yaygın Anksiyete Bozukluğu', 'Generalized Anxiety Disorder', 'associated_condition'),
    buildMedPsychLink('arrhythmias-palpitations', 'aritmiler-carpinti-anksiyete', 'arrhythmias-palpitations-anxiety', 'MedPsych: Aritmi, Çarpıntı & Panik Ayrımı', 'MedPsych: Arrhythmias vs Panic', 'differential_diagnosis'),
    buildMedPsychLink('hyperthyroidism', 'hipertiroidi', 'hyperthyroidism', 'MedPsych: Hipertiroidi Ayırıcı Tanısı', 'MedPsych: Hyperthyroidism Differential', 'differential_diagnosis')
  ],
  'uykusuzluk': [
    buildDisorderLink('insomnia', 'İnsomni Bozukluğu Tanı Rehberi', 'Insomnia Disorder Clinical Guide', 'differential_diagnosis'),
    buildDisorderLink('mdd', 'Depresyon ve Uyku Mimarisi', 'Depression & Sleep Architecture', 'associated_condition'),
    buildMedPsychLink('obstructive-sleep-apnea', 'obstruktif-uyku-apnesi', 'obstructive-sleep-apnea', 'MedPsych: Obstrüktif Uyku Apnesi', 'MedPsych: Obstructive Sleep Apnea', 'differential_diagnosis'),
    buildMedPsychLink('restless-legs-syndrome', 'huzursuz-bacak-sendromu', 'restless-legs-syndrome', 'MedPsych: Huzursuz Bacak Sendromu', 'MedPsych: Restless Legs Syndrome', 'differential_diagnosis')
  ],
  'dissosiyasyon-nedir': [
    buildDisorderLink('ptsd', 'TSSB ve Travma İlişkili Dissosiyasyon', 'PTSD & Trauma-Related Dissociation', 'associated_condition'),
    buildDisorderLink('borderline', 'Borderline Kişilik Bozukluğu', 'Borderline Personality Disorder', 'associated_condition'),
    buildMedPsychLink('epilepsy', 'epilepsi-psikiyatri', 'epilepsy-psychiatry', 'MedPsych: Epilepsi & Temporal Lob Ayırıcı Tanısı', 'MedPsych: Epilepsy Differential', 'differential_diagnosis')
  ],
  'depersonalizasyon-nedir': [
    buildDisorderLink('panic', 'Panik Bozuklukta Depersonalizasyon', 'Depersonalization in Panic Disorder', 'associated_condition'),
    buildDisorderLink('ptsd', 'Travma Sonrası Stres Bozukluğu', 'Post-Traumatic Stress Disorder', 'associated_condition'),
    buildMedPsychLink('epilepsy', 'epilepsi-psikiyatri', 'epilepsy-psychiatry', 'MedPsych: Nörolojik Ayırıcı Tanı (Epilepsi)', 'MedPsych: Neurological Differential (Epilepsy)', 'differential_diagnosis')
  ],
  'ruminasyon-nedir': [
    buildDisorderLink('mdd', 'Majör Depresif Bozukluk', 'Major Depressive Disorder', 'associated_condition'),
    buildDisorderLink('gad', 'Yaygın Anksiyete Bozukluğu', 'Generalized Anxiety Disorder', 'associated_condition'),
    buildScaleLink('phq9', 'PHQ-9 Belirti Tarama Ölçeği', 'PHQ-9 Symptom Screening Scale', 'clinical_monitoring')
  ],
  'katatoni-nedir': [
    buildDisorderLink('schizophrenia', 'Şizofreni & Katatonik Özellikler', 'Schizophrenia & Catatonic Features', 'associated_condition'),
    buildDisorderLink('bipolar', 'Bipolar Bozukluk', 'Bipolar Disorder', 'associated_condition'),
    buildMedPsychLink('autoimmune-encephalitis', 'otoimmun-ensefalit', 'autoimmune-encephalitis', 'MedPsych: Otoimmün Ensefalit Ayırıcı Tanısı', 'MedPsych: Autoimmune Encephalitis', 'differential_diagnosis'),
    buildSymptomLink('kardiyak-elektrokonvulsif-tedavi-mitleri', 'ect-myths-vs-modern-anesthesia-evidence', 'Elektrokonvülsif Terapi (EKT) Kanıt Özeti', 'Electroconvulsive Therapy (ECT) Evidence', 'treatment_relationship')
  ],
  'deliryum-nedir': [
    buildDisorderLink('delirium', 'Deliryum Klinik Tanı Rehberi', 'Delirium Clinical Guide', 'differential_diagnosis'),
    buildMedPsychLink('delirium-systemic-ddx', 'deliryum-sistemik-ayirici-tani', 'delirium-systemic-differential-diagnosis', 'MedPsych: Deliryum Sistemik Ayırıcı Tanısı', 'MedPsych: Delirium Systemic Workup', 'differential_diagnosis'),
    buildLabAtlasLink('sodium', 'sodyum', 'sodium', 'LabAtlas: Sodyum & Hiponatremi', 'LabAtlas: Sodium & Hyponatremia', 'clinical_monitoring')
  ],
  'akatizi-nedir': [
    buildMedicationLink('aripiprazole', 'Aripiprazol Monografı', 'Aripiprazole Monograph', 'drug_safety'),
    buildMedicationLink('haloperidol', 'Haloperidol Monografı', 'Haloperidol Monograph', 'drug_safety'),
    buildLabAtlasLink('ferritin', 'ferritin', 'ferritin', 'LabAtlas: Ferritin (Akatizi Risk Faktörü)', 'LabAtlas: Ferritin (Akathisia Risk Factor)', 'clinical_monitoring')
  ],
  'duygu-duzenleme-guclugu': [
    buildDisorderLink('borderline', 'Borderline Kişilik Bozukluğu', 'Borderline Personality Disorder', 'associated_condition'),
    buildDisorderLink('adhd', 'Dikkat Eksikliği Hiperaktivite Bozukluğu', 'Attention-Deficit/Hyperactivity Disorder', 'differential_diagnosis'),
    buildDisorderLink('ptsd', 'Travma Sonrası Stres Bozukluğu', 'Post-Traumatic Stress Disorder', 'differential_diagnosis')
  ],
  'hipervijilans-nedir': [
    buildDisorderLink('ptsd', 'Travma Sonrası Stres Bozukluğu (TSSB)', 'Post-Traumatic Stress Disorder (PTSD)', 'associated_condition'),
    buildDisorderLink('gad', 'Yaygın Anksiyete Bozukluğu', 'Generalized Anxiety Disorder', 'differential_diagnosis'),
    buildScaleLink('gad7', 'GAD-7 Anksiyete Tarama Ölçeği', 'GAD-7 Anxiety Screening Scale', 'clinical_monitoring')
  ],
  'reddedilme-duyarliligi': [
    buildDisorderLink('adhd', 'DEHB ve Duygusal Tepkisellik', 'ADHD & Emotional Reactivity', 'associated_condition'),
    buildDisorderLink('social_anxiety', 'Sosyal Anksiyete Bozukluğu', 'Social Anxiety Disorder', 'differential_diagnosis'),
    buildDisorderLink('mdd', 'Atipik Özellikli Depresyon', 'Depression With Atypical Features', 'differential_diagnosis')
  ],
  'psikiyatri-nedir': [
    buildDisorderLink('mdd', 'Majör Depresif Bozukluk', 'Major Depressive Disorder', 'educational_relevance'),
    buildDisorderLink('gad', 'Yaygın Anksiyete Bozukluğu', 'Generalized Anxiety Disorder', 'educational_relevance'),
    buildScaleLink('phq9', 'PHQ-9 Tarama Ölçeği', 'PHQ-9 Screening Scale', 'clinical_monitoring')
  ],
  'psikiyatrist-nedir': [
    buildDisorderLink('bipolar', 'Bipolar Bozukluk Tanı Rehberi', 'Bipolar Disorder Clinical Guide', 'educational_relevance'),
    buildMedicationLink('sertraline', 'Sertralin Farmakoloji Monografı', 'Sertraline Pharmacology Monograph', 'treatment_relationship'),
    buildMedPsychLink('hypothyroidism', 'hipotiroidi', 'hypothyroidism', 'MedPsych: Tıbbi Ayırıcı Tanı', 'MedPsych: Medical Differential Diagnosis', 'differential_diagnosis')
  ],
  'psikiyatrist-psikolog-farki': [
    buildDisorderLink('mdd', 'Depresif Bozukluklar', 'Depressive Disorders', 'educational_relevance'),
    buildDisorderLink('ocd', 'Obsesif-Kompulsif Bozukluk', 'Obsessive-Compulsive Disorder', 'educational_relevance'),
    buildScaleLink('gad7', 'GAD-7 Klinik Ölçeği', 'GAD-7 Clinical Scale', 'clinical_monitoring')
  ],
  'psikiyatri-neye-bakar': [
    buildDisorderLink('panic', 'Panik Bozukluk', 'Panic Disorder', 'educational_relevance'),
    buildDisorderLink('adhd', 'Dikkat Eksikliği Hiperaktivite Bozukluğu (DEHB)', 'ADHD', 'educational_relevance'),
    buildDisorderLink('insomnia', 'Uyku Bozuklukları (İnsomni)', 'Insomnia Disorder', 'educational_relevance')
  ],
  'kardiyak-paraklinik-parafazi-konfab': [
    buildDisorderLink('schizophrenia', 'Şizofreni & Formal Düşünce Bozukluğu', 'Schizophrenia & Formal Thought Disorder', 'differential_diagnosis'),
    buildDisorderLink('bipolar', 'Bipolar Mani & Fikir Uçuşması', 'Bipolar Mania & Flight of Ideas', 'differential_diagnosis'),
    buildSymptomLink('cagrisim-gevsekligi', 'loosening-of-associations', 'Çağrışım Gevşekliği (A–Z Rehberi)', 'Loosening of Associations (A–Z)', 'educational_relevance')
  ],
  'cagrisim-gevsekligi': [
    buildSymptomLink('kardiyak-paraklinik-parafazi-konfab', 'tangential-vs-circumstantial-vs-derailment', 'Formal Düşünce Bozukluğu MSE Karşılaştırması', 'Formal Thought Disorder MSE Comparison', 'educational_relevance'),
    buildDisorderLink('schizophrenia', 'Şizofreni Spektrumu Tanı Rehberi', 'Schizophrenia Spectrum Clinical Guide', 'differential_diagnosis'),
    buildSymptomLink('fikir-ucusmasi', 'flight-of-ideas', 'Fikir Uçuşması vs Çağrışım Gevşekliği', 'Flight of Ideas vs Loosening', 'differential_diagnosis')
  ],
  'kardiyak-elektrokonvulsif-tedavi-mitleri': [
    buildDisorderLink('mdd', 'Dirençli Depresyon & Tedavi Seçenekleri', 'Major Depressive Disorder Clinical Guide', 'treatment_relationship'),
    buildDisorderLink('bipolar', 'Bipolar Bozukluk & Ağır Mani/Depresyon', 'Bipolar Disorder Clinical Guide', 'treatment_relationship'),
    buildSymptomLink('katatoni-nedir', 'what-is-catatonia', 'Katatoni & Acil EKT Endikasyonları', 'Catatonia & Urgent ECT Indications', 'treatment_relationship')
  ],
  'fonksiyonel-norolojik-bozukluk-fnd': [
    buildDisorderLink('fnd_conversion', 'Fonksiyonel Nörolojik Bozukluk (FND) Klinik Tanı', 'Functional Neurological Disorder (FND) Guide', 'differential_diagnosis'),
    buildMedPsychLink('epilepsy', 'epilepsi-psikiyatri', 'epilepsy-psychiatry', 'MedPsych: Epilepsi & PNES Ayırıcı Tanısı', 'MedPsych: Epilepsy vs PNES Differential', 'differential_diagnosis'),
    buildSymptomLink('dissosiyasyon-nedir', 'what-is-dissociation', 'Dissosiyasyon & Konversiyon İlişkisi', 'Dissociation & Functional Symptoms', 'educational_relevance')
  ],
  'salience-agi-belirginlik': [
    buildSymptomLink('varsayilan-mod-agi-dmn', 'default-mode-network-dmn', 'Varsayılan Mod Ağı (DMN) & Ruminasyon', 'Default Mode Network (DMN)', 'educational_relevance'),
    buildSymptomLink('yurutucu-kontrol-agi-cen', 'central-executive-network-dlpfc', 'Yürütücü Kontrol Ağı (CEN / dlPFC)', 'Central Executive Network (CEN)', 'educational_relevance'),
    buildDisorderLink('schizophrenia', 'Şizofreni & Aberran Belirginlik Hipotezi', 'Schizophrenia & Aberrant Salience', 'educational_relevance')
  ]
};

export const DISORDER_CLINICAL_CONNECTIONS: Record<string, ClinicalConnectionLink[]> = {
  mdd: [
    buildScaleLink('phq9', 'PHQ-9 Depresyon Şiddet Ölçeği', 'PHQ-9 Depression Severity Scale', 'clinical_monitoring'),
    buildLabAtlasLink('tsh', 'tsh', 'tsh', 'LabAtlas: TSH (Tiroid Dışlaması)', 'LabAtlas: TSH (Thyroid Rule-Out)', 'differential_diagnosis'),
    buildLabAtlasLink('ferritin', 'ferritin', 'ferritin', 'LabAtlas: Ferritin', 'LabAtlas: Ferritin', 'differential_diagnosis'),
    buildMedPsychLink('hypothyroidism', 'hipotiroidi', 'hypothyroidism', 'MedPsych: Hipotiroidi & Depresyon', 'MedPsych: Hypothyroidism & Depression', 'differential_diagnosis'),
    buildSymptomLink('anhedoni-nedir', 'what-is-anhedonia', 'Anhedoni Nedir?', 'What Is Anhedonia?', 'educational_relevance'),
    buildSymptomLink('kardiyak-elektrokonvulsif-tedavi-mitleri', 'ect-myths-vs-modern-anesthesia-evidence', 'Elektrokonvülsif Terapi (EKT) Kanıt Özeti', 'Electroconvulsive Therapy (ECT) Evidence', 'treatment_relationship')
  ],
  bipolar: [
    buildMedicationLink('lithium', 'Lityum Klinik Monografı', 'Lithium Clinical Monograph', 'treatment_relationship'),
    buildLabAtlasLink('lithium', 'lityum-duzeyi', 'lithium-level', 'LabAtlas: Serum Lityum TDM', 'LabAtlas: Serum Lithium TDM', 'clinical_monitoring'),
    buildLabAtlasLink('tsh', 'tsh', 'tsh', 'LabAtlas: TSH Tiroid İzlemi', 'LabAtlas: TSH Thyroid Monitoring', 'clinical_monitoring'),
    buildPrescribingLink('lithium', 'Reçeteleme Asistanı: Lityum', 'Prescribing Assistant: Lithium', 'drug_safety')
  ],
  bipolar2: [
    buildDisorderLink('mdd', 'Unipolar Depresyon Ayırıcı Tanısı', 'Unipolar Depression Differential', 'differential_diagnosis'),
    buildMedicationLink('quetiapine', 'Ketiapin Klinik Monografı', 'Quetiapine Clinical Monograph', 'treatment_relationship'),
    buildLabAtlasLink('hba1c', 'hba1c', 'hba1c', 'LabAtlas: HbA1c Metabolik İzlem', 'LabAtlas: HbA1c Metabolic Monitoring', 'clinical_monitoring')
  ],
  schizophrenia: [
    buildMedicationLink('clozapine', 'Klozapin Klinik Monografı', 'Clozapine Clinical Monograph', 'treatment_relationship'),
    buildLabAtlasLink('anc', 'mutlak-notrofil-sayisi-anc', 'absolute-neutrophil-count', 'LabAtlas: Mutlak Nötrofil Sayısı (ANC)', 'LabAtlas: Absolute Neutrophil Count (ANC)', 'clinical_monitoring'),
    buildLabAtlasLink('hba1c', 'hba1c', 'hba1c', 'LabAtlas: HbA1c Metabolik İzlem', 'LabAtlas: HbA1c Metabolic Monitoring', 'clinical_monitoring'),
    buildExistingCalcLink('qtc', 'QTc Hesaplayıcı (Bazett / Fridericia)', 'QTc Calculator (Bazett / Fridericia)', 'drug_safety'),
    buildSymptomLink('kardiyak-paraklinik-parafazi-konfab', 'tangential-vs-circumstantial-vs-derailment', 'Formal Düşünce Bozukluğu & MSE Karşılaştırması', 'Formal Thought Disorder & MSE Comparison', 'educational_relevance')
  ],
  fnd_conversion: [
    buildSymptomLink('fonksiyonel-norolojik-bozukluk-fnd', 'functional-neurological-disorder-fnd', 'Fonksiyonel Nörolojik Bozukluk (FND) Rehberi', 'Functional Neurological Disorder (FND) Guide', 'educational_relevance'),
    buildMedPsychLink('epilepsy', 'epilepsi-psikiyatri', 'epilepsy-psychiatry', 'MedPsych: Epilepsi & PNES Ayırıcı Tanısı', 'MedPsych: Epilepsy vs PNES Differential', 'differential_diagnosis'),
    buildSymptomLink('dissosiyasyon-nedir', 'what-is-dissociation', 'Dissosiyasyon & Konversiyon Spektrumu', 'Dissociation & Functional Symptoms', 'educational_relevance')
  ],
  gad: [
    buildScaleLink('gad7', 'GAD-7 Anksiyete Ölçeği', 'GAD-7 Anxiety Scale', 'clinical_monitoring'),
    buildMedPsychLink('hyperthyroidism', 'hipertiroidi', 'hyperthyroidism', 'MedPsych: Hipertiroidi Ayırıcı Tanısı', 'MedPsych: Hyperthyroidism Differential', 'differential_diagnosis'),
    buildMedicationLink('sertraline', 'Sertralin Monografı', 'Sertraline Monograph', 'treatment_relationship')
  ],
  panic: [
    buildSymptomLink('panik-atak', 'panic-attack', 'Panik Atak Rehberi', 'Panic Attack Guide', 'educational_relevance'),
    buildMedPsychLink('arrhythmias-palpitations', 'aritmiler-carpinti-anksiyete', 'arrhythmias-palpitations-anxiety', 'MedPsych: Aritmi ve Çarpıntı Ayırıcı Tanısı', 'MedPsych: Arrhythmia & Palpitation Differential', 'differential_diagnosis'),
    buildScaleLink('gad7', 'GAD-7 Tarama Ölçeği', 'GAD-7 Screening Scale', 'clinical_monitoring')
  ],
  ocd: [
    buildSymptomLink('intruzif-dusunce', 'intrusive-thoughts', 'İntruzif Düşünceler (Hasta Rehberi)', 'Intrusive Thoughts (Patient Guide)', 'educational_relevance'),
    buildSymptomLink('obsesyon-nedir', 'what-is-obsession', 'Obsesyon Nedir?', 'What Is an Obsession?', 'educational_relevance'),
    buildMedicationLink('fluoxetine', 'Fluoksetin Monografı', 'Fluoxetine Monograph', 'treatment_relationship')
  ],
  ptsd: [
    buildSymptomLink('hipervijilans-nedir', 'hypervigilance', 'Hipervijilans Nedir?', 'What Is Hypervigilance?', 'educational_relevance'),
    buildSymptomLink('dissosiyasyon-nedir', 'what-is-dissociation', 'Dissosiyasyon Nedir?', 'What Is Dissociation?', 'educational_relevance'),
    buildMedicationLink('sertraline', 'Sertralin Monografı', 'Sertraline Monograph', 'treatment_relationship')
  ],
  adhd: [
    buildScaleLink('asrs', 'ASRS-v1.1 Erişkin DEHB Ölçeği', 'ASRS-v1.1 Adult ADHD Scale', 'clinical_monitoring'),
    buildSymptomLink('dikkat-eksikligi', 'inattention', 'Dikkat Eksikliği (A–Z Rehberi)', 'Inattention (A–Z Guide)', 'educational_relevance'),
    buildMedPsychLink('obstructive-sleep-apnea', 'obstruktif-uyku-apnesi', 'obstructive-sleep-apnea', 'MedPsych: Uyku Apnesi Ayırıcı Tanısı', 'MedPsych: Sleep Apnea Differential', 'differential_diagnosis')
  ],
  delirium: [
    buildMedPsychLink('delirium-systemic-ddx', 'deliryum-sistemik-ayirici-tani', 'delirium-systemic-differential-diagnosis', 'MedPsych: Deliryum Sistemik Etiyoloji', 'MedPsych: Delirium Systemic Workup', 'differential_diagnosis'),
    buildLabAtlasLink('sodium', 'sodyum', 'sodium', 'LabAtlas: Sodyum & Elektrolitler', 'LabAtlas: Sodium & Electrolytes', 'clinical_monitoring'),
    buildSymptomLink('deliryum-nedir', 'what-is-delirium', 'Deliryum Nedir?', 'What Is Delirium?', 'educational_relevance')
  ],
  insomnia: [
    buildSymptomLink('uykusuzluk', 'insomnia', 'Uykusuzluk Hasta Rehberi', 'Insomnia Patient Guide', 'educational_relevance'),
    buildMedPsychLink('obstructive-sleep-apnea', 'obstruktif-uyku-apnesi', 'obstructive-sleep-apnea', 'MedPsych: Obstrüktif Uyku Apnesi', 'MedPsych: Obstructive Sleep Apnea', 'differential_diagnosis'),
    buildMedPsychLink('restless-legs-syndrome', 'huzursuz-bacak-sendromu', 'restless-legs-syndrome', 'MedPsych: Huzursuz Bacak Sendromu', 'MedPsych: Restless Legs Syndrome', 'differential_diagnosis')
  ],
  alcohol_use: [
    buildLabAtlasLink('ggt', 'ggt', 'ggt', 'LabAtlas: GGT & Hepatik Belirteçler', 'LabAtlas: GGT & Hepatic Markers', 'clinical_monitoring'),
    buildMedCalcLink('fib-4', 'fib-4-indeksi', 'fib-4-index', 'MedCalc: FIB-4 Karaciğer Fibrozis İndeksi', 'MedCalc: FIB-4 Fibrosis Index', 'clinical_monitoring'),
    buildLabAtlasLink('mcv', 'mcv', 'mcv', 'LabAtlas: MCV', 'LabAtlas: MCV', 'clinical_monitoring')
  ]
};

export const MEDICATION_CLINICAL_CONNECTIONS: Record<string, ClinicalConnectionLink[]> = {
  lithium: [
    buildPrescribingLink('lithium', 'Reçeteleme Asistanı: Lityum Böbrek & Tiroid Güvenliği', 'Prescribing Assistant: Lithium Renal & Thyroid Safety', 'drug_safety'),
    buildLabAtlasLink('lithium', 'lityum-duzeyi', 'lithium-level', 'LabAtlas: Serum Lityum Düzeyi (TDM)', 'LabAtlas: Serum Lithium Level (TDM)', 'clinical_monitoring'),
    buildLabAtlasLink('creatinine', 'kreatinin', 'creatinine', 'LabAtlas: Kreatinin & Renal İzlem', 'LabAtlas: Creatinine & Renal Monitoring', 'clinical_monitoring'),
    buildLabAtlasLink('tsh', 'tsh', 'tsh', 'LabAtlas: TSH Tiroid Fonksiyonu', 'LabAtlas: TSH Thyroid Function', 'clinical_monitoring'),
    buildMedCalcLink('ckd-epi-2021', 'ckd-epi-2021-egfr', 'ckd-epi-2021-egfr', 'MedCalc: CKD-EPI 2021 eGFR', 'MedCalc: CKD-EPI 2021 eGFR', 'clinical_monitoring')
  ],
  valproate: [
    buildPrescribingLink('valproate', 'Reçeteleme Asistanı: Valproat Hepatik Güvenlik', 'Prescribing Assistant: Valproate Hepatic Safety', 'drug_safety'),
    buildLabAtlasLink('valproate', 'valproat-duzeyi', 'valproate-level', 'LabAtlas: Serum Valproat Düzeyi', 'LabAtlas: Serum Valproate Level', 'clinical_monitoring'),
    buildLabAtlasLink('alt', 'alt', 'alt', 'LabAtlas: ALT Karaciğer Enzimi', 'LabAtlas: ALT Liver Transaminase', 'clinical_monitoring'),
    buildLabAtlasLink('platelets', 'trombosit', 'platelets', 'LabAtlas: Trombosit İzlemi', 'LabAtlas: Platelet Monitoring', 'clinical_monitoring')
  ],
  carbamazepine: [
    buildPrescribingLink('carbamazepine', 'Reçeteleme Asistanı: Karbamazepin', 'Prescribing Assistant: Carbamazepine', 'drug_safety'),
    buildLabAtlasLink('carbamazepine', 'karbamazepin-duzeyi', 'carbamazepine-level', 'LabAtlas: Serum Karbamazepin Düzeyi', 'LabAtlas: Serum Carbamazepine Level', 'clinical_monitoring'),
    buildLabAtlasLink('sodium', 'sodyum', 'sodium', 'LabAtlas: Sodyum (SIADH / Hiponatremi)', 'LabAtlas: Sodium (SIADH / Hyponatremia)', 'clinical_monitoring'),
    buildLabAtlasLink('anc', 'mutlak-notrofil-sayisi-anc', 'absolute-neutrophil-count', 'LabAtlas: Mutlak Nötrofil Sayısı (ANC)', 'LabAtlas: Absolute Neutrophil Count (ANC)', 'clinical_monitoring')
  ],
  clozapine: [
    buildPrescribingLink('clozapine', 'Reçeteleme Asistanı: Klozapin Kardiyak & Hematolojik Güvenlik', 'Prescribing Assistant: Clozapine Safety', 'drug_safety'),
    buildLabAtlasLink('anc', 'mutlak-notrofil-sayisi-anc', 'absolute-neutrophil-count', 'LabAtlas: Mutlak Nötrofil Sayısı (ANC)', 'LabAtlas: Absolute Neutrophil Count (ANC)', 'clinical_monitoring'),
    buildLabAtlasLink('clozapine', 'klozapin-duzeyi', 'clozapine-level', 'LabAtlas: Serum Klozapin TDM', 'LabAtlas: Serum Clozapine TDM', 'clinical_monitoring'),
    buildLabAtlasLink('hba1c', 'hba1c', 'hba1c', 'LabAtlas: HbA1c Metabolik İzlem', 'LabAtlas: HbA1c Metabolic Monitoring', 'clinical_monitoring')
  ],
  olanzapine: [
    buildPrescribingLink('olanzapine', 'Reçeteleme Asistanı: Olanzapin', 'Prescribing Assistant: Olanzapine', 'drug_safety'),
    buildLabAtlasLink('hba1c', 'hba1c', 'hba1c', 'LabAtlas: HbA1c Metabolik İzlem', 'LabAtlas: HbA1c Metabolic Monitoring', 'clinical_monitoring'),
    buildLabAtlasLink('ldl-cholesterol', 'ldl-kolesterol', 'ldl-cholesterol', 'LabAtlas: LDL Kolesterol & Lipid Paneli', 'LabAtlas: LDL Cholesterol & Lipid Panel', 'clinical_monitoring'),
    buildMedCalcLink('homa-ir', 'homa-ir', 'homa-ir', 'MedCalc: HOMA-IR İnsülin Direnci', 'MedCalc: HOMA-IR Insulin Resistance', 'clinical_monitoring')
  ],
  quetiapine: [
    buildPrescribingLink('quetiapine', 'Reçeteleme Asistanı: Ketiapin', 'Prescribing Assistant: Quetiapine', 'drug_safety'),
    buildLabAtlasLink('hba1c', 'hba1c', 'hba1c', 'LabAtlas: HbA1c Metabolik İzlem', 'LabAtlas: HbA1c Metabolic Monitoring', 'clinical_monitoring'),
    buildLabAtlasLink('tsh', 'tsh', 'tsh', 'LabAtlas: TSH & Serbest T4', 'LabAtlas: TSH & Free T4', 'clinical_monitoring'),
    buildExistingCalcLink('qtc', 'QTc Hesaplayıcı (Kardiyak Güvenlik)', 'QTc Calculator (Cardiac Safety)', 'drug_safety')
  ],
  risperidone: [
    buildPrescribingLink('risperidone', 'Reçeteleme Asistanı: Risperidon', 'Prescribing Assistant: Risperidone', 'drug_safety'),
    buildLabAtlasLink('prolactin', 'prolaktin', 'prolactin', 'LabAtlas: Serum Prolaktin', 'LabAtlas: Serum Prolactin', 'clinical_monitoring'),
    buildMedPsychLink('hyperprolactinemia', 'hiperprolaktinemi', 'hyperprolactinemia', 'MedPsych: İlaç İlişkili Hiperprolaktinemi', 'MedPsych: Drug-Induced Hyperprolactinemia', 'drug_safety'),
    buildExistingCalcLink('qtc', 'QTc Hesaplayıcı', 'QTc Calculator', 'drug_safety')
  ],
  haloperidol: [
    buildPrescribingLink('haloperidol', 'Reçeteleme Asistanı: Haloperidol Kardiyak & QTc Güvenliği', 'Prescribing Assistant: Haloperidol Cardiac Safety', 'drug_safety'),
    buildExistingCalcLink('qtc', 'QTc Hesaplayıcı (Bazett / Fridericia)', 'QTc Calculator (Bazett / Fridericia)', 'drug_safety'),
    buildLabAtlasLink('potassium', 'potasyum', 'potassium', 'LabAtlas: Potasyum (QTc Güvenliği)', 'LabAtlas: Potassium (QTc Safety)', 'clinical_monitoring'),
    buildLabAtlasLink('magnesium', 'magnezyum', 'magnesium', 'LabAtlas: Magnezyum (Torsades Riski)', 'LabAtlas: Magnesium (Torsades Risk)', 'clinical_monitoring')
  ],
  ziprasidone: [
    buildPrescribingLink('ziprasidone', 'Reçeteleme Asistanı: Ziprasidon QTc Güvenliği', 'Prescribing Assistant: Ziprasidone QTc Safety', 'drug_safety'),
    buildExistingCalcLink('qtc', 'QTc Hesaplayıcı', 'QTc Calculator', 'drug_safety'),
    buildLabAtlasLink('potassium', 'potasyum', 'potassium', 'LabAtlas: Potasyum & Elektrolitler', 'LabAtlas: Potassium & Electrolytes', 'clinical_monitoring')
  ],
  sertraline: [
    buildPrescribingLink('sertraline', 'Reçeteleme Asistanı: Sertralin Organ Güvenliği', 'Prescribing Assistant: Sertraline Safety', 'drug_safety'),
    buildLabAtlasLink('sodium', 'sodyum', 'sodium', 'LabAtlas: Sodyum (SSRI Hiponatremi İzlemi)', 'LabAtlas: Sodium (SSRI Hyponatremia Monitoring)', 'clinical_monitoring')
  ],
  escitalopram: [
    buildPrescribingLink('escitalopram', 'Reçeteleme Asistanı: Essitalopram QTc & Organ Profili', 'Prescribing Assistant: Escitalopram Safety', 'drug_safety'),
    buildExistingCalcLink('qtc', 'QTc Hesaplayıcı (Doz Bağımlı QTc)', 'QTc Calculator (Dose-Dependent QTc)', 'drug_safety'),
    buildLabAtlasLink('sodium', 'sodyum', 'sodium', 'LabAtlas: Sodyum (SIADH Riski)', 'LabAtlas: Sodium (SIADH Risk)', 'clinical_monitoring')
  ],
  fluoxetine: [
    buildPrescribingLink('fluoxetine', 'Reçeteleme Asistanı: Fluoksetin CYP2D6 & Güvenlik', 'Prescribing Assistant: Fluoxetine CYP2D6 & Safety', 'drug_safety'),
    buildExistingCalcLink('cyp', 'CYP450 Etkileşim Matrisi', 'CYP450 Interaction Matrix', 'drug_safety')
  ],
  venlafaxine: [
    buildPrescribingLink('venlafaxine', 'Reçeteleme Asistanı: Venlafaksin Renal & Tansiyon', 'Prescribing Assistant: Venlafaxine Renal & BP', 'drug_safety'),
    buildMedCalcLink('map', 'ortalama-arter-basinci', 'mean-arterial-pressure', 'MedCalc: Ortalama Arter Basıncı (MAP)', 'MedCalc: Mean Arterial Pressure (MAP)', 'clinical_monitoring'),
    buildMedCalcLink('ckd-epi-2021', 'ckd-epi-2021-egfr', 'ckd-epi-2021-egfr', 'MedCalc: CKD-EPI 2021 eGFR', 'MedCalc: CKD-EPI 2021 eGFR', 'clinical_monitoring')
  ],
  duloxetine: [
    buildPrescribingLink('duloxetine', 'Reçeteleme Asistanı: Duloksetin Hepatik & Renal Güvenlik', 'Prescribing Assistant: Duloxetine Hepatic & Renal Safety', 'drug_safety'),
    buildLabAtlasLink('alt', 'alt', 'alt', 'LabAtlas: ALT Hepatik Güvenlik', 'LabAtlas: ALT Hepatic Safety', 'clinical_monitoring'),
    buildMedCalcLink('ckd-epi-2021', 'ckd-epi-2021-egfr', 'ckd-epi-2021-egfr', 'MedCalc: CKD-EPI 2021 eGFR (CrCl < 30 uyarısı)', 'MedCalc: CKD-EPI 2021 eGFR (CrCl < 30 caution)', 'drug_safety')
  ]
};

export function getContextualRelatedLinksForSymptom(
  trSlug: string,
  lang: AppLanguage
): Array<{ label: string; href: string }> {
  const conns = SYMPTOM_DISCOVERY_CONNECTIONS[trSlug] || [];
  return conns.map((c) => ({
    label: getConnectionLabel(c, lang),
    href: getConnectionHref(c, lang)
  }));
}

export function getContextualRelatedLinksForDisorder(
  disorderId: string,
  lang: AppLanguage
): Array<{ label: string; href: string }> {
  const conns = DISORDER_CLINICAL_CONNECTIONS[disorderId] || [];
  return conns.map((c) => ({
    label: getConnectionLabel(c, lang),
    href: getConnectionHref(c, lang)
  }));
}

export function getContextualRelatedLinksForMedication(
  medId: string,
  lang: AppLanguage
): Array<{ label: string; href: string }> {
  const conns = MEDICATION_CLINICAL_CONNECTIONS[medId] || [];
  return conns.map((c) => ({
    label: getConnectionLabel(c, lang),
    href: getConnectionHref(c, lang)
  }));
}

