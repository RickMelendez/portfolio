"use client"

// Scroll-reactive three.js background. Loaded on the client only (see PortfolioV3).
import { useEffect, useRef } from 'react'
import * as THREE from 'three'

// One palette per part of the page: [colorA, colorB]
const PALETTE = [
  ['#6fb7ff', '#b7a6ff'], // hero
  ['#6fe3d2', '#6fb7ff'], // work areas
  ['#b7a6ff', '#8fb4ff'], // experience
  ['#ffd7a0', '#b7a6ff'], // projects
  ['#6fb7ff', '#6fe3d2'], // stack and contact
]
const tmpA = new THREE.Color(), tmpB = new THREE.Color(), cA = new THREE.Color(), cB = new THREE.Color()
function paletteAt(p: number, outA: THREE.Color, outB: THREE.Color) {
  const f = Math.min(Math.max(p, 0), 1) * (PALETTE.length - 1)
  const i = Math.min(Math.floor(f), PALETTE.length - 2)
  const t = f - i
  const e = t * t * (3 - 2 * t)
  outA.set(PALETTE[i][0]).lerp(tmpA.set(PALETTE[i + 1][0]), e)
  outB.set(PALETTE[i][1]).lerp(tmpB.set(PALETTE[i + 1][1]), e)
}

const rand = (() => { let s = 1337; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646 })()

