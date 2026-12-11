import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ShieldAlert } from 'lucide-react';
import {
  createStudioScene,
  createClinicalStageFloor,
  createCompositeNodeGroup,
  createNodeLabelSprite,
  scheduleAfterDraw
} from './threeUtils';
import {
  ExperimentalHud,
  NarrationStep,
  SharedSceneSettings
} from './ExperimentalHud';
import { useLanguage } from '../../i18n/LanguageContext';

type AutonomicMode = 'balanced' | 'panic' | 'breathing46' | 'vagalCold';

const AUTONOMIC_MODES: Record<
  AutonomicMode,
  { label: string; symp: number; vagal: number; breathHz: number; bpm: number; note: string }
> = {
  balanced: {
    label: 'Dengeli Otonom Tonus',
    symp: 35,
    vagal: 65,
    breathHz: 0.22,
    bpm: 72,
    note: 'Vagus siniri kalp üzerindeki parasempatik frenini korur; Kalp Hızı Değişkenliği (HRV) esnektir.'
  },
  panic: {
    label: 'Panik Atak Kaskadı',
    symp: 95,
    vagal: 18,
    breathHz: 0.55,
    bpm: 132,
    note: 'Sempatik T1–L2 zinciri noradrenalin boşaltır; hızlı yüzeyel solunum (hiperventilasyon) CO₂ düşüşüyle baş dönmesi yapar.'
  },
  breathing46: {
    label: '4–6 Nefes Egzersizi',
    symp: 22,
    vagal: 90,
    breathHz: 0.1,
    bpm: 62,
    note: '4 saniye nefes alıp 6 saniye yavaşça vermek vagal freni her nefes verişte yeniden aktive eder.'
  },
  vagalCold: {
    label: 'Dalma Refleksi (Soğuk Su)',
    symp: 18,
    vagal: 96,
    breathHz: 0.14,
    bpm: 56,
    note: 'Trigeminal-vagal refleks parasempatik yavaşlama sağlayabilir; ancak kardiyak aritmi veya bradikardi öyküsü olanlarda hekime danışılmadan uygulanmamalıdır.'
  }
};

const NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'balanced',
    title: '1. İki Frenli Kalp: Sempatik & Vagal Denge',
    subtitle: 'Gaz Pedalı (Sempatik) ve Fren (Vagus X)',
    body: 'İstirahat halinde kalbin doğal ritmini yavaşlatan güç Kraniyal X. sinir olan Vagus’tur. Sempatik sistem yalnızca tehlike anında gaz verir.',
    clinicalNote: 'Yüksek Vagal Tonus (HRV), stres sonrası bedenin hızla sakinleşebilme kapasitesinin biyolojik ölçüsüdür.'
  },
  {
    id: 'panic',
    title: '2. Panik Atakta Sempatik Fırtına',
    subtitle: 'Sahte Yangın Alarmı & Taşikardi',
    body: 'Lokus Seruleus tetiklendiğinde kırmızı sempatik zincir kalbi 130+ atıma çıkarır ve diyafram hızlı, sığ nefese geçer.',
    clinicalNote: 'İlk kez göğüs ağrısı, senkop, şiddetli nefes darlığı veya kardiyak risk faktörü varsa önce 112 / acil serviste organik kardiyak nedenler dışlanmalıdır; kardiyak değerlendirmesi normal olan tipik panik atakta sempatik dalga genellikle 10–20 dakikada yatışır.'
  },
  {
    id: 'breathing46',
    title: '3. Diyafram & Uzamış Ekshalasyon Freni',
    subtitle: '4 Saniye Al · 6 Saniye Yavaşça Ver',
    body: 'Nefes verirken göğüs içi basınç değişimi baroreseptörler üzerinden vagal siniri uyarır ve kalp hızını anlık olarak düşürür.',
    clinicalNote: 'Alttaki "Nefes Hızı" ve "Vagal Fren" ayarlarını değiştirerek kalp ve diyaframın kavramsal senkron yavaşlayışını izleyin.'
  },
  {
    id: 'vagalCold',
    title: '4. Polivagal Çerçeve & Somatik Çapa (Kavramsal Model)',
    subtitle: 'Klinikte Kullanılan, Nöroanatomik Temelleri Tartışmalı Model',
    body: 'Tehlike gerilediğinde parasempatik düzenleme solunumun derinleşmesine, kas gevşemesine ve bilişsel esnekliğe eşlik eder (Polivagal terimler klinik metafor olarak sunulmuştur).',
    clinicalNote: 'Uzamış nefes egzersizi veya hekimce sakınca yoksa soğuk su uygulaması vagal düzenlemeyi destekleyebilir; aritmi/bradikardi öyküsünde soğuk dalma refleksinden kaçınılmalıdır.'
  }
];

