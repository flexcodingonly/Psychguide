import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ShieldAlert } from 'lucide-react';
import {
  createStudioScene,
  createClinicalStageFloor,
  createNodeLabelSprite,
  scheduleAfterDraw
} from './threeUtils';
import {
  ExperimentalHud,
  NarrationStep,
  SharedSceneSettings
} from './ExperimentalHud';
import { useLanguage } from '../../i18n/LanguageContext';

type SleepProfile = 'healthy' | 'depression' | 'insomnia' | 'blueLight';

const PROFILE_META: Record<
  SleepProfile,
  { label: string; remLatency: string; deepSleepRatio: string; note: string }
> = {
  healthy: {
    label: 'Sağlıklı Uyku (90 dk Döngü)',
    remLatency: '85–95 dk',
    deepSleepRatio: '%20–25 N3',
    note: 'İlk yarıda N3 derin yavaş dalga uykusu baskınken, sabaha karşı REM süresi uzar.'
  },
  depression: {
    label: 'Depresyon (Erken REM)',
    remLatency: '35–50 dk (Kısalmış)',
    deepSleepRatio: '%8–12 N3 (Azalmış)',
    note: 'Majör depresyonda N3 derin uyku azalır, REM uykusu gecenin erken saatine kayar ve yoğunlaşır.'
  },
  insomnia: {
    label: 'İnsomni (Hiperarousal)',
    remLatency: '115+ dk',
    deepSleepRatio: '%6–10 N3',
    note: 'Yüksek kortizol ve beta dalgası nedeniyle N1-Uyanıklık sıçramaları artar, uyku bütünlüğü bozulur.'
  },
  blueLight: {
    label: 'Mavi Işık / Melatonin Baskısı',
    remLatency: '110 dk (Gecikmiş Faz)',
    deepSleepRatio: '%14 N3',
    note: 'Ekran ışığı SCN üzerinden melatonin pikini 2-3 saat öteleyerek sirkadiyen faz kaymasına yol açar.'
  }
};

const NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'scn',
    title: '1. Sirkadiyen Saat (SCN) & Melatonin',
    subtitle: '21:30 – 23:00 Karanlık Başlangıcı',
    body: 'Gözden gelen ışık sinyali azaldığında Suprakiazmatik Çekirdek (SCN), epifiz bezinden melatonin salınımını başlatır.',
    clinicalNote: 'Akşam mavi ışık maruziyeti veya geç kafein alımı bu melatonin kemerini bastırarak uykuya dalışı geciktirir.'
  },
  {
    id: 'n3',
    title: '2. N3 Derin Yavaş Dalga Uykusu',
    subtitle: '00:00 – 03:00 Fiziksel Onarım & Glimfatik Temizlik',
    body: 'Yüksek genlikli, yavaş Delta (0.5–4 Hz) dalgalarının hakim olduğu evrede metabolik artıklar temizlenir ve büyüme hormonu artar.',
    clinicalNote: 'Benzodiazepinler toplam uyku süresini uzatsa da N3 derin uykuyu baskılayabilir.'
  },
  {
    id: 'rem',
    title: '3. REM Uykusu & Duygusal İşleme',
    subtitle: '04:00 – 07:00 Rüyalar & Bellek Konsolidasyonu',
    body: 'Noradrenalin seviyesi en düşüğe inerken amigdala-hipokampus iletişimi günün duygusal yükünü işlemden geçirir.',
    clinicalNote: 'Antidepresanların çoğu REM süresini kısaltarak depresyondaki aşırı REM baskısını dengeler.'
  },
  {
    id: 'disruption',
    title: '4. Patolojide Uyku Mimarisi',
    subtitle: 'Erken REM ve Parçalanmış Döngüler',
    body: 'Depresyonda uyku derinleşemeden erken REM başlar; insomnide ise kortikal uyarılmışlık uykuyu böler.',
    clinicalNote: 'İnsomnide birinci basamak uzun dönem tedavi İnsomni İçin BDT (BDT-İ) ve klinik duruma (bipolar/nöbet/apne riski) uyarlanan uyku kısıtlama protokolüdür.'
  }
];

const EN_PROFILE_META: Record<
  SleepProfile,
  { label: string; remLatency: string; deepSleepRatio: string; note: string }
