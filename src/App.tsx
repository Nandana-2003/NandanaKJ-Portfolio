import { lazy, Suspense, useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { scrollMemo } from './ui'
import Loader from './components/Loader'
import Footer from './components/Footer'
import NotFound from './pages/NotFound'

const Knot3D = lazy(() => import('./components/Knot3D'))
const Below = lazy(() => import('./pages/Below'))
const ProjectPage = lazy(() => import('./pages/ProjectPage'))

const Skeleton = () => (
  <div className="mx-auto max-w-7xl space-y-4 px-5 py-24" aria-busy="true" aria-label="Loading">
    {[60, 90, 75].map((w, i) => <div key={i} className="h-8 rounded-xl bg-card/10" style={{ width: `${w}%`, animation: 'shimmer 1.4s infinite' }} />)}
  </div>
)

function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const f = () => setShow(window.scrollY > 700)
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  return (
    <AnimatePresence>
      {show && (
        <motion.button aria-label="Back to top" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}
          onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}
          className="btn-primary fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-4 z-40 !h-11 !w-11 !min-h-0 !p-0">
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}

export default function App() {
  const [ready, setReady] = useState(false)
  const { pathname } = useLocation()
  const { scrollYProgress } = useScroll()
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 24 })
  useEffect(() => { const t = setTimeout(() => setReady(true), 1100); return () => clearTimeout(t) }, [])
  useEffect(() => {
    const y = pathname === '/' ? scrollMemo.y : 0
    const jump = (top: number) => window.scrollTo({ top, behavior: 'instant' as ScrollBehavior })
    if (!y) { jump(0); return }
    let n = 0, raf = 0 // page content loads lazily, so retry until it is tall enough
    const step = () => { jump(y); if (Math.abs(scrollY - y) > 2 && n++ < 60) raf = requestAnimationFrame(step) }
    step()
    return () => cancelAnimationFrame(raf)
  }, [pathname])

  return (
    <>
      <AnimatePresence>{!ready && <Loader key="loader" />}</AnimatePresence>
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-violet focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <div className="aurora fixed inset-0 -z-20" aria-hidden />
      <div className="grid-bg fixed inset-0 -z-20" aria-hidden />
      <div className="scroll-tint pointer-events-none fixed inset-0 -z-20" aria-hidden />
      <motion.div className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-violet to-neon" style={{ scaleX: bar }} aria-hidden />
      <Suspense fallback={null}><Knot3D /></Suspense>
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <motion.div key={pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
          <Suspense fallback={<Skeleton />}>
            <Routes>
              <Route path="/" element={<><Hero /><Suspense fallback={<Skeleton />}><Below /></Suspense></>} />
              <Route path="/projects/:slug" element={<ProjectPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </motion.div>
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
