# ProbLab 6.6 — enunciados e relevância histórica

- Enunciado original no treino, listas, consulta, prova ativa, correção e prévia de simulados. Imagens ampliáveis; PDFs vinculados à página de referência. Os simulados S1–S3 abrem a página 5 do Raio-X. Questões inéditas exibem o próprio enunciado completo.
- P3-Q1 e P3-Q2a não aparecem nas fotos; são reconstruções explícitas, não originais. P3-Q2b é parcial.
- Análise de 14 blocos de três provas (31 pontos, incluindo bônus). Habilidades sobrepostas não somam 31; blocos de leitura incerta recebem meio peso. A classificação é pedagógica e histórica, não uma previsão.
- Mantém 232 atividades, 9 simulados, 57 resoluções ampliadas e progresso local. Os novos filtros de incidência podem ser combinados com os demais.

# ProbLab 6.5

Ambiente pessoal de estudo de Probabilidade I (SME0800), com foco em desktop e compatibilidade móvel. Não é um sistema oficial da USP.

## Novidades

- 232 atividades: 206 preservadas + 26 questões novas em seis simulados, com 101 resultados numéricos calculados e resolução por etapas.
- Nove simulados prontos, incluindo os três do Raio-X, separados das três provas reais. Criador de simulados de 1 a 10 questões, com filtros combináveis.
- Dicas em três níveis: caminho, fórmula/propriedade e montagem da conta. Pressione **F** para consultar diretamente as fórmulas ou **H** para abrir as dicas. O uso de dicas é registrado no progresso, sem penalidade. Formulário pesquisável por 23 assuntos, com 148 expressões em MathML. Dicas e formulário ficam indisponíveis na tentativa de prova.
- Área de trabalho em duas colunas, com fonte, assunto, distribuição, habilidade, dificuldade estimada, situação, tipo, busca e estratégia. Os filtros são classificações heurísticas dos enunciados (não uma classificação oficial).
- Feedback de acerto com Sweep somente após todos os resultados corretos, ou confirmação discursiva; filtros com menu animado. A edição offline usa uma camada independente, inspirada nas animações. A compilação opcional utiliza os componentes originais Liquid Glass, sem alterá-los.

## Executar

Extraia o ZIP e abra `index.html` ou execute `ABRIR.bat`. O modo estático funciona sem internet, npm ou Netlify. O progresso é salvo neste navegador; exporte um backup antes de trocar de pasta, navegador ou endereço.

### Liquid Glass original (opcional)

Com Node.js 22, conexão à internet e npm, execute `glass-build/BUILD_WINDOWS.bat` no Windows ou `bash glass-build/build.sh` no macOS/Linux. O instalador obtém os arquivos upstream em uma revisão fixada, verifica os hashes Git e compila o adaptador. A configuração Netlify também tenta essa compilação; se falhar, o site estático continua utilizável com os efeitos de fallback. O motor original depende de WebGL e View Transitions para Sweep. A compilação não pôde ser validada no ambiente de criação, por falta de acesso ao npm. A camada offline foi testada.

## Validação

Testes de interface em Chromium com armazenamento simulado: carregamento dos 232 itens, dicas progressivas, consulta por assunto, registro de dicas, filtros combinados, seleção por menu animado, correção numérica e animação exclusiva de acerto, acesso a resoluções, nove simulados, modo prova sem dicas, criador personalizado, biblioteca e layout em 1440/1024/390 px. A configuração PWA e o deploy externo não foram testados nesta sessão.

Questões das fotos com leitura ambígua permanecem sinalizadas. A correção automática valida números, não demonstrações. Os novos simulados são autorais, não avaliações oficiais.

## Histórico anterior

# ProbLab 6.4 — interface e movimento

Edição de estudo pessoal de Probabilidade I (SME0800, USP, 2026.2). Mantém o banco de 206 atividades, as 57 resoluções ampliadas, a notação matemática pré-renderizada e todos os materiais do ProbLab 6.2. Não é uma plataforma oficial da USP.

## Abrir no computador (sem instalação)

Extraia todo o ZIP e abra `index.html` (ou `ABRIR.bat` no Windows). Não é necessário Git, npm, Python, conta ou acesso à internet. Mantenha os arquivos e subpastas juntos.

## Usar como app no celular

1. Hospede esta pasta como site estático HTTPS, com `index.html` na raiz. Se usar Netlify, a configuração está em `netlify.toml` e o diretório publicado é `.`. **O ZIP contém materiais de estudo e fotos das avaliações; verifique as permissões antes de escolher uma hospedagem pública.** Para manter o material pessoal, use uma hospedagem HTTPS com acesso controlado.
2. No Android/Chrome, abra o site e use Instalar aplicativo / Adicionar à tela inicial no menu. No iPhone/Safari, use Compartilhar → Adicionar à Tela de Início. O nome e os ícones do app vêm do manifesto.
3. Abra Materiais e clique em Preparar materiais offline enquanto conectado. O app informa quantos arquivos foram guardados e eventuais falhas. O service worker prepara o núcleo do aplicativo primeiro e os PDFs/imagens quando solicitado. O navegador pode remover o cache se faltar espaço; exporte seu progresso periodicamente.