const EN_AUTONOMIC_MODES: Record<
  AutonomicMode,
  { label: string; symp: number; vagal: number; breathHz: number; bpm: number; note: string }
> = {
  balanced: {
    label: 'Balanced Autonomic Tone',
    symp: 35,
    vagal: 65,
    breathHz: 0.22,
    bpm: 72,
    note: 'The vagus nerve maintains its parasympathetic brake on the heart; Heart Rate Variability (HRV) remains flexible.'
  },
  panic: {
    label: 'Panic Attack Cascade',
    symp: 95,
    vagal: 18,
    breathHz: 0.55,
    bpm: 132,
    note: 'The sympathetic T1–L2 chain discharges norepinephrine; rapid shallow breathing lowers CO₂ and causes dizziness.'
  },
  breathing46: {
    label: '4–6 Breathing Exercise',
    symp: 22,
    vagal: 90,
    breathHz: 0.1,
    bpm: 62,
    note: 'Inhaling for 4 seconds and exhaling slowly for 6 seconds reactivates the vagal brake on each exhalation.'
  },
  vagalCold: {
    label: 'Dive Reflex (Cold Water)',
    symp: 18,
    vagal: 96,
    breathHz: 0.14,
    bpm: 56,
    note: 'The trigeminal–vagal reflex can slow heart rate parasympathetically; avoid in patients with cardiac arrhythmias or bradycardia without physician approval.'
  }
};

const EN_NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'balanced',
    title: '1. Dual-Control Heart: Sympathetic & Vagal Balance',
    subtitle: 'Accelerator (Sympathetic) vs. Brake (Vagus CN X)',
    body: 'At rest, Cranial Nerve X (the vagus) slows intrinsic cardiac pacemaker rhythm, while the sympathetic chain accelerates it under threat.',
    clinicalNote: 'High vagal tone (HRV) reflects physiological resilience to recover rapidly after stress.'
  },
  {
    id: 'panic',
    title: '2. Sympathetic Storm in Panic',
    subtitle: 'False Fire Alarm & Tachycardia',
    body: 'When the locus coeruleus fires, the red sympathetic chain drives heart rate above 130 bpm and breathing becomes rapid and shallow.',
    clinicalNote: 'First-time chest pain, syncope, severe dyspnea, or cardiac risk warrants urgent emergency medical evaluation to rule out cardiac causes; typical panic surges settle within 10–20 minutes.'
  },
  {
    id: 'breathing46',
    title: '3. Diaphragm & Prolonged Exhalation Brake',
    subtitle: '4-Second Inhale · 6-Second Slow Exhale',
    body: 'Intrathoracic pressure shifts during slow exhalation stimulate baroreceptors and vagal efferents to lower heart rate.',
    clinicalNote: 'Adjust the "Simulated Sympathetic" and "Simulated Vagal Brake" sliders below to observe synchronized slowing.'
  },
  {
    id: 'vagalCold',
    title: '4. Polyvagal Framing & Somatic Anchors (Conceptual Model)',
    subtitle: 'Clinically Used Model with Debated Neuroanatomy',
    body: 'As perceived threat subsides, parasympathetic regulation accompanies deeper breathing, muscle relaxation, and cognitive flexibility (polyvagal terms presented as clinical metaphor).',
    clinicalNote: 'Slow paced breathing or medically cleared cold-water facial immersion can support vagal regulation; avoid dive reflex in arrhythmia or bradycardia.'
  }
];

