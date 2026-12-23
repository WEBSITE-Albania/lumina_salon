// Gives each button an immediate pressed state on touch, and clears it when
// the visitor comes back from Google, Instagram or TikTok.
(function () {
  "use strict";

  var buttons = document.querySelectorAll(".button");

  function release() {
    buttons.forEach(function (button) {
      button.classList.remove("is-pressed");
    });
  }

  buttons.forEach(function (button) {
    button.addEventListener("pointerdown", function () {
      button.classList.add("is-pressed");
    });
  });

  ["pointerup", "pointercancel", "pageshow"].forEach(function (name) {
    window.addEventListener(name, release);
  });
})();
