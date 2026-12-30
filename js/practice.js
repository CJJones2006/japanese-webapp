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

const hiraganaQuestions = [
    {kana: "あ", romaji: "a"}, {kana: "い", romaji: "i"}, {kana: "う", romaji: "u"}, {kana: "え", romaji: "e"}, {kana: "お", romaji: "o"},
    {kana: "か", romaji: "ka"}, {kana: "き", romaji: "ki"}, {kana: "く", romaji: "ku"}, {kana: "け", romaji: "ke"}, {kana: "こ", romaji: "ko"},
    {kana: "さ", romaji: "sa"}, {kana: "し", romaji: "shi"}, {kana: "す", romaji: "su"}, {kana: "せ", romaji: "se"}, {kana: "そ", romaji: "so"},
    {kana: "た", romaji: "ta"}, {kana: "ち", romaji: "chi"}, {kana: "つ", romaji: "tsu"}, {kana: "て", romaji: "te"}, {kana: "と", romaji: "to"},
    {kana: "な", romaji: "na"}, {kana: "に", romaji: "ni"}, {kana: "ぬ", romaji: "nu"}, {kana: "ね", romaji: "ne"}, {kana: "の", romaji: "no"},
    {kana: "は", romaji: "ha"}, {kana: "ひ", romaji: "hi"}, {kana: "ふ", romaji: ["fu", "hu"]}, {kana: "へ", romaji: "he"}, {kana: "ほ", romaji: "ho"},
    {kana: "ま", romaji: "ma"}, {kana: "み", romaji: "mi"}, {kana: "む", romaji: "mu"}, {kana: "め", romaji: "me"}, {kana: "も", romaji: "mo"},
    {kana: "や", romaji: "ya"}, {kana: "ゆ", romaji: "yu"}, {kana: "よ", romaji: "yo"},
    {kana: "ら", romaji: "ra"}, {kana: "り", romaji: "ri"}, {kana: "る", romaji: "ru"}, {kana: "れ", romaji: "re"}, {kana: "ろ", romaji: "ro"},
    {kana: "わ", romaji: "wa"}, {kana: "を", romaji: ["wo", "o"]},
    {kana: "ん", romaji: "n"}
];

const smallKanaQuestions = [
    {kana: "きゃ", romaji: "kya"}, {kana: "きゅ", romaji: "kyu"}, {kana: "きょ", romaji: "kyo"},
    {kana: "しゃ", romaji: "sha"}, {kana: "しゅ", romaji: "shu"}, {kana: "しょ", romaji: "sho"},
    {kana: "ちゃ", romaji: "cha"}, {kana: "ちゅ", romaji: "chu"}, {kana: "ちょ", romaji: "cho"},
    {kana: "にゃ", romaji: "nya"}, {kana: "にゅ", romaji: "nyu"}, {kana: "にょ", romaji: "nyo"},
    {kana: "ひゃ", romaji: "hya"}, {kana: "ひゅ", romaji: "hyu"}, {kana: "ひょ", romaji: "hyo"},
    {kana: "みゃ", romaji: "mya"}, {kana: "みゅ", romaji: "myu"}, {kana: "みょ", romaji: "myo"},
    {kana: "りゃ", romaji: "rya"}, {kana: "りゅ", romaji: "ryu"}, {kana: "りょ", romaji: "ryo"}
];

const dakutenQuestions = [
    {kana: "が", romaji: "ga"}, {kana: "ぎ", romaji: "gi"}, {kana: "ぐ", romaji: "gu"}, {kana: "げ", romaji: "ge"}, {kana: "ご", romaji: "go"},
    {kana: "ざ", romaji: "za"}, {kana: "じ", romaji: "ji"}, {kana: "ず", romaji: "zu"}, {kana: "ぜ", romaji: "ze"}, {kana: "ぞ", romaji: "zo"},
    {kana: "だ", romaji: "da"}, {kana: "ぢ", romaji: "ji"}, {kana: "づ", romaji: ["dzu", "zu"]}, {kana: "で", romaji: "de"}, {kana: "ど", romaji: "do"},
    {kana: "ば", romaji: "ba"}, {kana: "び", romaji: "bi"}, {kana: "ぶ", romaji: "bu"}, {kana: "べ", romaji: "be"}, {kana: "ぼ", romaji: "bo"}
];

const handakutenQuestions = [
    {kana: "ぱ", romaji: "pa"}, {kana: "ぴ", romaji: "pi"}, {kana: "ぷ", romaji: "pu"}, {kana: "ぺ", romaji: "pe"}, {kana: "ぽ", romaji: "po"}
];

const smallKanaDakutenQuestions = [ /* Questions where dakuten and small kana are combined */
    {kana: "ぎゃ", romaji: "gya"}, {kana: "ぎゅ", romaji: "gyu"}, {kana: "ぎょ", romaji: "gyo"},
    {kana: "じゃ", romaji: "ja"}, {kana: "じゅ", romaji: "ju"}, {kana: "じょ", romaji: "jo"},
    {kana: "ぢゃ", romaji: "ja"}, {kana: "ぢゅ", romaji: "ju"}, {kana: "ぢょ", romaji: "jo"},
    {kana: "びゃ", romaji: "bya"}, {kana: "びゅ", romaji: "byu"}, {kana: "びょ", romaji: "byo"}
];

const smallKanaHandakutenQuestions = [ /* Questions where handakuten and small kana are combined */
    {kana: "ぴゃ", romaji: "pya"}, {kana: "ぴゅ", romaji: "pyu"}, {kana: "ぴょ", romaji: "pyo"}
];

let questions = [];

function setupQuestionArray() {
    questions = [];

    const baseHiraganaCheckbox = document.getElementById("base-hiragana-checkbox");
    const smallKanaCheckbox = document.getElementById("small-kana-checkbox");
    const dakutenCheckbox = document.getElementById("dakuten-checkbox");
    const handakutenCheckbox = document.getElementById("handakuten-checkbox");

    if (baseHiraganaCheckbox.checked) questions.push(...hiraganaQuestions);
    if (smallKanaCheckbox.checked) {
        questions.push(...smallKanaQuestions);
        
        if (dakutenCheckbox.checked) questions.push(...smallKanaDakutenQuestions);
        if (handakutenCheckbox.checked) questions.push(...smallKanaHandakutenQuestions);
    }
    if (dakutenCheckbox.checked) questions.push(...dakutenQuestions);
    if (handakutenCheckbox.checked) questions.push(...handakutenQuestions);

    if (questions.length === 0) {
        alert("Please choose at least one option!");
        return;
    }

    document.querySelector(".options-card").classList.add("hidden"); // Hide options card
    document.querySelector(".question-card").classList.remove("hidden"); // Show question card

    displayNext();
}

let questionNumber = 0;
let currentQuestion;

let questionsCorrect = 0;

function displayResults() {
    document.getElementById("score-value").innerHTML = questionsCorrect;
    document.getElementById("total-questions-value").innerHTML = questionNumber;

    document.querySelector(".question-card").classList.add("hidden");
    document.querySelector(".results-card").classList.remove("hidden");
}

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

    inputElement.focus();
}

function displayNext() {
    if (questions.length === 0) {
        displayResults();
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

document.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        event.preventDefault(); // Cancel the default action, if needed

        const submitButton = document.getElementById("submit-button");
        const nextButton = document.getElementById("next-button");
        if (submitButton.classList.contains("hidden")) {
            nextButton.click();
        } else {
            submitButton.click();
        }
    }
});