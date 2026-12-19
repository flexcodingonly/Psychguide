import type { AppLanguage, NavSection, UserPortalMode } from '../types';
import { DISORDERS_DATA } from './disordersData';
import { MEDICATIONS_DATA } from './medicationsData';
import { COMMON_SYMPTOMS_DATA } from './commonSymptomsData';
import { SCALES_DATA } from './scalesData';
import { THERAPIES_DATA } from './patientTherapiesData';
import { CLINICAL_GUIDELINES_DATA } from './guidelinesData';
import { OFFICIAL_GUIDELINES_REGISTRY } from './officialGuidelinesRegistry';
import { ACADEMIC_REFERENCES_DATA } from './referencesData';
import { RESEARCH_STUDIES_DATA } from './researchHubData';
import { MEDCALC_META_ITEMS } from './medCalcMeta';
import { LAB_ATLAS_META_ITEMS } from './labAtlasMeta';
import { MEDPSYCH_META_ITEMS } from './medPsychNexusMeta';
import { NEUROPSYCHIATRY_TOPICS, resolveNeuropsychTopicRef } from './neuropsychiatry';
import {
  DISORDER_CLINICAL_CONNECTIONS,
  MEDICATION_CLINICAL_CONNECTIONS,
  SYMPTOM_DISCOVERY_CONNECTIONS,
  type ClinicalConnectionLink,
  type SemanticRelationClass
} from './clinicalConnections';
import { getSharedEvidenceForMedication } from './prescribingEvidenceAdapter';
import {
  EN_EXP_BY_KEY,
  ENGLISH_DISORDER_NAMES,
  ENGLISH_DRUG_CLASS,
  ENGLISH_GENERIC_MED_NAMES,
  ENGLISH_SCALE_TITLES
} from '../i18n/enContentMap';
import { CLINICAL_GUIDELINES_DATA_EN } from '../i18n/enGuidelinesData';
import {
  ACADEMIC_REFERENCES_DATA_EN,
  OFFICIAL_GUIDELINES_REGISTRY_EN
} from '../i18n/enOfficialRegistryAndRefs';
import { extractVerifiedAcademicLinks } from '../utils/verifiedAcademicLinks';
import { getLocalizedSymptom } from '../i18n/enSymptomsData';
import { normalizeSearchText } from '../utils/searchNormalization';

export type ConstellationCategory =
  | 'disorder'
  | 'symptom'
  | 'medication'
  | 'neurobiology'
  | 'treatment'
  | 'tool'
  | 'guideline'
  | 'reference';

export type ConstellationRelationType =
  | SemanticRelationClass
  | 'guideline_basis'
  | 'academic_source'
  | 'neurobiology_link';

export interface ConstellationNode {
  id: string;
  group: ConstellationCategory;
  labelTr: string;
  labelEn: string;
  subtitleTr: string;
  subtitleEn: string;
  portal: UserPortalMode;
  section?: NavSection;
  targetId?: string;
  searchBlob: string;
}

export interface ConstellationEdge {
  id: string;
  source: string;
  target: string;
  relationType: ConstellationRelationType;
  relationLabelTr: string;
  relationLabelEn: string;
  sourceDataset: string;
}

export interface ConstellationNeighbor {
  node: ConstellationNode;
  edge: ConstellationEdge;
}

export const CONSTELLATION_CATEGORY_META: Record<
  ConstellationCategory,
  {
    id: ConstellationCategory;
    labelTr: string;
    labelEn: string;
    accentHex: string;
  }
> = {
  disorder: {
    id: 'disorder',
    labelTr: 'Bozukluklar',
    labelEn: 'Disorders',
    accentHex: '#818CF8'
  },
  symptom: {
    id: 'symptom',
    labelTr: 'Belirtiler',
    labelEn: 'Symptoms',
    accentHex: '#A78BFA'
  },
  medication: {
    id: 'medication',
    labelTr: 'İlaçlar',
    labelEn: 'Medications',
    accentHex: '#22D3EE'
  },
  neurobiology: {
    id: 'neurobiology',
    labelTr: 'Nörobiyoloji',
    labelEn: 'Neurobiology',
    accentHex: '#38BDF8'
  },
  treatment: {
    id: 'treatment',
    labelTr: 'Tedavi',
    labelEn: 'Treatment',
    accentHex: '#60A5FA'
  },
  tool: {
    id: 'tool',
    labelTr: 'Klinik Araçlar',
    labelEn: 'Clinical Tools',
    accentHex: '#2DD4BF'
  },
  guideline: {
    id: 'guideline',
    labelTr: 'Kılavuzlar',
    labelEn: 'Guidelines',
    accentHex: '#C084FC'
  },
  reference: {
    id: 'reference',
    labelTr: 'Akademik Kaynaklar',
    labelEn: 'Academic References',
    accentHex: '#94A3B8'
  }
};

const RELATION_LABELS: Record<
  ConstellationRelationType,
  { tr: string; en: string }
> = {
  associated_condition: { tr: 'İlişkili Klinik Durum', en: 'Associated Condition' },
  differential_diagnosis: { tr: 'Ayırıcı Tanı', en: 'Differential Diagnosis' },
  clinical_monitoring: { tr: 'Klinik & Lab İzlem', en: 'Clinical & Lab Monitoring' },
  educational_relevance: { tr: 'Kavramsal İlişki', en: 'Conceptual Relevance' },
  treatment_relationship: { tr: 'Tedavi Seçeneği / İlişkisi', en: 'Treatment Relationship' },
  drug_safety: { tr: 'İlaç & Organ Güvenliği', en: 'Drug & Organ Safety' },
  established_causal: { tr: 'Organik / Doğrulanmış Etken', en: 'Established Organic Link' },
  guideline_basis: { tr: 'Kılavuz Dayanağı', en: 'Guideline Basis' },
  academic_source: { tr: 'Akademik Referans', en: 'Academic Reference' },
  neurobiology_link: { tr: 'Nörobiyolojik Bağlantı', en: 'Neurobiology Link' }
};

