import { useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { CupFallback } from './CupFallback'

export type CupInteraction = {
  spin: number
  velocity: number
  dragging: boolean
  pulse: number
  lastX: number
  px: number
  py: number
}

type SceneProps = {
  interaction: RefObject<CupInteraction>
  progress: RefObject<number>
  reduced: boolean
}

const CREAM = '#f3e8d8'
const CLAY = '#c85c36'

function seededRandom(seed: number) {
  let value = seed
  return () => {
    value += 0x6d2b79f5
    let t = value
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function makeGlowTexture(inner: string, outer: string) {
  const canvas = document.createElement('canvas')
  canvas.width = 128
  canvas.height = 128
  const ctx = canvas.getContext('2d')!
  const gradient = ctx.createRadialGradient(64, 64, 2, 64, 64, 64)
  gradient.addColorStop(0, inner)
  gradient.addColorStop(0.45, outer)
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 128, 128)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function makeEnvironmentTexture() {
  const canvas = document.createElement('canvas')
  canvas.width = 1024
  canvas.height = 512
  const ctx = canvas.getContext('2d')!
  const sky = ctx.createLinearGradient(0, 0, 0, 512)
  sky.addColorStop(0, '#fff8ec')
  sky.addColorStop(0.38, '#efd9bf')
  sky.addColorStop(0.52, '#a27a5f')
  sky.addColorStop(1, '#25130c')
  ctx.fillStyle = sky
  ctx.fillRect(0, 0, 1024, 512)

  ctx.fillStyle = 'rgba(255,255,247,0.95)'
  ctx.fillRect(95, 70, 230, 230)
  ctx.fillStyle = 'rgba(255,240,214,0.72)'
  ctx.fillRect(600, 55, 310, 170)
  ctx.fillStyle = 'rgba(255,182,116,0.55)'
  ctx.fillRect(405, 120, 90, 220)
  ctx.fillStyle = 'rgba(118,131,82,0.35)'
  ctx.fillRect(820, 280, 160, 180)

  const texture = new THREE.CanvasTexture(canvas)
  texture.mapping = THREE.EquirectangularReflectionMapping
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function CoffeeSurface() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 } },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform float uTime;
          varying vec2 vUv;

          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
          }

          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
              mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
              u.y
            );
          }

          float fbm(vec2 p) {
            float value = 0.0;
            float amp = 0.5;
            for (int i = 0; i < 4; i++) {
              value += amp * noise(p);
              p = p * 2.03 + vec2(13.0, 7.0);
              amp *= 0.5;
            }
            return value;
          }

          void main() {
            vec2 p = vUv * 2.0 - 1.0;
            float r = length(p);
            float angle = uTime * 0.07;
            mat2 spin = mat2(cos(angle), -sin(angle), sin(angle), cos(angle));
            vec2 q = spin * p;

            float n = fbm(q * 3.4 + fbm(q * 2.0 - uTime * 0.04) * 1.4);
            vec3 espresso = vec3(0.12, 0.05, 0.02);
            vec3 crema = vec3(0.46, 0.23, 0.09);
            vec3 gold = vec3(0.78, 0.5, 0.25);
            vec3 col = mix(espresso, crema, smoothstep(0.24, 0.8, n));
            col = mix(col, gold, smoothstep(0.58, 0.95, n) * smoothstep(1.0, 0.32, r) * 0.72);

            float swirl = sin(r * 20.0 - uTime * 0.32 + fbm(q * 4.0) * 3.2);
            col += vec3(0.13, 0.065, 0.02) * smoothstep(0.4, 1.0, swirl) * smoothstep(0.98, 0.2, r);

            // A little crescent moon and two dots, poured in foam.
            float outer = smoothstep(0.47, 0.31, length(q - vec2(-0.16, 0.08)));
            float inner = smoothstep(0.42, 0.27, length(q - vec2(0.02, 0.0)));
            float milk = clamp(outer - inner, 0.0, 1.0);
            milk = max(milk, smoothstep(0.12, 0.03, length(q - vec2(0.23, -0.16))) * 0.92);
            milk = max(milk, smoothstep(0.075, 0.015, length(q - vec2(0.3, 0.04))) * 0.88);
            col = mix(col, vec3(0.97, 0.91, 0.82), milk);

            col *= mix(0.72, 1.0, smoothstep(1.0, 0.72, r));
            gl_FragColor = vec4(col, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,
      }),
    [],
  )

  useEffect(() => () => material.dispose(), [material])

  useFrame(({ clock }) => {
    material.uniforms.uTime.value = clock.elapsedTime
  })

  return (
    <mesh position={[0, 0.705, 0]} rotation={[-Math.PI / 2, 0, 0]} material={material}>
      <circleGeometry args={[1.0, 96]} />
    </mesh>
  )
}

