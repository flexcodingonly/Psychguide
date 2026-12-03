import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Pause,
  Play,
  ShieldAlert
} from 'lucide-react';
import {
  createStudioScene,
  createClinicalStageFloor,
  createNodeLabelSprite,
  scheduleAfterDraw
} from './threeUtils';

type SynapseScenario = 'basal' | 'ssri' | 'antipsychotic' | 'benzodiazepine';

interface ReceptorInfo {
  id: string;
  name: string;
  role: string;
  clinicalEffect: string;
}

const RECEPTOR_INFOS: Record<string, ReceptorInfo> = {
  sert: {
    id: 'sert',
    name: 'SERT (Serotonin Taşıyıcısı)',
    role: 'Sinaptik aralıktaki serotonini presinaptik nörona geri alır.',
    clinicalEffect: 'SSRI molekülleri SERT pompasını bloke ederek aralıkta 5-HT yoğunluğunu artırır.'
  },
  '5ht2a': {
    id: '5ht2a',
    name: '5-HT2A Postsinaptik Reseptörü',
    role: 'Serotonin sinyalini postsinaptik uyarıya dönüştürür.',
    clinicalEffect: 'Atipik antipsikotiklerin 5-HT2A antagonizması dopamin dengesi sağlar ve EPS riskini azaltır.'
  },
  d2: {
    id: 'd2',
    name: 'D2 Dopamin Reseptörü',
    role: 'Mezolimbik ve mezokortikal dopamin iletimini düzenler.',
    clinicalEffect: 'Mezolimbik %60–75 D2 işgali pozitif psikotik belirtileri kontrol altına alır.'
  },
  gabaa: {
    id: 'gabaa',
    name: 'GABA-A Pentamerik Klor Kanalı',
    role: 'İnhibitör Cl⁻ iyon akışını kontrol eden 5 alt birimli iyonotropik kanal.',
    clinicalEffect: 'Benzodiazepinler allosterik bağlanarak kanalın açılma sıklığını artırır ve anksiyoliz sağlar.'
  }
};

const SCENARIO_META: Record<
  SynapseScenario,
  { label: string; summary: string; cleftDensity: number }
> = {
  basal: {
    label: 'Bazal Sinaps',
    summary: 'Fizyolojik vezikül salınımı ve SERT geri alımı dengede seyrediyor.',
    cleftDensity: 0.45
  },
  ssri: {
    label: 'SSRI (SERT Blokajı)',
    summary: 'SERT taşıyıcıları bloke edildi; sinaptik aralıkta 5-HT molekülleri birikiyor.',
    cleftDensity: 1.0
  },
  antipsychotic: {
    label: 'Atipik Antipsikotik',
    summary: 'D2 ve 5-HT2A reseptörlerinde dengeli antagonizma gösteriliyor.',
    cleftDensity: 0.55
  },
  benzodiazepine: {
    label: 'Benzodiazepin (GABA-A)',
    summary: 'GABA-A klor iyon kanalı allosterik olarak modüle edilerek inhibitör akım hızlandı.',
    cleftDensity: 0.65
  }
};

const _mat4 = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3(1, 1, 1);

