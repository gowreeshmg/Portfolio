import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ColorTheme } from '../../types';

interface CyberCanvasProps {
  theme: ColorTheme;
}

export const CyberCanvas: React.FC<CyberCanvasProps> = ({ theme }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x05070f, 0.055);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Color definitions based on theme
    const getThemeColors = (t: ColorTheme) => {
      switch (t) {
        case 'violet':
          return {
            primary: new THREE.Color(0xa855f7), // Purple
            secondary: new THREE.Color(0xec4899), // Pink
            accent: new THREE.Color(0x38bdf8), // Light Cyan
          };
        case 'emerald':
          return {
            primary: new THREE.Color(0x10b981), // Emerald
            secondary: new THREE.Color(0xa3e635), // Lime
            accent: new THREE.Color(0x06b6d4), // Cyan
          };
        case 'cyan':
        default:
          return {
            primary: new THREE.Color(0x00f0ff), // Cyan
            secondary: new THREE.Color(0x6366f1), // Indigo
            accent: new THREE.Color(0x10b981), // Emerald
          };
      }
    };

    // Ambient and Point Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x00f0ff, 3, 20);
    pointLight1.position.set(4, 5, 4);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xa855f7, 2.5, 20);
    pointLight2.position.set(-4, -5, -2);
    scene.add(pointLight2);

    // 1. Central AI Neural Core Group
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    // Inner glowing sphere (Energy Core)
    const innerCoreGeo = new THREE.SphereGeometry(0.85, 32, 32);
    const innerCoreMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00a3cc,
      emissiveIntensity: 0.8,
      roughness: 0.2,
      metalness: 0.8,
      wireframe: false,
    });
    const innerCore = new THREE.Mesh(innerCoreGeo, innerCoreMat);
    coreGroup.add(innerCore);

    // Middle Geodesic Icosahedron Wireframe
    const icoGeo = new THREE.IcosahedronGeometry(1.4, 1);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      wireframe: true,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.4,
      transparent: true,
      opacity: 0.75,
    });
    const icoWire = new THREE.Mesh(icoGeo, icoMat);
    coreGroup.add(icoWire);

    // Outer Geodesic Cage
    const outerIcoGeo = new THREE.IcosahedronGeometry(1.85, 2);
    const outerIcoMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });
    const outerIco = new THREE.Mesh(outerIcoGeo, outerIcoMat);
    coreGroup.add(outerIco);

    // Orbiting Cyber Rings
    const createRing = (radius: number, tube: number, color: number, rx: number, ry: number) => {
      const ringGeo = new THREE.TorusGeometry(radius, tube, 16, 100);
      const ringMat = new THREE.MeshStandardMaterial({
        color: color,
        emissive: color,
        emissiveIntensity: 0.5,
        roughness: 0.3,
        metalness: 0.9,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = rx;
      ring.rotation.y = ry;
      return ring;
    };

    const ring1 = createRing(2.3, 0.02, 0x00f0ff, Math.PI / 3, 0);
    const ring2 = createRing(2.6, 0.015, 0xa855f7, -Math.PI / 4, Math.PI / 6);
    const ring3 = createRing(2.9, 0.012, 0x10b981, Math.PI / 6, -Math.PI / 3);
    coreGroup.add(ring1, ring2, ring3);

    // 2. Synaptic Particle Cloud
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 1200 : 2800;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const originalPositions = new Float32Array(particleCount * 3);
    const scales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const r = 2.5 + Math.random() * 12;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      originalPositions[i * 3] = x;
      originalPositions[i * 3 + 1] = y;
      originalPositions[i * 3 + 2] = z;

      scales[i] = 1 + Math.random() * 2;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('scale', new THREE.BufferAttribute(scales, 1));

    // Custom Particle Material with circular soft sprite
    const createCircleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
        gradient.addColorStop(0.3, 'rgba(0, 240, 255, 0.8)');
        gradient.addColorStop(0.7, 'rgba(0, 163, 204, 0.3)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 64, 64);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.14,
      map: createCircleTexture(),
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0x00f0ff,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 3. Floating Neural Node Constellation Lines
    const lineCount = isMobile ? 25 : 60;
    const linePositions = new Float32Array(lineCount * 2 * 3);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

    const lineMat = new THREE.LineBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.25,
      blending: THREE.AdditiveBlending,
    });
    const neuralLines = new THREE.LineSegments(lineGeo, lineMat);
    scene.add(neuralLines);

    // Mouse & Scroll coordinates
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollY = 0;
    let targetScrollY = 0;

    const onMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onScroll = () => {
      targetScrollY = window.scrollY;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    // Interactive Shockwave on Click
    let shockwaveRadius = 0;
    let shockwaveActive = false;

    const onPointerDown = () => {
      shockwaveRadius = 0.1;
      shockwaveActive = true;
    };
    window.addEventListener('pointerdown', onPointerDown);

    // Resize Handler
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse interpolation (Damping)
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Smooth scroll interpolation
      scrollY += (targetScrollY - scrollY) * 0.08;
      const totalScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const scrollProgress = Math.min(Math.max(scrollY / totalScroll, 0), 1);

      // Dynamically update colors based on selected theme
      const colors = getThemeColors(themeRef.current);
      innerCoreMat.color.lerp(colors.primary, 0.05);
      innerCoreMat.emissive.lerp(colors.primary, 0.05);
      icoMat.color.lerp(colors.primary, 0.05);
      icoMat.emissive.lerp(colors.secondary, 0.05);
      outerIcoMat.color.lerp(colors.secondary, 0.05);
      particleMaterial.color.lerp(colors.primary, 0.05);
      lineMat.color.lerp(colors.accent, 0.05);
      pointLight1.color.lerp(colors.primary, 0.05);
      pointLight2.color.lerp(colors.secondary, 0.05);

      // 1. Rotate AI Core & Rings
      coreGroup.rotation.y = elapsedTime * 0.25 + mouse.x * 0.4;
      coreGroup.rotation.x = Math.sin(elapsedTime * 0.15) * 0.2 + mouse.y * 0.4;

      ring1.rotation.z = elapsedTime * 0.4;
      ring2.rotation.z = -elapsedTime * 0.35;
      ring3.rotation.y = elapsedTime * 0.3;

      // Pulse inner core like a beating cyber brain
      const breathScale = 1 + Math.sin(elapsedTime * 2.5) * 0.08;
      innerCore.scale.set(breathScale, breathScale, breathScale);

      // 2. Scroll-driven Camera Rig Path
      // Camera transitions through 3D space as user explores sections
      let targetCamX = 0;
      let targetCamY = 0;
      let targetCamZ = 7;
      let targetCoreX = 0;
      let targetCoreY = 0;

      if (scrollProgress < 0.18) {
        // Hero Section: Front and centered, core prominent
        targetCamX = mouse.x * 0.6;
        targetCamY = mouse.y * 0.6;
        targetCamZ = 6.8;
        targetCoreX = 0;
        targetCoreY = 0;
      } else if (scrollProgress < 0.4) {
        // About Section: Core moves to right, camera views from angle
        targetCamX = -1.8 + mouse.x * 0.5;
        targetCamY = -0.5 + mouse.y * 0.5;
        targetCamZ = 6.2;
        targetCoreX = 2.2;
        targetCoreY = 0.2;
      } else if (scrollProgress < 0.65) {
        // Skills Section: Core moves to left, camera pans
        targetCamX = 2.0 + mouse.x * 0.5;
        targetCamY = -0.2 + mouse.y * 0.5;
        targetCamZ = 5.8;
        targetCoreX = -2.2;
        targetCoreY = -0.3;
      } else if (scrollProgress < 0.85) {
        // Projects Section: Camera zooms closer, core expands as HUD backdrop
        targetCamX = mouse.x * 0.5;
        targetCamY = -1.2 + mouse.y * 0.4;
        targetCamZ = 5.2;
        targetCoreX = 0;
        targetCoreY = 0.8;
      } else {
        // Terminal / Contact Section: High elevation, overlooking matrix
        targetCamX = mouse.x * 0.4;
        targetCamY = 1.8 + mouse.y * 0.4;
        targetCamZ = 7.5;
        targetCoreX = 0;
        targetCoreY = -1.0;
      }

      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.position.z += (targetCamZ - camera.position.z) * 0.05;

      coreGroup.position.x += (targetCoreX - coreGroup.position.x) * 0.05;
      coreGroup.position.y += (targetCoreY - coreGroup.position.y) * 0.05;

      camera.lookAt(coreGroup.position.x * 0.5, coreGroup.position.y * 0.5, 0);

      // 3. Animate Particles & Synapse lines
      const posAttr = particleGeometry.attributes.position as THREE.BufferAttribute;
      const posArray = posAttr.array as Float32Array;

      // Handle click shockwave
      if (shockwaveActive) {
        shockwaveRadius += 0.25;
        if (shockwaveRadius > 14) {
          shockwaveActive = false;
        }
      }

      for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        const ox = originalPositions[i3];
        const oy = originalPositions[i3 + 1];
        const oz = originalPositions[i3 + 2];

        // Harmonic organic wave movement
        const wave = Math.sin(elapsedTime * 1.5 + ox * 0.5 + oy * 0.5) * 0.25;
        posArray[i3] = ox + Math.sin(elapsedTime * 0.5 + oz) * 0.15;
        posArray[i3 + 1] = oy + wave;
        posArray[i3 + 2] = oz + Math.cos(elapsedTime * 0.6 + ox) * 0.15;

        // Shockwave displacement
        if (shockwaveActive) {
          const dist = Math.sqrt(ox * ox + oy * oy + oz * oz);
          const diff = Math.abs(dist - shockwaveRadius);
          if (diff < 1.2) {
            const push = (1.2 - diff) * 0.5;
            posArray[i3] += (ox / (dist || 1)) * push;
            posArray[i3 + 1] += (oy / (dist || 1)) * push;
            posArray[i3 + 2] += (oz / (dist || 1)) * push;
          }
        }
      }
      posAttr.needsUpdate = true;

      // Update neural synaptic connection lines
      const linePosAttr = lineGeo.attributes.position as THREE.BufferAttribute;
      const linePosArray = linePosAttr.array as Float32Array;
      let lineIdx = 0;

      for (let i = 0; i < lineCount && lineIdx < lineCount * 6; i++) {
        const p1 = (i * 17) % particleCount;
        const p2 = (p1 + 23) % particleCount;

        const x1 = posArray[p1 * 3];
        const y1 = posArray[p1 * 3 + 1];
        const z1 = posArray[p1 * 3 + 2];

        const x2 = posArray[p2 * 3];
        const y2 = posArray[p2 * 3 + 1];
        const z2 = posArray[p2 * 3 + 2];

        const dist = Math.hypot(x1 - x2, y1 - y2, z1 - z2);
        if (dist < 4.5) {
          linePosArray[lineIdx++] = x1;
          linePosArray[lineIdx++] = y1;
          linePosArray[lineIdx++] = z1;
          linePosArray[lineIdx++] = x2;
          linePosArray[lineIdx++] = y2;
          linePosArray[lineIdx++] = z2;
        }
      }
      linePosAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('resize', onResize);

      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      innerCoreGeo.dispose();
      innerCoreMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      outerIcoGeo.dispose();
      outerIcoMat.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
};

