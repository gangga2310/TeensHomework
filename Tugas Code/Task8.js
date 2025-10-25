function runTask8() {
  let output = document.getElementById("output");

  // Dua angka yang akan dioperasikan
  var num1 = 10;
  var num2 = 4;

  // Array berisi operator yang mungkin digunakan
  var operators = ['x', '+', '-', '/'];

  // Pilih operator secara acak (0–3)
  var random = Math.floor(Math.random() * 4);

  // Ambil operator berdasarkan angka acak
  var chosenOperator = operators[random];

  var total;

  switch (chosenOperator) {
    case 'x':
      total = num1 * num2;
      output.innerHTML = `Operator: ${chosenOperator} <br> ${num1} × ${num2} = ${total}`;
      break;

    case '+':
      total = num1 + num2;
      output.innerHTML = `Operator: ${chosenOperator} <br> ${num1} + ${num2} = ${total}`;
      break;

    case '-':
      total = num1 - num2;
      output.innerHTML = `Operator: ${chosenOperator} <br> ${num1} - ${num2} = ${total}`;
      break;

    case '/':
      total = num1 / num2;
      output.innerHTML = `Operator: ${chosenOperator} <br> ${num1} ÷ ${num2} = ${total}`;
      break;

    default:
      output.innerHTML = "Invalid operator.";
  }
}
