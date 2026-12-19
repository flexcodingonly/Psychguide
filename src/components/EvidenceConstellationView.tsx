import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Compass,
  Filter,
  Focus,
  Layers,
  List,
  Network,
  Plus,
  RotateCcw,
  Search,
  Sparkles
} from 'lucide-react';
import type { NavSection, UserPortalMode } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { getRoutePath } from '../utils/routeCore';
import {
  CONSTELLATION_CATEGORY_META,
  ConstellationCategory,
  ConstellationNeighbor,
  ConstellationNode,
  DEFAULT_CONSTELLATION_NODE_ID,
  getConstellationEgoNetwork,
  getConstellationSnapshot,
  resolveConstellationNodeId,
  searchConstellationNodes
} from '../data/evidenceConstellationData';

const CATEGORY_ORDER: ConstellationCategory[] = [
  'disorder',
  'symptom',
  'medication',
  'neurobiology',
  'treatment',
  'tool',
  'guideline',
  'reference'
];

const FLAGSHIP_CENTER_IDS = [
  'disorder:mdd',
  'disorder:bipolar',
  'disorder:schizophrenia',
  'medication:lithium',
  'medication:sertraline',
  'medication:clozapine',
  'neuropsych:np-g1',
  'symptom:anhedonia'
];

interface EvidenceConstellationViewProps {
  initialNodeId?: string;
  embedded?: boolean;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onSyncNodeId?: (nodeId: string) => void;
}

interface PositionedNeighbor {
  item: ConstellationNeighbor;
  x: number;
  y: number;
  angleRad: number;
}

