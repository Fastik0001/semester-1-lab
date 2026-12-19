
function isPalindrome(str) {
    let lowerStr = str.toLowerCase();
    
    let reversedStr = lowerStr.split('').reverse().join('');
    
    return lowerStr === reversedStr;
}

let inputWord = prompt("Введіть слово, щоб перевірити, чи є воно паліндромом:");

if (inputWord !== null && inputWord.trim() !== "") {
    
    let result = isPalindrome(inputWord);
    
    if (result === true) {
        alert(`true! Слово "${inputWord}" читається однаково з обох боків.`);
    } else {
        alert(`false! Слово "${inputWord}" НЕ є паліндромом.`);
    }
    
} else {
    alert("Ви нічого не ввели або скасували дію.");
}