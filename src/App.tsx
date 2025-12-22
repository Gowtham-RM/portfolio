import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'

// Floating particles component
function FloatingParticles() {
  return (
    <>
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left: `${10 + i * 15}%`,
            width: `${4 + (i % 3) * 2}px`,
            height: `${4 + (i % 3) * 2}px`,
            animationDelay: `${i * 2.5}s`,
            animationDuration: `${15 + i * 3}s`,
          }}
        />
      ))}
    </>
  )
}

export default function App() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated background orbs */}
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      {/* Floating particles */}
      <FloatingParticles />

      {/* Main content */}
      <div className="relative z-10 px-6 md:px-16 lg:px-24 pt-20">
        <Navbar />
        <main className="space-y-24 py-12">
          <Hero />
          <div className="section-divider" />
          <About />
          <div className="section-divider" />
          <Skills />
          <div className="section-divider" />
          <Projects />
          <div className="section-divider" />
          <Education />
          <div className="section-divider" />
          <Achievements />
          <div className="section-divider" />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
