import React, { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  ChevronRight,
  Columns3,
  Droplets,
  ExternalLink,
  FlaskConical,
  HeartPulse,
  Info,
  Pill,
  Plus,
  Search,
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
  PrescribingOrganTab,
  RenalOrganData,
  SafetyFilterId,
  UNVERIFIED_ORGAN_NOTICE,
  getMedicationSafetySummary,
  getOrganPrescribingProfile,
  getSharedEvidenceForMedication,
  searchPrescribingMedications
} from '../data/prescribingEvidenceAdapter';
import { calculateQtcMetrics } from '../utils/qtcCalculator';
import { getRoutePath } from '../utils/seoConfig';
import type { EvidenceHubModuleId } from './EvidenceHubView';

interface PrescribingAssistantViewProps {
  initialMedicationId?: string;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClinicalTool: (toolId: string) => void;
  onOpenEvidenceHub: (module?: EvidenceHubModuleId, targetId?: string) => void;
}

export const PrescribingAssistantView: React.FC<PrescribingAssistantViewProps> = ({
  initialMedicationId,
  onNavigatePortal,
  onOpenClinicalTool,
  onOpenEvidenceHub
}) => {
  const { lang, isEn } = useLanguage();

  const [selectedMedId, setSelectedMedId] = useState<string>(() => {
    if (initialMedicationId && MEDICATIONS_DATA.some((m) => m.id === initialMedicationId)) {
      return initialMedicationId;
    }
    return 'lithium';
  });
  const [activeTab, setActiveTab] = useState<PrescribingOrganTab>('renal');
  const [searchQuery, setSearchQuery] = useState('');
  const [safetyFilter, setSafetyFilter] = useState<SafetyFilterId>('all');
  const [isSearchDropdownOpen, setIsSearchDropdownOpen] = useState(false);

  // Phase 02C Compare state (2-3 medications; not a 4th primary tab)
  const [compareMode, setCompareMode] = useState(false);
  const [compareIds, setCompareIds] = useState<string[]>(['lithium', 'valproate']);

  // Embedded Cockcroft-Gault CrCl state
  const [showCrclTool, setShowCrclTool] = useState(false);
  const [cgAge, setCgAge] = useState('64');
  const [cgWeight, setCgWeight] = useState('70');
  const [cgScr, setCgScr] = useState('1.2');
  const [cgSex, setCgSex] = useState<'male' | 'female'>('male');

  // Embedded QTc calculator state
  const [showQtcTool, setShowQtcTool] = useState(false);
  const [qtMsRaw, setQtMsRaw] = useState('420');
  const [hrBpmRaw, setHrBpmRaw] = useState('76');
  const [qtcSex, setQtcSex] = useState<'male' | 'female'>('male');

  useEffect(() => {
    if (initialMedicationId && MEDICATIONS_DATA.some((m) => m.id === initialMedicationId)) {
      setSelectedMedId(initialMedicationId);
    }
  }, [initialMedicationId]);

  const pick = (val: BilingualString | undefined, language: AppLanguage): string | undefined => {
    if (!val) return undefined;
    return language === 'en' ? val.en : val.tr;
  };

  const getMedName = (med: Medication): string => {
    return isEn ? ENGLISH_GENERIC_MED_NAMES[med.id] || med.genericName : med.genericName;
  };

  const getMedClass = (med: Medication): string => {
    return isEn ? ENGLISH_DRUG_CLASS[med.drugClass] || med.drugClass : med.drugClass;
  };

  const filteredMedications = useMemo(
    () => searchPrescribingMedications(searchQuery, safetyFilter, activeTab),
    [searchQuery, safetyFilter, activeTab]
  );

  const selectedMedication = useMemo(
    () => MEDICATIONS_DATA.find((m) => m.id === selectedMedId) || MEDICATIONS_DATA[0],
    [selectedMedId]
  );

  const selectedSummary = useMemo(
    () => getMedicationSafetySummary(selectedMedication.id),
    [selectedMedication.id]
  );

  const sharedEvidence = useMemo(
    () => getSharedEvidenceForMedication(selectedMedication.id, lang),
    [selectedMedication.id, lang]
  );

  const activeOrganProfile = useMemo(
    () => getOrganPrescribingProfile(selectedMedication.id, activeTab),
    [selectedMedication.id, activeTab]
  );

  const crclResult = useMemo(() => {
    const age = Number(cgAge);
    const weight = Number(cgWeight);
    const scr = Number(cgScr);
    if (
      !Number.isFinite(age) ||
      !Number.isFinite(weight) ||
      !Number.isFinite(scr) ||
      age < 18 ||
      age > 120 ||
      weight < 25 ||
      weight > 280 ||
      scr < 0.2 ||
      scr > 15
    ) {
      return null;
    }
    return Math.round((((140 - age) * weight) / (72 * scr)) * (cgSex === 'female' ? 0.85 : 1));
  }, [cgAge, cgWeight, cgScr, cgSex]);

  const qtcResult = useMemo(() => {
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
  };

  const handleToggleCompareDrug = (medId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(medId)) {
        return prev.filter((id) => id !== medId);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), medId];
      }
      return [...prev, medId];
    });
  };

  const compareMedications = useMemo(
    () =>
      compareIds
        .map((id) => MEDICATIONS_DATA.find((m) => m.id === id))
        .filter((m): m is Medication => Boolean(m)),
    [compareIds]
  );

  const filterChips: { id: SafetyFilterId; label: string }[] = useMemo(
    () => [
      { id: 'all', label: isEn ? 'All medications' : 'Tüm ilaçlar' },
      {
        id: 'dose_adjustment',
        label: isEn ? 'Dose adjustment information' : 'Doz ayarı bilgisi'
      },
      {
        id: 'enhanced_monitoring',
        label: isEn ? 'Enhanced monitoring' : 'Yakın izlem gereksinimi'
      },
      {
        id: 'contraindicated_restricted',
        label: isEn
          ? 'Documented contraindications or restrictions'
          : 'Kontrendikasyon veya kısıtlama'
      },
      {
        id: 'organ_data_available',
        label: isEn ? 'Organ-specific data available' : 'Organ verisi mevcut'
      }
    ],
    [isEn]
  );

  const organTabs: { id: PrescribingOrganTab; label: string; icon: React.ReactNode }[] = [
    {
      id: 'renal',
      label: isEn ? 'Renal — Böbrek' : 'Böbrek — Renal',
      icon: <Droplets className="w-4 h-4 shrink-0" />
    },
    {
      id: 'hepatic',
      label: isEn ? 'Hepatic — Karaciğer' : 'Karaciğer — Hepatic',
      icon: <FlaskConical className="w-4 h-4 shrink-0" />
    },
    {
      id: 'cardiac',
      label: isEn ? 'Cardiac — Kalp' : 'Kalp — Cardiac',
      icon: <HeartPulse className="w-4 h-4 shrink-0" />
    }
  ];

  // Attribute rows rendered per organ tab (both in single monograph view and compare table)
  const organAttributeRows = useMemo(() => {
    if (activeTab === 'renal') {
      return [
        {
          key: 'renalElimination',
          label: isEn ? 'Renal elimination' : 'Renal eliminasyon'
        },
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
        {
          key: 'nephrotoxicity',
          label: isEn ? 'Nephrotoxicity' : 'Nefrotoksisite'
        },
        {
          key: 'tdm',
          label: isEn ? 'Therapeutic drug monitoring' : 'Terapötik ilaç izlemi (TDM)'
        },
        {
          key: 'labMonitoring',
          label: isEn ? 'Laboratory monitoring' : 'Laboratuvar izlemi'
        },
        {
          key: 'relevantInteractions',
          label: isEn ? 'Relevant interactions' : 'İlgili renal etkileşimler'
        },
        {
          key: 'clinicalReferences',
          label: isEn ? 'Clinical references' : 'Klinik kaynaklar'
        }
      ];
    }
    if (activeTab === 'hepatic') {
      return [
        {
          key: 'hepaticMetabolism',
          label: isEn ? 'Hepatic metabolism' : 'Hepatik metabolizma'
        },
        {
          key: 'cypPathways',
          label: isEn ? 'CYP pathways' : 'CYP yolakları'
        },
        {
          key: 'activeMetabolites',
          label: isEn ? 'Active metabolites' : 'Aktif metabolitler'
        },
        {
          key: 'childPughConsiderations',
          label: isEn ? 'Child-Pugh considerations' : 'Child-Pugh değerlendirmesi'
        },
        {
          key: 'hepaticDoseRestrictions',
          label: isEn ? 'Hepatic dose restrictions' : 'Hepatik doz kısıtlamaları'
        },
        {
          key: 'hepatotoxicity',
          label: isEn ? 'Hepatotoxicity' : 'Hepatotoksisite'
        },
        {
          key: 'encephalopathyAndSedation',
          label: isEn ? 'Encephalopathy and sedation' : 'Ensefalopati ve sedasyon'
        },
        {
          key: 'liverFunctionMonitoring',
          label: isEn ? 'Liver function monitoring' : 'Karaciğer fonksiyon izlemi'
        },
        {
          key: 'contraindications',
          label: isEn ? 'Contraindications' : 'Kontrendikasyonlar'
        },
        {
          key: 'clinicalReferences',
          label: isEn ? 'Clinical references' : 'Klinik kaynaklar'
        }
      ];
    }
    return [
      {
        key: 'qtcProlongation',
        label: isEn ? 'QTc prolongation' : 'QTc uzaması'
      },
      {
        key: 'tdpRisk',
        label: isEn ? 'Torsades de Pointes risk' : 'Torsades de Pointes riski'
      },
      {
        key: 'prQrsConductionEffects',
        label: isEn ? 'PR / QRS conduction effects' : 'PR / QRS iletim etkileri'
      },
      {
        key: 'heartRateEffects',
        label: isEn ? 'Heart rate effects' : 'Kalp hızı etkileri'
      },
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
      {
        key: 'cardiacInteractions',
        label: isEn ? 'Cardiac interactions' : 'Kardiyak etkileşimler'
      },
      {
        key: 'ecgAndElectrolyteMonitoring',
        label: isEn ? 'ECG and electrolyte monitoring' : 'EKG ve elektrolit izlemi'
      },
      {
        key: 'clinicalReferences',
        label: isEn ? 'Clinical references' : 'Klinik kaynaklar'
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

  const renderSafetyBadges = (medId: string) => {
    const s = getMedicationSafetySummary(medId);
    if (!s.hasAnyOrganData) {
      return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#F7F8F6] text-[#52677F] border border-[#D5DEE7]">
          {isEn ? 'Organ data unverified' : 'Organ verisi doğrulanmadı'}
        </span>
      );
    }

    return (
      <div className="flex flex-wrap items-center gap-1.5">
        {s.doseAdjustment && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7]">
            {isEn ? 'Dose adjustment info' : 'Doz ayarı bilgisi'}
          </span>
        )}
        {s.enhancedMonitoring && (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-[#f6ecd6] text-[#724e10] border border-[#e6d19e]">
            {isEn ? 'Enhanced monitoring' : 'Yakın izlem'}
          </span>
        )}
        {s.contraindicatedOrRestricted && (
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

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-10 space-y-5">
      {/* Breadcrumb & Interconnected Workspace Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[#D5DEE7] pb-3.5">
        <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#52677F]">
          <button
            type="button"
            onClick={() => onNavigatePortal('home')}
            className="inline-flex items-center gap-1 hover:text-[#0F1C2E] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isEn ? 'Home' : 'Ana Sayfa'}</span>
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#7893AD]" />
          <button
            type="button"
            onClick={() => onNavigatePortal('professional', undefined)}
            className="hover:text-[#0F1C2E] transition-colors cursor-pointer"
          >
            {isEn ? 'Clinical Workspace' : 'Klinik Çalışma Alanı'}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#7893AD]" />
          <span className="font-semibold text-[#0F1C2E]">
            {isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigatePortal('professional', 'tables')}
            className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs font-medium text-[#1B2A41] transition-colors cursor-pointer"
          >
            <Stethoscope className="w-3.5 h-3.5" />
            <span>{isEn ? 'Clinical Tools' : 'Klinik Araçlar'}</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenEvidenceHub('guidelines')}
            className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#1B2A41] hover:bg-[#0F1C2E] text-xs font-medium text-white transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#7893AD]" />
            <span>{isEn ? 'Evidence Hub' : 'Kanıt Merkezi'}</span>
          </button>
        </div>
      </div>

      {/* Header */}
      <section className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-7 space-y-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D5DEE7] pb-4">
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#52677F]">
              {isEn ? 'CLINICAL WORKSPACE · MEDICATION SAFETY' : 'KLİNİK ÇALIŞMA ALANI · İLAÇ GÜVENLİĞİ'}
            </div>
            <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E] tracking-tight">
              {isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı'}
            </h1>
            <p className="text-xs sm:text-sm font-mono text-[#52677F]">
              Psychopharmacology · Organ Function · Medication Safety
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#52677F] tabular-nums">
            <span>
              <strong className="text-[#0F1C2E]">{MEDICATIONS_DATA.length}</strong>{' '}
              {isEn ? 'monographs searchable' : 'monograf aranabilir'}
            </span>
            <span className="text-[#D5DEE7]">·</span>
            <span>
              <strong className="text-[#0F1C2E]">{filteredMedications.length}</strong>{' '}
              {isEn ? 'matching filter' : 'filtre sonucu'}
            </span>
          </div>
        </div>

        {/* Universal Medication Search + Compact Compare Toggle (Phase 02B + 02C) */}
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <div className="relative flex-1 min-w-0">
              <Search className="w-4 h-4 text-[#52677F] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setIsSearchDropdownOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchDropdownOpen(true);
                }}
                placeholder={
                  isEn
                    ? 'Search generic name, Turkish brand, or drug class (e.g., Lithium, Depakin, SSRI)...'
                    : 'Etken madde, ticari ad veya ilaç sınıfı ara (örn. Lityum, Depakin, SSRI)...'
                }
                aria-label={isEn ? 'Universal medication search' : 'Evrensel ilaç araması'}
                className="w-full min-h-[44px] pl-10 pr-10 bg-[#F7F8F6] border border-[#D5DEE7] focus:border-[#1B2A41] focus:bg-white rounded-xl text-sm text-[#0F1C2E] placeholder:text-[#52677F] outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={isEn ? 'Clear search' : 'Aramayı temizle'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#52677F] hover:text-[#0F1C2E] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              {/* Search Quick Results Popover */}
              {isSearchDropdownOpen && (
                <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-[#D5DEE7] rounded-xl shadow-lg z-30 max-h-72 overflow-y-auto divide-y divide-[#E9EEF3]">
                  <div className="px-3.5 py-2 bg-[#F7F8F6] flex items-center justify-between text-[11px] font-mono text-[#52677F]">
                    <span>
                      {filteredMedications.length}{' '}
                      {isEn ? 'medications matched' : 'ilaç eşleşti'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsSearchDropdownOpen(false)}
                      className="text-[#1B2A41] font-semibold hover:underline cursor-pointer"
                    >
                      {isEn ? 'Close' : 'Kapat'}
                    </button>
                  </div>
                  {filteredMedications.length === 0 ? (
                    <div className="px-4 py-4 text-xs text-[#52677F]">
                      {isEn
                        ? 'No medications match this search and safety filter combination.'
                        : 'Bu arama ve güvenlik filtresi bileşimiyle eşleşen ilaç bulunamadı.'}
                    </div>
                  ) : (
                    filteredMedications.slice(0, 30).map((med) => {
                      const isSelected = med.id === selectedMedication.id;
                      const inCompare = compareIds.includes(med.id);
                      return (
                        <div
                          key={med.id}
                          className={`px-3.5 py-2.5 flex items-center justify-between gap-2 hover:bg-[#F7F8F6] ${
                            isSelected ? 'bg-[#E9EEF3]/70' : ''
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => handleSelectMedication(med.id)}
                            className="flex-1 min-w-0 text-left cursor-pointer"
                          >
                            <div className="text-sm font-medium text-[#0F1C2E] truncate">
                              {getMedName(med)}
                            </div>
                            <div className="text-[11px] text-[#52677F] truncate">
                              {getMedClass(med)} · {med.brandNamesTR.slice(0, 3).join(', ')}
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => handleToggleCompareDrug(med.id)}
                            className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-medium border cursor-pointer transition-colors ${
                              inCompare
                                ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                                : 'bg-white text-[#1B2A41] border-[#D5DEE7] hover:bg-[#E9EEF3]'
                            }`}
                          >
                            {inCompare
                              ? isEn
                                ? 'In Compare'
                                : 'Karşılaştırmada'
                              : isEn
                              ? '+ Compare'
                              : '+ Karşılaştır'}
                          </button>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            {/* Compact Compare Control beside Search (Phase 02C) */}
            <button
              type="button"
              onClick={() => setCompareMode((prev) => !prev)}
              aria-pressed={compareMode}
              className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                compareMode
                  ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                  : 'bg-[#E9EEF3] hover:bg-[#D5DEE7]/70 text-[#0F1C2E] border-[#D5DEE7]'
              }`}
            >
              <Columns3 className="w-4 h-4" />
              <span>
                {isEn
                  ? `Compare (${compareMedications.length}/3)`
                  : `Karşılaştır (${compareMedications.length}/3)`}
              </span>
            </button>
          </div>

          {/* Clinical Safety Filters (Phase 02C) */}
          <div className="flex flex-wrap items-center gap-1.5">
            {filterChips.map((chip) => {
              const active = safetyFilter === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => {
                    setSafetyFilter(chip.id);
                    const nextList = searchPrescribingMedications(searchQuery, chip.id, activeTab);
                    if (
                      nextList.length > 0 &&
                      !nextList.some((m) => m.id === selectedMedication.id)
                    ) {
                      setSelectedMedId(nextList[0].id);
                    }
                  }}
                  className={`min-h-[32px] px-3 py-1 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-[#F7F8F6] text-[#52677F] border-[#D5DEE7] hover:text-[#0F1C2E] hover:bg-[#E9EEF3]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {/* Quick Horizontal Medication Strip matching active search + filter */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {filteredMedications.slice(0, 18).map((med) => {
              const active = med.id === selectedMedication.id;
              return (
                <button
                  key={med.id}
                  type="button"
                  onClick={() => handleSelectMedication(med.id)}
                  className={`min-h-[34px] px-3 py-1 rounded-lg text-xs whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                      : 'bg-white text-[#0F1C2E] border-[#D5DEE7] hover:bg-[#E9EEF3]'
                  }`}
                >
                  {getMedName(med)}
                </button>
              );
            })}
            {filteredMedications.length > 18 && (
              <button
                type="button"
                onClick={() => setIsSearchDropdownOpen(true)}
                className="min-h-[34px] px-3 py-1 rounded-lg text-xs font-mono text-[#52677F] bg-[#F7F8F6] border border-[#D5DEE7] whitespace-nowrap shrink-0 cursor-pointer hover:text-[#0F1C2E]"
              >
                +{filteredMedications.length - 18} {isEn ? 'more' : 'diğer'}
              </button>
            )}
          </div>
        </div>

        {/* Exactly THREE Equally Sized Primary Tabs (Renal — Böbrek | Hepatic — Karaciğer | Cardiac — Kalp) */}
        <div
          role="tablist"
          aria-label={isEn ? 'Organ Function Modules' : 'Organ Fonksiyon Modülleri'}
          className="grid grid-cols-3 gap-2 pt-1"
        >
          {organTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[46px] px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                    : 'bg-[#E9EEF3] text-[#0F1C2E] border-[#D5DEE7] hover:bg-[#D5DEE7]/60'
                }`}
              >
                {tab.icon}
                <span className="truncate">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* PHASE 02C: DRUG COMPARE WORKSPACE (2–3 Medications across Active Organ Tab) */}
      {compareMode && (
        <section className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#D5DEE7] pb-3.5">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#52677F]">
                {isEn
                  ? `SIDE-BY-SIDE ORGAN COMPARISON · ${activeTab.toUpperCase()}`
                  : `YAN YANA ORGAN KARŞILAŞTIRMASI · ${
                      activeTab === 'renal'
                        ? 'BÖBREK'
                        : activeTab === 'hepatic'
                        ? 'KARACİĞER'
                        : 'KALP'
                    }`}
              </div>
              <h2 className="font-serif font-semibold text-xl text-[#0F1C2E]">
                {isEn
                  ? 'Medication Organ Safety Comparison'
                  : 'İlaç Organ Güvenliği Karşılaştırması'}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!compareIds.includes(selectedMedication.id) && compareMedications.length < 3 && (
                <button
                  type="button"
                  onClick={() => handleToggleCompareDrug(selectedMedication.id)}
                  className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#E9EEF3] hover:bg-[#D5DEE7] text-[#1B2A41] text-xs font-semibold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>
                    {isEn
                      ? `Add ${getMedName(selectedMedication)}`
                      : `${getMedName(selectedMedication)} Ekle`}
                  </span>
                </button>
              )}
              {compareMedications.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCompareIds([])}
                  className="min-h-[34px] inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-[#52677F] hover:text-[#0F1C2E] text-xs font-medium cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>{isEn ? 'Clear All' : 'Temizle'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setCompareMode(false)}
                className="min-h-[34px] px-3 py-1 rounded-lg border border-[#D5DEE7] text-xs font-medium text-[#0F1C2E] hover:bg-[#F7F8F6] cursor-pointer"
              >
                {isEn ? 'Close Compare' : 'Karşılaştırmayı Kapat'}
              </button>
            </div>
          </div>

          <div className="rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] px-4 py-2.5 text-xs text-[#52677F]">
            {isEn
              ? 'Select 2 or 3 medications from search or quick chips. Cells show verified repository facts only; unverified fields display "Not verified". This comparison never ranks agents or selects a preferred drug.'
              : 'Arama veya hızlı listeden 2 ya da 3 ilaç seçebilirsiniz. Hücreler yalnızca doğrulanmış verileri gösterir; doğrulanmamış alanlar "Doğrulanmadı" olarak işaretlenir. Otomatik sıralama veya ilaç önerisi yapılmaz.'}
          </div>

          {compareMedications.length < 2 ? (
            <div className="rounded-xl border border-dashed border-[#D5DEE7] bg-[#F7F8F6] p-6 text-center space-y-2">
              <p className="text-sm font-medium text-[#0F1C2E]">
                {isEn
                  ? 'Select at least 2 medications (up to 3) to compare.'
                  : 'Karşılaştırma için en az 2 ilaç (en fazla 3) seçin.'}
              </p>
              <p className="text-xs text-[#52677F]">
                {isEn
                  ? 'Use "+ Compare" inside the medication search bar or click "Add" above.'
                  : 'İlaç arama kutusundaki "+ Karşılaştır" düğmesini veya yukarıdaki "Ekle" butonunu kullanın.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto border border-[#D5DEE7] rounded-xl">
              <table className="w-full min-w-[680px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#1B2A41] text-white">
                    <th className="sticky left-0 z-20 bg-[#1B2A41] px-4 py-3 text-xs font-mono uppercase tracking-wider w-52 border-r border-[#52677F]/40">
                      {isEn ? 'Clinical Attribute' : 'Klinik Özellik'}
                    </th>
                    {compareMedications.map((med) => (
                      <th
                        key={med.id}
                        className="px-4 py-3 text-xs font-semibold align-top min-w-[220px] border-r last:border-r-0 border-[#52677F]/40"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="font-serif text-sm font-semibold text-white">
                              {getMedName(med)}
                            </div>
                            <div className="text-[11px] font-normal text-[#AABDD1] mt-0.5">
                              {getMedClass(med)}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleToggleCompareDrug(med.id)}
                            aria-label={isEn ? `Remove ${getMedName(med)}` : `${getMedName(med)} kaldır`}
                            className="p-1 rounded hover:bg-white/10 text-[#AABDD1] hover:text-white cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5DEE7] text-xs">
                  <tr className="bg-[#F7F8F6]">
                    <td className="sticky left-0 z-10 bg-[#F7F8F6] px-4 py-2.5 font-semibold text-[#0F1C2E] border-r border-[#D5DEE7]">
                      {isEn ? 'Safety Flags' : 'Güvenlik Durumu'}
                    </td>
                    {compareMedications.map((med) => (
                      <td
                        key={med.id}
                        className="px-4 py-2.5 border-r last:border-r-0 border-[#D5DEE7]"
                      >
                        {renderSafetyBadges(med.id)}
                      </td>
                    ))}
                  </tr>

                  {organAttributeRows.map((row) => (
                    <tr key={row.key} className="bg-white hover:bg-[#F7F8F6]/70">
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

      {/* SELECTED MEDICATION HEADER + ORGAN DETAIL + INLINE CALCULATORS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left/Main Column (8 cols): Active Organ Panel */}
        <div className="lg:col-span-8 space-y-5">
          {/* Medication Identity Card */}
          <section className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#52677F]">
                  <span>{getMedClass(selectedMedication)}</span>
                  <span>·</span>
                  <span>
                    {selectedMedication.brandNamesTR.slice(0, 4).join(', ')}
                  </span>
                </div>
                <h2 className="font-serif font-semibold text-2xl sm:text-[26px] text-[#0F1C2E] leading-tight">
                  {getMedName(selectedMedication)}
                </h2>
                <div className="pt-1">{renderSafetyBadges(selectedMedication.id)}</div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    handleToggleCompareDrug(selectedMedication.id);
                    if (!compareMode && !compareIds.includes(selectedMedication.id)) {
                      setCompareMode(true);
                    }
                  }}
                  className={`min-h-[38px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                    compareIds.includes(selectedMedication.id)
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-[#F7F8F6] hover:bg-[#E9EEF3] text-[#1B2A41] border-[#D5DEE7]'
                  }`}
                >
                  <Columns3 className="w-3.5 h-3.5" />
                  <span>
                    {compareIds.includes(selectedMedication.id)
                      ? isEn
                        ? 'Selected in Compare'
                        : 'Karşılaştırmada Seçili'
                      : isEn
                      ? '+ Add to Compare'
                      : '+ Karşılaştırmaya Ekle'}
                  </span>
                </button>

                <a
                  href={fullMonographHref}
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    onNavigatePortal('professional', 'treatments', selectedMedication.id);
                  }}
                  className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#E9EEF3] hover:bg-[#D5DEE7] text-[#0F1C2E] text-xs font-semibold transition-colors"
                >
                  <Pill className="w-3.5 h-3.5 text-[#1B2A41]" />
                  <span>{isEn ? 'Full Monograph' : 'Tam Monograf'}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Active Organ Module Details */}
            {!activeOrganProfile.hasVerifiedData ? (
              <div className="rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] p-5 space-y-2.5">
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
              <div className="divide-y divide-[#E9EEF3] border border-[#D5DEE7] rounded-xl overflow-hidden">
                {organAttributeRows.map((row) => {
                  const val = readFieldText(activeOrganProfile, row.key);
                  if (!val) return null;
                  return (
                    <div
                      key={row.key}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 px-4 py-3 bg-white"
                    >
                      <dt className="sm:col-span-4 text-xs font-semibold text-[#52677F]">
                        {row.label}
                      </dt>
                      <dd className="sm:col-span-8 text-xs sm:text-[13px] text-[#0F1C2E] leading-relaxed">
                        {val}
                      </dd>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Organ-Specific Scientific Guardrails */}
            {activeTab === 'renal' && (
              <div className="rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] px-4 py-3 text-xs text-[#52677F] flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-[#724e10] shrink-0 mt-0.5" />
                <span>
                  {isEn
                    ? 'Unit distinction: Cockcroft-Gault CrCl (mL/min) and indexed eGFR (mL/min/1.73 m²) are NOT automatically interchangeable. Follow the specific metric cited by each drug’s prescribing label.'
                    : 'Birim ayrımı: Cockcroft-Gault CrCl (mL/dk) ile vücut yüzey alanına göre normalize eGFR (mL/dk/1.73 m²) otomatik olarak birbirinin yerine kullanılmaz; ilaç KÜB/FDA etiketindeki ölçüte göre değerlendirilir.'}
                </span>
              </div>
            )}

            {activeTab === 'hepatic' && (
              <div className="rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] px-4 py-3 text-xs text-[#52677F] flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-[#724e10] shrink-0 mt-0.5" />
                <span>
                  {isEn
                    ? 'Pharmacokinetic guardrail: Hepatic CYP450 substrate pathways alone never justify inferring unverified Child-Pugh dosing rules.'
                    : 'Farmakokinetik uyarı: Yalnızca CYP450 metabolizma yolağına bakılarak doğrulanmamış Child-Pugh veya karaciğer doz kuralı çıkarımı yapılmaz.'}
                </span>
              </div>
            )}

            {activeTab === 'cardiac' && (
              <div className="rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] px-4 py-3 text-xs text-[#52677F] flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-[#724e10] shrink-0 mt-0.5" />
                <span>
                  {isEn
                    ? 'Cardiac guardrail: QTc risk and CredibleMeds classes are displayed strictly where documented in verified repository tables; no synthetic risk score is generated.'
                    : 'Kardiyak uyarı: QTc riski ve CredibleMeds sınıflandırmaları yalnızca doğrulanmış platform tablolarında yer aldığında gösterilir; yapay risk skoru üretilmez.'}
                </span>
              </div>
            )}
          </section>

          {/* Integrated Point-of-Care Calculators (Renal -> CrCl; Cardiac -> QTc) */}
          {activeTab === 'renal' && (
            <section className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Calculator className="w-4 h-4 text-[#1B2A41]" />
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
                    className="min-h-[34px] px-3 py-1 rounded-lg bg-[#E9EEF3] hover:bg-[#D5DEE7] text-xs font-semibold text-[#1B2A41] cursor-pointer"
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
                    className="min-h-[34px] px-3 py-1 rounded-lg border border-[#D5DEE7] hover:bg-[#F7F8F6] text-xs font-medium text-[#52677F] hover:text-[#0F1C2E] cursor-pointer"
                  >
                    {isEn ? 'Full Suite →' : 'Tam Araç →'}
                  </button>
                </div>
              </div>

              {showCrclTool && (
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2 border-t border-[#E9EEF3] items-end">
                  <label className="space-y-1 text-xs">
                    <span className="text-[#52677F] font-medium block">
                      {isEn ? 'Age (18–120)' : 'Yaş (18–120)'}
                    </span>
                    <input
                      type="number"
                      value={cgAge}
                      onChange={(e) => setCgAge(e.target.value)}
                      className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F7F8F6] text-sm text-[#0F1C2E]"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-[#52677F] font-medium block">
                      {isEn ? 'Weight (kg)' : 'Kilo (kg)'}
                    </span>
                    <input
                      type="number"
                      value={cgWeight}
                      onChange={(e) => setCgWeight(e.target.value)}
                      className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F7F8F6] text-sm text-[#0F1C2E]"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-[#52677F] font-medium block">
                      {isEn ? 'SCr (mg/dL)' : 'Kreatinin (mg/dL)'}
                    </span>
                    <input
                      type="number"
                      step="0.1"
                      value={cgScr}
                      onChange={(e) => setCgScr(e.target.value)}
                      className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F7F8F6] text-sm text-[#0F1C2E]"
                    />
                  </label>
                  <label className="space-y-1 text-xs">
                    <span className="text-[#52677F] font-medium block">
                      {isEn ? 'Sex' : 'Cinsiyet'}
                    </span>
                    <select
                      value={cgSex}
                      onChange={(e) => setCgSex(e.target.value as 'male' | 'female')}
                      className="w-full min-h-[38px] px-2 rounded-lg border border-[#D5DEE7] bg-[#F7F8F6] text-sm text-[#0F1C2E]"
                    >
                      <option value="male">{isEn ? 'Male' : 'Erkek'}</option>
                      <option value="female">{isEn ? 'Female (×0.85)' : 'Kadın (×0.85)'}</option>
                    </select>
                  </label>
                  <div className="col-span-2 sm:col-span-1 rounded-xl bg-[#1B2A41] text-white px-3 py-2 text-center">
                    <div className="text-[10px] font-mono uppercase text-[#7893AD]">CrCl</div>
                    <div className="text-lg font-mono font-semibold tabular-nums">
                      {crclResult !== null ? `${crclResult} mL/min` : '—'}
                    </div>
                  </div>
                </div>
              )}
            </section>
          )}

          {activeTab === 'cardiac' && (
            <section className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#1B2A41]" />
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
                    className="min-h-[34px] px-3 py-1 rounded-lg bg-[#E9EEF3] hover:bg-[#D5DEE7] text-xs font-semibold text-[#1B2A41] cursor-pointer"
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
                    className="min-h-[34px] px-3 py-1 rounded-lg border border-[#D5DEE7] hover:bg-[#F7F8F6] text-xs font-medium text-[#52677F] hover:text-[#0F1C2E] cursor-pointer"
                  >
                    {isEn ? 'Full Suite →' : 'Tam Araç →'}
                  </button>
                </div>
              </div>

              {showQtcTool && (
                <div className="space-y-3 pt-2 border-t border-[#E9EEF3]">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <label className="space-y-1 text-xs">
                      <span className="text-[#52677F] font-medium block">
                        {isEn ? 'QT (ms)' : 'QT Süresi (ms)'}
                      </span>
                      <input
                        type="number"
                        value={qtMsRaw}
                        onChange={(e) => setQtMsRaw(e.target.value)}
                        className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F7F8F6] text-sm text-[#0F1C2E]"
                      />
                    </label>
                    <label className="space-y-1 text-xs">
                      <span className="text-[#52677F] font-medium block">
                        {isEn ? 'Heart Rate (bpm)' : 'Kalp Hızı (atım/dk)'}
                      </span>
                      <input
                        type="number"
                        value={hrBpmRaw}
                        onChange={(e) => setHrBpmRaw(e.target.value)}
                        className="w-full min-h-[38px] px-2.5 rounded-lg border border-[#D5DEE7] bg-[#F7F8F6] text-sm text-[#0F1C2E]"
                      />
                    </label>
                    <label className="space-y-1 text-xs">
                      <span className="text-[#52677F] font-medium block">
                        {isEn ? 'Sex Reference' : 'Cinsiyet Eşiği'}
                      </span>
                      <select
                        value={qtcSex}
                        onChange={(e) => setQtcSex(e.target.value as 'male' | 'female')}
                        className="w-full min-h-[38px] px-2 rounded-lg border border-[#D5DEE7] bg-[#F7F8F6] text-sm text-[#0F1C2E]"
                      >
                        <option value="male">{isEn ? 'Male (<430–450 ms)' : 'Erkek (<430–450 ms)'}</option>
                        <option value="female">{isEn ? 'Female (<450–470 ms)' : 'Kadın (<450–470 ms)'}</option>
                      </select>
                    </label>
                  </div>

                  {qtcResult.valid && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
                      <div className="rounded-xl bg-[#1B2A41] text-white p-2.5">
                        <div className="text-[10px] font-mono uppercase text-[#7893AD]">Fridericia</div>
                        <div className="text-base font-mono font-semibold tabular-nums">
                          {qtcResult.fridericia} ms
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] p-2.5">
                        <div className="text-[10px] font-mono uppercase text-[#52677F]">Bazett</div>
                        <div className="text-base font-mono font-semibold text-[#0F1C2E] tabular-nums">
                          {qtcResult.bazett} ms
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] p-2.5">
                        <div className="text-[10px] font-mono uppercase text-[#52677F]">Framingham</div>
                        <div className="text-base font-mono font-semibold text-[#0F1C2E] tabular-nums">
                          {qtcResult.framingham} ms
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#F7F8F6] border border-[#D5DEE7] p-2.5">
                        <div className="text-[10px] font-mono uppercase text-[#52677F]">Hodges</div>
                        <div className="text-base font-mono font-semibold text-[#0F1C2E] tabular-nums">
                          {qtcResult.hodges} ms
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
          )}
        </div>

        {/* Right Sidebar (4 cols): Organ Coverage + Shared Evidence Links across Workspaces */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Organ Coverage Summary */}
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-5 space-y-3">
            <div className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#52677F]">
              {isEn ? 'VERIFIED ORGAN COVERAGE' : 'DOĞRULANMIŞ ORGAN KAPSAMI'}
            </div>
            <div className="space-y-2">
              {organTabs.map((tab) => {
                const prof = getOrganPrescribingProfile(selectedMedication.id, tab.id);
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full px-3 py-2 rounded-xl border text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-[#E9EEF3] border-[#1B2A41] text-[#0F1C2E] font-semibold'
                        : 'bg-[#F7F8F6] border-[#D5DEE7] text-[#52677F] hover:text-[#0F1C2E]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2">
                      {tab.icon}
                      <span>{tab.label}</span>
                    </span>
                    <span className="font-mono text-[11px]">
                      {prof.hasVerifiedData
                        ? isEn
                          ? 'Verified'
                          : 'Doğrulandı'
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
                className="text-[11px] font-semibold text-[#1B2A41] hover:underline cursor-pointer"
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
                    onClick={() => onOpenEvidenceHub('regulatory_updates')}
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
                    className="w-full text-left px-3 py-2 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs text-[#0F1C2E] flex items-center justify-between gap-2 cursor-pointer"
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
                    className="w-full text-left px-3 py-2 rounded-xl bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] text-xs text-[#0F1C2E] space-y-0.5 cursor-pointer"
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
                className="w-full px-3 py-2.5 rounded-xl bg-[#E9EEF3] hover:bg-[#D5DEE7] text-xs font-semibold text-[#1B2A41] flex items-center justify-between cursor-pointer"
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
