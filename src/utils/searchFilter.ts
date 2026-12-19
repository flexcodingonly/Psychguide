import { generateEnRegionalVariants, normalizeSearchText } from './searchNormalization.ts';
import { resolveConfiguredPrimaryDomain } from './domainConfig.ts';
import {
  SECTION_TO_SLUG_TR,
  SECTION_TO_SLUG_EN,
  resolveExperimentalSlugAlias,
  resolvePatientConditionSlugAlias,
  resolveSexualHealthSlugAlias,
  resolveSymptomSlugAlias
} from './routeAliases.ts';
import type { AppLanguage, NavSection, UserPortalMode } from '../types.ts';

export interface SearchIndexRecord {
  id?: string;
  cat?: string;
  catLabel?: string;
  title?: string;
  sub?: string;
  badge?: string;
  portal?: UserPortalMode;
  section?: NavSection;
  targetId?: string;
  terms?: string;
  approved?: boolean;
  reviewStatus?: string;
  // Optional legacy fallback fields
  label?: string;
  path?: string;
  category?: string;
  summary?: string;
  url?: string;
}

export type RoutePathResolver = (
  portal: UserPortalMode,
  section?: NavSection,
  targetId?: string,
  lang?: AppLanguage
) => string;

export function buildStaticRoutePath(
  portal: UserPortalMode,
  section?: NavSection,
  targetId?: string,
  lang: AppLanguage = 'tr',
  extraSymptomPairs?: ReadonlyArray<[string, string]>
): string {
  const isEn = lang === 'en';
  if (portal === 'home') return isEn ? '/en' : '/';
  if (portal === 'explore') return isEn ? '/en/explore' : '/kesfet';
  if (portal === 'resources') return isEn ? '/en/resources' : '/kaynaklar';
  if (portal === 'research') return isEn ? '/en/research' : '/arastirmalar';
  if (portal === 'experimental') {
    const expSlug = targetId ? resolveExperimentalSlugAlias(targetId, lang) : '';
    if (isEn) return expSlug ? `/en/experimental/${encodeURIComponent(expSlug)}` : '/en/experimental';
    return expSlug ? `/deneysel/${encodeURIComponent(expSlug)}` : '/deneysel';
  }
  if (portal === 'about') return isEn ? '/en/about' : '/hakkinda';
  if (portal === 'journey') return isEn ? '/en/journey' : '/hikayemiz';
  if (portal === 'contact') return isEn ? '/en/contact' : '/iletisim';
  if (portal === 'legal') return isEn ? '/en/terms' : '/kullanim-kosullari';
  if (portal === 'child_psychiatry') return isEn ? '/en/child-adolescent-psychiatry' : '/cocuk-ergen-psikiyatrisi';
  if (portal === 'evidence_hub') return isEn ? '/en/evidence-hub' : '/kanit-merkezi';
  if (portal === 'evidence_constellation') return isEn ? '/en/evidence-constellation' : '/kanit-agi';
  if (portal === 'prescribing_assistant') {
    const base = isEn ? '/en/prescribing-assistant' : '/receteleme-asistani';
    return targetId ? `${base}?drug=${encodeURIComponent(targetId)}` : base;
  }
  if (portal === 'medcalc_hub') {
    const base = isEn ? '/en/clinical/medcalc' : '/klinik/hesaplayicilar';
    return targetId ? `${base}/${encodeURIComponent(targetId)}` : base;
  }
  if (portal === 'lab_atlas') {
    const base = isEn ? '/en/clinical/laboratory' : '/klinik/laboratuvar';
    return targetId ? `${base}/${encodeURIComponent(targetId)}` : base;
  }
  if (portal === 'medpsych_nexus') {
    const base = isEn ? '/en/clinical/systemic-medicine' : '/klinik/sistemik-tip';
    return targetId ? `${base}/${encodeURIComponent(targetId)}` : base;
  }
  if (portal === 'adverse_effects') {
    const base = isEn
      ? '/en/psychiatric-side-effects-of-medications'
      : '/ilaclarin-psikiyatrik-yan-etkileri';
    const clean = targetId?.trim().replace(/^\/+|\/+$/g, '');
    return clean ? `${base}/${encodeURIComponent(clean)}` : base;
  }
  if (portal === 'phenomena') {
    const base = isEn ? '/en/phenomena' : '/phenomena';
    const clean = targetId?.trim().replace(/^\/+|\/+$/g, '');
    return clean ? `${base}/${encodeURIComponent(clean)}` : base;
  }
  if (portal === 'psychopedia') {
    return isEn ? '/en/psychopedia' : '/psychopedia';
  }
  if (portal === 'merak') {
    const base = isEn ? '/en/curiosity' : '/merak';
    if (!targetId) return base;
    const clean = targetId.trim().replace(/^\/+|\/+$/g, '');
    if (clean === 'archive' || clean === 'arsiv' || clean === 'archive/page/1' || clean === 'arsiv/sayfa/1') {
      return isEn ? `${base}/archive` : `${base}/arsiv`;
    }
    const pageMatch = clean.match(/^(?:archive|arsiv)\/(?:page|sayfa)\/(\d+)$/i);
    if (pageMatch) {
      return isEn ? `${base}/archive/page/${pageMatch[1]}` : `${base}/arsiv/sayfa/${pageMatch[1]}`;
    }
    return `${base}/${encodeURIComponent(clean)}`;
  }

  if (portal === 'sexual_health') {
    const base = isEn ? '/en/sexuality-and-psychology' : '/cinsellik-ve-psikoloji';
    if (!targetId) return base;
    const localized = resolveSexualHealthSlugAlias(targetId, lang);
    if (localized.startsWith('module/') || localized.startsWith('modul/')) {
      const idx = localized.indexOf('/');
      const prefix = localized.slice(0, idx);
      const modSlug = localized.slice(idx + 1);
      return `${base}/${prefix}/${encodeURIComponent(modSlug)}`;
    }
    return `${base}/${encodeURIComponent(localized)}`;
  }

  if (portal === 'neuropsychiatry') {
    const base = isEn ? '/en/neuropsychiatry' : '/noropsikiyatri';
    if (!targetId) return base;
    const clean = targetId.trim().replace(/^\/+|\/+$/g, '');
    if (clean.startsWith('cat:')) {
      const catCode = clean.slice(4).trim().toUpperCase();
      return catCode ? `${base}?cat=${encodeURIComponent(catCode)}` : base;
    }
    return `${base}/${encodeURIComponent(clean)}`;
  }

  if (portal === 'patient') {
    const base = isEn ? '/en/everyone' : '/bireysel';
    if (!targetId) return base;
    if (targetId === 'hastaliklar' || targetId === 'disorders' || targetId === 'conditions') {
      return isEn ? `${base}/conditions` : `${base}/hastaliklar`;
    }
    if (
      targetId === 'yaklasimlar_bilgiler' ||
      targetId === 'yaklasimlar-ve-bilgiler' ||
      targetId === 'facts-myths'
    ) {
      return isEn ? `${base}/facts-myths` : `${base}/yaklasimlar-ve-bilgiler`;
    }
    if (targetId === 'terapiler' || targetId === 'therapies') {
      return isEn ? `${base}/therapies` : `${base}/terapiler`;
    }
    if (targetId === 'ilaclar_sss' || targetId === 'ilaclar-sss' || targetId === 'medications-faq') {
      return isEn ? `${base}/medications-faq` : `${base}/ilaclar-sss`;
    }
    if (targetId === 'acil_durumlar' || targetId === 'acil-durumlar' || targetId === 'emergency') {
      return isEn ? `${base}/emergency` : `${base}/acil-durumlar`;
    }
    if (targetId === 'belirtiler' || targetId === 'yaygin-sikayetler' || targetId === 'symptoms') {
      return isEn ? `${base}/symptoms` : `${base}/belirtiler`;
    }
    if (targetId.startsWith('belirtiler/') || targetId.startsWith('symptoms/')) {
      const rawSlug = targetId.startsWith('belirtiler/')
        ? targetId.slice('belirtiler/'.length)
        : targetId.slice('symptoms/'.length);
      const slug = resolveSymptomSlugAlias(rawSlug, lang, extraSymptomPairs);
      return isEn
        ? `${base}/symptoms/${encodeURIComponent(slug)}`
        : `${base}/belirtiler/${encodeURIComponent(slug)}`;
    }
    const conditionSlug = resolvePatientConditionSlugAlias(targetId, lang);
    return isEn
      ? `${base}/condition/${encodeURIComponent(conditionSlug)}`
      : `${base}/hastalik/${encodeURIComponent(conditionSlug)}`;
  }

  if (portal === 'psychodynamic') {
    if (isEn) return targetId ? `/en/psychodynamic/article/${encodeURIComponent(targetId)}` : '/en/psychodynamic';
    return targetId ? `/psikodinamik/makale/${encodeURIComponent(targetId)}` : '/psikodinamik';
  }

  if (!section) return isEn ? '/en/clinical' : '/klinik';
  const slug = isEn ? SECTION_TO_SLUG_EN[section] || 'calculators' : SECTION_TO_SLUG_TR[section] || 'tablolar';
  const base = isEn ? '/en/clinical' : '/klinik';
  return targetId ? `${base}/${slug}/${encodeURIComponent(targetId)}` : `${base}/${slug}`;
}

