import Navbar from './components/Navbar'
import Home from './pages/Home'
import Footer from './components/Footer'

export default function App() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <Navbar />
    <Home />
    <Footer />
  </>
}
