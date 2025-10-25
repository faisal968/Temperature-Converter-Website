
const input = document.getElementById("temperatureInput");
const select = document.getElementById("unitSelect");
const result = document.getElementById("result");
const button = document.getElementById("convertBtn");


button.addEventListener("click", () => {
  const tempValue = parseFloat(input.value);

  
  if (isNaN(tempValue)) {
    result.textContent = " Please enter a valid number!";
    result.style.color = "red";
    return;
  }

  const selectedUnit = select.value;
  let convertedText = "";

 
  if (selectedUnit === "celsius") {
    const toF = (tempValue * 9) / 5 + 32;
    const toK = tempValue + 273.15;
    convertedText = `${tempValue}°C = ${toF.toFixed(2)}°F | ${toK.toFixed(2)}K`;
  } else if (selectedUnit === "fahrenheit") {
    const toC = ((tempValue - 32) * 5) / 9;
    const toK = (tempValue - 32) * 5 / 9 + 273.15;
    convertedText = `${tempValue}°F = ${toC.toFixed(2)}°C | ${toK.toFixed(2)}K`;
  } else if (selectedUnit === "kelvin") {
    const toC = tempValue - 273.15;
    const toF = (tempValue - 273.15) * 9 / 5 + 32;
    convertedText = `${tempValue}K = ${toC.toFixed(2)}°C | ${toF.toFixed(2)}°F`;
  }

 
  result.textContent = convertedText;
  result.style.color = "#0d6efd";
});