export interface ConstellationSnapshot {
  nodesById: Map<string, ConstellationNode>;
  allNodes: ConstellationNode[];
  edges: ConstellationEdge[];
  adjacency: Map<string, ConstellationNeighbor[]>;
}

let cachedSnapshot: ConstellationSnapshot | null = null;

function mapConnectionToNodeId(link: ClinicalConnectionLink): string {
  if (link.module === 'disorder') return `disorder:${link.id}`;
  if (link.module === 'medication') return `medication:${link.id}`;
  if (link.module === 'prescribing') return `treatment:prescribing:${link.id}`;
  if (link.module === 'symptom') return `symptom:${link.id}`;
  if (link.module === 'scale') return `tool:scale:${link.id}`;
  if (link.module === 'lab') return `tool:lab:${link.id}`;
  if (link.module === 'medcalc') return `tool:medcalc:${link.id}`;
  if (link.module === 'medpsych') return `disorder:medpsych:${link.id}`;
  return `tool:${link.id}`;
}

export const DEFAULT_CONSTELLATION_NODE_ID = 'disorder:mdd';

export const DIRECTED_CONSTELLATION_RELATIONS = new Set<ConstellationRelationType>([
  'guideline_basis',
  'academic_source',
  'established_causal'
]);

export function buildConstellationEdgeKey(
  aId: string,
  bId: string,
  relationType: ConstellationRelationType,
  contextKey?: string
): string {
  const basePair = DIRECTED_CONSTELLATION_RELATIONS.has(relationType)
    ? `${aId}->${bId}`
    : aId < bId
    ? `${aId}<->${bId}`
    : `${bId}<->${aId}`;
  return contextKey ? `${basePair}:${relationType}:${contextKey}` : `${basePair}:${relationType}`;
}

