import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navigation from './component/navigation'
import Hero from './component/Hero'
import Patterns from './component/Patterns'
import Card from './component/Card'
import Proposal from './component/Proposal'
import CaseStudy from './component/caseStudy'
import Services from './component/services'
import Testimonials from './component/testimonial'
import Contact from './component/contact'
import Team from './component/team'
import Footer from './component/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navigation/>
      <Hero/>
      <Patterns/>
      <Card/>
      <Proposal/>
      <CaseStudy/>
      <Services/>
      <Team/>
      <Testimonials/>
      <Contact/>
      <Footer/>

    </>
  )
}

export default App
