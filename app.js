"use strict";
// ---------- Sistemas ----------
const ZIPS = ["zip", "7z"];
const SISTEMAS = [
  { id: "psp", arte: "portatil", opts: { tela: 236 }, nome: "PSP", sigla: "PSP", core: "psp", cor: "#2b5fd9", threads: true,
    ext: ["iso", "cso", "pbp", ...ZIPS],
    desc: "PlayStation Portable. É o mais pesado: precisa de PC razoável e do servidor com os cabeçalhos certos (Iniciar.bat já faz isso).",
    aviso: "PSP roda por emulação em WebAssembly e exige um PC com boa GPU. Em celular fraco, vai travar." },
  { id: "psx", arte: "psx", nome: "PlayStation", sigla: "PS1", core: "psx", cor: "#6a6f86",
    ext: ["chd", "pbp", "iso", "img", "bin", "cue", "m3u", ...ZIPS],
    desc: "PlayStation 1. Prefira .chd, .pbp ou um .zip com o jogo, porque pares .cue + .bin separados não carregam bem no navegador.",
    aviso: "Para jogos com vários arquivos (.cue + .bin), compacte tudo num .zip e escolha o .zip." },
  { id: "n64", arte: "n64", nome: "Nintendo 64", sigla: "N64", core: "n64", cor: "#2fa05b", ext: ["z64", "n64", "v64", ...ZIPS],
    desc: "Nintendo 64. Alguns jogos pedem um PC mais forte." },
  { id: "snes", arte: "snes", nome: "Super Nintendo", sigla: "SNES", core: "snes", cor: "#8c5bd6", ext: ["sfc", "smc", "fig", "swc", ...ZIPS],
    desc: "Super Nintendo / Super Famicom." },
  { id: "nes", arte: "nes", nome: "Nintendo 8 bits", sigla: "NES", core: "nes", cor: "#d1423b", ext: ["nes", "fds", "unf", "unif", ...ZIPS],
    desc: "Nintendinho / Famicom." },
  { id: "gba", arte: "portatil", opts: { tela: 150 }, nome: "Game Boy Advance", sigla: "GBA", core: "gba", cor: "#5a4fcf", ext: ["gba", ...ZIPS],
    desc: "Game Boy Advance." },
  { id: "gb", arte: "gameboy", nome: "Game Boy / Color", sigla: "GB", core: "gb", cor: "#6c9a3a", ext: ["gb", "gbc", ...ZIPS],
    desc: "Game Boy e Game Boy Color." },
  { id: "md", arte: "megadrive", nome: "Mega Drive", sigla: "MD", core: "segaMD", cor: "#1e1e1e", ext: ["md", "gen", "smd", "bin", ...ZIPS],
    desc: "Mega Drive / Genesis." },
  { id: "arcade", arte: "arcade", nome: "Arcade", sigla: "ARC", core: "arcade", cor: "#c2570e", ext: ZIPS,
    desc: "Fliperama (FinalBurn Neo). O .zip precisa ser o set correto do jogo, sem descompactar." },
  { id: "pce", arte: "pce", nome: "PC Engine", sigla: "PCE", core: "pce", cor: "#b5398a", ext: ["pce", "sgx", "chd", "cue", ...ZIPS],
    desc: "PC Engine / TurboGrafx-16." },
  { id: "ports", arte: "janela", nome: "Ports", sigla: "PORT", cor: "#0b7a7a", especial: true,
    desc: "Jogos que têm versão web (HTML5 ou WebAssembly). Os ports nativos do R36S não rodam no navegador." }
];

const $ = (s) => document.querySelector(s);
const views = { home: $("#view-home"), sistema: $("#view-sistema"), ports: $("#view-ports"), player: $("#view-player") };
let tela = "home", telaAntes = "home";
let idxHome = 0, sisAtual = null;
const biblioteca = {};   // id do sistema -> [File]
let listaVisivel = [], idxLista = 0;
let portsItens = [], idxPorts = 0;
let urlAtual = null;

