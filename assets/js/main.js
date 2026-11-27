"use strict";

const hero = document.querySelector(".scroll-hero");

// Adjust these progress points (0–1) to retime the scroll animation.
const heroAnimation = {
  trophyShrinkStart: 0,
  trophyRecessionEnd: 0.67,
  trophyFinalScale: 0.2,
  trophyRecessionEasing: 1.85,
  trophyFadeStart: 0.52,
  trophyFadeEnd: 0.67,
  highlightStart: 0.54,
  highlightPeak: 0.63,
  highlightEnd: 0.8,
  titleStart: 0.7,
  titleEnd: 0.85,
  titleRise: 18,
};

const clamp = (value, min = 0, max = 1) => Math.min(Math.max(value, min), max);
const progressBetween = (value, start, end) => clamp((value - start) / (end - start));
const easeOut = (value) => 1 - Math.pow(1 - value, 3);

if (hero && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let frameRequested = false;

  const updateHero = () => {
    frameRequested = false;
    const bounds = hero.getBoundingClientRect();
    const scrollRange = Math.max(hero.offsetHeight - window.innerHeight, 1);
    const progress = clamp(-bounds.top / scrollRange);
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

    hero.style.setProperty("--trophy-scale", trophyScale.toFixed(4));
    hero.style.setProperty("--trophy-opacity", trophyOpacity.toFixed(4));
    hero.style.setProperty("--highlight-opacity", highlightOpacity.toFixed(4));
    hero.style.setProperty("--highlight-scale", (0.2 + (highlightIn * 0.8)).toFixed(4));
    hero.style.setProperty("--title-opacity", titleProgress.toFixed(4));
    hero.style.setProperty("--title-offset", `${((1 - titleProgress) * heroAnimation.titleRise).toFixed(2)}px`);
  };

  const requestUpdate = () => {
    if (!frameRequested) {
      frameRequested = true;
      window.requestAnimationFrame(updateHero);
    }
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  requestUpdate();
}
