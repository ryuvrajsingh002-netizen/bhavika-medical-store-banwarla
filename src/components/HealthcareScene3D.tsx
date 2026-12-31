import React, { useEffect, useRef, useState } from 'react';
import { Plus } from 'lucide-react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type SceneMode = 'cross' | 'capsules' | 'orbit';

interface HealthcareScene3DProps {
  mode: SceneMode;
  interactive?: boolean;
  className?: string;
}

// Pre-allocated math helpers for zero-GC animation ticks
const _targetRot = new THREE.Euler();

function detectSoftwareGl(): boolean {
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

function createCrossShape(outer: number, arm: number): THREE.Shape {
  const s = new THREE.Shape();
  const half = arm;
  const max = outer;
  s.moveTo(-half, -max);
  s.lineTo(half, -max);
  s.lineTo(half, -half);
  s.lineTo(max, -half);
  s.lineTo(max, half);
  s.lineTo(half, half);
  s.lineTo(half, max);
  s.lineTo(-half, max);
  s.lineTo(-half, half);
  s.lineTo(-max, half);
  s.lineTo(-max, -half);
  s.lineTo(-half, -half);
  s.closePath();
  return s;
}

function buildCompositeMedicalCross(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();

  // 1. Primary sculpted brushed steel / pearl outer cross
  const outerShape = createCrossShape(1.05, 0.34);
  const outerGeo = new THREE.ExtrudeGeometry(outerShape, {
    depth: 0.28,
    bevelEnabled: true,
    bevelSegments: 5,
    steps: 1,
    bevelSize: 0.08,
    bevelThickness: 0.08,
  });
  outerGeo.center();

  const outerMat = new THREE.MeshPhysicalMaterial({
    color: 0xeae4d9,
    metalness: 0.25,
    roughness: 0.26,
    clearcoat: 0.85,
    clearcoatRoughness: 0.14,
  });
  const outerMesh = new THREE.Mesh(outerGeo, outerMat);
  outerMesh.castShadow = !isSoftwareGl;
  outerMesh.receiveShadow = !isSoftwareGl;
  group.add(outerMesh);

  // 2. Recessed deep navy precision inlay rim
  const rimShape = createCrossShape(0.84, 0.23);
  const rimGeo = new THREE.ExtrudeGeometry(rimShape, {
    depth: 0.36,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.03,
    bevelThickness: 0.03,
  });
  rimGeo.center();

  const rimMat = new THREE.MeshStandardMaterial({
    color: 0x071d2c,
    metalness: 0.55,
    roughness: 0.32,
  });
  const rimMesh = new THREE.Mesh(rimGeo, rimMat);
  group.add(rimMesh);

  // 3. Translucent teal optical glass core cross
  const coreShape = createCrossShape(0.68, 0.15);
  const coreGeo = new THREE.ExtrudeGeometry(coreShape, {
    depth: 0.42,
    bevelEnabled: true,
    bevelSegments: 3,
    steps: 1,
    bevelSize: 0.025,
    bevelThickness: 0.025,
  });
  coreGeo.center();

  const coreMat = new THREE.MeshPhysicalMaterial({
    color: 0x6eaaa5,
    metalness: 0.08,
    roughness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.82,
    transparent: true,
    opacity: isSoftwareGl ? 0.68 : 0.96,
    ior: 1.52,
    thickness: 0.65,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  coreMesh.renderOrder = 2;
  group.add(coreMesh);

  // 4. Center metallic emblem ring
  const ringGeo = new THREE.TorusGeometry(0.28, 0.032, 16, 48);
  const steelMat = new THREE.MeshPhysicalMaterial({
    color: 0xdce6eb,
    metalness: 0.92,
    roughness: 0.18,
    clearcoat: 0.6,
  });
  const frontRing = new THREE.Mesh(ringGeo, steelMat);
  frontRing.position.z = 0.25;
  group.add(frontRing);

  const backRing = new THREE.Mesh(ringGeo, steelMat);
  backRing.position.z = -0.25;
  group.add(backRing);

  // 5. Center pearl pin
  const pinGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.56, 24);
  pinGeo.rotateX(Math.PI / 2);
  const pinMat = new THREE.MeshStandardMaterial({
    color: 0x1e6685,
    metalness: 0.35,
    roughness: 0.35,
  });
  group.add(new THREE.Mesh(pinGeo, pinMat));

  // 6. Subtle diagonal halo orbit torus around cross
  const haloGeo = new THREE.TorusGeometry(1.52, 0.018, 12, 72);
  const haloMat = new THREE.MeshStandardMaterial({
    color: 0xaed4d0,
    metalness: 0.88,
    roughness: 0.22,
  });
  const halo = new THREE.Mesh(haloGeo, haloMat);
  halo.rotation.set(Math.PI * 0.32, Math.PI * 0.18, 0);
  group.add(halo);

  return group;
}

function buildCompositeCapsule(isSoftwareGl: boolean, scale = 1, tint = 0x1e6685): THREE.Group {
  const group = new THREE.Group();

  // Bottom cream ceramic cap
  const bodyCylGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.44, 28);
  const bottomCapGeo = new THREE.SphereGeometry(0.28, 28, 18, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  const pearlMat = new THREE.MeshPhysicalMaterial({
    color: 0xf7f5ef,
    metalness: 0.05,
    roughness: 0.28,
    clearcoat: 0.9,
    clearcoatRoughness: 0.12,
  });

  const lowerCyl = new THREE.Mesh(bodyCylGeo, pearlMat);
  lowerCyl.position.y = -0.22;
  group.add(lowerCyl);

  const lowerDome = new THREE.Mesh(bottomCapGeo, pearlMat);
  lowerDome.position.y = -0.44;
  group.add(lowerDome);

  // Upper translucent medical glass shell
  const upperCylGeo = new THREE.CylinderGeometry(0.295, 0.295, 0.44, 28, 1, true);
  const upperCapGeo = new THREE.SphereGeometry(0.295, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2);
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: tint,
    metalness: 0.02,
    roughness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.85,
    transparent: true,
    opacity: isSoftwareGl ? 0.56 : 0.92,
    ior: 1.48,
    thickness: 0.45,
    depthWrite: false,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
  });

  const upperCyl = new THREE.Mesh(upperCylGeo, glassMat);
  upperCyl.position.y = 0.22;
  upperCyl.renderOrder = 3;
  group.add(upperCyl);

  const upperDome = new THREE.Mesh(upperCapGeo, glassMat);
  upperDome.position.y = 0.44;
  upperDome.renderOrder = 3;
  group.add(upperDome);

  // Precision metallic crimp collar
  const collarGeo = new THREE.TorusGeometry(0.298, 0.022, 12, 36);
  collarGeo.rotateX(Math.PI / 2);
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0xdce6eb,
    metalness: 0.92,
    roughness: 0.16,
  });
  group.add(new THREE.Mesh(collarGeo, collarMat));

  // Inner micro-beads (InstancedMesh) visible inside translucent half
  const beadGeo = new THREE.SphereGeometry(0.055, 10, 10);
  const beadMat = new THREE.MeshStandardMaterial({
    color: 0xeae4d9,
    roughness: 0.45,
    metalness: 0.05,
  });
  const beadCount = 24;
  const beads = new THREE.InstancedMesh(beadGeo, beadMat, beadCount);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < beadCount; i++) {
    const angle = i * 2.39996;
    const r = ((i % 4) + 0.5) * 0.042;
    const y = 0.06 + (i / beadCount) * 0.48;
    dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
    const s = 0.8 + ((i * 7) % 5) * 0.08;
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    beads.setMatrixAt(i, dummy.matrix);
  }
  beads.computeBoundingSphere();
  beads.renderOrder = 1;
  group.add(beads);

  group.scale.setScalar(scale);
  return group;
}

