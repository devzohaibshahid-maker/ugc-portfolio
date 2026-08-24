import { Nav } from './components/sections/Nav'
import { Hero } from './components/sections/Hero'
import { Testimonials } from './components/sections/Testimonials'
import { Stats } from './components/sections/Stats'
import { Journey } from './components/sections/Journey'
import { Pillars } from './components/sections/Pillars'
import { Workflow } from './components/sections/Workflow'
import { Statement } from './components/sections/Statement'
import { Portfolio } from './components/sections/Portfolio'
import { ContactForm } from './components/sections/ContactForm'
import { FAQ } from './components/sections/FAQ'
import { Footer } from './components/sections/Footer'

function App() {
  return (
    <div className="min-h-screen bg-ink text-bone">
      <Nav />
      <main>
        <Hero />
        <Testimonials />
        <Stats />
        <Journey />
        <Pillars />
        <Workflow />
        <Statement />
        <Portfolio />
        <ContactForm />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}

export default App