function Steam({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null)
  const wisps = useMemo(() => {
    const rand = seededRandom(17)
    const texture = makeGlowTexture('rgba(255,247,236,0.95)', 'rgba(255,240,222,0.4)')
    const items = Array.from({ length: 11 }, (_, i) => ({
      x: (rand() - 0.5) * 1.05,
      z: (rand() - 0.5) * 0.6,
      offset: i / 11 + rand() * 0.08,
      sway: 0.12 + rand() * 0.16,
      size: 0.62 + rand() * 0.55,
      speed: 0.085 + rand() * 0.035,
      material: new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        color: '#fff8ef',
      }),
    }))
    return { items, texture }
  }, [])

  useEffect(() => {
    return () => {
      wisps.items.forEach((item) => item.material.dispose())
      wisps.texture.dispose()
    }
  }, [wisps])

  useFrame(({ clock }) => {
    const children = group.current?.children
    if (!children) return
    const t = clock.elapsedTime
    wisps.items.forEach((item, i) => {
      const sprite = children[i] as THREE.Sprite
      const cycle = (item.offset + t * item.speed) % 1
      const rise = cycle * 1.7
      sprite.position.set(
        item.x + Math.sin(t * 0.65 + i * 1.7) * item.sway * (0.35 + cycle),
        0.96 + rise,
        item.z + Math.cos(t * 0.5 + i) * 0.12 * cycle,
      )
      const scale = item.size * (0.5 + cycle * 0.95)
      sprite.scale.set(scale, scale * 1.35, 1)
      item.material.opacity = Math.sin(cycle * Math.PI) ** 1.45 * 0.2
    })
  })

  if (reduced) return null

  return (
    <group ref={group}>
      {wisps.items.map((item, i) => (
        <sprite key={i} material={item.material} position={[item.x, 1, item.z]} />
      ))}
    </group>
  )
}