function buildOrbitalCluster(isSoftwareGl: boolean): THREE.Group {
  const group = new THREE.Group();

  // Outer dual precision orbital rings
  const ringMatA = new THREE.MeshStandardMaterial({
    color: 0x6eaaa5,
    metalness: 0.78,
    roughness: 0.24,
  });
  const ringMatB = new THREE.MeshStandardMaterial({
    color: 0xeae4d9,
    metalness: 0.85,
    roughness: 0.2,
  });

  const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.015, 12, 84), ringMatA);
  ringA.rotation.set(Math.PI * 0.42, 0.25, 0.15);
  group.add(ringA);

  const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.012, 12, 84), ringMatB);
  ringB.rotation.set(-Math.PI * 0.35, 0.45, -0.2);
  group.add(ringB);

  // Translucent floating diagnostic bubbles
  const sphereGeo = new THREE.SphereGeometry(1, 24, 24);
  const bubbleMat = new THREE.MeshPhysicalMaterial({
    color: 0x8cc2bd,
    metalness: 0.05,
    roughness: 0.06,
    transmission: isSoftwareGl ? 0 : 0.88,
    transparent: true,
    opacity: isSoftwareGl ? 0.3 : 0.85,
    ior: 1.45,
    thickness: 0.4,
    depthWrite: false,
    clearcoat: 1,
  });

  const positions = [
    [-1.7, 0.72, -0.45, 0.16],
    [1.65, -0.68, 0.2, 0.22],
    [1.1, 1.3, -0.8, 0.12],
    [-1.25, -1.1, 0.35, 0.14],
  ];

  positions.forEach(([x, y, z, r]) => {
    const bubble = new THREE.Mesh(sphereGeo, bubbleMat);
    bubble.position.set(x, y, z);
    bubble.scale.setScalar(r);
    bubble.renderOrder = 2;
    group.add(bubble);
  });

  return group;
}

