import { FiPlus, FiArrowUpRight } from 'react-icons/fi'

const services = [
  ['Machinery & hydraulic materials', 'We import heavy machinery, including cranes, as well as hydraulic materials. For a quote, share the machine model or material specifications and your delivery city.'],
  ['Electrical breakers & magnets', 'For circuit breakers, tell us the voltage and current rating. For magnets, include the size, shape and intended use.'],
  ['Motors, chargers & inverters', 'We import all kinds of motors, chargers and electric inverters. Send the model number or power rating and the quantity you need.'],
  ['Kitchen items', 'Tell us which kitchen items you need, including the material, size and quantity for each item.'],
  ['Gym equipment', 'For gym equipment, send a list of the machines or other items you need, along with any preferred models and dimensions.'],
]

export default function Services() {
  return <section className="wrap block split services" id="services">
    <div>
      <p className="eyebrow">Product range</p>
      <h2>What we import</h2>
      <a href="#contact" className="textlink">Request a quote <FiArrowUpRight aria-hidden="true" /></a>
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
