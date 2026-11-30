// Aiden K Morris
import "../styles/shared.css";
import "../styles/results.css";

const resultsJSON = sessionStorage.getItem("results");

if(!resultsJSON) {
  window.location.replace("/");
}
else {
  const results = JSON.parse(resultsJSON);

  const labelColor = document.querySelector<HTMLElement>("#resultsColor");
  const labelBestGuess = document.querySelector<HTMLElement>("#resultsBestGuess");
  const labelBestDistance = document.querySelector<HTMLElement>("#resultsBestDistance");
  const labelDate = document.querySelector<HTMLElement>("#resultsInfoDate");
  const infoBox = document.querySelector<HTMLElement>("#resultsInfo");
  
  labelColor!.textContent = "#" + results.color;
  labelBestGuess!.textContent = "#" + results.bestGuess;
  labelBestDistance!.textContent = results.bestDistance.toFixed(3);
  labelDate!.textContent = results.date;

  let resultsCopyable = `Hexadecimle ${results.date}`;

  results.guessDistances.forEach((e: number) => {
    const pElement = document.createElement("p");
    pElement.textContent = e.toFixed(3);
    infoBox!.appendChild(pElement);
    resultsCopyable += `\n${e.toFixed(3)}`;
  });

  function main() {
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
      navigator.clipboard.writeText(resultsCopyable).then(() => {
        copyButton!.innerText = "Copied";
        
        setTimeout(() => {
          copyButton!.innerText = "Share";
        }, 2500);
      });
    }

    // Add event listener to copy text to clipboard
    const copyButton = document.querySelector<HTMLElement>("#copy");
    copyButton!.addEventListener("click", copyResultsText);
  }

  window.onload = main;
}