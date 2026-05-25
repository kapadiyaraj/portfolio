// import React from "react";

// const Hero = () => {
//   return (
//     <section
//       id="hero"
//       className="min-vh-screen d-flex align-items-center py-5 bg-dark text-white"
//     >
//       <div className="container" style={{ marginTop: "80px" }}>
//         {/* Added h-100 and align-items-center to keep things mathematically level */}
//         <div className="row align-items-center justify-content-between g-4 g-lg-5 w-100 m-0">
//           {/* Left Column: Text Content */}
//           <div className="col-12 col-md-7 order-2 order-md-1 text-center text-md-start">
//             <div className="mb-3">
//               <span className="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-3 py-2 rounded-pill fw-semibold">
//                 AVAILABLE FOR OPPORTUNITIES
//               </span>
//             </div>

//             <h1 className="display-4 fw-bold mb-3 tracking-tight text-white">
//               Hi, I'm <span className="text-success">Raj </span>
//             </h1>

//             <h2 className="h3 fw-semibold mb-3 text-white-50">
//               Building High-Performance Web Applications.
//             </h2>

//             <p
//               className="lead mb-4 mx-auto mx-md-0 text-white-50"
//               style={{ maxWidth: "540px", fontSize: "1.05rem" }}
//             >
//               {/* I am a software engineer specializing in building scalable, robust full-stack applications. 
//               Currently focused on crafting clean, responsive digital experiences using the MERN ecosystem. */}
//               I am a frontend-focused developer with knowledge of the MERN
//               stack, passionate about building clean, responsive, and
//               interactive web applications.
//             </p>

//             <p
//               className="lead mb-4 mx-auto mx-md-0 text-white-50"
//               style={{ maxWidth: "540px", fontSize: "1.05rem" }}
//             >
//               Skilled in HTML, CSS, JavaScript, and React.js, with experience
//               creating modern user-friendly digital experiences.”{" "}
//             </p>

//             {/* Action Buttons */}
//             <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-3">
//               <a
//                 href="#projects"
//                 className="btn btn-success px-4 py-2.5 fw-medium rounded-3 shadow-sm text-decoration-none text-white"
//               >
//                 View My Work
//               </a>
//               <a
//                 href="/Raj_Kapadiya_2026_CV.pdf"
//                 download
//                 className="btn btn-outline-light px-4 py-2.5 fw-medium rounded-3 text-decoration-none"
//               >
//                 Download CV
//               </a>
//             </div>
//           </div>

//           {/* Right Column: Fixed Image Structural Container */}
//           <div className="col-12 col-md-5 order-1 order-md-2 d-flex justify-content-center align-items-center">
//             <div
//               className="position-relative w-100"
//               style={{ maxWidth: "320px", aspectRatio: "1/1" }}
//             >
//               <img
//                 src="/assets/images/profile.jpg"
//                 alt="Profile Portrait"
//                 className="w-100 h-100 object-fit-cover rounded-4 shadow-lg border border-secondary border-opacity-25 d-block"
//                 onError={(e) => {
//                   // Fallback container in case the image file path is physically missing or mistyped
//                   e.target.style.display = "none";
//                   e.target.parentNode.style.background = "#198754";
//                   e.target.parentNode.innerHTML =
//                     '<div class="d-flex w-100 h-100 align-items-center justify-content-center text-white fw-bold">Profile Pic</div>';
//                 }}
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Hero;




import React from "react";
import "../assets/css/hero.css";
import profile from "../assets/images/profile.jpg";

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      {/* Decorative background blur orbs */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />

      <div className="hero-container">
        <div className="hero-row">
          
          {/* Left Side: Text Content */}
          <div className="hero-content">
            <div className="badge-wrapper">
              <span className="opportunity-badge">
                AVAILABLE FOR OPPORTUNITIES
              </span>
            </div>

            <h1 className="hero-title">
              Hi, I'm <span className="highlight-text">Raj</span>
            </h1>

            <h2 className="hero-subtitle">
              Building High-Performance Web Applications.
            </h2>

            <p className="hero-description">
              I am a frontend-focused developer with knowledge of the MERN
              stack, passionate about building clean, responsive, and
              interactive web applications.
            </p>

            <p className="hero-description">
              Skilled in HTML, CSS, JavaScript, and React.js, with experience
              creating modern user-friendly digital experiences.
            </p>

            {/* Action Buttons */}
            <div className="hero-btn-group">
              <a href="#projects" className="btn-primary">
                View My Work
              </a>
              <a href="/Raj_Kapadiya_2026_CV.pdf" download className="btn-outline">
                Download CV
              </a>
            </div>
          </div>

          {/* Right Side: Profile Image */}
          <div className="hero-image-container">
            <div className="hero-image-wrapper">
              <img
                src={profile}
                alt="Profile Portrait"
                className="hero-profile-img"
                onError={(e) => {
                  e.target.style.display = "none";
                  e.target.parentNode.style.background = "#22c55e";
                  e.target.parentNode.innerHTML =
                    '<div style="display:flex; width:100%; height:100%; align-items:center; justify-content:center; color:#ffffff; font-weight:bold;">Profile Pic</div>';
                }}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
