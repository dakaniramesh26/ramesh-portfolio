import React, { useEffect, useRef } from "react";
import "./Skills.css";

const skillGroups = [
  {
    icon: "⚛️",
    title: "Front-End Core",
    tags: ["React.js","JavaScript ES6+","Redux","HTML5","CSS3","React Router","React Hooks"],
    hot: ["React.js","JavaScript ES6+","Redux"],
  },
  {
    icon: "🎨",
    title: "UI Frameworks",
    tags: ["Ant Design","Material UI","Bootstrap","Responsive Design","Cross-Browser","UI/UX"],
    hot: ["Ant Design","Material UI"],
  },
  {
    icon: "⚙️",
    title: "Back-End & APIs",
    tags: ["Node.js","Express.js","C# .NET","REST APIs","Axios","Middleware"],
    hot: ["REST APIs"],
  },
  {
    icon: "🗄️",
    title: "Database",
    tags: ["SQL Server","MySQL","Stored Procedures","Query Optimization","Indexing","CRUD"],
    hot: ["SQL Server"],
  },
  {
    icon: "🧠",
    title: "State Management",
    tags: ["Redux","Context API","useState","useEffect","useCallback","useMemo"],
    hot: ["Redux"],
  },
  {
    icon: "🛠️",
    title: "Tools & Methods",
    tags: ["Git / GitHub","VS Code","Postman","Chrome DevTools","Agile / Scrum","Clean Architecture"],
    hot: ["Agile / Scrum"],
  },
];

const Skills = () => {
  const ref = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e, i) => {
        if (e.isIntersecting) setTimeout(() => e.target.classList.add("visible"), i * 80);
      }),
      { threshold: 0.1 }
    );
    ref.current.forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" className="skills-section">
      <div className="sec-wrap">
        <div className="sec-eyebrow">What I Work With</div>
        <div className="sec-title">Technical <span>Skills</span></div>
        <div className="skills-grid">
          {skillGroups.map((g, i) => (
            <div className="sk-card fade-in" key={g.title} ref={el => (ref.current[i] = el)}>
              <div className="sk-icon">{g.icon}</div>
              <div className="sk-title">{g.title}</div>
              <div className="sk-tags">
                {g.tags.map(t => (
                  <span key={t} className={"tag" + (g.hot.includes(t) ? " hot" : "")}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
