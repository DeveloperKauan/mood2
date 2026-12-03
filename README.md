# ProbLab 5.1

Laboratório adaptativo de Probabilidade I (SME0800), com exercícios das listas 5 e 6 e dos slides V e VI, treino por habilidades e simulados.

## O que mudou na versão 5.1

- **Pular questão:** avance sem revelar a resolução, contabilizar erro ou alterar seu desempenho.
- **Retomar puladas:** restaure as questões ignoradas na sessão.
- **Somente questões oficiais:** ativado por padrão, exclui questões geradas e reúne os 235 subitens das quatro fontes de estudo.
- **Filtros combináveis:** selecione a fonte, a distribuição, o assunto, a habilidade e a dificuldade.
- **Simulados oficiais:** modo padrão quando o banco oficial está selecionado; o simulado integrado com questões geradas continua disponível como opção.
- Respostas numéricas com três casas decimais.

## Como executar

Não é necessário instalar dependências de frontend. O projeto é estático.

- Windows: execute `Iniciar_Windows.bat`.
- macOS/Linux: execute `bash Iniciar_Mac_Linux.sh`.
- Alternativa: execute `python iniciar.py` na raiz (Python 3).

Para hospedar no Netlify, conecte este repositório e publique a raiz do projeto (diretório `.`), sem comando de build.

## Estrutura

| Caminho | Conteúdo |
| --- | --- |
| `index.html` | Aplicação principal |
| `src_v5/` | Módulos e estilos da interface |
| `assets/` | Materiais de referência e imagens dos exercícios |
| `manifest.webmanifest` e `sw.js` | Recursos PWA |
| [LEIA-ME.md](LEIA-ME.md) | Manual detalhado |
| [VERIFICACAO.md](VERIFICACAO.md) | Registro de validações |

## Validação

O pacote 5.1 registra 16 verificações automatizadas de comportamento. Consulte o relatório de verificação para conhecer o escopo e as limitações dos testes.

Projeto de estudo pessoal; não é uma plataforma oficial da USP.
