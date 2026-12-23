// A soft light opens from the exact point where a button is touched.
(function () {
  "use strict";

  document.querySelectorAll(".action").forEach(function (action) {
    action.addEventListener("pointerdown", function (event) {
      var box = action.getBoundingClientRect();
      action.style.setProperty("--x", event.clientX - box.left + "px");
      action.style.setProperty("--y", event.clientY - box.top + "px");
      action.classList.remove("is-lit");
      void action.offsetWidth; // restart the animation
      action.classList.add("is-lit");
    });
  });
})();
