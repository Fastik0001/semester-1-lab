function Procent(number, percent) {
    let result = (number * percent) / 100;
    
    return Number(result.toFixed(2));
}


let baseNumber = Number(prompt("Введіть базове число (наприклад, 1000):"));
let percentValue = Number(prompt("Введіть відсоток, який хочете знайти (наприклад, 15):"));

if (!isNaN(baseNumber) && !isNaN(percentValue)) {
    
    let answer = Procent(baseNumber, percentValue);
    
    alert(`${percentValue}% від числа ${baseNumber} дорівнює: ${answer}`);
    
} else {
    alert("Помилка! Будь ласка, введіть коректні числа.");
}