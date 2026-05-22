import React, { useEffect, useRef } from "react";
import "./Experience.css";


const Experience = () => {
  const cardRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) e.target.classList.add("visible"); },
      { threshold: 0.1 }
    );
    if (cardRef.current) obs.observe(cardRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="experience" className="exp-section">
      <div className="sec-wrap">
        <div className="sec-eyebrow">Where I Have Worked</div>
        <div className="sec-title">
          Work <span>Experience</span>
        </div>
        <div className="exp-box fade-in" ref={cardRef}>
          <div className="exp-top">
            <div className="exp-title-group">
              <div className="exp-jobtitle">Software Engineer</div>
              <div className="exp-co">
                Adaequare Info Private Limited &nbsp;·&nbsp; Hyderabad,
                Telangana
              </div>
            </div>
            <div className="exp-badge">May 2024 – May 2026</div>
          </div>
          <ul >
            <li>
              Designed and developed scalable ERP web applications using{" "}
              <span className="pill">React.js, Redux & ES6+</span>, cutting
              module development time by <span className="stat">30%</span>{" "}
              through reusable component-based architecture.
            </li>
            <li>
            Owned end-to-end development of{" "}
            <span>4 mission-critical ERP modules</span> — Sales, Purchases,
            Inventory, and POS — serving <span className="stat">10+ enterprise clients</span>{" "}
            with high data accuracy.
          </li>
 
          <li>
            Integrated React.js frontend with{" "}
            <span>C# .NET REST APIs &amp; SQL Server</span>, achieving under{" "}
            <span className="stat">200ms average API response time</span> post-optimization.
          </li>
 
          <li>
            Optimized SQL stored procedures and complex queries, improving data
            retrieval speed by <span className="stat">40%</span> and reducing API response
            latency across all ERP modules.
          </li>
 
          <li>
            Implemented <span>Redux (Actions, Reducers, Store)</span> for
            centralized state management across 10+ components, improving
            testability and debugging efficiency.
          </li>
 
          <li>
            Developed responsive dashboards using{" "}
            <span>Ant Design, Material UI &amp; Bootstrap</span>, reducing
            user-reported navigation issues by <span className="stat">50%</span>.
          </li>
 
          <li>
            Applied <span>clean architecture</span> — modular design and
            reusable component patterns — reducing code duplication by{" "}
            <span className="stat">35%</span>.
          </li>
 
          <li>
            Diagnosed and resolved <span>50+ production defects</span> using
            Chrome DevTools, cutting critical error rates by <span className="stat">60%</span>{" "}
            within 6 months.
          </li>
 
          <li>
            Collaborated in <span>Agile/Scrum sprints</span> (2-week cycles),
            achieving <span className="stat">95%+ on-time feature delivery</span> across all
            sprint cycles.
          </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Experience;
