document.querySelectorAll("[data-quiz]").forEach((quiz) => {
  const questions = quiz.querySelectorAll("[data-question]");

  quiz.addEventListener("click", (event) => {
    const checkButton = event.target.closest("[data-check]");
    if (checkButton) {
      const question = checkButton.closest("[data-question]");
      if (!question || question.dataset.state) {
        return;
      }

      const selected = question.querySelector('input[type="radio"]:checked');
      const feedback = question.querySelector("[data-feedback]");
      const options = question.querySelectorAll(".quiz__option");

      if (!selected) {
        feedback.textContent = "请先选择一个答案。";
        return;
      }

      const selectedOption = selected.closest(".quiz__option");
      const correctOption = question.querySelector('.quiz__option[data-correct="true"]');

      options.forEach((option) => {
        option.classList.remove("is-correct", "is-incorrect");
      });

      if (selectedOption === correctOption) {
        selectedOption.classList.add("is-correct");
        question.dataset.state = "correct";
        feedback.textContent = "回答正确。";
      } else {
        selectedOption.classList.add("is-incorrect");
        correctOption.classList.add("is-correct");
        question.dataset.state = "incorrect";
        const correctText = correctOption.textContent.trim();
        feedback.textContent = `回答错误，正确答案是 ${correctText}。`;
      }

      question.querySelectorAll('input[type="radio"]').forEach((input) => {
        input.disabled = true;
      });
    }

    if (event.target.closest("[data-reset]")) {
      questions.forEach((question) => {
        delete question.dataset.state;
        question.querySelectorAll(".quiz__option").forEach((option) => {
          option.classList.remove("is-correct", "is-incorrect");
        });
        question.querySelectorAll('input[type="radio"]').forEach((input) => {
          input.checked = false;
          input.disabled = false;
        });
        const feedback = question.querySelector("[data-feedback]");
        if (feedback) {
          feedback.textContent = "";
        }
      });
    }
  });
});
