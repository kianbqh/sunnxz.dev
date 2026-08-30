"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function DesktopMotion() {
  useGSAP(
    () => {
      const root = document.getElementById("main-content");

      if (!root) {
        return;
      }

      const select = gsap.utils.selector(root);

      gsap
        .timeline({
          defaults: { duration: 0.72, ease: "power3.out" },
        })
        .from(select("[data-hero-identity]"), { autoAlpha: 0, y: 18 })
        .from(
          select("[data-hero-title]"),
          { autoAlpha: 0, y: 34, duration: 0.9 },
          "-=0.46",
        )
        .from(
          select("[data-hero-copy]"),
          { autoAlpha: 0, y: 22 },
          "-=0.52",
        )
        .from(
          select("[data-hero-actions]"),
          { autoAlpha: 0, y: 16 },
          "-=0.48",
        )
        .from(
          select("[data-hero-visual]"),
          { scale: 0.985, duration: 1.1 },
          0.14,
        );

      gsap.set(select("[data-reveal]"), { autoAlpha: 0, y: 28 });
      ScrollTrigger.batch(select("[data-reveal]"), {
        start: "top 86%",
        once: true,
        onEnter: (elements) => {
          gsap.to(elements, {
            autoAlpha: 1,
            y: 0,
            duration: 0.72,
            ease: "power3.out",
            stagger: 0.08,
            overwrite: true,
          });
        },
      });

      const hero = root.querySelector<HTMLElement>("[data-story-hero]");
      const flagship = root.querySelector<HTMLElement>("[data-story-flagship]");

      if (hero && flagship) {
        root.classList.add("story-enhanced");

        gsap
          .timeline({
            scrollTrigger: {
              trigger: hero,
              start: "top top",
              endTrigger: flagship,
              end: "top top",
              pin: hero,
              pinSpacing: false,
              scrub: 0.85,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              refreshPriority: 0,
            },
          })
          .to(
            select("[data-hero-inner]"),
            { autoAlpha: 0, yPercent: -8, ease: "none" },
            0,
          )
          .to(
            select("[data-hero-visual]"),
            { scale: 1.055, xPercent: -3, ease: "none" },
            0,
          )
          .fromTo(
            select("[data-flagship-media]"),
            { scale: 1.08 },
            { scale: 1, ease: "none" },
            0,
          )
          .fromTo(
            select("[data-flagship-copy]"),
            { autoAlpha: 0, yPercent: 12 },
            { autoAlpha: 1, yPercent: 0, ease: "none" },
            0.22,
          );
      }

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh, { once: true });
      void document.fonts?.ready.then(refresh);

      const hashTarget = document.getElementById(
        decodeURIComponent(window.location.hash.slice(1)),
      );
      const hashFrame = hashTarget
        ? window.requestAnimationFrame(() => {
            const previousScrollBehavior =
              document.documentElement.style.scrollBehavior;
            document.documentElement.style.scrollBehavior = "auto";
            hashTarget.scrollIntoView({ block: "start" });
            document.documentElement.style.scrollBehavior =
              previousScrollBehavior;
            ScrollTrigger.update();
          })
        : null;

      return () => {
        root.classList.remove("story-enhanced");
        window.removeEventListener("load", refresh);
        if (hashFrame !== null) {
          window.cancelAnimationFrame(hashFrame);
        }
      };
    },
    [],
  );

  return null;
}
