// Aiden K Morris
import { SeededRandom } from "../tool";

sessionStorage.removeItem("results");

const date = new Date().toLocaleDateString("en-US", {
  timeZone: "America/New_York",
  month: "long",
  day: "numeric",
  year: "numeric"
});

const dateNum = new Date().toLocaleDateString("en-US", {
  timeZone: "America/New_York",
}).replaceAll('/', '');

const dateSeed = parseInt(dateNum, 10);
const srand = new SeededRandom(dateSeed);

// Generate color
const color = Math.floor(srand.random() * 16777215)
  .toString(16).padStart(6, '0');

const hexToDecimal = (hex: string) => parseInt(hex, 16);

let numberOfGuesses = 1;
let bestDistance = 500;
let bestGuess = "------";
let previousGuess = "------";
let previousDistance = 500;

interface Results {
  date: string;
  color: string;
  numberOfGuesses: number;
  bestGuess: string;
  bestDistance: number;
  guessDistances: Array<number>
};

const guesses: Array<string> = [];
const guessDistances: Array<number> = [];
export let results: Results

document.querySelector<HTMLFormElement>("#formMakeGuess")?.reset();

let routeToResults = false;

function validateGuess(guess: string): string | null {
  // Regex for valid 6-character hex code
  const regex = /^([0-9A-Fa-f]{6})$/;
  
  // If the guess is not a valid 6-character hex code...
  if(!regex.test(guess)) {
    return "Please enter a valid 6-character hex code.";
  }
  // If the guess has already been made...
  else if(guesses.includes(guess)) {
    return "You already made that guess!";
  }
  
  // Otherwise, it is a valid guess
  return null;
}

export function makeGuess() {	
  // If the game is over...
  if(routeToResults) {
    // Save results data as object
    results = {
      date: date,
      color: color,
      numberOfGuesses: numberOfGuesses,
      bestGuess: bestGuess,
      bestDistance: bestDistance,
      guessDistances: guessDistances
    }
    
    // Set session variable for results
    sessionStorage.setItem("results", JSON.stringify(results));
    window.location.replace("/results/");
    return;
  }

  // Compile the color components into a guess
  const r = document.querySelector<HTMLInputElement>("#R")!.value;
  const g = document.querySelector<HTMLInputElement>("#G")!.value;
  const b = document.querySelector<HTMLInputElement>("#B")!.value;
  const guess = (r + g + b).toLowerCase();

  // Validate the guess
  const checkError = validateGuess(guess);

  // If the guess is invalid, report the error and return
  if(checkError) {
    alert(checkError);
    return;
  }
  
  // Display the guess color
  document.querySelector<HTMLElement>("#box")!.style.backgroundColor = "#" + guess;
  
  // Guessed color
  const redGuess = hexToDecimal(r);
  const greenGuess = hexToDecimal(g);
  const blueGuess = hexToDecimal(b);
  
  // Actual color
  const redValue = hexToDecimal(color.charAt(0) + color.charAt(1));
  const greenValue = hexToDecimal(color.charAt(2) + color.charAt(3));
  const blueValue = hexToDecimal(color.charAt(4) + color.charAt(5));
  
  // Calculate the 3D spatial distance between
  // the actual color and the guessed color
  const distance = Math.sqrt(
      (redValue - redGuess) * (redValue - redGuess)
    + (greenValue - greenGuess) * (greenValue - greenGuess)
    + (blueValue - blueGuess) * (blueValue - blueGuess)
  );

  // Save the guess and its distance
  guesses.push(guess);
  guessDistances.push(distance);

  // Update labels
  const labelGuess = document.querySelector<HTMLElement>("#infoGuess");
  if(labelGuess) labelGuess.innerHTML = "Your Guess: #" + guess;

  const labelDistance = document.querySelector<HTMLElement>("#infoDistance");
  if(labelDistance) labelDistance.innerHTML = "Distance: " + distance.toFixed(3);
  
  if(distance < bestDistance) {
    document.querySelector<HTMLElement>("#infoBestGuess")!.innerHTML = "Best Guess: #" + guess;
    bestGuess = guess;

    document.querySelector<HTMLElement>("#infoBestDistance")!.innerHTML = "Best Distance: " + distance.toFixed(3);
    bestDistance = distance;
  }
  
  document.querySelector<HTMLElement>("#infoPreviousGuess")!.innerHTML = "Previous Guess: #" + previousGuess;
  document.querySelector<HTMLElement>("#infoPreviousDistance")!.innerHTML = "Previous Distance: " + previousDistance.toFixed(3);
  
  previousGuess = guess;
  previousDistance = distance;

  // If the color is guessed or 6 guesses 
  // have been made, the game is over
  if(guess == color || numberOfGuesses >= 6) {
    routeToResults = true;
    document.querySelector<HTMLElement>("#infoNumber")!.textContent = "Go to results";
  }

  numberOfGuesses++;
  let infoNumber = document.querySelector<HTMLElement>("#infoNumber");
  if(infoNumber && !routeToResults) infoNumber.innerHTML = "Submit Guess #" + numberOfGuesses;
}

function main() {
  document.body.style.backgroundColor = "#" + color;
}

window.onload = main;