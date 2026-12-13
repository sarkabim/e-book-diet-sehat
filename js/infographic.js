/* ==========================================================================
   Atlas Sehat — Interaksi Infografik (Buka/Tutup Catatan Konteks)
   Mengikuti PRD F-05 & DESAIN.md Bagian 7.4
   ========================================================================== */

(function () {
  "use strict";

  function initInfographics() {
    var toggles = document.querySelectorAll("[data-infographic-toggle]");
    if (!toggles.length) {
      return;
    }

    for (var i = 0; i < toggles.length; i++) {
      toggles[i].addEventListener("click", function () {
        var targetId = this.getAttribute("aria-controls");
        var panel = document.getElementById(targetId);
        if (!panel) {
          return;
        }
        var isExpanded = this.getAttribute("aria-expanded") === "true";
        var nextState = !isExpanded;
        this.setAttribute("aria-expanded", String(nextState));
        panel.hidden = !nextState;
        this.textContent = nextState ? "Tutup catatan & konteks" : "Lihat catatan & konteks";
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initInfographics);
  } else {
    initInfographics();
  }
})();
