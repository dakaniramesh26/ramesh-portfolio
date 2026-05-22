import React, { useEffect, useRef } from "react";
import "./Projects.css";

const projects = [
  {
    num: "01",
    name: "UBooks360 — Enterprise ERP",
    desc: "Production-grade ERP covering Sales, Purchases, Inventory and Billing for 10+ enterprise clients. Real-time inventory tracking, interactive dashboards, KPI reports, and thermal printer invoice integration.",
    stack: ["React.js","Redux","JavaScript","Ant Design","C# .NET","SQL Server"],
    metrics: [["40%","Faster Load"],["70%","Fewer Tickets"],["45%","Less Errors"]],
    glowColor: "rgba(37,99,235,0.09)",
  },
  {
    num: "02",
    name: "E-Mart — E-Commerce SPA",
    desc: "Fully functional e-commerce single-page application with product listing, filtering, search, user authentication, and persistent shopping cart simulating a complete real-world user flow.",
    stack: ["React.js","React Router","JavaScript","Bootstrap","CSS3"],
    metrics: [["SPA","Architecture"],["100%","Responsive"]],
    glowColor: "rgba(14,165,233,0.09)",
  },
  {
    num: "03",
    name: "Employee Management System",
    desc: "Full-stack HR system with React.js frontend, Node.js + Express REST API backend, and MySQL database. Dynamic forms, real-time validation, CRUD operations, and Axios interceptors.",
    stack: ["React.js","Node.js","Express.js","MySQL","REST API","Axios"],
    metrics: [["30%","Perf Boost"],["Full","Stack"]],
    glowColor: "rgba(124,58,237,0.09)",
  },
];

const Projects = () => {
  const refs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e, i) => {
        if (e.isIntersecting) setTimeout(() => e.target.classList.add("visible"), i * 100);
      }),
      { threshold: 0.1 }
    );
    refs.current.forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="projects" className="projects-section">
      <div className="sec-wrap">
        <div className="sec-eyebrow">What I Have Built</div>
        <div className="sec-title">Featured <span>Projects</span></div>
        <div className="proj-grid">
          {projects.map((p, i) => (
            <div className="proj-card fade-in" key={p.num} ref={el => (refs.current[i] = el)}>
              <div className="proj-glow" style={{ background: "radial-gradient(circle," + p.glowColor + ",transparent 70%)" }}></div>
              <div className="proj-num">{p.num}</div>
              <div className="proj-name">{p.name}</div>
              <p className="proj-desc">{p.desc}</p>
              <div className="proj-stack">
                {p.stack.map(s => <span className="stag" key={s}>{s}</span>)}
              </div>
              <div className="proj-metrics">
                {p.metrics.map(([v, l]) => (
                  <div className="pm" key={l}>
                    <span className="pm-val">{v}</span>
                    <span className="pm-label">{l}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
