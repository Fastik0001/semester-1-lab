function getParallelepipedInfo(a, b, c) {
    let volume = a * b * c;
    
    let surfaceArea = 2 * (a * b + b * c + a * c);
    
    return {
        v: volume,
        s: surfaceArea
    };
}

let length = Number(prompt("Введіть довжину паралелепіпеда:"));
let width = Number(prompt("Введіть ширину паралелепіпеда:"));
let height = Number(prompt("Введіть висоту паралелепіпеда:"));

if (!isNaN(length) && !isNaN(width) && !isNaN(height) && length > 0 && width > 0 && height > 0) {
    
    let result = getParallelepipedInfo(length, width, height);
    
    alert(
        `Параметри паралелепіпеда (${length} x ${width} x ${height}):\n\n` +
        `Об'єм: ${result.v}\n` +
        `Площа поверхні: ${result.s}`
    );
    
} else {
    alert("Помилка! Будь ласка, введіть коректні додатні числа для всіх трьох вимірів.");
}