export const HealthcareScene3D: React.FC<HealthcareScene3DProps> = ({
  mode,
  interactive = false,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const modeRef = useRef<SceneMode>(mode);
  const isVisibleRef = useRef(true);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = Math.max(container.clientWidth, 120);
    const height = Math.max(container.clientHeight, 120);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 50);
    camera.position.set(0, 0.15, 5.4);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    // Procedural Studio Environment Map for crisp metal & glass reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Warm/cool 3-point studio lighting rig
    const hemiLight = new THREE.HemisphereLight(0xcfe9f2, 0x1e3547, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dd, 2.4);
    keyLight.position.set(4.5, 5.5, 5);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x6eaaa5, 1.9);
    rimLight.position.set(-4.5, 1.8, -3.5);
    scene.add(rimLight);

    // Root hero assembly
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const crossGroup = buildCompositeMedicalCross(isSoftwareGl);
    rootGroup.add(crossGroup);

    const capsulesGroup = new THREE.Group();
    const cap1 = buildCompositeCapsule(isSoftwareGl, 0.92, 0x1e6685);
    cap1.position.set(-0.78, 0.22, 0.22);
    cap1.rotation.set(0.32, 0.2, 0.58);
    capsulesGroup.add(cap1);

    const cap2 = buildCompositeCapsule(isSoftwareGl, 0.78, 0x6eaaa5);
    cap2.position.set(0.82, -0.25, -0.15);
    cap2.rotation.set(-0.28, -0.4, -0.62);
    capsulesGroup.add(cap2);

    const cap3 = buildCompositeCapsule(isSoftwareGl, 0.52, 0x2e7a99);
    cap3.position.set(0.15, 0.92, -0.5);
    cap3.rotation.set(0.65, 0.1, -0.35);
    capsulesGroup.add(cap3);
    rootGroup.add(capsulesGroup);

    const orbitalGroup = buildOrbitalCluster(isSoftwareGl);
    rootGroup.add(orbitalGroup);

    // Ambient floating capsules positioned outside cross in cross/orbit modes
    const floatCapA = buildCompositeCapsule(isSoftwareGl, 0.42, 0x6eaaa5);
    floatCapA.position.set(1.48, 0.92, -0.45);
    floatCapA.rotation.set(0.3, 0.2, -0.6);
    crossGroup.add(floatCapA);

    const floatCapB = buildCompositeCapsule(isSoftwareGl, 0.36, 0x1e6685);
    floatCapB.position.set(-1.45, -0.78, 0.1);
    floatCapB.rotation.set(-0.2, 0.3, 0.75);
    crossGroup.add(floatCapB);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax & drag state
    let targetPointerX = 0;
    let targetPointerY = 0;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging && interactive) {
        dragOffsetY += (e.clientX - lastX) * 0.008;
        dragOffsetX += (e.clientY - lastY) * 0.006;
        dragOffsetX = THREE.MathUtils.clamp(dragOffsetX, -0.9, 0.9);
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetPointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      targetPointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!interactive) return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      const w = Math.max(container.clientWidth, 120);
      const h = Math.max(container.clientHeight, 120);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 85);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 8);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 85);
        }
      };
      frameId = window.setTimeout(poll, 8);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min((now - lastTime) * 0.001, 0.05);
      lastTime = now;

      if (isVisibleRef.current) {
        elapsed += dt;
        const m = modeRef.current;

        // Smooth scale crossfade between modes
        const crossTarget = m === 'cross' ? 1 : m === 'orbit' ? 0.62 : 0.001;
        const capsuleTarget = m === 'capsules' ? 1.05 : 0.001;
        const orbitTarget = m === 'orbit' ? 1.12 : 0.88;

        const cs = THREE.MathUtils.damp(crossGroup.scale.x, crossTarget, 4.5, dt);
        crossGroup.scale.setScalar(cs);
        crossGroup.visible = cs > 0.02;

        const ks = THREE.MathUtils.damp(capsulesGroup.scale.x, capsuleTarget, 4.5, dt);
        capsulesGroup.scale.setScalar(ks);
        capsulesGroup.visible = ks > 0.02;

        const os = THREE.MathUtils.damp(orbitalGroup.scale.x, orbitTarget, 4, dt);
        orbitalGroup.scale.setScalar(os);

        // Gentle organic float + pointer parallax
        _targetRot.set(
          Math.sin(elapsed * 0.55) * 0.08 + targetPointerY * 0.14 + dragOffsetX,
          elapsed * 0.28 + targetPointerX * 0.26 + dragOffsetY,
          Math.sin(elapsed * 0.35) * 0.04
        );

        rootGroup.rotation.x = THREE.MathUtils.damp(rootGroup.rotation.x, _targetRot.x, 3.2, dt);
        rootGroup.rotation.y = THREE.MathUtils.damp(rootGroup.rotation.y, _targetRot.y, 3.2, dt);
        rootGroup.rotation.z = THREE.MathUtils.damp(rootGroup.rotation.z, _targetRot.z, 3.2, dt);
        rootGroup.position.y = Math.sin(elapsed * 0.9) * 0.12;

        orbitalGroup.rotation.y = -elapsed * 0.18;
        orbitalGroup.rotation.x = Math.cos(elapsed * 0.35) * 0.08;

        cap1.rotation.z = 0.58 + Math.sin(elapsed * 0.8) * 0.12;
        cap2.rotation.z = -0.62 + Math.cos(elapsed * 0.7) * 0.12;
        floatCapA.position.y = 0.92 + Math.sin(elapsed * 1.1) * 0.12;
        floatCapB.position.y = -0.78 + Math.cos(elapsed * 1.0) * 0.12;

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    // First frame immediately, then scheduled loop
    renderer.render(scene, camera);
    if (isSoftwareGl) {
      afterDraw(tick);
    } else {
      frameId = requestAnimationFrame(tick);
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      observer.disconnect();
      resizeObserver.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.InstancedMesh) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((mat) => mat.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [interactive]);

  if (webglError) {
    return (
      <div
        className={`relative w-full h-full flex flex-col items-center justify-center text-[#EAE4D9] ${className}`}
        aria-label="Healthcare emblem"
      >
        <div className="flex h-28 w-28 items-center justify-center rounded-full border border-[#6EAAA5]/45 bg-[#1E6685]/25 shadow-[0_0_60px_rgba(110,170,165,0.22)]">
          <Plus className="h-14 w-14 stroke-[2.2] text-[#F7F5EF]" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full ${interactive ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'} ${className}`}
      aria-label="Interactive 3D healthcare emblem"
    />
  );
};
