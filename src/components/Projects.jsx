import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import RoomView from "./RoomView";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import "../styles/Projects.css";

const categories = [
  {
    id: "web",
    title: "Web Development",
    color: "#582e35",
    number: "01",
    projects: [
      {
        name: "Dynamic Search",
        github: "https://github.com/talahajj204/Dynamic-search",
        description: "Dynamic database-driven search system.",
        stack: "React · ASP.NET Core · SQL Server",
      },
      {
        name: "VetiCare — Vet Clinic System",
        github: "https://github.com/talahajj204/VetiCare",
        description: "Veterinary clinic management system.",
        stack: "React · ASP.NET Core · SQL Server",
      },
      {
        name: "HealthTrack",
        github: "https://github.com/talahajj204/HealthTrack",
        description: "Health and wellness management system for tracking daily habits and health goals.",
        stack: "PHP · Laravel · MySQL · JavaScript",
      },
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    color: "#747d58",
    number: "02",
    projects: [
      {
        name: "Civora — CV Generator",
        github: "https://github.com/talahajj204/Civora-mobile-project",
        description: "Create and export professional CVs.",
        stack: "Flutter · Dart · PDF",
      },
    ],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    color: "#263642",
    number: "03",
    projects: [
      {
        name: "Breast Cancer Classification",
        github: "https://colab.research.google.com/drive/1ckBJsEzW804b8KkRWsYHK6iIn9cmQl-m",
        linkLabel: "View on Google Colab",
        description: "Machine learning classification project.",
        stack: "Python · Logistic Regression · KNN",
      },
      {
        name: "Text Summarization",
        github: "https://colab.research.google.com/drive/1NK4aC_yuAedUdVuH4_GYbZtgrqwa3tsV?usp=sharing",
        linkLabel: "View on Google Colab",
        description: "Automatic news article summarization.",
        stack: "Python · NLP · NLTK",
      },
    ],
  },
];

export default function Projects() {
  const [activeDoor, setActiveDoor] = useState(null);
  const [activeRoom, setActiveRoom] = useState(null);

  function enterRoom(category) {
    setActiveDoor(category.id);
  }

  function closeRoom() {
    setActiveRoom(null);
    setActiveDoor(null);
  }

  return (
    <section id="projects" className="doors-section">

      <div className="doors-heading">
        <span>EXPLORE MY WORLD</span>

        <h2>
          Magic happens
          <br />
          behind the doors.
        </h2>

        <p>Choose a door to discover my work.</p>
      </div>

      <div className="doors-grid">

        {categories.map((category) => {
          const isOpen = activeDoor === category.id;

          return (
            <div
              key={category.id}
              className={`door-unit ${isOpen ? "door-open" : ""}`}
              style={{ "--door-color": category.color }}
            >

              <span className="door-number">
                ROOM {category.number}
              </span>

              <div className="door-frame">

                <div className="door-room">
                  <div className="room-lamp" />

                  <div className="room-content">

                    <h3>{category.title}</h3>

                    {category.projects.map((project) => (
                      <article
                        className="room-project"
                        key={project.name}
                      >
                        <h4>{project.name}</h4>
                        <p>{project.description}</p>
                        <small>{project.stack}</small>
                      </article>
                    ))}

                    <button
                      className="room-back"
                      onClick={() => setActiveDoor(null)}
                      disabled={!isOpen}
                    >
                      <ArrowLeft size={14} />
                      Close door
                    </button>

                  </div>
                </div>

                <motion.button
                  className="door-leaf"
                  animate={{
                    rotateY: isOpen ? -112 : 0,
                  }}
                  transition={{
                    duration: 1.15,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => enterRoom(category)}
                  onAnimationComplete={() => {
                    if (isOpen) setActiveRoom(category);
                  }}
                  aria-expanded={isOpen}
                  aria-label={`Open or close ${category.title}`}
                >

                  <div className="door-top-panel" />

                  <div className="door-plaque">
                    {category.title}
                  </div>

                  <div className="door-bottom-panel" />

                  <div className="door-handle">
                    <span />
                  </div>

                  <div className="door-keyhole" />

                </motion.button>

              </div>

              <div className="door-floor" />

              <button
                className="door-enter"
                onClick={() => enterRoom(category)}
              >
                {isOpen ? "Entering room..." : "Explore room"}
                <ArrowUpRight size={16} />
              </button>

            </div>
          );
        })}

      </div>

      <div className="doors-rug" />

      <p className="doors-footer-text">
        Different doors. One passion for creating.
      </p>

      <AnimatePresence>
        {activeRoom && (
          <RoomView
            category={activeRoom}
            onClose={closeRoom}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