// ---------- util ----------
function ext(nome) { const m = /\.([^.]+)$/.exec(nome); return m ? m[1].toLowerCase() : ""; }
function limpo(nome) { return nome.replace(/\.[^.]+$/, ""); }
function tamanho(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB"; }
function toast(msg) {
  let t = $("#toast");
  if (!t) { t = document.createElement("div"); t.id = "toast"; t.style.cssText = "position:fixed;left:50%;bottom:50px;transform:translateX(-50%);background:#1b2140;border:1px solid #ffb02e;color:#fff;padding:10px 18px;border-radius:10px;z-index:70;max-width:90vw;font-size:14px"; document.body.appendChild(t); }
  t.textContent = msg; t.style.display = "block"; clearTimeout(t._h); t._h = setTimeout(() => t.style.display = "none", 4500);
}
// --- sons de interface (WebAudio, sem arquivos) ---
let somLigado = true, ac = null;
try { somLigado = localStorage.getItem("som") !== "0"; } catch (e) {}
function tom(f, d = 0.05, vol = 0.04, tipo = "sine", atraso = 0) {
  if (!somLigado) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === "suspended") ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + atraso;
    o.type = tipo; o.frequency.value = f;
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d + 0.02);
  } catch (e) {}
}
const som = { mover: () => tom(640, 0.04, 0.03), ok: () => { tom(660, 0.08, 0.045); tom(990, 0.12, 0.04, "sine", 0.07); }, voltar: () => tom(380, 0.1, 0.04, "triangle") };
function matiz(nome) { let h = 0; for (let i = 0; i < nome.length; i++) h = (h * 31 + nome.charCodeAt(i)) % 360; return h; }
function iniciais(nome) {
  const lixo = new Set(["the", "a", "an", "o", "os", "as", "of", "de", "do", "da"]);
  let p = limpo(nome).replace(/[\[\(].*?[\]\)]/g, "").trim().split(/[\s_\-.]+/).filter(Boolean);
  const util = p.filter(w => !lixo.has(w.toLowerCase())); if (util.length) p = util;
  return (p.length > 1 ? p[0][0] + p[1][0] : (p[0] || "?").slice(0, 2)).toUpperCase();
}
function colunas(ul) {
  const f = [...ul.children]; if (!f.length) return 1;
  const y = f[0].offsetTop; let n = 0; for (const c of f) { if (c.offsetTop === y) n++; else break; } return Math.max(1, n);
}
function mostrar(nome) {
  telaAntes = tela; tela = nome;
  for (const k in views) views[k].classList.toggle("ativo", k === nome);
  document.body.classList.toggle("jogando", nome === "player");
  $("#titulo-tela").textContent = nome === "home" ? "Sistemas" : nome === "sistema" ? sisAtual.nome : nome === "ports" ? "Ports" : "Jogando";
  if (nome !== "player") document.documentElement.style.setProperty("--acc", nome === "ports" ? "#0b7a7a" : (nome === "sistema" ? sisAtual.cor : SISTEMAS[idxHome].cor));
}
setInterval(relogio, 20000); relogio();
function relogio() { $("#relogio").textContent = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); }

