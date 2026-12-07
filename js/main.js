/**
 * ============================================================================
 * WEDDING INVITATION INTERACTIVE CONTROLLER (main.js)
 * ============================================================================
 * Lightweight Vanilla JavaScript powering:
 *  - Dynamic content binding from WEDDING_DATA (wedding-data.js)
 *  - Welcome envelope animation & floral petal particles
 *  - Intersection Observer scroll reveals
 *  - Live Countdown timer
 *  - Photo Gallery & Lightbox
 *  - WhatsApp RSVP & Invitation Sharing
 *  - Optional background music toggle (no autoplay on load)
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  if (typeof WEDDING_DATA === "undefined") {
    console.error("WEDDING_DATA is missing. Ensure js/wedding-data.js is loaded first.");
    return;
  }

  populateContent(WEDDING_DATA);
  initWelcomeEnvelope();
  initNavigation();
  initScrollReveal();
  initCountdown(WEDDING_DATA.weddingDateISO);
  initLightbox();
  initRSVPForm(WEDDING_DATA);
  initWhatsAppShare(WEDDING_DATA);
  initMusicToggle(WEDDING_DATA.music);
  initFloatingPetals();
});

/* --------------------------------------------------------------------------
   1. POPULATE DYNAMIC CONTENT FROM wedding-data.js
   -------------------------------------------------------------------------- */
