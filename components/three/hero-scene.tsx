'use client';

import * as React from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Stars, Sphere, MeshDistortMaterial } from '@react-three/drei';
import type { Group, Mesh } from 'three';
import { MathUtils, CatmullRomCurve3, Vector3 } from 'three';

/** Stylized low-poly airplane (built from primitives — zero asset weight). */
function Airplane({ scale = 1 }: { scale?: number }) {
  return (
    <group scale={scale}>
      {/* fuselage */}
      <mesh castShadow>
        <capsuleGeometry args={[0.18, 1.5, 8, 16]} />
        <meshStandardMaterial color="#F4F6FB" metalness={0.6} roughness={0.25} />
      </mesh>
      {/* main wings */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <boxGeometry args={[1.8, 0.04, 0.45]} />
        <meshStandardMaterial color="#C9D4F4" metalness={0.7} roughness={0.2} />
      </mesh>
      {/* tail wings */}
      <mesh position={[0, -0.65, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <boxGeometry args={[0.7, 0.03, 0.2]} />
        <meshStandardMaterial color="#C9D4F4" metalness={0.7} roughness={0.2} />
      </mesh>
      {/* vertical stabilizer */}
      <mesh position={[0, -0.65, 0.12]}>
        <boxGeometry args={[0.03, 0.25, 0.3]} />
        <meshStandardMaterial color="#C9D4F4" metalness={0.7} roughness={0.2} />
      </mesh>
      {/* engine glow */}
      <mesh position={[0, -0.85, 0]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial
          color="#6EA8FE"
          emissive="#6EA8FE"
          emissiveIntensity={2.2}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

/** Soft floating cloud puff from a few overlapping spheres. */
function Cloud({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      {[
        [0, 0, 0],
        [0.7, 0.1, 0],
        [-0.6, -0.05, 0.1],
        [0.3, 0.3, -0.2],
        [-0.3, 0.25, 0.15],
      ].map(([x, y, z], i) => (
        <mesh key={i} position={[x, y, z]}>
          <sphereGeometry args={[0.55 - i * 0.04, 12, 12]} />
          <meshStandardMaterial
            color="#FFFFFF"
            transparent
            opacity={0.22}
            roughness={1}
            emissive="#C9D4F4"
            emissiveIntensity={0.08}
          />
        </mesh>
      ))}
    </group>
  );
}

/** Drifting cloud field — clouds move horizontally and wrap. */
function CloudField() {
  const ref = React.useRef<Group>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.children.forEach((c) => {
      c.position.x -= delta * 0.25;
      if (c.position.x < -10) c.position.x = 10;
    });
  });
  const clouds = React.useMemo(
    () =>
      Array.from({ length: 7 }).map((_, i) => ({
        position: [
          MathUtils.randFloat(-9, 9),
          MathUtils.randFloat(-2.5, 2.8),
          MathUtils.randFloat(-3, 1),
        ] as [number, number, number],
        scale: MathUtils.randFloat(0.7, 1.6),
        key: i,
      })),
    [],
  );
  return (
    <group ref={ref}>
      {clouds.map((c) => (
        <Cloud key={c.key} position={c.position} scale={c.scale} />
      ))}
    </group>
  );
}

/** Glowing distorted globe — abstract earth, not a textured map (faster + on-brand). */
function Globe() {
  const ref = React.useRef<Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.08;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.4}>
      <group position={[3.2, -0.3, -1]}>
        {/* core */}
        <Sphere ref={ref} args={[1.6, 64, 64]}>
          <MeshDistortMaterial
            color="#1E3A8A"
            emissive="#2240A8"
            emissiveIntensity={0.45}
            distort={0.18}
            speed={1.2}
            roughness={0.35}
            metalness={0.55}
          />
        </Sphere>
        {/* atmosphere */}
        <Sphere args={[1.78, 32, 32]}>
          <meshBasicMaterial
            color="#6EA8FE"
            transparent
            opacity={0.12}
            side={1}
            toneMapped={false}
          />
        </Sphere>
        {/* highlight ring */}
        <mesh rotation={[Math.PI / 2.4, 0, 0]}>
          <torusGeometry args={[1.95, 0.012, 16, 100]} />
          <meshBasicMaterial color="#A78BFA" toneMapped={false} />
        </mesh>
      </group>
    </Float>
  );
}

/** Airplane following a curved flight path. */
function FlightPath() {
  const ref = React.useRef<Group>(null);
  const curve = React.useMemo(
    () =>
      new CatmullRomCurve3(
        [
          new Vector3(-6, -1.8, 1),
          new Vector3(-2.5, 0.4, 0),
          new Vector3(0.5, 1.8, -0.5),
          new Vector3(3.5, 1.0, 0),
          new Vector3(6.5, 2.2, 1),
        ],
        false,
        'catmullrom',
        0.5,
      ),
    [],
  );

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = (clock.elapsedTime * 0.07) % 1;
    const point = curve.getPoint(t);
    const tangent = curve.getTangent(t);
    ref.current.position.copy(point);
    ref.current.lookAt(point.x + tangent.x, point.y + tangent.y, point.z + tangent.z);
    ref.current.rotateX(Math.PI / 2);
  });

  return (
    <group ref={ref}>
      <Airplane scale={0.55} />
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      className="!absolute inset-0"
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 5, 5]} intensity={1.1} color="#FFFFFF" />
      <pointLight position={[-4, -2, 2]} intensity={1.6} color="#A78BFA" />
      <pointLight position={[4, 2, -2]} intensity={1.4} color="#22D3EE" />

      <Stars radius={50} depth={50} count={1500} factor={3} fade speed={0.4} />
      <CloudField />
      <Globe />
      <FlightPath />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.25}
        enableRotate={false}
      />
    </Canvas>
  );
}