// ---------- Home ----------
const car = $("#carrossel");
SISTEMAS.forEach((s, i) => {
  const d = document.createElement("div");
  d.className = "tile"; d.style.setProperty("--c", s.cor);
  const foto = FOTOS[s.id];
  d.innerHTML = (foto ? `<div class="foto"><img alt="" crossorigin="anonymous" decoding="async"></div>` : "") + arteSistema(s) + `<div class="nome">${s.nome}</div><div class="brilho"></div>`;
  if (foto) {
    d.classList.add("tem-foto");
    const im = d.querySelector("img");
    im.addEventListener("falhou", () => d.classList.remove("tem-foto"));
    imgComFallback(im, foto, false);
  }
  d.addEventListener("click", () => { idxHome = i; focoHome(); abrirSistema(); });
  car.appendChild(d);
});
function s0() { return SISTEMAS[idxHome]; }
function imgComFallback(img, foto, grande) {
  const w = grande ? 1024 : 640;
  const fontes = [grande ? foto.g : foto.p, `https://commons.wikimedia.org/wiki/Special:FilePath/${foto.arq}?width=${w}`];
  let i = 0;
  img.addEventListener("error", () => { if (++i < fontes.length) img.src = fontes[i]; else img.dispatchEvent(new Event("falhou")); });
  img.src = fontes[0];
}
function heroConteudo(hero, s) {
  const foto = FOTOS[s.id];
  if (!foto) { hero.innerHTML = arteSistema(s); return; }
  hero.innerHTML = `<div class="palco"><img alt="${s.nome}" crossorigin="anonymous" decoding="async"><small class="credito">Foto: Evan-Amos · Wikimedia Commons</small></div>`;
  const im = hero.querySelector("img");
  im.addEventListener("falhou", () => { hero.innerHTML = arteSistema(s); });
  imgComFallback(im, foto, true);
}
function focoHome() {
  [...car.children].forEach((t, i) => t.classList.toggle("foco", i === idxHome));
  car.scrollTo({ left: idxHome * 124, behavior: "smooth" });
  const hero = $("#hero-arte");
  if (hero.dataset.id !== s0().id) {
    hero.dataset.id = s0().id; heroConteudo(hero, s0());
    hero.classList.remove("troca"); void hero.offsetWidth; hero.classList.add("troca");
  }
  const s = SISTEMAS[idxHome];
  $("#home-nome").textContent = s.nome;
  $("#home-idx").textContent = String(idxHome + 1).padStart(2, "0") + " / " + String(SISTEMAS.length).padStart(2, "0");
  $("#home-desc").textContent = s.desc;
  const n = (biblioteca[s.id] || []).length;
  $("#home-count").textContent = s.especial ? "Jogos web" : (n ? n + " jogo(s) carregados" : "Nenhum jogo carregado");
  $("#home-ext").textContent = s.especial ? "" : "Aceita: " + s.ext.filter(e => !ZIPS.includes(e)).map(e => "." + e).join(" ") + " .zip";
  document.documentElement.style.setProperty("--acc", s.cor);
}
function abrirSistema() {
  const s = SISTEMAS[idxHome];
  if (s.especial) return abrirPorts();
  sisAtual = s;
  $("#sis-nome").textContent = s.nome;
  const ic = $("#sis-icone"); ic.textContent = s.sigla; ic.style.setProperty("--c", s.cor);
  const av = [s.aviso || ""];
  if (s.threads && !window.crossOriginIsolated) av.push("Abra o site pelo Iniciar.bat (ou serve.py): o PSP precisa de cabeçalhos especiais que só o servidor incluído envia.");
  $("#sis-aviso").textContent = av.filter(Boolean).join(" ");
  $("#busca").value = ""; $("#busca").placeholder = "Buscar em " + s.nome + "...";
  mostrar("sistema"); renderLista();
}

// ---------- Biblioteca ----------
function aceita(s, nome) { return s.ext.includes(ext(nome)); }
function adicionar(s, files) {
  const lista = biblioteca[s.id] = biblioteca[s.id] || [];
  let n = 0;
  for (const f of files) {
    if (!aceita(s, f.name)) continue;
    if (lista.some(x => x.name === f.name && x.size === f.size)) continue;
    lista.push(f); n++;
  }
  lista.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
  return n;
}
function renderLista() {
  const ul = $("#lista-jogos"), q = $("#busca").value.trim().toLowerCase();
  const todos = biblioteca[sisAtual.id] || [];
  listaVisivel = todos.filter(f => !q || f.name.toLowerCase().includes(q));
  idxLista = Math.min(idxLista, Math.max(0, listaVisivel.length - 1));
  ul.innerHTML = "";
  listaVisivel.forEach((f, i) => {
    const li = document.createElement("li");
    li.className = "card"; li.style.setProperty("--h", matiz(f.name));
    li.innerHTML = '<div class="capa"></div><div class="real"></div><div class="info"><div class="tit"></div><div class="meta"></div></div>';
    li.querySelector(".capa").innerHTML = capaJogo(f.name);
    observaCapa(li, sisAtual.id, f.name, ul);
    li.querySelector(".tit").textContent = limpo(f.name);
    li.querySelector(".meta").textContent = "." + ext(f.name) + " · " + tamanho(f.size);
    li.addEventListener("click", () => { idxLista = i; focoLista(); jogar(sisAtual, f); });
    ul.appendChild(li);
  });
  $("#sis-contagem").textContent = todos.length ? todos.length + " jogo(s)" + (q ? " · " + listaVisivel.length + " na busca" : "") : "biblioteca vazia";
  $("#sis-vazio").style.display = todos.length ? "none" : "block";
  ul.style.display = todos.length ? "grid" : "none";
  $("#busca").style.display = todos.length ? "block" : "none";
  focoLista();
}
function focoLista() {
  [...$("#lista-jogos").children].forEach((li, i) => li.classList.toggle("foco", i === idxLista));
  const li = $("#lista-jogos").children[idxLista]; if (li) li.scrollIntoView({ block: "nearest" });
}
$("#busca").addEventListener("input", () => { idxLista = 0; renderLista(); });
$("#in-arquivo").addEventListener("change", e => {
  const f = [...e.target.files]; e.target.value = "";
  if (!f.length) return;
  adicionar(sisAtual, f); renderLista();
  const alvo = f.find(x => aceita(sisAtual, x.name));
  if (alvo) jogar(sisAtual, alvo); else toast("Esse arquivo não parece ser de " + sisAtual.nome + ".");
});
$("#in-pasta").addEventListener("change", e => {
  const f = [...e.target.files]; e.target.value = "";
  const n = adicionar(sisAtual, f); renderLista();
  toast(n ? n + " jogo(s) adicionados." : "Nenhum arquivo de " + sisAtual.nome + " nessa pasta.");
});

