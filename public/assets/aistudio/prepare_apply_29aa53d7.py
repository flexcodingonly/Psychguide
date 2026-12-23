#!/usr/bin/env python3
"""TRPsych 8.1 surgical evidence-linked content patch preparer. Standard library only.

Usage from this pack: python prepare_apply.py --repo /path/to/Psychguide [--apply]
Without --apply performs read-only planning; with --apply writes human-reviewable source changes.
"""
from __future__ import annotations
import argparse,json,re,hashlib,pathlib,sys,collections
PACK=pathlib.Path(__file__).resolve().parent
BASE_SHA='5006195115985c19be1d6cdad8760e985fa1d877'
CLINICAL=json.loads((PACK/'EN_CLINICAL_60_FULL_EVIDENCE.json').read_text(encoding='utf-8'))
PHEN=json.loads((PACK/'PHENOMENA_36_BILINGUAL_EVIDENCE.json').read_text(encoding='utf-8'))
SOURCES=json.loads((PACK/'SOURCE_REGISTRY_VERIFIED.json').read_text(encoding='utf-8'))
assert len(CLINICAL)==60 and len(PHEN)==36 and len(SOURCES)>=40
assert len({v['id'] for v in CLINICAL})==60 and len({v['id'] for v in PHEN})==36
for v in CLINICAL+PHEN:
 for s in v['sourceKeys']: assert s in SOURCES,(v['id'],s)

def jdump(v): return json.dumps(v,ensure_ascii=False,indent=2)
def src_map(rows):
 result={}
 for row in rows:
  t=dict(row)
  t['references']=[{'label':SOURCES[s]['label'],'url':SOURCES[s]['url']} for s in row['sourceKeys']]
  result[row['id']]=t
 return result

def source_module(var,rows):
 return ('/** TRPsych 8.1: subject-specific, source-mapped editorial material.\n'
         ' * NOT a substitute for the diagnostic manuals or physician sign-off. */\n'
         'export const '+var+': Record<string, any> = '+jdump(src_map(rows))+';\n')

def insert_once(s,anchor,what,description):
 if s.count(anchor)!=1: raise ValueError(f'{description}: expected exactly one anchor, found {s.count(anchor)}')
 return s.replace(anchor,what,1)

def transform_en(s):
 # Keep curated source untouched; replace ONLY default fallback before its generic return.
 s=insert_once(s,"import { CURATED_EN_MEDICATIONS_EXPANSION } from './enMedicationsExpansion';",
       "import { CURATED_EN_MEDICATIONS_EXPANSION } from './enMedicationsExpansion';\nimport { SEO81_CLINICAL_EVIDENCE } from './seo81ClinicalEvidence';",'clinical import')
 anchor='''  return {\n    ...d,\n    name: nameEn,\n    category: catEn,\n    dsmCode: dsmCodeEn,\n    icd11Code: icd11CodeEn,\n    ...(localizedRegulatoryNote ? { regulatoryStatusNote: localizedRegulatoryNote } : {}),\n    summary: `${nameEn}'''
 branch='''  const clinical81 = SEO81_CLINICAL_EVIDENCE[d.id];
  if (clinical81) {
    // Preserve identity/codes and existing section structure; remove misleading generic
    // universal DSM criteria and indiscriminate first-line treatment assertions.
    return {
      ...d,
      name: nameEn,
      category: catEn,
      dsmCode: dsmCodeEn,
      icd11Code: icd11CodeEn,
      ...(localizedRegulatoryNote ? { regulatoryStatusNote: localizedRegulatoryNote } : {}),
      summary: clinical81.summary,
      durationRequired: 'Apply condition-specific DSM-5-TR / ICD-11 timing and impairment thresholds; see the relevant primary manual.',
      coreCriteria: [clinical81.summary, clinical81.assessmentAndDifferential],
      exclusions: [clinical81.assessmentAndDifferential],
      subtypesOrSpecifiers: [],
      differentialDiagnosis: [{
        condition: 'Condition-specific differential and evaluation',
        distinguishingFeatures: clinical81.assessmentAndDifferential
      }],
      firstLineTreatments: [{
        category: 'Biological / Support' as Disorder['firstLineTreatments'][number]['category'],
        recommendation: clinical81.evidenceBasedCare,
        levelOfEvidence: 'Source-mapped clinical synthesis (physician review pending)'
      }],
      clinicalPearls: [clinical81.clinicalSafetyAndNosology],
      dsm5TrNotes: `For ${nameEn}, apply the actual DSM-5-TR criteria and specifiers rather than a universal syndrome template.`,
      icd11Notes: `Consult WHO ICD-11 requirements and nosological differences for ${nameEn}.`,
      references: clinical81.references.map((r: {label:string;url:string}) => `${r.label} — ${r.url}`)
    };
  }

'''
 s=insert_once(s,anchor,branch+anchor,'clinical fallback anchor')
 return s

