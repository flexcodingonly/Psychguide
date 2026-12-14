// src/data/labAtlasMeta.ts
// Lightweight metadata index for all 50 LabAtlas parameters (for routing, SEO, A-Z & search).

import { deriveClinicalPublicationGate } from '../types';
import type { LabAtlasCategoryId, LabAtlasMetaItem } from './labAtlasTypes';

const gate = () =>
  deriveClinicalPublicationGate({
    trCompleteness: 'complete',
    enCompleteness: 'complete',
    sourceVerified: true,
    clinicalReviewStatus: 'pending_physician_review',
    licensingStatus: 'open_academic'
  });

type RawLabMeta = [
  id: string,
  trSlug: string,
  enSlug: string,
  category: LabAtlasCategoryId,
  abbreviation: string,
  nameTr: string,
  nameEn: string,
  aliasesTr: string[],
  aliasesEn: string[],
  shortSummaryTr: string,
  shortSummaryEn: string
];

const RAW_LAB_META: RawLabMeta[] = [
  // Hematology (6)
  ['hemoglobin', 'hemoglobin', 'hemoglobin', 'hematology', 'Hb / Hgb', 'Hemoglobin', 'Hemoglobin', ['Hb', 'Hgb', 'kan sayımı'], ['Hb', 'Hgb', 'CBC'], 'Eritrositlerde oksijen taşıyan hemoproteindir; anemi, yorgunluk ve depresif semptom ayrımında temel parametredir.', 'Oxygen-carrying erythrocyte hemoprotein; essential for separating anemia-related fatigue from mood disorders.'],
  ['hematocrit', 'hematokrit', 'hematocrit', 'hematology', 'Hct', 'Hematokrit', 'Hematocrit', ['Hct', 'PCV'], ['Hct', 'PCV'], 'Tam kan hacminin eritrosit yüzdesi; dehidratasyon, testosteron ilişkili polistemi ve anemi değerlendirmesinde kullanılır.', 'Percentage of whole blood occupied by red blood cells; evaluates anemia, dehydration, and secondary erythrocytosis.'],
  ['mcv', 'mcv', 'mcv', 'hematology', 'MCV', 'Ortalama Eritrosit Hacmi (MCV)', 'Mean Corpuscular Volume (MCV)', ['MCV', 'eritrosit hacmi'], ['MCV', 'red cell volume'], 'Eritrosit ortalama hacmidir; demir eksikliği (mikrositoz) ile B12/folat veya kronik alkol (makrositoz) ayrımını sağlar.', 'Average erythrocyte volume; distinguishes microcytic iron deficiency from macrocytic B12/folate deficiency or alcohol exposure.'],
  ['wbc', 'lokosit-wbc', 'white-blood-cell-count', 'hematology', 'WBC', 'Lökosit Sayısı (WBC)', 'White Blood Cell Count (WBC)', ['WBC', 'lökosit', 'akyuvar'], ['WBC', 'leukocyte count'], 'Total beyaz küre sayısı; lityum kaynaklı lökositoz, klozapin/karbamazepin sitopenisi ve enfeksiyon taramasında izlenir.', 'Total circulating leukocyte count; tracks infection, lithium-induced leukocytosis, and clozapine/carbamazepine cytopenias.'],
  ['anc', 'mutlak-notrofil-sayisi-anc', 'absolute-neutrophil-count', 'hematology', 'ANC / MNS', 'Mutlak Nötrofil Sayısı (ANC)', 'Absolute Neutrophil Count (ANC)', ['ANC', 'MNS', 'nötrofil', 'klozapin'], ['ANC', 'neutrophils', 'clozapine'], 'Klozapin ve karbamazepin tedavisinde agranülositoz/ciddi nötropeni güvenliğinin birincil belirleyicisidir.', 'Primary hematologic safety marker for clozapine and carbamazepine monitoring to detect severe neutropenia or agranulocytosis.'],
  ['platelets', 'trombosit', 'platelets', 'hematology', 'PLT', 'Trombosit Sayısı (PLT)', 'Platelet Count', ['PLT', 'trombosit', 'valproat'], ['PLT', 'thrombocytes', 'valproate'], 'Valproat ilişkili trombositopeni, alkol kullanım bozukluğu ve FIB-4/APRI karaciğer fibrozis skorlarının ana girdisidir.', 'Key marker for valproate-associated thrombocytopenia, alcohol marrow suppression, and FIB-4/APRI liver fibrosis indices.'],

  // Iron & Vitamins (5)
  ['ferritin', 'ferritin', 'ferritin', 'iron_vitamins', 'Ferritin', 'Ferritin', 'Ferritin', ['demir deposu', 'ferritin'], ['iron stores', 'ferritin'], 'En duyarlı vücut demir deposu göstergesidir (akut faz reaktanıdır); HBS/akatizi ve anemi değerlendirmesinde kritiktir.', 'Primary indicator of body iron stores (also an acute-phase reactant); crucial in RLS, akathisia, and fatigue workups.'],
  ['serum-iron', 'serum-demir', 'serum-iron', 'iron_vitamins', 'Fe', 'Serum Demir', 'Serum Iron', ['demir', 'Fe'], ['iron', 'Fe'], 'Dolaşımdaki transferrine bağlı demir konsantrasyonu; sirkadiyen dalgalanma gösterdiğinden transferrin satürasyonu ile yorumlanır.', 'Circulating transferrin-bound iron; exhibits diurnal variation and is interpreted alongside ferritin and transferrin saturation.'],
  ['transferrin-saturation', 'transferrin-saturasyonu', 'transferrin-saturation', 'iron_vitamins', 'TSAT', 'Transferrin Satürasyonu (TSAT)', 'Transferrin Saturation (TSAT)', ['TSAT', 'demir bağlama'], ['TSAT', 'iron saturation'], 'Serum demirinin TDBK’ya oranıdır; inflamasyon varlığında fonksiyonel demir eksikliği veya hemokromatoz ayrımında kullanılır.', 'Ratio of serum iron to TIBC; clarifies functional iron deficiency during inflammation and screens for iron overload.'],
  ['vitamin-b12', 'b12-vitamini', 'vitamin-b12', 'iron_vitamins', 'B12', 'Vitamin B12 (Kobalamin)', 'Vitamin B12 (Cobalamin)', ['B12', 'kobalamin'], ['B12', 'cobalamin'], 'Miyelin ve tek karbon metabolizması için zorunludur; eksikliği depresyon, bilişsel gerileme, psikoz ve nöropatiyi taklit edebilir.', 'Essential for myelin synthesis and neurotransmission; deficiency presents with cognitive decline, depression, psychosis, or neuropathy.'],
  ['folate', 'folat', 'folate', 'iron_vitamins', 'Folat', 'Folat (Folik Asit / B9)', 'Folate (Vitamin B9)', ['folat', 'folik asit', 'B9'], ['folate', 'folic acid', 'vitamin B9'], 'Nörotransmitter sentezi kofaktörü; alkol kullanımı, malnütrisyon ve antiepileptik (valproat/karbamazepin/lamotrijin) maruziyetinde düşebilir.', 'One-carbon cofactor reduced in alcohol use disorder, malnutrition, and anticonvulsant therapy; relevant to depression workup.'],

  // Endocrinology (8)
  ['tsh', 'tsh', 'tsh', 'endocrinology', 'TSH', 'Tiroid Stimülan Hormon (TSH)', 'Thyroid-Stimulating Hormone (TSH)', ['TSH', 'tirotropin', 'lityum'], ['TSH', 'thyrotropin', 'lithium'], 'Birincil tiroid tarama testi; depresyon, anksiyete/mani ayırıcı tanısı ve lityum/ketiapin tiroid izleminin temel taşıdır.', 'First-line thyroid screening test; indispensable in mood disorder differential diagnosis and lithium/quetiapine monitoring.'],
  ['free-t4', 'serbest-t4', 'free-t4', 'endocrinology', 'sT4 / fT4', 'Serbest T4 (fT4)', 'Free Thyroxine (Free T4)', ['sT4', 'fT4', 'tiroksin'], ['fT4', 'free thyroxine'], 'Aktif dolaşımdaki serbest tiroksin fraksiyonu; açık vs subklinik tiroid disfonksiyonu ve santral hipotiroidi ayrımını yapar.', 'Unbound circulating thyroxine; distinguishes overt vs subclinical dysfunction and detects central hypothyroidism (e.g., on quetiapine/bexarotene).'],
  ['free-t3', 'serbest-t3', 'free-t3', 'endocrinology', 'sT3 / fT3', 'Serbest T3 (fT3)', 'Free Triiodothyronine (Free T3)', ['sT3', 'fT3', 'triiyodotironin'], ['fT3', 'free triiodothyronine'], 'Biyolojik olarak aktif tiroid hormonu; tirotoksikoz (T3 toksikozu) ve ağır hastalık/anoreksiya düşük-T3 sendromunu değerlendirir.', 'Biologically active thyroid hormone; assesses T3 thyrotoxicosis and non-thyroidal illness syndrome in anorexia/severe illness.'],
  ['prolactin', 'prolaktin', 'prolactin', 'endocrinology', 'PRL', 'Prolaktin', 'Prolactin', ['prolaktin', 'hiperprolaktinemi', 'risperidon', 'amisülpirid'], ['prolactin', 'hyperprolactinemia', 'risperidone', 'amisulpride'], 'D2 antagonizmalı antipsikotikler (risperidon, paliperidon, amisülpirid, haloperidol) ile yükselen hipofiz hormonu; amenore, galaktore ve cinsel disfonksiyon nedenidir.', 'Pituitary hormone elevated by potent D2 antagonists (risperidone, paliperidone, amisulpride); drives galactorrhea, amenorrhea, and sexual dysfunction.'],
  ['cortisol', 'kortizol', 'cortisol', 'endocrinology', 'Kortizol', 'Kortizol (Sabah Serum / HPA)', 'Cortisol (Morning Serum / HPA)', ['kortizol', 'Cushing', 'Addison', 'HPA'], ['cortisol', 'Cushing', 'adrenal insufficiency'], 'Diurnal ritimli HPA ekseni hormonu; Cushing sendromu ve adrenal yetmezliğin depresyon, psikoz ve yorgunluktan ayrımında değerlendirilir.', 'Diurnal HPA-axis glucocorticoid; key to distinguishing Cushing syndrome and adrenal insufficiency from primary depression or psychosis.'],
  ['vitamin-d', 'd-vitamini-25-oh', '25-oh-vitamin-d', 'endocrinology', '25(OH)D', '25-Hidroksi Vitamin D', '25-Hydroxy Vitamin D', ['D vitamini', '25-OH-D'], ['vitamin D', '25-OH-D'], 'Kemik mineral dengesi (lityum/antiepileptiklerde osteopeni riski) ve psikiyatride eşlik eden eksiklik taramasında değerlendirilir.', 'Primary marker of vitamin D status; relevant to bone health on anticonvulsants/hyperprolactinemia and comorbid mood evaluation.'],
  ['testosterone', 'testosteron', 'testosterone', 'endocrinology', 'Testosteron', 'Total / Serbest Testosteron', 'Testosterone', ['testosteron', 'hipogonadizm'], ['testosterone', 'hypogonadism'], 'Hipogonadizm, prolaktin ilişkili sekonder baskılanma, opioid endokrinopatisi ve cinsel işlev bozukluğu değerlendirmesinde ölçülür.', 'Evaluates hypogonadism, antipsychotic hyperprolactinemia-induced suppression, opioid endocrinopathy, and low libido/fatigue.'],
  ['estradiol', 'estradiol', 'estradiol', 'endocrinology', 'E2', 'Estradiol (E2)', 'Estradiol (E2)', ['estradiol', 'östradiol', 'E2'], ['estradiol', 'E2'], 'Amenore, antipsikotik hiperprolaktinemiye bağlı hipoöstrojenizm, perimenopozal duygudurum geçişleri ve yeme bozukluklarında değerlendirilir.', 'Evaluates amenorrhea, hyperprolactinemia-induced hypoestrogenism, perimenopausal mood transitions, and anorexia nervosa.'],

  // Metabolic Medicine (7)
  ['glucose', 'glukoz', 'glucose', 'metabolic', 'Glukoz', 'Açlık Plazma Glukozu', 'Fasting Plasma Glucose', ['glukoz', 'kan şekeri', 'APG'], ['glucose', 'FPG', 'blood sugar'], 'Prediyabet/diyabet tanısı, hipoglisemik deliryum/panik dışlanması ve SGA metabolik izleminin temel parametresidir.', 'Core parameter for diabetes screening, ruling out hypoglycemia in acute anxiety/delirium, and antipsychotic metabolic monitoring.'],
  ['insulin', 'insulin', 'insulin', 'metabolic', 'İnsülin', 'Açlık İnsülini', 'Fasting Insulin', ['insülin', 'HOMA-IR'], ['insulin', 'HOMA-IR'], 'Açlık glukozu ile HOMA-IR/HOMA-B hesabında ve hiperinsülinemik hipoglisemi ayrımında kullanılır; tek başına tanısal değildir.', 'Paired with fasting glucose for HOMA-IR/HOMA-B research/metabolic evaluation; standardized assay limits apply.'],
  ['hba1c', 'hba1c', 'hba1c', 'metabolic', 'HbA1c', 'Glikozile Hemoglobin (HbA1c)', 'Hemoglobin A1c (HbA1c)', ['HbA1c', 'A1c', 'diyabet'], ['HbA1c', 'A1c', 'glycated hemoglobin'], 'Son 2–3 aylık glisemik maruziyeti yansıtır; olanzapin, klozapin ve ketiapin başlangıcı ve takibinde zorunlu izlem belirtecidir.', 'Reflects 2–3 month average glycemia; essential baseline and follow-up test during olanzapine, clozapine, and quetiapine therapy.'],
  ['ldl-cholesterol', 'ldl-kolesterol', 'ldl-cholesterol', 'metabolic', 'LDL-K', 'LDL Kolesterol', 'LDL Cholesterol', ['LDL', 'LDL-K'], ['LDL-C', 'low-density lipoprotein'], 'Aterojenik kardiyovasküler riskin birincil lipid hedefidir; antipsikotik ilişkili dislipidemide TG düzeyiyle birlikte izlenir.', 'Primary atherogenic lipid marker monitored during antipsychotic-associated dyslipidemia alongside Non-HDL-C and triglycerides.'],
  ['hdl-cholesterol', 'hdl-kolesterol', 'hdl-cholesterol', 'metabolic', 'HDL-K', 'HDL Kolesterol', 'HDL Cholesterol', ['HDL', 'HDL-K'], ['HDL-C', 'high-density lipoprotein'], 'Metabolik sendrom kriterlerinden biridir; Non-HDL kolesterol hesabında kullanılır ve trigliseridle ters ilişkilidir.', 'Component of metabolic syndrome criteria and Non-HDL-C calculation; commonly reduced in insulin resistance and sedentary lifestyle.'],
  ['triglycerides', 'trigliseridler', 'triglycerides', 'metabolic', 'TG', 'Trigliseridler', 'Triglycerides', ['trigliserid', 'TG', 'hipertrigliseridemi'], ['triglycerides', 'TG', 'hypertriglyceridemia'], 'Ketiapin, olanzapin ve klozapin ile hızla yükselebilen metabolik sendrom bileşeni; ≥500–1000 mg/dL pankreatit riski taşır.', 'Sensitive marker of antipsychotic metabolic dysregulation (olanzapine, quetiapine, clozapine); severe elevation risks acute pancreatitis.'],
  ['total-cholesterol', 'total-kolesterol', 'total-cholesterol', 'metabolic', 'TK / TC', 'Total Kolesterol', 'Total Cholesterol', ['total kolesterol', 'kolesterol'], ['total cholesterol', 'TC'], 'Non-HDL kolesterol ve kardiyovasküler risk skorlamasında kullanılan toplam dolaşan kolesterol ölçümüdür.', 'Sum of circulating lipoprotein cholesterol used for Non-HDL-C and cardiovascular risk stratification.'],

  // Renal Medicine (4)
  ['creatinine', 'kreatinin', 'creatinine', 'renal', 'SCr', 'Serum Kreatinin', 'Serum Creatinine', ['kreatinin', 'Cr', 'SCr'], ['creatinine', 'SCr'], 'Glomerüler filtrasyonun birincil biyobelirteci; lityum ve renal klirensli psikotropların doz ayarlaması ve izleminde zorunludur.', 'Primary endogenous biomarker of glomerular filtration; mandatory for lithium and renally cleared psychotropic monitoring.'],
  ['urea-bun', 'ure-bun', 'urea-bun', 'renal', 'Üre / BUN', 'Üre ve Kan Üre Azotu (BUN)', 'Urea / Blood Urea Nitrogen (BUN)', ['üre', 'BUN'], ['urea', 'BUN'], 'Prerenal azotemi (dehidratasyon, lityum toksisitesini tetikler), GI kanama ve ozmolalite hesabında değerlendirilir.', 'Assesses prerenal volume depletion (a major trigger for lithium toxicity), renal clearance, and serum osmolality.'],
  ['egfr', 'egfr', 'egfr', 'renal', 'eGFR', 'Tahmini Glomerüler Filtrasyon Hızı (eGFR)', 'Estimated Glomerular Filtration Rate (eGFR)', ['eGFR', 'GFR', 'CKD-EPI'], ['eGFR', 'GFR', 'CKD-EPI'], 'KBH evrelemesi (G1–G5) ve uzun süreli lityum nefrotoksisitesi takibinde CKD-EPI 2021 ile raporlanan temel böbrek fonksiyon ölçütü.', 'Standardized renal filtration index (CKD-EPI 2021) for KDIGO staging and longitudinal lithium renal safety monitoring.'],
  ['cystatin-c', 'sistatin-c', 'cystatin-c', 'renal', 'CysC', 'Sistatin C', 'Cystatin C', ['sistatin C', 'cystatin C'], ['cystatin C', 'CysC'], 'Kas kütlesinden bağımsız alternatif GFR belirtecidir; sarkopenik yaşlılarda veya vücut geliştirmecilerde kreatinin belirsizliğini çözer.', 'Muscle-mass-independent GFR biomarker useful when sarcopenia, anorexia nervosa, or high muscle mass distorts serum creatinine.'],

  // Electrolytes (7)
  ['sodium', 'sodyum', 'sodium', 'electrolytes', 'Na⁺', 'Serum Sodyum (Na⁺)', 'Serum Sodium (Na⁺)', ['sodyum', 'Na', 'hiponatremi', 'SIADH'], ['sodium', 'Na', 'hyponatremia', 'SIADH'], 'SSRI/SNRI/karbamazepin/okskarbazepin kaynaklı SIADH, psikojenik polidipsi ve lityum nefrojenik DI kaynaklı hipernatremi izleminde hayatidir.', 'Essential for detecting SSRI/SNRI/carbamazepine-induced SIADH, psychogenic polydipsia, and lithium nephrogenic DI hypernatremia.'],
  ['potassium', 'potasyum', 'potassium', 'electrolytes', 'K⁺', 'Serum Potasyum (K⁺)', 'Serum Potassium (K⁺)', ['potasyum', 'K', 'hipokalemi'], ['potassium', 'K', 'hypokalemia'], 'Yeme bozukluklarında (kusma/laksatif) ölümcül aritmi ve QTc uzaması tetikleyicisi; SSRI/antipsikotik QTc güvenliğinde mutlaka kontrol edilir.', 'Critical electrolyte in eating disorders (purging) and QTc safety; hypokalemia markedly increases torsades de pointes risk.'],
  ['calcium', 'kalsiyum', 'calcium', 'electrolytes', 'Ca²⁺', 'Serum Kalsiyum (Total / İyonize)', 'Serum Calcium (Total / Ionized)', ['kalsiyum', 'Ca', 'hiperkalsemi'], ['calcium', 'Ca', 'hypercalcemia'], 'Lityum ilişkili hiperparatiroidizm, primer hiperparatiroidiye bağlı depresyon/psikoz ve hipokalsemi kaynaklı QTc uzamasında izlenir.', 'Evaluated for lithium-associated hyperparathyroidism, neuropsychiatric hypercalcemia, and hypocalcemia-related QTc prolongation.'],
  ['magnesium', 'magnezyum', 'magnesium', 'electrolytes', 'Mg²⁺', 'Serum Magnezyum (Mg²⁺)', 'Serum Magnesium (Mg²⁺)', ['magnezyum', 'Mg', 'hipomagnezemi'], ['magnesium', 'Mg', 'hypomagnesemia'], 'Alkol kullanım bozukluğu, PPI kullanımı ve yeme bozukluklarında sık düşer; refrakter hipokalemi ve torsades de pointes riskini artırır.', 'Frequently depleted in alcohol use disorder and malnutrition; hypomagnesemia impairs potassium repletion and prolongs QTc.'],
  ['phosphate', 'fosfat', 'phosphate', 'electrolytes', 'PO₄³⁻', 'Serum Fosfat (Fosfor)', 'Serum Phosphate (Phosphorus)', ['fosfat', 'fosfor', 'refeeding'], ['phosphate', 'phosphorus', 'refeeding'], 'Anoreksiya nervoza ve ağır alkolizmde yeniden beslenme (refeeding) sendromunun en erken ve hayati uyarı biyobelirtecidir.', 'Hallmark danger biomarker of refeeding syndrome in anorexia nervosa and severe malnutrition; severe hypophosphatemia causes respiratory/cardiac failure.'],
  ['chloride', 'klorur', 'chloride', 'electrolytes', 'Cl⁻', 'Serum Klorür (Cl⁻)', 'Serum Chloride (Cl⁻)', ['klor', 'klorür', 'Cl'], ['chloride', 'Cl'], 'Anyon açığı hesabı, kusmaya ikincil hipokloremik metabolik alkaloz (bulimia) ve bromür/lityum asit-baz değerlendirmesinde kullanılır.', 'Used in anion gap calculation and identification of hypochloremic metabolic alkalosis from surreptitious vomiting in eating disorders.'],
  ['bicarbonate', 'bikarbonat', 'bicarbonate', 'electrolytes', 'HCO₃⁻', 'Serum Bikarbonat (HCO₃⁻ / Total CO₂)', 'Serum Bicarbonate (HCO₃⁻ / Total CO₂)', ['bikarbonat', 'HCO3', 'asidoz'], ['bicarbonate', 'HCO3', 'acidosis'], 'Asit-baz dengesi, topiramat/zonisamid kaynaklı non-anyon açıklı asidoz ve toksikoloji/aşırı doz anyon açığı hesabının ana girdisidir.', 'Core acid-base marker; tracks topiramate-induced metabolic acidosis, purging alkalosis, and high-anion-gap toxic ingestions.'],

  // Hepatic Medicine (7)
  ['ast', 'ast', 'ast', 'hepatic', 'AST', 'Aspartat Aminotransferaz (AST)', 'Aspartate Aminotransferase (AST)', ['AST', 'SGOT'], ['AST', 'SGOT'], 'Karaciğer ve iskelet/kalp kasında bulunur; alkol kullanım bozukluğu, valproat hepatotoksisitesi ve NMS rabdomiyolizinde yükselir.', 'Hepatic and muscle enzyme elevated in alcohol-associated liver disease, valproate/duloxetine hepatotoxicity, and NMS muscle injury.'],
  ['alt', 'alt', 'alt', 'hepatic', 'ALT', 'Alanin Aminotransferaz (ALT)', 'Alanine Aminotransferase (ALT)', ['ALT', 'SGPT'], ['ALT', 'SGPT'], 'Hepatosit hasarına AST’den daha özgül transaminaz; agomelatin, valproat, duloksetin ve antipsikotik DILI izleminde birincil testtir.', 'More hepatocyte-specific than AST; primary screening marker for agomelatine, valproate, duloxetine, and psychotropic DILI.'],
  ['ggt', 'ggt', 'ggt', 'hepatic', 'GGT', 'Gama-Glutamil Transferaz (GGT)', 'Gamma-Glutamyl Transferase (GGT)', ['GGT', 'alkol'], ['GGT', 'alcohol'], 'Kolestaz belirteci ve karbamazepin/fenitoin enzim indüksiyonu ile alkol kullanım bozukluğunun destekleyici biyobelirtecidir.', 'Sensitive marker of biliary cholestasis, CYP/microsomal enzyme induction (carbamazepine), and chronic alcohol exposure.'],
  ['alp', 'alp', 'alp', 'hepatic', 'ALP', 'Alkalen Fosfataz (ALP)', 'Alkaline Phosphatase (ALP)', ['ALP', 'alkalen fosfataz'], ['ALP', 'alkaline phosphatase'], 'Kolestatik ilaç reaksiyonu (örn. klorpromazin, amoksisilin-klavulanat, TSA) ile hepatoselüler hasar ayrımını (R-faktörü) sağlar.', 'Differentiates cholestatic drug-induced liver injury (e.g., chlorpromazine, TCAs) from hepatocellular injury and bone turnover.'],
  ['bilirubin', 'bilirubin', 'bilirubin', 'hepatic', 'Bilirubin', 'Total ve Direkt Bilirubin', 'Total & Direct Bilirubin', ['bilirubin', 'sarılık', 'Child-Pugh'], ['bilirubin', 'jaundice', 'Child-Pugh'], 'Hy Kanunu (ALT ≥3×ULN + Bilirubin >2×ULN) ile ciddi ilaca bağlı karaciğer hasarını (DILI) ve Child-Pugh evresini gösterir.', 'Essential for Child-Pugh staging and Hy’s Law detection of severe drug-induced liver injury alongside transaminases.'],
  ['albumin', 'albumin', 'albumin', 'hepatic', 'Albümin', 'Serum Albümin', 'Serum Albumin', ['albümin', 'albumin'], ['albumin', 'Alb'], 'Karaciğer sentez kapasitesi ve beslenme durumu göstergesi; valproat serbest fraksiyonunu, düzeltilmiş kalsiyumu ve anyon açığını etkiler.', 'Reflects hepatic synthetic reserve and nutritional status; alters valproate protein binding, corrected calcium, and anion gap.'],
  ['inr', 'inr', 'inr', 'hepatic', 'INR', 'INR / Protrombin Zamanı', 'INR (International Normalized Ratio)', ['INR', 'PT', 'koagülasyon'], ['INR', 'PT', 'coagulation'], 'Akut/kronik karaciğer yetmezliğinde sentetik fonksiyonu (Child-Pugh) ölçer ve SSRI/SNRI + varfarin/DOAC kanama riski yönetiminde kullanılır.', 'Quantifies hepatic synthetic dysfunction (Child-Pugh) and monitors anticoagulation interactions with SSRIs/SNRIs.'],

  // Inflammation (2)
  ['crp', 'crp', 'crp', 'inflammation', 'CRP', 'C-Reaktif Protein (CRP)', 'C-Reactive Protein (CRP)', ['CRP', 'inflamasyon', 'miyokardit'], ['CRP', 'inflammation', 'myocarditis'], 'Sistemik inflamasyon belirteci; klozapin başlangıcında miyokardit/serozit taramasında (troponin ile birlikte) ve deliryum etiyolojisinde hayatidir.', 'Acute-phase inflammatory protein; mandatory alongside troponin during early clozapine myocarditis surveillance and delirium workups.'],
  ['esr', 'sedimentasyon-esr', 'esr', 'inflammation', 'ESR / Sedim', 'Eritrosit Sedimentasyon Hızı (ESR)', 'Erythrocyte Sedimentation Rate (ESR)', ['ESR', 'sedim', 'sedimentasyon'], ['ESR', 'sed rate'], 'Subakut/kronik inflamasyon, otoimmün vaskülit ve dev hücreli arterit taramasında CRP ile tamamlayıcı bilgi sunar.', 'Non-specific subacute/chronic inflammatory index complementing CRP in autoimmune, rheumatologic, and neuropsychiatric workups.'],

  // Therapeutic Drug Monitoring (4)
  ['lithium', 'lityum-duzeyi', 'lithium-level', 'tdm', 'Li⁺ TDM', 'Serum Lityum Düzeyi (TDM)', 'Serum Lithium Level (TDM)', ['lityum', 'lityum düzeyi', 'Li'], ['lithium level', 'lithium TDM'], 'Dar terapötik indeksli ajan; 12 saatlik çukur düzeyle idame/akut mani hedefleri ve >1,5 mmol/L toksisite sınırı izlenir.', 'Narrow therapeutic index mood stabilizer; requires strict 12-hour trough sampling to balance efficacy against >1.5 mmol/L toxicity.'],
  ['valproate', 'valproat-duzeyi', 'valproate-level', 'tdm', 'VPA TDM', 'Serum Valproat Düzeyi (TDM)', 'Serum Valproate Level (TDM)', ['valproat', 'valproik asit', 'depakin'], ['valproate', 'valproic acid', 'Depakote'], 'Yüksek protein bağlanmalı mood stabilizer; sabah çukur düzeyi ve hipoalbüminemide serbest valproat/amonyak izlemi önemlidir.', 'Highly protein-bound mood stabilizer; monitor trough total levels (and unbound fraction in hypoalbuminemia) plus ammonia if encephalopathic.'],
  ['carbamazepine', 'karbamazepin-duzeyi', 'carbamazepine-level', 'tdm', 'CBZ TDM', 'Serum Karbamazepin Düzeyi (TDM)', 'Serum Carbamazepine Level (TDM)', ['karbamazepin', 'tegretol', 'otoindüksiyon'], ['carbamazepine', 'Tegretol', 'autoinduction'], '2–4 haftada CYP3A4 otoindüksiyonu yapan antikonvülzan/mood stabilizer; çukur düzey, sodyum ve tam kan izlemi gerektirir.', 'Undergoes CYP3A4 autoinduction over 2–4 weeks; requires trough TDM, sodium (SIADH), and CBC monitoring.'],
  ['clozapine', 'klozapin-duzeyi', 'clozapine-level', 'tdm', 'CLZ TDM', 'Plazma Klozapin & Norklozapin Düzeyi', 'Plasma Clozapine & Norclozapine Level', ['klozapin', 'norklozapin', 'CYP1A2', 'sigara'], ['clozapine', 'norclozapine', 'CYP1A2', 'smoking'], 'Dirençli şizofreni standardı; 12 saat çukur düzeyi tedavi yanıtsızlığı, sigara/enfeksiyon nedenli CYP1A2 kayması ve toksisiteyi ayırt eder.', 'Gold-standard TDM in treatment-resistant schizophrenia; 12-hour trough levels identify non-adherence, CYP1A2 shifts (smoking/infection), and toxicity.']
];

