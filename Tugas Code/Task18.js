const sum = (a, b) => a + b;

function runTask18() {
  // Hasil perhitungan
  const result1 = sum(10, 20);
  const result2 = sum(99, 1);

  // Tampilkan hasil di console
  console.log("sum(10,20) =", result1);
  console.log("sum(99,1) =", result2);

  // Jika ingin menampilkan di halaman web
  const outputDiv = document.getElementById("output");
  if (outputDiv) {
    outputDiv.innerHTML = `
      <h3>Task 18 - Arrow Function</h3>
      <p><b>sum(10,20)</b> = ${result1}</p>
      <p><b>sum(99,1)</b> = ${result2}</p>
    `;
  }
}
