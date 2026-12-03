import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export interface StudioSceneContext {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  controls: OrbitControls;
  isSoftwareGl: boolean;
  dispose: () => void;
}

export function createStudioScene(
  container: HTMLElement,
  options?: {
    backgroundColor?: number;
    fogDensity?: number;
    fov?: number;
    cameraPosition?: [number, number, number];
    minDistance?: number;
    maxDistance?: number;
    autoRotate?: boolean;
  }
): StudioSceneContext {
  const isSoftwareGl = detectSoftwareWebGL();
  const bgHex = options?.backgroundColor ?? 0xf0f3f7;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(bgHex);
  scene.fog = new THREE.FogExp2(bgHex, options?.fogDensity ?? 0.016);

  const width = Math.max(container.clientWidth, 320);
  const height = Math.max(container.clientHeight, 320);

  const camera = new THREE.PerspectiveCamera(
    options?.fov ?? 44,
    width / height,
    0.1,
    180
  );
  const [cx, cy, cz] = options?.cameraPosition ?? [0, 5.5, 16];
  camera.position.set(cx, cy, cz);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
    alpha: false
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.outline = 'none';

  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  // Studio environment reflections (RoomEnvironment via PMREM)
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
  scene.environment = envTarget.texture;
  roomEnv.dispose();
  pmremGenerator.dispose();

  // Balanced warm/cool 3-point studio lighting rig
  const hemiLight = new THREE.HemisphereLight(0xdce6f2, 0xbecad6, 0.95);
  hemiLight.position.set(0, 20, 0);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff5e8, 1.45);
  keyLight.position.set(10, 16, 12);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 48;
    const d = 14;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xb7cbe2, 0.72);
  rimLight.position.set(-12, 8, -12);
  scene.add(rimLight);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !isSoftwareGl;
  controls.dampingFactor = 0.06;
  controls.rotateSpeed = 0.72;
  controls.zoomSpeed = 0.85;
  controls.panSpeed = 0.75;
  controls.minDistance = options?.minDistance ?? 5;
  controls.maxDistance = options?.maxDistance ?? 38;
  controls.maxPolarAngle = Math.PI * 0.88;
  controls.autoRotate = !isSoftwareGl && Boolean(options?.autoRotate);
  controls.autoRotateSpeed = 0.45;

  const dispose = () => {
    controls.dispose();
    envTarget.dispose();
    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh || (obj as THREE.Points).isPoints || (obj as THREE.Line).isLine) {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        if (Array.isArray(mesh.material)) {
          mesh.material.forEach((m) => disposeMaterial(m));
        } else if (mesh.material) {
          disposeMaterial(mesh.material);
        }
      } else if ((obj as THREE.Sprite).isSprite) {
        const sprite = obj as THREE.Sprite;
        disposeMaterial(sprite.material);
      }
    });
    renderer.dispose();
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }
  };

  return {
    scene,
    camera,
    renderer,
    controls,
    isSoftwareGl,
    dispose
  };
}

function disposeMaterial(mat: THREE.Material) {
  const anyMat = mat as unknown as Record<string, unknown>;
  for (const key of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'alphaMap']) {
    const tex = anyMat[key];
    if (tex && typeof (tex as THREE.Texture).dispose === 'function') {
      (tex as THREE.Texture).dispose();
    }
  }
  mat.dispose();
}

/**
 * Software-WebGL safe pacing helper: waits for GPU fence before scheduling next frame
 */
export function scheduleAfterDraw(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  registerTimer: (id: number) => void
): void {
  try {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (gl && typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          registerTimer(window.setTimeout(poll, 5));
        } else {
          if (sync) gl.deleteSync(sync);
          registerTimer(window.setTimeout(cb, 80));
        }
      };
      registerTimer(window.setTimeout(poll, 5));
      return;
    }
  } catch {
    // fallback below
  }
  registerTimer(window.setTimeout(cb, 80));
}

/**
 * Create a high-DPI CanvasTexture floating pill/card label sprite with crisp typography
 */
export function createNodeLabelSprite(
  title: string,
  subtitle: string | undefined,
  renderer: THREE.WebGLRenderer,
  options?: {
    bg?: string;
    border?: string;
    textColor?: string;
    subColor?: string;
    scale?: number;
  }
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d')!;
  const dpr = 2;
  const paddingX = 20;
  const paddingY = 12;

  ctx.font = '600 22px Manrope, -apple-system, BlinkMacSystemFont, sans-serif';
  const titleW = ctx.measureText(title).width;
  ctx.font = '500 15px Manrope, -apple-system, BlinkMacSystemFont, sans-serif';
  const subW = subtitle ? ctx.measureText(subtitle).width : 0;

  const boxW = Math.max(110, Math.ceil(Math.max(titleW, subW) + paddingX * 2));
  const boxH = subtitle ? 64 : 44;

  canvas.width = boxW * dpr;
  canvas.height = boxH * dpr;
  ctx.scale(dpr, dpr);

  // Draw rounded editorial plate
  const r = 10;
  ctx.beginPath();
  ctx.moveTo(r, 0);
  ctx.lineTo(boxW - r, 0);
  ctx.quadraticCurveTo(boxW, 0, boxW, r);
  ctx.lineTo(boxW, boxH - r);
  ctx.quadraticCurveTo(boxW, boxH, boxW - r, boxH);
  ctx.lineTo(r, boxH);
  ctx.quadraticCurveTo(0, boxH, 0, boxH - r);
  ctx.lineTo(0, r);
  ctx.quadraticCurveTo(0, 0, r, 0);
  ctx.closePath();

  ctx.fillStyle = options?.bg ?? 'rgba(255, 255, 255, 0.94)';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = options?.border ?? '#AAB7C4';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = options?.textColor ?? '#0F1C2E';
  ctx.font = '600 22px Manrope, -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText(title, boxW / 2, subtitle ? 22 : boxH / 2);

  if (subtitle) {
    ctx.fillStyle = options?.subColor ?? '#4E616E';
    ctx.font = '500 14px Manrope, -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText(subtitle, boxW / 2, 46);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  texture.needsUpdate = true;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthWrite: false,
    sizeAttenuation: true
  });

  const sprite = new THREE.Sprite(material);
  const baseScale = options?.scale ?? 0.0145;
  sprite.scale.set(boxW * baseScale, boxH * baseScale, 1);
  return sprite;
}