export function isApprovedSearchIndexEntry(entry: SearchIndexRecord): boolean {
  if (
    entry.reviewStatus === 'draft' ||
    entry.reviewStatus === 'reference_only' ||
    entry.reviewStatus === 'unreviewed' ||
    entry.reviewStatus === 'pending_physician_review'
  ) {
    return false;
  }
  if (entry.badge === 'Taslak' || entry.badge === 'Draft') return false;
  return entry.approved === true;
}

export function expandSearchTermsStructured(
  query: string,
  synonymMap: Record<string, string[]> = {}
): { primaryTerms: string[]; synonymTerms: string[] } {
  const norm = normalizeSearchText(query);
  if (!norm) return { primaryTerms: [], synonymTerms: [] };

  const primarySet = new Set<string>([norm]);
  for (const variant of generateEnRegionalVariants(norm)) {
    const vNorm = normalizeSearchText(variant);
    if (vNorm) primarySet.add(vNorm);
  }

  const synonymSet = new Set<string>();
  const addSyns = (syns: string[] | undefined) => {
    if (!Array.isArray(syns)) return;
    for (const syn of syns) {
      const sNorm = normalizeSearchText(syn);
      if (sNorm && !primarySet.has(sNorm)) {
        synonymSet.add(sNorm);
      }
    }
  };

  addSyns(synonymMap[norm]);
  const tokens = norm.split(' ').filter((w) => w.length >= 2);
  for (const token of tokens) {
    addSyns(synonymMap[token]);
  }

  return {
    primaryTerms: Array.from(primarySet),
    synonymTerms: Array.from(synonymSet)
  };
}

