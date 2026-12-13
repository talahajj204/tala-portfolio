import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Code2 } from "lucide-react";
import "../styles/RoomView.css";

export default function RoomView({ category, onClose }) {
  const [gallery, setGallery] = useState(null);
  const [current, setCurrent] = useState(0);

  function openGallery(project) {
    setCurrent(0);
    setGallery(project);
  }

  function moveImage(direction) {
    setCurrent(i =>
      (i + direction + gallery.images.length) % gallery.images.length
    );
  }

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (event) => {
      if (event.key === "Escape") {
        if (gallery) setGallery(null);
        else onClose();
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", handleKey);
    };
  }, [onClose, gallery]);

  return (
    <motion.div
      className="room-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={category.title}
      style={{ "--room-color": category.color }}
      initial={{ opacity: 0, scale: 1.12 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.65 }}
    >
      <header className="room-navbar">
        <button onClick={onClose} autoFocus>
          <ArrowLeft size={18} />
          Back to hallway
        </button>

        <span>TALA EL HAJJ — PORTFOLIO</span>
      </header>

      <div className="room-architecture">
        <div className="room-light" />

        <motion.div
          className="room-title"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <span>ROOM {category.number}</span>
          <h1>{category.title}</h1>
          <p>Explore the projects behind this door.</p>
        </motion.div>

        <div className="room-gallery">
          {category.projects.map((project, index) => (
            <motion.article
              className="gallery-project"
              key={project.name}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.15 }}
            >
              

              <div className="gallery-details">
                <h2>{project.name}</h2>
                <p>{project.description}</p>

                <div className="gallery-technologies">
                  {project.stack.split(" · ").map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                {project.images && (
      <button
        className="gallery-open-btn"
        onClick={() => openGallery(project)}
      >
        View Screenshots
      </button>
    )}

    {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="gallery-link"
                  >
                    {project.linkLabel || "View on GitHub"}
                    <ArrowUpRight size={16} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {gallery && (
      <div className="project-lightbox">
        <button
          className="lightbox-close"
          onClick={() => setGallery(null)}
        >✕</button>

        <h2>{gallery.name}</h2>

        <div className="lightbox-content">
          <button onClick={() => moveImage(-1)}>‹</button>

          <img
            src={gallery.images[current]}
            alt={`Screenshot ${current + 1}`}
          />

          <button onClick={() => moveImage(1)}>›</button>
        </div>

        <p>{current + 1} / {gallery.images.length}</p>

        <div className="lightbox-thumbnails">
          {gallery.images.map((image, i) => (
            <img
              key={image}
              src={image}
              alt={`Preview ${i + 1}`}
              className={current === i ? "selected" : ""}
              onClick={() => setCurrent(i)}
            />
          ))}
        </div>
      </div>
    )}

    <div className="gallery-floor" />
      </div>

      <p className="room-bottom">
        Built with curiosity, creativity and code.
      </p>
    </motion.div>
  );
}
