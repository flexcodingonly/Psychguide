// scripts/generate-sitemap.ts
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { DISORDERS_DATA } from '../src/data/disordersData';
import { MEDICATIONS_DATA } from '../src/data/medicationsData';
import { SCALES_DATA } from '../src/data/scalesData';
import { EMERGENCY_TOPICS_DATA } from '../src/data/emergencyData';
import { SPECIAL_AREAS_DATA } from '../src/data/specialAreasData';
import { COMMON_SYMPTOMS_DATA } from '../src/data/commonSymptomsData';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rawDomain = (process.env.SITE_URL || process.env.VITE_SITE_URL || '').trim().replace(/\/+$/, '');
const PRIMARY_DOMAIN = /^https?:\/\/[^/\s]+\.[^/\s]+/i.test(rawDomain) ? rawDomain : 'https://psikiyatri.io';
const SECONDARY_DOMAIN = 'https://trpsikiyatri.com';
const today = new Date().toISOString().split('T')[0];

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: string;
}

const EXPERIMENTAL_SLUGS = [
  'ilac-etkilesimi',
  'sinaps',
  'farmakokinetik',
  'beyin-devreleri',
  'uyku-mimarisi',
  'hpa-stres',
  'otonom-vagus',
  'noromodulasyon',
  'zihin-haritasi',
  'savunma-mekanizmalari'
];

const PATIENT_DISORDERS = [
  'depression', 'anxiety', 'panic', 'social_anxiety', 'bipolar',
  'ocd', 'adhd', 'ptsd', 'insomnia', 'somatization',
  'schizophrenia', 'eating_disorders', 'burnout', 'addiction', 'grief',
  'depresyon', 'anksiyete', 'panik-atak', 'sosyal-kaygi',
  'okb', 'dehb', 'tssb', 'uykusuzluk', 'bedensellestirme',
  'sizofreni', 'yeme-bozuklugu', 'tukenmislik', 'bagimlilik', 'yas'
];

