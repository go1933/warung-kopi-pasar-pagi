// Morning Market Coffee Stall — find 9 differences in five market scenes.
// Click a difference in either panel; numbered rings appear on both.
// Re-clicking a found difference is always free. A miss costs 25 points and 5 seconds.
import { SCENES, PANEL_W, PANEL_H, sceneSvg, INK, CREAM } from "./scenes.js";

const W = 1280, H = 800, HUD = 64, PANEL_Y = 72;
const PANEL_X = [10, 650];
const GOLD = "#f4b942", RED = "#c94f38", TEAL = "#1f6f6b"; // INK/CREAM dari scenes.js
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const params = new URLSearchParams(location.search);
const shot = params.get("shot");

const state = {
  scene: 0, found: new Set(), score: 0, mistakes: 0, combo: 0,
  timeLeft: 150, phase: "play", // play | clear | won | lost | paused
  message: "", messageUntil: 0, hintIdx: -1, hintUntil: 0,
  reticle: { panel: 0, x: 310, y: 330 }, showReticle: false,
  levelStartScore: 0, muted: false, lastTick: performance.now(),
};
const images = SCENES.map((scene) => [false, true].map((v) => {
  const img = new Image();
  img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(sceneSvg(scene, v, `${scene.id}${v ? "b" : "a"}-`));
  return img;
}));
let imagesReady = 0;
images.flat().forEach((img) => { img.onload = () => { imagesReady++; draw(); }; });

// --- suara: osilator WebAudio, tanpa berkas
let audioCtx = null;
function tone(freq, dur, type = "sine", gain = 0.12, when = 0) {
  if (state.muted) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const t = audioCtx.currentTime + when;
    const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
    osc.type = type; osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g).connect(audioCtx.destination); osc.start(t); osc.stop(t + dur);
  } catch { /* audio opsional */ }
}
const sfx = {
  found: () => { tone(880, 0.16); tone(1318, 0.22, "sine", 0.1, 0.08); },
  miss: () => tone(180, 0.2, "triangle", 0.14),
  hint: () => tone(1046, 0.18, "sine", 0.08),
  clear: () => [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.24, "sine", 0.11, i * 0.11)),
};

function scene() { return SCENES[state.scene]; }
function remaining() { return scene().diffs.length - state.found.size; }
function fmtTime(s) { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }
function say(msg, ms = 2200) { state.message = msg; state.messageUntil = performance.now() + ms; }

function startScene(i, restarting = false) {
  state.scene = i; state.found = new Set(); state.combo = 0;
  state.timeLeft = 150; state.phase = "play"; state.hintIdx = -1;
  if (restarting) state.score = state.levelStartScore;
  else state.levelStartScore = state.score;
  say(`${SCENES[i].title} — find ${SCENES[i].diffs.length} differences!`, 2600);
  draw();
}

// Klik pada panel: cari perbedaan terdekat yang bbox-nya memuat titik.
function pick(panel, x, y) {
  let best = -1, bestDist = Infinity;
  scene().diffs.forEach((d, i) => {
    if (Math.abs(x - d.x) <= d.w / 2 + 14 && Math.abs(y - d.y) <= d.h / 2 + 14) {
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist < bestDist) { bestDist = dist; best = i; }
    }
  });
  return best;
}

function mark(panel, x, y) {
  if (state.phase !== "play") return;
  const i = pick(panel, x, y);
  if (i >= 0 && state.found.has(i)) { say("Already found — free."); draw(); return; }
  if (i >= 0) {
    state.found.add(i); state.combo++;
    const gain = 100 + (state.combo - 1) * 20;
    state.score += gain; sfx.found();
    say(`Found! ${scene().diffs[i].label} (+${gain})`);
    if (remaining() === 0) {
      const bonus = Math.ceil(state.timeLeft) * 2;
      state.score += bonus; sfx.clear();
      if (state.scene === SCENES.length - 1) { state.phase = "won"; }
      else { state.phase = "clear"; setTimeout(() => { if (state.phase === "clear") startScene(state.scene + 1); }, shot ? 0 : 2400); }
      say(`Scene clear! Time bonus +${bonus}`, 4000);
    }
  } else {
    state.mistakes++; state.combo = 0;
    state.score = Math.max(0, state.score - 25);
    state.timeLeft = Math.max(0, state.timeLeft - 5);
    sfx.miss(); say("Miss! −25 points, −5 seconds");
    if (state.timeLeft <= 0) state.phase = "lost";
  }
  draw();
}

function useHint() {
  if (state.phase !== "play") return;
  const left = scene().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!left.length) return;
  state.hintIdx = left[0]; state.hintUntil = performance.now() + 2600;
  state.score = Math.max(0, state.score - 50); sfx.hint();
  say("Hint: pulsing ring on both panels (−50)");
  draw();
}

