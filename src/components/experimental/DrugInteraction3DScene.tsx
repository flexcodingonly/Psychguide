import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Pause,
  Play,
  ShieldAlert,
  ArrowRight,
  X
} from 'lucide-react';
import {
  createStudioScene,
  createClinicalStageFloor,
  createCompositeNodeGroup,
  createNodeLabelSprite,
  scheduleAfterDraw
} from './threeUtils';
import { DRUG_INTERACTIONS_DATA } from '../../data/interactionsData';
import { InteractionSeverity } from '../../types';

interface DrugNodeDef {
  id: string;
  label: string;
  groupLabel: string;
  cluster: 'lithium' | 'cyp1a2' | 'serotonin' | 'mood_qtc';
  pos: [number, number, number];
  color: number;
  matchTerms: string[];
}

interface InteractionEdgeDef {
  id: string;
  from: string;
  to: string;
  severity: InteractionSeverity;
  title: string;
  mechanism: string;
  clinicalRisk: string;
  management: string;
  evidenceSource: string;
  curve?: THREE.CatmullRomCurve3;
  mesh?: THREE.Mesh;
  pulseBead?: THREE.Mesh;
}

const DRUG_NODES: DrugNodeDef[] = [
  {
    id: 'lityum',
    label: 'Lityum',
    groupLabel: 'Duygudurum Dengeleyici · Renal',
    cluster: 'lithium',
    pos: [-6.2, 2.2, 2.8],
    color: 0x1b2a41,
    matchTerms: ['lityum']
  },
  {
    id: 'nsaii',
    label: 'NSAİİ',
    groupLabel: 'İbuprofen / Naproksen',
    cluster: 'lithium',
    pos: [-8.6, 1.0, 5.2],
    color: 0x4b627a,
    matchTerms: ['nsaii']
  },
  {
    id: 'tiyazid',
    label: 'Tiyazid Diüretik',
    groupLabel: 'Hidroklorotiyazid',
    cluster: 'lithium',
    pos: [-8.2, 3.8, 0.2],
    color: 0x5c2b29,
    matchTerms: ['tiyazid']
  },
  {
    id: 'ace_arb',
    label: 'ACE / ARB',
    groupLabel: 'Ramipril / Losartan',
    cluster: 'lithium',
    pos: [-4.2, 3.6, 5.6],
    color: 0x4b627a,
    matchTerms: ['ace inhibitör', 'arb']
  },
  {
    id: 'klozapin',
    label: 'Klozapin',
    groupLabel: 'Atipik Antipsikotik · CYP1A2',
    cluster: 'cyp1a2',
    pos: [-0.8, 3.4, -4.6],
    color: 0x1b2a41,
    matchTerms: ['klozapin']
  },
  {
    id: 'fluvoksamin',
    label: 'Fluvoksamin',
    groupLabel: 'SSRI · Güçlü CYP1A2 İnh.',
    cluster: 'cyp1a2',
    pos: [-3.8, 4.8, -6.4],
    color: 0x8c2d29,
    matchTerms: ['fluvoksamin']
  },
  {
    id: 'karbamazepin',
    label: 'Karbamazepin',
    groupLabel: 'Antikonvülzan · CYP3A4 İnd.',
    cluster: 'cyp1a2',
    pos: [2.6, 4.4, -5.8],
    color: 0x3b526b,
    matchTerms: ['karbamazepin']
  },
  {
    id: 'oks',
    label: 'Oral Kontraseptif',
    groupLabel: 'Östrojen / Progestin',
    cluster: 'cyp1a2',
    pos: [5.8, 5.0, -4.0],
    color: 0x62778c,
    matchTerms: ['kontraseptif']
  },
  {
    id: 'ssri_snri',
    label: 'SSRI / SNRI',
    groupLabel: 'Fluoksetin / Sertralin / Venlafaksin',
    cluster: 'serotonin',
    pos: [5.4, 2.3, 2.2],
    color: 0x1b2a41,
    matchTerms: ['ssri', 'fluoksetin', 'paroksetin', 'sertralin']
  },
  {
    id: 'maoi',
    label: 'MAOİ (Moklobemid)',
    groupLabel: 'Serotonin Yıkım İnhibisyonu',
    cluster: 'serotonin',
    pos: [8.4, 3.6, 0.2],
    color: 0x8c2d29,
    matchTerms: ['mao inhibitör', 'moklobemid']
  },
  {
    id: 'tamoksifen',
    label: 'Tamoksifen',
    groupLabel: 'CYP2D6 Öncül İlaç',
    cluster: 'serotonin',
    pos: [8.2, 1.1, 4.8],
    color: 0x5c2b29,
    matchTerms: ['tamoksifen']
  },
  {
    id: 'valproat',
    label: 'Valproat',
    groupLabel: 'Duygudurum Dengeleyici · UGT İnh.',
    cluster: 'mood_qtc',
    pos: [0.4, 1.4, 5.8],
    color: 0x1b2a41,
    matchTerms: ['valproat']
  },
  {
    id: 'lamotrijin',
    label: 'Lamotrijin',
    groupLabel: 'Bipolar Depresyon · SJS Riski',
    cluster: 'mood_qtc',
    pos: [3.2, 0.9, 7.6],
    color: 0x3b526b,
    matchTerms: ['lamotrijin']
  },
  {
    id: 'haloperidol',
    label: 'Haloperidol / Sitalopram',
    groupLabel: 'QTc Uzaması & TdP Riski',
    cluster: 'mood_qtc',
    pos: [-1.4, 1.2, 0.2],
    color: 0x1b2a41,
    matchTerms: ['haloperidol', 'sitalopram']
  },
  {
    id: 'bzd',
    label: 'Benzodiazepinler',
    groupLabel: 'GABA-A Agonisti',
    cluster: 'mood_qtc',
    pos: [2.4, 1.8, -0.4],
    color: 0x2c4563,
    matchTerms: ['benzodiazepin']
  },
  {
    id: 'opioid',
    label: 'Opioid Analjezikler',
    groupLabel: 'Solunum Depresyonu Sinerjisi',
    cluster: 'mood_qtc',
    pos: [5.0, 0.9, -2.0],
    color: 0x8c2d29,
    matchTerms: ['opioid', 'tramadol']
  }
];

