const asciiEl = document.getElementById("ascii");
const toggleBtn = document.getElementById("toggleBtn");
const themeBtn = document.getElementById("themeBtn");
const audioInput = document.getElementById("audioInput");
const bpmSlider = document.getElementById("bpmSlider");
const bpmVal = document.getElementById("bpmVal");

const COLS = 88;
const ROWS = 38;

const THEMES = [
  {
    name: "Flower Boy",
    bg: "#120c08",
    frameBg: "#18100b",
    sky: "#5e3c2c",
    ray: "#b56935",
    cloud: "#f2d6b3",
    petalOuter: "#f7c948",
    petalInner: "#eb8f34",
    center: "#6b3e26",
    centerHi: "#a36339",
    stem: "#5d8c4a",
    bee: "#ffe066",
    text: "#fff0cc",
  },
  {
    name: "Dreamy Sky",
    bg: "#0b1320",
    frameBg: "#101b2d",
    sky: "#33527a",
    ray: "#7fa6d6",
    cloud: "#e6f0ff",
    petalOuter: "#ffd166",
    petalInner: "#f4a261",
    center: "#5c4033",
    centerHi: "#9c6644",
    stem: "#52b788",
    bee: "#fff3b0",
    text: "#ffffff",
  },
  {
    name: "CRT Mono",
    bg: "#050a06",
    frameBg: "#08120a",
    sky: "#1c4a25",
    ray: "#2e7a3d",
    cloud: "#66cc7a",
    petalOuter: "#9effb0",
    petalInner: "#4bd667",
    center: "#22632f",
    centerHi: "#3da652",
    stem: "#369449",
    bee: "#d4ffdc",
    text: "#b8ffc6",
  },
];

const PHRASES = [
  "o k   o k   o k   o k   o k",
  "l a   l a   l a   l a   l a",
  "2 0 / 2 0   v i s i o n",
  "s e e   y o u   a g a i n",
];

let themeIdx = 0;
let isPlaying = true;
let bpm = 79;
let startTime = performance.now();
let pausedOffset = 0;
let pauseStart = 0;

// Optional Web Audio API reactivity
let audioCtx = null;
let analyser = null;
let freqData = null;
let audioEl = null;
let audioSource = null;
let audioUrl = null;

// Bee trail history
const beeTrail = [];

// Cloud definitions
const clouds = [
  { x: 10, y: 4, w: 14, speed: 2.2 },
  { x: 52, y: 6, w: 18, speed: 1.6 },
  { x: 76, y: 3, w: 12, speed: 2.7 },
];

function createBuffer() {
  const chars = Array.from({ length: ROWS }, () => Array(COLS).fill(" "));
  const colors = Array.from({ length: ROWS }, () => Array(COLS).fill(""));
  return { chars, colors };
}

function setCell(buf, x, y, ch, color) {
  const ix = Math.round(x);
  const iy = Math.round(y);
  if (ix >= 0 && ix < COLS && iy >= 0 && iy < ROWS) {
    buf.chars[iy][ix] = ch;
    buf.colors[iy][ix] = color;
  }
}

function getBeatPulse(t) {
  // Use real audio bass energy if a track is playing
  if (analyser && freqData && audioEl && !audioEl.paused) {
    analyser.getByteFrequencyData(freqData);
    let bass = 0;
    for (let i = 0; i < 10; i++) bass += freqData[i];
    return Math.min(1, (bass / (10 * 255)) * 1.45);
  }
  // Fallback: smooth 79 BPM pulse
  const beatsPerSec = bpm / 60;
  const phase = (t * beatsPerSec) % 1;
  return Math.pow(Math.max(0, 1 - phase * 1.8), 2);
}

function drawSkyAndRays(buf, t, pulse, theme) {
  const cx = COLS / 2;
  const cy = ROWS * 0.44;
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const dx = (x - cx) * 0.5;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);

      // Rotating sunbeams
      const rayVal = Math.sin(angle * 10 + t * 0.45);
      if (rayVal > 0.72 && dist > 11 && dist < 34 + pulse * 5) {
        const ch = rayVal > 0.9 ? ":" : ".";
        setCell(buf, x, y, ch, theme.ray);
      } else if ((x * 17 + y * 31) % 47 === 0) {
        // Subtle floating dust / pollen motes
        const driftY = (y + Math.floor(t * 1.5)) % ROWS;
        setCell(buf, x, driftY, ".", theme.sky);
      }
    }
  }
}

