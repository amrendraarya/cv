"use client";

import { useEffect } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import setSplitText from "./utils/splitText";
import { setAllTimeline } from "./utils/GsapScroll";
import { useLoading } from "../context/LoadingProvider";

const MainContainer = () => {
  const { setLoading } = useLoading();

  useEffect(() => {
    const t = setTimeout(() => {
      setLoading(100);
      setAllTimeline();
    }, 500);

    setSplitText();

    let resizeTimer: ReturnType<typeof setTimeout>;
    const resizeHandler = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => setSplitText(), 150);
    };

    window.addEventListener("resize", resizeHandler);

    return () => {
      clearTimeout(t);
      clearTimeout(resizeTimer);
      window.removeEventListener("resize", resizeHandler);
    };
  }, [setLoading]);

  return (
    <div className="container-main">
      <Cursor />
      <Navbar />
      <SocialIcons />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing />
            <About />
            <WhatIDo />
            <Career />
            <Work />
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
