import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export function useCinematicPage<T extends HTMLElement>() {
  const scope = useRef<T>(null);

  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      document.documentElement.dataset["cinematicReady"] = "true";
      return;
    }

    const firstVisit = document.documentElement.dataset["cinematicReady"] !== "true";
    const context = gsap.context(() => {
      const intro = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: firstVisit ? 1.15 : 0.08,
      });

      intro
        .fromTo(
          "[data-page]",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.65 },
          0,
        )
        .fromTo(
          "[data-hero-line] > span",
          { yPercent: 115, rotate: 2 },
          { yPercent: 0, rotate: 0, duration: 1.15, stagger: 0.11 },
          0.08,
        )
        .fromTo(
          "[data-hero-fade]",
          { autoAlpha: 0, y: 24 },
          { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.09 },
          0.42,
        )
        .fromTo(
          "[data-hero-book]",
          { autoAlpha: 0, y: 90, rotateY: -28, rotateX: 8 },
          { autoAlpha: 1, y: 0, rotateY: 0, rotateX: 0, duration: 1.35 },
          0.25,
        )
        .fromTo(
          "[data-hero-background]",
          { scale: 1.09 },
          { scale: 1, duration: 2.2, ease: "power2.out" },
          0,
        );

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 54 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: { trigger: element, start: "top 88%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.fromTo(
          Array.from(group.children),
          { autoAlpha: 0, y: 46 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: { trigger: group, start: "top 84%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-clip-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.35,
            ease: "power4.inOut",
            scrollTrigger: { trigger: element, start: "top 86%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
        gsap.fromTo(
          element,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: element.parentElement ?? element,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-line-reveal]").forEach((element) => {
        gsap.fromTo(
          element,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: "power3.inOut",
            scrollTrigger: { trigger: element, start: "top 90%", once: true },
          },
        );
      });

      const floatingBook = root.querySelector("[data-book-float]");
      if (floatingBook) {
        gsap.to(floatingBook, {
          y: -12,
          rotateZ: 0.7,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      }
    }, root);

    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      window.cancelAnimationFrame(refreshFrame);
      context.revert();
    };
  }, []);

  return scope;
}