export const EvidenceConstellationView: React.FC<EvidenceConstellationViewProps> = ({
  initialNodeId,
  embedded = false,
  onNavigatePortal,
  onSyncNodeId
}) => {
  const { lang, isEn } = useLanguage();
  const snapshot = useMemo(() => getConstellationSnapshot(), []);

  const initialResolution = useMemo(() => {
    if (!initialNodeId || !initialNodeId.trim()) {
      return { nodeId: DEFAULT_CONSTELLATION_NODE_ID, unresolvedRef: null as string | null };
    }
    const resolved = resolveConstellationNodeId(initialNodeId);
    return resolved
      ? { nodeId: resolved, unresolvedRef: null as string | null }
      : { nodeId: DEFAULT_CONSTELLATION_NODE_ID, unresolvedRef: initialNodeId.trim() };
  }, [initialNodeId]);

  const [centerNodeId, setCenterNodeId] = useState<string>(initialResolution.nodeId);
  const [unresolvedNodeRef, setUnresolvedNodeRef] = useState<string | null>(
    initialResolution.unresolvedRef
  );
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCatFilter, setSearchCatFilter] = useState<ConstellationCategory | 'ALL'>('ALL');
  const [activeGroups, setActiveGroups] = useState<Set<ConstellationCategory>>(
    () => new Set(CATEGORY_ORDER)
  );
  const [neighborLimit, setNeighborLimit] = useState<number>(16);
  const [viewMode, setViewMode] = useState<'list' | 'graph'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'list' : 'graph'
  );

  useEffect(() => {
    if (!initialNodeId || !initialNodeId.trim()) {
      setCenterNodeId(DEFAULT_CONSTELLATION_NODE_ID);
      setUnresolvedNodeRef(null);
      setSelectedEdgeId(null);
      setNeighborLimit(16);
      return;
    }
    const resolved = resolveConstellationNodeId(initialNodeId);
    if (resolved) {
      setCenterNodeId(resolved);
      setUnresolvedNodeRef(null);
    } else {
      setUnresolvedNodeRef(initialNodeId.trim());
    }
    setSelectedEdgeId(null);
    setNeighborLimit(16);
  }, [initialNodeId]);

  const handleSelectCenter = (nextId: string) => {
    const resolved = resolveConstellationNodeId(nextId);
    if (!resolved) {
      setUnresolvedNodeRef(nextId);
      setSelectedEdgeId(null);
      return;
    }
    setUnresolvedNodeRef(null);
    setCenterNodeId(resolved);
    setSelectedEdgeId(null);
    setNeighborLimit(16);
    onSyncNodeId?.(resolved);
  };

  const ego = useMemo(
    () =>
      getConstellationEgoNetwork(centerNodeId, {
        allowedGroups: activeGroups,
        limit: neighborLimit
      }),
    [centerNodeId, activeGroups, neighborLimit]
  );

  const searchResults = useMemo(
    () => searchConstellationNodes(searchQuery, lang, searchCatFilter, 18),
    [searchQuery, lang, searchCatFilter]
  );

  // Group counts for ALL neighbors around the active center node
  const neighborGroupCounts = useMemo(() => {
    const counts: Record<ConstellationCategory, number> = {
      disorder: 0,
      symptom: 0,
      medication: 0,
      neurobiology: 0,
      treatment: 0,
      tool: 0,
      guideline: 0,
      reference: 0
    };
    const all = snapshot.adjacency.get(ego.centerNode.id) || [];
    for (const n of all) {
      counts[n.node.group] += 1;
    }
    return counts;
  }, [snapshot, ego.centerNode.id]);

  // SVG radial placement grouped cleanly around the center node
  const positionedNeighbors = useMemo<PositionedNeighbor[]>(() => {
    const items = ego.visibleNeighbors;
    if (items.length === 0) return [];

    // Group items consistently by CATEGORY_ORDER so related disciplines cluster visually
    const ordered = [...items].sort(
      (a, b) => CATEGORY_ORDER.indexOf(a.node.group) - CATEGORY_ORDER.indexOf(b.node.group)
    );

    const cx = 380;
    const cy = 230;
    const n = ordered.length;
    return ordered.map((item, idx) => {
      const angle = (idx / n) * Math.PI * 2 - Math.PI / 2;
      // Gentle two-ring alternation when >= 12 nodes so text stays uncluttered
      const radius = n > 11 ? (idx % 2 === 0 ? 170 : 124) : 148;
      return {
        item,
        x: Math.round(cx + Math.cos(angle) * radius),
        y: Math.round(cy + Math.sin(angle) * radius),
        angleRad: angle
      };
    });
  }, [ego.visibleNeighbors]);

  const inspectedNeighbor = useMemo(
    () =>
      selectedEdgeId
        ? ego.visibleNeighbors.find((n) => n.edge.id === selectedEdgeId) || null
        : null,
    [selectedEdgeId, ego.visibleNeighbors]
  );

  const inspectedNode: ConstellationNode = inspectedNeighbor
    ? inspectedNeighbor.node
    : ego.centerNode;

  const toggleGroupFilter = (cat: ConstellationCategory) => {
    setActiveGroups((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) {
        if (next.size > 1) next.delete(cat);
      } else {
        next.add(cat);
      }
      return next;
    });
  };

  const resetView = () => {
    setActiveGroups(new Set(CATEGORY_ORDER));
    setNeighborLimit(16);
    setSelectedEdgeId(null);
  };

  const getNodeLabel = (node: ConstellationNode) => (isEn ? node.labelEn : node.labelTr);
  const getNodeSubtitle = (node: ConstellationNode) => (isEn ? node.subtitleEn : node.subtitleTr);

  const buildNodeHref = (node: ConstellationNode) =>
    getRoutePath(node.portal, node.section, node.targetId, lang);

  const handleOpenCanonical = (node: ConstellationNode) => {
    onNavigatePortal(node.portal, node.section, node.targetId);
  };

  const groupedList = useMemo(() => {
    const map = new Map<ConstellationCategory, ConstellationNeighbor[]>();
    for (const cat of CATEGORY_ORDER) {
      map.set(cat, []);
    }
    for (const nb of ego.visibleNeighbors) {
      map.get(nb.node.group)?.push(nb);
    }
    return CATEGORY_ORDER.map((cat) => ({
      cat,
      meta: CONSTELLATION_CATEGORY_META[cat],
      items: map.get(cat) || []
    })).filter((g) => g.items.length > 0);
  }, [ego.visibleNeighbors]);

  return (
    <section
      aria-label={isEn ? 'Evidence Constellation' : 'Kanıt Ağı'}
      className={`${
        embedded
          ? 'rounded-2xl border border-[#24324D] bg-[#080E1A] p-4 sm:p-6'
          : 'w-full bg-[#080E1A] text-[#F8FAFC] border-b border-[#1E293B]'
      }`}
    >
      <div className={embedded ? 'space-y-5' : 'max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6'}>
        {/* Header Bar */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#1E293B] pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE]">
              <Network className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                {isEn
                  ? 'ACADEMIX · SCIENTIFIC KNOWLEDGE CONSTELLATION'
                  : 'ACADEMIX · BİLİMSEL KANIT VE İLİŞKİ AĞI'}
              </span>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold tracking-tight text-[#F8FAFC]">
              {isEn ? 'Evidence Constellation' : 'Kanıt Ağı'}
            </h1>
            <p className="text-sm text-[#94A3B8] leading-relaxed">
              {isEn
                ? 'Explore verified relationships across psychiatric disorders, symptoms, medications, neurobiology, clinical tools, guidelines, and academic references without leaving the canonical clinical record.'
                : 'Psikiyatrik bozukluklar, belirtiler, ilaçlar, nörobiyoloji, klinik araçlar, kılavuzlar ve akademik kaynaklar arasındaki doğrulanmış ilişkileri bütüncül ağ haritasında inceleyin.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-3 py-1.5 rounded-lg bg-[#0F172A] border border-[#24324D] font-mono text-[#CBD5E1] tabular-nums">
              {snapshot.allNodes.length} {isEn ? 'connected nodes' : 'bağlı düğüm'} · {snapshot.edges.length}{' '}
              {isEn ? 'links' : 'bağlantı'}
            </span>
            {!embedded && (
              <button
                type="button"
                onClick={() => onNavigatePortal('evidence_hub')}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-[#111C33] border border-[#29354B] text-[#E2E8F0] hover:border-[#22D3EE] transition-colors motion-reduce:transition-none cursor-pointer inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
              >
                <Compass className="w-3.5 h-3.5 text-[#22D3EE]" aria-hidden="true" />
                <span>{isEn ? 'Evidence Hub' : 'Kanıt Merkezi'}</span>
              </button>
            )}
          </div>
        </header>

        {/* Central Node Search & Quick Anchors */}
        <div className="rounded-xl border border-[#1E293B] bg-[#0B1221] p-4 space-y-3">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
            <div className="lg:col-span-6 relative">
              <Search
                className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label={
                  isEn
                    ? 'Search disorders, medications, symptoms or references'
                    : 'Bozukluk, ilaç, belirti veya akademik kaynak ara'
                }
                placeholder={
                  isEn
                    ? 'Select central node: disorder, medication, symptom, neurobiology, guideline...'
                    : 'Merkez düğüm seçin: bozukluk, ilaç, belirti, nörobiyoloji, kılavuz...'
                }
                className="w-full min-h-[42px] pl-10 pr-3 py-2 rounded-lg bg-[#080E1A] border border-[#29354B] text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#22D3EE] focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50"
              />
            </div>

            <div className="lg:col-span-3">
              <select
                value={searchCatFilter}
                onChange={(e) =>
                  setSearchCatFilter(e.target.value as ConstellationCategory | 'ALL')
                }
                aria-label={isEn ? 'Filter central node domain' : 'Merkez düğüm alanı filtresi'}
                className="w-full min-h-[42px] px-3 py-2 rounded-lg bg-[#080E1A] border border-[#29354B] text-xs text-[#E2E8F0] focus:outline-none focus:border-[#22D3EE] focus-visible:ring-2 focus-visible:ring-[#22D3EE]/50"
              >
                <option value="ALL">
                  {isEn ? 'All Domains (8 Categories)' : 'Tüm Alanlar (8 Kategori)'}
                </option>
                {CATEGORY_ORDER.map((cat) => (
                  <option key={cat} value={cat}>
                    {isEn
                      ? CONSTELLATION_CATEGORY_META[cat].labelEn
                      : CONSTELLATION_CATEGORY_META[cat].labelTr}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3 flex flex-wrap items-center justify-end gap-2">
              <div
                role="group"
                aria-label={isEn ? 'Constellation display mode' : 'Görünüm modu'}
                className="inline-flex p-0.5 rounded-lg bg-[#080E1A] border border-[#29354B]"
              >
                <button
                  type="button"
                  aria-pressed={viewMode === 'list'}
                  onClick={() => setViewMode('list')}
                  className={`min-h-[38px] px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                    viewMode === 'list'
                      ? 'bg-[#172542] text-[#22D3EE]'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <List className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEn ? 'List' : 'Liste'}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'graph'}
                  onClick={() => setViewMode('graph')}
                  className={`min-h-[38px] px-2.5 py-1 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                    viewMode === 'graph'
                      ? 'bg-[#172542] text-[#22D3EE]'
                      : 'text-[#94A3B8] hover:text-white'
                  }`}
                >
                  <Network className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{isEn ? 'Graph' : 'Ağ'}</span>
                </button>
              </div>
              <button
                type="button"
                onClick={resetView}
                className="min-h-[40px] px-3 py-1.5 rounded-lg bg-[#111C33] border border-[#29354B] text-xs text-[#CBD5E1] hover:text-white hover:border-[#818CF8] transition-colors motion-reduce:transition-none cursor-pointer inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isEn ? 'Reset Filters' : 'Sıfırla'}</span>
              </button>
            </div>
          </div>

          {/* Search dropdown / quick flagship bar */}
          {searchQuery.trim().length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 pt-2 border-t border-[#1E293B]">
              {searchResults.length === 0 ? (
                <p className="text-xs text-[#94A3B8] col-span-full py-2">
                  {isEn
                    ? 'No matching connected nodes found.'
                    : 'Eşleşen bağlantılı düğüm bulunamadı.'}
                </p>
              ) : (
                searchResults.map((node) => {
                  const meta = CONSTELLATION_CATEGORY_META[node.group];
                  const isActive = node.id === ego.centerNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => {
                        handleSelectCenter(node.id);
                        setSearchQuery('');
                      }}
                      className={`text-left px-3 py-2.5 rounded-lg border transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                        isActive
                          ? 'bg-[#172542] border-[#22D3EE]'
                          : 'bg-[#080E1A] border-[#1E293B] hover:border-[#818CF8]'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-wider text-[#94A3B8]">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: meta.accentHex }}
                          aria-hidden="true"
                        />
                        <span>{isEn ? meta.labelEn : meta.labelTr}</span>
                      </div>
                      <div className="text-xs font-medium text-[#F8FAFC] truncate mt-0.5">
                        {getNodeLabel(node)}
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
              <span className="text-[#64748B] font-mono uppercase tracking-wider mr-1 inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#A78BFA]" aria-hidden="true" />
                {isEn ? 'Quick anchors:' : 'Hızlı odak:'}
              </span>
              {FLAGSHIP_CENTER_IDS.map((fid) => {
                const node = snapshot.nodesById.get(fid);
                if (!node) return null;
                const active = ego.centerNode.id === node.id;
                return (
                  <button
                    key={fid}
                    type="button"
                    onClick={() => handleSelectCenter(fid)}
                    className={`min-h-[32px] px-2.5 py-1 rounded-md border text-xs transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                      active
                        ? 'bg-[#172542] border-[#22D3EE] text-[#22D3EE] font-medium'
                        : 'bg-[#080E1A] border-[#1E293B] text-[#CBD5E1] hover:border-[#818CF8]'
                    }`}
                  >
                    {getNodeLabel(node)}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* 8-Domain Filter Controls */}
        <div
          role="group"
          aria-label={isEn ? 'Filter neighbor categories' : 'Komşu kategori filtreleri'}
          className="flex flex-wrap items-center gap-2"
        >
          <span className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-[#94A3B8] mr-1">
            <Filter className="w-3.5 h-3.5" aria-hidden="true" />
            {isEn ? 'Domains:' : 'Katmanlar:'}
          </span>
          {CATEGORY_ORDER.map((cat) => {
            const meta = CONSTELLATION_CATEGORY_META[cat];
            const active = activeGroups.has(cat);
            const count = neighborGroupCounts[cat];
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => toggleGroupFilter(cat)}
                className={`min-h-[34px] px-2.5 py-1 rounded-lg border text-xs inline-flex items-center gap-1.5 transition-colors motion-reduce:transition-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                  active
                    ? 'bg-[#111C33] border-[#334155] text-[#F8FAFC]'
                    : 'bg-[#080E1A] border-[#1E293B] text-[#64748B] opacity-70 hover:opacity-100'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: meta.accentHex }}
                  aria-hidden="true"
                />
                <span>{isEn ? meta.labelEn : meta.labelTr}</span>
                <span className="font-mono text-[10px] text-[#94A3B8] tabular-nums">
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {unresolvedNodeRef && (
          <div
            role="status"
            className="rounded-xl border border-[#7C2D12] bg-[#1E1410] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#FDE68A]"
          >
            <div>
              <span className="font-semibold">
                {isEn
                  ? 'Requested node reference not found:'
                  : 'İstenen kanıt ağı düğümü bulunamadı:'}
              </span>{' '}
              <code className="font-mono text-[#FCA5A5]">{unresolvedNodeRef}</code>
              <span className="text-[#CBD5E1] ml-1.5">
                {isEn
                  ? 'Select a node above or return to the default focus.'
                  : 'Yukarıdan bir düğüm seçin veya varsayılan odağa dönün.'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handleSelectCenter(DEFAULT_CONSTELLATION_NODE_ID)}
              className="min-h-[34px] px-3 py-1 rounded-lg bg-[#172542] border border-[#334155] text-[#22D3EE] hover:border-[#22D3EE] cursor-pointer font-medium"
            >
              {isEn ? 'Open Default Focus' : 'Varsayılan Odağı Aç'}
            </button>
          </div>
        )}

        {/* Main Split: Lightweight SVG Constellation + Node Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* SVG Canvas (Graph mode) */}
          {viewMode === 'graph' && (
          <div className="lg:col-span-8 rounded-2xl border border-[#1E293B] bg-[#0B1221] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#1E293B] text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{
                    backgroundColor:
                      CONSTELLATION_CATEGORY_META[ego.centerNode.group].accentHex
                  }}
                  aria-hidden="true"
                />
                <span className="font-medium text-[#F8FAFC] truncate">
                  {getNodeLabel(ego.centerNode)}
                </span>
                <span className="text-[#64748B] font-mono tabular-nums shrink-0">
                  ({ego.visibleNeighbors.length}/{ego.totalFilteredCount})
                </span>
              </div>

              {ego.hasMore && (
                <button
                  type="button"
                  onClick={() => setNeighborLimit((n) => n + 8)}
                  className="min-h-[32px] px-2.5 py-1 rounded-md bg-[#172542] border border-[#334155] text-[#22D3EE] hover:border-[#22D3EE] text-[11px] font-medium inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  <Plus className="w-3 h-3" aria-hidden="true" />
                  <span>{isEn ? 'Expand (+8 nodes)' : 'Genişlet (+8 düğüm)'}</span>
                </button>
              )}
            </div>

            <div className="relative p-2 sm:p-4">
              <svg
                viewBox="0 0 760 460"
                role="img"
                aria-label={
                  isEn
                    ? `Evidence constellation centered on ${ego.centerNode.labelEn}`
                    : `${ego.centerNode.labelTr} merkezli bilimsel kanıt ağı`
                }
                className="w-full h-auto max-h-[470px] select-none"
              >
                <defs>
                  <radialGradient id="constellationGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.22" />
                    <stop offset="60%" stopColor="#312E81" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#080E1A" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Subtle deep space field & concentric orbital rings */}
                <rect x="0" y="0" width="760" height="460" fill="#080E1A" rx="12" />
                <circle cx="380" cy="230" r="215" fill="url(#constellationGlow)" />
                <circle
                  cx="380"
                  cy="230"
                  r="124"
                  fill="none"
                  stroke="#1E293B"
                  strokeDasharray="3 5"
                  strokeWidth="1"
                />
                <circle
                  cx="380"
                  cy="230"
                  r="170"
                  fill="none"
                  stroke="#1E293B"
                  strokeDasharray="2 6"
                  strokeWidth="1"
                />

                {/* Connecting Lines */}
                {positionedNeighbors.map(({ item, x, y }) => {
                  const accent = CONSTELLATION_CATEGORY_META[item.node.group].accentHex;
                  const isSelected = selectedEdgeId === item.edge.id;
                  return (
                    <line
                      key={`line-${item.edge.id}`}
                      x1={380}
                      y1={230}
                      x2={x}
                      y2={y}
                      stroke={isSelected ? '#22D3EE' : accent}
                      strokeOpacity={isSelected ? 0.9 : 0.36}
                      strokeWidth={isSelected ? 2.2 : 1.2}
                    />
                  );
                })}

                {/* Neighbor Nodes */}
                {positionedNeighbors.map(({ item, x, y }) => {
                  const accent = CONSTELLATION_CATEGORY_META[item.node.group].accentHex;
                  const isSelected = selectedEdgeId === item.edge.id;
                  const rawLabel = getNodeLabel(item.node);
                  const shortLabel =
                    rawLabel.length > 22 ? `${rawLabel.slice(0, 20)}…` : rawLabel;
                  const textAnchor =
                    x > 410 ? 'start' : x < 350 ? 'end' : 'middle';
                  const dx = x > 410 ? 12 : x < 350 ? -12 : 0;
                  const dy = y > 245 ? 18 : y < 215 ? -12 : 4;

                  return (
                    <g
                      key={item.edge.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${rawLabel} — ${
                        isEn ? item.edge.relationLabelEn : item.edge.relationLabelTr
                      }`}
                      onClick={() => setSelectedEdgeId(item.edge.id)}
                      onDoubleClick={() => handleSelectCenter(item.node.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedEdgeId(item.edge.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={isSelected ? 15 : 11}
                        fill={accent}
                        fillOpacity={isSelected ? 0.24 : 0.12}
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r={isSelected ? 7.5 : 5.5}
                        fill={accent}
                        stroke={isSelected ? '#F8FAFC' : '#080E1A'}
                        strokeWidth={isSelected ? 2 : 1.5}
                      />
                      <text
                        x={x + dx}
                        y={y + dy}
                        textAnchor={textAnchor}
                        fill={isSelected ? '#F8FAFC' : '#CBD5E1'}
                        fontSize="10.5"
                        fontFamily="ui-sans-serif, system-ui, sans-serif"
                        fontWeight={isSelected ? 600 : 500}
                      >
                        {shortLabel}
                      </text>
                    </g>
                  );
                })}

                {/* Central Active Node */}
                <g
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedEdgeId(null)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedEdgeId(null);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <circle
                    cx={380}
                    cy={230}
                    r={32}
                    fill={CONSTELLATION_CATEGORY_META[ego.centerNode.group].accentHex}
                    fillOpacity={0.18}
                  />
                  <circle
                    cx={380}
                    cy={230}
                    r={17}
                    fill="#0F172A"
                    stroke="#22D3EE"
                    strokeWidth={2.5}
                  />
                  <circle
                    cx={380}
                    cy={230}
                    r={7}
                    fill="#22D3EE"
                  />
                  <rect
                    x={275}
                    y={254}
                    width={210}
                    height={26}
                    rx={6}
                    fill="#0B1221"
                    fillOpacity={0.92}
                    stroke="#29354B"
                    strokeWidth={1}
                  />
                  <text
                    x={380}
                    y={271}
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="11.5"
                    fontWeight={600}
                  >
                    {(() => {
                      const cLabel = getNodeLabel(ego.centerNode);
                      return cLabel.length > 28 ? `${cLabel.slice(0, 26)}…` : cLabel;
                    })()}
                  </text>
                </g>
              </svg>
            </div>
          </div>
          )}

          {/* Right Inspector Card (spans full width in List mode so Directory & Inspector sit cleanly) */}
          <aside
            className={`${
              viewMode === 'list' ? 'lg:col-span-12' : 'lg:col-span-4'
            } rounded-2xl border border-[#1E293B] bg-[#0B1221] p-5 space-y-4`}
          >
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-wider">
              <span
                className="inline-flex items-center gap-1.5 font-semibold"
                style={{ color: CONSTELLATION_CATEGORY_META[inspectedNode.group].accentHex }}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{
                    backgroundColor:
                      CONSTELLATION_CATEGORY_META[inspectedNode.group].accentHex
                  }}
                  aria-hidden="true"
                />
                {isEn
                  ? CONSTELLATION_CATEGORY_META[inspectedNode.group].labelEn
                  : CONSTELLATION_CATEGORY_META[inspectedNode.group].labelTr}
              </span>
              <span className="text-[#64748B]">
                {inspectedNeighbor
                  ? isEn
                    ? 'Connected Node'
                    : 'Bağlı Düğüm'
                  : isEn
                  ? 'Central Focus'
                  : 'Merkez Odak'}
              </span>
            </div>

            <div className="space-y-1.5">
              <h2 className="font-serif text-lg font-semibold text-[#F8FAFC] leading-snug">
                {getNodeLabel(inspectedNode)}
              </h2>
              <p className="text-xs text-[#94A3B8]">{getNodeSubtitle(inspectedNode)}</p>
            </div>

            {inspectedNeighbor && (
              <div className="p-3 rounded-xl bg-[#080E1A] border border-[#1E293B] space-y-1 text-xs">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#22D3EE]">
                  {isEn ? 'Relationship Basis' : 'İlişki Türü'}
                </div>
                <div className="font-medium text-[#E2E8F0]">
                  {isEn
                    ? inspectedNeighbor.edge.relationLabelEn
                    : inspectedNeighbor.edge.relationLabelTr}
                </div>
                <div className="text-[11px] text-[#64748B] font-mono">
                  {isEn ? 'Registry: ' : 'Kaynak Veri: '}
                  {inspectedNeighbor.edge.sourceDataset}
                </div>
              </div>
            )}

            <div className="flex flex-col gap-2 pt-1">
              {inspectedNeighbor && (
                <button
                  type="button"
                  onClick={() => handleSelectCenter(inspectedNode.id)}
                  className="w-full min-h-[40px] px-3.5 py-2 rounded-lg bg-[#172542] border border-[#334155] text-xs font-medium text-[#22D3EE] hover:border-[#22D3EE] transition-colors motion-reduce:transition-none cursor-pointer inline-flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                >
                  <Focus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>
                    {isEn ? 'Re-Center Constellation Here' : 'Bu Düğümü Merkeze Al'}
                  </span>
                </button>
              )}

              <a
                href={buildNodeHref(inspectedNode)}
                onClick={(e) => {
                  e.preventDefault();
                  handleOpenCanonical(inspectedNode);
                }}
                className="w-full min-h-[40px] px-3.5 py-2 rounded-lg bg-[#1E293B] border border-[#334155] text-xs font-medium text-[#F8FAFC] hover:bg-[#27354A] transition-colors motion-reduce:transition-none inline-flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#818CF8]"
              >
                <span>
                  {isEn ? 'Open Canonical Record' : 'İlgili Sayfaya Git'}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-3 border-t border-[#1E293B] text-[11px] text-[#94A3B8] leading-relaxed">
              {isEn
                ? 'All edges originate from curated clinical connections, guidelines, neurobiology links, and validated citation registries. Unverified causal links are never inferred.'
                : 'Tüm bağlantılar küratörlü klinik ilişkiler, kılavuzlar, nörobiyoloji eşleşmeleri ve doğrulanmış kaynak dizinlerinden türetilir; doğrulanmamış nedensellik üretilmez.'}
            </div>
          </aside>
        </div>

        {/* Accessible Structured Relationship Directory */}
        <div className="rounded-2xl border border-[#1E293B] bg-[#0B1221] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[#F8FAFC] inline-flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#818CF8]" aria-hidden="true" />
              <span>
                {isEn
                  ? 'Structured Relationship Directory (Accessible List)'
                  : 'Yapılandırılmış İlişki Dizini (Erişilebilir Liste)'}
              </span>
            </h2>
            <span className="text-xs font-mono text-[#94A3B8] tabular-nums">
              {groupedList.length} {isEn ? 'active domains' : 'aktif alan'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {groupedList.map(({ cat, meta, items }) => (
              <div
                key={cat}
                className="rounded-xl border border-[#1E293B] bg-[#080E1A] p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#1E293B] pb-2">
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#E2E8F0]">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: meta.accentHex }}
                      aria-hidden="true"
                    />
                    {isEn ? meta.labelEn : meta.labelTr}
                  </span>
                  <span className="font-mono text-[11px] text-[#94A3B8] tabular-nums">
                    {items.length}
                  </span>
                </div>

                <ul className="space-y-1.5">
                  {items.map(({ node, edge }) => {
                    const isFocused = selectedEdgeId === edge.id;
                    return (
                      <li
                        key={edge.id}
                        className={`rounded-lg border px-2.5 py-2 transition-colors motion-reduce:transition-none ${
                          isFocused
                            ? 'bg-[#172542] border-[#22D3EE]'
                            : 'bg-[#0B1221] border-[#1E293B]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedEdgeId(edge.id)}
                            className="text-left text-xs font-medium text-[#F8FAFC] hover:text-[#22D3EE] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] rounded"
                          >
                            {getNodeLabel(node)}
                          </button>

                          <a
                            href={buildNodeHref(node)}
                            onClick={(e) => {
                              e.preventDefault();
                              handleOpenCanonical(node);
                            }}
                            aria-label={`${isEn ? 'Open' : 'Aç'}: ${getNodeLabel(node)}`}
                            className="shrink-0 p-1 text-[#94A3B8] hover:text-[#22D3EE] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
                          >
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        </div>
                        <div className="text-[11px] text-[#94A3B8] mt-0.5">
                          {isEn ? edge.relationLabelEn : edge.relationLabelTr}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EvidenceConstellationView;
