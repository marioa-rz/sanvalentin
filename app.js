/* =========================
   app.js (COMPLETO)
========================= */

/* ===========
   Helpers
=========== */
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

function rectsOverlap(a, b, pad = 0) {
  return !(
    a.right + pad < b.left ||
    a.left > b.right + pad ||
    a.bottom + pad < b.top ||
    a.top > b.bottom + pad
  );
}

/* ===========
   Elements
=========== */
const arena = document.getElementById("arena");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const modal = document.getElementById("modal");
const moreConfetti = document.getElementById("moreConfetti");

const musicBtn = document.getElementById("musicBtn");
const musicIcon = musicBtn.querySelector(".music__icon");

/* Popup */
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");
const popupClose = document.getElementById("popupClose");
const popupOk = document.getElementById("popupOk");

/* ===========
   State
=========== */
let tx = 0;
let ty = 0;

let noTouchedCount = 0;

let lastMoveAt = 0;
const FEAR_RADIUS = 110;
const MOVE_COOLDOWN_MS = 60;

/* ✅ Ajuste clave: evitar falso “solape” en mobile */
const COLLISION_PAD = 6;

/* ===========
   Positioning / Collision-safe move
=========== */
function applyNoTransform(nextTx, nextTy) {
  tx = nextTx;
  ty = nextTy;
  noBtn.style.setProperty("--tx", `${tx}px`);
  noBtn.style.setProperty("--ty", `${ty}px`);
}

function computeNoRectFor(txCandidate, tyCandidate) {
  const baseRect = noBtn.getBoundingClientRect();
  const dx = txCandidate - tx;
  const dy = tyCandidate - ty;

  return {
    left: baseRect.left + dx,
    top: baseRect.top + dy,
    right: baseRect.right + dx,
    bottom: baseRect.bottom + dy,
    width: baseRect.width,
    height: baseRect.height,
  };
}

function getYesRect() {
  const r = yesBtn.getBoundingClientRect();
  return {
    left: r.left,
    top: r.top,
    right: r.right,
    bottom: r.bottom,
    width: r.width,
    height: r.height,
  };
}

function isValidNoPosition(txCandidate, tyCandidate) {
  const noRect = computeNoRectFor(txCandidate, tyCandidate);
  const yesRect = getYesRect();
  const arenaRect = arena.getBoundingClientRect();

  const margin = 10;

  const insideArena =
    noRect.left >= arenaRect.left + margin &&
    noRect.top >= arenaRect.top + margin &&
    noRect.right <= arenaRect.right - margin &&
    noRect.bottom <= arenaRect.bottom - margin;

  if (!insideArena) return false;

  /* ✅ colisión real con margen pequeño (sin falsos positivos) */
  if (rectsOverlap(noRect, yesRect, COLLISION_PAD)) return false;

  return true;
}

function randomJumpAvoidingCollisions(maxAttempts = 28) {
  const arenaRect = arena.getBoundingClientRect();
  const base = noBtn.getBoundingClientRect();

  const margin = 12;
  const maxX = Math.max(0, (arenaRect.width - base.width) / 2 - margin);
  const maxY = Math.max(0, (arenaRect.height - base.height) / 2 - margin);

  for (let i = 0; i < maxAttempts; i++) {
    const candTx = (Math.random() * 2 - 1) * maxX;
    const candTy = (Math.random() * 2 - 1) * maxY;

    if (isValidNoPosition(candTx, candTy)) {
      applyNoTransform(candTx, candTy);
      return true;
    }
  }

  if (isValidNoPosition(0, 0)) {
    applyNoTransform(0, 0);
    return true;
  }

  return false;
}

function escapeFromCursor(clientX, clientY) {
  const now = Date.now();
  if (now - lastMoveAt < MOVE_COOLDOWN_MS) return;
  lastMoveAt = now;

  const noRect = noBtn.getBoundingClientRect();
  const noCenterX = noRect.left + noRect.width / 2;
  const noCenterY = noRect.top + noRect.height / 2;

  const dx = noCenterX - clientX;
  const dy = noCenterY - clientY;

  const dist = Math.hypot(dx, dy);
  if (dist > FEAR_RADIUS) return;

  const baseAngle = Math.atan2(dy, dx);
  const wobble =
    Math.sin((performance.now() / 180) * Math.PI * 2) * 0.28 +
    (Math.random() - 0.5) * 0.12;

  const angle = baseAngle + wobble;

  const t = clamp(1 - dist / FEAR_RADIUS, 0, 1);
  const step = 22 + 55 * t;

  let candTx = tx + Math.cos(angle) * step;
  let candTy = ty + Math.sin(angle) * step;

  if (isValidNoPosition(candTx, candTy)) {
    applyNoTransform(candTx, candTy);
    return;
  }

  const tries = 16;
  for (let i = 1; i <= tries; i++) {
    const spread = i * 0.22 * (i % 2 === 0 ? 1 : -1);
    const a = angle + spread;

    candTx = tx + Math.cos(a) * step;
    candTy = ty + Math.sin(a) * step;

    if (isValidNoPosition(candTx, candTy)) {
      applyNoTransform(candTx, candTy);
      return;
    }
  }

  randomJumpAvoidingCollisions();
}

