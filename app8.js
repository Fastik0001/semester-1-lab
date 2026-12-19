let input = prompt("Введіть ціле число:");
let num = Number(input);

if (!isNaN(num) && Number.isInteger(num)) {
    let temp = Math.abs(num);
    let reversed = 0;

    while (temp > 0) {
        let lastDigit = temp % 10;
        reversed = (reversed * 10) + lastDigit;
        temp = Math.floor(temp / 10);
    }

    if (num < 0) {
        reversed = -reversed;
    }

    alert(`Число у зворотному порядку: ${reversed}`);
} else {
    alert("Помилка! Будь ласка, введіть коректне ціле число.");
}