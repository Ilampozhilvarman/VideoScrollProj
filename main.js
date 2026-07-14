let box = document.getElementsByTagName("iframe")[0];
document.addEventListener("keydown", function (ev) {
  if (ev.key === "ArrowLeft") {
    box.classList.add(".left");
    console.log("activated.");
  }
  else if (ev.key === "ArrowRight") {
    box.classList.add(".right");
    console.log("activated..");
  }
});
