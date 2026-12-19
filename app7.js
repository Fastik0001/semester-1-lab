let input = prompt("Введіть ціле десяткове число:");
let decimalNumber = Number(input);

if (!isNaN(decimalNumber) && Number.isInteger(decimalNumber)) {
    let binaryNumber = decimalNumber.toString(2);
    
    alert("Двійкове подання: " + binaryNumber);
} else {
    alert("Помилка! Будь ласка, введіть ціле десяткове число.");
}