const _camGoal = new THREE.Vector3(0, 3.8, 13.0);
const _targetGoal = new THREE.Vector3(0, 0.8, 0);

export const AutonomicVagal3DScene: React.FC = () => {
  const { isEn } = useLanguage();
  const autonomicModes = isEn ? EN_AUTONOMIC_MODES : AUTONOMIC_MODES;
  const narrationSteps = isEn ? EN_NARRATION_STEPS : NARRATION_STEPS;

  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  const [mode, setMode] = useState<AutonomicMode>('balanced');
  const [sympDrive, setSympDrive] = useState<number>(35);
  const [vagalBrake, setVagalBrake] = useState<number>(65);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [autoTour, setAutoTour] = useState(false);
  const [settings, setSettings] = useState<SharedSceneSettings>({
    showLabels: true,
    autoRotate: false,
    simSpeed: 1.0,
    isPaused: false
  });

  const liveBpm = Math.round(52 + sympDrive * 0.88 - vagalBrake * 0.25);

  const stateRef = useRef({
    mode,
    sympDrive,
    vagalBrake,
    settings,
    cameraFly: false
  });

  useEffect(() => {
    stateRef.current.mode = mode;
    stateRef.current.sympDrive = sympDrive;
    stateRef.current.vagalBrake = vagalBrake;
    stateRef.current.settings = settings;
  }, [mode, sympDrive, vagalBrake, settings]);

  const handleSelectStep = (idx: number) => {
    setActiveStepIndex(idx);
    const stepId = NARRATION_STEPS[idx].id as AutonomicMode;
    const m = AUTONOMIC_MODES[stepId];
    setMode(stepId);
    setSympDrive(m.symp);
    setVagalBrake(m.vagal);
    if (idx === 1) {
      _camGoal.set(-4.5, 3.6, 10.5);
      _targetGoal.set(-1.2, 1.0, 0);
    } else if (idx === 2) {
      _camGoal.set(4.5, 3.2, 10.5);
      _targetGoal.set(0.8, 0.2, 0);
    } else {
      _camGoal.set(0, 3.8, 13.0);
      _targetGoal.set(0, 0.8, 0);
    }
    stateRef.current.cameraFly = true;
  };

  const autoTourStateRef = useRef({ activeStepIndex, handleSelectStep });
  autoTourStateRef.current = { activeStepIndex, handleSelectStep };

  useEffect(() => {
    if (!autoTour) return;
    const id = window.setInterval(() => {
      const { activeStepIndex: currIdx, handleSelectStep: selectStep } = autoTourStateRef.current;
      selectStep((currIdx + 1) % NARRATION_STEPS.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [autoTour]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let studio: ReturnType<typeof createStudioScene>;
    try {
      studio = createStudioScene(container, {
        backgroundColor: 0xf0f3f7,
        fogDensity: 0.013,
        fov: 42,
        cameraPosition: [0, 3.8, 13.0],
        minDistance: 5,
        maxDistance: 26
      });
    } catch {
      setWebglError(true);
      return;
    }

    const { scene, camera, renderer, controls, isSoftwareGl, dispose } = studio;
    controls.target.set(0, 0.8, 0);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    const onControlStart = () => {
      stateRef.current.cameraFly = false;
    };
    controls.addEventListener('start', onControlStart);

    const floor = createClinicalStageFloor(13);
    floor.position.y = -2.0;
    scene.add(floor);

    const labels: THREE.Sprite[] = [];

    // 1. Brainstem Autonomic Hub (Top)
    const brainstem = createCompositeNodeGroup({
      colorHex: 0x1b2a41,
      ringColorHex: 0x8ea2b8,
      radius: 0.56,
      isHub: true
    });
    brainstem.group.position.set(0, 3.7, 0);
    scene.add(brainstem.group);
    const bsLbl = createNodeLabelSprite(
      isEn ? 'Brainstem & Locus Coeruleus' : 'Beyin Sapı & Lokus Seruleus',
      isEn ? 'Autonomic Center' : 'Otonom Merkez',
      renderer,
      { scale: 0.0115 }
    );
    bsLbl.position.set(0, 0.95, 0);
    brainstem.group.add(bsLbl);
    labels.push(bsLbl);

    // 2. Sculpted Multi-Part Cardiac Assembly (Center)
    const heartGroup = new THREE.Group();
    heartGroup.position.set(0, 1.0, 0);
    scene.add(heartGroup);

    const heartCore = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.82, 2),
      new THREE.MeshPhysicalMaterial({ color: 0x8c2d29, roughness: 0.32, metalness: 0.1, clearcoat: 0.55 })
    );
    heartCore.scale.set(0.95, 1.15, 0.85);
    heartCore.castShadow = true;
    const aortaRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.12, 12, 32, Math.PI * 1.2),
      new THREE.MeshStandardMaterial({ color: 0xa33a35, roughness: 0.38, metalness: 0.15 })
    );
    aortaRing.position.set(0.1, 0.72, 0);
    const hrvHalo = new THREE.Mesh(
      new THREE.TorusGeometry(1.45, 0.045, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0x1b2a41, roughness: 0.25, metalness: 0.7 })
    );
    hrvHalo.rotation.x = Math.PI / 2;
    heartGroup.add(heartCore, aortaRing, hrvHalo);

    const heartLbl = createNodeLabelSprite(
      isEn ? 'Heart & HRV Ring' : 'Kalp & HRV Halkası',
      isEn ? 'Pulse Response' : 'Nabız Yanıtı',
      renderer,
      { scale: 0.0115 }
    );
    heartLbl.position.set(1.65, 0.2, 0);
    heartGroup.add(heartLbl);
    labels.push(heartLbl);

    // 3. Expanding / Contracting Diaphragm Dome (Lower)
    const diaphGroup = new THREE.Group();
    diaphGroup.position.set(0, -1.05, 0);
    scene.add(diaphGroup);

    const diaphDome = new THREE.Mesh(
      new THREE.SphereGeometry(2.1, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.42),
      new THREE.MeshPhysicalMaterial({
        color: 0x385878,
        roughness: 0.35,
        metalness: 0.08,
        transparent: true,
        opacity: 0.75
      })
    );
    diaphDome.position.y = -0.3;
    const diaphRim = new THREE.Mesh(
      new THREE.TorusGeometry(2.05, 0.06, 12, 48),
      new THREE.MeshStandardMaterial({ color: 0x1b2a41, roughness: 0.28, metalness: 0.65 })
    );
    diaphRim.rotation.x = Math.PI / 2;
    diaphGroup.add(diaphDome, diaphRim);

    const diaphLbl = createNodeLabelSprite(
      isEn ? 'Diaphragm Breathing' : 'Diyafram Solunumu',
      isEn ? 'Baroreceptor Pump' : 'Baroreseptör Pompası',
      renderer,
      { scale: 0.0115 }
    );
    diaphLbl.position.set(0, 0.55, 1.9);
    diaphGroup.add(diaphLbl);
    labels.push(diaphLbl);

    // 4. Left Sympathetic Chain & Right Vagus Nerve Tracts
    const sympCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.4, 3.6, 0),
      new THREE.Vector3(-3.2, 2.5, 0.3),
      new THREE.Vector3(-3.0, 1.1, 0.2),
      new THREE.Vector3(-0.85, 1.0, 0)
    ]);
    const vagalCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.4, 3.6, 0),
      new THREE.Vector3(3.2, 2.4, 0.3),
      new THREE.Vector3(3.0, 0.9, 0.2),
      new THREE.Vector3(0.85, 1.0, 0)
    ]);

    const sympMat = new THREE.MeshStandardMaterial({ color: 0x9b2c2c, roughness: 0.3, metalness: 0.35 });
    const vagalMat = new THREE.MeshStandardMaterial({ color: 0x1b2a41, roughness: 0.3, metalness: 0.4 });
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(sympCurve, 32, 0.075, 10, false), sympMat));
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(vagalCurve, 32, 0.075, 10, false), vagalMat));

    const sympLbl = createNodeLabelSprite(
      isEn ? 'Sympathetic Chain' : 'Sempatik Zincir',
      isEn ? 'Norepinephrine · Gas' : 'Noradrenalin · Gaz',
      renderer,
      {
        scale: 0.011,
        border: '#C53030',
        textColor: '#822727'
      }
    );
    sympLbl.position.set(-3.7, 2.2, 0.3);
    const vagLbl = createNodeLabelSprite(
      isEn ? 'Vagus Nerve (CN X)' : 'Vagus Siniri (X)',
      isEn ? 'Acetylcholine · Brake' : 'Asetilkolin · Fren',
      renderer,
      { scale: 0.011 }
    );
    vagLbl.position.set(3.7, 2.2, 0.3);
    labels.push(sympLbl, vagLbl);
    scene.add(sympLbl, vagLbl);

    // Impulse beads along sympathetic & vagal nerves
    const beadGeo = new THREE.SphereGeometry(0.14, 12, 12);
    const sympBeads = [0, 0.33, 0.66].map((off) => {
      const m = new THREE.Mesh(beadGeo, new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.2 }));
      scene.add(m);
      return { mesh: m, off };
    });
    const vagalBeads = [0, 0.33, 0.66].map((off) => {
      const m = new THREE.Mesh(beadGeo, new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.2 }));
      scene.add(m);
      return { mesh: m, off };
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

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

      if (!st.settings.isPaused) {
        simTime += dt * st.settings.simSpeed;
      }

      controls.autoRotate = !isSoftwareGl && st.settings.autoRotate;
      if (st.cameraFly) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _camGoal.x, 5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _camGoal.y, 5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _camGoal.z, 5, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetGoal.x, 5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetGoal.y, 5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetGoal.z, 5, dt);
        if (camera.position.distanceTo(_camGoal) < 0.08) {
          st.cameraFly = false;
        }
      }
      controls.update();

      labels.forEach((l) => {
        l.visible = st.settings.showLabels;
      });

      // Live heart pulse frequency based on symp vs vagal sliders
      const bpm = Math.max(50, Math.min(150, 52 + st.sympDrive * 0.88 - st.vagalBrake * 0.25));
      const beatOmega = (bpm / 60) * Math.PI * 2;
      const beat = 1 + Math.pow(Math.max(0, Math.sin(simTime * beatOmega * 0.5)), 4) * (0.08 + (st.sympDrive / 100) * 0.14);
      heartGroup.scale.setScalar(beat);
      hrvHalo.rotation.z += dt * (0.3 + (st.vagalBrake / 100) * 0.8);

      // Diaphragm breathing expansion
      const breathSpeed = AUTONOMIC_MODES[st.mode].breathHz * Math.PI * 2 * (0.7 + (st.sympDrive / 100) * 0.6);
      const breathAmp = 0.08 + (st.vagalBrake / 100) * 0.16;
      const bWave = Math.sin(simTime * breathSpeed);
      diaphGroup.position.y = -1.05 - bWave * breathAmp;
      diaphGroup.scale.set(1 + bWave * 0.07, 1, 1 + bWave * 0.07);

      // Signal beads
      const sympSpeed = 0.25 + (st.sympDrive / 100) * 1.1;
      const vagalSpeed = 0.2 + (st.vagalBrake / 100) * 0.95;
      sympBeads.forEach((b) => {
        sympCurve.getPointAt((simTime * sympSpeed + b.off) % 1, b.mesh.position);
        b.mesh.scale.setScalar(0.45 + (st.sympDrive / 100) * 0.75);
      });
      vagalBeads.forEach((b) => {
        vagalCurve.getPointAt((simTime * vagalSpeed + b.off) % 1, b.mesh.position);
        b.mesh.scale.setScalar(0.45 + (st.vagalBrake / 100) * 0.75);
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
      controls.removeEventListener('start', onControlStart);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      dispose();
    };
  }, [isEn]);

  return webglError ? (
    <div className="p-8 bg-white border border-[#D5DEE7] rounded-2xl text-center space-y-2">
      <ShieldAlert className="w-8 h-8 text-[#1B2A41] mx-auto" />
      <p className="text-sm text-[#4E616E]">
        {isEn
          ? '3D Autonomic Nervous System scene could not be initialized (WebGL support required).'
          : '3D Otonom Sinir Sistemi sahnesi başlatılamadı (WebGL desteği gerekiyor).'}
      </p>
    </div>
  ) : (
    <div className="relative w-full h-[600px] sm:h-[660px] rounded-2xl border border-[#D5DEE7] bg-[#F0F3F7] overflow-hidden select-none">
      <div ref={mountRef} className="w-full h-full" />

      <ExperimentalHud
        steps={narrationSteps}
        activeStepIndex={activeStepIndex}
        onSelectStep={handleSelectStep}
        autoTour={autoTour}
        onToggleAutoTour={() => setAutoTour((v) => !v)}
        selectedInspection={{
          eyebrow: isEn
            ? `Simulated HR: ~${liveBpm} bpm · Sympathetic ${sympDrive}% / Vagal ${vagalBrake}% (Conceptual)`
            : `Simüle Nabız: ~${liveBpm} atım/dk · Sempatik %${sympDrive} / Vagal %${vagalBrake} (Kavramsal)`,
          title: autonomicModes[mode].label,
          description: autonomicModes[mode].note,
          highlightNote: narrationSteps[activeStepIndex].clinicalNote
        }}
        settings={settings}
        onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
        onResetCamera={() => {
          setMode('balanced');
          setSympDrive(35);
          setVagalBrake(65);
          _camGoal.set(0, 3.8, 13.0);
          _targetGoal.set(0, 0.8, 0);
          stateRef.current.cameraFly = true;
        }}
        parameterControls={
          <>
            <div className="flex items-center gap-1 bg-[#F7F8F6] p-1 rounded-lg border border-[#D5DEE7] overflow-x-auto max-w-full">
              {(Object.keys(autonomicModes) as AutonomicMode[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setMode(key);
                    setSympDrive(autonomicModes[key].symp);
                    setVagalBrake(autonomicModes[key].vagal);
                  }}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                    mode === key
                      ? 'bg-[#1B2A41] text-white'
                      : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  {autonomicModes[key].label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn ? `Simulated Sympathetic (${sympDrive}%)` : `Simüle Sempatik (%${sympDrive})`}
                </span>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={sympDrive}
                  onChange={(e) => setSympDrive(Number(e.target.value))}
                  className="w-20 accent-[#8C2D29] cursor-pointer"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn ? `Simulated Vagal Brake (${vagalBrake}%)` : `Simüle Vagal Fren (%${vagalBrake})`}
                </span>
                <input
                  type="range"
                  min={10}
                  max={100}
                  value={vagalBrake}
                  onChange={(e) => setVagalBrake(Number(e.target.value))}
                  className="w-20 accent-[#1B2A41] cursor-pointer"
                />
              </div>
            </div>
          </>
        }
      />
    </div>
  );
};
