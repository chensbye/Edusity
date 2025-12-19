import React from 'react'
import Navbar from './components/navbar/navbar'
import Hero from './components/hero/hero'
import Programs from './components/programs/programs'
import Title from './components/title/title'
import About from './components/about/about'
import Campus from './components/campus/campus'
import Testimonials from './components/testimonials/testimonials'
import Contact from './components/contact/contact'

const App = () => {
  return (
    <div>
      {/* test */}
      <Navbar/>
      <Hero/>
      <div className = "container">
        <Title subtitle = 'Our programs' title = 'What we offer'/>
        <Programs/>
        <About/>
        <Title subtitle = 'Gallery' title = 'Campus photos'/>
        <Campus/>
        <Title subtitle = 'Testimonials' title = 'What students say'/>
        <Testimonials/>
        <Title subtitle = 'Contact Us' title = 'Get in touch'/>
        <Contact/>
      </div>
    </div>
  )
}

export default App
