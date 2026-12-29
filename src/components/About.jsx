import { FiArrowDownRight } from 'react-icons/fi'

export default function About() {
  return <section id="about">
    <div className="wrap block split about" id="why-us">
      <img loading="lazy" src="/port.webp" alt="Container ship approaching a cargo terminal" width="1120" height="840" />
      <div>
        <p className="eyebrow">About KHB Traders</p>
        <h2>Based in Lahore.<br />Sourcing worldwide.</h2>
        <p>KHB TRADERS PVT LTD is a Lahore-based importer of machinery, industrial equipment and consumer goods. We work with suppliers in South Korea, Canada and Vietnam.</p>
        <p>Our team also handles export enquiries and provides construction services, including house construction, across Pakistan.</p>
        <a className="textlink" href="#leadership">Meet our leadership <FiArrowDownRight aria-hidden="true" /></a>
      </div>
    </div>
  </section>
}