function grade() {
  if (state.score >= 8800) return "S";
  if (state.score >= 7800) return "A";
  if (state.score >= 6500) return "B";
  return "C";
}

function rr(x, y, w, h, r, fill) {
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
}
function text(str, x, y, size, fill, align = "center", weight = "bold") {
  ctx.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  ctx.fillStyle = fill; ctx.textAlign = align; ctx.textBaseline = "middle";
  ctx.fillText(str, x, y);
}

function drawMarker(panel, d, n) {
  const cx = PANEL_X[panel] + d.x, cy = PANEL_Y + d.y;
  const r = Math.max(d.w, d.h) / 2 + 10;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = GOLD; ctx.lineWidth = 7; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  const bx = cx + r * 0.72, by = cy - r * 0.72;
  ctx.beginPath(); ctx.arc(bx, by, 17, 0, Math.PI * 2);
  ctx.fillStyle = RED; ctx.fill(); ctx.strokeStyle = CREAM; ctx.lineWidth = 3; ctx.stroke();
  text(String(n), bx, by + 1, 20, CREAM);
}

function draw() {
  ctx.fillStyle = INK; ctx.fillRect(0, 0, W, H);
  // HUD atas
  ctx.fillStyle = "#2a1608"; ctx.fillRect(0, 0, W, HUD);
  text("MORNING MARKET COFFEE STALL", 24, 32, 24, GOLD, "left");
  
  // Counter sisa raksasa di tengah-kanan
  rr(742, 6, 210, 52, 14, RED);
  text(`LEFT ${remaining()}`, 847, 33, 38, CREAM);
  text(`⏱ ${fmtTime(state.timeLeft)}`, 1030, 32, 30, state.timeLeft <= 20 ? "#ff8a70" : CREAM);
  text(`★ ${state.score}`, 1180, 32, 28, GOLD);
  // Panel
  for (let panel = 0; panel < 2; panel++) {
    const x = PANEL_X[panel];
    ctx.save();
    ctx.beginPath(); ctx.roundRect(x, PANEL_Y, PANEL_W, PANEL_H, 14); ctx.clip();
    const img = images[state.scene][panel];
    if (img.complete && img.naturalWidth) ctx.drawImage(img, x, PANEL_Y, PANEL_W, PANEL_H);
    else { ctx.fillStyle = "#f6c177"; ctx.fillRect(x, PANEL_Y, PANEL_W, PANEL_H); }
    ctx.restore();
    ctx.beginPath(); ctx.roundRect(x, PANEL_Y, PANEL_W, PANEL_H, 14);
    ctx.strokeStyle = GOLD; ctx.lineWidth = 4; ctx.stroke();
    text(panel === 0 ? "A" : "B", x + 30, PANEL_Y + 30, 26, INK);
    // Penanda ketemu
    [...state.found].forEach((i) => drawMarker(panel, scene().diffs[i], i + 1));
    // Petunjuk berdenyut
    if (state.hintIdx >= 0 && performance.now() < state.hintUntil && !state.found.has(state.hintIdx)) {
      const d = scene().diffs[state.hintIdx];
      const pulse = 8 + Math.sin(performance.now() / 140) * 6;
      ctx.beginPath(); ctx.arc(x + d.x, PANEL_Y + d.y, Math.max(d.w, d.h) / 2 + 16 + pulse, 0, Math.PI * 2);
      ctx.strokeStyle = TEAL; ctx.lineWidth = 6; ctx.setLineDash([14, 10]); ctx.stroke(); ctx.setLineDash([]);
    }
  }
  // Reticle keyboard
  if (state.showReticle && state.phase === "play") {
    const cx = PANEL_X[state.reticle.panel] + state.reticle.x, cy = PANEL_Y + state.reticle.y;
    ctx.strokeStyle = RED; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(cx, cy, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 38, cy); ctx.lineTo(cx - 14, cy); ctx.moveTo(cx + 14, cy); ctx.lineTo(cx + 38, cy);
    ctx.moveTo(cx, cy - 38); ctx.lineTo(cx, cy - 14); ctx.moveTo(cx, cy + 14); ctx.lineTo(cx, cy + 38);
    ctx.stroke();
  }
  // Bar bawah: pesan + bantuan
  ctx.fillStyle = "#2a1608"; ctx.fillRect(0, 740, W, 60);
  const msg = performance.now() < state.messageUntil ? state.message : scene().sub;
  text(msg, 24, 762, 24, CREAM, "left");
  const foundNames = [...state.found].sort((a, b) => a - b)
    .map((i) => `${i + 1} ${scene().diffs[i].label.split(" /")[0]}`).join("  ·  ");
  text(state.found.size ? `Found: ${foundNames}` : "Found: —", 24, 788, 17, GOLD, "left", "normal");
  for (let i = 0; i < SCENES.length; i++) {
    ctx.beginPath(); ctx.arc(545 + i * 36, 32, 12, 0, Math.PI * 2);
    ctx.fillStyle = i < state.scene ? TEAL : i === state.scene ? GOLD : "#5a3a22"; ctx.fill();
    text(String(i + 1), 545 + i * 36, 33, 14, i === state.scene ? INK : CREAM);
  }
  if (state.combo >= 2) text(`COMBO x${state.combo}`, 847, 57, 15, GOLD);
  text("Click a difference · H hint · R restart · P pause · arrows+Enter", 1256, 770, 20, "#d9b98a", "right", "normal");
  // Overlay fase
  if (state.phase === "clear" || state.phase === "won" || state.phase === "lost" || state.phase === "paused") {
    ctx.fillStyle = "rgba(42,22,8,0.72)"; ctx.fillRect(0, HUD, W, H - HUD);
    const lines = {
      clear: [`${scene().title} clear!`, `Score ${state.score} — next scene…`],
      won: [`Stall closed, all found! Grade ${grade()}`, `Final score ${state.score} · ${state.mistakes} misses · Enter to play again`],
      lost: ["Time up — the coffee went cold.", `Score ${state.score} · R retries this scene`],
      paused: ["Paused — take a sip.", "P to resume"],
    }[state.phase];
    rr(340, 320, 600, 170, 24, CREAM);
    text(lines[0], 640, 378, 40, INK);
    text(lines[1], 640, 434, 26, "#6b3f1f", "center", "normal");
  }
}

