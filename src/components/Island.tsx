'use client'
import { useRef, useEffect } from 'react'
import * as THREE from 'three'

export default function Island() {
  const terrainRef = useRef<THREE.Mesh>()
  const textureLoader = new THREE.TextureLoader()

  // Ensure terrain is smooth
  useEffect(() => {
    if (terrainRef.current) {
      const geometry = terrainRef.current.geometry
      geometry.computeVertexNormals()
    }
  }, [])

  return (
    <group>
      {/* Island terrain with displacement map */}
      <mesh
        ref={terrainRef as any}
        position={[0, -2, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        castShadow
      >
        <planeGeometry args={[30, 30, 128, 128]} />
        <meshStandardMaterial
          displacementMap={textureLoader.load('/displacementMap.jpg')} // Add a displacement map in /public
          displacementScale={5}
          color="#6B8E23"
        />
      </mesh>

      {/* River */}
      <mesh position={[0, -1.8, -1]}>
        <planeGeometry args={[2, 14]} />
        <meshStandardMaterial
          color="blue"
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Ocean */}
      <mesh position={[0, -5, 0]}>
        <circleGeometry args={[50, 64]} />
        <meshStandardMaterial color="#1E90FF" />
      </mesh>
    </group>
  )
}