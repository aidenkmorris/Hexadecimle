// Aiden K Morris
import "../styles/shared.css";
import "../styles/results.css";

const resultsJSON = sessionStorage.getItem("results");

if(!resultsJSON) {
  window.location.replace("/");
}
else {
  const results = JSON.parse(resultsJSON);

  // Get result label elements
  const labelColor = document.querySelector<HTMLElement>("#resultsColor");
  const labelBestGuess = document.querySelector<HTMLElement>("#resultsBestGuess");
  const labelBestDistance = document.querySelector<HTMLElement>("#resultsBestDistance");
  const labelDate = document.querySelector<HTMLElement>("#resultsInfoDate");
  const infoBox = document.querySelector<HTMLElement>("#resultsInfo");
  
  // Set result labels
  labelColor!.textContent = "#" + results.color;
  labelBestGuess!.textContent = "#" + results.bestGuess;
  labelBestDistance!.textContent = results.bestDistance.toFixed(3);
  labelDate!.textContent = results.date;

  // Results text to-be-copied on button click
  let resultsCopyable = `Hexadecimle ${results.date}`;

  results.guessDistances.forEach((e: number) => {
    const guessText = e.toFixed(3);
    
    const pElement = document.createElement("p");

    pElement.textContent = guessText;
    resultsCopyable += `\n${guessText}`;

    infoBox!.appendChild(pElement);
  });

  // Set result box color to actual color
  const resultsColorBox = document.querySelector<HTMLElement>("#resultsColorBox");
  resultsColorBox!.style.backgroundColor = "#" + results.color;

  // Set best guess box color to best guessed color
  const resultsBox = document.querySelector<HTMLElement>("#resultsBox");
  resultsBox!.style.backgroundColor = "#" + results.bestGuess;

  // Set results info box color to actual color
  const resultsInfo = document.querySelector<HTMLElement>("#resultsInfo");
  resultsInfo!.style.setProperty("--hexadecimle-color", "#" + results.color)

  // Copy results text to clipboard for sharing
  async function copyResultsText() {
    try {
      await navigator.clipboard.writeText(resultsCopyable)
      
      copyButton!.innerText = "Copied";
      setTimeout(() => {
        copyButton!.innerText = "Share";
      }, 2500);
    }
    catch(e) {
      console.error(`Copy error: ${e}`);
    }
  }

  // Add event listener to copy text to clipboard
  const copyButton = document.querySelector<HTMLElement>("#copy");
  copyButton!.addEventListener("click", copyResultsText);
}