import React, { useEffect, useState } from 'react';
import { Boxes, Network, Sparkles, ArrowLeft, GitBranch } from 'lucide-react';
import { NavSection, UserPortalMode } from '../types';
import { DrugInteraction3DScene } from './experimental/DrugInteraction3DScene';
import { MindMap3DScene } from './experimental/MindMap3DScene';
import { Synapse3DScene } from './experimental/Synapse3DScene';
import { updateRouteUrl } from '../utils/navigation';

export type ExperimentalSceneKey = 'interactions' | 'mindmap' | 'synapse';

interface ExperimentalLabViewProps {
  initialScene?: string;
  onNavigatePortal: (portal: UserPortalMode, section?: NavSection, targetId?: string) => void;
  onOpenClassicInteractions: () => void;
}

function resolveInitialScene(raw?: string): ExperimentalSceneKey {
  const s = (raw || '').toLowerCase();
  if (s.includes('zihin') || s.includes('mind')) return 'mindmap';
  if (s.includes('sinaps') || s.includes('synapse') || s.includes('reseptor')) return 'synapse';
  return 'interactions';
}

function sceneToSlug(scene: ExperimentalSceneKey): string {
  if (scene === 'mindmap') return 'zihin-haritasi';
  if (scene === 'synapse') return 'sinaps';
  return 'ilac-etkilesimi';
}

export const ExperimentalLabView: React.FC<ExperimentalLabViewProps> = ({
  initialScene,
  onNavigatePortal,
  onOpenClassicInteractions
}) => {
  const [activeScene, setActiveScene] = useState<ExperimentalSceneKey>(() =>
    resolveInitialScene(initialScene)
  );

  useEffect(() => {
    if (initialScene) {
      setActiveScene(resolveInitialScene(initialScene));
    }
  }, [initialScene]);

  const handleSelectScene = (scene: ExperimentalSceneKey) => {
    setActiveScene(scene);
    updateRouteUrl({ portal: 'experimental', targetId: sceneToSlug(scene) });
  };

  const tabs: {
    id: ExperimentalSceneKey;
    label: string;
    caption: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'interactions',
      label: '3D İlaç Etkileşim Ağı',
      caption: 'CYP450, Lityum ve QTc ağını 3 boyutlu döndürerek moleküller arası kritik bağlantıları inceleyin.',
      icon: <Network className="w-4 h-4" />
    },
    {
      id: 'mindmap',
      label: '3D Zihin & Tanı Haritası',
      caption: 'Klinik belirtiler, nörobiyoloji/psikodinamik çekirdek ve tedaviler arasındaki 3 katmanlı ilişkileri keşfedin.',
      icon: <GitBranch className="w-4 h-4" />
    },
    {
      id: 'synapse',
      label: '3D Sinaptik Reseptör Lab',
      caption: 'SERT, 5-HT2A, D2 ve GABA-A reseptörleri üzerindeki farmakolojik etki mekanizmalarını canlı izleyin.',
      icon: <Boxes className="w-4 h-4" />
    }
  ];

  const currentTab = tabs.find((t) => t.id === activeScene) || tabs[0];

  return (
    <div className="space-y-5 pb-10">
      {/* Editorial Header Strip */}
      <section className="bg-white border border-[#D5DEE7] rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#D5DEE7] pb-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.09em] text-[#1B2A41]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>DENEYSEL (EXPERIMENTAL)</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#566A77]">3D İNTERAKTİF LABORATUVAR</span>
            </div>
            <h1 className="font-serif font-semibold text-2xl sm:text-3xl text-[#0F1C2E] leading-tight [text-wrap:balance]">
              3D Psikofarmakoloji ve Zihin Haritası
            </h1>
            <p className="text-sm text-[#4E616E] max-w-2xl leading-relaxed">
              {currentTab.caption}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigatePortal('home')}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] hover:border-[#AAB7C4] text-[#0F1C2E] text-xs font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-end"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Ana Sayfaya Dön</span>
          </button>
        </div>

        {/* Clean Single-Line Segmented Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex flex-wrap sm:flex-nowrap p-1 bg-[#F7F8F6] border border-[#D5DEE7] rounded-xl gap-1">
            {tabs.map((tab) => {
              const active = activeScene === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectScene(tab.id)}
                  className={`min-h-[40px] inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1B2A41] text-white'
                      : 'text-[#3B4E5C] hover:text-[#0F1C2E] hover:bg-[#E9EEF3]'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="text-xs text-[#566A77] hidden lg:block">
            Sürükle: döndür · Tekerlek: yakınlaştır · Düğüme tıkla: detayları aç
          </div>
        </div>
      </section>

      {/* Active 3D Interactive Scene */}
      <section aria-label={currentTab.label}>
        {activeScene === 'interactions' && (
          <DrugInteraction3DScene onOpenClassicInteractions={onOpenClassicInteractions} />
        )}
        {activeScene === 'mindmap' && (
          <MindMap3DScene onNavigatePortal={onNavigatePortal} />
        )}
        {activeScene === 'synapse' && <Synapse3DScene />}
      </section>
    </div>
  );
};
