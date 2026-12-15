import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface StudioIslandsCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  isDark: boolean;
}

interface MouseState {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
}

/**
 * Reusable 3D Architectural Island Group
 * Sculpted ceramic/porcelain stepped platforms, frosted glass lens, and brushed metallic accents.
 */
const ArchitecturalIsland: React.FC<{
  position: [number, number, number];
  rotation?: [number, number, number];
  variant: 'hero' | 'projects' | 'skills' | 'experience' | 'contact';
  isDark: boolean;
  mouseRef: React.MutableRefObject<MouseState>;
}> = ({ position, rotation = [0, 0, 0], variant, isDark, mouseRef }) => {
  const groupRef = useRef<THREE.Group>(null);
  const accentRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (groupRef.current) {
      // Subtle reaction to the mouse arrow
      const targetRotY = rotation[1] + mouseRef.current.x * 0.14;
      const targetRotX = rotation[0] - mouseRef.current.y * 0.08;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
    }
    if (accentRef.current) {
      accentRef.current.rotation.y += delta * 0.25;
      accentRef.current.position.y = 0.85 + Math.sin(t * 1.4) * 0.08;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.18;
      ringRef.current.rotation.x = Math.PI / 2.4 + Math.sin(t * 0.8) * 0.08;
    }
  });

  const baseColor = isDark ? '#141926' : '#ffffff';
  const stepColor = isDark ? '#1d2436' : '#f1f5f9';
  const accentColor =
    variant === 'hero'
      ? '#2563eb'
      : variant === 'projects'
      ? '#4f46e5'
      : variant === 'skills'
      ? '#059669'
      : variant === 'experience'
      ? '#0284c7'
      : '#3b82f6';

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.28}>
        {/* Primary Base Island Plinth */}
        <RoundedBox args={[4.4, 0.34, 3.0]} radius={0.14} smoothness={6} position={[0, -0.35, 0]}>
          <meshPhysicalMaterial
            color={baseColor}
            roughness={0.25}
            metalness={0.05}
            clearcoat={0.65}
            clearcoatRoughness={0.2}
          />
        </RoundedBox>

        {/* Secondary Offset Stepped Terrace */}
        <RoundedBox args={[3.1, 0.24, 2.1]} radius={0.1} smoothness={6} position={[0.45, -0.04, 0.2]}>
          <meshPhysicalMaterial
            color={stepColor}
            roughness={0.2}
            metalness={0.08}
            clearcoat={0.8}
            clearcoatRoughness={0.15}
          />
        </RoundedBox>

        {/* Frosted Glass Architectural Fin */}
        <RoundedBox args={[1.9, 1.35, 0.12]} radius={0.06} smoothness={4} position={[-0.7, 0.72, -0.35]} rotation={[0, 0.28, 0]}>
          <meshPhysicalMaterial
            color={isDark ? '#1e293b' : '#e0f2fe'}
            roughness={0.12}
            metalness={0.05}
            transmission={0.65}
            thickness={0.6}
            transparent
            opacity={0.72}
            clearcoat={1}
          />
        </RoundedBox>

        {/* Variant-Specific Sculptural Focal Object */}
        {variant === 'hero' && (
          <>
            <mesh ref={accentRef} position={[0.8, 0.85, 0.25]}>
              <icosahedronGeometry args={[0.58, 2]} />
              <meshPhysicalMaterial
                color={isDark ? '#60a5fa' : '#f8fafc'}
                roughness={0.08}
                metalness={0.9}
                clearcoat={1}
                envMapIntensity={1.6}
              />
            </mesh>
            <mesh ref={ringRef} position={[0.8, 0.85, 0.25]}>
              <torusGeometry args={[0.92, 0.025, 20, 80]} />
              <meshStandardMaterial color={accentColor} metalness={0.8} roughness={0.2} />
            </mesh>
          </>
        )}

        {variant === 'projects' && (
          <>
            <RoundedBox ref={accentRef} args={[0.9, 0.9, 0.9]} radius={0.16} smoothness={6} position={[0.75, 0.85, 0.2]}>
              <meshPhysicalMaterial
                color={accentColor}
                roughness={0.14}
                metalness={0.35}
                clearcoat={1}
              />
            </RoundedBox>
            <mesh ref={ringRef} position={[0.75, 0.85, 0.2]}>
              <torusGeometry args={[0.88, 0.02, 20, 80]} />
              <meshStandardMaterial color={isDark ? '#94a3b8' : '#334155'} metalness={0.85} roughness={0.18} />
            </mesh>
          </>
        )}

        {variant === 'skills' && (
          <group position={[0.55, 0.78, 0.2]}>
            <mesh ref={accentRef}>
              <torusKnotGeometry args={[0.42, 0.13, 100, 24]} />
              <meshPhysicalMaterial
                color={accentColor}
                roughness={0.15}
                metalness={0.75}
                clearcoat={1}
              />
            </mesh>
            <mesh ref={ringRef}>
              <torusGeometry args={[0.85, 0.02, 16, 72]} />
              <meshStandardMaterial color={isDark ? '#64748b' : '#94a3b8'} metalness={0.85} roughness={0.2} />
            </mesh>
          </group>
        )}

        {variant === 'experience' && (
          <group position={[0.6, 0.45, 0.15]}>
            {[0, 1, 2].map((step) => (
              <RoundedBox
                key={step}
                args={[0.48, 0.35 + step * 0.35, 0.48]}
                radius={0.07}
                smoothness={4}
                position={[(step - 1) * 0.62, step * 0.18, (1 - step) * 0.18]}
              >
                <meshPhysicalMaterial
                  color={step === 2 ? accentColor : stepColor}
                  roughness={0.18}
                  metalness={step === 2 ? 0.4 : 0.1}
                  clearcoat={0.9}
                />
              </RoundedBox>
            ))}
          </group>
        )}

        {variant === 'contact' && (
          <>
            <mesh ref={accentRef} position={[0.6, 0.85, 0.1]}>
              <sphereGeometry args={[0.52, 48, 48]} />
              <meshPhysicalMaterial
                color={isDark ? '#3b82f6' : '#e2e8f0'}
                roughness={0.06}
                metalness={0.92}
                clearcoat={1}
                envMapIntensity={1.8}
              />
            </mesh>
            <mesh ref={ringRef} position={[0.6, 0.85, 0.1]}>
              <torusGeometry args={[0.86, 0.022, 20, 80]} />
              <meshStandardMaterial color={accentColor} metalness={0.85} roughness={0.15} />
            </mesh>
          </>
        )}

        {/* Small Satellite Spheres */}
        <mesh position={[-1.45, 0.25, 0.85]}>
          <sphereGeometry args={[0.14, 24, 24]} />
          <meshStandardMaterial color={accentColor} roughness={0.2} metalness={0.5} />
        </mesh>
        <mesh position={[1.7, 0.15, -0.75]}>
          <sphereGeometry args={[0.1, 24, 24]} />
          <meshStandardMaterial color={isDark ? '#cbd5e1' : '#94a3b8'} roughness={0.15} metalness={0.8} />
        </mesh>
      </Float>
    </group>
  );
};

