import { FiArrowDownRight } from 'react-icons/fi'

export default function About() {
  return <section id="about">
    <div className="wrap block split about" id="why-us">
      <img loading="lazy" src="/port.webp" alt="Container ship approaching a cargo terminal" width="1120" height="840" />
      <div>
        <p className="eyebrow">About KHB Traders</p>
        <h2>Based in Lahore.<br />Sourcing worldwide.</h2>
        <p>KHB TRADERS PVT LTD works with suppliers in South Korea, Canada and Vietnam to bring machinery and industrial equipment to Pakistan.</p>
        <p>Our team also provides construction services across the country, from individual homes to larger projects.</p>
        <a className="textlink" href="#contact">Contact our team <FiArrowDownRight aria-hidden="true" /></a>
      </div>
    </div>
  </section>
}