/**
 * Create a clean architectural radial grid floor with coplanar polygonOffset safety
 */
export function createClinicalStageFloor(radius = 16): THREE.Group {
  const group = new THREE.Group();

  const discGeo = new THREE.CircleGeometry(radius, 64);
  discGeo.rotateX(-Math.PI / 2);
  const discMat = new THREE.MeshStandardMaterial({
    color: 0xe6ecf2,
    roughness: 0.92,
    metalness: 0.02
  });
  const disc = new THREE.Mesh(discGeo, discMat);
  disc.position.y = -0.02;
  disc.receiveShadow = true;
  group.add(disc);

  // Subtle concentric rings (coplanar offset)
  const ringRadii = [3.5, 7, 10.5, 14];
  ringRadii.forEach((r) => {
    const ringGeo = new THREE.RingGeometry(r - 0.02, r + 0.02, 72);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xc4d0dc,
      transparent: true,
      opacity: 0.65,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.position.y = 0;
    group.add(ring);
  });

  // Radial axis hairlines
  const axesMat = new THREE.LineBasicMaterial({
    color: 0xc9d4e0,
    transparent: true,
    opacity: 0.5
  });
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 6;
    const pts = [
      new THREE.Vector3(Math.cos(angle) * radius, 0.005, Math.sin(angle) * radius),
      new THREE.Vector3(-Math.cos(angle) * radius, 0.005, -Math.sin(angle) * radius)
    ];
    const geo = new THREE.BufferGeometry().setFromPoints(pts);
    group.add(new THREE.Line(geo, axesMat));
  }

  return group;
}

/**
 * Create a 4-part composite PBR molecular/clinical node (core + equatorial ring + upper/lower caps)
 */
export function createCompositeNodeGroup(params: {
  colorHex: number;
  ringColorHex?: number;
  radius?: number;
  isHub?: boolean;
}): {
  group: THREE.Group;
  coreMesh: THREE.Mesh;
  ringMesh: THREE.Mesh;
  hitProxy: THREE.Mesh;
} {
  const r = params.radius ?? 0.42;
  const group = new THREE.Group();

  // 1. Primary silhouette: faceted icosahedral core
  const coreGeo = params.isHub
    ? new THREE.OctahedronGeometry(r, 1)
    : new THREE.IcosahedronGeometry(r, 1);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: params.colorHex,
    roughness: 0.28,
    metalness: 0.12,
    clearcoat: 0.65,
    clearcoatRoughness: 0.2
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.castShadow = true;
  coreMesh.receiveShadow = true;
  group.add(coreMesh);

  // 2. Secondary silhouette: brushed metallic orbital collar
  const ringGeo = new THREE.TorusGeometry(r * 1.38, r * 0.08, 12, 42);
  ringGeo.rotateX(Math.PI / 2.6);
  const ringMat = new THREE.MeshStandardMaterial({
    color: params.ringColorHex ?? 0x9aa9b8,
    roughness: 0.22,
    metalness: 0.82
  });
  const ringMesh = new THREE.Mesh(ringGeo, ringMat);
  group.add(ringMesh);

  // 3. Accent detail: polar cap pins
  const capGeo = new THREE.CylinderGeometry(r * 0.22, r * 0.28, r * 0.22, 16);
  const capMat = new THREE.MeshStandardMaterial({
    color: 0x0f1c2e,
    roughness: 0.48,
    metalness: 0.6
  });
  const topCap = new THREE.Mesh(capGeo, capMat);
  topCap.position.y = r * 0.94;
  group.add(topCap);

  const botCap = new THREE.Mesh(capGeo, capMat);
  botCap.position.y = -r * 0.94;
  group.add(botCap);

  // 4. Simplified invisible collision proxy for clean raycasting (Layer 1)
  const hitGeo = new THREE.SphereGeometry(r * 1.55, 12, 12);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  const hitProxy = new THREE.Mesh(hitGeo, hitMat);
  hitProxy.layers.set(1);
  group.add(hitProxy);

  return { group, coreMesh, ringMesh, hitProxy };
}
