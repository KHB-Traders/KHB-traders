import { FiArrowDownRight, FiPhone } from 'react-icons/fi'

export default function Hero() {
  return <section className="hero" id="home">
    <picture>
      <source media="(max-width: 760px)" srcSet="/excavator-small.webp" />
      <img fetchPriority="high" width="1984" height="793" src="/excavator.webp" alt="" />
    </picture>
    <div className="wrap">
      <h1><span className="eyebrow">KHB TRADERS PVT LTD</span>
        Heavy machinery<br /><span className="accent">&amp;</span> construction
      </h1>
      <p>We import heavy machinery and industrial equipment and provide construction services across Pakistan.</p>
      <div className="actions">
        <a className="btn sand" href="#services">Explore services <FiArrowDownRight aria-hidden="true" /></a>
        <a className="phone" href="tel:+923214710220"><FiPhone aria-hidden="true" /> +92 321 4710220</a>
      </div>
    </div>
  </section>
}
