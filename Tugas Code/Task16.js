function runTask16() {
  // Ambil elemen kontainer
  const foodContainer = document.getElementById("food-container");
  const output = document.getElementById("output");

  // Tampilkan area Food Recommendation
  foodContainer.style.display = "block";

  // Kosongkan output dari tugas sebelumnya
  output.innerHTML = "<p>Silakan pilih kategori makanan di atas 🍽</p>";
}

function rice() {
  const riceFoods = ["Nasi Goreng", "Nasi Padang", "Nasi Uduk", "Nasi Liwet", "Nasi Kuning"];
  const randomFood = riceFoods[Math.floor(Math.random() * riceFoods.length)];
  
  document.getElementById("output").innerHTML = `
    <p>🍚 Rekomendasi Rice Dish kamu: <strong>${randomFood}</strong></p>
  `;
}

function noodle() {
  const noodleFoods = ["Mie Goreng", "Mie Ayam", "Ramen", "Spaghetti", "Bakmi Jawa"];
  const randomFood = noodleFoods[Math.floor(Math.random() * noodleFoods.length)];
  
  document.getElementById("output").innerHTML = `
    <p>🍜 Rekomendasi Noodle Dish kamu: <strong>${randomFood}</strong></p>
  `;
}
