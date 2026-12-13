/* ==========================================================================
   Atlas Sehat — Penyimpanan & Indikator Progres Membaca (localStorage)
   Mengikuti PRD F-04 & DESAIN.md Bagian 7.5
   ========================================================================== */

(function (global) {
  "use strict";

  var STORAGE_KEY = "atlasSehat_completedChapters";

  function getTotalChapters() {
    if (global.ATLAS_DATA && typeof global.ATLAS_DATA.totalChapters === "number") {
      return global.ATLAS_DATA.totalChapters;
    }
    return 11;
  }

  function getValidChapterIds() {
    if (!global.ATLAS_DATA || !Array.isArray(global.ATLAS_DATA.chapters)) {
      return [];
    }
    return global.ATLAS_DATA.chapters.map(function (ch) {
      return ch.id;
    });
  }

  function isStorageAvailable() {
    try {
      var testKey = "__atlas_test__";
      global.localStorage.setItem(testKey, "1");
      global.localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  }

  function loadCompleted() {
    if (!isStorageAvailable()) {
      return [];
    }
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [];
      }
      var validIds = getValidChapterIds();
      return parsed.filter(function (id) {
        return validIds.indexOf(id) !== -1;
      });
    } catch (e) {
      return [];
    }
  }

  function saveCompleted(list) {
    if (!isStorageAvailable()) {
      return false;
    }
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      return false;
    }
  }

  function toggleChapter(chapterId) {
    var completed = loadCompleted();
    var idx = completed.indexOf(chapterId);
    if (idx === -1) {
      completed.push(chapterId);
    } else {
      completed.splice(idx, 1);
    }
    saveCompleted(completed);
    return completed;
  }

  function resetProgress() {
    saveCompleted([]);
    return [];
  }

  function getProgressStats(completedList) {
    var list = Array.isArray(completedList) ? completedList : loadCompleted();
    var total = getTotalChapters();
    var count = list.length;
    var percent = total > 0 ? Math.round((count / total) * 100) : 0;
    return {
      completed: list,
      count: count,
      total: total,
      percent: percent
    };
  }

  function updateUI() {
    var stats = getProgressStats();

    // Perbarui banner/progress bar di halaman mana pun yang memiliki atribut ini
    var countEls = document.querySelectorAll("[data-progress-count]");
    for (var i = 0; i < countEls.length; i++) {
      countEls[i].textContent = stats.count + " / " + stats.total + " bab selesai";
    }

    var percentEls = document.querySelectorAll("[data-progress-percent]");
    for (var j = 0; j < percentEls.length; j++) {
      percentEls[j].textContent = stats.percent + "%";
    }

    var fillEls = document.querySelectorAll("[data-progress-fill]");
    for (var k = 0; k < fillEls.length; k++) {
      fillEls[k].style.width = stats.percent + "%";
    }

    var barEls = document.querySelectorAll("[data-progress-bar]");
    for (var m = 0; m < barEls.length; m++) {
      barEls[m].setAttribute("aria-valuenow", String(stats.percent));
    }

    // Perbarui tombol "Tandai bab selesai" di Ruang Baca
    var buttons = document.querySelectorAll("[data-complete-chapter]");
    for (var b = 0; b < buttons.length; b++) {
      var btn = buttons[b];
      var chapterId = btn.getAttribute("data-complete-chapter");
      var isDone = stats.completed.indexOf(chapterId) !== -1;
      btn.setAttribute("aria-pressed", String(isDone));
      btn.textContent = isDone ? "✓ Bab selesai (klik untuk batalkan)" : "Tandai bab selesai";
    }

    // Perbarui daftar status bab di halaman Progres
    var statusItems = document.querySelectorAll("[data-chapter-status]");
    for (var s = 0; s < statusItems.length; s++) {
      var item = statusItems[s];
      var chId = item.getAttribute("data-chapter-status");
      var done = stats.completed.indexOf(chId) !== -1;
      item.classList.toggle("status-badge--done", done);
      item.textContent = done ? "✓ Selesai" : "Belum dibaca";
    }

    // Tampilkan catatan jika localStorage tidak tersedia
    var storageWarning = document.querySelector("[data-storage-warning]");
    if (storageWarning) {
      storageWarning.hidden = isStorageAvailable();
    }
  }

  function initReadingProgress() {
    // Pastikan panel TOC terbuka secara default di desktop (>= 1024px)
    var tocPanel = document.getElementById("daftar-isi-panel");
    if (tocPanel && global.innerWidth >= 1024) {
      tocPanel.setAttribute("open", "");
    }

    // Tutup panel TOC di mobile setelah memilih tautan
    if (tocPanel) {
      var tocLinks = tocPanel.querySelectorAll("a");
      for (var t = 0; t < tocLinks.length; t++) {
        tocLinks[t].addEventListener("click", function () {
          if (global.innerWidth < 1024) {
            tocPanel.removeAttribute("open");
          }
        });
      }
    }

    // Event listener tombol "Tandai bab selesai"
    document.addEventListener("click", function (event) {
      var btn = event.target.closest("[data-complete-chapter]");
      if (btn) {
        var chapterId = btn.getAttribute("data-complete-chapter");
        toggleChapter(chapterId);
        updateUI();
      }
    });

    // Event listener tombol "Atur ulang progres" di halaman Progres
    var resetBtn = document.querySelector("[data-reset-progress]");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        var confirmed = global.confirm(
          "Apakah Anda yakin ingin mengatur ulang seluruh progres membaca? Tindakan ini akan menghapus tanda selesai pada semua bab di browser ini."
        );
        if (confirmed) {
          resetProgress();
          updateUI();
        }
      });
    }

    updateUI();
  }

  global.ATLAS_PROGRESS = {
    loadCompleted: loadCompleted,
    toggleChapter: toggleChapter,
    resetProgress: resetProgress,
    getProgressStats: getProgressStats,
    updateUI: updateUI
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initReadingProgress);
  } else {
    initReadingProgress();
  }
})(window);
