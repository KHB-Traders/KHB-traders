import { FaCheckCircle } from "react-icons/fa";

function About() {
  return (
    <section id="about" className="container py-5">

      <div className="row align-items-center">

        {/* Left Side Image */}
                  <div className="col-lg-6 text-center">
            <img
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900"
              className="img-fluid rounded shadow"
              alt="Construction"
            />
          </div>

        

        {/* Right Side Content */}
        <div className="col-lg-6">

          <h5 className="text-warning fw-bold">
            ABOUT KHB TRADERS PVT LTD
          </h5>

          <h2 className="fw-bold mb-4">
            Building Trust Through Quality & Experience
          </h2>

          <p className="text-secondary">
            KHB TRADERS PVT LTD is a Pakistan-based company specializing in
            international trading, heavy machinery imports, industrial
            equipment sourcing, and professional construction services.
          </p>

          <p className="text-secondary">
            We work with trusted suppliers in South Korea, Canada and Vietnam
            to deliver reliable machinery while providing high-quality
            construction solutions across Pakistan.
          </p>

          <div className="mt-4">

            <p>
              <FaCheckCircle className="text-warning me-2" />
              Trusted International Suppliers
            </p>

            <p>
              <FaCheckCircle className="text-warning me-2" />
              Professional Construction Services
            </p>

            <p>
              <FaCheckCircle className="text-warning me-2" />
              Quality Machinery & Equipment
            </p>

            <p>
              <FaCheckCircle className="text-warning me-2" />
              Customer Satisfaction
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;