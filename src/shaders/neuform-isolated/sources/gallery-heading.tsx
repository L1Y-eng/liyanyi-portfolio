/**
 * Gallery Heading
 * Source: ThreeUI Community · https://threeui.com · MIT License (Meng To / Design+Code)
 * Component page: https://threeui.com/component/gallery-heading
 * ThreeUI category: Text Animation
 * Variants (4): rising-diagonal, falling-diagonal, horizontal-sweep, vertical-loop
 */
import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { galleryHeadingFragment, galleryHeadingVertex } from './gallery-heading-shaders'

type Variant = 'rising-diagonal' | 'falling-diagonal' | 'horizontal-sweep' | 'vertical-loop'

type VariantConfig = {
  angle: number
  ratio: number
  direction: number
  seed: number
  title: [string, string]
}

const VARIANTS: Record<Variant, VariantConfig> = {
  'rising-diagonal': {
    angle: 25.5,
    ratio: 0.492,
    direction: 1,
    seed: 0.17,
    title: ['NEW GRAINIENT', 'COLLECTION ADDED'],
  },
  'falling-diagonal': {
    angle: -25.5,
    ratio: 0.492,
    direction: -1,
    seed: 1.31,
    title: ['SOFT NOISE', 'FIELDS ADDED'],
  },
  'horizontal-sweep': {
    angle: 0,
    ratio: 0.16,
    direction: 1,
    seed: 2.44,
    title: ['GRADIENT', 'STUDIES'],
  },
  'vertical-loop': {
    angle: 90,
    ratio: 0.16,
    direction: -1,
    seed: 3.57,
    title: ['FIELD NOTES', 'IN MOTION'],
  },
}

const PALETTE = [
  '#101426',
  '#d9d4c8',
  '#3a165e',
  '#d8513f',
  '#0b2a55',
  '#c9b8e8',
  '#6d1c16',
  '#e6a15c',
  '#062b2a',
  '#f0e9dc',
  '#243b7a',
  '#8d2748',
]

const TILE_COUNT = 12
const RING_RADIUS = 3.1
const TILE_WIDTH = 1.55
const TILE_HEIGHT = TILE_WIDTH * 0.75
const PHASE = THREE.MathUtils.degToRad(93)

export default function GalleryHeading({ variant = 'rising-diagonal' }: { variant?: Variant }) {
  const mountRef = useRef<HTMLDivElement>(null)
  const config = VARIANTS[variant]

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100)
    camera.position.set(0, 0, 13)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 1)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    mount.appendChild(renderer.domElement)

    const geometry = new THREE.PlaneGeometry(TILE_WIDTH, TILE_HEIGHT)
    const tiles: { mesh: THREE.Mesh; material: THREE.ShaderMaterial }[] = []

    for (let i = 0; i < TILE_COUNT; i += 1) {
      const material = new THREE.ShaderMaterial({
        vertexShader: galleryHeadingVertex,
        fragmentShader: galleryHeadingFragment,
        uniforms: {
          uColor: { value: new THREE.Color(PALETTE[i % PALETTE.length]) },
          uTime: { value: 0 },
          uSeed: { value: config.seed + i * 0.37 },
          uFacing: { value: 1 },
        },
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
      const mesh = new THREE.Mesh(geometry, material)
      scene.add(mesh)
      tiles.push({ mesh, material })
    }

    const angle = THREE.MathUtils.degToRad(config.angle)
    const cosA = Math.cos(angle)
    const sinA = Math.sin(angle)
    const cf = config.ratio
    const sf = Math.sqrt(1 - cf * cf)

    const U = new THREE.Vector3(cosA, -sinA, 0).normalize()
    const V = new THREE.Vector3(-sinA * cf, -cosA * cf, sf).normalize()
    const AXIS = new THREE.Vector3().crossVectors(U, V).normalize()

    let hovered = false
    let speed = 0
    let phase = 0
    let frameId = 0

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const handleEnter = () => {
      hovered = true
    }
    const handleLeave = () => {
      hovered = false
    }
    const handleMove = () => {
      hovered = true
    }

    mount.addEventListener('pointerenter', handleEnter)
    mount.addEventListener('pointerleave', handleLeave)
    mount.addEventListener('pointermove', handleMove)
    mount.addEventListener('pointerdown', handleEnter)

    const resize = () => {
      const width = mount.clientWidth || 1
      const height = mount.clientHeight || 1
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(mount)
    resize()

    const clock = new THREE.Clock()

    const render = () => {
      const delta = Math.min(clock.getDelta(), 0.05)
      const elapsed = clock.elapsedTime
      const targetSpeed = hovered && !reduceMotion ? 0.75 * config.direction : 0

      speed += (targetSpeed - speed) * Math.min(1, delta * 2.6)
      phase += speed * delta

      tiles.forEach(({ mesh, material }, index) => {
        const psi = PHASE - (index * Math.PI * 2) / TILE_COUNT + phase
        const c = Math.cos(psi)
        const s = Math.sin(psi)

        const centre = U.clone().multiplyScalar(c).addScaledVector(V, s).multiplyScalar(RING_RADIUS)
        const tangent = U.clone().multiplyScalar(-s).addScaledVector(V, c).normalize()
        const normal = centre.clone().normalize()

        const basis = new THREE.Matrix4().makeBasis(tangent, AXIS, normal)
        mesh.quaternion.setFromRotationMatrix(basis)
        mesh.position.copy(centre)
        mesh.renderOrder = Math.round(centre.z * 100)

        material.uniforms.uTime.value = elapsed
        material.uniforms.uFacing.value = normal.z > 0 ? 1 : 0.36
      })

      renderer.render(scene, camera)
      frameId = window.requestAnimationFrame(render)
    }

    render()

    return () => {
      window.cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      mount.removeEventListener('pointerenter', handleEnter)
      mount.removeEventListener('pointerleave', handleLeave)
      mount.removeEventListener('pointermove', handleMove)
      mount.removeEventListener('pointerdown', handleEnter)
      tiles.forEach(({ material }) => material.dispose())
      geometry.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [config])

  return (
    <section
      id="gallery"
      aria-label="Gallery heading"
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-black text-cream"
    >
      <div ref={mountRef} className="absolute inset-0" />

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        {config.title.map((line, index) => (
          <span
            key={line}
            className={`block text-[clamp(2.5rem,8vw,8.5rem)] font-bold uppercase leading-[0.84] tracking-[-0.045em] ${
              index === 0 ? 'text-[#d0d0d0]' : 'text-white'
            }`}
          >
            {line}
          </span>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 hidden text-[10px] uppercase tracking-[0.22em] text-white/45 sm:block">
        <span className="absolute left-8 top-8">Void Blue / Gradient Strips / Red Aura</span>
        <span className="absolute bottom-8 left-8">2026</span>
        <span className="absolute bottom-8 right-8">Grainient.Supply</span>
        <span className="absolute left-[9%] top-[48%] leading-relaxed">
          (50+) Gradients
          <br />
          Backgrounds
          <br />
          Added,
        </span>
        <span className="absolute right-[8%] top-[26%] text-right leading-relaxed">
          Gradients &amp;
          <br />
          AI-Generated
          <br />
          Backgrounds
        </span>
      </div>
    </section>
  )
}
