function runTask14() {
  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML = ""; // Hapus hasil sebelumnya

  // Step 1: Input operator dan angka dari pengguna
  const operator = prompt("Enter operator (+, -, *, /):");
  const firstNumber = parseFloat(prompt("Enter first number:"));
  const secondNumber = parseFloat(prompt("Enter second number:"));

  // Step 2: Periksa apakah input angka valid
  if (isNaN(firstNumber) || isNaN(secondNumber)) {
    outputDiv.innerHTML = "<p style='color:red;'>❌ Please enter valid numbers!</p>";
    return;
  }

  let result;

  // Step 3: Operasi sesuai operator
  if (operator === "+") {
    result = firstNumber + secondNumber;
  } else if (operator === "-") {
    result = firstNumber - secondNumber;
  } else if (operator === "*") {
    result = firstNumber * secondNumber;
  } else if (operator === "/") {
    if (secondNumber === 0) {
      outputDiv.innerHTML = "<p style='color:red;'>⚠️ Division by zero is not allowed!</p>";
      return;
    }
    result = firstNumber / secondNumber;
  } else {
    outputDiv.innerHTML = "<p style='color:red;'>❌ No valid operator selected!</p>";
    return;
  }

  // Step 4: Tampilkan hasil
  const resultText = document.createElement("p");
  resultText.textContent = `Result: ${firstNumber} ${operator} ${secondNumber} = ${result}`;
  resultText.style.fontWeight = "bold";
  resultText.style.color = "green";
  outputDiv.appendChild(resultText);
}
