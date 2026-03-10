let answer = generateAnswer();

const guessInput = document.getElementById("guessInput");
const submitBtn = document.getElementById("submitBtn");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");
const historyList = document.getElementById("history");

function generateAnswer() {
    const numbers = [];
    while (numbers.length < 4) {
        const digit = Math.floor(Math.random() * 10).toString();
        if (!numbers.includes(digit)) {
            numbers.push(digit);
        }
    }
    return numbers.join("");
}

function checkGuess(guess, answer) {
    let A = 0;
    let B = 0;

    for (let i = 0; i < guess.length; i++) {
        if (guess[i] === answer[i]) {
            A++;
        } else if (answer.includes(guess[i])) {
            B++;
        }
    }

    return { A, B };
}

function isValidGuess(guess) {
    if (!/^\d{4}$/.test(guess)) return false;
    return new Set(guess).size === 4;
}

function submitGuess() {
    const guess = guessInput.value.trim();

    if (!isValidGuess(guess)) {
        message.textContent = "請輸入 4 位不重複數字";
        return;
    }

    const result = checkGuess(guess, answer);
    const li = document.createElement("li");
    li.textContent = `${guess} → ${result.A}A${result.B}B`;
    historyList.prepend(li);

    if (result.A === 4) {
        message.textContent = `恭喜答對！答案就是 ${answer}`;
    } else {
        message.textContent = `結果：${result.A}A${result.B}B`;
    }

    guessInput.value = "";
    guessInput.focus();
}

function restartGame() {
    answer = generateAnswer();
    historyList.innerHTML = "";
    message.textContent = "新遊戲開始！";
    guessInput.value = "";
    guessInput.focus();
}

submitBtn.addEventListener("click", submitGuess);
restartBtn.addEventListener("click", restartGame);

guessInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        submitGuess();
    }
});