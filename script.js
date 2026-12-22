document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector("#levelTest");

  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    let score = 0;
    const total = 5;

    for (let i = 1; i <= total; i++) {
      const answer = form.querySelector(
        `input[name="q${i}"]:checked`
      );

      if (!answer) {
        document.querySelector("#result").textContent =
          "Ответьте на все 5 вопросов!";
        return;
      }

      if (answer.value === "1") {
        score++;
      }
    }

    let level;

    if (score <= 1) {
      level = "Beginner (A1)";
    } else if (score <= 3) {
      level = "Elementary (A2)";
    } else {
      level = "Intermediate (B1)";
    }

    document.querySelector("#result").textContent =
      `Ваш результат: ${score} из 5. Примерный уровень: ${level}.`;
  });
});
