import React from "react";
import Navbar from "../Components/Navbar/Navbar";
import Footer from "../Components/Footer/Footer";
import HeroImg from "../Components/Hero/HeroImg";
import "./Experiences.css";

const Experiences = ({ embedded = false }) => {
  const experiences = [
    {
      role: "Full Stack MERN Developer",
      company: "Superchat LLC ",
      companyUrl: "https://superchat.in/",
      dateRange: "Nov 2025 — May 2026",
      mode: "On-site",
      location: "Hyderabad, India",
      highlights: [
        "Worked on multiple real-world, fast-paced product builds.",
        "Contributed to projects: Accrehealth, Strikin, SuperchatAI.",
        "Collaborated with team members to implement features, fix issues, and improve application performance.",
      ],
      tags: ["React", "Node.js", "MongoDB", "Express", "Swagger", "API"],
    },
    {
      role: "Full Stack MERN Developer Intern",
      company: "Nullclass private limited",
      companyUrl: "https://www.nullclass.com/",
      dateRange: "Aug 2025 — Sept. 2026",
      mode: "Remote",
      location: "Hyderabad, India",
      highlights: [
        "Built web development projects using React.js, JavaScript, HTML, and CSS..",
        "Worked on projects involving YouTube-style interfaces, portfolio websites, and e-commerce modules..",
      ],
      tags: ["React", "Node.js", "MongoDB", "ExpressJS", "API"],
    },
    {
      role: "Frontend Developer Intern",
      company: "Jamuna Foundation",
      companyUrl: "https://www.linkedin.com/company/jamunafoundationngo/posts/",
      dateRange: "July 2025",
      mode: "Remote",
      location: "Hyderabad, India",
      highlights: [
        "Created a personal portfolio eloped responsive frontend interfaces using HTML, CSS, and JavaScript.website and a donation calculator project.",
        "Gained practical experience in frontend development and project delivery.",
      ],
      tags: [
        "React",
        "JavaScript",
        "jQuery",
        "Bootstrap",
        "TailwindCSS",
        "MUI",
      ],
    },
    {
      role: "Full Stack MERN Developer training",
      company: "Naresh IT",
      companyUrl: "https://nareshit.com/",
      dateRange: "Jan 2025 - July 2025",
      mode: "On-site",
      location: "Hyderabad, India",
      highlights: [
        "Completed Full Stack Web Development training focused on the MERN stack.",
        "Built practical projects and strengthened JavaScript and React fundamentals..",
      ],
      tags: [
        "HTML/HTML5",
        "CSS/CSS3",
        "React",
        "JavaScript",
        "jQuery",
        "Bootstrap",
        "TailwindCSS",
        "MUI",
        "ExpressJS",
        "Node.js",
        "MongoDB",
        "API",
      ],
    },
  ];

  return (
    <div className="exp-page">
      {!embedded && <Navbar />}
      <HeroImg
        heading="Experiences."
        paraText="A look at my professional experience and the projects I've contributed to."
      />

      <section className="exp-wrap">
        <div className="exp-timeline">
          {experiences.map((exp) => (
            <article
              key={`${exp.role}-${exp.company}-${exp.dateRange}-$`}
              className="exp-card"
            >
              <div className="exp-role">
                <h3>
                  {exp.role} —{" "}
                  <a
                    href={exp.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${exp.company} website`}
                  >
                    {exp.company}
                  </a>
                </h3>
              </div>

              <div className="exp-meta">
                <span className="chip">{exp.dateRange}</span>
                <span className="chip">{exp.mode}</span>
                <span className="chip">{exp.location}</span>
              </div>

              <ul className="exp-points">
                {exp.highlights.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {exp.tags?.length ? (
                <div className="exp-tags" aria-label="Skills and tools">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="exp-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      {!embedded && <Footer />}
    </div>
  );
};

export default Experiences;
