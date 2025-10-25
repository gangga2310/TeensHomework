function runTask20() {
  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML = ""; // Kosongkan hasil sebelumnya

  alert("📏 Welcome to the Length Converter!");

  // Step 1: Input nilai panjang
  const inputValue = prompt("Masukkan nilai panjang (contoh: 100):");
  if (inputValue === null || isNaN(inputValue) || inputValue.trim() === "") {
    outputDiv.innerHTML = "<p style='color:red;'>❌ Input tidak valid. Program dihentikan.</p>";
    return;
  }
  const value = parseFloat(inputValue);

  // Step 2: Pilih satuan asal
  const fromUnit = prompt(
    "Masukkan satuan asal (pilihan: mm, cm, m, km):"
  );
  if (!["mm", "cm", "m", "km"].includes(fromUnit)) {
    outputDiv.innerHTML = "<p style='color:red;'>❌ Satuan asal tidak valid.</p>";
    return;
  }

  // Step 3: Pilih satuan tujuan
  const toUnit = prompt(
    "Masukkan satuan tujuan (pilihan: mm, cm, m, km):"
  );
  if (!["mm", "cm", "m", "km"].includes(toUnit)) {
    outputDiv.innerHTML = "<p style='color:red;'>❌ Satuan tujuan tidak valid.</p>";
    return;
  }

  // Step 4: Fungsi konversi
  function convertLength(value, from, to) {
    const toMeter = {
      mm: 0.001,
      cm: 0.01,
      m: 1,
      km: 1000,
    };

    // ubah semua ke meter dulu, baru ke satuan tujuan
    const inMeters = value * toMeter[from];
    const result = inMeters / toMeter[to];
    return result;
  }

  // Step 5: Hitung hasil
  const resultValue = convertLength(value, fromUnit, toUnit);

  // Step 6: Tampilkan hasil
  const result = document.createElement("p");
  result.innerHTML = `✅ <strong>${value} ${fromUnit}</strong> = <strong>${resultValue} ${toUnit}</strong>`;
  result.style.color = "green";
  result.style.fontSize = "18px";
  outputDiv.appendChild(result);

  // Step 7: Pesan tambahan
  const message = document.createElement("p");
  message.textContent = "📐 Konversi selesai! Terima kasih telah menggunakan Length Converter.";
  message.style.color = "blue";
  outputDiv.appendChild(message);
}
