function analyzeText(text) {
    let charactersCount = text.length;

    let cleanText = text.trim();
    let wordsCount = 0;
    if (cleanText !== "") {
        wordsCount = cleanText.split(/\s+/).length;
    }

    let vowelsMatch = text.match(/[аеєиіїоуюяaeiouy]/gi);
 
    let vowelsCount = vowelsMatch ? vowelsMatch.length : 0;

    return {
        chars: charactersCount,
        words: wordsCount,
        vowels: vowelsCount
    };
}


let userInput = prompt("Введіть будь-який текст (речення) для аналізу:");

if (userInput !== null && userInput !== "") {
    
    let info = analyzeText(userInput);
    
    alert(
        `Аналіз вашого тексту:\n\n` +
        `Текст: "${userInput}"\n` +
        `Кількість символів (з пробілами): ${info.chars}\n` +
        `Кількість слів: ${info.words}\n` +
        `Кількість голосних літер: ${info.vowels}`
    );
    
} else {
    alert("Помилка! Ви нічого не ввели або скасували дію.");
}