let score = Number(prompt("Введіть результат тесту (від 0 до 100):"));

if (score >= 90 && score <= 100) {
    alert("Відмінно");
} else if (score >= 75 && score <= 89) {
    alert("Добре");
} else if (score >= 60 && score <= 74) {
    alert("Задовільно");
} else if (score >= 0 && score <= 59) {
    alert("Незадовільно");
} else {
    alert("Помилка! Введіть коректне число від 0 до 100.");
}