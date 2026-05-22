import React from "react";
import "./Hero.css";
import photo from "../assets/photo.jpg";

const stats = [
  ["2+", "Years Exp"],
  ["10+", "Clients"],
  ["4", "ERP Modules"],
  ["95%", "Sprint Rate"],
];

const Hero = () => (
  <section className="hero" id="home">
    <div className="hero-bg"></div>
    <div className="hero-grid"></div>
    <div className="hero-inner">
      <div className="hero-photo-wrap">
        <div className="hero-photo-ring">
          <div className="hero-photo-inner">
            <img src={photo} alt="Ramesh Dakani" />
          </div>
        </div>
        <div className="badge badge-1"><span className="badge-dot green"></span>Open to Work</div>
        <div className="badge badge-2"><span className="badge-dot blue"></span>React.js Expert</div>
        <div className="badge badge-3"><span className="badge-dot purple"></span>2+ Yrs Exp</div>
      </div>
      <div className="hero-text">
        <div className="available-pill">
          <span className="pdot"></span>Available for opportunities
        </div>
        <div className="hero-name">
          Ramesh<br />
          <span className="colored">Dakani.</span>
        </div>
        <div className="hero-role">Front-End &amp; Full-Stack Developer</div>
        <p className="hero-desc">
          Building <strong>fast, scalable, enterprise-grade</strong> web applications with
          React.js, Redux and JavaScript. Based in <strong>Hyderabad, India</strong> with{" "}
          <strong>2+ years</strong> of professional experience delivering ERP systems for 10+ clients.
        </p>
        <div className="hero-stats-row">
          {stats.map(([n, l]) => (
            <div className="hstat" key={l}>
              <div className="hstat-num">{n}</div>
              <div className="hstat-label">{l}</div>
            </div>
          ))}
        </div>
        <div className="hero-btns">
          <a href="#projects" className="btn-main">View My Work</a>
          <a href="#contact" className="btn-ghost">Get In Touch</a>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