export function resolveEntryCanonicalUrl(
  entry: SearchIndexRecord,
  lang: AppLanguage,
  resolveRoutePath: RoutePathResolver = buildStaticRoutePath,
  domain: string = resolveConfiguredPrimaryDomain()
): { path: string; url: string } {
  if (entry.portal) {
    const rel = resolveRoutePath(entry.portal, entry.section, entry.targetId, lang);
    const normalizedRel = rel.startsWith('/') ? rel : `/${rel}`;
    return {
      path: normalizedRel,
      url: `${domain}${normalizedRel === '/' ? '/' : normalizedRel}`
    };
  }
  const relPath = entry.path || '/';
  const normalizedRel = relPath.startsWith('/') ? relPath : `/${relPath}`;
  return {
    path: normalizedRel,
    url: entry.url || `${domain}${normalizedRel}`
  };
}

function scoreTermGroup(
  qTerms: string[],
  titleNorm: string,
  catNorm: string,
  termsNorm: string,
  subNorm: string,
  isPrimary: boolean
): number {
  let best = 0;
  for (const qTerm of qTerms) {
    if (isPrimary) {
      if (titleNorm === qTerm) best = Math.max(best, 100);
      else if (titleNorm.startsWith(qTerm)) best = Math.max(best, 90);
      else if (titleNorm.includes(qTerm)) best = Math.max(best, 75);

      if (catNorm.includes(qTerm)) best = Math.max(best, 55);
      if (termsNorm.includes(qTerm)) best = Math.max(best, 50);
      if (subNorm.includes(qTerm)) best = Math.max(best, 40);

      const words = qTerm.split(' ').filter((w) => w.length >= 2);
      if (words.length > 1) {
        const hay = `${titleNorm} ${catNorm} ${termsNorm} ${subNorm}`;
        if (words.every((w) => hay.includes(w))) {
          best = Math.max(best, 45);
        }
      }
    } else {
      if (titleNorm === qTerm) best = Math.max(best, 55);
      else if (titleNorm.startsWith(qTerm)) best = Math.max(best, 45);
      else if (titleNorm.includes(qTerm)) best = Math.max(best, 35);

      if (catNorm.includes(qTerm)) best = Math.max(best, 25);
      if (termsNorm.includes(qTerm)) best = Math.max(best, 20);
      if (subNorm.includes(qTerm)) best = Math.max(best, 15);
    }
  }
  return best;
}

