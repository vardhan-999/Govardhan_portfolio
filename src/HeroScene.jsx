import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'

function FloatingGeometry({ active, interactionRef }) {
  const knot = useRef(null)
  const companion = useRef(null)
  const particles = useRef([])
  const spread = useRef(0)
  const orbitPoints = Array.from({ length: 16 }, (_, index) => {
    const angle = (index / 16) * Math.PI * 2
    const radius = 1.15 + (index % 3) * 0.13
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius * 0.76,
      z: (index % 4) * 0.12 - 0.18,
      size: 0.035 + (index % 3) * 0.012,
    }
  })

  useFrame((_, delta) => {
    const { x, y, hovered } = interactionRef.current
    const isInteracting = active && hovered
    const targetSpread = isInteracting ? 1 : 0
    spread.current += (targetSpread - spread.current) * Math.min(delta * 5, 1)

    if (knot.current && active) {
      knot.current.rotation.x += delta * (isInteracting ? 0.9 : 0.13)
      knot.current.rotation.y += delta * (isInteracting ? 1.1 : 0.22)
      knot.current.position.x += ((isInteracting ? 1.65 + x * 0.25 : 1.45) - knot.current.position.x) * Math.min(delta * 4, 1)
      knot.current.position.y += ((isInteracting ? 0.45 - y * 0.2 : 0.25) - knot.current.position.y) * Math.min(delta * 4, 1)
    }

    if (companion.current && active) {
      companion.current.rotation.y += delta * (isInteracting ? 0.9 : 0.12)
      companion.current.position.x += ((isInteracting ? -1.7 + x * 0.2 : -1.45) - companion.current.position.x) * Math.min(delta * 4, 1)
    }

    particles.current.forEach((particle, index) => {
      if (!particle) return
      const point = orbitPoints[index]
      const amount = spread.current
      particle.position.set(
        point.x * (1 + amount * 0.9) + x * amount * 0.18,
        point.y * (1 + amount * 0.9) - y * amount * 0.18,
        point.z + amount * 0.25,
      )
      if (active) {
        particle.rotation.x += delta * (0.25 + amount)
        particle.rotation.y += delta * (0.35 + amount)
      }
      particle.scale.setScalar(point.size * (1 + amount * 1.8))
    })
  })

  return (
    <>
      <ambientLight intensity={1.5} />
      <directionalLight position={[4, 5, 5]} intensity={2.5} />
      <pointLight position={[-3, -2, 3]} intensity={2} color="#ff3048" />
      <Float speed={active ? 1.1 : 0} rotationIntensity={active ? 0.25 : 0} floatIntensity={active ? 0.65 : 0}>
        <mesh ref={knot} position={[1.45, 0.25, -0.5]}>
          <torusKnotGeometry args={[0.8, 0.075, 128, 16, 2, 3]} />
          <meshStandardMaterial color="#ff3048" metalness={0.75} roughness={0.22} wireframe />
        </mesh>
      </Float>
      <Float speed={active ? 1.6 : 0} rotationIntensity={active ? 0.35 : 0} floatIntensity={active ? 0.9 : 0}>
        <mesh ref={companion} position={[-1.45, -1.25, 0.2]} rotation={[0.4, 0.3, 0]}>
          <icosahedronGeometry args={[0.34, 1]} />
          <meshStandardMaterial color="#ffffff" metalness={0.7} roughness={0.28} wireframe />
        </mesh>
      </Float>
      {orbitPoints.map((point, index) => (
        <mesh
          key={index}
          ref={mesh => { particles.current[index] = mesh }}
          position={[point.x, point.y, point.z]}
          scale={point.size}
        >
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color="#ff5265" wireframe />
        </mesh>
      ))}
    </>
  )
}

export default function HeroScene({ active, interactionRef }) {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]} gl={{ alpha: true, antialias: true }}>
      <FloatingGeometry active={active} interactionRef={interactionRef} />
    </Canvas>
  )
}
