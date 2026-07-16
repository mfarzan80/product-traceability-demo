import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Challenges } from './components/Challenges'
import { Features } from './components/Features'
import { Extensibility } from './components/Extensibility'
import { HowItWorks } from './components/HowItWorks'
import { Benefits } from './components/Benefits'
import { Portfolio } from './components/Portfolio'
import { FAQ } from './components/FAQ'
import { RequestSection } from './components/RequestSection'
import { Footer } from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Challenges />
        <Features />
        <Extensibility />
        <HowItWorks />
        <Benefits />
        <Portfolio />
        <FAQ />
        <RequestSection />
      </main>
      <Footer />
    </>
  )
}

export default App
