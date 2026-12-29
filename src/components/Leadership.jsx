import { FiPhone } from 'react-icons/fi'

const team = [
  ['Muhammad Arshad Suleman', 'CEO', '0321 4710220'],
  ['Muhammad Amjad Suleman', 'Director', '0321 0833323'],
  ['Muhammad Khizar Arshad', 'Director', '0321 1483120'],
]

export default function Leadership() {
  return <section id="leadership" className="wrap block leadership">
    <p className="eyebrow">KHB Traders</p>
    <h2>Our leadership</h2>
    <ul>
      {team.map(([name, role, number]) =>
        <li key={number}>
          <h3>{name}</h3>
          <p>{role}</p>
          <a href={'tel:+92' + number.slice(1).replace(' ', '')} aria-label={'Call ' + name + ' on ' + number}>
            <FiPhone aria-hidden="true" />{number}
          </a>
        </li>
      )}
    </ul>
  </section>
}