def transform_phen(s):
 s=insert_once(s,"import { normalizeSearchText } from '../utils/searchNormalization';",
               "import { normalizeSearchText } from '../utils/searchNormalization';\nimport { SEO81_PHENOMENA_EVIDENCE } from './seo81PhenomenaEvidence';",'phen import')
 s=insert_once(s,'  emptyReferencesNote: string;\n} {\n  const cat =',
               '  emptyReferencesNote: string;\n  references?: readonly {label:string;url:string}[];\n} {\n  const cat =','phen return type')
 anchor="  const isEn = lang === 'en';\n  const aliasText ="
 inject="""  const isEn = lang === 'en';
  const subject81 = SEO81_PHENOMENA_EVIDENCE[term.id];
  if (subject81) {
    const label = isEn ? term.nameEn : term.nameTr;
    const definition = isEn ? subject81.definitionEn : subject81.definitionTr;
    const boundary = isEn ? subject81.boundaryEn : subject81.boundaryTr;
    const example = isEn ? subject81.clinicalExampleEn : subject81.clinicalExampleTr;
    const exampleLabel = isEn ? 'Illustrative example (not a diagnostic test)' : 'Örnek (tanı testi değildir)';
    return {
      summaryParagraphs: [`${label}: ${definition}`, `${boundary} ${exampleLabel}: ${example}`] as [string, string],
      framingHeading: isEn ? 'Clinical context and diagnostic boundaries' : 'Klinik bağlam ve tanısal sınırlar',
      framingBody: boundary,
      classificationLabel: isEn ? 'Source-mapped clinical concept' : 'Kaynaklı klinik kavram',
      emptyReferencesNote: isEn
        ? 'Source references mapped; formal physician review has not yet been completed.'
        : 'Bilimsel kaynaklar eşleştirilmiştir; hekim son incelemesi henüz tamamlanmamıştır.',
      references: subject81.references
    };
  }
  const aliasText ="""
 s=insert_once(s,anchor,inject,'phen summary branch')
 return s

def transform_phen_view(s):
 s=insert_once(s,'          summaryParagraphs={summary.summaryParagraphs}',
               '          summaryParagraphs={summary.summaryParagraphs}\n          references={summary.references}','phen UI references')
 old="isEn ? 'Under Development · Pending Physician Review' : 'Geliştiriliyor · Hekim İncelemesi Bekliyor'"
 # Only change review status label for source-mapped records, don't assert physician review.
 if old not in s: raise ValueError('phen UI status anchor missing')
 s=s.replace(old,"isEn ? 'Source-mapped · Pending Physician Review' : 'Kaynaklı · Hekim İncelemesi Bekliyor'",1)
 s=s.replace('This conceptual reference entry is publicly available for educational clarity and differential awareness; formal physician verification and dedicated primary citations are pending.',
             'Scientific references are linked for this concept; formal physician review is still pending.')
 s=s.replace('Bu kavramsal başvuru maddesi bilgilendirme ve ayırıcı çerçeve amacıyla erişime açıktır; hekim incelemesi ve özgül birincil kaynak doğrulaması geliştirme aşamasındadır.',
             'Bu kavram için özgül bilimsel kaynaklar eşleştirilmiştir; hekim son incelemesi henüz tamamlanmamıştır.')
 return s

def transform_sitemap(s):
 anchor="      lead: summary.summaryParagraphs.join(' '),\n      bullets: ["
 replacement="      lead: summary.summaryParagraphs.join(' '),\n      citations: summary.references?.map((r) => `${r.label} — ${r.url}`) ?? [],\n      bullets: ["
 s=insert_once(s,anchor,replacement,'phen generated citations')
 term = "lang === 'en' ? 'Under Development · Pending Physician Review' : 'Geliştiriliyor · Hekim İncelemesi Bekliyor'"
 start=s.index("      lead: summary.summaryParagraphs.join(' '),")
 if term not in s[start:start+1200]:raise ValueError('phen-generated-specific review label missing')
 s=s[:start]+s[start:].replace(term,
       "lang === 'en' ? 'Scientific sources mapped · Physician review pending' : 'Bilimsel kaynaklı · Hekim incelemesi bekliyor'",1)
 return s

