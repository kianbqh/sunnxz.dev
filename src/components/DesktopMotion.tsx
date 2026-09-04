"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function DesktopMotion() {
  useGSAP(
    (_context, contextSafe) => {
      const root = document.getElementById("main-content");

      if (!root || !contextSafe) {
        return;
      }

      const select = gsap.utils.selector(root);
      const hero = root.querySelector<HTMLElement>("[data-story-hero]");
      const flagship = root.querySelector<HTMLElement>("[data-story-flagship]");
      let disposed = false;
      let focusFrame: number | undefined;
      let keyboardNavigation = Boolean(
        document.activeElement?.matches(":focus-visible"),
      );
      let story: gsap.core.Timeline | undefined;

      // Text and links are always visible in the document. Entrance animation
      // adds movement only, rather than delaying keyboard or screen-reader access.
      const intro = gsap.timeline({
        paused: true,
        defaults: {
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform",
        },
      });

      if (!keyboardNavigation && !window.location.hash && window.scrollY < 80) {
        intro
          .from(select("[data-hero-identity]"), { y: 14 }, 0)
          .from(select("[data-hero-title]"), { y: 26, duration: 0.8 }, 0.1)
          .from(select("[data-hero-copy]"), { y: 18 }, 0.2)
          .play();
      }

      if (hero && flagship && !keyboardNavigation) {
        root.classList.add("story-enhanced");

        story = gsap
          .timeline({
            scrollTrigger: {
              id: "hero-story",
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
            { yPercent: -6, ease: "none" },
            0,
          )
          .to(
            select("[data-hero-visual]"),
            { scale: 1.055, xPercent: -3, ease: "none" },
            0,
          );
      }

      // Create this after the one pinned story so its positions are measured
      // first. Nothing is transformed until it actually enters the viewport.
      const revealTriggers = ScrollTrigger.batch(select("[data-reveal]"), {
        start: "top 90%",
        once: true,
        onEnter: contextSafe((elements: Element[]) => {
          if (keyboardNavigation) {
            return;
          }

          const unfocused = elements.filter(
            (element) => !element.matches(":focus-within"),
          );
          if (unfocused.length === 0) {
            return;
          }

          gsap.fromTo(
            unfocused,
            { y: 18 },
            {
              y: 0,
              duration: 0.65,
              ease: "power3.out",
              stagger: 0.06,
              overwrite: true,
              clearProps: "transform",
            },
          );
        }),
      });

      const stopStory = () => {
        if (story) {
          story.scrollTrigger?.kill(true);
          story.revert();
          story = undefined;
          root.classList.remove("story-enhanced");
        }
      };

      const onKeyDown = contextSafe((event: KeyboardEvent) => {
        if (event.key !== "Tab") {
          return;
        }

        // Native focus scrolling must never compete with a fixed section.
        // Keyboard navigation stays in the normal document flow for this visit.
        keyboardNavigation = true;
        intro.progress(1);
        stopStory();
        revealTriggers.forEach((trigger) => trigger.kill());
        const revealed = select("[data-reveal]");
        gsap.killTweensOf(revealed);
        gsap.set(revealed, { clearProps: "transform" });
      });

      const onFocus = contextSafe((event: FocusEvent) => {
        if (!(event.target instanceof HTMLElement)) {
          return;
        }

        const target = event.target;
        intro.progress(1);
        const reveal = target.closest<HTMLElement>("[data-reveal]");
        if (reveal) {
          gsap.killTweensOf(reveal);
          gsap.set(reveal, { clearProps: "transform" });
        }

        if (keyboardNavigation || !hero?.contains(target)) {
          stopStory();
        }

        if (
          keyboardNavigation &&
          target.matches("a, button, input, select, textarea, [role='button']")
        ) {
          if (focusFrame !== undefined) {
            window.cancelAnimationFrame(focusFrame);
          }
          focusFrame = window.requestAnimationFrame(() => {
            const box = target.getBoundingClientRect();
            const headerBottom =
              document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 80;
            if (box.top < headerBottom || box.bottom > window.innerHeight) {
              target.scrollIntoView({ block: "center", behavior: "instant" });
            }
          });
        }
      });

      window.addEventListener("keydown", onKeyDown);
      root.addEventListener("focusin", onFocus);

      const refresh = () => {
        if (!disposed) {
          ScrollTrigger.refresh();
        }
      };
      window.addEventListener("load", refresh, { once: true });
      void document.fonts?.ready.then(refresh);

      let hashTarget: HTMLElement | null = null;
      try {
        hashTarget = document.getElementById(
          decodeURIComponent(window.location.hash.slice(1)),
        );
      } catch {
        // An invalid fragment must not prevent the rest of the page from working.
      }
      const hashFrame = hashTarget
        ? window.requestAnimationFrame(() => {
            const previousScrollBehavior =
              document.documentElement.style.scrollBehavior;
            document.documentElement.style.scrollBehavior = "auto";
            hashTarget?.scrollIntoView({ block: "start" });
            document.documentElement.style.scrollBehavior =
              previousScrollBehavior;
            ScrollTrigger.update();
          })
        : null;

      return () => {
        disposed = true;
        root.classList.remove("story-enhanced");
        window.removeEventListener("load", refresh);
        window.removeEventListener("keydown", onKeyDown);
        root.removeEventListener("focusin", onFocus);
        if (hashFrame !== null) {
          window.cancelAnimationFrame(hashFrame);
        }
        if (focusFrame !== undefined) {
          window.cancelAnimationFrame(focusFrame);
        }
      };
    },
    [],
  );

  return null;
}
