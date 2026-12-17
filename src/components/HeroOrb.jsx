import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { prefersReducedMotion } from '../lib/motion'

// Ashima simplex noise (MIT)
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`

const VERT = /* glsl */ `
uniform float uTime; uniform float uAmp; uniform vec2 uMouse;
varying vec3 vNormal; varying vec3 vView; varying float vNoise;
${NOISE}
void main(){
  vec3 p = position;
  float n = snoise(normal * 1.4 + vec3(uTime * 0.18, uTime * 0.12, uMouse.x * 0.6));
  float n2 = snoise(normal * 3.2 - vec3(0.0, uTime * 0.25, uMouse.y * 0.6)) * 0.35;
  float d = (n + n2) * uAmp;
  p += normal * d;
  vNoise = d;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`

const FRAG = /* glsl */ `
uniform vec3 uEmber; uniform vec3 uIce; uniform float uTime;
varying vec3 vNormal; varying vec3 vView; varying float vNoise;
void main(){
  float fres = pow(1.0 - max(dot(vNormal, vView), 0.0), 2.4);
  float band = smoothstep(-0.25, 0.35, vNoise);
  vec3 base = mix(vec3(0.02, 0.02, 0.03), uEmber * 0.4, band * 0.55);
  vec3 rim = mix(uIce, uEmber, smoothstep(-0.4, 0.6, vNormal.y + vNoise));
  vec3 col = base + rim * fres * 1.45;
  float lines = smoothstep(0.92, 1.0, sin((vNoise * 26.0) + uTime * 0.6) * 0.5 + 0.5) * 0.18;
  col += uEmber * lines * (1.0 - fres);
  gl_FragColor = vec4(col, 1.0);
}`

const DUST_VERT = /* glsl */ `
uniform float uTime; uniform float uPx; attribute float aSeed;
varying float vA;
void main(){
  vec3 p = position;
  p.y += sin(uTime * 0.2 + aSeed * 6.28) * 0.15;
  p.x += cos(uTime * 0.15 + aSeed * 3.0) * 0.1;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = uPx * (0.6 + aSeed) * (6.0 / -mv.z);
  vA = 0.25 + aSeed * 0.6;
  gl_Position = projectionMatrix * mv;
}`

const DUST_FRAG = /* glsl */ `
varying float vA;
void main(){
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  gl_FragColor = vec4(vec3(1.0, 0.9, 0.82), (0.5 - d) * 2.0 * vA * 0.55);
}`

const buildDust = (count) => {
  const geo = new THREE.BufferGeometry()
  const pos = new Float32Array(count * 3)
  const seed = new Float32Array(count)
  for (let i = 0; i < count; i++) {
    const r = 2.6 + Math.random() * 5
    const t = Math.random() * Math.PI * 2
    const ph = Math.acos(2 * Math.random() - 1)
    pos[i * 3] = r * Math.sin(ph) * Math.cos(t)
    pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(t) * 0.7
    pos[i * 3 + 2] = r * Math.cos(ph) - 2
    seed[i] = Math.random()
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1))
  return geo
}

export default function HeroOrb({ progressRef }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      mount.classList.add('orb-fallback')
      return undefined
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100)
    camera.position.set(0, 0, 7.2)

    const uniforms = {
      uTime: { value: 0 },
      uAmp: { value: 0.32 },
      uMouse: { value: new THREE.Vector2() },
      uEmber: { value: new THREE.Color('#ff5b2e') },
      uIce: { value: new THREE.Color('#8cc8ff') },
    }
    const orb = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.55, 128),
      new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms }),
    )
    const group = new THREE.Group()
    group.add(orb)

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.45, 0.004, 8, 220),
      new THREE.MeshBasicMaterial({ color: 0xefe9df, transparent: true, opacity: 0.22 }),
    )
    ring.rotation.x = Math.PI * 0.42
    group.add(ring)
    const ring2 = ring.clone()
    ring2.scale.setScalar(1.18)
    ring2.rotation.set(Math.PI * 0.6, 0.3, 0)
    ring2.material = ring.material.clone()
    ring2.material.opacity = 0.1
    group.add(ring2)
    scene.add(group)

    const dustUniforms = { uTime: uniforms.uTime, uPx: { value: renderer.getPixelRatio() * 3 } }
    const dust = new THREE.Points(
      buildDust(window.innerWidth < 760 ? 260 : 650),
      new THREE.ShaderMaterial({
        vertexShader: DUST_VERT,
        fragmentShader: DUST_FRAG,
        uniforms: dustUniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    )
    scene.add(dust)

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = mount
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      const mobile = w < 760
      group.position.set(mobile ? 0 : 1.35, mobile ? 0.55 : 0, 0)
      group.scale.setScalar(mobile ? 0.78 : 1)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(mount)

    const target = new THREE.Vector2()
    const onMove = (e) => {
      target.set((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1))
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let visible = true
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting })
    io.observe(mount)

    const reduced = prefersReducedMotion()
    const start = performance.now()
    let raf = 0
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible) return
      const t = (performance.now() - start) / 1000
      const scroll = progressRef?.current ?? 0
      uniforms.uTime.value = reduced ? 4 : t
      uniforms.uMouse.value.lerp(target, 0.04)
      uniforms.uAmp.value = 0.32 + scroll * 0.45
      group.rotation.y = uniforms.uMouse.value.x * 0.35 + t * 0.06
      group.rotation.x = -uniforms.uMouse.value.y * 0.2
      ring.rotation.z = t * 0.12
      ring2.rotation.z = -t * 0.08
      camera.position.z = 7.2 - scroll * 2.2
      dust.rotation.y = t * 0.015
      renderer.render(scene, camera)
      if (reduced) cancelAnimationFrame(raf)
    }
    tick()

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      scene.traverse((o) => {
        if (o.geometry) o.geometry.dispose()
        if (o.material) o.material.dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [progressRef])

  return <div className="hero-orb" ref={mountRef} aria-hidden="true" />
}
