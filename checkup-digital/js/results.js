
/*
  CHECK-UP DIGITAL
  Beto Oliveira Personal Trainer
  Módulo de apresentação dos resultados
*/

(function () {
  "use strict";

  function renderResults(answers) {
    const resultsSection = document.getElementById("results");
    const resultsContent = document.getElementById("results-content");
    const questionnaireSection = document.getElementById("questionnaire");

    if (!resultsSection || !resultsContent) {
      console.error("Elementos da tela de resultados não encontrados.");
      return;
    }

    if (typeof window.classifyActivity !== "function") {
      console.error("Função classifyActivity não encontrada.");
      return;
    }

    const result = window.classifyActivity(answers);

    const formatMinutes = (minutes) => {
      const hours = Math.floor(minutes / 60);
      const remainingMinutes = minutes % 60;

      if (hours === 0) return `${remainingMinutes} minutos`;
      if (remainingMinutes === 0) return `${hours} hora(s)`;

      return `${hours}h ${remainingMinutes}min`;
    };

   const safetyAnswer = answers.healthGuidance;

    let safetyMessage = "";

    if (
      safetyAnswer === "Sim" ||
      safetyAnswer === "Não tenho certeza" ||
      safetyAnswer === "Prefiro conversar com um profissional antes de iniciar"
    ) {
      safetyMessage = `
        <div class="result-alert">
          <h3>Atenção antes de iniciar</h3>
          <p>
            Como você informou uma orientação ou dúvida relacionada
            à prática de exercícios, converse com um profissional
            de saúde antes de iniciar ou modificar sua rotina.
          </p>
        </div>
      `;
    }

    resultsContent.innerHTML = `
      <div class="result-card">
        <span class="eyebrow">SEU RESULTADO</span>

        <h2>Nível habitual de atividade física</h2>

        <h3 class="result-category">${result.category}</h3>

        <p>${result.explanation}</p>

        <div class="result-details">
          <h3>Resumo da sua atividade semanal</h3>

          <p>
            <strong>Caminhada:</strong>
            ${formatMinutes(result.walkingWeekly)}
          </p>

          <p>
            <strong>Atividade moderada:</strong>
            ${formatMinutes(result.moderateWeekly)}
          </p>

          <p>
            <strong>Atividade vigorosa:</strong>
            ${formatMinutes(result.vigorousWeekly)}
          </p>

          <p>
            <strong>Total semanal:</strong>
            ${formatMinutes(result.totalWeeklyMinutes)}
          </p>
        </div>

        ${safetyMessage}

        <div class="result-disclaimer">
          <p>
            Este resultado é educativo e representa uma estimativa
            do seu nível habitual de atividade física. Não é um
            diagnóstico, avaliação clínica ou teste de aptidão física.
          </p>
        </div>
      </div>
    `;

    if (questionnaireSection) {
      questionnaireSection.hidden = true;
    }

    resultsSection.hidden = false;

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  window.renderResults = renderResults;

})();
