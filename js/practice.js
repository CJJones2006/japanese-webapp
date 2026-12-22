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
];

let questionNumber = 0;

function displayNext() {
    questionNumber++;
    const questionNumberElement = document.getElementById("question-number");
    questionNumber.innerHTML = questionNumber;

    const index = getRndInteger(0, questions.length);
    let currentQuestion = questions.splice(index, 1)[0];
    
    const kanaElement = document.getElementById("kana");
    kanaElement.innerHTML = currentQuestion.kana;

    const romajiElement = document.getElementById("romaji");
    romajiElement.innerHTML = currentQuestion.romaji;
}

function checkAnswer() {
    const answer = document.getElementById("answer").value;
}

displayNext();