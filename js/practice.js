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