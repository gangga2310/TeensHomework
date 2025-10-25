function runTask6() {
  let output = document.getElementById("output");

  // === Task 1 ===
  // Check whether a number is positive or negative
  let testNumbers = [-40, 50, 0];
  let result1 = "";

  for (let num of testNumbers) {
    if (num > 0) {
      result1 += `${num} ➜ positive<br>`;
    } else if (num < 0) {
      result1 += `${num} ➜ negative<br>`;
    } else {
      result1 += `${num} ➜ not negative or positive<br>`;
    }
  }

  // === Task 2 ===
  // Check eligibility for a driver’s license
  let testAges = [8, 17, 20];
  let result2 = "";

  for (let age of testAges) {
    if (age >= 17) {
      result2 += `Age ${age} ➜ eligible for a driver's license<br>`;
    } else {
      result2 += `Age ${age} ➜ not eligible for a driver's license<br>`;
    }
  }

  // === Task 3 ===
  // Determine student grades
  let testScores = [95, 80, 65, 55];
  let result3 = "";

  for (let score of testScores) {
    if (score > 90) {
      result3 += `Score ${score} ➜ Grade A<br>`;
    } else if (score > 75) {
      result3 += `Score ${score} ➜ Grade B<br>`;
    } else if (score > 60) {
      result3 += `Score ${score} ➜ Grade C<br>`;
    } else {
      result3 += `Score ${score} ➜ Grade D<br>`;
    }
  }

  // === Display all results ===
  output.innerHTML = `
    <h3>Meeting 5 - Conditional Logic</h3>

    <h4>Task 1: Positive or Negative</h4>
    ${result1}
    <hr>

    <h4>Task 2: Driver's License Eligibility</h4>
    ${result2}
    <hr>

    <h4>Task 3: Student Grades</h4>
    ${result3}
  `;
}
