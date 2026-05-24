"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/About.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const metrics = [
  { num: 5,  suffix: "+",  label: "Years Experience",    sub: "in data engineering"        },
  { num: 30, suffix: "GB", label: "Daily Pipeline",       sub: "processed consistently"     },
  { num: 30, suffix: "%",  label: "Cost Reduction",       sub: "via Databricks migration"   },
  { num: 5,  suffix: "",   label: "Certifications",       sub: "Azure & Databricks"         },
];

const techStack = [
  "PySpark", "Azure Databricks", "Delta Lake", "Azure ADF",
  "Kafka", "Unity Catalog", "Auto Loader", "Azure SQL", "Python", "ADLS Gen2",
];

const techLogos = [
  { src: "/images/azure.svg",      label: "Azure"      },
  { src: "/images/databricks.svg", label: "Databricks" },
  { src: "/images/pyspark.svg",    label: "PySpark"    },
  { src: "/images/delta_lake.svg", label: "Delta Lake" },
  { src: "/images/kafka.svg",      label: "Kafka"      },
  { src: "/images/python-de.svg",  label: "Python"     },
];

const skills = [
  { label: "PySpark / Databricks", level: 95 },
  { label: "Azure Data Factory",   level: 90 },
  { label: "Delta Lake / Unity Catalog", level: 88 },
  { label: "Python & SQL",         level: 92 },
  { label: "Kafka & Streaming",    level: 78 },
];

const About = () => {
  const numRefs  = useRef<(HTMLSpanElement | null)[]>([]);
  const fillRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const triggers: ScrollTrigger[] = [];

    /* ── Metric counter animation ── */
    numRefs.current.forEach((el, i) => {
      if (!el) return;
      const target = metrics[i].num;
      const obj = { val: 0 };

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 88%",
        once: true,
        onEnter: () => {
          gsap.to(obj, {
            val: target,
            duration: 1.8,
            ease: "power2.out",
            delay: i * 0.12,
            onUpdate: () => {
              if (el) el.textContent = Math.round(obj.val).toString();
            },
          });
        },
      });
      triggers.push(st);
    });

    /* ── Skill bar animation (start at 0, grow to target on scroll) ── */
    fillRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, { width: 0 });

      const st = ScrollTrigger.create({
        trigger: el,
        start: "top 90%",
        once: true,
        onEnter: () => {
          gsap.to(el, {
            width: `${skills[i].level}%`,
            duration: 1.2,
            ease: "power2.out",
            delay: i * 0.1,
          });
        },
      });
      triggers.push(st);
    });

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, []);

  return (
    <div className="about-section" id="about">
      <div className="about-grid">

        {/* Left column — logo strip + metric cards */}
        <div className="about-left-col">
          <div className="about-logos-strip">
            {techLogos.map((l) => (
              <div key={l.label} className="about-logo-item">
                <img src={l.src} alt={l.label} className="about-logo-img" />
                <span>{l.label}</span>
              </div>
            ))}
          </div>

          <div className="about-metrics">
            {metrics.map((m, i) => (
              <div className="about-metric-card" key={i}>
                <div className="about-metric-val">
                  <span
                    className="about-metric-num"
                    ref={(el) => { numRefs.current[i] = el; }}
                  >
                    0
                  </span>
                  <span className="about-metric-suf">{m.suffix}</span>
                </div>
                <p className="about-metric-label">{m.label}</p>
                <p className="about-metric-sub">{m.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — bio + skills + tech chips */}
        <div className="about-me">
          <h3 className="title">About Me</h3>
          <p className="para">
            I am a Data Engineer with 5+ years of experience building scalable
            data pipelines and event-driven systems processing ~30 GB of data
            daily. Specializing in Azure Databricks, PySpark, Azure Data Factory,
            Unity Catalog, and Delta Lake, I focus on system performance, cost
            optimization, and delivering end-to-end data architectures for
            near real-time analytics.
          </p>

          {/* Skill proficiency bars */}
          <div className="about-skills">
            {skills.map((s, i) => (
              <div className="about-skill-row" key={s.label}>
                <div className="about-skill-meta">
                  <span className="about-skill-label">{s.label}</span>
                  <span className="about-skill-pct">{s.level}%</span>
                </div>
                <div className="about-skill-track">
                  <div
                    className="about-skill-fill"
                    ref={(el) => { fillRefs.current[i] = el; }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="about-tech-stack">
            {techStack.map((tech) => (
              <span key={tech} className="about-tech-chip">
                {tech}
              </span>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
