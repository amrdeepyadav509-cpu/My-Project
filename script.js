// script.js

// Redirect after signup or login
function redirectToHome(event) {
  event.preventDefault();
  window.location.href = "home.html"; // ✅ Change this if you want another page
}

// ✅ Quiz Submission Logic
function submitQuiz() {
  const correctAnswers = {
    q1: "A", q2: "B", q3: "C", q4: "A", q5: "A",
    q6: "B", q7: "B", q8: "B", q9: "A", q10: "A",
    q11: "B", q12: "B", q13: "B", q14: "B", q15: "B",
    q16: "A", q17: "A", q18: "B", q19: "A", q20: "B"
  };

  let score = 0;
  for (let key in correctAnswers) {
    const selected = document.querySelector(`input[name="${key}"]:checked`);
    if (selected && selected.value === correctAnswers[key]) {
      score++;
    }
  }

  const result = document.getElementById("result");
  result.innerHTML = `<h2>Your Score: ${score}/20</h2>`;
  result.style.fontSize = "20px";
  result.style.marginTop = "20px";
  result.style.color = score >= 10 ? "green" : "red";
}
