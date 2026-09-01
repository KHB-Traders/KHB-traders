import aboutImage from "../assets/about.jpg";

function Hero() {
  return (
    <section id="home" className="hero bg-dark text-white py-5">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <span className="text-warning fw-bold">WELCOME TO KHB TRADERS PVT LTD</span>

            <h1 className="display-3 fw-bold mt-3">
              Building Global Connections
            </h1>

            <p className="lead mt-4">
              Trusted supplier of heavy machinery and industrial equipment from
              South Korea, Canada and Vietnam, delivering reliable construction
              solutions across Pakistan.
            </p>

            <a
              href="#contact"
              className="btn btn-warning btn-lg fw-bold mt-3 mb-4 px-5 py-3 d-inline-block"
            >
              Contact Us
            </a>
          </div>

          <div className="col-lg-6 mb-4">
            <img
              src={aboutImage}
              alt="KHB TRADERS PVT LTD"
              className="img-fluid rounded shadow"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
