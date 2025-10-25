function runTask9() {
  let output = document.getElementById("output");

  // Contoh skor (bisa diubah atau dibuat acak)
  let score = Math.floor(Math.random() * 200); // nilai acak antara 0–199

  // Gunakan ternary operator untuk menentukan level
  let level = (score > 100) ? 2 : 1;

  // Tampilkan hasil ke halaman
  output.innerHTML = `
    <b>Score:</b> ${score} <br>
    <b>Level:</b> ${level} <br>
    (${score > 100 ? "Score lebih dari 100, naik ke Level 2" : "Score 100 atau kurang, tetap di Level 1"})
  `;
}