> = {
  healthy: {
    label: 'Healthy Sleep (90-min Cycle)',
    remLatency: '85–95 min',
    deepSleepRatio: '20–25% N3',
    note: 'Deep slow-wave N3 sleep dominates the first half of the night, while REM duration lengthens toward morning.'
  },
  depression: {
    label: 'Depression (Early REM)',
    remLatency: '35–50 min (Shortened)',
    deepSleepRatio: '8–12% N3 (Reduced)',
    note: 'In major depression, deep N3 sleep decreases while REM onset shifts earlier and becomes more dense.'
  },
  insomnia: {
    label: 'Insomnia (Hyperarousal)',
    remLatency: '115+ min',
    deepSleepRatio: '6–10% N3',
    note: 'Elevated cortisol and beta activity increase N1-to-wake transitions and fragment overall sleep continuity.'
  },
  blueLight: {
    label: 'Blue Light / Melatonin Suppression',
    remLatency: '110 min (Delayed Phase)',
    deepSleepRatio: '14% N3',
    note: 'Evening screen exposure delays the melatonin peak by 2–3 hours via the SCN, shifting circadian phase.'
  }
};

const EN_NARRATION_STEPS: NarrationStep[] = [
  {
    id: 'scn',
    title: '1. Circadian Clock (SCN) & Melatonin',
    subtitle: '21:30 – 23:00 Darkness Onset',
    body: 'As retinal light input drops, the Suprachiasmatic Nucleus (SCN) initiates pineal melatonin secretion.',
    clinicalNote: 'Evening blue-light exposure or late caffeine blunts this melatonin arch and delays sleep onset.'
  },
  {
    id: 'n3',
    title: '2. N3 Deep Slow-Wave Sleep',
    subtitle: '00:00 – 03:00 Physical Repair & Glymphatic Clearance',
    body: 'Dominated by high-amplitude slow Delta (0.5–4 Hz) waves, metabolic waste is cleared and growth hormone surges.',
    clinicalNote: 'Although benzodiazepines increase total sleep time, they can suppress restorative N3 slow-wave sleep.'
  },
  {
    id: 'rem',
    title: '3. REM Sleep & Emotional Processing',
    subtitle: '04:00 – 07:00 Dreaming & Memory Consolidation',
    body: 'While norepinephrine reaches its nadir, amygdala–hippocampal dialogue processes daily emotional load.',
    clinicalNote: 'Most antidepressants shorten REM duration, balancing the excessive REM pressure seen in depression.'
  },
  {
    id: 'disruption',
    title: '4. Disrupted Sleep Architecture',
    subtitle: 'Early REM & Fragmented Cycles',
    body: 'Depression brings premature REM before deep sleep settles; insomnia fragments sleep with cortical hyperarousal.',
    clinicalNote: 'First-line long-term care for chronic insomnia is CBT for Insomnia (CBT-I), with sleep restriction adapted to clinical risk (bipolarity/seizure/apnea).'
  }
];

const _camGoal = new THREE.Vector3(0, 5.2, 13.5);
const _targetGoal = new THREE.Vector3(0, 1.4, 0);

