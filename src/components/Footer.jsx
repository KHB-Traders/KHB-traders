import {
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer
      className="pt-5 pb-3"
      style={{ backgroundColor: "#111", color: "#fff" }}
    >
      <div className="container">
        <div className="row gy-5">

          {/* Company */}

          <div className="col-lg-4">

            <h4 className="footer-heading">KHB TRADERS PVT LTD</h4>

            <p className="text-secondary mt-3">
              Building Global Connections through Construction,
              Heavy Machinery Imports, Industrial Equipment and
              International Trade.
            </p>

            <p>
              <FaMapMarkerAlt className="text-warning me-2" />
              House No 38, Block 9, Sector B1, Township, Lahore, Pakistan
            </p>

            <p>
              <FaPhoneAlt className="text-warning me-2" />
              +92 321 4710220
            </p>

            <p>
              <FaEnvelope className="text-warning me-2" />
              traderskhb@gmail.com
            </p>

          </div>

          {/* Quick Links */}

          <div className="col-lg-2">

            <h4 className="footer-heading">Quick Links</h4>

            <p>
              <a href="#home" className="text-decoration-none text-secondary">
                Home
              </a>
            </p>

            <p>
              <a href="#about" className="text-decoration-none text-secondary">
                About
              </a>
            </p>

            <p>
              <a href="#services" className="text-decoration-none text-secondary">
                Services
              </a>
            </p>

            <p>
              <a href="#contact" className="text-decoration-none text-secondary">
                Contact
              </a>
            </p>

          </div>

          {/* Services */}

          <div className="col-lg-3">

            <h4 className="footer-heading">Services</h4>

            <p>Construction</p>
            <p>Heavy Machinery</p>
            <p>Industrial Equipment</p>
            <p>International Trade</p>

          </div>

          {/* Follow Us */}

          <div className="col-lg-3">

            <h4 className="footer-heading">Follow Us</h4>

            <div className="d-flex gap-3">

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-icon text-decoration-none"
              >
                <FaFacebookF />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-icon text-decoration-none"
              >
                <FaLinkedinIn />
              </a>

              <a
                href="https://wa.me/923214710220"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-icon text-decoration-none"
              >
                <FaWhatsapp />
              </a>

            </div>

          </div>

        </div>

        <hr className="border-secondary my-4" />

        <p className="text-center text-secondary mb-0">
          © 2026 KHB TRADERS PVT LTD. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;