export function getConstellationSnapshot(): ConstellationSnapshot {
  if (cachedSnapshot) return cachedSnapshot;

  const nodesById = new Map<string, ConstellationNode>();
  const edges: ConstellationEdge[] = [];
  const edgeKeys = new Set<string>();

  const registerNode = (node: ConstellationNode) => {
    if (!nodesById.has(node.id)) {
      nodesById.set(node.id, node);
    }
  };

  const addEdge = (
    aId: string,
    bId: string,
    relationType: ConstellationRelationType,
    sourceDataset: string,
    customTr?: string,
    customEn?: string
  ) => {
    if (aId === bId || !nodesById.has(aId) || !nodesById.has(bId)) return;
    const dedupeKey = buildConstellationEdgeKey(aId, bId, relationType);
    if (edgeKeys.has(dedupeKey)) return;
    edgeKeys.add(dedupeKey);
    const meta = RELATION_LABELS[relationType];
    edges.push({
      id: dedupeKey,
      source: aId,
      target: bId,
      relationType,
      relationLabelTr: customTr || meta.tr,
      relationLabelEn: customEn || meta.en,
      sourceDataset
    });
  };

  // 1. Disorders
  for (const d of DISORDERS_DATA) {
    const enName = ENGLISH_DISORDER_NAMES[d.id]?.name || d.name;
    registerNode({
      id: `disorder:${d.id}`,
      group: 'disorder',
      labelTr: d.name,
      labelEn: enName,
      subtitleTr: `${d.dsmCode} · ${d.category}`,
      subtitleEn: `${d.dsmCode} · ${d.icd11Code}`,
      portal: 'professional',
      section: 'disorders',
      targetId: d.id,
      searchBlob: normalizeSearchText(`${d.id} ${d.name} ${enName} ${d.dsmCode} ${d.icd11Code} ${d.category}`)
    });
  }

  // 2. MedPsych Nexus (systemic organic psychiatric interfaces)
  for (const mp of MEDPSYCH_META_ITEMS) {
    registerNode({
      id: `disorder:medpsych:${mp.id}`,
      group: 'disorder',
      labelTr: mp.titleTr,
      labelEn: mp.titleEn,
      subtitleTr: 'MedPsych Nexus · Sistemik Ayırıcı Tanı',
      subtitleEn: 'MedPsych Nexus · Systemic Interface',
      portal: 'medpsych_nexus',
      targetId: mp.trSlug,
      searchBlob: normalizeSearchText(`${mp.id} ${mp.titleTr} ${mp.titleEn} ${mp.keywordsTr.join(' ')} ${mp.keywordsEn.join(' ')}`)
    });
  }

  // 3. Symptoms (A-Z)
  for (const s of COMMON_SYMPTOMS_DATA) {
    const enSym = getLocalizedSymptom(s, 'en');
    registerNode({
      id: `symptom:${s.slug}`,
      group: 'symptom',
      labelTr: s.medicalTerm || s.label,
      labelEn: enSym.medicalTerm || enSym.label,
      subtitleTr: 'Psikiyatri A–Z · Klinik Kavram',
      subtitleEn: 'Psychiatry A–Z · Clinical Concept',
      portal: 'patient',
      targetId: `belirtiler/${s.slug}`,
      searchBlob: normalizeSearchText(`${s.slug} ${s.label} ${s.medicalTerm} ${enSym.label} ${enSym.medicalTerm}`)
    });
  }

  // 4. Medications & Prescribing Assistant Profiles
  for (const m of MEDICATIONS_DATA) {
    const enName = ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName;
    const enClass = ENGLISH_DRUG_CLASS[m.drugClass] || m.drugClass;
    registerNode({
      id: `medication:${m.id}`,
      group: 'medication',
      labelTr: m.genericName,
      labelEn: enName,
      subtitleTr: m.drugClass,
      subtitleEn: enClass,
      portal: 'professional',
      section: 'treatments',
      targetId: m.id,
      searchBlob: normalizeSearchText(`${m.id} ${m.genericName} ${enName} ${m.drugClass} ${enClass} ${m.brandNamesTR.join(' ')}`)
    });

    registerNode({
      id: `treatment:prescribing:${m.id}`,
      group: 'treatment',
      labelTr: `Reçeteleme Güvenliği: ${m.genericName.split('(')[0].trim()}`,
      labelEn: `Prescribing Safety: ${enName.split('(')[0].trim()}`,
      subtitleTr: 'Reçeteleme Asistanı · Renal / Hepatik / Kardiyak',
      subtitleEn: 'Prescribing Assistant · Organ Safety',
      portal: 'prescribing_assistant',
      targetId: m.id,
      searchBlob: normalizeSearchText(`${m.id} prescribing receteleme ${m.genericName} ${enName}`)
    });
  }

  // 5. Psychotherapies
  for (const th of THERAPIES_DATA) {
    registerNode({
      id: `treatment:therapy:${th.id}`,
      group: 'treatment',
      labelTr: th.name,
      labelEn: th.id.toUpperCase(),
      subtitleTr: 'Psikoterapi Yaklaşımı',
      subtitleEn: 'Psychotherapy Modality',
      portal: 'patient',
      targetId: 'terapiler',
      searchBlob: normalizeSearchText(`${th.id} ${th.name} ${th.summary}`)
    });
  }

  // 6. Neurobiology (3D Lab Modules + Neuropsychiatry Topics)
  for (const [expKey, exp] of Object.entries(EN_EXP_BY_KEY)) {
    registerNode({
      id: `neurobiology:${expKey}`,
      group: 'neurobiology',
      labelTr: exp.label,
      labelEn: exp.label,
      subtitleTr: `Nörobilim 3D Laboratuvarı · ${exp.badge}`,
      subtitleEn: `3D Neuroscience Lab · ${exp.badge}`,
      portal: 'experimental',
      targetId: exp.trSlug,
      searchBlob: normalizeSearchText(`${expKey} ${exp.trSlug} ${exp.enSlug} ${exp.label} ${exp.badge}`)
    });
  }

  const NEUROBIOLOGY_CATS = new Set(['E', 'G', 'H', 'I', 'K']);
  for (const np of NEUROPSYCHIATRY_TOPICS) {
    const group: ConstellationCategory =
      np.categoryId === 'J'
        ? 'tool'
        : NEUROBIOLOGY_CATS.has(np.categoryId)
        ? 'neurobiology'
        : 'disorder';
    registerNode({
      id: `neuropsych:${np.id}`,
      group,
      labelTr: np.titleTr,
      labelEn: np.titleEn,
      subtitleTr: `Nöropsikiyatri · ${np.code}`,
      subtitleEn: `Neuropsychiatry · ${np.code}`,
      portal: 'neuropsychiatry',
      targetId: np.trSlug,
      searchBlob: normalizeSearchText(`${np.id} ${np.code} ${np.titleTr} ${np.titleEn} ${np.subtitleTr} ${np.subtitleEn}`)
    });
  }

  // 7. Clinical Tools (Scales, LabAtlas, MedCalc, Built-in Calculators)
  for (const sc of SCALES_DATA) {
    const enTitle = ENGLISH_SCALE_TITLES[sc.id] || sc.name;
    registerNode({
      id: `tool:scale:${sc.id}`,
      group: 'tool',
      labelTr: `${sc.code} · ${sc.name}`,
      labelEn: `${sc.code} · ${enTitle}`,
      subtitleTr: 'Klinik Değerlendirme Ölçeği',
      subtitleEn: 'Clinical Rating Scale',
      portal: 'professional',
      section: 'scales',
      targetId: sc.id,
      searchBlob: normalizeSearchText(`${sc.id} ${sc.code} ${sc.name} ${enTitle}`)
    });
  }

  for (const lab of LAB_ATLAS_META_ITEMS) {
    registerNode({
      id: `tool:lab:${lab.id}`,
      group: 'tool',
      labelTr: `LabAtlas: ${lab.nameTr}`,
      labelEn: `LabAtlas: ${lab.nameEn}`,
      subtitleTr: 'Laboratuvar Referans Parametresi',
      subtitleEn: 'Laboratory Reference Parameter',
      portal: 'lab_atlas',
      targetId: lab.trSlug,
      searchBlob: normalizeSearchText(`${lab.id} ${lab.nameTr} ${lab.nameEn} ${lab.aliasesTr.join(' ')} ${lab.aliasesEn.join(' ')}`)
    });
  }

  for (const mc of MEDCALC_META_ITEMS) {
    registerNode({
      id: `tool:medcalc:${mc.id}`,
      group: 'tool',
      labelTr: `MedCalc: ${mc.titleTr}`,
      labelEn: `MedCalc: ${mc.titleEn}`,
      subtitleTr: 'Klinik Hesaplayıcı',
      subtitleEn: 'Clinical Calculator',
      portal: 'medcalc_hub',
      targetId: mc.trSlug,
      searchBlob: normalizeSearchText(`${mc.id} ${mc.titleTr} ${mc.titleEn} ${mc.keywordsTr.join(' ')} ${mc.keywordsEn.join(' ')}`)
    });
  }

  const BUILTIN_CALCS = [
    { id: 'qtc', tr: 'QTc Hesaplayıcı (Bazett / Fridericia)', en: 'QTc Calculator (Bazett / Fridericia)' },
    { id: 'crcl', tr: 'Cockcroft-Gault CrCl Hesaplayıcı', en: 'Cockcroft-Gault CrCl Calculator' },
    { id: 'lithium', tr: 'Lityum Klinik Güvenlik Monitörü', en: 'Lithium Clinical Safety Monitor' },
    { id: 'cyp', tr: 'CYP450 Etkileşim Matrisi', en: 'CYP450 Interaction Matrix' },
    { id: 'interactions', tr: 'İlaç Etkileşim Radarı', en: 'Drug Interaction Radar' }
  ];
  for (const c of BUILTIN_CALCS) {
    registerNode({
      id: `tool:medcalc:${c.id}`,
      group: 'tool',
      labelTr: c.tr,
      labelEn: c.en,
      subtitleTr: 'Klinik Güvenlik Aracı',
      subtitleEn: 'Clinical Safety Tool',
      portal: 'professional',
      section: 'tables',
      searchBlob: normalizeSearchText(`${c.id} ${c.tr} ${c.en}`)
    });
  }

  // 8. Guidelines & Academic References
  const enGuidelineById = new Map(CLINICAL_GUIDELINES_DATA_EN.map((g) => [g.id, g]));
  for (const g of CLINICAL_GUIDELINES_DATA) {
    const enG = enGuidelineById.get(g.id);
    registerNode({
      id: `guideline:alg:${g.id}`,
      group: 'guideline',
      labelTr: g.shortTitle || g.title,
      labelEn: enG?.shortTitle || enG?.title || g.title,
      subtitleTr: `Tedavi Kılavuzu · ${g.sourceReference}`,
      subtitleEn: `Treatment Guideline · ${enG?.sourceReference || g.sourceReference}`,
      portal: 'evidence_hub',
      targetId: g.id,
      searchBlob: normalizeSearchText(`${g.id} ${g.title} ${enG?.title || ''} ${g.sourceReference}`)
    });
  }

  const enOffById = new Map(OFFICIAL_GUIDELINES_REGISTRY_EN.map((g) => [g.id, g]));
  for (const og of OFFICIAL_GUIDELINES_REGISTRY) {
    const enOg = enOffById.get(og.id);
    registerNode({
      id: `guideline:${og.id}`,
      group: 'guideline',
      labelTr: `${og.organizationAcronym} (${og.year}) · ${og.guidelineName}`,
      labelEn: `${enOg?.organizationAcronym || og.organizationAcronym} (${enOg?.year || og.year}) · ${enOg?.guidelineName || og.guidelineName}`,
      subtitleTr: `Resmî Kılavuz · ${og.category}`,
      subtitleEn: `Official Guideline · ${og.organizationAcronym}`,
      portal: 'evidence_hub',
      targetId: undefined,
      searchBlob: normalizeSearchText(`${og.id} ${og.organizationAcronym} ${og.guidelineName} ${og.category}`)
    });
  }

  const enRefById = new Map(ACADEMIC_REFERENCES_DATA_EN.map((r) => [r.id, r]));
  for (const ref of ACADEMIC_REFERENCES_DATA) {
    const enRef = enRefById.get(ref.id);
    registerNode({
      id: `reference:${ref.id}`,
      group: 'reference',
      labelTr: ref.title,
      labelEn: enRef?.title || ref.title,
      subtitleTr: `${ref.authors} (${ref.year})`,
      subtitleEn: `${enRef?.authors || ref.authors} (${ref.year})`,
      portal: 'evidence_hub',
      searchBlob: normalizeSearchText(`${ref.id} ${ref.title} ${enRef?.title || ''} ${ref.authors} ${ref.journalOrPublisher}`)
    });
  }

  for (const st of RESEARCH_STUDIES_DATA) {
    registerNode({
      id: `reference:${st.id}`,
      group: 'reference',
      labelTr: st.title.tr,
      labelEn: st.title.en,
      subtitleTr: `${st.journalOrAuthority} (${st.year})`,
      subtitleEn: `${st.journalOrAuthority} (${st.year})`,
      portal: 'research',
      targetId: st.id,
      searchBlob: normalizeSearchText(`${st.id} ${st.title.tr} ${st.title.en} ${st.journalOrAuthority} ${st.tags.join(' ')}`)
    });
  }

  // =========================================================================
  // BUILD SUPPORTED EDGES ONLY (Reusing existing repository relationships)
  // =========================================================================

  // A. Disorder -> Clinical Connections + Verified Academic References + Prescribing
  for (const [disorderId, links] of Object.entries(DISORDER_CLINICAL_CONNECTIONS)) {
    const srcId = `disorder:${disorderId}`;
    for (const lnk of links) {
      const dstId = mapConnectionToNodeId(lnk);
      addEdge(srcId, dstId, lnk.relationClass || 'associated_condition', 'clinicalConnections', lnk.labelTr, lnk.labelEn);
    }
  }

  for (const d of DISORDERS_DATA) {
    const srcId = `disorder:${d.id}`;
    if (d.references && d.references.length > 0) {
      const resolved = extractVerifiedAcademicLinks(d.references, false, 6);
      for (const v of resolved) {
        if (v.refId) addEdge(srcId, `reference:${v.refId}`, 'academic_source', 'disordersData');
        if (v.guidelineId) addEdge(srcId, `guideline:${v.guidelineId}`, 'guideline_basis', 'disordersData');
      }
    }
  }

  // B. Symptom -> Clinical Connections
  for (const [symSlug, links] of Object.entries(SYMPTOM_DISCOVERY_CONNECTIONS)) {
    const srcId = `symptom:${symSlug}`;
    for (const lnk of links) {
      const dstId = mapConnectionToNodeId(lnk);
      addEdge(srcId, dstId, lnk.relationClass || 'educational_relevance', 'clinicalConnections');
    }
  }

  // C. Medication -> Clinical Connections + Shared Evidence + Verified References
  for (const [medId, links] of Object.entries(MEDICATION_CLINICAL_CONNECTIONS)) {
    const srcId = `medication:${medId}`;
    for (const lnk of links) {
      const dstId = mapConnectionToNodeId(lnk);
      addEdge(srcId, dstId, lnk.relationClass || 'clinical_monitoring', 'clinicalConnections');
    }
  }

  for (const m of MEDICATIONS_DATA) {
    const srcId = `medication:${m.id}`;
    addEdge(srcId, `treatment:prescribing:${m.id}`, 'drug_safety', 'prescribingEvidenceAdapter');

    const shared = getSharedEvidenceForMedication(m.id, 'en');
    for (const g of shared.guidelines) {
      addEdge(srcId, `guideline:alg:${g.id}`, 'guideline_basis', 'prescribingEvidenceAdapter');
    }
    for (const s of shared.studies) {
      addEdge(srcId, `reference:${s.id}`, 'academic_source', 'prescribingEvidenceAdapter');
    }
    for (const r of shared.references) {
      addEdge(srcId, `reference:${r.id}`, 'academic_source', 'prescribingEvidenceAdapter');
    }
    if (m.references && m.references.length > 0) {
      const resolved = extractVerifiedAcademicLinks(m.references, false, 5);
      for (const v of resolved) {
        if (v.refId) addEdge(srcId, `reference:${v.refId}`, 'academic_source', 'medicationsData');
        if (v.guidelineId) addEdge(srcId, `guideline:${v.guidelineId}`, 'guideline_basis', 'medicationsData');
      }
    }
  }

  // D. Guidelines -> Linked Academic References
  for (const g of CLINICAL_GUIDELINES_DATA) {
    const srcId = `guideline:alg:${g.id}`;
    const resolved = extractVerifiedAcademicLinks([g.sourceReference, g.title], false, 5);
    for (const v of resolved) {
      if (v.refId) addEdge(srcId, `reference:${v.refId}`, 'academic_source', 'guidelinesData');
      if (v.guidelineId) addEdge(srcId, `guideline:${v.guidelineId}`, 'guideline_basis', 'guidelinesData');
    }
  }

  // E. Neuropsychiatry Topics -> CrossLinks + Verified References
  for (const np of NEUROPSYCHIATRY_TOPICS) {
    const srcId = `neuropsych:${np.id}`;
    for (const cl of np.crossLinks) {
      if (cl.portal === 'neuropsychiatry' && cl.targetId) {
        const resolvedNp = resolveNeuropsychTopicRef(cl.targetId);
        if (resolvedNp) {
          addEdge(srcId, `neuropsych:${resolvedNp.id}`, 'neurobiology_link', 'neuropsychiatry');
        }
      } else if (cl.portal === 'professional' && cl.section === 'disorders' && cl.targetId) {
        addEdge(srcId, `disorder:${cl.targetId}`, 'differential_diagnosis', 'neuropsychiatry');
      } else if (cl.portal === 'professional' && cl.section === 'treatments' && cl.targetId) {
        addEdge(srcId, `medication:${cl.targetId}`, 'treatment_relationship', 'neuropsychiatry');
      } else if (cl.portal === 'professional' && cl.section === 'scales' && cl.targetId) {
        addEdge(srcId, `tool:scale:${cl.targetId}`, 'clinical_monitoring', 'neuropsychiatry');
      } else if (cl.portal === 'medpsych_nexus' && cl.targetId) {
        const mp = MEDPSYCH_META_ITEMS.find((x) => x.trSlug === cl.targetId || x.id === cl.targetId);
        if (mp) addEdge(srcId, `disorder:medpsych:${mp.id}`, 'differential_diagnosis', 'neuropsychiatry');
      } else if (cl.portal === 'lab_atlas' && cl.targetId) {
        const lab = LAB_ATLAS_META_ITEMS.find((x) => x.trSlug === cl.targetId || x.id === cl.targetId);
        if (lab) addEdge(srcId, `tool:lab:${lab.id}`, 'clinical_monitoring', 'neuropsychiatry');
      } else if (cl.portal === 'medcalc_hub' && cl.targetId) {
        const mc = MEDCALC_META_ITEMS.find((x) => x.trSlug === cl.targetId || x.id === cl.targetId);
        if (mc) addEdge(srcId, `tool:medcalc:${mc.id}`, 'clinical_monitoring', 'neuropsychiatry');
      } else if (cl.portal === 'prescribing_assistant' && cl.targetId) {
        addEdge(srcId, `treatment:prescribing:${cl.targetId}`, 'drug_safety', 'neuropsychiatry');
      } else if (cl.portal === 'experimental' && cl.targetId) {
        addEdge(srcId, `neurobiology:${cl.targetId}`, 'neurobiology_link', 'neuropsychiatry');
      }
    }

    const resolvedRefs = extractVerifiedAcademicLinks(np.references, false, 4);
    for (const v of resolvedRefs) {
      if (v.refId) addEdge(srcId, `reference:${v.refId}`, 'academic_source', 'neuropsychiatry');
      if (v.guidelineId) addEdge(srcId, `guideline:${v.guidelineId}`, 'guideline_basis', 'neuropsychiatry');
    }
  }

  // F. Connect core 3D Neurobiology modules to key disorders/medications using exact domain entities
  const LAB_TO_CLINICAL_PAIRS: Array<[string, string, ConstellationRelationType]> = [
    ['synapse', 'disorder:mdd', 'neurobiology_link'],
    ['synapse', 'medication:sertraline', 'neurobiology_link'],
    ['interactions', 'tool:medcalc:cyp', 'drug_safety'],
    ['interactions', 'medication:fluoxetine', 'drug_safety'],
    ['pk', 'medication:lithium', 'neurobiology_link'],
    ['pk', 'medication:valproate', 'neurobiology_link'],
    ['circuits', 'neuropsych:np-g1', 'neurobiology_link'],
    ['circuits', 'disorder:schizophrenia', 'neurobiology_link'],
    ['sleep', 'disorder:insomnia', 'neurobiology_link'],
    ['autonomic', 'disorder:panic', 'neurobiology_link'],
    ['autonomic', 'disorder:gad', 'neurobiology_link'],
    ['neuromodulation', 'disorder:mdd', 'neurobiology_link'],
    ['hpa', 'disorder:ptsd', 'neurobiology_link']
  ];
  for (const [expKey, targetNodeId, rel] of LAB_TO_CLINICAL_PAIRS) {
    addEdge(`neurobiology:${expKey}`, targetNodeId, rel, 'neuroscienceEducationData');
  }

  // G. Connect all Research Hub Studies to their explicit clinical/medication/guideline targets
  const STUDY_CLINICAL_LINKS: Array<[string, string, ConstellationRelationType]> = [
    ['emergent-2-karxt', 'disorder:schizophrenia', 'treatment_relationship'],
    ['emergent-2-karxt', 'medication:xanomeline_trospium', 'academic_source'],
    ['emergent-2-karxt', 'guideline:alg:schizophrenia-guideline', 'guideline_basis'],
    ['emergent-3-karxt', 'disorder:schizophrenia', 'treatment_relationship'],
    ['emergent-3-karxt', 'medication:xanomeline_trospium', 'academic_source'],
    ['emergent-3-karxt', 'guideline:alg:schizophrenia-guideline', 'guideline_basis'],
    ['stanford-saint-itbs', 'guideline:alg:mdd-guideline', 'guideline_basis'],
    ['stanford-saint-itbs', 'neurobiology:neuromodulation', 'neurobiology_link'],
    ['stanford-saint-itbs', 'disorder:mdd', 'treatment_relationship'],
    ['compass-comp360-psilocybin', 'guideline:alg:mdd-guideline', 'guideline_basis'],
    ['compass-comp360-psilocybin', 'disorder:mdd', 'treatment_relationship'],
    ['fda-crl-lykos-mdma-2024', 'disorder:ptsd', 'treatment_relationship'],
    ['fda-crl-lykos-mdma-2024', 'guideline:alg:ptsd-cptsd-guideline', 'guideline_basis'],
    ['autoimmune-nmdar-psychiatry-boundaries', 'disorder:catatonia_syndrome', 'differential_diagnosis'],
    ['autoimmune-nmdar-psychiatry-boundaries', 'guideline:alg:catatonia-guideline', 'guideline_basis'],
    ['autoimmune-nmdar-psychiatry-boundaries', 'guideline:alg:schizophrenia-guideline', 'differential_diagnosis'],
    ['rejoyn-ct152-mirai-2024', 'guideline:alg:mdd-guideline', 'guideline_basis'],
    ['rejoyn-ct152-mirai-2024', 'disorder:mdd', 'treatment_relationship'],
    ['who-clinical-ai-ethics-2024', 'guideline:global-who-mhgap-2023', 'guideline_basis'],
    ['who-clinical-ai-ethics-2024', 'guideline:alg:mdd-guideline', 'educational_relevance'],
    ['cpic-ssri-pgx-2023', 'medication:sertraline', 'drug_safety'],
    ['cpic-ssri-pgx-2023', 'medication:escitalopram', 'drug_safety'],
    ['cpic-ssri-pgx-2023', 'reference:cpic_guidelines', 'academic_source'],
    ['stard-rush-2006', 'guideline:alg:mdd-guideline', 'guideline_basis'],
    ['stard-rush-2006', 'reference:stard_trial', 'academic_source'],
    ['stard-rush-2006', 'medication:sertraline', 'treatment_relationship'],
    ['balance-geddes-2010', 'disorder:bipolar', 'treatment_relationship'],
    ['balance-geddes-2010', 'guideline:alg:bipolar-guideline', 'guideline_basis'],
    ['balance-geddes-2010', 'medication:lithium', 'treatment_relationship'],
    ['balance-geddes-2010', 'medication:valproate', 'treatment_relationship'],
    ['balance-geddes-2010', 'reference:balance_trial', 'academic_source']
  ];
  for (const [studyId, targetNodeId, rel] of STUDY_CLINICAL_LINKS) {
    addEdge(`reference:${studyId}`, targetNodeId, rel, 'researchHubData');
  }

  // H. Connect Official Guidelines Registry & Core References to supported clinical entities
  const OFFICIAL_GUIDELINE_LINKS: Array<[string, string, ConstellationRelationType]> = [
    ['dep-canmat-2023', 'guideline:alg:mdd-guideline', 'guideline_basis'],
    ['dep-canmat-2023', 'disorder:mdd', 'guideline_basis'],
    ['dep-apa-2010', 'guideline:alg:mdd-guideline', 'guideline_basis'],
    ['dep-nice-2022', 'guideline:alg:mdd-guideline', 'guideline_basis'],
    ['dep-nice-2022', 'disorder:mdd', 'guideline_basis'],
    ['dep-ranzcp-2020', 'guideline:alg:mdd-guideline', 'guideline_basis'],
    ['dep-ranzcp-2020', 'guideline:alg:bipolar-guideline', 'guideline_basis'],
    ['dep-glad-pc-2018', 'guideline:alg:mdd-guideline', 'guideline_basis'],
    ['peri-canmat-2016', 'guideline:alg:perinatal-depression-guideline', 'guideline_basis'],
    ['peri-nams-2018', 'guideline:alg:perinatal-depression-guideline', 'guideline_basis'],
    ['bip-canmat-isbd-2018', 'guideline:alg:bipolar-guideline', 'guideline_basis'],
    ['bip-canmat-isbd-2018', 'disorder:bipolar', 'guideline_basis'],
    ['bip-apa-2002', 'guideline:alg:bipolar-guideline', 'guideline_basis'],
    ['bip-bap-2016', 'guideline:alg:bipolar-guideline', 'guideline_basis'],
    ['bip-ranzcp-2020', 'guideline:alg:bipolar-guideline', 'guideline_basis'],
    ['bip-consensus-parker-2017', 'disorder:bipolar2', 'guideline_basis'],
    ['scz-canadian-2017', 'guideline:alg:schizophrenia-guideline', 'guideline_basis'],
    ['scz-sign-2013', 'guideline:alg:schizophrenia-guideline', 'guideline_basis'],
    ['scz-apa-2021', 'guideline:alg:schizophrenia-guideline', 'guideline_basis'],
    ['scz-apa-2021', 'disorder:schizophrenia', 'guideline_basis'],
    ['scz-ranzcp-2016', 'guideline:alg:schizophrenia-guideline', 'guideline_basis'],
    ['anx-canadian-2014', 'guideline:alg:anxiety-panic-guideline', 'guideline_basis'],
    ['anx-apa-panic-2009', 'disorder:panic', 'guideline_basis'],
    ['anx-ranzcp-2018', 'guideline:alg:anxiety-panic-guideline', 'guideline_basis'],
    ['ocd-canadian-2014', 'guideline:alg:ocd-guideline', 'guideline_basis'],
    ['ocd-apa-2007', 'disorder:ocd', 'guideline_basis'],
    ['tricho-apa-2016', 'disorder:ocd', 'guideline_basis'],
    ['ptsd-canadian-2014', 'guideline:alg:ptsd-cptsd-guideline', 'guideline_basis'],
    ['ptsd-apa-2004', 'disorder:ptsd', 'guideline_basis'],
    ['ptsd-va-dod-2023', 'guideline:alg:ptsd-cptsd-guideline', 'guideline_basis'],
    ['ptsd-va-dod-2023', 'disorder:ptsd', 'guideline_basis'],
    ['did-isstd-2011', 'disorder:dissociative_amnesia', 'guideline_basis'],
    ['aud-canadian-2023', 'guideline:alg:alcohol-withdrawal-guideline', 'guideline_basis'],
    ['aud-canadian-2023', 'disorder:alcohol_use', 'guideline_basis'],
    ['aud-canadian-older-2020', 'disorder:alcohol_use', 'guideline_basis'],
    ['aud-bccsu-2019', 'disorder:alcohol_use', 'guideline_basis'],
    ['aud-apa-2018', 'guideline:alg:alcohol-withdrawal-guideline', 'guideline_basis'],
    ['aud-efns-wernicke-2010', 'guideline:alg:alcohol-withdrawal-guideline', 'guideline_basis'],
    ['rls-aasm-2025', 'guideline:alg:restless-legs-guideline', 'guideline_basis'],
    ['rls-aasm-2025', 'tool:lab:ferritin', 'clinical_monitoring'],
    ['pmdd-acog-2023', 'disorder:pmdd', 'guideline_basis'],
    ['pmdd-acog-2023', 'medication:sertraline', 'treatment_relationship'],
    ['cat-bap-2023', 'guideline:alg:catatonia-guideline', 'guideline_basis'],
    ['cat-bap-2023', 'disorder:catatonia_syndrome', 'guideline_basis'],
    ['selfharm-nice-ng225-2022', 'guideline:alg:self-harm-guideline', 'guideline_basis'],
    ['bzd-asam-2025', 'guideline:alg:benzodiazepine-tapering-guideline', 'guideline_basis'],
    ['bzd-asam-2025', 'medication:lorazepam', 'drug_safety'],
    ['scz-wfsbp-biological', 'guideline:alg:schizophrenia-guideline', 'guideline_basis'],
    ['dep-wfsbp-unipolar', 'guideline:alg:mdd-guideline', 'guideline_basis'],
    ['scz-epa-guidance', 'guideline:alg:schizophrenia-guideline', 'guideline_basis'],
    ['child-aacap-adhd', 'guideline:alg:adhd-guideline', 'guideline_basis'],
    ['child-aacap-adhd', 'disorder:childhood_adhd', 'guideline_basis'],
    ['tr-tpd-guidelines', 'guideline:alg:mdd-guideline', 'guideline_basis'],
    ['tr-tpd-guidelines', 'guideline:alg:schizophrenia-guideline', 'guideline_basis'],
    ['sleep-esrs-insomnia-2023', 'guideline:alg:chronic-insomnia-guideline', 'guideline_basis'],
    ['sleep-esrs-insomnia-2023', 'disorder:insomnia', 'guideline_basis'],
    ['ptsd-istss-2018', 'guideline:alg:ptsd-cptsd-guideline', 'guideline_basis'],
    ['cl-kdigo-ckd-2024', 'tool:lab:egfr', 'clinical_monitoring'],
    ['cl-kdigo-ckd-2024', 'medication:lithium', 'drug_safety'],
    ['cl-easl-dili-2019', 'tool:lab:alt', 'clinical_monitoring'],
    ['cl-aasld-dili-2023', 'tool:lab:ast', 'clinical_monitoring'],
    ['cl-esc-arrhythmia', 'tool:medcalc:qtc', 'clinical_monitoring'],
    ['cl-ada-diabetes', 'tool:lab:hba1c', 'clinical_monitoring'],
    ['cl-endocrine-prolactin', 'tool:lab:prolactin', 'clinical_monitoring'],
    ['global-who-mhgap-2023', 'guideline:alg:mdd-guideline', 'guideline_basis'],
    ['global-who-mhgap-2023', 'guideline:alg:schizophrenia-guideline', 'guideline_basis'],
    ['eau-sexual-reproductive-2024', 'disorder:sexual_dysfunctions_overview', 'guideline_basis'],
    ['eau-sexual-reproductive-2024', 'tool:scale:asex', 'clinical_monitoring'],
    ['isswsh-hsdd-2021', 'disorder:sexual_dysfunctions_overview', 'guideline_basis'],
    ['isswsh-hsdd-2021', 'medication:sertraline', 'drug_safety'],
    ['acog-fsd-213-2019', 'disorder:sexual_dysfunctions_overview', 'guideline_basis'],
    ['acog-fsd-213-2019', 'medication:risperidone', 'drug_safety']
  ];
  for (const [ogId, targetNodeId, rel] of OFFICIAL_GUIDELINE_LINKS) {
    addEdge(`guideline:${ogId}`, targetNodeId, rel, 'officialGuidelinesRegistry');
  }

  const ACADEMIC_REF_LINKS: Array<[string, string, ConstellationRelationType]> = [
    ['maudsley', 'guideline:alg:schizophrenia-guideline', 'academic_source'],
    ['stahl', 'neurobiology:synapse', 'academic_source'],
    ['kaplan_sadock', 'disorder:mdd', 'academic_source'],
    ['oxford_psychiatry', 'disorder:schizophrenia', 'academic_source'],
    ['dsm5tr', 'disorder:mdd', 'academic_source'],
    ['who_icd11', 'disorder:complex_ptsd', 'academic_source'],
    ['tpd_guidelines', 'guideline:tr-tpd-guidelines', 'academic_source'],
    ['canmat_mdd', 'guideline:dep-canmat-2023', 'academic_source'],
    ['canmat_isbd_bipolar', 'guideline:bip-canmat-isbd-2018', 'academic_source'],
    ['nice_ng222', 'guideline:dep-nice-2022', 'academic_source'],
    ['nice_ng225', 'guideline:selfharm-nice-ng225-2022', 'academic_source'],
    ['asam_bzd_tapering', 'guideline:bzd-asam-2025', 'academic_source'],
    ['fda_clozapine_2025', 'medication:clozapine', 'drug_safety'],
    ['bap_catatonia_2023', 'guideline:cat-bap-2023', 'academic_source'],
    ['acog_perinatal_2023', 'guideline:alg:perinatal-depression-guideline', 'academic_source'],
    ['stard_trial', 'guideline:alg:mdd-guideline', 'academic_source'],
    ['catie_trial', 'guideline:alg:schizophrenia-guideline', 'academic_source'],
    ['balance_trial', 'guideline:alg:bipolar-guideline', 'academic_source'],
    ['aasm_rls_2025', 'guideline:rls-aasm-2025', 'academic_source'],
    ['acog_pmdd_2023', 'guideline:pmdd-acog-2023', 'academic_source'],
    ['maudsley_deprescribing_2024', 'guideline:alg:benzodiazepine-tapering-guideline', 'academic_source'],
    ['ema_mhra_valproate_2024', 'medication:valproate', 'drug_safety'],
    ['va_dod_ptsd_2023', 'guideline:ptsd-va-dod-2023', 'academic_source'],
    ['agnp_tdm_consensus', 'tool:lab:lithium', 'clinical_monitoring']
  ];
  for (const [refId, targetNodeId, rel] of ACADEMIC_REF_LINKS) {
    addEdge(`reference:${refId}`, targetNodeId, rel, 'referencesData');
  }

  // Build adjacency list
  const adjacency = new Map<string, ConstellationNeighbor[]>();
  for (const edge of edges) {
    const srcNode = nodesById.get(edge.source);
    const dstNode = nodesById.get(edge.target);
    if (!srcNode || !dstNode) continue;
    if (!adjacency.has(edge.source)) adjacency.set(edge.source, []);
    if (!adjacency.has(edge.target)) adjacency.set(edge.target, []);
    adjacency.get(edge.source)!.push({ node: dstNode, edge });
    adjacency.get(edge.target)!.push({ node: srcNode, edge });
  }

  // Retain all nodes that have >=1 supported relationship for central discovery + searchable directory
  const connectedNodes = Array.from(nodesById.values()).filter(
    (n) => (adjacency.get(n.id)?.length || 0) > 0
  );

  cachedSnapshot = {
    nodesById,
    allNodes: connectedNodes,
    edges,
    adjacency
  };
  return cachedSnapshot;
}