export const SleepCircadian3DScene: React.FC = () => {
  const { isEn } = useLanguage();
  const profileMeta = isEn ? EN_PROFILE_META : PROFILE_META;
  const narrationSteps = isEn ? EN_NARRATION_STEPS : NARRATION_STEPS;

  const mountRef = useRef<HTMLDivElement>(null);
  const [webglError, setWebglError] = useState(false);

  const [profile, setProfile] = useState<SleepProfile>('healthy');
  const [nightHour, setNightHour] = useState<number>(2.5); // hours past 22:00 (0..10)
  const [lightLoad, setLightLoad] = useState<number>(15);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [autoTour, setAutoTour] = useState(false);
  const [settings, setSettings] = useState<SharedSceneSettings>({
    showLabels: true,
    autoRotate: false,
    simSpeed: 1.0,
    isPaused: false
  });

  const stateRef = useRef({
    profile,
    nightHour,
    lightLoad,
    settings,
    cameraFly: false
  });

  useEffect(() => {
    stateRef.current.profile = profile;
    stateRef.current.nightHour = nightHour;
    stateRef.current.lightLoad = lightLoad;
    stateRef.current.settings = settings;
  }, [profile, nightHour, lightLoad, settings]);

  const handleSelectStep = (idx: number) => {
    setActiveStepIndex(idx);
    if (idx === 0) {
      setProfile('healthy');
      setNightHour(0.8);
      _camGoal.set(-4.8, 4.4, 11.4);
      _targetGoal.set(-1.5, 1.6, 0);
    } else if (idx === 1) {
      setProfile('healthy');
      setNightHour(2.4);
      _camGoal.set(-1.4, 4.8, 11.8);
      _targetGoal.set(-1.0, 1.2, 0);
    } else if (idx === 2) {
      setProfile('healthy');
      setNightHour(7.2);
      _camGoal.set(3.8, 4.8, 11.2);
      _targetGoal.set(2.0, 1.6, 0);
    } else {
      setProfile('depression');
      setNightHour(1.6);
      _camGoal.set(0, 5.2, 12.8);
      _targetGoal.set(0, 1.5, 0);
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
        fogDensity: 0.012,
        fov: 42,
        cameraPosition: [0, 5.2, 13.5],
        minDistance: 6,
        maxDistance: 28
      });
    } catch {
      setWebglError(true);
      return;
    }

    const { scene, camera, renderer, controls, isSoftwareGl, dispose } = studio;
    controls.target.set(0, 1.4, 0);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    const onControlStart = () => {
      stateRef.current.cameraFly = false;
    };
    controls.addEventListener('start', onControlStart);

    const floor = createClinicalStageFloor(14);
    floor.position.y = -0.35;
    scene.add(floor);

    const labels: THREE.Sprite[] = [];

    // 1. Circadian Celestial Arch & Pineal / SCN Core
    const scnGroup = new THREE.Group();
    scnGroup.position.set(0, 3.6, -2.5);
    scene.add(scnGroup);

    const archGeo = new THREE.TorusGeometry(4.2, 0.06, 12, 64, Math.PI);
    const archMat = new THREE.MeshStandardMaterial({ color: 0x9aa9b8, roughness: 0.3, metalness: 0.7 });
    const arch = new THREE.Mesh(archGeo, archMat);
    scnGroup.add(arch);

    const sunMoonOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 20, 20),
      new THREE.MeshStandardMaterial({ color: 0x1b2a41, roughness: 0.25, metalness: 0.35 })
    );
    scnGroup.add(sunMoonOrb);

    const scnLbl = createNodeLabelSprite(
      isEn ? 'SCN Circadian Clock' : 'SCN Sirkadiyen Saat',
      isEn ? 'Melatonin Axis' : 'Melatonin Ekseni',
      renderer,
      { scale: 0.0115 }
    );
    scnLbl.position.set(0, 1.45, 0);
    scnGroup.add(scnLbl);
    labels.push(scnLbl);

    // 2. 3D Hypnogram Architectural Columns (32 x 15-min slices = 8 hours)
    const SLICE_COUNT = 32;
    const sliceGeo = new THREE.BoxGeometry(0.24, 1, 0.9);
    sliceGeo.translate(0, 0.5, 0);
    const sliceMat = new THREE.MeshPhysicalMaterial({
      color: 0x1b2a41,
      roughness: 0.3,
      metalness: 0.14,
      clearcoat: 0.5
    });
    const sliceInstanced = new THREE.InstancedMesh(sliceGeo, sliceMat, SLICE_COUNT);
    sliceInstanced.castShadow = true;
    sliceInstanced.frustumCulled = false;
    scene.add(sliceInstanced);

    // Active Sleep Stage Sweep Cursor
    const cursorRing = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 3.6, 1.12),
      new THREE.MeshBasicMaterial({ color: 0x1b2a41, wireframe: true, transparent: true, opacity: 0.65 })
    );
    cursorRing.position.set(0, 1.5, 0);
    scene.add(cursorRing);

    // 3. Live 3D EEG Oscillating Wave Rings around stage front
    const waveRings: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const rMesh = new THREE.Mesh(
        new THREE.TorusGeometry(1.1 + i * 0.45, 0.045, 10, 48),
        new THREE.MeshStandardMaterial({ color: 0x2c4a6b, roughness: 0.28, metalness: 0.4 })
      );
      rMesh.rotation.x = Math.PI / 2;
      rMesh.position.set(0, 0.25, 2.5);
      scene.add(rMesh);
      waveRings.push(rMesh);
    }
    const eegLbl = createNodeLabelSprite(
      isEn ? 'Live EEG Oscillation' : 'Canlı EEG Salınımı',
      isEn ? 'Delta / Theta / Beta' : 'Delta / Teta / Beta',
      renderer,
      { scale: 0.011 }
    );
    eegLbl.position.set(0, 1.15, 2.5);
    labels.push(eegLbl);
    scene.add(eegLbl);

    const startLbl = createNodeLabelSprite(isEn ? '22:00 Bedtime' : '22:00 Yatış', undefined, renderer, { scale: 0.0105 });
    startLbl.position.set(-4.8, 0.3, 1.1);
    const endLbl = createNodeLabelSprite(isEn ? '06:00 Wake' : '06:00 Uyanış', undefined, renderer, { scale: 0.0105 });
    endLbl.position.set(4.8, 0.3, 1.1);
    labels.push(startLbl, endLbl);
    scene.add(startLbl, endLbl);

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
    const sliceHeights = new Float32Array(SLICE_COUNT);
    const _mat4 = new THREE.Matrix4();
    const _pos = new THREE.Vector3();
    const _quat = new THREE.Quaternion();
    const _scale = new THREE.Vector3(1, 1, 1);
    const _color = new THREE.Color();
    const registerTimer = (id: number) => {
      frameId = id;
    };

    const getStageAtSlice = (i: number, prof: SleepProfile, light: number): { height: number; hex: number } => {
      const progress = i / (SLICE_COUNT - 1);
      const delayShift = (light / 100) * 0.22;
      const t = Math.max(0, progress - (prof === 'blueLight' ? 0.16 + delayShift : delayShift));

      if (t <= 0.02) return { height: 3.1, hex: 0x9b2c2c }; // Awake
      if (prof === 'insomnia' && (i % 7 === 0 || i % 11 === 0)) {
        return { height: 3.0, hex: 0x9b2c2c }; // Micro-awakenings
      }

      const cycle = (t * 4.5) % 1; // 4.5 ultradian cycles
      if (prof === 'depression') {
        if (cycle > 0.32 && cycle < 0.65) return { height: 2.35, hex: 0xb45309 }; // Early heavy REM
        if (cycle < 0.18 && t < 0.4) return { height: 0.75, hex: 0x1b2a41 }; // Reduced N3
        return { height: 1.55, hex: 0x4b627a }; // N2
      }
      if (prof === 'healthy') {
        if (cycle < 0.38 && t < 0.55) return { height: 0.65, hex: 0x1b2a41 }; // Deep N3
        if (cycle > 0.74 || (t > 0.68 && cycle > 0.55)) return { height: 2.35, hex: 0x2b6cb0 }; // REM
        return { height: 1.45, hex: 0x5c7288 }; // N2
      }
      if (cycle < 0.28 && t < 0.55) return { height: 0.85, hex: 0x1b2a41 };
      if (cycle > 0.7) return { height: 2.35, hex: 0x2b6cb0 };
      return { height: 1.6, hex: 0x62778c };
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

      // Celestial sun/moon arc position along nightHour (0..10)
      const angle = Math.PI - (st.nightHour / 10) * Math.PI;
      sunMoonOrb.position.set(Math.cos(angle) * 4.2, Math.sin(angle) * 4.2, 0);
      const orbMat = sunMoonOrb.material as THREE.MeshStandardMaterial;
      orbMat.color.setHex(st.lightLoad > 55 || st.profile === 'blueLight' ? 0xd97706 : 0x1b2a41);

      // Update hypnogram pillars
      for (let i = 0; i < SLICE_COUNT; i++) {
        const info = getStageAtSlice(i, st.profile, st.lightLoad);
        sliceHeights[i] = THREE.MathUtils.damp(sliceHeights[i] || 1.2, info.height, 7, dt);
        const x = -4.65 + (i / (SLICE_COUNT - 1)) * 9.3;
        _pos.set(x, -0.3, 0);
        _scale.set(1, sliceHeights[i], 1);
        _mat4.compose(_pos, _quat, _scale);
        sliceInstanced.setMatrixAt(i, _mat4);
        sliceInstanced.setColorAt(i, _color.setHex(info.hex));
      }
      sliceInstanced.instanceMatrix.needsUpdate = true;
      if (sliceInstanced.instanceColor) sliceInstanced.instanceColor.needsUpdate = true;

      // Active nightHour cursor sweep
      const cursorX = -4.65 + (st.nightHour / 10) * 9.3;
      cursorRing.position.x = THREE.MathUtils.damp(cursorRing.position.x, cursorX, 9, dt);

      // EEG wave ring oscillations (faster in REM/Insomnia, deep slow pulsing in N3)
      const activeIdx = Math.min(SLICE_COUNT - 1, Math.max(0, Math.round((st.nightHour / 10) * (SLICE_COUNT - 1))));
      const curStage = getStageAtSlice(activeIdx, st.profile, st.lightLoad);
      const waveFreq = curStage.height < 1.0 ? 1.5 : curStage.height > 2.0 ? 5.5 : 3.0;
      waveRings.forEach((ring, idx) => {
        ring.position.y = 0.28 + Math.sin(simTime * waveFreq + idx * 1.1) * (curStage.height < 1.0 ? 0.22 : 0.1);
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

  const profInfo = profileMeta[profile];
  const displayHour = Math.floor((22 + nightHour) % 24);
  const displayMin = Math.round((nightHour % 1) * 60)
    .toString()
    .padStart(2, '0');

  return webglError ? (
    <div className="p-8 bg-white border border-[#D5DEE7] rounded-2xl text-center space-y-2">
      <ShieldAlert className="w-8 h-8 text-[#1B2A41] mx-auto" />
      <p className="text-sm text-[#4E616E]">
        {isEn
          ? '3D Sleep Architecture scene could not be initialized (WebGL support required).'
          : '3D Uyku Mimarisi sahnesi başlatılamadı (WebGL desteği gerekiyor).'}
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
            ? `Time ${displayHour.toString().padStart(2, '0')}:${displayMin} · Conceptual REM Latency: ${profInfo.remLatency}`
            : `Saat ${displayHour.toString().padStart(2, '0')}:${displayMin} · Kavramsal REM Latansı: ${profInfo.remLatency}`,
          title: profInfo.label,
          description: isEn
            ? `${profInfo.note} (Sample group mean: ${profInfo.deepSleepRatio}; not a diagnostic PSG threshold.)`
            : `${profInfo.note} (Örnek grup ortalaması: ${profInfo.deepSleepRatio}; tanısal PSG eşiği değildir.)`,
          highlightNote: narrationSteps[activeStepIndex].clinicalNote
        }}
        settings={settings}
        onUpdateSettings={(patch) => setSettings((s) => ({ ...s, ...patch }))}
        onResetCamera={() => {
          setNightHour(2.5);
          setLightLoad(15);
          _camGoal.set(0, 5.2, 13.5);
          _targetGoal.set(0, 1.4, 0);
          stateRef.current.cameraFly = true;
        }}
        parameterControls={
          <>
            <div className="flex items-center gap-1 bg-[#F7F8F6] p-1 rounded-lg border border-[#D5DEE7] overflow-x-auto max-w-full">
              {(Object.keys(profileMeta) as SleepProfile[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setProfile(key)}
                  className={`px-2.5 py-1 text-[11px] font-medium rounded-md whitespace-nowrap transition-colors cursor-pointer ${
                    profile === key
                      ? 'bg-[#1B2A41] text-white'
                      : 'text-[#4E616E] hover:text-[#0F1C2E]'
                  }`}
                >
                  {profileMeta[key].label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn
                    ? `Night Time (${displayHour.toString().padStart(2, '0')}:${displayMin})`
                    : `Gece Saati (${displayHour.toString().padStart(2, '0')}:${displayMin})`}
                </span>
                <input
                  type="range"
                  min={0}
                  max={9.5}
                  step={0.25}
                  value={nightHour}
                  onChange={(e) => setNightHour(Number(e.target.value))}
                  className="w-20 accent-[#1B2A41] cursor-pointer"
                />
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[11px] font-medium text-[#4E616E] whitespace-nowrap">
                  {isEn
                    ? `Screen / Caffeine Load (${lightLoad}%)`
                    : `Ekran / Kafein Yükü (%${lightLoad})`}
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={lightLoad}
                  onChange={(e) => setLightLoad(Number(e.target.value))}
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
