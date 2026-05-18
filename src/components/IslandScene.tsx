'use client'
// components/IslandScene.tsx
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

//
// COMPONENT: IslandTerrain
// This mesh uses a PlaneGeometry that is rotated and then its vertices are displaced
// to form an island with a single sharp, tall peak at the center.
// Everywhere outside the peak, the terrain is flat.
function IslandTerrain() {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    // Create a 100x100 plane centered at (0, 0)
    const width = 100,
      height = 100,
      segments = 128;
    const planeGeo = new THREE.PlaneGeometry(width, height, segments, segments);
    planeGeo.rotateX(-Math.PI / 2); // Rotate to make the plane horizontal

    const positions = planeGeo.attributes.position.array as any;
    // Define the peak parameters:
    // peakRadius: radius within which the sharp peak appears
    // maxAmplitude: maximum height of the peak at the center
    const peakRadius = 20;
    const maxAmplitude = 25;
    
    for (let i = 0; i < positions.length; i += 3) {
      const x = positions[i];
      // positions[i+1] is y (height) and positions[i+2] is z
      const z = positions[i + 2];
      const dist = Math.sqrt(x * x + z * z);

      let y = 0;
      if (dist < peakRadius) {
        // Create a sharp, tall peak using a quadratic falloff.
        y = maxAmplitude * Math.pow(1 - dist / peakRadius, 2);
      }
      // Outside the peak region, the island is flat.
      positions[i + 1] = y;
    }
    planeGeo.computeVertexNormals();
    return planeGeo;
  }, []);

  return (
    <mesh ref={meshRef} geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial color="#228B22" />
    </mesh>
  );
}

//
// COMPONENT: River
// A custom curve for the river that flows from near the mountain peak to the ocean.
function River() {
  class RiverCurve extends THREE.Curve<THREE.Vector3> {
    constructor(public scale = 1) {
      super();
    }
    getPoint(t: number, optionalTarget = new THREE.Vector3()) {
      // A simple circular curve
      const x = 10 * Math.sin(t * Math.PI * 2);
      const y = 5 * (1 - t); // descending vertically
      const z = 10 * Math.cos(t * Math.PI * 2);
      return optionalTarget.set(x, y, z).multiplyScalar(this.scale);
    }
  }

  const riverRef = useRef<THREE.Mesh>(null);
  const riverCurve = useMemo(() => new RiverCurve(1), []);
  const geometry = useMemo(() => new THREE.TubeGeometry(riverCurve, 64, 0.3, 8, false), [riverCurve]);

  return (
    <mesh ref={riverRef} geometry={geometry} castShadow>
      <meshStandardMaterial color="#1E90FF" transparent opacity={0.8} />
    </mesh>
  );
}

//
// COMPONENT: Ocean
// The ocean is now represented as a large circular mesh (using CircleGeometry) instead of a square.
function Ocean() {
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, 0, 0]} receiveShadow>
      <circleGeometry args={[250, 64]} /> 
      <meshStandardMaterial color="#1E90FF" transparent opacity={0.6} />
    </mesh>
  );
}

//
// COMPONENT: Snowflakes
// Generates falling snow that resets once it reaches the ground.
function Snowflakes() {
  const count = 1000;
  const particlesRef = useRef<THREE.Points>(null);

  const particlePositions = useMemo(() => {
    const positions: number[] = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 100;
      const y = Math.random() * 50 + 20;
      const z = (Math.random() - 0.5) * 100;
      positions.push(x, y, z);
    }
    return new Float32Array(positions);
  }, [count]);

  useFrame((state, delta) => {
    const positions = particlesRef.current!.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < positions.length; i += 3) {
      positions[i + 1] -= delta * 2; // Falling speed
      if (positions[i + 1] < 0) {
        positions[i + 1] = Math.random() * 50 + 20;
      }
    }
    particlesRef.current!.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlePositions.length / 3}
          array={particlePositions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color="white" size={0.5} />
    </points>
  );
}

//
// COMPONENT: IslandScene
// Combines all the above components inside a Canvas.
// OrbitControls are provided with angle and zoom limits.
export default function IslandScene() {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 20, 50], fov: 60 }}
      style={{ height: "100vh", width: "100vw" }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight
        castShadow
        position={[50, 50, 25]}
        intensity={1}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />

      <IslandTerrain />
      <River />
      <Ocean />
      <Snowflakes />

      <OrbitControls
        minPolarAngle={0}
        maxPolarAngle={Math.PI}
        minDistance={20}
        maxDistance={150}
      />
    </Canvas>
  );
}