/**
 * Subtle Ambient Floating Geometric Motifs between Islands
 */
const FloatingStudioParticles: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 220;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 22;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 14;
      arr[i * 3 + 2] = -Math.random() * 38 + 4;
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.z += delta * 0.015;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        color={isDark ? '#60a5fa' : '#94a3b8'}
        transparent
        opacity={isDark ? 0.4 : 0.38}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

/**
 * Scroll-Driven Spline Camera & Mouse-Arrow Parallax Rig
 */
const CameraSplineRig: React.FC<{
  scrollProgressRef: React.MutableRefObject<number>;
  mouseRef: React.MutableRefObject<MouseState>;
}> = ({ scrollProgressRef, mouseRef }) => {
  const { camera } = useThree();

  // Smooth spline path gliding between the 5 3D islands as user scrolls 0 -> 1
  const { positionCurve, lookAtCurve } = useMemo(() => {
    const posPoints = [
      new THREE.Vector3(2.2, 1.3, 6.4),     // 0.00 - Hero (framed right of intro text)
      new THREE.Vector3(-2.6, 1.5, -2.2),   // 0.25 - Projects Island
      new THREE.Vector3(2.8, 1.1, -10.5),   // 0.50 - Skills Island
      new THREE.Vector3(-2.4, 1.8, -18.8),  // 0.75 - Experience & Education Island
      new THREE.Vector3(0.4, 1.2, -26.5),   // 1.00 - Contact Island
    ];
    const lookPoints = [
      new THREE.Vector3(1.5, 0.2, 0.0),
      new THREE.Vector3(-1.4, 0.1, -7.8),
      new THREE.Vector3(1.4, 0.1, -16.0),
      new THREE.Vector3(-1.2, 0.2, -24.0),
      new THREE.Vector3(0.0, 0.1, -32.0),
    ];

    return {
      positionCurve: new THREE.CatmullRomCurve3(posPoints, false, 'catmullrom', 0.5),
      lookAtCurve: new THREE.CatmullRomCurve3(lookPoints, false, 'catmullrom', 0.5),
    };
  }, []);

  const currentCamPos = useRef(new THREE.Vector3(2.2, 1.3, 6.4));
  const currentLookAt = useRef(new THREE.Vector3(1.5, 0.2, 0.0));
  const tempPos = useMemo(() => new THREE.Vector3(), []);
  const tempLook = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    // Damped mouse smoothing
    mouseRef.current.x = THREE.MathUtils.lerp(mouseRef.current.x, mouseRef.current.targetX, 0.06);
    mouseRef.current.y = THREE.MathUtils.lerp(mouseRef.current.y, mouseRef.current.targetY, 0.06);

    const t = Math.max(0, Math.min(1, scrollProgressRef.current));
    positionCurve.getPointAt(t, tempPos);
    lookAtCurve.getPointAt(t, tempLook);

    // Mouse parallax offset
    tempPos.x += mouseRef.current.x * 0.65;
    tempPos.y += mouseRef.current.y * 0.45;
    tempLook.x += mouseRef.current.x * 0.25;
    tempLook.y += mouseRef.current.y * 0.18;

    // Silky camera damping
    currentCamPos.current.lerp(tempPos, 0.07);
    currentLookAt.current.lerp(tempLook, 0.07);

    camera.position.copy(currentCamPos.current);
    camera.lookAt(currentLookAt.current);
  });

  return null;
};

