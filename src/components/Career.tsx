"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/Career.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const certifications = [
  { icon: "☁️", name: "Azure Data Engineer Associate",             code: "DP-203",    color: "#0078d4" },
  { icon: "⚡", name: "Databricks Certified Data Engineer Assoc.", code: "Databricks", color: "#ff3621" },
  { icon: "🔗", name: "Neo4j Certified Professional",              code: "Neo4j",     color: "#00b36f" },
  { icon: "🌐", name: "Azure Fundamentals",                        code: "AZ-900",    color: "#0078d4" },
  { icon: "📊", name: "Azure Data Fundamentals",                   code: "DP-900",    color: "#0078d4" },
];

const jobs = [
  {
    role: "Data Engineer",
    company: "Tiger Analytics",
    duration: "Jun 2024 – Present",
    year: "2024",
    techIcons: [
      { src: "/images/pyspark.svg",    label: "PySpark"    },
      { src: "/images/databricks.svg", label: "Databricks" },
      { src: "/images/azure.svg",      label: "Azure"      },
      { src: "/images/delta_lake.svg", label: "Delta Lake" },
      { src: "/images/kafka.svg",      label: "Kafka"      },
    ],
    bullets: [
      "Reduced compute costs by 30% migrating workloads to Databricks job clusters with optimized scheduling",
      "Processes ~30 GB of data daily via PySpark with Auto Loader, checkpointing, and Delta optimization",
      "Implemented Unity Catalog for enterprise data governance, lineage tracking, and fine-grained access policies",
      "Designed Bronze/Silver/Gold Delta Lake medallion architecture supporting near real-time analytics",
      "Collaborated directly with business stakeholders to gather requirements and deliver end-to-end data solutions",
    ],
  },
  {
    role: "Senior Software Engineer",
    company: "Tiger Analytics",
    duration: "Jul 2022 – Jun 2024",
    year: "2022",
    techIcons: [
      { src: "/images/azure.svg",      label: "Azure ADF"  },
      { src: "/images/delta_lake.svg", label: "Delta Lake" },
      { src: "/images/databricks.svg", label: "Databricks" },
    ],
    bullets: [
      "Built 20+ automated Azure Data Factory pipelines for API-driven data retrieval and ingestion workflows",
      "Architected Delta Lake schemas with SCD Type 2 change tracking for historical data preservation at scale",
      "Established CI/CD pipelines via Azure DevOps with automated testing and multi-stage deployment gates",
      "Designed event-driven ingestion using Azure Functions + Storage Triggers feeding into ADLS Gen2",
      "Optimized Azure SQL performance through strategic indexing, query tuning, and stored procedure refactoring",
    ],
  },
  {
    role: "Software Engineer",
    company: "Tiger Analytics",
    duration: "Jul 2021 – Jul 2022",
    year: "2021",
    techIcons: [
      { src: "/images/azure.svg",      label: "Azure Functions" },
      { src: "/images/python-de.svg",  label: "Python"          },
    ],
    bullets: [
      "Developed serverless Python pipelines using Azure Functions to fetch and ingest cloud logs into ADLS Gen2",
      "Designed normalized database schemas, indexes, and stored procedures in Azure SQL Server",
      "Built hierarchical ADLS Gen2 folder structures organizing raw, curated, and aggregated data zones",
      "Created Azure Monitor dashboards and Log Analytics queries for pipeline health and observability",
    ],
  },
  {
    role: "Junior Data Scientist",
    company: "Dono Consulting",
    duration: "2021",
    year: "2021",
    techIcons: [
      { src: "/images/python-de.svg", label: "Python" },
    ],
    bullets: [
      "Built NLP job recommendation engine using NLTK, SpaCy, and Naive Bayes classification",
      "Developed Scikit-Learn predictive ML models for regression and multi-class classification tasks",
      "Automated large-scale web data scraping pipelines using Selenium and BeautifulSoup",
      "Applied TF-IDF vectorization and cosine similarity scoring for semantic job-candidate matching",
    ],
  },
];

