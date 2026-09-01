import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark px-4">
      <div className="container">
        <a className="navbar-brand fw-bold fs-3" href="#">
          <span style={{ color: "#D4AF37" }}>KHB</span> TRADERS PVT LTD
        </a>

        <div className="d-flex align-items-center">
          <a href="#home" className="nav-link text-white mx-2">
            Home
          </a>

          <a href="#about" className="nav-link text-white mx-2">
            About
          </a>

          <a href="#services" className="nav-link text-white mx-2">
            Services
          </a>

          <a href="#contact" className="nav-link text-white mx-2">
            Contact
          </a>
        </div>

        <div className="d-flex align-items-center">
          <FaPhoneAlt className="text-warning me-2" />

          <span className="text-white me-4">+92 321 4710220</span>

          <FaEnvelope className="text-warning me-2" />

          <span className="text-white">traderskhb@gmail.com</span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
