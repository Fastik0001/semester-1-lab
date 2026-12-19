function calculatePower(a, b) {
    let result = Math.pow(a, b);
    
    return Number(result.toFixed(4));
}

let inputA = prompt("Введіть число a (наприклад, 2.5):");
let a = Number(inputA.replace(",", "."));

let inputB = prompt("Введіть число b (ступінь, наприклад, 1.5):");
let b = Number(inputB.replace(",", "."));

if (!isNaN(a) && !isNaN(b) && a > 0 && b > 0) {
    
    let answer = calculatePower(a, b);

    alert(`Число ${a} у степені ${b} дорівнює: ${answer}`);
    
} else {
    alert("Помилка! Будь ласка, введіть коректні додатні числа (більші за 0).");
}