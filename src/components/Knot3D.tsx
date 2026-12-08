import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/** Fixed full-page WebGL background. Stays put while the page scrolls; scroll only turns the shape and shifts its color. */
export default function Knot3D() {
  const wrap = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = wrap.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const small = innerWidth < 768
    let renderer: THREE.WebGLRenderer
    try { renderer = new THREE.WebGLRenderer({ antialias: !small, alpha: true, powerPreference: 'low-power' }) } catch { return }
    renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2))
    renderer.domElement.style.cssText = 'width:100%;height:100%;display:block'
    el.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    const cam = new THREE.PerspectiveCamera(45, 1, 0.1, 50)
    const grp = new THREE.Group(); scene.add(grp)
    const knotGeo = new THREE.TorusKnotGeometry(1.25, 0.36, small ? 160 : 280, small ? 20 : 36)
    const knotMat = new THREE.PointsMaterial({ color: 0xf59e0b, size: small ? 0.034 : 0.026, transparent: true, opacity: 0.95, depthWrite: false })
    const coreGeo = new THREE.IcosahedronGeometry(0.62, 1)
    const coreMat = new THREE.MeshBasicMaterial({ color: 0x8b5cf6, wireframe: true, transparent: true, opacity: 0.7 })
    const core = new THREE.Mesh(coreGeo, coreMat)
    grp.add(new THREE.Points(knotGeo, knotMat), core)
    const N = small ? 180 : 420, pos = new Float32Array(N * 3)
    for (let i = 0; i < pos.length; i++) pos[i] = (Math.random() - 0.5) * 16
    const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const starMat = new THREE.PointsMaterial({ color: 0xc4b5fd, size: 0.03, transparent: true, opacity: 0.55, depthWrite: false })
    const stars = new THREE.Points(starGeo, starMat); scene.add(stars)

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false); cam.aspect = w / h
      const portrait = w / h < 1.1
      cam.position.z = portrait ? 7.4 : 5.4
      grp.position.set(portrait ? 0 : w >= 1024 ? 2.1 : 1.3, portrait ? 0.9 : 0, 0)
      cam.updateProjectionMatrix()
    }
    const ro = new ResizeObserver(resize); ro.observe(el); resize()
    let mx = 0, my = 0, p = 0, t = 0, raf = 0
    const onMove = (e: PointerEvent) => { mx = (e.clientX / innerWidth - 0.5) * 2; my = (e.clientY / innerHeight - 0.5) * 2 }
    const base = small ? 0.4 : 0.9, floor = small ? 0.25 : 0.42
    const onScroll = () => {
      p = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)
      const f = Math.min(1, scrollY / (innerHeight * 0.7)) // soften (not erase) the 3D shape after the hero
      el.style.opacity = String(base - (base - floor) * f)
    }
    addEventListener('pointermove', onMove, { passive: true }); addEventListener('scroll', onScroll, { passive: true }); onScroll()
    const a = new THREE.Color(0xf59e0b), b = new THREE.Color(0x8b5cf6)
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (document.hidden) return
      if (!reduce) t += 0.005
      grp.rotation.y += (mx * 0.6 + t + p * 6 - grp.rotation.y) * 0.05
      grp.rotation.x += (my * 0.4 + p * 2 - grp.rotation.x) * 0.05
      core.rotation.y = -t * 2; core.rotation.z = t
      knotMat.color.copy(a).lerp(b, p); stars.rotation.y = t * 0.2
      renderer.render(scene, cam)
    }
    tick()
    return () => {
      cancelAnimationFrame(raf); ro.disconnect()
      removeEventListener('pointermove', onMove); removeEventListener('scroll', onScroll)
      ;[knotGeo, coreGeo, starGeo, knotMat, coreMat, starMat].forEach((x) => x.dispose())
      renderer.dispose(); renderer.domElement.remove()
    }
  }, [])
  return <div ref={wrap} aria-hidden className="pointer-events-none fixed inset-0 -z-10" />
}
