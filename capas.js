"use strict";
// Capas reais dos jogos: busca a caixa do jogo no repositório público libretro-thumbnails (o mesmo que o RetroArch usa).
// O site não guarda imagem nenhuma: o navegador baixa a capa direto do GitHub, só dos jogos que você carregou.
// Se não achar (nome de arquivo muito diferente, sem internet), continua a capa gerada.

const CAPAS_REPO = {
  psp: ["Sony_-_PlayStation_Portable"],
  psx: ["Sony_-_PlayStation"],
  n64: ["Nintendo_-_Nintendo_64"],
  snes: ["Nintendo_-_Super_Nintendo_Entertainment_System"],
  nes: ["Nintendo_-_Nintendo_Entertainment_System"],
  gba: ["Nintendo_-_Game_Boy_Advance"],
  gb: ["Nintendo_-_Game_Boy", "Nintendo_-_Game_Boy_Color"],
  md: ["Sega_-_Mega_Drive_-_Genesis"],
  pce: ["NEC_-_PC_Engine_-_TurboGrafx_16"],
  arcade: ["FBNeo_-_Arcade_Games"]
};
const CAPAS_RAIZ = "https://raw.githubusercontent.com/libretro-thumbnails/";
const _indices = {};   // repo -> Promise<{lista:[{arq,base,nota}], porBase:Map}>

function normaliza(s) {
  s = s.replace(/[\[\(].*?[\]\)]/g, " ").replace(/_/g, " ").replace(/\s+/g, " ").trim();
  s = s.replace(/^(.*?),\s*(The|A|An|O|A|Os|As)$/i, "$2 $1");
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]+/g, "");
}
function notaRegiao(arq) {
  let n = 5;
  if (/\(Brazil/i.test(arq)) n = 0; else if (/\(USA/i.test(arq)) n = 1; else if (/\(World/i.test(arq)) n = 2; else if (/\(Europe/i.test(arq)) n = 3; else if (/\(Japan/i.test(arq)) n = 4;
  if (/\((Beta|Proto|Demo|Sample|Unl|Pirate|Kiosk)/i.test(arq)) n += 10;
  return n;
}
async function pegaJson(url) { const r = await fetch(url, { headers: { Accept: "application/vnd.github+json" } }); if (!r.ok) throw new Error(r.status); return r.json(); }
function carregaIndice(repo) {
  if (_indices[repo]) return _indices[repo];
  _indices[repo] = (async () => {
    let nomes = null;
    const chave = "capas-idx-" + repo;
    try { const c = localStorage.getItem(chave); if (c) { const o = JSON.parse(c); if (Date.now() - o.t < 7 * 864e5) nomes = o.n; } } catch (e) {}
    if (!nomes) {
      const raiz = await pegaJson(`https://api.github.com/repos/libretro-thumbnails/${repo}/git/trees/master`);
      const pasta = raiz.tree.find(x => x.path === "Named_Boxarts");
      if (!pasta) throw new Error("sem pasta");
      const t = await pegaJson(pasta.url);
      nomes = t.tree.filter(x => x.path.endsWith(".png")).map(x => x.path);
      try { localStorage.setItem(chave, JSON.stringify({ t: Date.now(), n: nomes })); } catch (e) {}
    }
    const porBase = new Map();
    for (const arq of nomes) {
      const b = normaliza(arq.replace(/\.png$/i, "")); if (!b) continue;
      const atual = porBase.get(b);
      if (!atual || notaRegiao(arq) < notaRegiao(atual)) porBase.set(b, arq);
    }
    return { nomes, porBase };
  })();
  _indices[repo].catch(() => { delete _indices[repo]; });
  return _indices[repo];
}
function urlCapa(repo, arq) { return CAPAS_RAIZ + repo + "/master/Named_Boxarts/" + encodeURIComponent(arq); }

// devolve a URL da capa ou null
async function buscarCapa(sisId, nomeArquivo) {
  const repos = CAPAS_REPO[sisId]; if (!repos) return null;
  const titulo = nomeArquivo.replace(/\.[^.]+$/, "");
  const alvo = normaliza(titulo); if (alvo.length < 2) return null;
  for (const repo of repos) {
    try {
      const { nomes, porBase } = await carregaIndice(repo);
      const exato = nomes.find(a => a.replace(/\.png$/i, "") === titulo.replace(/[&*\/:`<>?\\|"]/g, "_"));
      if (exato) return urlCapa(repo, exato);
      if (porBase.has(alvo)) return urlCapa(repo, porBase.get(alvo));
      if (alvo.length >= 6) {
        let melhor = null, nota = 1e9;
        for (const [b, arq] of porBase) {
          if (b.startsWith(alvo) || (b.length >= 6 && alvo.startsWith(b))) {
            const n = Math.abs(b.length - alvo.length) * 3 + notaRegiao(arq);
            if (n < nota) { nota = n; melhor = arq; }
          }
        }
        if (melhor) return urlCapa(repo, melhor);
      }
    } catch (e) {
      // API do GitHub indisponível ou no limite: tenta o nome exato direto
      if (/\(.+\)/.test(titulo)) return urlCapa(repo, titulo.replace(/[&*\/:`<>?\\|"]/g, "_") + ".png");
    }
  }
  return null;
}

// carrega as capas só dos cards que aparecem na tela
let _obs = null;
function observaCapa(card, sisId, nomeArquivo, raiz) {
  if (!_obs || _obs.raiz !== raiz) {
    if (_obs) _obs.io.disconnect();
    _obs = { raiz, io: new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      _obs.io.unobserve(e.target);
      const d = e.target._capa; if (!d) return;
      buscarCapa(d.sis, d.nome).then(url => {
        if (!url) return;
        const wrap = e.target.querySelector(".real"); if (!wrap) return;
        wrap.innerHTML = '<img class="fundo" alt="" crossorigin="anonymous"><img class="frente" alt="" crossorigin="anonymous">';
        const [f, g] = wrap.querySelectorAll("img");
        g.onload = () => { e.target.classList.add("tem-capa"); };
        g.onerror = () => { wrap.innerHTML = ""; };
        f.src = url; g.src = url;
      });
    }), { root: raiz, rootMargin: "200px" }) };
  }
  card._capa = { sis: sisId, nome: nomeArquivo };
  _obs.io.observe(card);
}
