# ProbLab 5.2 — SME 0800 | Probabilidade I

Aplicação local e privada, sem login, APIs, serviços externos ou custos de execução. Os quatro PDFs fornecidos estão em `assets/`. O pacote web carrega inicialmente apenas o HTML (cerca de 326 kB); as imagens dos enunciados são carregadas quando abertas.

## Começar no computador

1. Extraia toda a pasta do ZIP, sem mover apenas o `index.html`.
2. Tenha o Python 3 instalado. No Windows, clique duas vezes em `Iniciar_Windows.bat`. No Mac/Linux, abra o Terminal nessa pasta e rode `python3 iniciar.py` (ou `sh Iniciar_Mac_Linux.sh`).
3. O navegador abre automaticamente o endereço local. Deixe o terminal em execução; Ctrl+C para encerrar.

Para uso só no computador, `python iniciar.py --somente-pc` (ou `python3 iniciar.py --somente-pc`) limita o servidor à própria máquina. O HTML portátil separado funciona sem o servidor em navegadores desktop que permitam JavaScript em arquivos locais. Não use o `index.html` do pacote isoladamente; ele depende da pasta `assets/`.

## iPhone e Android

Com o computador e o telefone na mesma rede Wi-Fi confiável, abra no Safari/Chrome o endereço **Celular** exibido pelo terminal, por exemplo `http://192.168.1.7:8000/`. O número real depende da sua rede. Permita o acesso do Python pela rede privada se o firewall solicitar. Se não funcionar, confirme que os dois aparelhos estão na mesma rede, que o computador não dormiu e que a rede não isola clientes. Não exponha essa porta na internet. O computador deve permanecer ligado e o servidor em execução.

O Safari/Quick Look do iOS pode exibir HTML baixado sem executar JavaScript. Portanto, use o endereço HTTP do pacote em vez da prévia do arquivo. A adição à tela inicial e o cache offline completo via service worker exigem um contexto seguro (HTTPS ou localhost). O endereço LAN HTTP do celular normalmente não permite service worker. Não foi publicado nenhum site externo; se desejar hospedagem privada, preserve os PDFs e controles de acesso. Em hospedagem HTTPS estática, mantenha a pasta completa e `sw.js`; o service worker tenta armazenar todos os recursos depois do primeiro carregamento.

## Como estudar

