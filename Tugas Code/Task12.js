function runTask12() {
  // Jumlah platform
  const totalPlatforms = 3;
  // Jumlah carrot per platform
  const carrotsPerPlatform = 2;

  for (let i = 1; i <= totalPlatforms; i++) {
    console.log(`Platform created ${i}`);
    
    // Nested loop untuk mencetak carrot di tiap platform
    for (let j = 1; j <= carrotsPerPlatform; j++) {
      console.log(`--- Carrot ${j}`);
    }
  }
}
