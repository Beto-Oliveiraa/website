
/*
  CHECK-UP DIGITAL
  Beto Oliveira Personal Trainer

  Classificação do nível habitual de atividade física
  Referência: critérios CELAFISCS / IPAQ
*/

(function () {
  "use strict";

  function getNumber(value) {
    const number = Number(value);
    return Number.isFinite(number) ? number : 0;
  }

  function getDuration(answers, prefix) {
    const hours = getNumber(answers[prefix + "Hours"]);
    const minutes = getNumber(answers[prefix + "Minutes"]);

    return hours * 60 + minutes;
  }

function classifyActivity(answers) {
  const walkingDaysReported = getNumber(answers.walkingDays);
const moderateDaysReported = getNumber(answers.moderateDays);
const vigorousDaysReported = getNumber(answers.vigorousDays);

const walkingMinutes = getDuration(answers, "walking");
const moderateMinutes = getDuration(answers, "moderate");
const vigorousMinutes = getDuration(answers, "vigorous");

// Considerar somente atividades com pelo menos 10 minutos
const walkingDays = walkingMinutes >= 10 ? walkingDaysReported : 0;
const moderateDays = moderateMinutes >= 10 ? moderateDaysReported : 0;
const vigorousDays = vigorousMinutes >= 10 ? vigorousDaysReported : 0;

    const walkingWeekly = walkingDays * walkingMinutes;
    const moderateWeekly = moderateDays * moderateMinutes;
    const vigorousWeekly = vigorousDays * vigorousMinutes;

    const totalDays =
      walkingDays + moderateDays + vigorousDays;

    const totalWeeklyMinutes =
      walkingWeekly + moderateWeekly + vigorousWeekly;

    const averageWalking = walkingDays > 0
      ? walkingMinutes
      : 0;

    const averageModerate = moderateDays > 0
      ? moderateMinutes
      : 0;

    const averageVigorous = vigorousDays > 0
      ? vigorousMinutes
      : 0;

    const combinedWalkingModerateDays =
      walkingDays + moderateDays;

    const combinedWalkingModerateMinutes =
      walkingWeekly + moderateWeekly;

    const combinedWalkingModerateAverage =
      combinedWalkingModerateDays > 0
        ? combinedWalkingModerateMinutes /
          combinedWalkingModerateDays
        : 0;

    let category;
    let explanation;

    // 1. MUITO ATIVO - critério A
    if (
      vigorousDays >= 5 &&
      averageVigorous >= 30
    ) {
      category = "Muito ativo";
      explanation =
        "Você atende ao critério de atividade vigorosa em pelo menos 5 dias por semana, com duração mínima de 30 minutos por sessão.";
    }

    // 2. MUITO ATIVO - critério B
    else if (
      vigorousDays >= 3 &&
      averageVigorous >= 20 &&
      combinedWalkingModerateDays >= 5 &&
      combinedWalkingModerateAverage >= 30
    ) {
      category = "Muito ativo";
      explanation =
        "Você combina atividade vigorosa com caminhada e/ou atividade moderada, atendendo aos critérios de frequência e duração.";
    }

    // 3. ATIVO - critério A
    else if (
      vigorousDays >= 3 &&
      averageVigorous >= 20
    ) {
      category = "Ativo";
      explanation =
        "Você realiza atividade vigorosa em pelo menos 3 dias por semana, com duração mínima de 20 minutos por sessão.";
    }

    // 4. ATIVO - critério B
    else if (
      (walkingDays >= 5 && averageWalking >= 30) ||
      (moderateDays >= 5 && averageModerate >= 30)
    ) {
      category = "Ativo";
      explanation =
        "Você realiza caminhada e/ou atividade moderada em pelo menos 5 dias por semana, com duração mínima de 30 minutos por sessão.";
    }

    // 5. ATIVO - critério C
    else if (
      totalDays >= 5 &&
      totalWeeklyMinutes >= 150
    ) {
      category = "Ativo";
      explanation =
        "A soma das atividades realizadas atinge pelo menos 5 dias e 150 minutos por semana.";
    }

    // 6. IRREGULARMENTE ATIVO A
    else if (
      totalDays >= 5 ||
      totalWeeklyMinutes >= 150
    ) {
      category = "Irregularmente ativo A";
      explanation =
        "Você realiza atividades físicas, mas ainda não atende a todos os critérios para ser classificado como ativo.";
    }

    // 7. IRREGULARMENTE ATIVO B
    else if (totalWeeklyMinutes > 0) {
      category = "Irregularmente ativo B";
      explanation =
        "Você realiza alguma atividade física, mas ainda não alcança os critérios mínimos de frequência ou duração.";
    }

    // 8. SEDENTÁRIO
    else {
      category = "Sedentário";
      explanation =
        "Você não informou atividade física na semana de referência.";
    }

    return {
      category,
      explanation,
      totalDays,
      totalWeeklyMinutes,
      walkingWeekly,
      moderateWeekly,
      vigorousWeekly
    };
  }

  window.classifyActivity = classifyActivity;

})();
