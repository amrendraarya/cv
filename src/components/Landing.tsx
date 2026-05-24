"use client";

import { lazy, PropsWithChildren, Suspense } from "react";
import "./styles/Landing.css";

const LandingFloat = lazy(() => import("./LandingFloat"));

const Landing = ({ children }: PropsWithChildren) => {
  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-bg-grid"></div>
        <div className="landing-center-glow"></div>
        <Suspense fallback={null}>
          <LandingFloat />
        </Suspense>
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I&apos;m</h2>
            <h1>
              KUMAR<br />AMRENDRA
              <span>ARYA</span>
            </h1>
            <div className="landing-badges">
              <span>Data Engineer</span>
              <span>PySpark · Databricks</span>
              <span>Azure DP-203</span>
              <span>5+ Years</span>
            </div>
          </div>
          <div className="landing-info">
            <h3>A Creative</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Data Engineer</div>
              <div className="landing-h2-2">Azure Expert</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Spark Developer</div>
              <div className="landing-h2-info-1">Data Scientist</div>
            </h2>
            <div className="landing-stat-row">
              <div className="landing-stat-item">
                <span className="stat-num">5+</span>
                <span className="stat-label">Years Exp</span>
              </div>
              <div className="landing-stat-div"></div>
              <div className="landing-stat-item">
                <span className="stat-num">30GB</span>
                <span className="stat-label">Daily Pipeline</span>
              </div>
              <div className="landing-stat-div"></div>
              <div className="landing-stat-item">
                <span className="stat-num">5</span>
                <span className="stat-label">Certifications</span>
              </div>
              <div className="landing-stat-div"></div>
              <div className="landing-stat-item">
                <span className="stat-num">Azure</span>
                <span className="stat-label">Cloud Platform</span>
              </div>
            </div>
          </div>
        </div>
        <div className="landing-scroll-ind">
          <div className="lsi-line"></div>
          <span>SCROLL</span>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;
