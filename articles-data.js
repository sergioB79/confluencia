// Confluência — Articles Data
// Maintained manually. Run build.py to regenerate article HTML pages.

const ARTICLES = [
  // ── ENSAIOS ────────────────────────────────────────────────
  {
    slug: "motor-que-ninguem-ve",
    title: "O Motor Que Ninguém Vê",
    cat: "ensaios",
    excerpt: "O mercado evoluiu. Os algoritmos tomaram conta do que era território humano. Mas a grande mudança não é que as máquinas estão lá — é que mudaram as regras do que funciona.",
    readTime: 10,
    cover: "",
    tags: ["algoritmos", "mercado", "automação", "liquidez", "HFT"],
    related: ["nem-fogo-nem-gelo", "fases-mercado", "declaracao-universal-trader"]
  },
  {
    slug: "nem-fogo-nem-gelo",
    title: "Nem Fogo Nem Gelo",
    cat: "ensaios",
    excerpt: "Controlar as emoções no trading não significa apagá-las. Significa integrá-las — saber o que estás a sentir, porquê, e o que isso te diz sobre o teu estado de leitura.",
    readTime: 10,
    cover: "",
    tags: ["psicologia", "emoção", "disciplina", "estado mental"],
    related: ["motor-que-ninguem-ve", "fatores-externos-performance", "account-management"]
  },
  {
    slug: "declaracao-universal-trader",
    title: "Declaração Universal do Trader",
    cat: "ensaios",
    excerpt: "Um documento fundacional: os direitos, deveres e princípios de quem opera nos mercados com intenção e consciência. Não é um manifesto motivacional — é uma carta de navegação.",
    readTime: 11,
    cover: "",
    tags: ["princípios", "filosofia", "trader", "identidade"],
    related: ["mandamentos-forex", "nem-fogo-nem-gelo", "motor-que-ninguem-ve"]
  },
  {
    slug: "mandamentos-forex",
    title: "12 Mandamentos do Forex",
    cat: "ensaios",
    excerpt: "Doze princípios fundamentais que definem a relação de um trader com o mercado. Cada um com a sua razão de existir — e a sua forma de ser violado.",
    readTime: 7,
    cover: "",
    tags: ["princípios", "regras", "forex", "disciplina"],
    related: ["declaracao-universal-trader", "12-estrategias-forex", "account-management"]
  },

  // ── TÉCNICA ────────────────────────────────────────────────
  {
    slug: "guia-indicadores",
    title: "Guia de Indicadores",
    cat: "tecnica",
    excerpt: "Os dez indicadores clássicos revisitados com critério: o que medem de facto, em que timeframe funcionam melhor, e onde a maioria os usa mal.",
    readTime: 13,
    cover: "",
    tags: ["RSI", "MACD", "ATR", "indicadores", "análise técnica"],
    related: ["medias-e-sources-indicadores", "mapa-do-grafico", "guia-timeframes-ativos"]
  },
  {
    slug: "medias-e-sources-indicadores",
    title: "Médias e Sources — Indicadores",
    cat: "tecnica",
    excerpt: "Onze tipos de médias móveis e onze sources de preço — uma referência técnica para quem quer configurar indicadores com precisão e não por defeito.",
    readTime: 11,
    cover: "",
    tags: ["médias móveis", "EMA", "SMA", "sources", "configuração"],
    related: ["guia-indicadores", "mapa-do-grafico", "eurusd-manual"]
  },
  {
    slug: "velas-essenciais-12-padroes",
    title: "Velas Japonesas — 12 Padrões-Chave",
    cat: "tecnica",
    excerpt: "Os doze padrões de velas que realmente importam — com regras de confirmação, contexto necessário, e o que cada um está a dizer sobre força e intenção.",
    readTime: 9,
    cover: "",
    tags: ["velas japonesas", "padrões", "candlestick", "price action"],
    related: ["padroes-multivela-essenciais", "mapa-do-grafico", "fases-mercado"]
  },
  {
    slug: "padroes-multivela-essenciais",
    title: "Padrões Multivela Essenciais",
    cat: "tecnica",
    excerpt: "Doze padrões de múltiplas velas com análise de fiabilidade, contexto de mercado necessário e playbook específico para cada um — do engulfing ao three-bar reversal.",
    readTime: 12,
    cover: "",
    tags: ["padrões", "engulfing", "inside bar", "price action", "multivela"],
    related: ["velas-essenciais-12-padroes", "fases-mercado", "12-estrategias-forex"]
  },
  {
    slug: "mapa-do-grafico",
    title: "O Mapa do Gráfico — O Que Marcar, Quando e Porquê",
    cat: "tecnica",
    excerpt: "Um workflow de cinco passos para marcar um gráfico com critério: o que é estrutural, o que é ruído, e como transformar uma tela em branco numa tela de decisão.",
    readTime: 10,
    cover: "",
    tags: ["estrutura", "suporte", "resistência", "zonas", "gráfico"],
    related: ["guia-indicadores", "fases-mercado", "template-eurusd-4h1d"]
  },
  {
    slug: "design-thinking-analise-tecnica",
    title: "Design Thinking para Análise Técnica",
    cat: "tecnica",
    excerpt: "Aplicar a metodologia de design thinking à análise técnica: empatia com o mercado, definição do problema, ideação de setups, prototipagem e teste — uma abordagem diferente ao mesmo gráfico.",
    readTime: 17,
    cover: "",
    tags: ["design thinking", "análise técnica", "processo", "framework"],
    related: ["mapa-do-grafico", "fases-mercado", "12-estrategias-forex"]
  },

  // ── MERCADO ────────────────────────────────────────────────
  {
    slug: "fases-mercado",
    title: "Fases do Mercado — Acumulação, Absorção, Impulso, Distribuição",
    cat: "mercado",
    excerpt: "O mercado não se move aleatoriamente — passa por fases distintas com características, participantes e comportamentos diferentes. Reconhecer em qual estás muda tudo o que fazes.",
    readTime: 14,
    cover: "",
    tags: ["fases", "acumulação", "distribuição", "impulso", "estrutura"],
    related: ["risk-on-off", "mapa-do-grafico", "volume-catalyst"]
  },
  {
    slug: "risk-on-off",
    title: "Risk-On / Risk-Off — Playbook & Glossário",
    cat: "mercado",
    excerpt: "O regime macro que determina como os activos se movem entre si — e como posicionar em função disso. Inclui glossário de mais de cem termos de mercado.",
    readTime: 16,
    cover: "",
    tags: ["risk-on", "risk-off", "macro", "correlações", "regime"],
    related: ["fases-mercado", "manual-noticias-trading", "asset-playbooks"]
  },
  {
    slug: "guia-timeframes-ativos",
    title: "Guia de Timeframes por Activos — Multi-TF",
    cat: "mercado",
    excerpt: "Qual o timeframe certo para cada activo e cada estilo de trading — com tabelas de referência rápida, breakdowns por sessão e playbooks multi-TF por instrumento.",
    readTime: 11,
    cover: "",
    tags: ["timeframe", "multi-TF", "sessões", "activos", "forex"],
    related: ["eurusd-manual", "ger40-manual", "template-eurusd-4h1d"]
  },

  // ── INSTRUMENTOS ───────────────────────────────────────────
  {
    slug: "eurusd-manual",
    title: "EUR/USD — Manual de Operação",
    cat: "instrumentos",
    excerpt: "O par mais líquido do mundo, tratado com seriedade: características de mercado, sessões, especificações técnicas, setups por timeframe e regras de gestão específicas.",
    readTime: 22,
    cover: "",
    tags: ["EURUSD", "forex", "manual", "sessões", "especificações"],
    related: ["template-eurusd-4h1d", "guia-timeframes-ativos", "broker-sync"]
  },
  {
    slug: "ger40-manual",
    title: "GER40 — Manual de Operação",
    cat: "instrumentos",
    excerpt: "O índice alemão com as suas idiossincrasias: horário de abertura, comportamento em sessão europeia, relação com o DAX futuro, e playbooks específicos para o GER40.",
    readTime: 20,
    cover: "",
    tags: ["GER40", "DAX", "índices", "manual", "sessão europeia"],
    related: ["template-ger40-1d4h", "guia-timeframes-ativos", "broker-sync"]
  },
  {
    slug: "asset-playbooks",
    title: "Asset Playbooks — Scalp, Intraday, Swing",
    cat: "instrumentos",
    excerpt: "Oito instrumentos, três estilos de trading — com especificações de timeframe, tamanho de risco e características de cada activo para cada abordagem.",
    readTime: 15,
    cover: "",
    tags: ["scalp", "intraday", "swing", "XAUUSD", "BTCUSD", "índices"],
    related: ["eurusd-manual", "ger40-manual", "guia-timeframes-ativos"]
  },

  // ── TEMPLATES ──────────────────────────────────────────────
  {
    slug: "template-eurusd-4h1d",
    title: "Template EURUSD — 4H + 1D (Contexto)",
    cat: "templates",
    excerpt: "Primeiro nível da análise hierárquica do EURUSD — leitura de regime, tendência dominante e definição de viés para as sessões seguintes.",
    readTime: 5,
    cover: "",
    tags: ["EURUSD", "template", "4H", "1D", "regime", "contexto"],
    related: ["template-eurusd-1h4h", "eurusd-manual", "mapa-do-grafico"]
  },
  {
    slug: "template-eurusd-1h4h",
    title: "Template EURUSD — 1H + 4H (Setup)",
    cat: "templates",
    excerpt: "Segundo nível da análise do EURUSD — identificação e qualificação de setups no timeframe intermédio, com critérios de confirmação.",
    readTime: 5,
    cover: "",
    tags: ["EURUSD", "template", "1H", "4H", "setup"],
    related: ["template-eurusd-4h1d", "template-eurusd-5m15m", "guia-indicadores"]
  },
  {
    slug: "template-eurusd-5m15m",
    title: "Template EURUSD — 5M + 15M (Execução)",
    cat: "templates",
    excerpt: "Terceiro nível — execução de entrada no EURUSD com critérios de precisão, gestão de stop e targets baseados na estrutura identificada nos timeframes superiores.",
    readTime: 4,
    cover: "",
    tags: ["EURUSD", "template", "5M", "15M", "execução", "entrada"],
    related: ["template-eurusd-1h4h", "12-estrategias-forex", "account-management"]
  },
  {
    slug: "template-ger40-1d4h",
    title: "Template GER40 — 1D + 4H (Contexto)",
    cat: "templates",
    excerpt: "Análise de topo para o GER40 — regime de mercado, leitura de indicadores-chave e definição de viés diário antes da sessão europeia.",
    readTime: 7,
    cover: "",
    tags: ["GER40", "template", "1D", "4H", "regime", "contexto"],
    related: ["template-ger40-1h30m", "ger40-manual", "mapa-do-grafico"]
  },
  {
    slug: "template-ger40-1h30m",
    title: "Template GER40 — 1H + 30M (Setup)",
    cat: "templates",
    excerpt: "Desenvolvimento de setup no GER40 em timeframe intermédio — confirmação de contexto, qualificação de entradas e critérios de invalidação.",
    readTime: 8,
    cover: "",
    tags: ["GER40", "template", "1H", "30M", "setup", "confirmação"],
    related: ["template-ger40-1d4h", "template-ger40-15m5m", "guia-indicadores"]
  },
  {
    slug: "template-ger40-15m5m",
    title: "Template GER40 — 15M + 5M (Execução)",
    cat: "templates",
    excerpt: "Execução no GER40 — checklist de entrada, gestão de trade em tempo real e regras de saída baseadas na estrutura dos timeframes superiores.",
    readTime: 7,
    cover: "",
    tags: ["GER40", "template", "15M", "5M", "execução", "checklist"],
    related: ["template-ger40-1h30m", "account-management", "12-estrategias-forex"]
  },

  // ── EXECUÇÃO ───────────────────────────────────────────────
  {
    slug: "12-estrategias-forex",
    title: "12 Estratégias que Funcionam no Forex",
    cat: "execucao",
    excerpt: "Doze estratégias com regras claras, RRR definido e gestão de risco integrada — sem promessas de win rate, com atenção ao que pode correr mal em cada uma.",
    readTime: 17,
    cover: "",
    tags: ["estratégias", "setups", "RRR", "risco", "ATR"],
    related: ["padroes-multivela-essenciais", "account-management", "volume-catalyst"]
  },
  {
    slug: "volume-catalyst",
    title: "Volume como Catalisador — Playbook",
    cat: "execucao",
    excerpt: "Cinco estratégias baseadas em volume como confirmação de movimento: OR Break, Sweep & Reclaim, FVG + Delta, LVN Pass-Through e News Expansion.",
    readTime: 10,
    cover: "",
    tags: ["volume", "POC", "FVG", "liquidez", "VSA"],
    related: ["fases-mercado", "12-estrategias-forex", "manual-noticias-trading"]
  },

  // ── GESTÃO ─────────────────────────────────────────────────
  {
    slug: "account-management",
    title: "Account Management — Físico, Mental e Capital",
    cat: "gestao",
    excerpt: "Sizing com critério, fórmulas de Kelly e ruin probability, gestão de drawdown — mais uma secção sobre o estado físico e mental como variável de risco.",
    readTime: 11,
    cover: "",
    tags: ["sizing", "Kelly", "drawdown", "risco", "gestão de conta"],
    related: ["12-estrategias-forex", "fatores-externos-performance", "nem-fogo-nem-gelo"]
  },

  // ── PSICOLOGIA ─────────────────────────────────────────────
  {
    slug: "fatores-externos-performance",
    title: "Factores Externos & Performance do Trader",
    cat: "psicologia",
    excerpt: "Sono, alimentação, ambiente físico, relações, stress fora do mercado — como factores externos afectam a qualidade das tuas decisões e o que fazer em cada caso.",
    readTime: 11,
    cover: "",
    tags: ["performance", "sono", "ambiente", "stress", "cognição"],
    related: ["nem-fogo-nem-gelo", "account-management", "5s-trading"]
  },
  {
    slug: "5s-trading",
    title: "5S do Trading — Gestão do Ambiente e da Sessão",
    cat: "psicologia",
    excerpt: "Os princípios japoneses de organização 5S aplicados ao trading: espaço de trabalho, rotina de sessão, checklist de abertura e encerramento do dia.",
    readTime: 18,
    cover: "",
    tags: ["5S", "rotina", "ambiente", "sessão", "organização"],
    related: ["fatores-externos-performance", "trading-journal-sistema", "broker-sync"]
  },

  // ── OPERACIONAL ────────────────────────────────────────────
  {
    slug: "broker-sync",
    title: "Broker Sync — Porquê, Onde e Quando Importa",
    cat: "operacional",
    excerpt: "Alinhamento de feed, fusos horários, horários de sessão e especificações por activo — o que o teu broker faz nos bastidores e como isso afecta a tua leitura.",
    readTime: 12,
    cover: "",
    tags: ["broker", "feed", "spread", "especificações", "sessões"],
    related: ["eurusd-manual", "ger40-manual", "leis-regras-trader-pt"]
  },
  {
    slug: "manual-noticias-trading",
    title: "Manual de Notícias — Trading com Calendário",
    cat: "operacional",
    excerpt: "Como usar o calendário económico sem ser destruído por ele — hierarquia de impacto, playbooks por tipo de notícia e recomendações de timeframe para cada evento.",
    readTime: 11,
    cover: "",
    tags: ["notícias", "calendário económico", "NFP", "CPI", "volatilidade"],
    related: ["risk-on-off", "volume-catalyst", "broker-sync"]
  },
  {
    slug: "leis-regras-trader-pt",
    title: "Leis & Regras — Trader em Portugal",
    cat: "operacional",
    excerpt: "Regulação ESMA/CMVM, regras de CFDs, MiFID II e implicações fiscais do trading em Portugal — o que precisas de saber antes de ser surpreendido.",
    readTime: 10,
    cover: "",
    tags: ["regulação", "CMVM", "impostos", "IRS", "Portugal", "CFD"],
    related: ["broker-sync", "account-management", "arsenal-trader"]
  },
  {
    slug: "normas-iso-trading",
    title: "Normas ISO Aplicadas ao Trading",
    cat: "operacional",
    excerpt: "Framework de qualidade ISO transposto para a gestão de um sistema de trading — documentação, controlo de processos, auditoria interna e melhoria contínua.",
    readTime: 16,
    cover: "",
    tags: ["ISO", "qualidade", "processo", "sistema", "documentação"],
    related: ["trading-journal-sistema", "5s-trading", "bctf-curriculo"]
  },
  {
    slug: "trading-journal-sistema",
    title: "Sistema de Trading Journal — Estrutura e Workflow",
    cat: "operacional",
    excerpt: "Como estruturar um trading journal que realmente funciona — tipos de registos, campos essenciais, workflow de revisão semanal e mensal, aplicável em qualquer ferramenta.",
    readTime: 13,
    cover: "",
    tags: ["journal", "registo", "revisão", "processo", "Anytype", "Notion"],
    related: ["normas-iso-trading", "5s-trading", "fatores-externos-performance"]
  },

  // ── FERRAMENTAS ────────────────────────────────────────────
  {
    slug: "arsenal-trader",
    title: "Arsenal do Trader — Ferramentas Extensivas",
    cat: "ferramentas",
    excerpt: "21 categorias de ferramentas: plataformas, feeds de dados, calendários, automação, backtesting, análise de fluxo de ordens e muito mais — com recomendações por nível.",
    readTime: 18,
    cover: "",
    tags: ["ferramentas", "plataformas", "TradingView", "backtesting", "automação"],
    related: ["trading-journal-sistema", "broker-sync", "arsenal-trader"]
  },

  // ── REFERÊNCIA ─────────────────────────────────────────────
  {
    slug: "glossario-extensivo",
    title: "Glossário Extensivo de Trading",
    cat: "referencia",
    excerpt: "Mais de cem termos de trading definidos com precisão e contexto — de absorção a vwap, passando por liquidez, smart money e estrutura de mercado.",
    readTime: 14,
    cover: "",
    tags: ["glossário", "terminologia", "definições", "referência"],
    related: ["risk-on-off", "taxonomia-forex", "fases-mercado"]
  },
  {
    slug: "taxonomia-forex",
    title: "Taxonomia do Conhecimento — Forex & Quant",
    cat: "referencia",
    excerpt: "Classificação hierárquica do conhecimento em trading forex e trading quantitativo — um mapa de domínios para saber o que sabes, o que não sabes, e o que existe.",
    readTime: 14,
    cover: "",
    tags: ["taxonomia", "conhecimento", "mapa", "quant", "forex"],
    related: ["bctf-curriculo", "gftq-qualificacoes", "glossario-extensivo"]
  },
  {
    slug: "bctf-curriculo",
    title: "BCTF — Base Curricular do Trading de Forex",
    cat: "referencia",
    excerpt: "Currículo estruturado de aprendizagem de forex — do conhecimento base aos conceitos avançados, com percurso de estudo e sequência de progressão.",
    readTime: 20,
    cover: "",
    tags: ["currículo", "aprendizagem", "percurso", "formação", "forex"],
    related: ["gftq-qualificacoes", "taxonomia-forex", "glossario-extensivo"]
  },
  {
    slug: "gftq-qualificacoes",
    title: "GFTQ — Quadro Global de Qualificações em Trading",
    cat: "referencia",
    excerpt: "Dez níveis de competência progressivos em trading — do iniciante ao quantitativo avançado — com descrição de conhecimentos e capacidades esperadas em cada nível.",
    readTime: 18,
    cover: "",
    tags: ["qualificações", "competência", "níveis", "progressão", "framework"],
    related: ["bctf-curriculo", "taxonomia-forex", "normas-iso-trading"]
  },
  {
    slug: "tabela-periodica-forex",
    title: "Tabela Periódica do Forex",
    cat: "referencia",
    excerpt: "35 elementos do trading forex organizados como tabela periódica — agrupados por função, com as 'reacções' entre elementos que definem os setups mais comuns.",
    readTime: 6,
    cover: "",
    tags: ["referência", "elementos", "tabela", "setups", "framework visual"],
    related: ["glossario-extensivo", "taxonomia-forex", "12-estrategias-forex"]
  }
];
