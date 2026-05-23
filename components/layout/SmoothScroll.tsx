"use client";

import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { SCROLL_CONFIG } from "@/lib/animations";

export const SmoothScroll = ({ children }: { children: React.ReactNode }) => {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  // Lenis init + RAF loop
  useEffect(() => {
    const lenis = new Lenis({
      duration: SCROLL_CONFIG.DURATION,
      easing: SCROLL_CONFIG.EASING,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: SCROLL_CONFIG.WHEEL_MULTIPLIER,
      touchMultiplier: SCROLL_CONFIG.TOUCH_MULTIPLIER,
      infinite: false,
    });

    lenisRef.current = lenis;

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    const rafId = requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      cancelAnimationFrame(rafId);
    };
  }, []);

  // On route change: scroll to hash anchor if present (with a small delay so the
  // new page has time to mount), otherwise scroll to top.
  useEffect(() => {
    if (!lenisRef.current) return;

    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      // 100ms gives the new route's components time to mount before we query.
      const timeoutId = setTimeout(() => {
        const el = document.querySelector(hash);
        if (el && lenisRef.current) {
          lenisRef.current.scrollTo(el as HTMLElement);
        } else {
          lenisRef.current?.scrollTo(0, { immediate: true });
        }
      }, 100);
      return () => clearTimeout(timeoutId);
    } else {
      lenisRef.current.scrollTo(0, { immediate: true });
    }
  }, [pathname]);

  // Same-route hash navigation (e.g., on /, clicking Contact via Link without our handler)
  useEffect(() => {
    const onHashChange = () => {
      if (!lenisRef.current) return;
      const hash = window.location.hash;
      if (hash && hash.length > 1) {
        const el = document.querySelector(hash);
        if (el) lenisRef.current.scrollTo(el as HTMLElement);
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // Custom events dispatched by Nav for explicit scroll control
  useEffect(() => {
    const onScrollTop = () => {
      lenisRef.current?.scrollTo(0);
    };
    const onScrollToHash = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (!lenisRef.current || !detail) return;
      const el = document.querySelector(detail);
      if (el) lenisRef.current.scrollTo(el as HTMLElement);
    };

    window.addEventListener("nav:scroll-top", onScrollTop);
    window.addEventListener("nav:scroll-to-hash", onScrollToHash);
    return () => {
      window.removeEventListener("nav:scroll-top", onScrollTop);
      window.removeEventListener("nav:scroll-to-hash", onScrollToHash);
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;
