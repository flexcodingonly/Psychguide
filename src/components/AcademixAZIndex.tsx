import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Network,
  Search
} from 'lucide-react';
import type { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { DISORDERS_DATA } from '../data/disordersData';
import { MEDICATIONS_DATA } from '../data/medicationsData';
import { COMMON_SYMPTOMS_DATA } from '../data/commonSymptomsData';
import { NEUROPSYCHIATRY_TOPICS } from '../data/neuropsychiatry';
import { ACADEMIC_REFERENCES_DATA } from '../data/referencesData';
import { ACADEMIC_REFERENCES_DATA_EN } from '../i18n/enOfficialRegistryAndRefs';
import {
  ENGLISH_DISORDER_NAMES,
  ENGLISH_DRUG_CLASS,
  ENGLISH_GENERIC_MED_NAMES
} from '../i18n/enContentMap';
import { getLocalizedSymptom } from '../i18n/enSymptomsData';
import { normalizeSearchText } from '../utils/searchNormalization';
import { getRoutePath } from '../utils/seoConfig';

export type AcademixAZCategory =
  | 'ALL'
  | 'disorders'
  | 'medications'
  | 'symptoms'
  | 'neuropsychiatry'
  | 'references';

export interface AcademixAZEntry {
  id: string;
  category: Exclude<AcademixAZCategory, 'ALL'>;
  title: string;
  subtitle: string;
  portal: UserPortalMode;
  section?: NavSection;
  targetId?: string;
  constellationNodeId?: string;
  searchBlob: string;
}

interface AcademixAZIndexProps {
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenConstellation?: (nodeId?: string) => void;
}

function getEditorialLetter(title: string, isEn: boolean): string {
  const clean = title.trim().replace(/^[^A-Za-zÇĞİÖŞÜçğıöşü]+/, '');
  const first = clean.charAt(0);
  if (!first) return '#';
  const upper = first.toLocaleUpperCase(isEn ? 'en-US' : 'tr-TR');
  return /^[A-ZÇĞİÖŞÜ]$/.test(upper) ? upper : '#';
}

export const AcademixAZIndex: React.FC<AcademixAZIndexProps> = ({
  onNavigatePortal,
  onOpenConstellation
}) => {
  const { lang, isEn } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<AcademixAZCategory>('ALL');
  const [expandedLetters, setExpandedLetters] = useState<Record<string, boolean>>({});
  const [activeLetterJump, setActiveLetterJump] = useState<string | null>(null);

  const allEntries = useMemo<AcademixAZEntry[]>(() => {
    const list: AcademixAZEntry[] = [];

    for (const d of DISORDERS_DATA) {
      const title = isEn ? ENGLISH_DISORDER_NAMES[d.id]?.name || d.name : d.name;
      list.push({
        id: `az-dis-${d.id}`,
        category: 'disorders',
        title,
        subtitle: `${d.dsmCode} · ${d.icd11Code}`,
        portal: 'professional',
        section: 'disorders',
        targetId: d.id,
        constellationNodeId: `disorder:${d.id}`,
        searchBlob: normalizeSearchText(`${title} ${d.name} ${d.dsmCode} ${d.icd11Code}`)
      });
    }

    for (const m of MEDICATIONS_DATA) {
      const title = isEn ? ENGLISH_GENERIC_MED_NAMES[m.id] || m.genericName : m.genericName;
      const cls = isEn ? ENGLISH_DRUG_CLASS[m.drugClass] || m.drugClass : m.drugClass;
      list.push({
        id: `az-med-${m.id}`,
        category: 'medications',
        title,
        subtitle: cls,
        portal: 'professional',
        section: 'treatments',
        targetId: m.id,
        constellationNodeId: `medication:${m.id}`,
        searchBlob: normalizeSearchText(`${title} ${m.genericName} ${cls} ${m.brandNamesTR.join(' ')}`)
      });
    }

    for (const s of COMMON_SYMPTOMS_DATA) {
      const loc = getLocalizedSymptom(s, lang);
      const title = loc.medicalTerm || loc.label;
      list.push({
        id: `az-sym-${s.slug}`,
        category: 'symptoms',
        title,
        subtitle: isEn ? 'Psychiatry A–Z Concept' : 'Psikiyatri A–Z Kavramı',
        portal: 'patient',
        targetId: `belirtiler/${s.slug}`,
        constellationNodeId: `symptom:${s.slug}`,
        searchBlob: normalizeSearchText(`${title} ${s.label} ${s.medicalTerm}`)
      });
    }

    for (const np of NEUROPSYCHIATRY_TOPICS) {
      const title = isEn ? np.titleEn : np.titleTr;
      list.push({
        id: `az-np-${np.id}`,
        category: 'neuropsychiatry',
        title,
        subtitle: `${np.code} · ${isEn ? 'Neuropsychiatry' : 'Nöropsikiyatri'}`,
        portal: 'neuropsychiatry',
        targetId: np.trSlug,
        constellationNodeId: `neuropsych:${np.id}`,
        searchBlob: normalizeSearchText(`${title} ${np.code} ${np.titleTr} ${np.titleEn}`)
      });
    }

    const refs = isEn ? ACADEMIC_REFERENCES_DATA_EN : ACADEMIC_REFERENCES_DATA;
    for (const r of refs) {
      list.push({
        id: `az-ref-${r.id}`,
        category: 'references',
        title: r.title,
        subtitle: `${r.authors} (${r.year})`,
        portal: 'evidence_hub',
        constellationNodeId: `reference:${r.id}`,
        searchBlob: normalizeSearchText(`${r.title} ${r.authors} ${r.journalOrPublisher}`)
      });
    }

    return list.sort((a, b) =>
      a.title.localeCompare(b.title, isEn ? 'en-US' : 'tr-TR')
    );
  }, [isEn, lang]);

  const filteredEntries = useMemo(() => {
    const q = normalizeSearchText(searchQuery);
    return allEntries.filter((entry) => {
      if (categoryFilter !== 'ALL' && entry.category !== categoryFilter) return false;
      if (!q) return true;
      return entry.searchBlob.includes(q);
    });
  }, [allEntries, categoryFilter, searchQuery]);

  const groupedByLetter = useMemo(() => {
    const map = new Map<string, AcademixAZEntry[]>();
    for (const item of filteredEntries) {
      const letter = getEditorialLetter(item.title, isEn);
      if (!map.has(letter)) map.set(letter, []);
      map.get(letter)!.push(item);
    }
    return Array.from(map.entries()).sort((a, b) => {
      if (a[0] === '#') return 1;
      if (b[0] === '#') return -1;
      return a[0].localeCompare(b[0], isEn ? 'en-US' : 'tr-TR');
    });
  }, [filteredEntries, isEn]);

  const isSearching = searchQuery.trim().length > 0;
  const firstAvailableLetter = groupedByLetter[0]?.[0];

  const isLetterOpen = (letter: string): boolean => {
    if (isSearching) return true;
    if (letter in expandedLetters) return expandedLetters[letter];
    if (activeLetterJump) return activeLetterJump === letter;
    return letter === firstAvailableLetter;
  };

  const toggleLetter = (letter: string) => {
    const currentlyOpen = isLetterOpen(letter);
    setExpandedLetters((prev) => ({ ...prev, [letter]: !currentlyOpen }));
  };

  const handleJumpLetter = (letter: string) => {
    setActiveLetterJump(letter);
    setExpandedLetters((prev) => ({ ...prev, [letter]: true }));
  };

  const CATEGORY_BUTTONS: Array<{ id: AcademixAZCategory; tr: string; en: string }> = [
    { id: 'ALL', tr: 'Tümü', en: 'All' },
    { id: 'disorders', tr: 'Bozukluklar', en: 'Disorders' },
    { id: 'medications', tr: 'İlaçlar', en: 'Medications' },
    { id: 'symptoms', tr: 'Belirtiler A–Z', en: 'Symptoms A–Z' },
    { id: 'neuropsychiatry', tr: 'Nöropsikiyatri', en: 'Neuropsychiatry' },
    { id: 'references', tr: 'Akademik Kaynaklar', en: 'References' }
  ];

  const CAT_LABELS: Record<Exclude<AcademixAZCategory, 'ALL'>, { tr: string; en: string }> = {
    disorders: { tr: 'Tanı', en: 'Disorder' },
    medications: { tr: 'İlaç', en: 'Medication' },
    symptoms: { tr: 'A–Z Kavram', en: 'Symptom A–Z' },
    neuropsychiatry: { tr: 'Nöropsikiyatri', en: 'Neuropsychiatry' },
    references: { tr: 'Kaynak', en: 'Reference' }
  };

  return (
    <section
      aria-label={isEn ? 'A–Z Academic Index' : 'A–Z Akademik Dizin'}
      className="space-y-5"
    >
      {/* Search + Category Filters */}
      <div className="rounded-xl border border-[#303640] bg-[#161B22] p-4 space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#8B949E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label={
                isEn
                  ? 'Filter A–Z academic index'
                  : 'A–Z akademik dizinde ara'
              }
              placeholder={
                isEn
                  ? 'Search disorders, medications, symptoms, neuropsychiatry or references...'
                  : 'Bozukluk, ilaç, belirti, nöropsikiyatri veya akademik kaynak ara...'
              }
              className="w-full min-h-[42px] pl-10 pr-3 py-2 rounded-lg bg-[#0D1117] border border-[#303640] text-sm text-[#F5F7FA] placeholder:text-[#6E7681] focus:outline-none focus:border-[#58A6FF] focus-visible:ring-2 focus-visible:ring-[#58A6FF]/40"
            />
          </div>

          <div className="text-xs font-mono text-[#8B949E] tabular-nums shrink-0">
            {filteredEntries.length} {isEn ? 'indexed records' : 'kayıtlı başlık'}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_BUTTONS.map((btn) => {
            const active = categoryFilter === btn.id;
            return (
              <button
                key={btn.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategoryFilter(btn.id)}
                className={`min-h-[34px] px-3 py-1 rounded-lg border text-xs transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58A6FF] ${
                  active
                    ? 'bg-[#1F2A3C] border-[#58A6FF] text-[#F5F7FA] font-medium'
                    : 'bg-[#0D1117] border-[#303640] text-[#8B949E] hover:text-[#F5F7FA]'
                }`}
              >
                {isEn ? btn.en : btn.tr}
              </button>
            );
          })}
        </div>

        {/* Horizontal Letter Jump Bar */}
        <div
          role="navigation"
          aria-label={isEn ? 'Alphabetical jump bar' : 'Alfabetik harf dizini'}
          className="flex flex-wrap gap-1 pt-2 border-t border-[#303640]"
        >
          {groupedByLetter.map(([letter, items]) => {
            const active = isLetterOpen(letter);
            return (
              <button
                key={letter}
                type="button"
                onClick={() => handleJumpLetter(letter)}
                title={`${letter} (${items.length})`}
                className={`min-w-[32px] min-h-[32px] px-2 rounded-md border text-xs font-mono transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58A6FF] ${
                  active
                    ? 'bg-[#22D3EE]/15 border-[#22D3EE] text-[#22D3EE] font-semibold'
                    : 'bg-[#0D1117] border-[#303640] text-[#C9D1D9] hover:border-[#8B949E]'
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </div>

      {/* Collapsible Editorial Letter Sections */}
      {groupedByLetter.length === 0 ? (
        <div className="rounded-xl border border-[#303640] bg-[#161B22] p-8 text-center text-sm text-[#8B949E]">
          {isEn
            ? 'No academic records matched your filter.'
            : 'Filtrenizle eşleşen akademik kayıt bulunamadı.'}
        </div>
      ) : (
        <div className="space-y-3">
          {groupedByLetter.map(([letter, items]) => {
            const open = isLetterOpen(letter);
            return (
              <div
                key={letter}
                className="rounded-xl border border-[#303640] bg-[#161B22] overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => toggleLetter(letter)}
                  className="w-full min-h-[52px] px-4 sm:px-5 py-3 flex items-center justify-between gap-4 text-left hover:bg-[#1C222B] transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58A6FF]"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F7FA] leading-none">
                      {letter}
                    </span>
                    <span className="font-mono text-xs text-[#8B949E] tabular-nums">
                      {items.length} {isEn ? 'entries' : 'kayıt'}
                    </span>
                  </div>
                  {open ? (
                    <ChevronUp className="w-4 h-4 text-[#8B949E]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#8B949E]" aria-hidden="true" />
                  )}
                </button>

                {open && (
                  <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-[#303640] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {items.map((entry) => {
                      const href = getRoutePath(
                        entry.portal,
                        entry.section,
                        entry.targetId,
                        lang
                      );
                      const catLabel = isEn
                        ? CAT_LABELS[entry.category].en
                        : CAT_LABELS[entry.category].tr;

                      return (
                        <div
                          key={entry.id}
                          className="rounded-lg border border-[#303640] bg-[#0D1117] px-3 py-2.5 flex items-start justify-between gap-2 hover:border-[#58A6FF] transition-colors motion-reduce:transition-none"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="text-[10px] font-mono uppercase tracking-wider text-[#22D3EE]">
                              {catLabel}
                            </div>
                            <a
                              href={href}
                              onClick={(e) => {
                                e.preventDefault();
                                onNavigatePortal(
                                  entry.portal,
                                  entry.section,
                                  entry.targetId
                                );
                              }}
                              className="block text-xs font-medium text-[#F5F7FA] hover:text-[#58A6FF] truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58A6FF] rounded"
                            >
                              {entry.title}
                            </a>
                            <div className="text-[11px] text-[#8B949E] truncate">
                              {entry.subtitle}
                            </div>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            {onOpenConstellation && entry.constellationNodeId && (
                              <button
                                type="button"
                                onClick={() =>
                                  onOpenConstellation(entry.constellationNodeId)
                                }
                                title={
                                  isEn
                                    ? 'Open in Evidence Constellation'
                                    : 'Kanıt Ağında Aç'
                                }
                                className="p-1.5 rounded-md text-[#8B949E] hover:text-[#22D3EE] hover:bg-[#161B22] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                              >
                                <Network className="w-3.5 h-3.5" aria-hidden="true" />
                              </button>
                            )}
                            <a
                              href={href}
                              onClick={(e) => {
                                e.preventDefault();
                                onNavigatePortal(
                                  entry.portal,
                                  entry.section,
                                  entry.targetId
                                );
                              }}
                              aria-label={entry.title}
                              className="p-1.5 rounded-md text-[#8B949E] hover:text-[#F5F7FA] hover:bg-[#161B22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#58A6FF]"
                            >
                              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default AcademixAZIndex;
