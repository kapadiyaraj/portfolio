import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-glass navbar-dark fixed-top py-3"
        style={{ zIndex: 1050 }}
      >
        <div className="container d-flex align-items-center justify-content-between">
          <a
            className="navbar-brand fw-bold m-0 brand-gradient"
            href="#hero"
            onClick={handleLinkClick}
          >
            DEVELOPER.PORTFOLIO
          </a>

          <button
            className="border-0 bg-transparent p-0 d-block d-lg-none"
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            style={{
              zIndex: 1100,
              width: "30px",
              height: "24px",
              cursor: "pointer",
              outline: "none",
              boxShadow: "none",
            }}
          >
            <div
              style={{
                width: "30px",
                height: "2px",
                background: "#fff",
                transition: "transform 0.3s ease, margin 0.3s ease",
                transform: isOpen ? "rotate(45deg) translate(6px, 6px)" : "none",
                marginBottom: isOpen ? "0" : "6px",
              }}
            />
            <div
              style={{
                width: "30px",
                height: "2px",
                background: "#fff",
                transition: "opacity 0.2s ease",
                opacity: isOpen ? 0 : 1,
                marginBottom: isOpen ? "0" : "6px",
              }}
            />
            <div
              style={{
                width: "30px",
                height: "2px",
                background: "#fff",
                transition: "transform 0.3s ease",
                transform: isOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
              }}
            />
          </button>

          <div className="collapse navbar-collapse d-none d-lg-flex justify-content-end">
            <ul className="navbar-nav flex-row align-items-center gap-4">
              <li className="nav-item">
                <a className="nav-link nav-link-glow" href="#hero">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link nav-link-glow" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link nav-link-glow" href="#skills">Skills</a>
              </li>
              <li className="nav-item">
                <a className="nav-link nav-link-glow" href="#projects">Projects</a>
              </li>
              <li className="nav-item ms-2">
                <a className="btn btn-gradient px-4 py-2 rounded-3 text-white" href="#contact">
                  Contact Me
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div
          className="d-lg-none position-fixed top-0 start-0 w-100 vh-100 mobile-menu"
          style={{
            zIndex: 1000,
            paddingTop: "100px",
            overflowY: "auto",
          }}
        >
          <ul className="list-unstyled text-center d-flex flex-column gap-4 m-auto p-0 py-4">
            <li>
              <a className="mobile-link" href="#hero" onClick={handleLinkClick}>
                Home
              </a>
            </li>
            <li>
              <a className="mobile-link" href="#about" onClick={handleLinkClick}>
                About
              </a>
            </li>
            <li>
              <a className="mobile-link" href="#skills" onClick={handleLinkClick}>
                Skills
              </a>
            </li>
            <li>
              <a className="mobile-link" href="#projects" onClick={handleLinkClick}>
                Projects
              </a>
            </li>
            <li className="mt-2">
              <a className="btn btn-gradient btn-lg px-5 py-3 rounded-3 text-white fw-semibold" href="#contact" onClick={handleLinkClick}>
                Contact Me
              </a>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;