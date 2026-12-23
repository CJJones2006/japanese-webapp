/**
 * Returns a random integer between min (inclusive) and max (exclusive)
 * 
 * @param min Inclusive
 * @param max Exclusive
 * @returns Random number between min and max
 */
function getRndInteger(min, max) {
    return Math.floor(Math.random() * (max - min) ) + min;
}

function changeKanaFontStyle() {
    const altFontClass = "alt-font-kana";
    const kana = document.querySelector(".kana");
    if (kana.classList.contains(altFontClass)) {
        kana.classList.remove(altFontClass);
    } else {
        kana.classList.add(altFontClass);
    }
}

const questions = [
    {kana: "あ", romaji: "a"},
    {kana: "い", romaji: "i"},
    {kana: "う", romaji: "u"},
    {kana: "え", romaji: "e"},
    {kana: "お", romaji: "o"},

    {kana: "か", romaji: "ka"},
    {kana: "き", romaji: "ki"},
    {kana: "く", romaji: "ku"},
    {kana: "け", romaji: "ke"},
    {kana: "こ", romaji: "ko"},

    {kana: "さ", romaji: "sa"},
    {kana: "し", romaji: "shi"},
    {kana: "す", romaji: "su"},
    {kana: "せ", romaji: "se"},
    {kana: "そ", romaji: "so"},

    {kana: "た", romaji: "ta"},
    {kana: "ち", romaji: "chi"},
    {kana: "つ", romaji: "tsu"},
    {kana: "て", romaji: "te"},
    {kana: "と", romaji: "to"},

    {kana: "な", romaji: "na"},
    {kana: "に", romaji: "ni"},
    {kana: "ぬ", romaji: "nu"},
    {kana: "ね", romaji: "ne"},
    {kana: "の", romaji: "no"},

    {kana: "は", romaji: "ha"},
    {kana: "ひ", romaji: "hi"},
    {kana: "ふ", romaji: ["fu", "hu"]},
    {kana: "へ", romaji: "he"},
    {kana: "ほ", romaji: "ho"},

    {kana: "ま", romaji: "ma"},
    {kana: "み", romaji: "mi"},
    {kana: "む", romaji: "mu"},
    {kana: "め", romaji: "me"},
    {kana: "も", romaji: "mo"},

    {kana: "や", romaji: "ya"},
    {kana: "ゆ", romaji: "yu"},
    {kana: "よ", romaji: "yo"},

    {kana: "ら", romaji: "ra"},
    {kana: "り", romaji: "ri"},
    {kana: "る", romaji: "ru"},
    {kana: "れ", romaji: "re"},
    {kana: "ろ", romaji: "ro"},

    {kana: "わ", romaji: "wa"},
    {kana: "を", romaji: ["wo", "o"]},

    {kana: "ん", romaji: "n"}
];

let questionNumber = 0;
let currentQuestion;

let questionsCorrect = 0;

/**
 * Hides answer related elements within the question card
 */
function switchToQuestionView() {
    const answerText = document.getElementById("answer-text");
    const inputElement = document.getElementById("answer-input");
    const resultText = document.getElementById("result-text");
    const submitButton = document.getElementById("submit-button");
    const nextButton = document.getElementById("next-button");

    answerText.classList.add("hidden");

    inputElement.value = "";
    inputElement.disabled = false;
    inputElement.classList.remove("correct", "incorrect");

    resultText.classList.add("hidden");
    resultText.classList.remove("correct", "incorrect");

    submitButton.classList.remove("hidden");
    nextButton.classList.add("hidden");
}

function displayNext() {
    if (questions.length == 0) {
        alert(`
            Practice complete!
            Score: ${questionsCorrect} / ${questionNumber}
            `);
        return;
    }

    switchToQuestionView();

    questionNumber++;
    const questionNumberElement = document.getElementById("question-number");
    questionNumberElement.innerHTML = questionNumber;

    const index = getRndInteger(0, questions.length);
    currentQuestion = questions.splice(index, 1)[0];
    
    const kanaElement = document.getElementById("kana");
    kanaElement.innerHTML = currentQuestion.kana;

    const romajiElement = document.getElementById("romaji");
    romajiElement.innerHTML = currentQuestion.romaji;
}

/**
 * Unhides answer related elements within the question card. Displays whether the user was correct or not.
 * 
 * @param {boolean} correct Whether the user's answer (to the current question) was correct or not
 */
function switchToCheckAnswerView(correct) {
    const answerText = document.getElementById("answer-text");
    const inputElement = document.getElementById("answer-input");
    const resultText = document.getElementById("result-text");
    const submitButton = document.getElementById("submit-button");
    const nextButton = document.getElementById("next-button");

    answerText.classList.remove("hidden");

    inputElement.disabled = true;
    inputElement.classList.add(correct ? "correct" : "incorrect");

    resultText.innerHTML = correct ? "Correct! 〇" : "Incorrect! ✕";
    resultText.classList.add(correct ? "correct" : "incorrect");
    resultText.classList.remove("hidden");

    submitButton.classList.add("hidden");
    nextButton.classList.remove("hidden");

    if (correct) questionsCorrect++;
}

function checkAnswer() {
    const inputtedAnswer = document.getElementById("answer-input").value;
    if (inputtedAnswer === "") return;

    const actualAnswer = currentQuestion.romaji;

    let correct;
    if (actualAnswer.constructor === Array) {
        correct = actualAnswer.includes(inputtedAnswer.toLowerCase());
    } else {
        correct = inputtedAnswer.toLowerCase() === actualAnswer;
    }

    switchToCheckAnswerView(correct);
}

document.getElementById("answer-input").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        event.preventDefault(); // Cancel the default action, if needed
        document.getElementById("submit-button").click();
    }
});

displayNext();