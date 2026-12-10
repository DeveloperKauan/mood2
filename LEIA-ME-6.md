# ProbLab 6.5 — atualização de estudo

No treino, use **F** para lembrar a fórmula e **H** para revelar uma dica. O formulário no cabeçalho pesquisa propriedades por assunto. Nenhuma dica mostra o valor final. As dicas usadas são salvas sem penalizar o desempenho.

Os seis novos simulados são autorais, com modelos inspirados nas três provas, cada um com resolução e resultados numéricos. Consulte a aba Simulados e selecione Criar simulado para praticar uma combinação de 1 a 10 questões. Use Treinar com dicas para resolver um caderno sem restrições de prova.

Abra `index.html` após extrair o ZIP. Veja o README para a compilação opcional do Liquid Glass original.

---

# ProbLab 6 — revisão integral SME0800

## Como abrir
Extraia todos os arquivos juntos. Abra `index.html` ou `ABRIR.bat` no Windows. Funciona localmente e sem internet, sem Git, Python, npm ou Netlify. Use sempre o mesmo navegador e caminho do arquivo para manter o progresso. Exporte backups pelo menu Materiais ou pelo menu lateral.

## O que há no banco
- 206 blocos de atividade: 124 de slides I–VI (17 + 17 + 32 + 34 + 9 + 15), 55 de listas 5–6, 14 blocos de avaliações (Q2 da P3 separada em a/b), 13 de simulados do Raio-X.
- 386 campos numéricos conferíveis; atividades simbólicas, demonstrações, questões com tabelas e itens compostos incluem resolução e autoavaliação. Nem todos os subitens são campos numéricos independentes.
- Provas e slides são padrão; listas e simulados separados; nenhum exercício gerado no banco principal. O laboratório anterior 5.1, com variantes geradas, continua acessível separadamente.
- As fontes PDF das seis partes, duas listas, Raio-X e imagens locais são incluídas. Alguns slides originais contêm respostas. As fotos de prova foram recortadas para excluir cabeçalhos pessoais. A foto da P3 está incompleta.

## Divergências do Raio-X corrigidas
- P1-Q1: complemento da união adotado conforme PDF; barra não totalmente nítida na foto.
- P2-Q3: curtose de Pearson de uma Bernoulli(0,6) = 7/6; excesso = -11/6. O PDF acrescenta 3 à curtose por engano.
- P3-Q1 e Q2a: reconstruídas do PDF, sem foto completa para confirmar. P3-Q2b: na foto lê-se três retiradas para Manoel, duas com reposição para Pedro; início cortado, solução condicionada à hipótese sem reposição e à composição 5+2.
- P3-Q3b: 12 anos totais => 0,931; se a expressão significasse 12 adicionais => 0,884. Q3c: menos de 2 assintomáticos = 0,909.
- P3-Q4b: evento nível superior a 100, leitura 121,383. Bônus: taxa 6/h e 15 min, resultado 0,223.
- Simulado 2-Q3: correção da curtose. Simulado 3-Q4b: cálculo com quantil preciso => 93,421.

## Limitações
As atividades I–IV foram transcritas e resolvidas a partir dos slides, preservando exemplos e exercícios identificados; as atividades empíricas dependem de dados que o estudante deve obter. As questões V–VI e listas preservam o banco 5.1 e suas resoluções, incluindo as 97 entradas com passos adicionais. O código e o progresso da edição 5.1 não são migrados automaticamente para o novo banco; a versão anterior fica no arquivo `laboratorio.html`. A nota dos simulados é autoatribuída, não uma correção oficial. A coleção “Melhores” é uma curadoria pedagógica, não uma previsão estatística de prova. Algumas transcrições precisam ser comparadas com os originais, disponíveis em cada atividade.

Uso pessoal; não foi publicado em nenhum serviço externo.

## Testes da interface
- JavaScript verificado com Node. Chromium: abertura do HTML com CSS/JS incorporados e armazenamento simulado; filtros, prioridade inicial, pular/retomar, correção decimal e fracionária, autoavaliação, carregamento de imagens, prova sem gabarito durante a tentativa, retomada de respostas, nota manual e largura móvel passaram. O ambiente bloqueia navegação file:// e HTTP; a persistência real no navegador do usuário não foi testada.
- Todas as imagens referenciadas verificadas com Pillow; todos os PDFs referenciados presentes.

## Versão 6.1 — notação matemática
As fórmulas do banco principal foram compostas em LaTeX e pré-renderizadas em SVG pelo MathJax. Não há download de fontes ou bibliotecas ao abrir o site. A opção LaTeX ativado/Texto original alterna a apresentação, preservando os enunciados e as resoluções transcritos. Em telas pequenas, expressões longas podem ser roladas horizontalmente. A conversão automática de notação informal foi conservadora; consulte o texto original em caso de ambiguidade. Não houve revisão do conteúdo matemático nem alteração do banco de respostas.

## Versão 6.2 — resoluções explicadas

- 57 atividades receberam resoluções ampliadas: 14 blocos das três provas anteriores (P1: 5; P2: 3; P3: 6), mais 43 exercícios dos slides (I: 3, II: 6, III: 16, IV: 10, V: 3, VI: 5). Todos os 206 blocos do banco anterior foram preservados.
- As novas soluções usam 263 expressões matemáticas pré-renderizadas localmente pelo MathJax, com explicação das hipóteses, cálculos por etapa, interpretação e cuidados.
- Na aba Provas, clique em Ver resoluções explicadas para consultar sem iniciar/alterar tentativa; no treino, Ver resolução explicada abre o desenvolvimento sem registrar desempenho. A correção de uma prova em andamento só aparece depois da entrega.
- A aba Melhores separa os 57 blocos ampliados e mantém os outros 59 anteriormente prioritários em uma seção complementar. O filtro Slides essenciais restringe o treino às 43 atividades dos slides ampliadas.
- Foram conferidos independentemente os 40 campos numéricos das provas usando somas, integrais e distribuições. Os campos simbólicos continuam sujeitos à autoavaliação. Os 43 exercícios foram selecionados por semelhança de habilidades com as provas fornecidas, não por uma previsão de incidência em uma avaliação futura.
- As partes ilegíveis das fotos continuam sinalizadas; P1-Q1, P3-Q1 e P3-Q2 não se tornam transcrições confirmadas por receberem uma resolução ampliada. As outras 149 atividades conservam as resoluções anteriores.
- Testes: renderização das 263 expressões sem erro TeX; Chromium com HTML/CSS/JS incorporados e armazenamento simulado: consulta sem alteração de desempenho, filtro de 43 slides, correção numérica, pular, retomada de prova, correção após entrega, alternância LaTeX e largura de tela móvel. Todas as referências a fontes locais existem. Fórmulas largas permitem rolagem horizontal.
- Funcionamento offline. Não foi feito deploy nem teste no computador do estudante. Se quiser preservar o progresso de outra pasta, exporte-o na edição anterior e importe nesta.

## Atualização 6.3

Consulte `README.md` para a edição mobile, as novas regras de correção, instalação PWA e integração opcional Liquid Glass. O banco e as resoluções da edição 6.2 foram preservados.

## Versão 6.4 — interface única

A mesma aplicação agora tem animações nos controles de desktop e celular, com lente de seleção arrastável, transições e efeitos de resposta. Consulte README.md. O motor óptico oficial Liquid Glass não foi compilado; o efeito distribuído é implementado em CSS/JS.
