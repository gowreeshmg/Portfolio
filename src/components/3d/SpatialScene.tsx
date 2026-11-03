import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';

interface SpatialSceneProps {
  scrollProgress: number; // 0 to 1
}

// 1. Central Reflective Metallic/Glass Core
const ReflectiveLabCore: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.2;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.15;
    }
    if (ringRef1.current) {
      ringRef1.current.rotation.z += delta * 0.3;
      ringRef1.current.rotation.y += delta * 0.15;
    }
    if (ringRef2.current) {
      ringRef2.current.rotation.z -= delta * 0.25;
      ringRef2.current.rotation.x += delta * 0.2;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Central High-Index Reflective Sculpture (Reflecting Lab HDRI) */}
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
        <mesh ref={meshRef}>
          <octahedronGeometry args={[1.4, 3]} />
          <meshPhysicalMaterial
            color="#ffffff"
            metalness={0.96}
            roughness={0.08}
            clearcoat={1.0}
            clearcoatRoughness={0.05}
            reflectivity={1.0}
            envMapIntensity={2.4}
          />
        </mesh>
      </Float>

      {/* Orbiting Precision Mechanical Rings */}
      <mesh ref={ringRef1} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[2.2, 0.025, 24, 100]} />
        <meshPhysicalMaterial
          color="#94a3b8"
          metalness={0.95}
          roughness={0.1}
          reflectivity={1.0}
          envMapIntensity={2.0}
        />
      </mesh>

      <mesh ref={ringRef2} rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
        <torusGeometry args={[2.5, 0.018, 24, 100]} />
        <meshPhysicalMaterial
          color="#38bdf8"
          metalness={0.9}
          roughness={0.15}
          clearcoat={1.0}
          envMapIntensity={2.2}
        />
      </mesh>

      {/* Contact Shadow on the Physical Floor */}
      <ContactShadows
        position={[0, -2.4, 0]}
        opacity={0.75}
        scale={14}
        blur={2.2}
        far={6}
        color="#000000"
      />
    </group>
  );
};

// 2. Realistic Spatial Floating Dust Particles
const SpatialDust: React.FC = () => {
  const count = 350;
  const meshRef = useRef<THREE.Points>(null);

  const [positions, scales] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 18;
      sc[i] = Math.random() * 0.5 + 0.5;
    }
    return [pos, sc];
  }, []);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.02;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-scale"
          count={count}
          array={scales}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#bae6fd"
        transparent
        opacity={0.45}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

// 3. Scroll & Mouse Fly-Through Camera Controller
interface CameraRigProps {
  scrollProgress: number;
}

const CameraRig: React.FC<CameraRigProps> = ({ scrollProgress }) => {
  const { camera } = useThree();
  const currentPos = useRef(new THREE.Vector3(0, 0, 7.5));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));

  // Define Waypoints along the 3D trajectory
  // 0.00: Wide shot through the panoramic lab, core centered
  // 0.25: CrashVision swoop in close to angled viewing plane
  // 0.50: 90° rotation along horizon, exposing new laboratory vantage
  // 0.75: Architectural perspective looking down from above
  // 1.00: Pull back smoothly to frame centered spatial HUD
  const waypoints = useMemo(
    () => [
      { t: 0.0, pos: new THREE.Vector3(0, 0, 7.5), look: new THREE.Vector3(0, 0, 0) },
      { t: 0.25, pos: new THREE.Vector3(2.8, -0.6, 4.4), look: new THREE.Vector3(0.5, -0.2, 0) },
      { t: 0.5, pos: new THREE.Vector3(-3.2, 0.8, 4.0), look: new THREE.Vector3(0, 0, 0) },
      { t: 0.75, pos: new THREE.Vector3(0.2, 3.4, 5.0), look: new THREE.Vector3(0, 0.4, 0) },
      { t: 1.0, pos: new THREE.Vector3(0, -0.3, 7.0), look: new THREE.Vector3(0, -0.3, 0) },
    ],
    []
  );

  // Interpolate position and lookAt along spline waypoints
  const getSplineInterpolation = (progress: number) => {
    const p = Math.max(0, Math.min(1, progress));

    let prev = waypoints[0];
    let next = waypoints[waypoints.length - 1];

    for (let i = 0; i < waypoints.length - 1; i++) {
      if (p >= waypoints[i].t && p <= waypoints[i + 1].t) {
        prev = waypoints[i];
        next = waypoints[i + 1];
        break;
      }
    }

    const range = next.t - prev.t;
    const factor = range > 0 ? (p - prev.t) / range : 0;
    // Cubic smoothstep easing
    const easedFactor = factor * factor * (3 - 2 * factor);

    const targetPos = new THREE.Vector3().lerpVectors(prev.pos, next.pos, easedFactor);
    const targetLook = new THREE.Vector3().lerpVectors(prev.look, next.look, easedFactor);

    return { targetPos, targetLook };
  };

  useFrame((state) => {
    const { targetPos, targetLook } = getSplineInterpolation(scrollProgress);

    // Apply Real-Time Mouse Parallax (Pointer Damping)
    const mouseX = state.pointer.x * 0.45;
    const mouseY = state.pointer.y * 0.35;

    const finalTargetPos = new THREE.Vector3(
      targetPos.x + mouseX,
      targetPos.y + mouseY,
      targetPos.z
    );

    // Smooth lerp camera position
    currentPos.current.lerp(finalTargetPos, 0.055);
    camera.position.copy(currentPos.current);

    // Smooth lerp camera lookAt
    currentLookAt.current.lerp(targetLook, 0.06);
    camera.lookAt(currentLookAt.current);
  });

  return null;
};

export const SpatialScene: React.FC<SpatialSceneProps> = ({ scrollProgress }) => {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ fov: 45, position: [0, 0, 7.5], near: 0.1, far: 100 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      className="w-full h-full"
    >
      {/* 360° Photorealistic HDRI Skybox Environment */}
      <Environment
        files="/environments/photorealistic-lab.hdr"
        background={true}
        blur={0.06}
      />

      {/* Volumetric Studio & Directional Lights */}
      <ambientLight intensity={0.7} />
      <directionalLight
        position={[6, 8, 4]}
        intensity={2.2}
        color="#ffffff"
        castShadow
      />
      <pointLight position={[-6, -2, -2]} intensity={1.8} color="#60a5fa" />
      <pointLight position={[0, 5, 2]} intensity={1.5} color="#c084fc" />

      {/* 3D Scene Components */}
      <ReflectiveLabCore />
      <SpatialDust />

      {/* Scroll-Driven Spline Camera Controller */}
      <CameraRig scrollProgress={scrollProgress} />
    </Canvas>
  );
};

