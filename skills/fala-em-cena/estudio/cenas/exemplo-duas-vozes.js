// cenas/exemplo-duas-vozes.js — exemplo de cena ligada à fala.
// Fala: "eu não consigo reconhecer [0,48 s] o que é a minha voz [1,62] e o que é a voz [2,78] ali que eu criei [3,60]
// com a OpenArt [4,26]. É [4,98] incrível."
// A frase compara duas vozes, então a cena mostra as duas vozes (e não duas etiquetas): duas faixas no lado livre do
// quadro, longe do rosto, cada uma com a onda de verdade da fala (VOZ_TESTE, tirada do áudio com
// node envelope.js video.mp4 --de 0 --ate 6.4). Cada faixa entra na palavra que a nomeia; no "É incrível" a faixa de
// baixo sobe e as duas ondas se sobrepõem: não dá para separar uma da outra.
// Tempos em segundos do vídeo (renderize com --em 0). Medidas em 1280 × 720.
const VOZ_TESTE = { hz: 40, at: 0, v: [0.48, 0.61, 0.77, 0.74, 0.68, 0.78, 0.75, 0.51, 0.20, 0.18, 0.42, 0.62, 0.61, 0.51, 0.50, 0.54, 0.52, 0.56, 0.47, 0.39, 0.63, 0.91, 1.00, 1.00, 0.94, 0.72, 0.34, 0.08, 0.20, 0.54, 0.65, 0.60, 0.60, 0.62, 0.65, 0.62, 0.56, 0.58, 0.56, 0.52, 0.46, 0.54, 0.80, 0.97, 1.00, 0.96, 0.81, 0.62, 0.38, 0.20, 0.15, 0.14, 0.24, 0.55, 0.64, 0.44, 0.18, 0.05, 0.11, 0.35, 0.72, 0.83, 0.72, 0.54, 0.42, 0.43, 0.46, 0.52, 0.62, 0.75, 0.92, 0.97, 0.84, 0.59, 0.35, 0.21, 0.20, 0.43, 0.75, 0.89, 0.92, 0.91, 0.87, 0.90, 0.77, 0.54, 0.46, 0.47, 0.50, 0.57, 0.69, 0.78, 0.69, 0.41, 0.16, 0.03, 0.02, 0.15, 0.43, 0.62, 0.49, 0.19, 0.03, 0.08, 0.38, 0.72, 0.86, 0.85, 0.78, 0.58, 0.33, 0.17, 0.12, 0.19, 0.42, 0.76, 0.96, 0.98, 0.87, 0.70, 0.56, 0.43, 0.37, 0.51, 0.74, 0.70, 0.45, 0.28, 0.18, 0.17, 0.25, 0.41, 0.52, 0.51, 0.46, 0.43, 0.32, 0.14, 0.02, 0.09, 0.37, 0.44, 0.20, 0.03, 0.00, 0.00, 0.10, 0.40, 0.44, 0.39, 0.41, 0.47, 0.55, 0.55, 0.50, 0.50, 0.61, 0.75, 0.85, 0.79, 0.47, 0.19, 0.09, 0.04, 0.03, 0.17, 0.39, 0.53, 0.56, 0.55, 0.60, 0.61, 0.47, 0.19, 0.05, 0.20, 0.55, 0.77, 0.73, 0.62, 0.65, 0.63, 0.51, 0.47, 0.44, 0.38, 0.34, 0.24, 0.05, 0.00, 0.05, 0.20, 0.23, 0.08, 0.01, 0.00, 0.00, 0.00, 0.04, 0.22, 0.45, 0.56, 0.62, 0.61, 0.55, 0.41, 0.18, 0.03, 0.00, 0.00, 0.03, 0.21, 0.48, 0.60, 0.59, 0.54, 0.33, 0.10, 0.04, 0.08, 0.06, 0.07, 0.25, 0.39, 0.50, 0.58, 0.61, 0.59, 0.53, 0.39, 0.22, 0.08, 0.05, 0.06, 0.04, 0.01, 0.00, 0.00, 0.00, 0.00, 0.00, 0.07, 0.33, 0.52, 0.49, 0.38, 0.46, 0.56, 0.58, 0.67, 0.81, 0.90, 0.95, 0.90, 0.62, 0.35] };