export function filterAndRankSearchEntries(
  raw: unknown,
  query: string,
  lang: AppLanguage,
  synonymMap: Record<string, string[]> = {},
  resolveRoutePath: RoutePathResolver = buildStaticRoutePath
) {
  const items: SearchIndexRecord[] = Array.isArray(raw)
    ? (raw as SearchIndexRecord[])
    : Array.isArray((raw as { entries?: SearchIndexRecord[] })?.entries)
      ? (raw as { entries: SearchIndexRecord[] }).entries
      : Array.isArray((raw as { items?: SearchIndexRecord[] })?.items)
        ? (raw as { items: SearchIndexRecord[] }).items
        : [];

  const { primaryTerms, synonymTerms } = expandSearchTermsStructured(query, synonymMap);
  if (primaryTerms.length === 0) return [];

  const domain = resolveConfiguredPrimaryDomain();
  const scored: Array<{ score: number; entry: SearchIndexRecord; resolved: { path: string; url: string } }> = [];

  for (const entry of items) {
    if (!isApprovedSearchIndexEntry(entry)) continue;

    const titleNorm = normalizeSearchText(entry.title || entry.label || '');
    const subNorm = normalizeSearchText(entry.sub || entry.summary || '');
    const catNorm = normalizeSearchText(entry.catLabel || entry.category || entry.cat || '');
    const termsNorm = normalizeSearchText(entry.terms || '');

    const primaryScore = scoreTermGroup(primaryTerms, titleNorm, catNorm, termsNorm, subNorm, true);
    const synonymScore =
      synonymTerms.length > 0 ? scoreTermGroup(synonymTerms, titleNorm, catNorm, termsNorm, subNorm, false) : 0;
    const bestScore = Math.max(primaryScore, synonymScore);

    if (bestScore > 0) {
      scored.push({
        score: bestScore,
        entry,
        resolved: resolveEntryCanonicalUrl(entry, lang, resolveRoutePath, domain)
      });
    }
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      (a.entry.title || a.entry.label || '').localeCompare(b.entry.title || b.entry.label || '', lang)
  );

  return scored.slice(0, 8).map(({ entry, resolved }) => ({
    title: entry.title || entry.label || resolved.path,
    category: entry.catLabel || entry.category || entry.cat || 'reference',
    url: resolved.url,
    path: resolved.path,
    summary: entry.sub || entry.summary || ''
  }));
}
