function runTask13() {
  // Ambil elemen tempat output ditampilkan
  const outputDiv = document.getElementById("output");

  // Kosongkan hasil sebelumnya
  outputDiv.innerHTML = "";

  let randomNumber;
  const expectedNumber = 5; // angka target

  // Gunakan do-while agar minimal satu kali acak dijalankan
  do {
    // Acak angka dari 0–10 (Math.floor untuk membulatkan)
    randomNumber = Math.floor(Math.random() * 11);

    // Tampilkan angka yang dihasilkan di layar
    const p = document.createElement("p");
    p.textContent = `Generated number: ${randomNumber}`;
    outputDiv.appendChild(p);

  } while (randomNumber !== expectedNumber);

  // Setelah angka 5 keluar, tampilkan pesan akhir
  const doneMsg = document.createElement("p");
  doneMsg.textContent = `🎉 Program stopped because the number ${expectedNumber} appeared!`;
  doneMsg.style.fontWeight = "bold";
  doneMsg.style.color = "green";
  outputDiv.appendChild(doneMsg);
}
