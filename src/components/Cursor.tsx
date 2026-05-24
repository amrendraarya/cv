"use client";

import { useEffect, useRef } from "react";
import "./styles/Cursor.css";
import gsap from "gsap";

const Cursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (typeof window === "undefined") return;
    
    const cursor = cursorRef.current;
    if (!cursor) return;
    let hover = false;
    const mousePos = { x: 0, y: 0 };
    const cursorPos = { x: 0, y: 0 };
    
    const handleMouseMoveGlobal = (e: MouseEvent) => {
      mousePos.x = e.clientX;
      mousePos.y = e.clientY;
    };
    
    document.addEventListener("mousemove", handleMouseMoveGlobal);
    
    let animationFrameId = requestAnimationFrame(function loop() {
      if (!hover) {
        const delay = 6;
        cursorPos.x += (mousePos.x - cursorPos.x) / delay;
        cursorPos.y += (mousePos.y - cursorPos.y) / delay;
        gsap.to(cursor, { x: cursorPos.x, y: cursorPos.y, duration: 0.1 });
      }
      animationFrameId = requestAnimationFrame(loop);
    });
    
    const targets = document.querySelectorAll("[data-cursor]");
    targets.forEach((item) => {
      const element = item as HTMLElement;
      
      const mouseOverHandler = (e: MouseEvent) => {
        const target = e.currentTarget as HTMLElement;
        const rect = target.getBoundingClientRect();

        if (element.dataset.cursor === "icons") {
          cursor.classList.add("cursor-icons");
          gsap.to(cursor, { x: rect.left, y: rect.top, duration: 0.1 });
          cursor.style.setProperty("--cursorH", `${rect.height}px`);
          hover = true;
        }
        if (element.dataset.cursor === "disable") {
          cursor.classList.add("cursor-disable");
        }
      };
      
      const mouseOutHandler = () => {
        cursor.classList.remove("cursor-disable", "cursor-icons");
        hover = false;
      };
      
      element.addEventListener("mouseover", mouseOverHandler);
      element.addEventListener("mouseout", mouseOutHandler);
      
      // Keep references to remove later if needed
      (element as any)._overHandler = mouseOverHandler;
      (element as any)._outHandler = mouseOutHandler;
    });
    
    return () => {
      document.removeEventListener("mousemove", handleMouseMoveGlobal);
      cancelAnimationFrame(animationFrameId);
      targets.forEach((item) => {
        const element = item as any;
        if (element._overHandler) {
          element.removeEventListener("mouseover", element._overHandler);
        }
        if (element._outHandler) {
          element.removeEventListener("mouseout", element._outHandler);
        }
      });
    };
  }, []);

  return <div className="cursor-main" ref={cursorRef}></div>;
};

export default Cursor;
