import LightSwitch from "./LightSwitch";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Download, ArrowUpRight } from "lucide-react";
import "../styles/Hero.css";

const roles = [
  "Full-Stack Developer",
  "Web Developer",
  "Mobile Developer",
  "AI Enthusiast",
  "Problem Solver",
];

export default function Hero() {
  const [page, setPage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPage((previous) => (previous + 1) % roles.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="hero">
      <LightSwitch />

      <div className="hero3d-layout">

        <motion.div
          className="hero3d-content"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="hero3d-eyebrow">
            WELCOME TO MY WORLD
          </span>

          <h1>
            Hi, I'm <br />
            Tala<span>.</span>
          </h1>

          <div className="hero3d-intro">
            I am a <span>↘</span>
          </div>

          <button
            className="notebook"
            onClick={() =>
              setPage((page + 1) % roles.length)
            }
            aria-label="Turn notebook page"
          >
            <div className="notebook-stand" />

            <div className="notebook-rings">
              {Array.from({ length: 10 }, (_, i) => (
                <span key={i} />
              ))}
            </div>

            <div className="notebook-paper paper-back-3" />
            <div className="notebook-paper paper-back-2" />
            <div className="notebook-paper paper-back-1" />

            <AnimatePresence initial={false}>
              <motion.div
                key={page}
                className="notebook-paper notebook-active"
                initial={{
                  rotateX: -95,
                  opacity: 0
                }}
                animate={{
                  rotateX: 0,
                  opacity: 1
                }}
                exit={{
                  rotateX: 100,
                  opacity: 0
                }}
                transition={{ duration: 0.65 }}
              >
                <strong>{roles[page]}</strong>
                <span className="notebook-underline" />
              </motion.div>
            </AnimatePresence>

            <span className="notebook-number">
              0{page + 1} / 0{roles.length}
            </span>
          </button>

          <p className="hero3d-hint">
            Click the notebook to turn the page.
          </p>

          <div className="hero3d-buttons">

            <a href="#contact" className="hero3d-primary">
              Hire me <ArrowUpRight size={18} />
            </a>

            <a
              href="/TalaElHajj_CV.pdf"
              download
              className="hero3d-secondary"
            >
              My CV <Download size={18} />
            </a>

          </div>
        </motion.div>

        <motion.div
          className="hero3d-visual"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="hero3d-arch">

            <div className="hero3d-portrait">
              <img src="/photo.jpg" alt="Tala El Hajj" />
            </div>

          </div>

          <div className="hero3d-platform" />

          <div className="hero3d-caption">
            <span>DESIGN. DEVELOP. CREATE.</span>
            <small>Based in Lebanon</small>
          </div>

        </motion.div>

      </div>

      <a href="#about" className="hero3d-scroll">
        <ArrowDown size={17} />
        Scroll to explore
      </a>

    </section>
  );
}