function tick(now) {
  const dt = Math.min(0.1, (now - state.lastTick) / 1000);
  state.lastTick = now;
  if (!shot && state.phase === "play") {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) { state.timeLeft = 0; state.phase = "lost"; }
    draw();
  } else if (state.hintIdx >= 0 && performance.now() < state.hintUntil) draw();
  requestAnimationFrame(tick);
}

canvas.addEventListener("pointerdown", (ev) => {
  const rect = canvas.getBoundingClientRect();
  const x = (ev.clientX - rect.left) * (W / rect.width);
  const y = (ev.clientY - rect.top) * (H / rect.height);
  for (let panel = 0; panel < 2; panel++) {
    const lx = x - PANEL_X[panel], ly = y - PANEL_Y;
    if (lx >= 0 && lx <= PANEL_W && ly >= 0 && ly <= PANEL_H) { mark(panel, lx, ly); return; }
  }
});

window.addEventListener("keydown", (ev) => {
  const k = ev.key.toLowerCase();
  if (k === "h") useHint();
  else if (k === "r") startScene(state.scene, true);
  else if (k === "p") { state.phase = state.phase === "paused" ? "play" : (state.phase === "play" ? "paused" : state.phase); draw(); }
  else if (k === "m") state.muted = !state.muted;
  else if (k === "enter" && state.phase === "won") { state.score = 0; state.mistakes = 0; startScene(0); }
  else if (k === "enter") { state.showReticle = true; mark(state.reticle.panel, state.reticle.x, state.reticle.y); }
  else if (k === "tab") { ev.preventDefault(); state.reticle.panel = 1 - state.reticle.panel; state.showReticle = true; draw(); }
  else if (k.startsWith("arrow")) {
    ev.preventDefault(); state.showReticle = true;
    const step = ev.shiftKey ? 8 : 28;
    if (k === "arrowleft") state.reticle.x -= step;
    if (k === "arrowright") state.reticle.x += step;
    if (k === "arrowup") state.reticle.y -= step;
    if (k === "arrowdown") state.reticle.y += step;
    state.reticle.x = Math.max(10, Math.min(PANEL_W - 10, state.reticle.x));
    state.reticle.y = Math.max(10, Math.min(PANEL_H - 10, state.reticle.y));
    draw();
  }
});

// Mode screenshot deterministik: state legal dari engine, timer beku.
if (shot) {
  const presets = {
    cover: { scene: 0, found: [0, 1, 2, 6], score: 460, time: 118 },
    cart: { scene: 1, found: [0, 5], score: 860, time: 104 },
    snacks: { scene: 3, found: [0, 3, 6], score: 2140, time: 96 },
    terrace: { scene: 4, found: [3, 8], score: 2980, time: 121 },
  };
  const pr = presets[shot] || presets.cover;
  state.scene = pr.scene; state.found = new Set(pr.found);
  state.score = pr.score; state.timeLeft = pr.time; state.combo = pr.found.length; state.levelStartScore = pr.score;
  say(`${SCENES[pr.scene].title} — ${remaining()} differences left`, 60000);
}
draw();
requestAnimationFrame(tick);
window.__warung = { state, mark, startScene, useHint, SCENES };
