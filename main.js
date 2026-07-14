let box = document.getElementsByTagName("iframe")[0];
let moving = false;
let transitionTime = 600;
box.style.transitionDuration = `${transitionTime}ms`;
document.addEventListener("keydown", function (ev) {
  if (ev.key === "ArrowLeft") {
    ev.preventDefault();
    if (moving) return;
    moving = true;
    box.classList.add("left");
    setTimeout(() => {
      box.classList.remove("left");
      box.style.visibility = "hidden";
      box.classList.add("right");
      setTimeout(() => {
        box.classList.remove("right");
        box.style.visibility = "visible";
        setTimeout(() => {
          moving = false;
        }, transitionTime);
      }, transitionTime);
    }, transitionTime);
    console.log("activated.");
  }
  else if (ev.key === "ArrowRight") {
    ev.preventDefault();
    if (moving) return;
    moving = true;
    box.classList.add("right");
    setTimeout(() => {
      box.classList.remove("right");
      box.style.visibility = "hidden";
      box.classList.add("left");
      setTimeout(() => {
        box.classList.remove("left");
        box.style.visibility = "visible";
        setTimeout(() => {
          moving = false;
        }, transitionTime);
      }, transitionTime);
    }, transitionTime);
    console.log("activated..");
  }
});
