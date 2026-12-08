# Motion

Skill do [Claude Code](https://claude.com/claude-code) que transforma a fala de um vídeo em motion graphics que
**mostram a coisa**, e de preferência a coisa acontecendo, em vez de pílulas com palavras.

Feita para os vídeos do canal Paulo Labs (talking head e tutoriais de IA, em português) e para os editores que trabalham
neles.

## O que ela faz

- Lê a transcrição palavra por palavra e acha as batidas que carregam a mensagem.
- Para cada batida, sobe a **escada da ideia** e fica com o degrau mais alto que se entende sem som:

  | Degrau | O que a tela mostra |
  |---|---|
  | 0 | a frase escrita |
  | 1 | o rótulo (pílula, etiqueta, ícone com palavra) |
  | 2 | a coisa |
  | 3 | a coisa acontecendo |
  | 4 | a ideia por trás |

- Escolhe o tipo de cena num catálogo de 115, com o que cada um mostra, quando usar e como se mexe.
- Cronometra cada peça na palavra e entrega o plano de motion: batida, horário, conceito, cena, texto da tela, lugar,
  entradas e saída.
- Confere o plano com um revisor que responde só OK ou AJUSTAR.
- Se você quiser, renderiza cada gráfico em código com fundo transparente (ProRes 4444), para pôr por cima do vídeo no
  CapCut, no Premiere ou no After Effects.

Um exemplo da escada, na fala "usa o Claude para gerar os assets":

| Degrau | Na tela |
|---|---|
| 1 | logo do Claude e um cartão "ASSETS" |
| 3 | as imagens nascendo do ruído, saindo do Claude |

## Instalar

```bash
claude plugin marketplace add 99phx/motion
claude plugin install motion@motion
```

Ou peça direto no Claude Code: "instala o plugin motion do GitHub 99phx/motion". Ele roda os dois comandos sozinho.

Para atualizar quando sair versão nova: "atualiza o plugin motion" (ou `claude plugin marketplace update motion` e
`claude plugin update motion@motion`).

Sem o sistema de plugins: copie a pasta `skills/motion` para `~/.claude/skills/` e o arquivo
`agents/revisor-de-motion.md` para `~/.claude/agents/`.

O estúdio em código é opcional. Ele precisa de Node 18+ e do `ffmpeg`; na primeira vez que você pedir um render, o
Claude prepara tudo sozinho (veja `skills/motion/estudio/LEIA-ME.md`).

## Usar

No Claude Code, na pasta do vídeo:
- "planeja os motions desse vídeo com a skill motion" (mande o vídeo ou a transcrição com horários);
- "essa batida tá simplista, sobe na escada";
- "renderiza a batida 3 com fundo transparente".

## O que tem aqui

| Caminho | O que é |
|---|---|
| `skills/motion/SKILL.md` | o passo a passo |
| `skills/motion/regras/criatividade.md` | a escada da ideia, os verbos da criatividade, os conceitos simplistas e o que pôr no lugar |
| `skills/motion/regras/escolha.md` | da fala à cena: tabela, desempate, sincronia medida, de onde sai o texto da tela |
| `skills/motion/regras/acabamento.md` | fade de conjunto, receita de movimento, tempo na palavra, zona do rosto, nada com cara de IA, tudo editável |
| `skills/motion/catalogo.md` | os 115 tipos de cena |
| `skills/motion/visual.md` | paleta, fontes, formas e layout |
| `skills/motion/estudio/` | estúdio de motion em código: prévia no navegador e render com transparência |
| `agents/revisor-de-motion.md` | revisor rápido: OK ou AJUSTAR, com uma correção concreta |
