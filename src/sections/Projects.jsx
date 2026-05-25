import React from "react";
import "../assets/css/projects.css";
import instagramReel from "../assets/images/instagram-reel.png";
import bokifa from "../assets/images/bokifa.png";
import kalles from "../assets/images/kalles.png";
import amazon from "../assets/images/amazon.png";
import torado from "../assets/images/Torado.png";
import aptitude from "../assets/images/aptitude.png";
const projects = [
  {
    title: "Bokifa Website",
    type: "Frontend Project",
    tech: "React",
    description:
      "Modern responsive business website built with React and clean UI design.",
    image: bokifa,
    live: "https://bokifaa.netlify.app/",
    github: "https://github.com/kapadiyaraj/bokifa",
  },
  {
    title: "Instagram Reel Gallery",
    type: "Frontend Project",
    tech: "HTML, CSS, JavaScript",
    description:
      "Interactive reel gallery inspired layout with smooth UI and responsive design.",
    image: instagramReel,
    live: "https://rajkapadiya-media.netlify.app/",
    github: "#1",
  },
  {
    title: "Kalles Website",
    type: "Frontend Project",
    tech: "React",
    description:
      "Elegant and responsive e-commerce style website built using React.",
    image: kalles,
    live: "https://kalless.netlify.app/",
    github: "https://github.com/kapadiyaraj/kalles",
  },
  {
    title: "Amazon Clone",
    type: "MERN Project",
    tech: "MongoDB, Express, React, Node.js",
    description:
      "Full-stack Amazon clone with authentication, cart, and product features.",
    image: amazon,
    live: "https://rajkapadiya.netlify.app/",
    github: "https://github.com/kapadiyaraj/amazon-mern",
  },
  {
    title: "Torado Website",
    type: "MERN Project",
    tech: "MongoDB, Express, React, Node.js",
    description:
      "Full-stack modern website with scalable structure and interactive pages.",
    image: torado,
    live: "#1",
    github: "#1",
  },
  {
    title: "Online Aptitude System",
    type: "MERN Project",
    tech: "MongoDB, Express, React, Node.js",
    description:
      "Online aptitude exam system with login, quiz flow, and result management.",
    image: aptitude,
    live: "#1",
    github: "#1",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section py-5">
      <div className="container py-4">
        <div className="text-center mb-5">
          <span className="projects-badge">My Projects</span>
          <h2 className="projects-title mt-3 mb-3">Things I Have Built</h2>
          <p className="projects-subtitle mx-auto">
            A mix of frontend and MERN stack projects that show my UI, logic,
            and full-stack development skills.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="project-content">
                <span className="project-type">{project.type}</span>
                <h3 className="project-name">{project.title}</h3>
                <p className="project-tech">{project.tech}</p>
                <p className="project-desc">{project.description}</p>

                <div className="project-actions">
                  <a href={project.live} className="project-btn live-btn">
                    Live Demo
                  </a>
                  <a href={project.github} className="project-btn github-btn">
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;