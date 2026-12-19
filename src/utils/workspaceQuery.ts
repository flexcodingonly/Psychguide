// src/utils/workspaceQuery.ts
// Validated, privacy-safe URL query parameter parsing & serialization
// for Prescribing Assistant and Evidence Hub workspaces.
// Never persists patient parameters, laboratory values, or unverified IDs.

import {
  ACADEMIC_REFERENCE_ROUTE_IDS,
  CLINICAL_GUIDELINE_ROUTE_IDS,
  EVIDENCE_SUMMARY_ROUTE_IDS,
  MEDICATION_ROUTE_IDS,
  OFFICIAL_GUIDELINE_ROUTE_IDS,
  REGULATORY_UPDATE_ROUTE_IDS,
  RESEARCH_STUDY_ROUTE_IDS
} from '../data/routeLookup.generated';
import type { PrescribingOrganTab, SafetyFilterId } from '../data/prescribingEvidenceAdapter';
import type { UserPortalMode } from '../types';

export type EvidenceHubModuleId =
  | 'guidelines'
  | 'guideline_compare'
  | 'research_library'
  | 'regulatory_updates'
  | 'evidence_summaries'
  | 'reference_library';

export interface PrescribingQueryState {
  drug?: string;
  organ?: PrescribingOrganTab;
  compare: string[];
  compareMode: boolean;
  filter: SafetyFilterId;
}

export interface EvidenceHubQueryState {
  module?: EvidenceHubModuleId;
  id?: string;
}

const VALID_ORGANS: readonly PrescribingOrganTab[] = ['renal', 'hepatic', 'cardiac'];

const VALID_FILTERS: readonly SafetyFilterId[] = [
  'all',
  'dose_adjustment',
  'enhanced_monitoring',
  'contraindicated_restricted',
  'organ_data_available'
];

const MODULE_ALIAS_MAP: Record<string, EvidenceHubModuleId> = {
  guidelines: 'guidelines',
  guideline_compare: 'guideline_compare',
  compare: 'guideline_compare',
  research_library: 'research_library',
  research: 'research_library',
  regulatory_updates: 'regulatory_updates',
  regulatory: 'regulatory_updates',
  evidence_summaries: 'evidence_summaries',
  summaries: 'evidence_summaries',
  reference_library: 'reference_library',
  references: 'reference_library'
};

const MEDICATION_ID_SET = new Set(MEDICATION_ROUTE_IDS);
const CLINICAL_GUIDELINE_ID_SET = new Set(CLINICAL_GUIDELINE_ROUTE_IDS);
const OFFICIAL_GUIDELINE_ID_SET = new Set(OFFICIAL_GUIDELINE_ROUTE_IDS);
const RESEARCH_STUDY_ID_SET = new Set(RESEARCH_STUDY_ROUTE_IDS);
const ACADEMIC_REFERENCE_ID_SET = new Set(ACADEMIC_REFERENCE_ROUTE_IDS);
const EVIDENCE_SUMMARY_ID_SET = new Set(EVIDENCE_SUMMARY_ROUTE_IDS);
const REGULATORY_UPDATE_ID_SET = new Set(REGULATORY_UPDATE_ROUTE_IDS);

function isValidMedicationId(id: string | null | undefined): id is string {
  if (!id) return false;
  return MEDICATION_ID_SET.has(id);
}

export function isValidEvidenceRecordId(
  module: EvidenceHubModuleId | undefined,
  id: string | null | undefined
): boolean {
  if (!id) return false;
  switch (module) {
    case 'guidelines':
      return CLINICAL_GUIDELINE_ID_SET.has(id);
    case 'guideline_compare':
      return OFFICIAL_GUIDELINE_ID_SET.has(id);
    case 'research_library':
      return id === 'methodology' || RESEARCH_STUDY_ID_SET.has(id);
    case 'regulatory_updates':
      return REGULATORY_UPDATE_ID_SET.has(id);
    case 'evidence_summaries':
      return EVIDENCE_SUMMARY_ID_SET.has(id);
    case 'reference_library':
      return ACADEMIC_REFERENCE_ID_SET.has(id) || OFFICIAL_GUIDELINE_ID_SET.has(id);
    default:
      return (
        CLINICAL_GUIDELINE_ID_SET.has(id) ||
        RESEARCH_STUDY_ID_SET.has(id) ||
        REGULATORY_UPDATE_ID_SET.has(id) ||
        EVIDENCE_SUMMARY_ID_SET.has(id) ||
        OFFICIAL_GUIDELINE_ID_SET.has(id) ||
        ACADEMIC_REFERENCE_ID_SET.has(id)
      );
  }
}

