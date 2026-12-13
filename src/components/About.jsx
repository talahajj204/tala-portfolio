import { motion } from "framer-motion";
import {
  UserRound,
  GraduationCap,
  Code2,
  Laptop,
  Smartphone,
  Lightbulb,
  BookOpen,
} from "lucide-react";

import "../styles/About.css";

export default function About() {
  const interests = [
    { icon: Laptop, title: "Web Development" },
    { icon: Smartphone, title: "Mobile Development" },
    { icon: Lightbulb, title: "Problem Solving" },
    { icon: BookOpen, title: "Continuous Learning" },
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-container">

        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="about-decoration" />

          <div className="about-photo">
            <img src="/photo.jpg" alt="Tala El Hajj" />
          </div>

          <div className="about-photo-label">
            <Code2 size={22} />
            Passionate about technology
          </div>
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="about-badge">
            <UserRound size={18} />
            ABOUT ME
          </div>

          <h2>
            About <span>Me.</span>
          </h2>

          <p className="about-description">
            I'm <strong>Tala El Hajj</strong>, a Software
            Engineer and Full-Stack Developer passionate
            about building modern, scalable, and user-friendly
            applications.
          </p>

          <p className="about-description">
            I enjoy turning ideas into functional digital
            solutions. Through my internships and academic
            projects, I have gained hands-on experience in
            web development, mobile applications, database
            management, and REST API integration.
          </p>

          <div className="about-info-grid">

            <div className="about-info-card">
              <div className="about-info-icon peach">
                <GraduationCap size={28} />
              </div>

              <div>
                <small>Education</small>
                <h3>B.S. in Computer Science</h3>
                <p>Lebanese International University</p>
              </div>
            </div>

            <div className="about-info-card">
              <div className="about-info-icon sage">
                <Code2 size={28} />
              </div>

              <div>
                <small>Role</small>
                <h3>Software Engineer</h3>
                <p>Full-Stack Developer</p>
              </div>
            </div>

          </div>

          <h3 className="interests-title">
            My <span>Interests</span>
          </h3>

          <div className="interests-grid">
            {interests.map(({ icon: Icon, title }) => (
              <motion.div
                key={title}
                className="interest-card"
                whileHover={{ y: -6 }}
              >
                <div className="interest-icon">
                  <Icon size={29} />
                </div>

                <p>{title}</p>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
}
