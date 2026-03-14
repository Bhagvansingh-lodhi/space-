// src/three/MarsPlanet.tsx
import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sphere, Stars, Float, Sparkles, Ring, Trail } from '@react-three/drei'
import * as THREE from 'three'

/* ─── Crater helper ──────────────────────────────────────────── */
interface CraterProps {
  position: [number, number, number]
  radius: number
}

const Crater: React.FC<CraterProps> = ({ position, radius }) => (
  <mesh position={position}>
    <sphereGeometry args={[radius, 16, 16]} />
    <meshStandardMaterial
      color="#8b3a0f"
      roughness={1}
      metalness={0}
      transparent
      opacity={0.6}
    />
  </mesh>
)

/* ─── Dust storm orbital ring ────────────────────────────────── */
const DustRing: React.FC = () => {
  const ref = useRef<THREE.Mesh>(null)

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * 0.12
  })

  return (
    <mesh ref={ref} rotation={[Math.PI / 2.4, 0.2, 0]}>
      <torusGeometry args={[2.55, 0.06, 8, 120]} />
      <meshStandardMaterial
        color="#e8724a"
        transparent
        opacity={0.22}
        roughness={1}
        emissive="#c1440e"
        emissiveIntensity={0.4}
      />
    </mesh>
  )
}

/* ─── Main component ─────────────────────────────────────────── */
const MarsPlanet: React.FC = () => {
  const marsRef   = useRef<THREE.Mesh>(null)
  const atmoRef   = useRef<THREE.Mesh>(null)
  const glowRef   = useRef<THREE.Mesh>(null)

  /* Procedural bump texture for surface variation */
  const marsMaterial = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 256
    const ctx = canvas.getContext('2d')!

    // Base red-orange mars colour
    const grad = ctx.createLinearGradient(0, 0, 512, 256)
    grad.addColorStop(0,   '#c1440e')
    grad.addColorStop(0.3, '#a33a0c')
    grad.addColorStop(0.6, '#c85d1e')
    grad.addColorStop(1,   '#b34010')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, 512, 256)

    // Dark highland patches
    const patches = [
      { x: 80,  y: 60,  r: 55 },
      { x: 300, y: 100, r: 70 },
      { x: 420, y: 180, r: 45 },
      { x: 160, y: 190, r: 60 },
      { x: 240, y: 50,  r: 40 },
    ]
    patches.forEach(({ x, y, r }) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, 'rgba(80,25,5,0.55)')
      g.addColorStop(1, 'rgba(80,25,5,0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, 512, 256)
    })

    // Light Hellas basin
    const hellas = ctx.createRadialGradient(380, 200, 0, 380, 200, 50)
    hellas.addColorStop(0, 'rgba(220,120,60,0.4)')
    hellas.addColorStop(1, 'rgba(220,120,60,0)')
    ctx.fillStyle = hellas
    ctx.fillRect(0, 0, 512, 256)

    const texture = new THREE.CanvasTexture(canvas)
    return new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.82,
      metalness: 0.04,
      emissive: new THREE.Color('#3a0f02'),
      emissiveIntensity: 0.18,
    })
  }, [])

  /* Atmosphere material */
  const atmosMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#ff8c42'),
        transparent: true,
        opacity: 0.12,
        roughness: 0.2,
        side: THREE.FrontSide,
      }),
    []
  )

  /* Outer glow material */
  const glowMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#ff5522'),
        transparent: true,
        opacity: 0.045,
        roughness: 1,
        side: THREE.BackSide,
      }),
    []
  )

  useFrame((_, delta) => {
    if (marsRef.current)  marsRef.current.rotation.y  += delta * 0.08
    if (atmoRef.current)  atmoRef.current.rotation.y  += delta * 0.05
    if (glowRef.current)  glowRef.current.rotation.y  += delta * 0.03
  })

  return (
    <group>
      {/* ── Starfield ── */}
      <Stars
        radius={140}
        depth={70}
        count={7000}
        factor={4.5}
        saturation={0.1}
        fade
        speed={0.6}
      />

      {/* ── Ambient warm space particles ── */}
      <Sparkles
        count={180}
        scale={18}
        size={1.8}
        speed={0.3}
        color="#ff6b35"
        opacity={0.55}
      />

      {/* ── Floating planet group ── */}
      <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.6}>

        {/* Outer glow shell */}
        <Sphere ref={glowRef} args={[2.4, 48, 48]}>
          <primitive object={glowMaterial} attach="material" />
        </Sphere>

        {/* Mars surface */}
        <Sphere ref={marsRef} args={[2, 64, 64]}>
          <primitive object={marsMaterial} attach="material" />
        </Sphere>

        {/* Craters */}
        <Crater position={[1.6,  1.1,  0.8]}  radius={0.18} />
        <Crater position={[-1.4, 0.8,  1.2]}  radius={0.13} />
        <Crater position={[0.6, -1.6,  1.4]}  radius={0.22} />
        <Crater position={[1.2,  0.2, -1.7]}  radius={0.15} />
        <Crater position={[-0.8,-1.2, -1.5]}  radius={0.10} />

        {/* North polar ice cap */}
        <mesh position={[0, 2.01, 0]} rotation={[0, 0, 0]}>
          <sphereGeometry args={[0.38, 24, 24, 0, Math.PI * 2, 0, 0.4]} />
          <meshStandardMaterial
            color="#e8dfd0"
            roughness={0.5}
            metalness={0.1}
            transparent
            opacity={0.85}
            emissive="#ffffff"
            emissiveIntensity={0.08}
          />
        </mesh>

        {/* South polar ice cap */}
        <mesh position={[0, -2.01, 0]} rotation={[Math.PI, 0, 0]}>
          <sphereGeometry args={[0.28, 24, 24, 0, Math.PI * 2, 0, 0.3]} />
          <meshStandardMaterial
            color="#d8d0c4"
            roughness={0.5}
            metalness={0.1}
            transparent
            opacity={0.7}
            emissive="#ffffff"
            emissiveIntensity={0.05}
          />
        </mesh>

        {/* Atmosphere haze */}
        <Sphere ref={atmoRef} args={[2.08, 48, 48]}>
          <primitive object={atmosMaterial} attach="material" />
        </Sphere>

        {/* Dust storm ring */}
        <DustRing />

      </Float>

      {/* ── Lighting ── */}
      {/* Key light — the Sun (off to the side) */}
      <directionalLight
        position={[8, 4, 6]}
        intensity={2.6}
        color="#fff5e0"
        castShadow
      />
      {/* Warm fill from front */}
      <pointLight position={[4, 2, 5]}   intensity={1.2} color="#ff7a40" />
      {/* Subtle rim light from behind */}
      <pointLight position={[-6, -2, -4]} intensity={0.6} color="#ff3300" />
      {/* Cool ambient so dark side isn't pure black */}
      <ambientLight intensity={0.22} color="#1a0a30" />
    </group>
  )
}

export default MarsPlanet