/* ===========
   Desktop behavior
=========== */
function isDesktopPointer() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function onMouseMove(e) {
  if (!isDesktopPointer()) return;

  const r = arena.getBoundingClientRect();
  const insideArena =
    e.clientX >= r.left &&
    e.clientX <= r.right &&
    e.clientY >= r.top &&
    e.clientY <= r.bottom;

  if (!insideArena) return;

  escapeFromCursor(e.clientX, e.clientY);
}

window.addEventListener("mousemove", onMouseMove, { passive: true });

/* ===========
   Mobile behavior: jump on touch attempt
=========== */
function onNoPointerDown(e) {
  const mobileLike = !isDesktopPointer();
  if (mobileLike) {
    e.preventDefault();
    randomJumpAvoidingCollisions();
  }
}

noBtn.addEventListener("pointerdown", onNoPointerDown, { passive: false });

/* ===========
   Popup (single message)
=========== */
function openPopup(message) {
  if (!popup || !popupText) return;
  popupText.textContent = message;
  popup.setAttribute("aria-hidden", "false");
}

function closePopup() {
  if (!popup) return;
  popup.setAttribute("aria-hidden", "true");
}

if (popupClose) popupClose.addEventListener("click", closePopup);
if (popupOk) popupOk.addEventListener("click", closePopup);

window.addEventListener("keydown", (e) => {
  if (
    e.key === "Escape" &&
    popup &&
    popup.getAttribute("aria-hidden") === "false"
  ) {
    closePopup();
  }
});

/* ===========
   If they still manage to click "No"
=========== */
function onNoClick() {
  noTouchedCount += 1;

  const messages = [
    "Espero que solo haya sido para probar 👀",
    "¿Tan rápido te rendiste? 💔",
    "¡Ese botón está de adorno, inténtalo de nuevo!",
  ];

  const msg = messages[(noTouchedCount - 1) % messages.length];
  openPopup(msg);
  randomJumpAvoidingCollisions();
}

noBtn.addEventListener("click", onNoClick);

/* ===========
   "Sí" => modal + confetti
=========== */
function openModal() {
  modal.setAttribute("aria-hidden", "false");
  blastConfetti();
}

function closeModal() {
  modal.setAttribute("aria-hidden", "true");
}

function blastConfetti() {
  if (typeof confetti !== "function") return;

  const duration = 900;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      spread: 70,
      startVelocity: 40,
      ticks: 180,
      origin: { x: Math.random(), y: 0.15 + Math.random() * 0.2 },
    });

    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

yesBtn.addEventListener("click", openModal);
moreConfetti.addEventListener("click", blastConfetti);

modal.addEventListener("click", (e) => {
  const t = e.target;
  if (t && t.dataset && t.dataset.close === "true") closeModal();
});

/* ===========
   Keep "No" valid on resize/orientation
=========== */
window.addEventListener(
  "resize",
  () => {
    // ✅ solo reubica si quedó fuera o colisionando (no debería en load)
    if (!isValidNoPosition(tx, ty)) randomJumpAvoidingCollisions();
  },
  { passive: true },
);

/* ===========
   Start Modal + Music
=========== */
const audio = document.getElementById("bgAudio");
const startModal = document.getElementById("startModal");
const startBtn = document.getElementById("startBtn");

let userEnabledSound = false;

function setMusicUI(playing) {
  musicIcon.textContent = playing ? "⏸" : "▶";
  musicBtn.setAttribute(
    "aria-label",
    playing ? "Pausar música" : "Reproducir música",
  );
}

/* 🔒 Al cargar: música preparada pero NO suena */
window.addEventListener("load", () => {
  if (!audio) return;

  audio.muted = true;
  audio.volume = 0.6;
  audio.load();
});

/* ▶️ Empezar */
async function startExperience() {
  if (!audio) return;

  try {
    audio.muted = false;
    await audio.play(); // ✅ gesto válido
    userEnabledSound = true;
    setMusicUI(true);
  } catch {
    setMusicUI(false);
  }

  startModal.setAttribute("aria-hidden", "true");
}

/* botón Empezar */
startBtn.addEventListener("click", startExperience);

/* 🎵 botón play / pause */
musicBtn.addEventListener("click", async (e) => {
  e.stopPropagation();
  if (!audio) return;

  try {
    if (audio.paused) {
      audio.muted = false;
      userEnabledSound = true;
      await audio.play();
      setMusicUI(true);
    } else {
      audio.pause();
      setMusicUI(false);
    }
  } catch {
    setMusicUI(false);
  }
});

/* ===========
   Init
=========== */
(() => {
  // ✅ fuerza estado inicial exacto
  applyNoTransform(0, 0);

  // ✅ espera 2 frames para que layout/medidas estén listas (fonts/mobile)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (!isValidNoPosition(tx, ty)) applyNoTransform(0, 0);
    });
  });
})();