export function parsePrescribingQuery(search: string): PrescribingQueryState {
  const empty: PrescribingQueryState = {
    drug: undefined,
    organ: undefined,
    compare: [],
    compareMode: false,
    filter: 'all'
  };
  if (!search) return empty;

  try {
    const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
    const rawDrug = params.get('drug')?.trim();
    const drug = isValidMedicationId(rawDrug) ? rawDrug : undefined;

    const rawOrgan = params.get('organ')?.trim().toLowerCase() as PrescribingOrganTab | undefined;
    const organ =
      rawOrgan && (VALID_ORGANS as readonly string[]).includes(rawOrgan) ? rawOrgan : undefined;

    const rawFilter = params.get('filter')?.trim().toLowerCase() as SafetyFilterId | undefined;
    const filter: SafetyFilterId =
      rawFilter && (VALID_FILTERS as readonly string[]).includes(rawFilter) ? rawFilter : 'all';

    const rawCompare = params.get('compare')?.trim();
    const compare: string[] = [];
    let compareMode = false;
    if (rawCompare) {
      if (rawCompare === '1' || rawCompare === 'true') {
        compareMode = true;
      } else {
        const seen = new Set<string>();
        for (const token of rawCompare.split(',')) {
          const clean = token.trim();
          if (isValidMedicationId(clean) && !seen.has(clean)) {
            seen.add(clean);
            compare.push(clean);
            if (compare.length >= 3) break;
          }
        }
        if (compare.length > 0) {
          compareMode = true;
        }
      }
    }

    return { drug, organ, compare, compareMode, filter };
  } catch {
    return empty;
  }
}

export function serializePrescribingQuery(state: Partial<PrescribingQueryState>): string {
  const params = new URLSearchParams();

  if (state.drug && isValidMedicationId(state.drug)) {
    params.set('drug', state.drug);
  }

  if (state.organ && (VALID_ORGANS as readonly string[]).includes(state.organ)) {
    params.set('organ', state.organ);
  }

  if (state.filter && state.filter !== 'all' && (VALID_FILTERS as readonly string[]).includes(state.filter)) {
    params.set('filter', state.filter);
  }

  if (state.compareMode) {
    const validCompare = Array.from(
      new Set((state.compare || []).filter((id) => isValidMedicationId(id)))
    ).slice(0, 3);
    if (validCompare.length > 0) {
      params.set('compare', validCompare.join(','));
    } else {
      params.set('compare', '1');
    }
  }

  const str = params.toString();
  return str ? `?${str}` : '';
}

export function parseEvidenceHubQuery(search: string): EvidenceHubQueryState {
  if (!search) return { module: undefined, id: undefined };

  try {
    const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);
    const rawModule = params.get('module')?.trim().toLowerCase();
    const module = rawModule ? MODULE_ALIAS_MAP[rawModule] : undefined;

    const rawId = params.get('id')?.trim();
    const id = rawId && isValidEvidenceRecordId(module, rawId) ? rawId : undefined;

    return { module, id };
  } catch {
    return { module: undefined, id: undefined };
  }
}

export function serializeEvidenceHubQuery(state: EvidenceHubQueryState): string {
  const params = new URLSearchParams();
  if (state.module && MODULE_ALIAS_MAP[state.module]) {
    params.set('module', MODULE_ALIAS_MAP[state.module]);
  }
  if (state.id && isValidEvidenceRecordId(state.module, state.id)) {
    params.set('id', state.id);
  }
  const str = params.toString();
  return str ? `?${str}` : '';
}

export function hasFilterOrWorkspaceQuery(portal: UserPortalMode, search: string): boolean {
  if (!search || search === '?') return false;
  if (portal === 'prescribing_assistant') {
    const parsed = parsePrescribingQuery(search);
    return Boolean(
      parsed.drug || parsed.organ || parsed.compareMode || (parsed.filter && parsed.filter !== 'all')
    );
  }
  if (portal === 'evidence_hub') {
    const parsed = parseEvidenceHubQuery(search);
    return Boolean(parsed.module || parsed.id);
  }
  if (portal === 'evidence_constellation') {
    return search.includes('node=');
  }
  if (portal === 'patient') {
    return search.includes('term=') || search.includes('tab=');
  }
  if (portal === 'merak') {
    return search.includes('candidate=');
  }
  return false;
}
