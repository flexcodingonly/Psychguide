// scripts/set-domain.ts
// Usage: npx tsx scripts/set-domain.ts https://trpsikiyatri.com
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import {
  normalizeOriginUrl
} from '../src/utils/domainConfig';
import {
  getOrganizationSameAs
} from '../src/utils/socialConfig';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Deterministically update or append an exact environment variable key without
 * colliding with prefixed/suffixed keys (e.g. SITE_URL vs VITE_SITE_URL).
 */
export function upsertEnvVariable(content: string, key: string, value: string): string {
  const normalized = content.replace(/\r\n/g, '\n');
  const exactLineRegex = new RegExp(`^([ \\t]*)${escapeRegExp(key)}=.*$`, 'gm');
  if (exactLineRegex.test(normalized)) {
    const updated = normalized.replace(exactLineRegex, `$1${key}=${value}`);
    return updated.endsWith('\n') ? updated : `${updated}\n`;
  }
  const trimmed = normalized.replace(/\n+$/, '');
  return trimmed ? `${trimmed}\n${key}=${value}\n` : `${key}=${value}\n`;
}

/**
 * Update Sitemap URLs and header host comment in robots.txt while preserving
 * every User-agent, AI crawler permission, and Disallow rule.
 */
export function updateRobotsTxtDomain(content: string, newDomain: string): string {
  const cleanDomain = normalizeOriginUrl(newDomain) || newDomain.replace(/\/+$/, '');
  const trimmed = content.trim();
  if (!trimmed) {
    return `# robots.txt for TRPsikiyatri (${cleanDomain})
# Consolidated crawler rules preserving search indexing, AI discovery, and API/query exclusions
User-agent: Googlebot
User-agent: Bingbot
User-agent: Google-Extended
User-agent: GPTBot
User-agent: OAI-SearchBot
User-agent: ChatGPT-User
User-agent: ClaudeBot
User-agent: Claude-SearchBot
User-agent: Claude-User
User-agent: PerplexityBot
User-agent: Applebot-Extended
User-agent: *
Allow: /
Disallow: /api/
Disallow: /*?q=
Disallow: /*?search=
Disallow: /*?*q=
Disallow: /*?*search=

# Primary Bilingual & Language-Segmented Sitemaps
Sitemap: ${cleanDomain}/sitemap.xml
Sitemap: ${cleanDomain}/sitemap-tr.xml
Sitemap: ${cleanDomain}/sitemap-en.xml
`;
  }

  let updated = content.replace(
    /^#\s*robots\.txt\s+for\s+.*$/im,
    `# robots.txt for TRPsikiyatri (${cleanDomain})`
  );
  updated = updated.replace(
    /^(\s*Sitemap:\s*)https?:\/\/[^/\s]+(\/sitemap(?:-[a-z]+)?\.xml)\s*$/gim,
    `$1${cleanDomain}$2`
  );
  return updated.endsWith('\n') ? updated : `${updated}\n`;
}

/**
 * Update index.html canonical, hreflang, OpenGraph, Twitter, and JSON-LD origin
 * deterministically while preserving companion domain sameAs & verified emails.
 */
