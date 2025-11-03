function randomImage() {
  let images = document.querySelectorAll(".images img");

  images.forEach((e) => {
    e.classList.remove("on");
  });

  images[Math.floor(Math.random() * images.length)].classList.add("on");
}
window.onload = function () {
  this.setInterval(randomImage, 1000);
};
