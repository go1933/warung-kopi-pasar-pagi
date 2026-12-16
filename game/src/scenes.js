// scenes.js — five Morning Market Coffee Stall scenes, drawn entirely as
// SVG from code (no image files). Each scene has exactly 9 macro differences:
// object appears/vanishes, big color change, word change, count change.
// The difference registry (x,y = center, w,h = bbox on the 620x660 panel)
// is the single source every marker, hint and test reads.

export const PANEL_W = 620;
export const PANEL_H = 660;

export const INK = "#38220f";
export const CREAM = "#fff3d6";
const PAPER = "#ffe9bd";

function P(d, f, s, w) {
  return `<path d="${d}" fill="${f}" stroke="${s || INK}" stroke-width="${w || 4}" stroke-linejoin="round" stroke-linecap="round"/>`;
}
function C(x, y, r, f, s, w) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${s || INK}" stroke-width="${w || 4}"/>`;
}
function E(x, y, rx, ry, f, s, w) {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${s || INK}" stroke-width="${w || 4}"/>`;
}
function R(x, y, w, h, rx, f, s, sw) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${s || INK}" stroke-width="${sw || 4}"/>`;
}
function L(x1, y1, x2, y2, color, w) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color || INK}" stroke-width="${w || 4}" stroke-linecap="round"/>`;
}
function T(x, y, str, size, f, anchor) {
  return `<text x="${x}" y="${y}" font-family="Georgia, 'Times New Roman', serif" font-size="${size}" font-weight="bold" fill="${f}" text-anchor="${anchor || "middle"}">${str}</text>`;
}
function grad(p, id, stops) {
  const s = stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("");
  return `<linearGradient id="${p}${id}" x1="0" y1="0" x2="0" y2="1">${s}</linearGradient>`;
}
function shadow(x, y, rx) {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${Math.round(rx * 0.16)}" fill="#000" opacity="0.16"/>`;
}
// Teko enamel besar: badan, cerat, gagang, tutup (bentuk tutup bisa diganti).
function teko(x, y, s, body, lidShape) {
  const lid = lidShape === "tri"
    ? P(`M ${x - 26 * s} ${y - 52 * s} L ${x} ${y - 92 * s} L ${x + 26 * s} ${y - 52 * s} Z`, "#f4b942")
    : E(x, y - 56 * s, 30 * s, 16 * s, "#f4b942") + C(x, y - 74 * s, 9 * s, INK);
  return shadow(x, y + 58 * s, 62 * s)
    + P(`M ${x - 48 * s} ${y + 52 * s} Q ${x - 58 * s} ${y - 30 * s} ${x - 24 * s} ${y - 50 * s} L ${x + 24 * s} ${y - 50 * s} Q ${x + 58 * s} ${y - 30 * s} ${x + 48 * s} ${y + 52 * s} Z`, body)
    + P(`M ${x + 40 * s} ${y - 34 * s} L ${x + 88 * s} ${y - 66 * s} L ${x + 96 * s} ${y - 48 * s} L ${x + 52 * s} ${y - 8 * s} Z`, body)
    + P(`M ${x - 46 * s} ${y - 26 * s} Q ${x - 92 * s} ${y - 6 * s} ${x - 48 * s} ${y + 34 * s}`, "none", INK, 9 * s)
    + E(x - 16 * s, y - 6 * s, 13 * s, 30 * s, "#ffffff", "none", 0).replace('stroke="none" stroke-width="0"', 'opacity="0.35"')
    + lid;
}
// Kucing duduk menghadap penonton, ekor melengkung.
function kucing(x, y, s, fur, belly) {
  return shadow(x, y + 52 * s, 58 * s)
    + P(`M ${x + 34 * s} ${y + 44 * s} Q ${x + 96 * s} ${y + 30 * s} ${x + 84 * s} ${y - 34 * s}`, "none", fur, 15 * s)
    + E(x, y + 18 * s, 44 * s, 40 * s, fur)
    + E(x, y + 30 * s, 24 * s, 26 * s, belly)
    + C(x, y - 34 * s, 34 * s, fur)
    + P(`M ${x - 30 * s} ${y - 52 * s} L ${x - 38 * s} ${y - 92 * s} L ${x - 6 * s} ${y - 66 * s} Z`, fur)
    + P(`M ${x + 30 * s} ${y - 52 * s} L ${x + 38 * s} ${y - 92 * s} L ${x + 6 * s} ${y - 66 * s} Z`, fur)
    + C(x - 13 * s, y - 38 * s, 4.5 * s, INK, "none", 0)
    + C(x + 13 * s, y - 38 * s, 4.5 * s, INK, "none", 0)
    + P(`M ${x - 5 * s} ${y - 24 * s} L ${x + 5 * s} ${y - 24 * s} L ${x} ${y - 17 * s} Z`, "#e2607a", "none", 0)
    + L(x - 34 * s, y - 22 * s, x - 14 * s, y - 20 * s, INK, 2.5 * s)
    + L(x + 34 * s, y - 22 * s, x + 14 * s, y - 20 * s, INK, 2.5 * s)
    + E(x - 30 * s, y + 54 * s, 16 * s, 8 * s, fur)
    + E(x + 30 * s, y + 54 * s, 16 * s, 8 * s, fur);
}
// Stoples kaca berisi kue, tutup warna-warni.
function stoples(x, y, s, lid, isi) {
  let cookies = "";
  for (let i = 0; i < 3; i++) cookies += C(x - 18 * s + i * 18 * s, y + 22 * s - (i % 2) * 20 * s, 13 * s, isi);
  return R(x - 34 * s, y - 38 * s, 68 * s, 92 * s, 14 * s, "#cfe8e2")
    + cookies
    + R(x - 38 * s, y - 56 * s, 76 * s, 22 * s, 9 * s, lid)
    + L(x - 22 * s, y - 26 * s, x - 22 * s, y + 40 * s, "#ffffff", 7 * s);
}
// Gelas kopi dengan uap melengkung.
function gelasKopi(x, y, s, uap) {
  const steam = uap
    ? P(`M ${x - 14 * s} ${y - 52 * s} Q ${x - 26 * s} ${y - 76 * s} ${x - 12 * s} ${y - 98 * s}`, "none", "#ffffff", 6 * s)
      + P(`M ${x + 14 * s} ${y - 52 * s} Q ${x + 26 * s} ${y - 76 * s} ${x + 12 * s} ${y - 98 * s}`, "none", "#ffffff", 6 * s)
    : "";
  return shadow(x, y + 44 * s, 46 * s) + steam
    + P(`M ${x - 36 * s} ${y - 38 * s} L ${x + 36 * s} ${y - 38 * s} L ${x + 28 * s} ${y + 40 * s} L ${x - 28 * s} ${y + 40 * s} Z`, "#eaf6f2")
    + P(`M ${x - 33 * s} ${y - 22 * s} L ${x + 33 * s} ${y - 22 * s} L ${x + 28 * s} ${y + 36 * s} L ${x - 28 * s} ${y + 36 * s} Z`, "#4a2a14", "none", 0)
    + E(x, y - 38 * s, 36 * s, 9 * s, "#7a4a22");
}
// Tandan pisang: n buah melengkung dari satu pangkal.
function pisang(x, y, s, n) {
  let out = L(x, y - 44 * s, x, y - 14 * s, "#5d7a2a", 9 * s);
  for (let i = 0; i < n; i++) {
    const a = -0.72 + i * (1.44 / Math.max(1, n - 1 || 1));
    const dx = Math.sin(a) * 52 * s, dy = Math.cos(a) * 58 * s;
    out += P(`M ${x} ${y - 16 * s} Q ${x + dx * 1.25} ${y + dy * 0.45} ${x + dx} ${y + dy} Q ${x + dx * 0.45} ${y + dy * 0.55} ${x - 6 * s} ${y - 6 * s} Z`, i % 2 ? "#f7c948" : "#ffd95e");
  }
  return out;
}
// Lampu gantung: menyala (bola kuning + halo) atau padam (bola abu).
function lampuGantung(x, y, s, on) {
  const halo = on ? `<circle cx="${x}" cy="${y}" r="${62 * s}" fill="#ffd95e" opacity="0.35"/>` : "";
  return L(x, 0, x, y - 44 * s, INK, 4) + halo
    + P(`M ${x - 40 * s} ${y - 16 * s} L ${x + 40 * s} ${y - 16 * s} L ${x + 18 * s} ${y - 48 * s} L ${x - 18 * s} ${y - 48 * s} Z`, "#1f6f6b")
    + C(x, y + 8 * s, 26 * s, on ? "#ffe27a" : "#9aa3a8");
}
function burung(x, y, s, f) {
  return P(`M ${x - 26 * s} ${y} Q ${x - 8 * s} ${y - 20 * s} ${x} ${y - 2 * s} Q ${x + 10 * s} ${y - 22 * s} ${x + 28 * s} ${y - 4 * s} Q ${x + 10 * s} ${y + 4 * s} ${x} ${y + 6 * s} Q ${x - 12 * s} ${y + 6 * s} ${x - 26 * s} ${y} Z`, f || INK, "none", 0);
}
function awan(x, y, s, f) {
  return E(x, y, 62 * s, 26 * s, f, "none", 0) + C(x - 34 * s, y - 12 * s, 26 * s, f, "none", 0)
    + C(x + 8 * s, y - 22 * s, 34 * s, f, "none", 0) + C(x + 44 * s, y - 8 * s, 24 * s, f, "none", 0);
}

