(() => {
  "use strict";

  // ==================== DATA CATALOGS ====================
  const SHOP_ITEMS = [
    { name: "Boneka Atra", img: "assets/shop/Boneka.jpe" },
    { name: "Gantungan Kunci Atra", img: "assets/shop/Ganci.jpe" },
    { name: "Gelas Mug Atra", img: "assets/shop/gelas.jpe" },
    { name: "Kaos Atra", img: "assets/shop/Kaos.jpe" },
    { name: "Kotak Pensil Atra", img: "assets/shop/Kotak pensil.jpe" },
    { name: "Tumbler Atra", img: "assets/shop/Tumbler.jpe" },
  ];

  const ART_ITEMS = [
    {
      title: "Mozaik Matahari & Bulan",
      desc: "Ilustrasi stained-glass simbol keseimbangan siang dan malam.",
      img: "assets/art/atra-stained-glass.jpg",
      category: "illustration",
    },
    {
      title: "Stiker Ekspresi Atra",
      desc: "Pose ceria khas Atra dengan tanda peace dan senyum hangat.",
      img: "stiker_01_HD.png",
      category: "illustration",
    },
    {
      title: "Lembar Pose Close-up",
      desc: "Studi ekspresi wajah dan gerakan tangan Atra.",
      img: "karakter_gadis_pose_closeup.jpg",
      category: "sheet",
    },
    {
      title: "30 Variasi Ekspresi Atra",
      desc: "Referensi lengkap emosi Atra untuk komik dan animasi AI.",
      img: "karakter_gadis_pose_ekspresi.jpg",
      category: "sheet",
    },
    {
      title: "25 Pose Tubuh Penuh",
      desc: "Referensi gerak tubuh dan outfit baju kodok hijau Atra.",
      img: "karakter_gadis_berbagai_pose.jpg",
      category: "sheet",
    },
    {
      title: "Konsep & Anggota Nuraga Mimpi",
      desc: "Latar konsep dunia nyata vs dunia mimpi serta tim kreator.",
      img: "ANGGOTA.jpg",
      category: "concept",
    },
  ];

  const KOMIK_PAGES_CH1 = [
    {
      title: "Halaman 1 — Desa Nuraga & Mimpi Pertama",
      img: "assets/komik/Mimpi Nuraga Sang Penjaga Mimpi-1.png",
    },
    {
      title: "Halaman 2 — Kehidupan Bersama Bibi Diana",
      img: "assets/komik/Atra_ Mimpi Menjadi Nyata-2.png",
    },
    {
      title: "Halaman 3 — Bayangan Masa Lalu",
      img: "assets/komik/Atra_ Mimpi yang Menjadi Nyata-3.png",
    },
    {
      title: "Halaman 4 — Misteri Desa & Malam yang Tenang",
      img: "assets/komik/Atra dan Misteri Desa Nuraga-4.png",
    },
    {
      title: "Halaman 5 — Sesuatu Mengawasi dari Kegelapan",
      img: "assets/komik/Atra_ Mimpi di Desa Nuraga-5.png",
    },
  ];

  const KOMIK_PAGES_KUE = [
    {
      title: "Halaman 1 — Hari Ini Kita Bikin Kue, Bibi!",
      img: "assets/komik2/kue-berantakan-1.jpg",
    },
    {
      title: "Halaman 2 — Kue Paling Indah di Desa Nuraga!",
      img: "assets/komik2/kue-berantakan-2.jpg",
    },
    {
      title: "Halaman 3 — WAAAH?! Semangat Berubah Jadi Kekacauan!",
      img: "assets/komik2/kue-berantakan-3.jpg",
    },
    {
      title: "Halaman 4 — Tidak Apa-Apa, Atra...",
      img: "assets/komik2/kue-berantakan-4.jpg",
    },
    {
      title: "Halaman 5 — Walau Berantakan, Tetap Istimewa",
      img: "assets/komik2/kue-berantakan-5.jpg",
    },
  ];

  const KOMIK_SHORT_STORY = {
    title: "Cerita 5 Panel — Atra & Nuraga Mimpi",
    img: "Atra dan Nuraga Mimpi.png",
  };

  const KOMIK_SERIES = {
    ch1: { pages: KOMIK_PAGES_CH1 },
    kue: { pages: KOMIK_PAGES_KUE },
    short: { pages: [KOMIK_SHORT_STORY] },
  };

  const ATRA_EXPRESSIONS = {
    idle: { src: "assets/atra/atra-idle.png", label: "Tenang & ramah" },
    wave: { src: "assets/atra/atra-wave.png", label: "Menyapa hangat" },
    think: { src: "assets/atra/atra-think.png", label: "Sedang berpikir" },
    idea: { src: "assets/atra/atra-idea.png", label: "Menemukan ide!" },
    surprised: { src: "assets/atra/atra-surprised.png", label: "Terkejut!" },
    happy: { src: "assets/atra/atra-happy.png", label: "Sangat senang!" },
    pout: { src: "assets/atra/atra-pout.png", label: "Sedikit cemberut" },
  };

  // ==================== ROUTING ====================
  const VALID_ROUTES = ["home", "atra", "shop", "art", "komik"];
  const navPills = document.querySelectorAll(".nav-pill");
  const pages = document.querySelectorAll(".page");

  function navigateTo(route, updateHash = true) {
    const target = VALID_ROUTES.includes(route) ? route : "home";

    pages.forEach((p) => {
      p.classList.toggle("is-active", p.id === `page-${target}`);
    });

    // Keep sidebar button active (Art/Komik belong under Home flow)
    const activeSidebar = ["home", "atra", "shop"].includes(target) ? target : "home";
    navPills.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.route === activeSidebar);
    });

    if (updateHash && window.location.hash !== `#${target}`) {
      history.pushState(null, "", `#${target}`);
    }

    if (target !== "atra") {
      stopSpeaking();
    } else if (!hasGreetedOnAtraPage && updateHash) {
      unlockAudio();
      hasGreetedOnAtraPage = true;
      setExpression("wave");
      setTimeout(() => {
        if (voiceEnabled && document.getElementById("page-atra").classList.contains("is-active")) {
          speakText(
            "Hai! Aku Atra. Senang bertemu denganmu! Kamu bisa mengobrol atau bertanya apa saja padaku.",
            "wave"
          );
        }
      }, 280);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("click", (e) => {
    const routeBtn = e.target.closest("[data-route]");
    if (routeBtn) {
      navigateTo(routeBtn.dataset.route);
    }
  });

  window.addEventListener("popstate", () => {
    const hashRoute = window.location.hash.replace("#", "").toLowerCase();
    navigateTo(hashRoute || "home", false);
  });

  // ==================== LIGHTBOX ====================
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");

  function openLightbox(src, title) {
    lightboxImg.src = src;
    lightboxImg.alt = title;
    lightboxTitle.textContent = title;
    lightbox.hidden = false;
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
  }

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-backdrop").addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });

  // ==================== SHOP RENDER (Image + Name ONLY) ====================
  function renderShop() {
    const grid = document.getElementById("shop-grid");
    grid.innerHTML = "";
    SHOP_ITEMS.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "shop-card";
      card.innerHTML = `
        <div class="shop-img-wrap">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
        </div>
        <h3 class="shop-name">${item.name}</h3>
      `;
      card.addEventListener("click", () => openLightbox(item.img, item.name));
      grid.appendChild(card);
    });
  }

  // ==================== ART GALLERY RENDER ====================
  let activeArtFilter = "all";

  function renderArt() {
    const grid = document.getElementById("art-grid");
    grid.innerHTML = "";
    const filtered =
      activeArtFilter === "all"
        ? ART_ITEMS
        : ART_ITEMS.filter((item) => item.category === activeArtFilter);

    filtered.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "art-card";
      card.innerHTML = `
        <div class="art-card-img">
          <img src="${item.img}" alt="${item.title}" loading="lazy" />
        </div>
        <div class="art-card-body">
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
      `;
      card.addEventListener("click", () => openLightbox(item.img, item.title));
      grid.appendChild(card);
    });
  }

  document.getElementById("art-filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-pill");
    if (!btn) return;
    activeArtFilter = btn.dataset.filter;
    document.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
    renderArt();
  });

  // ==================== KOMIK READER ====================
  let komikSeries = "ch1";
  let komikMode = "single";
  let komikIndex = 0;

  const komikViewer = document.getElementById("komik-viewer");
  const komikToolbar = document.getElementById("komik-toolbar");
  const komikPager = document.getElementById("komik-pager");
  const komikPrev = document.getElementById("komik-prev");
  const komikNext = document.getElementById("komik-next");
  const komikIndicator = document.getElementById("komik-page-indicator");

  function getActiveComicPages() {
    return (KOMIK_SERIES[komikSeries] || KOMIK_SERIES.ch1).pages;
  }

  function createComicFrame(page) {
    const frame = document.createElement("figure");
    frame.className = "komik-frame";
    frame.innerHTML = `
      <img src="${page.img}" alt="${page.title}" />
      <figcaption class="komik-caption">${page.title}</figcaption>
    `;
    frame.querySelector("img").addEventListener("click", () => openLightbox(page.img, page.title));
    return frame;
  }

  function renderKomik() {
    komikViewer.innerHTML = "";
    const pagesList = getActiveComicPages();

    if (pagesList.length <= 1) {
      komikToolbar.style.display = "none";
      komikViewer.appendChild(createComicFrame(pagesList[0]));
      return;
    }

    komikToolbar.style.display = "flex";
    if (komikIndex >= pagesList.length) {
      komikIndex = pagesList.length - 1;
    }

    if (komikMode === "single") {
      komikPager.style.display = "flex";
      const page = pagesList[komikIndex];
      komikViewer.appendChild(createComicFrame(page));
      komikIndicator.textContent = `Halaman ${komikIndex + 1} / ${pagesList.length}`;
      komikPrev.disabled = komikIndex === 0;
      komikNext.disabled = komikIndex === pagesList.length - 1;
    } else {
      komikPager.style.display = "none";
      pagesList.forEach((page) => komikViewer.appendChild(createComicFrame(page)));
    }
  }

  document.querySelectorAll(".komik-series-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      komikSeries = btn.dataset.komikSeries;
      komikIndex = 0;
      document.querySelectorAll(".komik-series-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderKomik();
    });
  });

  document.querySelectorAll(".komik-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      komikMode = tab.dataset.komikMode;
      document.querySelectorAll(".komik-tab").forEach((t) => t.classList.toggle("is-active", t === tab));
      renderKomik();
    });
  });

  komikPrev.addEventListener("click", () => {
    if (komikIndex > 0) {
      komikIndex--;
      renderKomik();
    }
  });

  komikNext.addEventListener("click", () => {
    const pagesList = getActiveComicPages();
    if (komikIndex < pagesList.length - 1) {
      komikIndex++;
      renderKomik();
    }
  });

  document.addEventListener("keydown", (e) => {
    const komikActive = document.getElementById("page-komik").classList.contains("is-active");
    const pagesList = getActiveComicPages();
    if (!komikActive || komikMode !== "single" || pagesList.length <= 1 || !lightbox.hidden) return;
    if (e.key === "ArrowLeft" && komikIndex > 0) {
      komikIndex--;
      renderKomik();
    } else if (e.key === "ArrowRight" && komikIndex < pagesList.length - 1) {
      komikIndex++;
      renderKomik();
    }
  });

  // Touch swipe navigation on Android/iPhone for comic pages
  let swipeStartX = 0;
  let swipeStartY = 0;
  komikViewer.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      swipeStartX = e.touches[0].clientX;
      swipeStartY = e.touches[0].clientY;
    },
    { passive: true }
  );
  komikViewer.addEventListener(
    "touchend",
    (e) => {
      const pagesList = getActiveComicPages();
      if (komikMode !== "single" || pagesList.length <= 1 || !lightbox.hidden || e.changedTouches.length !== 1) {
        return;
      }
      const dx = e.changedTouches[0].clientX - swipeStartX;
      const dy = e.changedTouches[0].clientY - swipeStartY;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0 && komikIndex < pagesList.length - 1) {
          komikIndex++;
          renderKomik();
        } else if (dx > 0 && komikIndex > 0) {
          komikIndex--;
          renderKomik();
        }
      }
    },
    { passive: true }
  );

  // ==================== ATRA AI CHARACTER, VOICE & CHAT ====================
  const atraRig = document.getElementById("atra-rig");
  const atraSprite = document.getElementById("atra-sprite");
  const expressionPill = document.getElementById("expression-pill");
  const atraStatusText = document.getElementById("atra-status-text");
  const voiceVisualizer = document.getElementById("voice-visualizer");
  const toggleVoiceBtn = document.getElementById("toggle-voice-btn");
  const voiceLabel = document.getElementById("voice-label");
  const chatMessages = document.getElementById("chat-messages");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const micBtnTop = document.getElementById("mic-btn-top");
  const micBtnChat = document.getElementById("mic-btn-chat");
  const characterArena = document.getElementById("character-arena");

  let voiceEnabled = true;
  let hasGreetedOnAtraPage = false;
  let currentMood = "wave";
  let isSpeaking = false;
  let talkTimer = null;
  let talkSwapInterval = null;
  let idleBehaviorInterval = null;
  let pokeCount = 0;
  let pokeResetTimer = null;

  function setRigState(stateName) {
    atraRig.classList.remove("state-idle", "state-talking", "state-thinking", "state-react");
    void atraRig.offsetWidth; // trigger animation restart when reacting
    atraRig.classList.add(`state-${stateName}`);
  }

  function setExpression(mood) {
    const info = ATRA_EXPRESSIONS[mood] || ATRA_EXPRESSIONS.idle;
    currentMood = mood;
    atraSprite.style.opacity = "0.86";
    setTimeout(() => {
      atraSprite.src = info.src;
      atraSprite.style.opacity = "1";
    }, 70);
    expressionPill.textContent = info.label;

    document.querySelectorAll(".mood-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.mood === mood);
    });
  }

  // ==================== CUTE NON-VERBAL ROBOT SOUND ENGINE ====================
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  let audioCtx = null;
  let activeAudioNodes = [];
  let robotLoopTimer = null;

  // Sweet kawaii pentatonic scale (C6, D6, E6, G6, A6, C7, D7)
  const CUTE_NOTES = [1046.5, 1174.66, 1318.51, 1567.98, 1760.0, 2093.0, 2349.32];
  const ROBOT_PROFILES = {
    wave: { notes: [783.99, 987.77, 1046.5, 1318.51, 1567.98], stepMs: 92, slide: 1.34, style: "chirp" },
    happy: { notes: [1046.5, 1174.66, 1318.51, 1567.98, 1760.0, 2093.0], stepMs: 78, slide: 1.42, style: "bubbly" },
    idea: { notes: [1046.5, 1318.51, 1567.98, 2093.0], stepMs: 88, slide: 1.55, style: "sparkle" },
    think: { notes: [698.46, 783.99, 880.0, 987.77], stepMs: 135, slide: 1.22, style: "curious" },
    surprised: { notes: [987.77, 1318.51, 1567.98, 1975.53], stepMs: 72, slide: 1.65, style: "boing" },
    pout: { notes: [783.99, 698.46, 659.25, 587.33], stepMs: 120, slide: 0.72, style: "mumble" },
    idle: { notes: [880.0, 1046.5, 1174.66, 1318.51], stepMs: 102, slide: 1.24, style: "chirp" },
  };

  function getAudioContext() {
    if (!AudioCtx) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtx();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  let audioUnlocked = false;

  function unlockAudio() {
    const ctx = getAudioContext();
    if (!ctx || audioUnlocked) return;
    try {
      const buf = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.connect(ctx.destination);
      src.start(0);
      audioUnlocked = true;
    } catch {
      // Will retry on next user interaction
    }
  }

  ["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
    window.addEventListener(evt, unlockAudio, { passive: true });
  });

  function stopRobotAudio() {
    clearTimeout(robotLoopTimer);
    activeAudioNodes.forEach((node) => {
      try {
        node.stop();
      } catch {
        // Ignore already stopped oscillators
      }
      try {
        node.disconnect();
      } catch {
        // Ignore disconnect error
      }
    });
    activeAudioNodes = [];
  }

  function playRobotBleep(freqStart, freqEnd, durationSec, style = "chirp", volume = 0.08) {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const mainOsc = ctx.createOscillator();
    const sparkleOsc = ctx.createOscillator();
    const wobbleLfo = ctx.createOscillator();
    const wobbleGain = ctx.createGain();
    const mainGain = ctx.createGain();
    const sparkleGain = ctx.createGain();

    // Pure sine + soft octave-up overtone creates an adorable toy/chibi-bot chime
    mainOsc.type = style === "mumble" ? "triangle" : "sine";
    mainOsc.frequency.setValueAtTime(Math.max(160, freqStart), now);

    if (style === "boing") {
      // Cartoon springy "bwee-yoo-ip!" bounce
      mainOsc.frequency.exponentialRampToValueAtTime(Math.min(2600, freqStart * 1.65), now + durationSec * 0.45);
      mainOsc.frequency.exponentialRampToValueAtTime(Math.max(240, freqEnd * 0.88), now + durationSec);
    } else if (style === "bubbly") {
      // Cute bubbly "pyu!" pop
      mainOsc.frequency.exponentialRampToValueAtTime(Math.min(2500, freqEnd), now + durationSec * 0.78);
    } else {
      mainOsc.frequency.exponentialRampToValueAtTime(Math.max(180, freqEnd), now + durationSec);
    }

    // Gentle cute wobble rather than harsh buzz
    wobbleLfo.type = "sine";
    wobbleLfo.frequency.setValueAtTime(style === "mumble" ? 16 : 22, now);
    wobbleGain.gain.setValueAtTime(style === "boing" ? 32 : 12, now);
    wobbleLfo.connect(wobbleGain);
    wobbleGain.connect(mainOsc.frequency);

    // Toy-bell harmonic shimmer
    sparkleOsc.type = "sine";
    sparkleOsc.frequency.setValueAtTime(Math.min(3400, freqStart * 2), now);
    sparkleOsc.frequency.exponentialRampToValueAtTime(Math.min(3600, Math.max(240, freqEnd * 2)), now + durationSec);

    mainGain.gain.setValueAtTime(0.0001, now);
    mainGain.gain.linearRampToValueAtTime(volume, now + 0.012);
    mainGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    sparkleGain.gain.setValueAtTime(0.0001, now);
    sparkleGain.gain.linearRampToValueAtTime(volume * 0.24, now + 0.01);
    sparkleGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.85);

    mainOsc.connect(mainGain);
    sparkleOsc.connect(sparkleGain);
    mainGain.connect(ctx.destination);
    sparkleGain.connect(ctx.destination);

    mainOsc.start(now);
    sparkleOsc.start(now);
    wobbleLfo.start(now);
    mainOsc.stop(now + durationSec + 0.02);
    sparkleOsc.stop(now + durationSec + 0.02);
    wobbleLfo.stop(now + durationSec + 0.02);

    activeAudioNodes.push(mainOsc, sparkleOsc, wobbleLfo);
    mainOsc.onended = () => {
      activeAudioNodes = activeAudioNodes.filter((n) => n !== mainOsc && n !== sparkleOsc && n !== wobbleLfo);
    };
  }

  function startSpeakingAnimation(primaryMood) {
    clearTimeout(talkTimer);
    clearInterval(talkSwapInterval);
    isSpeaking = true;
    setRigState("talking");
    voiceVisualizer.classList.add("is-speaking");
    atraStatusText.textContent = "Pi-po-pa! Atra merespons...";

    // Subtly animate expression transitions while responding
    const altMood = primaryMood === "idea" ? "happy" : primaryMood === "happy" ? "idle" : primaryMood;
    let toggle = false;
    talkSwapInterval = setInterval(() => {
      if (!isSpeaking) return;
      toggle = !toggle;
      setExpression(toggle ? primaryMood : altMood);
    }, 1500);
  }

  function stopSpeakingAnimation() {
    clearTimeout(talkTimer);
    clearInterval(talkSwapInterval);
    isSpeaking = false;
    voiceVisualizer.classList.remove("is-speaking");
    setRigState("idle");
    atraStatusText.textContent = "Siap menemani & merespons denganmu";
  }

  function stopSpeaking() {
    stopRobotAudio();
    stopSpeakingAnimation();
  }

  function speakText(text, mood = "idea") {
    stopSpeaking();
    setExpression(mood);
    startSpeakingAnimation(mood);

    const profile = ROBOT_PROFILES[mood] || ROBOT_PROFILES.idle;
    const syllableCount = Math.min(15, Math.max(6, Math.ceil(text.length / 13)));
    const totalMs = syllableCount * profile.stepMs + 260;

    if (voiceEnabled && AudioCtx) {
      let step = 0;
      const runStep = () => {
        if (!isSpeaking || step >= syllableCount) return;

        const charCode = text.charCodeAt((step * 5) % text.length) || 65;
        const note = profile.notes[charCode % profile.notes.length] || CUTE_NOTES[0];
        const isLast = step === syllableCount - 1;

        // Cute question-mark upward "pyuu?" or excited ending "pi-po!"
        let startFreq = note;
        let endFreq = note * (step % 3 === 2 ? 0.88 : profile.slide);
        let style = profile.style;

        if (isLast && text.includes("?")) {
          startFreq = note * 0.92;
          endFreq = note * 1.52;
          style = "curious";
        } else if (isLast && text.includes("!")) {
          startFreq = note * 1.05;
          endFreq = note * 1.6;
          style = "boing";
        }

        const durSec = Math.max(0.052, (profile.stepMs * 0.78) / 1000);

        if (step === 0 || charCode % 6 !== 0) {
          playRobotBleep(startFreq, endFreq, durSec, style, 0.085);

          // Occasional playful tiny double-chirp ("pi-pip!") for extra cuteness
          if ((mood === "happy" || mood === "wave" || mood === "idea") && step % 4 === 1) {
            setTimeout(() => {
              if (isSpeaking) {
                playRobotBleep(note * 1.25, note * 1.5, 0.052, "bubbly", 0.065);
              }
            }, Math.round(profile.stepMs * 0.45));
          }
        }

        step++;
        if (step < syllableCount) {
          robotLoopTimer = setTimeout(runStep, profile.stepMs);
        }
      };

      runStep();
    }

    talkTimer = setTimeout(stopSpeakingAnimation, totalMs);
  }

  toggleVoiceBtn.addEventListener("click", () => {
    voiceEnabled = !voiceEnabled;
    toggleVoiceBtn.classList.toggle("is-on", voiceEnabled);
    voiceLabel.textContent = voiceEnabled ? "Suara Robot" : "Suara Bisu";
    if (!voiceEnabled) {
      stopSpeaking();
    } else {
      playRobotBleep(987.77, 1567.98, 0.09, "bubbly", 0.08);
      setTimeout(() => playRobotBleep(1318.51, 1760.0, 0.08, "sparkle", 0.07), 85);
    }
  });

  // Gentle idle life loop so Atra feels alive even when waiting
  idleBehaviorInterval = setInterval(() => {
    const onAtra = document.getElementById("page-atra").classList.contains("is-active");
    if (!onAtra || isSpeaking || atraRig.classList.contains("state-thinking")) return;
    const idleMoods = ["idle", "wave", "idle", "think"];
    const next = idleMoods[Math.floor(Math.random() * idleMoods.length)];
    if (next !== currentMood) {
      setExpression(next);
    }
  }, 6500);

  // Mood reaction buttons
  document.querySelectorAll(".mood-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mood = btn.dataset.mood;
      const lines = {
        wave: "Halo! Senang sekali melihatmu di sini!",
        happy: "Yeay! Semangatku langsung naik kalau ngobrol denganmu!",
        idea: "Aha! Aku punya ide bagus untuk menjaga alam sekitar kita!",
        think: "Hmm... kira-kira apa rahasia di balik Nuraga Mimpi ya?",
        surprised: "Eh?! Wah, kamu bikin aku kaget saja!",
        pout: "Hmph! Jangan bikin aku cemberut dong~",
      };
      setRigState("react");
      appendBotMessage(lines[mood] || "Hai!", mood);
    });
  });

  // Direct click interaction on Atra character
  characterArena.addEventListener("click", () => {
    pokeCount++;
    clearTimeout(pokeResetTimer);
    pokeResetTimer = setTimeout(() => {
      pokeCount = 0;
    }, 6000);

    setRigState("react");

    if (pokeCount >= 4) {
      appendBotMessage("Hmph, jangan colek-colek terus dong~ Ayo tanya sesuatu di kolom chat!", "pout");
      pokeCount = 0;
    } else if (pokeCount === 3) {
      appendBotMessage("Eh?! Aku kaget lho! Ada yang ingin kamu ceritakan padaku?", "surprised");
    } else if (pokeCount === 2) {
      appendBotMessage("Hehe, terima kasih sudah menyapaku! Hari ini kamu sudah tersenyum belum?", "happy");
    } else {
      appendBotMessage("Hai! Aku Atra, penjaga Nuraga Mimpi. Mau mengobrol tentang apa hari ini?", "wave");
    }
  });

  // ==================== ATRA CONVERSATIONAL ENGINE ====================
  function generateAtraReply(rawInput) {
    const q = rawInput.toLowerCase().trim();

    if (/^(hai|halo|hi|hello|pagi|siang|sore|malam|assalamualaikum)/.test(q)) {
      const hour = new Date().getHours();
      const greet =
        hour < 11 ? "Selamat pagi" : hour < 15 ? "Selamat siang" : hour < 18 ? "Selamat sore" : "Selamat malam";
      return {
        mood: "wave",
        text: `${greet}! Aku Atra dari Desa Nuraga. Senang sekali bisa menyapamu hari ini! Ada yang ingin kamu tanyakan tentang diriku, komik, atau alam?`,
      };
    }

    if (q.includes("siapa kamu") || q.includes("tentang dirimu") || q.includes("kenalan") || q.includes("nama")) {
      return {
        mood: "happy",
        text: "Namaku Atra! Aku gadis remaja berambut coklat bergelombang yang suka memakai baju kodok hijau dan kacamata. Aku tinggal di Desa Nuraga bersama Bibiku, Diana, dan berusaha menjaga keseimbangan antara dunia nyata dan Nuraga Mimpi!",
      };
    }

    if (q.includes("nuraga mimpi") || q.includes("dunia mimpi") || q.includes("nuraga")) {
      return {
        mood: "idea",
        text: "Nuraga Mimpi adalah dunia ajaib tempat alam dan mimpi berpadu! Segala sesuatu di alam mimpi memiliki dampak nyata pada realitas. Ketika hutan atau sungai tercemar, keseimbangan Nuraga Mimpi ikut terganggu—itulah sebabnya kedamaian batin dan kepedulian alam sangat penting.",
      };
    }

    if (q.includes("bibi") || q.includes("diana") || q.includes("orang tua") || q.includes("ayah") || q.includes("ibu")) {
      return {
        mood: "think",
        text: "Bibi Diana adalah orang yang selalu menyayangi dan merawatku sejak kedua orang tuaku menghilang tanpa jejak. Kadang aku masih bertanya-tanya tentang masa lalu Ayah, Ibu, dan bayangan misterius yang pernah menyerang Desa Nuraga...",
      };
    }

    if (q.includes("alam") || q.includes("lingkungan") || q.includes("pohon") || q.includes("sungai") || q.includes("tips")) {
      return {
        mood: "idea",
        text: "Setiap tindakan kecil bisa membawa perubahan besar! Kamu bisa mulai dengan membuang sampah pada tempatnya, hemat air, membawa tumbler sendiri, atau merawat satu tanaman di rumah. Alam pasti berterima kasih padamu!",
      };
    }

    if (q.includes("kue") || q.includes("masak") || q.includes("berantakan") || q.includes("tepung") || q.includes("little adventures")) {
      return {
        mood: "happy",
        text: "Hehe! Di komik Little Adventures in Nuraga: Kue yang Berantakan, aku dan Bibi Diana bikin kue bareng! Memang sempat berantakan kena tepung, tapi kuenya tetap enak dan istimewa lho!",
      };
    }

    if (q.includes("komik") || q.includes("chapter") || q.includes("cerita")) {
      return {
        mood: "happy",
        text: "Sekarang ada dua komik seru yang bisa kamu baca! Ada Chapter 1: Mimpi yang Menjadi Nyata dan cerita spesial Little Adventures: Kue yang Berantakan. Buka saja menu Baca Komik di Home!",
      };
    }

    if (q.includes("shop") || q.includes("merch") || q.includes("barang") || q.includes("boneka") || q.includes("kaos") || q.includes("tumbler")) {
      return {
        mood: "happy",
        text: "Wah, aku senang kamu tertarik dengan koleksiku! Di halaman Shop ada boneka, gantungan kunci, gelas mug, kaos, kotak pensil, dan tumbler bertema Atra. Silakan klik menu Shop di sebelah kiri untuk melihat semuanya!",
      };
    }

    if (q.includes("art") || q.includes("gambar") || q.includes("stiker") || q.includes("mozaik")) {
      return {
        mood: "idea",
        text: "Karya favoritku adalah lukisan mozaik matahari dan bulan yang melambangkan harmoni siang dan malam. Kamu bisa melihatnya di halaman Art dari menu Home!",
      };
    }

    if (q.includes("sedih") || q.includes("capek") || q.includes("lelah") || q.includes("stres") || q.includes("galau")) {
      return {
        mood: "wave",
        text: "Pelan-pelan saja ya... Tarik napas dalam-dalam, bayangkan padang rumput hijau yang tenang di Desa Nuraga. Tidak apa-apa beristirahat sebentar. Aku di sini menemanimu!",
      };
    }

    if (q.includes("terima kasih") || q.includes("makasih") || q.includes("keren") || q.includes("bagus") || q.includes("lucu")) {
      return {
        mood: "happy",
        text: "Sama-sama! Kamu baik sekali. Kalau ada yang ingin kamu ceritakan lagi, panggil saja aku ya!",
      };
    }

    if (q.includes("marah") || q.includes("jelek") || q.includes("nakal") || q.includes("jahat")) {
      return {
        mood: "pout",
        text: "Hmph! Kenapa bilang begitu sih? Jangan begitu dong, lebih baik kita ngobrol yang seru dan positif bersama!",
      };
    }

    if (q.includes("jam") || q.includes("waktu") || q.includes("hari ini")) {
      const now = new Date();
      const jam = now.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
      return {
        mood: "idea",
        text: `Sekarang pukul ${jam}. Semoga harimu terasa tenang dan penuh semangat baik ya!`,
      };
    }

    if (q.includes("?")) {
      return {
        mood: "think",
        text: `Pertanyaan yang menarik! Tentang "${rawInput}", menurutku jawabannya dimulai dari rasa ingin tahu dan ketenangan hati. Kamu juga bisa menanyakan kisah Desa Nuraga, Nuraga Mimpi, atau tips menjaga alam padaku!`,
      };
    }

    return {
      mood: "happy",
      text: `Aku mendengarkanmu! Terima kasih sudah berbagi cerita tentang "${rawInput}". Di dunia nyata maupun Nuraga Mimpi, setiap cerita kecil itu berarti. Yuk ngobrol lagi!`,
    };
  }

  function appendUserMessage(text) {
    const row = document.createElement("div");
    row.className = "msg-row user";
    row.innerHTML = `<div class="msg-bubble"></div>`;
    row.querySelector(".msg-bubble").textContent = text;
    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function appendBotMessage(text, mood = "idle", shouldSpeak = true) {
    const row = document.createElement("div");
    row.className = "msg-row bot";
    const spriteSrc = (ATRA_EXPRESSIONS[mood] || ATRA_EXPRESSIONS.idle).src;
    row.innerHTML = `
      <div class="msg-avatar">
        <img src="${spriteSrc}" alt="Atra" />
      </div>
      <div class="msg-bubble">
        <div class="msg-text"></div>
        <button type="button" class="msg-replay" title="Putar bunyi robot Atra">Bunyi Robot</button>
      </div>
    `;
    row.querySelector(".msg-text").textContent = text;
    row.querySelector(".msg-replay").addEventListener("click", () => {
      speakText(text, mood);
    });
    chatMessages.appendChild(row);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    if (shouldSpeak) {
      speakText(text, mood);
    } else {
      setExpression(mood);
    }
  }

  function sendUserQuery(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    unlockAudio();
    appendUserMessage(trimmed);
    chatInput.value = "";

    // Brief thinking pause for lifelike AI feel
    stopSpeaking();
    setExpression("think");
    setRigState("thinking");
    atraStatusText.textContent = "Atra sedang berpikir...";

    setTimeout(() => {
      const reply = generateAtraReply(trimmed);
      appendBotMessage(reply.text, reply.mood, true);
    }, 520);
  }

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    sendUserQuery(chatInput.value);
  });

  document.querySelectorAll(".prompt-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      sendUserQuery(pill.dataset.prompt);
    });
  });

  document.getElementById("clear-chat-btn").addEventListener("click", () => {
    stopSpeaking();
    chatMessages.innerHTML = "";
    appendBotMessage(
      "Halo lagi! Obrolan sudah kubersihkan. Ada yang ingin kamu tanyakan atau ceritakan padaku?",
      "wave",
      false
    );
  });

  // ==================== VOICE INPUT (SpeechRecognition) ====================
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  let recognition = null;
  let isListening = false;

  function setMicActive(active) {
    isListening = active;
    micBtnTop.classList.toggle("is-listening", active);
    micBtnChat.classList.toggle("is-listening", active);
    if (active) {
      atraStatusText.textContent = "Mendengarkan suaramu...";
      setExpression("think");
    } else if (!isSpeaking) {
      atraStatusText.textContent = "Siap menemani & merespons denganmu";
    }
  }

  function toggleVoiceRecognition() {
    if (!SpeechRec) {
      appendBotMessage(
        "Maaf, browser ini belum mendukung input mikrofon suara. Kamu tetap bisa mengetik pesan dan mendengarkan suaraku ya!",
        "surprised",
        true
      );
      return;
    }

    if (isListening && recognition) {
      recognition.stop();
      return;
    }

    stopSpeaking();
    recognition = new SpeechRec();
    recognition.lang = "id-ID";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setMicActive(true);
    recognition.onend = () => setMicActive(false);
    recognition.onerror = () => {
      setMicActive(false);
      appendBotMessage("Aku belum menangkap suaramu. Pastikan izin mikrofon aktif atau coba ketik pesanmu ya!", "think", false);
    };
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      if (transcript) {
        sendUserQuery(transcript);
      }
    };

    try {
      recognition.start();
    } catch {
      setMicActive(false);
    }
  }

  micBtnTop.addEventListener("click", toggleVoiceRecognition);
  micBtnChat.addEventListener("click", toggleVoiceRecognition);

  // ==================== INIT ====================
  renderShop();
  renderArt();
  renderKomik();
  appendBotMessage(
    "Hai! Aku Atra, penjaga Nuraga Mimpi. Klik aku, pilih pertanyaan cepat, atau ketik pesanmu untuk mengobrol dan mendengar bunyi robotku!",
    "wave",
    false
  );

  const initialHash = window.location.hash.replace("#", "").toLowerCase();
  navigateTo(initialHash || "home", false);
})();
