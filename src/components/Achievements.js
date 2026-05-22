import React, { useEffect, useRef } from "react";
import "./Achievements.css";

const items = [
  { icon: "⚡", val: "40%", text: "Faster SQL query execution via stored procedure optimization and index tuning" },
  { icon: "🚀", val: "40%", text: "Front-end page load improvement via code splitting, lazy loading and memoization" },
  { icon: "🐛", val: "60%", text: "Reduction in production defects within 6 months through proactive debugging" },
  { icon: "📦", val: "30%", text: "Faster module development with reusable React component library across 5+ projects" },
  { icon: "✅", val: "95%+", text: "Agile sprint on-time delivery rate consistently maintained over 2+ years" },
  { icon: "🏢", val: "10+", text: "Enterprise clients served across 4 mission-critical ERP modules" },
];

const Achievements = () => {
  const refs = useRef([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e, i) => {
        if (e.isIntersecting) setTimeout(() => e.target.classList.add("visible"), i * 80);
      }),
      { threshold: 0.1 }
    );
    refs.current.forEach(el => el && obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="achievements" className="ach-section">
      <div className="sec-wrap">
        <div className="sec-eyebrow">Impact By Numbers</div>
        <div className="sec-title">Key <span>Achievements</span></div>
        <div className="ach-grid">
          {items.map((a, i) => (
            <div className="ach-card fade-in" key={i} ref={el => (refs.current[i] = el)}>
              <div className="ach-icon">{a.icon}</div>
              <div className="ach-num">{a.val}</div>
              <div className="ach-text">{a.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
