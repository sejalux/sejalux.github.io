import { Suspense, lazy } from 'react'
import { Route, Routes } from 'react-router-dom'
import Nav from './components/Nav'
import Hero from './components/Hero'
import { About, Contact, Footer, Playground, Resume, Work } from './components/Sections'

const CaseStudy = lazy(() => import('./pages/CaseStudy'))

function Home() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero /><Work /><Playground /><About /><Resume /><Contact />
    </main>
  )
}

export default function App() {
  return (
    <>
      <a href="#main" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
      <Nav />
      <Suspense fallback={<div className="min-h-screen" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/case-study/:slug" element={<CaseStudy />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  )
}
