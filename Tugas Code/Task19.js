function findNumberLocation(numbers) {
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] === 1111) { // angka yang dicari
      return i; // berhenti dan kembalikan posisi jika ditemukan
    }
  }
  return -1; // jika tidak ditemukan
}

// 2️⃣ Fungsi untuk menjalankan Task 19 saat tombol ditekan
function runTask19() {
  // Simpan daftar angka (boleh ubah sesuai keinginan)
  const numberList = [111, 11, 1, 111, 1111, 11, 1, 111, 1, 111];

  // Panggil fungsi pencarian
  const numLocation = findNumberLocation(numberList);

  // Tampilkan hasil di console
  console.log("Daftar angka:", numberList);
  if (numLocation !== -1) {
    console.log(`Angka 1111 ditemukan pada index ke-${numLocation}`);
  } else {
    console.log("Angka 1111 tidak ditemukan di dalam array.");
  }

  // 3️⃣ Tampilkan hasil juga di halaman web
  const outputDiv = document.getElementById("output");
  if (outputDiv) {
    outputDiv.innerHTML = `
      <h3>Task 19 - Find The Number</h3>
      <p><b>Array:</b> [${numberList.join(", ")}]</p>
      ${
        numLocation !== -1
          ? `<p>✅ Angka <b>1111</b> ditemukan pada index ke-${numLocation}</p>`
          : `<p>❌ Angka <b>1111</b> tidak ditemukan dalam array</p>`
      }
    `;
  }
}
