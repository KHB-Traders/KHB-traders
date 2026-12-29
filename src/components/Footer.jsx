import { FiArrowUp } from 'react-icons/fi'
import Brand from './Brand'

export default function Footer() {
  return <footer>
    <div className="wrap">
      <Brand />
      <small>© 2026 KHB TRADERS PVT LTD</small>
      <a href="#home">Back to top <FiArrowUp aria-hidden="true" /></a>
    </div>
  </footer>
}
