// render.js — gera o .mov com fundo transparente e, se você passar um vídeo, a prévia sobre ele.
// Uso: node render.js exemplo-duas-vozes
//      node render.js exemplo-duas-vozes --video meu.mp4 --em 12.5   (o gráfico entra aos 12,5 s do vídeo)
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const url = require('url');

const args = process.argv.slice(2);
const nome = args[0] && !args[0].startsWith('--') ? args[0] : 'exemplo-duas-vozes';
const valor = (chave) => { const i = args.indexOf(chave); return i >= 0 ? args[i + 1] : null; };
const video = valor('--video'), em = parseFloat(valor('--em') || '0'), FPS = 25;

(async () => {
  const saida = path.join(__dirname, 'saida'), pasta = path.join(saida, nome + '_quadros');
  fs.rmSync(pasta, { recursive: true, force: true });
  fs.mkdirSync(pasta, { recursive: true });

  // 1. abre a prévia num navegador sem tela e desenha cada quadro (PNG com transparência)
  const nav = await chromium.launch();
  const pag = await nav.newPage({ viewport: { width: 1920, height: 1080 } });
  await pag.goto(url.pathToFileURL(path.join(__dirname, 'previa.html')).href + `?cena=${encodeURIComponent(nome)}&render=1`);
  await pag.waitForFunction(() => window.PRONTO === true, null, { timeout: 15000 });
  const dur = await pag.evaluate((n) => CENAS[n].dur, nome);
  const total = Math.round(dur * FPS);
  for (let q = 0; q < total; q++) {
    const png = await pag.evaluate((t) => { window.desenhar(t); return document.getElementById('palco').toDataURL('image/png'); }, q / FPS);
    fs.writeFileSync(path.join(pasta, String(q).padStart(5, '0') + '.png'), Buffer.from(png.split(',')[1], 'base64'));
  }
  await nav.close();

  // 2. junta os quadros num .mov ProRes 4444 com transparência (para pôr no editor por cima do vídeo)
  const mov = path.join(saida, nome + '.mov');
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-i', path.join(pasta, '%05d.png'),
    '-c:v', 'prores_ks', '-profile:v', '4', '-pix_fmt', 'yuva444p10le', '-alpha_bits', '16', '-vendor', 'apl0', mov]);
  console.log(`pronto: ${mov} (${total} quadros, ${dur} s, com transparência)`);

  // 3. prévia sobre o seu vídeo: o gráfico entra no segundo --em
  if (video) {
    const mp4 = path.join(saida, nome + '_previa.mp4');
    execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', video, '-i', mov, '-filter_complex',
      `[0:v]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps=${FPS}[base];` +
      `[1:v]setpts=PTS-STARTPTS+${em}/TB[g];[base][g]overlay=eof_action=pass:format=auto[v]`,
      '-map', '[v]', '-map', '0:a?', '-c:v', 'libx264', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', mp4]);
    console.log(`prévia: ${mp4} (o gráfico entra aos ${em} s)`);
  }
})().catch((e) => { console.error('erro:', e.message); process.exit(1); });
