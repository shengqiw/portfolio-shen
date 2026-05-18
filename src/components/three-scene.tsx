'use client'

import React, { useMemo, useRef } from 'react'
import { Canvas, useFrame, extend, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import {
  ConeGeometry,
  CylinderGeometry,
  TubeGeometry,
  PlaneGeometry
} from 'three'
import { OrbitControls } from '@react-three/drei'

// Extend R3F’s JSX namespace with Three.js geometry constructors.
extend({ ConeGeometry, CylinderGeometry, TubeGeometry, PlaneGeometry })

/* ───────────────────────────── Snowfall ───────────────────────────── */
/**
 * Snowfall: an instanced mesh that simulates falling snow.
 */
function Snowfall() {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const count = 500
  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 0] = Math.random() * 60 - 30
      positions[i * 3 + 1] = Math.random() * 20 + 5
      positions[i * 3 + 2] = Math.random() * 60 - 30
    }
    return positions
  }, [count])
  const dummy = useMemo(() => new THREE.Object3D(), [])
  
  useFrame((state, delta) => {
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] -= delta * 2
      if (positions[i * 3 + 1] < 0.5) {
        positions[i * 3 + 1] = Math.random() * 5 + 10
      }
      dummy.position.set(
        positions[i * 3 + 0],
        positions[i * 3 + 1],
        positions[i * 3 + 2]
      )
      dummy.rotation.y += delta * 0.5
      dummy.updateMatrix()
      meshRef.current?.setMatrixAt(i, dummy.matrix)
    }
    if (meshRef.current) {
      meshRef.current.instanceMatrix.needsUpdate = true
    }
  })
  
  return (
    <instancedMesh
      ref={meshRef as React.MutableRefObject<THREE.InstancedMesh>}
      args={[null, null, count] as any}>
      <circleGeometry args={[0.1, 6]} />
      <meshBasicMaterial color="white" side={THREE.DoubleSide} />
    </instancedMesh>
  )
}

/* ───────────────────────────── Tree ───────────────────────────── */
/**
 * Tree: a simple tree with a cylindrical trunk and a conical canopy.
 */
function Tree({ position }: { position: THREE.Vector3 }) {
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh castShadow>
        <cylinderGeometry args={[0.3, 0.3, 2, 8]} />
        <meshStandardMaterial color="#8B4513" />
      </mesh>
      {/* Canopy */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <coneGeometry args={[1.5, 3, 8]} />
        <meshStandardMaterial color="green" />
      </mesh>
    </group>
  )
}

/* ───────────────────────────── Mountain Peak ───────────────────────────── */
/**
 * MountainPeak: a gray cone representing a mountain.
 * The cone is built with its base at y=0 and apex at y = height.
 */
function MountainPeak({
  center,
  height,
  radius,
  color
}: {
  center: THREE.Vector3
  height: number
  radius: number
  color: string
}) {
  return (
    <mesh
      position={[center.x, 0, center.z]}
      receiveShadow
      castShadow>
      <coneGeometry args={[radius, height, 32]} />
      <meshPhongMaterial color={color} />
    </mesh>
  )
}

/* ───────────────────────────── Snow Cap ───────────────────────────── */
/**
 * SnowCap: a cone placed on top of the mountain that covers the peak.
 * Its geometry is modified (jittered) at the base vertices to create jagged edges.
 */
function SnowCap({
  mountainHeight,
  mountainRadius
}: {
  mountainHeight: number
  mountainRadius: number
}) {
  // The snow cap covers roughly the top 30% of the mountain.
  const sHeight = mountainHeight * 0.3
  const sRadius = mountainRadius * 0.6
  const snowGeometry = useMemo(() => {
    const geometry = new THREE.ConeGeometry(sRadius, sHeight, 32, 1)
    const posAttr = geometry.attributes.position
    const positions = posAttr.array as Float32Array
    // For vertices near the base (y near 0), add a small random offset.
    for (let i = 0; i < positions.length; i += 3) {
      if (Math.abs(positions[i + 1]) < 0.001) {
        positions[i] += (Math.random() - 0.5) * 1
        positions[i + 2] += (Math.random() - 0.5) * 1
      }
    }
    posAttr.needsUpdate = true
    geometry.computeVertexNormals()
    return geometry
  }, [sRadius, sHeight])
  return (
    <mesh geometry={snowGeometry} castShadow>
      <meshPhongMaterial color="white" />
    </mesh>
  )
}

/* ───────────────────────────── Trees For Mountain ───────────────────────────── */
/**
 * TreesForMountain: scatter trees on a mountain by computing surface height on a cone.
 * For a perfect cone the surface satisfies: y = mountainHeight * (1 - r/mountainRadius).
 */
