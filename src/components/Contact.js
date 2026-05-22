import React, { useEffect, useRef } from "react";
import "./Contact.css";

const Contact = () => {
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) e.target.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="contact" className="contact-section">
      <div className="sec-wrap">
        <div className="sec-eyebrow" style={{ textAlign: "center" }}>Lets Connect</div>
        <div className="sec-title" style={{ textAlign: "center", marginBottom: "40px" }}>
          Get In <span>Touch</span>
        </div>
        <div className="contact-inner">
          <div className="contact-card fade-in" ref={ref}>
            <p>
              I am actively looking for <strong>React.js / Full-Stack Developer</strong> opportunities
              in Hyderabad. If you have a role that fits, let us talk!
            </p>
            <div className="clinks">
              <a href="https://linkedin.com/in/ramesh-dakani" target="_blank" rel="noreferrer" className="clink">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/></svg>
                LinkedIn
              </a>
              <a href="https://github.com/dakaniramesh26" target="_blank" rel="noreferrer" className="clink">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                GitHub
              </a>
              <a href="tel:+919652774195" className="clink">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.96a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16.92z"/></svg>
                +91 96527 74195
              </a>
            </div>
            <a href="mailto:dakaniramesh21@gmail.com" className="email-link">
              dakaniramesh21@gmail.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