export const StudioIslandsCanvas: React.FC<StudioIslandsCanvasProps> = ({
  scrollProgressRef,
  isDark,
}) => {
  const mouseRef = useRef<MouseState>({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      mouseRef.current.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  const fogColor = isDark ? '#090b10' : '#fafbfc';

  return (
    <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        camera={{ fov: 42, near: 0.1, far: 80, position: [2.2, 1.3, 6.4] }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <fog attach="fog" args={[fogColor, 10, 32]} />

        {/* Instant Procedural Studio Lighting Environment (Zero external network stalls) */}
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="circle" intensity={3.2} position={[0, 5, -9]} scale={10} color="#ffffff" />
            <Lightformer form="rect" intensity={2.2} position={[-6, 2, 2]} scale={[8, 4, 1]} color="#e0f2fe" />
            <Lightformer form="rect" intensity={1.8} position={[6, -1, 4]} scale={[8, 4, 1]} color="#ede9fe" />
          </group>
        </Environment>

        <ambientLight intensity={isDark ? 0.55 : 1.05} />
        <directionalLight position={[8, 12, 6]} intensity={isDark ? 1.4 : 1.8} color="#ffffff" />
        <directionalLight position={[-6, 4, -4]} intensity={0.8} color="#93c5fd" />

        {/* 5 Sculpted 3D Architectural Islands along the Scroll Path */}
        <ArchitecturalIsland
          position={[2.4, -0.35, 0]}
          rotation={[0.04, -0.35, 0]}
          variant="hero"
          isDark={isDark}
          mouseRef={mouseRef}
        />
        <ArchitecturalIsland
          position={[-2.4, -0.2, -8.2]}
          rotation={[0.05, 0.38, 0]}
          variant="projects"
          isDark={isDark}
          mouseRef={mouseRef}
        />
        <ArchitecturalIsland
          position={[2.4, -0.3, -16.2]}
          rotation={[0.04, -0.3, 0]}
          variant="skills"
          isDark={isDark}
          mouseRef={mouseRef}
        />
        <ArchitecturalIsland
          position={[-2.2, -0.1, -24.2]}
          rotation={[0.05, 0.35, 0]}
          variant="experience"
          isDark={isDark}
          mouseRef={mouseRef}
        />
        <ArchitecturalIsland
          position={[0.2, -0.3, -32.2]}
          rotation={[0.04, 0, 0]}
          variant="contact"
          isDark={isDark}
          mouseRef={mouseRef}
        />

        <FloatingStudioParticles isDark={isDark} />
        <CameraSplineRig scrollProgressRef={scrollProgressRef} mouseRef={mouseRef} />
      </Canvas>
    </div>
  );
};