// arrastar e soltar
let arrasto = 0;
addEventListener("dragenter", e => { e.preventDefault(); arrasto++; if (tela === "sistema") $("#drop").classList.add("on"); });
addEventListener("dragleave", () => { if (--arrasto <= 0) { arrasto = 0; $("#drop").classList.remove("on"); } });
addEventListener("dragover", e => e.preventDefault());
addEventListener("drop", e => {
  e.preventDefault(); arrasto = 0; $("#drop").classList.remove("on");
  if (tela !== "sistema") return toast("Abra um sistema primeiro e solte o jogo nele.");
  const f = [...e.dataTransfer.files];
  adicionar(sisAtual, f); renderLista();
  const alvo = f.find(x => aceita(sisAtual, x.name));
  if (alvo && f.length === 1) jogar(sisAtual, alvo);
});

// ---------- Jogar ----------
function jogar(s, file) {
  if (s.threads && !window.crossOriginIsolated) { toast("O PSP só funciona abrindo o site pelo Iniciar.bat / serve.py."); return; }
  if (urlAtual) URL.revokeObjectURL(urlAtual);
  urlAtual = URL.createObjectURL(file);
  window.__ejsRom = { core: s.core, url: urlAtual, name: limpo(file.name), threads: !!s.threads };
  $("#player-titulo").textContent = s.nome + " — " + limpo(file.name);
  $("#quadro").src = "player.html?t=" + Date.now();
  mostrar("player");
}
function sair() {
  $("#quadro").src = "about:blank";
  if (urlAtual) { URL.revokeObjectURL(urlAtual); urlAtual = null; }
  window.__ejsRom = null;
  const volta = telaAntes === "player" ? "home" : telaAntes;
  mostrar(volta);
}
$("#btn-sair").addEventListener("click", sair);
$("#quadro").addEventListener("load", () => {
  try { $("#quadro").contentWindow.addEventListener("keydown", e => { if (e.key === "Escape" && tela === "player") sair(); }); } catch (e) {}
});

// ---------- Ports ----------
async function abrirPorts() {
  let itens = [];
  try { const r = await fetch("ports/ports.json", { cache: "no-store" }); if (r.ok) itens = (await r.json()).map(p => ({ ...p, tipo: "local" })); } catch (e) {}
  let salvos = [];
  try { salvos = JSON.parse(localStorage.getItem("atalhos") || "[]").map(p => ({ ...p, tipo: "link" })); } catch (e) {}
  portsItens = [...itens, ...salvos]; idxPorts = 0;
  mostrar("ports"); renderPorts();
}
function renderPorts() {
  const ul = $("#lista-ports"); ul.innerHTML = "";
  if (!portsItens.length) ul.innerHTML = '<p class="vazio">Nenhum port ainda.<br>Adicione um atalho abaixo ou liste um jogo web em ports/ports.json.</p>';
  portsItens.forEach((p, i) => {
    const li = document.createElement("li");
    li.className = "card"; li.style.setProperty("--h", matiz(p.nome));
    li.innerHTML = '<div class="capa"></div><div class="info"><div class="tit"></div><div class="meta"></div></div>';
    li.querySelector(".capa").innerHTML = capaJogo(p.nome);
    li.querySelector(".tit").textContent = p.nome;
    li.querySelector(".meta").textContent = p.tipo === "local" ? (p.descricao || "jogo local") : "abre em nova aba";
    li.addEventListener("click", () => { idxPorts = i; focoPorts(); abrirPort(p); });
    ul.appendChild(li);
  });
  focoPorts();
}
function focoPorts() {
  [...$("#lista-ports").querySelectorAll(".card")].forEach((li, i) => li.classList.toggle("foco", i === idxPorts));
  const li = $("#lista-ports").querySelectorAll(".card")[idxPorts]; if (li) li.scrollIntoView({ block: "nearest" });
}
function abrirPort(p) {
  if (p.tipo === "link") { window.open(p.url, "_blank", "noopener"); return; }
  $("#player-titulo").textContent = "Port — " + p.nome;
  $("#quadro").src = p.caminho;
  mostrar("player");
}
$("#form-atalho").addEventListener("submit", e => {
  e.preventDefault();
  const nome = $("#atalho-nome").value.trim(), url = $("#atalho-url").value.trim();
  let salvos = []; try { salvos = JSON.parse(localStorage.getItem("atalhos") || "[]"); } catch (er) {}
  salvos.push({ nome, url });
  try { localStorage.setItem("atalhos", JSON.stringify(salvos)); } catch (er) {}
  e.target.reset(); abrirPorts();
});