PATIENT={
 'autism':{
 'summary':'Erişkin değerlendirmesinde çocukluktan süren sosyal iletişim ve yinelenen davranış örüntülerinin uzunlamasına öyküsü, duyusal profil, eş tanılar ve destek gereksinimi birlikte değerlendirilir. Sosyal maskeleme tek başına tanı koydurmaz; aşıların otizme neden olduğu iddiası bilimsel olarak desteklenmez.',
 'differential':'DEHB, sosyal anksiyete, dil/iletişim bozuklukları, zihinsel gelişimsel farklılıklar ve obsesif örüntüler ayırıcı tanıda ve eş tanı olarak değerlendirilir; tek çevrim içi test tanı aracı değildir.',
 'faq':('Erişkin yaşta otizm tanısı konabilir mi?','Evet. Başlangıç çocukluktadır ancak tanı erişkinlikte konabilir; gelişimsel öykü ve güncel işlev klinik olarak birlikte değerlendirilir.'),
 'refs':['CG142','NG87']},
 'borderline':{
 'summary':'Duygusal dalgalanmalarla bipolar dönemlerin ayırımında yalnız tetikleyici veya saatlik süre yetmez: uyku ihtiyacı, enerji, dönemsellik, işlev değişimi, öykü ve eş tanılar birlikte araştırılır. Yapılandırılmış psikoterapi tedavinin merkezindedir; kişilik bozukluğunun kendisi için rutin ilaç başlanması önerilmez.',
 'differential':'Bipolar I/II, travma ilişkili bozukluklar, duygudurum ve madde kullanım durumları ile eş tanılar uzunlamasına öyküyle ayırt edilir. Kendine zarar düşüncesinde yalnız kategorik risk puanı değil bütüncül güvenlik formülasyonu yapılır.',
 'faq':('Borderline kişilik bozukluğunda ilaç şart mıdır?','Hayır. NICE CG78 yapılandırılmış psikoterapiyi ve eşlik eden ayrı durumların değerlendirilmesini önerir; rutin ilaç tedavisi BKB çekirdek belirtileri için tek başına tercih edilmez.'),
 'refs':['CG78','NG225']},
 'addiction':{
 'summary':'Bağımlılıkta tolerans veya yoksunluk tanı için her zaman zorunlu değildir; maddeyle ilgili kontrol kaybı, zararına rağmen sürdürme ve işlevsellik esas alınır. Alkol ve benzodiazepin yoksunluğu ağır seyredebilir; opioid kullanım bozukluğunda yalnızca detoksifikasyon uzun dönem tedavinin yerine geçmez.',
 'differential':'Alkol, opioid, sedatif, uyarıcı ve kumar oynama bozukluğu birbirinden farklı tedavi gerektirir. Maddeye bağlı belirtiler ile eşlik eden birincil duygudurum, psikotik veya anksiyete bozuklukları ayrıntılı olarak değerlendirilir; opioid tedavisinde kanıta dayalı ilaç seçenekleri ve nalokson erişimi ayrıca ele alınır.',
 'faq':('Bağımlılık tedavisinde yalnız detoks yeterli midir?','Genellikle hayır. Özellikle opioid kullanım bozukluğunda kanıta dayalı uzun dönem tedavi ve takip önemlidir; alkol veya benzodiazepin yoksunluğu ise hekim gözetimi gerektirebilir.'),
 'refs':['SAMHSA','ASAM_AUD']},
 'dementia':{
 'summary':'Demans yalnız unutkanlık değildir; bellek, dil, planlama, görsel-uzamsal beceriler ve davranış alanlarında gerileyen işlevsellik önemlidir. Hafif bilişsel bozukluk, depresyon, uyku/duyu kayıpları ve antikolinerjik ilaç yükü değerlendirilir; deliryumun ani başlangıcı ve dalgalanan dikkati tıbbi acil olabilir.',
 'differential':'Deliryum saatler-günler içinde ortaya çıkan dikkat/bilinç değişiklikleriyle seyredebilir ve mevcut demansın üzerine eklenebilir. Alzheimer, vasküler, Lewy cisimcikli ve frontotemporal tablolar farklı klinik örüntülere sahiptir.',
 'faq':('Unutkanlık her zaman demans mıdır?','Hayır. Yaşla ilişkili değişiklikler, depresyon, uyku bozuklukları, ilaç etkileri veya hafif bilişsel bozukluk demansla aynı değildir; işlev kaybı ve nedenler klinik olarak incelenir.'),
 'refs':['NG97','WHO']},
 'postpartum':{
 'summary':'Doğum sonrası hüznü genellikle kısa sürelidir; depresyon, intruzif düşünceler ve postpartum psikoz ayrı değerlendirilmelidir. İstenmeyen, kişiye yabancı düşünceler tek başına psikotik inanç veya zarar verme niyetini göstermez. Gerçeklik değerlendirmesinde bozulma, mani, dezorganizasyon ya da yakın riskte acil başvuru gerekir.',
 'differential':'Postpartum obsesif intruzif düşünce ile sanrısal düşünce arasındaki içgörü/niyet ayrımı klinik güvenlik açısından önemlidir. Bipolar ve postpartum psikoz öyküsü, ağır uykusuzluk ve emzirme dönemi ilaç yarar-zarar dengesi ayrıca incelenir.',
 'faq':('Bebeğe zarar gelmesiyle ilgili istemsiz düşünceler psikoz mudur?','Hayır; istemsiz, rahatsız edici ego-distonik düşünceler tek başına psikoz demek değildir. Niyet, içgörü, eşlik eden mani/psikoz ve güvenlik riski uzman tarafından değerlendirilmelidir.'),
 'refs':['CG192','NG225']},
}

