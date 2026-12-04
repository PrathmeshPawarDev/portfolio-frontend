import { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { MathUtils } from 'three'

function Particles({ count }) {
  const positions = useMemo(() => {
    const points = new Float32Array(count * 3)
    for (let index = 0; index < count; index += 1) {
      const angle = index * 2.39996
      const radius = 1.35 + ((index * 17) % 29) / 30
      points[index * 3] = Math.cos(angle) * radius
      points[index * 3 + 1] = Math.sin(angle) * radius * 0.8
      points[index * 3 + 2] = ((index * 13) % 23) / 18 - 0.6
    }
    return points
  }, [count])

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#7C3AED"
        size={0.025}
        sizeAttenuation
        transparent
        opacity={0.72}
      />
    </points>
  )
}

function Core({ reducedMotion }) {
  const group = useRef(null)

  useFrame((state, delta) => {
    if (!group.current || reducedMotion) return
    group.current.rotation.y += delta * 0.1
    group.current.rotation.x = MathUtils.damp(
      group.current.rotation.x,
      state.pointer.y * 0.12,
      2,
      delta,
    )
    group.current.rotation.z = MathUtils.damp(
      group.current.rotation.z,
      -state.pointer.x * 0.12,
      2,
      delta,
    )
  })

  return (
    <group ref={group}>
      <mesh>
        <sphereGeometry args={[1.02, 48, 48]} />
        <meshPhysicalMaterial
          color="#C4B5FD"
          clearcoat={1}
          clearcoatRoughness={0.12}
          emissive="#7C3AED"
          emissiveIntensity={0.16}
          metalness={0.12}
          opacity={0.76}
          roughness={0.14}
          thickness={1.2}
          transparent
          transmission={0.24}
        />
      </mesh>
      <mesh rotation={[0.54, 0.28, 0.2]}>
        <torusGeometry args={[1.37, 0.012, 8, 160]} />
        <meshStandardMaterial
          color="#7C3AED"
          emissive="#7C3AED"
          emissiveIntensity={0.35}
          metalness={0.58}
          roughness={0.23}
        />
      </mesh>
      <mesh rotation={[-0.74, 0.1, -0.5]}>
        <torusGeometry args={[1.52, 0.008, 8, 160]} />
        <meshStandardMaterial
          color="#60A5FA"
          emissive="#60A5FA"
          emissiveIntensity={0.28}
          metalness={0.45}
          roughness={0.25}
        />
      </mesh>
      <mesh position={[1.43, 0.57, 0.04]} rotation={[0.35, 0.4, 0.2]}>
        <icosahedronGeometry args={[0.18, 0]} />
        <meshPhysicalMaterial
          color="#DBEAFE"
          clearcoat={1}
          metalness={0.18}
          roughness={0.12}
          transmission={0.4}
          transparent
          opacity={0.84}
        />
      </mesh>
      <mesh position={[-1.28, -0.76, 0.16]} rotation={[0.3, 0.2, 0.7]}>
        <octahedronGeometry args={[0.15, 0]} />
        <meshStandardMaterial
          color="#F0ABFC"
          emissive="#F0ABFC"
          emissiveIntensity={0.24}
          metalness={0.4}
          roughness={0.22}
        />
      </mesh>
      <mesh position={[0.12, -1.42, -0.1]} rotation={[0.4, 0.4, 0]}>
        <boxGeometry args={[0.16, 0.16, 0.16]} />
        <meshPhysicalMaterial
          color="#FFFFFF"
          clearcoat={1}
          metalness={0.1}
          roughness={0.1}
          transmission={0.55}
          transparent
          opacity={0.7}
        />
      </mesh>
    </group>
  )
}

function OrbitalScene({ reducedMotion, mobile }) {
  return (
    <>
      <ambientLight intensity={1.15} />
      <pointLight color="#A78BFA" intensity={20} position={[-2.2, 2.3, 2.6]} />
      <pointLight color="#60A5FA" intensity={15} position={[2.8, -1.5, 2]} />
      <pointLight color="#F0ABFC" intensity={7} position={[0, 3, -1]} />
      <Particles count={mobile ? 34 : 86} />
      <Core reducedMotion={reducedMotion} />
    </>
  )
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.error('The 3D hero scene could not be rendered.', error)
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}

function HeroScene({ profileImage }) {
  const [reducedMotion, setReducedMotion] = useState(false)
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const mobilePreference = window.matchMedia('(max-width: 760px)')
    const updatePreferences = () => {
      setReducedMotion(motionPreference.matches)
      setMobile(mobilePreference.matches)
    }

    updatePreferences()
    motionPreference.addEventListener('change', updatePreferences)
    mobilePreference.addEventListener('change', updatePreferences)
    return () => {
      motionPreference.removeEventListener('change', updatePreferences)
      mobilePreference.removeEventListener('change', updatePreferences)
    }
  }, [])

  return (
    <figure className={`hero-visual${reducedMotion ? ' is-reduced-motion' : ''}`}>
      <SceneErrorBoundary fallback={<div aria-hidden="true" className="scene-fallback" />}>
        <div aria-hidden="true" className="hero-canvas">
          <Canvas
            camera={{ position: [0, 0, 5.2], fov: 37 }}
            dpr={mobile ? [1, 1.15] : [1, 1.5]}
            fallback={<div aria-hidden="true" className="scene-fallback" />}
            gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
          >
            <OrbitalScene mobile={mobile} reducedMotion={reducedMotion} />
          </Canvas>
        </div>
      </SceneErrorBoundary>
      <div aria-hidden="true" className="hero-orbit hero-orbit-back" />
      <div aria-hidden="true" className="hero-orbit hero-orbit-front" />
      <span aria-hidden="true" className="tech-float tech-java">Java</span>
      <span aria-hidden="true" className="tech-float tech-react">React</span>
      <span aria-hidden="true" className="tech-float tech-spring">Spring Boot</span>
      <span aria-hidden="true" className="tech-float tech-mongo">MongoDB</span>
      <span aria-hidden="true" className="tech-float tech-cpp">C++</span>
      <div className="portrait-glass">
        <div className="portrait-edge">
          <img
            alt="Prathmesh Pawar"
            className="hero-portrait"
            src={profileImage}
          />
        </div>
        <div className="portrait-caption">
          <span className="portrait-status" />
          <span>Building across the stack</span>
        </div>
      </div>
      <figcaption className="scene-caption">A little structure. A lot of possibility.</figcaption>
    </figure>
  )
}

export default HeroScene
