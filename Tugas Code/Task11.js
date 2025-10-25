function runTask11() {
  const output = document.getElementById("output");
  let result = "<h3>🎮 Task 11: Game Time Summary</h3>";

  // Data jam bermain per hari
  const gameHours = [2, 2, 3, 3, 1, 4, 5];
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const timeLimit = 2;

  let totalTime = 0;
  let exceedCount = 0;

  // Looping untuk menghitung total dan pelanggaran batas
  for (let i = 0; i < gameHours.length; i++) {
    totalTime += gameHours[i];
    if (gameHours[i] > timeLimit) {
      exceedCount++;
      result += `${days[i]}: ${gameHours[i]} hours (Exceeded)<br>`;
    } else {
      result += `${days[i]}: ${gameHours[i]} hours<br>`;
    }
  }

  // Hasil akhir
  result += `<hr><strong>Total time spent:</strong> ${totalTime} hours<br>`;
  result += `<strong>Days exceeded limit:</strong> ${exceedCount} days`;

  output.innerHTML = result;
}