import fs from 'node:fs';
import {createHash} from 'node:crypto';
const read=p=>fs.readFileSync(p,'utf8');
const registry=JSON.parse(read('SEO_KEYWORD_REGISTRY.json'));
const routes=JSON.parse(read('public/seo-routes.json'));
const hash=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const capture={
 urls:[...read('public/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]),
 pairs:registry.entityKeywords.flatMap(r=>Object.entries(r).flatMap(([k,v])=>
   (Array.isArray(v)?v:[v]).filter(t=>typeof t==='string').map(t=>hash([r.language,r.canonicalUrl,k,t])))),
 routeMetadata:[...Object.values(routes.routes),...Object.values(routes.noIndexRoutes)].map(r=>hash([r.path,r.lang,r.canonicalUrl,r.noIndex,r.alternateUrls,r.hreflang,r.alternates,r.trPath,r.enPath])),
 count:registry.summary.uniqueMappedQueries
};
const file='.trpsych01b-baseline.json';
if (!capture.urls.length || !capture.pairs.length || !capture.routeMetadata.length || !Number.isFinite(capture.count)) throw Error('Incomplete SEO baseline');
if(process.argv[2]==='before')fs.writeFileSync(file,JSON.stringify(capture),{flag:'wx'});
else if(process.argv[2]==='after'){
 const before=JSON.parse(read(file));
 for(const key of ['urls','pairs','routeMetadata']){
  const current=new Set(capture[key]);
  const losses=before[key].filter(x=>!current.has(x));
  if(losses.length)throw Error(key+' changed or lost: '+losses.length+' '+losses.slice(0,3).join(', '));
 }
 if(capture.count<before.count)throw Error('Unique query loss');
 console.log('SEO comparison passed');fs.unlinkSync(file);
} else throw Error('Use before or after');
console.log({urls:capture.urls.length,queries:capture.count});
