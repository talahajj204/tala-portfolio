import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import "../styles/LightSwitch.css";

export default function LightSwitch() {
  const [dark, setDark] = useState(
    () => localStorage.getItem("portfolio-theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.dataset.theme =
      dark ? "dark" : "light";

    localStorage.setItem(
      "portfolio-theme",
      dark ? "dark" : "light"
    );
  }, [dark]);

  return (
    <div className={`light-switch ${dark ? "light-off" : ""}`}>

      <div className="lamp-glow" />

      <div className="lamp-wire" />

      <div className="lamp-shade">
        <div className="lamp-bulb" />
      </div>

      <motion.button
        className="lamp-pull"
        whileTap={{ y: 22 }}
        onClick={() => setDark(!dark)}
        aria-label="Toggle dark mode"
        aria-pressed={dark}
      >
        <span className="pull-string" />
        <span className="pull-handle" />
      </motion.button>

      <span className="lamp-label">
        {dark ? "Turn on the light" : "Pull me"}
      </span>

    </div>
  );
}
