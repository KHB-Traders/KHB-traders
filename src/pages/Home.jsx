import Hero from '../components/Hero'
import StatsSection from '../components/StatsSection'
import About from '../components/About'
import Services from '../components/Services'
import Contact from '../components/Contact'
import Leadership from '../components/Leadership'

export default function Home() {
  return <main id="main">
    <Hero />
    <StatsSection />
    <Services />
    <About />
    <Leadership />
    <Contact />
  </main>
}