function CoffeeCup({ reduced }: { reduced: boolean }) {
  const geometries = useMemo(() => {
    const cupPoints = [
      [0, -0.99],
      [0.5, -0.99],
      [0.6, -0.94],
      [0.74, -0.62],
      [0.92, -0.12],
      [1.08, 0.44],
      [1.15, 0.82],
      [1.13, 0.89],
      [1.06, 0.87],
      [1.0, 0.5],
      [0.86, -0.08],
      [0.64, -0.62],
      [0.46, -0.86],
      [0, -0.88],
    ].map(([x, y]) => new THREE.Vector2(x, y))

    const saucerPoints = [
      [0, -1.13],
      [0.62, -1.13],
      [0.92, -1.1],
      [1.42, -1.01],
      [1.9, -0.9],
      [2.03, -0.84],
      [2.01, -0.79],
      [1.88, -0.82],
      [1.4, -0.92],
      [0.9, -1.0],
      [0.6, -1.03],
      [0, -1.03],
    ].map(([x, y]) => new THREE.Vector2(x, y))

    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.99, 0.4, 0),
      new THREE.Vector3(1.42, 0.5, 0),
      new THREE.Vector3(1.74, 0.28, 0),
      new THREE.Vector3(1.72, -0.08, 0),
      new THREE.Vector3(1.46, -0.4, 0),
      new THREE.Vector3(0.86, -0.5, 0),
    ])

    return {
      cup: new THREE.LatheGeometry(cupPoints, 112),
      saucer: new THREE.LatheGeometry(saucerPoints, 112),
      handle: new THREE.TubeGeometry(handleCurve, 72, 0.1, 18, false),
    }
  }, [])

  useEffect(() => {
    return () => {
      geometries.cup.dispose()
      geometries.saucer.dispose()
      geometries.handle.dispose()
    }
  }, [geometries])

  return (
    <group position={[0, -0.02, 0]}>
      {/* Cup body */}
      <mesh geometry={geometries.cup} castShadow>
        <meshPhysicalMaterial
          color={CREAM}
          roughness={0.28}
          metalness={0}
          clearcoat={0.72}
          clearcoatRoughness={0.22}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Rounded lip */}
      <mesh position={[0, 0.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.12, 0.062, 22, 112]} />
        <meshPhysicalMaterial color={CREAM} roughness={0.22} clearcoat={0.8} clearcoatRoughness={0.18} />
      </mesh>

      {/* Hand-painted clay pinstripes */}
      <mesh position={[0, 0.3, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.045, 0.024, 14, 112]} />
        <meshStandardMaterial color={CLAY} roughness={0.42} />
      </mesh>
      <mesh position={[0, -0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.8, 0.02, 14, 112]} />
        <meshStandardMaterial color={CLAY} roughness={0.42} />
      </mesh>

      {/* Handle */}
      <mesh geometry={geometries.handle}>
        <meshPhysicalMaterial
          color={CREAM}
          roughness={0.3}
          clearcoat={0.65}
          clearcoatRoughness={0.25}
        />
      </mesh>

      {/* Coffee surface */}
      <CoffeeSurface />

      {/* Steam */}
      <Steam reduced={reduced} />

      {/* Saucer */}
      <mesh geometry={geometries.saucer}>
        <meshPhysicalMaterial
          color={CREAM}
          roughness={0.3}
          clearcoat={0.62}
          clearcoatRoughness={0.24}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, -0.835, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.025, 0.034, 16, 128]} />
        <meshStandardMaterial color={CLAY} roughness={0.45} />
      </mesh>
    </group>
  )
}

function FloatingBeans() {
  const bodyRef = useRef<THREE.InstancedMesh>(null)
  const creaseRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])
  const color = useMemo(() => new THREE.Color(), [])

  const beans = useMemo(() => {
    const rand = seededRandom(42)
    return Array.from({ length: 26 }, () => ({
      radius: 2.25 + rand() * 1.75,
      angle: rand() * Math.PI * 2,
      height: 0.15 + rand() * 2.7,
      scale: 0.55 + rand() * 0.55,
      speed: 0.06 + rand() * 0.1,
      spin: new THREE.Vector3(rand() * 2 - 1, rand() * 2 - 1, rand() * 2 - 1).multiplyScalar(1.4),
      tilt: rand() * Math.PI,
    }))
  }, [])

  const { bodyGeometry, creaseGeometry } = useMemo(() => {
    const body = new THREE.SphereGeometry(0.18, 24, 16)
    body.scale(0.78, 1.04, 0.56)

    const crease = new THREE.TorusGeometry(0.13, 0.014, 6, 22, Math.PI * 1.05)
    crease.rotateZ(Math.PI / 2 - (Math.PI * 1.05) / 2)
    crease.translate(0, 0, 0.1)
    return { bodyGeometry: body, creaseGeometry: crease }
  }, [])

  useEffect(() => {
    return () => {
      bodyGeometry.dispose()
      creaseGeometry.dispose()
    }
  }, [bodyGeometry, creaseGeometry])

  useFrame(({ clock }) => {
    const body = bodyRef.current
    const crease = creaseRef.current
    const group = body?.parent
    if (!body || !crease || !group) return

    group.rotation.y = clock.elapsedTime * 0.045
    beans.forEach((bean, i) => {
      const t = clock.elapsedTime
      const angle = bean.angle + t * bean.speed
      dummy.position.set(
        Math.cos(angle) * bean.radius,
        bean.height + Math.sin(t * 0.75 + i * 1.31) * 0.18,
        Math.sin(angle) * bean.radius * 0.75 - 0.2,
      )
      dummy.rotation.set(
        t * bean.spin.x * 0.28 + bean.tilt,
        t * bean.spin.y * 0.3,
        t * bean.spin.z * 0.24,
      )
      dummy.scale.setScalar(bean.scale)
      dummy.updateMatrix()
      body.setMatrixAt(i, dummy.matrix)
      crease.setMatrixAt(i, dummy.matrix)
      color.setHSL(0.055, 0.48, 0.17 + (i % 4) * 0.02)
      body.setColorAt(i, color)
    })
    body.instanceMatrix.needsUpdate = true
    crease.instanceMatrix.needsUpdate = true
    if (body.instanceColor) body.instanceColor.needsUpdate = true
  })

  return (
    <group>
      <instancedMesh ref={bodyRef} args={[bodyGeometry, undefined, beans.length]}>
        <meshStandardMaterial roughness={0.48} metalness={0.04} toneMapped />
      </instancedMesh>
      <instancedMesh ref={creaseRef} args={[creaseGeometry, undefined, beans.length]}>
        <meshStandardMaterial color="#1d0b06" roughness={0.68} />
      </instancedMesh>
    </group>
  )
}

