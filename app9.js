function Factorial(n) {
    if (n < 0) {
        return null;
    }
    if (n === 0 || n === 1) {
        return 1;
    }
    
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    
    return result;
}


let maxNumber = Number(prompt("Введіть число, до якого хочете побачити таблицю факторіалів (наприклад, 10):"));

if (!isNaN(maxNumber) && maxNumber >= 0 && maxNumber <= 170) {
    
    let tableString = "Число \t Факторіал\n";
    tableString += "------------------------\n";
    
    for (let i = 1; i <= maxNumber; i++) {
        tableString += `${i}! \t = ${Factorial(i)}\n`;
    }
    
    alert("Таблиця факторіалів:\n\n" + tableString);
    
    console.log(tableString);
    
} else {
    alert("Помилка! Введіть додатне ціле число (рекомендується не більше 170, бо числа стають занадто великими).");
}