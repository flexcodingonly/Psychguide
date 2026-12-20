import React, { Suspense, useState, useEffect } from 'react';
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
  ChevronRight,
  Pill
} from 'lucide-react';
import {
  BENZODIAZEPINE_DATA,
  QTC_RISK_DATA,
  RENAL_HEPATIC_DATA,
  CYP_MATRIX_DATA,
  METABOLIC_MONITORING_PROTOCOL
} from '../data/clinicalTablesData';
import {
  BENZODIAZEPINE_DATA_EN,
  QTC_RISK_DATA_EN,
  RENAL_HEPATIC_DATA_EN,
  CYP_MATRIX_DATA_EN,
  METABOLIC_MONITORING_PROTOCOL_EN
} from '../i18n/enProtocolsPart1';
import { ClinicalCalculators } from './ClinicalCalculators';
import { NeuropsychCalculators } from './NeuropsychCalculators';
import { DrugInteractionChecker } from './DrugInteractionChecker';
import { PsychotropicSwitchSimulator } from './PsychotropicSwitchSimulator';
import { ClinicalCaseSimulator } from './ClinicalCaseSimulator';
import { useLanguage } from '../i18n/LanguageContext';
import type { NavSection, UserPortalMode } from '../types';
import type { EvidenceHubModuleId } from './EvidenceHubView';

const PrescribingAssistantView = React.lazy(() =>
  import('./PrescribingAssistantView').then((m) => ({ default: m.PrescribingAssistantView }))
);

type ToolCluster =
  | 'calculators'
  | 'interactions'
  | 'treatments'
  | 'assessment'
  | 'monitoring'
  | 'prescribing';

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
  | 'monitoring'
  | 'prescribing';

interface ClinicalTablesViewProps {
  requestedTool?: string;
  onNavigatePortal?: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenEvidenceHub?: (module?: EvidenceHubModuleId, targetId?: string) => void;
}

