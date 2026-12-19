let input = prompt("Введіть ціле число:");
let num = Number(input);

if (!isNaN(num) && Number.isInteger(num)) {
    let sum = 0;

    let temp = Math.abs(num); 

    while (temp > 0) {
        let lastDigit = temp % 10;
        sum += lastDigit;
        temp = Math.floor(temp / 10);
    }

    alert(`Сума цифр числа ${num} дорівнює: ${sum}`);
} else {
    alert("Помилка! Будь ласка, введіть коректне ціле число.");
}