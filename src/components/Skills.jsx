import { FaCss3Alt } from "react-icons/fa";
import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  Smartphone,
  Brain,
  Wrench,
  Code2,
} from "lucide-react";

import "../styles/Skills.css";

import {
  SiHtml5,
  
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiDotnet,
  SiPhp,
  SiLaravel,
  SiMysql,
  SiFlutter,
  SiDart,
  SiPython,
  SiPandas,
  SiNumpy,
  SiScikitlearn,
  SiGit,
  SiGithub,
  SiDocker,
  SiPostman,
} from "react-icons/si";

const technologyIcons = {
  "HTML5": [SiHtml5, "#E34F26"],
  "CSS3": [FaCss3Alt, "#1572B6"],
  "JavaScript": [SiJavascript, "#E8C547"],
  "React.js": [SiReact, "#61DAFB"],
  "Tailwind CSS": [SiTailwindcss, "#06B6D4"],
  "C#": [Code2, "#9564D4"],
  "ASP.NET Core": [SiDotnet, "#9564D4"],
  "PHP": [SiPhp, "#8993BE"],
  "Laravel": [SiLaravel, "#FF2D20"],
  "REST APIs": [Server, "#A48356"],
  "JWT": [Code2, "#A48356"],
  "SQL Server": [Database, "#C94B4B"],
  "MySQL": [SiMysql, "#4489A8"],
  "Entity Framework Core": [SiDotnet, "#9564D4"],
  "Dapper": [Database, "#A48356"],
  "Flutter": [SiFlutter, "#42A5F5"],
  "Dart": [SiDart, "#0175C2"],
  "Python": [SiPython, "#3776AB"],
  "Pandas": [SiPandas, "#8978BE"],
  "NumPy": [SiNumpy, "#4DABCF"],
  "NLTK": [Brain, "#A48356"],
  "Scikit-learn": [SiScikitlearn, "#F7931E"],
  "Git": [SiGit, "#F05032"],
  "GitHub": [SiGithub, "currentColor"],
  "Docker": [SiDocker, "#2496ED"],
  "VS Code": [Code2, "#007ACC"],
  "Postman": [SiPostman, "#FF6C37"],
};


const skills = [
  {
    title: "Frontend Development",
    icon: Monitor,
    items: [
      "HTML5", "CSS3", "JavaScript",
      "React.js", "Tailwind CSS"
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    items: [
      "C#", "ASP.NET Core", "PHP",
      "Laravel", "REST APIs", "JWT"
    ],
  },
  {
    title: "Databases",
    icon: Database,
    items: [
      "SQL Server", "MySQL",
      "Entity Framework Core", "Dapper"
    ],
  },
  {
    title: "Mobile Development",
    icon: Smartphone,
    items: ["Flutter", "Dart"],
  },
  {
    title: "AI & Data",
    icon: Brain,
    items: [
      "Python", "Pandas", "NumPy",
      "NLTK", "Scikit-learn"
    ],
  },
  {
    title: "Developer Tools",
    icon: Wrench,
    items: [
      "Git", "GitHub", "Docker",
      "VS Code", "Postman"
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">

      <div className="skills-heading">
        <div className="skills-badge">
          <Code2 size={16} />
          MY TECHNICAL TOOLKIT
        </div>

        <h2>
          Skills & <span>Technologies.</span>
        </h2>

        <p>
          The tools and technologies I use
          to bring ideas to life.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map(({ title, icon: Icon, items }, index) => (
          <motion.article
            className="skill-card"
            key={title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            whileHover={{ y: -5 }}
          >
            <div className="skill-card-icon">
              <Icon size={24} />
            </div>

            <h3>{title}</h3>

            <div className="skill-tags">
              {items.map((item) => {
                const [TechIcon, color] =
                  technologyIcons[item] || [Code2, "#A48356"];

                return (
                  <span className="technology-tag" key={item}>
                    <TechIcon
                      className="technology-logo"
                      style={{ color }}
                    />
                    {item}
                  </span>
                );
              })}
            </div>
          </motion.article>
        ))}
      </div>

    </section>
  );
}