const Career = () => {
  const boxRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const bulletRefs = useRef<(HTMLUListElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const kills: (() => void)[] = [];

    /* ── Section title fade-up ── */
    const h2El = document.querySelector(".career-section h2") as HTMLElement;
    if (h2El) {
      gsap.set(h2El, { opacity: 0, y: 32 });
      const st = ScrollTrigger.create({
        trigger: h2El,
        start: "top 88%",
        once: true,
        onEnter: () =>
          gsap.to(h2El, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }),
      });
      kills.push(() => st.kill());
    }

    /* ── Card fade-up + staggered bullet reveal ── */
    boxRefs.current.forEach((box, i) => {
      if (!box) return;

      gsap.set(box, { opacity: 0, y: 32, scale: 0.97 });
      const stCard = ScrollTrigger.create({
        trigger: box,
        start: "top 88%",
        once: true,
        onEnter: () => {
          gsap.to(box, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            ease: "power3.out",
            delay: i * 0.08,
          });

          const ul = bulletRefs.current[i];
          if (ul) {
            const items = ul.querySelectorAll("li");
            gsap.fromTo(
              items,
              { opacity: 0, y: 14 },
              {
                opacity: 1,
                y: 0,
                duration: 0.45,
                stagger: 0.08,
                ease: "power2.out",
                delay: i * 0.08 + 0.28,
              }
            );
          }
        },
      });
      kills.push(() => stCard.kill());
    });

    return () => kills.forEach((fn) => fn());
  }, []);

  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>

        <div className="career-info">
          {/* Animated timeline line */}
          <div className="career-timeline">
            <div className="career-dot" />
          </div>

          {jobs.map((job, i) => (
            <div
              key={i}
              className="career-info-box"
              ref={(el) => { boxRefs.current[i] = el; }}
            >
              {/* Left: role info + tech icons */}
              <div className="career-info-in">
                <div className="career-role">
                  <h4>{job.role}</h4>
                  <h5>{job.company}</h5>
                  <span className="career-duration">{job.duration}</span>

                  {/* Tech icon strip */}
                  <div className="career-tech-icons">
                    {job.techIcons.map((t) => (
                      <img
                        key={t.label}
                        src={t.src}
                        alt={t.label}
                        title={t.label}
                        className="career-tech-icon"
                      />
                    ))}
                  </div>
                </div>
                <h3>{job.year}</h3>
              </div>

              {/* Right: bullet list */}
              <ul
                className="career-info-bullets"
                ref={(el) => { bulletRefs.current[i] = el; }}
              >
                {job.bullets.map((b, j) => (
                  <li key={j}>
                    <span className="bullet-num">0{j + 1}</span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="career-sub-section">
          <h3 className="career-sub-title">Education</h3>
          <div className="career-edu-grid">
            <div className="career-edu-card">
              <span className="career-edu-degree">PG Diploma</span>
              <h4>Post Graduation Diploma</h4>
              <p>Manipal Academy of Higher Education</p>
            </div>
            <div className="career-edu-card">
              <span className="career-edu-degree">B.E.</span>
              <h4>Bachelor of Engineering</h4>
              <p>North Maharashtra University</p>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="career-sub-section">
          <h3 className="career-sub-title">Certifications</h3>
          <div className="career-cert-grid">
            {certifications.map((cert) => (
              <div
                key={cert.code}
                className="career-cert-card"
                style={{ borderLeft: `3px solid ${cert.color}` }}
              >
                <div
                  className="career-cert-icon"
                  style={{ background: `${cert.color}18`, color: cert.color }}
                >
                  {cert.icon}
                </div>
                <div className="career-cert-info">
                  <p>{cert.name}</p>
                  <span style={{ color: cert.color }}>{cert.code}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
