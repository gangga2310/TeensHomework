function runExamCoding() {
  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML = ""; // Kosongkan hasil sebelumnya

  alert("🔐 Welcome to Username & Password Maker!");

  // Step 1: Membuat variabel dan array dasar
  const randomNumbers = [0,1,2,3,4,5,6,7,8,9];
  const adjectives = [
    "happy", "brave", "clever", "fancy", "funny",
    "gentle", "kind", "shiny", "sweet", "tiny"
  ];
  const nouns = [
    "butterfly", "tiger", "flower", "mountain", "river",
    "sunshine", "cloud", "forest", "star", "moon"
  ];
  const symbols = ["!", "@", "#", "$", "%", "&", "*", "?", "+", "="];

  let username = "";
  let password = "";

  // Step 2: Fungsi utama generator
  function generate(option) {
    // Buat fungsi bantu untuk ambil item acak
    function randomItem(array) {
      return array[Math.floor(Math.random() * array.length)];
    }

    if (option === 1) {
      // Generate USERNAME
      username = randomItem(adjectives) + randomItem(nouns);
      console.log("Generated Username:", username);

      const result = document.createElement("p");
      result.innerHTML = `🧑‍💻 Generated Username: <b>${username}</b>`;
      result.style.color = "blue";
      outputDiv.appendChild(result);

    } else if (option === 2) {
      // Generate PASSWORD
      password =
        randomItem(nouns).toUpperCase() +
        randomItem(adjectives) +
        randomItem(randomNumbers) +
        randomItem(symbols);

      console.log("Generated Password:", password);

      const result = document.createElement("p");
      result.innerHTML = `🔒 Generated Password: <b>${password}</b>`;
      result.style.color = "green";
      outputDiv.appendChild(result);
    }
  }

  // Step 3: Interaksi dengan pengguna
  let userOption = prompt("Pilih opsi:\n1️⃣ Generate Username\n2️⃣ Generate Password");

  while (userOption !== "1" && userOption !== "2") {
    alert("❌ Pilihan tidak valid. Silakan masukkan 1 atau 2.");
    userOption = prompt("Pilih opsi:\n1️⃣ Generate Username\n2️⃣ Generate Password");
  }

  generate(parseInt(userOption));

  // Step 4: Pesan penutup
  const endMsg = document.createElement("p");
  endMsg.textContent = "✅ Program selesai dijalankan. Terima kasih!";
  endMsg.style.fontWeight = "bold";
  endMsg.style.marginTop = "10px";
  outputDiv.appendChild(endMsg);
}