export function updateIndexHtmlDomain(indexHtml: string, newDomain: string): string {
  const cleanDomain = normalizeOriginUrl(newDomain) || newDomain.replace(/\/+$/, '');
  const newHost = new URL(cleanDomain).hostname;
  const canonicalMatch = indexHtml.match(/<link\s+rel=["']canonical["']\s+href=["'](https?:\/\/[^/"']+)/i);
  const previousDomain = canonicalMatch ? canonicalMatch[1].replace(/\/+$/, '') : '';
  const prevHost = previousDomain ? new URL(previousDomain).hostname : '';

  let html = indexHtml;

  // Replace canonical, hreflang, og:url, og:image, twitter:image explicitly
  html = html.replace(
    /<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/gi,
    `<link rel="canonical" href="${cleanDomain}/" />`
  );
  html = html.replace(
    /<link\s+rel=["']alternate["']\s+hreflang=["']tr["']\s+href=["'][^"']*["']\s*\/?>/gi,
    `<link rel="alternate" hreflang="tr" href="${cleanDomain}/" />`
  );
  html = html.replace(
    /<link\s+rel=["']alternate["']\s+hreflang=["']en["']\s+href=["'][^"']*["']\s*\/?>/gi,
    `<link rel="alternate" hreflang="en" href="${cleanDomain}/en" />`
  );
  html = html.replace(
    /<link\s+rel=["']alternate["']\s+hreflang=["']x-default["']\s+href=["'][^"']*["']\s*\/?>/gi,
    `<link rel="alternate" hreflang="x-default" href="${cleanDomain}/" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:url["']\s+content=["'][^"']*["']\s*\/?>/gi,
    `<meta property="og:url" content="${cleanDomain}/" />`
  );
  html = html.replace(
    /<meta\s+property=["']og:image["']\s+content=["'][^"']*["']\s*\/?>/gi,
    `<meta property="og:image" content="${cleanDomain}/og-cover.jpg" />`
  );
  html = html.replace(
    /<meta\s+name=["']twitter:image["']\s+content=["'][^"']*["']\s*\/?>/gi,
    `<meta name="twitter:image" content="${cleanDomain}/og-cover.jpg" />`
  );

  // Update parenthetical host labels in description / snapshot paragraph safely
  if (prevHost && prevHost !== newHost) {
    html = html.replace(
      new RegExp(`TRPsikiyatri \\(${escapeRegExp(prevHost)}\\)`, 'g'),
      `TRPsikiyatri (${newHost})`
    );
  }

  // Update JSON-LD cleanly via JSON parse/stringify so sameAs & emails remain exact
  const jsonLdRegex = /(<script\s+id=["']static-seo-jsonld["']\s+type=["']application\/ld\+json["']>)([\s\S]*?)(<\/script>)/i;
  const jsonMatch = html.match(jsonLdRegex);
  if (jsonMatch) {
    try {
      const parsed = JSON.parse(jsonMatch[2]) as {
        '@context'?: string;
        '@graph'?: Array<Record<string, unknown>>;
      };
      if (Array.isArray(parsed['@graph'])) {
        const rewriteOriginInJson = (val: unknown): unknown => {
          if (typeof val === 'string') {
            if (previousDomain && val.startsWith(previousDomain)) {
              return `${cleanDomain}${val.slice(previousDomain.length)}`;
            }
            return val;
          }
          if (Array.isArray(val)) return val.map(rewriteOriginInJson);
          if (val && typeof val === 'object') {
            const rec = val as Record<string, unknown>;
            const isOrganizationNode = rec['@type'] === 'Organization';
            const out: Record<string, unknown> = {};
            for (const [k, v] of Object.entries(rec)) {
              if (k === 'sameAs' && isOrganizationNode) {
                out[k] = getOrganizationSameAs(cleanDomain);
              } else {
                out[k] = rewriteOriginInJson(v);
              }
            }
            return out;
          }
          return val;
        };
        const updatedGraph = rewriteOriginInJson(parsed);
        const indented = JSON.stringify(updatedGraph, null, 2)
          .split('\n')
          .map((line) => `    ${line}`)
          .join('\n')
          .trimStart();
        html = html.replace(jsonLdRegex, () => `${jsonMatch[1]}\n    ${indented}\n    ${jsonMatch[3]}`);
      }
    } catch {
      // keep existing JSON-LD untouched if unparseable
    }
  }

  return html;
}

export function updateMcpServerCardDomain(rawJson: string, newDomain: string): string {
  const cleanDomain = normalizeOriginUrl(newDomain) || newDomain.replace(/\/+$/, '');
  const parsed = JSON.parse(rawJson) as Record<string, unknown>;
  parsed.homepage = `${cleanDomain}/`;
  parsed.documentationUrl = `${cleanDomain}/llms.txt`;
  parsed.endpoint = `${cleanDomain}/mcp`;
  if (Array.isArray(parsed.resources)) {
    parsed.resources = parsed.resources.map((item) => {
      if (item && typeof item === 'object' && typeof (item as { uri?: string }).uri === 'string') {
        const uri = (item as { uri: string }).uri;
        try {
          const u = new URL(uri);
          return { ...item, uri: `${cleanDomain}${u.pathname}` };
        } catch {
          return item;
        }
      }
      return item;
    });
  }
  return `${JSON.stringify(parsed, null, 2)}\n`;
}

export function updateSecurityTxtDomain(content: string, newDomain: string): string {
  const cleanDomain = normalizeOriginUrl(newDomain) || newDomain.replace(/\/+$/, '');
  let updated = content.replace(
    /^(Contact:\s*)https?:\/\/[^/\s]+(\/[^\s]*)$/gim,
    `$1${cleanDomain}$2`
  );
  updated = updated.replace(
    /^(Canonical:\s*)https?:\/\/[^/\s]+(\/[^\s]*)$/gim,
    `$1${cleanDomain}$2`
  );
  return updated.endsWith('\n') ? updated : `${updated}\n`;
}

function runCli(): void {
  const rawDomain = process.argv[2];
  if (!rawDomain) {
    console.error('\nHata: Lütfen geçerli bir alan adı belirtiniz.');
    console.log('Kullanım: npx tsx scripts/set-domain.ts https://trpsikiyatri.com');
    process.exit(1);
  }

  let candidate = rawDomain.trim();
  if (!candidate.startsWith('http://') && !candidate.startsWith('https://')) {
    candidate = `https://${candidate}`;
  }
  const newDomain = normalizeOriginUrl(candidate);
  if (!newDomain) {
    console.error(`\nHata: Geçersiz alan adı formatı: "${rawDomain}"`);
    process.exit(1);
  }

  console.log(`\n======================================================`);
  console.log(`TRPsikiyatri Domain Yapılandırıcı: ${newDomain}`);
  console.log(`======================================================\n`);

  // 1. Update .env only if present, plus .env.example and .env.production.example
  const envPath = path.resolve(rootDir, '.env');
  if (fs.existsSync(envPath)) {
    let envContent = fs.readFileSync(envPath, 'utf-8');
    envContent = upsertEnvVariable(envContent, 'VITE_SITE_URL', newDomain);
    envContent = upsertEnvVariable(envContent, 'SITE_URL', newDomain);
    fs.writeFileSync(envPath, envContent, 'utf-8');
    console.log(`[✓] .env güncellendi (VITE_SITE_URL & SITE_URL=${newDomain})`);
  }

  for (const templateFile of ['.env.example', '.env.production.example']) {
    const tplPath = path.resolve(rootDir, templateFile);
    if (fs.existsSync(tplPath)) {
      let tplContent = fs.readFileSync(tplPath, 'utf-8');
      tplContent = upsertEnvVariable(tplContent, 'VITE_SITE_URL', newDomain);
      tplContent = upsertEnvVariable(tplContent, 'SITE_URL', newDomain);
      fs.writeFileSync(tplPath, tplContent, 'utf-8');
      console.log(`[✓] ${templateFile} senkronize edildi`);
    }
  }

  // 2. Update index.html cleanly
  const indexPath = path.resolve(rootDir, 'index.html');
  if (fs.existsSync(indexPath)) {
    const updatedHtml = updateIndexHtmlDomain(fs.readFileSync(indexPath, 'utf-8'), newDomain);
    fs.writeFileSync(indexPath, updatedHtml, 'utf-8');
    console.log(`[✓] index.html Canonical, Hreflang, OpenGraph ve JSON-LD güncellendi`);
  }

  // 3. Preserve and update public/robots.txt
  const robotsPath = path.resolve(rootDir, 'public/robots.txt');
  const existingRobots = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, 'utf-8') : '';
  fs.writeFileSync(robotsPath, updateRobotsTxtDomain(existingRobots, newDomain), 'utf-8');
  console.log(`[✓] public/robots.txt crawler ve sitemap direktifleri korunarak güncellendi`);

  // 4. Update .well-known metadata files
  const mcpCardPath = path.resolve(rootDir, 'public/.well-known/mcp/server-card.json');
  if (fs.existsSync(mcpCardPath)) {
    const updatedCard = updateMcpServerCardDomain(fs.readFileSync(mcpCardPath, 'utf-8'), newDomain);
    fs.writeFileSync(mcpCardPath, updatedCard, 'utf-8');
    console.log(`[✓] public/.well-known/mcp/server-card.json güncellendi`);
  }

  const securityTxtPath = path.resolve(rootDir, 'public/.well-known/security.txt');
  if (fs.existsSync(securityTxtPath)) {
    const updatedSec = updateSecurityTxtDomain(fs.readFileSync(securityTxtPath, 'utf-8'), newDomain);
    fs.writeFileSync(securityTxtPath, updatedSec, 'utf-8');
    console.log(`[✓] public/.well-known/security.txt güncellendi`);
  }

  // 5. Regenerate sitemaps, seo-routes.json, llms.txt, keyword registry, and search indexes
  console.log(`[⚙] Sitemap ve SEO kayıtları "${newDomain}" için yeniden üretiliyor...`);
  execSync('npx tsx scripts/generate-sitemap.ts', {
    cwd: rootDir,
    stdio: 'inherit',
    env: { ...process.env, SITE_URL: newDomain, VITE_SITE_URL: newDomain }
  });

  console.log(`\n[✓] BAŞARILI: Birincil kanonik alan adı "${newDomain}" olarak idempotent biçimde güncellendi.`);
  console.log(`Tam dağıtım paketi için "npm run build:cpanel" çalıştırabilirsiniz.\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  runCli();
}