export default function Scene({ power, reduced }: { power: boolean; reduced: boolean }) {
  const mount = useRef<HTMLDivElement>(null)
  const powerRef = useRef(power)
  powerRef.current = power

  useEffect(() => {
    const el = mount.current
    if (!el) return
    let renderer: THREE.WebGLRenderer
    let cleanupExtra: (() => void) | null = null
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
    } catch (e) {
      el.dataset.webgl = 'unavailable'
      return
    }
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5)
    renderer.setPixelRatio(DPR)
    renderer.setClearColor(0x05070d, 1)
    el.appendChild(renderer.domElement)
    renderer.domElement.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:0;display:block'
    renderer.domElement.setAttribute('aria-hidden', 'true')
    el.dataset.webgl = 'ok'

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 120)
    const pxUniform = { value: DPR }
    const U = {
      uTime: { value: 0 }, uScroll: { value: 0 }, uVel: { value: 0 }, uPower: { value: 0 }, uPx: pxUniform,
      uA: { value: new THREE.Color(PALETTE[0][0]) }, uB: { value: new THREE.Color(PALETTE[0][1]) },
    }

    // ---------- galaxy of particles ----------
    const N = 4200
    const pos = new Float32Array(N * 3), size = new Float32Array(N), seed = new Float32Array(N), rad = new Float32Array(N)
    for (let i = 0; i < N; i++) {
      const r = Math.pow(rand(), 0.85) * 15 + 0.4
      const arm = i % 3
      const ang = arm * ((Math.PI * 2) / 3) + r * 0.42 + (rand() - 0.5) * (0.9 / (1 + r * 0.12))
      pos[i * 3] = Math.cos(ang) * r
      pos[i * 3 + 1] = (rand() - 0.5) * (1.6 - r * 0.07) * (0.4 + rand())
      pos[i * 3 + 2] = Math.sin(ang) * r
      size[i] = 0.5 + rand() * rand() * 2.6
      seed[i] = rand()
      rad[i] = r
    }
    const gGeo = new THREE.BufferGeometry()
    gGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    gGeo.setAttribute('aSize', new THREE.BufferAttribute(size, 1))
    gGeo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
    gGeo.setAttribute('aR', new THREE.BufferAttribute(rad, 1))
    const gMat = new THREE.ShaderMaterial({
      uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `
        uniform float uTime, uScroll, uVel, uPower, uPx;
        attribute float aSize, aSeed, aR;
        varying float vR, vA;
        void main(){
          vec3 p = position;
          float ang = uTime*0.035 + uScroll*2.6 + (1.0/(1.0+aR*0.25))*uTime*0.06;
          float c = cos(ang), s = sin(ang);
          p.xz = mat2(c,-s,s,c) * p.xz;
          p.y += sin(aR*0.9 + uTime*0.35 + aSeed*6.28)*0.12 + sin(aR*0.6 - uScroll*18.0)*0.35*uVel;
          vec4 mv = modelViewMatrix * vec4(p,1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uPx * (30.0 / -mv.z) * (0.4 + 0.6*uPower);
          vR = aR;
          vA = (0.28 + 0.72*uPower) * (0.55 + 0.45*sin(uTime*0.8 + aSeed*40.0));
        }`,
      fragmentShader: `
        uniform vec3 uA, uB;
        varying float vR, vA;
        void main(){
          float d = length(gl_PointCoord - 0.5);
          float a = smoothstep(0.5, 0.0, d); a *= a;
          vec3 col = mix(uA, uB, clamp(vR/13.0, 0.0, 1.0));
          gl_FragColor = vec4(col, a * vA);
        }`,
    })
    const galaxy = new THREE.Points(gGeo, gMat)
    galaxy.rotation.x = 0.32
    scene.add(galaxy)

    // ---------- far stars ----------
    const SN = 1400, sp = new Float32Array(SN * 3)
    for (let i = 0; i < SN; i++) {
      const r = 35 + rand() * 30, th = rand() * Math.PI * 2, ph = Math.acos(2 * rand() - 1)
      sp[i * 3] = r * Math.sin(ph) * Math.cos(th); sp[i * 3 + 1] = r * Math.cos(ph); sp[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th)
    }
    const sGeo = new THREE.BufferGeometry(); sGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3))
    const stars = new THREE.Points(sGeo, new THREE.PointsMaterial({ size: 0.16, color: 0x9fb4d8, transparent: true, opacity: 0.5, sizeAttenuation: true, depthWrite: false }))
    scene.add(stars)

    // ---------- wireframe node + orbit rings ----------
    const hero = new THREE.Group()
    const icoGeo = new THREE.IcosahedronGeometry(1.5, 1)
    const wire = new THREE.LineSegments(new THREE.WireframeGeometry(icoGeo), new THREE.LineBasicMaterial({ color: 0x8fc6ff, transparent: true, opacity: 0.5, depthWrite: false }))
    const nodes = new THREE.Points(icoGeo, new THREE.PointsMaterial({ size: 0.075, color: 0xffffff, transparent: true, opacity: 0.9, sizeAttenuation: true, depthWrite: false }))
    const inner = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(0.85, 0)), new THREE.LineBasicMaterial({ color: 0xb7a6ff, transparent: true, opacity: 0.45, depthWrite: false }))
    hero.add(wire, nodes, inner)
    const rings: { g: THREE.Group; r: number; sp: number }[] = []
    const dots: THREE.Mesh[] = []
    ;[[2.5, 0.5, 0.2, 0.22], [3.1, -0.7, 0.4, -0.16], [3.8, 0.15, -0.5, 0.11]].forEach(([r, rx, rz, sp2], k) => {
      const pts: THREE.Vector3[] = []
      for (let i = 0; i <= 128; i++) { const a = (i / 128) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r)) }
      const g = new THREE.Group()
      g.rotation.set(rx, 0, rz)
      g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x8fc6ff, transparent: true, opacity: 0.26 - k * 0.04, depthWrite: false })))
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.06 + k * 0.01, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffffff }))
      g.add(dot)
      hero.add(g)
      rings.push({ g, r, sp: sp2 }); dots.push(dot)
    })
    scene.add(hero)

    // ---------- warping grid ----------
    const LINES = 56, SEG = 110, EXT = 32
    const gp: number[] = []
    for (let i = 0; i <= LINES; i++) {
      const c = -EXT + (i / LINES) * EXT * 2
      for (let j = 0; j < SEG; j++) {
        const a = -EXT + (j / SEG) * EXT * 2, b = -EXT + ((j + 1) / SEG) * EXT * 2
        gp.push(c, 0, a, c, 0, b) // along z
        gp.push(a, 0, c, b, 0, c) // along x
      }
    }
    const grGeo = new THREE.BufferGeometry(); grGeo.setAttribute('position', new THREE.Float32BufferAttribute(gp, 3))
    const grMat = new THREE.ShaderMaterial({
      uniforms: U, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `
        uniform float uTime, uScroll, uVel;
        varying float vD;
        void main(){
          vec3 p = position;
          p.z += mod(uScroll*60.0, 1.14545);
          float d = length(p.xz);
          p.y += sin(p.x*0.33 + uTime*0.5)*0.2 + sin(p.z*0.27 - uTime*0.4)*0.2;
          p.y += sin(d*0.7 - uTime*2.2) * uVel * 1.1 * exp(-d*0.05);
          vD = d;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.0);
        }`,
      fragmentShader: `
        uniform vec3 uA; uniform float uPower;
        varying float vD;
        void main(){
          float a = (1.0 - smoothstep(6.0, 30.0, vD)) * (0.08 + 0.2*uPower);
          gl_FragColor = vec4(uA, a);
        }`,
    })
    const grid = new THREE.LineSegments(grGeo, grMat)
    grid.position.y = -4.4
    scene.add(grid)

    // ---------- sizing, input ----------
    const resize = () => {
      const w = window.innerWidth, h = window.innerHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      heroBaseX = w < 820 ? 0 : 2.9
    }
    let heroBaseX = 2.9
    resize()
    const mouse = { x: 0, y: 0, sx: 0, sy: 0 }
    const onMove = (e: globalThis.MouseEvent) => { mouse.x = (e.clientX / window.innerWidth - 0.5) * 2; mouse.y = (e.clientY / window.innerHeight - 0.5) * 2 }
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('resize', resize)

    const target = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      return max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0
    }

    // ---------- loop ----------
    let raf = 0, last = performance.now(), time = reduced ? 6 : 0, sc = reduced ? 0.12 : target(), vel = 0, pw = reduced ? 1 : 0
    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1); last = now
      time += dt
      const tg = reduced ? 0.12 : target()
      const prev = sc
      sc += (tg - sc) * (1 - Math.exp(-dt * 4.0))
      vel += (Math.min(Math.abs(sc - prev) / Math.max(dt, 0.001) * 3.0, 1) - vel) * (1 - Math.exp(-dt * 5))
      const want = powerRef.current ? 1 : 0
      pw += (want - pw) * (1 - Math.exp(-dt * (reduced ? 40 : 1.6)))
      mouse.sx += (mouse.x - mouse.sx) * (1 - Math.exp(-dt * 3)); mouse.sy += (mouse.y - mouse.sy) * (1 - Math.exp(-dt * 3))

      paletteAt(sc, cA, cB)
      U.uA.value.copy(cA); U.uB.value.copy(cB)
      U.uTime.value = reduced ? 6 : time; U.uScroll.value = sc; U.uVel.value = reduced ? 0 : vel; U.uPower.value = pw

      const ease = 1 - Math.pow(1 - pw, 3)
      camera.position.set(Math.sin(sc * Math.PI * 2) * 1.7 + mouse.sx * 0.45, 2.3 - sc * 3.4 - mouse.sy * 0.3, 10.5 - sc * 3.8 + (1 - ease) * 9)
      camera.lookAt(0, -0.2 - sc * 0.6, 0)

      hero.visible = pw > 0.02
      const heroFade = 1 - Math.min(sc * 2.2, 0.62)
      const hx = heroBaseX * Math.cos(sc * Math.PI * 3.2)
      hero.position.set(hx, 0.4 - sc * 2.2, -sc * 2)
      hero.scale.setScalar((0.7 + 0.3 * ease) * (1 - sc * 0.35))
      hero.rotation.y = time * 0.12 + sc * 5.5
      hero.rotation.x = time * 0.05 + sc * 1.6
      wire.material.opacity = 0.5 * ease * heroFade; nodes.material.opacity = 0.9 * ease * heroFade; inner.material.opacity = 0.45 * ease * heroFade
      inner.rotation.y = -time * 0.3
      rings.forEach((o, k) => {
        ;((o.g.children[0] as THREE.Line).material as THREE.LineBasicMaterial).opacity = (0.26 - k * 0.04) * ease * heroFade
        const a = time * o.sp * 2.2 + k * 2
        o.g.children[1].position.set(Math.cos(a) * o.r, 0, Math.sin(a) * o.r)
        o.g.rotation.y = time * o.sp * 0.3
      })
      galaxy.rotation.y = 0
      stars.rotation.y = time * 0.004 + sc * 0.6

      renderer.render(scene, camera)
      if (!reduced) raf = requestAnimationFrame(frame)
    }
    if (reduced) {
      // one still frame, redrawn when power changes or the window resizes
      const redraw = () => { last = performance.now() - 16; frame(performance.now()) }
      redraw()
      const iv = setInterval(redraw, 400)
      window.addEventListener('resize', redraw)
      cleanupExtra = () => { clearInterval(iv); window.removeEventListener('resize', redraw) }
    } else {
      raf = requestAnimationFrame(frame)
    }

    return () => {
      cancelAnimationFrame(raf)
      if (cleanupExtra) cleanupExtra()
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', resize)
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [reduced])

  return <div ref={mount} id="scene" aria-hidden="true" />
}
