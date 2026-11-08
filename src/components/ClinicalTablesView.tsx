import React, { useState } from 'react';
import { 
  Table2, 
  Activity, 
  Clock, 
  Calculator,
  Heart, 
  Droplets, 
  Dna, 
  Zap, 
  Repeat, 
  Award,
  Brain,
  Layers,
  ShieldAlert,
  ChevronRight
} from 'lucide-react';
import { 
  CLOZAPINE_ANC_PROTOCOL,
  LITHIUM_LEVEL_PROTOCOL,
  BENZODIAZEPINE_DATA,
  QTC_RISK_DATA,
  RENAL_HEPATIC_DATA,
  CYP_MATRIX_DATA,
  METABOLIC_MONITORING_PROTOCOL
} from '../data/clinicalTablesData';
import { ClinicalCalculators } from './ClinicalCalculators';
import { NeuropsychCalculators } from './NeuropsychCalculators';
import { DrugInteractionChecker } from './DrugInteractionChecker';
import { PsychotropicSwitchSimulator } from './PsychotropicSwitchSimulator';
import { ClinicalCaseSimulator } from './ClinicalCaseSimulator';

type ToolCluster = 
  | 'calculators'
  | 'interactions'
  | 'treatments'
  | 'assessment'
  | 'monitoring';

type ToolId = 
  | 'calculators' 
  | 'qtc' 
  | 'interactions' 
  | 'cyp' 
  | 'switching' 
  | 'benzo' 
  | 'cases' 
  | 'neuropsych' 
  | 'renal_hepatic' 
  | 'monitoring';

