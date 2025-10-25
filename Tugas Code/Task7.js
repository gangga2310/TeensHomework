function runTask7() {
  let output = document.getElementById("output");

  // Contoh data posisi pemain (x, y)
  let positions = [
    { x: 5, y: 7 },   // top right
    { x: -4, y: -3 }, // bottom left
    { x: 6, y: -2 },  // bottom right
    { x: -5, y: 4 },  // top left
    { x: 0, y: 0 }    // middle
  ];

  let result = "<h3>Meeting 5 - Conditional Logic (Player Position)</h3>";

  for (let pos of positions) {
    let location = "";

    if (pos.x === 0 && pos.y === 0) {
      location = "in the middle";
    } else if (pos.x > 0 && pos.y > 0) {
      location = "on the top right";
    } else if (pos.x < 0 && pos.y < 0) {
      location = "on the bottom left";
    } else if (pos.x > 0 && pos.y < 0) {
      location = "on the bottom right";
    } else if (pos.x < 0 && pos.y > 0) {
      location = "on the top left";
    } else if (pos.x === 0 && pos.y !== 0) {
      location = pos.y > 0 ? "exactly on the Y axis (top)" : "exactly on the Y axis (bottom)";
    } else if (pos.y === 0 && pos.x !== 0) {
      location = pos.x > 0 ? "exactly on the X axis (right)" : "exactly on the X axis (left)";
    }

    result += `Position (x: ${pos.x}, y: ${pos.y}) ➜ Player is ${location}.<br>`;
  }

  output.innerHTML = result;
}
