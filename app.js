"use strict";
// ---------- Sistemas ----------
const ZIPS = ["zip", "7z"];
const SISTEMAS = [
  { id: "psp", nome: "PSP", sigla: "PSP", core: "psp", cor: "#2b5fd9", threads: true,
    ext: ["iso", "cso", "pbp", ...ZIPS],
    desc: "PlayStation Portable. É o mais pesado: precisa de PC razoável e do servidor com os cabeçalhos certos (Iniciar.bat já faz isso).",
    aviso: "PSP roda por emulação em WebAssembly e exige um PC com boa GPU. Em celular fraco, vai travar." },
  { id: "psx", nome: "PlayStation", sigla: "PS1", core: "psx", cor: "#6a6f86",
    ext: ["chd", "pbp", "iso", "img", "bin", "cue", "m3u", ...ZIPS],
    desc: "PlayStation 1. Prefira .chd, .pbp ou um .zip com o jogo, porque pares .cue + .bin separados não carregam bem no navegador.",
    aviso: "Para jogos com vários arquivos (.cue + .bin), compacte tudo num .zip e escolha o .zip." },
  { id: "n64", nome: "Nintendo 64", sigla: "N64", core: "n64", cor: "#2fa05b", ext: ["z64", "n64", "v64", ...ZIPS],
    desc: "Nintendo 64. Alguns jogos pedem um PC mais forte." },
  { id: "snes", nome: "Super Nintendo", sigla: "SNES", core: "snes", cor: "#8c5bd6", ext: ["sfc", "smc", "fig", "swc", ...ZIPS],
    desc: "Super Nintendo / Super Famicom." },
  { id: "nes", nome: "Nintendo 8 bits", sigla: "NES", core: "nes", cor: "#d1423b", ext: ["nes", "fds", "unf", "unif", ...ZIPS],
    desc: "Nintendinho / Famicom." },
  { id: "gba", nome: "Game Boy Advance", sigla: "GBA", core: "gba", cor: "#5a4fcf", ext: ["gba", ...ZIPS],
    desc: "Game Boy Advance." },
  { id: "gb", nome: "Game Boy / Color", sigla: "GB", core: "gb", cor: "#6c9a3a", ext: ["gb", "gbc", ...ZIPS],
    desc: "Game Boy e Game Boy Color." },
  { id: "md", nome: "Mega Drive", sigla: "MD", core: "segaMD", cor: "#1e1e1e", ext: ["md", "gen", "smd", "bin", ...ZIPS],
    desc: "Mega Drive / Genesis." },
  { id: "arcade", nome: "Arcade", sigla: "ARC", core: "arcade", cor: "#c2570e", ext: ZIPS,
    desc: "Fliperama (FinalBurn Neo). O .zip precisa ser o set correto do jogo, sem descompactar." },
  { id: "pce", nome: "PC Engine", sigla: "PCE", core: "pce", cor: "#b5398a", ext: ["pce", "sgx", "chd", "cue", ...ZIPS],
    desc: "PC Engine / TurboGrafx-16." },
  { id: "ports", nome: "Ports", sigla: "PORT", cor: "#0f8f8f", especial: true,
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
function mostrar(nome) {
  telaAntes = tela; tela = nome;
  for (const k in views) views[k].classList.toggle("ativo", k === nome);
  document.body.classList.toggle("jogando", nome === "player");
  $("#titulo-tela").textContent = nome === "home" ? "Sistemas" : nome === "sistema" ? sisAtual.nome : nome === "ports" ? "Ports" : "Jogando";
}
setInterval(relogio, 20000); relogio();
function relogio() { $("#relogio").textContent = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }); }

// ---------- Home ----------
const car = $("#carrossel");
SISTEMAS.forEach((s, i) => {
  const d = document.createElement("div");
  d.className = "tile"; d.style.setProperty("--c", s.cor);
  d.innerHTML = `<div class="sigla">${s.sigla}</div><div class="nome">${s.nome}</div><div class="sub">${s.especial ? "web" : "." + s.ext.filter(e => !ZIPS.includes(e)).slice(0, 3).join(" .")}</div>`;
  d.addEventListener("click", () => { idxHome = i; focoHome(); abrirSistema(); });
  car.appendChild(d);
});
function focoHome() {
  [...car.children].forEach((t, i) => t.classList.toggle("foco", i === idxHome));
  const t = car.children[idxHome];
  car.scrollTo({ left: t.offsetLeft - car.clientWidth / 2 + t.offsetWidth / 2, behavior: "smooth" });
  $("#home-nome").textContent = SISTEMAS[idxHome].nome;
  $("#home-desc").textContent = SISTEMAS[idxHome].desc;
}
function abrirSistema() {
  const s = SISTEMAS[idxHome];
  if (s.especial) return abrirPorts();
  sisAtual = s;
  $("#sis-nome").textContent = s.nome;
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
    li.innerHTML = `<span></span><small>.${ext(f.name)} · ${tamanho(f.size)}</small>`;
    li.firstChild.textContent = limpo(f.name);
    li.addEventListener("click", () => { idxLista = i; focoLista(); jogar(sisAtual, f); });
    ul.appendChild(li);
  });
  $("#sis-vazio").style.display = todos.length ? "none" : "block";
  ul.style.display = todos.length ? "block" : "none";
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
    li.innerHTML = "<span></span><small></small>";
    li.firstChild.textContent = p.nome;
    li.lastChild.textContent = p.tipo === "local" ? (p.descricao || "jogo local") : "abre em nova aba";
    li.addEventListener("click", () => { idxPorts = i; focoPorts(); abrirPort(p); });
    ul.appendChild(li);
  });
  focoPorts();
}
function focoPorts() {
  [...$("#lista-ports").querySelectorAll("li")].forEach((li, i) => li.classList.toggle("foco", i === idxPorts));
  const li = $("#lista-ports").querySelectorAll("li")[idxPorts]; if (li) li.scrollIntoView({ block: "nearest" });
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
    if (a === "esq") idxHome = Math.max(0, idxHome - 1);
    else if (a === "dir") idxHome = Math.min(SISTEMAS.length - 1, idxHome + 1);
    else if (a === "ok") return abrirSistema();
    focoHome();
  } else if (tela === "sistema") {
    if (a === "cima") idxLista = Math.max(0, idxLista - 1);
    else if (a === "baixo") idxLista = Math.min(listaVisivel.length - 1, idxLista + 1);
    else if (a === "ok" && listaVisivel[idxLista]) return jogar(sisAtual, listaVisivel[idxLista]);
    else if (a === "voltar") return mostrar("home");
    focoLista();
  } else if (tela === "ports") {
    if (a === "cima") idxPorts = Math.max(0, idxPorts - 1);
    else if (a === "baixo") idxPorts = Math.min(portsItens.length - 1, idxPorts + 1);
    else if (a === "ok" && portsItens[idxPorts]) return abrirPort(portsItens[idxPorts]);
    else if (a === "voltar") return mostrar("home");
    focoPorts();
  }
}
addEventListener("keydown", e => {
  const campo = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
  const mapa = { ArrowLeft: "esq", ArrowRight: "dir", ArrowUp: "cima", ArrowDown: "baixo", Enter: "ok", Escape: "voltar", Backspace: "voltar" };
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

focoHome();
