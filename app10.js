let input = prompt("Введіть ціле додатне число n:");
let n = Number(input);

if (!isNaN(n) && Number.isInteger(n) && n > 0) {
    let sumEven = 0;
    let sumOdd = 0;

    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) {
            sumEven += i;
        } else {
            sumOdd += i;
        }
    }

    alert(`Для діапазону від 1 до ${n}:\nСума парних чисел: ${sumEven}\nСума непарних чисел: ${sumOdd}`);
} else {
    alert("Помилка! Будь ласка, введіть ціле додатне число (більше нуля).");
}