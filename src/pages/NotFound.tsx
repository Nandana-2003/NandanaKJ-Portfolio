import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
      <p className="grad-text text-8xl font-extrabold sm:text-9xl">404</p>
      <h1 className="mt-4 text-2xl font-bold sm:text-3xl">This page drifted out of orbit</h1>
      <p className="mt-3 max-w-md text-mute">The page you are looking for does not exist or has moved.</p>
      <Link to="/" className="btn-primary mt-8"><Home size={16} /> Back to home</Link>
    </section>
  )
}
