
/*
  CHECK-UP DIGITAL
  Beto Oliveira Personal Trainer

  Módulo de navegação:
  - Iniciar questionário
  - Exibir uma pergunta por vez
  - Registrar respostas
  - Avançar e voltar
  - Atualizar progresso
*/

(function () {
  "use strict";

  const questions = window.checkupQuestions || [];

  const startButton = document.getElementById("start-button");
  const introSection = document.getElementById("intro");
  const questionnaireSection = document.getElementById("questionnaire");
  const questionContent = document.getElementById("question-content");
  const progressText = document.getElementById("progress-text");
  const progressBar = document.getElementById("progress-bar");
  const backButton = document.getElementById("back-button");
  const nextButton = document.getElementById("next-button");

  let currentIndex = 0;
  const answers = {};

  function renderQuestion() {
    const question = questions[currentIndex];

    if (!question) return;

    progressText.textContent =
      `Pergunta ${currentIndex + 1} de ${questions.length}`;

    progressBar.style.width =
      `${((currentIndex + 1) / questions.length) * 100}%`;

    questionContent.innerHTML = "";

    const title = document.createElement("h2");
    title.textContent = question.title;
    questionContent.appendChild(title);

    if (question.description) {
      const description = document.createElement("p");
      description.textContent = question.description;
      questionContent.appendChild(description);
    }

    if (question.type === "number") {
      renderNumber(question);
    } else if (question.type === "choice") {
      renderChoices(question);
    } else if (question.type === "duration") {
      renderDuration(question);
    } else {
      const message = document.createElement("p");
      message.textContent = "Tipo de pergunta ainda não configurado.";
      questionContent.appendChild(message);
    }

    backButton.disabled = currentIndex === 0;

    nextButton.textContent =
      currentIndex === questions.length - 1 ? "Finalizar" : "Próxima";
  }

  function renderNumber(question) {
    const input = document.createElement("input");

    input.type = "number";
    input.min = question.min ?? 0;

    if (question.max !== undefined) {
      input.max = question.max;
    }

    input.step = "1";
    input.value = answers[question.id] ?? "";
    input.placeholder = question.unit || "Digite sua resposta";

    input.addEventListener("input", () => {
      answers[question.id] =
        input.value === "" ? null : Number(input.value);
    });

    questionContent.appendChild(input);
  }

  function renderChoices(question) {
    const container = document.createElement("div");
    container.className = "answer-options";

    question.options.forEach((option, index) => {
      const label = document.createElement("label");
      label.className = "answer-option";

      const input = document.createElement("input");
      input.type = "radio";
      input.name = question.id;
      input.value = option;
      input.checked = answers[question.id] === option;

      input.addEventListener("change", () => {
        answers[question.id] = option;
      });

      label.appendChild(input);
      label.appendChild(document.createTextNode(option));
      container.appendChild(label);
    });

    questionContent.appendChild(container);
  }

  function renderDuration(question) {
    const container = document.createElement("div");
    container.className = "duration-inputs";

    const saved = answers[question.id] || {
      hours: 0,
      minutes: 0
    };

    answers[question.id] = saved;

    const hoursLabel = document.createElement("label");
    hoursLabel.textContent = "Horas";

    const hoursInput = document.createElement("input");
    hoursInput.type = "number";
    hoursInput.min = "0";
    hoursInput.max = "23";
    hoursInput.step = "1";
    hoursInput.value = saved.hours;

    const minutesLabel = document.createElement("label");
    minutesLabel.textContent = "Minutos";

    const minutesInput = document.createElement("input");
    minutesInput.type = "number";
    minutesInput.min = "0";
    minutesInput.max = "59";
    minutesInput.step = "1";
    minutesInput.value = saved.minutes;

    function saveDuration() {
      answers[question.id] = {
        hours: Number(hoursInput.value) || 0,
        minutes: Number(minutesInput.value) || 0
      };
    }

    hoursInput.addEventListener("input", saveDuration);
    minutesInput.addEventListener("input", saveDuration);

    container.appendChild(hoursLabel);
    container.appendChild(hoursInput);
    container.appendChild(minutesLabel);
    container.appendChild(minutesInput);

    questionContent.appendChild(container);
  }

  function startQuestionnaire() {
    if (questions.length === 0) {
      alert("Nenhuma pergunta foi encontrada.");
      return;
    }

    introSection.hidden = true;
    questionnaireSection.hidden = false;
    currentIndex = 0;

    renderQuestion();
  }

  function goBack() {
    if (currentIndex > 0) {
      currentIndex--;
      renderQuestion();
    }
  }

  function goNext() {
    const question = questions[currentIndex];

    if (question.type === "choice" && !answers[question.id]) {
      alert("Selecione uma resposta para continuar.");
      return;
    }

    if (
      (question.type === "number" || question.type === "duration") &&
      answers[question.id] === undefined
    ) {
      alert("Preencha sua resposta para continuar.");
      return;
    }

    if (currentIndex < questions.length - 1) {
      currentIndex++;
      renderQuestion();
      return;
    }

 console.log("Respostas do Check-up:", answers);

if (typeof window.renderResults === "function") {
  window.renderResults(answers);
} else {
  alert("Não foi possível carregar a apresentação dos resultados. Verifique o arquivo results.js.");
}
  }

  startButton.addEventListener("click", startQuestionnaire);
  backButton.addEventListener("click", goBack);
  nextButton.addEventListener("click", goNext);

})();
