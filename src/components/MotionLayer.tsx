import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { useLocation } from "react-router-dom";
import { assets } from "@/lib/content";
import { gsap, ScrollTrigger } from "@/lib/cinematic";

export function SmoothScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const update = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
    };
  }, []);

  return null;
}

export function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bar.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      gsap.fromTo(
        bar.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.2 },
        },
      );
    });
    return () => context.revert();
  }, []);

  return <div ref={bar} className="scroll-progress" aria-hidden="true" />;
}

export function CustomCursor() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = cursor.current;
    if (!element || !window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const xTo = gsap.quickTo(element, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(element, "y", { duration: 0.35, ease: "power3" });
    let activeMagnetic: HTMLElement | null = null;
    const onMove = (event: MouseEvent) => {
      xTo(event.clientX);
      yTo(event.clientY);
      gsap.to(element, { autoAlpha: 1, duration: 0.2 });

      const magnetic = (event.target as HTMLElement).closest<HTMLElement>("[data-magnetic]");
      if (activeMagnetic && activeMagnetic !== magnetic) {
        gsap.to(activeMagnetic, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.45)" });
      }
      activeMagnetic = magnetic;
      if (magnetic) {
        const bounds = magnetic.getBoundingClientRect();
        gsap.to(magnetic, {
          x: (event.clientX - bounds.left - bounds.width / 2) * 0.12,
          y: (event.clientY - bounds.top - bounds.height / 2) * 0.12,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };
    const onOver = (event: MouseEvent) => {
      const interactive = (event.target as HTMLElement).closest("a, button");
      gsap.to(element, { scale: interactive ? 1.8 : 1, duration: 0.25 });
    };
    const onLeave = () => gsap.to(element, { autoAlpha: 0, duration: 0.2 });
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <div ref={cursor} className="custom-cursor" aria-hidden="true" />;
}

export function PageLoader() {
  const [visible, setVisible] = useState(true);
  const loader = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = loader.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.dataset["cinematicReady"] = "true";
      setVisible(false);
      return;
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        onComplete: () => {
          document.documentElement.dataset["cinematicReady"] = "true";
          setVisible(false);
        },
      });
      timeline
        .fromTo(".loader-word", { yPercent: 110 }, { yPercent: 0, duration: 0.75, stagger: 0.08, ease: "power3.out" })
        .to(".loader-rule", { scaleX: 1, duration: 0.65, ease: "power2.inOut" }, 0.25)
        .to(".loader-content", { autoAlpha: 0, y: -20, duration: 0.4 }, 1.05)
        .to(element, { yPercent: -100, duration: 0.75, ease: "power4.inOut" }, 1.25);
    }, element);
    return () => context.revert();
  }, []);

  if (!visible) return null;
  return (
    <div ref={loader} className="page-loader" aria-label="Loading Rosemarie Hernandez Walsh's website">
      <div className="loader-content">
        <img src={assets.rosemark} alt="" width="44" height="62" />
        <div className="loader-name" aria-hidden="true">
          <span><span className="loader-word">Rosemarie</span></span>
          <span><span className="loader-word">Hernandez Walsh</span></span>
        </div>
        <div className="loader-rule" />
        <p>Author · Memoirist</p>
      </div>
    </div>
  );
}
