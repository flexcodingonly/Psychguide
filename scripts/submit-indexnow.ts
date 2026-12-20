import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const INDEXNOW_HOST = 'trpsikiyatri.com';
const INDEXNOW_KEY = 'c4bc19f0ed5871f4c62a076cc2ff09b2';
const KEY_LOCATION = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`;
const SITEMAP_PATH = path.resolve(ROOT_DIR, 'public/sitemap.xml');
const SEO_ROUTES_PATH = path.resolve(ROOT_DIR, 'public/seo-routes.json');
const STATE_PATH = path.resolve(ROOT_DIR, 'reports/indexnow-last-submitted.json');
const MAX_BATCH_SIZE = 10000;

interface SubmissionState {
  host: string;
  keyLocation: string;
  lastSubmittedAt: string | null;
  submittedUrls: string[];
  urlHashes?: Record<string, string>;
}

function extractSitemapUrls(xml: string): string[] {
  const urls: string[] = [];
  const seen = new Set<string>();
  const locRe = /<loc>([^<]+)<\/loc>/g;
  let match: RegExpExecArray | null;
  while ((match = locRe.exec(xml)) !== null) {
    const loc = match[1].trim();
    if (loc.startsWith(`https://${INDEXNOW_HOST}/`) && !seen.has(loc)) {
      seen.add(loc);
      urls.push(loc);
    }
  }
  return urls;
}

const LASTMOD_MANIFEST_PATH = path.resolve(ROOT_DIR, 'src/data/seoLastmodManifest.json');

function computeCurrentUrlHashes(allUrls: string[]): Record<string, string> {
  const hashes: Record<string, string> = {};
  let routeMap: Record<
    string,
    { title?: string; description?: string; h1?: string; lead?: string; bullets?: string[]; dateModified?: string }
  > = {};
  if (fs.existsSync(SEO_ROUTES_PATH)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(SEO_ROUTES_PATH, 'utf-8')) as {
        routes?: Record<
          string,
          { title?: string; description?: string; h1?: string; lead?: string; bullets?: string[]; dateModified?: string }
        >;
      };
      routeMap = parsed.routes || {};
    } catch {
      routeMap = {};
    }
  }

  let manifestMap: Record<string, { clinicalHash?: string; hash?: string }> = {};
  if (fs.existsSync(LASTMOD_MANIFEST_PATH)) {
    try {
      manifestMap = JSON.parse(fs.readFileSync(LASTMOD_MANIFEST_PATH, 'utf-8')) as Record<
        string,
        { clinicalHash?: string; hash?: string }
      >;
    } catch {
      manifestMap = {};
    }
  }

  for (const url of allUrls) {
    const routePath = url.replace(`https://${INDEXNOW_HOST}`, '') || '/';
    const route = routeMap[routePath];
    const manifestEntry = manifestMap[routePath];
    const sig = route || manifestEntry
      ? JSON.stringify({
          title: route?.title || '',
          description: route?.description || '',
          h1: route?.h1 || '',
          lead: route?.lead || '',
          bullets: route?.bullets || [],
          clinicalHash: manifestEntry?.clinicalHash || '',
          dateModified: route?.dateModified || ''
        })
      : url;
    hashes[url] = crypto.createHash('sha256').update(sig).digest('hex').slice(0, 16);
  }
  return hashes;
}

function loadPreviousState(): { urls: Set<string>; hashes: Record<string, string> } {
  if (!fs.existsSync(STATE_PATH)) return { urls: new Set(), hashes: {} };
  try {
    const parsed = JSON.parse(fs.readFileSync(STATE_PATH, 'utf-8')) as Partial<SubmissionState>;
    return {
      urls: new Set(Array.isArray(parsed.submittedUrls) ? parsed.submittedUrls : []),
      hashes: parsed.urlHashes && typeof parsed.urlHashes === 'object' ? parsed.urlHashes : {}
    };
  } catch {
    return { urls: new Set(), hashes: {} };
  }
}

