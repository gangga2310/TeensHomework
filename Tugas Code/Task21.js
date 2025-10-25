function runTask21() {
  const outputDiv = document.getElementById("output");
  outputDiv.innerHTML = ""; // Kosongkan hasil sebelumnya

  alert("🎉 Welcome to Tiffany's Invitation Label Generator!");

  // Step 1: Simpan nama tamu dalam array
  const guests = ["Kimberly", "Olivia", "Sophia", "Catriona", "Michele"];

  // Step 2: Tampilkan setiap nama tamu dengan label "To : <nama>"
  guests.forEach(function(name) {
    const label = document.createElement("p");
    label.textContent = `To : ${name}`;
    label.style.fontFamily = "monospace";
    label.style.backgroundColor = "#222";
    label.style.color = "white";
    label.style.padding = "5px 10px";
    label.style.borderRadius = "5px";
    label.style.width = "fit-content";
    outputDiv.appendChild(label);
  });

  // Tambahkan pesan penutup
  const message = document.createElement("p");
  message.textContent = "💌 All invitation labels have been created!";
  message.style.color = "green";
  message.style.fontWeight = "bold";
  message.style.marginTop = "10px";
  outputDiv.appendChild(message);
}