function drawClouds(buf, t, theme) {
  const cloudShape = [
    "   .--.   ",
    ".-(    )-.",
    "(___.___.)",
  ];

  for (const c of clouds) {
    const xPos = ((c.x + t * c.speed) % (COLS + 16)) - 10;
    for (let r = 0; r < cloudShape.length; r++) {
      for (let col = 0; col < cloudShape[r].length; col++) {
        const ch = cloudShape[r][col];
        if (ch !== " ") {
          setCell(buf, xPos + col, c.y + r, ch, theme.cloud);
        }
      }
    }
  }
}

function drawSunflower(buf, t, pulse, theme) {
  const sway = Math.sin(t * 1.3) * 2.2;
  const headX = COLS / 2 + sway;
  const headY = ROWS * 0.46 + Math.sin(t * 2.6) * 0.4;

  // Stem from bottom to flower head
  for (let y = Math.floor(headY + 4); y < ROWS - 3; y++) {
    const progress = (y - headY) / (ROWS - 3 - headY);
    const curveX = headX - sway * progress * 0.85;
    setCell(buf, curveX, y, "|", theme.stem);
    setCell(buf, curveX + 1, y, "|", theme.stem);

    // Leaves along the stem
    if (y === Math.floor(ROWS * 0.72)) {
      const leafL = "<==~";
      for (let i = 0; i < leafL.length; i++) {
        setCell(buf, curveX - leafL.length + i, y, leafL[i], theme.stem);
      }
    }
    if (y === Math.floor(ROWS * 0.8)) {
      const leafR = "~==>";
      for (let i = 0; i < leafR.length; i++) {
        setCell(buf, curveX + 2 + i, y, leafR[i], theme.stem);
      }
    }
  }

  // Petals & seed center (aspect-ratio corrected for monospace characters)
  const petalCount = 14;
  const outerR = 9.5 + pulse * 1.35;
  const innerR = 4.2 + pulse * 0.35;

  for (let y = Math.floor(headY - 12); y <= Math.ceil(headY + 12); y++) {
    for (let x = Math.floor(headX - 24); x <= Math.ceil(headX + 24); x++) {
      const dx = (x - headX) * 0.5;
      const dy = y - headY;
      const dist = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);

      if (dist <= innerR) {
        // Textured seed center
        const spiral = Math.sin(dist * 2.4 + angle * 5 - t * 1.2);
        const ch = spiral > 0.35 ? "@" : spiral > -0.2 ? "#" : "%";
        const col = spiral > 0.25 ? theme.centerHi : theme.center;
        setCell(buf, x, y, ch, col);
      } else {
        // Layered petals
        const wave = Math.abs(Math.cos((angle + t * 0.18) * (petalCount / 2)));
        const maxR = innerR + (outerR - innerR) * (0.45 + 0.55 * Math.pow(wave, 0.7));
        if (dist <= maxR) {
          const norm = (dist - innerR) / (maxR - innerR);
          const ch = norm > 0.8 ? "*" : norm > 0.45 ? "+" : "=";
          const col = norm > 0.5 ? theme.petalOuter : theme.petalInner;
          setCell(buf, x, y, ch, col);
        }
      }
    }
  }
}

function drawBee(buf, t, theme) {
  const bx = COLS / 2 + Math.sin(t * 1.7) * 24;
  const by = ROWS * 0.36 + Math.sin(t * 3.4) * 5.5;

  beeTrail.push({ x: bx, y: by });
  if (beeTrail.length > 14) beeTrail.shift();

  // Dotted flight trail
  for (let i = 0; i < beeTrail.length - 1; i += 2) {
    setCell(buf, beeTrail[i].x, beeTrail[i].y, ".", theme.ray);
  }

  // Buzzing bee sprite
  const wing = Math.floor(t * 20) % 2 === 0 ? "v" : "~";
  const dir = Math.cos(t * 1.7) >= 0 ? ">" : "<";
  setCell(buf, bx, by - 1, wing, theme.cloud);
  setCell(buf, bx - 1, by, "=", theme.bee);
  setCell(buf, bx, by, "B", theme.bee);
  setCell(buf, bx + 1, by, dir, theme.bee);
}

