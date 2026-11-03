import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ImmersiveBackground3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // 1. Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x090a10, 0.04);

    const camera = new THREE.PerspectiveCamera(
      50,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    mount.appendChild(renderer.domElement);

    // 2. Cinematic Lighting (Soft Studio Lights)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const light1 = new THREE.DirectionalLight(0x60a5fa, 2.5); // Soft Sky Blue
    light1.position.set(5, 5, 4);
    scene.add(light1);

    const light2 = new THREE.PointLight(0xc084fc, 3, 20); // Soft Violet
    light2.position.set(-6, -3, 2);
    scene.add(light2);

    const light3 = new THREE.PointLight(0x38bdf8, 2, 20); // Cyan rim
    light3.position.set(0, -5, 3);
    scene.add(light3);

    // 3. Central 3D Sculpture Group (Liquid Chrome & Glass Spheres)
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // Organic Liquid Chrome Torus Knot
    const knotGeometry = new THREE.TorusKnotGeometry(1.4, 0.45, 128, 32, 2, 3);
    const knotMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1e293b,
      metalness: 0.9,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
      transmission: 0.1,
    });
    const mainKnot = new THREE.Mesh(knotGeometry, knotMaterial);
    sculptureGroup.add(mainKnot);

    // Frosted Glass Outer Sphere with chromatic feel
    const glassGeometry = new THREE.IcosahedronGeometry(2.2, 3);
    const glassMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      metalness: 0.1,
      roughness: 0.2,
      transmission: 0.7,
      thickness: 1.2,
      transparent: true,
      opacity: 0.35,
      wireframe: false,
    });
    const outerGlass = new THREE.Mesh(glassGeometry, glassMaterial);
    sculptureGroup.add(outerGlass);

    // Floating Glass Prisms / Satellites
    const floatingElements: { mesh: THREE.Mesh; rotSpeed: number; floatSpeed: number; floatOffset: number }[] = [];
    const prismGeometries = [
      new THREE.IcosahedronGeometry(0.35, 0),
      new THREE.OctahedronGeometry(0.4, 0),
      new THREE.DodecahedronGeometry(0.3, 0),
      new THREE.TorusGeometry(0.4, 0.1, 16, 32),
    ];

    const prismMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x818cf8,
      metalness: 0.8,
      roughness: 0.2,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.75,
    });

    for (let i = 0; i < 14; i++) {
      const geo = prismGeometries[i % prismGeometries.length];
      const mesh = new THREE.Mesh(geo, prismMaterial);

      const radius = 3.5 + Math.random() * 6;
      const angle = (i / 14) * Math.PI * 2;
      const y = (Math.random() - 0.5) * 6;

      mesh.position.set(
        Math.cos(angle) * radius,
        y,
        Math.sin(angle) * radius
      );

      scene.add(mesh);
      floatingElements.push({
        mesh,
        rotSpeed: 0.005 + Math.random() * 0.015,
        floatSpeed: 0.8 + Math.random() * 1.2,
        floatOffset: Math.random() * Math.PI * 2,
      });
    }

    // 4. Soft Luminous Bokeh Starfield / Dust
    const particleCount = window.innerWidth < 768 ? 400 : 900;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 24;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 24;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 16;
    }
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    // Soft circle texture for particles
    const createBokehTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        gradient.addColorStop(0.3, 'rgba(147, 197, 253, 0.6)');
        gradient.addColorStop(0.7, 'rgba(192, 132, 252, 0.2)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 64, 64);
      }
      return new THREE.CanvasTexture(canvas);
    };

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.22,
      map: createBokehTexture(),
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 5. Mouse Interaction & Scroll Coordinates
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

    // Resize handler
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // 6. Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Smooth mouse lerping
      mouse.x += (mouse.targetX - mouse.x) * 0.04;
      mouse.y += (mouse.targetY - mouse.y) * 0.04;

      // Smooth scroll lerping
      scrollY += (targetScrollY - scrollY) * 0.06;
      const totalScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const scrollRatio = Math.min(Math.max(scrollY / totalScroll, 0), 1);

      // Rotate Main 3D Sculpture
      mainKnot.rotation.x = time * 0.2 + mouse.y * 0.3;
      mainKnot.rotation.y = time * 0.25 + mouse.x * 0.4;

      outerGlass.rotation.x = -time * 0.15;
      outerGlass.rotation.y = time * 0.12;

      // Animate floating satellites
      floatingElements.forEach((elem) => {
        elem.mesh.rotation.x += elem.rotSpeed;
        elem.mesh.rotation.y += elem.rotSpeed * 1.2;
        elem.mesh.position.y += Math.sin(time * elem.floatSpeed + elem.floatOffset) * 0.003;
      });

      // Drift particles gently
      particles.rotation.y = time * 0.02;

      // 3D Camera Path synced with scroll
      let targetCamX = mouse.x * 0.5;
      let targetCamY = mouse.y * 0.5;
      let targetCamZ = 8;
      let targetSculptureX = 0;
      let targetSculptureY = 0;

      if (scrollRatio < 0.2) {
        // Hero: front and centered
        targetCamX = mouse.x * 0.5;
        targetCamY = mouse.y * 0.5;
        targetCamZ = 7.5;
        targetSculptureX = 0;
        targetSculptureY = 0;
      } else if (scrollRatio < 0.45) {
        // About Section: Move sculpture right, camera angles
        targetCamX = -1.5 + mouse.x * 0.4;
        targetCamY = -0.5 + mouse.y * 0.4;
        targetCamZ = 6.8;
        targetSculptureX = 2.4;
        targetSculptureY = 0.2;
      } else if (scrollRatio < 0.7) {
        // Projects Section: Move sculpture left
        targetCamX = 1.8 + mouse.x * 0.4;
        targetCamY = -0.3 + mouse.y * 0.4;
        targetCamZ = 6.5;
        targetSculptureX = -2.5;
        targetSculptureY = -0.2;
      } else {
        // Experience & Contact
        targetCamX = mouse.x * 0.3;
        targetCamY = 1.2 + mouse.y * 0.3;
        targetCamZ = 8.5;
        targetSculptureX = 0;
        targetSculptureY = -1.2;
      }

      camera.position.x += (targetCamX - camera.position.x) * 0.04;
      camera.position.y += (targetCamY - camera.position.y) * 0.04;
      camera.position.z += (targetCamZ - camera.position.z) * 0.04;

      sculptureGroup.position.x += (targetSculptureX - sculptureGroup.position.x) * 0.04;
      sculptureGroup.position.y += (targetSculptureY - sculptureGroup.position.y) * 0.04;

      camera.lookAt(sculptureGroup.position.x * 0.4, sculptureGroup.position.y * 0.4, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);

      if (mount && renderer.domElement) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      knotGeometry.dispose();
      knotMaterial.dispose();
      glassGeometry.dispose();
      glassMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      prismMaterial.dispose();
      prismGeometries.forEach((g) => g.dispose());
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