export const ClinicalTablesView: React.FC = () => {
  const [activeCluster, setActiveCluster] = useState<ToolCluster>('calculators');
  const [activeTool, setActiveTool] = useState<ToolId>('calculators');

  // Clusters definition per UX requirement
  const clusters: {
    id: ToolCluster;
    name: string;
    description: string;
    icon: React.ReactNode;
    tools: {
      id: ToolId;
      name: string;
      desc: string;
      icon: React.ReactNode;
    }[];
  }[] = [
    {
      id: 'calculators',
      name: 'Hesaplayıcılar & EKG',
      description: 'QTc, CrCl, Lityum ve metabolik indeks hesaplama araçları',
      icon: <Calculator className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />,
      tools: [
        { id: 'calculators', name: 'Klinik Hesaplayıcılar', desc: 'CrCl, Lityum düzeyi, VKI ve alkol riski', icon: <Calculator className="w-3.5 h-3.5" /> },
        { id: 'qtc', name: 'EKG QTc Risk Tablosu', desc: 'Psikotrop ilaçların QTc uzatma risk dereceleri', icon: <Heart className="w-3.5 h-3.5 text-rose-500" /> }
      ]
    },
    {
      id: 'interactions',
      name: 'İlaç Etkileşimi & CYP',
      description: 'İlaç-ilaç, besin etkileşim radarı ve CYP450 enzim matrisi',
      icon: <Zap className="w-4 h-4 text-amber-500" />,
      tools: [
        { id: 'interactions', name: 'İlaç Etkileşim Radarı', desc: 'İlaç-ilaç ve besin etkileşim riskleri', icon: <Zap className="w-3.5 h-3.5 text-amber-500" /> },
        { id: 'cyp', name: 'CYP450 Enzim Matrisi', desc: 'İnhibitör, indükleyici ve substrat haritası', icon: <Dna className="w-3.5 h-3.5 text-blue-500" /> }
      ]
    },
    {
      id: 'treatments',
      name: 'Tedavi & Değiştirme',
      description: 'Antipsikotik switch (CPZ eşdeğerliği) ve benzodiazepin kesimi',
      icon: <Repeat className="w-4 h-4 text-blue-500" />,
      tools: [
        { id: 'switching', name: 'İlaç Değiştirme & CPZ', desc: 'Antipsikotik eşdeğer doz ve çapraz titrasyon', icon: <Repeat className="w-3.5 h-3.5 text-blue-500" /> },
        { id: 'benzo', name: 'Benzodiazepin Eşdeğerlik', desc: 'Diazepam eşdeğerliği ve Ashton kademeli kesim', icon: <Clock className="w-3.5 h-3.5 text-neutral-500" /> }
      ]
    },
    {
      id: 'assessment',
      name: 'Klinik Değerlendirme',
      description: 'İnteraktif klinik vaka simülatörü ve kognitif testler',
      icon: <Award className="w-4 h-4 text-purple-500" />,
      tools: [
        { id: 'cases', name: 'Klinik Vaka Simülatörü', desc: 'Gerçekçi senaryolar ve interaktif kararlar', icon: <Award className="w-3.5 h-3.5 text-purple-500" /> },
        { id: 'neuropsych', name: 'Nöropsikiyatri & Kognitif', desc: 'ACB bilişsel yük, MMSE/MoCA pratik araçları', icon: <Brain className="w-3.5 h-3.5" /> }
      ]
    },
    {
      id: 'monitoring',
      name: 'İzlem & Özel Durumlar',
      description: 'Renal/hepatik dozaj ayarlamaları ve metabolik takip protokolü',
      icon: <Activity className="w-4 h-4 text-rose-500" />,
      tools: [
        { id: 'renal_hepatic', name: 'Renal & Hepatik Doz', desc: 'Böbrek ve karaciğer yetmezliğinde dozaj kuralları', icon: <Droplets className="w-3.5 h-3.5 text-blue-400" /> },
        { id: 'monitoring', name: 'Metabolik İzlem Protokolü', desc: 'Açlık şekeri, lipitler, kilo ve EKG kontrol takvimi', icon: <Activity className="w-3.5 h-3.5 text-emerald-500" /> }
      ]
    }
  ];

  const currentCluster = clusters.find(c => c.id === activeCluster) || clusters[0];

  const handleSelectCluster = (clusterId: ToolCluster) => {
    setActiveCluster(clusterId);
    const targetCluster = clusters.find(c => c.id === clusterId);
    if (targetCluster && targetCluster.tools.length > 0) {
      setActiveTool(targetCluster.tools[0].id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-4 space-y-4">
      {/* Header Banner */}
      <div className="border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#111215] px-4 py-3 rounded-xl shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 transition-colors">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center shrink-0 border border-neutral-200 dark:border-neutral-700">
            <Table2 className="w-4 h-4 text-neutral-900 dark:text-neutral-100" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider font-mono">Bölüm 1</span>
              <span className="text-neutral-300 dark:text-neutral-700">•</span>
              <h2 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-white tracking-tight">
                Klinik Araçlar & Tablolar Kütüphanesi
              </h2>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1 max-w-2xl leading-normal mt-0.5">
              10 klinik araç 5 odak grupta düzenlenmiştir: QTc, CrCl, etkileşim radarı, CPZ eşdeğerliği ve metabolik takip.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs font-mono font-medium border border-neutral-200 dark:border-neutral-700">
            10 Aktif Klinik Araç
          </span>
        </div>
      </div>

      {/* Semantic Clusters Navigation Bar (Horizontally scrollable on mobile) */}
      <div className="bg-white dark:bg-[#111215] border border-neutral-200 dark:border-neutral-800 rounded-xl p-1.5 flex items-center gap-1.5 overflow-x-auto scrollbar-none shadow-2xs transition-colors">
        {clusters.map((c) => {
          const isActive = activeCluster === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => handleSelectCluster(c.id)}
              className={`min-h-[44px] flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer whitespace-nowrap select-none shrink-0 ${
                isActive
                  ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 border-neutral-900 dark:border-white shadow-xs'
                  : 'bg-neutral-50 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:text-black dark:hover:text-white border-neutral-200 dark:border-neutral-800'
              }`}
            >
              {c.icon}
              <span>{c.name}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-tools Strip inside the active cluster */}
      <div className="bg-neutral-50/80 dark:bg-neutral-900/60 border border-neutral-200/80 dark:border-neutral-800 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-0.5 sm:pb-0">
          <span className="text-[10px] font-mono uppercase text-neutral-500 font-semibold shrink-0 mr-1">
            Grup Araçları:
          </span>
          {currentCluster.tools.map((t) => {
            const isToolActive = activeTool === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTool(t.id)}
                className={`min-h-[36px] flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border shrink-0 whitespace-nowrap ${
                  isToolActive
                    ? 'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white border-neutral-300 dark:border-neutral-700 shadow-2xs'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white border-transparent'
                }`}
              >
                {t.icon}
                <span>{t.name}</span>
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-neutral-500 dark:text-neutral-400 font-normal hidden lg:block">
          {currentCluster.description}
        </p>
      </div>

      {/* Render the Active Clinical Tool */}
      <div className="space-y-4">
        {/* Tool 1: Interactive Clinical Calculators (QTc, CrCl, Lithium, BMI, Benzo, Alcohol, Response) */}
        {activeTool === 'calculators' && (
          <ClinicalCalculators />
        )}

        {/* Tool 2: Drug-Drug & Food/Substance Interaction Radar */}
        {activeTool === 'interactions' && (
          <DrugInteractionChecker />
        )}

        {/* Tool 3: Antipsychotic Switch & CPZ Equivalence */}
        {activeTool === 'switching' && (
          <PsychotropicSwitchSimulator />
        )}

        {/* Tool 4: Clinical Case Simulator */}
        {activeTool === 'cases' && (
          <ClinicalCaseSimulator />
        )}

        {/* Tool 5: Neuropsychiatry Tools */}
        {activeTool === 'neuropsych' && (
          <NeuropsychCalculators />
        )}

        {/* Tool 6: QTc Risk Table */}
        {activeTool === 'qtc' && (
          <div className="bg-white dark:bg-[#111215] border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 shadow-xs space-y-4">
            <div className="border-b border-neutral-200 dark:border-neutral-800 pb-3">
              <h3 className="font-bold text-base text-neutral-900 dark:text-white font-display">
                Psikotrop İlaçlarda QTc Uzaması ve Torsades de Pointes (TdP) Risk Tablosu
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                CredibleMeds ve uluslararası kardiyotoksisite konsensüs verilerine göre sınıflandırılmış psikotrop risk haritası.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-800 text-[10px] font-mono uppercase text-neutral-500">
                    <th className="py-2.5 px-3">İlaç & Sınıf</th>
                    <th className="py-2.5 px-3">CredibleMeds Kategorisi</th>
                    <th className="py-2.5 px-3">Ortalama QTc Artışı</th>
                    <th className="py-2.5 px-3">Klinik Yönetim / Öneri</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
                  {QTC_RISK_DATA.map((row, idx) => (
                    <tr key={idx} className="hover:bg-neutral-50 dark:hover:bg-neutral-900/50">
                      <td className="py-2.5 px-3">
                        <div className="font-semibold text-neutral-900 dark:text-white">{row.drug}</div>
                        <div className="text-[10px] text-neutral-500 font-mono">{row.drugClass}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                          row.credibleMedsCategory.includes('Known') ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' :
                          row.credibleMedsCategory.includes('Possible') ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' :
                          'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}>
                          {row.credibleMedsCategory}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-neutral-700 dark:text-neutral-300">{row.meanQcProlongation}</td>
                      <td className="py-2.5 px-3 text-neutral-600 dark:text-neutral-400">{row.clinicalRecommendation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tool 7: CYP450 Matrix */}
        {activeTool === 'cyp' && (
          <div className="bg-white dark:bg-[#111215] border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 shadow-xs space-y-4">
            <div className="border-b border-neutral-200 dark:border-neutral-800 pb-3">
              <h3 className="font-bold text-base text-neutral-900 dark:text-white font-display">
                Sitokrom P450 (CYP450) İlaç Etkileşim Matrisi
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                CYP1A2, CYP2D6, CYP3A4 ve CYP2C19 enzimlerinin inhibitör, indükleyici ve substrat haritası.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CYP_MATRIX_DATA.map((cyp, idx) => (
                <div key={idx} className="p-4 bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 pb-2">
                    <span className="font-mono font-bold text-sm text-neutral-900 dark:text-white">{cyp.enzyme}</span>
                    <span className="text-[10px] text-neutral-500 font-mono">Enzim Profili</span>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div>
                      <strong className="text-rose-700 dark:text-rose-400 text-[11px] font-mono uppercase">Güçlü İnhibitörler: </strong>
                      <span className="text-neutral-700 dark:text-neutral-300">{cyp.strongInhibitors.join(', ')}</span>
                    </div>
                    <div>
                      <strong className="text-amber-700 dark:text-amber-400 text-[11px] font-mono uppercase">İndükleyiciler: </strong>
                      <span className="text-neutral-700 dark:text-neutral-300">{cyp.strongInducers.join(', ')}</span>
                    </div>
                    <div>
                      <strong className="text-blue-700 dark:text-blue-400 text-[11px] font-mono uppercase">Önemli Substratlar: </strong>
                      <span className="text-neutral-700 dark:text-neutral-300">{cyp.majorSubstrates.join(', ')}</span>
                    </div>
                    <div className="pt-1.5 border-t border-neutral-200/60 dark:border-neutral-800 text-[11px] text-neutral-600 dark:text-neutral-400 italic">
                      {cyp.clinicalSignificance}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tool 8: Renal & Hepatic Dosing */}
        {activeTool === 'renal_hepatic' && (
          <div className="bg-white dark:bg-[#111215] border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 shadow-xs space-y-4">
            <div className="border-b border-neutral-200 dark:border-neutral-800 pb-3">
              <h3 className="font-bold text-base text-neutral-900 dark:text-white font-display">
                Böbrek ve Karaciğer Yetmezliğinde Psikotrop Doz Ayarlamaları
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                GFR / CrCl eşiklerine göre doz azaltımı, hemodiyaliz geçirgenliği ve Child-Pugh hepatik kuralları.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-800 text-[10px] font-mono uppercase text-neutral-500">
                    <th className="py-2.5 px-3">İlaç & Sınıf</th>
                    <th className="py-2.5 px-3">Renal Doz Ayarı</th>
                    <th className="py-2.5 px-3">Hepatik Doz Ayarı</th>
                    <th className="py-2.5 px-3">Kritik Klinik Kural</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
                  {RENAL_HEPATIC_DATA.map((row, idx) => (
                    <tr key={idx} className="hover:bg-neutral-50 dark:hover:bg-neutral-900/50">
                      <td className="py-2.5 px-3">
                        <div className="font-semibold text-neutral-900 dark:text-white">{row.drug}</div>
                        <div className="text-[10px] text-neutral-500 font-mono">{row.classType}</div>
                      </td>
                      <td className="py-2.5 px-3 font-mono text-neutral-700 dark:text-neutral-300">{row.renalDosing}</td>
                      <td className="py-2.5 px-3 text-neutral-600 dark:text-neutral-400">{row.hepaticDosing}</td>
                      <td className="py-2.5 px-3 text-neutral-800 dark:text-neutral-200 font-medium">{row.keyRule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tool 9: Benzodiazepine Equivalence & Tapering */}
        {activeTool === 'benzo' && (
          <div className="bg-white dark:bg-[#111215] border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 shadow-xs space-y-4">
            <div className="border-b border-neutral-200 dark:border-neutral-800 pb-3">
              <h3 className="font-bold text-base text-neutral-900 dark:text-white font-display">
                Benzodiazepin Eşdeğerlikleri ve Ashton Protokolü
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                Diazepam 10 mg eşdeğeri, etki süreleri ve güvenli kademeli kesim ilkeleri.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-800 text-[10px] font-mono uppercase text-neutral-500">
                    <th className="py-2.5 px-3">Molekül & Ticari İsim</th>
                    <th className="py-2.5 px-3">Eşdeğer Doz (Diazepam 10 mg)</th>
                    <th className="py-2.5 px-3">Yarı Ömür (t1/2)</th>
                    <th className="py-2.5 px-3">Başlangıç Hızı</th>
                    <th className="py-2.5 px-3">Klinik Kullanım & Profil</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
                  {BENZODIAZEPINE_DATA.map((b, idx) => (
                    <tr key={idx} className="hover:bg-neutral-50 dark:hover:bg-neutral-900/50">
                      <td className="py-2.5 px-3 font-semibold text-neutral-900 dark:text-white">{b.name}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-neutral-900 dark:text-white">{b.equivalentDose} mg</td>
                      <td className="py-2.5 px-3 font-mono text-neutral-600 dark:text-neutral-400">{b.halfLifeHours}</td>
                      <td className="py-2.5 px-3 text-neutral-600 dark:text-neutral-400">{b.onset}</td>
                      <td className="py-2.5 px-3 text-neutral-600 dark:text-neutral-400">{b.clinicalUse}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tool 10: Metabolic Monitoring Protocol */}
        {activeTool === 'monitoring' && (
          <div className="bg-white dark:bg-[#111215] border border-neutral-200 dark:border-neutral-800 rounded-xl p-5 shadow-xs space-y-4">
            <div className="border-b border-neutral-200 dark:border-neutral-800 pb-3">
              <h3 className="font-bold text-base text-neutral-900 dark:text-white font-display">
                {METABOLIC_MONITORING_PROTOCOL.title}
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
                {METABOLIC_MONITORING_PROTOCOL.description}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-800 text-[10px] font-mono uppercase text-neutral-500">
                    <th className="py-2.5 px-3">Parametre</th>
                    <th className="py-2.5 px-3">Başlangıçta</th>
                    <th className="py-2.5 px-3">4. Hafta</th>
                    <th className="py-2.5 px-3">8. Hafta</th>
                    <th className="py-2.5 px-3">12. Hafta</th>
                    <th className="py-2.5 px-3">Yıllık İzlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/60">
                  {METABOLIC_MONITORING_PROTOCOL.schedule.map((m, idx) => (
                    <tr key={idx} className="hover:bg-neutral-50 dark:hover:bg-neutral-900/50">
                      <td className="py-2.5 px-3 font-semibold text-neutral-900 dark:text-white">{m.parameter}</td>
                      <td className="py-2.5 px-3 font-mono text-neutral-700 dark:text-neutral-300">{m.baseline}</td>
                      <td className="py-2.5 px-3 font-mono text-neutral-700 dark:text-neutral-300">{m.week4}</td>
                      <td className="py-2.5 px-3 font-mono text-neutral-700 dark:text-neutral-300">{m.week8}</td>
                      <td className="py-2.5 px-3 font-mono text-neutral-700 dark:text-neutral-300">{m.week12}</td>
                      <td className="py-2.5 px-3 font-mono text-neutral-700 dark:text-neutral-300">{m.annually}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
