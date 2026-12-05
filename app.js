/* O Baralho dos Seis — quiz de ilha e número. Sem dependências. */
(function () {
  const app = document.getElementById("app");

  /* ---------- adornos: repete o texto das faixas e das cordas ---------- */
  document.querySelectorAll("[data-rep]").forEach(el => { el.textContent = el.dataset.rep.repeat(14); });
  document.querySelectorAll("[data-rope]").forEach(el => {
    const t = el.dataset.rope.replace(/ /g, "");
    for (let i = 0; i < 80; i++) { const s = document.createElement("span"); s.textContent = t[i % t.length]; el.appendChild(s); }
  });

  /* ---------- utilidades ---------- */
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // ordena as chaves pela pontuação; empate se resolve ao acaso
  const ranquear = (pontos, chaves) => chaves.slice().sort((a, b) => (pontos[b] || 0) - (pontos[a] || 0) || Math.random() - .5);
  const somar = (alvo, p, sinal) => { for (const k in p) alvo[k] = (alvo[k] || 0) + sinal * p[k]; };

  /* ---------- estado ---------- */
  let qs, idx, hist, pontosC, pontosI, codigo, ilha;

  function novo() {
    qs = [
      ...shuffle(PERGUNTAS_ARCANO).map(q => ({ ...q, tipo: "c", o: shuffle(q.o) })),
      ...shuffle(PERGUNTAS_ILHA).map(q => ({ ...q, tipo: "i", o: shuffle(q.o) }))
    ];
    idx = 0; hist = []; pontosC = {}; pontosI = {};
  }

  /* ---------- telas ---------- */
  function intro() {
    app.innerHTML = `
      <section class="intro fade">
        <div class="logos" aria-hidden="true">${Object.keys(ILHAS).map(k => `<img src="${ILHAS[k].logo}" alt="">`).join("")}</div>
        <h1>O Baralho dos Seis</h1>
        <p class="sub">Crônicas do Mar Áster</p>
        <p class="lead">Em todas as seis ilhas existe o mesmo baralho. Nas tavernas se joga com ele; nas casas, as crianças aprendem a história; em algumas ilhas, ele lê a sorte.</p>
        <p class="lead">Responda pensando no seu personagem. No fim, o baralho dirá <b>de qual ilha</b> ele vem e dará um <b>número</b>. Só o mestre sabe ler esse número.</p>
        <div class="row"><button class="btn primary" id="go">Embaralhar</button></div>
        <p class="sub" style="margin-top:22px;font-size:15px">16 perguntas · cerca de 2 minutos</p>
      </section>`;
    document.getElementById("go").onclick = () => { novo(); pergunta(); };
  }

  function pergunta() {
    const q = qs[idx];
    if (idx === PERGUNTAS_ARCANO.length && !q._avisado) { q._avisado = true; return fase(); }
    const total = qs.length, aqui = idx + 1;
    app.innerHTML = `
      <section class="fade">
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${idx}"><b style="width:${(idx / total) * 100}%"></b></div>
        <div class="step"><span>${q.tipo === "c" ? "O personagem" : "A origem"}</span><span>${aqui} de ${total}</span></div>
        <h2 class="q-title">${esc(q.t)}</h2>
        <div class="stack">${q.o.map((o, k) => `<button class="btn opt" data-k="${k}">${esc(o.x)}</button>`).join("")}</div>
        <div class="row" style="justify-content:flex-start">${idx > 0 ? '<button class="btn ghost" id="back">← voltar</button>' : ""}</div>
      </section>`;
    app.querySelectorAll(".opt").forEach(b => b.onclick = () => responder(+b.dataset.k));
    const back = document.getElementById("back");
    if (back) back.onclick = voltar;
    window.scrollTo(0, 0);
  }

  function fase() {
    app.innerHTML = `
      <section class="phase fade">
        <p class="sub">Metade do caminho</p>
        <div class="big" aria-hidden="true">✦</div>
        <h2>Agora, de onde ele vem</h2>
        <p class="lead" style="max-width:30em;margin:0 auto 22px">Todo personagem nasceu em algum lugar. Responda como quem já viveu lá.</p>
        <div class="row"><button class="btn primary" id="next">Continuar</button></div>
      </section>`;
    document.getElementById("next").onclick = pergunta;
    window.scrollTo(0, 0);
  }

  function responder(k) {
    const q = qs[idx], o = q.o[k];
    somar(q.tipo === "c" ? pontosC : pontosI, o.p, 1);
    hist.push({ idx, tipo: q.tipo, p: o.p });
    idx++;
    if (idx >= qs.length) return resultado();
    pergunta();
  }

  function voltar() {
    const u = hist.pop();
    if (!u) return;
    somar(u.tipo === "c" ? pontosC : pontosI, u.p, -1);
    idx = u.idx;
    pergunta();
  }

  /* ---------- resultado ---------- */
  function resultado() {
    codigo = +ranquear(pontosC, CODIGOS.map(String))[0];
    ilha = ranquear(pontosI, Object.keys(ILHAS))[0];
    mostrar();
  }

  function cartaIlha(k) {
    const i = ILHAS[k];
    return `<div class="card isl" role="img" aria-label="${esc(i.nome)}">
      <div class="num">${esc(i.nome)}</div>
      <div class="sigil-wrap" style="--c:${i.cor}"><img class="sigil" src="${i.logo}" alt=""></div>
      <div class="name" style="font-size:clamp(14px,3.6vw,20px)">${esc(i.titulo)}</div></div>`;
  }
  function cartaCodigo(n) {
    return `<div class="card back" role="img" aria-label="Número ${n}">
      <div class="back-in">
        <div class="back-small">número</div>
        <div class="back-n">${n}</div>
        <div class="back-small">diga ao mestre</div>
      </div></div>`;
  }

  function mostrar(foco) {
    const i = ILHAS[ilha];
    history.replaceState(null, "", "#r=" + codigo + "," + ilha);
    const chips = Object.keys(ILHAS).map(k => `<button class="btn chip" data-i="${k}" aria-pressed="${k === ilha}"><img src="${ILHAS[k].logo}" alt="">${esc(ILHAS[k].nome)}</button>`).join("");
    app.innerHTML = `
      <section>
        <h1>${esc(i.nome)}</h1>
        <p class="sub">${esc(i.titulo)}</p>
        <div class="cards">${cartaIlha(ilha)}${cartaCodigo(codigo)}</div>

        <div class="detail fade">
          <p style="margin:0">${esc(i.resumo)}</p>
        </div>
        <div class="detail fade">
          <small style="margin-top:0">Seu número</small>
          <p style="margin:0">O <b>${codigo}</b> pertence ao baralho. Entregue-o ao mestre e não pergunte o que ele significa: o baralho só se revela à mesa.</p>
        </div>

        <div class="alt">
          <h3>Não parece sua ilha? Troque</h3>
          <div class="chips">${chips}</div>
        </div>

        <div class="row">
          <button class="btn primary" id="copiar">Copiar para o mestre</button>
          <button class="btn" id="link">Copiar link</button>
          <button class="btn ghost" id="refazer">Refazer o quiz</button>
        </div>
      </section>`;
    app.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { ilha = b.dataset.i; mostrar(false); });
    const link = `${location.origin}${location.pathname}#r=${codigo},${ilha}`;
    document.getElementById("copiar").onclick = () => copiar(`Número: ${codigo}\nIlha: ${i.nome} — ${i.titulo}\n${link}`, "Resultado copiado");
    document.getElementById("link").onclick = () => copiar(link, "Link copiado");
    document.getElementById("refazer").onclick = () => { history.replaceState(null, "", location.pathname); intro(); window.scrollTo(0, 0); };
    if (foco !== false) window.scrollTo(0, 0);
  }

  function copiar(texto, aviso) {
    const ok = () => toast(aviso);
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(texto).then(ok, () => fallback(texto, ok));
    else fallback(texto, ok);
  }
  function fallback(texto, ok) {
    const t = document.createElement("textarea"); t.value = texto; t.style.position = "fixed"; t.style.opacity = "0";
    document.body.appendChild(t); t.select();
    try { document.execCommand("copy"); ok(); } catch (e) { toast("Não consegui copiar. Selecione e copie manualmente."); }
    t.remove();
  }
  function toast(msg) {
    const old = document.querySelector(".toast"); if (old) old.remove();
    const t = document.createElement("div"); t.className = "toast"; t.textContent = msg; t.setAttribute("role", "status");
    document.body.appendChild(t); setTimeout(() => t.remove(), 2200);
  }

  /* ---------- início: abre o resultado direto se vier de um link ---------- */
  const m = location.hash.match(/^#r=([1-6]),([a-z]+)$/);
  if (m && ILHAS[m[2]]) { codigo = +m[1]; ilha = m[2]; mostrar(false); }
  else intro();
})();
