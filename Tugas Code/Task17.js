function runTask17() {
  // Ambil elemen yang diperlukan
  const mathContainer = document.getElementById("math-container");
  const output = document.getElementById("output");

  // Tampilkan area Math Geometry Solver
  mathContainer.style.display = "block";

  // Kosongkan output sebelumnya
  output.innerHTML = "<p>Silakan pilih bentuk (Rectangle atau Square) untuk dihitung 🔢</p>";
}

// Fungsi untuk menghitung Persegi Panjang
function rectangle() {
  let length = parseFloat(prompt("Masukkan panjang persegi panjang:"));
  let width = parseFloat(prompt("Masukkan lebar persegi panjang:"));

  if (isNaN(length) || isNaN(width)) {
    alert("Input harus berupa angka!");
    return;
  }

  let area = length * width;
  let perimeter = 2 * (length + width);

  document.getElementById("output").innerHTML = `
    <p>📏 <strong>Rectangle</strong></p>
    <p>Panjang: ${length}, Lebar: ${width}</p>
    <p>Luas: ${area}</p>
    <p>Keliling: ${perimeter}</p>
  `;
}

// Fungsi untuk menghitung Persegi
function square() {
  let side = parseFloat(prompt("Masukkan panjang sisi persegi:"));

  if (isNaN(side)) {
    alert("Input harus berupa angka!");
    return;
  }

  let area = side * side;
  let perimeter = 4 * side;

  document.getElementById("output").innerHTML = `
    <p>⬛ <strong>Square</strong></p>
    <p>Sisi: ${side}</p>
    <p>Luas: ${area}</p>
    <p>Keliling: ${perimeter}</p>
  `;
}
