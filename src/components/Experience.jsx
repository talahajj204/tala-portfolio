import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  CalendarDays,
  Building2,
  Search,
  PawPrint,
  Bug,
} from "lucide-react";

import "../styles/Experience.css";

const experiences = [
  {
    company: "Diraya",
    role: "Software Engineering Intern",
    date: "September 2026 – Present",
    current: true,
    projects: [
      {
        name: "Dynamic Search & Reporting Engine",
        icon: Search,
        description:
          "Developed a metadata-driven web application for dynamic searching and reporting.",
        tasks: [
          "Implemented configurable search forms and role-based access control.",
          "Developed user management and administrative dashboards.",
          "Integrated Excel and CSV export functionality.",
        ],
        technologies: [
          "React.js",
          "ASP.NET Core",
          "C#",
          "SQL Server",
          "Dapper",
          "Docker",
          "JWT",
          "REST APIs",
        ],
      },
      {
        name: "VetiCare – Veterinary Clinic Management System",
        icon: PawPrint,
        description:
          "Developed a full-stack SaaS application for veterinary clinic management.",
        tasks: [
          "Managed pet profiles, appointments, medical records, prescriptions, and billing.",
          "Integrated React dashboards with REST APIs.",
          "Implemented reporting with date filters, CSV export, and print support.",
          "Reduced repeated requests by caching clinic branding data.",
        ],
        technologies: [
          "React.js",
          "ASP.NET Core Web API",
          "Entity Framework Core",
          "SQL Server",
          "REST APIs",
        ],
      },
    ],
  },
  {
    company: "Justech",
    role: "Software Development Intern",
    date: "June 2026 – September 2026",
    current: false,
    projects: [
      {
        name: "Bug Tracking System",
        icon: Bug,
        description:
          "Contributed to the development of a web-based bug tracking system using PHP and Laravel.",
        tasks: [
          "Worked on software issue-tracking functionality.",
        ],
        technologies: ["PHP", "Laravel"],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience-section">

      <motion.div
        className="experience-heading"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="experience-badge">
          <BriefcaseBusiness size={18} />
          MY PROFESSIONAL JOURNEY
        </div>

        <h2>
          Work <span>Experience.</span>
        </h2>

        <p>
          Turning knowledge into real-world solutions through
          hands-on software engineering experience.
        </p>
      </motion.div>

      <div className="experience-timeline">

        {experiences.map((experience) => (
          <motion.article
            className="experience-item"
            key={experience.company}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
          >

            <div className="timeline-marker">
              <BriefcaseBusiness size={22} />
            </div>

            <div className="experience-card">

              <div className="company-header">

                <div className="company-info">
                  <div className="company-icon">
                    <Building2 size={30} />
                  </div>

                  <div>
                    <h3>{experience.company}</h3>
                    <p>{experience.role}</p>
                  </div>
                </div>

                {experience.current && (
                  <div className="current-status">
                    <span />
                    Currently Working
                  </div>
                )}

              </div>

              <div className="experience-date">
                <CalendarDays size={17} />
                {experience.date}
              </div>

              <div className="experience-projects">

                {experience.projects.map((project) => {
                  const Icon = project.icon;

                  return (
                    <div
                      className="experience-project"
                      key={project.name}
                    >
                      <div className="experience-project-title">
                        <div className="project-icon">
                          <Icon size={23} />
                        </div>

                        <h4>{project.name}</h4>
                      </div>

                      <p>{project.description}</p>

                      <ul>
                        {project.tasks.map((task) => (
                          <li key={task}>{task}</li>
                        ))}
                      </ul>

                      <div className="experience-tech">
                        {project.technologies.map((tech) => (
                          <span key={tech}>{tech}</span>
                        ))}
                      </div>
                    </div>
                  );
                })}

              </div>
            </div>
          </motion.article>
        ))}

      </div>
    </section>
  );
}