- Abra **Progresso → Diagnóstico de 12 itens**. A bateria amostra suporte, FDP/FDA, condicional, transformação, modelos discretos e contínuos, momentos e aproximações.
- Use **Treino → Adaptativo**. Por padrão, o banco contém apenas questões das listas e dos slides. Para incluir variantes inéditas, desmarque **Somente questões oficiais** ou selecione todas as fontes. Após erros, indique a dificuldade ou use a sugestão quando disponível. O algoritmo combina famílias distintas de questões, nível, recência e uma proteção de cobertura; ele não é um teste psicométrico calibrado.
- Em **Listas**, localize cada exercício da Lista 5, Lista 6 e dos slides V/VI. Os 79 grupos correspondem a 55 exercícios de listas e 24 atividades dos slides (incluindo exemplos, exercícios propostos, práticas e questões abertas). São 235 subitens: 194 objetivos numéricos e 41 discursivos/abertos. Os enunciados resumidos foram organizados por subitem; o botão **Enunciado original** exibe a imagem do material fornecido. A imagem pode ter uma continuação em outra página. Nos exercícios com dados ausentes ou inconsistências, há notas de hipótese.
- A consulta de fórmulas é permitida e não penalizada. Responda com **três casas decimais**. A correção usa o resultado arredondado a três casas, sem arredondar etapas intermediárias; aceita vírgula, ponto e fração simples. Em questão explicitamente percentual, informe porcentagem (ex.: `99,107` ou `99,107%`). Uma probabilidade não nula muito pequena pode ser `0,000` quando arredondada.
- As discursivas são comparadas a uma solução comentada e autoavaliadas por rubrica, não corrigidas semanticamente por IA.
- **Treino → Filtrar treino**: escolha uma ou mais distribuições, habilidades, fonte, assunto e dificuldade. Há união (OU) dentro das seleções de distribuições/habilidades e interseção (E) entre categorias. O botão Aplicar filtros inicia uma seleção compatível; as preferências são salvas. O filtro oficial reúne as quatro fontes e permanece ativo ao trocar assunto ou habilidade. O botão **Pular questão** avança para outra atividade sem abrir a solução, registrar erro ou contar como resposta. A atividade inteira fica temporariamente fora da seleção até clicar em **Retomar puladas**; ela continua disponível na biblioteca. **Ver resolução** continua sendo uma consulta registrada. Em Listas, filtros independentes exibem apenas os subitens correspondentes. A classificação dos exercícios antigos é heurística, baseada nos enunciados e nas famílias de distribuição; os 190 novos geradores têm etiquetas explícitas.
- **Provas → Simulado integrado (questões geradas)**: escolha 1 a 10 questões completas, com cinco itens a–e por questão e 19 campos por questão (3 escolhas e 16 resultados numéricos). Selecione pelo menos tantas distribuições quanto questões. São usados modelos distintos, sem repetição na prova. O modo equilibrado procura misturar discretas e contínuas; o modo adaptativo prioriza dificuldades observadas. A prova pode ter até 50 subitens e 190 campos.
- Cada questão integrada contém (a) modelo, parâmetros, suporte e normalização; (b) FMP/FDP, FDA e quantil; (c) probabilidades, condicionamento e independência; (d) transformação linear com coeficiente negativo, suporte, probabilidade e função transformada; (e) esperança, variância, FGM, momentos da transformação e covariância/variância de soma. As aproximações e demonstrações completas permanecem no treino e materiais, não são forçadas a todas as distribuições.
- Navegue pelos números de questão e pelas letras, marque questões, escreva rascunhos e consulte fórmulas. A correção aparece somente ao entregar. A nota é de 0 a 10; todas as questões e os cinco itens de cada uma têm peso igual; os campos dentro de cada item têm peso igual. Campos vazios valem zero na prova, sem gerar evidência fictícia no histórico. Resultados apresentam diagnóstico por habilidade, correção comentada e treino de nova variante. Exporte o relatório Markdown se quiser compartilhar com uma IA.
- O **Simulado de itens oficiais** abre por padrão na tela Provas quando o banco oficial está selecionado, com 10, 15, 20 ou 30 itens numéricos oficiais (até o número disponível), navegação, marcação e correção ao entregar. Os tempos são sugestões, sem bloqueio.
- Em **Fórmulas**, explore o laboratório de distribuições, FDP/FMP e FDA, quantis e transformação Y=aX+b. A tabela normal está no treino. Os cálculos usam precisão interna; os resultados são exibidos a três casas decimais.
- **Revisão** inclui erros, consultas e itens elegíveis para repetição. A adaptação é heurística e não estima a nota da prova real.

## Progresso e versões

Os dados ficam no armazenamento local daquele navegador/origem. Exporte o JSON em **Progresso** antes de trocar de dispositivo, URL, rede ou navegador. Importe o JSON das versões 3, 4 ou 5 para restaurar as tentativas. A versão 5 também inclui a prova integrada em andamento ou corrigida no backup. A importação substitui o histórico após sua confirmação. Rascunhos, simulados e sessões em andamento são retomados no mesmo navegador; backups JSON da versão 5 incluem o simulado integrado, mas não as sessões de treino ou o simulado oficial antigo em andamento. Não há sincronização automática. Caso o armazenamento esteja indisponível, o aplicativo avisa; exporte antes de fechar.

## Conteúdo e limites

Material de estudo não oficial criado a partir de `SME0800_Lista5.pdf`, `SME0800_Lista6.pdf`, `Aula_SME0800_PARTE_V.pdf` e `Aula_SME0800_PARTE_VI.pdf` (Katiane S. Conceição, ICMC/USP, 2026.2). Os gabaritos calculados e as explicações são auxiliares, não foram homologados pela disciplina. Os dois exercícios práticos sobre futebol dependem da base de 60 confrontos que não foi anexada. As inconsistências identificadas permanecem documentadas, não foram silenciosamente corrigidas. Exercícios de reforço são inéditos e marcados como tais.

## Arquivos

- `index.html`: aplicação web sem dependências externas.
- `assets/`: recortes dos enunciados e PDFs originais.
- `iniciar.py`, `Iniciar_Windows.bat`, `Iniciar_Mac_Linux.sh`: servidor HTTP local com lista explícita de arquivos permitidos.
- `manifest.webmanifest`, `sw.js`, ícones: instalação/cache em contexto seguro quando suportado.


## Versão 5.2

A aba Melhores reúne 28 atividades (97 subitens), selecionadas por valor pedagógico, não por previsão de prova. O filtro funciona no treino, biblioteca e simulados. Os 235 subitens oficiais têm desenvolvimento específico, com 138 novos desenvolvimentos. Os enunciados originais ficam abertos no treino; se o recorte falhar, o site tenta recarregar a imagem, usa o GitHub como alternativa e oferece links para os PDFs.
