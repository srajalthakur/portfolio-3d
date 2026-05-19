'use client'

import { Canvas, useFrame } from '@react-three/fiber'
import { 
  OrbitControls, 
  PerspectiveCamera, 
  MeshDistortMaterial,
  Float
} from '@react-three/drei'
import { useRef, useEffect, useState, Suspense, useMemo } from 'react'
import * as THREE from 'three'

// Particle System
function Particles({ count = 1000 }) {
  const points = useRef()
  
  const particlesPosition = useMemo(() => {
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 10
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10
    }
    return positions
  }, [count])

  useFrame((state) => {
    if (points.current) {
      points.current.rotation.y = state.clock.elapsedTime * 0.05
      points.current.rotation.x = state.clock.elapsedTime * 0.03
    }
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particlesPosition.length / 3}
          array={particlesPosition}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03}
        color="#60a5fa"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

// Holographic Code Stream
function CodeStream({ position, delay = 0 }) {
  const ref = useRef()
  
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = -3 + ((state.clock.elapsedTime * 2 + delay) % 6)
      ref.current.material.opacity = Math.sin(state.clock.elapsedTime * 2 + delay) * 0.5 + 0.5
    }
  })

  return (
    <mesh ref={ref} position={position}>
      <planeGeometry args={[0.05, 1]} />
      <meshBasicMaterial color="#00ff88" transparent opacity={0.8} />
    </mesh>
  )
}

// Animated Workspace
function DeveloperWorkspace() {
  const groupRef = useRef()
  const monitorRef = useRef()
  const keyboardRef = useRef()
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    
    const time = state.clock.elapsedTime
    
    // Smooth rotation based on mouse
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mousePos.x * 0.3,
      0.05
    )
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      mousePos.y * 0.1,
      0.05
    )
    
    // Monitor glow pulse
    if (monitorRef.current) {
      monitorRef.current.material.emissiveIntensity = 0.5 + Math.sin(time * 2) * 0.3
    }
    
    // Typing animation
    if (keyboardRef.current) {
      keyboardRef.current.position.y = -0.02 + Math.sin(time * 10) * 0.005
    }
  })

  return (
    <group ref={groupRef}>
      {/* Holographic Platform */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[0, -1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[2, 2, 0.1, 64]} />
          <MeshDistortMaterial
            color="#1e40af"
            emissive="#3b82f6"
            emissiveIntensity={0.5}
            transparent
            opacity={0.3}
            distort={0.2}
            speed={2}
          />
        </mesh>
      </Float>

      {/* Ultra-wide Curved Monitor */}
      <group position={[0, 0.5, -0.5]}>
        {/* Monitor Stand */}
        <mesh position={[0, -0.8, 0]}>
          <cylinderGeometry args={[0.05, 0.15, 0.6, 32]} />
          <meshStandardMaterial color="#1f2937" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Curved Screen */}
        <mesh ref={monitorRef} position={[0, 0, 0]}>
          <boxGeometry args={[3, 1.5, 0.05]} />
          <meshStandardMaterial
            color="#0a0a0a"
            emissive="#3b82f6"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>

        {/* Screen Content - Animated Code */}
        <group position={[0, 0, 0.03]}>
          <mesh>
            <planeGeometry args={[2.8, 1.3]} />
            <meshBasicMaterial color="#000000" />
          </mesh>
          
          {/* Code Lines */}
          {[...Array(12)].map((_, i) => (
            <CodeStream
              key={i}
              position={[-1.2 + i * 0.2, 0, 0.01]}
              delay={i * 0.5}
            />
          ))}
          
          {/* VS Code Logo */}
          <mesh position={[-1.2, 0.5, 0.02]}>
            <boxGeometry args={[0.15, 0.15, 0.01]} />
            <meshBasicMaterial color="#007acc" />
          </mesh>
        </group>

        {/* Screen Glow */}
        <pointLight position={[0, 0, 0.5]} intensity={2} color="#60a5fa" distance={3} />
      </group>

      {/* Mechanical Keyboard */}
      <group ref={keyboardRef} position={[0, -0.5, 0.8]}>
        <mesh>
          <boxGeometry args={[1.5, 0.05, 0.5]} />
          <meshStandardMaterial color="#1f2937" metalness={0.7} roughness={0.3} />
        </mesh>
        
        {/* RGB Underglow */}
        <mesh position={[0, -0.03, 0]}>
          <boxGeometry args={[1.5, 0.01, 0.5]} />
          <meshBasicMaterial color="#ff00ff" transparent opacity={0.6} />
        </mesh>
        
        {/* Keys */}
        {[...Array(50)].map((_, i) => (
          <mesh
            key={i}
            position={[
              -0.65 + (i % 10) * 0.14,
              0.03,
              -0.2 + Math.floor(i / 10) * 0.12,
            ]}
          >
            <boxGeometry args={[0.1, 0.05, 0.1]} />
            <meshStandardMaterial
              color="#374151"
              emissive="#60a5fa"
              emissiveIntensity={Math.random() * 0.3}
            />
          </mesh>
        ))}
      </group>

      {/* Wireless Mouse */}
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.3}>
        <mesh position={[1, -0.45, 0.8]} rotation={[0, -0.3, 0]}>
          <capsuleGeometry args={[0.15, 0.25, 16, 32]} />
          <meshStandardMaterial
            color="#1f2937"
            metalness={0.8}
            roughness={0.2}
            emissive="#3b82f6"
            emissiveIntensity={0.2}
          />
        </mesh>
      </Float>

      {/* Coffee Cup - Essential Developer Tool */}
      <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
        <group position={[-1.2, -0.3, 0.5]}>
          <mesh>
            <cylinderGeometry args={[0.12, 0.1, 0.25, 32]} />
            <meshStandardMaterial color="#7c2d12" metalness={0.3} roughness={0.7} />
          </mesh>
          {/* Steam */}
          <mesh position={[0, 0.2, 0]}>
            <cylinderGeometry args={[0.02, 0.05, 0.3, 16]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
          </mesh>
        </group>
      </Float>
    </group>
  )
}

// Main Scene
function Scene() {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2, 6]} fov={50} />
      
      {/* Dramatic Lighting */}
      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} />
      
      {/* Colored Rim Lights */}
      <pointLight position={[-5, 3, -3]} intensity={2} color="#8b5cf6" />
      <pointLight position={[5, 3, 3]} intensity={2} color="#3b82f6" />
      <pointLight position={[0, 5, 0]} intensity={1} color="#60a5fa" />
      
      {/* Spotlight from above */}
      <spotLight
        position={[0, 8, 0]}
        angle={0.5}
        penumbra={1}
        intensity={1}
        color="#ffffff"
      />

      <Particles count={1500} />
      <DeveloperWorkspace />
      
      {/* Reflective Floor */}
      <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          color="#000000"
          metalness={1}
          roughness={0.1}
        />
      </mesh>
      
      <OrbitControls
        enableZoom={true}
        enablePan={false}
        minDistance={4}
        maxDistance={10}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.2}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  )
}

export default function Scene3D() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
        <p className="text-blue-400 text-sm">Loading workspace...</p>
      </div>
    )
  }

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  )
}
