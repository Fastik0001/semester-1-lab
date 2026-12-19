let input = prompt("Введіть ціле число:");
let num = Number(input);

if (!isNaN(num) && Number.isInteger(num) && num !== 0) {
    let divisors = []; 
    let limit = Math.abs(num);

    for (let i = 1; i <= limit; i++) {
        if (limit % i === 0) {
            divisors.push(i);
        }
    }

    alert(`Дільники числа ${num}:\n${divisors.join(", ")}`);
} else {
    alert("Помилка! Будь ласка, введіть коректне ціле число (відмінне від нуля).");
}