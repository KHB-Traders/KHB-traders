import emailjs from "@emailjs/browser";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

function Contact() {
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_1mwpi5o",
        "template_is7ud4d",
        e.target,
        "35rq8lj8z0TbLxEAt",
      )
      .then(
        () => {
          alert("Message sent successfully!");
          e.target.reset();
        },
        (error) => {
          console.error("FAILED...", error);
          alert("Message could not be sent. Please try again.");
        },
      );
  };

  return (
    <section id="contact" className="container py-5">
      <div className="text-center mb-5">
        <h5 className="text-warning fw-bold">CONTACT US</h5>

        <div
          style={{
            width: "60px",
            height: "3px",
            backgroundColor: "#D4AF37",
            margin: "10px auto 20px",
          }}
        ></div>

        <h2 className="fw-bold">Get In Touch With Us</h2>
      </div>

      <div className="row">
        {/* Contact Form */}

        <div className="col-lg-8">
          <div className="card contact-form shadow-lg p-4">
            <form onSubmit={sendEmail}>
              <div className="mb-3">
                <label className="form-label">Full Name</label>

                <input
                  type="text"
                  name="from_name"
                  className="form-control"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email Address</label>

                <input
                  type="email"
                  name="from_email"
                  className="form-control"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Phone Number</label>

                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  placeholder="Enter your phone number"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="form-label">Message</label>

                <textarea
                  name="message"
                  rows="5"
                  className="form-control"
                  placeholder="Write your message..."
                  required
                ></textarea>
              </div>

              <button type="submit" className="btn btn-warning fw-bold">
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Contact Information */}

        <div className="col-lg-4">
          <div className="card contact-info text-white shadow border-0 p-4 h-100">
            <h3 className="mb-4 text-warning">Contact Information</h3>

            <div className="contact-info-item">
              <FaMapMarkerAlt className="text-warning" />
              <span>
                House No 38, Block 9, Sector B1, Township, Lahore, Pakistan
              </span>
            </div>

            <div className="contact-info-item">
              <FaPhoneAlt className="text-warning" />
              <span>+92 321 4710220</span>
            </div>

            <div className="contact-info-item">
              <FaEnvelope className="text-warning" />
              <span>traderskhb@gmail.com</span>
            </div>

            <div className="contact-info-item">
              <FaClock className="text-warning" />
              <span>Mon - Sat | 9:00 AM - 6:00 PM</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
