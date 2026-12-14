import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Calculator,
  ChevronDown,
  Columns3,
  ExternalLink,
  Info,
  Pill,
  Plus,
  Search,
  SlidersHorizontal,
  Stethoscope,
  Trash2,
  X
} from 'lucide-react';
import { AppLanguage, Medication, NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { MEDICATIONS_DATA } from '../data/medicationsData';
import { ENGLISH_DRUG_CLASS, ENGLISH_GENERIC_MED_NAMES } from '../i18n/enContentMap';
import {
  BilingualString,
  CardiacOrganData,
  HepaticOrganData,
  NOT_VERIFIED_CELL_LABEL,
  OrganVerificationStatus,
  PrescribingOrganTab,
  RenalOrganData,
  SafetyFilterId,
  UNVERIFIED_ORGAN_NOTICE,
  getMedicationAtcCode,
  getMedicationOrganStatus,
  getMedicationSafetySummary,
  getOrganCoverageCounts,
  getOrganPrescribingProfile,
  getOrganSourceMetadata,
  getSharedEvidenceForMedication,
  searchPrescribingMedications
} from '../data/prescribingEvidenceAdapter';
import { calculateCockcroftGaultCrCl } from '../utils/crclCalculator';
import { calculateQtcMetrics } from '../utils/qtcCalculator';
import { getRoutePath } from '../utils/seoConfig';
import { isFavorite, toggleFavorite } from '../utils/userPreferences';
import type { EvidenceHubModuleId } from './EvidenceHubView';

export interface PrescribingSyncPayload {
  drug: string;
  organ: PrescribingOrganTab;
  filter: SafetyFilterId;
  compare: string[];
  compareMode: boolean;
}

interface PrescribingAssistantViewProps {
  initialMedicationId?: string;
  initialOrgan?: PrescribingOrganTab;
  initialFilter?: SafetyFilterId;
  initialCompareIds?: string[];
  initialCompareMode?: boolean;
  embedded?: boolean;
  onSyncState?: (state: PrescribingSyncPayload) => void;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClinicalTool: (toolId: string) => void;
  onOpenEvidenceHub: (module?: EvidenceHubModuleId, targetId?: string) => void;
}

interface FieldSectionDef {
  id: string;
  title: string;
  fields: { key: string; label: string }[];
}

const PRIORITY_QUICK_IDS = [
  'lithium',
  'valproate',
  'lamotrigine',
  'clozapine',
  'olanzapine',
  'risperidone',
  'paliperidone',
  'sertraline',
  'duloxetine',
  'citalopram'
];

export const PrescribingAssistantView: React.FC<PrescribingAssistantViewProps> = ({
  initialMedicationId,
  initialOrgan,
  initialFilter,
  initialCompareIds,
  initialCompareMode,
  embedded = false,
  onSyncState,
  onNavigatePortal,
  onOpenClinicalTool,
  onOpenEvidenceHub
}) => {
  const { lang, isEn } = useLanguage();

  const [selectedMedId, setSelectedMedId] = useState<string>(() => {
    if (initialMedicationId && MEDICATIONS_DATA.some((m) => m.id === initialMedicationId)) {
      return initialMedicationId;
    }
    if (initialCompareIds && initialCompareIds.length > 0) {
      return initialCompareIds[0];
    }
    return 'lithium';
  });
  const [activeTab, setActiveTab] = useState<PrescribingOrganTab>(initialOrgan || 'renal');
  const [searchQuery, setSearchQuery] = useState('');
  const [safetyFilter, setSafetyFilter] = useState<SafetyFilterId>(initialFilter || 'all');
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);
  const [highlightedSearchIdx, setHighlightedSearchIdx] = useState(0);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Compare workspace state (2–3 medications; non-overwriting cap)
  const [compareMode, setCompareMode] = useState<boolean>(Boolean(initialCompareMode));
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    initialCompareIds && initialCompareIds.length > 0
      ? initialCompareIds.slice(0, 3)
      : ['lithium', 'valproate']
  );
  const [compareLimitWarning, setCompareLimitWarning] = useState(false);

  // Bookmark sync state
  const [bookmarked, setBookmarked] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isFavorite(`prescribing-${selectedMedId}`) : false
  );

  // Expandable Cockcroft-Gault CrCl state (explicit empty inputs — never pre-filled as patient data)
  const [showCrclTool, setShowCrclTool] = useState(false);
  const [cgAge, setCgAge] = useState('');
  const [cgWeight, setCgWeight] = useState('');
  const [cgScr, setCgScr] = useState('');
  const [cgSex, setCgSex] = useState<'male' | 'female'>('male');

  // Expandable QTc calculator state (explicit empty inputs)
  const [showQtcTool, setShowQtcTool] = useState(false);
  const [qtMsRaw, setQtMsRaw] = useState('');
  const [hrBpmRaw, setHrBpmRaw] = useState('');
  const [qtcSex, setQtcSex] = useState<'male' | 'female'>('male');

  // Secondary clinical details disclosure
  const [showSecondaryDetails, setShowSecondaryDetails] = useState(false);

  const hasUserInteractedRef = useRef(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const filterBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialMedicationId && MEDICATIONS_DATA.some((m) => m.id === initialMedicationId)) {
      setSelectedMedId(initialMedicationId);
    }
  }, [initialMedicationId]);

  useEffect(() => {
    if (initialOrgan) setActiveTab(initialOrgan);
  }, [initialOrgan]);

  useEffect(() => {
    if (initialFilter) setSafetyFilter(initialFilter);
  }, [initialFilter]);

  useEffect(() => {
    if (initialCompareIds && initialCompareIds.length > 0) {
      setCompareIds(initialCompareIds.slice(0, 3));
    }
  }, [initialCompareIds]);

  useEffect(() => {
    if (initialCompareMode !== undefined) {
      setCompareMode(initialCompareMode);
    }
  }, [initialCompareMode]);

  useEffect(() => {
    setShowSecondaryDetails(false);
  }, [selectedMedId, activeTab]);

  useEffect(() => {
    setBookmarked(isFavorite(`prescribing-${selectedMedId}`));
    const handleFavUpdate = () => setBookmarked(isFavorite(`prescribing-${selectedMedId}`));
    window.addEventListener('psychds_favorites_updated', handleFavUpdate);
    return () => window.removeEventListener('psychds_favorites_updated', handleFavUpdate);
  }, [selectedMedId]);

  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setIsSearchDropdownOpen(false);
      }
      if (filterBoxRef.current && !filterBoxRef.current.contains(e.target as Node)) {
        setIsFilterOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const emitSync = (overrides: Partial<PrescribingSyncPayload> = {}) => {
    hasUserInteractedRef.current = true;
    onSyncState?.({
      drug: overrides.drug ?? selectedMedId,
      organ: overrides.organ ?? activeTab,
      filter: overrides.filter ?? safetyFilter,
      compare: overrides.compare ?? compareIds,
      compareMode: overrides.compareMode ?? compareMode
    });
  };

  const pick = (val: BilingualString | undefined, language: AppLanguage): string | undefined => {
    if (!val) return undefined;
    return language === 'en' ? val.en : val.tr;
  };

  const getMedName = (med: Medication): string =>
    isEn ? ENGLISH_GENERIC_MED_NAMES[med.id] || med.genericName : med.genericName;

  const getMedClass = (med: Medication): string =>
    isEn ? ENGLISH_DRUG_CLASS[med.drugClass] || med.drugClass : med.drugClass;

  const coverageCounts = useMemo(() => getOrganCoverageCounts(), []);

  const filteredMedications = useMemo(
    () => searchPrescribingMedications(searchQuery, safetyFilter, activeTab),
    [searchQuery, safetyFilter, activeTab]
  );

  const quickPriorityMeds = useMemo(
    () =>
      PRIORITY_QUICK_IDS.map((id) => MEDICATIONS_DATA.find((m) => m.id === id)).filter(
        (m): m is Medication => Boolean(m)
      ),
    []
  );

  const selectedMedication = useMemo(
    () => MEDICATIONS_DATA.find((m) => m.id === selectedMedId) || MEDICATIONS_DATA[0],
    [selectedMedId]
  );

  const activeOrganStatus = useMemo(
    () => getMedicationOrganStatus(selectedMedication.id, activeTab),
    [selectedMedication.id, activeTab]
  );

  const selectedAtcCode = useMemo(
    () => getMedicationAtcCode(selectedMedication.id),
    [selectedMedication.id]
  );

  const activeOrganProfile = useMemo(
    () => getOrganPrescribingProfile(selectedMedication.id, activeTab),
    [selectedMedication.id, activeTab]
  );

  const activeSourceMetadata = useMemo(
    () => getOrganSourceMetadata(selectedMedication.id, activeTab),
    [selectedMedication.id, activeTab]
  );

  const sharedEvidence = useMemo(
    () => getSharedEvidenceForMedication(selectedMedication.id, lang),
    [selectedMedication.id, lang]
  );

  const crclResult = useMemo(() => {
    if (!cgAge.trim() || !cgWeight.trim() || !cgScr.trim()) return null;
    return calculateCockcroftGaultCrCl({
      ageRaw: cgAge,
      weightRaw: cgWeight,
      creatinineRaw: cgScr,
      sex: cgSex,
      isEn
    });
  }, [cgAge, cgWeight, cgScr, cgSex, isEn]);

  const qtcResult = useMemo(() => {
    if (!qtMsRaw.trim() || !hrBpmRaw.trim()) return null;
    const qt = Number(qtMsRaw);
    const hr = Number(hrBpmRaw);
    return calculateQtcMetrics(
      Number.isFinite(qt) ? qt : null,
      Number.isFinite(hr) ? hr : null,
      qtcSex,
      null
    );
  }, [qtMsRaw, hrBpmRaw, qtcSex]);

  const handleSelectMedication = (medId: string) => {
    setSelectedMedId(medId);
    setIsSearchDropdownOpen(false);
    setHighlightedSearchIdx(0);
    emitSync({ drug: medId });
  };

  const handleSelectOrgan = (tab: PrescribingOrganTab) => {
    setActiveTab(tab);
    emitSync({ organ: tab });
  };

  const handleSelectFilter = (filter: SafetyFilterId) => {
    setSafetyFilter(filter);
    setIsFilterOpen(false);
    emitSync({ filter });
  };

  const handleToggleCompareDrug = (medId: string) => {
    setCompareLimitWarning(false);
    if (compareIds.includes(medId)) {
      const next = compareIds.filter((id) => id !== medId);
      setCompareIds(next);
      emitSync({ compare: next });
      return;
    }
    if (compareIds.length >= 3) {
      setCompareLimitWarning(true);
      return;
    }
    const next = [...compareIds, medId];
    setCompareIds(next);
    setCompareMode(true);
    emitSync({ compare: next, compareMode: true });
  };

  const handleClearCompare = () => {
    setCompareIds([]);
    setCompareLimitWarning(false);
    emitSync({ compare: [], compareMode: true });
  };

  const handleToggleBookmark = () => {
    const med = selectedMedication;
    const nextState = toggleFavorite({
      id: `prescribing-${med.id}`,
      title: getMedName(med),
      subtitle: getMedClass(med),
      category: isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı',
      portal: 'prescribing_assistant',
      targetId: med.id
    });
    setBookmarked(nextState);
  };

  const compareMedications = useMemo(
    () =>
      compareIds
        .map((id) => MEDICATIONS_DATA.find((m) => m.id === id))
        .filter((m): m is Medication => Boolean(m)),
    [compareIds]
  );

  const organCards = useMemo(
    () => [
      {
        id: 'renal' as const,
        title: isEn ? 'Renal' : 'Böbrek',
        image: '/images/prescribing/renal.webp'
      },
      {
        id: 'hepatic' as const,
        title: isEn ? 'Hepatic' : 'Karaciğer',
        image: '/images/prescribing/hepatic.webp'
      },
      {
        id: 'cardiac' as const,
        title: isEn ? 'Cardiac' : 'Kalp',
        image: '/images/prescribing/cardiac.webp'
      }
    ],
    [isEn]
  );

  const filterOptions: { id: SafetyFilterId; label: string }[] = useMemo(
    () => [
      { id: 'all', label: isEn ? 'All medications' : 'Tüm ilaçlar' },
      {
        id: 'dose_adjustment',
        label: isEn ? 'Dose adjustment info' : 'Doz ayarı bilgisi'
      },
      {
        id: 'enhanced_monitoring',
        label: isEn ? 'Enhanced monitoring' : 'Yakın izlem gereksinimi'
      },
      {
        id: 'contraindicated_restricted',
        label: isEn ? 'Contraindicated / restricted' : 'Kontrendikasyon / kısıtlama'
      },
      {
        id: 'organ_data_available',
        label: isEn ? 'Organ data available' : 'Organ verisi mevcut'
      }
    ],
    [isEn]
  );

  const activeFilterLabel = filterOptions.find((f) => f.id === safetyFilter)?.label;

  // Attribute rows rendered in Compare table for the active organ
  const organAttributeRows = useMemo(() => {
    if (activeTab === 'renal') {
      return [
        { key: 'renalElimination', label: isEn ? 'Renal elimination' : 'Renal eliminasyon' },
        {
          key: 'renalDoseConsiderations',
          label: isEn ? 'Renal dose considerations' : 'Böbrek doz değerlendirmesi'
        },
        {
          key: 'crclEgfrRequirements',
          label: isEn ? 'CrCl / eGFR requirements' : 'CrCl / eGFR gereksinimleri'
        },
        {
          key: 'activeMetaboliteAccumulation',
          label: isEn ? 'Active metabolite accumulation' : 'Aktif metabolit birikimi'
        },
        {
          key: 'dialysisConsiderations',
          label: isEn ? 'Dialysis considerations' : 'Diyaliz değerlendirmesi'
        },
        { key: 'nephrotoxicity', label: isEn ? 'Nephrotoxicity' : 'Nefrotoksisite' },
        { key: 'tdm', label: isEn ? 'Therapeutic drug monitoring' : 'Terapötik ilaç izlemi (TDM)' },
        { key: 'labMonitoring', label: isEn ? 'Laboratory monitoring' : 'Laboratuvar izlemi' },
        { key: 'relevantInteractions', label: isEn ? 'Relevant interactions' : 'İlgili renal etkileşimler' }
      ];
    }
    if (activeTab === 'hepatic') {
      return [
        { key: 'hepaticMetabolism', label: isEn ? 'Hepatic metabolism' : 'Hepatik metabolizma' },
        { key: 'cypPathways', label: isEn ? 'CYP pathways' : 'CYP yolakları' },
        { key: 'activeMetabolites', label: isEn ? 'Active metabolites' : 'Aktif metabolitler' },
        {
          key: 'childPughConsiderations',
          label: isEn ? 'Child-Pugh considerations' : 'Child-Pugh değerlendirmesi'
        },
        {
          key: 'hepaticDoseRestrictions',
          label: isEn ? 'Hepatic dose restrictions' : 'Hepatik doz kısıtlamaları'
        },
        { key: 'hepatotoxicity', label: isEn ? 'Hepatotoxicity' : 'Hepatotoksisite' },
        {
          key: 'encephalopathyAndSedation',
          label: isEn ? 'Encephalopathy and sedation' : 'Ensefalopati ve sedasyon'
        },
        {
          key: 'liverFunctionMonitoring',
          label: isEn ? 'Liver function monitoring' : 'Karaciğer fonksiyon izlemi'
        },
        { key: 'contraindications', label: isEn ? 'Contraindications' : 'Kontrendikasyonlar' }
      ];
    }
    return [
      { key: 'qtcProlongation', label: isEn ? 'QTc prolongation' : 'QTc uzaması' },
      { key: 'tdpRisk', label: isEn ? 'Torsades de Pointes risk' : 'Torsades de Pointes riski' },
      {
        key: 'prQrsConductionEffects',
        label: isEn ? 'PR / QRS conduction effects' : 'PR / QRS iletim etkileri'
      },
      { key: 'heartRateEffects', label: isEn ? 'Heart rate effects' : 'Kalp hızı etkileri' },
      {
        key: 'bpAndOrthostaticEffects',
        label: isEn ? 'Blood pressure and orthostatic effects' : 'Kan basıncı ve ortostatik etkiler'
      },
      {
        key: 'myocarditisCardiomyopathyWarnings',
        label: isEn
          ? 'Myocarditis and cardiomyopathy warnings'
          : 'Miyokardit ve kardiyomiyopati uyarıları'
      },
      { key: 'cardiacInteractions', label: isEn ? 'Cardiac interactions' : 'Kardiyak etkileşimler' },
      {
        key: 'ecgAndElectrolyteMonitoring',
        label: isEn ? 'ECG and electrolyte monitoring' : 'EKG ve elektrolit izlemi'
      }
    ];
  }, [activeTab, isEn]);

  // Primary high-yield 2-column grid + secondary expandable fields per organ
  const { primaryOrganGroups, secondaryOrganFields } = useMemo<{
    primaryOrganGroups: FieldSectionDef[];
    secondaryOrganFields: { key: string; label: string }[];
  }>(() => {
    if (activeTab === 'renal') {
      return {
        primaryOrganGroups: [
          {
            id: 'dose',
            title: isEn ? 'Dose & Restrictions' : 'Doz ve Kısıtlamalar',
            fields: [
              {
                key: 'renalDoseConsiderations',
                label: isEn ? 'Dose considerations' : 'Doz değerlendirmesi'
              },
              {
                key: 'crclEgfrRequirements',
                label: isEn ? 'CrCl / eGFR thresholds' : 'CrCl / eGFR eşikleri'
              }
            ]
          },
          {
            id: 'monitoring',
            title: isEn ? 'Monitoring & Safety' : 'İzlem ve Güvenlik',
            fields: [
              { key: 'tdm', label: isEn ? 'Therapeutic drug monitoring' : 'Serum düzey izlemi (TDM)' },
              { key: 'labMonitoring', label: isEn ? 'Laboratory monitoring' : 'Laboratuvar izlemi' },
              { key: 'nephrotoxicity', label: isEn ? 'Nephrotoxicity warning' : 'Nefrotoksisite uyarısı' }
            ]
          },
          {
            id: 'elimination',
            title: isEn ? 'Elimination & Interactions' : 'Eliminasyon ve Etkileşimler',
            fields: [
              { key: 'renalElimination', label: isEn ? 'Renal elimination' : 'Renal eliminasyon' },
              { key: 'relevantInteractions', label: isEn ? 'Relevant interactions' : 'Renal etkileşimler' }
            ]
          }
        ],
        secondaryOrganFields: [
          {
            key: 'activeMetaboliteAccumulation',
            label: isEn ? 'Active metabolite accumulation' : 'Aktif metabolit birikimi'
          },
          {
            key: 'dialysisConsiderations',
            label: isEn ? 'Dialysis considerations' : 'Diyaliz değerlendirmesi'
          }
        ]
      };
    }

    if (activeTab === 'hepatic') {
      return {
        primaryOrganGroups: [
          {
            id: 'dose',
            title: isEn ? 'Restrictions & Contraindications' : 'Kısıtlamalar ve Kontrendikasyonlar',
            fields: [
              {
                key: 'hepaticDoseRestrictions',
                label: isEn ? 'Dose restrictions' : 'Doz kısıtlamaları'
              },
              {
                key: 'childPughConsiderations',
                label: isEn ? 'Child-Pugh considerations' : 'Child-Pugh değerlendirmesi'
              },
              {
                key: 'contraindications',
                label: isEn ? 'Contraindications' : 'Kontrendikasyonlar'
              }
            ]
          },
          {
            id: 'safety',
            title: isEn ? 'Monitoring & Hepatic Warnings' : 'İzlem ve Hepatik Uyarılar',
            fields: [
              {
                key: 'liverFunctionMonitoring',
                label: isEn ? 'Liver function monitoring' : 'Karaciğer fonksiyon izlemi'
              },
              { key: 'hepatotoxicity', label: isEn ? 'Hepatotoxicity risk' : 'Hepatotoksisite riski' },
              {
                key: 'encephalopathyAndSedation',
                label: isEn ? 'Encephalopathy & sedation' : 'Ensefalopati ve sedasyon'
              }
            ]
          },
          {
            id: 'metabolism',
            title: isEn ? 'Metabolism & CYP Interactions' : 'Metabolizma ve CYP Etkileşimleri',
            fields: [
              { key: 'hepaticMetabolism', label: isEn ? 'Hepatic metabolism' : 'Hepatik metabolizma' },
              { key: 'cypPathways', label: isEn ? 'CYP pathways' : 'CYP yolakları' }
            ]
          }
        ],
        secondaryOrganFields: [
          { key: 'activeMetabolites', label: isEn ? 'Active metabolites' : 'Aktif metabolitler' }
        ]
      };
    }

    return {
      primaryOrganGroups: [
        {
          id: 'arrhythmia',
          title: isEn ? 'QTc & Arrhythmia Warnings' : 'QTc ve Aritmi Uyarıları',
          fields: [
            { key: 'qtcProlongation', label: isEn ? 'QTc prolongation' : 'QTc uzaması' },
            { key: 'tdpRisk', label: isEn ? 'Torsades de Pointes risk' : 'Torsades de Pointes riski' },
            {
              key: 'myocarditisCardiomyopathyWarnings',
              label: isEn
                ? 'Myocarditis & cardiomyopathy'
                : 'Miyokardit ve kardiyomiyopati'
            }
          ]
        },
        {
          id: 'monitoring',
          title: isEn ? 'Monitoring & Interactions' : 'İzlem ve Etkileşimler',
          fields: [
            {
              key: 'ecgAndElectrolyteMonitoring',
              label: isEn ? 'ECG & electrolyte monitoring' : 'EKG ve elektrolit izlemi'
            },
            {
              key: 'cardiacInteractions',
              label: isEn ? 'Cardiac interactions' : 'Kardiyak etkileşimler'
            },
            {
              key: 'bpAndOrthostaticEffects',
              label: isEn ? 'Blood pressure & orthostasis' : 'Kan basıncı ve ortostaz'
            }
          ]
        }
      ],
      secondaryOrganFields: [
        {
          key: 'prQrsConductionEffects',
          label: isEn ? 'PR / QRS conduction effects' : 'PR / QRS iletim etkileri'
        },
        {
          key: 'heartRateEffects',
          label: isEn ? 'Heart rate effects' : 'Kalp hızı etkileri'
        }
      ]
    };
  }, [activeTab, isEn]);

  const readFieldText = (
    profile: RenalOrganData | HepaticOrganData | CardiacOrganData,
    key: string
  ): string | undefined => {
    const record = profile as unknown as Record<string, unknown>;
    const value = record[key];
    if (!value) return undefined;
    if (Array.isArray(value)) {
      return value.length > 0 ? value.join(' · ') : undefined;
    }
    return pick(value as BilingualString, lang);
  };

  const renderVerificationStatusText = (status: OrganVerificationStatus) => {
    if (status === 'primary_source_verified') {
      return (
        <span className="font-mono text-[11px] font-semibold text-[#152438]">
          {isEn ? 'Primary Source Verified' : 'Birincil Kaynak Doğrulandı'}
        </span>
      );
    }
    if (status === 'organ_info_available') {
      return (
        <span className="font-mono text-[11px] font-medium text-[#152438]">
          {isEn ? 'Organ Profile Available' : 'Organ Profili Mevcut'}
        </span>
      );
    }
    if (status === 'clinical_review_pending') {
      return (
        <span className="font-mono text-[11px] font-medium text-[#724e10]">
          {isEn ? 'Active Organ Unverified' : 'Bu Organ Doğrulanmadı'}
        </span>
      );
    }
    return (
      <span className="font-mono text-[11px] text-[#52677F]">
        {isEn ? 'Info Unavailable' : 'Organ Verisi Yok'}
      </span>
    );
  };

  // Strictly NO green safety flags anywhere; concise text-first clinical warnings
  const renderSafetyFlags = (medId: string, organScope?: PrescribingOrganTab) => {
    const prof = organScope ? getOrganPrescribingProfile(medId, organScope) : null;
    const summary = getMedicationSafetySummary(medId);

    const hasData = prof ? prof.hasVerifiedData : summary.hasAnyOrganData;
    if (!hasData) {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs text-[#52677F]">
          <Info className="w-3.5 h-3.5 shrink-0" />
          <span>{isEn ? 'Organ data unverified' : 'Organ verisi doğrulanmadı'}</span>
        </span>
      );
    }

    const flags = prof ? prof.flags : summary;
    const items: { label: string; toneClass: string }[] = [];
    if (flags.contraindicatedOrRestricted) {
      items.push({
        label: isEn ? 'Contraindication / restriction' : 'Kontrendikasyon / kısıtlama',
        toneClass: 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc7]'
      });
    }
    if (flags.doseAdjustment) {
      items.push({
        label: isEn ? 'Dose considerations' : 'Doz değerlendirmesi',
        toneClass: 'bg-[#E9EEF3] text-[#152438] border-[#D5DEE7]'
      });
    }
    if (flags.enhancedMonitoring) {
      items.push({
        label: isEn ? 'Monitoring' : 'İzlem',
        toneClass: 'bg-[#f6ecd6] text-[#724e10] border-[#e6d5ad]'
      });
    }

    if (items.length === 0) return null;

    return (
      <div className="flex flex-wrap items-center gap-1.5">
        {items.map((item) => (
          <span
            key={item.label}
            className={`inline-flex items-center px-2.5 py-0.5 rounded-md border text-[11px] font-medium ${item.toneClass}`}
          >
            {item.label}
          </span>
        ))}
      </div>
    );
  };

  const fullMonographHref = getRoutePath(
    'professional',
    'treatments',
    selectedMedication.id,
    lang
  );

  const visibleSearchResults = filteredMedications.slice(0, 14);

  const activeOrganTitle = organCards.find((c) => c.id === activeTab)?.title || '';

  const populatedSecondaryFields = secondaryOrganFields
    .map((f) => ({ ...f, value: readFieldText(activeOrganProfile, f.key) }))
    .filter((f): f is { key: string; label: string; value: string } => Boolean(f.value));

  const hasConnectedEvidence =
    activeSourceMetadata.length > 0 ||
    sharedEvidence.regulatoryUpdates.length > 0 ||
    sharedEvidence.guidelines.length > 0 ||
    sharedEvidence.studies.length > 0 ||
    sharedEvidence.interactionsCount > 0;

  return (
    <div
      className={`bg-[#F2F3F5] text-[#152438] ${
        embedded ? 'rounded-2xl border border-[#D5DEE7] p-3.5 sm:p-5' : 'rounded-2xl p-3 sm:p-5'
      }`}
    >
      <div className="max-w-5xl mx-auto space-y-4">
        {/* Optional Standalone Breadcrumb Strip (hidden when embedded inside Clinical Tools) */}
        {!embedded && (
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#D5DEE7]">
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#52677F]">
              <button
                type="button"
                onClick={() => onNavigatePortal('home')}
                className="inline-flex items-center gap-1 text-[#152438] hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{isEn ? 'Home' : 'Ana Sayfa'}</span>
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigatePortal('professional', undefined)}
                className="hover:text-[#152438] cursor-pointer"
              >
                {isEn ? 'Clinical Workspace' : 'Klinik Çalışma Alanı'}
              </button>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[#152438]">
                {isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onOpenEvidenceHub('guidelines')}
                className="min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#152438] transition-colors duration-150 cursor-pointer"
              >
                <span>{isEn ? 'Evidence Hub' : 'Kanıt Merkezi'}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#52677F]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePortal('professional', 'tables')}
                className="min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#152438] transition-colors duration-150 cursor-pointer"
              >
                <Stethoscope className="w-3.5 h-3.5 text-[#52677F]" />
                <span>{isEn ? 'Clinical Tools' : 'Klinik Araçlar'}</span>
              </button>
            </div>
          </div>
        )}

        {/* 1. SMALL TRPSYCH LABS / PRESCRIBING ASSISTANT LABEL */}
        <div className="flex items-center justify-between gap-2 px-0.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.11em] text-[#52677F]">
            {isEn
              ? 'TRPsych Labs · Prescribing Assistant'
              : 'TRPsych Labs · Reçeteleme Asistanı'}
          </p>
        </div>

        {/* 2. SELECTED MEDICATION IDENTITY CARD (LARGEST, MOST PROMINENT TITLE) */}
        <section className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-6 shadow-[0_1px_2px_rgba(21,36,56,0.04)] space-y-3.5">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-1.5">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#52677F]">
                {isEn ? 'Medication Profile' : 'İlaç Profili'} ·{' '}
                {selectedMedication.genericName.slice(0, 2).toUpperCase()}
              </div>
              <h1 className="font-sans font-bold text-3xl sm:text-4xl text-[#152438] tracking-tight leading-[1.1] break-words">
                {getMedName(selectedMedication)}
              </h1>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#52677F]">
                <span className="font-medium text-[#152438]">{getMedClass(selectedMedication)}</span>
                {selectedAtcCode && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-xs tabular-nums">ATC {selectedAtcCode}</span>
                  </>
                )}
                {selectedMedication.brandNamesTR.length > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="truncate max-w-full sm:max-w-md">
                      {selectedMedication.brandNamesTR.slice(0, 4).join(', ')}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Bookmark action */}
            <button
              type="button"
              onClick={handleToggleBookmark}
              aria-pressed={bookmarked}
              aria-label={isEn ? 'Bookmark medication' : 'İlacı sabitle'}
              className={`min-h-[38px] shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors duration-150 cursor-pointer ${
                bookmarked
                  ? 'bg-[#17283C] text-white border-[#17283C]'
                  : 'bg-[#F2F3F5] hover:bg-[#E9EEF3] text-[#152438] border-[#D5DEE7]'
              }`}
            >
              {bookmarked ? (
                <BookmarkCheck className="w-4 h-4" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
              <span className="hidden sm:inline">
                {bookmarked ? (isEn ? 'Saved' : 'Kayıtlı') : isEn ? 'Save' : 'Sabitle'}
              </span>
            </button>
          </div>

          {/* Organ-specific clinical warnings + Compact Compare & Full Monograph actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-[#E6ECF2]">
            <div className="flex flex-wrap items-center gap-2.5">
              {renderVerificationStatusText(activeOrganStatus)}
              {renderSafetyFlags(selectedMedication.id, activeTab)}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleToggleCompareDrug(selectedMedication.id)}
                className={`min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  compareIds.includes(selectedMedication.id)
                    ? 'bg-[#17283C] text-white border-[#17283C]'
                    : 'bg-[#F2F3F5] hover:bg-[#E9EEF3] text-[#152438] border-[#D5DEE7]'
                }`}
              >
                <Columns3 className="w-3.5 h-3.5" />
                <span>
                  {compareIds.includes(selectedMedication.id)
                    ? isEn
                      ? 'In Compare'
                      : 'Karşılaştırmada'
                    : isEn
                    ? '+ Compare'
                    : '+ Karşılaştır'}
                </span>
              </button>

              <a
                href={fullMonographHref}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigatePortal('professional', 'treatments', selectedMedication.id);
                }}
                className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F2F3F5] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#152438] text-xs font-semibold transition-colors duration-150 whitespace-nowrap"
              >
                <Pill className="w-3.5 h-3.5 text-[#52677F]" />
                <span>{isEn ? 'Full Monograph' : 'Tam Monograf'}</span>
                <ExternalLink className="w-3 h-3 text-[#52677F]" />
              </a>
            </div>
          </div>

          {compareLimitWarning && !compareMode && (
            <div className="rounded-xl bg-[#fdf8ee] border border-[#e6d5ad] px-3.5 py-2 text-xs text-[#724e10] flex items-center justify-between gap-2">
              <span>
                {isEn
                  ? 'Compare already has 3 medications. Open Compare to remove one before adding another.'
                  : 'Karşılaştırma listesinde zaten 3 ilaç var. Yeni eklemek için Karşılaştır ekranından birini çıkarın.'}
              </span>
              <button
                type="button"
                onClick={() => {
                  setCompareMode(true);
                  setCompareLimitWarning(false);
                  emitSync({ compareMode: true });
                }}
                className="font-semibold underline cursor-pointer shrink-0"
              >
                {isEn ? 'Open Compare' : 'Aç'}
              </button>
            </div>
          )}
        </section>

        {/* 3. COMPACT MEDICATION SEARCH + FILTER POPOVER + COMPARE CONTROL */}
        <section className="space-y-2.5">
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-2 sm:p-2.5 shadow-[0_1px_2px_rgba(21,36,56,0.03)] flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <div ref={searchBoxRef} className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-[#52677F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                role="combobox"
                aria-expanded={isSearchDropdownOpen}
                aria-label={isEn ? 'Search medication' : 'İlaç ara'}
                value={searchQuery}
                onFocus={() => setIsSearchDropdownOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchDropdownOpen(true);
                  setHighlightedSearchIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setIsSearchDropdownOpen(false);
                  } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setIsSearchDropdownOpen(true);
                    setHighlightedSearchIdx((i) =>
                      visibleSearchResults.length > 0 ? (i + 1) % visibleSearchResults.length : 0
                    );
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setHighlightedSearchIdx((i) =>
                      visibleSearchResults.length > 0
                        ? (i - 1 + visibleSearchResults.length) % visibleSearchResults.length
                        : 0
                    );
                  } else if (
                    e.key === 'Enter' &&
                    isSearchDropdownOpen &&
                    visibleSearchResults[highlightedSearchIdx]
                  ) {
                    e.preventDefault();
                    handleSelectMedication(visibleSearchResults[highlightedSearchIdx].id);
                  }
                }}
                placeholder={
                  isEn
                    ? 'Search medication, brand, or class...'
                    : 'Etken madde, ticari ad veya sınıf ara...'
                }
                className="w-full min-h-[40px] pl-9 pr-8 rounded-xl bg-[#F2F3F5]/75 border border-transparent focus:bg-white focus:border-[#17283C] text-sm text-[#152438] placeholder:text-[#52677F] outline-none transition-colors duration-150"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setHighlightedSearchIdx(0);
                  }}
                  aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#52677F] hover:text-[#152438] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Keyboard-navigable search dropdown */}
              {isSearchDropdownOpen && (
                <div className="absolute z-30 left-0 right-0 mt-2 bg-white border border-[#D5DEE7] rounded-xl shadow-lg max-h-72 overflow-y-auto divide-y divide-[#E9EEF3]">
                  {visibleSearchResults.length === 0 ? (
                    <div className="p-4 text-xs text-[#52677F] text-center">
                      {isEn
                        ? 'No medications match this search and active organ filter.'
                        : 'Arama ve aktif organ filtresiyle eşleşen ilaç bulunamadı.'}
                    </div>
                  ) : (
                    visibleSearchResults.map((med, idx) => {
                      const status = getMedicationOrganStatus(med.id, activeTab);
                      const isSel = med.id === selectedMedId;
                      const isHighlighted = idx === highlightedSearchIdx;
                      return (
                        <button
                          key={med.id}
                          type="button"
                          onClick={() => handleSelectMedication(med.id)}
                          className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            isSel || isHighlighted ? 'bg-[#E9EEF3]' : 'hover:bg-[#F2F3F5]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-semibold text-[#152438] truncate">
                              {getMedName(med)}
                            </div>
                            <div className="text-[11px] text-[#52677F] truncate">
                              {getMedClass(med)}
                              {med.brandNamesTR.length > 0
                                ? ` · ${med.brandNamesTR.slice(0, 2).join(', ')}`
                                : ''}
                            </div>
                          </div>
                          <span className="shrink-0 font-mono text-[10px] text-[#52677F]">
                            {status === 'primary_source_verified' || status === 'organ_info_available'
                              ? isEn
                                ? `${activeTab.toUpperCase()} available`
                                : `${activeTab.toUpperCase()} mevcut`
                              : isEn
                              ? 'Unverified'
                              : 'Doğrulanmadı'}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            {/* Compact Compare & Filter Controls */}
            <div className="flex items-center justify-end gap-2 shrink-0">
              <button
                type="button"
                aria-pressed={compareMode}
                onClick={() => {
                  const nextMode = !compareMode;
                  setCompareMode(nextMode);
                  setCompareLimitWarning(false);
                  emitSync({ compareMode: nextMode });
                }}
                className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                  compareMode
                    ? 'bg-[#17283C] text-white border-[#17283C]'
                    : 'bg-[#F2F3F5] text-[#152438] border-[#D5DEE7] hover:bg-[#E9EEF3]'
                }`}
              >
                <Columns3 className="w-3.5 h-3.5" />
                <span>{isEn ? 'Compare' : 'Karşılaştır'}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-85">
                  ({compareIds.length}/3)
                </span>
              </button>

              <div ref={filterBoxRef} className="relative">
                <button
                  type="button"
                  aria-expanded={isFilterOpen}
                  aria-label={isEn ? 'Filter medications' : 'İlaçları filtrele'}
                  onClick={() => setIsFilterOpen((p) => !p)}
                  className={`min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                    safetyFilter !== 'all'
                      ? 'bg-[#17283C] text-white border-[#17283C]'
                      : 'bg-[#F2F3F5] text-[#152438] border-[#D5DEE7] hover:bg-[#E9EEF3]'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Filters' : 'Filtreler'}</span>
                  {safetyFilter !== 'all' && (
                    <span className="font-mono text-[10px] tabular-nums">
                      ({filteredMedications.length})
                    </span>
                  )}
                  <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                </button>

                {isFilterOpen && (
                  <div className="absolute right-0 mt-2 z-30 w-72 bg-white border border-[#D5DEE7] rounded-xl shadow-lg p-3 space-y-2">
                    <div className="flex items-center justify-between text-[10.5px] font-mono uppercase tracking-wider text-[#52677F] px-1">
                      <span>
                        {isEn
                          ? `Organ Scope: ${activeTab.toUpperCase()}`
                          : `Organ Kapsamı: ${activeTab.toUpperCase()}`}
                      </span>
                      <span className="tabular-nums">
                        {filteredMedications.length} {isEn ? 'matches' : 'sonuç'}
                      </span>
                    </div>
                    <div className="space-y-1">
                      {filterOptions.map((opt) => {
                        const active = safetyFilter === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleSelectFilter(opt.id)}
                            className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer flex items-center justify-between ${
                              active
                                ? 'bg-[#17283C] text-white font-semibold'
                                : 'text-[#152438] hover:bg-[#F2F3F5]'
                            }`}
                          >
                            <span>{opt.label}</span>
                            {active && <span className="font-mono text-[10px]">●</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Active Organ-Scoped Filter Strip */}
          {safetyFilter !== 'all' && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#D5DEE7] text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10.5px] uppercase text-[#52677F]">
                  {isEn ? `${activeTab.toUpperCase()} Filter:` : `${activeTab.toUpperCase()} Filtresi:`}
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectFilter('all')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#F2F3F5] border border-[#D5DEE7] text-[#152438] font-medium hover:border-[#17283C] cursor-pointer"
                >
                  <span>{activeFilterLabel}</span>
                  <X className="w-3 h-3 text-[#52677F]" />
                </button>
                <span className="font-mono text-[11px] text-[#52677F] tabular-nums">
                  {filteredMedications.length} {isEn ? 'medications match' : 'ilaç eşleşti'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => handleSelectFilter('all')}
                className="text-xs font-semibold text-[#152438] hover:underline cursor-pointer"
              >
                {isEn ? 'Clear' : 'Temizle'}
              </button>
            </div>
          )}

          {/* Compact Quick-Select Priority Agents */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none px-0.5">
            {quickPriorityMeds.map((med) => {
              const active = med.id === selectedMedId;
              return (
                <button
                  key={med.id}
                  type="button"
                  onClick={() => handleSelectMedication(med.id)}
                  className={`min-h-[30px] px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap border transition-colors duration-150 cursor-pointer shrink-0 ${
                    active
                      ? 'bg-[#17283C] text-white border-[#17283C]'
                      : 'bg-white text-[#52677F] border-[#D5DEE7] hover:bg-[#E9EEF3] hover:text-[#152438]'
                  }`}
                >
                  {getMedName(med)}
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. THREE EQUAL-WIDTH COMPACT ANATOMICAL ORGAN SELECTOR CARDS */}
        <section
          role="tablist"
          aria-label={isEn ? 'Organ system selector' : 'Organ sistemi seçici'}
          className="grid grid-cols-3 gap-2 sm:gap-3"
        >
          {organCards.map((card, idx) => {
            const isSelected = activeTab === card.id;
            const medOrganStatus = getMedicationOrganStatus(selectedMedication.id, card.id);
            const hasMedOrganData =
              medOrganStatus === 'primary_source_verified' ||
              medOrganStatus === 'organ_info_available';

            return (
              <button
                key={card.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                onClick={() => handleSelectOrgan(card.id)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    handleSelectOrgan(organCards[(idx + 1) % organCards.length].id);
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    handleSelectOrgan(
                      organCards[(idx - 1 + organCards.length) % organCards.length].id
                    );
                  }
                }}
                className={`group text-left rounded-2xl border p-2 sm:p-2.5 transition-all duration-150 cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#152438] ${
                  isSelected
                    ? 'bg-[#17283C] border-[#17283C] ring-2 ring-[#7893AD] text-white shadow-sm'
                    : 'bg-[#263344] border-[#263344] text-white/90 hover:bg-[#1E2B3D]'
                }`}
              >
                {/* Compact Cohesive Dark Navy Anatomical Artwork Frame */}
                <div className="relative w-full h-14 sm:h-20 md:h-24 rounded-xl overflow-hidden bg-[#101C2B] flex items-center justify-center p-1">
                  <img
                    src={card.image}
                    alt={`${card.title} anatomy`}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-contain select-none transition-transform duration-200 ${
                      isSelected ? 'scale-[1.03]' : 'opacity-90 group-hover:opacity-100'
                    }`}
                    loading="eager"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(16,28,43,0.55)_100%)]"
                  />
                </div>

                {/* Organ Name + Subtle Active Indicator + Cross-Organ Medication Availability */}
                <div className="px-0.5 space-y-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="font-sans font-bold text-xs sm:text-sm text-white truncate">
                      {card.title}
                    </span>
                    <span
                      className={`font-mono text-[9.5px] sm:text-[10px] shrink-0 ${
                        hasMedOrganData ? 'text-[#C8D6E5]' : 'text-[#8FA2B7]'
                      }`}
                    >
                      {hasMedOrganData
                        ? isEn
                          ? 'Available'
                          : 'Mevcut'
                        : isEn
                        ? 'Unverified'
                        : 'Yok'}
                    </span>
                  </div>
                  <div
                    aria-hidden="true"
                    className={`h-0.5 w-full rounded-full transition-colors ${
                      isSelected ? 'bg-[#AABDD1]' : 'bg-white/10'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </section>

        {/* OPTIONAL COMPARISON WORKSPACE (WHEN COMPARE MODE IS TOGGLED ON) */}
        {compareMode && (
          <section className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-6 shadow-[0_1px_2px_rgba(21,36,56,0.04)] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E6ECF2] pb-3.5">
              <div className="space-y-0.5">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#52677F]">
                  {isEn
                    ? `Medication Comparison · ${activeOrganTitle}`
                    : `İlaç Karşılaştırma · ${activeOrganTitle}`}
                </div>
                <h2 className="font-sans font-bold text-lg sm:text-xl text-[#152438]">
                  {isEn
                    ? 'Side-by-Side Verified Organ Comparison'
                    : 'Yan Yana Doğrulanmış Organ Profili Karşılaştırması'}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {compareMedications.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearCompare}
                    className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[#D5DEE7] hover:bg-[#F2F3F5] text-xs font-medium text-[#52677F] hover:text-[#152438] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{isEn ? 'Clear All' : 'Tümünü Temizle'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setCompareMode(false);
                    emitSync({ compareMode: false });
                  }}
                  className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#E9EEF3] hover:bg-[#D5DEE7] text-xs font-semibold text-[#152438] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Close' : 'Kapat'}</span>
                </button>
              </div>
            </div>

            {compareLimitWarning && (
              <div className="rounded-xl bg-[#fdf8ee] border border-[#e6d5ad] px-3.5 py-2.5 text-xs text-[#724e10] flex items-center justify-between gap-2">
                <span>
                  {isEn
                    ? 'Maximum 3 medications can be compared side-by-side. Remove one medication before adding another.'
                    : 'Yan yana en fazla 3 ilaç karşılaştırılabilir. Yeni ilaç eklemek için mevcutlardan birini çıkarın.'}
                </span>
                <button
                  type="button"
                  onClick={() => setCompareLimitWarning(false)}
                  className="p-1 text-[#724e10] hover:text-[#152438] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2">
              {compareMedications.map((med) => (
                <div
                  key={med.id}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F2F3F5] border border-[#D5DEE7] text-xs font-semibold text-[#152438]"
                >
                  <span>{getMedName(med)}</span>
                  <button
                    type="button"
                    onClick={() => handleToggleCompareDrug(med.id)}
                    aria-label={`${isEn ? 'Remove' : 'Çıkar'} ${getMedName(med)}`}
                    className="text-[#52677F] hover:text-[#8c2d29] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}

              {!compareIds.includes(selectedMedication.id) && (
                <button
                  type="button"
                  onClick={() => handleToggleCompareDrug(selectedMedication.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#17283C] hover:bg-[#263344] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>
                    {isEn
                      ? `Add ${getMedName(selectedMedication)}`
                      : `${getMedName(selectedMedication)} Ekle`}
                  </span>
                </button>
              )}

              <select
                aria-label={isEn ? 'Add medication to compare' : 'Karşılaştırmaya ilaç ekle'}
                value=""
                onChange={(e) => {
                  if (e.target.value) handleToggleCompareDrug(e.target.value);
                }}
                className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[#D5DEE7] bg-[#F2F3F5] text-xs text-[#152438] cursor-pointer"
              >
                <option value="">
                  {isEn ? '+ Add medication...' : '+ Listeden ilaç ekle...'}
                </option>
                {MEDICATIONS_DATA.filter((m) => !compareIds.includes(m.id)).map((m) => (
                  <option key={m.id} value={m.id}>
                    {getMedName(m)}
                  </option>
                ))}
              </select>
            </div>

            {compareMedications.length < 2 ? (
              <div className="rounded-xl bg-[#F2F3F5] border border-[#D5DEE7] p-4 text-xs text-[#52677F]">
                {isEn
                  ? 'Select 2 or 3 medications to view side-by-side verified organ function profiles.'
                  : 'Yan yana doğrulanmış organ profili karşılaştırması için 2 veya 3 ilaç seçiniz.'}
              </div>
            ) : (
              <div className="overflow-x-auto border border-[#D5DEE7] rounded-xl">
                <table className="w-full min-w-[660px] text-left border-collapse text-xs">
                  <thead className="sticky top-0 z-20">
                    <tr className="bg-[#17283C] text-white">
                      <th className="sticky left-0 z-30 bg-[#17283C] px-4 py-3 font-mono uppercase tracking-wider text-[10.5px] w-48 border-r border-[#2E425F]">
                        {isEn
                          ? `${activeTab.toUpperCase()} ATTRIBUTE`
                          : `${activeTab.toUpperCase()} ÖZELLİĞİ`}
                      </th>
                      {compareMedications.map((med) => (
                        <th
                          key={med.id}
                          className="px-4 py-3 font-sans font-bold text-sm border-r last:border-r-0 border-[#2E425F]"
                        >
                          <div>{getMedName(med)}</div>
                          <div className="font-mono font-normal text-[10.5px] text-[#AABDD1] mt-0.5">
                            {getMedClass(med)}
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D5DEE7]">
                    <tr className="bg-[#F2F3F5]">
                      <td className="sticky left-0 z-10 bg-[#F2F3F5] px-4 py-2.5 font-semibold text-[#152438] border-r border-[#D5DEE7]">
                        {isEn ? 'Active organ flags' : 'Aktif organ işaretleri'}
                      </td>
                      {compareMedications.map((med) => (
                        <td
                          key={med.id}
                          className="px-4 py-2.5 border-r last:border-r-0 border-[#D5DEE7]"
                        >
                          {renderSafetyFlags(med.id, activeTab)}
                        </td>
                      ))}
                    </tr>

                    {organAttributeRows.map((row) => (
                      <tr key={row.key} className="bg-white hover:bg-[#F2F3F5]/60">
                        <td className="sticky left-0 z-10 bg-white px-4 py-3 font-medium text-[#152438] align-top border-r border-[#D5DEE7]">
                          {row.label}
                        </td>
                        {compareMedications.map((med) => {
                          const prof = getOrganPrescribingProfile(med.id, activeTab);
                          const cellVal = readFieldText(prof, row.key);
                          return (
                            <td
                              key={med.id}
                              className="px-4 py-3 align-top text-[#152438] leading-relaxed border-r last:border-r-0 border-[#D5DEE7]"
                            >
                              {cellVal ? (
                                <span>{cellVal}</span>
                              ) : (
                                <span className="text-[#52677F] italic">
                                  {isEn ? NOT_VERIFIED_CELL_LABEL.en : NOT_VERIFIED_CELL_LABEL.tr}
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {/* 5. SELECTED ORGAN'S CLINICAL INFORMATION */}
        <section className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-6 shadow-[0_1px_2px_rgba(21,36,56,0.04)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6ECF2] pb-3">
            <h2 className="font-sans font-bold text-lg sm:text-xl text-[#152438]">
              {activeOrganTitle} · {getMedName(selectedMedication)}
            </h2>
            {renderVerificationStatusText(activeOrganStatus)}
          </div>

          {!activeOrganProfile.hasVerifiedData ? (
            <div className="rounded-xl bg-[#F2F3F5] border border-[#D5DEE7] p-4 sm:p-5 space-y-2">
              <div className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-[#52677F] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-[#152438]">
                    {isEn ? UNVERIFIED_ORGAN_NOTICE.en : UNVERIFIED_ORGAN_NOTICE.tr}
                  </p>
                  <p className="text-xs text-[#52677F] leading-relaxed">
                    {isEn
                      ? 'Absence of verified organ-specific data must NEVER be interpreted as normal dosing or absence of risk. Consult official TİTCK SmPC, EMA, or FDA prescribing information and the full monograph.'
                      : 'Doğrulanmış organ fonksiyonu verisinin bulunmaması kesinlikle normal doz veya risksizlik anlamına gelmez. Güncel TİTCK KÜB, EMA SmPC, FDA ürün bilgisi ve tam ilaç monografını kontrol ediniz.'}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3.5">
              {/* Compact Two-Column Clinical Card Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {primaryOrganGroups.map((grp) => {
                  const populatedFields = grp.fields
                    .map((f) => ({ ...f, value: readFieldText(activeOrganProfile, f.key) }))
                    .filter((f): f is { key: string; label: string; value: string } =>
                      Boolean(f.value)
                    );
                  if (populatedFields.length === 0) return null;
                  return (
                    <div
                      key={grp.id}
                      className="rounded-xl bg-[#F8F9FA] border border-[#D5DEE7] p-4 space-y-3"
                    >
                      <h3 className="font-sans font-bold text-sm text-[#152438] border-b border-[#E6ECF2] pb-2">
                        {grp.title}
                      </h3>

                      <dl className="space-y-2.5">
                        {populatedFields.map((field) => (
                          <div key={field.key} className="space-y-0.5">
                            <dt className="text-[11px] font-semibold text-[#52677F]">
                              {field.label}
                            </dt>
                            <dd className="text-xs sm:text-[13px] text-[#152438] leading-relaxed">
                              {field.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  );
                })}
              </div>

              {/* Accessible Expandable Secondary Clinical Details */}
              {populatedSecondaryFields.length > 0 && (
                <div className="rounded-xl border border-[#D5DEE7] bg-[#F8F9FA] overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={showSecondaryDetails}
                    onClick={() => setShowSecondaryDetails((prev) => !prev)}
                    className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left text-xs font-semibold text-[#152438] hover:bg-[#E9EEF3]/60 transition-colors cursor-pointer"
                  >
                    <span>
                      {isEn
                        ? `Secondary ${activeOrganTitle} Details (${populatedSecondaryFields.map((f) => f.label).join(' · ')})`
                        : `Ek ${activeOrganTitle} Ayrıntıları (${populatedSecondaryFields.map((f) => f.label).join(' · ')})`}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#52677F] shrink-0 transition-transform duration-150 ${
                        showSecondaryDetails ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {showSecondaryDetails && (
                    <dl className="px-4 pb-4 pt-2 border-t border-[#E6ECF2] grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {populatedSecondaryFields.map((field) => (
                        <div key={field.key} className="space-y-0.5">
                          <dt className="text-[11px] font-semibold text-[#52677F]">
                            {field.label}
                          </dt>
                          <dd className="text-xs sm:text-[13px] text-[#152438] leading-relaxed">
                            {field.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Organ-Specific Scientific Guardrails (Always Visible) */}
          {activeTab === 'renal' && (
            <div className="rounded-xl bg-[#F2F3F5] border border-[#D5DEE7] px-4 py-3 text-xs text-[#52677F] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-[#724e10] shrink-0 mt-0.5" />
              <span>
                {isEn
                  ? 'Unit distinction: Cockcroft-Gault CrCl (mL/min) and indexed eGFR (mL/min/1.73 m²) are NOT automatically interchangeable. Follow the specific metric cited by each drug’s prescribing label.'
                  : 'Birim ayrımı: Cockcroft-Gault CrCl (mL/dk) ile vücut yüzey alanına göre normalize eGFR (mL/dk/1.73 m²) otomatik olarak birbirinin yerine kullanılmaz; ilaç KÜB/FDA etiketindeki ölçüte göre değerlendirilir.'}
              </span>
            </div>
          )}

          {activeTab === 'hepatic' && (
            <div className="rounded-xl bg-[#F2F3F5] border border-[#D5DEE7] px-4 py-3 text-xs text-[#52677F] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-[#724e10] shrink-0 mt-0.5" />
              <span>
                {isEn
                  ? 'Pharmacokinetic guardrail: Hepatic CYP450 substrate pathways alone never justify inferring unverified Child-Pugh dosing rules.'
                  : 'Farmakokinetik uyarı: Yalnızca CYP450 metabolizma yolağına bakılarak doğrulanmamış Child-Pugh veya karaciğer doz kuralı çıkarımı yapılmaz.'}
              </span>
            </div>
          )}

          {activeTab === 'cardiac' && (
            <div className="rounded-xl bg-[#F2F3F5] border border-[#D5DEE7] px-4 py-3 text-xs text-[#52677F] flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-[#724e10] shrink-0 mt-0.5" />
              <span>
                {isEn
                  ? 'Cardiac guardrail: QTc risk and CredibleMeds classes are displayed strictly where documented in verified repository tables; no synthetic risk score is generated.'
                  : 'Kardiyak uyarı: QTc riski ve CredibleMeds sınıflandırmaları yalnızca doğrulanmış platform tablolarında yer aldığında gösterilir; yapay risk skoru üretilmez.'}
              </span>
            </div>
          )}
        </section>

        {/* 6. RELEVANT EXPANDABLE CALCULATOR (RENAL -> CrCl, CARDIAC -> QTc) */}
        {activeTab === 'renal' && (
          <section className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(21,36,56,0.04)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Calculator className="w-4 h-4 text-[#152438]" />
                <div>
                  <h3 className="font-sans font-bold text-sm text-[#152438]">
                    {isEn
                      ? 'Cockcroft-Gault Creatinine Clearance (CrCl)'
                      : 'Cockcroft-Gault Kreatinin Klerensi (CrCl)'}
                  </h3>
                  <p className="text-[11px] text-[#52677F]">
                    {isEn
                      ? 'Adult formula (mL/min) — never auto-substituted for lab eGFR'
                      : 'Erişkin formülü (mL/dk) — laboratuvar eGFR değeriyle otomatik değiştirilmez'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-expanded={showCrclTool}
                  onClick={() => setShowCrclTool((p) => !p)}
                  className="min-h-[34px] px-3 py-1 rounded-lg bg-[#E9EEF3] hover:bg-[#D5DEE7] text-xs font-semibold text-[#152438] cursor-pointer"
                >
                  {showCrclTool
                    ? isEn
                      ? 'Hide Calculator'
                      : 'Hesaplayıcıyı Gizle'
                    : isEn
                    ? 'Open Calculator'
                    : 'Hesaplayıcıyı Aç'}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenClinicalTool('crcl')}
                  className="min-h-[34px] px-3 py-1 rounded-lg border border-[#D5DEE7] hover:bg-[#F2F3F5] text-xs font-medium text-[#52677F] hover:text-[#152438] cursor-pointer"
                >
                  {isEn ? 'Full Suite →' : 'Tam Araç →'}
                </button>
              </div>
            </div>

            {showCrclTool && (
              <div className="space-y-3 pt-3 border-t border-[#E6ECF2]">
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 items-end">
                  <label className="space-y-1 text-xs">
                    <span className="text-[#52677F] font-medium block">
                      {isEn ? 'Age (18–120)' : 'Yaş (18–120)'}
                    </span>
                    <input
                      type="number"
                      placeholder="e.g. 64"
                      value={cgAge}
                      onChange={(e) => setCgAge(e.target.value)}
                      className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F2F3F5] text-sm text-[#152438]"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-[#52677F] font-medium block">
                      {isEn ? 'Weight (kg)' : 'Kilo (kg)'}
                    </span>
                    <input
                      type="number"
                      placeholder="e.g. 70"
                      value={cgWeight}
                      onChange={(e) => setCgWeight(e.target.value)}
                      className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F2F3F5] text-sm text-[#152438]"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-[#52677F] font-medium block">
                      {isEn ? 'SCr (mg/dL)' : 'Kreatinin (mg/dL)'}
                    </span>
                    <input
                      type="number"
                      step="0.1"
                      placeholder="e.g. 1.2"
                      value={cgScr}
                      onChange={(e) => setCgScr(e.target.value)}
                      className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F2F3F5] text-sm text-[#152438]"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-[#52677F] font-medium block">
                      {isEn ? 'Sex' : 'Cinsiyet'}
                    </span>
                    <select
                      value={cgSex}
                      onChange={(e) => setCgSex(e.target.value as 'male' | 'female')}
                      className="w-full min-h-[38px] px-2 rounded-lg border border-[#D5DEE7] bg-[#F2F3F5] text-sm text-[#152438]"
                    >
                      <option value="male">{isEn ? 'Male' : 'Erkek'}</option>
                      <option value="female">{isEn ? 'Female (×0.85)' : 'Kadın (×0.85)'}</option>
                    </select>
                  </label>
                  <div className="col-span-2 sm:col-span-1 rounded-xl bg-[#17283C] text-white px-3 py-2 text-center">
                    <div className="text-[10px] font-mono uppercase text-[#AABDD1]">CrCl</div>
                    <div className="text-base font-mono font-semibold tabular-nums">
                      {crclResult?.valid && crclResult.crclMlMin !== null
                        ? `${crclResult.crclMlMin} ${crclResult.unitLabel}`
                        : '—'}
                    </div>
                  </div>
                </div>

                {crclResult && !crclResult.valid && crclResult.errorMessage && (
                  <div className="rounded-xl bg-[#fdf3f2] border border-[#e6c8c5] px-3.5 py-2.5 text-xs text-[#8c2d29]">
                    {crclResult.errorMessage}
                  </div>
                )}

                {crclResult && crclResult.valid && crclResult.crclMlMin !== null && (
                  <div className="rounded-xl bg-[#F2F3F5] border border-[#D5DEE7] px-3.5 py-2.5 text-xs text-[#152438] space-y-1">
                    <div className="font-semibold">{crclResult.interpretation}</div>
                    <div className="text-[11px] text-[#52677F]">{crclResult.limitationsNote}</div>
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {activeTab === 'cardiac' && (
          <section className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(21,36,56,0.04)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-[#152438]" />
                <div>
                  <h3 className="font-sans font-bold text-sm text-[#152438]">
                    {isEn ? 'QTc Interval Calculator' : 'QTc Aralık Hesaplayıcısı'}
                  </h3>
                  <p className="text-[11px] text-[#52677F]">
                    {isEn
                      ? 'Fridericia (preferred in tachycardia/bradycardia), Bazett, Framingham & Hodges'
                      : 'Fridericia (taşikardi/bradikardide tercih edilir), Bazett, Framingham ve Hodges'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-expanded={showQtcTool}
                  onClick={() => setShowQtcTool((p) => !p)}
                  className="min-h-[34px] px-3 py-1 rounded-lg bg-[#E9EEF3] hover:bg-[#D5DEE7] text-xs font-semibold text-[#152438] cursor-pointer"
                >
                  {showQtcTool
                    ? isEn
                      ? 'Hide Calculator'
                      : 'Hesaplayıcıyı Gizle'
                    : isEn
                    ? 'Open Calculator'
                    : 'Hesaplayıcıyı Aç'}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenClinicalTool('qtc')}
                  className="min-h-[34px] px-3 py-1 rounded-lg border border-[#D5DEE7] hover:bg-[#F2F3F5] text-xs font-medium text-[#52677F] hover:text-[#152438] cursor-pointer"
                >
                  {isEn ? 'Full Suite →' : 'Tam Araç →'}
                </button>
              </div>
            </div>

            {showQtcTool && (
              <div className="space-y-3 pt-3 border-t border-[#E6ECF2]">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="space-y-1 text-xs">
                    <span className="text-[#52677F] font-medium block">
                      {isEn ? 'QT (ms)' : 'QT Süresi (ms)'}
                    </span>
                    <input
                      type="number"
                      placeholder="e.g. 420"
                      value={qtMsRaw}
                      onChange={(e) => setQtMsRaw(e.target.value)}
                      className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F2F3F5] text-sm text-[#152438]"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-[#52677F] font-medium block">
                      {isEn ? 'Heart Rate (bpm)' : 'Kalp Hızı (atım/dk)'}
                    </span>
                    <input
                      type="number"
                      placeholder="e.g. 76"
                      value={hrBpmRaw}
                      onChange={(e) => setHrBpmRaw(e.target.value)}
                      className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F2F3F5] text-sm text-[#152438]"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-[#52677F] font-medium block">
                      {isEn ? 'Sex Reference' : 'Cinsiyet Eşiği'}
                    </span>
                    <select
                      value={qtcSex}
                      onChange={(e) => setQtcSex(e.target.value as 'male' | 'female')}
                      className="w-full min-h-[38px] px-2 rounded-lg border border-[#D5DEE7] bg-[#F2F3F5] text-sm text-[#152438]"
                    >
                      <option value="male">{isEn ? 'Male (<430–450 ms)' : 'Erkek (<430–450 ms)'}</option>
                      <option value="female">{isEn ? 'Female (<450–470 ms)' : 'Kadın (<450–470 ms)'}</option>
                    </select>
                  </label>
                </div>

                {qtcResult?.valid && (
                  <div className="space-y-2.5">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                      <div className="rounded-xl bg-[#17283C] text-white p-2.5">
                        <div className="text-[10px] font-mono uppercase text-[#AABDD1]">Fridericia</div>
                        <div className="text-base font-mono font-semibold tabular-nums">
                          {qtcResult.fridericia} ms
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F2F3F5] border border-[#D5DEE7] p-2.5">
                        <div className="text-[10px] font-mono uppercase text-[#52677F]">Bazett</div>
                        <div className="text-base font-mono font-semibold text-[#152438] tabular-nums">
                          {qtcResult.bazett} ms
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F2F3F5] border border-[#D5DEE7] p-2.5">
                        <div className="text-[10px] font-mono uppercase text-[#52677F]">Framingham</div>
                        <div className="text-base font-mono font-semibold text-[#152438] tabular-nums">
                          {qtcResult.framingham} ms
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F2F3F5] border border-[#D5DEE7] p-2.5">
                        <div className="text-[10px] font-mono uppercase text-[#52677F]">Hodges</div>
                        <div className="text-base font-mono font-semibold text-[#152438] tabular-nums">
                          {qtcResult.hodges} ms
                        </div>
                      </div>
                    </div>
                    {qtcResult.riskTier !== 'unknown' && (
                      <div className="rounded-xl bg-[#F2F3F5] border border-[#D5DEE7] px-3.5 py-2 text-[11px] text-[#52677F]">
                        {isEn
                          ? `Selected tier (${qtcResult.riskTier.toUpperCase()}): QTc ≥500 ms or ΔQTc ≥60 ms carries elevated Torsades de Pointes risk; verify QRS width & electrolytes.`
                          : `Değerlendirme (${qtcResult.riskTier.toUpperCase()}): QTc ≥500 ms veya ΔQTc ≥60 ms TdP riskini artırır; QRS süresi ve K⁺/Mg²⁺ düzeylerini doğrulayın.`}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* 7. CLINICAL REFERENCES (SINGLE ORGANIZED SOURCE & EVIDENCE AREA) */}
        <section className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-6 shadow-[0_1px_2px_rgba(21,36,56,0.04)] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6ECF2] pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#152438]" />
              <h2 className="font-sans font-bold text-base sm:text-lg text-[#152438]">
                {isEn ? 'Clinical References & Evidence' : 'Klinik Kaynaklar ve Kanıtlar'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenEvidenceHub('guidelines')}
              className="text-xs font-semibold text-[#152438] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{isEn ? 'Open Evidence Hub' : 'Kanıt Merkezini Aç'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {!hasConnectedEvidence ? (
            <p className="text-xs text-[#52677F]">
              {isEn
                ? 'No organ-specific primary references have been linked to this active medication tab yet. Review the full monograph and official SmPC/FDA prescribing information.'
                : 'Bu aktif organ sekmesi için henüz ilaç düzeyinde birincil kaynak bağlantısı eklenmemiştir. Tam ilaç monografını ve güncel KÜB/FDA ürün bilgisini inceleyiniz.'}
            </p>
          ) : (
            <div className="space-y-4">
              {activeSourceMetadata.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-[#52677F]">
                    {isEn ? 'Organ Profile Sources' : 'Organ Profili Kaynakları'}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeSourceMetadata.map((src) => (
                      <span
                        key={src.title}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F2F3F5] border border-[#D5DEE7] text-[11px] font-mono text-[#152438]"
                      >
                        {src.jurisdiction && (
                          <span className="text-[#52677F] font-semibold">{src.jurisdiction}</span>
                        )}
                        <span>{src.title}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {(sharedEvidence.regulatoryUpdates.length > 0 ||
                sharedEvidence.guidelines.length > 0 ||
                sharedEvidence.studies.length > 0) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {sharedEvidence.regulatoryUpdates.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-[#8c2d29]">
                        {isEn ? 'Regulatory Decisions' : 'Düzenleyici Kararlar'}
                      </div>
                      <div className="space-y-1.5">
                        {sharedEvidence.regulatoryUpdates.map((u) => (
                          <button
                            key={u.id}
                            type="button"
                            onClick={() => onOpenEvidenceHub('regulatory_updates', u.id)}
                            className="w-full text-left p-2.5 rounded-xl bg-[#fdf3f2] border border-[#ebcbc7] text-xs text-[#4a2b2a] hover:border-[#8c2d29] transition-colors cursor-pointer"
                          >
                            <div className="font-mono text-[10px] text-[#8c2d29]">
                              {u.authorities.join(' · ')} · {pick(u.decisionDate, lang)}
                            </div>
                            <div className="font-medium mt-0.5 line-clamp-2">
                              {pick(u.affectedMedication, lang)}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {sharedEvidence.guidelines.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-[#152438]">
                        {isEn ? 'Treatment Guidelines' : 'Tedavi Kılavuzları'}
                      </div>
                      <div className="space-y-1.5">
                        {sharedEvidence.guidelines.map((g) => (
                          <button
                            key={g.id}
                            type="button"
                            onClick={() => onOpenEvidenceHub('guidelines', g.id)}
                            className="w-full text-left px-3 py-2 rounded-xl bg-[#F2F3F5] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs text-[#152438] flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <span className="truncate">{g.title}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#52677F] shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {sharedEvidence.studies.length > 0 && (
                    <div className="space-y-1.5 md:col-span-2">
                      <div className="text-[11px] font-semibold text-[#152438]">
                        {isEn ? 'Research Library' : 'Araştırma Kütüphanesi'}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {sharedEvidence.studies.map((s) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => onOpenEvidenceHub('research_library', s.id)}
                            className="w-full text-left px-3 py-2 rounded-xl bg-[#F2F3F5] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs text-[#152438] space-y-0.5 cursor-pointer"
                          >
                            <div className="font-medium line-clamp-2">{s.title}</div>
                            <div className="text-[10px] font-mono text-[#52677F]">
                              {s.journalOrAuthority} · {s.year}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {sharedEvidence.interactionsCount > 0 && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenClinicalTool('interactions')}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#E9EEF3] hover:bg-[#D5DEE7] text-xs font-semibold text-[#152438] cursor-pointer"
                  >
                    <span>
                      {isEn
                        ? `View ${sharedEvidence.interactionsCount} Verified Interaction Pairs`
                        : `${sharedEvidence.interactionsCount} Doğrulanmış Etkileşimi Aç`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </section>

        {/* 8. COMPACT FOOTER COVERAGE METADATA */}
        <footer className="border-t border-[#D5DEE7] pt-3.5 px-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono text-[#52677F]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
            <span>
              <strong className="text-[#152438]">{coverageCounts.totalLibrary}</strong>{' '}
              {isEn ? 'monographs' : 'monograf'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              <strong className="text-[#152438]">{coverageCounts.anyOrganCount}</strong>{' '}
              {isEn ? 'organ profiles' : 'organ profili'}
            </span>
            <span aria-hidden="true">·</span>
            <span>
              {isEn
                ? `Renal ${coverageCounts.renalCount} · Hepatic ${coverageCounts.hepaticCount} · Cardiac ${coverageCounts.cardiacCount}`
                : `Böbrek ${coverageCounts.renalCount} · Karaciğer ${coverageCounts.hepaticCount} · Kalp ${coverageCounts.cardiacCount}`}
            </span>
          </div>
          <p className="text-[10.5px]">
            {isEn
              ? 'Counts reflect structured repository entries, not exhaustive label validation.'
              : 'Sayılar yapılandırılmış kayıtları gösterir; tam ruhsat onayı yerine geçmez.'}
          </p>
        </footer>
      </div>
    </div>
  );
};
