import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const NODE_COUNT = 38;
const PARTICLE_COUNT = 80;

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const rendererStr = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
  } catch {
    return true;
  }
}

export function HeroNeuralCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [useLightweightFallback, setUseLightweightFallback] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallViewport = window.innerWidth < 768;
    return reducedMotion || isSmallViewport;
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluateMode = () => {
      const shouldFallback = motionQuery.matches || window.innerWidth < 768;
      setUseLightweightFallback(shouldFallback);
    };

    evaluateMode();
    motionQuery.addEventListener('change', evaluateMode);
    window.addEventListener('resize', evaluateMode, { passive: true });

    return () => {
      motionQuery.removeEventListener('change', evaluateMode);
      window.removeEventListener('resize', evaluateMode);
    };
  }, []);

  useEffect(() => {
    if (useLightweightFallback) return;
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setUseLightweightFallback(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));

    const initialWidth = Math.max(container.clientWidth, 320);
    const initialHeight = Math.max(container.clientHeight, 320);
    renderer.setSize(initialWidth, initialHeight);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, initialWidth / initialHeight, 0.1, 50);
    camera.position.set(0, 0, 6.4);

    // Procedural Studio Environment Map
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Lighting
    const hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x060b18, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0x38bdf8, 1.5);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 1.1);
    rimLight.position.set(-4, -3, -3);
    scene.add(rimLight);

    // Composite AI Neural Group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Metallic faceted inner core
    const coreGeo = new THREE.OctahedronGeometry(0.74, 0);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.35,
      metalness: 0.78,
      roughness: 0.22,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    // 2. Outer geodesic neural wireframe
    const icosaGeo = new THREE.IcosahedronGeometry(1.56, 1);
    const edgesGeo = new THREE.EdgesGeometry(icosaGeo);
    icosaGeo.dispose();
    const edgesMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.34,
    });
    const geodesicWire = new THREE.LineSegments(edgesGeo, edgesMat);
    rootGroup.add(geodesicWire);

    // 3. Orbital rings
    const ringGeo1 = new THREE.TorusGeometry(2.05, 0.012, 10, 72);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      emissive: 0x2563eb,
      emissiveIntensity: 0.4,
      metalness: 0.6,
      roughness: 0.3,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI * 0.36;
    ring1.rotation.y = Math.PI * 0.14;
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.32, 0.01, 10, 72);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.35,
      metalness: 0.6,
      roughness: 0.3,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI * 0.28;
    ring2.rotation.z = Math.PI * 0.22;
    rootGroup.add(ring2);

    // 4. Instanced neural nodes on spherical distribution
    const nodeGeo = new THREE.SphereGeometry(0.044, 10, 10);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.6,
      metalness: 0.3,
      roughness: 0.25,
    });
    const nodesMesh = new THREE.InstancedMesh(nodeGeo, nodeMat, NODE_COUNT);

    const nodePositions: THREE.Vector3[] = [];
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < NODE_COUNT; i++) {
      const t = (i + 0.5) / NODE_COUNT;
      const y = 1 - 2 * t;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const radius = 1.48 + (i % 3) * 0.22;

      const pos = new THREE.Vector3(
        Math.cos(theta) * radiusAtY * radius,
        y * radius,
        Math.sin(theta) * radiusAtY * radius
      );
      nodePositions.push(pos);

      dummy.position.copy(pos);
      const scale = 0.8 + (i % 4) * 0.18;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      nodesMesh.setMatrixAt(i, dummy.matrix);

      color.setHex(i % 2 === 0 ? 0x38bdf8 : 0x3b82f6);
      nodesMesh.setColorAt(i, color);
    }

    nodesMesh.instanceMatrix.needsUpdate = true;
    if (nodesMesh.instanceColor) nodesMesh.instanceColor.needsUpdate = true;
    nodesMesh.computeBoundingSphere();
    rootGroup.add(nodesMesh);

    // 5. Synaptic edge connections between nearby nodes
    const lineCoords: number[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 1.28) {
          lineCoords.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
        }
      }
    }

    const linkGeo = new THREE.BufferGeometry();
    linkGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    const linkMat = new THREE.LineBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.24,
    });
    const linkLines = new THREE.LineSegments(linkGeo, linkMat);
    rootGroup.add(linkLines);

    // 6. Lightweight floating background particles
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const angle = i * 0.71;
      const r = 2.6 + (i % 7) * 0.28;
      particlePositions[i * 3] = Math.cos(angle) * r;
      particlePositions[i * 3 + 1] = ((i % 13) - 6) * 0.36;
      particlePositions[i * 3 + 2] = Math.sin(angle) * r * 0.65;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.032,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax state
    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 320);
      const h = Math.max(container.clientHeight, 320);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation loop with visibility & offscreen pausing
    let frameId = 0;
    let isDisposed = false;
    let isTabVisible = !document.hidden;
    let isHeroVisible = true;
    let contextLost = false;
    const clock = new THREE.Clock();

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (isDisposed || !isTabVisible || !isHeroVisible || contextLost) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;

      coreMesh.rotation.y += delta * 0.35;
      coreMesh.rotation.x += delta * 0.18;

      ring1.rotation.z += delta * 0.14;
      ring2.rotation.y -= delta * 0.12;
      particles.rotation.y = elapsed * 0.03;

      const targetRotY = elapsed * 0.1 + pointer.x * 0.28;
      const targetRotX = Math.sin(elapsed * 0.35) * 0.08 + pointer.y * 0.2;

      rootGroup.rotation.y = THREE.MathUtils.damp(rootGroup.rotation.y, targetRotY, 4.5, delta);
      rootGroup.rotation.x = THREE.MathUtils.damp(rootGroup.rotation.x, targetRotX, 4.5, delta);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (isDisposed || !isTabVisible || !isHeroVisible || contextLost) return;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      clock.getDelta();
      frameId = requestAnimationFrame(tick);
    };

    const stopLoop = () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isHeroVisible = Boolean(entry?.isIntersecting);
        if (isHeroVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      contextLost = true;
      stopLoop();
    };
    const handleContextRestored = () => {
      contextLost = false;
      startLoop();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    startLoop();

    return () => {
      isDisposed = true;
      stopLoop();
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [useLightweightFallback]);

  if (useLightweightFallback) {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0B1222] via-[#0F1E3A] to-[#082F49] flex items-center justify-center pointer-events-none"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(56,189,248,0.22),transparent_65%)]" />
        <svg
          viewBox="0 0 240 240"
          className="w-56 h-56 text-[#38BDF8]/60 relative z-10"
          fill="none"
        >
          <circle cx="120" cy="120" r="88" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
          <circle cx="120" cy="120" r="56" stroke="#3B82F6" strokeWidth="1.2" />
          <polygon points="120,42 188,120 120,198 52,120" stroke="#38BDF8" strokeWidth="1.2" />
          <circle cx="120" cy="42" r="4" fill="#38BDF8" />
          <circle cx="188" cy="120" r="4" fill="#3B82F6" />
          <circle cx="120" cy="198" r="4" fill="#38BDF8" />
          <circle cx="52" cy="120" r="4" fill="#3B82F6" />
          <circle cx="120" cy="120" r="7" fill="#38BDF8" />
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-full h-full pointer-events-none select-none"
    />
  );
}
