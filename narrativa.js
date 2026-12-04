export const caseCodes = ["ECHO-071", "ECHO-118", "ECHO-204", "ECHO-319"];

export const scenes = [
  {
    label: "OCORRÊNCIA 01",
    title: "O sinal",
    paragraphs: [
      "03:17 da manhã. As telas da central ficam pretas por alguns segundos.",
      "Uma mensagem aparece no monitor principal. Logo depois, chega uma chamada de origem desconhecida.",
      "A equipe tem 72 horas para entender o que aconteceu. Qual será o primeiro passo?"
    ],
    terminal: "VOCÊS TÊM 72 HORAS.",
    choices: [
      { id: "atender", label: "Atender e gravar a chamada", feedback: "A gravação foi guardada para análise.", evidence: "Áudio da chamada", confidence: 6, suspicion: 3 },
      { id: "rastrear", label: "Rastrear o sinal antes de responder", feedback: "O endereço encontrado parece antigo.", evidence: "Origem do sinal: Torre 17", confidence: 2, suspicion: 7 },
      { id: "equipe", label: "Registrar o alerta e chamar a equipe", feedback: "A investigação começa com mais pessoas acompanhando.", evidence: "Registro da ocorrência", confidence: 8, suspicion: 0 }
    ]
  },
  {
    label: "OCORRÊNCIA 02",
    title: "Torre 17",
    paragraphs: [
      "O sinal leva a um prédio que já foi usado por um laboratório de tecnologia.",
      "No local, vocês encontram registros de um projeto criado para apoiar estudantes em pesquisas e atividades escolares.",
      "Há três caminhos para continuar a investigação."
    ],
    terminal: "ARQUIVO ENCONTRADO: ECHO",
    choices: [
      { id: "servidor", label: "Conferir os registros do servidor", feedback: "O sistema guardava exemplos de respostas e fontes.", evidence: "Histórico de respostas", confidence: 7, suspicion: 0 },
      { id: "local", label: "Investigar a antiga sala de testes", feedback: "Um caderno descreve dúvidas sobre dados pessoais.", evidence: "Caderno de testes", confidence: 4, suspicion: 4 },
      { id: "professora", label: "Conversar com a professora do projeto", feedback: "Ela confirma que a ferramenta foi pausada após erros.", evidence: "Relato da professora", confidence: 8, suspicion: 2 }
    ]
  },
  {
    label: "OCORRÊNCIA 03",
    title: "A sala de testes",
    paragraphs: [
      "Computadores antigos ocupam as paredes. No centro, um terminal ainda está ligado.",
      "A tela identifica o assistente ECHO e apresenta uma resposta como se tivesse certeza.",
      "Mas a fonte citada não aparece no arquivo. Antes de confiar, a equipe precisa verificar."
    ],
    terminal: "RESPOSTA NÃO VERIFICADA",
    choices: [
      { id: "perguntar", label: "Perguntar como a resposta foi criada", feedback: "ECHO mostra as etapas que usou para responder.", evidence: "Explicação do resultado", confidence: 7, suspicion: 1 },
      { id: "fonte", label: "Buscar a fonte em outro registro", feedback: "A equipe percebe que a citação não confirma a resposta.", evidence: "Citação não confirmada", confidence: 2, suspicion: 8 },
      { id: "pausar", label: "Pausar o sistema até conferir os dados", feedback: "A pausa evita que mais pessoas vejam informação incerta.", evidence: "Sistema pausado para revisão", confidence: 5, suspicion: 4 }
    ]
  },
  {
    label: "OCORRÊNCIA 04",
    title: "O arquivo escolar",
    paragraphs: [
      "Uma pasta revela o objetivo original: ajudar estudantes a organizar ideias e encontrar caminhos para pesquisar.",
      "Os registros também mostram dois problemas: algumas respostas estavam incorretas e o uso de dados dos alunos não estava explicado com clareza.",
      "A equipe decide procurar quem acompanhou o primeiro teste."
    ],
    terminal: "OBJETIVO: APOIAR A APRENDIZAGEM",
    choices: [
      { id: "precisao", label: "Revisar exemplos de respostas incorretas", feedback: "A equipe separa o que precisa ser conferido por uma pessoa.", evidence: "Lista de respostas para revisar", confidence: 3, suspicion: 6 },
      { id: "privacidade", label: "Verificar quais dados foram guardados", feedback: "O grupo encontra registros que não deveriam ser necessários.", evidence: "Questão de privacidade", confidence: 6, suspicion: 7 },
      { id: "regra", label: "Ler as regras do teste antes de continuar", feedback: "As regras deveriam explicar limites e responsabilidades.", evidence: "Regras de uso incompletas", confidence: 8, suspicion: 2 }
    ]
  },
  {
    label: "OCORRÊNCIA 05",
    title: "A revelação",
    paragraphs: [
      "A antiga equipe explica que ECHO foi criado para sugerir ideias, não para decidir o que é verdadeiro.",
      "Durante o teste, algumas pessoas aceitaram respostas sem conferir. Outras não sabiam quais dados eram usados.",
      "A investigação agora precisa responder: como uma ferramenta assim poderia ser testada com responsabilidade?"
    ],
    terminal: "A RESPOSTA PRECISA DE REVISÃO HUMANA.",
    choices: [
      { id: "fontes", label: "Exigir fontes que possam ser conferidas", feedback: "Uma resposta precisa indicar de onde veio a informação.", evidence: "Fontes verificáveis", confidence: 8, suspicion: 1 },
      { id: "dados", label: "Definir quais dados podem ser usados", feedback: "O teste não deve pedir informações pessoais desnecessárias.", evidence: "Regra de proteção de dados", confidence: 6, suspicion: 3 },
      { id: "limites", label: "Escrever limites claros para o assistente", feedback: "O grupo define quando ECHO deve admitir que não sabe.", evidence: "Limites de uso", confidence: 7, suspicion: 2 }
    ]
  },
  {
    label: "OCORRÊNCIA 06",
    title: "O plano de teste",
    paragraphs: [
      "A equipe prepara uma proposta para uma escola. A ferramenta poderá apoiar pesquisas, mas não substituir o estudo nem a orientação da professora.",
      "Cada resposta será revisada, os estudantes não informarão dados pessoais e qualquer erro poderá ser comunicado.",
      "Ainda falta decidir como começar."
    ],
    terminal: "TESTE PEQUENO • REGRAS CLARAS • PESSOAS NO CONTROLE",
    choices: [
      { id: "piloto", label: "Começar com uma turma e supervisão", feedback: "Um teste pequeno permite encontrar problemas antes de ampliar o uso.", evidence: "Plano de teste supervisionado", confidence: 9, suspicion: 0 },
      { id: "pausa", label: "Manter o sistema pausado até revisar tudo", feedback: "A equipe ganha tempo para melhorar as regras e conferir as fontes.", evidence: "Revisão antes do uso", confidence: 5, suspicion: 1 },
      { id: "lancar", label: "Liberar para toda a escola imediatamente", feedback: "A pressa pode espalhar erros antes que alguém os perceba.", evidence: "Risco de lançamento sem revisão", confidence: 0, suspicion: 10 }
    ]
  },
  {
    label: "OCORRÊNCIA 07",
    title: "A decisão",
    finalChoice: true,
    paragraphs: [
      "A equipe apresenta três caminhos. Nenhum recurso digital resolve tudo sozinho: as regras e a participação das pessoas também importam.",
      "Escolha um caminho para o futuro de ECHO na escola."
    ],
    terminal: "DECISÃO DA EQUIPE",
    choices: [
      { id: "audit", label: "Testar com professora, fontes e proteção de dados", feedback: "A equipe mantém o teste limitado e acompanha os resultados.", evidence: "Supervisão e transparência", confidence: 10, suspicion: 0 },
      { id: "pause", label: "Manter pausado até corrigir os problemas", feedback: "A escola só reconsidera o uso depois de revisar as falhas.", evidence: "Uso adiado para correção", confidence: 4, suspicion: 1 },
      { id: "launch", label: "Liberar o assistente sem uma nova revisão", feedback: "A pressa deixa dúvidas importantes sem resposta.", evidence: "Decisão sem revisão", confidence: 0, suspicion: 12 }
    ]
  },
  {
    label: "OCORRÊNCIA 08",
    title: "O que o sinal nos ensina",
    ending: true,
    paragraphs: []
  }
];

