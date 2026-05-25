import React from "react";
import  "../assets/css/Footer.css"
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowUp,
} from "react-icons/fa6";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer-section position-relative">
      {/* Gradient Top Border */}
      <div className="footer-gradient-line"></div>

      <div className="container py-5">
        <div className="row g-4 align-items-center">
          {/* Left */}
          <div className="col-12 col-lg-4 text-center text-lg-start">
            <h3 className="footer-logo">
              Raj <span>Kapadiya</span>
            </h3>

            <p className="footer-text mt-3">
              Frontend-focused developer with knowledge of the MERN stack,
              passionate about building modern and responsive web applications.
            </p>
          </div>

          {/* Center */}
          <div className="col-12 col-lg-4">
            <div className="footer-links">
              <a href="#hero">Home</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#projects">Projects</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          {/* Right */}
          <div className="col-12 col-lg-4 text-center text-lg-end">
            <div className="footer-socials">
              <a
                href="ttps://github.com/rajkapadiya"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/rajkapadiya"
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaLinkedin />
              </a>

              <a href="mailto:yourmail@example.com">
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="footer-bottom mt-5">
          <p>
            © 2026 Raj Kapadiya. All rights reserved.
          </p>

          <button onClick={scrollToTop} className="scroll-top-btn">
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;