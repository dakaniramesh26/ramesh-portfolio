import React, { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      let current = "";
      sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 90) current = s.id;
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["skills", "experience", "projects", "achievements", "contact"];

  return (
    <nav className="navbar">
      <div className="nav-logo">RD.</div>
      <div className={"nav-links " + (menuOpen ? "open" : "")}>
        {links.map(l => (
          <a
            key={l}
            href={"#" + l}
            className={activeSection === l ? "active" : ""}
            onClick={() => setMenuOpen(false)}
          >
            {l.charAt(0).toUpperCase() + l.slice(1)}
          </a>
        ))}
        <a href="#contact" className="nav-cta" onClick={() => setMenuOpen(false)}>Hire Me</a>
      </div>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="menu">
        <span className={menuOpen ? "bar open" : "bar"}></span>
        <span className={menuOpen ? "bar open" : "bar"}></span>
        <span className={menuOpen ? "bar open" : "bar"}></span>
      </button>
    </nav>
  );
};

export default Navbar;