export const Synapse3DScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);
  const [scenario, setScenario] = useState<SynapseScenario>('ssri');
  const [selectedReceptor, setSelectedReceptor] = useState<string>('sert');
  const [explodeAmount, setExplodeAmount] = useState<number>(20);
  const [isPaused, setIsPaused] = useState(false);
  const [isDockOpen, setIsDockOpen] = useState(true);
  const [resetTick, setResetTick] = useState(0);

  const stateRef = useRef({
    scenario,
    selectedReceptor,
    explodeAmount,
    isPaused,
    resetCamera: false
  });

  useEffect(() => {
    stateRef.current.scenario = scenario;
    stateRef.current.selectedReceptor = selectedReceptor;
    stateRef.current.explodeAmount = explodeAmount;
    stateRef.current.isPaused = isPaused;
  }, [scenario, selectedReceptor, explodeAmount, isPaused]);

  useEffect(() => {
    if (resetTick > 0) {
      stateRef.current.resetCamera = true;
    }
  }, [resetTick]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let studio: ReturnType<typeof createStudioScene>;
    try {
      studio = createStudioScene(container, {
        backgroundColor: 0xf0f3f7,
        fogDensity: 0.014,
        fov: 42,
        cameraPosition: [0, 3.6, 13.5],
        minDistance: 5,
        maxDistance: 28
      });
    } catch {
      setWebglError(true);
      return;
    }

    const { scene, camera, renderer, controls, isSoftwareGl, dispose } = studio;
    controls.target.set(0, 0.3, 0);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const floor = createClinicalStageFloor(12);
    floor.position.y = -3.8;
    scene.add(floor);

    // 1. Presynaptic Terminal (Multi-part Group: dome + collar rim + 3 vesicles)
    const preGroup = new THREE.Group();
    preGroup.position.y = 3.2;
    scene.add(preGroup);

    const domeGeo = new THREE.SphereGeometry(2.8, 36, 20, 0, Math.PI * 2, 0, Math.PI * 0.56);
    const domeMat = new THREE.MeshPhysicalMaterial({
      color: 0xdce6f2,
      roughness: 0.25,
      metalness: 0.05,
      transparent: true,
      opacity: isSoftwareGl ? 0.42 : 0.65,
      clearcoat: 0.8,
      depthWrite: false
    });
    const preDome = new THREE.Mesh(domeGeo, domeMat);
    preDome.rotation.x = Math.PI;
    preGroup.add(preDome);

    const preRimGeo = new THREE.TorusGeometry(2.74, 0.09, 14, 56);
    preRimGeo.rotateX(Math.PI / 2);
    const preRimMat = new THREE.MeshStandardMaterial({
      color: 0x1b2a41,
      roughness: 0.35,
      metalness: 0.6
    });
    const preRim = new THREE.Mesh(preRimGeo, preRimMat);
    preRim.position.y = -0.18;
    preGroup.add(preRim);

    // Synaptic vesicles inside presynaptic terminal
    const vesiclePositions: [number, number, number][] = [
      [-1.0, 0.75, 0.2],
      [0.2, 1.05, -0.3],
      [1.1, 0.65, 0.4]
    ];
    const vesicleGeo = new THREE.SphereGeometry(0.45, 20, 16);
    const vesicleMat = new THREE.MeshStandardMaterial({
      color: 0x3b5b84,
      roughness: 0.32,
      metalness: 0.15
    });
    const vesicles = vesiclePositions.map((p) => {
      const m = new THREE.Mesh(vesicleGeo, vesicleMat);
      m.position.set(...p);
      preGroup.add(m);
      return { mesh: m, baseY: p[1] };
    });

    const preLabel = createNodeLabelSprite('Presinaptik Terminal', undefined, renderer, {
      bg: 'rgba(233, 238, 243, 0.92)',
      border: '#C9D4E0',
      textColor: '#1B2A41',
      scale: 0.012
    });
    preLabel.position.set(0, 2.35, 0);
    preGroup.add(preLabel);

    // 2. Postsynaptic Membrane Platform
    const postGroup = new THREE.Group();
    postGroup.position.y = -2.2;
    scene.add(postGroup);

    const slabGeo = new THREE.CylinderGeometry(4.8, 5.1, 0.55, 48);
    const slabMat = new THREE.MeshStandardMaterial({
      color: 0xd5dee7,
      roughness: 0.65,
      metalness: 0.08
    });
    const slab = new THREE.Mesh(slabGeo, slabMat);
    slab.receiveShadow = true;
    postGroup.add(slab);

    const slabRimGeo = new THREE.TorusGeometry(4.82, 0.06, 12, 64);
    slabRimGeo.rotateX(Math.PI / 2);
    const slabRimMat = new THREE.MeshStandardMaterial({
      color: 0x9aa9b8,
      roughness: 0.25,
      metalness: 0.78
    });
    const slabRim = new THREE.Mesh(slabRimGeo, slabRimMat);
    slabRim.position.y = 0.27;
    postGroup.add(slabRim);

    // 3. Four Multi-Part Transmembrane Receptor Complexes (Receptor + Collar + Docking Ligand + HitProxy)
    const hitProxies: THREE.Mesh[] = [];
    const receptorEntries: {
      id: string;
      group: THREE.Group;
      ligandMesh: THREE.Mesh;
      ringMesh: THREE.Mesh;
      subunits: THREE.Mesh[];
    }[] = [];

    const receptorDefs: {
      id: string;
      label: string;
      pos: [number, number, number];
      color: number;
      ligandColor: number;
      isPentamer?: boolean;
    }[] = [
      { id: 'sert', label: 'SERT', pos: [-2.8, 0.65, 0.9], color: 0x1b2a41, ligandColor: 0x8c2d29 },
      { id: '5ht2a', label: '5-HT2A', pos: [-0.95, 0.65, -1.2], color: 0x2c4563, ligandColor: 0xb45309 },
      { id: 'd2', label: 'D2', pos: [1.1, 0.65, -1.1], color: 0x3b5b84, ligandColor: 0xb45309 },
      { id: 'gabaa', label: 'GABA-A', pos: [2.8, 0.65, 0.9], color: 0x1b2a41, ligandColor: 0x1d4ed8, isPentamer: true }
    ];

    receptorDefs.forEach((def) => {
      const rGroup = new THREE.Group();
      rGroup.position.set(...def.pos);
      postGroup.add(rGroup);

      const subunits: THREE.Mesh[] = [];
      const count = def.isPentamer ? 5 : 4;
      const subGeo = new THREE.CapsuleGeometry(0.18, 0.68, 8, 12);
      const subMat = new THREE.MeshPhysicalMaterial({
        color: def.color,
        roughness: 0.28,
        metalness: 0.16,
        clearcoat: 0.5
      });

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        const sub = new THREE.Mesh(subGeo, subMat);
        sub.position.set(Math.cos(angle) * 0.34, 0, Math.sin(angle) * 0.34);
        sub.castShadow = true;
        rGroup.add(sub);
        subunits.push(sub);
      }

      // Metallic selection halo collar
      const collarGeo = new THREE.TorusGeometry(0.68, 0.045, 10, 36);
      collarGeo.rotateX(Math.PI / 2);
      const collarMat = new THREE.MeshStandardMaterial({
        color: 0xaab7c4,
        roughness: 0.25,
        metalness: 0.8
      });
      const ringMesh = new THREE.Mesh(collarGeo, collarMat);
      ringMesh.position.y = -0.35;
      rGroup.add(ringMesh);

      // Docking drug molecule (octahedron wedge)
      const ligGeo = new THREE.OctahedronGeometry(0.24, 0);
      const ligMat = new THREE.MeshStandardMaterial({
        color: def.ligandColor,
        roughness: 0.25,
        metalness: 0.35
      });
      const ligandMesh = new THREE.Mesh(ligGeo, ligMat);
      ligandMesh.position.y = 0.62;
      ligandMesh.visible = false;
      rGroup.add(ligandMesh);

      // Label above receptor
      const label = createNodeLabelSprite(def.label, undefined, renderer, {
        scale: 0.0125
      });
      label.position.set(0, 1.15, 0);
      rGroup.add(label);

      // Invisible hit proxy
      const hitGeo = new THREE.CylinderGeometry(0.8, 0.8, 1.5, 12);
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      const hitProxy = new THREE.Mesh(hitGeo, hitMat);
      hitProxy.layers.set(1);
      hitProxy.userData = { receptorId: def.id };
      rGroup.add(hitProxy);
      hitProxies.push(hitProxy);

      receptorEntries.push({
        id: def.id,
        group: rGroup,
        ligandMesh,
        ringMesh,
        subunits
      });
    });

    // 4. Neurotransmitter Particles via InstancedMesh (44 particles, zero-GC updates)
    const PARTICLE_COUNT = 44;
    const ntGeo = new THREE.SphereGeometry(0.095, 10, 10);
    const ntMat = new THREE.MeshStandardMaterial({
      color: 0x1b2a41,
      roughness: 0.25,
      metalness: 0.2
    });
    const ntInstanced = new THREE.InstancedMesh(ntGeo, ntMat, PARTICLE_COUNT);
    ntInstanced.frustumCulled = false;
    scene.add(ntInstanced);

    const particleSeeds = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      phase: (i / PARTICLE_COUNT) * Math.PI * 2,
      radius: 0.4 + ((i * 37) % 100) / 30,
      speed: 0.55 + ((i * 19) % 100) / 140,
      yOffset: ((i * 53) % 100) / 100
    }));

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      downPos = { x: e.clientX, y: e.clientY };
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      if (hits.length > 0) {
        const recId = hits[0].object.userData?.receptorId as string | undefined;
        if (recId) setSelectedReceptor(recId);
      }
    };
    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitProxies, false);
      renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointermove', onPointerMove);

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

      if (st.resetCamera) {
        camera.position.set(0, 3.6, 13.5);
        controls.target.set(0, 0.3, 0);
        st.resetCamera = false;
      }
      controls.update();

      // Smoothly separate pre- and post-synaptic terminals based on explode slider
      const spread = (st.explodeAmount / 100) * 1.4;
      preGroup.position.y = THREE.MathUtils.damp(preGroup.position.y, 2.7 + spread, 7, dt);
      postGroup.position.y = THREE.MathUtils.damp(postGroup.position.y, -1.9 - spread * 0.65, 7, dt);

      // Gentle vesicle breathing
      vesicles.forEach((v, i) => {
        v.mesh.position.y = v.baseY + Math.sin(simTime * 1.8 + i * 1.3) * 0.08;
      });

      // Update receptors & docked ligands per active pharmacological scenario
      receptorEntries.forEach((rec) => {
        const isSel = rec.id === st.selectedReceptor;
        const ringMat = rec.ringMesh.material as THREE.MeshStandardMaterial;
        ringMat.color.setHex(isSel ? 0x1b2a41 : 0xaab7c4);

        const targetScale = isSel ? 1.15 : 1.0;
        const s = THREE.MathUtils.damp(rec.group.scale.x, targetScale, 8, dt);
        rec.group.scale.setScalar(s);

        const docked =
          (st.scenario === 'ssri' && rec.id === 'sert') ||
          (st.scenario === 'antipsychotic' && (rec.id === 'd2' || rec.id === '5ht2a')) ||
          (st.scenario === 'benzodiazepine' && rec.id === 'gabaa');

        rec.ligandMesh.visible = docked;
        if (docked) {
          rec.ligandMesh.rotation.y += dt * 1.1;
          rec.ligandMesh.position.y = 0.58 + Math.sin(simTime * 2.4) * 0.05;
        }

        // Open GABA-A pore radius when benzodiazepine is active
        if (rec.id === 'gabaa') {
          const poreR = st.scenario === 'benzodiazepine' ? 0.44 : 0.32;
          rec.subunits.forEach((sub, idx) => {
            const ang = (idx / rec.subunits.length) * Math.PI * 2;
            const curR = Math.hypot(sub.position.x, sub.position.z);
            const nextR = THREE.MathUtils.damp(curR, poreR, 6, dt);
            sub.position.x = Math.cos(ang) * nextR;
            sub.position.z = Math.sin(ang) * nextR;
          });
        }
      });

      // Update neurotransmitter particles in cleft
      const activeCount = Math.round(PARTICLE_COUNT * SCENARIO_META[st.scenario].cleftDensity);
      const topY = preGroup.position.y - 0.3;
      const botY = postGroup.position.y + 0.9;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        if (i >= activeCount) {
          _scale.setScalar(0.0001);
          _pos.set(0, -100, 0);
        } else {
          const seed = particleSeeds[i];
          const t = (simTime * seed.speed + seed.yOffset) % 1;
          const x = Math.cos(seed.phase + simTime * 0.45) * seed.radius;
          const z = Math.sin(seed.phase + simTime * 0.35) * (seed.radius * 0.72);
          const y = THREE.MathUtils.lerp(topY, botY, t);
          _pos.set(x, y, z);
          _scale.setScalar(1);
        }
        _mat4.compose(_pos, _quat, _scale);
        ntInstanced.setMatrixAt(i, _mat4);
      }
      ntInstanced.instanceMatrix.needsUpdate = true;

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
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      dispose();
    };
  }, []);

  const recInfo = RECEPTOR_INFOS[selectedReceptor] || RECEPTOR_INFOS.sert;
  const scenInfo = SCENARIO_META[scenario];

  if (webglError) {
    return (
      <div className="p-8 bg-white border border-[#D5DEE7] rounded-2xl text-center space-y-2">
        <ShieldAlert className="w-8 h-8 text-[#1B2A41] mx-auto" />
        <p className="text-sm text-[#4E616E]">3D Sinaps Laboratuvarı başlatılamadı (WebGL desteği gerekiyor).</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[580px] sm:h-[640px] rounded-2xl border border-[#D5DEE7] bg-[#F0F3F7] overflow-hidden select-none">
      <div ref={mountRef} className="w-full h-full" />

      {/* Top-Left Compact Pharmacology Inspector */}
      <div className="absolute top-3.5 left-3.5 z-10 max-w-xs sm:max-w-sm bg-white/95 border border-[#D5DEE7] rounded-xl p-3.5 sm:p-4 space-y-2.5 pointer-events-auto">
        <div>
          <div className="text-[11px] font-medium text-[#566A77]">
            Aktif Senaryo · {scenInfo.label}
          </div>
          <h3 className="font-serif font-semibold text-base sm:text-lg text-[#0F1C2E] leading-tight">
            {recInfo.name}
          </h3>
        </div>

        <p className="text-xs text-[#3B4E5C] leading-relaxed">{recInfo.role}</p>
        <p className="text-xs text-[#0F1C2E] leading-relaxed bg-[#E9EEF3] border border-[#D5DEE7] rounded-lg p-2.5">
          {recInfo.clinicalEffect}
        </p>
        <p className="text-[11px] text-[#4E616E] leading-snug">{scenInfo.summary}</p>
      </div>

      {/* Collapsible Unified Bottom Control Dock */}
      <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 z-10 w-[94%] max-w-[920px] flex flex-col items-center pointer-events-none">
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
            {/* Scenario Switcher */}
            <div className="flex items-center gap-1 bg-[#F7F8F6] p-1 rounded-lg border border-[#D5DEE7] overflow-x-auto max-w-full">
              {(Object.keys(SCENARIO_META) as SynapseScenario[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setScenario(key);
                    if (key === 'ssri') setSelectedReceptor('sert');
                    if (key === 'antipsychotic') setSelectedReceptor('d2');
                    if (key === 'benzodiazepine') setSelectedReceptor('gabaa');
                  }}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                    scenario === key ? 'bg-[#1B2A41] text-white' : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  {SCENARIO_META[key].label}
                </button>
              ))}
            </div>

            {/* Membrane Separation Slider */}
            <div className="flex items-center gap-2">
              <label htmlFor="synapse-explode" className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                Aralık Kesiti
              </label>
              <input
                id="synapse-explode"
                type="range"
                min={0}
                max={100}
                value={explodeAmount}
                onChange={(e) => setExplodeAmount(Number(e.target.value))}
                className="w-20 accent-[#1B2A41] cursor-pointer"
              />
            </div>

            {/* Playback & Reset */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPaused(!isPaused)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-medium text-[#0F1C2E] bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] rounded-lg cursor-pointer transition-colors"
              >
                {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                <span>{isPaused ? 'Oynat' : 'Duraklat'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setExplodeAmount(20);
                  setResetTick((t) => t + 1);
                }}
                className="p-1.5 text-[#0F1C2E] bg-[#F7F8F6] hover:bg-[#E9EEF3] border border-[#D5DEE7] rounded-lg cursor-pointer transition-colors"
                title="Kamerayı Sıfırla"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
