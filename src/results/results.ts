// Aiden K Morris
import "../styles/shared.css";
import "../styles/results.css";
import { formatNumber } from "../tool";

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
  labelBestDistance!.textContent = String(Math.round(results.bestDistance * 1000) / 1000);
  labelDate!.textContent = results.date;

  results.guessDistances.forEach((e: number) => {
    const pElement = document.createElement("p");
    pElement.textContent = formatNumber(e);
    infoBox!.appendChild(pElement);
  });

  function main() {
    const resultsColorBox = document.querySelector<HTMLElement>("#resultsColorBox");
    resultsColorBox!.style.backgroundColor = "#" + results.color;

    const resultsBox = document.querySelector<HTMLElement>("#resultsBox");
    resultsBox!.style.backgroundColor = "#" + results.bestGuess;

    const resultsInfo = document.querySelector<HTMLElement>("#resultsInfo");
    resultsInfo!.style.setProperty("--hexadecimle-color", "#" + results.color)
  }

  window.onload = main;
}