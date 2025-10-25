function runTask15() {
  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML = ""; // Kosongkan hasil sebelumnya

  // Step 1: Daftar pertanyaan dan jawaban
  const questions = [
    "1. What is the capital city of Japan?",
    "2. Which country has the Eiffel Tower?",
    "3. Which country is known as the Land of Kangaroos?",
    "4. What is the capital city of Indonesia?",
    "5. Which country is famous for pizza and pasta?"
  ];

  const answers = ["tokyo", "france", "australia", "jakarta", "italy"];

  let score = 0;
  let questionNumber = 0;

  // Step 2–4: Tampilkan pertanyaan satu per satu
  while (questionNumber < questions.length) {
    const userAnswer = prompt(questions[questionNumber]);

    // Jika user menekan Cancel
    if (userAnswer === null) {
      outputDiv.innerHTML = "<p style='color:red;'>❌ Quiz cancelled.</p>";
      return;
    }

    // Step 3: Cek jawaban
    if (userAnswer.trim().toLowerCase() === answers[questionNumber]) {
      score += 20;
      alert("✅ Correct!");
    } else {
      alert(`❌ Wrong! The correct answer is ${answers[questionNumber].toUpperCase()}`);
    }

    questionNumber++; // lanjut ke pertanyaan berikutnya
  }

  // Step 5: Tampilkan hasil akhir
  const result = document.createElement("p");
  result.textContent = `🎯 Your final score is: ${score} / 100`;
  result.style.fontWeight = "bold";
  result.style.color = "blue";
  outputDiv.appendChild(result);

  // Tambahkan ucapan motivasi
  const message = document.createElement("p");
  if (score === 100) {
    message.textContent = "🏆 Excellent! You got all answers right!";
  } else if (score >= 60) {
    message.textContent = "👏 Good job! You know many countries.";
  } else {
    message.textContent = "📚 Keep learning about world geography!";
  }
  outputDiv.appendChild(message);
}
