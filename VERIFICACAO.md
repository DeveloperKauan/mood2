# ProbLab 5 — Registro de verificação

## Escopo

Versão 5, construída sobre a versão 4. Preservados: 79 atividades e 235 subitens oficiais, 72 geradores anteriores, 97 desenvolvimentos numéricos, recortes dos enunciados, quatro PDFs, laboratório de distribuições e simulado de itens oficiais. Acrescentados: filtros combináveis, 10 famílias de questões integradas e 190 geradores focalizados em campos dessas questões.

## Testes realizados

| Teste | Resultado |
|---|---|
| Estrutura do banco anterior | 79 grupos / 235 subitens / 72 geradores |
| Estrutura das questões integradas | 10 distribuições × 120 sementes = 1.200 variantes, 5 itens e 19 campos por variante |
| Verificação numérica independente | 19.200 resultados comparados com SciPy e fórmulas independentes de FGM, normalização, transformação e momentos |
| Alternativas e reprodução por semente | Índices válidos, opções sem duplicatas textuais, resultados reproduzíveis; correção a três casas decimais |
| Filtros de treino | Normal + transformação, 12 próximas seleções sem fuga; persistência simulada e limpeza |
| Biblioteca | Hipergeométrica + momentos, somente subitens compatíveis |
| Gerador de provas | Contagens de 1 a 10 nos modos equilibrado e adaptativo; distribuições únicas; bloqueio de configuração insuficiente |
| Prova completa | 10 questões, 50 subitens, 190 campos; uma resposta incorreta e uma em branco; correção parcial, 189 registros sem duplicação |
| Retomada e exportação | Marcadores, rascunho e respostas retomados em armazenamento simulado; exportação Markdown; backup JSON e treino de nova variante após erro |
| Modo legado | Simulado de itens oficiais de 10 itens, correção ao entregar |
| Interface | Chromium em 320, 390, 768 e 1440 px; sete telas sem transbordamento horizontal; inspeção visual da tela de criação |
| PDFs | SHA-256 dos quatro PDFs exportados do HTML portátil idêntico aos originais |
| JavaScript | Nenhum erro de página nos testes automatizados |

## Limitações

A persistência entre recarregamentos foi verificada com armazenamento simulado, porque o navegador de teste bloqueou URLs `file://`. Não houve teste em um iPhone físico nem publicação pública. O algoritmo adaptativo é heurístico, não calibrado psicometricamente. As classificações de habilidades dos itens antigos usam regras textuais e associações de distribuição, enquanto as variantes novas têm metadados explícitos. As demonstrações discursivas continuam autoavaliadas. Questões que dependem da base completa de confrontos de futebol conservam as notas sobre dados faltantes. O novo simulado utiliza problemas inéditos, não os apresenta como questões oficiais.

Servidor local: resposta HTTP 200 para HTML, manifesto, PDF e service worker; arquivo Python bloqueado com 404. O acesso LAN no telefone depende da rede e não foi testado fisicamente.

## Alterações da versão 5.1

- Teste em Chromium com viewport móvel e armazenamento simulado: 16 verificações passaram. O ambiente bloqueia navegação HTTP local e file://; o teste executou o HTML integral com `set_content` e armazenamento em memória.
- Banco oficial como padrão: 235 subitens, sem variantes geradas; alternância de fonte, filtro específico e diagnóstico oficial verificados.
- Pular questões inteiras não altera tentativas, desempenho ou total de respostas da sessão. A fila de puladas pode ser restaurada.
- Os simulados oficiais são abertos por padrão no modo oficial. Simulado integrado continua disponível explicitamente.


## Versão 5.2

- Cobertura: 235/235 subitens oficiais com passos específicos; 138 novos desenvolvimentos, 97 existentes.
- Seleção: 28 atividades e 97 subitens.
- Árvore de origem: 86 recortes PNG referenciados sem caminhos ausentes; quatro PDFs. Os PNGs locais foram abertos e conferidos quanto às dimensões.
- A implementação local foi verificada com Chromium usando HTML carregado diretamente, armazenamento simulado e rotas de teste: navegação, filtro de treino oficial prioritário, resolução, imagem, filtro da biblioteca e simulado prioritário. A publicação foi conferida pela árvore do GitHub; o site de produção não foi testado.
