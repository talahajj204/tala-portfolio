import { ArrowUp, Mail, Code2, Heart } from "lucide-react";
import "../styles/Footer.css";

const email = import.meta.env.VITE_CONTACT_EMAIL || "";

export default function Footer() {
  return (
    <footer className="portfolio-footer">

      <div className="footer-top">

        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            Tala<span>.</span>
          </a>

          <p>Software Engineer & Full-Stack Developer</p>
        </div>

        <div className="footer-socials">

          <a
            href="https://github.com/talahajj204/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
          >
            <Code2 size={18} />
          </a>

          {email && (
            <a
              href={`mailto:${email}`}
              aria-label="Email"
              title="Email"
            >
              <Mail size={18} />
            </a>
          )}

          <button
            className="back-to-top"
            aria-label="Back to top"
            title="Back to top"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth"
              })
            }
          >
            <ArrowUp size={18} />
          </button>

        </div>
      </div>

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} Tala El Hajj.
          All rights reserved.
        </p>

        <p>
          Designed & developed by Tala
          <Heart size={13} />
        </p>

      </div>
    </footer>
  );
}