function drawLyricBanner(buf, t, pulse, theme) {
  const phraseDuration = 3.2;
  const idx = Math.floor(t / phraseDuration) % PHRASES.length;
  const localT = (t % phraseDuration) / phraseDuration;
  const phrase = PHRASES[idx];

  // Typewriter reveal
  const visibleLen = Math.min(phrase.length, Math.floor(localT * phrase.length * 2.2) + 1);
  const shown = phrase.slice(0, visibleLen);
  const startX = Math.floor((COLS - phrase.length) / 2);
  const y = ROWS - 2;

  for (let i = 0; i < shown.length; i++) {
    setCell(buf, startX + i, y, shown[i], pulse > 0.55 ? theme.petalOuter : theme.text);
  }
}

function renderBuffer(buf) {
  let html = "";
  for (let y = 0; y < ROWS; y++) {
    let curColor = "";
    let chunk = "";

    const flush = () => {
      if (!chunk) return;
      const escaped = chunk
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
      html += curColor ? `<span style="color:${curColor}">${escaped}</span>` : escaped;
      chunk = "";
    };

    for (let x = 0; x < COLS; x++) {
      const col = buf.colors[y][x];
      if (col !== curColor) {
        flush();
        curColor = col;
      }
      chunk += buf.chars[y][x];
    }
    flush();
    if (y < ROWS - 1) html += "\n";
  }
  asciiEl.innerHTML = html;
}

function loop(now) {
  if (isPlaying) {
    const t = (now - startTime - pausedOffset) / 1000;
    const theme = THEMES[themeIdx];
    const pulse = getBeatPulse(t);
    const buf = createBuffer();

    drawSkyAndRays(buf, t, pulse, theme);
    drawClouds(buf, t, theme);
    drawSunflower(buf, t, pulse, theme);
    drawBee(buf, t, theme);
    drawLyricBanner(buf, t, pulse, theme);

    renderBuffer(buf);
  }
  requestAnimationFrame(loop);
}

// Controls
toggleBtn.addEventListener("click", () => {
  isPlaying = !isPlaying;
  toggleBtn.textContent = isPlaying ? "Pause" : "Play";
  if (!isPlaying) {
    pauseStart = performance.now();
    if (audioEl) {
      audioEl.pause();
    }
  } else {
    pausedOffset += performance.now() - pauseStart;
    if (audioEl) {
      void audioEl.play();
    }
  }
});

themeBtn.addEventListener("click", () => {
  themeIdx = (themeIdx + 1) % THEMES.length;
  const theme = THEMES[themeIdx];
  themeBtn.textContent = `Theme: ${theme.name}`;
  document.documentElement.style.setProperty("--bg", theme.bg);
  document.documentElement.style.setProperty("--frame-bg", theme.frameBg);
});

bpmSlider.addEventListener("input", (e) => {
  bpm = Number(e.target.value);
  bpmVal.textContent = bpm;
});

audioInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;

  if (audioEl) {
    audioEl.pause();
    audioEl.src = "";
  }
  if (audioSource) {
    audioSource.disconnect();
  }
  if (audioUrl) {
    URL.revokeObjectURL(audioUrl);
  }

  audioUrl = URL.createObjectURL(file);
  audioEl = new Audio(audioUrl);
  audioEl.loop = true;

  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  void audioCtx.resume();
  audioSource = audioCtx.createMediaElementSource(audioEl);
  analyser = audioCtx.createAnalyser();
  analyser.fftSize = 256;
  freqData = new Uint8Array(analyser.frequencyBinCount);

  audioSource.connect(analyser);
  analyser.connect(audioCtx.destination);
  if (isPlaying) {
    void audioEl.play();
  }
});

requestAnimationFrame(loop);