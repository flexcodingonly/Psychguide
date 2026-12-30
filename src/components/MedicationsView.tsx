import React, { useState, useMemo } from 'react';
import { 
  Pill, 
  Search, 
  Clock, 
  Activity, 
  FlaskConical, 
  ShieldAlert, 
  Sparkles, 
  Baby, 
  Bookmark, 
  BookmarkCheck,
  Copy,
  Check,
  AlertTriangle,
  Layers,
  List,
  ArrowRight
} from 'lucide-react';
import { MEDICATIONS_DATA } from '../data/medicationsData';
import { Medication, MedicationClinicalStatus } from '../types';
import { copyToClipboard } from '../utils/clipboard';
import { normalizeSearchText } from '../utils/searchNormalization';
import { MolecularGeometryOrnament, MedicalDiamondCluster } from './MedicalThemeDecorations';
import { MedicationClinicalGlyph, DraftEditorialPlaceholder } from './ClinicalVisuals';
import { ReceptorMechanismSvg } from './ScientificVisuals';
import { useLanguage } from '../i18n/LanguageContext';
import { ENGLISH_DRUG_CLASS, ENGLISH_GENERIC_MED_NAMES } from '../i18n/enContentMap';
import { getLocalizedMedication, AFFINITY_EN_MAP } from '../i18n/enClinicalData';
import { VerifiedFreshnessTag } from './VerifiedFreshnessTag';
import { AcademicCitationLinks } from './AcademicCitationBadge';
import { EvidenceLensDrawer } from './EvidenceLensDrawer';
import { extractVerifiedAcademicLinks } from '../utils/verifiedAcademicLinks';
import { getContextualRelatedLinksForMedication } from '../data/clinicalConnections';
import { resolveRouteFromPath } from '../utils/routeCore';
import type { NavSection, UserPortalMode } from '../types';

const getClinicalStatusMeta = (status: MedicationClinicalStatus | undefined, isEn: boolean) => {
  switch (status) {
    case 'adjunctive':
      return {
        symbol: '◆',
        label: isEn ? 'Adjunctive / Augmentation' : 'Ek / Güçlendirme',
        shortLabel: isEn ? 'Adjunctive' : 'Ek Tedavi',
        badgeClass: 'bg-[#E9EEF3] text-[#1B2A41] border-[#AAB7C4]'
      };
    case 'emergency_antidote':
      return {
        symbol: '▲',
        label: isEn ? 'Emergency / Antidote' : 'Acil / Antidot',
        shortLabel: isEn ? 'Emergency / Antidote' : 'Acil / Antidot',
        badgeClass: 'bg-[#fdf3f2] text-[#8c2d29] border-[#ebcbc8]'
      };
    case 'historical_restricted':
      return {
        symbol: '■',
        label: isEn ? 'Historical / Restricted' : 'Tarihsel / Kısıtlı',
        shortLabel: isEn ? 'Restricted / Historical' : 'Kısıtlı / Tarihsel',
        badgeClass: 'bg-[#f6ecd6] text-[#724e10] border-[#e2cf9e]'
      };
    case 'investigational_offlabel':
      return {
        symbol: '◇',
        label: isEn ? 'Off-Label / Investigational' : 'Etiket Dışı / Araştırma',
        shortLabel: isEn ? 'Off-Label / Invest.' : 'Etiket Dışı / Arş.',
        badgeClass: 'bg-[#F7F8F6] text-[#3B4E5C] border-[#AAB7C4]'
      };
    case 'standard_approved':
      return {
        symbol: '●',
        label: isEn ? 'Standard / Approved' : 'Standart / Onaylı',
        shortLabel: isEn ? 'Approved' : 'Onaylı',
        badgeClass: 'bg-white text-[#1B2A41] border-[#D5DEE7]'
      };
    default:
      return null;
  }
};

interface MedicationsViewProps {
  selectedMedicationId?: string;
  bookmarkedIds?: string[];
  onToggleBookmark?: (id: string, type: 'disorder' | 'medication' | 'guideline') => void;
  onOpenConstellation?: (nodeId?: string) => void;
  onNavigatePortal?: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
}

