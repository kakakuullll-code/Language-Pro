document.addEventListener("DOMContentLoaded", function () {

  // Проверка теста
  const testForm = document.querySelector("#testForm");

  if (testForm) {
    testForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const answers = {
        q1: "a",
        q2: "b",
        q3: "c",
        q4: "a",
        q5: "b"
      };

      let score = 0;

      for (let question in answers) {
        const selected = testForm.querySelector(
          `input[name="${question}"]:checked`
        );

        if (selected && selected.value === answers[question]) {
          score++;
        }
      }

      const result = document.querySelector("#result");

      if (result) {
        result.textContent =
          `Ваш результат: ${score} из 5`;
      }
    });
  }

  // Плавная прокрутка по ссылкам
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (event) {
      const target = document.querySelector(this.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

});
