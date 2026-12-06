import React, { useState, useMemo } from 'react';
import {
  AlertTriangle,
  ShieldAlert,
  Search,
  ArrowLeftRight,
  Info,
  ExternalLink,
  Zap,
  Globe,
  BookOpen,
  ArrowUpRight,
  Check
} from 'lucide-react';
import { DRUG_INTERACTIONS_DATA, CYP_ENZYMES_DATA } from '../data/interactionsData';
import { ClinicalInteractionCategory, DrugInteraction, InteractionSeverity } from '../types';

function matchesDrugTerm(ruleField: string, selectedName: string): boolean {
  const rf = ruleField.toLocaleLowerCase('tr-TR');
  const sn = selectedName.toLocaleLowerCase('tr-TR');
  if (rf.includes(sn)) return true;

  // Map individual SSRI/SNRI to rule rows covering SSRI / SNRI class
  const ssriSnriTokens = ['fluoksetin', 'sertralin', 'paroksetin', 'essitalopram', 'sitalopram', 'venlafaksin', 'duloksetin'];
  if (ssriSnriTokens.some((tok) => sn.includes(tok)) && (rf.includes('ssri') || rf.includes(sn.split(' ')[0]))) {
    return true;
  }
  const bzdTokens = ['diazepam', 'alprazolam', 'lorazepam', 'klonazepam'];
  if (bzdTokens.some((tok) => sn.includes(tok)) && rf.includes('benzodiazepin')) {
    return true;
  }
  const apTokens = ['haloperidol', 'klorpromazin', 'olanzapin', 'ketiapin', 'aripiprazol', 'risperidon', 'paliperidon', 'ziprasidon', 'amisülprid'];
  if (apTokens.some((tok) => sn.includes(tok)) && rf.includes('antipsikotik')) {
    return true;
  }
  const firstWord = sn.split(/[\s(/]+/)[0];
  if (firstWord && firstWord.length >= 4 && rf.includes(firstWord)) {
    return true;
  }
  return false;
}

export const InteractionChecker: React.FC = () => {
  const [mainPage, setMainPage] = useState<'page1_external' | 'page2_internal'>('page1_external');
  const [internalTab, setInternalTab] = useState<'dual' | 'table' | 'multicheck' | 'cyp'>('dual');

  const [drugA, setDrugA] = useState<string>('Lityum');
  const [drugB, setDrugB] = useState<string>('NSAİİ (İbuprofen, Naproksen)');
  const [selectedMultiDrugs, setSelectedMultiDrugs] = useState<string[]>([
    'Lityum',
    'NSAİİ (İbuprofen, Naproksen)'
  ]);

  const [tableSearch, setTableSearch] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'all' | InteractionSeverity>('all');

  const commonDrugList = [
    'Lityum',
    'Klozapin',
    'Fluoksetin',
    'Paroksetin',
    'Fluvoksamin',
    'Sertralin',
    'Essitalopram',
    'Sitalopram',
    'Venlafaksin',
    'Duloksetin',
    'Mirtazapin',
    'Bupropion',
    'Vortioksetin',
    'Valproat (Sodyum Valproat)',
    'Lamotrijin',
    'Karbamazepin',
    'Haloperidol',
    'Olanzapin',
    'Ketiapin',
    'Aripiprazol',
    'Risperidon',
    'Diazepam (Benzodiazepin)',
    'Alprazolam',
    'Lorazepam',
    'Klonazepam',
    'Moklobemid (RIMA)',
    'İrreversibl MAOI (Fenelzin / Tranilsipromin)',
    'Linezolid / Metilen Mavisi',
    'Tramadol (Opioid Analjezik)',
    'Opioidler (Morfin / Metadon / Buprenorfin)',
    'NSAİİ (İbuprofen, Naproksen)',
    'Metoklopramid (Metpamid)',
    'Siprofloksasin',
    'Tamoksifen',
    'Kombine Oral Kontraseptifler',
    'ACE İnhibitörleri / ARB (Ramipril, Enalapril)',
    'Tiyazid Diüretikler (Hidroklorotiyazid)',
    'Omeprazol / Esomeprazol'
  ];

  const presetPairs = [
    { label: 'Lityum + NSAİİ', nameA: 'Lityum', nameB: 'NSAİİ (İbuprofen, Naproksen)' },
    { label: 'Lityum + ACE/ARB', nameA: 'Lityum', nameB: 'ACE İnhibitörleri / ARB (Ramipril, Enalapril)' },
    { label: 'Lityum + Tiyazid', nameA: 'Lityum', nameB: 'Tiyazid Diüretikler (Hidroklorotiyazid)' },
    { label: 'Klozapin + Fluvoksamin', nameA: 'Klozapin', nameB: 'Fluvoksamin' },
    { label: 'Klozapin + Siprofloksasin', nameA: 'Klozapin', nameB: 'Siprofloksasin' },
    { label: 'Klozapin + Karbamazepin', nameA: 'Klozapin', nameB: 'Karbamazepin' },
    { label: 'SSRI + İrreversibl MAOI', nameA: 'Fluoksetin', nameB: 'İrreversibl MAOI (Fenelzin / Tranilsipromin)' },
    { label: 'SSRI + Moklobemid (RIMA)', nameA: 'Sertralin', nameB: 'Moklobemid (RIMA)' },
    { label: 'Paroksetin + Tamoksifen', nameA: 'Paroksetin', nameB: 'Tamoksifen' },
    { label: 'Valproat + Lamotrijin', nameA: 'Valproat (Sodyum Valproat)', nameB: 'Lamotrijin' },
    { label: 'BZD + Opioid (FDA)', nameA: 'Diazepam (Benzodiazepin)', nameB: 'Opioidler (Morfin / Metadon / Buprenorfin)' },
    { label: 'Karbamazepin + OKS', nameA: 'Karbamazepin', nameB: 'Kombine Oral Kontraseptifler' }
  ];

  const findPairMatches = (a: string, b: string): DrugInteraction[] => {
    if (!a || !b || a === b) return [];
    return DRUG_INTERACTIONS_DATA.filter(
      (item) =>
        (matchesDrugTerm(item.drugA, a) && matchesDrugTerm(item.drugB, b)) ||
        (matchesDrugTerm(item.drugA, b) && matchesDrugTerm(item.drugB, a))
    );
  };

  const dualResults = useMemo(() => findPairMatches(drugA, drugB), [drugA, drugB]);

  const multiInteractions = useMemo(() => {
    if (selectedMultiDrugs.length < 2) return [];
    const results: { pairA: string; pairB: string; interaction: DrugInteraction }[] = [];
    const seen = new Set<string>();

    for (let i = 0; i < selectedMultiDrugs.length; i++) {
      for (let j = i + 1; j < selectedMultiDrugs.length; j++) {
        const dA = selectedMultiDrugs[i];
        const dB = selectedMultiDrugs[j];
        const matches = findPairMatches(dA, dB);
        matches.forEach((found) => {
          const key = `${dA}|${dB}|${found.title}`;
          if (!seen.has(key)) {
            seen.add(key);
            results.push({ pairA: dA, pairB: dB, interaction: found });
          }
        });
      }
    }
    return results;
  }, [selectedMultiDrugs]);

  const filteredInteractions = useMemo(() => {
    return DRUG_INTERACTIONS_DATA.filter((item) => {
      const q = tableSearch.toLowerCase();
      const matchesSearch =
        item.drugA.toLowerCase().includes(q) ||
        item.drugB.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.mechanism.toLowerCase().includes(q) ||
        item.clinicalRisk.toLowerCase().includes(q);
      const matchesSeverity = severityFilter === 'all' || item.severity === severityFilter;
      return matchesSearch && matchesSeverity;
    });
  }, [tableSearch, severityFilter]);

  const getBadgeMeta = (item: DrugInteraction) => {
    const cat: ClinicalInteractionCategory =
      item.clinicalCategory ||
      (item.severity === 'contraindicated'
        ? 'official_contraindication'
        : item.severity === 'major'
        ? 'dose_adjust_monitor'
        : 'variable_clinical_significance');

    switch (cat) {
      case 'official_contraindication':
        return {
          label: 'Resmi Kontrendikasyon',
          badgeClass: 'bg-red-50 text-red-800 border border-red-300 font-bold',
          dotColor: 'bg-red-600',
          borderAccent: 'border-red-600'
        };
      case 'avoid_recommended':
        return {
          label: 'Birlikte Kullanımdan Kaçınılmalı',
          badgeClass: 'bg-red-50 text-red-800 border border-red-300 font-bold',
          dotColor: 'bg-red-500',
          borderAccent: 'border-red-500'
        };
      case 'dose_adjust_monitor':
        return {
          label: 'Doz Düzenlemesi & Yakın İzlem',
          badgeClass: 'bg-amber-50 text-amber-900 border border-amber-300 font-bold',
          dotColor: 'bg-amber-500',
          borderAccent: 'border-amber-600'
        };
      case 'variable_clinical_significance':
        return {
          label: 'Klinik Önemi Değişken Etkileşim',
          badgeClass: 'bg-neutral-100 text-neutral-800 border border-neutral-300 font-semibold',
          dotColor: 'bg-neutral-500',
          borderAccent: 'border-neutral-400'
        };
      default:
        return {
          label: 'Teorik / Sınırlı Kanıt',
          badgeClass: 'bg-neutral-100 text-neutral-600 border border-neutral-200',
          dotColor: 'bg-neutral-400',
          borderAccent: 'border-neutral-300'
        };
    }
  };

  return (
    <div className="space-y-6">
      <div className="border border-[#D5DEE7] bg-white p-5 sm:p-6 text-[#0F1C2E] rounded-xl">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#E9EEF3] border border-[#D5DEE7] text-[#1B2A41] text-xs font-mono uppercase tracking-wider mb-2 rounded-lg">
          <ShieldAlert className="w-3.5 h-3.5 text-[#1B2A41]" />
          İlaç Etkileşim &amp; Toksisite Güvenliği
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1C2E] font-serif">
          Psikiyatrik İlaç Etkileşim Portalı
        </h1>
        <p className="text-[#3B4E5C] text-sm mt-1 max-w-2xl leading-relaxed">
          Kapsamlı dış etkileşim veri tabanları (Medscape, CredibleMeds, Flockhart CYP), dahili psikiyatrik etkileşim tabloları ve CYP450 izoenzim profilleri.
        </p>
      </div>

      {/* Section 18 Mandatory Database Disclaimer */}
      <div className="p-3.5 bg-[#f6ecd6] border border-[#e6d5ad] rounded-xl flex items-start gap-2.5 text-xs text-[#724e10]">
        <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#724e10]" />
        <p className="leading-relaxed">
          Veri tabanında bir etkileşim kaydı bulunmaması, etkileşim olmadığı veya kombinasyonun güvenli olduğu anlamına gelmez. Çoklu ilaç kombinasyonları her zaman kapsamlı resmi ürün bilgisi ve referans checker araçlarıyla doğrulanmalıdır.
        </p>
      </div>

      {/* Main Switcher */}
      <div className="flex border border-[#D5DEE7] bg-white p-1 gap-2 rounded-xl">
        <button
          onClick={() => setMainPage('page1_external')}
          className={`flex-1 py-3 px-4 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer rounded-lg ${
            mainPage === 'page1_external' ? 'bg-[#1B2A41] text-white' : 'text-[#4E616E] hover:text-[#1B2A41] hover:bg-[#E9EEF3]/60'
          }`}
        >
          <Globe className="w-4 h-4" />
          <span>1. SAYFA: Dış Klinik Veri Tabanları (Medscape / CredibleMeds)</span>
        </button>

        <button
          onClick={() => setMainPage('page2_internal')}
          className={`flex-1 py-3 px-4 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer rounded-lg ${
            mainPage === 'page2_internal' ? 'bg-[#1B2A41] text-white' : 'text-[#4E616E] hover:text-[#1B2A41] hover:bg-[#E9EEF3]/60'
          }`}
        >
          <ShieldAlert className="w-4 h-4" />
          <span>2. SAYFA: Dahili Özet Etkileşim Aracı &amp; CYP Tabloları</span>
        </button>
      </div>

      {mainPage === 'page1_external' && (
        <div className="space-y-6">
          <div className="border border-[#D5DEE7] bg-white p-6 sm:p-8 rounded-xl">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#E9EEF3] text-[#1B2A41] text-xs font-mono font-bold uppercase rounded-lg">
                  Öncelikli Kapsamlı İlaç Etkileşim Başvurusu
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-neutral-900 tracking-tight font-display">
                  Medscape Drug Interaction Checker
                </h2>
                <p className="text-neutral-700 text-sm sm:text-base leading-relaxed">
                  Çoklu reçete rejimlerinde psikiyatrik ve genel tıbbi ilaçların farmakokinetik (CYP, P-gp) ve farmakodinamik etkileşimlerini taramak için yaygın kullanılan kapsamlı etkileşim denetleyicisi.
                </p>
                <div className="text-xs text-neutral-700 flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 font-mono">
                  <span className="flex items-center gap-1"><Check className="w-4 h-4" /> Çoklu İlaç Taraması</span>
                  <span className="flex items-center gap-1"><Check className="w-4 h-4" /> Mekanizma &amp; Şiddet Sınıflaması</span>
                </div>
              </div>
              <a
                href="https://reference.medscape.com/drug-interactionchecker"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-neutral-900 hover:bg-black text-white font-bold text-sm uppercase tracking-wider rounded-lg shrink-0"
              >
                <span>Medscape Interaction Checker&apos;ı Aç</span>
                <ArrowUpRight className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="border border-neutral-200 bg-white p-6 space-y-4 rounded-lg">
            <h3 className="text-lg font-bold text-neutral-900 flex items-center gap-2 font-display">
              <ExternalLink className="w-4 h-4 text-neutral-800" />
              Diğer Referans Etkileşim Kaynakları
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { org: 'Drugs.com', title: 'Drugs.com Interaction Checker', desc: 'İlaç-ilaç ve ilaç-besin etkileşim veri tabanı.', url: 'https://www.drugs.com/drug_interactions.html' },
                { org: 'CredibleMeds', title: 'QTc & Torsades de Pointes', desc: 'İlaçlara bağlı QTc uzaması ve aritmi risk sınıflaması.', url: 'https://crediblemeds.org' },
                { org: 'Indiana Univ', title: 'Flockhart CYP450 Table', desc: 'Sitokrom P450 substrat, inhibitör ve indükleyici kanıt tablosu.', url: 'https://drug-interactions.medicine.iu.edu/MainTable.aspx' },
                { org: 'DailyMed', title: 'FDA DailyMed KÜB/PI Arşivi', desc: 'Resmi güncel ürün bilgisi doz ve etkileşim bölümleri.', url: 'https://dailymed.nlm.nih.gov/dailymed/' }
              ].map((src) => (
                <a
                  key={src.org}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 bg-white border border-neutral-200 hover:border-neutral-500 flex flex-col justify-between rounded-lg"
                >
                  <div>
                    <span className="text-xs font-mono font-bold text-neutral-900 uppercase">{src.org}</span>
                    <h4 className="font-bold text-neutral-900 text-sm mt-1">{src.title}</h4>
                    <p className="text-xs text-neutral-500 mt-2">{src.desc}</p>
                  </div>
                  <div className="mt-4 flex items-center text-xs text-neutral-900 font-semibold gap-1">
                    <span>Siteye Git</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {mainPage === 'page2_internal' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2 border-b border-neutral-200 pb-3">
            {[
              { id: 'dual', label: 'Çift İlaç Seçici (A + B)' },
              { id: 'multicheck', label: `Çoklu Rejim (${selectedMultiDrugs.length} Seçili)` },
              { id: 'table', label: `Kayıtlı Etkileşim Tablosu (${filteredInteractions.length})` },
              { id: 'cyp', label: 'Sitokrom P450 (CYP) Enzimleri' }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setInternalTab(t.id as any)}
                className={`px-4 py-2 text-xs font-bold border rounded-lg cursor-pointer ${
                  internalTab === t.id ? 'bg-[#1B2A41] border-[#1B2A41] text-white' : 'bg-white border-neutral-200 text-neutral-600'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {internalTab === 'dual' && (
            <div className="space-y-6">
              <div className="border border-neutral-200 bg-white p-5 sm:p-6 rounded-lg space-y-4">
                <div>
                  <span className="text-xs font-mono text-neutral-700 uppercase block mb-2 font-bold">
                    Hızlı Klinik Senaryolar:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {presetPairs.map((p, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setDrugA(p.nameA);
                          setDrugB(p.nameB);
                        }}
                        className="px-2.5 py-1 text-xs border border-neutral-200 rounded-lg bg-[#F7F8F6] hover:border-neutral-500 cursor-pointer"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
                  <div className="md:col-span-5">
                    <label className="text-xs font-bold text-[#0F1C2E] uppercase block mb-1">1. İlaç</label>
                    <select
                      value={drugA}
                      onChange={(e) => setDrugA(e.target.value)}
                      className="w-full bg-white border border-neutral-200 text-neutral-900 text-xs sm:text-sm p-3 rounded-lg"
                    >
                      {commonDrugList.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-1 flex justify-center md:pt-5">
                    <button
                      onClick={() => {
                        const tmp = drugA;
                        setDrugA(drugB);
                        setDrugB(tmp);
                      }}
                      className="p-3 bg-neutral-100 border border-neutral-200 rounded-lg cursor-pointer"
                    >
                      <ArrowLeftRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="md:col-span-5">
                    <label className="text-xs font-bold text-[#0F1C2E] uppercase block mb-1">2. İlaç</label>
                    <select
                      value={drugB}
                      onChange={(e) => setDrugB(e.target.value)}
                      className="w-full bg-white border border-neutral-200 text-neutral-900 text-xs sm:text-sm p-3 rounded-lg"
                    >
                      {commonDrugList.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {dualResults.length > 0 ? (
                <div className="space-y-4">
                  {dualResults.map((res, rIdx) => {
                    const badge = getBadgeMeta(res);
                    return (
                      <div key={rIdx} className={`border-2 ${badge.borderAccent} bg-white p-6 space-y-4 rounded-xl`}>
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
                          <span className={`px-3 py-1 text-xs font-mono font-bold uppercase rounded-lg ${badge.badgeClass}`}>
                            {badge.label}
                          </span>
                          <span className="text-xs font-mono text-neutral-500">{res.evidenceSource}</span>
                        </div>
                        <h3 className="text-xl font-black text-neutral-900 font-display">{res.title}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                          <div className="p-4 bg-[#F7F8F6] border border-neutral-200 rounded-lg">
                            <span className="font-mono uppercase font-bold block mb-1">Mekanizma</span>
                            <p className="text-neutral-700 leading-relaxed">{res.mechanism}</p>
                          </div>
                          <div className="p-4 bg-[#F7F8F6] border border-neutral-200 rounded-lg">
                            <span className="font-mono uppercase font-bold block mb-1">Klinik Risk</span>
                            <p className="text-neutral-700 leading-relaxed">{res.clinicalRisk}</p>
                          </div>
                        </div>
                        <div className="p-4 bg-[#E9EEF3] border border-[#D5DEE7] text-xs rounded-lg">
                          <span className="font-bold uppercase block mb-1">Klinik Yönetim &amp; Önlem</span>
                          <p className="text-neutral-800 leading-relaxed">{res.management}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-6 border border-[#e6d5ad] bg-[#f6ecd6] text-center space-y-2 rounded-xl text-[#724e10]">
                  <Info className="w-7 h-7 mx-auto" />
                  <p className="text-sm font-semibold">
                    Veri Bulunmaması: &quot;{drugA}&quot; ve &quot;{drugB}&quot; için özet veri tabanında kayıtlı etkileşim eşleşmesi bulunamadı.
                  </p>
                  <p className="text-xs max-w-xl mx-auto">
                    Veri tabanında bir etkileşim kaydı bulunmaması, etkileşim olmadığı veya kombinasyonun güvenli olduğu anlamına gelmez. Kapsamlı tarama için Medscape, CredibleMeds ve resmi ürün bilgilerini kontrol ediniz.
                  </p>
                  <button
                    onClick={() => setMainPage('page1_external')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs bg-white text-black font-semibold rounded-lg cursor-pointer mt-2 border border-[#D5DEE7]"
                  >
                    <span>Dış Veri Tabanlarına Git</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}

          {internalTab === 'multicheck' && (
            <div className="space-y-6">
              <div className="border border-neutral-200 bg-white p-5 rounded-lg space-y-3">
                <span className="text-xs font-mono text-neutral-900 uppercase block font-bold">
                  Hastanın İlaçlarını Seçin:
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-48 overflow-y-auto p-2 border border-neutral-200 rounded-lg">
                  {commonDrugList.map((d) => {
                    const isSelected = selectedMultiDrugs.includes(d);
                    return (
                      <button
                        key={d}
                        onClick={() =>
                          setSelectedMultiDrugs((prev) => (isSelected ? prev.filter((i) => i !== d) : [...prev, d]))
                        }
                        className={`px-2.5 py-1 text-xs border rounded-lg cursor-pointer ${
                          isSelected ? 'bg-[#1B2A41] border-[#1B2A41] text-white font-bold' : 'bg-white border-neutral-200 text-neutral-700'
                        }`}
                      >
                        {isSelected ? `✓ ${d}` : `+ ${d}`}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-bold text-[#0F1C2E] uppercase font-mono">
                  Tespit Edilen Kayıtlı Çift Etkileşimleri ({multiInteractions.length})
                </h4>
                {multiInteractions.map((item, idx) => {
                  const badge = getBadgeMeta(item.interaction);
                  return (
                    <div key={idx} className="p-4 bg-white border border-neutral-200 space-y-2 rounded-lg">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded-lg ${badge.badgeClass}`}>
                          {badge.label}
                        </span>
                        <span className="text-sm font-bold text-neutral-900">
                          {item.pairA} + {item.pairB}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-neutral-800">{item.interaction.title}</p>
                      <p className="text-xs text-neutral-600">{item.interaction.management}</p>
                    </div>
                  );
                })}
                {multiInteractions.length === 0 && (
                  <div className="p-5 border border-[#e6d5ad] bg-[#f6ecd6] text-xs text-[#724e10] rounded-lg">
                    Özet veri tabanında seçili ajanlar arasında doğrudan eşleşme bulunamadı. Veri tabanında bir etkileşim kaydı bulunmaması, etkileşim olmadığı veya kombinasyonun güvenli olduğu anlamına gelmez.
                  </div>
                )}
              </div>
            </div>
          )}

          {internalTab === 'table' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                  <input
                    type="text"
                    placeholder="İlaç adı, toksisite veya mekanizma ara..."
                    value={tableSearch}
                    onChange={(e) => setTableSearch(e.target.value)}
                    className="w-full bg-white border border-neutral-200 pl-9 pr-4 py-2 text-sm rounded-lg"
                  />
                </div>
                <div className="flex gap-1.5">
                  {(['all', 'contraindicated', 'major', 'moderate'] as const).map((sev) => (
                    <button
                      key={sev}
                      onClick={() => setSeverityFilter(sev)}
                      className={`px-3 py-1 text-xs border rounded-lg cursor-pointer ${
                        severityFilter === sev ? 'bg-[#1B2A41] text-white border-[#1B2A41] font-bold' : 'bg-white border-neutral-200 text-neutral-600'
                      }`}
                    >
                      {sev === 'all' ? 'Tümü' : sev === 'contraindicated' ? 'Kontrendike' : sev === 'major' ? 'Majör' : 'Orta'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border border-neutral-200 bg-white overflow-x-auto rounded-lg">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#E9EEF3] text-neutral-900 uppercase font-mono border-b border-neutral-200">
                    <tr>
                      <th className="p-3">Kategori</th>
                      <th className="p-3">İlaç A</th>
                      <th className="p-3">İlaç B</th>
                      <th className="p-3">Klinik Risk</th>
                      <th className="p-3">Yönetim</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 text-neutral-700">
                    {filteredInteractions.map((item, idx) => {
                      const badge = getBadgeMeta(item);
                      return (
                        <tr key={idx} className="hover:bg-neutral-50">
                          <td className="p-3 whitespace-nowrap">
                            <span className={`px-2 py-0.5 text-[10px] font-mono rounded-lg ${badge.badgeClass}`}>
                              {badge.label}
                            </span>
                          </td>
                          <td className="p-3 font-semibold text-neutral-900">{item.drugA}</td>
                          <td className="p-3 font-semibold text-neutral-900">{item.drugB}</td>
                          <td className="p-3">
                            <span className="font-bold text-neutral-900 block mb-0.5">{item.title}</span>
                            <span className="text-neutral-600">{item.clinicalRisk}</span>
                          </td>
                          <td className="p-3 text-neutral-700 max-w-xs">{item.management}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {internalTab === 'cyp' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CYP_ENZYMES_DATA.map((cyp) => (
                <div key={cyp.enzyme} className="border border-neutral-200 bg-white p-5 space-y-3 rounded-lg">
                  <div className="flex items-center justify-between border-b border-neutral-200 pb-2">
                    <h4 className="text-lg font-bold text-neutral-900 font-mono flex items-center gap-2">
                      <Zap className="w-4 h-4 text-neutral-800" />
                      {cyp.enzyme}
                    </h4>
                    <span className="text-xs text-neutral-500 font-mono">Sitokrom P450 İzoenzimi</span>
                  </div>
                  <p className="text-xs text-neutral-700 leading-relaxed">{cyp.clinicalNote}</p>
                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 bg-[#F7F8F6] border border-neutral-200 rounded-lg">
                      <span className="font-bold block mb-1">Substratlar:</span>
                      <div className="flex flex-wrap gap-1">
                        {cyp.substrates.map((s, i) => (
                          <span key={i} className="px-1.5 py-0.5 bg-white border border-neutral-300 text-[11px] rounded-lg">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div className="p-2.5 bg-[#F7F8F6] border border-neutral-200 rounded-lg">
                      <span className="font-bold block mb-1">Güçlü İnhibitörler:</span>
                      <div className="flex flex-wrap gap-1">
                        {cyp.inhibitorsStrong.map((inh, i) => (
                          <span key={i} className="px-1.5 py-0.5 bg-white border border-neutral-300 font-semibold text-[11px] rounded-lg">{inh}</span>
                        ))}
                      </div>
                    </div>
                    <div className="p-2.5 bg-[#F7F8F6] border border-neutral-200 rounded-lg">
                      <span className="font-bold block mb-1">İndükleyiciler:</span>
                      <div className="flex flex-wrap gap-1">
                        {cyp.inducers.map((ind, i) => (
                          <span key={i} className="px-1.5 py-0.5 bg-white border border-neutral-300 text-[11px] rounded-lg">{ind}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
