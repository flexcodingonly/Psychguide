import React from 'react';
import { candidateEvidence } from '../data/organCandidates01b';
export default function OrganEvidencePreview({med,organ,en}:{med:string;organ:string;en:boolean}) {
  const row = candidateEvidence.profiles.find(p=>p.medicationId===med && p.organ===organ);
  if(!row) return null;
  const ref = candidateEvidence.sources[row.sourceId];
  const lang = en ? 'en' : 'tr';
  return <aside className="rounded-xl border border-[#D5DEE7] bg-white p-4 text-sm leading-relaxed text-[#152438]">
    <strong>{en?'Editorial preview · No clinical sign-off':'Editör önizlemesi · Klinik onay yok'}</strong>
    <p className="mt-2 font-semibold">{ref.title} · {row.formulation} · US</p>
    {Object.entries(row.fields).map(([key,text])=><p className="mt-2" key={key}>{text[lang]}</p>)}
    <a className="underline" href={ref.url} target="_blank" rel="noopener noreferrer">DailyMed § {row.section}</a>
    <p className="mt-2">{en?'Check local product information. Do not use for automated dosing.':'Yerel KÜB ile karşılaştırın. Otomatik doz hesabında kullanmayın.'}</p>
  </aside>
}
