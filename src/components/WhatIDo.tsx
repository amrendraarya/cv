"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/WhatIDo.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const services = [
  {
    id: "de",
    title: "Data Engineering",
    badge: "Primary",
    icon: "/images/pyspark.svg",
    accentIcon: "/images/databricks.svg",
    description:
      "Building production-ready ETL/ELT pipelines on Azure Databricks processing 30 GB+ daily. Designing medallion architectures, automating cloud workflows, and tuning Spark jobs for peak performance and 30% cost reduction.",
    pipeline: ["Ingest", "Transform", "Enrich", "Serve"],
    tools: [
      { label: "PySpark",       icon: "/images/pyspark.svg"    },
      { label: "Databricks",    icon: "/images/databricks.svg" },
      { label: "Azure ADF",     icon: "/images/azure.svg"      },
      { label: "Delta Lake",    icon: "/images/delta_lake.svg" },
      { label: "Kafka",         icon: "/images/kafka.svg"      },
      { label: "Unity Catalog", icon: null                      },
      { label: "Auto Loader",   icon: null                      },
    ],
    featured: true,
  },
  {
    id: "ml",
    title: "Data Science & ML",
    badge: null,
    icon: "/images/python-de.svg",
    accentIcon: null,
    description:
      "Developing predictive ML models, NLP-based job recommendation engines, and deep learning pipelines (U-Net CNNs) for medical image segmentation and multi-class classification.",
    pipeline: null,
    tools: [
      { label: "Python",        icon: "/images/python-de.svg" },
      { label: "TensorFlow",    icon: null                     },
      { label: "Scikit-Learn",  icon: null                     },
      { label: "NLTK / SpaCy",  icon: null                     },
      { label: "MLFlow",        icon: null                     },
    ],
    featured: false,
  },
  {
    id: "cloud",
    title: "Cloud & DevOps",
    badge: null,
    icon: "/images/azure.svg",
    accentIcon: null,
    description:
      "Architecting scalable Azure solutions: serverless Functions, ADLS Gen2, CI/CD via Azure DevOps, and observability through Azure Monitor & Log Analytics dashboards.",
    pipeline: null,
    tools: [
      { label: "Azure",        icon: "/images/azure.svg" },
      { label: "Azure DevOps", icon: "/images/azure.svg" },
      { label: "ADLS Gen2",    icon: "/images/azure.svg" },
      { label: "Neo4j",        icon: null                 },
      { label: "Azure SQL",    icon: null                 },
    ],
    featured: false,
  },
];

const WhatIDo = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const section = sectionRef.current;
    if (!section) return;

    const triggers: ScrollTrigger[] = [];

    const headerEl = section.querySelector(".what-header") as HTMLElement;
    if (headerEl) {
      gsap.set(headerEl, { opacity: 0, y: 32 });
      triggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: "top 80%",
          once: true,
          onEnter: () =>
            gsap.to(headerEl, { opacity: 1, y: 0, duration: 0.65, ease: "power2.out" }),
        })
      );
    }

    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.set(el, { opacity: 0, y: 40 });
      triggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: "top 72%",
          once: true,
          onEnter: () =>
            gsap.to(el, {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power2.out",
              delay: 0.15 + i * 0.12,
            }),
        })
      );
    });

    return () => triggers.forEach((t) => t.kill());
  }, []);

  return (
    <div className="whatIDO" ref={sectionRef} id="what">
      {/* Section header */}
      <div className="what-header">
        <div className="what-header-left">
          <p className="what-eyebrow">Expertise</p>
          <h2>
            W<span className="hat-h2">hat</span> I{" "}
            <span className="do-h2">Do</span>
          </h2>
        </div>
        <p className="what-tagline">
          5+ years delivering scalable data solutions on Azure — from raw
          cloud log ingestion to near real-time analytics at enterprise scale.
        </p>
      </div>

      {/* Service cards */}
      <div className="what-cards">
        {services.map((svc, i) => (
          <div
            key={svc.id}
            className={`what-card${svc.featured ? " what-card-featured" : ""}`}
            ref={(el) => { cardRefs.current[i] = el; }}
          >
            {/* Corner brackets */}
            <div className="what-corner-tl" />
            <div className="what-corner-tr" />
            <div className="what-corner-bl" />
            <div className="what-corner-br" />

            {/* Icon */}
            <div className="what-card-icon-wrap">
              <img src={svc.icon} alt={svc.title} className="what-card-icon" />
              {svc.accentIcon && (
                <img
                  src={svc.accentIcon}
                  alt=""
                  className="what-card-icon-accent"
                />
              )}
            </div>

            {/* Title row */}
            <div className="what-card-title-row">
              <h3>{svc.title}</h3>
              {svc.badge && (
                <span className="what-de-badge">{svc.badge}</span>
              )}
            </div>

            <p className="what-card-desc">{svc.description}</p>

            {/* Pipeline flow (DE card only) */}
            {svc.pipeline && (
              <div className="what-pipeline">
                {svc.pipeline.map((step, j) => (
                  <span key={step} className="what-pipeline-row">
                    <span className="what-pipeline-step">{step}</span>
                    {j < svc.pipeline.length - 1 && (
                      <span className="what-pipeline-arrow">→</span>
                    )}
                  </span>
                ))}
              </div>
            )}

            {/* Project preview image (DE card only) */}
            {svc.featured && (
              <div className="what-card-preview">
                <img
                  src="/images/spark_pipeline.png"
                  alt="Spark Pipeline"
                  className="what-card-preview-img"
                />
              </div>
            )}

            {/* Tool tags */}
            <div className="what-card-tags">
              {svc.tools.map((t) => (
                <span key={t.label} className="what-card-tag">
                  {t.icon && (
                    <img src={t.icon} alt={t.label} className="what-tag-img" />
                  )}
                  {t.label}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhatIDo;
