function runTask5() {
  // === Task 1 ===
  // 1. Simpan daftar belanja dalam array
  let shoppingList = ["Wheat bread", "Pasta", "Tomato sauce", "Lowfat yogurt", "Butter"];

  // 2. Simpan item terpenting (Wheat bread) ke dalam variabel
  let importantToBuy = shoppingList[0];

  // 3. Ganti "Lowfat yogurt" menjadi "Soy milk"
  let indexToReplace = shoppingList.indexOf("Lowfat yogurt");
  if (indexToReplace !== -1) {
    shoppingList[indexToReplace] = "Soy milk";
  }

  // 4. Hitung panjang array
  let listLength = shoppingList.length;

  // === Task 2 ===
  // 1. Buat array tujuan liburan
  let holidayPlans = ["Paris", "Tokyo", "Sidney", "New York"];

  // 2. Tambahkan dua destinasi baru
  holidayPlans.push("Bali", "Hokkaido");

  // === Tampilkan hasil di halaman ===
  const output = document.getElementById("output");
  output.innerHTML = `
    <h3>Task 5 - Array Practice</h3>

    <h4>Task 1: Shopping List</h4>
    <p><b>Original important item:</b> ${importantToBuy}</p>
    <p><b>Updated Shopping List:</b></p>
    <ul>${shoppingList.map(item => `<li>${item}</li>`).join("")}</ul>
    <p><b>Total items:</b> ${listLength}</p>

    <hr>

    <h4>Task 2: Holiday Plans</h4>
    <p><b>Planned destinations:</b></p>
    <ul>${holidayPlans.map(place => `<li>${place}</li>`).join("")}</ul>
  `;
}