DRUGS=json.loads((PACK/'THREE_MEDICATION_META_PRIMARY_SOURCE.json').read_text(encoding='utf-8'))
assert len(DRUGS)==3

def transform_med_meta(s):
 # Source-checked and individual 3 route corrections. Never alter existing, edited entries.
 for drug in DRUGS:
  if re.search(r"['\"]"+re.escape(drug['path'])+r"['\"]\s*:",s):
   raise ValueError('Existing targeted meta override, manual merge required: '+drug['path'])
 pos=s.rfind('\n};')
 if pos<0:raise ValueError('No final TS metadata map close')
 patch='\n  // SEO 8.1: independently source-checked medication pharmacokinetic metadata.\n'
 for drug in DRUGS:
  patch+='  '+json.dumps(drug['path'],ensure_ascii=False)+': '+json.dumps(drug['proposedDescription'],ensure_ascii=False)+',\n'
 return s[:pos]+patch+s[pos:]

SEXUAL_TR=[
 'Klinik değerlendirmede spontan ve yanıtla ortaya çıkan cinsel istek ayırt edilebilir. Düşük istek, ancak kişinin kendi bağlamında kalıcı sıkıntı veya işlev güçlüğü yarattığında tıbbi değerlendirme gerektirebilir; aseksüellik kendi başına bozukluk değildir.',
 'İlaçlar (özellikle bazı antidepresanlar), depresyon, ilişki dinamikleri, ağrı, hormonal durum ve kronik hastalıklar birlikte gözden geçirilir. Tek bir hormon testi ya da bir kişilik özelliği tanıyı belirlemez.'
]
SEXUAL_EN=[
 'Sexual desire may be spontaneous or responsive to context and stimulation. Low desire alone is not a disorder; personal distress, duration, context and individual preferences are central, and asexuality is not a pathology.',
 'Assessment considers medication effects (including antidepressants), pain, mood, sleep, hormonal or medical factors and relationship context; no single laboratory measure establishes the diagnosis.'
]

def transform_patient(s):
 if 'TRPSYCH_EVIDENCE_81_PATIENT_COMPLETIONS' in s: return s
 block=[]
 for key,d in PATIENT.items():
  refs=[SOURCES[k]['url'] for k in d['refs']]
  block.append(f'''  {{
    const v = DISORDERS_PATIENT_DATA[{json.dumps(key)}];
    const add = {json.dumps(d['summary'],ensure_ascii=False)};
    if (v && !v.whatIs.includes(add)) v.whatIs += '\\n\\n' + add;
    if (v) {{
      const delta = {json.dumps(d['differential'],ensure_ascii=False)};
      if (!v.differentialDiagnosis?.includes(delta)) v.differentialDiagnosis = [v.differentialDiagnosis, delta].filter(Boolean).join('\\n\\n');
      const faq = {jdump({'q':d['faq'][0],'a':d['faq'][1]})};
      if (!v.faqs.some((f) => f.q === faq.q)) v.faqs.push(faq);
      v.sources = [...new Set([...(v.sources || []), ...{jdump(refs)}])];
    }}
  }}''')
 s+='\n// TRPSYCH_EVIDENCE_81_PATIENT_COMPLETIONS: Evidence-linked narrow additions.\n'+'\n'.join(block)+'\n'
 return s