// ---------------------------------------------------------------- Adegan 1
function paintMejaDepan(b, p) {
  let s = `<defs>${grad(p, "wall", [[0, "#f6c177"], [1, "#e88f4a"]])}${grad(p, "counter", [[0, "#8a5a33"], [1, "#6b3f1f"]])}</defs>`;
  s += R(0, 0, 620, 660, 0, `url(#${p}wall)`, "none", 0);
  // Tenda bergaris di atas
  for (let i = 0; i < 8; i++) s += P(`M ${i * 78} 0 L ${i * 78 + 78} 0 L ${i * 78 + 62} 54 L ${i * 78 + 16} 54 Z`, i % 2 ? "#c94f38" : CREAM);
  s += R(0, 54, 620, 10, 0, INK, "none", 0);
  // Papan menu (perbedaan 2: kata + warna papan)
  s += R(215, 78, 190, 92, 12, b ? "#1f6f6b" : "#38220f") + R(227, 90, 166, 68, 8, "none", PAPER, 3);
  s += T(310, 140, b ? "TEA" : "COFFEE", 40, PAPER);
  // Lampu gantung kiri (perbedaan 1: menyala/padam)
  s += lampuGantung(92, 138, 1.05, !b);
  // Jendela kanan (perbedaan 9: tirai terbuka/tertutup)
  s += R(462, 82, 122, 140, 10, "#bfe3ea");
  if (!b) {
    s += C(545, 118, 22, "#ffd95e") + awan(500, 150, 0.55, "#ffffff")
      + P("M 462 82 L 496 82 L 486 222 L 462 222 Z", "#c94f38") + P("M 584 82 L 550 82 L 560 222 L 584 222 Z", "#c94f38");
  } else {
    s += P("M 462 82 L 523 82 L 513 222 L 462 222 Z", "#c94f38") + P("M 584 82 L 523 82 L 533 222 L 584 222 Z", "#a83e2a")
      + L(523, 82, 523, 222, INK, 4);
  }
  s += L(523, 82, 523, 222, INK, 3) + L(462, 152, 584, 152, INK, 3);
  // Rak stoples (perbedaan 6: stoples ketiga hilang)
  s += R(36, 322, 330, 16, 6, "#6b3f1f");
  s += stoples(92, 262, 0.95, "#c94f38", "#d99a4e") + stoples(186, 262, 0.95, "#1f6f6b", "#b5713a");
  if (!b) s += stoples(280, 262, 0.95, "#f4b942", "#e8b96a");
  else s += R(252, 296, 58, 26, 6, "#8a5a33"); // nampan kosong
  // Tandan pisang gantung (perbedaan 5: 5 -> 3)
  s += pisang(392, 262, 1.05, b ? 3 : 5);
  // Hiasan: untaian cabai + bawang di kanan rak
  for (let i = 0; i < 4; i++) s += E(556, 262 + i * 30, 13, 20, i % 2 ? "#d63c2a" : "#e2603a");
  // Meja counter
  s += R(0, 452, 620, 208, 0, `url(#${p}counter)`, "none", 0) + R(0, 438, 620, 26, 8, "#a06a3a");
  for (let i = 0; i < 6; i++) s += L(20 + i * 104, 486, 20 + i * 104, 640, "#5a3418", 5);
  // Teko besar (perbedaan 3: warna + bentuk tutup)
  s += teko(124, 378, 1.15, b ? "#2a6fb5" : "#c94f38", b ? "tri" : "round");
  // Gelas kopi kedua (tetap) + piring gorengan tengah
  s += gelasKopi(268, 402, 0.9, true);
  s += E(372, 428, 66, 20, "#eaf6f2");
  for (let i = 0; i < 4; i++) s += E(332 + i * 27, 414 - (i % 2) * 12, 24, 16, i % 2 ? "#d99a4e" : "#c47f35");
  // Kucing di counter kanan (perbedaan 4: hilang)
  if (!b) s += kucing(508, 372, 1.0, "#e88f4a", CREAM);
  else s += E(508, 432, 54, 18, "#7a4a22") + R(462, 398, 92, 34, 10, "#a06a3a"); // keranjang kosong
  // Keranjang roti kiri bawah (perbedaan 8: penuh/kosong)
  s += P("M 52 596 L 176 596 L 158 650 L 70 650 Z", "#b5713a");
  if (!b) for (let i = 0; i < 3; i++) s += E(84 + i * 32, 584, 26, 18, i % 2 ? "#e8b96a" : "#d99a4e");
  else s += E(114, 598, 52, 12, "#8a5a33");
  // Gelas kopi depan tengah (perbedaan 7: hilang, tinggal piring)
  s += E(322, 606, 74, 20, "#eaf6f2");
  if (!b) s += gelasKopi(322, 556, 1.1, true);
  // Vas bunga kanan bawah (tetap)
  s += P("M 486 650 L 498 584 L 542 584 L 554 650 Z", "#1f6f6b");
  s += L(520, 584, 496, 528, "#3f7a3a", 6) + L(520, 584, 544, 524, "#3f7a3a", 6) + L(520, 584, 520, 516, "#3f7a3a", 6);
  s += C(494, 520, 20, "#e2607a") + C(546, 516, 20, "#f4b942") + C(520, 504, 22, "#d63c2a");
  return s;
}

