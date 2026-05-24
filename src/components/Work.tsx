"use client";

import "./styles/Work.css";
import WorkImage from "./WorkImage";
import WorkBackground from "./WorkBackground";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const projects = [
  {
    title: "Spark Pipeline Optimizer",
    category: "Big Data Performance Tuning · ~30GB Daily",
    tools: "PySpark · Azure Databricks · Delta Lake · Checkpointing · Unity Catalog",
    image: "/images/spark_pipeline.png",
    link: "https://github.com/amrendraarya/spark-pipeline-optimizer",
  },
  {
    title: "Event-Driven Ingestion Engine",
    category: "Cloud Data Automation · Azure",
    tools: "Azure Data Factory · Azure Functions · Storage Triggers · ADLS Gen2",
    image: "/images/event_driven_engine.png",
    link: "https://github.com/amrendraarya/event-driven-ingestion",
  },
  {
    title: "NLP Job Recommendation System",
    category: "Natural Language Processing",
    tools: "Python · NLTK · SpaCy · Naive Bayes Classification · Scikit-Learn",
    image: "/images/nlp_recommendation.png",
    link: "https://github.com/amrendraarya/nlp-job-recommendation",
  },
  {
    title: "Medical Image Segmentation",
    category: "Deep Learning · U-Net Architecture",
    tools: "TensorFlow · Keras · U-Net CNN · Python · Matplotlib",
    image: "/images/medical_segmentation.png",
    link: "https://github.com/amrendraarya/medical-image-segmentation",
  },
  {
    title: "Nano Banana Analytics",
    category: "WebGL Interactive Analytics Dashboard",
    tools: "Next.js · Three.js · GSAP ScrollTrigger · Web Crypto API · AES-GCM 256",
    image: "/images/nano_banana.png",
    link: "https://github.com/amrendraarya/nano-banana",
  },
  {
    title: "Omin Holographic Core Unit",
    category: "Deep Learning Medical Image Ingestion",
    tools: "Python · TensorFlow · Keras · Convolutional Pose Machines · OpenCV",
    image: "/images/omin_core.png",
    link: "https://github.com/amrendraarya/omin-core",
  },
];

const Work = () => {
  useGSAP(() => {
    if (typeof window === "undefined") return;

    let translateX = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const workContainer = document.querySelector(".work-container");
      if (!box.length || !workContainer) return;

      const rectLeft = workContainer.getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      const padding = parseInt(window.getComputedStyle(box[0]).padding) / 2;

      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: () => `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
        invalidateOnRefresh: true,
      },
    });

    timeline.to(".work-flex", {
      x: () => -translateX,
      ease: "none",
    });

    // 3D tilt effect on work boxes (desktop only)
    const tiltCleanups: Array<() => void> = [];
    if (window.innerWidth > 1024) {
      const boxes = gsap.utils.toArray<HTMLElement>(".work-box");
      boxes.forEach((box) => {
        const move = (e: MouseEvent) => {
          const r = box.getBoundingClientRect();
          const rx = ((e.clientX - r.left) / r.width - 0.5) * 2;
          const ry = ((e.clientY - r.top) / r.height - 0.5) * 2;
          gsap.to(box, {
            rotateY: rx * 5,
            rotateX: -ry * 5,
            transformPerspective: 900,
            transformOrigin: "center center",
            ease: "power1.out",
            duration: 0.3,
          });
        };
        const leave = () => {
          gsap.to(box, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.55,
            ease: "power2.out",
          });
        };
        box.addEventListener("mousemove", move);
        box.addEventListener("mouseleave", leave);
        tiltCleanups.push(() => {
          box.removeEventListener("mousemove", move);
          box.removeEventListener("mouseleave", leave);
        });
      });
    }

    const handleResize = () => {
      setTranslateX();
      ScrollTrigger.getById("work")?.refresh();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
      tiltCleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <WorkBackground />
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>
                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.title} link={project.link} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
