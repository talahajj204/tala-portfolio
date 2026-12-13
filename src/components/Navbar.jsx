import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import "../styles/Navbar.css";

const links = [
  { label: "Home", id: "home" },
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Skills", id: "skills" },
];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 30);

      const sections = [
        ...links.map((link) => link.id),
        "contact"
      ];

      let current = "home";

      sections.forEach((id) => {
        const section = document.getElementById(id);

        if (
          section &&
          section.getBoundingClientRect().top <= 150
        ) {
          current = id;
        }
      });

      setActive(current);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  function navigate(id) {
    setActive(id);
    setMenuOpen(false);
  }

  return (
    <motion.header
      className={`arch-navbar ${scrolled ? "arch-scrolled" : ""}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <div className="arch-nav-inner">

        <a
          href="#home"
          className="arch-logo"
          onClick={() => navigate("home")}
        >
          <strong>Tala<span>.</span></strong>
          <small>DEVELOPER & CREATOR</small>
        </a>

        <nav className="arch-nav-links" aria-label="Main navigation">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => navigate(link.id)}
              className={active === link.id ? "arch-active" : ""}
              aria-current={active === link.id ? "location" : undefined}
            >
              {link.label}

              {active === link.id && (
                <motion.span
                  className="arch-active-line"
                  layoutId="nav-underline"
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 30
                  }}
                />
              )}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="arch-contact"
          onClick={() => navigate("contact")}
        >
          Let's Talk
          <ArrowUpRight size={16} />
        </a>

        <button
          className="arch-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="arch-mobile-menu"
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            aria-label="Mobile navigation"
          >
            {links.map((link, index) => (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => navigate(link.id)}
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={active === link.id ? "arch-active" : ""}
              >
                <span>0{index + 1}</span>
                {link.label}
                <ArrowUpRight size={16} />
              </motion.a>
            ))}

            <a
              href="#contact"
              onClick={() => navigate("contact")}
            >
              <span>06</span>
              Let's Talk
              <ArrowUpRight size={16} />
            </a>

          </motion.nav>
        )}
      </AnimatePresence>

    </motion.header>
  );
}