// ---------------------------------------------------------------- Adegan 2
function paintGerobak(b, p) {
  let s = `<defs>${grad(p, "sky", [[0, "#ffd9a0"], [0.6, "#ffb877"], [1, "#f29a5c"]])}</defs>`;
  s += R(0, 0, 620, 660, 0, `url(#${p}sky)`, "none", 0);
  s += C(84, 92, 42, "#ffd95e") + awan(250, 74, 0.8, "#fff3d6") + awan(520, 60, 0.65, "#fff3d6");
  // Kabel + burung (perbedaan 5: 3 -> 1)
  s += P("M 0 128 Q 310 176 620 118", "none", INK, 3);
  s += burung(392, 138, 1.0);
  if (!b) s += burung(458, 130, 1.0) + burung(522, 124, 0.9);
  // Bangunan latar
  s += R(8, 238, 104, 240, 0, "#b5713a") + P("M 0 238 L 60 188 L 120 238 Z", "#8a4a2a");
  s += R(28, 282, 28, 38, 4, "#ffe9bd") + R(66, 282, 28, 38, 4, "#ffe9bd") + R(28, 356, 28, 38, 4, "#ffe9bd");
  s += R(508, 268, 104, 210, 0, "#9a6a8a") + P("M 500 268 L 560 222 L 620 268 Z", "#6b3f5a");
  s += R(532, 306, 26, 34, 4, "#ffe9bd") + R(572, 306, 26, 34, 4, "#ffe9bd");
  // Pohon kanan (perbedaan 8: buah hilang)
  s += P("M 544 478 L 556 360 L 574 360 L 584 478 Z", "#6b3f1f");
  s += C(564, 300, 66, "#3f7a3a") + C(518, 336, 44, "#4c8a42") + C(606, 340, 42, "#35702f");
  if (!b) for (const [fx, fy] of [[532, 282], [578, 262], [596, 318], [540, 340], [566, 308]]) s += C(fx, fy, 13, "#f28c28");
  // Jalan
  s += R(0, 478, 620, 182, 0, "#7a6a5e", "none", 0) + R(0, 478, 620, 14, 0, "#9a8a7a", "none", 0);
  for (let i = 0; i < 5; i++) s += R(30 + i * 128, 586, 64, 12, 6, "#e8dcc8", "none", 0);
  // Payung gerobak (perbedaan 1: warna bidang besar)
  for (let i = 0; i < 6; i++) {
    const x0 = 96 + i * 72;
    const fill = i === 2 && b ? "#2a6fb5" : i === 3 && b ? "#7ab5e0" : i % 2 ? CREAM : "#c94f38";
    s += P(`M 312 96 L ${x0} 196 Q ${x0 + 36} 220 ${x0 + 72} 196 Z`, fill);
  }
  s += L(312, 96, 312, 330, "#6b3f1f", 8) + C(312, 88, 12, "#f4b942");
  // Badan gerobak
  s += shadow(312, 566, 220);
  s += R(128, 330, 368, 150, 14, "#1f6f6b") + R(128, 330, 368, 34, 14, "#175550");
  // Papan nama (perbedaan 6: kata)
  s += R(222, 386, 180, 66, 10, PAPER) + T(312, 434, b ? "SOUP" : "COFFEE", 40, "#38220f");
  // Etalase kaca + stoples di atas gerobak
  s += R(150, 252, 150, 82, 10, "#cfe8e2") + stoples(196, 292, 0.62, "#c94f38", "#d99a4e") + stoples(258, 292, 0.62, "#f4b942", "#b5713a");
  // Teko di gerobak (perbedaan 7: hilang)
  if (!b) s += teko(410, 288, 0.72, "#c94f38", "round");
  else s += gelasKopi(410, 306, 0.7, false);
  // Roda besar (perbedaan 2: jari-jari -> solid)
  s += C(196, 522, 56, "#5a4632");
  if (!b) {
    s += C(196, 522, 44, "#e8dcc8");
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; s += L(196, 522, 196 + Math.cos(a) * 44, 522 + Math.sin(a) * 44, "#6b3f1f", 6); }
  } else s += C(196, 522, 30, "#8a6a4a");
  s += C(196, 522, 13, "#f4b942");
  s += C(438, 538, 34, "#5a4632") + C(438, 538, 22, "#e8dcc8") + C(438, 538, 9, "#f4b942");
  // Ember kiri (perbedaan 4: hilang, ganti karung)
  if (!b) s += P("M 44 512 L 116 512 L 106 592 L 54 592 Z", "#2a6fb5") + E(80, 512, 36, 11, "#7ab5e0") + P("M 48 512 Q 80 462 112 512", "none", INK, 5);
  else s += P("M 48 592 Q 44 520 80 508 Q 116 520 112 592 Z", "#c9a86a") + L(56, 540, 104, 540, "#a8854e", 6);
  // Kucing bawah gerobak (perbedaan 9: hilang)
  if (!b) s += kucing(322, 548, 0.82, "#4a4a55", "#e8e8ee");
  // Bangku panjang kanan (perbedaan 3: hilang)
  if (!b) {
    s += R(448, 524, 152, 20, 8, "#a06a3a") + R(462, 544, 16, 52, 5, "#6b3f1f") + R(572, 544, 16, 52, 5, "#6b3f1f")
      + R(448, 478, 152, 16, 8, "#a06a3a") + R(458, 494, 12, 32, 4, "#6b3f1f") + R(580, 494, 12, 32, 4, "#6b3f1f");
  } else s += E(524, 592, 70, 14, "#6a5a4e");
  return s;
}