export function resolveConstellationNodeId(rawRef?: string | null): string | null {
  const snapshot = getConstellationSnapshot();
  if (!rawRef || !rawRef.trim()) return null;
  const clean = rawRef.trim();
  if (snapshot.nodesById.has(clean) && (snapshot.adjacency.get(clean)?.length || 0) > 0) {
    return clean;
  }

  const strippedRef = clean.startsWith('ref:') ? clean.slice(4) : clean;
  const candidates = [
    `disorder:${clean}`,
    `medication:${clean}`,
    `neuropsych:${clean}`,
    `symptom:${clean}`,
    `guideline:${strippedRef}`,
    `guideline:alg:${clean}`,
    `reference:${strippedRef}`,
    `tool:scale:${clean}`,
    `neurobiology:${clean}`
  ];

  for (const c of candidates) {
    if (snapshot.nodesById.has(c) && (snapshot.adjacency.get(c)?.length || 0) > 0) {
      return c;
    }
  }
  return null;
}

export function getConstellationEgoNetwork(
  centerNodeId?: string | null,
  options?: {
    allowedGroups?: Set<ConstellationCategory>;
    limit?: number;
  }
): {
  centerNode: ConstellationNode;
  resolvedNodeId: string | null;
  notFound: boolean;
  requestedNodeId?: string;
  visibleNeighbors: ConstellationNeighbor[];
  totalFilteredCount: number;
  totalAllNeighborsCount: number;
  hasMore: boolean;
} {
  const snapshot = getConstellationSnapshot();
  const hasExplicitRef = Boolean(centerNodeId && centerNodeId.trim());
  const resolvedId = hasExplicitRef
    ? resolveConstellationNodeId(centerNodeId)
    : DEFAULT_CONSTELLATION_NODE_ID;

  if (hasExplicitRef && !resolvedId) {
    const fallbackNode =
      snapshot.nodesById.get(DEFAULT_CONSTELLATION_NODE_ID) || snapshot.allNodes[0];
    return {
      centerNode: fallbackNode,
      resolvedNodeId: null,
      notFound: true,
      requestedNodeId: centerNodeId!.trim(),
      visibleNeighbors: [],
      totalFilteredCount: 0,
      totalAllNeighborsCount: 0,
      hasMore: false
    };
  }

  const targetId = resolvedId || DEFAULT_CONSTELLATION_NODE_ID;
  const centerNode =
    snapshot.nodesById.get(targetId) || snapshot.allNodes[0];

  const allNeighbors = snapshot.adjacency.get(centerNode.id) || [];
  const seenEdgeIds = new Set<string>();
  const uniqueEdges = allNeighbors.filter((item) => {
    if (seenEdgeIds.has(item.edge.id)) return false;
    seenEdgeIds.add(item.edge.id);
    return true;
  });
  const filtered = options?.allowedGroups
    ? uniqueEdges.filter((item) => options.allowedGroups!.has(item.node.group))
    : uniqueEdges;

  const limit = options?.limit ?? 16;
  const visibleNeighbors = filtered.slice(0, limit);

  return {
    centerNode,
    resolvedNodeId: centerNode.id,
    notFound: false,
    visibleNeighbors,
    totalFilteredCount: filtered.length,
    totalAllNeighborsCount: allNeighbors.length,
    hasMore: filtered.length > visibleNeighbors.length
  };
}

export function searchConstellationNodes(
  query: string,
  lang: AppLanguage,
  groupFilter: ConstellationCategory | 'ALL' = 'ALL',
  limit = 24
): ConstellationNode[] {
  const snapshot = getConstellationSnapshot();
  const q = normalizeSearchText(query);
  const pool =
    groupFilter === 'ALL'
      ? snapshot.allNodes
      : snapshot.allNodes.filter((n) => n.group === groupFilter);

  if (!q) {
    // Prioritize flagship clinical central nodes first
    return [...pool]
      .sort(
        (a, b) =>
          (snapshot.adjacency.get(b.id)?.length || 0) -
          (snapshot.adjacency.get(a.id)?.length || 0)
      )
      .slice(0, limit);
  }

  return pool
    .filter((n) => {
      const label = normalizeSearchText(lang === 'en' ? n.labelEn : n.labelTr);
      return label.includes(q) || n.searchBlob.includes(q);
    })
    .slice(0, limit);
}