function BackdropDisc() {
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uTop: { value: new THREE.Color('#e58a58') },
          uBottom: { value: new THREE.Color('#bf4d30') },
        },
        vertexShader: /* glsl */ `
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uTop;
          uniform vec3 uBottom;
          varying vec2 vUv;
          void main() {
            float r = length(vUv - 0.5) * 2.0;
            vec3 col = mix(uBottom, uTop, smoothstep(0.15, 0.95, vUv.y));
            col += vec3(0.06, 0.03, 0.01) * (1.0 - smoothstep(0.0, 0.9, r));
            gl_FragColor = vec4(col, 1.0);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }
        `,
      }),
    [],
  )

  useEffect(() => () => material.dispose(), [material])

  return (
    <group position={[0.22, 0.3, -3.25]}>
      <mesh material={material}>
        <circleGeometry args={[2.78, 96]} />
      </mesh>
      <mesh position={[0, 0, 0.02]}>
        <ringGeometry args={[2.93, 2.95, 128]} />
        <meshBasicMaterial color="#7b8a5c" transparent opacity={0.8} />
      </mesh>
      <mesh position={[0.1, 0.08, 0.03]} rotation={[0, 0, 0.35]}>
        <ringGeometry args={[3.22, 3.232, 128, 1, 0.35, 1.2]} />
        <meshBasicMaterial color={CLAY} transparent opacity={0.6} />
      </mesh>
    </group>
  )
}

function BackgroundSpecks({ reduced }: { reduced: boolean }) {
  const points = useRef<THREE.Points>(null)
  const geometry = useMemo(() => {
    const rand = seededRandom(7)
    const positions = new Float32Array(46 * 3)
    for (let i = 0; i < 46; i++) {
      positions[i * 3] = (rand() - 0.5) * 9
      positions[i * 3 + 1] = (rand() - 0.5) * 5.5
      positions[i * 3 + 2] = -0.8 - rand() * 2.4
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    return geo
  }, [])

  useEffect(() => () => geometry.dispose(), [geometry])

  useFrame((_, delta) => {
    if (!reduced && points.current) points.current.rotation.z += delta * 0.018
  })

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial color="#fff2df" size={0.055} sizeAttenuation transparent opacity={0.6} depthWrite={false} />
    </points>
  )
}

