"use strict";
// Ilustrações originais (formas genéricas) dos sistemas e capas geradas para os jogos.
// Nenhuma marca, logo ou arte oficial é usada.

function hexRgb(h) { h = h.replace("#", ""); if (h.length === 3) h = h.split("").map(c => c + c).join(""); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
function mix(a, b, t) { const x = hexRgb(a), y = hexRgb(b); return "#" + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join(""); }
let _uid = 0;

// ---- peças reutilizáveis ----
function dpad(x, y, s = 1, cor = "#10142a") {
  const a = 15 * s, b = 44 * s;
  return `<g fill="${cor}"><rect x="${x - a / 2}" y="${y - b / 2}" width="${a}" height="${b}" rx="${3 * s}"/><rect x="${x - b / 2}" y="${y - a / 2}" width="${b}" height="${a}" rx="${3 * s}"/></g>`;
}
function bolinha(x, y, r, cor) { return `<circle cx="${x}" cy="${y}" r="${r}" fill="${cor}"/><circle cx="${x - r * .28}" cy="${y - r * .3}" r="${r * .45}" fill="#fff" opacity=".22"/>`; }
function pilula(x, y, w = 26, h = 8, cor = "#10142a", rot = 0) { return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${h / 2}" fill="${cor}" transform="rotate(${rot} ${x} ${y})"/>`; }
function corpo(id, d, c1, c2) {
  return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
  <path d="${d}" fill="url(#${id})"/><path d="${d}" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2"/>`;
}
function rrect(x, y, w, h, r) { return `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`; }

// ---- ilustrações por tipo (viewBox 400 x 300) ----
const ARTE = {
  portatil(cor, o = {}) {
    const id = "g" + (++_uid), w = o.tela || 200, x0 = 200 - w / 2;
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${corpo(id, rrect(16, 70, 368, 160, 44), mix(cor, "#fff", .3), mix(cor, "#000", .55))}
    <rect x="${x0}" y="88" width="${w}" height="124" rx="10" fill="#080c1a" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>
    <rect x="${x0 + 8}" y="96" width="${w - 16}" height="108" rx="6" fill="${mix(cor, "#9fd8ff", .5)}" opacity=".9"/>
    <polygon points="${x0 + 8},96 ${x0 + w * .55},96 ${x0 + 8},${96 + 108 * .7}" fill="#fff" opacity=".18"/>
    ${dpad(x0 / 2 + 22, 150, 1)}${bolinha(400 - x0 / 2 - 22 + 10, 128, 10, mix(cor, "#fff", .75))}${bolinha(400 - x0 / 2 - 22 - 12, 150, 10, mix(cor, "#fff", .75))}${bolinha(400 - x0 / 2 - 22 + 32, 150, 10, mix(cor, "#fff", .75))}${bolinha(400 - x0 / 2 - 22 + 10, 172, 10, mix(cor, "#fff", .75))}
    ${pilula(x0 / 2 + 30, 205, 26, 7)}${pilula(400 - x0 / 2 - 30, 205, 26, 7)}</svg>`;
  },
  gameboy(cor) {
    const id = "g" + (++_uid);
    const d = "M126 14H274Q292 14 292 32V236Q292 262 270 282Q262 290 244 290H126Q108 290 108 272V32Q108 14 126 14Z";
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${corpo(id, d, mix(cor, "#fff", .55), mix(cor, "#000", .2))}
    <rect x="124" y="30" width="152" height="112" rx="10" fill="#2a2f45"/>
    <rect x="140" y="44" width="120" height="84" rx="4" fill="${mix(cor, "#e8f5c0", .7)}"/>
    <polygon points="140,44 205,44 140,100" fill="#fff" opacity=".2"/>
    ${dpad(158, 196, .95, "#1c2036")}${bolinha(250, 186, 13, "#a3304d")}${bolinha(222, 204, 13, "#a3304d")}
    ${pilula(172, 262, 26, 8, "#5b6178", -20)}${pilula(204, 262, 26, 8, "#5b6178", -20)}</svg>`;
  },
  snes(cor) {
    const id = "g" + (++_uid);
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${corpo(id, rrect(30, 96, 340, 118, 58), mix(cor, "#fff", .6), mix(cor, "#000", .15))}
    <rect x="150" y="128" width="100" height="56" rx="28" fill="${mix(cor, "#000", .25)}" opacity=".35"/>
    ${dpad(96, 155, 1)}${bolinha(304, 128, 12, "#d1423b")}${bolinha(280, 154, 12, "#e0b030")}${bolinha(328, 154, 12, "#2f8f55")}${bolinha(304, 180, 12, "#3a63d1")}
    ${pilula(186, 176, 24, 8, "#59607a", -25)}${pilula(216, 176, 24, 8, "#59607a", -25)}</svg>`;
  },
  nes(cor) {
    const id = "g" + (++_uid);
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${corpo(id, rrect(34, 92, 332, 122, 12), "#e2e2e8", "#a9abb8")}
    <rect x="48" y="106" width="304" height="94" rx="6" fill="#20232f"/>
    ${dpad(94, 152, 1, "#0a0c14")}<rect x="140" y="122" width="62" height="12" rx="3" fill="#b8bac8"/>
    ${pilula(160, 172, 34, 11, "#6b6f85")}${pilula(206, 172, 34, 11, "#6b6f85")}
    ${bolinha(272, 168, 17, cor)}${bolinha(322, 168, 17, cor)}</svg>`;
  },
  megadrive(cor) {
    const id = "g" + (++_uid);
    const d = "M40 120Q40 96 70 92Q200 68 330 92Q360 96 360 120Q356 200 316 214Q200 236 84 214Q44 200 40 120Z";
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${corpo(id, d, "#555a73", "#14172a")}
    ${dpad(96, 146, 1, "#05070f")}${bolinha(248, 160, 15, "#2a2f49")}${bolinha(286, 150, 15, "#2a2f49")}${bolinha(324, 140, 15, "#2a2f49")}
    ${pilula(190, 120, 34, 8, "#8d93ae")}</svg>`;
  },
  psx(cor) {
    const id = "g" + (++_uid);
    const d = "M62 112Q62 82 100 82H300Q338 82 338 112L368 214Q374 256 336 256Q306 256 298 222L290 192H110L102 222Q94 256 64 256Q26 256 32 214Z";
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${corpo(id, d, mix(cor, "#fff", .5), mix(cor, "#000", .2))}
    ${dpad(98, 134, .95, "#161a2c")}${bolinha(302, 112, 10, "#3fae7a")}${bolinha(282, 134, 10, "#4b7ad6")}${bolinha(322, 134, 10, "#d6504b")}${bolinha(302, 156, 10, "#c46fb4")}
    ${pilula(186, 124, 22, 7, "#4d5370")}${pilula(214, 124, 22, 7, "#4d5370")}
    <circle cx="152" cy="206" r="20" fill="#171b2e"/><circle cx="152" cy="206" r="11" fill="#2c3252"/><circle cx="248" cy="206" r="20" fill="#171b2e"/><circle cx="248" cy="206" r="11" fill="#2c3252"/></svg>`;
  },
  n64(cor) {
    const id = "g" + (++_uid);
    const d = "M44 112Q44 84 74 84H326Q356 84 356 112V150Q356 168 344 176L338 262Q336 280 318 280Q300 280 298 262L296 214H236V262Q236 284 200 284Q164 284 164 262V214H104L102 262Q100 280 82 280Q64 280 62 262L56 176Q44 168 44 150Z";
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${corpo(id, d, mix(cor, "#fff", .45), mix(cor, "#000", .3))}
    ${dpad(96, 136, .9, "#14182b")}<circle cx="200" cy="142" r="24" fill="#14182b"/><circle cx="200" cy="142" r="13" fill="#3a4064"/>
    ${bolinha(300, 120, 8, "#e6c13a")}${bolinha(322, 138, 8, "#e6c13a")}${bolinha(278, 138, 8, "#e6c13a")}${bolinha(300, 156, 8, "#e6c13a")}
    ${bolinha(262, 176, 11, "#3a63d1")}${bolinha(292, 186, 11, "#2f8f55")}${bolinha(228, 108, 6, "#d1423b")}</svg>`;
  },
  pce(cor) {
    const id = "g" + (++_uid);
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${corpo(id, rrect(86, 96, 228, 120, 16), "#e8e8ee", mix(cor, "#000", .1))}
    <rect x="98" y="108" width="204" height="96" rx="8" fill="#1e2233"/>
    ${dpad(140, 156, 1, "#070912")}${bolinha(250, 168, 15, cor)}${bolinha(282, 148, 15, cor)}${pilula(194, 130, 26, 8, "#7b809a")}${pilula(194, 176, 26, 8, "#7b809a")}</svg>`;
  },
  arcade(cor) {
    const id = "g" + (++_uid);
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${corpo(id, rrect(26, 96, 348, 128, 16), "#3a3f5c", "#10132a")}
    <circle cx="112" cy="160" r="32" fill="#06080f"/><rect x="106" y="114" width="12" height="46" rx="5" fill="#9aa0bb"/><circle cx="112" cy="112" r="20" fill="${cor}"/><circle cx="105" cy="105" r="7" fill="#fff" opacity=".3"/>
    ${[0, 1, 2].map(i => bolinha(208 + i * 44, 140 - i * 4, 15, ["#d1423b", "#e6b130", "#3a8fd1"][i])).join("")}
    ${[0, 1, 2].map(i => bolinha(208 + i * 44, 184 - i * 4, 15, ["#2f8f55", "#c46fb4", "#e8e8ee"][i])).join("")}</svg>`;
  },
  janela(cor) {
    const id = "g" + (++_uid);
    return `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">${corpo(id, rrect(44, 52, 312, 196, 18), mix(cor, "#fff", .25), mix(cor, "#000", .6))}
    <rect x="44" y="52" width="312" height="34" rx="18" fill="#000" opacity=".25"/>
    <circle cx="72" cy="69" r="6" fill="#ff6b6b"/><circle cx="92" cy="69" r="6" fill="#ffd166"/><circle cx="112" cy="69" r="6" fill="#4be08a"/>
    <polygon points="178,116 178,208 256,162" fill="#fff" opacity=".92"/>
    <rect x="276" y="116" width="62" height="38" rx="8" fill="#fff" opacity=".18"/><rect x="276" y="168" width="62" height="38" rx="8" fill="#fff" opacity=".18"/>
    <rect x="62" y="116" width="92" height="38" rx="8" fill="#fff" opacity=".18"/><rect x="62" y="168" width="92" height="38" rx="8" fill="#fff" opacity=".18"/></svg>`;
  }
};
function arteSistema(s) {
  const f = ARTE[s.arte] || ARTE.pad;
  return f(s.cor, s.opts || {});
}

// ---- capas dos jogos: arte procedural gerada a partir do nome ----
function sementeDe(nome) { let h = 2166136261; for (let i = 0; i < nome.length; i++) { h ^= nome.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function prng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hsl(h, s, l) { return `hsl(${Math.round(h) % 360} ${s}% ${l}%)`; }
function capaJogo(nome) {
  const r = prng(sementeDe(nome)), h = r() * 360, id = "c" + (++_uid);
  const esquema = Math.floor(r() * 4);
  const h2 = [h + 35, h + 150, h - 40, h + 180][esquema];
  let f = "";
  const n = 4 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) {
    const t = Math.floor(r() * 5), cx = r() * 300, cy = r() * 400, sz = 50 + r() * 190, op = .12 + r() * .35;
    const cor = r() < .5 ? hsl(h2, 80, 62 + r() * 20) : "#fff";
    if (t === 0) f += `<circle cx="${cx}" cy="${cy}" r="${sz / 2}" fill="${cor}" opacity="${op}"/>`;
    else if (t === 1) f += `<circle cx="${cx}" cy="${cy}" r="${sz / 2}" fill="none" stroke="${cor}" stroke-width="${4 + r() * 10}" opacity="${op + .1}"/>`;
    else if (t === 2) f += `<polygon points="${cx},${cy - sz / 2} ${cx + sz / 2},${cy + sz / 2} ${cx - sz / 2},${cy + sz / 2}" fill="${cor}" opacity="${op}"/>`;
    else if (t === 3) f += `<rect x="${cx - sz / 2}" y="${cy - sz / 5}" width="${sz}" height="${sz / 2.5}" rx="${sz / 5}" fill="${cor}" opacity="${op}" transform="rotate(${Math.round(r() * 120 - 60)} ${cx} ${cy})"/>`;
    else f += `<path d="M${cx - sz / 2} ${cy}Q${cx} ${cy - sz / 1.5} ${cx + sz / 2} ${cy}Q${cx} ${cy + sz / 1.5} ${cx - sz / 2} ${cy}" fill="${cor}" opacity="${op}"/>`;
  }
  const faixa = `<polygon points="0,${240 + r() * 60} 300,${150 + r() * 80} 300,400 0,400" fill="#000" opacity=".28"/>`;
  return `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${hsl(h, 70, 52)}"/><stop offset="1" stop-color="${hsl(h2, 65, 22)}"/></linearGradient></defs><rect width="300" height="400" fill="url(#${id})"/>${f}${faixa}</svg>`;
}