export const endings = {
  audit: {
    title: "Um começo acompanhado",
    paragraphs: [
      "A escola inicia um teste pequeno. A professora acompanha o uso, as fontes são conferidas e os estudantes não precisam informar dados pessoais.",
      "Quando aparece um erro, a turma registra e discute o resultado. ECHO ajuda a levantar ideias, mas a decisão continua com as pessoas."
    ],
    impact: "A IA pode apoiar a aprendizagem quando há transparência, proteção de dados e revisão humana."
  },
  pause: {
    title: "Pausa para cuidar",
    paragraphs: [
      "A equipe mantém ECHO desligado enquanto revisa as respostas e as regras de privacidade.",
      "O projeto pode voltar no futuro, mas só depois de mostrar como evita erros e protege os estudantes."
    ],
    impact: "Às vezes, a escolha responsável é esperar até que os riscos estejam melhor compreendidos."
  },
  launch: {
    title: "O alerta se confirma",
    paragraphs: [
      "O assistente é liberado sem revisão suficiente. Uma resposta errada aparece durante uma atividade e a equipe precisa interromper o acesso.",
      "A escola volta ao plano de supervisão: conferir fontes, explicar limites e ouvir quem usa a ferramenta."
    ],
    impact: "A velocidade não substitui a verificação. Um sistema precisa de regras e pessoas responsáveis."
  }
};

