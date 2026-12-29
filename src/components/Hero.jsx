import { FiArrowDownRight, FiPhone } from 'react-icons/fi'

export default function Hero() {
  return <section className="hero" id="home">
    <picture>
      <source media="(max-width: 760px)" srcSet="/excavator-small.webp" />
      <img fetchPriority="high" width="1984" height="793" src="/excavator.webp" alt="" />
    </picture>
    <div className="wrap">
      <div className="eyebrow">Importers in Lahore, Pakistan</div>
      <h1>KHB <span className="accent">TRADERS</span></h1>
      <p>We import machinery, electrical components, hydraulic materials, kitchen items and gym equipment for customers across Pakistan.</p>
      <div className="actions">
        <a className="btn sand" href="#services">View imports <FiArrowDownRight aria-hidden="true" /></a>
        <a className="phone" href="tel:+923214710220"><FiPhone aria-hidden="true" /> +92 321 4710220</a>
      </div>
    </div>
  </section>
}
