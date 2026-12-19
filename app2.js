
function Dohid(amount, rate, days) {
    let income = (amount * rate * days) / (365 * 100);
    return Number(income.toFixed(2));
}

let amount = Number(prompt("Введіть величину вкладу (наприклад, 10000):"));
let rate = Number(prompt("Введіть процентну ставку річних (наприклад, 12):"));
let days = Number(prompt("Введіть термін вкладу у днях (наприклад, 180):"));

if (amount > 0 && rate > 0 &&  days > 0) {
    let profit = Dohid(amount, rate, days);
    alert(`Чудово! Ваш чистий дохід за вкладом складе: ${profit} грн.`);
} else {
    alert("Помилка! Будь ласка, введіть коректні додатні числа.");
}