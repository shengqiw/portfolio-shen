'use client'
import { useRef, useEffect } from 'react'
import * as THREE from 'three'

export default function Snowflakes() {
  const groupRef = useRef<THREE.Mesh>()
  const snowflakes = Array.from({ length: 500 }, () => ({
    position: [
      (Math.random() - 0.5) * 50, // Spread randomly on the x-axis
      Math.random() * 50, // Random height
      (Math.random() - 0.5) * 50, // Spread randomly on the z-axis
    ],
    size: Math.random() * 0.3 + 0.05, // Random size
  }))

  // Animate the falling snow
  useEffect(() => {
    const interval = setInterval(() => {
      if (groupRef.current) {
        groupRef.current?.children.forEach((snowflake: any) => {
          snowflake.position.y -= 0.1
          if (snowflake.position.y < 0) {
            snowflake.position.y = Math.random() * 50
          }
        })
      }
    }, 16) // 60 FPS
    return () => clearInterval(interval)
  }, [])

  return (
    <group ref={groupRef as any}>
      {snowflakes.map(({ position, size }, idx) => (
        <mesh key={idx} position={position as any}>
          <sphereGeometry args={[size, 10, 10]} />
          <meshStandardMaterial color="white" />
        </mesh>
      ))}
    </group>
  )
}