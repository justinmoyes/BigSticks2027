"use strict";

const trophyRotationVideo = document.querySelector("#trophy-rotation-video");
const trophyRotationSlider = document.querySelector("#trophy-rotation-slider");
const trophyRotationValue = document.querySelector("#trophy-rotation-value");

if (trophyRotationVideo && trophyRotationSlider && trophyRotationValue) {
  const frameRate = 24;
  const finalFrame = Number(trophyRotationSlider.max);
  const videoSource = new URL(trophyRotationVideo.getAttribute("src"), document.baseURI).href;
  let blobUrl = "";

  const updateRotationValue = () => {
    const frame = Number(trophyRotationSlider.value);
    const degrees = Math.round((frame / finalFrame) * 360);
    const rotationText = `Frame ${frame} of ${finalFrame}, ${degrees} degrees`;
    trophyRotationValue.value = rotationText;
    trophyRotationValue.textContent = rotationText;
    trophyRotationSlider.setAttribute("aria-valuetext", rotationText);
  };

  const enableSliderWhenReady = () => {
    const hasSeekableRange = trophyRotationVideo.seekable.length > 0
      && trophyRotationVideo.seekable.end(0) > trophyRotationVideo.seekable.start(0);
    const isBlobSource = trophyRotationVideo.currentSrc.startsWith("blob:");

    if (isBlobSource && hasSeekableRange && trophyRotationVideo.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
      trophyRotationSlider.disabled = false;
    }
  };

  const selectFrame = () => {
    trophyRotationVideo.pause();
    trophyRotationVideo.currentTime = Number(trophyRotationSlider.value) / frameRate;
    updateRotationValue();
  };

  trophyRotationSlider.addEventListener("input", selectFrame);
  ["loadedmetadata", "loadeddata", "canplay", "progress"].forEach((eventName) => {
    trophyRotationVideo.addEventListener(eventName, enableSliderWhenReady);
  });
  trophyRotationVideo.addEventListener("error", () => {
    if (!blobUrl) return;

    trophyRotationSlider.disabled = true;
    trophyRotationValue.value = "Trophy rotation is unavailable";
    trophyRotationValue.textContent = trophyRotationValue.value;
  });

  const loadBlobVideo = async () => {
    try {
      const response = await window.fetch(videoSource);
      if (!response.ok) throw new Error(`Fetch failed with ${response.status}`);

      const blob = await response.blob();
      blobUrl = URL.createObjectURL(blob);
      trophyRotationVideo.pause();
      trophyRotationVideo.src = blobUrl;
      trophyRotationVideo.load();
    } catch {
      trophyRotationSlider.disabled = true;
      trophyRotationValue.value = "Trophy rotation is unavailable";
      trophyRotationValue.textContent = trophyRotationValue.value;
    }
  };

  updateRotationValue();
  loadBlobVideo();
}
