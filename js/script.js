"use strict";
const themeButton = document.querySelector("#theme");
const filterButtons = document.querySelectorAll("[data-filter]");
const photos = document.querySelectorAll("[data-kind]");
const count = document.querySelector("#count");
const videos = document.querySelectorAll("video");

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeButton.textContent = dark ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-pressed", String(dark));
  try { localStorage.setItem("dark", String(dark)); } catch (e) {}
}

function filterPhotos(event) {
  const choice = event.currentTarget.dataset.filter;
  let shown = 0;
  photos.forEach((photo) => {
    photo.hidden = choice !== "all" && photo.dataset.kind !== choice;
    if (!photo.hidden) shown += 1;
  });
  filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === event.currentTarget)));
  count.textContent = `Showing ${shown} photos`;
}

try { setTheme(localStorage.getItem("dark") === "true"); } catch (e) {}
themeButton.addEventListener("click", () => setTheme(!document.body.classList.contains("dark")));
filterButtons.forEach((b) => b.addEventListener("click", filterPhotos));
videos.forEach((video) => video.addEventListener("play", () => {
  videos.forEach((other) => { if (other !== video) other.pause(); });
}));
