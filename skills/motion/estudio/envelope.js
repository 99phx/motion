// envelope.js — a onda de verdade de uma fala, para a cena desenhar a voz (e não uma onda inventada).
// Uso: node envelope.js meu.mp4 --de 0 --ate 6.3 [--nome VOZ]
// Imprime uma linha de JS para colar no arquivo da cena:  const VOZ = { hz: 40, at: 0, v: [0.00, 0.12, ...] };
// v vai de 0 (pausa) a 1 (sílaba forte), 40 valores por segundo; `at` é o segundo do vídeo da primeira amostra.
const { execFileSync } = require('child_process');

const args = process.argv.slice(2);
const valor = (k, d) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : d; };
const arquivo = args[0], de = parseFloat(valor('--de', '0')), ate = parseFloat(valor('--ate', '6')), nome = valor('--nome', 'VOZ');
const SR = 16000, HZ = 40, hop = SR / HZ, win = Math.round(hop * 1.6);

// 1. áudio do trecho em números (mono, 16 kHz)
const raw = execFileSync('ffmpeg', ['-v', 'error', '-ss', String(de), '-t', String(ate - de), '-i', arquivo,
  '-vn', '-ac', '1', '-ar', String(SR), '-f', 's16le', '-'], { maxBuffer: 1 << 28 });
const x = new Int16Array(raw.buffer, raw.byteOffset, raw.length >> 1);

// 2. força da voz em janelas curtas (RMS)
const n = Math.floor(x.length / hop), rms = [];
for (let i = 0; i < n; i++) {
  let s = 0, k = 0;
  for (let j = Math.max(0, i * hop - win / 2); j < Math.min(x.length, i * hop + win / 2); j++) { const q = x[j] / 32768; s += q * q; k++; }
  rms.push(Math.sqrt(s / Math.max(1, k)));
}

// 3. chão = ruído da sala, teto = sílaba forte: as pausas entre as palavras descem perto de zero, como numa onda de verdade
const ord = [...rms].sort((a, b) => a - b), pct = (p) => ord[Math.min(ord.length - 1, Math.floor(p * ord.length))];
const lo = pct(0.12), hi = pct(0.97);
let v = rms.map((r) => Math.pow(Math.min(1, Math.max(0, (r - lo) / Math.max(1e-6, hi - lo))), 0.8));
v = v.map((q, i) => 0.2 * (v[i - 1] ?? q) + 0.6 * q + 0.2 * (v[i + 1] ?? q));   // tira o serrilhado sem apagar as sílabas

console.log(`const ${nome} = { hz: ${HZ}, at: ${de}, v: [${v.map((q) => q.toFixed(2)).join(', ')}] };`);
