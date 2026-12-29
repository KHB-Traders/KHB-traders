import { FiPlus, FiArrowUpRight } from 'react-icons/fi'

const services = [
  ['Heavy machinery imports', 'We source and import heavy machinery, including cranes, for projects in Pakistan. For a quote, tell us the machine type, capacity and delivery city.'],
  ['Industrial equipment', 'We work with suppliers in South Korea, Canada and Vietnam to source industrial equipment. Share your specifications, preferred model and quantity.'],
  ['Construction', 'We provide construction services across Pakistan, including house construction. Tell us the site location, size and what you need built.'],
  ['Import & export', 'Our Lahore team handles international trade enquiries. Tell us what you want to import or export, the quantity and the origin and destination.'],
]

export default function Services() {
  return <section className="wrap block split services" id="services">
    <div>
      <p className="eyebrow">Our services</p>
      <h2>What we do</h2>
      <a href="#contact" className="textlink">Discuss your project <FiArrowUpRight aria-hidden="true" /></a>
    </div>
    <div className="list">
      {services.map(([title, description], i) =>
        <details name="services" key={title} open={i === 0}>
          <summary><span aria-hidden="true">0{i + 1}</span>{title}<FiPlus aria-hidden="true" /></summary>
          <p>{description}</p>
        </details>
      )}
    </div>
  </section>
}
