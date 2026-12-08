# Estúdio de motion em código

Para quando o gráfico vai ser feito em código (pelo Claude), em vez de no After Effects ou no CapCut. Cada cena é um
arquivo; a prévia roda no navegador quadro a quadro e o render sai em `.mov` com fundo transparente, pronto para pôr por
cima do vídeo no editor, numa trilha própria.

Requisitos: Node 18 ou mais novo e o `ffmpeg` no PATH. Na primeira vez, dentro desta pasta (o Claude faz isso sozinho
quando alguém pede o primeiro render):

```bash
npm install
npx playwright install chromium
```

## Usar

1. **Prévia:** abra `previa.html` no Chrome. Para outra cena, use `previa.html?cena=nome` na barra de endereço.
   - As setas andam 1 quadro; Shift + seta anda 10; espaço toca.
   - Para testar opções sem mexer no arquivo: `?cena=nome&opcoes={"sai":5.2}`.
2. **Render:** `node render.js nome-da-cena`. Sai `saida/nome-da-cena.mov` (ProRes 4444, fundo transparente, 1920x1080,
   25 qps).
3. **Prévia sobre o vídeo:** `node render.js nome-da-cena --video seu.mp4 --em 12.5` gera
   `saida/nome-da-cena_previa.mp4`, com o gráfico entrando aos 12,5 s.
4. **Onda de verdade de uma fala:** `node envelope.js seu.mp4 --de 0 --ate 6.4 --nome VOZ` imprime uma linha
   `const VOZ = {...}` para colar na cena. Use quando a fala cita voz ou som: a cena desenha a voz, não um nome numa
   caixa.

## Arquivos

| Arquivo | O que é |
|---|---|
| `estilo.js` | o visual: cores, fonte, cartão, pílula, quadrado de ícone, texto com e sem sombra, ícones de traço |
| `motion.js` | os verbos e as curvas: `entrar`, `sair`, `palavra`, `estalo`, `camera`, `linha`, `contar`, `respirar` e `grupo`. O `grupo` desenha a peça inteira numa camada e cola com uma opacidade só: é o fade de conjunto |
| `cenas/` | uma cena por arquivo: `CENAS['nome'] = { dur, opcoes, draw(ctx, t, o) }`, desenhada em 1280x720 |
| `envelope.js` | a onda de uma fala tirada do áudio |
| `render.js` | quadros PNG com transparência → `.mov` (e a prévia sobre o vídeo) |

As curvas e os tempos de `motion.js` são os de `../regras/acabamento.md`. As cores de `estilo.js` são um ponto de
partida: para o azul da casa, use os valores de `../visual.md`.

## Uma cena nova

1. Copie `cenas/exemplo-duas-vozes.js` com outro nome e troque a chave em `CENAS['...']`.
2. Escreva no topo a fala com o horário de cada palavra (segundos desde o começo do gráfico) e o conceito, em uma frase.
3. Desenhe com `ESTILO` e `M` (os verbos):
   - cada peça entra com `M.entrar(t, at)` na palavra dela;
   - sai com `M.sair(t, out)`;
   - é aplicada com `M.aplicar(ctx, look, cx, cy, desenho)`, que faz o fade de conjunto.
4. Confira na prévia, quadro a quadro, em volta de cada palavra: nada estala, nada no rosto, a ideia se entende sem som.

O exemplo (`exemplo-duas-vozes.js`) compara duas vozes com as ondas de verdade da fala. Uma versão anterior, com duas
pílulas "Minha voz" e "Voz criada", foi reprovada: pílula é simplificar demais para uma comparação.
