"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import "./styles/Navbar.css";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollSmoother, ScrollTrigger);
}

export let smoother: ScrollSmoother | null = null;

const Navbar = () => {
  useEffect(() => {
    if (typeof window === "undefined") return;

    smoother = ScrollSmoother.create({
      wrapper: "#smooth-wrapper",
      content: "#smooth-content",
      smooth: 1.7,
      speed: 1.7,
      effects: true,
      autoResize: true,
      ignoreMobileResize: true,
    });

    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll(".header ul a");
    const linkClickHandlers: { element: HTMLAnchorElement; handler: (e: Event) => void }[] = [];

    links.forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      const handler = (e: Event) => {
        if (window.innerWidth > 1024 && smoother) {
          e.preventDefault();
          const targetHref = element.getAttribute("data-href");
          if (targetHref) {
            smoother.scrollTo(targetHref, true, "top top");
          }
        }
      };
      
      element.addEventListener("click", handler);
      linkClickHandlers.push({ element, handler });
    });

    const handleResize = () => {
      ScrollSmoother.refresh(true);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      linkClickHandlers.forEach(({ element, handler }) => {
        element.removeEventListener("click", handler);
      });
      if (smoother) {
        smoother.kill();
        smoother = null;
      }
    };
  }, []);

  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          AMRENDRA.A
        </a>
        <a
          href="mailto:amrendra.arya3@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          amrendra.arya3@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