function findMatchingNode(drugString: string): DrugNodeDef | undefined {
  const lower = drugString.toLocaleLowerCase('tr-TR');
  return DRUG_NODES.find((node) => node.matchTerms.some((t) => lower.includes(t)));
}

function getSeverityColorHex(sev: InteractionSeverity): number {
  if (sev === 'contraindicated') return 0x8c2d29;
  if (sev === 'major') return 0xb45309;
  return 0x2d4a6e;
}

function getSeverityLabel(sev: InteractionSeverity): string {
  if (sev === 'contraindicated') return 'Kontrendike';
  if (sev === 'major') return 'Majör Risk';
  if (sev === 'moderate') return 'Orta Risk';
  return 'Minör';
}

const _tmpVecA = new THREE.Vector3();
const _tmpVecB = new THREE.Vector3();
const _camGoal = new THREE.Vector3();
const _targetGoal = new THREE.Vector3();

interface DrugInteraction3DSceneProps {
  onOpenClassicInteractions?: () => void;
}

export const DrugInteraction3DScene: React.FC<DrugInteraction3DSceneProps> = ({
  onOpenClassicInteractions
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string>('lityum');
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);
  const [severityFilter, setSeverityFilter] = useState<'all' | 'contraindicated' | 'major' | 'moderate'>('all');
  const [isPaused, setIsPaused] = useState(false);
  const [isDockOpen, setIsDockOpen] = useState(true);
  const [selectedEdgeId, setSelectedEdgeId] = useState<string | null>(null);
  const [resetTrigger, setResetTrigger] = useState(0);

  // Build graph edges cleanly from clinical DRUG_INTERACTIONS_DATA + curated QTc link
  const edgesData = useMemo<InteractionEdgeDef[]>(() => {
    const built: InteractionEdgeDef[] = [];
    const pairKeys = new Set<string>();

    DRUG_INTERACTIONS_DATA.forEach((item, idx) => {
      const nA = findMatchingNode(item.drugA);
      const nB = findMatchingNode(item.drugB);
      if (nA && nB && nA.id !== nB.id) {
        const pairKey = [nA.id, nB.id].sort().join('--');
        if (!pairKeys.has(pairKey)) {
          pairKeys.add(pairKey);
          built.push({
            id: `edge-${idx}`,
            from: nA.id,
            to: nB.id,
            severity: item.severity,
            title: item.title,
            mechanism: item.mechanism,
            clinicalRisk: item.clinicalRisk,
            management: item.management,
            evidenceSource: item.evidenceSource
          });
        }
      }
    });

    // Add explicit QTc link between Haloperidol/Sitalopram & SSRI/SNRI if distinct
    if (!pairKeys.has('haloperidol--ssri_snri')) {
      built.push({
        id: 'edge-qtc-ssri',
        from: 'haloperidol',
        to: 'ssri_snri',
        severity: 'major',
        title: 'QTc Uzaması ve Aritmi Riski (Sitalopram + Antipsikotik)',
        mechanism: 'Miyokardiyal hERG potasyum kanalları üzerinden ventriküler repolarizasyonun aditif uzaması.',
        clinicalRisk: 'QTc > 500 ms ve Torsades de Pointes ventriküler taşikardi riski.',
        management: 'Bazal ve kontrol EKG takibi yapın; sertralin gibi QTc riski daha düşük SSRI seçeneklerini değerlendirin.',
        evidenceSource: 'CredibleMeds & Maudsley Guidelines'
      });
    }

    return built;
  }, []);

  // Mutable refs for Three.js loop to read latest React state without remounting
  const stateRef = useRef({
    selectedNodeId,
    hoveredNodeId,
    severityFilter,
    isPaused,
    cameraFlying: false,
    camGoal: new THREE.Vector3(0, 6.2, 18.5),
    targetGoal: new THREE.Vector3(0, 2.2, 0)
  });

  useEffect(() => {
    stateRef.current.selectedNodeId = selectedNodeId;
    stateRef.current.hoveredNodeId = hoveredNodeId;
    stateRef.current.severityFilter = severityFilter;
    stateRef.current.isPaused = isPaused;
  }, [selectedNodeId, hoveredNodeId, severityFilter, isPaused]);

  // Focus camera gently when user selects a drug node
  useEffect(() => {
    const node = DRUG_NODES.find((n) => n.id === selectedNodeId);
    if (node) {
      _targetGoal.set(node.pos[0], node.pos[1], node.pos[2]);
      _camGoal.set(node.pos[0] * 0.72, node.pos[1] + 3.2, node.pos[2] + 9.2);
      stateRef.current.targetGoal.copy(_targetGoal);
      stateRef.current.camGoal.copy(_camGoal);
      stateRef.current.cameraFlying = true;
    }
  }, [selectedNodeId]);

  useEffect(() => {
    if (resetTrigger > 0) {
      stateRef.current.targetGoal.set(0, 2.2, 0);
      stateRef.current.camGoal.set(0, 6.5, 19);
      stateRef.current.cameraFlying = true;
    }
  }, [resetTrigger]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let studio: ReturnType<typeof createStudioScene>;
    try {
      studio = createStudioScene(container, {
        backgroundColor: 0xf0f3f7,
        fogDensity: 0.014,
        fov: 44,
        cameraPosition: [0, 6.5, 19],
        minDistance: 6,
        maxDistance: 36,
        autoRotate: false
      });
    } catch {
      setWebglError(true);
      return;
    }

    const { scene, camera, renderer, controls, isSoftwareGl, dispose } = studio;
    controls.target.set(0, 2.2, 0);

    // Cancel scripted camera fly if user starts dragging
    const onControlsStart = () => {
      stateRef.current.cameraFlying = false;
    };
    controls.addEventListener('start', onControlsStart);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    // Stage floor
    const stageFloor = createClinicalStageFloor(15);
    scene.add(stageFloor);

    // Subtle cluster axis plaques on the floor
    const clusterMarkers: { label: string; pos: [number, number, number] }[] = [
      { label: 'Renal & Lityum Aksı', pos: [-6.6, 0.25, 3.2] },
      { label: 'CYP1A2 / CYP3A4 Ekseni', pos: [0.8, 0.25, -5.2] },
      { label: 'Serotonerjik / CYP2D6', pos: [6.8, 0.25, 2.4] },
      { label: 'Duygudurum & QTc / GABA', pos: [1.5, 0.25, 2.8] }
    ];
    clusterMarkers.forEach((cm) => {
      const sp = createNodeLabelSprite(cm.label, undefined, renderer, {
        bg: 'rgba(233, 238, 243, 0.85)',
        border: '#C9D4E0',
        textColor: '#3B4E5C',
        scale: 0.0115
      });
      sp.position.set(cm.pos[0], cm.pos[1], cm.pos[2]);
      scene.add(sp);
    });

    // Build 3D Drug Nodes
    const nodeEntries = new Map<
      string,
      {
        def: DrugNodeDef;
        group: THREE.Group;
        coreMesh: THREE.Mesh;
        ringMesh: THREE.Mesh;
        hitProxy: THREE.Mesh;
        label: THREE.Sprite;
        stemLine: THREE.Line;
      }
    >();
    const hitProxies: THREE.Mesh[] = [];

    DRUG_NODES.forEach((def) => {
      const comp = createCompositeNodeGroup({
        colorHex: def.color,
        ringColorHex: 0xaab7c4,
        radius: 0.46,
        isHub: def.id === 'lityum' || def.id === 'klozapin' || def.id === 'ssri_snri' || def.id === 'valproat'
      });
      comp.group.position.set(def.pos[0], def.pos[1], def.pos[2]);
      comp.hitProxy.userData = { nodeId: def.id };
      hitProxies.push(comp.hitProxy);
      scene.add(comp.group);

      // Vertical grounding drop line to stage floor
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(def.pos[0], def.pos[1] - 0.48, def.pos[2]),
        new THREE.Vector3(def.pos[0], 0.01, def.pos[2])
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: 0xc2ceda,
        transparent: true,
        opacity: 0.55
      });
      const stemLine = new THREE.Line(lineGeo, lineMat);
      scene.add(stemLine);

      const label = createNodeLabelSprite(def.label, undefined, renderer, {
        scale: 0.0135
      });
      label.position.set(def.pos[0], def.pos[1] + 0.96, def.pos[2]);
      scene.add(label);

      nodeEntries.set(def.id, {
        def,
        group: comp.group,
        coreMesh: comp.coreMesh,
        ringMesh: comp.ringMesh,
        hitProxy: comp.hitProxy,
        label,
        stemLine
      });
    });

    // Build curved TubeGeometry edges + pulse beads
    const runtimeEdges = edgesData.map((edge) => {
      const a = DRUG_NODES.find((n) => n.id === edge.from)!;
      const b = DRUG_NODES.find((n) => n.id === edge.to)!;
      const pA = new THREE.Vector3(...a.pos);
      const pB = new THREE.Vector3(...b.pos);
      const mid = pA.clone().add(pB).multiplyScalar(0.5);
      const dist = pA.distanceTo(pB);
      mid.y += Math.min(2.6, dist * 0.24);

      const curve = new THREE.CatmullRomCurve3([pA, mid, pB]);
      const tubeGeo = new THREE.TubeGeometry(
        curve,
        28,
        edge.severity === 'contraindicated' ? 0.055 : 0.04,
        8,
        false
      );
      const colorHex = getSeverityColorHex(edge.severity);
      const tubeMat = new THREE.MeshStandardMaterial({
        color: colorHex,
        roughness: 0.35,
        metalness: 0.25,
        transparent: true,
        opacity: 0.85
      });
      const mesh = new THREE.Mesh(tubeGeo, tubeMat);
      scene.add(mesh);

      const beadGeo = new THREE.SphereGeometry(0.11, 10, 10);
      const beadMat = new THREE.MeshBasicMaterial({ color: colorHex });
      const pulseBead = new THREE.Mesh(beadGeo, beadMat);
      scene.add(pulseBead);

      return { ...edge, curve, mesh, pulseBead };
    });

    // Pre-compile shaders on hardware GPUs
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting setup (Layer 1 hit proxies only)
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };
    let lastHoverCheck = 0;

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onPointerUp = (e: PointerEvent) => {
      const moved = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (moved > 6) return; // drag/orbit, not a click
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      if (hits.length > 0) {
        const hitId = hits[0].object.userData?.nodeId as string | undefined;
        if (hitId) {
          setSelectedNodeId(hitId);
          setSelectedEdgeId(null);
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 45) return;
      lastHoverCheck = now;
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      if (hits.length > 0) {
        const id = hits[0].object.userData?.nodeId as string | undefined;
        renderer.domElement.style.cursor = 'pointer';
        if (id !== stateRef.current.hoveredNodeId) {
          setHoveredNodeId(id ?? null);
        }
      } else {
        renderer.domElement.style.cursor = 'grab';
        if (stateRef.current.hoveredNodeId !== null) {
          setHoveredNodeId(null);
        }
      }
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

    // Responsive ResizeObserver
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(entry.contentRect.width, 320);
        const h = Math.max(entry.contentRect.height, 320);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    resizeObserver.observe(container);

    // Animation loop
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let simTime = 0;

    const registerTimer = (id: number) => {
      frameId = id;
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.08);
      const st = stateRef.current;

      if (!st.isPaused) {
        simTime += dt;
      }

      // Smooth damped camera target focus
      if (st.cameraFlying) {
        const dampLambda = 4.2;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, st.camGoal.x, dampLambda, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, st.camGoal.y, dampLambda, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, st.camGoal.z, dampLambda, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, st.targetGoal.x, dampLambda, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, st.targetGoal.y, dampLambda, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, st.targetGoal.z, dampLambda, dt);

        if (
          camera.position.distanceTo(st.camGoal) < 0.08 &&
          controls.target.distanceTo(st.targetGoal) < 0.05
        ) {
          st.cameraFlying = false;
        }
      }

      controls.update();

      // Identify directly connected node IDs for the active selected node
      const activeId = st.selectedNodeId;
      const connectedToActive = new Set<string>([activeId]);
      runtimeEdges.forEach((e) => {
        const sevOk = st.severityFilter === 'all' || e.severity === st.severityFilter;
        if (!sevOk) return;
        if (e.from === activeId) connectedToActive.add(e.to);
        if (e.to === activeId) connectedToActive.add(e.from);
      });

      // Animate nodes gently and adjust visual emphasis
      nodeEntries.forEach((entry, id) => {
        const isSel = id === activeId;
        const isHov = id === st.hoveredNodeId;
        const isLinked = connectedToActive.has(id);

        const targetScale = isSel ? 1.24 : isHov ? 1.14 : isLinked ? 1.0 : 0.78;
        const nextScale = THREE.MathUtils.damp(entry.group.scale.x, targetScale, 8, dt);
        entry.group.scale.setScalar(nextScale);

        // Gentle orbital rotation on collar ring & floating breath
        entry.ringMesh.rotation.z += dt * (isSel ? 0.9 : 0.35);
        entry.coreMesh.rotation.y += dt * (isSel ? 0.45 : 0.15);
        entry.group.position.y = entry.def.pos[1] + Math.sin(simTime * 1.4 + entry.def.pos[0]) * 0.08;
        entry.label.position.y = entry.group.position.y + 0.96 * nextScale;

        const mat = entry.coreMesh.material as THREE.MeshPhysicalMaterial;
        mat.opacity = isLinked ? 1.0 : 0.45;
        mat.transparent = !isLinked;
        (entry.label.material as THREE.SpriteMaterial).opacity = isLinked ? 1.0 : 0.38;
      });

      // Animate edges & travel beads
      runtimeEdges.forEach((edge, i) => {
        const sevOk = st.severityFilter === 'all' || edge.severity === st.severityFilter;
        const involvesActive = edge.from === activeId || edge.to === activeId;
        const showEdge = sevOk;

        if (edge.mesh) {
          edge.mesh.visible = showEdge;
          const mat = edge.mesh.material as THREE.MeshStandardMaterial;
          mat.opacity = involvesActive ? 0.95 : 0.18;
        }
        if (edge.pulseBead) {
          edge.pulseBead.visible = showEdge && involvesActive && !st.isPaused;
          if (edge.pulseBead.visible && edge.curve) {
            const u = (simTime * 0.38 + i * 0.19) % 1;
            edge.curve.getPointAt(u, _tmpVecA);
            edge.pulseBead.position.copy(_tmpVecA);
          }
        }
      });

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, registerTimer);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (isSoftwareGl) {
      renderer.render(scene, camera);
      scheduleAfterDraw(renderer, tick, registerTimer);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlsStart);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      dispose();
    };
  }, [edgesData]);

  const activeNode = DRUG_NODES.find((n) => n.id === selectedNodeId) || DRUG_NODES[0];
  const activeConnections = useMemo(() => {
    return edgesData.filter((e) => {
      const sevOk = severityFilter === 'all' || e.severity === severityFilter;
      return sevOk && (e.from === selectedNodeId || e.to === selectedNodeId);
    });
  }, [edgesData, selectedNodeId, severityFilter]);

  const focusedEdge = useMemo(() => {
    if (selectedEdgeId) {
      return activeConnections.find((e) => e.id === selectedEdgeId) || activeConnections[0] || null;
    }
    return activeConnections[0] || null;
  }, [activeConnections, selectedEdgeId]);

  if (webglError) {
    return (
      <div className="p-8 bg-white border border-[#D5DEE7] rounded-2xl text-center space-y-3">
        <ShieldAlert className="w-8 h-8 text-[#1B2A41] mx-auto" />
        <h3 className="font-serif font-semibold text-lg text-[#0F1C2E]">
          3D WebGL Görünümü Başlatılamadı
        </h3>
        <p className="text-sm text-[#4E616E] max-w-md mx-auto">
          Tarayıcınızda WebGL donanım desteği devre dışı olabilir. Klasik ilaç etkileşim tablolarına geçebilirsiniz.
        </p>
        {onOpenClassicInteractions && (
          <button
            type="button"
            onClick={onOpenClassicInteractions}
            className="px-4 py-2 bg-[#1B2A41] text-white text-xs font-medium rounded-lg cursor-pointer"
          >
            Klasik Etkileşim Aracını Aç
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full h-[580px] sm:h-[640px] rounded-2xl border border-[#D5DEE7] bg-[#F0F3F7] overflow-hidden select-none">
      {/* Isolated WebGL Container */}
      <div ref={mountRef} className="w-full h-full" />

      {/* Top-Left Minimal Clinical Inspector (Non-occluding) */}
      <div className="absolute top-3.5 left-3.5 z-10 max-w-xs sm:max-w-sm bg-white/95 border border-[#D5DEE7] rounded-xl p-3.5 sm:p-4 space-y-2.5 pointer-events-auto">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-[11px] font-medium text-[#566A77]">
              {activeNode.groupLabel}
            </div>
            <h3 className="font-serif font-semibold text-lg text-[#0F1C2E] leading-tight">
              {activeNode.label}
            </h3>
          </div>
          <span className="text-[11px] font-mono text-[#1B2A41] bg-[#E9EEF3] border border-[#D5DEE7] px-2 py-0.5 rounded shrink-0">
            {activeConnections.length} Bağlantı
          </span>
        </div>

        {activeConnections.length > 0 ? (
          <div className="space-y-2 border-t border-[#D5DEE7] pt-2">
            <div className="flex flex-wrap gap-1">
              {activeConnections.map((conn) => {
                const peerId = conn.from === activeNode.id ? conn.to : conn.from;
                const peer = DRUG_NODES.find((n) => n.id === peerId);
                const isSelected = focusedEdge?.id === conn.id;
                const isContra = conn.severity === 'contraindicated';
                return (
                  <button
                    key={conn.id}
                    type="button"
                    onClick={() => setSelectedEdgeId(conn.id)}
                    className={`px-2 py-1 text-[11px] font-medium rounded-md border transition-colors cursor-pointer ${
                      isSelected
                        ? isContra
                          ? 'bg-[#8c2d29] text-white border-[#8c2d29]'
                          : 'bg-[#1B2A41] text-white border-[#1B2A41]'
                        : 'bg-[#F7F8F6] text-[#0F1C2E] border-[#D5DEE7] hover:border-[#AAB7C4]'
                    }`}
                  >
                    {peer?.label} · {getSeverityLabel(conn.severity)}
                  </button>
                );
              })}
            </div>

            {focusedEdge && (
              <div className="text-xs space-y-1.5 pt-1 max-h-40 overflow-y-auto pr-1">
                <div className={`font-semibold ${focusedEdge.severity === 'contraindicated' ? 'text-[#8c2d29]' : 'text-[#0F1C2E]'}`}>
                  {focusedEdge.title}
                </div>
                <p className="text-[#3B4E5C] leading-relaxed">
                  <strong className="text-[#0F1C2E]">Mekanizma:</strong> {focusedEdge.mechanism}
                </p>
                <p className="text-[#3B4E5C] leading-relaxed">
                  <strong className="text-[#0F1C2E]">Yönetim:</strong> {focusedEdge.management}
                </p>
              </div>
            )}
          </div>
        ) : (
          <p className="text-xs text-[#566A77] border-t border-[#D5DEE7] pt-2">
            Seçili şiddet filtresinde bu molekül için doğrudan kritik bağlantı yok.
          </p>
        )}
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 w-[94%] max-w-[900px] flex flex-col items-center pointer-events-none">
        <button
          type="button"
          onClick={() => setIsDockOpen(!isDockOpen)}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1.5 px-3 py-1 bg-white/95 border border-[#D5DEE7] hover:border-[#AAB7C4] rounded-t-lg text-[11px] font-medium text-[#1B2A41] cursor-pointer transition-colors"
        >
          {isDockOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
          <span>{isDockOpen ? 'Kontrolleri Gizle' : 'Kontrolleri Aç'}</span>
        </button>

        {isDockOpen && (
          <div className="pointer-events-auto w-full bg-white/95 border border-[#D5DEE7] rounded-xl px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
            {/* Drug Selector */}
            <div className="flex items-center gap-2">
              <label htmlFor="drug-3d-select" className="text-[11px] font-medium text-[#566A77] whitespace-nowrap">
                Molekül:
              </label>
              <select
                id="drug-3d-select"
                value={selectedNodeId}
                onChange={(e) => {
                  setSelectedNodeId(e.target.value);
                  setSelectedEdgeId(null);
                }}
                className="text-xs font-medium text-[#0F1C2E] bg-[#F7F8F6] border border-[#D5DEE7] rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-[#1B2A41]"
              >
                {DRUG_NODES.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Severity Filter Segmented Control */}
            <div className="flex items-center gap-1 bg-[#F7F8F6] p-1 rounded-lg border border-[#D5DEE7]">
              {(
                [
                  { id: 'all', label: 'Tümü' },
                  { id: 'contraindicated', label: 'Kontrendike' },
                  { id: 'major', label: 'Majör' },
                  { id: 'moderate', label: 'Orta' }
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSeverityFilter(item.id)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    severityFilter === item.id
                      ? 'bg-[#1B2A41] text-white'
                      : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Playback & Camera Actions */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPaused(!isPaused)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium text-[#0F1C2E] bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] rounded-lg cursor-pointer transition-colors"
                title={isPaused ? 'Devam Et' : 'Duraklat'}
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{isPaused ? 'Oynat' : 'Duraklat'}</span>
              </button>

              <button
                type="button"
                onClick={() => setResetTrigger((v) => v + 1)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium text-[#0F1C2E] bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] rounded-lg cursor-pointer transition-colors"
                title="Kamerayı Sıfırla"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Sıfırla</span>
              </button>

              {onOpenClassicInteractions && (
                <button
                  type="button"
                  onClick={onOpenClassicInteractions}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium text-white bg-[#1B2A41] hover:bg-[#0F1C2E] rounded-lg cursor-pointer transition-colors whitespace-nowrap"
                >
                  <span>Klasik Tabloya Geç</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
