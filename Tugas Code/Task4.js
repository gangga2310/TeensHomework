function runTask4() {
  let currentScore = 1858;
  let xpThreshold = 500;

  let remainder = currentScore % xpThreshold;
  let scoreToNextXP = xpThreshold - remainder;

  const output = document.getElementById("output");
  output.innerHTML = `
    <h3>Task 4 - Steve's XP Calculator</h3>
    <p>Current score: <b>${currentScore}</b></p>
    <p>XP threshold: <b>${xpThreshold}</b></p>
    <p>Remainder (currentScore % xpThreshold): <b>${remainder}</b></p>
    <p>Calculation: <b>${xpThreshold} - ${remainder} = ${scoreToNextXP}</b></p>
    <hr>
    <p><b>Result:</b> Steve needs <b>${scoreToNextXP}</b> more scores to get the next XP.</p>
  `;
}
