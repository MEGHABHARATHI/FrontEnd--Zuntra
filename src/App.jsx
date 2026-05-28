import React from 'react'
import Navbar from './components/layout/Navbar'
import Hero from './sections/Hero'
import Trust from './sections/Trust'
import Features from './sections/Features'
import NeoPOP from './sections/NeoPOP'
import Testimonials from './sections/Testimonials'
import Security from './sections/Security'
import AppDownload from './sections/AppDownload'
import Footer from './components/layout/Footer'

function App() {
  return (
    <div className="bg-cred-black min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <Features />
        <NeoPOP />
        <Testimonials />
        <Security />
        <AppDownload />
      </main>
      <Footer />
    </div>
  )
}

export default App
