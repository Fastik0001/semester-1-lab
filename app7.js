function convertTemperature(temp, scale) {
    if (scale === "C") {
        let result = (temp * 9 / 5) + 32;
        return Number(result.toFixed(1));
    } else if (scale === "F") {
        let result = (temp - 32) * 5 / 9;
        return Number(result.toFixed(1));
    } else {
        return null;
    }
}

let inputTemp = Number(prompt("Введіть температуру (тільки число):"));
let inputScale = prompt("Введіть C (щоб перевести в Фаренгейти) або F (щоб перевести в Цельсії):").toUpperCase();

let converted = convertTemperature(inputTemp, inputScale);

if (converted !== null) {
    if (inputScale === "C") {
        alert(`${inputTemp}°C дорівнює ${converted}°F`);
    } else {
        alert(`${inputTemp}°F дорівнює ${converted}°C`);
    }
} else {
    alert("Помилка! Ви ввели неправильну шкалу. Будь ласка, введіть 'C' або 'F'.");
}