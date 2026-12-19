let age = Number(prompt("Введіть ваш вік:"));

if (age >= 17&& age <= 99){
    alert("Доступ дозволено");
} else if (age >= 1 && age <= 17) {
    alert("Доступ заборонено");
} else {
    alert("Числа не вірні"); 
}