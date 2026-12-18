/**
 * TRPsych Labs Editorial 02C: low-token, guarded patcher.
 * Usage: node TRPsych_Editorial_02B_Apply.mjs [--apply]
 * DRY-RUN is the default. On --apply, writes only if ALL checks succeed.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root = process.cwd();
const dataPath = path.join(root, 'TRPsych_Editorial_02C_DATA.json');
if (!fs.existsSync(dataPath)) { console.error('Data not found at repository root:', dataPath);process.exit(2); }
const data = JSON.parse(fs.readFileSync(dataPath,'utf8'));
const apply = process.argv.includes('--apply');
const prepared = new Map();
const logs = [];
const errors = [];
const sha = s => crypto.createHash('sha256').update(s).digest('hex').slice(0,12);
function read(file){if(!prepared.has(file)){
  const full=path.resolve(root,file);
  if(!full.startsWith(root+path.sep)||!fs.existsSync(full)){errors.push(`missing ${file}`); return null;}
  prepared.set(file,{original:fs.readFileSync(full,'utf8'),current:fs.readFileSync(full,'utf8')});
}return prepared.get(file)}
function exact(file,oldText,newText,label){
 const f=read(file);if(!f)return;
 const n=f.current.split(oldText).length-1;
 if(n!==1){
   if(n===0&&f.current.includes(newText)){logs.push(`already applied: ${file} (${label})`);return;}
   errors.push(`${file}: ${label}: expected one exact match, observed ${n}`);return;
 }
 f.current=f.current.replace(oldText,newText);logs.push(`${file}: ${label}`);
}
function between(file,start,end,replacement,label){
 const f=read(file);if(!f)return;
 const i=f.current.indexOf(start),j=i>=0?f.current.indexOf(end,i+start.length):-1;
 if(i<0||j<0||f.current.indexOf(start,i+1)>=0){
   // idempotent structural ops: the start marker deliberately removed once patched
   if(i<0&&f.current.includes(end)){logs.push(`already applied: ${file} (${label})`);return;}
   errors.push(`${file}: ${label}: anchors missing or ambiguous`);return;
 }
 f.current=f.current.slice(0,i)+replacement+f.current.slice(j);logs.push(`${file}: ${label}`);
}
for(const x of data.replacements)exact(x.file,x.find,x.replace,x.reason);
// Remove stats + promotional links together; genuine story chapters remain.
between('src/components/JourneyView.tsx',
  '                    {/* Verified Platform Snapshot (Chapter 04) */}',
  '                    {/* Closing Statement inside Chapter 05 */}',
  '', 'Remove Journey statistics and promotional cards');
// Hide the empty preview frame while retaining genuine archival artifacts.
exact('src/components/JourneyView.tsx','{artifact && (','{artifact && !(artifact.kind === \'optional_preview\' && !artifact.src) && (','Hide empty historical image placeholders');
// Hide internal provenance notes in public UI without losing underlying archival metadata.
exact('src/components/JourneyView.tsx',
  '                            <span className="font-mono text-[10px] text-[#9AB4CE]/85 shrink-0">\n                              {l(artifact.provenanceNote)}\n                            </span>','',
  'Hide internal technical provenance labels');
if(errors.length){console.error('ABORT: no files written. Problems:\n'+errors.join('\n'));process.exit(1)}
for(const [name,f] of prepared){
  const changed=f.original!==f.current;
  console.log(`${changed?'CHANGED':'UNCHANGED'} ${name} ${sha(f.original)} -> ${sha(f.current)}`);
  if(apply&&changed)fs.writeFileSync(path.join(root,name),f.current,'utf8');
}
console.log(`${apply?'APPLIED':'DRY RUN'}: ${logs.length} operations; ${[...prepared.values()].filter(x=>x.original!==x.current).length} files altered.`);
