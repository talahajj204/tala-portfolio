import { motion } from "framer-motion";
import {
  Smartphone,
  Utensils,
  
  ArrowUpRight,
  Code2,
} from "lucide-react";

import "../styles/ProjectExperience.css";

const projects = [
  {
    name: "Civora – CV Generator App",
    role: "Mobile Application Development",
    icon: Smartphone,
    description:
      "Developed a mobile application for creating professional CVs with multiple templates, live preview, PDF export, and draft saving.",
    technologies: ["Flutter", "Dart"],
    github: "https://github.com/talahajj204/Civora-mobile-project",
  },
  {
    name: "Restaurant & Food Ordering Website",
    role: "Web Application Development",
    icon: Utensils,
    description:
      "Developed a restaurant website featuring food menus, shopping cart, order pages, login, and registration screens.",
    technologies: ["JavaScript", "CSS"],
    github: "https://github.com/talahajj204/Web-project",
  },
];

export default function ProjectExperience() {
  return (
    <div className="project-experience">

      <div className="pe-heading">
        <div className="pe-badge">
          <Code2 size={18} />
          HANDS-ON DEVELOPMENT
        </div>

        <h2>
          Project <span>Experience.</span>
        </h2>

        <p>
          Applying my technical knowledge through
          practical web and mobile applications.
        </p>
      </div>

      <div className="pe-grid">
        {projects.map((project, index) => {
          const Icon = project.icon;

          return (
            <motion.article
              key={project.name}
              className="pe-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -6 }}
            >
              <div className="pe-icon">
                <Icon size={30} />
              </div>

              <h3>{project.name}</h3>

              <span className="pe-role">
                {project.role}
              </span>

              <p>{project.description}</p>

              <div className="pe-tech">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pe-github"
              >
                <Code2 size={19} />
                View on GitHub
                <ArrowUpRight size={17} />
              </a>

            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
