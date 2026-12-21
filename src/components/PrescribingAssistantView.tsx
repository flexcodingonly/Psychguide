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
  FlaskConical,
  Info,
  Pill,
  Plus,
  RefreshCw,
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
  CandidateValidationRow,
  CardiacOrganData,
  HepaticOrganData,
  NOT_VERIFIED_CELL_LABEL,
  OrganVerificationStatus,
  PrescribingOrganTab,
  RenalOrganData,
  SafetyFilterId,
  UNVERIFIED_ORGAN_NOTICE,
  getCandidateOrganProfile,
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
import { getRoutePath } from '../utils/routeCore';
import { isFavorite, toggleFavorite } from '../utils/userPreferences';
import type { EvidenceHubModuleId } from './EvidenceHubView';
import { EvidenceLensDrawer } from './EvidenceLensDrawer';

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
  onOpenConstellation?: (nodeId?: string) => void;
}

type CardIconKey = 'dose' | 'monitoring' | 'elimination' | 'interactions';

interface FieldSectionDef {
  id: string;
  icon: CardIconKey;
  title: string;
  fields: { key: string; label: string }[];
}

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
  const IdentityHeading = embedded ? 'h2' : 'h1';
  const SectionHeading = embedded ? 'h3' : 'h2';
  const CardHeading = embedded ? 'h4' : 'h3';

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

  const activeCandidateProfile = useMemo<CandidateValidationRow | undefined>(
    () =>
      !activeOrganProfile.hasOrganData
        ? getCandidateOrganProfile(selectedMedication.id, activeTab)
        : undefined,
    [activeOrganProfile.hasOrganData, selectedMedication.id, activeTab]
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

  // Strictly "Renal", "Hepatic", "Cardiac" labels as requested
  const organCards = useMemo(
    () => [
      {
        id: 'renal' as const,
        title: 'Renal',
        image: '/images/prescribing/renal.webp'
      },
      {
        id: 'hepatic' as const,
        title: 'Hepatic',
        image: '/images/prescribing/hepatic.webp'
      },
      {
        id: 'cardiac' as const,
        title: 'Cardiac',
        image: '/images/prescribing/cardiac.webp'
      }
    ],
    []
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

  // 2x2 individual clinical cards per active organ + secondary expandable fields
  const { primaryOrganGroups, secondaryOrganFields } = useMemo<{
    primaryOrganGroups: FieldSectionDef[];
    secondaryOrganFields: { key: string; label: string }[];
  }>(() => {
    if (activeTab === 'renal') {
      return {
        primaryOrganGroups: [
          {
            id: 'dose',
            icon: 'dose',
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
            icon: 'monitoring',
            title: isEn ? 'Monitoring' : 'İzlem',
            fields: [
              { key: 'tdm', label: isEn ? 'Therapeutic drug monitoring' : 'Serum düzey izlemi (TDM)' },
              { key: 'labMonitoring', label: isEn ? 'Laboratory monitoring' : 'Laboratuvar izlemi' }
            ]
          },
          {
            id: 'elimination',
            icon: 'elimination',
            title: isEn ? 'Elimination' : 'Eliminasyon',
            fields: [
              { key: 'renalElimination', label: isEn ? 'Renal elimination' : 'Renal eliminasyon' },
              { key: 'nephrotoxicity', label: isEn ? 'Nephrotoxicity warning' : 'Nefrotoksisite uyarısı' }
            ]
          },
          {
            id: 'interactions',
            icon: 'interactions',
            title: isEn ? 'Interactions' : 'Etkileşimler',
            fields: [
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
            icon: 'dose',
            title: isEn ? 'Restrictions & Dosing' : 'Kısıtlamalar ve Doz',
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
            id: 'monitoring',
            icon: 'monitoring',
            title: isEn ? 'Monitoring & Warnings' : 'İzlem ve Uyarılar',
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
            id: 'elimination',
            icon: 'elimination',
            title: isEn ? 'Metabolism' : 'Metabolizma',
            fields: [
              { key: 'hepaticMetabolism', label: isEn ? 'Hepatic metabolism' : 'Hepatik metabolizma' }
            ]
          },
          {
            id: 'interactions',
            icon: 'interactions',
            title: isEn ? 'CYP & Interactions' : 'CYP ve Etkileşimler',
            fields: [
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
          id: 'dose',
          icon: 'dose',
          title: isEn ? 'QTc & Arrhythmia' : 'QTc ve Aritmi',
          fields: [
            { key: 'qtcProlongation', label: isEn ? 'QTc prolongation' : 'QTc uzaması' },
            { key: 'tdpRisk', label: isEn ? 'Torsades de Pointes risk' : 'Torsades de Pointes riski' }
          ]
        },
        {
          id: 'monitoring',
          icon: 'monitoring',
          title: isEn ? 'Monitoring' : 'İzlem',
          fields: [
            {
              key: 'ecgAndElectrolyteMonitoring',
              label: isEn ? 'ECG & electrolyte monitoring' : 'EKG ve elektrolit izlemi'
            }
          ]
        },
        {
          id: 'elimination',
          icon: 'elimination',
          title: isEn ? 'Hemodynamics & Safety' : 'Hemodinami ve Güvenlik',
          fields: [
            {
              key: 'bpAndOrthostaticEffects',
              label: isEn ? 'Blood pressure & orthostasis' : 'Kan basıncı ve ortostaz'
            },
            {
              key: 'myocarditisCardiomyopathyWarnings',
              label: isEn
                ? 'Myocarditis & cardiomyopathy'
                : 'Miyokardit ve kardiyomiyopati'
            }
          ]
        },
        {
          id: 'interactions',
          icon: 'interactions',
          title: isEn ? 'Interactions' : 'Etkileşimler',
          fields: [
            { key: 'cardiacInteractions', label: isEn ? 'Cardiac interactions' : 'Kardiyak etkileşimler' }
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

  const renderCardIcon = (icon: CardIconKey) => {
    if (icon === 'dose') return <Pill className="w-4 h-4 text-[#52677F]" />;
    if (icon === 'monitoring') return <FlaskConical className="w-4 h-4 text-[#52677F]" />;
    if (icon === 'elimination') return <Activity className="w-4 h-4 text-[#52677F]" />;
    return <RefreshCw className="w-4 h-4 text-[#52677F]" />;
  };

  const renderVerificationStatusText = (
    status: OrganVerificationStatus,
    candidate?: CandidateValidationRow
  ) => {
    if (status === 'source_listed') {
      return <span className="font-mono text-[11px] font-medium text-[#52677F]">
        {isEn ? 'Sources listed · clinical review unconfirmed' : 'Kaynak mevcut · klinik onay bilgisi yok'}
      </span>;
    }
    if (status === 'primary_source_verified') {
      return (
        <span className="font-mono text-[11px] font-semibold text-[#152438]">
          {isEn ? 'Primary Source Verified' : 'Birincil Kaynak Doğrulandı'}
        </span>
      );
    }
    if (status === 'organ_info_available') {
      return (
        <span className="font-mono text-[11px] font-medium text-[#724e10]">
          {isEn ? 'Organ Info Available · Verification Pending' : 'Organ Bilgisi Mevcut · Doğrulama Bekliyor'}
        </span>
      );
    }
    if (candidate) {
      return (
        <span className="font-mono text-[11px] font-medium text-[#724e10]">
          {isEn
            ? 'US DailyMed candidate · Pending physician review'
            : 'ABD DailyMed adayı · Hekim incelemesi bekliyor'}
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

  // Strictly NO green safety flags anywhere
  const renderSafetyFlags = (medId: string, organScope?: PrescribingOrganTab) => {
    const prof = organScope ? getOrganPrescribingProfile(medId, organScope) : null;
    const summary = getMedicationSafetySummary(medId);

    const hasData = prof ? prof.hasOrganData : summary.hasAnyOrganData;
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
            className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-medium ${item.toneClass}`}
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
  const activeOrganTitle = organCards.find((c) => c.id === activeTab)?.title || 'Renal';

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
      <div className="max-w-4xl mx-auto space-y-3.5">
        {/* Optional Compact Breadcrumb Strip (hidden when embedded inside Clinical Tools) */}
        {!embedded && (
          <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b border-[#D5DEE7]/75">
            <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#52677F]">
              <button
                type="button"
                onClick={() => onNavigatePortal('home')}
                className="inline-flex items-center gap-1 text-[#152438] hover:underline cursor-pointer"
              >
                <ArrowLeft className="w-3 h-3" />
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

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onOpenEvidenceHub('guidelines')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/90 hover:bg-white border border-[#D5DEE7] text-[11px] font-medium text-[#152438] transition-colors duration-150 cursor-pointer"
              >
                <span>{isEn ? 'Evidence Hub' : 'Kanıt Merkezi'}</span>
                <ArrowRight className="w-3 h-3 text-[#52677F]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePortal('professional', 'tables')}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/90 hover:bg-white border border-[#D5DEE7] text-[11px] font-medium text-[#152438] transition-colors duration-150 cursor-pointer"
              >
                <Stethoscope className="w-3 h-3 text-[#52677F]" />
                <span>{isEn ? 'Clinical Tools' : 'Klinik Araçlar'}</span>
              </button>
            </div>
          </div>
        )}

        {/* 1. SMALL TRPSYCH LABS / PRESCRIBING ASSISTANT LABEL */}
        <p className="font-mono text-[11px] uppercase tracking-[0.11em] text-[#52677F] px-0.5">
          {isEn ? 'TRPSYCH LABS / PRESCRIBING ASSISTANT' : 'TRPSYCH LABS / REÇETELEME ASİSTANI'}
        </p>

        {/* 2. SELECTED MEDICATION IDENTITY CARD (MATCHING SCREENSHOT LAYOUT) */}
        <section className="bg-white border border-[#D5DEE7] rounded-2xl px-4 py-4 sm:px-5 sm:py-5 shadow-[0_1px_3px_rgba(21,36,56,0.04)] space-y-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <IdentityHeading className="font-sans font-bold text-3xl sm:text-[36px] text-[#152438] tracking-tight leading-[1.12] break-words">
                {getMedName(selectedMedication)}
              </IdentityHeading>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-[#52677F]">
                <span>{getMedClass(selectedMedication)}</span>
                {selectedAtcCode && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-xs tabular-nums">ATC {selectedAtcCode}</span>
                  </>
                )}
                {selectedMedication.brandNamesTR.length > 0 && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-xs sm:text-sm truncate max-w-full sm:max-w-md">
                      {selectedMedication.brandNamesTR.slice(0, 3).join(', ')}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Clean Top-Right Bookmark Action */}
            <button
              type="button"
              onClick={handleToggleBookmark}
              aria-pressed={bookmarked}
              aria-label={isEn ? 'Bookmark medication' : 'İlacı sabitle'}
              className={`p-2 rounded-xl border transition-colors duration-150 cursor-pointer shrink-0 ${
                bookmarked
                  ? 'bg-[#17283C] text-white border-[#17283C]'
                  : 'bg-transparent hover:bg-[#F2F3F5] text-[#52677F] hover:text-[#152438] border-transparent'
              }`}
            >
              {bookmarked ? (
                <BookmarkCheck className="w-4 h-4" />
              ) : (
                <Bookmark className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Organ-specific clinical warnings (when present) */}
          {renderSafetyFlags(selectedMedication.id, activeTab)}

          {/* Hairline bottom bar: Monograph on left, Compare on right */}
          <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-[#E6ECF2]">
            <a
              href={fullMonographHref}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onNavigatePortal('professional', 'treatments', selectedMedication.id);
              }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#52677F] hover:text-[#152438] transition-colors"
            >
              <BookOpen className="w-4 h-4 text-[#7893AD]" />
              <span>{isEn ? 'Monograph' : 'Monograf'}</span>
            </a>

            <button
              type="button"
              aria-pressed={compareMode}
              onClick={() => {
                const nextMode = !compareMode;
                setCompareMode(nextMode);
                setCompareLimitWarning(false);
                emitSync({ compareMode: nextMode });
              }}
              className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                compareMode
                  ? 'text-[#152438] font-semibold'
                  : 'text-[#52677F] hover:text-[#152438]'
              }`}
            >
              <Columns3 className="w-4 h-4 text-[#7893AD]" />
              <span>
                {isEn ? 'Compare' : 'Karşılaştır'}
                {compareIds.length > 0 ? ` (${compareIds.length})` : ''}
              </span>
            </button>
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

        {/* 3. COMPACT MEDICATION SEARCH CARD WITH FILTER POPOVER */}
        <section className="space-y-2">
          <div className="bg-white border border-[#D5DEE7] rounded-2xl px-3 py-1.5 shadow-[0_1px_2px_rgba(21,36,56,0.03)] flex items-center gap-2 relative">
            <div ref={searchBoxRef} className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-[#52677F] absolute left-1 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                role="combobox"
                aria-expanded={isSearchDropdownOpen}
                aria-label={isEn ? 'Change medication' : 'İlaç değiştir veya ara'}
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
                placeholder={isEn ? 'Change medication...' : 'İlaç değiştir veya ara...'}
                className="w-full min-h-[38px] pl-7 pr-7 bg-transparent text-sm text-[#152438] placeholder:text-[#52677F] outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setHighlightedSearchIdx(0);
                  }}
                  aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
                  className="absolute right-0.5 top-1/2 -translate-y-1/2 p-1 text-[#52677F] hover:text-[#152438] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Keyboard-navigable search dropdown */}
              {isSearchDropdownOpen && (
                <div className="absolute z-30 left-0 right-0 mt-2.5 bg-white border border-[#D5DEE7] rounded-xl shadow-lg max-h-72 overflow-y-auto divide-y divide-[#E9EEF3]">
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
                            {status === 'source_listed' || status === 'primary_source_verified' || status === 'organ_info_available'
                              ? `${activeOrganTitle} ${isEn ? 'available' : 'mevcut'}`
                              : getCandidateOrganProfile(med.id, activeTab)
                              ? isEn
                                ? 'US label candidate'
                                : 'ABD KÜB adayı'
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

            {/* Single Compact Filter Popover Button */}
            <div ref={filterBoxRef} className="relative shrink-0">
              <button
                type="button"
                aria-expanded={isFilterOpen}
                aria-label={isEn ? 'Filters' : 'Filtreler'}
                onClick={() => setIsFilterOpen((p) => !p)}
                className={`min-h-[36px] inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium transition-colors duration-150 cursor-pointer ${
                  safetyFilter !== 'all'
                    ? 'bg-[#17283C] text-white'
                    : 'text-[#52677F] hover:bg-[#F2F3F5] hover:text-[#152438]'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4" />
                {safetyFilter !== 'all' && (
                  <span className="font-mono text-[10px] tabular-nums">
                    ({filteredMedications.length})
                  </span>
                )}
              </button>

              {isFilterOpen && (
                <div className="absolute right-0 mt-2.5 z-30 w-72 bg-white border border-[#D5DEE7] rounded-xl shadow-lg p-3 space-y-2">
                  <div className="flex items-center justify-between text-[10.5px] font-mono uppercase tracking-wider text-[#52677F] px-1">
                    <span>
                      {isEn
                        ? `Organ Scope: ${activeOrganTitle}`
                        : `Organ Kapsamı: ${activeOrganTitle}`}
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

          {safetyFilter !== 'all' && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-white border border-[#D5DEE7] text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10.5px] uppercase text-[#52677F]">
                  {activeOrganTitle}:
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
                  {filteredMedications.length} {isEn ? 'matches' : 'sonuç'}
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
        </section>

        {/* 4. THREE EQUAL-WIDTH COMPACT ANATOMICAL ORGAN CARDS: RENAL · HEPATIC · CARDIAC */}
        <section
          role="tablist"
          aria-label={isEn ? 'Organ system selector' : 'Organ sistemi seçici'}
          className="grid grid-cols-3 gap-2 sm:gap-3"
        >
          {organCards.map((card, idx) => {
            const isSelected = activeTab === card.id;
            const medOrganStatus = getMedicationOrganStatus(selectedMedication.id, card.id);
            const hasMedOrganData =
              medOrganStatus === 'source_listed' ||
              medOrganStatus === 'primary_source_verified' ||
              medOrganStatus === 'organ_info_available';
            const hasCandData = !hasMedOrganData && Boolean(getCandidateOrganProfile(selectedMedication.id, card.id));

            return (
              <button
                key={card.id}
                role="tab"
                aria-selected={isSelected}
                aria-label={`${card.title} (${
                  hasMedOrganData
                    ? isEn
                      ? 'profile available'
                      : 'profil mevcut'
                    : hasCandData
                    ? isEn
                      ? 'US label candidate pending review'
                      : 'ABD KÜB adayı (inceleme bekliyor)'
                    : isEn
                    ? 'unverified'
                    : 'doğrulanmadı'
                })`}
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
                className={`group rounded-2xl p-2 sm:p-2.5 transition-all duration-150 cursor-pointer flex flex-col items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#152438] ${
                  isSelected
                    ? 'bg-[#17283C] text-white shadow-sm ring-1 ring-[#AABDD1]/80'
                    : 'bg-[#263344] text-white/85 hover:bg-[#1E2B3D]'
                }`}
              >
                {/* Cohesive Dark Navy Anatomical Illustration Canvas (seamless edge blending) */}
                <div className="relative w-full h-16 sm:h-20 md:h-24 rounded-xl overflow-hidden bg-[#152940] flex items-center justify-center">
                  <img
                    src={card.image}
                    alt={`${card.title} anatomy`}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className={`w-full h-full object-contain select-none transition-transform duration-200 ${
                      isSelected ? 'scale-[1.05]' : 'opacity-90 group-hover:opacity-100'
                    }`}
                    loading="eager"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_48%,rgba(16,30,48,0.68)_100%)]"
                  />
                </div>

                {/* Organ Name Only + Subtle Active Bottom Underline */}
                <div className="w-full px-1 flex flex-col items-center gap-1.5">
                  <span className="font-sans font-bold text-xs sm:text-sm text-white tracking-tight">
                    {card.title}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-[2px] w-4/5 rounded-full transition-opacity ${
                      isSelected ? 'bg-[#E9EEF3] opacity-100' : 'bg-white/15 opacity-0'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </section>

        {/* SIDE-BY-SIDE COMPARISON PANEL (WHEN COMPARE MODE IS ACTIVE) */}
        {compareMode && (
          <section className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(21,36,56,0.03)] space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E6ECF2] pb-3">
              <div className="space-y-0.5">
                <div className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#52677F]">
                  {isEn
                    ? `Medication Comparison · ${activeOrganTitle}`
                    : `İlaç Karşılaştırma · ${activeOrganTitle}`}
                </div>
                <SectionHeading className="font-sans font-bold text-lg text-[#152438]">
                  {isEn
                    ? 'Organ Profile Comparison'
                    : 'Organ Profillerini Karşılaştır'}
                </SectionHeading>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {compareMedications.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearCompare}
                    className="min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#D5DEE7] hover:bg-[#F2F3F5] text-xs font-medium text-[#52677F] hover:text-[#152438] cursor-pointer"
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
                  className="min-h-[32px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#E9EEF3] hover:bg-[#D5DEE7] text-xs font-semibold text-[#152438] cursor-pointer"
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
                  ? 'Select 2 or 3 medications to view side-by-side organ function profiles.'
                  : 'Yan yana organ profili karşılaştırması için 2 veya 3 ilaç seçiniz.'}
              </div>
            ) : (
              <div className="overflow-x-auto border border-[#D5DEE7] rounded-xl">
                <table className="w-full min-w-[660px] text-left border-collapse text-xs">
                  <thead className="sticky top-0 z-20">
                    <tr className="bg-[#17283C] text-white">
                      <th className="sticky left-0 z-30 bg-[#17283C] px-4 py-3 font-mono uppercase tracking-wider text-[10.5px] w-48 border-r border-[#2E425F]">
                        {isEn
                          ? `${activeOrganTitle} ATTRIBUTE`
                          : `${activeOrganTitle} ÖZELLİĞİ`}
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
                          const cand = !prof.hasOrganData
                            ? getCandidateOrganProfile(med.id, activeTab)
                            : undefined;
                          const candPreview =
                            !cellVal &&
                            cand &&
                            (row.key === 'renalDoseConsiderations' ||
                              row.key === 'hepaticDoseRestrictions' ||
                              row.key === 'qtcProlongation')
                              ? cand.structuredSummary.mainConsideration[lang]
                              : undefined;
                          return (
                            <td
                              key={med.id}
                              className="px-4 py-3 align-top text-[#152438] leading-relaxed border-r last:border-r-0 border-[#D5DEE7]"
                            >
                              {cellVal ? (
                                <span>{cellVal}</span>
                              ) : candPreview ? (
                                <div className="space-y-1">
                                  <span>{candPreview}</span>
                                  <div className="font-mono text-[10px] text-[#724e10]">
                                    {isEn
                                      ? `US DailyMed § ${cand!.section} · Pending physician review`
                                      : `ABD DailyMed § ${cand!.section} · Hekim incelemesi bekliyor`}
                                  </div>
                                </div>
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

        {/* 5. SELECTED ORGAN'S CLINICAL INFORMATION (INDIVIDUAL WHITE CARDS ON #F2F3F5) */}
        <section className="space-y-3 pt-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2 px-0.5">
            <SectionHeading className="font-sans font-bold text-xl sm:text-2xl text-[#152438] tracking-tight">
              {isEn ? `${activeOrganTitle} Profile` : `${activeOrganTitle} Profili`}
            </SectionHeading>
            {renderVerificationStatusText(activeOrganStatus, activeCandidateProfile)}
          </div>

          {!activeOrganProfile.hasOrganData && activeCandidateProfile ? (
            <article className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(21,36,56,0.03)] space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6ECF2] pb-2.5">
                <div className="flex items-center gap-2">
                  <Info className="w-4 h-4 text-[#724e10] shrink-0" />
                  <CardHeading className="font-sans font-bold text-sm text-[#152438]">
                    {isEn
                      ? `US Regulatory Label Candidate (${activeCandidateProfile.formulation})`
                      : `ABD Ürün Bilgisi Adayı (${activeCandidateProfile.formulation})`}
                  </CardHeading>
                </div>
                <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#f6ecd6] border border-[#e6d5ad] font-mono text-[10.5px] font-medium text-[#724e10]">
                  {isEn ? 'Pending physician review' : 'Hekim incelemesi bekliyor'}
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-[13px] leading-relaxed">
                <div className="space-y-1">
                  <dt className="text-[11px] font-semibold text-[#52677F]">
                    {isEn ? '1. Main clinical consideration' : '1. Ana klinik değerlendirme'}
                  </dt>
                  <dd className="text-[#152438]">
                    {activeCandidateProfile.structuredSummary.mainConsideration[lang]}
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="text-[11px] font-semibold text-[#52677F]">
                    {isEn ? '2. Dose adjustment or restriction (labeled)' : '2. Doz ayarı veya kısıtlama (etiket)'}
                  </dt>
                  <dd className="text-[#152438]">
                    {activeCandidateProfile.structuredSummary.doseAdjustmentOrRestriction[lang]}
                  </dd>
                </div>

                <div className="space-y-1 sm:col-span-2">
                  <dt className="text-[11px] font-semibold text-[#52677F]">
                    {isEn ? '3. Monitoring, precautions & scope limitations' : '3. İzlem, önlemler ve kapsam sınırları'}
                  </dt>
                  <dd className="text-[#52677F]">
                    {activeCandidateProfile.structuredSummary.monitoringAndPrecautions[lang]}
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="text-[11px] font-semibold text-[#52677F]">
                    {isEn ? '4. Source & regulatory jurisdiction' : '4. Kaynak ve düzenleyici yetki alanı'}
                  </dt>
                  <dd className="text-[#152438] space-y-1">
                    <div>{activeCandidateProfile.structuredSummary.sourceAndJurisdiction[lang]}</div>
                    <a
                      href={activeCandidateProfile.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[11px] text-[#152438] underline hover:text-[#52677F]"
                    >
                      DailyMed § {activeCandidateProfile.section} ↗
                    </a>
                  </dd>
                </div>

                <div className="space-y-1">
                  <dt className="text-[11px] font-semibold text-[#52677F]">
                    {isEn ? '5. Verification / review state' : '5. Doğrulama / inceleme durumu'}
                  </dt>
                  <dd className="text-[#52677F] space-y-1">
                    <div>{activeCandidateProfile.structuredSummary.reviewState[lang]}</div>
                    <div className="text-[11px] italic">
                      {isEn ? UNVERIFIED_ORGAN_NOTICE.en : UNVERIFIED_ORGAN_NOTICE.tr}
                    </div>
                  </dd>
                </div>
              </dl>
            </article>
          ) : !activeOrganProfile.hasOrganData ? (
            <div className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(21,36,56,0.03)] space-y-2">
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
            <div className="space-y-3">
              {/* 2x2 Individual White Clinical Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                      className="bg-white border border-[#D5DEE7] rounded-2xl p-4 shadow-[0_1px_2px_rgba(21,36,56,0.03)] space-y-2.5"
                    >
                      <div className="space-y-1.5">
                        {renderCardIcon(grp.icon)}
                        <CardHeading className="font-sans font-bold text-sm sm:text-base text-[#152438]">
                          {grp.title}
                        </CardHeading>
                      </div>

                      <dl className="space-y-2">
                        {populatedFields.map((field) => (
                          <div key={field.key} className="space-y-0.5">
                            {populatedFields.length > 1 && (
                              <dt className="text-[11px] font-semibold text-[#52677F]">
                                {field.label}
                              </dt>
                            )}
                            <dd className="text-xs sm:text-[13px] text-[#52677F] leading-relaxed">
                              {field.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  );
                })}
              </div>

              {/* Accessible Expandable Secondary Details */}
              {populatedSecondaryFields.length > 0 && (
                <div className="bg-white border border-[#D5DEE7] rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(21,36,56,0.03)]">
                  <button
                    type="button"
                    aria-expanded={showSecondaryDetails}
                    onClick={() => setShowSecondaryDetails((prev) => !prev)}
                    className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left text-xs font-semibold text-[#152438] hover:bg-[#F2F3F5]/60 transition-colors cursor-pointer"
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
                    <dl className="px-4 pb-4 pt-2 border-t border-[#E6ECF2] grid grid-cols-1 sm:grid-cols-2 gap-3">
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

          {/* Organ-Specific Scientific Guardrail (Visible & Compact) */}
          <div className="rounded-xl bg-white/80 border border-[#D5DEE7] px-3.5 py-2.5 text-xs text-[#52677F] flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-[#724e10] shrink-0 mt-0.5" />
            <span>
              {activeTab === 'renal' &&
                (isEn
                  ? 'Unit distinction: Cockcroft-Gault CrCl (mL/min) and indexed eGFR (mL/min/1.73 m²) are NOT automatically interchangeable. Follow the specific metric cited by each drug’s prescribing label.'
                  : 'Birim ayrımı: Cockcroft-Gault CrCl (mL/dk) ile vücut yüzey alanına göre normalize eGFR (mL/dk/1.73 m²) otomatik olarak birbirinin yerine kullanılmaz; ilaç KÜB/FDA etiketindeki ölçüte göre değerlendirilir.')}
              {activeTab === 'hepatic' &&
                (isEn
                  ? 'Pharmacokinetic guardrail: Hepatic CYP450 substrate pathways alone never justify inferring unverified Child-Pugh dosing rules.'
                  : 'Farmakokinetik uyarı: Yalnızca CYP450 metabolizma yolağına bakılarak doğrulanmamış Child-Pugh veya karaciğer doz kuralı çıkarımı yapılmaz.')}
              {activeTab === 'cardiac' &&
                (isEn
                  ? 'Cardiac guardrail: QTc risk and CredibleMeds classes are displayed strictly where documented in verified repository tables; no synthetic risk score is generated.'
                  : 'Kardiyak uyarı: QTc riski ve CredibleMeds sınıflandırmaları yalnızca doğrulanmış platform tablolarında yer aldığında gösterilir; yapay risk skoru üretilmez.')}
            </span>
          </div>
        </section>

        {/* 6. EXPANDABLE ORGAN CALCULATOR ACCORDION BAR */}
        {activeTab === 'renal' && (
          <section className="bg-white border border-[#D5DEE7] rounded-2xl shadow-[0_1px_2px_rgba(21,36,56,0.03)] overflow-hidden">
            <button
              type="button"
              aria-expanded={showCrclTool}
              onClick={() => setShowCrclTool((p) => !p)}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F2F3F5]/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Calculator className="w-4 h-4 text-[#52677F]" />
                <span className="font-sans font-bold text-sm text-[#152438]">
                  {isEn ? 'CrCl Calculator' : 'CrCl Hesaplayıcı'}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-[#52677F] transition-transform duration-150 ${
                  showCrclTool ? 'rotate-180' : ''
                }`}
              />
            </button>

            {showCrclTool && (
              <div className="px-4 pb-4 pt-3 border-t border-[#E6ECF2] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] text-[#52677F]">
                    {isEn
                      ? 'Cockcroft-Gault Adult Formula (mL/min) — never auto-substituted for lab eGFR'
                      : 'Cockcroft-Gault Erişkin Formülü (mL/dk) — laboratuvar eGFR değeriyle otomatik değiştirilmez'}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenClinicalTool('crcl')}
                    className="text-xs font-semibold text-[#152438] hover:underline cursor-pointer"
                  >
                    {isEn ? 'Full Suite →' : 'Tam Araç →'}
                  </button>
                </div>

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
          <section className="bg-white border border-[#D5DEE7] rounded-2xl shadow-[0_1px_2px_rgba(21,36,56,0.03)] overflow-hidden">
            <button
              type="button"
              aria-expanded={showQtcTool}
              onClick={() => setShowQtcTool((p) => !p)}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#F2F3F5]/50 transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2.5">
                <Activity className="w-4 h-4 text-[#52677F]" />
                <span className="font-sans font-bold text-sm text-[#152438]">
                  {isEn ? 'QTc Calculator' : 'QTc Hesaplayıcı'}
                </span>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-[#52677F] transition-transform duration-150 ${
                  showQtcTool ? 'rotate-180' : ''
                }`}
              />
            </button>

            {showQtcTool && (
              <div className="px-4 pb-4 pt-3 border-t border-[#E6ECF2] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[11px] text-[#52677F]">
                    {isEn
                      ? 'Fridericia (preferred in tachycardia/bradycardia), Bazett, Framingham & Hodges'
                      : 'Fridericia (taşikardi/bradikardide tercih edilir), Bazett, Framingham ve Hodges'}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenClinicalTool('qtc')}
                    className="text-xs font-semibold text-[#152438] hover:underline cursor-pointer"
                  >
                    {isEn ? 'Full Suite →' : 'Tam Araç →'}
                  </button>
                </div>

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
                    {qtcResult.severity !== 'invalid' && (
                      <div className="rounded-xl bg-[#F2F3F5] border border-[#D5DEE7] px-3.5 py-2 text-[11px] text-[#52677F]">
                        {isEn
                          ? `QTc severity (${qtcResult.severity.toUpperCase()}): QTc ≥500 ms or ΔQTc ≥60 ms carries elevated Torsades de Pointes risk; verify QRS width & electrolytes.`
                          : `QTc değerlendirmesi (${qtcResult.severity.toUpperCase()}): QTc ≥500 ms veya ΔQTc ≥60 ms TdP riskini artırır; QRS süresi ve K⁺/Mg²⁺ düzeylerini doğrulayın.`}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </section>
        )}

        {/* 7. CLINICAL REFERENCES & EVIDENCE (SINGLE ORGANIZED SOURCE AREA) */}
        <section className="bg-white border border-[#D5DEE7] rounded-2xl p-4 sm:p-5 shadow-[0_1px_2px_rgba(21,36,56,0.03)] space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6ECF2] pb-2.5">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#52677F]" />
              <SectionHeading className="font-sans font-bold text-sm sm:text-base text-[#152438]">
                {isEn ? 'Clinical References & Evidence' : 'Klinik Kaynaklar ve Kanıtlar'}
              </SectionHeading>
            </div>
            <button
              type="button"
              onClick={() => onOpenEvidenceHub('guidelines')}
              className="text-xs font-semibold text-[#152438] hover:underline inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{isEn ? 'Evidence Hub' : 'Kanıt Merkezi'}</span>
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
            <div className="space-y-3.5">
              {activeSourceMetadata.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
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
              )}

              {(sharedEvidence.regulatoryUpdates.length > 0 ||
                sharedEvidence.guidelines.length > 0 ||
                sharedEvidence.studies.length > 0) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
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

              <EvidenceLensDrawer
                compactLabel
                contextTitle={selectedMedication.genericName}
                references={activeSourceMetadata.map((s) => s.title)}
                studyIds={sharedEvidence.studies.map((s) => s.id)}
                guidelineIds={sharedEvidence.guidelines.map((g) => g.id)}
                regulatoryUpdates={sharedEvidence.regulatoryUpdates}
                constellationNodeId={`medication:${selectedMedication.id}`}
                onOpenConstellation={(nodeId) =>
                  onNavigatePortal('evidence_constellation', undefined, nodeId)
                }
              />

              <div className="flex flex-wrap items-center gap-2">
                {sharedEvidence.interactionsCount > 0 && (
                  <button
                    type="button"
                    onClick={() => onOpenClinicalTool('interactions')}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#E9EEF3] hover:bg-[#D5DEE7] text-xs font-semibold text-[#152438] cursor-pointer"
                  >
                    <span>
                      {isEn
                        ? `View ${sharedEvidence.interactionsCount} Verified Interaction Pairs`
                        : `${sharedEvidence.interactionsCount} Doğrulanmış Etkileşimi Aç`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
                <a
                  href={isEn ? '/en/psychiatric-side-effects-of-medications' : '/ilaclarin-psikiyatrik-yan-etkileri'}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigatePortal('adverse_effects');
                  }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[#D5DEE7] bg-white hover:bg-[#F2F3F5] text-xs font-semibold text-[#152438] transition-colors"
                >
                  <span>
                    {isEn ? 'Psychiatric Side Effects Atlas' : 'Psikiyatrik Yan Etkiler Atlası'}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </section>

        {/* 8. COMPACT CENTERED FOOTER COVERAGE METADATA */}
        <footer className="pt-2 pb-1 text-center space-y-1 text-xs text-[#52677F] tabular-nums">
          <p className="font-medium text-[#52677F]">
            {isEn
              ? `${coverageCounts.totalLibrary} medications · ${coverageCounts.anyOrganCount} curated (${coverageCounts.curatedTotalProfiles} profiles) · ${coverageCounts.combinedAnyOrganCount} with US DailyMed candidates (+${coverageCounts.candidateProfileCount})`
              : `${coverageCounts.totalLibrary} ilaç monografı · ${coverageCounts.anyOrganCount} yapılandırılmış (${coverageCounts.curatedTotalProfiles} profil) · ABD DailyMed adaylarıyla ${coverageCounts.combinedAnyOrganCount} (+${coverageCounts.candidateProfileCount})`}
          </p>
          <p className="text-[10.5px] font-mono text-[#52677F]/85">
            {isEn
              ? `Curated: Renal ${coverageCounts.renalCount} · Hepatic ${coverageCounts.hepaticCount} · Cardiac ${coverageCounts.cardiacCount} | Combined (+pending review): R ${coverageCounts.combinedRenalCount} · H ${coverageCounts.combinedHepaticCount} · C ${coverageCounts.combinedCardiacCount}`
              : `Yapılandırılmış: Renal ${coverageCounts.renalCount} · Hepatic ${coverageCounts.hepaticCount} · Cardiac ${coverageCounts.cardiacCount} | Adaylar dahil (inceleme bekliyor): R ${coverageCounts.combinedRenalCount} · H ${coverageCounts.combinedHepaticCount} · C ${coverageCounts.combinedCardiacCount}`}
          </p>
        </footer>
      </div>
    </div>
  );
};