// ---------------------------------------------------------------- Adegan 3
function paintInterior(b, p) {
  let s = `<defs>${grad(p, "wall", [[0, "#2e7d78"], [1, "#1f5a56"]])}${grad(p, "floor", [[0, "#a06a3a"], [1, "#7a4a22"]])}</defs>`;
  s += R(0, 0, 620, 500, 0, `url(#${p}wall)`, "none", 0);
  s += R(0, 500, 620, 160, 0, `url(#${p}floor)`, "none", 0);
  for (let i = 0; i < 7; i++) s += L(i * 96 - 40, 660, i * 96 + 60, 500, "#6b3f1f", 4);
  // Kipas langit-langit (perbedaan 2: 3 -> 4 bilah)
  s += L(196, 0, 196, 58, INK, 7);
  const blades = b ? 4 : 3;
  for (let i = 0; i < blades; i++) {
    const a = (i / blades) * Math.PI * 2 + 0.4;
    const bx = 196 + Math.cos(a) * 84, by = 74 + Math.sin(a) * 26;
    s += E(bx, by, 52, 17, "#e8b96a").replace("<ellipse", `<ellipse transform="rotate(${Math.round(Math.sin(a) * 18)} ${bx} ${by})"`);
  }
  s += C(196, 74, 20, "#8a5a33");
  // Jam dinding (perbedaan 1: posisi jarum besar)
  s += C(502, 128, 56, CREAM) + C(502, 128, 46, "none", "#c94f38", 5);
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; s += C(502 + Math.sin(a) * 38, 128 - Math.cos(a) * 38, 3.5, INK, "none", 0); }
  if (!b) s += L(502, 128, 502, 92, INK, 8) + L(502, 128, 528, 146, "#c94f38", 8); // ~06.00
  else s += L(502, 128, 502, 92, INK, 8) + L(502, 128, 502, 158, "#c94f38", 8); // 12.30 arah berlawanan
  s += C(502, 128, 7, INK, "none", 0);
  // Kalender (perbedaan 4: angka + warna)
  s += R(288, 128, 92, 118, 8, PAPER) + R(288, 128, 92, 34, 8, b ? "#2a6fb5" : "#c94f38");
  s += T(334, 222, b ? "25" : "16", 58, "#38220f") + T(334, 154, "DEC", 22, "#fff3d6");
  // Jendela kiri + tanaman (perbedaan 6: bunga hilang) — jendela di kanan bawah jam
  s += R(438, 238, 140, 150, 10, "#ffe3ae") + C(540, 278, 24, "#ffd95e") + awan(492, 330, 0.6, "#ffffff");
  s += L(508, 238, 508, 388, INK, 4) + L(438, 313, 578, 313, INK, 4);
  s += P("M 486 442 L 496 396 L 536 396 L 546 442 Z", "#c94f38");
  s += C(516, 378, 26, "#3f7a3a") + C(492, 392, 18, "#4c8a42") + C(540, 392, 18, "#35702f");
  if (!b) s += C(506, 366, 11, "#e2607a") + C(538, 360, 11, "#d63c2a") + C(522, 388, 11, "#f4b942");
  // Radio di rak kiri (perbedaan 3: hilang, ganti tumpukan buku)
  s += R(28, 356, 210, 15, 6, "#6b3f1f");
  if (!b) {
    s += R(52, 276, 128, 82, 14, "#c94f38") + C(88, 317, 26, "#38220f") + C(88, 317, 15, "#e8b96a")
      + R(126, 292, 42, 20, 6, "#ffe9bd") + C(136, 336, 9, "#f4b942") + C(160, 336, 9, "#f4b942")
      + L(168, 276, 222, 220, INK, 5) + C(222, 220, 6, INK, "none", 0);
  } else {
    s += R(58, 322, 110, 34, 6, "#2a6fb5") + R(68, 290, 92, 32, 6, "#f4b942") + R(78, 260, 74, 30, 6, "#3f7a3a");
  }
  // Rak stoples tengah (perbedaan 8: satu hilang)
  s += R(258, 428, 230, 15, 6, "#6b3f1f");
  s += stoples(300, 374, 0.8, "#c94f38", "#d99a4e") + stoples(378, 374, 0.8, "#1f6f6b", "#b5713a");
  if (!b) s += stoples(456, 374, 0.8, "#f4b942", "#e8b96a");
  // Meja + kursi tengah (perbedaan 5: kursi hilang)
  s += shadow(300, 628, 150);
  s += E(300, 516, 118, 26, "#a06a3a") + R(288, 516, 24, 96, 8, "#6b3f1f") + E(300, 620, 62, 14, "#6b3f1f");
  s += gelasKopi(262, 478, 0.85, true) + teko(348, 472, 0.62, "#1f6f6b", "round");
  s += R(126, 524, 16, 92, 6, "#6b3f1f") + R(186, 524, 16, 92, 6, "#6b3f1f") + R(112, 524, 100, 18, 8, "#a06a3a");
  if (!b) {
    s += R(118, 452, 18, 74, 8, "#8a5a33") + R(186, 452, 18, 74, 8, "#8a5a33")
      + R(118, 452, 86, 18, 8, "#8a5a33") + R(118, 488, 86, 16, 8, "#8a5a33");
  }
  // Lampu meja kanan (perbedaan 7: menyala/padam)
  s += R(452, 560, 110, 16, 7, "#6b3f1f") + R(464, 576, 14, 66, 5, "#6b3f1f") + R(536, 576, 14, 66, 5, "#6b3f1f");
  if (!b) s += `<circle cx="507" cy="492" r="58" fill="#ffd95e" opacity="0.35"/>`;
  s += L(507, 560, 507, 508, INK, 7)
    + P("M 462 508 L 552 508 L 528 448 L 486 448 Z", b ? "#8a8f96" : "#f4b942")
    + C(507, 516, 13, b ? "#9aa3a8" : "#ffe27a");
  // Karpet + kucing tidur kiri bawah (perbedaan 9: hilang)
  s += E(150, 618, 128, 34, "#c94f38") + E(150, 618, 96, 24, "#e88f4a", "none", 0);
  if (!b) {
    s += E(150, 600, 62, 30, "#e8e2d4") + C(204, 588, 26, "#e8e2d4")
      + P("M 188 570 L 184 546 L 204 560 Z", "#e8e2d4") + P("M 216 568 L 224 546 L 232 566 Z", "#e8e2d4")
      + P("M 92 606 Q 72 592 78 566", "none", "#e8e2d4", 13)
      + P("M 192 590 Q 200 596 208 590", "none", INK, 3.5)
      + T(108, 578, "z z", 28, "#ffe9bd");
  }
  return s;
}