O progresso continua no armazenamento local com a mesma chave da versão 6.2. Em outro dispositivo/origem, use Exportar progresso e Importar progresso. A sincronização automática entre aparelhos não está implementada. O modo local de arquivo funciona sem service worker; o modo PWA exige HTTPS ou localhost.

## Correção

- Primeira etapa: Conferir respostas, sem revelar o valor esperado; correto, incorreto, em branco e formato inválido são estados diferentes.
- Segunda etapa: ajuste a resposta e confira de novo, ou abra o desenvolvimento completo em LaTeX.
- São aceitos decimais com vírgula ou ponto, frações e notação científica. Comparam-se os valores arredondados a três casas decimais; o app lembra quando a forma final não está no padrão exigido na prova. Use os valores numéricos nas unidades pedidas pelo enunciado, sem acrescentar o símbolo % ao campo.
- Checklist específico para cada um dos 14 blocos das provas e orientações por etapa nas questões dos slides. Nenhuma demonstração discursiva recebe uma nota automática. Para concluir uma atividade, a verificação numérica (quando existente) e o checklist de justificativas precisam estar completos; consultar antes de conferir gera uma atividade para revisão, não uma aprovação automática.
- A nota dos simulados continua sendo uma estimativa manual, separada das verificações numéricas. As questões reconstruídas/ilegíveis continuam sinalizadas.
- A aba Provas continua permitindo consultar soluções sem alterar tentativas de prova em andamento.

## Laboratórios visuais

Monty Hall, densidade triangular condicionada, urna da soma de duas retiradas (P1-Q3) e comparação de fiscais (P3-Q2b). Os modelos mostram probabilidades teóricas e simulação ou regiões de integração. Para a bancada isométrica, usamos funções de projeção do kit Anatomy (MIT, commit `1482e8469b0a9e0d8cc18ea2740a01423d29ae80`), com geometria e controles próprios. Referência: https://github.com/wheresryan22/anatomy. Não executamos a auditoria geométrica completa do kit.

## Interface e movimento — versão 6.4

A mesma aplicação funciona no computador e no celular. Os controles de navegação, rotas de treino e índices de prova usam uma lente animada por molas, com expansão durante o deslocamento e ao manter pressionado. Arraste até outra opção e solte para selecionar. Há brilho de confirmação nos botões principais, transições de página, revelação de cartões, abertura de resoluções, preenchimento do indicador de correção, checkboxes e avisos de pular/retomar. As superfícies de leitura permanecem opacas para preservar contraste. Em Materiais, a configuração Animações e interações permite reduzir o movimento, e o aplicativo respeita a preferência do sistema.

Referência: https://liquidglass.onemorethink.dev/llms.txt e https://github.com/bilalgursen/liquid-glass (commit `bd3f6213581817b8f376e4183882c1b5e5683b1c`). A versão distribuída usa uma implementação própria CSS/JS inspirada no movimento da lente e do Sweep, sem WebGL nem React. Não é o motor óptico original nem uma reprodução de todas as animações. O componente GlassTabs original e os arquivos de preparação de build continuam em `glass-build/` para referência; não são carregados pela interface padrão. O ambiente não tem acesso ao npm para compilar o motor oficial.

## Validação da edição

Foram testados 21 casos numéricos e o fluxo principal com Chromium em 390 px e 1280 px: correção sem gabarito, tentativa de novo, checklist, conclusão, pular, consulta de provas, simulação da urna, retomada de rascunho de prova, entrega, filtros e ausência de overflow na tela de celular. O HTML/CSS/JS foi carregado em memória, porque a sessão bloqueou navegação direta por HTTP e file://. Instalação em iPhone/Android, service worker em produção e build Liquid Glass ainda não foram validados. Nenhuma publicação remota foi realizada nesta edição.

### Testes adicionais da versão 6.4

Chromium com HTML/CSS/JS carregados em memória e armazenamento simulado, em 1440, 390 e 320 px: seleção, toque/clique, arrasto com ponteiro e gesto de toque em Chromium emulado, lente dentro da área do controle, navegação em provas, filtros, feedback numérico, aviso de questão pulada, preferência de movimento e largura da página. Não houve erros JavaScript nesses fluxos. O PWA real e Safari/iPhone não foram testados. O banco, as resoluções, o algoritmo de correção e os materiais são os mesmos da versão 6.3.
