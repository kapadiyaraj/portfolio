import "../assets/css/contact.css";
import React from "react";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaLocationDot,
} from "react-icons/fa6";

const Contact = () => {
  return (
    <section id="contact" className="contact-section py-5">
      <div className="container py-4">
        {/* Heading */}
        <div className="text-center mb-5">
          <span className="contact-tag">CONTACT</span>

          <h2 className="contact-title mt-3">
            Let’s Build Something Amazing Together
          </h2>

          <p className="contact-subtitle mx-auto mt-3">
            Open to frontend opportunities, MERN stack projects, internships,
            and creative collaborations.
          </p>
        </div>

        {/* Main Layout */}
        <div className="row align-items-center g-4">
          {/* Left Side */}
          <div className="col-12 col-lg-5">
            <div className="contact-left-card">
              <div className="floating-shape shape-1"></div>
              <div className="floating-shape shape-2"></div>

              <span className="availability-pill">
                Available for Opportunities
              </span>

              <h3 className="left-title mt-4">
                Frontend & MERN Stack Developer
              </h3>

              <p className="left-text">
                Passionate about creating modern, responsive, and interactive
                digital experiences with clean UI and scalable development.
              </p>

              <div className="left-gradient-line"></div>
            </div>
          </div>

          {/* Right Side */}
          <div className="col-12 col-lg-7">
            <div className="contact-grid">
              {/* Email */}
              <a
                href="mailto:rajkapadiya@gmail.com"
                className="contact-card email-card text-decoration-none"
              >
                <div className="icon-wrapper">
                  <FaEnvelope />
                </div>

                <div>
                  <h4>Email</h4>
                  <p>kapadiyaraj123@gmail.com</p>
                </div>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/rajkapadiya"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card github-card text-decoration-none"
              >
                <div className="icon-wrapper">
                  <FaGithub />
                </div>

                <div>
                  <h4>GitHub</h4>
                  <p>github.com/rajkapadiya</p>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com/in/rajkapadiya"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card linkedin-card text-decoration-none"
              >
                <div className="icon-wrapper">
                  <FaLinkedin />
                </div>

                <div>
                  <h4>LinkedIn</h4>
                  <p>linkedin.com/in/rajkapadiya</p>
                </div>
              </a>

              {/* Location */}
              <div className="contact-card location-card">
                <div className="icon-wrapper">
                  <FaLocationDot />
                </div>

                <div>
                  <h4>Location</h4>
                  <p>Ahmedabad, India</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;