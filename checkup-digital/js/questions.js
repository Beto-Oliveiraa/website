
/*
  CHECK-UP DIGITAL
  Beto Oliveira Personal Trainer

  Perguntas do IPAQ curto e perguntas complementares.
  As perguntas complementares são autorais.
*/

window.checkupQuestions = [

  // =====================================
  // BLOCO 1 - IPAQ: CAMINHADA
  // =====================================

  {
    id: "walkingDays",
    group: "IPAQ",
    title: "Em quantos dias da última semana você caminhou?",
    description: "Considere caminhadas de pelo menos 10 minutos contínuos, no trabalho, deslocamento, lazer ou exercício.",
    type: "number",
    unit: "dias por semana",
    min: 0,
    max: 7
  },

  
{
    id: "walkingHours",
    group: "IPAQ",
    title: "Quantas horas por dia você caminhou?",
    type: "number",
    unit: "horas",
    min: 0,
    max: 23
},
{
    id: "walkingMinutes",
    group: "IPAQ",
    title: "E quantos minutos adicionais?",
    type: "number",
    unit: "minutos",
    min: 0,
    max: 59
},


  // =====================================
  // BLOCO 2 - IPAQ: ATIVIDADE MODERADA
  // =====================================

  {
    id: "moderateDays",
    group: "IPAQ",
    title: "Em quantos dias você realizou atividades moderadas?",
    description: "Exemplos: pedalar leve, nadar, dançar, carregar pesos leves ou realizar tarefas domésticas. Não inclua caminhada. Considere períodos de pelo menos 10 minutos contínuos.",
    type: "number",
    unit: "dias por semana",
    min: 0,
    max: 7
  },

  
{
    id: "moderateHours",
    group: "IPAQ",
    title: "Quantas horas por dia você realizou essas atividades?",
    type: "number",
    unit: "horas",
    min: 0,
    max: 23
},
{
    id: "moderateMinutes",
    group: "IPAQ",
    title: "E quantos minutos adicionais?",
    type: "number",
    unit: "minutos",
    min: 0,
    max: 59
},


  // =====================================
  // BLOCO 3 - IPAQ: ATIVIDADE VIGOROSA
  // =====================================

  {
    id: "vigorousDays",
    group: "IPAQ",
    title: "Em quantos dias você realizou atividades vigorosas?",
    description: "Exemplos: correr, jogar futebol, pedalar rápido, fazer ginástica aeróbica ou carregar pesos elevados. Considere períodos de pelo menos 10 minutos contínuos.",
    type: "number",
    unit: "dias por semana",
    min: 0,
    max: 7
  },

  
{
    id: "vigorousHours",
    group: "IPAQ",
    title: "Quantas horas por dia você realizou essas atividades?",
    type: "number",
    unit: "horas",
    min: 0,
    max: 23
},
{
    id: "vigorousMinutes",
    group: "IPAQ",
    title: "E quantos minutos adicionais?",
    type: "number",
    unit: "minutos",
    min: 0,
    max: 59
},

  // =====================================
  // BLOCO 4 - IPAQ: TEMPO SENTADO
  // =====================================

  {
    id: "sittingWeekday",
    group: "IPAQ",
    title: "Quanto tempo você permanece sentado em um dia de semana?",
    description: "Considere trabalho, estudo, descanso e lazer. Não inclua o tempo sentado durante o transporte.",
    type: "duration"
  },

  {
    id: "sittingWeekend",
    group: "IPAQ",
    title: "Quanto tempo você permanece sentado em um dia de final de semana?",
    description: "Considere o tempo total sentado durante um dia habitual de final de semana.",
    type: "duration"
  },

  // =====================================
  // BLOCO 5 - PERFIL E OBJETIVOS
  // Perguntas autorais
  // =====================================

  {
    id: "ageRange",
    group: "Perfil",
    title: "Qual é a sua faixa etária?",
    type: "choice",
    options: [
      "18 a 29 anos",
      "30 a 39 anos",
      "40 a 49 anos",
      "50 a 59 anos",
      "60 anos ou mais"
    ]
  },

  {
    id: "currentExercise",
    group: "Perfil",
    title: "Atualmente, como está sua rotina de exercícios?",
    type: "choice",
    options: [
      "Pratico regularmente",
      "Pratico ocasionalmente",
      "Não pratico atualmente"
    ]
  },

  {
    id: "routineDuration",
    group: "Perfil",
    title: "Há quanto tempo você mantém sua rotina atual?",
    type: "choice",
    options: [
      "Menos de 3 meses",
      "De 3 a 6 meses",
      "De 6 a 12 meses",
      "Mais de 1 ano"
    ]
  },

  {
    id: "mainGoal",
    group: "Perfil",
    title: "Qual é seu principal objetivo?",
    type: "choice",
    options: [
      "Emagrecimento",
      "Hipertrofia",
      "Ganho de força",
      "Condicionamento físico",
      "Saúde e longevidade"
    ]
  },

  {
    id: "mainDifficulty",
    group: "Perfil",
    title: "Qual é sua principal dificuldade para se exercitar?",
    type: "choice",
    options: [
      "Falta de tempo",
      "Falta de motivação",
      "Falta de orientação",
      "Desconfortos ou limitações",
      "Falta de oportunidade"
    ]
  },

  {
    id: "preferredService",
    group: "Perfil",
    title: "Qual modalidade de acompanhamento você prefere?",
    type: "choice",
    options: [
      "Personal presencial",
      "Condomínio",
      "Academia",
      "Online",
      "Híbrido"
    ]
  },

  // =====================================
  // BLOCO 6 - SEGURANÇA
  // Pergunta autoral
  // =====================================

  {
    id: "healthGuidance",
    group: "Segurança",
    title: "Algum profissional de saúde já orientou você a evitar ou limitar a prática de exercícios físicos?",
    type: "choice",
    options: [
      "Não",
      "Sim",
      "Não tenho certeza",
      "Prefiro conversar com um profissional antes de iniciar"
    ]
  },

  // =====================================
  // BLOCO 7 - INTERESSE
  // Pergunta autoral
  // =====================================

  {
    id: "interest",
    group: "Interesse",
    title: "O que você gostaria de fazer a partir deste resultado?",
    type: "choice",
    options: [
      "Quero começar a praticar exercícios",
      "Quero melhorar meus treinos",
      "Quero melhorar minha saúde e qualidade de vida",
      "Quero apenas conhecer meu nível de atividade física"
    ]
  }

];
