---
name: motion
description: Planeja e cria motion graphics para vídeos falados (talking head, tutorial de IA, em português) a partir da fala. Acha as batidas que carregam a mensagem, sobe a "escada da ideia" (mostrar a coisa acontecendo, não pílula com palavra), escolhe o tipo de cena num catálogo de 115, cronometra cada peça na palavra e confere com um revisor. Opcional: renderiza cada gráfico com fundo transparente. Use quando pedirem para planejar ou criar os motions de um vídeo, ilustrar uma fala, dizer que motion vai em cada trecho, revisar se um motion está simplista ou fora de tempo, ou renderizar um gráfico em código.
---

# Motion

Transforma o que a pessoa fala num plano de motion graphics que **mostra a coisa**, e de preferência a coisa
acontecendo. Foi feita para os vídeos do canal Paulo Labs e para os editores que trabalham neles.

Arquivos (leia antes de planejar):
- `regras/criatividade.md`: a escada da ideia, os verbos da criatividade, os conceitos simplistas e o que pôr no lugar.
- `regras/escolha.md`: da fala à cena. O que a fala tem → tipo de cena → alternativas, o desempate, a sincronia medida e
  de onde sai o texto da tela.
- `regras/acabamento.md`: fade de conjunto, a receita de movimento, tempo na palavra, zona do rosto, nada com cara de IA,
  tudo editável.
- `catalogo.md`: os 115 tipos de cena (o que mostram, quando usar, como se mexem).
- `visual.md`: paleta, fontes, formas e layout.
- `estudio/LEIA-ME.md`: o estúdio em código, para renderizar gráficos com fundo transparente.

**Faça você mesmo, sem pedir clique.** Rode os comandos (transcrição, instalação, render, conferência) você mesmo e
avise só o resultado, em uma linha. Não peça para a pessoa copiar comando, rodar no terminal ou clicar em botão. Se um
comando já foi feito ("already installed", "not found" ao remover algo que já saiu), siga em frente: não é erro.

## Passo a passo

1. **O que pedir** (uma vez, curto):
   - o vídeo, ou a transcrição com o horário de cada palavra;
   - onde fica o rosto no quadro;
   - o material real que existe: prints, gravações de tela, resultados gerados, logos.
   Se só tiver o vídeo, transcreva com horário por palavra (Whisper com word timestamps) e confira as bordas ouvindo.

2. **O fio do vídeo** (`regras/criatividade.md`, seção 5). Leia a fala inteira e escreva três linhas:
   - os objetos que voltam de uma batida para outra;
   - as 1 a 3 batidas que carregam a mensagem (o momento-assinatura);
   - o ritmo: batida rica em tela cheia alternando com batida leve sobre o orador.

3. **As batidas.** Uma por fala que carrega a mensagem:
   - número, lista, dois lados, ferramenta citada, ação, transformação;
   - mais ou menos um gráfico a cada 10 a 12 s;
   - entre dois gráficos, gravação limpa.

4. **A ideia de cada batida** (`regras/criatividade.md`):
   - Escreva três rascunhos de uma linha: a coisa, a coisa acontecendo, a ideia por trás.
   - Fique com o mais alto que passar nos cinco filtros:
     - o teste do mudo em 1 s;
     - o tempo da fala;
     - a zona do rosto;
     - a variedade com a batida anterior;
     - a verdade (nada inventado).
   - Batida com verbo começa em "a coisa acontecendo".
   - Pílula, etiqueta ou frase escrita: só para nome próprio ou fato curto.

5. **A cena que executa a ideia** (`regras/escolha.md`, seção 2, e `catalogo.md`):
   - Comece pela cena principal da tabela.
   - Troque pela alternativa, ou por outra que chegue mais alto na escada.
   - Se nenhuma executa a ideia, desenhe uma cena nova com o visual da casa e a receita de movimento, e registre no
     catálogo.

6. **O tempo de cada peça** (`regras/acabamento.md`, seção 3):
   - legível de 0,05 a 0,25 s depois do começo da palavra que ela mostra;
   - entrada começando ~0,1 s antes;
   - sai quando a ideia acaba, com no mínimo ~1 s de leitura.

7. **O plano.** Uma tabela por vídeo, com uma linha por batida e estas colunas:
   - número da batida;
   - início e fim;
   - a fala com o horário das palavras-chave;
   - o degrau da escada;
   - o conceito (o que a tela mostra, em uma frase);
   - o tipo de cena;
   - o texto da tela (só palavras que a pessoa disse, ou nome próprio);
   - o lugar: tela cheia, sobre o orador no lado livre, ou atrás do orador;
   - as entradas, palavra por palavra;
   - a saída.

8. **Conferência** antes de mostrar:
   - `regras/criatividade.md`, seção 7: degraus, verbos, momento-assinatura, objetos que voltam, composições repetidas;
   - `regras/acabamento.md`, seção 9.
   Se o agente `revisor-de-motion` estiver instalado, passe o plano (e depois os quadros) para ele: responde só OK ou
   AJUSTAR com uma correção concreta.

9. **Construção:**
   - **No editor** (After Effects, Premiere, CapCut): siga a receita de `regras/acabamento.md` e o visual de `visual.md`.
     Cada gráfico numa trilha; o recorte do orador numa trilha própria quando a peça vai atrás dele.
   - **Em código** (`estudio/`): uma cena por arquivo, com prévia no navegador quadro a quadro e render em `.mov` com
     fundo transparente para pôr por cima do vídeo. A onda de uma voz sai do áudio de verdade com `node envelope.js`.
     Na primeira vez, prepare o estúdio sozinho:
     - confira `node -v` (18 ou mais) e `ffmpeg -version`; no Mac, se faltar, `brew install node ffmpeg`;
     - dentro da pasta `estudio/` desta skill, rode `npm install` e `npx playwright install chromium`;
     - se a pasta da skill não puder ser escrita, copie `estudio/` para a pasta do vídeo e trabalhe lá.

10. **Revisão com o vídeo:**
    - tiras de quadros em volta de cada palavra-chave;
    - nada estala, nada no rosto, cada peça na palavra;
    - corrija e confira de novo.

## Regras do canal (resumo)

- **A fala manda:** cada gráfico mostra a fala daquele momento. Nada inventado: nenhuma tabela, conta, marca ou número que
  a pessoa não disse. Se nenhuma cena encaixa, deixe sem gráfico.
- **Mostre a coisa:** voz vira onda, imagem vira a imagem, preço vira barra, tempo vira régua ou relógio, app vira a
  interface ou o logo. Comparação mostra os dois lados como eles são.
- **Logo de verdade só quando a fala cita o produto.**
- **Recriar em vez de censurar:** crédito, modelo e preço nunca são desfocados. Desfoque só para dado pessoal.
- **Tutorial patrocinado:**
  - a interface do patrocinador é o foco;
  - zoom de no máximo ~1,3x;
  - nada por cima da interface, só um anel em volta do controle e uma etiqueta curta.
- **Resultado citado na fala:** aparece com o arquivo original, com tempo para ver.
- **Tudo editável** e **sem efeitos sonoros prontos** (`regras/acabamento.md`, seções 6 e 7).
