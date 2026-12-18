"use strict";
// Ícones em linha (monoline) dos sistemas e capas geradas para os jogos.
// Formas genéricas e originais: nenhuma marca, logo ou arte oficial é usada.

function hexRgb(h) { h = h.replace("#", ""); if (h.length === 3) h = h.split("").map(c => c + c).join(""); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function mix(a, b, t) { const x = hexRgb(a), y = hexRgb(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join(""); }

const L = {
  cir: (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`,
  dot: (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" class="f"/>`,
  rect: (x, y, w, h, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`,
  pill: (x, y, w = 26, h = 8, rot = 0) => `<rect class="f" x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" transform="rotate(${rot} ${x} ${y})"/>`,
  cruz: (x, y, s = 1) => { const a = 8 * s, b = 24 * s; return `<path d="M${x - a} ${y - b}h${2 * a}v${b - a}h${b - a}v${2 * a}h${-(b - a)}v${b - a}h${-2 * a}v${-(b - a)}h${-(b - a)}v${-2 * a}h${b - a}z"/>`; },
  p: (d, cls = "") => `<path d="${d}"${cls ? ` class="${cls}"` : ""}/>`
};
function rr(x, y, w, h, r) { return `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`; }
const svg = (inner) => `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" class="ico">${inner}</svg>`;

const ICONE = {
  portatil(o = {}) {
    const w = o.tela || 200, x0 = 200 - w / 2, cx = x0 / 2 + 18, dx = 400 - cx;
    return svg(L.p(rr(18, 66, 364, 168, 46)) + L.rect(x0, 88, w, 124, 12) + L.rect(x0 + 12, 100, w - 24, 100, 6) +
      L.cruz(cx + 2, 150, 1) + L.cir(dx, 128, 9) + L.cir(dx - 22, 150, 9) + L.cir(dx + 22, 150, 9) + L.cir(dx, 172, 9) +
      L.pill(cx, 208, 24, 7) + L.pill(dx, 208, 24, 7));
  },
  gameboy() {
    return svg(L.p("M126 14H274Q292 14 292 32V236Q292 262 270 282Q262 290 244 290H126Q108 290 108 272V32Q108 14 126 14Z") +
      L.rect(124, 30, 152, 112, 12) + L.rect(142, 46, 116, 80, 5) + L.cruz(160, 196, .95) + L.cir(250, 186, 14) + L.cir(222, 206, 14) +
      L.pill(172, 262, 26, 8, -20) + L.pill(204, 262, 26, 8, -20));
  },
  snes() {
    return svg(L.p(rr(30, 96, 340, 118, 58)) + L.cruz(96, 155, 1) + L.cir(304, 128, 12) + L.cir(280, 154, 12) + L.cir(328, 154, 12) + L.cir(304, 180, 12) +
      L.pill(186, 178, 26, 8, -25) + L.pill(216, 178, 26, 8, -25));
  },
  nes() {
    return svg(L.rect(34, 92, 332, 122, 12) + L.rect(50, 108, 300, 90, 6) + L.cruz(94, 152, 1) + L.pill(170, 134, 60, 10) + L.pill(160, 172, 36, 11) + L.pill(206, 172, 36, 11) + L.cir(272, 168, 17) + L.cir(322, 168, 17));
  },
  megadrive() {
    return svg(L.p("M40 120Q40 96 70 92Q200 68 330 92Q360 96 360 120Q356 200 316 214Q200 236 84 214Q44 200 40 120Z") +
      L.cruz(98, 148, 1) + L.cir(248, 162, 15) + L.cir(286, 152, 15) + L.cir(324, 142, 15) + L.pill(190, 118, 36, 8));
  },
  psx() {
    return svg(L.p("M62 112Q62 82 100 82H300Q338 82 338 112L368 214Q374 256 336 256Q306 256 298 222L290 192H110L102 222Q94 256 64 256Q26 256 32 214Z") +
      L.cruz(98, 134, .95) + L.cir(302, 110, 10) + L.cir(280, 134, 10) + L.cir(324, 134, 10) + L.cir(302, 158, 10) +
      L.pill(186, 124, 22, 7) + L.pill(214, 124, 22, 7) + L.cir(152, 208, 20) + L.cir(248, 208, 20));
  },
  n64() {
    return svg(L.p("M44 112Q44 84 74 84H326Q356 84 356 112V150Q356 168 344 176L338 262Q336 280 318 280Q300 280 298 262L296 214H236V262Q236 284 200 284Q164 284 164 262V214H104L102 262Q100 280 82 280Q64 280 62 262L56 176Q44 168 44 150Z") +
      L.cruz(96, 138, .9) + L.cir(200, 144, 24) + L.cir(300, 120, 8) + L.cir(322, 138, 8) + L.cir(278, 138, 8) + L.cir(300, 156, 8) + L.cir(262, 178, 11) + L.cir(292, 188, 11));
  },
  pce() {
    return svg(L.p(rr(86, 94, 228, 124, 18)) + L.rect(100, 108, 200, 96, 8) + L.cruz(142, 156, 1) + L.cir(250, 170, 15) + L.cir(282, 148, 15) + L.pill(196, 130, 26, 8) + L.pill(196, 178, 26, 8));
  },
  arcade() {
    return svg(L.p(rr(26, 96, 348, 130, 16)) + L.cir(112, 168, 30) + L.p("M112 168V122") + L.cir(112, 112, 20) +
      [0, 1, 2].map(i => L.cir(208 + i * 44, 142 - i * 4, 15)).join("") + [0, 1, 2].map(i => L.cir(208 + i * 44, 186 - i * 4, 15)).join(""));
  },
  janela() {
    return svg(L.p(rr(44, 50, 312, 200, 20)) + L.p("M44 92H356") + L.dot(72, 71, 6) + L.dot(94, 71, 6) + L.dot(116, 71, 6) +
      L.p("M176 126V214L254 170Z") + L.rect(276, 120, 62, 44, 10) + L.rect(276, 176, 62, 44, 10) + L.rect(62, 120, 92, 44, 10) + L.rect(62, 176, 92, 44, 10));
  }
};
function arteSistema(s) { return (ICONE[s.arte] || ICONE.snes)(s.opts || {}); }

// ---- capas dos jogos: arte procedural a partir do nome ----
let _uid = 0;
function sementeDe(nome) { let h = 2166136261; for (let i = 0; i < nome.length; i++) { h ^= nome.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function prng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hsl(h, s, l) { return `hsl(${Math.round(((h % 360) + 360) % 360)} ${s}% ${l}%)`; }
function capaJogo(nome) {
  const r = prng(sementeDe(nome)), h = r() * 360, id = "c" + (++_uid);
  const h2 = h + [30, 150, -35, 180, 60][Math.floor(r() * 5)];
  const motivo = Math.floor(r() * 5);
  let f = "";
  if (motivo === 0) { // sol grande + horizonte
    f = `<circle cx="150" cy="${150 + r() * 60}" r="${95 + r() * 40}" fill="${hsl(h2, 90, 66)}" opacity=".9"/>` + `<rect y="270" width="300" height="130" fill="#000" opacity=".35"/>`;
  } else if (motivo === 1) { // faixas diagonais
    for (let i = 0; i < 4; i++) f += `<polygon points="${-40 + i * 90},400 ${40 + i * 90},400 ${240 + i * 90},0 ${160 + i * 90},0" fill="${i % 2 ? hsl(h2, 80, 60) : "#fff"}" opacity="${i % 2 ? .55 : .14}"/>`;
  } else if (motivo === 2) { // anéis concêntricos
    const cx = 60 + r() * 180, cy = 90 + r() * 120;
    for (let i = 5; i >= 1; i--) f += `<circle cx="${cx}" cy="${cy}" r="${i * 38}" fill="none" stroke="${i % 2 ? "#fff" : hsl(h2, 85, 65)}" stroke-width="${6 + i}" opacity="${.14 + i * .05}"/>`;
  } else if (motivo === 3) { // triângulos
    f = `<polygon points="150,40 290,300 10,300" fill="${hsl(h2, 85, 62)}" opacity=".8"/><polygon points="150,120 230,300 70,300" fill="#000" opacity=".28"/><circle cx="${60 + r() * 180}" cy="${60 + r() * 40}" r="22" fill="#fff" opacity=".85"/>`;
  } else { // grade de pontos + bloco
    for (let y = 0; y < 8; y++) for (let x = 0; x < 6; x++) f += `<circle cx="${25 + x * 50}" cy="${30 + y * 36}" r="${2 + ((x * 7 + y * 3 + Math.floor(h)) % 5)}" fill="#fff" opacity=".28"/>`;
    f += `<rect x="40" y="${100 + r() * 80}" width="220" height="90" rx="${r() * 45}" fill="${hsl(h2, 85, 62)}" opacity=".85"/>`;
  }
  return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="${hsl(h, 75, 50)}"/><stop offset="1" stop-color="${hsl(h + 20, 70, 16)}"/></linearGradient></defs><rect width="300" height="400" fill="url(#${id})"/>${f}</svg>`;
}

// ---- fotos reais dos consoles (Wikimedia Commons, fotos de Evan-Amos: domínio público ou CC BY-SA 3.0) ----
const FOTOS = {
 "psp": {
  "arq": "PSP-2000-trans.png",
  "p": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/PSP-2000-trans.png/640px-PSP-2000-trans.png",
  "g": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/PSP-2000-trans.png/1024px-PSP-2000-trans.png",
  "pag": "https://commons.wikimedia.org/wiki/File:PSP-2000-trans.png"
 },
 "psx": {
  "arq": "PlayStation-SCPH-1000-with-Controller.png",
  "p": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/PlayStation-SCPH-1000-with-Controller.png/640px-PlayStation-SCPH-1000-with-Controller.png",
  "g": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/PlayStation-SCPH-1000-with-Controller.png/1024px-PlayStation-SCPH-1000-with-Controller.png",
  "pag": "https://commons.wikimedia.org/wiki/File:PlayStation-SCPH-1000-with-Controller.png"
 },
 "n64": {
  "arq": "N64-Console-Set.jpg",
  "p": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/N64-Console-Set.jpg/640px-N64-Console-Set.jpg",
  "g": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/N64-Console-Set.jpg/1024px-N64-Console-Set.jpg",
  "pag": "https://commons.wikimedia.org/wiki/File:N64-Console-Set.jpg"
 },
 "snes": {
  "arq": "SNES-Mod1-Console-Set.jpg",
  "p": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/SNES-Mod1-Console-Set.jpg/640px-SNES-Mod1-Console-Set.jpg",
  "g": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/31/SNES-Mod1-Console-Set.jpg/1024px-SNES-Mod1-Console-Set.jpg",
  "pag": "https://commons.wikimedia.org/wiki/File:SNES-Mod1-Console-Set.jpg"
 },
 "nes": {
  "arq": "NES-101-Console-Set.jpg",
  "p": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/NES-101-Console-Set.jpg/640px-NES-101-Console-Set.jpg",
  "g": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/NES-101-Console-Set.jpg/1024px-NES-101-Console-Set.jpg",
  "pag": "https://commons.wikimedia.org/wiki/File:NES-101-Console-Set.jpg"
 },
 "gba": {
  "arq": "Nintendo-Game-Boy-Advance-Milky-Blue-FL.jpg",
  "p": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Nintendo-Game-Boy-Advance-Milky-Blue-FL.jpg/640px-Nintendo-Game-Boy-Advance-Milky-Blue-FL.jpg",
  "g": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/Nintendo-Game-Boy-Advance-Milky-Blue-FL.jpg/1024px-Nintendo-Game-Boy-Advance-Milky-Blue-FL.jpg",
  "pag": "https://commons.wikimedia.org/wiki/File:Nintendo-Game-Boy-Advance-Milky-Blue-FL.jpg"
 },
 "gb": {
  "arq": "Game-Boy-Original.jpg",
  "p": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Game-Boy-Original.jpg/640px-Game-Boy-Original.jpg",
  "g": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Game-Boy-Original.jpg/1024px-Game-Boy-Original.jpg",
  "pag": "https://commons.wikimedia.org/wiki/File:Game-Boy-Original.jpg"
 },
 "md": {
  "arq": "Sega-Mega-Drive-JP-Mk1-Console-Set.jpg",
  "p": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Sega-Mega-Drive-JP-Mk1-Console-Set.jpg/640px-Sega-Mega-Drive-JP-Mk1-Console-Set.jpg",
  "g": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Sega-Mega-Drive-JP-Mk1-Console-Set.jpg/1024px-Sega-Mega-Drive-JP-Mk1-Console-Set.jpg",
  "pag": "https://commons.wikimedia.org/wiki/File:Sega-Mega-Drive-JP-Mk1-Console-Set.jpg"
 },
 "pce": {
  "arq": "PC-Engine-Console-Set.jpg",
  "p": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/PC-Engine-Console-Set.jpg/640px-PC-Engine-Console-Set.jpg",
  "g": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/PC-Engine-Console-Set.jpg/1024px-PC-Engine-Console-Set.jpg",
  "pag": "https://commons.wikimedia.org/wiki/File:PC-Engine-Console-Set.jpg"
 },
 "arcade": {
  "arq": "Neo-Geo-AES-Console-Set.png",
  "p": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Neo-Geo-AES-Console-Set.png/640px-Neo-Geo-AES-Console-Set.png",
  "g": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Neo-Geo-AES-Console-Set.png/1024px-Neo-Geo-AES-Console-Set.png",
  "pag": "https://commons.wikimedia.org/wiki/File:Neo-Geo-AES-Console-Set.png"
 }
};
