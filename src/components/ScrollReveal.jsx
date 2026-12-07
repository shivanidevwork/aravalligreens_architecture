"use client";

import { useRef, useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks/useMediaQuery";

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  threshold = 0.1,
  rootMargin = "0px 0px -40px 0px",
  once = true,
  immediate = false
}) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [isIntersected, setIsIntersected] = useState(immediate);

  useEffect(() => {
    if (prefersReducedMotion || immediate) {
      return;
    }

    let timeoutId;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timeoutId = setTimeout(() => setIsIntersected(true), delay);
          if (once) observer.unobserve(entry.target);
        } else if (!once) {
          setIsIntersected(false);
        }
      },
      { threshold, rootMargin }
    );

    if (ref.current) observer.observe(ref.current);
    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [delay, threshold, rootMargin, once, prefersReducedMotion, immediate]);

  const isVisible = immediate || prefersReducedMotion || isIntersected;

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-700 ease-out ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {children}
    </div>
  );
}
