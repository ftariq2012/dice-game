let randomNumber1 = Math.floor(Math.random() * 6) + 1;
const s = "images/dice";
const source = s + randomNumber1 + ".png";
document.querySelectorAll("img")[0].setAttribute("src", source);

let randomNumber2 = Math.floor(Math.random() * 6 + 1);
const s2 = "images/dice";
const source2 = s2 + randomNumber2.toString() + ".png";
document.querySelectorAll("img")[1].setAttribute("src", source2);

if (randomNumber1 > randomNumber2) {
  document.querySelector("h1").innerHTML = "Player 1 Wins!";
} else if (randomNumber2 > randomNumber1) {
  document.querySelector("h1").innerHTML = "Player 2 Wins!";
} else {
  document.querySelector("h1").innerHTML = "Its a Tie!";
}
