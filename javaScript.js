const randomNumber1 = Math.floor(Math.random() * 6) + 1;
const diceImage1 = "images/dice" + randomNumber1 + ".png";
document.querySelectorAll(".dice-img")[0].setAttribute("src", diceImage1);

const randomNumber2 = Math.floor(Math.random() * 6) + 1;
const diceImage2 = "images/dice" + randomNumber2 + ".png";
document.querySelectorAll(".dice-img")[1].setAttribute("src", diceImage2);

const result = document.getElementById("result");
if (randomNumber1 > randomNumber2) {
    result.innerHTML = "🚩 Player 1 Wins!";
} else if (randomNumber2 > randomNumber1) {
    result.innerHTML = "Player 2 Wins! 🚩";
} else {
    result.innerHTML = "🤝 Draw!";
}


document.getElementById("refreshBtn").addEventListener("click", function () {
    location.reload();
});

const darkModeButton = document.getElementById("darkModeBtn");

darkModeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    darkModeButton.innerHTML = document.body.classList.contains("dark-mode") ? "Light Mode" : "Dark Mode";
});


