const themeButton = document.querySelector("#theme");
function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeButton.setAttribute("aria-pressed", String(dark));
  themeButton.textContent = dark ? "Light mode" : "Dark mode";
}
let saved = false;
try { saved = localStorage.getItem("theme") === "dark"; } catch (e) { saved = false; }
applyTheme(saved);
themeButton.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  applyTheme(dark);
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) { /* storage unavailable */ }
});

const filterButtons = document.querySelectorAll("[data-filter]");
const photos = document.querySelectorAll("[data-kind]");
const count = document.querySelector("#count");
function filterPhotos(event) {
  const choice = event.currentTarget.dataset.filter;
  let shown = 0;
  photos.forEach((photo) => {
    photo.hidden = choice !== "all" && photo.dataset.kind !== choice;
    if (!photo.hidden) shown += 1;
  });
  filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === choice)));
  count.textContent = `Showing ${shown} ${shown === 1 ? "photo" : "photos"}.`;
}
filterButtons.forEach((b) => b.addEventListener("click", filterPhotos));

const videos = document.querySelectorAll("video");
const status = document.querySelector("#status");
videos.forEach((video) => video.addEventListener("play", () => {
  videos.forEach((other) => { if (other !== video) other.pause(); });
  status.textContent = `Now playing: ${video.parentElement.querySelector("figcaption").textContent}`;
}));
