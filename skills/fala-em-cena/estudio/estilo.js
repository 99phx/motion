// estilo.js — o visual da casa, num lugar só. Medidas em coordenadas 1280 × 720.
(function () {
  const E = {
    cor: {
      tinta: '#0f172a', cinza: '#64748b', branco: '#ffffff',
      destaque: '#2f62f0', destaqueClaro: '#6b95ff', chip: '#e8efff',
      ardosia: '#5b6678', ardosiaClara: '#8a95a8',
    },
    fonte: 'Inter',
    tamanho: { titulo: 56, rotulo: 24, detalhe: 15 },
    peso: { forte: 700, medio: 600, normal: 500 },
    raio: { cartao: 22, icone: 0.3 },   // ícone: 30 % do lado; pílula: meia altura
    sombra: {
      peca: { blur: 26, dy: 8, cor: 'rgba(8,20,60,0.30)' },   // só por fora da peça, puxada para o azul (nunca cinza sujo)
      texto: { blur: 18, dy: 3, cor: 'rgba(0,0,0,0.42)' },    // texto direto sobre o vídeo: macia, nunca dura
    },
  };
  const f = (px, peso) => `${peso} ${px}px ${E.fonte}`;
  // a sombra do canvas não acompanha a escala: multiplica pela escala atual para valer em 1280 × 720
  const escala = (ctx) => { const m = ctx.getTransform(); return Math.hypot(m.a, m.b); };

  function caminho(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath(); ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  // fundo de uma peça: a sombra liga e desliga aqui dentro, então nada desenhado depois herda sombra
  function fundo(ctx, x, y, w, h, r, cor) {
    const s = E.sombra.peca, k = escala(ctx);
    ctx.save(); ctx.shadowColor = s.cor; ctx.shadowBlur = s.blur * k; ctx.shadowOffsetY = s.dy * k;
    ctx.fillStyle = cor; caminho(ctx, x, y, w, h, r); ctx.fill(); ctx.restore();
  }
  const cartao = (ctx, x, y, w, h, cor = E.cor.branco) => fundo(ctx, x, y, w, h, E.raio.cartao, cor);
  const pilula = (ctx, x, y, w, h, cor = E.cor.branco) => fundo(ctx, x, y, w, h, h / 2, cor);

  // quadrado de ícone DENTRO de uma peça: degradê de cima para baixo e um brilho fino no topo, sem sombra
  function quadradoIcone(ctx, x, y, lado, c1 = E.cor.destaqueClaro, c2 = E.cor.destaque) {
    const g = ctx.createLinearGradient(0, y, 0, y + lado); g.addColorStop(0, c1); g.addColorStop(1, c2);
    ctx.save(); ctx.fillStyle = g; caminho(ctx, x, y, lado, lado, lado * E.raio.icone); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1; caminho(ctx, x + 0.5, y + 0.5, lado - 1, lado - 1, lado * E.raio.icone - 0.5); ctx.stroke();
    ctx.restore();
  }

  function largura(ctx, s, px, peso, ls = 0) {
    ctx.save(); ctx.font = f(px, peso); ctx.letterSpacing = `${ls}px`; const w = ctx.measureText(s).width; ctx.restore(); return w;
  }
  // texto dentro de uma peça: sem sombra
  function texto(ctx, s, x, y, px, peso, cor, alinhar = 'left', ls = 0) {
    ctx.save(); ctx.font = f(px, peso); ctx.letterSpacing = `${ls}px`; ctx.fillStyle = cor; ctx.textAlign = alinhar; ctx.textBaseline = 'alphabetic';
    ctx.fillText(s, x, y); ctx.restore();
  }
  // texto direto sobre o vídeo: sombra macia
  function textoSobreVideo(ctx, s, x, y, px, peso, cor = E.cor.branco, alinhar = 'left', ls = 0) {
    const sh = E.sombra.texto, k = escala(ctx);
    ctx.save(); ctx.shadowColor = sh.cor; ctx.shadowBlur = sh.blur * k; ctx.shadowOffsetY = sh.dy * k;
    texto(ctx, s, x, y, px, peso, cor, alinhar, ls); ctx.restore();
  }

  // ícones de traço branco, com a mesma espessura (cerca de 7 % do tamanho)
  const ICONES = {
    microfone(ctx, cx, cy, s, cor) {
      ctx.save(); ctx.strokeStyle = cor; ctx.lineWidth = s * 0.08; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      caminho(ctx, cx - s * 0.13, cy - s * 0.36, s * 0.26, s * 0.44, s * 0.13); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy - s * 0.08, s * 0.24, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, cy + s * 0.16); ctx.lineTo(cx, cy + s * 0.3); ctx.moveTo(cx - s * 0.12, cy + s * 0.3); ctx.lineTo(cx + s * 0.12, cy + s * 0.3); ctx.stroke();
      ctx.restore();
    },
    // onda de voz que mexe de leve com o tempo (viva), sempre igual para o mesmo t
    onda(ctx, cx, cy, s, cor, t = 0) {
      const base = [0.34, 0.62, 0.9, 0.58, 0.3];
      ctx.save(); ctx.strokeStyle = cor; ctx.lineWidth = s * 0.09; ctx.lineCap = 'round';
      base.forEach((b, i) => {
        const h = s * 0.62 * b * (0.72 + 0.28 * Math.sin(t * 5.2 + i * 1.3)), x = cx + (i - 2) * s * 0.17;
        ctx.beginPath(); ctx.moveTo(x, cy - h / 2); ctx.lineTo(x, cy + h / 2); ctx.stroke();
      });
      ctx.restore();
    },
  };

  window.ESTILO = Object.assign(E, { f, escala, caminho, fundo, cartao, pilula, quadradoIcone, largura, texto, textoSobreVideo, ICONES });
})();
