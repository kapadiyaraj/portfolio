// import React from "react";
// import "../assets/css/about.css";

// const About = () => {
//   return (
//     <section id="about" className="about-section-light py-5 position-relative">
//       <div className="section-orb section-orb-1" />
//       <div className="section-orb section-orb-2" />

//       <div className="container py-4 position-relative">
//         <div className="text-center text-md-start mb-5">
//           <h2 className="display-5 fw-bold mb-2 about-title">About Me</h2>
//           <div className="about-line mx-auto mx-md-0" />
//         </div>

//         {/* Custom responsive row container */}
//         <div className="about-row">
          
//           {/* Left Column (Who I Am) */}
//           <div className="about-col-left">
//             <h3 className="h4 fw-semibold about-subtitle mb-3">Who I Am</h3>
//             <p
//               className="about-text mb-4"
//               style={{ fontSize: "1.05rem", lineHeight: "1.8" }}
//             >
//               I’m a passionate frontend developer with knowledge of the MERN
//               stack, focused on building clean, responsive, and visually
//               engaging web applications. I enjoy turning ideas into smooth,
//               interactive digital experiences using HTML, CSS, JavaScript, and
//               React.js.
//             </p>
//             <p
//               className="about-text mb-0"
//               style={{ fontSize: "1.05rem", lineHeight: "1.8" }}
//             >
//               Along with frontend development, I’m continuously improving my
//               full-stack skills with the MERN ecosystem. My goal is to create
//               modern, scalable, and user-friendly applications with clean code
//               and strong performance.
//             </p>
//           </div>

//           {/* Right Column (Cards Container) */}
//           <div className="about-col-right">
//             <div className="card-grid">
              
//               <div className="about-card p-4 rounded-4">
//                 <h4 className="h5 fw-bold mb-1 about-card-title">Education</h4>
//                 <p className="m-0 small fw-medium about-card-main">
//                   Bachelor of Computer Applications / Engineering
//                 </p>
//                 <p className="m-0 small about-card-sub">
//                   Focused on software development and architecture
//                 </p>
//               </div>

//               <div className="about-card p-4 rounded-4">
//                 <h4 className="h5 fw-bold mb-1 about-card-title">Focus Area</h4>
//                 <p className="m-0 small fw-medium about-card-main">
//                   Frontend + MERN Development
//                 </p>
//                 <p className="m-0 small about-card-sub">
//                   React, Node.js, Express, MongoDB, and modern UI design
//                 </p>
//               </div>

//               <div className="about-card p-4 rounded-4 full-width-card">
//                 <h4 className="h5 fw-bold mb-1 about-card-title">Tech Stack</h4>
//                 <p className="m-0 small about-card-sub">
//                   HTML • CSS • JavaScript • React • Node.js • Express • MongoDB
//                 </p>
//               </div>

//             </div>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;




// pure css



import React from "react";
import "../assets/css/about.css";

const About = () => {
  return (
    <section id="about" className="about-section-light">
      <div className="section-orb section-orb-1" />
      <div className="section-orb section-orb-2" />

      <div className="about-container">
        <div className="about-header">
          <h2 className="about-title">About Me</h2>
          <div className="about-line" />
        </div>

        <div className="about-row">
          <div className="about-col-left">
            <h3 className="about-subtitle">Who I Am</h3>

            <p className="about-text">
              I’m a passionate frontend developer with knowledge of the MERN
              stack, focused on building clean, responsive, and visually
              engaging web applications. I enjoy turning ideas into smooth,
              interactive digital experiences using HTML, CSS, JavaScript, and
              React.js.
            </p>

            <p className="about-text">
              Along with frontend development, I’m continuously improving my
              full-stack skills with the MERN ecosystem. My goal is to create
              modern, scalable, and user-friendly applications with clean code
              and strong performance.
            </p>
          </div>

          <div className="about-col-right">
            <div className="card-grid">
              <div className="about-card">
                <h4 className="about-card-title">Education</h4>
                <p className="about-card-main">
                  Bachelor of Computer Applications / Engineering
                </p>
                <p className="about-card-sub">
                  Focused on software development and architecture
                </p>
              </div>

              <div className="about-card">
                <h4 className="about-card-title">Focus Area</h4>
                <p className="about-card-main">Frontend + MERN Development</p>
                <p className="about-card-sub">
                  React, Node.js, Express, MongoDB, and modern UI design
                </p>
              </div>

              <div className="about-card full-width-card">
                <h4 className="about-card-title">Tech Stack</h4>
                <p className="about-card-sub">
                  HTML • CSS • JavaScript • React • Node.js • Express • MongoDB
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;