async function run(): Promise<void> {
  const args = new Set(process.argv.slice(2));
  const shouldSubmit = args.has('--submit') || process.env.INDEXNOW_SUBMIT === '1';
  const forceAll = args.has('--all');

  if (!fs.existsSync(SITEMAP_PATH)) {
    throw new Error(`[IndexNow] Missing sitemap at ${SITEMAP_PATH}. Run npm run seo:generate first.`);
  }

  const localKeyFile = path.resolve(ROOT_DIR, `public/${INDEXNOW_KEY}.txt`);
  if (!fs.existsSync(localKeyFile) || fs.readFileSync(localKeyFile, 'utf-8').trim() !== INDEXNOW_KEY) {
    throw new Error(`[IndexNow] Local verification file ${localKeyFile} is missing or mismatched.`);
  }

  const sitemapXml = fs.readFileSync(SITEMAP_PATH, 'utf-8');
  const allUrls = extractSitemapUrls(sitemapXml);
  const currentUrlHashes = computeCurrentUrlHashes(allUrls);
  const prev = loadPreviousState();
  const currentUrlSet = new Set(allUrls);

  const newUrls = allUrls.filter((u) => !prev.urls.has(u));
  const materiallyChangedUrls = allUrls.filter(
    (u) => prev.urls.has(u) && prev.hashes[u] !== undefined && prev.hashes[u] !== currentUrlHashes[u]
  );
  const removedUrls = Array.from(prev.urls).filter((u) => !currentUrlSet.has(u));
  const unchangedUrls = allUrls.filter((u) => prev.urls.has(u) && (!prev.hashes[u] || prev.hashes[u] === currentUrlHashes[u]));

  const targetUrls = forceAll ? allUrls : Array.from(new Set([...newUrls, ...materiallyChangedUrls]));

  const batches: string[][] = [];
  for (let i = 0; i < targetUrls.length; i += MAX_BATCH_SIZE) {
    batches.push(targetUrls.slice(i, i + MAX_BATCH_SIZE));
  }

  if (!shouldSubmit) {
    console.log(
      JSON.stringify(
        {
          mode: 'dry-run',
          endpoint: INDEXNOW_ENDPOINT,
          host: INDEXNOW_HOST,
          keyLocation: KEY_LOCATION,
          localKeyVerified: true,
          sitemapTotalUrls: allUrls.length,
          previouslySubmittedUrls: prev.urls.size,
          newUrlsCount: newUrls.length,
          materiallyChangedUrlsCount: materiallyChangedUrls.length,
          removedUrlsCount: removedUrls.length,
          unchangedUrlsCount: unchangedUrls.length,
          pendingUrls: targetUrls.length,
          batchCount: batches.length,
          sampleUrls: targetUrls.slice(0, 5)
        },
        null,
        2
      )
    );
    return;
  }

  if (targetUrls.length === 0) {
    console.log('[IndexNow] No new or materially changed URLs detected; skipping network submission.');
    return;
  }

  // Verify live key file before submitting to IndexNow
  const keyResp = await fetch(KEY_LOCATION);
  const keyBody = keyResp.ok ? (await keyResp.text()).trim() : '';
  if (!keyResp.ok || keyBody !== INDEXNOW_KEY) {
    throw new Error(
      `[IndexNow] Live key verification failed at ${KEY_LOCATION} (status=${keyResp.status}). Deploy ${INDEXNOW_KEY}.txt before submitting.`
    );
  }

  for (let idx = 0; idx < batches.length; idx++) {
    const urlList = batches[idx];
    const resp = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: INDEXNOW_HOST,
        key: INDEXNOW_KEY,
        keyLocation: KEY_LOCATION,
        urlList
      })
    });
    if (resp.status !== 200 && resp.status !== 202) {
      const errText = await resp.text().catch(() => '');
      throw new Error(`[IndexNow] Batch ${idx + 1}/${batches.length} failed with HTTP ${resp.status}: ${errText}`);
    }
    console.log(`[IndexNow] Batch ${idx + 1}/${batches.length} accepted (${urlList.length} URLs, HTTP ${resp.status}).`);
  }

  fs.mkdirSync(path.dirname(STATE_PATH), { recursive: true });
  const state: SubmissionState = {
    host: INDEXNOW_HOST,
    keyLocation: KEY_LOCATION,
    lastSubmittedAt: new Date().toISOString(),
    submittedUrls: allUrls,
    urlHashes: currentUrlHashes
  };
  fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 2), 'utf-8');
}

run().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
