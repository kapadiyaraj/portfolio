  import React from "react";
  import "../assets/css/Skills.css";

  const skills = [
    { name: "HTML", level: 95, color: "html" },
    { name: "CSS", level: 90, color: "css" },
    { name: "JavaScript", level: 88, color: "js" },
    { name: "React", level: 85, color: "react" },
    { name: "Node.js", level: 80, color: "node" },
    { name: "Express", level: 78, color: "express" },
    { name: "MongoDB", level: 76, color: "mongo" },
    { name: "Bootstrap", level: 88, color: "bootstrap" },
    

  ];

  const Skills = () => {
    return (
      <section id="skills" className="skills-section py-5 position-relative">
        <div className="skills-orb skills-orb-1" />
        <div className="skills-orb skills-orb-2" />

        <div className="container py-4 position-relative">
          <div className="text-center mb-5">
            <span className="skills-badge">My Skills</span>
            <h2 className="skills-title mt-3 mb-3">Technologies I Work With</h2>
            <p className="skills-subtitle mx-auto">
              I build modern, responsive, and interactive web applications using
              frontend and MERN stack technologies.
            </p>
          </div>

          <div className="row g-4">
            {skills.map((skill, index) => (
              <div className="col-12 col-sm-6 col-lg-3" key={index}>
                <div className="skill-card h-100">
                  <div className={`skill-icon skill-${skill.color}`}>
                    {skill.name.charAt(0)}
                  </div>

                  <h4 className="skill-name">{skill.name}</h4>

                  <div className="skill-bar">
                    <div
                      className={`skill-fill skill-${skill.color}`}
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mt-2">
                    <span className="skill-label">Proficiency</span>
                    <span className="skill-percent">{skill.level}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };

  export default Skills;