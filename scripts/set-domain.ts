// scripts/set-domain.ts
// Usage: npx tsx scripts/set-domain.ts https://yenidomain.com
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const rawDomain = process.argv[2];

if (!rawDomain) {
  console.error('\nHata: Lütfen geçerli bir alan adı belirtiniz.');
  console.log('Kullanım: npx tsx scripts/set-domain.ts https://yenidomain.com');
  console.log('Örnek: npm run set-domain https://psikiyatridestek.com\n');
  process.exit(1);
}

// Normalize domain
let newDomain = rawDomain.trim();
if (!newDomain.startsWith('http://') && !newDomain.startsWith('https://')) {
  newDomain = `https://${newDomain}`;
}
newDomain = newDomain.replace(/\/+$/, '');

console.log(`\n======================================================`);
console.log(`PSYCHDS Domain Değiştirici: ${newDomain}`);
console.log(`======================================================\n`);

// 1. Update / create .env
const envPath = path.resolve(rootDir, '.env');
let envContent = '';
if (fs.existsSync(envPath)) {
  envContent = fs.readFileSync(envPath, 'utf-8');
}

if (envContent.includes('VITE_SITE_URL=')) {
  envContent = envContent.replace(/VITE_SITE_URL=.*/g, `VITE_SITE_URL=${newDomain}`);
} else {
  envContent += `\nVITE_SITE_URL=${newDomain}`;
}

if (envContent.includes('SITE_URL=')) {
  envContent = envContent.replace(/SITE_URL=.*/g, `SITE_URL=${newDomain}`);
} else {
  envContent += `\nSITE_URL=${newDomain}`;
}

fs.writeFileSync(envPath, envContent.trim() + '\n', 'utf-8');
console.log(`[✓] .env dosyası güncellendi (VITE_SITE_URL=${newDomain})`);

// 2. Update .env.example
const envExamplePath = path.resolve(rootDir, '.env.example');
if (fs.existsSync(envExamplePath)) {
  let exContent = fs.readFileSync(envExamplePath, 'utf-8');
  if (exContent.includes('VITE_SITE_URL=')) {
    exContent = exContent.replace(/VITE_SITE_URL=.*/g, `VITE_SITE_URL=${newDomain}`);
  } else {
    exContent += `\nVITE_SITE_URL=${newDomain}\n`;
  }
  fs.writeFileSync(envExamplePath, exContent, 'utf-8');
  console.log(`[✓] .env.example dosyası senkronize edildi`);
}

// 3. Update index.html canonical and Schema.org
const indexPath = path.resolve(rootDir, 'index.html');
if (fs.existsSync(indexPath)) {
  let indexHtml = fs.readFileSync(indexPath, 'utf-8');

  const canonicalMatch = indexHtml.match(/<link\s+rel=["']canonical["']\s+href=["'](https?:\/\/[^/"']+)/i);
  const previousDomain = canonicalMatch ? canonicalMatch[1] : null;

  // Replace canonical
  indexHtml = indexHtml.replace(
    /<link\s+rel=["']canonical["']\s+href=["'].*?["']\s*\/?>/gi,
    `<link rel="canonical" href="${newDomain}/" />`
  );

  // Replace og:url
  indexHtml = indexHtml.replace(
    /<meta\s+property=["']og:url["']\s+content=["'].*?["']\s*\/?>/gi,
    `<meta property="og:url" content="${newDomain}/" />`
  );

  // Replace previous domain and legacy placeholders in Schema.org URLs
  if (previousDomain) {
    const escapedPrev = previousDomain.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    indexHtml = indexHtml.replace(new RegExp(`${escapedPrev}/?`, 'g'), `${newDomain}/`);
  }
  indexHtml = indexHtml.replace(/https:\/\/psikiyatri\.tr\/?/g, `${newDomain}/`);
  indexHtml = indexHtml.replace(/https:\/\/testdomain\.com\/?/g, `${newDomain}/`);

  fs.writeFileSync(indexPath, indexHtml, 'utf-8');
  console.log(`[✓] index.html Canonical, OpenGraph ve Schema.org linkleri güncellendi`);
}

// 4. Update public/robots.txt
const robotsPath = path.resolve(rootDir, 'public/robots.txt');
const robotsContent = `# robots.txt for ${newDomain}
User-agent: *
Allow: /

# Exclude private app states and internal APIs
Disallow: /api/

# Sitemaps
Sitemap: ${newDomain}/sitemap.xml
`;
fs.writeFileSync(robotsPath, robotsContent, 'utf-8');
console.log(`[✓] public/robots.txt dosyası yeni alan adı için güncellendi`);

// 5. Run sitemap generation with new domain
console.log(`[⚙] sitemap.xml yeni alan adı ile yeniden derleniyor...`);
process.env.SITE_URL = newDomain;
process.env.VITE_SITE_URL = newDomain;

import('./generate-sitemap.js').catch(async () => {
  // If compiled or via tsx
  const { execSync } = await import('child_process');
  execSync(`npx tsx scripts/generate-sitemap.ts`, {
    cwd: rootDir,
    env: { ...process.env, SITE_URL: newDomain, VITE_SITE_URL: newDomain }
  });
}).then(() => {
  console.log(`[✓] public/sitemap.xml başarıyla üretildi`);
  console.log(`\nBAŞARILI: Alan adı "${newDomain}" olarak tüm sistemde güncellendi!`);
  console.log(`Yeni dağıtım için "npm run build" veya "npm run build:cpanel" çalıştırabilirsiniz.\n`);
});
