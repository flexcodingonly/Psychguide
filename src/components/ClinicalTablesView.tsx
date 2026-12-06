import React, { useState, useEffect } from 'react';
import {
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

interface ClinicalTablesViewProps {
  requestedTool?: string;
}

export const ClinicalTablesView: React.FC<ClinicalTablesViewProps> = ({ requestedTool }) => {
  const [activeCluster, setActiveCluster] = useState<ToolCluster>('calculators');
  const [activeTool, setActiveTool] = useState<ToolId>('calculators');
  const [requestedCalc, setRequestedCalc] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!requestedTool) return;
    const base = requestedTool.split(':')[0];
    if (base === 'qtc' || base === 'crcl' || base === 'lithium' || base === 'metabolic') {
      setActiveCluster('calculators');
      setActiveTool('calculators');
      setRequestedCalc(requestedTool);
    } else if (base === 'interactions') {
      setActiveCluster('interactions');
      setActiveTool('interactions');
    } else if (base === 'cyp') {
      setActiveCluster('interactions');
      setActiveTool('cyp');
    }
  }, [requestedTool]);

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
      icon: <Calculator className="w-4 h-4" />,
      tools: [
        { id: 'calculators', name: 'Klinik Hesaplayıcılar', desc: 'QTc, CrCl, Lityum düzeyi, VKİ ve alkol riski', icon: <Calculator className="w-3.5 h-3.5" /> },
        { id: 'qtc', name: 'EKG QTc Risk Tablosu', desc: 'Psikotrop ilaçların QTc uzatma risk dereceleri', icon: <Heart className="w-3.5 h-3.5 text-[#a63a35]" /> }
      ]
    },
    {
      id: 'interactions',
      name: 'İlaç Etkileşimi & CYP',
      description: 'İlaç-ilaç, besin etkileşim radarı ve CYP450 enzim matrisi',
      icon: <Zap className="w-4 h-4" />,
      tools: [
        { id: 'interactions', name: 'İlaç Etkileşim Radarı', desc: 'İlaç-ilaç ve besin etkileşim riskleri', icon: <Zap className="w-3.5 h-3.5" /> },
        { id: 'cyp', name: 'CYP450 Enzim Matrisi', desc: 'İnhibitör, indükleyici ve substrat haritası', icon: <Dna className="w-3.5 h-3.5" /> }
      ]
    },
    {
      id: 'treatments',
      name: 'Tedavi & Değiştirme',
      description: 'Antipsikotik geçiş (CPZ eşdeğerliği) ve benzodiazepin kesimi',
      icon: <Repeat className="w-4 h-4" />,
      tools: [
        { id: 'switching', name: 'İlaç Değiştirme & CPZ', desc: 'Antipsikotik eşdeğer doz ve çapraz titrasyon', icon: <Repeat className="w-3.5 h-3.5" /> },
        { id: 'benzo', name: 'Benzodiazepin Eşdeğerlik', desc: 'Diazepam eşdeğerliği ve Ashton kademeli kesim', icon: <Clock className="w-3.5 h-3.5" /> }
      ]
    },
    {
      id: 'assessment',
      name: 'Klinik Değerlendirme',
      description: 'İnteraktif klinik vaka simülatörü ve kognitif testler',
      icon: <Award className="w-4 h-4" />,
      tools: [
        { id: 'cases', name: 'Klinik Vaka Simülatörü', desc: 'Gerçekçi senaryolar ve interaktif kararlar', icon: <Award className="w-3.5 h-3.5" /> },
        { id: 'neuropsych', name: 'Nöropsikiyatri & Kognitif', desc: 'ACB bilişsel yük, MMSE/MoCA pratik araçları', icon: <Brain className="w-3.5 h-3.5" /> }
      ]
    },
    {
      id: 'monitoring',
      name: 'İzlem & Özel Durumlar',
      description: 'Renal/hepatik dozaj ayarlamaları ve metabolik takip protokolü',
      icon: <Activity className="w-4 h-4" />,
      tools: [
        { id: 'renal_hepatic', name: 'Renal & Hepatik Doz', desc: 'Böbrek ve karaciğer yetmezliğinde dozaj kuralları', icon: <Droplets className="w-3.5 h-3.5" /> },
        { id: 'monitoring', name: 'Metabolik İzlem Protokolü', desc: 'Açlık şekeri, lipitler, kilo ve EKG kontrol takvimi', icon: <Activity className="w-3.5 h-3.5" /> }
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
    <div className="space-y-4">
      {/* Editorial Tool Cluster Navigation */}
      <div className="bg-white border border-[#D5DEE7] rounded-2xl p-1.5 flex items-center gap-1 overflow-x-auto scrollbar-none">
        {clusters.map((c) => {
          const isActive = activeCluster === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => handleSelectCluster(c.id)}
              className={`min-h-[40px] flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-xl transition-colors cursor-pointer whitespace-nowrap select-none shrink-0 ${
                isActive
                  ? 'bg-[#1B2A41] text-white font-semibold'
                  : 'text-[#4E616E] hover:text-[#1B2A41] hover:bg-[#E9EEF3]/70'
              }`}
            >
              <span>{c.icon}</span>
              <span>{c.name}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-tools Strip inside the active cluster */}
      <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-2xl p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pb-0.5 sm:pb-0">
          {currentCluster.tools.map((t) => {
            const isToolActive = activeTool === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTool(t.id)}
                className={`min-h-[36px] flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer border shrink-0 whitespace-nowrap ${
                  isToolActive
                    ? 'bg-white text-[#1B2A41] border-[#AAB7C4] font-semibold'
                    : 'text-[#4E616E] hover:text-[#1B2A41] border-transparent hover:bg-white/60'
                }`}
              >
                <span>{t.icon}</span>
                <span>{t.name}</span>
              </button>
            );
          })}
        </div>

        <p className="text-xs text-[#5c6e72] hidden lg:block pr-2">
          {currentCluster.description}
        </p>
      </div>

      {/* Render the Active Clinical Tool */}
      <div className="space-y-4">
        {activeTool === 'calculators' && (
          <ClinicalCalculators requestedCalc={requestedCalc} />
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
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="border-b border-[#D5DEE7] pb-4">
              <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">
                Psikotrop İlaçlarda QTc Uzaması ve Torsades de Pointes (TdP) Risk Tablosu
              </h3>
              <p className="text-sm text-[#4E616E] mt-1">
                CredibleMeds ve uluslararası kardiyotoksisite konsensüs verilerine göre sınıflandırılmış psikotrop risk haritası.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
                <thead>
                  <tr className="border-b border-[#D5DEE7] bg-[#E9EEF3] text-[11px] font-mono uppercase text-[#1B2A41]">
                    <th className="py-3 px-4">İlaç &amp; Sınıf</th>
                    <th className="py-3 px-4">CredibleMeds Kategorisi</th>
                    <th className="py-3 px-4">Ortalama QTc Artışı</th>
                    <th className="py-3 px-4">Klinik Yönetim / Öneri</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5DEE7]">
                  {QTC_RISK_DATA.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#F7F8F6]">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[#0F1C2E]">{row.drug}</div>
                        <div className="text-[11px] text-[#566A77] font-mono">{row.drugClass}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-md text-[11px] font-medium ${
                          row.credibleMedsCategory.includes('Known') ? 'bg-[#fdf3f2] text-[#8c2d29] border border-[#ebcbc8]' :
                          row.credibleMedsCategory.includes('Possible') ? 'bg-[#f6ecd6] text-[#724e10] border border-[#e2cf9e]' :
                          'bg-[#E9EEF3] text-[#1B2A41] border border-[#AAB7C4]'
                        }`}>
                          {row.credibleMedsCategory}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono text-[#0F1C2E]">{row.meanQcProlongation}</td>
                      <td className="py-3 px-4 text-[#3B4E5C] leading-relaxed">{row.clinicalRecommendation}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tool 7: CYP450 Matrix */}
        {activeTool === 'cyp' && (
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="border-b border-[#D5DEE7] pb-4">
              <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">
                Sitokrom P450 (CYP450) İlaç Etkileşim Matrisi
              </h3>
              <p className="text-sm text-[#4E616E] mt-1">
                CYP1A2, CYP2D6, CYP3A4 ve CYP2C19 enzimlerinin inhibitör, indükleyici ve substrat haritası.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CYP_MATRIX_DATA.map((cyp, idx) => (
                <div key={idx} className="p-5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-3">
                  <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-2.5">
                    <span className="font-mono font-bold text-base text-[#1B2A41]">{cyp.enzyme}</span>
                    <span className="text-[11px] text-[#566A77] font-mono">Enzim Profili</span>
                  </div>

                  <div className="space-y-2 text-xs sm:text-[13px] leading-relaxed">
                    <div>
                      <strong className="text-[#8c2d29] text-[11px] font-mono uppercase">Güçlü İnhibitörler: </strong>
                      <span className="text-[#0F1C2E]">{cyp.strongInhibitors.join(', ')}</span>
                    </div>
                    <div>
                      <strong className="text-[#724e10] text-[11px] font-mono uppercase">İndükleyiciler: </strong>
                      <span className="text-[#0F1C2E]">{cyp.strongInducers.join(', ')}</span>
                    </div>
                    <div>
                      <strong className="text-[#1B2A41] text-[11px] font-mono uppercase">Önemli Substratlar: </strong>
                      <span className="text-[#0F1C2E]">{cyp.majorSubstrates.join(', ')}</span>
                    </div>
                    <div className="pt-2 border-t border-[#D5DEE7] text-xs text-[#4E616E]">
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
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="border-b border-[#D5DEE7] pb-4">
              <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">
                Böbrek ve Karaciğer Yetmezliğinde Psikotrop Doz Ayarlamaları
              </h3>
              <p className="text-sm text-[#4E616E] mt-1">
                GFR / CrCl eşiklerine göre doz azaltımı, hemodiyaliz geçirgenliği ve Child-Pugh hepatik kuralları.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
                <thead>
                  <tr className="border-b border-[#D5DEE7] bg-[#E9EEF3] text-[11px] font-mono uppercase text-[#1B2A41]">
                    <th className="py-3 px-4">İlaç &amp; Sınıf</th>
                    <th className="py-3 px-4">Renal Doz Ayarı</th>
                    <th className="py-3 px-4">Hepatik Doz Ayarı</th>
                    <th className="py-3 px-4">Kritik Klinik Kural</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5DEE7]">
                  {RENAL_HEPATIC_DATA.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#F7F8F6]">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[#0F1C2E]">{row.drug}</div>
                        <div className="text-[11px] text-[#566A77] font-mono">{row.classType}</div>
                      </td>
                      <td className="py-3 px-4 font-mono text-[#0F1C2E]">{row.renalDosing}</td>
                      <td className="py-3 px-4 text-[#3B4E5C]">{row.hepaticDosing}</td>
                      <td className="py-3 px-4 text-[#1B2A41] font-medium">{row.keyRule}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tool 9: Benzodiazepine Equivalence & Tapering */}
        {activeTool === 'benzo' && (
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="border-b border-[#D5DEE7] pb-4">
              <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">
                Benzodiazepin Eşdeğerlikleri ve Ashton Protokolü
              </h3>
              <p className="text-sm text-[#4E616E] mt-1">
                Diazepam 10 mg eşdeğeri, etki süreleri ve güvenli kademeli kesim ilkeleri.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
                <thead>
                  <tr className="border-b border-[#D5DEE7] bg-[#E9EEF3] text-[11px] font-mono uppercase text-[#1B2A41]">
                    <th className="py-3 px-4">Molekül &amp; İsim</th>
                    <th className="py-3 px-4">Eşdeğer Doz (Diazepam 10 mg)</th>
                    <th className="py-3 px-4">Yarı Ömür (t1/2)</th>
                    <th className="py-3 px-4">Başlangıç Hızı</th>
                    <th className="py-3 px-4">Klinik Kullanım &amp; Profil</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5DEE7]">
                  {BENZODIAZEPINE_DATA.map((b, idx) => (
                    <tr key={idx} className="hover:bg-[#F7F8F6]">
                      <td className="py-3 px-4 font-semibold text-[#0F1C2E]">{b.name}</td>
                      <td className="py-3 px-4 font-mono font-bold text-[#1B2A41]">{b.equivalentDose} mg</td>
                      <td className="py-3 px-4 font-mono text-[#3B4E5C]">{b.halfLifeHours}</td>
                      <td className="py-3 px-4 text-[#3B4E5C]">{b.onset}</td>
                      <td className="py-3 px-4 text-[#4E616E] leading-relaxed">{b.clinicalUse}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tool 10: Metabolic Monitoring Protocol */}
        {activeTool === 'monitoring' && (
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="border-b border-[#D5DEE7] pb-4">
              <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">
                {METABOLIC_MONITORING_PROTOCOL.title}
              </h3>
              <p className="text-sm text-[#4E616E] mt-1">
                {METABOLIC_MONITORING_PROTOCOL.description}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
                <thead>
                  <tr className="border-b border-[#D5DEE7] bg-[#E9EEF3] text-[11px] font-mono uppercase text-[#1B2A41]">
                    <th className="py-3 px-4">Parametre</th>
                    <th className="py-3 px-4">Başlangıçta</th>
                    <th className="py-3 px-4">4. Hafta</th>
                    <th className="py-3 px-4">8. Hafta</th>
                    <th className="py-3 px-4">12. Hafta</th>
                    <th className="py-3 px-4">Yıllık İzlem</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D5DEE7]">
                  {METABOLIC_MONITORING_PROTOCOL.schedule.map((m, idx) => (
                    <tr key={idx} className="hover:bg-[#F7F8F6]">
                      <td className="py-3 px-4 font-semibold text-[#0F1C2E]">{m.parameter}</td>
                      <td className="py-3 px-4 font-mono text-[#3B4E5C]">{m.baseline}</td>
                      <td className="py-3 px-4 font-mono text-[#3B4E5C]">{m.week4}</td>
                      <td className="py-3 px-4 font-mono text-[#3B4E5C]">{m.week8}</td>
                      <td className="py-3 px-4 font-mono text-[#3B4E5C]">{m.week12}</td>
                      <td className="py-3 px-4 font-mono text-[#3B4E5C]">{m.annually}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      {/* Section 18 Clinical Tables Safety Disclaimer */}
      <div className="bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl p-4 text-xs text-[#4E616E] leading-relaxed">
        <strong className="text-[#1B2A41] font-semibold">Klinik Kullanım &amp; Kısıtlılık Notu:</strong> Bu sayfadaki eşdeğerlik oranları, QTc kategorileri, CYP450 etkileşim matrisi ve renal/hepatik doz kuralları genel klinik referanstır. Benzodiazepin ve antipsikotik dönüşüm oranları literatür yöntemlerine göre değişebilir ve çapraz tolerans tam değildir. Reçeteleme ve doz değişikliği öncesinde güncel TİTCK KÜB/KT metinleri ve hasta özelinde laboratuvar/EKG bulguları hekim tarafından doğrulanmalıdır.
      </div>
    </div>
  );
};
