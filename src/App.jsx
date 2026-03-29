import React from 'react'
import { Header } from './components/Header'
import { MainHero } from './components/MainHero'
import { ConsultationCard } from './components/ConsultationCard'
import { Services } from './components/Services'
import { About } from './components/About'
import { Team } from './components/Team'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { VideoBackground } from './components/VideoBackground'

function App() {
  return (
    <div className="bg-brand-black text-white relative w-full overflow-hidden">
      {/* Global Fixed Video Background */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none opacity-40">
        <VideoBackground />
      </div>

      <div className="relative z-10 w-full">
        {/* Hero wrapper */}
        <div className="relative h-screen w-full">
          <Header />
          <MainHero />
          <ConsultationCard />
        </div>
        
        {/* Modular Sections */}
        <Services />
        <About />
        <Team />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}

export default App