export const ClinicalTablesView: React.FC<ClinicalTablesViewProps> = ({
  requestedTool,
  onNavigatePortal,
  onOpenEvidenceHub
}) => {
  const { isEn } = useLanguage();
  const [activeCluster, setActiveCluster] = useState<ToolCluster>('calculators');
  const [activeTool, setActiveTool] = useState<ToolId>('calculators');
  const [requestedCalc, setRequestedCalc] = useState<string | undefined>(undefined);

  const qtcData = isEn ? QTC_RISK_DATA_EN : QTC_RISK_DATA;
  const cypData = isEn ? CYP_MATRIX_DATA_EN : CYP_MATRIX_DATA;
  const renalHepaticData = isEn ? RENAL_HEPATIC_DATA_EN : RENAL_HEPATIC_DATA;
  const benzoData = isEn ? BENZODIAZEPINE_DATA_EN : BENZODIAZEPINE_DATA;
  const metabolicProtocol = isEn ? METABOLIC_MONITORING_PROTOCOL_EN : METABOLIC_MONITORING_PROTOCOL;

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
    } else if (base === 'switching') {
      setActiveCluster('treatments');
      setActiveTool('switching');
    } else if (base === 'benzo') {
      setActiveCluster('treatments');
      setActiveTool('benzo');
    } else if (base === 'cases') {
      setActiveCluster('assessment');
      setActiveTool('cases');
    } else if (base === 'neuropsych') {
      setActiveCluster('assessment');
      setActiveTool('neuropsych');
    } else if (base === 'renal_hepatic') {
      setActiveCluster('monitoring');
      setActiveTool('renal_hepatic');
    } else if (base === 'monitoring') {
      setActiveCluster('monitoring');
      setActiveTool('monitoring');
    } else if (base === 'prescribing') {
      setActiveCluster('prescribing');
      setActiveTool('prescribing');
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
      name: isEn ? 'Calculators & ECG' : 'Hesaplayıcılar & EKG',
      description: isEn
        ? 'QTc, CrCl, Lithium level, and metabolic index clinical calculators'
        : 'QTc, CrCl, Lityum ve metabolik indeks hesaplama araçları',
      icon: <Calculator className="w-4 h-4" />,
      tools: [
        {
          id: 'calculators',
          name: isEn ? 'Clinical Calculators' : 'Klinik Hesaplayıcılar',
          desc: isEn ? 'QTc, CrCl, Lithium level, BMI & alcohol risk' : 'QTc, CrCl, Lityum düzeyi, VKİ ve alkol riski',
          icon: <Calculator className="w-3.5 h-3.5" />
        },
        {
          id: 'qtc',
          name: isEn ? 'ECG QTc Risk Table' : 'EKG QTc Risk Tablosu',
          desc: isEn ? 'QTc prolongation risk tiers across psychotropics' : 'Psikotrop ilaçların QTc uzatma risk dereceleri',
          icon: <Heart className="w-3.5 h-3.5 text-[#a63a35]" />
        }
      ]
    },
    {
      id: 'interactions',
      name: isEn ? 'Drug Interactions & CYP' : 'İlaç Etkileşimi & CYP',
      description: isEn
        ? 'Drug-drug, food interaction radar and CYP450 enzyme matrix'
        : 'İlaç-ilaç, besin etkileşim radarı ve CYP450 enzim matrisi',
      icon: <Zap className="w-4 h-4" />,
      tools: [
        {
          id: 'interactions',
          name: isEn ? 'Drug Interaction Radar' : 'İlaç Etkileşim Radarı',
          desc: isEn ? 'Drug-drug and food interaction risks' : 'İlaç-ilaç ve besin etkileşim riskleri',
          icon: <Zap className="w-3.5 h-3.5" />
        },
        {
          id: 'cyp',
          name: isEn ? 'CYP450 Enzyme Matrix' : 'CYP450 Enzim Matrisi',
          desc: isEn ? 'Inhibitor, inducer, and substrate map' : 'İnhibitör, indükleyici ve substrat haritası',
          icon: <Dna className="w-3.5 h-3.5" />
        }
      ]
    },
    {
      id: 'treatments',
      name: isEn ? 'Switching & Tapering' : 'Tedavi & Değiştirme',
      description: isEn
        ? 'Antipsychotic switching (CPZ equivalence) and benzodiazepine tapering'
        : 'Antipsikotik geçiş (CPZ eşdeğerliği) ve benzodiazepin kesimi',
      icon: <Repeat className="w-4 h-4" />,
      tools: [
        {
          id: 'switching',
          name: isEn ? 'Medication Switching & CPZ' : 'İlaç Değiştirme & CPZ',
          desc: isEn ? 'Antipsychotic dose equivalents and cross-titration' : 'Antipsikotik eşdeğer doz ve çapraz titrasyon',
          icon: <Repeat className="w-3.5 h-3.5" />
        },
        {
          id: 'benzo',
          name: isEn ? 'Benzodiazepine Equivalence' : 'Benzodiazepin Eşdeğerlik',
          desc: isEn ? 'Diazepam equivalents and Ashton tapering principles' : 'Diazepam eşdeğerliği ve Ashton kademeli kesim',
          icon: <Clock className="w-3.5 h-3.5" />
        }
      ]
    },
    {
      id: 'assessment',
      name: isEn ? 'Clinical Evaluation' : 'Klinik Değerlendirme',
      description: isEn
        ? 'Interactive clinical case simulator and cognitive neuropsych tools'
        : 'İnteraktif klinik vaka simülatörü ve kognitif testler',
      icon: <Award className="w-4 h-4" />,
      tools: [
        {
          id: 'cases',
          name: isEn ? 'Clinical Case Simulator' : 'Klinik Vaka Simülatörü',
          desc: isEn ? 'Realistic clinical vignettes and decision prompts' : 'Gerçekçi senaryolar ve interaktif kararlar',
          icon: <Award className="w-3.5 h-3.5" />
        },
        {
          id: 'neuropsych',
          name: isEn ? 'Neuropsychiatry & Cognitive' : 'Nöropsikiyatri & Kognitif',
          desc: isEn ? 'Clozapine ANC, ACB load, Hunter/NMS, AIMS & MoCA' : 'ACB bilişsel yük, MMSE/MoCA pratik araçları',
          icon: <Brain className="w-3.5 h-3.5" />
        }
      ]
    },
    {
      id: 'monitoring',
      name: isEn ? 'Monitoring & Organ Dosing' : 'İzlem & Özel Durumlar',
      description: isEn
        ? 'Renal/hepatic dosing adjustments and metabolic monitoring schedule'
        : 'Renal/hepatik dozaj ayarlamaları ve metabolik takip protokolü',
      icon: <Activity className="w-4 h-4" />,
      tools: [
        {
          id: 'renal_hepatic',
          name: isEn ? 'Renal & Hepatic Dosing' : 'Renal & Hepatik Doz',
          desc: isEn ? 'Dosing rules in kidney and liver impairment' : 'Böbrek ve karaciğer yetmezliğinde dozaj kuralları',
          icon: <Droplets className="w-3.5 h-3.5" />
        },
        {
          id: 'monitoring',
          name: isEn ? 'Metabolic Monitoring' : 'Metabolik İzlem Protokolü',
          desc: isEn ? 'Fasting glucose, lipids, weight, and ECG schedule' : 'Açlık şekeri, lipitler, kilo ve EKG kontrol takvimi',
          icon: <Activity className="w-3.5 h-3.5" />
        }
      ]
    },
    {
      id: 'prescribing',
      name: isEn ? 'Prescribing Assistant' : 'Reçeteleme Asistanı',
      description: isEn
        ? 'Renal (CrCl), hepatic (CYP450/Child-Pugh), cardiac (QTc) organ safety and 2–3 drug comparison'
        : 'Böbrek (CrCl), karaciğer (CYP450/Child-Pugh) ve kalp (QTc) organ güvenliği ile 2–3 ilaç karşılaştırma',
      icon: <Pill className="w-4 h-4" />,
      tools: [
        {
          id: 'prescribing',
          name: isEn ? 'Organ Function & Drug Compare' : 'Organ Güvenliği & İlaç Karşılaştırma',
          desc: isEn ? 'Renal, hepatic, cardiac prescribing safety across psychotropics' : 'Psikotrop ilaçlarda böbrek, karaciğer ve kalp reçeteleme güvenliği',
          icon: <Pill className="w-3.5 h-3.5" />
        }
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
      <div className="bg-white border border-[#D5DEE7] rounded-2xl p-1.5 flex items-center gap-1 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none">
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
        <div className="flex items-center gap-1.5 overflow-x-auto md:overflow-visible md:flex-wrap scrollbar-none pb-0.5 sm:pb-0">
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

        {/* Tool 5b: Prescribing Assistant (Embedded inside Clinical Tools) */}
        {activeTool === 'prescribing' && (
          <Suspense
            fallback={
              <div className="bg-white border border-[#D5DEE7] rounded-2xl p-8 text-center text-sm text-[#52677F]">
                {isEn ? 'Loading Prescribing Assistant...' : 'Reçeteleme Asistanı yükleniyor...'}
              </div>
            }
          >
            <PrescribingAssistantView
              embedded
              onNavigatePortal={onNavigatePortal || (() => {})}
              onOpenClinicalTool={(toolId) => {
                if (toolId === 'crcl' || toolId === 'qtc') {
                  setActiveCluster('calculators');
                  setActiveTool('calculators');
                  setRequestedCalc(`${toolId}:${Date.now()}`);
                } else if (toolId === 'interactions') {
                  setActiveCluster('interactions');
                  setActiveTool('interactions');
                }
              }}
              onOpenEvidenceHub={onOpenEvidenceHub || (() => {})}
            />
          </Suspense>
        )}

        {/* Tool 6: QTc Risk Table */}
        {activeTool === 'qtc' && (
          <div className="bg-white border border-[#D5DEE7] rounded-2xl p-6 sm:p-7 space-y-5">
            <div className="border-b border-[#D5DEE7] pb-4">
              <h3 className="font-serif font-semibold text-xl text-[#0F1C2E]">
                {isEn
                  ? 'Psychotropic QTc Prolongation & Torsades de Pointes (TdP) Risk Table'
                  : 'Psikotrop İlaçlarda QTc Uzaması ve Torsades de Pointes (TdP) Risk Tablosu'}
              </h3>
              <p className="text-sm text-[#4E616E] mt-1">
                {isEn
                  ? 'Psychotropic cardiac risk stratification aligned with CredibleMeds and international cardiotoxicity consensus data.'
                  : 'CredibleMeds ve uluslararası kardiyotoksisite konsensüs verilerine göre sınıflandırılmış psikotrop risk haritası.'}
              </p>
            </div>

            <div className="overflow-x-auto border border-[#D5DEE7]/80 rounded-xl">
              <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
                <thead>
                  <tr className="border-b border-[#D5DEE7] bg-[#E9EEF3] text-[11px] font-mono tracking-[0.06em] uppercase text-[#1B2A41]">
                    <th className="py-3 px-4">{isEn ? 'Medication & Class' : 'İlaç & Sınıf'}</th>
                    <th className="py-3 px-4">{isEn ? 'CredibleMeds Tier' : 'CredibleMeds Kategorisi'}</th>
                    <th className="py-3 px-4 whitespace-nowrap">{isEn ? 'Mean QTc Increase' : 'Ortalama QTc Artışı'}</th>
                    <th className="py-3 px-4">{isEn ? 'Clinical Management' : 'Klinik Yönetim / Öneri'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9EEF3]">
                  {qtcData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#F7F8F6] align-top">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[#0F1C2E]">{row.drug}</div>
                        <div className="text-[11px] text-[#566A77] font-mono">{row.drugClass}</div>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className={`px-2.5 py-1 rounded-md text-[11px] font-medium ${
                          row.credibleMedsCategory.includes('Known') ? 'bg-[#fdf3f2] text-[#8c2d29] border border-[#ebcbc8]' :
                          row.credibleMedsCategory.includes('Possible') ? 'bg-[#f6ecd6] text-[#724e10] border border-[#e2cf9e]' :
                          'bg-[#E9EEF3] text-[#1B2A41] border border-[#AAB7C4]'
                        }`}>
                          {row.credibleMedsCategory}
                        </span>
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums whitespace-nowrap text-[#0F1C2E]">{row.meanQcProlongation}</td>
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
                {isEn
                  ? 'Cytochrome P450 (CYP450) Drug Interaction Matrix'
                  : 'Sitokrom P450 (CYP450) İlaç Etkileşim Matrisi'}
              </h3>
              <p className="text-sm text-[#4E616E] mt-1">
                {isEn
                  ? 'Reference map of strong inhibitors, inducers, and major substrates across CYP1A2, CYP2D6, CYP3A4, and CYP2C19.'
                  : 'CYP1A2, CYP2D6, CYP3A4 ve CYP2C19 enzimlerinin inhibitör, indükleyici ve substrat haritası.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cypData.map((cyp, idx) => (
                <div key={idx} className="p-5 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl space-y-3">
                  <div className="flex items-center justify-between border-b border-[#D5DEE7] pb-2.5">
                    <span className="font-mono font-bold text-base text-[#1B2A41]">{cyp.enzyme}</span>
                    <span className="text-[11px] text-[#566A77] font-mono">
                      {isEn ? 'Enzyme Profile' : 'Enzim Profili'}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs sm:text-[13px] leading-relaxed">
                    <div>
                      <strong className="text-[#8c2d29] text-[11px] font-mono uppercase">
                        {isEn ? 'Strong Inhibitors: ' : 'Güçlü İnhibitörler: '}
                      </strong>
                      <span className="text-[#0F1C2E]">{cyp.strongInhibitors.join(', ')}</span>
                    </div>
                    <div>
                      <strong className="text-[#724e10] text-[11px] font-mono uppercase">
                        {isEn ? 'Inducers: ' : 'İndükleyiciler: '}
                      </strong>
                      <span className="text-[#0F1C2E]">{cyp.strongInducers.join(', ')}</span>
                    </div>
                    <div>
                      <strong className="text-[#1B2A41] text-[11px] font-mono uppercase">
                        {isEn ? 'Major Substrates: ' : 'Önemli Substratlar: '}
                      </strong>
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
                {isEn
                  ? 'Psychotropic Dosing Adjustments in Renal & Hepatic Impairment'
                  : 'Böbrek ve Karaciğer Yetmezliğinde Psikotrop Doz Ayarlamaları'}
              </h3>
              <p className="text-sm text-[#4E616E] mt-1">
                {isEn
                  ? 'GFR / CrCl-based dose reductions, hemodialysis dialyzability, and Child-Pugh hepatic rules.'
                  : 'GFR / CrCl eşiklerine göre doz azaltımı, hemodiyaliz geçirgenliği ve Child-Pugh hepatik kuralları.'}
              </p>
            </div>

            <div className="overflow-x-auto border border-[#D5DEE7]/80 rounded-xl">
              <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
                <thead>
                  <tr className="border-b border-[#D5DEE7] bg-[#E9EEF3] text-[11px] font-mono tracking-[0.06em] uppercase text-[#1B2A41]">
                    <th className="py-3 px-4">{isEn ? 'Medication & Class' : 'İlaç & Sınıf'}</th>
                    <th className="py-3 px-4">{isEn ? 'Renal Adjustment' : 'Renal Doz Ayarı'}</th>
                    <th className="py-3 px-4">{isEn ? 'Hepatic Adjustment' : 'Hepatik Doz Ayarı'}</th>
                    <th className="py-3 px-4">{isEn ? 'Key Clinical Rule' : 'Kritik Klinik Kural'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9EEF3]">
                  {renalHepaticData.map((row, idx) => (
                    <tr key={idx} className="hover:bg-[#F7F8F6] align-top">
                      <td className="py-3 px-4">
                        <div className="font-semibold text-[#0F1C2E]">{row.drug}</div>
                        <div className="text-[11px] text-[#566A77] font-mono">{row.classType}</div>
                      </td>
                      <td className="py-3 px-4 font-mono tabular-nums text-[#0F1C2E]">{row.renalDosing}</td>
                      <td className="py-3 px-4 font-mono tabular-nums text-[#3B4E5C]">{row.hepaticDosing}</td>
                      <td className="py-3 px-4 text-[#1B2A41] font-medium leading-relaxed">{row.keyRule}</td>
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
                {isEn
                  ? 'Benzodiazepine Equivalents & Ashton Tapering Reference'
                  : 'Benzodiazepin Eşdeğerlikleri ve Ashton Protokolü'}
              </h3>
              <p className="text-sm text-[#4E616E] mt-1">
                {isEn
                  ? 'Approximate diazepam 10 mg oral equivalents, elimination half-lives, and gradual tapering principles.'
                  : 'Diazepam 10 mg eşdeğeri, etki süreleri ve güvenli kademeli kesim ilkeleri.'}
              </p>
            </div>

            <div className="overflow-x-auto border border-[#D5DEE7]/80 rounded-xl">
              <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
                <thead>
                  <tr className="border-b border-[#D5DEE7] bg-[#E9EEF3] text-[11px] font-mono tracking-[0.06em] uppercase text-[#1B2A41]">
                    <th className="py-3 px-4">{isEn ? 'Molecule' : 'Molekül & İsim'}</th>
                    <th className="py-3 px-4 whitespace-nowrap">{isEn ? 'Equivalent Dose (Diazepam 10 mg)' : 'Eşdeğer Doz (Diazepam 10 mg)'}</th>
                    <th className="py-3 px-4 whitespace-nowrap">{isEn ? 'Half-Life (t1/2)' : 'Yarı Ömür (t1/2)'}</th>
                    <th className="py-3 px-4 whitespace-nowrap">{isEn ? 'Onset' : 'Başlangıç Hızı'}</th>
                    <th className="py-3 px-4">{isEn ? 'Clinical Use & Profile' : 'Klinik Kullanım & Profil'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9EEF3]">
                  {benzoData.map((b, idx) => (
                    <tr key={idx} className="hover:bg-[#F7F8F6] align-top">
                      <td className="py-3 px-4 font-semibold text-[#0F1C2E] whitespace-nowrap">{b.name}</td>
                      <td className="py-3 px-4 font-mono tabular-nums whitespace-nowrap font-bold text-[#1B2A41]">{b.equivalentDose} mg</td>
                      <td className="py-3 px-4 font-mono tabular-nums whitespace-nowrap text-[#3B4E5C]">{b.halfLifeHours}</td>
                      <td className="py-3 px-4 text-[#3B4E5C] whitespace-nowrap">{b.onset}</td>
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
                {metabolicProtocol.title}
              </h3>
              <p className="text-sm text-[#4E616E] mt-1">
                {metabolicProtocol.description}
              </p>
            </div>

            <div className="overflow-x-auto border border-[#D5DEE7]/80 rounded-xl">
              <table className="w-full text-left text-xs sm:text-[13px] border-collapse">
                <thead>
                  <tr className="border-b border-[#D5DEE7] bg-[#E9EEF3] text-[11px] font-mono tracking-[0.06em] uppercase text-[#1B2A41]">
                    <th className="py-3 px-4">{isEn ? 'Parameter' : 'Parametre'}</th>
                    <th className="py-3 px-4 whitespace-nowrap">{isEn ? 'Baseline' : 'Başlangıçta'}</th>
                    <th className="py-3 px-4 whitespace-nowrap">{isEn ? 'Week 4' : '4. Hafta'}</th>
                    <th className="py-3 px-4 whitespace-nowrap">{isEn ? 'Week 8' : '8. Hafta'}</th>
                    <th className="py-3 px-4 whitespace-nowrap">{isEn ? 'Week 12' : '12. Hafta'}</th>
                    <th className="py-3 px-4 whitespace-nowrap">{isEn ? 'Annual' : 'Yıllık İzlem'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E9EEF3]">
                  {metabolicProtocol.schedule.map((m, idx) => (
                    <tr key={idx} className="hover:bg-[#F7F8F6] align-top">
                      <td className="py-3 px-4 font-semibold text-[#0F1C2E]">{m.parameter}</td>
                      <td className="py-3 px-4 font-mono tabular-nums text-[#3B4E5C]">{m.baseline}</td>
                      <td className="py-3 px-4 font-mono tabular-nums text-[#3B4E5C]">{m.week4}</td>
                      <td className="py-3 px-4 font-mono tabular-nums text-[#3B4E5C]">{m.week8}</td>
                      <td className="py-3 px-4 font-mono tabular-nums text-[#3B4E5C]">{m.week12}</td>
                      <td className="py-3 px-4 font-mono tabular-nums text-[#3B4E5C]">{m.annually}</td>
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
        <strong className="text-[#1B2A41] font-semibold">
          {isEn ? 'Clinical Use & Limitation Notice:' : 'Klinik Kullanım & Kısıtlılık Notu:'}
        </strong>{' '}
        {isEn
          ? 'Equivalency ratios, QTc tiers, CYP450 matrices, and renal/hepatic dosing rules on this page are educational reference guides. Benzodiazepine and antipsychotic conversion ratios vary by method and cross-tolerance is incomplete. Always verify current prescribing information (SmPC/FDA/TITCK) and patient-specific labs/ECG prior to prescribing or modifying therapy.'
          : 'Bu sayfadaki eşdeğerlik oranları, QTc kategorileri, CYP450 etkileşim matrisi ve renal/hepatik doz kuralları genel klinik referanstır. Benzodiazepin ve antipsikotik dönüşüm oranları literatür yöntemlerine göre değişebilir ve çapraz tolerans tam değildir. Reçeteleme ve doz değişikliği öncesinde güncel TİTCK KÜB/KT metinleri ve hasta özelinde laboratuvar/EKG bulguları hekim tarafından doğrulanmalıdır.'}
      </div>
    </div>
  );
};
