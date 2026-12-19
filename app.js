function Frame(x, y, width, height) {
    if (width < 2 || height < 2) {
        return "Помилка! Мінімальний розмір рамки 2x2.";
    }

    let result = "";

    for (let i = 0; i < y; i++) {
        result += "\n"; 
    }

    let leftPadding = " ".repeat(x);

    result += leftPadding + "+" + "-".repeat(width - 2) + "+\n";

    for (let i = 0; i < height - 2; i++) {
        result += leftPadding + "|" + " ".repeat(width - 2) + "|\n";
    }

    result += leftPadding + "+" + "-".repeat(width - 2) + "+";

    return result;
}

let startX = Number(prompt("Введіть координату X (відступ зліва, наприклад 5):"));
let startY = Number(prompt("Введіть координату Y (відступ зверху, наприклад 2):"));
let frameWidth = Number(prompt("Введіть ширину рамки (наприклад 10):"));
let frameHeight = Number(prompt("Введіть висоту рамки (наприклад 5):"));

let myFrame = Frame(startX, startY, frameWidth, frameHeight);

console.log("Ось ваша рамка:");
console.log(myFrame);
alert("Рамку згенеровано! Натисніть F12 у браузері і відкрийте вкладку 'Console' (Консоль), щоб побачити її.");