"use client";

import React, { ReactNode, useEffect, useRef, useState, ElementType } from "react";

interface RevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  stagger?: boolean;
  threshold?: number;
  rootMargin?: string;
}

export const Reveal = ({
  children,
  as: Component = "div",
  className = "",
  stagger = false,
  threshold = 0.12,
  rootMargin = "0px 0px -60px 0px",
}: RevealProps) => {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            io.unobserve(entry.target);
            break;
          }
        }
      },
      { threshold, rootMargin },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold, rootMargin]);

  const revealClass = stagger ? "reveal-stagger reveal" : "reveal";
  const fullClass = [revealClass, inView ? "in" : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <Component ref={ref} className={fullClass}>
      {children}
    </Component>
  );
};

export default Reveal;