// ---------- Navegação (teclado + controle) ----------
function acao(a) {
  if (tela === "player") { if (a === "voltar") sair(); return; }
  if (tela === "home") {
    const antes = idxHome;
    if (a === "esq") idxHome = Math.max(0, idxHome - 1);
    else if (a === "dir") idxHome = Math.min(SISTEMAS.length - 1, idxHome + 1);
    else if (a === "ok") { som.ok(); return abrirSistema(); }
    if (idxHome !== antes) som.mover();
    focoHome();
  } else if (tela === "sistema" || tela === "ports") {
    const ps = tela === "ports";
    const ul = ps ? $("#lista-ports") : $("#lista-jogos"), total = ps ? portsItens.length : listaVisivel.length;
    let i = ps ? idxPorts : idxLista; const antes = i, c = colunas(ul);
    if (a === "esq") i = Math.max(0, i - 1);
    else if (a === "dir") i = Math.min(total - 1, i + 1);
    else if (a === "cima") i = i - c >= 0 ? i - c : i;
    else if (a === "baixo") i = i + c < total ? i + c : (Math.floor((total - 1) / c) > Math.floor(i / c) ? total - 1 : i);
    else if (a === "ok") { const alvo = ps ? portsItens[i] : listaVisivel[i]; if (alvo) { som.ok(); return ps ? abrirPort(alvo) : jogar(sisAtual, alvo); } return; }
    else if (a === "voltar") { som.voltar(); return mostrar("home"); }
    if (i !== antes) som.mover();
    if (ps) { idxPorts = i; focoPorts(); } else { idxLista = i; focoLista(); }
  }
}
addEventListener("keydown", e => {
  const campo = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
  const mapa = { ArrowLeft: "esq", ArrowRight: "dir", ArrowUp: "cima", ArrowDown: "baixo", Enter: "ok", Escape: "voltar", Backspace: "voltar" };
  if ((e.key === "m" || e.key === "M") && !campo) { somLigado = !somLigado; try { localStorage.setItem("som", somLigado ? "1" : "0"); } catch (er) {} toast(somLigado ? "Som ligado" : "Som desligado"); return; }
  const a = mapa[e.key]; if (!a) return;
  if (campo) {
    if (a === "esq" || a === "dir" || (a === "voltar" && e.key === "Backspace")) return;
    if (a === "voltar") { document.activeElement.blur(); return; }
    if (a === "ok" && document.activeElement.type !== "search") return;
  }
  e.preventDefault(); acao(a);
});

let anterior = {}, repete = {};
function ler() {
  const gp = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(g => g && g.connected);
  if (gp) {
    const b = i => !!gp.buttons[i]?.pressed;
    const ax = gp.axes[0] || 0, ay = gp.axes[1] || 0;
    const est = { esq: b(14) || ax < -0.6, dir: b(15) || ax > 0.6, cima: b(12) || ay < -0.6, baixo: b(13) || ay > 0.6, ok: b(0), voltar: b(1) };
    const agora = performance.now();
    if (tela === "player") { if (b(8) && b(9) && !anterior.chord) sair(); anterior.chord = b(8) && b(9); }
    else for (const k in est) {
      if (est[k]) {
        if (!anterior[k]) { acao(k); repete[k] = agora + 380; }
        else if ((k !== "ok" && k !== "voltar") && agora > repete[k]) { acao(k); repete[k] = agora + 110; }
      }
      anterior[k] = est[k];
    }
  }
  requestAnimationFrame(ler);
}
requestAnimationFrame(ler);

function padStatus() {
  const gp = [...(navigator.getGamepads ? navigator.getGamepads() : [])].find(g => g && g.connected);
  $("#pad").classList.toggle("on", !!gp);
  $("#pad em").textContent = gp ? "Controle conectado" : "Sem controle";
}
addEventListener("gamepadconnected", padStatus); addEventListener("gamepaddisconnected", padStatus);
padStatus();
$("#home-abrir").addEventListener("click", () => { som.ok(); abrirSistema(); });
focoHome();
