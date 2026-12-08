// motion.js — os verbos da receita, com os números de partida. Tudo depende só do tempo t (em segundos).
(function () {
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, u) => a + (b - a) * u;

  // curva cubic-bezier igual à do CSS e do After Effects
  function cbz(x1, y1, x2, y2) {
    const bx = (s) => 3 * (1 - s) * (1 - s) * s * x1 + 3 * (1 - s) * s * s * x2 + s * s * s;
    const by = (s) => 3 * (1 - s) * (1 - s) * s * y1 + 3 * (1 - s) * s * s * y2 + s * s * s;
    return (u) => {
      if (u <= 0) return 0;
      if (u >= 1) return 1;
      let lo = 0, hi = 1;
      for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2; if (bx(m) < u) lo = m; else hi = m; }
      return by((lo + hi) / 2);
    };
  }

  // as curvas da receita
  const CURVAS = {
    entrar: cbz(0.33, 1, 0.68, 1),    // arranca e pousa devagar
    fade: cbz(0.33, 0.8, 0.5, 1),     // fade macio (~20 % no 1º quadro)
    sair: cbz(0.45, 0, 0.55, 1),      // começa e termina devagar
    camera: cbz(0.65, 0, 0.35, 1),    // curva em S
    linha: cbz(0.29, 0.11, 0, 1),     // marca-texto e linha
    contar: cbz(0.05, 0.92, 0.6, 1),  // número que conta
  };

  // progresso 0..1 de t entre t0 e t0 + d, com a curva
  const ep = (t, t0, d, curva) => curva(clamp((t - t0) / d));
  const NEUTRO = { a: 1, s: 1, dx: 0, dy: 0, blur: 0 };

  // entrar: fade 0,36 s + sobe 18 px + escala 0,94 → 1 em 0,6 s + desfoque 2,5 → 0 em 0,28 s
  // o.lado: em vez de subir, chega de lado (px; negativo = vem da esquerda)
  function entrar(t, at, o = {}) {
    const k = ep(t, at, o.dur ?? 0.6, CURVAS.entrar);
    return { a: ep(t, at, o.fade ?? 0.36, CURVAS.fade), s: lerp(o.de ?? 0.94, 1, k), dx: (1 - k) * (o.lado ?? 0),
      dy: (1 - k) * (o.sobe ?? (o.lado ? 0 : 18)), blur: (1 - ep(t, at, 0.28, CURVAS.entrar)) * (o.desfoque ?? 2.5) };
  }

  // sair: 0,45 s, desce 10 px, escala 1 → 0,97, desfoque 0 → 2
  function sair(t, out, o = {}) {
    if (out == null || t < out) return { ...NEUTRO };
    const k = ep(t, out, o.dur ?? 0.45, CURVAS.sair);
    return { a: 1 - k, s: 1 - 0.03 * k, dx: 0, dy: k * (o.desce ?? 10), blur: k * 2 };
  }

  // palavra: entra na hora em que é dita (fade 0,45 s, sobe 18 px em 0,8 s, desfoque 1,5 que some em 0,4 s)
  function palavra(t, at) {
    return { a: ep(t, at, 0.45, CURVAS.fade), s: 1, dx: 0, dy: (1 - ep(t, at, 0.8, CURVAS.entrar)) * 18,
      blur: (1 - ep(t, at, 0.4, CURVAS.fade)) * 1.5 };
  }

  // estalo de ícone: escala 0,9 → 1,012 → 1 em 0,56 s (0 antes de começar)
  function estalo(t, at, dur = 0.56) {
    if (t < at) return 0;
    const u = (t - at) / dur;
    return u < 0.62 ? lerp(0.9, 1.012, ep(t, at, dur * 0.62, CURVAS.entrar))
      : lerp(1.012, 1, ep(t, at + dur * 0.62, dur * 0.38, CURVAS.camera));
  }

  const camera = (t, t0, dur) => ep(t, t0, dur, CURVAS.camera);          // 0..1 de um empurrão ou deslize
  const linha = (t, at, dur = 1.0) => ep(t, at, dur, CURVAS.linha);       // 0..1 de uma linha se desenhando
  const contar = (t, at, dur, valor) => Math.round(valor * ep(t, at, dur, CURVAS.contar));

  // respirar: parada, a peça deriva poucos pixels bem devagar (soma de senos: o mesmo t dá sempre o mesmo valor)
  function respirar(t, semente = 0, px = 3) {
    return { dx: px * (0.62 * Math.sin(t * 0.83 + semente * 2.1) + 0.38 * Math.sin(t * 0.41 + semente * 5.3)),
      dy: px * (0.6 * Math.sin(t * 0.67 + semente * 3.7 + 1.3) + 0.4 * Math.sin(t * 0.29 + semente * 1.9)),
      s: 1 + 0.008 * Math.sin(t * 0.52 + semente * 4.4) };
  }

  // junta vários "looks": opacidade e escala multiplicam, deslocamentos somam, o desfoque fica o maior
  function juntar(...looks) {
    return looks.reduce((r, l) => ({ a: r.a * (l.a ?? 1), s: r.s * (l.s ?? 1), dx: r.dx + (l.dx ?? 0), dy: r.dy + (l.dy ?? 0),
      blur: Math.max(r.blur, l.blur ?? 0) }), { ...NEUTRO });
  }

  // grupo: desenha a peça inteira numa camada separada e cola de uma vez, com uma opacidade só
  // (assim o ícone e o fundo nunca ficam em opacidades diferentes no meio do fade)
  const camadas = [];
  let nivel = 0;
  function grupo(ctx, opacidade, desenho, desfoque = 0) {
    if (opacidade <= 0.003) return;
    if (opacidade >= 0.997 && desfoque <= 0.05) { desenho(ctx); return; }
    const w = ctx.canvas.width, h = ctx.canvas.height;
    let cam = camadas[nivel];
    if (!cam || cam.width !== w || cam.height !== h) {
      cam = camadas[nivel] = document.createElement('canvas'); cam.width = w; cam.height = h;
    }
    const g = cam.getContext('2d'), m = ctx.getTransform();
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.globalAlpha = 1; g.filter = 'none';
    g.setTransform(m);
    nivel++;
    try { desenho(g); } finally { nivel--; }
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha *= opacidade;
    if (desfoque > 0.05) ctx.filter = `blur(${(desfoque * Math.hypot(m.a, m.b)).toFixed(2)}px)`;
    ctx.drawImage(cam, 0, 0); ctx.restore();
  }

  // aplica um look em volta do ponto (cx, cy) e desenha a peça em grupo
  function aplicar(ctx, look, cx, cy, desenho) {
    if (look.a <= 0.003) return;
    ctx.save();
    ctx.translate(cx + look.dx, cy + look.dy); ctx.scale(look.s, look.s); ctx.translate(-cx, -cy);
    grupo(ctx, look.a, desenho, look.blur);
    ctx.restore();
  }

  window.M = { clamp, lerp, cbz, ep, CURVAS, entrar, sair, palavra, estalo, camera, linha, contar, respirar, juntar, grupo, aplicar };
})();
