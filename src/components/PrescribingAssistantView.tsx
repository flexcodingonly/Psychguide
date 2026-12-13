import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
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
  onSyncState?: (state: PrescribingSyncPayload) => void;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClinicalTool: (toolId: string) => void;
  onOpenEvidenceHub: (module?: EvidenceHubModuleId, targetId?: string) => void;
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

  const hasUserInteractedRef = useRef(false);
  const searchBoxRef = useRef<HTMLDivElement>(null);

  // Sync external prop changes (e.g. popstate / deep link / bookmarks)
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

  const selectedSummary = useMemo(
    () => getMedicationSafetySummary(selectedMedication.id),
    [selectedMedication.id]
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
        title: isEn ? 'RENAL' : 'BÖBREK',
        secondary: isEn ? 'Böbrek' : 'Renal',
        image: '/images/prescribing/renal.webp',
        canvasClass: 'bg-[#17283C]',
        count: coverageCounts.renalCount
      },
      {
        id: 'hepatic' as const,
        title: isEn ? 'HEPATIC' : 'KARACİĞER',
        secondary: isEn ? 'Karaciğer' : 'Hepatic',
        image: '/images/prescribing/hepatic.webp',
        canvasClass: 'bg-[#223041]',
        count: coverageCounts.hepaticCount
      },
      {
        id: 'cardiac' as const,
        title: isEn ? 'CARDIAC' : 'KALP',
        secondary: isEn ? 'Kalp' : 'Cardiac',
        image: '/images/prescribing/cardiac.webp',
        canvasClass: 'bg-[#1B2A41]',
        count: coverageCounts.cardiacCount
      }
    ],
    [isEn, coverageCounts]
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

  // 4 Structured Clinical Card Groups per Active Organ
  const structuredOrganGroups = useMemo(() => {
    if (activeTab === 'renal') {
      return [
        {
          num: '01',
          title: isEn ? 'Renal Pharmacokinetics' : 'Renal Farmakokinetik',
          fields: [
            { key: 'renalElimination', label: isEn ? 'Renal elimination' : 'Renal eliminasyon' },
            {
              key: 'activeMetaboliteAccumulation',
              label: isEn ? 'Active metabolite accumulation' : 'Aktif metabolit birikimi'
            }
          ]
        },
        {
          num: '02',
          title: isEn ? 'Dose & Restrictions' : 'Doz & Kısıtlamalar',
          fields: [
            {
              key: 'renalDoseConsiderations',
              label: isEn ? 'Renal dose considerations' : 'Böbrek doz değerlendirmesi'
            },
            {
              key: 'crclEgfrRequirements',
              label: isEn ? 'CrCl / eGFR requirements' : 'CrCl / eGFR gereksinimleri'
            },
            {
              key: 'dialysisConsiderations',
              label: isEn ? 'Dialysis considerations' : 'Diyaliz değerlendirmesi'
            }
          ]
        },
        {
          num: '03',
          title: isEn ? 'Monitoring' : 'İzlem',
          fields: [
            { key: 'tdm', label: isEn ? 'Therapeutic drug monitoring' : 'Terapötik ilaç izlemi (TDM)' },
            { key: 'labMonitoring', label: isEn ? 'Laboratory monitoring' : 'Laboratuvar izlemi' }
          ]
        },
        {
          num: '04',
          title: isEn ? 'Renal Safety' : 'Renal Güvenlik',
          fields: [
            { key: 'nephrotoxicity', label: isEn ? 'Nephrotoxicity' : 'Nefrotoksisite' },
            {
              key: 'relevantInteractions',
              label: isEn ? 'Relevant interactions' : 'İlgili renal etkileşimler'
            }
          ]
        }
      ];
    }
    if (activeTab === 'hepatic') {
      return [
        {
          num: '01',
          title: isEn ? 'Hepatic Pharmacokinetics' : 'Hepatik Farmakokinetik',
          fields: [
            { key: 'hepaticMetabolism', label: isEn ? 'Hepatic metabolism' : 'Hepatik metabolizma' },
            { key: 'cypPathways', label: isEn ? 'CYP pathways' : 'CYP yolakları' },
            { key: 'activeMetabolites', label: isEn ? 'Active metabolites' : 'Aktif metabolitler' }
          ]
        },
        {
          num: '02',
          title: isEn ? 'Dose & Restrictions' : 'Doz & Kısıtlamalar',
          fields: [
            {
              key: 'childPughConsiderations',
              label: isEn ? 'Child-Pugh considerations' : 'Child-Pugh değerlendirmesi'
            },
            {
              key: 'hepaticDoseRestrictions',
              label: isEn ? 'Hepatic dose restrictions' : 'Hepatik doz kısıtlamaları'
            }
          ]
        },
        {
          num: '03',
          title: isEn ? 'Liver Safety' : 'Karaciğer Güvenliği',
          fields: [
            { key: 'hepatotoxicity', label: isEn ? 'Hepatotoxicity' : 'Hepatotoksisite' },
            {
              key: 'encephalopathyAndSedation',
              label: isEn ? 'Encephalopathy and sedation' : 'Ensefalopati ve sedasyon'
            },
            { key: 'contraindications', label: isEn ? 'Contraindications' : 'Kontrendikasyonlar' }
          ]
        },
        {
          num: '04',
          title: isEn ? 'Monitoring & Interactions' : 'İzlem & Etkileşimler',
          fields: [
            {
              key: 'liverFunctionMonitoring',
              label: isEn ? 'Liver function monitoring' : 'Karaciğer fonksiyon izlemi'
            }
          ]
        }
      ];
    }
    return [
      {
        num: '01',
        title: isEn ? 'Electrophysiology' : 'Elektrofizyoloji',
        fields: [
          { key: 'qtcProlongation', label: isEn ? 'QTc prolongation' : 'QTc uzaması' },
          { key: 'tdpRisk', label: isEn ? 'Torsades de Pointes risk' : 'Torsades de Pointes riski' },
          {
            key: 'prQrsConductionEffects',
            label: isEn ? 'PR / QRS conduction effects' : 'PR / QRS iletim etkileri'
          }
        ]
      },
      {
        num: '02',
        title: isEn ? 'Hemodynamics' : 'Hemodinami',
        fields: [
          { key: 'heartRateEffects', label: isEn ? 'Heart rate effects' : 'Kalp hızı etkileri' },
          {
            key: 'bpAndOrthostaticEffects',
            label: isEn ? 'Blood pressure and orthostatic effects' : 'Kan basıncı ve ortostatik etkiler'
          }
        ]
      },
      {
        num: '03',
        title: isEn ? 'Cardiac Safety' : 'Kardiyak Güvenlik',
        fields: [
          {
            key: 'myocarditisCardiomyopathyWarnings',
            label: isEn
              ? 'Myocarditis and cardiomyopathy warnings'
              : 'Miyokardit ve kardiyomiyopati uyarıları'
          },
          { key: 'cardiacInteractions', label: isEn ? 'Cardiac interactions' : 'Kardiyak etkileşimler' }
        ]
      },
      {
        num: '04',
        title: isEn ? 'Monitoring' : 'İzlem',
        fields: [
          {
            key: 'ecgAndElectrolyteMonitoring',
            label: isEn ? 'ECG and electrolyte monitoring' : 'EKG ve elektrolit izlemi'
          }
        ]
      }
    ];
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

  const renderVerificationBadge = (status: OrganVerificationStatus) => {
    if (status === 'primary_source_verified') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[#152438] text-white">
          {isEn ? 'Primary Source Verified' : 'Birincil Kaynak Doğrulandı'}
        </span>
      );
    }
    if (status === 'organ_info_available') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[#E9EEF3] text-[#152438] border border-[#D5DEE7]">
          {isEn ? 'Organ Profile Available' : 'Organ Profili Mevcut'}
        </span>
      );
    }
    if (status === 'clinical_review_pending') {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[#fdf8ee] text-[#724e10] border border-[#e6d5ad]">
          {isEn ? 'Active Organ Unverified' : 'Bu Organ Doğrulanmadı'}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-[#F4F5F7] text-[#52677F] border border-[#D5DEE7]">
        {isEn ? 'Info Unavailable' : 'Organ Verisi Yok'}
      </span>
    );
  };

  // Strictly NO green safety badges anywhere
  const renderSafetyFlags = (medId: string, organScope?: PrescribingOrganTab) => {
    const prof = organScope ? getOrganPrescribingProfile(medId, organScope) : null;
    const summary = getMedicationSafetySummary(medId);

    const hasData = prof ? prof.hasVerifiedData : summary.hasAnyOrganData;
    if (!hasData) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#F4F5F7] text-[#52677F] border border-[#D5DEE7]">
          {isEn ? 'Organ data unverified' : 'Organ verisi doğrulanmadı'}
        </span>
      );
    }

    const flags = prof ? prof.flags : summary;
    return (
      <div className="flex flex-wrap items-center gap-1.5">
        {flags.doseAdjustment && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7]">
            {isEn ? 'Dose adjustment' : 'Doz ayarı'}
          </span>
        )}
        {flags.enhancedMonitoring && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#f6ecd6] text-[#724e10] border border-[#e6d5ad]">
            {isEn ? 'Enhanced monitoring' : 'Yakın izlem'}
          </span>
        )}
        {flags.contraindicatedOrRestricted && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#fdf3f2] text-[#8c2d29] border border-[#ebcbc7]">
            {isEn ? 'Contraindication / restriction' : 'Kontrendikasyon / kısıtlama'}
          </span>
        )}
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

  return (
    <div className="space-y-5 text-[#0F1C2E]">
      {/* Breadcrumb & Workspace Navigation */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[#D5DEE7] pb-3.5">
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#52677F]">
          <button
            type="button"
            onClick={() => onNavigatePortal('home')}
            className="inline-flex items-center gap-1 text-[#152438] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isEn ? 'Home' : 'Ana Sayfa'}</span>
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => onNavigatePortal('professional', undefined)}
            className="hover:text-[#152438] cursor-pointer"
          >
            {isEn ? 'Clinical Workspace' : 'Klinik Çalışma Alanı'}
          </button>
          <span>/</span>
          <span className="font-semibold text-[#0F1C2E]">
            {isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenEvidenceHub('guidelines')}
            className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#152438] transition-colors duration-150 cursor-pointer"
          >
            <span>{isEn ? 'Evidence Hub' : 'Kanıt Merkezi'}</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#7893AD]" />
          </button>
          <button
            type="button"
            onClick={() => onNavigatePortal('professional', 'tables')}
            className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#152438] transition-colors duration-150 cursor-pointer"
          >
            <Stethoscope className="w-3.5 h-3.5 text-[#52677F]" />
            <span>{isEn ? 'Clinical Tools' : 'Klinik Araçlar'}</span>
          </button>
        </div>
      </div>

      {/* Compact Header */}
      <header className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#52677F]">
              TRPSYCH LABS / CLINICAL INTELLIGENCE
            </div>
            <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E] tracking-tight">
              {isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı'}
            </h1>
            <p className="text-xs sm:text-sm text-[#52677F]">
              {isEn
                ? 'Precision in psychopharmacology · Organ function, drug comparison & prescribing safety'
                : 'Psikofarmakolojide klinik güvenlik, organ fonksiyonları ve ilaç karşılaştırma'}
            </p>
          </div>

          <div className="space-y-1 text-left lg:text-right">
            <div className="flex flex-wrap lg:justify-end items-center gap-x-3 gap-y-1 text-[11px] font-mono tabular-nums text-[#52677F]">
              <span>
                <strong className="text-[#0F1C2E]">{coverageCounts.totalLibrary}</strong>{' '}
                {isEn ? 'searchable monographs' : 'aranabilir monograf'}
              </span>
              <span className="text-[#D5DEE7]">·</span>
              <span>
                <strong className="text-[#0F1C2E]">{coverageCounts.anyOrganCount}</strong>{' '}
                {isEn ? 'organ profiles in repository' : 'mevcut organ profili'}
              </span>
            </div>
            <p className="text-[10.5px] font-mono text-[#52677F]">
              {isEn
                ? `Repository counts (Renal ${coverageCounts.renalCount} · Hepatic ${coverageCounts.hepaticCount} · Cardiac ${coverageCounts.cardiacCount}) reflect structured entries, not exhaustive label validation.`
                : `Sayılar (Böbrek ${coverageCounts.renalCount} · Karaciğer ${coverageCounts.hepaticCount} · Kalp ${coverageCounts.cardiacCount}) mevcut yapılandırılmış kayıtları gösterir; tam ruhsat onayı yerine geçmez.`}
            </p>
          </div>
        </div>

        {/* Three Equal-Width Anatomical Selector Cards */}
        <div
          role="tablist"
          aria-label={isEn ? 'Organ system selector' : 'Organ sistemi seçici'}
          className="grid grid-cols-3 gap-2 sm:gap-3.5 pt-1"
        >
          {organCards.map((card, idx) => {
            const isSelected = activeTab === card.id;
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
                className={`group text-left rounded-2xl border p-2 sm:p-3 transition-all duration-150 cursor-pointer flex flex-col justify-between gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#152438] ${
                  isSelected
                    ? 'bg-[#152438] border-[#152438] text-white'
                    : 'bg-[#E9EEF3]/70 border-[#D5DEE7] text-[#0F1C2E] hover:bg-[#E9EEF3] hover:border-[#7893AD]'
                }`}
              >
                {/* Anatomical Illustration Canvas (~55-62% card height) */}
                <div
                  className={`w-full h-20 sm:h-28 md:h-32 rounded-xl overflow-hidden flex items-center justify-center p-1.5 ${card.canvasClass}`}
                >
                  <img
                    src={card.image}
                    alt={`${card.title} anatomy`}
                    className="w-full h-full object-contain select-none"
                    loading="eager"
                  />
                </div>

                {/* Label & Repository Count */}
                <div className="flex items-end justify-between gap-1 px-0.5">
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.06em] truncate">
                      {card.title}
                    </div>
                    <div
                      className={`text-[10px] truncate hidden sm:block ${
                        isSelected ? 'text-[#AABDD1]' : 'text-[#52677F]'
                      }`}
                    >
                      {card.secondary}
                    </div>
                  </div>
                  <span
                    className={`font-mono text-[10px] sm:text-[11px] tabular-nums shrink-0 ${
                      isSelected ? 'text-[#AABDD1]' : 'text-[#52677F]'
                    }`}
                  >
                    {card.count}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Unified Medication Search + Quick Chips + Filter Drawer Toggle + Compare Toggle */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-col md:flex-row gap-2.5 items-stretch md:items-center">
            <div ref={searchBoxRef} className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-[#52677F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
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
                  } else if (e.key === 'Enter' && isSearchDropdownOpen && visibleSearchResults[highlightedSearchIdx]) {
                    e.preventDefault();
                    handleSelectMedication(visibleSearchResults[highlightedSearchIdx].id);
                  }
                }}
                placeholder={
                  isEn
                    ? 'Search generic, brand (e.g. Lithuril, Cipralex), or class...'
                    : 'Etken madde, ticari ad (örn. Lithuril, Cipralex) veya ilaç sınıfı ara...'
                }
                className="w-full min-h-[42px] pl-10 pr-9 rounded-xl bg-[#F4F5F7] border border-[#D5DEE7] focus:bg-white focus:border-[#152438] text-sm text-[#0F1C2E] placeholder:text-[#52677F] outline-none transition-colors duration-150"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setHighlightedSearchIdx(0);
                  }}
                  aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#52677F] hover:text-[#0F1C2E] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Keyboard-navigable search dropdown */}
              {isSearchDropdownOpen && (
                <div className="absolute z-30 left-0 right-0 mt-1.5 bg-white border border-[#D5DEE7] rounded-xl shadow-lg max-h-72 overflow-y-auto divide-y divide-[#E9EEF3]">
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
                            isSel || isHighlighted ? 'bg-[#E9EEF3]' : 'hover:bg-[#F4F5F7]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-xs sm:text-sm font-semibold text-[#0F1C2E] truncate">
                              {getMedName(med)}
                            </div>
                            <div className="text-[11px] text-[#52677F] truncate">
                              {getMedClass(med)}
                              {med.brandNamesTR.length > 0
                                ? ` · ${med.brandNamesTR.slice(0, 2).join(', ')}`
                                : ''}
                            </div>
                          </div>
                          <span className="shrink-0 font-mono text-[10px] px-2 py-0.5 rounded bg-[#F4F5F7] border border-[#D5DEE7] text-[#52677F]">
                            {status === 'primary_source_verified' || status === 'organ_info_available'
                              ? isEn
                                ? `${activeTab.toUpperCase()} verified`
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

            {/* Compact Filters Button + Popover + Compare Toggle */}
            <div className="flex items-center gap-2 shrink-0 relative">
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={isFilterOpen}
                  onClick={() => setIsFilterOpen((p) => !p)}
                  className={`min-h-[42px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                    safetyFilter !== 'all'
                      ? 'bg-[#152438] text-white border-[#152438]'
                      : 'bg-[#E9EEF3] text-[#152438] border-[#D5DEE7] hover:bg-[#D5DEE7]/70'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Filters' : 'Filtreler'}</span>
                  {safetyFilter !== 'all' && (
                    <span className="px-1.5 py-0.5 rounded bg-white/15 font-mono text-[10px] tabular-nums">
                      {filteredMedications.length}
                    </span>
                  )}
                  <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                </button>

                {isFilterOpen && (
                  <div className="absolute right-0 mt-1.5 z-30 w-72 bg-white border border-[#D5DEE7] rounded-xl shadow-lg p-3 space-y-2">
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
                                ? 'bg-[#152438] text-white font-semibold'
                                : 'text-[#0F1C2E] hover:bg-[#F4F5F7]'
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

              <button
                type="button"
                aria-pressed={compareMode}
                onClick={() => {
                  const nextMode = !compareMode;
                  setCompareMode(nextMode);
                  setCompareLimitWarning(false);
                  emitSync({ compareMode: nextMode });
                }}
                className={`min-h-[42px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold transition-colors duration-150 cursor-pointer ${
                  compareMode
                    ? 'bg-[#152438] text-white border-[#152438]'
                    : 'bg-[#E9EEF3] text-[#152438] border-[#D5DEE7] hover:bg-[#D5DEE7]/70'
                }`}
              >
                <Columns3 className="w-4 h-4" />
                <span>{isEn ? 'Compare' : 'Karşılaştır'}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-85">
                  ({compareIds.length}/3)
                </span>
              </button>
            </div>
          </div>

          {/* Active Organ-Scoped Filter Chip + Result Count */}
          {safetyFilter !== 'all' && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F4F5F7] border border-[#D5DEE7] text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10.5px] uppercase text-[#52677F]">
                  {isEn ? `${activeTab.toUpperCase()} Filter:` : `${activeTab.toUpperCase()} Filtresi:`}
                </span>
                <button
                  type="button"
                  onClick={() => handleSelectFilter('all')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white border border-[#D5DEE7] text-[#0F1C2E] font-medium hover:border-[#152438] cursor-pointer"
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
                {isEn ? 'Clear All' : 'Tümünü Temizle'}
              </button>
            </div>
          )}

          {/* Compact Horizontally Scrollable Quick-Select Priority Agents (<=10) */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#52677F] shrink-0 pr-1">
              {isEn ? 'Quick:' : 'Hızlı:'}
            </span>
            {quickPriorityMeds.map((med) => {
              const active = med.id === selectedMedId;
              return (
                <button
                  key={med.id}
                  type="button"
                  onClick={() => handleSelectMedication(med.id)}
                  className={`min-h-[30px] px-2.5 py-1 rounded-lg text-[11px] font-medium whitespace-nowrap border transition-colors duration-150 cursor-pointer shrink-0 ${
                    active
                      ? 'bg-[#152438] text-white border-[#152438]'
                      : 'bg-white text-[#52677F] border-[#D5DEE7] hover:bg-[#E9EEF3] hover:text-[#0F1C2E]'
                  }`}
                >
                  {getMedName(med)}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* DISTINCT SIDE-BY-SIDE COMPARISON WORKSPACE (2–3 DRUGS, ORGAN-SCOPED) */}
      {compareMode && (
        <section className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D5DEE7] pb-3.5">
            <div className="space-y-1">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#52677F]">
                {isEn
                  ? `MEDICATION COMPARISON / ${activeTab.toUpperCase()}`
                  : `İLAÇ KARŞILAŞTIRMA / ${activeTab.toUpperCase()}`}
              </div>
              <h2 className="font-serif font-semibold text-lg sm:text-xl text-[#0F1C2E]">
                {isEn
                  ? 'Side-by-Side Verified Organ Profile Comparison'
                  : 'Yan Yana Doğrulanmış Organ Profili Karşılaştırması'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {compareMedications.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearCompare}
                  className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-[#D5DEE7] hover:bg-[#F4F5F7] text-xs font-medium text-[#52677F] hover:text-[#0F1C2E] cursor-pointer"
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
                <span>{isEn ? 'Close Compare' : 'Karşılaştırmayı Kapat'}</span>
              </button>
            </div>
          </div>

          {/* Non-overwriting 3-drug limit warning */}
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
                className="p-1 text-[#724e10] hover:text-[#0F1C2E] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Selected medication chips + quick add control */}
          <div className="flex flex-wrap items-center gap-2">
            {compareMedications.map((med) => (
              <div
                key={med.id}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-semibold text-[#0F1C2E]"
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
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#152438] hover:bg-[#0F1C2E] text-white text-xs font-semibold transition-colors cursor-pointer"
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
              className="min-h-[34px] px-2.5 py-1 rounded-xl border border-[#D5DEE7] bg-[#F4F5F7] text-xs text-[#0F1C2E] cursor-pointer"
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
            <div className="rounded-xl bg-[#F4F5F7] border border-[#D5DEE7] p-4 text-xs text-[#52677F]">
              {isEn
                ? 'Select 2 or 3 medications to view side-by-side verified organ function profiles.'
                : 'Yan yana doğrulanmış organ profili karşılaştırması için 2 veya 3 ilaç seçiniz.'}
            </div>
          ) : (
            <div className="overflow-x-auto border border-[#D5DEE7] rounded-xl">
              <table className="w-full min-w-[680px] text-left border-collapse text-xs">
                <thead className="sticky top-0 z-20">
                  <tr className="bg-[#152438] text-white">
                    <th className="sticky left-0 z-30 bg-[#152438] px-4 py-3 font-mono uppercase tracking-wider text-[10.5px] w-48 border-r border-[#2E425F]">
                      {isEn
                        ? `${activeTab.toUpperCase()} ATTRIBUTE`
                        : `${activeTab.toUpperCase()} ÖZELLİĞİ`}
                    </th>
                    {compareMedications.map((med) => (
                      <th
                        key={med.id}
                        className="px-4 py-3 font-serif font-semibold text-sm border-r last:border-r-0 border-[#2E425F]"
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
                  <tr className="bg-[#F4F5F7]">
                    <td className="sticky left-0 z-10 bg-[#F4F5F7] px-4 py-2.5 font-semibold text-[#0F1C2E] border-r border-[#D5DEE7]">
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
                    <tr key={row.key} className="bg-white hover:bg-[#F4F5F7]/60">
                      <td className="sticky left-0 z-10 bg-white px-4 py-3 font-medium text-[#0F1C2E] align-top border-r border-[#D5DEE7]">
                        {row.label}
                      </td>
                      {compareMedications.map((med) => {
                        const prof = getOrganPrescribingProfile(med.id, activeTab);
                        const cellVal = readFieldText(prof, row.key);
                        return (
                          <td
                            key={med.id}
                            className="px-4 py-3 align-top text-[#0F1C2E] leading-relaxed border-r last:border-r-0 border-[#D5DEE7]"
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

      {/* MAIN CLINICAL WORKSPACE GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Main Column (8 cols): Identity Card + 4-Group Organ Workspace + Calculators */}
        <div className="lg:col-span-8 space-y-5">
          {/* Medication Identity Card */}
          <section className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex items-start gap-3.5 min-w-0">
                {/* 2-Letter Monogram */}
                <div
                  aria-hidden="true"
                  className="w-11 h-11 rounded-xl bg-[#152438] text-white font-mono text-sm font-semibold flex items-center justify-center shrink-0"
                >
                  {selectedMedication.genericName.slice(0, 2).toUpperCase()}
                </div>

                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#52677F]">
                    <span>{getMedClass(selectedMedication)}</span>
                    {selectedAtcCode && (
                      <>
                        <span>·</span>
                        <span>ATC: {selectedAtcCode}</span>
                      </>
                    )}
                    {selectedMedication.brandNamesTR.length > 0 && (
                      <>
                        <span>·</span>
                        <span className="truncate max-w-xs">
                          {selectedMedication.brandNamesTR.slice(0, 4).join(', ')}
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="font-serif font-semibold text-2xl sm:text-[26px] text-[#0F1C2E] leading-tight">
                    {getMedName(selectedMedication)}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    {renderVerificationBadge(activeOrganStatus)}
                    {renderSafetyFlags(selectedMedication.id, activeTab)}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleToggleBookmark}
                  aria-pressed={bookmarked}
                  aria-label={isEn ? 'Bookmark medication' : 'İlacı sabitle'}
                  className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    bookmarked
                      ? 'bg-[#152438] text-white border-[#152438]'
                      : 'bg-[#F4F5F7] hover:bg-[#E9EEF3] text-[#152438] border-[#D5DEE7]'
                  }`}
                >
                  {bookmarked ? (
                    <BookmarkCheck className="w-3.5 h-3.5" />
                  ) : (
                    <Bookmark className="w-3.5 h-3.5" />
                  )}
                  <span className="hidden sm:inline">
                    {bookmarked ? (isEn ? 'Saved' : 'Kayıtlı') : isEn ? 'Save' : 'Sabitle'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleToggleCompareDrug(selectedMedication.id)}
                  className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    compareIds.includes(selectedMedication.id)
                      ? 'bg-[#152438] text-white border-[#152438]'
                      : 'bg-[#F4F5F7] hover:bg-[#E9EEF3] text-[#152438] border-[#D5DEE7]'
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
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#E9EEF3] hover:bg-[#D5DEE7] text-[#0F1C2E] text-xs font-semibold transition-colors duration-150"
                >
                  <Pill className="w-3.5 h-3.5 text-[#152438]" />
                  <span>{isEn ? 'Full Monograph' : 'Tam Monograf'}</span>
                  <ExternalLink className="w-3 h-3" />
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

            {/* Active Organ Module Details: 4-Group Responsive 2-Column Workspace or Verified Unavailable Notice */}
            {!activeOrganProfile.hasVerifiedData ? (
              <div className="rounded-xl bg-[#F4F5F7] border border-[#D5DEE7] p-5 space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-[#52677F] shrink-0 mt-0.5" />
                  <div className="space-y-1.5">
                    <p className="text-sm font-medium text-[#0F1C2E]">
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {structuredOrganGroups.map((grp) => {
                  const populatedFields = grp.fields
                    .map((f) => ({ ...f, value: readFieldText(activeOrganProfile, f.key) }))
                    .filter((f): f is { key: string; label: string; value: string } =>
                      Boolean(f.value)
                    );
                  if (populatedFields.length === 0) return null;
                  return (
                    <section
                      key={grp.num}
                      className="rounded-xl bg-[#F4F5F7]/70 border border-[#D5DEE7] p-4 space-y-3"
                    >
                      <div className="flex items-center gap-2 border-b border-[#D5DEE7] pb-2">
                        <span className="font-mono text-[11px] font-semibold text-[#52677F]">
                          {grp.num}
                        </span>
                        <h3 className="font-serif font-semibold text-sm text-[#0F1C2E]">
                          {grp.title}
                        </h3>
                      </div>

                      <dl className="space-y-2.5">
                        {populatedFields.map((field) => (
                          <div key={field.key} className="space-y-0.5">
                            <dt className="text-[11px] font-semibold text-[#52677F]">
                              {field.label}
                            </dt>
                            <dd className="text-xs sm:text-[13px] text-[#0F1C2E] leading-relaxed">
                              {field.value}
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </section>
                  );
                })}
              </div>
            )}

            {/* Compact Source Attribution Metadata */}
            {activeSourceMetadata.length > 0 && (
              <div className="rounded-xl bg-[#F4F5F7] border border-[#D5DEE7] px-4 py-3 space-y-1.5">
                <div className="font-mono text-[10px] uppercase tracking-wider text-[#52677F]">
                  {isEn ? 'Source Attribution' : 'Kaynak Atfı'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeSourceMetadata.map((src) => (
                    <span
                      key={src.title}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-[#D5DEE7] text-[11px] font-mono text-[#0F1C2E]"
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

            {/* Organ-Specific Scientific Guardrails */}
            {activeTab === 'renal' && (
              <div className="rounded-xl bg-[#F4F5F7] border border-[#D5DEE7] px-4 py-3 text-xs text-[#52677F] flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-[#724e10] shrink-0 mt-0.5" />
                <span>
                  {isEn
                    ? 'Unit distinction: Cockcroft-Gault CrCl (mL/min) and indexed eGFR (mL/min/1.73 m²) are NOT automatically interchangeable. Follow the specific metric cited by each drug’s prescribing label.'
                    : 'Birim ayrımı: Cockcroft-Gault CrCl (mL/dk) ile vücut yüzey alanına göre normalize eGFR (mL/dk/1.73 m²) otomatik olarak birbirinin yerine kullanılmaz; ilaç KÜB/FDA etiketindeki ölçüte göre değerlendirilir.'}
                </span>
              </div>
            )}

            {activeTab === 'hepatic' && (
              <div className="rounded-xl bg-[#F4F5F7] border border-[#D5DEE7] px-4 py-3 text-xs text-[#52677F] flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-[#724e10] shrink-0 mt-0.5" />
                <span>
                  {isEn
                    ? 'Pharmacokinetic guardrail: Hepatic CYP450 substrate pathways alone never justify inferring unverified Child-Pugh dosing rules.'
                    : 'Farmakokinetik uyarı: Yalnızca CYP450 metabolizma yolağına bakılarak doğrulanmamış Child-Pugh veya karaciğer doz kuralı çıkarımı yapılmaz.'}
                </span>
              </div>
            )}

            {activeTab === 'cardiac' && (
              <div className="rounded-xl bg-[#F4F5F7] border border-[#D5DEE7] px-4 py-3 text-xs text-[#52677F] flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-[#724e10] shrink-0 mt-0.5" />
                <span>
                  {isEn
                    ? 'Cardiac guardrail: QTc risk and CredibleMeds classes are displayed strictly where documented in verified repository tables; no synthetic risk score is generated.'
                    : 'Kardiyak uyarı: QTc riski ve CredibleMeds sınıflandırmaları yalnızca doğrulanmış platform tablolarında yer aldığında gösterilir; yapay risk skoru üretilmez.'}
                </span>
              </div>
            )}
          </section>

          {/* Expandable Point-of-Care Calculators (Renal -> CrCl; Cardiac -> QTc) */}
          {activeTab === 'renal' && (
            <section className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Calculator className="w-4 h-4 text-[#152438]" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F1C2E]">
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
                    className="min-h-[34px] px-3 py-1 rounded-lg border border-[#D5DEE7] hover:bg-[#F4F5F7] text-xs font-medium text-[#52677F] hover:text-[#0F1C2E] cursor-pointer"
                  >
                    {isEn ? 'Full Suite →' : 'Tam Araç →'}
                  </button>
                </div>
              </div>

              {showCrclTool && (
                <div className="space-y-3 pt-3 border-t border-[#D5DEE7]">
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
                        className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F4F5F7] text-sm text-[#0F1C2E]"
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
                        className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F4F5F7] text-sm text-[#0F1C2E]"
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
                        className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F4F5F7] text-sm text-[#0F1C2E]"
                      />
                    </label>
                    <label className="space-y-1 text-xs">
                      <span className="text-[#52677F] font-medium block">
                        {isEn ? 'Sex' : 'Cinsiyet'}
                      </span>
                      <select
                        value={cgSex}
                        onChange={(e) => setCgSex(e.target.value as 'male' | 'female')}
                        className="w-full min-h-[38px] px-2 rounded-lg border border-[#D5DEE7] bg-[#F4F5F7] text-sm text-[#0F1C2E]"
                      >
                        <option value="male">{isEn ? 'Male' : 'Erkek'}</option>
                        <option value="female">{isEn ? 'Female (×0.85)' : 'Kadın (×0.85)'}</option>
                      </select>
                    </label>
                    <div className="col-span-2 sm:col-span-1 rounded-xl bg-[#152438] text-white px-3 py-2 text-center">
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
                    <div className="rounded-xl bg-[#F4F5F7] border border-[#D5DEE7] px-3.5 py-2.5 text-xs text-[#0F1C2E] space-y-1">
                      <div className="font-semibold">{crclResult.interpretation}</div>
                      <div className="text-[11px] text-[#52677F]">{crclResult.limitationsNote}</div>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}

          {activeTab === 'cardiac' && (
            <section className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <Activity className="w-4 h-4 text-[#152438]" />
                  <div>
                    <h3 className="text-sm font-semibold text-[#0F1C2E]">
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
                    className="min-h-[34px] px-3 py-1 rounded-lg border border-[#D5DEE7] hover:bg-[#F4F5F7] text-xs font-medium text-[#52677F] hover:text-[#0F1C2E] cursor-pointer"
                  >
                    {isEn ? 'Full Suite →' : 'Tam Araç →'}
                  </button>
                </div>
              </div>

              {showQtcTool && (
                <div className="space-y-3 pt-3 border-t border-[#D5DEE7]">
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
                        className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F4F5F7] text-sm text-[#0F1C2E]"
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
                        className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F4F5F7] text-sm text-[#0F1C2E]"
                      />
                    </label>
                    <label className="space-y-1 text-xs">
                      <span className="text-[#52677F] font-medium block">
                        {isEn ? 'Sex Reference' : 'Cinsiyet Eşiği'}
                      </span>
                      <select
                        value={qtcSex}
                        onChange={(e) => setQtcSex(e.target.value as 'male' | 'female')}
                        className="w-full min-h-[38px] px-2 rounded-lg border border-[#D5DEE7] bg-[#F4F5F7] text-sm text-[#0F1C2E]"
                      >
                        <option value="male">{isEn ? 'Male (<430–450 ms)' : 'Erkek (<430–450 ms)'}</option>
                        <option value="female">{isEn ? 'Female (<450–470 ms)' : 'Kadın (<450–470 ms)'}</option>
                      </select>
                    </label>
                  </div>

                  {qtcResult?.valid && (
                    <div className="space-y-2.5">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                        <div className="rounded-xl bg-[#152438] text-white p-2.5">
                          <div className="text-[10px] font-mono uppercase text-[#AABDD1]">Fridericia</div>
                          <div className="text-base font-mono font-semibold tabular-nums">
                            {qtcResult.fridericia} ms
                          </div>
                        </div>
                        <div className="rounded-xl bg-[#F4F5F7] border border-[#D5DEE7] p-2.5">
                          <div className="text-[10px] font-mono uppercase text-[#52677F]">Bazett</div>
                          <div className="text-base font-mono font-semibold text-[#0F1C2E] tabular-nums">
                            {qtcResult.bazett} ms
                          </div>
                        </div>
                        <div className="rounded-xl bg-[#F4F5F7] border border-[#D5DEE7] p-2.5">
                          <div className="text-[10px] font-mono uppercase text-[#52677F]">Framingham</div>
                          <div className="text-base font-mono font-semibold text-[#0F1C2E] tabular-nums">
                            {qtcResult.framingham} ms
                          </div>
                        </div>
                        <div className="rounded-xl bg-[#F4F5F7] border border-[#D5DEE7] p-2.5">
                          <div className="text-[10px] font-mono uppercase text-[#52677F]">Hodges</div>
                          <div className="text-base font-mono font-semibold text-[#0F1C2E] tabular-nums">
                            {qtcResult.hodges} ms
                          </div>
                        </div>
                      </div>
                      {qtcResult.riskTier !== 'unknown' && (
                        <div className="rounded-xl bg-[#F4F5F7] border border-[#D5DEE7] px-3.5 py-2 text-[11px] text-[#52677F]">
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
        </div>

        {/* Right Sidebar (4 cols): Organ Profile Status & Connected Evidence Hub */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Cross-Organ Status Matrix */}
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#52677F]">
              {isEn ? 'MEDICATION ORGAN PROFILES' : 'İLACIN ORGAN PROFİLLERİ'}
            </div>
            <div className="space-y-2">
              {organCards.map((card) => {
                const status = getMedicationOrganStatus(selectedMedication.id, card.id);
                const hasData =
                  status === 'primary_source_verified' || status === 'organ_info_available';
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleSelectOrgan(card.id)}
                    className={`w-full px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 text-xs transition-colors duration-150 cursor-pointer ${
                      activeTab === card.id
                        ? 'bg-[#E9EEF3] border-[#152438] text-[#0F1C2E] font-semibold'
                        : 'bg-[#F4F5F7] border-[#D5DEE7] text-[#52677F] hover:text-[#0F1C2E]'
                    }`}
                  >
                    <span className="font-mono text-[11px]">{card.title}</span>
                    <span className="font-mono text-[11px]">
                      {hasData
                        ? isEn
                          ? 'Available'
                          : 'Mevcut'
                        : isEn
                        ? 'Unverified'
                        : 'Doğrulanmadı'}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-[#52677F] leading-relaxed">
              {selectedSummary.hasAnyOrganData
                ? isEn
                  ? 'Showing only attributes verified against repository protocols and official monograph records.'
                  : 'Yalnızca platform protokolleri ve monograflarda doğrulanmış alanlar gösterilir.'
                : isEn
                ? 'No organ-specific dosing profile has been verified for this agent yet.'
                : 'Bu ajan için doğrulanmış organ odaklı reçeteleme profili henüz eklenmemiştir.'}
            </p>
          </div>

          {/* Connected Evidence Hub Links */}
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#52677F]">
                {isEn ? 'CONNECTED EVIDENCE HUB' : 'BAĞLANTILI KANIT MERKEZİ'}
              </div>
              <button
                type="button"
                onClick={() => onOpenEvidenceHub('guidelines')}
                className="text-[11px] font-semibold text-[#152438] hover:underline cursor-pointer"
              >
                {isEn ? 'Open Hub →' : 'Merkezi Aç →'}
              </button>
            </div>

            {sharedEvidence.regulatoryUpdates.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-[#8c2d29]">
                  {isEn ? 'Regulatory Decisions' : 'Düzenleyici Kararlar'}
                </div>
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
            )}

            {sharedEvidence.guidelines.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-[#0F1C2E]">
                  {isEn ? 'Treatment Guidelines' : 'Tedavi Kılavuzları'}
                </div>
                {sharedEvidence.guidelines.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => onOpenEvidenceHub('guidelines', g.id)}
                    className="w-full text-left px-3 py-2 rounded-xl bg-[#F4F5F7] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs text-[#0F1C2E] flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <span className="truncate">{g.title}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#52677F] shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {sharedEvidence.studies.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-[#0F1C2E]">
                  {isEn ? 'Research Library' : 'Araştırma Kütüphanesi'}
                </div>
                {sharedEvidence.studies.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => onOpenEvidenceHub('research_library', s.id)}
                    className="w-full text-left px-3 py-2 rounded-xl bg-[#F4F5F7] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs text-[#0F1C2E] space-y-0.5 cursor-pointer"
                  >
                    <div className="font-medium line-clamp-2">{s.title}</div>
                    <div className="text-[10px] font-mono text-[#52677F]">
                      {s.journalOrAuthority} · {s.year}
                    </div>
                  </button>
                ))}
              </div>
            )}

            {sharedEvidence.interactionsCount > 0 && (
              <button
                type="button"
                onClick={() => onOpenClinicalTool('interactions')}
                className="w-full px-3 py-2.5 rounded-xl bg-[#E9EEF3] hover:bg-[#D5DEE7] text-xs font-semibold text-[#152438] flex items-center justify-between cursor-pointer"
              >
                <span>
                  {isEn
                    ? `View ${sharedEvidence.interactionsCount} Verified Interaction Pairs`
                    : `${sharedEvidence.interactionsCount} Doğrulanmış Etkileşimi Aç`}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