// ---------------------------------------------------------------- Adegan 4
function gorengan(x, y, s, kind, f) {
  if (kind === "tri") return P(`M ${x - 52 * s} ${y + 38 * s} L ${x} ${y - 46 * s} L ${x + 52 * s} ${y + 38 * s} Z`, f);
  if (kind === "round") return C(x, y, 46 * s, f) + C(x - 16 * s, y - 12 * s, 9 * s, "#3f7a3a", "none", 0) + C(x + 18 * s, y + 8 * s, 9 * s, "#e2603a", "none", 0);
  if (kind === "sheet") return R(x - 58 * s, y - 34 * s, 116 * s, 68 * s, 20 * s, f) + C(x - 24 * s, y, 8 * s, "#fff3d6", "none", 0) + C(x + 20 * s, y - 10 * s, 8 * s, "#fff3d6", "none", 0);
  // pisang goreng: lonjong miring
  return E(x, y, 58 * s, 30 * s, f).replace("<ellipse", `<ellipse transform="rotate(-18 ${x} ${y})"`);
}
function paintEtalase(b, p) {
  let s = `<defs>${grad(p, "glass", [[0, "#dff2ec"], [1, "#b7ddd2"]])}${grad(p, "wood", [[0, "#8a5a33"], [1, "#6b3f1f"]])}</defs>`;
  s += R(0, 0, 620, 660, 0, "#f6c177", "none", 0);
  // Papan atas etalase + lampu (perbedaan 9: satu bohlam padam)
  s += R(24, 36, 572, 74, 16, "#1f6f6b") + T(310, 88, "HOT SNACKS", 44, "#fff3d6");
  s += L(96, 110, 96, 140, INK, 4) + L(524, 110, 524, 140, INK, 4);
  s += C(96, 162, 24, "#ffe27a") + `<circle cx="96" cy="162" r="44" fill="#ffd95e" opacity="0.3"/>`;
  if (!b) s += C(524, 162, 24, "#ffe27a") + `<circle cx="524" cy="162" r="44" fill="#ffd95e" opacity="0.3"/>`;
  else s += C(524, 162, 24, "#9aa3a8");
  // Kotak kaca
  s += R(36, 196, 548, 360, 18, `url(#${p}glass)`);
  s += R(36, 368, 548, 14, 6, "#8a5a33", "none", 0);
  // Rak atas: pisang goreng (perbedaan 1: 4 -> 2), bakwan (2: hilang), tahu (3: bentuk)
  s += E(140, 348, 96, 18, "#eaf6f2");
  s += gorengan(104, 316, 0.95, "banana", "#d99a4e") + gorengan(176, 322, 0.95, "banana", "#c47f35");
  if (!b) s += gorengan(122, 272, 0.95, "banana", "#e8b96a") + gorengan(186, 268, 0.9, "banana", "#d99a4e");
  s += E(322, 348, 84, 18, "#eaf6f2");
  if (!b) s += gorengan(322, 292, 1.15, "round", "#c47f35");
  else s += E(322, 336, 52, 12, "#cfe0da");
  s += E(500, 348, 88, 18, "#eaf6f2");
  s += gorengan(500, 296, 1.1, b ? "round" : "tri", b ? "#d99a4e" : "#e8d9ae");
  // Rak bawah: tempe mendoan (perbedaan 8: 3 -> 5 lembar menumpuk lebih tinggi)
  s += E(140, 532, 96, 18, "#eaf6f2");
  const sheets = b ? 5 : 3;
  for (let i = 0; i < sheets; i++) s += gorengan(140, 500 - i * 21, 0.95, "sheet", i % 2 ? "#e8b96a" : "#d99a4e");
  // Tag harga (perbedaan 7: angka)
  s += L(322, 382, 322, 404, INK, 4) + R(258, 404, 128, 74, 12, b ? "#2a6fb5" : "#c94f38")
    + T(322, 456, b ? "2K" : "5K", 48, "#fff3d6");
  // Capitan kanan (perbedaan 5: hilang)
  if (!b) {
    s += P("M 500 420 L 556 520 L 534 532 L 486 436 Z", "#b8c4cc") + P("M 548 420 L 506 528 L 484 516 L 524 410 Z", "#93a5b1")
      + C(522, 424, 14, "#6b7a85");
  } else s += E(520, 528, 62, 16, "#cfe0da");
  // Meja bawah etalase
  s += R(0, 556, 620, 104, 0, `url(#${p}wood)`, "none", 0) + R(0, 556, 620, 16, 0, "#a06a3a", "none", 0);
  // Tumpukan piring kiri (perbedaan 6: 3 -> 1)
  const plates = b ? 1 : 3;
  for (let i = 0; i < plates; i++) s += E(128, 630 - i * 22, 72, 17, "#eaf6f2");
  // Mangkuk sambal tengah (perbedaan 4: merah+cabai -> hijau)
  s += shadow(322, 640, 80);
  s += P("M 244 584 L 400 584 Q 392 642 322 642 Q 252 642 244 584 Z", "#1f6f6b");
  s += E(322, 584, 78, 20, b ? "#3f7a3a" : "#d63c2a");
  if (!b) for (const [cx, cy] of [[286, 578], [322, 570], [358, 578]]) s += P(`M ${cx - 16} ${cy} Q ${cx} ${cy - 22} ${cx + 18} ${cy - 4} Q ${cx} ${cy + 8} ${cx - 16} ${cy} Z`, "#e2603a");
  else for (const [cx, cy] of [[290, 580], [330, 574], [362, 582]]) s += C(cx, cy, 10, "#7ab648", "none", 0);
  // Gelas teh kanan bawah (tetap)
  s += P("M 478 566 L 546 566 L 536 644 L 488 644 Z", "#eaf6f2")
    + P("M 482 584 L 542 584 L 536 640 L 488 640 Z", "#b5713a", "none", 0)
    + L(528, 566, 556, 512, "#c94f38", 9);
  // Pantulan kaca diagonal
  s += P("M 90 556 L 250 196 L 330 196 L 170 556 Z", "#ffffff", "none", 0).replace('stroke="none" stroke-width="0"', 'opacity="0.14"');
  return s;
}

