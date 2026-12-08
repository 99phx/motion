# Acabamento: suave, na palavra, longe do rosto

As regras que fazem um motion parecer feito por editor e não por máquina. Valem para qualquer ferramenta: After Effects,
Premiere, CapCut ou o estúdio em código desta skill (`../estudio/`). Tempos a 25 quadros por segundo.

## 1. Nada estala

Paulo sobre um teste: "variou bastante, mas não ficaram suaves"; "coisas mais vivas, com fade".

- **Entrada em fade de conjunto:** a peça inteira (fundo, ícone, texto) entra com UMA opacidade só. Nunca o ícone antes
  do fundo, nunca o texto depois.
- **Primeiro quadro fraco:**
  - no 1º quadro visível, a peça tem no máximo 35 % de opacidade (o ideal é uns 20 %);
  - a subida de 10 % a 90 % leva pelo menos 5 quadros.
- **Saída:** fade de ~0,45 s. Sobre o orador, nunca menos de 6 quadros.
- **Peça parada respira:** deriva de 2 a 4 px, bem lenta, e um leve 0,8 % de escala. Nada fica congelado.
- **Logo:** entra em fade junto com o quadrado dele. Sem sombra do ícone branco vazando no fundo colorido.
- **Sombra:**
  - só no fundo da peça, nunca herdada pelo ícone ou pelo texto de dentro;
  - texto direto sobre o vídeo: sombra macia (desfoque 18, deslocamento 3), nunca dura.

## 2. A receita de movimento

Curvas em cubic-bezier (as mesmas do CSS e do After Effects, no gráfico de velocidade):

| Verbo | Curva | Uso |
|---|---|---|
| entrar | (0.33, 1, 0.68, 1) | arranca e pousa devagar |
| fade | (0.33, 0.8, 0.5, 1) | ~20 % no 1º quadro |
| sair | (0.45, 0, 0.55, 1) | começa e termina devagar |
| deslizar / câmera | (0.65, 0, 0.35, 1) | curva em S: reposicionar, comparar, viajar |
| linha | (0.29, 0.11, 0, 1) | marca-texto, linha que se desenha |
| contar | (0.05, 0.92, 0.6, 1) | número que conta |

Valores de partida:
- **Entrada padrão:** fade de 0,36 s; sobe 18 px; escala 0,94 → 1 em 0,6 s; desfoque 2,5 → 0 px em 0,28 s.
- **Saída padrão:** 0,45 s; desce 10 px; escala 1 → 0,97; desfoque 0 → 2 px.
- **Palavras de título:**
  - uma a cada 5 a 8 quadros;
  - cada uma sobe 15 a 23 px em 0,7 a 0,9 s;
  - desfoque de 1,4 a 1,8 px que limpa em 10 a 14 quadros.
- **Estalo de ícone:** escala 0,9 → 1,012 → 1 em 0,56 s.
- **Números:** contam em 1,3 a 2,2 s.
- **Crescer de um ponto:** curva em S de 0,8 s.

Regras de movimento:
- **Borrão de movimento** em tudo que viaja rápido.
  - Câmera que desliza sobre texto: obturador curto, para o texto continuar legível no pico.
  - Todo deslize termina parado e nítido antes do corte.
- **Corte de câmera dentro de uma cena vira movimento contínuo:** 0,4 a 0,8 s, curva em S.
- **Cena de tela cheia:** entra e sai da gravação com corte seco, sem clarão nem desfoque.
- **Ultrapassagem (quicar):** só onde foi medida. Na dúvida, assenta sem quicar.

## 3. Na palavra

Paulo sobre um teste: "fora de timing".

- **Horário das palavras:** transcreva com horário por palavra (Whisper com word timestamps). Confira as bordas ouvindo:
  palavras repetidas e emendadas enganam a transcrição.
- **Alvo:**
  - cada peça aparece (ainda fraca) de 0,00 a 0,16 s depois do começo da palavra que ela mostra;
  - fica legível até +0,24 s;
  - nunca antes da palavra.
- **O fade atrasa a leitura:** a peça leva uns 0,2 s para ficar legível, então comece a entrada ~0,1 s antes da palavra e
  confira em quadros seguidos em volta dela.
- **Não adiante a cena inteira** para uma peça chegar antes: isso adianta todas juntas. Ajuste peça por peça.
- **Duração:**
  - cada peça fica até a ideia acabar, com no mínimo ~1 s de leitura;
  - sai cabendo antes do fim do trecho;
  - a cena sai assim que a fala dela termina.
- **Começo em movimento:** a animação já começa se mexendo no primeiro quadro, sem tela vazia esperando.

## 4. Zona do rosto

Paulo sobre um teste: "na frente da minha cara, sem rotoscopia".

- **A caixa da cabeça:**
  - do centro do rosto, 0,17 da largura do quadro para cada lado;
  - 0,22 da altura para cima e 0,30 para baixo.
  - Em 1280x720, com o rosto em (666, 209), a caixa vai de x 448 a 870 e de y 50 a 425.
- **Peça que entra nessa caixa:** vai para TRÁS do orador (rotoscopia: o recorte do orador numa trilha própria, por cima
  do gráfico) ou sai dela.
- **Peça que encosta no cabelo ou na orelha**, mesmo fora da caixa, também vai para trás.
- **Lados livres:** em 1280x720, x < 440 e x > 880. Embaixo, abaixo do queixo, só com degradê escuro para ler.

## 5. Nada com cara de IA

- **Texto:**
  - nenhum texto que ninguém disse ("Cartão de teste", "Dica", "Novo");
  - em janela de app, texto vira linhas cinzas de placeholder, não frases inventadas;
  - português correto, com acento.
- **Enfeites proibidos:** selo "com IA", estrelinha de IA, emoji, gradiente roxo.
- **Etiqueta minúscula sozinha** como única peça na tela: proibida.
- **Fontes:** só as da casa (`../visual.md`).
- **Nada inventado:** nenhuma marca, número, preço ou tabela que a fala não tem.

## 6. Tudo editável

O Paulo e os editores mexem depois, então cada coisa fica separada.

- **Cada gráfico** sai com fundo transparente (ProRes 4444 `.mov`), numa trilha própria.
- **O recorte do orador** (rotoscopia) é uma trilha própria, por cima do gráfico que vai atrás dele.
- **Mídia, prints e webcam** entram como trilhas próprias, com o arquivo original. Nunca um plano com a webcam queimada.

## 7. Som

- Sem pacote pronto de efeitos sonoros.
- O editor escolhe da biblioteca do canal: poucos efeitos, cada arquivo uma vez só, no quadro da ação (a peça que pousa,
  o clique, a troca).

## 8. Ritmo (medido em 8 vídeos de referência)

- **Frequência:** um gráfico a cada 10 a 12 s (mediana 11,8 s).
- **Duração:** uma cena dura 4,6 s na mediana.
- **Ocupação:** os gráficos ocupam de 17 % a 41 % do tempo.
- **Entrada:** o gráfico entra junto da palavra (mediana −0,11 s; 99 % entre −0,30 e +0,45 s).
- **Entre gráficos:** gravação simples entre dois gráficos; nunca a mesma cena duas vezes seguidas.
- **Repetição:** nunca a mesma tela pouco depois de ela aparecer (confira contra a abertura).

## 9. Conferência antes de mostrar

Olhe tiras de 6 quadros seguidos em volta de cada entrada e de cada saída e confira:
- algo aparece inteiro de um quadro para o outro?
- algo cobre o rosto?
- algum texto está cortado?
- alguma peça ficou parada tempo demais?
- a ideia se entende sem som?
