import React from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustedClients from './components/TrustedClients'
import PageTabs from './components/PageTabs'
import WhatIsSEO from './components/WhatIsSEO'
import SEOProcess from './components/SEOProcess'
import SixCapabilities from './components/SixCapabilities'
import Projects from './components/Projects'
import WhyEagleEye from './components/WhyEagleEye'
import OtherServices from './components/OtherServices'
import Blogs from './components/Blogs'
import CaseStudies from './components/CaseStudies'
import Testimonials from './components/Testimonials'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <TrustedClients />
        <PageTabs />
        <WhatIsSEO />
        <SEOProcess />
        <SixCapabilities />
        <Projects />
        <WhyEagleEye />
        <OtherServices />
        <Blogs />
        <CaseStudies />
        <Testimonials />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default App
