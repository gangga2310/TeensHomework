function runTask10() {
  const output = document.getElementById("output");
  let result = "";

  // Bagian 1: Print nama 20 kali
  result += "<h3>1️⃣ Print your name on 20 lines</h3>";
  for (let i = 1; i <= 20; i++) {
    result += "I'm Steve<br>";
  }

  // Bagian 2: Tampilkan angka 1–20
  result += "<h3>2️⃣ Display numbers from 1 to 20</h3>";
  for (let i = 1; i <= 20; i++) {
    result += i + " ";
  }

  // Bagian 3: Tampilkan kelipatan 5 dari 5–100
  result += "<h3>3️⃣ Display multiples of 5 from 5 to 100</h3>";
  for (let i = 5; i <= 100; i += 5) {
    result += i + " ";
  }

  output.innerHTML = result;
}
