let maxNum = 99;
let num = Math.floor(Math.random() * (maxNum + 1));
let tried = 0;
let guesses = []; // { value: number, hint: "higher" | "lower" }

function newGame() {
    num = Math.floor(Math.random() * (maxNum + 1));
    tried = 0;
    guesses = [];
    document.getElementById("demo").textContent = "Is that correct?";
    document.getElementById("demo2").textContent = "Tried times: 0";
    document.getElementById("answer").max = maxNum;
    document.getElementById("range-hint").textContent = "Guess a number between 0 and " + maxNum + ".";
    renderGuesses();
}

function setRange(value) {
    const clamped = Math.min(1000, Math.max(1, Math.round(value)));
    maxNum = clamped;
    document.getElementById("range-slider").value = clamped;
    document.getElementById("range-input").value = clamped;
    document.getElementById("range-display").textContent = clamped;
    newGame();
}

// Slider → text input + game
document.getElementById("range-slider").addEventListener("input", function () {
    setRange(this.value);
});

// Text input → slider + game (apply on Enter or blur)
document.getElementById("range-input").addEventListener("change", function () {
    setRange(this.value);
});

function renderGuesses() {
    const list = document.getElementById("guess-list");
    const emptyHint = document.getElementById("empty-hint");

    if (guesses.length === 0) {
        list.innerHTML = "";
        emptyHint.style.display = "block";
        return;
    }

    emptyHint.style.display = "none";

    const sorted = [...guesses].sort((a, b) => a.value - b.value);

    list.innerHTML = sorted.map(g => `
        <li>
            <span class="guess-value">${g.value}</span>
            <span class="badge ${g.hint}">${g.hint === "higher" ? "Go Higher" : "Go Lower"}</span>
        </li>
    `).join("");
}

function checkd() {
    const input = document.getElementById("answer");
    const guess = Number(input.value);

    if (input.value === "") return;

    if (guess == num) {
        document.getElementById("demo").textContent = "Good job! Starting a new game...";
        newGame();
    } else if (guess > num) {
        document.getElementById("demo").textContent = "Try guessing lower!";
        tried++;
        guesses.push({ value: guess, hint: "lower" });
        renderGuesses();
    } else {
        document.getElementById("demo").textContent = "Try guessing higher!";
        tried++;
        guesses.push({ value: guess, hint: "higher" });
        renderGuesses();
    }

    document.getElementById("demo2").textContent = "Tried times: " + tried;
    input.value = "";
    input.focus();
}