function SceneContent({
  interaction,
  progress,
  reduced,
}: {
  interaction: RefObject<CupInteraction>
  progress: RefObject<number>
  reduced: boolean
}) {
  const { camera, size, scene } = useThree()
  const rig = useRef<THREE.Group>(null)
  const smooth = useRef({ px: 0, py: 0, p: 0 })

  useEffect(() => {
    const env = makeEnvironmentTexture()
    scene.environment = env
    scene.environmentIntensity = 0.85
    return () => {
      scene.environment = null
      env.dispose()
    }
  }, [scene])

  useEffect(() => {
    const aspect = size.width / size.height
    if (aspect > 1.05) {
      camera.setViewOffset(size.width, size.height, -size.width * 0.2, -size.height * 0.01, size.width, size.height)
    } else {
      camera.setViewOffset(size.width, size.height, 0, 0, size.width, size.height)
    }
    camera.updateProjectionMatrix()
    return () => {
      camera.clearViewOffset()
    }
  }, [camera, size])

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    const dt = Math.min(delta, 0.05)
    const targetP = reduced ? 0 : progress.current ?? 0
    smooth.current.p += (targetP - smooth.current.p) * (1 - Math.pow(0.002, dt))
    const it = interaction.current
    const pointerX = it ? it.px : 0
    const pointerY = it ? it.py : 0
    smooth.current.px += (pointerX - smooth.current.px) * (1 - Math.pow(0.003, dt))
    smooth.current.py += (pointerY - smooth.current.py) * (1 - Math.pow(0.003, dt))
    const p = smooth.current.p

    if (it) {
      if (!it.dragging) {
        it.spin += it.velocity
        it.velocity *= Math.pow(0.93, dt * 60)
      }
      if (!reduced) it.spin += dt * 0.075
      it.pulse *= Math.pow(0.9, dt * 60)
    }

    const pulse = it ? it.pulse : 0
    const spin = it ? it.spin : t * 0.075
    const node = rig.current
    if (node) {
      const baseY = 0.02 + Math.sin(t * 0.85) * 0.035 + p * 0.2
      node.position.set(0, baseY, 0)
      node.rotation.y = spin + smooth.current.px * 0.34 + Math.sin(t * 0.22) * 0.06 + p * 2.35
      node.rotation.x = -smooth.current.py * 0.12 + Math.sin(t * 0.42) * 0.02 - p * 0.14
      node.rotation.z = smooth.current.px * 0.035 + Math.sin(t * 0.5) * 0.012
      const s = 1 + pulse * 0.055
      node.scale.setScalar(s)
    }

    const cam = camera as THREE.PerspectiveCamera
    const ease = p * p * (3 - 2 * p)
    cam.position.x = -0.2 * ease
    cam.position.y = 0.52 + ease * 0.32
    cam.position.z = 8.35 - ease * 1.8
    cam.lookAt(0, 0.18 + ease * 0.08, 0)
  })

  return (
    <>
      <ambientLight intensity={0.5} color="#ffead4" />
      <directionalLight position={[4.5, 6.5, 5.5]} intensity={2.2} color="#fff2e2" />
      <directionalLight position={[-5, 2.5, -3]} intensity={1.3} color="#ffb37b" />
      <directionalLight position={[0, 3.5, -4]} intensity={0.9} color="#ffd8b0" />
      <pointLight position={[-2.6, 1.8, 2.8]} intensity={9} distance={9} decay={2} color="#ffbf8a" />

      <BackdropDisc />
      <group ref={rig}>
        <CoffeeCup reduced={reduced} />
        {!reduced && <FloatingBeans />}
      </group>
      <BackgroundSpecks reduced={reduced} />
    </>
  )
}

export default function CoffeeCupScene({ interaction, progress, reduced }: SceneProps) {
  const [contextLost, setContextLost] = useState(false)

  if (contextLost) return <CupFallback />

  return (
    <Canvas
      className="cup-canvas"
      dpr={[1, 1.85]}
      camera={{ position: [0, 0.52, 8.35], fov: 32, near: 0.1, far: 80 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
        preserveDrawingBuffer: false,
      }}
      frameloop={reduced ? 'demand' : 'always'}
      fallback={<CupFallback />}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping
        gl.toneMappingExposure = 1.06

        const canvas = gl.domElement
        const handleLost = (event: Event) => {
          event.preventDefault()
          setContextLost(true)
        }
        canvas.addEventListener('webglcontextlost', handleLost, false)
      }}
    >
      <SceneContent interaction={interaction} progress={progress} reduced={reduced} />
    </Canvas>
  )
}