export const LAB_ATLAS_META_ITEMS: LabAtlasMetaItem[] = RAW_LAB_META.map(
  ([
    id,
    trSlug,
    enSlug,
    category,
    abbreviation,
    nameTr,
    nameEn,
    aliasesTr,
    aliasesEn,
    shortSummaryTr,
    shortSummaryEn
  ]) => ({
    id,
    trSlug,
    enSlug,
    category,
    abbreviation,
    nameTr,
    nameEn,
    aliasesTr,
    aliasesEn,
    shortSummaryTr,
    shortSummaryEn,
    publicationGate: gate()
  })
);

export const LAB_ATLAS_CATEGORIES: Array<{
  id: LabAtlasCategoryId;
  titleTr: string;
  titleEn: string;
}> = [
  { id: 'hematology', titleTr: 'Hematoloji', titleEn: 'Hematology' },
  { id: 'iron_vitamins', titleTr: 'Demir & Vitaminler', titleEn: 'Iron & Vitamins' },
  { id: 'endocrinology', titleTr: 'Endokrinoloji', titleEn: 'Endocrinology' },
  { id: 'metabolic', titleTr: 'Metabolik Tıp', titleEn: 'Metabolic Medicine' },
  { id: 'renal', titleTr: 'Renal Tıp', titleEn: 'Renal Medicine' },
  { id: 'electrolytes', titleTr: 'Elektrolitler', titleEn: 'Electrolytes' },
  { id: 'hepatic', titleTr: 'Hepatoloji', titleEn: 'Hepatic Medicine' },
  { id: 'inflammation', titleTr: 'İnflamasyon', titleEn: 'Inflammation' },
  { id: 'tdm', titleTr: 'Terapötik İlaç İzlemi (TDM)', titleEn: 'Therapeutic Drug Monitoring' }
];

export function findLabAtlasMetaBySlug(rawSlug: string): LabAtlasMetaItem | undefined {
  const clean = rawSlug.trim().toLowerCase();
  return LAB_ATLAS_META_ITEMS.find(
    (item) =>
      item.id.toLowerCase() === clean ||
      item.trSlug.toLowerCase() === clean ||
      item.enSlug.toLowerCase() === clean
  );
}
