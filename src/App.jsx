
import About from './components/About'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Porfolio from './components/Portfolio'
import Services from './components/Services'
import Testimonials from './components/Testimonials'
import Trusted from './components/Trusted'

function App() {

  return (
  <main className='bg-[#0B1220] text-white h-screen'>

    <Navbar/>
    <Hero/>
    <Trusted/>
    <Services/>
    <Porfolio/>
    <About/>
    <Testimonials/>
    <Contact/>

  </main>  
  )
}

export default App