// ---------------------------------------------------------------- Adegan 5
function sepeda(x, y, s) {
  // Sepeda sederhana: dua roda berjari-jari, rangka segitiga, sadel, setang, keranjang.
  let out = shadow(x, y + 62 * s, 104 * s);
  for (const wx of [x - 72 * s, x + 72 * s]) {
    out += C(wx, y + 28 * s, 40 * s, "none", INK, 7 * s) + C(wx, y + 28 * s, 7 * s, "#f4b942");
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 4;
      out += L(wx - Math.cos(a) * 38 * s, y + 28 * s - Math.sin(a) * 38 * s,
               wx + Math.cos(a) * 38 * s, y + 28 * s + Math.sin(a) * 38 * s, "#8a6a4a", 3 * s);
    }
  }
  out += L(x - 72 * s, y + 28 * s, x - 18 * s, y - 34 * s, "#c94f38", 8 * s)
    + L(x - 18 * s, y - 34 * s, x + 44 * s, y - 30 * s, "#c94f38", 8 * s)
    + L(x + 44 * s, y - 30 * s, x + 72 * s, y + 28 * s, "#c94f38", 8 * s)
    + L(x - 18 * s, y - 34 * s, x + 6 * s, y + 28 * s, "#c94f38", 8 * s)
    + L(x + 6 * s, y + 28 * s, x - 72 * s, y + 28 * s, "#c94f38", 6 * s)
    + L(x + 6 * s, y + 28 * s, x + 44 * s, y - 30 * s, "#c94f38", 6 * s)
    + C(x + 6 * s, y + 28 * s, 11 * s, "#38220f")
    + R(x - 42 * s, y - 48 * s, 48 * s, 13 * s, 6 * s, "#6b3f1f")
    + P(`M ${x + 44 * s} ${y - 30 * s} L ${x + 58 * s} ${y - 56 * s} M ${x + 40 * s} ${y - 58 * s} Q ${x + 62 * s} ${y - 66 * s} ${x + 74 * s} ${y - 52 * s}`, "none", INK, 7 * s)
    + P(`M ${x + 52 * s} ${y - 34 * s} L ${x + 96 * s} ${y - 34 * s} L ${x + 88 * s} ${y + 2 * s} L ${x + 60 * s} ${y + 2 * s} Z`, "#b5713a")
    + C(x + 74 * s, y - 42 * s, 13 * s, "#e2607a") + C(x + 58 * s, y - 44 * s, 11 * s, "#f4b942");
  return out;
}

