const panels = Array.from(document.querySelectorAll(".panel"));

const imgOverlay = document.getElementById("img-overlay");
const overlayImg = document.getElementById("overlay-img");
const imgBack    = document.getElementById("img-back");

const vidOverlay = document.getElementById("vid-overlay");
const overlayVid = document.getElementById("overlay-vid");
const vidBack    = document.getElementById("vid-back");

const webOverlay = document.getElementById("web-overlay");
const overlayWeb = document.getElementById("overlay-web");
const webBack    = document.getElementById("web-back");

let returnPanel = "home";

function setActivePanel(name) {
  panels.forEach((p) => p.classList.toggle("is-active", p.dataset.panel === name));
}

function openImage(src, back) {
  returnPanel = back;
  overlayImg.src = src;
  imgOverlay.classList.add("is-active");
}

function closeImage() {
  imgOverlay.classList.remove("is-active");
  overlayImg.src = "";
  setActivePanel(returnPanel);
}

function openVideo(src, back) {
  returnPanel = back;
  overlayVid.src = src;
  vidOverlay.classList.add("is-active");
  overlayVid.play();
}

function closeVideo() {
  overlayVid.pause();
  overlayVid.src = "";
  vidOverlay.classList.remove("is-active");
  setActivePanel(returnPanel);
}

function openWeb(src, back) {
  returnPanel = back;
  overlayWeb.src = src;
  webOverlay.classList.add("is-active");
}

function closeWeb() {
  overlayWeb.src = "";
  webOverlay.classList.remove("is-active");
  setActivePanel(returnPanel);
}

// Back buttons on overlays
imgBack.addEventListener("click", closeImage);
vidBack.addEventListener("click", closeVideo);
webBack.addEventListener("click", closeWeb);

// When video ends, return to brand panel
overlayVid.addEventListener("ended", closeVideo);

// All data-target buttons
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-target]");
  if (!btn) return;

  const target = btn.dataset.target;
  const src    = btn.dataset.src || "";
  const back   = btn.dataset.back || "home";

  if (target === "pdf-viewer") {
    openImage(src, back);
  } else if (target === "video-player") {
    openVideo(src, back);
  } else if (target === "web-viewer") {
    openWeb(src, back);
  } else {
    setActivePanel(target);
  }
});

setActivePanel("home");
