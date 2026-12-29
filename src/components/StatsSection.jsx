import { FiGlobe, FiUsers, FiAward, FiTruck } from 'react-icons/fi'

const stats = [
  [FiAward, '10', 'Years of experience'],
  [FiTruck, '1,000', 'Machines imported'],
  [FiUsers, '500', 'Clients served'],
  [FiGlobe, '5', 'Countries served'],
]

export default function StatsSection() {
  return <div id="projects" className="figures">
    <dl id="achievements" className="wrap">
      {stats.map(([Icon, number, title]) => <div key={title}>
        <dt><Icon aria-hidden="true" />{title}</dt>
        <dd>{number}<span>+</span></dd>
      </div>)}
    </dl>
  </div>
}