function buildSitemapXml(domain: string): { xml: string; count: number } {
  const entries: SitemapEntry[] = [];

  function addUrl(pathStr: string, priority = '0.8', changefreq: SitemapEntry['changefreq'] = 'weekly') {
    const loc = `${domain}${pathStr === '/' ? '/' : pathStr}`;
    if (!entries.some(e => e.loc === loc)) {
      entries.push({
        loc,
        lastmod: today,
        changefreq,
        priority
      });
    }
  }

  // 1. Root & Portals
  addUrl('/', '1.0', 'daily');
  addUrl('/kaynaklar', '0.85', 'weekly');
  addUrl('/hakkinda', '0.85', 'monthly');
  addUrl('/iletisim', '0.8', 'monthly');
  addUrl('/bireysel', '0.9', 'weekly');
  addUrl('/bireysel/hastaliklar', '0.85', 'weekly');
  addUrl('/bireysel/yaklasimlar-ve-bilgiler', '0.8', 'weekly');
  addUrl('/bireysel/terapiler', '0.85', 'weekly');
  addUrl('/bireysel/ilaclar-sss', '0.8', 'weekly');
  addUrl('/bireysel/acil-durumlar', '0.8', 'monthly');
  addUrl('/bireysel/belirtiler', '0.9', 'weekly');
  COMMON_SYMPTOMS_DATA.forEach(sym => {
    addUrl(`/bireysel/belirtiler/${sym.slug}`, '0.85', 'monthly');
  });

  // 2. Psychodynamic Hub & Articles
  addUrl('/psikodinamik', '0.9', 'weekly');
  for (let i = 1; i <= 20; i++) {
    addUrl(`/psikodinamik/makale/${i}`, '0.7', 'monthly');
  }

  // 3. Clinical Hub & Modules
  addUrl('/klinik', '0.9', 'daily');
  addUrl('/klinik/tablolar', '0.8', 'weekly');
  addUrl('/klinik/degerlendirme', '0.8', 'weekly');
  addUrl('/klinik/olcekler', '0.9', 'weekly');
  addUrl('/klinik/tanilar', '0.9', 'weekly');
  addUrl('/klinik/tedaviler', '0.9', 'weekly');
  addUrl('/klinik/acil', '0.8', 'monthly');
  addUrl('/klinik/ozel-alanlar', '0.8', 'monthly');
  addUrl('/klinik/kilavuzlar', '0.8', 'monthly');

  // 3b. Deneysel (Experimental) 3D Lab
  addUrl('/deneysel', '0.85', 'weekly');
  EXPERIMENTAL_SLUGS.forEach(slug => {
    addUrl(`/deneysel/${slug}`, '0.8', 'monthly');
  });

  // 4. All Disorders in Clinical Portal
  DISORDERS_DATA.forEach(d => {
    addUrl(`/klinik/tanilar/${d.id}`, '0.85', 'monthly');
    addUrl(`/bireysel/hastalik/${d.id}`, '0.75', 'monthly');
  });

  // Explicit Patient Guide Disorders (both canonical & Turkish slugs)
  PATIENT_DISORDERS.forEach(slug => {
    addUrl(`/bireysel/hastalik/${slug}`, '0.8', 'monthly');
  });

  // 5. All 41 Clinical Scales
  SCALES_DATA.forEach(s => {
    addUrl(`/klinik/olcekler/${s.id}`, '0.75', 'monthly');
  });

  // 6. All Medications
  MEDICATIONS_DATA.forEach(m => {
    addUrl(`/klinik/tedaviler/${m.id}`, '0.85', 'monthly');
  });

  // 7. All Emergency Topics
  EMERGENCY_TOPICS_DATA.forEach(e => {
    addUrl(`/klinik/acil/${e.id}`, '0.8', 'monthly');
  });

  // 8. All Special Areas
  SPECIAL_AREAS_DATA.forEach(s => {
    addUrl(`/klinik/ozel-alanlar/${s.id}`, '0.75', 'monthly');
  });

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(e => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${e.lastmod}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`).join('\n')}
</urlset>`;

  return { xml, count: entries.length };
}

const primary = buildSitemapXml(PRIMARY_DOMAIN);
const primaryPath = path.resolve(__dirname, '../public/sitemap.xml');
fs.writeFileSync(primaryPath, primary.xml.trim(), 'utf-8');
console.log(`Generated sitemap with ${primary.count} URLs at ${primaryPath} (${PRIMARY_DOMAIN})`);

const secondary = buildSitemapXml(SECONDARY_DOMAIN);
const secondaryPath = path.resolve(__dirname, '../public/sitemap-trpsikiyatri.xml');
fs.writeFileSync(secondaryPath, secondary.xml.trim(), 'utf-8');
console.log(`Generated sitemap with ${secondary.count} URLs at ${secondaryPath} (${SECONDARY_DOMAIN})`);

// Build static JSON SEO lookup map consumed by server.ts at runtime (no .ts imports in server.ts)
const seoRoutes = {
  generatedAt: today,
  counts: {
    disorders: DISORDERS_DATA.length,
    medications: MEDICATIONS_DATA.length,
    symptoms: COMMON_SYMPTOMS_DATA.length,
    scales: SCALES_DATA.length,
    emergencies: EMERGENCY_TOPICS_DATA.length,
    specialAreas: SPECIAL_AREAS_DATA.length
  },
  disorders: Object.fromEntries(
    DISORDERS_DATA.map(d => [
      d.id.toLowerCase(),
      {
        title: `${d.name} (DSM-5-TR / ICD-11) Tanı & Tedavi | PSİKİYATRİ`,
        patientTitle: `${d.name} Nedir, Belirtileri ve Tedavisi | PSİKİYATRİ`,
        desc: d.summary.slice(0, 158)
      }
    ])
  ),
  medications: Object.fromEntries(
    MEDICATIONS_DATA.map(m => [
      m.id.toLowerCase(),
      {
        title: `${m.genericName} (${m.drugClass}) Dozaj, CYP & Monograf | PSİKİYATRİ`,
        desc: `${m.genericName} (${m.brandNamesTR.slice(0, 3).join(', ')}): Başlangıç ${m.startingDose}, hedef ${m.targetDose}, yarı ömür ${m.halfLife}.`
      }
    ])
  ),
  symptoms: Object.fromEntries(
    COMMON_SYMPTOMS_DATA.map(s => [
      s.slug.toLowerCase(),
      {
        title: s.seoTitle,
        desc: s.seoDescription
      }
    ])
  ),
  scales: Object.fromEntries(
    SCALES_DATA.map(s => [
      s.id.toLowerCase(),
      {
        title: `${s.code} - ${s.name} Skorlama & Yorumlama | PSİKİYATRİ`,
        desc: s.description.slice(0, 158)
      }
    ])
  ),
  emergencies: Object.fromEntries(
    EMERGENCY_TOPICS_DATA.map(e => [
      e.id.toLowerCase(),
      {
        title: `${e.title} Acil Psikiyatri Protokolü | PSİKİYATRİ`,
        desc: e.quickSummary.slice(0, 158)
      }
    ])
  ),
  specialAreas: Object.fromEntries(
    SPECIAL_AREAS_DATA.map(s => [
      s.id.toLowerCase(),
      {
        title: `${s.title} Rehberi | PSİKİYATRİ`,
        desc: s.summary.slice(0, 158)
      }
    ])
  )
};

const seoRoutesPath = path.resolve(__dirname, '../public/seo-routes.json');
fs.writeFileSync(seoRoutesPath, JSON.stringify(seoRoutes, null, 2), 'utf-8');
console.log(
  `Generated seo-routes.json (${DISORDERS_DATA.length} disorders, ${MEDICATIONS_DATA.length} meds, ${COMMON_SYMPTOMS_DATA.length} A-Z terms) at ${seoRoutesPath}`
);
