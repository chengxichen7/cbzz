"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/**
 * Procedural celadon tea bowl + drifting gold dust.
 * No model files needed. Swap <Bowl /> for a loaded .glb later if you like.
 */
function Bowl() {
  const group = useRef<THREE.Group>(null);
  const geometry = useMemo(() => {
    // Profile of a Song-style bowl: foot ring, flared body, thin lip.
    const pts: THREE.Vector2[] = [];
    const profile: [number, number][] = [
      [0, -0.95],
      [0.28, -0.95],
      [0.3, -0.82],
      [0.36, -0.8],
      [0.6, -0.55],
      [0.9, -0.15],
      [1.08, 0.28],
      [1.16, 0.62],
      [1.17, 0.66],
      [1.13, 0.64],
      [1.05, 0.3],
      [0.86, -0.12],
      [0.56, -0.5],
      [0.34, -0.68],
      [0, -0.72],
    ];
    for (const [x, y] of profile) pts.push(new THREE.Vector2(x, y));
    const curve = new THREE.SplineCurve(pts);
    const smooth = curve.getPoints(90);
    const g = new THREE.LatheGeometry(smooth, 128);
    g.computeVertexNormals();
    return g;
  }, []);

  const { pointer } = useThree();
  useFrame((state, dt) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    const targetX = -0.35 + pointer.y * 0.18;
    const targetZ = pointer.x * 0.12;
    group.current.rotation.y += dt * 0.25;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.04);
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, targetZ, 0.04);
    group.current.position.y = Math.sin(t * 0.6) * 0.06;
  });

  return (
    <group ref={group} rotation={[-0.35, 0, 0]} scale={0.78} position={[0.2, -0.1, 0]}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#9dbfae"
          roughness={0.22}
          metalness={0}
          clearcoat={1}
          clearcoatRoughness={0.18}
          sheen={0.6}
          sheenColor="#d9eadf"
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Tea surface inside the bowl */}
      <mesh position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1.0, 96]} />
        <meshPhysicalMaterial color="#5a3b1e" roughness={0.05} clearcoat={1} transmission={0.1} />
      </mesh>
    </group>
  );
}

function GoldDust({ count = 220 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    // Deterministic pseudo-random spread (same layout every render).
    let seed = 7;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (rand() - 0.5) * 9;
      arr[i * 3 + 1] = (rand() - 0.5) * 6;
      arr[i * 3 + 2] = (rand() - 0.5) * 4 - 1;
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#e3c87a" size={0.035} sizeAttenuation transparent opacity={0.7} depthWrite={false} />
    </points>
  );
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.35} color="#cfd8d0" />
      <directionalLight position={[4, 6, 3]} intensity={2.2} color="#fff4dc" castShadow />
      <directionalLight position={[-5, 2, -2]} intensity={0.9} color="#8fb3a0" />
      <spotLight position={[0, -4, 4]} intensity={1.2} color="#c9a553" angle={0.6} penumbra={1} />
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0.7, 6], fov: 30 }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
      style={{ background: "transparent" }}
    >
      <Lights />
      <Bowl />
      <GoldDust />
    </Canvas>
  );
}