function TreesForMountain({
  center,
  mountainHeight,
  mountainRadius,
  treeCount
}: {
  center: THREE.Vector3
  mountainHeight: number
  mountainRadius: number
  treeCount: number
}) {
  const trees = []
  // Choose positions between a minimum and near the mountain's edge.
  const minR = mountainRadius * 0.3
  const maxR = mountainRadius * 0.95
  for (let i = 0; i < treeCount; i++) {
    const r = minR + Math.random() * (maxR - minR)
    const theta = Math.random() * Math.PI * 2
    const x = r * Math.cos(theta)
    const z = r * Math.sin(theta)
    // Compute the height on the mountain’s surface (linear drop-off).
    const y = mountainHeight * (1 - r / mountainRadius)
    // Absolute position is the mountain center offset by (x, y, z)
    const pos = new THREE.Vector3(center.x + x, y, center.z + z)
    trees.push(<Tree key={i} position={pos} />)
  }
  return <group>{trees}</group>
}

/* ───────────────────────────── River ───────────────────────────── */
/**
 * River: a tube geometry that follows a curve along the mountain surface.
 * The curve is defined relative to the mountain's center.
 */
function River({
  center,
  mountainHeight,
  mountainRadius
}: {
  center: THREE.Vector3
  mountainHeight: number
  mountainRadius: number
}) {
  // Define points relative to the mountain's center.
  // The apex of the mountain is at (0, mountainHeight, 0) relative to center.
  const p0 = new THREE.Vector3(0, mountainHeight, 0)
  const p1 = new THREE.Vector3(5, mountainHeight * (1 - 5 / mountainRadius), 3)
  const p2 = new THREE.Vector3(10, mountainHeight * (1 - 10 / mountainRadius), 6)
  const p3 = new THREE.Vector3(15, mountainHeight * (1 - 15 / mountainRadius), 5)
  const p4 = new THREE.Vector3(mountainRadius, 0, 0) // reaches ground level
  // Shift points by the mountain center.
  const curvePoints = [p0, p1, p2, p3, p4].map((p) => p.add(center))
  const curve = new THREE.CatmullRomCurve3(curvePoints)
  const riverGeometry = new THREE.TubeGeometry(curve, 50, 1.5, 16, false)
  
  return (
    <mesh geometry={riverGeometry} receiveShadow castShadow>
      <meshPhongMaterial color="#1E90FF" transparent opacity={0.7} />
    </mesh>
  )
}

/* ───────────────────────────── MountainLeft (with river, snow cap, trees) ───────────────────────────── */
function MountainLeft() {
  const center = new THREE.Vector3(-15, 0, 0)
  const mountainHeight = 40
  const mountainRadius = 20
  return (
    <group>
      <MountainPeak center={center} height={mountainHeight} radius={mountainRadius} color="gray" />
      {/* Snow cap: position it so its apex exactly meets the mountain’s apex */}
      <group position={[center.x, mountainHeight - mountainHeight * 0.3, center.z]}>
        <SnowCap mountainHeight={mountainHeight} mountainRadius={mountainRadius} />
      </group>
      <TreesForMountain
        center={center}
        mountainHeight={mountainHeight}
        mountainRadius={mountainRadius}
        treeCount={15}
      />
      <River center={center} mountainHeight={mountainHeight} mountainRadius={mountainRadius} />
    </group>
  )
}

/* ───────────────────────────── MountainRight (without river/snow cap) ───────────────────────────── */
function MountainRight() {
  const center = new THREE.Vector3(15, 0, 0)
  const mountainHeight = 35
  const mountainRadius = 25
  return (
    <group>
      <MountainPeak center={center} height={mountainHeight} radius={mountainRadius} color="gray" />
      <TreesForMountain
        center={center}
        mountainHeight={mountainHeight}
        mountainRadius={mountainRadius}
        treeCount={20}
      />
    </group>
  )
}

/* ───────────────────────────── SceneBackground ───────────────────────────── */
function SceneBackground() {
  const { scene } = useThree()
  scene.background = new THREE.Color('skyblue')
  return null
}

/* ───────────────────────────── HomePage ───────────────────────────── */
export function HomePage() {
  return (
    <div style={{ height: '100vh', width: '100vw' }}>
      <Canvas camera={{ position: [0, 50, 100], fov: 50 }}>
        <OrbitControls />
        <SceneBackground />
        {/* Lighting */}
        <ambientLight intensity={0.6} />
        <directionalLight
          castShadow
          position={[30, 50, 30]}
          intensity={1}
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        {/* Mountains (multi-peak) */}
        <MountainLeft />
        <MountainRight />
        {/* Snowfall over the scene */}
        <Snowfall />
      </Canvas>
    </div>
  )
}