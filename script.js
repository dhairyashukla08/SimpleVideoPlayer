const player = document.querySelector(".player");
const video = player.querySelector(".player__video");
const toggle = player.querySelector(".toggle");
const skipButtons = player.querySelectorAll("[data-skip]");
const volumeRange = player.querySelector('input[name="volume"]');
const progressBar = player.querySelector(".progress");
const progressFilled = player.querySelector(".progress__filled");
const speedButtons = player.querySelectorAll(".speed-button");

function togglePlay() {
  const method = video.paused ? "play" : "pause";
  video[method]();
}

function updateButton() {
  const icon = video.paused ? "►" : "❚ ❚";
  toggle.textContent = icon;
}

function skip() {
  const skipTime = parseFloat(this.dataset.skip);
  video.currentTime += skipTime;
}

function handleVolumeUpdate() {
  video.volume = this.value;
}

function setSpeed() {
  const speed = parseFloat(this.dataset.speed);

  video.playbackRate = speed;

  speedButtons.forEach((button) => button.classList.remove("active"));
  this.classList.add("active");
}

function handleProgress() {
  const percent = (video.currentTime / video.duration) * 100;
  progressFilled.style.width = `${percent}%`;
}

function scrub(e) {
  const scrubTime = (e.offsetX / progressBar.offsetWidth) * video.duration;
  video.currentTime = scrubTime;
}

video.addEventListener("click", togglePlay);
toggle.addEventListener("click", togglePlay);
video.addEventListener("play", updateButton);
video.addEventListener("pause", updateButton);

video.addEventListener("timeupdate", handleProgress);

skipButtons.forEach((button) => button.addEventListener("click", skip));

if (volumeRange) {
  volumeRange.addEventListener("change", handleVolumeUpdate);
  volumeRange.addEventListener("mousemove", handleVolumeUpdate);
}

// NEW: Speed Buttons Logic
speedButtons.forEach((button) => button.addEventListener("click", setSpeed));
document
  .querySelector('.speed-button[data-speed="1.0"]')
  .classList.add("active");

let isDragging = false;
progressBar.addEventListener("click", scrub);

progressBar.addEventListener("mousedown", () => (isDragging = true));
document.addEventListener("mouseup", () => (isDragging = false));
progressBar.addEventListener("mousemove", (e) => {
  if (isDragging) {
    scrub(e);
  }
});
