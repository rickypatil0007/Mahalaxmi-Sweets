import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({
  limitCallbacks: true,
});

let activeMM: gsap.MatchMedia | null = null;
let refreshTimer: number | undefined;

export function destroyHeritageScroll(): void {
  if (refreshTimer) {
    window.clearTimeout(refreshTimer);
    refreshTimer = undefined;
  }
  if (activeMM) {
    activeMM.revert();
    activeMM = null;
  }
}

/**
 * Initializes ALL genuine bidirectional ScrollTrigger animations cleanly.
 * - Uses `gsap.matchMedia()` for Desktop / Tablet / Mobile / Reduced Motion
 * - ZERO `once: true` on heritage motif & Farsan animations — scrolls forward AND reverses cleanly
 * - Transform & opacity only (60fps GPU-composited)
 */
export function initHeritageScroll(): void {
  destroyHeritageScroll();

  const mm = gsap.matchMedia();
  activeMM = mm;

  mm.add(
    {
      isDesktop: "(min-width: 1024px)",
      isTablet: "(min-width: 768px) and (max-width: 1023px)",
      isMobile: "(max-width: 767px)",
      reduceMotion: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { isDesktop, isTablet, reduceMotion } = context.conditions as {
        isDesktop: boolean;
        isTablet: boolean;
        isMobile: boolean;
        reduceMotion: boolean;
      };

      // ================================================================
      // REDUCED MOTION — Elegant Static Composition (Fully Visible!)
      // ================================================================
      if (reduceMotion) {
        gsap.set(
          [
            "[data-mandala-outer]",
            "[data-mandala-mid]",
            "[data-mandala-inner]",
            "[data-mandala-glow]",
            "[data-mandala-copy]",
            "[data-mandala-sub]",
            "[data-mandala-cta]",
            "[data-mandala-petal]",
            "[data-farsan-head]",
            "[data-farsan-card]",
            "[data-farsan-photo]",
            "[data-farsan-ornament-left]",
            "[data-farsan-ornament-right]",
            "[data-farsan-toran]",
            "[data-hero-arch]",
            "[data-hero-jaali]",
            "[data-hero-glow]",
          ],
          { clearProps: "transform", opacity: 1 },
        );
        gsap.set("[data-mandala-progress]", { scaleX: 1 });
        return;
      }

      // ================================================================
      // 1. SIGNATURE BIDIRECTIONAL EMERGING MANDALA (4 Phases, Pinned!)
      // ================================================================
      const mandalaSection = document.querySelector("#heritage-mandala");
      if (mandalaSection) {
        const endDistance = isDesktop ? "+=165%" : isTablet ? "+=135%" : "+=105%";
        const maxOuterScale = isDesktop ? 1.24 : isTablet ? 1.15 : 1.08;
        const maxMidScale = isDesktop ? 1.16 : isTablet ? 1.1 : 1.05;
        const petalBurst = isDesktop ? 56 : isTablet ? 36 : 22;

        const tl = gsap.timeline({
          scrollTrigger: {
            id: "heritage-mandala-pin",
            trigger: mandalaSection,
            start: "top top",
            end: endDistance,
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });

        // Bottom phase hairline synchronized directly to timeline progress
        tl.fromTo(
          "[data-mandala-progress]",
          { scaleX: 0 },
          { scaleX: 1, ease: "none", duration: 1 },
          0,
        );

        // PHASE 1 -> 2 -> 3 -> 4: Outer 16-Petal Rangoli Ring
        tl.fromTo(
          "[data-mandala-outer]",
          { scale: 0.42, opacity: 0.22, rotation: -32 },
          { scale: 1.0, opacity: 0.88, rotation: 16, ease: "none", duration: 0.56 },
          0,
        ).to(
          "[data-mandala-outer]",
          { scale: maxOuterScale * 1.22, opacity: 0.16, rotation: 54, ease: "none", duration: 0.44 },
          0.56,
        );

        // Middle 12-Petal Sacred Lotus (Counter-Rotation Depth!)
        tl.fromTo(
          "[data-mandala-mid]",
          {
            scale: 0.34,
            opacity: 0.18,
            rotation: 38,
            rotationX: isDesktop ? 22 : 0,
            transformPerspective: isDesktop ? 1100 : 0,
          },
          {
            scale: maxMidScale,
            opacity: 0.96,
            rotation: -18,
            rotationX: 0,
            transformPerspective: isDesktop ? 1100 : 0,
            ease: "none",
            duration: 0.56,
          },
          0,
        ).to(
          "[data-mandala-mid]",
          { scale: maxMidScale * 1.26, opacity: 0.14, rotation: -68, ease: "none", duration: 0.44 },
          0.56,
        );

        // Inner 8-Point Jaali Star Rosette (Pops Forward!)
        tl.fromTo(
          "[data-mandala-inner]",
          { scale: 0.28, opacity: 0.2, rotation: -45 },
          { scale: isDesktop ? 1.18 : 1.04, opacity: 1, rotation: 0, ease: "none", duration: 0.54 },
          0.02,
        ).to(
          "[data-mandala-inner]",
          { scale: 0.84, opacity: 0.16, rotation: 45, ease: "none", duration: 0.44 },
          0.56,
        );

        // Golden Ambient Halo Pulse
        tl.fromTo(
          "[data-mandala-glow]",
          { scale: 0.55, opacity: 0.28 },
          { scale: 1.18, opacity: 0.92, ease: "none", duration: 0.55 },
          0,
        ).to(
          "[data-mandala-glow]",
          { scale: 1.5, opacity: 0.22, ease: "none", duration: 0.45 },
          0.55,
        );

        // Floating Ornamental Lotus Petals Emerge & Scatter Cleanly
        gsap.utils.toArray<HTMLElement>("[data-mandala-petal]").forEach((petal, idx) => {
          const dirX = idx % 2 === 0 ? -1 : 1;
          const dirY = idx < 2 ? -1 : idx < 4 ? 1 : -0.45;
          tl.fromTo(
            petal,
            { scale: 0.35, opacity: 0, x: 0, y: 0 },
            {
              scale: isDesktop ? 1.15 : 0.92,
              opacity: 0.88,
              x: dirX * petalBurst * (0.7 + (idx % 3) * 0.25),
              y: dirY * petalBurst * 0.65,
              rotation: dirX * 36,
              ease: "none",
              duration: 0.5,
            },
            0.12 + idx * 0.03,
          ).to(
            petal,
            {
              scale: 0.72,
              opacity: 0.1,
              y: dirY * petalBurst * 1.4,
              rotation: dirX * 72,
              ease: "none",
              duration: 0.36,
            },
            0.64,
          );
        });

        // Foreground Copy Remains Crisp & Readable -> Lifts Gently -> Softens on Exit
        tl.fromTo(
          "[data-mandala-copy]",
          { y: 20, scale: 0.95, opacity: 0.88 },
          { y: 0, scale: 1, opacity: 1, ease: "none", duration: 0.28 },
          0.04,
        ).to(
          "[data-mandala-copy]",
          { y: -18, scale: 0.97, opacity: 0.62, ease: "none", duration: 0.22 },
          0.78,
        );

        tl.fromTo(
          "[data-mandala-sub]",
          { y: 12, opacity: 0.82 },
          { y: 0, opacity: 1, ease: "none", duration: 0.24 },
          0.08,
        );
        tl.fromTo(
          "[data-mandala-cta]",
          { y: 12, opacity: 0.72 },
          { y: 0, opacity: 1, ease: "none", duration: 0.22 },
          0.14,
        );
      }

      // ================================================================
      // 2. TRADITIONAL FARSAN — BIDIRECTIONAL SCRUBBED REVEAL
      // ================================================================
      const farsanSection = document.querySelector("#farsan");
      if (farsanSection) {
        gsap.fromTo(
          "[data-farsan-toran]",
          { y: -24, scaleX: 0.88, opacity: 0.25 },
          {
            y: 0,
            scaleX: 1,
            opacity: 0.82,
            ease: "none",
            scrollTrigger: {
              id: "farsan-toran",
              trigger: farsanSection,
              start: "top 92%",
              end: "top 38%",
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          },
        );

        gsap.fromTo(
          "[data-farsan-head]",
          { y: 26, scale: 0.96, opacity: 0.45 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              id: "farsan-head",
              trigger: farsanSection,
              start: "top 86%",
              end: "top 40%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          },
        );

        if (isDesktop || isTablet) {
          gsap.fromTo(
            "[data-farsan-ornament-left]",
            { x: -46, rotation: -12, opacity: 0.08 },
            {
              x: 24,
              rotation: 6,
              opacity: 0.42,
              ease: "none",
              scrollTrigger: {
                id: "farsan-orn-left",
                trigger: farsanSection,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.65,
                invalidateOnRefresh: true,
              },
            },
          );
          gsap.fromTo(
            "[data-farsan-ornament-right]",
            { x: 46, rotation: 12, opacity: 0.08 },
            {
              x: -24,
              rotation: -6,
              opacity: 0.42,
              ease: "none",
              scrollTrigger: {
                id: "farsan-orn-right",
                trigger: farsanSection,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.65,
                invalidateOnRefresh: true,
              },
            },
          );
        }

        // Staggered Bidirectional Card Pop-Out (Reverses Cleanly!)
        const farsanCards = gsap.utils.toArray<HTMLElement>("[data-farsan-card]");
        if (farsanCards.length > 0) {
          const cardsTl = gsap.timeline({
            scrollTrigger: {
              id: "farsan-cards-scrub",
              trigger: "[data-farsan-grid]",
              start: "top 92%",
              end: isDesktop ? "top 40%" : "center 52%",
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          });
          cardsTl.fromTo(
            farsanCards,
            {
              y: isDesktop ? 40 : 26,
              scale: 0.92,
              rotationX: isDesktop ? 7 : 0,
              transformPerspective: isDesktop ? 1000 : 0,
              opacity: 0.48,
            },
            {
              y: 0,
              scale: 1,
              rotationX: 0,
              transformPerspective: isDesktop ? 1000 : 0,
              opacity: 1,
              stagger: 0.08,
              ease: "none",
            },
          );
        }

        // Farsan Image Subtle Zoom-Out Pop Through Viewport
        gsap.utils.toArray<HTMLElement>("[data-farsan-photo]").forEach((img, idx) => {
          gsap.fromTo(
            img,
            { scale: 1.12 },
            {
              scale: 1.0,
              ease: "none",
              scrollTrigger: {
                id: `farsan-photo-${idx}`,
                trigger: img,
                start: "top bottom",
                end: "center center",
                scrub: 0.5,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      }

      // ================================================================
      // 3. GLOBAL BIDIRECTIONAL DEPTH PARALLAX (Hero, Intro, Story, Contact)
      // ================================================================
      const heroSection = document.querySelector("section[aria-labelledby='hero-heading']");
      if (heroSection && (isDesktop || isTablet)) {
        gsap.to("[data-hero-glow]", {
          y: -52,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            id: "hero-glow-parallax",
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 0.45,
          },
        });
        gsap.to("[data-hero-jaali]", {
          y: 68,
          rotation: 4,
          ease: "none",
          scrollTrigger: {
            id: "hero-jaali-parallax",
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
        gsap.to("[data-hero-arch]", {
          y: 34,
          scale: 1.035,
          ease: "none",
          scrollTrigger: {
            id: "hero-arch-parallax",
            trigger: heroSection,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      }

      // Shared declarative parallax layers across Intro, Story & Contact
      if (isDesktop || isTablet) {
        gsap.utils.toArray<HTMLElement>("[data-parallax-speed]").forEach((el, idx) => {
          const speed = parseFloat(el.dataset.parallaxSpeed ?? "0");
          const maxShift = parseFloat(el.dataset.parallaxMax ?? "32");
          const shift = Math.max(-maxShift, Math.min(maxShift, speed * 520));
          gsap.fromTo(
            el,
            { y: -shift * 0.5 },
            {
              y: shift * 0.5,
              ease: "none",
              scrollTrigger: {
                id: `layer-parallax-${idx}`,
                trigger: el.parentElement ?? el,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.55,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      }

      // Refresh once fonts & layout settle cleanly; clean up listeners too
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 280);

      // Re-refresh once web fonts finish loading so pin spacers stay exact
      if (document.fonts && "ready" in document.fonts) {
        document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      }

      return () => {
        if (refreshTimer) {
          window.clearTimeout(refreshTimer);
          refreshTimer = undefined;
        }
      };
    },
  );
}
