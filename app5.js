let speed = Number(prompt("Введіть швидкість авто (км/год):"));

if (speed >= 0 && speed <= 50) {
    alert("Штрафу немає");
} else if (speed > 50 && speed <= 70) {
    alert("Попередження");
} else if (speed > 70) {
    alert("Штраф");
} else {
    alert("Помилка! Введіть коректну швидкість.");
}