CENAS['exemplo-duas-vozes'] = {
  dur: 6.4,
  opcoes: {
    x: 28, y: 150, w: 420, h: 128, gap: 16,
    grava: 0.56, junta: 4.98, sai: 5.75,
    a: { texto: 'Minha voz', icone: 'microfone', at: 1.64, cores: ['#8a95a8', '#5b6678'], onda: '#475569' },
    b: { texto: 'Voz criada', sub: 'com a OpenArt', subAt: 4.28, icone: 'onda', at: 2.8, cores: ['#6b95ff', '#2f62f0'], onda: '#2f62f0' },
    voz: VOZ_TESTE,
  },
  draw(ctx, t, o) {
    const E = ESTILO, lado = 40, pad = 18, k = M.ep(t, o.junta, 0.6, M.CURVAS.camera);   // k: as duas faixas viram uma
    const subir = (o.h + o.gap) * k, sai = M.sair(t, o.sai);
    // barras fixas: cada uma é uma fatia de tempo da fala, entre o começo da gravação e a junção
    const x0 = o.x + pad, x1 = o.x + o.w - pad, passo = 4, n = Math.floor((x1 - x0) / passo) + 1, fatia = (o.junta - o.grava) / n;
    const alturas = [];
    for (let i = 0; i < n; i++) {
      const a = Math.floor((o.grava + i * fatia - o.voz.at) * o.voz.hz), b = Math.max(a + 1, Math.ceil((o.grava + (i + 1) * fatia - o.voz.at) * o.voz.hz));
      let mx = 0, sm = 0; for (let j = a; j < b; j++) { const q = o.voz.v[j] || 0; mx = Math.max(mx, q); sm += q; }
      alturas.push(0.6 * mx + 0.4 * sm / (b - a));
    }
    // a onda de uma faixa: a frente anda com a fala e cada barra cresce quando ela passa
    function onda(g, eixo, cor, alfa) {
      g.save(); g.fillStyle = cor;
      for (let i = 0; i < n; i++) {
        const tb = o.grava + i * fatia; if (t < tb) break;
        const cresce = M.ep(t, tb, 0.14, M.CURVAS.entrar), h = Math.max(1.4, alturas[i] * 26 * cresce);
        g.globalAlpha = alfa * Math.min(1, cresce * 3); E.caminho(g, x0 + i * passo - 1.2, eixo - h, 2.4, 2 * h, 1.2); g.fill();
      }
      const fim = Math.min(1, (t - o.grava) / (o.junta - o.grava)), cab = M.ep(t, o.grava, 0.3, M.CURVAS.fade) * (1 - M.ep(t, o.junta, 0.3, M.CURVAS.sair));
      if (cab > 0.01 && fim > 0) { g.globalAlpha = alfa * cab * 0.8; g.fillRect(x0 + fim * (n - 1) * passo + 3, eixo - 32, 1.4, 64); }   // cabeça de gravação
      g.restore();
    }
    // uma faixa: cartão branco, quadrado do ícone, rótulo em cima e a onda embaixo
    function faixa(it, y, mostraCartao, rotuloX, rotuloAlinha, iconeA) {
      return (g) => {
        if (mostraCartao > 0.01) { g.save(); g.globalAlpha *= mostraCartao; E.cartao(g, o.x, y, o.w, o.h); g.restore(); }
        if (iconeA > 0.01) { g.save(); g.globalAlpha *= iconeA; E.quadradoIcone(g, o.x + pad, y + 14, lado, it.cores[0], it.cores[1]);
          E.ICONES[it.icone](g, o.x + pad + lado / 2, y + 14 + lado / 2, lado * 0.72, E.cor.branco, t); g.restore(); }
        if (rotuloX != null) E.texto(g, it.texto, rotuloX, y + 44, 24, E.peso.forte, E.cor.tinta, rotuloAlinha, -0.3);
      };
    }
    const yA = o.y, yB = o.y + o.h + o.gap - subir, eixoA = yA + 92, eixoB = yB + 92;
    const lookA = M.juntar(M.entrar(t, o.a.at, { lado: -24, de: 0.97 }), sai), lookB = M.juntar(M.entrar(t, o.b.at, { lado: -24, de: 0.97 }), sai);
    const rx = o.x + pad + lado + 14;
    // faixa de baixo primeiro (fica por baixo quando sobe); no fim o cartão dela some e o rótulo vai para a direita da de cima
    M.aplicar(ctx, lookB, o.x, yB + o.h / 2, (g) => faixa(o.b, yB, 1 - k, null, 'left', 1 - k)(g));   // cartão e ícone da de baixo
    M.aplicar(ctx, lookA, o.x, yA + o.h / 2, (g) => faixa(o.a, yA, 1, rx, 'left', 1)(g));
    // rótulo da de baixo por cima de tudo: desliza até o canto direito da faixa de cima, com um ponto azul na frente
    M.aplicar(ctx, lookB, o.x, yB + o.h / 2, (g) => {
      // troca de lugar em fade (some na 1ª metade da junção, volta no canto direito na 2ª), sem passar por cima da onda
      const wB = E.largura(g, o.b.texto, 24, E.peso.forte, -0.3), k1 = 1 - M.clamp(k / 0.4), k2 = M.clamp((k - 0.6) / 0.4);
      const lx = k < 0.5 ? rx : o.x + o.w - pad - wB, la = k < 0.5 ? k1 : k2;
      if (la > 0.01) { g.save(); g.globalAlpha *= la; E.texto(g, o.b.texto, lx, yB + 44, 24, E.peso.forte, E.cor.tinta, 'left', -0.3);
        if (k >= 0.5) { g.fillStyle = o.b.onda; g.beginPath(); g.arc(lx - 12, yB + 36, 4.5, 0, Math.PI * 2); g.fill(); } g.restore(); }
      if (o.b.sub && t >= o.b.subAt) { const ks = M.ep(t, o.b.subAt, 0.36, M.CURVAS.fade) * (1 - k);
        if (ks > 0.01) { g.save(); g.globalAlpha *= ks; E.texto(g, o.b.sub, lx + wB + 10, yB + 44, 15, E.peso.normal, E.cor.cinza); g.restore(); } }
    });
    // as ondas por cima dos cartões: a de baixo acompanha a faixa dela até se sobrepor à de cima
    M.aplicar(ctx, lookA, o.x, yA + o.h / 2, (g) => onda(g, eixoA, o.a.onda, 1));
    M.aplicar(ctx, lookB, o.x, yB + o.h / 2, (g) => onda(g, eixoB, o.b.onda, k > 0 ? 0.82 : 1));
  },
};
