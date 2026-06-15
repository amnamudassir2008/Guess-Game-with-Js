let secretNum = Math.floor(Math.random() * 20) + 1;

function onChecker() {

    let userGuess = parseInt(document.getElementById("notInput").value);
    let message = document.getElementById("message");

    message.style.display = "block";

    if (isNaN(userGuess)) {
        message.style.background = "#e53935";
        message.innerHTML = "⚠️ Please Enter a Number!";
    }

    else if (userGuess < 1 || userGuess > 20) {
        message.style.background = "#e53935";
        message.innerHTML = "⚠️ Enter a Number Between 1 and 20!";
    }

    else if (userGuess === secretNum) {
        message.style.background = "#00c853";
        message.innerHTML = "🎉 Congratulations! You Won!";
    }

    else if (userGuess === secretNum - 1) {
        message.style.background = "#ff9800";
        message.innerHTML = "🔥 Very Close! Go Up One Number!";
    }

    else if (userGuess === secretNum + 1) {
        message.style.background = "#ff9800";
        message.innerHTML = "🔥 Very Close! Go Down One Number!";
    }

    else if (userGuess < secretNum) {
        message.style.background = "#2196f3";
        message.innerHTML = "⬆️ Go Higher!";
    }

    else {
        message.style.background = "#f44336";
        message.innerHTML = "⬇️ Go Lower!";
    }
}

function restartGame() {

    secretNum = Math.floor(Math.random() * 20) + 1;

    document.getElementById("notInput").value = "";

    let message = document.getElementById("message");
    message.style.display = "none";
}

document.addEventListener("DOMContentLoaded", function () {

    let input = document.getElementById("notInput");

    if (input) {
        input.addEventListener("keydown", function (event) {

            if (event.key === "Enter") {
                onChecker();
            }

        });
    }

});