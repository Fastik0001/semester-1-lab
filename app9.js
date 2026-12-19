let age = Number(prompt("Введіть ваш вік:"));
let ticketPrice = 150;

if (age > 0 && age < 12) {
    ticketPrice = ticketPrice * 0.5;
    alert("Вартість квитка: " + ticketPrice + " грн (знижка 50%)");
} else if (age > 60 && age <= 120) {
    ticketPrice = ticketPrice * 0.7;
    alert("Вартість квитка: " + ticketPrice + " грн (знижка 30%)");
} else if (age >= 12 && age <= 60) {
    alert("Вартість квитка: " + ticketPrice + " грн (повна вартість)");
} else {
    alert("Будь ласка, введіть коректний вік.");
}