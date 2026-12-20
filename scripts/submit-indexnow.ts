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
const STATE_PATH = path.resolve(ROOT_DIR, 'reports/indexnow-last-submitted.json');
const MAX_BATCH_SIZE = 10000;

interface SubmissionState {
  host: string;
  keyLocation: string;
  lastSubmittedAt: string | null;
  submittedUrls: string[];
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

function loadPreviousUrls(): Set<string> {
  if (!fs.existsSync(STATE_PATH)) return new Set();
  try {
    const parsed = JSON.parse(fs.readFileSync(STATE_PATH, 'utf-8')) as Partial<SubmissionState>;
    return new Set(Array.isArray(parsed.submittedUrls) ? parsed.submittedUrls : []);
  } catch {
    return new Set();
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
  const previousUrls = loadPreviousUrls();
  const targetUrls = forceAll ? allUrls : allUrls.filter((u) => !previousUrls.has(u));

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
          previouslySubmittedUrls: previousUrls.size,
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
    console.log('[IndexNow] No new or unsubmitted URLs detected; skipping network submission.');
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
  const merged = Array.from(new Set([...previousUrls, ...targetUrls]));
  const state: SubmissionState = {
    host: INDEXNOW_HOST,
    keyLocation: KEY_LOCATION,
    lastSubmittedAt: new Date().toISOString(),
    submittedUrls: merged
  };
  fs.writeFileSync(STATE_PATH, JSON.stringify(state, null, 2), 'utf-8');
}

run().catch((err) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