function paintTerasSenja(b, p) {
  let s = `<defs>${grad(p, "dusk", [[0, "#7a4a8a"], [0.45, "#e2603a"], [0.75, "#f6a04a"], [1, "#ffd9a0"]])}`
    + `${grad(p, "deck", [[0, "#8a5a33"], [1, "#5f3a1c"]])}</defs>`;
  s += R(0, 0, 620, 660, 0, `url(#${p}dusk)`, "none", 0);
  // Perbedaan 1: matahari terbenam vs bulan sabit + bintang
  if (!b) {
    s += `<circle cx="100" cy="105" r="66" fill="#ffd95e" opacity="0.35"/>` + C(100, 105, 48, "#ffe27a");
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4;
      s += L(100 + Math.cos(a) * 58, 105 + Math.sin(a) * 58, 100 + Math.cos(a) * 74, 105 + Math.sin(a) * 74, "#ffd95e", 7);
    }
  } else {
    s += P("M 128 52 Q 66 105 128 158 Q 84 105 128 52 Z", "#fff3d6");
    for (const [sx, sy] of [[52, 58], [150, 66], [44, 150], [158, 146]]) {
      s += P(`M ${sx} ${sy - 13} L ${sx + 4} ${sy - 4} L ${sx + 13} ${sy} L ${sx + 4} ${sy + 4} L ${sx} ${sy + 13} L ${sx - 4} ${sy + 4} L ${sx - 13} ${sy} L ${sx - 4} ${sy - 4} Z`, "#fff3d6", "none", 0);
    }
  }
  // Gunung + atap rumah latar
  s += P("M 0 330 L 130 218 L 248 300 L 360 205 L 492 308 L 620 232 L 620 400 L 0 400 Z", "#5a3a5e", "none", 0);
  s += P("M 0 372 L 110 300 L 228 362 L 350 292 L 470 366 L 620 306 L 620 430 L 0 430 Z", "#3e2a44", "none", 0);
  for (const [hx, hy] of [[70, 352], [268, 338], [452, 356]]) {
    s += R(hx, hy, 54, 40, 3, "#2e1f33", "none", 0) + P(`M ${hx - 6} ${hy} L ${hx + 27} ${hy - 24} L ${hx + 60} ${hy} Z`, "#241828", "none", 0)
      + R(hx + 10, hy + 12, 13, 15, 2, "#ffd95e", "none", 0) + R(hx + 32, hy + 12, 13, 15, 2, "#ffe9bd", "none", 0);
  }
  // Lantai teras + pagar
  s += R(0, 430, 620, 230, 0, `url(#${p}deck)`, "none", 0);
  for (let i = 0; i < 6; i++) s += L(0, 462 + i * 36, 620, 462 + i * 36, "#4c2c12", 4);
  s += R(0, 414, 620, 14, 6, "#4c2c12", "none", 0);
  for (let i = 0; i < 11; i++) s += R(14 + i * 58, 386, 11, 44, 5, "#5f3a1c", "none", 0);
  // Perbedaan 2: untaian lampu 5 menyala vs 2 menyala
  s += P("M 178 58 Q 310 118 442 58", "none", INK, 4);
  const bulbX = [206, 258, 310, 362, 414];
  bulbX.forEach((bx, i) => {
    const by = 82 + Math.round(26 * (1 - Math.abs(i - 2) / 2.4));
    const lit = !b || i === 0 || i === 4;
    if (lit) s += `<circle cx="${bx}" cy="${by + 16}" r="27" fill="#ffd95e" opacity="0.35"/>`;
    s += L(bx, by - 8, bx, by + 2, INK, 4) + C(bx, by + 16, lit ? 15 : 11, lit ? "#ffe27a" : "#8a8f96");
  });
  // Perbedaan 3: papan oval BUKA vs papan persegi SENJA
  s += L(515, 0, 515, 66, INK, 5);
  if (!b) s += E(515, 115, 76, 50, "#1f6f6b") + E(515, 115, 64, 39, "none", PAPER, 3) + T(515, 132, "OPEN", 38, PAPER);
  else s += R(441, 68, 148, 94, 10, "#38220f") + R(453, 80, 124, 70, 7, "none", PAPER, 3) + T(515, 128, "DUSK", 38, PAPER);
  // Pohon pisang kanan (perbedaan 5: tandan buah hilang)
  s += P("M 540 452 Q 528 340 544 238 L 562 238 Q 556 350 572 452 Z", "#4c7a35");
  for (const [lx, ly, rot] of [[486, 214, -32], [548, 188, -6], [606, 218, 30], [500, 252, -52], [600, 262, 52]]) {
    s += E(lx, ly, 66, 20, "#3f7a3a").replace("<ellipse", `<ellipse transform="rotate(${rot} ${lx} ${ly})"`);
  }
  if (!b) s += pisang(520, 292, 1.05, 5);
  // Perbedaan 6: lentera gantung bulat menyala vs persegi padam
  s += L(330, 150, 330, 206, INK, 5);
  if (!b) {
    s += `<circle cx="330" cy="262" r="62" fill="#ffd95e" opacity="0.32"/>`
      + E(330, 262, 42, 54, "#e2603a") + E(330, 262, 24, 54, "none", "#f6a04a", 4)
      + R(306, 200, 48, 14, 6, "#38220f") + R(306, 310, 48, 14, 6, "#38220f") + C(330, 262, 15, "#ffe27a", "none", 0);
  } else {
    s += R(292, 214, 76, 96, 8, "#8a8f96") + R(306, 200, 48, 14, 6, "#38220f")
      + L(292, 262, 368, 262, INK, 4) + L(330, 214, 330, 310, INK, 4) + R(306, 310, 48, 14, 6, "#38220f");
  }
  // Perbedaan 4: sepeda vs tumpukan peti
  if (!b) s += sepeda(135, 348, 1.02);
  else {
    s += shadow(135, 411, 106)
      + R(48, 352, 118, 72, 8, "#a06a3a") + L(48, 388, 166, 388, "#6b3f1f", 6) + L(107, 352, 107, 424, "#6b3f1f", 6)
      + R(84, 286, 104, 66, 8, "#b5713a") + L(84, 319, 188, 319, "#6b3f1f", 6)
      + R(150, 368, 82, 56, 8, "#8a5a33") + L(150, 396, 232, 396, "#5f3a1c", 6);
  }
  // Meja teras + kursi
  s += R(96, 486, 16, 92, 7, "#6b3f1f") + R(96, 486, 74, 16, 7, "#8a5a33") + R(104, 544, 66, 15, 7, "#a06a3a")
    + R(110, 559, 14, 62, 6, "#6b3f1f") + R(150, 559, 14, 62, 6, "#6b3f1f");
  s += shadow(318, 640, 168) + E(318, 562, 168, 30, "#a06a3a") + E(318, 554, 168, 30, "#c98a4e")
    + R(304, 576, 28, 58, 9, "#6b3f1f") + E(318, 640, 74, 14, "#6b3f1f");
  // Perbedaan 7: teko merah tutup bulat vs biru tutup segitiga
  s += teko(240, 515, 0.9, b ? "#2a6fb5" : "#c94f38", b ? "tri" : "round");
  // Piring gorengan tetap di tengah meja
  s += E(318, 548, 52, 15, "#eaf6f2");
  for (let i = 0; i < 3; i++) s += E(292 + i * 27, 538 - (i % 2) * 9, 21, 14, i % 2 ? "#d99a4e" : "#c47f35");
  // Perbedaan 8: gelas kopi beruap vs piring kosong
  s += E(405, 552, 52, 15, "#eaf6f2");
  if (!b) s += gelasKopi(405, 508, 0.92, true);
  // Perbedaan 9: kucing vs bantal kosong
  if (!b) s += kucing(528, 556, 0.94, "#38220f", "#e8b96a");
  else s += E(528, 608, 66, 24, "#7a4a8a") + E(528, 598, 52, 20, "#9a6ab0");
  return s;
}

// ------------------------------------------------------------ Registry 5x9
// x,y = pusat perbedaan; w,h = bbox pada koordinat panel 620x660.
// Sisi terpendek setiap bbox >= 64px dan bbox dalam satu adegan tidak
// tumpang tindih (dibuktikan tests/game.test.mjs).
const D = (id, label, x, y, w, h) => ({ id, label, x, y, w, h });

