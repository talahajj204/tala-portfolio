import emailjs from "@emailjs/browser";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Code2,
  MapPin,
  Send,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";

import "../styles/Contact.css";

const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (sending) return;

    setSending(true);
    setStatus("");

    try {
      await emailjs.send(
        "service_iu3pivh",
        "template_lph7p29",
        {
          name: form.name,
          email: form.email,
          message: form.message,
          time: new Date().toLocaleString()
        },
        {
          publicKey: "eTgMws2O7WFp_pFq2"
        }
      );

      setStatus("success");

      setForm({
        name: "",
        email: "",
        message: ""
      });

    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus("error");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="contact-section">

      <div className="contact-heading">
        <div className="contact-badge">
          <MessageCircle size={16} />
          GET IN TOUCH
        </div>

        <h2>
          Let's Work <span>Together.</span>
        </h2>

        <p>
          Have a project in mind or a new opportunity?
          I'd love to hear from you.
        </p>
      </div>

      <div className="contact-grid">

        <motion.div
          className="contact-details"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h3>Let's connect.</h3>

          <p>
            I'm interested in software engineering
            opportunities, collaborations, and building
            meaningful digital solutions.
          </p>

          {contactEmail && (
            <a
              className="contact-link"
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contactEmail)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="contact-icon">
                <Mail size={22} />
              </div>

              <div>
                <small>Email</small>
                <strong>{contactEmail}</strong>
              </div>

              <ArrowUpRight size={17} />
            </a>
          )}

          <a
            className="contact-link"
            href="https://github.com/talahajj204/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="contact-icon">
              <Code2 size={22} />
            </div>

            <div>
              <small>GitHub</small>
              <strong>talahajj204</strong>
            </div>

            <ArrowUpRight size={17} />
          </a>

          <div className="contact-link">
            <div className="contact-icon">
              <MapPin size={22} />
            </div>

            <div>
              <small>Location</small>
              <strong>Lebanon</strong>
            </div>
          </div>

          <div className="contact-availability">
            <span />
            Open to new opportunities
          </div>
        </motion.div>

        <motion.form
          className="contact-form"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <label htmlFor="contact-name">Your Name</label>

          <input
            id="contact-name"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />

          <label htmlFor="contact-email">Your Email</label>

          <input
            id="contact-email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />

          <label htmlFor="contact-message">Message</label>

          <textarea
            id="contact-message"
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Tell me about your project..."
            rows={4}
            required
          />

          <button type="submit" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
            <Send size={17} />
          </button>

          <div className="contact-form-note" aria-live="polite">
            {status === "success" && (
              <span style={{ color: "#849373" }}>
                Message sent successfully!
              </span>
            )}

            {status === "error" && (
              <span style={{ color: "#e57373" }}>
                Failed to send message. Please try again.
              </span>
            )}
          </div>

        </motion.form>

      </div>
    </section>
  );
}