function populateContent(data) {
  document.title = `${data.coupleDisplayTitle} — Wedding Invitation`;

  // Bind simple text nodes via [data-bind="path.to.value"]
  document.querySelectorAll("[data-bind]").forEach((el) => {
    const path = el.getAttribute("data-bind").split(".");
    let value = data;
    for (const key of path) {
      value = value && value[key] !== undefined ? value[key] : null;
    }
    if (typeof value === "string") {
      el.textContent = value;
    }
  });

  // Images
  const heroImg = document.getElementById("hero-bg-img");
  if (heroImg && data.heroBackgroundImage) heroImg.src = data.heroBackgroundImage;

  const groomImg = document.getElementById("groom-photo");
  if (groomImg && data.groom?.photo) {
    groomImg.src = data.groom.photo;
    groomImg.alt = `${data.groom.fullName} portrait`;
  }

  const brideImg = document.getElementById("bride-photo");
  if (brideImg && data.bride?.photo) {
    brideImg.src = data.bride.photo;
    brideImg.alt = `${data.bride.fullName} portrait`;
  }

  const venueImg = document.getElementById("venue-photo");
  if (venueImg && data.venue?.photo) {
    venueImg.src = data.venue.photo;
    venueImg.alt = data.venue.name;
  }

  // Venue Map & Directions
  const dirBtn = document.getElementById("venue-directions-btn");
  if (dirBtn && data.venue?.googleMapsUrl) {
    dirBtn.href = data.venue.googleMapsUrl;
  }
  const mapIframe = document.getElementById("venue-map-iframe");
  if (mapIframe && data.venue?.googleMapsEmbedUrl) {
    mapIframe.src = data.venue.googleMapsEmbedUrl;
  }

  // Story Timeline
  const timelineEl = document.getElementById("timeline-container");
  if (timelineEl && Array.isArray(data.story?.timeline)) {
    timelineEl.innerHTML = data.story.timeline
      .map(
        (item) => `
        <article class="timeline-item reveal-on-scroll">
          <span class="timeline-year">${escapeHTML(item.year)}</span>
          <h3 class="timeline-title">${escapeHTML(item.title)}</h3>
          <p class="timeline-desc">${escapeHTML(item.description)}</p>
        </article>
      `
      )
      .join("");
  }

  // Wedding Events
  const eventsGrid = document.getElementById("events-grid");
  if (eventsGrid && Array.isArray(data.events)) {
    eventsGrid.innerHTML = data.events
      .map(
        (ev) => `
        <article class="event-card reveal-on-scroll">
          <div>
            <span class="event-badge">${escapeHTML(ev.date)}</span>
            <h3 class="event-name">${escapeHTML(ev.name)}</h3>
            <div class="event-meta">
              <div class="event-meta-row">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2" stroke-linecap="round"/>
                </svg>
                <span>${escapeHTML(ev.time)}</span>
              </div>
              <div class="event-meta-row">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M12 21s-6-5.33-6-10a6 6 0 1112 0c0 4.67-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>
                </svg>
                <span>${escapeHTML(ev.venue)}</span>
              </div>
            </div>
            <p class="event-desc">${escapeHTML(ev.description)}</p>
          </div>
          <div class="event-footer">
            <span class="event-dress">Attire: ${escapeHTML(ev.dressCode)}</span>
            <a href="${escapeAttr(ev.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="event-map-link">
              Directions &rarr;
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  // Photo Gallery
  const galleryGrid = document.getElementById("gallery-grid");
  if (galleryGrid && Array.isArray(data.galleryImages)) {
    galleryGrid.innerHTML = data.galleryImages
      .map(
        (img, index) => `
        <button type="button" class="gallery-item reveal-on-scroll" data-index="${index}" aria-label="View photo: ${escapeAttr(img.caption)}">
          <img src="${escapeAttr(img.src)}" alt="${escapeAttr(img.caption)}" loading="lazy" />
          <span class="gallery-caption-overlay">${escapeHTML(img.caption)}</span>
        </button>
      `
      )
      .join("");
  }
}

/* --------------------------------------------------------------------------
   2. WELCOME ENVELOPE ANIMATION
   -------------------------------------------------------------------------- */
function initWelcomeEnvelope() {
  const welcomeScreen = document.getElementById("welcome-screen");
  const envelope = document.getElementById("invitation-envelope");
  const openBtn = document.getElementById("open-invitation-btn");
  const skipBtn = document.getElementById("skip-envelope-btn");
  const siteHeader = document.getElementById("site-header");

  if (!welcomeScreen) return;

  const dismissWelcome = () => {
    welcomeScreen.classList.add("is-dismissed");
    document.body.classList.remove("locked-scroll");
    if (siteHeader) siteHeader.classList.add("is-visible");
  };

  if (openBtn) {
    openBtn.addEventListener("click", () => {
      if (envelope) envelope.classList.add("is-open");
      setTimeout(dismissWelcome, 1150);
    });
  }

  if (skipBtn) {
    skipBtn.addEventListener("click", dismissWelcome);
  }
}

/* --------------------------------------------------------------------------
   3. MOBILE & STICKY NAVIGATION
   -------------------------------------------------------------------------- */
function initNavigation() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/* --------------------------------------------------------------------------
   4. SCROLL REVEAL (Intersection Observer)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal-on-scroll");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   5. LIVE COUNTDOWN TIMER
   -------------------------------------------------------------------------- */
function initCountdown(isoDate) {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-minutes");
  const secsEl = document.getElementById("cd-seconds");
  const statusEl = document.getElementById("countdown-status");

  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const targetTime = new Date(isoDate).getTime();

  const update = () => {
    const now = Date.now();
    const diff = targetTime - now;

    if (isNaN(targetTime)) {
      if (statusEl) statusEl.textContent = "Please configure a valid weddingDateISO in wedding-data.js";
      return;
    }

    if (diff <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      secsEl.textContent = "00";
      if (statusEl) statusEl.textContent = "Today is the celebration! Wishing the couple a lifetime of joy.";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(minutes).padStart(2, "0");
    secsEl.textContent = String(seconds).padStart(2, "0");
  };

  update();
  setInterval(update, 1000);
}

/* --------------------------------------------------------------------------
   6. PHOTO GALLERY LIGHTBOX
   -------------------------------------------------------------------------- */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  const galleryItems = document.querySelectorAll(".gallery-item");

  if (!lightbox || !galleryItems.length) return;

  const images = WEDDING_DATA.galleryImages || [];
  let currentIndex = 0;

  const showImage = (index) => {
    currentIndex = (index + images.length) % images.length;
    const item = images[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
  };

  const openLightbox = (index) => {
    showImage(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  galleryItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      openLightbox(Number(btn.getAttribute("data-index")));
    });
  });

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", () => showImage(currentIndex - 1));
  nextBtn.addEventListener("click", () => showImage(currentIndex + 1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showImage(currentIndex - 1);
    if (e.key === "ArrowRight") showImage(currentIndex + 1);
  });
}

/* --------------------------------------------------------------------------
   7. WHATSAPP RSVP FORM
   -------------------------------------------------------------------------- */
function initRSVPForm(data) {
  const form = document.getElementById("rsvp-form");
  const errorEl = document.getElementById("rsvp-error");
  const successEl = document.getElementById("rsvp-success");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    errorEl.textContent = "";
    successEl.hidden = true;

    const guestName = document.getElementById("rsvp-name").value.trim();
    const guestCount = document.getElementById("rsvp-guests").value;
    const attendance = form.querySelector('input[name="attendance"]:checked')?.value || "Joyfully Accept";
    const note = document.getElementById("rsvp-note").value.trim();

    if (!guestName) {
      errorEl.textContent = "Please enter your name before sending your RSVP.";
      return;
    }

    const lines = [
      `Namaste! Wedding RSVP for ${data.coupleDisplayTitle}`,
      `Name: ${guestName}`,
      `Status: ${attendance}`,
      `Guests: ${guestCount}`,
    ];
    if (note) lines.push(`Note: ${note}`);

    const cleanNumber = (data.whatsappNumber || "").replace(/\D/g, "");
    const message = encodeURIComponent(lines.join("\n"));
    const waUrl = cleanNumber
      ? `https://wa.me/${cleanNumber}?text=${message}`
      : `https://wa.me/?text=${message}`;

    successEl.hidden = false;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  });
}