export const SCENES = [
  {
    id: "front-counter", title: "Front Counter", sub: "Morning counter — the first kettle is boiling",
    paint: paintMejaDepan, time: 150,
    diffs: [
      D("lampu", "Hanging lamp lit / dark", 92, 130, 140, 160),
      D("papan-menu", "Menu board COFFEE / TEA", 310, 124, 196, 98),
      D("jendela", "Window curtains open / closed", 523, 152, 128, 146),
      D("stoples", "Third jar present / gone", 280, 262, 82, 124),
      D("pisang", "Banana bunch 5 / 3", 392, 282, 104, 120),
      D("teko", "Red round-lid / blue triangle-lid kettle", 128, 355, 220, 174),
      D("kucing", "Counter cat present / gone", 526, 365, 156, 180),
      D("keranjang-roti", "Bread basket full / empty", 114, 610, 140, 100),
      D("gelas-depan", "Front coffee glass present / gone", 322, 530, 110, 180),
    ],
  },
  {
    id: "coffee-cart", title: "Coffee Cart", sub: "A striped umbrella at the edge of the road",
    paint: paintGerobak, time: 150,
    diffs: [
      D("payung", "Umbrella center red-cream / blue", 312, 148, 152, 132),
      D("burung", "Birds on the wire 3 / 1", 475, 130, 170, 64),
      D("buah-pohon", "Tree fruit present / gone", 555, 305, 120, 130),
      D("teko-gerobak", "Cart kettle / coffee glass", 410, 282, 148, 136),
      D("papan-nama", "Sign COFFEE / SOUP", 312, 419, 188, 74),
      D("ember", "Blue bucket / sack", 80, 535, 90, 160),
      D("roda", "Big wheel spoked / solid", 196, 522, 120, 120),
      D("kucing-gerobak", "Cat under cart present / gone", 335, 540, 140, 150),
      D("bangku", "Long bench present / gone", 524, 540, 160, 140),
    ],
  },
  {
    id: "inside", title: "Inside the Stall", sub: "Fan turning, radio playing",
    paint: paintInterior, time: 150,
    diffs: [
      D("kipas", "Ceiling fan 3 / 4 blades", 196, 68, 280, 110),
      D("jam", "Wall clock hands moved", 502, 128, 120, 120),
      D("kalender", "Calendar 16 / 25", 334, 187, 100, 126),
      D("radio", "Radio / stack of books", 125, 305, 210, 190),
      D("stoples-rak", "Third shelf jar present / gone", 452, 374, 76, 104),
      D("bunga", "Window plant flowers present / gone", 524, 372, 64, 76),
      D("kursi", "Chair with back / backless stool", 162, 490, 120, 90),
      D("lampu-meja", "Table lamp lit / dark", 507, 505, 130, 150),
      D("kucing-tidur", "Sleeping rug cat present / gone", 150, 595, 190, 110),
    ],
  },
  {
    id: "snack-case", title: "Snack Case", sub: "Still hot, fresh from the wok",
    paint: paintEtalase, time: 150,
    diffs: [
      D("bohlam", "Right bulb lit / dark", 524, 162, 104, 104),
      D("pisang-goreng", "Fried bananas 4 / 2", 140, 295, 204, 120),
      D("bakwan", "Veggie fritters present / gone", 322, 295, 120, 130),
      D("tahu", "Tofu triangle / round", 500, 296, 120, 130),
      D("tempe", "Tempeh slices 3 / 5", 140, 465, 140, 170),
      D("tag-harga", "Price tag 5K / 2K", 322, 441, 136, 82),
      D("capitan", "Tongs present / gone", 515, 475, 140, 148),
      D("piring", "Plate stack 3 / 1", 128, 605, 156, 96),
      D("sambal", "Chili sauce red / green", 322, 600, 178, 120),
    ],
  },
  {
    id: "dusk-terrace", title: "Dusk Terrace", sub: "Last coffee before the market closes",
    paint: paintTerasSenja, time: 150,
    diffs: [
      D("matahari", "Sun / crescent moon", 100, 105, 160, 160),
      D("lampu-untai", "String lights 5 / 2 lit", 310, 105, 250, 110),
      D("papan-buka", "Oval OPEN / square DUSK sign", 515, 115, 160, 110),
      D("lentera", "Round lit / square dark lantern", 330, 255, 140, 150),
      D("tandan", "Banana bunch present / gone", 520, 285, 140, 160),
      D("sepeda", "Bicycle / stack of crates", 135, 350, 240, 160),
      D("teko-teras", "Red round-lid / blue triangle-lid kettle", 242, 505, 180, 150),
      D("gelas-teras", "Steaming coffee glass present / gone", 400, 500, 96, 180),
      D("kucing-teras", "Terrace cat present / gone", 535, 555, 170, 180),
    ],
  },
];

/** SVG satu panel adegan; variant false = asli, true = berbeda. */
// Identical foreground dressing in both variants (de-grid): side vines,
// corner crates and a woven rug fringe break the flat band layout without
// touching any difference region's changed pixels.
const DRESSING =
  '<path d="M6 0 Q14 90 6 180 Q14 270 6 360" fill="none" stroke="#4c7a35" stroke-width="5"/>'
  + '<circle cx="12" cy="60" r="9" fill="#5d9142"/><circle cx="10" cy="150" r="11" fill="#4c7a35"/>'
  + '<circle cx="12" cy="245" r="9" fill="#5d9142"/><circle cx="10" cy="335" r="11" fill="#4c7a35"/>'
  + '<path d="M614 0 Q606 90 614 180 Q606 270 614 360" fill="none" stroke="#4c7a35" stroke-width="5"/>'
  + '<circle cx="608" cy="60" r="9" fill="#5d9142"/><circle cx="610" cy="150" r="11" fill="#4c7a35"/>'
  + '<circle cx="608" cy="245" r="9" fill="#5d9142"/><circle cx="610" cy="335" r="11" fill="#4c7a35"/>'
  + '<rect x="0" y="646" width="620" height="14" fill="#8a3b2e"/>'
  + '<path d="M0 646 L40 660 L80 646 L120 660 L160 646 L200 660 L240 646 L280 660 L320 646 L360 660 L400 646 L440 660 L480 646 L520 660 L560 646 L600 660 L620 650 L620 660 L0 660 Z" fill="#c94f38"/>';

export function sceneSvg(scene, variant, prefix) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="620" height="660" viewBox="0 0 620 660" role="img" `
    + `aria-label="${scene.title} ${variant ? "changed version" : "original version"}">${scene.paint(variant, prefix)}${DRESSING}</svg>`;
}

/** Perbedaan yang memuat titik panel (x,y), atau null. Bbox tidak tumpang tindih. */
export function diffAt(scene, x, y) {
  for (const d of scene.diffs) {
    if (Math.abs(x - d.x) <= d.w / 2 && Math.abs(y - d.y) <= d.h / 2) return d;
  }
  return null;
}

/** Alias kompatibilitas: variant "a"/false = asli, "b"/true = berbeda. */
export function sceneSVG(scene, variant, prefix) {
  return sceneSvg(scene, variant === true || variant === "b", prefix);
}
