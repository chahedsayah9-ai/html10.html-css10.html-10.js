// Wait for the DOM content to safely load
document.addEventListener("DOMContentLoaded", () => {
  // Select the necessary components using document.getElementById
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  /**
   * Generates a completely random hexadecimal color code.
   * It maps random numbers to standard base-16 hex values (0-F).
   */
  function getRandomColor() {
    const hexCharacters = "0123456789ABCDEF";
    let hexColor = "#";

    for (let i = 0; i < 6; i++) {
      const randomIndex = Math.floor(Math.random() * 16);
      hexColor += hexCharacters[randomIndex];
    }

    return hexColor;
  }

  // Add click event listener to our button trigger
  changeColorBtn.addEventListener("click", () => {
    // Generate a new random color
    const newColor = getRandomColor();

    // Update the color box style configuration dynamically
    colorBox.style.backgroundColor = newColor;
  });
});
