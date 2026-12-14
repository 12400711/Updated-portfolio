import { MotionConfig } from 'motion/react'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Skills } from './components/sections/Skills'
import { Projects } from './components/sections/Projects'
import { Experience } from './components/sections/Experience'
import { Marquee } from './components/sections/Marquee'
import { Contact } from './components/sections/Contact'
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-md focus:bg-accent focus:text-on-accent focus:px-4 focus:py-2">Skip to content</a>
      <Navbar />
      <main><Hero /><Marquee /><About /><Skills /><Projects /><Experience /><Contact /></main>
      <Footer />
    </MotionConfig>
  )
}
