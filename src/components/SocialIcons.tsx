"use client";

import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const social = document.getElementById("social");
    if (!social) return;

    const updateLoops: { cleanup: () => void }[] = [];
    const mouseMoveListeners: { element: HTMLElement; handler: (e: MouseEvent) => void }[] = [];

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a");
      if (!link) return;

      let mouseX = 20;
      let mouseY = 20;
      let currentX = 20;
      let currentY = 20;
      let isRunning = true;

      const updatePosition = () => {
        if (!isRunning) return;
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        requestAnimationFrame(updatePosition);
      };

      const onMouseMove = (e: MouseEvent) => {
        const rect = elem.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = rect.width / 2;
          mouseY = rect.height / 2;
        }
      };

      document.addEventListener("mousemove", onMouseMove);
      mouseMoveListeners.push({ element: elem, handler: onMouseMove });

      updatePosition();
      updateLoops.push({
        cleanup: () => {
          isRunning = false;
        },
      });
    });

    return () => {
      mouseMoveListeners.forEach(({ handler }) => {
        document.removeEventListener("mousemove", handler);
      });
      updateLoops.forEach((loop) => loop.cleanup());
    };
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a href="https://github.com/amrendraarya" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>
        </span>
        <span>
          <a href="https://linkedin.com/in/kumar-amrendra-arya-3667a950/" target="_blank" rel="noopener noreferrer">
            <FaLinkedinIn />
          </a>
        </span>
      </div>
      <a className="resume-button" href="/Amrendra_arya_cv.pdf" download="Amrendra_arya_cv.pdf" data-cursor="disable">
        <HoverLinks text="RESUME" cursor={true} />
        <span>
          <TbNotes />
        </span>
      </a>
    </div>
  );
};

export default SocialIcons;
