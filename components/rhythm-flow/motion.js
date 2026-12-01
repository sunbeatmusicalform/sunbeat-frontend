import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function useEditorialMotion(scope) {
  useEffect(() => {
    const mm = gsap.matchMedia(scope);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const root = scope.current;
      const hero = root.querySelector(".hero");
      if (hero) {
        gsap.timeline({ defaults: { ease: "power3.out" } })
          .from(hero.querySelectorAll(".hero-word"), { yPercent: 108, duration: .94, stagger: .12 }, 0)
          .from(hero.querySelectorAll(".signal-line"), { strokeDashoffset: 1, duration: 1.38, stagger: .011 }, .09)
          .from(hero.querySelectorAll(".signal-marker"), { opacity: 0, x: -45, duration: .6, stagger: .055 }, .67);

      }

      for (const section of root.querySelectorAll("[data-editorial]")) {
        gsap.from(section.querySelectorAll("[data-enter]"), {
          y: 23, opacity: 0, duration: .65, stagger: .09, ease: "power2.out",
          scrollTrigger: { trigger: section, start: "top 88%", once: true },
        });
      }

      const method = root.querySelector(".method");
      if (!method) {
        requestAnimationFrame(() => ScrollTrigger.refresh());
        return;
      }
      const methodItems = method.querySelectorAll(".method-row");
      const rail = method.querySelector(".method-rail");
      gsap.to(rail, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: method, start: "top 50%", end: "bottom 62%", scrub: .4 },
      });
      methodItems.forEach((row) => ScrollTrigger.create({
        trigger: row, start: "top 64%", end: "bottom 64%",
        toggleClass: { targets: row, className: "in-reading" },
      }));
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    return () => mm.revert();
  }, [scope]);
}

export function useFlowMotion(scope, step, approved, animate) {
  useEffect(() => {
    if (!animate) return;
    const mm = gsap.matchMedia(scope);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const graph = scope.current;
      const timeline = gsap.timeline({ defaults: { ease: "power2.out" }, paused: true });
      const sources = graph.querySelectorAll(".scene-source");
      if (sources.length) {
        timeline.from(sources, { x: -12, opacity: .35, stagger: .075, duration: .28 }, 0);
      }
      for (const trace of graph.querySelectorAll(".scene-trace")) {
        const packet = trace.nextElementSibling;
        const length = trace.getTotalLength();
        const delay = Number(trace.dataset.delay);
        const progress = { value: 0 };
        const at = .1 + delay;
        const start = trace.getPointAtLength(0);
        packet.setAttribute("cx", start.x);
        packet.setAttribute("cy", start.y);
        timeline.from(trace, { strokeDashoffset: 1, duration: .59 }, at)
          .set(packet, { opacity: 1 }, at)
          .to(progress, {
            value: 1, duration: .59, ease: "power1.inOut",
            onUpdate() {
              const point = trace.getPointAtLength(progress.value * length);
              packet.setAttribute("cx", point.x);
              packet.setAttribute("cy", point.y);
            },
          }, at)
          .to(packet, { opacity: 0, duration: .12 }, at + .58);
      }
      timeline.from(graph.querySelectorAll(".scene-output"), {
        opacity: .25, scale: .965, transformOrigin: "50% 50%",
        duration: .37, stagger: .13, ease: "power3.out",
      }, .42);
      const fields = graph.querySelectorAll(".scene-field");
      if (fields.length) {
        timeline.from(fields, { opacity: .2, x: -8, duration: .25, stagger: .075 }, .56);
      }
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        timeline.play();
        observer.disconnect();
      });
      observer.observe(graph);
      return () => {
        observer.disconnect();
        timeline.kill();
      };
    });
    return () => mm.revert();
  }, [scope, step, approved, animate]);
}
