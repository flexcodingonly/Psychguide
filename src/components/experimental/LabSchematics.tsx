import React from 'react';
import type { ExperimentalSceneKey } from '../ExperimentalLabView';

interface LabSchematicProps {
  sceneId: ExperimentalSceneKey;
  active?: boolean;
}

/**
 * Lightweight static scientific SVG schematic illustrations for the 10 simulations.
 * Zero extra WebGL contexts; strictly Midnight Research monochrome titanium-blue palette.
 */
export const LabSchematicPreview: React.FC<LabSchematicProps> = ({ sceneId, active = false }) => {
  const strokePrimary = active ? '#F4F4F5' : '#9AB4CE';
  const strokeSecondary = active ? '#9AB4CE' : '#8495AA';
  const gridStroke = '#293341';

  return (
    <svg
      viewBox="0 0 220 96"
      className="w-full h-24 rounded-lg bg-[#090D13] border border-[#293341] overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle scientific coordinate lines */}
      <g stroke={gridStroke} strokeWidth="0.6" opacity="0.65">
        <line x1="0" y1="24" x2="220" y2="24" />
        <line x1="0" y1="48" x2="220" y2="48" />
        <line x1="0" y1="72" x2="220" y2="72" />
        <line x1="55" y1="0" x2="55" y2="96" />
        <line x1="110" y1="0" x2="110" y2="96" />
        <line x1="165" y1="0" x2="165" y2="96" />
      </g>

      {sceneId === 'interactions' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* CYP450 Force-directed node network */}
          <line x1="110" y1="48" x2="54" y2="28" stroke={strokeSecondary} strokeWidth="1.2" />
          <line x1="110" y1="48" x2="52" y2="70" stroke={strokeSecondary} strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="110" y1="48" x2="168" y2="26" stroke={strokePrimary} strokeWidth="1.4" />
          <line x1="110" y1="48" x2="174" y2="68" stroke={strokeSecondary} strokeWidth="1.2" />
          <line x1="54" y1="28" x2="168" y2="26" stroke={strokeSecondary} strokeWidth="0.8" opacity="0.55" />
          <circle cx="110" cy="48" r="11" fill="#182331" stroke={strokePrimary} strokeWidth="1.5" />
          <circle cx="110" cy="48" r="17" stroke={strokeSecondary} strokeWidth="0.7" strokeDasharray="2 3" />
          <circle cx="54" cy="28" r="6" fill="#101820" stroke={strokePrimary} strokeWidth="1.2" />
          <circle cx="52" cy="70" r="5" fill="#101820" stroke={strokeSecondary} strokeWidth="1.2" />
          <circle cx="168" cy="26" r="6.5" fill="#101820" stroke={strokePrimary} strokeWidth="1.2" />
          <circle cx="174" cy="68" r="5" fill="#101820" stroke={strokeSecondary} strokeWidth="1.2" />
        </g>
      )}

      {sceneId === 'synapse' && (
        <g fill="none" strokeLinecap="round">
          {/* Presynaptic terminal */}
          <path d="M26 22 Q74 22 76 48 Q74 74 26 74" stroke={strokePrimary} strokeWidth="1.5" fill="#101820" />
          {/* Vesicles & neurotransmitters */}
          <circle cx="52" cy="39" r="5" stroke={strokeSecondary} strokeWidth="1.1" />
          <circle cx="58" cy="54" r="4.5" stroke={strokeSecondary} strokeWidth="1.1" />
          <circle cx="90" cy="41" r="2" fill={strokePrimary} />
          <circle cx="96" cy="51" r="2" fill={strokePrimary} />
          <circle cx="88" cy="60" r="2" fill={strokeSecondary} />
          <circle cx="105" cy="46" r="2" fill={strokePrimary} />
          {/* Postsynaptic membrane & receptors */}
          <path d="M126 16 Q120 48 126 80" stroke={strokePrimary} strokeWidth="1.8" />
          <path d="M122 31 L138 31 M121 48 L138 48 M122 65 L138 65" stroke={strokeSecondary} strokeWidth="1.4" />
          <path d="M138 27 Q144 31 138 35 M138 44 Q144 48 138 52 M138 61 Q144 65 138 69" stroke={strokePrimary} strokeWidth="1.2" />
          <line x1="152" y1="48" x2="196" y2="48" stroke={strokeSecondary} strokeWidth="1" strokeDasharray="3 3" />
        </g>
      )}

      {sceneId === 'pk' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Therapeutic window band */}
          <rect x="24" y="28" width="174" height="24" fill="#182331" opacity="0.7" />
          <line x1="24" y1="28" x2="198" y2="28" stroke={strokeSecondary} strokeWidth="0.9" strokeDasharray="3 3" />
          <line x1="24" y1="52" x2="198" y2="52" stroke={strokeSecondary} strokeWidth="0.9" strokeDasharray="3 3" />
          {/* Axes */}
          <polyline points="24,14 24,80 198,80" stroke={strokeSecondary} strokeWidth="1" />
          {/* Multi-dose steady-state accumulation sawtooth */}
          <path
            d="M26 78 L36 60 L54 68 L64 49 L82 58 L92 40 L110 50 L120 35 L138 46 L148 34 L166 45 L176 34 L194 45"
            stroke={strokePrimary}
            strokeWidth="1.6"
          />
        </g>
      )}

      {sceneId === 'circuits' && (
        <g fill="none" strokeLinecap="round">
          {/* Stylized cortex contour + limbic circuit nodes */}
          <path
            d="M52 64 C44 46 58 22 98 20 C142 18 174 34 170 58 C166 72 146 76 126 71 C116 80 96 76 92 66 Z"
            stroke={strokeSecondary}
            strokeWidth="1.2"
            fill="#101820"
          />
          <path d="M74 42 Q112 29 144 46" stroke={strokePrimary} strokeWidth="1.3" />
          <path d="M74 42 Q104 60 122 54" stroke={strokeSecondary} strokeWidth="1.1" strokeDasharray="3 2" />
          <circle cx="74" cy="42" r="5" fill="#182331" stroke={strokePrimary} strokeWidth="1.4" />
          <circle cx="122" cy="54" r="4.5" fill="#182331" stroke={strokePrimary} strokeWidth="1.3" />
          <circle cx="144" cy="46" r="4" fill="#182331" stroke={strokeSecondary} strokeWidth="1.2" />
        </g>
      )}

      {sceneId === 'sleep' && (
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {/* Hypnogram staircase */}
          <polyline
            points="22,22 44,22 44,44 58,44 58,68 78,68 78,34 96,34 96,66 116,66 116,30 136,30 136,56 154,56 154,28 178,28 178,22 198,22"
            stroke={strokePrimary}
            strokeWidth="1.5"
          />
          {/* Overlaid 24h circadian sinusoid */}
          <path
            d="M22 54 Q66 20 110 50 T198 48"
            stroke={strokeSecondary}
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        </g>
      )}

      {sceneId === 'hpa' && (
        <g fill="none" strokeLinecap="round">
          {/* Triangular CRH -> ACTH -> Cortisol negative feedback loop */}
          <line x1="60" y1="28" x2="110" y2="68" stroke={strokePrimary} strokeWidth="1.4" />
          <line x1="110" y1="68" x2="164" y2="28" stroke={strokePrimary} strokeWidth="1.4" />
          <path d="M164 28 Q112 12 60 28" stroke={strokeSecondary} strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="60" cy="28" r="7" fill="#182331" stroke={strokePrimary} strokeWidth="1.4" />
          <circle cx="110" cy="68" r="7" fill="#182331" stroke={strokePrimary} strokeWidth="1.4" />
          <circle cx="164" cy="28" r="7" fill="#182331" stroke={strokePrimary} strokeWidth="1.4" />
        </g>
      )}

      {sceneId === 'autonomic' && (
        <g fill="none" strokeLinecap="round">
          {/* Dual sympathetic/vagal pathways & HRV trace */}
          <path d="M24 54 L60 54 L68 32 L76 72 L84 44 L92 54 L132 54 L140 36 L148 66 L156 48 L164 54 L198 54" stroke={strokePrimary} strokeWidth="1.5" />
          <path d="M24 24 Q110 14 198 24" stroke={strokeSecondary} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="110" cy="54" r="4" fill="#182331" stroke={strokePrimary} strokeWidth="1.3" />
        </g>
      )}

      {sceneId === 'neuromodulation' && (
        <g fill="none" strokeLinecap="round">
          {/* Figure-8 TMS coil & cortical magnetic field arcs */}
          <circle cx="98" cy="27" r="12" stroke={strokePrimary} strokeWidth="1.5" fill="#182331" />
          <circle cx="122" cy="27" r="12" stroke={strokePrimary} strokeWidth="1.5" fill="#182331" />
          <path d="M62 68 Q110 44 158 68" stroke={strokeSecondary} strokeWidth="1.4" />
          <path d="M84 44 Q110 62 136 44" stroke={strokePrimary} strokeWidth="1.1" strokeDasharray="3 2" />
          <path d="M94 50 Q110 74 126 50" stroke={strokeSecondary} strokeWidth="1" strokeDasharray="2 3" />
        </g>
      )}

      {sceneId === 'mindmap' && (
        <g fill="none" strokeLinecap="round">
          {/* Concentric 3-layer diagnostic & mechanism taxonomy */}
          <circle cx="110" cy="48" r="34" stroke={strokeSecondary} strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="110" cy="48" r="21" stroke={strokeSecondary} strokeWidth="1.1" />
          <circle cx="110" cy="48" r="8" fill="#182331" stroke={strokePrimary} strokeWidth="1.5" />
          <line x1="110" y1="48" x2="144" y2="30" stroke={strokePrimary} strokeWidth="1.1" />
          <line x1="110" y1="48" x2="78" y2="66" stroke={strokePrimary} strokeWidth="1.1" />
          <line x1="110" y1="48" x2="138" y2="70" stroke={strokeSecondary} strokeWidth="1" />
          <circle cx="144" cy="30" r="3.5" fill={strokePrimary} />
          <circle cx="78" cy="66" r="3.5" fill={strokePrimary} />
          <circle cx="138" cy="70" r="3" fill={strokeSecondary} />
        </g>
      )}

      {sceneId === 'defense' && (
        <g fill="none" strokeLinecap="round">
          {/* Concentric ego-defense shields (Primitive / Neurotic / Mature) */}
          <polygon points="110,14 146,31 146,65 110,82 74,65 74,31" stroke={strokeSecondary} strokeWidth="1.1" strokeDasharray="3 2" />
          <polygon points="110,23 136,36 136,60 110,73 84,60 84,36" stroke={strokePrimary} strokeWidth="1.2" />
          <circle cx="110" cy="48" r="10" fill="#182331" stroke={strokePrimary} strokeWidth="1.5" />
          <line x1="32" y1="48" x2="72" y2="48" stroke={strokeSecondary} strokeWidth="1.1" />
          <line x1="148" y1="48" x2="188" y2="48" stroke={strokeSecondary} strokeWidth="1.1" />
        </g>
      )}
    </svg>
  );
};
