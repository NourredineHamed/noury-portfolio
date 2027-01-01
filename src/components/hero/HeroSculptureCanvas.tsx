"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

interface HeroSculptureCanvasProps {
  /** Ref to the parent hero container for scroll & intersection observation */
  containerRef: React.RefObject<HTMLElement | null>;
}

/**
 * Procedural WebGL Hero Sculpture
 * ---------------------------------------------------------------------------
 * Renders an organic liquid-titanium procedural sculpture with precision
 * gyroscopic telemetry rings, studio PMREM reflections, cursor-tracked
 * lighting, subtle scroll reaction, and a restrained gravitational particle
 * field. Pauses automatically when scrolled out of the viewport.
 */
export function HeroSculptureCanvas({ containerRef }: HeroSculptureCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(mount.clientWidth || 1, mount.clientHeight || 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090909, 0.065);

    const camera = new THREE.PerspectiveCamera(
      38,
      (mount.clientWidth || 1) / Math.max(mount.clientHeight || 1, 1),
      0.1,
      50
    );
    camera.position.set(0, 0.08, 6.2);

    // Offline studio reflections via RoomEnvironment (zero external HDRI requests)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Sculptural group positioned centrally with subtle responsive desktop offset
    const sculptureGroup = new THREE.Group();
    const computeBaseX = (width: number) => (width >= 1024 ? 0.55 : 0);
    sculptureGroup.position.set(computeBaseX(mount.clientWidth), 0.05, 0);
    scene.add(sculptureGroup);

    // -------------------------------------------------------------------------
    // 1. Procedural Organic Metallic Core
    // -------------------------------------------------------------------------
    const coreRadius = 1.18;
    const coreGeometry = new THREE.IcosahedronGeometry(coreRadius, 16);
    const posAttr = coreGeometry.attributes.position;
    const baseDirections = new Float32Array(posAttr.count * 3);

    for (let i = 0; i < posAttr.count; i++) {
      const vx = posAttr.getX(i);
      const vy = posAttr.getY(i);
      const vz = posAttr.getZ(i);
      const len = Math.hypot(vx, vy, vz) || 1;
      baseDirections[i * 3] = vx / len;
      baseDirections[i * 3 + 1] = vy / len;
      baseDirections[i * 3 + 2] = vz / len;
    }

    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x14171d),
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.4,
      iridescenceIOR: 1.42,
      envMapIntensity: 1.45,
    });

    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    sculptureGroup.add(coreMesh);

    // -------------------------------------------------------------------------
    // 2. Precision Orbital Telemetry Rings (Engineering Counterpoint)
    // -------------------------------------------------------------------------
    const innerRingGeom = new THREE.TorusGeometry(1.72, 0.0065, 12, 128);
    const innerRingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x9ca3af),
      metalness: 0.92,
      roughness: 0.22,
    });
    const innerRing = new THREE.Mesh(innerRingGeom, innerRingMat);
    innerRing.rotation.set(Math.PI * 0.34, Math.PI * 0.14, 0);
    sculptureGroup.add(innerRing);

    const outerRingGeom = new THREE.TorusGeometry(2.12, 0.0045, 12, 160);
    const outerRingMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0x3b82f6),
      emissive: new THREE.Color(0x3b82f6),
      emissiveIntensity: 0.45,
      metalness: 0.85,
      roughness: 0.2,
      transparent: true,
      opacity: 0.6,
    });
    const outerRing = new THREE.Mesh(outerRingGeom, outerRingMat);
    outerRing.rotation.set(-Math.PI * 0.26, Math.PI * 0.32, 0);
    sculptureGroup.add(outerRing);

    // Subtle micro-node satellites anchored on outer ring
    const nodeGeom = new THREE.SphereGeometry(0.024, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0x60a5fa });
    const satA = new THREE.Mesh(nodeGeom, nodeMat);
    satA.position.set(2.12, 0, 0);
    outerRing.add(satA);

    const satB = new THREE.Mesh(nodeGeom, nodeMat);
    satB.position.set(-2.12, 0, 0);
    outerRing.add(satB);

    // -------------------------------------------------------------------------
    // 3. Restrained Gravitational Particle Field
    // -------------------------------------------------------------------------
    const particleCanvas = document.createElement("canvas");
    particleCanvas.width = 64;
    particleCanvas.height = 64;
    const pCtx = particleCanvas.getContext("2d");
    if (pCtx) {
      const grad = pCtx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.35, "rgba(96,165,250,0.68)");
      grad.addColorStop(1, "rgba(59,130,246,0)");
      pCtx.fillStyle = grad;
      pCtx.fillRect(0, 0, 64, 64);
    }
    const particleTexture = new THREE.CanvasTexture(particleCanvas);

    const particleCount = 110;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleHomes = new Float32Array(particleCount * 3);
    const particleSeeds = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      // Spherical shell around the sculpture
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.4 + Math.random() * 2.5;
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      const z = r * Math.cos(phi) * 0.85;

      particleHomes[i * 3] = x;
      particleHomes[i * 3 + 1] = y;
      particleHomes[i * 3 + 2] = z;

      particlePositions[i * 3] = x;
      particlePositions[i * 3 + 1] = y;
      particlePositions[i * 3 + 2] = z;

      particleSeeds[i] = Math.random() * Math.PI * 2;
    }

    const particlesGeom = new THREE.BufferGeometry();
    particlesGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particlesMat = new THREE.PointsMaterial({
      size: 0.055,
      map: particleTexture,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particlePoints = new THREE.Points(particlesGeom, particlesMat);
    sculptureGroup.add(particlePoints);

    // -------------------------------------------------------------------------
    // 4. Studio Lighting + Cursor-Responsive Light
    // -------------------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0xd4d4d8, 0.25);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xf4f4f5, 1.8);
    keyLight.position.set(3.5, 4.5, 4);
    scene.add(keyLight);

    const tealRim = new THREE.DirectionalLight(0x3b82f6, 2.35);
    tealRim.position.set(-4.5, 1.5, -2.5);
    scene.add(tealRim);

    const blueRim = new THREE.DirectionalLight(0x93c5fd, 1.45);
    blueRim.position.set(3.8, -3.2, -1.8);
    scene.add(blueRim);

    const cursorLight = new THREE.PointLight(0x60a5fa, 3.8, 8.5, 1.8);
    cursorLight.position.set(1.5, 0.8, 3.2);
    scene.add(cursorLight);

    // -------------------------------------------------------------------------
    // 5. Mouse, Scroll & Visibility State
    // -------------------------------------------------------------------------
    let targetNx = 0;
    let targetNy = 0;
    let smoothNx = 0;
    let smoothNy = 0;
    let targetScrollRatio = 0;
    let smoothScrollRatio = 0;
    let isVisible = true;
    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = mount.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      targetNx = THREE.MathUtils.clamp(nx, -1.1, 1.1);
      targetNy = THREE.MathUtils.clamp(ny, -1.1, 1.1);
    };

    const onScroll = () => {
      const vh = Math.max(window.innerHeight, 1);
      targetScrollRatio = THREE.MathUtils.clamp(window.scrollY / vh, 0, 1.2);
    };

    const onResize = () => {
      if (!mount) return;
      const w = Math.max(mount.clientWidth, 1);
      const h = Math.max(mount.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    const resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(mount);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    // Pause animation loop when hero is scrolled out of view
    const observedTarget = containerRef.current ?? mount;
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const nextVisible = entry.isIntersecting;
          if (nextVisible && !isVisible) {
            isVisible = true;
            lastTime = performance.now();
            rafId = requestAnimationFrame(animate);
          } else if (!nextVisible) {
            isVisible = false;
            cancelAnimationFrame(rafId);
          }
        }
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(observedTarget);

    // -------------------------------------------------------------------------
    // 6. Efficient Animation Loop
    // -------------------------------------------------------------------------
    const animate = (now: number) => {
      if (!isVisible) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      // Exponential smoothing for buttery cursor and scroll response
      smoothNx += (targetNx - smoothNx) * 0.055;
      smoothNy += (targetNy - smoothNy) * 0.055;
      smoothScrollRatio += (targetScrollRatio - smoothScrollRatio) * 0.08;

      // Morph organic sculpture vertices along unit directions
      const positions = coreGeometry.attributes.position as THREE.BufferAttribute;
      const t = elapsed * 0.65;
      for (let i = 0; i < positions.count; i++) {
        const dx = baseDirections[i * 3];
        const dy = baseDirections[i * 3 + 1];
        const dz = baseDirections[i * 3 + 2];

        const waveA = Math.sin(dx * 2.5 + t) * Math.cos(dy * 2.3 - t * 0.72);
        const waveB = Math.sin((dz * 2.8 - dx * 1.4) + t * 0.55);
        const mouseBias =
          (dx * smoothNx + dy * smoothNy) * 0.075;
        const r = coreRadius + waveA * 0.14 + waveB * 0.085 + mouseBias;

        positions.setXYZ(i, dx * r, dy * r, dz * r);
      }
      positions.needsUpdate = true;
      coreGeometry.computeVertexNormals();

      // Natural rotation: idle drift + responsive cursor inclination + scroll tilt
      coreMesh.rotation.y = elapsed * 0.18 + smoothNx * 0.62;
      coreMesh.rotation.x =
        Math.sin(elapsed * 0.35) * 0.08 -
        smoothNy * 0.42 +
        smoothScrollRatio * 0.35;

      innerRing.rotation.z = elapsed * 0.14 + smoothNx * 0.35;
      innerRing.rotation.x = Math.PI * 0.34 - smoothNy * 0.28;

      outerRing.rotation.z = -elapsed * 0.1 - smoothNx * 0.25;
      outerRing.rotation.y = Math.PI * 0.32 + smoothNy * 0.24;

      // Subtle floating levitation + scroll reaction
      const baseX = computeBaseX(mount.clientWidth);
      sculptureGroup.position.x = baseX + smoothNx * 0.12;
      sculptureGroup.position.y =
        0.05 + Math.sin(elapsed * 0.9) * 0.07 - smoothScrollRatio * 0.55;
      const scrollScale = 1 - smoothScrollRatio * 0.1;
      sculptureGroup.scale.setScalar(scrollScale);

      // Camera subtle parallax for deep 3D space
      camera.position.x = smoothNx * 0.28;
      camera.position.y = 0.08 + smoothNy * 0.2 - smoothScrollRatio * 0.18;
      camera.lookAt(baseX * 0.45, -smoothScrollRatio * 0.25, 0);

      // Cursor-following light
      cursorLight.position.set(
        baseX + smoothNx * 3.1,
        smoothNy * 2.2,
        3.2
      );

      // Restrained gravitational particle attraction toward cursor vector
      const pAttr = particlesGeom.attributes.position as THREE.BufferAttribute;
      const targetWorldX = smoothNx * 2.4;
      const targetWorldY = smoothNy * 1.7;

      for (let i = 0; i < particleCount; i++) {
        const hx = particleHomes[i * 3];
        const hy = particleHomes[i * 3 + 1];
        const hz = particleHomes[i * 3 + 2];
        const seed = particleSeeds[i];

        const driftX = Math.sin(elapsed * 0.28 + seed) * 0.14;
        const driftY = Math.cos(elapsed * 0.24 + seed * 1.3) * 0.14;

        const px = hx + driftX;
        const py = hy + driftY;

        const dx = targetWorldX - px;
        const dy = targetWorldY - py;
        const distSq = dx * dx + dy * dy + 0.65;
        const pull = Math.min(0.42 / distSq, 0.28);

        pAttr.setXYZ(i, px + dx * pull, py + dy * pull, hz);
      }
      pAttr.needsUpdate = true;
      particlePoints.rotation.y = elapsed * 0.03;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);

      coreGeometry.dispose();
      coreMaterial.dispose();
      innerRingGeom.dispose();
      innerRingMat.dispose();
      outerRingGeom.dispose();
      outerRingMat.dispose();
      nodeGeom.dispose();
      nodeMat.dispose();
      particlesGeom.dispose();
      particlesMat.dispose();
      particleTexture.dispose();
      envRT.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, [containerRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="h-full w-full"
    />
  );
}