def transform_sexual(s):
 # Append 2 paragraphs to existing bilingual arrays by an exact stable existing sentence.
 tr="      'Aseksüellik cinsel işlev bozukluğuyla eş anlamlı değildir.'"
 en="      'Asexuality is not synonymous with sexual dysfunction.'"
 if tr not in s: raise ValueError('sexual Turkish anchor missing')
 s=insert_once(s,tr,tr+',\n'+',\n'.join('      '+json.dumps(t,ensure_ascii=False) for t in SEXUAL_TR),'sexual TR paragraphs')
 if en not in s: raise ValueError('sexual English anchor missing')
 s=insert_once(s,en,en+',\n'+',\n'.join('      '+json.dumps(t,ensure_ascii=False) for t in SEXUAL_EN),'sexual EN paragraphs')
 return s


TARGETS={
 'src/i18n/enClinicalData.ts':transform_en,
 'src/data/phenomenaData.ts':transform_phen,
 'src/components/PhenomenaView.tsx':transform_phen_view,
 'scripts/generate-sitemap.ts':transform_sitemap,
 'src/data/patientGuidesData.ts':transform_patient,
 'src/data/sexualHealthData.ts':transform_sexual,
 'src/utils/selectiveMetaOverrides.ts':transform_med_meta,
}

if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--repo',required=True);parser.add_argument('--apply',action='store_true');args=parser.parse_args()
 root=pathlib.Path(args.repo).resolve()
 if not (root/'src'/'i18n'/'enClinicalData.ts').is_file():sys.exit('ERROR: Expected Psychguide repo; wrong --repo?')
 if not (root/'reports/SEO_7_6_FULL_990/SUMMARY.json').exists():sys.exit('ERROR: 7.6 baseline absent; STOP rather than applying to wrong repo')
 files={}
 for name,fx in TARGETS.items():
  old=(root/name).read_text(encoding='utf-8')
  if 'TRPSYCH_EVIDENCE_81' in old or 'SEO81_CLINICAL_EVIDENCE' in old or 'SEO81_PHENOMENA_EVIDENCE' in old or 'SEO 8.1: independently source-checked' in old or 'Scientific sources mapped · Physician review pending' in old or 'references={summary.references}' in old or 'Klinik değerlendirmede spontan ve yanıtla ortaya çıkan cinsel istek ayırt edilebilir.' in old:
   print('SKIP already applied marker:',name);continue
  try: newer=fx(old)
  except Exception as e:sys.exit(f'ERROR zero writes: {name}: {e}')
  if newer==old:sys.exit(f'ERROR zero writes: {name}: no change')
  files[name]=newer
 files['src/i18n/seo81ClinicalEvidence.ts']=source_module('SEO81_CLINICAL_EVIDENCE',CLINICAL)
 files['src/data/seo81PhenomenaEvidence.ts']=source_module('SEO81_PHENOMENA_EVIDENCE',PHEN)
 result={'baseline':BASE_SHA,'status':'READY_TO_APPLY' if not args.apply else 'APPLIED_NEEDS_BUILD','filesChangedOrCreated':list(files),'conditionSpecificEnglishClinicalRecords':len(CLINICAL),'bilingualPhenomenaRecords':len(PHEN),'phenomenaRoutesAffected':2*len(PHEN),'patientGuidesSupplemented':len(PATIENT),'sexualHealthBilingualTopicSupplemented':1,'preserves': ['existing URLs','old SEO overrides','canonical/hreflang','keyword registry','existing body paragraphs','existing real citations','physician review status'],'sourceRegistryCount':len(SOURCES)}
 if args.apply:
  for name,contents in files.items():
   dest=root/name;dest.parent.mkdir(parents=True,exist_ok=True);dest.write_text(contents,encoding='utf-8')
  out=root/'reports'/'TRPSYCH_EVIDENCE_8_1_MANIFEST.json';out.write_text(jdump(result)+'\n',encoding='utf-8')
 else:print('DRY RUN: nothing written. Run with --apply to modify files.')
 print(jdump(result))
