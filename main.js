/* =============================================================
   RAKHA — PORTFOLIO DESIGN GRAPHIC (LIQUID GLASS EDITION)
   js/main.js
   -------------------------------------------------------------
   Daftar isi:
   01. DATA 6 PROYEK  ← edit di sini untuk mengisi karya
   02. Helper & referensi elemen
   03. Pengaturan (simpan/muat dari localStorage)
   04. Sound Effect (Web Audio API, tanpa file MP3)
   05. Reduced Motion
   06. Smooth scroll
   07. Navbar: indikator geser & menu aktif otomatis
   08. Sistem modal (buka/tutup, fokus, Escape)
   09. Tombol START / OPTION / EXIT
   10. Toggle di modal OPTION
   11. Modal detail proyek (lightbox)
   12. Sinkronisasi kartu proyek dari data
   13. Efek suara pada elemen [data-sfx]
   14. Inisialisasi
   ============================================================= */

(() => {
  "use strict";

  /* =============================================================
     01. DATA 6 PROYEK
     -------------------------------------------------------------
     CARA MENGISI:
     - Urutan array = data-project 1 s/d 6 di index.html.
     - title     : judul lengkap yang tampil di modal.
     - cardTitle : judul singkat di kartu galeri.
     - category  : kategori (tampil di kartu & modal).
     - year      : tahun pembuatan.
     - software  : daftar software → tampil sebagai tag kaca.
     - image     : path gambar asli, misal "assets/poster-01.jpg".
                   Biarkan "" (kosong) untuk memakai placeholder.
                   Jika diisi, gambar otomatis tampil di kartu DAN modal.
     - alt       : deskripsi gambar untuk aksesibilitas.
     - desc      : catatan konsep, tujuan visual, dan proses.
     ============================================================= */
  const PROJECTS = [
    {
      title: "Judul Karya 01 – Event / Poster Design",
      cardTitle: "Judul Karya 01",
      category: "Event / Poster Design",
      year: "2025 / 2026",
      software: ["CorelDRAW", "Photoshop"],
      image: "", // contoh: "assets/poster-01.jpg"
      alt: "Poster event karya 01",
      desc: "Tulis konsep desain di sini: tujuan acara, target audiens, alasan pemilihan warna dan tipografi, serta proses dari sketsa hingga file final."
    },
    {
      title: "Judul Karya 02 – Social Media Design",
      cardTitle: "Judul Karya 02",
      category: "Social Media Design",
      year: "2025 / 2026",
      software: ["Canva", "PixelLab"],
      image: "", // contoh: "assets/poster-02.jpg"
      alt: "Desain feed media sosial karya 02",
      desc: "Jelaskan kebutuhan klien atau brand, format konten (feed/story), pesan utama yang ingin disampaikan, dan hasil yang dicapai."
    },
    {
      title: "Judul Karya 03 – Poster Design",
      cardTitle: "Judul Karya 03",
      category: "Poster Design",
      year: "2025 / 2026",
      software: ["CorelDRAW"],
      image: "", // contoh: "assets/poster-03.jpg"
      alt: "Poster karya 03",
      desc: "Ceritakan ide visual utama, komposisi layout, hierarki informasi, dan detail teknis seperti ukuran cetak atau resolusi."
    },
    {
      title: "Judul Karya 04 – Branding / Feed Design",
      cardTitle: "Judul Karya 04",
      category: "Branding / Feed Design",
      year: "2025 / 2026",
      software: ["Photoshop", "Canva"],
      image: "", // contoh: "assets/poster-04.jpg"
      alt: "Desain branding karya 04",
      desc: "Uraikan identitas visual yang dibangun: palet warna, logo atau elemen grafis, dan bagaimana konsistensi dijaga di setiap konten."
    },
    {
      title: "Judul Karya 05 – Motion / Reels Cover",
      cardTitle: "Judul Karya 05",
      category: "Motion / Reels Cover",
      year: "2025 / 2026",
      software: ["CapCut", "Alight Motion"],
      image: "", // contoh: "assets/poster-05.jpg"
      alt: "Cover reels karya 05",
      desc: "Jelaskan alur animasi, ritme editing, efek visual yang dipakai, dan bagaimana cover dibuat agar menarik di feed."
    },
    {
      title: "Judul Karya 06 – Print / Banner Design",
      cardTitle: "Judul Karya 06",
      category: "Print / Banner Design",
      year: "2025 / 2026",
      software: ["CorelDRAW", "Photoshop"],
      image: "", // contoh: "assets/poster-06.jpg"
      alt: "Banner cetak karya 06",
      desc: "Tuliskan kebutuhan media cetak: ukuran, bahan, keterbacaan dari jarak jauh, dan penyesuaian warna untuk hasil cetak."
    }
  ];


  /* =============================================================
     02. HELPER & REFERENSI ELEMEN
     ============================================================= */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const body = document.body;

  const el = {
    navPill: $(".nav-pill"),
    navLinks: $$(".nav-link[data-target]"),
    navIndicator: $("#navIndicator"),
    sections: $$("[data-section]"),

    btnStart: $("#btnStart"),
    btnOption: $("#btnOption"),
    btnExit: $("#btnExit"),

    optionModal: $("#optionModal"),
    exitModal: $("#exitModal"),
    projectModal: $("#projectModal"),

    toggleSound: $("#toggleSound"),
    toggleMotion: $("#toggleMotion"),

    exitToContact: $("#exitToContact"),
    exitToHome: $("#exitToHome"),

    projectCards: $$(".project-card[data-project]"),
    projectDetail: $(".project-detail"),
    modalImage: $("#modalImage"),
    modalPlaceholder: $("#modalPlaceholder"),
    modalPlaceholderNum: $("#modalPlaceholderNum"),
    modalTitle: $("#modalTitle"),
    modalYear: $("#modalYear"),
    modalCategory: $("#modalCategory"),
    modalSoftware: $("#modalSoftware"),
    modalDesc: $("#modalDesc"),
    modalPrev: $("#modalPrev"),
    modalNext: $("#modalNext"),
    modalCounter: $("#modalCounter"),

    footerYear: $("#footerYear")
  };

  const pad2 = (n) => String(n).padStart(2, "0");


  /* =============================================================
     03. PENGATURAN (localStorage)
     Pengaturan Sound & Reduced Motion diingat di browser pengunjung.
     ============================================================= */
  const STORAGE_KEY = "rakha-portfolio-settings";
  const systemPrefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const settings = {
    sound: true,
    reducedMotion: systemPrefersReducedMotion
  };

  function loadSettings() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (saved && typeof saved === "object") {
        if (typeof saved.sound === "boolean") settings.sound = saved.sound;
        if (typeof saved.reducedMotion === "boolean") settings.reducedMotion = saved.reducedMotion;
      }
    } catch (err) {
      /* Storage tidak tersedia: pakai nilai bawaan */
    }
  }

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch (err) {
      /* Abaikan jika storage diblokir */
    }
  }


  /* =============================================================
     04. SOUND EFFECT — WEB AUDIO API
     Suara dibuat secara sintetis (oscillator), jadi tidak perlu
     file audio eksternal. AudioContext baru dibuat setelah ada
     interaksi pertama pengguna (aturan autoplay browser).
     ============================================================= */
  const Sound = (() => {
    let ctx = null;
    let master = null;
    let lastHover = 0;

    function ensureContext() {
      if (!settings.sound) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;

      if (!ctx) {
        ctx = new AudioCtx();
        master = ctx.createGain();
        master.gain.value = 0.18; // volume keseluruhan
        master.connect(ctx.destination);
      }
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }

    /* Satu nada pendek dengan envelope halus */
    function tone({ freq = 600, endFreq = freq, type = "sine", duration = 0.12, volume = 1, delay = 0 }) {
      const ac = ensureContext();
      if (!ac) return;

      const t0 = ac.currentTime + delay;
      const osc = ac.createOscillator();
      const gain = ac.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      osc.frequency.exponentialRampToValueAtTime(Math.max(endFreq, 1), t0 + duration);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

      osc.connect(gain);
      gain.connect(master);
      osc.start(t0);
      osc.stop(t0 + duration + 0.02);
    }

    return {
      /* Klik: dua nada naik singkat, terasa seperti tombol game */
      click() {
        tone({ freq: 520, endFreq: 780, type: "triangle", duration: 0.09, volume: 0.9 });
        tone({ freq: 1040, endFreq: 1240, type: "sine", duration: 0.07, volume: 0.35, delay: 0.03 });
      },
      /* Hover: denting kaca yang sangat halus (dibatasi agar tidak berisik) */
      hover() {
        const now = performance.now();
        if (now - lastHover < 70) return;
        lastHover = now;
        tone({ freq: 1500, endFreq: 1800, type: "sine", duration: 0.05, volume: 0.18 });
      },
      /* Buka modal: sapuan naik */
      open() {
        tone({ freq: 380, endFreq: 760, type: "sine", duration: 0.18, volume: 0.6 });
        tone({ freq: 760, endFreq: 1140, type: "triangle", duration: 0.14, volume: 0.25, delay: 0.06 });
      },
      /* Tutup modal: sapuan turun */
      close() {
        tone({ freq: 700, endFreq: 340, type: "sine", duration: 0.16, volume: 0.5 });
      },
      /* Toggle: nada ON lebih tinggi daripada OFF */
      toggle(on) {
        tone({ freq: on ? 660 : 440, endFreq: on ? 990 : 330, type: "triangle", duration: 0.1, volume: 0.7 });
      },
      /* Dipanggil saat sound baru dinyalakan agar context langsung siap */
      unlock() {
        ensureContext();
      }
    };
  })();


  /* =============================================================
     05. REDUCED MOTION
     ============================================================= */
  function applyReducedMotion() {
    body.classList.toggle("reduce-motion", settings.reducedMotion);
  }

  function scrollBehavior() {
    return settings.reducedMotion ? "auto" : "smooth";
  }


  /* =============================================================
     06. SMOOTH SCROLL
     ============================================================= */
  function scrollToId(id) {
    const target = document.getElementById(id);
    if (!target) return;
    target.scrollIntoView({ behavior: scrollBehavior(), block: "start" });

    // Perbarui hash tanpa membuat lompatan scroll tambahan
    if (history.replaceState) history.replaceState(null, "", `#${id}`);
  }


  /* =============================================================
     07. NAVBAR — INDIKATOR GESER & MENU AKTIF OTOMATIS
     ============================================================= */
  let activeSection = "home";
  let isProgrammaticScroll = false;
  let programmaticTimer = null;

  function moveIndicator(link) {
    if (!link || !el.navIndicator || !el.navPill) return;
    const pillRect = el.navPill.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    const x = linkRect.left - pillRect.left - el.navPill.clientLeft;

    el.navIndicator.style.setProperty("--indicator-x", `${x}px`);
    el.navIndicator.style.setProperty("--indicator-w", `${linkRect.width}px`);
  }

  function setActiveNav(id) {
    activeSection = id;
    el.navLinks.forEach((link) => {
      const isActive = link.dataset.target === id;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
        moveIndicator(link);
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function initNav() {
    el.navLinks.forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const id = link.dataset.target;

        // Tandai aktif segera, lalu abaikan observer selama scroll berjalan
        setActiveNav(id);
        isProgrammaticScroll = true;
        clearTimeout(programmaticTimer);
        programmaticTimer = setTimeout(() => (isProgrammaticScroll = false), 900);

        scrollToId(id);
      });
    });

    // Deteksi section yang sedang terlihat saat halaman di-scroll
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          if (isProgrammaticScroll) return;
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActiveNav(entry.target.dataset.section);
          });
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
      );
      el.sections.forEach((section) => observer.observe(section));
    }

    // Posisi ulang indikator saat ukuran layar berubah
    let resizeRaf = null;
    window.addEventListener("resize", () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        moveIndicator(el.navLinks.find((l) => l.dataset.target === activeSection));
      });
    });

    // Section awal dari hash URL (misal: /#project)
    const hash = location.hash.replace("#", "");
    const initial = el.navLinks.some((l) => l.dataset.target === hash) ? hash : "home";
    setActiveNav(initial);

    // Ukur ulang setelah font termuat (lebar teks bisa berubah)
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => setActiveNav(activeSection));
    }
  }


  /* =============================================================
     08. SISTEM MODAL
     Alur: hapus [hidden] → frame berikutnya tambah .is-open.
     Tutup: hapus .is-open → setelah transisi pasang [hidden].
     ============================================================= */
  const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

  let openModalEl = null;
  let lastFocused = null;
  let closeTimer = null;

  function getFocusable(modal) {
    return $$(FOCUSABLE, modal).filter((node) => !node.hasAttribute("hidden") && node.offsetParent !== null);
  }

  function openModal(modal, { silent = false } = {}) {
    if (!modal) return;
    clearTimeout(closeTimer);

    if (openModalEl && openModalEl !== modal) {
      // Pindah dari modal lain: sembunyikan modal lama langsung,
      // tetapi simpan elemen fokus awal dari halaman
      openModalEl.classList.remove("is-open");
      openModalEl.hidden = true;
    } else if (!openModalEl) {
      lastFocused = document.activeElement;
    }
    openModalEl = modal;

    modal.hidden = false;
    body.classList.add("modal-open");

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        modal.classList.add("is-open");
        const focusables = getFocusable(modal);
        const first = focusables.find((n) => !n.classList.contains("modal__close")) || focusables[0];
        if (first) first.focus({ preventScroll: true });
      });
    });

    if (!silent) Sound.open();
  }

  function closeModal(modal = openModalEl, { silent = false, restoreFocus = true } = {}) {
    if (!modal) return;

    modal.classList.remove("is-open");
    if (!silent) Sound.close();

    const finish = () => {
      modal.hidden = true;
      if (openModalEl === modal) {
        openModalEl = null;
        body.classList.remove("modal-open");
        if (restoreFocus && lastFocused && typeof lastFocused.focus === "function") {
          lastFocused.focus({ preventScroll: true });
        }
        lastFocused = null;
      }
    };

    if (settings.reducedMotion) {
      finish();
    } else {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(finish, 420); // sedikit di atas --dur-slow (500ms ease-out terasa selesai ~400ms)
    }
  }

  function initModals() {
    // Semua elemen [data-close-modal] menutup modal induknya
    $$("[data-close-modal]").forEach((node) => {
      node.addEventListener("click", () => closeModal(node.closest(".modal")));
    });

    document.addEventListener("keydown", (e) => {
      if (!openModalEl) return;

      // Escape menutup modal
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal(openModalEl);
        return;
      }

      // Jebak fokus Tab di dalam modal
      if (e.key === "Tab") {
        const focusables = getFocusable(openModalEl);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }

      // Panah kiri/kanan untuk berpindah karya di modal proyek
      if (openModalEl === el.projectModal) {
        if (e.key === "ArrowRight") showProject(currentProject + 1, true);
        if (e.key === "ArrowLeft") showProject(currentProject - 1, true);
      }
    });
  }


  /* =============================================================
     09. TOMBOL START / OPTION / EXIT
     ============================================================= */
  function initGameMenu() {
    el.btnStart?.addEventListener("click", () => {
      setActiveNav("profil");
      isProgrammaticScroll = true;
      clearTimeout(programmaticTimer);
      programmaticTimer = setTimeout(() => (isProgrammaticScroll = false), 900);
      scrollToId("profil");
    });

    el.btnOption?.addEventListener("click", () => openModal(el.optionModal));
    el.btnExit?.addEventListener("click", () => openModal(el.exitModal));

    // Pintasan di modal EXIT
    el.exitToContact?.addEventListener("click", () => {
      closeModal(el.exitModal, { restoreFocus: false });
      setTimeout(() => {
        setActiveNav("profil");
        scrollToId("contact");
      }, settings.reducedMotion ? 0 : 200);
    });

    el.exitToHome?.addEventListener("click", () => {
      closeModal(el.exitModal, { restoreFocus: false });
      setTimeout(() => {
        setActiveNav("home");
        scrollToId("home");
      }, settings.reducedMotion ? 0 : 200);
    });
  }


  /* =============================================================
     10. TOGGLE DI MODAL OPTION
     ============================================================= */
  function renderToggle(toggle, on) {
    if (!toggle) return;
    toggle.setAttribute("aria-checked", String(on));
    const state = $(".toggle__state", toggle);
    if (state) state.textContent = on ? state.dataset.on || "ON" : state.dataset.off || "OFF";
  }

  function initToggles() {
    renderToggle(el.toggleSound, settings.sound);
    renderToggle(el.toggleMotion, settings.reducedMotion);

    el.toggleSound?.addEventListener("click", () => {
      settings.sound = !settings.sound;
      renderToggle(el.toggleSound, settings.sound);
      saveSettings();
      if (settings.sound) {
        Sound.unlock();
        Sound.toggle(true);
      }
    });

    el.toggleMotion?.addEventListener("click", () => {
      settings.reducedMotion = !settings.reducedMotion;
      renderToggle(el.toggleMotion, settings.reducedMotion);
      applyReducedMotion();
      saveSettings();
      Sound.toggle(settings.reducedMotion);
    });
  }


  /* =============================================================
     11. MODAL DETAIL PROYEK (LIGHTBOX)
     ============================================================= */
  let currentProject = 0;

  function fillProject(index) {
    const p = PROJECTS[index];
    if (!p) return;
    const num = index + 1;

    // Gambar: pakai file asli jika ada, jika tidak tampilkan placeholder
    const placeholderClass = `poster-placeholder--${num}`;
    el.modalPlaceholder.className = `poster-placeholder poster-placeholder--large ${placeholderClass}`;
    el.modalPlaceholderNum.textContent = pad2(num);

    if (p.image) {
      el.modalImage.onerror = () => {
        // File tidak ditemukan → kembali ke placeholder
        el.modalImage.hidden = true;
        el.modalPlaceholder.hidden = false;
      };
      el.modalImage.src = p.image;
      el.modalImage.alt = p.alt || p.title;
      el.modalImage.hidden = false;
      el.modalPlaceholder.hidden = true;
    } else {
      el.modalImage.removeAttribute("src");
      el.modalImage.alt = "";
      el.modalImage.hidden = true;
      el.modalPlaceholder.hidden = false;
    }

    // Teks
    el.modalTitle.textContent = p.title;
    el.modalYear.textContent = p.year;
    el.modalCategory.textContent = p.category;
    el.modalDesc.textContent = p.desc;

    // Tag software
    el.modalSoftware.innerHTML = "";
    (p.software || []).forEach((name) => {
      const li = document.createElement("li");
      li.className = "tag glass";
      li.textContent = name;
      el.modalSoftware.appendChild(li);
    });

    // Navigasi
    el.modalCounter.textContent = `${num} / ${PROJECTS.length}`;
  }

  function showProject(index, animate = false) {
    const total = PROJECTS.length;
    const next = ((index % total) + total) % total; // berputar 1 → 6 → 1
    currentProject = next;

    if (!animate || settings.reducedMotion || !el.projectDetail) {
      fillProject(next);
      return;
    }

    Sound.click();
    el.projectDetail.classList.add("is-switching");
    setTimeout(() => {
      fillProject(next);
      el.projectDetail.classList.remove("is-switching");
    }, 200);
  }

  function initProjects() {
    el.projectCards.forEach((card) => {
      card.addEventListener("click", () => {
        const index = Number(card.dataset.project) - 1;
        showProject(index);
        openModal(el.projectModal);
      });
    });

    el.modalPrev?.addEventListener("click", () => showProject(currentProject - 1, true));
    el.modalNext?.addEventListener("click", () => showProject(currentProject + 1, true));

    // Geser (swipe) kiri/kanan di layar sentuh untuk berpindah karya
    let touchStartX = 0;
    let touchStartY = 0;
    const media = $("#modalMedia");

    media?.addEventListener("touchstart", (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    media?.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        showProject(currentProject + (dx < 0 ? 1 : -1), true);
      }
    }, { passive: true });
  }


  /* =============================================================
     12. SINKRONISASI KARTU PROYEK DARI DATA
     Judul, kategori, dan gambar kartu galeri otomatis mengikuti
     array PROJECTS, jadi cukup edit data di bagian 01.
     ============================================================= */
  function syncProjectCards() {
    el.projectCards.forEach((card) => {
      const index = Number(card.dataset.project) - 1;
      const p = PROJECTS[index];
      if (!p) return;

      const title = $(".project-card__title", card);
      const category = $(".project-card__category", card);
      if (title) title.textContent = p.cardTitle || p.title;
      if (category) category.textContent = p.category;
      card.setAttribute("aria-label", `Lihat detail ${p.cardTitle || p.title}`);

      // Ganti placeholder dengan gambar asli jika path diisi
      if (p.image && !$(".project-card__img", card)) {
        const placeholder = $(".poster-placeholder", card);
        const img = new Image();
        img.className = "project-card__img";
        img.alt = p.alt || p.title;
        img.loading = "lazy";
        img.decoding = "async";
        img.onload = () => placeholder && placeholder.replaceWith(img);
        // Jika gagal dimuat, placeholder tetap tampil
        img.src = p.image;
      }
    });
  }


  /* =============================================================
     13. EFEK SUARA PADA ELEMEN [data-sfx]
     - data-sfx="click" → suara klik (dan denting halus saat hover)
     - data-sfx="hover" → denting halus saat hover saja
     Hover hanya diputar di perangkat dengan mouse.
     ============================================================= */
  function initSfx() {
    const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    $$("[data-sfx]").forEach((node) => {
      const type = node.dataset.sfx;

      if (type === "click") {
        node.addEventListener("click", () => {
          // Tombol yang membuka modal sudah memutar suara "open"
          if (node.getAttribute("aria-haspopup") === "dialog") return;
          // Tombol penutup modal sudah memutar suara "close"
          if (node.hasAttribute("data-close-modal")) return;
          // Tombol prev/next sudah memutar klik di showProject
          if (node === el.modalPrev || node === el.modalNext) return;
          Sound.click();
        });
      }

      if (canHover) {
        node.addEventListener("mouseenter", () => Sound.hover());
      }
    });

    // Toggle punya suaranya sendiri; aktifkan AudioContext di interaksi pertama
    const unlockOnce = () => {
      Sound.unlock();
      window.removeEventListener("pointerdown", unlockOnce);
      window.removeEventListener("keydown", unlockOnce);
    };
    window.addEventListener("pointerdown", unlockOnce, { once: true });
    window.addEventListener("keydown", unlockOnce, { once: true });
  }


  /* =============================================================
     14. INISIALISASI
     ============================================================= */
  function init() {
    loadSettings();
    applyReducedMotion();

    if (el.footerYear) el.footerYear.textContent = new Date().getFullYear();

    syncProjectCards();
    fillProject(0);

    initNav();
    initModals();
    initGameMenu();
    initToggles();
    initProjects();
    initSfx();

    // Jalankan animasi pembuka hero sekali, setelah frame pertama dirender
    requestAnimationFrame(() => {
      requestAnimationFrame(() => body.classList.remove("is-loading"));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
