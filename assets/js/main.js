"use strict";

const hero = document.querySelector(".scroll-hero");
const heroStage = hero?.querySelector(".hero-stage");
const heroTrophy = hero?.querySelector(".hero-trophy");
const heroHighlight = hero?.querySelector(".hero-highlight");
const heroTitle = hero?.querySelector(".hero-title");

// Adjust these progress points (0–1) to retime the scroll animation.
const heroAnimation = {
  trophyShrinkStart: 0,
  trophyRecessionEnd: 0.5704,
  trophyFinalScale: 0.2,
  trophyRecessionEasing: 1.85,
  trophyFadeStart: 0.443,
  trophyFadeEnd: 0.5704,
  highlightStart: 0.4593,
  highlightPeak: 0.5367,
  highlightEnd: 0.6815,
  titleStart: 0.5963,
  titleEnd: 0.7241,
  titleRise: 18,
};

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const progressBetween = (value, start, end) => clamp((value - start) / (end - start));
const easeOut = (value) => 1 - Math.pow(1 - value, 3);
const supportsScrollTimeline = window.CSS?.supports?.("animation-timeline: scroll()")
  && window.CSS.supports("view-timeline-name: --hero-timeline")
  && window.CSS.supports("animation-range: cover 0% cover 100%");

if (hero && heroStage && heroTrophy && heroHighlight && heroTitle && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const trophyReady = heroTrophy.decode ? heroTrophy.decode().catch(() => undefined) : Promise.resolve();

  if (supportsScrollTimeline) {
    // CSS owns transform and opacity in this branch; no scroll listener is added.
    trophyReady.then(() => document.documentElement.classList.add("scroll-timeline-ready"));
  } else {
    let heroTop = 0;
    let heroScrollRange = 1;
    let renderRequested = false;
    let measureRequested = false;
    let lastProgress = -1;
    const renderedStyles = new WeakMap();

    const setElementStyle = (element, property, value) => {
      let elementStyles = renderedStyles.get(element);
      if (!elementStyles) {
        elementStyles = new Map();
        renderedStyles.set(element, elementStyles);
      }

      if (elementStyles.get(property) !== value) {
        elementStyles.set(property, value);
        element.style.setProperty(property, value);
      }
    };

    const renderHero = () => {
      renderRequested = false;
      const progress = clamp((window.scrollY - heroTop) / heroScrollRange);

      if (progress === lastProgress) return;
      lastProgress = progress;

      const recessionProgress = Math.pow(
        progressBetween(progress, heroAnimation.trophyShrinkStart, heroAnimation.trophyRecessionEnd),
        heroAnimation.trophyRecessionEasing,
      );
      const trophyScale = 1 - ((1 - heroAnimation.trophyFinalScale) * recessionProgress);
      const trophyOpacity = 1 - easeOut(progressBetween(progress, heroAnimation.trophyFadeStart, heroAnimation.trophyFadeEnd));
      const highlightIn = easeOut(progressBetween(progress, heroAnimation.highlightStart, heroAnimation.highlightPeak));
      const highlightOut = 1 - easeOut(progressBetween(progress, heroAnimation.highlightPeak, heroAnimation.highlightEnd));
      const highlightOpacity = Math.min(highlightIn, highlightOut);
      const titleProgress = easeOut(progressBetween(progress, heroAnimation.titleStart, heroAnimation.titleEnd));

      setElementStyle(heroTrophy, "transform", `translate3d(0, 0, 0) scale(${trophyScale.toFixed(4)})`);
      setElementStyle(heroTrophy, "opacity", trophyOpacity.toFixed(4));
      setElementStyle(heroHighlight, "transform", `translate3d(0, 0, 0) scale(${(0.2 + (highlightIn * 0.8)).toFixed(4)})`);
      setElementStyle(heroHighlight, "opacity", highlightOpacity.toFixed(4));
      setElementStyle(heroTitle, "transform", `translate3d(0, ${((1 - titleProgress) * heroAnimation.titleRise).toFixed(2)}px, 0)`);
      setElementStyle(heroTitle, "opacity", titleProgress.toFixed(4));
    };

    const requestRender = () => {
      if (!renderRequested) {
        renderRequested = true;
        window.requestAnimationFrame(renderHero);
      }
    };

    // Cache layout-dependent values outside the scroll frame. The sticky stage
    // uses svh, so iOS toolbar changes do not alter this animation range.
    const measureHero = () => {
      heroTop = hero.getBoundingClientRect().top + window.scrollY;
      heroScrollRange = Math.max(hero.offsetHeight - heroStage.offsetHeight, 1);
      lastProgress = -1;
      requestRender();
    };

    const requestMeasure = () => {
      if (!measureRequested) {
        measureRequested = true;
        window.requestAnimationFrame(() => {
          measureRequested = false;
          measureHero();
        });
      }
    };

    const beginFallbackAnimation = () => {
      measureHero();
      window.addEventListener("scroll", requestRender, { passive: true });
      window.addEventListener("orientationchange", requestMeasure, { passive: true });

      if ("ResizeObserver" in window) {
        const observer = new ResizeObserver(requestMeasure);
        observer.observe(hero);
        observer.observe(heroStage);
      } else {
        window.addEventListener("resize", requestMeasure, { passive: true });
      }
    };

    trophyReady.then(beginFallbackAnimation);
  }
}