export const MedicationsView: React.FC<MedicationsViewProps> = ({
  selectedMedicationId,
  bookmarkedIds = [],
  onToggleBookmark = (_id: string, _type?: string) => {},
  onOpenConstellation,
  onNavigatePortal
}) => {
  const { isEn, lang } = useLanguage();
  const [activeMedId, setActiveMedId] = useState<string>(
    selectedMedicationId || MEDICATIONS_DATA[0]?.id || ''
  );
  const [medViewMode, setMedViewMode] = useState<'browser' | 'index'>('browser');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState<string>('Tümü');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const getMedName = (m: Medication) =>
    isEn ? (ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName) : m.genericName;

  const getDrugClassLabel = (cls: string) => {
    if (!isEn) return cls;
    if (cls === 'Tümü') return 'All';
    return ENGLISH_DRUG_CLASS[cls] || cls;
  };

  React.useEffect(() => {
    if (selectedMedicationId) {
      setActiveMedId(selectedMedicationId);
    }
  }, [selectedMedicationId]);

  const drugClasses = useMemo(() => {
    const classes = Array.from(new Set(MEDICATIONS_DATA.map((m) => m.drugClass)));
    return ['Tümü', ...classes];
  }, []);

  const filteredMeds = useMemo(() => {
    const q = normalizeSearchText(searchQuery);
    return MEDICATIONS_DATA.filter((med) => {
      const matchesClass = selectedClass === 'Tümü' || med.drugClass === selectedClass;
      const enName = normalizeSearchText(ENGLISH_GENERIC_MED_NAMES[med.id] || '');
      const enClass = normalizeSearchText(ENGLISH_DRUG_CLASS[med.drugClass] || '');
      const matchesSearch =
        !q ||
        normalizeSearchText(med.genericName).includes(q) ||
        enName.includes(q) ||
        normalizeSearchText(med.drugClass).includes(q) ||
        enClass.includes(q) ||
        med.brandNamesTR.some((b) => normalizeSearchText(b).includes(q)) ||
        med.indications.some((ind) => normalizeSearchText(ind).includes(q));
      return matchesClass && matchesSearch;
    });
  }, [searchQuery, selectedClass]);

  const getAlphaKey = (raw: string) =>
    raw.trim().replace(/^[^A-Za-zÇĞİÖŞÜçğıöşü]+/, '').trim();

  const availableMedLetters = useMemo(() => {
    const locale = isEn ? 'en-US' : 'tr-TR';
    const letters = new Set<string>();
    filteredMeds.forEach((med) => {
      const displayName = isEn ? (ENGLISH_GENERIC_MED_NAMES[med.id] || med.genericName) : med.genericName;
      const first = getAlphaKey(displayName).charAt(0).toLocaleUpperCase(locale);
      if (/^[A-ZÇĞİÖŞÜ]$/.test(first)) letters.add(first);
    });
    return ['ALL', ...Array.from(letters).sort((a, b) => a.localeCompare(b, locale))];
  }, [filteredMeds, isEn]);

  const groupedMedsByLetter = useMemo(() => {
    const locale = isEn ? 'en-US' : 'tr-TR';
    const sorted = [...filteredMeds]
      .filter((med) => {
        if (selectedLetter === 'ALL') return true;
        const displayName = isEn ? (ENGLISH_GENERIC_MED_NAMES[med.id] || med.genericName) : med.genericName;
        return getAlphaKey(displayName).charAt(0).toLocaleUpperCase(locale) === selectedLetter;
      })
      .sort((a, b) => {
        const nameA = getAlphaKey(isEn ? (ENGLISH_GENERIC_MED_NAMES[a.id] || a.genericName) : a.genericName);
        const nameB = getAlphaKey(isEn ? (ENGLISH_GENERIC_MED_NAMES[b.id] || b.genericName) : b.genericName);
        return nameA.localeCompare(nameB, locale);
      });
    const map = new Map<string, Medication[]>();
    sorted.forEach((med) => {
      const displayName = isEn ? (ENGLISH_GENERIC_MED_NAMES[med.id] || med.genericName) : med.genericName;
      const letter = getAlphaKey(displayName).charAt(0).toLocaleUpperCase(locale);
      if (!/^[A-ZÇĞİÖŞÜ]$/.test(letter)) return;
      if (!map.has(letter)) map.set(letter, []);
      map.get(letter)!.push(med);
    });
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0], locale));
  }, [filteredMeds, selectedLetter, isEn]);

  const activeMed = useMemo(() => {
    const found =
      MEDICATIONS_DATA.find((m) => m.id === activeMedId) ||
      filteredMeds[0] ||
      MEDICATIONS_DATA[0];
    return getLocalizedMedication(found, lang);
  }, [activeMedId, filteredMeds, lang]);

  const isBookmarked = (bookmarkedIds || []).includes(activeMed.id);

  const handleCopyMed = async (med: Medication) => {
    const displayName = getMedName(med);
    const displayClass = getDrugClassLabel(med.drugClass);

    if (med.isDraft) {
      const text = isEn
        ? `PSYCHIATRY Medication Monograph: ${displayName} (${displayClass})\n` +
          `Brand Names (TR Reference): ${med.brandNamesTR.join(', ')}\n` +
          `Status: Pending physician review\n` +
          `Source: PSYCHIATRY`
        : `PSİKİYATRİ İlaç Monografı: ${med.genericName} (${med.drugClass})\n` +
          `TR Ticari İsimler: ${med.brandNamesTR.join(', ')}\n` +
          `Durum: Hekim incelemesi bekliyor\n` +
          `Kaynak: PSİKİYATRİ`;
      await copyToClipboard(text);
      setCopiedId(med.id);
      setTimeout(() => setCopiedId(null), 2000);
      return;
    }

    const statusMeta = getClinicalStatusMeta(med.clinicalStatus, isEn);
    const text = isEn
      ? `PSYCHIATRY Medication Monograph: ${displayName} (${displayClass})\n` +
        (statusMeta ? `Clinical Status: ${statusMeta.label}\n` : '') +
        `Brand Names (TR Reference — verify local SmPC): ${med.brandNamesTR.join(', ')}\n` +
        `Starting Dose: ${med.startingDose}\n` +
        `Target Therapeutic Dose: ${med.targetDose}\n` +
        `Maximum Dose: ${med.maxDose}\n` +
        `Half-Life: ${med.halfLife}\n` +
        `Monitoring / Labs: ${med.monitoringLabs.join(' | ')}\n` +
        (med.regionalApprovals ? `Regional Approvals (FDA / EMA / MHRA / TITCK): ${med.regionalApprovals}\n` : '') +
        (med.regulatoryNotes ? `Regulatory / SmPC Note: ${med.regulatoryNotes}\n` : '') +
        (med.offLabelNotes && med.offLabelNotes.length > 0 ? `Off-Label Notes: ${med.offLabelNotes.join(' ')}\n` : '') +
        `References: ${med.references && med.references.length > 0 ? med.references.join('; ') : 'PSYCHIATRY Clinical Reference'}\n` +
        `Scope & Warning: Doses reflect general reference ranges; individual prescribing requires local SmPC verification and physician judgment.`
      : `PSİKİYATRİ İlaç Monografı: ${med.genericName} (${med.drugClass})\n` +
        (statusMeta ? `Klinik Durum: ${statusMeta.label}\n` : '') +
        `TR Ticari İsimler (KÜB Teyitli Kullanılmalıdır): ${med.brandNamesTR.join(', ')}\n` +
        `Başlangıç Dozu: ${med.startingDose}\n` +
        `Hedef Terapötik Doz: ${med.targetDose}\n` +
        `Maksimum Doz: ${med.maxDose}\n` +
        `Yarılanma Ömrü: ${med.halfLife}\n` +
        `Laboratuvar / İzlem: ${med.monitoringLabs.join(' | ')}\n` +
        (med.regionalApprovals ? `Bölgesel Ruhsat Durumu (FDA / EMA / MHRA / TİTCK): ${med.regionalApprovals}\n` : '') +
        (med.regulatoryNotes ? `Ruhsat/KÜB Notu: ${med.regulatoryNotes}\n` : '') +
        (med.offLabelNotes && med.offLabelNotes.length > 0 ? `Endikasyon Dışı (Off-label) Notu: ${med.offLabelNotes.join(' ')}\n` : '') +
        `Kaynaklar: ${med.references && med.references.length > 0 ? med.references.join('; ') : 'PSİKİYATRİ Klinik Referans'}\n` +
        `Kısıtlılık & Uyarı: Dozlar genel referans aralığıdır; hasta bazında KÜB/KT doğrulaması ve hekim onayı gereklidir.`;

    await copyToClipboard(text);
    setCopiedId(med.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-5">
      {/* Filter, Search and View Switcher Bar */}
      <div
        data-reader-peripheral="true"
        data-reader-ignore="true"
        className="bg-[#F7F8F6] p-4 rounded-2xl border border-[#D5DEE7] space-y-3"
      >
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#566A77] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isEn
                  ? 'Generic or brand name (e.g. Sertraline, Clozapine)...'
                  : 'Jenerik veya ticari isim (örn: Lustral, Leponex)...'
              }
              className="w-full pl-10 pr-3.5 py-2 text-xs sm:text-sm bg-white border border-[#D5DEE7] text-[#0F1C2E] placeholder-[#566A77] rounded-lg focus:outline-none focus:border-[#1B2A41]"
            />
          </div>

          <div className="flex items-start justify-between gap-2 flex-wrap">
            {/* Drug Class Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap min-w-0 flex-1 max-w-full scrollbar-none pb-1 lg:pb-0">
              {drugClasses.map((cls) => (
                <button
                  key={cls}
                  onClick={() => setSelectedClass(cls)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                    selectedClass === cls
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-semibold'
                      : 'bg-white text-[#3B4E5C] border-[#D5DEE7] hover:text-[#1B2A41] hover:bg-[#E9EEF3]'
                  }`}
                >
                  {getDrugClassLabel(cls)}
                </button>
              ))}
            </div>

            {/* Optional Browser / A-Z Index Toggle */}
            <div className="inline-flex p-1 bg-white rounded-lg border border-[#D5DEE7] shrink-0">
              <button
                type="button"
                onClick={() => setMedViewMode('browser')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer select-none ${
                  medViewMode === 'browser'
                    ? 'bg-[#1B2A41] text-white'
                    : 'text-[#4E616E] hover:text-[#1B2A41]'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>{isEn ? 'Browser' : 'Tarayıcı'}</span>
              </button>
              <button
                type="button"
                onClick={() => setMedViewMode('index')}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer select-none ${
                  medViewMode === 'index'
                    ? 'bg-[#1B2A41] text-white'
                    : 'text-[#4E616E] hover:text-[#1B2A41]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>{isEn ? 'A–Z Index' : 'A–Z İndeks'}</span>
              </button>
            </div>
          </div>
        </div>

        {medViewMode === 'index' && (
          <div className="pt-2.5 border-t border-[#D5DEE7]/75 flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none">
            <span className="text-[11px] font-mono font-semibold tracking-[0.06em] text-[#566A77] uppercase mr-1 shrink-0">
              A–Z
            </span>
            {availableMedLetters.map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => setSelectedLetter(letter)}
                className={`min-w-[28px] h-7 px-2 text-xs font-mono tabular-nums font-semibold rounded-md transition-colors cursor-pointer select-none shrink-0 ${
                  selectedLetter === letter
                    ? 'bg-[#1B2A41] text-white'
                    : 'bg-white hover:bg-[#E9EEF3] text-[#3B4E5C] border border-[#D5DEE7]/85'
                }`}
              >
                {letter === 'ALL' ? (isEn ? 'ALL' : 'TÜMÜ') : letter}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Optional Alphabetical Scientific Editorial Index */}
      {medViewMode === 'index' && (
        groupedMedsByLetter.length === 0 ? (
          <div className="p-8 text-center text-[#566A77] bg-white border border-[#D5DEE7] text-sm rounded-2xl">
            {isEn ? 'No psychotropic medications matched your search.' : 'Aramanızla eşleşen psikotrop ilaç bulunamadı.'}
          </div>
        ) : (
          <div className="bg-white border border-[#D5DEE7]/90 rounded-2xl px-5 sm:px-8 divide-y divide-[#D5DEE7]">
            {groupedMedsByLetter.map(([letter, meds]) => (
              <section
                key={letter}
                className="py-6 sm:py-7 flex flex-col md:flex-row md:items-start gap-3 md:gap-8"
              >
                <div className="md:w-24 shrink-0 flex md:flex-col items-baseline md:items-start justify-between md:justify-start gap-2 md:sticky md:top-24">
                  <span
                    className="font-serif font-normal text-[48px] sm:text-[56px] md:text-[72px] leading-none tracking-tight text-[#AAB7C4] select-none"
                    aria-label={letter}
                  >
                    {letter}
                  </span>
                  <span className="text-[11px] font-mono tabular-nums text-[#566A77] uppercase tracking-wider">
                    {meds.length} {isEn ? 'Monographs' : 'Monograf'}
                  </span>
                </div>

                <div className="flex-1 min-w-0 divide-y divide-[#D5DEE7]">
                  {meds.map((med) => {
                    const isSelected = activeMed.id === med.id;
                    const statusMeta = getClinicalStatusMeta(med.clinicalStatus, isEn);
                    return (
                      <button
                        key={med.id}
                        type="button"
                        onClick={() => {
                          setActiveMedId(med.id);
                          setMedViewMode('browser');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="w-full py-3.5 first:pt-0 last:pb-0 text-left flex items-center justify-between gap-4 group cursor-pointer"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-2 min-w-0">
                            <MedicationClinicalGlyph drugClass={med.drugClass} size="xs" />
                            <span
                              className={`font-serif font-semibold text-base group-hover:text-[#1B2A41] transition-colors ${
                                isSelected ? 'text-[#1B2A41] underline decoration-[#AAB7C4] underline-offset-4' : 'text-[#0F1C2E]'
                              }`}
                            >
                              {getMedName(med)}
                            </span>
                            {statusMeta && med.clinicalStatus !== 'standard_approved' && (
                              <span className={`text-[10px] px-1.5 py-0.5 rounded border font-mono font-semibold ${statusMeta.badgeClass}`}>
                                {statusMeta.symbol} {statusMeta.shortLabel}
                              </span>
                            )}
                          </div>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4E616E]">
                            <span>{getDrugClassLabel(med.drugClass)}</span>
                            {med.brandNamesTR.length > 0 && (
                              <span className="font-mono text-[11px] text-[#566A77]">
                                {med.brandNamesTR.slice(0, 3).join(' · ')}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="hidden sm:inline text-[11px] font-mono tabular-nums text-[#566A77]">
                            {med.isDraft
                              ? (isEn ? 'Pending review' : 'İnceleme bekliyor')
                              : `${med.targetDose.split(' ')[0]} mg`}
                          </span>
                          <ArrowRight className="w-4 h-4 text-[#AAB7C4] group-hover:text-[#1B2A41] group-hover:translate-x-0.5 transition-all" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )
      )}

      {/* Master-Detail Layout */}
      {medViewMode === 'browser' && (
      <div className="space-y-4">
        {filteredMeds.length > 0 && (
          <div className="lg:hidden bg-white border border-[#D5DEE7] rounded-xl p-3 flex items-center gap-2.5">
            <label
              htmlFor="mobile-medication-select"
              className="text-xs font-medium text-[#4E616E] shrink-0"
            >
              {isEn ? 'Medication:' : 'İlaç:'}
            </label>
            <select
              id="mobile-medication-select"
              value={activeMed.id}
              onChange={(e) => setActiveMedId(e.target.value)}
              className="w-full min-h-[44px] px-3 py-2 bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg text-xs font-semibold text-[#0F1C2E] focus:outline-none focus:border-[#1B2A41]"
            >
              {filteredMeds.map((m) => (
                <option key={m.id} value={m.id}>
                  {getMedName(m)} — {getDrugClassLabel(m.drugClass)}
                </option>
              ))}
            </select>
          </div>
        )}

      <div data-reader-article-grid="true" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left List (below monograph on mobile) */}
        <div
          data-reader-peripheral="true"
          className="order-2 lg:order-1 lg:col-span-4 space-y-2 max-h-[750px] overflow-y-auto pr-1"
        >
          {filteredMeds.length === 0 ? (
            <div className="p-6 text-center text-[#566A77] bg-white rounded-xl border border-[#D5DEE7] text-xs">
              {isEn ? 'No psychotropic medications matched your search.' : 'Aramanızla eşleşen psikotrop ilaç bulunamadı.'}
            </div>
          ) : (
            filteredMeds.map((med) => {
              const isSelected = activeMed.id === med.id;
              const hasBookmark = bookmarkedIds.includes(med.id);
              return (
                <button
                  type="button"
                  key={med.id}
                  onClick={() => {
                    setActiveMedId(med.id);
                    if (window.innerWidth < 1024) {
                      window.scrollTo({ top: 420, behavior: 'smooth' });
                    }
                  }}
                  className={`w-full p-3.5 rounded-xl border transition-colors cursor-pointer text-left ${
                    isSelected
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-white border-[#D5DEE7] hover:border-[#AAB7C4] hover:bg-[#E9EEF3]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-semibold uppercase tracking-wider font-mono ${
                      isSelected ? 'text-[#C9D4E0]' : 'text-[#566A77]'
                    }`}>
                      {getDrugClassLabel(med.drugClass)}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {hasBookmark && <BookmarkCheck className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-[#1B2A41]'}`} />}
                      {!med.isDraft && (
                        <span className={`text-[10px] font-medium font-mono tabular-nums ${
                          isSelected ? 'text-[#DCE4ED]' : 'text-[#4E616E]'
                        }`}>
                          {`${isEn ? 'Target:' : 'Hedef:'} ${med.targetDose.split(' ')[0]} mg`}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <MedicationClinicalGlyph drugClass={med.drugClass} size="xs" inverted={isSelected} />
                    <span className={`block font-serif font-semibold text-base ${
                      isSelected ? 'text-white' : 'text-[#1B2A41]'
                    }`}>
                      {getMedName(med)}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-1.5 items-center">
                    {med.clinicalStatus && med.clinicalStatus !== 'standard_approved' && (() => {
                      const listStatus = getClinicalStatusMeta(med.clinicalStatus, isEn);
                      return listStatus ? (
                        <span className={`text-[10px] px-1.5 py-0.5 rounded border font-mono font-semibold ${
                          isSelected
                            ? 'bg-white/15 text-white border-white/30'
                            : listStatus.badgeClass
                        }`}>
                          {listStatus.symbol} {listStatus.shortLabel}
                        </span>
                      ) : null;
                    })()}
                    {med.brandNamesTR.slice(0, 3).map((brand, idx) => (
                      <span key={idx} className={`text-[10px] px-1.5 py-0.5 rounded border ${
                        isSelected
                          ? 'bg-white/10 text-white border-white/20'
                          : 'bg-[#F7F8F6] border-[#D5DEE7] text-[#3B4E5C]'
                      }`}>
                        {brand}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail Card (content-first on mobile) */}
        <div
          data-reader-article="true"
          className="order-1 lg:order-2 lg:col-span-8 bg-white rounded-2xl border border-[#D5DEE7] overflow-hidden text-[#0F1C2E]"
        >
          {/* Header */}
          <div className="relative overflow-hidden p-6 sm:p-7 border-b border-[#D5DEE7] bg-[#E9EEF3]/50">
            <MolecularGeometryOrnament className="absolute -right-4 -top-4 w-44 h-36 text-[#1B2A41]/[0.07]" />
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-white border border-[#D5DEE7] text-[#1B2A41] font-mono inline-flex items-center gap-1.5">
                  <MedicalDiamondCluster className="w-3.5 h-3.5 text-[#1B2A41]/45" />
                  <span>{getDrugClassLabel(activeMed.drugClass)}</span>
                </span>
                {(() => {
                  const activeStatus = getClinicalStatusMeta(activeMed.clinicalStatus, isEn);
                  return activeStatus ? (
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg border font-mono flex items-center gap-1 ${activeStatus.badgeClass}`}>
                      <span aria-hidden="true">{activeStatus.symbol}</span>
                      <span>{activeStatus.label}</span>
                    </span>
                  ) : null;
                })()}
                {!activeMed.isDraft && (
                  <span className="text-xs px-2.5 py-1 rounded-lg bg-white border border-[#D5DEE7] text-[#3B4E5C] flex items-center gap-1.5 font-mono tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#1B2A41]" />
                    {isEn ? 'Half-Life (t½):' : 'Yarılanma Ömrü (t½):'} {activeMed.halfLife}
                  </span>
                )}
                <VerifiedFreshnessTag
                  portal="professional"
                  section="treatments"
                  targetId={activeMed.id}
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onToggleBookmark(activeMed.id, 'medication')}
                  className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                    isBookmarked
                      ? 'bg-[#1B2A41] text-white border-[#1B2A41]'
                      : 'bg-white text-[#4E616E] border-[#D5DEE7] hover:text-[#1B2A41]'
                  }`}
                  title={isBookmarked ? (isEn ? 'Remove from Rounds List' : 'Vizit Listesinden Çıkar') : (isEn ? 'Save to Rounds List' : 'Vizit Listesine Ekle')}
                >
                  <Bookmark className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => handleCopyMed(activeMed)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-white hover:bg-[#E9EEF3] text-[#1B2A41] border border-[#D5DEE7] transition-colors cursor-pointer"
                >
                  {copiedId === activeMed.id ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#1B2A41]" />
                      <span className="font-semibold">{isEn ? 'Copied' : 'Kopyalandı'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#566A77]" />
                      <span>{isEn ? 'Copy Monograph Summary' : 'İlaç Özetini Kopyala'}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-white border border-[#D5DEE7] flex items-center justify-center shrink-0 mt-0.5">
                <MedicationClinicalGlyph drugClass={activeMed.drugClass} size="md" />
              </div>
              {selectedMedicationId ? (
                <h1 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0F1C2E] tracking-tight">
                  {getMedName(activeMed)}
                </h1>
              ) : (
                <h2 className="text-2xl sm:text-3xl font-serif font-semibold text-[#0F1C2E] tracking-tight">
                  {getMedName(activeMed)}
                </h2>
              )}
            </div>

            {/* Turkish Brand Names */}
            <div className="mt-3 flex items-center gap-2 flex-wrap">
              <span className="text-xs text-[#4E616E] font-medium">
                {isEn ? 'TR Brand References:' : 'Türkiye Ticari İsimleri:'}
              </span>
              {activeMed.brandNamesTR.map((brand, idx) => (
                <span key={idx} className="text-xs font-semibold px-2 py-0.5 rounded bg-white border border-[#D5DEE7] text-[#1B2A41] font-mono">
                  {brand}
                </span>
              ))}
            </div>

            {/* Indications */}
            {!activeMed.isDraft && activeMed.indications.length > 0 && (
              <div className="mt-2.5 flex items-center gap-1.5 flex-wrap">
                <span className="text-xs text-[#4E616E] font-medium">
                  {isEn ? 'Key Indications:' : 'Temel Endikasyonlar:'}
                </span>
                {activeMed.indications.map((ind, idx) => (
                  <span key={idx} className="text-[11px] px-2.5 py-0.5 rounded bg-[#F7F8F6] border border-[#D5DEE7] text-[#3B4E5C]">
                    {ind}
                  </span>
                ))}
              </div>
            )}
          </div>

          {activeMed.isDraft ? (
            <div className="p-6 sm:p-8">
              <DraftEditorialPlaceholder
                kind="medication"
                title={getMedName(activeMed)}
                subtitle={getDrugClassLabel(activeMed.drugClass)}
              />
            </div>
          ) : (
            <>
          {/* Dosing Three-Column Card */}
          <div className="p-6 sm:p-7 border-b border-[#D5DEE7] bg-white">
            {selectedMedicationId ? (
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#566A77] mb-3.5 flex items-center gap-1.5 font-mono">
                <Activity className="w-4 h-4 text-[#1B2A41]" />
                <span>{isEn ? 'Dosing & Titration Guide' : 'Dozaj ve Titrasyon Kılavuzu'}</span>
              </h2>
            ) : (
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#566A77] mb-3.5 flex items-center gap-1.5 font-mono">
                <Activity className="w-4 h-4 text-[#1B2A41]" />
                <span>{isEn ? 'Dosing & Titration Guide' : 'Dozaj ve Titrasyon Kılavuzu'}</span>
              </h3>
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              <div className="p-4 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7]">
                <span className="text-[11px] font-semibold text-[#566A77] uppercase tracking-wider font-mono">
                  {isEn ? 'Starting Dose' : 'Başlangıç Dozu'}
                </span>
                <p className="text-base font-bold text-[#1B2A41] mt-1 font-mono">{activeMed.startingDose}</p>
                <p className="text-[11px] text-[#566A77] mt-0.5">
                  {isEn ? 'Initial day / week based on tolerability' : 'Tolerabiliteye göre ilk gün / hafta'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#E9EEF3] border border-[#D5DEE7]">
                <span className="text-[11px] font-bold text-[#1B2A41] uppercase tracking-wider font-mono">
                  {isEn ? 'Target Therapeutic Dose' : 'Hedef Terapötik Doz'}
                </span>
                <p className="text-base font-bold text-[#1B2A41] mt-1 font-mono">{activeMed.targetDose}</p>
                <p className="text-[11px] text-[#3B4E5C] mt-0.5">
                  {isEn ? 'Range where clinical efficacy is established' : 'Klinik etkinliğin sağlandığı aralık'}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F8F6] border border-[#D5DEE7]">
                <span className="text-[11px] font-semibold text-[#566A77] uppercase tracking-wider font-mono">
                  {isEn ? 'Maximum Safe Dose' : 'Maksimum Güvenli Doz'}
                </span>
                <p className="text-base font-bold text-[#1B2A41] mt-1 font-mono">{activeMed.maxDose}</p>
                <p className="text-[11px] text-[#566A77] mt-0.5">
                  {isEn ? 'Toxicity and side-effect ceiling' : 'Toksisite ve yan etki sınırı'}
                </p>
              </div>
            </div>
          </div>

          {/* Details Body */}
          <div className="p-6 sm:p-7 space-y-6">
            {/* Receptor Profile Table */}
            <div>
              {selectedMedicationId ? (
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F1C2E] mb-3 flex items-center gap-1.5 font-mono">
                  <FlaskConical className="w-4 h-4 text-[#1B2A41]" />
                  <span>{isEn ? 'Receptor Binding Profile & Clinical Correlates' : 'Reseptör Bağlanma Profili & Klinik Yansıması'}</span>
                </h2>
              ) : (
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F1C2E] mb-3 flex items-center gap-1.5 font-mono">
                  <FlaskConical className="w-4 h-4 text-[#1B2A41]" />
                  <span>{isEn ? 'Receptor Binding Profile & Clinical Correlates' : 'Reseptör Bağlanma Profili & Klinik Yansıması'}</span>
                </h3>
              )}
              <div className="overflow-x-auto border border-[#D5DEE7] rounded-xl">
                <table className="min-w-full text-xs sm:text-[13px] text-left">
                  <thead className="bg-[#E9EEF3] text-[#0F1C2E] font-semibold border-b border-[#D5DEE7] font-mono uppercase text-[11px] tracking-wider">
                    <tr>
                      <th className="px-4 py-3">{isEn ? 'Target Receptor / Transporter' : 'Hedef Reseptör / Taşıyıcı'}</th>
                      <th className="px-4 py-3">{isEn ? 'Binding Affinity' : 'Bağlanma Afinitesi'}</th>
                      <th className="px-4 py-3">{isEn ? 'Clinical Effect / Adverse Effect Profile' : 'Klinik Etki / Yan Etki Açıklaması'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D5DEE7] bg-white">
                    {activeMed.receptorProfile.map((rec, idx) => (
                      <tr key={idx} className="hover:bg-[#F7F8F6] transition-colors">
                        <td className="px-4 py-3 font-bold text-[#1B2A41] font-mono">{rec.target}</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-semibold font-mono border ${
                            rec.affinity === 'Çok Yüksek' ? 'bg-[#1B2A41] text-white border-[#1B2A41]' :
                            rec.affinity === 'Yüksek' ? 'bg-[#E9EEF3] text-[#1B2A41] border-[#D5DEE7]' :
                            rec.affinity === 'Orta' ? 'bg-[#F7F8F6] text-[#3B4E5C] border-[#D5DEE7]' : 'bg-white text-[#566A77] border-[#D5DEE7]'
                          }`}>
                            {isEn
                              ? (AFFINITY_EN_MAP[rec.affinity] || rec.affinity)
                              : rec.affinity}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-[#3B4E5C] leading-relaxed">{rec.clinicalEffect}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-4">
                <ReceptorMechanismSvg compact />
              </div>
            </div>

            {/* Black Box Warning if exists */}
            {activeMed.blackBoxWarnings && activeMed.blackBoxWarnings.length > 0 && (
              <div className="p-4 sm:p-5 rounded-xl bg-[#fdf3f2] border border-[#ebcbc8] text-xs sm:text-[13px] text-[#8c2d29]">
                <div className="flex items-center gap-2 font-bold mb-2 font-mono uppercase tracking-wider">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{isEn ? 'Boxed / Major Safety Warning (FDA / EMA)' : 'Önemli Güvenlilik Uyarısı (FDA / EMA)'}</span>
                </div>
                <ul className="space-y-1 list-disc list-inside">
                  {activeMed.blackBoxWarnings.map((warn, idx) => (
                    <li key={idx} className="leading-relaxed font-medium text-[#0F1C2E]">{warn}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Monitoring Labs & Side Effects 2-column */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Monitoring Labs */}
              <div className="p-4 sm:p-5 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6]">
                {selectedMedicationId ? (
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F1C2E] mb-2.5 flex items-center gap-1.5 font-mono">
                    <Activity className="w-4 h-4 text-[#1B2A41]" />
                    <span>{isEn ? 'Laboratory & Clinical Monitoring' : 'Laboratuvar & Klinik İzlem'}</span>
                  </h2>
                ) : (
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F1C2E] mb-2.5 flex items-center gap-1.5 font-mono">
                    <Activity className="w-4 h-4 text-[#1B2A41]" />
                    <span>{isEn ? 'Laboratory & Clinical Monitoring' : 'Laboratuvar & Klinik İzlem'}</span>
                  </h4>
                )}
                <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#3B4E5C]">
                  {activeMed.monitoringLabs.map((lab, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#1B2A41] font-bold">•</span>
                      <span>{lab}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Common Side Effects */}
              <div className="p-4 sm:p-5 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6]">
                {selectedMedicationId ? (
                  <h2 className="text-xs font-bold uppercase tracking-wider text-[#0F1C2E] mb-2.5 flex items-center gap-1.5 font-mono">
                    <AlertTriangle className="w-4 h-4 text-[#724e10]" />
                    <span>{isEn ? 'Common Adverse Effects' : 'Sık Görülen Yan Etkiler'}</span>
                  </h2>
                ) : (
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0F1C2E] mb-2.5 flex items-center gap-1.5 font-mono">
                    <AlertTriangle className="w-4 h-4 text-[#724e10]" />
                    <span>{isEn ? 'Common Adverse Effects' : 'Sık Görülen Yan Etkiler'}</span>
                  </h4>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {activeMed.commonSideEffects.map((eff, idx) => (
                    <span key={idx} className="text-xs px-2.5 py-1 rounded-lg bg-[#F7F8F6] border border-[#D5DEE7] text-[#0F1C2E]">
                      {eff}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Pregnancy & CYP Metabolism */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-[#D5DEE7] bg-white flex items-start gap-2.5">
                <Baby className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-[13px]">
                  <span className="font-semibold text-[#1B2A41] block mb-0.5">
                    {isEn ? 'Pregnancy & Lactation' : 'Gebelik ve Emzirme'}
                  </span>
                  <span className="text-[#3B4E5C] leading-relaxed">{activeMed.pregnancyLactation}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-[#D5DEE7] bg-white flex items-start gap-2.5">
                <FlaskConical className="w-4 h-4 text-[#1B2A41] shrink-0 mt-0.5" />
                <div className="text-xs sm:text-[13px]">
                  <span className="font-semibold text-[#1B2A41] block mb-1">
                    {isEn ? 'Metabolizing Enzymes (CYP / UGT)' : 'Metabolizma Enzimleri'}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {activeMed.metabolismEnzymes.map((enz, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-[#E9EEF3] text-[#1B2A41] font-mono text-[11px] font-semibold border border-[#D5DEE7]">
                        {enz}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Clinical Pearls */}
            <div className="space-y-3">
              <div className="p-4 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl">
                {selectedMedicationId ? (
                  <h2 className="font-serif font-semibold text-base text-[#0F1C2E]">
                    {isEn ? 'Prescribing Pearls & Clinical Safety Tips' : 'Reçeteleme İncelikleri & Klinik Güvenlik İpuçları'}
                  </h2>
                ) : (
                  <h4 className="font-serif font-semibold text-base text-[#0F1C2E]">
                    {isEn ? 'Prescribing Pearls & Clinical Safety Tips' : 'Reçeteleme İncelikleri & Klinik Güvenlik İpuçları'}
                  </h4>
                )}
                <p className="text-xs text-[#4E616E] mt-0.5 leading-relaxed">
                  {isEn
                    ? 'Practical physician notes during initiation, titration, and discontinuation phases:'
                    : 'İlaç başlama, doz artırımı ve tedavi sonlandırma aşamalarında dikkat edilmesi gereken pratik hekim notları:'}
                </p>
              </div>
              <div className="space-y-2.5">
                {activeMed.clinicalPearls.map((pearl, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white border border-[#D5DEE7] text-xs sm:text-sm text-[#0F1C2E] flex items-start gap-3">
                    <span className="text-[11px] font-mono font-bold text-[#1B2A41] shrink-0 mt-0.5 w-6 h-6 flex items-center justify-center bg-[#E9EEF3] border border-[#D5DEE7] rounded">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{pearl}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Regulatory, Formulations, Off-label & References */}
            {(activeMed.formulationsTR || activeMed.regionalApprovals || activeMed.regulatoryNotes || (activeMed.offLabelNotes && activeMed.offLabelNotes.length > 0) || (activeMed.references && activeMed.references.length > 0)) && (
              <div className="space-y-3 pt-2 border-t border-[#D5DEE7]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeMed.formulationsTR && (
                    <div className="p-4 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] text-xs sm:text-[13px]">
                      <span className="font-semibold text-[#1B2A41] block mb-1">
                        {isEn ? 'TR Formulations & Local SmPC Verification' : 'Türkiye Formülasyon & KÜB Doğrulama Notu'}
                      </span>
                      <span className="text-[#3B4E5C] leading-relaxed">{activeMed.formulationsTR}</span>
                    </div>
                  )}
                  {activeMed.regionalApprovals && (
                    <div className="p-4 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] text-xs sm:text-[13px]">
                      <span className="font-semibold text-[#1B2A41] block mb-1">
                        {isEn ? 'Regional Approvals (FDA / EMA / MHRA / TİTCK)' : 'Bölgesel Ruhsat Durumu (FDA / EMA / MHRA / TİTCK)'}
                      </span>
                      <span className="text-[#3B4E5C] leading-relaxed font-mono text-xs">{activeMed.regionalApprovals}</span>
                    </div>
                  )}
                  {activeMed.regulatoryNotes && (
                    <div className="p-4 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] text-xs sm:text-[13px]">
                      <span className="font-semibold text-[#1B2A41] block mb-1">
                        {isEn ? 'Regulatory Differences (TİTCK / EMA / FDA)' : 'Ruhsat / Düzenleyici Kurum Farkları (TİTCK / EMA / FDA)'}
                      </span>
                      <span className="text-[#3B4E5C] leading-relaxed">{activeMed.regulatoryNotes}</span>
                    </div>
                  )}
                </div>

                {activeMed.offLabelNotes && activeMed.offLabelNotes.length > 0 && (
                  <div className="p-4 rounded-xl border border-[#e2cf9e] bg-[#f6ecd6] text-xs sm:text-[13px] text-[#724e10]">
                    <span className="font-bold block mb-1 uppercase font-mono text-[11px] tracking-wider">
                      {isEn ? 'Off-Label Use Notice' : 'Endikasyon Dışı (Off-Label) Kullanım Notu'}
                    </span>
                    <ul className="list-disc list-inside space-y-1">
                      {activeMed.offLabelNotes.map((note, idx) => (
                        <li key={idx} className="leading-relaxed text-[#0F1C2E]">{note}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {activeMed.references && activeMed.references.length > 0 && (() => {
                  const verifiedLinks = extractVerifiedAcademicLinks(
                    [...activeMed.references, activeMed.regionalApprovals || '', activeMed.regulatoryNotes || ''],
                    isEn
                  );
                  return (
                    <div className="p-4 rounded-xl border border-[#D5DEE7] bg-white text-xs space-y-2.5">
                      <span className="font-bold text-[#1B2A41] uppercase font-mono text-[11px] tracking-wider block">
                        {isEn ? 'Primary References' : 'Birincil Kaynaklar'}
                      </span>
                      <ul className="space-y-1 text-[#3B4E5C] leading-relaxed list-disc pl-4">
                        {activeMed.references.map((ref, idx) => (
                          <li key={idx}>{ref}</li>
                        ))}
                      </ul>
                      {verifiedLinks.length > 0 && (
                        <div className="pt-1 border-t border-[#E9EEF3]">
                          <AcademicCitationLinks extraLinks={verifiedLinks} />
                        </div>
                      )}
                      <EvidenceLensDrawer
                        compactLabel
                        contextTitle={getMedName(activeMed)}
                        references={[
                          ...(activeMed.references || []),
                          activeMed.regionalApprovals || '',
                          activeMed.regulatoryNotes || ''
                        ]}
                        constellationNodeId={`medication:${activeMed.id}`}
                        onOpenConstellation={onOpenConstellation}
                      />
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Contextual Clinical Monitoring & Prescribing Connections */}
            {(() => {
              const relatedMedLinks = getContextualRelatedLinksForMedication(activeMed.id, lang);
              if (relatedMedLinks.length === 0) return null;
              return (
                <div className="p-4 rounded-xl border border-[#D5DEE7] bg-white space-y-3">
                  {selectedMedicationId ? (
                    <h2 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#566A77]">
                      {isEn ? 'Related Prescribing Safety & Lab Monitoring' : 'İlgili Reçeteleme Güvenliği & Laboratuvar İzlemi'}
                    </h2>
                  ) : (
                    <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#566A77]">
                      {isEn ? 'Related Prescribing Safety & Lab Monitoring' : 'İlgili Reçeteleme Güvenliği & Laboratuvar İzlemi'}
                    </h4>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {relatedMedLinks.slice(0, 6).map((item) => (
                      <a
                        key={item.href}
                        href={item.href}
                        onClick={(e) => {
                          if (onNavigatePortal && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                            const resolved = resolveRouteFromPath(item.href);
                            if (resolved) {
                              e.preventDefault();
                              onNavigatePortal(resolved.portal, resolved.section, resolved.targetId);
                            }
                          }
                        }}
                        className="group flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-[#D5DEE7] bg-[#F7F8F6] hover:bg-[#E9EEF3] hover:border-[#AAB7C4] text-xs font-medium text-[#1B2A41] transition-colors"
                      >
                        <span className="truncate">{item.label}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[#566A77] group-hover:text-[#1B2A41] transition-colors" />
                      </a>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* Section 18 Medication & Off-Label Safety Disclaimer */}
            <div className="p-4 rounded-xl bg-[#E9EEF3]/70 border border-[#D5DEE7] text-xs text-[#3B4E5C] leading-relaxed">
              <strong className="text-[#1B2A41] font-semibold">
                {isEn ? 'Clinical Medication Safety Warning:' : 'Klinik İlaç Güvenliği Uyarısı:'}
              </strong>{' '}
              {isEn
                ? 'Doses listed in this monograph represent general reference ranges and vary by renal/hepatic function, age, pregnancy/lactation, and drug interactions. Verify current official SmPC/prescribing information and patient-specific contraindications prior to prescribing. Off-label notes are informational only.'
                : 'Bu monografta yer alan dozlar genel referans aralığıdır; böbrek ve karaciğer fonksiyonları, yaş, gebelik-laktasyon ve eşzamanlı ilaç etkileşimlerine göre değişebilir. Reçeteleme öncesinde güncel TİTCK KÜB/KT metinleri ve hasta özelinde kontrendikasyonlar doğrulanmalıdır. Etiket dışı (off-label) başlıklar bilgilendirme amaçlıdır.'}
            </div>
          </div>
            </>
          )}
        </div>
      </div>
      </div>
      )}
    </div>
  );
};