/* --------------------------------------------------------------------------
   8. WHATSAPP INVITATION SHARE BUTTON
   -------------------------------------------------------------------------- */
function initWhatsAppShare(data) {
  const shareBtn = document.getElementById("share-whatsapp-btn");
  if (!shareBtn) return;

  shareBtn.addEventListener("click", () => {
    const pageUrl = window.location.href;
    const text = encodeURIComponent(`${data.whatsappShareMessage} ${pageUrl}`);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  });
}

/* --------------------------------------------------------------------------
   9. BACKGROUND MUSIC TOGGLE (No Autoplay)
   -------------------------------------------------------------------------- */
function initMusicToggle(musicConfig) {
  const toggleBtn = document.getElementById("music-toggle");
  const audioEl = document.getElementById("bg-audio");

  if (!toggleBtn || !musicConfig || !musicConfig.enabled) {
    if (toggleBtn) toggleBtn.style.display = "none";
    return;
  }

  let isPlaying = false;
  let audioCtx = null;
  let chimeTimer = null;

  if (musicConfig.src) {
    audioEl.src = musicConfig.src;
  }

  const startSynthChime = () => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    // Gentle Indian classical pentatonic notes (C4, D4, E4, G4, A4, C5)
    const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    let step = 0;

    const playNote = () => {
      if (!isPlaying || !audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[step % notes.length];
      step++;

      const now = audioCtx.currentTime;
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.12);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 2.3);
    };

    playNote();
    chimeTimer = setInterval(playNote, 1600);
  };

  const stopSynthChime = () => {
    if (chimeTimer) {
      clearInterval(chimeTimer);
      chimeTimer = null;
    }
  };

  toggleBtn.addEventListener("click", () => {
    isPlaying = !isPlaying;
    toggleBtn.classList.toggle("is-playing", isPlaying);
    toggleBtn.setAttribute("aria-pressed", String(isPlaying));

    if (musicConfig.src) {
      if (isPlaying) {
        audioEl.play().catch(() => {});
      } else {
        audioEl.pause();
      }
    } else {
      if (isPlaying) {
        startSynthChime();
      } else {
        stopSynthChime();
      }
    }
  });
}

/* --------------------------------------------------------------------------
   10. FLOATING FLORAL PETALS CANVAS
   -------------------------------------------------------------------------- */
function initFloatingPetals() {
  const canvas = document.getElementById("petals-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const colors = [
    "rgba(232, 207, 149, 0.45)",
    "rgba(217, 138, 130, 0.35)",
    "rgba(252, 247, 238, 0.4)",
  ];

  const petalCount = Math.min(22, Math.floor(width / 55));
  const petals = Array.from({ length: petalCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    size: 4 + Math.random() * 6,
    speedY: 0.4 + Math.random() * 0.7,
    speedX: -0.3 + Math.random() * 0.6,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.02,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  const animate = () => {
    ctx.clearRect(0, 0, width, height);
    for (const p of petals) {
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.angle) * 0.25;
      p.angle += p.spin;

      if (p.y > height + 20) {
        p.y = -20;
        p.x = Math.random() * width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(animate);
  };

  requestAnimationFrame(animate);
}

/* --------------------------------------------------------------------------
   HELPERS
   -------------------------------------------------------------------------- */
function escapeHTML(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return escapeHTML(str);
}
