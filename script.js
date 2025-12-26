const player = document.getElementById("videoPlayer");

function playVideo(file) {
  player.src = file;
  player.play();
}
